
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('nav');
if(navToggle && navMenu){
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navMenu.style.display = expanded ? 'none' : 'flex';
  });
}
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth', block:'start'}); }
    if(navMenu && getComputedStyle(navToggle).display !== 'none'){ navMenu.style.display='none'; navToggle.setAttribute('aria-expanded','false'); }
  })
});
document.getElementById('year').textContent = new Date().getFullYear();
