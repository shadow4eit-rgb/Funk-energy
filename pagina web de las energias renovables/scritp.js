// ==== INTERACTIVIDAD GENERAL ====

// 1. Mostrar/ocultar datos
document.querySelectorAll('.btn-info').forEach(btn => {
  btn.addEventListener('click', () => {
    const tipo = btn.dataset.energia;
    const caja = document.getElementById(`datos-${tipo}`);
    caja.classList.toggle('visible');
  });
});

// 2. Efecto parallax con el ratón en cada sección
document.querySelectorAll('.seccion-video').forEach(seccion => {
  seccion.addEventListener('mousemove', (e) => {
    const contenido = seccion.querySelector('.contenido');
    const { clientX, clientY } = e;
    const x = (window.innerWidth / 2 - clientX) / 25;
    const y = (window.innerHeight / 2 - clientY) / 25;
    contenido.style.transform = `translate(${x}px, ${y}px)`;
  });
  seccion.addEventListener('mouseleave', () => {
    seccion.querySelector('.contenido').style.transform = 'translate(0,0)';
  });
});

// ==== SISTEMA FUNK DE ALTO NIVEL ====

const audio = document.getElementById('funk-audio');
const btn = document.getElementById('funk-btn');
const slider = document.getElementById('volumen');
let funkActivado = false;
let volumenBase = 0.4;
audio.volume = volumenBase;

btn.addEventListener('click', () => {
  if (!funkActivado) {
    audio.play().then(() => {
      funkActivado = true;
      btn.querySelector('.texto-funk').textContent = '¡Funkeando!';
      btn.querySelector('.icono-funk').textContent = '🕺🏾';
    }).catch(err => console.log('Interacción requerida'));
  } else {
    audio.pause();
    funkActivado = false;
    btn.querySelector('.texto-funk').textContent = 'Ponle funk';
    btn.querySelector('.icono-funk').textContent = '🎧';
  }
});

slider.addEventListener('input', () => {
  volumenBase = parseFloat(slider.value);
  if (funkActivado) audio.volume = volumenBase;
});

// Observer general para subir volumen al entrar en cualquier sección
const secciones = document.querySelectorAll('.seccion-video');
const observerGeneral = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!funkActivado) return;
    if (entry.isIntersecting && entry.target.id !== 'nuclear') {
      audio.volume = Math.min(1, volumenBase * 1.15);
    } else if (!entry.isIntersecting && entry.target.id !== 'nuclear') {
      audio.volume = volumenBase;
    }
  });
}, { threshold: 0.7 });

secciones.forEach(sec => {
  if (sec.id !== 'nuclear') observerGeneral.observe(sec);
});

// Observer especial para Nuclear (clímax funk)
const nuclearSection = document.getElementById('nuclear');
let nuclearTimeout;
const nuclearObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!funkActivado) return;
    if (entry.isIntersecting) {
      audio.volume = Math.min(1, volumenBase * 1.25);
      clearTimeout(nuclearTimeout);
      nuclearTimeout = setTimeout(() => {
        if (funkActivado) {
          audio.volume = Math.min(1, volumenBase * 1.15);
        }
      }, 5000);
    } else {
      clearTimeout(nuclearTimeout);
      if (funkActivado) audio.volume = volumenBase;
    }
  });
}, { threshold: 0.8 });
nuclearObserver.observe(nuclearSection);






