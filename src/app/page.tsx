import Header from "@/components/layout/Header";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import ProductCard from "@/components/product/ProductCard";
import ImageSlider from "@/components/home/ImageSlider";

const products = [
  {
    id: 1,
    name: "iPhone 16 Pro",
    price: "₹1,19,999",
    image: "public\images\productsiphone16.jpg",
  },
  {
    id: 2,
    name: "MacBook Air M4",
    price: "₹99,999",
    image: "/images/products/macbookair.jpg",
  },
  {
    id: 3,
    name: "Samsung Galaxy Watch",
    price: "₹24,999",
    image: "/images/products/galaxy-watch.jpg",
  },
  {
    id: 4,
    name: "Sony WH-1000XM5",
    price: "₹14,999",
    image: "/images/products/sony-headphone.jpg",
  },
];

const categories = [
  {
    name: "Mobiles",
    image: "/images/categories/mobile.png",
  },
  {
    name: "Laptops",
    image: "/images/categories/laptop.png",
  },
  {
    name: "Smart Watch",
    image: "/images/categories/watch.png",
  },
  {
    name: "Headphones",
    image: "/images/categories/headphone.png",
  },
  {
    name: "Camera",
    image: "/images/categories/camera.png",
  },
  {
    name: "Gaming",
    image: "/images/categories/gaming.png",
  },
];

export default function Home() {
  return (
    <>
      <Header />

      <Navbar />

      <ImageSlider />

      <main className="max-w-7xl mx-auto px-6 py-12">

        {/* Categories */}

        <section className="mb-16">

          <h2 className="text-3xl font-bold mb-8">
            Shop by Category
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">

            {categories.map((category) => (

              <div
                key={category.name}
                className="bg-white rounded-xl shadow hover:shadow-xl transition p-5 text-center cursor-pointer"
              >

                <img
                  src={category.image}
                  alt={category.name}
                  className="w-20 h-20 object-contain mx-auto"
                />

                <h3 className="mt-4 font-semibold">
                  {category.name}
                </h3>

              </div>

            ))}

          </div>

        </section>

        {/* Featured Products */}

        <section>

          <div className="flex items-center justify-between mb-8">

            <h2 className="text-4xl font-bold">
              Featured Products
            </h2>

            <button className="text-blue-700 font-semibold hover:underline">
              View All
            </button>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

            {products.map((product) => (

              <ProductCard
                key={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
              />

            ))}

          </div>

        </section>

        {/* Banner */}

        <section className="mt-20">

          <div className="rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 text-white p-12">

            <h2 className="text-5xl font-bold">
              Mega Electronics Sale
            </h2>

            <p className="mt-5 text-xl">
              Save up to 70% on Mobiles, Laptops, Accessories and Smart Gadgets.
            </p>

            <button className="mt-8 bg-white text-blue-700 px-8 py-3 rounded-lg font-bold hover:bg-gray-100">
              Shop Now
            </button>

          </div>

        </section>

      </main>

    </>
  );
}