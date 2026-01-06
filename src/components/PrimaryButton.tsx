import { TouchableOpacity, Text, StyleSheet, View } from "react-native";
import colors from "../styles/colors";
import { MaterialIcons } from "@expo/vector-icons";

export default function PrimaryButton({ title, onPress} : {
    title: string;
    onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
        <View style={styles.content}>
          <Text style={styles.text}>{title}</Text>
          <MaterialIcons 
          name="arrow-forward" size={26} 
          color={colors.white}
          />
        </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    button: {
      backgroundColor: colors.primary,
      paddingVertical: 15,
      paddingHorizontal: 5,
      borderRadius: 12,
      alignItems: "center",
      marginTop: 16
    },
    content: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      justifyContent: "center",
    },
    text: {
      color: colors.white,
      fontWeight: 700,
      fontSize: 20,
    }
})