"""
Enhanced BaseModel with System Protection Integration
"""

import logging
import json
from datetime import datetime
from typing import Dict, Any, List, Optional, Union
from abc import ABC, abstractmethod
from dataclasses import dataclass, field
import numpy as np
import pandas as pd

from ..core.system_protection import (
    system_protector, 
    protect_operation, 
    validate_data, 
    ProtectionLevel,
    DataIntegrityCheck
)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@dataclass
class ModelMetrics:
    """Enhanced model metrics with protection"""
    accuracy: float = 0.0
    precision: float = 0.0
    recall: float = 0.0
    f1_score: float = 0.0
    auc_roc: float = 0.0
    processing_time: float = 0.0
    memory_usage: float = 0.0
    error_count: int = 0
    last_updated: datetime = field(default_factory=datetime.now)
    data_integrity_score: float = 1.0
    protection_level: str = "normal"

class ProtectedBaseModel(ABC):
    """Enhanced base model with comprehensive protection mechanisms"""
    
    def __init__(self, model_name: str, version: str = "1.0.0"):
        self.model_name = model_name
        self.version = version
        self.model_id = f"{model_name}_{version}_{datetime.now().strftime('%Y%m%d_%H%M%S')}"
        self.is_trained = False
        self.metrics = ModelMetrics()
        self.metadata = {
            "created_at": datetime.now(),
            "last_trained": None,
            "training_samples": 0,
            "features": [],
            "model_type": self.__class__.__name__,
            "protection_enabled": True
        }
        self.logger = logging.getLogger(f"{model_name}_python")
        
        # Protection attributes
        self._operation_history: List[Dict] = []
        self._validation_cache: Dict[str, DataIntegrityCheck] = {}
        self._error_recovery_attempts = 0
        self._max_recovery_attempts = 3
        
        self.logger.info(f"Initialized {model_name} model with protection")
    
    @protect_operation(level=ProtectionLevel.HIGH)
    @validate_data()
    def preprocess(self, data: Union[Dict, List[Dict]], **kwargs) -> Any:
        """Protected preprocessing with validation"""
        try:
            self._log_operation("preprocess", {"data_size": len(data) if isinstance(data, list) else 1})
            
            # Data integrity check
            if isinstance(data, dict):
                validation = system_protector.validate_input_data(data)
                if not validation.is_valid:
                    self.logger.error(f"Data validation failed: {validation.issues}")
                    raise ValueError(f"Invalid data: {validation.issues}")
                
                # Cache validation result
                self._validation_cache[validation.checksum] = validation
            
            # Call actual preprocessing
            processed_data = self._preprocess_data(data, **kwargs)
            
            # Update metrics
            self.metrics.processing_time = self._calculate_processing_time()
            self.metrics.data_integrity_score = self._calculate_integrity_score()
            
            return processed_data
            
        except Exception as e:
            self._handle_error("preprocess", e)
            raise
    
    @protect_operation(level=ProtectionLevel.HIGH)
    def train(self, X: Any, y: Any, **kwargs) -> Dict[str, Any]:
        """Protected training with safeguards"""
        try:
            self._log_operation("train", {"samples": len(X) if hasattr(X, '__len__') else 0})
            
            # Validate training data
            if not self._validate_training_data(X, y):
                raise ValueError("Invalid training data")
            
            # Check system health before training
            health = system_protector.check_system_health()
            if health.state.value in ["critical", "degraded"]:
                self.logger.warning(f"System health {health.state.value} - training may be affected")
            
            # Perform training
            training_result = self._train_model(X, y, **kwargs)
            
            # Update metadata and metrics
            self.is_trained = True
            self.metadata["last_trained"] = datetime.now()
            self.metadata["training_samples"] = len(X) if hasattr(X, '__len__') else 0
            self.metrics.last_updated = datetime.now()
            
            self.logger.info(f"Model training completed successfully")
            return training_result
            
        except Exception as e:
            self._handle_error("train", e)
            raise
    
    @protect_operation(level=ProtectionLevel.MEDIUM)
    def predict(self, data: Any, **kwargs) -> Any:
        """Protected prediction with validation"""
        if not self.is_trained:
            raise ValueError("Model must be trained before prediction")
        
        try:
            self._log_operation("predict", {"data_size": len(data) if hasattr(data, '__len__') else 1})
            
            # Validate input data
            validation = self._validate_prediction_input(data)
            if not validation.is_valid:
                raise ValueError(f"Invalid prediction data: {validation.issues}")
            
            # Perform prediction
            prediction = self._predict_model(data, **kwargs)
            
            # Update metrics
            self.metrics.processing_time = self._calculate_processing_time()
            
            return prediction
            
        except Exception as e:
            self._handle_error("predict", e)
            raise
    
    @protect_operation(level=ProtectionLevel.MEDIUM)
    def evaluate(self, X: Any, y: Any, **kwargs) -> Dict[str, float]:
        """Protected evaluation with integrity checks"""
        if not self.is_trained:
            raise ValueError("Model must be trained before evaluation")
        
        try:
            self._log_operation("evaluate", {"samples": len(X) if hasattr(X, '__len__') else 0})
            
            # Validate evaluation data
            if not self._validate_evaluation_data(X, y):
                raise ValueError("Invalid evaluation data")
            
            # Perform evaluation
            evaluation_result = self._evaluate_model(X, y, **kwargs)
            
            # Update metrics
            self._update_metrics(evaluation_result)
            
            return evaluation_result
            
        except Exception as e:
            self._handle_error("evaluate", e)
            raise
    
    def _validate_training_data(self, X: Any, y: Any) -> bool:
        """Validate training data integrity"""
        try:
            # Check if data is not empty
            if X is None or y is None:
                return False
            
            # Check data consistency
            if hasattr(X, '__len__') and hasattr(y, '__len__'):
                if len(X) != len(y):
                    return False
                if len(X) == 0:
                    return False
            
            # Check for NaN values in numeric data
            if isinstance(X, (np.ndarray, pd.DataFrame)):
                if isinstance(X, pd.DataFrame):
                    if X.isna().any().any():
                        self.logger.warning("Training data contains NaN values")
                else:
                    if np.isnan(X).any():
                        self.logger.warning("Training data contains NaN values")
            
            return True
            
        except Exception as e:
            self.logger.error(f"Training data validation failed: {e}")
            return False
    
    def _validate_prediction_input(self, data: Any) -> DataIntegrityCheck:
        """Validate prediction input data"""
        issues = []
        
        try:
            # Check data structure
            if data is None:
                issues.append("Prediction data cannot be None")
                return DataIntegrityCheck(False, "", datetime.now(), issues, "critical")
            
            # Check data type compatibility
            if hasattr(data, 'shape') and len(data.shape) == 0:
                issues.append("Invalid data shape for prediction")
            
            # Check for missing values
            if isinstance(data, pd.DataFrame):
                if data.isna().any().any():
                    issues.append("Prediction data contains missing values")
            
            return DataIntegrityCheck(
                is_valid=len(issues) == 0,
                checksum=str(hash(str(data))),
                timestamp=datetime.now(),
                issues=issues,
                severity="warning" if issues else "info"
            )
            
        except Exception as e:
            issues.append(f"Validation error: {str(e)}")
            return DataIntegrityCheck(False, "", datetime.now(), issues, "critical")
    
    def _validate_evaluation_data(self, X: Any, y: Any) -> bool:
        """Validate evaluation data"""
        return self._validate_training_data(X, y)
    
    def _calculate_processing_time(self) -> float:
        """Calculate processing time for last operation"""
        if len(self._operation_history) > 0:
            last_op = self._operation_history[-1]
            if "duration" in last_op:
                return last_op["duration"]
        return 0.0
    
    def _calculate_integrity_score(self) -> float:
        """Calculate data integrity score"""
        if not self._validation_cache:
            return 1.0
        
        valid_checks = sum(1 for check in self._validation_cache.values() if check.is_valid)
        return valid_checks / len(self._validation_cache)
    
    def _update_metrics(self, evaluation_result: Dict[str, float]):
        """Update model metrics from evaluation"""
        for metric, value in evaluation_result.items():
            if hasattr(self.metrics, metric):
                setattr(self.metrics, metric, value)
        
        self.metrics.last_updated = datetime.now()
    
    def _log_operation(self, operation: str, details: Dict[str, Any]):
        """Log operation with details"""
        log_entry = {
            "operation": operation,
            "timestamp": datetime.now(),
            "details": details,
            "model_id": self.model_id
        }
        
        self._operation_history.append(log_entry)
        
        # Limit history size
        if len(self._operation_history) > 1000:
            self._operation_history.pop(0)
        
        self.logger.info(f"Operation logged: {operation}")
    
    def _handle_error(self, operation: str, error: Exception):
        """Handle operation errors with recovery"""
        self.metrics.error_count += 1
        
        # Log error
        self.logger.error(f"Error in {operation}: {str(error)}")
        
        # Attempt recovery if within limits
        if self._error_recovery_attempts < self._max_recovery_attempts:
            self._attempt_error_recovery(operation, error)
            self._error_recovery_attempts += 1
        else:
            self.logger.critical(f"Max recovery attempts reached for {operation}")
            # Could trigger system protection here
    
    def _attempt_error_recovery(self, operation: str, error: Exception):
        """Attempt to recover from error"""
        self.logger.info(f"Attempting error recovery for {operation}")
        
        # Recovery strategies based on operation type
        if operation == "train":
            # Reset model state
            self.is_trained = False
            self.metrics = ModelMetrics()
        
        elif operation == "predict":
            # Clear validation cache
            self._validation_cache.clear()
        
        # Could add more sophisticated recovery strategies
    
    def get_protection_status(self) -> Dict[str, Any]:
        """Get model protection status"""
        return {
            "model_id": self.model_id,
            "protection_enabled": self.metadata.get("protection_enabled", True),
            "error_count": self.metrics.error_count,
            "data_integrity_score": self.metrics.data_integrity_score,
            "operation_history_size": len(self._operation_history),
            "validation_cache_size": len(self._validation_cache),
            "recovery_attempts": self._error_recovery_attempts,
            "last_operation": self._operation_history[-1] if self._operation_history else None
        }
    
    def reset_protection_state(self):
        """Reset protection state"""
        self._operation_history.clear()
        self._validation_cache.clear()
        self._error_recovery_attempts = 0
        self.metrics.error_count = 0
        self.logger.info("Protection state reset")
    
    # Abstract methods to be implemented by subclasses
    @abstractmethod
    def _preprocess_data(self, data: Union[Dict, List[Dict]], **kwargs) -> Any:
        """Actual preprocessing implementation"""
        pass
    
    @abstractmethod
    def _train_model(self, X: Any, y: Any, **kwargs) -> Dict[str, Any]:
        """Actual training implementation"""
        pass
    
    @abstractmethod
    def _predict_model(self, data: Any, **kwargs) -> Any:
        """Actual prediction implementation"""
        pass
    
    @abstractmethod
    def _evaluate_model(self, X: Any, y: Any, **kwargs) -> Dict[str, float]:
        """Actual evaluation implementation"""
        pass
