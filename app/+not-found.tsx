import { StyleSheet, Text, View } from "react-native";
import React, { Component } from "react";
import { Link, Stack } from "expo-router";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Oops! Not Found" }}></Stack.Screen>
      <View style={styles.container}>
        <Link href={"/"} style={styles.text}>
          Go back to Home screen!
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#25292e",
  },
  text: {
    color: "#fff",
    fontSize: 20,
    textDecorationLine: "underline",
  },
});
