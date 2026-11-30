// Support service sliding effect (mobile/tablet arrows)
const track = document.querySelector('.support-service');
document.querySelector('.left-arrow').addEventListener('click', () => {
    track.scrollBy({ left: -240, behavior: 'smooth' });
});
document.querySelector('.right-arrow').addEventListener('click', () => {
    track.scrollBy({ left: 240, behavior: 'smooth' });
});

// Hero section image + text + progress togglers sync
const heroSlider = document.querySelector('.hero-slider');
const heroTexts = document.querySelectorAll('.home-sub-div');
const heroDots = document.querySelectorAll('.hero-dot');
let currentSlide = 0;
let slideTimer;

function goToSlide(index) {
    console.log("yehh hai ", index);
    currentSlide = (index + heroTexts.length) % heroTexts.length;
    

    // Slide the background image
    heroSlider.style.transform = `translateX(-${currentSlide * 33.3333}%)`;

    // Switch the active text block
    heroTexts.forEach((text, i) => {
        text.classList.toggle('active', i === currentSlide);
    });

    // Restart the white fill animation on the active toggler
    heroDots.forEach((dot, i) => {
        dot.classList.remove('active');
        void dot.offsetWidth; // Forces browser to restart CSS animation
        if (i === currentSlide) {
            dot.classList.add('active');
        }
    });
}

function startAutoSlide() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => {
        console.log("calling haii ji");
        goToSlide(currentSlide + 1);
    }, 3000);
}

heroDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        goToSlide(index);
        // console.log("index:", index);
        startAutoSlide();
    });
});

startAutoSlide();

// Flash sale live countdown
const countdownItems = document.querySelectorAll('.countdown-item');
let totalSeconds = (15 * 3600) + (27 * 60) + 45;

setInterval(() => {
    if (totalSeconds <= 0 || countdownItems.length < 4) return;
    totalSeconds--;

    const d = Math.floor(totalSeconds / 86400);
    const h = Math.floor((totalSeconds % 86400) / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    countdownItems[0].textContent = d;
    countdownItems[1].textContent = String(h).padStart(2, '0'); // this is targetLength and string to add at start of the element
    countdownItems[2].textContent = String(m).padStart(2, '0');
    countdownItems[3].textContent = String(s).padStart(2, '0');
}, 1000);

// Trending now carousel + bottom progress bar sync
const trendGrid = document.querySelector('.trending-grid');
const trendPrev = document.querySelector('.trend-prev');
const trendNext = document.querySelector('.trend-next');
const scrollThumb = document.querySelector('.scrollbar-thumb');

trendNext.addEventListener('click', () => {
    trendGrid.scrollBy({ left: trendGrid.clientWidth * 0.65, behavior: 'smooth' });
});

trendPrev.addEventListener('click', () => {
    trendGrid.scrollBy({ left: -trendGrid.clientWidth * 0.65, behavior: 'smooth' });
});

trendGrid.addEventListener('scroll', () => {
    const maxScroll = trendGrid.scrollWidth - trendGrid.clientWidth;
    const progress = maxScroll > 0 ? trendGrid.scrollLeft / maxScroll : 0;

    // Move the dark scrollbar thumb across the track
    const maxThumbMove = 100 - 62.5;
    scrollThumb.style.left = `${progress * maxThumbMove}%`;

    // Show/hide left and right arrows at the ends
    trendPrev.style.opacity = trendGrid.scrollLeft > 10 ? '1' : '0';
    trendPrev.style.pointerEvents = trendGrid.scrollLeft > 10 ? 'auto' : 'none';
    trendNext.style.opacity = trendGrid.scrollLeft >= maxScroll - 10 ? '0' : '1';
    trendNext.style.pointerEvents = trendGrid.scrollLeft >= maxScroll - 10 ? 'none' : 'auto';
});


// brands-logo-animation
const brandLogo = document.querySelector(".brands-logo");


// 
const rollbacksGrid = document.querySelector(".rollbacks-grid");
const rollbacksPrev = document.querySelector(".rollbacks-prev");
const rollbacksNext = document.querySelector(".rollbacks-next");
const rollbacksThumb = document.querySelector(".rollbacks-thumb");


rollbacksNext.addEventListener('click', ()=> {
    rollbacksGrid.scrollBy({ left: rollbacksGrid.clientWidth * 0.65, behavior: 'smooth' });
})

rollbacksPrev.addEventListener('click', () => {
    rollbacksGrid.scrollBy({ left: -rollbacksGrid.clientWidth * 0.65, behavior: 'smooth' })
} )

rollbacksGrid.addEventListener('scroll', () => {
    const maxTwoScroll = rollbacksGrid.scrollWidth - rollbacksGrid.clientWidth;
    const secondProgress = maxTwoScroll > 0 ? rollbacksGrid.scrollLeft / maxTwoScroll : 0;

    const thumb = 100-65;
    rollbacksThumb.style.left = `${secondProgress * thumb}%`

    rollbacksPrev.style.opacity = rollbacksGrid.scrollLeft > 10? '1' : '0';
    // rollbacksNext.style.opacity = rollbacksGrid.scrollLeft >= maxTwoScroll? '0' : '1';
    rollbacksPrev.style.pointerEvents = trendGrid.scrollLeft > 10 ? 'auto' : 'none';
    // rollbacksNext.style.pointerEvents = trendGrid.scrollLeft >= maxTwoScroll - 10 ? 'none' : 'auto';
} ) 

// Featured products carousel + bottom progress bar sync
const featuredGrid = document.querySelector('.featured-grid');
const featuredPrev = document.querySelector('.featured-prev');
const featuredNext = document.querySelector('.featured-next');
const featuredThumb = document.querySelector('.featured-thumb');

featuredNext.addEventListener('click', () => {
    featuredGrid.scrollBy({ left: featuredGrid.clientWidth * 0.65, behavior: 'smooth' });
});

featuredPrev.addEventListener('click', () => {
    featuredGrid.scrollBy({ left: -featuredGrid.clientWidth * 0.65, behavior: 'smooth' });
});

featuredGrid.addEventListener('scroll', () => {
    const maxScroll = featuredGrid.scrollWidth - featuredGrid.clientWidth;
    const progress = maxScroll > 0 ? featuredGrid.scrollLeft / maxScroll : 0;

    // Move the dark scrollbar thumb across the track
    const maxThumbMove = 100 - 62.5;
    featuredThumb.style.left = `${progress * maxThumbMove}%`;

    // Show/hide and enable/disable arrows at the ends
    featuredPrev.style.opacity = featuredGrid.scrollLeft > 10 ? '1' : '0';
    featuredPrev.style.pointerEvents = featuredGrid.scrollLeft > 10 ? 'auto' : 'none';

    featuredNext.style.opacity = featuredGrid.scrollLeft >= maxScroll - 10 ? '0' : '1';
    featuredNext.style.pointerEvents = featuredGrid.scrollLeft >= maxScroll - 10 ? 'none' : 'auto';
});