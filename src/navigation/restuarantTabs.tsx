import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { RestuarantType } from "../types/types";
import Dashboard from "../screens/restuarant/dashboard";
import Settings from "../screens/restuarant/settings";

const Tab = createBottomTabNavigator<RestuarantType>();

export const RestTabs = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Dashboard" component={Dashboard} />
      <Tab.Screen name="Settings" component={Settings} />
    </Tab.Navigator>
  );
};
