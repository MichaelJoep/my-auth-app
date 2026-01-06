import { MaterialIcons } from "@expo/vector-icons";

export interface SplashItem {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentProps<typeof MaterialIcons>["name"];
}

export interface OnboardingItem {
  id: string;
  title: string;
  description: string;
  icon: keyof typeof import("@expo/vector-icons").MaterialIcons.glyphMap;
}


