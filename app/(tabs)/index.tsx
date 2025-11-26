import { Text, View } from "@/components/Themed";
import React, { useState } from "react";
import { Dimensions, ScrollView, StyleSheet } from "react-native";

import FavoriteVisualizer from "@/components/ForgottenFavorites";
import MiniPlayer from "@/components/MiniPlayer";
import SongPlayer from "@/components/SongPlayer";
import SongVisualizer, { Song } from "@/components/SongVisualizer";

import AlbumVisualizer from "@/components/Albums";
import albumsData from "../../assets/data/albums.json";
import forgottenFavorites from "../../assets/data/forgotten.json";
import data from "../../assets/data/songs.json";

const { width, height } = Dimensions.get("window");
const scaleW = width / 375;
const RF = (size: number) => size * scaleW;

export default function TabOneScreen() {
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isMinimized, setIsMinimized] = useState(false);

  const handleSongPress = (song: Song) => {
    setCurrentSong(song);
    setIsMinimized(false);
  };

  const handleClosePlayer = () => {
    setCurrentSong(null);
    setIsMinimized(false);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Quick Picks</Text>
        <SongVisualizer songs={data} onSongPress={handleSongPress} />

        <Text style={styles.title}>Forgotten Favorites</Text>
        <FavoriteVisualizer
          songs={forgottenFavorites}
          onSongPress={handleSongPress}
        />

        <Text style={styles.title}>Albums For You</Text>
        <AlbumVisualizer albums={albumsData} />
      </ScrollView>

      {currentSong && !isMinimized && (
        <SongPlayer
          song={currentSong}
          onClose={handleClosePlayer}
          onMinimize={() => setIsMinimized(true)}
        />
      )}

      {currentSong && isMinimized && (
        <MiniPlayer
          song={currentSong}
          onPress={() => setIsMinimized(false)}
          onClose={handleClosePlayer}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: "4%",
    paddingTop: height * 0.015,
    paddingBottom: height * 0.1,
  },
  title: {
    fontSize: RF(18),
    fontWeight: "bold",
    marginBottom: height * 0.01,
    marginTop: height * 0.015,
  },
});