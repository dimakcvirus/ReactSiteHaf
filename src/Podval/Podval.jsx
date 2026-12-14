import styled from 'styled-components';
import ok from '../../public/ok.svg';
import vk from '../../public/vk.png';
import logo from '../assets/hafner-horizontal.svg';

const podvalContainer = ({ className }) => {
	return (
		<div className={className}>
			<div className="site-footer">
				<div className="container footer-inner">
					<div className="footer-brand">
						<img src={logo} />
					</div>
					<nav className="footer-nav">
						<a>О компании</a>
						<a>Продукция и улуги</a>
						<a>Для дилеров</a>
						<a>Контакты</a>
					</nav>
					<div className="footer-contact">
						mailbox@tdhafner.ru <br />© Hafner
					</div>
				</div>
			</div>
		</div>
	);
};

export const Podval = styled(podvalContainer)`
	--ink: #0f0f0f;
	--navy: #151c32;
	--paper: #fff --mist: #f3f4f5;
	--line: #e2e4e8;
	--copy: #4a4e57;
	--content: 1200px;
	background-color: #1a1d4c;
	color: #fff;
	.site-footer {
		padding: 34px 0;
		background: #0f1423;
		color: #fff;
	}
	.container {
		max-width: var(--content);
		width: min(var(--content), calc(100% - 48px));
		margin: 0 auto;
	}

	.footer-brand {
		position: relative;
		flex: 0 0 190px;
		height: 50px;
		filter: brightness(0) invert(1);
	}
	.footer-brand img {
		position: absolute;
		width: 190px;
		height: 95px;
		top: -23px;
		left: 0;
	}
	.footer-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 28px;
	}

	.footer-brand {
		position: relative;
		flex: 0 0 190px;
		height: 50px;
		overflow: hidden;
		filter: brightness(0) invert(1);
	}
	.footer-nav {
		display: flex;
		flex-wrap: wrap;
		gap: 20px;
		color: rgba(255, 255, 255, 0.8);
		font-size: 13px;
	}
`;
