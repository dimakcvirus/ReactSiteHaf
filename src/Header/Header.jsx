import styled from 'styled-components';
import { Link } from 'react-router-dom';
import logo from '../../public/logo.png';
import logoo from '../assets/hafner-horizontal.svg';
import vk from '../../public/vk.png';
import ok from '../../public/ok.svg';
import calculate from '../../public/calculate.png';
import measuring from '../../public/z.png';
import { ProductUslug } from '../ProductUslug/ProductUslug';

export const Header = () => {
	return (
		<HeaderWrapper>
			{/* верхняя часть */}

			<div className="utility-bar">
				<div className="container utility-inner">
					<span>Окна и оконные системы в Белгороде</span>
					<span>Работаем ежедневно гарантия до 7 лет </span>
				</div>
			</div>
			<div className="site-header">
				<div className="container header-inner">
					<a className="brand"></a>
					<Link to="/">
						<img src={logoo} className="header__logo" />
					</Link>
					<nav className="main-nav">
						<Link to="/company" className="no-style-link">
							<span className="header__nav-item">О компании</span>
						</Link>
						<Link to="/ProductUslug" className="no-style-link">
							<span className="header__nav-item">Продукция и услуги</span>
						</Link>

						{/* <Link to="/ForPartners" className="no-style-link">
						<span className="header__nav-item">Для партнеров</span>
					</Link> */}
						<Link to="/ForDealers" className="no-style-link">
							<span className="header__nav-item">Для дилеров</span>
						</Link>
						{/* <Link to="" className="no-style-link">
						<span className="header__nav-item">Акции</span>
					</Link>
					<Link to="" className="no-style-link">
						<span className="header__nav-item">Партнеры</span>
					</Link> */}
						<Link to="" className="no-style-link">
							<span className="header__nav-item">Контакты</span>
						</Link>
					</nav>
					<div className="header-contact">
						<a className="phone"> +7 (4722) 50-55-33</a>
						<a className="button">Бесплатный замер</a>
					</div>
				</div>
			</div>
		</HeaderWrapper>
	);
};

export const HeaderWrapper = styled.header`
	background: #29293a;
	color: #fff;
	--navy: #151c32;
	--content: 1200px;
	.utility-bar {
		background: #151c32;
		color: #fff;
		font-size: 12px;
	}
	.utility-inner {
		min-height: 34px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 20px;
	}
	.header-inner {
		min-height: 88px;
		display: flex;
		align-items: center;
		gap: 36px;
	}
	.main-nav {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: clamp(18px, 2.5vw, 36px);
		margin-left: auto;
		color: black;
		font:
			600 13px Montserrat,
			Arial,
			sans-serif;
	}
	.header-contact {
		display: flex;
		align-items: center;
		gap: 18px;
		color: black;
	}
	.phone {
		font:
			600 16px Montserrat,
			Arial,
			sans-serif;
		white-space: nowrap;
	}
	.button {
		display: inline-flex;
		min-height: 48px;
		align-items: center;
		justify-content: center;
		padding: 0 22px;
		border: 1px solid var(--navy);
		background: var(--navy);
		color: #fff;
		border-radius: 4px;
		font:
			600 13px Montserrat,
			Arial,
			sans-serif;
		transition:
			background 0.2s,
			color 0.2s;
	}
	.site-header {
		background: #fff;
	}

	.no-style-link {
		text-decoration: none;
		color: inherit;
	}
	/* контейнер */
	.container {
		width: min(var(--content), calc(100% - 48px));
		margin-inline: auto;
		/* max-width: 1170px; */
		/* margin: 0 auto;
		padding: 0 20px; отступы слева/справа */
	}

	/* main */
	.header__main {
		display: flex;
		align-items: center;
		padding: 20px 0;
	}

	.header__logo {
		width: 210px;
		height: auto;
	}

	.header__action {
		display: flex;
		align-items: center;
		gap: 10px;
		cursor: pointer;
		font-size: 14px;
		max-width: 140px;
	}

	.header__nav-item:hover {
		opacity: 0.8;
	}
`;
