import styled from 'styled-components';

const BannerTextContainer = ({ className }) => {
	return (
		<div className={className}>
			<div className="hero-content">
				<p className="eyebrow">Производство · доставка · монтаж</p>
				<h1 id="hero-title">Окна для дома, где ценят комфорт</h1>
				<p className="hero-copy">
					Подберём оконную систему под ваш дом, изготовим по размеру и аккуратно
					установим.
				</p>
				<p className="hero-note">Изготовление окон на заказ</p>
			</div>
		</div>
	);
};

export const BannerText = styled(BannerTextContainer)`
	position: absolute;
	z-index: 2;
	inset: 0;
	width: 50%;
	height: 100%;

	background: linear-gradient(
		90deg,
		rgba(21, 28, 50, 0.94) 0%,
		rgba(21, 28, 50, 0.82) 65%,
		rgba(21, 28, 50, 0.2) 90%,
		rgba(21, 28, 50, 0) 100%
	);

	display: flex;
	align-items: center;
	padding-left: 8%;

	.hero-content {
		max-width: 570px;
		padding: 30px 0;
	}
	.eyebrow {
		margin: 0 0 18px;
		color: rgba(255, 255, 255, 0.78);
		font:
			600 12px Montserrat,
			Arial,
			sans-serif;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}
	h1 {
		max-width: 570px;
		font-size: clamp(38px, 5vw, 56px);
		line-height: 1.1;
		letter-spacing: -0.035em;
		font-weight: 700;
		color: white;
	}
	.hero-copy {
		max-width: 460px;
		margin: 22px 0 28px;
		color: rgba(255, 255, 255, 0.88);
		font-size: 17px;
		line-height: 1.65;
	}
	.hero-note {
		margin: 18px 0 0;
		color: rgba(255, 255, 255, 0.68);
		font-size: 12px;
	}
`;

<p class="hero-note">Изготовление окон на заказ</p>;
