# Lumen Transit

Lumen Transit is a commuter intelligence app for Colombo bus users. It helps riders judge confidence, compare waiting versus switching, monitor route conditions, and plan departures with less uncertainty.

## Stack

- Expo + React Native + TypeScript
- Expo Router
- NativeWind
- React Native Reanimated
- Local transit simulation layer with deterministic presets

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the Expo development server:

```bash
npx expo start
```

3. Open the app in Expo Go on a device.

- Use `npx expo start --tunnel` if local discovery is unreliable.
- `npm test -- --runInBand` runs the current unit and flow tests.

## App sections

- `Home`
  - dashboard
  - route overview
  - decision flow
  - live tracking
  - alternatives
  - outcome
- `Trips`
  - saved routes
  - trip history
  - commute insights
  - trip planner
- `Alerts`
  - alert center
  - alert detail
  - alert preferences
- `Profile`
  - profile overview
  - travel preferences
  - settings
- `Onboarding`
  - welcome
  - commuter profile
  - preferred routes
  - travel style

## Project structure

```text
app/
  (tabs)/
    home/
    trips/
    alerts/
    profile/
  onboarding.tsx
src/components/ui/
src/features/transit/
src/features/trips/
src/features/alerts/
src/features/profile/
src/features/onboarding/
src/design/
src/types/
src/utils/
__tests__/
```

## Implementation notes

- The navigation is organized around Expo Router tabs with nested stacks in each section.
- The transit engine powers the core decision flow plus saved routes, alerts, trip history, planner suggestions, and weekly insights from the same route/scenario inputs.
- User preferences such as commuter profile, decision style, max wait, alert routes, and fallback ride are stored locally in context.

## Future API integration

- Replace scenario presets with live route predictions, ride ETA quotes, and disruption feeds while keeping the existing engine interfaces as the app-facing contract.
- Move user preferences and trip history from local context into a backend or device persistence layer.
- Swap alert generation with real corridor incident, weather, and confidence signals without changing the surrounding screen structure.
