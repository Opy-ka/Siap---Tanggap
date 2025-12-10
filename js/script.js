//toggle class active
const navbarNav = document.querySelector(".navbar-nav");

//hamburger menu klik
document.querySelector("#hamburger-menu").onclick = () => {
  navbarNav.classList.toggle("active");
};

//luar sidebar
const hamburger = document.querySelector("#hamburger-menu");

document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});

//informasi

document.addEventListener('DOMContentLoaded', function() {
            const kategoriButtons = document.querySelectorAll('.kategori-btn');
            const infoSections = document.querySelectorAll('.info-content-section');

            kategoriButtons.forEach(button => {
                button.addEventListener('click', function() {
                    kategoriButtons.forEach(btn => btn.classList.remove('active'));
                    infoSections.forEach(section => section.classList.remove('active'));

                    this.classList.add('active');

                    const targetId = this.getAttribute('data-target');
                    document.getElementById(targetId).classList.add('active');
                });
            });
        });