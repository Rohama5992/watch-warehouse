const SearchBar = ({searchTerm, setSearchTerm}) => {
  return (
    <input
      type="text"
      placeholder="Search watches..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="w-full md:w-1/3 p-2 border rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  )
}

export default SearchBar;