
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div>
      <Header />

      <main id="home">
        <div className="welcome">
          <h1>Welcome to Product Catalog</h1>
          <p>Discover our amazing collection of products.</p>
        </div>

        <ProductList />
      </main>

      <Footer />
    </div>
  );
}

export default App;
