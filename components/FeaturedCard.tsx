import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { FeaturedCardProps } from "@/types";
import { formatPrice } from "@/lib/utils";

export function FeaturedCard({ item, onPress, onToggleSave, isSaved }: FeaturedCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white rounded-3xl p-3 mr-4 shadow-md w-72 border border-gray-100"
    >
      
      <View className="relative w-full h-40 rounded-2xl overflow-hidden mb-3">
        <Image
          source={{ uri: item.images?.[0] || "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800" }}
          style={{ width: "100%", height: "100%" }}
        />
        
        <View className="absolute top-3 left-3 bg-white/90 px-2.5 py-1 rounded-full flex-row items-center">
          <Ionicons name="star" size={12} color="#f59e0b" className="mr-1" />
          <Text className="text-gray-800 text-xs font-bold">4.8</Text>
        </View>
        
        <TouchableOpacity
          onPress={(e) => {
            e.stopPropagation();
            onToggleSave();
          }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 items-center justify-center shadow-sm"
        >
          <Ionicons
            name={isSaved ? "heart" : "heart-outline"}
            size={16}
            color={isSaved ? "#ef4444" : "#4b5563"}
          />
        </TouchableOpacity>
      </View>

      
      <View className="px-1">
        <Text className="text-gray-950 font-bold text-base mb-1" numberOfLines={1}>
          {item.title}
        </Text>
        
        <View className="flex-row items-center mb-2">
          <Ionicons name="location-outline" size={14} color="#6b7280" className="mr-1" />
          <Text className="text-gray-500 text-xs font-sans" numberOfLines={1}>
            {item.address}, {item.city}
          </Text>
        </View>

        <View className="flex-row items-center justify-between mt-2 pt-2 border-t border-gray-50">
          <Text className="text-primary font-bold text-base">
            {formatPrice(item.price)}
          </Text>
          <View className="flex-row items-center bg-blue-50 px-2 py-1 rounded-md">
            <Text className="text-primary text-[10px] font-bold uppercase tracking-wider">
              {item.type}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
