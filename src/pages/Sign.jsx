import { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
const Sign = ({ H1, fullName, H4, link}) => {
	const [FullName, setFullName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const navigate = useNavigate();

	return (
		<div className=" h-screen  flex items-center justify-center">
			<div className="p-8 gap-2 border  border-black rounded-lg w-1/2 h-3/5 flex flex-col items-center justify-center">
				<h1 className="text-2xl font-bold">{H1}</h1>
				<form className=" flex flex-col gap-4 w-full items-center justify-between">
					<input value={FullName} onChange={(e) => setFullName(e.target.value)} className={`w-full border ${fullName ? 'block' : 'hidden'} border-black rounded-lg p-2`} type="text" placeholder="الاسم ثلاثي" />
					<input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-black rounded-lg p-2" type="email" placeholder="البريد الإلكتروني" />
					<input value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border border-black rounded-lg p-2" type="password" placeholder="كلمة المرور" />
					<button className="w-1/2 bg-black text-white py-2 px-4 rounded-lg" type="submit">{H1}</button>
				</form>
				<p> {H4} <Link className="text-blue-500 hover:underline" to={link === "إنشاء حساب" ? "/register" : "/login"}>{link}</Link></p>
			</div>
		</div>
	);
};

export default Sign;