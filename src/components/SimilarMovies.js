import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { getPosterUrl } from "../services/api";

const { width } = Dimensions.get("window");

export default function SimilarMovies({ movies, onMoviePress }) {
  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {movies.map((movie) => (
        <TouchableOpacity
          key={movie.id}
          style={styles.movieItem}
          onPress={() => onMoviePress(movie)}
          activeOpacity={0.8}
        >
          <Image
            source={{ uri: getPosterUrl(movie.poster_path) }}
            style={styles.posterImage}
            resizeMode="cover"
          />
          <Text style={styles.movieTitle} numberOfLines={2}>
            {movie.title}
          </Text>
          <View style={styles.ratingContainer}>
            <Text style={styles.rating}>
              ⭐ {movie.vote_average?.toFixed(1) || "N/A"}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingLeft: 0,
  },
  movieItem: {
    width: 120,
    marginRight: 15,
  },
  posterImage: {
    width: 120,
    height: 180,
    borderRadius: 10,
    backgroundColor: "#1a1a1a",
    marginBottom: 8,
  },
  movieTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
    textAlign: "center",
    marginBottom: 4,
    lineHeight: 18,
  },
  ratingContainer: {
    alignItems: "center",
  },
  rating: {
    fontSize: 12,
    color: "#FFD700",
    fontWeight: "600",
  },
});
