import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { UserType } from "../types/types";
import Home from "../screens/user/home";
import Cart from "../screens/user/cart";
import Profile from "../screens/user/profile";

const Tab = createBottomTabNavigator<UserType>();

export const UserTabs = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen 
      name="Home" component={Home} options={{ tabBarIcon: () => < }} />
      <Tab.Screen name="Cart" component={Cart} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
};
