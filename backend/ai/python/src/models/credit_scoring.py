"""
Credit Scoring Model - Python Implementation
===========================================

Advanced credit scoring model using TensorFlow/PyTorch neural networks
with alternative data integration and comprehensive scoring analysis.
"""

import numpy as np
import pandas as pd
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers, models, optimizers, callbacks
import torch
import torch.nn as nn
import torch.optim as optim
from typing import Dict, Any, List, Tuple, Optional, Union
import warnings
warnings.filterwarnings('ignore')

from sklearn.preprocessing import StandardScaler, MinMaxScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import joblib

from .base_model import BaseModel


class CreditScoringModel(BaseModel):
    """
    Advanced credit scoring model using deep neural networks.
    
    Features:
    - TensorFlow and PyTorch implementation options
    - Multi-layer neural network architecture
    - Alternative data integration
    - Credit score trajectory prediction
    - Feature importance analysis
    - Score explanation and factor analysis
    """
    
    def __init__(self, config: Optional[Dict[str, Any]] = None):
        """Initialize the credit scoring model."""
        super().__init__("credit_scoring_python", config)
        
        # Model configuration
        self.framework = self.config.get('framework', 'tensorflow')
        self.model_type = self.config.get('model_type', 'neural_network')
        
        # Scoring parameters
        self.score_range = self.config.get('score_range', {'min': 300, 'max': 850})
        self.scoring_factors = self.config.get('scoring_factors', {
            'payment_history': 0.35,
            'credit_utilization': 0.30,
            'credit_history_length': 0.15,
            'credit_mix': 0.10,
            'new_credit': 0.05,
            'alternative_data': 0.05
        })
        
        # Neural network architecture
        self.hidden_layers = self.config.get('hidden_layers', [128, 64, 32, 16])
        self.dropout_rate = self.config.get('dropout_rate', 0.2)
        self.learning_rate = self.config.get('learning_rate', 0.001)
        
        # Data preprocessing
        self.scaler = StandardScaler()
        self.feature_columns = []
        
        # Initialize model
        self.model = None
        self._initialize_model()
        
        self.logger.info(f"Credit scoring model initialized with {self.framework} framework")
    
    def _initialize_model(self) -> None:
        """Initialize the neural network model."""
        if self.framework == 'tensorflow':
            self._initialize_tensorflow_model()
        elif self.framework == 'pytorch':
            self._initialize_pytorch_model()
        else:
            raise ValueError(f"Unsupported framework: {self.framework}")
    
    def _initialize_tensorflow_model(self) -> None:
        """Initialize TensorFlow model."""
        self.model = keras.Sequential([
            layers.InputLayer(input_shape=(len(self.feature_columns) if self.feature_columns else 20,)),
            
            # Hidden layers with batch normalization and dropout
            layers.Dense(self.hidden_layers[0], activation='relu'),
            layers.BatchNormalization(),
            layers.Dropout(self.dropout_rate),
            
            layers.Dense(self.hidden_layers[1], activation='relu'),
            layers.BatchNormalization(),
            layers.Dropout(self.dropout_rate),
            
            layers.Dense(self.hidden_layers[2], activation='relu'),
            layers.BatchNormalization(),
            layers.Dropout(self.dropout_rate),
            
            layers.Dense(self.hidden_layers[3], activation='relu'),
            layers.BatchNormalization(),
            layers.Dropout(self.dropout_rate),
            
            # Output layer
            layers.Dense(1, activation='linear')  # Regression for credit score
        ])
        
        # Compile model
        self.model.compile(
            optimizer=optimizers.Adam(learning_rate=self.learning_rate),
            loss='mse',
            metrics=['mae', 'mse']
        )
    
    def _initialize_pytorch_model(self) -> None:
        """Initialize PyTorch model."""
        class CreditScoringNet(nn.Module):
            def __init__(self, input_size, hidden_layers, dropout_rate):
                super(CreditScoringNet, self).__init__()
                
                layers = []
                prev_size = input_size
                
                # Hidden layers
                for hidden_size in hidden_layers:
                    layers.append(nn.Linear(prev_size, hidden_size))
                    layers.append(nn.ReLU())
                    layers.append(nn.BatchNorm1d(hidden_size))
                    layers.append(nn.Dropout(dropout_rate))
                    prev_size = hidden_size
                
                # Output layer
                layers.append(nn.Linear(prev_size, 1))
                
                self.network = nn.Sequential(*layers)
            
            def forward(self, x):
                return self.network(x)
        
        input_size = len(self.feature_columns) if self.feature_columns else 20
        self.model = CreditScoringNet(input_size, self.hidden_layers, self.dropout_rate)
        self.optimizer = optim.Adam(self.model.parameters(), lr=self.learning_rate)
        self.criterion = nn.MSELoss()
    
    def preprocess(self, data: Union[pd.DataFrame, Dict[str, Any]]) -> np.ndarray:
        """
        Preprocess input data for credit scoring.
        
        Args:
            data: Input data containing credit information
            
        Returns:
            Preprocessed features as numpy array
        """
        if not self.validate_input(data):
            raise ValueError("Invalid input data")
        
        # Convert to DataFrame if dict
        if isinstance(data, dict):
            df = pd.DataFrame([data])
        else:
            df = data.copy()
        
        # Feature engineering
        df = self._engineer_credit_features(df)
        
        # Select features
        if not self.feature_columns:
            self.feature_columns = [col for col in df.columns if df[col].dtype in ['int64', 'float64']]
        
        df_features = df[self.feature_columns]
        
        # Handle missing values
        df_features = df_features.fillna(df_features.median())
        
        # Scale features
        if hasattr(self.scaler, 'mean_'):
            features_scaled = self.scaler.transform(df_features)
        else:
            features_scaled = self.scaler.fit_transform(df_features)
        
        return features_scaled
    
    def _engineer_credit_features(self, df: pd.DataFrame) -> pd.DataFrame:
        """Engineer credit-specific features."""
        # Credit score bucket
        if 'credit_score' in df.columns:
            df['credit_score_bucket'] = pd.cut(
                df['credit_score'],
                bins=[300, 600, 650, 700, 750, 850],
                labels=['very_poor', 'poor', 'fair', 'good', 'excellent']
            )
        
        # Credit utilization ratio categories
        if 'credit_utilization' in df.columns:
            df['utilization_category'] = pd.cut(
                df['credit_utilization'],
                bins=[0, 0.1, 0.3, 0.5, 0.7, 1.0],
                labels=['very_low', 'low', 'moderate', 'high', 'very_high']
            )
        
        # Credit age categories
        if 'credit_history_length' in df.columns:
            df['credit_age_category'] = pd.cut(
                df['credit_history_length'],
                bins=[0, 2, 5, 10, 20, 50],
                labels=['very_new', 'new', 'established', 'mature', 'very_mature']
            )
        
        # Payment history score
        if 'payment_history' in df.columns:
            payment_map = {'excellent': 5, 'good': 4, 'fair': 3, 'poor': 2, 'very_poor': 1}
            df['payment_history_score'] = df['payment_history'].map(payment_map).fillna(3)
        
        # Debt-to-income ratio impact
        if 'debt_to_income' in df.columns:
            df['dti_impact'] = np.where(df['debt_to_income'] <= 0.3, 'low',
                                     np.where(df['debt_to_income'] <= 0.43, 'moderate', 'high'))
        
        # Income to credit ratio
        if 'annual_income' in df.columns and 'credit_limit' in df.columns:
            df['income_to_credit_ratio'] = df['annual_income'] / (df['credit_limit'] + 1)
        
        # Account mix diversity score
        if 'credit_accounts' in df.columns:
            df['account_diversity'] = np.minimum(df['credit_accounts'] / 10, 1.0)
        
        return df
    
    def train(self, X: np.ndarray, y: np.ndarray, **kwargs) -> Dict[str, Any]:
        """
        Train the credit scoring model.
        
        Args:
            X: Training features
            y: Training targets (credit scores)
            **kwargs: Additional training parameters
            
        Returns:
            Training metrics and results
        """
        self.logger.info("Training credit scoring model...")
        
        # Split data
        X_train, X_val, y_train, y_val = train_test_split(
            X, y, test_size=0.2, random_state=42
        )
        
        # Training parameters
        epochs = kwargs.get('epochs', 100)
        batch_size = kwargs.get('batch_size', 32)
        patience = kwargs.get('patience', 10)
        
        start_time = pd.Timestamp.now()
        
        if self.framework == 'tensorflow':
            metrics = self._train_tensorflow(X_train, y_train, X_val, y_val, epochs, batch_size, patience)
        else:
            metrics = self._train_pytorch(X_train, y_train, X_val, y_val, epochs, batch_size)
        
        training_time = (pd.Timestamp.now() - start_time).total_seconds()
        metrics['training_time'] = training_time
        
        self.is_trained = True
        self.log_performance(metrics)
        
        self.logger.info(f"Model training completed. MAE: {metrics['mae']:.2f}")
        
        return metrics
    
    def _train_tensorflow(self, X_train, y_train, X_val, y_val, epochs, batch_size, patience):
        """Train TensorFlow model."""
        # Callbacks
        early_stopping = callbacks.EarlyStopping(
            monitor='val_loss', patience=patience, restore_best_weights=True
        )
        reduce_lr = callbacks.ReduceLROnPlateau(
            monitor='val_loss', factor=0.5, patience=patience//2
        )
        
        # Train model
        history = self.model.fit(
            X_train, y_train,
            validation_data=(X_val, y_val),
            epochs=epochs,
            batch_size=batch_size,
            callbacks=[early_stopping, reduce_lr],
            verbose=0
        )
        
        # Evaluate
        y_pred = self.model.predict(X_val, verbose=0).flatten()
        
        metrics = {
            'mae': mean_absolute_error(y_val, y_pred),
            'mse': mean_squared_error(y_val, y_pred),
            'rmse': np.sqrt(mean_squared_error(y_val, y_pred)),
            'r2_score': r2_score(y_val, y_pred),
            'epochs_trained': len(history.history['loss']),
            'final_val_loss': min(history.history['val_loss'])
        }
        
        return metrics
    
    def _train_pytorch(self, X_train, y_train, X_val, y_val, epochs, batch_size):
        """Train PyTorch model."""
        # Convert to tensors
        X_train_tensor = torch.FloatTensor(X_train)
        y_train_tensor = torch.FloatTensor(y_train)
        X_val_tensor = torch.FloatTensor(X_val)
        y_val_tensor = torch.FloatTensor(y_val)
        
        # Training loop
        best_val_loss = float('inf')
        patience_counter = 0
        
        for epoch in range(epochs):
            # Training
            self.model.train()
            self.optimizer.zero_grad()
            
            train_pred = self.model(X_train_tensor).squeeze()
            train_loss = self.criterion(train_pred, y_train_tensor)
            train_loss.backward()
            self.optimizer.step()
            
            # Validation
            self.model.eval()
            with torch.no_grad():
                val_pred = self.model(X_val_tensor).squeeze()
                val_loss = self.criterion(val_pred, y_val_tensor)
            
            # Early stopping
            if val_loss < best_val_loss:
                best_val_loss = val_loss
                patience_counter = 0
            else:
                patience_counter += 1
                if patience_counter >= 10:
                    break
        
        # Final evaluation
        self.model.eval()
        with torch.no_grad():
            y_pred = self.model(X_val_tensor).squeeze().numpy()
        
        metrics = {
            'mae': mean_absolute_error(y_val, y_pred),
            'mse': mean_squared_error(y_val, y_pred),
            'rmse': np.sqrt(mean_squared_error(y_val, y_pred)),
            'r2_score': r2_score(y_val, y_pred),
            'epochs_trained': epoch + 1,
            'final_val_loss': best_val_loss
        }
        
        return metrics
    
    def predict(self, data: Union[pd.DataFrame, Dict[str, Any]]) -> np.ndarray:
        """
        Predict credit scores.
        
        Args:
            data: Input data for prediction
            
        Returns:
            Predicted credit scores
        """
        if not self.is_trained:
            raise ValueError("Model must be trained before prediction")
        
        # Preprocess data
        X = self.preprocess(data)
        
        # Make predictions
        if self.framework == 'tensorflow':
            scores = self.model.predict(X, verbose=0).flatten()
        else:
            self.model.eval()
            with torch.no_grad():
                X_tensor = torch.FloatTensor(X)
                scores = self.model(X_tensor).squeeze().numpy()
        
        # Clip to score range
        scores = np.clip(scores, self.score_range['min'], self.score_range['max'])
        
        return scores
    
    def predict_proba(self, data: Union[pd.DataFrame, Dict[str, Any]]) -> np.ndarray:
        """
        Predict credit score probabilities (for score ranges).
        
        Args:
            data: Input data for prediction
            
        Returns:
            Probabilities for different score ranges
        """
        scores = self.predict(data)
        
        # Convert scores to range probabilities
        probabilities = []
        for score in scores:
            prob = np.zeros(5)  # 5 score ranges
            if score < 600:
                prob[0] = 1.0
            elif score < 650:
                prob[1] = 1.0
            elif score < 700:
                prob[2] = 1.0
            elif score < 750:
                prob[3] = 1.0
            else:
                prob[4] = 1.0
            probabilities.append(prob)
        
        return np.array(probabilities)
    
    def calculate_credit_score(self, applicant_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Calculate comprehensive credit score for an applicant.
        
        Args:
            applicant_data: Dictionary containing applicant information
            
        Returns:
            Comprehensive credit scoring results
        """
        start_time = pd.Timestamp.now()
        
        # Get base score
        score = self.predict(applicant_data)[0]
        
        # Get score breakdown
        breakdown = self._get_score_breakdown(applicant_data)
        
        # Get grade
        grade = self._get_credit_grade(score)
        
        # Get factor analysis
        factor_analysis = self._analyze_credit_factors(applicant_data)
        
        # Get recommendations
        recommendations = self._generate_score_recommendations(score, factor_analysis)
        
        # Predict trajectory
        trajectory = self._predict_score_trajectory(applicant_data, score)
        
        # Calculate confidence
        confidence = self._calculate_prediction_confidence(applicant_data)
        
        processing_time = (pd.Timestamp.now() - start_time).total_seconds()
        
        return {
            'credit_score': int(round(score)),
            'grade': grade,
            'confidence': confidence,
            'breakdown': breakdown,
            'factor_analysis': factor_analysis,
            'recommendations': recommendations,
            'trajectory': trajectory,
            'score_range': self.score_range,
            'processing_time': processing_time,
            'assessment_timestamp': pd.Timestamp.now().isoformat()
        }
    
    def _get_score_breakdown(self, applicant_data: Dict[str, Any]) -> Dict[str, Any]:
        """Get detailed score breakdown by factors."""
        # Mock breakdown based on scoring factors
        breakdown = {
            'components': [
                {
                    'component': 'payment_history',
                    'score': self._calculate_component_score(applicant_data, 'payment_history'),
                    'weight': self.scoring_factors['payment_history'],
                    'impact': self._get_impact_level(applicant_data, 'payment_history')
                },
                {
                    'component': 'credit_utilization',
                    'score': self._calculate_component_score(applicant_data, 'credit_utilization'),
                    'weight': self.scoring_factors['credit_utilization'],
                    'impact': self._get_impact_level(applicant_data, 'credit_utilization')
                },
                {
                    'component': 'credit_history_length',
                    'score': self._calculate_component_score(applicant_data, 'credit_history_length'),
                    'weight': self.scoring_factors['credit_history_length'],
                    'impact': self._get_impact_level(applicant_data, 'credit_history_length')
                },
                {
                    'component': 'credit_mix',
                    'score': self._calculate_component_score(applicant_data, 'credit_mix'),
                    'weight': self.scoring_factors['credit_mix'],
                    'impact': self._get_impact_level(applicant_data, 'credit_mix')
                },
                {
                    'component': 'new_credit',
                    'score': self._calculate_component_score(applicant_data, 'new_credit'),
                    'weight': self.scoring_factors['new_credit'],
                    'impact': self._get_impact_level(applicant_data, 'new_credit')
                },
                {
                    'component': 'alternative_data',
                    'score': self._calculate_component_score(applicant_data, 'alternative_data'),
                    'weight': self.scoring_factors['alternative_data'],
                    'impact': self._get_impact_level(applicant_data, 'alternative_data')
                }
            ],
            'summary': {
                'strengths': self._identify_strengths(applicant_data),
                'weaknesses': self._identify_weaknesses(applicant_data),
                'improvement_areas': self._identify_improvement_areas(applicant_data)
            }
        }
        
        return breakdown
    
    def _calculate_component_score(self, applicant_data: Dict[str, Any], component: str) -> int:
        """Calculate score for a specific component (0-100)."""
        if component == 'payment_history':
            payment = applicant_data.get('payment_history', 'fair')
            payment_scores = {'excellent': 95, 'good': 85, 'fair': 65, 'poor': 40, 'very_poor': 20}
            return payment_scores.get(payment, 50)
        
        elif component == 'credit_utilization':
            utilization = applicant_data.get('credit_utilization', 0.3)
            if utilization <= 0.1: return 100
            elif utilization <= 0.3: return 90
            elif utilization <= 0.5: return 70
            elif utilization <= 0.7: return 40
            else: return 20
        
        elif component == 'credit_history_length':
            length = applicant_data.get('credit_history_length', 5)
            if length >= 10: return 100
            elif length >= 7: return 90
            elif length >= 5: return 75
            elif length >= 2: return 50
            else: return 25
        
        elif component == 'credit_mix':
            accounts = applicant_data.get('credit_accounts', 3)
            if accounts >= 8: return 85
            elif accounts >= 6: return 95
            elif accounts >= 4: return 90
            elif accounts >= 2: return 80
            else: return 60
        
        elif component == 'new_credit':
            inquiries = applicant_data.get('recent_inquiries', 2)
            if inquiries == 0: return 100
            elif inquiries == 1: return 85
            elif inquiries == 2: return 70
            elif inquiries <= 5: return 50
            else: return 30
        
        elif component == 'alternative_data':
            # Alternative data score based on employment, income, etc.
            income = applicant_data.get('annual_income', 50000)
            employment = applicant_data.get('employment_duration', 3)
            
            score = 50  # Base score
            if income > 75000: score += 30
            elif income > 50000: score += 15
            
            if employment >= 5: score += 20
            elif employment >= 2: score += 10
            
            return min(100, score)
        
        return 50  # Default score
    
    def _get_impact_level(self, applicant_data: Dict[str, Any], component: str) -> str:
        """Get impact level for a component."""
        score = self._calculate_component_score(applicant_data, component)
        if score >= 80: return 'positive'
        elif score >= 60: return 'neutral'
        else: return 'negative'
    
    def _identify_strengths(self, applicant_data: Dict[str, Any]) -> List[str]:
        """Identify credit strengths."""
        strengths = []
        
        for component in self.scoring_factors.keys():
            score = self._calculate_component_score(applicant_data, component)
            if score >= 80:
                strengths.append(component)
        
        return strengths
    
    def _identify_weaknesses(self, applicant_data: Dict[str, Any]) -> List[str]:
        """Identify credit weaknesses."""
        weaknesses = []
        
        for component in self.scoring_factors.keys():
            score = self._calculate_component_score(applicant_data, component)
            if score < 60:
                weaknesses.append(component)
        
        return weaknesses
    
    def _identify_improvement_areas(self, applicant_data: Dict[str, Any]) -> List[str]:
        """Identify areas for improvement."""
        improvements = []
        
        for component in self.scoring_factors.keys():
            score = self._calculate_component_score(applicant_data, component)
            if 60 <= score < 80:
                improvements.append(component)
        
        return improvements
    
    def _get_credit_grade(self, score: float) -> str:
        """Get credit grade from score."""
        if score >= 750: return 'A'
        elif score >= 700: return 'B'
        elif score >= 650: return 'C'
        elif score >= 600: return 'D'
        else: return 'F'
    
    def _analyze_credit_factors(self, applicant_data: Dict[str, Any]) -> Dict[str, Any]:
        """Analyze credit factors in detail."""
        factors = {}
        
        for component in self.scoring_factors.keys():
            score = self._calculate_component_score(applicant_data, component)
            factors[component] = {
                'score': score,
                'weight': self.scoring_factors[component],
                'weighted_score': score * self.scoring_factors[component],
                'impact': self._get_impact_level(applicant_data, component),
                'description': self._get_factor_description(component, applicant_data)
            }
        
        return factors
    
    def _get_factor_description(self, component: str, applicant_data: Dict[str, Any]) -> str:
        """Get description for a credit factor."""
        descriptions = {
            'payment_history': f"Payment history: {applicant_data.get('payment_history', 'fair')}",
            'credit_utilization': f"Credit utilization: {applicant_data.get('credit_utilization', 0.3):.1%}",
            'credit_history_length': f"Credit history: {applicant_data.get('credit_history_length', 5)} years",
            'credit_mix': f"Credit mix: {applicant_data.get('credit_accounts', 3)} accounts",
            'new_credit': f"Recent inquiries: {applicant_data.get('recent_inquiries', 2)}",
            'alternative_data': f"Alternative data based on income and employment"
        }
        
        return descriptions.get(component, "Factor description not available")
    
    def _generate_score_recommendations(self, score: float, factor_analysis: Dict[str, Any]) -> List[Dict[str, Any]]:
        """Generate recommendations based on credit score and factors."""
        recommendations = []
        
        # High-priority recommendations for low scores
        if score < 600:
            recommendations.append({
                'category': 'Payment History',
                'action': 'Make all payments on time',
                'priority': 'high',
                'impact': 'high',
                'timeframe': '6-12 months',
                'description': 'Consistent on-time payments can significantly improve your score'
            })
            
            recommendations.append({
                'category': 'Credit Utilization',
                'action': 'Reduce credit card balances',
                'priority': 'high',
                'impact': 'high',
                'timeframe': '1-3 months',
                'description': 'Keep utilization below 30% for optimal scoring'
            })
        
        # Medium-priority recommendations
        if 600 <= score < 700:
            for component, analysis in factor_analysis.items():
                if analysis['impact'] == 'negative':
                    recommendations.append({
                        'category': component.replace('_', ' ').title(),
                        'action': f'Improve {component.replace("_", " ")}',
                        'priority': 'medium',
                        'impact': 'medium',
                        'timeframe': '3-6 months',
                        'description': analysis['description']
                    })
        
        # Low-priority recommendations for good scores
        if score >= 700:
            recommendations.append({
                'category': 'Maintenance',
                'action': 'Maintain current credit habits',
                'priority': 'low',
                'impact': 'low',
                'timeframe': 'ongoing',
                'description': 'Continue good credit practices to maintain high score'
            })
        
        return recommendations[:5]  # Return top 5 recommendations
    
    def _predict_score_trajectory(self, applicant_data: Dict[str, Any], current_score: float) -> Dict[str, Any]:
        """Predict credit score trajectory."""
        # Simple trajectory prediction based on current factors
        trajectory = {
            'current_score': int(round(current_score)),
            'trend': 'stable',
            'projected_scores': {},
            'factors': []
        }
        
        # Calculate potential changes
        payment_score = self._calculate_component_score(applicant_data, 'payment_history')
        utilization_score = self._calculate_component_score(applicant_data, 'credit_utilization')
        
        # Predict 6-month score
        six_month_change = 0
        if payment_score < 80:
            six_month_change += 15  # Payment improvement
        if utilization_score < 80:
            six_month_change += 10  # Utilization improvement
        
        trajectory['projected_scores']['6_months'] = int(round(current_score + six_month_change))
        
        # Predict 12-month score
        twelve_month_change = six_month_change * 1.5
        trajectory['projected_scores']['12_months'] = int(round(current_score + twelve_month_change))
        
        # Determine trend
        if six_month_change > 10:
            trajectory['trend'] = 'improving'
        elif six_month_change < -10:
            trajectory['trend'] = 'declining'
        
        return trajectory
    
    def _calculate_prediction_confidence(self, applicant_data: Dict[str, Any]) -> float:
        """Calculate confidence in the prediction."""
        # Base confidence
        confidence = 0.85
        
        # Reduce confidence based on missing data
        required_fields = ['credit_score', 'payment_history', 'credit_utilization']
        missing_fields = sum(1 for field in required_fields if field not in applicant_data)
        confidence -= missing_fields * 0.1
        
        # Adjust based on data quality
        credit_score = applicant_data.get('credit_score', 0)
        if credit_score < 300 or credit_score > 850:
            confidence -= 0.1
        
        return max(0.5, min(1.0, confidence))
    
    def batch_score(self, applicant_data_list: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Calculate credit scores for multiple applicants."""
        results = []
        for applicant_data in applicant_data_list:
            result = self.calculate_credit_score(applicant_data)
            results.append(result)
        
        return results
    
    def validate_input(self, data: Union[pd.DataFrame, Dict[str, Any]]) -> bool:
        """Validate input data for credit scoring."""
        if not super().validate_input(data):
            return False
        
        # Check for reasonable credit score range if provided
        if isinstance(data, dict) and 'credit_score' in data:
            credit_score = data['credit_score']
            if credit_score < 300 or credit_score > 850:
                self.logger.warning(f"Credit score {credit_score} outside expected range")
        
        return True
