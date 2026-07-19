export default function CartRow({
  item,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
}) {
  return (
    <tr>
      <td>{item.name}</td>

      <td>${item.price}</td>

      <td>{item.quantity}</td>

      <td>${item.price * item.quantity}</td>

      <td>
        <button
          className="plus-btn"
          onClick={() => increaseQuantity(item.id)}
        >
          +
        </button>

        <button
          className="minus-btn"
          onClick={() => decreaseQuantity(item.id)}
        >
          -
        </button>

        <button
          className="remove-btn"
          onClick={() => removeItem(item.id)}
        >
          Remove
        </button>
      </td>
    </tr>
  );
}