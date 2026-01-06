import { View, Text } from 'react-native'
import React from 'react'
import { LinearGradient } from 'expo-linear-gradient'
import colors from '../styles/colors'
import { authStyles } from '../styles/auth/auth'
import { TouchableOpacity } from 'react-native'
import { MaterialIcons } from '@expo/vector-icons'
import PrimaryButton from '../components/PrimaryButton'
import { router } from 'expo-router'

export default function ForgotPasswordScreen() {
  return (
    <LinearGradient colors={[colors.bgStart, colors.bgMiddle, colors.bgEnd]} style={{ flex: 1 }}>
      <View style={authStyles.container}>
        <Text style={authStyles.title}>Forgot Password</Text>
        <Text style={authStyles.subtitle}>Select contact details</Text>

        <TouchableOpacity style={{ padding: 14, backgroundColor: "#EEE", borderRadius: 10, marginBottom: 12, flexDirection:"row", justifyContent: "space-between", alignItems: "center" }} onPress={()=> alert("Send via Email")}>
          <Text style={{fontSize: 18, color: "#555"}}>Send via Email</Text>
          <MaterialIcons name="email" size={50} color={colors.muted}/>
        </TouchableOpacity>

        <TouchableOpacity style={{ padding: 14, backgroundColor: "#EEE", borderRadius: 10, marginBottom: 12, flexDirection:"row", justifyContent: "space-between", alignItems: "center" }} onPress={()=> alert("Send via Google Auth") }>
          <Text style={{fontSize: 18, color: "#555"}}>Send via Google Auth</Text>
          <MaterialIcons name="security" size={50} color={colors.textMuted}/>
        </TouchableOpacity>

        <TouchableOpacity style={{ padding: 14, backgroundColor: "#EEE", borderRadius: 10, flexDirection:"row", justifyContent: "space-between", alignItems: "center" }} onPress={()=> alert("Send via 2FA")}>
          <Text style={{fontSize: 18, color: "#555"}}>Send via 2FA</Text>
          <MaterialIcons name="lock" size={50} color={colors.muted}/>
        </TouchableOpacity>

        <PrimaryButton title="Reset Password" onPress={() => router.push("/verify-otp")} />
      </View>
    </LinearGradient>

  )
}