
import ProductCard from "./ProductCard";

function ProductList() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      description: "Powerful laptop for work",
      price: 7500,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
    },
    {
      id: 2,
      name: "Headphones",
      description: "High quality wireless sound",
      price: 850,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
      id: 3,
      name: "Smart Watch",
      description: "Smart watch for everyday use",
      price: 1200,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
      id: 4,
      name: "Camera",
      description: "Capture your best moments",
      price: 3200,
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
    }
  ];

  return (
    <section className="products-section" id="products">
      <h2>Our Products</h2>

      <div className="product-list">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
