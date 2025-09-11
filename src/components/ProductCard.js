export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 bg-white dark:bg-gray-800">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-44 object-cover"
      />
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {product.name}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          {product.category}
        </p>
        <p className="text-2xl font-extrabold text-blue-600 dark:text-blue-400 mt-3">
          {product.price}
        </p>
        <button
          onClick={() => onAddToCart(product)}
          disabled={product.inCart}
          className={`mt-5 w-full py-3 px-5 rounded-lg font-semibold transition ${
            product.inCart
              ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {product.inCart ? 'In Cart' : 'Add to Bag'}
        </button>
      </div>
    </div>
  );
}
