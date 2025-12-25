// Hamburger menu toggle
document.getElementById('mobile-menu').onclick = function() {
  document.getElementById('nav-menu').classList.toggle('active');
};
// Dropdown menu open/close on mobile
document.querySelectorAll('.nav-item.dropdown > a').forEach(function(el) {
  el.onclick = function(e) {
    if (window.innerWidth <= 900) {
      e.preventDefault();
      el.parentNode.classList.toggle('active');
    }
  };
});
// size
 const buttons = document.querySelectorAll('.size-options button');
buttons.forEach(btn => btn.addEventListener('click', function() {
  buttons.forEach(b => b.classList.remove('selected'));
  this.classList.add('selected');
}));
