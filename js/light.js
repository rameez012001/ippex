(function(){
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};

  // mobile nav
  var burger=$('#burger'),nav=$('#nav');
  burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)});
  $$('.nav li.has>a, .nav>li>a').forEach(function(a){
    a.addEventListener('click',function(e){
      if(window.innerWidth>1100)return;
      var li=a.parentNode;
      if(li.querySelector(':scope>ul')){e.preventDefault();li.classList.toggle('sub-open')}
    });
  });

  // hero slideshow
  var imgs=$$('#heroBg img'),dots=$('#dots'),cap=$('#capText'),i=0;
  imgs.forEach(function(_,k){var b=document.createElement('b');if(!k)b.className='on';dots.appendChild(b)});
  setInterval(function(){
    imgs[i].classList.remove('on');dots.children[i].classList.remove('on');
    i=(i+1)%imgs.length;
    imgs[i].classList.add('on');dots.children[i].classList.add('on');cap.textContent=imgs[i].dataset.cap;
  },5000);

  // marquee: duplicate logos for seamless loop
  $$('[data-marquee]').forEach(function(t){t.innerHTML+=t.innerHTML});

  // reveal + counters
  function count(el){
    var to=+el.dataset.to,dur=1800,st=null;
    function step(ts){st=st||ts;var p=Math.min((ts-st)/dur,1),e=1-Math.pow(1-p,3);el.textContent=Math.round(to*e).toLocaleString('en-IN').replace(/,/g,'');if(p<1)requestAnimationFrame(step)}
    requestAnimationFrame(step);
  }
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add('in');$$('.count',e.target).forEach(count);io.unobserve(e.target)}
    })},{threshold:.12});
    $$('.reveal').forEach(function(el){io.observe(el)});
  }else{$$('.reveal').forEach(function(el){el.classList.add('in')})}


  // countdown (target in #countdown[data-target])
  var cdEl=$('#countdown');
  if(cdEl){
    var target=new Date(cdEl.dataset.target).getTime(),pad=function(n){return n<10?'0'+n:''+n};
    var tick=function(){
      var d=Math.max(0,target-Date.now()),s=Math.floor(d/1000);
      $('#cdD').textContent=pad(Math.floor(s/86400));
      $('#cdH').textContent=pad(Math.floor(s%86400/3600));
      $('#cdM').textContent=pad(Math.floor(s%3600/60));
      $('#cdS').textContent=pad(s%60);
      cdEl.classList.toggle('done',d===0);
    };
    tick();setInterval(tick,1000);
  }

  // calendar (dates in #cal[data-start / data-end], YYYY-MM-DD)
  var cal=$('#cal');
  if(cal){
    var p=function(s){var a=s.split('-');return new Date(+a[0],a[1]-1,+a[2])},
        st=p(cal.dataset.start),en=p(cal.dataset.end),
        y=st.getFullYear(),m=st.getMonth(),
        first=(new Date(y,m,1).getDay()+6)%7,days=new Date(y,m+1,0).getDate(),
        g=$('#calGrid'),html='';
    $('#calMonth').textContent=st.toLocaleString('en-GB',{month:'long'});
    $('#calYear').textContent=y;
    ['MON','TUE','WED','THU','FRI','SAT','SUN'].forEach(function(n){html+='<span class="dow">'+n+'</span>'});
    for(var k=0;k<first;k++)html+='<span></span>';
    for(var d=1;d<=days;d++){var dt=new Date(y,m,d),on=dt>=st&&dt<=en;html+='<span><span class="d'+(on?' on':'')+'">'+d+'</span></span>'}
    g.innerHTML=html;
  }

  // back to top
  var tt=$('#totop');
  window.addEventListener('scroll',function(){tt.classList.toggle('show',window.scrollY>600)},{passive:true});
  tt.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});

})();

