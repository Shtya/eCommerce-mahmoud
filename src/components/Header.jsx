import { useRef, useEffect, useMemo, useState } from 'react';
import { faUser, faShoppingCart, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import logo from '../images/logo.png';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setSearchTerm } from '../redux/reducers/ProductSlice';

const SUGGESTION_LIMIT = 6;

const Header = () => {
	const navigate = useNavigate();
	const searchTerm = useSelector((state) => state.product.searchTerm);
	const filteredProducts = useSelector((state) => state.product.filteredProducts);
	const filteredCategories = useSelector((state) => state.product.filteredCategories);
	const dispatch = useDispatch();
	const wrapRef = useRef(null);
	const [dropdownOpen, setDropdownOpen] = useState(false);

	const trimmed = String(searchTerm || '').trim();
	const showDropdown =
		dropdownOpen &&
		trimmed.length > 0 &&
		(filteredProducts.length > 0 || filteredCategories.length > 0);

	const productSuggestions = useMemo(
		() => (filteredProducts || []).slice(0, SUGGESTION_LIMIT),
		[filteredProducts]
	);
	const categorySuggestions = useMemo(
		() => (filteredCategories || []).slice(0, SUGGESTION_LIMIT),
		[filteredCategories]
	);

	useEffect(() => {
		const onDocMouseDown = (e) => {
			if (wrapRef.current && !wrapRef.current.contains(e.target)) {
				setDropdownOpen(false);
			}
		};
		document.addEventListener('mousedown', onDocMouseDown);
		return () => document.removeEventListener('mousedown', onDocMouseDown);
	}, []);

	const goSearch = (query) => {
		const q = String(query ?? searchTerm ?? '').trim();
		setDropdownOpen(false);
		if (!q) {
			navigate('/search');
			return;
		}
		navigate(`/search?q=${encodeURIComponent(q)}`);
	};

	const onPickProduct = (name) => {
		dispatch(setSearchTerm(name));
		goSearch(name);
	};

	const onPickCategory = (type) => {
		dispatch(setSearchTerm(type));
		goSearch(type);
	};

	return (
		<div className="w-full flex bg-black text-white px-[10%] p-2 justify-center items-center gap-2 flex-wrap">
			<img onClick={() => navigate('/')} className="cursor-pointer h-14 w-14 shrink-0" src={logo} alt="Logo" />
			<div ref={wrapRef} className="relative flex-1 min-w-[200px] flex gap-2 items-stretch">
				<input
					className="px-2 py-2 bg-white flex-1 text-black placeholder:text-gray-500 rounded-md border border-gray-600"
					type="text"
					placeholder="ابحث..."
					value={searchTerm}
					onChange={(e) => dispatch(setSearchTerm(e.target.value))}
					onFocus={() => setDropdownOpen(true)}
					onKeyDown={(e) => {
						if (e.key === 'Enter') {
							e.preventDefault();
							goSearch(searchTerm);
						}
					}}
					autoComplete="off"
				/>
				<button
					type="button"
					onClick={() => goSearch(searchTerm)}
					className="shrink-0 px-3 py-2 rounded-md bg-blue-600 hover:bg-blue-500 text-white flex items-center gap-2"
					aria-label="بحث"
				>
					<FontAwesomeIcon icon={faMagnifyingGlass} />
					<span className="hidden sm:inline">بحث</span>
				</button>

				{showDropdown && (
					<div
						className="absolute left-0 right-0 top-full mt-1 z-50 bg-white text-black rounded-md border border-gray-200 shadow-lg max-h-[70vh] overflow-y-auto"
						role="listbox"
					>
						{productSuggestions.length > 0 && (
							<div className="p-2 border-b border-gray-100">
								<p className="text-xs font-semibold text-gray-500 px-2 pb-1">المنتجات</p>
								<ul>
									{productSuggestions.map((p) => (
										<li key={p.id}>
											<button
												type="button"
												className="w-full text-right px-3 py-2 hover:bg-gray-100 rounded text-sm"
												onMouseDown={(e) => e.preventDefault()}
												onClick={() => onPickProduct(p.name)}
											>
												{p.name}
												{p.categorie ? (
													<span className="text-gray-400 text-xs mr-2">· {p.categorie}</span>
												) : null}
											</button>
										</li>
									))}
								</ul>
							</div>
						)}
						{categorySuggestions.length > 0 && (
							<div className="p-2">
								<p className="text-xs font-semibold text-gray-500 px-2 pb-1">التصنيفات</p>
								<ul>
									{categorySuggestions.map((c) => (
										<li key={c.type}>
											<button
												type="button"
												className="w-full text-right px-3 py-2 hover:bg-gray-100 rounded text-sm"
												onMouseDown={(e) => e.preventDefault()}
												onClick={() => onPickCategory(c.type)}
											>
												{c.type}
											</button>
										</li>
									))}
								</ul>
							</div>
						)}
					</div>
				)}
			</div>
			<div onClick={() => navigate('/login')} className="flex items-center gap-1 cursor-pointer shrink-0">
				<FontAwesomeIcon icon={faUser} />
				<p>دخول</p>
			</div>
			<div className="flex items-center gap-1 cursor-pointer mr-4 shrink-0">
				<FontAwesomeIcon icon={faShoppingCart} />
				<p>العربه</p>
			</div>
		</div>
	);
};

export default Header;
