import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import slider from '../images/slider.jpeg';
import Header from '../components/Header';

import 'swiper/css';
import 'swiper/css/navigation';

import { Navigation ,Autoplay , Pagination } from 'swiper/modules';
import CategoriesSlide from '../components/CategoriesSlide';

const Home = () => {
	return (
		<div className="">
		<Header />

			<>
      <Swiper
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
      className="w-full h-[300px]"
    >
        <SwiperSlide><img className="w-full h-full object-contain bg-black" src={slider} alt="Slider 1" /></SwiperSlide>
        <SwiperSlide><img className="w-full h-full object-contain bg-black" src={slider} alt="Slider 2" /></SwiperSlide>
        <SwiperSlide><img className="w-full h-full object-contain bg-black" src={slider} alt="Slider 3" /></SwiperSlide>
      </Swiper>
    </>
		<CategoriesSlide title = "الكترونيات" button={true} product={true}/>
		<CategoriesSlide title = "تصنيفات" button={true} product={false}/>
		</div>
	);
};

export default Home;