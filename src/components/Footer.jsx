// import React from 'react';

// const Footer = () => {
// 	return (
// 		<footer className="bg-gray-800 text-white p-4 text-center">
// 			<div>
// 				<button
// 					onClick={() => dispatch(setPage(page - 1))}
// 					disabled={page === 1}
// 					className={`bg-orange-500 text-white px-4 py-2 rounded-md font-bold transition-colors mr-2 ${page === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-orange-600'}`}
// 				>
// 					← Previous
// 				</button>
// 				{getPageNumbers().map((pageNum, index) =>
// 					pageNum === '...' ? (
// 						<span key={`ellipsis-${index}`} className="text-white px-4 py-2 inline-block">...</span>
// 					) : (
// 						<button
// 							onClick={() => dispatch(setPage(pageNum))}
// 							key={pageNum}
// 							className={`${page === pageNum ? 'bg-orange-700' : 'bg-orange-500'} text-white px-4 py-2 rounded-md font-bold hover:bg-orange-600 transition-colors mr-2`}
// 						>
// 							{pageNum}
// 						</button>
// 					)
// 				)}
// 				<button
// 					onClick={() => dispatch(setPage(page + 1))}
// 					disabled={page >= totalPages}
// 					className={`bg-orange-500 text-white px-4 py-2 rounded-md font-bold transition-colors ${page >= totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-orange-600'}`}
// 				>
// 					Next →
// 				</button>
// 			</div>
// 			<p>© 2024 Movie App. All rights reserved.</p>
// 		</footer>
// 	);
// };

// export default Footer;