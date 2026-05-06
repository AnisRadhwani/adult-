import { useGSAP } from '@gsap/react'
import gsap from 'gsap';
import { cocktailLists, mockTailLists } from '../../constants/index.js'

const Cocktails = () => {
 useGSAP(() => {
	const parallaxTimeline = gsap.timeline({
	 scrollTrigger: {
		trigger: '#cocktails',
		start: 'top 30%',
		end: 'bottom 80%',
		scrub: true,
	 }
	})
	
	parallaxTimeline
	 .from('#c-left-leaf', {
		x: -100, y: 100
	})
	 .from('#c-right-leaf', {
		x: 100, y: 100
	})
 })
 
 return (
	<section id="cocktails" className="noisy">
	 <img src="/images/cocktail-left-leaf.png" alt="l-leaf" id="c-left-leaf" />
	 <img src="/images/cocktail-right-leaf.png" alt="r-leaf" id="c-right-leaf" />
	 
	 <div className="list">
		<div className="popular">
		 <h2>Challenges many teens face:</h2>
		 
		 <ul>
			{cocktailLists.map(({ title, detail }) => (
			 <li key={title}>
				<div className="md:me-28">
				 <h3>{title}</h3>
				 <p>{detail}</p>
				</div>
			 </li>
			))}
		 </ul>
		</div>
		
		<div className="loved">
		 <h2>Ways to get support:</h2>
		 
		 <ul>
			{mockTailLists.map(({ title, detail }) => (
			 <li key={title}>
				<div className="me-28">
				 <h3>{title}</h3>
				 <p>{detail}</p>
				</div>
			 </li>
			))}
		 </ul>
		</div>
	 </div>
	</section>
 )
}

export default Cocktails
