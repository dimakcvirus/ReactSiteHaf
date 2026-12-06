import styled from 'styled-components';
import { BannerText } from './BannerText';
import { AdditionalBlockBanner } from './AdditionaBlockBanner';

const BannerContainer = ({ className }) => {
	const bannerImg = '../../public/hero-main.png';
	return (
		<>
			<div className={className}>
				<div className="hero">
					<BannerText />
					<img src={bannerImg} alt="banner" className="hero__img" />
				</div>
				<AdditionalBlockBanner />
			</div>
		</>
	);
};

export const Banner = styled(BannerContainer)`
	.hero {
		position: relative;
		width: 100%;
		height: clamp(300px, 40vw, 510px);
		overflow: hidden;
	}

	.hero__img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center;
	}
`;
