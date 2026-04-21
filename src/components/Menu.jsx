import React, { useState } from 'react';
import { Coffee, Cake, Cookie } from 'lucide-react';

const Menu = ({ darkMode }) => {
  const [activeCategory, setActiveCategory] = useState('coffee');

  const menuData = {
    coffee: [
      {
        id: 1,
        name: 'Espresso',
        description: 'Rich and bold single shot of pure espresso',
        price: '$3.50',
        image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 2,
        name: 'Cappuccino',
        description: 'Espresso with steamed milk foam',
        price: '$4.50',
        image: 'https://images.unsplash.com/photo-1572442388296-5d9388d0cd14?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 3,
        name: 'Latte',
        description: 'Smooth espresso with steamed milk',
        price: '$5.00',
        image: 'https://images.unsplash.com/photo-1564903479260-61e736e4cdfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 4,
        name: 'Americano',
        description: 'Espresso with hot water',
        price: '$3.75',
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 5,
        name: 'Mocha',
        description: 'Espresso with chocolate and steamed milk',
        price: '$5.50',
        image: 'https://images.unsplash.com/photo-1531414879668-756c5d1151cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 6,
        name: 'Caramel Macchiato',
        description: 'Espresso, vanilla, steamed milk, caramel',
        price: '$6.00',
        image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cda9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      }
    ],
    snacks: [
      {
        id: 7,
        name: 'Croissant',
        description: 'Buttery French pastry, freshly baked',
        price: '$4.00',
        image: 'https://images.unsplash.com/photo-1555507031-656b6733ac96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 8,
        name: 'Bagel & Cream Cheese',
        description: 'Toasted bagel with cream cheese',
        price: '$5.50',
        image: 'https://images.unsplash.com/photo-1588317758329-68e0a75f4d6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 9,
        name: 'Avocado Toast',
        description: 'Multigrain bread with mashed avocado',
        price: '$8.00',
        image: 'https://images.unsplash.com/photo-1588137378631-de58922b8f60?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 10,
        name: 'Grilled Cheese',
        description: 'Classic grilled cheese sandwich',
        price: '$6.50',
        image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      }
    ],
    desserts: [
      {
        id: 11,
        name: 'Chocolate Cake',
        description: 'Rich chocolate cake with ganache',
        price: '$6.00',
        image: 'https://images.unsplash.com/photo-1578984843786-3ca989739d8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 12,
        name: 'Cheesecake',
        description: 'New York style cheesecake',
        price: '$7.00',
        image: 'https://images.unsplash.com/photo-1565958011703-44f9829baeed?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 13,
        name: 'Tiramisu',
        description: 'Italian coffee-flavored dessert',
        price: '$7.50',
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 14,
        name: 'Brownie',
        description: 'Warm chocolate brownie with nuts',
        price: '$5.00',
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e476c31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      }
    ]
  };

  const categories = [
    { id: 'coffee', name: 'Coffee', icon: Coffee },
    { id: 'snacks', name: 'Snacks', icon: Cookie },
    { id: 'desserts', name: 'Desserts', icon: Cake }
  ];

  const MenuCard = ({ item }) => (
    <div className={`group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 ${darkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-cafe-brown'
            }`}>
            {item.name}
          </h3>
          <span className="text-cafe-gold font-bold text-lg">{item.price}</span>
        </div>

        <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
          {item.description}
        </p>

        {/* Hover effect button */}
        <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="w-full py-2 bg-gradient-to-r from-cafe-brown to-cafe-gold text-white font-semibold rounded-md hover:shadow-md transition-all duration-300">
            Order Now
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <section id="menu" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-cafe-cream'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className={`text-4xl sm:text-5xl font-bold mb-4 font-cafe ${darkMode ? 'text-white' : 'text-cafe-brown'
            }`}>
            Our Menu
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
            Discover our carefully curated selection of premium coffees, delicious snacks, and mouth-watering desserts
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center mb-12">
          <div className={`inline-flex rounded-lg p-1 ${darkMode ? 'bg-gray-800' : 'bg-white'
            } shadow-lg`}>
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-6 py-3 rounded-md font-medium transition-all duration-300 flex items-center space-x-2 ${activeCategory === category.id
                      ? 'bg-gradient-to-r from-cafe-brown to-cafe-gold text-white'
                      : darkMode
                        ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                        : 'text-gray-600 hover:text-cafe-brown hover:bg-cafe-cream'
                    }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuData[activeCategory].map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className={`mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
            Can't decide? Ask our baristas for recommendations!
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-cafe-brown to-cafe-gold text-white font-semibold rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300">
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
};

export default Menu;
