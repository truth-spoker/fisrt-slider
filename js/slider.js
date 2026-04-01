const sliderWrapper = document.querySelector('.slider__wrapper');
const slides = document.querySelectorAll('.slider__slide'); // теперь будет 3
const nextBtn = document.querySelector('.btns__right');
const prevBtn = document.querySelector('.btns__left');

let currentIndex = 0;

function updateSlider() {
    sliderWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
    
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === slides.length - 1;
    
    prevBtn.classList.toggle('slider-button-disabled', currentIndex === 0);
    nextBtn.classList.toggle('slider-button-disabled', currentIndex === slides.length - 1);
}

updateSlider();

nextBtn.addEventListener('click', () => {
    if (currentIndex < slides.length - 1) {
        currentIndex++;
        updateSlider();
    }
});

prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
    }
});