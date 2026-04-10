import { View, Text, Pressable, Image, StyleSheet } from "react-native";

type Props = {
  title: string;
  imageUrl: string;
  duration: number;
  complexity: string;
  affordability: string;
  onPress: () => void;
};

export default function MealItem({
  title,
  imageUrl,
  duration,
  complexity,
  affordability,
  onPress,
}: Props) {
  return (
    <View style={styles.outerContainer}>
      <Pressable
        onPress={onPress}
        android_ripple={{ color: "#ccc" }}
        style={({ pressed }) => (pressed ? styles.pressed : null)}
      >
        <View style={styles.innerContainer}>
          {/* IMAGE */}
          <Image source={{ uri: imageUrl }} style={styles.image} />

          {/* TITLE */}
          <Text style={styles.title}>{title}</Text>

          {/* DETAILS */}
          <View style={styles.details}>
            <Text style={styles.detailItem}>{duration}m</Text>
            <Text style={styles.detailItem}>{complexity.toUpperCase()}</Text>
            <Text style={styles.detailItem}>{affordability.toUpperCase()}</Text>
          </View>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    margin: 16,
    borderRadius: 12,
    overflow: "hidden", // needed for ripple clipping
    backgroundColor: "white",

    // iOS shadow
    shadowColor: "black",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,

    // Android shadow
    elevation: 5,
  },

  innerContainer: {
    borderRadius: 12,
    overflow: "hidden",
  },

  pressed: {
    opacity: 0.5,
  },

  image: {
    width: "100%",
    height: 200,
  },

  title: {
    fontWeight: "bold",
    fontSize: 18,
    textAlign: "center",
    margin: 8,
  },

  details: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 12,
  },

  detailItem: {
    marginHorizontal: 6,
    fontSize: 12,
  },
});