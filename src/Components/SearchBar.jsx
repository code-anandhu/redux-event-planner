const SearchBar = () => {
  return (
    <div className="flex justify-center py-6">
      <input
        type="text"
        placeholder="🔍 Search events..."
        className="w-full md:w-1/2 p-3 rounded-lg border border-gray-600 bg-gray-800 text-white focus:ring-2 focus:ring-amber-400 outline-none"
      />
    </div>
  );
};

export default SearchBar;
