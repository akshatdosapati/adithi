(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const params = new URLSearchParams(location.search);
  const projectKey = params.get('project') === 'eternia' ? 'eternia' : 'elysian';
  const projects = {
    elysian: {
      name:'Adithi Elysian', short:'ELYSIAN', image:'assets/elysian-hero.webp',
      gallery:[['assets/elysian-front.webp','Front elevation'],['assets/elysian-side.webp','Side elevation'],['assets/elysian-aerial.webp','Aerial view'],['assets/elysian-entrance.webp','Entrance'],['assets/elysian-night.webp','Evening view']],
      tagline:'Less density. More life.', acreage:'1.5', homes:'107', mix:'50 · 28 · 29', types:'2 BHK · 2.5 BHK · 3 BHK',
      overview:'Discover a residential development with basements, a ground floor and 10 upper storeys. Adithi Elysian offers 107 homes, planned across 1.5 acres, in 2 BHK, 2.5 BHK and 3 BHK configurations.',
      address:'Sy. No. 143/3, off Balagere Road, Varthur Hobli, Gunjur, Bengaluru – 560087, India',
      map:'https://www.google.com/maps/search/?api=1&query=Sy+No+143%2F3+off+Balagere+Road+Gunjur+Bengaluru+560087',
      amenityImages:[['assets/elysian-clubhouse-overview.png','Clubhouse facilities'],['assets/elysian-landscape-amenities.jpg','Landscape and amenities'],['assets/elysian-amenities-icons.jpg','Amenities overview'],['assets/elysian-amenities-photo-01.jpg','Landscape amenities'],['assets/elysian-amenities-photo-02.jpg','Community amenities']],
      floorImages:['assets/elysian-unit1.webp','assets/elysian-unit4.webp','assets/elysian-unit8.webp','assets/elysian-unit2.png','assets/elysian-unit5.png','assets/elysian-unit11.png'],
      brochure:'assets/Adithi-Elysian-Brochure.pdf'
    },
    eternia: {
      name:'Adithi Eternia', short:'ETERNIA', image:'assets/eternia-hero.webp',
      gallery:[['assets/eternia-side.webp','Side elevation'],['assets/eternia-hero.webp','Project exterior'],['assets/eternia-masterplan.webp','Master plan'],['assets/eternia-interiors.webp','Interiors and homes'],['assets/eternia-location-previous.webp','Project information']],
      tagline:'A calmer way of living.', acreage:'1.09', homes:'90', mix:'36 · 27 · 27', types:'2 BHK · 2.5 BHK · 3 BHK',
      overview:'A thoughtfully designed residential enclave spread across 1.09 acres, offering 90 homes in well-planned 2 BHK, 2.5 BHK and 3 BHK configurations. The development comprises basement, ground and nine upper floors, with a dedicated clubhouse.',
      address:'Sy. Nos. 37/4, 37/5 and 37/6, Gunjurpalya Main Road, Gunjur, Bengaluru – 560087, India',
      map:'https://www.google.com/maps/search/?api=1&query=Sy+Nos+37%2F4+37%2F5+37%2F6+Gunjurpalya+Main+Road+Gunjur+Bengaluru+560087',
      amenityImages:[['assets/eternia-amenities.webp','Amenities overview'],['assets/eternia-clubhouse-pool.webp','Pool and clubhouse'],['assets/eternia-clubhouse-gym.webp','Gym facilities'],['assets/eternia-clubhouse-games.webp','Indoor games'],['assets/eternia-clubhouse-badminton.webp','Badminton'],['assets/eternia-pool-photo.webp','Pool'],['assets/eternia-gym-photo.webp','Gym'],['assets/eternia-games-photo.webp','Games'],['assets/eternia-badminton-photo.webp','Badminton court']],
      floorImages:['assets/eternia-floorplans.webp','assets/eternia-units.webp','assets/eternia-masterplan.webp'],
      brochure:'assets/Adithi-Eternia-Brochure.pdf'
    }
  };
  const current = projects[projectKey];
  const year = $('#year'); if(year) year.textContent = new Date().getFullYear();

  // Branded preloader: purely typographic/architectural, never substitutes project photography.
  if(!$('#site-loader')) {
    const loader=document.createElement('div'); loader.id='site-loader'; loader.innerHTML=`<div class="loader-mark"><img src="assets/adithi-logo.png" alt="Adithi Projects"><span class="loader-rule"></span><p>PLACES · PEOPLE · BELONGING</p></div><span class="loader-counter">00</span>`; document.body.prepend(loader);
    let n=0; const counter=$('.loader-counter',loader); const tick=()=>{n=Math.min(100,n+Math.ceil(Math.random()*17));counter.textContent=String(n).padStart(2,'0');if(n<100)requestAnimationFrame(tick);else setTimeout(()=>{loader.classList.add('loader-out');setTimeout(()=>loader.remove(),850)},180)}; requestAnimationFrame(tick);
  }

  // Responsive navigation.
  const menu=$('.menu-toggle'); if(menu) menu.addEventListener('click',()=>{const open=document.body.classList.toggle('menu-open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});

  // Reveal-on-scroll and gentle parallax, with native reduced-motion support.
  let revealObserver=null;
  const observeReveals=(root=document)=>{
    const targets=root.querySelectorAll('section, .residence-card, .feature-item, .explore-card, .gallery-card, .image-tile');
    targets.forEach(el=>{if(el.classList.contains('reveal-on-scroll'))return;el.classList.add('reveal-on-scroll');if(revealObserver)revealObserver.observe(el);else el.classList.add('is-visible')});
  };
  if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');revealObserver.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  }
  observeReveals();
  const parallaxItems=document.querySelectorAll('.hero-visual img,.project-hero-image img');
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches && parallaxItems.length){
    let busy=false; window.addEventListener('scroll',()=>{if(busy)return;busy=true;requestAnimationFrame(()=>{parallaxItems.forEach(img=>{const r=img.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)img.style.transform=`translateY(${Math.max(-12,Math.min(12,(r.top-innerHeight/2)*-.018))}px) scale(1.035)`});busy=false})},{passive:true});
  }

  const galleryMarkup=(items,cls='gallery-grid')=>`<div class="${cls}">${items.map(([src,label])=>`<figure class="gallery-card"><img loading="lazy" src="${src}" alt="${label}"><figcaption>${label}</figcaption></figure>`).join('')}</div>`;

  if(document.body.dataset.page==='project'){
    document.title=`${current.name} — Adithi Projects`;
    $('#project-title').innerHTML=`ADITHI<br><em>${current.short}</em>`; $('#project-tagline').textContent=current.tagline;
    $('#project-image').src=current.image; $('#project-image').alt=`${current.name} original project render`; $('#project-caption').textContent=current.name.toUpperCase();
    $('#overview-copy').textContent=current.overview; $('#project-address').textContent=current.address; $('#map-link').href=current.map;
    $('#project-stats').innerHTML=`<div class="stat"><strong>${current.acreage}</strong><span>ACRES</span></div><div class="stat"><strong>${current.homes}</strong><span>HOMES</span></div><div class="stat"><strong>${current.mix}</strong><span>2 · 2.5 · 3 BHK UNIT MIX</span></div>`;
    const gallery=document.createElement('section');gallery.className='section-wrap project-gallery';gallery.innerHTML=`<p class="eyebrow">A CLOSER LOOK</p><h2>Explore <em>${current.short.toLowerCase()}.</em></h2>${galleryMarkup(current.gallery)}`;$('#location').before(gallery);observeReveals(gallery);
    document.querySelectorAll('.project-subnav a[href="clubhouse.html"],.project-subnav a[href="amenities.html"],.project-subnav a[href="floor-plans.html"]').forEach(a=>a.href+=`?project=${projectKey}`);
  }

  if(document.body.dataset.page==='subpage'){
    const section=document.body.dataset.section;
    const pages={
      clubhouse:{eyebrow:'A PLACE TO CONNECT',title:'The clubhouse',desc:'Spaces designed for movement, recreation and time well spent.',items:['Swimming pool & jacuzzi','Kids’ pool and deck','Indoor games','Gym & fitness','Badminton court','Yoga, dance & Zumba','Party hall & guest rooms','Co-working spaces']},
      amenities:{eyebrow:'THE EVERYDAY, ELEVATED',title:'Amenities',desc:'A considered selection of spaces for wellness, recreation and community.',items:['Swimming pool','Jacuzzi','Kids’ pool','Badminton court','Indoor games','Gymnasium','Co-working spaces','Party hall','Guest rooms','Yoga / dance / Zumba / aerobics','Landscaped open spaces','Community areas']},
      'floor-plans':{eyebrow:'SPACE THAT FITS YOUR LIFE',title:'Floor plans',desc:'Explore the residential layouts and download the official project brochure for further details.',items:[]}
    };
    const d=pages[section];let html=`<section class="subpage-hero"><p class="eyebrow">${current.name.toUpperCase()} · ${d.eyebrow}</p><h1>${d.title}</h1><p>${d.desc}</p><p class="small-note">GUNJUR · BENGALURU</p></section>`;
    if(section==='floor-plans'){
      html+=`<section class="section-wrap"><p class="eyebrow">APPROVED PROJECT DRAWINGS</p><div class="floor-tabs"><button class="active" data-plan="0">Layout 01</button><button data-plan="1">Layout 02</button><button data-plan="2">Layout 03</button></div><div class="floor-viewer"><img id="plan-image" src="${current.floorImages[0]}" alt="${current.name} floor plan drawing"><div class="floor-caption"><strong id="plan-title">Layout 01</strong><a class="text-link" href="${current.brochure}" target="_blank" rel="noopener">VIEW PROJECT BROCHURE ↗</a></div></div><p class="form-note">For exact unit areas, availability and configuration details, please refer to the latest official brochure or contact our team.</p><a class="pill-button" href="${current.brochure}" download>DOWNLOAD OFFICIAL BROCHURE ↓</a></section>`;
    }else{
      const photos=current.amenityImages;
      html+=`<section class="feature-list">${d.items.map((item,i)=>`<article class="feature-item"><span>0${i+1}</span><h3>${item}</h3><p>Explore the spaces planned as part of ${current.name}.</p></article>`).join('')}</section><section class="section-wrap"><p class="eyebrow">PROJECT PHOTOGRAPHY</p><h2>Spaces to <em>experience.</em></h2>${galleryMarkup(photos,'gallery-grid amenity-gallery')}</section>`;
    }
    html+=`<section class="visit-banner"><p class="eyebrow">${current.name.toUpperCase()}</p><h2>Discover the details<br><em>in person.</em></h2><a class="pill-button" href="contact.html?visit=1&project=${projectKey}">BOOK A SITE VISIT ↗</a></section>`;
    $('#subpage-root').innerHTML=html;observeReveals($('#subpage-root'));
    document.querySelectorAll('[data-plan]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-plan]').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const i=Number(btn.dataset.plan)%current.floorImages.length;$('#plan-image').src=current.floorImages[i];$('#plan-title').textContent=`Layout ${String(i+1).padStart(2,'0')}`}));
    document.querySelectorAll('.main-nav a[href^="project.html"]').forEach(a=>a.href+=`&project=${projectKey}`);
  }

  // Contact form currently prepares an email draft; no backend endpoint is configured.
  const form=$('#enquiry-form');if(form){if(params.get('project')==='eternia')$('#project-select').value='Adithi Eternia';if(params.get('visit')==='1')form.elements.enquiry.value='Book a site visit';form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent(`Website enquiry — ${d.get('project')}`);const body=encodeURIComponent(`Name: ${d.get('name')}\nPhone: ${d.get('phone')}\nEmail: ${d.get('email')||'Not provided'}\nProject: ${d.get('project')}\nEnquiry: ${d.get('enquiry')}\nMessage: ${d.get('message')||'—'}`);location.href=`mailto:adithiprojects@gmail.com?subject=${subject}&body=${body}`})}
})();
