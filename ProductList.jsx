import ProductCard from "./ProductCard";

const ProductList = ({ watches }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {watches.map((watch) => (
        <ProductCard key={watch.id} watch={watch} />
      ))}
    </div>
  );
};

export default ProductList;