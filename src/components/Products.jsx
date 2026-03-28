// import Image from "next/image";
import products from "@/data/toys.json";
import { Link } from 'next/link';
// import { getProduts } from "@/action/server/product";

const Products = async () => {
  // const products = (await getProduts()) || [];
  // console.log(products)
  return (
    <div className="px-10 py-10">
      {/* Title */}
      <h1 className="text-4xl font-bold text-center mb-18 border-b-2 pb-4">
        Our Products
      </h1>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((item) => {
          const discountedPrice =
            item.price - (item.price * item.discount) / 100;

          return (
            <div
                key={item.title}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-4"
            >
              {/* Image */}
              <div className="relative w-full h-48 rounded-xl overflow-hidden">
                {/* <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                  height={200}
                  width={200}
                /> */}
                <img src={item.image} alt={item.title} />

                {/* Discount Badge */}
                {item.discount > 0 && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                    -{item.discount}%
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="mt-4 space-y-2">
                <h2 className="text-lg text-black font-semibold">
                  {item.title}
                </h2>

                <p className="text-sm text-gray-500">
                  {item.bangla}
                </p>

                {/* Price */}
                <div className="flex items-center gap-2">
                  <span className="text-green-600 font-bold text-lg">
                    ৳{discountedPrice}
                  </span>
                  {item.discount > 0 && (
                    <span className="line-through text-gray-400 text-sm">
                      ৳{item.price}
                    </span>
                  )}
                </div>

                {/* Rating */}
                <div className="text-sm text-yellow-500">
                  ⭐ {item.ratings} ({item.reviews})
                </div>

                {/* Button */}

                  <button className="btn btn-primary bg-amber-500 text-black w-full mt-2">
                    Add to Cart
                  </button>

                <button  className="btn btn-primary bg-gray-400 text-black w-full mt-2">
                  View Details
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Products;