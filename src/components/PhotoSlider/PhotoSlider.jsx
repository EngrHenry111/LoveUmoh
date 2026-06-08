import "./PhotoSlider.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";

import mom1 from "../../assets/images/mom1.jpg";
import mom2 from "../../assets/images/mom2.jpg";
import mom3 from "../../assets/images/mom3.jpg";
import mom4 from "../../assets/images/mom4.jpg";
import mom5 from "../../assets/images/mom5.jpg";
import mom6 from "../../assets/images/mom6.jpg";

const images = [mom1, mom2, mom3, mom4, mom5, mom6];

function PhotoSlider() {
  return (
    <section id="gallery" className="gallery">

      <h2>Beautiful Memories</h2>

      <Swiper
        modules={[Autoplay, EffectCoverflow, Navigation]}
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={"auto"}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        navigation={true}
        coverflowEffect={{
          rotate: 30,
          stretch: 0,
          depth: 120,
          modifier: 2,
          slideShadows: true,
        }}
        className="premiumSwiper"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index} className="slide">
            <img src={img} alt={`memory-${index}`} />
          </SwiperSlide>
        ))}
      </Swiper>

    </section>
  );
}

export default PhotoSlider;

// import "./PhotoSlider.css";

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay } from "swiper/modules";

// import "swiper/css";

// import mom1 from "../../assets/images/mom1.jpg";
// import mom2 from "../../assets/images/mom2.jpg";
// import mom3 from "../../assets/images/mom3.jpg";
// import mom4 from "../../assets/images/mom4.jpg";
// import mom5 from "../../assets/images/mom5.jpg";
// import mom6 from "../../assets/images/mom6.jpg";

// const images = [mom1, mom2, mom3, mom4, mom5, mom6];

// function PhotoSlider() {
//   return (
//     <section id="gallery" className="gallery">

//       <h2>Beautiful Memories</h2>

//       <Swiper
//         modules={[Autoplay]}
//         spaceBetween={20}
//         slidesPerView={1}
//         loop={true}
//         autoplay={{
//           delay: 3000,
//           disableOnInteraction: false,
//         }}
//       >
//         {images.map((img, index) => (
//           <SwiperSlide key={index}>
//             <img src={img} alt={`memory-${index}`} />
//           </SwiperSlide>
//         ))}
//       </Swiper>

//     </section>
//   );
// }

// export default PhotoSlider;