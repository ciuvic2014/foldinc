# Fold QA Lead Take‑Home Challenge

Welcome to the Fold QA Lead Take‑Home Challenge. This project combines a Bitcoin wallet mobile app with a pre-configured testing framework to evaluate your mobile testing and quality leadership capabilities.

**Timebox:** 2 hours total  
**Parts:** Part 1 hands‑on tests, Part 2 strategy writeup

## What you will do

1. **Write Maestro tests** for Bitcoin wallet flows (sending Bitcoin and viewing transactions)
2. **Document your findings and approach** in the `README.md` (including any tools or AI assistance used)
3. **Write a strategy essay** about how you would run QA at Fold with a small team

You do not need to set up CI. Local runs are enough.

---

## The App

This is a React Native Bitcoin wallet app with two main features:
- **Send Bitcoin**: Users can send Bitcoin to another address
- **Transaction History**: Users can view their past Bitcoin transactions

## Setup

### Prerequisites

1. **Install Maestro**:
```bash
curl -Ls "https://get.maestro.mobile.dev" | bash
```

2. **Verify installation**:
```bash
maestro -v
```

3. **Set up the app**:
```bash
# Quick setup (recommended)
./setup.sh

# OR manual setup:
npm install
npx expo run:ios
npx expo start --dev-client
```

### Running the App

The app will automatically open in the iOS Simulator after running `npx expo run:ios`. This command also generates the `ios/` folder with native iOS files (which can be ignored). You can then start the development server with `npx expo start --dev-client` to enable hot reloading.

### Running Tests

**Run the example test (should pass):**
```bash
maestro test maestro/flows/example_test.yaml
```

**Run all tests:**
```bash
maestro test maestro/flows/
```

**Run specific test:**
```bash
maestro test maestro/flows/your_test.yaml
```

**Note:** Make sure the app is running in the simulator before running tests.

### Troubleshooting

**If you see "No script URL provided" error:**
1. Make sure the development server is running (`npx expo start --dev-client`)
2. Press **⌘R** in the iOS Simulator to reload the app

---

## Part 1: Hands‑on Testing

### Your Tasks & requirements

- Review the app and pick the most relevant/critical parts of the app to test (up to your own judgement)
- Write tests using Maestro
- Follow what you consider to be best practices for your tests.
- Feel free to add commentary to how you developed the tests, if you think it'd help us understand your work and thinking

### Example Test Structure

```yaml
# Test for sending Bitcoin
appId: com.fold.foldqatakehomescaffold
---
- launchApp
- tapOn:
    text: "Send Bitcoin"
- assertVisible:
    text: "Amount (BTC)"
# Add your test steps here...
```

---

## Part 2: Strategy Essay

Write a short paper (1-2 pages max) answering:

> **Fold's goal is to reach continuous deployment with daily mobile releases, leaning into automation to balance speed with quality. As the hands-on QA lead for a 2-person team, outline your approach for the first 6 months. Be as specific as possible.**

Save this as `prompts/strategy.md`.

**Note:** Please write this essay yourself without AI assistance to demonstrate your own thinking and approach.

---

## What to Submit

- **Your Maestro test files** in `maestro/flows/`
- **Documentation of your findings and approach** in `README.md`
- **Strategy essay** in `prompts/strategy.md`
- **Any additional notes** about your testing approach


## Getting Started

1. **Set up the development environment**:
```bash
# Quick setup
./setup.sh

# Start the development server (in a separate terminal)
npx expo start --dev-client
```

2. **Run the example test** to verify your setup:
```bash
maestro test maestro/flows/example_test.yaml
```

3. **Explore the app** manually to understand the flows

4. **Start writing tests** for the Bitcoin send and transaction history flows

5. **Document your findings and approach** regarding testing strategy, trade-offs, and any issues discovered

6. **Write your strategy essay**

Good luck and have fun! 🚀
