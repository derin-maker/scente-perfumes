document.addEventListener('DOMContentLoaded', function () {
  if (window.lucide) {
    lucide.createIcons();
  }

  // Highlight the nav link matching the section currently in view
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-links a');

  if (sections.length && navLinks.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            var isMatch = link.getAttribute('href') === '#' + id;
            link.classList.toggle('active', isMatch);
          });
        }
      });
    }, {
      rootMargin: '-45% 0px -45% 0px'
    });

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }
});