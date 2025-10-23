# QA Strategy Essay

## Prompt

Fold's goal is to reach continuous deployment with daily mobile releases. As the hands-on QA lead for a 2-person team, outline how you'd approach the next 6 months to set the testing strategy, lean into automation, and balance speed with quality.

## Guidelines

- **Length**: 1-2 pages maximum
- **Focus**: Practical, actionable strategies for a small team

Write your strategy below:

---
## My Strategy

Greetings, as I mentioned over the call with Tiffany. I worked in an environment that tried to achieve the same goals. As Tiffany mentioned, you have BE weekly release and FE biweekly release and this would be my approach.

### Backend Release Strategy

For BE release, nothing should stop BE to do daily release after the feature is tested. **Feature flags** can be used to disable the feature on prod that would not affect end users. When FE is ready for the same feature it can be delivered to prod and the BE feature flag can be removed allowing the BE feature to be available. 

### Backend Automation Approach

Also I would add some BE automation. As I mentioned to Tiffany, at my previous company we used **pytest and Python** for BE automation. I would create a test suite that would validate that service functionality after each deploy on stage and Preprod to be sure nothing is broken. Also I would run BE automation on **hourly basis** to be sure all services are working as expected. 

### Load Testing

When new service or endpoint will be implemented I would do some load testing, have experience with **locust**. 

### Summary

This strategy would allow to do daily BE release. Also we will need to setup some monitoring tools if not implemented already to have notifications if any services in any subprod env or prod is not doing great that we can rollback the changes if needed. 

## Mobile Release Strategy

For Mobile releases, I would create a comprehensive test suite to cover lots of the flows if possible. I would run a test suite of critical flow on each build provided by developer. Also at night time I would run all the test cases against a build from development to be sure that everything is correct. For example if we have a test suite of 1000 test cases, for the feature build I would run 400 critical tests and for the nightly build from development branch I would run all tests.

### App Store Considerations

Something to consider, having daily release may have some roadblocks from Apple since Apple review process takes a lot of time it can take 3-4 days to get the app approval. I need you to have clear expectations on it. Android app approval it's a little easier. We can jump to a weekly release but we need to work as a team to prioritize the feature and work as one team. When we have all the feature tasks prioritized we can start delivering on a weekly basis. It will take a couple of months to get used to it but it will happen. It's easier to release frequently smaller pieces of code.

### Stakeholder Management

Clear expectations should be set for stakeholders and the team, especially when there are partnership obligations if there are any. I would start releasing to users in a scale of 5%, 15%, 50% and 100%. Also we will need some monitoring tools that if something goes wrong we can automatically roll back to the previous build that is more stable. It will be a hard process and it will require spending on the tools.

### Mobile Automation Approach

When it comes to mobile automation I'm not a fan of running automation on simulators, from my own experience it's not the user hardware and I would like to use real devices, it can be accomplished by using 3rd party tools like Browserstack or any other device farm providers. It's going to be a lot of work and we will need help setting up the pipelines at some point with dev ops probably. But it will be an ongoing process.

### Team Structure

Also since there will be only 2 QA, the job can be split between the team members. Also important aspect of achieving daily releases is the team transparency and team visibility. We need to be clear with priorities, work process on the automation side and manual testing side etc.  
