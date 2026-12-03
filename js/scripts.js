// Encoge la barra de navegación al hacer scroll (efecto de la plantilla Agency)
const barra = document.getElementById("mainNav");

function encogerBarra() {
    if (window.scrollY === 0) {
        barra.classList.remove("navbar-shrink");
    } else {
        barra.classList.add("navbar-shrink");
    }
}

encogerBarra();
document.addEventListener("scroll", encogerBarra);
