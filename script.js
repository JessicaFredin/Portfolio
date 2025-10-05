// Parallax effect
document.addEventListener("scroll", function () {
	let scrollPos = window.scrollY;
	document.querySelector(".swoosh").style.transform = `translateY(${
		scrollPos * 0.2
	}px)`;
});

// Particle background
const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function createParticles() {
	for (let i = 0; i < 100; i++) {
		particles.push({
			x: Math.random() * canvas.width,
			y: Math.random() * canvas.height,
			radius: Math.random() * 3,
			dx: (Math.random() - 0.5) * 0.5,
			dy: (Math.random() - 0.5) * 0.5,
		});
	}
}

function animateParticles() {
	ctx.clearRect(0, 0, canvas.width, canvas.height);
	particles.forEach((p) => {
		ctx.beginPath();
		ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
		ctx.fillStyle = "#5CC0FF";
		ctx.fill();
		p.x += p.dx;
		p.y += p.dy;
		if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
		if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
	});
	requestAnimationFrame(animateParticles);
}

createParticles();
animateParticles();

VanillaTilt.init(document.querySelectorAll(".tilt-effect"), {
	max: 20,
	speed: 500,
	glare: true,
	"max-glare": 0.4,
	scale: 1.05,
	gyroscope: true,
});






