// SkyBite — landing page interactions (demo only, no real auth)

function bindModal(openBtnId, overlayId, closeBtnId){
  const openBtn = document.getElementById(openBtnId);
  const overlay = document.getElementById(overlayId);
  const closeBtn = document.getElementById(closeBtnId);
  if(!openBtn || !overlay || !closeBtn) return;

  const open = () => { overlay.classList.add('open'); document.body.style.overflow='hidden'; };
  const close = () => { overlay.classList.remove('open'); document.body.style.overflow=''; };

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if(e.target === overlay) close(); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape') close(); });

  return { open, close };
}

document.addEventListener('DOMContentLoaded', () => {
  bindModal('loginBtn', 'loginModal', 'closeLoginModal');
  bindModal('watchVideoBtn', 'videoModal', 'closeVideoModal');

  const submit = document.getElementById('demoLoginSubmit');
  if(submit){
    submit.addEventListener('click', () => {
      window.location.href = 'app.html';
    });
  }
});
