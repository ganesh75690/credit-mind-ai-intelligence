"""
Setup Script for CreditMind AI Python Models
==========================================

This script sets up the Python AI models environment by:
1. Creating virtual environment
2. Installing dependencies
3. Downloading required models/data
4. Setting up configuration
"""

import os
import sys
import subprocess
import platform
from pathlib import Path


def create_virtual_environment():
    """Create Python virtual environment."""
    print("📦 Creating Python virtual environment...")
    
    venv_path = Path("venv")
    
    if venv_path.exists():
        print("   Virtual environment already exists")
        return venv_path
    
    # Create virtual environment
    if platform.system() == "Windows":
        subprocess.run([sys.executable, "-m", "venv", "venv"], check=True)
    else:
        subprocess.run([sys.executable, "-m", "venv", "venv"], check=True)
    
    print(f"   ✅ Virtual environment created: {venv_path.absolute()}")
    return venv_path


def install_dependencies(venv_path):
    """Install Python dependencies."""
    print("📦 Installing Python dependencies...")
    
    requirements_file = Path("requirements.txt")
    
    if not requirements_file.exists():
        print("   ❌ requirements.txt not found")
        return False
    
    # Determine python executable in venv
    if platform.system() == "Windows":
        python_exe = venv_path / "Scripts" / "python.exe"
        pip_exe = venv_path / "Scripts" / "pip.exe"
    else:
        python_exe = venv_path / "bin" / "python"
        pip_exe = venv_path / "bin" / "pip"
    
    # Install dependencies
    try:
        subprocess.run([str(pip_exe), "install", "-r", str(requirements_file)], check=True)
        print("   ✅ Dependencies installed successfully")
        return True
    except subprocess.CalledProcessError as e:
        print(f"   ❌ Failed to install dependencies: {e}")
        return False


def setup_spacy_models():
    """Download spaCy models."""
    print("🧠 Downloading spaCy language models...")
    
    try:
        import spacy
        try:
            # Try to load the model
            nlp = spacy.load("en_core_web_sm")
            print("   ✅ spaCy model already exists")
            return True
        except OSError:
            # Download the model
            subprocess.run([sys.executable, "-m", "spacy", "download", "en_core_web_sm"], check=True)
            print("   ✅ spaCy model downloaded successfully")
            return True
    except ImportError:
        print("   ⚠️  spaCy not installed, skipping model download")
        return False


def create_directories():
    """Create necessary directories."""
    print("📁 Creating directories...")
    
    directories = [
        "models",
        "data",
        "logs",
        "outputs",
        "config",
        "cache"
    ]
    
    for directory in directories:
        dir_path = Path(directory)
        dir_path.mkdir(exist_ok=True)
        print(f"   ✅ Created directory: {dir_path.absolute()}")


def setup_configuration():
    """Setup configuration files."""
    print("⚙️ Setting up configuration...")
    
    config_dir = Path("config")
    config_file = config_dir / "config.json"
    
    config_data = {
        "models": {
            "document_analysis": {
                "ocr_engine": "tesseract",
                "confidence_threshold": 0.7,
                "supported_formats": [".pdf", ".jpg", ".jpeg", ".png", ".tiff", ".bmp"],
                "max_file_size": 10485760
            },
            "risk_assessment": {
                "algorithm": "gradient_boosting",
                "risk_thresholds": {
                    "low": 0.3,
                    "medium": 0.7,
                    "high": 1.0
                }
            },
            "credit_scoring": {
                "framework": "tensorflow",
                "score_range": {"min": 300, "max": 850},
                "hidden_layers": [128, 64, 32, 16],
                "dropout_rate": 0.2
            },
            "explainable_ai": {
                "techniques": ["shap", "lime", "counterfactual"],
                "visualization": true
            },
            "credit_intelligence": {
                "market_data_update_frequency": "daily",
                "benchmark_data_source": "internal"
            }
        },
        "api": {
            "host": "0.0.0.0",
            "port": 8000,
            "debug": false,
            "reload": True
        },
        "logging": {
            "level": "INFO",
            "format": "%(asctime)s - %(name)s - %(levelname)s - %(message)s"
        }
    }
    
    import json
    with open(config_file, 'w') as f:
        json.dump(config_data, f, indent=2)
    
    print(f"   ✅ Configuration file created: {config_file.absolute()}")


def create_sample_data():
    """Create sample data for testing."""
    print("📊 Creating sample data...")
    
    data_dir = Path("data")
    sample_file = data_dir / "sample_applications.csv"
    
    import pandas as pd
    import numpy as np
    
    # Generate sample data
    np.random.seed(42)
    n_samples = 100
    
    sample_data = {
        'credit_score': np.random.randint(300, 851, n_samples),
        'annual_income': np.random.uniform(25000, 200000, n_samples),
        'debt_to_income': np.random.uniform(0, 1, n_samples),
        'employment_duration': np.random.uniform(0, 20, n_samples),
        'loan_amount': np.random.uniform(10000, 100000, n_samples),
        'age': np.random.randint(22, 65, n_samples),
        'credit_utilization': np.random.uniform(0, 1, n_samples),
        'credit_history_length': np.random.uniform(0, 30, n_samples),
        'credit_accounts': np.random.randint(1, 20, n_samples),
        'recent_inquiries': np.random.randint(0, 10, n_samples),
        'risk_score': np.random.uniform(0, 100, n_samples)
    }
    
    df = pd.DataFrame(sample_data)
    df.to_csv(sample_file, index=False)
    
    print(f"   ✅ Sample data created: {sample_file.absolute()}")
    print(f"   📊 Generated {n_samples} sample records")


def run_tests():
    """Run basic tests to verify setup."""
    print("🧪 Running verification tests...")
    
    # Test imports
    try:
        import numpy as np
        import pandas as pd
        import sklearn
        import tensorflow as tf
        import torch
        print("   ✅ Core ML libraries imported successfully")
    except ImportError as e:
        print(f"   ❌ Import error: {e}")
        return False
    
    # Test spaCy
    try:
        import spacy
        nlp = spacy.load("en_core_web_sm")
        print("   ✅ spaCy model loaded successfully")
    except:
        print("   ⚠️  spaCy model not available")
    
    # Test model initialization
    try:
        sys.path.append('src')
        from models import DocumentAnalysisModel, RiskAssessmentModel
        
        doc_model = DocumentAnalysisModel()
        risk_model = RiskAssessmentModel()
        print("   ✅ AI models initialized successfully")
    except Exception as e:
        print(f"   ❌ Model initialization error: {e}")
        return False
    
    return True


def print_usage_instructions():
    """Print usage instructions."""
    print("\n" + "="*60)
    print("🚀 Usage Instructions")
    print("="*60)
    print()
    print("1. Activate virtual environment:")
    if platform.system() == "Windows":
        print("   venv\\Scripts\\activate")
    else:
        print("   source venv/bin/activate")
    print()
    print("2. Run the demo:")
    print("   python src/demo/run_python_demo.py")
    print()
    print("3. Start the API server:")
    print("   python src/api/main.py")
    print()
    print("4. Access the API documentation:")
    print("   http://localhost:8000/docs")
    print()
    print("5. Health check:")
    print("   curl http://localhost:8000/health")
    print()
    print("📚 Documentation:")
    print("   - README.md: Comprehensive documentation")
    print("   - src/models/: Individual model documentation")
    print("   - src/api/: API documentation")
    print("   - src/demo/: Demo scripts")
    print()


def main():
    """Main setup function."""
    print("🐍 CreditMind AI Python Setup")
    print("="*40)
    print("Setting up Python AI models environment...")
    print()
    
    # Change to script directory
    script_dir = Path(__file__).parent
    os.chdir(script_dir)
    
    # Setup steps
    steps = [
        ("Creating virtual environment", create_virtual_environment),
        ("Installing dependencies", lambda: install_dependencies(Path("venv"))),
        ("Setting up spaCy models", setup_spacy_models),
        ("Creating directories", create_directories),
        ("Setting up configuration", setup_configuration),
        ("Creating sample data", create_sample_data),
        ("Running verification tests", run_tests)
    ]
    
    for step_name, step_func in steps:
        try:
            result = step_func()
            if result is False:
                print(f"   ❌ {step_name} failed")
                break
        except Exception as e:
            print(f"   ❌ {step_name} failed: {e}")
            break
    
    print()
    print_usage_instructions()


if __name__ == "__main__":
    main()
