import gsap from 'gsap';
import { useMediaQuery } from 'react-responsive'
import { useGSAP } from '@gsap/react'
import { featureLists, goodLists } from '../../constants/index.js'

const Art = () => {
 const isMobile = useMediaQuery({ maxWidth: 767 });
 
 useGSAP(() => {
	const start = isMobile ? 'top 20%' : 'top top';
	
	const maskTimeline = gsap.timeline({
	 scrollTrigger: {
		trigger: '#art',
		start,
		end: 'bottom center',
		scrub: 1.5,
		pin: true
	 }
	})
	
	maskTimeline
	 .to('.will-fade', { opacity: 0, stagger: 0.2, ease: 'power1.inOut', })
	 .to('.masked-media', { scale: 1.3, maskPosition: 'center', maskSize: '400%', duration: 1, ease: 'power1.inOut' })
	 .to('#masked-content', { opacity: 1, duration: 1, ease: 'power1.inOut'})
 })
 
 return (
	<div id="art">
	 <div className="container mx-auto h-full pt-20">
		<h2 className="will-fade">The MOVIE</h2>
		
		<div className="content">
		 <ul className="space-y-4 will-fade">
			{goodLists.map((feature, index) => (
			 <li key={index} className="flex items-center gap-2">
				<img src="/images/check.png" alt="check" />
				<p>{feature}</p>
			 </li>
			))}
		 </ul>
		 
		 <div className="cocktail-img">
			<a
			 href="https://youtu.be/QLGRJ2BBi0k?si=dhnTf64DGWpxdzdR"
			 target="_blank"
			 rel="noreferrer"
			 className="abs-center masked-media size-full overflow-hidden block"
			 aria-label="Open video on YouTube"
			>
			 <img
				src="https://i.ytimg.com/vi/QLGRJ2BBi0k/maxresdefault.jpg"
				alt="Video preview"
				className="size-full object-cover"
			 />
			</a>
		 </div>
		 
		 <ul className="space-y-4 will-fade">
			{featureLists.map((feature, index) => (
			 <li key={index} className="flex items-center justify-start gap-2">
				<img src="/images/check.png" alt="check" />
				<p className="md:w-fit w-60">{feature}</p>
			 </li>
			))}
		 </ul>
		</div>
		
		<div className="masked-container">
		 <h2 className="will-fade">Click to Play</h2>
		 <div id="masked-content">
			<h3>Made by Our Team</h3>
			<p>We hope you enjoy this project and the story behind it.</p>
		 </div>
		</div>
	 </div>
	</div>
 )
}
export default Art
