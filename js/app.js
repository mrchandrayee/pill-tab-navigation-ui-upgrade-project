const basicItems=[...document.querySelectorAll(".basic-item")];
const premiumNav=document.querySelector("#premiumNav");
const premiumItems=[...premiumNav.querySelectorAll(".nav-item")];
const indicator=document.querySelector("#premiumIndicator");
const basicPanel=document.querySelector("#basicPanel");
const premiumPanel=document.querySelector("#premiumPanel");
const content={
 home:{icon:"⌂",title:"Home",basic:"Welcome to your dashboard.",premium:"Your premium workspace is ready."},
 profile:{icon:"♙",title:"Profile",basic:"View and update your profile.",premium:"Manage your personal information."},
 settings:{icon:"⚙",title:"Settings",basic:"Manage your preferences.",premium:"Customize your experience and preferences."}
};
function updatePanel(panel,key,premium=false){
 const item=content[key];
 panel.innerHTML=`<span class="panel-icon">${item.icon}</span><div><strong>${item.title}</strong><small>${premium?item.premium:item.basic}</small></div>${premium?'<span class="panel-arrow">›</span>':""}`;
}
function selectBasic(item){
 basicItems.forEach(button=>{
  const active=button===item;button.classList.toggle("active",active);button.setAttribute("aria-selected",String(active));
 });
 updatePanel(basicPanel,item.dataset.tab,false);
}
function move(item){
 const x=item.offsetLeft-9;
 indicator.style.setProperty("--indicator-x",`${x}px`);
 indicator.style.setProperty("--indicator-width",`${item.offsetWidth}px`);
}
function selectPremium(item){
 premiumItems.forEach(button=>{
  const active=button===item;button.classList.toggle("active",active);button.setAttribute("aria-selected",String(active));
 });
 updatePanel(premiumPanel,item.dataset.target,true);
 move(item);
}
basicItems.forEach(item=>item.addEventListener("click",()=>selectBasic(item)));
premiumItems.forEach(item=>item.addEventListener("click",()=>selectPremium(item)));
window.addEventListener("resize",()=>move(premiumItems.find(item=>item.classList.contains("active"))||premiumItems[0]));
window.addEventListener("load",()=>move(premiumItems[0]));
