'use client';

import Image from 'next/image';
import { useCart } from '@/context/CartContext';

export default function CoffeeGrid() {

    const { addToCart } = useCart();

  const coffees = [
    {
      id: "cg-1",
      name: 'Espresso',
      description: 'A rich and bold shot of pure coffee, perfect for those who love intense flavors.',
      price: '65',
      image: '/images/Espresso.png',
    },
    {
      id: "cg-2",
      name: 'Bubble tea',
      description: 'A refreshing blend of tea and milk, topped with chewy tapioca pearls for a delightful twist.',
      price: '50',
      image: '/images/Bubble-Tea.png',
    },
    {
      id: "cg-3",
      name: 'Tiramisu',
      description: 'A classic Italian dessert with layers of creamy mascarpone and espresso-soaked ladyfingers.',
      price: '69',
      image: '/images/Tiramisu.png',
    },
  ];

  return (
    <div className="container mx-auto py-4">
      <div className="flex justify-center gap-16 flex-wrap">
        {coffees.map((coffee) => (
          <div key={coffee.name} className="bg-white shadow-lg rounded-lg p-4 max-w-sm flex flex-col items-center">
            <Image
              src={coffee.image}
              alt={coffee.name}
              width={400}
              height={300}
              className="rounded-t-lg"
            />

            <h3 className="font-semibold text-lg mt-4 text-center">{coffee.name}</h3>

            <p className="text-sm text-gray-500 mt-2 text-center">{coffee.description}</p>

            <div className="flex justify-between items-center mt-4 w-full">
              <span className="text-lg text-gray-600 font-bold">Price: {coffee.price}</span>
              <button
                onClick={() => addToCart({ ...coffee, price: Number(coffee.price) })}
                className="bg-[#d4a373] text-white py-2 px-6 rounded-lg hover:bg-[#b08968]">
                Add to Cart
            </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
