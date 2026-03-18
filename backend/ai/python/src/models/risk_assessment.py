"""
Risk Assessment Model - Python Implementation
=============================================

Advanced risk assessment model using scikit-learn with ensemble methods,
feature engineering, and comprehensive risk factor analysis.
"""

import numpy as np
import pandas as pd
from typing import Dict, Any, List, Tuple, Optional, Union
from datetime import datetime, timedelta
import warnings
warnings.filterwarnings('ignore')

from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split, cross_val_score, GridSearchCV
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score
from sklearn.calibration import CalibratedClassifierCV
import joblib

from .base_model import BaseModel


class RiskAssessmentModel(BaseModel):
    """
    Advanced risk assessment model using ensemble machine learning.
    
    Features:
    - Multiple algorithm support (Random Forest, Gradient Boosting, Logistic Regression)
    - Feature engineering and selection
    - Risk factor analysis and contribution
    - Probability calibration
    - Cross-validation and hyperparameter tuning
    - Risk level classification with confidence scores
    """
    
    def __init__(self, config: Optional[Dict[str, Any]] = None):
        """Initialize the risk assessment model."""
        super().__init__("risk_assessment_python", config)
        
        # Model configuration
        self.algorithm = self.config.get('algorithm', 'gradient_boosting')
        self.scaler = StandardScaler()
        self.feature_encoder = LabelEncoder()
        self.calibrated_model = None
        
        # Risk factor weights
        self.risk_factors = {
            'credit_score': 0.35,
            'debt_to_income': 0.25,
            'employment_duration': 0.20,
            'income_level': 0.15,
            'payment_history': 0.05
        }
        
        # Risk thresholds
        self.risk_thresholds = self.config.get('risk_thresholds', {
            'low': 0.3,
            'medium': 0.7,
            'high': 1.0
        })
        
        # Initialize model based on algorithm choice
        self._initialize_model()
        
        # Feature engineering
        self.feature_names = [
            'credit_score', 'debt_to_income', 'employment_duration', 'income_level',
            'payment_history', 'age', 'loan_amount', 'loan_term', 'dependents',
            'home_ownership', 'employment_type', 'education_level'
        ]
        
        self.logger.info(f"Risk assessment model initialized with {self.algorithm} algorithm")
    
    def _initialize_model(self) -> None:
        """Initialize the machine learning model."""
        if self.algorithm == 'random_forest':
            self.model = RandomForestClassifier(
                n_estimators=100,
                max_depth=10,
                random_state=42,
                class_weight='balanced'
            )
        elif self.algorithm == 'gradient_boosting':
            self.model = GradientBoostingClassifier(
                n_estimators=100,
                learning_rate=0.1,
                max_depth=6,
                random_state=42
            )
        elif self.algorithm == 'logistic_regression':
            self.model = LogisticRegression(
                random_state=42,
                class_weight='balanced',
                max_iter=1000
            )
        else:
            raise ValueError(f"Unsupported algorithm: {self.algorithm}")
    
    def preprocess(self, data: Union[pd.DataFrame, Dict[str, Any]]) -> np.ndarray:
        """
        Preprocess input data for risk assessment.
        
        Args:
            data: Input data containing applicant and loan information
            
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
        df = self._engineer_features(df)
        
        # Select and order features
        available_features = [f for f in self.feature_names if f in df.columns]
        df_features = df[available_features]
        
        # Handle missing values
        df_features = self._handle_missing_values(df_features)
        
        # Encode categorical variables
        df_features = self._encode_categorical_features(df_features)
        
        # Scale features
        if hasattr(self.scaler, 'mean_'):  # If scaler is fitted
            features_scaled = self.scaler.transform(df_features)
        else:
            features_scaled = self.scaler.fit_transform(df_features)
        
        return features_scaled
    
    def _engineer_features(self, df: pd.DataFrame) -> pd.DataFrame:
        """Engineer additional features from raw data."""
        # Credit score features
        if 'credit_score' in df.columns:
            df['credit_score_bucket'] = pd.cut(
                df['credit_score'], 
                bins=[0, 600, 650, 700, 750, 850], 
                labels=['very_poor', 'poor', 'fair', 'good', 'excellent']
            )
        
        # Income features
        if 'annual_income' in df.columns and 'loan_amount' in df.columns:
            df['loan_to_income_ratio'] = df['loan_amount'] / df['annual_income']
        
        # Age features
        if 'age' in df.columns:
            df['age_bucket'] = pd.cut(
                df['age'], 
                bins=[0, 25, 35, 45, 55, 100], 
                labels=['young', 'adult', 'middle_aged', 'senior', 'elderly']
            )
        
        # Employment features
        if 'employment_duration' in df.columns:
            df['employment_stability'] = np.where(df['employment_duration'] >= 2, 1, 0)
        
        return df
    
    def _handle_missing_values(self, df: pd.DataFrame) -> pd.DataFrame:
        """Handle missing values in the dataset."""
        # Numerical columns - fill with median
        numeric_columns = df.select_dtypes(include=[np.number]).columns
        for col in numeric_columns:
            df[col] = df[col].fillna(df[col].median())
        
        # Categorical columns - fill with mode
        categorical_columns = df.select_dtypes(include=['object', 'category']).columns
        for col in categorical_columns:
            df[col] = df[col].fillna(df[col].mode().iloc[0] if not df[col].mode().empty else 'unknown')
        
        return df
    
    def _encode_categorical_features(self, df: pd.DataFrame) -> pd.DataFrame:
        """Encode categorical features."""
        categorical_columns = df.select_dtypes(include=['object', 'category']).columns
        
        for col in categorical_columns:
            if col in df.columns:
                # Convert to string if not already
                df[col] = df[col].astype(str)
                
                # Simple label encoding for demo
                if not hasattr(self, f'{col}_encoder'):
                    encoder = LabelEncoder()
                    df[col] = encoder.fit_transform(df[col])
                    setattr(self, f'{col}_encoder', encoder)
                else:
                    encoder = getattr(self, f'{col}_encoder')
                    # Handle unseen categories
                    df[col] = df[col].map(lambda x: x if x in encoder.classes_ else 'unknown')
                    if 'unknown' not in encoder.classes_:
                        encoder.classes_ = np.append(encoder.classes_, 'unknown')
                    df[col] = encoder.transform(df[col])
        
        return df
    
    def train(self, X: np.ndarray, y: np.ndarray, **kwargs) -> Dict[str, Any]:
        """
        Train the risk assessment model.
        
        Args:
            X: Training features
            y: Training labels (risk levels or default indicators)
            **kwargs: Additional training parameters
            
        Returns:
            Training metrics and results
        """
        self.logger.info("Training risk assessment model...")
        
        # Split data for validation
        X_train, X_val, y_train, y_val = train_test_split(
            X, y, test_size=0.2, random_state=42, stratify=y
        )
        
        # Hyperparameter tuning if requested
        if kwargs.get('tune_hyperparameters', False):
            self._tune_hyperparameters(X_train, y_train)
        
        # Train the model
        start_time = datetime.now()
        self.model.fit(X_train, y_train)
        training_time = (datetime.now() - start_time).total_seconds()
        
        # Calibrate probabilities
        self.calibrated_model = CalibratedClassifierCV(self.model, method='isotonic', cv=5)
        self.calibrated_model.fit(X_train, y_train)
        
        # Evaluate on validation set
        y_pred = self.model.predict(X_val)
        y_pred_proba = self.model.predict_proba(X_val)
        
        # Calculate metrics
        metrics = {
            'accuracy': accuracy_score(y_val, y_pred),
            'precision': precision_score(y_val, y_pred, average='weighted', zero_division=0),
            'recall': recall_score(y_val, y_pred, average='weighted', zero_division=0),
            'f1_score': f1_score(y_val, y_pred, average='weighted', zero_division=0),
            'auc_score': roc_auc_score(y_val, y_pred_proba, multi_class='ovr', average='weighted'),
            'training_time': training_time,
            'samples_trained': len(X_train)
        }
        
        # Cross-validation
        cv_scores = cross_val_score(self.model, X, y, cv=5, scoring='accuracy')
        metrics['cv_accuracy_mean'] = cv_scores.mean()
        metrics['cv_accuracy_std'] = cv_scores.std()
        
        # Feature importance
        if hasattr(self.model, 'feature_importances_'):
            feature_importance = dict(zip(self.feature_names, self.model.feature_importances_))
            self.metadata['feature_importance'] = feature_importance
        
        self.is_trained = True
        self.log_performance(metrics)
        
        self.logger.info(f"Model training completed. Accuracy: {metrics['accuracy']:.4f}")
        
        return metrics
    
    def _tune_hyperparameters(self, X: np.ndarray, y: np.ndarray) -> None:
        """Tune hyperparameters using grid search."""
        param_grids = {
            'random_forest': {
                'n_estimators': [50, 100, 200],
                'max_depth': [5, 10, 15],
                'min_samples_split': [2, 5, 10]
            },
            'gradient_boosting': {
                'n_estimators': [50, 100, 200],
                'learning_rate': [0.01, 0.1, 0.2],
                'max_depth': [3, 6, 9]
            },
            'logistic_regression': {
                'C': [0.1, 1, 10],
                'penalty': ['l1', 'l2'],
                'solver': ['liblinear', 'saga']
            }
        }
        
        param_grid = param_grids.get(self.algorithm, {})
        
        if param_grid:
            grid_search = GridSearchCV(
                self.model, param_grid, cv=3, scoring='accuracy', n_jobs=-1
            )
            grid_search.fit(X, y)
            
            self.model = grid_search.best_estimator_
            self.logger.info(f"Best parameters: {grid_search.best_params_}")
    
    def predict(self, data: Union[pd.DataFrame, Dict[str, Any]]) -> np.ndarray:
        """
        Predict risk levels.
        
        Args:
            data: Input data for prediction
            
        Returns:
            Predicted risk levels
        """
        if not self.is_trained:
            raise ValueError("Model must be trained before prediction")
        
        # Preprocess data
        X = self.preprocess(data)
        
        # Make predictions
        predictions = self.model.predict(X)
        
        # Convert numeric predictions to risk levels
        risk_levels = []
        for pred in predictions:
            if pred <= self.risk_thresholds['low'] * 3:  # Assuming 3 classes (0,1,2)
                risk_levels.append('low')
            elif pred <= self.risk_thresholds['medium'] * 3:
                risk_levels.append('medium')
            else:
                risk_levels.append('high')
        
        return np.array(risk_levels)
    
    def predict_proba(self, data: Union[pd.DataFrame, Dict[str, Any]]) -> np.ndarray:
        """
        Predict risk probabilities.
        
        Args:
            data: Input data for prediction
            
        Returns:
            Prediction probabilities for each risk level
        """
        if not self.is_trained:
            raise ValueError("Model must be trained before prediction")
        
        # Preprocess data
        X = self.preprocess(data)
        
        # Get calibrated probabilities
        if self.calibrated_model:
            probabilities = self.calibrated_model.predict_proba(X)
        else:
            probabilities = self.model.predict_proba(X)
        
        return probabilities
    
    def assess_risk(self, applicant_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Comprehensive risk assessment for a single applicant.
        
        Args:
            applicant_data: Dictionary containing applicant and loan information
            
        Returns:
            Comprehensive risk assessment results
        """
        start_time = datetime.now()
        
        # Preprocess data
        X = self.preprocess(applicant_data)
        
        # Get predictions and probabilities
        risk_level = self.predict(applicant_data)[0]
        probabilities = self.predict_proba(applicant_data)[0]
        
        # Calculate risk score (0-100)
        risk_score = self._calculate_risk_score(probabilities)
        
        # Get feature contributions
        feature_contributions = self._get_feature_contributions(X)
        
        # Generate risk factors
        risk_factors = self._analyze_risk_factors(applicant_data, feature_contributions)
        
        # Generate recommendations
        recommendations = self._generate_recommendations(risk_level, risk_factors)
        
        # Calculate confidence
        confidence = max(probabilities)
        
        processing_time = (datetime.now() - start_time).total_seconds()
        
        return {
            'risk_level': risk_level,
            'risk_score': risk_score,
            'probabilities': {
                'low': float(probabilities[0]),
                'medium': float(probabilities[1]) if len(probabilities) > 1 else 0.0,
                'high': float(probabilities[2]) if len(probabilities) > 2 else 0.0
            },
            'confidence': confidence,
            'risk_factors': risk_factors,
            'feature_contributions': feature_contributions,
            'recommendations': recommendations,
            'processing_time': processing_time,
            'assessment_timestamp': datetime.now().isoformat()
        }
    
    def _calculate_risk_score(self, probabilities: np.ndarray) -> float:
        """Calculate risk score from probabilities (0-100)."""
        # Weighted sum where higher risk levels contribute more
        weights = [0, 0.5, 1.0]  # low, medium, high
        risk_score = sum(p * w for p, w in zip(probabilities, weights)) * 100
        return min(100, max(0, risk_score))
    
    def _get_feature_contributions(self, X: np.ndarray) -> Dict[str, float]:
        """Get feature contributions to the risk assessment."""
        if not hasattr(self.model, 'feature_importances_'):
            return {}
        
        # Get feature importances
        importances = self.model.feature_importances_
        
        # Map to feature names
        contributions = {}
        for i, importance in enumerate(importances):
            if i < len(self.feature_names):
                contributions[self.feature_names[i]] = float(importance)
        
        return contributions
    
    def _analyze_risk_factors(self, applicant_data: Dict[str, Any], 
                             contributions: Dict[str, float]) -> List[Dict[str, Any]]:
        """Analyze specific risk factors for the applicant."""
        risk_factors = []
        
        # Credit score factor
        credit_score = applicant_data.get('credit_score', 0)
        if credit_score < 600:
            risk_factors.append({
                'factor': 'Credit Score',
                'value': credit_score,
                'impact': 'high',
                'contribution': contributions.get('credit_score', 0),
                'description': 'Low credit score indicates higher risk'
            })
        elif credit_score < 700:
            risk_factors.append({
                'factor': 'Credit Score',
                'value': credit_score,
                'impact': 'medium',
                'contribution': contributions.get('credit_score', 0),
                'description': 'Fair credit score requires monitoring'
            })
        
        # Debt-to-income ratio
        dti = applicant_data.get('debt_to_income', 0)
        if dti > 0.43:
            risk_factors.append({
                'factor': 'Debt-to-Income Ratio',
                'value': f"{dti:.1%}",
                'impact': 'high',
                'contribution': contributions.get('debt_to_income', 0),
                'description': 'High DTI ratio indicates payment difficulty'
            })
        
        # Employment duration
        emp_duration = applicant_data.get('employment_duration', 0)
        if emp_duration < 2:
            risk_factors.append({
                'factor': 'Employment Duration',
                'value': f"{emp_duration} years",
                'impact': 'medium',
                'contribution': contributions.get('employment_duration', 0),
                'description': 'Short employment history affects stability'
            })
        
        # Income level
        income = applicant_data.get('annual_income', 0)
        if income < 35000:
            risk_factors.append({
                'factor': 'Income Level',
                'value': f"${income:,}",
                'impact': 'medium',
                'contribution': contributions.get('income_level', 0),
                'description': 'Low income level may affect repayment capacity'
            })
        
        return risk_factors
    
    def _generate_recommendations(self, risk_level: str, 
                                 risk_factors: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Generate recommendations based on risk assessment."""
        recommendations = []
        
        if risk_level == 'high':
            recommendations.append({
                'action': 'manual_review',
                'priority': 'high',
                'description': 'High risk application requires manual underwriting review',
                'reasoning': 'Multiple risk factors identified'
            })
            recommendations.append({
                'action': 'request_additional_documents',
                'priority': 'medium',
                'description': 'Request additional income verification documents',
                'reasoning': 'Strengthen application with more evidence'
            })
        elif risk_level == 'medium':
            recommendations.append({
                'action': 'enhanced_monitoring',
                'priority': 'medium',
                'description': 'Implement enhanced monitoring for this loan',
                'reasoning': 'Medium risk requires closer attention'
            })
        else:  # low risk
            recommendations.append({
                'action': 'standard_processing',
                'priority': 'low',
                'description': 'Proceed with standard loan processing',
                'reasoning': 'Low risk profile meets criteria'
            })
        
        # Add specific recommendations based on risk factors
        for factor in risk_factors:
            if factor['factor'] == 'Credit Score' and factor['impact'] == 'high':
                recommendations.append({
                    'action': 'credit_improvement_plan',
                    'priority': 'medium',
                    'description': 'Suggest credit improvement plan to applicant',
                    'reasoning': 'Credit score improvement could reduce risk'
                })
        
        return recommendations
    
    def batch_assess(self, applicant_data_list: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Assess risk for multiple applicants.
        
        Args:
            applicant_data_list: List of applicant data dictionaries
            
        Returns:
            List of risk assessment results
        """
        results = []
        for applicant_data in applicant_data_list:
            result = self.assess_risk(applicant_data)
            results.append(result)
        
        return results
    
    def get_risk_distribution(self, data: Union[pd.DataFrame, List[Dict[str, Any]]]) -> Dict[str, Any]:
        """
        Get risk distribution statistics for a dataset.
        
        Args:
            data: Dataset to analyze
            
        Returns:
            Risk distribution statistics
        """
        if isinstance(data, list):
            df = pd.DataFrame(data)
        else:
            df = data.copy()
        
        # Get predictions
        risk_levels = self.predict(df)
        probabilities = self.predict_proba(df)
        
        # Calculate distribution
        distribution = pd.Series(risk_levels).value_counts(normalize=True).to_dict()
        
        # Calculate average risk scores
        risk_scores = [self._calculate_risk_score(prob) for prob in probabilities]
        
        return {
            'risk_distribution': distribution,
            'average_risk_score': np.mean(risk_scores),
            'risk_score_std': np.std(risk_scores),
            'total_applicants': len(risk_levels),
            'high_risk_count': sum(1 for level in risk_levels if level == 'high'),
            'medium_risk_count': sum(1 for level in risk_levels if level == 'medium'),
            'low_risk_count': sum(1 for level in risk_levels if level == 'low')
        }
    
    def validate_input(self, data: Union[pd.DataFrame, Dict[str, Any]]) -> bool:
        """Validate input data for risk assessment."""
        if not super().validate_input(data):
            return False
        
        # Check for required fields
        required_fields = ['credit_score', 'annual_income', 'debt_to_income']
        
        if isinstance(data, dict):
            missing_fields = [field for field in required_fields if field not in data]
            if missing_fields:
                self.logger.error(f"Missing required fields: {missing_fields}")
                return False
        elif isinstance(data, pd.DataFrame):
            missing_columns = [col for col in required_fields if col not in data.columns]
            if missing_columns:
                self.logger.error(f"Missing required columns: {missing_columns}")
                return False
        
        return True
