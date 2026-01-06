import { View, Text } from 'react-native';
import React, { useState } from 'react'
import { LinearGradient } from 'expo-linear-gradient';
import colors from '../styles/colors';
import { authStyles } from '../styles/auth/auth';
import { MaterialIcons } from '@expo/vector-icons';
import FormInput from '../components/FormInput';
import { useAuth } from '../context/AuthContext';
import { router } from 'expo-router';
import PrimaryButton from '../components/PrimaryButton';

export default function LoginScreen() {
   const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});

   const validate = () => {
    const newErrors: Record<string, string> = {};

    if(!email.includes("@")) newErrors.email = "Enter a valid email";
    if(password.length < 8) newErrors.password = "Minimum 8 characters required!";
    

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }


   // =========================
    // SIGNUP HANDLER
    // =========================
    const handleLogin = () => {
      // Block navigation if validation fails
      if (!validate()) return;
  
      login(email, password);
      router.replace("/");
    };
  
    // =========================
    // FIELD CHANGE HELPERS
    // Clears error when user fixes input
    // =========================
  
    const clearError = (field: string) => {
      setErrors((prev) => {
        if(!prev[field]) return prev;
        const updated = {...prev};
        delete updated[field];
        return updated;
      });
    }
    

  return (
    <LinearGradient colors={[colors.bgStart, colors.bgMiddle, colors.bgEnd]} style={{flex: 1}}>
      <View style={authStyles.container}>
        {/* ICON */}
        <MaterialIcons
          name="verified-user"
          size={72}
          color={colors.primary}
          style={{ alignSelf: "center", marginBottom: 10, fontWeight: "bold", marginTop: 40 }}
        />
        <Text style={authStyles.title}>Let's Sign In</Text>
        <Text style={authStyles.subtitle}>Experience AI Health Assistant for everyone.</Text>

        <FormInput icon="email" label="Email Address" placeholder='Email Address' value={email} onChangeText={(text) => {setEmail(text); clearError("email")}} error={errors.email}/>
        <FormInput icon="lock-outline" label="Password" secureTextEntry placeholder='Enter Password' value={password} onChangeText={(text) =>{setPassword(text); clearError("password")}} error={errors.password}/>
      
        <PrimaryButton title="Sign Up" onPress={handleLogin} />

        {/* Social Login */}
        <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 20 }}>
          <MaterialIcons name="facebook" size={26} style={{ marginHorizontal: 16 }} />
          {/* <MaterialIcons name="google" size={26} /> */}
        </View>

        <Text style={authStyles.footerText}>
          Don't have an account?{" "}
          <Text style={authStyles.link} onPress={()=> router.push("/signup")}>
            Sign Up
          </Text>
        </Text>

        <Text style={[authStyles.footerText, authStyles.link]} onPress={()=> router.push("/forgot-password")}>
          Forgot Password
        </Text>
        
      </View>
    </LinearGradient>
  )
}