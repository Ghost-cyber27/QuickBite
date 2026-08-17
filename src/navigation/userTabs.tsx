import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { UserType } from "../types/types";
import Home from "../screens/user/home";
import Cart from "../screens/user/cart";
import Profile from "../screens/user/profile";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../utils/color";

const Tab = createBottomTabNavigator<UserType>();

export const UserTabs = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: () => (
            <Ionicons name="home" size={24} color={`${COLORS.altColor}`} />
          ),
          tabBarActiveTintColor: `${COLORS.bgColor}`,
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="Cart"
        component={Cart}
        options={{
          tabBarIcon: () => (
            <Ionicons name="cart" size={24} color={`${COLORS.altColor}`} />
          ),
          tabBarActiveTintColor: `${COLORS.bgColor}`,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarIcon: () => (
            <Ionicons name="person" size={24} color={`${COLORS.altColor}`} />
          ),
          tabBarActiveTintColor: `${COLORS.bgColor}`,
        }}
      />
    </Tab.Navigator>
  );
};
