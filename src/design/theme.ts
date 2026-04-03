import { colors } from "@/design/tokens";
import { Tone } from "@/types/transit";

export function toneClasses(tone: Tone) {
  if (tone === "success") {
    return {
      text: "text-success",
      softBg: "bg-green-50",
      border: "border-green-100"
    };
  }

  if (tone === "warning") {
    return {
      text: "text-warning",
      softBg: "bg-amber-50",
      border: "border-amber-100"
    };
  }

  if (tone === "danger") {
    return {
      text: "text-danger",
      softBg: "bg-red-50",
      border: "border-red-100"
    };
  }

  return {
    text: "text-primary",
    softBg: "bg-primarySoft",
    border: "border-highlight"
  };
}

export function toneColor(tone: Tone) {
  if (tone === "success") {
    return colors.success;
  }

  if (tone === "warning") {
    return colors.warning;
  }

  if (tone === "danger") {
    return colors.danger;
  }

  return colors.primary;
}
