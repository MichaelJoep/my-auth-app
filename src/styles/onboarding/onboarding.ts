import {StyleSheet, Dimensions} from "react-native";
import colors from "../colors";

const {width} = Dimensions.get("window");


export const onboardingStyles = StyleSheet.create({
    card: {
        width: width * 0.85,
        backgroundColor: "#fff",
        borderRadius: 24,
        paddingVertical: 32,
        paddingHorizontal: 24,
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 20,
        elevation: 4
    },
    iconWrapper: {
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: colors.primary + "15",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 24
    },
    title: {
        fontSize: 20,
        color: colors.textDark,
        fontWeight: 700,
        textAlign: "center",
        marginBottom: 10
    },
    description: {
        fontSize: 14,
        color: colors.textMuted,
        textAlign: "center",
        lineHeight: 22
    },
    footer: {
        width: "100%",
        paddingHorizontal: 32,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        
    },
    skip: {
        color: colors.textMuted,
        fontSize: 14
    },
    button: {
        backgroundColor: colors.primary,
        paddingHorizontal: 22,
        paddingVertical: 12,
        borderRadius: 10,
        color: colors.white
    },
    buttonText: {
        color: colors.white,
        fontSize: 14,
        fontWeight: 600
    }
})

