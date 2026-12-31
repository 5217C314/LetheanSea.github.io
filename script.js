const root=document.documentElement,theme=document.querySelector('#theme');let t=localStorage.getItem('lethean-theme');if(t==='light'||t==='dark')root.dataset.theme=t;function sync(){theme.textContent=root.dataset.theme==='light'?'☾ 切换黑夜':'☼ 切换白天';document.querySelector('meta[name=theme-color]').content=root.dataset.theme==='light'?'#eff2e9':'#0d1724'}sync();theme.onclick=()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';localStorage.setItem('lethean-theme',root.dataset.theme);sync()};function page(id){document.querySelectorAll('.page').forEach(x=>x.classList.toggle('active',x.id===id));scrollTo({top:0,behavior:'smooth'})}document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>page(b.dataset.page));document.querySelectorAll('[data-home]').forEach(b=>b.onclick=()=>page('home'));const data=[["01 / MEMORY", "失忆 / 好像忘记了一些东西", ["如果有人与你交谈，而你暂时不知道如何回应，可以礼貌地表示自己不舒服，需要一点时间或空间。", "暂时不要在信息不清楚时作出重要承诺或决定。可以说「我需要确认一下，之后再答复」。", "如果你们有共同使用的想象空间或内部约定，可以把它当作自我安定和回忆线索；它不能保证联系到某位支持者。", "查看你们事先约定、且你有权限查看的个人资料索引。确认来源和更新时间；不确定的内容先不要当作事实。", "照顾基本需要：在安全环境里休息、规律进食饮水。如果困惑持续或影响日常生活，联系可信任的人或专业人员。"]], ["02 / DISSOCIATION-LIKE FEELING", "解离感 / 周围很不真实、身体发飘", ["先找一个安全、稳定的地方坐下休息。提醒自己：此刻可以先不处理复杂任务。", "用温和的感官信息帮助自己注意当下：看看周围物品，触摸身边安全的材质，留意环境里的声音。", "如果熟悉的气味能让你感到安定，可以使用平时安全使用的物品；不要为了获得强烈感觉而刺激或伤害自己。", "不必逼自己立刻学习、工作或解释发生了什么。若这种状态反复出现或令人害怕，寻求可信任的现实支持和专业评估。"]], ["03 / OVERLOAD", "过载 / 周围很吵、很亮，感到恐慌", ["如果条件允许，暂时离开嘈杂或过亮的环境，去一个安全、安静且有人可以找到你的地方。", "可以使用自己熟悉、舒适的降噪方式，例如耳塞或轻柔的音乐；注意周围交通和环境安全。", "把脑中杂乱的事情写下来，先不急着判断或解决。压力很高时，思绪可能变得混乱，这不代表你必须立刻采取行动。", "给自己一点恢复时间；如果无法缓解，联系可信任的人陪伴。"]], ["04 / ANXIETY", "焦虑 / 胸闷、气短、心悸", ["如果你遇到自称「娜维塔」的内部支持角色，可以把这个名字当作你们约定的识别线索；现实中的身份需要通过可靠方式确认，不要仅凭外貌或自称交付隐私、财物或控制权。", "尝试 5-4-3-2-1 接地法：说出 5 件看见的事、4 件能触摸的事、3 种听见的声音、2 种闻到的气味、1 种尝到的味道。", "让呼吸自然放慢，不必强迫自己深吸气；可以轻轻延长呼气。", "去一个安全、舒适的地方休息。如果胸痛、呼吸困难、晕厥或症状严重/新发，请及时寻求医疗帮助。"]], ["05 / IMMEDIATE SAFETY", "自伤风险 / 非常难受，担心自己会伤害自己", ["如果你们约定的粉发支持角色出现，可以把她视为提醒自己暂停、接受帮助的信号；同时请联系现实中可信任的人，不要只依赖内部角色。", "尽快到有可信任的人陪伴、相对安全的地方。请身边的人协助降低周围风险，并陪你联系专业支持。", "直接告诉可信任的人：「我现在担心自己会伤害自己，我需要你陪着我并帮我获得支持。」不必独自处理，也不必为求助感到羞耻。", "如果你觉得自己可能马上采取行动，或无法保证安全，请立即联系当地紧急服务或前往急诊。不要独处等待情况自行过去。"]]];const wrap=document.querySelector('#accordions');data.forEach(([tag,title,items])=>{const a=document.createElement('article');a.className='accordion';const head=document.createElement('button');head.className='acc-head';head.setAttribute('aria-expanded','false');const q=document.createElement('span');q.className='q';q.textContent='?';const label=document.createElement('span');const small=document.createElement('small');small.textContent=tag;const b=document.createElement('b');b.textContent=title;label.append(small,b);const plus=document.createElement('i');plus.textContent='＋';head.append(q,label,plus);const body=document.createElement('div');body.className='acc-body';const ol=document.createElement('ol');items.forEach(s=>{const li=document.createElement('li');li.textContent=s;ol.append(li)});body.append(ol);if(tag.startsWith('05')){const note=document.createElement('p');note.className='risk';note.textContent='这一栏不是自助挑战。优先获得现实中的陪伴和紧急支持。';body.append(note)}head.onclick=()=>{const open=a.classList.toggle('open');head.setAttribute('aria-expanded',String(open))};a.append(head,body);wrap.append(a)});
// 成员档案：资料统一从 members.js 读取，修改成员信息时不必编辑本文件。
const memberArea=document.querySelector('#member-area');
const memberGrid=document.querySelector('#member-grid');
const memberDetail=document.querySelector('#member-detail');
function renderMembers(){
  const members=window.LETHEAN_MEMBERS||[];
  memberGrid.innerHTML='';
  members.forEach((m,i)=>{
    const card=document.createElement('button');
    card.className='member-card';
    const name=document.createElement('b'); name.textContent=m.name||'未命名成员';
    const role=document.createElement('small'); role.textContent=m.role||'成员';
    const intro=document.createElement('p'); intro.textContent=m.intro||'暂无介绍。';
    card.append(name,role,intro);
    card.onclick=()=>showMember(m);
    memberGrid.append(card);
  });
  if(!members.length) memberGrid.textContent='暂时还没有公开的成员介绍。';
}
function showMember(m){
  memberDetail.hidden=false;
  memberDetail.innerHTML='';
  const h=document.createElement('h4'); h.textContent=m.name||'未命名成员';
  const alias=document.createElement('p'); alias.textContent=m.alias||'';
  const intro=document.createElement('p'); intro.textContent=m.intro||'';
  const tags=document.createElement('div'); tags.className='member-tags';
  (Array.isArray(m.likes)?m.likes:[]).forEach(x=>{const tag=document.createElement('span');tag.textContent=x;tags.append(tag)});
  const note=document.createElement('p'); note.textContent=m.note||'';
  memberDetail.append(h,alias,intro,tags,note);
  memberDetail.scrollIntoView({behavior:'smooth',block:'nearest'});
}
document.querySelector('#open-members')?.addEventListener('click',()=>{
  renderMembers(); memberArea.hidden=false; memberArea.scrollIntoView({behavior:'smooth',block:'start'});
});
document.querySelector('#close-members')?.addEventListener('click',()=>{
  memberArea.hidden=true; memberDetail.hidden=true;
});
