"""
Base Model for CreditMind AI
===========================

This module provides the base class for all AI models in the CreditMind system,
ensuring consistent interface, logging, and model management across all implementations.
"""

import os
import json
import logging
import pickle
import joblib
from abc import ABC, abstractmethod
from datetime import datetime
from typing import Dict, Any, Optional, Union
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score


class BaseModel(ABC):
    """
    Abstract base class for all CreditMind AI models.
    
    Provides common functionality for model initialization, training, prediction,
    evaluation, and persistence.
    """
    
    def __init__(self, model_name: str, config: Optional[Dict[str, Any]] = None):
        """
        Initialize the base model.
        
        Args:
            model_name: Name of the model
            config: Model configuration dictionary
        """
        self.model_name = model_name
        self.config = config or {}
        self.model = None
        self.is_trained = False
        self.version = "1.0.0"
        self.created_at = datetime.now()
        self.last_updated = datetime.now()
        
        # Setup logging
        self.logger = self._setup_logger()
        
        # Model metadata
        self.metadata = {
            "name": model_name,
            "version": self.version,
            "created_at": self.created_at.isoformat(),
            "last_updated": self.last_updated.isoformat(),
            "config": self.config,
            "performance_metrics": {},
            "feature_importance": {},
            "training_data_shape": None
        }
        
        # Paths for model persistence
        self.models_dir = Path("models")
        self.models_dir.mkdir(exist_ok=True)
        self.model_path = self.models_dir / f"{model_name}_model.pkl"
        self.metadata_path = self.models_dir / f"{model_name}_metadata.json"
        
        self.logger.info(f"Initialized {model_name} model")
    
    def _setup_logger(self) -> logging.Logger:
        """Setup logger for the model."""
        logger = logging.getLogger(self.model_name)
        logger.setLevel(logging.INFO)
        
        if not logger.handlers:
            handler = logging.StreamHandler()
            formatter = logging.Formatter(
                '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
            )
            handler.setFormatter(formatter)
            logger.addHandler(handler)
        
        return logger
    
    @abstractmethod
    def preprocess(self, data: Union[pd.DataFrame, Dict[str, Any]]) -> np.ndarray:
        """
        Preprocess input data for the model.
        
        Args:
            data: Input data to preprocess
            
        Returns:
            Preprocessed data as numpy array
        """
        pass
    
    @abstractmethod
    def train(self, X: np.ndarray, y: np.ndarray, **kwargs) -> Dict[str, Any]:
        """
        Train the model.
        
        Args:
            X: Training features
            y: Training labels
            **kwargs: Additional training parameters
            
        Returns:
            Training metrics and results
        """
        pass
    
    @abstractmethod
    def predict(self, data: Union[pd.DataFrame, Dict[str, Any]]) -> np.ndarray:
        """
        Make predictions on new data.
        
        Args:
            data: Input data for prediction
            
        Returns:
            Model predictions
        """
        pass
    
    @abstractmethod
    def predict_proba(self, data: Union[pd.DataFrame, Dict[str, Any]]) -> np.ndarray:
        """
        Make probability predictions.
        
        Args:
            data: Input data for prediction
            
        Returns:
            Prediction probabilities
        """
        pass
    
    def evaluate(self, X_test: np.ndarray, y_test: np.ndarray) -> Dict[str, float]:
        """
        Evaluate model performance.
        
        Args:
            X_test: Test features
            y_test: Test labels
            
        Returns:
            Dictionary of evaluation metrics
        """
        if not self.is_trained:
            raise ValueError("Model must be trained before evaluation")
        
        # Make predictions
        y_pred = self.predict(X_test)
        
        # Calculate metrics
        metrics = {
            "accuracy": accuracy_score(y_test, y_pred),
            "precision": precision_score(y_test, y_pred, average='weighted', zero_division=0),
            "recall": recall_score(y_test, y_pred, average='weighted', zero_division=0),
            "f1_score": f1_score(y_test, y_pred, average='weighted', zero_division=0)
        }
        
        # Update metadata
        self.metadata["performance_metrics"] = metrics
        self.metadata["last_updated"] = datetime.now().isoformat()
        
        self.logger.info(f"Model evaluation completed: {metrics}")
        return metrics
    
    def save_model(self, path: Optional[str] = None) -> str:
        """
        Save the trained model and metadata.
        
        Args:
            path: Optional custom path to save model
            
        Returns:
            Path where model was saved
        """
        if not self.is_trained:
            raise ValueError("Model must be trained before saving")
        
        save_path = Path(path) if path else self.model_path
        
        # Save model
        joblib.dump(self.model, save_path)
        
        # Save metadata
        metadata_path = save_path.with_suffix('.json')
        with open(metadata_path, 'w') as f:
            json.dump(self.metadata, f, indent=2)
        
        self.logger.info(f"Model saved to {save_path}")
        return str(save_path)
    
    def load_model(self, path: Optional[str] = None) -> None:
        """
        Load a trained model and metadata.
        
        Args:
            path: Optional custom path to load model from
        """
        load_path = Path(path) if path else self.model_path
        
        if not load_path.exists():
            raise FileNotFoundError(f"Model file not found: {load_path}")
        
        # Load model
        self.model = joblib.load(load_path)
        
        # Load metadata
        metadata_path = load_path.with_suffix('.json')
        if metadata_path.exists():
            with open(metadata_path, 'r') as f:
                self.metadata = json.load(f)
        
        self.is_trained = True
        self.logger.info(f"Model loaded from {load_path}")
    
    def get_feature_importance(self) -> Dict[str, float]:
        """
        Get feature importance from the model.
        
        Returns:
            Dictionary of feature importance scores
        """
        if not self.is_trained:
            raise ValueError("Model must be trained before getting feature importance")
        
        # This should be implemented by specific models
        return self.metadata.get("feature_importance", {})
    
    def get_model_info(self) -> Dict[str, Any]:
        """
        Get comprehensive model information.
        
        Returns:
            Dictionary with model metadata and status
        """
        return {
            "name": self.model_name,
            "version": self.version,
            "is_trained": self.is_trained,
            "created_at": self.created_at.isoformat(),
            "last_updated": self.last_updated.isoformat(),
            "config": self.config,
            "performance_metrics": self.metadata.get("performance_metrics", {}),
            "feature_importance": self.get_feature_importance()
        }
    
    def update_config(self, new_config: Dict[str, Any]) -> None:
        """
        Update model configuration.
        
        Args:
            new_config: New configuration parameters
        """
        self.config.update(new_config)
        self.metadata["config"] = self.config
        self.metadata["last_updated"] = datetime.now().isoformat()
        self.logger.info("Model configuration updated")
    
    def log_performance(self, metrics: Dict[str, float]) -> None:
        """
        Log performance metrics.
        
        Args:
            metrics: Performance metrics to log
        """
        for metric, value in metrics.items():
            self.logger.info(f"{metric}: {value:.4f}")
        
        # Update metadata
        self.metadata["performance_metrics"].update(metrics)
        self.metadata["last_updated"] = datetime.now().isoformat()
    
    def validate_input(self, data: Union[pd.DataFrame, Dict[str, Any]]) -> bool:
        """
        Validate input data format and structure.
        
        Args:
            data: Input data to validate
            
        Returns:
            True if data is valid, False otherwise
        """
        # Basic validation - should be overridden by specific models
        if data is None:
            self.logger.error("Input data is None")
            return False
        
        if isinstance(data, dict) and len(data) == 0:
            self.logger.error("Input dictionary is empty")
            return False
        
        if isinstance(data, pd.DataFrame) and data.empty:
            self.logger.error("Input DataFrame is empty")
            return False
        
        return True
    
    def create_prediction_report(self, 
                              data: Union[pd.DataFrame, Dict[str, Any]], 
                              predictions: np.ndarray,
                              probabilities: Optional[np.ndarray] = None) -> Dict[str, Any]:
        """
        Create a comprehensive prediction report.
        
        Args:
            data: Input data used for prediction
            predictions: Model predictions
            probabilities: Optional prediction probabilities
            
        Returns:
            Prediction report dictionary
        """
        report = {
            "model_name": self.model_name,
            "model_version": self.version,
            "prediction_timestamp": datetime.now().isoformat(),
            "input_data_shape": data.shape if hasattr(data, 'shape') else len(data),
            "predictions": predictions.tolist() if hasattr(predictions, 'tolist') else predictions,
            "prediction_count": len(predictions)
        }
        
        if probabilities is not None:
            report["probabilities"] = probabilities.tolist() if hasattr(probabilities, 'tolist') else probabilities
        
        # Add confidence scores if available
        if hasattr(predictions, 'max'):
            report["max_confidence"] = float(np.max(predictions))
        
        return report
    
    def __repr__(self) -> str:
        """String representation of the model."""
        return f"{self.__class__.__name__}(name='{self.model_name}', version='{self.version}', trained={self.is_trained})"
    
    def __str__(self) -> str:
        """String representation of the model."""
        return f"{self.model_name} v{self.version} - {'Trained' if self.is_trained else 'Untrained'}"
