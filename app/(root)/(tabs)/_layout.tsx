import React from 'react';
import { NativeTabs, Icon, Label, VectorIcon, } from 'expo-router/unstable-native-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useUserStore } from '@/store/userStore';
import { Platform } from 'react-native';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { FilterModal } from '@/components/FilterModal';

export function AndroidTabs() {
  const isAdmin = useUserStore((state) => state.isAdmin);
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#0e4d92',
        tabBarInactiveTintColor: '#9ca3af',
        tabBarStyle: {
          height: 60 + Math.max(insets.bottom, 12),
          paddingBottom: Math.max(insets.bottom, 12) - 4,
          paddingTop: 8,
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#f3f4f6',
          elevation: 8,
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.05,
          shadowRadius: 3,
        },
        tabBarLabelStyle: {
          fontFamily: 'Rubik_500Medium',
          fontSize: 10,
          fontWeight: '500',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "home" : "home-outline"} color={color} size={22} />
          )
        }}
      />

      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "search" : "search-outline"} color={color} size={22} />
          )
        }}
      />

      {isAdmin && (
        <Tabs.Screen
          name="create"
          options={{
            title: "Create",
            tabBarIcon: ({ color, focused }) => (
              <Ionicons name={focused ? "add-circle" : "add-circle-outline"} color={color} size={22} />
            )
          }}
        />
      )}

      <Tabs.Screen
        name="saved"
        options={{
          title: "Saved",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "heart" : "heart-outline"} color={color} size={22} />
          )
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "person" : "person-outline"} color={color} size={22} />
          )
        }}
      />
    </Tabs>
  );
}


//ios-tabs ke liye alg se banana pdta hai
export function IOSTabs() {

  const isAdmin = useUserStore((state) => state.isAdmin)
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <Label>Home</Label>
        <Icon src={<VectorIcon family={Ionicons} name="home" />} />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="search">
        <Icon src={<VectorIcon family={Ionicons} name="search" />} />
        <Label>Search</Label>
        {isAdmin && (<NativeTabs.Trigger name="create">
          <Icon src={<VectorIcon family={Ionicons} name="add" />} />
          <Label>Add Property</Label>
        </NativeTabs.Trigger>)}
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="saved">
        <Icon src={<VectorIcon family={Ionicons} name="heart" />} />
        <Label>Saved</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="profile">
        <Icon src={<VectorIcon family={Ionicons} name="person" />} />
        <Label>Profile</Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}

export default function Tabslayout() {
  return Platform.OS==="ios"? <IOSTabs></IOSTabs>: <AndroidTabs></AndroidTabs>;
  return (
    <>
      {/* <AndroidTabs />
      <FilterModal /> */}
    </>
  );
}
