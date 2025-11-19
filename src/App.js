import React, { useState } from "react";
import {
	Monitor,
	Cpu,
	HardDrive,
	Settings,
	CheckCircle,
	Clock,
	DollarSign,
	Phone,
	Mail,
	MapPin,
	Menu,
	X,
} from "lucide-react";

export default function ComputerRepairWebsite() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [formData, setFormData] = useState({
		name: "",
		phone: "",
		service: "",
		message: "",
	});

	const services = [
		{
			icon: <Monitor className="w-12 h-12" />,
			title: "Instal Ulang Windows",
			description:
				"Instal ulang Windows 10/11 dengan driver lengkap dan software essential",
			price: "Rp 75.000",
		},
		{
			icon: <Cpu className="w-12 h-12" />,
			title: "Upgrade Hardware",
			description:
				"Upgrade RAM, SSD, dan komponen lainnya untuk performa maksimal",
			price: "Mulai Rp 50.000",
		},
		{
			icon: <HardDrive className="w-12 h-12" />,
			title: "Recovery Data",
			description:
				"Pemulihan data yang hilang atau terhapus dari hard drive atau SSD",
			price: "Rp 150.000",
		},
		{
			icon: <Settings className="w-12 h-12" />,
			title: "Maintenance PC",
			description:
				"Pembersihan, optimasi sistem, dan perawatan berkala komputer Anda",
			price: "Rp 100.000",
		},
	];

	const features = [
		{
			icon: <CheckCircle className="w-8 h-8" />,
			title: "Garansi Layanan",
			description: "Garansi 30 hari untuk setiap layanan yang kami berikan",
		},
		{
			icon: <Clock className="w-8 h-8" />,
			title: "Cepat & Tepat",
			description: "Pengerjaan cepat, mayoritas selesai dalam 1-2 jam",
		},
		{
			icon: <DollarSign className="w-8 h-8" />,
			title: "Harga Terjangkau",
			description: "Harga kompetitif dengan kualitas layanan terbaik",
		},
	];

	const handleSubmit = (e) => {
		e.preventDefault();
		alert(`Terima kasih ${formData.name}! Kami akan segera menghubungi Anda.`);
		setFormData({ name: "", phone: "", service: "", message: "" });
	};

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	return (
		<div className="min-h-screen bg-gray-50">
			{/* Navigation */}
			<nav className="bg-white shadow-md fixed w-full top-0 z-50">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center h-16">
						<div className="flex items-center">
							<Monitor className="w-8 h-8 text-blue-600" />
							<span className="ml-2 text-xl font-bold text-gray-800">
								TechFix Computer
							</span>
						</div>

						{/* Desktop Menu */}
						<div className="hidden md:flex space-x-8">
							<a
								href="#home"
								className="text-gray-700 hover:text-blue-600 transition">
								Beranda
							</a>
							<a
								href="#services"
								className="text-gray-700 hover:text-blue-600 transition">
								Layanan
							</a>
							<a
								href="#about"
								className="text-gray-700 hover:text-blue-600 transition">
								Tentang
							</a>
							<a
								href="#contact"
								className="text-gray-700 hover:text-blue-600 transition">
								Kontak
							</a>
						</div>

						{/* Mobile Menu Button */}
						<button
							className="md:hidden"
							onClick={() => setIsMenuOpen(!isMenuOpen)}>
							{isMenuOpen ? (
								<X className="w-6 h-6" />
							) : (
								<Menu className="w-6 h-6" />
							)}
						</button>
					</div>
				</div>

				{/* Mobile Menu */}
				{isMenuOpen && (
					<div className="md:hidden bg-white border-t">
						<div className="px-2 pt-2 pb-3 space-y-1">
							<a
								href="#home"
								className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded">
								Beranda
							</a>
							<a
								href="#services"
								className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded">
								Layanan
							</a>
							<a
								href="#about"
								className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded">
								Tentang
							</a>
							<a
								href="#contact"
								className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded">
								Kontak
							</a>
						</div>
					</div>
				)}
			</nav>

			{/* Hero Section */}
			<section
				id="home"
				className="pt-24 pb-12 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
				<div className="max-w-7xl mx-auto">
					<div className="text-center text-white py-20">
						<h1 className="text-4xl md:text-6xl font-bold mb-6">
							Jasa Instal Ulang Komputer Profesional
						</h1>
						<p className="text-xl md:text-2xl mb-8">
							Solusi cepat dan terpercaya untuk semua masalah komputer Anda
						</p>
						<a
							href="#contact"
							className="inline-block bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition transform hover:scale-105">
							Hubungi Kami Sekarang
						</a>
					</div>
				</div>
			</section>

			{/* Features Section */}
			<section className="py-12 px-4">
				<div className="max-w-7xl mx-auto">
					<div className="grid md:grid-cols-3 gap-8">
						{features.map((feature, index) => (
							<div
								key={index}
								className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition">
								<div className="text-blue-600 flex justify-center mb-4">
									{feature.icon}
								</div>
								<h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
								<p className="text-gray-600">{feature.description}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Services Section */}
			<section id="services" className="py-16 px-4 bg-gray-100">
				<div className="max-w-7xl mx-auto">
					<div className="text-center mb-12">
						<h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
							Layanan Kami
						</h2>
						<p className="text-gray-600 text-lg">
							Berbagai layanan komputer untuk kebutuhan Anda
						</p>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
						{services.map((service, index) => (
							<div
								key={index}
								className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition transform hover:-translate-y-2">
								<div className="text-blue-600 mb-4">{service.icon}</div>
								<h3 className="text-xl font-semibold mb-2">{service.title}</h3>
								<p className="text-gray-600 mb-4">{service.description}</p>
								<p className="text-blue-600 font-bold text-lg">
									{service.price}
								</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* About Section */}
			<section id="about" className="py-16 px-4">
				<div className="max-w-7xl mx-auto">
					<div className="grid md:grid-cols-2 gap-12 items-center">
						<div>
							<h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
								Tentang Kami
							</h2>
							<p className="text-gray-600 mb-4 text-lg">
								TechFix Computer adalah penyedia jasa service dan instal ulang
								komputer terpercaya dengan pengalaman lebih dari 5 tahun di
								bidangnya.
							</p>
							<p className="text-gray-600 mb-4 text-lg">
								Kami melayani dengan profesional, cepat, dan memberikan hasil
								terbaik untuk setiap pelanggan kami. Tim teknisi kami
								berpengalaman dan terlatih menangani berbagai masalah komputer.
							</p>
							<p className="text-gray-600 text-lg">
								Kepuasan pelanggan adalah prioritas utama kami. Kami siap
								membantu menyelesaikan masalah komputer Anda kapan saja.
							</p>
						</div>
						<div className="bg-gradient-to-br from-blue-500 to-blue-700 p-8 rounded-lg text-white">
							<h3 className="text-2xl font-bold mb-6">Mengapa Memilih Kami?</h3>
							<ul className="space-y-4">
								<li className="flex items-start">
									<CheckCircle className="w-6 h-6 mr-3 flex-shrink-0 mt-1" />
									<span>Teknisi berpengalaman dan bersertifikat</span>
								</li>
								<li className="flex items-start">
									<CheckCircle className="w-6 h-6 mr-3 flex-shrink-0 mt-1" />
									<span>Harga transparan tanpa biaya tersembunyi</span>
								</li>
								<li className="flex items-start">
									<CheckCircle className="w-6 h-6 mr-3 flex-shrink-0 mt-1" />
									<span>Layanan antar-jemput gratis area tertentu</span>
								</li>
								<li className="flex items-start">
									<CheckCircle className="w-6 h-6 mr-3 flex-shrink-0 mt-1" />
									<span>Garansi untuk setiap pekerjaan</span>
								</li>
							</ul>
						</div>
					</div>
				</div>
			</section>

			{/* Contact Section */}
			<section id="contact" className="py-16 px-4 bg-gray-100">
				<div className="max-w-7xl mx-auto">
					<div className="text-center mb-12">
						<h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
							Hubungi Kami
						</h2>
						<p className="text-gray-600 text-lg">
							Siap membantu menyelesaikan masalah komputer Anda
						</p>
					</div>

					<div className="grid md:grid-cols-2 gap-12">
						{/* Contact Form */}
						<div className="bg-white p-8 rounded-lg shadow-md">
							<h3 className="text-2xl font-semibold mb-6">Kirim Pesan</h3>
							<form onSubmit={handleSubmit}>
								<div className="mb-4">
									<label className="block text-gray-700 mb-2">Nama</label>
									<input
										type="text"
										name="name"
										value={formData.name}
										onChange={handleChange}
										className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
										required
									/>
								</div>
								<div className="mb-4">
									<label className="block text-gray-700 mb-2">
										Nomor Telepon
									</label>
									<input
										type="tel"
										name="phone"
										value={formData.phone}
										onChange={handleChange}
										className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
										required
									/>
								</div>
								<div className="mb-4">
									<label className="block text-gray-700 mb-2">Layanan</label>
									<select
										name="service"
										value={formData.service}
										onChange={handleChange}
										className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
										required>
										<option value="">Pilih Layanan</option>
										<option value="instal">Instal Ulang Windows</option>
										<option value="upgrade">Upgrade Hardware</option>
										<option value="recovery">Recovery Data</option>
										<option value="maintenance">Maintenance PC</option>
									</select>
								</div>
								<div className="mb-6">
									<label className="block text-gray-700 mb-2">Pesan</label>
									<textarea
										name="message"
										value={formData.message}
										onChange={handleChange}
										rows="4"
										className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
										required></textarea>
								</div>
								<button
									type="submit"
									className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
									Kirim Pesan
								</button>
							</form>
						</div>

						{/* Contact Info */}
						<div>
							<div className="bg-white p-8 rounded-lg shadow-md mb-6">
								<h3 className="text-2xl font-semibold mb-6">
									Informasi Kontak
								</h3>
								<div className="space-y-4">
									<div className="flex items-start">
										<Phone className="w-6 h-6 text-blue-600 mr-4 flex-shrink-0" />
										<div>
											<p className="font-semibold">Telepon</p>
											<p className="text-gray-600">+62 812-3456-7890</p>
										</div>
									</div>
									<div className="flex items-start">
										<Mail className="w-6 h-6 text-blue-600 mr-4 flex-shrink-0" />
										<div>
											<p className="font-semibold">Email</p>
											<p className="text-gray-600">info@techfixcomputer.com</p>
										</div>
									</div>
									<div className="flex items-start">
										<MapPin className="w-6 h-6 text-blue-600 mr-4 flex-shrink-0" />
										<div>
											<p className="font-semibold">Alamat</p>
											<p className="text-gray-600">
												Jl. Teknologi No. 123, Surabaya, Jawa Timur
											</p>
										</div>
									</div>
								</div>
							</div>

							<div className="bg-blue-600 text-white p-8 rounded-lg shadow-md">
								<h3 className="text-xl font-semibold mb-4">Jam Operasional</h3>
								<div className="space-y-2">
									<p>Senin - Jumat: 08.00 - 20.00</p>
									<p>Sabtu: 08.00 - 17.00</p>
									<p>Minggu: 10.00 - 15.00</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* Footer */}
			<footer className="bg-gray-800 text-white py-8 px-4">
				<div className="max-w-7xl mx-auto text-center">
					<div className="flex items-center justify-center mb-4">
						<Monitor className="w-8 h-8 text-blue-400" />
						<span className="ml-2 text-xl font-bold">TechFix Computer</span>
					</div>
					<p className="text-gray-400 mb-4">
						Solusi terpercaya untuk semua kebutuhan komputer Anda
					</p>
					<p className="text-gray-500 text-sm">
						&copy; 2024 TechFix Computer. All rights reserved.
					</p>
				</div>
			</footer>
		</div>
	);
}
