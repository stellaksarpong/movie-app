import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MovieCard from './MovieCard';

const { width } = Dimensions.get('window');

export default function CategorySection({ title, movies, onMoviePress, onViewAllPress }) {
  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {onViewAllPress && (
          <TouchableOpacity style={styles.viewAllButton} onPress={onViewAllPress}>
            <Text style={styles.viewAllText}>View All</Text>
            <Ionicons name="chevron-forward" size={16} color="#E50914" />
          </TouchableOpacity>
        )}
      </View>

      {/* Movies List */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.moviesContainer}
      >
        {movies.map((movie) => (
          <View key={movie.id} style={styles.movieWrapper}>
            <MovieCard
              movie={movie}
              onPress={onMoviePress}
              showFavorite={false}
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 30,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllText: {
    color: '#E50914',
    fontSize: 14,
    fontWeight: '600',
    marginRight: 5,
  },
  moviesContainer: {
    paddingLeft: 20,
    paddingRight: 20,
  },
  movieWrapper: {
    marginRight: 15,
  },
});
