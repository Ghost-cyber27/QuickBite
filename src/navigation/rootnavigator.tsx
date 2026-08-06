import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { RootNav, AuthType } from "../types/types";
import Login from "../screens/auth/login";
import Signup from "../screens/auth/signup";
import ForgotPassword from "../screens/auth/forgotpassword";

const Auth = createNativeStackNavigator<AuthType>();

const AuthStack = () => {
  return (
    <Auth.Navigator>
      <Auth.Screen
        name="Login"
        component={Login}
        options={{ headerShown: false }}
      />
      <Auth.Screen
        name="Signup"
        component={Signup}
        options={{ headerShown: false }}
      />
      <Auth.Screen
        name="ForgotPassword"
        component={ForgotPassword}
        options={{ headerTitle: "" }}
      />
    </Auth.Navigator>
  );
};

export const RootNavigation = () => {
  return (
    <NavigationContainer>
      <AuthStack />
    </NavigationContainer>
  );
};
