import React, { useState } from "react";
import { View, Text, ScrollView, TextInput, TouchableOpacity, ActivityIndicator, Alert } from "react-native";
import { Image } from 'expo-image';
import { useAuth, useSignUp } from "@clerk/clerk-expo";
import { useRouter, Link } from "expo-router";

export default function SignUp() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const { isSignedIn } = useAuth();
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  const [pendingVerification, setPendingVerification] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{
    fields: {
      emailAddress?: { message: string };
      password?: { message: string };
      general?: { message: string };
    };
  }>({ fields: {} });

  // Handle sign up submission
  const onSignUpPress = async () => {
    if (!isLoaded) return;
    setIsLoading(true);
    setErrors({ fields: {} });

    try {
      await signUp.create({
        firstName,
        lastName,
        emailAddress: email,
        password,
      });

      // Send verification code to email
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      setPendingVerification(true);
    } catch (err: any) {
      console.error(JSON.stringify(err, null, 2));
      const fieldErrors: typeof errors.fields = {};
      if (err.errors) {
        err.errors.forEach((error: any) => {
          if (error.meta && error.meta.paramName) {
            const param = error.meta.paramName;
            if (param === "email_address") {
              fieldErrors.emailAddress = { message: error.longMessage || error.message };
            } else if (param === "password") {
              fieldErrors.password = { message: error.longMessage || error.message };
            } else {
              fieldErrors.general = { message: error.longMessage || error.message };
            }
          } else {
            fieldErrors.general = { message: error.longMessage || error.message };
          }
        });
      } else {
        fieldErrors.general = { message: err.message || "Something went wrong" };
      }
      setErrors({ fields: fieldErrors });

      if (fieldErrors.general) {
        Alert.alert("Error", fieldErrors.general.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Handle verification code submission
  const onVerifyPress = async () => {
    if (!isLoaded) return;
    setIsLoading(true);
    setErrors({ fields: {} });

    try {
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code,
      });

      if (signUpAttempt.status === "complete") {
        await setActive({ session: signUpAttempt.createdSessionId });
        router.replace("/");
      } else {
        console.error(JSON.stringify(signUpAttempt, null, 2));
        Alert.alert("Verification Incomplete", "Please double check your code or try again.");
      }
    } catch (err: any) {
      console.error(JSON.stringify(err, null, 2));
      const errorMessage = err.errors?.[0]?.longMessage || err.message || "Verification failed";
      Alert.alert("Verification Error", errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  if (pendingVerification) {
    return (
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="bg-white" keyboardShouldPersistTaps="handled">
        <View className="flex-1 justify-center px-6 py-12">
          <Image source={require('../../assets/images/logo2.jpg')} className="w-32 h-16 mb-8 self-center" contentFit="contain" />
          <Text className="text-3xl font-bold text-gray-800 mb-2" style={{ textAlign: 'center' }}>Verify Email</Text>
          <Text className="text-gray-500 mb-8" style={{ textAlign: 'center' }}>We have sent a verification code to {email}</Text>

          <View className="space-y-4">
            <TextInput
              className="border border-gray-300 rounded-xl px-4 py-3 text-xl tracking-widest mb-6"
              style={{ textAlign: 'center' }}
              placeholder="Enter 6-digit code"

              autoCapitalize="none"
              keyboardType="number-pad"
              value={code}
              onChangeText={setCode}
            />

            <TouchableOpacity
              disabled={isLoading}
              onPress={onVerifyPress}
              className="w-full bg-blue-600 py-4 rounded-xl items-center mb-4"
            >
              {isLoading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-bold text-base">Verify & Continue</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setPendingVerification(false)}
              className="w-full py-2 items-center"
            >
              <Text className="text-blue-600 font-semibold">Back to Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}
      className="bg-white"
      keyboardShouldPersistTaps="handled">
      <View className="flex-1 justify-center px-6 py-12">
        <Image source={require('../../assets/images/logo2.jpg')}
          className="w-32 h-16 mb-8 self-center" contentFit="contain" />
        <Text className="text-3xl font-bold text-gray-800 mb-2">Create Account</Text>
        <Text className="text-gray-500 mb-8"> Find your Dream Home Today</Text>
        <View className="flex-row gap-3 mb-4">
          <TextInput className="flex-1 border border-gray-300 rounded-xl px-4 py-3"
            placeholder="First name"

            autoCapitalize="words" value={firstName} onChangeText={setFirstName}></TextInput>
          <TextInput className="flex-1 border border-gray-300 rounded-xl px-4 py-3"
            placeholder="Last name"

            autoCapitalize="words"
            value={lastName} onChangeText={setLastName}></TextInput>
        </View>
        <View className="space-y-4">
          <TextInput className="border border-gray-300 rounded-xl px-4 py-3 mb-2"
            placeholder="Email"

            autoCapitalize="none" value={email} onChangeText={setEmail} keyboardType="email-address"></TextInput>
          {errors.fields.emailAddress && (
            <Text className="text-red-500 mb-2">{errors.fields.emailAddress.message}</Text>
          )}
          <TextInput className="border border-gray-300 rounded-xl px-4 py-3 mb-4"
            placeholder="Password"

            autoCapitalize="none"
            secureTextEntry
            value={password} onChangeText={setPassword}></TextInput>
          {errors.fields.password && (
            <Text className="text-red-500 mb-2">{errors.fields.password.message}</Text>
          )}

          <TouchableOpacity
            disabled={isLoading}
            onPress={onSignUpPress}
            className="w-full bg-blue-600 py-4 rounded-xl items-center mb-4"
          >
            {isLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white font-bold text-base">Sign Up</Text>
            )}
          </TouchableOpacity>

          <View className="flex-row justify-center mt-4">
            <Text className="text-gray-500">Already have an account? </Text>
            <Link href="/sign-in"><Text className="text-blue-600 font-semibold">Sign In</Text></Link>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
