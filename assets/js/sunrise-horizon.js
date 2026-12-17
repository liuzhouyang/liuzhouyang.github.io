/* Design Lounge Nº 432 · "Sunrise horizon background"
   Original behaviour preserved: one clock drives bands, sun, glint, slider,
   autoplay and scroll scrubbing. */
(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $=function(id){return document.getElementById(id);};

  var K=[
    [330,'#4f5c76','#b9b3b9','#efb08c','#e2552a','#3e4860'],
    [352,'#7487a3','#dcc0b6','#f6a876','#ec5f27','#56637c'],
    [370,'#9db0c6','#edcdb9','#f9b071','#f26b2a','#6e8098'],
    [410,'#bccddc','#f3dfcb','#fbd496','#f8a04a','#89a0b3'],
    [480,'#d3e0ea','#f0f0ea','#f7e8c8','#fde3a0','#a7bccb']
  ];

  var SKY=[18,15,13,11,10,9,8,8,8];
  var SEA=[14,15,16,17,18,20];

  var hex=function(h){
    return [1,3,5].map(function(i){return parseInt(h.slice(i,i+2),16);});
  };

  var mix=function(a,b,f){
    return a.map(function(v,i){return v+(b[i]-v)*f;});
  };

  var css=function(c){
    return 'rgb('+c.map(function(v){return Math.round(v);}).join(',')+')';
  };

  var sky=$('sunrise-sky');
  var sea=$('sunrise-sea');
  var sun=$('sunrise-sun');
  var glint=$('sunrise-glint');
  var scene=$('sunrise-scene');
  var input=$('sunrise-time');
  var clock=$('sunrise-clock');
  var btn=$('sunrise-play');
  var ico=$('sunrise-ico');

  if(!sky||!sea||!sun||!glint||!scene||!input||!clock||!btn||!ico) return;

  var skyEls=SKY.map(function(h){
    var i=document.createElement('i');
    i.style.setProperty('--h',h);
    sky.insertBefore(i,sun);
    return i;
  });

  var seaEls=SEA.map(function(h){
    var i=document.createElement('i');
    i.style.setProperty('--h',h);
    sea.insertBefore(i,glint);
    return i;
  });

  [1,.82,.66,.52,.4,.3,.22,.16].forEach(function(w){
    var b=document.createElement('b');
    b.style.width=(w*100)+'%';
    glint.appendChild(b);
  });

  var minutes=372;
  var playing=!reduce;
  var raf=0;
  var last=0;
  var lastY=window.scrollY;

  function stops(m){
    var i=0;
    while(i<K.length-2 && m>K[i+1][0]) i++;
    var a=K[i], b=K[i+1];
    var f=Math.max(0,Math.min(1,(m-a[0])/(b[0]-a[0])));
    return [1,2,3,4,5].map(function(j){
      return mix(hex(a[j]),hex(b[j]),f);
    });
  }

  function render(){
    var s=stops(minutes);
    var top=s[0],mid=s[1],low=s[2],sunC=s[3],water=s[4];

    skyEls.forEach(function(el,i){
      var p=Math.sqrt(i/(skyEls.length-1));
      el.style.background=css(
        p<.6 ? mix(top,mid,p/.6) : mix(mid,low,(p-.6)/.4)
      );
    });

    seaEls.forEach(function(el,i){
      var p=i/(seaEls.length-1);
      el.style.background=css(mix(mix(low,mid,.35),water,.25+p*.75));
    });

    var H=sky.clientHeight;
    var alt=(minutes-370)/100;
    sun.style.background=css(sunC);
    sun.style.transform='translate3d(0,'+(H-alt*H*.62).toFixed(1)+'px,0)';

    var g=Math.max(0,Math.min(1,(alt+.25)*1.6));
    glint.style.opacity=g.toFixed(2);
    glint.style.setProperty('--sun',css(mix(sunC,[255,247,230],.25)));

    var t=String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(Math.floor(minutes%60)).padStart(2,'0');
    clock.textContent=t;
    input.value=Math.round(minutes);
    input.setAttribute('aria-valuetext',t);
  }

  function frame(now){
    raf=requestAnimationFrame(frame);
    var dt=now-last;
    if(dt<1000/30-1) return;
    last=now;
    minutes+=Math.min(dt,100)/1000*3.2;
    if(minutes>=480){
      minutes=480;
      playing=false;
      sync();
      stop();
    }
    render();
  }

  function start(){
    if(!raf && playing && !document.hidden){
      last=performance.now();
      raf=requestAnimationFrame(frame);
    }
  }

  function stop(){
    cancelAnimationFrame(raf);
    raf=0;
  }

  function sync(){
    btn.setAttribute('aria-pressed',String(!playing));
    btn.setAttribute('aria-label',playing?'Pause the morning':'Play the morning');
    ico.innerHTML=playing
      ? '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>'
      : '<path d="M7 5l12 7-12 7z"/>';
    scene.classList.toggle('sunrise-paused',!playing);
  }

  btn.addEventListener('click',function(){
    playing=!playing;
    if(playing && minutes>=479) minutes=340;
    sync();
    playing?start():stop();
  });

  input.addEventListener('input',function(){
    minutes=+input.value;
    render();
  });

  window.addEventListener('scroll',function(){
    var d=window.scrollY-lastY;
    lastY=window.scrollY;
    minutes=Math.max(330,Math.min(480,minutes+d/window.innerHeight*90));
    if(!raf) render();
  },{passive:true});

  window.addEventListener('resize',render);
  document.addEventListener('visibilitychange',function(){
    document.hidden?stop():start();
  });

  sync();
  render();
  start();
})();