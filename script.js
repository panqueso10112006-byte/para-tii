// --- Lógica de la Galería Deslizante ---
let currentIndex = 0;
const images = document.querySelectorAll('.carousel-img');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function showImage(index) {
  // Asegurar que el índice permanezca en los límites
  if (index >= images.length) currentIndex = 0;
  else if (index < 0) currentIndex = images.length - 1;
  else currentIndex = index;

  // Actualizar clases activas para imágenes y puntos
  images.forEach((img, i) => {
    img.classList.toggle('active', i === currentIndex);
  });
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentIndex);
  });
}

// Eventos para botones anterior y siguiente
if (nextBtn && prevBtn) {
  nextBtn.addEventListener('click', () => showImage(currentIndex + 1));
  prevBtn.addEventListener('click', () => showImage(currentIndex - 1));
}

// Eventos para hacer clic en los puntos directos
dots.forEach(dot => {
  dot.addEventListener('click', (e) => {
    const index = parseInt(e.target.getAttribute('data-index'));
    showImage(index);
  });
});

// Cambio automático cada 5 segundos
setInterval(() => {
  showImage(currentIndex + 1);
}, 5000);
// -------------------------------------


// --- Lógica del Botón del Mensaje Final ---
const loveBtn = document.getElementById('loveBtn');
const extraMessage = document.getElementById('extraMessage');

if (loveBtn && extraMessage) {
  loveBtn.addEventListener('click', function() {
    extraMessage.classList.toggle('hidden');
    
    // Cambia el texto del botón al hacer clic
    if (!extraMessage.classList.contains('hidden')) {
      this.textContent = '❤️';
    } else {
      this.textContent = 'Haz clic aquí';
    }
  });
}
// -------------------------------------------