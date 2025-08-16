import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getPosterUrl } from '../services/api';

const { width } = Dimensions.get('window');
const cardWidth = (width - 60) / 2; // 2 columns with padding

export default function MovieCard({ movie, onPress, onFavoritePress, isFavorite, showFavorite = false }) {
  const handlePress = () => {
    if (onPress) {
      onPress(movie);
    }
  };

  const handleFavoritePress = () => {
    if (onFavoritePress) {
      onFavoritePress(movie);
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={0.8}>
      {/* Poster Image */}
      <View style={styles.posterContainer}>
        <Image
          source={{ uri: getPosterUrl(movie.poster_path) }}
          style={styles.poster}
          resizeMode="cover"
        />
        
        {/* Favorite Button */}
        {showFavorite && (
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={handleFavoritePress}
            activeOpacity={0.8}
          >
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={20}
              color={isFavorite ? "#E50914" : "#fff"}
            />
          </TouchableOpacity>
        )}

        {/* Rating Badge */}
        <View style={styles.ratingBadge}>
          <Ionicons name="star" size={12} color="#FFD700" />
          <Text style={styles.ratingText}>
            {movie.vote_average?.toFixed(1) || 'N/A'}
          </Text>
        </View>
      </View>

      {/* Movie Info */}
      <View style={styles.movieInfo}>
        <Text style={styles.movieTitle} numberOfLines={2}>
          {movie.title}
        </Text>
        <Text style={styles.movieYear}>
          {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: cardWidth,
    marginBottom: 20,
    marginRight: 20,
  },
  posterContainer: {
    position: 'relative',
    marginBottom: 10,
  },
  poster: {
    width: '100%',
    height: cardWidth * 1.5,
    borderRadius: 10,
    backgroundColor: '#1a1a1a',
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 15,
    padding: 8,
  },
  ratingBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: 'rgba(0,0,0,0.8)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  movieInfo: {
    paddingHorizontal: 5,
  },
  movieTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
    lineHeight: 18,
  },
  movieYear: {
    fontSize: 12,
    color: '#999',
  },
});
