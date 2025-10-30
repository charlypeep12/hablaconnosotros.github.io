// SCRIPT PRINCIPAL DEL FORMULARIO const modo = document.getElementById('anonimo'); const opcional = document.querySelector('.opcional'); const estadoEnvio = document.getElementById('estadoEnvio'); const confirmacion = document.getElementById('confirmacion'); const form = document.getElementById('denunciaForm');

// Oculta / muestra campos si elige anónimo modo.addEventListener('change', () => { if (modo.value === 'anonimo') { opcional.style.display = 'none'; } else { opcional.style.display = 'block'; } });

// Estado inicial (empieza como anónimo oculto) opcional.style.display = 'none';

// Animación de envío + mensaje final form.addEventListener('submit', (e) => { estadoEnvio.style.display = 'block'; confirmacion.style.display = 'none';

setTimeout(() => { estadoEnvio.style.display = 'none'; confirmacion.style.display = 'block'; }, 1200); // animación amigable });