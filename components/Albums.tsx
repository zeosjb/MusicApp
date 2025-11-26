import { Text } from "@/components/Themed";
import React from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

interface Album {
  id: string;
  title: string;
  artist: string;
  coverImage: string;
}

interface Props {
  albums: Album[];
}

const { width, height } = Dimensions.get("window");
const scaleW = width / 375;
const RF = (size: number) => size * scaleW;

const AlbumVisualizer: React.FC<Props> = ({ albums }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {albums.map((album) => (
        <TouchableOpacity key={album.id} style={styles.card}>
          <Image source={{ uri: album.coverImage }} style={styles.coverImage} />

          <Text style={styles.albumTitle} numberOfLines={1}>
            {album.title}
          </Text>

          <Text style={styles.artist} numberOfLines={1}>
            {album.artist}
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
    width: width * 0.32,
    marginRight: width * 0.04,
  },

  coverImage: {
    width: "100%",
    aspectRatio: 0.75,
    borderRadius: RF(10),
    marginBottom: height * 0.008,
  },

  albumTitle: {
    fontSize: RF(14),
    fontWeight: "bold",
  },

  artist: {
    fontSize: RF(12),
    opacity: 0.7,
  },
});

export default AlbumVisualizer;