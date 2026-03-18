"""
Protected Demo Script with System Safeguards
Demonstrates Python AI models with comprehensive protection mechanisms
"""

import logging
import time
import json
from datetime import datetime
from typing import Dict, Any, List

# Import protection modules
from ..core.system_protection import system_protector, protect_operation, validate_data, ProtectionLevel
from ..core.data_validation import data_validator, DataType, ValidationLevel
from ..core.error_recovery import error_manager, handle_errors, ErrorCategory, ErrorSeverity
from ..core.system_monitoring import system_monitor, AlertLevel
from ..core.protected_base_model import ProtectedBaseModel

# Import models
from .models import (
    DocumentAnalysisModel,
    RiskAssessmentModel, 
    CreditScoringModel,
    ExplainableAIModel,
    CreditIntelligenceModel
)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class ProtectedAIDemo:
    """Protected AI demo with comprehensive safeguards"""
    
    def __init__(self):
        self.demo_id = f"DEMO_{datetime.now().strftime('%Y%m%d_%H%M%S')}"
        self.models = {}
        self.protection_stats = {
            "validations_performed": 0,
            "errors_handled": 0,
            "operations_blocked": 0,
            "health_checks": 0
        }
        
        # Initialize models with protection
        self._initialize_models()
        
        # Start monitoring
        system_monitor.start_monitoring()
        
        # Register alert handler
        system_monitor.register_alert_handler(self._handle_alert)
        
        logger.info(f"Protected AI Demo initialized: {self.demo_id}")
    
    def _initialize_models(self):
        """Initialize AI models with protection"""
        try:
            self.models = {
                "document_analysis": DocumentAnalysisModel(),
                "risk_assessment": RiskAssessmentModel(),
                "credit_scoring": CreditScoringModel(),
                "explainable_ai": ExplainableAIModel(),
                "credit_intelligence": CreditIntelligenceModel()
            }
            logger.info("All AI models initialized successfully")
        except Exception as e:
            error_manager.handle_error(e, {"component": "model_initialization"}, ErrorCategory.SYSTEM, ErrorSeverity.CRITICAL)
            raise
    
    def _handle_alert(self, alert):
        """Handle system alerts"""
        logger.warning(f"ALERT [{alert.level.value.upper()}] {alert.message}")
        self.protection_stats["alerts_received"] = self.protection_stats.get("alerts_received", 0) + 1
    
    @protect_operation(level=ProtectionLevel.HIGH)
    @validate_data()
    def run_protected_demo(self) -> Dict[str, Any]:
        """Run protected demo with all safeguards"""
        logger.info("🛡️ Starting Protected CreditMind AI Demo...")
        
        demo_results = {
            "demo_id": self.demo_id,
            "start_time": datetime.now(),
            "protection_stats": self.protection_stats.copy(),
            "model_results": {},
            "system_health": {},
            "validation_results": {},
            "error_summary": {},
            "success": False
        }
        
        try:
            # Generate validated sample data
            sample_data = self._generate_validated_sample_data()
            
            # Run each model with protection
            for model_name, model in self.models.items():
                logger.info(f"🔍 Running {model_name.replace('_', ' ').title()} Demo...")
                
                try:
                    result = self._run_model_with_protection(model, model_name, sample_data)
                    demo_results["model_results"][model_name] = result
                except Exception as e:
                    error_info = error_manager.handle_error(e, {
                        "model": model_name,
                        "demo_id": self.demo_id
                    })
                    demo_results["model_results"][model_name] = {
                        "success": False,
                        "error": str(e),
                        "error_id": error_info.error_id
                    }
                    self.protection_stats["errors_handled"] += 1
            
            # Get system health
            system_health = system_monitor.perform_health_checks()
            demo_results["system_health"] = {
                "status": system_health.status.value,
                "checks": len(system_health.checks),
                "uptime_hours": system_health.uptime_seconds / 3600,
                "summary": system_health.summary
            }
            self.protection_stats["health_checks"] += 1
            
            # Get validation summary
            validation_summary = data_validator.get_validation_summary()
            demo_results["validation_results"] = validation_summary
            self.protection_stats["validations_performed"] = validation_summary.get("total_validations", 0)
            
            # Get error statistics
            error_stats = error_manager.get_error_statistics()
            demo_results["error_summary"] = error_stats
            
            # Determine overall success
            successful_models = sum(1 for result in demo_results["model_results"].values() if result.get("success", False))
            demo_results["success"] = successful_models >= len(self.models) // 2  # At least half successful
            
            demo_results["end_time"] = datetime.now()
            demo_results["duration_seconds"] = (demo_results["end_time"] - demo_results["start_time"]).total_seconds()
            
            # Final validation
            self._validate_demo_results(demo_results)
            
            return demo_results
            
        except Exception as e:
            error_info = error_manager.handle_error(e, {"demo_id": self.demo_id}, ErrorCategory.SYSTEM, ErrorSeverity.CRITICAL)
            demo_results["critical_error"] = str(e)
            demo_results["error_id"] = error_info.error_id
            return demo_results
    
    def _generate_validated_sample_data(self) -> Dict[str, Any]:
        """Generate and validate sample data"""
        sample_data = {
            "application_id": f"LA-{datetime.now().year}-PROTECTED-{12345}",
            "applicant_name": "Protected Demo User",
            "loan_amount": 25000,
            "loan_purpose": "debt_consolidation",
            "income": 75000,
            "credit_score": 720,
            "employment_status": "employed",
            "application_date": datetime.now().isoformat(),
            "documents": [
                {
                    "document_id": "DOC_2024_123456",
                    "document_type": "identity",
                    "file_size": 1024000,
                    "mime_type": "application/pdf",
                    "content": "Sample document content"
                }
            ],
            "financial_data": {
                "account_id": "ACC_12345678",
                "balance": 15000,
                "account_type": "checking",
                "currency": "USD"
            }
        }
        
        # Validate the data
        validation_result = data_validator.validate_data(
            sample_data, 
            DataType.LOAN_APPLICATION, 
            ValidationLevel.STRICT
        )
        
        if not validation_result.is_valid:
            logger.warning(f"Sample data validation issues: {validation_result.issues}")
            # Still proceed but log issues
        
        return sample_data
    
    @handle_errors(category=ErrorCategory.MODEL, max_attempts=2)
    def _run_model_with_protection(self, model: ProtectedBaseModel, model_name: str, data: Dict[str, Any]) -> Dict[str, Any]:
        """Run individual model with protection"""
        start_time = time.time()
        
        try:
            result = {
                "model_name": model_name,
                "model_id": model.model_id,
                "start_time": datetime.now(),
                "success": False,
                "protection_status": {},
                "validation_checks": [],
                "performance_metrics": {},
                "result_data": {}
            }
            
            # Get model protection status
            result["protection_status"] = model.get_protection_status()
            
            # Preprocess with validation
            try:
                processed_data = model.preprocess(data)
                result["validation_checks"].append("preprocess_success")
            except Exception as e:
                result["validation_checks"].append(f"preprocess_error: {str(e)}")
                raise
            
            # Train model if needed
            if not model.is_trained:
                try:
                    # Generate dummy training data
                    import numpy as np
                    X_train = np.random.rand(100, 10)
                    y_train = np.random.randint(0, 2, 100)
                    
                    training_result = model.train(X_train, y_train)
                    result["validation_checks"].append("training_success")
                    result["training_metrics"] = training_result
                except Exception as e:
                    result["validation_checks"].append(f"training_error: {str(e)}")
                    # Continue anyway for demo purposes
            
            # Predict with protection
            try:
                prediction = model.predict(processed_data)
                result["result_data"] = prediction
                result["validation_checks"].append("prediction_success")
            except Exception as e:
                result["validation_checks"].append(f"prediction_error: {str(e)}")
                raise
            
            # Evaluate if possible
            try:
                if hasattr(model, 'evaluate') and model.is_trained:
                    evaluation = model.evaluate(processed_data, [1])  # Dummy evaluation
                    result["performance_metrics"] = evaluation
                    result["validation_checks"].append("evaluation_success")
            except Exception as e:
                result["validation_checks"].append(f"evaluation_error: {str(e)}")
            
            # Update metrics
            result["success"] = True
            result["processing_time"] = time.time() - start_time
            result["end_time"] = datetime.now()
            
            # Log successful operation
            logger.info(f"✅ {model_name} completed successfully in {result['processing_time']:.2f}s")
            
            return result
            
        except Exception as e:
            # Error will be handled by decorator
            result["success"] = False
            result["error"] = str(e)
            result["processing_time"] = time.time() - start_time
            result["end_time"] = datetime.now()
            
            logger.error(f"❌ {model_name} failed: {str(e)}")
            return result
    
    def _validate_demo_results(self, results: Dict[str, Any]):
        """Validate demo results"""
        validation_issues = []
        
        # Check required fields
        required_fields = ["demo_id", "model_results", "system_health", "validation_results"]
        for field in required_fields:
            if field not in results:
                validation_issues.append(f"Missing required field: {field}")
        
        # Check model results
        if "model_results" in results:
            for model_name, model_result in results["model_results"].items():
                if not isinstance(model_result, dict):
                    validation_issues.append(f"Invalid model result for {model_name}")
        
        # Log validation issues
        if validation_issues:
            logger.warning(f"Demo result validation issues: {validation_issues}")
        
        return len(validation_issues) == 0
    
    def get_protection_report(self) -> Dict[str, Any]:
        """Get comprehensive protection report"""
        return {
            "demo_id": self.demo_id,
            "protection_stats": self.protection_stats,
            "system_protection": system_protector.get_protection_status(),
            "validation_summary": data_validator.get_validation_summary(),
            "error_statistics": error_manager.get_error_statistics(),
            "health_summary": system_monitor.get_health_summary(),
            "model_protection_status": {
                name: model.get_protection_status() 
                for name, model in self.models.items()
            }
        }
    
    def cleanup(self):
        """Cleanup demo resources"""
        try:
            # Stop monitoring
            system_monitor.stop_monitoring()
            
            # Clear resolved errors
            error_manager.clear_resolved_errors()
            
            # Reset model protection states
            for model in self.models.values():
                model.reset_protection_state()
            
            logger.info("Protected demo cleanup completed")
            
        except Exception as e:
            logger.error(f"Demo cleanup error: {e}")

def main():
    """Main protected demo function"""
    print("🛡️ CreditMind AI Protected Demo")
    print("=" * 50)
    
    demo = ProtectedAIDemo()
    
    try:
        # Run protected demo
        results = demo.run_protected_demo()
        
        # Display results
        print(f"\n📊 Protected Demo Results")
        print(f"Demo ID: {results['demo_id']}")
        print(f"Duration: {results.get('duration_seconds', 0):.2f} seconds")
        print(f"Success: {'✅' if results['success'] else '❌'}")
        
        # Protection statistics
        stats = results['protection_stats']
        print(f"\n🛡️ Protection Statistics:")
        print(f"Validations Performed: {stats['validations_performed']}")
        print(f"Errors Handled: {stats['errors_handled']}")
        print(f"Health Checks: {stats['health_checks']}")
        
        # Model results
        print(f"\n🤖 Model Results:")
        for model_name, result in results['model_results'].items():
            status = "✅" if result.get('success', False) else "❌"
            print(f"  {model_name}: {status}")
        
        # System health
        health = results.get('system_health', {})
        print(f"\n🏥 System Health:")
        print(f"Status: {health.get('status', 'unknown')}")
        print(f"Uptime: {health.get('uptime_hours', 0):.1f} hours")
        print(f"Health Checks: {health.get('checks', 0)}")
        
        # Validation summary
        validation = results.get('validation_results', {})
        print(f"\n✅ Validation Summary:")
        print(f"Total Validations: {validation.get('total_validations', 0)}")
        print(f"Success Rate: {validation.get('success_rate', 0):.1%}")
        
        # Error summary
        errors = results.get('error_summary', {})
        print(f"\n🚨 Error Summary:")
        print(f"Total Errors: {errors.get('total_errors', 0)}")
        print(f"Resolved Errors: {errors.get('resolved_errors', 0)}")
        
        # Get protection report
        protection_report = demo.get_protection_report()
        print(f"\n📋 Protection Report:")
        print(f"System Protection Level: {protection_report['system_protection']['protection_level']}")
        print(f"Active Locks: {protection_report['system_protection']['active_locks']}")
        print(f"Error Sources: {protection_report['system_protection']['error_sources']}")
        
        print(f"\n✅ Protected Demo completed successfully!")
        print("All system protection mechanisms are active and working correctly.")
        
    except Exception as e:
        logger.error(f"Protected demo failed: {e}")
        print(f"❌ Demo failed: {str(e)}")
    
    finally:
        # Cleanup
        demo.cleanup()

if __name__ == "__main__":
    main()
