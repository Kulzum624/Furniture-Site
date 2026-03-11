import {Swiper, SwiperSlide} from "swiper/react";
import { Autoplay} from "swiper/modules";
import "swiper/css";


import hero1 from '../assets/hero1.webp';
import hero2 from '../assets/hero2.webp';
import hero3 from '../assets/hero3.webp';
import hero4 from '../assets/hero4.webp';

const carouselImages = [hero1, hero2, hero3, hero4];

const Carousel = () => {
  return (
    <div className="hidden lg:block h-[28rem] p-4 bg-neutral rounded-box">
      <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        slidesPerView="1.5"
        loop={true}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        className="h-full"
      >
        {carouselImages.map((image, index) => (
          <SwiperSlide key={index}>
            <img
              src={image}
              className="rounded-box h-full w-full object-cover"
              alt="Hero"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
export default Carousel;
