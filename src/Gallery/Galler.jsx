import styled from 'styled-components';
import { Gallery } from './Gallery';

const GallerContainer = ({ className }) => {
	return (
		<div className={className}>
			<div className="section">
				<div className="container">
					<div className="section-head">
						<div>
							<p className="section-kicker">Результаты нашей работы</p>
							<h2>Установленные объекты</h2>
						</div>
						<a className="section-link">О компании →</a>
					</div>
				</div>
			</div>
			{/* <div>
				<h2 className="text">Наши работы</h2>
			</div> */}
			<div>
				<Gallery />
			</div>
		</div>
	);
};

export const Galler = styled(GallerContainer)`
	--ink: #0f0f0f;
	--navy: #151c32 --paper: #fff;
	--mist: #f3f4f5;
	--line: #e2e4e8;
	--copy: #4a4e57;
	--content: 1200px;
	.text {
		margin: 25px 0 25px;
		font-family: 'Roboto Slab';
		font-style: normal;
		font-weight: 700;
		font-size: 48px;
		line-height: 44px;
		letter-spacing: 1px;
		color: #222938;
		text-align: center;
	}
	.section {
		padding: 88px;
	}
	.container {
		width: min(var(--content), calc(100% - 48px));
		margin: 0 auto;
	}
	.section-head {
		display: flex;
		align-items: end;
		justify-content: space-between;
		gap: 24px;
		margin-bottom: 32px;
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
	h2 {
		color: var(--navy);
		font-size: clamp(30px, 3.4vw, 40px);
		line-height: 1.18;
		letter-spacing: -0.03em;
	}
	.section-link {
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
