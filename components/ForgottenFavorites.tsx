import { Text } from "@/components/Themed";
import React from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Song } from "./SongVisualizer";

const { width, height } = Dimensions.get("window");
const scaleW = width / 375;
const RF = (size: number) => size * scaleW;

interface Props {
  songs: Song[];
  onSongPress: (song: Song) => void;
}

const FavoriteVisualizer: React.FC<Props> = ({ songs, onSongPress }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {songs.map((song) => (
        <TouchableOpacity
          key={song.id}
          style={styles.card}
          onPress={() => onSongPress(song)}
        >
          <Image source={{ uri: song.coverImage }} style={styles.coverImage} />

          <Text style={styles.songTitle} numberOfLines={1}>
            {song.title}
          </Text>

          <Text style={styles.artist} numberOfLines={1}>
            {song.artist}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingBottom: height * 0.015,
  },
  card: {
    width: width * 0.28,
    marginRight: width * 0.035,
  },
  coverImage: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: RF(10),
    marginBottom: height * 0.007,
  },
  songTitle: {
    fontSize: RF(13),
    fontWeight: "bold",
  },
  artist: {
    fontSize: RF(11),
    opacity: 0.7,
  },
});

export default FavoriteVisualizer;