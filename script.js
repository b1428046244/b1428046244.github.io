const data=window.ODD_CONTENT;
const dialog=document.querySelector("#story-dialog");
const date=new Date();document.querySelector("#today-date").textContent=date.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"}).toUpperCase();
const dayNumber=Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000);
let currentDaily=data.stories[((dayNumber%data.stories.length)+data.stories.length)%data.stories.length];
function openStory(story){
 document.querySelector("#modal-category").textContent=story.category.toUpperCase()+" / FIELD NOTE";
 document.querySelector("#modal-title").textContent=story.title;
 document.querySelector("#modal-body").innerHTML=story.body.map(p=>`<p>${p}</p>`).join("");
 document.querySelector("#modal-source").textContent=story.source||"Source note: add a reliable reference before publication.";
 dialog.showModal();
}
document.querySelector("#daily-symbol").textContent=currentDaily.symbol;
document.querySelector("#daily-category").textContent=currentDaily.category.toUpperCase();
document.querySelector("#daily-title").textContent=currentDaily.title;
document.querySelector("#daily-summary").textContent=currentDaily.summary;
document.querySelector("#daily-read").addEventListener("click",()=>openStory(currentDaily));
function renderStories(filter="All"){
 const list=filter==="All"?data.stories:data.stories.filter(s=>s.category===filter);
 document.querySelector("#story-grid").innerHTML=list.map(s=>`<article class="story-card"><div class="story-art" style="background:${s.color}"><span class="art-label">${s.category.toUpperCase()} / OI FILE</span><span class="symbol">${s.symbol}</span></div><div class="story-content"><div class="story-meta"><span>${s.category.toUpperCase()}</span><span>FIELD NOTE</span></div><h3>${s.title}</h3><p>${s.summary}</p><button data-story="${s.id}">READ THE DISCOVERY <b>↗</b></button></div></article>`).join("");
 document.querySelectorAll("[data-story]").forEach(b=>b.addEventListener("click",()=>openStory(data.stories.find(s=>s.id===b.dataset.story))));
}
renderStories();document.querySelector("#total-stories").textContent=String(data.stories.length).padStart(2,"0");
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelector(".filter.active").classList.remove("active");b.classList.add("active");renderStories(b.dataset.filter)}));
document.querySelector(".close").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
let quizIndex=0,answered=false;
function showQuiz(){answered=false;const q=data.quizzes[quizIndex%data.quizzes.length];document.querySelector("#quiz-count").textContent="ROUND "+String(quizIndex+1).padStart(2,"0");document.querySelector("#quiz-question").textContent=q.q;document.querySelector("#quiz-feedback").textContent="CHOOSE AN ANSWER TO REVEAL THE TRUTH.";document.querySelector("#quiz-options").innerHTML=q.options.map((o,i)=>`<button class="quiz-option" data-answer="${i}">${String.fromCharCode(65+i)}. ${o}</button>`).join("");document.querySelectorAll(".quiz-option").forEach(b=>b.addEventListener("click",()=>{if(answered)return;answered=true;const chosen=Number(b.dataset.answer);document.querySelectorAll(".quiz-option").forEach(x=>{x.disabled=true;if(Number(x.dataset.answer)===q.answer)x.classList.add("correct")});if(chosen!==q.answer)b.classList.add("wrong");document.querySelector("#quiz-feedback").textContent=(chosen===q.answer?"NICE SPOT. ":"NOT QUITE. ")+q.explain;}));}
showQuiz();document.querySelector("#new-quiz").addEventListener("click",()=>{quizIndex++;showQuiz()});
const menu=document.querySelector(".menu");menu.addEventListener("click",()=>document.querySelector(".header").classList.toggle("nav-open"));document.querySelectorAll(".header nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".header").classList.remove("nav-open")));
