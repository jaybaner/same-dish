# From here to the App Store

## What only the account owner can do
1. Join the Apple Developer Program at developer.apple.com/programs ($99 a year).
2. Create a free account at expo.dev. It builds the app on a Mac in the cloud, so Windows is fine.

## Build and send it to Apple
Run these in the project folder and sign in when asked:
```bash
npm install
npx eas-cli@latest init
npx eas-cli@latest build --platform ios --profile production
npx eas-cli@latest submit --platform ios
```
Then in App Store Connect: paste the fields from `listing.md`, add the screenshots, and send the build to TestFlight first.

## Before pressing submit
- [ ] Try it on a real iPhone, including "Share it"
- [ ] Ask 10 to 20 people to use it before a real meal, through TestFlight
- [ ] Ask a dietitian to read the dishes and changes
- [ ] Fix what they find

## Earning good reviews
- The app asks for a rating once, after someone saves a third usual. Apple decides whether to show it.
- Answer every review and every GitHub issue. Ship the most requested dish each week.
- Never buy, trade or write reviews, and never offer anything for one. Apple can remove a developer for it.
