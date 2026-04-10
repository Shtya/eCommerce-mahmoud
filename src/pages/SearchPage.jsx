import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchTerm } from '../redux/reducers/ProductSlice';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';

const SearchPage = () => {
	const dispatch = useDispatch();
	const [searchParams] = useSearchParams();
	const q = searchParams.get('q') ?? '';
	const filteredProducts = useSelector((state) => state.product.filteredProducts);
	const filteredCategories = useSelector((state) => state.product.filteredCategories);
	const searchTerm = useSelector((state) => state.product.searchTerm);

	useEffect(() => {
		dispatch(setSearchTerm(q));
	}, [dispatch, q]);

	const hasQuery = String(searchTerm || q).trim().length > 0;
	const noResults =
		hasQuery && filteredProducts.length === 0 && filteredCategories.length === 0;

	return (
		<div className="min-h-screen bg-gray-50">
			<Header />
			<div className="px-[5%] md:px-[10%] py-6">
				<h1 className="text-2xl font-bold text-gray-900 mb-2">نتائج البحث</h1>
				{hasQuery ? (
					<p className="text-gray-600 mb-6">
						عرض النتائج لـ: <span className="font-semibold text-black">{searchTerm || q}</span>
					</p>
				) : (
					<p className="text-gray-600 mb-6">استخدم مربع البحث أعلاه ثم اضغط «بحث».</p>
				)}

				{noResults && (
					<p className="text-gray-500 py-8 text-center">لا توجد منتجات أو تصنيفات مطابقة.</p>
				)}

				{filteredProducts.length > 0 && (
					<section className="mb-10">
						<h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">المنتجات</h2>
						<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
							{filteredProducts.map((p) => (
								<ProductCard
									key={p.id}
									productPcs={p.pics.product}
									name={p.name}
									price={p.price}
									stars={p.stars}
									liked={p.liked}
								/>
							))}
						</div>
					</section>
				)}

				{filteredCategories.length > 0 && (
					<section>
						<h2 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">التصنيفات</h2>
						<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
							{filteredCategories.map((c) => (
								<div
									key={c.type}
									className="flex flex-col items-center p-4 bg-white rounded-lg border border-gray-200 shadow-sm"
								>
									<img src={c.pic} alt="" className="rounded-full bg-black w-24 h-24 object-cover" />
									<h4 className="mt-2 font-medium text-center text-gray-800">{c.type}</h4>
								</div>
							))}
						</div>
					</section>
				)}
			</div>
		</div>
	);
};

export default SearchPage;
