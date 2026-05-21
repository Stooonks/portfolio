<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>BENEDDIF Fahim — BTS SIO SISR</title>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#020509;
  --bg2:#070d14;
  --bg3:#0c1620;
  --border:rgba(255,255,255,0.06);
  --border2:rgba(255,255,255,0.12);
  --cyan:#00d4ff;
  --cyan2:#0099cc;
  --cyan-dim:rgba(0,212,255,0.08);
  --cyan-glow:rgba(0,212,255,0.15);
  --green:#00ff88;
  --green-dim:rgba(0,255,136,0.08);
  --purple:#8b5cf6;
  --purple-dim:rgba(139,92,246,0.1);
  --orange:#f97316;
  --text:#f0f6ff;
  --muted:#6b8099;
  --faint:#2a3a4a;
}

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}

body{
  background:var(--bg);
  color:var(--text);
  font-family:'Space Grotesk',sans-serif;
  overflow-x:hidden;
  cursor:none;
}

/* CURSOR */
.cursor{
  position:fixed;
  width:10px;height:10px;
  border-radius:50%;
  background:var(--cyan);
  pointer-events:none;
  z-index:10000;
  transform:translate(-50%,-50%);
  transition:transform 0.1s,width 0.2s,height 0.2s,opacity 0.2s;
  mix-blend-mode:screen;
}
.cursor-ring{
  position:fixed;
  width:36px;height:36px;
  border-radius:50%;
  border:1px solid rgba(0,212,255,0.4);
  pointer-events:none;
  z-index:9999;
  transform:translate(-50%,-50%);
  transition:transform 0.12s ease,width 0.25s,height 0.25s,border-color 0.2s;
}
body:hover .cursor{opacity:1}

/* NAV */
nav{
  position:fixed;top:0;left:0;right:0;
  z-index:1000;
  display:flex;align-items:center;justify-content:space-between;
  padding:0 3rem;height:64px;
  background:rgba(2,5,9,0.7);
  backdrop-filter:blur(20px);
  border-bottom:1px solid var(--border);
  transition:background 0.3s;
}
.nav-logo{
  font-size:1rem;font-weight:700;
  color:var(--cyan);letter-spacing:0.05em;
  text-decoration:none;
  display:flex;align-items:center;gap:0.5rem;
}
.nav-logo .dot{
  width:8px;height:8px;border-radius:50%;
  background:var(--cyan);
  box-shadow:0 0 10px var(--cyan);
  animation:pulse 2s ease-in-out infinite;
}
@keyframes pulse{0%,100%{box-shadow:0 0 10px var(--cyan)}50%{box-shadow:0 0 20px var(--cyan),0 0 40px rgba(0,212,255,0.3)}}

.nav-links{list-style:none;display:flex;gap:0.3rem}
.nav-links a{
  font-size:0.78rem;color:var(--muted);
  text-decoration:none;padding:0.4rem 0.9rem;
  border-radius:6px;letter-spacing:0.04em;
  transition:all 0.2s;font-weight:500;
}
.nav-links a:hover{color:var(--cyan);background:var(--cyan-dim)}

/* HERO */
#hero{
  position:relative;
  min-height:100vh;
  display:flex;align-items:center;
  overflow:hidden;
}

#canvas3d{
  position:absolute;
  right:-5%;top:0;
  width:60%;height:100%;
  z-index:0;
}

.hero-content{
  position:relative;z-index:10;
  padding:0 3rem;
  max-width:660px;
  margin-top:64px;
}

.hero-badge{
  display:inline-flex;align-items:center;gap:0.6rem;
  font-size:0.7rem;letter-spacing:0.15em;text-transform:uppercase;
  color:var(--cyan);
  border:1px solid rgba(0,212,255,0.25);
  background:var(--cyan-dim);
  padding:0.35rem 1rem;border-radius:100px;
  margin-bottom:2rem;
  font-family:'JetBrains Mono',monospace;
}
.hero-badge::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--cyan);box-shadow:0 0 8px var(--cyan);animation:pulse 2s infinite}

.hero-name{
  font-size:clamp(3rem,7vw,5.5rem);
  font-weight:700;
  line-height:1;
  letter-spacing:-0.04em;
  margin-bottom:0.8rem;
}
.hero-name .highlight{
  display:block;
  background:linear-gradient(135deg,var(--cyan),var(--purple));
  -webkit-background-clip:text;
  -webkit-text-fill-color:transparent;
  background-clip:text;
}

.hero-role{
  font-size:1.1rem;color:var(--muted);
  margin-bottom:1.8rem;
  font-family:'JetBrains Mono',monospace;
  font-weight:300;
}
.hero-role .typed-wrap{color:var(--green);font-weight:400}

.hero-desc{
  font-size:0.95rem;color:var(--muted);
  line-height:1.9;max-width:500px;
  margin-bottom:2.5rem;
}

.hero-cta{display:flex;gap:1rem;flex-wrap:wrap;margin-bottom:3rem}

.btn{
  font-family:'Space Grotesk',sans-serif;
  font-size:0.85rem;font-weight:600;
  padding:0.75rem 1.8rem;
  border-radius:10px;
  text-decoration:none;
  transition:all 0.25s;
  cursor:none;
  border:none;
  display:inline-flex;align-items:center;gap:0.5rem;
  letter-spacing:0.02em;
}
.btn-primary{
  background:var(--cyan);color:#000;
  box-shadow:0 0 30px rgba(0,212,255,0.25);
}
.btn-primary:hover{
  box-shadow:0 0 50px rgba(0,212,255,0.5);
  transform:translateY(-2px);
}
.btn-outline{
  background:transparent;color:var(--text);
  border:1px solid var(--border2);
}
.btn-outline:hover{border-color:var(--cyan);color:var(--cyan);background:var(--cyan-dim)}

.hero-stats{
  display:flex;gap:2.5rem;
  padding-top:2rem;border-top:1px solid var(--border);
}
.stat{display:flex;flex-direction:column;gap:0.2rem}
.stat-n{
  font-size:1.8rem;font-weight:700;
  background:linear-gradient(135deg,var(--cyan),var(--green));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
  line-height:1;
}
.stat-l{font-size:0.68rem;color:var(--muted);letter-spacing:0.08em;text-transform:uppercase}

/* SCROLL INDICATOR */
.scroll-indicator{
  position:absolute;bottom:2.5rem;left:50%;transform:translateX(-50%);
  display:flex;flex-direction:column;align-items:center;gap:0.5rem;
  color:var(--muted);font-size:0.7rem;letter-spacing:0.1em;text-transform:uppercase;
  z-index:10;
}
.scroll-line{
  width:1px;height:60px;
  background:linear-gradient(to bottom,var(--cyan),transparent);
  animation:scrollDrop 2s ease-in-out infinite;
}
@keyframes scrollDrop{0%,100%{transform:scaleY(0);transform-origin:top}50%{transform:scaleY(1);transform-origin:top}}

/* SECTION BASE */
section{padding:8rem 0;position:relative;z-index:1}
.container{max-width:1140px;margin:0 auto;padding:0 3rem}

.section-label{
  font-family:'JetBrains Mono',monospace;
  font-size:0.7rem;letter-spacing:0.18em;
  text-transform:uppercase;color:var(--cyan);
  margin-bottom:0.8rem;
}
.section-title{
  font-size:clamp(2rem,4vw,3rem);
  font-weight:700;letter-spacing:-0.03em;
  line-height:1.05;margin-bottom:1rem;
}
.section-sub{font-size:0.95rem;color:var(--muted);line-height:1.8}

.line-accent{
  width:50px;height:2px;
  background:linear-gradient(90deg,var(--cyan),transparent);
  margin:1.2rem 0 2.5rem;
  border-radius:2px;
}

/* REVEAL */
.reveal{
  opacity:0;transform:translateY(40px);
  transition:opacity 0.7s ease,transform 0.7s ease;
}
.reveal.visible{opacity:1;transform:translateY(0)}

/* ABOUT */
#about{background:linear-gradient(180deg,var(--bg) 0%,var(--bg2) 100%)}
.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:2rem;margin-top:4rem}

.info-card{
  background:var(--bg3);
  border:1px solid var(--border);
  border-radius:16px;padding:2rem;
  transition:all 0.3s;
  position:relative;overflow:hidden;
}
.info-card::before{
  content:'';position:absolute;
  top:0;left:0;right:0;height:1px;
  background:linear-gradient(90deg,transparent,var(--cyan),transparent);
  opacity:0;transition:opacity 0.3s;
}
.info-card:hover{border-color:rgba(0,212,255,0.2);transform:translateY(-4px)}
.info-card:hover::before{opacity:1}

.info-card-header{
  font-family:'JetBrains Mono',monospace;
  font-size:0.72rem;color:var(--muted);
  margin-bottom:1.5rem;
  display:flex;align-items:center;gap:0.6rem;
}
.info-card-header::before{
  content:'';width:6px;height:6px;
  border-radius:50%;background:var(--cyan);
  box-shadow:0 0 8px var(--cyan);flex-shrink:0;
}

.kv-row{display:flex;align-items:baseline;gap:1rem;padding:0.4rem 0}
.kv-k{font-family:'JetBrains Mono',monospace;font-size:0.78rem;color:var(--cyan);min-width:110px}
.kv-v{font-size:0.85rem;color:var(--text)}
.kv-v.ok{color:var(--green);font-weight:600}

.about-text{font-size:0.92rem;color:var(--muted);line-height:2;margin-bottom:1rem}

/* SKILLS */
#skills{background:var(--bg2)}

.skills-grid{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(260px,1fr));
  gap:1.5rem;margin-top:3rem;
}

.skill-card{
  background:var(--bg3);
  border:1px solid var(--border);
  border-radius:16px;
  overflow:hidden;
  transition:all 0.3s;
  position:relative;
}
.skill-card:hover{
  border-color:rgba(0,212,255,0.15);
  transform:translateY(-4px);
  box-shadow:0 20px 60px rgba(0,0,0,0.4);
}

.skill-card-top{
  padding:1.5rem;
  border-bottom:1px solid var(--border);
  display:flex;align-items:center;gap:1rem;
}
.skill-icon{
  width:42px;height:42px;border-radius:10px;
  display:flex;align-items:center;justify-content:center;
  font-size:1.2rem;flex-shrink:0;
}
.skill-icon.cyan{background:var(--cyan-dim);border:1px solid rgba(0,212,255,0.2)}
.skill-icon.green{background:var(--green-dim);border:1px solid rgba(0,255,136,0.2)}
.skill-icon.purple{background:var(--purple-dim);border:1px solid rgba(139,92,246,0.2)}
.skill-icon.orange{background:rgba(249,115,22,0.08);border:1px solid rgba(249,115,22,0.2)}

.skill-card-name{font-size:0.9rem;font-weight:600}
.skill-card-sub{font-size:0.72rem;color:var(--muted);font-family:'JetBrains Mono',monospace}

.skill-tags{display:flex;flex-wrap:wrap;gap:0.5rem;padding:1.2rem 1.5rem}
.tag{
  font-size:0.7rem;padding:0.25rem 0.75rem;
  border-radius:100px;font-weight:500;
  letter-spacing:0.03em;
  background:rgba(255,255,255,0.04);
  border:1px solid var(--border2);
  color:var(--muted);
  transition:all 0.2s;
}
.tag:hover{color:var(--cyan);border-color:rgba(0,212,255,0.3);background:var(--cyan-dim)}
.tag.c{color:var(--cyan);border-color:rgba(0,212,255,0.2);background:var(--cyan-dim)}
.tag.g{color:var(--green);border-color:rgba(0,255,136,0.2);background:var(--green-dim)}
.tag.p{color:var(--purple);border-color:rgba(139,92,246,0.2);background:var(--purple-dim)}
.tag.o{color:var(--orange);border-color:rgba(249,115,22,0.2);background:rgba(249,115,22,0.08)}

/* BAR CHART SKILLS */
.skill-bars{margin-top:1rem}
.bar-item{margin-bottom:1rem}
.bar-label{display:flex;justify-content:space-between;margin-bottom:0.4rem;font-size:0.78rem;color:var(--muted)}
.bar-label span:last-child{color:var(--cyan);font-family:'JetBrains Mono',monospace}
.bar-track{height:4px;background:rgba(255,255,255,0.04);border-radius:2px;overflow:hidden}
.bar-fill{height:100%;border-radius:2px;background:linear-gradient(90deg,var(--cyan),var(--purple));width:0;transition:width 1.2s cubic-bezier(0.4,0,0.2,1)}

/* TIMELINE */
#parcours{background:var(--bg)}
.timeline{position:relative;padding-left:3rem;margin-top:3rem}
.timeline::before{
  content:'';position:absolute;
  left:11px;top:8px;bottom:8px;
  width:1px;
  background:linear-gradient(to bottom,var(--cyan),var(--purple) 50%,transparent);
}
.tl-item{
  position:relative;margin-bottom:2rem;
  background:var(--bg3);
  border:1px solid var(--border);
  border-radius:16px;padding:1.8rem 2rem;
  transition:all 0.3s;
}
.tl-item:hover{border-color:rgba(0,212,255,0.2);transform:translateX(6px)}
.tl-item::before{
  content:'';position:absolute;
  left:-2.6rem;top:1.8rem;
  width:14px;height:14px;border-radius:50%;
  border:2px solid var(--cyan);
  background:var(--bg);
  box-shadow:0 0 15px var(--cyan-glow);
}
.tl-item.future::before{border-color:var(--faint);box-shadow:none}
.tl-date{font-family:'JetBrains Mono',monospace;font-size:0.68rem;color:var(--cyan);letter-spacing:0.1em;text-transform:uppercase;margin-bottom:0.5rem}
.tl-item.future .tl-date{color:var(--faint)}
.tl-title{font-size:1.05rem;font-weight:700;margin-bottom:0.3rem}
.tl-place{font-size:0.8rem;color:var(--cyan);margin-bottom:0.6rem;font-family:'JetBrains Mono',monospace}
.tl-desc{font-size:0.85rem;color:var(--muted);line-height:1.8}
.tl-item.future{border-style:dashed;opacity:0.4}

/* PROJECTS */
#projets{background:var(--bg2)}
.projects-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:1.5rem;margin-top:3rem}

.project-card{
  background:var(--bg3);
  border:1px solid var(--border);
  border-radius:16px;overflow:hidden;
  transition:all 0.3s;position:relative;
}
.project-card::after{
  content:'';position:absolute;
  inset:0;border-radius:16px;
  background:linear-gradient(135deg,rgba(0,212,255,0.03),rgba(139,92,246,0.03));
  opacity:0;transition:opacity 0.3s;pointer-events:none;
}
.project-card:hover{border-color:rgba(0,212,255,0.2);transform:translateY(-6px);box-shadow:0 30px 80px rgba(0,0,0,0.5)}
.project-card:hover::after{opacity:1}

.project-card-header{
  padding:1.5rem 1.8rem;
  border-bottom:1px solid var(--border);
  display:flex;align-items:flex-start;gap:1rem;
}
.project-num{
  font-family:'JetBrains Mono',monospace;
  font-size:0.65rem;color:var(--faint);
  letter-spacing:0.12em;flex-shrink:0;
  margin-top:0.2rem;
}
.project-title{font-size:0.95rem;font-weight:700;flex:1;line-height:1.3}
.project-status{
  font-size:0.62rem;padding:0.2rem 0.65rem;
  border-radius:100px;font-weight:600;letter-spacing:0.06em;
  background:var(--green-dim);color:var(--green);
  border:1px solid rgba(0,255,136,0.2);flex-shrink:0;
}

.project-card-body{padding:1.5rem 1.8rem}
.project-desc{font-size:0.83rem;color:var(--muted);line-height:1.85;margin-bottom:1.2rem}
.project-list{list-style:none;margin-bottom:1.2rem}
.project-list li{font-size:0.8rem;color:var(--muted);padding:0.25rem 0;display:flex;gap:0.5rem;align-items:baseline}
.project-list li::before{content:'▸';color:var(--cyan);font-size:0.65rem;flex-shrink:0}
.project-tags{display:flex;flex-wrap:wrap;gap:0.4rem}

.project-card.ph{opacity:0.25;border-style:dashed}

/* VEILLE */
#veille{background:var(--bg)}
.veille-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:1.5rem;margin-top:3rem}

.veille-card{
  background:var(--bg3);
  border:1px solid var(--border);
  border-radius:16px;padding:1.8rem;
  transition:all 0.3s;position:relative;overflow:hidden;
}
.veille-card::before{
  content:'';position:absolute;
  top:0;left:0;right:0;height:2px;
  background:linear-gradient(90deg,var(--purple),var(--cyan));
  opacity:0;transition:opacity 0.3s;
}
.veille-card:hover{border-color:rgba(139,92,246,0.2);transform:translateY(-4px)}
.veille-card:hover::before{opacity:1}

.veille-meta{display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem}
.veille-date{font-family:'JetBrains Mono',monospace;font-size:0.67rem;color:var(--cyan);letter-spacing:0.1em;text-transform:uppercase}
.veille-cat{
  font-size:0.62rem;padding:0.18rem 0.6rem;
  border-radius:100px;
  background:var(--purple-dim);color:var(--purple);
  border:1px solid rgba(139,92,246,0.2);
  font-weight:600;letter-spacing:0.06em;
}
.veille-card h4{font-size:0.92rem;font-weight:700;line-height:1.35;margin-bottom:0.7rem}
.veille-card p{font-size:0.8rem;color:var(--muted);line-height:1.85}
.veille-source{font-size:0.7rem;color:var(--faint);margin-top:0.9rem;font-family:'JetBrains Mono',monospace}
.veille-card.ph{opacity:0.2;border-style:dashed}

/* CERTS */
#certs{background:var(--bg2)}
.certs-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:1.5rem;margin-top:3rem}
.cert-card{
  background:var(--bg3);
  border:1px solid var(--border);
  border-radius:16px;padding:1.8rem;
  display:flex;gap:1.2rem;align-items:flex-start;
  transition:all 0.3s;position:relative;overflow:hidden;
}
.cert-card::before{
  content:'';position:absolute;
  top:0;left:0;right:0;height:1px;
  background:linear-gradient(90deg,transparent,var(--cyan),transparent);
  opacity:0;transition:opacity 0.3s;
}
.cert-card:hover{border-color:rgba(0,212,255,0.2);transform:translateY(-4px);box-shadow:0 20px 60px rgba(0,0,0,0.4)}
.cert-card:hover::before{opacity:1}
.cert-icon-wrap{
  width:48px;height:48px;border-radius:12px;
  background:var(--cyan-dim);border:1px solid rgba(0,212,255,0.2);
  display:flex;align-items:center;justify-content:center;
  font-size:1.4rem;flex-shrink:0;
}
.cert-info h4{font-size:0.9rem;font-weight:700;margin-bottom:0.3rem}
.cert-info p{font-size:0.75rem;color:var(--muted)}
.cert-year{
  margin-left:auto;font-family:'JetBrains Mono',monospace;
  font-size:0.68rem;color:var(--cyan);flex-shrink:0;margin-top:2px;
}
.cert-card.ph{opacity:0.2;border-style:dashed}

/* CONTACT */
#contact{background:var(--bg)}
.contact-grid{display:grid;grid-template-columns:1.1fr 0.9fr;gap:3rem;margin-top:4rem;align-items:start}

.contact-info-block{display:flex;flex-direction:column;gap:0.8rem}
.contact-link{
  display:flex;align-items:center;gap:1rem;
  padding:1rem 1.3rem;
  background:var(--bg3);border:1px solid var(--border);
  border-radius:12px;text-decoration:none;
  color:var(--muted);font-size:0.85rem;
  transition:all 0.2s;
}
.contact-link:hover{border-color:rgba(0,212,255,0.3);color:var(--cyan);background:var(--cyan-dim)}
.contact-link-icon{
  width:36px;height:36px;border-radius:8px;
  background:var(--cyan-dim);border:1px solid rgba(0,212,255,0.2);
  display:flex;align-items:center;justify-content:center;
  font-size:1rem;flex-shrink:0;
}

.form-wrap{
  background:var(--bg3);border:1px solid var(--border);
  border-radius:20px;padding:2rem;
}
.form-group{margin-bottom:1.2rem}
.form-label{font-size:0.72rem;color:var(--muted);letter-spacing:0.1em;text-transform:uppercase;display:block;margin-bottom:0.5rem;font-family:'JetBrains Mono',monospace}
.form-input{
  width:100%;background:rgba(255,255,255,0.03);
  border:1px solid var(--border);border-radius:10px;
  padding:0.8rem 1rem;color:var(--text);
  font-family:'Space Grotesk',sans-serif;font-size:0.88rem;
  outline:none;transition:all 0.2s;resize:none;
}
.form-input::placeholder{color:var(--faint)}
.form-input:focus{border-color:rgba(0,212,255,0.4);box-shadow:0 0 0 4px rgba(0,212,255,0.06)}
.form-btn{width:100%;margin-top:0.5rem}

/* CTA BANNER */
.cta-banner{
  margin:0;padding:8rem 0;
  background:linear-gradient(135deg,var(--bg2) 0%,rgba(0,212,255,0.03) 50%,var(--bg2) 100%);
  border-top:1px solid var(--border);border-bottom:1px solid var(--border);
  text-align:center;
}
.cta-banner h2{font-size:clamp(2rem,5vw,3.5rem);font-weight:700;letter-spacing:-0.03em;margin-bottom:1rem}
.cta-banner p{font-size:1rem;color:var(--muted);margin-bottom:2.5rem}
.cta-btns{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap}

/* FOOTER */
footer{
  border-top:1px solid var(--border);
  padding:2rem 3rem;
  display:flex;align-items:center;justify-content:space-between;
  font-size:0.75rem;color:var(--faint);
}
.footer-logo{color:var(--cyan);font-weight:600}

/* PARTICLES */
#particles-js{position:absolute;inset:0;z-index:1;pointer-events:none}

/* RESPONSIVE */
@media(max-width:1024px){
  #canvas3d{width:55%;right:-10%}
}
@media(max-width:768px){
  nav{padding:0 1.5rem}
  .nav-links{display:none}
  #hero{min-height:100svh}
  .hero-content{padding:0 1.5rem;max-width:100%}
  #canvas3d{right:-50%;opacity:0.3}
  .about-grid,.contact-grid{grid-template-columns:1fr}
  .container{padding:0 1.5rem}
  section{padding:5rem 0}
  footer{flex-direction:column;gap:0.5rem;text-align:center}
}
</style>
</head>
<body>

<div class="cursor" id="cursor"></div>
<div class="cursor-ring" id="ring"></div>

<!-- NAV -->
<nav>
  <a class="nav-logo" href="#">
    <span class="dot"></span>
    FB.dev
  </a>
  <ul class="nav-links">
    <li><a href="#about">à propos</a></li>
    <li><a href="#skills">compétences</a></li>
    <li><a href="#parcours">parcours</a></li>
    <li><a href="#projets">projets</a></li>
    <li><a href="#veille">veille</a></li>
    <li><a href="#contact">contact</a></li>
  </ul>
</nav>

<!-- HERO -->
<section id="hero">
  <div id="particles-js"></div>
  <canvas id="canvas3d"></canvas>

  <div class="hero-content">
    <div class="hero-badge">BTS SIO — option SISR</div>

    <h1 class="hero-name">
      BENEDDIF
      <span class="highlight">Fahim</span>
    </h1>

    <p class="hero-role">
      &gt; <span class="typed-wrap" id="typed-text"></span><span id="typed-cursor" style="color:var(--cyan);animation:pulse 1s step-end infinite">_</span>
    </p>

    <p class="hero-desc">
      Technicien informatique en alternance chez PCCW Informatique (Lyon), en BTS SIO SISR à Nexa. Migration d'infrastructures, administration AD, virtualisation et support N1/N2 au quotidien.
    </p>

    <div class="hero-cta">
      <a href="mailto:beneddiffhm@gmail.com" class="btn btn-primary">✉ Me contacter</a>
      <a href="#projets" class="btn btn-outline">↓ Voir mes projets</a>
    </div>

    <div class="hero-stats">
      <div class="stat">
        <span class="stat-n">PCCW</span>
        <span class="stat-l">Alternance actuelle</span>
      </div>
      <div class="stat">
        <span class="stat-n">SISR</span>
        <span class="stat-l">BTS SIO 2025–2027</span>
      </div>
      <div class="stat">
        <span class="stat-n">Lyon</span>
        <span class="stat-l">& périphéries</span>
      </div>
    </div>
  </div>

  <div class="scroll-indicator">
    <span>Défiler</span>
    <div class="scroll-line"></div>
  </div>
</section>

<!-- ABOUT -->
<section id="about">
  <div class="container">
    <div class="reveal">
      <div class="section-label">// about.json</div>
      <h2 class="section-title">À propos de moi</h2>
      <div class="line-accent"></div>
    </div>

    <div class="about-grid">
      <div style="display:flex;flex-direction:column;gap:1.2rem">
        <div class="info-card reveal">
          <div class="info-card-header">profil.json</div>
          <div class="kv-row"><span class="kv-k">"nom"</span><span class="kv-v">"BENEDDIF Fahim"</span></div>
          <div class="kv-row"><span class="kv-k">"localisation"</span><span class="kv-v">"Lyon & périphéries"</span></div>
          <div class="kv-row"><span class="kv-k">"tel"</span><span class="kv-v">"+33 7 66 33 92 90"</span></div>
          <div class="kv-row"><span class="kv-k">"formation"</span><span class="kv-v">"BTS SIO SISR"</span></div>
          <div class="kv-row"><span class="kv-k">"ecole"</span><span class="kv-v">"Nexa Lyon"</span></div>
          <div class="kv-row"><span class="kv-k">"alternance"</span><span class="kv-v">"PCCW Informatique"</span></div>
          <div class="kv-row"><span class="kv-k">"permis"</span><span class="kv-v">"B ✓"</span></div>
          <div class="kv-row"><span class="kv-k">"disponible"</span><span class="kv-v ok">true ✓</span></div>
        </div>

        <div class="info-card reveal">
          <div class="info-card-header">objectifs.txt</div>
          <div class="kv-row"><span class="kv-k">Maintenant</span><span class="kv-v">Alternance PCCW Informatique</span></div>
          <div class="kv-row"><span class="kv-k">Court terme</span><span class="kv-v">Valider le BTS SIO SISR</span></div>
          <div class="kv-row"><span class="kv-k">Moyen terme</span><span class="kv-v">Bachelor Réseaux / Infra</span></div>
          <div class="kv-row"><span class="kv-k">Long terme</span><span class="kv-v">Expert infrastructure 🚀</span></div>
        </div>
      </div>

      <div class="info-card reveal" style="align-self:start">
        <div class="info-card-header">presentation.md</div>
        <p class="about-text">Actuellement en BTS SIO option SISR à Nexa Lyon en alternance chez <strong style="color:var(--cyan)">PCCW Informatique</strong> (Lyon 3e), je suis passionné par l'infrastructure réseau, l'administration systèmes et la sécurité. Mon quotidien : diagnostiquer, configurer, migrer et documenter des infrastructures réelles pour des clients.</p>
        <p class="about-text">J'ai eu l'occasion de mener une <strong style="color:var(--cyan)">refonte complète d'infrastructure client</strong> (AD, DNS, DHCP, fichiers, migration postes) dès ma première année d'alternance. Mon objectif : continuer à performer, saisir chaque opportunité et me professionnaliser dans les métiers de l'infrastructure et des réseaux.</p>

        <div style="margin-top:1.5rem">
          <div class="section-label" style="margin-bottom:1rem">Niveaux techniques</div>
          <div class="skill-bars" id="skill-bars">
            <div class="bar-item"><div class="bar-label"><span>Administration réseau</span><span>80%</span></div><div class="bar-track"><div class="bar-fill" data-w="80"></div></div></div>
            <div class="bar-item"><div class="bar-label"><span>Linux / Windows Server</span><span>70%</span></div><div class="bar-track"><div class="bar-fill" data-w="70"></div></div></div>
            <div class="bar-item"><div class="bar-label"><span>Sécurité / Firewall</span><span>65%</span></div><div class="bar-track"><div class="bar-fill" data-w="65"></div></div></div>
            <div class="bar-item"><div class="bar-label"><span>Scripts PowerShell / Bash</span><span>60%</span></div><div class="bar-track"><div class="bar-fill" data-w="60"></div></div></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- SKILLS -->
<section id="skills">
  <div class="container">
    <div class="reveal">
      <div class="section-label">// competences.sh</div>
      <h2 class="section-title">Compétences</h2>
      <div class="line-accent"></div>
    </div>

    <div class="skills-grid">

      <div class="skill-card reveal">
        <div class="skill-card-top">
          <div class="skill-icon cyan">🖥</div>
          <div><div class="skill-card-name">Windows Server & AD</div><div class="skill-card-sub">manage("systems")</div></div>
        </div>
        <div class="skill-tags">
          <span class="tag c">Active Directory</span>
          <span class="tag c">GPO</span>
          <span class="tag c">DNS</span>
          <span class="tag c">DHCP</span>
          <span class="tag c">Partage fichiers</span>
          <span class="tag c">Impression réseau</span>
          <span class="tag c">Windows Server</span>
        </div>
      </div>

      <div class="skill-card reveal">
        <div class="skill-card-top">
          <div class="skill-icon cyan">🌐</div>
          <div><div class="skill-card-name">Réseau & Protocoles</div><div class="skill-card-sub">admin("network")</div></div>
        </div>
        <div class="skill-tags">
          <span class="tag c">TCP/IP</span>
          <span class="tag c">DNS</span>
          <span class="tag c">DHCP</span>
          <span class="tag c">LDAP</span>
          <span class="tag c">SMTP</span>
          <span class="tag c">SMB</span>
          <span class="tag c">RDP</span>
          <span class="tag c">SSH</span>
          <span class="tag c">SNMP</span>
          <span class="tag c">ICMP</span>
          <span class="tag c">Cisco</span>
        </div>
      </div>

      <div class="skill-card reveal">
        <div class="skill-card-top">
          <div class="skill-icon" style="background:rgba(248,81,73,0.08);border:1px solid rgba(248,81,73,0.2)">🔒</div>
          <div><div class="skill-card-name">Sécurité & VPN</div><div class="skill-card-sub">config("security")</div></div>
        </div>
        <div class="skill-tags">
          <span class="tag" style="color:#f85149;border-color:rgba(248,81,73,0.25);background:rgba(248,81,73,0.07)">Firewall Cisco</span>
          <span class="tag" style="color:#f85149;border-color:rgba(248,81,73,0.25);background:rgba(248,81,73,0.07)">VPN SSL</span>
          <span class="tag" style="color:#f85149;border-color:rgba(248,81,73,0.25);background:rgba(248,81,73,0.07)">Config VPN</span>
          <span class="tag" style="color:#f85149;border-color:rgba(248,81,73,0.25);background:rgba(248,81,73,0.07)">DMZ</span>
          <span class="tag" style="color:#f85149;border-color:rgba(248,81,73,0.25);background:rgba(248,81,73,0.07)">ACL</span>
        </div>
      </div>

      <div class="skill-card reveal">
        <div class="skill-card-top">
          <div class="skill-icon orange">📦</div>
          <div><div class="skill-card-name">Virtualisation</div><div class="skill-card-sub">deploy("vm")</div></div>
        </div>
        <div class="skill-tags">
          <span class="tag o">Hyper-V</span>
          <span class="tag o">VMware</span>
          <span class="tag o">Proxmox</span>
          <span class="tag o">VirtualBox</span>
        </div>
      </div>

      <div class="skill-card reveal">
        <div class="skill-card-top">
          <div class="skill-icon purple">☁️</div>
          <div><div class="skill-card-name">Office 365 & Cloud</div><div class="skill-card-sub">config("cloud")</div></div>
        </div>
        <div class="skill-tags">
          <span class="tag p">Outlook</span>
          <span class="tag p">Teams</span>
          <span class="tag p">Exchange</span>
          <span class="tag p">Office 365</span>
        </div>
      </div>

      <div class="skill-card reveal">
        <div class="skill-card-top">
          <div class="skill-icon green">💾</div>
          <div><div class="skill-card-name">Sauvegarde & NAS</div><div class="skill-card-sub">backup("3-2-1")</div></div>
        </div>
        <div class="skill-tags">
          <span class="tag g">Méthode 3-2-1</span>
          <span class="tag g">Synology</span>
          <span class="tag g">QNAP</span>
          <span class="tag g">Netgear</span>
        </div>
      </div>

      <div class="skill-card reveal">
        <div class="skill-card-top">
          <div class="skill-icon cyan">🔄</div>
          <div><div class="skill-card-name">Migration & Support</div><div class="skill-card-sub">exec("migration")</div></div>
        </div>
        <div class="skill-tags">
          <span class="tag c">Migration AD</span>
          <span class="tag c">Serveur de fichiers</span>
          <span class="tag c">Droits NTFS</span>
          <span class="tag c">Ticketing N1/N2</span>
          <span class="tag c">Documentation</span>
          <span class="tag c">Procédures techniques</span>
        </div>
      </div>

      <div class="skill-card reveal">
        <div class="skill-card-top">
          <div class="skill-icon purple">⚡</div>
          <div><div class="skill-card-name">Scripting</div><div class="skill-card-sub">exec("scripts")</div></div>
        </div>
        <div class="skill-tags">
          <span class="tag p">PowerShell</span>
          <span class="tag p">Bash</span>
          <span class="tag p">Python</span>
          <span class="tag p">HTML/CSS/JS</span>
          <span class="tag p">PHP</span>
        </div>
      </div>

    </div>
  </div>
</section>

<!-- PARCOURS -->
<section id="parcours">
  <div class="container">
    <div class="reveal">
      <div class="section-label">// parcours.exe</div>
      <h2 class="section-title">Mon parcours</h2>
      <div class="line-accent"></div>
    </div>

    <div class="timeline">
      <div class="tl-item reveal">
        <div class="tl-date">2024</div>
        <div class="tl-title">Baccalauréat scientifique — Maths / Physique-Chimie</div>
        <div class="tl-place">Lyon</div>
        <div class="tl-desc">Obtention du baccalauréat scientifique avec spécialité Mathématiques et Physique-Chimie.</div>
      </div>
      <div class="tl-item reveal">
        <div class="tl-date">2024 → 2025</div>
        <div class="tl-title">Bachelor Web et Technologies — 1ère année validée</div>
        <div class="tl-place">Lyon</div>
        <div class="tl-desc">Première année de bachelor orientée développement web et nouvelles technologies. Cours JS, HTML, CSS, PHP. Learning expedition à Dublin avec projet de site internet associatif.</div>
      </div>
      <div class="tl-item reveal">
        <div class="tl-date">Août 2025 → Aujourd'hui</div>
        <div class="tl-title">Technicien Informatique — Alternance</div>
        <div class="tl-place">PCCW Informatique · Place Guichard, Lyon 69003</div>
        <div class="tl-desc">Diagnostic et résolution d'incidents matériels, logiciels et réseau. Supervision et intervention sur serveurs et NAS. Support N1/N2, prise en main à distance, gestion de tickets. Refonte d'infrastructure client complète (AD, DNS, DHCP, fichiers, migration).</div>
      </div>
      <div class="tl-item reveal">
        <div class="tl-date">2025 → 2027</div>
        <div class="tl-title">BTS SIO — option SISR</div>
        <div class="tl-place">Nexa · Lyon</div>
        <div class="tl-desc">Formation en alternance — Solutions d'Infrastructure, Systèmes et Réseaux. 2 jours en formation par semaine.</div>
      </div>
    </div>
  </div>
</section>

<!-- PROJECTS -->
<section id="projets">
  <div class="container">
    <div class="reveal">
      <div class="section-label">// projets.md</div>
      <h2 class="section-title">Projets</h2>
      <div class="line-accent"></div>
      <p class="section-sub">Réalisations techniques durant ma formation BTS SIO SISR</p>
    </div>

    <div class="projects-grid">
      <div class="project-card reveal">
        <div class="project-card-header">
          <span class="project-num">01</span>
          <h3 class="project-title">Refonte & migration complète d'infrastructure client</h3>
          <span class="project-status">Réalisé</span>
        </div>
        <div class="project-card-body">
          <p class="project-desc">Migration et refonte totale de l'infrastructure SI d'un client en alternance chez PCCW Informatique : Active Directory, DNS, DHCP, partage de fichiers, et migration des postes clients vers le domaine AD.</p>
          <ul class="project-list">
            <li>Déploiement et configuration d'un nouveau serveur AD (DNS, DHCP)</li>
            <li>Migration des comptes et profils utilisateurs vers le domaine</li>
            <li>Migration du serveur de fichiers + configuration des droits NTFS</li>
            <li>Mise en place de GPO (restrictions, mappage réseau, imprimantes)</li>
            <li>Rédaction des procédures techniques et fiches clients</li>
          </ul>
          <div class="project-tags">
            <span class="tag c">Active Directory</span>
            <span class="tag c">DNS / DHCP</span>
            <span class="tag c">GPO</span>
            <span class="tag c">Migration AD</span>
            <span class="tag c">Serveur de fichiers</span>
            <span class="tag p">PowerShell</span>
            <span class="tag c">Windows Server</span>
          </div>
        </div>
      </div>

      <div class="project-card reveal">
        <div class="project-card-header">
          <span class="project-num">02</span>
          <h3 class="project-title">Déploiement NAS + stratégie de sauvegarde 3-2-1</h3>
          <span class="project-status">Réalisé</span>
        </div>
        <div class="project-card-body">
          <p class="project-desc">Mise en place de solutions NAS (Synology / QNAP) avec implémentation de la stratégie de sauvegarde 3-2-1 pour sécuriser les données clients en alternance.</p>
          <ul class="project-list">
            <li>Installation et configuration des NAS Synology / QNAP</li>
            <li>Mise en place de la règle de sauvegarde 3-2-1</li>
            <li>Configuration des partages réseau et droits d'accès</li>
            <li>Supervision et alertes de sauvegarde</li>
          </ul>
          <div class="project-tags">
            <span class="tag g">Synology</span>
            <span class="tag g">QNAP</span>
            <span class="tag g">Netgear</span>
            <span class="tag g">Sauvegarde 3-2-1</span>
            <span class="tag c">SMB</span>
          </div>
        </div>
      </div>

      <div class="project-card reveal">
        <div class="project-card-header">
          <span class="project-num">03</span>
          <h3 class="project-title">Support N1/N2 & administration système</h3>
          <span class="project-status">En cours</span>
        </div>
        <div class="project-card-body">
          <p class="project-desc">Support technique quotidien chez PCCW Informatique (alternance) : diagnostic et résolution d'incidents matériels, logiciels et réseau, intervention sur serveurs et NAS, gestion des tickets.</p>
          <ul class="project-list">
            <li>Prise en main à distance (RDP) et interventions terrain</li>
            <li>Supervision et intervention sur serveurs / NAS</li>
            <li>Gestion des tickets et documentation des résolutions</li>
            <li>Configuration VPN SSL pour accès distant sécurisé</li>
          </ul>
          <div class="project-tags">
            <span class="tag c">Ticketing N1/N2</span>
            <span class="tag c">RDP</span>
            <span class="tag" style="color:#f85149;border-color:rgba(248,81,73,0.25);background:rgba(248,81,73,0.07)">VPN SSL</span>
            <span class="tag c">Documentation</span>
            <span class="tag o">Hyper-V</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- VEILLE -->
<section id="veille">
  <div class="container">
    <div class="reveal">
      <div class="section-label">// veille.rss</div>
      <h2 class="section-title">Veille technologique</h2>
      <div class="line-accent"></div>
      <p class="section-sub">Infrastructure, réseaux & sécurité</p>
    </div>

    <div class="veille-grid">
      <div class="veille-card reveal">
        <div class="veille-meta">
          <span class="veille-date">Mai 2025</span>
          <span class="veille-cat">Sécurité</span>
        </div>
        <h4>Vulnérabilité critique FortiGate — CVE-2024-21762</h4>
        <p>Une faille d'exécution de code à distance dans FortiOS a exposé de nombreux pare-feux d'entreprise. Analyse du vecteur d'attaque et des correctifs Fortinet.</p>
        <div class="veille-source">Source : CERT-FR · NVD</div>
      </div>

      <div class="veille-card reveal">
        <div class="veille-meta">
          <span class="veille-date">Avr. 2025</span>
          <span class="veille-cat">Réseau</span>
        </div>
        <h4>Wi-Fi 7 (802.11be) : impact sur les réseaux d'entreprise</h4>
        <p>Le standard Wi-Fi 7 introduit le MLO et la bande 6 GHz. Étude des impacts sur les architectures WLAN et les cas d'usage SISR.</p>
        <div class="veille-source">Source : Cisco Blogs · IEEE</div>
      </div>

      <div class="veille-card ph reveal">
        <div class="veille-meta">
          <span class="veille-date">À compléter</span>
        </div>
        <h4>Ajoute un sujet de veille</h4>
        <p>Ex : nouvelles vulnérabilités, protocoles, outils réseau...</p>
      </div>
    </div>
  </div>
</section>

<!-- CERTS -->
<section id="certs">
  <div class="container">
    <div class="reveal">
      <div class="section-label">// certifications.log</div>
      <h2 class="section-title">Certifications</h2>
      <div class="line-accent"></div>
    </div>
    <div class="certs-grid">
      <div class="cert-card ph reveal">
        <div class="cert-icon-wrap">🏅</div>
        <div class="cert-info"><h4>Ajoute ta certification</h4><p>Ex : Cisco CCNA, CompTIA Network+...</p></div>
        <span class="cert-year">—</span>
      </div>
      <div class="cert-card ph reveal">
        <div class="cert-icon-wrap">🎖</div>
        <div class="cert-info"><h4>Ajoute ta certification</h4><p>Ex : Microsoft AZ-900, SC-900...</p></div>
        <span class="cert-year">—</span>
      </div>
    </div>
  </div>
</section>

<!-- CTA BANNER -->
<div class="cta-banner reveal">
  <div class="container" style="text-align:center">
    <div class="section-label" style="justify-content:center;display:flex;margin-bottom:1rem">// contact.sh</div>
    <h2>Intéressé par mon profil ?</h2>
    <p style="margin-top:1rem;color:var(--muted)">Disponible pour un stage, une alternance ou discuter de projets techniques.</p>
    <div class="cta-btns" style="margin-top:2rem">
      <a href="mailto:beneddiffhm@gmail.com" class="btn btn-primary">✉ M'écrire</a>
      <a href="#contact" class="btn btn-outline">Formulaire de contact</a>
    </div>
  </div>
</div>

<!-- CONTACT -->
<section id="contact">
  <div class="container">
    <div class="reveal">
      <div class="section-label">// contact.sh</div>
      <h2 class="section-title">Contact</h2>
      <div class="line-accent"></div>
    </div>

    <div class="contact-grid">
      <div class="reveal">
        <div style="font-size:0.85rem;color:var(--muted);line-height:1.9;margin-bottom:2rem">
          Tu peux me contacter par email, LinkedIn ou via le formulaire ci-contre.<br>Je réponds généralement dans les 24h.
        </div>
        <div class="contact-info-block">
          <a href="mailto:beneddiffhm@gmail.com" class="contact-link">
            <div class="contact-link-icon">✉</div>
            beneddiffhm@gmail.com
          </a>
          <a href="https://linkedin.com/in/[profil]" class="contact-link">
            <div class="contact-link-icon">💼</div>
            linkedin.com/in/[profil]
          </a>
          <a href="https://github.com/[profil]" class="contact-link">
            <div class="contact-link-icon">⌥</div>
            github.com/[profil]
          </a>
          <a href="#" class="contact-link">
            <div class="contact-link-icon">📍</div>
            Lyon, France
          </a>
        </div>
      </div>

      <div class="form-wrap reveal">
        <div class="form-group">
          <label class="form-label">Nom</label>
          <input class="form-input" type="text" placeholder="Votre nom complet">
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input class="form-input" type="email" placeholder="votre@email.com">
        </div>
        <div class="form-group">
          <label class="form-label">Message</label>
          <textarea class="form-input" rows="5" placeholder="Votre message..."></textarea>
        </div>
        <button class="btn btn-primary form-btn">Envoyer le message →</button>
      </div>
    </div>
  </div>
</section>

<!-- FOOTER -->
<footer>
  <span class="footer-logo">BENEDDIF Fahim</span>
  <span>BTS SIO SISR — Nexa Lyon</span>
  <span>© 2025</span>
</footer>

<!-- THREE.JS -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
// =========== CURSOR ===========
const cursor=document.getElementById('cursor'),ring=document.getElementById('ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cursor.style.left=mx+'px';cursor.style.top=my+'px'});
(function animCursor(){rx+=(mx-rx)*0.12;ry+=(my-ry)*0.12;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(animCursor)})();
document.querySelectorAll('a,button,.skill-card,.project-card,.info-card').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cursor.style.transform='translate(-50%,-50%) scale(2.5)';ring.style.width='60px';ring.style.height='60px';ring.style.borderColor='rgba(0,212,255,0.6)'});
  el.addEventListener('mouseleave',()=>{cursor.style.transform='translate(-50%,-50%) scale(1)';ring.style.width='36px';ring.style.height='36px';ring.style.borderColor='rgba(0,212,255,0.4)'});
});

// =========== TYPING ===========
const phrases=['admin systèmes & réseaux','infrastructure engineer','BTS SIO SISR @ Nexa','disponible & motivé ✓'];
let pi=0,ci=0,del=false;
const tEl=document.getElementById('typed-text');
function type(){
  const p=phrases[pi];
  if(!del){tEl.textContent=p.slice(0,ci+1);ci++;if(ci===p.length){del=true;setTimeout(type,2000);return}}
  else{tEl.textContent=p.slice(0,ci-1);ci--;if(ci===0){del=false;pi=(pi+1)%phrases.length}}
  setTimeout(type,del?35:80);
}
type();

// =========== 3D NETWORK GLOBE ===========
(function(){
  const canvas=document.getElementById('canvas3d');
  const W=canvas.offsetWidth,H=canvas.offsetHeight;
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
  renderer.setSize(W,H);

  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(50,W/H,0.1,100);
  camera.position.set(0,0,3.5);

  // Globe wireframe
  const geoSphere=new THREE.SphereGeometry(1.15,32,32);
  const matSphere=new THREE.MeshBasicMaterial({color:0x00d4ff,wireframe:true,transparent:true,opacity:0.06});
  const sphere=new THREE.Mesh(geoSphere,matSphere);
  scene.add(sphere);

  // Inner sphere glow
  const geoInner=new THREE.SphereGeometry(1.12,16,16);
  const matInner=new THREE.MeshBasicMaterial({color:0x001a2e,transparent:true,opacity:0.6});
  const inner=new THREE.Mesh(geoInner,matInner);
  scene.add(inner);

  // Nodes on sphere
  const nodeGeo=new THREE.SphereGeometry(0.025,8,8);
  const nodeMat=new THREE.MeshBasicMaterial({color:0x00d4ff});
  const nodes3D=[];
  const N=40;
  for(let i=0;i<N;i++){
    const phi=Math.acos(-1+2*i/N);
    const theta=Math.sqrt(N*Math.PI)*phi;
    const x=Math.sin(phi)*Math.cos(theta)*1.15;
    const y=Math.cos(phi)*1.15;
    const z=Math.sin(phi)*Math.sin(theta)*1.15;
    const node=new THREE.Mesh(nodeGeo,nodeMat.clone());
    node.position.set(x,y,z);
    scene.add(node);
    nodes3D.push({mesh:node,pos:new THREE.Vector3(x,y,z)});
  }

  // Edges
  const edgeMat=new THREE.LineBasicMaterial({color:0x00d4ff,transparent:true,opacity:0.15});
  for(let i=0;i<N;i++){
    for(let j=i+1;j<N;j++){
      if(nodes3D[i].pos.distanceTo(nodes3D[j].pos)<0.9){
        const geo=new THREE.BufferGeometry().setFromPoints([nodes3D[i].pos,nodes3D[j].pos]);
        scene.add(new THREE.Line(geo,edgeMat.clone()));
      }
    }
  }

  // Orbiting particles
  const orbGeo=new THREE.BufferGeometry();
  const orbPos=[];
  for(let i=0;i<80;i++){
    orbPos.push((Math.random()-0.5)*6,(Math.random()-0.5)*6,(Math.random()-0.5)*6);
  }
  orbGeo.setAttribute('position',new THREE.Float32BufferAttribute(orbPos,3));
  const orbMat=new THREE.PointsMaterial({color:0x00d4ff,size:0.025,transparent:true,opacity:0.4});
  const orbs=new THREE.Points(orbGeo,orbMat);
  scene.add(orbs);

  // Glowing ring
  const ringGeo=new THREE.TorusGeometry(1.5,0.003,2,120);
  const ringMat=new THREE.MeshBasicMaterial({color:0x8b5cf6,transparent:true,opacity:0.4});
  const ring3D=new THREE.Mesh(ringGeo,ringMat);
  ring3D.rotation.x=Math.PI/2.5;
  scene.add(ring3D);

  const ring3D2=new THREE.Mesh(new THREE.TorusGeometry(1.8,0.002,2,120),new THREE.MeshBasicMaterial({color:0x00d4ff,transparent:true,opacity:0.2}));
  ring3D2.rotation.x=Math.PI/3;ring3D2.rotation.z=Math.PI/6;
  scene.add(ring3D2);

  let mx3=0,my3=0;
  document.addEventListener('mousemove',e=>{mx3=(e.clientX/window.innerWidth-0.5)*0.8;my3=(e.clientY/window.innerHeight-0.5)*0.6});

  let t=0;
  function anim(){
    requestAnimationFrame(anim);
    t+=0.004;
    sphere.rotation.y=t*0.3;
    sphere.rotation.x+=0.0003;
    inner.rotation.y=t*0.3;
    sphere.rotation.y+=mx3*0.01;
    sphere.rotation.x+=my3*0.005;
    inner.rotation.y+=mx3*0.01;
    ring3D.rotation.z=t*0.2;
    ring3D2.rotation.y=t*0.15;
    orbs.rotation.y=-t*0.08;
    nodes3D.forEach((n,i)=>{n.mesh.rotation.y=sphere.rotation.y});
    renderer.render(scene,camera);
  }
  anim();

  window.addEventListener('resize',()=>{
    const nW=canvas.offsetWidth,nH=canvas.offsetHeight;
    camera.aspect=nW/nH;camera.updateProjectionMatrix();
    renderer.setSize(nW,nH);
  });
})();

// =========== PARTICLES ===========
(function(){
  const c=document.createElement('canvas');
  c.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:1';
  document.getElementById('particles-js').appendChild(c);
  const ctx=c.getContext('2d');
  let W,H;
  function resize(){W=c.width=c.offsetWidth;H=c.height=c.offsetHeight}
  resize();window.addEventListener('resize',resize);
  const pts=Array.from({length:60},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*0.25,vy:(Math.random()-.5)*0.25,r:Math.random()*1.5+0.5}));
  function draw(){
    ctx.clearRect(0,0,W,H);
    pts.forEach(p=>{
      p.x=(p.x+p.vx+W)%W;p.y=(p.y+p.vy+H)%H;
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle='rgba(0,212,255,0.35)';ctx.fill();
    });
    pts.forEach((a,i)=>pts.slice(i+1).forEach(b=>{
      const d=Math.hypot(a.x-b.x,a.y-b.y);
      if(d<120){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=`rgba(0,212,255,${0.06*(1-d/120)})`;ctx.stroke()}
    }));
    requestAnimationFrame(draw);
  }
  draw();
})();

// =========== SCROLL REVEAL ===========
const obs=new IntersectionObserver(entries=>{
  entries.forEach((e,i)=>{
    if(e.isIntersecting){
      setTimeout(()=>e.target.classList.add('visible'),i*60);
      // Animate skill bars when about section visible
      if(e.target.closest('#about')){
        document.querySelectorAll('.bar-fill').forEach(b=>{
          b.style.width=b.dataset.w+'%';
        });
      }
    }
  });
},{threshold:0.08});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
</script>
</body>
</html>