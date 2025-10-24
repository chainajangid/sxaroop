export function getCartItems() {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem("cartItems") || "[]");
}

export function addToCart(product) {
  const currentCart = getCartItems();
  const existing = currentCart.find((item) => item.id === product.id);
  if (!existing) {
    currentCart.push(product);
    localStorage.setItem("cartItems", JSON.stringify(currentCart));
  }
}

export function removeFromCart(id) {
  const currentCart = getCartItems().filter((item) => item.id !== id);
  localStorage.setItem("cartItems", JSON.stringify(currentCart));
}

export function clearCart() {
  localStorage.removeItem("cartItems");
}
