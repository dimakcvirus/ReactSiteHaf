import styled from 'styled-components';
import { Service } from './Service';

const ServicesContainer = ({ className }) => {
	const mass = [
		{
			id: 1,
			img: '../../public/Services/Бесплатный_замер_окон.jpg',
			text: 'Бесплатный замер окон',
		},
		{
			id: 2,
			img: '../../public/Services/Остеклене_балконов_и_лоджий.jpg',
			text: 'Остеклений балконов и лоджий',
		},
		{
			id: 3,
			img: '../../public/Services/Изготовление_окон_на_заказ.jpg',
			text: 'Изготовление окон на заказ',
		},
		{
			id: 4,
			img: '../../public/Services/Моннтаж_по_ГОСТУ.jpeg',
			text: 'Монтаж по ГОСТУ',
		},
		{
			id: 5,
			img: '../../public/Services/Отделка_откосов.jpg',
			text: 'Отделка откосов',
		},
		{
			id: 6,
			img: '../../public/Services/Заммена_и_установка_фурнитуры.png',
			text: 'Замена и установка фурнитуры',
		},
	];
	return (
		<div className={className}>
			<div className="container">
				<div className="services_text">
					<div>
						<p className="kicker">От замера до установки</p>
						<h2>Услуги</h2>
					</div>
					<a className="services-link"> Все услуги → </a>
				</div>
			</div>
			<Service mass={mass} />
		</div>
	);
};

export const Services = styled(ServicesContainer)`
	--ink: #0f0f0f;
	--navy: #151c32;
	--paper: #fff;
	--mist: #f3f4f5;
	--line: #e2e4e8;
	--copy: #4a4e57;
	--content: 1200px;
	background: #f7f8f9;
	padding: 40px 0;

	.container {
		width: min(var(--content), calc(100% - 48px));
		margin: 0 auto;
	}
	.services_text {
		display: flex;
		align-items: end;
		justify-content: space-between;
		gap: 24px;
		margin-bottom: 32px;
	}
	h2 {
		color: var(--navy);
		font-size: clamp(30px, 3.4vw, 40px);
		line-height: 1.18;
		letter-spacing: -0.03em;
	}
	.kicker {
		margin: 0 0 8px;
		color: #6a6e77;
		font:
			600 11px Montserrat,
			Arial,
			sans-serif;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}

	.services-link {
		color: var(--navy);
		font:
			600 13px Montserrat,
			Arial,
			sans-serif;
		white-space: nowrap;
		border-bottom: 1px solid #8790a3;
		padding-bottom: 5px;
	}
`;
