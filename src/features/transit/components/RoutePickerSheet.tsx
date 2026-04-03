import { Modal, Pressable, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { routeDefinitions } from "@/features/transit/data/routes";
import { RouteDefinition } from "@/types/transit";

interface RoutePickerSheetProps {
  open: boolean;
  selectedRouteId: string;
  onClose: () => void;
  onSelectRoute: (route: RouteDefinition) => void;
}

export function RoutePickerSheet({
  open,
  selectedRouteId,
  onClose,
  onSelectRoute
}: RoutePickerSheetProps) {
  return (
    <Modal animationType="slide" transparent visible={open} onRequestClose={onClose}>
      <Pressable className="flex-1 bg-ink/30" onPress={onClose}>
        <View className="flex-1 justify-end px-4 pb-6">
          <Pressable>
            <Card className="gap-4 p-6">
              <View className="flex-row items-center justify-between">
                <Text className="text-[22px] font-bold text-ink">Choose a route</Text>
                <Chip label="Quick pick" tone="primary" />
              </View>
              {routeDefinitions.map((route) => {
                const active = route.id === selectedRouteId;

                return (
                  <Pressable
                    key={route.id}
                    accessibilityRole="button"
                    className={`rounded-3xl border px-4 py-4 ${active ? "border-primary bg-primarySoft" : "border-border bg-canvas/70"}`}
                    onPress={() => {
                      onSelectRoute(route);
                      onClose();
                    }}
                  >
                    <View className="flex-row items-center justify-between">
                      <View>
                        <Text className="text-[18px] font-bold text-ink">{route.label}</Text>
                        <Text className="mt-1 text-[14px] text-muted">
                          Base fare Rs. {route.baseFare} • typical short-city commute
                        </Text>
                      </View>
                      <MaterialCommunityIcons
                        color={active ? "#1746A2" : "#5D6B82"}
                        name={active ? "check-circle" : "map-marker-path"}
                        size={24}
                      />
                    </View>
                  </Pressable>
                );
              })}
            </Card>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
}
