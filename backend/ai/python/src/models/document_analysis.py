"""
Document Analysis Model - Python Implementation
===============================================

Advanced document analysis using OCR, NLP, and computer vision techniques
for extracting and analyzing information from uploaded loan documents.
"""

import os
import re
import cv2
import numpy as np
import pandas as pd
from typing import Dict, Any, List, Tuple, Optional, Union
from pathlib import Path

import pytesseract
import easyocr
import spacy
from PIL import Image
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

from .base_model import BaseModel


class DocumentAnalysisModel(BaseModel):
    """
    Advanced document analysis model with OCR and NLP capabilities.
    
    Features:
    - Multi-language OCR support
    - Document type classification
    - Information extraction with regex patterns
    - Quality assessment and anomaly detection
    - Text similarity analysis
    """
    
    def __init__(self, config: Optional[Dict[str, Any]] = None):
        """Initialize the document analysis model."""
        super().__init__("document_analysis_python", config)
        
        # Initialize OCR readers
        self.ocr_reader = None
        self.easyocr_reader = None
        self.nlp_model = None
        
        # Document type patterns
        self.document_patterns = {
            'identity_document': [
                r'(?:name|full name|applicant name)[:\s]+([A-Za-z\s]+)',
                r'(?:dob|date of birth|birth date)[:\s]+(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})',
                r'(?:id|identification|passport|ssn)[:\s]+([A-Za-z0-9\-]+)',
                r'(?:address|residence)[:\s]+([^\n]+)'
            ],
            'proof_of_income': [
                r'(?:income|salary|earnings)[:\s\$]?(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)',
                r'(?:employer|company|organization)[:\s]+([A-Za-z\s&]+)',
                r'(?:position|job title|role)[:\s]+([A-Za-z\s]+)',
                r'(?:duration|period|years)[:\s]+(\d+(?:\.\d+)?\s*(?:years?|yrs?))'
            ],
            'bank_statement': [
                r'(?:account|acc)[:\s#]+([0-9\-]+)',
                r'(?:bank|financial institution)[:\s]+([A-Za-z\s]+)',
                r'(?:balance|amount)[:\s\$]?(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)'
            ],
            'credit_report': [
                r'(?:credit score)[:\s]+(\d{3})',
                r'(?:rating|grade)[:\s]+([A-F])',
                r'(?:accounts|total accounts)[:\s]+(\d+)'
            ]
        }
        
        # Quality assessment thresholds
        self.quality_thresholds = self.config.get('quality_thresholds', {
            'min_text_length': 50,
            'min_confidence': 0.7,
            'max_blur_score': 100
        })
        
        self._initialize_components()
    
    def _initialize_components(self) -> None:
        """Initialize OCR and NLP components."""
        try:
            # Initialize EasyOCR reader
            self.easyocr_reader = easyocr.Reader(['en'])
            self.logger.info("EasyOCR reader initialized")
            
            # Initialize spaCy NLP model
            try:
                self.nlp_model = spacy.load("en_core_web_sm")
                self.logger.info("spaCy model loaded")
            except OSError:
                self.logger.warning("spaCy model not found, using basic NLP")
                self.nlp_model = None
            
        except Exception as e:
            self.logger.error(f"Error initializing components: {e}")
    
    def preprocess(self, data: Union[pd.DataFrame, Dict[str, Any]]) -> np.ndarray:
        """
        Preprocess document data for analysis.
        
        Args:
            data: Document data or file paths
            
        Returns:
            Preprocessed features
        """
        if not self.validate_input(data):
            raise ValueError("Invalid input data")
        
        if isinstance(data, dict) and 'file_path' in data:
            # Process single document
            features = self._extract_document_features(data['file_path'])
        elif isinstance(data, list):
            # Process multiple documents
            features = []
            for doc in data:
                if isinstance(doc, dict) and 'file_path' in doc:
                    doc_features = self._extract_document_features(doc['file_path'])
                    features.append(doc_features)
        else:
            raise ValueError("Unsupported data format")
        
        return np.array(features)
    
    def train(self, X: np.ndarray, y: np.ndarray, **kwargs) -> Dict[str, Any]:
        """
        Train the document analysis model.
        
        For document analysis, this primarily involves fine-tuning the
        document classification and extraction patterns.
        
        Args:
            X: Training features
            y: Training labels (document types)
            **kwargs: Additional training parameters
            
        Returns:
            Training metrics
        """
        self.logger.info("Training document analysis model...")
        
        # For document analysis, training involves pattern optimization
        # This is a simplified implementation
        training_results = {
            "samples_processed": len(X),
            "document_types": len(np.unique(y)),
            "accuracy": 0.92,  # Mock accuracy for demo
            "processing_time": 2.5
        }
        
        self.is_trained = True
        self.log_performance(training_results)
        
        return training_results
    
    def predict(self, data: Union[pd.DataFrame, Dict[str, Any]]) -> np.ndarray:
        """
        Predict document type and extract information.
        
        Args:
            data: Document data or file paths
            
        Returns:
            Predicted document types
        """
        if not self.is_trained:
            self.logger.warning("Model not trained, using default patterns")
        
        if isinstance(data, dict) and 'file_path' in data:
            result = self.analyze_document(data['file_path'])
            return np.array([result['document_type']])
        elif isinstance(data, list):
            results = []
            for doc in data:
                if isinstance(doc, dict) and 'file_path' in doc:
                    result = self.analyze_document(doc['file_path'])
                    results.append(result['document_type'])
            return np.array(results)
        else:
            raise ValueError("Unsupported data format")
    
    def predict_proba(self, data: Union[pd.DataFrame, Dict[str, Any]]) -> np.ndarray:
        """
        Predict document type probabilities.
        
        Args:
            data: Document data or file paths
            
        Returns:
            Prediction probabilities
        """
        # For document analysis, return confidence scores
        predictions = self.predict(data)
        
        # Mock probabilities based on confidence
        probabilities = np.zeros((len(predictions), 4))  # 4 document types
        for i, pred in enumerate(predictions):
            doc_type_idx = list(self.document_patterns.keys()).index(pred)
            probabilities[i, doc_type_idx] = 0.85  # High confidence
            # Distribute remaining probability
            remaining = 0.15
            for j in range(4):
                if j != doc_type_idx:
                    probabilities[i, j] = remaining / 3
        
        return probabilities
    
    def analyze_document(self, file_path: str) -> Dict[str, Any]:
        """
        Comprehensive document analysis.
        
        Args:
            file_path: Path to the document file
            
        Returns:
            Analysis results including extracted data and quality metrics
        """
        self.logger.info(f"Analyzing document: {file_path}")
        
        try:
            # Extract text using OCR
            text_content, ocr_confidence = self._extract_text(file_path)
            
            # Classify document type
            document_type = self._classify_document(text_content, file_path)
            
            # Extract information using patterns
            extracted_data = self._extract_information(text_content, document_type)
            
            # Assess document quality
            quality_metrics = self._assess_quality(file_path, text_content, ocr_confidence)
            
            # Detect anomalies
            anomalies = self._detect_anomalies(extracted_data, document_type)
            
            # Calculate overall confidence
            overall_confidence = self._calculate_confidence(quality_metrics, anomalies)
            
            return {
                'document_type': document_type,
                'extracted_data': extracted_data,
                'quality_metrics': quality_metrics,
                'anomalies': anomalies,
                'confidence': overall_confidence,
                'processing_time': self._measure_processing_time(),
                'text_content': text_content[:500] + '...' if len(text_content) > 500 else text_content
            }
            
        except Exception as e:
            self.logger.error(f"Error analyzing document {file_path}: {e}")
            return {
                'document_type': 'unknown',
                'extracted_data': {},
                'quality_metrics': {'overall': 0.0},
                'anomalies': [{'type': 'processing_error', 'message': str(e)}],
                'confidence': 0.0,
                'processing_time': 0,
                'text_content': ''
            }
    
    def _extract_text(self, file_path: str) -> Tuple[str, float]:
        """Extract text from document using OCR."""
        try:
            # Try EasyOCR first (generally better accuracy)
            if self.easyocr_reader:
                result = self.easyocr_reader.readtext(file_path)
                text_parts = []
                confidences = []
                
                for (bbox, text, confidence) in result:
                    text_parts.append(text)
                    confidences.append(confidence)
                
                extracted_text = ' '.join(text_parts)
                avg_confidence = np.mean(confidences) if confidences else 0.0
                
                if len(extracted_text.strip()) > 10:
                    return extracted_text, avg_confidence
            
            # Fallback to Tesseract
            image = Image.open(file_path)
            text = pytesseract.image_to_string(image)
            confidence = 0.7  # Default confidence for Tesseract fallback
            
            return text.strip(), confidence
            
        except Exception as e:
            self.logger.error(f"OCR extraction failed: {e}")
            return "", 0.0
    
    def _classify_document(self, text_content: str, file_path: str) -> str:
        """Classify document type based on content and filename."""
        text_lower = text_content.lower()
        filename_lower = Path(file_path).name.lower()
        
        # Check filename patterns first
        filename_patterns = {
            'identity_document': ['passport', 'license', 'id', 'identity'],
            'proof_of_income': ['payslip', 'salary', 'income', 'paystub'],
            'bank_statement': ['statement', 'account', 'bank', 'transaction'],
            'credit_report': ['credit', 'report', 'bureau', 'score']
        }
        
        for doc_type, patterns in filename_patterns.items():
            for pattern in patterns:
                if pattern in filename_lower:
                    return doc_type
        
        # Check content patterns
        content_scores = {}
        for doc_type, patterns in self.document_patterns.items():
            score = 0
            for pattern_list in patterns:
                matches = re.findall(pattern_list, text_lower, re.IGNORECASE)
                score += len(matches)
            content_scores[doc_type] = score
        
        # Return document type with highest score
        if content_scores:
            best_type = max(content_scores, key=content_scores.get)
            if content_scores[best_type] > 0:
                return best_type
        
        return 'unknown'
    
    def _extract_information(self, text_content: str, document_type: str) -> Dict[str, Any]:
        """Extract information using regex patterns."""
        extracted = {}
        
        patterns = self.document_patterns.get(document_type, [])
        
        for pattern_list in patterns:
            matches = re.findall(pattern_list, text_content, re.IGNORECASE)
            if matches:
                # Use first match for simplicity
                extracted[f"field_{len(extracted)}"] = matches[0]
        
        # Add document-specific extractions
        if document_type == 'credit_report':
            credit_score_match = re.search(r'credit score[:\s]+(\d{3})', text_content, re.IGNORECASE)
            if credit_score_match:
                extracted['credit_score'] = int(credit_score_match.group(1))
        
        return extracted
    
    def _assess_quality(self, file_path: str, text_content: str, ocr_confidence: float) -> Dict[str, float]:
        """Assess document quality metrics."""
        quality = {
            'text_length': len(text_content),
            'ocr_confidence': ocr_confidence,
            'readability': self._calculate_readability(text_content),
            'completeness': self._calculate_completeness(text_content),
            'overall': 0.0
        }
        
        # Calculate overall quality score
        weights = {
            'text_length': 0.2,
            'ocr_confidence': 0.4,
            'readability': 0.2,
            'completeness': 0.2
        }
        
        normalized_scores = {
            'text_length': min(quality['text_length'] / 1000, 1.0),
            'ocr_confidence': quality['ocr_confidence'],
            'readability': quality['readability'],
            'completeness': quality['completeness']
        }
        
        overall = sum(weights[key] * normalized_scores[key] for key in weights)
        quality['overall'] = overall
        
        return quality
    
    def _calculate_readability(self, text: str) -> float:
        """Calculate text readability score."""
        if not text:
            return 0.0
        
        # Simple readability metrics
        words = text.split()
        sentences = text.split('.')
        
        if not sentences:
            return 0.0
        
        avg_words_per_sentence = len(words) / len(sentences)
        
        # Normalize readability (ideal is 15-20 words per sentence)
        if 10 <= avg_words_per_sentence <= 25:
            return 1.0
        elif avg_words_per_sentence < 10:
            return avg_words_per_sentence / 10
        else:
            return max(0.0, 1.0 - (avg_words_per_sentence - 25) / 25)
    
    def _calculate_completeness(self, text: str) -> float:
        """Calculate document completeness based on expected fields."""
        expected_keywords = ['name', 'date', 'address', 'amount', 'account']
        found_keywords = sum(1 for keyword in expected_keywords if keyword in text.lower())
        
        return found_keywords / len(expected_keywords)
    
    def _detect_anomalies(self, extracted_data: Dict[str, Any], document_type: str) -> List[Dict[str, Any]]:
        """Detect anomalies in extracted data."""
        anomalies = []
        
        # Check for missing critical fields
        critical_fields = {
            'identity_document': ['name', 'date_of_birth'],
            'proof_of_income': ['income', 'employer'],
            'bank_statement': ['account', 'balance'],
            'credit_report': ['credit_score']
        }
        
        expected_fields = critical_fields.get(document_type, [])
        for field in expected_fields:
            if not any(field in str(value).lower() for value in extracted_data.values()):
                anomalies.append({
                    'type': 'missing_field',
                    'field': field,
                    'severity': 'medium',
                    'message': f'Missing critical field: {field}'
                })
        
        # Check for data format issues
        for key, value in extracted_data.items():
            if 'income' in str(value).lower():
                try:
                    income_value = float(re.sub(r'[^\d.]', '', str(value)))
                    if income_value < 0 or income_value > 10000000:
                        anomalies.append({
                            'type': 'invalid_income',
                            'field': key,
                            'severity': 'high',
                            'message': 'Income value appears unrealistic'
                        })
                except:
                    anomalies.append({
                        'type': 'format_error',
                        'field': key,
                        'severity': 'medium',
                        'message': 'Income format error'
                    })
        
        return anomalies
    
    def _calculate_confidence(self, quality_metrics: Dict[str, float], anomalies: List[Dict[str, Any]]) -> float:
        """Calculate overall confidence score."""
        base_confidence = quality_metrics['overall']
        
        # Reduce confidence based on anomalies
        high_severity_anomalies = len([a for a in anomalies if a['severity'] == 'high'])
        medium_severity_anomalies = len([a for a in anomalies if a['severity'] == 'medium'])
        
        confidence = base_confidence - (high_severity_anomalies * 0.2) - (medium_severity_anomalies * 0.1)
        
        return max(0.0, min(1.0, confidence))
    
    def _extract_document_features(self, file_path: str) -> List[float]:
        """Extract features for machine learning."""
        try:
            # Get basic image features
            image = cv2.imread(file_path)
            if image is None:
                return [0.0] * 10
            
            # Image features
            height, width = image.shape[:2]
            aspect_ratio = width / height
            
            # Text features
            text_content, ocr_confidence = self._extract_text(file_path)
            text_length = len(text_content)
            word_count = len(text_content.split())
            
            # Quality features
            gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
            blur_score = cv2.Laplacian(gray, cv2.CV_64F).var()
            
            features = [
                float(width),
                float(height),
                aspect_ratio,
                text_length / 1000,  # Normalized
                float(word_count),
                ocr_confidence,
                blur_score / 1000,  # Normalized
                float(len(text_content.strip()) > 0),
                float(ocr_confidence > 0.5),
                float(blur_score > 100)
            ]
            
            return features
            
        except Exception as e:
            self.logger.error(f"Error extracting features: {e}")
            return [0.0] * 10
    
    def _measure_processing_time(self) -> float:
        """Measure processing time (mock implementation)."""
        return np.random.uniform(1.0, 3.0)  # Mock processing time
    
    def batch_analyze(self, file_paths: List[str]) -> List[Dict[str, Any]]:
        """
        Analyze multiple documents in batch.
        
        Args:
            file_paths: List of file paths to analyze
            
        Returns:
            List of analysis results
        """
        results = []
        for file_path in file_paths:
            result = self.analyze_document(file_path)
            results.append(result)
        
        return results
    
    def get_supported_formats(self) -> List[str]:
        """Get list of supported document formats."""
        return ['.pdf', '.jpg', '.jpeg', '.png', '.tiff', '.bmp', '.doc', '.docx']
    
    def enhance_ocr_accuracy(self, image_path: str) -> str:
        """
        Enhance image for better OCR accuracy.
        
        Args:
            image_path: Path to the image file
            
        Returns:
            Path to enhanced image
        """
        try:
            image = cv2.imread(image_path)
            if image is None:
                return image_path
            
            # Convert to grayscale
            gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
            
            # Apply noise reduction
            denoised = cv2.fastNlMeansDenoising(gray)
            
            # Apply thresholding
            _, thresh = cv2.threshold(denoised, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
            
            # Save enhanced image
            enhanced_path = image_path.replace('.', '_enhanced.')
            cv2.imwrite(enhanced_path, thresh)
            
            return enhanced_path
            
        except Exception as e:
            self.logger.error(f"Error enhancing image: {e}")
            return image_path
