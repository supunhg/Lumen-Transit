import { Text, View } from "react-native";

import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { RouteSnapshot } from "@/types/transit";
import { formatMinutes } from "@/utils/format";

interface RouteHeroCardProps {
  snapshot: RouteSnapshot;
}

export function RouteHeroCard({ snapshot }: RouteHeroCardProps) {
  return (
    <Card className="gap-5 bg-primary">
      <View className="flex-row items-start justify-between gap-4">
        <View>
          <Text className="text-[14px] font-semibold text-white/75">Next Bus</Text>
          <Text className="mt-2 text-[36px] font-bold text-white">
            {formatMinutes(snapshot.nextBusEta)}
          </Text>
        </View>
        <Chip
          label={`Confidence: ${snapshot.confidence}`}
          tone="success"
          className="border-white/20 bg-white/15"
        />
      </View>
      <View className="rounded-3xl bg-white/10 p-4">
        <Text className="text-[15px] font-semibold text-white/90">{snapshot.overviewMessage}</Text>
      </View>
    </Card>
  );
}
