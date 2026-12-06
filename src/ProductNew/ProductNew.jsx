import styled from 'styled-components';

const ProductNewContainer = ({ className }) => {
	return (
		<div className={className}>
			<div className="head">
				<div>
					<p className="kicker"> Подберите решение</p>
					<h2>Продукция</h2>
				</div>
				<a className="product-link" href="">
					Вся продукция →
				</a>
			</div>
		</div>
	);
};

export const ProductNew = styled(ProductNewContainer)`
	--ink: #0f0f0f;
	--navy: #151c32;
	--paper: #fff;
	--mist: #f3f4f5;
	--line: #e2e4e8;
	--copy: #4a4e57;
	--content: 1200px;
	padding-top: 88px;
	width: min(var(--content), calc(100% - 48px));
	margin: 0 auto;
	.head {
		display: flex;
		align-items: end;
		justify-content: space-between;
		gap: 24px;
		margin-bottom: 32px;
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

	h2 {
		color: var(--navy);
		font-size: clamp(30px, 3.4vw, 40px);
		line-height: 1.18;
		letter-spacing: -0.03em;
	}

	.product-link {
		color: var(--navy);
		font:
			600 13px Montserrat,
			Arial,
			sans-serif;
		white-space: nowrap;
		border-bottom: 1px solid #8790a3;
		padding-bottom: 5px;
		text-decoration: none;
	}
`;
