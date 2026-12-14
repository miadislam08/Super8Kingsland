/* Crew & weekly stays page. Settings are in site-config.js */
(function(){
  var S = window.SITE || {};
  var PREVIEW = !!window.PREVIEW_MODE;   // set only in the shareable design preview file
  var $  = function(s,c){return (c||document).querySelector(s)};
  var $$ = function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var dirUrl = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent("Super 8 by Wyndham Kingsland, 1220 Boone Ave, Kingsland, GA 31548");

  /* ---------- Meta Pixel (loads only when an ID is set) ---------- */
  if (S.metaPixelId && !window.PREVIEW_MODE && location.protocol !== 'file:') {   // not in previews or files opened on a computer
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', S.metaPixelId);
    fbq('track', 'PageView');
    fbq('track', 'ViewContent', {content_name: 'Crew & weekly stays', content_category: 'Hotel'});
  }
  function track(evt, params, custom){
    if (typeof window.fbq !== 'function') return;
    fbq('track', evt, params || {});
    if (custom) fbq('trackCustom', custom, params || {});
  }

  /* ---------- Links ---------- */
  var bookUrl = S.bookingUrl;
  try {
    var q = new URLSearchParams(location.search), keep = new URLSearchParams();
    ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(function(k){ if(q.get(k)) keep.set(k,q.get(k)); });
    if (keep.toString()) bookUrl += (bookUrl.indexOf('?')>-1?'&':'?') + keep.toString();
  } catch(e){}
  $$('.js-book').forEach(function(a){ a.href = bookUrl;
    a.addEventListener('click', function(){ track('InitiateCheckout', {content_name: a.dataset.label || a.textContent.trim(), content_category: 'Hotel booking'}, 'BookNowClick'); }); });
  $$('.js-call').forEach(function(a){ a.href = 'tel:' + S.phone;
    a.addEventListener('click', function(){ track('Contact', {method:'phone', content_name:'Crew page'}, 'CallClick'); }); });
  $$('.js-phone-label').forEach(function(el){ el.textContent = S.phoneLabel; });
  $$('.js-dir').forEach(function(a){ a.href = dirUrl;
    a.addEventListener('click', function(){ track('FindLocation', {}, 'DirectionsClick'); }); });
  if (S.email) {
    $$('.js-email').forEach(function(a){ a.href = 'mailto:' + S.email; a.hidden = false; });
    $$('.js-email-label').forEach(function(el){ el.textContent = S.email; });
    $$('.js-email-li').forEach(function(el){ el.hidden = false; });
  }
  if (S.facebookUrl) $$('.js-fb').forEach(function(a){ a.href = S.facebookUrl; a.closest('li').hidden = false; });
  if (S.logo) { var li = $('#logoImg'); li.onerror = function(){ li.hidden = true; $('#wordmark').hidden = false; $('#brandLoc').hidden = true; }; li.src = S.logo; li.hidden = false; $('#wordmark').hidden = true; $('#brandLoc').hidden = false; }

  /* ---------- Mobile menu ---------- */
  var burger = $('#burger'), menu = $('#menu');
  burger.onclick = function(){ var o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); };
  $$('#menu a').forEach(function(a){ a.addEventListener('click', function(){ menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); }); });

  /* ---------- Photos ---------- */
  var C = S.crewQuote || {};
  (function(){
    var box = $('#crewPhoto'), im = $('img', box);
    if (!C.photo) { im.hidden = true; return; }
    im.onerror = function(){ im.hidden = true; };
    im.alt = C.photoAlt || ''; if (C.photoPosition) im.style.objectPosition = C.photoPosition; im.src = C.photo;
  })();
  (function(){
    var A = S.arrivePhoto || {}, list = [A.night, A.day].filter(Boolean), fig = $('#arrivePhoto'), im = $('img', fig), box = $('.arrive-mini');
    function next(){ if (!list.length) { fig.hidden = true; box.classList.add('text-only'); return; } im.src = list.shift(); }
    if (!list.length) { next(); return; }
    im.alt = A.alt || ''; if (A.position) im.style.objectPosition = A.position;
    im.onerror = next; fig.hidden = false; next();
  })();

  /* ---------- Quote form ---------- */
  (function(){
    var connected = !!C.endpoint;
    var barQuote = $('#barQuote');
    if (!connected && !PREVIEW) {
      $('#crewCallOnly').hidden = false;
      barQuote.textContent = 'Call for a crew rate'; barQuote.href = 'tel:' + S.phone;
      return;
    }
    $('#crewForm').hidden = false;
    $('#crewDemo').hidden = connected;
    barQuote.addEventListener('click', function(e){ e.preventDefault(); $('#crewCard').scrollIntoView({behavior: 'smooth', block: 'start'}); setTimeout(function(){ var c = $('#crewForm input[name=company]'); if (c && !$('#crewForm').hidden) c.focus({preventScroll: true}); }, 500); });
    var form = $('#crewForm'), ok = $('#crewOk'), err = $('#crewErr'), submit = $('#crewSubmit');

    var f = form.elements;
    function iso(d){ return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    var today = new Date(); f.arrival.min = iso(today);
    function syncDates(){
      if (f.arrival.value) { var n = new Date(f.arrival.value + 'T12:00:00'); n.setDate(n.getDate() + 1); f.departure.min = iso(n); }
      f.departure.setCustomValidity(f.arrival.value && f.departure.value && f.departure.value <= f.arrival.value ? 'Departure must be after arrival.' : '');
    }
    function checkContact(){
      var v = f.contact.value.trim(), digits = v.replace(/\D/g, '');
      var isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      var isPhone = /^[+\d().\-\s]+$/.test(v) && digits.length >= 10 && digits.length <= 15;
      f.contact.setCustomValidity(v && !isEmail && !isPhone ? 'Enter an email address or a phone number with area code.' : '');
    }
    function checkRooms(){ f.rooms.setCustomValidity(f.rooms.value ? '' : 'Choose at least 1 room.'); }
    f.arrival.addEventListener('change', syncDates); f.departure.addEventListener('change', syncDates);
    f.contact.addEventListener('input', checkContact); f.rooms.addEventListener('change', checkRooms);

    function send(data){
      if (!connected) return new Promise(function(r){ setTimeout(function(){ r(true); }, 700); }); // design preview only
      var ctl = window.AbortController ? new AbortController() : null;
      var timer = ctl && setTimeout(function(){ ctl.abort(); }, 15000);
      return fetch(C.endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json', 'Accept': 'application/json'},
        body: JSON.stringify(Object.assign({}, C.extraFields || {}, data)),
        signal: ctl ? ctl.signal : undefined
      }).then(function(res){
        if (timer) clearTimeout(timer);
        if (!res.ok) return false;
        return res.json().then(function(j){ return !!j && j.ok !== false && j.success !== false && !j.error; }, function(){ return true; });
      });
    }

    form.addEventListener('submit', function(e){
      e.preventDefault();
      syncDates(); checkContact(); checkRooms(); form.classList.add('tried');
      if (!form.reportValidity()) return;
      if (f._gotcha.value) return;
      err.hidden = true;
      submit.disabled = true; submit.textContent = 'Sending…';
      var data = {
        _subject: 'Crew rate request: ' + f.company.value.trim(),
        company: f.company.value.trim(),
        arrival: f.arrival.value, departure: f.departure.value,
        rooms: f.rooms.value,
        contact: f.contact.value.trim(),
        notes: f.notes.value.trim(),
        page: 'https://super8kingsland.com/crew-stays'
      };
      if (/@/.test(data.contact)) data.email = data.contact;   // lets the inbox "reply" go to the guest
      send(data).then(function(sent){
        if (!sent) throw new Error('not delivered');
        form.hidden = true; ok.hidden = false; ok.focus();
        track('Lead', {content_name: 'Crew rate request', num_items: parseInt(data.rooms, 10) || 21}, 'CrewQuoteRequest');
      }).catch(function(){
        err.hidden = false; err.scrollIntoView({block: 'nearest'});   // entries are kept
      }).then(function(){ submit.disabled = false; submit.textContent = 'Request a quote'; });
    });
  })();

  /* Opening the page from a printed link such as /crew-stays#crew-faq */
  if (location.hash.length > 1) window.addEventListener('load', function(){ var t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) setTimeout(function(){ t.scrollIntoView({behavior: 'instant', block: 'start'}); }, 50); });

  $('#yr').textContent = new Date().getFullYear();
})();
