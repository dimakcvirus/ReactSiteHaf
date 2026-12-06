import styled from 'styled-components';

const AdditionalBlockBannerContainer = ({ className }) => {
	return (
		<div className={className}>
			<div className="trust">
				<div className="container trust-grid">
					<div className="trust-item">
						<span className="trust-mark">01</span>
						<span>Собственное производство</span>
					</div>
					<div className="trust-item">
						<span className="trust-mark">02</span>
						<span>Монтаж по ГОСТу</span>
					</div>
					<div className="trust-item">
						<span className="trust-mark">03</span>
						<span>Гарантия до 7 лет</span>
					</div>
				</div>
			</div>
		</div>
	);
};

export const AdditionalBlockBanner = styled(AdditionalBlockBannerContainer)`
	--line: #e2e4e8;
	--content: 1200px;
	--navy: #151c32;
	border-bottom: 1px solid var(--line);
	background: #fff;
	.trust-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
	}
	.container {
		width: min(var(--content), calc(100% - 48px));
		margin: 0 auto;
	}
	.trust-item {
		min-height: 88px;
		display: flex;
		align-items: center;
		gap: 16px;
		padding: 18px 26px;
		font:
			600 13px Montserrat,
			Arial,
			sans-serif;
		border-right: 1px solid var(--line);
		&:last-child {
			border-right: none;
		}
	}
	.trust-mark {
		width: 34px;
		height: 34px;
		display: grid;
		place-items: center;
		color: var(--navy);
		font-size: 18px;
	}
`;
