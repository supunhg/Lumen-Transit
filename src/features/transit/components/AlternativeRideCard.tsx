import { Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { AlternativeRide } from "@/types/transit";
import { formatCurrency, formatMinutes } from "@/utils/format";

interface AlternativeRideCardProps {
  ride: AlternativeRide;
  ctaLabel: string;
  onPress: () => void;
}

export function AlternativeRideCard({ ride, ctaLabel, onPress }: AlternativeRideCardProps) {
  return (
    <Card className="gap-4 p-5">
      <View>
        <Text className="text-[20px] font-bold text-ink">{ride.name}</Text>
        <Text className="mt-1 text-[14px] leading-5 text-muted">{ride.description}</Text>
      </View>
      <View className="flex-row gap-3">
        <View className="flex-1 rounded-3xl bg-canvas px-4 py-4">
          <Text className="text-[12px] font-semibold uppercase tracking-[0.8px] text-muted">ETA</Text>
          <Text className="mt-2 text-[24px] font-bold text-ink">
            {formatMinutes(ride.etaMinutes)}
          </Text>
        </View>
        <View className="flex-1 rounded-3xl bg-canvas px-4 py-4">
          <Text className="text-[12px] font-semibold uppercase tracking-[0.8px] text-muted">Cost</Text>
          <Text className="mt-2 text-[24px] font-bold text-ink">{formatCurrency(ride.cost)}</Text>
        </View>
      </View>
      <Button label={ctaLabel} onPress={onPress} variant="secondary" />
    </Card>
  );
}
