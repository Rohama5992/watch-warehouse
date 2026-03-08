const categories = ["All", "Luxury", "Casual", "Smart", "Sport"];

const CategoryFilter = ({selectedCategory, setSelectedCategory}) => {
  return (
    <div className="flex gap-4 mb-4">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setSelectedCategory(cat)}
          className={`px-4 py-2 rounded ${
            selectedCategory === cat ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter;