'use strict';
// All demo state stays in this page and is discarded on reload.
const $ = (selector, parent=document) => parent.querySelector(selector);
const $$ = (selector, parent=document) => [...parent.querySelectorAll(selector)];
const home = !!$('#scan');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const menuButton = $('.nav__toggle');
const themeButton = $('.appearance');
const modes = $('#mode-list');
const header = $('.nav');
const menu = $('#links');

function pressed(button, on){button.setAttribute('aria-pressed',String(on))}
function openMenu(on){
  root.classList.toggle('menu-open',on);
  menuButton.setAttribute('aria-expanded',String(on));
  if(on) openThemes(false);
  for(const el of $$('main,footer')) el.inert=on;
}
function openThemes(on){
  modes.hidden=!on;
  themeButton.setAttribute('aria-expanded',String(on));
  if(on){
    openMenu(false);
    $('[aria-pressed=true]',modes).focus();
  }
}
menuButton.onclick=()=>{
  const open=!root.classList.contains('menu-open');
  openMenu(open);
  if(open) $('a',menu).focus();
};
themeButton.onclick=()=>openThemes(modes.hidden);
header.addEventListener('click',event=>{
  if(event.target.closest('a')) openMenu(false);
});
addEventListener('click',e=>{if(!e.target.closest('.utilities')) openThemes(false)});
addEventListener('focusin',e=>{if(!e.target.closest('.utilities')) openThemes(false)});
addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(!modes.hidden){openThemes(false);themeButton.focus()}
  if(root.classList.contains('menu-open')){openMenu(false);menuButton.focus()}
});
matchMedia('(max-width:930px)').addEventListener('change',()=>openMenu(false));
for(const item of $$('[data-mode]')) item.onclick=()=>{
  if(!reducedMotion.matches){
    root.classList.add('theme-fade');
    setTimeout(()=>root.classList.remove('theme-fade'),360);
  }
  setPageTheme(item.dataset.mode);
  for(const button of $$('[data-mode]')) pressed(button,button===item);
  openThemes(false);
  themeButton.focus();
};
systemDark.addEventListener('change',()=>{
  if(root.dataset.scheme==='system')setPageTheme('system');
  if(home)updateSkin();
});
function updateHeader(){header.classList.toggle('scrolled',scrollY>8)}
addEventListener('scroll',updateHeader,{passive:true});
updateHeader();
if(home){
  if(!reducedMotion.matches && !location.hash){
    try{
      if(!sessionStorage.getItem('pm-intro')){
        sessionStorage.setItem('pm-intro','1');
        root.classList.add('intro-play');
        setTimeout(()=>root.classList.remove('intro-play'),950);
      }
    }catch{} // Storage may be unavailable when opened as a local file.
  }
  const dock=$('.buy-dock'), pricing=$('#pricing');
  function positionDock(){
    const show=pricing.getBoundingClientRect().bottom<=header.offsetHeight+1 &&
      $('footer').getBoundingClientRect().top>innerHeight && innerHeight>420;
    if(dock.inert===!show)return;
    dock.inert=!show;
    dock.classList.toggle('visible',show);
  }
  // Also catch jumps from the top straight to a section below pricing.
  addEventListener('scroll',positionDock,{passive:true});
  new ResizeObserver(positionDock).observe($('main'));
  addEventListener('resize',positionDock);
  positionDock();
  dock.querySelector('a').onclick=()=>{
    $('#price-title').tabIndex=-1;
    $('#price-title').focus({preventScroll:true});
  };
  // Scroll position drives both the shape and the placement of the silver ribbons.
  // Keep the original paths for the first frame and for reduced motion.
  const waves=$('.stage .waves');
  const ribbons=$$('svg',waves).map(svg=>({
    svg,lines:$$('path',svg).map(path=>({path,original:path.getAttribute('d')}))
  }));
  let current=scrollY,frame=0,lastTime=0,origin,height,width,edge;
  function paintWaves(y){
    const travel=Math.min(1,y/Math.max(430,origin+180));
    const mix=travel*travel*(3-2*travel);
    const phase=y/166;
    const span=width/2+(Math.max(160,edge*2.12)-width/2)*mix;
    const fade=width*.245+(edge-width*.245)*mix;
    waves.style.setProperty('--fade',fade+'px');
    const waveHeight=(width<=760?180:Math.min(width*.28,580))*(1-mix*(width<761 ? .42 : .12));
    const top=origin+(height*.51-origin)*mix;
    const rise= Math.min(height*.12,105)*Math.sin(phase*.83);
    waves.style.transform='translateY('+(top+rise)+'px)';
    waves.style.opacity=.36-.135*mix;
    const glint=Math.pow(Math.max(0,Math.sin(phase*.91)),5);
    waves.style.setProperty('--glint',String(glint));
    ribbons.forEach(({svg,lines},side)=>{
      const angle=phase+side*.85*mix;
      const turn=Math.sin(angle);
      const bend=Math.sin(angle*1.45);
      svg.style.width=span+'px';
      svg.style.height=waveHeight+'px';
      lines.forEach(({path,original},i)=>{
        if(!y){path.setAttribute('d',original);return}
        const t=i/(lines.length-1), fan=2*t-1;
        // The edges, twist and crest travel out of phase, like a strip of silk.
        const start=12+i*9+turn*11+(1-Math.cos(angle))*(14-fan*38);
        const x1=135+100*t+bend*64;
        const y1=15+i*2+turn*60+turn*turn*90+fan*bend*6;
        const x2=150-44*t+turn*68;
        const y2=366-i*8.4-bend*60-bend*bend*46+fan*turn*32;
        path.setAttribute('d',`M-4 ${start}C${x1} ${y1} ${x2} ${y2} 724 ${220+i*2}`);
      });
    });
  }
  function glide(now){
    frame=0;
    const target=Math.max(0,scrollY);
    const dt=Math.min(48,now-lastTime || 16);
    lastTime=now;
    current+=(target-current)*(1-Math.exp(-dt/74));
    if(Math.abs(target-current)<.25)current=target;
    else frame=requestAnimationFrame(glide);
    paintWaves(current);
  }
  function sizeWaves(){
    cancelAnimationFrame(frame);
    frame=0;
    waves.classList.remove('flowing');
    waves.removeAttribute('style');
    for(const {svg,lines} of ribbons){
      svg.removeAttribute('style');
      for(const {path,original} of lines)path.setAttribute('d',original);
    }
    if(reducedMotion.matches)return;
    origin=waves.getBoundingClientRect().top+scrollY;
    width=document.documentElement.clientWidth;
    height=innerHeight;
    edge=Math.max((width-1060)/2,width<761?width*.055:width*.07);
    waves.classList.add('flowing');
    current=Math.max(0,scrollY);
    paintWaves(current);
  }
  addEventListener('scroll',()=>{
    if(!frame&&!reducedMotion.matches)frame=requestAnimationFrame(glide);
  },{passive:true});
  addEventListener('resize',sizeWaves);
  reducedMotion.addEventListener('change',sizeWaves);
  sizeWaves();
  document.fonts.ready.then(sizeWaves);

  // Track a narrow reading line. Two adjacent sections can touch it at once,
  // but only one link should be announced as the current location.
  const linksBySection=new Map($$('a',menu).map(a=>[$(a.hash),a]));
  const indicator=document.createElement('span');
  indicator.className='nav-track';
  indicator.setAttribute('aria-hidden','true');
  menu.append(indicator);
  function alignTrack(){
    const selected=$('a[aria-current]',menu);
    indicator.style.opacity=selected?'1':'0';
    if(!selected)return;
    indicator.style.width=selected.offsetWidth+'px';
    indicator.style.transform='translateX('+selected.offsetLeft+'px)';
  }
  new ResizeObserver(alignTrack).observe(menu);
  new MutationObserver(alignTrack).observe(menu,{subtree:true,attributes:true,attributeFilter:['aria-current']});
  let observer;
  function trackLocation(){
    observer?.disconnect();
    const visible=new Set();
    const line=Math.min(160,Math.floor(innerHeight*.35));
    observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.isIntersecting)visible.add(entry.target);
        else visible.delete(entry.target);
      }
      const current=linksBySection.get(visible.values().next().value);
      if(atEnd)return;
      for(const a of linksBySection.values()){
        if(a===current)a.setAttribute('aria-current','location');
        else a.removeAttribute('aria-current');
      }
    },{root:document,rootMargin:'-'+line+'px 0px -'+(innerHeight-line-1)+'px 0px'});
    linksBySection.forEach((_,section)=>observer.observe(section));
  }
  let atEnd=false;
  const endObserver=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting===atEnd)return;
    atEnd=entry.isIntersecting;
    if(!atEnd){trackLocation();return}
    for(const a of linksBySection.values()){
      if(a.hash==='#faq')a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
  });
  endObserver.observe($('.directory'));
  trackLocation();
  addEventListener('resize',trackLocation);

  const film=$('#film'), video=$('video',film);
  const end=$('.film-end',film);
  video.onended=()=>{
    end.hidden=false;
    end.scrollIntoView({block:'nearest',behavior:'instant'});
  };
  video.onplay=()=>{end.hidden=true};
  $('[data-replay]').onclick=()=>{video.currentTime=0;video.play().catch(()=>{});video.focus()};
  $('a',end).onclick=()=>film.close();
  const show=$('.showcase'), clips=$$('.clip'), chapters=$$('[data-chapter]');
  const playToggle=$('.toggle-reel'), caption=$('.reel-caption');
  let slide=0, visible=false, playing=!reducedMotion.matches && !navigator.connection?.saveData;
  let meterFrame, swipeStart;
  function progress(){
    const clip=clips[slide];
    const percent=clip.duration ? clip.currentTime/clip.duration : 0;
    chapters[slide].style.setProperty('--played',percent);
    if(!clip.paused && !clip.ended)meterFrame=requestAnimationFrame(progress);
  }
  function canPlay(){
    return visible && playing && !document.hidden && !film.open && !root.classList.contains('menu-open');
  }
  function syncReel(){
    const clip=clips[slide];
    playToggle.classList.toggle('stopped',!playing);
    playToggle.setAttribute('aria-label',playing?'Pause previews':'Play preview');
    cancelAnimationFrame(meterFrame);
    if(!canPlay()){clip.pause();return}
    clip.muted=true;
    clip.play().catch(error=>{
      if(clip!==clips[slide] || error.name==='AbortError')return;
      playing=false;
      syncReel();
    });
    progress();
  }
  function selectClip(n,manual=true){
    const old=clips[slide];
    old.pause();
    chapters[slide].style.removeProperty('--played');
    slide=(n+clips.length)%clips.length;
    const next=clips[slide];
    if(next.currentTime)next.currentTime=0;
    clips.forEach((clip,i)=>{
      clip.classList.toggle('current',i===slide);
      clip.setAttribute('aria-hidden',String(i!==slide));
      pressed(chapters[i],i===slide);
    });
    caption.textContent=chapters[slide].dataset.caption;
    if(manual)$('[data-announce]',show).textContent=chapters[slide].textContent+'. '+caption.textContent;
    if(!reducedMotion.matches){
      show.parentElement.style.setProperty('--chapter-shift',[0,-26,19,-14,29][slide]+'px');
      caption.animate([{opacity:.25,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:320});
    }
    syncReel();
  }
  clips.forEach((clip,i)=>{
    clip.onended=()=>{
      if(i!==slide || !playing)return;
      if(reducedMotion.matches){playing=false;syncReel();return}
      selectClip(i+1,false);
    };
    chapters[i].onclick=()=>selectClip(i);
  });
  $('.previous',show).onclick=()=>selectClip(slide-1);
  $('.following',show).onclick=()=>selectClip(slide+1);
  $('.restart-reel').onclick=()=>{playing=true;selectClip(slide)};
  playToggle.onclick=()=>{playing=!playing;syncReel()};
  show.onkeydown=e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();
    selectClip(slide+(e.key==='ArrowRight'?1:-1));
    if(e.target.matches('[data-chapter]'))chapters[slide].focus({preventScroll:true});
  };
  const surface=$('.reel');
  surface.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    if(e.isTrusted)surface.setPointerCapture(e.pointerId);
    swipeStart={x:e.clientX,y:e.clientY};
  };
  surface.onpointercancel=()=>{swipeStart=null};
  surface.onpointerup=e=>{
    if(!swipeStart||!e.isPrimary)return;
    const dx=e.clientX-swipeStart.x,dy=e.clientY-swipeStart.y;
    swipeStart=null;
    if(Math.abs(dx)>42 && Math.abs(dx)>Math.abs(dy)*1.4)selectClip(slide+(dx<0?1:-1));
  };
  new IntersectionObserver(([entry])=>{
    visible=entry.intersectionRatio>=.22;
    syncReel();
  },{threshold:[0,.22]}).observe(surface);
  document.addEventListener('visibilitychange',syncReel);
  film.addEventListener('close',syncReel);
  new MutationObserver(syncReel).observe(menuButton,{attributes:true,attributeFilter:['aria-expanded']});
  reducedMotion.addEventListener('change',()=>{playing=false;syncReel()});
  syncReel();
  for(const play of $$('[data-play]'))play.onclick=e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!film.showModal)return;
    e.preventDefault();
    end.hidden=true;
    film.scrollTop=0;
    film.showModal();
    syncReel();
    video.currentTime=0;
    video.play().catch(()=>{}); // Native controls remain available when autoplay is restricted.
  };
  $('[data-stop]').onclick=()=>film.close();
  film.addEventListener('close',()=>{video.pause();$('details',film).open=false});
  film.onclick=e=>{
    if(e.target!==film)return;
    const r=film.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)film.close();
  };

  const panels=$$('.sample'), choices=$$('[data-panel]');
  let resizePanel;
  function choose(id){
    resizePanel?.cancel();
    for(const panel of panels)panel.hidden=panel.id!==id;
    for(const button of choices)pressed(button,button.dataset.panel===id);
  }
  for(const button of choices)button.onclick=()=>{
    const previous=panels.find(panel=>!panel.hidden);
    if(previous.id===button.dataset.panel)return;
    const from=previous.getBoundingClientRect().height;
    choose(button.dataset.panel);
    const next=$('#'+button.dataset.panel);
    if(!reducedMotion.matches && from){
      const to=next.getBoundingClientRect().height;
      if(Math.abs(to-from)>1)resizePanel=next.animate(
        [{height:from+'px',overflow:'clip'},{height:to+'px',overflow:'clip'}],
        {duration:310,easing:'cubic-bezier(.22,.75,.26,1)'});
    }
    if(panels.some(p=>'#'+p.id===location.hash))history.replaceState(null,'','#explore');
  };
  function deepLink(){
    const panel=panels.find(p=>'#'+p.id===location.hash);
    if(panel){
      choose(panel.id);
      $('#explore').scrollIntoView();
    }
  }
  choose('how');
  deepLink();
  addEventListener('hashchange',deepLink);
  for(const a of $$('#dashboard a[href^="#"]')){
    const panel=panels.find(p=>'#'+p.id===a.hash);
    if(panel)a.addEventListener('click',e=>{
      e.preventDefault();
      choose(panel.id);
      choices.find(b=>b.dataset.panel===panel.id).focus({preventScroll:true});
      $('#explore').scrollIntoView();
    });
  }
  // Plan cards link straight to the Polar checkout.
  for(const card of $$('.plan')){
    const summary=$('dialog',card),button=$('.choose',card);
    if(summary)button.onclick=()=>{
      summary.showModal();
      if(reducedMotion.matches)return;
      const a=card.getBoundingClientRect(),b=summary.getBoundingClientRect();
      const dx=(a.left+a.width/2)-(b.left+b.width/2);
      const dy=(a.top+a.height/2)-(b.top+b.height/2);
      summary.animate([{transform:`translate(${dx*.35}px,${dy*.35}px) scale(.88)`,opacity:0},{transform:'none',opacity:1}],
        {duration:340,easing:'cubic-bezier(.2,.8,.18,1)'});
    };
    if(summary)summary.onclose=()=>button.focus({preventScroll:true});
    const face=$('.face',card);
    card.addEventListener('pointermove',event=>{
      if(reducedMotion.matches||event.pointerType!=='mouse'||summary?.open)return;
      const box=card.getBoundingClientRect();
      const x=(event.clientX-box.left)/box.width;
      face.style.setProperty('--shine',(x-.5)*110+'%');
    });
    card.addEventListener('pointerleave',()=>face.style.removeProperty('--shine'));
  }

  // Animate only once on arrival. Content is visible without script or motion.
  const arrivals=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      const target=entry.target;
      arrivals.unobserve(target);
      if(reducedMotion.matches)continue;
      const timing={duration:540,easing:'cubic-bezier(.22,.8,.22,1)',fill:'backwards'};
      const rise=(node,delay=0,distance=14)=>{
        node.animate([{opacity:0,transform:'translateY('+distance+'px)'},{opacity:1,transform:'none'}],
          {...timing,delay});
      };
      if(target.matches('.plan')){
        const delay=matchMedia('(min-width:781px)').matches?$$('.plan').indexOf(target)*75:0;
        rise(target,delay,20);
        $('.saving',target)?.animate([{opacity:0,transform:'translateX(-5px)'},{opacity:1,transform:'none'}],
          {...timing,delay:delay+190,duration:340});
        $('.engraving',target).animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],
          {...timing,delay:delay+50,duration:630});
        continue;
      }
      if(target.matches('.questions')){
        rise(target.firstElementChild);
        for(const [i,row] of $$('.answers details',target).entries())rise(row,55+i*40,9);
        continue;
      }
      if(target.matches('.safety,.explore-heading,.perks')){
        [...target.children].forEach((part,i)=>rise(part,65*i));
      }else rise(target);
      if(target.matches('.safety')){
        for(const [i,line] of $$('.shield .line-art > *').entries())
          line.animate([{opacity:0},{opacity:1}],{...timing,delay:i*28,duration:460});
        $('.shield>.ic').animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{...timing,delay:450});
      }
    }
  },{rootMargin:'0px 0px -12px 0px'});
  $$('#price-title,.plans>p,.plan,.perks,.safety,.explore-heading,.switcher,.questions').forEach(node=>arrivals.observe(node));
  reducedMotion.addEventListener('change',()=>{
    if(reducedMotion.matches)document.getAnimations().forEach(a=>a.cancel());
  });

  const scan=$('#scan'), status=$('#scan-status'), meter=$('.meter');
  scan.onclick=async()=>{
    if(scan.getAttribute('aria-busy')==='true')return;
    scan.setAttribute('aria-busy','true');
    status.textContent='Running sample scan…';
    $('.just').hidden=true;
    if(!reducedMotion.matches){
      $('strong',meter).animate([{opacity:.25},{opacity:1}],{duration:900});
      const animation=$('.progress').animate(
        [{strokeDasharray:'0 100'},{strokeDasharray:'82 100'}],
        {duration:1200,easing:'cubic-bezier(.22,1,.36,1)'});
      await animation.finished.catch(()=>{});
    }
    status.textContent='15 suggestions to review';
    $('.just').hidden=false;
    scan.removeAttribute('aria-busy');
  };

  // One selection, shared between the desktop sidebar and settings explorer.
  function selectGroup(name){
    if(!document.getElementById('group-'+name))return;
    for(const button of $$('[data-group]')){
      const active=button.dataset.group===name;
      pressed(button,active);
      $('#group-'+button.dataset.group).hidden=!active;
    }
  }
  for(const button of $$('[data-group]'))button.onclick=()=>selectGroup(button.dataset.group);
  for(const link of $$('[data-pick]'))link.onclick=()=>selectGroup(link.dataset.pick);
  const demoButtons=$$('.apply'), note=$('#feedback'), warning=$('#warning');
  const undo=$('#undo'), reset=$('#reset');
  function label(button){return $('strong',button.parentElement).textContent}
  function isOn(button){return button.classList.contains('applied')}
  function toggle(button,on){
    const cleanup=button.dataset.index==='2';
    button.classList.toggle('applied',on);
    button.textContent=on?(cleanup?'Done':'Undo'):'Apply';
    button.setAttribute('aria-label',button.textContent+' '+label(button)+' in demo');
    button.disabled=cleanup && on;
    undo.disabled=!demoButtons.slice(0,2).some(isOn);
    reset.hidden=!demoButtons.some(isOn);
  }
  let pending;
  for(const button of demoButtons)button.onclick=()=>{
    if(isOn(button)){
      toggle(button,false);
      note.textContent='Setting restored in the demo.';
    }else if(button.dataset.index==='0'){
      toggle(button,true);
      note.textContent='Applied in the demo. Try Undo to switch it back.';
    }else{
      pending=button;
      const cleanup=button.dataset.index==='2';
      $('#warning-title').textContent=cleanup?'Empty the sample Recycle Bin?':'Keep the Windows timer running?';
      $('#warning-body').textContent=cleanup?
        'In PotatoMax, this permanently deletes everything in the Recycle Bin on every drive. Undo all can’t restore these files. This demo won’t delete anything.':
        'This advanced setting may smooth out games but drains the battery faster. This demo won’t change your Windows settings.';
      warning.returnValue='cancel';
      warning.showModal();
    }
  };
  warning.addEventListener('close',()=>{
    if(warning.returnValue!=='apply')return;
    toggle(pending,true);
    if(pending.disabled){
      note.textContent='Cleanup simulated. No files were deleted.';
      reset.focus();
    }else note.textContent='Advanced setting applied in the demo.';
  });
  undo.onclick=()=>{
    demoButtons.slice(0,2).forEach(b=>toggle(b,false));
    note.textContent=isOn(demoButtons[2])?'Settings restored. Cleanups stay permanent.':'Both sample settings are back to their original values.';
    demoButtons[0].focus();
  };
  reset.onclick=()=>{
    demoButtons.forEach(b=>toggle(b,false));
    note.textContent='Demo reset. Nothing changed on your PC.';
    demoButtons[0].focus();
  };
  for(const button of $$('[data-swatch]'))button.onclick=()=>{
    for(const item of $$('[data-swatch]'))pressed(item,item===button);
    updateSkin();
  };
  for(const button of $$('[data-density]'))button.onclick=()=>{
    for(const item of $$('[data-density]'))pressed(item,item===button);
    $('.theme-demo').dataset.space=button.dataset.density;
  };
  setupViewer();
}
function updateSkin(){
  const choice=$('[data-swatch][aria-pressed=true]').dataset.swatch;
  $('.theme-demo').dataset.skin=choice==='4'?(systemDark.matches?'0':'3'):choice;
}

function setupViewer(){
  const dialog=$('#viewer'),image=$('img',dialog), zoom=$('[data-zoom]');
  const pane=$('.image-scroll',dialog);
  const sources=JSON.parse($('#images').textContent);
  const pages=['Dashboard','Suggestions','Performance','Privacy','Tidy up','Gaming','Network','Cleanup','Settings','Help'];
  let index=0, mode='dark';
  function magnify(on){
    pane.classList.toggle('zoom',on);
    pane.tabIndex=on?0:-1;
    pane.setAttribute('aria-label',on?'Zoomed screenshot. Use the arrow keys to scroll.':'App screenshot');
    zoom.textContent=on?'Zoom out':'Zoom in';
    pressed(zoom,on);
    pane.scrollTo(0,0);
    if(on)pane.focus({preventScroll:true});
  }
  function render(){
    const page=pages[index];
    magnify(false);
    $('#image-title').textContent=page+' · Sample build';
    $('#image-title').setAttribute('aria-live','polite');
    $('[data-invert]').textContent=mode==='dark'?'View light':'View dark';
    image.alt='PotatoMax '+page+' screen in '+mode+' mode, from the sample build';
    image.src='./assets/app/'+sources.find(file=>file.endsWith('-'+page.toLowerCase().replace(' ','-')+'-'+mode+'.webp'))+'?v=220';
  }
  function move(by){index=(index+by+pages.length)%pages.length;render()}
  for(const button of $$('[data-view]'))button.onclick=()=>{
    index=pages.indexOf(button.dataset.view);
    mode=root.dataset.theme;
    render();
    dialog.showModal();
  };
  $('[data-next]').onclick=()=>move(1);
  $('[data-back]').onclick=()=>move(-1);
  $('[data-close]').onclick=()=>dialog.close();
  $('[data-invert]').onclick=()=>{mode=mode==='dark'?'light':'dark';render()};
  zoom.onclick=()=>magnify(zoom.getAttribute('aria-pressed')!=='true');
  dialog.onclick=e=>{
    if(e.target!==dialog)return;
    const box=dialog.getBoundingClientRect();
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close();
  };
  dialog.onkeydown=e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||zoom.getAttribute('aria-pressed')==='true')return;
    if(e.key==='ArrowRight')move(1);
    if(e.key==='ArrowLeft')move(-1);
  };
}


// Point the download link at the newest installer. If GitHub doesn't answer, it stays on the releases page.
for(const link of $$('[data-download]')){
  fetch('https://api.github.com/repos/potatofvtech/potatomax-releases/releases/latest',{headers:{Accept:'application/vnd.github+json'}})
    .then(r=>r.ok?r.json():null)
    .then(release=>{
      const exe=release&&release.assets.find(a=>/\.exe$/i.test(a.name));
      if(exe)link.href=exe.browser_download_url;
    })
    .catch(()=>{});
}
