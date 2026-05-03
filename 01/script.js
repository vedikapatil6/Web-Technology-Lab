$(document).ready(function() {
    
    // Smooth scrolling to nav links and scroll-down button
    $("a.nav-link, a.scroll-down").on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top
            }, 800, function(){
                window.location.hash = hash;
            });
        }
    });

    // Reveal elements on scroll
    function reveal() {
        var reveals = document.querySelectorAll(".reveal");
        
        for (var i = 0; i < reveals.length; i++) {
            var windowHeight = window.innerHeight;
            var elementTop = reveals[i].getBoundingClientRect().top;
            var elementVisible = 50; // trigger earlier
            
            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add("active");
            }
        }
    }
    
    window.addEventListener("scroll", reveal);
    
    // Trigger once on load to reveal elements initially visible
    reveal();

    // Navbar background change on scroll
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.navbar').css('background', 'rgba(10, 10, 15, 0.95)');
        } else {
            $('.navbar').css('background', 'rgba(10, 10, 15, 0.7)');
        }
    });
});
