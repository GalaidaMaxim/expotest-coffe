import { View, Text, StyleSheet } from "react-native";
import { Main } from "../components/MainScreen";
import { coffee } from "../categories";

export const Macchiato = () => {
  return (
    <Main>
      <View>
        {coffee.macchiato.map((item) => (
          <View style={list.item}>
            <Text style={list.text}>{item}</Text>
          </View>
        ))}
      </View>
    </Main>
  );
};

const list = StyleSheet.create({
  item: {
    borderTopColor: "black",
    borderTopWidth: 2,
  },
  text: {
    fontSize: 40,
  },
});
