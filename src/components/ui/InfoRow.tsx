import { Text, View } from "react-native";

interface InfoRowProps {
  label: string;
  value: string;
}

export function InfoRow({ label, value }: InfoRowProps) {
  return (
    <View className="flex-row items-center justify-between gap-4">
      <Text className="text-[14px] font-semibold text-muted">{label}</Text>
      <Text className="flex-1 text-right text-[15px] font-semibold text-ink">{value}</Text>
    </View>
  );
}
