import { useEffect, useState } from 'react';
import './App.css';

const brands = [
  ['Vaidam Health','Medical tourism','International & domestic patient acquisition','India','VH','https://www.vaidam.com/'],
  ['MediJourney','Medical tourism','International patient acquisition','India','MJ','https://medijourney.co.in/'],
  ['CancerRounds','Medical tourism','Oncology-focused patient acquisition','India','CR','https://cancerrounds.com/'],
  ['Lifeline Turkey','Medical tourism','International healthcare growth','Turkey','LT','https://www.lifelineturkey.com/'],
  ['Artemis Hospitals','Hospitals','Domestic & international marketing','India','AH'],
  ['Sarvodaya Hospital','Hospitals','International marketing','India','SH'],
  ['CARE Hospitals','Hospitals','International marketing','India','CH'],
  ['NU Hospitals','Hospitals','International marketing','Bengaluru, India','NU'],
  ['SSO Hospital','Hospitals','International marketing','India','SSO'],
  ['Everhope','Hospitals','Healthcare marketing','India','EH'],
  ['Vasan Eye Care','UAE','Healthcare marketing','Dubai, UAE','VE'],
  ['Medeor Hospital','UAE','Healthcare marketing','Dubai, UAE','MH'],
];
const skills = [
 ['01','Patient acquisition','International & domestic healthcare marketing, market selection, treatment-level targeting and multilingual campaign architecture.'],
 ['02','Paid media strategy','Google Search, Performance Max, Display, Meta Ads and Microsoft Ads. Budget allocation, bidding and scaling.'],
 ['03','Analytics & attribution','GA4, GTM, UTM governance, Microsoft Clarity and CRM-based lead analysis.'],
 ['04','Conversion optimisation','Landing page testing, conversion tracking, search-intent alignment and enquiry funnel improvements.'],
 ['05','AI & automation','Python, Google Ads API and Google Sheets workflows for efficient reporting and campaign operations.'],
 ['06','Team leadership','Paid media operations, performance reviews, budget planning and stakeholder coordination.'],
];
const cases = [
 {title:'Global patient acquisition',brand:'Vaidam Health',category:'Medical tourism',market:'Multi-country · Multilingual',challenge:'Reaching patients researching treatment abroad while balancing enquiry volume with relevance.',approach:'Segment campaigns by treatment, destination, language and intent. Review budgets, search terms and CRM lead quality.',measure:'Qualified enquiry share, cost per qualified lead and patient funnel progression.'},
 {title:'International healthcare growth',brand:'MediJourney',category:'Medical tourism',market:'India · International',challenge:'Aligning international healthcare enquiries with relevant hospitals and treatments.',approach:'Structure multilingual search campaigns and hospital or treatment landing pages; refine targeting based on enquiry feedback.',measure:'Lead relevance, cost per lead and qualified acquisition cost.'},
 {title:'Oncology-focused acquisition',brand:'CancerRounds',category:'Medical tourism',market:'International',challenge:'Capturing relevant cancer treatment enquiries while avoiding unrelated searches.',approach:'Build oncology-specific campaigns, review keywords and negatives, and optimise budget allocation with lead-quality feedback.',measure:'Oncology enquiry relevance and acquisition efficiency.'},
 {title:'Hospital marketing',brand:'Artemis Hospitals',category:'Hospitals',market:'Domestic · International',challenge:'Reaching both local patients and patients evaluating care in India.',approach:'Separate domestic and international targeting and align campaign messaging with patient intent.',measure:'Market-specific lead relevance and acquisition cost.'},
 {title:'CRM-led lead quality optimisation',brand:'Healthcare marketing',category:'Analytics',market:'CRM · Paid media',challenge:'Form submissions alone do not distinguish high-intent patient enquiries from irrelevant leads.',approach:'Compare CRM classifications with keyword and search-term data; refine negatives, targeting and budget priorities.',measure:'Good and medium lead share, irrelevant lead rate and cost per qualified lead.'},
 {title:'Conversion tracking & attribution',brand:'Healthcare marketing',category:'Analytics',market:'GTM · GA4',challenge:'Accurate conversion measurement across multiple landing pages and enquiry forms.',approach:'Validate success events, UTM parameters and conversion tags; connect campaign reporting with CRM feedback where available.',measure:'Successful event firing, data consistency and attribution coverage.'},
 {title:'Marketing reporting automation',brand:'Personal development project',category:'Analytics',market:'Python · Google Ads API',challenge:'Reduce repetitive reporting tasks and support faster campaign reviews.',approach:'Explore Python, API and Google Sheets-based reporting workflows.',measure:'In development — validate reporting accuracy and reliability before deployment.'},
];
const jobs=[
 ['Apr 2026 – Present','Performance Marketing Manager','Vaidam Health','Lead paid marketing strategy, team operations, budget planning, conversion measurement and international patient acquisition.'],
 ['Feb 2024 – Mar 2026','Paid Marketing Leadership','Vaidam Health','Progressed from Digital Marketing Executive to Team Lead and Assistant Manager. Managed domestic and international healthcare campaigns.'],
 ['Jan 2022 – Jan 2024','Digital Marketing Professional','Bizovate Interactive Solutions','Digital advertising, campaign operations and optimisation.'],
 ['Mar 2021 – Jan 2022','Digital Marketing','MV Interactive Solutions','Digital marketing experience.'],
];
const destinations=[['IN','India','🇮🇳'],['AE','United Arab Emirates','🇦🇪'],['TR','Turkey','🇹🇷'],['TH','Thailand','🇹🇭'],['DE','Germany','🇩🇪']];
const whatsappUrl = 'https://wa.me/919520526746?text=' + encodeURIComponent('Hi Anil, I came across your portfolio and would like to discuss a potential opportunity with you.');
const nav=[['Home','home'],['About Me','about'],['Experience','journey'],['Projects','work'],['Skills','expertise'],['Brands','brands'],['Contact','contact']];
const filters=['All','Medical tourism','Hospitals','UAE','Analytics'];
const copyrightYear=new Date().getFullYear();

function Heading({eyebrow,title,description}) {
 return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{description && <p>{description}</p>}</div>;
}
function Filter({items,value,onChange,label}) {
 return <div className="filter" role="group" aria-label={label}>{items.map(item=><button key={item} type="button" aria-pressed={value===item} onClick={()=>onChange(item)}>{item}</button>)}</div>;
}
export default function App(){
 const [theme,setTheme]=useState(()=>{try{return localStorage.getItem('portfolio-theme')==='light'?'light':'dark'}catch{return 'dark'}});
 const [menu,setMenu]=useState(false);
 const [activeSection,setActiveSection]=useState('home');
 const [scrollProgress,setScrollProgress]=useState(0);
 const [showBackToTop,setShowBackToTop]=useState(false);
 const [workFilter,setWorkFilter]=useState('All');
 const [brandFilter,setBrandFilter]=useState('All');
 const [sending,setSending]=useState(false);
 const [formStatus,setFormStatus]=useState({text:'',error:false});
 useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('portfolio-theme',theme)}catch{/* Optional storage */}},[theme]);
 useEffect(()=>{
  let frame=0;
  const update=()=>{
   frame=0;
   const height=document.documentElement.scrollHeight-window.innerHeight;
   const top=Math.max(0,window.scrollY);
   const progress=height>0?Math.min(1,top/height):0;
   setScrollProgress(progress);
   setShowBackToTop(top>400);
   const offset=(document.querySelector('.site-header')?.offsetHeight||76)+Math.min(120,window.innerHeight*.15);
   let active='home';
   for(const [,id] of nav){
    const section=document.getElementById(id);
    if(section&&section.getBoundingClientRect().top<=offset)active=id;
   }
   if(height>0&&top>=height-4)active='contact';
   setActiveSection(active);
  };
  const schedule=()=>{if(!frame)frame=window.requestAnimationFrame(update);};
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(schedule):null;
  observer?.observe(document.querySelector('main'));
  update();
  return ()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);observer?.disconnect();if(frame)window.cancelAnimationFrame(frame);};
 },[]);
 useEffect(()=>{
  if(!menu)return;
  const closeOnEscape=event=>{
   if(event.key==='Escape'){setMenu(false);document.querySelector('.menu-toggle')?.focus();}
  };
  document.addEventListener('keydown',closeOnEscape);
  return ()=>document.removeEventListener('keydown',closeOnEscape);
 },[menu]);
 async function sendMessage(event){
  event.preventDefault();
  const form=event.currentTarget;
  setSending(true);setFormStatus({text:'',error:false});
  try{
   const response=await fetch('https://formspree.io/f/moewegwo',{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
   if(!response.ok)throw new Error('Submission failed');
   form.reset();setFormStatus({text:'Thank you! Your message has been sent.',error:false});
  }catch{setFormStatus({text:'Your message could not be sent. Please retry or contact me by email.',error:true});}
  finally{setSending(false);}
 }
 return <>
 <a className="skip" href="#main">Skip to content</a>
 <header className="site-header"><div className="nav-wrap">
  <a className="wordmark" href="#home" onClick={()=>setMenu(false)}><span>Anil Sharma<small>HEALTHCARE GROWTH</small></span></a>
  <nav id="primary-navigation" className={menu?'nav-links open':'nav-links'} aria-label="Primary navigation">{nav.map(([name,id])=><a key={id} href={'#'+id} aria-current={activeSection===id?'location':undefined} onClick={()=>setMenu(false)}>{name}</a>)}</nav>
  <div className="nav-actions"><button type="button" className="theme" aria-label={theme==='dark'?'Switch to light mode':'Switch to dark mode'} onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?'☀':'☾'}</button><a href={whatsappUrl} className="button nav-contact" target="_blank" rel="noreferrer" aria-label="Let's talk on WhatsApp" onClick={()=>setMenu(false)}><span className="wa-symbol" aria-hidden="true">☎</span><span className="nav-contact-text">Let's talk</span><span className="nav-contact-arrow" aria-hidden="true">↗</span></a><button className="menu-toggle" type="button" aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu} aria-controls="primary-navigation" onClick={()=>setMenu(!menu)}>{menu?'×':'☰'}</button></div>
 </div></header>
 <aside className="scroll-rail" aria-label="Page navigation">
  <div className="scroll-track" role="progressbar" aria-label="Page scroll progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(scrollProgress*100)}><span style={{height:(scrollProgress*100)+'%'}}/></div>
  <nav className="scroll-stops" aria-label="Section shortcuts">{nav.map(([name,id])=><a key={id} href={'#'+id} title={name} aria-label={name} aria-current={activeSection===id?'location':undefined}><span aria-hidden="true"/></a>)}</nav>
 </aside>
 <main id="main">
  <section className="hero container" id="home">
   <div className="hero-copy"><h1>Anil <em>Sharma</em></h1><p className="hero-name">Healthcare Growth Strategist <span> / </span> Performance Marketing Manager</p><p className="lead"><strong>6+ years in digital marketing</strong>, with <strong>$10M+ in ad spend managed</strong> and experience consulting across <strong>24+ brands</strong>. I specialise in medical tourism and international patient acquisition, combining paid media, analytics and conversion optimisation to help healthcare brands attract qualified patient enquiries across global markets.</p><div className="actions"><a className="button primary" href="#work">Explore my work <span>↗</span></a><a className="button secondary" href="/Anil-Sharma-CV.pdf" download>Download CV <span>↓</span></a></div><a className="linkedin" href="https://www.linkedin.com/in/anil-sharma-1995anni/" target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a></div>
   <div className="portrait"><div className="photo-frame"><img src="/profile.jpg" alt="Anil Sharma" width="600" height="700"/><div className="photo-caption"><strong>Anil Sharma</strong><span>Medical tourism & growth strategy</span></div></div><div className="photo-tag"><strong>Global reach.</strong><span>Local insight.</span></div></div>
  </section>
  <div className="metrics-wrap"><div className="metrics container">{[['6+','Years in Digital Marketing'],['$10M+','Ad Spend Managed'],['24+','Brands Consulted']].map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></div>
  <section className="section container" id="about"><Heading eyebrow="About me" title="Performance with a purpose." description="Healthcare growth is about reaching the right patient, at the right moment, with the right information."/><div className="about-layout"><div className="about-copy"><p>I'm a Performance Marketing Manager specialising in medical tourism, patient acquisition and healthcare growth across India and international markets.</p><p>I combine paid media strategy, CRM insights, measurement and conversion optimisation to build campaigns that prioritise meaningful patient enquiries over vanity metrics.</p><p>My background in marketing and business management informs how I lead teams, allocate budgets and approach new market opportunities.</p></div><aside className="focus-card"><span className="eyebrow">My approach</span><h3>Acquisition is only the beginning.</h3><ol><li>Understand patient intent</li><li>Build market-specific campaigns</li><li>Measure real enquiry quality</li><li>Optimise and scale responsibly</li></ol></aside></div></section>
  <section className="section container" id="journey"><Heading eyebrow="Experience" title="Building expertise, step by step."/><div className="timeline">{jobs.map(([date,title,company,desc])=><article key={date}><div className="time-date">{date}</div><div className="time-content"><span className="time-company">{company}</span><h3>{title}</h3><p>{desc}</p></div></article>)}</div><div className="education"><span className="eyebrow">Education & training</span><div><strong>MBA · Marketing & HR</strong><span>Swami Vivekanand Subharti University</span></div><div><strong>Digital Marketing Training</strong><span>Promotion Paradise · Sep 2020 – Mar 2021</span></div></div></section>
  <section className="section work-section" id="work"><div className="container"><Heading eyebrow="Projects" title="Healthcare growth in practice." description="Explore the challenges, approaches and measurement frameworks behind my projects."/><Filter items={filters.filter(item=>cases.some(c=>c.category===item)||item==='All')} value={workFilter} onChange={setWorkFilter} label="Filter case studies"/><div className="cases">{cases.filter(c=>workFilter==='All'||c.category===workFilter).map(c=><details className="case-card" key={c.title}><summary><span className="case-label">{c.brand}<span className="case-category">{c.category}</span></span><h3>{c.title}</h3><span className="case-market">{c.market}</span><span className="expand" aria-hidden="true">+</span><span className="case-action"><span className="case-closed">View project approach</span><span className="case-open">Hide project details</span><span aria-hidden="true">↗</span></span></summary><div className="case-content">{[['Challenge',c.challenge],['Approach',c.approach],['Measurement',c.measure]].map(([title,desc])=><div key={title}><h4>{title}</h4><p>{desc}</p></div>)}<p className="disclosure">Campaign results are not publicly disclosed.</p></div></details>)}</div></div></section>
  <section className="section container" id="expertise"><Heading eyebrow="Skills & expertise" title="A complete growth toolkit." description="Strategy, execution and measurement across the patient acquisition journey."/><div className="expertise-grid">{skills.map(([num,title,desc])=><article className="skill-card" key={title}><span className="skill-index">{num}</span><h3>{title}</h3><p>{desc}</p></article>)}</div><div className="tools"><span>Platforms & tools</span>{['Google Ads','Meta Ads','Microsoft Ads','GA4','GTM','Clarity','CRM','Python'].map(x=><span key={x}>{x}</span>)}</div></section>
  <section className="section container" id="brands"><Heading eyebrow="Brands & projects" title="Healthcare across borders." description="Selected brands and projects I have worked on directly or through my professional roles."/><Filter items={filters.slice(0,4)} value={brandFilter} onChange={setBrandFilter} label="Filter healthcare brands"/><div className="brand-grid">{brands.filter(b=>brandFilter==='All'||b[1]===brandFilter).map(([name,,scope,place,initial,url])=><article className="brand-card" key={name}><div className="brand-icon" aria-hidden="true">{initial}</div><div><h3>{name}</h3><span className="brand-place">{place}</span><p>{scope}</p></div>{url&&<a className="brand-link" href={url} target="_blank" rel="noreferrer" aria-label={'Visit '+name}>↗</a>}</article>)}</div></section>
  <section className="market-section" id="markets"><div className="container"><Heading eyebrow="International patient acquisition" title="Medical tourism destinations." description="Marketing experience across treatment destinations where international patients travel for medical care."/><div className="destinations">{destinations.map(([code,name,flag])=><article key={code} className="destination-card"><span className="country-flag" aria-hidden="true">{flag}</span><h3>{name}</h3></article>)}</div></div></section>
  <section className="contact-section" id="contact"><div className="container contact-layout"><div><span className="eyebrow">Get in touch</span><h2>Let's build<br/> meaningful growth.</h2><p>For healthcare marketing, consulting and professional opportunities, let's connect.</p><div className="contact-list"><a href="mailto:adsanil360@gmail.com">Email <strong>adsanil360@gmail.com ↗</strong></a><a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp <strong>Start a conversation ↗</strong></a><a href="https://www.linkedin.com/in/anil-sharma-1995anni/" target="_blank" rel="noreferrer">LinkedIn <strong>Connect professionally ↗</strong></a></div></div><form onSubmit={sendMessage} className="contact-form"><h3>Send a message</h3><label>Your name<input name="name" placeholder="Full name" required autoComplete="name"/></label><label>Your email<input name="email" type="email" placeholder="name@company.com" required autoComplete="email"/></label><label>Subject<input name="subject" placeholder="Marketing opportunity" required/></label><label>Message<textarea name="message" rows="5" placeholder="How can I help?" minLength={10} required/></label><button type="submit" className="button primary" disabled={sending}>{sending?'Sending…':'Send message ↗'}</button><p className={formStatus.error?'form-status error':'form-status'} role="status" aria-live="polite">{formStatus.text}</p></form></div></section>
 </main>
 {showBackToTop&&<a className="back-to-top" href="#home" aria-label="Back to top" title="Back to top">↑</a>}
 <footer className="container"><span>© {copyrightYear} Anil Sharma · Gurugram, India</span><a href="https://github.com/anil893893-svg" target="_blank" rel="noreferrer">GitHub ↗</a><a href="#home">Back to top ↑</a></footer>
 </>;
}
