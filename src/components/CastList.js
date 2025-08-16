import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
} from "react-native";
import { getThumbnailUrl } from "../services/api";

const { width } = Dimensions.get("window");

export default function CastList({ cast }) {
  if (!cast || cast.length === 0) {
    return null;
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {cast.map((person) => (
        <View key={person.id} style={styles.castMember}>
          <Image
            source={{ uri: getThumbnailUrl(person.profile_path) }}
            style={styles.profileImage}
            resizeMode="cover"
          />
          <Text style={styles.actorName} numberOfLines={2}>
            {person.name}
          </Text>
          <Text style={styles.characterName} numberOfLines={2}>
            {person.character}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingLeft: 0,
  },
  castMember: {
    width: 100,
    marginRight: 15,
    alignItems: "center",
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#1a1a1a",
    marginBottom: 8,
  },
  actorName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
    textAlign: "center",
    marginBottom: 4,
    lineHeight: 18,
  },
  characterName: {
    fontSize: 12,
    color: "#999",
    textAlign: "center",
    lineHeight: 16,
  },
});
