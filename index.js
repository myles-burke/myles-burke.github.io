document.addEventListener("DOMContentLoaded", () => {
    const carousel = document.querySelector('#carouselExampleSlidesOnly');

    carousel.addEventListener('slide.bs.carousel', function () {
        const videos = carousel.querySelectorAll('video');

        videos.forEach(video => {
            video.pause();
            video.currentTime = 0;
        });
    });

    carousel.addEventListener('slid.bs.carousel', function () {
        const activeVideo = carousel.querySelector('.carousel-item.active video');

        if (activeVideo) {
            activeVideo.play();
        }
    });
});
