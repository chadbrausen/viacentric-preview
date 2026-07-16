/* ViaCentric — shared header/footer injection + behaviors */
(function(){
  const page = document.body.dataset.page || '';
  const NAV = [
    {href:'why.html',        label:'Why ViaCentric', key:'why'},
    {href:'solutions.html',  label:'Solutions',      key:'solutions'},
    {href:'industries.html', label:'Industries',     key:'industries'},
    {href:'partners.html',   label:'Partners',       key:'partners'},
    {href:'members.html',    label:'Members',        key:'members'},
    {href:'contact.html',    label:'Contact',        key:'contact'}
  ];
  const links = NAV.map(n=>`<a href="${n.href}"${n.key===page?' class="active"':''}>${n.label}</a>`).join('');

  const header = `
  <div class="util"><div class="wrap">
    <div class="u-left">Partners in Business &middot; A nationwide Group Purchasing Organization</div>
    <div class="u-right">
      <a href="mailto:info@viacentric.com">info@viacentric.com</a>
      <span class="dot">&bull;</span>
      <a href="members.html">Member Portal</a>
    </div>
  </div></div>
  <header class="nav"><div class="wrap">
    <a class="brand" href="index.html"><img src="assets/viacentric-logo.png" alt="ViaCentric — Partners in Business" /></a>
    <nav class="links" id="navlinks">${links}</nav>
    <div class="nav-cta">
      <a href="members.html#calculator" class="btn btn-primary">Get my savings estimate</a>
      <button class="menu-btn" id="menuBtn" aria-label="Menu"><span></span><span></span><span></span></button>
    </div>
  </div></header>`;

  const footer = `
  <footer><div class="wrap">
    <div class="f-grid">
      <div class="f-brand">
        <img src="assets/viacentric-logo-white.png" alt="ViaCentric" />
        <p>A nationwide group purchasing organization serving healthcare and non-healthcare organizations across all classes of trade.</p>
        <div class="f-badge">
          <div class="pm">P</div>
          <div><b>Proud Premier Affiliate</b><span>National contract strength, local service</span></div>
        </div>
      </div>
      <div>
        <h4>Company</h4>
        <a href="why.html">Why ViaCentric</a>
        <a href="solutions.html">Solutions</a>
        <a href="industries.html">Industries</a>
        <a href="partners.html">Partners</a>
      </div>
      <div>
        <h4>Members</h4>
        <a href="members.html">Become a Member</a>
        <a href="members.html#calculator">Savings Calculator</a>
        <a href="members.html#how">How It Works</a>
        <a href="members.html">Member Portal</a>
      </div>
      <div class="f-contact">
        <h4>Contact</h4>
        <p>ViaCentric<br>2396 Vaccaro Dr.<br>Sarasota, FL 34231-6027</p>
        <p><a href="mailto:info@viacentric.com" style="color:var(--emerald);padding:0">info@viacentric.com</a></p>
      </div>
    </div>
    <div class="f-bottom">
      <div>&copy; 2026 ViaCentric &middot; Partners in Business</div>
      <div class="disc">Premier is a registered trademark of Premier, Inc. ViaCentric is an affiliate member of Premier. All other trademarks are the property of their respective owners. Savings figures are member-reported and illustrative.</div>
    </div>
  </div></footer>`;

  const h = document.getElementById('site-header');
  const f = document.getElementById('site-footer');
  if(h) h.innerHTML = header;
  if(f) f.innerHTML = footer;

  // Mobile nav
  const mb=document.getElementById('menuBtn'),nl=document.getElementById('navlinks');
  if(mb&&nl){
    mb.addEventListener('click',()=>nl.classList.toggle('open'));
    nl.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nl.classList.remove('open')));
  }

  // Reveal on scroll
  const rio=new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}})},{threshold:.15});
  document.querySelectorAll('.reveal').forEach(el=>rio.observe(el));

  // Count-up
  function animateCount(el){
    const target=parseFloat(el.dataset.count),suffix=el.dataset.suffix||'';
    const dur=1400,start=performance.now();
    function tick(now){
      const p=Math.min((now-start)/dur,1),eased=1-Math.pow(1-p,3);
      el.textContent=Math.round(target*eased).toLocaleString()+suffix;
      if(p<1)requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  const cio=new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting){animateCount(e.target);cio.unobserve(e.target)}})},{threshold:.6});
  document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));

  // Savings calculator (only where present)
  const spend=document.getElementById('spend'),range=document.getElementById('spendRange');
  if(spend&&range){
    const fmt=n=>'$'+Math.round(n).toLocaleString();
    const parse=s=>parseInt((s+'').replace(/[^0-9]/g,''))||0;
    function update(v){
      v=Math.max(0,v);
      const lo=document.getElementById('savLow'),mi=document.getElementById('savMid'),hi=document.getElementById('savHigh');
      if(lo)lo.textContent=fmt(v*0.05);
      if(mi)mi.textContent=fmt(v*0.15);
      if(hi)hi.textContent=fmt(v*0.40);
    }
    spend.addEventListener('input',()=>{const v=parse(spend.value);if(v<=10000000)range.value=v;update(v);});
    spend.addEventListener('blur',()=>{spend.value=parse(spend.value).toLocaleString();});
    range.addEventListener('input',()=>{spend.value=parse(range.value).toLocaleString();update(parse(range.value));});
    update(parse(spend.value)||500000);
  }

  // Demo form submit (no backend — show confirmation)
  document.querySelectorAll('form[data-demo]').forEach(form=>{
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const ok=form.querySelector('.form-ok');
      if(ok){ok.style.display='block';ok.scrollIntoView({behavior:'smooth',block:'center'});}
      form.querySelectorAll('input,select,textarea').forEach(el=>{if(el.type!=='submit')el.value='';});
    });
  });
})();
