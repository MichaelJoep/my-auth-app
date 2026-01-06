import { View, Text, Dimensions } from 'react-native';
import React, {useEffect} from 'react';
import { SplashItem } from '@/src/types';
import { MaterialIcons } from '@expo/vector-icons';
import colors from '@/src/styles/colors';
import { splashStyles } from '@/src/styles/splash/splash';
import Animated, {
  interpolate,
  useAnimatedStyle,
  Extrapolate,
  SharedValue,
} from "react-native-reanimated";

const { width } = Dimensions.get("window");


interface Props {
  item: SplashItem;
  index: number;
  scrollX: SharedValue<number>
}


export default function SplashCard({item, index, scrollX }:Props) {
  const center = index * width;
  
  // const inputRange = [
  //   (index - 1) * width,
  //   index * width,
  //   (index + 1) * width,
  // ];

   /** CARD FADE + PARALLAX */
  const cardStyle = useAnimatedStyle(() => ({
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
          [40, 0, 40],
          Extrapolate.CLAMP
        ),
      },
      {
        scale: interpolate(
          scrollX.value,
          [center - width, center, center + width],
          [0.92, 1, 0.92],
          Extrapolate.CLAMP
        ),
      },
    ],
  }));

  /** ICON (APPEARS FIRST) */
  const iconStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      scrollX.value,
      [center - width * 0.3, center, center + width],
      [0, 1, 0],
      Extrapolate.CLAMP
    ),
    transform: [
      {
        translateY: interpolate(
          scrollX.value,
          [center - width * 0.3, center, center + width],
          [20, 0, 20],
          Extrapolate.CLAMP
        ),
      },
    ],
  }));

  /** TITLE (SECOND) */
  const titleStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      scrollX.value,
      [center - width * 0.15, center, center + width],
      [0, 1, 0],
      Extrapolate.CLAMP
    ),
    transform: [
      {
        translateY: interpolate(
          scrollX.value,
          [center - width * 0.15, center, center + width],
          [25, 0, 25],
          Extrapolate.CLAMP
        ),
      },
    ],
  }));

  /** DESCRIPTION (LAST) */
  const descStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      scrollX.value,
      [center - width * 0.05, center, center + width],
      [0, 1, 0],
      Extrapolate.CLAMP
    ),
    transform: [
      {
        translateY: interpolate(
          scrollX.value,
          [center - width * 0.05, center, center + width],
          [30, 0, 30],
          Extrapolate.CLAMP
        ),
      },
    ],
  }));


  return (
    <Animated.View style={[splashStyles.card, cardStyle]}>
      <Animated.View style={[splashStyles.iconWrapper, iconStyle]}>
        <MaterialIcons name={item.icon} size={90} color={colors.primary} />
      </Animated.View>

      <Animated.Text style={[splashStyles.title, titleStyle]}>
        {item.title}
      </Animated.Text>

      <Animated.Text style={[splashStyles.description, descStyle]}>
        {item.description}
      </Animated.Text>
    </Animated.View>
  )
}