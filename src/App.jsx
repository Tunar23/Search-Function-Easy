import React, { useEffect, useState } from "react";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const Api = [
        {
          id: 1,
          title: "Essence Mascara Lash Princess",
          description:
            "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
          category: "beauty",
          images: [
            "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
          ],
        },
        {
          id: 2,
          title: "Eyeshadow Palette with Mirror",
          description:
            "The Eyeshadow Palette with Mirror offers a versatile range of eyeshadow shades for creating stunning eye looks. With a built-in mirror, it's convenient for on-the-go makeup application.",
          category: "beauty",
          images: [
            "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp",
          ],
        },
        {
          id: 3,
          title: "Powder Canister",
          description:
            "The Powder Canister is a finely milled setting powder designed to set makeup and control shine. With a lightweight and translucent formula, it provides a smooth and matte finish.",
          category: "beauty",
          images: [
            "https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp",
          ],
        },
        {
          id: 4,
          title: "Red Lipstick",
          description:
            "The Red Lipstick is a classic and bold choice for adding a pop of color to your lips. With a creamy and pigmented formula, it provides a vibrant and long-lasting finish.",
          category: "beauty",
          images: [
            "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp",
          ],
        },
        {
          id: 5,
          title: "Red Nail Polish",
          description:
            "The Red Nail Polish offers a rich and glossy red hue for vibrant and polished nails. With a quick-drying formula, it provides a salon-quality finish at home.",
          category: "beauty",
          images: [
            "https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/1.webp",
          ],
        },
        {
          id: 11,
          title: "Annibale Colombo Bed",
          description:
            "The Annibale Colombo Bed is a luxurious and elegant bed frame, crafted with high-quality materials for a comfortable and stylish bedroom.",
          category: "furniture",
          images: [
            "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/1.webp",
            "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/2.webp",
            "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/3.webp",
          ],
        },
        {
          id: 12,
          title: "Annibale Colombo Sofa",
          description:
            "The Annibale Colombo Sofa is a sophisticated and comfortable seating option, featuring exquisite design and premium upholstery for your living room.",
          category: "furniture",
          images: [
            "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/1.webp",
            "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/2.webp",
            "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/3.webp",
          ],
        },
        {
          id: 13,
          title: "Bedside Table African Cherry",
          description:
            "The Bedside Table in African Cherry is a stylish and functional addition to your bedroom, providing convenient storage space and a touch of elegance.",
          category: "furniture",
          images: [
            "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/1.webp",
            "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/2.webp",
            "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/3.webp",
          ],
        },
        {
          id: 14,
          title: "Knoll Saarinen Executive Conference Chair",
          description:
            "The Knoll Saarinen Executive Conference Chair is a modern and ergonomic chair, perfect for your office or conference room with its timeless design.",
          category: "furniture",
          images: [
            "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/1.webp",
            "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/2.webp",
            "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/3.webp",
          ],
        },
      ];
      setData(Api);
      setFilteredData(Api);
    };
    fetchData();
  }, []);

  useEffect(() => {
    const results = data.filter(
      (item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredData(results);
  }, [searchTerm, data]);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="search py-6 flex justify-center items-center">
        <input
          type="text"
          placeholder="Search by name or category..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredData.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md overflow-hidden p-4 flex flex-col"
          >
            <img
              src={item.images[0]} // əgər item.images array-dirsə
              alt={item.title}
              className="w-full h-auto object-cover mb-3"
            />

            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="text-sm text-gray-500 mt-2 flex-1">
              {item.description}
            </p>

            <a
              href="https://dummyjson.com/products"
              target="_blanket"
              className="text-indigo-600 text-sm font-medium mt-3 hover:underline"
            >
              Click!
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
