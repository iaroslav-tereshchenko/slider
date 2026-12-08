const ANIMATION_DURATION = 0.2;

const imageSources = [];

const slider = document.querySelector("[data-slider]");
const prevButton = document.querySelector("[data-prev-btn]");
const nextButton = document.querySelector("[data-next-btn]");

let currentIndex = 0
for (let i = 0; i < 10; i++) {
    imageSources.push(`https://placehold.co/600x300?text=Slider+${i + 1}`)
}

const setupSLides = () => {
    imageSources.forEach((imageSource, index) => {
        const image = document.createElement("img");
        image.src = imageSource;
        image.classList.add("slider-img")
        image.alt=`slider image ${index + 1}`
        slider.appendChild(image);
    })

    const firstImgClone = slider.firstChild.cloneNode(true);
    const lastImgClone = slider.lastChild.cloneNode(true);

    slider.appendChild(firstImgClone);
    slider.prepend(lastImgClone);
}

const initSlider = () => {
    const width = slider.offsetWidth;
    slider.style.translate = `-${width * (currentIndex + 1)}px 0`;
    slider.style.transition = "none"
}

nextButton.addEventListener("click", () => {
    currentIndex++;
    const width = slider.offsetWidth;
    slider.style.translate = `-${width * (currentIndex + 1)}px 0`;
    slider.style.transition = `translate ${ANIMATION_DURATION}s ease-in-out`

    if (currentIndex === imageSources.length) {
        nextButton.disabled = true;
    }

    slider.addEventListener("transitionend", () => {
        if (currentIndex === imageSources.length) {
            currentIndex = 0;
            initSlider();
            nextButton.disabled = false;

        }
    }, {
        once: true
    })
})

prevButton.addEventListener("click", () => {
    currentIndex--;
    const width = slider.offsetWidth;
    slider.style.translate = `-${width * (currentIndex + 1)}px 0`;
    slider.style.transition = `translate ${ANIMATION_DURATION}s ease-in-out`

    if (currentIndex === -1) {
        prevButton.disabled = true;
    }

    slider.addEventListener("transitionend", () => {
        if (currentIndex === -1) {
            currentIndex = imageSources.length - 1;
            initSlider();
            prevButton.disabled = false;
        }
    }, {
        once: true
    })
})

setupSLides();
initSlider();

window.addEventListener("resize", initSlider)
