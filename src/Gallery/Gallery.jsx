import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import './Gallery.css';

const images = [
	'4.jpg',
	'8.jpg',
	'dsc_1538.jpg',
	'thumbs_11.jpg',
	'thumbs_16.jpg',
	'thumbs_23.jpg',
	'thumbs_dsc_1580.jpg',
	'dsc08350111111111.jpg',
	'thumbs_dsc0846811111.jpg',
	'thumbs_dsc08453111111.jpg',
	'thumbs_dsc0834011111111.jpg',
	'thumbs_dsc0847511111111111.jpg',
];

export const Gallery = () => {
	const [selectedImage, setSelectedImage] = useState(null);

	// Закрытие полноэкранного просмотра клавишей Escape
	useEffect(() => {
		const handleKeyDown = (event) => {
			if (event.key === 'Escape') {
				setSelectedImage(null);
			}
		};

		window.addEventListener('keydown', handleKeyDown);

		return () => {
			window.removeEventListener('keydown', handleKeyDown);
		};
	}, []);

	// Блокировка прокрутки страницы при открытом фото
	useEffect(() => {
		document.body.style.overflow = selectedImage ? 'hidden' : '';

		return () => {
			document.body.style.overflow = '';
		};
	}, [selectedImage]);

	return (
		<section className="gallery-section">
			<Swiper
				modules={[Navigation, Pagination]}
				navigation
				pagination={{
					clickable: true,
				}}
				slidesPerView={1}
				spaceBetween={0}
				speed={600}
				loop={images.length > 1}
				className="gallery-swiper"
			>
				{images.map((image) => (
					<SwiperSlide key={image}>
						<img
							src={`/Gallery/${image}`}
							alt="Выполненная работа Hafner"
							loading="lazy"
							onClick={() => setSelectedImage(image)}
						/>
					</SwiperSlide>
				))}
			</Swiper>

			{selectedImage && (
				<div className="gallery-lightbox" onClick={() => setSelectedImage(null)}>
					<button
						className="gallery-lightbox-close"
						onClick={() => setSelectedImage(null)}
						aria-label="Закрыть фотографию"
					>
						&times;
					</button>

					<img
						src={`/Gallery/${selectedImage}`}
						alt="Увеличенная фотография работы Hafner"
						onClick={(event) => event.stopPropagation()}
					/>
				</div>
			)}
		</section>
	);
};
