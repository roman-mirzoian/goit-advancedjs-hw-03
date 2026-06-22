import{a as p,S as g,i}from"./assets/vendor-CVWx-W0A.js";(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))o(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const l of t.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function r(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function o(e){if(e.ep)return;e.ep=!0;const t=r(e);fetch(e.href,t)}})();const m="56406660-84313175ec4b66240f3c52443",y="https://pixabay.com/api/";async function d(a){return(await p.get(y,{params:{key:m,q:a,image_type:"photo",orientation:"horizontal",safesearch:!0}})).data}const n=document.querySelector(".gallery"),c=document.querySelector(".loader"),h=new g(".gallery a",{captions:!0,captionsData:"alt",captionPosition:"bottom",captionDelay:250});function b(a){const s=a.map(({webformatURL:r,largeImageURL:o,tags:e,likes:t,views:l,comments:f,downloads:u})=>`
      <li class="gallery-item">
        <a class="gallery-link" href="${o}">
          <img class="gallery-image" src="${r}" alt="${e}" />
        </a>
        <ul class="gallery-info">
          <li class="gallery-info-item">
            <span class="gallery-info-label">Likes</span>
            <span class="gallery-info-value">${t}</span>
          </li>
          <li class="gallery-info-item">
            <span class="gallery-info-label">Views</span>
            <span class="gallery-info-value">${l}</span>
          </li>
          <li class="gallery-info-item">
            <span class="gallery-info-label">Comments</span>
            <span class="gallery-info-value">${f}</span>
          </li>
          <li class="gallery-info-item">
            <span class="gallery-info-label">Downloads</span>
            <span class="gallery-info-value">${u}</span>
          </li>
        </ul>
      </li>`).join("");n.insertAdjacentHTML("beforeend",s),h.refresh()}function L(){n.innerHTML=""}function v(){c.classList.add("is-visible")}function S(){c.classList.remove("is-visible")}const w=document.querySelector(".form");w.addEventListener("submit",q);function q(a){a.preventDefault();const s=a.currentTarget.elements["search-text"].value.trim();if(s===""){i.warning({title:"Caution",message:"Please enter a search query.",position:"topRight"});return}L(),v(),d(s).then(r=>{if(!r.hits||r.hits.length===0){i.error({title:"",message:"Sorry, there are no images matching your search query. Please, try again!",position:"topRight",backgroundColor:"#ef4040",messageColor:"#ffffff",theme:"dark"});return}b(r.hits)}).catch(r=>{i.error({title:"Error",message:`Something went wrong: ${r.message}`,position:"topRight"})}).finally(()=>{S()})}
//# sourceMappingURL=index.js.map
