document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // FOOD FLOW ABOUT PAGE JAVASCRIPT
    // =================================

    // Animated Counter
    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {

        const target = Number(counter.dataset.target);
        const suffix = counter.dataset.suffix || "";
        const duration = 1500;

        let startTime = null;

        function animateCounter(timestamp) {

            if (!startTime) startTime = timestamp;

            const progress = Math.min(
                (timestamp - startTime) / duration,
                1
            );

            const currentValue = Math.floor(
                target * progress
            );

            counter.textContent = currentValue + suffix;

            if (progress < 1) {
                requestAnimationFrame(animateCounter);
            }
        }

        requestAnimationFrame(animateCounter);

    });


    // Learn More Button
    const learnMoreBtn =
        document.querySelector(".learn-more-btn");

    if (learnMoreBtn) {

        learnMoreBtn.addEventListener("click", function () {

            const details =
                document.querySelector("#about-details");

            if (details) {
                details.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    }

});