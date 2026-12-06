import styled from 'styled-components';
import { Header } from '../Header/Header';
import { Banner } from '../Baner/Baner';
import { Products } from '../Product/Products';
import { Services } from '../Services/Services';
import { Parallax } from '../Parallax/Parallax';
import { Galler } from '../Gallery/Galler';
import { Adres } from '../Addres/Adress';
import { Podval } from '../Podval/Podval';
import { ProductNew } from '../ProductNew/ProductNew';
import aktion from '../../public/third_window-1.jpg';

const HafMainContainer = ({ className }) => {
	return (
		<div className={className}>
			<Header />
			<Banner />
			{/* <img className="banner" src={aktion} alt="" /> */}
			<ProductNew />
			<Products />
			<Services />
			<Parallax />
			<Galler />
			<Adres />
			<Podval />
		</div>
	);
};

export const HafMain = styled(HafMainContainer)`
	.banner {
		width: 100%;
		display: block;
	}

	/* Отступы между компонентами */

	${Products} {
		margin-bottom: 0;
	}

	${Services} {
		margin-top: 0;
	}

	${Parallax} {
		margin-top: 0;
	}
`;
