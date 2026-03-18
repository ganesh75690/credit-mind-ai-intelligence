"""
System Protection Module for CreditMind AI
Provides comprehensive protection mechanisms to prevent mismatches during system processing
"""

import logging
import json
import hashlib
import uuid
from datetime import datetime, timedelta
from typing import Dict, Any, List, Optional, Tuple
from dataclasses import dataclass, asdict
from enum import Enum
import asyncio
from pathlib import Path

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class ProtectionLevel(Enum):
    """Protection levels for system operations"""
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"

class SystemState(Enum):
    """System operational states"""
    HEALTHY = "healthy"
    WARNING = "warning"
    DEGRADED = "degraded"
    CRITICAL = "critical"
    OFFLINE = "offline"

@dataclass
class DataIntegrityCheck:
    """Data integrity validation result"""
    is_valid: bool
    checksum: str
    timestamp: datetime
    issues: List[str]
    severity: str

@dataclass
class SystemHealth:
    """System health status"""
    state: SystemState
    cpu_usage: float
    memory_usage: float
    disk_usage: float
    active_processes: int
    error_rate: float
    last_check: datetime
    uptime: float

@dataclass
class ProtectionRule:
    """System protection rule"""
    id: str
    name: str
    description: str
    level: ProtectionLevel
    enabled: bool
    conditions: Dict[str, Any]
    actions: List[str]
    created_at: datetime
    last_triggered: Optional[datetime] = None

class SystemProtector:
    """Main system protection class"""
    
    def __init__(self, config_path: Optional[str] = None):
        self.config_path = config_path or "config/protection_config.json"
        self.rules: Dict[str, ProtectionRule] = {}
        self.health_history: List[SystemHealth] = []
        self.integrity_cache: Dict[str, DataIntegrityCheck] = {}
        self.active_locks: Dict[str, datetime] = {}
        self.error_counts: Dict[str, int] = {}
        self.max_errors_before_block = 10
        self.lock_duration = timedelta(minutes=5)
        self.health_check_interval = 60  # seconds
        self.max_history_size = 1000
        
        # Initialize default protection rules
        self._initialize_default_rules()
        
    def _initialize_default_rules(self):
        """Initialize default protection rules"""
        default_rules = [
            ProtectionRule(
                id="data_validation",
                name="Data Validation Rule",
                description="Validate all input data before processing",
                level=ProtectionLevel.HIGH,
                enabled=True,
                conditions={"data_required": True, "max_size_mb": 100},
                actions=["validate_schema", "check_integrity", "sanitize_input"],
                created_at=datetime.now()
            ),
            ProtectionRule(
                id="rate_limiting",
                name="Rate Limiting Rule",
                description="Limit processing requests to prevent overload",
                level=ProtectionLevel.MEDIUM,
                enabled=True,
                conditions={"max_requests_per_minute": 60, "burst_limit": 10},
                actions=["throttle_requests", "queue_excess", "log_violations"],
                created_at=datetime.now()
            ),
            ProtectionRule(
                id="error_threshold",
                name="Error Threshold Rule",
                description="Block operations after too many errors",
                level=ProtectionLevel.CRITICAL,
                enabled=True,
                conditions={"max_errors": 5, "time_window_minutes": 10},
                actions=["block_source", "alert_admin", "graceful_degradation"],
                created_at=datetime.now()
            ),
            ProtectionRule(
                id="resource_monitoring",
                name="Resource Monitoring Rule",
                description="Monitor system resources and prevent overload",
                level=ProtectionLevel.HIGH,
                enabled=True,
                conditions={"max_cpu_percent": 80, "max_memory_percent": 85},
                actions=["scale_down", "reject_requests", "alert_monitoring"],
                created_at=datetime.now()
            ),
            ProtectionRule(
                id="concurrency_control",
                name="Concurrency Control Rule",
                description="Control concurrent operations to prevent conflicts",
                level=ProtectionLevel.MEDIUM,
                enabled=True,
                conditions={"max_concurrent_operations": 10},
                actions=["queue_operations", "timeout_handling", "resource_locking"],
                created_at=datetime.now()
            )
        ]
        
        for rule in default_rules:
            self.rules[rule.id] = rule
    
    def validate_input_data(self, data: Dict[str, Any], schema: Optional[Dict] = None) -> DataIntegrityCheck:
        """Validate input data integrity"""
        issues = []
        
        # Basic structure validation
        if not isinstance(data, dict):
            issues.append("Data must be a dictionary")
            return DataIntegrityCheck(
                is_valid=False,
                checksum="",
                timestamp=datetime.now(),
                issues=issues,
                severity="critical"
            )
        
        # Required fields check
        required_fields = ["id", "type", "timestamp"]
        for field in required_fields:
            if field not in data:
                issues.append(f"Missing required field: {field}")
        
        # Data type validation
        if "id" in data and not isinstance(data["id"], str):
            issues.append("Field 'id' must be a string")
        
        # Size validation
        data_size = len(json.dumps(data))
        if data_size > 100 * 1024 * 1024:  # 100MB
            issues.append(f"Data size too large: {data_size} bytes")
        
        # Checksum calculation
        checksum = self._calculate_checksum(data)
        
        # Schema validation if provided
        if schema:
            schema_issues = self._validate_schema(data, schema)
            issues.extend(schema_issues)
        
        # Determine severity
        severity = "critical" if any("critical" in issue.lower() or "missing" in issue.lower() for issue in issues) else "warning" if issues else "info"
        
        return DataIntegrityCheck(
            is_valid=len(issues) == 0,
            checksum=checksum,
            timestamp=datetime.now(),
            issues=issues,
            severity=severity
        )
    
    def _calculate_checksum(self, data: Dict[str, Any]) -> str:
        """Calculate SHA-256 checksum of data"""
        data_str = json.dumps(data, sort_keys=True, default=str)
        return hashlib.sha256(data_str.encode()).hexdigest()
    
    def _validate_schema(self, data: Dict[str, Any], schema: Dict) -> List[str]:
        """Validate data against schema"""
        issues = []
        
        # Simple schema validation (can be extended with jsonschema)
        if "required" in schema:
            for field in schema["required"]:
                if field not in data:
                    issues.append(f"Schema required field missing: {field}")
        
        if "properties" in schema:
            for field, field_schema in schema["properties"].items():
                if field in data:
                    expected_type = field_schema.get("type")
                    if expected_type and not self._check_type(data[field], expected_type):
                        issues.append(f"Field '{field}' type mismatch: expected {expected_type}")
        
        return issues
    
    def _check_type(self, value: Any, expected_type: str) -> bool:
        """Check if value matches expected type"""
        type_mapping = {
            "string": str,
            "integer": int,
            "number": (int, float),
            "boolean": bool,
            "array": list,
            "object": dict
        }
        
        python_type = type_mapping.get(expected_type)
        return python_type and isinstance(value, python_type)
    
    def check_system_health(self) -> SystemHealth:
        """Check current system health"""
        import psutil
        
        try:
            cpu_usage = psutil.cpu_percent(interval=1)
            memory_usage = psutil.virtual_memory().percent
            disk_usage = psutil.disk_usage('/').percent if hasattr(psutil, 'disk_usage') else 0
            active_processes = len(psutil.pids())
            
            # Calculate error rate
            total_errors = sum(self.error_counts.values())
            error_rate = total_errors / max(1, len(self.error_counts))
            
            # Determine system state
            if cpu_usage > 90 or memory_usage > 95 or error_rate > 0.5:
                state = SystemState.CRITICAL
            elif cpu_usage > 80 or memory_usage > 85 or error_rate > 0.3:
                state = SystemState.DEGRADED
            elif cpu_usage > 70 or memory_usage > 75 or error_rate > 0.1:
                state = SystemState.WARNING
            else:
                state = SystemState.HEALTHY
            
            health = SystemHealth(
                state=state,
                cpu_usage=cpu_usage,
                memory_usage=memory_usage,
                disk_usage=disk_usage,
                active_processes=active_processes,
                error_rate=error_rate,
                last_check=datetime.now(),
                uptime=psutil.boot_time()
            )
            
            # Update history
            self.health_history.append(health)
            if len(self.health_history) > self.max_history_size:
                self.health_history.pop(0)
            
            return health
            
        except Exception as e:
            logger.error(f"Health check failed: {e}")
            return SystemHealth(
                state=SystemState.WARNING,
                cpu_usage=0,
                memory_usage=0,
                disk_usage=0,
                active_processes=0,
                error_rate=1.0,
                last_check=datetime.now(),
                uptime=0
            )
    
    def is_operation_allowed(self, operation_id: str, source_id: str) -> Tuple[bool, str]:
        """Check if operation is allowed based on protection rules"""
        # Check if source is locked
        if source_id in self.active_locks:
            lock_time = self.active_locks[source_id]
            if datetime.now() - lock_time < self.lock_duration:
                return False, f"Source {source_id} is locked until {lock_time + self.lock_duration}"
            else:
                del self.active_locks[source_id]
        
        # Check error threshold
        error_count = self.error_counts.get(source_id, 0)
        if error_count >= self.max_errors_before_block:
            return False, f"Source {source_id} exceeded error threshold"
        
        # Check system health
        health = self.check_system_health()
        if health.state == SystemState.CRITICAL:
            return False, "System in critical state - operations blocked"
        
        # Check rate limiting
        rate_limit_rule = self.rules.get("rate_limiting")
        if rate_limit_rule and rate_limit_rule.enabled:
            # Implement rate limiting logic here
            pass
        
        return True, "Operation allowed"
    
    def record_error(self, source_id: str, error: str):
        """Record error from source"""
        self.error_counts[source_id] = self.error_counts.get(source_id, 0) + 1
        
        # Lock source if threshold exceeded
        if self.error_counts[source_id] >= self.max_errors_before_block:
            self.active_locks[source_id] = datetime.now()
            logger.warning(f"Source {source_id} locked due to excessive errors")
    
    def clear_errors(self, source_id: str):
        """Clear error count for source"""
        if source_id in self.error_counts:
            del self.error_counts[source_id]
        if source_id in self.active_locks:
            del self.active_locks[source_id]
    
    def create_operation_lock(self, operation_id: str, duration: Optional[timedelta] = None) -> bool:
        """Create operation lock to prevent conflicts"""
        if operation_id in self.active_locks:
            return False
        
        lock_duration = duration or self.lock_duration
        self.active_locks[operation_id] = datetime.now() + lock_duration
        return True
    
    def release_operation_lock(self, operation_id: str) -> bool:
        """Release operation lock"""
        if operation_id in self.active_locks:
            del self.active_locks[operation_id]
            return True
        return False
    
    def get_protection_status(self) -> Dict[str, Any]:
        """Get current protection system status"""
        health = self.check_system_health()
        
        return {
            "system_health": asdict(health),
            "active_rules": len([r for r in self.rules.values() if r.enabled]),
            "total_rules": len(self.rules),
            "active_locks": len(self.active_locks),
            "error_sources": len(self.error_counts),
            "integrity_cache_size": len(self.integrity_cache),
            "health_history_size": len(self.health_history),
            "protection_level": self._calculate_protection_level()
        }
    
    def _calculate_protection_level(self) -> str:
        """Calculate current protection level based on system state"""
        health = self.check_system_health()
        
        if health.state == SystemState.CRITICAL:
            return "maximum"
        elif health.state == SystemState.DEGRADED:
            return "high"
        elif health.state == SystemState.WARNING:
            return "medium"
        else:
            return "normal"
    
    def save_config(self):
        """Save protection configuration"""
        config = {
            "rules": {rule_id: asdict(rule) for rule_id, rule in self.rules.items()},
            "max_errors_before_block": self.max_errors_before_block,
            "lock_duration_minutes": self.lock_duration.total_seconds() / 60,
            "health_check_interval": self.health_check_interval
        }
        
        Path(self.config_path).parent.mkdir(parents=True, exist_ok=True)
        with open(self.config_path, 'w') as f:
            json.dump(config, f, indent=2, default=str)
    
    def load_config(self):
        """Load protection configuration"""
        try:
            with open(self.config_path, 'r') as f:
                config = json.load(f)
            
            # Load rules
            for rule_id, rule_data in config.get("rules", {}).items():
                rule_data["level"] = ProtectionLevel(rule_data["level"])
                rule_data["created_at"] = datetime.fromisoformat(rule_data["created_at"])
                if rule_data.get("last_triggered"):
                    rule_data["last_triggered"] = datetime.fromisoformat(rule_data["last_triggered"])
                self.rules[rule_id] = ProtectionRule(**rule_data)
            
            # Load settings
            self.max_errors_before_block = config.get("max_errors_before_block", 10)
            self.lock_duration = timedelta(minutes=config.get("lock_duration_minutes", 5))
            self.health_check_interval = config.get("health_check_interval", 60)
            
        except FileNotFoundError:
            logger.info(f"Config file {self.config_path} not found, using defaults")
        except Exception as e:
            logger.error(f"Failed to load config: {e}")

# Global protector instance
system_protector = SystemProtector()

# Decorators for protection
def protect_operation(level: ProtectionLevel = ProtectionLevel.MEDIUM):
    """Decorator to protect operations with system safeguards"""
    def decorator(func):
        def wrapper(*args, **kwargs):
            operation_id = str(uuid.uuid4())
            source_id = kwargs.get("source_id", "unknown")
            
            # Check if operation is allowed
            allowed, reason = system_protector.is_operation_allowed(operation_id, source_id)
            if not allowed:
                logger.warning(f"Operation blocked: {reason}")
                raise PermissionError(f"Operation blocked: {reason}")
            
            try:
                # Create operation lock
                system_protector.create_operation_lock(operation_id)
                
                # Execute operation
                result = func(*args, **kwargs)
                
                return result
                
            except Exception as e:
                # Record error
                system_protector.record_error(source_id, str(e))
                logger.error(f"Operation {operation_id} failed: {e}")
                raise
            
            finally:
                # Release lock and clear errors on success
                system_protector.release_operation_lock(operation_id)
                system_protector.clear_errors(source_id)
        
        return wrapper
    return decorator

def validate_data(schema: Optional[Dict] = None):
    """Decorator to validate input data"""
    def decorator(func):
        def wrapper(*args, **kwargs):
            # Get data from first argument or kwargs
            data = args[0] if args else kwargs.get("data")
            
            if data is not None:
                validation = system_protector.validate_input_data(data, schema)
                if not validation.is_valid:
                    logger.error(f"Data validation failed: {validation.issues}")
                    raise ValueError(f"Invalid data: {validation.issues}")
            
            return func(*args, **kwargs)
        return wrapper
    return decorator
