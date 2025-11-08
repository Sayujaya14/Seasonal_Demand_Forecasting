#!/bin/bash
# Run the FastAPI backend server
# This script should be run from the WebAppBackend directory

cd "$(dirname "$0")"
python3 -m uvicorn Server.app:app --host 0.0.0.0 --port 8000 --reload

