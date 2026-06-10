 import { useEffect } from "react";
    import { useFonts, Rubik_400Regular, Rubik_500Medium,
  Rubik_700Bold } from "@expo-google-fonts/rubik";
    import * as SplashScreen from "expo-splash-screen";
    import { Stack } from "expo-router";
    import "../global.css";

    SplashScreen.preventAutoHideAsync(); // loading time, expo bundle and all ke pehle we need it. either use logo for better UX. 

    export default function RootLayout() {
      const [loaded, error] = useFonts({
        Rubik_400Regular,
        Rubik_500Medium,
        Rubik_700Bold,
      });

      useEffect(()=> {
        if(loaded || error) {
            SplashScreen.hideAsync(); //yaha manually hata diiya
        }
      }, [loaded, error]);

      if (!loaded && !error) {
        return null;
      }


      return <Stack screenOptions={{headerShown:false}}/>
    }