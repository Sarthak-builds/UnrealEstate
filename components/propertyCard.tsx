import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { PropertyCardProps } from "@/types";
import { formatPrice } from "@/lib/utils";

export function PropertyCard({ item, onPress }: PropertyCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="flex-row bg-white rounded-2xl p-3 mx-5 mb-3 border border-gray-100 shadow-sm items-center"
    >
      <Image
        source={{ uri: item.images?.[0] || "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800" }}
        style={{ width: 90, height: 90, borderRadius: 16 }}
      />
      <View className="flex-1 ml-4 justify-between h-20">
        <View>
          <Text className="text-gray-900 font-bold text-sm mb-0.5" numberOfLines={1}>
            {item.title}
          </Text>
          <View className="flex-row items-center mb-1">
            <Ionicons name="location-outline" size={12} color="#6b7280" className="mr-1" />
            <Text className="text-gray-400 text-xs" numberOfLines={1}>
              {item.address}, {item.city}
            </Text>
          </View>
        </View>
        
        <View className="flex-row items-center justify-between">
          <Text className="text-primary font-bold text-sm">
            {formatPrice(item.price)}
          </Text>
          <View className="flex-row gap-2">
            <View className="flex-row items-center bg-gray-100 px-1.5 py-0.5 rounded">
              <Ionicons name="bed-outline" size={10} color="#4b5563" className="mr-0.5" />
              <Text className="text-gray-600 text-[9px] font-medium">{item.bedrooms}</Text>
            </View>
            <View className="flex-row items-center bg-gray-100 px-1.5 py-0.5 rounded">
              <Ionicons name="water-outline" size={10} color="#4b5563" className="mr-0.5" />
              <Text className="text-gray-600 text-[9px] font-medium">{item.bathrooms}</Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
