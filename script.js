const OWNER="b1428046244",REPO="b1428046244.github.io",BRANCH="main",DIR="media";
const photoGrid=document.querySelector("#photo-grid"),videoGrid=document.querySelector("#video-grid");
const photoCount=document.querySelector("#photo-count"),videoCount=document.querySelector("#video-count"),totalCount=document.querySelector("#media-count");
const viewer=document.querySelector("#viewer"),viewerContent=document.querySelector("#viewer-content"),viewerCaption=document.querySelector("#viewer-caption");
const imageExt=/\\.(jpe?g|png|gif|webp|avif)$/i,videoExt=/\\.(mp4|webm|mov|m4v)$/i;
let media=[];
function mediaType(name){return imageExt.test(name)?"image":videoExt.test(name)?"video":null}
function cleanTitle(name){return name.replace(/\\.[^.]+$/,"").replace(/[-_]+/g," ")}
function showEmpty(grid,message){const empty=document.createElement("div");empty.className="empty-state";empty.textContent=message;grid.replaceChildren(empty)}
function makeCard(item){
 const card=document.createElement("article");card.className="media-card";card.tabIndex=0;card.setAttribute("role","button");card.setAttribute("aria-label","Open "+cleanTitle(item.name));
 const frame=document.createElement("div");frame.className="media-frame";
 if(item.type==="image"){const img=document.createElement("img");img.loading="lazy";img.decoding="async";img.src=item.url;img.alt=cleanTitle(item.name);frame.append(img)}
 else {const video=document.createElement("video");video.muted=true;video.playsInline=true;video.preload="metadata";video.src=item.url;frame.append(video);const play=document.createElement("span");play.className="play-indicator";play.textContent="▶";frame.append(play)}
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
 if(photos.length)photoGrid.replaceChildren(...photos.map(makeCard));else showEmpty(photoGrid,"No photographs yet. New images will appear here when added to the archive.");
 if(videos.length)videoGrid.replaceChildren(...videos.map(makeCard));else showEmpty(videoGrid,"No videos yet. New films will appear here when added to the archive.");
}
function openViewer(item){
 viewerContent.replaceChildren();
 let mediaElement;
 if(item.type==="image"){mediaElement=document.createElement("img");mediaElement.alt=cleanTitle(item.name)}
 else {mediaElement=document.createElement("video");mediaElement.controls=true;mediaElement.autoplay=true;mediaElement.playsInline=true}
 mediaElement.className="viewer-media";mediaElement.src=item.url;viewerContent.append(mediaElement);viewerCaption.textContent=cleanTitle(item.name);viewer.showModal()
}
function closeViewer(){viewer.close();viewerContent.replaceChildren()}
document.querySelector(".viewer-close").addEventListener("click",closeViewer);
viewer.addEventListener("click",e=>{if(e.target===viewer)closeViewer()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&viewer.open)closeViewer()});
async function loadMedia(){
 try{
  const response=await fetch("https://api.github.com/repos/"+OWNER+"/"+REPO+"/contents/"+DIR+"?ref="+BRANCH,{headers:{"Accept":"application/vnd.github+json"}});
  if(!response.ok)throw new Error("GitHub API returned "+response.status);
  const files=await response.json();
  media=files.filter(file=>file.type==="file"&&mediaType(file.name)&&file.download_url).map(file=>({name:file.name,url:file.download_url,type:mediaType(file.name)})).sort((a,b)=>a.name.localeCompare(b.name));
  render()
 }catch(error){
  totalCount.textContent="LIBRARY TEMPORARILY UNAVAILABLE";
  showEmpty(photoGrid,"The photo library could not load. Please refresh and try again.");
  showEmpty(videoGrid,"The video library could not load. Please refresh and try again.");
  console.error("Media library error:",error)
 }
}
loadMedia();