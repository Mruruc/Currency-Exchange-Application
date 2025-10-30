import {LinearGradient} from "expo-linear-gradient";
import {Image, Pressable, StyleSheet, Text, View} from "react-native";
import {useAuth} from "@/context/AuthContext";

export default function WelcomeScreen() {
    const {signIn} = useAuth();

    const handleSignUp = () => {
        signIn();
    };

    return (
        <LinearGradient
            colors={["#4f46e5", "#6366f1"]}
            style={styles.container}
        >
            <View style={styles.content}>
                <Image
                    source={require("@/assets/images/icon.png")}
                    style={styles.logo}
                    resizeMode="contain"
                />

                <Text style={styles.title}>Welcome to Currency Exchange</Text>
                <Text style={styles.subtitle}>
                    Manage all your multi-currency accounts in one secure place.
                </Text>

                <View style={styles.buttons}>
                    <Pressable style={[styles.button, styles.loginButton]} onPress={() => signIn()}>
                        <Text style={styles.buttonText}>Login</Text>
                    </Pressable>

                    <Pressable style={[styles.button, styles.signupButton]} onPress={handleSignUp}>
                        <Text style={[styles.buttonText, styles.signupText]}>Sign Up</Text>
                    </Pressable>
                </View>
            </View>

            <Text style={styles.footerText}>
                © {new Date().getFullYear()} Currency Exchange. All rights reserved.
            </Text>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 24,
        backgroundColor: "#4f46e5",
    },
    content: {
        alignItems: "center",
    },
    logo: {
        width: 100,
        height: 100,
        marginBottom: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "white",
        textAlign: "center",
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: "rgba(255,255,255,0.8)",
        textAlign: "center",
        marginBottom: 32,
        lineHeight: 20,
    },
    buttons: {
        width: "100%",
        gap: 16,
    },
    button: {
        borderRadius: 24,
        paddingVertical: 14,
        alignItems: "center",
    },
    loginButton: {
        backgroundColor: "white",
    },
    signupButton: {
        borderColor: "white",
        borderWidth: 1.5,
        backgroundColor: "transparent",
    },
    buttonText: {
        fontSize: 16,
        fontWeight: "600",
    },
    signupText: {
        color: "white",
    },
    footerText: {
        textAlign: "center",
        color: "rgba(255,255,255,0.6)",
        fontSize: 12,
        marginTop: 40,
    },
});
