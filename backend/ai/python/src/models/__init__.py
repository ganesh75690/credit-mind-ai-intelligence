"""
CreditMind AI Python Models
===========================

This package contains Python implementations of AI models for the CreditMind system,
providing advanced machine learning capabilities with integration to popular ML frameworks.

Models Included:
- Document Analysis: Advanced OCR and text extraction
- Risk Assessment: Scikit-learn based risk evaluation
- Credit Scoring: TensorFlow/PyTorch neural networks
- Explainable AI: SHAP and LIME implementations
- Credit Intelligence: Statistical analysis and insights

Author: CreditMind AI Team
Version: 1.0.0
"""

from .document_analysis import DocumentAnalysisModel
from .risk_assessment import RiskAssessmentModel
from .credit_scoring import CreditScoringModel
from .explainable_ai import ExplainableAIModel
from .credit_intelligence import CreditIntelligenceModel
from .base_model import BaseModel

__version__ = "1.0.0"
__all__ = [
    "DocumentAnalysisModel",
    "RiskAssessmentModel", 
    "CreditScoringModel",
    "ExplainableAIModel",
    "CreditIntelligenceModel",
    "BaseModel"
]
