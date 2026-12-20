import { useFonts } from "expo-font";
import sora_semi_bold from "./assets/fonts/Sora/Sora-SemiBold.ttf";
import sora_regular from "./assets/fonts/Sora/Sora-Regular.ttf";
import { StartScreen } from "./components/StartScreen";
import { AllCoffe } from "./pages/AllCoffe";
import { Macchiato } from "./pages/Machiato";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";

const MainStack = createNativeStackNavigator();
const CoffeStack = createNativeStackNavigator();

const CoffeNavigation = () => {
  return (
    <CoffeStack.Navigator
      initialRouteName="allCoffe"
      screenOptions={{ headerShown: false }}
    >
      <CoffeStack.Screen name="allCoffe" component={AllCoffe} />
      <CoffeStack.Screen name="macchiato" component={Macchiato} />
    </CoffeStack.Navigator>
  );
};

export default function App() {
  const [fontloaded] = useFonts({
    SoraSemiBold: sora_semi_bold,
    SoraRegular: sora_regular,
  });
  if (!fontloaded) {
    return null;
  }

  return (
    <NavigationContainer>
      <MainStack.Navigator
        initialRouteName="startScreen"
        screenOptions={{ headerShown: false }}
      >
        <MainStack.Screen name="startScreen" component={StartScreen} />
        <MainStack.Screen name="main" component={CoffeNavigation} />
      </MainStack.Navigator>
    </NavigationContainer>
  );
}
