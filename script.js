// Daily Crumb - minimal vanilla JavaScript
// 1. Mobile menu
const toggle=document.querySelector('.nav-toggle'),nav=document.getElementById('site-nav');
if(toggle && nav) toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',open);toggle.setAttribute('aria-label',open?'Close menu':'Open menu');});
document.addEventListener('keydown',e=>{if(toggle && nav && e.key==='Escape'&&nav.classList.contains('open')){toggle.click();toggle.focus();}});
// 0. Remote image fallback: if an online photo fails, swap in the local copy from images/.
// The check also runs immediately, because a photo can fail before this script has loaded.
document.querySelectorAll('img[data-fallback]').forEach(img=>{
  const useFallback=()=>{const f=new URL(img.dataset.fallback,document.baseURI).href;if(img.src!==f)img.src=f;};
  img.addEventListener('error',useFallback,{once:true});
  if(img.complete&&img.naturalWidth===0)useFallback();
});
// 2. Menu category filter (menu.html only)
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
  const f=btn.dataset.filter;
  document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',b===btn);});
  document.querySelectorAll('.menu-cat').forEach(s=>s.classList.toggle('hidden',f!=='all'&&s.dataset.group!==f));
}));

/* ===== SITE CONFIGURATION: edit this block only =====
   Leave a value as '' and it is hidden on the site (nothing is invented).
   Fill these in with the owner's real details before launch. */
const CONFIG={
  email:'hussain67@gmail.com',
  phone:'+91 87650 98348',
  whatsapp:'918765098348', // India country code + the supplied 10-digit number
  address:'67, 10 No. Market, Arera Colony', // Owner-provided street address
  city:'Bhopal, Madhya Pradesh',
  mapQuery:'',              // Add a verified address before enabling a map or directions link
  hours:['Monday–Saturday: 8:00 AM–8:00 PM','Sunday: 9:00 AM–2:00 PM'],
  social:{Instagram:'https://www.instagram.com/daily.crumbsss/',Facebook:'',Pinterest:''},
  formEndpoint:''           // Without a form service, the form opens the visitor's email app
};
const LOCATION=[CONFIG.address,CONFIG.city].filter(Boolean).join(', ');
const hasWhatsApp=CONFIG.whatsapp.replace(/\D/g,'').length>=8;
const waLink=text=>'https://wa.me/'+CONFIG.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(text);

// A. Fill contact details everywhere from CONFIG (empty values are hidden)
document.querySelectorAll('[data-cfg]').forEach(el=>{
  const k=el.dataset.cfg,v=k==='location'?LOCATION:CONFIG[k],box=el.closest('[data-show]')||el;
  if(!v||(Array.isArray(v)&&!v.length)){box.hidden=true;return;}
  if(k==='email'){el.textContent=v;el.href='mailto:'+v;}
  else if(k==='phone'){el.textContent=v;el.href='tel:'+v.replace(/[^+\d]/g,'');}
  else if(k==='hours'){v.forEach((line,i)=>{if(i)el.appendChild(document.createElement('br'));el.append(line);});}
  else el.textContent=v;
});
// Social links (only those with a URL)
const soc=document.getElementById('social-links');
if(soc){Object.entries(CONFIG.social).filter(([,u])=>u).forEach(([n,u])=>{const a=document.createElement('a');a.href=u;a.textContent=n;a.target='_blank';a.rel='noopener';soc.appendChild(a);});soc.hidden=!soc.children.length;}

// B. Ordering: WhatsApp link built from the product name and displayed price.
// With no WhatsApp number configured, buttons switch to a disabled "Ordering soon" state (no empty link).
function setUnavailable(a,label){a.removeAttribute('href');a.removeAttribute('target');a.classList.add('btn-disabled');a.setAttribute('aria-disabled','true');a.textContent=label;}
document.querySelectorAll('[data-buy]').forEach(a=>{
  const card=a.closest('.product'),name=card.querySelector('h3').textContent;
  if(!hasWhatsApp){setUnavailable(a,'Ordering soon');a.setAttribute('aria-label','Ordering opens soon: '+name);return;}
  const msg='Hello Daily Crumb, I would like to order '+name+' ('+card.querySelector('.price').textContent+'). Could you please confirm availability?';
  a.href=waLink(msg);a.target='_blank';a.rel='noopener';
});
const wa=document.getElementById('wa-general');
if(wa){if(hasWhatsApp)wa.href=waLink('Hello Daily Crumb, I would like to place an order. Could you please confirm availability?');else setUnavailable(wa,'WhatsApp ordering opens soon');}

// C. Location section (contact.html)
const loc=document.getElementById('location');
if(loc){
  if(CONFIG.mapQuery){const f=document.createElement('iframe');f.src='https://maps.google.com/maps?q='+encodeURIComponent(CONFIG.mapQuery)+'&output=embed';f.title='Map showing the Daily Crumb location';f.loading='lazy';loc.appendChild(f);}
  else{const p=document.createElement('p');p.textContent='Daily Crumb, '+LOCATION;loc.appendChild(p);}
  if(CONFIG.address||CONFIG.mapQuery){const a=document.createElement('a');a.className='btn btn-outline';a.target='_blank';a.rel='noopener';a.textContent='Get directions';
    a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(CONFIG.mapQuery||CONFIG.address);loc.appendChild(a);}
}

// D. Contact form: validate, then send through formEndpoint, or open the visitor's email app (mailto)
const form=document.getElementById('contact-form');
if(form){
  const status=document.getElementById('form-status');
  const rules={name:v=>v.trim().length>=2||'Please enter your full name.',
    email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())||'Please enter a valid email address.',
    subject:v=>v.trim().length>=3||'Please enter a subject (at least 3 characters).',
    message:v=>v.trim().length>=10||'Please write a message (at least 10 characters).'};
  const check=()=>{let ok=true;Object.keys(rules).forEach(k=>{const field=form.elements.namedItem(k),r=rules[k](field.value),err=document.getElementById(k+'-err');
    err.textContent=r===true?'':r;field.setAttribute('aria-invalid',r!==true);if(r!==true)ok=false;});return ok;};
  form.addEventListener('submit',async e=>{e.preventDefault();status.className='form-status';
    if(!check()){status.textContent='Please fix the highlighted fields and try again.';status.classList.add('error');form.querySelector('[aria-invalid=true]').focus();return;}
    const d={name:form.elements.namedItem('name').value.trim(),email:form.elements.namedItem('email').value.trim(),subject:form.elements.namedItem('subject').value.trim(),message:form.elements.namedItem('message').value.trim()};
    if(CONFIG.formEndpoint){
      try{const r=await fetch(CONFIG.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)});
        if(!r.ok)throw new Error();status.textContent='Thank you, '+d.name+'. Your message has been sent.';form.reset();}
      catch(_){status.textContent='Sorry, your message could not be sent. Please email us directly.';status.classList.add('error');}
    }else if(!CONFIG.email){
      status.textContent='Our online enquiry form is not switched on yet, so your message was not sent. Please try again soon.';status.classList.add('error');
    }else{
      location.href='mailto:'+CONFIG.email+'?subject='+encodeURIComponent(d.subject)+'&body='+encodeURIComponent(d.message+'\n\n'+d.name+'\n'+d.email);
      status.textContent='Thank you, '+d.name+'. Your email app should now open with your message ready. Press send there to deliver it.';
    }});
  form.addEventListener('input',e=>{if(e.target.name in rules){const r=rules[e.target.name](e.target.value);if(r===true){document.getElementById(e.target.name+'-err').textContent='';e.target.setAttribute('aria-invalid','false');}}});
}
