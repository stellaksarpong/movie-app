# 🎬 Movie App - React Native

A beautiful and feature-rich React Native movie application built with Expo, featuring a modern dark theme and comprehensive movie browsing capabilities.

## ✨ Features

- **🎯 API Integration**: Fetches real-time movie data from TMDB API
- **🏠 Home Screen**: Trending, popular, top-rated, and upcoming movies
- **🔍 Search Functionality**: Search movies by title with instant results
- **📱 Navigation**: Tab-based navigation with stack navigation for details
- **❤️ Favorites**: Save and manage your favorite movies locally
- **🎭 Movie Details**: Comprehensive movie information, cast, and similar movies
- **🎨 Beautiful UI**: Modern dark theme with smooth animations
- **📱 Responsive Design**: Optimized for different screen sizes

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS) or Android Emulator (for Android)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd movie_app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Get TMDB API Key**
   - Visit [TMDB](https://www.themoviedb.org/settings/api)
   - Create an account and request an API key
   - Copy your API key

4. **Configure API Key**
   - Open `src/services/api.js`
   - Replace `YOUR_TMDB_API_KEY` with your actual API key

5. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

6. **Run on device/simulator**
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app on your phone

## 🏗️ Project Structure

```
movie_app/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── MovieCard.js    # Movie card component
│   │   ├── HeroMovie.js    # Featured movie hero section
│   │   ├── CategorySection.js # Movie category sections
│   │   ├── CastList.js     # Cast member list
│   │   └── SimilarMovies.js # Similar movies list
│   ├── context/            # React Context for state management
│   │   └── MovieContext.js # Favorites and app state
│   ├── screens/            # App screens
│   │   ├── HomeScreen.js   # Main home screen
│   │   ├── SearchScreen.js # Search and browse movies
│   │   ├── MovieDetailScreen.js # Movie details
│   │   └── FavoritesScreen.js # User favorites
│   └── services/           # API and external services
│       └── api.js          # TMDB API integration
├── App.js                  # Main app component
├── package.json            # Dependencies and scripts
├── app.json               # Expo configuration
└── babel.config.js        # Babel configuration
```

## 🎨 UI Components

### MovieCard
- Displays movie poster, title, year, and rating
- Optional favorite button
- Responsive grid layout

### HeroMovie
- Large featured movie display
- Backdrop image with overlay
- Movie information and play button

### CategorySection
- Horizontal scrolling movie lists
- Section headers with "View All" option
- Organized by movie categories

### CastList
- Horizontal scrolling cast members
- Profile images and character names
- Clean, compact design

## 🔧 Configuration

### API Configuration
The app uses TMDB API for movie data. Configure your API key in `src/services/api.js`:

```javascript
const API_KEY = 'your_tmdb_api_key_here';
```

### Theme Customization
The app uses a dark theme with Netflix-inspired colors. You can customize colors in the component styles:

- Primary: `#E50914` (Netflix Red)
- Background: `#0a0a0a` (Dark)
- Secondary Background: `#1a1a1a` (Lighter Dark)
- Text: `#fff` (White)
- Secondary Text: `#999` (Gray)

## 📱 Navigation

The app uses React Navigation with:
- **Bottom Tabs**: Home, Search, Favorites
- **Stack Navigation**: Movie details and nested screens
- **Tab Icons**: Ionicons for consistent iconography

## 💾 Data Management

- **Favorites**: Stored locally using AsyncStorage
- **API Data**: Fetched on-demand with caching
- **State Management**: React Context for global state

## 🚀 Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android emulator
- `npm run ios` - Run on iOS simulator
- `npm run web` - Run in web browser

## 📱 Platform Support

- ✅ iOS (iPhone & iPad)
- ✅ Android
- ✅ Web (with limitations)

## 🔍 Search Features

- **Real-time Search**: Instant results as you type
- **Category Tabs**: Browse by trending, popular, top-rated, upcoming
- **Search History**: Recent searches (can be implemented)
- **Advanced Filters**: Genre, year, rating (can be implemented)

## 🎬 Movie Information

Each movie displays:
- Title and release year
- Rating and vote count
- Runtime and genres
- Overview and cast
- Similar movies
- Trailer links (YouTube)

## 🛠️ Dependencies

### Core
- React Native & Expo
- React Navigation
- AsyncStorage

### UI & Icons
- React Native Vector Icons
- Expo Vector Icons

### API & Data
- Fetch API (built-in)
- TMDB Movie Database

## 🔮 Future Enhancements

- [ ] User authentication
- [ ] Watchlist functionality
- [ ] Movie reviews and ratings
- [ ] Offline mode with local storage
- [ ] Push notifications for new releases
- [ ] Social sharing features
- [ ] Advanced filtering options
- [ ] Movie recommendations
- [ ] Dark/Light theme toggle

## 🐛 Troubleshooting

### Common Issues

1. **API Key Error**
   - Ensure your TMDB API key is correctly set
   - Check API key permissions

2. **Image Loading Issues**
   - Verify internet connection
   - Check TMDB image URLs

3. **Navigation Errors**
   - Clear Metro bundler cache: `npx expo start --clear`
   - Restart development server

### Performance Tips

- Use React.memo for expensive components
- Implement image lazy loading
- Optimize API calls with debouncing
- Use FlatList for large lists

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section
2. Search existing issues
3. Create a new issue with detailed information

---

**Happy Movie Browsing! 🎬✨**
