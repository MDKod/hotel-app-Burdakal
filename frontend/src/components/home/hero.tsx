import type { FC } from 'react';

const Hero: FC = () => {
	return (
		<div className="hero bg-cover h-[20vh] md:h-[30vh] grid place-items-center rounded-3xl p-5 relative">
			<div className="text-center relative text-white z-10">
				<h1 className="text-xl md:text-3xl lg:text-4xl font-bold mb-5 drop-shadow-lg ">
					BurdaKal ile konaklamanı kolayca planla
				</h1>
				<p className='md:text-lg lg:text-xl drop-shadow-md font-medium '>Dünyanın dört bir yanında 1.350.099’dan fazla oda seni bekliyor!</p>
			</div>
		</div>
	);
};

export default Hero;
