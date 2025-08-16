import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { api, getPosterUrl, getBackdropUrl } from "../services/api";
import MovieCard from "../components/MovieCard";
import HeroMovie from "../components/HeroMovie";
import CategorySection from "../components/CategorySection";

const { width } = Dimensions.get("window");

export default function HomeScreen({ navigation }) {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const [trending, popular, topRated, upcoming] = await Promise.all([
        api.getTrendingMovies(),
        api.getPopularMovies(),
        api.getTopRatedMovies(),
        api.getUpcomingMovies(),
      ]);

      setTrendingMovies(trending.results || []);
      setPopularMovies(popular.results || []);
      setTopRatedMovies(topRated.results || []);
      setUpcomingMovies(upcoming.results || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchMovies();
    setRefreshing(false);
  };

  const handleMoviePress = (movie) => {
    navigation.navigate("MovieDetail", { movieId: movie.id });
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Ionicons name="film-outline" size={50} color="#E50914" />
          <Text style={styles.loadingText}>Loading movies...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Movie App</Text>
          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => navigation.navigate("Favorites")}
          >
            <Ionicons name="person-circle-outline" size={30} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Hero Section */}
        {trendingMovies.length > 0 && (
          <HeroMovie
            movie={trendingMovies[0]}
            onPress={() => handleMoviePress(trendingMovies[0])}
          />
        )}

        {/* Trending Movies */}
        <CategorySection
          title="Trending Now"
          movies={trendingMovies.slice(1, 11)}
          onMoviePress={handleMoviePress}
          onViewAllPress={() =>
            navigation.navigate("Search", { category: "trending" })
          }
        />

        {/* Popular Movies */}
        <CategorySection
          title="Popular Movies"
          movies={popularMovies.slice(0, 10)}
          onMoviePress={handleMoviePress}
          onViewAllPress={() =>
            navigation.navigate("Search", { category: "popular" })
          }
        />

        {/* Top Rated Movies */}
        <CategorySection
          title="Top Rated"
          movies={topRatedMovies.slice(0, 10)}
          onMoviePress={handleMoviePress}
          onViewAllPress={() =>
            navigation.navigate("Search", { category: "topRated" })
          }
        />

        {/* Upcoming Movies */}
        <CategorySection
          title="Coming Soon"
          movies={upcomingMovies.slice(0, 10)}
          onMoviePress={handleMoviePress}
          onViewAllPress={() =>
            navigation.navigate("Search", { category: "upcoming" })
          }
        />

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a0a",
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  profileButton: {
    padding: 5,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0a0a0a",
  },
  loadingText: {
    color: "#fff",
    fontSize: 18,
    marginTop: 20,
  },
  bottomPadding: {
    height: 100,
  },
});
