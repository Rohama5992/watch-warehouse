import { useState } from "react";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import { watches } from "../data/watches";

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter watches based on search and category
  const filteredWatches = watches.filter((watch) => {
    const matchesSearch = watch.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" ||
      (selectedCategory === "Luxury" && watch.price >= 1000) ||
      (selectedCategory === "Casual" && watch.price < 500) ||
      (selectedCategory === "Smart" && watch.name.toLowerCase().includes("watch")) ||
      (selectedCategory === "Sport" && watch.name.toLowerCase().includes("g-shock"));
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Explore Watches</h1>

      <div className="flex flex-col md:flex-row md:justify-between mb-4 gap-4">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <CategoryFilter selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
      </div>

      {filteredWatches.length > 0 ? (
        <ProductList watches={filteredWatches} />
      ) : (
        <p>No watches found matching your criteria.</p>
      )}
    </div>
  );
};

export default Products;