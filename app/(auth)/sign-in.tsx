import React, { useState } from "react";
import { View, Text, ScrollView, TextInput, TouchableOpacity, ActivityIndicator, Alert } from "react-native";
import { Image } from 'expo-image';
import { useSignIn, useAuth } from "@clerk/clerk-expo";
import { useRouter, Link } from "expo-router";

export default function SignIn() {
    const { isLoaded, signIn, setActive } = useSignIn();
    const { isSignedIn } = useAuth();
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const onSignInPress = async () => {
        if (!isLoaded) return;
        setIsLoading(true);

        try {
            const signInAttempt = await signIn.create({
                identifier: email,
                password,
            });

            if (signInAttempt.status === "complete") {
                await setActive({ session: signInAttempt.createdSessionId });
                router.replace("/");
            } else {
                console.error(JSON.stringify(signInAttempt, null, 2));
                Alert.alert("Sign In Incomplete", "Please complete all verification steps.");
            }
        } catch (err: any) {
            console.error(JSON.stringify(err, null, 2));
            const errorMessage = err.errors?.[0]?.longMessage || err.message || "Failed to sign in";
            Alert.alert("Sign In Error", errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="bg-white" keyboardShouldPersistTaps="handled">
            <View className="flex-1 justify-center px-6 py-12">
                <Image source={require('../../assets/images/logo2.jpg')} className="w-32 h-16 mb-8 self-center" contentFit="contain" />
                <Text className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</Text>
                <Text className="text-gray-500 mb-8">Sign in to find your Dream Home</Text>

                <View className="space-y-4">
                    <TextInput
                        className="border border-gray-300 rounded-xl px-4 py-3 mb-4"
                        placeholder="Email"

                        autoCapitalize="none"
                        keyboardType="email-address"
                        value={email}
                        onChangeText={setEmail}
                    />

                    <TextInput
                        className="border border-gray-300 rounded-xl px-4 py-3 mb-6"
                        placeholder="Password"

                        autoCapitalize="none"
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                    />

                    <TouchableOpacity
                        disabled={isLoading}
                        onPress={onSignInPress}
                        className="w-full bg-blue-600 py-4 rounded-xl items-center mb-4"
                    >
                        {isLoading ? (
                            <ActivityIndicator color="white" />
                        ) : (
                            <Text className="text-white font-bold text-base">Sign In</Text>
                        )}
                    </TouchableOpacity>

                    <View className="flex-row justify-center mt-4">
                        <Text className="text-gray-500">Don&apos;t have an account? </Text>
                        <Link href="/sign-up"><Text className="text-blue-600 font-semibold">Sign Up</Text></Link>
                    </View>
                </View>
            </View>
        </ScrollView>
    );
}
