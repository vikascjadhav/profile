(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const l of n.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function i(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function r(o){if(o.ep)return;o.ep=!0;const n=i(o);fetch(o.href,n)}})();const R="modulepreload",I=function(e,a){return new URL(e,a).href},k={},A=function(a,i,r){let o=Promise.resolve();if(i&&i.length>0){let l=function(p){return Promise.all(p.map(u=>Promise.resolve(u).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};const d=document.getElementsByTagName("link"),g=document.querySelector("meta[property=csp-nonce]"),b=(g==null?void 0:g.nonce)||(g==null?void 0:g.getAttribute("nonce"));o=l(i.map(p=>{if(p=I(p,r),p in k)return;k[p]=!0;const u=p.endsWith(".css"),m=u?'[rel="stylesheet"]':"";if(!!r)for(let f=d.length-1;f>=0;f--){const w=d[f];if(w.href===p&&(!u||w.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${p}"]${m}`))return;const h=document.createElement("link");if(h.rel=u?"stylesheet":R,u||(h.as="script"),h.crossOrigin="",h.href=p,b&&h.setAttribute("nonce",b),document.head.appendChild(h),u)return new Promise((f,w)=>{h.addEventListener("load",f),h.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${p}`)))})}))}function n(l){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=l,window.dispatchEvent(d),!d.defaultPrevented)throw l}return o.then(l=>{for(const d of l||[])d.status==="rejected"&&n(d.reason);return a().catch(n)})},q=[],F=[{names:["Angular"],file:"angular.svg",darkFile:"angular-dark.svg",source:"https://angular.dev/press-kit",usage:"https://creativecommons.org/licenses/by/4.0/"},{names:["Python"],file:"python.svg",source:"https://www.python.org/community/logos/",usage:"https://www.python.org/psf/trademarks/"},{names:["React","React.js","ReactJS"],file:"react.svg",source:"https://commons.wikimedia.org/wiki/File:React-icon.svg",usage:"Public domain artwork per the source file's license note."},{names:["Kubernetes","K8s"],file:"kubernetes.svg",darkFile:"kubernetes-dark.svg",homepage:"https://kubernetes.io/",source:"https://github.com/cncf/artwork/tree/main/projects/kubernetes",usage:"https://www.linuxfoundation.org/legal/trademark-usage"},{names:["Istio"],file:"istio.svg",darkFile:"istio-dark.svg",homepage:"https://istio.io/",source:"https://github.com/cncf/artwork/tree/main/projects/istio",usage:"https://www.linuxfoundation.org/legal/trademark-usage"},{names:["OpenTelemetry","OTel"],file:"opentelemetry.svg",darkFile:"opentelemetry-dark.svg",homepage:"https://opentelemetry.io/",source:"https://github.com/cncf/artwork/tree/main/projects/opentelemetry",usage:"https://www.linuxfoundation.org/legal/trademark-usage"},{names:["Quarkus"],file:"quarkus.svg",darkFile:"quarkus-dark.svg",homepage:"https://quarkus.io/",source:"https://quarkus.io/brand/",usage:"https://www.commonhaus.org/policies/trademark-policy/#websites"},{names:["Kafka","Apache Kafka"],file:"apache-kafka.png",homepage:"https://kafka.apache.org/",source:"https://www.apache.org/logos/",usage:"https://www.apache.org/foundation/marks/"},{names:["Hadoop","Apache Hadoop"],file:"apache-hadoop.png",homepage:"https://hadoop.apache.org/",source:"https://www.apache.org/logos/",usage:"https://www.apache.org/foundation/marks/"},{names:["Apache Camel","Camel"],file:"apache-camel.png",homepage:"https://camel.apache.org/",source:"https://camel.apache.org/",usage:"https://www.apache.org/foundation/marks/"},{names:["HBase","Apache HBase"],file:"apache-hbase.svg",homepage:"https://hbase.apache.org/",source:"https://hbase.apache.org/",usage:"https://www.apache.org/foundation/marks/"}],O={company:q,technology:F},j=O,E=e=>e.trim().replace(/\s+/g," ").toLowerCase(),L=e=>new Map(e.flatMap(a=>a.names.map(i=>[E(i),a]))),T=L(j.company),_=L(j.technology);function B(e,a,i=!1){const r=(e==="company"?T:_).get(E(a));if(!r||r.homepage&&!i)return"";const o=(l,d)=>`<img class="${d}" src="./logos/${encodeURIComponent(l)}" alt="" width="20" height="20" loading="lazy">`,n=`<span class="brand-logo" aria-hidden="true">${o(r.file,r.darkFile?"logo-light":"")}${r.darkFile?o(r.darkFile,"logo-dark"):""}</span>`;return r.homepage?`<a href="${encodeURI(r.homepage)}" aria-label="Project homepage">${n}</a>`:n}var H={name:"Vikas Jadhav",title:"Engineering Leader",summary:"I lead engineering teams that build reliable software and modernize complex systems. My work spans platform engineering, cloud architecture, and applied AI.",links:[{label:"LinkedIn",url:"https://www.linkedin.com/in/vikascjadhav"},{label:"GitHub",url:"https://github.com/vikascjadhav"}],metrics:[],roles:[],projects:[],technologies:[],contexts:[],education:[],certifications:[],recognition:[],publications:[]};const t=H,M=document.querySelector("#app"),s=e=>e.replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),z="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8",V="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z";function K(e){const a=new URL(e).hostname;let i;if(a==="github.com"||a==="www.github.com")i=`<path fill="currentColor" d="${z}" />`;else if(a==="linkedin.com"||a.endsWith(".linkedin.com"))i=`<rect x="1" y="1" width="14" height="14" fill="#fff" /><path fill="#0a66c2" d="${V}" />`;else return"";return`<svg class="profile-link-icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">${i}</svg>`}const U=[["overview","Overview",!0],["experience","Experience",t.roles.length],["projects","Projects",t.projects.length],["technology","Technology",t.technologies.length],["credentials","Credentials",[t.education,t.certifications,t.recognition,t.publications].some(e=>e.length)]],G=U.filter(([,,e])=>e).map(([e,a])=>`<a href="#${e}">${a}</a>`).join(""),D=e=>`
  <article class="project-card" id="project-${e.id}">
    <p class="tag">${s(e.category)}</p>
    <h3>${s(e.title)}</h3>
    <p class="muted">${s(e.built)}</p>
    ${e.contribution?`<p><strong>My role</strong> ${s(e.contribution)}</p>`:""}
    ${e.outcome?`<p class="outcome">${s(e.outcome)}</p>`:""}
  </article>`,J=[...new Set(t.projects.map(e=>e.category))].sort(),$=t.projects.filter(e=>e.featured).slice(0,3),x=[["Education",t.education],["Certifications",t.certifications],["Recognition",t.recognition],["Publications",t.publications]];M.innerHTML=`
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="shell bar flex flex-wrap items-center justify-between gap-4">
      <a class="brand" href="#overview">${s(t.name)}</a>
      <nav aria-label="Profile sections" class="flex flex-wrap gap-x-5 gap-y-2">${G}</nav>
      <label class="theme-control"><span>Theme</span>
        <select id="theme"><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select>
      </label>
    </div>
  </header>
  <main class="shell" id="main">
    <section class="hero" id="overview">
      <div>
        <p class="eyebrow">${s(t.title)}</p>
        <h1>${s(t.name)}</h1>
        <p class="intro">${s(t.summary)}</p>
        ${t.location?`<p class="muted">${s(t.location)}</p>`:""}
        ${t.links.length?`<div class="flex flex-wrap gap-3">${t.links.map(e=>`<a class="button" href="${s(e.url)}" target="_blank" rel="noopener noreferrer">${K(e.url)}<span>${s(e.label)} ↗</span></a>`).join("")}</div>`:""}
      </div>
      ${t.metrics.length?`<dl class="metrics">${t.metrics.map(e=>`<div class="metric"><dt>${s(e.label)}</dt><dd>${s(e.value)}</dd>
        ${e.context?`<dd class="muted metric-context">${s(e.context)}</dd>`:""}</div>`).join("")}</dl>`:""}
    </section>
    ${$.length?`<section class="section" aria-labelledby="featured">
      <div class="section-head"><h2 id="featured">Selected work</h2><a class="text-link" href="#projects">All projects ↓</a></div>
      <div class="grid gap-x-8 gap-y-4 md:grid-cols-3">${$.map(e=>`
        <a class="featured" href="#project-${e.id}"><span class="tag">${s(e.category)}</span>
        <strong>${s(e.title)} <span aria-hidden="true">↗</span></strong>
        <span class="muted">${s(e.outcome??e.built)}</span></a>`).join("")}</div>
    </section>`:""}
    ${t.roles.length?`<section class="section" id="experience">
      <div class="section-head"><h2>Experience</h2></div>
      <div class="timeline">${t.roles.map((e,a)=>`
        <article class="role" id="role-${e.id}">
          <div><p class="eyebrow brand-label">${B("company",e.company)}${s(e.company)}</p><p class="period muted">${s(e.period)}</p></div>
          <div><h3>${s(e.title)}</h3>
          ${e.summary?`<p class="muted">${s(e.summary)}</p>`:""}
          ${e.highlights.length?`<details ${a===0?"open":""}><summary>Role highlights</summary>
            <ul>${e.highlights.map(i=>`<li>${s(i)}</li>`).join("")}</ul></details>`:""}</div>
        </article>`).join("")}</div>
    </section>`:""}
    ${t.projects.length?`<section class="section" id="projects">
      <div class="section-head"><h2>Projects</h2>
        <label class="theme-control"><span>Category</span><select id="project-filter"><option value="">All projects</option>
        ${J.map(e=>`<option>${s(e)}</option>`).join("")}</select></label></div>
      <div id="project-list" class="grid gap-x-8 gap-y-4 md:grid-cols-2">${t.projects.map(D).join("")}</div>
    </section>`:""}
    ${t.technologies.length?`<section class="section" id="technology">
      <div class="section-head"><h2>Technology explorer</h2></div>
      <div class="explorer">
        <div class="toolbar flex flex-wrap items-end gap-3">
          <label class="field">Search<input id="tech-search" type="search" placeholder="Search technologies"></label>
          <label class="field">Category<select id="tech-filter"><option value="">All categories</option></select></label>
          <div class="view-controls flex gap-2" role="group" aria-label="Technology view">
            <button type="button" id="view-list" aria-pressed="true">List</button>
            ${t.contexts.length?'<button type="button" id="view-graph" aria-pressed="false">Graph</button>':""}
          </div>
        </div>
        <div class="explorer-grid">
          <div>
            <div id="tech-list" class="tech-list" aria-label="Technologies"></div>
            <div id="graph-view" hidden><div id="graph" aria-hidden="true"></div>
              <p class="muted graph-help">Select a technology. Lines connect it to a documented project or role.</p>
              <button type="button" class="graph-reset" id="graph-reset">Fit graph</button>
            </div>
          </div>
          <aside id="tech-detail" class="inspector" aria-live="polite"></aside>
        </div>
      </div>
    </section>`:""}
    ${x.some(([,e])=>e.length)?`<section class="section" id="credentials">
      <div class="section-head"><h2>Credentials</h2></div>
      <div class="grid gap-x-8 gap-y-4 sm:grid-cols-2">${x.filter(([,e])=>e.length).map(([e,a])=>`<article class="credential"><h3>${e}</h3><ul>${a.map(i=>`<li>${s(i)}</li>`).join("")}</ul></article>`).join("")}</div>
    </section>`:""}
  </main>
  <footer class="shell footer flex flex-wrap justify-between gap-3"><span>${s(t.name)}</span>
    <div class="flex flex-wrap gap-3"><a href="./logos/credits.txt">Logo credits</a><a href="#overview">Back to top ↑</a></div>
  </footer>`;const P=matchMedia("(prefers-color-scheme: dark)"),v=document.querySelector("#theme");try{const e=localStorage.getItem("profile-theme");(e==="light"||e==="dark")&&(v.value=e)}catch{}function y(){document.documentElement.dataset.theme=v.value==="system"?P.matches?"dark":"light":v.value,document.dispatchEvent(new Event("profile-theme"))}v.addEventListener("change",()=>{try{localStorage.setItem("profile-theme",v.value)}catch{}y()});P.addEventListener("change",y);y();const c=document.querySelector("#project-filter");function S(){t.projects.forEach(e=>{document.getElementById("project-"+e.id).hidden=!!(c!=null&&c.value)&&c.value!==e.category})}c==null||c.addEventListener("change",S);function C(){var a;const e=t.projects.find(i=>location.hash==="#project-"+i.id);!e||!(c!=null&&c.value)||c.value===e.category||(c.value="",S(),(a=document.querySelector(location.hash))==null||a.scrollIntoView())}window.addEventListener("hashchange",C);C();t.technologies.length&&A(async()=>{const{setupTechnologyExplorer:e}=await import("./technology-DsGjCPP_.js");return{setupTechnologyExplorer:e}},[],import.meta.url).then(({setupTechnologyExplorer:e})=>e(t,s));export{A as _,B as b};
