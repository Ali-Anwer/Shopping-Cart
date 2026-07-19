import CartRow from "./CartRow";

export default function Cart({
  cart,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
}) {
  return (
    <>
      <h2>Shopping Cart</h2>

      <table>
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {cart.length === 0 ? (
            <tr>
              <td colSpan="5">Cart is Empty</td>
            </tr>
          ) : (
            cart.map((item) => (
              <CartRow
                key={item.id}
                item={item}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                removeItem={removeItem}
              />
            ))
          )}
        </tbody>
      </table>
    </>
  );
}