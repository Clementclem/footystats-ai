import { Link } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { colors, radius } from "../constants/theme";

type MatchCardProps = {
  id: string;
  league: string;
  homeTeam: string;
  awayTeam: string;
  homeLogo?: string;
  awayLogo?: string;
  time: string;
  prediction: string;
  confidence: number;
};

export default function MatchCard({
  id,
  league,
  homeTeam,
  awayTeam,
  homeLogo,
  awayLogo,
  time,
  prediction,
  confidence,
}: MatchCardProps) {
  return (
    <Link href={`/match/${id}`} asChild>
      <Pressable style={styles.card}>
        <View style={styles.topRow}>
          <Text style={styles.league} numberOfLines={1}>
            {league}
          </Text>

          <View style={styles.aiBadge}>
            <Text style={styles.aiText}>AI</Text>
          </View>
        </View>

        <View style={styles.teamsRow}>
          <View style={styles.teamBlock}>
            <View style={styles.logoWrap}>
              {homeLogo ? (
                <Image source={{ uri: homeLogo }} style={styles.logo} />
              ) : (
                <Text style={styles.logoFallback}>{homeTeam.charAt(0)}</Text>
              )}
            </View>

            <Text style={styles.team} numberOfLines={2}>
              {homeTeam}
            </Text>
          </View>

          <View style={styles.centerBlock}>
            <Text style={styles.time}>{time}</Text>
            <Text style={styles.vs}>VS</Text>
          </View>

          <View style={styles.teamBlock}>
            <View style={styles.logoWrap}>
              {awayLogo ? (
                <Image source={{ uri: awayLogo }} style={styles.logo} />
              ) : (
                <Text style={styles.logoFallback}>{awayTeam.charAt(0)}</Text>
              )}
            </View>

            <Text style={styles.team} numberOfLines={2}>
              {awayTeam}
            </Text>
          </View>
        </View>

        <View style={styles.predictionBox}>
          <View>
            <Text style={styles.predictionLabel}>Prediction</Text>
            <Text style={styles.prediction}>{prediction}</Text>
          </View>

          <Text style={styles.confidence}>{confidence}%</Text>
        </View>

        <View style={styles.track}>
          <View style={[styles.fill, { width: `${confidence}%` }]} />
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: 22,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: "#1A8FE3",
    shadowOpacity: 0.16,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },

  league: {
    color: colors.blue,
    fontWeight: "800",
    flex: 1,
  },

  aiBadge: {
    backgroundColor: "rgba(26,143,227,0.18)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(26,143,227,0.28)",
  },

  aiText: {
    color: colors.blue,
    fontWeight: "900",
    fontSize: 12,
  },

  teamsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 24,
  },

  teamBlock: {
    width: "36%",
    alignItems: "center",
  },

  logoWrap: {
    width: 62,
    height: 62,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.06)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },

  logo: {
    width: 46,
    height: 46,
    resizeMode: "contain",
  },

  logoFallback: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "900",
  },

  team: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 10,
    lineHeight: 19,
  },

  centerBlock: {
    width: "24%",
    alignItems: "center",
  },

  time: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 8,
  },

  vs: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "900",
  },

  predictionBox: {
    marginTop: 24,
    backgroundColor: "#0D1B2A",
    borderRadius: radius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(26,143,227,0.25)",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  predictionLabel: {
    color: colors.muted,
    marginBottom: 6,
    fontSize: 12,
    fontWeight: "700",
  },

  prediction: {
    color: colors.green,
    fontSize: 18,
    fontWeight: "900",
  },

  confidence: {
    color: colors.blue,
    fontSize: 22,
    fontWeight: "900",
  },

  track: {
    height: 8,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 999,
    overflow: "hidden",
    marginTop: 14,
  },

  fill: {
    height: "100%",
    backgroundColor: colors.blue,
    borderRadius: 999,
  },
});