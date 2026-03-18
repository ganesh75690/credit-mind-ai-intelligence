"""
Data Validation and Integrity Module for CreditMind AI
Comprehensive validation schemas and integrity checks for all data types
"""

import logging
import json
import re
import hashlib
from datetime import datetime, timedelta
from typing import Dict, Any, List, Optional, Union, Tuple
from dataclasses import dataclass, field
from enum import Enum
import pandas as pd
import numpy as np
from pathlib import Path

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class ValidationLevel(Enum):
    """Validation strictness levels"""
    STRICT = "strict"
    MODERATE = "moderate"
    LENIENT = "lenient"

class DataType(Enum):
    """Supported data types"""
    LOAN_APPLICATION = "loan_application"
    DOCUMENT = "document"
    FINANCIAL_DATA = "financial_data"
    CREDIT_REPORT = "credit_report"
    RISK_ASSESSMENT = "risk_assessment"
    USER_PROFILE = "user_profile"
    TRANSACTION = "transaction"
    MODEL_INPUT = "model_input"
    MODEL_OUTPUT = "model_output"

@dataclass
class ValidationResult:
    """Validation result with detailed feedback"""
    is_valid: bool
    confidence_score: float
    issues: List[str]
    warnings: List[str]
    suggestions: List[str]
    validation_time: datetime
    data_type: DataType
    validation_level: ValidationLevel
    checksum: str = ""
    metadata: Dict[str, Any] = field(default_factory=dict)

@dataclass
class IntegrityCheck:
    """Data integrity check result"""
    checksum_valid: bool
    tampering_detected: bool
    completeness_score: float
    consistency_score: float
    accuracy_score: float
    last_verified: datetime
    verification_method: str

class DataValidator:
    """Comprehensive data validation system"""
    
    def __init__(self):
        self.schemas = self._initialize_schemas()
        self.validation_history: List[ValidationResult] = []
        self.integrity_cache: Dict[str, IntegrityCheck] = {}
        self.max_history_size = 10000
        
    def _initialize_schemas(self) -> Dict[DataType, Dict]:
        """Initialize validation schemas for different data types"""
        return {
            DataType.LOAN_APPLICATION: {
                "required_fields": [
                    "application_id", "applicant_name", "loan_amount", 
                    "loan_purpose", "income", "credit_score", "employment_status"
                ],
                "field_types": {
                    "application_id": str,
                    "applicant_name": str,
                    "loan_amount": (int, float),
                    "loan_purpose": str,
                    "income": (int, float),
                    "credit_score": int,
                    "employment_status": str,
                    "application_date": str
                },
                "field_constraints": {
                    "loan_amount": {"min": 0, "max": 10000000},
                    "income": {"min": 0, "max": 10000000},
                    "credit_score": {"min": 300, "max": 850},
                    "applicant_name": {"min_length": 2, "max_length": 100}
                },
                "format_patterns": {
                    "application_id": r"^[A-Z]{2}-\d{4}-\d{6}$",
                    "email": r"^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$",
                    "phone": r"^\+?1?-?\.?\s?\(?(\d{3})\)?[-.\s]?(\d{3})[-.\s]?(\d{4})$"
                }
            },
            
            DataType.DOCUMENT: {
                "required_fields": ["document_id", "document_type", "content"],
                "field_types": {
                    "document_id": str,
                    "document_type": str,
                    "content": str,
                    "file_size": int,
                    "mime_type": str,
                    "extracted_text": str
                },
                "field_constraints": {
                    "file_size": {"min": 0, "max": 50000000},  # 50MB
                    "document_type": {"allowed_values": ["identity", "income_proof", "bank_statement", "tax_return"]}
                },
                "format_patterns": {
                    "document_id": r"^DOC_\d{4}_\d{6}$",
                    "mime_type": r"^(application|image|text)\/[a-zA-Z0-9\-\.]+$"
                }
            },
            
            DataType.FINANCIAL_DATA: {
                "required_fields": ["account_id", "balance", "transaction_history"],
                "field_types": {
                    "account_id": str,
                    "balance": (int, float),
                    "transaction_history": list,
                    "account_type": str,
                    "currency": str
                },
                "field_constraints": {
                    "balance": {"min": -1000000, "max": 10000000},
                    "account_type": {"allowed_values": ["checking", "savings", "credit", "investment"]},
                    "currency": {"allowed_values": ["USD", "EUR", "GBP", "JPY"]}
                }
            },
            
            DataType.CREDIT_REPORT: {
                "required_fields": ["report_id", "credit_score", "payment_history", "accounts"],
                "field_types": {
                    "report_id": str,
                    "credit_score": int,
                    "payment_history": list,
                    "accounts": list,
                    "inquiries": list,
                    "public_records": list
                },
                "field_constraints": {
                    "credit_score": {"min": 300, "max": 850}
                }
            },
            
            DataType.RISK_ASSESSMENT: {
                "required_fields": ["assessment_id", "risk_score", "risk_factors"],
                "field_types": {
                    "assessment_id": str,
                    "risk_score": (int, float),
                    "risk_factors": list,
                    "recommendation": str,
                    "confidence_level": (int, float)
                },
                "field_constraints": {
                    "risk_score": {"min": 0, "max": 100},
                    "confidence_level": {"min": 0, "max": 1}
                }
            },
            
            DataType.USER_PROFILE: {
                "required_fields": ["user_id", "name", "email"],
                "field_types": {
                    "user_id": str,
                    "name": str,
                    "email": str,
                    "phone": str,
                    "address": dict,
                    "date_of_birth": str
                },
                "format_patterns": {
                    "user_id": r"^USER_\d{8}$",
                    "email": r"^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
                }
            },
            
            DataType.TRANSACTION: {
                "required_fields": ["transaction_id", "amount", "date", "type"],
                "field_types": {
                    "transaction_id": str,
                    "amount": (int, float),
                    "date": str,
                    "type": str,
                    "description": str,
                    "category": str
                },
                "field_constraints": {
                    "amount": {"min": -1000000, "max": 1000000},
                    "type": {"allowed_values": ["debit", "credit", "transfer", "payment"]}
                }
            },
            
            DataType.MODEL_INPUT: {
                "required_fields": ["model_id", "input_data", "timestamp"],
                "field_types": {
                    "model_id": str,
                    "input_data": dict,
                    "timestamp": str,
                    "parameters": dict
                }
            },
            
            DataType.MODEL_OUTPUT: {
                "required_fields": ["model_id", "output_data", "confidence", "timestamp"],
                "field_types": {
                    "model_id": str,
                    "output_data": dict,
                    "confidence": (int, float),
                    "timestamp": str,
                    "processing_time": (int, float)
                },
                "field_constraints": {
                    "confidence": {"min": 0, "max": 1}
                }
            }
        }
    
    def validate_data(self, data: Dict[str, Any], data_type: DataType, 
                     validation_level: ValidationLevel = ValidationLevel.MODERATE) -> ValidationResult:
        """Validate data according to schema and level"""
        start_time = datetime.now()
        issues = []
        warnings = []
        suggestions = []
        
        try:
            schema = self.schemas.get(data_type)
            if not schema:
                issues.append(f"No schema found for data type: {data_type}")
                return self._create_validation_result(
                    False, 0.0, issues, warnings, suggestions, 
                    data_type, validation_level, start_time
                )
            
            # Required fields check
            if validation_level in [ValidationLevel.STRICT, ValidationLevel.MODERATE]:
                missing_fields = self._check_required_fields(data, schema["required_fields"])
                issues.extend(missing_fields)
            
            # Field type validation
            type_issues = self._validate_field_types(data, schema["field_types"])
            if validation_level == ValidationLevel.STRICT:
                issues.extend(type_issues)
            else:
                warnings.extend(type_issues)
            
            # Field constraints validation
            constraint_issues = self._validate_field_constraints(data, schema.get("field_constraints", {}))
            if validation_level == ValidationLevel.STRICT:
                issues.extend(constraint_issues)
            else:
                warnings.extend(constraint_issues)
            
            # Format pattern validation
            format_issues = self._validate_format_patterns(data, schema.get("format_patterns", {}))
            warnings.extend(format_issues)
            
            # Business logic validation
            business_issues = self._validate_business_logic(data, data_type)
            if validation_level == ValidationLevel.STRICT:
                issues.extend(business_issues)
            else:
                warnings.extend(business_issues)
            
            # Generate suggestions
            suggestions = self._generate_suggestions(data, data_type, issues + warnings)
            
            # Calculate confidence score
            confidence_score = self._calculate_confidence_score(issues, warnings, validation_level)
            
            # Calculate checksum
            checksum = self._calculate_checksum(data)
            
            result = self._create_validation_result(
                len(issues) == 0, confidence_score, issues, warnings, suggestions,
                data_type, validation_level, start_time, checksum
            )
            
            # Store validation history
            self._store_validation_result(result)
            
            return result
            
        except Exception as e:
            logger.error(f"Validation error: {e}")
            return self._create_validation_result(
                False, 0.0, [f"Validation error: {str(e)}"], [], [],
                data_type, validation_level, start_time
            )
    
    def _check_required_fields(self, data: Dict[str, Any], required_fields: List[str]) -> List[str]:
        """Check for required fields"""
        issues = []
        for field in required_fields:
            if field not in data:
                issues.append(f"Missing required field: {field}")
            elif data[field] is None or data[field] == "":
                issues.append(f"Required field is empty: {field}")
        return issues
    
    def _validate_field_types(self, data: Dict[str, Any], field_types: Dict[str, Any]) -> List[str]:
        """Validate field types"""
        issues = []
        for field, expected_type in field_types.items():
            if field in data and data[field] is not None:
                if isinstance(expected_type, tuple):
                    if not isinstance(data[field], expected_type):
                        issues.append(f"Field '{field}' type mismatch: expected {expected_type}, got {type(data[field])}")
                else:
                    if not isinstance(data[field], expected_type):
                        issues.append(f"Field '{field}' type mismatch: expected {expected_type}, got {type(data[field])}")
        return issues
    
    def _validate_field_constraints(self, data: Dict[str, Any], constraints: Dict[str, Dict]) -> List[str]:
        """Validate field constraints"""
        issues = []
        for field, constraint in constraints.items():
            if field in data and data[field] is not None:
                value = data[field]
                
                # Range constraints
                if "min" in constraint and value < constraint["min"]:
                    issues.append(f"Field '{field}' below minimum: {value} < {constraint['min']}")
                if "max" in constraint and value > constraint["max"]:
                    issues.append(f"Field '{field}' above maximum: {value} > {constraint['max']}")
                
                # Length constraints
                if "min_length" in constraint and len(str(value)) < constraint["min_length"]:
                    issues.append(f"Field '{field}' too short: {len(str(value))} < {constraint['min_length']}")
                if "max_length" in constraint and len(str(value)) > constraint["max_length"]:
                    issues.append(f"Field '{field}' too long: {len(str(value))} > {constraint['max_length']}")
                
                # Allowed values
                if "allowed_values" in constraint and value not in constraint["allowed_values"]:
                    issues.append(f"Field '{field}' invalid value: {value}. Allowed: {constraint['allowed_values']}")
        
        return issues
    
    def _validate_format_patterns(self, data: Dict[str, Any], patterns: Dict[str, str]) -> List[str]:
        """Validate format patterns"""
        issues = []
        for field, pattern in patterns.items():
            if field in data and data[field] is not None:
                if not re.match(pattern, str(data[field])):
                    issues.append(f"Field '{field}' format invalid: {data[field]}")
        return issues
    
    def _validate_business_logic(self, data: Dict[str, Any], data_type: DataType) -> List[str]:
        """Validate business logic rules"""
        issues = []
        
        if data_type == DataType.LOAN_APPLICATION:
            # Loan amount should not exceed 10x annual income
            if "loan_amount" in data and "income" in data:
                if data["loan_amount"] > data["income"] * 10:
                    issues.append("Loan amount exceeds 10x annual income")
            
            # Credit score should be reasonable for loan amount
            if "credit_score" in data and "loan_amount" in data:
                if data["credit_score"] < 600 and data["loan_amount"] > 50000:
                    issues.append("Low credit score for high loan amount")
        
        elif data_type == DataType.TRANSACTION:
            # Transaction amount should be reasonable
            if "amount" in data and abs(data["amount"]) > 100000:
                issues.append("Unusually large transaction amount")
            
            # Transaction date should not be in the future
            if "date" in data:
                try:
                    transaction_date = datetime.fromisoformat(data["date"].replace('Z', '+00:00'))
                    if transaction_date > datetime.now():
                        issues.append("Transaction date is in the future")
                except:
                    issues.append("Invalid transaction date format")
        
        return issues
    
    def _generate_suggestions(self, data: Dict[str, Any], data_type: DataType, issues: List[str]) -> List[str]:
        """Generate improvement suggestions"""
        suggestions = []
        
        # Analyze common issues and suggest improvements
        for issue in issues:
            if "Missing required field" in issue:
                field = issue.split(": ")[-1]
                suggestions.append(f"Add required field: {field}")
            elif "type mismatch" in issue:
                suggestions.append("Check data types and ensure proper formatting")
            elif "format invalid" in issue:
                suggestions.append("Verify format patterns and standards")
            elif "below minimum" in issue or "above maximum" in issue:
                suggestions.append("Review value ranges and constraints")
        
        # Data type specific suggestions
        if data_type == DataType.LOAN_APPLICATION:
            if "credit_score" not in data:
                suggestions.append("Include credit score for better risk assessment")
            if "employment_status" not in data:
                suggestions.append("Add employment status for complete evaluation")
        
        return suggestions
    
    def _calculate_confidence_score(self, issues: List[str], warnings: List[str], 
                                  validation_level: ValidationLevel) -> float:
        """Calculate validation confidence score"""
        base_score = 1.0
        
        # Deduct points for issues
        issue_penalty = len(issues) * 0.2
        warning_penalty = len(warnings) * 0.05
        
        # Adjust based on validation level
        if validation_level == ValidationLevel.STRICT:
            issue_penalty *= 1.5
        elif validation_level == ValidationLevel.LENIENT:
            issue_penalty *= 0.5
            warning_penalty *= 0.5
        
        score = max(0.0, base_score - issue_penalty - warning_penalty)
        return round(score, 2)
    
    def _calculate_checksum(self, data: Dict[str, Any]) -> str:
        """Calculate SHA-256 checksum"""
        data_str = json.dumps(data, sort_keys=True, default=str)
        return hashlib.sha256(data_str.encode()).hexdigest()
    
    def _create_validation_result(self, is_valid: bool, confidence_score: float,
                                issues: List[str], warnings: List[str], suggestions: List[str],
                                data_type: DataType, validation_level: ValidationLevel,
                                start_time: datetime, checksum: str = "") -> ValidationResult:
        """Create validation result"""
        return ValidationResult(
            is_valid=is_valid,
            confidence_score=confidence_score,
            issues=issues,
            warnings=warnings,
            suggestions=suggestions,
            validation_time=datetime.now(),
            data_type=data_type,
            validation_level=validation_level,
            checksum=checksum,
            metadata={
                "processing_time": (datetime.now() - start_time).total_seconds()
            }
        )
    
    def _store_validation_result(self, result: ValidationResult):
        """Store validation result in history"""
        self.validation_history.append(result)
        
        # Limit history size
        if len(self.validation_history) > self.max_history_size:
            self.validation_history.pop(0)
    
    def check_data_integrity(self, data: Dict[str, Any], expected_checksum: Optional[str] = None) -> IntegrityCheck:
        """Check data integrity"""
        current_checksum = self._calculate_checksum(data)
        checksum_valid = True
        
        if expected_checksum:
            checksum_valid = current_checksum == expected_checksum
        
        # Check for tampering
        tampering_detected = not checksum_valid
        
        # Check completeness
        completeness_score = self._calculate_completeness_score(data)
        
        # Check consistency
        consistency_score = self._calculate_consistency_score(data)
        
        # Check accuracy (basic heuristics)
        accuracy_score = self._calculate_accuracy_score(data)
        
        integrity_check = IntegrityCheck(
            checksum_valid=checksum_valid,
            tampering_detected=tampering_detected,
            completeness_score=completeness_score,
            consistency_score=consistency_score,
            accuracy_score=accuracy_score,
            last_verified=datetime.now(),
            verification_method="sha256_checksum"
        )
        
        # Cache integrity check
        self.integrity_cache[current_checksum] = integrity_check
        
        return integrity_check
    
    def _calculate_completeness_score(self, data: Dict[str, Any]) -> float:
        """Calculate data completeness score"""
        if not data:
            return 0.0
        
        non_null_fields = sum(1 for value in data.values() if value is not None and value != "")
        return non_null_fields / len(data)
    
    def _calculate_consistency_score(self, data: Dict[str, Any]) -> float:
        """Calculate data consistency score"""
        # Basic consistency checks
        consistency_issues = 0
        total_checks = 0
        
        # Check date consistency
        date_fields = ["date", "timestamp", "created_at", "updated_at"]
        for field in date_fields:
            if field in data:
                total_checks += 1
                try:
                    datetime.fromisoformat(str(data[field]).replace('Z', '+00:00'))
                except:
                    consistency_issues += 1
        
        # Check numeric consistency
        numeric_fields = ["amount", "score", "balance", "income"]
        for field in numeric_fields:
            if field in data:
                total_checks += 1
                try:
                    float(data[field])
                except (ValueError, TypeError):
                    consistency_issues += 1
        
        if total_checks == 0:
            return 1.0
        
        return 1.0 - (consistency_issues / total_checks)
    
    def _calculate_accuracy_score(self, data: Dict[str, Any]) -> float:
        """Calculate data accuracy score (heuristic)"""
        accuracy_score = 1.0
        
        # Check for obvious accuracy issues
        if "credit_score" in data:
            score = data["credit_score"]
            if not isinstance(score, int) or score < 0 or score > 850:
                accuracy_score -= 0.2
        
        if "income" in data:
            income = data["income"]
            if not isinstance(income, (int, float)) or income < 0:
                accuracy_score -= 0.2
        
        if "email" in data:
            email = data["email"]
            if "@" not in str(email) or "." not in str(email):
                accuracy_score -= 0.1
        
        return max(0.0, accuracy_score)
    
    def get_validation_summary(self) -> Dict[str, Any]:
        """Get validation summary statistics"""
        if not self.validation_history:
            return {"message": "No validation history available"}
        
        total_validations = len(self.validation_history)
        successful_validations = sum(1 for v in self.validation_history if v.is_valid)
        avg_confidence = sum(v.confidence_score for v in self.validation_history) / total_validations
        
        # Issues by type
        issue_counts = {}
        for validation in self.validation_history:
            for issue in validation.issues:
                issue_type = issue.split(":")[0] if ":" in issue else "general"
                issue_counts[issue_type] = issue_counts.get(issue_type, 0) + 1
        
        # Data type distribution
        data_type_counts = {}
        for validation in self.validation_history:
            data_type = validation.data_type.value
            data_type_counts[data_type] = data_type_counts.get(data_type, 0) + 1
        
        return {
            "total_validations": total_validations,
            "successful_validations": successful_validations,
            "success_rate": successful_validations / total_validations,
            "average_confidence_score": round(avg_confidence, 2),
            "issue_distribution": issue_counts,
            "data_type_distribution": data_type_counts,
            "integrity_cache_size": len(self.integrity_cache)
        }

# Global validator instance
data_validator = DataValidator()
