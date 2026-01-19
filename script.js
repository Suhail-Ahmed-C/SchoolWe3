window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('shadow-sm', 'py-2');
        nav.classList.remove('py-3');
    } else {
        nav.classList.remove('shadow-sm', 'py-2');
        nav.classList.add('py-3');
    }
});


  AOS.init({
    duration: 900,
    once: true,
  });

document.querySelectorAll(".overlay-card").forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.style.boxShadow = "0 20px 40px rgba(0,0,0,0.25)";
    });
    card.addEventListener("mouseleave", () => {
      card.style.boxShadow = "none";
    });
  });

  document.querySelectorAll('.offer-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.boxShadow = '0 15px 30px rgba(0,0,0,0.08)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.boxShadow = 'none';
    });
  });

 const btn = document.querySelector('.btn-enroll');
  btn.addEventListener('click', () => {
    btn.innerText = "PROCESSING...";
    setTimeout(() => {
      btn.innerText = "ENROLL NOW";
    }, 1200);
  });  

  AOS.init({
  duration: 1000,
  once: true
});

// Counter animation
document.querySelectorAll("[data-number]").forEach(counter => {
  let target = +counter.getAttribute("data-number");
  let count = 0;
  let increment = target / 80;

  function update() {
    count += increment;
    if (count < target) {
      counter.innerText = Math.floor(count);
      requestAnimationFrame(update);
    } else {
      counter.innerText = target;
    }
  }
  update();
});

document.querySelectorAll('.pricing-card button').forEach(btn => {
  btn.addEventListener('click', () => {
    alert('Admission team will contact you soon!');
  });
});

Fancybox.bind("[data-fancybox='gal']", {
    Thumbs: false,
    Toolbar: true,
  });