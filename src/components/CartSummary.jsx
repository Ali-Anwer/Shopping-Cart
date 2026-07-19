export default function CartSummary({ cart, clearCart }) {
  const totalItems = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  const grandTotal = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  return (
    <div className="summary">
      <h3>Total Items: {totalItems}</h3>

      <h3>Grand Total: ${grandTotal}</h3>

      <button
        className="clear-btn"
        onClick={clearCart}
        disabled={cart.length === 0}
      >
        Clear Cart
      </button>
    </div>
  );
}