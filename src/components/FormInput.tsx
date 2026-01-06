import { View, TextInput, StyleSheet, Text, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import colors from "../styles/colors";
import React, {useState} from 'react';


interface Props {
  label: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  error?: string;
}

export default function FormInput({
    label,
    icon,
    value,
    onChangeText,
    placeholder,
    secureTextEntry,
    error
}: Props) {
    const [hidden, setHidden] = useState(!!secureTextEntry);
    
  return (
    <View style={styles.container}>
      <Text style={styles.lableText}>{label}</Text>
      <View style={[styles.inputContainer,
        error && {borderColor: colors.error}
      ]}>
        <MaterialIcons name={icon} size={20} color={colors.textMuted}/>
      <TextInput
        placeholder={placeholder}
        style={styles.input}
        secureTextEntry={hidden}
        value={value}
        onChangeText={onChangeText}
      />
      {secureTextEntry && (
        <TouchableOpacity onPress={() => setHidden(!hidden)}>
          <MaterialIcons 
            name={hidden ? "visibility-off" : "visibility"}
            size={20}
            color={colors.textMuted}
          />
        </TouchableOpacity>
      )}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 15,
    paddingHorizontal: 5,
  },
  inputContainer: {
    flexDirection: "row",
    backgroundColor: "transparent",
    alignItems: "center",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: colors.textMuted,
    borderStyle: "solid"
  },
  lableText: {
    marginBottom: 6,
    fontWeight: 700,
    color: colors.textDark
  },
  error: {
    color: colors.error,
    fontSize: 12,
    marginTop: 4
  },
  input: {
    flex: 1,
    marginLeft: 10,
  }
})