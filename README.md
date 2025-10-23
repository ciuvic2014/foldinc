# Denis Gorbaciov - Fold QA Lead Assessment

This repository contains my completed assessment for the Fold QA Lead position.

## What I've Done

I've completed both parts of the assessment:

### Part 1: Hands-on Testing
- **Documentation**: [`prompts/hands-on-testing.md`](prompts/hands-on-testing.md)
- Created 7 comprehensive Maestro test files covering Bitcoin wallet flows
- Fixed bugs in the React Native app and added accessibility IDs
- Implemented test automation with video recording and reporting

### Part 2: QA Strategy Essay  
- **Documentation**: [`prompts/strategy.md`](prompts/strategy.md)
- Strategic approach for achieving daily mobile releases with a 2-person QA team
- Covers backend/mobile release strategies, automation, and stakeholder management

## Recommendation

**Highly recommend cloning this repo and running the tests to see the extra work that was done.**

### Quick Setup
```bash
git clone <this-repo>
cd foldinc
./setup.sh
npx expo start --dev-client
```

### Run Tests with Recording
```bash
./maestro/scripts/run_test_with_recording.sh maestro/flows/send_bitcoin_from_tab.yaml
```

## Key Files
- **Test Files**: `maestro/flows/` (7 test suites)
- **Hands-on Work**: `prompts/hands-on-testing.md`
- **Strategy Essay**: `prompts/strategy.md`
- **Test Reports**: `maestro/reports/`

## App Demo

![Demo 1](screenshots/demo1.gif)
*Bitcoin wallet app demonstration*

![Demo 2](screenshots/demo2.gif)
*Receive Bitcoin modal test flow*

---

*Assessment completed by Denis Gorbaciov - No AI assistance used for the strategy content*