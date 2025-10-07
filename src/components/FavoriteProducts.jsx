import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState([]);
  const [data, setData] = useState([]);

  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(savedFavorites);

    const allProducts = JSON.parse(localStorage.getItem("allProducts")) || [];
    setData(allProducts);
  }, []);

  const favoriteItems = data.filter((item) => favorites.includes(item.id));

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">❤️ Favorite Products</h1>

      {favoriteItems.length === 0 ? (
        <p>No favorites yet!</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {favoriteItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition"
            >
              <img
                src={item.images[0]}
                alt={item.title}
                className="w-full h-auto object-cover mb-3 rounded-lg"
              />
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-gray-500 mt-2">{item.description}</p>
            </div>
          ))}
        </div>
      )}

      <Link
  to="/"
  className="inline-block mt-6 text-indigo-600 hover:underline font-semibold"
>
  Back to Home
</Link>

    </div>
  );
};

export default FavoritesPage;
