import { Search, Heart, ShoppingCart, User } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-blue-700 text-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        <h1 className="text-2xl font-bold">Dhurkhali Bazar</h1>

        <div className="flex items-center bg-white rounded-lg overflow-hidden w-1/2">
          <input
            type="text"
            placeholder="Search products..."
            className="flex-1 px-4 py-2 text-black outline-none"
          />
          <button className="bg-blue-600 px-4 py-2">
            <Search />
          </button>
        </div>

        <div className="flex gap-6">
          <Heart />
          <ShoppingCart />
          <User />
        </div>
      </div>
    </header>
  );
}