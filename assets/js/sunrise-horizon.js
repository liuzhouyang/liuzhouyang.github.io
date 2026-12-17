/* Design Lounge Nº 432 · "Sunrise horizon background"
   Adapted for a full-day local-time control.
   The original band construction, colour mixing and glint treatment are retained. */
(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $=function(id){return document.getElementById(id);};

  var K=[
    [0,   '#10172a','#242a43','#443b52','#d8c784','#19263a'],
    [270, '#27334a','#62627a','#a4777d','#d95832','#35445d'],
    [330, '#4f5c76','#b9b3b9','#efb08c','#e2552a','#3e4860'],
    [352, '#7487a3','#dcc0b6','#f6a876','#ec5f27','#56637c'],
    [370, '#9db0c6','#edcdb9','#f9b071','#f26b2a','#6e8098'],
    [410, '#bccddc','#f3dfcb','#fbd496','#f8a04a','#89a0b3'],
    [480, '#d3e0ea','#f0f0ea','#f7e8c8','#fde3a0','#a7bccb'],
    [720, '#91c5df','#d8e9ef','#f4dfb5','#ffd26e','#6f9fb5'],
    [990, '#8ea9be','#dac5b3','#efbd83','#f5a052','#6f8798'],
    [1080,'#68758f','#b68e91','#ef956d','#ee7437','#536a80'],
    [1140,'#4b536f','#8c6b7b','#db7967','#df5831','#3d536a'],
    [1230,'#273047','#554d66','#8a5967','#cd4930','#293e56'],
    [1320,'#151e32','#2e334c','#51445a','#d3b874','#1d2d43'],
    [1440,'#10172a','#242a43','#443b52','#d8c784','#19263a']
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

  var luminance=function(c){
    var rgb=c.map(function(v){
      v=v/255;
      return v<=0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055,2.4);
    });
    return 0.2126*rgb[0]+0.7152*rgb[1]+0.0722*rgb[2];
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
  var toggle=$('sunrise-toggle');
  var control=document.querySelector('.sunrise-ctl');

  if(!sky||!sea||!sun||!glint||!scene||!input||!clock||!btn||!ico||!toggle||!control) return;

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

  var now=new Date();
  var minutes=now.getHours()*60+now.getMinutes();
  var playing=false;
  var raf=0;
  var last=0;

  function stops(m){
    if(m<0) m=0;
    if(m>1439) m=1439;
    var i=0;
    while(i<K.length-2 && m>K[i+1][0]) i++;
    var a=K[i], b=K[i+1];
    var f=Math.max(0,Math.min(1,(m-a[0])/(b[0]-a[0])));
    return [1,2,3,4,5].map(function(j){
      return mix(hex(a[j]),hex(b[j]),f);
    });
  }

  function sunAltitude(m){
    var sunrise=370;
    var sunset=1110;
    if(m<=sunrise || m>=sunset) return -0.18;
    return Math.sin((m-sunrise)/(sunset-sunrise)*Math.PI);
  }

  function render(){
    var s=stops(minutes);
    var top=s[0],mid=s[1],low=s[2],sunC=s[3],water=s[4];

    /* A single time value now controls both the scene and page contrast.
       Using the darkest relevant sky tone avoids black text over night bands. */
    var sceneLum=Math.min(luminance(top),luminance(mid),luminance(low));
    document.body.classList.toggle('sunrise-night',sceneLum<0.24);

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
    var alt=sunAltitude(minutes);
    sun.style.background=css(sunC);
    sun.style.transform='translate3d(0,'+(H-alt*H*.72).toFixed(1)+'px,0)';

    var g=Math.max(0,Math.min(1,(alt+.08)*1.35));
    glint.style.opacity=g.toFixed(2);
    glint.style.setProperty('--sun',css(mix(sunC,[255,247,230],.25)));

    var whole=Math.round(minutes)%1440;
    var t=String(Math.floor(whole/60)).padStart(2,'0')+':'+String(whole%60).padStart(2,'0');
    clock.textContent=t;
    input.value=whole;
    input.setAttribute('aria-valuetext',t);
  }

  function frame(nowTs){
    raf=requestAnimationFrame(frame);
    var dt=nowTs-last;
    if(dt<1000/30-1) return;
    last=nowTs;
    minutes=(minutes+Math.min(dt,100)/1000*3.2)%1440;
    render();
  }

  function start(){
    if(!raf && playing && !document.hidden && !reduce){
      last=performance.now();
      raf=requestAnimationFrame(frame);
    }
  }

  function stop(){
    if(raf) cancelAnimationFrame(raf);
    raf=0;
  }

  function sync(){
    btn.setAttribute('aria-pressed',String(!playing));
    if(control && control.classList.contains('sunrise-collapsed')){
      btn.setAttribute('aria-label','Expand time control');
    }else{
      btn.setAttribute('aria-label',playing?'Pause time animation':'Play time animation');
    }
    ico.innerHTML=playing
      ? '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>'
      : '<path d="M7 5l12 7-12 7z"/>';
    scene.classList.toggle('sunrise-paused',!playing);
  }

  function setCollapsed(collapsed){
    control.classList.toggle('sunrise-collapsed',collapsed);
    toggle.setAttribute('aria-expanded',String(!collapsed));
    toggle.setAttribute('aria-label',collapsed?'Expand time control':'Collapse time control');
    btn.setAttribute('aria-label',collapsed?'Expand time control':(playing?'Pause time animation':'Play time animation'));
  }

  toggle.addEventListener('click',function(){
    setCollapsed(true);
  });

  btn.addEventListener('click',function(){
    if(control.classList.contains('sunrise-collapsed')){
      setCollapsed(false);
      return;
    }
    playing=!playing;
    sync();
    playing?start():stop();
  });

  input.addEventListener('input',function(){
    minutes=+input.value;
    if(playing){
      playing=false;
      stop();
      sync();
    }
    render();
  });

  window.addEventListener('resize',render);
  document.addEventListener('visibilitychange',function(){
    if(document.hidden){
      stop();
    }else if(playing){
      start();
    }
  });

  setCollapsed(false);
  sync();
  render();
})();