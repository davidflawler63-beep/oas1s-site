
  const nav=document.getElementById('nav');
  const burger=document.getElementById('burger');
  const menu=document.getElementById('menu');
  addEventListener('scroll',()=>{nav.classList.toggle('scrolled',scrollY>40)},{passive:true});
  burger.addEventListener('click',()=>menu.classList.toggle('open'));

  // lightbox
  const lb=document.getElementById('lightbox');
  document.querySelectorAll('#gallery img').forEach(im=>{
    im.addEventListener('click',()=>{lb.querySelector('img').src=im.src;lb.classList.add('open')});
  });
  lb.addEventListener('click',()=>lb.classList.remove('open'));

  // reveal on scroll
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
