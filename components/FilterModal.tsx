import React from "react";
import {
  View,
  Text,
  Modal,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { usePropertiesStore } from "@/store/propertiesStore";

const MIN_PRICE_OPTIONS = [
  { label: "Any", value: null },
  { label: "₹10 L", value: 1000000 },
  { label: "₹50 L", value: 5000000 },
  { label: "₹1 Cr", value: 10000000 },
  { label: "₹2 Cr", value: 20000000 },
];

const MAX_PRICE_OPTIONS = [
  { label: "Any", value: null },
  { label: "₹50 L", value: 5000000 },
  { label: "₹1 Cr", value: 10000000 },
  { label: "₹2 Cr", value: 20000000 },
  { label: "₹5 Cr", value: 50000000 },
];

const BEDROOM_OPTIONS = [
  { label: "Any", value: null },
  { label: "1", value: 1 },
  { label: "2", value: 2 },
  { label: "3", value: 3 },
  { label: "4", value: 4 },
  { label: "5+", value: 5 },
];

const BATHROOM_OPTIONS = [
  { label: "Any", value: null },
  { label: "1", value: 1 },
  { label: "2", value: 2 },
  { label: "3", value: 3 },
  { label: "4+", value: 4 },
];

export function FilterModal() {
  const visible = usePropertiesStore((state) => state.filterModalVisible);
  const setVisible = usePropertiesStore((state) => state.setFilterModalVisible);
  
  const minPrice = usePropertiesStore((state) => state.minPrice);
  const maxPrice = usePropertiesStore((state) => state.maxPrice);
  const filterBedrooms = usePropertiesStore((state) => state.filterBedrooms);
  const filterBathrooms = usePropertiesStore((state) => state.filterBathrooms);
  
  const setMinPrice = usePropertiesStore((state) => state.setMinPrice);
  const setMaxPrice = usePropertiesStore((state) => state.setMaxPrice);
  const setFilterBedrooms = usePropertiesStore((state) => state.setFilterBedrooms);
  const setFilterBathrooms = usePropertiesStore((state) => state.setFilterBathrooms);
  
  const resetFilters = usePropertiesStore((state) => state.resetFilters);

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={() => setVisible(false)}
    >
      <View className="flex-1 bg-black/60 justify-end">
        <View className="bg-white rounded-t-[36px] max-h-[85%] pb-6">
          
          <View className="flex-row items-center justify-between px-5 pt-5 pb-3 border-b border-gray-100">
            <Text className="text-gray-900 text-lg font-bold">Filter Properties</Text>
            <TouchableOpacity
              onPress={() => setVisible(false)}
              className="w-8 h-8 rounded-full bg-gray-100 items-center justify-center"
            >
              <Ionicons name="close" size={18} color="#4b5563" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} className="px-5 my-4">
            
            <View className="mb-5">
              <Text className="text-gray-800 font-bold text-sm mb-2.5">Minimum Price</Text>
              <View className="flex-row flex-wrap gap-2">
                {MIN_PRICE_OPTIONS.map((opt) => {
                  const isSelected = minPrice === opt.value;
                  return (
                    <TouchableOpacity
                      key={opt.label}
                      onPress={() => setMinPrice(opt.value)}
                      className={`px-4 py-2 rounded-full border ${
                        isSelected
                          ? "bg-primary border-primary"
                          : "bg-white border-gray-200"
                      }`}
                    >
                      <Text
                        className={`text-xs font-semibold ${
                          isSelected ? "text-white" : "text-gray-600"
                        }`}
                      >
                        {opt.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            
            <View className="mb-5">
              <Text className="text-gray-800 font-bold text-sm mb-2.5">Maximum Price</Text>
              <View className="flex-row flex-wrap gap-2">
                {MAX_PRICE_OPTIONS.map((opt) => {
                  const isSelected = maxPrice === opt.value;
                  return (
                    <TouchableOpacity
                      key={opt.label}
                      onPress={() => setMaxPrice(opt.value)}
                      className={`px-4 py-2 rounded-full border ${
                        isSelected
                          ? "bg-primary border-primary"
                          : "bg-white border-gray-200"
                      }`}
                    >
                      <Text
                        className={`text-xs font-semibold ${
                          isSelected ? "text-white" : "text-gray-600"
                        }`}
                      >
                        {opt.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            
            <View className="mb-5">
              <Text className="text-gray-800 font-bold text-sm mb-2.5">Bedrooms</Text>
              <View className="flex-row flex-wrap gap-2">
                {BEDROOM_OPTIONS.map((opt) => {
                  const isSelected = filterBedrooms === opt.value;
                  return (
                    <TouchableOpacity
                      key={opt.label}
                      onPress={() => setFilterBedrooms(opt.value)}
                      className={`px-4 py-2 rounded-full border ${
                        isSelected
                          ? "bg-primary border-primary"
                          : "bg-white border-gray-200"
                      }`}
                    >
                      <Text
                        className={`text-xs font-semibold ${
                          isSelected ? "text-white" : "text-gray-600"
                        }`}
                      >
                        {opt.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            
            <View className="mb-5">
              <Text className="text-gray-800 font-bold text-sm mb-2.5">Bathrooms</Text>
              <View className="flex-row flex-wrap gap-2">
                {BATHROOM_OPTIONS.map((opt) => {
                  const isSelected = filterBathrooms === opt.value;
                  return (
                    <TouchableOpacity
                      key={opt.label}
                      onPress={() => setFilterBathrooms(opt.value)}
                      className={`px-4 py-2 rounded-full border ${
                        isSelected
                          ? "bg-primary border-primary"
                          : "bg-white border-gray-200"
                      }`}
                    >
                      <Text
                        className={`text-xs font-semibold ${
                          isSelected ? "text-white" : "text-gray-600"
                        }`}
                      >
                        {opt.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </ScrollView>

          
          <View className="flex-row px-5 pt-4 border-t border-gray-100 gap-3">
            <TouchableOpacity
              onPress={() => {
                resetFilters();
                setVisible(false);
              }}
              className="flex-1 h-12 rounded-2xl border border-gray-200 items-center justify-center bg-white"
            >
              <Text className="text-gray-600 font-semibold text-sm">Reset All</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              onPress={() => setVisible(false)}
              className="flex-1 h-12 bg-primary rounded-2xl items-center justify-center shadow-md"
            >
              <Text className="text-white font-bold text-sm">Apply Filters</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
