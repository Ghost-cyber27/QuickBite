import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { RestuarantType } from "../types/types";
import Dashboard from "../screens/restaurant/dashboard";
import PostMenu from "../screens/restaurant/menu";
import Settings from "../screens/restaurant/settings";
import { Ionicons, Entypo } from "@expo/vector-icons";
import { COLORS } from "../utils/color";

const Tab = createBottomTabNavigator<RestuarantType>();

export const RestTabs = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Dashboard"
        component={Dashboard}
        options={{
          tabBarIcon: () => (
            <Entypo name="shop" size={24} color={`${COLORS.bgColor}`} />
          ),
          tabBarActiveTintColor: `${COLORS.bgColor}`,
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="PostMenu"
        component={PostMenu}
        options={{
          tabBarIcon: () => (
            <Entypo name="list" size={24} color={`${COLORS.bgColor}`} />
          ),
          tabBarActiveTintColor: `${COLORS.bgColor}`,
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Settings"
        component={Settings}
        options={{
          tabBarIcon: () => (
            <Ionicons name="settings" size={24} color={`${COLORS.bgColor}`} />
          ),
          tabBarActiveTintColor: `${COLORS.bgColor}`,
        }}
      />
    </Tab.Navigator>
  );
};
