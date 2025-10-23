# Hands-On Testing Documentation

## 🎉 **IMPORTANT NOTE** 🎉

**THE ASSESSMENT DIDN'T REQUIRE FIXING THE BUGS AND ADDING ADDITIONAL ACCESSIBILITY IDs, BUT IT SAID TO HAVE FUN AND I REALLY ENJOYED DOING THIS ASSESSMENT!**

## Overview

In this hands-on testing project, I used Cursor for various aspects of the code development. Mostly Cursor was used to do bug fixes for the React Native app - it wasn't a requirement, but I saw some bugs and decided to address them.

The tests were written by me since the logic of Maestro framework after some research is understandable and easy.

## iOS Simulator Compatibility Issue

When I launched my test on the simulator, I saw that the test would fail even though the steps were correct. I was running my automated test cases on iOS 26. While I was working at Shipt, we had a problem that React Native apps weren't working nicely on the new OS versions - in our case iOS 26. I decided to download iOS 18.6 version and the test started working as expected.

I found this article which is an interesting read about this exact issue: [The iOS 26 Purge: A React Native Horror Story and How to Survive](https://medium.com/@bhardwajpankaj/the-ios-26-purge-a-react-native-horror-story-and-how-to-survive-7036c5718107)

## Bug Fixes and Improvements

### List of Bugs Identified and Fixed

#### 1. Navigation Issues
**Problem**: Receive and Send buttons weren't redirecting anywhere.
**Solution**: I decided to implement the same redirecting logic as the send button on the bottom tab.

#### 2. Accessibility Enhancement
**Problem**: After fixing the navigation, I realized automation would be unstable depending on text that may change in the future.
**Solution**: I decided to add accessibility IDs to the elements across the app that would make the automation more stable and not depend on text.

#### 3. Receive Button Implementation
**Problem**: After fixing the send button bug, the receive button logic was incomplete.
**Solution**: I decided to implement the receive button logic, taking the same styles as the Send Bitcoin page and implementing similar logic.

#### 4. Bottom Tab Navigation Issue
**Problem**: The bottom tab was missing a receive button functionality.
**Solution**: I came up with the idea of rotating the bottom nav send icon 180 degrees so it would look like a receive button and implemented the same redirecting logic as the receive button.

## Testing Strategy

I decided to split the test and implement UI validation first and after to implement main functionality tests. While manually validating the flow, I saw that sometimes the address was giving me an error message, meaning I need to use the correct format for the Recipient Address and decided to add some negative testing to it.

Something to consider: I didn't automate Transaction History since the app is using mocked data and there is no value of automating it since sending Bitcoin will not be reflected there.

## Test Reporting and Recording

After I decided that failing or passed tests should have some reporting, we needed screenshots, videos and some logs. I created with Cursor help `maestro/scripts/run_test_with_recording.sh`.

**Command to run test with recording:**
```bash
./maestro/scripts/run_test_with_recording.sh <test_file> <device_id>
```

**Example:**
```bash
./maestro/scripts/run_test_with_recording.sh maestro/flows/send_bitcoin_from_wallet.yaml B62FE82F-42E1-43C6-85BD-AF531D6F79FE
```

I was using the device ID to be sure it will run on iOS 18.6 specifically, avoiding the compatibility issues with newer iOS versions.

### Script Analysis:

This script automates test execution with video recording, logging, and comprehensive reporting. It captures screen recordings, tracks test status, generates timestamped reports, and manages app lifecycle for clean test runs.

The reporting is particularly useful for debugging failed tests, sharing test results with team members, and maintaining a historical record of test executions with visual evidence.

## Test Files Created

### 1. `example_test.yaml`
- App launch and initialization
- "Available Balance" text visibility verification

### 2. `comprehensive_ui_validation_test.yaml`
- All wallet page UI elements (balance, buttons, transaction list)
- Send Bitcoin page elements (form fields, labels, buttons)
- Receive Bitcoin page elements (address field, copy button)
- Tab navigation between Wallet, Send, and Receive screens
- Complete UI component accessibility ID validation

### 3. `send_bitcoin_from_wallet.yaml`
- Navigation from wallet Send button to Send Bitcoin page
- Amount input (0.001 BTC) and USD conversion display
- Bitcoin address input validation
- Confirmation modal appearance and content verification
- Cancel/Confirm button functionality
- Success modal validation and dismissal

### 4. `send_bitcoin_from_tab.yaml`
- Direct navigation to Send tab
- MAX button functionality (sets 0.175 BTC)
- Amount clearing and re-entry testing
- Network fee display verification (0.00001 BTC)
- Address input with valid Bitcoin address format
- Complete modal flow testing (Cancel then Confirm)
- Success confirmation and modal dismissal

### 5. `receive_bitcoin_modal_test.yaml`
- Navigation to Receive tab
- Bitcoin address generation functionality
- Address copy to clipboard feature
- Amount input and MAX button (1.0 BTC)
- USD conversion validation
- Payment request confirmation modal testing
- Cancel/Confirm flow validation
- Success modal verification

### 6. `send_invalid_address_test.yaml`
- Invalid address formats testing (too short, wrong prefix)
- Error message validation ("Invalid Bitcoin address format")
- Multiple invalid address scenarios
- Valid address confirmation after invalid attempts
- Error handling and user feedback verification

### 7. `receive_invalid_address_test.yaml`
- Address generation process validation
- Generated address format verification
- Copy address functionality testing
- Payment request generation with valid amount
- Basic receive flow without negative scenarios
