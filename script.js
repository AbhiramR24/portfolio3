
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
});



