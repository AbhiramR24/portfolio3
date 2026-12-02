
document.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    const preloaderNumber = document.getElementById('preloaderNumber');
    let currentPercentage = 0;

    const loadingInterval = setInterval(() => {
        currentPercentage += Math.floor(Math.random() * 8) + 3;
        if (currentPercentage >= 100) {
            currentPercentage = 100;
            clearInterval(loadingInterval);
            setTimeout(() => {
                preloader.classList.add('fade-out');
            }, 300);
        }
        preloaderNumber.textContent = currentPercentage < 10 ? `0${currentPercentage}` : currentPercentage;
    }, 40);


    const scrollContainer = document.getElementById('scrollContainer');
    const sections = document.querySelectorAll('.panel');
    const navItems = document.querySelectorAll('.nav-item');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    let targetScrollLeft = window.scrollX;
    let currentScrollLeft = window.scrollX;
    let isScrolling = false;

    window.addEventListener('wheel', (e) => {
        if (window.innerWidth >= 900) {
            e.preventDefault();
            
            targetScrollLeft += e.deltaY * 2.5;
        
            const maxScroll = scrollContainer.scrollWidth - window.innerWidth;
            targetScrollLeft = Math.max(0, Math.min(targetScrollLeft, maxScroll));

            if (!isScrolling) {
                isScrolling = true;
                requestAnimationFrame(smoothScrollStep);
            }
        }
    }, { passive: false });

    function smoothScrollStep() {
        
        currentScrollLeft += (targetScrollLeft - currentScrollLeft) * 0.12;
        window.scrollTo({
            left: currentScrollLeft,
            behavior: 'auto' 
        });

        if (Math.abs(targetScrollLeft - currentScrollLeft) > 0.5) {
            requestAnimationFrame(smoothScrollStep);
        } else {
            isScrolling = false;
        }
    }

    window.addEventListener('scroll', () => {
        if (window.innerWidth >= 900 && !isScrolling) {
            targetScrollLeft = window.scrollX;
            currentScrollLeft = window.scrollX;
        }
    });

    window.addEventListener('scroll', () => {
        let currentSectionIndex = 0;
        const scrollPosition = window.scrollX || window.scrollY;

        sections.forEach((section, index) => {
            const sectionOffset = window.innerWidth >= 900 ? section.offsetLeft : section.offsetTop;
            if (scrollPosition >= sectionOffset - 200) {
                currentSectionIndex = index;
            }
        });

        navItems.forEach((item, index) => {
            if (index === currentSectionIndex) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    });

    navItems.forEach((item) => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (window.innerWidth >= 900) {
                targetScrollLeft = targetSection.offsetLeft;
                if (!isScrolling) {
                    isScrolling = true;
                    requestAnimationFrame(smoothScrollStep);
                }
            } else {
                targetSection.scrollIntoView({ behavior: 'smooth' });
                navLinks.classList.remove('active'); 
            }
        });
    });

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    const projectStories = Array.from(document.querySelectorAll('.project-story'));
    const projectCounter = document.getElementById('projectCounter');
    let activeProjectIndex = 0;

    function showProject(index) {
        activeProjectIndex = (index + projectStories.length) % projectStories.length;
        projectStories.forEach((story, storyIndex) => {
            story.hidden = storyIndex !== activeProjectIndex;
            story.classList.toggle('is-active', storyIndex === activeProjectIndex);
        });
        projectCounter.textContent = `${String(activeProjectIndex + 1).padStart(2, '0')} / ${String(projectStories.length).padStart(2, '0')}`;
    }

    document.getElementById('previousProject').addEventListener('click', () => {
        showProject(activeProjectIndex - 1);
    });

    document.getElementById('nextProject').addEventListener('click', () => {
        showProject(activeProjectIndex + 1);
    });

    showProject(activeProjectIndex);

    const field = document.getElementById('bubbleField');
    const skills = [
        'HTML5',
        'CSS3',
        'JavaScript',
        'Python',
        'ChatGPT',
        'Git',
        'GitHub',
        'Jupyter Notebook',
        'Google Colab',
        'MS Excel',
        'MS Office',
        'MIS',
        'Power BI',
        'MySQL',
        'Data Analytics & Interpretation',
        'Research and Analytics',
        'Generative AI Tools',
        'VS Code',
        'English Proficiency'
    ];
    const bubbles = [];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let previousSmallScreen = window.innerWidth <= 600;

    function randomBetween(min, max) {
        return Math.random() * (max - min) + min;
    }

    function placeBubble(size) {
        const maxX = Math.max(0, field.clientWidth - size);
        const maxY = Math.max(0, field.clientHeight - size);
        let position = { x: 0, y: 0 };

        for (let attempt = 0; attempt < 120; attempt++) {
            position = {
                x: randomBetween(0, maxX),
                y: randomBetween(0, maxY)
            };
            const fits = bubbles.every((bubble) => {
                const dx = position.x + size / 2 - (bubble.x + bubble.size / 2);
                const dy = position.y + size / 2 - (bubble.y + bubble.size / 2);
                return Math.hypot(dx, dy) >= (size + bubble.size) / 2 + 3;
            });
            if (fits) break;
        }

        return position;
    }

    function createBubbles() {
        field.replaceChildren();
        bubbles.length = 0;
        const isSmallScreen = window.innerWidth <= 600;

        skills.forEach((skill) => {
            const size = randomBetween(isSmallScreen ? 54 : 68, isSmallScreen ? 80 : 96);
            const element = document.createElement('div');
            element.className = 'skill-bubble';
            element.textContent = skill;
            element.setAttribute('role', 'listitem');
            element.setAttribute('aria-label', skill);
            element.style.width = `${size}px`;
            element.style.height = `${size}px`;

            const position = placeBubble(size);
            const angle = randomBetween(0, Math.PI * 2);
            const speed = randomBetween(35, 75);

            field.appendChild(element);
            bubbles.push({
                element,
                size,
                x: position.x,
                y: position.y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed
            });
        });
    }

    function keepInBounds(bubble, width, height) {
        const maxX = Math.max(0, width - bubble.size);
        const maxY = Math.max(0, height - bubble.size);

        if (bubble.x < 0) {
            bubble.x = 0;
            bubble.vx = Math.abs(bubble.vx);
        } else if (bubble.x > maxX) {
            bubble.x = maxX;
            bubble.vx = -Math.abs(bubble.vx);
        }

        if (bubble.y < 0) {
            bubble.y = 0;
            bubble.vy = Math.abs(bubble.vy);
        } else if (bubble.y > maxY) {
            bubble.y = maxY;
            bubble.vy = -Math.abs(bubble.vy);
        }
    }

    function resolveCollisions() {
        for (let i = 0; i < bubbles.length; i++) {
            for (let j = i + 1; j < bubbles.length; j++) {
                const a = bubbles[i];
                const b = bubbles[j];
                let dx = b.x + b.size / 2 - (a.x + a.size / 2);
                let dy = b.y + b.size / 2 - (a.y + a.size / 2);
                let distance = Math.hypot(dx, dy);
                const minDistance = (a.size + b.size) / 2;

                if (distance >= minDistance) continue;

                if (distance === 0) {
                    dx = 1;
                    dy = 0;
                    distance = 1;
                }

                const nx = dx / distance;
                const ny = dy / distance;
                const overlap = minDistance - distance;

                a.x -= (nx * overlap) / 2;
                a.y -= (ny * overlap) / 2;
                b.x += (nx * overlap) / 2;
                b.y += (ny * overlap) / 2;

                const relativeSpeed = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
                if (relativeSpeed < 0) {
                    a.vx += relativeSpeed * nx;
                    a.vy += relativeSpeed * ny;
                    b.vx -= relativeSpeed * nx;
                    b.vy -= relativeSpeed * ny;
                }
            }
        }
    }

    function drawBubbles() {
        bubbles.forEach((bubble) => {
            bubble.element.style.transform = `translate(${bubble.x}px, ${bubble.y}px)`;
        });
    }

    function animate(now) {
        const width = field.clientWidth;
        const height = field.clientHeight;
        const dt = Math.min((now - (animate.lastTime || now)) / 1000, 0.04);
        animate.lastTime = now;

        bubbles.forEach((bubble) => {
            bubble.x += bubble.vx * dt;
            bubble.y += bubble.vy * dt;
            keepInBounds(bubble, width, height);
        });

        resolveCollisions();
        bubbles.forEach((bubble) => keepInBounds(bubble, width, height));
        drawBubbles();

        if (!reducedMotion) requestAnimationFrame(animate);
    }

    createBubbles();
    drawBubbles();

    if (!reducedMotion) requestAnimationFrame(animate);

    window.addEventListener('resize', () => {
        const isSmallScreen = window.innerWidth <= 600;
        if (isSmallScreen !== previousSmallScreen) {
            previousSmallScreen = isSmallScreen;
            createBubbles();
        }

        const width = field.clientWidth;
        const height = field.clientHeight;
        bubbles.forEach((bubble) => keepInBounds(bubble, width, height));
        resolveCollisions();
        bubbles.forEach((bubble) => keepInBounds(bubble, width, height));
        drawBubbles();
    });
});



