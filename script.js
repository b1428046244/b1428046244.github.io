const OWNER="b1428046244",REPO="b1428046244.github.io",BRANCH="main",DIR="media";
const photoGrid=document.querySelector("#photo-grid"),videoGrid=document.querySelector("#video-grid");
const photoCount=document.querySelector("#photo-count"),videoCount=document.querySelector("#video-count"),totalCount=document.querySelector("#media-count");
const viewer=document.querySelector("#viewer"),viewerContent=document.querySelector("#viewer-content"),viewerCaption=document.querySelector("#viewer-caption");
const imageExt=/\.(jpe?g|png|gif|webp|avif)$/i,videoExt=/\.(mp4|webm|mov|m4v)$/i;
let media=[];
function mediaType(name){return imageExt.test(name)?"image":videoExt.test(name)?"video":null}
function cleanTitle(name){return name.replace(/\.[^.]+$/,"").replace(/[-_]+/g," ")}
function cdnUrl(name){return "https://cdn.jsdelivr.net/gh/"+OWNER+"/"+REPO+"@"+BRANCH+"/"+DIR+"/"+name.split("/").map(encodeURIComponent).join("/")}
function rawUrl(name){return "https://raw.githubusercontent.com/"+OWNER+"/"+REPO+"/"+BRANCH+"/"+DIR+"/"+name.split("/").map(encodeURIComponent).join("/")}
function showEmpty(grid,message){const empty=document.createElement("div");empty.className="empty-state";empty.textContent=message;grid.replaceChildren(empty)}
function setMediaSource(el,item){
 const primary=cdnUrl(item.name),fallback=rawUrl(item.name);
 el.src=primary;
 el.addEventListener("error",function retry(){el.removeEventListener("error",retry);if(el.src!==fallback)el.src=fallback;else{const card=el.closest(".media-card");if(card){card.classList.add("media-error");const note=document.createElement("p");note.className="media-error-note";note.textContent="This file could not be loaded. Please check the file format.";card.append(note)}}});
}
function makeCard(item){
 const card=document.createElement("article");card.className="media-card";card.tabIndex=0;card.setAttribute("role","button");card.setAttribute("aria-label","Open "+cleanTitle(item.name));
 const frame=document.createElement("div");frame.className="media-frame";
 if(item.type==="image"){const img=document.createElement("img");img.loading="lazy";img.decoding="async";img.alt=cleanTitle(item.name);setMediaSource(img,item);frame.append(img)}
 else {const video=document.createElement("video");video.muted=true;video.playsInline=true;video.preload="metadata";setMediaSource(video,item);frame.append(video);const play=document.createElement("span");play.className="play-indicator";play.textContent="▶";frame.append(play)}
 const info=document.createElement("div");info.className="media-info";
 const name=document.createElement("span");name.textContent=cleanTitle(item.name).toUpperCase();
 const kind=document.createElement("span");kind.textContent=item.type==="image"?"PHOTO":"VIDEO";
 info.append(name,kind);card.append(frame,info);
 const openCard=()=>openViewer(item);card.addEventListener("click",openCard);card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openCard()}});
 return card
}
function render(){
 const photos=media.filter(x=>x.type==="image"),videos=media.filter(x=>x.type==="video");
 photoCount.textContent=photos.length+" PHOTOS";videoCount.textContent=videos.length+" VIDEOS";totalCount.textContent=media.length+" ITEMS IN ARCHIVE";
 if(photos.length)photoGrid.replaceChildren(...photos.map(makeCard));else showEmpty(photoGrid,"No photographs yet. Upload JPG, PNG, GIF, WEBP or AVIF files to the media folder.");
 if(videos.length)videoGrid.replaceChildren(...videos.map(makeCard));else showEmpty(videoGrid,"No videos yet. Upload MP4, WEBM, MOV or M4V files to the media folder.");
}
function openViewer(item){
 viewerContent.replaceChildren();
 let mediaElement;
 if(item.type==="image"){mediaElement=document.createElement("img");mediaElement.alt=cleanTitle(item.name)}
 else {mediaElement=document.createElement("video");mediaElement.controls=true;mediaElement.autoplay=true;mediaElement.playsInline=true}
 mediaElement.className="viewer-media";setMediaSource(mediaElement,item);viewerContent.append(mediaElement);viewerCaption.textContent=cleanTitle(item.name);viewer.showModal()
}
function closeViewer(){viewer.close();viewerContent.replaceChildren()}
document.querySelector(".viewer-close").addEventListener("click",closeViewer);
viewer.addEventListener("click",e=>{if(e.target===viewer)closeViewer()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&viewer.open)closeViewer()});
async function getFilesFromGitHub(){
 const url="https://api.github.com/repos/"+OWNER+"/"+REPO+"/contents/"+DIR+"?ref="+BRANCH+"&_="+Date.now();
 const response=await fetch(url,{headers:{"Accept":"application/vnd.github+json"},cache:"no-store"});
 if(!response.ok)throw new Error("GitHub API: HTTP "+response.status);
 const files=await response.json();
 if(!Array.isArray(files))throw new Error("GitHub API returned an unexpected response");
 return files.filter(file=>file.type==="file").map(file=>file.name);
}
async function getFilesFromJsDelivr(){
 const response=await fetch("https://data.jsdelivr.com/v1/package/gh/"+OWNER+"/"+REPO+"@"+BRANCH+"/flat",{cache:"no-store"});
 if(!response.ok)throw new Error("CDN index: HTTP "+response.status);
 const files=await response.json();
 if(!Array.isArray(files))throw new Error("CDN index returned an unexpected response");
 return files.map(file=>file.name||"").filter(path=>path.startsWith(DIR+"/")).map(path=>path.slice(DIR.length+1));
}
const KNOWN_MEDIA=["0759e4ff7f5bdcc3dfa555b50d0157ec.jpg","42e08b960fede598a14ae1bffdfe4b4c.jpg","52adba76d887ede48aa291c8764bebf2.jpg","7f0c1ed2318c4ac27ecb9290bb586999.jpg","826d1664004bf47035acae6f7a13638e.jpg","ea51ee995a788c1197011a178097799d.mp4"];
async function loadMedia(){
 totalCount.textContent="LOADING MEDIA…";
 try{
  let names;
  try{names=await getFilesFromGitHub()}catch(firstError){
   console.warn(firstError);
   try{names=await getFilesFromJsDelivr()}catch(secondError){console.warn(secondError);names=KNOWN_MEDIA}
  }
  media=names.filter(name=>!name.includes("/")&&mediaType(name)).map(name=>({name,type:mediaType(name)})).sort((a,b)=>a.name.localeCompare(b.name));
  render();
  if(!media.length)totalCount.textContent="NO SUPPORTED MEDIA FILES FOUND";
 }catch(error){
  totalCount.textContent="MEDIA LIBRARY COULD NOT CONNECT";
  showEmpty(photoGrid,"The media list could not be reached. Please try again later.");
  showEmpty(videoGrid,"The media list could not be reached. Please try again later.");
  console.error("Media library error:",error);
 }
}
loadMedia();