import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import CartSummary from "./components/CartSummary";

function App() {
  
  const products = [
    { id: 1, name: "Apple", price: 10 },
    { id: 2, name: "Orange", price: 15 },
    { id: 3, name: "Banana", price: 20 },
    { id: 4, name: "Mango", price: 25 },
    { id: 5, name: "Grapes", price: 30 },
  ];

  const [cart, setCart] = useState([]);

  // Add Product
  function addToCart(product) {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  // Increase Quantity
  function increaseQuantity(id) {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  // Decrease Quantity
  function decreaseQuantity(id) {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  // Remove Item
  function removeItem(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  // Clear Cart
  function clearCart() {
    setCart([]);
  }

  return (
    <div className="container">
      <Header />

      <ProductList
        products={products}
        addToCart={addToCart}
      />

       <Cart
      cart={cart}
      increaseQuantity={increaseQuantity}
      decreaseQuantity={decreaseQuantity}
      removeItem={removeItem}
    />

    <CartSummary
      cart={cart}
      clearCart={clearCart}
    />
    </div>
  );
}

export default App;