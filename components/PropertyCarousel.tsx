import React from "react";
import { View, ScrollView } from "react-native";
import { Image } from "expo-image";
import { PropertyCarouselProps } from "@/types";

export function PropertyCarousel({
  images,
  width,
  activeImageIndex,
  setActiveImageIndex,
}: PropertyCarouselProps) {
  const containerWidth = width - 40; 

  return (
    <View className="px-5 mt-4">
      <View className="relative w-full h-64 rounded-3xl overflow-hidden shadow-sm">
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={(e) => {
            const slide = Math.round(e.nativeEvent.contentOffset.x / containerWidth);
            if (slide !== activeImageIndex) {
              setActiveImageIndex(slide);
            }
          }}
          scrollEventThrottle={16}
        >
          {images && images.length > 0 ? (
            images.map((imgUrl, idx) => (
              <Image
                key={idx}
                source={{ uri: imgUrl }}
                style={{ width: containerWidth, height: 256 }}
                contentFit="cover"
              />
            ))
          ) : (
            <Image
              source={{ uri: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800" }}
              style={{ width: containerWidth, height: 256 }}
              contentFit="cover"
            />
          )}
        </ScrollView>

        
        {images && images.length > 1 && (
          <View className="absolute bottom-4 left-0 right-0 flex-row justify-center gap-1.5">
            {images.map((_, idx) => (
              <View
                key={idx}
                className={`h-1.5 rounded-full ${
                  idx === activeImageIndex ? "w-6 bg-white" : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </View>
        )}
      </View>
    </View>
  );
}
