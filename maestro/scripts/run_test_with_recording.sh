#!/bin/bash

# Maestro Test Runner with Video Recording and EST Reporting
# Usage: ./run_test_with_recording.sh <test_file> <device_id>

set -e

# Configuration
TEST_FILE="$1"
DEVICE_ID="$2"
REPORTS_DIR="maestro/reports"
VIDEOS_DIR="$REPORTS_DIR/videos"
LOGS_DIR="$REPORTS_DIR/logs"

# Validate inputs
if [ -z "$TEST_FILE" ] || [ -z "$DEVICE_ID" ]; then
    echo "Usage: $0 <test_file> <device_id>"
    echo "Example: $0 maestro/flows/comprehensive_ui_validation_test.yaml B62FE82F-42E1-43C6-85BD-AF531D6F79FE"
    exit 1
fi

# Extract test name from file path
TEST_NAME=$(basename "$TEST_FILE" .yaml)

# Generate EST timestamp
EST_TIMESTAMP=$(TZ='America/New_York' date '+%Y-%m-%d_%H%M%S')
EST_READABLE=$(TZ='America/New_York' date '+%Y-%m-%d %H:%M:%S EST')

# File paths
VIDEO_FILE="$VIDEOS_DIR/${TEST_NAME}_${EST_TIMESTAMP}.mp4"
LOG_FILE="$LOGS_DIR/${TEST_NAME}_${EST_TIMESTAMP}.log"

echo "🎬 Starting Maestro Test with Video Recording"
echo "Test: $TEST_NAME"
echo "Device: $DEVICE_ID"
echo "Time: $EST_READABLE"
echo "Video: $VIDEO_FILE"
echo "Log: $LOG_FILE"
echo "----------------------------------------"

# Start screen recording (macOS) - using mp4 format for better compatibility
echo "📹 Starting screen recording..."
xcrun simctl io "$DEVICE_ID" recordVideo --codec=h264 --mask=ignored "$VIDEO_FILE" &
RECORDING_PID=$!

# Wait a moment for recording to start
sleep 3

# Run the test and capture output
echo "🧪 Running Maestro test..."
START_TIME=$(date +%s)

if maestro --device "$DEVICE_ID" test "$TEST_FILE" > "$LOG_FILE" 2>&1; then
    TEST_STATUS="PASSED"
    STATUS_EMOJI="✅"
    EXIT_CODE=0
else
    TEST_STATUS="FAILED"
    STATUS_EMOJI="❌"
    EXIT_CODE=1
fi

END_TIME=$(date +%s)
DURATION=$((END_TIME - START_TIME))

# Stop recording gracefully
echo "🛑 Stopping screen recording..."
kill -INT $RECORDING_PID 2>/dev/null || true
sleep 3

# Ensure recording process is fully terminated
wait $RECORDING_PID 2>/dev/null || true

# Always terminate the app after test completion
echo "🔄 Terminating app..."
xcrun simctl terminate "$DEVICE_ID" com.fold.foldqatakehomescaffold 2>/dev/null || true

# Generate report
echo "📊 Generating report..."
cat > "$REPORTS_DIR/${TEST_NAME}_${EST_TIMESTAMP}_report.txt" << EOF
Maestro Test Execution Report - EST Timezone
============================================

Test Name: $TEST_NAME
Status: $STATUS_EMOJI $TEST_STATUS
Started: $EST_READABLE
Duration: ${DURATION} seconds
Device: iPhone 16 Pro Max - iOS 18.6 ($DEVICE_ID)
Video: $VIDEO_FILE
Log: $LOG_FILE

Test Output:
$(cat "$LOG_FILE")

EOF

echo "----------------------------------------"
echo "$STATUS_EMOJI Test $TEST_STATUS in ${DURATION}s"
echo "📹 Video saved: $VIDEO_FILE"
echo "📊 Report saved: $REPORTS_DIR/${TEST_NAME}_${EST_TIMESTAMP}_report.txt"
echo "📝 Log saved: $LOG_FILE"

exit $EXIT_CODE
