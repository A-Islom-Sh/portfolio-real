const btn = document.querySelector('.fancy-button');
const circlesNr = 100;

btn.addEventListener('click', generateCircles);

function generateCircles() {
	for(let i = 0; i<circlesNr; i++) {
		setTimeout(() => {
			const scale = 0.8 + Math.random() * 0.5;				
			const translateX = -500 + Math.random() * 1000;	
			const translateY = -500 + Math.random() * 1000;

			const circle = document.createElement('div');
			circle.classList.add('circle');
			circle.style.opacity = 1;
			circle.style.transform = `
				translate(0px, 0px)
				scale(${scale})
			`;

			setTimeout(() => {
				circle.style.transform = `
					translate(${translateX}px, ${translateY}px)
					scale(0)
				`;

				circle.style.opacity = 0;
			}, 10);

			if(Math.random() < 0.5) {
				circle.classList.add('full');
			}

			btn.appendChild(circle);

			setTimeout(() => {
				circle.remove()
			}, 2000);
			
		}, 5 * i)
	}
}













// SOCIAL PANEL JS
const floating_btn = document.querySelector('.floating-btn');
const close_btn = document.querySelector('.close-btn');
const social_panel_container = document.querySelector('.social-panel-container');

floating_btn.addEventListener('click', () => {
	social_panel_container.classList.toggle('visible')
});

close_btn.addEventListener('click', () => {
	social_panel_container.classList.remove('visible')
});