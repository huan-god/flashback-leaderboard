(()=>{function yn(e,t,a){let n=document.createElement("dialog"),r=t?"Select the game screen":"框选游戏画面";n.className="proof-crop",n.setAttribute("aria-label",r),n.innerHTML=`
    <h3>${r}</h3>
    <p>${t?"Drag a box or tap two opposite corners around the whole results screen. This only affects recognition. The full screenshot will be submitted.":"拖动框选，或依次点两个对角。请保留完整结算画面。选区只用于识别，投稿仍使用整张截图。"}</p>
    <canvas tabindex="0" aria-label="${t?"Arrow keys move the box. Shift and arrows resize it.":"方向键移动选区，Shift 加方向键调整大小。"}"></canvas>
    <p class="crop-size" role="status"></p>
    <div class="crop-actions">
      <button type="button" class="text-link-btn" data-full>${t?"Full image":"恢复全图"}</button>
      <button type="button" class="outline-btn" data-cancel>${t?"Cancel":"取消"}</button>
      <button type="button" class="copper-btn" data-read>${t?"Read again":"重新识别"}</button>
    </div>`;let c=n.querySelector("canvas"),l=c.getContext("2d"),p=n.querySelector("[data-read]"),u=e.naturalWidth,m=e.naturalHeight,b=Math.min(1,1600/Math.max(u,m));c.width=Math.max(1,Math.round(u*b)),c.height=Math.max(1,Math.round(m*b));let d={x:0,y:0,w:1,h:1},f={...d},h=null,y=null,$=!1,v=x=>Math.min(1,Math.max(0,x));function S(x){let g=c.getBoundingClientRect();return{x:v((x.clientX-g.left)/g.width),y:v((x.clientY-g.top)/g.height)}}function C(){let x=c.width,g=c.height,_=x*f.x,T=g*f.y,L=x*f.w,z=g*f.h;l.drawImage(e,0,0,x,g),l.fillStyle="rgba(0,0,0,.64)",l.beginPath(),l.rect(0,0,x,g),l.rect(_,T,L,z),l.fill("evenodd"),l.strokeStyle="#ffe2a5",l.lineWidth=Math.max(2,x/320),l.strokeRect(_,T,L,z);let H=Math.round(u*f.w),B=Math.round(m*f.h);p.disabled=Math.min(H,B)<140||Math.max(H,B)<280,n.querySelector(".crop-size").textContent=p.disabled?t?"Select a larger area or tap the opposite corner.":"请扩大选区，或点击另一个对角。":H+" × "+B+" px"}function E(x){let{x:g,y:_}=S(x);f={x:Math.min(g,h.x),y:Math.min(_,h.y),w:Math.abs(g-h.x),h:Math.abs(_-h.y)},C()}c.onpointerdown=x=>{y!==null||x.button!==0||(y=x.pointerId,c.setPointerCapture(y),$=!!h,h||=S(x),E(x))},c.onpointermove=x=>{y===x.pointerId&&E(x)},c.onpointerup=x=>{y===x.pointerId&&(E(x),y=null,($||Math.max(f.w,f.h)>.03)&&(h=null))},c.onpointercancel=()=>{y=h=null},c.onkeydown=x=>{let g=x.altKey?.002:.02,_={ArrowLeft:[-g,0],ArrowRight:[g,0],ArrowUp:[0,-g],ArrowDown:[0,g]}[x.key];_&&(x.preventDefault(),h=null,x.shiftKey?(f.w=Math.min(1-f.x,Math.max(.05,f.w+_[0])),f.h=Math.min(1-f.y,Math.max(.05,f.h+_[1]))):(f.x=Math.min(1-f.w,v(f.x+_[0])),f.y=Math.min(1-f.h,v(f.y+_[1]))),C())},n.onkeydown=x=>x.stopPropagation(),n.querySelector("[data-full]").onclick=()=>{f={...d},h=null,C()},n.querySelector("[data-cancel]").onclick=()=>n.close(),n.onclose=()=>n.remove(),p.onclick=()=>{n.close(),a(f.w===1&&f.h===1?null:f)},document.body.append(n),C(),typeof n.showModal=="function"?n.showModal():(n.setAttribute("open",""),n.close=()=>n.remove())}var $n="r1999-lang",_a=null;function Xe(e){let t=String(e??"").trim().toLowerCase();return t?t==="zh"||t.startsWith("zh-")||t==="cn"||t==="zh_cn"?"zh":t==="en"||t.startsWith("en-")?"en":null:null}function Sn(e){if(!(typeof document>"u"))try{document.documentElement&&(document.documentElement.lang=e==="zh"?"zh-CN":"en"),document.body&&(document.body.dataset.lang=e)}catch{}}function hr(){if(typeof location>"u")return null;try{let e=new URLSearchParams(location.search||""),t=Xe(e.get("lang"));if(t)return t}catch{}return null}function gr(){if(typeof window>"u")return null;try{return Xe(window.localStorage?.getItem($n))}catch{return null}}function yr(){if(typeof navigator>"u")return null;let e=Array.isArray(navigator.languages)&&navigator.languages.length?navigator.languages:[navigator.language];for(let t of e){let a=Xe(t);if(a)return a}return null}function vn(e){return String(e??"").trim().toLowerCase()==="auto"?yr()||"zh":Xe(e)}function us(){let e=hr(),t=gr(),a=typeof document<"u"?vn(document.documentElement?.dataset?.defaultLang):null,n=vn(globalThis.LEADERBOARD_CONFIG?.defaultLang),r=e||t||a||n||"zh";return _a=r,Sn(r),r}function A(){return _a||us()}function wn(e){let t=Xe(e)||"zh";if(_a=t,typeof window<"u")try{window.localStorage?.setItem($n,t)}catch{}return Sn(t),t}function R(e=A()){return(Xe(e)||A())==="en"}var ds={en:{brandTitleMane:"Mane's Bulletin · Global Archive",brandTitleFb:"Focused Flashback · Speedrun Archive",brandSub:"REVERSE: 1999 · COMMUNITY LEADERBOARD",statusSyncing:"Syncing Archive…",emptyTitleLoading:"Syncing live leaderboard…",offlineSyncFail:"Unable to reach live archive. Check network or retry.",btnSyncLive:"Sync Live",langToggleAria:"Switch language between English and Chinese"},zh:{brandTitleMane:"鬃毛邮报 · 调查总榜",brandTitleFb:"焦点闪回 · 纪录档案",brandSub:"REVERSE: 1999 · COMMUNITY ARCHIVE",statusSyncing:"同步档案库…",emptyTitleLoading:"正在同步最新榜单数据…",offlineSyncFail:"实时数据库暂时无法连接，请检查网络或点击同步。",btnSyncLive:"同步在线库",langToggleAria:"切换中英文界面"}},wa={en:{...ds.en},zh:{...ds.zh}};function _n(e,t){let a=Xe(e);!a||!t||typeof t!="object"||Object.assign(wa[a],t)}function o(e,t={},a=A()){let n=Xe(a)||A();if(n==="en"&&t&&typeof t=="object"){if((e==="roundsFull"||e==="turnsUnit")&&t.n!==void 0&&Number(t.n)===1)return"1 Round";if(e==="countUnit"&&t.n!==void 0&&Number(t.n)===1)return"1 entry";if(e==="rowResCodesCount"&&t.n!==void 0&&Number(t.n)===1)return"1 Res Code";if(e==="totalsBreakdownSummary"&&t.count!==void 0&&Number(t.count)===1)return"1 boss tallied";if(e==="dailyCountFoot"&&t.n!==void 0&&Number(t.n)===1)return`1 approved record on ${t.date??"{date}"}`;if(e==="playersExpandRecords"&&t.n!==void 0&&Number(t.n)===1)return"View 1 held record ▾";if(e==="posterCopyAllRes"&&t.n!==void 0&&Number(t.n)===1)return"Copy Resonance Code (1)";if(e==="posterCopiedAllRes"&&t.n!==void 0&&Number(t.n)===1)return"Copied 1 Resonance Code."}let r=wa[n]?.[e]??ds[n]?.[e]??wa.zh?.[e]??wa.en?.[e]??e;return typeof r!="string"||!t||typeof t!="object"?r:r.replace(/\{([a-zA-Z0-9_]+)\}/g,(c,l)=>t[l]!==void 0&&t[l]!==null?String(t[l]):c)}function Ce(e,t=A()){return R(t)?Number(e)===1?"1 Round":`${e} Rounds`:`${e} 回合`}function re(e,t=A()){return R(t)?Number(e)===1?"1 entry":`${e} entries`:`${e} 条`}function kn(e,t=A()){return R(t)?Number(e)===1?"1 boss":`${e} bosses`:`${e} 图`}var ka=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function ms(e){if(!e)return null;let t=e instanceof Date?e:new Date(e);return Number.isNaN(t.getTime())?null:t}function Je(e){return String(e).padStart(2,"0")}function he(e,t=A()){if(e==null||e==="")return"—";let a=R(t)?"en-US":"zh-CN";if(typeof e=="bigint")return e.toLocaleString(a);let n=String(e).replace(/,/g,"").trim();if(!n)return"—";if(/^-?\d+$/.test(n))try{return BigInt(n).toLocaleString(a)}catch{return Number(n).toLocaleString(a)}let r=Number(n);return Number.isFinite(r)?r.toLocaleString(a):n}function ct(e,t=A()){if(e==null||e==="")return"—";let a=Number(typeof e=="bigint"?e:String(e).replace(/,/g,"").trim());if(!Number.isFinite(a))return"—";let n=Math.abs(a),r=(c,l)=>c.toFixed(l).replace(/\.0+$/,"").replace(/(\.\d*[1-9])0+$/,"$1");return R(t)?n>=1e9?`${r(a/1e9,2)}B`:n>=1e6?`${r(a/1e6,n>=1e7?1:2)}M`:n>=1e3?`${r(a/1e3,n>=1e5?0:1)}K`:he(a,"en"):n>=1e8?`${r(a/1e8,2)}亿`:n>=1e4?`${r(a/1e4,n>=1e6?0:1)}万`:he(a,"zh")}function ve(e,t=A()){let a=ms(e);if(!a)return"—";let n=a.getFullYear(),r=a.getMonth(),c=a.getDate(),l=Je(a.getHours()),p=Je(a.getMinutes());return R(t)?`${ka[r]} ${c}, ${n}, ${l}:${p}`:`${n}-${Je(r+1)}-${Je(c)} ${l}:${p}`}function fs(e,t=A()){let a=ms(e);if(!a)return"—";let n=a.getMonth(),r=a.getDate();return R(t)?`${ka[n]} ${r}`:`${Je(n+1)}/${Je(r)}`}function Ut(e,t=A()){let a=ms(e);if(!a)return"—";let n=a.getMonth(),r=a.getDate(),c=Je(a.getHours()),l=Je(a.getMinutes());return R(t)?`${ka[n]} ${r}, ${c}:${l}`:`${n+1}月${r}日 ${c}:${l}`}function ne(e,t=A()){let a=String(e??"").trim().toLowerCase();return R(t)?a==="zero"||a==="p0"?"All P0":a==="max"||a==="p5"?"Max Portray (P5)":a==="all"||a===""?"All Divisions":String(e??""):a==="zero"||a==="p0"?"全 0 塑造":a==="max"||a==="p5"?"全满塑造":a==="all"||a===""?"全部塑造":String(e??"")}function De(e,t=A()){let a=String(e??"").trim().toLowerCase();return R(t)?a==="zero"||a==="p0"?"P0":a==="max"||a==="p5"?"P5":a==="all"||a===""?"All":String(e??""):a==="zero"||a==="p0"?"全0塑":a==="max"||a==="p5"?"满塑":a==="all"||a===""?"全部":String(e??"")}function ge(e,t=A()){let a=String(e??"").trim().toLowerCase();return R(t)?a==="new"||a==="collector"?"Collector's Edition":a==="rerun"||a==="gallery"?"Anomaly Gallery":a==="all"||a===""?"All Editions":String(e??""):a==="new"||a==="collector"?"鉴藏者特版":a==="rerun"||a==="gallery"?"怪相档案":a==="all"||a===""?"全部分区":String(e??"")}function Re(e,t=A()){let a=String(e??"").trim().toLowerCase(),n={beast:{en:"Beast",zh:"兽"},plant:{en:"Plant",zh:"木"},star:{en:"Star",zh:"星"},mineral:{en:"Mineral",zh:"岩"},spirit:{en:"Spirit",zh:"灵"},intellect:{en:"Intellect",zh:"智"},mineral_star:{en:"Mineral / Star",zh:"岩/星"},unknown:{en:"Arcanist",zh:"秘"}},r=n[a]||n.unknown;return R(t)?r.en:r.zh}function bs(e,t=A()){let a=String(e??"").trim().toLowerCase(),r={pending:{en:"Pending",zh:"待审核"},approved:{en:"Approved",zh:"已通过"},rejected:{en:"Rejected",zh:"已拒绝"},removed:{en:"Removed",zh:"已移除"},historical:{en:"Historical",zh:"历史档案"}}[a];return r?R(t)?r.en:r.zh:String(e??"")}function ps(e){return String(e??"").replace(/(\d{1,2})\/(\d{1,2})/g,(t,a,n)=>{let r=Number(a)-1,c=Number(n);return r>=0&&r<12&&c>=1&&c<=31?`${ka[r]} ${c}`:`${a}/${n}`}).replace(/[–—-]/g," – ").replace(/\s{2,}/g," ").trim()}function Ee(e,t=A()){if(!e)return R(t)?"Focused Flashback":"焦点闪回";let a=typeof e=="string"?e:String(e.label||e.code||""),n=typeof e=="object"?String(e.code||""):"";if(!R(t))return a||n;let r=a.match(/([0-9]+\.[0-9]+|S\d+)?\s*[·.\-]?\s*第\s*(\d+)\s*期\s*(?:[（(]([^）)]+)[）)])?/i);if(r){let l=r[1]||n,p=r[2],u=r[3]?` (${ps(r[3])})`:"";return`${l?`v${l.replace(/^v/i,"")} · `:""}Cycle ${p}${u}`}let c=a.replace(/第\s*(\d+)\s*期/g,"Cycle $1").replace(/焦点闪回/g,"Focused Flashback").replace(/（/g," (").replace(/）/g,")").replace(/(\d{1,2}\/\d{1,2}\s*[–—-]\s*\d{1,2}\/\d{1,2})/g,l=>ps(l)).replace(/\s+/g," ").trim();return/[\u4e00-\u9fff]/.test(c)?n?`v${n.replace(/^v/i,"")} · Focused Flashback`:"Focused Flashback":c||(n?`v${n.replace(/^v/i,"")}`:"Focused Flashback")}var vr=[["额外行动","Extra Action"],["虔诚的追随者","Devout Follower"],["失控的模型","The Runaway Model"],["共振回声石","Resonant Echo Stones"],["马头鱼尾兽","Hippocampus"],["卡律布狄斯","Charybdis"],["野生斯库拉","Wild Scylla"],["斯库拉","Scylla"],["金毛羊","Golden-Fleeced Ram"],["日熄蝙蝠","Eclipse Bat"],["洞知","Pursuit"],["余辉","Lingering Glow"],["术具","Conduit"],["仪式","Ultimate"],["电能","Dynamo"],["薪血","Bloodtithe"],["启示","Inspiration"],["升阶","Rank Up"],["位移","Shift"],["燃烧","Burn"],["中毒","Poison"],["石化","Petrify"],["第一关","Stage 1"],["第二关","Stage 2"],["第三关","Stage 3"],["第1关","Stage 1"],["第2关","Stage 2"],["第3关","Stage 3"]],$r={"Ⅰ":"I","Ⅱ":"II","Ⅲ":"III","Ⅳ":"IV","Ⅴ":"V","Ⅵ":"VI"};function _t(e,t=A()){let a=String(e??"").trim(),n=a.replace(/^(?:Stage\s*\d+|第[一二三四五六\d]+关|[ⅠⅡⅢⅣⅤⅥⅦⅧⅨⅩ]+|\d+)\s*[·．.\-]\s*/i,"").trim()||a;return R(t)?Pe(n,"en").replace(/^(?:Stage\s*\d+|[IVX]+)\s*·\s*/i,"").trim():n}function Pe(e,t=A()){let a=typeof e=="string"?e:String(e?.name??""),n=typeof e=="object"&&e!==null?Number(e.stage_no||e.stageNo||0):0;if(!R(t))return a||(n?`第 ${n} 关`:"");let r=a.normalize("NFKC").trim();if(!r)return n?`Stage ${n}`:"";r=r.replace(/[ⅠⅡⅢⅣⅤⅥ]/g,c=>$r[c]||c),r=r.replace(/[／/]/g," / ");for(let[c,l]of vr)r.includes(c)&&(r=r.split(c).join(l));return r=r.replace(/\s*\/\s*/g," / ").replace(/\s*·\s*/g," · ").replace(/\s{2,}/g," ").trim(),/[\u4e00-\u9fff]/.test(r)?n===1?"I · Pursuit / Extra Action":n===2?"II · Lingering Glow / Ultimate":n===3?"III · Conduit / Ultimate":n?`Stage ${n}`:r.replace(/[\u4e00-\u9fff]+/g,"").trim()||"Flashback Stage":r}function hs(e=globalThis.LEADERBOARD_CONFIG?.issueMeta,t=A()){let a=e||{version:"4.2",title:"荒野或仙境",titleEn:"The Waters and the Wild",period:"12/10 – 01/21",periodEn:"Dec 10 – Jan 21"},n=String(a.version||"4.2");if(R(t)){let l=a.titleEn||"The Waters and the Wild",p=a.periodEn||ps(a.period||"12/10 – 01/21");return{version:n,title:l,period:p,fullLabel:`v${n.replace(/^v/i,"")} · ${l} (${p})`}}let r=a.title||"荒野或仙境",c=a.period||"12/10 – 01/21";return{version:n,title:r,period:c,fullLabel:`${n} · ${r}（${c}）`}}var $e={beast:{label:"兽",en:"BEAST",enLabel:"Beast",color:"#e59a8d",ribbon:"#8f3430",border:"#c45c52",icon:"./assets/uttu/aff_beast.png"},plant:{label:"木",en:"PLANT",enLabel:"Plant",color:"#a9d4b0",ribbon:"#476e50",border:"#6fa07a",icon:"./assets/uttu/aff_plant.png"},star:{label:"星",en:"STAR",enLabel:"Star",color:"#a3c8e6",ribbon:"#3f5f7c",border:"#6892b8",icon:"./assets/uttu/aff_star.png"},mineral:{label:"岩",en:"MINERAL",enLabel:"Mineral",color:"#e4c48a",ribbon:"#7f5e35",border:"#b88f54",icon:"./assets/uttu/aff_mineral.png"},spirit:{label:"灵",en:"SPIRIT",enLabel:"Spirit",color:"#cbb2e8",ribbon:"#61487c",border:"#9474b8",icon:"./assets/uttu/aff_spirit.png"},intellect:{label:"智",en:"INTELLECT",enLabel:"Intellect",color:"#ebd083",ribbon:"#7b6832",border:"#bfa14b",icon:"./assets/uttu/aff_intellect.png"},mineral_star:{label:"岩/星",en:"MINERAL·STAR",enLabel:"Mineral / Star",color:"#d4c8b8",ribbon:"#5d6370",border:"#9ab0c8",icon:"./assets/uttu/aff_mineral_star.png"},unknown:{label:"秘",en:"ARCANIST",enLabel:"Arcanist",color:"#d8c5ae",ribbon:"#514136",border:"#8a6f59",icon:""}},$s=new Map([["槲寄生",{id:10001,aff:"plant",star:6,en:"Druvis III"}],["红弩箭",{id:10002,aff:"star",star:6,en:"Lilya"}],["尼克·波顿",{id:10003,aff:"beast",star:4,en:"Nick Bottom"}],["小春雀儿",{id:10004,aff:"plant",star:4,en:"Eagle"}],["未锈铠",{id:10005,aff:"spirit",star:6,en:"A Knight"}],["苏芙比",{id:10006,aff:"plant",star:6,en:"Sotheby"}],["X",{id:10007,aff:"intellect",star:5,en:"X"}],["玛丽莲",{id:10008,aff:"beast",star:5,en:"Sweetheart"}],["弄臣",{id:10009,aff:"star",star:3,en:"The Fool"}],["冬",{id:10010,aff:"plant",star:4,en:"Зима"}],["芭妮芭妮",{id:10011,aff:"beast",star:4,en:"Bunny Bunny"}],["狼群",{id:10012,aff:"beast",star:4,en:"Pavia"}],["婴儿蓝",{id:10013,aff:"star",star:5,en:"Baby Blue"}],["夏利",{id:10014,aff:"star",star:5,en:"Charlie"}],["雾行者",{id:10015,aff:"star",star:4,en:"Oliver Fog"}],["柏林以东",{id:10016,aff:"plant",star:5,en:"Bkornblume"}],["帕米埃",{id:10017,aff:"beast",star:5,en:"Dikke"}],["十四行诗",{id:10018,aff:"mineral",star:5,en:"Sonetto"}],["气球派对",{id:10019,aff:"mineral",star:5,en:"Balloon Party"}],["星锑",{id:10020,aff:"star",star:6,en:"Regulus"}],["红斗篷",{id:10021,aff:"mineral",star:4,en:"Mondlicht"}],["无线电小姐",{id:10022,aff:"spirit",star:2,en:"Ms. Radio"}],["APPLe",{id:10023,aff:"star",star:4,en:"APPLe"}],["拉拉泉",{id:10025,aff:"plant",star:3,en:"La Source"}],["铅玻璃",{id:10026,aff:"mineral",star:4,en:"Cristallo"}],["百夫长",{id:10027,aff:"beast",star:6,en:"Centurion"}],["TTT",{id:10028,aff:"star",star:4,en:"TTT"}],["星之眼",{id:10029,aff:"star",star:3,en:"aliEn T"}],["莉拉妮",{id:10030,aff:"beast",star:3,en:"Leilani"}],["约翰·提托",{id:10031,aff:"intellect",star:3,en:"John Titor"}],["讣告人",{id:10032,aff:"mineral",star:5,en:"Necrologist"}],["五色月",{id:10033,aff:"plant",star:5,en:"Satsuki"}],["泥鯭的士",{id:10034,aff:"plant",star:6,en:"An-an Lee"}],["丽莎&路易斯",{id:10035,aff:"spirit",star:3,en:"Twins Sleep"}],["玛蒂尔达",{id:10036,aff:"star",star:5,en:"Matilda"}],["爱宠",{id:10037,aff:"plant",star:4,en:"Rabies"}],["坦南特",{id:10038,aff:"beast",star:5,en:"Tennant"}],["莫桑女士",{id:10039,aff:"mineral",star:4,en:"Ms. Moissan"}],["贝蒂",{id:10040,aff:"mineral",star:3,en:"Bette"}],["吵闹鬼",{id:10041,aff:"spirit",star:4,en:"Poltergeist"}],["兔毛手袋",{id:10042,aff:"beast",star:6,en:"Medicine Pocket"}],["远旅",{id:10043,aff:"star",star:6,en:"Voyager"}],["喀嚓喀嚓",{id:10044,aff:"spirit",star:5,en:"Click"}],["哒哒达利",{id:10045,aff:"beast",star:3,en:"Darley Clatter"}],["温妮弗雷德",{id:10046,aff:"mineral",star:6,en:"Eternity"}],["新巴别塔",{id:10047,aff:"mineral",star:6,en:"Ms. NewBabel"}],["牙仙",{id:10048,aff:"star",star:6,en:"Tooth Fairy"}],["洋葱头",{id:10049,aff:"mineral",star:3,en:"ONiON"}],["斯普特尼克",{id:10050,aff:"star",star:3,en:"Sputnik"}],["洁西卡",{id:10051,aff:"plant",star:6,en:"Jessica"}],["小梅斯梅尔",{id:10052,aff:"intellect",star:4,en:"Mesmer Jr."}],["埃里克",{id:10053,aff:"star",star:4,en:"Erick"}],["门",{id:10054,aff:"intellect",star:2,en:"Door"}],["金蜜儿",{id:10055,aff:"star",star:5,en:"Blonney"}],["恐怖通",{id:10056,aff:"mineral",star:5,en:"Horropedia"}],["梅兰妮",{id:10057,aff:"beast",star:6,en:"Melania"}],["皮克勒斯",{id:10058,aff:"mineral",star:6,en:"Pickles"}],["挖掘艺术",{id:10059,aff:"plant",star:5,en:"Diggers"}],["37",{id:10060,aff:"star",star:6,en:"37"}],["伽菈波那",{id:10061,aff:"mineral",star:6,en:"Kaalaa Baunaa"}],["坎吉拉",{id:10062,aff:"plant",star:5,en:"Kanjira"}],["鬃毛沙砾",{id:10063,aff:"beast",star:6,en:"Shamane"}],["6",{id:10064,aff:"intellect",star:6,en:"6"}],["可燃点",{id:10065,aff:"beast",star:6,en:"Spathodea"}],["和平乌鲁",{id:10066,aff:"mineral",star:5,en:"Ulu"}],["爱兹拉",{id:10067,aff:"star",star:6,en:"Ezra"}],["沙丝绒",{id:10068,aff:"beast",star:5,en:"Desert Flannel"}],["曲娘",{id:10069,aff:"mineral",star:6,en:"Jiu Niangzi"}],["小叶尼塞",{id:10070,aff:"star",star:5,en:"Yenisei"}],["葛天",{id:10071,aff:"beast",star:6,en:"Getian"}],["伊索尔德",{id:10072,aff:"spirit",star:6,en:"Isolde"}],["马库斯",{id:10073,aff:"plant",star:6,en:"Marcus"}],["维拉",{id:10074,aff:"plant",star:6,en:"Vila"}],["阿夫西维",{id:10075,aff:"plant",star:5,en:"Avgust"}],["北方哨歌",{id:10076,aff:"star",star:6,en:"Windsong"}],["塞梅尔维斯",{id:10077,aff:"mineral",star:6,en:"Semmelweis"}],["露西",{id:10078,aff:"intellect",star:6,en:"Lucy"}],["罗蕾莱",{id:10079,aff:"star",star:5,en:"Lorelei"}],["卡卡尼亚",{id:10080,aff:"plant",star:6,en:"Kakania"}],["J",{id:10081,aff:"beast",star:6,en:"J"}],["先驱者",{id:10082,aff:"spirit",star:3,en:"Pioneer"}],["环状水星",{id:10083,aff:"spirit",star:6,en:"Mercuria"}],["蓝手帕",{id:10084,aff:"spirit",star:6,en:"Tuesday"}],["数羊羔",{id:10085,aff:"spirit",star:5,en:"Barbara"}],["阿尔古斯",{id:10086,aff:"plant",star:6,en:"Argus"}],["天使娜娜",{id:10087,aff:"beast",star:6,en:"Anjo Nala"}],["邓肯先生",{id:10088,aff:"beast",star:5,en:"Mr. Duncan"}],["白朗姆",{id:10089,aff:"intellect",star:4,en:"White Rum"}],["洛佩拉",{id:10090,aff:"beast",star:6,en:"Lopera"}],["笃笃骨",{id:10091,aff:"plant",star:6,en:"Willow"}],["纸信圈儿",{id:10092,aff:"star",star:6,en:"Flutterpage"}],["宽檐帽",{id:10093,aff:"mineral",star:5,en:"Brimley"}],["芭卡洛儿",{id:10094,aff:"star",star:6,en:"Barcarola"}],["图图石子",{id:10095,aff:"mineral",star:6,en:"Fatutu"}],["梁月",{id:10096,aff:"star",star:6,en:"Liang Yue"}],["空脑袋",{id:10097,aff:"plant",star:5,en:"Loggerhead"}],["菲林士多",{id:10098,aff:"plant",star:6,en:"Noire"}],["虚构集",{id:10099,aff:"mineral",star:6,en:"Recoleta"}],["阿莱夫",{id:10100,aff:"intellect",star:6,en:"Aleph"}],["冷周六",{id:10101,aff:"plant",star:6,en:"Hissabeth"}],["命名日",{id:10102,aff:"mineral",star:5,en:"Name Day"}],["库珀花环",{id:10103,aff:"star",star:6,en:"Kiperina"}],["诺谛卡",{id:10104,aff:"spirit",star:6,en:"Nautika"}],["乌尔里希",{id:10105,aff:"intellect",star:6,en:"Ulrich"}],["嚼嚼松果",{id:10106,aff:"plant",star:5,en:"Buddy Fairchild"}],["莫莉德尔",{id:10107,aff:"beast",star:6,en:"Moldir"}],["玛丽安娜",{id:10108,aff:"mineral",star:6,en:"Sentinel"}],["卡戎",{id:10109,aff:"spirit",star:6,en:"Charon"}],["艾吉奥·奥迪托雷",{id:10110,aff:"star",star:6,en:"Ezio Auditore"}],["卡珊德拉",{id:10111,aff:"mineral",star:6,en:"Kassandra"}],["阿利克西欧斯",{id:10112,aff:"beast",star:5,en:"Alexios"}],["野树莓",{id:10113,aff:"mineral",star:6,en:"Rubuska"}],["告死鸟",{id:10114,aff:"intellect",star:6,en:"Corvus"}],["贝丽尔",{id:10115,aff:"intellect",star:6,en:"Beryl"}],["灰调蓝",{id:10116,aff:"beast",star:6,en:"Brume"}],["玛尔纱",{id:10117,aff:"beast",star:6,en:"Marsha"}],["伊戈尔",{id:10118,aff:"beast",star:6,en:"Igor"}],["鹭鸶剪",{id:10119,aff:"plant",star:6,en:"Paper Heron"}],["芦草结",{id:10120,aff:"plant",star:4,en:"Reed"}],["程和光",{id:10121,aff:"star",star:6,en:"Cheng Heguang"}],["洛伦兹蝴蝶",{id:10122,aff:"intellect",star:6,en:"Lorentz Butterfly"}],["《湖边的女人》",{id:10123,aff:"plant",star:4,en:"Lady by the Lake"}],["拉莫纳",{id:10124,aff:"plant",star:6,en:"Ramona"}],["哑谜",{id:10125,aff:"intellect",star:6,en:"Enigma"}],["小瑞安侬",{id:10126,aff:"beast",star:6,en:"Rhiannon"}],["珐琅眼",{id:10127,aff:"mineral",star:6,en:"Coppélia"}],["银装小春雀儿",{id:10128,aff:"plant",star:5,en:"Silverwing Eagle"}],["无名者",{id:10129,aff:"mineral",star:6,en:"Ms. Stranger"}],["回声谣",{id:10130,aff:"mineral",star:6,en:"Everecho"}],["奠基石",{id:10131,aff:"mineral",star:6,en:"Cornerstone"}],["双生舞伶",{id:10132,aff:"mineral_star",star:6,en:"The Twins"}],["诺拉",{id:10133,aff:"spirit",star:4,en:"NORA"}],["赫多涅",{id:10134,aff:"mineral",star:6,en:"Hedone"}],["纳西索斯",{id:10135,aff:"beast",star:6,en:"Narcissus"}],["狩勋女巫红弩箭",{id:10136,aff:"star",star:6,en:"Huntsworn Lilya"}],["格林杜尔",{id:10137,aff:"beast",star:4,en:"Glyndŵr"}],["德雷克",{id:10138,aff:"beast",star:6,en:"Drake"}],["佩施塔",{id:10139,aff:"star",star:6,en:"Perchta"}],["伊芙琳",{id:10140,aff:"beast",star:6,en:"Evelyn"}],["爱丝琳",{id:10141,aff:"spirit",star:6,en:"Aisling"}],["波泽蒂",{id:10142,aff:"mineral",star:5,en:"Bozzetto"}]]),Aa=[...$s.entries()].map(([e,t])=>({name:e,...t,portrait:`./assets/portraits/${t.id}.webp`})).sort((e,t)=>t.star-e.star||t.id-e.id),gs=new Map([["joe","J"],["j","J"],["艾吉奥","艾吉奥·奥迪托雷"],["ezio","艾吉奥·奥迪托雷"],["湖边的女人","《湖边的女人》"],["湖中的女人","《湖边的女人》"],["库伯花环","库珀花环"],["银装小春雀","银装小春雀儿"],["小春雀","小春雀儿"],["狩红","狩勋女巫红弩箭"],["施佩塔","佩施塔"],["莫基石","奠基石"],["玛尔莎","玛尔纱"],["瑞安侬","小瑞安侬"],["瑞","小瑞安侬"],["洛伦兹","洛伦兹蝴蝶"],["珐郎眼","珐琅眼"],["法郎眼","珐琅眼"],["芭卡洛尔","芭卡洛儿"],["狗","皮克勒斯"],["水星","环状水星"],["娜娜","天使娜娜"],["泥鯭的士","泥鯭的士"],["泥猛的士","泥鯭的士"],["安安","泥鯭的士"],["槲寄生","槲寄生"],["新巴别塔","新巴别塔"],["巴别塔","新巴别塔"],["兔毛","兔毛手袋"],["气球","气球派对"],["哨歌","北方哨歌"],["纸信","纸信圈儿"],["圈儿","纸信圈儿"],["小鹿","洁西卡"],["百夫","百夫长"],["未锈铠","未锈铠"],["远旅","远旅"],["星锑","星锑"],["tf","牙仙"],["tooth","牙仙"],["bp","气球派对"],["balloon","气球派对"],["medpoc","兔毛手袋"],["med pocket","兔毛手袋"],["mp","兔毛手袋"],["aal","泥鯭的士"],["anan","泥鯭的士"],["an-an","泥鯭的士"],["kb","伽菈波那"],["kaalaa","伽菈波那"],["kaala","伽菈波那"],["bd","伽菈波那"],["black dwarf","伽菈波那"],["bk","柏林以东"],["bkorn","柏林以东"],["fp","纸信圈儿"],["flutter","纸信圈儿"],["f22","图图石子"],["ftt","图图石子"],["ly","梁月"],["liang","梁月"],["ws","北方哨歌"],["wind","北方哨歌"],["newbabel","新巴别塔"],["babel","新巴别塔"],["ms newbabel","新巴别塔"],["anjo","天使娜娜"],["nala","天使娜娜"],["reco","虚构集"],["kip","库珀花环"],["kiper","库珀花环"],["cass","卡珊德拉"],["kass","卡珊德拉"],["alex","阿利克西欧斯"],["druvis","槲寄生"],["d3","槲寄生"],["semmel","塞梅尔维斯"],["semm","塞梅尔维斯"],["marcus","马库斯"],["marc","马库斯"],["lilya","红弩箭"],["hlilya","狩勋女巫红弩箭"],["h-lilya","狩勋女巫红弩箭"],["sp lilya","狩勋女巫红弩箭"],["splilya","狩勋女巫红弩箭"],["huntsworn","狩勋女巫红弩箭"],["zima","冬"],["alien t","星之眼"],["alient","星之眼"],["onion","洋葱头"],["apple","APPLe"],["ezra theodore","爱兹拉"],["ezra","爱兹拉"],["theodore","爱兹拉"],["lady of the lake","《湖边的女人》"],["lbtl","《湖边的女人》"],["lake","《湖边的女人》"],["coppelia","珐琅眼"],["copp","珐琅眼"],["glyndwr","格林杜尔"],["glyn","格林杜尔"],["peishta","佩施塔"],["perch","佩施塔"],["eve","伊芙琳"],["ev","伊芙琳"],["aisling","爱丝琳"],["ais","爱丝琳"],["bozzetto","波泽蒂"],["bozz","波泽蒂"],["soth","苏芙比"],["spath","可燃点"],["spatho","可燃点"],["jiu","曲娘"],["merc","环状水星"],["barc","芭卡洛儿"],["barca","芭卡洛儿"],["hissa","冷周六"],["hiss","冷周六"],["naut","诺谛卡"],["ulr","乌尔里希"],["mold","莫莉德尔"],["sent","玛丽安娜"],["marianne","玛丽安娜"],["rubu","野树莓"],["corv","告死鸟"],["ph","鹭鸶剪"],["heron","鹭鸶剪"],["cheng","程和光"],["chg","程和光"],["heguang","程和光"],["lb","洛伦兹蝴蝶"],["lorentz","洛伦兹蝴蝶"],["butterfly","洛伦兹蝴蝶"],["rhia","小瑞安侬"],["swe","银装小春雀儿"],["seagle","银装小春雀儿"],["silverwing","银装小春雀儿"],["sp eagle","银装小春雀儿"],["stranger","无名者"],["ms stranger","无名者"],["ee","回声谣"],["cs","奠基石"],["corner","奠基石"],["twins","双生舞伶"],["the twins","双生舞伶"],["nora","诺拉"],["hedo","赫多涅"],["narc","纳西索斯"],["kaka","卡卡尼亚"],["iso","伊索尔德"],["reg","星锑"],["cent","百夫长"],["mel","梅兰妮"],["necro","讣告人"],["pick","皮克勒斯"],["dog","皮克勒斯"],["puppy","皮克勒斯"],["sham","鬃毛沙砾"],["tues","蓝手帕"],["lop","洛佩拉"],["will","笃笃骨"],["voy","远旅"],["eter","温妮弗雷德"],["jess","洁西卡"],["changeling","洁西卡"],["deer","洁西卡"],["ak","未锈铠"],["knight","未锈铠"],["bf","嚼嚼松果"],["buddy","嚼嚼松果"],["fairchild","嚼嚼松果"],["df","沙丝绒"],["flannel","沙丝绒"],["yeni","小叶尼塞"],["duncan","邓肯先生"],["mr duncan","邓肯先生"],["wr","白朗姆"],["rum","白朗姆"],["nd","命名日"],["nameday","命名日"],["fool","弄臣"],["radio","无线电小姐"],["ms radio","无线电小姐"],["moissan","莫桑女士"],["ms moissan","莫桑女士"],["mesmer","小梅斯梅尔"],["mesmer jr","小梅斯梅尔"],["darley","哒哒达利"],["twins sleep","丽莎&路易斯"],["lisa & louise","丽莎&路易斯"],["lisa and louise","丽莎&路易斯"],["oliver","雾行者"],["fog","雾行者"],["nick","尼克·波顿"],["bunny","芭妮芭妮"],["baby","婴儿蓝"],["john","约翰·提托"],["titor","约翰·提托"],["la source","拉拉泉"],["lasource","拉拉泉"],["polter","吵闹鬼"],["horro","恐怖通"],["adler","哑谜"],["enigma","哑谜"],["ramona","拉莫纳"],["beryl","贝丽尔"],["brume","灰调蓝"],["marsha","玛尔纱"],["igor","伊戈尔"],["charon","卡戎"],["aleph","阿莱夫"],["noire","菲林士多"],["logger","空脑袋"],["brim","宽檐帽"],["barb","数羊羔"],["argus","阿尔古斯"],["lorelei","罗蕾莱"],["lucy","露西"],["vila","维拉"],["avgust","阿夫西维"],["getian","葛天"],["gt","葛天"],["sonetto","十四行诗"],["dikke","帕米埃"],["charlie","夏利"],["matilda","玛蒂尔达"],["tennant","坦南特"],["satsuki","五色月"],["sweetheart","玛丽莲"],["blonney","金蜜儿"],["diggers","挖掘艺术"],["kanjira","坎吉拉"],["ulu","和平乌鲁"],["pioneer","先驱者"],["reed","芦草结"],["drake","德雷克"]]),dt=new Map,Ss=new Map;for(let[e,t]of $s.entries()){let a={name:e,...t};dt.set(e.normalize("NFKC").trim().toLowerCase(),a),t.en&&dt.set(t.en.normalize("NFKC").trim().toLowerCase(),a),Ss.set(t.id,[])}for(let[e,t]of gs.entries()){let a=String(e).normalize("NFKC").trim().toLowerCase(),n=dt.get(String(t).normalize("NFKC").trim().toLowerCase());if(!n)continue;dt.has(a)||dt.set(a,n);let r=Ss.get(n.id);r&&!r.includes(a)&&r.push(a)}var Ma=[{cn:"任意生存",en:"Any Sustain",shortEn:"Sustain",aliases:["任意生存","生存位","治疗位","任意治疗","any sustain","any healer","sustain","healer"]},{cn:"任意角色",en:"Any Arcanist",shortEn:"Any",aliases:["任意角色","任意","自由位","自由","随意","补位","任意补位","any arcanist","any","flex","wildcard"]},{cn:"任意拐位",en:"Any Support",shortEn:"Support",aliases:["任意拐位","拐位","有拐力","任意辅助","有拐力的角色","any support","support","buffer"]}],Wt=new Map;for(let e of Ma){Wt.set(e.cn.toLowerCase(),e),Wt.set(e.en.toLowerCase(),e);for(let t of e.aliases)Wt.set(t.toLowerCase(),e)}function qt(e){let t=String(e??"").trim();return t?Wt.has(t.toLowerCase())?!0:/^(?:任意|有拐力|自由|随意|补位|拐位|生存位|治疗位|any\b|flex\b|wildcard\b)/i.test(t):!1}function xa(e){return qt(e)}function Ta(e){let t=String(e??"").normalize("NFKC").trim();if(!t)return null;let a=Wt.get(t.toLowerCase());return a?a.cn:/生存|治疗|奶|sustain|heal/i.test(t)&&qt(t)?"任意生存":/拐|辅助|support|buff/i.test(t)&&qt(t)?"任意拐位":qt(t)?"任意角色":null}function Yt(e,t=A()){let a=String(e??"").normalize("NFKC").trim(),n=Ta(a);if(n){let r=Ma.find(c=>c.cn===n);if(r)return t==="zh"?r.cn:r.en}return t==="zh"?a||"自由位":/[\u4e00-\u9fff]/.test(a)?"Any Arcanist":a||"Any Arcanist"}function Sr(e){return String(e??"").normalize("NFKC").replace(/[（(][^）)]*[）)]/g,"").replace(/^(?:[12一二]?狂想|[12]狂|[0-5]塑|满塑)\s*/u,"").trim()}function ae(e){let t=Sr(e);if(!t)return null;let a=t.toLowerCase(),n=gs.get(t)||gs.get(a);if(n){let c=dt.get(n.normalize("NFKC").trim().toLowerCase());if(c)return{...c,portrait:`./assets/portraits/${c.id}.webp`}}let r=dt.get(a);if(r)return{...r,portrait:`./assets/portraits/${r.id}.webp`};if(!/[+/／]|或者|或则/.test(t)&&t.length<=14){let c=null;for(let[l,p]of $s.entries())l.length>=2&&!/^\d+$/.test(l)&&t.includes(l)&&(!c||l.length>c.name.length)&&(c={name:l,...p});if(c)return{...c,portrait:`./assets/portraits/${c.id}.webp`}}return null}var Ca=new Map([["即兴咒语",{cn:"即兴咒语",en:"Impromptu Incantation",aff:"unknown",mono:"IMP"}],["即兴咒语·星",{cn:"即兴咒语·星",en:"Impromptu · Star",aff:"star",mono:"IMP"}],["即兴咒语·木",{cn:"即兴咒语·木",en:"Impromptu · Plant",aff:"plant",mono:"IMP"}],["即兴咒语·兽",{cn:"即兴咒语·兽",en:"Impromptu · Beast",aff:"beast",mono:"IMP"}],["即兴咒语·岩",{cn:"即兴咒语·岩",en:"Impromptu · Mineral",aff:"mineral",mono:"IMP"}],["即兴咒语·灵",{cn:"即兴咒语·灵",en:"Impromptu · Spirit",aff:"spirit",mono:"IMP"}],["即兴咒语·智",{cn:"即兴咒语·智",en:"Impromptu · Intellect",aff:"intellect",mono:"IMP"}]]);function pt(e){let t=String(e??"").normalize("NFKC").trim();if(!t)return null;if(Ca.has(t))return Ca.get(t);let a=t.toLowerCase();for(let r of Ca.values())if(r.en.toLowerCase()===a)return r;let n=a.match(/^impromptu(?:\s*incantation)?(?:\s*[·•:\-]\s*|\s+)(star|plant|beast|mineral|spirit|intellect)$/i);if(n){let r=n[1].toLowerCase();for(let c of Ca.values())if(c.aff===r)return c}return null}function Y(e){let t=ae(e);if(t)return`char:${t.id}`;let a=pt(e);if(a)return`special:${a.cn}`;let n=Ta(e);return n?`wild:${n}`:String(e??"").normalize("NFKC").trim().toLowerCase()}function je(e){let t=ae(e);if(t)return t.name;let a=pt(e);return a?a.cn:String(e??"").trim()}function U(e,t=A()){let a=String(e??"").trim();if(!a)return"";if(xa(a))return Yt(a,t);let n=pt(a);if(n)return t==="zh"?n.cn:n.en;let r=ae(a);if(r)return t==="zh"?r.name:r.en||r.name;if(/[/／]/.test(a)){let c=a.split(/[/／]/).map(l=>l.trim()).filter(Boolean);if(c.length>1)return c.map(l=>U(l,t)).join(t==="zh"?"/":" / ")}return a}function _e(e,t=A()){let a=String(e??"").trim();if(!a)return"";let n=a.split(/[/／+、,，]/).map(r=>r.trim()).filter(Boolean);return n.length?n.map(r=>U(r,t)).join(" / "):a}function Ct(e,t){let a=String(t??"").normalize("NFKC").trim().toLowerCase();if(!a||String(e??"").normalize("NFKC").trim().toLowerCase().includes(a))return!0;if(xa(e)){let l=Yt(e,"en").toLowerCase(),p=Yt(e,"zh").toLowerCase();if(l.includes(a)||p.includes(a))return!0}let r=pt(e);if(r&&(r.cn.toLowerCase().includes(a)||r.en.toLowerCase().includes(a)||"impromptu incantation".includes(a)))return!0;let c=ae(e);if(c){if(c.name.normalize("NFKC").toLowerCase().includes(a)||c.en&&c.en.normalize("NFKC").toLowerCase().includes(a))return!0;let l=ae(a);if(l&&l.id===c.id)return!0;let p=Ss.get(c.id)||[];for(let u of p)if(u===a||a.length>=2&&u.length>=3&&u.includes(a))return!0}return!1}var En=new Map([["37","37"],["6","6"],["joe","J"],["j","J"],["瑞","小瑞安侬"],["纸","纸信圈儿"],["圈","纸信圈儿"],["佩","佩施塔"],["德","德雷克"],["鬃","鬃毛沙砾"],["伊","伊索尔德"],["燃","可燃点"],["莫","莫莉德尔"],["纳","纳西索斯"],["程","程和光"],["梅","梅兰妮"],["乌","乌尔里希"],["戈","伊戈尔"],["哑","哑谜"],["哨","北方哨歌"],["蝶","洛伦兹蝴蝶"],["洛","洛佩拉"],["卡","卡卡尼亚"],["戎","卡戎"],["鹭","鹭鸶剪"],["灰","灰调蓝"],["维","维拉"],["水","环状水星"],["环","环状水星"],["娜","天使娜娜"],["草","芦草结"],["纱","玛尔纱"],["拉","拉莫纳"],["蓝","蓝手帕"],["月","梁月"],["莱","阿莱夫"],["花","库珀花环"],["珐","珐琅眼"],["赫","赫多涅"],["回","回声谣"],["舞","双生舞伶"],["百","百夫长"],["红","狩勋女巫红弩箭"],["珊","卡珊德拉"],["菲","菲林士多"],["冷","冷周六"],["虚","虚构集"],["葛","葛天"],["蛾","无名者"],["诺","诺谛卡"],["塞","塞梅尔维斯"],["莓","野树莓"],["贝","贝丽尔"],["鸭","牙仙"],["牙","牙仙"],["露","露西"],["芭","芭卡洛儿"],["狗","皮克勒斯"],["图","图图石子"],["兔","兔毛手袋"],["鹿","洁西卡"],["曲","曲娘"],["阿","阿尔古斯"],["苏","苏芙比"],["柏","柏林以东"],["泥","泥鯭的士"],["安","泥鯭的士"],["温","温妮弗雷德"],["塔","新巴别塔"],["星","星锑"],["远","远旅"],["铠","未锈铠"],["槲","槲寄生"],["笃","笃笃骨"]]);function ys(e,t=""){let a=String(e??"").trim();if(!a)return null;if(a==="红"&&t.includes("红弩箭")&&!t.includes("狩"))return ae("红弩箭");let n=ae(a);if(n)return n;let r=En.get(a)||En.get(a.toLowerCase());return r?ae(r):null}function Ln(e,t=""){let a=String(e??"").normalize("NFKC").trim(),n=[],r=0;for(;r<a.length;){if(/\s/.test(a[r])){r+=1;continue}if(a.slice(r,r+3).toLowerCase()==="joe"){let u=ae("J");u&&n.push(u),r+=3;continue}if(a.slice(r,r+2)==="37"){let u=ae("37");u&&n.push(u),r+=2;continue}let p=ys(a[r],t);if(!p)return null;n.push(p),r+=1}return n.length?n:null}function Ea(e,t=""){let a=String(e??"").trim();if(!a)return null;let n=ae(a);if(n)return{type:"char",raw:a,char:n};let r=pt(a);if(r)return{type:"archetype",raw:a,special:r};if(qt(a))return{type:"wild",raw:a,label:a.length>6?a.slice(0,6):a};if(/[/／]|或者|或则|或/.test(a)){let l=a.split(/[/／]|或者|或则|或/).map(b=>b.trim()).filter(Boolean),p=[],u=new Set,m=!1;for(let b of l){let d=ys(b,t);if(d){u.has(d.id)||(u.add(d.id),p.push(d));continue}let f=Ln(b,t);if(f){f.length>1&&(m=!0);for(let h of f)u.has(h.id)||(u.add(h.id),p.push(h))}}if(p.length===1&&l.length===1)return{type:"char",raw:a,char:p[0]};if(p.length>=1){let b=m?"多组合":`${l.length}选1`,d=p.length<=2?p.map(f=>f.name.slice(0,3)).join("/"):`${p[0].name.slice(0,3)}等${p.length}人`;return{type:"flex",raw:a,chars:p,optionCount:l.length,hasCombo:m,tag:b,label:d}}}let c=ys(a,t);return c?{type:"char",raw:a,char:c}:{type:"unknown",raw:a}}function Da(e,t=A()){let a=Array.isArray(e?.chars)?e.chars:[],n=Number(e?.optionCount)||a.length||2,r=!!(e?.hasCombo||e?.tag==="多组合");if(t==="zh"){let b=r?"多组合":`${n}选1`,d=a.map(y=>y.name),f=d.length<=2?d.map(y=>y.slice(0,3)).join("/"):`${d[0].slice(0,3)}等${d.length}人`,h=d.join(" / ");return{tag:b,label:f,fullList:h,title:`可选替换位（${b}）：${h}`}}let c=r?"COMBO":`1 OF ${n}`,l=a.map(b=>b.en||b.name),p=(b,d=9)=>b.length>d?`${b.slice(0,d-1)}…`:b,u=l.length<=2?l.map(b=>p(b,8)).join(" / "):`${p(l[0],9)} +${l.length-1}`,m=l.join(" / ");return{tag:c,label:u,fullList:m,title:`Flex (${c}): ${m}`}}function La(e,t=A()){let a=String(e?.raw||e?.label||"").trim();if(t==="zh"){let r=e?.label||Yt(a,"zh");return{sub:"自由位",label:r,title:`自由补位：${a||r}`}}let n=Yt(a,"en");return{sub:"FLEX",label:n,title:`Flex Slot: ${n}`}}function We(e,t=""){let a=Array.isArray(e)?e.map(u=>String(u??"").trim()).filter(Boolean):[];if(!a.length)return[];if(a.length>1)return a.map(u=>Ea(u,t)).filter(Boolean);let n=a[0],r=ae(n);if(r)return[{type:"char",raw:n,char:r}];let c=n.split(/[+＋]/).map(u=>u.trim()).filter(Boolean),l=[],p=!0;for(let u=0;u<c.length;u++){let m=c[u];if(u===0){if(/[/／]/.test(m)){let h=m.split(/[/／]/).map($=>$.trim()).filter(Boolean).map($=>Ea($,t));if(h.length>=2&&h.every($=>$&&$.type!=="unknown")){l.push(...h);continue}}let b=Ln(m,t);if(b){for(let f of b)l.push({type:"char",raw:f.name,char:f});continue}let d=Ea(m,t);if(d&&d.type!=="unknown")l.push(d);else{p=!1;break}}else{let b=Ea(m,t);if(b&&b.type!=="unknown")l.push(b);else{p=!1;break}}}return p&&l.length?l:[{type:"legacy",raw:n}]}function Et(e,t=""){let a=We(e,t),n=[];for(let r of a)if(r.type==="char"&&r.char)n.push(r.char.name);else if(r.type==="flex"&&r.chars?.length)for(let c of r.chars)n.push(c.name);else r.raw&&n.push(r.raw);return n}function Zt(e){let t=ae(e);if(t?.aff)return t.aff;let a=String(e??"");return a.includes("·木")?"plant":a.includes("·星")?"star":a.includes("·岩")?"mineral":a.includes("·兽")?"beast":a.includes("·灵")?"spirit":a.includes("·智")?"intellect":"unknown"}var wr="https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.2",_r="https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",Rn="https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",Pn="https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",Vt=new Map([["时代遗留物",{cn:"时代遗留物",en:"Remains of the Era",version:"4.2",edition:"Collector's Edition",editionTagEn:"4.2 Collector's Edition",weakness:["mineral","spirit"],tags:["岩灵增幅","反击仪式"],tagsEn:["Mineral / Spirit","Counter & Ultimate"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.2",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a2_boss1.webp",hero:"./assets/bosses/v4a2_boss1_wide.webp",pos:"50% 22%"}],["神话的遗闻",{cn:"神话的遗闻",en:"Eidolon of Avarice",version:"4.1",edition:"Collector's Edition",editionTagEn:"4.1 Collector's Edition",weakness:["star","plant"],tags:["群体伤害","爆发伤害"],tagsEn:["Mass DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a1_boss1.webp",hero:"./assets/bosses/v4a1_boss1_wide.webp",pos:"50% 22%"}],["思想的表观",{cn:"思想的表观",en:"Manifestation of Thought",version:"4.1",edition:"Collector's Edition",editionTagEn:"4.1 Collector's Edition",weakness:["intellect","beast"],tags:["护盾","额外行动"],tagsEn:["Shield","Extra Action"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a1_boss2.webp",hero:"./assets/bosses/v4a1_boss2_wide.webp",pos:"50% 24%"}],["生命的饥馑",{cn:"生命的饥馑",en:"Coveter of Eternity",version:"4.1",edition:"Collector's Edition",editionTagEn:"4.1 Collector's Edition",weakness:["mineral","spirit"],tags:["仪式伤害","即时治疗"],tagsEn:["Ultimate DMG","Instant Heal"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a1_boss3.webp",hero:"./assets/bosses/v4a1_boss3_wide.webp",pos:"50% 18%"}],["生命的饥谨",{cn:"生命的饥馑",en:"Coveter of Eternity",version:"4.1",edition:"Collector's Edition",editionTagEn:"4.1 Collector's Edition",weakness:["mineral","spirit"],tags:["仪式伤害","即时治疗"],tagsEn:["Ultimate DMG","Instant Heal"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a1_boss3.webp",hero:"./assets/bosses/v4a1_boss3_wide.webp",pos:"50% 18%"}],["子弹的冬年",{cn:"子弹的冬年",en:"The Bullet-Torn Winter",version:"4.0",edition:"Witness's Edition",editionTagEn:"v4.0 Anomaly Gallery",weakness:["star","beast"],tags:["群体伤害","爆发伤害"],tagsEn:["Mass DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a0_boss1.webp",hero:"./assets/bosses/v4a0_boss1.webp",pos:"50% 22%"}],["急性猩红症·Ⅱ型",{cn:"急性猩红症·Ⅱ型",en:"Insatiable Bloodsucker Type II",version:"3.9",edition:"Witness's Edition",editionTagEn:"v3.9 Anomaly Gallery",weakness:["beast","plant","star","mineral"],tags:["自然灵感","仪式解控"],tagsEn:["Natural Afflatus","Ultimate Cleanse"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v3a9_boss1.webp",hero:"./assets/bosses/v3a9_boss1.webp",pos:"50% 24%"}],["太阳的宠臣",{cn:"太阳的宠臣",en:"The Sun's Thrall",version:"3.8",edition:"Witness's Edition",editionTagEn:"v3.8 Anomaly Gallery",weakness:["star","mineral"],tags:["治疗咒语","主动攻击"],tagsEn:["Heal Incantation","Active Attack"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v3a8_boss1.webp",hero:"./assets/bosses/v3a8_boss1.webp",pos:"50% 28%"}],["旧日的荣耀",{cn:"旧日的荣耀",en:"Glory Days Manifest",version:"3.7",edition:"Witness's Edition",editionTagEn:"v3.7 Anomaly Gallery",weakness:["mineral","spirit"],tags:["多增益叠层","爆发伤害"],tagsEn:["1-target DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Glory_Days_Manifest_(Enemy)",thumb:"./assets/bosses/v3a7_boss1.webp",hero:"./assets/bosses/v3a7_boss1.webp",dossier:"./assets/bosses/global_glory_days_manifest_dossier.webp",pos:"50% 22%"}],["自我同情者",{cn:"自我同情者",en:"The Self-Pitying Avenger",version:"S02",edition:"Witness's Edition",editionTagEn:"S02 Anomaly Gallery",weakness:["star","mineral"],tags:["现实创伤","及时治疗"],tagsEn:["Mass DMG","Instant Heal"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/The_Self-Pitying_Avenger_(Enemy)",thumb:"./assets/bosses/sp02_boss1.webp",hero:"./assets/bosses/sp02_boss1.webp",dossier:"./assets/bosses/global_self_pitying_avenger_dossier.webp",pos:"50% 25%"}],["超限的囚徒·Ⅱ型",{cn:"超限的囚徒·Ⅱ型",en:"Captive of Transcendentality Type II",version:"3.6",edition:"Witness's Edition",editionTagEn:"v3.6 Anomaly Gallery",weakness:["spirit","intellect"],tags:["术阵仪式","单体爆发"],tagsEn:["1-target DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Captive_of_Transcendentality_Type_II_(Enemy)",thumb:"./assets/bosses/v3a6_boss1.webp",hero:"./assets/bosses/v3a6_boss1.webp",dossier:"./assets/bosses/global_captive_t2_dossier.webp",pos:"50% 20%"}],["信仰的移位·Ⅱ型",{cn:"信仰的移位·Ⅱ型",en:"Distortion of Faith Type II",version:"3.5",edition:"Witness's Edition",editionTagEn:"v3.5 Anomaly Gallery",weakness:["intellect","beast"],tags:["术法输出","增益解崩"],tagsEn:["Mass DMG","Debuff Incantation"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Distortion_of_Faith_Type_II_(Enemy)",thumb:"./assets/bosses/v3a5_boss1.webp",hero:"./assets/bosses/v3a5_boss1.webp",dossier:"./assets/bosses/global_distortion_of_faith_t2_dossier.webp",pos:"50% 24%"}],["毁灭的履带",{cn:"毁灭的履带",en:"Caterpillar of Destruction",version:"3.4",edition:"Witness's Edition",editionTagEn:"v3.4 Anomaly Gallery",weakness:["plant","star"],tags:["克制群攻","破甲暴露"],tagsEn:["Mass DMG","Dispel Buff"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Caterpillar_of_Destruction_(Enemy)",thumb:"./assets/bosses/v3a4_boss1.webp",hero:"./assets/bosses/v3a4_boss1.webp",dossier:"./assets/bosses/global_caterpillar_of_destruction_dossier.webp",pos:"50% 35%"}],["急性猩红症",{cn:"急性猩红症",en:"Insatiable Bloodsucker",version:"3.3",edition:"Witness's Edition",editionTagEn:"v3.3 Anomaly Gallery",weakness:["beast","spirit","intellect"],tags:["群体伤害","仪式清debuff"],tagsEn:["Mass DMG","Buff Incantation"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Insatiable_Bloodsucker_(Enemy)",thumb:"./assets/bosses/v3a3_boss1.webp",hero:"./assets/bosses/v3a3_boss1.webp",dossier:"./assets/bosses/global_insatiable_bloodsucker_dossier.webp",pos:"50% 28%"}],["超限的囚徒",{cn:"超限的囚徒",en:"Captive of Transcendentality",version:"3.2",edition:"Witness's Edition",editionTagEn:"v3.2 Anomaly Gallery",weakness:["beast","intellect"],tags:["单体追击","3回合仪式窗"],tagsEn:["1-target DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Captive_of_Transcendentality_(Enemy)",thumb:"./assets/bosses/v3a2_boss2.webp",hero:"./assets/bosses/v3a2_boss2.webp",dossier:"./assets/bosses/global_captive_t1_dossier.webp",pos:"50% 20%"}],["蜕化的残响",{cn:"蜕化的残响",en:"The Cocooned Lament",version:"3.2",edition:"Witness's Edition",editionTagEn:"v3.2 Anomaly Gallery",weakness:["mineral","beast"],tags:["精神创伤","额外行动"],tagsEn:["Mass DMG","Extra Action"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/The_Cocooned_Lament_(Enemy)",thumb:"./assets/bosses/v3a2_boss1.webp",hero:"./assets/bosses/v3a2_boss1.webp",dossier:"./assets/bosses/global_cocooned_lament_dossier.webp",pos:"50% 30%"}],["信仰的移位",{cn:"信仰的移位",en:"Distortion of Faith",version:"3.2",edition:"Witness's Edition",editionTagEn:"v3.2 Anomaly Gallery",weakness:["spirit","intellect"],tags:["群体伤害","主动减益"],tagsEn:["Mass DMG","Debuff Incantation"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Distortion_of_Faith_(Enemy)",thumb:"./assets/bosses/v3a2_boss3.webp",hero:"./assets/bosses/v3a2_boss3.webp",dossier:"./assets/bosses/global_distortion_of_faith_t1_dossier.webp",pos:"50% 24%"}]]),vs=new Map;for(let[e,t]of Vt.entries())if(t.en){let a=t.en.toLowerCase();vs.has(a)||vs.set(a,t.cn||e)}var An=["Ⅰ","Ⅱ","Ⅲ","Ⅳ","Ⅴ","Ⅵ","Ⅶ","Ⅷ","Ⅸ","Ⅹ","Ⅺ","Ⅻ","ⅩⅢ","ⅩⅣ","ⅩⅤ","ⅩⅥ","ⅩⅦ","ⅩⅧ","ⅩⅨ","ⅩⅩ"];function At(e){let t=Number(e)-1;return t>=0&&t<An.length?An[t]:String(e??"")}function Fe(e,t="new"){let a=String(e??"").trim();if(Vt.has(a))return Vt.get(a);let n=vs.get(a.toLowerCase());return n&&Vt.has(n)?Vt.get(n):{cn:a,en:t==="new"?"Collector's Edition Survey":"Anomaly Gallery Specimen",version:"",edition:t==="new"?"Collector's Edition":"Witness's Edition",editionTagEn:t==="new"?"Collector's Edition":"Anomaly Gallery",weakness:[],tags:[],tagsEn:[],wiki:t==="new"?wr:Rn,wikiEn:Pn,thumb:"",hero:"",pos:"50% 25%"}}function ws(e,t="new"){return Fe(e,t).en}function le(e,t=A()){let a=String(e??"").trim(),n=Fe(a);return t==="zh"?n.cn||a:n.en||a}function _s(e,t="new",a=A()){let n=Fe(e,t);return a==="zh"?n.en:n.editionTagEn||(t==="new"?"Collector's Edition":"Anomaly Gallery")}function In(e,t=A()){let a=Fe(e);return t==="zh"?Array.isArray(a.tags)?a.tags:[]:Array.isArray(a.tagsEn)&&a.tagsEn.length?a.tagsEn:[]}function Bn(e,t="new",a=A()){let n=Fe(e,t);return a==="zh"?n.wiki||(t==="new"?_r:Rn):n.wikiEn||Pn}var kt=[{stageNo:1,match:["薪血","bloodtithe","虔诚的追随者","devout follower","devout believer"],hero:"./assets/bosses/fb_devout_follower.webp",thumb:"./assets/bosses/fb_devout_follower.webp",pos:"50% 20%",wikiEn:"https://reverse1999.fandom.com/wiki/Focused_Flashback",wikiZh:"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",enemies:[{name:"虔诚的追随者",en:"Devout Follower",icon:"./assets/bosses/fb_devout_follower_icon.png",art:"./assets/bosses/fb_devout_follower.webp"}]},{stageNo:2,match:["中毒","启示","poison","inspiration","impromptu","失控的模型","共振回声石","runaway model","echo stone"],hero:"./assets/bosses/fb_runaway_model.webp",thumb:"./assets/bosses/fb_runaway_model.webp",pos:"50% 22%",wikiEn:"https://reverse1999.fandom.com/wiki/Focused_Flashback",wikiZh:"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",enemies:[{name:"失控的模型",en:"The Runaway Model",icon:"./assets/bosses/fb_runaway_model_icon.png",art:"./assets/bosses/fb_runaway_model.webp"},{name:"共振回声石",en:"Resonant Echo Stones",icon:"./assets/bosses/fb_echo_stones_icon.png",art:"./assets/bosses/fb_echo_stones.webp"}]},{stageNo:3,match:["洞知","额外行动","pursuit","extra action","charybdis","hippocampus"],hero:"./assets/bosses/fb_stage1.webp",thumb:"./assets/bosses/fb_stage1.webp",pos:"50% 22%",wikiEn:"https://reverse1999.fandom.com/wiki/Focused_Flashback",wikiZh:"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",enemies:[{name:"马头鱼尾兽",en:"Hippocampus",icon:"./assets/bosses/fb_hippocampus_icon.png",art:"./assets/bosses/fb_hippocampus.webp"},{name:"卡律布狄斯",en:"Charybdis",icon:"./assets/bosses/fb_charybdis_icon.png",art:"./assets/bosses/fb_stage1.webp"}]},{stageNo:2,match:["余辉","斯库拉","lingering glow","afterglow","scylla"],hero:"./assets/bosses/fb_stage2.webp",thumb:"./assets/bosses/fb_stage2.webp",pos:"50% 24%",wikiEn:"https://reverse1999.fandom.com/wiki/Focused_Flashback",wikiZh:"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",enemies:[{name:"斯库拉",en:"Scylla",icon:"./assets/bosses/fb_scylla_icon.png",art:"./assets/bosses/fb_scylla.webp"},{name:"野生斯库拉",en:"Wild Scylla",icon:"./assets/bosses/fb_wild_scylla_icon.png",art:"./assets/bosses/fb_stage2.webp"}]},{stageNo:3,match:["术具","金毛羊","conduit","golden-fleeced","golden fleece","ram","eclipse bat"],hero:"./assets/bosses/fb_stage3.webp",thumb:"./assets/bosses/fb_stage3.webp",pos:"50% 20%",wikiEn:"https://reverse1999.fandom.com/wiki/Focused_Flashback",wikiZh:"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",enemies:[{name:"金毛羊",en:"Golden-Fleeced Ram",icon:"./assets/bosses/fb_golden_fleece_icon.png",art:"./assets/bosses/fb_stage3.webp"}]}];function Ra(e){if(e==null)return kt[0];if(typeof e=="number")return kt.find(c=>c.stageNo===e)||kt[0];let a=(typeof e=="string"?e:String(e.name||"")).toLowerCase(),n=kt.find(c=>c.match.some(l=>a.includes(l)));if(n)return n;let r=Number(typeof e=="object"?e.stage_no||e.stageNo:e);return kt.find(c=>c.stageNo===r)||kt[0]}function Mt(e){return`./assets/uttu/bg_pz00${Math.min(6,Math.max(2,Number(e)||6))}.webp`}var Mn=[{minScore:5e4,grade:"C",subGrade:"C",tier:"c",tagEn:"",tagZh:"",labelEn:"C",labelZh:"C",imgEn:"./assets/grades/global_c.webp",imgZh:"./assets/grades/c4.webp"},{minScore:15e4,grade:"B",subGrade:"B",tier:"b",tagEn:"",tagZh:"",labelEn:"B",labelZh:"B",imgEn:"./assets/grades/global_b.webp",imgZh:"./assets/grades/b4.webp"},{minScore:3e5,grade:"A",subGrade:"A",tier:"a",tagEn:"",tagZh:"",labelEn:"A",labelZh:"A",imgEn:"./assets/grades/global_a.webp",imgZh:"./assets/grades/a4.webp"},{minScore:5e5,grade:"S",subGrade:"S",tier:"s",tagEn:"",tagZh:"",labelEn:"S",labelZh:"S",imgEn:"./assets/grades/global_s.webp",imgZh:"./assets/grades/s_v4.webp"},{minScore:8e5,grade:"SS",subGrade:"SS",tier:"ss",tagEn:"",tagZh:"",labelEn:"SS",labelZh:"SS",imgEn:"./assets/grades/global_ss.webp",imgZh:"./assets/grades/ss_v4.webp"},{minScore:125e4,grade:"SSS",subGrade:"SSS I",tier:"sss",tagEn:"",tagZh:"",labelEn:"SSS I",labelZh:"SSS Ⅰ",imgEn:"./assets/grades/global_sss1.webp",imgZh:"./assets/grades/sss_prism.webp"},{minScore:25e5,grade:"SSS",subGrade:"SSS II",tier:"sss",tagEn:"",tagZh:"",labelEn:"SSS II",labelZh:"SSS Ⅱ",imgEn:"./assets/grades/global_sss2.webp",imgZh:"./assets/grades/sss_prism.webp"},{minScore:5e6,grade:"SSS",subGrade:"SSS III",tier:"sss",tagEn:"",tagZh:"",labelEn:"SSS III",labelZh:"SSS Ⅲ",imgEn:"./assets/grades/global_sss3.webp",imgZh:"./assets/grades/sss_prism.webp"},{minScore:1e7,grade:"SSS",subGrade:"SSS IV",tier:"sss",tagEn:"",tagZh:"",labelEn:"SSS IV",labelZh:"SSS Ⅳ",imgEn:"./assets/grades/global_sss4.webp",imgZh:"./assets/grades/global_sss4.webp"},{minScore:1e8,grade:"SSS",subGrade:"SSS IV",tier:"mythic",tagEn:"100M+",tagZh:"破亿",labelEn:"SSS IV · 100M+ Mythic",labelZh:"SSS Ⅳ · 破亿",imgEn:"./assets/grades/global_sss4.webp",imgZh:"./assets/grades/sss_prism.webp"}];function Pa(e,t=A()){let a=typeof e=="bigint"?e:BigInt(Math.max(0,Math.trunc(Number(String(e||0).replace(/,/g,""))||0))),n=t!=="zh";for(let r=Mn.length-1;r>=0;r--){let c=Mn[r];if(a>=BigInt(c.minScore))return{grade:c.grade,subGrade:c.subGrade,tier:c.tier,tag:n?c.tagEn:c.tagZh,img:n?c.imgEn:c.imgZh}}return{grade:"—",subGrade:"—",tier:"none",tag:"",img:""}}function Ia(e){switch(e){case"beast":return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17L9 6l3 5 3-5 4 11-7 3-7-3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="14" r="1.6" fill="currentColor"/></svg>';case"plant":return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V8m0 0C12 5 15.5 4 18 5c0 3.5-2.5 6-6 6m0-3C12 5 8.5 4 6 5c0 3.5 2.5 6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';case"star":return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.1 6.4L20.5 12l-6.4 2.1L12 20.5l-2.1-6.4L3.5 12l6.4-2.1L12 3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';case"mineral":return'<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,3 19.5,9.5 16.5,20 7.5,20 4.5,9.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 3v17M4.5 9.5h15" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.65"/></svg>';case"spirit":return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 4.5a7.5 7.5 0 1 0 4 13.8A6.2 6.2 0 0 1 15.5 4.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="16.5" cy="9" r="1.4" fill="currentColor"/></svg>';case"intellect":return'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="1.6"/><polygon points="12,6 17,15 7,15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>';default:return'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2.5 2"/><path d="M12 7v10M7 12h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'}}function Fn(){return`<svg class="slot-insight-svg" viewBox="0 0 40 34" aria-hidden="true">
    <polygon points="16,4 28,26 4,26" fill="none" stroke="currentColor" stroke-width="1.4" />
    <polygon points="24,9 35,28 13,28" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.72" />
  </svg>`}function Qe(e){let t=String(e??"").trim();if(!t)return"IX";if(/^(?:impromptu|即兴咒语)/i.test(t))return"IMP";if(/^[A-Za-z0-9]{1,3}$/.test(t))return t.toUpperCase();let a=t.match(/^[A-Za-z0-9]+/);return a&&a[0].length<=3?a[0].toUpperCase():Array.from(t).slice(0,2).join("")}var Ba={dps:{en:"DPS",zh:"主C输出"},"sub-dps":{en:"Sub-DPS",zh:"副C输出"},support:{en:"Support",zh:"辅助增伤"},sustain:{en:"Sustain",zh:"生存保障"},shield:{en:"Shield",zh:"护盾"},heal:{en:"Heal",zh:"治疗"},"extra-action":{en:"Extra Action",zh:"额外行动"},pursuit:{en:"Pursuit",zh:"洞知追击"},ultimate:{en:"Ultimate",zh:"至终仪式"},impromptu:{en:"Impromptu Incantation",zh:"即兴咒语"},burn:{en:"Burn",zh:"燃烧"},poison:{en:"Poison",zh:"中毒"},bloodtithe:{en:"Bloodtithe",zh:"薪血"},dynamo:{en:"Dynamo",zh:"电能"},"lingering-glow":{en:"Lingering Glow",zh:"余辉"},conduit:{en:"Conduit",zh:"术具"},"rank-up":{en:"Rank Up",zh:"升阶"},debuff:{en:"Debuff",zh:"减益削弱"},control:{en:"Control",zh:"控制"},counter:{en:"Counter / Riposte",zh:"反制 / 反击"}},Nn={槲寄生:{dmg:"mental",roles:["dps","control","support","rank-up"],euphoria:!0,version:"1.0"},红弩箭:{dmg:"reality",roles:["dps","extra-action","ultimate"],euphoria:!0,version:"1.0"},"尼克·波顿":{dmg:"mental",roles:["support","sustain"],euphoria:!1,version:"1.0"},小春雀儿:{dmg:"reality",roles:["dps","debuff"],euphoria:!1,version:"1.0"},未锈铠:{dmg:"reality",roles:["dps","ultimate"],euphoria:!0,version:"1.0"},苏芙比:{dmg:"reality",roles:["heal","sustain","poison"],euphoria:!0,version:"1.0"},X:{dmg:"reality",roles:["sub-dps","control","debuff"],euphoria:!1,version:"1.0"},玛丽莲:{dmg:"reality",roles:["dps","control"],euphoria:!1,version:"1.0"},弄臣:{dmg:"mental",roles:["sustain","counter"],euphoria:!1,version:"1.0"},冬:{dmg:"mental",roles:["support","control"],euphoria:!1,version:"1.0"},芭妮芭妮:{dmg:"reality",roles:["heal","sustain"],euphoria:!1,version:"1.0"},狼群:{dmg:"mental",roles:["dps","sustain"],euphoria:!1,version:"1.0"},婴儿蓝:{dmg:"mental",roles:["debuff","control"],euphoria:!1,version:"1.0"},夏利:{dmg:"mental",roles:["dps","sub-dps"],euphoria:!1,version:"1.0"},雾行者:{dmg:"reality",roles:["support","sustain"],euphoria:!1,version:"1.0"},柏林以东:{dmg:"reality",roles:["debuff","sub-dps","control","ultimate"],euphoria:!0,version:"1.0"},帕米埃:{dmg:"mental",roles:["sub-dps","heal"],euphoria:!1,version:"1.0"},十四行诗:{dmg:"reality",roles:["support","control","sub-dps"],euphoria:!1,version:"1.0"},气球派对:{dmg:"reality",roles:["heal","sustain","counter"],euphoria:!1,version:"1.0"},星锑:{dmg:"mental",roles:["sub-dps","support","impromptu","conduit"],euphoria:!0,version:"1.0"},红斗篷:{dmg:"reality",roles:["dps"],euphoria:!1,version:"1.0"},无线电小姐:{dmg:"mental",roles:["control","debuff"],euphoria:!1,version:"1.0"},APPLe:{dmg:"mental",roles:["sub-dps","heal"],euphoria:!1,version:"1.0"},拉拉泉:{dmg:"mental",roles:["heal","sustain"],euphoria:!1,version:"1.0"},铅玻璃:{dmg:"reality",roles:["support","sustain"],euphoria:!1,version:"1.0"},百夫长:{dmg:"reality",roles:["dps","ultimate"],euphoria:!0,version:"1.0"},TTT:{dmg:"mental",roles:["sub-dps","debuff"],euphoria:!1,version:"1.0"},星之眼:{dmg:"reality",roles:["sub-dps","control","counter"],euphoria:!1,version:"1.0"},莉拉妮:{dmg:"reality",roles:["support","sub-dps"],euphoria:!1,version:"1.0"},"约翰·提托":{dmg:"reality",roles:["shield","support"],euphoria:!1,version:"1.0"},讣告人:{dmg:"mental",roles:["support","sustain"],euphoria:!1,version:"1.0"},五色月:{dmg:"mental",roles:["sub-dps","control"],euphoria:!1,version:"1.0"},泥鯭的士:{dmg:"reality",roles:["support","rank-up","impromptu","control"],euphoria:!0,version:"1.0"},"丽莎&路易斯":{dmg:"mental",roles:["support","control"],euphoria:!1,version:"1.0"},玛蒂尔达:{dmg:"mental",roles:["sub-dps","impromptu","lingering-glow"],euphoria:!0,version:"1.0"},爱宠:{dmg:"reality",roles:["sub-dps","poison"],euphoria:!1,version:"1.0"},坦南特:{dmg:"reality",roles:["shield","sustain","debuff"],euphoria:!0,version:"1.0"},莫桑女士:{dmg:"reality",roles:["shield","control"],euphoria:!1,version:"1.0"},贝蒂:{dmg:"reality",roles:["shield","support"],euphoria:!1,version:"1.0"},吵闹鬼:{dmg:"mental",roles:["sustain","support"],euphoria:!1,version:"1.0"},兔毛手袋:{dmg:"mental",roles:["heal","sustain","debuff","control"],euphoria:!0,version:"1.0"},远旅:{dmg:"mental",roles:["sub-dps","control","counter","impromptu"],euphoria:!0,version:"1.0"},喀嚓喀嚓:{dmg:"mental",roles:["sub-dps","debuff"],euphoria:!1,version:"1.0"},哒哒达利:{dmg:"mental",roles:["support"],euphoria:!1,version:"1.0"},温妮弗雷德:{dmg:"reality",roles:["dps","bloodtithe","ultimate"],euphoria:!0,version:"1.0"},新巴别塔:{dmg:"reality",roles:["shield","sustain","counter"],euphoria:!0,version:"1.0"},洋葱头:{dmg:"reality",roles:["sub-dps"],euphoria:!1,version:"1.0"},斯普特尼克:{dmg:"mental",roles:["sustain","counter","control"],euphoria:!1,version:"1.0"},小梅斯梅尔:{dmg:"mental",roles:["sub-dps","control"],euphoria:!1,version:"1.0"},埃里克:{dmg:"reality",roles:["sub-dps","debuff"],euphoria:!1,version:"1.0"},门:{dmg:"reality",roles:["support","shield"],euphoria:!1,version:"1.0"},梅兰妮:{dmg:"mental",roles:["dps","ultimate"],euphoria:!0,version:"1.1"},皮克勒斯:{dmg:"mental",roles:["support","sub-dps","extra-action"],euphoria:!0,version:"1.1"},挖掘艺术:{dmg:"mental",roles:["control","shield","debuff"],euphoria:!1,version:"1.1"},牙仙:{dmg:"mental",roles:["heal","sustain","debuff","impromptu"],euphoria:!0,version:"1.2"},洁西卡:{dmg:"reality",roles:["dps","poison"],euphoria:!0,version:"1.2"},金蜜儿:{dmg:"reality",roles:["dps"],euphoria:!1,version:"1.2"},恐怖通:{dmg:"mental",roles:["sub-dps","debuff"],euphoria:!1,version:"1.2"},伽菈波那:{dmg:"mental",roles:["dps","extra-action"],euphoria:!0,version:"1.3"},坎吉拉:{dmg:"mental",roles:["sub-dps","poison","debuff"],euphoria:!1,version:"1.3"},鬃毛沙砾:{dmg:"reality",roles:["support","debuff","ultimate"],euphoria:!0,version:"1.3"},37:{dmg:"mental",roles:["sub-dps","extra-action","pursuit"],euphoria:!0,version:"1.4"},6:{dmg:"mental",roles:["support","debuff","sustain"],euphoria:!0,version:"1.4"},可燃点:{dmg:"reality",roles:["dps","burn","lingering-glow"],euphoria:!0,version:"1.5"},和平乌鲁:{dmg:"mental",roles:["support","burn"],euphoria:!1,version:"1.5"},爱兹拉:{dmg:"mental",roles:["shield","sustain","bloodtithe","dynamo"],euphoria:!0,version:"1.5"},沙丝绒:{dmg:"reality",roles:["support","sub-dps","counter"],euphoria:!1,version:"1.5"},曲娘:{dmg:"reality",roles:["dps","extra-action"],euphoria:!0,version:"1.6"},小叶尼塞:{dmg:"mental",roles:["heal","shield","sustain"],euphoria:!1,version:"1.6"},葛天:{dmg:"reality",roles:["support","debuff","ultimate"],euphoria:!0,version:"1.6"},伊索尔德:{dmg:"reality",roles:["support","sub-dps","burn","lingering-glow"],euphoria:!0,version:"1.7"},马库斯:{dmg:"mental",roles:["dps","rank-up"],euphoria:!0,version:"1.7"},维拉:{dmg:"mental",roles:["heal","support","sustain","rank-up"],euphoria:!0,version:"1.8"},阿夫西维:{dmg:"mental",roles:["support","heal"],euphoria:!1,version:"1.8"},北方哨歌:{dmg:"mental",roles:["dps","extra-action"],euphoria:!0,version:"1.8"},塞梅尔维斯:{dmg:"reality",roles:["support","sub-dps","bloodtithe"],euphoria:!0,version:"1.9"},露西:{dmg:"reality",roles:["dps","extra-action","dynamo"],euphoria:!0,version:"1.9"},罗蕾莱:{dmg:"mental",roles:["support","sub-dps"],euphoria:!1,version:"1.9"},卡卡尼亚:{dmg:"mental",roles:["sustain","support","sub-dps"],euphoria:!1,version:"1.9"},J:{dmg:"reality",roles:["shield","counter","burn","sustain"],euphoria:!0,version:"2.0"},先驱者:{dmg:"mental",roles:["shield","support"],euphoria:!1,version:"2.0"},环状水星:{dmg:"mental",roles:["support","rank-up"],euphoria:!0,version:"2.0"},蓝手帕:{dmg:"mental",roles:["support","debuff","poison"],euphoria:!0,version:"2.1"},数羊羔:{dmg:"mental",roles:["shield","heal","sustain"],euphoria:!1,version:"2.1"},阿尔古斯:{dmg:"reality",roles:["sub-dps","debuff","rank-up"],euphoria:!0,version:"2.1"},天使娜娜:{dmg:"mental",roles:["dps","extra-action","ultimate","control"],euphoria:!0,version:"2.2"},邓肯先生:{dmg:"reality",roles:["sub-dps","counter"],euphoria:!1,version:"2.2"},白朗姆:{dmg:"reality",roles:["control","support"],euphoria:!1,version:"2.2"},洛佩拉:{dmg:"reality",roles:["support","burn","extra-action","heal"],euphoria:!0,version:"2.2"},笃笃骨:{dmg:"mental",roles:["dps","poison"],euphoria:!0,version:"2.3"},纸信圈儿:{dmg:"reality",roles:["support","sub-dps","extra-action"],euphoria:!1,version:"2.3"},宽檐帽:{dmg:"mental",roles:["support","extra-action"],euphoria:!1,version:"2.3"},芭卡洛儿:{dmg:"mental",roles:["dps","impromptu","support"],euphoria:!1,version:"2.4"},图图石子:{dmg:"mental",roles:["heal","sustain","extra-action","support"],euphoria:!1,version:"2.4"},梁月:{dmg:"reality",roles:["dps","extra-action"],euphoria:!0,version:"2.5"},空脑袋:{dmg:"mental",roles:["heal","sustain","support"],euphoria:!1,version:"2.5"},菲林士多:{dmg:"mental",roles:["dps","ultimate","extra-action"],euphoria:!0,version:"2.5"},虚构集:{dmg:"reality",roles:["dps","ultimate"],euphoria:!0,version:"2.6"},阿莱夫:{dmg:"mental",roles:["support","impromptu","sub-dps"],euphoria:!1,version:"2.6"},冷周六:{dmg:"mental",roles:["dps","ultimate","control"],euphoria:!0,version:"2.7"},命名日:{dmg:"mental",roles:["support","sub-dps","ultimate"],euphoria:!1,version:"2.7"},库珀花环:{dmg:"mental",roles:["shield","sustain","support","impromptu"],euphoria:!1,version:"2.7"},诺谛卡:{dmg:"reality",roles:["dps","bloodtithe"],euphoria:!0,version:"2.8"},乌尔里希:{dmg:"reality",roles:["support","sub-dps","dynamo","extra-action"],euphoria:!0,version:"2.8"},嚼嚼松果:{dmg:"reality",roles:["dps","ultimate"],euphoria:!1,version:"2.8"},莫莉德尔:{dmg:"reality",roles:["support","ultimate","counter"],euphoria:!0,version:"2.8"},玛丽安娜:{dmg:"reality",roles:["sub-dps","support","bloodtithe"],euphoria:!1,version:"3.0"},卡戎:{dmg:"mental",roles:["support","dynamo","extra-action"],euphoria:!1,version:"3.0"},"艾吉奥·奥迪托雷":{dmg:"reality",roles:["dps","extra-action","poison","counter"],euphoria:!1,version:"S01"},卡珊德拉:{dmg:"reality",roles:["sub-dps","support","extra-action","ultimate"],euphoria:!1,version:"S01"},阿利克西欧斯:{dmg:"reality",roles:["dps","ultimate"],euphoria:!1,version:"S01"},野树莓:{dmg:"reality",roles:["heal","sustain","support","bloodtithe"],euphoria:!1,version:"3.1"},告死鸟:{dmg:"mental",roles:["dps","dynamo","extra-action"],euphoria:!1,version:"3.1"},贝丽尔:{dmg:"mental",roles:["dps","lingering-glow","extra-action","rank-up"],euphoria:!1,version:"3.2"},灰调蓝:{dmg:"mental",roles:["dps","dynamo","extra-action"],euphoria:!1,version:"3.2"},玛尔纱:{dmg:"reality",roles:["shield","sustain","support","lingering-glow"],euphoria:!1,version:"3.3"},伊戈尔:{dmg:"reality",roles:["dps","ultimate","extra-action"],euphoria:!1,version:"3.3"},鹭鸶剪:{dmg:"reality",roles:["dps","impromptu"],euphoria:!1,version:"3.4"},芦草结:{dmg:"mental",roles:["support"],euphoria:!1,version:"3.4"},程和光:{dmg:"reality",roles:["sub-dps","support","extra-action"],euphoria:!1,version:"3.4"},洛伦兹蝴蝶:{dmg:"mental",roles:["support","sub-dps","lingering-glow"],euphoria:!1,version:"3.5"},"《湖边的女人》":{dmg:"mental",roles:["sub-dps","support"],euphoria:!1,version:"3.5"},拉莫纳:{dmg:"mental",roles:["dps","poison"],euphoria:!1,version:"3.5"},哑谜:{dmg:"reality",roles:["shield","sustain","support","dynamo"],euphoria:!1,version:"3.6"},小瑞安侬:{dmg:"mental",roles:["support","sustain"],euphoria:!1,version:"3.7"},珐琅眼:{dmg:"reality",roles:["dps","conduit","support"],euphoria:!1,version:"3.7"},银装小春雀儿:{dmg:"reality",roles:["sub-dps","support","ultimate","extra-action"],euphoria:!1,version:"3.7"},无名者:{dmg:"mental",roles:["dps","ultimate"],euphoria:!1,version:"3.7"},回声谣:{dmg:"reality",roles:["heal","sustain","support","conduit"],euphoria:!1,version:"3.8"},奠基石:{dmg:"reality",roles:["dps","counter","shield"],euphoria:!1,version:"3.8"},双生舞伶:{dmg:"reality",roles:["dps","conduit"],euphoria:!1,version:"S02"},诺拉:{dmg:"reality",roles:["support","sub-dps"],euphoria:!1,version:"S02"},赫多涅:{dmg:"reality",roles:["support","sub-dps","conduit"],euphoria:!1,version:"3.9"},纳西索斯:{dmg:"mental",roles:["heal","sustain","support","ultimate"],euphoria:!1,version:"3.9"},狩勋女巫红弩箭:{dmg:"reality",roles:["dps","pursuit","extra-action"],euphoria:!1,version:"4.0"},格林杜尔:{dmg:"reality",roles:["sub-dps","support","extra-action"],euphoria:!1,version:"4.0"},德雷克:{dmg:"mental",roles:["sub-dps","support","lingering-glow"],euphoria:!1,version:"4.0"},佩施塔:{dmg:"reality",roles:["heal","sustain","support","pursuit"],euphoria:!1,version:"4.1"},伊芙琳:{dmg:"reality",roles:["dps","ultimate"],euphoria:!1,version:"4.1"},爱丝琳:{dmg:"reality",roles:["support","bloodtithe"],euphoria:!1,version:"4.2"},波泽蒂:{dmg:"reality",roles:["dps","bloodtithe"],euphoria:!1,version:"4.2"}};function xn(e,t){return e==="mental"?t==="zh"?"精神创伤":"Mental DMG":t==="zh"?"现实创伤":"Reality DMG"}function Tn(e,t){return(e||[]).map(a=>{let n=Ba[a];return n?t==="zh"?n.zh:n.en:a})}function zn(e,t=A()){let a="https://uttu.merui.net/profiles",n=ae(e);if(n){let c=Nn[n.name]||{dmg:"reality",roles:["dps"],euphoria:!1,version:""},l=t==="zh"?n.name:n.en||n.name,p=t==="zh"?`https://res1999.huijiwiki.com/wiki/${encodeURIComponent(n.name)}`:`https://reverse1999.fandom.com/wiki/${encodeURIComponent(String(n.en||n.name).replace(/ /g,"_"))}`;return{...n,cn:n.name,en:n.en,displayName:l,dmg:c.dmg,dmgLabel:xn(c.dmg,t),roles:[...c.roles],roleLabels:Tn(c.roles,t),euphoria:!!c.euphoria,version:c.version,wikiUrl:p,uttuUrl:a}}let r=pt(e);if(r){let c=["impromptu","dps"],l=t==="zh"?r.cn:r.en,p=t==="zh"?"https://res1999.huijiwiki.com/wiki/%E5%8D%B3%E5%85%B4%E5%92%92%E8%AF%AD":"https://reverse1999.fandom.com/wiki/Impromptu_Incantation";return{id:null,name:r.cn,cn:r.cn,en:r.en,aff:r.aff||"unknown",star:6,portrait:"",displayName:l,dmg:"mental",dmgLabel:xn("mental",t),roles:c,roleLabels:Tn(c,t),euphoria:!1,version:"2.4",wikiUrl:p,uttuUrl:a}}return null}var Dn=["impromptu","bloodtithe","dynamo","lingering-glow","conduit","pursuit","poison","burn","rank-up","extra-action","ultimate","counter","shield"],kr=new Map([["impromptu",1.35],["bloodtithe",1.35],["dynamo",1.35],["lingering-glow",1.35],["conduit",1.35],["pursuit",1.35],["poison",1.3],["burn",1.25],["rank-up",1.25],["extra-action",1],["ultimate",1],["counter",1.05],["shield",.85]]);function jn(e,t="",a=A()){let n=We(e,t),r=new Map,c=new Map,l=(y,$)=>{let v=kr.get(y);v&&r.set(y,(r.get(y)||0)+$*v)},p=(y,$,v)=>{if(!y)return;let S=Nn[y.name];if(S?.roles)for(let C of S.roles)l(C,$);v&&y.aff&&y.aff!=="unknown"&&c.set(y.aff,(c.get(y.aff)||0)+1)},u=new Set;for(let y of n)if(y.type==="char"&&y.char)u.add(y.char.id),p(y.char,1.5,!0);else if(y.type==="archetype"&&y.special)l("impromptu",3.5),y.special.aff&&y.special.aff!=="unknown"&&c.set(y.special.aff,(c.get(y.special.aff)||0)+1);else if(y.type==="flex"&&Array.isArray(y.chars)&&y.chars.length){let $=.9/y.chars.length;for(let S of y.chars)p(S,$,!1);let v=new Set(y.chars.map(S=>S.aff).filter(S=>S&&S!=="unknown"));if(v.size===1){let S=[...v][0];c.set(S,(c.get(S)||0)+1)}}let m=String(t??"").trim();if(m){let y=m.split(/[/／+、,，]/).map($=>$.trim()).filter(Boolean);for(let $ of y){let v=pt($);if(v){l("impromptu",3.5),c.size===0&&v.aff&&v.aff!=="unknown"&&c.set(v.aff,(c.get(v.aff)||0)+1);continue}let S=ae($);S&&p(S,1.8,!u.has(S.id)&&c.size===0)}}let b=[...r.entries()].filter(([,y])=>y>=1.2).sort((y,$)=>Math.abs($[1]-y[1])>.05?$[1]-y[1]:Dn.indexOf(y[0])-Dn.indexOf($[0])),d=[];for(let[y,$]of b){if(d.length>=2||d.length===1&&$<b[0][1]*.45)break;y==="shield"&&d.length>=1&&!d.includes("counter")||d.push(y)}let f=d.map(y=>{let $=Ba[y];return{key:y,label:$?a==="zh"?$.zh:$.en:y}}),h=[...c.entries()].sort((y,$)=>$[1]-y[1]).map(([y,$])=>{let v=$e[y]||$e.unknown;return{aff:y,label:a==="zh"?v.label:v.enLabel,count:$}});return{archetypes:f,afflatusCounts:h}}var Jt={en:new Map,zh:new Map},Hn=new Map,Xt={en:[],zh:[]},Cs=new Map,Es=[];function Fa(e){return String(e||A()).trim().toLowerCase().startsWith("en")?"en":"zh"}function Gn(e,t,a,n){let r=Fa(e);if(t&&typeof t=="object"){let c=Jt[r];c.clear();for(let[l,p]of Object.entries(t))c.set(l,p),Cs.set(l,p);if(c.has("生命的饥馑")&&!c.has("生命的饥谨")){let l=c.get("生命的饥馑");c.set("生命的饥谨",l),Cs.set("生命的饥谨",l)}}if(a&&typeof a=="object")for(let[c,l]of Object.entries(a))Hn.set(String(c).toLowerCase(),l);Array.isArray(n)&&(Xt[r]=n,Es.length=0,Es.push(...n))}function Cr(e){if(Jt[e].size)return Jt[e];let t=e==="en"?"zh":"en";return Jt[t].size?Jt[t]:Cs}function Er(e){if(Xt[e].length)return Xt[e];let t=e==="en"?"zh":"en";return Xt[t].length?Xt[t]:Es}function Kn(e,t){let a=String(e??"").trim();if(!a)return null;let n=Cr(t),r=n.get(a);if(!r){let c=Hn.get(a.toLowerCase());c&&(r=n.get(c))}return r||null}function Un(e,t=A()){let a=Fa(t),n=Kn(e,a);return n?{turns:n.turns,nameEn:n.nameEn,modeTag:n.modeTag||"",battlefield:n.battlefield||"",favoredText:n.favoredText||"",envRules:n.envRules||[],passives:n.passives||[],counterTips:n.counterTips||[],thresholds:n.thresholds||[]}:null}function As(e,t,a=A()){let n=Fa(a),c=Kn(e,n)?.thresholds||null;if(!Array.isArray(c)||c.length===0)return{currentStage:0,roman:"",scoreLabel:"",desc:"",nextStage:null,thresholds:[]};let l=Number(typeof t=="string"?t.replace(/,/g,"").trim():t),p=Number.isFinite(l)?l:0,u=0,m=c.map((f,h)=>{let y=Number(f.minScore)||0,$=p>=y;return $&&(u=h+1),{stage:h+1,roman:f.roman||"",minScore:y,score:f.score,scoreLabel:f.score,desc:f.desc,reached:$}}),b=u>0?m[u-1]:null,d=u<m.length?m[u]:null;return{currentStage:u,roman:b?b.roman:"",scoreLabel:b?b.scoreLabel:"",desc:b?b.desc:"",nextStage:d?{roman:d.roman,minScore:d.minScore,scoreLabel:d.scoreLabel,desc:d.desc}:null,thresholds:m}}function ks(e){return e?{stageNo:e.stageNo,code:e.code,name:e.name||e.nameCn||e.nameEn||"",modeTag:e.modeTag||"",enemies:e.enemies||"",envRules:e.envRules||[],passives:e.passives||[],counterTips:e.counterTips||[]}:null}function Vn(e,t=A()){if(e==null)return null;let a=Fa(t),n=Er(a);if(typeof e=="number"){let m=n.find(b=>b.stageNo===e)||null;return ks(m)}let c=(typeof e=="string"?e:String(e.name||"")).toLowerCase(),l=n.find(m=>(m.match||[]).some(b=>c.includes(String(b).toLowerCase())));if(l)return ks(l);let p=Number(typeof e=="object"?e.stage_no||e.stageNo:e),u=n.find(m=>m.stageNo===p)||null;return ks(u)}var Ms=[{key:"全部",zh:"全部",en:"All",shortEn:"All"},{key:"攻击",zh:"攻击",en:"ATK",shortEn:"ATK",wikiTagId:"1"},{key:"暴击",zh:"暴击",en:"Critical",shortEn:"Crit",wikiTagId:"2"},{key:"辅助",zh:"辅助",en:"Support",shortEn:"Support",wikiTagId:"5"},{key:"生存",zh:"生存",en:"Survival",shortEn:"Survival",wikiTagId:"4"},{key:"治疗",zh:"治疗",en:"Heal",shortEn:"Healing",wikiTagId:"3"}],Qt=new Map;for(let e of Ms)Qt.set(e.key,e),Qt.set(e.en.toLowerCase(),e),Qt.set(e.shortEn.toLowerCase(),e);var Wn={攻击力:"ATK",生命值:"HP",暴击率:"Critical Rate",暴击创伤:"Critical DMG",创伤加成:"DMG Bonus",受创减免:"DMG Taken Reduction",受创回复:"DMG Heal",术法威力:"Incantation Might",仪式威力:"Ultimate Might",治疗率:"Healing Done",现实防御:"Reality DEF",精神防御:"Mental DEF"},ut=[{id:"1583",name:"柔软的誓言",en:"A Sapling's Resolve",star:6,version:"4.2",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1582",name:"食梦者之梦",en:"The Dream-Eater's Dream",star:6,version:"4.2",stat:"暴击创伤",statEn:"Critical DMG",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1581",name:"可食用谜题",en:"An Edible Puzzle",star:6,version:"4.1",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1580",name:"纯洁的棺床",en:"The Coffin of Purity",star:6,version:"4.1",stat:"受创回复",statEn:"DMG Heal",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3200,rDef:160,mDef:160}},{id:"1579",name:"灵知当齐一",en:"Flows in All Things Alike",star:6,version:"4.0",stat:"攻击力",statEn:"ATK",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1578",name:"宿命之向背",en:"To Choose Against Fate",star:6,version:"4.0",stat:"暴击创伤",statEn:"Critical DMG",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1577",name:"立于风暴脊",en:"Atop the Tempest",star:6,version:"4.0",stat:"攻击力",statEn:"ATK",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1576",name:"拢于心潮间",en:"Tides Held Within",star:6,version:"3.9",stat:"攻击力",statEn:"ATK",tags:["治疗","辅助"],tagsEn:["Heal","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1575",name:"宣告以弦鸣",en:"Arrow of Verdict",star:6,version:"3.9",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:3200,rDef:150,mDef:150}},{id:"1574",name:"光影的栖所",en:"Where Light and Shadows Rest",star:6,version:"3.8",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2800,rDef:160,mDef:160}},{id:"1573",name:"光之外的梦",en:"A Dream Beyond Light",star:6,version:"3.8",stat:"攻击力",statEn:"ATK",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1572",name:"科学编舞法",en:"The Dance of Science",star:6,version:"s02",stat:"暴击创伤",statEn:"Critical DMG",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:3e3,rDef:160,mDef:140}},{id:"1571",name:"艺术原子能",en:"The Art of Atoms",star:6,version:"s02",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:3e3,rDef:140,mDef:160}},{id:"1570",name:"圣歌应缄默",en:"The Silent Anthem",star:6,version:"3.7",stat:"暴击创伤",statEn:"Critical DMG",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:3e3,rDef:160,mDef:140}},{id:"1569",name:"蜕至我为我",en:"Until I Am Me",star:6,version:"3.7",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:3e3,rDef:140,mDef:160}},{id:"1568",name:"昨日雨声轻",en:"The Soft Rain of Yesterday",star:6,version:"3.7",stat:"受创减免",statEn:"DMG Taken Reduction",tags:["辅助"],tagsEn:["Support"],stats60:{atk:390,hp:3e3,rDef:160,mDef:160}},{id:"1567",name:"解答的边界",en:"The Riddle's Limit",star:6,version:"3.6",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:3200,rDef:140,mDef:140}},{id:"1566",name:"世界多喧闹",en:"Drown Out the Hustle",star:6,version:"3.5",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:2800,rDef:140,mDef:160}},{id:"1565",name:"振翅一瞬间",en:"The Fluttering Moment",star:6,version:"3.5",stat:"暴击率",statEn:"Critical Rate",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:2800,rDef:160,mDef:140}},{id:"1564",name:"功名尘与土",en:"All Honor is but Dust",star:6,version:"3.4",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:2600,rDef:150,mDef:150}},{id:"1563",name:"天地一悠游",en:"Wayfarer of the Dao",star:6,version:"3.4",stat:"暴击创伤",statEn:"Critical DMG",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:390,hp:2800,rDef:150,mDef:150}},{id:"1562",name:"行至阿刻戎",en:"Across the Acheron",star:6,version:"3.3",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2800,rDef:150,mDef:150}},{id:"1561",name:"我心如赤焰",en:"Singleness of Heart",star:6,version:"3.3",stat:"暴击率",statEn:"Critical Rate",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1560",name:"无意识梦魇",en:"Shadows in the Subconscious",star:6,version:"3.2",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:370,hp:2600,rDef:160,mDef:160}},{id:"1559",name:"跃过命运线",en:"Her Willful Leap",star:6,version:"3.2",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1558",name:"千万次应验",en:"The Thousandfold Fate",star:6,version:"3.2",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:390,hp:2600,rDef:150,mDef:150}},{id:"1557",name:"生者的苦旅",en:"Bitter March of the Living",star:6,version:"3.1",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1556",name:"流浪即兴曲",en:"The Wandering Improviser",star:6,version:"3.1",stat:"生命值",statEn:"HP",tags:["治疗","生存","辅助"],tagsEn:["Heal","Survival","Support"],stats60:{atk:320,hp:3800,rDef:160,mDef:160}},{id:"1555",name:"汇入涓流中",en:"Into the Gentle Current",star:6,version:"s01",stat:"生命值",statEn:"HP",tags:["暴击","生存"],tagsEn:["Critical","Survival"],stats60:{atk:360,hp:3800,rDef:140,mDef:140}},{id:"1554",name:"向种子呢喃",en:"Buds Yet to Bloom",star:6,version:"3.0",stat:"暴击率",statEn:"Critical Rate",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1553",name:"归乡哀悼词",en:"Homecoming Lament",star:6,version:"3.0",stat:"生命值",statEn:"HP",tags:["暴击","生存"],tagsEn:["Critical","Survival"],stats60:{atk:360,hp:3800,rDef:140,mDef:140}},{id:"1552",name:"史诗的终点",en:"An Epic's End",star:6,version:"s01",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1551",name:"钟响于暮色",en:"As the Bell Tolls",star:6,version:"s01",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1550",name:"思维一激灵",en:"A Tingle of a Thought",star:6,version:"2.8",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1549",name:"家庭指导员",en:"Family Mentor",star:6,version:"2.8",stat:"生命值",statEn:"HP",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1548",name:"心音墓志铭",en:"Embrace the Past",star:6,version:"2.8",stat:"生命值",statEn:"HP",tags:["暴击","生存"],tagsEn:["Critical","Survival"],stats60:{atk:390,hp:4300,rDef:90,mDef:90}},{id:"1547",name:"春日轻步至",en:"Aurora After Winter",star:6,version:"2.7",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1546",name:"双焦点问答",en:"Never-Ending Q&A",star:6,version:"2.7",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2800,rDef:150,mDef:150}},{id:"1545",name:"脑室即囚室",en:"Mental Cage",star:6,version:"2.6",stat:"术法威力",statEn:"Incantation Might",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:2800,rDef:160,mDef:150}},{id:"1544",name:"最后的投掷",en:"The Final Roll",star:6,version:"2.6",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2800,rDef:150,mDef:160}},{id:"1543",name:"造梦的预演",en:"Rehearsal of Dreams",star:6,version:"2.5",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:2800,rDef:160,mDef:160}},{id:"1542",name:"收到请回答",en:"Ready on Call",star:6,version:"2.5",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:390,hp:2600,rDef:150,mDef:150}},{id:"1541",name:"惶然的贝壳",en:"Cracks in the Shell",star:6,version:"2.4",stat:"攻击力",statEn:"ATK",tags:["治疗","辅助"],tagsEn:["Heal","Support"],stats60:{atk:360,hp:2800,rDef:160,mDef:160}},{id:"1540",name:"离别变奏曲",en:"Addio Coda",star:6,version:"2.4",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2800,rDef:140,mDef:160}},{id:"1539",name:"秒针栖息地",en:"On the Hand of Time",star:6,version:"2.3",stat:"暴击创伤",statEn:"Critical DMG",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1538",name:"无韵律跳步",en:"Offbeat Strides",star:6,version:"2.3",stat:"攻击力",statEn:"ATK",tags:["攻击","生存"],tagsEn:["ATK","Survival"],stats60:{atk:360,hp:2800,rDef:160,mDef:160}},{id:"1537",name:"第三次信任",en:"The Third Commitment",star:6,version:"2.2",stat:"生命值",statEn:"HP",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:340,hp:2800,rDef:160,mDef:160}},{id:"1536",name:"非物质真情",en:"Transcendent Love",star:6,version:"2.2",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:390,hp:2600,rDef:150,mDef:150}},{id:"1535",name:"微渺的愿景",en:"Tiny Wish",star:6,version:"2.3",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:340,hp:3e3,rDef:160,mDef:160}},{id:"1534",name:"寻入夜深处",en:"Stray Off the Path",star:6,version:"2.1",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:150,mDef:150}},{id:"1533",name:"女佣看见了",en:"And the Maid Says",star:6,version:"2.1",stat:"暴击率",statEn:"Critical Rate",tags:["辅助","暴击"],tagsEn:["Support","Critical"],stats60:{atk:360,hp:2600,rDef:160,mDef:160}},{id:"1532",name:"漫行如泉流",en:"Starlight Wellspring",star:6,version:"2.0",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2200,rDef:150,mDef:170}},{id:"1531",name:"不可诉之轻",en:"The Unbearable Lightness",star:6,version:"2.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:370,hp:2200,rDef:170,mDef:160}},{id:"1530",name:"来自最深处",en:"From the Depths",star:6,version:"2.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击","生存"],tagsEn:["ATK","Survival"],stats60:{atk:380,hp:1600,rDef:180,mDef:190}},{id:"1529",name:"渐近的雨声",en:"Approaching Rain",star:6,version:"1.9",stat:"术法威力",statEn:"Incantation Might",tags:["生存"],tagsEn:["Survival"],stats60:{atk:340,hp:2800,rDef:190,mDef:150}},{id:"1528",name:"勇敢者赠言",en:"The Fighter's Best Wishes",star:6,version:"1.9",stat:"生命值",statEn:"HP",tags:["生存"],tagsEn:["Survival"],stats60:{atk:300,hp:2800,rDef:170,mDef:190}},{id:"1527",name:"行进的步音",en:"Steps Forward",star:6,version:"1.9",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:390,hp:2e3,rDef:160,mDef:160}},{id:"1526",name:"故尝试证明",en:"For Rehabilitation",star:6,version:"1.8",stat:"暴击率",statEn:"Critical Rate",tags:["暴击","攻击"],tagsEn:["Critical","ATK"],stats60:{atk:360,hp:2100,rDef:180,mDef:180}},{id:"1525",name:"黎明将到来",en:"Dawn Is Coming",star:6,version:"1.8",stat:"治疗率",statEn:"Healing Done",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:360,hp:2700,rDef:150,mDef:180}},{id:"1524",name:"另一个故事",en:"Another Story",star:6,version:"1.7",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2200,rDef:140,mDef:180}},{id:"1523",name:"敲响这窄门",en:"Knock on the Door",star:6,version:"1.7",stat:"暴击率",statEn:"Critical Rate",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:380,hp:2400,rDef:150,mDef:160}},{id:"1522",name:"此刻无新事",en:"Same Old Story",star:6,version:"1.6",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:370,hp:1900,rDef:160,mDef:170}},{id:"1521",name:"在四方城外",en:"Outside the City",star:6,version:"1.6",stat:"暴击率",statEn:"Critical Rate",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:370,hp:2400,rDef:170,mDef:160}},{id:"1515",name:"漫长悄悄话",en:"Long Night Talk",star:6,version:"1.5",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2e3,rDef:170,mDef:160}},{id:"1514",name:"请保持平衡",en:"Balance, Please",star:6,version:"1.4",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2200,rDef:170,mDef:170}},{id:"1513",name:"沉默与向往",en:"Silent and Adoring",star:6,version:"1.4",stat:"攻击力",statEn:"ATK",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:350,hp:2e3,rDef:170,mDef:170}},{id:"1512",name:"可度量之心",en:"The Carat of a Heart",star:6,version:"1.3",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:340,hp:2600,rDef:160,mDef:160}},{id:"1511",name:"在仙境之外",en:"Beyond Wonderland",star:6,version:"1.2",stat:"生命值",statEn:"HP",tags:["攻击","暴击","治疗"],tagsEn:["ATK","Critical","Heal"],stats60:{atk:350,hp:2600,rDef:150,mDef:160}},{id:"1510",name:"必要的记录",en:"His Bounden Duty",star:6,version:"1.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击","治疗"],tagsEn:["ATK","Heal"],stats60:{atk:410,hp:2e3,rDef:160,mDef:160}},{id:"1509",name:"大娱乐至上",en:"Luxurious Leisure",star:6,version:"1.1",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2200,rDef:170,mDef:170}},{id:"1508",name:"好奇心宝贝",en:"That Inquisitive Dear",star:6,version:"1.0",stat:"治疗率",statEn:"Healing Done",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:360,hp:2600,rDef:180,mDef:160}},{id:"1507",name:"掌声如雷鸣",en:"Thunderous Applause",star:6,version:"1.0",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:330,hp:2200,rDef:180,mDef:170}},{id:"1504",name:"夜色亵渎者",en:"Blasphemer of Night",star:6,version:"1.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:2200,rDef:180,mDef:180}},{id:"1503",name:"第二次生命",en:"Her Second Life",star:6,version:"1.0",stat:"攻击力",statEn:"ATK",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:350,hp:2800,rDef:120,mDef:220}},{id:"1502",name:"跳房子游戏",en:"Hopscotch",star:6,version:"1.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:370,hp:2200,rDef:150,mDef:200}},{id:"1501",name:"美丽新世界",en:"Brave New World",star:6,version:"1.0",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:370,hp:2200,rDef:200,mDef:150}},{id:"4104",name:"笑语欢声",en:"Laughter and Laughter",star:5,version:"1.0",stat:"受创减免",statEn:"DMG Taken Reduction",tags:["治疗","生存"],tagsEn:["Heal","Survival"],stats60:{atk:280,hp:2200,rDef:150,mDef:150}},{id:"4103",name:"自由的心",en:"A Free Heart",star:5,version:"1.0",stat:"生命值",statEn:"HP",tags:["生存"],tagsEn:["Survival"],stats60:{atk:260,hp:2200,rDef:160,mDef:160}},{id:"1454",name:"拾级所至",en:"Where the Stairs Lead",star:5,version:"4.2",stat:"攻击力",statEn:"ATK",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:340,hp:2200,rDef:120,mDef:120}},{id:"1453",name:"夜以继夜",en:"Night After Night",star:5,version:"4.2",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:260,hp:2800,rDef:140,mDef:140}},{id:"1452",name:"完满之路",en:"The Path to Perfection",star:5,version:"4.1",stat:"创伤加成",statEn:"DMG Bonus",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1451",name:"当下之喜",en:"Living in the Moment",star:5,version:"4.0",stat:"暴击率",statEn:"Critical Rate",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1450",name:"以饰真相",en:"Dressing Up the Truth",star:5,version:"3.9",stat:"攻击力",statEn:"ATK",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:1800,rDef:120,mDef:120}},{id:"1449",name:"暂别旧夜",en:"Farewell to the Old Night",star:5,version:"3.8",stat:"生命值",statEn:"HP",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2200,rDef:120,mDef:120}},{id:"1448",name:"成长阵痛",en:"Growing Pains",star:5,version:"3.7",stat:"攻击力",statEn:"ATK",tags:["辅助"],tagsEn:["Support"],stats60:{atk:360,hp:1800,rDef:120,mDef:120}},{id:"1447",name:"天助自助",en:"Luck Be a Lady",star:5,version:"3.5",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:1800,rDef:120,mDef:120}},{id:"1446",name:"无事听风",en:"The Wind's Listener",star:5,version:"3.4",stat:"创伤加成",statEn:"DMG Bonus",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1445",name:"世多别离",en:"Parting's Quiet Lament",star:5,version:"3.3",stat:"暴击创伤",statEn:"Critical DMG",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1444",name:"“倒影”所指",en:"In Their Figures",star:5,version:"3.2",stat:"创伤加成",statEn:"DMG Bonus",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1443",name:"碑文已逝",en:"Faded Epitaphs",star:5,version:"3.1",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1442",name:"偷天换日",en:"Substitutes and Simulacra",star:5,version:"3.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:260,hp:2600,rDef:140,mDef:140}},{id:"1441",name:"路边尘埃",en:"Dust on the Roadside",star:5,version:"2.8",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1440",name:"新旧歌谣",en:"Melodies Old and New",star:5,version:"2.7",stat:"生命值",statEn:"HP",tags:["治疗","辅助"],tagsEn:["Heal","Support"],stats60:{atk:260,hp:2600,rDef:150,mDef:150}},{id:"1439",name:"镜头注脚",en:"Off the Scene",star:5,version:"2.6",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:260,hp:2600,rDef:200,mDef:100}},{id:"1438",name:"惊魂拍档",en:"Your Friendly Exorcist",star:5,version:"2.5",stat:"攻击力",statEn:"ATK",tags:["辅助"],tagsEn:["Support"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1437",name:"纵情一曲",en:"Belt It Out",star:5,version:"2.4",stat:"攻击力",statEn:"ATK",tags:["辅助"],tagsEn:["Support"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1436",name:"迷途以外",en:"One with the Flow",star:5,version:"2.3",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:280,hp:2400,rDef:150,mDef:150}},{id:"1435",name:"留置心底",en:"The Severed and the Rest",star:5,version:"2.2",stat:"精神防御",statEn:"Mental DEF",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1434",name:"落于现象",en:"Falling for a Sweet Phenomenon",star:5,version:"2.2",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:360,hp:1900,rDef:120,mDef:120}},{id:"1433",name:"无人问津",en:"The Loner",star:5,version:"2.1",stat:"生命值",statEn:"HP",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:280,hp:2600,rDef:140,mDef:140}},{id:"1432",name:"绘声绘色",en:"Spinning Yarns",star:5,version:"2.1",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1431",name:"自食苦果",en:"You Deserve It",star:5,version:"2.0",stat:"治疗率",statEn:"Healing Done",tags:["攻击","治疗"],tagsEn:["ATK","Heal"],stats60:{atk:330,hp:1900,rDef:150,mDef:130}},{id:"1430",name:"黯然失色",en:"Her Mournful Face",star:5,version:"2.0",stat:"攻击力",statEn:"ATK",tags:["攻击","治疗"],tagsEn:["ATK","Heal"],stats60:{atk:360,hp:1900,rDef:130,mDef:120}},{id:"1429",name:"踽踽独行",en:"Going Along Alone",star:5,version:"1.9",stat:"攻击力",statEn:"ATK",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:320,hp:2100,rDef:140,mDef:130}},{id:"1428",name:"形影相随",en:"In the Shadow",star:5,version:"1.9",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:1100,rDef:150,mDef:140}},{id:"1427",name:"无声注视",en:"Silent Gaze",star:5,version:"1.8",stat:"攻击力",statEn:"ATK",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:310,hp:1800,rDef:150,mDef:140}},{id:"1426",name:"夜夜亦然",en:"Night After Night",star:5,version:"1.8",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:340,hp:1500,rDef:140,mDef:140}},{id:"1425",name:"齿轮之外",en:"Beyond the Gears",star:5,version:"1.7",stat:"仪式威力",statEn:"Ultimate Might",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:310,hp:2e3,rDef:140,mDef:150}},{id:"1424",name:"昨日往事",en:"His Tail",star:5,version:"1.7",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:320,hp:1900,rDef:140,mDef:140}},{id:"1423",name:"崭新一页",en:"A New Leaf",star:5,version:"1.6",stat:"受创减免",statEn:"DMG Taken Reduction",tags:["生存"],tagsEn:["Survival"],stats60:{atk:280,hp:2200,rDef:150,mDef:150}},{id:"1422",name:"茶歇时间",en:"Tea Break",star:5,version:"1.6",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:320,hp:1900,rDef:140,mDef:140}},{id:"1421",name:"勇往直前",en:"Let's Set Sail",star:5,version:"1.5",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:300,hp:2e3,rDef:150,mDef:140}},{id:"1420",name:"步此苦旅",en:"Take the Hard Journey",star:5,version:"1.5",stat:"治疗率",statEn:"Healing Done",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:280,hp:2e3,rDef:150,mDef:160}},{id:"1414",name:"荒唐余生",en:"Remaining Absurdity",star:5,version:"1.4",stat:"现实防御",statEn:"Reality DEF",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:280,hp:2e3,rDef:190,mDef:120}},{id:"1413",name:"食足餮满",en:"A Satisfied Eater",star:5,version:"1.4",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:310,hp:2e3,rDef:140,mDef:140}},{id:"1411",name:"远大前程",en:"Her Bright Future",star:5,version:"1.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:300,hp:2e3,rDef:150,mDef:140}},{id:"1407",name:"午后小憩",en:"An Afternoon Nap",star:5,version:"1.0",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:280,hp:2e3,rDef:140,mDef:140}},{id:"1405",name:"示我以真",en:"Decode",star:5,version:"1.0",stat:"治疗率",statEn:"Healing Done",tags:["治疗","生存"],tagsEn:["Heal","Survival"],stats60:{atk:300,hp:1800,rDef:150,mDef:150}},{id:"1404",name:"无束无拘",en:"The Footloose",star:5,version:"1.0",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:310,hp:2e3,rDef:140,mDef:140}},{id:"1402",name:"明日亦然",en:"Tomorrow Also",star:5,version:"1.0",stat:"暴击创伤",statEn:"Critical DMG",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:290,hp:2e3,rDef:140,mDef:160}},{id:"1401",name:"心驰神往",en:"Yearning Desire",star:5,version:"1.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:300,hp:1800,rDef:160,mDef:140}},{id:"1310",name:"静谧",en:"Meek",star:4,version:"1.0",stat:"治疗率",statEn:"Healing Done",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:210,hp:1400,rDef:110,mDef:110}},{id:"1309",name:"绿毒",en:"Venomous",star:4,version:"1.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:220,hp:1200,rDef:120,mDef:110}},{id:"1308",name:"无餍",en:"Covet",star:4,version:"1.0",stat:"暴击率",statEn:"Critical Rate",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:200,hp:1400,rDef:110,mDef:110}},{id:"1307",name:"崇奉",en:"Bow",star:4,version:"1.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:220,hp:1300,rDef:110,mDef:110}},{id:"1306",name:"领航",en:"Navigating",star:4,version:"1.0",stat:"受创减免",statEn:"DMG Taken Reduction",tags:["生存"],tagsEn:["Survival"],stats60:{atk:190,hp:1400,rDef:120,mDef:120}}],Na={en:new Map,zh:new Map};function qn(e,t){let a=String(e||"").trim().toLowerCase().startsWith("en")?"en":"zh";if(!t||typeof t!="object")return;let n=Na[a];n.clear();for(let[r,c]of Object.entries(t))n.set(String(r),c)}var ea=new Map,xt=new Map;for(let e of ut)ea.set(String(e.id),e),xt.set(e.name.normalize("NFKC").trim().toLowerCase(),e),e.en&&xt.set(e.en.normalize("NFKC").trim().toLowerCase(),e);var Ar=new Map([["the unknown artist","1433"],["the carat of a heart","1512"]]);for(let[e,t]of Ar.entries()){let a=ea.get(t);a&&!xt.has(e)&&xt.set(e,a)}function ta(e){return`./assets/psychubes/bg_${[4,5,6].includes(Number(e))?Number(e):6}.webp`}function mt(e){return`./assets/psychubes/${e}.webp`}function Ie(e){if(e&&typeof e=="object"&&e.id)return ea.get(String(e.id))||e;let t=String(e??"").normalize("NFKC").trim();if(!t)return null;if(ea.has(t))return ea.get(t);let a=t.toLowerCase();if(xt.has(a))return xt.get(a);for(let n of ut)if(n.name.includes(t)||t.includes(n.name)||n.en&&n.en.toLowerCase()===a)return n;if(a.length>=4){for(let n of ut)if(n.en&&n.en.toLowerCase().includes(a))return n}return null}function Ae(e,t=A()){let a=Ie(e);return a?t==="zh"?a.name:a.en||a.name:String(e??"").trim()}function ft(e,t=A()){let a=typeof e=="object"&&e!==null?e:Ie(e);if(!a){let n=String(e??"").trim();return t==="zh"?n:Wn[n]||n}return t==="zh"?a.stat:a.statEn||Wn[a.stat]||a.stat}function xs(e,t=A()){let a=String(e??"").trim(),n=Qt.get(a)||Qt.get(a.toLowerCase());return n?t==="zh"?n.zh:n.en:a}function Yn(e,t){let a=String(t??"").normalize("NFKC").trim().toLowerCase();return a?e?!!(String(e.id||"").toLowerCase().includes(a)||String(e.name||"").normalize("NFKC").toLowerCase().includes(a)||String(e.en||"").normalize("NFKC").toLowerCase().includes(a)||String(e.stat||"").normalize("NFKC").toLowerCase().includes(a)||String(e.statEn||"").toLowerCase().includes(a)||String(e.version||"").toLowerCase().includes(a)||Array.isArray(e.tags)&&e.tags.some(n=>String(n).toLowerCase().includes(a))||Array.isArray(e.tagsEn)&&e.tagsEn.some(n=>String(n).toLowerCase().includes(a))):!1:!0}function Ts(e,t=A()){let a=Ie(e);if(!a)return null;let n=String(t||A()).trim().toLowerCase().startsWith("en")?"en":"zh",r=Na[n]?.get(String(a.id))||Na.zh.get(String(a.id))||Na.en.get(String(a.id))||null,c=Ae(a,n),l=ft(a,n),p=n==="zh"?`https://res1999.huijiwiki.com/wiki/${encodeURIComponent(a.name)}`:`https://reverse1999.fandom.com/wiki/${encodeURIComponent(String(a.en||a.name).replace(/ /g,"_"))}`,u=r?.passive||"",m=r?.subStat||"";return{...a,displayName:c,displayStat:l,stats60:a.stats60?{...a.stats60,subStat:m,subStatEn:n==="en"?m:"",subStatZh:n==="zh"?m:""}:null,passiveEn:n==="en"?u:"",passiveZh:n==="zh"?u:"",passive:u,wikiUrl:p}}var aa={pos:{labelEn:"Pos Status",labelZh:"属性增益",badgeClass:"is-pos"},neg:{labelEn:"Neg Status",labelZh:"负面状态",badgeClass:"is-neg"},control:{labelEn:"Control",labelZh:"控制状态",badgeClass:"is-control"},stats:{labelEn:"Stats Down / Up",labelZh:"数值增减",badgeClass:"is-stats"},special:{labelEn:"Special / Force Field",labelZh:"特殊 / 术阵",badgeClass:"is-special"},boss:{labelEn:"Boss Mechanic",labelZh:"首领专属词条",badgeClass:"is-boss"}};function Zn(e){return String(e??"").normalize("NFKC").trim().replace(/^[\[\]【】「」『』]+|[\[\]【】「」『』]+$/g,"").replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/\s+/g," ").trim().toLowerCase()}var Ds={en:new Map,zh:new Map};function Jn(e){return String(e||A()).trim().toLowerCase().startsWith("en")?"en":"zh"}function Xn(e,t){let a=Jn(e);if(!Array.isArray(t))return;let n=Ds[a];n.clear();for(let r of t){let c=[r.key,r.en,r.zh,...r.aliases||[]];for(let l of c){let p=Zn(l);p&&!n.has(p)&&n.set(p,r)}}}function Ls(e,t=A()){let a=Zn(e);if(!a)return null;let n=Jn(t),r=Ds[n],c=Ds[n==="en"?"zh":"en"],l=r.get(a)||c.get(a);if(!l)return null;let p=aa[l.category]||aa.special;return{...l,name:n==="zh"?l.zh:l.en,categoryLabel:n==="zh"?p.labelZh:p.labelEn,badgeClass:p.badgeClass,desc:l.desc??(n==="zh"?l.descZh:l.descEn)??""}}var Qn={en:{all:"All",pending:"Pending",approved:"Approved",rejected:"Rejected",removed:"Removed",local:"Local Archive"},zh:{all:"全部",pending:"待审核",approved:"已通过",rejected:"已拒绝",removed:"已移除",local:"本地存档"}},Mr=["all","pending","approved","rejected"],et=20,K=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),xr=new Intl.DateTimeFormat("en-US",{dateStyle:"short",timeStyle:"short",timeZone:"Asia/Shanghai"}),Tr=new Intl.DateTimeFormat("zh-CN",{dateStyle:"short",timeStyle:"short",timeZone:"Asia/Shanghai"});function Oe(e){return e==="en"||e==="zh"?e:typeof e=="string"&&e.trim()?e.trim().toLowerCase().startsWith("zh")?"zh":"en":typeof A=="function"?A():typeof document<"u"&&document.body?.dataset?.lang==="zh"?"zh":"en"}function tt(e){let t=Oe(e);return typeof R=="function"?R(t):t!=="zh"}function Dr(e){return tt(e)?Qn.en:Qn.zh}function Lr(e,t){return typeof U=="function"?U(e,t):typeof je=="function"?je(e):String(e??"").trim()}function ei(e,t){let a=Oe(t);if(typeof ne=="function"){let n=ne(e,a);if(n)return n}if(tt(a)){if(e==="zero")return"All P0";if(e==="max")return"Max Portray"}else{if(e==="zero")return"全 0 塑造";if(e==="max")return"全满塑造"}return String(e??"")}function Rr(e,t){if(!e)return"";let a=e instanceof Date?e:new Date(e);return Number.isFinite(a.getTime())?(t?xr:Tr).format(a):String(e)}function Pr(e,t){let a=Date.parse(e?.created_at||""),n=Date.parse(t?.created_at||""),r=Number.isFinite(a),c=Number.isFinite(n);return r&&c&&n!==a?n-a:r!==c?c?1:-1:String(t?.id??"").localeCompare(String(e?.id??""))}function za(e=Oe()){let t=tt(e),a=t?"Email (Optional)":"联系方式（选填）",n=t?"e.g. yourname@example.com":"例如：QQ 123456789 或邮箱",r=t?"Used by moderators to contact you via email if clarification is needed. Never shown publicly.":"若成绩有疑问，方便管理员联系你。联系方式仅审核管理员可见。";return`<div class="field">
  <label for="submissionContact">${K(a)}</label>
  <input id="submissionContact" name="contact" maxlength="120" inputmode="${t?"email":"text"}"
    placeholder="${K(n)}" aria-describedby="submissionContactHint">
  <span class="field-hint" id="submissionContactHint">${K(r)}</span>
</div>`}var fl=za();function Rs(e,t=Oe()){let a=typeof e=="string"?e:(Array.isArray(e)?e[0]:e)?.contact;return a?`<p class="review-contact">${tt(t)?"Contact: ":"联系方式："}${K(a)}</p>`:""}function Ps(e,t,a=Oe()){let n=tt(a),r=e.closest(".review-actions"),c=r.parentElement.querySelector(".rejection-form");if(c){c.elements.namedItem("reason").focus();return}let l=n?{ariaLabel:"Reject Submission",reasonLabel:"Rejection Reason",placeholder:"Enter 2–200 characters",hint:'The submitter can view this reason under "My Submissions".',cancel:"Cancel",confirm:"Confirm Reject",submitting:"Submitting…",lengthError:"Rejection reason must be 2–200 characters.",fallbackError:"Submission failed. Please try again."}:{ariaLabel:"拒绝成绩",reasonLabel:"拒绝理由",placeholder:"请填写 2–200 字",hint:"投稿者可以在「我的投稿」查看这条理由。",cancel:"取消",confirm:"确认拒绝",submitting:"正在提交…",lengthError:"拒绝理由需要 2–200 个字符。",fallbackError:"提交失败，请重试。"},p=document.createElement("form");p.className="rejection-form",p.noValidate=!0,p.setAttribute("aria-label",l.ariaLabel),p.innerHTML=`<label class="field">${K(l.reasonLabel)}
    <textarea name="reason" rows="3" maxlength="200" required placeholder="${K(l.placeholder)}"></textarea>
    <span class="field-hint">${K(l.hint)}</span>
  </label><p class="rejection-error" role="alert"></p>
  <div class="form-actions"><button type="button" class="outline-btn">${K(l.cancel)}</button>
    <button type="submit" class="danger-btn">${K(l.confirm)}</button></div>`;let u=p.elements.namedItem("reason"),m=p.querySelector('button[type="button"]'),b=p.querySelector('button[type="submit"]'),d=p.querySelector('[role="alert"]');function f(){p.remove(),e.isConnected&&e.focus()}m.addEventListener("click",f),p.addEventListener("keydown",h=>{h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),b.disabled||f())}),p.addEventListener("submit",async h=>{if(h.preventDefault(),h.stopPropagation(),b.disabled)return;let y=u.value.trim(),$=Array.from(y).length;if($<2||$>200){d.textContent=l.lengthError,u.focus();return}d.textContent="",b.disabled=m.disabled=u.disabled=!0,b.textContent=l.submitting;try{await t(y),p.remove()}catch(v){d.textContent=v?.message||l.fallbackError,b.disabled=m.disabled=u.disabled=!1,b.textContent=l.confirm,u.focus()}}),r.after(p),u.focus()}function ti(e,{client:t,ownerId:a,table:n,columns:r,describe:c,offlineRows:l=null,onClearOffline:p=null,lang:u=Oe()}={}){let m=Oe(u),b=tt(m),d=Dr(m),f=Array.isArray(l),h=f?l:null,y=b?{heading:"My Submissions",subtitleOnline:"Track moderation progress for your current submitter identity. Guest submissions are stored per browser.",subtitleOffline:"Offline preview mode — showing submissions archived locally in this browser.",noIdentityTitle:"No submissions available to view",noIdentityBody:"Submit a score first, then return here to track review status and moderator notes.",filterAriaLabel:"Filter by review status",refresh:"Refresh ↻",clearOffline:"Clear Local Submissions",loading:"Loading submissions…",loadError:"Unable to load submission progress right now. Click Refresh to try again.",emptyOfflineTitle:"No local submissions yet",emptyOfflineBody:"Submit a run in offline preview mode to archive it locally in this browser.",emptyStatusTitle:"No submissions with this status",lineupPrefix:"Lineup · ",submittedPrefix:"Submitted ",rejectedLabel:"Rejection Reason: ",rejectedFallback:"No reason provided by moderator.",removedLabel:"Removal Reason: ",prevPage:"Previous",nextPage:"Next"}:{heading:"我的投稿",subtitleOnline:"查看当前投稿身份的审核进度。使用昵称投稿后，请在原浏览器查看。",subtitleOffline:"当前为离线预览模式，正在展示本浏览器中保存的本地存档投稿。",noIdentityTitle:"当前没有可查询的投稿",noIdentityBody:"提交成绩后，可以回到这里查看审核进度与管理员回复。",filterAriaLabel:"筛选审核状态",refresh:"刷新 ↻",clearOffline:"清空本地测试投稿",loading:"正在读取投稿…",loadError:"审核进度暂时无法读取，请点击刷新重试。",emptyOfflineTitle:"暂无本地测试投稿",emptyOfflineBody:"在离线预览模式下提交成绩后，会保存在本浏览器中并显示在这里。",emptyStatusTitle:"暂无此状态的投稿",lineupPrefix:"配队 · ",submittedPrefix:"投稿于 ",rejectedLabel:"拒绝理由：",rejectedFallback:"管理员未填写理由。",removedLabel:"移除原因：",prevPage:"上一页",nextPage:"下一页"};if(e.innerHTML=`<div class="section-header"><div><h2>${K(y.heading)}</h2>
    <p class="section-subtitle">${K(f?y.subtitleOffline:y.subtitleOnline)}</p>
    </div></div>`,!f&&(!t||!a)){e.insertAdjacentHTML("beforeend",`<div class="empty-state"><h3>${K(y.noIdentityTitle)}</h3><p>${K(y.noIdentityBody)}</p></div>`);return}let $=f&&h.length>0&&typeof p=="function";e.insertAdjacentHTML("beforeend",`<div class="moderation-tabs" role="group" aria-label="${K(y.filterAriaLabel)}">
    ${Mr.map(L=>`<button class="outline-btn" type="button" data-status-filter="${L}" aria-pressed="false">${K(d[L])}</button>`).join("")}
    <button class="text-link-btn" type="button" data-progress-refresh>${K(y.refresh)}</button>
    ${$?`<button class="text-link-btn" type="button" data-progress-clear-offline>${K(y.clearOffline)}</button>`:""}
  </div><div data-progress-list aria-live="polite"></div>`);let v="all",S=0,C=0,E=e.querySelector("[data-progress-list]"),x=[...e.querySelectorAll("[data-status-filter]")],g=e.querySelector("[data-progress-clear-offline]");function _(L,z){let H=b?", ":"、";if(!L.length){f&&(!h||h.length===0)?E.innerHTML=`<div class="empty-state"><h3>${K(y.emptyOfflineTitle)}</h3><p>${K(y.emptyOfflineBody)}</p></div>`:E.innerHTML=`<div class="empty-state"><h3>${K(y.emptyStatusTitle)}</h3></div>`;return}E.innerHTML=L.map(B=>{let D=typeof c=="function"?c(B):{title:B?.id||"",summary:""},P=B?.status||(f?"approved":"pending"),oe=f||!!(B?.isLocal||B?.offline||B?._local),I=d[P]||P,k=(Array.isArray(B?.team)?B.team:[]).map(ye=>Lr(ye,m)).filter(Boolean).join(H),G=Rr(B?.created_at,b),se=P==="rejected"?`<p class="submission-reason"><strong>${K(y.rejectedLabel)}</strong>${K(B.review_note||y.rejectedFallback)}</p>`:P==="removed"&&B?.review_note?`<p class="submission-reason"><strong>${K(y.removedLabel)}</strong>${K(B.review_note)}</p>`:"",X=oe?`<span class="submission-status status-local" style="color:var(--gold,#e0b86a);border-color:currentColor">${K(d.local)}</span>`:"";return`<article class="review-card"><div class="review-top">
        <strong>${K(D?.title)}</strong>
        <span class="submission-badges" style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end">${X}<span class="submission-status status-${K(P)}">${K(I)}</span></span></div>
        <div class="review-meta">${K(D?.summary)}<br>${K(y.lineupPrefix)}${K(k)}${G?`<br>${K(y.submittedPrefix)}${K(G)}`:""}</div>${se}</article>`}).join(""),(S>0||z)&&E.insertAdjacentHTML("beforeend",`<div class="form-actions">
        <button class="outline-btn" type="button" data-progress-page="-1" ${S===0?"disabled":""}>${K(y.prevPage)}</button>
        <button class="outline-btn" type="button" data-progress-page="1" ${z?"":"disabled"}>${K(y.nextPage)}</button></div>`)}async function T(){let L=++C;for(let z of x){let H=z.dataset.statusFilter===v;z.setAttribute("aria-pressed",String(H)),z.classList.toggle("selected",H)}if(f){let z=[...h||[]].filter(D=>{let P=D?.status||"approved";return v==="all"?!0:P===v}).sort(Pr),H=S*et,B=z.slice(H,H+et+1);if(B.length===0&&S>0){S-=1,await T();return}_(B.slice(0,et),B.length>et);return}E.textContent=y.loading;try{let z=t.from(n).select(`id,status,review_note,created_at,${r}`).eq("player_id",a).order("created_at",{ascending:!1}).order("id",{ascending:!1});v!=="all"&&(z=z.eq("status",v));let{data:H,error:B}=await z.range(S*et,(S+1)*et);if(!e.isConnected||L!==C)return;if(B)throw B;if(H.length===0&&S>0){S-=1,await T();return}_(H.slice(0,et),H.length>et)}catch{e.isConnected&&L===C&&(E.textContent=y.loadError)}}for(let L of x)L.addEventListener("click",()=>{v=L.dataset.statusFilter,S=0,T()});e.querySelector("[data-progress-refresh]").addEventListener("click",()=>void T()),g&&g.addEventListener("click",async()=>{if(!g.disabled){g.disabled=!0;try{let L=await p();if(!g.isConnected||!e.isConnected)return;h=Array.isArray(L)?L:[],h.length===0&&g.remove(),S=0,await T()}finally{g.isConnected&&(g.disabled=!1)}}}),E.addEventListener("click",L=>{let z=L.target.closest("[data-progress-page]");!z||z.disabled||(S+=Number(z.dataset.progressPage),T())}),T()}var Tt=40;function ai(e,t,a,n=Oe()){let r=Oe(n),c=tt(r),l=(m,b)=>m.map(([d,f])=>`<option value="${K(d)}"${d===b?" selected":""}>${K(f)}</option>`).join(""),p=c?{nicknameLabel:"Timekeeper",nicknamePlaceholder:"Search nickname",allLocation:`All ${t}`,divisionLabel:"Portray Tier",allDivision:"All Portray Tiers",search:"Search",reset:"Clear"}:{nicknameLabel:"玩家昵称",nicknamePlaceholder:"搜昵称的一部分",allLocation:`全部${t}`,divisionLabel:"塑造分组",allDivision:"全部塑造",search:"搜索",reset:"清空"},u=[["zero",ei("zero",r)],["max",ei("max",r)]];return`<form class="moderation-filter">
    <div class="field"><label for="moderationNickname">${K(p.nicknameLabel)}</label>
      <input id="moderationNickname" name="name" type="search" maxlength="80" value="${K(e?.name)}" placeholder="${K(p.nicknamePlaceholder)}"></div>
    <div class="field"><label for="moderationLocation">${K(t)}</label>
      <select id="moderationLocation" name="location"><option value="">${K(p.allLocation)}</option>
        ${(a||[]).map(([m,b])=>`<optgroup label="${K(m)}">${l(b,e?.location)}</optgroup>`).join("")}
      </select></div>
    <div class="field"><label for="moderationDivision">${K(p.divisionLabel)}</label>
      <select id="moderationDivision" name="division"><option value="">${K(p.allDivision)}</option>
        ${l(u,e?.division)}
      </select></div>
    <div class="moderation-filter-actions"><button type="submit" class="outline-btn">${K(p.search)}</button>
      <button type="button" class="text-link-btn" data-moderation-reset>${K(p.reset)}</button></div>
  </form>`}function si(e,t,a,n){e.addEventListener("submit",r=>{r.preventDefault(),r.stopPropagation();let c=new FormData(e);Object.assign(a,{name:String(c.get("name")??"").trim(),location:String(c.get("location")??""),division:String(c.get("division")??""),page:0}),n()}),e.addEventListener("change",r=>{r.target.matches("select")&&e.requestSubmit()}),e.querySelector("[data-moderation-reset]").addEventListener("click",()=>{for(let r of["name","location","division"]){let c=e.elements.namedItem(r);c&&(c.value="")}e.requestSubmit()}),t.addEventListener("click",r=>{let c=r.target.closest("[data-moderation-page]");!c||c.disabled||(a.page+=Number(c.dataset.moderationPage),n())})}function Is(e,t,a,n){t.name&&(e=e.ilike("display_name",`%${t.name.replace(/[\\%_]/g,"\\$&")}%`)),t.location&&(e=e.eq(a,t.location)),t.division&&(e=e.eq(n,t.division));let r=t.page*Tt;return e.order("created_at",{ascending:!1}).order("id",{ascending:!1}).range(r,r+Tt)}function ni(e,t,a=Oe()){if(e===0&&!t)return"";let n=tt(a),r=n?"Previous":"上一页",c=n?`Page ${e+1}`:`第 ${e+1} 页`,l=n?"Next":"下一页";return`<div class="form-actions moderation-pagination">
    <button type="button" class="outline-btn" data-moderation-page="-1" ${e===0?"disabled":""}>${K(r)}</button>
    <span>${K(c)}</span>
    <button type="button" class="outline-btn" data-moderation-page="1" ${t?"":"disabled"}>${K(l)}</button>
  </div>`}var Bs=e=>String(e??"").normalize("NFKC").trim().toLowerCase(),Ir=new Set(["任意角色","任意生存","任意拐位"]),sa=e=>Ir.has(Bs(e));function ri(e,t){if(e.length>=t.length)return!1;let a=0;for(let n of t)e[a]===n&&a++;return a===e.length}var Br=e=>e.map(t=>String(t??"").split(/[/／]/).map(a=>a.trim()));function Fr(e){return e==="zh"||e==="en"?e:typeof e=="string"&&e.trim()?e.trim().toLowerCase().startsWith("zh")?"zh":"en":typeof document<"u"&&document.body?.dataset?.lang==="zh"?"zh":"en"}var ii={en:{slotCount:"Please enter 1–4 deployed arcanist slots.",slotLength:"Each lineup slot may contain at most 40 characters.",multiFlex:'Please place "/" flex alternatives in only one lineup slot.',wildcardMix:'Select a wildcard on its own, without "/" alternatives.',emptyChoice:'Please enter an arcanist name on both sides of "/".',duplicate:"Duplicate arcanists are not allowed in the lineup or flex alternatives."},zh:{slotCount:"请填写 1—4 个出战位置。",slotLength:"每个出战位置最多填写 40 个字符。",multiFlex:"请将 / 备选填写在同一个出战位置。",wildcardMix:"任意位需单独选择，不能与 / 备选混用。",emptyChoice:"请填写 / 两侧的角色名。",duplicate:"配队和备选里不能重复填写同一角色。"}};function Fs(e,t){let a=ii[Fr(t)]||ii.en;if(!Array.isArray(e)||e.length<1||e.length>4)throw new Error(a.slotCount);if(e.some(c=>Array.from(String(c??"")).length>40))throw new Error(a.slotLength);let n=Br(e);if(n.filter(c=>c.length>1).length>1)throw new Error(a.multiFlex);if(n.some(c=>c.length>1&&c.some(sa)))throw new Error(a.wildcardMix);let r=n.flat().map(Bs).filter(c=>!sa(c));if(r.some(c=>!c))throw new Error(a.emptyChoice);if(new Set(r).size!==r.length)throw new Error(a.duplicate)}function na(e){return Array.isArray(e)?e.map(Bs).sort().join("|"):""}var js={},ia=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Shanghai",dateStyle:"short"}),Nr=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Shanghai",dateStyle:"short",timeStyle:"medium"});function Ne(e){return e==="en"||e==="zh"?e:typeof e=="string"&&e.trim()?e.trim().toLowerCase().startsWith("zh")?"zh":"en":typeof A=="function"?A():typeof document<"u"&&document.body?.dataset?.lang==="zh"?"zh":"en"}function at(e){let t=Ne(e);return typeof R=="function"?R(t):t!=="zh"}function zr(e){return typeof Y=="function"?Y(e):String(e??"").normalize("NFKC").trim().toLowerCase()}function oi(e){return typeof je=="function"?je(e):String(e??"").trim()}function Os(e,t){return typeof U=="function"?U(e,t):oi(e)}function jr(e,t){if(typeof _e=="function")return _e(e,t);let a=String(e??"").trim();if(!a)return"";let n=at(t)?" / ":"/";return a.split(/[/／、,+＋]+/).map(r=>Os(r,t)).filter(Boolean).join(n)}function Ha(e,t){if(typeof le=="function")return le(e,t);let a=String(e??"").trim();return a?at(t)&&typeof ws=="function"&&ws(a)||a:""}function Ns(e,t,a){let n=Ne(a);if(at(n)){if(typeof ne=="function"){let r=ne(e,n);if(r)return r}return e==="zero"?"All P0":e==="max"?"Max Portray":t?.[e]||String(e??"")}if(t?.[e])return t[e];if(typeof ne=="function"){let r=ne(e,n);if(r)return r}return e==="zero"?"全 0 塑造":e==="max"?"全满塑造":String(e??"")}function zs(e,t,a){let n=Ne(a);if(at(n)){if(typeof ge=="function"){let r=ge(e,n);if(r)return r}return e==="new"?"Collector's Edition":e==="rerun"?"Anomaly Gallery":t?.[e]||String(e??"")}if(t?.[e])return t[e];if(typeof ge=="function"){let r=ge(e,n);if(r)return r}return e==="new"?"鉴藏者特版":e==="rerun"?"怪相档案":String(e??"")}function li(e){return new Error(at(e)?"Please select a valid date.":"请选择有效日期。")}function Dt(){return ia.format(new Date)}function ci(e,t,a=Ne()){let n=new Date(`${e}T12:00:00+08:00`);if(!/^\d{4}-\d{2}-\d{2}$/.test(e)||!Number.isFinite(n.getTime())||ia.format(n)!==e)throw li(a);return ia.format(new Date(n.getTime()+t*24*60*60*1e3))}function Lt(e){if(!e)return"";let t=e instanceof Date?e:new Date(e);return Number.isFinite(t.getTime())?Nr.format(t):""}function di(e,t=Ne(),a={}){let n=Lt(e);return n?a===!0||!!a?.full?n:n.split(" ")[1]||n:""}function Hs(e,t=Ne()){let a=new Date(`${e}T00:00:00+08:00`);if(!/^\d{4}-\d{2}-\d{2}$/.test(e)||!Number.isFinite(a.getTime())||ia.format(a)!==e)throw li(t);let n=new Date(a.getTime()+1440*60*1e3);return[a.toISOString(),n.toISOString()]}function Gs(e){if(!Array.isArray(e)||e.length===0)return Dt();let t="";for(let a of e){if(!a?.approved_at)continue;let n=new Date(a.approved_at);if(!Number.isFinite(n.getTime()))continue;let r=ia.format(n);(!t||r>t)&&(t=r)}return t||Dt()}function Ks(e,{date:t,division:a="",mapIds:n=[]}={}){if(!Array.isArray(e))return[];let r=t||Gs(e),[c,l]=Hs(r),p=Date.parse(c),u=Date.parse(l),m=n instanceof Set?n:Array.isArray(n)?new Set(n.filter(Boolean)):null,b=!!(m&&m.size>0),d=String(a??"").trim();return e.filter(f=>{if(!f?.approved_at)return!1;let h=Date.parse(f.approved_at);return!(!Number.isFinite(h)||h<p||h>=u||d&&f.division!==d||b&&!m.has(f.map_id))}).sort((f,h)=>{let y=Date.parse(h.approved_at)-Date.parse(f.approved_at);return y!==0?y:String(f.id??"").localeCompare(String(h.id??""))})}function Us(e,t,a,n,r,c=Ne()){let l=Ne(c),p=at(l)?"en":"zh-CN",u=r instanceof Set?r:Array.isArray(r)?new Set(r):null;if(t===null&&u?.size!==3)return[];let m=new Map;for(let b of e||[]){if(b.division!==n||t!==null&&b.section!==t||a!=null&&b.edition!==a)continue;let d=zr(b.carry_name),f=m.get(d);f||(f={key:d,carry_name:Os(b.carry_name,l),carry_cn:oi(b.carry_name),rawNames:new Set,mapBest:new Map},m.set(d,f)),f.rawNames.add(b.carry_name);for(let h of b.map_scores||[]){if(u&&!u.has(h.map_id))continue;let y=h.map_id||h.name,$=f.mapBest.get(y);(!$||BigInt(h.score||0)>BigInt($.score||0))&&f.mapBest.set(y,h)}}return[...m.values()].filter(b=>b.mapBest.size).map(b=>{let d=[...b.mapBest.values()].sort((f,h)=>{let y=BigInt(h.score||0)-BigInt(f.score||0);if(y!==0n)return y>0n?1:-1;let $=Ha(f.name,l),v=Ha(h.name,l);return String($).localeCompare(String(v),p)});return{carry_key:b.key,carry_name:b.carry_name,carry_cn:b.carry_cn,mergedAliases:b.rawNames.size>1?[...b.rawNames]:[],map_count:d.length,map_scores:d,total:d.reduce((f,h)=>f+BigInt(h.score||0),0n)}}).sort((b,d)=>b.total!==d.total?b.total>d.total?-1:1:d.map_count-b.map_count||String(b.carry_name).localeCompare(String(d.carry_name),p)||String(b.carry_key).localeCompare(String(d.carry_key)))}function ja(e){let t=BigInt(e);return t<=999999999999999n?Number(t):t.toString()}function ce(e){let t=String(e??"");return/^[\s]*[=+\-@\t\r]/.test(t)?`'${t}`:t}function Or(){try{if(typeof js<"u"&&js.url)return new URL("./xlsx-0.20.3.min.js",js.url).href}catch{}return"./xlsx-0.20.3.min.js"}var Oa;function Hr(e=Ne()){if(typeof window<"u"&&window.XLSX?.writeFileXLSX)return Promise.resolve(window.XLSX);let t=at(e);return Oa||(Oa=new Promise((a,n)=>{let r=document.createElement("script");r.src=Or(),r.onload=()=>{window.XLSX?.writeFileXLSX?a(window.XLSX):n(new Error(t?"Unable to initialize the Excel export component. Please try again.":"Excel 导出组件无法启动，请重试。"))},r.onerror=()=>{r.remove(),n(new Error(t?"Unable to load the Excel export component right now. Please try again.":"Excel 导出组件暂时无法加载，请重试。"))},document.head.append(r)}).catch(a=>{throw Oa=void 0,a})),Oa}async function Vs({date:e,divisions:t,maps:a,dailyRows:n,totals:r,currentMaps:c=null,divisionLabels:l={},sectionLabels:p={},canDownload:u,lang:m=Ne()}){let b=Ne(m),d=at(b),f=await Hr(b),h=f.utils.book_new(),y=new Map((a||[]).map(S=>[S.id,S])),$=(S,C,E,x)=>{let g=f.utils.aoa_to_sheet([C,...E]);g["!cols"]=x.map(_=>({wch:_})),g["!autofilter"]={ref:g["!ref"]},f.utils.book_append_sheet(h,g,S)};if(n!==null)if(d){let S=["Approved (UTC+8)","Version","Edition","Boss","Portray","Timekeeper","Main DPS","Lineup","Score","Link"],C=n.map(E=>{let x=y.get(E.map_id),g=(E.team||[]).map(_=>Os(_,"en")).join(", ");return[Lt(E.approved_at),ce(x?.edition),ce(zs(x?.section,p,"en")),ce(Ha(x?.name,"en")),ce(Ns(E.division,l,"en")),ce(E.display_name),ce(jr(E.carry,"en")),ce(g),ja(E.score),ce(E.related_url||"")]});$("Daily Scores",S,C,[24,12,20,30,14,22,26,52,18,40])}else{let S=["通过时间（北京时间）","版本","分区","关卡","塑造","玩家昵称","主 C","阵容","积分","相关链接"],C=n.map(E=>{let x=y.get(E.map_id);return[Lt(E.approved_at),ce(x?.edition),ce(zs(x?.section,p,"zh")),ce(x?.name),ce(Ns(E.division,l,"zh")),ce(E.display_name),ce(E.carry),ce((E.team||[]).join("、")),ja(E.score),ce(E.related_url||"")]});$("每日新分",S,C,[24,12,16,22,14,22,26,48,18,40])}if(r!==null){if(c&&(c.length!==3||!c.every(Boolean)))throw new Error(d?"Refresh the current bosses before exporting.":"请先刷新本期三图再导出。");let S=c||a||[],C=new Set(S.map(g=>g.id)),E=new Map;if(c)E.set("current",{section:null,edition:null});else for(let g of S){let _=g.section==="new"?g.edition:"";E.set(`${g.section}/${_}`,{section:g.section,edition:_})}let x=[];for(let{section:g,edition:_}of E.values())for(let T of t||[]){let L=Us(r,g,_,T,C,b);for(let[z,H]of L.entries()){let B=new Map(H.map_scores.map(D=>[D.map_id,ja(D.score)]));x.push([z+1,c?d?"Current three":"本期三图":ce(zs(g,p,b)),ce(_),ce(Ns(T,l,b)),ce(H.carry_name),ja(H.total),H.map_count,...S.map(D=>B.get(D.id)??null)])}}d?$("Carry Totals",["Rank","Edition","Version","Portray","Main DPS","Total Score","Bosses",...S.map(g=>ce(`${g.edition} · ${Ha(g.name,"en")}`))],x,[10,20,12,14,26,18,10,...S.map(()=>28)]):$("主 C 总计",["排名","分区","版本","塑造","主 C","总积分","关卡数",...S.map(g=>ce(`${g.edition} · ${g.name}`))],x,[10,16,12,14,26,18,10,...S.map(()=>25)])}let v=d?`Manes-Bulletin-${e}.xlsx`:`鬃毛邮报-${e}.xlsx`;(typeof u!="function"||u())&&f.writeFileXLSX(h,v,{compression:!0})}var pi=new Set,Ga=new Map;function Gr(e){return String(e??"").trim().toLowerCase().startsWith("en")?"en":"zh"}function Kr(){return String(globalThis.LEADERBOARD_CONFIG?.assetVersion||globalThis.__R1999_ASSET_VER__||"").trim()}function Ur(e){let t=Kr();return t?`${e}?v=${encodeURIComponent(t)}`:e}function Vr(e,t){if(!t||typeof t!="object")throw new Error(`Invalid language pack payload for ${e}`);t.dict&&_n(e,t.dict),(t.maneMechanics||t.fbMechanics)&&Gn(e,t.maneMechanics,t.maneEnToCn,t.fbMechanics),Array.isArray(t.glossary)&&Xn(e,t.glossary),t.psychubeLore&&qn(e,t.psychubeLore),pi.add(e)}async function Ws(e){let t=Gr(e);if(pi.has(t))return;if(Ga.has(t))return Ga.get(t);let a=(async()=>{let n=null;if(globalThis.__R1999_BOOT_LANG__===t&&globalThis.__R1999_LANG_PROMISE__)try{n=await globalThis.__R1999_LANG_PROMISE__}catch{n=null}if(!n){let r=await fetch(Ur(`./data/lang-${t}.json`),{cache:"default"});if(!r.ok)throw new Error(`HTTP ${r.status} loading lang-${t}.json`);n=await r.json()}Vr(t,n)})().finally(()=>{Ga.delete(t)});return Ga.set(t,a),a}var bt=null,qs=null;async function Bt(){if(bt)return bt;if(!qs){let e=String(globalThis.LEADERBOARD_CONFIG?.assetVersion||globalThis.__R1999_ASSET_VER__||"").trim(),t=e?`./data/offline-snapshot.json?v=${encodeURIComponent(e)}`:"./data/offline-snapshot.json";qs=fetch(t,{cache:"default"}).then(a=>a.ok?a.json():{}).then(a=>(bt=a&&typeof a=="object"?a:{},bt)).catch(a=>(console.warn("Offline snapshot load failed:",a),bt={},bt))}return qs}var ra=new Map,Wr=document.currentScript?.src?new URL(document.currentScript.src).searchParams.get("v"):"";function Si(e,t,a=""){let n=t();if(n)return Promise.resolve(n);if(ra.has(e))return ra.get(e);let r=new Promise((c,l)=>{let p=String(a||globalThis.LEADERBOARD_CONFIG?.assetVersion||globalThis.__R1999_ASSET_VER__||"").trim(),u=document.createElement("script");u.src=p?`${e}?v=${encodeURIComponent(p)}`:e,u.async=!0,u.onload=()=>{let m=t();m?c(m):(ra.delete(e),l(new Error(`Bundle did not initialize: ${e}`)))},u.onerror=()=>{ra.delete(e),l(new Error(`Failed to load bundle: ${e}`))},document.head.appendChild(u)});return ra.set(e,r),r}var qr=()=>Si("./ocr.bundle.js",()=>globalThis.__R1999_OCR__,Wr),Yr=()=>Si("./supabase.bundle.js",()=>globalThis.__R1999_SUPABASE__),F=e=>document.querySelector(e),s=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),w=(e,t,a=A())=>R(a)?e:t,wi=["beast","plant","star","mineral","spirit","intellect"],Ft=["zero","max"],Zr=["new","rerun"],Jr=["pending","approved","rejected","removed"],ui=["pending","approved","rejected","removed","historical"],Xr={"fb-archive-record":{en:"this record",zh:"这条成绩",rpc:"archive_submission",arg:"p_submission_id"},"fb-archive-history":{en:"this archive entry",zh:"这条档案",rpc:"archive_historical_record",arg:"p_record_id"},"fb-archive-version":{en:"this cycle and its boards",zh:"这个版本及其榜单",rpc:"archive_version",arg:"p_version_id"}},da={"image/png":"png","image/jpeg":"jpg","image/webp":"webp"},_i=5*1024*1024,Qr=Math.floor(4.75*1024*1024),en=30*1024*1024;function tn(e){if(!e)return"";let t=String(e.type||"").toLowerCase().trim();if(t==="image/jpg"&&(t="image/jpeg"),da[t])return t;let a=String(e.name||"").toLowerCase();return a.endsWith(".png")?"image/png":a.endsWith(".jpg")||a.endsWith(".jpeg")?"image/jpeg":a.endsWith(".webp")?"image/webp":""}function ki(e){return e>=1024*1024?`${(e/(1024*1024)).toFixed(2)} MB`:`${Math.max(1,Math.round(e/1024))} KB`}function eo(e,t,a){return new Promise(n=>e.toBlob(n,t,a))}async function an(e,t=A(),a=null){if(!e||!e.size)throw new Error(o("errProofRequired",{},t));let n=tn(e);if(!n)throw new Error(o("errProofType",{},t));if(e.size>en)throw new Error(w("Screenshot file exceeds 30 MB limit. Please trim or resize it first.","截图文件超过 30 MB 上限，请先裁剪或压缩后再上传。",t));let r=await(a||Ii(e));if(e.size<=_i)return{uploadFile:e,mime:n,originalSize:e.size,finalSize:e.size,width:r.naturalWidth,height:r.naturalHeight,compressed:!1};let c=String(e.name||"proof").replace(/\.[^.]+$/,"")||"proof",l=[2560,1920,1600,1280],p=[["image/webp",.9],["image/webp",.82],["image/webp",.72],["image/jpeg",.9],["image/jpeg",.82],["image/jpeg",.72],["image/jpeg",.6]],u=r.naturalWidth,m=r.naturalHeight,b=document.createElement("canvas"),d=b.getContext("2d");if(!d)throw new Error(o("errProofSize",{},t));for(let f of l){let h=Math.min(1,f/Math.max(u,m));b.width=Math.max(1,Math.round(u*h)),b.height=Math.max(1,Math.round(m*h)),d.drawImage(r,0,0,b.width,b.height);for(let[y,$]of p){let v=await eo(b,y,$);if(v&&v.size>0&&v.size<=Qr&&da[v.type])return{uploadFile:new File([v],`${c}.${da[v.type]}`,{type:v.type}),mime:v.type,originalSize:e.size,finalSize:v.size,width:u,height:m,compressed:!0}}}throw new Error(o("errProofSize",{},t))}var Ci="r1999-offline-submissions-v1",to=location.pathname.toLowerCase().includes("flashback")?"flashback":"mane";function me(){return window.LEADERBOARD_CONFIG?.offlineFirst!==!1}var i={mode:to,manePage:"scores",maneDaily:{date:"",division:"",map:""},fbPage:"leaderboard",dataSource:"offline",connected:!0,loading:!1,syncingLive:!1,errorNotice:"",session:null,user:null,profile:null,isAdmin:!1,maneSection:"new",maneTotalSection:"new",maneTotalMapIds:[],maneTotalsFailed:!1,maneDivision:"zero",maneMapId:"",maneRoleMode:"carry",maneCarry:"",maneAfflatus:"",maneQuery:"",manePlayerScope:"all",manePlayerDiv:"all",maneMaps:[],maneScores:[],maneTotals:[],maneDailyScores:[],fbVersionId:"",fbStageId:"",fbGroup:"zero",fbResonanceOnly:!1,fbRoleMode:"carry",fbCarry:"",fbAfflatus:"",fbQuery:"",fbCarryScope:"period",fbCarryMetric:"appearance_count",fbVersions:[],fbStages:[],fbRecords:[],fbApprovedRecords:[],fbPlayers:[],fbArchives:[],fbCarries:[],highlightRecordId:"",maneMechOpen:!1,fbMechOpen:!1,mobileFilterOpen:!1,intelCollapsed:typeof window<"u"&&window.innerWidth<=680,maneSelectedAppraisal:-1,psyAmpLevel:5,activePsyDossierId:"",posterTheme:"parchment",glossaryOpen:null,activeDossierModal:null},N=null,mi=null,fi=!1,Va=!1,qe="",Ke=new Map,j={chars:["","","",""],carries:[!1,!1,!1,!1],psychubes:["","","",""],resonanceCodes:["","","",""]},Z={open:!1,slotIndex:0,aff:"all",star:"all",query:"",choices:[]},te={open:!1,slotIndex:0,charName:"",star:"all",tag:"全部",query:""},pa=e=>xa(e),St=e=>String(e||"").split(/[/／]/).map(t=>t.trim()).filter(Boolean),Gt=e=>!!e&&!pa(e)&&St(e).length===1;function wt(e=A()){return{zero:ne("zero",e),max:ne("max",e)}}function sn(e=A()){return{new:ge("new",e),rerun:ge("rerun",e)}}function Ei(e=A()){return`<span class="resonance-tag">✦ ${s(o("res10FullBadge",{},e))}</span>`}function qa(e){if(!e)return[];if(Array.isArray(e))return e.map(t=>String(t??"").trim());if(typeof e=="string")try{let t=JSON.parse(e);if(Array.isArray(t))return t.map(a=>String(a??"").trim())}catch{}return[]}function Ve(e){let t=qa(e?.team_psychubes),a=qa(e?.team_resonance_codes);return!t.length&&!a.length&&Array.isArray(e?.team_builds)&&(t=e.team_builds.map(n=>String(n?.psychube??"").trim()),a=e.team_builds.map(n=>String(n?.resonance_code??n?.resonanceCode??"").trim())),{psychubes:t,resonanceCodes:a}}function nn(e,t=A()){return e?.isLocal?`<span class="local-record-tag">✦ ${s(o("localRecordTag",{},t))}</span>`:""}function rn(e){let t=String(e??"").trim();if(!t)return"";let a=Ta(t);if(a)return a;let n=ae(t);return n?n.name:t}function ua(e=[],t="",a=[],n=[]){let r=Array.isArray(e)?e:co(e),c=new Set(fe(t).map(Y)),l=qa(a),p=qa(n);for(let u=0;u<4;u++){let m=String(r[u]??"").trim(),d=St(m).map(rn).filter(Boolean).join("/");j.chars[u]=d,j.carries[u]=Gt(d)&&c.has(Y(d)),j.psychubes[u]=l[u]||"",j.resonanceCodes[u]=p[u]||""}}function ns(){return!!F("#fbSubmitForm, #fbEditForm")}function on(){let e=A(),t=ns(),a=[],n=[],r=[],c=[],l=new Set;for(let m=0;m<4;m++){let b=String(j.chars[m]||"").trim(),d=String(j.psychubes[m]||"").trim(),f=String(j.resonanceCodes[m]||"").trim();if(!b){if(d||f)throw new Error(o("errSlotMissingChar",{n:m+1},e));continue}if(Array.from(b).length>40)throw new Error(o("errSlotNameTooLong",{},e));for(let h of St(b)){if(t&&sa(b))continue;let y=Y(h);if(l.has(y))throw new Error(o("errDuplicateMember",{name:U(h,e)},e));l.add(y)}if(f.length>160)throw new Error(o("errResTooLong",{},e));a.push(b),j.carries[m]&&Gt(b)&&n.push(b),r.push(d),c.push(f)}if(a.length<1||a.length>4)throw new Error(o("errTeamCount",{},e));if(!n.length)throw new Error(o("errCarryRequired",{},e));t&&Fs(a,e);let p=r.some(Boolean),u=c.some(Boolean);return{team:a,carries:n,carry:n.join("/"),psychubes:r,resonanceCodes:c,hasPsychubes:p,hasResonance:u,hasAny:p||u}}function Ya(e){let t=`${e?.code||""} ${e?.message||""} ${e?.details||""}`;return/team_psychubes|team_resonance_codes|42703|PGRST204|schema cache/i.test(t)}function ga(){try{let e=localStorage.getItem(Ci);if(!e)return{mane:[],flashback:[]};let t=JSON.parse(e);return{mane:Array.isArray(t?.mane)?t.mane:[],flashback:Array.isArray(t?.flashback)?t.flashback:[]}}catch{return{mane:[],flashback:[]}}}function ln(e){try{localStorage.setItem(Ci,JSON.stringify({mane:Array.isArray(e?.mane)?e.mane:[],flashback:Array.isArray(e?.flashback)?e.flashback:[]}))}catch{}}function ao(e="all"){let t=ga();e==="mane"?t.mane=[]:e==="flashback"?t.flashback=[]:(t.mane=[],t.flashback=[]),ln(t)}function He(e){return Array.isArray(e)?e.map(t=>({...t})):[]}function so(e,t,a){let n=(e||[]).map(r=>({...r,map_scores:Array.isArray(r.map_scores)?r.map_scores.map(c=>({...c})):[]}));if(!t.length)return n;for(let r of t){let c=a.get(r.map_id);if(!c)continue;let l=c.section||"new",p=l==="new"&&c.edition||"",u=r.division,m=BigInt(r.score||0);for(let b of fe(r.carry)){let d=Y(b),f=je(b),h=n.find(v=>v.section===l&&v.edition===p&&v.division===u&&Y(v.carry_name)===d);h||(h={section:l,edition:p,division:u,carry_key:f,carry_name:f,total_score:"0",map_count:0,map_scores:[]},n.push(h));let y=h.map_scores.findIndex(v=>v.map_id===c.id),$={name:c.name,team:[...r.team||[]],score:String(m),map_id:c.id,player:r.display_name};y>=0?m>BigInt(h.map_scores[y].score||0)&&(h.map_scores[y]=$):h.map_scores.push($),h.map_count=h.map_scores.length,h.total_score=String(h.map_scores.reduce((v,S)=>v+BigInt(S.score||0),0n))}}return n}function Ye(){let e=bt||{},t=ga(),a=t.mane.map(C=>({...C,isLocal:!0})),n=t.flashback.map(C=>({...C,isLocal:!0})),r=He(e.maneMaps).sort((C,E)=>String(E.edition).localeCompare(String(C.edition),"en",{numeric:!0})||C.position-E.position||String(C.name).localeCompare(String(E.name),"zh-CN")),c=new Map(r.map(C=>[C.id,C])),l=new Map,p=[...He(e.maneScores),...a];for(let C of p){let E=na((C.team||[]).map(Y)),x=`${C.map_id}::${C.division}::${E}`,g=l.get(x);(!g||Ze(C,g)<0)&&l.set(x,C)}let u=[...l.values()],m=[...a.map(C=>({...C,approved_at:C.approved_at||C.created_at})),...He(e.maneDailyScores)],b=so(e.maneTotals,a,c),d=He(e.fbVersions).sort((C,E)=>String(E.code).localeCompare(String(C.code),"en",{numeric:!0})||Date.parse(E.created_at)-Date.parse(C.created_at)),f=He(e.fbStages),h=new Map(f.map(C=>[C.id,C])),y=He(e.fbRecords),$=n.length?Fi([...y.map(C=>!C.player_id&&C.team?.length===1?{...C,source_history_id:C.id}:C),...n],[],f,d):y,v=He(e.fbPlayers),S=He(e.fbCarries);if(n.length){let C=$.filter(E=>E.isLocal);for(let E of C){let x=E.version_id||h.get(E.stage_id)?.version_id||null,g=E.player_id||`local-player:${de(E.display_name)}`;for(let _ of[null,x]){let T=v.find(L=>L.version_id===_&&(L.player_id===g||de(L.display_name)===de(E.display_name)));T?T.appearance_count=Number(T.appearance_count||0)+1:v.push({version_id:_,player_id:g,display_name:E.display_name,appearance_count:1})}for(let _ of fe(E.carry_name)){let T=Y(_),L=je(_);for(let z of[null,x]){let H=S.find(B=>B.version_id===z&&Y(B.carry_name)===T);if(!H)S.push({version_id:z,carry_name:L,challenge_count:1});else{let B=new Set($.filter(D=>(!z||D.version_id===z)&&fe(D.carry_name).some(P=>Y(P)===T)).map(D=>h.get(D.stage_id)?.challenge_id||D.stage_id));H.challenge_count=Math.max(Number(H.challenge_count||0),B.size)}}}}}i.maneMaps=r,i.maneScores=u,i.maneTotals=b,i.maneTotalMapIds=e.maneTotalMapIds||[],i.maneDailyScores=m,i.fbVersions=d,i.fbStages=f,i.fbRecords=$,i.fbApprovedRecords=[...He(e.fbApprovedRecords||e.fbRecords),...n],i.fbPlayers=v,i.fbCarries=S,i.fbArchives=He(e.fbArchives),Za(),i.dataSource=me()?"offline":"disconnected",i.connected=me(),i.loading=!1,i.errorNotice=""}function Za(){if(i.maneMapId){let a=i.maneMaps.find(n=>n.id===i.maneMapId);a&&a.section!==i.maneSection&&(i.maneSection=a.section)}let e=ze();if(e.some(a=>a.id===i.maneMapId)||(i.maneMapId=e[0]?.id||""),i.fbStageId){let a=i.fbStages.find(n=>n.id===i.fbStageId);a&&a.version_id!==i.fbVersionId&&(i.fbVersionId=a.version_id)}i.fbVersions.some(a=>a.id===i.fbVersionId)||(i.fbVersionId=i.fbVersions[0]?.id||"");let t=Le(i.fbVersionId);t.some(a=>a.id===i.fbStageId)||(i.fbStageId=t[0]?.id||"")}function cn(e,t="",a=A()){let n=Ie(e);if(!n)return`<span class="psy-thumb is-fallback ${t}"><span>✦</span></span>`;let r=Ae(n,a),c=ft(n,a);return`
    <span class="psy-thumb ${t}" title="${s(r)} (${n.star}★ · ${s(c)})">
      <img class="psy-thumb-bg" src="${s(ta(n.star))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
      <img class="psy-thumb-icon" src="${s(mt(n.id))}" alt="${s(r)}" loading="lazy" decoding="async" />
    </span>`}function no(e,t=A()){let a=e.aff||"unknown",n=$e[a]||$e.unknown,r=U(e.name,t),c=Re(a,t);return`
    <span class="char-picker-card-art">
      <img class="slot-card-bg" src="./assets/uttu/bg_kapaidi.png" alt="" aria-hidden="true" loading="lazy" decoding="async" />
      ${e.portrait?`<img class="slot-portrait" src="${s(e.portrait)}" alt="${s(r)}" loading="lazy" decoding="async" />`:""}
      <img class="slot-rarity-layer" src="${s(Mt(e.star||6))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
      <div class="slot-vignette" aria-hidden="true"></div>
      ${n.icon?`<img class="slot-aff-img" src="${s(n.icon)}" alt="${s(c)}" loading="lazy" decoding="async" />`:""}
    </span>`}function Ai(e,t=A()){let a=String(j.chars[e]||"").trim(),n=Gt(a),r=n?ae(a):null,c=a?U(a,t):"",l=n&&j.carries[e],p=j.psychubes[e]||"",u=p?Ae(p,t):"",m=j.resonanceCodes[e]||"",b=$e[r?.aff||"unknown"]||$e.unknown,d=e+1;return`
    <div class="build-slot-card ${a?"has-char":"is-unfilled"} ${l?"is-carry-slot":""}" data-build-slot="${e}">
      <div class="build-slot-head">
        <div class="build-slot-head-left">
          <span class="build-slot-index">${s(o("slotLabel",{n:d},t))}</span>
          <span class="build-slot-char">${s(c||(e===0?o("slotPendingChar",{},t):o("slotOptional",{},t)))}</span>
        </div>
        <button type="button" class="carry-check-btn ${l?"checked":""}" data-toggle-carry="${e}" role="checkbox" aria-checked="${l}" ${n?"":"disabled"} title="${s(n?o("slotMainDpsTitle",{},t):o("slotMainDpsDisabled",{},t))}">
          <span class="carry-check-box" aria-hidden="true">${l?"✓":""}</span>
          <span>${s(o("slotMainDps",{},t))}</span>
        </button>
      </div>
      <div class="build-slot-squares">
        <div class="picker-slot-wrap">
          <button type="button" class="picker-slot-box char-picker-trigger ${a?"is-selected":""} ${l?"is-carry":""}" data-pick-char="${e}" title="${s(a?`${o("slotPickChar",{},t)} · ${c}`:o("slotPickChar",{},t))}">
            ${a?`<span class="char-slot-thumb">
                   <img class="slot-card-bg" src="./assets/uttu/bg_kapaidi.png" alt="" aria-hidden="true" />
                   ${r?.portrait?`<img class="slot-portrait" src="${s(r.portrait)}" alt="" aria-hidden="true" />`:`<span class="char-slot-mono">${s(Qe(c))}</span>`}
                   <img class="slot-rarity-layer" src="${s(Mt(r?.star||6))}" alt="" aria-hidden="true" />
                   ${b.icon?`<img class="char-slot-aff" src="${s(b.icon)}" alt="" aria-hidden="true" />`:""}
                 </span>
                 <span class="picker-slot-name">${s(c)}</span>`:`<span class="picker-slot-plus" aria-hidden="true">＋</span>
                 <span class="picker-slot-label">${s(o("slotPickChar",{},t))}</span>`}
          </button>
          ${a?`<button type="button" class="psy-slot-clear" data-clear-char="${e}" aria-label="${s(o("slotClearChar",{n:d},t))}" title="${s(o("slotClearChar",{n:d},t))}">×</button>`:""}
        </div>

        <div class="picker-slot-wrap">
          <button type="button" class="picker-slot-box ${u?"is-selected":""}" data-pick-psy="${e}" title="${s(u?`${o("slotPickPsy",{},t)} · ${u}`:o("slotPickPsy",{},t))}">
            ${u?`${cn(p,"in-slot",t)}
                 <span class="picker-slot-name">${s(u)}</span>`:`<span class="picker-slot-plus" aria-hidden="true">＋</span>
                 <span class="picker-slot-label">${s(o("slotPickPsy",{},t))}</span>`}
          </button>
          ${u?`<button type="button" class="psy-slot-clear" data-clear-psy="${e}" aria-label="${s(o("slotClearPsy",{n:d},t))}" title="${s(o("slotClearPsy",{n:d},t))}">×</button>`:""}
        </div>
      </div>
      <div class="res-slot-wrap">
        <input type="text" class="res-code-input" data-res-slot="${e}" maxlength="160" autocomplete="off" spellcheck="false" placeholder="${s(o("slotResPlaceholder",{n:d},t))}" value="${s(m)}" aria-label="${s(o("slotResPlaceholder",{n:d},t))}" />
      </div>
    </div>`}function Mi(e=A()){let t=j.chars.map((n,r)=>({c:n,i:r})).filter(n=>n.c),a=t.filter(n=>j.carries[n.i]).map(n=>U(n.c,e));return t.length?o("teamBuilderSummary",{n:t.length,carries:a.length?a.join(" / "):o("teamBuilderNoCarry",{},e)},e):o("teamBuilderEmptyHint",{},e)}function dn(e=A()){return`
    <div class="field build-slots-field">
      <div class="build-slots-label-row">
        <label>${s(o("teamBuilderLabel",{},e))}</label>
        <span class="build-slots-hint" id="teamBuilderSummary">${s(Mi(e))}</span>
      </div>
      <div class="build-slots-grid" id="buildSlotsGrid">
        ${[0,1,2,3].map(t=>Ai(t,e)).join("")}
      </div>
    </div>`}function gt(){let e=A(),t=F("#buildSlotsGrid");t&&(t.innerHTML=[0,1,2,3].map(r=>Ai(r,e)).join(""));let a=F("#teamBuilderSummary");a&&(a.textContent=Mi(e));let n=F("#maneSubmitForm, #fbSubmitForm");n&&Xa(n)}var Ja={mane:"r1999-mane-submit-draft-v1",flashback:"r1999-fb-submit-draft-v1"},io=10080*60*1e3;function xi(e,t){return!t||typeof t!="object"?!1:Array.isArray(t.chars)&&t.chars.some(Boolean)||Array.isArray(t.psychubes)&&t.psychubes.some(Boolean)||Array.isArray(t.resonanceCodes)&&t.resonanceCodes.some(Boolean)?!0:e==="mane"?!!(String(t.display_name||"").trim()||String(t.score||"").trim()||String(t.related_url||"").trim()||String(t.contact||"").trim()):!!(String(t.rounds??"").trim()!==""||t.resonanceTen||String(t.relatedUrl||"").trim()||String(t.contact||"").trim())}function Ti(e){let t=Ja[e];if(!t)return null;try{let a=localStorage.getItem(t);if(!a)return null;let n=JSON.parse(a);return!n||typeof n!="object"?null:n.updatedAt&&Date.now()-Number(n.updatedAt)>io?(localStorage.removeItem(t),null):xi(e,n)?n:null}catch{return null}}function ma(e){let t=Ja[e];if(t)try{localStorage.removeItem(t)}catch{}}function Di(e){if(ua(),!(!e||typeof e!="object"))for(let t=0;t<4;t++){let a=String(e.chars?.[t]??"").trim();j.chars[t]=a,j.carries[t]=!!(Gt(a)&&e.carries?.[t]),j.psychubes[t]=String(e.psychubes?.[t]??"").trim(),j.resonanceCodes[t]=String(e.resonanceCodes?.[t]??"").trim()}}function Xa(e){if(!e||!e.isConnected)return;let t=e.id==="maneSubmitForm"?"mane":e.id==="fbSubmitForm"?"flashback":"";if(!t)return;let a=new FormData(e),n=t==="mane"?{map_id:String(a.get("map_id")??""),division:String(a.get("division")??""),display_name:String(a.get("display_name")??""),score:String(a.get("score")??""),related_url:String(a.get("related_url")??""),contact:String(a.get("contact")??""),chars:[...j.chars],carries:[...j.carries],psychubes:[...j.psychubes],resonanceCodes:[...j.resonanceCodes],updatedAt:Date.now()}:{nickname:String(a.get("nickname")??""),version:String(a.get("version")??""),stage:String(a.get("stage")??""),group:String(a.get("group")??""),rounds:String(a.get("rounds")??""),resonanceTen:a.has("resonanceTen"),relatedUrl:String(a.get("relatedUrl")??""),contact:String(a.get("contact")??""),chars:[...j.chars],carries:[...j.carries],psychubes:[...j.psychubes],resonanceCodes:[...j.resonanceCodes],updatedAt:Date.now()},r=xi(t,n);try{r?localStorage.setItem(Ja[t],JSON.stringify(n)):localStorage.removeItem(Ja[t])}catch{}let c=e.querySelector("#clearDraftBtn");c&&(c.hidden=!r)}function Li(){let e=new Map,t=ns();for(let a=0;a<4;a++)if(a!==Z.slotIndex&&!(t&&sa(j.chars[a])))for(let n of St(j.chars[a]))e.set(Y(n),a+1);return e}function Ri(){let e=A(),t=F("#charPickerOverlay");if(!t)return;let a=Z.choices,n=new Set(a.map(Y));t.querySelectorAll("[data-choose-char]").forEach(l=>{let p=n.has(Y(l.dataset.chooseChar));l.classList.toggle("is-selected",p&&l.classList.contains("char-card-option")),l.classList.toggle("active",p&&l.classList.contains("psy-chip")),l.setAttribute("aria-pressed",String(p))});let r=F("#charPickerSelection");if(r)if(!a.length)r.textContent=w("Select an arcanist or flex wildcard","请选择角色或任意位",e);else{let l=a.map(p=>U(p,e)).join(" / ");r.textContent=a.length>1?`${o("charPickerMultiHint",{n:a.length},e)}: ${l}`:l}let c=F("#confirmCharSelection");c&&(c.disabled=a.length===0)}function fa(){let e=A(),t=F("#charPickerGrid");if(!t)return;let a=de(Z.query),n=Li(),r=Aa.filter(c=>Z.aff!=="all"&&!(c.aff===Z.aff||c.aff==="mineral_star"&&(Z.aff==="mineral"||Z.aff==="star"))||Z.star==="6"&&c.star!==6||Z.star==="5"&&c.star!==5||Z.star==="low"&&c.star>4?!1:a?Ct(c.name,a):!0);t.innerHTML=r.length?r.map(c=>{let l=n.get(`char:${c.id}`),p=U(c.name,e),u=Re(c.aff,e),m=l?w(`In Slot ${l}`,`已在 ${l} 号位`,e):`${c.star}★ · ${u}`;return`
          <button type="button" class="char-card-option ${l?"is-used":""}" data-choose-char="${s(c.name)}" ${l?"disabled":""} title="${s(p)} (${c.star}★${l?` · ${m}`:""})">
            ${no(c,e)}
            <span class="char-opt-name">${s(p)}</span>
            <span class="char-opt-meta">${s(m)}</span>
          </button>`}).join(""):`<div class="empty-state" style="grid-column:1/-1;padding:12px"><p>${s(o("charPickerEmpty",{},e))}</p></div>`,t.scrollTop=0,F("#charPickerOverlay")?.querySelectorAll("[data-char-aff], [data-char-star]").forEach(c=>{let l=c.dataset.charAff===Z.aff||c.dataset.charStar===Z.star;c.classList.toggle("active",l),c.setAttribute("aria-pressed",String(l))}),Ri()}function pn(){let e=A(),t=F("#charPickerRoot");if(!t)return;if(!Z.open){t.innerHTML="";return}let a=j.chars[Z.slotIndex]||"",n=St(a).some(c=>!pa(c)&&!ae(c))?a:"",r=Z.slotIndex+1;t.innerHTML=`
    <div class="psy-picker-overlay" id="charPickerOverlay">
      <section class="psy-picker-box" role="dialog" aria-modal="true" aria-label="${s(o("charPickerTitle",{n:r},e))}">
        <button type="button" class="modal-close" data-action="close-char-picker" aria-label="${s(o("btnClose",{},e))}">×</button>
        <div class="modal-eyebrow">${s(w(`ARCANIST CODEX · ${Aa.length} ARCANISTS`,`ARCANIST CODEX · 全角色图鉴（共 ${Aa.length} 名）`,e))}</div>
        <h3>${s(o("charPickerTitle",{n:r},e))}</h3>
        <div class="psy-picker-toolbar">
          <div class="psy-picker-filters">
            <div class="psy-chip-group" role="group" aria-label="${s(o("afflatusFilterAria",{},e))}">
              <button type="button" class="psy-chip ${Z.aff==="all"?"active":""}" data-char-aff="all">${s(o("afflatusAll",{},e))}</button>
              ${wi.map(c=>{let l=$e[c];return`
                  <button type="button" class="psy-chip has-aff-icon ${Z.aff===c?"active":""}" data-char-aff="${c}">
                    <img src="${s(l.icon)}" alt="" aria-hidden="true" />
                    <span>${s(Re(c,e))}</span>
                  </button>`}).join("")}
            </div>
            <div class="psy-chip-group" role="group" aria-label="${s(o("charPickerAllStars",{},e))}">
              ${[["all",o("charPickerAllStars",{},e)],["6","6★"],["5","5★"],["low",w("≤4★","4★及以下",e)]].map(([c,l])=>`<button type="button" class="psy-chip ${Z.star===c?"active":""}" data-char-star="${c}">${s(l)}</button>`).join("")}
            </div>
          </div>
          <div class="search-input-wrap">
            <img class="search-input-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
            <input id="charPickerSearch" class="filter-input has-icon" type="search" aria-label="${s(o("charPickerSearchPlaceholder",{},e))}" placeholder="${s(o("charPickerSearchPlaceholder",{},e))}" value="${s(Z.query)}" />
          </div>
        </div>
        <div class="psy-chip-group" role="group" aria-label="${s(o("charPickerWildcardHeading",{},e))}">
          ${Ma.map(c=>`
            <button type="button" class="psy-chip" data-choose-char="${s(c.cn)}">${s(R(e)?c.en:c.cn)}</button>
          `).join("")}
        </div>
        ${ns()?`<small class="field-hint">${s(w("Wildcards can repeat across slots. Mark a named arcanist as Main DPS.","三种任意位均可重复选择。请指定至少一名具体角色为主 C。",e))}</small>`:""}
        <div id="charPickerGrid" class="char-picker-grid" style="min-height:0;flex:1 1 auto"></div>
        <div class="char-custom-row" style="align-items:center">
          <small id="charPickerSelection" class="field-hint" role="status" style="flex:1;min-width:0;overflow-wrap:anywhere"></small>
          <button id="confirmCharSelection" type="button" class="copper-btn" data-action="confirm-char-selection">${s(o("charPickerConfirm",{},e))}</button>
        </div>
        <small class="field-hint">${s(o("charPickerSub",{},e))}</small>
        <div class="char-custom-row">
          <input id="charCustomInput" type="text" maxlength="40" aria-label="${s(w("Custom arcanist input","手动填写角色",e))}" placeholder="${s(w("Custom name or flex options separated by /","手动填入角色，备选用 / 隔开",e))}" value="${s(n)}" />
          <button type="button" class="outline-btn" data-action="apply-custom-char">${s(w("Apply","手动填入",e))}</button>
        </div>
      </section>
    </div>`,fa()}function ro(e){Z.open=!0,Z.slotIndex=e,Z.aff="all",Z.star="all",Z.query="",Z.choices=St(j.chars[e]),pn(),requestAnimationFrame(()=>F("#charPickerSearch")?.focus())}function ya(){Z.open=!1,pn()}function oo(e){let t=rn(e),a=Y(t),n=Z.choices;n.some(r=>Y(r)===a)?Z.choices=n.filter(r=>Y(r)!==a):pa(t)?Z.choices=[t]:Z.choices=[...n.filter(r=>!pa(r)),t],Ri()}function bi(e){let t=A(),a=e.map(rn),n=a.join("/");if(!a.length||a.some(p=>!p)||Array.from(n).length>40)throw new Error(o("errSlotNameTooLong",{},t));if(a.length>1&&a.some(pa))throw new Error(w("Wildcard slots must be selected alone.","任意位需单独选择。",t));let r=a.map(Y);if(new Set(r).size!==r.length)throw new Error(w("Please pick distinct flex alternatives.","请选择不同的备选角色。",t));let c=Li();for(let p of r)if(c.has(p)){let u=U(a[r.indexOf(p)],t);throw new Error(w(`"${u}" is already in Slot ${c.get(p)}.`,`「${u}」已在 ${c.get(p)} 号位。`,t))}let l=Z.slotIndex;if(ns()){let p=j.chars.map((u,m)=>m===l?n:u).filter(Boolean);Fs(p,t)}j.chars[l]=n,Gt(n)||(j.carries[l]=!1),gt(),ya()}function ba(){let e=A(),t=F("#psyPickerGrid");if(!t)return;let a=te.query,n=ut.filter(r=>te.star!=="all"&&String(r.star)!==te.star||te.tag!=="全部"&&!r.tags.includes(te.tag)?!1:Yn(r,a));t.innerHTML=n.length?n.map(r=>{let l=Ie(j.psychubes[te.slotIndex])?.id===r.id||j.psychubes[te.slotIndex]===r.name,p=Ae(r,e),u=ft(r,e);return`
          <button type="button" class="psy-card-option ${l?"is-selected":""}" data-choose-psy="${s(r.name)}" title="${s(p)} (${r.star}★ · ${s(u)} · v${s(r.version)})">
            ${cn(r.id,"in-picker",e)}
            <span class="psy-opt-name">${s(p)}</span>
            <span class="psy-opt-meta">${r.star}★ · ${s(u)}</span>
          </button>`}).join(""):`<div class="empty-state" style="grid-column:1/-1;padding:28px 12px"><p>${s(o("psyPickerEmpty",{},e))}</p></div>`,t.scrollTop=0,F("#psyPickerOverlay")?.querySelectorAll("[data-psy-star], [data-psy-tag]").forEach(r=>{let c=r.dataset.psyStar===te.star||r.dataset.psyTag===te.tag;r.classList.toggle("active",c),r.setAttribute("aria-pressed",String(c))})}function un(){let e=A(),t=F("#psyPickerRoot");if(!t)return;if(!te.open){t.innerHTML="";return}let a=te.slotIndex+1,n=te.charName?U(te.charName,e):"",r=n?`${o("psyPickerTitle",{n:a},e)} · ${n}`:o("psyPickerTitle",{n:a},e);t.innerHTML=`
    <div class="psy-picker-overlay" id="psyPickerOverlay">
      <section class="psy-picker-box" role="dialog" aria-modal="true" aria-label="${s(r)}">
        <button type="button" class="modal-close" data-action="close-psy-picker" aria-label="${s(o("btnClose",{},e))}">×</button>
        <div class="modal-eyebrow">${s(w(`PSYCHUBE CODEX · ${ut.length} PSYCHUBES`,`PSYCHUBE CODEX · 官方心相图鉴（共 ${ut.length} 张）`,e))}</div>
        <h3>${s(r)}</h3>
        <div class="psy-picker-toolbar">
          <div class="psy-picker-filters">
            <div class="psy-chip-group" role="group" aria-label="${s(o("charPickerAllStars",{},e))}">
              ${[["all",o("charPickerAllStars",{},e)],["6","6★"],["5","5★"],["4","4★"]].map(([c,l])=>`<button type="button" class="psy-chip ${te.star===c?"active":""}" data-psy-star="${c}">${s(l)}</button>`).join("")}
            </div>
            <div class="psy-chip-group" role="group" aria-label="${s(w("Filter by Psychube tag","按定位系别筛选心相",e))}">
              ${Ms.map(c=>`<button type="button" class="psy-chip ${te.tag===c.key?"active":""}" data-psy-tag="${s(c.key)}">${s(xs(c.key,e))}</button>`).join("")}
            </div>
          </div>
          <div class="search-input-wrap">
            <img class="search-input-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
            <input id="psyPickerSearch" class="filter-input has-icon" type="search" aria-label="${s(o("psyPickerSearchPlaceholder",{},e))}" placeholder="${s(o("psyPickerSearchPlaceholder",{},e))}" value="${s(te.query)}" />
          </div>
        </div>
        <div id="psyPickerGrid" class="psy-picker-grid"></div>
      </section>
    </div>`,ba()}function lo(e){te.open=!0,te.slotIndex=e,te.charName=String(j.chars[e]||"").trim(),te.star="all",te.tag="全部",te.query="",un(),requestAnimationFrame(()=>F("#psyPickerSearch")?.focus())}function ha(){te.open=!1,un()}function Qa(){return globalThis.crypto?.randomUUID?crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function de(e){return String(e??"").normalize("NFKC").trim().toLowerCase()}function fe(e){return String(e??"").split(/[/／、]/).map(t=>t.trim()).filter(Boolean)}function co(e){return String(e??"").split(/[、，,;；\n]+/).map(t=>t.trim()).filter(Boolean)}function va(e){let t=String(e??"").trim();if(!t)return"";let a;try{a=new URL(t)}catch{throw new Error(o("errUrlInvalid"))}if(!["http:","https:"].includes(a.protocol)||a.username||a.password||/[\s\\]/u.test(t)||a.href.length>2048)throw new Error(o("errUrlInvalid"));return a.href}function $a(e,t=o("relatedLink")){try{let a=va(e);return a?`<a class="text-link-btn" href="${s(a)}" target="_blank" rel="noopener noreferrer ugc">${s(t)}</a>`:""}catch{return""}}function xe(e,t){return e.map(([a,n])=>`<option value="${s(a)}"${a===t?" selected":""}>${s(n)}</option>`).join("")}function Q(e){clearTimeout(mi);let t=F("#toast");t&&(t.textContent=e,t.classList.add("visible"),mi=setTimeout(()=>t.classList.remove("visible"),3800))}async function Ka(e){let t=String(e??"");if(navigator.clipboard?.writeText)try{await navigator.clipboard.writeText(t);return}catch{}let a=document.createElement("textarea");a.value=t,a.setAttribute("readonly",""),a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();let n=document.execCommand("copy");if(a.remove(),!n)throw new Error(o("toastCopyFailed"))}function we(e,t=!1){F("#modalRoot").innerHTML=`
    <div class="modal-overlay" id="modalOverlay">
      <section class="modal-box ${t?"wide":""}" role="dialog" aria-modal="true">
        <button type="button" class="modal-close" data-action="close-modal" aria-label="${s(o("btnClose"))}">×</button>
        ${e}
      </section>
    </div>`}var ca="";function Sa(e,t=A()){return R(t)?e==="fb-board"?`
      <div class="global-server-notice is-warning" role="note">
        <div class="global-server-notice-body">
          <span class="global-server-notice-tag">${s(o("globalFbNoticeTag",{},t))}</span>
          <p>${s(o("globalFbBoardNotice",{},t))}</p>
        </div>
        <button type="button" class="outline-btn global-server-notice-cta" data-action="switch-to-mane">${s(o("globalFbBoardCta",{},t))}</button>
      </div>`:e==="fb-submit"?`
      <div class="global-server-notice is-warning in-modal" role="note">
        <div class="global-server-notice-body">
          <span class="global-server-notice-tag">${s(o("globalFbNoticeTag",{},t))}</span>
          <p>${s(o("globalFbSubmitNotice",{},t))}</p>
        </div>
        <button type="button" class="outline-btn global-server-notice-cta" data-action="switch-to-mane-submit">${s(o("globalFbSubmitCta",{},t))}</button>
      </div>`:`
    <div class="global-server-notice is-welcome${e==="mane-welcome"?" in-modal":""}" role="note">
      <div class="global-server-notice-body">
        <span class="global-server-notice-tag">${s(o("globalManeNoticeTag",{},t))}</span>
        <p>${s(o("globalManeSubmitNotice",{},t))}</p>
      </div>
    </div>`:""}function es(e){ca&&(URL.revokeObjectURL(ca),ca=""),e&&(e.innerHTML="",e.hidden=!0)}function Pi(e,t,a=""){if(!e||!t)return;let n=e.querySelector(".proof-upload-meta");if(!n)return;let r=w("Click image to zoom","点击图片可放大"),c=ki(t.size);n.textContent=`${t.name} · ${c}${a?` · ${a}`:""} (${r})`}function po(e,t,a=""){es(e);let n=tn(t);if(!e||!t||!n||t.size>en)return;ca=URL.createObjectURL(t);let r=w("Click image to zoom","点击图片可放大");e.innerHTML=`<img src="${s(ca)}" alt="${s(w("Screenshot preview","已选截图预览"))}" title="${s(r)}" /><span class="proof-upload-info"><span class="proof-upload-meta"></span></span>`,Pi(e,t,a),e.hidden=!1}function uo(e,t=w("Screenshot zoom preview","截图放大预览")){if(!e)return;ts();let a=document.createElement("div");a.id="proofLightboxOverlay",a.className="proof-lightbox-overlay",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.innerHTML=`<button type="button" class="proof-lightbox-close" data-action="close-lightbox" aria-label="${s(o("btnClose"))}">×</button><img src="${s(e)}" alt="${s(t)}" />`,a.addEventListener("click",n=>{(n.target===a||n.target.closest('[data-action="close-lightbox"]'))&&ts()}),document.body.append(a)}function ts(){F("#proofLightboxOverlay")?.remove()}function Me(){i.activeDossierModal=null,ts(),es(),ya(),ha(),F("#modalRoot").innerHTML="",rs()}function Ii(e){return new Promise((t,a)=>{if(!e?.size){a(new Error(w("Screenshot file is empty.","截图文件为空。")));return}let n=new FileReader;n.onerror=()=>a(new Error(w("Failed to read screenshot file.","截图读取失败。"))),n.onload=()=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>a(new Error(w("Screenshot could not be decoded. Please check the image file.","截图无法解码，请检查图片是否损坏。"))),r.src=n.result},n.readAsDataURL(e)})}async function J(e){let t=await e,{data:a,error:n,status:r}=t||{};if(n){if(r&&!n.status)try{n.status=r}catch{}throw n}return a}function mo(e){let t=Number(e?.status??e?.statusCode??0);if(t>=400&&t<500&&t!==429&&t!==408)return!1;let a=String(e?.code||"");if(a&&(/^(22|23|42)/.test(a)||a==="PGRST116"||a==="PGRST301"))return!1;if(t>=500||t===429||t===408||t===0)return!0;let n=String(e?.message||"");return/fetch|network|timeout|500|502|503|504|temporarily|gateway/i.test(n)}async function yt(e,t=2,a=450){let n;for(let r=0;r<=t;r++)try{return await e()}catch(c){if(n=c,r>=t||!mo(c))throw c;await new Promise(l=>setTimeout(l,a*(r+1)))}throw n}async function fo(e,t,a="*",n=null){let r=[];for(let c=0;;c+=500){let l=await yt(()=>{let p=N.from(e).select(a);n&&(p=n(p));for(let u of t)p=p.order(u);return J(p.range(c,c+499))});if(r.push(...l||[]),!l||l.length<500)return r}}function Ze(e,t){let a=BigInt(e.score||0),n=BigInt(t.score||0);return a!==n?n>a?1:-1:Date.parse(e.created_at)-Date.parse(t.created_at)||String(e.id).localeCompare(String(t.id))}function $t(e,t){return Number(e.rounds)-Number(t.rounds)||Date.parse(e.created_at)-Date.parse(t.created_at)||String(e.id).localeCompare(String(t.id))}var Bi="r1999-live-swr-v2",bo=1440*60*1e3,Se={maneCore:!1,maneTotals:!1,maneDaily:!1,fbCore:!1,fbCarries:!1,fbPlayers:!1},Be=new Map;function ho(){try{return Object.keys(localStorage).some(e=>e.startsWith("sb-")&&e.endsWith("-auth-token")&&!!localStorage.getItem(e))}catch{return!1}}function go(){try{let e=String(location.hash||""),t=String(location.search||"");return/(?:access_token=|refresh_token=|code=|type=magiclink|type=recovery)/i.test(`${e}&${t}`)}catch{return!1}}async function vt(e){let t=window.LEADERBOARD_CONFIG;if(!t?.supabaseUrl||!t?.supabaseAnonKey)throw new Error(w("Missing Supabase configuration in config.js.","缺少 config.js 后端配置。"));let a=t.supabaseUrl.replace(/\/+$/,""),n=await fetch(`${a}/rest/v1/${e}`,{headers:{apikey:t.supabaseAnonKey,Authorization:`Bearer ${t.supabaseAnonKey}`,Accept:"application/json"}}),r=await n.text(),c=null;if(r)try{c=JSON.parse(r)}catch{c=null}if(!n.ok){let l=c&&(c.message||c.error_description||c.error)||`HTTP ${n.status}`,p=new Error(l);throw p.status=n.status,c?.code&&(p.code=c.code),p}return Array.isArray(c)||c&&typeof c=="object"?c:[]}async function Pt(e,t,a="*",n=""){let r=(t||[]).map(u=>u.includes(".")?u:`${u}.asc`).join(","),c=[`select=${encodeURIComponent(a)}`];n&&c.push(n),r&&c.push(`order=${encodeURIComponent(r)}`);let l=c.join("&"),p=[];for(let u=0;;u+=500){let m=await yt(()=>vt(`${e}?${l}&offset=${u}&limit=500`));if(p.push(...m||[]),!m||m.length<500)return p}}function Nt(e){return!!(e.source_stage_id&&e.source_stage_id!==e.stage_id)}function is(){let e=new Map;for(let t of i.fbRecords)(!e.has(t.id)||!Nt(t))&&e.set(t.id,t);return[...e.values()]}function yo(e){let t=Array.isArray(e?.team)?e.team:[];if(!t.length)return[];if(!!e.source_history_id&&t.length<=1)return[{chars:null,displayTeam:t}];let n=t.map(l=>String(l??"").split(/[\/／]/).map(p=>p.trim()).filter(Boolean)),r=[];return n.forEach((l,p)=>{l.length>1&&r.push(p)}),r.length>1||n.some(l=>l.length===0)?[{chars:null,displayTeam:t}]:(r.length===1?n[r[0]].map(l=>n.map((p,u)=>u===r[0]?l:p[0])):[n.map(l=>l[0])]).map(l=>({chars:l.map(p=>p.normalize("NFKC").trim().toLowerCase()).sort(),displayTeam:l}))}function Fi(e,t,a,n){let r=new Map((t||[]).map(d=>[d.id,d.display_name])),c=new Map((a||[]).map(d=>[d.id,d])),l=new Map((n||[]).filter(d=>!d.archived_at).map(d=>[d.id,d])),p=new Map;for(let d of e||[]){let f=c.get(d.stage_id);if(!f)continue;let h=l.get(f.version_id);if(h)for(let y of yo(d)){let $=y.chars?`${d.stage_id}::${d.group_code}::C::${JSON.stringify(y.chars)}`:`${d.stage_id}::${d.group_code}::L::${d.team_key||""}`,v={row:d,stage:f,version:h,chars:y.chars,displayTeam:y.displayTeam},S=p.get($);(!S||$t(v.row,S.row)<0)&&p.set($,v)}}let u=new Map;for(let d of p.values()){let f=`${d.row.stage_id}::${d.row.group_code}`;u.has(f)||u.set(f,[]),u.get(f).push(d)}let m=new Map;for(let d of u.values())for(let f of d){if(f.chars&&f.row.group_code!=="max"&&d.some(v=>v.chars&&ri(v.chars,f.chars)))continue;let h=`${f.row.stage_id}::${f.row.id}`,y=m.get(h);y?f.displayTeam.forEach(($,v)=>{y.slotSets[v]&&y.slotSets[v].add($)}):(y={row:f.row,stage:f.stage,version:f.version,slotSets:f.displayTeam.map($=>new Set([$]))},m.set(h,y))}let b=[];for(let d of m.values()){let f=d.row;b.push({id:f.id,player_id:f.player_id,stage_id:f.stage_id,source_stage_id:f.source_stage_id||f.stage_id,group_code:f.group_code,team:d.slotSets.map(h=>[...h].sort().join("/")),team_key:f.team_key,carry_name:f.carry_name,rounds:f.rounds,created_at:f.created_at,display_name:f.credited_player||r.get(f.player_id)||f.display_name||"",...f.isLocal?{isLocal:!0}:{},stage_no:d.stage.stage_no,stage_name:d.stage.name,version_id:d.stage.version_id,version_name:d.version.label||d.version.code||"",related_url:f.related_url||null,resonance_ten:f.resonance_ten,team_psychubes:f.team_psychubes||null,team_resonance_codes:f.team_resonance_codes||null})}return b}function Ni(e,t){let a=new Map((t||[]).map(r=>[r.id,r])),n=new Map;for(let r of e||[]){let c=a.get(r.stage_id)?.challenge_id||r.stage_id,l=r.version_id||a.get(r.stage_id)?.version_id||null;for(let p of fe(r.carry_name)){let u=l?[l,null]:[null];for(let m of u){let b=`${m||"ALL"}\0${p}`,d=n.get(b);d||(d={version_id:m,carry_name:p,challenges:new Set},n.set(b,d)),d.challenges.add(c)}}}return[...n.values()].map(({version_id:r,carry_name:c,challenges:l})=>({version_id:r,carry_name:c,challenge_count:l.size}))}function vo(){try{let e=localStorage.getItem(Bi);if(!e)return!1;let t=JSON.parse(e);return!t||!Number.isFinite(t.ts)||Date.now()-t.ts>bo?!1:(Array.isArray(t.maneMaps)&&t.maneMaps.length&&(i.maneMaps=t.maneMaps),Array.isArray(t.maneScores)&&t.maneScores.length&&(i.maneScores=t.maneScores),Array.isArray(t.fbVersions)&&t.fbVersions.length&&(i.fbVersions=t.fbVersions),Array.isArray(t.fbStages)&&t.fbStages.length&&(i.fbStages=t.fbStages),Array.isArray(t.fbRecords)&&t.fbRecords.length&&(i.fbRecords=t.fbRecords,i.fbCarries=Ni(i.fbRecords,i.fbStages),i.fbPlayers=[]),Array.isArray(t.fbArchives)&&(i.fbArchives=t.fbArchives),Za(),i.mode==="flashback"?i.fbRecords.length>0:i.maneScores.length>0)}catch{return!1}}function hi(){try{let e={ts:Date.now(),maneMaps:i.maneMaps,maneScores:i.maneScores,fbVersions:i.fbVersions,fbStages:i.fbStages,fbRecords:i.fbRecords,fbArchives:i.fbArchives};localStorage.setItem(Bi,JSON.stringify(e))}catch{}}function ze(e=i.maneSection){return i.maneMaps.filter(t=>t.section===e)}var mn=["map_1","map_2","map_3"];async function fn(){let[e]=await yt(()=>vt("mane_total_maps?select=map_1,map_2,map_3")),t=mn.map(a=>e?.[a]);if(t.some(a=>!a)||new Set(t).size!==3)throw new Error(w("Could not load the current three bosses.","本期总分榜选图加载失败，请刷新重试。"));return t}function zi(){let e=i.maneTotalMapIds.map(t=>i.maneMaps.find(a=>a.id===t));return e.length===3&&e.every(Boolean)?e:[]}function ji(e){return i.manePage!=="totals"?ge(i.maneSection,e):i.maneTotalSection==="new"?o("currentThree",{},e):ge("rerun",e)}function ht(e){return!!e&&(!e.opens_at||Date.parse(e.opens_at)<=Date.now())}function zt(e){return!!e&&(!e.opens_at||Date.parse(e.opens_at)<=Date.now())}function Le(e){return i.fbStages.filter(t=>t.version_id===e).sort((t,a)=>t.stage_no-a.stage_no)}function $o(e){return i.fbStages.filter(t=>t.challenge_id===e.challenge_id).length}function Oi(){let e=(location.hash||"").replace(/^#/,"");if(!e)return;let[t,a=""]=e.split("?"),[n,r]=t.split("/"),c=new URLSearchParams(a),l=c.get("rec");if(n==="mane"){if(i.mode="mane",["scores","totals","daily","players","rules"].includes(r)&&(i.manePage=r),i.manePage==="daily"){let p=c.get("date");i.maneDaily.date=p&&/^\d{4}-\d{2}-\d{2}$/.test(p)?p:"";let u=c.get("div");i.maneDaily.division=u==="zero"||u==="max"?u:"",i.maneDaily.map=c.get("map")||""}else if(i.manePage==="players"){let p=c.get("scope");["all","new","rerun"].includes(p)&&(i.manePlayerScope=p);let u=c.get("div");["all","zero","max"].includes(u)&&(i.manePlayerDiv=u)}else{let p=c.get("sec");i.manePage==="totals"?i.maneTotalSection=p==="rerun"?"rerun":"new":(p==="new"||p==="rerun")&&(i.maneSection=p);let u=c.get("div");(u==="zero"||u==="max")&&(i.maneDivision=u);let m=c.get("map");m&&(i.maneMapId=m)}i.maneMechOpen=c.get("mech")==="1",l?(i.highlightRecordId=`mane-${l}`,qe=`mane-${l}`):i.highlightRecordId=""}else if(n==="flashback"){i.mode="flashback",["leaderboard","carries","players","rules"].includes(r)&&(i.fbPage=r);let p=c.get("ver");p&&(i.fbVersionId=p);let u=c.get("stage");u&&(i.fbStageId=u);let m=c.get("grp");(m==="zero"||m==="max")&&(i.fbGroup=m);let b=c.get("scope");(b==="period"||b==="all")&&(i.fbCarryScope=b);let d=c.get("metric");(d==="appearance_count"||d==="challenge_count")&&(i.fbCarryMetric=d),i.fbResonanceOnly=!l&&i.fbGroup==="zero"&&c.get("res10")==="1",i.fbMechOpen=c.get("mech")==="1",l?(i.highlightRecordId=`fb-${l}`,qe=`fb-${l}`):i.highlightRecordId=""}}function So(){if(i.loading&&!i.maneMaps.length&&!i.fbVersions.length)return;let e=i.mode==="mane"?i.manePage:i.fbPage,t=new URLSearchParams;i.mode==="mane"?e==="scores"?(t.set("sec",i.maneSection),i.maneMapId&&t.set("map",i.maneMapId),t.set("div",i.maneDivision),i.maneMechOpen&&t.set("mech","1"),i.highlightRecordId.startsWith("mane-")&&t.set("rec",i.highlightRecordId.slice(5))):e==="totals"?(t.set("sec",i.maneTotalSection),t.set("div",i.maneDivision)):e==="daily"?(i.maneDaily.date&&t.set("date",i.maneDaily.date),i.maneDaily.division&&t.set("div",i.maneDaily.division),i.maneDaily.map&&t.set("map",i.maneDaily.map)):e==="players"&&(i.manePlayerScope!=="all"&&t.set("scope",i.manePlayerScope),i.manePlayerDiv!=="all"&&t.set("div",i.manePlayerDiv)):e==="leaderboard"?(i.fbVersionId&&t.set("ver",i.fbVersionId),i.fbStageId&&t.set("stage",i.fbStageId),t.set("grp",i.fbGroup),i.fbGroup==="zero"&&i.fbResonanceOnly&&t.set("res10","1"),i.fbMechOpen&&t.set("mech","1"),i.highlightRecordId.startsWith("fb-")&&t.set("rec",i.highlightRecordId.slice(3))):e==="carries"?(i.fbCarryScope!=="period"&&t.set("scope",i.fbCarryScope),i.fbCarryScope==="period"&&i.fbVersionId&&t.set("ver",i.fbVersionId),i.fbCarryMetric!=="appearance_count"&&t.set("metric",i.fbCarryMetric)):e==="players"&&i.fbVersionId&&t.set("ver",i.fbVersionId);let a=t.toString(),n=`#${i.mode}/${e}${a?`?${a}`:""}`;if(location.hash!==n)try{history.replaceState(null,"",`${location.search||""}${n}`)}catch{}}function wo(e){try{let t=new URL(location.href);t.searchParams.set("lang",e),history.replaceState(null,"",`${t.pathname}${t.search}${t.hash}`)}catch{}}function gi(e){let t=A(),n=`${location.origin&&location.origin!=="null"?location.origin:""}${location.pathname}?lang=${encodeURIComponent(t)}`;if(e.mode==="mane"){if(!e.rank&&e.dailyDate){let l=new URLSearchParams({date:e.dailyDate});return e.division&&l.set("div",e.division),e.mapId&&l.set("map",e.mapId),`${n}#mane/daily?${l.toString()}`}let c=new URLSearchParams({sec:e.section||i.maneSection,map:e.mapId||i.maneMapId,div:e.division||i.maneDivision,rec:String(e.recordId||"")});return`${n}#mane/scores?${c.toString()}`}let r=new URLSearchParams({ver:e.versionId||i.fbVersionId,stage:e.stageId||i.fbStageId,grp:e.group||i.fbGroup,rec:String(e.recordId||"")});return`${n}#flashback/leaderboard?${r.toString()}`}async function jt(){if(N)return N;let e=window.LEADERBOARD_CONFIG;if(!e?.supabaseUrl||!e?.supabaseAnonKey)throw new Error(w("Missing Supabase configuration in config.js.","缺少 config.js 后端配置。"));let t=await Yr().catch(()=>null),a=t?.createClient||t?.default?.createClient||globalThis.supabase?.createClient;if(typeof a!="function"){let n=["https://fastly.jsdelivr.net/npm/@supabase/supabase-js@2/+esm","https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm","https://esm.sh/@supabase/supabase-js@2"],r=new Function("u","return import(u)"),c;for(let l of n)try{let p=await r(l);if(typeof p?.createClient=="function"){a=p.createClient;break}}catch(p){c=p}if(typeof a!="function")throw c||new Error(w("Failed to initialize Supabase client.","初始化数据库连接失败。"))}return N=a(e.supabaseUrl,e.supabaseAnonKey),fi||(fi=!0,N.auth.onAuthStateChange((n,r)=>{setTimeout(()=>Ot(r).catch(()=>{}),0)})),N}async function rt(e,{force:t=!1,silentRender:a=!1}={}){if(!t&&Se[e])return;if(Be.has(e))return Be.get(e);let n=(async()=>{if(e==="maneCore"){let[r,c]=await Promise.all([yt(()=>vt("mane_maps?select=id%2Cname%2Csection%2Cedition%2Cposition%2Copens_at%2Cactive&active=eq.true")),Pt("mane_leaderboard",["id"])]);i.maneMaps=(r||[]).sort((l,p)=>String(p.edition).localeCompare(String(l.edition),"en",{numeric:!0})||l.position-p.position||String(l.name).localeCompare(String(p.name),"zh-CN")),i.maneScores=c||[],Se.maneCore=!0,Za(),hi(),i.dataSource="live",i.connected=!0,i.errorNotice="",i.loading=!1}else if(e==="maneTotals"){i.maneTotalsFailed=!1;let[r,c]=await Promise.all([Pt("mane_carry_total_leaderboard",["section","edition","division","carry_key"]),fn()]).catch(l=>{throw i.maneTotalsFailed=!0,i.maneTotalMapIds=[],l});!Be.has("maneCore")&&c.some(l=>!i.maneMaps.some(p=>p.id===l))&&await rt("maneCore",{force:!0,silentRender:!0}),i.maneTotals=r,i.maneTotalMapIds=c,Se.maneTotals=!0}else if(e==="maneDaily")i.maneDailyScores=await Pt("mane_daily_scores",["id"],"id,map_id,division,display_name,carry,team,score,approved_at,related_url"),Se.maneDaily=!0;else if(e==="fbCore"){let[r,c,l,p,u]=await Promise.all([yt(()=>vt("versions?select=id%2Ccode%2Clabel%2Ccreated_at%2Carchived_at%2Copens_at")),yt(()=>vt("stages?select=id%2Cversion_id%2Cstage_no%2Cname%2Cchallenge_id")),yt(()=>vt("historical_records?select=id%2Cstage_id%2Cgroup_code%2Cdisplay_order%2Ccarry_names%2Clineup_label%2Ccredited_player")),Pt("flashback_rank_entries",["stage_id","id"]),Pt("profiles",["id"],"id,display_name")]),m=(r||[]).filter(d=>!d.archived_at);i.fbVersions=m.sort((d,f)=>String(f.code).localeCompare(String(d.code),"en",{numeric:!0})||Date.parse(f.created_at)-Date.parse(d.created_at)),i.fbStages=c||[],i.fbArchives=l||[];let b=new Map((u||[]).map(d=>[d.id,d.display_name]));i.fbApprovedRecords=(p||[]).filter(d=>!Nt(d)).map(d=>({...d,display_name:d.credited_player||b.get(d.credited_profile_id||d.player_id)||""})),i.fbRecords=Fi(p,u,i.fbStages,r),i.fbCarries=Ni(i.fbRecords,i.fbStages),i.fbPlayers=[],Se.fbCore=!0,Se.fbCarries=!0,Se.fbPlayers=!0,Za(),hi(),i.dataSource="live",i.connected=!0,i.errorNotice="",i.loading=!1}})().finally(()=>{Be.delete(e)});Be.set(e,n),await n,a||O()}function Hi(){if(i.mode==="flashback")return["fbCore"];let e=["maneCore"];return i.manePage==="totals"?e.push("maneTotals"):i.manePage==="daily"&&e.push("maneDaily"),e}async function oa({force:e=!1}={}){let t=window.LEADERBOARD_CONFIG;if(!t?.supabaseUrl||!t?.supabaseAnonKey||me()&&i.dataSource==="offline")return;let a=Hi().filter(n=>e||!Se[n]&&!Be.has(n));if(a.length)try{await Promise.all(a.map(n=>rt(n,{force:e})))}catch(n){console.warn("View slice load failed:",n),a.includes("maneTotals")&&O()}}async function Gi({silent:e=!1,force:t=!0}={}){if(!i.syncingLive){i.syncingLive=!0,ls();try{await it({keepOfflineOnFail:!0,force:t}),i.dataSource==="live"&&!e&&Q(o("offlineSyncOk"))}catch(a){console.warn("Live sync failed:",a),!i.maneMaps.length&&!i.fbStages.length&&(await Bt(),Ye()),me()?(i.dataSource="offline",i.connected=!0,i.errorNotice=""):!i.maneScores.length&&!i.fbRecords.length&&(i.dataSource="disconnected",i.connected=!1,i.errorNotice=o("offlineSyncFail")),i.loading=!1,e||Q(o("offlineSyncFail"))}finally{i.syncingLive=!1,O()}}}async function it({keepOfflineOnFail:e=!1,force:t=!0}={}){if(me()&&i.dataSource==="offline"&&!N){await Bt(),Ye(),O();return}await Wa;let a=[...nt];nt.clear();let n=i.mode==="flashback"?i.fbRecords.length>0:i.maneScores.length>0;n||(i.loading=!0),ls();try{let r=Hi();await Promise.all(r.map(c=>rt(c,{force:t,silentRender:!0}))),i.dataSource="live",i.connected=!0,i.errorNotice="",i.loading=!1,O()}catch(r){if(a.forEach(c=>{nt.add(c)}),console.error(r),!i.maneMaps.length&&!i.fbStages.length&&(await Bt(),Ye()),me()&&e)throw i.dataSource="offline",i.connected=!0,i.errorNotice="",r;if(n||(i.dataSource="disconnected",i.connected=!1,i.errorNotice=o("offlineSyncFail")),e)throw r}finally{i.loading=!1,O(),i.connected&&i.dataSource==="live"&&rs()}}var nt=new Set,Wa=null;function rs(){if(i.dataSource!=="live"||Wa||!nt.size||i.loading||F("#modalOverlay"))return;let e=[...nt];nt.clear();let t=e.map(async a=>{if(a==="mane"){Se.maneCore=!1;let n=["maneCore"];(Se.maneTotals||i.manePage==="totals")&&n.push("maneTotals"),(Se.maneDaily||i.manePage==="daily")&&n.push("maneDaily"),await Promise.all(n.map(r=>rt(r,{force:!0,silentRender:!0})))}else Se.fbCore=!1,Se.fbCarries=!1,Se.fbPlayers=!1,await rt("fbCore",{force:!0,silentRender:!0})});Wa=Promise.allSettled(t).then(a=>{let n=!1;for(let[r,c]of a.entries())c.status!=="fulfilled"&&(nt.add(e[r]),n=!0,console.error(c.reason));Wa=null,a.some(r=>r.status==="fulfilled")&&O(),n||rs()})}async function Ot(e){if(N){try{let t=e;if(t===void 0&&(t=(await J(N.auth.getSession())).session),i.session=t||null,i.user=t?.user||null,i.profile=null,i.isAdmin=!1,i.user){let[a,n]=await Promise.all([N.from("profiles").select("id,display_name").eq("id",i.user.id).maybeSingle(),N.rpc("is_admin")]);a.error||(i.profile=a.data||null),n.error||(i.isAdmin=!!n.data)}}catch(t){console.error(t)}ls()}}function Ht(e,t,a=""){return`
    <div class="ig-heading">
      <span class="ig-heading-left">
        <span class="ig-tri" aria-hidden="true">▶</span>
        <span class="ig-cn">${s(e)}</span>
        <span class="ig-bar" aria-hidden="true"></span>
        <span class="ig-en">${s(t)}</span>
      </span>
      ${a?`<span class="ig-right">${s(a)}</span>`:""}
    </div>`}function bn(e){return Array.isArray(e)&&e.length===1&&!ae(e[0])&&(/[+/／]/.test(e[0])||e[0].length>=4)}function Ki(e,t){if(!t)return!0;let a=Zt(e);return a===t||a==="mineral_star"&&(t==="mineral"||t==="star")}function os(e,t,a,n=A()){let r=R(n)?"en":"zh-CN",c=new Map;for(let l of e){let p=t==="member"?Et(l.team,a(l)):fe(a(l)),u=new Set;for(let m of p){if(!ae(m)&&t==="member")continue;let b=Y(m);if(!b||u.has(b))continue;u.add(b);let d=U(m,n),f=ae(m),h=c.get(b);h?h.count+=1:c.set(b,{label:d,count:1,portrait:f?.portrait||"",char:f})}}return[...c.entries()].sort((l,p)=>p[1].count-l[1].count||l[1].label.localeCompare(p[1].label,r))}function Ui(e,t,a,n,r=A()){let c=os(e,"carry",t,r).slice(0,4);return c.length?`
    <div class="sidebar-meta-widget">
      ${Ht(o("headingTopCarries",{},r),o("headingTopCarriesEn",{},r),w("RUNS","出场次数",r))}
      <div class="meta-carry-list">
        ${c.map(([l,p])=>{let u=a===l,m=R(r)?p.count===1?"1 run":`${p.count} runs`:`${p.count} 次`;return`
            <button type="button" class="meta-carry-row ${u?"active":""}" data-meta-carry="${s(l)}" data-meta-mode="${s(n)}" title="${s(p.label)} · ${s(re(p.count,r))}">
              <span class="meta-carry-avatar">
                ${p.portrait?`<img src="${s(p.portrait)}" alt="${s(p.label)}" loading="lazy" decoding="async" />`:`<span class="char-slot-mono">${s(Qe(p.label))}</span>`}
              </span>
              <span class="meta-carry-info">
                <span class="meta-carry-top">
                  <span class="meta-carry-name">${s(p.label)}</span>
                  <span class="meta-carry-count">${s(m)}</span>
                </span>
              </span>
            </button>`}).join("")}
      </div>
    </div>`:`
      <div class="sidebar-meta-widget">
        ${Ht(o("headingTopCarries",{},r),o("headingTopCarriesEn",{},r),w("RUNS","出场次数",r))}
        <p class="sidebar-note" style="margin:0">${s(o("topCarriesEmpty",{},r))}</p>
      </div>`}function Vi(e,t,a=A()){return`
    <div class="aff-filter-row" role="group" aria-label="${s(o("afflatusFilterAria",{},a))}">
      ${wi.map(n=>{let r=$e[n],c=Re(n,a),l=e===n;return`
          <button type="button" class="aff-filter-btn ${l?"active":""}" ${t}="${n}" aria-pressed="${l}" title="${s(o("afflatusOnlyTitle",{aff:c},a))}">
            <img src="${s(r.icon)}" alt="" aria-hidden="true" />
            <span>${s(c)}</span>
          </button>`}).join("")}
    </div>`}function _o(e,t=A()){let a=String(e??"").trim();if(!a)return"";let n=Ie(a),r=Ae(n||a,t),c=`data-open-psy="${s(n?n.id:a)}" role="button" tabindex="0"`;if(!n)return`
      <div class="slot-psy-dock is-clickable" ${c} aria-label="${s(r)}">
        <span class="slot-psy-frame"><span>✦</span></span>
        <span class="slot-psy-tooltip">${s(r)}</span>
      </div>`;let l=ft(n,t);return`
    <div class="slot-psy-dock is-clickable" ${c} aria-label="${s(r)}">
      <span class="slot-psy-frame">
        <img class="slot-psy-bg" src="${s(ta(n.star))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <img class="slot-psy-icon" src="${s(mt(n.id))}" alt="${s(r)}" loading="lazy" decoding="async" />
      </span>
      <span class="slot-psy-tooltip">${s(r)} · ${n.star}★ ${s(l)}</span>
    </div>`}function hn(e,t,a=[],n=A()){let r=We(e,t);if(!r.length)return"";if(r.length===1&&r[0].type==="legacy")return`<div class="legacy-team-ribbon"><small>${s(o("legacyTeamLabel",{},n))}</small><span>${s(r[0].raw)}</span></div>`;let c=new Set(fe(t).map(Y)),l=Array.isArray(a)?a:[],p=R(n)?"MAIN":"主C";return`<div class="formation-strip">${r.map((u,m)=>{let b=_o(l[m],n);if(u.type==="flex"){let T=u.chars.slice(0,4),L=T.length<=2?"cols-2":T.length===3?"cols-3":"cols-4",z=Da(u,n);return`
        <div class="formation-unit">
          <div class="formation-slot is-flex has-portrait" title="${s(z.title)}">
            <div class="slot-flex-collage ${L}">
              ${T.map(H=>`<img src="${s(H.portrait)}" alt="${s(U(H.name,n))}" loading="lazy" decoding="async" />`).join("")}
            </div>
            <div class="slot-vignette" aria-hidden="true"></div>
            <span class="slot-flex-tag">${s(z.tag)}</span>
            <div class="slot-namebar">${s(z.label)}</div>
          </div>
          ${b}
        </div>`}if(u.type==="wild"){let T=La(u,n);return`
        <div class="formation-unit">
          <div class="formation-slot is-wild" title="${s(T.title)}">
            <img class="slot-card-bg" src="./assets/uttu/bg_kapaidi.png" alt="" aria-hidden="true" loading="lazy" decoding="async" />
            <div class="slot-wild-body" aria-hidden="true">
              <span class="slot-wild-glyph">✦</span>
              <span class="slot-wild-sub">${s(T.sub)}</span>
            </div>
            <div class="slot-namebar">${s(T.label)}</div>
          </div>
          ${b}
        </div>`}let d=u.raw||"",f=u.char||ae(d),h=f?U(f.name,n):U(d,n),y=f?.aff||Zt(d),$=$e[y]||$e.unknown,v=Re(y,n),S=c.has(f?`char:${f.id}`:Y(d)),C=Qe(h),E=!!f?.portrait,x=Mt(f?.star||6),g=$.icon?`<img class="slot-aff-img" src="${s($.icon)}" alt="${s(v)}" loading="lazy" decoding="async" />`:`<span class="slot-ribbon" style="background:${$.ribbon}" aria-label="${s(v)}">${Ia(y)}</span>`,_=[h,y!=="unknown"?v:"",f?.star?`${f.star}★`:"",S?o("mainDpsLabel",{},n):""].filter(Boolean).join(" · ");return`
      <div class="formation-unit">
        <div class="formation-slot is-clickable ${S?"is-carry":""} ${E?"has-portrait":""}" data-open-char="${s(f?f.name:d)}" role="button" tabindex="0" title="${s(_)}">
          <img class="slot-card-bg" src="./assets/uttu/bg_kapaidi.png" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <div class="slot-center" aria-hidden="true">
            ${Fn()}
            <span class="slot-monogram">${s(C)}</span>
          </div>
          ${E?`<img class="slot-portrait" src="${s(f.portrait)}" alt="${s(h)}" loading="lazy" decoding="async" onerror="this.closest('.formation-slot')?.classList.remove('has-portrait');this.remove()" />`:""}
          <img class="slot-rarity-layer" src="${s(x)}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <div class="slot-vignette" aria-hidden="true"></div>
          ${g}
          ${S?`<span class="slot-carry-tag">${s(p)}</span>`:""}
          <div class="slot-namebar">${s(h)}</div>
        </div>
        ${b}
      </div>`}).join("")}</div>`}function Wi(e,t=A()){let a=ae(e),n=U(e,t),r=a?.aff||Zt(e),c=$e[r]||$e.unknown,l=Re(r,t);return a?.portrait?`
      <span class="carry-avatar" title="${s(n)} · ${s(l)}">
        <img class="carry-avatar-pic" src="${s(a.portrait)}" alt="${s(n)}" loading="lazy" decoding="async" onerror="this.remove()" />
        <img class="carry-avatar-rar" src="${s(Mt(a.star||6))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        ${c.icon?`<img class="carry-avatar-aff-img" src="${s(c.icon)}" alt="${s(l)}" loading="lazy" decoding="async" />`:`<span class="carry-avatar-aff" style="background:${c.ribbon}">${Ia(r)}</span>`}
      </span>`:`<span class="inline-aff-dot" style="background:${c.ribbon}">${Ia(r)}</span>`}function Kt(e,t=A()){let a=o("rankAria",{rank:e},t);return e===1||e===2||e===3?`<span class="rank-badge medal r${e} has-official-badge" aria-label="${s(a)}"><img class="rank-badge-img" src="./assets/official/ranking-${e}.png" alt="#${e}" loading="lazy" decoding="async" /></span>`:`<span class="rank-badge" aria-label="${s(a)}">${String(e).padStart(2,"0")}</span>`}function Js(e,t=A()){let a=Pa(e,t),n=`${a.subGrade||a.grade}${a.tag?` · ${a.tag}`:""}`;return a.img?`
      <span class="grade-badge-wrap ${a.tier}" title="${s(n)}">
        <img class="grade-badge-img" src="${s(a.img)}" alt="${s(a.subGrade||a.grade)}" loading="lazy" decoding="async" />
        ${a.tag?`<span class="grade-mythic-pill">${s(a.tag)}</span>`:""}
      </span>`:`<span class="grade-crest ${a.tier}" title="${s(n)}"><span>${s(a.grade)}</span></span>`}function ko(){let e=new Map(i.maneMaps.map(n=>[n.id,n])),t=null,a=-1n;for(let n of i.maneScores){let r=e.get(n.map_id);if(!r)continue;let c=BigInt(n.score||0);(c>a||c===a&&t&&Ze(n,t.rec)<0)&&(a=c,t={rec:n,map:r,score:c})}return t}function Co(){let e=new Map(i.fbStages.map(a=>[a.id,a])),t=null;for(let a of is()){let n=e.get(a.stage_id);n&&(!t||$t(a,t.rec)<0)&&(t={rec:a,stage:n})}return t}function ls(){let e=A(),t=R(e),a=hs(window.LEADERBOARD_CONFIG?.issueMeta,e);document.body.dataset.mode=i.mode,document.body.dataset.lang=e,document.documentElement.lang=t?"en":"zh-CN",document.title=i.mode==="mane"?o("pageTitleMane",{},e):o("pageTitleFb",{},e);let n=F("#brandHomeLink");n&&n.setAttribute("aria-label",o("brandHomeAria",{},e));let r=F("#brandGlyph");r&&(r.textContent=i.mode==="mane"?o("brandGlyphMane",{},e):o("brandGlyphFb",{},e));let c=F("#brandTitle");c&&(c.textContent=i.mode==="mane"?o("brandTitleMane",{},e):o("brandTitleFb",{},e));let l=F("#brandSub");l&&(l.textContent=o("brandSub",{},e));let p=F("#modeSwitcher");p&&p.setAttribute("aria-label",o("modeSwitcherAria",{},e));let u=F("#modeManeLabel");u&&(u.textContent=o("modeMane",{},e));let m=F("#modeFbLabel");m&&(m.textContent=o("modeFlashback",{},e)),document.querySelectorAll("[data-mode-switch]").forEach(I=>{let k=I.dataset.modeSwitch===i.mode;I.classList.toggle("active",k),I.setAttribute("aria-selected",String(k))}),document.querySelectorAll("[data-set-lang]").forEach(I=>{let k=I.dataset.setLang===e;I.classList.toggle("active",k),I.setAttribute("aria-pressed",String(k))});let b=F("#connectionBadge"),d=F("#connectionText"),f=me()&&i.dataSource==="offline",h=!f&&!i.connected&&!i.syncingLive&&!i.loading;b&&d&&(b.classList.toggle("is-offline-archive",f&&!i.syncingLive),b.classList.toggle("online",!f&&i.connected&&!i.syncingLive),b.classList.toggle("offline",h),i.syncingLive||i.loading?d.textContent=o("statusSyncing",{},e):f?d.textContent=w(`Offline Archive · v${a.version}`,`离线档案 · v${a.version}`,e):i.connected?d.textContent=o("statusLive",{},e):d.textContent=w("Connection Lost · Retry","实时连接中断 · 请重试",e));let y=F("#syncLiveBtn");y&&(y.hidden=!(f||h),y.disabled=i.syncingLive,y.textContent=i.syncingLive?o("statusSyncing",{},e):`${o("btnSyncLive",{},e)} ↻`);let $=i.connected&&i.maneMaps.some(ht),v=new Set(i.fbVersions.filter(zt).map(I=>I.id)),S=i.connected&&i.fbStages.some(I=>v.has(I.version_id)),C=F("#submitBtn");if(C){C.disabled=i.mode==="mane"?!$:!S;let I=F("#submitBtnMain"),k=F("#submitBtnSub");I&&(I.innerHTML=t?'+ Submit<span class="cta-ext"> Record</span>':'＋ 投稿<span class="cta-ext">成绩</span>'),k&&(k.textContent=i.mode==="mane"?o("ctaSubMane",{},e):o("ctaSubFb",{},e))}let E=F("#adminCenterBtn");E&&(E.hidden=!i.isAdmin,E.innerHTML=`<span class="acc-full">${s(o("btnAdmin",{},e))}</span><span class="acc-short">${s(o("btnAdminShort",{},e))}</span>`);let x=F("#mySubmissionsBtn");x&&(x.innerHTML=`<span class="acc-full">${s(o("btnMySubmissions",{},e))}</span><span class="acc-short">${s(o("btnMySubmissionsShort",{},e))}</span>`);let g=F("#accountBtn");if(g){let I=o("btnAdminLogin",{},e),k=o("btnAdminLoginShort",{},e);i.isAdmin?(I=o("accountAdmin",{},e),k=o("accountAdminShort",{},e)):i.profile?.display_name?(I=i.profile.display_name,k=i.profile.display_name.slice(0,6)):i.user&&!i.user.is_anonymous&&(I=o("accountUser",{},e),k=o("accountUserShort",{},e)),g.innerHTML=`<span class="acc-full">${s(I)}</span><span class="acc-short">${s(k)}</span>`}let _=F("#subnavBar");_&&_.setAttribute("aria-label",o("subnavAria",{},e));let T=i.mode==="mane"?[["scores",o("navScores",{},e)],["daily",o("navDaily",{},e)],["totals",o("navTotals",{},e)],["players",o("navPlayers",{},e)],["rules",o("navRules",{},e)]]:[["leaderboard",o("navFbLeaderboard",{},e)],["carries",o("navFbCarries",{},e)],["players",o("navFbPlayers",{},e)],["rules",o("navFbRules",{},e)]],L=i.mode==="mane"?i.manePage:i.fbPage,z=T.map(([I,k])=>`<button type="button" class="subnav-tab ${I===L?"active":""}" data-subpage="${I}">${s(k)}</button>`).join(""),H=i.mode==="mane"?o("subnavMetaMane",{},e):o("subnavMetaFb",{},e),B=F("#subnavTabs"),D=F("#subnavMeta");B?(B.innerHTML=z,D&&(D.textContent=H)):F("#subnav").innerHTML=`
      <div class="subnav-tabs" id="subnavTabs">${z}</div>
      <div class="subnav-right" id="subnavRight"><span class="subnav-meta" id="subnavMeta">${s(H)}</span></div>`;let P=F("#globalNotice");P&&(i.errorNotice?(P.hidden=!1,P.classList.add("is-error"),P.innerHTML=`<span>${s(i.errorNotice)}</span><button type="button" class="outline-btn" data-action="sync-live">${s(o("btnReconnect",{},e))}</button>`):(P.hidden=!0,P.classList.remove("is-error"),P.innerHTML=""));let oe=F("#siteFooter");if(oe){let I=t?"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin":"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",k=t?"https://reverse1999.fandom.com/wiki/Focused_Flashback":"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",G=t?"Reverse: 1999 Wiki · Mane's Bulletin ↗":o("footerWikiMane",{},e),se=t?"Reverse: 1999 Wiki · Focused Flashback ↗":o("footerWikiFb",{},e),X=t?'Curator: <span class="is-player-name">幻化凌风</span> (<a href="https://space.bilibili.com/266889606" target="_blank" rel="noopener noreferrer">Bilibili ↗</a>) · Moderators: <span class="is-player-name">寻屿</span>, <span class="is-player-name">莳雨枫椛</span>, <span class="is-player-name">偶尔出现的神秘猫猫头</span>, <span class="is-player-name">椋-喵</span>':'社区榜单站长：幻化凌风（<a href="https://space.bilibili.com/266889606" target="_blank" rel="noopener noreferrer">哔哩哔哩主页 ↗</a>）· 管理员：寻屿、莳雨枫椛、偶尔出现的神秘猫猫头、椋-喵';oe.innerHTML=`
      <div class="footer-inner">
        <div class="footer-col">
          <div class="footer-brand">
            <strong>${s(o("footerBrandTitle",{},e))}</strong>
            <span>${s(o("footerBrandSub",{},e))}</span>
          </div>
          <p class="footer-credits">${X}</p>
        </div>
        <div class="footer-col footer-links">
          <div class="footer-ref-links">
            <a href="${s(I)}" target="_blank" rel="noopener noreferrer">${s(G)}</a>
            <a href="${s(k)}" target="_blank" rel="noopener noreferrer">${s(se)}</a>
          </div>
          <p class="footer-disclaimer">${s(o("footerDisclaimer",{},e))}</p>
        </div>
      </div>`}}function Eo(){let e=A(),t=hs(window.LEADERBOARD_CONFIG?.issueMeta,e);if(i.mode==="mane"){let a=ze("new"),n=ze("rerun"),r=new Set(i.maneScores.map(m=>de(m.display_name)).filter(Boolean)).size,c=ko(),l=c?Fe(c.map.name,c.map.section):null,p=c?Pa(c.score,e):null,u=c?`${le(c.map.name,e)} · ${De(c.rec.division,e)}`:o("sitePeakFallback",{},e);F("#masthead").innerHTML=`
      <span class="masthead-stencil" aria-hidden="true">MANE’S BULLETIN</span>
      <div class="masthead-identity">
        <div class="masthead-title-row">
          <span class="title-seal-orb" aria-hidden="true"></span>
          <h1>${s(o("maneTitle",{},e))}</h1>
          <span class="masthead-en">${s(o("maneEnTag",{},e))}</span>
        </div>
        <span class="masthead-edition-ribbon">
          <span class="edition-hourglass" aria-hidden="true">⧗</span>
          <span>${s(t.fullLabel)}</span>
          <span class="edition-sep" aria-hidden="true"></span>
          <span class="edition-badge-text">${s(ji(e))}</span>
        </span>
        <p class="masthead-motto">${s(o("maneMotto",{},e))}</p>
      </div>
      <div class="masthead-metrics" aria-label="${s(o("mastheadMetricsAria",{},e))}">
        <div class="mstat-cell">
          <strong>${i.maneScores.length||"—"}</strong>
          <small>${s(o("metricRecords",{},e))}</small>
        </div>
        <div class="mstat-cell">
          <strong>${r||"—"}</strong>
          <small>${s(o("metricInvestigators",{},e))}</small>
        </div>
        <div class="mstat-cell">
          <strong>${a.length} / ${n.length}</strong>
          <small>${s(o("metricBosses",{},e))}</small>
        </div>
        ${c?`<button type="button" class="mstat-cell mstat-jump is-peak-card" data-jump-mane-record="${s(c.rec.id)}" data-jump-section="${s(c.map.section)}" data-jump-map="${s(c.map.id)}" data-jump-div="${s(c.rec.division)}" title="${s(o("jumpPeakTitle",{source:u},e))}">
               ${l?.thumb?`<span class="peak-card-art" style="background-image:url('${s(l.thumb)}')" aria-hidden="true"></span>`:""}
               <div class="peak-card-top">
                 ${p?.img?`<img class="peak-mini-grade" src="${s(p.img)}" alt="" aria-hidden="true" />`:""}
                 <strong>${he(c.score,e)}</strong>
               </div>
               <small><span class="jump-tag">${s(o("jumpTagPeak",{},e))}</span><span class="jump-desc">${s(u)} ↗</span></small>
             </button>`:`<div class="mstat-cell"><strong>—</strong><small>${s(o("metricSitePeak",{},e))}</small></div>`}
      </div>`}else{let a=i.fbVersions.find(p=>p.id===i.fbVersionId)||i.fbVersions[0],n=sr(i.fbVersionId).length,r=Co(),c=r?Ra(r.stage):null,l=r?`${_t(r.stage.name,e)} · ${De(r.rec.group_code,e)}`:o("fbRoundWindowFallback",{},e);F("#masthead").innerHTML=`
      <span class="masthead-stencil" aria-hidden="true">FLASHBACK</span>
      <div class="astrolabe-ornament" aria-hidden="true"></div>
      <div class="masthead-identity">
        <div class="masthead-title-row">
          <span class="title-seal-orb" aria-hidden="true"></span>
          <h1>${s(o("fbTitle",{},e))}</h1>
          <span class="masthead-en">${s(o("fbEnTag",{},e))}</span>
        </div>
        <span class="masthead-edition-ribbon">
          <span class="edition-hourglass" aria-hidden="true">⧗</span>
          <span>${s(a?Ee(a,e):o("fbCycleFallback",{},e))}</span>
          <span class="edition-sep" aria-hidden="true"></span>
          <span class="edition-badge-text">${s(o("fbRoundLimitTag",{},e))}</span>
        </span>
        <p class="masthead-motto">${s(o("fbMotto",{},e))}</p>
      </div>
      <div class="masthead-metrics" aria-label="${s(o("fbMetricsAria",{},e))}">
        <div class="mstat-cell">
          <strong>${is().length||"—"}</strong>
          <small>${s(o("metricRecords",{},e))}</small>
        </div>
        <div class="mstat-cell">
          <strong>${n||"—"}</strong>
          <small>${s(o("metricHonoredPlayers",{},e))}</small>
        </div>
        <div class="mstat-cell">
          <strong>${i.fbVersions.length||"—"}</strong>
          <small>${s(o("metricCycles",{},e))}</small>
        </div>
        ${r?`<button type="button" class="mstat-cell mstat-jump is-peak-card" data-jump-fb-record="${s(r.rec.id)}" data-jump-ver="${s(r.stage.version_id)}" data-jump-stage="${s(r.stage.id)}" data-jump-grp="${s(r.rec.group_code)}" title="${s(o("jumpFastestTitle",{source:l},e))}">
               ${c?.thumb?`<span class="peak-card-art" style="background-image:url('${s(c.thumb)}')" aria-hidden="true"></span>`:""}
               <div class="peak-card-top">
                 <strong>${s(Ce(r.rec.rounds,e))}</strong>
               </div>
               <small><span class="jump-tag">${s(o("jumpTagFastest",{},e))}</span><span class="jump-desc">${s(l)} ↗</span></small>
             </button>`:`<div class="mstat-cell"><strong>06</strong><small>${s(o("fbRoundCap",{},e))}</small></div>`}
      </div>`}}function Ue(e,t=A()){return s(e).replace(/\[([^\]]+)\]/g,(a,n)=>{let r=Ls(n,t);return r?`<button type="button" class="mech-keyword-btn ${s(r.badgeClass)}" data-glossary-term="${s(r.key)}">[${n}]</button>`:`<span class="mech-kw">[${n}]</span>`}).replace(/【([^】]+)】/g,'<strong class="mech-em">【$1】</strong>')}function ot(){i.glossaryOpen=null;let e=F("#glossaryPopoverRoot");e&&(e.innerHTML="")}function Ao(e,t){let a=A(),n=Ls(e,a),r=F("#glossaryPopoverRoot");if(!n||!r)return;let c=aa[n.category]||aa.special,l=n.categoryLabel||(R(a)?c.labelEn:c.labelZh),p="";if(R(a)){let S=(n.aliases||[]).filter(C=>C&&!/[\u4e00-\u9fff]/.test(C));S.length&&(p=S.slice(0,3).join(" · "))}else n.en&&n.en!==n.zh&&(p=n.en);i.glossaryOpen={key:n.key},r.innerHTML=`
    <div class="glossary-popover" id="glossaryPopover" role="dialog" aria-label="${s(o("glossaryTitle",{},a))}" style="visibility:hidden;left:12px;top:12px">
      <div class="glossary-pop-head">
        <div>
          <strong>${s(n.name)}</strong>
          <div><span class="glossary-pop-cat">${s(l)}</span></div>
          ${p?`<div class="glossary-pop-sub">${s(p)}</div>`:""}
        </div>
        <button type="button" class="glossary-pop-close" data-action="close-glossary" aria-label="${s(o("glossaryClose",{},a))}">×</button>
      </div>
      <div class="glossary-pop-body">
        <p>${Ue(n.desc,a)}</p>
      </div>
    </div>`;let u=F("#glossaryPopover");if(!u)return;let m=t?.getBoundingClientRect?t.getBoundingClientRect():null,b=window.innerWidth||1024,d=window.innerHeight||768,f=u.getBoundingClientRect(),h=f.width||320,y=f.height||160,$=m?m.left+m.width/2-h/2:(b-h)/2,v=m?m.bottom+8:(d-y)/2;$=Math.max(10,Math.min($,b-h-10)),m&&v+y>d-12&&m.top-y-8>=10?v=m.top-y-8:v=Math.max(10,Math.min(v,d-y-10)),u.style.left=`${Math.round($)}px`,u.style.top=`${Math.round(v)}px`,u.style.visibility="visible"}function qi(e,t=A()){let a=Array.isArray(e?.counterTips)?e.counterTips.filter(Boolean):[];return a.length?`
    <div class="mech-tips-card">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
        <strong>✦ ${s(o("counterTipsHeading",{},t))}</strong>
        <small style="font-size:10.5px;color:var(--brass)">${s(o("glossaryHint",{},t))}</small>
      </div>
      <ul>
        ${a.map(n=>`<li>${Ue(n,t)}</li>`).join("")}
      </ul>
    </div>`:""}function Mo(e,t=A()){return!e||!i.maneMechOpen?"":`
    <div class="boss-mech-drawer" role="region" aria-label="${s(o("mechAriaMane",{},t))}">
      <div class="mech-drawer-top">
        <div class="mech-top-meta">
          <span class="mech-badge">${s(e.modeTag)}</span>
          <span class="mech-field-tag">${s(e.battlefield)}</span>
          <span class="mech-favored">${s(e.favoredText)}</span>
        </div>
        <button type="button" class="mech-close-btn" data-action="toggle-mane-mech">${s(o("btnCollapseMech",{},t))}</button>
      </div>

      <div class="mech-env-block">
        <div class="mech-section-label">${s(o("mechEnvLabel",{},t))}</div>
        <ul class="mech-env-list">
          ${(e.envRules||[]).map(a=>`<li>${Ue(a,t)}</li>`).join("")}
        </ul>
      </div>

      <div class="mech-passives-block">
        <div class="mech-section-label">${s(o("mechPassivesLabel",{},t))}</div>
        <div class="mech-passives-grid">
          ${(e.passives||[]).map(a=>`
            <div class="mech-passive-card">
              <strong>${s(a.name)}</strong>
              <p>${Ue(a.desc,t)}</p>
            </div>`).join("")}
        </div>
      </div>

      ${qi(e,t)}

      ${e.thresholds?.length?`
        <div class="mech-thresholds-block">
          <div class="mech-section-label">${s(o("mechThresholdsLabel",{},t))}</div>
          <div class="mech-threshold-grid">
            ${e.thresholds.map(a=>`
              <div class="mech-threshold-item">
                <span class="mech-score-pill">${s(a.score)}</span>
                <p>${Ue(a.desc,t)}</p>
              </div>`).join("")}
          </div>
        </div>`:""}
    </div>`}function xo(e,t=A()){return!e||!i.fbMechOpen?"":`
    <div class="boss-mech-drawer" role="region" aria-label="${s(o("mechAriaFb",{},t))}">
      <div class="mech-drawer-top">
        <div class="mech-top-meta">
          <span class="mech-badge">${s(e.modeTag)}</span>
          <span class="mech-favored">${s(o("mechEnemiesLabel",{},t))}: ${s(e.enemies)}</span>
        </div>
        <button type="button" class="mech-close-btn" data-action="toggle-fb-mech">${s(o("btnCollapseStageMech",{},t))}</button>
      </div>

      <div class="mech-env-block">
        <div class="mech-section-label">${s(o("mechFbEnvLabel",{},t))}</div>
        <ul class="mech-env-list">
          ${(e.envRules||[]).map(a=>`<li>${Ue(a,t)}</li>`).join("")}
        </ul>
      </div>

      <div class="mech-passives-block">
        <div class="mech-section-label">${s(o("mechFbPassivesLabel",{},t))}</div>
        <div class="mech-passives-grid">
          ${(e.passives||[]).map(a=>`
            <div class="mech-passive-card">
              <strong>${s(a.name)}</strong>
              <p>${Ue(a.desc,t)}</p>
            </div>`).join("")}
        </div>
      </div>

      ${qi(e,t)}
    </div>`}function Yi(e,t,a,n=A()){let r=e==="mane",c=u=>r?u.carry:u.carry_name,l=t.length,p="";if(!i.intelCollapsed)if(!l)p=`<div style="font-size:12px;color:var(--ink-muted);padding:4px 2px">${s(o("intelNoData",{},n))}</div>`;else{let u=os(t,"carry",c,n).slice(0,4),m=R(n)?"en":"zh-CN",b=new Map;for(let $ of t){let v=new Set(fe(c($)).map(Y)),S=new Set;for(let C of Et($.team,c($))){let E=ae(C);if(!E)continue;let x=`char:${E.id}`;if(v.has(x)||S.has(x))continue;S.add(x);let g=b.get(x);g?g.count+=1:b.set(x,{label:U(E.name,n),count:1,portrait:E.portrait||""})}}let d=[...b.entries()].sort(($,v)=>v[1].count-$[1].count||$[1].label.localeCompare(v[1].label,m)).slice(0,4),f=new Map;for(let $ of t){let{psychubes:v}=Ve($);for(let S of v){if(!S)continue;let C=Ie(S);if(!C)continue;let E=f.get(C.id);E?E.count+=1:f.set(C.id,{psy:C,count:1})}}let h=[...f.values()].sort(($,v)=>v.count-$.count||Ae($.psy,n).localeCompare(Ae(v.psy,n),m)).slice(0,6),y="";if(r){let $=t.map(_=>Number(_.score||0)).filter(_=>Number.isFinite(_)).sort((_,T)=>_-T),v=Math.floor($.length/2),S=$.length?$.length%2===1?$[v]:Math.round(($[v-1]+$[v])/2):0,C=[{label:R(n)?"<10M":"<1千万",min:0,max:1e7,count:0},{label:R(n)?"10M+":"1千万+",min:1e7,max:3e7,count:0},{label:R(n)?"30M+":"3千万+",min:3e7,max:5e7,count:0},{label:R(n)?"50M+":"5千万+",min:5e7,max:1e8,count:0},{label:R(n)?"100M+":"1亿+",min:1e8,max:1/0,count:0}];for(let _ of $){let T=C.find(L=>_>=L.min&&_<L.max);T&&(T.count+=1)}let E=Math.max(1,...C.map(_=>_.count)),x=a.filter(_=>_.division==="zero").sort(Ze)[0],g=a.filter(_=>_.division==="max").sort(Ze)[0];y=`
          <div class="intel-card">
            <div class="intel-card-head">
              <span>${s(o("intelScoreDist",{},n))}</span>
              <small>${s(o("intelMedianScore",{},n))}: ${s(ct(S,n))}</small>
            </div>
            <div class="intel-dist-chart">
              ${C.map(_=>{let T=_.count?Math.max(6,Math.round(_.count/E*44)):4;return`
                  <div class="intel-dist-col" title="${s(_.label)}: ${s(re(_.count,n))}">
                    <span>${_.count}</span>
                    <span class="intel-dist-bar" style="height:${T}px;opacity:${_.count?1:.28}"></span>
                    <span>${s(_.label)}</span>
                  </div>`}).join("")}
            </div>
            <div class="intel-peak-diff" title="${s(o("intelPeakCompare",{},n))}">
              <span>${s(o("intelPeakP0",{},n))}: <strong>${x?s(ct(x.score,n)):"—"}</strong></span>
              <span>${s(o("intelPeakP5",{},n))}: <strong>${g?s(ct(g.score,n)):"—"}</strong></span>
            </div>
          </div>`}else{let $=t.map(g=>Number(g.rounds)).filter(g=>Number.isFinite(g)),v=$.length?($.reduce((g,_)=>g+_,0)/$.length).toFixed(1):"—",S=[0,1,2,3,4,5,6].map(g=>({r:g,label:`${g}R`,count:$.filter(_=>_===g).length})),C=Math.max(1,...S.map(g=>g.count)),E=a.filter(g=>g.group_code==="zero").sort($t)[0],x=a.filter(g=>g.group_code==="max").sort($t)[0];y=`
          <div class="intel-card">
            <div class="intel-card-head">
              <span>${s(o("intelRoundDist",{},n))}</span>
              <small>${s(o("intelAvgRounds",{},n))}: ${s(v==="—"?"—":`${v}R`)}</small>
            </div>
            <div class="intel-dist-chart">
              ${S.map(g=>{let _=g.count?Math.max(6,Math.round(g.count/C*44)):4;return`
                  <div class="intel-dist-col" title="${s(Ce(g.r,n))}: ${s(re(g.count,n))}">
                    <span>${g.count}</span>
                    <span class="intel-dist-bar" style="height:${_}px;opacity:${g.count?1:.28}"></span>
                    <span>${s(g.label)}</span>
                  </div>`}).join("")}
            </div>
            <div class="intel-peak-diff" title="${s(o("intelPeakCompare",{},n))}">
              <span>${s(o("intelPeakP0",{},n))}: <strong>${E?s(Ce(E.rounds,n)):"—"}</strong></span>
              <span>${s(o("intelPeakP5",{},n))}: <strong>${x?s(Ce(x.rounds,n)):"—"}</strong></span>
            </div>
          </div>`}p=`
        <div class="intel-grid" style="grid-template-columns:repeat(auto-fit,minmax(215px,1fr))">
          <div class="intel-card">
            <div class="intel-card-head">
              <span>${s(o("intelTopCarries",{},n))}</span>
              <small>${s(o("intelUsageRate",{},n))}</small>
            </div>
            <div class="intel-bar-list">
              ${u.map(([$,v])=>{let S=Math.round(v.count/l*100),C=S>0?Math.max(4,Math.min(100,S)):0;return`
                  <button type="button" class="intel-bar-row" data-meta-carry="${s($)}" data-meta-mode="${s(e)}" title="${s(v.label)} · ${s(re(v.count,n))} (${S}%)">
                    <span class="intel-bar-avatar">
                      ${v.portrait?`<img src="${s(v.portrait)}" alt="${s(v.label)}" loading="lazy" decoding="async" />`:`<span class="char-slot-mono">${s(Qe(v.label))}</span>`}
                    </span>
                    <span class="intel-bar-main">
                      <span class="intel-bar-top">
                        <span>${s(v.label)}</span>
                        <strong>${S}%</strong>
                      </span>
                      <span class="intel-bar-track"><span class="intel-bar-fill" style="width:${C}%"></span></span>
                    </span>
                  </button>`}).join("")}
            </div>
          </div>

          <div class="intel-card">
            <div class="intel-card-head">
              <span>${s(o("intelTopSupports",{},n))}</span>
              <small>${s(o("intelUsageRate",{},n))}</small>
            </div>
            <div class="intel-bar-list">
              ${d.length?d.map(([$,v])=>{let S=Math.round(v.count/l*100),C=S>0?Math.max(4,Math.min(100,S)):0;return`
                      <button type="button" class="intel-bar-row" data-meta-member="${s($)}" data-meta-mode="${s(e)}" title="${s(v.label)} · ${s(re(v.count,n))} (${S}%)">
                        <span class="intel-bar-avatar">
                          ${v.portrait?`<img src="${s(v.portrait)}" alt="${s(v.label)}" loading="lazy" decoding="async" />`:`<span class="char-slot-mono">${s(Qe(v.label))}</span>`}
                        </span>
                        <span class="intel-bar-main">
                          <span class="intel-bar-top">
                            <span>${s(v.label)}</span>
                            <strong>${S}%</strong>
                          </span>
                          <span class="intel-bar-track"><span class="intel-bar-fill" style="width:${C}%"></span></span>
                        </span>
                      </button>`}).join(""):`<div style="font-size:11.5px;color:var(--ink-muted)">${s(o("intelNoData",{},n))}</div>`}
            </div>
          </div>

          <div class="intel-card">
            <div class="intel-card-head">
              <span>${s(o("intelTopPsychubes",{},n))}</span>
              <small>${s(re(h.reduce(($,v)=>$+v.count,0),n))}</small>
            </div>
            ${h.length?`<div class="intel-psy-chips">
                  ${h.map(({psy:$,count:v})=>{let S=Ae($,n);return`
                      <button type="button" class="intel-psy-chip" data-open-psy="${s($.id)}" title="${s(S)} ×${v}">
                        <img src="${s(mt($.id))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
                        <span>${s(S)}</span>
                        <strong style="color:var(--gold);font-size:10px">×${v}</strong>
                      </button>`}).join("")}
                </div>`:`<div style="font-size:11.5px;color:var(--ink-muted)">${s(o("intelNoData",{},n))}</div>`}
          </div>

          ${y}
        </div>`}return`
    <section class="board-intel-bar ${i.intelCollapsed?"is-collapsed":""}" aria-label="${s(o("intelTitle",{},n))}">
      <div class="intel-header">
        <div class="intel-title-group">
          <strong>◈ ${s(o("intelTitle",{},n))}</strong>
          <span>${s(o("intelSubtitle",{},n))}</span>
        </div>
        <button type="button" class="intel-collapse-btn" data-action="toggle-intel-bar" aria-expanded="${!i.intelCollapsed}">
          ${s(i.intelCollapsed?o("intelExpand",{},n):o("intelCollapse",{},n))}
        </button>
      </div>
      ${p}
    </section>`}function Zi({mode:e,record:t,rank:a,resonanceCodes:n,boardPeak:r,mapName:c="",stageFastest:l,lang:p=A()}){let u=e==="mane",m=u?t.carry:t.carry_name,{archetypes:b}=jn(t.team,m,p),d=b.map($=>`<span class="row-archetype-chip">${s($.label)}</span>`).join(""),f=n.filter(Boolean).length,h=f>0?`<span class="row-res-badge">${s(o("rowResCodesCount",{n:f},p))}</span>`:"",y="";if(u){let v=(c?As(c,t.score,p):null)?.thresholds||[];if(v.length){let S=v.map((C,E)=>{let x=C.roman||At(E+1),g=v[E+1],_=`<span class="row-appraisal-node ${C.reached?"is-cleared":""}" title="${s(x)} · ${s(C.scoreLabel)}">${s(x)}</span>`,T=g?`<span class="row-appraisal-link ${C.reached&&g.reached?"is-cleared":""}" aria-hidden="true"></span>`:"";return _+T}).join("");y=`
        <div class="row-peak-meter has-appraisal-rail">
          <div class="row-appraisal-rail" aria-label="${s(o("appraisalActiveLabel",{},p))}">${S}</div>
        </div>`}}return`
    <div class="row-intel-col">
      ${d||h?`<div class="row-archetype-strip">${d}${h}</div>`:""}
      ${y}
    </div>`}function gn(e,t,a){if(i.dataSource!=="live")return;let n=["maneCore","fbCore"];e==="player"&&n.push("maneDaily");let r=n.filter(c=>!Se[c]);r.length&&Promise.allSettled(r.map(c=>rt(c,{silentRender:!0}))).then(()=>{i.activeDossierModal?.type===e&&i.activeDossierModal?.key===t&&F("#modalOverlay")&&a()})}function Ji(e){let t=A(),a=zn(e,t);if(!a)return;ot(),i.activeDossierModal={type:"arcanist",key:String(e)};let n=a.id?`char:${a.id}`:Y(a.cn||e),r=$e[a.aff]||$e.unknown,c=Re(a.aff,t),l=a.dmg==="mental"?o("dossierDmgMental",{},t):o("dossierDmgReality",{},t),p=a.roleLabels&&a.roleLabels.length?a.roleLabels:(a.roles||[]).map(g=>{let _=Ba[g];return _?R(t)?_.en:_.zh:g}),u=0,m=0,b=0,d=0n,f=null,h=new Map,y=new Map,$=(g,_,T,L,z)=>{let H=Et(g,_),B=fe(_);if(!(H.some(I=>Y(I)===n)||B.some(I=>Y(I)===n)))return;if(L){u+=1;let I=BigInt(z||0);I>d&&(d=I)}else{m+=1;let I=Number(z);Number.isFinite(I)&&(f===null||I<f)&&(f=I)}B.some(I=>Y(I)===n)&&(b+=1);let P=new Set;for(let I of H){let k=ae(I);if(!k)continue;let G=`char:${k.id}`;if(G===n||P.has(G))continue;P.add(G);let se=h.get(G);se?se.count+=1:h.set(G,{char:k,count:1})}let oe=We(g,_);for(let I=0;I<oe.length;I++){let k=oe[I];if((k?.char?`char:${k.char.id}`:Y(k?.raw||""))===n&&T[I]){let se=Ie(T[I]);if(se){let X=y.get(se.id);X?X.count+=1:y.set(se.id,{psy:se,count:1})}}}};for(let g of i.maneScores){let{psychubes:_}=Ve(g);$(g.team,g.carry,_,!0,g.score)}for(let g of is()){let{psychubes:_}=Ve(g);$(g.team,g.carry_name,_,!1,g.rounds)}let v=u+m,S=v>0?`${Math.round(b/v*100)}%`:"—",C=[...h.values()].sort((g,_)=>_.count-g.count).slice(0,6),E=[...y.values()].sort((g,_)=>_.count-g.count).slice(0,6),x=!R(t)&&a.en&&a.en!==a.displayName?a.en:"";we(`
    <div class="dossier-modal-head">
      <div class="dossier-portrait-frame">
        ${a.portrait?`<img src="${s(a.portrait)}" alt="${s(a.displayName)}" />`:`<div style="width:100%;height:100%;display:grid;place-items:center;font-family:var(--font-serif);font-size:24px;color:var(--brass)">${s(Qe(a.displayName))}</div>`}
      </div>
      <div style="min-width:0;flex:1">
        <div class="modal-eyebrow">${s(o("dossierCharEyebrow",{},t))}</div>
        <h2 style="margin-bottom:2px">${s(a.displayName)}</h2>
        ${x?`<div style="font-size:12.5px;color:var(--brass);margin-bottom:4px">${s(x)}</div>`:""}
        <div class="dossier-badges-row">
          <span class="dossier-pill">
            ${r.icon?`<img src="${s(r.icon)}" alt="" aria-hidden="true" />`:""}
            ${s(c)}
          </span>
          <span class="dossier-pill">${a.star}★</span>
          <span class="dossier-pill">${s(l)}</span>
          ${a.euphoria?`<span class="dossier-pill" style="border-color:var(--gold);color:#fbe3a6">✦ ${s(o("dossierEuphoria",{},t))}</span>`:""}
          ${a.version?`<span class="dossier-pill">${s(o("dossierVersion",{ver:`v${a.version}`},t))}</span>`:""}
          ${p.map(g=>`<span class="dossier-pill">${s(g)}</span>`).join("")}
        </div>
      </div>
    </div>

    <div class="dossier-section-title"><span>${s(o("dossierArchiveStats",{},t))}</span></div>
    <div class="dossier-stat-grid">
      <div class="dossier-stat-box">
        <strong>${u}</strong>
        <small>${s(o("dossierManeAppearances",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${m}</strong>
        <small>${s(o("dossierFbAppearances",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${s(S)}</strong>
        <small>${s(o("dossierMainDpsRate",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${d>0n?s(ct(d,t)):f!==null?s(Ce(f,t)):"—"}</strong>
        <small>${s(d>0n?o("dossierPeakScore",{},t):o("dossierFastestClear",{},t))}</small>
      </div>
    </div>

    <div class="dossier-section-title"><span>${s(o("dossierTopTeammates",{},t))}</span></div>
    ${C.length?`<div class="dossier-chip-list">
          ${C.map(({char:g,count:_})=>{let T=U(g.name,t);return`
              <button type="button" class="dossier-chip" data-open-char="${s(g.name)}">
                ${g.portrait?`<img src="${s(g.portrait)}" alt="" aria-hidden="true" />`:""}
                <span>${s(T)}</span>
                <small style="color:var(--gold)">×${_}</small>
              </button>`}).join("")}
        </div>`:`<p class="field-hint">${s(o("dossierNoData",{},t))}</p>`}

    <div class="dossier-section-title"><span>${s(o("dossierTopPsychubes",{},t))}</span></div>
    ${E.length?`<div class="dossier-chip-list">
          ${E.map(({psy:g,count:_})=>{let T=Ae(g,t);return`
              <button type="button" class="dossier-chip" data-open-psy="${s(g.id)}">
                <img src="${s(mt(g.id))}" alt="" aria-hidden="true" style="width:20px;height:20px;object-fit:contain" />
                <span>${s(T)}</span>
                <small style="color:var(--gold)">×${_}</small>
              </button>`}).join("")}
        </div>`:`<p class="field-hint">${s(o("dossierNoData",{},t))}</p>`}

    <div class="dossier-actions-row">
      <button type="button" class="copper-btn" data-filter-dossier-char="${s(n)}">${s(o("dossierFilterBoard",{},t))}</button>
      ${a.wikiUrl?`<a class="outline-btn" href="${s(a.wikiUrl)}" target="_blank" rel="noopener noreferrer">${s(o("dossierOpenWiki",{},t))}</a>`:""}
      <button type="button" class="ghost-btn" data-action="close-modal">${s(o("btnClose",{},t))}</button>
    </div>`,!0),gn("arcanist",String(e),()=>Ji(e))}var yi=["①","②","③","④","⑤","⑥","⑦","⑧"];function To(e){let t=String(e||""),a=/(\d+(?:\.\d+)?)(%?)\s*[–—\-~至]\s*(\d+(?:\.\d+)?)(%?)/g,n=new Map,r=[],c=0;return{templateText:t.replace(a,(p,u,m,b,d)=>{let f=Number(u),h=Number(b);if(!Number.isFinite(f)||!Number.isFinite(h)||h<=f||m==="%"&&!d||!m&&d==="%"&&f>=100)return p;let y=m==="%"||d==="%",$=y?"%":"",v=`${f}|${h}|${$}`,S=n.get(v);if(!S){let C=[0,1,2,3,4].map(E=>{if(y){let g=f+(h-f)*E/4;return`${Number(g.toFixed(2))}%`}let x=E===0?f:E===4?h:Math.floor(f+(h-f)*E/4);return String(x)});S={idx:r.length+1,a:f,b:h,unit:$,levels:C},n.set(v,S),r.push(S)}return c+=1,`@@PSYAMP_${S.idx}_${c}@@`}),uniqueGroups:r}}function Xi(e,t=5,a=A()){if(!e)return"";let{templateText:n,uniqueGroups:r}=To(e);if(!r.length)return`<div class="psy-passive-box">${Ue(e,a)}</div>`;let c=Math.min(5,Math.max(1,Number(t)||5)),l=c-1,p=r.length>1,u=R(a)?"Amplification":"增幅等级",m=Ue(n,a).replace(/@@PSYAMP_(\d+)_(\d+)@@/g,(b,d)=>{let f=r[Number(d)-1];if(!f)return"";let h=yi[f.idx-1]||`(${f.idx})`;return`<span class="psy-amp-val">${s(f.levels[l])}${p?`<sup>${h}</sup>`:""}</span>`});return`
    <div class="psy-amp-bar">
      <span style="font-size:11.5px;color:var(--brass);font-family:var(--font-serif);font-weight:600">${s(u)}</span>
      <div class="psy-amp-pills" role="group" aria-label="${s(u)}">
        ${[1,2,3,4,5].map(b=>`
          <button type="button" class="psy-amp-btn ${b===c?"active":""}" data-psy-amp-level="${b}" aria-pressed="${b===c}">Lv.${b}</button>`).join("")}
      </div>
    </div>
    <div class="psy-passive-box">${m}</div>
    <div class="psy-amp-grid" aria-label="${s(u)}">
      <div class="psy-amp-row is-head ${p?"has-label":""}">
        ${p?'<span class="psy-amp-idx">#</span>':""}
        ${[1,2,3,4,5].map(b=>`
          <button type="button" class="psy-amp-cell ${b===c?"is-active":""}" data-psy-amp-level="${b}">Lv.${b}</button>`).join("")}
      </div>
      ${r.map(b=>`
        <div class="psy-amp-row ${p?"has-label":""}">
          ${p?`<span class="psy-amp-idx">${yi[b.idx-1]||b.idx}</span>`:""}
          ${b.levels.map((d,f)=>`
            <button type="button" class="psy-amp-cell ${f+1===c?"is-active":""}" data-psy-amp-level="${f+1}">${s(d)}</button>`).join("")}
        </div>`).join("")}
    </div>`}function Qi(e){let t=A(),a=Ts(e,t);if(!a)return;ot();let n=i.activeDossierModal?.type==="psychube"&&i.activePsyDossierId===a.id;i.activePsyDossierId=a.id,n||(i.psyAmpLevel=5),i.activeDossierModal={type:"psychube",key:String(a.id)};let r=0,c=new Map,l=(f,h)=>{for(let y of f){let{psychubes:$}=Ve(y),v=We(y.team,h(y));for(let S=0;S<$.length;S++){let C=$[S]?Ie($[S]):null;if(!C||C.id!==a.id)continue;r+=1;let E=v[S]?.char||null;if(E){let x=c.get(E.id);x?x.count+=1:c.set(E.id,{char:E,count:1})}}}};l(i.maneScores,f=>f.carry),l(is(),f=>f.carry_name);let p=[...c.values()].sort((f,h)=>h.count-f.count).slice(0,6),u=!R(t)&&a.en&&a.en!==a.displayName?a.en:"",m=a.stats60,b=m?R(t)?m.subStatEn:m.subStatZh:a.displayStat,d=R(t)?a.tagsEn||(a.tags||[]).map(f=>xs(f,"en")):a.tags||[];we(`
    <div class="dossier-modal-head">
      <div class="dossier-psy-frame">
        <img src="${s(ta(a.star))}" alt="" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transform:scale(1.16)" />
        <img src="${s(mt(a.id))}" alt="${s(a.displayName)}" style="position:relative;z-index:1;width:100%;height:100%;object-fit:contain;transform:scale(1.16)" />
      </div>
      <div style="min-width:0;flex:1">
        <div class="modal-eyebrow">${s(o("dossierPsyEyebrow",{},t))}</div>
        <h2 style="margin-bottom:2px">${s(a.displayName)}</h2>
        ${u?`<div style="font-size:12.5px;color:var(--brass);margin-bottom:4px">${s(u)}</div>`:""}
        <div class="dossier-badges-row">
          <span class="dossier-pill">${a.star}★</span>
          <span class="dossier-pill">${s(a.displayStat)}</span>
          ${a.version?`<span class="dossier-pill">${s(o("dossierVersion",{ver:`v${a.version}`},t))}</span>`:""}
          ${d.map(f=>`<span class="dossier-pill">${s(f)}</span>`).join("")}
        </div>
      </div>
    </div>

    ${m?`
      <div class="dossier-section-title">
        <span>${s(o("dossierPsyStats60",{},t))}</span>
        ${b?`<span class="dossier-pill">${s(o("dossierPsySubStat",{},t))}: ${s(b)}</span>`:""}
      </div>
      <div class="psy-stat60-grid">
        <div class="psy-stat60-item"><span>${s(o("dossierPsyAtk",{},t))}</span><strong>${m.atk}</strong></div>
        <div class="psy-stat60-item"><span>${s(o("dossierPsyHp",{},t))}</span><strong>${m.hp}</strong></div>
        <div class="psy-stat60-item"><span>${s(o("dossierPsyRDef",{},t))}</span><strong>${m.rDef}</strong></div>
        <div class="psy-stat60-item"><span>${s(o("dossierPsyMDef",{},t))}</span><strong>${m.mDef}</strong></div>
      </div>`:""}

    ${a.passive?`
      <div class="dossier-section-title">
        <span>${s(o("dossierPsyPassive",{},t))}</span>
        <small style="font-family:var(--font-sans);text-transform:none;letter-spacing:0;color:var(--ink-muted)">${s(o("glossaryHint",{},t))}</small>
      </div>
      <div id="psyPassiveHost" data-psy-id="${s(a.id)}">${Xi(a.passive,i.psyAmpLevel,t)}</div>`:""}

    <div class="dossier-section-title">
      <span>${s(o("dossierPsyTopCarriers",{},t))}</span>
      <span>${s(o("dossierPsyUsage",{},t))}: ${r}</span>
    </div>
    ${p.length?`<div class="dossier-chip-list">
          ${p.map(({char:f,count:h})=>{let y=U(f.name,t);return`
              <button type="button" class="dossier-chip" data-open-char="${s(f.name)}">
                ${f.portrait?`<img src="${s(f.portrait)}" alt="" aria-hidden="true" />`:""}
                <span>${s(y)}</span>
                <small style="color:var(--gold)">×${h}</small>
              </button>`}).join("")}
        </div>`:`<p class="field-hint">${s(o("dossierNoData",{},t))}</p>`}

    <div class="dossier-actions-row">
      ${a.wikiUrl?`<a class="outline-btn" href="${s(a.wikiUrl)}" target="_blank" rel="noopener noreferrer">${s(o("dossierOpenWiki",{},t))}</a>`:""}
      <button type="button" class="ghost-btn" data-action="close-modal">${s(o("btnClose",{},t))}</button>
    </div>`,!0),gn("psychube",String(a.id),()=>Qi(e))}function vi(e,t,a=A()){let n=We(e,t);if(!n.length)return"";if(n.length===1&&n[0].type==="legacy")return o("legacyTeamLabel",{},a);let r=R(a)?" / ":" · ";return n.map(c=>{if(c.type==="flex")return Da(c,a).label;if(c.type==="wild")return La(c,a).label;let l=c.raw||"",p=c.char||ae(l);return p?U(p.name,a):U(l,a)}).filter(Boolean).join(r)}function er(e){let t=A(),a=de(e);if(!a)return;ot(),i.activeDossierModal={type:"player",key:a};let n=new Map(i.maneMaps.map(g=>[g.id,g])),r=new Map(i.fbStages.map(g=>[g.id,g])),c=new Map(i.fbVersions.map(g=>[g.id,g])),l=new Map;for(let g of i.maneScores){let _=`${g.map_id}::${g.division}`;l.has(_)||l.set(_,[]),l.get(_).push(g)}let p=[],u=0,m=0,b=0n,d=null,f=e,h=new Map,y=g=>{for(let _ of fe(g)){let T=ae(_);if(!T)continue;let L=h.get(T.id);L?L.count+=1:h.set(T.id,{char:T,count:1})}};for(let g of l.values())g.sort(Ze),g.forEach((_,T)=>{if(de(_.display_name)!==a)return;f=_.display_name||f;let L=T+1;L===1&&(u+=1),L<=3&&(m+=1);let z=BigInt(_.score||0);z>b&&(b=z),y(_.carry);let H=n.get(_.map_id);p.push({mode:"mane",id:_.id,rank:L,title:H?le(H.name,t):o("modeMane",{},t),division:De(_.division,t),metricText:he(_.score,t),carry:_e(_.carry,t),section:H?.section||"new",mapId:_.map_id,rawDiv:_.division,sortVal:Number(_.score||0)})});let $=new Map;for(let g of i.fbRecords){let _=`${g.stage_id}::${g.group_code}`;$.has(_)||$.set(_,[]),$.get(_).push(g)}for(let g of $.values())g.sort($t),g.forEach((_,T)=>{if(Nt(_)||de(_.display_name)!==a)return;f=_.display_name||f;let L=T+1;L===1&&(u+=1),L<=3&&(m+=1);let z=Number(_.rounds);Number.isFinite(z)&&(d===null||z<d)&&(d=z),y(_.carry_name);let H=r.get(_.stage_id),B=H?c.get(H.version_id):null;p.push({mode:"flashback",id:_.id,rank:L,title:`${B?`${B.code} · `:""}${H?_t(H.name,t):o("modeFlashback",{},t)}`,division:De(_.group_code,t),metricText:Ce(_.rounds,t),carry:_e(_.carry_name,t),verId:H?.version_id||_.version_id||"",stageId:_.stage_id,rawDiv:_.group_code,sortVal:0})});p.sort((g,_)=>g.rank-_.rank||_.sortVal-g.sortVal);let v=[...h.values()].sort((g,_)=>_.count-g.count).slice(0,6),S=new Set(i.maneScores.map(g=>g.id)),C=new Set(i.fbRecords.map(g=>g.id)),E=new Map;for(let g of i.maneDailyScores||[]){if(!g?.id||S.has(g.id)||de(g.display_name)!==a)continue;let _=`mane:${g.id}`;if(E.has(_))continue;let T=n.get(g.map_id);E.set(_,{mode:"mane",id:g.id,title:T?le(T.name,t):o("modeMane",{},t),division:De(g.division,t),metricText:he(g.score,t),carry:_e(g.carry,t),teamText:vi(g.team,g.carry,t),dateMs:Date.parse(g.approved_at||g.created_at||"")||0,scoreVal:Number(g.score||0)})}for(let g of i.fbApprovedRecords||[]){if(!g?.id||C.has(g.id)||de(g.display_name)!==a)continue;let _=`flashback:${g.id}`;if(E.has(_))continue;let T=r.get(g.stage_id),L=T?c.get(T.version_id):null;E.set(_,{mode:"flashback",id:g.id,title:`${L?`${L.code} · `:""}${T?_t(T.name,t):o("modeFlashback",{},t)}`,division:De(g.group_code,t),metricText:Ce(g.rounds,t),carry:_e(g.carry_name,t),teamText:vi(g.team,g.carry_name,t),dateMs:Date.parse(g.created_at||"")||0,scoreVal:0})}let x=[...E.values()].sort((g,_)=>_.dateMs-g.dateMs||_.scoreVal-g.scoreVal);we(`
    <div class="dossier-modal-head">
      <div style="min-width:0;flex:1">
        <div class="modal-eyebrow">${s(o("dossierPlayerEyebrow",{},t))}</div>
        <h2 class="is-player-name" style="margin-bottom:4px">${s(f)}</h2>
        <div class="dossier-badges-row">
          ${u>0?`<span class="hof-crown-pill">♛ ${s(o("hofCrownsLabel",{},t))} ×${u}</span>`:""}
          ${m>0?`<span class="dossier-pill">✦ ${s(o("hofPodiumsLabel",{},t))} ×${m}</span>`:""}
          <span class="dossier-pill">${s(re(p.length,t))}</span>
        </div>
      </div>
    </div>

    <div class="dossier-stat-grid">
      <div class="dossier-stat-box">
        <strong>${u}</strong>
        <small>${s(o("dossierPlayerCrowns",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${m}</strong>
        <small>${s(o("dossierPlayerPodiums",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${p.length}</strong>
        <small>${s(o("dossierPlayerRuns",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${b>0n?s(ct(b,t)):d!==null?s(Ce(d,t)):"—"}</strong>
        <small>${s(b>0n?o("dossierPlayerBestMane",{},t):o("dossierPlayerBestFb",{},t))}</small>
      </div>
    </div>

    <div class="dossier-section-title"><span>${s(o("dossierPlayerFavCarries",{},t))}</span></div>
    ${v.length?`<div class="dossier-chip-list">
          ${v.map(({char:g,count:_})=>{let T=U(g.name,t);return`
              <button type="button" class="dossier-chip" data-open-char="${s(g.name)}">
                ${g.portrait?`<img src="${s(g.portrait)}" alt="" aria-hidden="true" />`:""}
                <span>${s(T)}</span>
                <small style="color:var(--gold)">×${_}</small>
              </button>`}).join("")}
        </div>`:`<p class="field-hint">${s(o("dossierNoData",{},t))}</p>`}

    <div class="dossier-section-title">
      <span>${s(o("dossierPlayerHistory",{},t))}</span>
      <span>${s(re(p.length,t))}</span>
    </div>
    ${p.length?`<div class="dossier-run-list">
          ${p.map(g=>{let _=g.mode==="mane"?`data-jump-mane-record="${s(g.id)}" data-jump-section="${s(g.section)}" data-jump-map="${s(g.mapId)}" data-jump-div="${s(g.rawDiv)}"`:`data-jump-fb-record="${s(g.id)}" data-jump-ver="${s(g.verId)}" data-jump-stage="${s(g.stageId)}" data-jump-grp="${s(g.rawDiv)}"`;return`
              <div class="dossier-run-row">
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    <span class="dossier-pill">${s(g.mode==="mane"?o("modeMane",{},t):o("modeFlashback",{},t))}</span>
                    <strong style="color:var(--gold)">#${g.rank}</strong>
                    <strong>${s(g.title)}</strong>
                    <span style="color:var(--ink-muted)">(${s(g.division)})</span>
                  </div>
                  <div style="font-size:11px;color:var(--ink-muted);margin-top:3px">
                    ${s(o("mainDpsLabel",{},t))}: ${s(g.carry)}
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:10px;flex-shrink:0">
                  <strong style="font-family:var(--font-display);color:var(--copper-bright)">${s(g.metricText)}</strong>
                  <button type="button" class="text-link-btn" ${_}>${s(o("dossierJumpToBoard",{},t))}</button>
                </div>
              </div>`}).join("")}
        </div>`:`<p class="field-hint">${s(o("dossierNoData",{},t))}</p>`}

    ${x.length?`<div class="dossier-section-title">
           <span>${s(o("dossierPlayerSuperseded",{},t))}</span>
           <span>${s(re(x.length,t))}</span>
         </div>
         <p class="dossier-superseded-note">${s(o("dossierSupersededNote",{},t))}</p>
         <div class="dossier-run-list">
           ${x.map(g=>`
             <div class="dossier-run-row is-superseded">
               <div style="min-width:0;flex:1">
                 <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                   <span class="dossier-pill">${s(g.mode==="mane"?o("modeMane",{},t):o("modeFlashback",{},t))}</span>
                   <span class="dossier-superseded-pill">${s(o("dossierSupersededTag",{},t))}</span>
                   <strong>${s(g.title)}</strong>
                   <span style="color:var(--ink-muted)">(${s(g.division)})</span>
                 </div>
                 <div style="font-size:11px;color:var(--ink-muted);margin-top:3px">
                   ${s(o("mainDpsLabel",{},t))}: ${s(g.carry)}${g.teamText?` · ${s(g.teamText)}`:""}
                 </div>
               </div>
               <div style="display:flex;align-items:center;gap:10px;flex-shrink:0">
                 <strong style="font-family:var(--font-display);color:var(--ink-muted)">${s(g.metricText)}</strong>
               </div>
             </div>`).join("")}
         </div>`:""}

    <div class="dossier-actions-row">
      <button type="button" class="ghost-btn" data-action="close-modal">${s(o("btnClose",{},t))}</button>
    </div>`,!0),gn("player",a,()=>er(e))}var Ua=0;async function tr({date:e,division:t,mapIds:a}){if(me()&&i.dataSource==="offline")return Ks(i.maneDailyScores,{date:e,division:t,mapIds:a});let[n,r]=Hs(e,A()),c=[`approved_at=gte.${encodeURIComponent(n)}`,`approved_at=lt.${encodeURIComponent(r)}`];return t&&c.push(`division=eq.${encodeURIComponent(t)}`),a.length&&c.push(`map_id=in.(${a.map(l=>encodeURIComponent(l)).join(",")})`),Pt("mane_daily_scores",["approved_at.desc","id.asc"],"id,map_id,division,display_name,carry,team,score,approved_at,related_url",c.join("&"))}function ar(){let{date:e}=i.maneDaily;return e&&/^\d{4}-\d{2}-\d{2}$/.test(e)?e:me()&&i.dataSource==="offline"?Gs(i.maneDailyScores):Dt()}function Do(){let e=A(),{division:t,map:a}=i.maneDaily,n=Dt(),r=ci(n,-1,e),c=ar(),l=wt(e),p=i.maneMaps.map(f=>[f.id,le(f.name,e)]),u=me()&&i.dataSource==="offline"?`<button type="button" class="paper-btn btn-export-offline" data-action="export-offline-excel">${s(o("btnExportExcel",{},e))}</button>`:"",m=new Map;for(let f of i.maneDailyScores||[]){let h=Lt(f?.approved_at),y=h?h.slice(0,10):"";y&&m.set(y,(m.get(y)||0)+1)}let b=[...m.entries()].sort((f,h)=>h[0].localeCompare(f[0])).slice(0,8),d=b.length?`<div class="daily-dates-bar" role="group" aria-label="${s(o("dailyActiveDates",{},e))}">
         <span style="font-family:var(--font-display);font-size:10px;letter-spacing:0.12em;color:var(--brass);text-transform:uppercase;flex-shrink:0">${s(o("dailyActiveDates",{},e))}</span>
         ${b.map(([f,h])=>`
           <button type="button" class="daily-date-chip ${f===c?"active":""}" data-mane-daily-date="${s(f)}">
             <span>${s(f)}</span>
             <small style="opacity:0.78">(${h})</small>
           </button>`).join("")}
       </div>`:"";return`<section class="board-panel">
    <div class="board-header">
      <div class="board-title-stack">
        <h2>${s(o("dailyTitle",{},e))}</h2>
        <p class="board-subtitle">${s(o("dailySubtitle",{},e))}${me()&&i.dataSource==="offline"?` · ${s(o("dailyOfflineHint",{},e))}`:""}</p>
      </div>
      <div class="board-header-right">
        ${u}
        <button type="button" class="outline-btn" data-action="refresh-mane-daily">${s(o("btnRefresh",{},e))}</button>
      </div>
    </div>
    <div class="daily-filter-grid">
      <div class="field"><label for="maneDailyDate">${s(o("dailyDateLabel",{},e))}</label>
        <div class="daily-date-controls">
          <button type="button" class="daily-quick-btn ${c===n?"active":""}" data-mane-daily-date="${n}">${s(o("dailyToday",{},e))}</button>
          <button type="button" class="daily-quick-btn ${c===r?"active":""}" data-mane-daily-date="${r}">${s(o("dailyYesterday",{},e))}</button>
          <input id="maneDailyDate" type="date" data-mane-daily="date" value="${c}" max="${n}" aria-label="${s(o("dailyDateLabel",{},e))}" />
        </div>
      </div>
      <div class="field"><label for="maneDailyDivision">${s(o("fieldDivision",{},e))}</label>
        <select id="maneDailyDivision" data-mane-daily="division">${xe([["",o("dailyAllDivisions",{},e)],...Object.entries(l)],t)}</select>
      </div>
      <div class="field"><label for="maneDailyMap">${s(o("fieldBoss",{},e))}</label>
        <select id="maneDailyMap" data-mane-daily="map">${xe([["",o("dailyAllMaps",{},e)],...p],a)}</select>
      </div>
    </div>
    ${d}
    <div id="maneDailyResults" data-date="${c}" aria-live="polite"><p class="board-foot">${s(i.loading?o("emptyTitleLoading",{},e):o("dailyLoading",{},e))}</p></div>
  </section>`}async function Lo(e){let t=A();if(!i.connected){i.loading||(e.textContent=o("offlineSyncFail",{},t));return}let a=++Ua,n=e.dataset.date,{division:r,map:c}=i.maneDaily;try{let l=await tr({date:n,division:r,mapIds:c?[c]:[]});if(!e.isConnected||a!==Ua)return;if(!l.length){e.innerHTML=`<div class="empty-state"><h3>${s(o("dailyEmpty",{},t))}</h3></div>`;return}let p=new Map,u=new Map,m=new Map;for(let $ of i.maneScores){p.set($.id,$);let v=`${$.map_id}::${$.division}`;m.has(v)||m.set(v,[]),m.get(v).push($)}for(let $ of m.values())$.sort(Ze),$.forEach((v,S)=>u.set(v.id,S+1));let b=new Map,d=l.filter($=>!p.has($.id)).map($=>$.id);if(d.length&&i.dataSource==="live"){try{for(let $=0;$<d.length;$+=200){let S=d.slice($,$+200).map(E=>encodeURIComponent(E)).join(","),C=await vt(`mane_entries?select=id%2Cteam_psychubes%2Cteam_resonance_codes&id=in.(${S})`);for(let E of C||[])b.set(E.id,E)}}catch($){console.warn("Could not load extra daily builds:",$)}if(!e.isConnected||a!==Ua)return}let f=new Map(i.maneMaps.map($=>[$.id,$])),h=R(t)?", ":"、",y=l.map($=>{let v=f.get($.map_id),S=v?.section||"new",C=Fe(v?.name||"",S),E=v?le(v.name,t):o("modeMane",{},t),x=v?_s(v.name,S,t):"",g=p.get($.id),_=u.get($.id)||0,{psychubes:T,resonanceCodes:L}=Ve(g||b.get($.id)||$),z=_e($.carry,t),H=($.team||[]).map(M=>U(M,t)),B=`mane-daily-${$.id}`;Ke.set(B,{mode:"mane",recordId:$.id,dailyDate:n,section:S,mapId:$.map_id,division:$.division,rank:_,title:E,bossEn:x,bossThumb:C.thumb,subtitle:`${ge(S,t)} · ${ne($.division,t)}`,player:$.display_name,carry:z,rawCarry:$.carry,team:$.team,displayTeam:H,psychubes:T,resonanceCodes:L,score:$.score,date:Lt($.approved_at),related_url:$.related_url});let D=w("Time","时间",t),P=o("fieldBoss",{},t),oe=o("fieldDivision",{},t),I=o("colInvestigator",{},t),k=o("colLineup",{},t),G=o("scoreLabel",{},t),se=w("Actions","操作",t),X=new Set(fe($.carry).map(Y)),ye=We($.team,$.carry),W=ye.some(M=>M.type==="char"&&M.char?.portrait)?`<div class="daily-mini-lineup" style="margin-top:4px">${ye.slice(0,4).map(M=>{if(M.type==="char"&&M.char?.portrait){let V=U(M.char.name,t);return`<span class="daily-mini-card${X.has(M.char?`char:${M.char.id}`:Y(M.raw))?" is-carry":""}" data-open-char="${s(M.char.name)}" role="button" tabindex="0" style="cursor:pointer" title="${s(V)}"><img src="${s(M.char.portrait)}" alt="${s(V)}" loading="lazy" decoding="async" /></span>`}return""}).join("")}</div>`:"";return`<tr>
        <td class="cell-daily-time" data-label="${s(D)}">${s(di($.approved_at,t))}</td>
        <td class="cell-daily-map" data-label="${s(P)}">${s(E)}</td>
        <td class="cell-daily-div" data-label="${s(oe)}">${s(De($.division,t))}</td>
        <td class="cell-daily-player" data-label="${s(I)}"><span class="player-name is-clickable is-player-name" data-open-player="${s($.display_name)}" role="button" tabindex="0">${s($.display_name)}</span> ${nn($,t)}</td>
        <td class="cell-daily-lineup" data-label="${s(k)}"><div class="carry-line daily-carry-line"><span class="carry-label">${s(o("mainDpsLabel",{},t))}</span><strong>${s(z)}</strong></div><div class="daily-team-text">${s(H.join(h))} ${$a($.related_url,o("relatedLink",{},t))}</div>${W}</td>
        <td class="num-col cell-daily-score" data-label="${s(G)}"><span class="score-value">${he($.score,t)}</span></td>
        <td class="cell-daily-actions" data-label="${s(se)}"><span class="daily-actions-wrap"><button type="button" class="card-trigger daily-action-btn" data-poster="${s(B)}">${s(o("viewCardBtn",{},t))}</button>${g?`<button type="button" class="text-link-btn" data-jump-mane-record="${s($.id)}" data-jump-section="${s(S)}" data-jump-map="${s($.map_id)}" data-jump-div="${s($.division)}">${s(o("dailyJumpBtn",{},t))}</button>`:""}</span></td>
      </tr>`}).join("");e.innerHTML=`<p class="board-foot">${s(o("dailyCountFoot",{n:l.length,date:n},t))}</p>
      <div class="table-scroll"><table class="archive-table table-mane-daily">
        <thead><tr><th>${s(w("Time","时间",t))}</th><th>${s(o("fieldBoss",{},t))}</th><th>${s(o("fieldDivision",{},t))}</th><th>${s(o("colInvestigator",{},t))}</th><th>${s(o("mainDpsLabel",{},t))} / ${s(o("colLineup",{},t))}</th><th class="num-col">${s(o("scoreLabel",{},t))}</th><th style="text-align:right">${s(w("Actions","操作",t))}</th></tr></thead>
        <tbody>${y}</tbody>
      </table></div>`}catch{e.isConnected&&a===Ua&&(e.textContent=w("Unable to load daily scores right now. Click Refresh to try again.","成绩暂时无法读取，请点击刷新。",t))}}function Ro(){let e=A();if(i.manePage==="daily")return Do();let t=i.manePage==="totals",a=t?i.maneTotalSection:i.maneSection,n=t?zi():ze("new"),r=ze("rerun"),c=ze(i.maneSection);i.maneMaps.length&&!c.some(M=>M.id===i.maneMapId)&&(i.maneMapId=c[0]?.id||"");let l=`
    <div class="section-bar">
      <div class="section-tabs" role="group" aria-label="${s(o("sectionLabel",{},e))}">
        <button type="button" class="section-tab-btn ${a==="new"?"active":""}" data-mane-section="new">
          <span>${s(t?o("currentThree",{},e):ge("new",e))}</span>
          <span class="tab-count">${t?3:n.length}</span>
        </button>
        <button type="button" class="section-tab-btn ${a==="rerun"?"active":""}" data-mane-section="rerun">
          <span>${s(ge("rerun",e))}</span>
          <span class="tab-count">${r.length}</span>
        </button>
      </div>
      <button type="button" class="ghost-btn icon-btn section-refresh-btn" data-action="refresh" title="${s(o("btnRefresh",{},e))}" aria-label="${s(o("btnRefresh",{},e))}"><img class="uttu-micro-icon" src="./assets/uttu/btn_reset.webp" alt="" aria-hidden="true" /><span class="btn-label">${s(o("btnRefresh",{},e))}</span></button>
    </div>`;if(i.manePage==="rules")return Bo();if(i.manePage==="players")return Io();if(t)return l+Po(a==="new"?n:r);let p=c.find(M=>M.id===i.maneMapId),u=Fe(p?.name||"",i.maneSection),m=Un(p?.name||"",e),b=p?le(p.name,e):o("navScores",{},e),d=p?_s(p.name,i.maneSection,e):"",f=p?In(p.name,e):[],h=p?Bn(p.name,i.maneSection,e):"",y=u.hero&&u.hero!==u.thumb,$=new Map,v=new Map;for(let M of i.maneScores)if(M.division===i.maneDivision){$.set(M.map_id,($.get(M.map_id)||0)+1);let V=v.get(M.map_id);(!V||Ze(M,V)<0)&&v.set(M.map_id,M)}let S=i.maneScores.filter(M=>M.map_id===i.maneMapId&&M.division==="zero").length,C=i.maneScores.filter(M=>M.map_id===i.maneMapId&&M.division==="max").length,E=i.maneScores.filter(M=>M.map_id===i.maneMapId&&M.division===i.maneDivision).sort(Ze),x=E[0]||null,g=os(E,i.maneRoleMode,M=>M.carry,e),_=new Map(g.map(([M,V])=>[M,V.label]));i.maneCarry&&!_.has(i.maneCarry)&&(i.maneCarry="");let T=de(i.maneQuery),L=!!(i.maneCarry||i.maneAfflatus||T),z=E.map((M,V)=>({record:M,rank:V+1})).filter(({record:M})=>{let V=i.maneRoleMode==="member"?Et(M.team,M.carry):fe(M.carry);return i.maneCarry&&!V.some(q=>Y(q)===i.maneCarry)||i.maneAfflatus&&!V.some(q=>Ki(q,i.maneAfflatus))?!1:T?de(M.display_name).includes(T)||fe(M.carry).some(q=>Ct(q,T))||(M.team||[]).some(q=>Ct(q,T)):!0}),H=z.map(({record:M,rank:V})=>{let q=`mane-${M.id}`,ee=_e(M.carry,e),be=(M.team||[]).map(ke=>U(ke,e)),{psychubes:ie,resonanceCodes:pe}=Ve(M);Ke.set(q,{mode:"mane",recordId:M.id,section:i.maneSection,mapId:p?.id||i.maneMapId,division:i.maneDivision,rank:V,title:b,bossEn:d,bossThumb:u.thumb,subtitle:`${ge(i.maneSection,e)} · ${ne(i.maneDivision,e)}`,player:M.display_name,carry:ee,rawCarry:M.carry,team:M.team,displayTeam:be,psychubes:ie,resonanceCodes:pe,score:M.score,date:ve(M.created_at,e),related_url:M.related_url});let ue=V<=3?`top-${V} is-podium`:"is-regular",Te=i.highlightRecordId===q?"is-highlighted":"",lt=nn(M,e);return`
      <article class="rank-row ${ue} ${Te}" data-record-row="${s(q)}">
        <div>${Kt(V,e)}</div>
        <div class="player-cell">
          <span class="player-name is-clickable is-player-name" data-open-player="${s(M.display_name)}" role="button" tabindex="0">${s(M.display_name)}</span>
          <div class="player-meta">
            <span title="${s(ve(M.created_at,e))}">${s(Ut(M.created_at,e))}</span>
            ${$a(M.related_url,o("videoGuideLink",{},e))}
            ${lt}
          </div>
        </div>
        <div class="lineup-cell">
          <div class="carry-line">
            <span class="carry-label">${s(o("mainDpsLabel",{},e))}</span>
            <span>${s(ee)}</span>
          </div>
          ${hn(M.team,M.carry,ie,e)}
        </div>
        ${Zi({mode:"mane",record:M,rank:V,pid:q,psychubes:ie,resonanceCodes:pe,boardPeak:x,mapName:p?.name||"",stageFastest:null,lang:e})}
        <div class="result-cell">
          <div class="peak-score-ticket">
            <div class="peak-score-text">
              <span class="peak-label">${s(o("scoreLabel",{},e))}</span>
              <span class="score-value">${he(M.score,e)}</span>
            </div>
            ${Js(M.score,e)}
          </div>
          <div class="row-actions">
            <button type="button" class="card-trigger" data-poster="${s(q)}">${s(o("viewCardBtn",{},e))}</button>
          </div>
        </div>
      </article>`}).join(""),B=L?`${z.length} / ${E.length}`:`${De(i.maneDivision,e)} · ${re(E.length,e)}`,D=i.maneSection==="new"?o("weaknessLabel",{},e):o("favoredLabel",{},e),P=(u.weakness||[]).length?`<span class="glance-weakness"><span class="glance-label">${s(D)}</span>${u.weakness.map(M=>{let V=$e[M];return V?`<span class="glance-aff-chip"><img src="${s(V.icon)}" alt="" aria-hidden="true" />${s(Re(M,e))}</span>`:""}).join("")}</span>`:"",oe=p?As(p.name,x?.score||0,e):null,I=oe?.thresholds?.length?oe.thresholds:[],k=i.maneSelectedAppraisal>=0&&i.maneSelectedAppraisal<I.length?i.maneSelectedAppraisal:-1,G=k>=0?I[k]:null,se=I.length?`<div class="boss-appraisal-strip" title="${s(o("appraisalClickHint",{},e))}">
         <div class="appraisal-rail">
           ${I.map((M,V)=>`
             <button type="button" class="appraisal-step ${M.reached?"is-cleared":""} ${k===V?"is-selected":""}" data-select-appraisal="${V}" aria-pressed="${k===V}" title="${s(M.scoreLabel)} · ${s(o("appraisalClickHint",{},e))}">
               <span class="appraisal-roman">${s(M.roman||At(V+1))}</span>
               <span class="appraisal-val">${s(M.scoreLabel)}</span>
             </button>`).join("")}
         </div>
       </div>
       ${G?`
         <div class="appraisal-callout" role="region" aria-label="${s(o("appraisalActiveLabel",{},e))}">
           <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
             <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
               <strong>${s(o("rowAppraisalStage",{roman:G.roman||At(k+1)},e))} · ${s(G.scoreLabel)}</strong>
               ${G.reached?`<span class="dossier-pill" style="border-color:rgba(130,196,136,0.52);color:#b5ebb9;background:rgba(84,152,92,0.2)">✓ ${s(o("appraisalClearedBadge",{},e))}</span>`:""}
             </div>
             <button type="button" class="text-link-btn" data-action="toggle-mane-mech">${s(i.maneMechOpen?o("btnCollapseMech",{},e):o("btnExpandMech",{},e))}</button>
           </div>
           <p>${Ue(G.desc,e)}</p>
         </div>`:""}`:"",X=i.maneScores.filter(M=>M.map_id===i.maneMapId),ye=!!(L||i.maneRoleMode!=="carry"),W=(i.maneCarry?1:0)+(i.maneAfflatus?1:0)+(T?1:0)+(i.maneRoleMode==="member"?1:0);return`
    ${l}
    <div class="board-grid">
      <aside class="sidebar-panel ${i.mobileFilterOpen?"is-filter-open":""}" aria-label="${s(o("headingLineupFilter",{},e))}">
        <div class="sidebar-dossier-block">
          ${Ht(o("headingSurvey",{},e),o("headingSurveyEn",{},e),De(i.maneDivision,e))}
          <div class="dossier-list" role="listbox" aria-label="${s(o("headingSurvey",{},e))}">
            ${c.map((M,V)=>{let q=$.get(M.id)||0,ee=v.get(M.id),be=ht(M),ie=Fe(M.name,i.maneSection),pe=le(M.name,e),ue=M.edition?`v${M.edition}`:ie.version?`v${ie.version}`:"",Te=(ie.weakness||[]).length?`<span class="dossier-aff-icons">${ie.weakness.map(ke=>{let cs=$e[ke];return cs?.icon?`<img src="${s(cs.icon)}" alt="${s(Re(ke,e))}" loading="lazy" decoding="async" />`:""}).join("")}</span>`:"",lt=M.opens_at?`${i.maneSection==="new"&&ue?`${ue} · `:""}${o("opensAt",{time:fs(M.opens_at,e)},e)}`:ue||ge("rerun",e);return`
                <button type="button" class="dossier-item ${M.id===i.maneMapId?"active":""} ${be?"":"is-upcoming"} ${ie.thumb?"has-boss-bg":""}" data-mane-map="${s(M.id)}" title="${s(pe)} (${s(be?re(q,e):w("Opening Soon","待开放",e))})">
                  ${ie.thumb?`<span class="dossier-boss-art" style="background-image:url('${s(ie.thumb)}');background-position:${s(ie.pos)}" aria-hidden="true"></span>`:""}
                  <span class="survey-num-box" aria-hidden="true">${V+1}</span>
                  <span class="dossier-main">
                    <span class="dossier-name">${s(pe)}</span>
                    <span class="dossier-meta-line">
                      ${Te}
                      <span class="dossier-sub">${s(lt)}</span>
                    </span>
                  </span>
                  <span class="dossier-right-col">
                    ${be&&ee?`<span class="dossier-peak-preview">${s(ct(ee.score,e))}</span>`:""}
                    <span class="dossier-badge">${s(be?re(q,e):w("Soon","待开放",e))}</span>
                  </span>
                </button>`}).join("")||`<p class="sidebar-note">${s(o("emptyTitleLoading",{},e))}</p>`}
          </div>
        </div>

        <div class="sidebar-portrayal-block">
          ${Ht(o("headingPortrayal",{},e),o("headingPortrayalEn",{},e))}
          <div class="portrayal-control-row">
            <div class="segmented-toggle">
              <button type="button" class="seg-btn ${i.maneDivision==="zero"?"active":""}" data-mane-div="zero">
                <span>${s(ne("zero",e))}</span><small>${s(re(S,e))}</small>
              </button>
              <button type="button" class="seg-btn ${i.maneDivision==="max"?"active":""}" data-mane-div="max">
                <span>${s(ne("max",e))}</span><small>${s(re(C,e))}</small>
              </button>
            </div>
            <button type="button" class="mobile-filter-toggle ${i.mobileFilterOpen?"open":""} ${W?"has-active":""}" data-action="toggle-mobile-filter" aria-expanded="${i.mobileFilterOpen}">
              <img class="uttu-micro-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
              <span>${s(o("mobileFilterBtn",{},e))}${W?` (${W})`:""}</span>
              <span class="filter-caret" aria-hidden="true">${i.mobileFilterOpen?"▴":"▾"}</span>
            </button>
          </div>
        </div>

        <div class="lineup-filter-box">
          <div class="ig-heading">
            <span class="ig-heading-left">
              <span class="ig-tri" aria-hidden="true">▶</span>
              <span class="ig-cn">${s(o("headingLineupFilter",{},e))}</span>
              <span class="ig-bar" aria-hidden="true"></span>
              <span class="ig-en">${s(o("headingLineupFilterEn",{},e))}</span>
            </span>
            <button type="button" class="filter-reset-btn" data-action="reset-mane-filter" ${ye?"":"disabled"} title="${s(o("clearFilter",{},e))}">
              <img src="./assets/uttu/btn_reset.webp" alt="" aria-hidden="true" />
              <span>${s(o("resetFilter",{},e))}</span>
            </button>
          </div>

          <div class="role-mode-toggle" role="group" aria-label="${s(o("headingLineupFilter",{},e))}">
            <button type="button" class="role-pill ${i.maneRoleMode==="carry"?"active":""}" data-mane-role="carry">${s(o("roleCarryOnly",{},e))}</button>
            <button type="button" class="role-pill ${i.maneRoleMode==="member"?"active":""}" data-mane-role="member">${s(o("roleAnyMember",{},e))}</button>
          </div>

          <div class="field" style="margin-bottom:8px">
            <select id="maneCarrySelect" class="filter-select" aria-label="${s(i.maneRoleMode==="carry"?o("allCarriesOption",{},e):o("allMembersOption",{},e))}">
              <option value="">${s(i.maneRoleMode==="carry"?`${o("allCarriesOption",{},e)} (${g.length})`:`${o("allMembersOption",{},e)} (${g.length})`)}</option>
              ${xe(g.map(([M,V])=>[M,`${V.label} (${V.count})`]),i.maneCarry)}
            </select>
          </div>

          ${Vi(i.maneAfflatus,"data-mane-aff",e)}

          <div class="search-input-wrap">
            <img class="search-input-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
            <input id="maneSearchInput" class="filter-input has-icon" type="search" placeholder="${s(o("searchPlaceholderMane",{},e))}" value="${s(i.maneQuery)}" aria-label="${s(o("searchPlaceholderMane",{},e))}" />
          </div>
        </div>

        ${Ui(E,M=>M.carry,i.maneCarry,"mane",e)}

        <div class="sidebar-note">
          ${s(i.maneSection==="rerun"?o("sidebarNoteRerun",{},e):o("sidebarNoteMane",{},e))}
        </div>
      </aside>

      <section class="board-panel" aria-label="${s(o("maneTitle",{},e))}">
        <div class="board-header ${u.thumb?"has-boss-art":""}">
          <span class="boss-stamp-edge" aria-hidden="true"></span>
          ${u.thumb?`<div class="boss-header-backdrop" style="background-image:url('${s(u.thumb)}');background-position:${s(u.pos)}" aria-hidden="true"></div>`:""}
          <span class="boss-wanted-wm" aria-hidden="true">WANTED</span>
          ${y?`<img class="boss-header-cutout" src="${s(u.hero)}" alt="" aria-hidden="true" loading="eager" fetchpriority="high" decoding="async" />`:""}
          <div class="boss-header-scrim" aria-hidden="true"></div>
          <div class="board-title-stack">
            <div class="boss-tips-row">
              <span class="boss-tips-label">${s(o("tipsLabel",{},e))}</span>
              ${P}
              ${f.map(M=>`<span class="tip-paper-tag">${s(M)}</span>`).join("")}
            </div>
            <div class="boss-headline-wrap">
              <h2>${s(b)}</h2>
              ${d?`<span class="boss-en-sub">${s(d)}</span>`:""}
            </div>
            <div class="boss-quick-glance">
              <span class="glance-meta">${s([i.maneSection==="new"&&p?.edition?`v${p.edition}`:"",m?.turns?Ce(m.turns,e):"",p?.opens_at?o("opensAt",{time:fs(p.opens_at,e)},e):""].filter(Boolean).join(" · "))}</span>
              ${m?`<button type="button" class="mech-toggle-btn ${i.maneMechOpen?"active":""}" data-action="toggle-mane-mech" aria-expanded="${i.maneMechOpen}">${s(i.maneMechOpen?o("btnCollapseMech",{},e):o("btnExpandMech",{},e))}</button>`:""}
              ${h?`<a class="text-link-btn" href="${s(h)}" target="_blank" rel="noopener noreferrer">${s(o("bossWikiLink",{},e))}</a>`:""}
              ${i.maneCarry?`<span class="glance-active-chip">${s(i.maneRoleMode==="carry"?o("mainDpsLabel",{},e):o("roleAnyMember",{},e))}: ${s(_.get(i.maneCarry)||"")}</span>`:""}
              ${i.maneAfflatus?`<span class="glance-active-chip">${s(Re(i.maneAfflatus,e))}</span>`:""}
              ${L?`<button type="button" class="glance-clear-btn" data-action="reset-mane-filter">✕ ${s(o("clearFilter",{},e))}</button>`:""}
            </div>
            ${se}
          </div>
          <div class="boss-peak-widget">
            <div class="boss-peak-eyebrow">
              <span>${s(o("bossPeakLabel",{},e))}</span>
              <span class="boss-peak-count">${s(B)}</span>
            </div>
            ${x?`<div class="peak-score-ticket">
                   <div class="peak-score-text">
                     <span class="peak-label is-player-name">${s(x.display_name)}</span>
                     <span class="score-value">${he(x.score,e)}</span>
                   </div>
                   ${Js(x.score,e)}
                 </div>`:`<div class="peak-score-ticket"><div class="peak-score-text"><span class="peak-label">${s(o("emptyTitleEmpty",{},e))}</span><span class="score-value">—</span></div></div>`}
            <div class="boss-peak-actions">
              ${i.connected&&ht(p)?`<button type="button" class="paper-btn boss-submit-btn" data-action="open-submit">${s(o("submitThisBoss",{},e))}</button>`:""}
            </div>
          </div>
        </div>

        ${Mo(m,e)}

        ${Yi("mane",E,X,e)}

        ${z.length?`<div class="rank-list">
               <div class="rank-list-head">
                 <span>${s(o("colRank",{},e))}</span><span>${s(o("colInvestigator",{},e))}</span><span>${s(o("colLineup",{},e))}</span><span>${s(o("colTactical",{},e))}</span><span class="col-right">${s(o("colScoreGrade",{},e))}</span>
               </div>
               ${H}
             </div>`:`<div class="empty-state">
               <span class="empty-glyph">✦</span>
               <h3>${s(i.loading?o("emptyTitleLoading",{},e):E.length?o("emptyTitleFiltered",{},e):p&&!ht(p)?w("Opening Soon","暂未开放",e):o("emptyTitleEmpty",{},e))}</h3>
               <p>${s(i.loading?o("statusSyncing",{},e):E.length?o("emptyDescFiltered",{},e):p&&!ht(p)?w(`Scheduled to open on ${ve(p.opens_at,e)}. Submissions will unlock automatically.`,`预计于 ${ve(p.opens_at,e)} 开放，届时将自动开启投稿。`,e):o("emptyDescMane",{},e))}</p>
               ${E.length?`<button type="button" class="outline-btn" data-action="reset-mane-filter">${s(o("clearFilter",{},e))}</button>`:i.connected&&ht(p)?`<button type="button" class="copper-btn" data-action="open-submit">${s(o("emptyActionSubmit",{},e))}</button>`:""}
             </div>`}
        <div class="board-foot">
          <span>${s(o("boardFootMane",{},e))}</span>
        </div>
      </section>
    </div>`}function Po(e){let t=A(),a=i.maneTotalSection==="new",n=e.length;if(a&&!n){let m=!i.maneTotalsFailed&&(i.loading||Be.has("maneCore")||Be.has("maneTotals")||!Se.maneTotals&&i.dataSource==="live")?o("emptyTitleLoading",{},t):w("Could not load the current three bosses. Please refresh.","本期三图加载失败，请刷新重试。",t);return`<div class="empty-state" role="status"><h3>${s(m)}</h3></div>`}let r=Us(i.maneTotals,a?null:"rerun",null,i.maneDivision,e.map(u=>u.id),t),c=R(t)?", ":"、",l=me()&&i.dataSource==="offline"?`<button type="button" class="paper-btn btn-export-offline" data-action="export-offline-excel">${s(o("btnExportExcel",{},t))}</button>`:"",p=r.length?Math.max(1,Number(r[0].total||1n)):1;return`
    <div class="board-panel">
      <div class="board-header">
        <div class="board-title-stack">
          <div class="board-survey-tag"><span>${s(o("totalsEyebrow",{},t))}</span></div>
          <div class="boss-headline-wrap">
            <h2>${s(o("totalsTitle",{},t))}</h2>
            <span class="boss-en-sub">${s(ji(t))}</span>
          </div>
          <div class="paper-tag-row">
            <span class="paper-tag">${s(ne(i.maneDivision,t))}</span>
            <span class="paper-tag dark">${s(kn(n,t))}</span>
          </div>
        </div>
        <div class="board-header-right">
          ${l}
          <div class="segmented-toggle" style="min-width:210px">
            <button type="button" class="seg-btn ${i.maneDivision==="zero"?"active":""}" data-mane-div="zero"><span>${s(ne("zero",t))}</span></button>
            <button type="button" class="seg-btn ${i.maneDivision==="max"?"active":""}" data-mane-div="max"><span>${s(ne("max",t))}</span></button>
          </div>
        </div>
      </div>

      <div class="totals-methodology">
        ${a?`<strong style="font-size:14px">${e.map(u=>s(le(u.name,t))).join(" ＋ ")}</strong>`:""}
        <div class="method-item">${s(o(a?"totalsMethodCurrent":"totalsMethodScope",{},t))}</div>
        <div class="method-item">${s(o("totalsMethodZero",{},t))}</div>
        <div class="method-item">${s(o("totalsMethodMerge",{},t))}</div>
      </div>

      ${r.length?`<div class="table-scroll">
            <table class="archive-table table-mane-totals">
              <thead><tr><th style="width:76px">${s(o("colRank",{},t))}</th><th>${s(o("mainDpsLabel",{},t))}</th><th>${s(w("Per-Boss Best Breakdown","各图最高分明细",t))}</th><th class="num-col">${s(w("Total Score","调查总分",t))}</th></tr></thead>
              <tbody>
                ${r.map((u,m)=>{let b=Math.min(100,Math.max(4,Math.round(Number(u.total||0n)/p*100)));return`
                    <tr>
                      <td class="cell-rank">${Kt(m+1,t)}</td>
                      <td class="cell-entity">
                        <div style="display:flex;align-items:center;gap:6px">
                          <span data-open-char="${s(u.carry_cn||u.carry_name)}" role="button" tabindex="0" style="cursor:pointer;display:inline-flex" title="${s(u.carry_name)}">${Wi(u.carry_cn||u.carry_name,t)}</span>
                          <button type="button" class="entity-jump-btn" data-jump-mane-carry="${s(u.carry_key)}" data-jump-carry-name="${s(u.carry_name)}" data-jump-map="${s(u.map_scores?.[0]?.map_id||"")}" title="${s(u.carry_name)}">
                            <span style="min-width:0">
                              <strong style="font-family:var(--font-serif);font-size:15px">${s(u.carry_name)}</strong>
                            </span>
                            <span class="entity-jump-arrow" aria-hidden="true">↗</span>
                          </button>
                        </div>
                      </td>
                      <td class="cell-detail">
                        <details class="map-breakdown">
                          <summary>${s(o("totalsBreakdownSummary",{count:u.map_count},t))}${n?` / ${n}`:""}</summary>
                          <ul>
                            ${(u.map_scores||[]).map(d=>{let f=Fe(d.name,e.find(h=>h.id===d.map_id)?.section);return`
                              <li>
                                ${f?.thumb?`<img class="breakdown-boss-thumb" src="${s(f.thumb)}" alt="" aria-hidden="true" loading="lazy" decoding="async" />`:""}
                                <strong>${s(le(d.name,t))}</strong> · <span style="display:inline;color:var(--copper-bright)">${he(d.score,t)}</span>
                                <button type="button" class="text-link-btn" style="margin-left:8px" data-jump-mane-carry="${s(u.carry_key)}" data-jump-carry-name="${s(u.carry_name)}" data-jump-map="${s(d.map_id)}">${s(o("totalsWatchMap",{},t))}</button>
                                <span>${s(o("colInvestigator",{},t))}: <em class="is-player-name" style="font-style:normal">${s(d.player)}</em> · ${s((d.team||[]).map(h=>U(h,t)).join(c))}</span>
                              </li>`}).join("")}
                          </ul>
                        </details>
                      </td>
                      <td class="num-col cell-primary" data-label="${s(w("Total Score","调查总分",t))}">
                        <span class="score-value">${he(u.total,t)}</span>
                        <div class="totals-bar-track"><div class="totals-bar-fill" style="width:${b}%"></div></div>
                      </td>
                    </tr>`}).join("")}
              </tbody>
            </table>
          </div>`:`<div class="empty-state"><span class="empty-glyph">✦</span><h3>${s(Be.has("maneTotals")||i.loading?o("emptyTitleLoading",{},t):o("totalsEmpty",{},t))}</h3></div>`}
      <div class="board-foot">
        <span>${s(ne(i.maneDivision,t))} · ${s(re(r.length,t))}</span>
      </div>
    </div>`}function Io(){let e=A(),t=R(e)?"en":"zh-CN",a={all:o("playersScopeAll",{},e),new:o("playersScopeNew",{},e),rerun:o("playersScopeRerun",{},e)},n={all:o("playersDivAll",{},e),zero:ne("zero",e),max:ne("max",e)},r=ze("new"),c=ze("rerun"),l=i.manePlayerScope==="new"?r:i.manePlayerScope==="rerun"?c:[...r,...c],p=new Map(l.map(d=>[d.id,d])),u=new Map;for(let d of i.maneScores){if(!p.has(d.map_id)||i.manePlayerDiv!=="all"&&d.division!==i.manePlayerDiv)continue;let f=`${d.map_id}::${d.division}`;u.has(f)||u.set(f,[]),u.get(f).push(d)}let m=new Map;for(let d of u.values())d.sort(Ze),d.forEach((f,h)=>{let y=h+1,$=de(f.display_name);if(!$)return;let v=m.get($);v||(v={name:f.display_name,recordCount:0,firstCount:0,podiumCount:0,bestScore:0n,bestLabel:"",carryCounts:new Map,entries:[]},m.set($,v));let S=p.get(f.map_id),C=S?le(S.name,e):o("modeMane",{},e),E=BigInt(f.score||0);v.recordCount+=1,y===1&&(v.firstCount+=1),y<=3&&(v.podiumCount+=1);for(let x of fe(f.carry)){let g=ae(x);if(!g)continue;let _=v.carryCounts.get(g.id);_?_.count+=1:v.carryCounts.set(g.id,{char:g,count:1})}E>v.bestScore&&(v.bestScore=E,v.bestLabel=`${C} · ${De(f.division,e)}`),v.entries.push({id:f.id,section:S?.section||"new",mapId:f.map_id,mapName:C,division:f.division,rank:y,score:E,carry:_e(f.carry,e)})});let b=[...m.values()].map(d=>(d.entries.sort((f,h)=>f.rank-h.rank||(h.score>f.score?1:h.score<f.score?-1:0)),d.favChars=[...d.carryCounts.values()].sort((f,h)=>h.count-f.count).slice(0,3),d)).sort((d,f)=>f.recordCount-d.recordCount||f.firstCount-d.firstCount||f.podiumCount-d.podiumCount||(f.bestScore>d.bestScore?1:f.bestScore<d.bestScore?-1:0)||String(d.name).localeCompare(String(f.name),t));return`
    <div class="section-bar">
      <div class="section-tabs" role="group" aria-label="${s(o("sectionLabel",{},e))}">
        ${Object.entries(a).map(([d,f])=>`<button type="button" class="section-tab-btn ${d===i.manePlayerScope?"active":""}" data-mane-player-scope="${d}">${s(f)}</button>`).join("")}
      </div>
      <div class="section-tabs" role="group" aria-label="${s(o("fieldDivision",{},e))}">
        ${Object.entries(n).map(([d,f])=>`<button type="button" class="outline-btn ${d===i.manePlayerDiv?"selected":""}" data-mane-player-div="${d}">${s(f)}</button>`).join("")}
      </div>
    </div>

    <div class="board-panel">
      <div class="board-header">
        <div class="board-title-stack">
          <div class="boss-headline-wrap">
            <h2>${s(o("playersManeTitle",{},e))}</h2>
            <span class="boss-en-sub">Hall of Fame</span>
          </div>
          <div class="paper-tag-row">
            <span class="paper-tag">${s(a[i.manePlayerScope])}</span>
            <span class="paper-tag dark">${s(n[i.manePlayerDiv])}</span>
          </div>
        </div>
        <span class="count-tag">${s(re(b.length,e))}</span>
      </div>

      ${b.length?`<div class="table-scroll">
            <table class="archive-table table-mane-players">
              <thead>
                <tr>
                  <th style="width:70px">${s(o("colRank",{},e))}</th>
                  <th>${s(w("Timekeeper","调查员",e))}</th>
                  <th>${s(w("Honors & Active Rankings","荣誉分布与持榜明细",e))}</th>
                  <th class="num-col">${s(o("playersBestScore",{},e))}</th>
                  <th class="num-col" style="width:128px">${s(o("playersHoldings",{},e))}</th>
                </tr>
              </thead>
              <tbody>
                ${b.map((d,f)=>`
                  <tr>
                    <td class="cell-rank">${Kt(f+1,e)}</td>
                    <td class="cell-entity">
                      <div style="display:flex;flex-direction:column;gap:4px">
                        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                          <span class="player-name is-clickable is-player-name" data-open-player="${s(d.name)}" role="button" tabindex="0">${s(d.name)}</span>
                          <button type="button" class="text-link-btn" data-jump-mane-player="${s(d.name)}" data-jump-section="${s(d.entries[0]?.section||"new")}" data-jump-map="${s(d.entries[0]?.mapId||"")}" data-jump-div="${s(d.entries[0]?.division||"zero")}">${s(o("totalsWatchMap",{},e))}</button>
                        </div>
                        ${d.favChars.length?`
                          <div class="hof-fav-chars">
                            ${d.favChars.map(({char:h})=>{let y=U(h.name,e);return h.portrait?`<img src="${s(h.portrait)}" alt="${s(y)}" title="${s(y)}" data-open-char="${s(h.name)}" role="button" tabindex="0" style="cursor:pointer" loading="lazy" decoding="async" />`:""}).join("")}
                          </div>`:""}
                      </div>
                    </td>
                    <td class="cell-detail">
                      <div class="honor-badges-row hof-medals">
                        ${d.firstCount?`<span class="hof-crown-pill">♛ ${s(o("hofCrownsLabel",{},e))} ×${d.firstCount}</span>`:""}
                        ${d.podiumCount?`<span class="honor-chip bronze">${s(o("hofPodiumsLabel",{},e))} ×${d.podiumCount}</span>`:""}
                      </div>
                      <details class="map-breakdown">
                        <summary>${s(o("playersExpandRecords",{n:d.recordCount},e))}</summary>
                        <ul>
                          ${d.entries.map(h=>`
                            <li>
                              <strong>#${h.rank} ${s(h.mapName)}</strong> (${s(De(h.division,e))}) ·
                              <span style="display:inline;color:var(--copper-bright)">${he(h.score,e)}</span>
                              <button type="button" class="text-link-btn" style="margin-left:8px" data-jump-mane-record="${s(h.id)}" data-jump-section="${s(h.section)}" data-jump-map="${s(h.mapId)}" data-jump-div="${s(h.division)}">${s(o("totalsWatchMap",{},e))}</button>
                              <span>${s(o("mainDpsLabel",{},e))}: ${s(h.carry)}</span>
                            </li>`).join("")}
                        </ul>
                      </details>
                    </td>
                    <td class="num-col cell-secondary" data-label="${s(o("playersBestScore",{},e))}">
                      <div class="cell-metric-val">
                        <span class="score-value" style="font-size:15.5px">${he(d.bestScore,e)}</span>
                        <div class="cell-metric-sub">${s(d.bestLabel)}</div>
                      </div>
                    </td>
                    <td class="num-col cell-primary" data-label="${s(o("playersHoldings",{},e))}"><span class="score-value">${d.recordCount}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:`<div class="empty-state"><span class="empty-glyph">♙</span><h3>${s(o("playersEmpty",{},e))}</h3></div>`}
      <div class="board-foot">
        <span>${s(o("playersManeFoot",{},e))}</span>
      </div>
    </div>`}function Bo(){let e=A(),t=o("rulesManeItems",{},e)||[];return`
    ${Sa("mane-rules",e)}
    <div class="rules-grid">
      ${t.map(([a,n,r])=>`
        <article class="rule-card">
          <span class="rule-num">${s(a)}</span>
          <h3>${s(n)}</h3>
          <p>${s(r)}</p>
        </article>`).join("")}
    </div>`}function Fo(e,t,a=A()){let n=e?.enemies||[];if(!n.length)return[];let c=String(t?.enemies||"").split("+").map(l=>l.trim()).filter(Boolean);return n.map((l,p)=>{let u=c[p]||"",m=u.match(/[（(]([^）)]+)[）)]/),b=u.match(/×\s*(\d+)/),d=m?`${m[1]}${b?` ×${b[1]}`:""}`:"";return{name:R(a)?l.en:l.name,icon:l.icon,hp:d}})}function No(){let e=A();if(i.fbPage==="rules")return Oo();if(i.fbPage==="carries")return zo();if(i.fbPage==="players")return jo();let t=i.fbVersions.find(k=>k.id===i.fbVersionId),a=zt(t),n=Le(i.fbVersionId);i.fbVersions.length&&!n.some(k=>k.id===i.fbStageId)&&(i.fbStageId=n[0]?.id||"");let r=n.find(k=>k.id===i.fbStageId),c=Vn(r,e),l=Ra(r),p=r?_t(r.name,e):o("fbTitle",{},e),u=p.split(/\s*[\/／]\s*/).map(k=>k.trim()).filter(Boolean),m=Fo(l,c,e),b=R(e)?l?.wikiEn:l?.wikiZh,d=new Map,f=new Map;for(let k of i.fbRecords)if(k.group_code===i.fbGroup){d.set(k.stage_id,(d.get(k.stage_id)||0)+1);let G=f.get(k.stage_id);(G===void 0||Number(k.rounds)<G)&&f.set(k.stage_id,Number(k.rounds))}let h=i.fbRecords.filter(k=>k.stage_id===i.fbStageId&&k.group_code==="zero").length,y=i.fbRecords.filter(k=>k.stage_id===i.fbStageId&&k.group_code==="max").length,$=i.fbRecords.filter(k=>k.stage_id===i.fbStageId&&k.group_code===i.fbGroup).sort($t),v=$[0]||null,S=$.filter(Nt).length,C=new Map(i.fbStages.map(k=>[k.id,i.fbVersions.find(G=>G.id===k.version_id)?.code])),E=os($,i.fbRoleMode,k=>k.carry_name,e),x=new Map(E.map(([k,G])=>[k,G.label]));i.fbCarry&&!x.has(i.fbCarry)&&(i.fbCarry="");let g=de(i.fbQuery),_=i.fbGroup==="zero"&&i.fbResonanceOnly,T=!!(i.fbCarry||i.fbAfflatus||g||_),L=$.map((k,G)=>({record:k,rank:G+1})).filter(({record:k})=>{if(_&&!k.resonance_ten)return!1;let G=Et(k.team,k.carry_name),se=i.fbRoleMode==="member"?G:fe(k.carry_name);return i.fbCarry&&!se.some(X=>Y(X)===i.fbCarry)||i.fbAfflatus&&!se.some(X=>Ki(X,i.fbAfflatus))?!1:g?de(k.display_name).includes(g)||fe(k.carry_name).some(X=>Ct(X,g))||G.some(X=>Ct(X,g))||(k.team||[]).some(X=>de(X).includes(g)):!0}),z=i.fbArchives.filter(k=>!_&&k.stage_id===i.fbStageId&&k.group_code===i.fbGroup).sort((k,G)=>k.display_order-G.display_order),H=L.map(({record:k,rank:G})=>{let se=`fb-${k.id}`,X=_e(k.carry_name,e),ye=bn(k.team)?k.team:(k.team||[]).map(pe=>U(pe,e)),{psychubes:W,resonanceCodes:M}=Ve(k);Ke.set(se,{mode:"flashback",recordId:k.id,versionId:t?.id||i.fbVersionId,stageId:r?.id||i.fbStageId,group:i.fbGroup,rank:G,title:p,bossEn:c?.code||"",bossThumb:l?.hero||"",subtitle:`${t?Ee(t,e):""} · ${ne(i.fbGroup,e)}`,player:k.display_name,carry:X,rawCarry:k.carry_name,team:k.team,displayTeam:ye,psychubes:W,resonanceCodes:M,resonanceTen:!!(k.group_code==="zero"&&k.resonance_ten),rounds:k.rounds,date:ve(k.created_at,e),related_url:k.related_url});let V=G<=3?`top-${G} is-podium`:"is-regular",q=i.highlightRecordId===se?"is-highlighted":"",ee=nn(k,e),be=Nt(k)?C.get(k.source_stage_id):"",ie=Number(k.rounds)<=2;return`
      <article class="rank-row ${V} ${q}" data-record-row="${s(se)}">
        <div>${Kt(G,e)}</div>
        <div class="player-cell">
          <span class="player-name is-clickable is-player-name" data-open-player="${s(k.display_name)}" role="button" tabindex="0">${s(k.display_name)}</span>
          <div class="player-meta">
            <span title="${s(ve(k.created_at,e))}">${s(Ut(k.created_at,e))}</span>
            ${be?`<span class="paper-tag dark" data-fb-inherited>${s(w(`From ${be}`,`${be} 沿用`,e))}</span>`:""}
            ${$a(k.related_url,o("videoGuideLink",{},e))}
            ${k.group_code==="zero"&&k.resonance_ten?Ei(e):""}
            ${ee}
          </div>
        </div>
        <div class="lineup-cell">
          <div class="carry-line">
            <span class="carry-label">${s(o("mainDpsLabel",{},e))}</span>
            <span>${s(X)}</span>
          </div>
          ${hn(k.team,k.carry_name,W,e)}
        </div>
        ${Zi({mode:"flashback",record:k,rank:G,pid:se,psychubes:W,resonanceCodes:M,boardPeak:null,mapName:"",stageFastest:v,lang:e})}
        <div class="result-cell">
          <span class="round-badge ${ie?"is-fast":""}">${k.rounds}<small>${s(R(e)?Number(k.rounds)===1?"Round":"Rounds":"回合")}</small></span>
          <div class="row-actions">
            <button type="button" class="card-trigger" data-poster="${s(se)}">${s(o("viewCardBtn",{},e))}</button>
          </div>
        </div>
      </article>`}).join(""),B=z.length?`
    <div class="board-foot"><span>${s(o("adminTabHistorical",{},e))} · ${s(ne(i.fbGroup,e))}</span></div>
    <div class="table-scroll">
      <table class="archive-table table-fb-archives">
        <thead><tr><th>${s(o("mainDpsLabel",{},e))}</th><th>${s(o("legacyTeamLabel",{},e))}</th><th>${s(o("colInvestigator",{},e))}</th><th class="num-col">${s(o("colRounds",{},e))}</th></tr></thead>
        <tbody>
          ${z.map(k=>`
            <tr>
              <td class="cell-entity" data-label="${s(o("mainDpsLabel",{},e))}">${(k.carry_names||[]).map(G=>s(U(G,e))).join(" / ")}</td>
              <td class="cell-detail" data-label="${s(o("legacyTeamLabel",{},e))}">${s(k.lineup_label)}</td>
              <td class="cell-secondary is-player-name" data-label="${s(o("colInvestigator",{},e))}">${s(k.credited_player)}</td>
              <td class="num-col cell-primary" data-label="${s(o("colRounds",{},e))}">≤ 6R</td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`:"",D=T?`${L.length} / ${$.length}`:`${De(i.fbGroup,e)} · ${re($.length,e)}`,P=i.fbRecords.filter(k=>k.stage_id===i.fbStageId),oe=!!(T||i.fbRoleMode!=="carry"),I=[i.fbCarry,i.fbAfflatus,g,i.fbRoleMode==="member",_].filter(Boolean).length;return`
    <div class="section-bar fb-section-bar">
      <div class="fb-version-picker">
        <label for="fbVersionSelect" class="fb-version-label">${s(o("versionSelectLabel",{},e))}</label>
        <select id="fbVersionSelect" class="filter-select fb-version-select">
          ${xe(i.fbVersions.map(k=>[k.id,Ee(k,e)]),i.fbVersionId)}
        </select>
        ${t&&!a?`<span class="glance-active-chip fb-opens-soon-chip">✦ ${s(w(`Submissions open ${ve(t.opens_at,e)}`,`${ve(t.opens_at,e)} 自动开放投稿`,e))}</span>`:""}
      </div>
      <button type="button" class="ghost-btn icon-btn section-refresh-btn" data-action="refresh" title="${s(o("btnRefresh",{},e))}" aria-label="${s(o("btnRefresh",{},e))}"><img class="uttu-micro-icon" src="./assets/uttu/btn_reset.webp" alt="" aria-hidden="true" /><span class="btn-label">${s(o("btnRefresh",{},e))}</span></button>
    </div>

    ${Sa("fb-board",e)}

    <div class="board-grid">
      <aside class="sidebar-panel ${i.mobileFilterOpen?"is-filter-open":""}" aria-label="${s(o("headingLineupFilter",{},e))}">
        <div class="sidebar-dossier-block">
          ${Ht(o("headingStageSelect",{},e),o("headingStageSelectEn",{},e),De(i.fbGroup,e))}
          <div class="dossier-list">
            ${n.map(k=>{let G=d.get(k.id)||0,se=f.get(k.id),X=Ra(k),ye=_t(k.name,e),W=(X?.enemies||[]).map(M=>R(e)?M.en:M.name).join(" · ")||`Stage ${k.stage_no}`;return`
                <button type="button" class="dossier-item ${k.id===i.fbStageId?"active":""} ${X?.thumb?"has-boss-bg":""}" data-fb-stage="${s(k.id)}" title="${s(ye)} (${s(re(G,e))})">
                  ${X?.thumb?`<span class="dossier-boss-art" style="background-image:url('${s(X.thumb)}');background-position:${s(X.pos)}" aria-hidden="true"></span>`:""}
                  <span class="survey-num-box" aria-hidden="true">${At(k.stage_no)}</span>
                  <span class="dossier-main">
                    <span class="dossier-name">${s(ye)}</span>
                    <span class="dossier-sub">${s(W)}</span>
                  </span>
                  <span class="dossier-right-col">
                    ${se!==void 0?`<span class="dossier-peak-preview">${s(o("roundsUnit",{n:se},e))}</span>`:""}
                    <span class="dossier-badge">${s(re(G,e))}</span>
                  </span>
                </button>`}).join("")||`<p class="sidebar-note">${s(i.loading?o("emptyTitleLoading",{},e):o("emptyTitleEmpty",{},e))}</p>`}
          </div>
        </div>

        <div class="sidebar-portrayal-block">
          ${Ht(o("headingPortrayal",{},e),o("headingPortrayalEn",{},e))}
          <div class="portrayal-control-row">
            <div class="segmented-toggle">
              <button type="button" class="seg-btn ${i.fbGroup==="zero"?"active":""}" data-fb-group="zero">
                <span>${s(ne("zero",e))}</span><small>${s(re(h,e))}</small>
              </button>
              <button type="button" class="seg-btn ${i.fbGroup==="max"?"active":""}" data-fb-group="max">
                <span>${s(ne("max",e))}</span><small>${s(re(y,e))}</small>
              </button>
            </div>
            <button type="button" class="mobile-filter-toggle ${i.mobileFilterOpen?"open":""} ${I?"has-active":""}" data-action="toggle-mobile-filter" aria-expanded="${i.mobileFilterOpen}">
              <img class="uttu-micro-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
              <span>${s(o("mobileFilterBtn",{},e))}${I?` (${I})`:""}</span>
              <span class="filter-caret" aria-hidden="true">${i.mobileFilterOpen?"▴":"▾"}</span>
            </button>
          </div>
        </div>

        <div class="lineup-filter-box">
          <div class="ig-heading">
            <span class="ig-heading-left">
              <span class="ig-tri" aria-hidden="true">▶</span>
              <span class="ig-cn">${s(o("headingLineupFilter",{},e))}</span>
              <span class="ig-bar" aria-hidden="true"></span>
              <span class="ig-en">${s(o("headingLineupFilterEn",{},e))}</span>
            </span>
            <button type="button" class="filter-reset-btn" data-action="reset-fb-filter" ${oe?"":"disabled"} title="${s(o("clearFilter",{},e))}">
              <img src="./assets/uttu/btn_reset.webp" alt="" aria-hidden="true" />
              <span>${s(o("resetFilter",{},e))}</span>
            </button>
          </div>

          <div class="role-mode-toggle" role="group" aria-label="${s(o("headingLineupFilter",{},e))}">
            <button type="button" class="role-pill ${i.fbRoleMode==="carry"?"active":""}" data-fb-role="carry">${s(o("roleCarryOnly",{},e))}</button>
            <button type="button" class="role-pill ${i.fbRoleMode==="member"?"active":""}" data-fb-role="member">${s(o("roleAnyMember",{},e))}</button>
          </div>

          <div class="field" style="margin-bottom:8px">
            <select id="fbCarrySelect" class="filter-select" aria-label="${s(i.fbRoleMode==="carry"?o("allCarriesOption",{},e):o("allMembersOption",{},e))}">
              <option value="">${s(i.fbRoleMode==="carry"?`${o("allCarriesOption",{},e)} (${E.length})`:`${o("allMembersOption",{},e)} (${E.length})`)}</option>
              ${xe(E.map(([k,G])=>[k,`${G.label} (${G.count})`]),i.fbCarry)}
            </select>
          </div>

          ${Vi(i.fbAfflatus,"data-fb-aff",e)}

          <div class="search-input-wrap">
            <img class="search-input-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
            <input id="fbSearchInput" class="filter-input has-icon" type="search" placeholder="${s(o("searchPlaceholderFb",{},e))}" value="${s(i.fbQuery)}" aria-label="${s(o("searchPlaceholderFb",{},e))}" />
          </div>
        </div>

        ${Ui($,k=>k.carry_name,i.fbCarry,"flashback",e)}

        <div class="sidebar-note">
          ${s(o("sidebarNoteFb",{},e))}
        </div>
      </aside>

      <div>
        <section class="board-panel">
          <div class="board-header ${l?.hero?"has-fb-art":""}">
            <span class="boss-stamp-edge" aria-hidden="true"></span>
            ${l?.hero?`<div class="boss-header-backdrop" style="background-image:url('${s(l.hero)}');background-position:${s(l.pos)}" aria-hidden="true"></div>`:""}
            <div class="boss-header-scrim" aria-hidden="true"></div>
            <div class="board-title-stack">
              <div class="boss-headline-wrap">
                <h2>${s(p)}</h2>
                <span class="boss-en-sub">${s(r?`PT-${At(r.stage_no)}`:c?.code||"")}</span>
              </div>
              ${u.length?`
                <div class="fb-archetype-row">
                  ${u.map(k=>`<span class="fb-archetype-tag">✦ ${s(k)}</span>`).join("")}
                </div>`:""}
              ${m.length?`
                <div class="fb-enemy-strip">
                  ${m.map(k=>`
                    <div class="fb-enemy-chip">
                      <img class="fb-enemy-avatar" src="${s(k.icon)}" alt="${s(k.name)}" loading="eager" decoding="async" />
                      <div class="fb-enemy-meta">
                        <span class="fb-enemy-name">${s(k.name)}</span>
                        ${k.hp?`<span class="fb-enemy-hp">${s(k.hp)}</span>`:""}
                      </div>
                    </div>`).join("")}
                </div>`:""}
              <div class="boss-quick-glance">
                ${S?`<span class="glance-active-chip">${s(w(`${S} returning records`,`沿用往期 ${S} 条`,e))}</span>`:""}
                ${i.fbGroup==="zero"?`<button type="button" class="resonance-tag" data-action="fb-resonance" aria-pressed="${_}">✦ ${s(o("res10Filter",{},e))}</button>`:""}
                ${c?`<button type="button" class="mech-toggle-btn ${i.fbMechOpen?"active":""}" data-action="toggle-fb-mech" aria-expanded="${i.fbMechOpen}">${s(i.fbMechOpen?o("btnCollapseStageMech",{},e):o("btnExpandStageMech",{},e))}</button>`:""}
                ${b?`<a class="text-link-btn" href="${s(b)}" target="_blank" rel="noopener noreferrer">${s(o("stageWikiLink",{},e))}</a>`:""}
                ${i.fbCarry?`<span class="glance-active-chip">${s(i.fbRoleMode==="carry"?o("mainDpsLabel",{},e):o("roleAnyMember",{},e))}: ${s(x.get(i.fbCarry)||"")}</span>`:""}
                ${i.fbAfflatus?`<span class="glance-active-chip">${s(Re(i.fbAfflatus,e))}</span>`:""}
                ${T?`<button type="button" class="glance-clear-btn" data-action="reset-fb-filter">✕ ${s(o("clearFilter",{},e))}</button>`:""}
              </div>
            </div>
            <div class="boss-peak-widget">
              <div class="boss-peak-eyebrow">
                <span>${s(o("metricFastest",{},e))}</span>
                <span class="boss-peak-count">${s(D)}</span>
              </div>
              ${v?`<div class="peak-score-ticket">
                     <div class="peak-score-text">
                       <span class="peak-label is-player-name">${s(v.display_name)}</span>
                       <span class="score-value">${s(Ce(v.rounds,e))}</span>
                     </div>
                   </div>`:`<div class="peak-score-ticket"><div class="peak-score-text"><span class="peak-label">${s(o("emptyTitleEmpty",{},e))}</span><span class="score-value">—</span></div></div>`}
              <div class="boss-peak-actions">
                ${i.connected&&r?a?`<button type="button" class="paper-btn boss-submit-btn" data-action="open-submit">${s(o("submitThisStage",{},e))}</button>`:`<span class="glance-active-chip">${s(w(`Opens ${Ut(t.opens_at,e)}`,`${Ut(t.opens_at,e)} 开放投稿`,e))}</span>`:""}
              </div>
            </div>
          </div>

          ${xo(c,e)}

          ${Yi("flashback",$,P,e)}

          ${L.length?`<div class="rank-list">
                 <div class="rank-list-head">
                   <span>${s(o("colRank",{},e))}</span><span>${s(o("colPlayerTime",{},e))}</span><span>${s(o("colLineup",{},e))}</span><span>${s(o("colArchetype",{},e))}</span><span class="col-right">${s(o("colRounds",{},e))}</span>
                 </div>
                 ${H}
               </div>`:z.length?"":`<div class="empty-state">
                 <span class="empty-glyph">✧</span>
                 <h3>${s(i.loading?o("emptyTitleLoading",{},e):T?o("emptyTitleFiltered",{},e):t&&!a?w("Opening Soon","暂未开放投稿",e):o("emptyTitleEmpty",{},e))}</h3>
                 <p>${s(i.loading?o("statusSyncing",{},e):T?o("emptyDescFiltered",{},e):t&&!a?w(`Scheduled to open on ${ve(t.opens_at,e)}. Submissions will unlock automatically; you can preview all 3 stages and boss mechanics now.`,`预计于 ${ve(t.opens_at,e)} 自动开放投稿，现可提前预览三关首领、血量与机制。`,e):o("emptyDescFb",{},e))}</p>
                 ${T?`<button type="button" class="outline-btn" data-action="reset-fb-filter">${s(o("clearFilter",{},e))}</button>`:i.connected&&a?`<button type="button" class="copper-btn" data-action="open-submit">${s(o("emptyActionSubmit",{},e))}</button>`:""}
               </div>`}
          ${B}
          <div class="board-foot">
            <span>${s(o("boardFootFb",{},e))}</span>
            <button type="button" class="text-link-btn" data-action="refresh">${s(o("btnRefresh",{},e))}</button>
          </div>
        </section>

        <div class="two-cards">
          <article class="rule-card">
            <span class="rule-num">01</span>
            <h3>${s(o("fbRuleCard1Title",{},e))}</h3>
            <p>${s(o("fbRuleCard1Desc",{},e))}</p>
          </article>
          <article class="rule-card">
            <span class="rule-num">02</span>
            <h3>${s(o("fbRuleCard2Title",{},e))}</h3>
            <p>${s(o("fbRuleCard2Desc",{},e))}</p>
          </article>
        </div>
      </div>
    </div>`}function zo(){let e=A(),t=R(e)?"en":"zh-CN",a={period:o("carryScopePeriod",{},e),all:o("carryScopeAll",{},e)},n={appearance_count:o("carryMetricAppearances",{},e),challenge_count:w("Stages Cleared","通关关卡数",e)},r=i.fbCarryScope==="period"?i.fbVersionId:null,c=i.fbVersions.find(h=>h.id===r),l=i.fbCarryMetric,p=l==="appearance_count"?"challenge_count":"appearance_count",u=r?Le(r).length:new Set(i.fbStages.map(h=>h.challenge_id)).size,m=new Map(i.fbStages.map(h=>[h.id,h])),b=new Map;for(let h of i.fbRecords){if(r&&h.version_id!==r)continue;let y=m.get(h.stage_id)?.challenge_id||h.stage_id,$=JSON.stringify([y,h.group_code,h.team_key||na(h.team)]);for(let v of fe(h.carry_name)){let S=Y(v);b.has(S)||b.set(S,new Set),b.get(S).add($)}}let d=new Map;for(let h of i.fbCarries){if(h.version_id!==r)continue;let y=Y(h.carry_name),$=U(h.carry_name,e),v=je(h.carry_name),S=d.get(y);S?S.challenge_count=Math.min(u||999,Math.max(S.challenge_count,Number(h.challenge_count||0))):d.set(y,{carry_key:y,carry_name:$,carry_cn:v,appearance_count:b.get(y)?.size||0,challenge_count:Number(h.challenge_count||0)})}let f=[...d.values()].filter(h=>h[l]>0).sort((h,y)=>y[l]-h[l]||y[p]-h[p]||String(h.carry_name).localeCompare(String(y.carry_name),t));return`
    <div class="section-bar">
      <div class="section-tabs">
        ${Object.entries(a).map(([h,y])=>`<button type="button" class="section-tab-btn ${h===i.fbCarryScope?"active":""}" data-fb-carry-scope="${h}">${s(y)}</button>`).join("")}
      </div>
      <div class="section-tabs">
        ${Object.entries(n).map(([h,y])=>`<button type="button" class="outline-btn ${h===l?"selected":""}" data-fb-carry-metric="${h}">${s(y)}</button>`).join("")}
      </div>
    </div>

    <div class="board-panel">
      <div class="board-header">
        <div class="board-title-stack">
          <div class="board-survey-tag"><span>${s(w("CARRY RANKING · MAIN DPS METRICS","CARRY RANKING · 主 C 登场统计",e))}</span></div>
          <div class="boss-headline-wrap">
            <h2>${s(o("carriesPageTitle",{},e))}</h2>
            <span class="boss-en-sub">Top Arcanist Carries</span>
          </div>
          <div class="paper-tag-row">
            <span class="paper-tag dark">${s(i.fbCarryScope==="all"?o("carryScopeAll",{},e):c?Ee(c,e):o("carryScopePeriod",{},e))}</span>
          </div>
        </div>
        <span class="count-tag">${s(re(f.length,e))}</span>
      </div>
      ${f.length?`<div class="table-scroll">
            <table class="archive-table table-fb-carries">
              <thead><tr><th style="width:76px">${s(o("colRank",{},e))}</th><th>${s(o("mainDpsLabel",{},e))}</th><th class="num-col">${s(n[l])}</th><th class="num-col">${s(n[p])}</th></tr></thead>
              <tbody>
                ${f.map((h,y)=>`
                    <tr>
                      <td class="cell-rank">${Kt(y+1,e)}</td>
                      <td class="cell-entity">
                        <div style="display:flex;align-items:center;gap:6px">
                          <span data-open-char="${s(h.carry_cn)}" role="button" tabindex="0" style="cursor:pointer;display:inline-flex" title="${s(h.carry_name)}">${Wi(h.carry_cn,e)}</span>
                          <button type="button" class="entity-jump-btn" data-jump-fb-carry="${s(h.carry_key)}" data-jump-carry-name="${s(h.carry_name)}" title="${s(h.carry_name)}">
                            <span style="min-width:0">
                              <strong style="font-family:var(--font-serif);font-size:15px">${s(h.carry_name)}</strong>
                            </span>
                            <span class="entity-jump-arrow" aria-hidden="true">↗</span>
                          </button>
                        </div>
                      </td>
                      <td class="num-col cell-primary" data-label="${s(n[l])}"><span class="score-value">${h[l]}</span></td>
                      <td class="num-col cell-secondary" data-label="${s(n[p])}" style="color:var(--linen)">${h[p]}</td>
                    </tr>`).join("")}
              </tbody>
            </table>
          </div>`:`<div class="empty-state"><span class="empty-glyph">◇</span><h3>${s(Be.has("fbCarries")||i.loading?o("emptyTitleLoading",{},e):o("emptyTitleEmpty",{},e))}</h3></div>`}
      <div class="board-foot"><span>${s(o("carriesPageSub",{},e))}</span></div>
    </div>`}function sr(e=i.fbVersionId){let t=new Map(i.fbStages.map(r=>[r.id,r])),a=new Map;for(let r of i.fbRecords){let c=String(r.display_name||"").trim(),l=de(c);if(!l)continue;let p=a.get(l);p?r.created_at&&(!p.latestAt||String(r.created_at)>String(p.latestAt))&&(p.display_name=c,p.latestAt=r.created_at):(p={key:l,display_name:c,latestAt:r.created_at||"",periodKeys:new Set,allTimeKeys:new Set},a.set(l,p));let u=t.get(r.stage_id),m=r.version_id||u?.version_id||null,b=u?.challenge_id||r.stage_id,d=r.team_key||na(r.team||[]);p.allTimeKeys.add(JSON.stringify([b,r.group_code,d])),e&&m===e&&p.periodKeys.add(JSON.stringify([r.stage_id,r.group_code,d]))}let n=new Map;for(let r of i.fbPlayers){let c=String(r.display_name||"").trim(),l=de(c);if(!l||a.has(l))continue;let p=n.get(l);p||(p={key:l,display_name:c,periodCount:0,appearance_count:0},n.set(l,p));let u=Number(r.appearance_count||0);r.version_id===null?p.appearance_count+=u:e&&r.version_id===e&&(p.periodCount+=u)}return[...[...a.values()].map(r=>({key:r.key,display_name:r.display_name,periodCount:r.periodKeys.size,appearance_count:r.allTimeKeys.size})),...[...n.values()].filter(r=>r.appearance_count>0||r.periodCount>0)]}function jo(){let e=A(),t=R(e)?"en":"zh-CN",a=i.fbVersions.find(l=>l.id===i.fbVersionId),n=new Map,r=new Map;for(let l of i.fbRecords){let p=`${l.stage_id}::${l.group_code}`;r.has(p)||r.set(p,[]),r.get(p).push(l)}for(let l of r.values())l.sort($t),l.forEach((p,u)=>{if(Nt(p))return;let m=de(p.display_name);if(!m)return;let b=n.get(m);b||(b={crowns:0,podiums:0,carries:new Map},n.set(m,b)),u===0&&(b.crowns+=1),u<3&&(b.podiums+=1);for(let d of fe(p.carry_name)){let f=ae(d);if(!f)continue;let h=b.carries.get(f.id);h?h.count+=1:b.carries.set(f.id,{char:f,count:1})}});let c=sr(i.fbVersionId).map(l=>{let p=n.get(l.key);return{...l,crowns:p?.crowns||0,podiums:p?.podiums||0,favChars:p?[...p.carries.values()].sort((u,m)=>m.count-u.count).slice(0,3):[]}}).sort((l,p)=>p.periodCount-l.periodCount||p.appearance_count-l.appearance_count||String(l.display_name).localeCompare(String(p.display_name),t));return`
    <div class="section-bar">
      <div class="fb-version-picker">
        <label for="fbVersionSelect" class="fb-version-label">${s(o("versionSelectLabel",{},e))}</label>
        <select id="fbVersionSelect" class="filter-select fb-version-select">
          ${xe(i.fbVersions.map(l=>[l.id,Ee(l,e)]),i.fbVersionId)}
        </select>
        ${a&&!zt(a)?`<span class="glance-active-chip fb-opens-soon-chip">✦ ${s(w(`Submissions open ${ve(a.opens_at,e)}`,`${ve(a.opens_at,e)} 自动开放投稿`,e))}</span>`:""}
      </div>
    </div>
    <div class="board-panel">
      <div class="board-header">
        <div class="board-title-stack">
          <div class="board-survey-tag"><span>HALL OF FAME</span></div>
          <div class="boss-headline-wrap">
            <h2>${s(o("playersFbTitle",{},e))}</h2>
            <span class="boss-en-sub">All-Time Honors</span>
          </div>
          <div class="paper-tag-row">
            <span class="paper-tag dark">${s(a?Ee(a,e):o("fbCycleFallback",{},e))}</span>
          </div>
        </div>
        <span class="count-tag">${s(re(c.length,e))}</span>
      </div>
      ${c.length?`<div class="table-scroll">
            <table class="archive-table table-fb-players">
              <thead><tr><th style="width:76px">${s(o("colRank",{},e))}</th><th>${s(w("Timekeeper","玩家昵称",e))}</th><th class="num-col">${s(o("playersPeriodHoldings",{},e))}</th><th class="num-col">${s(o("playersAllTimeHoldings",{},e))}</th></tr></thead>
              <tbody>
                ${c.map((l,p)=>`
                  <tr>
                    <td class="cell-rank">${Kt(p+1,e)}</td>
                    <td class="cell-entity">
                      <div style="display:flex;flex-direction:column;gap:4px">
                        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                          <span class="player-name is-clickable is-player-name" data-open-player="${s(l.display_name)}" role="button" tabindex="0">${s(l.display_name)}</span>
                          <button type="button" class="text-link-btn" data-jump-fb-player="${s(l.display_name)}">${s(o("totalsWatchMap",{},e))}</button>
                        </div>
                        ${l.crowns||l.podiums?`
                          <div class="hof-medals">
                            ${l.crowns?`<span class="hof-crown-pill">♛ ${s(o("hofCrownsLabel",{},e))} ×${l.crowns}</span>`:""}
                            ${l.podiums?`<span class="honor-chip bronze">${s(o("hofPodiumsLabel",{},e))} ×${l.podiums}</span>`:""}
                          </div>`:""}
                        ${l.favChars.length?`
                          <div class="hof-fav-chars">
                            ${l.favChars.map(({char:u})=>{let m=U(u.name,e);return u.portrait?`<img src="${s(u.portrait)}" alt="${s(m)}" title="${s(m)}" data-open-char="${s(u.name)}" role="button" tabindex="0" style="cursor:pointer" loading="lazy" decoding="async" />`:""}).join("")}
                          </div>`:""}
                      </div>
                    </td>
                    <td class="num-col cell-primary" data-label="${s(o("playersPeriodHoldings",{},e))}"><span class="score-value">${l.periodCount}</span></td>
                    <td class="num-col cell-secondary" data-label="${s(o("playersAllTimeHoldings",{},e))}" style="color:var(--linen)">${l.appearance_count}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:`<div class="empty-state"><span class="empty-glyph">♙</span><h3>${s(Be.has("fbPlayers")||i.loading?o("emptyTitleLoading",{},e):o("playersEmpty",{},e))}</h3></div>`}
      <div class="board-foot"><span>${s(o("playersFbFoot",{},e))}</span></div>
    </div>
    <div class="two-cards">
      <article class="rule-card">
        <span class="rule-num">∞</span>
        <h3>${s(o("fbRuleCard1Title",{},e))}</h3>
        <p>${s(o("fbRuleCard1Desc",{},e))}</p>
      </article>
      <article class="rule-card">
        <span class="rule-num">✦</span>
        <h3>${s(o("fbRuleCard2Title",{},e))}</h3>
        <p>${s(o("fbRuleCard2Desc",{},e))}</p>
      </article>
    </div>`}function Oo(){let e=A(),t=o("rulesFbItems",{},e)||[];return`
    ${Sa("fb-board",e)}
    <div class="rules-grid">
      ${t.map(([a,n,r])=>`
        <article class="rule-card">
          <span class="rule-num">${s(a)}</span>
          <h3>${s(n)}</h3>
          <p>${s(r)}</p>
        </article>`).join("")}
    </div>
    <div class="sidebar-note" style="margin-top:16px">
      ${s(o("rulesFbNote",{},e))}
    </div>`}function Ge(e){return e?new Promise(t=>{let a=new Image;a.onload=()=>t(a),a.onerror=()=>t(null),a.src=e}):Promise.resolve(null)}function Rt(e,t,a,n,r,c,l=.08){let p=t.naturalWidth/t.naturalHeight,u=r/c,m=0,b=0,d=t.naturalWidth,f=t.naturalHeight;p>u?(d=t.naturalHeight*u,m=(t.naturalWidth-d)*.5):(f=t.naturalWidth/u,b=(t.naturalHeight-f)*l),e.drawImage(t,m,b,d,f,a,n,r,c)}function Ys(e,t,a,n,r,c,l){let p=n;for(;p>r&&(e.font=`${c} ${p}px ${l}`,!(e.measureText(t).width<=a));)p-=2;return e.font=`${c} ${p}px ${l}`,p}async function Ho(e){let t=A(),a=R(t),n=i.posterTheme==="obsidian";try{document.fonts?.ready&&await document.fonts.ready}catch{}let r=e.psychubes||[],c=e.resonanceCodes||[],l=r.some(Boolean),p=c.some(Boolean),u=1200,m=l?p?806:770:p?726:684,b=document.createElement("canvas");b.width=u,b.height=m;let d=b.getContext("2d"),f=e.mode==="mane",h=a?'"UTTU Regular", "Playfair Display", Georgia, serif':'"Noto Serif SC", "UTTU Regular", "Songti SC", "Microsoft YaHei", serif',y=a?'"Cinzel Decorative", "UTTU Regular", Georgia, serif':'"Cinzel Decorative", "Noto Serif SC", Georgia, serif',$='"UTTU Typewriter", "Courier New", monospace',v=n?{bg0:"#211914",bg1:"#15100d",bg2:"#0e0b09",fadeSolid:"#1b1410",fadeMid:"rgba(27,20,16,0.35)",fadeEnd:"rgba(27,20,16,0)",wmAlpha:.2,frameOuter:"#c89b54",frameInner:"rgba(229, 186, 115, 0.34)",stripe:f?"#df6931":"#e5ba73",kicker:"#e5ba73",title:"#fbf4e8",bossSub:"#d8a66a",sub:"#c5b7a3",rankNum:f?"#f4b068":"#f6cc78",rankLabel:"#bfa98a",divider:"rgba(229, 186, 115, 0.32)",labelMuted:"#b9a68c",player:"#faf2e4",carry:"#d2c2ac",score:f?"#f4b068":"#f6cc78",psyTitle:"#f5ebdc",psySub:"#b8a892",resBg:"rgba(255, 245, 228, 0.08)",resBorder:"rgba(229, 186, 115, 0.34)",resText:"#f3dfba",cardBorder:"#9b7b4c",cardCarryBorder:"#f0a056",legacyBorder:"rgba(229, 186, 115, 0.5)",legacyText:"#efe2ce",footLine:"rgba(229, 186, 115, 0.28)",footText:"#bda98e"}:{bg0:"#f3eadb",bg1:"#e2d4be",bg2:"#d3c0a6",fadeSolid:"#efe5d6",fadeMid:"rgba(239,229,214,0.2)",fadeEnd:"rgba(239,229,214,0)",wmAlpha:.14,frameOuter:"#8a5636",frameInner:"rgba(138, 86, 54, 0.35)",stripe:f?"#a83328":"#b2863e",kicker:f?"#8c3426":"#7b5b25",title:"#1b120d",bossSub:"#9c4e2e",sub:"#5c4738",rankNum:f?"#b93a2b":"#8d6423",rankLabel:"#6b5241",divider:"rgba(90, 56, 36, 0.32)",labelMuted:"#6b5241",player:"#1c120d",carry:"#5a4334",score:f?"#9c3d22":"#8b5e1d",psyTitle:"#2a1d15",psySub:"#6b5241",resBg:"rgba(255, 252, 245, 0.65)",resBorder:"rgba(112, 74, 46, 0.38)",resText:"#2f2017",cardBorder:"#7c5238",cardCarryBorder:"#df6931",legacyBorder:"rgba(138, 86, 54, 0.55)",legacyText:"#3c2b21",footLine:"rgba(90, 56, 36, 0.3)",footText:"#6b5241"},S=d.createLinearGradient(0,0,u,m);if(S.addColorStop(0,v.bg0),S.addColorStop(.55,v.bg1),S.addColorStop(1,v.bg2),d.fillStyle=S,d.fillRect(0,0,u,m),e.bossThumb){let B=await Ge(e.bossThumb);if(B){d.save(),d.globalAlpha=v.wmAlpha,Rt(d,B,u*.44,0,u*.56,280,.22);let D=d.createLinearGradient(u*.44,0,u,0);D.addColorStop(0,v.fadeSolid),D.addColorStop(.45,v.fadeMid),D.addColorStop(1,v.fadeEnd),d.globalAlpha=1,d.fillStyle=D,d.fillRect(u*.44,0,u*.56,280),d.restore()}}d.strokeStyle=v.frameOuter,d.lineWidth=4,d.strokeRect(16,16,u-32,m-32),d.strokeStyle=v.frameInner,d.lineWidth=1.5,d.strokeRect(26,26,u-52,m-52),d.fillStyle=v.stripe,d.fillRect(16,16,10,m-32),d.fillStyle=v.kicker,d.font=`600 15px ${y}`,d.fillText(f?o("posterKickerMane",{},t):o("posterKickerFb",{},t),58,70);let C=e.title||"",E=u-270;if(d.fillStyle=v.title,Ys(d,C,E,40,24,"700",h),d.fillText(C,58,122,E),e.bossEn&&!a){let D=58+Math.min(d.measureText(C).width,E)+16,P=u-210-D;P>120&&(d.fillStyle=v.bossSub,d.font=`italic 500 20px ${h}`,d.fillText(e.bossEn,D,120,P))}d.fillStyle=v.sub,d.font=`500 16px ${h}`;let x=e.subtitle||"";if(d.fillText(x,58,156,u-260),!f&&e.resonanceTen){let B=Math.min(d.measureText(x).width,u-460),D=o("posterRes10Badge",{},t);d.font=`700 12px ${h}`;let P=d.measureText(D).width+18,oe=58+B+14,I=138;d.fillStyle="#3d2c1b",d.fillRect(oe,I,P,24),d.strokeStyle="#8d6423",d.lineWidth=1,d.strokeRect(oe,I,P,24),d.fillStyle="#f8db9e",d.fillText(D,oe+9,155)}if(d.textAlign="right",d.fillStyle=v.rankNum,d.font=`700 52px ${y}`,d.fillText(e.rank>0?`#${String(e.rank).padStart(2,"0")}`:o("posterDailyLabel",{},t),u-58,122),d.fillStyle=v.rankLabel,d.font=`600 13px ${y}`,d.fillText(e.rank>0?o("posterRankLabel",{},t):o("posterDailyLabel",{},t),u-58,150),d.textAlign="left",d.strokeStyle=v.divider,d.lineWidth=1.5,d.beginPath(),d.moveTo(58,180),d.lineTo(u-58,180),d.stroke(),d.fillStyle=v.labelMuted,d.font=`600 13px ${y}`,d.fillText(o("posterInvestigator",{},t),58,216),d.fillStyle=v.player,Ys(d,e.player||"",560,30,20,"700",h),d.fillText(e.player||"",58,256,560),d.fillStyle=v.carry,d.font=`500 17px ${h}`,d.fillText(`${o("mainDpsLabel",{},t)}: ${e.carry||""}`,58,288,600),f){let B=Pa(e.score,t),D=B.img?await Ge(B.img):null,P=D?u-144:u-58;d.textAlign="right",d.fillStyle=v.labelMuted,d.font=`600 13px ${h}`,d.fillText(o("scoreLabel",{},t),P,216),d.fillStyle=v.score,d.font=`700 42px ${y}`,d.fillText(he(e.score,t),P,266),d.textAlign="left",D&&d.drawImage(D,u-130,202,72,72)}else d.textAlign="right",d.fillStyle=v.labelMuted,d.font=`600 13px ${h}`,d.fillText(o("colRounds",{},t),u-58,216),d.fillStyle=v.score,d.font=`700 42px ${h}`,d.fillText(Ce(e.rounds,t),u-58,266),d.textAlign="left";let g=We(e.team,e.rawCarry||e.carry);if(g.length===1&&g[0].type==="legacy")d.save(),d.strokeStyle=v.legacyBorder,d.setLineDash([6,4]),d.strokeRect(58,342,u-116,110),d.fillStyle=v.legacyText,d.font=`600 22px ${h}`,d.fillText(`${o("legacyTeamLabel",{},t)}: ${g[0].raw}`,82,406,u-160),d.restore();else if(g.length){let B=new Set(fe(e.rawCarry||e.carry).map(Y)),D=248,P=262,oe=30,I=58,k=320,G=await Ge("./assets/uttu/bg_kapaidi.png"),se=a?"MAIN":"主C";for(let X=0;X<Math.min(4,g.length);X++){let ye=g[X],W=I+X*(D+oe),M=k;if(d.save(),d.fillStyle="#1b1614",d.fillRect(W,M,D,P),ye.type==="flex"){let q=Da(ye,t),ee=ye.chars.slice(0,4);if(ee.length<=2){let ie=D/ee.length;for(let pe=0;pe<ee.length;pe++){let ue=await Ge(ee[pe].portrait);ue&&Rt(d,ue,W+pe*ie,M,ie,P,.08)}}else{let ie=D/2,pe=P/2;for(let ue=0;ue<ee.length;ue++){let Te=await Ge(ee[ue].portrait);Te&&Rt(d,Te,W+ue%2*ie,M+Math.floor(ue/2)*pe,ie,pe,.08)}}let be=d.createLinearGradient(0,M+P-86,0,M+P);be.addColorStop(0,"rgba(10,8,7,0)"),be.addColorStop(1,"rgba(10,8,7,0.9)"),d.fillStyle=be,d.fillRect(W,M+P-86,D,86),d.fillStyle="rgba(28, 22, 18, 0.88)",d.fillRect(W+D-72,M+8,64,22),d.fillStyle="#f3d191",d.font=`700 11px ${h}`,d.textAlign="center",d.fillText(q.tag,W+D-40,M+23,60),d.fillStyle="#fffdf9",d.font=`600 16px ${h}`,d.fillText(q.label,W+D/2,M+P-14,D-14),d.textAlign="left",d.strokeStyle=v.cardBorder,d.lineWidth=1.5,d.strokeRect(W,M,D,P)}else if(ye.type==="wild"){let q=La(ye,t);G&&(d.globalAlpha=.55,Rt(d,G,W,M,D,P,.5),d.globalAlpha=1),d.fillStyle="#d9b086",d.font=`700 34px ${h}`,d.textAlign="center",d.fillText("✦",W+D/2,M+P/2-6),d.fillStyle="#b9a693",d.font=`600 14px ${h}`,d.fillText(q.sub,W+D/2,M+P/2+24),d.fillStyle="#fffdf9",d.font=`600 16px ${h}`,d.fillText(q.label,W+D/2,M+P-14,D-14),d.textAlign="left",d.strokeStyle=v.cardBorder,d.setLineDash([5,4]),d.lineWidth=1.5,d.strokeRect(W,M,D,P),d.setLineDash([])}else{let q=ye.raw||"",ee=ye.char||ae(q),be=ee?U(ee.name,t):U(q,t),ie=ee?.aff||Zt(q),pe=$e[ie]||$e.unknown,ue=B.has(ee?`char:${ee.id}`:Y(q));if(G&&(d.globalAlpha=.72,Rt(d,G,W,M,D,P,.5),d.globalAlpha=1),ee?.portrait){let ke=await Ge(ee.portrait);ke&&Rt(d,ke,W,M,D,P,.06)}else d.fillStyle="rgba(237,228,215,0.45)",d.font=`700 32px ${h}`,d.textAlign="center",d.fillText(Qe(be),W+D/2,M+P/2),d.textAlign="left";let Te=await Ge(Mt(ee?.star||6));if(Te){let ke=D*(Te.naturalHeight/Te.naturalWidth);d.drawImage(Te,W-4,M+P-ke+4,D+8,ke)}let lt=d.createLinearGradient(0,M+P-86,0,M+P);if(lt.addColorStop(0,"rgba(10,8,7,0)"),lt.addColorStop(1,"rgba(10,8,7,0.9)"),d.fillStyle=lt,d.fillRect(W,M+P-86,D,86),pe.icon){let ke=await Ge(pe.icon);if(ke){let br=30*(ke.naturalHeight/ke.naturalWidth);d.drawImage(ke,W+8,M,30,br)}}ue&&(d.fillStyle=f?"#a83328":"#d4a85a",d.fillRect(W+D-56,M+8,48,22),d.fillStyle=f?"#fff6ee":"#18130d",d.font=`700 12px ${y}`,d.textAlign="center",d.fillText(se,W+D-32,M+23),d.textAlign="left"),d.fillStyle="#fffdf9",Ys(d,be,D-18,17,13,"600",h),d.textAlign="center",d.fillText(be,W+D/2,M+P-14,D-16),d.textAlign="left",d.strokeStyle=ue?v.cardCarryBorder:v.cardBorder,d.lineWidth=ue?3:1.5,d.strokeRect(W,M,D,P)}let V=M+P+12;if(l&&r[X]){let q=Ie(r[X]),ee=50;if(q){let ue=await Ge(ta(q.star)),Te=await Ge(mt(q.id));ue&&d.drawImage(ue,W,V,ee,ee),Te&&d.drawImage(Te,W,V,ee,ee),d.strokeStyle=v.frameOuter,d.lineWidth=1,d.strokeRect(W,V,ee,ee)}let be=Ae(q||r[X],t),ie=q?W+ee+10:W,pe=q?D-ee-10:D;d.fillStyle=v.psyTitle,d.font=`600 14px ${h}`,d.fillText(be,ie,V+21,pe),q&&(d.fillStyle=v.psySub,d.font=`500 12px ${h}`,d.fillText(`${q.star}★ · ${ft(q,t)}`,ie,V+41,pe)),V+=ee+8}else l&&(V+=58);if(p&&c[X]){let q=String(c[X]).trim();q&&(d.fillStyle=v.resBg,d.fillRect(W,V,D,26),d.strokeStyle=v.resBorder,d.lineWidth=1,d.strokeRect(W,V,D,26),d.fillStyle=v.resText,d.font=`600 11px ${$}`,d.fillText(q,W+7,V+17,D-14))}d.restore()}}let _=m-64;d.strokeStyle=v.footLine,d.lineWidth=1,d.setLineDash([6,4]),d.beginPath(),d.moveTo(58,_),d.lineTo(u-58,_),d.stroke(),d.setLineDash([]),d.fillStyle=v.footText,d.font=`500 13px ${$}`,d.fillText(o("posterRecordedAt",{date:e.date||""},t),58,_+28),d.textAlign="right",d.fillText(o("posterCommunityFooter",{},t),u-58,_+28),d.textAlign="left";let T=String(e.title||"record").replace(/[\\/:*?"<>|\s]+/g,"-"),L=e.rank>0?`rank${e.rank}`:"daily",z=n?"-obsidian":"",H=`r1999-${e.mode}-${T}-${L}${z}.png`;try{let B=await new Promise((oe,I)=>{try{b.toBlob(k=>oe(k),"image/png")}catch(k){I(k)}});if(!B)throw new Error("SecurityError");let D=URL.createObjectURL(B),P=document.createElement("a");P.href=D,P.download=H,document.body.appendChild(P),P.click(),P.remove(),setTimeout(()=>URL.revokeObjectURL(D),4e3)}catch(B){throw B?.name==="SecurityError"||/tainted|SecurityError/i.test(String(B?.message||""))?new Error(w("Browser security blocks PNG export on file://. Double-click Start-Offline-Preview.bat to run via local http://localhost and export PNGs.","本地 file:// 协议下浏览器限制画布导出 PNG，请双击 Start-Offline-Preview.bat 通过本地服务打开即可一键保存。",t)):B}}function Go(e){let t=A(),a=Ke.get(e);if(!a)return;ot();let n=a.mode==="mane",r=n?`<div style="display:flex;align-items:center;gap:10px">
         <span class="poster-score">${he(a.score,t)}</span>
         ${Js(a.score,t)}
       </div>`:`<span class="poster-score">${s(Ce(a.rounds,t))}</span>`,c="",l="";try{c=va(a.related_url),c&&(l=new URL(c).hostname.replace(/^www\./,""))}catch{c=""}let p=c?`<div class="poster-evidence-bar has-link">
         <div>
           <strong>${s(o("posterEvidenceHasLink",{},t))}</strong>
           <span>${s(o("posterEvidenceDomain",{host:l},t))}</span>
         </div>
         <a class="copper-btn" href="${s(c)}" target="_blank" rel="noopener noreferrer ugc">${s(o("posterEvidenceOpen",{},t))}</a>
       </div>`:`<div class="poster-evidence-bar">
         <span>${s(o("posterEvidenceNoLink",{},t))}</span>
       </div>`,u=a.psychubes||[],m=a.resonanceCodes||[],b=a.displayTeam&&a.displayTeam.length&&!bn(a.team)?a.displayTeam:(a.team||[]).map(v=>U(v,t)),d=u.some(Boolean)||m.some(Boolean),f=Math.max(b.length,u.length,m.length),h=Array.from({length:Math.min(4,f)},(v,S)=>({idx:S,code:m[S]||"",name:b[S]||o("slotLabel",{n:S+1},t)})).filter(v=>v.code),y=d?`<div class="poster-builds-section">
         <div class="poster-builds-header">
           <div class="poster-builds-heading">${s(o("posterBuildsHeading",{},t))}</div>
           ${h.length>=2?`<button type="button" class="poster-res-copy-all" data-copy-all-res="${s(e)}">${s(o("posterCopyAllRes",{n:h.length},t))}</button>`:""}
         </div>
         <div class="poster-builds-grid">
           ${Array.from({length:Math.min(4,f)},(v,S)=>{let C=u[S]||"",E=m[S]||"";if(!C&&!E)return"";let x=C?Ie(C):null,g=Ae(x||C,t),_=b[S]||o("slotLabel",{n:S+1},t);return`
               <div class="poster-build-card">
                 <div class="poster-build-top">
                   <span class="poster-build-slot">${S+1}</span>
                   <strong class="poster-build-char">${s(_)}</strong>
                 </div>
                 <div class="poster-build-main">
                   ${C?`<div class="poster-build-psy" data-open-psy="${s(x?x.id:C)}" role="button" tabindex="0" style="cursor:pointer">
                          ${cn(C,"in-poster",t)}
                          <div class="poster-psy-info">
                            <strong>${s(g)}</strong>
                            ${x?`<span>${x.star}★ · ${s(ft(x,t))}</span>`:""}
                          </div>
                        </div>`:`<div class="poster-build-psy-empty">${s(o("posterNoPsy",{},t))}</div>`}
                   ${E?`<div class="poster-res-row">
                          <code class="poster-res-code" title="${s(E)}">${s(E)}</code>
                          <button type="button" class="poster-res-copy" data-copy-res-id="${s(e)}" data-copy-res-idx="${S}">${s(o("posterCopyRes",{},t))}</button>
                        </div>`:""}
                 </div>
               </div>`}).join("")}
         </div>
       </div>`:`<div class="poster-builds-empty">${s(o("posterNoBuilds",{},t))}</div>`,$=i.posterTheme==="obsidian";we(`
    <div class="modal-eyebrow">${s(o("posterEyebrow",{},t))}</div>
    <h2>${s(o("posterTitle",{},t))}</h2>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px">
      <p class="modal-subtitle" style="margin:0">${s(o("posterSubtitle",{},t))}</p>
      <div class="poster-theme-toggle" role="group" aria-label="${s(o("posterTitle",{},t))}" style="margin-bottom:0">
        <button type="button" class="${$?"":"active"}" data-poster-theme="parchment" aria-pressed="${!$}">${s(o("posterThemeParchment",{},t))}</button>
        <button type="button" class="${$?"active":""}" data-poster-theme="obsidian" aria-pressed="${$}">${s(o("posterThemeObsidian",{},t))}</button>
      </div>
    </div>
    <div class="poster-card ${a.bossThumb?"has-boss-watermark":""} ${$?"is-obsidian":""}" id="activePosterCard">
      ${a.bossThumb?`<div class="poster-boss-wm" style="background-image:url('${s(a.bossThumb)}')" aria-hidden="true"></div>`:""}
      <div class="poster-head">
        <div>
          <div class="poster-kicker">${s(n?o("posterKickerMane",{},t):o("posterKickerFb",{},t))}</div>
          <h3>${s(a.title)}</h3>
          <div class="poster-sub-row">
            <div class="poster-sub">${s(a.subtitle)}</div>
            ${!n&&a.resonanceTen?`<span class="poster-res10-badge">${s(o("posterRes10Badge",{},t))}</span>`:""}
          </div>
        </div>
        <div class="poster-rank-box">
          <div class="poster-rank-num">${a.rank>0?`#${String(a.rank).padStart(2,"0")}`:s(o("posterDailyLabel",{},t))}</div>
          <div class="poster-rank-label">${s(a.rank>0?o("posterRankLabel",{},t):o("posterDailyLabel",{},t))}</div>
        </div>
      </div>

      <div class="poster-body">
        <div>
          <div style="font-size:11px;opacity:0.72;letter-spacing:0.1em">${s(o("posterInvestigator",{},t))}</div>
          <div class="poster-player is-player-name">${s(a.player)}</div>
          <div style="font-size:12px;opacity:0.82;margin-top:3px">${s(o("mainDpsLabel",{},t))}: ${s(a.carry)}</div>
        </div>
        <div>${r}</div>
      </div>

      ${hn(a.team,a.rawCarry||a.carry,u,t)}
      ${y}

      <div class="poster-foot">
        <span>${s(o("posterRecordedAt",{date:a.date},t))}</span>
        <span>${s(o("posterCommunityFooter",{},t))}</span>
      </div>
    </div>
    ${p}
    <div class="form-actions">
      <button type="button" class="paper-btn" data-export-poster="${s(e)}">${s(o("posterBtnSavePng",{},t))}</button>
      <button type="button" class="outline-btn" data-copy-link="${s(e)}">${s(o("posterBtnCopyLink",{},t))}</button>
      <button type="button" class="outline-btn" data-copy-poster="${s(e)}">${s(o("posterBtnCopyText",{},t))}</button>
      <button type="button" class="ghost-btn" data-action="close-modal">${s(o("posterBtnClose",{},t))}</button>
    </div>`,!0)}function Ko(e,t,a=A()){return Zr.map(n=>{let r=e.filter(c=>c.section===n);return r.length?`<optgroup label="${s(ge(n,a))}">${xe(r.map(c=>[c.id,le(c.name,a)]),t)}</optgroup>`:""}).join("")}function nr(e,t,a=A()){let n=wt(a);return`
    <div class="form-grid">
      <div class="field"><label for="mMap">${s(o("fieldBoss",{},a))} *</label><select id="mMap" name="map_id" required>${Ko(t,e.map_id,a)}</select></div>
      <div class="field"><label for="mDiv">${s(o("fieldDivision",{},a))} *</label><select id="mDiv" name="division">${xe(Object.entries(n),e.division||"zero")}</select></div>
    </div>
    <div class="form-grid">
      <div class="field"><label for="mName">${s(o("fieldPlayerName",{},a))} *</label><input id="mName" name="display_name" required minlength="2" maxlength="32" value="${s(e.display_name||"")}" /></div>
      <div class="field"><label for="mScore">${s(o("fieldScore",{},a))} *</label><input id="mScore" name="score" required inputmode="numeric" placeholder="${s(w("e.g. 30635308","例如 30635308",a))}" value="${s(e.score??"")}" /></div>
    </div>
    ${dn(a)}
    <div class="field"><label for="mLink">${s(o("fieldRelatedUrl",{},a))}</label><input id="mLink" name="related_url" type="url" maxlength="2048" placeholder="${s(o("fieldRelatedUrlPlaceholder",{},a))}" value="${s(e.related_url||"")}" /></div>`}function ir(e,{forEdit:t=!1}={}){let a=A(),n=String(e.get("score")??"").trim().replace(/[,，]/g,""),r=Number(n),c=String(e.get("display_name")??"").trim(),l=String(e.get("division")??"");if(!Ft.includes(l))throw new Error(w("Please choose All P0 or Max Portray.","请选择全 0 塑造或全满塑造。",a));if(c.length<2||c.length>32)throw new Error(o("errPlayerRequired",{},a));if(!/^\d+$/.test(n)||!Number.isSafeInteger(r)||r<1)throw new Error(o("errScoreInvalid",{},a));let p=on(),u={map_id:String(e.get("map_id")),division:l,display_name:c,team:p.team,carry:p.carry,score:r,related_url:va(e.get("related_url"))||null};return t?(u.team_psychubes=p.hasPsychubes?p.psychubes:null,u.team_resonance_codes=p.hasResonance?p.resonanceCodes:null):(p.hasPsychubes&&(u.team_psychubes=p.psychubes),p.hasResonance&&(u.team_resonance_codes=p.resonanceCodes)),u}function rr(e,t,a){let n=t==="mane",r=e.elements.namedItem("proof"),c=e.querySelector(n?"#mScreenshotStatus":"#fbScreenshotStatus"),l=e.querySelector(n?"#mProofPreview":"#fbProofPreview"),p=[],u=0;r.addEventListener("change",async()=>{let m=A(),b=++u;for(e._preparedProof=e._preparedProofPromise=null;p.length;)p.pop()();gt(),es(l);let d=r.files[0];if(c.textContent="",!d?.size)return;if(!tn(d)){c.textContent=o("errProofType",{},m);return}if(d.size>en){c.textContent=w("Screenshot exceeds 30 MB. Resize it first.","截图超过 30 MB，请先裁剪或压缩。",m);return}po(l,d);let f=l.querySelector("img"),h=l.querySelector(".proof-upload-info"),y=document.createElement("button");y.type="button",y.className="text-link-btn",y.textContent=w("Select area and retry","框选重识别",m);let $=()=>e.isConnected&&b===u&&r.files[0]===d,v=new Promise((E,x)=>{let g=()=>f.naturalWidth?E(f):x(new Error(w("Unable to open the screenshot. Please choose another file.","图片无法打开，请换一张截图。",m)));f.complete?g():(f.addEventListener("load",g,{once:!0}),f.addEventListener("error",g,{once:!0}))}),S=an(d,m,v);e._preparedProofPromise={sourceFile:d,promise:S};async function C(E){if(!$()||y.disabled)return;y.disabled=!0,c.textContent=d.size>_i&&!e._preparedProof?w("Compressing and analyzing…","正在压缩和识别截图…",m):w("Reading screenshot…","正在识别截图…",m);let x=Promise.all([v,qr()]).then(([T,L])=>n?L.recognizeManeScreenshot(T,E):L.recognizeFlashbackScreenshot(T,E)),[g,_]=await Promise.allSettled([S,x]);if($()){if(g.status==="rejected"){es(l),c.textContent=g.reason?.message||o("errProofSize",{},m);return}if(e._preparedProof={sourceFile:d,...g.value},g.value.compressed){let T=ki(g.value.finalSize);Pi(l,d,w(`Compressed to ${T}`,`已压缩至 ${T}`,m))}y.disabled=!1,y.isConnected||h.append(y),_.status==="rejected"?c.textContent=w("Recognition failed to run. Retry or fill in manually.","识别未能运行，可点「框选重识别」重试，或手动填写。",m):_.value?(c.textContent=a(_.value,p,m),E&&(c.textContent+=w(" Full image kept for review."," 投稿仍使用整张截图。",m)),gt()):c.textContent=n?w("Select the full result screen with the score and team, or fill in manually.","未认出结算页。请框选含积分和队伍的完整游戏画面，或手动填写。",m):w("Select the full victory screen with stage and rounds, or fill in manually.","未认出通关页。请框选含关卡和回合数的完整胜利画面，或手动填写。",m)}}y.onclick=()=>yn(f,R(m),C),await C(null)})}function or(e,t,a){let n=0,r=0;for(let[c,{character:l,psychube:p}]of e.entries()){if(!l)continue;let u=j.chars.some(m=>St(m).some(b=>Y(b)===Y(l)));!j.chars[c]&&!u&&(j.chars[c]=l,n++,t.push(()=>{j.chars[c]===l&&!j.carries[c]&&!j.psychubes[c]&&!j.resonanceCodes[c]&&(j.chars[c]="")})),p&&j.chars[c]===l&&!j.psychubes[c]&&(j.psychubes[c]=p,r++,t.push(()=>{j.chars[c]===l&&j.psychubes[c]===p&&(j.psychubes[c]="")}))}return w(`Added ${n} arcanists and ${r} psychubes. Check the form before submitting.`,`已补填 ${n} 个角色、${r} 个心相，请核对后提交。`,a)}function Uo(e,t){let a=e.elements.namedItem("map_id"),n=e.elements.namedItem("score"),r=!1,c=!!n.value;a.addEventListener("change",()=>{r=!0}),n.addEventListener("input",()=>{c=!0}),rr(e,"mane",(l,p,u)=>{let m=t.find(h=>h.name.replace("饥谨","饥馑")===l.mapName);if(m&&!r){let h=a.value;a.value=m.id,p.push(()=>{!r&&a.value===m.id&&(a.value=h)})}l.score&&!c&&(n.value=l.score,p.push(()=>{!c&&n.value===l.score&&(n.value="")}));let b=l.score?he(l.score,u):w("Check score","积分待确认",u);if(l.layout==="score-only")return w(`Score only: ${b}. Use the results screen showing the team for review.`,`仅识别到积分 ${b}。请换用包含队伍的完整结算截图，方便审核。`,u);let d=m?le(m.name,u):w("Select boss","请手选首领",u),f=or(l.slots,p,u);return w(`Detected: ${d} · ${b}. ${f}`,`识别结果：${d} · ${b}。${f}`,u)})}function Vo(e){let t=e.elements.namedItem("stage"),a=e.elements.namedItem("rounds"),n=e.elements.namedItem("version"),r=!1,c=a.value!=="";t.addEventListener("change",()=>{r=!0,delete e.dataset.ocrStageNumber}),a.addEventListener("change",()=>{c=!0}),rr(e,"flashback",(l,p,u)=>{let m=Le(n.value).find(h=>h.stage_no===l.stage);if(m&&!r){let h=t.value;t.value=m.id,e.dataset.ocrStageNumber=String(m.stage_no),p.push(()=>{r||(delete e.dataset.ocrStageNumber,[...t.options].some(y=>y.value===h)?t.value=h:t.selectedIndex=0)})}Number.isInteger(l.rounds)&&!c&&(a.value=String(l.rounds),p.push(()=>{c||(a.value="")}));let b=m?Pe(m,u):w("Check stage","关卡待确认",u),d=l.rounds===null?w("Check rounds","回合待确认",u):Ce(l.rounds,u),f=or(l.slots,p,u);return w(`Detected: ${b} · ${d}. ${f}`,`识别结果：${b} · ${d}。${f}`,u)})}function Zs(){let e=A(),t=i.maneMaps.filter(ht);if(!i.connected||!t.length)return Q(o("bossNotOpenYet",{},e));let a=i.profile?.display_name||"";try{a=a||localStorage.getItem("mane-nickname")||""}catch{}let n=Ti("mane");n?Di(n):ua();let r=me()&&i.dataSource==="offline",c=n?.map_id&&t.some(f=>f.id===n.map_id)?n.map_id:i.maneMapId,l=n?.division&&Ft.includes(n.division)?n.division:i.maneDivision,p=n?.display_name||a,u=n?`<div class="draft-restore-bar" id="submitDraftBar"><span>✦ ${s(o("draftRestored",{},e))}</span><button type="button" class="text-link-btn" data-clear-draft="mane">${s(o("clearDraft",{},e))}</button></div>`:"",m=r?`<div class="draft-restore-bar" style="border-left-color:var(--local-teal);border-color:rgba(140,211,200,0.45);background:rgba(68,148,138,0.16)"><span>✦ ${s(o("offlineSubmitNote",{},e))}</span></div>`:"",b=Sa("mane-welcome",e);we(`
    <div class="modal-eyebrow">MANE’S BULLETIN · SUBMIT</div>
    <h2>${s(o("submitManeTitle",{},e))}</h2>
    <div class="modal-subtitle">
      <span class="resonance-tag">✦ ${s(w("Screenshot OCR Ready","已支持图像识别",e))}</span>
      <small class="field-hint" style="display:block;margin-top:6px">${s(o("submitManeSub",{},e))}</small>
    </div>
    ${b}
    ${m}
    ${u}
    <form id="maneSubmitForm">
      <div class="field">
        <label for="mProof">${s(o("fieldProof",{},e))}${r?` (${s(o("slotOptional",{},e))})`:" *"}</label>
        <input id="mProof" name="proof" type="file" accept="image/png,image/jpeg,image/webp" ${r?"":"required"} />
        <span class="field-hint">${s(r?w("Offline Sandbox Mode: screenshot optional; saved locally in your browser. Uploading one still runs OCR preview.","离线沙盒模式：截图选填，投稿保存在本机浏览器中；上传截图仍可体验自动识别。",e):o("fieldProofHint",{},e))}</span>
        <span class="field-hint" id="mScreenshotStatus" role="status"></span>
        <div id="mProofPreview" class="proof-upload-preview" hidden></div>
      </div>
      ${nr({map_id:c,division:l,display_name:p,score:n?.score||"",related_url:n?.related_url||""},t,e)}
      ${za(e)}
      <p class="submit-portray-note">✦ ${s(o("submitPortrayLimitNote",{},e))}</p>
      <div class="form-actions">
        <button type="button" class="ghost-btn" id="clearDraftBtn" data-clear-draft="mane" ${n?"":"hidden"}>${s(o("clearDraft",{},e))}</button>
        <button type="button" class="outline-btn" data-action="close-modal">${s(o("btnCancel",{},e))}</button>
        <button type="submit" class="copper-btn">${s(o("btnSubmitNow",{},e))} →</button>
      </div>
    </form>`,!0);let d=F("#maneSubmitForm");n?.contact&&d?.elements?.namedItem("contact")&&(d.elements.namedItem("contact").value=n.contact),Uo(d,t)}async function Wo(e){let t=A(),a=new FormData(e),n=ir(a),r=a.get("proof"),c=!!(r&&r.size>0),l=null;if(c&&(e._preparedProof?.sourceFile===r?l=e._preparedProof:e._preparedProofPromise?.sourceFile===r?(l={sourceFile:r,...await e._preparedProofPromise.promise},e._preparedProof=l):(l={sourceFile:r,...await an(r,t)},e._preparedProof=l)),me()&&i.dataSource==="offline"){let d=new Date().toISOString(),f=`local-${Qa()}`,h={id:f,player_id:"local-sandbox",map_id:n.map_id,division:n.division,display_name:n.display_name,team:n.team,carry:n.carry,score:n.score,related_url:n.related_url,team_psychubes:n.team_psychubes||null,team_resonance_codes:n.team_resonance_codes||null,status:"approved",isLocal:!0,created_at:d,approved_at:d},y=ga();y.mane.unshift(h),ln(y);try{localStorage.setItem("mane-nickname",n.display_name)}catch{}ma("mane"),Ye();let $=i.maneMaps.find(S=>S.id===n.map_id);i.mode="mane",i.manePage="scores",$&&(i.maneSection=$.section),i.maneMapId=n.map_id,i.maneDivision=n.division,i.maneCarry="",i.maneAfflatus="",i.maneQuery="";let v=`mane-${f}`;i.highlightRecordId=v,qe=v,Me(),O(),Q(o("offlineSubmitSuccess",{},t));return}if(!c||!l)throw new Error(o("errProofRequired",{},t));await jt();let p=i.session||(await J(N.auth.signInAnonymously())).session;if(!p)throw new Error(w("Could not start submission session. Please retry.","建立投稿会话失败，请重试。",t));let m=`${p.user.id}/${Qa()}.${da[l.mime]}`,b=N.storage.from("mane-proofs");await J(b.upload(m,l.uploadFile,{contentType:l.mime}));try{await J(N.rpc("submit_mane_result",{p_record:{...n,evidence_path:m},p_contact:String(a.get("contact")??"").trim()||null}))}catch(d){throw await b.remove([m]),Ya(d)?new Error(w("Live database has not enabled Psychube/Resonance columns yet. Clear builds or ask an admin to run the migration.","线上数据库尚未添加心相/共鸣码存储列：请联系站长运行配套迁移 SQL，或暂时清空心相与共鸣码后再提交。",t)):d}i.session=p,i.user=p.user;try{localStorage.setItem("mane-nickname",n.display_name)}catch{}ma("mane"),Me(),Q(o("toastSubmitted",{},t))}function lr(e,t=!1,a=A()){return`<label class="resonance-choice"${e==="zero"?"":" hidden"}>
    <input name="resonanceTen" type="checkbox"${e==="zero"?"":" disabled"}${t&&e==="zero"?" checked":""}>
    ${s(o("fieldRes10Check",{},a))}</label>`}function qo(e,t=A()){return Le(e).map(a=>`<option value="${s(a.id)}"${a.id===i.fbStageId?" selected":""}>${s(Pe(a,t))}</option>`).join("")}function as(){let e=A();if(!i.connected||!i.fbStages.length||Va)return;let t=i.fbVersions.filter(zt);if(!t.length){Q(w("No cycle is currently open for submissions.","当前暂无已开放投稿的期次。",e),"error");return}let a=me()&&i.dataSource==="offline";if(!a&&!i.user){we(`
      <div class="modal-eyebrow">GUEST PROFILE</div>
      <h2>${s(w("Set Public Timekeeper Name","设置公开展示昵称",e))}</h2>
      <p class="modal-subtitle">${s(w("Your name will appear publicly on Focused Flashback boards and Hall of Fame.","昵称将公开显示于焦点闪回榜单与荣誉殿堂，同一浏览器会保留您的投稿身份。",e))}</p>
      <form id="fbGuestForm">
        <div class="field">
          <label for="fbGuestName">${s(o("fieldPlayerName",{},e))} *</label>
          <input id="fbGuestName" name="name" required minlength="2" maxlength="24" autocomplete="nickname" />
        </div>
        <div class="form-actions">
          <button type="button" class="outline-btn" data-action="close-modal">${s(o("btnCancel",{},e))}</button>
          <button type="submit" class="copper-btn">${s(w("Continue →","继续投稿 →",e))}</button>
        </div>
      </form>`);return}if(!a&&!i.profile){cr(!0);return}let n=Ti("flashback");n?Di(n):ua();let r=i.profile?.display_name||"";try{r=r||localStorage.getItem("mane-nickname")||""}catch{}let c=n?.nickname||r,l=n?.version&&t.some(C=>C.id===n.version)?n.version:t.some(C=>C.id===i.fbVersionId)?i.fbVersionId:t[0].id,p=Le(l),u=n?.stage&&p.some(C=>C.id===n.stage)?n.stage:p.some(C=>C.id===i.fbStageId)?i.fbStageId:p[0]?.id||"",m=n?.group&&Ft.includes(n.group)?n.group:i.fbGroup,b=n&&/^[0-6]$/.test(String(n.rounds??""))?String(n.rounds):"",d=wt(e),f=i.fbVersions.filter(C=>!zt(C)&&C.opens_at),h=f.length?`<div class="draft-restore-bar"><span>✦ ${s(w(`${Ee(f[0],e)} opens for submissions on ${ve(f[0].opens_at,e)}.`,`${Ee(f[0],e)} 将于 ${ve(f[0].opens_at,e)} 自动开放投稿。`,e))}</span></div>`:"",y=n?`<div class="draft-restore-bar" id="submitDraftBar"><span>✦ ${s(o("draftRestored",{},e))}</span><button type="button" class="text-link-btn" data-clear-draft="flashback">${s(o("clearDraft",{},e))}</button></div>`:"",$=a?`<div class="draft-restore-bar" style="border-left-color:var(--local-teal);border-color:rgba(140,211,200,0.45);background:rgba(68,148,138,0.16)"><span>✦ ${s(o("offlineSubmitNote",{},e))}</span></div>`:"",v=Sa("fb-submit",e);we(`
    <div class="modal-eyebrow">FLASHBACK ARCHIVE · SUBMIT</div>
    <h2>${s(o("submitFbTitle",{},e))}</h2>
    <div class="modal-subtitle">
      <span class="resonance-tag">✦ ${s(w("Screenshot OCR Ready","已支持图像识别",e))}</span>
      <small class="field-hint" style="display:block;margin-top:6px">${s(o("submitFbSub",{},e))}</small>
    </div>
    ${v}
    ${h}
    ${$}
    ${y}
    <form id="fbSubmitForm">
      <div class="field">
        <label for="fbFormProof">${s(o("fieldProof",{},e))}${a?` (${s(o("slotOptional",{},e))})`:" *"}</label>
        <input id="fbFormProof" name="proof" type="file" accept="image/png,image/jpeg,image/webp" ${a?"":"required"} />
        <span class="field-hint">${s(a?w("Offline Sandbox Mode: screenshot optional; saved locally in your browser. Uploading one still runs OCR preview.","离线沙盒模式：截图选填，投稿保存在本机浏览器中；上传截图仍可体验自动识别。",e):o("fieldProofHint",{},e))}</span>
        <span class="field-hint" id="fbScreenshotStatus" role="status"></span>
        <div id="fbProofPreview" class="proof-upload-preview" hidden></div>
      </div>
      <div class="form-grid">
        <div class="field"><label for="fbNick">${s(o("fieldPlayerName",{},e))} *</label><input id="fbNick" name="nickname" ${a?'required minlength="2" maxlength="24"':"readonly"} value="${s(c)}" /></div>
        <div class="field"><label for="fbFormVersion">${s(o("fieldVersion",{},e))} *</label><select id="fbFormVersion" name="version">${xe(t.map(C=>[C.id,Ee(C,e)]),l)}</select></div>
      </div>
      <div class="form-grid">
        <div class="field"><label for="fbFormStage">${s(o("fieldStage",{},e))} *</label><select id="fbFormStage" name="stage">${xe(p.map(C=>[C.id,Pe(C,e)]),u)}</select></div>
        <div class="field"><label for="fbFormGroup">${s(o("fieldDivision",{},e))} *</label><select id="fbFormGroup" name="group">${xe(Object.entries(d),m)}</select></div>
      </div>
      <div class="field"><label for="fbFormRounds">${s(o("fieldRounds",{},e))} *</label><select id="fbFormRounds" name="rounds" required><option value="">${s(w("Select rounds (0–6)","请选择回合数",e))}</option>${Array.from({length:7},(C,E)=>`<option value="${E}"${b===String(E)?" selected":""}>${s(o("roundsFull",{n:E},e))}</option>`).join("")}</select></div>
      ${lr(m,!!n?.resonanceTen,e)}
      ${dn(e)}
      <div class="field">
        <label for="fbFormLink">${s(o("fieldRelatedUrl",{},e))}</label>
        <input id="fbFormLink" name="relatedUrl" type="url" maxlength="2048" placeholder="${s(o("fieldRelatedUrlPlaceholder",{},e))}" value="${s(n?.relatedUrl||"")}" />
      </div>
      ${za(e)}
      <p class="submit-portray-note">✦ ${s(o("submitPortrayLimitNote",{},e))}</p>
      <div class="form-actions">
        <button type="button" class="ghost-btn" id="clearDraftBtn" data-clear-draft="flashback" ${n?"":"hidden"}>${s(o("clearDraft",{},e))}</button>
        <button type="button" class="outline-btn" data-action="close-modal">${s(o("btnCancel",{},e))}</button>
        <button type="submit" class="copper-btn">${s(o("btnSubmitNow",{},e))} →</button>
      </div>
    </form>`,!0);let S=F("#fbSubmitForm");n?.contact&&S?.elements?.namedItem("contact")&&(S.elements.namedItem("contact").value=n.contact),Vo(S)}async function Yo(e){let t=A(),a=new FormData(e),n=String(a.get("nickname")??"").trim(),r=String(a.get("rounds")??""),c=Number(r),l=a.get("proof"),p=!!(l&&l.size>0),u=String(a.get("version")),m=String(a.get("stage")),b=String(a.get("group"));if(n.length<2||n.length>24)throw new Error(o("errPlayerRequired",{},t));if(!/^[0-6]$/.test(r))throw new Error(o("errRoundsInvalid",{},t));let d=i.fbVersions.find(C=>C.id===u);if(!zt(d))throw new Error(w(`This cycle opens on ${ve(d?.opens_at,t)}.`,`该期次将于 ${ve(d?.opens_at,t)} 自动开放投稿。`,t));if(!i.fbStages.some(C=>C.id===m&&C.version_id===u))throw new Error(w("Selected cycle and stage do not match.","所选版本与关卡不匹配。",t));let f=on(),h=va(a.get("relatedUrl"))||null,y=null;if(p&&(e._preparedProof?.sourceFile===l?y=e._preparedProof:e._preparedProofPromise?.sourceFile===l?(y={sourceFile:l,...await e._preparedProofPromise.promise},e._preparedProof=y):(y={sourceFile:l,...await an(l,t)},e._preparedProof=y)),me()&&i.dataSource==="offline"){let C=new Date().toISOString(),E=`local-${Qa()}`,x=i.fbStages.find(z=>z.id===m),g=i.fbVersions.find(z=>z.id===u),_={id:E,player_id:`local-player:${de(n)}`,stage_id:m,group_code:b,team:f.team,team_key:na(f.team),carry_name:f.carry,rounds:c,created_at:C,display_name:n,stage_no:x?.stage_no||1,stage_name:x?.name||"",version_id:u,version_name:g?.label||"",related_url:h,resonance_ten:b==="zero"&&a.has("resonanceTen"),team_psychubes:f.hasPsychubes?f.psychubes:null,team_resonance_codes:f.hasResonance?f.resonanceCodes:null,status:"approved",isLocal:!0},T=ga();T.flashback.unshift(_),ln(T);try{localStorage.setItem("mane-nickname",n)}catch{}ma("flashback"),Ye(),i.mode="flashback",i.fbPage="leaderboard",i.fbVersionId=u,i.fbStageId=m,i.fbGroup=b,i.fbResonanceOnly=!1,i.fbCarry="",i.fbAfflatus="",i.fbQuery="";let L=`fb-${E}`;i.highlightRecordId=L,qe=L,Me(),O(),Q(o("offlineSubmitSuccess",{},t));return}if(!p||!y)throw new Error(o("errProofRequired",{},t));await jt();let $=await J(N.rpc("flashback_existing_lineup",{p_stage_id:m,p_group_code:b,p_team:f.team,p_rounds:c}));if($?.length){let{matched_team:C,incumbent_rounds:E}=$[0],x=(C||[]).map(g=>U(g,t)).join(R(t)?", ":"、");throw new Error(w(`This lineup already exists: ${x} (${E}R). Submit fewer rounds or adjust the lineup.`,`已有该队伍：${x}（${E} 回合）。请减少回合，或调整阵容。`,t))}let v=`${i.user.id}/${Qa()}.${da[y.mime]}`;await J(N.storage.from("proofs").upload(v,y.uploadFile,{contentType:y.mime,upsert:!1}));let S={stage_id:m,group_code:b,team:f.team,carry_name:f.carry,rounds:c,evidence_path:v,related_url:h,resonance_ten:b==="zero"&&a.has("resonanceTen")};f.hasPsychubes&&(S.team_psychubes=f.psychubes),f.hasResonance&&(S.team_resonance_codes=f.resonanceCodes);try{await J(N.rpc("submit_flashback_result",{p_record:S,p_contact:String(a.get("contact")??"").trim()||null}))}catch(C){throw await N.storage.from("proofs").remove([v]),Ya(C)?new Error(w("Live database has not enabled Psychube/Resonance columns yet. Clear builds or ask an admin to run the migration.","线上数据库尚未添加心相/共鸣码存储列：请联系站长运行配套迁移 SQL，或暂时清空心相与共鸣码后再提交。",t)):C}ma("flashback"),Me(),await it(),Q(o("toastSubmitted",{},t))}async function Zo(){let e=A(),t=ar(),{division:a,map:n}=i.maneDaily,r=n?i.maneMaps.filter(l=>l.id===n):i.maneMaps,c=Ks(i.maneDailyScores,{date:t,division:a,mapIds:n?[n]:[]});await Vs({date:t,divisions:a?[a]:Ft,maps:r.length?r:i.maneMaps,dailyRows:c,totals:i.maneTotals,currentMaps:i.manePage==="totals"&&i.maneTotalSection==="new"?zi():null,divisionLabels:wt(e),sectionLabels:sn(e),lang:e}),Q(w("Excel workbook exported.","Excel 表格已导出。",e))}async function Jo(e=i.mode){let t=A(),a=e==="flashback",n=me()&&i.dataSource==="offline",r=n?ga():null,c=n?a?r.flashback:r.mane:null,l=n?o("mySubOffline",{},t):w("Guest submissions are linked to this browser session — check back here for review status and moderator notes.","使用昵称投稿后，请在原浏览器查看审核进度与管理员回复。",t);we(`<div class="moderation-tabs modal-top-tabs" role="group" aria-label="${s(o("modeSwitcherAria",{},t))}">
    <button class="outline-btn ${a?"":"selected"}" type="button" data-progress-board="mane">${s(o("modeMane",{},t))}</button>
    <button class="outline-btn ${a?"selected":""}" type="button" data-progress-board="flashback">${s(o("modeFlashback",{},t))}</button>
  </div><section id="progressPanel"></section><p class="field-hint">${s(l)}</p>`,!0);let p=F("#progressPanel");if(!p)return;let u=n?null:N;if(!n&&!u){p.innerHTML=`<div class="section-header"><div><h2>${s(o("mySubTitle",{},t))}</h2><p class="section-subtitle">${s(o("statusSyncing",{},t))}</p></div></div><p class="empty-note">${s(o("emptyTitleLoading",{},t))}</p>`;try{u=await jt(),await Ot()}catch(m){if(!p.isConnected)return;p.innerHTML=`<div class="section-header"><div><h2>${s(o("mySubTitle",{},t))}</h2></div></div><div class="empty-state"><h3>${s(w("Unable to reach live server","暂时无法连接实时服务器",t))}</h3><p>${s(m?.message||o("offlineSyncFail",{},t))}</p><div class="form-actions"><button type="button" class="outline-btn" data-progress-board="${s(e)}">${s(w("Retry ↻","重试 ↻",t))}</button></div></div>`;return}if(!p.isConnected)return}ti(p,{client:u,ownerId:n?null:i.user?.id,table:a?"submissions":"mane_entries",columns:a?"stage_id,group_code,carry_name,rounds,team,resonance_ten":"map_id,division,carry,score,team",offlineRows:c,onClearOffline:n?()=>(ao(a?"flashback":"mane"),Ye(),O(),Q(o("offlineClearedToast",{},t)),[]):null,lang:t,describe(m){let b=m.display_name?`${m.display_name} · `:"";if(!a){let h=i.maneMaps.find($=>$.id===m.map_id);return{title:h?le(h.name,t):w("Hidden Boss","已隐藏地图",t),summary:`${b}${ne(m.division,t)} · ${o("mainDpsLabel",{},t)}: ${_e(m.carry,t)} · ${he(m.score,t)}`}}let d=i.fbStages.find(h=>h.id===m.stage_id);return{title:d?Pe(d,t):w("Hidden Stage","已隐藏关卡",t),summary:`${b}${ne(m.group_code,t)}${m.resonance_ten?` · ${o("res10Badge",{},t)}`:""} · ${o("mainDpsLabel",{},t)}: ${_e(m.carry_name,t)} · ${o("roundsFull",{n:m.rounds},t)}`}}})}function $i(){let e=A();we(`
    <div class="modal-eyebrow">ADMIN AUTHENTICATION</div>
    <h2>${s(o("loginTitle",{},e))}</h2>
    <p class="modal-subtitle">${s(o("loginSub",{},e))}</p>
    <form id="adminLoginForm">
      <div class="field">
        <label for="adminEmail">${s(o("loginEmail",{},e))} *</label>
        <input id="adminEmail" name="email" type="email" required autocomplete="email" />
      </div>
      <span class="field-hint">${s(w("A one-time magic sign-in link will be sent to your authorized moderator email.","收到邮件后，请在同一浏览器内打开一次性登录链接并返回本页。",e))}</span>
      <div class="form-actions">
        <button type="button" class="outline-btn" data-action="close-modal">${s(o("btnCancel",{},e))}</button>
        <button type="submit" class="copper-btn">${s(o("loginBtn",{},e))}</button>
      </div>
    </form>`)}function cr(e=!1){let t=A();we(`
    <div class="modal-eyebrow">ACCOUNT &amp; PROFILE</div>
    <h2>${s(o("profileTitle",{},t))}</h2>
    <form id="profileForm" data-for-fb="${e}">
      <div class="field">
        <label for="profileNick">${s(o("profileDisplayName",{},t))}</label>
        <input id="profileNick" name="name" required minlength="2" maxlength="24" value="${s(i.profile?.display_name||"")}" />
      </div>
      <div class="form-actions">
        ${i.user?.is_anonymous?`<button type="button" class="outline-btn" data-action="open-login">${s(o("btnAdminLogin",{},t))}</button>`:`<button type="button" class="outline-btn" data-action="logout">${s(o("logoutBtn",{},t))}</button>`}
        ${i.isAdmin?`<button type="button" class="outline-btn" data-action="open-admin">${s(o("btnAdmin",{},t))}</button>`:""}
        <button type="submit" class="copper-btn">${s(o("profileSave",{},t))}</button>
      </div>
    </form>`)}function dr(e,t=A()){let{psychubes:a,resonanceCodes:n}=Ve(e);if(!a.some(Boolean)&&!n.some(Boolean))return"";let r=(e.team||[]).map((c,l)=>{let p=a[l]||"",u=n[l]||"";if(!p&&!u)return"";let m=U(c,t),b=p?Ae(p,t):"";return`${s(m)}: ${b?`${s(o("buildTagPsy",{},t))} [${s(b)}]`:""}${b&&u?" · ":""}${u?`${s(o("buildTagRes",{},t))} ${s(u)}`:""}`}).filter(Boolean);return r.length?`<br/>${s(w("Builds","配装",t))}: ${r.join(" | ")}`:""}var Xo={mane:{tab:"",name:"",location:"",division:"",page:0},flashback:{tab:"",name:"",location:"",division:"",page:0}},pr=new WeakMap;async function ur(e,t,a,n,r,c,l){let p=A();if(!e?.isConnected)return;let u=Xo[t];u.tab!==a&&(u.tab=a,u.page=0),r.some(([,d])=>d.some(([f])=>f===u.location))||(u.location=""),e.insertAdjacentHTML("beforebegin",ai(u,n,r,p));let m=0;async function b(d=!1){let f=++m;d||(e.textContent=o("emptyTitleLoading",{},p));try{let h=await c(u);if(!e.isConnected||f!==m)return;if(!h.length&&u.page>0)return u.page--,b(d);e.innerHTML=l(h.slice(0,Tt))+ni(u.page,h.length>Tt,p)}catch(h){e.isConnected&&f===m&&(e.textContent=`${w("Load failed","读取失败",p)}: ${h.message}`)}}pr.set(e,{tab:a,load:b}),si(e.previousElementSibling,e,u,b),await b()}async function st(e,t,a,n,{changedRankings:r=!1,card:c=null}={}){if(r&&nt.add(t),Q(n),!e?.isConnected){rs();return}let l=pr.get(e.querySelector("#adminList"));l?.tab===a?(c?.remove(),await l.load(!0)):t==="mane"?await la(a):await It(a)}async function Qo(e){let t=A(),a=e.closest(".review-card"),n=a?.querySelector(".review-proof");if(!n)return;let r=n.querySelector(".review-proof-status"),c=e.dataset.proofSize==="original",l=c?"original":"preview";if(n.dataset.proofSize===l)return;let p=e.dataset.maneProof?"mane":"flashback",u=e.dataset.maneProof||e.dataset.fbProof,m=a.querySelectorAll("[data-mane-proof], [data-fb-proof]");if(![...m].some(b=>b.disabled)){m.forEach(b=>{b.disabled=!0}),r.textContent=c?w("Loading original image…","正在读取原图…",t):w("Generating preview…","正在生成截图预览…",t);try{let b;if(c){let f=p==="mane"?"mane_entries":"submissions",h=p==="mane"?"mane-proofs":"proofs",y=await J(N.from(f).select("evidence_path").eq("id",u).single());b=await J(N.storage.from(h).download(y.evidence_path))}else b=await J(N.functions.invoke("moderation-proof-preview",{body:{board:p,id:u},region:"ap-northeast-1",timeout:15e3})),b instanceof Blob&&(b=new Blob([b],{type:"image/jpeg"}));let d=await Ii(b);if(!n.isConnected)return;d.alt=c?w("Original proof screenshot","审核截图原图",t):w("Proof preview","审核截图预览",t),d.className="proof-img",n.querySelector(".review-proof-image").replaceChildren(d),n.dataset.proofSize=l,r.textContent=c?w("Showing original image.","正在显示原图。",t):w("Showing compressed preview.","正在显示压缩预览。",t)}catch{n.isConnected&&(r.textContent=c?w("Failed to load original screenshot.","原图读取失败，截图可能已过期。",t):w("Preview unavailable; try View Original.","预览暂不可用，可选择「查看原图」。",t))}finally{m.forEach(b=>{b.disabled=!1})}}}function mr(e,t,a,n=A()){if(!a)return"";let r=e==="mane"?"data-mane-proof":"data-fb-proof";return`
    <div class="review-proof">
      <span class="review-proof-status" role="status"></span>
      <div class="review-proof-image"></div>
    </div>
    <div class="review-actions">
      <button type="button" class="outline-btn" ${r}="${s(t)}">${s(w("Preview Proof","查看截图预览",n))}</button>
      <button type="button" class="text-link-btn" ${r}="${s(t)}" data-proof-size="original">${s(w("View Original","查看原图",n))}</button>
    </div>`}function el(e){let t=A();if(!i.isAdmin)return Q(w("Admin access required.","仅管理员可导出成绩。",t));let a=new Map;for(let n of i.maneMaps){let r=`${n.edition} · ${ge(n.section,t)}`;a.has(r)||a.set(r,[]),a.get(r).push(n)}we(`
    <div class="modal-eyebrow">MANE’S BULLETIN · EXPORT</div>
    <h2>${s(o("adminExportExcel",{},t))}</h2>
    <form id="maneExportForm">
      <fieldset style="border:1px solid var(--line-hair);margin:0 0 12px;min-width:0">
        <legend>${s(w("Sheets","导出内容",t))}</legend>
        <div style="display:flex;flex-wrap:wrap;gap:12px">
          <label><input type="checkbox" name="sheet" value="daily" checked> ${s(o("navDaily",{},t))}</label>
          <label><input type="checkbox" name="sheet" value="totals" checked> ${s(o("navTotals",{},t))}</label>
        </div>
      </fieldset>
      <div class="form-grid">
        <div class="field"><label for="maneExportDivision">${s(o("fieldDivision",{},t))}</label>
          <select id="maneExportDivision" name="division">${xe([["",o("dailyAllDivisions",{},t)],...Object.entries(wt(t))],"")}</select>
        </div>
        <div class="field"><label for="maneExportScope">${s(o("navTotals",{},t))}</label>
          <select id="maneExportScope" name="totalScope">
            <option value="current">${s(o("currentThree",{},t))}</option>
            <option value="custom">${s(w("Selected bosses by edition","按下方所选地图分区、分版本统计",t))}</option>
          </select>
        </div>
      </div>
      <fieldset style="border:1px solid var(--line-hair);margin:0 0 12px;min-width:0">
        <legend>${s(w("Bosses for daily scores and custom totals","每日新分与自选总分的地图",t))}</legend>
        <div class="form-actions" style="justify-content:flex-start;margin:6px 0">
          <button type="button" class="outline-btn" data-mane-export-maps="all">${s(o("afflatusAll",{},t))}</button>
          <button type="button" class="outline-btn" data-mane-export-maps="none">${s(o("resetFilter",{},t))}</button>
        </div>
        <div style="max-height:190px;overflow:auto">
          ${[...a].map(([n,r])=>`<div>
            <strong class="field-hint">${s(n)}</strong>
            ${r.map(c=>`<label style="display:flex;align-items:center;gap:8px">
              <input type="checkbox" name="map" value="${s(c.id)}" checked> ${s(le(c.name,t))}
            </label>`).join("")}
          </div>`).join("")}
        </div>
      </fieldset>
      <div class="form-actions">
        <button type="button" class="outline-btn" data-mane-admin="${s(e)}">${s(o("btnCancel",{},t))}</button>
        <button type="submit" class="copper-btn">${s(o("btnExportExcel",{},t))}</button>
      </div>
    </form>`,!0)}async function tl(e){let t=A();if(!i.isAdmin)throw new Error(w("Admin access required.","仅管理员可导出成绩。",t));let a=new FormData(e),n=new Set(a.getAll("sheet")),r=new Set(a.getAll("map")),c=i.maneMaps.filter(f=>r.has(f.id));if(!n.size)throw new Error(w("Select at least one sheet.","请至少选择一种导出内容。",t));let l=n.has("totals")&&a.get("totalScope")==="current";if(!c.length&&(n.has("daily")||!l))throw new Error(w("Select at least one boss.","请至少选择一个关卡。",t));let p=a.get("division");if(p&&!Ft.includes(p))throw new Error(w("Invalid division.","筛选条件无效。",t));let u=Dt(),[m,b,d]=await Promise.all([n.has("daily")?tr({date:u,division:p,mapIds:c.map(f=>f.id)}):null,n.has("totals")?fo("mane_carry_total_leaderboard",["section","edition","division","carry_key"]):null,l?fn():null]);!e.isConnected||!i.isAdmin||await Vs({date:u,divisions:p?[p]:Ft,maps:c,dailyRows:m,totals:b,currentMaps:d?.map(f=>i.maneMaps.find(h=>h.id===f)),divisionLabels:wt(t),sectionLabels:sn(t),lang:t,canDownload:()=>e.isConnected&&i.isAdmin})}async function la(e="pending"){let t=A();if(!i.isAdmin||!N)return Q(w("Admin access required.","仅管理员可访问审核后台。",t));we(`
    <div class="modal-eyebrow">MODERATION · ${s(o("modeMane",{},t))}</div>
    <h2>${s(o("adminTitle",{},t))}</h2>
    <div class="moderation-tabs">
      ${Jr.map(n=>`<button type="button" class="outline-btn ${n===e?"selected":""}" data-mane-admin="${n}">${s(bs(n,t))}</button>`).join("")}
      <button type="button" class="outline-btn" data-mane-export="${s(e)}">${s(o("adminExportExcel",{},t))}</button>
      <button type="button" class="outline-btn" data-action="mane-maps-admin">${s(o("adminMapsManage",{},t))}</button>
      <button type="button" class="ghost-btn" data-action="fb-admin-open">${s(o("modeFlashback",{},t))} ⇄</button>
    </div>
    <div id="adminList"><p class="modal-subtitle">${s(o("emptyTitleLoading",{},t))}</p></div>`,!0);let a=F("#adminList");try{let n=await J(N.from("mane_maps").select("id,name,section,edition,active").order("edition",{ascending:!1}).order("position")),r=new Map;for(let p of n){let u=`${p.edition} · ${ge(p.section,t)}`;r.has(u)||r.set(u,[]);let m=le(p.name,t);r.get(u).push([p.id,p.active?m:`${m} (${w("Hidden","隐藏",t)})`])}let c=p=>J(Is(N.from("mane_entries").select("*,submission_contacts(contact)").eq("status",e).is("archived_at",null),p,"map_id","division")),l=R(t)?", ":"、";await ur(a,"mane",e,o("fieldBoss",{},t),[...r],c,p=>p.length?p.map(u=>{let m=n.find(b=>b.id===u.map_id);return`
            <article class="review-card" data-entry="${s(u.id)}" data-revision="${s(u.updated_at)}" data-status="${s(e)}">
              <div class="review-top">
                <strong>${s(u.display_name)}</strong>
                <span class="score-value" style="font-size:16px">${he(u.score,t)}</span>
              </div>
              <div class="review-meta">
                ${s(m?le(m.name,t):w("Hidden Boss","已隐藏地图",t))} · ${s(ne(u.division,t))} · ${s(ve(u.created_at,t))}<br/>
                ${s(o("mainDpsLabel",{},t))}: ${s(_e(u.carry,t))} | ${s(o("colLineup",{},t))}: ${s((u.team||[]).map(b=>U(b,t)).join(l))}
                ${dr(u,t)}
                ${u.review_note?`<br/>${s(w("Note","备注",t))}: ${s(u.review_note)}`:""}
              </div>
              ${Rs(u.submission_contacts,t)}${$a(u.related_url,o("relatedLink",{},t))}
              ${mr("mane",u.id,u.evidence_path,t)}
              <div class="review-actions">
                <button type="button" class="outline-btn" data-mane-edit="${s(u.id)}">${s(o("adminEdit",{},t))}</button>
                ${e==="pending"?`<button type="button" class="approve-btn" data-mane-decision="approved">✓ ${s(o("adminApprove",{},t))}</button><button type="button" class="danger-btn" data-mane-decision="rejected">× ${s(o("adminReject",{},t))}</button>`:""}
                ${e==="approved"?`<button type="button" class="danger-btn" data-mane-decision="removed">${s(o("adminDelete",{},t))}</button>`:""}
                ${e==="rejected"?`<button type="button" class="approve-btn" data-action="mane-reopen">${s(w("Reopen","退回待审核",t))}</button><button type="button" class="danger-btn" data-action="mane-delete-rejected">${s(o("adminDelete",{},t))}</button>`:""}
              </div>
            </article>`}).join(""):`<div class="empty-state"><h3>${s(o("emptyTitleEmpty",{},t))}</h3></div>`)}catch(n){a?.isConnected&&(a.innerHTML=`<p class="modal-subtitle">${s(n.message)}</p>`)}}function al(e,t,a){let n=e.filter(r=>r.active).map(r=>[r.id,`${le(r.name,a)} · ${r.edition} · ${ge(r.section,a)}`]);return`<form id="maneTotalMapsForm" class="review-card">
    <h3 style="margin:0 0 6px">${s(w("Current three bosses","总分榜选图",a))}</h3>
    <p class="review-meta">${s(w("Choose three distinct visible bosses from any version. Saving updates both divisions and keeps all individual records.","从显示中的地图任选三张，可跨版本、跨分区。保存后两个塑造组一起换榜，单图成绩保留。",a))}</p>
    <div class="form-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr))">
      ${mn.map((r,c)=>`<div class="field">
        <label for="total-${r}">${s(w(`Boss ${c+1}`,`第 ${c+1} 张图`,a))}</label>
        <select required id="total-${r}" name="${r}" data-original="${s(t[c])}">
          ${xe([["",w("Select boss","选择地图",a)],...n],t[c])}
        </select>
      </div>`).join("")}
    </div>
    <div class="form-actions" style="margin-top:0">
      <button type="submit" class="copper-btn">${s(w("Save current bosses","保存总分榜选图",a))}</button>
    </div>
  </form>`}async function sl(e){let t=mn.map(l=>e.elements.namedItem(l)),a=t.map(l=>l.value);if(a.some(l=>!l)||new Set(a).size!==3)throw new Error(w("Select three different bosses.","请选择三张不同的地图。"));let n=Object.fromEntries(t.map(l=>[l.name,l.dataset.original])),r=Object.fromEntries(t.map(l=>[l.name,l.value])),c;try{c=await J(N.from("mane_total_maps").update(r).match(n).select("map_1,map_2,map_3"))}catch(l){throw l.code==="23503"?new Error(w("A boss has been hidden. Reopen Manage Bosses.","有地图已被隐藏，请重新打开地图管理。")):l}if(!c.length)throw new Error(w("Selection changed. Reopen Manage Bosses.","选图已被其他管理员修改，请重新打开地图管理。"));await Be.get("maneTotals")?.catch(()=>{}),i.maneTotalMapIds=a,i.maneTotalSection="new",Se.maneTotals=!1,e.isConnected&&Me(),O(),await it(),Q(w("Current bosses saved for both divisions.","总分榜选图已保存，两个塑造组均已更新。"))}async function Xs(){let e=A();if(!i.isAdmin||!N)return;let[t,a]=await Promise.all([J(N.from("mane_maps").select("*").order("edition",{ascending:!1}).order("position")),fn()]);we(`
    <div class="modal-eyebrow">MANE MAPS</div>
    <h2>${s(o("adminMapsManage",{},e))}</h2>
    <div class="moderation-tabs"><button type="button" class="outline-btn" data-mane-admin="pending">← ${s(o("btnCancel",{},e))}</button></div>
    ${al(t,a,e)}
    <form id="maneMapForm" style="margin-bottom:18px">
      <div class="form-grid">
        <div class="field"><label for="mmName">${s(o("fieldBoss",{},e))} *</label><input id="mmName" name="name" required maxlength="60" /></div>
        <div class="field"><label for="mmEd">${s(o("fieldVersion",{},e))} *</label><input id="mmEd" name="edition" required maxlength="30" value="${s(t[0]?.edition||"4.1")}" /></div>
        <div class="field"><label for="mmSec">${s(o("sectionLabel",{},e))}</label><select id="mmSec" name="section">${xe(Object.entries(sn(e)),"new")}</select></div>
        <div class="field"><label for="mmPos">${s(w("Order","排序值",e))}</label><input id="mmPos" name="position" type="number" min="1" value="100" required /></div>
      </div>
      <div class="form-actions"><button type="submit" class="copper-btn">${s(w("Add Boss","新增首领地图",e))}</button></div>
    </form>
    ${t.map(n=>`
      <article class="review-card" style="display:flex;align-items:center;justify-content:space-between;gap:12px">
        <div>
          <strong>${s(le(n.name,e))}</strong>
          <div class="review-meta" style="margin:2px 0 0">${s(n.edition)} · ${s(ge(n.section,e))} · ${s(n.active?w("Visible","显示中",e):w("Hidden","已隐藏",e))}</div>
        </div>
        ${a.includes(n.id)?`<span class="paper-tag dark" style="flex-shrink:0">${s(o("currentThree",{},e))}</span>`:`<button type="button" class="outline-btn" data-toggle-mane-map="${s(n.id)}" data-active="${n.active}">${s(n.active?w("Hide","隐藏地图",e):w("Restore","恢复显示",e))}</button>`}
      </article>`).join("")}`,!0)}async function It(e="pending",t=""){let a=A();if(!i.isAdmin||!N)return Q(w("Admin access required.","仅管理员可访问审核后台。",a));ui.includes(e)||(e="pending"),we(`
    <div class="modal-eyebrow">MODERATION · ${s(o("modeFlashback",{},a))}</div>
    <h2>${s(o("adminTitle",{},a))}</h2>
    <div class="moderation-tabs">
      ${ui.filter(r=>r!=="historical"||i.fbArchives.length).map(r=>`<button type="button" class="outline-btn ${r===e?"selected":""}" data-fb-admin="${r}">${s(bs(r,a))}</button>`).join("")}
      <button type="button" class="outline-btn" data-action="fb-versions-admin">${s(o("adminVersionsManage",{},a))}</button>
      <button type="button" class="ghost-btn" data-mane-admin="pending">${s(o("modeMane",{},a))} ⇄</button>
    </div>
    <div id="adminList"><p class="modal-subtitle">${s(o("emptyTitleLoading",{},a))}</p></div>`,!0);let n=F("#adminList");if(e==="historical"){n.innerHTML=i.fbVersions.flatMap(r=>Le(r.id).map(c=>{let l=i.fbArchives.filter(p=>p.stage_id===c.id).sort((p,u)=>p.display_order-u.display_order);return l.length?`<details class="review-card" ${t===c.id?"open":""}>
        <summary>${s(Ee(r,a))} · ${s(Pe(c,a))} · ${l.length}</summary>
        ${l.map(p=>`<div class="review-card" style="margin-top:8px">
          <strong>${s(p.credited_player)}</strong>
          <div class="review-meta">${s(o("mainDpsLabel",{},a))}: ${(p.carry_names||[]).map(u=>s(U(u,a))).join(" / ")} · ${s(p.lineup_label)}</div>
          <button type="button" class="danger-btn" data-fb-archive="fb-archive-history" data-id="${s(p.id)}" data-stage="${s(c.id)}">${s(o("adminDelete",{},a))}</button>
        </div>`).join("")}
      </details>`:""})).join("")||`<p class="modal-subtitle">${s(o("emptyTitleEmpty",{},a))}</p>`;return}try{let r=i.fbVersions.map(p=>[Ee(p,a),Le(p.id).map(u=>[u.id,Pe(u,a)])]),c=async p=>{let u=await J(Is(N.from("flashback_moderation_list").select("*").eq("status",e),p,"stage_id","group_code"));if(!u.length)return u;let m=await J(N.from("submissions").select("id,team_psychubes,team_resonance_codes").in("id",u.slice(0,Tt).map(d=>d.id))),b=new Map(m.map(d=>[d.id,d]));return u.map(d=>({...d,...b.get(d.id)}))},l=(R(a)," / ");await ur(n,"flashback",e,o("fieldStage",{},a),r,c,p=>p.length?p.map(u=>{let m=i.fbStages.find(d=>d.id===u.stage_id),b=i.fbVersions.find(d=>d.id===m?.version_id);return`
            <article class="review-card">
              <div class="review-top">
                <strong>${s(u.display_name)} <span class="division-chip">${s(o("roundsFull",{n:u.rounds},a))}</span></strong>
                <span style="font-size:12px;color:var(--ink-muted)">${s(ve(u.created_at,a))}</span>
              </div>
              <div class="review-meta">
                ${s(b?Ee(b,a):"")} · ${s(m?Pe(m,a):"")} · ${s(ne(u.group_code,a))}<br/>
                ${s(o("mainDpsLabel",{},a))}: ${s(_e(u.carry_name,a))} | ${s(o("colLineup",{},a))}: ${(u.team||[]).map(d=>s(U(d,a))).join(l)}
                ${dr(u,a)}
                ${u.review_note?`<br/>${s(w("Note","备注",a))}: ${s(u.review_note)}`:""}
              </div>
              ${u.resonance_ten?Ei(a):""}${Rs(u.contact,a)}${$a(u.related_url,o("relatedLink",{},a))}
              ${mr("flashback",u.id,u.evidence_path,a)}
              <div class="review-actions">
                ${e==="pending"?`<button type="button" class="approve-btn" data-fb-review="approved" data-id="${s(u.id)}">✓ ${s(o("adminApprove",{},a))}</button><button type="button" class="danger-btn" data-fb-review="rejected" data-id="${s(u.id)}">× ${s(o("adminReject",{},a))}</button>`:""}
                ${e==="approved"?`<button type="button" class="danger-btn" data-fb-remove="${s(u.id)}">${s(o("adminDelete",{},a))}</button>`:""}
                ${e==="rejected"?`<button type="button" class="approve-btn" data-fb-reopen="${s(u.id)}">${s(w("Reopen","退回待审核",a))}</button>`:""}
                <button type="button" class="outline-btn" data-fb-edit="${s(u.id)}" data-tab="${s(e)}">${s(o("adminEdit",{},a))}</button>
                <button type="button" class="danger-btn" data-fb-archive="fb-archive-record" data-id="${s(u.id)}" data-tab="${s(e)}">${s(w("Archive","删除成绩",a))}</button>
              </div>
            </article>`}).join(""):`<div class="empty-state"><h3>${s(o("emptyTitleEmpty",{},a))}</h3></div>`)}catch(r){n?.isConnected&&(n.innerHTML=`<p class="modal-subtitle">${s(r.message)}</p>`)}}function Qs(){let e=A();i.isAdmin&&we(`
    <div class="modal-eyebrow">FLASHBACK CYCLES</div>
    <h2>${s(o("adminVersionsManage",{},e))}</h2>
    <div class="moderation-tabs">
      <button type="button" class="outline-btn" data-fb-admin="pending">← ${s(o("btnCancel",{},e))}</button>
      <button type="button" class="copper-btn" data-fb-edit-version="">+ ${s(w("New Cycle","新建版本",e))}</button>
    </div>
    ${i.fbVersions.map(t=>`
      <article class="review-card">
        <strong>${s(Ee(t,e))}</strong>
        <ul class="review-meta" style="margin:6px 0">
          ${Le(t.id).map(a=>`<li>${s(Pe(a,e))}${$o(a)>1?` · ${s(w("Linked recurring stage","关联重复关卡",e))}`:""}</li>`).join("")}
        </ul>
        <div class="review-actions">
          <button type="button" class="outline-btn" data-fb-edit-version="${s(t.id)}">${s(o("adminEdit",{},e))}</button>
          <button type="button" class="danger-btn" data-fb-archive="fb-archive-version" data-id="${s(t.id)}">${s(o("adminDelete",{},e))}</button>
        </div>
      </article>`).join("")||`<p class="modal-subtitle">${s(o("emptyTitleEmpty",{},e))}</p>`}`,!0)}function nl(e=""){let t=A(),a=i.fbVersions.find(c=>c.id===e),n=Le(e),r=c=>{let l=new Map;for(let p of i.fbVersions)for(let u of Le(p.id))u.id===c?.id||l.has(u.challenge_id)||l.set(u.challenge_id,`${p.code} · ${Pe(u,t)}`);return c&&!l.has(c.challenge_id)&&l.set(c.challenge_id,w("Keep current link","保留此关当前归属",t)),`<option value="">${s(c?w("Unlink as standalone stage","取消关联，作为新独立关卡",t):w("Standalone stage","作为独立关卡",t))}</option>`+[...l.entries()].map(([p,u])=>`<option value="${s(p)}"${p===c?.challenge_id?" selected":""}>${s(u)}</option>`).join("")};we(`
    <h2>${s(a?w("Edit Cycle","编辑版本",t):w("New Cycle","新建版本",t))}</h2>
    <form id="fbVersionForm" data-id="${s(e)}">
      <div class="form-grid">
        <div class="field"><label for="fvCode">${s(w("Version Code *","版本代号 *",t))}</label><input id="fvCode" name="code" required maxlength="30" value="${s(a?.code||"")}" /></div>
        <div class="field"><label for="fvLabel">${s(w("Display Label *","展示名称 *",t))}</label><input id="fvLabel" name="label" required maxlength="80" value="${s(a?.label||"")}" /></div>
      </div>
      ${[1,2,3].map(c=>{let l=n.find(p=>p.stage_no===c);return`<div class="form-grid">
          <div class="field"><label for="fvSt${c}">${s(w(`Stage ${c} Name *`,`第 ${c} 关名称 *`,t))}</label><input id="fvSt${c}" name="stage${c}" required maxlength="80" value="${s(l?.name||"")}" /></div>
          <div class="field"><label for="fvRep${c}">${s(w(`Stage ${c} · Recurring Link`,`第 ${c} 关 · 关联重复关卡`,t))}</label><select id="fvRep${c}" name="repeat${c}">${r(l)}</select></div>
        </div>`}).join("")}
      <div class="form-actions">
        <button type="button" class="outline-btn" data-action="fb-versions-admin">${s(o("btnCancel",{},t))}</button>
        <button type="submit" class="copper-btn">${s(o("btnSaveChanges",{},t))}</button>
      </div>
    </form>`,!0)}function O(){ot(),Ke.clear(),ls(),Eo(),F("#workspace").innerHTML=i.mode==="mane"?Ro():No(),So();let e=F("#maneDailyResults");e&&Lo(e);let t=document.querySelector(".dossier-list"),a=t?.querySelector(".dossier-item.active");if(t&&a&&t.scrollWidth>t.clientWidth+4){let n=a.offsetLeft-(t.clientWidth-a.offsetWidth)/2;t.scrollLeft=Math.max(0,n)}if(qe){let n=document.querySelector(`[data-record-row="${CSS.escape(qe)}"]`);n&&(qe="",requestAnimationFrame(()=>{n.scrollIntoView({behavior:"smooth",block:"center"})}))}}document.addEventListener("click",async e=>{i.glossaryOpen&&!e.target.closest("#glossaryPopoverRoot")&&!e.target.closest("[data-glossary-term]")&&ot();let t=e.target.closest(".proof-img, .proof-upload-preview img");if(t?.src){uo(t.src,t.alt||w("Screenshot zoom preview","截图放大预览"));return}let a=e.target.closest("[data-glossary-term]");if(a){Ao(a.dataset.glossaryTerm,a);return}if(e.target.closest('[data-action="close-glossary"]')){ot();return}let n=e.target.closest("[data-open-psy]");if(n){Qi(n.dataset.openPsy);return}let r=e.target.closest("[data-open-char]");if(r){Ji(r.dataset.openChar);return}let c=e.target.closest("[data-open-player]");if(c){er(c.dataset.openPlayer);return}let l=e.target.closest("button, a[data-switch-mode]");if(!l)return;let p=l.closest(".modal-box");try{if(l.dataset.setLang){let m=wn(l.dataset.setLang);wo(m);try{await Ws(m)}catch(b){console.warn("Language pack load failed:",b)}O(),Z.open&&pn(),te.open&&un();return}if(l.dataset.modeSwitch){i.mode=l.dataset.modeSwitch,i.maneSelectedAppraisal=-1,i.highlightRecordId="",i.mobileFilterOpen=!1,O(),oa();return}if(l.dataset.switchMode){e.preventDefault(),i.mode=l.dataset.switchMode,i.manePage="scores",i.maneSelectedAppraisal=-1,i.highlightRecordId="",i.mobileFilterOpen=!1,O(),oa();return}if(l.dataset.subpage){i.mode==="mane"?(i.manePage=l.dataset.subpage,i.manePage==="totals"&&(i.maneTotalSection="new",Se.maneTotals=!1)):i.fbPage=l.dataset.subpage,i.highlightRecordId="",i.mobileFilterOpen=!1,O(),oa();return}if(l.dataset.metaCarry){let m=l.dataset.metaCarry;(l.dataset.metaMode||i.mode)==="mane"?(i.maneRoleMode="carry",i.maneCarry=i.maneCarry===m?"":m):(i.fbRoleMode="carry",i.fbCarry=i.fbCarry===m?"":m),O();return}if(l.dataset.metaMember){let m=l.dataset.metaMember;(l.dataset.metaMode||i.mode)==="mane"?(i.maneRoleMode="member",i.maneCarry=i.maneCarry===m?"":m):(i.fbRoleMode="member",i.fbCarry=i.fbCarry===m?"":m),O();return}if(l.dataset.psyAmpLevel!==void 0){let m=Math.min(5,Math.max(1,Number(l.dataset.psyAmpLevel)||5));i.psyAmpLevel=m;let b=F("#psyPassiveHost");if(b){let d=A(),f=Ts(b.dataset.psyId||i.activePsyDossierId,d);f?.passive&&(b.innerHTML=Xi(f.passive,m,d))}return}if(l.dataset.selectAppraisal!==void 0){let m=Number(l.dataset.selectAppraisal);i.maneSelectedAppraisal=i.maneSelectedAppraisal===m?-1:m,O();return}if(l.dataset.filterDossierChar){let m=l.dataset.filterDossierChar;i.mode==="mane"?(i.manePage="scores",i.maneRoleMode="member",i.maneCarry=m,i.maneAfflatus="",i.maneQuery=""):(i.fbPage="leaderboard",i.fbRoleMode="member",i.fbCarry=m,i.fbAfflatus="",i.fbQuery=""),Me(),O();return}if(l.dataset.posterTheme){let m=l.dataset.posterTheme==="obsidian"?"obsidian":"parchment";i.posterTheme=m;let b=F("#activePosterCard");b&&b.classList.toggle("is-obsidian",m==="obsidian"),document.querySelectorAll("[data-poster-theme]").forEach(d=>{let f=d.dataset.posterTheme===m;d.classList.toggle("active",f),d.setAttribute("aria-pressed",String(f))});return}if(l.dataset.jumpManeRecord){p&&Me(),i.mode="mane",i.manePage="scores",i.maneSection=l.dataset.jumpSection||"new",i.maneMapId=l.dataset.jumpMap||"",i.maneDivision=l.dataset.jumpDiv||"max",i.maneRoleMode="carry",i.maneCarry="",i.maneAfflatus="",i.maneQuery="",i.maneSelectedAppraisal=-1;let m=`mane-${l.dataset.jumpManeRecord}`;i.highlightRecordId=m,qe=m,O();return}if(l.dataset.jumpFbRecord){p&&Me(),i.mode="flashback",i.fbPage="leaderboard",i.fbVersionId=l.dataset.jumpVer||"",i.fbStageId=l.dataset.jumpStage||"",i.fbGroup=l.dataset.jumpGrp||"zero",i.fbResonanceOnly=!1,i.fbRoleMode="carry",i.fbCarry="",i.fbAfflatus="",i.fbQuery="";let m=`fb-${l.dataset.jumpFbRecord}`;i.highlightRecordId=m,qe=m,O();return}if(l.dataset.maneDailyDate){i.maneDaily.date=l.dataset.maneDailyDate,O();return}if(l.dataset.jumpManeCarry){let m=l.dataset.jumpManeCarry,b=l.dataset.jumpMap||"",d=i.maneMaps.find($=>$.id===b);d&&(i.maneSection=d.section);let f=ze(i.maneSection),h=$=>i.maneScores.some(v=>v.map_id===$&&v.division===i.maneDivision&&fe(v.carry).some(S=>Y(S)===m)),y=d?.id;y||(y=f.find(v=>h(v.id))?.id||i.maneMapId),i.mode="mane",i.manePage="scores",y&&(i.maneMapId=y),i.maneRoleMode="carry",i.maneCarry=m,i.maneAfflatus="",i.maneQuery="",i.highlightRecordId="",O();return}if(l.dataset.jumpManePlayer){let m=l.dataset.jumpManePlayer;i.mode="mane",i.manePage="scores",i.maneSection=l.dataset.jumpSection||"new",l.dataset.jumpMap&&(i.maneMapId=l.dataset.jumpMap),i.maneDivision=l.dataset.jumpDiv||"zero",i.maneRoleMode="carry",i.maneCarry="",i.maneAfflatus="",i.maneQuery=m,i.highlightRecordId="",O();return}if(l.dataset.jumpFbCarry){let m=l.dataset.jumpFbCarry,b=i.fbRecords.filter(f=>fe(f.carry_name).some(h=>Y(h)===m)),d=i.fbCarryScope==="period"&&b.find(f=>f.version_id===i.fbVersionId&&f.stage_id===i.fbStageId&&f.group_code===i.fbGroup)||i.fbCarryScope==="period"&&b.find(f=>f.version_id===i.fbVersionId&&f.stage_id===i.fbStageId)||i.fbCarryScope==="period"&&b.find(f=>f.version_id===i.fbVersionId)||b.find(f=>f.stage_id===i.fbStageId&&f.group_code===i.fbGroup)||b[0];i.mode="flashback",i.fbPage="leaderboard",d&&(i.fbVersionId=d.version_id||i.fbStages.find(f=>f.id===d.stage_id)?.version_id||i.fbVersionId,i.fbStageId=d.stage_id,i.fbGroup=d.group_code),i.fbResonanceOnly=!1,i.fbRoleMode="carry",i.fbCarry=m,i.fbAfflatus="",i.fbQuery="",i.highlightRecordId="",O();return}if(l.dataset.jumpFbPlayer){let m=l.dataset.jumpFbPlayer,b=de(m),d=i.fbRecords.filter(h=>de(h.display_name)===b),f=d.find(h=>h.version_id===i.fbVersionId&&h.stage_id===i.fbStageId&&h.group_code===i.fbGroup)||d.find(h=>h.version_id===i.fbVersionId)||d[0];i.mode="flashback",i.fbPage="leaderboard",f&&(i.fbVersionId=f.version_id||i.fbStages.find(h=>h.id===f.stage_id)?.version_id||i.fbVersionId,i.fbStageId=f.stage_id,i.fbGroup=f.group_code),i.fbResonanceOnly=!1,i.fbRoleMode="carry",i.fbCarry="",i.fbAfflatus="",i.fbQuery=m,i.highlightRecordId="",O();return}if(l.dataset.maneSection){if(i.manePage==="totals"){i.maneTotalSection=l.dataset.maneSection,O();return}i.maneSection=l.dataset.maneSection,i.maneCarry="",i.maneAfflatus="",i.maneQuery="",i.maneSelectedAppraisal=-1,i.highlightRecordId="",O();return}if(l.dataset.maneMap){i.maneMapId=l.dataset.maneMap,i.maneCarry="",i.maneSelectedAppraisal=-1,i.highlightRecordId="",i.manePage!=="scores"&&(i.manePage="scores"),O();return}if(l.dataset.maneDiv){i.maneDivision=l.dataset.maneDiv,i.maneCarry="",i.maneSelectedAppraisal=-1,i.highlightRecordId="",O();return}if(l.dataset.maneRole){i.maneRoleMode=l.dataset.maneRole,O();return}if(l.dataset.maneAff){i.maneAfflatus=i.maneAfflatus===l.dataset.maneAff?"":l.dataset.maneAff,O();return}if(l.dataset.manePlayerScope){i.manePlayerScope=l.dataset.manePlayerScope,O();return}if(l.dataset.manePlayerDiv){i.manePlayerDiv=l.dataset.manePlayerDiv,O();return}if(l.dataset.fbStage){i.fbStageId=l.dataset.fbStage,i.fbCarry="",i.highlightRecordId="",i.fbPage!=="leaderboard"&&(i.fbPage="leaderboard"),O();return}if(l.dataset.fbGroup){i.fbGroup=l.dataset.fbGroup,i.fbGroup!=="zero"&&(i.fbResonanceOnly=!1),i.fbCarry="",i.highlightRecordId="",O();return}if(l.dataset.fbRole){i.fbRoleMode=l.dataset.fbRole,O();return}if(l.dataset.fbAff){i.fbAfflatus=i.fbAfflatus===l.dataset.fbAff?"":l.dataset.fbAff,O();return}if(l.dataset.fbCarryScope){i.fbCarryScope=l.dataset.fbCarryScope,O();return}if(l.dataset.fbCarryMetric){i.fbCarryMetric=l.dataset.fbCarryMetric,O();return}if(l.dataset.poster){Go(l.dataset.poster);return}if(l.dataset.exportPoster){let m=Ke.get(l.dataset.exportPoster);if(m){l.disabled=!0;let b=l.textContent;l.textContent=o("posterGenerating");try{await Ho(m),Q(o("posterSavedToast"))}finally{l.isConnected&&(l.disabled=!1,l.textContent=b)}}return}if(l.dataset.copyLink){let m=Ke.get(l.dataset.copyLink);m&&(await Ka(gi(m)),Q(o("posterCopiedLink")));return}if(l.dataset.copyPoster){let m=A(),b=Ke.get(l.dataset.copyPoster);if(b){let d=(b.displayTeam||(b.team||[]).map(S=>U(S,m))).join(R(m)?", ":"、"),f=(b.psychubes||[]).some(Boolean)?R(m)?` | Psychubes: ${(b.psychubes||[]).map(S=>S?Ae(S,m):"—").join(" / ")}`:`｜心相：${(b.psychubes||[]).map(S=>S?Ae(S,m):"—").join("/")}`:"",h=(b.resonanceCodes||[]).some(Boolean)?R(m)?` | Resonance: ${(b.resonanceCodes||[]).map(S=>S||"—").join(" / ")}`:`｜共鸣码：${(b.resonanceCodes||[]).map(S=>S||"—").join(" / ")}`:"",y=gi(b),$=b.rank>0?`#${b.rank}`:o("posterDailyLabel",{},m),v;if(R(m)){let S=b.mode==="flashback"&&b.resonanceTen?" | All P0 R10":"";v=b.mode==="mane"?`[Reverse: 1999 · Mane's Bulletin] ${$} ${b.title} (${b.subtitle}) | Timekeeper: ${b.player} | Main DPS: ${b.carry} | Lineup: ${d}${f}${h} | Score: ${he(b.score,m)} | ${y}`:`[Reverse: 1999 · Focused Flashback] ${$} ${b.title} (${b.subtitle}${S}) | Timekeeper: ${b.player} | Main DPS: ${b.carry} | Lineup: ${d}${f}${h} | Clear: ${Ce(b.rounds,m)} | ${y}`}else{let S=b.mode==="flashback"&&b.resonanceTen?"｜全0塑·共鸣10":"";v=b.mode==="mane"?`【重返未来：1999 鬃毛邮报】${$} ${b.title}（${b.subtitle}）｜调查员：${b.player}｜主C：${b.carry}｜阵容：${d}${f}${h}｜积分：${he(b.score,m)}｜${y}`:`【重返未来：1999 焦点闪回】${$} ${b.title}（${b.subtitle}${S}）｜玩家：${b.player}｜主C：${b.carry}｜阵容：${d}${f}${h}｜成绩：${b.rounds} 回合｜${y}`}await Ka(v),Q(o("posterCopiedText"))}return}if(l.dataset.copyAllRes){let m=A(),b=Ke.get(l.dataset.copyAllRes);if(b){let d=b.displayTeam&&b.displayTeam.length&&!bn(b.team)?b.displayTeam:(b.team||[]).map(h=>U(h,m)),f=(b.resonanceCodes||[]).map((h,y)=>({code:String(h||"").trim(),name:d[y]||o("slotLabel",{n:y+1},m)})).filter(h=>h.code);f.length&&(await Ka(f.map(h=>`${h.name}: ${h.code}`).join(`
`)),Q(o("posterCopiedAllRes",{n:f.length},m)))}return}if(l.dataset.copyResId){let m=Ke.get(l.dataset.copyResId),b=Number(l.dataset.copyResIdx),d=m?.resonanceCodes?.[b];d&&(await Ka(d),Q(o("posterCopiedRes")));return}if(l.dataset.toggleCarry!==void 0){let m=Number(l.dataset.toggleCarry);Gt(j.chars[m])&&(j.carries[m]=!j.carries[m],gt());return}if(l.dataset.pickChar!==void 0){ro(Number(l.dataset.pickChar));return}if(l.dataset.clearChar!==void 0){let m=Number(l.dataset.clearChar);j.chars[m]="",j.carries[m]=!1,j.psychubes[m]="",j.resonanceCodes[m]="",gt();return}if(l.dataset.charAff!==void 0){Z.aff=l.dataset.charAff,fa();return}if(l.dataset.charStar!==void 0){Z.star=l.dataset.charStar,fa();return}if(l.dataset.chooseChar!==void 0){Z.open&&oo(l.dataset.chooseChar);return}if(l.dataset.pickPsy!==void 0){lo(Number(l.dataset.pickPsy));return}if(l.dataset.clearPsy!==void 0){let m=Number(l.dataset.clearPsy);j.psychubes[m]="",gt();return}if(l.dataset.psyStar!==void 0){te.star=l.dataset.psyStar,ba();return}if(l.dataset.psyTag!==void 0){te.tag=l.dataset.psyTag,ba();return}if(l.dataset.choosePsy!==void 0){j.psychubes[te.slotIndex]=l.dataset.choosePsy,gt(),ha();return}let u=l.dataset.action;if(u==="toggle-intel-bar"){i.intelCollapsed=!i.intelCollapsed,O();return}if(u==="sync-live"){await Gi();return}if(u==="export-offline-excel"){await Zo();return}if(u==="toggle-mobile-filter"){i.mobileFilterOpen=!i.mobileFilterOpen,O();return}if(u==="toggle-mane-mech"){i.maneMechOpen=!i.maneMechOpen,O();return}if(u==="toggle-fb-mech"){i.fbMechOpen=!i.fbMechOpen,O();return}if(u==="reset-mane-filter"){i.maneRoleMode="carry",i.maneCarry="",i.maneAfflatus="",i.maneQuery="",O();return}if(u==="reset-fb-filter"){i.fbResonanceOnly=!1,i.fbRoleMode="carry",i.fbCarry="",i.fbAfflatus="",i.fbQuery="",O();return}if(u==="fb-resonance"&&i.fbGroup==="zero"){i.fbResonanceOnly=!i.fbResonanceOnly,O();return}if(u==="apply-custom-char"){let m=F("#charCustomInput").value.split(/[/／]/).map(b=>b.trim());bi(m);return}if(u==="confirm-char-selection"){bi(Z.choices);return}if(u==="close-char-picker"){ya();return}if(u==="close-psy-picker"){ha();return}if(u==="close-modal"){Me();return}if(l.dataset.clearDraft){let m=l.dataset.clearDraft;ma(m),m==="mane"?Zs():m==="flashback"&&as(),Q(w("Draft cleared.","已清空未提交草稿。"));return}if(u==="my-submissions"||l.dataset.progressBoard){await Jo(l.dataset.progressBoard||i.mode);return}if(u==="refresh"){me()&&i.dataSource==="offline"?(await Bt(),Ye(),O(),Q(o("toastRefreshed"))):(await it({keepOfflineOnFail:me(),force:!0}),i.connected&&Q(o("toastRefreshed")));return}if(u==="refresh-mane-daily"){me()&&i.dataSource==="offline"?(await Bt(),Ye()):await Promise.all([rt("maneCore",{force:!0,silentRender:!0}),rt("maneDaily",{force:!0,silentRender:!0})]),O(),Q(o("toastRefreshed"));return}if(u==="switch-to-mane"||u==="switch-to-mane-submit"){Me(),i.mode="mane",i.manePage="scores";let m=ze("rerun");i.maneSection=m.length?"rerun":"new";let b=ze(i.maneSection);b.some(d=>d.id===i.maneMapId)||(i.maneMapId=b[0]?.id||""),O(),await oa(),u==="switch-to-mane-submit"&&Zs();return}if(u==="open-submit"||l.id==="submitBtn"){i.mode==="mane"?Zs():as();return}if(l.id==="accountBtn"){i.user?cr(!1):$i();return}if(u==="open-login"){$i();return}if(u==="logout"){N&&await J(N.auth.signOut()),Me(),await Ot(null),Q(w("Signed out.","已退出登录。"));return}if(l.id==="adminCenterBtn"||u==="open-admin"){i.mode==="mane"?await la("pending"):await It("pending");return}if(!i.isAdmin||!N)return;if(l.dataset.maneAdmin){await la(l.dataset.maneAdmin);return}if(l.dataset.maneExport){el(l.dataset.maneExport);return}if(l.dataset.maneExportMaps){for(let m of l.closest("form").querySelectorAll('input[name="map"]'))m.checked=l.dataset.maneExportMaps==="all";return}if(u==="mane-maps-admin"){await Xs();return}if(l.dataset.maneProof||l.dataset.fbProof){await Qo(l);return}if(l.dataset.maneEdit){let m=A(),b=await J(N.from("mane_entries").select("*").eq("id",l.dataset.maneEdit).single()),d=await J(N.from("mane_maps").select("*").order("position")),f=Ve(b);ua(b.team,b.carry,f.psychubes,f.resonanceCodes),we(`
        <h2>${s(o("editRecordTitle",{},m))}</h2>
        <form id="maneEditForm" data-id="${s(b.id)}" data-revision="${s(b.updated_at)}" data-status="${s(b.status)}">
          ${nr(b,d,m)}
          <div class="form-actions">
            <button type="button" class="outline-btn" data-mane-admin="${s(b.status)}">${s(o("btnCancel",{},m))}</button>
            <button type="submit" class="copper-btn">${s(o("btnSaveChanges",{},m))}</button>
          </div>
        </form>`,!0);return}if(l.dataset.maneDecision){let m=A(),b=l.closest(".review-card"),{entry:d,revision:f,status:h}=b.dataset,y=l.dataset.maneDecision;if(y==="rejected"){Ps(l,async $=>{if(!(await J(N.from("mane_entries").update({status:"rejected",review_note:$}).eq("id",d).eq("updated_at",f).select("id"))).length)throw new Error(w("Record was modified by another moderator. Refresh and retry.","该成绩已被其他管理员修改，请重新打开。",m));await st(p,"mane",h,w("Submission rejected.","投稿已拒绝。",m),{card:b})},m);return}if(y==="removed"&&!window.confirm(w("Remove this approved record?","确定撤下这条鬃毛成绩？",m)))return;l.disabled=!0;try{if(!(await J(N.from("mane_entries").update({status:y}).eq("id",d).eq("updated_at",f).select("id"))).length)throw new Error(w("Record was modified by another moderator.","该成绩已被其他管理员修改，请重新打开。",m));await st(p,"mane",h,o("toastSaved",{},m),{card:b,changedRankings:!0})}finally{l.disabled=!1}return}if(u==="mane-reopen"){let{entry:m,revision:b}=l.closest(".review-card").dataset;await J(N.rpc("reopen_rejected_result",{p_board:"mane",p_id:m,p_updated_at:b})),await la("pending"),Q(w("Reopened to pending queue.","已退回待审核。"));return}if(u==="mane-delete-rejected"){let m=l.closest(".review-card");if(!window.confirm(w("Delete this rejected record?","确定删除这条已拒绝的成绩？")))return;await J(N.rpc("mane_archive_rejected",{p_id:m.dataset.entry,p_updated_at:m.dataset.revision})),await la("rejected"),Q(w("Rejected record deleted.","已删除该条拒绝记录。"));return}if(l.dataset.toggleManeMap){let m=l.dataset.active==="true";if(m&&!window.confirm(w("Hide this boss and its public board?","隐藏此地图及其公开榜单？")))return;try{await J(N.from("mane_maps").update({active:!m}).eq("id",l.dataset.toggleManeMap))}catch(b){throw b.code==="23503"?new Error(w("Replace this boss in the current three before hiding it.","请先在总分榜选图中替换这张地图，再隐藏它。")):b}await it(),await Xs(),Q(o("toastSaved"));return}if(u==="fb-admin-open"){await It("pending");return}if(l.dataset.fbAdmin){await It(l.dataset.fbAdmin);return}if(u==="fb-versions-admin"){Qs();return}if(l.dataset.fbEditVersion!==void 0){nl(l.dataset.fbEditVersion);return}if(l.dataset.fbReview){let m=A(),b=l.dataset.fbReview==="approved",d=l.closest(".review-card");if(!b){Ps(l,async f=>{await J(N.rpc("review_submission",{p_submission_id:l.dataset.id,p_decision:"rejected",p_note:f})),await st(p,"flashback","pending",w("Submission rejected.","投稿已拒绝。",m),{card:d})},m);return}l.disabled=!0;try{await J(N.rpc("review_submission",{p_submission_id:l.dataset.id,p_decision:l.dataset.fbReview,p_note:""})),await st(p,"flashback","pending",w("Submission approved.","审核通过。",m),{card:d,changedRankings:!0})}finally{l.disabled=!1}return}if(l.dataset.fbReopen){await J(N.rpc("reopen_rejected_result",{p_board:"flashback",p_id:l.dataset.fbReopen})),await It("pending"),Q(w("Reopened to pending queue.","已退回待审核。"));return}if(l.dataset.fbRemove){let m=window.prompt(w("Enter removal reason (2–200 chars):","请输入移除原因（2–200 字）："));if(m===null)return;let b=m.trim();if(b.length<2||b.length>200)return Q(w("Reason must be 2–200 characters.","移除原因须为 2–200 字。"));if(!window.confirm(w("Remove this approved record and recalculate honors?","确认移除这条已通过成绩并重算荣誉？")))return;await J(N.rpc("remove_submission",{p_submission_id:l.dataset.fbRemove,p_reason:b})),await st(p,"flashback","approved",w("Record removed.","成绩已移除。"),{card:l.closest(".review-card"),changedRankings:!0});return}if(l.dataset.fbEdit){let m=A(),b=l.dataset.fbEdit,d=l.dataset.tab||"pending",f=await J(N.from("submissions").select("*,profiles(display_name)").eq("id",b).single()),h=Ve(f);ua(f.team,f.carry_name,h.psychubes,h.resonanceCodes);let y=i.fbVersions.map($=>`<optgroup label="${s(Ee($,m))}">${Le($.id).map(v=>`<option value="${s(v.id)}"${v.id===f.stage_id?" selected":""}>${s(Pe(v,m))}</option>`).join("")}</optgroup>`).join("");we(`
        <h2>${s(o("editRecordTitle",{},m))}</h2>
        <form id="fbEditForm" data-id="${s(b)}" data-tab="${s(d)}">
          <div class="form-grid">
            <div class="field"><label for="feStage">${s(o("fieldStage",{},m))}</label><select id="feStage" name="stage" required>${y}</select></div>
            <div class="field"><label for="feGroup">${s(o("fieldDivision",{},m))}</label><select id="feGroup" name="group">${xe(Object.entries(wt(m)),f.group_code)}</select></div>
          </div>
          <div class="form-grid">
            <div class="field"><label for="feName">${s(o("fieldPlayerName",{},m))}</label><input id="feName" name="name" value="${s(f.credited_player||"")}" placeholder="${s(f.profiles?.display_name||"")}" minlength="2" maxlength="80" ${f.source_history_id?"required":""} /></div>
            <div class="field"><label for="feRounds">${s(o("fieldRounds",{},m))}</label><select id="feRounds" name="rounds">${Array.from({length:7},($,v)=>`<option value="${v}"${f.rounds===v?" selected":""}>${s(o("roundsFull",{n:v},m))}</option>`).join("")}</select></div>
          </div>
          ${lr(f.group_code,f.resonance_ten,m)}
          ${dn(m)}
          <div class="field"><label for="feUrl">${s(o("fieldRelatedUrl",{},m))}</label><input id="feUrl" name="url" type="url" maxlength="2048" placeholder="${s(o("fieldRelatedUrlPlaceholder",{},m))}" value="${s(f.related_url||"")}" /></div>
          <div class="form-actions">
            <button type="button" class="outline-btn" data-fb-admin="${s(d)}">${s(o("btnCancel",{},m))}</button>
            <button type="submit" class="copper-btn">${s(o("btnSaveChanges",{},m))}</button>
          </div>
        </form>`,!0);return}if(l.dataset.fbArchive){let m=A(),b=Xr[l.dataset.fbArchive];if(!b)return;let d=R(m)?b.en:b.zh;if(!window.confirm(w(`Delete ${d}? This removes it from public boards and stats.`,`删除${d}？删除后会从列表与统计中撤下。`,m)))return;if(await J(N.rpc(b.rpc,{[b.arg]:l.dataset.id})),l.dataset.fbArchive==="fb-archive-record"){await st(p,"flashback",l.dataset.tab||"pending",w("Deleted.","已删除。",m),{card:l.closest(".review-card"),changedRankings:l.dataset.tab==="approved"});return}await it(),l.dataset.fbArchive==="fb-archive-version"?Qs():await It(l.dataset.fbArchive==="fb-archive-history"?"historical":l.dataset.tab||"pending",l.dataset.stage||""),Q(w("Deleted.","已删除。",m))}}catch(u){Q(u.message||w("Operation failed. Please try again.","操作未完成，请重试。"))}});document.addEventListener("change",e=>{let t=e.target;if(t.dataset.maneDaily)i.maneDaily[t.dataset.maneDaily]=t.value,O();else if(t.id==="maneCarrySelect")i.maneCarry=t.value,O();else if(t.id==="fbVersionSelect")i.fbVersionId=t.value,i.fbStageId=Le(i.fbVersionId)[0]?.id||"",i.fbCarry="",O();else if(t.id==="fbCarrySelect")i.fbCarry=t.value,O();else if(t.id==="fbFormVersion"){let n=F("#fbFormStage");if(n){n.innerHTML=qo(t.value);let r=Number(t.form?.dataset.ocrStageNumber),c=Le(t.value).find(l=>l.stage_no===r);c&&(n.value=c.id)}}else if(t.id==="fbFormGroup"||t.id==="feGroup"){let n=t.form?.querySelector(".resonance-choice"),r=n?.querySelector('input[name="resonanceTen"]'),c=t.value==="zero";n&&(n.hidden=!c),r&&(r.disabled=!c,c||(r.checked=!1))}let a=t.closest?.("#maneSubmitForm, #fbSubmitForm");a&&t.type!=="file"&&Xa(a)});function ss(e,t,a){let n=window.scrollX,r=window.scrollY;e==="maneSearchInput"?i.maneQuery=t:i.fbQuery=t,O();let c=document.getElementById(e);if(c){try{c.focus({preventScroll:!0})}catch{c.focus()}try{c.setSelectionRange(a,a)}catch{}}(window.scrollX!==n||window.scrollY!==r)&&window.scrollTo(n,r)}document.addEventListener("input",e=>{let t=e.target;if(t.id==="maneSearchInput"){if(e.isComposing||i.maneQuery===t.value)return;ss("maneSearchInput",t.value,t.selectionStart)}else if(t.id==="fbSearchInput"){if(e.isComposing||i.fbQuery===t.value)return;ss("fbSearchInput",t.value,t.selectionStart)}else if(t.dataset?.resSlot!==void 0){j.resonanceCodes[Number(t.dataset.resSlot)]=t.value;let a=t.closest?.("#maneSubmitForm, #fbSubmitForm");a&&Xa(a)}else if(t.id==="charPickerSearch")!e.isComposing&&Z.query!==t.value&&(Z.query=t.value,fa());else if(t.id==="psyPickerSearch")!e.isComposing&&te.query!==t.value&&(te.query=t.value,ba());else{let a=t.closest?.("#maneSubmitForm, #fbSubmitForm");a&&t.type!=="file"&&Xa(a)}});document.addEventListener("compositionend",e=>{let t=e.target;t.id==="charPickerSearch"&&Z.query!==t.value?(Z.query=t.value,fa()):t.id==="psyPickerSearch"&&te.query!==t.value?(te.query=t.value,ba()):t.id==="maneSearchInput"&&i.maneQuery!==t.value?ss("maneSearchInput",t.value,t.selectionStart):t.id==="fbSearchInput"&&i.fbQuery!==t.value&&ss("fbSearchInput",t.value,t.selectionStart)});document.addEventListener("submit",async e=>{let t=e.target,a=t.closest(".modal-box");if(!t.id)return;e.preventDefault();let n=t.querySelector('[type="submit"]');if(!n?.disabled){n&&(n.disabled=!0);try{if(t.id==="maneSubmitForm")await Wo(t);else if(t.id==="maneExportForm")await tl(t);else if(t.id==="maneEditForm"&&i.isAdmin&&N){let r=ir(new FormData(t),{forEdit:!0}),c;try{c=await J(N.from("mane_entries").update(r).eq("id",t.dataset.id).eq("updated_at",t.dataset.revision).select("id"))}catch(l){throw Ya(l)?new Error(w("Database has not enabled Psychube/Resonance columns yet.","线上数据库尚未添加心相/共鸣码存储列，请先运行配套迁移 SQL。")):l}if(!c.length)throw new Error(w("Record was updated by another moderator.","成绩已被其他管理员更新，请重新打开。"));await st(a,"mane",t.dataset.status,o("toastSaved"),{changedRankings:t.dataset.status==="approved"})}else if(t.id==="maneTotalMapsForm"&&i.isAdmin&&N)await sl(t);else if(t.id==="maneMapForm"&&i.isAdmin&&N){let r=new FormData(t);await J(N.from("mane_maps").insert({name:String(r.get("name")).trim(),edition:String(r.get("edition")).trim(),section:String(r.get("section")),position:Number(r.get("position"))})),await it(),await Xs(),Q(o("toastSaved"))}else if(t.id==="fbGuestForm"){let r=String(new FormData(t).get("name")||"").trim();if(r.length<2||r.length>24)throw new Error(o("errPlayerRequired"));Va=!0,await jt();let c=i.user;c||(c=(await J(N.auth.signInAnonymously())).user),await J(N.from("profiles").upsert({id:c.id,display_name:r},{onConflict:"id"})),await Ot(),Va=!1,as()}else if(t.id==="profileForm"){let r=String(new FormData(t).get("name")||"").trim();if(!i.user||r.length<2||r.length>24)throw new Error(o("errPlayerRequired"));await J(N.from("profiles").upsert({id:i.user.id,display_name:r},{onConflict:"id"})),await Ot(),Me(),t.dataset.forFb==="true"?as():Q(o("toastSaved"))}else if(t.id==="fbSubmitForm")await Yo(t);else if(t.id==="fbEditForm"&&i.isAdmin&&N){let r=new FormData(t),c=on(),l=va(r.get("url"))||null;await J(N.rpc("edit_submission",{p_id:t.dataset.id,p_stage_id:r.get("stage"),p_group:r.get("group"),p_team:c.team,p_carry:c.carry,p_rounds:Number(r.get("rounds")),p_credited_player:r.get("name"),p_related_url:l,p_resonance_ten:r.get("group")==="zero"&&r.has("resonanceTen")}));try{await J(N.rpc("update_submission_builds",{p_id:t.dataset.id,p_team_psychubes:c.hasPsychubes?c.psychubes:null,p_team_resonance_codes:c.hasResonance?c.resonanceCodes:null}))}catch(p){if(Ya(p)||/update_submission_builds|PGRST202/i.test(`${p?.code||""} ${p?.message||""}`)){if(c.hasAny)throw new Error(w("Core record saved, but Psychube/Resonance DB migration is not installed yet.","基础成绩已保存，但线上数据库尚未运行心相迁移 SQL。"))}else throw p}await st(a,"flashback",t.dataset.tab,o("toastSaved"),{changedRankings:t.dataset.tab==="approved"})}else if(t.id==="fbVersionForm"&&i.isAdmin&&N){let r=new FormData(t),c=String(r.get("code")||"").trim(),l=String(r.get("label")||"").trim(),p=[1,2,3].map(m=>String(r.get(`stage${m}`)||"").trim());if(!c||!l||p.some(m=>!m))throw new Error(w("Please fill in cycle code, label, and all 3 stages.","请填写完整版本与三个关卡名称。"));let u=await J(N.rpc("save_version",{p_version_id:t.dataset.id||null,p_code:c,p_label:l,p_stage_names:p,p_challenges:[1,2,3].map(m=>r.get(`repeat${m}`)||null)}));i.fbVersionId=u,i.fbStageId="",await it(),Qs(),Q(o("toastSaved"))}else if(t.id==="adminLoginForm"){let r=String(new FormData(t).get("email")||"").trim();await jt(),await J(N.auth.signInWithOtp({email:r,options:{emailRedirectTo:new URL("./",location.href).href}})),Me(),Q(w("Magic sign-in link sent. Open it in this browser to sign in.","登录邮件已发送，请在同一浏览器查收并打开链接。"))}}catch(r){Q(r.message||w("Operation failed. Please try again.","操作失败，请重试。"))}finally{Va=!1,n?.isConnected&&(n.disabled=!1)}}});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!e.isComposing){i.glossaryOpen?ot():F("#proofLightboxOverlay")?ts():Z.open?ya():te.open?ha():Me();return}if((e.key==="Enter"||e.key===" ")&&!e.isComposing){let t=e.target?.closest?.('[role="button"][data-open-char], [role="button"][data-open-psy], [role="button"][data-open-player]');t&&(e.preventDefault(),t.click())}});var fr="";document.addEventListener("pointerdown",e=>{fr=e.target?.id||""});document.addEventListener("click",e=>{let t=e.target?.id;if(!(!t||t!==fr)){if(t==="charPickerOverlay")ya();else if(t==="psyPickerOverlay")ha();else if(t==="modalOverlay"){if(F("#modalOverlay form"))return;Me()}}});window.addEventListener("hashchange",()=>{Oi(),O(),oa()});async function il(){let e=us();Oi();try{await Ws(e)}catch(n){console.warn("Language pack load failed:",n)}let t=window.LEADERBOARD_CONFIG;if(!me()&&!!(t?.supabaseUrl&&t?.supabaseAnonKey)){i.dataSource="live";let n=vo();i.loading=!n,O(),await Gi({silent:!0,force:!0}),(ho()||go())&&jt().then(()=>Ot()).catch(()=>{})}else await Bt(),Ye(),O()}il();})();
