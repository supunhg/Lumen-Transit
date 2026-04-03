import { useEffect, useState } from "react";
import { act, fireEvent, render } from "@testing-library/react-native";

import { TransitProvider, useTransitContext } from "@/features/transit/context/TransitProvider";
import { AlternativesScreen } from "@/features/transit/screens/AlternativesScreen";
import { DecisionScreen } from "@/features/transit/screens/DecisionScreen";
import { HomeScreen } from "@/features/transit/screens/HomeScreen";
import { LiveTrackingScreen } from "@/features/transit/screens/LiveTrackingScreen";
import { OutcomeScreen } from "@/features/transit/screens/OutcomeScreen";
import { RouteOverviewScreen } from "@/features/transit/screens/RouteOverviewScreen";
import { RideProvider } from "@/types/transit";

type FlowStep = "home" | "overview" | "decision" | "tracking" | "alternatives" | "outcome";

function FlowHarness({ scenarioId = "midday-normal" }: { scenarioId?: string }) {
  return (
    <TransitProvider>
      <FlowHarnessInner scenarioId={scenarioId} />
    </TransitProvider>
  );
}

function FlowHarnessInner({ scenarioId }: { scenarioId: string }) {
  const [step, setStep] = useState<FlowStep>("home");
  const { setScenario, setJourneyMode, selectAlternative } = useTransitContext();

  useEffect(() => {
    setScenario(scenarioId);
  }, [scenarioId]);

  if (step === "home") {
    return <HomeScreen onCheckRoute={() => setStep("overview")} />;
  }

  if (step === "overview") {
    return <RouteOverviewScreen onViewDecision={() => setStep("decision")} />;
  }

  if (step === "decision") {
    return (
      <DecisionScreen
        onSeeAlternatives={() => setStep("alternatives")}
        onWait={() => {
          selectAlternative(null);
          setJourneyMode("wait");
          setStep("tracking");
        }}
      />
    );
  }

  if (step === "tracking") {
    return <LiveTrackingScreen onConfirm={() => setStep("outcome")} />;
  }

  if (step === "alternatives") {
    return (
      <AlternativesScreen
        onChooseRide={(provider: RideProvider) => {
          selectAlternative(provider);
          setJourneyMode("ride");
          setStep("outcome");
        }}
      />
    );
  }

  return <OutcomeScreen onRestart={() => setStep("home")} />;
}

describe("app flow", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("supports the wait-for-bus journey", () => {
    const testRenderer = render(<FlowHarness />);

    fireEvent.press(testRenderer.getByText("Check Route"));
    act(() => {
      jest.advanceTimersByTime(700);
    });

    expect(testRenderer.getByText("View Decision")).toBeTruthy();

    fireEvent.press(testRenderer.getByText("View Decision"));
    act(() => {
      jest.advanceTimersByTime(700);
    });

    expect(testRenderer.getByText("Recommended: WAIT")).toBeTruthy();

    fireEvent.press(testRenderer.getAllByText("Wait for Bus")[1]);
    expect(testRenderer.getByText("Bus 138 is approaching")).toBeTruthy();

    fireEvent.press(testRenderer.getByText("Keep Waiting"));
    expect(testRenderer.getByText("Bus arriving soon")).toBeTruthy();
    expect(testRenderer.getByText("Trip update")).toBeTruthy();
  });

  it("supports the ride-alternative journey", () => {
    const testRenderer = render(<FlowHarness scenarioId="recommended-switch" />);

    fireEvent.press(testRenderer.getByText("Check Route"));
    act(() => {
      jest.advanceTimersByTime(700);
    });

    fireEvent.press(testRenderer.getByText("View Decision"));
    act(() => {
      jest.advanceTimersByTime(700);
    });

    expect(testRenderer.getByText("Recommended: SWITCH")).toBeTruthy();

    fireEvent.press(testRenderer.getByText("See Alternatives"));
    expect(testRenderer.getByText("Faster options available")).toBeTruthy();

    fireEvent.press(testRenderer.getByText("Choose PickMe"));
    expect(testRenderer.getByText("Driver on the way")).toBeTruthy();
  });
});
