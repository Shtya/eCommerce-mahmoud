import React from 'react';
import category from '../images/category.png';
import ProductCard from '../components/ProductCard';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import Pagination from '../components/Pagination';

import { useState, useEffect } from 'react';
import Header from '../components/Header';

const AllCategories = () => {
	const products = useSelector(state => state.product.products);
	const categories = useSelector(state => state.product.categories);
	const location = useLocation();
	const [itemsPerPage, setItemsPerPage] = useState(10);
	const [currentPage, setCurrentPage] = useState(1);
	const ifLocation = location.pathname === '/products'
	const totalPages = ifLocation ? Math.ceil(products.length / itemsPerPage) : Math.ceil(categories.length / itemsPerPage);
	const startIndex = (currentPage - 1) * itemsPerPage;
	const endIndex = startIndex + itemsPerPage;
	const visibleProducts = products.slice(startIndex, endIndex);
	const visibleCategories = categories.slice(startIndex, endIndex);
	useEffect(() => {
		const updateLimit = () => {
			const width = window.innerWidth;

			if (width >= 1024) {
				setItemsPerPage(40);
			} else if (width >= 768) {
				setItemsPerPage(30);
			} else {
				setItemsPerPage(20);
			}
		};

		updateLimit();

		window.addEventListener('resize', updateLimit);

		return () => window.removeEventListener('resize', updateLimit);
	}, []);

	useEffect(() => {
		setCurrentPage(1);
	}, [itemsPerPage, ifLocation]);

	useEffect(() => {
		if (currentPage > totalPages && totalPages > 0) {
			setCurrentPage(totalPages);
		}
	}, [currentPage, totalPages]);

	return (
		<div>
			<Header />
			<h1 className="text-2xl font-bold m-4">{ifLocation ? 'جميع المنتجات' : 'جميع التصنيفات'}</h1>
			<div className="grid grid-cols-2 sm:grid-cols-4 px-3 md:grid-cols-5 lg:grid-cols-6 gap-4 mt-4">

				{ifLocation ? (visibleProducts.map(p => (
					console.log(p.id),
					<ProductCard id={p.id} key={p.id} productPcs={p.pics.product} name={p.name} price={p.price} stars={p.stars} liked={p.liked} />
				)))
					: (
						visibleCategories.map(c => (

							<div key={c.type} className="flex flex-col items-center ">
								<img src={c.pics.product} alt="" className=" rounded-full bg-black" />
								<h4>{c.type}</h4>
							</div>
						))
					)}

			</div>
			<div className="flex justify-center mt-8">
				<Pagination totalPages={totalPages} currentPage={currentPage} onPageChange={setCurrentPage} />
			</div>
		</div>
	);
};

export default AllCategories;