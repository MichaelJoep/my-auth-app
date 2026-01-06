import {StyleSheet} from "react-native";
import colors from "../colors";


export const authStyles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        justifyContent: "center"
    },
    title: {
        fontWeight: 700,
        fontSize: 26,
        color: colors.textDark,
        marginBottom: 10,
        textAlign: "center"
    },
    subtitle: {
        fontSize: 14,
        color: colors.textMuted,
        textAlign: "center",
        marginBottom: 24
    },
    footerText: {
        marginTop: 16,
        textAlign: "center"
    },
    link: {
    color: colors.primary,
    fontWeight: "600",
    },
    error: {
        color: colors.error,
        marginTop: 6,
    },
    
})