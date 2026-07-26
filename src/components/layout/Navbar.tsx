export default function Navbar() {
  const categories = [
    "Mobiles",
    "Laptops",
    "TV",
    "Accessories",
    "Gaming",
    "Smart Watch",
    "Cameras",
    "Appliances",
  ];

  return (
    <nav className="bg-white border-b">
      <div className="max-w-7xl mx-auto flex gap-8 overflow-x-auto px-6 py-3">
        {categories.map((item) => (
          <button
            key={item}
            className="whitespace-nowrap hover:text-blue-700 font-medium"
          >
            {item}
          </button>
        ))}
      </div>
    </nav>
  );
}