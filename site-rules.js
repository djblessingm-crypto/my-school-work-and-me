/* My School Work and Me: calendar closure + learning streaks.
   Browser-only foundation. Cross-device parent monitoring requires Supabase. */
(()=> {
 const KEY="mswm_learning_days_v1", INCIDENTS="mswm_assessment_incidents_v1";
 const holidays={
  "2026-01-01":"New Year's Day","2026-03-21":"Human Rights Day","2026-04-03":"Good Friday","2026-04-06":"Family Day","2026-04-27":"Freedom Day","2026-05-01":"Workers' Day","2026-06-16":"Youth Day","2026-08-09":"National Women's Day","2026-08-10":"Public holiday (observed)","2026-09-24":"Heritage Day","2026-12-16":"Day of Reconciliation","2026-12-25":"Christmas Day","2026-12-26":"Day of Goodwill",
  "2027-01-01":"New Year's Day","2027-03-21":"Human Rights Day","2027-03-22":"Public holiday (observed)","2027-03-26":"Good Friday","2027-03-29":"Family Day","2027-04-27":"Freedom Day","2027-05-01":"Workers' Day","2027-06-16":"Youth Day","2027-08-09":"National Women's Day","2027-09-24":"Heritage Day","2027-12-16":"Day of Reconciliation","2027-12-25":"Christmas Day","2027-12-26":"Day of Goodwill","2027-12-27":"Public holiday (observed)"
 };
 const localDate=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Africa/Johannesburg",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
 const dateObj=s=>new Date(s+"T12:00:00+02:00"), day=s=>dateObj(s).getDay();
 const isWeekend=s=>[0,6].includes(day(s));
 const holidayName=s=>holidays[s]||null;
 const christmasClosed=s=>s>="2026-12-26"&&s<"2027-01-01";
 const closure= s=>holidayName(s)||christmasClosed(s);
 function current(){try{return JSON.parse(sessionStorage.getItem("familyUser")||"null")}catch{return null}}
 function profileKey(){let u=current();return u?.username||u?.name||"guest"}
 function allDays(){try{return JSON.parse(localStorage.getItem(KEY)||"{}")}catch{return {}}}
 function recordLearning(source="learning activity"){
   let u=current(); if(!u||u.role!=="student")return;
   let data=allDays(),id=profileKey();data[id]=data[id]||{};data[id][localDate()]={source,at:new Date().toISOString()};localStorage.setItem(KEY,JSON.stringify(data));renderStreak();
 }
 function streakFor(id){
   let days=allDays()[id]||{},today=localDate(),cursor=dateObj(today),active=0,longest=0,run=0;
   const recorded=Object.keys(days).sort();
   for(const d of recorded){if(!isWeekend(d)&&!closure(d)){run++;longest=Math.max(longest,run)}}
   let check=new Date(cursor);
   if(!days[today] && (isWeekend(today)||closure(today))) check.setDate(check.getDate()-1);
   if(!days[today] && !isWeekend(today)&&!closure(today)) check.setDate(check.getDate()-1);
   for(let i=0;i<370;i++){
     const s=new Intl.DateTimeFormat("en-CA",{timeZone:"Africa/Johannesburg",year:"numeric",month:"2-digit",day:"2-digit"}).format(check);
     if(isWeekend(s)||closure(s)){check.setDate(check.getDate()-1);continue}
     if(days[s]){active++;check.setDate(check.getDate()-1);continue}
     break;
   }
   return {current:active,longest,total:recorded.filter(d=>!isWeekend(d)&&!closure(d)).length,days};
 }
 function renderStreak(){
   let u=current(),el=document.getElementById("streakSummary");if(!el||!u)return;
   if(u.role==="parent"){
     let accounts={};try{accounts=JSON.parse(localStorage.getItem("familyAccounts")||"{}")}catch{};let students=Object.values(accounts.students||{});el.innerHTML=["Blessing","Bethel"].map(n=>{let s=students.find(x=>(x.name||"").toLowerCase()===n.toLowerCase());let v=streakFor(s?.username||n.toLowerCase());return '<article class="list"><b>'+n+'</b><p>Current: '+v.current+' • Longest: '+v.longest+' • Learning days: '+v.total+'</p></article>'}).join("");
     return;
   }
   let v=streakFor(profileKey());el.innerHTML='<b>'+v.current+' learning-day streak</b><p>Longest: '+v.longest+' • Total learning days: '+v.total+'</p><small>Weekends and public holidays do not break your streak.</small>';
 }
 function addIncident(subject,reason){
   let list=[];try{list=JSON.parse(localStorage.getItem(INCIDENTS)||"[]")}catch{}
   const u=current();list.push({id:crypto.randomUUID(),student:u?.name||"Student",username:u?.username||"",subject,reason,status:"awaiting-parent-review",at:new Date().toISOString()});
   localStorage.setItem(INCIDENTS,JSON.stringify(list));
 }
 function renderIncidents(){
   const box=document.getElementById("assessmentIncidents");if(!box)return;
   let list=[];try{list=JSON.parse(localStorage.getItem(INCIDENTS)||"[]")}catch{}
   box.innerHTML=list.length?list.slice().reverse().map(x=>'<article class="list"><b>'+x.student+' • '+x.subject+'</b><p>'+x.reason+' • '+new Date(x.at).toLocaleString()+'</p><p>Status: '+x.status+'</p>'+(x.status==="awaiting-parent-review"?'<button class="btn" data-approve="'+x.id+'">Approve restart</button> <button class="btn secondary" data-review="'+x.id+'">Keep for review</button>':'')+'</article>').join(""):"<p>No assessment incidents to review.</p>";
   box.querySelectorAll("[data-approve]").forEach(b=>b.onclick=()=>decide(b.dataset.approve,"restart-approved"));
   box.querySelectorAll("[data-review]").forEach(b=>b.onclick=()=>decide(b.dataset.review,"reviewed"));
 }
 function decide(id,status){let list=JSON.parse(localStorage.getItem(INCIDENTS)||"[]");let x=list.find(v=>v.id===id);if(x){x.status=status;x.reviewedAt=new Date().toISOString();if(status==="restart-approved"){let all=JSON.parse(localStorage.getItem("weeklyTestResults")||"{}");let d=new Date(),y=d.getFullYear(),start=new Date(y,0,1),w=Math.ceil((((d-start)/86400000)+start.getDay()+1)/7),wk=y+"-W"+String(w).padStart(2,"0");if(all[wk])delete all[wk][x.subject];localStorage.setItem("weeklyTestResults",JSON.stringify(all));}localStorage.setItem(INCIDENTS,JSON.stringify(list));renderIncidents()}}
 function closureScreen(){
   const s=localDate(),reason=holidayName(s)|| (christmasClosed(s)?"Christmas holiday closure":null);
   if(!reason)return;
   document.body.innerHTML='<main style="min-height:100vh;display:grid;place-items:center;padding:24px;background:#102c57;color:white;font-family:Arial"><section style="max-width:650px;background:white;color:#172943;padding:38px;border-radius:26px;text-align:center"><p style="letter-spacing:2px;color:#1e5bbd;font-weight:bold">MY SCHOOL WORK AND ME</p><h1>We are closed today</h1><h2>'+reason+'</h2><p>Our learning website is taking a holiday break today. It will reopen when the closure ends. Your saved work remains on this device.</p><p><b>Thank you for understanding.</b></p></section></main>';
 }
 window.MSWM={recordLearning,streakFor,addIncident,renderIncidents};
 document.addEventListener("DOMContentLoaded",()=>{closureScreen();renderStreak();renderIncidents()});
})();