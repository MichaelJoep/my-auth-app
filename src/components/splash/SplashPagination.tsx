import { View, Text } from 'react-native'
import React from 'react';
import colors from '@/src/styles/colors';

interface Props {
    index: number;
}

export default function SplashPagination({index}: Props) {
  return (
    <View style={{flexDirection: "row"}}>
      {
        [0, 1, 2].map((i) => (
            <View 
                key={i}
                style={{
                    width: index === i ? 18: 8,
                    height: 8,
                    borderRadius: 4,
                    marginHorizontal: 4,
                    backgroundColor: 
                        index === i ? colors.primary : "#bbb"
                }}
            />
        ))
      }
    </View>
  )
}