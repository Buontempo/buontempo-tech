// Apre e chiude il menu sul telefono. Senza JavaScript il menu resta visibile.
document.documentElement.classList.add('js');
const bottone = document.querySelector('.apri-menu');
bottone.addEventListener('click', () => {
  const aperto = bottone.getAttribute('aria-expanded') === 'true';
  bottone.setAttribute('aria-expanded', String(!aperto));
  bottone.setAttribute('aria-label', aperto ? 'Apri il menu' : 'Chiudi il menu');
});
