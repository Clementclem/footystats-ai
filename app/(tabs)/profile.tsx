import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

import { colors, radius } from "../../constants/theme";

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.subtitle}>Saved teams and app settings.</Text>

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>C</Text>
          </View>

          <Text style={styles.name}>Football Fan</Text>
          <Text style={styles.email}>Premium sports insights</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Favorite Teams</Text>

          <View style={styles.teamChip}>
            <Text style={styles.teamText}>Arsenal</Text>
          </View>

          <View style={styles.teamChip}>
            <Text style={styles.teamText}>Barcelona</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Settings</Text>

          <Text style={styles.option}>Match reminders</Text>
          <Text style={styles.option}>Prediction notifications</Text>
          <Text style={styles.option}>Dark mode enabled</Text>
        </View>

        <View style={styles.premiumCard}>
          <Text style={styles.premiumTitle}>FootyStats AI Pro</Text>
          <Text style={styles.premiumText}>
            Unlock deeper match insights, advanced stats, and personalized team alerts.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 20,
  },
  title: {
    color: colors.text,
    fontSize: 34,
    fontWeight: "900",
    marginTop: 60,
  },
  subtitle: {
    color: colors.muted,
    marginTop: 8,
    marginBottom: 24,
  },
  profileCard: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 18,
  },
  avatar: {
    width: 78,
    height: 78,
    borderRadius: 999,
    backgroundColor: "rgba(26,143,227,0.18)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  avatarText: {
    color: colors.text,
    fontSize: 34,
    fontWeight: "900",
  },
  name: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "900",
  },
  email: {
    color: colors.muted,
    marginTop: 6,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 18,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 14,
  },
  teamChip: {
    backgroundColor: colors.cardSoft,
    borderRadius: 999,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  teamText: {
    color: colors.text,
    fontWeight: "800",
  },
  option: {
    color: colors.muted,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    fontWeight: "700",
  },
  premiumCard: {
    backgroundColor: "#0D1B2A",
    borderRadius: radius.xl,
    padding: 22,
    borderWidth: 1,
    borderColor: "rgba(26,143,227,0.35)",
    marginBottom: 50,
  },
  premiumTitle: {
    color: colors.blue,
    fontSize: 22,
    fontWeight: "900",
  },
  premiumText: {
    color: colors.muted,
    marginTop: 10,
    lineHeight: 22,
  },
});