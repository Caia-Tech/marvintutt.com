// Three.js Galaxy Animation
let scene, camera, renderer, stars, starGeometry, nebula;
let time = 0;

function init() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 2000);
    camera.position.set(0, 0, 200);
    camera.lookAt(0, 0, 0);

    renderer = new THREE.WebGLRenderer({ 
        canvas: document.getElementById('space-canvas'),
        antialias: true,
        alpha: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000511, 1);
    
    // Initialize galaxy animation
    initGalaxyAnimation();
    
    window.addEventListener('resize', onWindowResize);
    animate();
}

function initGalaxyAnimation() {
    // Create flowing starfield with depth
    starGeometry = new THREE.BufferGeometry();
    const starVertices = [];
    const starColors = [];
    const starSizes = [];
    
    for (let i = 0; i < 15000; i++) {
        const x = (Math.random() - 0.5) * 2000;
        const y = (Math.random() - 0.5) * 2000;
        const z = -Math.random() * 2000;
        starVertices.push(x, y, z);
        
        // Realistic star colors with variation
        const color = new THREE.Color();
        const starType = Math.random();
        const distance = Math.abs(z) / 2000;
        const brightness = (1 - distance) * (0.5 + Math.random() * 0.5);
        
        if (starType < 0.6) {
            color.setHSL(0.0, 0.0, brightness); // White stars
        } else if (starType < 0.8) {
            color.setHSL(0.6, 0.6, brightness * 0.9); // Blue stars
        } else if (starType < 0.9) {
            color.setHSL(0.05, 0.8, brightness * 0.8); // Orange stars
        } else {
            color.setHSL(0.8, 0.7, brightness * 0.7); // Purple stars
        }
        
        starColors.push(color.r, color.g, color.b);
        starSizes.push((1 - distance) * 3 + 0.5);
    }
    
    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
    starGeometry.setAttribute('color', new THREE.Float32BufferAttribute(starColors, 3));
    starGeometry.setAttribute('size', new THREE.Float32BufferAttribute(starSizes, 1));
    
    const starMaterial = new THREE.ShaderMaterial({
        uniforms: { time: { value: 0 } },
        vertexShader: `
            attribute float size;
            varying vec3 vColor;
            uniform float time;
            void main() {
                vColor = color;
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                float twinkle = 0.8 + 0.4 * sin(time * 3.0 + position.x * 0.01 + position.z * 0.01);
                gl_PointSize = size * (300.0 / -mvPosition.z) * twinkle;
                gl_Position = projectionMatrix * mvPosition;
            }
        `,
        fragmentShader: `
            varying vec3 vColor;
            void main() {
                float dist = distance(gl_PointCoord, vec2(0.5));
                if (dist > 0.5) discard;
                float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
                gl_FragColor = vec4(vColor, alpha * 0.9);
            }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        vertexColors: true
    });
    
    stars = new THREE.Points(starGeometry, starMaterial);

    // Add flowing nebula clouds
    const nebulaGeometry = new THREE.BufferGeometry();
    const nebulaVertices = [];
    const nebulaColors = [];
    const nebulaSizes = [];
    
    for (let i = 0; i < 2000; i++) {
        const x = (Math.random() - 0.5) * 1500;
        const y = (Math.random() - 0.5) * 1500;
        const z = -Math.random() * 1000;
        nebulaVertices.push(x, y, z);
        
        const color = new THREE.Color();
        const nebulaType = Math.random();
        const distance = Math.abs(z) / 1000;
        const intensity = (1 - distance) * 0.4;
        
        if (nebulaType < 0.3) {
            color.setHSL(0.8, 0.8, intensity); // Purple
        } else if (nebulaType < 0.6) {
            color.setHSL(0.05, 0.9, intensity); // Orange/Red
        } else {
            color.setHSL(0.6, 0.7, intensity); // Blue
        }
        
        nebulaColors.push(color.r, color.g, color.b);
        nebulaSizes.push(Math.random() * 25 + 5);
    }
    
    nebulaGeometry.setAttribute('position', new THREE.Float32BufferAttribute(nebulaVertices, 3));
    nebulaGeometry.setAttribute('color', new THREE.Float32BufferAttribute(nebulaColors, 3));
    nebulaGeometry.setAttribute('size', new THREE.Float32BufferAttribute(nebulaSizes, 1));
    
    const nebulaMaterial = new THREE.ShaderMaterial({
        uniforms: { time: { value: 0 } },
        vertexShader: `
            attribute float size;
            varying vec3 vColor;
            uniform float time;
            void main() {
                vColor = color;
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                float pulse = 0.7 + 0.3 * sin(time * 0.5 + position.x * 0.001);
                gl_PointSize = size * (300.0 / -mvPosition.z) * pulse;
                gl_Position = projectionMatrix * mvPosition;
            }
        `,
        fragmentShader: `
            varying vec3 vColor;
            void main() {
                float dist = distance(gl_PointCoord, vec2(0.5));
                if (dist > 0.5) discard;
                float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
                alpha *= 0.2;
                gl_FragColor = vec4(vColor, alpha);
            }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        vertexColors: true
    });
    
    nebula = new THREE.Points(nebulaGeometry, nebulaMaterial);
    
    // Add to scene
    scene.add(stars);
    scene.add(nebula);
}




function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    requestAnimationFrame(animate);
    time += 0.01;
    
    // Galaxy animation
    if (stars && starGeometry) {
        const starPositions = starGeometry.attributes.position.array;
        
        for (let i = 0; i < starPositions.length; i += 3) {
            starPositions[i + 2] += 0.8;
            if (starPositions[i + 2] > 1000) {
                starPositions[i + 2] = -2000;
                starPositions[i] = (Math.random() - 0.5) * 2000;
                starPositions[i + 1] = (Math.random() - 0.5) * 2000;
            }
        }
        starGeometry.attributes.position.needsUpdate = true;
        stars.material.uniforms.time.value = time;
        stars.rotation.y += 0.0001;
    }
    
    if (nebula) {
        const nebulaPositions = nebula.geometry.attributes.position.array;
        
        for (let i = 0; i < nebulaPositions.length; i += 3) {
            nebulaPositions[i + 2] += 0.3;
            if (nebulaPositions[i + 2] > 500) {
                nebulaPositions[i + 2] = -1000;
                nebulaPositions[i] = (Math.random() - 0.5) * 1500;
                nebulaPositions[i + 1] = (Math.random() - 0.5) * 1500;
            }
        }
        nebula.geometry.attributes.position.needsUpdate = true;
        nebula.material.uniforms.time.value = time;
        nebula.rotation.y += 0.00005;
    }
    
    renderer.render(scene, camera);
}

// Initialize Three.js on load
window.addEventListener('load', init);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(15, 15, 35, 0.95)';
        navbar.style.backdropFilter = 'blur(20px)';
    } else {
        navbar.style.background = 'rgba(15, 15, 35, 0.8)';
        navbar.style.backdropFilter = 'blur(10px)';
    }
    
    lastScroll = currentScroll;
});


// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections for fade-in animation
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.projects, .github-section, .contact');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.8s ease';
        observer.observe(section);
    });
    
    // Observe project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.8s ease ${index * 0.1}s`;
        observer.observe(card);
    });
});

// Mouse parallax effect for hero section
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;
    
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.transform = `translate(${mouseX * 20}px, ${mouseY * 20}px)`;
    }
});

// Add typing effect to hero title
function typeWriter() {
    const element = document.querySelector('.hero-name');
    if (!element) return;
    
    const text = element.textContent;
    element.textContent = '';
    element.style.opacity = '1';
    
    let index = 0;
    const speed = 100;
    
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    
    setTimeout(type, 500);
}

// Initialize typing effect
window.addEventListener('load', typeWriter);

// Quote Rotation System
const quotes = [
    { text: "Power concedes nothing without a demand. It never did and it never will.", author: "Frederick Douglass" },
    { text: "The limits of tyrants are prescribed by the endurance of those whom they oppress.", author: "Frederick Douglass" },
    { text: "If there is no struggle, there is no progress.", author: "Frederick Douglass" },
    { text: "Where you see wrong or inequality or injustice, speak out, because this is your country.", author: "Thurgood Marshall" },
    { text: "Sunlight is the best disinfectant.", author: "Louis Brandeis" },
    { text: "Injustice anywhere is a threat to justice everywhere.", author: "Martin Luther King Jr." },
    { text: "The arc of the moral universe is long, but it bends toward justice.", author: "Martin Luther King Jr." },
    { text: "Truth is powerful and it prevails.", author: "Sojourner Truth" },
    { text: "The courts of this country should not be the places where resolution of disputes begins. They should be the places where the disputes end.", author: "Ruth Bader Ginsburg" },
    { text: "Liberty lies in the hearts of men and women; when it dies there, no constitution, no law, no court can save it.", author: "Learned Hand" },
    { text: "If men were angels, no government would be necessary.", author: "James Madison" },
    { text: "The only thing necessary for the triumph of evil is for good men to do nothing.", author: "Edmund Burke" },
    { text: "Eternal vigilance is the price of liberty.", author: "Thomas Jefferson" },
    { text: "First they ignore you, then they laugh at you, then they fight you, then you win.", author: "Mahatma Gandhi" },
    { text: "You may not control all the events that happen to you, but you can decide not to be reduced by them.", author: "Maya Angelou" },
    { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" }
];

let currentQuoteIndex = -1;

function getRandomQuoteIndex() {
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * quotes.length);
    } while (newIndex === currentQuoteIndex && quotes.length > 1);
    return newIndex;
}

function displayQuote(index) {
    const quoteText = document.getElementById('quoteText');
    const quoteAuthor = document.getElementById('quoteAuthor');
    const quoteContainer = document.getElementById('quoteContainer');

    if (!quoteText || !quoteAuthor || !quoteContainer) return;

    // Fade out
    quoteContainer.classList.add('quote-fade-out');

    setTimeout(() => {
        // Update content
        quoteText.textContent = `"${quotes[index].text}"`;
        quoteAuthor.textContent = `— ${quotes[index].author}`;

        // Fade in
        quoteContainer.classList.remove('quote-fade-out');
        quoteContainer.classList.add('quote-fade-in');

        setTimeout(() => {
            quoteContainer.classList.remove('quote-fade-in');
        }, 600);
    }, 300);

    currentQuoteIndex = index;
}

function showNextQuote() {
    const nextIndex = getRandomQuoteIndex();
    displayQuote(nextIndex);
}

// Initialize quote system on page load
document.addEventListener('DOMContentLoaded', () => {
    const quoteContainer = document.getElementById('quoteContainer');

    if (quoteContainer) {
        // Show random quote on load
        const randomIndex = Math.floor(Math.random() * quotes.length);
        currentQuoteIndex = randomIndex;
        const quoteText = document.getElementById('quoteText');
        const quoteAuthor = document.getElementById('quoteAuthor');
        quoteText.textContent = `"${quotes[randomIndex].text}"`;
        quoteAuthor.textContent = `— ${quotes[randomIndex].author}`;

        // Add click listener for quote rotation
        quoteContainer.addEventListener('click', showNextQuote);
        quoteContainer.style.cursor = 'pointer';
    }
});