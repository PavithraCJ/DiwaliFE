
import React, { useEffect, useState } from 'react';
import { Home, Package, Tag, Plus, DollarSign } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DisplayPayments = () => {
	const [payments, setPayments] = useState([]);
	const [loading, setLoading] = useState(true);
	const [modalImage, setModalImage] = useState(null);
	const navigate = useNavigate();

		// Sidebar items
			const sidebarItems = [
				{
					icon: Home,
					label: "Dashboard",
					onClick: () => navigate("/add")
				},
				{
					icon: Package,
					label: "Products",
					onClick: () => navigate("/products"),
					active: false
				},
				{
					icon: Tag,
					label: "Categories",
					onClick: () => navigate("/categories")
				},
				{
					icon: Plus,
					label: "Add Category",
					onClick: () => navigate("/add-category"),
					highlight: true
				},
				{
					icon: DollarSign,
					label: "Display Payments",
					onClick: () => navigate("/display-payments"),
					active: true
				}
			];

	useEffect(() => {
		const fetchPayments = async () => {
			try {
				const res = await fetch('http://localhost:7500/api/payment');
				const data = await res.json();
				setPayments(data);
			} catch (err) {
				// handle error
			} finally {
				setLoading(false);
			}
		};
		fetchPayments();
	}, []);

	if (loading) {
		return <div className="text-center py-10">Loading payments...</div>;
	}

	return (
		<div className="min-h-screen w-screen bg-gray-50 flex">
			{/* Sidebar */}
							<aside className="w-64 bg-white shadow-lg flex flex-col gap-6">
								<div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
									<div className="flex items-center space-x-3">
										<div className="p-2 bg-blue-600 rounded-lg">
											<Package className="w-5 h-5 text-white" />
										</div>
										<span className="text-lg font-semibold text-gray-900">Admin Panel</span>
									</div>
								</div>
								<nav className="flex-1 px-4 py-6 space-y-2">
									{sidebarItems.map((item, index) => (
										<button
											key={index}
											onClick={item.onClick}
											className={`w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg transition-colors duration-200 ${
												item.active
													? 'bg-blue-50 text-blue-700 border border-blue-200'
													: item.highlight
													? 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'
													: 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
											}`}
										>
											<item.icon className={`w-5 h-5 ${item.active ? 'text-blue-600' : item.highlight ? 'text-green-600' : 'text-gray-500'}`} />
											<span className="font-medium">{item.label}</span>
										</button>
									))}
								</nav>
							</aside>

			{/* Main Content */}
			<main className="flex-1 py-10 px-8">
				<h2 className="text-3xl font-bold text-green-700 mb-8">Payment Confirmations</h2>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{payments.map(payment => (
						<div key={payment._id} className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center">
							<img
								src={payment.screenshot}
								alt={`Screenshot for ${payment.orderNo}`}
								className="w-full h-64 object-contain rounded mb-4 border cursor-pointer"
								onClick={() => setModalImage(payment.screenshot)}
							/>
							<div className="w-full">
								<div className="font-bold text-lg text-pink-700 mb-2">Order No: {payment.orderNo}</div>
								<div className="text-gray-700 mb-1">UTR No: {payment.utrNo}</div>
								<div className="text-gray-700 mb-1">Mobile: {payment.mobile}</div>
								<div className="text-gray-700 mb-1">Order Type: {payment.orderType}</div>
								<div className="text-xs text-gray-400 mt-2">Submitted: {new Date(payment.createdAt).toLocaleString()}</div>
							</div>
						</div>
					))}
				</div>

				{/* Image Modal */}
				{modalImage && (
					<div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70" onClick={() => setModalImage(null)}>
						<div className="bg-white rounded-lg p-4 max-w-2xl w-full" onClick={e => e.stopPropagation()}>
							<div className="flex justify-end mb-2">
								<button onClick={() => setModalImage(null)} className="text-gray-600 px-2 text-xl">✕</button>
							</div>
							<img src={modalImage} alt="Expanded" className="w-full h-auto object-contain rounded" />
						</div>
					</div>
				)}
			</main>
		</div>
	);
};

export default DisplayPayments;
