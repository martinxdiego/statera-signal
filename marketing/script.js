// Statera Signal — minimal JS (smooth counters + year)
document.getElementById("year").textContent = new Date().getFullYear();

function animateCount(el, target, duration=900){
  const start = 0;
  const startTime = performance.now();
  function tick(now){
    const t = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const val = Math.round(start + (target - start) * eased);
    el.textContent = String(val);
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counters = document.querySelectorAll(".count");
if (counters.length){
  const obs = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.getAttribute("data-target") || "0");
      animateCount(el, target);
      observer.unobserve(el);
    });
  }, { threshold: 0.35 });

  counters.forEach(el => obs.observe(el));
}
