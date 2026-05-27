// Main interactions: loader, HLS video, GSAP animations, ScrollTrigger, Lenis
(function(){
  // rely on global gsap, ScrollTrigger, Hls, and Lenis included via CDN
  if(window.gsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger)
  // Loader animation using rAF
  const loader = document.getElementById('loader')
  const counterEl = document.getElementById('loader-counter')
  const bar = document.getElementById('loader-bar')
  const rotator = document.getElementById('rotator')
  const words = ['Design','Create','Inspire']
  let start = null
  const duration = 2700
  function step(ts){
    if(!start) start = ts
    const elapsed = ts - start
    const progress = Math.min(elapsed / duration, 1)
    const value = Math.floor(progress * 100)
    counterEl.textContent = String(value).padStart(3,'0')
    bar.style.width = (progress*100)+'%'
    if(elapsed < duration) requestAnimationFrame(step)
    else finishLoader()
  }
  // rotating words
  let wI=0
  function rotateWord(){
    rotator.animate([{transform:'translateY(100%)', opacity:0},{transform:'translateY(0%)',opacity:1}],{duration:500,easing:'ease-out'})
    rotator.textContent = words[wI]
    wI = (wI+1)%words.length
  }
  setInterval(rotateWord, 700)
  rotateWord()
  requestAnimationFrame(step)

  function finishLoader(){
    const tl = gsap.timeline()
    tl.to('#loader',{autoAlpha:0, duration:0.8, ease:'power3.inOut', onComplete: ()=> loader.remove()})
    initHeroAnimations()
  }

  // HLS setup for hero and footer
  function attachHls(selector, src){
    const v = document.querySelector(selector)
    if(Hls.isSupported()){
      const hls = new Hls()
      hls.loadSource(src)
      hls.attachMedia(v)
      hls.on(Hls.Events.MANIFEST_PARSED, ()=> v.play().catch(()=>{}))
    } else {
      v.src = src
      v.addEventListener('loadedmetadata', ()=> v.play().catch(()=>{}))
    }
  }
  attachHls('#hero-video','https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8')
  attachHls('#footer-video','https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8')

  // GSAP hero reveals and role rotation
  const roles = ['Creative','Fullstack','Founder','Scholar']
  let rIdx = 0
  function rotateRole(){
    const el = document.getElementById('role')
    gsap.to(el,{opacity:0,y:8,duration:0.35,onComplete:()=>{
      el.textContent = roles[rIdx]
      gsap.to(el,{opacity:1,y:0,duration:0.35})
      rIdx = (rIdx+1)%roles.length
    }})
  }
  setInterval(rotateRole,2000)

  function initHeroAnimations(){
    const tl = gsap.timeline({defaults:{ease:'power3.out'}})
    tl.from('.display-heading',{y:40,opacity:0,duration:1})
    tl.from('.role-line',{y:20,opacity:0,duration:0.6},'-=0.6')
    tl.from('.btn-primary',{scale:0.96,opacity:0,duration:0.6,stagger:0.08},'-=0.4')
  }

  // Smooth scroll with Lenis
  const lenis = new Lenis({duration:1.2, smooth: true})
  function raf(time){ lenis.raf(time); requestAnimationFrame(raf) }
  requestAnimationFrame(raf)

  // ScrollTrigger for works and stats
  document.querySelectorAll('.card').forEach(c=>{
    gsap.from(c,{opacity:0,y:30,duration:0.8,scrollTrigger:{trigger:c, start:'top 85%'}})
  })

  document.querySelectorAll('.stat [data-target]').forEach(el=>{
    const target = +el.dataset.target
    ScrollTrigger.create({trigger:el, start:'top 80%', onEnter:()=>{
      gsap.to(el,{innerText:target,duration:1.4,roundProps:'innerText',ease:'power1.out'})
    }})
  })

  // Parallax exploration
  const cards = document.querySelectorAll('#parallax-gallery .explore-card')
  gsap.to(cards,{yPercent: -20, rotation: 2, stagger:0.2, ease:'none', scrollTrigger:{trigger:'#explorations', start:'top top', end:'bottom top', scrub:0.8}})

  // Active nav highlighting
  const sections = document.querySelectorAll('header, section, footer')
  const navLinks = document.querySelectorAll('.nav-link')
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        navLinks.forEach(a=> a.classList.remove('text-text-primary','bg-[hsl(var(--surface))]'))
        const id = e.target.id
        const link = document.querySelector(`a[href="#${id}"]`)
        if(link) link.classList.add('text-text-primary')
      }
    })
  },{threshold:0.4})
  sections.forEach(s=>obs.observe(s))

  // Scroll-triggered reveal for journal
  gsap.utils.toArray('#journal article').forEach((el,i)=>{
    gsap.from(el,{y:20,opacity:0,duration:0.6,scrollTrigger:{trigger:el,start:'top 90%'}})
  })

  // Basic lightbox for explore cards
  cards.forEach(c=>{
    c.addEventListener('click',()=>{
      const overlay = document.createElement('div')
      overlay.style.position='fixed';overlay.style.inset=0;overlay.style.background='rgba(0,0,0,0.9)';overlay.style.display='flex';overlay.style.alignItems='center';overlay.style.justifyContent='center';overlay.style.zIndex=9999
      const img = document.createElement('div')
      img.style.backgroundImage = c.style.backgroundImage; img.style.backgroundSize='cover'; img.style.backgroundPosition='center'; img.style.width='80%'; img.style.height='70%'; img.style.borderRadius='12px'
      overlay.appendChild(img)
      overlay.addEventListener('click',()=> overlay.remove())
      document.body.appendChild(overlay)
    })
  })

})()
