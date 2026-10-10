'use client'

import { useState } from "react";

const SortBar = () => {


    const [sort, setSort] = useState("popular");

  return (
    <div className="flex items-center justify-end mb-4">
      <label className="mr-2 text-sm text-gray-600">Sort by:</label>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
      >
        <option value="popular">Most Popular</option>
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
        <option value="rating">Top Rated</option>
      </select>
    </div>
  );
};

export default SortBar;