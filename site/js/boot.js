// Runs before the app. If part of the site does not arrive, it says so and offers another try, instead of "Loading" for ever.
(() => {
  const stuck = text => {
    const p = document.querySelector('#app > .loading'); if (!p || p.dataset.stuck) return;
    p.dataset.stuck = '1'; p.setAttribute('role', 'alert'); p.textContent = text;
    const again = document.createElement('button'); again.type = 'button'; again.className = 'btn btn-primary'; again.textContent = 'Try again'; again.onclick = () => location.reload();
    p.after(again);
  };
  const failed = () => stuck('The course could not be loaded. Check your connection, then try again. Anything already saved in this browser is still there.');
  addEventListener('error', e => { if (e.target === window || e.target.tagName === 'SCRIPT') failed(); }, true);
  addEventListener('unhandledrejection', failed);
  setTimeout(() => stuck('This is taking longer than it should. Check your connection, then try again.'), 20000);
})();
