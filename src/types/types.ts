export type UserType = {
  Home: undefined;
  Cart: undefined; //{name: string, food: string};
  Profile: undefined;
};

export type RestuarantType = {
  Dashboard: undefined;
  PostMenu: undefined;
  Settings: undefined;
};

export type AuthType = {
  Login: undefined;
  Signup: undefined;
  ForgotPassword: undefined;
};

export type AppType = {
  UserTabs: undefined;
  MenuDetails: {
    id: string;
    name: string;
    price: number;
    description: string;
    restaurantName: string;
    restaurantId: string;
    image: string;
  };
  Checkout: undefined;
  Orders: undefined;
};

export type RestType = {
  RestTabs: undefined;
  MenuList: undefined;
};

export type RootNav = {
  Auth: undefined;
  UserTabs: undefined;
  RestTab: undefined; // Restuarant tab
};

export type Menu = {
  id: string;
  name: string;
  price: number;
  description: string;
  restaurantName: string;
  restaurantId: string;
  image: string;
};

export type CreateMenu = Omit<Menu, "id">;
// type Order = {
//   id: string;
//   name: string;
//   price: number;
//   quantity: number;
//   rest_name: string;
// };

// export type Orders = {
//   id: string;
//   buyer_name: string;
//   address: string;
//   item: Order[];
//   payment_method: string;
//   price: number;
// };

export type Carts = {
  id: string;
  description: string;
  image: string;
  price: number;
  name: string;
  quantity: number;
  restaurantName: string;
  restaurantId: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: "user" | "restaurant";
};

export type Restaurant = {
  id: string;
  name: string;
  email: string;
  role: "restaurant";
};

export type OrderItem = {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

export type Order = {
  id: string;
  userId: string;
  restaurantId: string;
  restaurantName: string;

  customer: {
    name: string;
    address: string;
  };

  items: OrderItem[];

  totalPrice: number;
  paymentMethod: "card" | "cash";

  status: "pending" | "accepted" | "cancelled";

  createdAt?: Date;
};

export type CreateOrder = Omit<Order, "id">;

export type CustomerOrder = {
  id: string;
  userId: string;
  name: string;
  price: number;
  description: string;
  restuarantName: string;
  image: string;
  status: "pending" | "accepted" | "cancelled";
  createdAt?: Date;
};

export type CreateCustomerOrder = Omit<CustomerOrder, "id">;
