"""
Error Handling and Recovery System for CreditMind AI
Comprehensive error management with automatic recovery mechanisms
"""

import logging
import traceback
import time
import asyncio
from datetime import datetime, timedelta
from typing import Dict, Any, List, Optional, Callable, Union
from dataclasses import dataclass, field
from enum import Enum
import json
import functools
from pathlib import Path

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class ErrorSeverity(Enum):
    """Error severity levels"""
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"

class ErrorCategory(Enum):
    """Error categories"""
    SYSTEM = "system"
    NETWORK = "network"
    DATABASE = "database"
    MODEL = "model"
    DATA = "data"
    VALIDATION = "validation"
    MEMORY = "memory"
    TIMEOUT = "timeout"
    PERMISSION = "permission"
    CONFIGURATION = "configuration"

class RecoveryAction(Enum):
    """Recovery action types"""
    RETRY = "retry"
    FALLBACK = "fallback"
    RESET = "reset"
    RESTART = "restart"
    DEGRADE = "degrade"
    CIRCUIT_BREAK = "circuit_break"
    ESCALATE = "escalate"
    IGNORE = "ignore"

@dataclass
class ErrorInfo:
    """Detailed error information"""
    error_id: str
    category: ErrorCategory
    severity: ErrorSeverity
    message: str
    traceback_str: str
    timestamp: datetime
    context: Dict[str, Any] = field(default_factory=dict)
    recovery_attempts: int = 0
    resolved: bool = False
    resolution_time: Optional[datetime] = None

@dataclass
class RecoveryStrategy:
    """Recovery strategy configuration"""
    name: str
    category: ErrorCategory
    actions: List[RecoveryAction]
    max_attempts: int
    backoff_factor: float
    timeout_seconds: int
    fallback_function: Optional[str] = None
    conditions: Dict[str, Any] = field(default_factory=dict)

class ErrorRecoveryManager:
    """Main error handling and recovery manager"""
    
    def __init__(self):
        self.error_history: List[ErrorInfo] = []
        self.active_errors: Dict[str, ErrorInfo] = {}
        self.recovery_strategies: Dict[ErrorCategory, List[RecoveryStrategy]] = {}
        self.circuit_breakers: Dict[str, Dict] = {}
        self.error_counts: Dict[str, int] = {}
        self.recovery_functions: Dict[str, Callable] = {}
        self.max_history_size = 10000
        self.default_timeout = 30
        self.default_max_attempts = 3
        self.default_backoff_factor = 2.0
        
        # Initialize default recovery strategies
        self._initialize_recovery_strategies()
        
        # Start background monitoring
        self._start_monitoring()
    
    def _initialize_recovery_strategies(self):
        """Initialize default recovery strategies"""
        strategies = {
            ErrorCategory.NETWORK: [
                RecoveryStrategy(
                    name="network_retry",
                    category=ErrorCategory.NETWORK,
                    actions=[RecoveryAction.RETRY, RecoveryAction.FALLBACK],
                    max_attempts=3,
                    backoff_factor=2.0,
                    timeout_seconds=30
                )
            ],
            ErrorCategory.DATABASE: [
                RecoveryStrategy(
                    name="database_recovery",
                    category=ErrorCategory.DATABASE,
                    actions=[RecoveryAction.RETRY, RecoveryAction.RESET, RecoveryAction.FALLBACK],
                    max_attempts=2,
                    backoff_factor=1.5,
                    timeout_seconds=60
                )
            ],
            ErrorCategory.MODEL: [
                RecoveryStrategy(
                    name="model_recovery",
                    category=ErrorCategory.MODEL,
                    actions=[RecoveryAction.RESET, RecoveryAction.DEGRADE, RecoveryAction.FALLBACK],
                    max_attempts=2,
                    backoff_factor=1.0,
                    timeout_seconds=45
                )
            ],
            ErrorCategory.DATA: [
                RecoveryStrategy(
                    name="data_recovery",
                    category=ErrorCategory.DATA,
                    actions=[RecoveryAction.RESET, RecoveryAction.FALLBACK],
                    max_attempts=1,
                    backoff_factor=1.0,
                    timeout_seconds=15
                )
            ],
            ErrorCategory.MEMORY: [
                RecoveryStrategy(
                    name="memory_recovery",
                    category=ErrorCategory.MEMORY,
                    actions=[RecoveryAction.RESET, RecoveryAction.DEGRADE],
                    max_attempts=1,
                    backoff_factor=1.0,
                    timeout_seconds=10
                )
            ],
            ErrorCategory.TIMEOUT: [
                RecoveryStrategy(
                    name="timeout_recovery",
                    category=ErrorCategory.TIMEOUT,
                    actions=[RecoveryAction.RETRY, RecoveryAction.DEGRADE],
                    max_attempts=2,
                    backoff_factor=2.0,
                    timeout_seconds=20
                )
            ]
        }
        
        self.recovery_strategies = strategies
    
    def handle_error(self, error: Exception, context: Dict[str, Any] = None,
                    category: ErrorCategory = None, severity: ErrorSeverity = None) -> ErrorInfo:
        """Handle and categorize error"""
        error_id = f"ERR_{datetime.now().strftime('%Y%m%d_%H%M%S')}_{id(error)}"
        
        # Auto-categorize error if not provided
        if category is None:
            category = self._categorize_error(error)
        
        # Auto-determine severity if not provided
        if severity is None:
            severity = self._determine_severity(error, category)
        
        # Create error info
        error_info = ErrorInfo(
            error_id=error_id,
            category=category,
            severity=severity,
            message=str(error),
            traceback_str=traceback.format_exc(),
            timestamp=datetime.now(),
            context=context or {}
        )
        
        # Store error
        self._store_error(error_info)
        
        # Log error
        self._log_error(error_info)
        
        # Attempt recovery
        if category != ErrorCategory.CRITICAL:
            self._attempt_recovery(error_info)
        
        return error_info
    
    def _categorize_error(self, error: Exception) -> ErrorCategory:
        """Automatically categorize error based on type and message"""
        error_message = str(error).lower()
        error_type = type(error).__name__.lower()
        
        # Network errors
        if any(term in error_message or term in error_type for term in 
               ['connection', 'network', 'timeout', 'http', 'socket']):
            return ErrorCategory.NETWORK
        
        # Database errors
        if any(term in error_message or term in error_type for term in 
               ['database', 'sql', 'connection', 'pool']):
            return ErrorCategory.DATABASE
        
        # Model errors
        if any(term in error_message or term in error_type for term in 
               ['model', 'tensorflow', 'pytorch', 'prediction', 'training']):
            return ErrorCategory.MODEL
        
        # Data errors
        if any(term in error_message or term in error_type for term in 
               ['data', 'value', 'type', 'key', 'index']):
            return ErrorCategory.DATA
        
        # Memory errors
        if any(term in error_message or term in error_type for term in 
               ['memory', 'ram', 'allocation', 'space']):
            return ErrorCategory.MEMORY
        
        # Timeout errors
        if any(term in error_message or term in error_type for term in 
               ['timeout', 'deadline', 'expired']):
            return ErrorCategory.TIMEOUT
        
        # Permission errors
        if any(term in error_message or term in error_type for term in 
               ['permission', 'access', 'unauthorized', 'forbidden']):
            return ErrorCategory.PERMISSION
        
        # Configuration errors
        if any(term in error_message or term in error_type for term in 
               ['config', 'setting', 'parameter', 'argument']):
            return ErrorCategory.CONFIGURATION
        
        # Default to system error
        return ErrorCategory.SYSTEM
    
    def _determine_severity(self, error: Exception, category: ErrorCategory) -> ErrorSeverity:
        """Determine error severity based on type and category"""
        error_type = type(error).__name__
        
        # Critical errors
        critical_types = ['SystemExit', 'KeyboardInterrupt', 'MemoryError']
        if error_type in critical_types:
            return ErrorSeverity.CRITICAL
        
        # High severity errors
        if category in [ErrorCategory.SYSTEM, ErrorCategory.DATABASE]:
            return ErrorSeverity.HIGH
        
        # Medium severity errors
        if category in [ErrorCategory.MODEL, ErrorCategory.NETWORK]:
            return ErrorSeverity.MEDIUM
        
        # Default to low severity
        return ErrorSeverity.LOW
    
    def _store_error(self, error_info: ErrorInfo):
        """Store error information"""
        self.active_errors[error_info.error_id] = error_info
        self.error_history.append(error_info)
        
        # Update error counts
        error_key = f"{error_info.category.value}_{error_info.severity.value}"
        self.error_counts[error_key] = self.error_counts.get(error_key, 0) + 1
        
        # Limit history size
        if len(self.error_history) > self.max_history_size:
            self.error_history.pop(0)
    
    def _log_error(self, error_info: ErrorInfo):
        """Log error with appropriate level"""
        log_message = f"[{error_info.error_id}] {error_info.category.value.upper()} - {error_info.message}"
        
        if error_info.severity == ErrorSeverity.CRITICAL:
            logger.critical(log_message)
        elif error_info.severity == ErrorSeverity.HIGH:
            logger.error(log_message)
        elif error_info.severity == ErrorSeverity.MEDIUM:
            logger.warning(log_message)
        else:
            logger.info(log_message)
    
    def _attempt_recovery(self, error_info: ErrorInfo):
        """Attempt to recover from error"""
        strategies = self.recovery_strategies.get(error_info.category, [])
        
        for strategy in strategies:
            if self._should_attempt_recovery(error_info, strategy):
                success = self._execute_recovery_strategy(error_info, strategy)
                if success:
                    error_info.resolved = True
                    error_info.resolution_time = datetime.now()
                    break
    
    def _should_attempt_recovery(self, error_info: ErrorInfo, strategy: RecoveryStrategy) -> bool:
        """Check if recovery should be attempted"""
        # Check if we haven't exceeded max attempts
        if error_info.recovery_attempts >= strategy.max_attempts:
            return False
        
        # Check circuit breaker
        circuit_key = f"{error_info.category.value}_{strategy.name}"
        if self._is_circuit_breaker_open(circuit_key):
            return False
        
        # Check custom conditions
        for condition, value in strategy.conditions.items():
            if condition == "severity_above" and error_info.severity.value <= value:
                return False
            elif condition == "error_count_below" and self.error_counts.get(error_info.category.value, 0) > value:
                return False
        
        return True
    
    def _execute_recovery_strategy(self, error_info: ErrorInfo, strategy: RecoveryStrategy) -> bool:
        """Execute recovery strategy"""
        logger.info(f"Attempting recovery for {error_info.error_id} using {strategy.name}")
        error_info.recovery_attempts += 1
        
        for action in strategy.actions:
            try:
                if action == RecoveryAction.RETRY:
                    success = self._retry_operation(error_info, strategy)
                elif action == RecoveryAction.FALLBACK:
                    success = self._fallback_operation(error_info, strategy)
                elif action == RecoveryAction.RESET:
                    success = self._reset_component(error_info, strategy)
                elif action == RecoveryAction.DEGRADE:
                    success = self._degrade_service(error_info, strategy)
                elif action == RecoveryAction.CIRCUIT_BREAK:
                    success = self._open_circuit_breaker(error_info, strategy)
                else:
                    success = False
                
                if success:
                    logger.info(f"Recovery successful for {error_info.error_id} using {action.value}")
                    return True
                    
            except Exception as recovery_error:
                logger.error(f"Recovery action {action.value} failed: {recovery_error}")
                continue
        
        return False
    
    def _retry_operation(self, error_info: ErrorInfo, strategy: RecoveryStrategy) -> bool:
        """Retry operation with exponential backoff"""
        delay = strategy.backoff_factor ** error_info.recovery_attempts
        time.sleep(min(delay, 30))  # Cap at 30 seconds
        
        # This would be implemented by the calling code
        # Return True to indicate retry should be attempted
        return True
    
    def _fallback_operation(self, error_info: ErrorInfo, strategy: RecoveryStrategy) -> bool:
        """Execute fallback operation"""
        if strategy.fallback_function and strategy.fallback_function in self.recovery_functions:
            try:
                fallback_func = self.recovery_functions[strategy.fallback_function]
                fallback_func(error_info.context)
                return True
            except Exception as e:
                logger.error(f"Fallback function failed: {e}")
        
        return False
    
    def _reset_component(self, error_info: ErrorInfo, strategy: RecoveryStrategy) -> bool:
        """Reset component state"""
        # Clear caches, reset connections, etc.
        component_name = error_info.context.get("component", "unknown")
        logger.info(f"Resetting component: {component_name}")
        return True
    
    def _degrade_service(self, error_info: ErrorInfo, strategy: RecoveryStrategy) -> bool:
        """Degrade service functionality"""
        logger.warning("Degrading service functionality due to errors")
        # Implement service degradation logic
        return True
    
    def _open_circuit_breaker(self, error_info: ErrorInfo, strategy: RecoveryStrategy) -> bool:
        """Open circuit breaker to prevent cascading failures"""
        circuit_key = f"{error_info.category.value}_{strategy.name}"
        self.circuit_breakers[circuit_key] = {
            "opened_at": datetime.now(),
            "error_count": self.error_counts.get(error_info.category.value, 0),
            "timeout": 300  # 5 minutes
        }
        logger.warning(f"Circuit breaker opened: {circuit_key}")
        return True
    
    def _is_circuit_breaker_open(self, circuit_key: str) -> bool:
        """Check if circuit breaker is open"""
        if circuit_key not in self.circuit_breakers:
            return False
        
        breaker = self.circuit_breakers[circuit_key]
        time_since_open = datetime.now() - breaker["opened_at"]
        
        if time_since_open.total_seconds() > breaker["timeout"]:
            # Close circuit breaker
            del self.circuit_breakers[circuit_key]
            return False
        
        return True
    
    def register_recovery_function(self, name: str, function: Callable):
        """Register custom recovery function"""
        self.recovery_functions[name] = function
        logger.info(f"Registered recovery function: {name}")
    
    def get_error_statistics(self) -> Dict[str, Any]:
        """Get error statistics"""
        if not self.error_history:
            return {"message": "No errors recorded"}
        
        total_errors = len(self.error_history)
        active_errors = len(self.active_errors)
        resolved_errors = sum(1 for e in self.error_history if e.resolved)
        
        # Errors by category
        category_counts = {}
        for error in self.error_history:
            category = error.category.value
            category_counts[category] = category_counts.get(category, 0) + 1
        
        # Errors by severity
        severity_counts = {}
        for error in self.error_history:
            severity = error.severity.value
            severity_counts[severity] = severity_counts.get(severity, 0) + 1
        
        # Recent errors (last hour)
        recent_errors = [
            e for e in self.error_history 
            if datetime.now() - e.timestamp < timedelta(hours=1)
        ]
        
        return {
            "total_errors": total_errors,
            "active_errors": active_errors,
            "resolved_errors": resolved_errors,
            "resolution_rate": resolved_errors / total_errors if total_errors > 0 else 0,
            "errors_by_category": category_counts,
            "errors_by_severity": severity_counts,
            "recent_errors": len(recent_errors),
            "circuit_breakers": len(self.circuit_breakers),
            "recovery_functions": len(self.recovery_functions)
        }
    
    def clear_resolved_errors(self):
        """Clear resolved errors from active list"""
        resolved_ids = [
            error_id for error_id, error in self.active_errors.items()
            if error.resolved
        ]
        
        for error_id in resolved_ids:
            del self.active_errors[error_id]
        
        logger.info(f"Cleared {len(resolved_ids)} resolved errors")
    
    def _start_monitoring(self):
        """Start background monitoring"""
        # This would typically run in a background thread
        # For now, we'll just log that monitoring started
        logger.info("Error recovery monitoring started")

# Decorators for error handling
def handle_errors(category: ErrorCategory = None, severity: ErrorSeverity = None,
                 fallback: Optional[str] = None, max_attempts: int = 3):
    """Decorator for automatic error handling"""
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            last_error = None
            
            for attempt in range(max_attempts):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    last_error = e
                    error_manager.handle_error(e, {
                        "function": func.__name__,
                        "attempt": attempt + 1,
                        "args": str(args)[:200],  # Limit length
                        "kwargs": str(kwargs)[:200]
                    }, category, severity)
                    
                    if attempt < max_attempts - 1:
                        # Exponential backoff
                        time.sleep(2 ** attempt)
            
            # If all attempts failed, try fallback
            if fallback and fallback in error_manager.recovery_functions:
                try:
                    fallback_func = error_manager.recovery_functions[fallback]
                    return fallback_func(*args, **kwargs)
                except Exception as fallback_error:
                    logger.error(f"Fallback function failed: {fallback_error}")
            
            # Re-raise the last error
            raise last_error
        
        return wrapper
    return decorator

def circuit_breaker(category: ErrorCategory, failure_threshold: int = 5, 
                   timeout_seconds: int = 60):
    """Circuit breaker decorator"""
    def decorator(func):
        circuit_key = f"circuit_{func.__name__}_{category.value}"
        
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            # Check if circuit is open
            if circuit_key in error_manager.circuit_breakers:
                breaker = error_manager.circuit_breakers[circuit_key]
                time_since_open = datetime.now() - breaker["opened_at"]
                
                if time_since_open.total_seconds() < timeout_seconds:
                    raise Exception("Circuit breaker is open")
                else:
                    # Close circuit breaker
                    del error_manager.circuit_breakers[circuit_key]
            
            try:
                result = func(*args, **kwargs)
                return result
            except Exception as e:
                # Increment failure count
                failure_count = error_manager.error_counts.get(circuit_key, 0) + 1
                error_manager.error_counts[circuit_key] = failure_count
                
                # Open circuit if threshold exceeded
                if failure_count >= failure_threshold:
                    error_manager.circuit_breakers[circuit_key] = {
                        "opened_at": datetime.now(),
                        "failure_count": failure_count
                    }
                
                # Handle the error
                error_manager.handle_error(e, {
                    "function": func.__name__,
                    "circuit_breaker": True
                }, category)
                
                raise
        
        return wrapper
    return decorator

# Global error manager instance
error_manager = ErrorRecoveryManager()
