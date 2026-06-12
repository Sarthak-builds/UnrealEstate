import React, { useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useUser } from "@clerk/clerk-expo";
import { useFocusEffect, useRouter } from "expo-router";
import { CategoryType } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { PropertyCard } from "@/components/propertyCard";
import { FeaturedCard } from "@/components/FeaturedCard";
import { usePropertiesStore } from "@/store/propertiesStore";
import { useFetchProperties } from "@/hooks/useFetchProperties";
import { useFilteredProperties } from "@/hooks/useFilteredProperties";

export default function HomeScreen() {
  const { user } = useUser();
  const router = useRouter();

  const loading = usePropertiesStore((state) => state.loading);
  const searchQuery = usePropertiesStore((state) => state.searchQuery);
  const activeCategory = usePropertiesStore((state) => state.activeCategory);
  const savedIds = usePropertiesStore((state) => state.savedIds);

  const setActiveCategory = usePropertiesStore((state) => state.setActiveCategory);
  const toggleSave = usePropertiesStore((state) => state.toggleSave);

  const { filteredFeatured, filteredRecommended } = useFilteredProperties();

  const { load } = useFetchProperties();

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const categories: CategoryType[] = ["All", "Apartment", "House", "Villa", "Studio"];



  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top", "bottom"]}>
      <View className="flex-row items-center justify-between px-5 pt-4 pb-2">
        <View className="flex-row items-center">
          {user?.imageUrl ? (
            <Image
              source={{ uri: user.imageUrl }}
              style={{ width: 44, height: 44, borderRadius: 22 }}
              className="mr-3 border border-gray-200"
            />
          ) : (
            <View className="w-11 h-11 rounded-full bg-blue-100 items-center justify-center mr-3">
              <Ionicons name="person" size={20} color="#0e4d92" />
            </View>
          )}
          <View>
            <Text className="text-gray-400 text-xs font-sans">Welcome back,</Text>
            <Text className="text-gray-800 text-base font-bold">
              {user?.firstName || "Guest"}
            </Text>
          </View>
        </View>
        <TouchableOpacity className="w-11 h-11 rounded-full border border-gray-200 items-center justify-center bg-white shadow-sm">
          <Ionicons name="notifications-outline" size={22} color="#1f2937" />
          <View className="absolute top-3 right-3 w-2 h-2 rounded-full bg-orange-500" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredRecommended}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListHeaderComponent={
          <View>
            <View className="px-5 my-4">
              <TouchableOpacity
                onPress={() =>
                  router.push({
                    pathname: "/(root)/(tabs)/search",
                    params: { query: searchQuery },
                  })
                }
                activeOpacity={0.7}
                className="flex-row items-center bg-white border border-gray-200 rounded-2xl px-4 py-3.5 shadow-sm"
              >
                <Ionicons name="search-outline" size={20} color="#9ca3af" className="mr-2" />
                <Text className="flex-1 text-gray-400 text-sm font-sans">
                  Search properties, cities, or addresses...
                </Text>
                <TouchableOpacity
                  onPress={(e) => {
                    e.stopPropagation();
                    router.push({
                      pathname: "/(root)/(tabs)/search",
                      params: { showFilters: "true" },
                    });
                  }}
                  className="pl-2 border-l border-gray-200"
                >
                  <Ionicons name="options-outline" size={20} color="#0e4d92" />
                </TouchableOpacity>
              </TouchableOpacity>
            </View>

            <View className="mb-6">
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 20 }}
              >
                {categories.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <TouchableOpacity
                      key={cat}
                      onPress={() => setActiveCategory(cat)}
                      className={`mr-3 px-5 py-2.5 rounded-full ${
                        isActive ? "bg-primary shadow-sm" : "bg-white border border-gray-200"
                      }`}
                    >
                      <Text
                        className={`text-sm font-medium ${
                          isActive ? "text-white font-bold" : "text-gray-500"
                        }`}
                      >
                        {cat}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            {filteredFeatured.length > 0 && (
              <View className="mb-6">
                <View className="flex-row items-center justify-between px-5 mb-4">
                  <Text className="text-gray-900 text-lg font-bold">
                    Featured Properties
                  </Text>
                  <TouchableOpacity>
                    <Text className="text-primary text-sm font-semibold">See All</Text>
                  </TouchableOpacity>
                </View>
                
                <FlatList
                  horizontal
                  data={filteredFeatured}
                  keyExtractor={(item) => item.id}
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ paddingHorizontal: 20 }}
                  renderItem={({ item }) => (
                    <FeaturedCard
                      item={item}
                      onPress={() => router.push(`/property/${item.id}` as any)}
                      onToggleSave={() => toggleSave(item.id)}
                      isSaved={savedIds.includes(item.id)}
                    />
                  )}
                />
              </View>
            )}
            <View className="flex-row items-center justify-between px-5 mb-4 mt-2">
              <Text className="text-gray-900 text-lg font-bold">
                Recommended for You
              </Text>
              <TouchableOpacity>
                <Text className="text-primary text-sm font-semibold">See All</Text>
              </TouchableOpacity>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <PropertyCard
            item={item}
            onPress={() => router.push(`/property/${item.id}` as any)}
          />
        )}
        ListEmptyComponent={
          loading ? (
            <View className="items-center py-20">
              <ActivityIndicator size="large" color="#0e4d92" />
              <Text className="text-gray-400 mt-2 text-sm font-sans">Loading properties...</Text>
            </View>
          ) : (
            <View className="items-center py-20 px-5">
              <View className="w-16 h-16 rounded-full bg-gray-100 items-center justify-center mb-3">
                <Ionicons name="search" size={28} color="#9ca3af" />
              </View>
              <Text className="text-gray-800 font-bold text-base mb-1">No Properties Found</Text>
              <Text className="text-gray-400 text-sm text-center font-sans">
                We couldn&apos;t find any properties matching your current filters.
              </Text>
            </View>
          )
        }
      />

    </SafeAreaView>
  );
}