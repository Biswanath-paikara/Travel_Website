function counter(id, target, speed, suffix = "") {
    const element = document.getElementById(id);
    let count = 0;

    const updateCount = () => {
        const increment = target / speed;
        count += increment;

        if (count < target) {
            element.textContent = Math.ceil(count) + suffix;
            requestAnimationFrame(updateCount);
        } else {
            element.textContent = target + suffix;
        }
    };

    updateCount();
}


let counterStarted = false;

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !counterStarted) {
            counterStarted = true;

            counter("experienceCounter", 20, 40, "+");
            counter("destinationCounter", 460, 50, "+");
            counter("customersCounter", 50000, 100, "k+");

            observer.disconnect(); 
        }
    });
}, {
    threshold: 0.5, 
});

observer.observe(document.getElementById("counterSection"));
