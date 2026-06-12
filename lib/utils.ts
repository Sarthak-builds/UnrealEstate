import { Linking, Platform } from "react-native";

export const formatPrice = (price: number) => {
  if (price >= 10000000) {
    return `₹${(price / 10000000).toFixed(2)} Cr`;
  } else if (price >= 100000) {
    return `₹${(price / 100000).toFixed(2)} L`;
  }
  return `₹${price.toLocaleString("en-IN")}`;
};

export const openInGoogleMaps = (latitude: number, longitude: number, title: string) => {
  const label = encodeURIComponent(title);
  const scheme = Platform.select({
    ios: `maps://0,0?q=${latitude},${longitude}(${label})`,
    android: `geo:0,0?q=${latitude},${longitude}(${label})`,
  });
  const webUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
  const url = scheme || webUrl;

  Linking.canOpenURL(url).then((supported) => {
    if (supported) {
      Linking.openURL(url);
    } else {
      Linking.openURL(webUrl);
    }
  });
};
