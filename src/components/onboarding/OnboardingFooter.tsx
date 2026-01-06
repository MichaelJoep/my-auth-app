import { View, Text, TouchableOpacity } from "react-native";
import React from 'react';
import { onboardingStyles } from "@/src/styles/onboarding/onboarding";

interface Props {
  isLast: boolean;
  onNext: () => void;
  onSkip: () => void;
}

export default function OnboardingFooter({
  isLast,
  onNext,
  onSkip,
}: Props) {
  return (
    <View style={onboardingStyles.footer}>
      {!isLast ? (
        <TouchableOpacity onPress={onSkip}>
            <Text style={onboardingStyles.skip}>Skip</Text>
        </TouchableOpacity>
      ) : (
        <View />
      )}

      <TouchableOpacity style={onboardingStyles.button} onPress={onNext}>
        <Text style={onboardingStyles.buttonText}>
            {isLast ? "Get Started" : " Next"}
        </Text>
      </TouchableOpacity>
    </View>
  )
}