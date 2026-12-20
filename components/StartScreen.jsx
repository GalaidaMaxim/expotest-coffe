import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Image,
  TouchableOpacity,
  Text,
  StyleSheet,
  TextInput,
} from "react-native";
import coffeCover from "../assets/cofecover.png";
import { useNavigation } from "@react-navigation/native";

export const StartScreen = () => {
  const naviagetion = useNavigation();

  const onStart = () => {
    naviagetion.replace("main");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Image style={styles.imageStyle} source={coffeCover} />
        <View style={styles.content}>
          <Text style={styles.title}>
            Fall in Love with Coffee in Blissful Delight!
          </Text>
          <Text style={styles.subtitle}>
            Welcome to our cozy coffee corner, where every cup is a delightful
            for you.
          </Text>
          <TextInput />
          <TextInput />

          <TouchableOpacity onPress={onStart} style={styles.button}>
            <Text style={styles.buttonText}>Log in</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "black",
    flex: 1,
  },
  imageStyle: {
    position: "absolute",
    top: -420,
    width: "100%",
    resizeMode: "contain",
    zIndex: 3,
  },
  content: {
    marginTop: 400,
    position: "relative",
    zIndex: 10,
    alignItems: "center",
  },
  title: {
    color: "#ffffff",
    fontFamily: "SoraSemiBold",
    fontSize: 32,
    width: "90%",
    textAlign: "center",
    lineHeight: 48,
  },
  subtitle: {
    color: "#ffffff",
    fontFamily: "SoraRegular",
    width: "90%",
    textAlign: "center",
    lineHeight: 21,
    marginTop: 10,
  },

  button: {
    backgroundColor: "#c67c4e",
    height: 56,
    width: "90%",
    borderRadius: 16,
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontFamily: "SoraSemiBold",
    fontSize: 16,
    color: "#ffffff",
  },
  input: {},
});
