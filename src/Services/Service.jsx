import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
const ServiceContainer = ({ className, mass }) => {
	const navigate = useNavigate();
	const toLink = () => {
		navigate('/ProductUslug#uslugi'); // переход на страницу и сразу скрол на нужную секцию
	};
	return (
		<div className={className}>
			{mass.map((pvh) => (
				<div key={pvh.id} className="cont">
					<div>
						<div>
							<img src={pvh.img} />
						</div>
					</div>
					<div>
						<div className="service-info">
							<h3>{pvh.text}</h3>
							<a className="service-link">
								<span>Узнать подробнее →</span>
							</a>
						</div>
					</div>
				</div>
			))}
			{/* <button onClick={toLink} className="all_services">
				Все услуги
			</button> */}
		</div>
	);
};

export const Service = styled(ServiceContainer)`
	--ink: #0f0f0f;
	--navy: #151c32;
	--paper: #fff;
	--mist: #f3f4f5;
	--line: #e2e4e8;
	--copy: #4a4e57;
	--content: 1200px;

	margin: 0 auto;
	display: flex;
	flex-wrap: wrap;
	width: 1200px;
	gap: 20px;

	.cont {
		width: 360px;
		border: 1px solid var(--line);
		border-radius: 5px;
		background: white;
	}
	.test {
		background-color: #fff;
		color: #29293a;
		text-align: center;
		font-size: 28px;
		padding: 20px;
	}
	.service-info {
		min-height: 108px;
		padding: 18px 20px;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}
	.test h3 {
		margin: 0;
		color: var(--navy);
		font-size: 15px;
		line-height: 1.35;
	}
	.service-link {
		margin-top: auto;
		color: #5b6272;
		font-size: 12px;
		text-decoration: none;
	}
	img {
		display: block;
		width: 100%;
	}
	.all_services {
		background-color: #0c54a0;
		font-size: 34px;
		color: #fff;
		width: 268px;
		height: 74px;
		margin: 0 auto;
		transition: background-color 0.3s ease;
	}
	.all_services:hover {
		background-color: #fff;
		color: #0c54a0;
		border-color: #0c54a0;
	}

	/* .test span {
		font-family: 'PT Sans Narrow';
		font-style: normal;
		font-weight: 700;
		line-height: 40px;
		font-size: 26px;
		letter-spacing: 4px;
		color: #0c54a0;
	} */
	.details {
		margin: 10px 0 0 0;
		transition: background-color 0.3s ease;
	}

	.details:hover {
		background-color: #0c54a0;
	}

	.details:hover span {
		color: #fff; /* Белый цвет текста */
	}
`;
