import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ productPcs, name, price, stars, liked, id }) => {
	const navigate = useNavigate();
	return (
		<div onClick={() => navigate(`/product/${id}`)} className="cursor-pointer flex flex-col items-center border border-gray-300 rounded-lg p-4 relative">
			<img className="contain border border-black rounded-lg" src={productPcs} alt="" />
			<FontAwesomeIcon icon={faHeart} className={`${liked ? 'text-red-500' : 'hidden'} absolute top-2 right-2`} />
			<p className="text-gray-600">{name}</p>
			<div className="gap-2 flex items-center justify-between">
				<p className="text-green-500 font-bold mt-1">{price.toFixed(2)} EGP</p>
			</div>
		</div>
	);
};

export default ProductCard;