import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { colors, radius } from "../../constants/theme";
import { matches } from "../../data/matches";

export default function PredictionsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Predictions</Text>

        <Text style={styles.subtitle}>
          AI-powered football analysis & previews
        </Text>

        <View style={styles.filtersRow}>
          <View style={styles.filterChipActive}>
            <Text style={styles.filterTextActive}>Today</Text>
          </View>

          <View style={styles.filterChip}>
            <Text style={styles.filterText}>Premier League</Text>
          </View>

          <View style={styles.filterChip}>
            <Text style={styles.filterText}>La Liga</Text>
          </View>
        </View>

        {matches.map((match) => (
          <View key={match.id} style={styles.card}>
            <View style={styles.topRow}>
              <Text style={styles.league}>{match.league}</Text>

              <View style={styles.liveBadge}>
                <Text style={styles.liveText}>AI</Text>
              </View>
            </View>

            <Text style={styles.teams}>
              {match.homeTeam} vs {match.awayTeam}
            </Text>

            <Text style={styles.time}>{match.time}</Text>

            <View style={styles.predictionBox}>
              <Text style={styles.predictionLabel}>
                Prediction
              </Text>

              <Text style={styles.prediction}>
                {match.prediction}
              </Text>

              <View style={styles.track}>
                <View
                  style={[
                    styles.fill,
                    { width: `${match.confidence}%` },
                  ]}
                />
              </View>

              <Text style={styles.confidence}>
                {match.confidence}% confidence
              </Text>
            </View>
          </View>
        ))}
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

  filtersRow: {
    flexDirection: "row",
    marginBottom: 26,
    gap: 10,
  },

  filterChipActive: {
    backgroundColor: colors.blue,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
  },

  filterChip: {
    backgroundColor: colors.card,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
  },

  filterTextActive: {
    color: "#fff",
    fontWeight: "800",
  },

  filterText: {
    color: colors.muted,
    fontWeight: "700",
  },

  card: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: 22,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  league: {
    color: colors.blue,
    fontWeight: "800",
  },

  liveBadge: {
    backgroundColor: "rgba(26,143,227,0.18)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },

  liveText: {
    color: colors.blue,
    fontWeight: "900",
  },

  teams: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "900",
    marginTop: 18,
  },

  time: {
    color: colors.muted,
    marginTop: 8,
  },

  predictionBox: {
    marginTop: 22,
  },

  predictionLabel: {
    color: colors.muted,
    marginBottom: 8,
  },

  prediction: {
    color: colors.green,
    fontSize: 22,
    fontWeight: "900",
  },

  track: {
    height: 10,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 999,
    overflow: "hidden",
    marginTop: 16,
  },

  fill: {
    height: "100%",
    backgroundColor: colors.blue,
    borderRadius: 999,
  },

  confidence: {
    color: colors.blue,
    fontWeight: "800",
    marginTop: 10,
  },
});