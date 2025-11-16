'use client';

import { useState } from 'react';

export default function Contact() {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		message: '',
	});
	const [errors, setErrors] = useState<{
		name?: string;
		email?: string;
		message?: string;
	}>({});
	const [isSubmitted, setIsSubmitted] = useState(false);

	const validateEmail = (email: string): boolean => {
		return email.includes('@') && email.length > 3;
	};

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
	) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
		// Очищаем ошибку при вводе
		if (errors[name as keyof typeof errors]) {
			setErrors((prev) => ({ ...prev, [name]: undefined }));
		}
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		const newErrors: typeof errors = {};

		// Валидация
		if (!formData.name.trim()) {
			newErrors.name = 'Пожалуйста, введите имя';
		}
		if (!formData.email.trim()) {
			newErrors.email = 'Пожалуйста, введите email';
		} else if (!validateEmail(formData.email)) {
			newErrors.email = 'Email должен содержать символ @';
		}
		if (!formData.message.trim()) {
			newErrors.message = 'Пожалуйста, введите сообщение';
		}

		if (Object.keys(newErrors).length > 0) {
			setErrors(newErrors);
			return;
		}

		// Здесь можно добавить отправку формы на сервер
		console.log('Form submitted:', formData);
		setIsSubmitted(true);
		setFormData({ name: '', email: '', message: '' });

		// Сброс сообщения об успехе через 5 секунд
		setTimeout(() => setIsSubmitted(false), 5000);
	};

	return (
		<section id="contact" className="py-20 bg-white">
			<div className="container mx-auto px-4">
				<div className="max-w-2xl mx-auto">
					<h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
						Связаться со мной
					</h2>

					{isSubmitted && (
						<div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
							Спасибо! Ваше сообщение отправлено. Я свяжусь с вами в ближайшее
							время.
						</div>
					)}

					<form onSubmit={handleSubmit} className="space-y-6">
						<div>
							<label
								htmlFor="name"
								className="block text-sm font-medium text-gray-700 mb-2"
							>
								Имя *
							</label>
							<input
								type="text"
								id="name"
								name="name"
								value={formData.name}
								onChange={handleChange}
								className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
									errors.name ? 'border-red-500' : 'border-gray-300'
								}`}
								placeholder="Ваше имя"
							/>
							{errors.name && (
								<p className="mt-1 text-sm text-red-600">{errors.name}</p>
							)}
						</div>

						<div>
							<label
								htmlFor="email"
								className="block text-sm font-medium text-gray-700 mb-2"
							>
								Email *
							</label>
							<input
								type="email"
								id="email"
								name="email"
								value={formData.email}
								onChange={handleChange}
								className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
									errors.email ? 'border-red-500' : 'border-gray-300'
								}`}
								placeholder="your@email.com"
							/>
							{errors.email && (
								<p className="mt-1 text-sm text-red-600">{errors.email}</p>
							)}
						</div>

						<div>
							<label
								htmlFor="message"
								className="block text-sm font-medium text-gray-700 mb-2"
							>
								Сообщение *
							</label>
							<textarea
								id="message"
								name="message"
								value={formData.message}
								onChange={handleChange}
								rows={6}
								className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
									errors.message ? 'border-red-500' : 'border-gray-300'
								}`}
								placeholder="Ваше сообщение"
							/>
							{errors.message && (
								<p className="mt-1 text-sm text-red-600">{errors.message}</p>
							)}
						</div>

						<button
							type="submit"
							className="w-full px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
						>
							Отправить сообщение
						</button>
					</form>
				</div>
			</div>
		</section>
	);
}
