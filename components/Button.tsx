import { View, Text, StyleSheet, Pressable } from "react-native";
import React, { useMemo } from "react";
import { FontAwesome } from "@expo/vector-icons";

type ButtonProps = {
  label: string;
  theme?: "primary";
  onPress?: () => void;
};

export default function Button(props: ButtonProps) {
  const { label, theme, onPress } = props;
  const dynamicContainer = useMemo(() => {
    if (theme) return [styles.buttonContainer, styles.themedContainer];
    return styles.buttonContainer;
  }, [theme]);

  const dynamicBtn = useMemo(() => {
    if (theme) return [styles.button, styles.themedBtn];
    return styles.button;
  }, [theme]);

  const dynamicText = useMemo(() => {
    if (theme) return [styles.buttonLabel, styles.themedTxt];
    return styles.buttonLabel;
  }, [theme]);

  return (
    <View style={dynamicContainer}>
      <Pressable style={dynamicBtn} onPress={onPress}>
        {theme && (
          <FontAwesome
            name="picture-o"
            size={18}
            color={"25292e"}
            style={styles.buttonIcon}
          />
        )}
        <Text style={dynamicText}>{label}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    width: 320,
    height: 68,
    marginHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    padding: 3,
  },
  button: {
    borderRadius: 10,
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  buttonIcon: {
    paddingRight: 8,
  },
  buttonLabel: {
    color: "#fff",
    fontSize: 16,
  },
  themedContainer: {
    borderWidth: 4,
    borderColor: "#ffd33d",
    borderRadius: 18,
  },
  themedBtn: {
    backgroundColor: "#fff",
  },
  themedTxt: {
    color: "#25292e",
  },
});
