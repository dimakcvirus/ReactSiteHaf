import styled from 'styled-components';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import img_backraund from '../../public/Addres/contacts-section-background.jpg';

const AdresContainer = ({ className }) => {
	const containerRef = useRef(null);
	const [startY, setStartY] = useState(0);

	useEffect(() => {
		const handleLoad = () => {
			if (containerRef.current) {
				setStartY(containerRef.current.offsetTop);
			}
		};

		handleLoad();
		window.addEventListener('load', handleLoad);
		return () => window.removeEventListener('load', handleLoad);
	}, []);

	const { scrollY } = useScroll();

	// Вычисляем прогресс скролла относительно позиции контейнера
	const progress = useTransform(
		scrollY,
		[startY - 600, startY + 300], // от 600px перед контейнером до 300px внутри
		[0, 1],
	);

	// Двигаем изображение вниз
	const y = useTransform(progress, [0, 1], [-100, 200]);

	// Координаты центра карты
	const center = [50.56609, 36.59087];

	// Местоположения для меток
	const markers = [
		{
			id: 1,
			position: [50.5395867, 36.5728801],
			text: 'Дубовое, Шоссейная улица, 2',
		},
		{
			id: 2,
			position: [50.5959748, 36.601337],
			text: 'г.Белгород пр-кт Славы 20',
		},
	];

	// Состояние для управления координатами центра и уровня зума карты
	const [mapCenter, setMapCenter] = useState(center);
	const [zoomLevel, setZoomLevel] = useState(11.5);

	// Функция для изменения вида карты при клике на маркер
	const handleZoomToMarker = (position) => {
		setMapCenter(position); // Центр для выбранного адреса
		setZoomLevel(20); // Уровень зума
	};

	// Компонент для обновления карты
	function ChangeMapView() {
		const map = useMap();
		map.setView(mapCenter, zoomLevel); // Изменение центра и уровня зума карты
		return null; // Не рендерим ничего
	}

	return (
		<div ref={containerRef} className={className}>
			<div className="parallax-bg">
				<motion.div className="parallax-image" style={{ y }}>
					<img src={img_backraund} alt="фон" />
				</motion.div>
			</div>
			<div className="group_container">
				<div className="contact-card">
					<p className="section-kicker">Мы на связи</p>
					<h2>Закажи бесплатный замер</h2>
					<p>
						Позвоните нам или напишите — поможем выбрать решение и ответим на
						вопросы.
					</p>
					<div>
						<p>
							Дубовое, улица Шоссейная, 2<br />
							+7 (4722) 50-55-33
						</p>
					</div>
					<div>
						<p>
							Белгород, проспект Славы, 20
							<br />
							+7 (4722) 50-55-50
						</p>
					</div>
					<a className="">mailbox@tdhafner.ru</a>
				</div>

				<div className="map-container">
					<MapContainer
						center={mapCenter}
						zoom={zoomLevel}
						style={{ height: '100%', width: '100%' }}
					>
						<TileLayer
							url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
							attribution="© <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors"
						/>

						<ChangeMapView />

						{markers.map((marker) => (
							<Marker
								key={marker.id}
								position={marker.position}
								icon={
									new L.Icon({
										iconUrl:
											'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
										iconSize: [25, 41],
										iconAnchor: [12, 41],
									})
								}
								eventHandlers={{
									click: () => handleZoomToMarker(marker.position),
								}}
							>
								<Popup>{marker.text}</Popup>
							</Marker>
						))}
					</MapContainer>

					<div className="overlay"></div>
				</div>
			</div>
		</div>
	);
};

export const Adres = styled(AdresContainer)`
	--ink: #0f0f0f;
	--navy: #151c32 --paper: #fff;
	--mist: #f3f4f5;
	--line: #e2e4e8;
	--copy: #4a4e57;
	--content: 1200px;
	position: relative;
	transform: translateZ(0);
	height: 720px;
	overflow: hidden;
	display: flex;
	align-items: center;
	justify-content: center;
	margin: 25px 0 0 0;
	padding: 0;
	.leaflet-control-attribution {
		display: none !important;
	}
	.parallax-bg {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		overflow: hidden;
		z-index: 0;
	}

	.parallax-image {
		width: 100%;
		height: 800px;
		position: absolute;
		top: -100px;
	}

	.parallax-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center;
	}

	.group_container {
		display: flex;
		justify-content: space-between;
		width: 1100px;
		height: 474px;
		margin: 0 auto;
		z-index: 1;
		position: relative;
		gap: 28px;
	}

	.contact-card {
		padding: 34px;
		background: rgba(255, 255, 255, 0.97);
		color: var(--navy);
		border-radius: 5px;
	}
	.contact-card p {
		margin: 22px 0 0;
		color: var(--copy);
		font-size: 14px;
		line-height: 1.7;
	}
	.contact-card h2 {
		color: var(--navy);
		font-size: 30px;
	}
	.contact-card a {
		display: inline-block;
		margin-top: 30px;
		color: var(--navy);
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	h6 {
		font-family: 'PT Sans Narrow', sans-serif;
		font-weight: 400;
		font-size: 25px;
		letter-spacing: 1px;
	}

	.map-container {
		width: 650px;
		height: 474px;
		position: relative;
	}

	.leaflet-container {
		height: 100%;
		z-index: 1;
	}

	.overlay {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background: rgba(61, 145, 240, 0.3);
		z-index: 2;
		pointer-events: none;
	}
`;
