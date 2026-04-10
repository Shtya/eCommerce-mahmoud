import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import Sign from "./pages/Sign";
import AllCategories from "./pages/AllCategories";
import SearchPage from "./pages/SearchPage";
import ProductInfo from "./pages/ProductInfo";
import ProtectedRoute from "./components/ProtectedRoute";
function App() {

	return (
		<div className='flex flex-col min-h-screen'>
			<Routes>
				<Route index element={<Home />} />
				<Route path="/login" element={<Sign H1="تسجيل دخول" fullName={false} H4="ليس لديك حساب" link="إنشاء حساب" />} />
				<Route path="/register" element={<Sign H1="انشاء حساب" fullName={true} H4="هل لديك حساب" link="تسجيل دخول" />} />
				<Route path="/categories" element={<AllCategories />} />
				<Route path="/products" element={<AllCategories />} />
				<Route path="/search" element={<SearchPage />} />
				<Route path="/product/:id" element={<ProductInfo />} />
				<Route path="/admin" element={
					<ProtectedRoute allowedRanks={['admin']}>
						<div>صفحة الادمن</div>
					</ProtectedRoute>
				} />
				<Route path="/unauthorized" element={<div className="text-red-500 text-center">مش مصرح ليك تدخل هنا</div>} />
				<Route path="*" element={<div className="text-center text-4xl">صفحة مش موجودة</div>} />
			</Routes>
		</div>
	);
}

export default App;

