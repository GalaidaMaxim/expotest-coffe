import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useRoute } from "@react-navigation/native";

export const Main = ({ children }) => {
  const navigation = useNavigation();
  const route = useRoute();

  return (
    <View style={styles.container}>
      <ScrollView style={styles.main}>
        <View style={styles.blackViev}>
          <Text style={styles.location}>Location</Text>
          <Text style={styles.locationVlue}>Bilzen, Tanjungbalai</Text>
          <View style={styles.inputCover}>
            <TextInput style={styles.input} placeholder="Input" />
            <View style={styles.serchButton}></View>
          </View>
          <View style={styles.titleBlock}></View>
        </View>
        <ScrollView horizontal={true}>
          <View style={styles.categoryList}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("main", { screen: "allCoffe" })
              }
              style={[
                styles.coffeNavButton,
                route.name === "allCoffe" && styles.activeButton,
              ]}
            >
              <Text style={styles.coffeNavText}>All coffe</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("main", { screen: "macchiato" })
              }
              style={[
                styles.coffeNavButton,
                route.name === "macchiato" && styles.activeButton,
              ]}
            >
              <Text style={styles.coffeNavText}>Machiato</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.coffeNavButton}>
              <Text style={styles.coffeNavText}>Late</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.coffeNavButton}>
              <Text style={styles.coffeNavText}>Americano</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
        {children}
      </ScrollView>
      <View style={styles.nav}>
        <Text>Навігація</Text>
      </View>
    </View>
  );
};
// linear-gradient(225deg, #111111 0%, #313131 100%)

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  main: {
    height: "85%",
  },
  nav: {
    backgroundColor: "gray",
    height: "12%",
  },
  blackViev: {
    height: 350,
    backgroundImage: "linear-gradient(225deg, #111111 0%, #313131 100%)",
    paddingTop: 100,
    alignItems: "center",
    position: "relative",
    marginBottom: 90,
  },
  location: {
    width: "90%",
    color: "#a2a2a2",
    fontFamily: "SoraRegular",
  },
  locationVlue: {
    marginTop: 10,
    width: "90%",
    fontFamily: "SoraSemiBold",
    color: "#d8d8d8",
    fontSize: 14,
  },
  inputCover: {
    flexDirection: "row",
    width: "90%",
    gap: 20,
    marginTop: 30,
  },
  input: {
    borderRadius: 12,
    backgroundColor: "#2a2a2a",
    flex: 1,
  },
  serchButton: {
    width: 52,
    height: 52,
    backgroundColor: "#c67c4e",
    borderRadius: 12,
  },
  titleBlock: {
    width: "90%",
    backgroundColor: "#c67c4e",
    height: 140,
    borderRadius: 16,
    position: "absolute",
    bottom: -70,
  },

  categoryList: {
    paddingLeft: 20,
    gap: 50,
    flexDirection: "row",
  },

  coffeNavButton: {
    borderRadius: 6,
    padding: 5,
    paddingLeft: 20,
    paddingRight: 20,
  },

  activeButton: {
    backgroundColor: "#c67c4e",
  },
  coffeNavText: {
    fontFamily: "SoraRegular",
  },
});
