import { View, Text, Pressable } from "react-native";
import { StyleSheet } from "react-native";

function CategoryGridTile(props: { title: string; color: string; onPress: () => void }) {
  return (
    <View style={{ ...styles.gridItem, backgroundColor: props.color }}>
      <Pressable
        android_ripple={{ color: "#ccc" }}
        style={({ pressed }) => [
          styles.button,
          pressed ? styles.buttonPressed : null,
        ]}
        onPress={props.onPress}
      >
        <View style={styles.innerContainer}>
          <Text style={styles.title}>{props.title}</Text>
        </View>
      </Pressable>
    </View>
  );
}
export default CategoryGridTile;

const styles = StyleSheet.create({
  gridItem: {
    flex: 1,
    margin: 16,
    height: 150,
    borderRadius: 8,
    backgroundColor: "white",

    // Android shadow
    elevation: 4,

    // iOS shadow
    shadowColor: "black",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
  },
  button: {
    flex: 1,
    borderRadius: 8,
  },
  buttonPressed: {
    
    opacity: 0.25,
  },
  innerContainer: {
  flex: 1,
  padding: 16,
  justifyContent: "center",
  alignItems: "center",
},
  title: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});
