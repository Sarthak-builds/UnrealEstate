import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { PropertyHeaderProps } from "@/types";

export function PropertyHeader({ title, onBack, isSaved, onToggleSave }: PropertyHeaderProps) {
  return (
    <SafeAreaView className="bg-white border-b border-gray-100" edges={["top"]}>
      <View className="flex-row justify-between items-center px-5 py-3.5">
        <TouchableOpacity
          onPress={onBack}
          className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center"
        >
          <Ionicons name="arrow-back" size={20} color="#1f2937" />
        </TouchableOpacity>

        <Text className="text-gray-900 font-bold text-base" numberOfLines={1} style={{ maxWidth: "60%" }}>
          {title}
        </Text>

        <TouchableOpacity
          onPress={onToggleSave}
          className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center"
        >
          <Ionicons
            name={isSaved ? "heart" : "heart-outline"}
            size={20}
            color={isSaved ? "#ef4444" : "#4b5563"}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
