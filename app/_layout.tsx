import { Stack } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import {StatusBar} from "react-native"
import { AuthProvider } from "@/src/context/AuthContext";


export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
      <Stack screenOptions={{headerShown: false}}/>
      <StatusBar barStyle="dark-content"/>
      </AuthProvider>
    </SafeAreaProvider>
  )
}
