import { Star, Quote } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useRef } from "react";

export default function Testimonials() {
  const swiperRef = useRef<any>(null); // Reference to control the Swiper instance

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Food Critic",
      text: "An absolutely incredible dining experience! The attention to detail in every dish was remarkable.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Regular Guest",
      text: "Best restaurant in the city, hands down. The chef's tasting menu was a journey through flavors I'll never forget.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Celebrated Birthday Here",
      text: "From the moment we walked in, we felt welcomed. The food was outstanding!",
      rating: 5,
    },
    {
      name: "David Thompson",
      role: "Business Dinner",
      text: "Exceptional service and unforgettable cuisine. Already booked our next visit!",
      rating: 5,
    },
    {
      name: "Lisa Wong",
      role: "Wine Enthusiast",
      text: "The wine pairing was divine. This restaurant is a true gem.",
      rating: 5,
    },
    {
      name: "James Parker",
      role: "First-Time Visitor",
      text: "Exceeded all expectations! World-class hospitality and flavors.",
      rating: 5,
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-24 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 relative"
    >
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4 tracking-tight">
            Guest Love Stories
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Real words from real people who made unforgettable memories with us
          </p>
        </div>

        {/* Swiper */}
        <div className="max-w-7xl mx-auto relative">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            onSwiper={(swiper) => (swiperRef.current = swiper)} // Assign swiper instance to ref for button control
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            pagination={{ clickable: true, dynamicBullets: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop={true}
            speed={800}
            className="pb-20"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="group relative bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 border border-amber-100 h-full flex flex-col">
                  {/* Quote Icon - Positioned to avoid clipping */}
                  <div className="absolute top-0 left-0 -translate-x-6 -translate-y-6 bg-amber-600 text-white p-5 rounded-full shadow-2xl opacity-95 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 z-10">
                    <Quote size={40} className="rotate-180" />
                  </div>

                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-6 mt-4">
                    {Array.from({ length: testimonial.rating }, (_, i) => (
                      <Star
                        key={i}
                        size={26}
                        className="text-amber-500 fill-amber-500 drop-shadow-md"
                      />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-gray-700 text-center italic text-lg leading-relaxed flex-1 mb-8">
                    "{testimonial.text}"
                  </p>

                  {/* Profile */}
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white text-2xl font-bold shadow-xl mb-3 ring-4 ring-white">
                      {testimonial.name.charAt(0)}
                    </div>
                    <h4 className="font-bold text-gray-800 text-xl">
                      {testimonial.name}
                    </h4>
                    <p className="text-amber-700 font-medium text-sm tracking-wider">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <div className="flex justify-center gap-8 mt-8">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="w-12 h-12 rounded-full bg-white shadow-2xl border-2 border-amber-600 text-amber-600 flex items-center justify-center hover:bg-amber-600 hover:text-white hover:scale-110 transition-all duration-300 active:scale-95"
              aria-label="Previous testimonial"
            >
              <span className="text-3xl font-bold">←</span>
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="w-12 h-12 rounded-full bg-white shadow-2xl border-2 border-amber-600 text-amber-600 flex items-center justify-center hover:bg-amber-600 hover:text-white hover:scale-110 transition-all duration-300 active:scale-95"
              aria-label="Next testimonial"
            >
              <span className="text-3xl font-bold">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
