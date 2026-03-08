import { useCallback, useMemo, useState } from "react";
import ProductList from "./ProductList";
import products from "./data.json";

const App = () => {
  const [count, setCount] = useState(0);
  const [msg, setMsg] = useState("Not Selected");
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search]);

  const handleClick = useCallback((item) => {
    setMsg(`${item} is selected..!`);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-2xl font-bold text-center mb-4">
          React Search Optimization
        </h1>

        {/* Counter */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">
            Counter: <span className="text-blue-600">{count}</span>
          </h2>

          <button
            onClick={() => setCount(count + 1)}
            className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 active:scale-95 transition"
          >
            Increment
          </button>
        </div>

        {/* Search */}
        <input
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-lg px-4 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Product List */}
        <ProductList products={filteredProducts} onClick={handleClick} />

        {/* Selected Message */}
        <div className="mt-6 text-center text-lg font-medium text-green-600">
          {msg}
        </div>
      </div>
    </div>
  );
};

export default App;
