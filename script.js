// Select all info-box elements
const boxes = document.querySelectorAll('.info-box');

boxes.forEach(box => {
  box.addEventListener('mousemove', (e) => {
    const rect = box.getBoundingClientRect();
    const x = e.clientX - rect.left; // Mouse X relative to box
    const y = e.clientY - rect.top;  // Mouse Y relative to box

    // Calculate rotation values
    const rotateX = ((y / rect.height) - 0.5) * 20; // tilt up/down
    const rotateY = ((x / rect.width) - 0.5) * 20;  // tilt left/right

    // Apply transform
    box.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
  });

  // Reset when mouse leaves
  box.addEventListener('mouseleave', () => {
    box.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  });
});
// Select all elements you want to animate
const faders = document.querySelectorAll('.fade-in');

// Use Intersection Observer to detect when they enter viewport
const appearOptions = {
  threshold: 0.2, // 20% of element visible
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target); // animate once
  });
}, appearOptions);

// Attach observer to each fade-in element
faders.forEach(fader => {
  appearOnScroll.observe(fader);
});
// Select all buttons with class 'btn'
const buttons = document.querySelectorAll('.btn');

buttons.forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Apply transform based on cursor position
    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px) scale(1.05)`;
  });

  btn.addEventListener('mouseleave', () => {
    // Reset transform when cursor leaves
    btn.style.transform = 'translate(0,0) scale(1)';
  });
});

// Create a custom glowing cursor element
const cursor = document.createElement('div');
cursor.classList.add('custom-cursor');
document.body.appendChild(cursor);

// Track mouse movement
document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});
