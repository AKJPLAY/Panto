'use client';
import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { ArrowRight, Plus } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation } from 'swiper/modules'; 


const categories = ['Chair', 'Beds', 'Sofa', 'Lamp'];

const demoProducts = [
  // === Chair ===
  {
    id: 1,
    category: 'Chair',
    title: 'Comfort Chair',
    caption: 'Modern Style',
    price: 129,
    image: 'https://placehold.co/200x180',
    rating: 4,
  },
  {
    id: 2,
    category: 'Chair',
    title: 'Wooden Chair',
    caption: 'Classic Touch',
    price: 89,
    image: 'https://placehold.co/200x180',
    rating: 5,
  },
  {
    id: 3,
    category: 'Chair',
    title: 'Office Chair',
    caption: 'Ergonomic Build',
    price: 149,
    image: 'https://placehold.co/200x180',
    rating: 4,
  },
  {
    id: 4,
    category: 'Chair',
    title: 'Recliner Chair',
    caption: 'Premium Comfort',
    price: 199,
    image: 'https://placehold.co/200x180',
    rating: 5,
  },
  {
    id: 5,
    category: 'Chair',
    title: 'Dining Chair',
    caption: 'Simple & Light',
    price: 59,
    image: 'https://placehold.co/200x180',
    rating: 3,
  },

  // === Beds ===
  {
    id: 6,
    category: 'Beds',
    title: 'King Size Bed',
    caption: 'Luxury Comfort',
    price: 349,
    image: 'https://placehold.co/200x180',
    rating: 4,
  },
  {
    id: 7,
    category: 'Beds',
    title: 'Queen Bed',
    caption: 'Classic Design',
    price: 299,
    image: 'https://placehold.co/200x180',
    rating: 5,
  },
  {
    id: 8,
    category: 'Beds',
    title: 'Storage Bed',
    caption: 'Space Saver',
    price: 389,
    image: 'https://placehold.co/200x180',
    rating: 4,
  },
  {
    id: 9,
    category: 'Beds',
    title: 'Metal Frame Bed',
    caption: 'Modern Look',
    price: 219,
    image: 'https://placehold.co/200x180',
    rating: 3,
  },
  {
    id: 10,
    category: 'Beds',
    title: 'Wooden Bed',
    caption: 'Solid Build',
    price: 329,
    image: 'https://placehold.co/200x180',
    rating: 4,
  },

  // === Sofa ===
  {
    id: 11,
    category: 'Sofa',
    title: 'Grey Sofa',
    caption: 'Stylish & Cozy',
    price: 259,
    image: 'https://placehold.co/200x180',
    rating: 4,
  },
  {
    id: 12,
    category: 'Sofa',
    title: 'L-Shaped Sofa',
    caption: 'Corner Fit',
    price: 399,
    image: 'https://placehold.co/200x180',
    rating: 5,
  },
  {
    id: 13,
    category: 'Sofa',
    title: 'Fabric Sofa',
    caption: 'Soft Texture',
    price: 289,
    image: 'https://placehold.co/200x180',
    rating: 4,
  },
  {
    id: 14,
    category: 'Sofa',
    title: 'Leather Sofa',
    caption: 'Bold Design',
    price: 479,
    image: 'https://placehold.co/200x180',
    rating: 5,
  },
  {
    id: 15,
    category: 'Sofa',
    title: 'Two Seater',
    caption: 'Compact Comfort',
    price: 199,
    image: 'https://placehold.co/200x180',
    rating: 4,
  },

  // === Lamp ===
  {
    id: 16,
    category: 'Lamp',
    title: 'Night Lamp',
    caption: 'Warm Glow',
    price: 49,
    image: 'https://placehold.co/200x180',
    rating: 5,
  },
  {
    id: 17,
    category: 'Lamp',
    title: 'Desk Lamp',
    caption: 'Work Light',
    price: 39,
    image: 'https://placehold.co/200x180',
    rating: 4,
  },
  {
    id: 18,
    category: 'Lamp',
    title: 'Wall Lamp',
    caption: 'Ambient Style',
    price: 59,
    image: 'https://placehold.co/200x180',
    rating: 3,
  },
  {
    id: 19,
    category: 'Lamp',
    title: 'LED Floor Lamp',
    caption: 'Tall & Sleek',
    price: 89,
    image: 'https://placehold.co/200x180',
    rating: 5,
  },
  {
    id: 20,
    category: 'Lamp',
    title: 'Table Lamp',
    caption: 'Bedside Use',
    price: 29,
    image: 'https://placehold.co/200x180',
    rating: 4,
  },
];


export default function BestSellingSection() {
  const [activeTab, setActiveTab] = useState('Chair');

  const filteredProducts = demoProducts.filter((p) => p.category === activeTab);

  return (
    <section className="py-16 bg-[#F7F7F7]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-8">Best Selling Product</h2>

        {/* Tabs */}
        <div className="overflow-x-auto mb-10">
          <div className="flex w-max mx-auto gap-4 px-4 sm:px-2 bg-[#EEEEEE] py-2 rounded-full">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-6 py-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 cursor-pointer
                ${activeTab === cat ? 'bg-white' : 'bg-transparent'}
                `}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          navigation={{
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
         }}
          breakpoints={{
            320: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          className='relative'
        >
          {filteredProducts.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="bg-white rounded-lg  overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-40 object-cover"
                />
                <div className="bg-white rounded-b-xl p-4 relative">
                  <p className="text-xs text-gray-500">{product.caption}</p>
                  <h3 className="text-sm font-semibold mb-2">{product.title}</h3>

                  {/* Rating */}
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, index) => (
                      <span key={index} className={`text-[#F6B76F] text-sm`}>
                        {index < product.rating ? '★' : '☆'}
                      </span>
                    ))}
                  </div>

                  {/* Price and Add */}
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-xs">$</span>
                      <span className="text-base font-bold">{product.price}</span>
                    </div>
                    <button className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center cursor-pointer">
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
            <button className="absolute z-10 inset-0  my-auto ml-2 sm:ml-5 cursor-pointer swiper-button-prev-custom w-10 h-10 flex items-center justify-center bg-white border rounded-full shadow">
                <ArrowRight className="rotate-180" size={18} />
            </button>
            <button className="absolute z-10 inset-0 right-0 my-auto ml-auto mr-2 sm:mr-5 cursor-pointer swiper-button-next-custom w-10 h-10 flex items-center justify-center bg-white border rounded-full shadow">
                <ArrowRight size={18} />
            </button>
        </Swiper>
      </div>
      <div className='button-wrapper flex justify-center mt-8'>
        <a href="#" className="flex items-center text-sm font-medium text-[#E58411] group">
            View All
            <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={16} />
        </a>
      </div>
    </section>
  );
}