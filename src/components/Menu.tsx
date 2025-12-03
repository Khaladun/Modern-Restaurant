import { useState } from 'react';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('starters');

  const categories = [
    { id: 'starters', name: 'Starters' },
    { id: 'mains', name: 'Main Course' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'drinks', name: 'Drinks' },
  ];

  const menuItems = {
    starters: [
      {
        name: 'Bruschetta Trio',
        description: 'Fresh tomatoes, basil, and mozzarella on toasted bread',
        price: '$12',
      },
      {
        name: 'Crispy Calamari',
        description: 'Lightly fried squid with lemon aioli',
        price: '$16',
      },
      {
        name: 'Caesar Salad',
        description: 'Romaine lettuce, parmesan, croutons, and classic dressing',
        price: '$14',
      },
      {
        name: 'Soup of the Day',
        description: 'Chef\'s special creation with fresh seasonal ingredients',
        price: '$10',
      },
    ],
    mains: [
      {
        name: 'Grilled Salmon',
        description: 'Atlantic salmon with roasted vegetables and lemon butter',
        price: '$32',
      },
      {
        name: 'Ribeye Steak',
        description: '12oz premium ribeye with truffle mashed potatoes',
        price: '$42',
      },
      {
        name: 'Lobster Ravioli',
        description: 'Handmade pasta filled with lobster in cream sauce',
        price: '$36',
      },
      {
        name: 'Herb-Crusted Lamb',
        description: 'Tender lamb rack with rosemary and garlic reduction',
        price: '$38',
      },
    ],
    desserts: [
      {
        name: 'Tiramisu',
        description: 'Classic Italian dessert with espresso and mascarpone',
        price: '$10',
      },
      {
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with molten center and vanilla ice cream',
        price: '$12',
      },
      {
        name: 'Crème Brûlée',
        description: 'Vanilla custard with caramelized sugar crust',
        price: '$11',
      },
      {
        name: 'Seasonal Fruit Tart',
        description: 'Fresh fruits on pastry cream with vanilla glaze',
        price: '$11',
      },
    ],
    drinks: [
      {
        name: 'House Red Wine',
        description: 'Selected vintage from our cellar',
        price: '$9',
      },
      {
        name: 'Signature Cocktail',
        description: 'Mixologist\'s special creation',
        price: '$14',
      },
      {
        name: 'Fresh Juice',
        description: 'Orange, apple, or seasonal selection',
        price: '$6',
      },
      {
        name: 'Espresso',
        description: 'Rich Italian coffee',
        price: '$4',
      },
    ],
  };

  return (
    <section id="menu" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Menu
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our carefully curated selection of dishes, crafted with the finest ingredients
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'bg-white text-gray-800 hover:bg-gray-100'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
                <span className="text-amber-600 font-bold text-xl">{item.price}</span>
              </div>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
