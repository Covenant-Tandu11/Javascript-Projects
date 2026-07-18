const carouselImage = document.getElementById('carousel-image');
const previousBtn = document.getElementById('previous-btn');
const nextBtn = document.getElementById('next-btn');
const dots = document.querySelectorAll('.dot');

let images =[
    "images/image1.jpg",
    "images/image2.jpg",
    "images/image3.jpg",
    "images/image4.jpg",
    "images/image5.jpg",
    "images/image6.jpg",
]

let currentIndex = 0;

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        
        currentIndex = index
        updateDots()
        animateSlide()
    })
});

function animateSlide(){
    carouselImage.classList.add('slide-out');

    setTimeout(() => {
        updateImage();
        carouselImage.classList.remove('slide-out');
        carouselImage.classList.add('slide-in');

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                carouselImage.classList.remove('slide-in');
            })
        })
    }, 400)
}

function nextSlide () {
    if(currentIndex < images.length - 1){
        currentIndex++;
    }else{
        currentIndex = 0
    }
    updateDots()
    animateSlide()
}

nextBtn.addEventListener('click', nextSlide);

previousBtn.addEventListener('click', () => {
    if(currentIndex > 0){
        currentIndex--;
    }else{
        currentIndex = images.length - 1
    }
    updateDots()
    animateSlide()
})

function updateImage(){
    carouselImage.src = images[currentIndex]
}

function updateDots(){
    dots.forEach((dot) => dot.classList.remove('active'))
    dots[currentIndex].classList.add('active');
}

updateDots();
updateImage()

setInterval(() => {
    if(currentIndex < images.length - 1){
        currentIndex++;
    }else{
        currentIndex = 0;
    }
    updateDots();
    animateSlide();
}, 5000)