"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "John Doe",
    caption: "CEO, Company A",
    review:
      "Amazing service, they transformed our office into a beautiful space with elegance and comfort.",
    photo: "/assets/user-1.png",
    bgImage: "/assets/image-testimonials-1.png",
    rating: 5,
  },
  {
    id: 2,
    name: "Jane Smith",
    caption: "Interior Designer",
    review:
      "The best workspace I've ever had. Luxurious, comfortable, and perfectly designed.",
    photo: "/assets/user-2.png",
    bgImage: "/assets/image-testimonials-2.png",
    rating: 4,
  },
  {
    id: 3,
    name: "Ali Khan",
    caption: "Architect",
    review:
      "Truly satisfied with their professionalism and premium quality materials.",
    photo: "/assets/user-3.png",
    bgImage: "/assets/image-testimonials-3.png",
    rating: 5,
  },
  {
    id: 4,
    name: "Sara Lee",
    caption: "Freelancer",
    review:
      "Superb experience! Great team, elegant designs, and reliable service.",
    photo: "/assets/user-1.png",
    bgImage: "/assets/image-testimonials-1.png",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-sm font-semibold text-[#E58411] uppercase mb-2">
          Testimonials
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-black mb-10">
          Our Client Reviews
        </h2>

        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={20}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <div
                className="relative rounded-xl overflow-hidden aspect-[1/1.3] bg-cover bg-center"
                style={{ backgroundImage: `url(${testimonial.bgImage})` }}
              >
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="bg-white rounded-xl p-6 pt-10 relative shadow-md">
                    {/* Avatar */}
                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-[50px] h-[50px] rounded-full shadow-md bg-white flex items-center justify-center">
                      <Image
                        src={testimonial.photo}
                        alt={testimonial.name}
                        width={40}
                        height={40}
                        className="rounded-full"
                      />
                    </div>

                    {/* Content */}
                    <h3 className="text-md font-semibold mt-2">
                      {testimonial.name}
                    </h3>
                    <p className="text-sm text-gray-500 mb-2">
                      {testimonial.caption}
                    </p>
                    <p className="text-gray-700 text-sm mb-4">
                      “{testimonial.review}”
                    </p>

                    {/* Rating */}
                    <div className="flex justify-center gap-1">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <svg
                          key={i}
                          className="w-4 h-4 text-yellow-400 fill-current"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.49 6.91l6.564-.955L10 0l2.946 5.955 6.564.955-4.755 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
