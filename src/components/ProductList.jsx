import ProductRow from "./ProductRow";

export default function ProductList({ products, addToCart }) {
  return (
    <>
      <h2>Products List</h2>

      <table>
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <ProductRow
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </tbody>
      </table>
    </>
  );
}