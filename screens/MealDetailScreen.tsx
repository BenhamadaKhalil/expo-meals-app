import { View, Text, Image, StyleSheet, ScrollView, Button, Pressable } from "react-native";
import { MEALS } from "../data/dummy-data";
import { useLayoutEffect } from "react";
import { ScreenStackHeaderRightView } from "react-native-screens";
import Ionicon from "@expo/vector-icons/Ionicons";

export default function MealDetail({ route, navigation }: any) {
  const mealId = route.params.mealId;
  const selectedMeal = MEALS.find((meal) => meal.id === mealId);
  const mealTitle = selectedMeal ? selectedMeal.title : "Meal Detail";
  useLayoutEffect(() => {
    navigation.setOptions({
      title: mealTitle,
      headerRight: () => <Pressable style={({ pressed }) => pressed ? {opacity: 0.7} : null}>
        <Ionicon name="star" size={24} style={{ color: "black", paddingLeft: 5 }} />
        </Pressable>,
    });
  }, [navigation, mealTitle]);
  if (!selectedMeal) {
    return (
      <View style={styles.fallback}>
        <Text>Meal not found!</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.root}>
      {/* IMAGE */}
      <Image source={{ uri: selectedMeal.imageUrl }} style={styles.image} />

      {/* TITLE */}
      <Text style={styles.title}>{selectedMeal.title}</Text>

      {/* DETAILS ROW */}
      <View style={styles.detailsContainer}>
        <Text style={styles.detail}>{selectedMeal.duration}m</Text>
        <Text style={styles.detail}>
          {selectedMeal.complexity.toUpperCase()}
        </Text>
        <Text style={styles.detail}>
          {selectedMeal.affordability.toUpperCase()}
        </Text>
      </View>

      {/* INGREDIENTS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ingredients</Text>
        {selectedMeal.ingredients.map((ingredient, index) => (
          <Text key={index} style={styles.listItem}>
            • {ingredient}
          </Text>
        ))}
      </View>

      {/* STEPS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Steps</Text>
        {selectedMeal.steps.map((step, index) => (
          <Text key={index} style={styles.listItem}>
            {index + 1}. {step}
          </Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#fff",
  },

  fallback: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: "100%",
    height: 250,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 12,
  },

  detailsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 16,
  },

  detail: {
    marginHorizontal: 6,
    fontSize: 12,
    fontWeight: "500",
  },

  section: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },

  listItem: {
    fontSize: 14,
    marginVertical: 2,
    lineHeight: 20,
  },
});