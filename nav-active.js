document.addEventListener('DOMContentLoaded', () => {
  const currentPath = window.location.pathname;
  const links = document.querySelectorAll('.nav-links a');

  links.forEach(link => {
    // Remove any trailing slash and compare
    const linkPath = new URL(link.href).pathname;
    
    if (linkPath === currentPath || 
        (currentPath === '/' && linkPath === '/index.html') ||
        (currentPath.endsWith('/') && linkPath === currentPath.slice(0, -1))) {
      link.classList.add('active');
    }
  });

  // Optional: subtle scroll effect on nav
  window.addEventListener('scroll', () => {
    document.querySelector('nav').classList.toggle('scrolled', window.scrollY > 50);
  });
});