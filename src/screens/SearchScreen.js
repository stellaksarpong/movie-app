import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { api, getPosterUrl } from '../services/api';
import MovieCard from '../components/MovieCard';
import { useMovieContext } from '../context/MovieContext';

const { width } = Dimensions.get('window');

export default function SearchScreen({ navigation, route }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [category, setCategory] = useState(route.params?.category || null);
  const { isFavorite, toggleFavorite } = useMovieContext();

  useEffect(() => {
    if (category) {
      fetchCategoryMovies();
    }
  }, [category]);

  const fetchCategoryMovies = async () => {
    try {
      setLoading(true);
      let movies = [];
      
      switch (category) {
        case 'trending':
          const trending = await api.getTrendingMovies();
          movies = trending.results || [];
          break;
        case 'popular':
          const popular = await api.getPopularMovies();
          movies = popular.results || [];
          break;
        case 'topRated':
          const topRated = await api.getTopRatedMovies();
          movies = topRated.results || [];
          break;
        case 'upcoming':
          const upcoming = await api.getUpcomingMovies();
          movies = upcoming.results || [];
          break;
        default:
          break;
      }
      
      setSearchResults(movies);
      setSearched(true);
    } catch (error) {
      console.error('Error fetching category movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const searchMovies = async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      setSearched(false);
      return;
    }

    try {
      setLoading(true);
      const results = await api.searchMovies(query);
      setSearchResults(results.results || []);
      setSearched(true);
    } catch (error) {
      console.error('Error searching movies:', error);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    searchMovies(searchQuery);
  };

  const handleMoviePress = (movie) => {
    navigation.navigate('MovieDetail', { movieId: movie.id });
  };

  const handleFavoritePress = async (movie) => {
    await toggleFavorite(movie);
  };

  const renderMovieItem = ({ item }) => (
    <MovieCard
      movie={item}
      onPress={() => handleMoviePress(item)}
      onFavoritePress={() => handleFavoritePress(item)}
      isFavorite={isFavorite(item.id)}
      showFavorite={true}
    />
  );

  const renderEmptyState = () => {
    if (loading) return null;
    
    if (searched && searchResults.length === 0) {
      return (
        <View style={styles.emptyState}>
          <Ionicons name="search-outline" size={60} color="#666" />
          <Text style={styles.emptyStateText}>No movies found</Text>
          <Text style={styles.emptyStateSubtext}>
            Try searching for a different movie
          </Text>
        </View>
      );
    }

    if (!searched) {
      return (
        <View style={styles.emptyState}>
          <Ionicons name="film-outline" size={60} color="#666" />
          <Text style={styles.emptyStateText}>Search for movies</Text>
          <Text style={styles.emptyStateSubtext}>
            Find your favorite movies and discover new ones
          </Text>
        </View>
      );
    }

    return null;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Search Header */}
      <View style={styles.searchHeader}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search movies..."
            placeholderTextColor="#666"
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => {
                setSearchQuery('');
                setSearchResults([]);
                setSearched(false);
              }}
            >
              <Ionicons name="close-circle" size={20} color="#666" />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {/* Category Tabs */}
      <View style={styles.categoryTabs}>
        <TouchableOpacity
          style={[styles.categoryTab, !category && styles.activeCategoryTab]}
          onPress={() => setCategory(null)}
        >
          <Text style={[styles.categoryTabText, !category && styles.activeCategoryTabText]}>
            All
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.categoryTab, category === 'trending' && styles.activeCategoryTab]}
          onPress={() => setCategory('trending')}
        >
          <Text style={[styles.categoryTabText, category === 'trending' && styles.activeCategoryTabText]}>
            Trending
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.categoryTab, category === 'popular' && styles.activeCategoryTab]}
          onPress={() => setCategory('popular')}
        >
          <Text style={[styles.categoryTabText, category === 'popular' && styles.activeCategoryTabText]}>
            Popular
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.categoryTab, category === 'topRated' && styles.activeCategoryTab]}
          onPress={() => setCategory('topRated')}
        >
          <Text style={[styles.categoryTabText, category === 'topRated' && styles.activeCategoryTabText]}>
            Top Rated
          </Text>
        </TouchableOpacity>
      </View>

      {/* Results */}
      <FlatList
        data={searchResults}
        renderItem={renderMovieItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={styles.resultsContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmptyState}
        ListFooterComponent={() => <View style={styles.bottomPadding} />}
      />

      {/* Loading Overlay */}
      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#E50914" />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  searchHeader: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 15,
    alignItems: 'center',
    gap: 10,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
  },
  clearButton: {
    padding: 5,
  },
  searchButton: {
    backgroundColor: '#E50914',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  searchButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  categoryTabs: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  categoryTab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: '#1a1a1a',
  },
  activeCategoryTab: {
    backgroundColor: '#E50914',
  },
  categoryTabText: {
    color: '#666',
    fontWeight: '500',
  },
  activeCategoryTabText: {
    color: '#fff',
  },
  resultsContainer: {
    paddingHorizontal: 20,
    minHeight: '100%',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
  },
  emptyStateText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    marginTop: 20,
    textAlign: 'center',
  },
  emptyStateSubtext: {
    color: '#666',
    fontSize: 16,
    marginTop: 10,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  bottomPadding: {
    height: 100,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
