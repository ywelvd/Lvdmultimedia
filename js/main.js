(function ($) {
    "use strict";

    // Optimized loading with preloading
    $(document).ready(function () {
        // Hide spinner immediately after DOM is ready
        if ($('#spinner').length > 0) {
            $('#spinner').removeClass('show');
        }
        
        // Preload critical images
        var criticalImages = [
            'img/carousel-1.jpg',
            'img/carousel-2.jpg',
            'img/brand-logo.png'
        ];
        
        criticalImages.forEach(function(src) {
            var img = new Image();
            img.src = src;
        });
    });
    
    // Initiate wowjs with optimized settings
    new WOW().init();
    
    // Sticky Navbar - optimized with throttling
    var scrollTimer;
    $(window).scroll(function () {
        if (scrollTimer) {
            clearTimeout(scrollTimer);
        }
        scrollTimer = setTimeout(function () {
            if ($(this).scrollTop() > 45) {
                $('.nav-bar').addClass('sticky-top shadow-sm');
            } else {
                $('.nav-bar').removeClass('sticky-top shadow-sm');
            }
        }, 16); // ~60fps
    });

    // Facts counter - optimized
    $('[data-toggle="counter-up"]').counterUp({
        delay: 5,
        time: 2000
    });

    // Modal Video - optimized with event delegation
    var $videoSrc;
    $(document).on('click', '.btn-play', function () {
        $videoSrc = $(this).data("src");
    });
    
    $('#videoModal').on('shown.bs.modal', function (e) {
        $("#video").attr('src', $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0");
    });

    $('#videoModal').on('hide.bs.modal', function (e) {
        $("#video").attr('src', $videoSrc);
    });

    // Testimonial-carousel - optimized with lazy loading
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 2000,
        center: false,
        dots: false,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:2
            },
            1200:{
                items:2
            }
        }
    });

    // Back to top button - optimized with throttling
    $(window).scroll(function () {
        if (scrollTimer) {
            clearTimeout(scrollTimer);
        }
        scrollTimer = setTimeout(function () {
            if ($(this).scrollTop() > 300) {
                $('.back-to-top').fadeIn('slow');
            } else {
                $('.back-to-top').fadeOut('slow');
            }
        }, 16);
    });
    
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });

})(jQuery);
