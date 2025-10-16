// Utility selectors
item.addEventListener('click', ()=>{
const src = item.dataset.src || item.querySelector('img').src;
const caption = item.querySelector('figcaption')?.textContent || '';
lightboxImg.src = src;
lightboxCaption.textContent = caption;
lightbox.setAttribute('aria-hidden','false');
document.body.style.overflow = 'hidden';
});
// keyboard open
item.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') item.click(); });
});
lightboxClose?.addEventListener('click', ()=>{ lightbox.setAttribute('aria-hidden','true'); document.body.style.overflow = '';});
lightbox?.addEventListener('click', (e)=>{ if(e.target === lightbox) { lightbox.setAttribute('aria-hidden','true'); document.body.style.overflow = ''; } });


// Contact form basic validation & fake submit
const contactForm = q('#contactForm');
contactForm?.addEventListener('submit', (e)=>{
e.preventDefault();
const name = q('#name').value.trim();
const email = q('#email').value.trim();
const message = q('#message').value.trim();
if(!name || !email || !message){
alert('Please complete the required fields.');
return;
}
// simulate success
alert('Thanks ' + name + '! Your message has been received — we will reply within 48 hours.');
contactForm.reset();
});


// Clear button
q('#clearBtn')?.addEventListener('click', ()=>{ contactForm.reset(); });


// Booking form submit
q('#bookingForm')?.addEventListener('submit', (e)=>{
e.preventDefault();
alert('Thanks! We received your booking request. Our team will follow up to confirm.');
q('#bookingForm').reset();
closeModal();
});


// Footer year
q('#year').textContent = (new Date()).getFullYear();


// Smooth scrolling for internal links
qa('a[href^="#"]').forEach(a=>{
a.addEventListener('click', (e)=>{
const href = a.getAttribute('href');
if(href.length>1 && document.querySelector(href)){
e.preventDefault();
document.querySelector(href).scrollIntoView({behavior:'smooth',block:'start'});
// close mobile nav when clicking
if(window.innerWidth < 900 && mainNav) mainNav.style.display = '';
}
});
});


// small accessibility: close lightbox or modal with Escape
window.addEventListener('keydown', (e)=>{
if(e.key === 'Escape'){
if(lightbox && lightbox.getAttribute('aria-hidden') === 'false'){ lightbox.setAttribute('aria-hidden','true'); document.body.style.overflow = ''; }
if(bookingModal && bookingModal.getAttribute('aria-hidden') === 'false'){ closeModal(); }
}
});