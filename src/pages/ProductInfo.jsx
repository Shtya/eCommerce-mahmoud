import React from 'react';
import Header from '../components/Header';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useDispatch } from 'react-redux';
import { addItem } from '../redux/reducers/cartSlice';
import CategoriesSlide from '../components/CategoriesSlide';


const ProductInfo = () => {
	const { id } = useParams();
	const userName = useSelector(state => state.user?.currentUser?.name);
	const reviews = useSelector(state => state.reviews?.reviews) || [];
	const rating = useSelector(state => state.reviews?.reviews?.find(review => review.userName === userName)?.rating);
	const cartItems = useSelector(state => state.cart.cartItems);
	const product = useSelector(state => state.product.products.find((p) => p.id === parseInt(id)));
	const addedToCart = cartItems.some(item => item.id === product?.id);
	const dispatch = useDispatch();
	console.log(id)

	return (
		<div className="bg-gray-200 min-h-screen">
			<Header />
			<div className="px-12 h-[70vh] bg-gray-200 mt-12 grid grid-cols-12 gap-8">
				<div className="bg-white p-8 flex items-center rounded-lg col-span-6 lg:col-span-4">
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
						{product?.images && product.images.map((pic, index) => (
							<SwiperSlide key={index}>
								<div className="flex items-center justify-center bg-gray-200 p-4 rounded-lg h-full">
									<img src={pic} alt={`Product Image ${index + 1}`} className=" h-full object-contain" />
								</div>
							</SwiperSlide>
						))}
					</Swiper>
				</div>
				<div className="relative border-2 border-white rounded-lg  flex flex-col justify-start col-span-6 lg:col-span-8 pr-4 pt-8">
					<h1 className="text-4xl font-bold">{product?.category}</h1>
					<p>{product?.description}</p>
					<div className="flex cursor-default items-center gap-2 mt-4">
						<FontAwesomeIcon icon={faStar} className="text-yellow-500" />
						<p className="text-2xl text-yellow-500 po font-bold"> {product?.stars}</p>
					</div>
					<p>الماركه <span className="font-bold text-[32px]">:{product?.brand}</span></p>
					{
						product?.colors && <div className="flex items-center gap-2 mt-4">
							<p>الألوان المتاحة :</p>
							{product?.colors.map((color, index) => (
								<div key={index} className="w-6 h-6 rounded-full border border-gray-300" style={{ backgroundColor: color }} />
							))}
						</div>
					}
					<h4 className="text-2xl font-bold mt-4">المواصفات :</h4>
					<p className="text-lg">{product?.details}</p>
					<div className="flex absolute items-center text-lg md:text-md sm:text-md gap-4 mt-6 bottom-4">
						<button onClick={() => dispatch(addItem(product))}
							className={`${addedToCart ? "bg-red-500 hover:bg-red-700" : "bg-blue-500 hover:bg-blue-700"} text-white font-bold py-2 px-4 rounded`}
						>
							{addedToCart ? "إزالة من السلة" : "أضف إلى السلة"}
						</button>
						<div className="bg-white text-black font-bold py-2 px-4 rounded">
							{product?.price.toFixed(2)} EGP
						</div>
					</div>
				</div>
			</div>
			<div className="px-4 my-4">
				<CategoriesSlide id={product?.id} categoryType={product?.category} title="منتجات مشابهة" product={true} button={false} />
			</div>
			<div className="p-4 m-4 flex flex-col gap-4 bg-white rounded-lg text-black">
				<div className="flex items-center gap-2">
					<h1 className="font-bold text-3xl">التقييمات</h1>
					<span className="text-yellow-400">{product?.rating + "⭐" ?? "لا توجد تقييمات"}</span>
					<span className="font-thin">{product?.numReviews ?? 0} تقييمات</span>
				</div>
				<div>
					<div className="flex items-center gap-2 mb-4">
						<h4>{userName}</h4>
						<span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
					</div >
					<div className="flex items-end flex-col gap-2 mb-4">
						<input className="border-2 rounded-lg w-full border-gray-300 h-12 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="اكتب تعليقك هنا..." type="text" />
						<button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
							اضافه تعليق
						</button>
					</div>
				</div>
				<div>
					{reviews.map((review, index) => (
						product?.id === review.productId && (
							<div key={index}>
								<hr />
								<div className=" py-2 px-4">
									<div className="flex items-center gap-2 mt-4">
										<h4 className="font-bold text-2xl">{review?.userName}</h4>
										<span className="text-yellow-400">{review?.rating + "⭐" ?? "لا توجد تقييمات"}</span>
									</div>
									<p>{review?.comment}</p>
								</div>
							</div>
						)))}
					<hr />

				</div>
				<button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
					المزيد من التقييمات
				</button>
			</div>
		</div>


	);
};

export default ProductInfo;