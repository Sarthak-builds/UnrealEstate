import React from "react";
import { View, Text, TouchableOpacity, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import MapView, { Marker } from "react-native-maps";
import { PropertyMapProps } from "@/types";

export function PropertyMap({
  latitude,
  longitude,
  title,
  address,
  city,
  onOpenInMaps,
}: PropertyMapProps) {
  const lat = latitude ?? 0;
  const lng = longitude ?? 0;

  return (
    <View className="my-4">
      <Text className="text-gray-900 font-bold text-base mb-3.5">Location Map</Text>
      
      
      <View className="w-full h-52 rounded-3xl overflow-hidden border border-gray-100 shadow-sm mb-3">
        {Platform.OS !== "web" ? (
          <MapView
            style={{ width: "100%", height: "100%" }}
            initialRegion={{
              latitude: lat,
              longitude: lng,
              latitudeDelta: 0.005,
              longitudeDelta: 0.005,
            }}
            scrollEnabled={false}
            zoomEnabled={false}
          >
            <Marker
              coordinate={{
                latitude: lat,
                longitude: lng,
              }}
              title={title}
              description={`${address}, ${city}`}
            />
          </MapView>
        ) : (
          <View className="w-full h-full bg-blue-50/30 items-center justify-center flex-col">
            <Ionicons name="map-outline" size={36} color="#0e4d92" />
            <Text className="text-gray-500 text-xs font-sans mt-2">
              Interactive Map is only available on iOS/Android devices
            </Text>
          </View>
        )}
      </View>

      
      <View className="flex-row gap-3">
        <TouchableOpacity
          onPress={onOpenInMaps}
          className="flex-1 bg-primary py-3.5 rounded-2xl items-center justify-center flex-row shadow-sm"
        >
          <Ionicons name="map-outline" size={18} color="white" className="mr-2" />
          <Text className="text-white font-bold text-sm">Open in Google Maps</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
