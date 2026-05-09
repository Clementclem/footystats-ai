import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import AdBanner from "../../components/AdBanner";
import MatchCard from "../../components/MatchCard";
import { colors, radius } from "../../constants/theme";
import { getFixtures } from "../../services/footballApi";

const leagues = [
  "All",
  "Premier League",
  "La Liga",
  "Serie A",
  "Bundesliga",
  "UCL",
];

export default function HomeScreen() {
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [fixtures, setFixtures] = useState<any[]>([]);
  const [selectedLeague, setSelectedLeague] = useState("All");

  const loadFixtures = useCallback(async () => {
    try {
      setLoading(true);

      const apiFixtures = await getFixtures();

      console.log("Fixtures:", apiFixtures);

      setFixtures(apiFixtures);
    } catch (error) {
      console.log("Fixture error:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadFixtures();
    setRefreshing(false);
  }, [loadFixtures]);

  useEffect(() => {
    loadFixtures();
  }, [loadFixtures]);

  const filteredFixtures = useMemo(() => {
    if (selectedLeague === "All") {
      return fixtures;
    }

    return fixtures.filter((match) =>
      match.league?.includes(selectedLeague)
    );
  }, [fixtures, selectedLeague]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.blue}
            colors={[colors.blue]}
          />
        }
      >
        <View style={styles.header}>
          <Text style={styles.logo}>FootyStats AI</Text>

          <Text style={styles.subtitle}>
            Football analysis & predictions
          </Text>
        </View>

        <View style={styles.heroCard}>
          <Text style={styles.live}>LIVE</Text>

          <View style={styles.heroRow}>
            <Text style={styles.team}>Arsenal</Text>

            <Text style={styles.score}>2 - 1</Text>

            <Text style={styles.team}>Chelsea</Text>
          </View>

          <Text style={styles.minute}>78'</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.leagueScroll}
        >
          {leagues.map((league) => {
            const isActive = selectedLeague === league;

            return (
              <Pressable
                key={league}
                onPress={() => setSelectedLeague(league)}
                style={
                  isActive
                    ? styles.leagueChipActive
                    : styles.leagueChip
                }
              >
                <Text
                  style={
                    isActive
                      ? styles.leagueChipTextActive
                      : styles.leagueChipText
                  }
                >
                  {league}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Text style={styles.sectionTitle}>
          Upcoming Predictions
        </Text>

        {loading && !refreshing && (
          <ActivityIndicator
            color={colors.blue}
            style={styles.loader}
          />
        )}

        {!loading && fixtures.length === 0 && (
          <Text style={styles.emptyText}>
            No fixtures found. Check your API key or internet connection.
          </Text>
        )}

        {!loading &&
          fixtures.length > 0 &&
          filteredFixtures.length === 0 && (
            <Text style={styles.emptyText}>
              No fixtures found for {selectedLeague}.
            </Text>
          )}

        {filteredFixtures.map((match, index) => (
          <View key={match.id}>
            <MatchCard
              id={match.id}
              league={match.league}
              homeTeam={match.homeTeam}
              awayTeam={match.awayTeam}
              homeLogo={match.homeLogo}
              awayLogo={match.awayLogo}
              time={match.time}
              prediction={match.prediction}
              confidence={match.confidence}
            />

            {(index + 1) % 3 === 0 && (
              <AdBanner />
            )}
          </View>
        ))}

        <View style={styles.disclaimerCard}>
          <Text style={styles.disclaimer}>
            Predictions are for football analysis and entertainment only.
            Not betting advice.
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

  header: {
    marginTop: 60,
    marginBottom: 30,
  },

  logo: {
    color: colors.text,
    fontSize: 34,
    fontWeight: "900",
  },

  subtitle: {
    color: colors.muted,
    marginTop: 8,
    fontSize: 15,
  },

  heroCard: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 26,
  },

  live: {
    color: colors.red,
    fontWeight: "800",
    marginBottom: 20,
  },

  heroRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  team: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "800",
  },

  score: {
    color: colors.blue,
    fontSize: 30,
    fontWeight: "900",
  },

  minute: {
    color: colors.green,
    marginTop: 16,
    fontWeight: "700",
  },

  leagueScroll: {
    marginBottom: 26,
  },

  leagueChipActive: {
    backgroundColor: colors.blue,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    marginRight: 10,
  },

  leagueChip: {
    backgroundColor: colors.card,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    marginRight: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },

  leagueChipTextActive: {
    color: "#FFFFFF",
    fontWeight: "800",
  },

  leagueChipText: {
    color: colors.muted,
    fontWeight: "700",
  },

  sectionTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 20,
  },

  loader: {
    marginBottom: 20,
  },

  emptyText: {
    color: colors.muted,
    lineHeight: 22,
    marginBottom: 20,
  },

  disclaimerCard: {
    marginTop: 20,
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