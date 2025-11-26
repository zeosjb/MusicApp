import { Text, View } from "@/components/Themed";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React from "react";
import { Dimensions, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Song } from "./SongVisualizer";

const { width, height } = Dimensions.get("window");
const scaleW = width / 375;
const RF = (size: number) => size * scaleW;

interface MiniPlayerProps {
  song: Song;
  onPress: () => void;
  onClose: () => void;
}

const MiniPlayer: React.FC<MiniPlayerProps> = ({ song, onPress, onClose }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.coverWrapper}>
        <Image source={{ uri: song.coverImage }} style={styles.coverImage} />
      </View>

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {song.title}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {song.artist}
        </Text>
      </View>

      <TouchableOpacity>
        <MaterialIcons name="play-arrow" size={RF(24)} />
      </TouchableOpacity>

      <TouchableOpacity onPress={onClose}>
        <MaterialIcons name="close" size={RF(22)} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: "4%",
    paddingVertical: height * 0.012,
  },
  coverWrapper: {
    width: "12%",
    aspectRatio: 1,
    marginRight: "3%",
  },
  coverImage: {
    width: "100%",
    height: "100%",
    borderRadius: RF(4),
  },
  info: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: RF(13),
    fontWeight: "bold",
  },
  artist: {
    fontSize: RF(11),
    opacity: 0.8,
  },
});

export default MiniPlayer;