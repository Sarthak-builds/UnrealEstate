import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BookingFloatingBarProps } from "@/types";
import { formatPrice } from "@/lib/utils";

export function BookingFloatingBar({
  price,
  isSold,
  isAdmin,
  onBookVisit,
  onDeleteProperty,
  onContactAgent,
}: BookingFloatingBarProps) {
  return (
    <SafeAreaView
      edges={["bottom"]}
      className="absolute bottom-0 left-0 right-0 bg-white/95 border-t border-gray-100 shadow-lg"
    >
      <View className="px-5 pt-3 pb-4 flex-row gap-3 items-center justify-between">
        <View className="flex-1 mr-2">
          <Text className="text-gray-400 text-xs font-sans">Price starts at</Text>
          <Text className="text-primary font-bold text-lg" numberOfLines={1}>
            {formatPrice(price)}
          </Text>
        </View>

        <View className="flex-row flex-[2.2] gap-2 justify-end">
          
          {isAdmin ? (
            <TouchableOpacity
              onPress={onDeleteProperty}
              className="bg-red-500 px-4 h-12 rounded-xl items-center justify-center shadow-sm flex-1"
            >
              <Text className="text-white font-bold text-sm">Delete</Text>
            </TouchableOpacity>
          ) : (
            
            <TouchableOpacity
              onPress={onContactAgent}
              className="bg-emerald-500 px-4 h-12 rounded-xl items-center justify-center shadow-sm flex-1"
            >
              <Text className="text-white font-bold text-sm">Contact</Text>
            </TouchableOpacity>
          )}

          
          <TouchableOpacity
            disabled={isSold}
            onPress={onBookVisit}
            className={`px-4 h-12 rounded-xl items-center justify-center shadow-md flex-1.5 ${
              isSold ? "bg-gray-300 opacity-60" : "bg-primary"
            }`}
          >
            <Text className="text-white font-bold text-sm">
              {isSold ? "Sold" : "Book Visit"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
