import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

const Gallery = ({ darkMode }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Cozy cafe interior with wooden tables',
      category: 'interior'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Barista making coffee',
      category: 'coffee'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1511920183357-f4b6d2ca5d49?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Latte art close-up',
      category: 'coffee'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1525610553991-801750519b60?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Cafe exterior with outdoor seating',
      category: 'exterior'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Freshly baked pastries',
      category: 'food'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Coffee beans and equipment',
      category: 'coffee'
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1559925393-8be209ec38d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'People enjoying coffee',
      category: 'people'
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1572442388296-5d9388d0cd14?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Cappuccino with foam art',
      category: 'coffee'
    },
    {
      id: 9,
      src: 'https://images.unsplash.com/photo-1498807842215-35db7fd15c85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Cafe workspace area',
      category: 'interior'
    }
  ];

  const openImageModal = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'unset';
  };

  const GalleryImage = ({ image, index }) => (
    <div
      className={`relative overflow-hidden rounded-lg shadow-lg cursor-pointer group transform hover:scale-105 transition-all duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'
        } animate-slide-up`}
      style={{ animationDelay: `${index * 100}ms` }}
      onClick={() => openImageModal(image)}
    >
      <div className="aspect-w-16 aspect-h-12">
        <img
          src={image.src}
          alt={image.alt}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
        <div className="p-4 text-white">
          <p className="text-sm font-medium">{image.alt}</p>
          <p className="text-xs opacity-75 capitalize">{image.category}</p>
        </div>
      </div>

      {/* Zoom Icon */}
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="p-2 bg-white/90 rounded-full">
          <ZoomIn className="w-5 h-5 text-cafe-brown" />
        </div>
      </div>
    </div>
  );

  return (
    <section id="gallery" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-cafe-cream'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`text-4xl sm:text-5xl font-bold mb-4 font-cafe ${darkMode ? 'text-white' : 'text-cafe-brown'
            }`}>
            Gallery
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
            Take a visual tour of our cozy space, delicious offerings, and the warm atmosphere that makes Cozy Corner Cafe special
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <GalleryImage key={image.id} image={image} index={index} />
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-gradient-to-r from-cafe-brown to-cafe-gold text-white font-semibold rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300">
            Visit Our Cafe
          </button>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={closeModal}
        >
          <div className="relative max-w-4xl w-full">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-colors duration-200 z-10"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Image */}
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="w-full h-auto rounded-lg shadow-2xl"
            />

            {/* Image Info */}
            <div className="absolute bottom-4 left-4 right-4 p-4 bg-black/50 backdrop-blur-sm rounded-lg text-white">
              <p className="text-lg font-medium">{selectedImage.alt}</p>
              <p className="text-sm opacity-75 capitalize">{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
