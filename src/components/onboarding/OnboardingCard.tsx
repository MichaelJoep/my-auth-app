import React from 'react';
import { Text, View, Dimensions } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import Animated, {
  interpolate,
  Extrapolate,
  useAnimatedStyle,
  SharedValue,
} from "react-native-reanimated";
import colors from '@/src/styles/colors';
import { OnboardingItem } from '@/src/types';
import { onboardingStyles } from '@/src/styles/onboarding/onboarding';

const { width } = Dimensions.get("window");

interface Props {
  item: OnboardingItem;
  index: number;
  scrollX: SharedValue<number>;
}

export default function OnboardingCard({item, index, scrollX}: Props) {
    const center = index * width;

    const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      scrollX.value,
      [center - width * 0.6, center, center + width * 0.6],
      [0, 1, 0],
      Extrapolate.CLAMP
    ),
    transform: [
      {
        translateY: interpolate(
          scrollX.value,
          [center - width, center, center + width],
          [30, 0, 30],
          Extrapolate.CLAMP
        ),
      },
      {
        scale: interpolate(
          scrollX.value,
          [center - width, center, center + width],
          [0.95, 1, 0.95],
          Extrapolate.CLAMP
        ),
      },
    ],
  }));

  return (
    <Animated.View style={[onboardingStyles.card, animatedStyle]}>
      <View style={onboardingStyles.iconWrapper}>
        <MaterialIcons
          name={item.icon}
          size={64}
          color={colors.primary}
        />
      </View>

      <Text style={onboardingStyles.title}>{item.title}</Text>
      <Text style={onboardingStyles.description}>{item.description}</Text>
    </Animated.View>
  )
}