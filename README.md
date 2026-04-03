# Lumen Transit

Production-quality Expo Router prototype for Colombo bus commuters. The app is designed around one decision: should the commuter wait for the bus or switch to a faster alternative.

## Stack

- Expo + React Native + TypeScript
- Expo Router
- NativeWind
- React Native Reanimated
- Local deterministic simulation engine

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the Expo dev server:

```bash
npx expo start
```

3. Open the app in Expo Go on a device.

- Use `npx expo start --tunnel` if LAN discovery is unreliable.
- `npm test` runs the unit and flow tests.

## Project structure

```text
app/
src/components/ui/
src/design/
src/features/transit/
src/types/
src/utils/
__tests__/
```

## Demo flow

- Home -> Route Overview -> Decision
- Decision -> Wait for Bus -> Live Tracking -> Outcome
- Decision -> See Alternatives -> Alternatives -> Outcome

## Simulation notes

The mock engine combines route baselines with scenario factors for time of day, traffic, weather, crowding, bus delay, and ride demand. Scenario switching is intentionally subtle through the in-app `Demo` chip so the prototype remains commuter-first during a presentation.
