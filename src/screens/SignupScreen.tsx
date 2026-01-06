import { View, Text, ScrollView } from 'react-native';
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { router } from "expo-router";
import colors from '../styles/colors';
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { authStyles } from '../styles/auth/auth';
import PrimaryButton from "@/src/components/PrimaryButton";
import FormInput from '../components/FormInput';
import { MaterialIcons } from '@expo/vector-icons';



export default function SignupScreen() {
  const { signup } = useAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});


  const validate = () => {
    const newErrors: Record<string, string> = {};

    if(!fullName.trim()) newErrors.fullName = "Full name is required!";
    if(!email.includes("@")) newErrors.email = "Enter a valid email";
    if(password.length < 8) newErrors.password = "Minimum 8 characters required!";
    if(password != confirm) newErrors.confirm = "Password do not match!";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // =========================
  // SIGNUP HANDLER
  // =========================
  const handleSignup = () => {
    // Block navigation if validation fails
    if (!validate()) return;

    signup(fullName, email, password);
    router.replace("/login");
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
    <LinearGradient colors={[colors.bgStart, colors.bgMiddle, colors.bgEnd]} style={{ flex: 1 }}>
      <ScrollView 
      contentContainerStyle={{flexGrow: 1}}
      keyboardShouldPersistTaps="handled"
      >
      <View style={authStyles.container}>
        {/* PLUS LOGO ICON */}
        <MaterialIcons
          name="verified-user"
          size={72}
          color={colors.primary}
          style={{ alignSelf: "center", marginBottom: 10, fontWeight: "bold", marginTop: 40 }}
        />
        <Text style={authStyles.title}>Sign Up For Free.</Text>
        <Text style={authStyles.subtitle}>Join us for less than 1 minute with no cost.</Text>

        <FormInput icon="person-outline" label="Full Name" placeholder="Full Name" value={fullName} onChangeText={(text) => {setFullName(text); clearError(fullName);}} error={errors.fullName}/>
        <FormInput icon="email" label="Email Address" placeholder='Email Address' value={email} onChangeText={(text) => {setEmail(text); clearError(email)}} error={errors.email}/>
        <FormInput icon="lock-outline" label="Password" secureTextEntry placeholder='Enter Password' value={password} onChangeText={(text) =>{setPassword(text); clearError(password)}} error={errors.password}/>
        <FormInput icon="lock-outline" label="Password Confirmation" secureTextEntry placeholder='Enter Confirm Password' value={confirm} onChangeText={(text) => {setConfirm(text); clearError(confirm)}} error={errors.confirm}/>

        <PrimaryButton title="Sign Up" onPress={handleSignup} />
         <Text style={authStyles.footerText}>
          Already have an account?{" "}
          <Text style={authStyles.link} onPress={() => router.push("/login")}>
            Sign In
          </Text>
        </Text>
      </View>
      </ScrollView>
    </LinearGradient>
  )
}