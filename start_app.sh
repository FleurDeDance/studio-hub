#!/bin/bash
cd "$(dirname "$0")"
PORT=8088
echo "Starting Fleur de Dance Studio Hub at http://localhost:$PORT"
open "http://localhost:$PORT" 2>/dev/null || true
python3 -m http.server "$PORT"
