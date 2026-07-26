type ProductProps = {
  name: string;
  price: string;
  image: string;
};

export default function ProductCard({
  name,
  price,
  image,
}: ProductProps) {
  return (
    <div className="bg-white rounded-xl shadow-md border p-4">
      <img
        src={image}
        alt={name}
        className="w-full h-52 object-contain"
      />

      <h3 className="mt-4 text-lg font-semibold">{name}</h3>

      <p className="text-blue-700 font-bold text-xl">{price}</p>

      <button className="w-full mt-4 bg-blue-700 text-white py-2 rounded-lg">
        Add to Cart
      </button>
    </div>
  );
}