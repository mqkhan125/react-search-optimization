import { memo } from "react";

const ProductList = ({ products, onClick }) => {
  console.log("ProductList re-rendered");

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">
        Products ({products.length})
      </h2>

      <div className="h-64 overflow-y-auto border rounded-lg p-3 bg-gray-50 space-y-2">
        {products?.map((p, i) => (
          <div
            key={i}
            className="flex justify-between items-center bg-white border rounded-lg px-3 py-2 shadow-sm hover:bg-gray-100 transition"
          >
            <span className="text-sm">
              {i}. {p.name}
            </span>

            <button
              onClick={() => onClick(p.name)}
              className="bg-black text-white px-3 py-1 rounded-md text-sm hover:bg-gray-800 active:scale-95 transition"
            >
              Select
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(ProductList);
