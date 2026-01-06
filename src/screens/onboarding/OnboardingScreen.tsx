import { View, Text, Dimensions, FlatList } from 'react-native';
import React, { useRef, useState } from 'react';
import { OnboardingItem } from '@/src/types';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import colors from '@/src/styles/colors';
import OnboardingCard from '@/src/components/onboarding/OnboardingCard';
import OnboardingFooter from '@/src/components/onboarding/OnboardingFooter';

const {width} = Dimensions.get("window");


const DATA: OnboardingItem[] = [
  {
    id: "1",
    title: "Connect multiple accounts",
    description:
      "Stay connected to any platform you are used to. Starting from Twitter, Instagram, Slack or wherever.",
    icon: "hub",
  },
  {
    id: "2",
    title: "Smart messaging system",
    description:
      "View your messages without leaving the video you currently watched.",
    icon: "chat-bubble-outline",
  },
  {
    id: "3",
    title: "Instant data analysis",
    description:
      "View and analyse all your activities grouped systematically for you to get conclusions.",
    icon: "analytics",
  },
];

export default function OnboardingScreen() {
  const scrollX = useSharedValue(0);
  const [index, setIndex] = useState(0);
  const ref = useRef<FlatList<OnboardingItem>>(null);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollX.value = e.contentOffset.x;
    }
  });

   const handleNext = () => {
    if (index < DATA.length - 1) {
      ref.current?.scrollToIndex({ index: index + 1 });
    } else {
      router.replace("/signup");
    }
  };

  return (
    <LinearGradient
     colors={[colors.bgStart, colors.bgMiddle, colors.bgEnd]}
     style={{flex: 1, justifyContent: "center"}}
    >
      <Animated.FlatList
        ref={ref}
        data={DATA}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onScroll={onScroll}
        scrollEventThrottle={16}
        onMomentumScrollEnd={(e) =>
          setIndex(Math.round(e.nativeEvent.contentOffset.x / width))
        }
        renderItem={({ item, index: itemIndex }) => (
          <View
            style={{
              width,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <OnboardingCard
              item={item}
              index={itemIndex}
              scrollX={scrollX}
            />
          </View>
        )}
      />
      <View style={{ marginBottom: 40 }}>
        <OnboardingFooter
          isLast={index === DATA.length - 1}
          onNext={handleNext}
          onSkip={() => router.replace("/signup")}
        />
      </View>

    </LinearGradient>
  )
}