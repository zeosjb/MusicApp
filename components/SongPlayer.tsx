import { Text, View } from "@/components/Themed";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React from "react";
import { Dimensions, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Song } from "./SongVisualizer";

const { width, height } = Dimensions.get("window");
const scaleW = width / 375;
const RF = (size: number) => size * scaleW;

interface SongPlayerProps {
  song: Song;
  onClose: () => void;
  onMinimize: () => void;
}

const SongPlayer: React.FC<SongPlayerProps> = ({
  song,
  onClose,
  onMinimize,
}) => {
  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onMinimize}>
            <MaterialIcons name="expand-more" size={RF(22)} />
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={1}>
            Reproduciendo
          </Text>
          <TouchableOpacity onPress={onClose}>
            <MaterialIcons name="close" size={RF(22)} />
          </TouchableOpacity>
        </View>

        <View style={styles.coverWrapper}>
          <Image source={{ uri: song.coverImage }} style={styles.coverImage} />
        </View>

        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={2}>
            {song.title}
          </Text>
          <Text style={styles.artist} numberOfLines={1}>
            {song.artist}
          </Text>
        </View>

        <View style={styles.controls}>
          <MaterialIcons name="skip-previous" size={RF(28)} />
          <MaterialIcons name="play-arrow" size={RF(36)} />
          <MaterialIcons name="skip-next" size={RF(28)} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 999,
    backgroundColor: "white",
    justifyContent: "flex-start",
  },
  card: {
    flex: 1,
    paddingHorizontal: "5%",
    paddingTop: height * 0.06,
    paddingBottom: height * 0.03,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: height * 0.015,
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontWeight: "bold",
    fontSize: RF(15),
  },
  coverWrapper: {
    width: "80%",
    alignSelf: "center",
    aspectRatio: 1,
    marginBottom: height * 0.02,
  },
  coverImage: {
    width: "100%",
    height: "100%",
    borderRadius: RF(12),
  },
  info: {
    alignItems: "center",
    marginBottom: height * 0.02,
  },
  title: {
    fontSize: RF(18),
    fontWeight: "bold",
    textAlign: "center",
  },
  artist: {
    fontSize: RF(14),
    opacity: 0.8,
  },
  controls: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    marginTop: height * 0.015,
  },
});

export default SongPlayer;