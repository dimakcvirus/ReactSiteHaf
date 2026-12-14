import styled from 'styled-components';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

import paralax_img from '../../public/Parallax/advantages-parallax-background.jpg';
import zam from '../../public/Parallax/замер-монтаж.png';
import rab from '../../public/Parallax/семь-дней-в-неделю.png';
import gar from '../../public/Parallax/гарантия-1.png';
import ras from '../../public/Parallax/рассрочка.png';

const ParallaxContainer = ({ className }) => {
	// const mass = [
	// 	{ id: 1, text: '3 дня от замера до монтажа', img: zam },
	// 	{ id: 2, text: 'Работаем 7 дней в неделю', img: rab },
	// 	{ id: 3, text: 'Гарантия на изделия до 7 лет', img: gar },
	// 	{ id: 4, text: 'Рассрочка', img: ras },
	// ];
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

	return (
		<div ref={containerRef} className={className}>
			<div className="parallax-bg">
				<motion.div className="parallax-image" style={{ y }}>
					<img src={paralax_img} alt="" />
				</motion.div>
			</div>
			{/* {mass.map((item) => (
				<div key={item.id} className="content">
					<img src={item.img} alt="" />
					<h5>{item.text}</h5>
				</div>
			))} */}
			<div className="container">
				<div className="advantages-head">
					<p className="section-kicker">Почему выбирают Hafner</p>
					<h2>Комфорт начинается с првильного окна</h2>
				</div>
				<div className="advantages-grid">
					<div className="advantage">
						<strong>От 3 дней</strong>
						<span>от замера до монтажа</span>
					</div>
					<div className="advantage">
						<strong>От 3 дней</strong>
						<span>от замера до монтажа</span>
					</div>
					<div className="advantage">
						<strong>От 3 дней</strong>
						<span>от замера до монтажа</span>
					</div>
					<div className="advantage">
						<strong>От 3 дней</strong>
						<span>от замера до монтажа</span>
					</div>
				</div>
			</div>
		</div>
	);
};

export const Parallax = styled(ParallaxContainer)`
	position: relative; /* ← для framer-motion */
	transform: translateZ(0); /* ← принудительный контекст */
	height: 475px;
	overflow: hidden;
	display: flex;
	align-items: center;
	justify-content: center;
	margin: 0;
	padding: 0;

	--ink: #0f0f0f;
	--navy: #151c32;
	--paper: #fff;
	--mist: #f3f4f5;
	--line: #e2e4e8;
	--copy: #4a4e57;
	--content: 1200px;
	.container {
		position: relative;
		z-index: 2;
		/* display: flex; */
		/* flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center; */
		width: min(var(--content), calc(100% - 48px));
		padding: 0 10px 0 10px;
	}
	.advantages-head {
		max-width: 640px;
		margin-bottom: 30px;
	}
	.section-kicker {
		margin: 0 0 8px;
		color: #6a6e77;
		font:
			600 11px Montserrat,
			Arial,
			sans-serif;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}
	.advantages-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 22px;
	}
	.advantages-head h2 {
		color: #fff;
		font-size: 31px;
	}
	.advantage {
		border-top: 1px solid rgba(255, 255, 255, 0.25);
		padding-top: 17px;
		color: #fff;
	}
	.advantage strong {
		display: block;
		margin-bottom: 7px;
		font:
			600 15px Montserrat,
			Arial,
			sans-serif;
	}
	.advantage span {
		color: rgba(255, 255, 255, 0.74);
		font-size: 13px;
	}
	.content img {
		width: 80px;
		height: 80px;
		margin-bottom: 10px;
		display: block;
	}

	.content h5 {
		font-family: 'Roboto Slab';
		font-weight: 400;
		font-size: 32px;
		color: #fff;
		margin: 0;
		line-height: 1.2;
	}

	.parallax-bg {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%; /* ← ровно 600px */
		z-index: 1;
		pointer-events: none;
		overflow: hidden;
	}

	.parallax-image {
		width: 100%;
		height: 800px; /* ← больше, чтобы было что двигать */
		position: absolute;
		top: -100px; /* ← начальный сдвиг вверх */
	}

	.parallax-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center;
	}
`;
