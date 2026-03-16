# Activate virtual environment
Write-Host "Activating virtual environment..."
.\.venv\Scripts\Activate.ps1

# Install dependencies if needed
Write-Host "Installing dependencies..."
pip install -r requirements.txt

# Run FastAPI server
Write-Host "Starting FastAPI server..."
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000