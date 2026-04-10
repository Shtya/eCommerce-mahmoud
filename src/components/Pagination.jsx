import React from 'react';
const Pagination = ({ totalPages, currentPage, onPageChange }) => {
	if (totalPages <= 1) {
		return null;
	}

	const getPageNumbers = () => {

		const pages = [];
		if (totalPages <= 7) {
			for (let i = 1; i <= totalPages; i++) {
				pages.push(i);
			}
		} else {
			if (currentPage <= 4) {
				for (let i = 1; i <= 5; i++) pages.push(i);
				pages.push('...');
				pages.push(totalPages);
			} else if (currentPage >= totalPages - 3) {
				pages.push(1);
				pages.push('...');
				for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
			} else {
				pages.push(1);
				pages.push('...');
				for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
				pages.push('...');
				pages.push(totalPages);
			}
		}
		return pages;
	};
	return (
		<div className="flex items-center gap-2 flex-wrap justify-center" dir="rtl">
			<button
				onClick={() => ( window.scrollTo({top: 0}),onPageChange(currentPage - 1) ) }
				disabled={currentPage === 1}
				className={`bg-blue-500 text-white px-3 py-1 rounded-md font-bold transition-colors ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-600'}`}
			>
				السابق
			</button>
			{getPageNumbers().map((pageNum, index) =>
				pageNum === '...' ? (
					<span key={`ellipsis-${index}`} className="text-gray-600 px-2 py-1 inline-block">...</span>
				) : (
					<button
						onClick={() => ( window.scrollTo({top: 0}),onPageChange(pageNum) ) }
						key={pageNum}
						className={`${currentPage === pageNum ? 'bg-blue-700' : 'bg-blue-500'} text-white px-3 py-1 rounded-md font-bold hover:bg-blue-600 transition-colors`}
					>
						{pageNum}
					</button>
				)
			)}
			<button
				onClick={() => ( window.scrollTo({top: 0}),onPageChange(currentPage + 1) ) }
				disabled={currentPage >= totalPages}
				className={`bg-blue-500 text-white px-3 py-1 rounded-md font-bold transition-colors ${currentPage >= totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-600'}`}
			>
				التالي
			</button>
		</div>
	);
};

export default Pagination;