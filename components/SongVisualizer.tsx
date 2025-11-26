import { Text, View } from "@/components/Themed";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

const { width, height } = Dimensions.get("window");
const scaleW = width / 375;
const RF = (size: number) => size * scaleW;

export interface Song {
  id: string;
  title: string;
  artist: string;
  coverImage: string;
  reproductions: number;
}

interface SongVisualizerProps {
  songs: Song[];
  onSongPress: (song: Song) => void;
}

const SongVisualizer: React.FC<SongVisualizerProps> = ({
  songs,
  onSongPress,
}) => {
  const pages: Song[][] = [];
  for (let i = 0; i < songs.length; i += 4) {
    pages.push(songs.slice(i, i + 4));
  }

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={styles.scroll}
        contentContainerStyle={styles.contentContainer}
      >
        {pages.map((pageSongs, pageIndex) => (
          <View key={pageIndex} style={styles.page}>
            {pageSongs.map((song) => (
              <TouchableOpacity
                key={song.id}
                style={styles.songCard}
                onPress={() => onSongPress(song)}
              >
                <View style={styles.coverWrapper}>
                  <Image
                    source={{ uri: song.coverImage }}
                    style={styles.coverImage}
                  />
                </View>

                <View style={styles.songInfo}>
                  <Text style={styles.songTitle} numberOfLines={1}>
                    {song.title}
                  </Text>
                  <Text style={styles.songArtist} numberOfLines={1}>
                    {song.artist}
                  </Text>
                  <Text style={styles.songReproductions}>
                    {song.reproductions} reproducciones
                  </Text>
                </View>

                <MaterialIcons name="more-vert" style={styles.moreIcon} />
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  scroll: {
    width: "100%",
  },
  contentContainer: {
    flexDirection: "row",
  },
  page: {
    width: width
  },
  songCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: height * 0.01,
    paddingHorizontal: "4%",
  },
  coverWrapper: {
    width: "18%",
    aspectRatio: 1,
    marginRight: "3%",
  },
  coverImage: {
    width: "100%",
    height: "100%",
    borderRadius: RF(4),
  },
  songInfo: {
    flex: 1,
    justifyContent: "center",
  },
  songTitle: {
    fontSize: RF(15),
    fontWeight: "bold",
  },
  songArtist: {
    fontSize: RF(12),
    opacity: 0.8,
  },
  songReproductions: {
    fontSize: RF(11),
    opacity: 0.7,
  },
  moreIcon: {
    marginLeft: "2%",
  },
});

export default SongVisualizer;