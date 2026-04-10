import React from 'react';
import category from '../images/category.png';
import ProductCard from './ProductCard';
import { useNavigate } from "react-router-dom";
import { useSelector } from 'react-redux';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation } from 'swiper/modules';

export const CategoriesSlide = ({ title, button, product, categoryType, id }) => {
	const products = useSelector(state => state.product.products);
	const categories = useSelector(state => state.product.categories);

	const Categorie = ({ type ,category }) => (
		<div className="flex flex-col items-center ">
			<img src={category} alt="" className=" rounded-full bg-black" />
			<h4>{type}</h4>
		</div>
	)
	const navigate = useNavigate();
	return (
		<div className="">
			<div className="flex items-center justify-between px-4 mt-8">
				<h1 className="text-2xl font-bold mb-4">{title}</h1>
				<button
					onClick={() => (product ? navigate('/products') : navigate('/categories'))}
					className={`bg-white border border-1 border-black text-black px-3 py-1 rounded-lg ${button ? 'block' : 'hidden'}`}
				>
					الكل
				</button>
			</div>
			<div className="px-3">
				<Swiper
					slidesPerView={2}
					spaceBetween={10}
					freeMode={true}
					navigation={true}
					breakpoints={{
						640: {
							slidesPerView: 4,
							spaceBetween: 10,
						},
						768: {
							slidesPerView: 4,
							spaceBetween: 20,
						},
						1024: {
							slidesPerView: 6,
							spaceBetween: 20,
						},
					}}
					modules={[FreeMode, Navigation]}
					className="mySwiper"
				>
					{product ? (products.map(p => (categoryType ?( p.category === categoryType && p.id !== id) : true) && (
						
						<SwiperSlide key={p.id}>{
							<ProductCard id={p.id}  productPcs={p.images?.[0]} name={p.name} price={p.price} stars={p.stars} liked={p.liked} />
						}</SwiperSlide>
					)))
						: (
							categories.map(c => (

								<SwiperSlide key={c.type}>{
									<Categorie type={c.type} category={c.pic} />
								}</SwiperSlide>
							))
						)}
				</Swiper>
			</div>
		</div>

	);
};

export default CategoriesSlide;
