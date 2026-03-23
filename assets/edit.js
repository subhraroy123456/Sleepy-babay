document.addEventListener("DOMContentLoaded", () => {

    const btn = document.querySelector('.scrolltotop');

    window.addEventListener("scroll", () => {
        btn.style.display = window.scrollY > 300 ? "block" : "none";
    });

    btn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    function waitForImages(container) {
        const imgs = Array.from(container.querySelectorAll("img"));
        if (!imgs.length) return Promise.resolve();
        return Promise.all(
            imgs.map((img) => {
                return img.complete && img.naturalWidth !== 0
                    ? Promise.resolve()
                    : new Promise((res) => {
                        img.onload = img.onerror = res;
                    });
            })
        );
    }


    function initMarquee(el, direction = "left", duration = 40) {
        el.innerHTML = el.innerHTML + el.innerHTML;

        const distance = el.scrollWidth / 2;

        if (direction === "right") {
            gsap.set(el, { x: -distance });
            return gsap.to(el, {
                x: 0,
                duration: duration,
                ease: "linear",
                repeat: -1,
            });
        } else {
            return gsap.to(el, {
                x: -distance,
                duration: duration,
                ease: "linear",
                repeat: -1,
            });
        }
    }

    const m1 = document.querySelector(".marquee1");

    Promise.all([waitForImages(m1)]).then(() => {
        const tl1 = initMarquee(m1, "left", 150);
    });


    const header = document.querySelector('header')
    const bars = document.querySelector('.bars')
    const times = document.querySelector('.times')
    const menu = document.querySelector('.menu')

    bars.addEventListener('click', (e) => {
        header.classList.add('show')
    })
    times.addEventListener('click', (e) => {
        header.classList.remove('show')
    })

    window.addEventListener('mouseup', (e) => {
        if (!menu.contains(e.target)) {
            header.classList.remove('show')
        }
    })

    window.addEventListener('scroll', (e) => {
        if (scrollY > 10) {
            header.classList.add('fixed')
        }
        else {
            header.classList.remove('fixed')
        }
    })

    const buttons = document.querySelectorAll('.bundle-item');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });


    const counter = document.querySelector('.counter');
    const valueEl = counter.querySelector('.value');
    const plus = counter.querySelector('.plus');
    const minus = counter.querySelector('.minus');

    let value = 1;

    plus.addEventListener('click', () => {
        value++;
        valueEl.textContent = value;
    });

    minus.addEventListener('click', () => {
        if (value > 1) {
            value--;
            valueEl.textContent = value;
        }
    });


    Fancybox.bind('[data-fancybox="portfolio"]', {
        animated: true,
        dragToClose: true,
        showClass: "fancybox-zoomIn",
        hideClass: "fancybox-zoomOut",
        closeButton: "top",
        Toolbar: {
            display: {
                left: ["infobar"],
                middle: [],
                right: ["close"],
            },
        },
        Thumbs: {
            autoStart: true,
        },
    });
    Fancybox.bind("[data-fancybox]", {

        animated: true,
        dragToClose: true,
        showClass: "fancybox-zoomIn",
        hideClass: "fancybox-zoomOut",
        closeButton: "top",
        Toolbar: {
            display: {
                left: ["infobar"],
                middle: [],
                right: ["close"],
            },
        },
        Thumbs: {
            autoStart: true,
        },
        on: {
            init: () => {
                brandSwiper.autoplay.stop();
            },
            destroy: () => {
                brandSwiper.autoplay.start();
            }
        }
    });




    // const mainImg = document.getElementById('mainImg');
    // const mainLink = document.getElementById('mainLink');
    // const thumbs = document.querySelectorAll('.thumb');

    // thumbs.forEach(thumb => {
    //     thumb.addEventListener('click', () => {
    //         const fullImage = thumb.dataset.full;

    //         // Update main image
    //         mainImg.src = fullImage;
    //         mainLink.href = fullImage;

    //         // Active state
    //         thumbs.forEach(t => t.classList.remove('active'));
    //         thumb.classList.add('active');
    //     });
    // });


    const mainImg = document.getElementById('mainImg');
    const mainLink = document.getElementById('mainLink');
    const thumbs = document.querySelectorAll('.thumb');

    // default from first thumb
    let activeFull = thumbs[0].dataset.full;
    mainLink.href = activeFull;

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            const singleImage = thumb.dataset.single;
            const fullImage = thumb.dataset.full;

            // update main image with data-single
            mainImg.src = singleImage;

            // store data-full for popup
            activeFull = fullImage;
            mainLink.href = fullImage;

            // active class
            thumbs.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
        });
    });





    const tabButtons = document.querySelectorAll(".cart-bx-tab-btn");
    const tabPanels = document.querySelectorAll(".cart-bx-tab-panel");


    tabButtons[0].classList.add("active");
    tabPanels[0].classList.add("active");

    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const target = btn.dataset.tab;

            // remove active from all
            tabButtons.forEach(b => b.classList.remove("active"));
            tabPanels.forEach(p => p.classList.remove("active"));

            // add active to current
            btn.classList.add("active");
            document.getElementById(target).classList.add("active");
        });
    });


    const cards = document.querySelectorAll('.video-card');

    cards.forEach(card => {
        const video = card.querySelector('video');
        const playBtn = card.querySelector('.play-btn');
        const thumb = card.querySelector('.thumbnail');

        function playVideo(e) {
            e.stopPropagation();

            cards.forEach(c => {
                if (c !== card) {
                    const v = c.querySelector('video');
                    v.pause();
                    v.currentTime = 0;
                    c.classList.remove('playing');
                }
            });

            card.classList.add('playing');
            video.play();
        }

        function pauseVideo() {
            video.pause();
            card.classList.remove('playing');
        }

        playBtn.addEventListener('click', playVideo);
        thumb.addEventListener('click', playVideo);

        video.addEventListener('click', (e) => {
            e.stopPropagation();
            pauseVideo();
        });

        video.addEventListener('ended', pauseVideo);
    });

    document.addEventListener('click', () => {
        cards.forEach(card => {
            const video = card.querySelector('video');
            video.pause();
            video.currentTime = 0;
            card.classList.remove('playing');
        });
    });




    var sleeplessSwiper = new Swiper(".sleepless-night-swiper", {
        loop: true,
        spaceBetween: 30,
        slidesPerView: 3,
        loop: true,
        // autoplay: {
        //     delay: 3000,
        // },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        speed: 2000,
        breakpoints: {
            300: {
                slidesPerView: 1,
            },
            400: {
                slidesPerView: 1,
            },
            480: {
                slidesPerView: 1,
            },
            575: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            992: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
            1199: {
                slidesPerView: 3,
            },
            1400: {
                slidesPerView: 3,
            },
        },
    });



    var swiperTesti = new Swiper(".testi-slider", {
        loop: true,
        spaceBetween: 30,
        slidesPerView: 5.5,
        loop: true,
        autoplay: {
            delay: 3000,
        },

        navigation: {
            nextEl: ".testi-btn-next",
            prevEl: ".testi-btn-prev",
        },
        speed: 2000,
        on: {
            init: function () {
                // Initialize card height equalization
                equalizeCardHeights();
            },
            slideChangeTransitionEnd: function () {
                // Re-equalize card heights after slide change
                equalizeCardHeights();
            },
        },
        breakpoints: {
            300: {
                slidesPerView: 1,
            },
            400: {
                slidesPerView: 1,
            },
            // when window width is >= 480px
            480: {
                slidesPerView: 1.5,
            },
            575: {
                slidesPerView: 1.5,
            },
            768: {
                slidesPerView: 1.5,
                spaceBetween: 20,
            },
            992: {
                slidesPerView: 1.8,
            },
            1024: {
                slidesPerView: 1.8,
            },
            1199: {
                slidesPerView: 2.5,
            },
            1400: {
                slidesPerView: 2.5,
                spaceBetween: 30,
            },
        },
    });


    function equalizeCardHeights() {
        var cards = document.querySelectorAll(".testi-content");
        var maxHeight = 0;

        cards.forEach(function (card) {
            card.style.height = "auto";
            var cardHeight = card.offsetHeight;
            maxHeight = Math.max(maxHeight, cardHeight);
        });

        cards.forEach(function (card) {
            card.style.height = maxHeight + "px";
        });
    }


    var swiperTesti = new Swiper(".blog-slider", {
        loop: true,
        spaceBetween: 30,
        slidesPerView: 5.5,
        loop: true,
        autoplay: {
            delay: 3000,
        },

        navigation: {
            nextEl: ".testi-btn-next",
            prevEl: ".testi-btn-prev",
        },
        speed: 2000,
        on: {
            init: function () {
                // Initialize card height equalization
                equalizeCardHeights();
            },
            slideChangeTransitionEnd: function () {
                // Re-equalize card heights after slide change
                equalizeCardHeights();
            },
        },
        breakpoints: {
            300: {
                slidesPerView: 1,
            },
            400: {
                slidesPerView: 1,
            },
            // when window width is >= 480px
            480: {
                slidesPerView: 1.5,
            },
            575: {
                slidesPerView: 1.5,
            },
            768: {
                slidesPerView: 1.5,
                spaceBetween: 20,
            },
            992: {
                slidesPerView: 1.8,
            },
            1024: {
                slidesPerView: 1.8,
            },
            1199: {
                slidesPerView: 2.5,
            },
            1400: {
                slidesPerView: 2.5,
                spaceBetween: 25,
            },
        },
    });



    var brandSwiper = new Swiper(".brand-swiper", {
        loop: true,
        spaceBetween: 100,
        slidesPerView: 3,
        loop: true,
        autoplay: {
            delay: 1000,
            disableOnInteraction: false
        },
        // navigation: {
        //     nextEl: ".swiper-button-next",
        //     prevEl: ".swiper-button-prev",
        // },
        speed: 700,
        breakpoints: {
            300: {
                slidesPerView: 1,
            },
            400: {
                slidesPerView: 1,
            },
            480: {
                slidesPerView: 1,
            },
            575: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            992: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
            1199: {
                slidesPerView: 3,
            },
            1400: {
                slidesPerView: 3,
            },
        },
    });



    var thumbSwiper = new Swiper(".thumb-swiper", {
        loop: true,
        spaceBetween: 20,
        slidesPerView: 5,
        loop: true,
        // autoplay: {
        //     delay: 3000,
        // },
        // navigation: {
        //     nextEl: ".swiper-button-next",
        //     prevEl: ".swiper-button-prev",
        // },
        speed: 2000,
        breakpoints: {
            300: {
                slidesPerView: 3,
            },
            400: {
                slidesPerView: 3,
            },
            480: {
                slidesPerView: 3,
            },
            575: {
                slidesPerView: 3,
            },
            768: {
                slidesPerView: 3,
            },
            992: {
                slidesPerView: 3,
            },
            1024: {
                slidesPerView: 4,
            },
            1199: {
                slidesPerView: 4,
            },
            1400: {
                slidesPerView: 5,
            },
        },
    });
});


document.addEventListener('DOMContentLoaded', (e) => {
    const accorItems = document.querySelectorAll(".faq-item");
    accorItems[0].querySelector(".faq-btm").style.maxHeight =
        accorItems[0].querySelector(".faq-btm").scrollHeight + "px";
    accorItems[0].classList.add("active");
    accorItems.forEach((accorItem) => {
        const accorItemBtm = accorItem.querySelector(".faq-btm");
        //const accorItemIcon = accorItem.querySelector(".acc-");

        accorItem.addEventListener("click", (e) => {
            if (accorItemBtm.style.maxHeight) {
                accorItemBtm.style.maxHeight = null;
                //accorItemIcon.classList.remove("activee");
                accorItem.classList.remove("active");
            } else {
                accorItemBtm.style.maxHeight = accorItemBtm.scrollHeight + "px";
                // accorItemIcon.classList.add("activee");
                accorItem.classList.add("active");
                //  accorItemIcon.style.tranform = "rotate(10deg)";
                //accorItem.classList.add('active')
            }

            accorItems.forEach((item2) => {
                if (item2 != accorItem) {
                    const accorItemBtm2 = item2.querySelector(".faq-btm");
                    // const accorItemIcon2 = item2.querySelector(".top-icon");

                    if (accorItemBtm2.style.maxHeight) {
                        accorItemBtm2.style.maxHeight = null;
                        //accorItemIcon2.classList.remove("activee");
                        item2.classList.remove("active");
                    }
                }
            });
        });
    });
});



document.addEventListener('DOMContentLoaded', (e) => {
    const videoPlyBtn = document.querySelector('.top-rated-baby-product-img')
    const videoClose = document.querySelector('.video-popup-close')
    const videoPopup = document.querySelector('.video-popup')
    const videoPopupContent = document.querySelector('.video-popup-content')
    const topRatedVideo = document.querySelector('.top-rated-baby-product-img video')
    const videoWrapper = document.querySelector('.top-rated-baby-product-video')

    // videoPlyBtn.addEventListener('click', (e) => {
    //     videoPopup.classList.add('show')
    // })
    // videoClose.addEventListener('click', (e) => {
    //     videoPopup.classList.remove('show')
    // })

    videoPlyBtn.addEventListener('click', (e) => {
        videoPlyBtn.classList.toggle('show')


        if (topRatedVideo.paused) {
            topRatedVideo.play()
            // button.textContent = "Pause";
        } else {
            topRatedVideo.pause();
            //button.textContent = "Play";
        }
    })

    window.addEventListener('mouseup', (e) => {
        if (!videoWrapper.contains(e.target)) {
            topRatedVideo.pause();
            videoPlyBtn.classList.remove('show')
        }
    })


    var thumbSwiper = new Swiper(".swiper-tv", {
        loop: true,
        spaceBetween: 20,
        //  loop: true,
        // autoplay: {
        //     delay: 3000,
        // },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        watchOverflow: true,
        speed: 2000,
        breakpoints: {
            300: {
                slidesPerView: 1,
            },
            400: {
                slidesPerView: 1,
            },
            480: {
                slidesPerView: 1,
            },
            575: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            992: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 2,
            },
            1199: {
                slidesPerView: 3,
            },
        },
    });

    const swiperEl = document.querySelector('.swiper-tv');
    const slides = swiperEl.querySelectorAll('.swiper-tv .swiper-slide');

    // const swiper = new Swiper('.swiper', {
    //     slidesPerView: 3,
    //     navigation: {
    //         nextEl: '.swiper-button-next',
    //         prevEl: '.swiper-button-prev',
    //     },
    // });
    console.log(slides)
    if (slides.length <= 3) {
        document.querySelector('.tv-btn-next').style.display = 'none';
        document.querySelector('.tv-btn-prev').style.display = 'none';
    }

    const cardss = document.querySelectorAll('.tv-content');

    cardss.forEach(card => {
        const video = card.querySelector('video');
        const playBtn = card.querySelector('.tv-ply-btn');
        const thumb = card.querySelector('.tv-video img');
        function playVideo(e) {
            e.stopPropagation();

            cardss.forEach(c => {
                if (c !== card) {
                    const v = c.querySelector('video');
                    v.pause();
                    v.currentTime = 0;
                    c.classList.remove('playing');
                }
            });

            card.classList.add('playing');
            video.play();
        }

        function pauseVideo() {
            video.pause();
            card.classList.remove('playing');
        }

        playBtn.addEventListener('click', playVideo);
        thumb.addEventListener('click', playVideo);

        video.addEventListener('click', (e) => {
            e.stopPropagation();
            pauseVideo();
        });

        video.addEventListener('ended', pauseVideo);
    });

    document.addEventListener('click', () => {
        cardss.forEach(card => {
            const video = card.querySelector('video');
            video.pause();
            video.currentTime = 0;
            card.classList.remove('playing');
        });
    });
});