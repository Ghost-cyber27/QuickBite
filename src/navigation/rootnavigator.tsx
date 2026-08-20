import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { RootNav, AuthType, AppType, RestType } from "../types/types";
import Login from "../screens/auth/login";
import Signup from "../screens/auth/signup";
import ForgotPassword from "../screens/auth/forgotpassword";
import { UserTabs } from "./userTabs";
import { RestTabs } from "./restuarantTabs";
import { MenuList } from "../screens/restaurant/menulist";
import { Orders } from "../screens/user/orders";
import MenuDetails from "../screens/user/menuDetails";
import RestuarantProfile from "../screens/user/restuarantProfile";
import Checkout from "../screens/user/checkout";
import { useAuth } from "../service/AuthContext";

const Auth = createNativeStackNavigator<AuthType>();
const App = createNativeStackNavigator<AppType>();
const Rest = createNativeStackNavigator<RestType>();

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

const AppStack = () => {
  return (
    <App.Navigator>
      <App.Screen
        name="UserTabs"
        component={UserTabs}
        options={{ headerShown: false }}
      />
      <App.Screen
        name="MenuDetails"
        component={MenuDetails}
        options={{ headerTitle: "Menu Details" }}
      />
      <App.Screen name="Checkout" component={Checkout} />
      <App.Screen name="Orders" component={Orders} />
    </App.Navigator>
  );
};

const RestStack = () => {
  return (
    <Rest.Navigator>
      <Rest.Screen
        name="RestTabs"
        component={RestTabs}
        options={{ headerShown: false }}
      />
      <Rest.Screen
        name="MenuList"
        component={MenuList}
        options={{ headerTitle: "My Menu" }}
      />
    </Rest.Navigator>
  );
};

export const RootNavigation = () => {
  const { user, role } = useAuth();
  return (
    <NavigationContainer>
      {user && role == "user" ? (
        <AppStack />
      ) : user && role == "restaurant" ? (
        <RestStack />
      ) : (
        <AuthStack />
      )}
    </NavigationContainer>
  );
};
