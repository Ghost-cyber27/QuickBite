Yes. For a food-delivery app, I would **not** make the restaurant relationship live only inside `items[]`. You want Firestore to make the common queries easy:

* User → their cart
* User → their orders
* Restaurant → orders containing their restaurant
* Restaurant → their menu
* Restaurant → their profile

A good structure is to make **users, restaurants, menu items, carts, and orders separate collections**.

## Recommended Firestore structure

```text
users/
  {userId}
    name
    email
    phone
    address
    role: "user"

restaurants/
  {restaurantId}
    name
    email
    phone
    address
    image
    role: "restaurant"
    isOpen: true

restaurants/{restaurantId}/menu/
  {menuItemId}
    name
    description
    price
    image
    category
    available: true

carts/
  {userId}
    userId
    restaurantId
    updatedAt

carts/{userId}/items/
  {menuItemId}
    name
    price
    quantity
    restaurantId
    restaurantName
    image

orders/
  {orderId}
    userId
    restaurantId
    restaurantName

    customer:
      name
      phone
      address

    items:
      - menuItemId
        name
        price
        quantity

    totalPrice
    paymentMethod
    status
    createdAt
```

### Why this works

The key thing is that **`restaurantId` should be stored directly on the cart and order**.

Don't rely on:

```ts
items[0].restaurantId
```

to figure out which restaurant an order belongs to.

Instead:

```ts
orders/{orderId}

{
  userId: "user123",
  restaurantId: "restaurant456",
  restaurantName: "The Place",

  items: [
    {
      menuItemId: "burger123",
      name: "Chicken Burger",
      price: 5000,
      quantity: 2
    }
  ],

  totalPrice: 10000,
  status: "pending"
}
```

Then your queries become extremely simple.

---

# 1. Users

I'd keep users separate from restaurants.

```text
users/
  user123
```

```ts
type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  role: "user";
};
```

Your Firebase Authentication user gives you the `uid`.

For example:

```ts
auth.currentUser?.uid
```

might be:

```text
user123
```

So you can retrieve:

```text
users/user123
```

---

# 2. Restaurants

Restaurants get their own collection.

```text
restaurants/
  restaurant456
```

```ts
type Restaurant = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  image: string;
  role: "restaurant";
  isOpen: boolean;
};
```

The restaurant's Firebase Auth `uid` can be used as its document ID:

```text
restaurants/{restaurantUid}
```

That's convenient because the restaurant can immediately access its own document.

---

# 3. Restaurant menu

I'd make menu items a **subcollection of the restaurant**.

```text
restaurants/
  restaurant456/
    name: "The Place"

    menu/
      burger123/
        name: "Chicken Burger"
        price: 5000

      pizza123/
        name: "Chicken Pizza"
        price: 8000
```

TypeScript:

```ts
type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  available: boolean;
};
```

This makes it easy to display a restaurant's menu:

```ts
collection(db, "restaurants", restaurantId, "menu")
```

---

# 4. User cart

This is where I'd make an important design decision.

I recommend:

```text
carts/
  {userId}/
    restaurantId
    updatedAt

    items/
      {menuItemId}
        name
        price
        quantity
        restaurantId
        restaurantName
        image
```

For example:

```text
carts/
  user123/
    restaurantId: "restaurant456"

    items/
      burger123/
        name: "Chicken Burger"
        price: 5000
        quantity: 2
        restaurantId: "restaurant456"
        restaurantName: "The Place"
```

Then getting the current user's cart is easy:

```ts
const cartRef = doc(db, "carts", userId);
```

And the cart items:

```ts
const itemsRef = collection(db, "carts", userId, "items");
```

### Why store `restaurantId` in the cart?

Because you probably want to enforce:

> A user can only have items from one restaurant in their cart at a time.

So when they try adding an item:

```ts
if (cart.restaurantId !== menuItem.restaurantId) {
  // Ask user if they want to clear existing cart
}
```

This is a very common pattern for food delivery apps.

---

# 5. Orders

This is the most important collection.

I'd make orders a **top-level collection**:

```text
orders/
  order789
```

rather than:

```text
users/
  user123/
    orders/
```

The reason is that you need to query orders from **both sides**.

The user needs:

> Show me my orders.

The restaurant needs:

> Show me orders for my restaurant.

A top-level `orders` collection makes both queries easy.

Example:

```text
orders/
  order789/
    userId: "user123"
    restaurantId: "restaurant456"
    restaurantName: "The Place"

    customer:
      name: "John"
      phone: "080..."
      address: "Lagos"

    items:
      - menuItemId: "burger123"
        name: "Chicken Burger"
        price: 5000
        quantity: 2

    totalPrice: 10000
    paymentMethod: "cash"
    status: "pending"
    createdAt: ...
```

TypeScript:

```ts
type OrderItem = {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
};

type Order = {
  id: string;
  userId: string;
  restaurantId: string;
  restaurantName: string;

  customer: {
    name: string;
    phone: string;
    address: string;
  };

  items: OrderItem[];

  totalPrice: number;
  paymentMethod: string;

  status:
    | "pending"
    | "accepted"
    | "preparing"
    | "ready"
    | "picked_up"
    | "delivered"
    | "cancelled";

  createdAt: Date;
};
```

---

# 6. Getting a user's orders

This becomes very simple.

```ts
const q = query(
  collection(db, "orders"),
  where("userId", "==", userId),
  orderBy("createdAt", "desc")
);

const snapshot = await getDocs(q);

const orders: Order[] = snapshot.docs.map((doc) => ({
  id: doc.id,
  ...doc.data(),
})) as Order[];
```

So if John is:

```text
user123
```

Firestore finds:

```text
orders/
  order1
    userId: "user123"

  order2
    userId: "user123"

  order3
    userId: "user999"
```

and returns `order1` and `order2`.

---

# 7. Getting a restaurant's orders

This is the other major advantage of this structure.

Suppose:

```text
restaurantId = restaurant456
```

You query:

```ts
const q = query(
  collection(db, "orders"),
  where("restaurantId", "==", restaurantId),
  orderBy("createdAt", "desc")
);

const snapshot = await getDocs(q);

const orders: Order[] = snapshot.docs.map((doc) => ({
  id: doc.id,
  ...doc.data(),
})) as Order[];
```

Now the restaurant gets **only its orders**.

You don't have to search through `items`.

You don't have to download every order and filter it on the phone.

Firestore does the filtering.

---

# 8. Restaurant dashboard

This gives you a nice restaurant dashboard.

For example:

```text
Restaurant: The Place

Orders
────────────────────────────

#1001
John
Chicken Burger × 2
₦10,000
Pending

[Accept]

────────────────────────────

#1002
Sarah
Chicken Pizza × 1
₦8,000
Preparing

[Mark Ready]
```

Your query is simply:

```ts
where("restaurantId", "==", restaurantId)
```

You can additionally filter by status:

```ts
const q = query(
  collection(db, "orders"),
  where("restaurantId", "==", restaurantId),
  where("status", "==", "pending")
);
```

---

# 9. Why duplicate `restaurantName`?

You might wonder why we have both:

```ts
restaurantId: "restaurant456"
restaurantName: "The Place"
```

The ID is the important relationship.

The name is a **snapshot**.

Imagine the restaurant changes its name from:

```text
The Place
```

to:

```text
The Place Lagos
```

You probably don't want old orders to suddenly change from:

```text
The Place
```

to:

```text
The Place Lagos
```

So when the order is created, copy the restaurant's current name into the order.

The same idea applies to:

```ts
customer: {
  name,
  phone,
  address
}
```

You want the order to represent what was true **when the order was placed**.

---

# 10. Don't store only references

You might be tempted to do this:

```ts
items: [
  {
    menuItemId: "burger123"
  }
]
```

and then fetch the menu item every time.

I wouldn't recommend that for orders.

Instead:

```ts
items: [
  {
    menuItemId: "burger123",
    name: "Chicken Burger",
    price: 5000,
    quantity: 2
  }
]
```

Why?

Because the restaurant might later change:

```text
Chicken Burger
₦5,000
```

to:

```text
Chicken Burger
₦7,000
```

The existing order should still say:

```text
Chicken Burger × 2
₦5,000 each
```

So **orders should contain a snapshot of the purchased items and their prices**.

---

# 11. Complete example

Your Firestore could ultimately look like this:

```text
users/
│
├── user123/
│   ├── name: "John"
│   ├── email: "john@email.com"
│   ├── phone: "080..."
│   ├── address: "Lagos"
│   └── role: "user"
│
└── user456/
    └── ...

restaurants/
│
├── restaurant123/
│   ├── name: "The Place"
│   ├── email: "theplace@email.com"
│   ├── phone: "080..."
│   ├── address: "Lekki"
│   ├── role: "restaurant"
│   └── isOpen: true
│
│   └── menu/
│       ├── burger123/
│       │   ├── name: "Chicken Burger"
│       │   ├── price: 5000
│       │   ├── category: "Burgers"
│       │   └── available: true
│       │
│       └── pizza123/
│           └── ...
│
└── restaurant456/
    └── ...

carts/
│
└── user123/
    ├── restaurantId: "restaurant123"
    ├── updatedAt: ...
    │
    └── items/
        └── burger123/
            ├── name: "Chicken Burger"
            ├── price: 5000
            ├── quantity: 2
            ├── restaurantId: "restaurant123"
            └── restaurantName: "The Place"

orders/
│
├── order123/
│   ├── userId: "user123"
│   ├── restaurantId: "restaurant123"
│   ├── restaurantName: "The Place"
│   │
│   ├── customer/
│   │   ├── name: "John"
│   │   ├── phone: "080..."
│   │   └── address: "Lagos"
│   │
│   ├── items/
│   │   └── [
│   │       {
│   │         menuItemId: "burger123",
│   │         name: "Chicken Burger",
│   │         price: 5000,
│   │         quantity: 2
│   │       }
│   │     ]
│   │
│   ├── totalPrice: 10000
│   ├── paymentMethod: "cash"
│   ├── status: "pending"
│   └── createdAt: ...
│
└── order456/
    └── ...
```

## The key relationships

Think of it like this:

```text
Firebase Auth
     │
     ├──────────────┐
     │              │
     ▼              ▼
   users        restaurants
     │              │
     │              └────── menu
     │
     └────── carts
     │
     │
     └────── orders ◄──── restaurantId
                  ◄──── userId
```

The **most important design decision** is:

```ts
Order.userId
Order.restaurantId
```

Those two fields let you efficiently query orders from either side.

So your app's two main queries become:

```ts
// USER
where("userId", "==", currentUser.uid)
```

and:

```ts
// RESTAURANT
where("restaurantId", "==", currentRestaurant.uid)
```

That's the structure I'd start with before building the React Native screens. It also sets you up nicely for **Firestore security rules**, where users can only read their own orders and restaurants can only read orders belonging to their restaurant.
----------------------------------------------------------------------------------------------------------


const [expandedId, setExpandedId] = useState(null);

const toggleCard = (id) => {
  setExpandedId(prev => (prev === id ? null : id));
};

<FlatList
  data={data}
  keyExtractor={(item) => item.id.toString()}
  renderItem={({ item }) => {
    const isExpanded = expandedId === item.id;

    return (
      <TouchableOpacity
        onPress={() => toggleCard(item.id)}
        style={styles.card}
      >
        <Text style={styles.title}>{item.title}</Text>

        {isExpanded && (
          <View>
            <Text>{item.description}</Text>
            <Text>More information here...</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  }}
/>