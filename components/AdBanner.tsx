import { Platform, StyleSheet, View } from "react-native";
import {
    BannerAd,
    BannerAdSize,
    TestIds,
} from "react-native-google-mobile-ads";

import { colors, radius } from "../constants/theme";

const adUnitId = __DEV__
  ? TestIds.BANNER
  : Platform.select({
      ios: "ca-app-pub-xxxxxxxxxxxxxxxx/yyyyyyyyyy",
      android: "ca-app-pub-xxxxxxxxxxxxxxxx/yyyyyyyyyy",
    }) || TestIds.BANNER;

export default function AdBanner() {
  if (__DEV__) {
    return (
      <View style={styles.wrapper}>
        <BannerAd unitId={adUnitId} size={BannerAdSize.BANNER} />
      </View>
    );
  }

  return (
    <View style={styles.wrapper}>
      <BannerAd unitId={adUnitId} size={BannerAdSize.BANNER} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: 12,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    overflow: "hidden",
  },
});