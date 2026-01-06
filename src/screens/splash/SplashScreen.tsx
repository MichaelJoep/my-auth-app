import SplashCard from "@/src/components/splash/SplashCard";
import SplashPagination from "@/src/components/splash/SplashPagination";
import colors from "@/src/styles/colors";
import { SplashItem } from "@/src/types";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useRef, useState, useEffect } from "react";
import {
  View,
  Dimensions,
  FlatList,
} from "react-native";
import Animated, { useAnimatedScrollHandler, useSharedValue } from "react-native-reanimated";



const {width} = Dimensions.get("window");

const DATA: SplashItem[] = [
  {
    id: "1",
    title: "Your New Best Friend",
    description:
      "We will help you choose your lovely pet. Save a life. Adopt a pet.",
    icon: "pets",
  },
  {
    id: "2",
    title: "Your Best Friend is waiting",
    description: "Let your love change the world!",
    icon: "favorite",
  },
  {
    id: "3",
    title: "Adopt Don’t Shop",
    description:
      "The love of an animal is pure. They give you trust which is a tool.",
    icon: "volunteer-activism",
  },
]

export default function SplashScreen() {
  const scrollX = useSharedValue(0)
  const [index, setIndex] = useState(0);

   // Reference to FlatList for programmatic scrolling
   const flatListRef = useRef<FlatList<SplashItem>>(null);

   // Track scroll position
   const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    }
   });
   


   /**
   * AUTO SLIDE EFFECT
   * Slides every 1200ms
   */

   useEffect(() => {
    const timer = setTimeout(() => {
      if(index < DATA.length - 1) {
        flatListRef.current?.scrollToIndex({
          index: index + 1,
          animated: true,
        });
      } else {
        // Stop sliding & navigate to onboarding
        router.replace("/onboarding")
      }
    }, 3000);

    return () => clearTimeout(timer);
   }, [index]);


   /**
   * Updates index when slide changes
   */

  return (
    <LinearGradient
    colors={[colors.bgStart, colors.bgMiddle, colors.bgEnd]}
      style={{ flex: 1 }}
    >
      <Animated.FlatList
      ref={flatListRef}
      data={DATA}
      horizontal
      pagingEnabled
      decelerationRate="fast"
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id}
      onScroll={onScroll}
      scrollEventThrottle={16}
      onMomentumScrollEnd={(e) =>
        setIndex(Math.round(e.nativeEvent.contentOffset.x / width))
      }
      renderItem={({ item, index: itemIndex}) => (
        <View
            style={{
              width,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <SplashCard 
            item={item}
            index={itemIndex}
            scrollX={scrollX}/>
          </View>
      )}
      />
      <View style={{ alignItems: "center", marginBottom: 40 }}>
        <SplashPagination index={index} />
      </View>

    </LinearGradient>
  );
}

