export default function ProductRow({ product, addToCart }) {
  return (
    <tr>
      <td>{product.name}</td>
      <td>${product.price}</td>
      <td>
        <button
          className="add-btn"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </td>
    </tr>
  );
}