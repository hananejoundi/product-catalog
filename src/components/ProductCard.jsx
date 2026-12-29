
function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
      />

      <div className="product-info">
        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <h4>{product.price} DH</h4>

        <button>View Product</button>
      </div>
    </div>
  );
}

export default ProductCard;
