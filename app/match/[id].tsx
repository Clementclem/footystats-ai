import { Link, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { colors, radius } from "../../constants/theme";
import { getFixtureById } from "../../services/footballApi";

export default function MatchDetailsScreen() {
  const { id } = useLocalSearchParams();

  const [match, setMatch] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFixture() {
      if (!id || Array.isArray(id)) return;

      const data = await getFixtureById(id);

      setMatch(data);
      setLoading(false);
    }

    loadFixture();
  }, [id]);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator
          color={colors.blue}
          style={styles.loader}
        />
      </SafeAreaView>
    );
  }

  if (!match) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.notFoundWrapper}>
          <Text style={styles.title}>Match not found</Text>

          <Link href="/" style={styles.backLink}>
            ← Back home
          </Link>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Link href="/" style={styles.backLink}>
          ← Back
        </Link>

        <View style={styles.heroCard}>
          <Text style={styles.league}>{match.league}</Text>

          <View style={styles.teamsRow}>
            <View style={styles.teamBlock}>
              <View style={styles.logoWrap}>
                <Image
                  source={{ uri: match.homeLogo }}
                  style={styles.logo}
                />
              </View>

              <Text style={styles.teamName}>
                {match.homeTeam}
              </Text>
            </View>

            <View style={styles.centerBlock}>
              <Text style={styles.vs}>VS</Text>
              <Text style={styles.time}>{match.time}</Text>
            </View>

            <View style={styles.teamBlock}>
              <View style={styles.logoWrap}>
                <Image
                  source={{ uri: match.awayLogo }}
                  style={styles.logo}
                />
              </View>

              <Text style={styles.teamName}>
                {match.awayTeam}
              </Text>
            </View>
          </View>

          <Text style={styles.venue}>
            {match.venue || "Venue TBC"}
          </Text>
        </View>

        <View style={styles.predictionCard}>
          <Text style={styles.cardLabel}>
            AI Prediction
          </Text>

          <Text style={styles.prediction}>
            {match.prediction}
          </Text>

          <View style={styles.confidenceTrack}>
            <View
              style={[
                styles.confidenceFill,
                { width: `${match.confidence}%` },
              ]}
            />
          </View>

          <Text style={styles.confidence}>
            {match.confidence}% confidence
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            AI Match Insights
          </Text>

          {match.insights?.map(
            (insight: string, index: number) => (
              <View
                key={index}
                style={styles.insightRow}
              >
                <View style={styles.bullet} />

                <Text style={styles.insightText}>
                  {insight}
                </Text>
              </View>
            )
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Fixture Status
          </Text>

          <Text style={styles.text}>
            {match.status}
          </Text>
        </View>

        <View style={styles.disclaimerCard}>
          <Text style={styles.disclaimer}>
            Predictions are for football analysis and
            entertainment only. Not betting advice.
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

  loader: {
    marginTop: 120,
  },

  notFoundWrapper: {
    flex: 1,
    justifyContent: "center",
  },

  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "900",
    marginBottom: 16,
  },

  backLink: {
    color: colors.blue,
    fontWeight: "800",
    marginTop: 55,
    marginBottom: 18,
  },

  heroCard: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 18,
  },

  league: {
    color: colors.blue,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 24,
  },

  teamsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  teamBlock: {
    width: "38%",
    alignItems: "center",
  },

  centerBlock: {
    width: "20%",
    alignItems: "center",
  },

  logoWrap: {
    width: 72,
    height: 72,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.06)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },

  logo: {
    width: 52,
    height: 52,
    resizeMode: "contain",
  },

  teamName: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 12,
  },

  vs: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 8,
  },

  time: {
    color: colors.muted,
    fontWeight: "700",
  },

  venue: {
    color: colors.muted,
    textAlign: "center",
    marginTop: 24,
  },

  predictionCard: {
    backgroundColor: "#0D1B2A",
    borderRadius: radius.xl,
    padding: 22,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "rgba(26,143,227,0.35)",
  },

  cardLabel: {
    color: colors.muted,
    fontWeight: "700",
    marginBottom: 10,
  },

  prediction: {
    color: colors.green,
    fontSize: 30,
    fontWeight: "900",
    marginBottom: 18,
  },

  confidenceTrack: {
    height: 10,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.08)",
    overflow: "hidden",
  },

  confidenceFill: {
    height: "100%",
    backgroundColor: colors.blue,
    borderRadius: 999,
  },

  confidence: {
    color: colors.blue,
    marginTop: 10,
    fontWeight: "800",
  },

  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: 20,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },

  cardTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 14,
  },

  insightRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 14,
  },

  bullet: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: colors.blue,
    marginTop: 7,
    marginRight: 12,
  },

  insightText: {
    flex: 1,
    color: colors.muted,
    lineHeight: 22,
  },

  text: {
    color: colors.muted,
    lineHeight: 22,
  },

  disclaimerCard: {
    marginTop: 6,
    marginBottom: 90,
    padding: 18,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
  },

  disclaimer: {
    color: colors.muted,
    lineHeight: 22,
    textAlign: "center",
  },
});