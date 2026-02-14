import { createNativeStackNavigator } from "@react-navigation/native-stack";
import DashboardScreen from "../screens/DashboardScreen";
import CreateDecisionScreen from "../screens/CreateDecisionScreen";
import EditDecisionScreen from "../screens/EditDecisionScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Dashboard" component={DashboardScreen} />
      <Stack.Screen name="Create" component={CreateDecisionScreen} />
      <Stack.Screen name="Edit" component={EditDecisionScreen} />
    </Stack.Navigator>
  );
}
