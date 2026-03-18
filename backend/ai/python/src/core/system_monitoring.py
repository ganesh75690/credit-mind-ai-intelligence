"""
System Monitoring and Health Check Module for CreditMind AI
Comprehensive monitoring with health checks and alerting
"""

import logging
import time
import asyncio
import threading
from datetime import datetime, timedelta
from typing import Dict, Any, List, Optional, Callable
from dataclasses import dataclass, field
from enum import Enum
import json
import psutil
import requests
from pathlib import Path

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class HealthStatus(Enum):
    """Health status levels"""
    HEALTHY = "healthy"
    WARNING = "warning"
    DEGRADED = "degraded"
    CRITICAL = "critical"
    UNKNOWN = "unknown"

class MetricType(Enum):
    """Metric types"""
    COUNTER = "counter"
    GAUGE = "gauge"
    HISTOGRAM = "histogram"
    TIMER = "timer"

class AlertLevel(Enum):
    """Alert levels"""
    INFO = "info"
    WARNING = "warning"
    ERROR = "error"
    CRITICAL = "critical"

@dataclass
class HealthMetric:
    """Health metric data"""
    name: str
    value: float
    unit: str
    timestamp: datetime
    metric_type: MetricType
    tags: Dict[str, str] = field(default_factory=dict)
    threshold_warning: Optional[float] = None
    threshold_critical: Optional[float] = None

@dataclass
class HealthCheck:
    """Health check result"""
    name: str
    status: HealthStatus
    message: str
    duration_ms: float
    timestamp: datetime
    details: Dict[str, Any] = field(default_factory=dict)
    metrics: List[HealthMetric] = field(default_factory=list)

@dataclass
class SystemHealth:
    """Overall system health"""
    status: HealthStatus
    timestamp: datetime
    uptime_seconds: float
    checks: List[HealthCheck]
    metrics: List[HealthMetric]
    summary: Dict[str, Any] = field(default_factory=dict)

@dataclass
class Alert:
    """System alert"""
    alert_id: str
    level: AlertLevel
    message: str
    source: str
    timestamp: datetime
    resolved: bool = False
    resolution_time: Optional[datetime] = None
    metadata: Dict[str, Any] = field(default_factory=dict)

class SystemMonitor:
    """Comprehensive system monitoring"""
    
    def __init__(self, check_interval: int = 60):
        self.check_interval = check_interval
        self.health_checks: Dict[str, Callable] = {}
        self.metrics_collector: Dict[str, Callable] = {}
        self.alert_handlers: List[Callable] = []
        self.health_history: List[SystemHealth] = []
        self.active_alerts: Dict[str, Alert] = {}
        self.metrics_history: List[HealthMetric] = []
        self.max_history_size = 10000
        
        # Monitoring state
        self.monitoring_active = False
        self.monitor_thread: Optional[threading.Thread] = None
        self.start_time = datetime.now()
        
        # Initialize default health checks
        self._initialize_health_checks()
        
        # Initialize default metrics collectors
        self._initialize_metrics_collectors()
    
    def _initialize_health_checks(self):
        """Initialize default health checks"""
        self.health_checks.update({
            "system_resources": self._check_system_resources,
            "disk_space": self._check_disk_space,
            "memory_usage": self._check_memory_usage,
            "cpu_usage": self._check_cpu_usage,
            "network_connectivity": self._check_network_connectivity,
            "database_connection": self._check_database_connection,
            "model_availability": self._check_model_availability,
            "api_endpoints": self._check_api_endpoints
        })
    
    def _initialize_metrics_collectors(self):
        """Initialize default metrics collectors"""
        self.metrics_collector.update({
            "system_cpu": self._collect_cpu_metrics,
            "system_memory": self._collect_memory_metrics,
            "system_disk": self._collect_disk_metrics,
            "system_network": self._collect_network_metrics,
            "application_metrics": self._collect_application_metrics
        })
    
    def start_monitoring(self):
        """Start background monitoring"""
        if self.monitoring_active:
            logger.warning("Monitoring is already active")
            return
        
        self.monitoring_active = True
        self.monitor_thread = threading.Thread(target=self._monitoring_loop, daemon=True)
        self.monitor_thread.start()
        logger.info("System monitoring started")
    
    def stop_monitoring(self):
        """Stop background monitoring"""
        self.monitoring_active = False
        if self.monitor_thread:
            self.monitor_thread.join(timeout=5)
        logger.info("System monitoring stopped")
    
    def _monitoring_loop(self):
        """Main monitoring loop"""
        while self.monitoring_active:
            try:
                # Perform health checks
                system_health = self.perform_health_checks()
                
                # Collect metrics
                self._collect_metrics()
                
                # Check for alerts
                self._check_alerts(system_health)
                
                # Sleep until next check
                time.sleep(self.check_interval)
                
            except Exception as e:
                logger.error(f"Monitoring loop error: {e}")
                time.sleep(self.check_interval)
    
    def perform_health_checks(self) -> SystemHealth:
        """Perform all health checks"""
        start_time = time.time()
        checks = []
        overall_status = HealthStatus.HEALTHY
        
        for check_name, check_func in self.health_checks.items():
            try:
                check_start = time.time()
                health_check = check_func()
                check_duration = (time.time() - check_start) * 1000
                health_check.duration_ms = check_duration
                
                checks.append(health_check)
                
                # Determine overall status
                if health_check.status == HealthStatus.CRITICAL:
                    overall_status = HealthStatus.CRITICAL
                elif health_check.status == HealthStatus.DEGRADED and overall_status == HealthStatus.HEALTHY:
                    overall_status = HealthStatus.DEGRADED
                elif health_check.status == HealthStatus.WARNING and overall_status == HealthStatus.HEALTHY:
                    overall_status = HealthStatus.WARNING
                    
            except Exception as e:
                logger.error(f"Health check {check_name} failed: {e}")
                failed_check = HealthCheck(
                    name=check_name,
                    status=HealthStatus.CRITICAL,
                    message=f"Health check failed: {str(e)}",
                    duration_ms=0,
                    timestamp=datetime.now()
                )
                checks.append(failed_check)
                overall_status = HealthStatus.CRITICAL
        
        # Get current metrics
        current_metrics = self._get_current_metrics()
        
        # Calculate uptime
        uptime = (datetime.now() - self.start_time).total_seconds()
        
        # Create system health
        system_health = SystemHealth(
            status=overall_status,
            timestamp=datetime.now(),
            uptime_seconds=uptime,
            checks=checks,
            metrics=current_metrics,
            summary=self._generate_health_summary(checks, current_metrics)
        )
        
        # Store in history
        self.health_history.append(system_health)
        if len(self.health_history) > self.max_history_size:
            self.health_history.pop(0)
        
        return system_health
    
    def _check_system_resources(self) -> HealthCheck:
        """Check system resources"""
        try:
            cpu_percent = psutil.cpu_percent(interval=1)
            memory_percent = psutil.virtual_memory().percent
            disk_percent = psutil.disk_usage('/').percent
            
            metrics = [
                HealthMetric("cpu_usage", cpu_percent, "%", datetime.now(), MetricType.GAUGE),
                HealthMetric("memory_usage", memory_percent, "%", datetime.now(), MetricType.GAUGE),
                HealthMetric("disk_usage", disk_percent, "%", datetime.now(), MetricType.GAUGE)
            ]
            
            if cpu_percent > 90 or memory_percent > 95 or disk_percent > 95:
                status = HealthStatus.CRITICAL
                message = "Critical resource usage detected"
            elif cpu_percent > 80 or memory_percent > 85 or disk_percent > 85:
                status = HealthStatus.DEGRADED
                message = "High resource usage"
            elif cpu_percent > 70 or memory_percent > 75 or disk_percent > 75:
                status = HealthStatus.WARNING
                message = "Moderate resource usage"
            else:
                status = HealthStatus.HEALTHY
                message = "Resource usage normal"
            
            return HealthCheck(
                name="system_resources",
                status=status,
                message=message,
                duration_ms=0,
                timestamp=datetime.now(),
                details={
                    "cpu_percent": cpu_percent,
                    "memory_percent": memory_percent,
                    "disk_percent": disk_percent
                },
                metrics=metrics
            )
            
        except Exception as e:
            return HealthCheck(
                name="system_resources",
                status=HealthStatus.CRITICAL,
                message=f"Failed to check resources: {str(e)}",
                duration_ms=0,
                timestamp=datetime.now()
            )
    
    def _check_disk_space(self) -> HealthCheck:
        """Check disk space"""
        try:
            disk_usage = psutil.disk_usage('/')
            free_gb = disk_usage.free / (1024**3)
            total_gb = disk_usage.total / (1024**3)
            used_percent = (disk_usage.used / disk_usage.total) * 100
            
            if free_gb < 1:  # Less than 1GB free
                status = HealthStatus.CRITICAL
                message = f"Critical: Only {free_gb:.1f}GB free disk space"
            elif free_gb < 5:  # Less than 5GB free
                status = HealthStatus.DEGRADED
                message = f"Low disk space: {free_gb:.1f}GB free"
            elif used_percent > 80:
                status = HealthStatus.WARNING
                message = f"High disk usage: {used_percent:.1f}%"
            else:
                status = HealthStatus.HEALTHY
                message = f"Disk space OK: {free_gb:.1f}GB free"
            
            return HealthCheck(
                name="disk_space",
                status=status,
                message=message,
                duration_ms=0,
                timestamp=datetime.now(),
                details={
                    "free_gb": free_gb,
                    "total_gb": total_gb,
                    "used_percent": used_percent
                }
            )
            
        except Exception as e:
            return HealthCheck(
                name="disk_space",
                status=HealthStatus.CRITICAL,
                message=f"Failed to check disk space: {str(e)}",
                duration_ms=0,
                timestamp=datetime.now()
            )
    
    def _check_memory_usage(self) -> HealthCheck:
        """Check memory usage"""
        try:
            memory = psutil.virtual_memory()
            used_percent = memory.percent
            available_gb = memory.available / (1024**3)
            
            if used_percent > 95:
                status = HealthStatus.CRITICAL
                message = f"Critical memory usage: {used_percent:.1f}%"
            elif used_percent > 85:
                status = HealthStatus.DEGRADED
                message = f"High memory usage: {used_percent:.1f}%"
            elif used_percent > 75:
                status = HealthStatus.WARNING
                message = f"Moderate memory usage: {used_percent:.1f}%"
            else:
                status = HealthStatus.HEALTHY
                message = f"Memory usage OK: {used_percent:.1f}%"
            
            return HealthCheck(
                name="memory_usage",
                status=status,
                message=message,
                duration_ms=0,
                timestamp=datetime.now(),
                details={
                    "used_percent": used_percent,
                    "available_gb": available_gb,
                    "total_gb": memory.total / (1024**3)
                }
            )
            
        except Exception as e:
            return HealthCheck(
                name="memory_usage",
                status=HealthStatus.CRITICAL,
                message=f"Failed to check memory: {str(e)}",
                duration_ms=0,
                timestamp=datetime.now()
            )
    
    def _check_cpu_usage(self) -> HealthCheck:
        """Check CPU usage"""
        try:
            cpu_percent = psutil.cpu_percent(interval=1)
            load_avg = psutil.getloadavg() if hasattr(psutil, 'getloadavg') else [0, 0, 0]
            
            if cpu_percent > 95:
                status = HealthStatus.CRITICAL
                message = f"Critical CPU usage: {cpu_percent:.1f}%"
            elif cpu_percent > 85:
                status = HealthStatus.DEGRADED
                message = f"High CPU usage: {cpu_percent:.1f}%"
            elif cpu_percent > 75:
                status = HealthStatus.WARNING
                message = f"Moderate CPU usage: {cpu_percent:.1f}%"
            else:
                status = HealthStatus.HEALTHY
                message = f"CPU usage OK: {cpu_percent:.1f}%"
            
            return HealthCheck(
                name="cpu_usage",
                status=status,
                message=message,
                duration_ms=0,
                timestamp=datetime.now(),
                details={
                    "cpu_percent": cpu_percent,
                    "load_avg_1min": load_avg[0],
                    "load_avg_5min": load_avg[1],
                    "load_avg_15min": load_avg[2]
                }
            )
            
        except Exception as e:
            return HealthCheck(
                name="cpu_usage",
                status=HealthStatus.CRITICAL,
                message=f"Failed to check CPU: {str(e)}",
                duration_ms=0,
                timestamp=datetime.now()
            )
    
    def _check_network_connectivity(self) -> HealthCheck:
        """Check network connectivity"""
        try:
            # Test connectivity to Google DNS
            response = requests.get('https://8.8.8.8', timeout=5)
            
            if response.status_code == 200:
                status = HealthStatus.HEALTHY
                message = "Network connectivity OK"
            else:
                status = HealthStatus.DEGRADED
                message = f"Network issue: HTTP {response.status_code}"
                
        except requests.exceptions.Timeout:
            status = HealthStatus.DEGRADED
            message = "Network timeout"
        except requests.exceptions.ConnectionError:
            status = HealthStatus.CRITICAL
            message = "Network connection failed"
        except Exception as e:
            status = HealthStatus.CRITICAL
            message = f"Network check failed: {str(e)}"
        
        return HealthCheck(
            name="network_connectivity",
            status=status,
            message=message,
            duration_ms=0,
            timestamp=datetime.now()
        )
    
    def _check_database_connection(self) -> HealthCheck:
        """Check database connection"""
        # Placeholder - would implement actual database health check
        return HealthCheck(
            name="database_connection",
            status=HealthStatus.HEALTHY,
            message="Database connection OK",
            duration_ms=0,
            timestamp=datetime.now()
        )
    
    def _check_model_availability(self) -> HealthCheck:
        """Check AI model availability"""
        try:
            # Check if model files exist and are accessible
            model_path = Path("backend/ai/python/src/models")
            
            if not model_path.exists():
                status = HealthStatus.CRITICAL
                message = "Model directory not found"
            else:
                model_files = list(model_path.glob("*.py"))
                if len(model_files) == 0:
                    status = HealthStatus.WARNING
                    message = "No model files found"
                else:
                    status = HealthStatus.HEALTHY
                    message = f"Found {len(model_files)} model files"
            
            return HealthCheck(
                name="model_availability",
                status=status,
                message=message,
                duration_ms=0,
                timestamp=datetime.now(),
                details={"model_count": len(model_files) if 'model_files' in locals() else 0}
            )
            
        except Exception as e:
            return HealthCheck(
                name="model_availability",
                status=HealthStatus.CRITICAL,
                message=f"Model check failed: {str(e)}",
                duration_ms=0,
                timestamp=datetime.now()
            )
    
    def _check_api_endpoints(self) -> HealthCheck:
        """Check API endpoints"""
        try:
            # Test local API endpoints
            base_url = "http://localhost:8000"
            health_endpoint = f"{base_url}/health"
            
            response = requests.get(health_endpoint, timeout=5)
            
            if response.status_code == 200:
                status = HealthStatus.HEALTHY
                message = "API endpoints responding"
            else:
                status = HealthStatus.DEGRADED
                message = f"API endpoint issue: HTTP {response.status_code}"
                
        except requests.exceptions.ConnectionError:
            status = HealthStatus.WARNING
            message = "API server not running"
        except Exception as e:
            status = HealthStatus.CRITICAL
            message = f"API check failed: {str(e)}"
        
        return HealthCheck(
            name="api_endpoints",
            status=status,
            message=message,
            duration_ms=0,
            timestamp=datetime.now()
        )
    
    def _collect_metrics(self):
        """Collect all metrics"""
        for metric_name, collector_func in self.metrics_collector.items():
            try:
                metrics = collector_func()
                if isinstance(metrics, list):
                    self.metrics_history.extend(metrics)
                else:
                    self.metrics_history.append(metrics)
            except Exception as e:
                logger.error(f"Failed to collect metrics {metric_name}: {e}")
        
        # Limit history size
        if len(self.metrics_history) > self.max_history_size:
            self.metrics_history = self.metrics_history[-self.max_history_size:]
    
    def _collect_cpu_metrics(self) -> List[HealthMetric]:
        """Collect CPU metrics"""
        return [
            HealthMetric("cpu_percent", psutil.cpu_percent(), "%", datetime.now(), MetricType.GAUGE),
            HealthMetric("cpu_count", psutil.cpu_count(), "count", datetime.now(), MetricType.GAUGE)
        ]
    
    def _collect_memory_metrics(self) -> List[HealthMetric]:
        """Collect memory metrics"""
        memory = psutil.virtual_memory()
        return [
            HealthMetric("memory_percent", memory.percent, "%", datetime.now(), MetricType.GAUGE),
            HealthMetric("memory_available_gb", memory.available / (1024**3), "GB", datetime.now(), MetricType.GAUGE),
            HealthMetric("memory_used_gb", memory.used / (1024**3), "GB", datetime.now(), MetricType.GAUGE)
        ]
    
    def _collect_disk_metrics(self) -> List[HealthMetric]:
        """Collect disk metrics"""
        disk = psutil.disk_usage('/')
        return [
            HealthMetric("disk_percent", (disk.used / disk.total) * 100, "%", datetime.now(), MetricType.GAUGE),
            HealthMetric("disk_free_gb", disk.free / (1024**3), "GB", datetime.now(), MetricType.GAUGE),
            HealthMetric("disk_used_gb", disk.used / (1024**3), "GB", datetime.now(), MetricType.GAUGE)
        ]
    
    def _collect_network_metrics(self) -> List[HealthMetric]:
        """Collect network metrics"""
        network = psutil.net_io_counters()
        return [
            HealthMetric("network_bytes_sent", network.bytes_sent, "bytes", datetime.now(), MetricType.COUNTER),
            HealthMetric("network_bytes_recv", network.bytes_recv, "bytes", datetime.now(), MetricType.COUNTER),
            HealthMetric("network_packets_sent", network.packets_sent, "packets", datetime.now(), MetricType.COUNTER),
            HealthMetric("network_packets_recv", network.packets_recv, "packets", datetime.now(), MetricType.COUNTER)
        ]
    
    def _collect_application_metrics(self) -> List[HealthMetric]:
        """Collect application-specific metrics"""
        # Placeholder for application-specific metrics
        return [
            HealthMetric("active_requests", 0, "count", datetime.now(), MetricType.GAUGE),
            HealthMetric("response_time_ms", 0, "ms", datetime.now(), MetricType.GAUGE)
        ]
    
    def _get_current_metrics(self) -> List[HealthMetric]:
        """Get current metrics"""
        current_time = datetime.now()
        recent_threshold = current_time - timedelta(minutes=1)
        
        return [
            metric for metric in self.metrics_history
            if metric.timestamp > recent_threshold
        ]
    
    def _check_alerts(self, system_health: SystemHealth):
        """Check for alert conditions"""
        for check in system_health.checks:
            if check.status in [HealthStatus.CRITICAL, HealthStatus.DEGRADED]:
                self._create_alert(
                    AlertLevel.ERROR if check.status == HealthStatus.CRITICAL else AlertLevel.WARNING,
                    f"Health check {check.name}: {check.message}",
                    check.name
                )
        
        # Check metric thresholds
        for metric in system_health.metrics:
            if metric.threshold_critical and metric.value > metric.threshold_critical:
                self._create_alert(
                    AlertLevel.CRITICAL,
                    f"Metric {metric.name} exceeded critical threshold: {metric.value} > {metric.threshold_critical}",
                    "metrics"
                )
            elif metric.threshold_warning and metric.value > metric.threshold_warning:
                self._create_alert(
                    AlertLevel.WARNING,
                    f"Metric {metric.name} exceeded warning threshold: {metric.value} > {metric.threshold_warning}",
                    "metrics"
                )
    
    def _create_alert(self, level: AlertLevel, message: str, source: str):
        """Create and handle alert"""
        alert_id = f"ALERT_{datetime.now().strftime('%Y%m%d_%H%M%S')}_{hash(message) % 10000}"
        
        alert = Alert(
            alert_id=alert_id,
            level=level,
            message=message,
            source=source,
            timestamp=datetime.now()
        )
        
        self.active_alerts[alert_id] = alert
        
        # Trigger alert handlers
        for handler in self.alert_handlers:
            try:
                handler(alert)
            except Exception as e:
                logger.error(f"Alert handler failed: {e}")
        
        logger.warning(f"Alert created: [{level.value.upper()}] {message}")
    
    def _generate_health_summary(self, checks: List[HealthCheck], metrics: List[HealthMetric]) -> Dict[str, Any]:
        """Generate health summary"""
        status_counts = {}
        for check in checks:
            status = check.status.value
            status_counts[status] = status_counts.get(status, 0) + 1
        
        return {
            "total_checks": len(checks),
            "status_distribution": status_counts,
            "critical_checks": [c.name for c in checks if c.status == HealthStatus.CRITICAL],
            "degraded_checks": [c.name for c in checks if c.status == HealthStatus.DEGRADED],
            "warning_checks": [c.name for c in checks if c.status == HealthStatus.WARNING],
            "metrics_count": len(metrics),
            "alerts_count": len(self.active_alerts)
        }
    
    def register_health_check(self, name: str, check_func: Callable):
        """Register custom health check"""
        self.health_checks[name] = check_func
        logger.info(f"Registered health check: {name}")
    
    def register_metrics_collector(self, name: str, collector_func: Callable):
        """Register custom metrics collector"""
        self.metrics_collector[name] = collector_func
        logger.info(f"Registered metrics collector: {name}")
    
    def register_alert_handler(self, handler_func: Callable):
        """Register alert handler"""
        self.alert_handlers.append(handler_func)
        logger.info("Registered alert handler")
    
    def get_current_health(self) -> Optional[SystemHealth]:
        """Get current system health"""
        return self.health_history[-1] if self.health_history else None
    
    def get_health_summary(self) -> Dict[str, Any]:
        """Get health summary statistics"""
        if not self.health_history:
            return {"message": "No health data available"}
        
        current_health = self.health_history[-1]
        
        # Calculate uptime
        uptime_hours = (datetime.now() - self.start_time).total_seconds() / 3600
        
        # Recent health trends
        recent_health = self.health_history[-10:]  # Last 10 checks
        status_trend = [h.status.value for h in recent_health]
        
        return {
            "current_status": current_health.status.value,
            "uptime_hours": round(uptime_hours, 2),
            "total_checks": len(current_health.checks),
            "active_alerts": len(self.active_alerts),
            "recent_trend": status_trend,
            "last_check": current_health.timestamp.isoformat(),
            "monitoring_active": self.monitoring_active
        }
    
    def resolve_alert(self, alert_id: str):
        """Resolve alert"""
        if alert_id in self.active_alerts:
            alert = self.active_alerts[alert_id]
            alert.resolved = True
            alert.resolution_time = datetime.now()
            del self.active_alerts[alert_id]
            logger.info(f"Alert resolved: {alert_id}")

# Global monitor instance
system_monitor = SystemMonitor()
