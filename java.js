const buger = document.getElementById("buger");
const navLinks = document.getElementById("navLinks");
const close = document.getElementById("close");
if(buger) {
    buger.addEventListener("click", () => {
        navLinks.classList.add("act");
    })
}
if(close) {
    close.addEventListener("click", () => {
        navLinks.classList.remove("act");
    })
}
 

         document.addEventListener("DOMContentLoaded", () => {
      const lazyItems = document.querySelectorAll('.lazy-content');

      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1
      });

      lazyItems.forEach(item => observer.observe(item));
    });