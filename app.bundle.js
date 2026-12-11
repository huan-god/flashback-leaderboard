(()=>{var fn="r1999-lang",ka=null;function Qe(e){let t=String(e??"").trim().toLowerCase();return t?t==="zh"||t.startsWith("zh-")||t==="cn"||t==="zh_cn"?"zh":t==="en"||t.startsWith("en-")?"en":null:null}function bn(e){if(!(typeof document>"u"))try{document.documentElement&&(document.documentElement.lang=e==="zh"?"zh-CN":"en"),document.body&&(document.body.dataset.lang=e)}catch{}}function nr(){if(typeof location>"u")return null;try{let e=new URLSearchParams(location.search||""),t=Qe(e.get("lang"));if(t)return t}catch{}return null}function ir(){if(typeof window>"u")return null;try{return Qe(window.localStorage?.getItem(fn))}catch{return null}}function rr(){if(typeof navigator>"u")return null;let e=Array.isArray(navigator.languages)&&navigator.languages.length?navigator.languages:[navigator.language];for(let t of e){let a=Qe(t);if(a)return a}return null}function mn(e){return String(e??"").trim().toLowerCase()==="auto"?rr()||"zh":Qe(e)}function ps(){let e=nr(),t=ir(),a=typeof document<"u"?mn(document.documentElement?.dataset?.defaultLang):null,n=mn(globalThis.LEADERBOARD_CONFIG?.defaultLang),o=e||t||a||n||"zh";return ka=o,bn(o),o}function E(){return ka||ps()}function gn(e){let t=Qe(e)||"zh";if(ka=t,typeof window<"u")try{window.localStorage?.setItem(fn,t)}catch{}return bn(t),t}function N(e=E()){return(Qe(e)||E())==="en"}var cs={en:{brandTitleMane:"Mane's Bulletin · Global Archive",brandTitleFb:"Focused Flashback · Speedrun Archive",brandSub:"REVERSE: 1999 · COMMUNITY LEADERBOARD",statusSyncing:"Syncing Archive…",emptyTitleLoading:"Syncing live leaderboard…",offlineSyncFail:"Unable to reach live archive. Check network or retry.",btnSyncLive:"Sync Live",langToggleAria:"Switch language between English and Chinese"},zh:{brandTitleMane:"鬃毛邮报 · 调查总榜",brandTitleFb:"焦点闪回 · 纪录档案",brandSub:"REVERSE: 1999 · COMMUNITY ARCHIVE",statusSyncing:"同步档案库…",emptyTitleLoading:"正在同步最新榜单数据…",offlineSyncFail:"实时数据库暂时无法连接，请检查网络或点击同步。",btnSyncLive:"同步在线库",langToggleAria:"切换中英文界面"}},_a={en:{...cs.en},zh:{...cs.zh}};function hn(e,t){let a=Qe(e);!a||!t||typeof t!="object"||Object.assign(_a[a],t)}function r(e,t={},a=E()){let n=Qe(a)||E();if(n==="en"&&t&&typeof t=="object"){if((e==="roundsFull"||e==="turnsUnit")&&t.n!==void 0&&Number(t.n)===1)return"1 Round";if(e==="countUnit"&&t.n!==void 0&&Number(t.n)===1)return"1 entry";if(e==="rowResCodesCount"&&t.n!==void 0&&Number(t.n)===1)return"1 Res Code";if(e==="totalsBreakdownSummary"&&t.count!==void 0&&Number(t.count)===1)return"1 boss tallied";if(e==="dailyCountFoot"&&t.n!==void 0&&Number(t.n)===1)return`1 approved record on ${t.date??"{date}"}`;if(e==="playersExpandRecords"&&t.n!==void 0&&Number(t.n)===1)return"View 1 held record ▾";if(e==="posterCopyAllRes"&&t.n!==void 0&&Number(t.n)===1)return"Copy Resonance Code (1)";if(e==="posterCopiedAllRes"&&t.n!==void 0&&Number(t.n)===1)return"Copied 1 Resonance Code."}let o=_a[n]?.[e]??cs[n]?.[e]??_a.zh?.[e]??_a.en?.[e]??e;return typeof o!="string"||!t||typeof t!="object"?o:o.replace(/\{([a-zA-Z0-9_]+)\}/g,(c,l)=>t[l]!==void 0&&t[l]!==null?String(t[l]):c)}function ke(e,t=E()){return N(t)?Number(e)===1?"1 Round":`${e} Rounds`:`${e} 回合`}function ie(e,t=E()){return N(t)?Number(e)===1?"1 entry":`${e} entries`:`${e} 条`}function yn(e,t=E()){return N(t)?Number(e)===1?"1 boss":`${e} bosses`:`${e} 图`}var Ca=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function us(e){if(!e)return null;let t=e instanceof Date?e:new Date(e);return Number.isNaN(t.getTime())?null:t}function Xe(e){return String(e).padStart(2,"0")}function de(e,t=E()){if(e==null||e==="")return"—";let a=N(t)?"en-US":"zh-CN";if(typeof e=="bigint")return e.toLocaleString(a);let n=String(e).replace(/,/g,"").trim();if(!n)return"—";if(/^-?\d+$/.test(n))try{return BigInt(n).toLocaleString(a)}catch{return Number(n).toLocaleString(a)}let o=Number(n);return Number.isFinite(o)?o.toLocaleString(a):n}function ct(e,t=E()){if(e==null||e==="")return"—";let a=Number(typeof e=="bigint"?e:String(e).replace(/,/g,"").trim());if(!Number.isFinite(a))return"—";let n=Math.abs(a),o=(c,l)=>c.toFixed(l).replace(/\.0+$/,"").replace(/(\.\d*[1-9])0+$/,"$1");return N(t)?n>=1e9?`${o(a/1e9,2)}B`:n>=1e6?`${o(a/1e6,n>=1e7?1:2)}M`:n>=1e3?`${o(a/1e3,n>=1e5?0:1)}K`:de(a,"en"):n>=1e8?`${o(a/1e8,2)}亿`:n>=1e4?`${o(a/1e4,n>=1e6?0:1)}万`:de(a,"zh")}function be(e,t=E()){let a=us(e);if(!a)return"—";let n=a.getFullYear(),o=a.getMonth(),c=a.getDate(),l=Xe(a.getHours()),u=Xe(a.getMinutes());return N(t)?`${Ca[o]} ${c}, ${n}, ${l}:${u}`:`${n}-${Xe(o+1)}-${Xe(c)} ${l}:${u}`}function ms(e,t=E()){let a=us(e);if(!a)return"—";let n=a.getMonth(),o=a.getDate();return N(t)?`${Ca[n]} ${o}`:`${Xe(n+1)}/${Xe(o)}`}function Wt(e,t=E()){let a=us(e);if(!a)return"—";let n=a.getMonth(),o=a.getDate(),c=Xe(a.getHours()),l=Xe(a.getMinutes());return N(t)?`${Ca[n]} ${o}, ${c}:${l}`:`${n+1}月${o}日 ${c}:${l}`}function se(e,t=E()){let a=String(e??"").trim().toLowerCase();return N(t)?a==="zero"||a==="p0"?"All P0":a==="max"||a==="p5"?"Max Portray (P5)":a==="all"||a===""?"All Divisions":String(e??""):a==="zero"||a==="p0"?"全 0 塑造":a==="max"||a==="p5"?"全满塑造":a==="all"||a===""?"全部塑造":String(e??"")}function Me(e,t=E()){let a=String(e??"").trim().toLowerCase();return N(t)?a==="zero"||a==="p0"?"P0":a==="max"||a==="p5"?"P5":a==="all"||a===""?"All":String(e??""):a==="zero"||a==="p0"?"全0塑":a==="max"||a==="p5"?"满塑":a==="all"||a===""?"全部":String(e??"")}function ge(e,t=E()){let a=String(e??"").trim().toLowerCase();return N(t)?a==="new"||a==="collector"?"Collector's Edition":a==="rerun"||a==="gallery"?"Anomaly Gallery":a==="all"||a===""?"All Editions":String(e??""):a==="new"||a==="collector"?"鉴藏者特版":a==="rerun"||a==="gallery"?"怪相档案":a==="all"||a===""?"全部分区":String(e??"")}function Le(e,t=E()){let a=String(e??"").trim().toLowerCase(),n={beast:{en:"Beast",zh:"兽"},plant:{en:"Plant",zh:"木"},star:{en:"Star",zh:"星"},mineral:{en:"Mineral",zh:"岩"},spirit:{en:"Spirit",zh:"灵"},intellect:{en:"Intellect",zh:"智"},mineral_star:{en:"Mineral / Star",zh:"岩/星"},unknown:{en:"Arcanist",zh:"秘"}},o=n[a]||n.unknown;return N(t)?o.en:o.zh}function fs(e,t=E()){let a=String(e??"").trim().toLowerCase(),o={pending:{en:"Pending",zh:"待审核"},approved:{en:"Approved",zh:"已通过"},rejected:{en:"Rejected",zh:"已拒绝"},removed:{en:"Removed",zh:"已移除"},historical:{en:"Historical",zh:"历史档案"}}[a];return o?N(t)?o.en:o.zh:String(e??"")}function ds(e){return String(e??"").replace(/(\d{1,2})\/(\d{1,2})/g,(t,a,n)=>{let o=Number(a)-1,c=Number(n);return o>=0&&o<12&&c>=1&&c<=31?`${Ca[o]} ${c}`:`${a}/${n}`}).replace(/[–—-]/g," – ").replace(/\s{2,}/g," ").trim()}function Ce(e,t=E()){if(!e)return N(t)?"Focused Flashback":"焦点闪回";let a=typeof e=="string"?e:String(e.label||e.code||""),n=typeof e=="object"?String(e.code||""):"";if(!N(t))return a||n;let o=a.match(/([0-9]+\.[0-9]+|S\d+)?\s*[·.\-]?\s*第\s*(\d+)\s*期\s*(?:[（(]([^）)]+)[）)])?/i);if(o){let l=o[1]||n,u=o[2],m=o[3]?` (${ds(o[3])})`:"";return`${l?`v${l.replace(/^v/i,"")} · `:""}Cycle ${u}${m}`}let c=a.replace(/第\s*(\d+)\s*期/g,"Cycle $1").replace(/焦点闪回/g,"Focused Flashback").replace(/（/g," (").replace(/）/g,")").replace(/(\d{1,2}\/\d{1,2}\s*[–—-]\s*\d{1,2}\/\d{1,2})/g,l=>ds(l)).replace(/\s+/g," ").trim();return/[\u4e00-\u9fff]/.test(c)?n?`v${n.replace(/^v/i,"")} · Focused Flashback`:"Focused Flashback":c||(n?`v${n.replace(/^v/i,"")}`:"Focused Flashback")}var or=[["额外行动","Extra Action"],["虔诚的追随者","Devout Follower"],["失控的模型","The Runaway Model"],["共振回声石","Resonant Echo Stones"],["马头鱼尾兽","Hippocampus"],["卡律布狄斯","Charybdis"],["野生斯库拉","Wild Scylla"],["斯库拉","Scylla"],["金毛羊","Golden-Fleeced Ram"],["日熄蝙蝠","Eclipse Bat"],["洞知","Pursuit"],["余辉","Lingering Glow"],["术具","Conduit"],["仪式","Ultimate"],["电能","Dynamo"],["薪血","Bloodtithe"],["启示","Inspiration"],["升阶","Rank Up"],["位移","Shift"],["燃烧","Burn"],["中毒","Poison"],["石化","Petrify"],["第一关","Stage 1"],["第二关","Stage 2"],["第三关","Stage 3"],["第1关","Stage 1"],["第2关","Stage 2"],["第3关","Stage 3"]],lr={"Ⅰ":"I","Ⅱ":"II","Ⅲ":"III","Ⅳ":"IV","Ⅴ":"V","Ⅵ":"VI"};function wt(e,t=E()){let a=String(e??"").trim(),n=a.replace(/^(?:Stage\s*\d+|第[一二三四五六\d]+关|[ⅠⅡⅢⅣⅤⅥⅦⅧⅨⅩ]+|\d+)\s*[·．.\-]\s*/i,"").trim()||a;return N(t)?Re(n,"en").replace(/^(?:Stage\s*\d+|[IVX]+)\s*·\s*/i,"").trim():n}function Re(e,t=E()){let a=typeof e=="string"?e:String(e?.name??""),n=typeof e=="object"&&e!==null?Number(e.stage_no||e.stageNo||0):0;if(!N(t))return a||(n?`第 ${n} 关`:"");let o=a.normalize("NFKC").trim();if(!o)return n?`Stage ${n}`:"";o=o.replace(/[ⅠⅡⅢⅣⅤⅥ]/g,c=>lr[c]||c),o=o.replace(/[／/]/g," / ");for(let[c,l]of or)o.includes(c)&&(o=o.split(c).join(l));return o=o.replace(/\s*\/\s*/g," / ").replace(/\s*·\s*/g," · ").replace(/\s{2,}/g," ").trim(),/[\u4e00-\u9fff]/.test(o)?n===1?"I · Pursuit / Extra Action":n===2?"II · Lingering Glow / Ultimate":n===3?"III · Conduit / Ultimate":n?`Stage ${n}`:o.replace(/[\u4e00-\u9fff]+/g,"").trim()||"Flashback Stage":o}function bs(e=globalThis.LEADERBOARD_CONFIG?.issueMeta,t=E()){let a=e||{version:"4.2",title:"荒野或仙境",titleEn:"The Waters and the Wild",period:"12/10 – 01/21",periodEn:"Dec 10 – Jan 21"},n=String(a.version||"4.2");if(N(t)){let l=a.titleEn||"The Waters and the Wild",u=a.periodEn||ds(a.period||"12/10 – 01/21");return{version:n,title:l,period:u,fullLabel:`v${n.replace(/^v/i,"")} · ${l} (${u})`}}let o=a.title||"荒野或仙境",c=a.period||"12/10 – 01/21";return{version:n,title:o,period:c,fullLabel:`${n} · ${o}（${c}）`}}var he={beast:{label:"兽",en:"BEAST",enLabel:"Beast",color:"#e59a8d",ribbon:"#8f3430",border:"#c45c52",icon:"./assets/uttu/aff_beast.png"},plant:{label:"木",en:"PLANT",enLabel:"Plant",color:"#a9d4b0",ribbon:"#476e50",border:"#6fa07a",icon:"./assets/uttu/aff_plant.png"},star:{label:"星",en:"STAR",enLabel:"Star",color:"#a3c8e6",ribbon:"#3f5f7c",border:"#6892b8",icon:"./assets/uttu/aff_star.png"},mineral:{label:"岩",en:"MINERAL",enLabel:"Mineral",color:"#e4c48a",ribbon:"#7f5e35",border:"#b88f54",icon:"./assets/uttu/aff_mineral.png"},spirit:{label:"灵",en:"SPIRIT",enLabel:"Spirit",color:"#cbb2e8",ribbon:"#61487c",border:"#9474b8",icon:"./assets/uttu/aff_spirit.png"},intellect:{label:"智",en:"INTELLECT",enLabel:"Intellect",color:"#ebd083",ribbon:"#7b6832",border:"#bfa14b",icon:"./assets/uttu/aff_intellect.png"},mineral_star:{label:"岩/星",en:"MINERAL·STAR",enLabel:"Mineral / Star",color:"#d4c8b8",ribbon:"#5d6370",border:"#9ab0c8",icon:"./assets/uttu/aff_mineral_star.png"},unknown:{label:"秘",en:"ARCANIST",enLabel:"Arcanist",color:"#d8c5ae",ribbon:"#514136",border:"#8a6f59",icon:""}},vs=new Map([["槲寄生",{id:10001,aff:"plant",star:6,en:"Druvis III"}],["红弩箭",{id:10002,aff:"star",star:6,en:"Lilya"}],["尼克·波顿",{id:10003,aff:"beast",star:4,en:"Nick Bottom"}],["小春雀儿",{id:10004,aff:"plant",star:4,en:"Eagle"}],["未锈铠",{id:10005,aff:"spirit",star:6,en:"A Knight"}],["苏芙比",{id:10006,aff:"plant",star:6,en:"Sotheby"}],["X",{id:10007,aff:"intellect",star:5,en:"X"}],["玛丽莲",{id:10008,aff:"beast",star:5,en:"Sweetheart"}],["弄臣",{id:10009,aff:"star",star:3,en:"The Fool"}],["冬",{id:10010,aff:"plant",star:4,en:"Зима"}],["芭妮芭妮",{id:10011,aff:"beast",star:4,en:"Bunny Bunny"}],["狼群",{id:10012,aff:"beast",star:4,en:"Pavia"}],["婴儿蓝",{id:10013,aff:"star",star:5,en:"Baby Blue"}],["夏利",{id:10014,aff:"star",star:5,en:"Charlie"}],["雾行者",{id:10015,aff:"star",star:4,en:"Oliver Fog"}],["柏林以东",{id:10016,aff:"plant",star:5,en:"Bkornblume"}],["帕米埃",{id:10017,aff:"beast",star:5,en:"Dikke"}],["十四行诗",{id:10018,aff:"mineral",star:5,en:"Sonetto"}],["气球派对",{id:10019,aff:"mineral",star:5,en:"Balloon Party"}],["星锑",{id:10020,aff:"star",star:6,en:"Regulus"}],["红斗篷",{id:10021,aff:"mineral",star:4,en:"Mondlicht"}],["无线电小姐",{id:10022,aff:"spirit",star:2,en:"Ms. Radio"}],["APPLe",{id:10023,aff:"star",star:4,en:"APPLe"}],["拉拉泉",{id:10025,aff:"plant",star:3,en:"La Source"}],["铅玻璃",{id:10026,aff:"mineral",star:4,en:"Cristallo"}],["百夫长",{id:10027,aff:"beast",star:6,en:"Centurion"}],["TTT",{id:10028,aff:"star",star:4,en:"TTT"}],["星之眼",{id:10029,aff:"star",star:3,en:"aliEn T"}],["莉拉妮",{id:10030,aff:"beast",star:3,en:"Leilani"}],["约翰·提托",{id:10031,aff:"intellect",star:3,en:"John Titor"}],["讣告人",{id:10032,aff:"mineral",star:5,en:"Necrologist"}],["五色月",{id:10033,aff:"plant",star:5,en:"Satsuki"}],["泥鯭的士",{id:10034,aff:"plant",star:6,en:"An-an Lee"}],["丽莎&路易斯",{id:10035,aff:"spirit",star:3,en:"Twins Sleep"}],["玛蒂尔达",{id:10036,aff:"star",star:5,en:"Matilda"}],["爱宠",{id:10037,aff:"plant",star:4,en:"Rabies"}],["坦南特",{id:10038,aff:"beast",star:5,en:"Tennant"}],["莫桑女士",{id:10039,aff:"mineral",star:4,en:"Ms. Moissan"}],["贝蒂",{id:10040,aff:"mineral",star:3,en:"Bette"}],["吵闹鬼",{id:10041,aff:"spirit",star:4,en:"Poltergeist"}],["兔毛手袋",{id:10042,aff:"beast",star:6,en:"Medicine Pocket"}],["远旅",{id:10043,aff:"star",star:6,en:"Voyager"}],["喀嚓喀嚓",{id:10044,aff:"spirit",star:5,en:"Click"}],["哒哒达利",{id:10045,aff:"beast",star:3,en:"Darley Clatter"}],["温妮弗雷德",{id:10046,aff:"mineral",star:6,en:"Eternity"}],["新巴别塔",{id:10047,aff:"mineral",star:6,en:"Ms. NewBabel"}],["牙仙",{id:10048,aff:"star",star:6,en:"Tooth Fairy"}],["洋葱头",{id:10049,aff:"mineral",star:3,en:"ONiON"}],["斯普特尼克",{id:10050,aff:"star",star:3,en:"Sputnik"}],["洁西卡",{id:10051,aff:"plant",star:6,en:"Jessica"}],["小梅斯梅尔",{id:10052,aff:"intellect",star:4,en:"Mesmer Jr."}],["埃里克",{id:10053,aff:"star",star:4,en:"Erick"}],["门",{id:10054,aff:"intellect",star:2,en:"Door"}],["金蜜儿",{id:10055,aff:"star",star:5,en:"Blonney"}],["恐怖通",{id:10056,aff:"mineral",star:5,en:"Horropedia"}],["梅兰妮",{id:10057,aff:"beast",star:6,en:"Melania"}],["皮克勒斯",{id:10058,aff:"mineral",star:6,en:"Pickles"}],["挖掘艺术",{id:10059,aff:"plant",star:5,en:"Diggers"}],["37",{id:10060,aff:"star",star:6,en:"37"}],["伽菈波那",{id:10061,aff:"mineral",star:6,en:"Kaalaa Baunaa"}],["坎吉拉",{id:10062,aff:"plant",star:5,en:"Kanjira"}],["鬃毛沙砾",{id:10063,aff:"beast",star:6,en:"Shamane"}],["6",{id:10064,aff:"intellect",star:6,en:"6"}],["可燃点",{id:10065,aff:"beast",star:6,en:"Spathodea"}],["和平乌鲁",{id:10066,aff:"mineral",star:5,en:"Ulu"}],["爱兹拉",{id:10067,aff:"star",star:6,en:"Ezra"}],["沙丝绒",{id:10068,aff:"beast",star:5,en:"Desert Flannel"}],["曲娘",{id:10069,aff:"mineral",star:6,en:"Jiu Niangzi"}],["小叶尼塞",{id:10070,aff:"star",star:5,en:"Yenisei"}],["葛天",{id:10071,aff:"beast",star:6,en:"Getian"}],["伊索尔德",{id:10072,aff:"spirit",star:6,en:"Isolde"}],["马库斯",{id:10073,aff:"plant",star:6,en:"Marcus"}],["维拉",{id:10074,aff:"plant",star:6,en:"Vila"}],["阿夫西维",{id:10075,aff:"plant",star:5,en:"Avgust"}],["北方哨歌",{id:10076,aff:"star",star:6,en:"Windsong"}],["塞梅尔维斯",{id:10077,aff:"mineral",star:6,en:"Semmelweis"}],["露西",{id:10078,aff:"intellect",star:6,en:"Lucy"}],["罗蕾莱",{id:10079,aff:"star",star:5,en:"Lorelei"}],["卡卡尼亚",{id:10080,aff:"plant",star:6,en:"Kakania"}],["J",{id:10081,aff:"beast",star:6,en:"J"}],["先驱者",{id:10082,aff:"spirit",star:3,en:"Pioneer"}],["环状水星",{id:10083,aff:"spirit",star:6,en:"Mercuria"}],["蓝手帕",{id:10084,aff:"spirit",star:6,en:"Tuesday"}],["数羊羔",{id:10085,aff:"spirit",star:5,en:"Barbara"}],["阿尔古斯",{id:10086,aff:"plant",star:6,en:"Argus"}],["天使娜娜",{id:10087,aff:"beast",star:6,en:"Anjo Nala"}],["邓肯先生",{id:10088,aff:"beast",star:5,en:"Mr. Duncan"}],["白朗姆",{id:10089,aff:"intellect",star:4,en:"White Rum"}],["洛佩拉",{id:10090,aff:"beast",star:6,en:"Lopera"}],["笃笃骨",{id:10091,aff:"plant",star:6,en:"Willow"}],["纸信圈儿",{id:10092,aff:"star",star:6,en:"Flutterpage"}],["宽檐帽",{id:10093,aff:"mineral",star:5,en:"Brimley"}],["芭卡洛儿",{id:10094,aff:"star",star:6,en:"Barcarola"}],["图图石子",{id:10095,aff:"mineral",star:6,en:"Fatutu"}],["梁月",{id:10096,aff:"star",star:6,en:"Liang Yue"}],["空脑袋",{id:10097,aff:"plant",star:5,en:"Loggerhead"}],["菲林士多",{id:10098,aff:"plant",star:6,en:"Noire"}],["虚构集",{id:10099,aff:"mineral",star:6,en:"Recoleta"}],["阿莱夫",{id:10100,aff:"intellect",star:6,en:"Aleph"}],["冷周六",{id:10101,aff:"plant",star:6,en:"Hissabeth"}],["命名日",{id:10102,aff:"mineral",star:5,en:"Name Day"}],["库珀花环",{id:10103,aff:"star",star:6,en:"Kiperina"}],["诺谛卡",{id:10104,aff:"spirit",star:6,en:"Nautika"}],["乌尔里希",{id:10105,aff:"intellect",star:6,en:"Ulrich"}],["嚼嚼松果",{id:10106,aff:"plant",star:5,en:"Buddy Fairchild"}],["莫莉德尔",{id:10107,aff:"beast",star:6,en:"Moldir"}],["玛丽安娜",{id:10108,aff:"mineral",star:6,en:"Sentinel"}],["卡戎",{id:10109,aff:"spirit",star:6,en:"Charon"}],["艾吉奥·奥迪托雷",{id:10110,aff:"star",star:6,en:"Ezio Auditore"}],["卡珊德拉",{id:10111,aff:"mineral",star:6,en:"Kassandra"}],["阿利克西欧斯",{id:10112,aff:"beast",star:5,en:"Alexios"}],["野树莓",{id:10113,aff:"mineral",star:6,en:"Rubuska"}],["告死鸟",{id:10114,aff:"intellect",star:6,en:"Corvus"}],["贝丽尔",{id:10115,aff:"intellect",star:6,en:"Beryl"}],["灰调蓝",{id:10116,aff:"beast",star:6,en:"Brume"}],["玛尔纱",{id:10117,aff:"beast",star:6,en:"Marsha"}],["伊戈尔",{id:10118,aff:"beast",star:6,en:"Igor"}],["鹭鸶剪",{id:10119,aff:"plant",star:6,en:"Paper Heron"}],["芦草结",{id:10120,aff:"plant",star:4,en:"Reed"}],["程和光",{id:10121,aff:"star",star:6,en:"Cheng Heguang"}],["洛伦兹蝴蝶",{id:10122,aff:"intellect",star:6,en:"Lorentz Butterfly"}],["《湖边的女人》",{id:10123,aff:"plant",star:4,en:"Lady by the Lake"}],["拉莫纳",{id:10124,aff:"plant",star:6,en:"Ramona"}],["哑谜",{id:10125,aff:"intellect",star:6,en:"Enigma"}],["小瑞安侬",{id:10126,aff:"beast",star:6,en:"Rhiannon"}],["珐琅眼",{id:10127,aff:"mineral",star:6,en:"Coppélia"}],["银装小春雀儿",{id:10128,aff:"plant",star:5,en:"Silverwing Eagle"}],["无名者",{id:10129,aff:"mineral",star:6,en:"Ms. Stranger"}],["回声谣",{id:10130,aff:"mineral",star:6,en:"Everecho"}],["奠基石",{id:10131,aff:"mineral",star:6,en:"Cornerstone"}],["双生舞伶",{id:10132,aff:"mineral_star",star:6,en:"The Twins"}],["诺拉",{id:10133,aff:"spirit",star:4,en:"NORA"}],["赫多涅",{id:10134,aff:"mineral",star:6,en:"Hedone"}],["纳西索斯",{id:10135,aff:"beast",star:6,en:"Narcissus"}],["狩勋女巫红弩箭",{id:10136,aff:"star",star:6,en:"Huntsworn Lilya"}],["格林杜尔",{id:10137,aff:"beast",star:4,en:"Glyndŵr"}],["德雷克",{id:10138,aff:"beast",star:6,en:"Drake"}],["佩施塔",{id:10139,aff:"star",star:6,en:"Perchta"}],["伊芙琳",{id:10140,aff:"beast",star:6,en:"Evelyn"}],["爱丝琳",{id:10141,aff:"spirit",star:6,en:"Aisling"}],["波泽蒂",{id:10142,aff:"mineral",star:5,en:"Bozzetto"}]]),Ma=[...vs.entries()].map(([e,t])=>({name:e,...t,portrait:`./assets/portraits/${t.id}.webp`})).sort((e,t)=>t.star-e.star||t.id-e.id),gs=new Map([["joe","J"],["j","J"],["艾吉奥","艾吉奥·奥迪托雷"],["ezio","艾吉奥·奥迪托雷"],["湖边的女人","《湖边的女人》"],["湖中的女人","《湖边的女人》"],["库伯花环","库珀花环"],["银装小春雀","银装小春雀儿"],["小春雀","小春雀儿"],["狩红","狩勋女巫红弩箭"],["施佩塔","佩施塔"],["莫基石","奠基石"],["玛尔莎","玛尔纱"],["瑞安侬","小瑞安侬"],["瑞","小瑞安侬"],["洛伦兹","洛伦兹蝴蝶"],["珐郎眼","珐琅眼"],["法郎眼","珐琅眼"],["芭卡洛尔","芭卡洛儿"],["狗","皮克勒斯"],["水星","环状水星"],["娜娜","天使娜娜"],["泥鯭的士","泥鯭的士"],["泥猛的士","泥鯭的士"],["安安","泥鯭的士"],["槲寄生","槲寄生"],["新巴别塔","新巴别塔"],["巴别塔","新巴别塔"],["兔毛","兔毛手袋"],["气球","气球派对"],["哨歌","北方哨歌"],["纸信","纸信圈儿"],["圈儿","纸信圈儿"],["小鹿","洁西卡"],["百夫","百夫长"],["未锈铠","未锈铠"],["远旅","远旅"],["星锑","星锑"],["tf","牙仙"],["tooth","牙仙"],["bp","气球派对"],["balloon","气球派对"],["medpoc","兔毛手袋"],["med pocket","兔毛手袋"],["mp","兔毛手袋"],["aal","泥鯭的士"],["anan","泥鯭的士"],["an-an","泥鯭的士"],["kb","伽菈波那"],["kaalaa","伽菈波那"],["kaala","伽菈波那"],["bd","伽菈波那"],["black dwarf","伽菈波那"],["bk","柏林以东"],["bkorn","柏林以东"],["fp","纸信圈儿"],["flutter","纸信圈儿"],["f22","图图石子"],["ftt","图图石子"],["ly","梁月"],["liang","梁月"],["ws","北方哨歌"],["wind","北方哨歌"],["newbabel","新巴别塔"],["babel","新巴别塔"],["ms newbabel","新巴别塔"],["anjo","天使娜娜"],["nala","天使娜娜"],["reco","虚构集"],["kip","库珀花环"],["kiper","库珀花环"],["cass","卡珊德拉"],["kass","卡珊德拉"],["alex","阿利克西欧斯"],["druvis","槲寄生"],["d3","槲寄生"],["semmel","塞梅尔维斯"],["semm","塞梅尔维斯"],["marcus","马库斯"],["marc","马库斯"],["lilya","红弩箭"],["hlilya","狩勋女巫红弩箭"],["h-lilya","狩勋女巫红弩箭"],["sp lilya","狩勋女巫红弩箭"],["splilya","狩勋女巫红弩箭"],["huntsworn","狩勋女巫红弩箭"],["zima","冬"],["alien t","星之眼"],["alient","星之眼"],["onion","洋葱头"],["apple","APPLe"],["ezra theodore","爱兹拉"],["ezra","爱兹拉"],["theodore","爱兹拉"],["lady of the lake","《湖边的女人》"],["lbtl","《湖边的女人》"],["lake","《湖边的女人》"],["coppelia","珐琅眼"],["copp","珐琅眼"],["glyndwr","格林杜尔"],["glyn","格林杜尔"],["peishta","佩施塔"],["perch","佩施塔"],["eve","伊芙琳"],["ev","伊芙琳"],["aisling","爱丝琳"],["ais","爱丝琳"],["bozzetto","波泽蒂"],["bozz","波泽蒂"],["soth","苏芙比"],["spath","可燃点"],["spatho","可燃点"],["jiu","曲娘"],["merc","环状水星"],["barc","芭卡洛儿"],["barca","芭卡洛儿"],["hissa","冷周六"],["hiss","冷周六"],["naut","诺谛卡"],["ulr","乌尔里希"],["mold","莫莉德尔"],["sent","玛丽安娜"],["marianne","玛丽安娜"],["rubu","野树莓"],["corv","告死鸟"],["ph","鹭鸶剪"],["heron","鹭鸶剪"],["cheng","程和光"],["chg","程和光"],["heguang","程和光"],["lb","洛伦兹蝴蝶"],["lorentz","洛伦兹蝴蝶"],["butterfly","洛伦兹蝴蝶"],["rhia","小瑞安侬"],["swe","银装小春雀儿"],["seagle","银装小春雀儿"],["silverwing","银装小春雀儿"],["sp eagle","银装小春雀儿"],["stranger","无名者"],["ms stranger","无名者"],["ee","回声谣"],["cs","奠基石"],["corner","奠基石"],["twins","双生舞伶"],["the twins","双生舞伶"],["nora","诺拉"],["hedo","赫多涅"],["narc","纳西索斯"],["kaka","卡卡尼亚"],["iso","伊索尔德"],["reg","星锑"],["cent","百夫长"],["mel","梅兰妮"],["necro","讣告人"],["pick","皮克勒斯"],["dog","皮克勒斯"],["puppy","皮克勒斯"],["sham","鬃毛沙砾"],["tues","蓝手帕"],["lop","洛佩拉"],["will","笃笃骨"],["voy","远旅"],["eter","温妮弗雷德"],["jess","洁西卡"],["changeling","洁西卡"],["deer","洁西卡"],["ak","未锈铠"],["knight","未锈铠"],["bf","嚼嚼松果"],["buddy","嚼嚼松果"],["fairchild","嚼嚼松果"],["df","沙丝绒"],["flannel","沙丝绒"],["yeni","小叶尼塞"],["duncan","邓肯先生"],["mr duncan","邓肯先生"],["wr","白朗姆"],["rum","白朗姆"],["nd","命名日"],["nameday","命名日"],["fool","弄臣"],["radio","无线电小姐"],["ms radio","无线电小姐"],["moissan","莫桑女士"],["ms moissan","莫桑女士"],["mesmer","小梅斯梅尔"],["mesmer jr","小梅斯梅尔"],["darley","哒哒达利"],["twins sleep","丽莎&路易斯"],["lisa & louise","丽莎&路易斯"],["lisa and louise","丽莎&路易斯"],["oliver","雾行者"],["fog","雾行者"],["nick","尼克·波顿"],["bunny","芭妮芭妮"],["baby","婴儿蓝"],["john","约翰·提托"],["titor","约翰·提托"],["la source","拉拉泉"],["lasource","拉拉泉"],["polter","吵闹鬼"],["horro","恐怖通"],["adler","哑谜"],["enigma","哑谜"],["ramona","拉莫纳"],["beryl","贝丽尔"],["brume","灰调蓝"],["marsha","玛尔纱"],["igor","伊戈尔"],["charon","卡戎"],["aleph","阿莱夫"],["noire","菲林士多"],["logger","空脑袋"],["brim","宽檐帽"],["barb","数羊羔"],["argus","阿尔古斯"],["lorelei","罗蕾莱"],["lucy","露西"],["vila","维拉"],["avgust","阿夫西维"],["getian","葛天"],["gt","葛天"],["sonetto","十四行诗"],["dikke","帕米埃"],["charlie","夏利"],["matilda","玛蒂尔达"],["tennant","坦南特"],["satsuki","五色月"],["sweetheart","玛丽莲"],["blonney","金蜜儿"],["diggers","挖掘艺术"],["kanjira","坎吉拉"],["ulu","和平乌鲁"],["pioneer","先驱者"],["reed","芦草结"],["drake","德雷克"]]),dt=new Map,$s=new Map;for(let[e,t]of vs.entries()){let a={name:e,...t};dt.set(e.normalize("NFKC").trim().toLowerCase(),a),t.en&&dt.set(t.en.normalize("NFKC").trim().toLowerCase(),a),$s.set(t.id,[])}for(let[e,t]of gs.entries()){let a=String(e).normalize("NFKC").trim().toLowerCase(),n=dt.get(String(t).normalize("NFKC").trim().toLowerCase());if(!n)continue;dt.has(a)||dt.set(a,n);let o=$s.get(n.id);o&&!o.includes(a)&&o.push(a)}var xa=[{cn:"任意生存",en:"Any Sustain",shortEn:"Sustain",aliases:["任意生存","生存位","治疗位","任意治疗","any sustain","any healer","sustain","healer"]},{cn:"任意角色",en:"Any Arcanist",shortEn:"Any",aliases:["任意角色","任意","自由位","自由","随意","补位","任意补位","any arcanist","any","flex","wildcard"]},{cn:"任意拐位",en:"Any Support",shortEn:"Support",aliases:["任意拐位","拐位","有拐力","任意辅助","有拐力的角色","any support","support","buffer"]}],Yt=new Map;for(let e of xa){Yt.set(e.cn.toLowerCase(),e),Yt.set(e.en.toLowerCase(),e);for(let t of e.aliases)Yt.set(t.toLowerCase(),e)}function Zt(e){let t=String(e??"").trim();return t?Yt.has(t.toLowerCase())?!0:/^(?:任意|有拐力|自由|随意|补位|拐位|生存位|治疗位|any\b|flex\b|wildcard\b)/i.test(t):!1}function Da(e){return Zt(e)}function Ta(e){let t=String(e??"").normalize("NFKC").trim();if(!t)return null;let a=Yt.get(t.toLowerCase());return a?a.cn:/生存|治疗|奶|sustain|heal/i.test(t)&&Zt(t)?"任意生存":/拐|辅助|support|buff/i.test(t)&&Zt(t)?"任意拐位":Zt(t)?"任意角色":null}function Jt(e,t=E()){let a=String(e??"").normalize("NFKC").trim(),n=Ta(a);if(n){let o=xa.find(c=>c.cn===n);if(o)return t==="zh"?o.cn:o.en}return t==="zh"?a||"自由位":/[\u4e00-\u9fff]/.test(a)?"Any Arcanist":a||"Any Arcanist"}function cr(e){return String(e??"").normalize("NFKC").replace(/[（(][^）)]*[）)]/g,"").replace(/^(?:[12一二]?狂想|[12]狂|[0-5]塑|满塑)\s*/u,"").trim()}function ae(e){let t=cr(e);if(!t)return null;let a=t.toLowerCase(),n=gs.get(t)||gs.get(a);if(n){let c=dt.get(n.normalize("NFKC").trim().toLowerCase());if(c)return{...c,portrait:`./assets/portraits/${c.id}.webp`}}let o=dt.get(a);if(o)return{...o,portrait:`./assets/portraits/${o.id}.webp`};if(!/[+/／]|或者|或则/.test(t)&&t.length<=14){let c=null;for(let[l,u]of vs.entries())l.length>=2&&!/^\d+$/.test(l)&&t.includes(l)&&(!c||l.length>c.name.length)&&(c={name:l,...u});if(c)return{...c,portrait:`./assets/portraits/${c.id}.webp`}}return null}var Ea=new Map([["即兴咒语",{cn:"即兴咒语",en:"Impromptu Incantation",aff:"unknown",mono:"IMP"}],["即兴咒语·星",{cn:"即兴咒语·星",en:"Impromptu · Star",aff:"star",mono:"IMP"}],["即兴咒语·木",{cn:"即兴咒语·木",en:"Impromptu · Plant",aff:"plant",mono:"IMP"}],["即兴咒语·兽",{cn:"即兴咒语·兽",en:"Impromptu · Beast",aff:"beast",mono:"IMP"}],["即兴咒语·岩",{cn:"即兴咒语·岩",en:"Impromptu · Mineral",aff:"mineral",mono:"IMP"}],["即兴咒语·灵",{cn:"即兴咒语·灵",en:"Impromptu · Spirit",aff:"spirit",mono:"IMP"}],["即兴咒语·智",{cn:"即兴咒语·智",en:"Impromptu · Intellect",aff:"intellect",mono:"IMP"}]]);function pt(e){let t=String(e??"").normalize("NFKC").trim();if(!t)return null;if(Ea.has(t))return Ea.get(t);let a=t.toLowerCase();for(let o of Ea.values())if(o.en.toLowerCase()===a)return o;let n=a.match(/^impromptu(?:\s*incantation)?(?:\s*[·•:\-]\s*|\s+)(star|plant|beast|mineral|spirit|intellect)$/i);if(n){let o=n[1].toLowerCase();for(let c of Ea.values())if(c.aff===o)return c}return null}function Y(e){let t=ae(e);if(t)return`char:${t.id}`;let a=pt(e);if(a)return`special:${a.cn}`;let n=Ta(e);return n?`wild:${n}`:String(e??"").normalize("NFKC").trim().toLowerCase()}function ze(e){let t=ae(e);if(t)return t.name;let a=pt(e);return a?a.cn:String(e??"").trim()}function W(e,t=E()){let a=String(e??"").trim();if(!a)return"";if(Da(a))return Jt(a,t);let n=pt(a);if(n)return t==="zh"?n.cn:n.en;let o=ae(a);if(o)return t==="zh"?o.name:o.en||o.name;if(/[/／]/.test(a)){let c=a.split(/[/／]/).map(l=>l.trim()).filter(Boolean);if(c.length>1)return c.map(l=>W(l,t)).join(t==="zh"?"/":" / ")}return a}function Se(e,t=E()){let a=String(e??"").trim();if(!a)return"";let n=a.split(/[/／+、,，]/).map(o=>o.trim()).filter(Boolean);return n.length?n.map(o=>W(o,t)).join(" / "):a}function kt(e,t){let a=String(t??"").normalize("NFKC").trim().toLowerCase();if(!a||String(e??"").normalize("NFKC").trim().toLowerCase().includes(a))return!0;if(Da(e)){let l=Jt(e,"en").toLowerCase(),u=Jt(e,"zh").toLowerCase();if(l.includes(a)||u.includes(a))return!0}let o=pt(e);if(o&&(o.cn.toLowerCase().includes(a)||o.en.toLowerCase().includes(a)||"impromptu incantation".includes(a)))return!0;let c=ae(e);if(c){if(c.name.normalize("NFKC").toLowerCase().includes(a)||c.en&&c.en.normalize("NFKC").toLowerCase().includes(a))return!0;let l=ae(a);if(l&&l.id===c.id)return!0;let u=$s.get(c.id)||[];for(let m of u)if(m===a||a.length>=2&&m.length>=3&&m.includes(a))return!0}return!1}var $n=new Map([["37","37"],["6","6"],["joe","J"],["j","J"],["瑞","小瑞安侬"],["纸","纸信圈儿"],["圈","纸信圈儿"],["佩","佩施塔"],["德","德雷克"],["鬃","鬃毛沙砾"],["伊","伊索尔德"],["燃","可燃点"],["莫","莫莉德尔"],["纳","纳西索斯"],["程","程和光"],["梅","梅兰妮"],["乌","乌尔里希"],["戈","伊戈尔"],["哑","哑谜"],["哨","北方哨歌"],["蝶","洛伦兹蝴蝶"],["洛","洛佩拉"],["卡","卡卡尼亚"],["戎","卡戎"],["鹭","鹭鸶剪"],["灰","灰调蓝"],["维","维拉"],["水","环状水星"],["环","环状水星"],["娜","天使娜娜"],["草","芦草结"],["纱","玛尔纱"],["拉","拉莫纳"],["蓝","蓝手帕"],["月","梁月"],["莱","阿莱夫"],["花","库珀花环"],["珐","珐琅眼"],["赫","赫多涅"],["回","回声谣"],["舞","双生舞伶"],["百","百夫长"],["红","狩勋女巫红弩箭"],["珊","卡珊德拉"],["菲","菲林士多"],["冷","冷周六"],["虚","虚构集"],["葛","葛天"],["蛾","无名者"],["诺","诺谛卡"],["塞","塞梅尔维斯"],["莓","野树莓"],["贝","贝丽尔"],["鸭","牙仙"],["牙","牙仙"],["露","露西"],["芭","芭卡洛儿"],["狗","皮克勒斯"],["图","图图石子"],["兔","兔毛手袋"],["鹿","洁西卡"],["曲","曲娘"],["阿","阿尔古斯"],["苏","苏芙比"],["柏","柏林以东"],["泥","泥鯭的士"],["安","泥鯭的士"],["温","温妮弗雷德"],["塔","新巴别塔"],["星","星锑"],["远","远旅"],["铠","未锈铠"],["槲","槲寄生"],["笃","笃笃骨"]]);function hs(e,t=""){let a=String(e??"").trim();if(!a)return null;if(a==="红"&&t.includes("红弩箭")&&!t.includes("狩"))return ae("红弩箭");let n=ae(a);if(n)return n;let o=$n.get(a)||$n.get(a.toLowerCase());return o?ae(o):null}function En(e,t=""){let a=String(e??"").normalize("NFKC").trim(),n=[],o=0;for(;o<a.length;){if(/\s/.test(a[o])){o+=1;continue}if(a.slice(o,o+3).toLowerCase()==="joe"){let m=ae("J");m&&n.push(m),o+=3;continue}if(a.slice(o,o+2)==="37"){let m=ae("37");m&&n.push(m),o+=2;continue}let u=hs(a[o],t);if(!u)return null;n.push(u),o+=1}return n.length?n:null}function Aa(e,t=""){let a=String(e??"").trim();if(!a)return null;let n=ae(a);if(n)return{type:"char",raw:a,char:n};let o=pt(a);if(o)return{type:"archetype",raw:a,special:o};if(Zt(a))return{type:"wild",raw:a,label:a.length>6?a.slice(0,6):a};if(/[/／]|或者|或则|或/.test(a)){let l=a.split(/[/／]|或者|或则|或/).map(f=>f.trim()).filter(Boolean),u=[],m=new Set,p=!1;for(let f of l){let d=hs(f,t);if(d){m.has(d.id)||(m.add(d.id),u.push(d));continue}let b=En(f,t);if(b){b.length>1&&(p=!0);for(let g of b)m.has(g.id)||(m.add(g.id),u.push(g))}}if(u.length===1&&l.length===1)return{type:"char",raw:a,char:u[0]};if(u.length>=1){let f=p?"多组合":`${l.length}选1`,d=u.length<=2?u.map(b=>b.name.slice(0,3)).join("/"):`${u[0].name.slice(0,3)}等${u.length}人`;return{type:"flex",raw:a,chars:u,optionCount:l.length,hasCombo:p,tag:f,label:d}}}let c=hs(a,t);return c?{type:"char",raw:a,char:c}:{type:"unknown",raw:a}}function La(e,t=E()){let a=Array.isArray(e?.chars)?e.chars:[],n=Number(e?.optionCount)||a.length||2,o=!!(e?.hasCombo||e?.tag==="多组合");if(t==="zh"){let f=o?"多组合":`${n}选1`,d=a.map(y=>y.name),b=d.length<=2?d.map(y=>y.slice(0,3)).join("/"):`${d[0].slice(0,3)}等${d.length}人`,g=d.join(" / ");return{tag:f,label:b,fullList:g,title:`可选替换位（${f}）：${g}`}}let c=o?"COMBO":`1 OF ${n}`,l=a.map(f=>f.en||f.name),u=(f,d=9)=>f.length>d?`${f.slice(0,d-1)}…`:f,m=l.length<=2?l.map(f=>u(f,8)).join(" / "):`${u(l[0],9)} +${l.length-1}`,p=l.join(" / ");return{tag:c,label:m,fullList:p,title:`Flex (${c}): ${p}`}}function Ra(e,t=E()){let a=String(e?.raw||e?.label||"").trim();if(t==="zh"){let o=e?.label||Jt(a,"zh");return{sub:"自由位",label:o,title:`自由补位：${a||o}`}}let n=Jt(a,"en");return{sub:"FLEX",label:n,title:`Flex Slot: ${n}`}}function Ve(e,t=""){let a=Array.isArray(e)?e.map(m=>String(m??"").trim()).filter(Boolean):[];if(!a.length)return[];if(a.length>1)return a.map(m=>Aa(m,t)).filter(Boolean);let n=a[0],o=ae(n);if(o)return[{type:"char",raw:n,char:o}];let c=n.split(/[+＋]/).map(m=>m.trim()).filter(Boolean),l=[],u=!0;for(let m=0;m<c.length;m++){let p=c[m];if(m===0){if(/[/／]/.test(p)){let g=p.split(/[/／]/).map(h=>h.trim()).filter(Boolean).map(h=>Aa(h,t));if(g.length>=2&&g.every(h=>h&&h.type!=="unknown")){l.push(...g);continue}}let f=En(p,t);if(f){for(let b of f)l.push({type:"char",raw:b.name,char:b});continue}let d=Aa(p,t);if(d&&d.type!=="unknown")l.push(d);else{u=!1;break}}else{let f=Aa(p,t);if(f&&f.type!=="unknown")l.push(f);else{u=!1;break}}}return u&&l.length?l:[{type:"legacy",raw:n}]}function Ct(e,t=""){let a=Ve(e,t),n=[];for(let o of a)if(o.type==="char"&&o.char)n.push(o.char.name);else if(o.type==="flex"&&o.chars?.length)for(let c of o.chars)n.push(c.name);else o.raw&&n.push(o.raw);return n}function Xt(e){let t=ae(e);if(t?.aff)return t.aff;let a=String(e??"");return a.includes("·木")?"plant":a.includes("·星")?"star":a.includes("·岩")?"mineral":a.includes("·兽")?"beast":a.includes("·灵")?"spirit":a.includes("·智")?"intellect":"unknown"}var dr="https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.2",pr="https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",An="https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",Mn="https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",qt=new Map([["时代遗留物",{cn:"时代遗留物",en:"Remains of the Era",version:"4.2",edition:"Collector's Edition",editionTagEn:"4.2 Collector's Edition",weakness:["mineral","spirit"],tags:["岩灵增幅","反击仪式"],tagsEn:["Mineral / Spirit","Counter & Ultimate"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.2",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a2_boss1.webp",hero:"./assets/bosses/v4a2_boss1_wide.webp",pos:"50% 22%"}],["神话的遗闻",{cn:"神话的遗闻",en:"Eidolon of Avarice",version:"4.1",edition:"Collector's Edition",editionTagEn:"4.1 Collector's Edition",weakness:["star","plant"],tags:["群体伤害","爆发伤害"],tagsEn:["Mass DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a1_boss1.webp",hero:"./assets/bosses/v4a1_boss1_wide.webp",pos:"50% 22%"}],["思想的表观",{cn:"思想的表观",en:"Manifestation of Thought",version:"4.1",edition:"Collector's Edition",editionTagEn:"4.1 Collector's Edition",weakness:["intellect","beast"],tags:["护盾","额外行动"],tagsEn:["Shield","Extra Action"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a1_boss2.webp",hero:"./assets/bosses/v4a1_boss2_wide.webp",pos:"50% 24%"}],["生命的饥馑",{cn:"生命的饥馑",en:"Coveter of Eternity",version:"4.1",edition:"Collector's Edition",editionTagEn:"4.1 Collector's Edition",weakness:["mineral","spirit"],tags:["仪式伤害","即时治疗"],tagsEn:["Ultimate DMG","Instant Heal"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a1_boss3.webp",hero:"./assets/bosses/v4a1_boss3_wide.webp",pos:"50% 18%"}],["生命的饥谨",{cn:"生命的饥馑",en:"Coveter of Eternity",version:"4.1",edition:"Collector's Edition",editionTagEn:"4.1 Collector's Edition",weakness:["mineral","spirit"],tags:["仪式伤害","即时治疗"],tagsEn:["Ultimate DMG","Instant Heal"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a1_boss3.webp",hero:"./assets/bosses/v4a1_boss3_wide.webp",pos:"50% 18%"}],["子弹的冬年",{cn:"子弹的冬年",en:"The Bullet-Torn Winter",version:"4.0",edition:"Witness's Edition",editionTagEn:"v4.0 Anomaly Gallery",weakness:["star","beast"],tags:["群体伤害","爆发伤害"],tagsEn:["Mass DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a0_boss1.webp",hero:"./assets/bosses/v4a0_boss1.webp",pos:"50% 22%"}],["急性猩红症·Ⅱ型",{cn:"急性猩红症·Ⅱ型",en:"Insatiable Bloodsucker Type II",version:"3.9",edition:"Witness's Edition",editionTagEn:"v3.9 Anomaly Gallery",weakness:["beast","plant","star","mineral"],tags:["自然灵感","仪式解控"],tagsEn:["Natural Afflatus","Ultimate Cleanse"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v3a9_boss1.webp",hero:"./assets/bosses/v3a9_boss1.webp",pos:"50% 24%"}],["太阳的宠臣",{cn:"太阳的宠臣",en:"The Sun's Thrall",version:"3.8",edition:"Witness's Edition",editionTagEn:"v3.8 Anomaly Gallery",weakness:["star","mineral"],tags:["治疗咒语","主动攻击"],tagsEn:["Heal Incantation","Active Attack"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v3a8_boss1.webp",hero:"./assets/bosses/v3a8_boss1.webp",pos:"50% 28%"}],["旧日的荣耀",{cn:"旧日的荣耀",en:"Glory Days Manifest",version:"3.7",edition:"Witness's Edition",editionTagEn:"v3.7 Anomaly Gallery",weakness:["mineral","spirit"],tags:["多增益叠层","爆发伤害"],tagsEn:["1-target DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Glory_Days_Manifest_(Enemy)",thumb:"./assets/bosses/v3a7_boss1.webp",hero:"./assets/bosses/v3a7_boss1.webp",dossier:"./assets/bosses/global_glory_days_manifest_dossier.webp",pos:"50% 22%"}],["自我同情者",{cn:"自我同情者",en:"The Self-Pitying Avenger",version:"S02",edition:"Witness's Edition",editionTagEn:"S02 Anomaly Gallery",weakness:["star","mineral"],tags:["现实创伤","及时治疗"],tagsEn:["Mass DMG","Instant Heal"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/The_Self-Pitying_Avenger_(Enemy)",thumb:"./assets/bosses/sp02_boss1.webp",hero:"./assets/bosses/sp02_boss1.webp",dossier:"./assets/bosses/global_self_pitying_avenger_dossier.webp",pos:"50% 25%"}],["超限的囚徒·Ⅱ型",{cn:"超限的囚徒·Ⅱ型",en:"Captive of Transcendentality Type II",version:"3.6",edition:"Witness's Edition",editionTagEn:"v3.6 Anomaly Gallery",weakness:["spirit","intellect"],tags:["术阵仪式","单体爆发"],tagsEn:["1-target DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Captive_of_Transcendentality_Type_II_(Enemy)",thumb:"./assets/bosses/v3a6_boss1.webp",hero:"./assets/bosses/v3a6_boss1.webp",dossier:"./assets/bosses/global_captive_t2_dossier.webp",pos:"50% 20%"}],["信仰的移位·Ⅱ型",{cn:"信仰的移位·Ⅱ型",en:"Distortion of Faith Type II",version:"3.5",edition:"Witness's Edition",editionTagEn:"v3.5 Anomaly Gallery",weakness:["intellect","beast"],tags:["术法输出","增益解崩"],tagsEn:["Mass DMG","Debuff Incantation"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Distortion_of_Faith_Type_II_(Enemy)",thumb:"./assets/bosses/v3a5_boss1.webp",hero:"./assets/bosses/v3a5_boss1.webp",dossier:"./assets/bosses/global_distortion_of_faith_t2_dossier.webp",pos:"50% 24%"}],["毁灭的履带",{cn:"毁灭的履带",en:"Caterpillar of Destruction",version:"3.4",edition:"Witness's Edition",editionTagEn:"v3.4 Anomaly Gallery",weakness:["plant","star"],tags:["克制群攻","破甲暴露"],tagsEn:["Mass DMG","Dispel Buff"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Caterpillar_of_Destruction_(Enemy)",thumb:"./assets/bosses/v3a4_boss1.webp",hero:"./assets/bosses/v3a4_boss1.webp",dossier:"./assets/bosses/global_caterpillar_of_destruction_dossier.webp",pos:"50% 35%"}],["急性猩红症",{cn:"急性猩红症",en:"Insatiable Bloodsucker",version:"3.3",edition:"Witness's Edition",editionTagEn:"v3.3 Anomaly Gallery",weakness:["beast","spirit","intellect"],tags:["群体伤害","仪式清debuff"],tagsEn:["Mass DMG","Buff Incantation"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Insatiable_Bloodsucker_(Enemy)",thumb:"./assets/bosses/v3a3_boss1.webp",hero:"./assets/bosses/v3a3_boss1.webp",dossier:"./assets/bosses/global_insatiable_bloodsucker_dossier.webp",pos:"50% 28%"}],["超限的囚徒",{cn:"超限的囚徒",en:"Captive of Transcendentality",version:"3.2",edition:"Witness's Edition",editionTagEn:"v3.2 Anomaly Gallery",weakness:["beast","intellect"],tags:["单体追击","3回合仪式窗"],tagsEn:["1-target DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Captive_of_Transcendentality_(Enemy)",thumb:"./assets/bosses/v3a2_boss2.webp",hero:"./assets/bosses/v3a2_boss2.webp",dossier:"./assets/bosses/global_captive_t1_dossier.webp",pos:"50% 20%"}],["蜕化的残响",{cn:"蜕化的残响",en:"The Cocooned Lament",version:"3.2",edition:"Witness's Edition",editionTagEn:"v3.2 Anomaly Gallery",weakness:["mineral","beast"],tags:["精神创伤","额外行动"],tagsEn:["Mass DMG","Extra Action"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/The_Cocooned_Lament_(Enemy)",thumb:"./assets/bosses/v3a2_boss1.webp",hero:"./assets/bosses/v3a2_boss1.webp",dossier:"./assets/bosses/global_cocooned_lament_dossier.webp",pos:"50% 30%"}],["信仰的移位",{cn:"信仰的移位",en:"Distortion of Faith",version:"3.2",edition:"Witness's Edition",editionTagEn:"v3.2 Anomaly Gallery",weakness:["spirit","intellect"],tags:["群体伤害","主动减益"],tagsEn:["Mass DMG","Debuff Incantation"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Distortion_of_Faith_(Enemy)",thumb:"./assets/bosses/v3a2_boss3.webp",hero:"./assets/bosses/v3a2_boss3.webp",dossier:"./assets/bosses/global_distortion_of_faith_t1_dossier.webp",pos:"50% 24%"}]]),ys=new Map;for(let[e,t]of qt.entries())if(t.en){let a=t.en.toLowerCase();ys.has(a)||ys.set(a,t.cn||e)}var Sn=["Ⅰ","Ⅱ","Ⅲ","Ⅳ","Ⅴ","Ⅵ","Ⅶ","Ⅷ","Ⅸ","Ⅹ","Ⅺ","Ⅻ","ⅩⅢ","ⅩⅣ","ⅩⅤ","ⅩⅥ","ⅩⅦ","ⅩⅧ","ⅩⅨ","ⅩⅩ"];function Et(e){let t=Number(e)-1;return t>=0&&t<Sn.length?Sn[t]:String(e??"")}function Ie(e,t="new"){let a=String(e??"").trim();if(qt.has(a))return qt.get(a);let n=ys.get(a.toLowerCase());return n&&qt.has(n)?qt.get(n):{cn:a,en:t==="new"?"Collector's Edition Survey":"Anomaly Gallery Specimen",version:"",edition:t==="new"?"Collector's Edition":"Witness's Edition",editionTagEn:t==="new"?"Collector's Edition":"Anomaly Gallery",weakness:[],tags:[],tagsEn:[],wiki:t==="new"?dr:An,wikiEn:Mn,thumb:"",hero:"",pos:"50% 25%"}}function Ss(e,t="new"){return Ie(e,t).en}function me(e,t=E()){let a=String(e??"").trim(),n=Ie(a);return t==="zh"?n.cn||a:n.en||a}function ws(e,t="new",a=E()){let n=Ie(e,t);return a==="zh"?n.en:n.editionTagEn||(t==="new"?"Collector's Edition":"Anomaly Gallery")}function xn(e,t=E()){let a=Ie(e);return t==="zh"?Array.isArray(a.tags)?a.tags:[]:Array.isArray(a.tagsEn)&&a.tagsEn.length?a.tagsEn:[]}function Dn(e,t="new",a=E()){let n=Ie(e,t);return a==="zh"?n.wiki||(t==="new"?pr:An):n.wikiEn||Mn}var _t=[{stageNo:1,match:["薪血","bloodtithe","虔诚的追随者","devout follower","devout believer"],hero:"./assets/bosses/fb_devout_follower.webp",thumb:"./assets/bosses/fb_devout_follower.webp",pos:"50% 20%",wikiEn:"https://reverse1999.fandom.com/wiki/Focused_Flashback",wikiZh:"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",enemies:[{name:"虔诚的追随者",en:"Devout Follower",icon:"./assets/bosses/fb_devout_follower_icon.png",art:"./assets/bosses/fb_devout_follower.webp"}]},{stageNo:2,match:["中毒","启示","poison","inspiration","impromptu","失控的模型","共振回声石","runaway model","echo stone"],hero:"./assets/bosses/fb_runaway_model.webp",thumb:"./assets/bosses/fb_runaway_model.webp",pos:"50% 22%",wikiEn:"https://reverse1999.fandom.com/wiki/Focused_Flashback",wikiZh:"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",enemies:[{name:"失控的模型",en:"The Runaway Model",icon:"./assets/bosses/fb_runaway_model_icon.png",art:"./assets/bosses/fb_runaway_model.webp"},{name:"共振回声石",en:"Resonant Echo Stones",icon:"./assets/bosses/fb_echo_stones_icon.png",art:"./assets/bosses/fb_echo_stones.webp"}]},{stageNo:3,match:["洞知","额外行动","pursuit","extra action","charybdis","hippocampus"],hero:"./assets/bosses/fb_stage1.webp",thumb:"./assets/bosses/fb_stage1.webp",pos:"50% 22%",wikiEn:"https://reverse1999.fandom.com/wiki/Focused_Flashback",wikiZh:"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",enemies:[{name:"马头鱼尾兽",en:"Hippocampus",icon:"./assets/bosses/fb_hippocampus_icon.png",art:"./assets/bosses/fb_hippocampus.webp"},{name:"卡律布狄斯",en:"Charybdis",icon:"./assets/bosses/fb_charybdis_icon.png",art:"./assets/bosses/fb_stage1.webp"}]},{stageNo:2,match:["余辉","斯库拉","lingering glow","afterglow","scylla"],hero:"./assets/bosses/fb_stage2.webp",thumb:"./assets/bosses/fb_stage2.webp",pos:"50% 24%",wikiEn:"https://reverse1999.fandom.com/wiki/Focused_Flashback",wikiZh:"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",enemies:[{name:"斯库拉",en:"Scylla",icon:"./assets/bosses/fb_scylla_icon.png",art:"./assets/bosses/fb_scylla.webp"},{name:"野生斯库拉",en:"Wild Scylla",icon:"./assets/bosses/fb_wild_scylla_icon.png",art:"./assets/bosses/fb_stage2.webp"}]},{stageNo:3,match:["术具","金毛羊","conduit","golden-fleeced","golden fleece","ram","eclipse bat"],hero:"./assets/bosses/fb_stage3.webp",thumb:"./assets/bosses/fb_stage3.webp",pos:"50% 20%",wikiEn:"https://reverse1999.fandom.com/wiki/Focused_Flashback",wikiZh:"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",enemies:[{name:"金毛羊",en:"Golden-Fleeced Ram",icon:"./assets/bosses/fb_golden_fleece_icon.png",art:"./assets/bosses/fb_stage3.webp"}]}];function Pa(e){if(e==null)return _t[0];if(typeof e=="number")return _t.find(c=>c.stageNo===e)||_t[0];let a=(typeof e=="string"?e:String(e.name||"")).toLowerCase(),n=_t.find(c=>c.match.some(l=>a.includes(l)));if(n)return n;let o=Number(typeof e=="object"?e.stage_no||e.stageNo:e);return _t.find(c=>c.stageNo===o)||_t[0]}function At(e){return`./assets/uttu/bg_pz00${Math.min(6,Math.max(2,Number(e)||6))}.webp`}var wn=[{minScore:5e4,grade:"C",subGrade:"C",tier:"c",tagEn:"",tagZh:"",labelEn:"C",labelZh:"C",imgEn:"./assets/grades/global_c.webp",imgZh:"./assets/grades/c4.webp"},{minScore:15e4,grade:"B",subGrade:"B",tier:"b",tagEn:"",tagZh:"",labelEn:"B",labelZh:"B",imgEn:"./assets/grades/global_b.webp",imgZh:"./assets/grades/b4.webp"},{minScore:3e5,grade:"A",subGrade:"A",tier:"a",tagEn:"",tagZh:"",labelEn:"A",labelZh:"A",imgEn:"./assets/grades/global_a.webp",imgZh:"./assets/grades/a4.webp"},{minScore:5e5,grade:"S",subGrade:"S",tier:"s",tagEn:"",tagZh:"",labelEn:"S",labelZh:"S",imgEn:"./assets/grades/global_s.webp",imgZh:"./assets/grades/s_v4.webp"},{minScore:8e5,grade:"SS",subGrade:"SS",tier:"ss",tagEn:"",tagZh:"",labelEn:"SS",labelZh:"SS",imgEn:"./assets/grades/global_ss.webp",imgZh:"./assets/grades/ss_v4.webp"},{minScore:125e4,grade:"SSS",subGrade:"SSS I",tier:"sss",tagEn:"",tagZh:"",labelEn:"SSS I",labelZh:"SSS Ⅰ",imgEn:"./assets/grades/global_sss1.webp",imgZh:"./assets/grades/sss_prism.webp"},{minScore:25e5,grade:"SSS",subGrade:"SSS II",tier:"sss",tagEn:"",tagZh:"",labelEn:"SSS II",labelZh:"SSS Ⅱ",imgEn:"./assets/grades/global_sss2.webp",imgZh:"./assets/grades/sss_prism.webp"},{minScore:5e6,grade:"SSS",subGrade:"SSS III",tier:"sss",tagEn:"",tagZh:"",labelEn:"SSS III",labelZh:"SSS Ⅲ",imgEn:"./assets/grades/global_sss3.webp",imgZh:"./assets/grades/sss_prism.webp"},{minScore:1e7,grade:"SSS",subGrade:"SSS IV",tier:"sss",tagEn:"",tagZh:"",labelEn:"SSS IV",labelZh:"SSS Ⅳ",imgEn:"./assets/grades/global_sss4.webp",imgZh:"./assets/grades/global_sss4.webp"},{minScore:1e8,grade:"SSS",subGrade:"SSS IV",tier:"mythic",tagEn:"100M+",tagZh:"破亿",labelEn:"SSS IV · 100M+ Mythic",labelZh:"SSS Ⅳ · 破亿",imgEn:"./assets/grades/global_sss4.webp",imgZh:"./assets/grades/sss_prism.webp"}];function Ia(e,t=E()){let a=typeof e=="bigint"?e:BigInt(Math.max(0,Math.trunc(Number(String(e||0).replace(/,/g,""))||0))),n=t!=="zh";for(let o=wn.length-1;o>=0;o--){let c=wn[o];if(a>=BigInt(c.minScore))return{grade:c.grade,subGrade:c.subGrade,tier:c.tier,tag:n?c.tagEn:c.tagZh,img:n?c.imgEn:c.imgZh}}return{grade:"—",subGrade:"—",tier:"none",tag:"",img:""}}function Ba(e){switch(e){case"beast":return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17L9 6l3 5 3-5 4 11-7 3-7-3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="14" r="1.6" fill="currentColor"/></svg>';case"plant":return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V8m0 0C12 5 15.5 4 18 5c0 3.5-2.5 6-6 6m0-3C12 5 8.5 4 6 5c0 3.5 2.5 6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';case"star":return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.1 6.4L20.5 12l-6.4 2.1L12 20.5l-2.1-6.4L3.5 12l6.4-2.1L12 3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';case"mineral":return'<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,3 19.5,9.5 16.5,20 7.5,20 4.5,9.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 3v17M4.5 9.5h15" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.65"/></svg>';case"spirit":return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 4.5a7.5 7.5 0 1 0 4 13.8A6.2 6.2 0 0 1 15.5 4.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="16.5" cy="9" r="1.4" fill="currentColor"/></svg>';case"intellect":return'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="1.6"/><polygon points="12,6 17,15 7,15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>';default:return'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2.5 2"/><path d="M12 7v10M7 12h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'}}function Tn(){return`<svg class="slot-insight-svg" viewBox="0 0 40 34" aria-hidden="true">
    <polygon points="16,4 28,26 4,26" fill="none" stroke="currentColor" stroke-width="1.4" />
    <polygon points="24,9 35,28 13,28" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.72" />
  </svg>`}function et(e){let t=String(e??"").trim();if(!t)return"IX";if(/^(?:impromptu|即兴咒语)/i.test(t))return"IMP";if(/^[A-Za-z0-9]{1,3}$/.test(t))return t.toUpperCase();let a=t.match(/^[A-Za-z0-9]+/);return a&&a[0].length<=3?a[0].toUpperCase():Array.from(t).slice(0,2).join("")}var Fa={dps:{en:"DPS",zh:"主C输出"},"sub-dps":{en:"Sub-DPS",zh:"副C输出"},support:{en:"Support",zh:"辅助增伤"},sustain:{en:"Sustain",zh:"生存保障"},shield:{en:"Shield",zh:"护盾"},heal:{en:"Heal",zh:"治疗"},"extra-action":{en:"Extra Action",zh:"额外行动"},pursuit:{en:"Pursuit",zh:"洞知追击"},ultimate:{en:"Ultimate",zh:"至终仪式"},impromptu:{en:"Impromptu Incantation",zh:"即兴咒语"},burn:{en:"Burn",zh:"燃烧"},poison:{en:"Poison",zh:"中毒"},bloodtithe:{en:"Bloodtithe",zh:"薪血"},dynamo:{en:"Dynamo",zh:"电能"},"lingering-glow":{en:"Lingering Glow",zh:"余辉"},conduit:{en:"Conduit",zh:"术具"},"rank-up":{en:"Rank Up",zh:"升阶"},debuff:{en:"Debuff",zh:"减益削弱"},control:{en:"Control",zh:"控制"},counter:{en:"Counter / Riposte",zh:"反制 / 反击"}},Ln={槲寄生:{dmg:"mental",roles:["dps","control","support","rank-up"],euphoria:!0,version:"1.0"},红弩箭:{dmg:"reality",roles:["dps","extra-action","ultimate"],euphoria:!0,version:"1.0"},"尼克·波顿":{dmg:"mental",roles:["support","sustain"],euphoria:!1,version:"1.0"},小春雀儿:{dmg:"reality",roles:["dps","debuff"],euphoria:!1,version:"1.0"},未锈铠:{dmg:"reality",roles:["dps","ultimate"],euphoria:!0,version:"1.0"},苏芙比:{dmg:"reality",roles:["heal","sustain","poison"],euphoria:!0,version:"1.0"},X:{dmg:"reality",roles:["sub-dps","control","debuff"],euphoria:!1,version:"1.0"},玛丽莲:{dmg:"reality",roles:["dps","control"],euphoria:!1,version:"1.0"},弄臣:{dmg:"mental",roles:["sustain","counter"],euphoria:!1,version:"1.0"},冬:{dmg:"mental",roles:["support","control"],euphoria:!1,version:"1.0"},芭妮芭妮:{dmg:"reality",roles:["heal","sustain"],euphoria:!1,version:"1.0"},狼群:{dmg:"mental",roles:["dps","sustain"],euphoria:!1,version:"1.0"},婴儿蓝:{dmg:"mental",roles:["debuff","control"],euphoria:!1,version:"1.0"},夏利:{dmg:"mental",roles:["dps","sub-dps"],euphoria:!1,version:"1.0"},雾行者:{dmg:"reality",roles:["support","sustain"],euphoria:!1,version:"1.0"},柏林以东:{dmg:"reality",roles:["debuff","sub-dps","control","ultimate"],euphoria:!0,version:"1.0"},帕米埃:{dmg:"mental",roles:["sub-dps","heal"],euphoria:!1,version:"1.0"},十四行诗:{dmg:"reality",roles:["support","control","sub-dps"],euphoria:!1,version:"1.0"},气球派对:{dmg:"reality",roles:["heal","sustain","counter"],euphoria:!1,version:"1.0"},星锑:{dmg:"mental",roles:["sub-dps","support","impromptu","conduit"],euphoria:!0,version:"1.0"},红斗篷:{dmg:"reality",roles:["dps"],euphoria:!1,version:"1.0"},无线电小姐:{dmg:"mental",roles:["control","debuff"],euphoria:!1,version:"1.0"},APPLe:{dmg:"mental",roles:["sub-dps","heal"],euphoria:!1,version:"1.0"},拉拉泉:{dmg:"mental",roles:["heal","sustain"],euphoria:!1,version:"1.0"},铅玻璃:{dmg:"reality",roles:["support","sustain"],euphoria:!1,version:"1.0"},百夫长:{dmg:"reality",roles:["dps","ultimate"],euphoria:!0,version:"1.0"},TTT:{dmg:"mental",roles:["sub-dps","debuff"],euphoria:!1,version:"1.0"},星之眼:{dmg:"reality",roles:["sub-dps","control","counter"],euphoria:!1,version:"1.0"},莉拉妮:{dmg:"reality",roles:["support","sub-dps"],euphoria:!1,version:"1.0"},"约翰·提托":{dmg:"reality",roles:["shield","support"],euphoria:!1,version:"1.0"},讣告人:{dmg:"mental",roles:["support","sustain"],euphoria:!1,version:"1.0"},五色月:{dmg:"mental",roles:["sub-dps","control"],euphoria:!1,version:"1.0"},泥鯭的士:{dmg:"reality",roles:["support","rank-up","impromptu","control"],euphoria:!0,version:"1.0"},"丽莎&路易斯":{dmg:"mental",roles:["support","control"],euphoria:!1,version:"1.0"},玛蒂尔达:{dmg:"mental",roles:["sub-dps","impromptu","lingering-glow"],euphoria:!0,version:"1.0"},爱宠:{dmg:"reality",roles:["sub-dps","poison"],euphoria:!1,version:"1.0"},坦南特:{dmg:"reality",roles:["shield","sustain","debuff"],euphoria:!0,version:"1.0"},莫桑女士:{dmg:"reality",roles:["shield","control"],euphoria:!1,version:"1.0"},贝蒂:{dmg:"reality",roles:["shield","support"],euphoria:!1,version:"1.0"},吵闹鬼:{dmg:"mental",roles:["sustain","support"],euphoria:!1,version:"1.0"},兔毛手袋:{dmg:"mental",roles:["heal","sustain","debuff","control"],euphoria:!0,version:"1.0"},远旅:{dmg:"mental",roles:["sub-dps","control","counter","impromptu"],euphoria:!0,version:"1.0"},喀嚓喀嚓:{dmg:"mental",roles:["sub-dps","debuff"],euphoria:!1,version:"1.0"},哒哒达利:{dmg:"mental",roles:["support"],euphoria:!1,version:"1.0"},温妮弗雷德:{dmg:"reality",roles:["dps","bloodtithe","ultimate"],euphoria:!0,version:"1.0"},新巴别塔:{dmg:"reality",roles:["shield","sustain","counter"],euphoria:!0,version:"1.0"},洋葱头:{dmg:"reality",roles:["sub-dps"],euphoria:!1,version:"1.0"},斯普特尼克:{dmg:"mental",roles:["sustain","counter","control"],euphoria:!1,version:"1.0"},小梅斯梅尔:{dmg:"mental",roles:["sub-dps","control"],euphoria:!1,version:"1.0"},埃里克:{dmg:"reality",roles:["sub-dps","debuff"],euphoria:!1,version:"1.0"},门:{dmg:"reality",roles:["support","shield"],euphoria:!1,version:"1.0"},梅兰妮:{dmg:"mental",roles:["dps","ultimate"],euphoria:!0,version:"1.1"},皮克勒斯:{dmg:"mental",roles:["support","sub-dps","extra-action"],euphoria:!0,version:"1.1"},挖掘艺术:{dmg:"mental",roles:["control","shield","debuff"],euphoria:!1,version:"1.1"},牙仙:{dmg:"mental",roles:["heal","sustain","debuff","impromptu"],euphoria:!0,version:"1.2"},洁西卡:{dmg:"reality",roles:["dps","poison"],euphoria:!0,version:"1.2"},金蜜儿:{dmg:"reality",roles:["dps"],euphoria:!1,version:"1.2"},恐怖通:{dmg:"mental",roles:["sub-dps","debuff"],euphoria:!1,version:"1.2"},伽菈波那:{dmg:"mental",roles:["dps","extra-action"],euphoria:!0,version:"1.3"},坎吉拉:{dmg:"mental",roles:["sub-dps","poison","debuff"],euphoria:!1,version:"1.3"},鬃毛沙砾:{dmg:"reality",roles:["support","debuff","ultimate"],euphoria:!0,version:"1.3"},37:{dmg:"mental",roles:["sub-dps","extra-action","pursuit"],euphoria:!0,version:"1.4"},6:{dmg:"mental",roles:["support","debuff","sustain"],euphoria:!0,version:"1.4"},可燃点:{dmg:"reality",roles:["dps","burn","lingering-glow"],euphoria:!0,version:"1.5"},和平乌鲁:{dmg:"mental",roles:["support","burn"],euphoria:!1,version:"1.5"},爱兹拉:{dmg:"mental",roles:["shield","sustain","bloodtithe","dynamo"],euphoria:!0,version:"1.5"},沙丝绒:{dmg:"reality",roles:["support","sub-dps","counter"],euphoria:!1,version:"1.5"},曲娘:{dmg:"reality",roles:["dps","extra-action"],euphoria:!0,version:"1.6"},小叶尼塞:{dmg:"mental",roles:["heal","shield","sustain"],euphoria:!1,version:"1.6"},葛天:{dmg:"reality",roles:["support","debuff","ultimate"],euphoria:!0,version:"1.6"},伊索尔德:{dmg:"reality",roles:["support","sub-dps","burn","lingering-glow"],euphoria:!0,version:"1.7"},马库斯:{dmg:"mental",roles:["dps","rank-up"],euphoria:!0,version:"1.7"},维拉:{dmg:"mental",roles:["heal","support","sustain","rank-up"],euphoria:!0,version:"1.8"},阿夫西维:{dmg:"mental",roles:["support","heal"],euphoria:!1,version:"1.8"},北方哨歌:{dmg:"mental",roles:["dps","extra-action"],euphoria:!0,version:"1.8"},塞梅尔维斯:{dmg:"reality",roles:["support","sub-dps","bloodtithe"],euphoria:!0,version:"1.9"},露西:{dmg:"reality",roles:["dps","extra-action","dynamo"],euphoria:!0,version:"1.9"},罗蕾莱:{dmg:"mental",roles:["support","sub-dps"],euphoria:!1,version:"1.9"},卡卡尼亚:{dmg:"mental",roles:["sustain","support","sub-dps"],euphoria:!1,version:"1.9"},J:{dmg:"reality",roles:["shield","counter","burn","sustain"],euphoria:!0,version:"2.0"},先驱者:{dmg:"mental",roles:["shield","support"],euphoria:!1,version:"2.0"},环状水星:{dmg:"mental",roles:["support","rank-up"],euphoria:!0,version:"2.0"},蓝手帕:{dmg:"mental",roles:["support","debuff","poison"],euphoria:!0,version:"2.1"},数羊羔:{dmg:"mental",roles:["shield","heal","sustain"],euphoria:!1,version:"2.1"},阿尔古斯:{dmg:"reality",roles:["sub-dps","debuff","rank-up"],euphoria:!0,version:"2.1"},天使娜娜:{dmg:"mental",roles:["dps","extra-action","ultimate","control"],euphoria:!0,version:"2.2"},邓肯先生:{dmg:"reality",roles:["sub-dps","counter"],euphoria:!1,version:"2.2"},白朗姆:{dmg:"reality",roles:["control","support"],euphoria:!1,version:"2.2"},洛佩拉:{dmg:"reality",roles:["support","burn","extra-action","heal"],euphoria:!0,version:"2.2"},笃笃骨:{dmg:"mental",roles:["dps","poison"],euphoria:!0,version:"2.3"},纸信圈儿:{dmg:"reality",roles:["support","sub-dps","extra-action"],euphoria:!1,version:"2.3"},宽檐帽:{dmg:"mental",roles:["support","extra-action"],euphoria:!1,version:"2.3"},芭卡洛儿:{dmg:"mental",roles:["dps","impromptu","support"],euphoria:!1,version:"2.4"},图图石子:{dmg:"mental",roles:["heal","sustain","extra-action","support"],euphoria:!1,version:"2.4"},梁月:{dmg:"reality",roles:["dps","extra-action"],euphoria:!0,version:"2.5"},空脑袋:{dmg:"mental",roles:["heal","sustain","support"],euphoria:!1,version:"2.5"},菲林士多:{dmg:"mental",roles:["dps","ultimate","extra-action"],euphoria:!0,version:"2.5"},虚构集:{dmg:"reality",roles:["dps","ultimate"],euphoria:!0,version:"2.6"},阿莱夫:{dmg:"mental",roles:["support","impromptu","sub-dps"],euphoria:!1,version:"2.6"},冷周六:{dmg:"mental",roles:["dps","ultimate","control"],euphoria:!0,version:"2.7"},命名日:{dmg:"mental",roles:["support","sub-dps","ultimate"],euphoria:!1,version:"2.7"},库珀花环:{dmg:"mental",roles:["shield","sustain","support","impromptu"],euphoria:!1,version:"2.7"},诺谛卡:{dmg:"reality",roles:["dps","bloodtithe"],euphoria:!0,version:"2.8"},乌尔里希:{dmg:"reality",roles:["support","sub-dps","dynamo","extra-action"],euphoria:!0,version:"2.8"},嚼嚼松果:{dmg:"reality",roles:["dps","ultimate"],euphoria:!1,version:"2.8"},莫莉德尔:{dmg:"reality",roles:["support","ultimate","counter"],euphoria:!0,version:"2.8"},玛丽安娜:{dmg:"reality",roles:["sub-dps","support","bloodtithe"],euphoria:!1,version:"3.0"},卡戎:{dmg:"mental",roles:["support","dynamo","extra-action"],euphoria:!1,version:"3.0"},"艾吉奥·奥迪托雷":{dmg:"reality",roles:["dps","extra-action","poison","counter"],euphoria:!1,version:"S01"},卡珊德拉:{dmg:"reality",roles:["sub-dps","support","extra-action","ultimate"],euphoria:!1,version:"S01"},阿利克西欧斯:{dmg:"reality",roles:["dps","ultimate"],euphoria:!1,version:"S01"},野树莓:{dmg:"reality",roles:["heal","sustain","support","bloodtithe"],euphoria:!1,version:"3.1"},告死鸟:{dmg:"mental",roles:["dps","dynamo","extra-action"],euphoria:!1,version:"3.1"},贝丽尔:{dmg:"mental",roles:["dps","lingering-glow","extra-action","rank-up"],euphoria:!1,version:"3.2"},灰调蓝:{dmg:"mental",roles:["dps","dynamo","extra-action"],euphoria:!1,version:"3.2"},玛尔纱:{dmg:"reality",roles:["shield","sustain","support","lingering-glow"],euphoria:!1,version:"3.3"},伊戈尔:{dmg:"reality",roles:["dps","ultimate","extra-action"],euphoria:!1,version:"3.3"},鹭鸶剪:{dmg:"reality",roles:["dps","impromptu"],euphoria:!1,version:"3.4"},芦草结:{dmg:"mental",roles:["support"],euphoria:!1,version:"3.4"},程和光:{dmg:"reality",roles:["sub-dps","support","extra-action"],euphoria:!1,version:"3.4"},洛伦兹蝴蝶:{dmg:"mental",roles:["support","sub-dps","lingering-glow"],euphoria:!1,version:"3.5"},"《湖边的女人》":{dmg:"mental",roles:["sub-dps","support"],euphoria:!1,version:"3.5"},拉莫纳:{dmg:"mental",roles:["dps","poison"],euphoria:!1,version:"3.5"},哑谜:{dmg:"reality",roles:["shield","sustain","support","dynamo"],euphoria:!1,version:"3.6"},小瑞安侬:{dmg:"mental",roles:["support","sustain"],euphoria:!1,version:"3.7"},珐琅眼:{dmg:"reality",roles:["dps","conduit","support"],euphoria:!1,version:"3.7"},银装小春雀儿:{dmg:"reality",roles:["sub-dps","support","ultimate","extra-action"],euphoria:!1,version:"3.7"},无名者:{dmg:"mental",roles:["dps","ultimate"],euphoria:!1,version:"3.7"},回声谣:{dmg:"reality",roles:["heal","sustain","support","conduit"],euphoria:!1,version:"3.8"},奠基石:{dmg:"reality",roles:["dps","counter","shield"],euphoria:!1,version:"3.8"},双生舞伶:{dmg:"reality",roles:["dps","conduit"],euphoria:!1,version:"S02"},诺拉:{dmg:"reality",roles:["support","sub-dps"],euphoria:!1,version:"S02"},赫多涅:{dmg:"reality",roles:["support","sub-dps","conduit"],euphoria:!1,version:"3.9"},纳西索斯:{dmg:"mental",roles:["heal","sustain","support","ultimate"],euphoria:!1,version:"3.9"},狩勋女巫红弩箭:{dmg:"reality",roles:["dps","pursuit","extra-action"],euphoria:!1,version:"4.0"},格林杜尔:{dmg:"reality",roles:["sub-dps","support","extra-action"],euphoria:!1,version:"4.0"},德雷克:{dmg:"mental",roles:["sub-dps","support","lingering-glow"],euphoria:!1,version:"4.0"},佩施塔:{dmg:"reality",roles:["heal","sustain","support","pursuit"],euphoria:!1,version:"4.1"},伊芙琳:{dmg:"reality",roles:["dps","ultimate"],euphoria:!1,version:"4.1"},爱丝琳:{dmg:"reality",roles:["support","bloodtithe"],euphoria:!1,version:"4.2"},波泽蒂:{dmg:"reality",roles:["dps","bloodtithe"],euphoria:!1,version:"4.2"}};function _n(e,t){return e==="mental"?t==="zh"?"精神创伤":"Mental DMG":t==="zh"?"现实创伤":"Reality DMG"}function kn(e,t){return(e||[]).map(a=>{let n=Fa[a];return n?t==="zh"?n.zh:n.en:a})}function Rn(e,t=E()){let a="https://uttu.merui.net/profiles",n=ae(e);if(n){let c=Ln[n.name]||{dmg:"reality",roles:["dps"],euphoria:!1,version:""},l=t==="zh"?n.name:n.en||n.name,u=t==="zh"?`https://res1999.huijiwiki.com/wiki/${encodeURIComponent(n.name)}`:`https://reverse1999.fandom.com/wiki/${encodeURIComponent(String(n.en||n.name).replace(/ /g,"_"))}`;return{...n,cn:n.name,en:n.en,displayName:l,dmg:c.dmg,dmgLabel:_n(c.dmg,t),roles:[...c.roles],roleLabels:kn(c.roles,t),euphoria:!!c.euphoria,version:c.version,wikiUrl:u,uttuUrl:a}}let o=pt(e);if(o){let c=["impromptu","dps"],l=t==="zh"?o.cn:o.en,u=t==="zh"?"https://res1999.huijiwiki.com/wiki/%E5%8D%B3%E5%85%B4%E5%92%92%E8%AF%AD":"https://reverse1999.fandom.com/wiki/Impromptu_Incantation";return{id:null,name:o.cn,cn:o.cn,en:o.en,aff:o.aff||"unknown",star:6,portrait:"",displayName:l,dmg:"mental",dmgLabel:_n("mental",t),roles:c,roleLabels:kn(c,t),euphoria:!1,version:"2.4",wikiUrl:u,uttuUrl:a}}return null}var Cn=["impromptu","bloodtithe","dynamo","lingering-glow","conduit","pursuit","poison","burn","rank-up","extra-action","ultimate","counter","shield"],ur=new Map([["impromptu",1.35],["bloodtithe",1.35],["dynamo",1.35],["lingering-glow",1.35],["conduit",1.35],["pursuit",1.35],["poison",1.3],["burn",1.25],["rank-up",1.25],["extra-action",1],["ultimate",1],["counter",1.05],["shield",.85]]);function Pn(e,t="",a=E()){let n=Ve(e,t),o=new Map,c=new Map,l=(y,h)=>{let v=ur.get(y);v&&o.set(y,(o.get(y)||0)+h*v)},u=(y,h,v)=>{if(!y)return;let S=Ln[y.name];if(S?.roles)for(let C of S.roles)l(C,h);v&&y.aff&&y.aff!=="unknown"&&c.set(y.aff,(c.get(y.aff)||0)+1)},m=new Set;for(let y of n)if(y.type==="char"&&y.char)m.add(y.char.id),u(y.char,1.5,!0);else if(y.type==="archetype"&&y.special)l("impromptu",3.5),y.special.aff&&y.special.aff!=="unknown"&&c.set(y.special.aff,(c.get(y.special.aff)||0)+1);else if(y.type==="flex"&&Array.isArray(y.chars)&&y.chars.length){let h=.9/y.chars.length;for(let S of y.chars)u(S,h,!1);let v=new Set(y.chars.map(S=>S.aff).filter(S=>S&&S!=="unknown"));if(v.size===1){let S=[...v][0];c.set(S,(c.get(S)||0)+1)}}let p=String(t??"").trim();if(p){let y=p.split(/[/／+、,，]/).map(h=>h.trim()).filter(Boolean);for(let h of y){let v=pt(h);if(v){l("impromptu",3.5),c.size===0&&v.aff&&v.aff!=="unknown"&&c.set(v.aff,(c.get(v.aff)||0)+1);continue}let S=ae(h);S&&u(S,1.8,!m.has(S.id)&&c.size===0)}}let f=[...o.entries()].filter(([,y])=>y>=1.2).sort((y,h)=>Math.abs(h[1]-y[1])>.05?h[1]-y[1]:Cn.indexOf(y[0])-Cn.indexOf(h[0])),d=[];for(let[y,h]of f){if(d.length>=2||d.length===1&&h<f[0][1]*.45)break;y==="shield"&&d.length>=1&&!d.includes("counter")||d.push(y)}let b=d.map(y=>{let h=Fa[y];return{key:y,label:h?a==="zh"?h.zh:h.en:y}}),g=[...c.entries()].sort((y,h)=>h[1]-y[1]).map(([y,h])=>{let v=he[y]||he.unknown;return{aff:y,label:a==="zh"?v.label:v.enLabel,count:h}});return{archetypes:b,afflatusCounts:g}}var Qt={en:new Map,zh:new Map},Bn=new Map,ea={en:[],zh:[]},ks=new Map,Cs=[];function Na(e){return String(e||E()).trim().toLowerCase().startsWith("en")?"en":"zh"}function Fn(e,t,a,n){let o=Na(e);if(t&&typeof t=="object"){let c=Qt[o];c.clear();for(let[l,u]of Object.entries(t))c.set(l,u),ks.set(l,u);if(c.has("生命的饥馑")&&!c.has("生命的饥谨")){let l=c.get("生命的饥馑");c.set("生命的饥谨",l),ks.set("生命的饥谨",l)}}if(a&&typeof a=="object")for(let[c,l]of Object.entries(a))Bn.set(String(c).toLowerCase(),l);Array.isArray(n)&&(ea[o]=n,Cs.length=0,Cs.push(...n))}function mr(e){if(Qt[e].size)return Qt[e];let t=e==="en"?"zh":"en";return Qt[t].size?Qt[t]:ks}function fr(e){if(ea[e].length)return ea[e];let t=e==="en"?"zh":"en";return ea[t].length?ea[t]:Cs}function Nn(e,t){let a=String(e??"").trim();if(!a)return null;let n=mr(t),o=n.get(a);if(!o){let c=Bn.get(a.toLowerCase());c&&(o=n.get(c))}return o||null}function zn(e,t=E()){let a=Na(t),n=Nn(e,a);return n?{turns:n.turns,nameEn:n.nameEn,modeTag:n.modeTag||"",battlefield:n.battlefield||"",favoredText:n.favoredText||"",envRules:n.envRules||[],passives:n.passives||[],counterTips:n.counterTips||[],thresholds:n.thresholds||[]}:null}function Es(e,t,a=E()){let n=Na(a),c=Nn(e,n)?.thresholds||null;if(!Array.isArray(c)||c.length===0)return{currentStage:0,roman:"",scoreLabel:"",desc:"",nextStage:null,thresholds:[]};let l=Number(typeof t=="string"?t.replace(/,/g,"").trim():t),u=Number.isFinite(l)?l:0,m=0,p=c.map((b,g)=>{let y=Number(b.minScore)||0,h=u>=y;return h&&(m=g+1),{stage:g+1,roman:b.roman||"",minScore:y,score:b.score,scoreLabel:b.score,desc:b.desc,reached:h}}),f=m>0?p[m-1]:null,d=m<p.length?p[m]:null;return{currentStage:m,roman:f?f.roman:"",scoreLabel:f?f.scoreLabel:"",desc:f?f.desc:"",nextStage:d?{roman:d.roman,minScore:d.minScore,scoreLabel:d.scoreLabel,desc:d.desc}:null,thresholds:p}}function _s(e){return e?{stageNo:e.stageNo,code:e.code,name:e.name||e.nameCn||e.nameEn||"",modeTag:e.modeTag||"",enemies:e.enemies||"",envRules:e.envRules||[],passives:e.passives||[],counterTips:e.counterTips||[]}:null}function jn(e,t=E()){if(e==null)return null;let a=Na(t),n=fr(a);if(typeof e=="number"){let p=n.find(f=>f.stageNo===e)||null;return _s(p)}let c=(typeof e=="string"?e:String(e.name||"")).toLowerCase(),l=n.find(p=>(p.match||[]).some(f=>c.includes(String(f).toLowerCase())));if(l)return _s(l);let u=Number(typeof e=="object"?e.stage_no||e.stageNo:e),m=n.find(p=>p.stageNo===u)||null;return _s(m)}var As=[{key:"全部",zh:"全部",en:"All",shortEn:"All"},{key:"攻击",zh:"攻击",en:"ATK",shortEn:"ATK",wikiTagId:"1"},{key:"暴击",zh:"暴击",en:"Critical",shortEn:"Crit",wikiTagId:"2"},{key:"辅助",zh:"辅助",en:"Support",shortEn:"Support",wikiTagId:"5"},{key:"生存",zh:"生存",en:"Survival",shortEn:"Survival",wikiTagId:"4"},{key:"治疗",zh:"治疗",en:"Heal",shortEn:"Healing",wikiTagId:"3"}],ta=new Map;for(let e of As)ta.set(e.key,e),ta.set(e.en.toLowerCase(),e),ta.set(e.shortEn.toLowerCase(),e);var On={攻击力:"ATK",生命值:"HP",暴击率:"Critical Rate",暴击创伤:"Critical DMG",创伤加成:"DMG Bonus",受创减免:"DMG Taken Reduction",受创回复:"DMG Heal",术法威力:"Incantation Might",仪式威力:"Ultimate Might",治疗率:"Healing Done",现实防御:"Reality DEF",精神防御:"Mental DEF"},ut=[{id:"1583",name:"柔软的誓言",en:"A Sapling's Resolve",star:6,version:"4.2",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1582",name:"食梦者之梦",en:"The Dream-Eater's Dream",star:6,version:"4.2",stat:"暴击创伤",statEn:"Critical DMG",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1581",name:"可食用谜题",en:"An Edible Puzzle",star:6,version:"4.1",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1580",name:"纯洁的棺床",en:"The Coffin of Purity",star:6,version:"4.1",stat:"受创回复",statEn:"DMG Heal",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3200,rDef:160,mDef:160}},{id:"1579",name:"灵知当齐一",en:"Flows in All Things Alike",star:6,version:"4.0",stat:"攻击力",statEn:"ATK",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1578",name:"宿命之向背",en:"To Choose Against Fate",star:6,version:"4.0",stat:"暴击创伤",statEn:"Critical DMG",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1577",name:"立于风暴脊",en:"Atop the Tempest",star:6,version:"4.0",stat:"攻击力",statEn:"ATK",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1576",name:"拢于心潮间",en:"Tides Held Within",star:6,version:"3.9",stat:"攻击力",statEn:"ATK",tags:["治疗","辅助"],tagsEn:["Heal","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1575",name:"宣告以弦鸣",en:"Arrow of Verdict",star:6,version:"3.9",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:3200,rDef:150,mDef:150}},{id:"1574",name:"光影的栖所",en:"Where Light and Shadows Rest",star:6,version:"3.8",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2800,rDef:160,mDef:160}},{id:"1573",name:"光之外的梦",en:"A Dream Beyond Light",star:6,version:"3.8",stat:"攻击力",statEn:"ATK",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1572",name:"科学编舞法",en:"The Dance of Science",star:6,version:"s02",stat:"暴击创伤",statEn:"Critical DMG",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:3e3,rDef:160,mDef:140}},{id:"1571",name:"艺术原子能",en:"The Art of Atoms",star:6,version:"s02",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:3e3,rDef:140,mDef:160}},{id:"1570",name:"圣歌应缄默",en:"The Silent Anthem",star:6,version:"3.7",stat:"暴击创伤",statEn:"Critical DMG",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:3e3,rDef:160,mDef:140}},{id:"1569",name:"蜕至我为我",en:"Until I Am Me",star:6,version:"3.7",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:3e3,rDef:140,mDef:160}},{id:"1568",name:"昨日雨声轻",en:"The Soft Rain of Yesterday",star:6,version:"3.7",stat:"受创减免",statEn:"DMG Taken Reduction",tags:["辅助"],tagsEn:["Support"],stats60:{atk:390,hp:3e3,rDef:160,mDef:160}},{id:"1567",name:"解答的边界",en:"The Riddle's Limit",star:6,version:"3.6",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:3200,rDef:140,mDef:140}},{id:"1566",name:"世界多喧闹",en:"Drown Out the Hustle",star:6,version:"3.5",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:2800,rDef:140,mDef:160}},{id:"1565",name:"振翅一瞬间",en:"The Fluttering Moment",star:6,version:"3.5",stat:"暴击率",statEn:"Critical Rate",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:2800,rDef:160,mDef:140}},{id:"1564",name:"功名尘与土",en:"All Honor is but Dust",star:6,version:"3.4",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:2600,rDef:150,mDef:150}},{id:"1563",name:"天地一悠游",en:"Wayfarer of the Dao",star:6,version:"3.4",stat:"暴击创伤",statEn:"Critical DMG",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:390,hp:2800,rDef:150,mDef:150}},{id:"1562",name:"行至阿刻戎",en:"Across the Acheron",star:6,version:"3.3",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2800,rDef:150,mDef:150}},{id:"1561",name:"我心如赤焰",en:"Singleness of Heart",star:6,version:"3.3",stat:"暴击率",statEn:"Critical Rate",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1560",name:"无意识梦魇",en:"Shadows in the Subconscious",star:6,version:"3.2",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:370,hp:2600,rDef:160,mDef:160}},{id:"1559",name:"跃过命运线",en:"Her Willful Leap",star:6,version:"3.2",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1558",name:"千万次应验",en:"The Thousandfold Fate",star:6,version:"3.2",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:390,hp:2600,rDef:150,mDef:150}},{id:"1557",name:"生者的苦旅",en:"Bitter March of the Living",star:6,version:"3.1",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1556",name:"流浪即兴曲",en:"The Wandering Improviser",star:6,version:"3.1",stat:"生命值",statEn:"HP",tags:["治疗","生存","辅助"],tagsEn:["Heal","Survival","Support"],stats60:{atk:320,hp:3800,rDef:160,mDef:160}},{id:"1555",name:"汇入涓流中",en:"Into the Gentle Current",star:6,version:"s01",stat:"生命值",statEn:"HP",tags:["暴击","生存"],tagsEn:["Critical","Survival"],stats60:{atk:360,hp:3800,rDef:140,mDef:140}},{id:"1554",name:"向种子呢喃",en:"Buds Yet to Bloom",star:6,version:"3.0",stat:"暴击率",statEn:"Critical Rate",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1553",name:"归乡哀悼词",en:"Homecoming Lament",star:6,version:"3.0",stat:"生命值",statEn:"HP",tags:["暴击","生存"],tagsEn:["Critical","Survival"],stats60:{atk:360,hp:3800,rDef:140,mDef:140}},{id:"1552",name:"史诗的终点",en:"An Epic's End",star:6,version:"s01",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1551",name:"钟响于暮色",en:"As the Bell Tolls",star:6,version:"s01",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1550",name:"思维一激灵",en:"A Tingle of a Thought",star:6,version:"2.8",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1549",name:"家庭指导员",en:"Family Mentor",star:6,version:"2.8",stat:"生命值",statEn:"HP",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1548",name:"心音墓志铭",en:"Embrace the Past",star:6,version:"2.8",stat:"生命值",statEn:"HP",tags:["暴击","生存"],tagsEn:["Critical","Survival"],stats60:{atk:390,hp:4300,rDef:90,mDef:90}},{id:"1547",name:"春日轻步至",en:"Aurora After Winter",star:6,version:"2.7",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1546",name:"双焦点问答",en:"Never-Ending Q&A",star:6,version:"2.7",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2800,rDef:150,mDef:150}},{id:"1545",name:"脑室即囚室",en:"Mental Cage",star:6,version:"2.6",stat:"术法威力",statEn:"Incantation Might",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:2800,rDef:160,mDef:150}},{id:"1544",name:"最后的投掷",en:"The Final Roll",star:6,version:"2.6",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2800,rDef:150,mDef:160}},{id:"1543",name:"造梦的预演",en:"Rehearsal of Dreams",star:6,version:"2.5",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:2800,rDef:160,mDef:160}},{id:"1542",name:"收到请回答",en:"Ready on Call",star:6,version:"2.5",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:390,hp:2600,rDef:150,mDef:150}},{id:"1541",name:"惶然的贝壳",en:"Cracks in the Shell",star:6,version:"2.4",stat:"攻击力",statEn:"ATK",tags:["治疗","辅助"],tagsEn:["Heal","Support"],stats60:{atk:360,hp:2800,rDef:160,mDef:160}},{id:"1540",name:"离别变奏曲",en:"Addio Coda",star:6,version:"2.4",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2800,rDef:140,mDef:160}},{id:"1539",name:"秒针栖息地",en:"On the Hand of Time",star:6,version:"2.3",stat:"暴击创伤",statEn:"Critical DMG",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1538",name:"无韵律跳步",en:"Offbeat Strides",star:6,version:"2.3",stat:"攻击力",statEn:"ATK",tags:["攻击","生存"],tagsEn:["ATK","Survival"],stats60:{atk:360,hp:2800,rDef:160,mDef:160}},{id:"1537",name:"第三次信任",en:"The Third Commitment",star:6,version:"2.2",stat:"生命值",statEn:"HP",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:340,hp:2800,rDef:160,mDef:160}},{id:"1536",name:"非物质真情",en:"Transcendent Love",star:6,version:"2.2",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:390,hp:2600,rDef:150,mDef:150}},{id:"1535",name:"微渺的愿景",en:"Tiny Wish",star:6,version:"2.3",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:340,hp:3e3,rDef:160,mDef:160}},{id:"1534",name:"寻入夜深处",en:"Stray Off the Path",star:6,version:"2.1",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:150,mDef:150}},{id:"1533",name:"女佣看见了",en:"And the Maid Says",star:6,version:"2.1",stat:"暴击率",statEn:"Critical Rate",tags:["辅助","暴击"],tagsEn:["Support","Critical"],stats60:{atk:360,hp:2600,rDef:160,mDef:160}},{id:"1532",name:"漫行如泉流",en:"Starlight Wellspring",star:6,version:"2.0",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2200,rDef:150,mDef:170}},{id:"1531",name:"不可诉之轻",en:"The Unbearable Lightness",star:6,version:"2.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:370,hp:2200,rDef:170,mDef:160}},{id:"1530",name:"来自最深处",en:"From the Depths",star:6,version:"2.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击","生存"],tagsEn:["ATK","Survival"],stats60:{atk:380,hp:1600,rDef:180,mDef:190}},{id:"1529",name:"渐近的雨声",en:"Approaching Rain",star:6,version:"1.9",stat:"术法威力",statEn:"Incantation Might",tags:["生存"],tagsEn:["Survival"],stats60:{atk:340,hp:2800,rDef:190,mDef:150}},{id:"1528",name:"勇敢者赠言",en:"The Fighter's Best Wishes",star:6,version:"1.9",stat:"生命值",statEn:"HP",tags:["生存"],tagsEn:["Survival"],stats60:{atk:300,hp:2800,rDef:170,mDef:190}},{id:"1527",name:"行进的步音",en:"Steps Forward",star:6,version:"1.9",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:390,hp:2e3,rDef:160,mDef:160}},{id:"1526",name:"故尝试证明",en:"For Rehabilitation",star:6,version:"1.8",stat:"暴击率",statEn:"Critical Rate",tags:["暴击","攻击"],tagsEn:["Critical","ATK"],stats60:{atk:360,hp:2100,rDef:180,mDef:180}},{id:"1525",name:"黎明将到来",en:"Dawn Is Coming",star:6,version:"1.8",stat:"治疗率",statEn:"Healing Done",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:360,hp:2700,rDef:150,mDef:180}},{id:"1524",name:"另一个故事",en:"Another Story",star:6,version:"1.7",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2200,rDef:140,mDef:180}},{id:"1523",name:"敲响这窄门",en:"Knock on the Door",star:6,version:"1.7",stat:"暴击率",statEn:"Critical Rate",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:380,hp:2400,rDef:150,mDef:160}},{id:"1522",name:"此刻无新事",en:"Same Old Story",star:6,version:"1.6",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:370,hp:1900,rDef:160,mDef:170}},{id:"1521",name:"在四方城外",en:"Outside the City",star:6,version:"1.6",stat:"暴击率",statEn:"Critical Rate",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:370,hp:2400,rDef:170,mDef:160}},{id:"1515",name:"漫长悄悄话",en:"Long Night Talk",star:6,version:"1.5",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2e3,rDef:170,mDef:160}},{id:"1514",name:"请保持平衡",en:"Balance, Please",star:6,version:"1.4",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2200,rDef:170,mDef:170}},{id:"1513",name:"沉默与向往",en:"Silent and Adoring",star:6,version:"1.4",stat:"攻击力",statEn:"ATK",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:350,hp:2e3,rDef:170,mDef:170}},{id:"1512",name:"可度量之心",en:"The Carat of a Heart",star:6,version:"1.3",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:340,hp:2600,rDef:160,mDef:160}},{id:"1511",name:"在仙境之外",en:"Beyond Wonderland",star:6,version:"1.2",stat:"生命值",statEn:"HP",tags:["攻击","暴击","治疗"],tagsEn:["ATK","Critical","Heal"],stats60:{atk:350,hp:2600,rDef:150,mDef:160}},{id:"1510",name:"必要的记录",en:"His Bounden Duty",star:6,version:"1.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击","治疗"],tagsEn:["ATK","Heal"],stats60:{atk:410,hp:2e3,rDef:160,mDef:160}},{id:"1509",name:"大娱乐至上",en:"Luxurious Leisure",star:6,version:"1.1",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2200,rDef:170,mDef:170}},{id:"1508",name:"好奇心宝贝",en:"That Inquisitive Dear",star:6,version:"1.0",stat:"治疗率",statEn:"Healing Done",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:360,hp:2600,rDef:180,mDef:160}},{id:"1507",name:"掌声如雷鸣",en:"Thunderous Applause",star:6,version:"1.0",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:330,hp:2200,rDef:180,mDef:170}},{id:"1504",name:"夜色亵渎者",en:"Blasphemer of Night",star:6,version:"1.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:2200,rDef:180,mDef:180}},{id:"1503",name:"第二次生命",en:"Her Second Life",star:6,version:"1.0",stat:"攻击力",statEn:"ATK",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:350,hp:2800,rDef:120,mDef:220}},{id:"1502",name:"跳房子游戏",en:"Hopscotch",star:6,version:"1.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:370,hp:2200,rDef:150,mDef:200}},{id:"1501",name:"美丽新世界",en:"Brave New World",star:6,version:"1.0",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:370,hp:2200,rDef:200,mDef:150}},{id:"4104",name:"笑语欢声",en:"Laughter and Laughter",star:5,version:"1.0",stat:"受创减免",statEn:"DMG Taken Reduction",tags:["治疗","生存"],tagsEn:["Heal","Survival"],stats60:{atk:280,hp:2200,rDef:150,mDef:150}},{id:"4103",name:"自由的心",en:"A Free Heart",star:5,version:"1.0",stat:"生命值",statEn:"HP",tags:["生存"],tagsEn:["Survival"],stats60:{atk:260,hp:2200,rDef:160,mDef:160}},{id:"1454",name:"拾级所至",en:"Where the Stairs Lead",star:5,version:"4.2",stat:"攻击力",statEn:"ATK",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:340,hp:2200,rDef:120,mDef:120}},{id:"1453",name:"夜以继夜",en:"Night After Night",star:5,version:"4.2",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:260,hp:2800,rDef:140,mDef:140}},{id:"1452",name:"完满之路",en:"The Path to Perfection",star:5,version:"4.1",stat:"创伤加成",statEn:"DMG Bonus",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1451",name:"当下之喜",en:"Living in the Moment",star:5,version:"4.0",stat:"暴击率",statEn:"Critical Rate",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1450",name:"以饰真相",en:"Dressing Up the Truth",star:5,version:"3.9",stat:"攻击力",statEn:"ATK",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:1800,rDef:120,mDef:120}},{id:"1449",name:"暂别旧夜",en:"Farewell to the Old Night",star:5,version:"3.8",stat:"生命值",statEn:"HP",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2200,rDef:120,mDef:120}},{id:"1448",name:"成长阵痛",en:"Growing Pains",star:5,version:"3.7",stat:"攻击力",statEn:"ATK",tags:["辅助"],tagsEn:["Support"],stats60:{atk:360,hp:1800,rDef:120,mDef:120}},{id:"1447",name:"天助自助",en:"Luck Be a Lady",star:5,version:"3.5",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:1800,rDef:120,mDef:120}},{id:"1446",name:"无事听风",en:"The Wind's Listener",star:5,version:"3.4",stat:"创伤加成",statEn:"DMG Bonus",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1445",name:"世多别离",en:"Parting's Quiet Lament",star:5,version:"3.3",stat:"暴击创伤",statEn:"Critical DMG",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1444",name:"“倒影”所指",en:"In Their Figures",star:5,version:"3.2",stat:"创伤加成",statEn:"DMG Bonus",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1443",name:"碑文已逝",en:"Faded Epitaphs",star:5,version:"3.1",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1442",name:"偷天换日",en:"Substitutes and Simulacra",star:5,version:"3.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:260,hp:2600,rDef:140,mDef:140}},{id:"1441",name:"路边尘埃",en:"Dust on the Roadside",star:5,version:"2.8",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1440",name:"新旧歌谣",en:"Melodies Old and New",star:5,version:"2.7",stat:"生命值",statEn:"HP",tags:["治疗","辅助"],tagsEn:["Heal","Support"],stats60:{atk:260,hp:2600,rDef:150,mDef:150}},{id:"1439",name:"镜头注脚",en:"Off the Scene",star:5,version:"2.6",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:260,hp:2600,rDef:200,mDef:100}},{id:"1438",name:"惊魂拍档",en:"Your Friendly Exorcist",star:5,version:"2.5",stat:"攻击力",statEn:"ATK",tags:["辅助"],tagsEn:["Support"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1437",name:"纵情一曲",en:"Belt It Out",star:5,version:"2.4",stat:"攻击力",statEn:"ATK",tags:["辅助"],tagsEn:["Support"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1436",name:"迷途以外",en:"One with the Flow",star:5,version:"2.3",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:280,hp:2400,rDef:150,mDef:150}},{id:"1435",name:"留置心底",en:"The Severed and the Rest",star:5,version:"2.2",stat:"精神防御",statEn:"Mental DEF",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1434",name:"落于现象",en:"Falling for a Sweet Phenomenon",star:5,version:"2.2",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:360,hp:1900,rDef:120,mDef:120}},{id:"1433",name:"无人问津",en:"The Loner",star:5,version:"2.1",stat:"生命值",statEn:"HP",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:280,hp:2600,rDef:140,mDef:140}},{id:"1432",name:"绘声绘色",en:"Spinning Yarns",star:5,version:"2.1",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1431",name:"自食苦果",en:"You Deserve It",star:5,version:"2.0",stat:"治疗率",statEn:"Healing Done",tags:["攻击","治疗"],tagsEn:["ATK","Heal"],stats60:{atk:330,hp:1900,rDef:150,mDef:130}},{id:"1430",name:"黯然失色",en:"Her Mournful Face",star:5,version:"2.0",stat:"攻击力",statEn:"ATK",tags:["攻击","治疗"],tagsEn:["ATK","Heal"],stats60:{atk:360,hp:1900,rDef:130,mDef:120}},{id:"1429",name:"踽踽独行",en:"Going Along Alone",star:5,version:"1.9",stat:"攻击力",statEn:"ATK",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:320,hp:2100,rDef:140,mDef:130}},{id:"1428",name:"形影相随",en:"In the Shadow",star:5,version:"1.9",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:1100,rDef:150,mDef:140}},{id:"1427",name:"无声注视",en:"Silent Gaze",star:5,version:"1.8",stat:"攻击力",statEn:"ATK",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:310,hp:1800,rDef:150,mDef:140}},{id:"1426",name:"夜夜亦然",en:"Night After Night",star:5,version:"1.8",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:340,hp:1500,rDef:140,mDef:140}},{id:"1425",name:"齿轮之外",en:"Beyond the Gears",star:5,version:"1.7",stat:"仪式威力",statEn:"Ultimate Might",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:310,hp:2e3,rDef:140,mDef:150}},{id:"1424",name:"昨日往事",en:"His Tail",star:5,version:"1.7",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:320,hp:1900,rDef:140,mDef:140}},{id:"1423",name:"崭新一页",en:"A New Leaf",star:5,version:"1.6",stat:"受创减免",statEn:"DMG Taken Reduction",tags:["生存"],tagsEn:["Survival"],stats60:{atk:280,hp:2200,rDef:150,mDef:150}},{id:"1422",name:"茶歇时间",en:"Tea Break",star:5,version:"1.6",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:320,hp:1900,rDef:140,mDef:140}},{id:"1421",name:"勇往直前",en:"Let's Set Sail",star:5,version:"1.5",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:300,hp:2e3,rDef:150,mDef:140}},{id:"1420",name:"步此苦旅",en:"Take the Hard Journey",star:5,version:"1.5",stat:"治疗率",statEn:"Healing Done",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:280,hp:2e3,rDef:150,mDef:160}},{id:"1414",name:"荒唐余生",en:"Remaining Absurdity",star:5,version:"1.4",stat:"现实防御",statEn:"Reality DEF",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:280,hp:2e3,rDef:190,mDef:120}},{id:"1413",name:"食足餮满",en:"A Satisfied Eater",star:5,version:"1.4",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:310,hp:2e3,rDef:140,mDef:140}},{id:"1411",name:"远大前程",en:"Her Bright Future",star:5,version:"1.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:300,hp:2e3,rDef:150,mDef:140}},{id:"1407",name:"午后小憩",en:"An Afternoon Nap",star:5,version:"1.0",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:280,hp:2e3,rDef:140,mDef:140}},{id:"1405",name:"示我以真",en:"Decode",star:5,version:"1.0",stat:"治疗率",statEn:"Healing Done",tags:["治疗","生存"],tagsEn:["Heal","Survival"],stats60:{atk:300,hp:1800,rDef:150,mDef:150}},{id:"1404",name:"无束无拘",en:"The Footloose",star:5,version:"1.0",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:310,hp:2e3,rDef:140,mDef:140}},{id:"1402",name:"明日亦然",en:"Tomorrow Also",star:5,version:"1.0",stat:"暴击创伤",statEn:"Critical DMG",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:290,hp:2e3,rDef:140,mDef:160}},{id:"1401",name:"心驰神往",en:"Yearning Desire",star:5,version:"1.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:300,hp:1800,rDef:160,mDef:140}},{id:"1310",name:"静谧",en:"Meek",star:4,version:"1.0",stat:"治疗率",statEn:"Healing Done",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:210,hp:1400,rDef:110,mDef:110}},{id:"1309",name:"绿毒",en:"Venomous",star:4,version:"1.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:220,hp:1200,rDef:120,mDef:110}},{id:"1308",name:"无餍",en:"Covet",star:4,version:"1.0",stat:"暴击率",statEn:"Critical Rate",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:200,hp:1400,rDef:110,mDef:110}},{id:"1307",name:"崇奉",en:"Bow",star:4,version:"1.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:220,hp:1300,rDef:110,mDef:110}},{id:"1306",name:"领航",en:"Navigating",star:4,version:"1.0",stat:"受创减免",statEn:"DMG Taken Reduction",tags:["生存"],tagsEn:["Survival"],stats60:{atk:190,hp:1400,rDef:120,mDef:120}}],za={en:new Map,zh:new Map};function Hn(e,t){let a=String(e||"").trim().toLowerCase().startsWith("en")?"en":"zh";if(!t||typeof t!="object")return;let n=za[a];n.clear();for(let[o,c]of Object.entries(t))n.set(String(o),c)}var aa=new Map,Mt=new Map;for(let e of ut)aa.set(String(e.id),e),Mt.set(e.name.normalize("NFKC").trim().toLowerCase(),e),e.en&&Mt.set(e.en.normalize("NFKC").trim().toLowerCase(),e);var br=new Map([["the unknown artist","1433"],["the carat of a heart","1512"]]);for(let[e,t]of br.entries()){let a=aa.get(t);a&&!Mt.has(e)&&Mt.set(e,a)}function sa(e){return`./assets/psychubes/bg_${[4,5,6].includes(Number(e))?Number(e):6}.webp`}function mt(e){return`./assets/psychubes/${e}.webp`}function Pe(e){if(e&&typeof e=="object"&&e.id)return aa.get(String(e.id))||e;let t=String(e??"").normalize("NFKC").trim();if(!t)return null;if(aa.has(t))return aa.get(t);let a=t.toLowerCase();if(Mt.has(a))return Mt.get(a);for(let n of ut)if(n.name.includes(t)||t.includes(n.name)||n.en&&n.en.toLowerCase()===a)return n;if(a.length>=4){for(let n of ut)if(n.en&&n.en.toLowerCase().includes(a))return n}return null}function Ee(e,t=E()){let a=Pe(e);return a?t==="zh"?a.name:a.en||a.name:String(e??"").trim()}function ft(e,t=E()){let a=typeof e=="object"&&e!==null?e:Pe(e);if(!a){let n=String(e??"").trim();return t==="zh"?n:On[n]||n}return t==="zh"?a.stat:a.statEn||On[a.stat]||a.stat}function Ms(e,t=E()){let a=String(e??"").trim(),n=ta.get(a)||ta.get(a.toLowerCase());return n?t==="zh"?n.zh:n.en:a}function Gn(e,t){let a=String(t??"").normalize("NFKC").trim().toLowerCase();return a?e?!!(String(e.id||"").toLowerCase().includes(a)||String(e.name||"").normalize("NFKC").toLowerCase().includes(a)||String(e.en||"").normalize("NFKC").toLowerCase().includes(a)||String(e.stat||"").normalize("NFKC").toLowerCase().includes(a)||String(e.statEn||"").toLowerCase().includes(a)||String(e.version||"").toLowerCase().includes(a)||Array.isArray(e.tags)&&e.tags.some(n=>String(n).toLowerCase().includes(a))||Array.isArray(e.tagsEn)&&e.tagsEn.some(n=>String(n).toLowerCase().includes(a))):!1:!0}function xs(e,t=E()){let a=Pe(e);if(!a)return null;let n=String(t||E()).trim().toLowerCase().startsWith("en")?"en":"zh",o=za[n]?.get(String(a.id))||za.zh.get(String(a.id))||za.en.get(String(a.id))||null,c=Ee(a,n),l=ft(a,n),u=n==="zh"?`https://res1999.huijiwiki.com/wiki/${encodeURIComponent(a.name)}`:`https://reverse1999.fandom.com/wiki/${encodeURIComponent(String(a.en||a.name).replace(/ /g,"_"))}`,m=o?.passive||"",p=o?.subStat||"";return{...a,displayName:c,displayStat:l,stats60:a.stats60?{...a.stats60,subStat:p,subStatEn:n==="en"?p:"",subStatZh:n==="zh"?p:""}:null,passiveEn:n==="en"?m:"",passiveZh:n==="zh"?m:"",passive:m,wikiUrl:u}}var na={pos:{labelEn:"Pos Status",labelZh:"属性增益",badgeClass:"is-pos"},neg:{labelEn:"Neg Status",labelZh:"负面状态",badgeClass:"is-neg"},control:{labelEn:"Control",labelZh:"控制状态",badgeClass:"is-control"},stats:{labelEn:"Stats Down / Up",labelZh:"数值增减",badgeClass:"is-stats"},special:{labelEn:"Special / Force Field",labelZh:"特殊 / 术阵",badgeClass:"is-special"},boss:{labelEn:"Boss Mechanic",labelZh:"首领专属词条",badgeClass:"is-boss"}};function Kn(e){return String(e??"").normalize("NFKC").trim().replace(/^[\[\]【】「」『』]+|[\[\]【】「」『』]+$/g,"").replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/\s+/g," ").trim().toLowerCase()}var Ds={en:new Map,zh:new Map};function Un(e){return String(e||E()).trim().toLowerCase().startsWith("en")?"en":"zh"}function Vn(e,t){let a=Un(e);if(!Array.isArray(t))return;let n=Ds[a];n.clear();for(let o of t){let c=[o.key,o.en,o.zh,...o.aliases||[]];for(let l of c){let u=Kn(l);u&&!n.has(u)&&n.set(u,o)}}}function Ts(e,t=E()){let a=Kn(e);if(!a)return null;let n=Un(t),o=Ds[n],c=Ds[n==="en"?"zh":"en"],l=o.get(a)||c.get(a);if(!l)return null;let u=na[l.category]||na.special;return{...l,name:n==="zh"?l.zh:l.en,categoryLabel:n==="zh"?u.labelZh:u.labelEn,badgeClass:u.badgeClass,desc:l.desc??(n==="zh"?l.descZh:l.descEn)??""}}var Wn={en:{all:"All",pending:"Pending",approved:"Approved",rejected:"Rejected",removed:"Removed",local:"Local Archive"},zh:{all:"全部",pending:"待审核",approved:"已通过",rejected:"已拒绝",removed:"已移除",local:"本地存档"}},gr=["all","pending","approved","rejected"],tt=20,V=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),hr=new Intl.DateTimeFormat("en-US",{dateStyle:"short",timeStyle:"short",timeZone:"Asia/Shanghai"}),yr=new Intl.DateTimeFormat("zh-CN",{dateStyle:"short",timeStyle:"short",timeZone:"Asia/Shanghai"});function je(e){return e==="en"||e==="zh"?e:typeof e=="string"&&e.trim()?e.trim().toLowerCase().startsWith("zh")?"zh":"en":typeof E=="function"?E():typeof document<"u"&&document.body?.dataset?.lang==="zh"?"zh":"en"}function at(e){let t=je(e);return typeof N=="function"?N(t):t!=="zh"}function vr(e){return at(e)?Wn.en:Wn.zh}function $r(e,t){return typeof W=="function"?W(e,t):typeof ze=="function"?ze(e):String(e??"").trim()}function qn(e,t){let a=je(t);if(typeof se=="function"){let n=se(e,a);if(n)return n}if(at(a)){if(e==="zero")return"All P0";if(e==="max")return"Max Portray"}else{if(e==="zero")return"全 0 塑造";if(e==="max")return"全满塑造"}return String(e??"")}function Sr(e,t){if(!e)return"";let a=e instanceof Date?e:new Date(e);return Number.isFinite(a.getTime())?(t?hr:yr).format(a):String(e)}function wr(e,t){let a=Date.parse(e?.created_at||""),n=Date.parse(t?.created_at||""),o=Number.isFinite(a),c=Number.isFinite(n);return o&&c&&n!==a?n-a:o!==c?c?1:-1:String(t?.id??"").localeCompare(String(e?.id??""))}function ja(e=je()){let t=at(e),a=t?"Email (Optional)":"联系方式（选填）",n=t?"e.g. yourname@example.com":"例如：QQ 123456789 或邮箱",o=t?"Used by moderators to contact you via email if clarification is needed. Never shown publicly.":"若成绩有疑问，方便管理员联系你。联系方式仅审核管理员可见。";return`<div class="field">
  <label for="submissionContact">${V(a)}</label>
  <input id="submissionContact" name="contact" maxlength="120" inputmode="${t?"email":"text"}"
    placeholder="${V(n)}" aria-describedby="submissionContactHint">
  <span class="field-hint" id="submissionContactHint">${V(o)}</span>
</div>`}var Jo=ja();function Ls(e,t=je()){let a=typeof e=="string"?e:(Array.isArray(e)?e[0]:e)?.contact;return a?`<p class="review-contact">${at(t)?"Contact: ":"联系方式："}${V(a)}</p>`:""}function Rs(e,t,a=je()){let n=at(a),o=e.closest(".review-actions"),c=o.parentElement.querySelector(".rejection-form");if(c){c.elements.namedItem("reason").focus();return}let l=n?{ariaLabel:"Reject Submission",reasonLabel:"Rejection Reason",placeholder:"Enter 2–200 characters",hint:'The submitter can view this reason under "My Submissions".',cancel:"Cancel",confirm:"Confirm Reject",submitting:"Submitting…",lengthError:"Rejection reason must be 2–200 characters.",fallbackError:"Submission failed. Please try again."}:{ariaLabel:"拒绝成绩",reasonLabel:"拒绝理由",placeholder:"请填写 2–200 字",hint:"投稿者可以在「我的投稿」查看这条理由。",cancel:"取消",confirm:"确认拒绝",submitting:"正在提交…",lengthError:"拒绝理由需要 2–200 个字符。",fallbackError:"提交失败，请重试。"},u=document.createElement("form");u.className="rejection-form",u.noValidate=!0,u.setAttribute("aria-label",l.ariaLabel),u.innerHTML=`<label class="field">${V(l.reasonLabel)}
    <textarea name="reason" rows="3" maxlength="200" required placeholder="${V(l.placeholder)}"></textarea>
    <span class="field-hint">${V(l.hint)}</span>
  </label><p class="rejection-error" role="alert"></p>
  <div class="form-actions"><button type="button" class="outline-btn">${V(l.cancel)}</button>
    <button type="submit" class="danger-btn">${V(l.confirm)}</button></div>`;let m=u.elements.namedItem("reason"),p=u.querySelector('button[type="button"]'),f=u.querySelector('button[type="submit"]'),d=u.querySelector('[role="alert"]');function b(){u.remove(),e.isConnected&&e.focus()}p.addEventListener("click",b),u.addEventListener("keydown",g=>{g.key==="Escape"&&(g.preventDefault(),g.stopPropagation(),f.disabled||b())}),u.addEventListener("submit",async g=>{if(g.preventDefault(),g.stopPropagation(),f.disabled)return;let y=m.value.trim(),h=Array.from(y).length;if(h<2||h>200){d.textContent=l.lengthError,m.focus();return}d.textContent="",f.disabled=p.disabled=m.disabled=!0,f.textContent=l.submitting;try{await t(y),u.remove()}catch(v){d.textContent=v?.message||l.fallbackError,f.disabled=p.disabled=m.disabled=!1,f.textContent=l.confirm,m.focus()}}),o.after(u),m.focus()}function Yn(e,{client:t,ownerId:a,table:n,columns:o,describe:c,offlineRows:l=null,onClearOffline:u=null,lang:m=je()}={}){let p=je(m),f=at(p),d=vr(p),b=Array.isArray(l),g=b?l:null,y=f?{heading:"My Submissions",subtitleOnline:"Track moderation progress for your current submitter identity. Guest submissions are stored per browser.",subtitleOffline:"Offline preview mode — showing submissions archived locally in this browser.",noIdentityTitle:"No submissions available to view",noIdentityBody:"Submit a score first, then return here to track review status and moderator notes.",filterAriaLabel:"Filter by review status",refresh:"Refresh ↻",clearOffline:"Clear Local Submissions",loading:"Loading submissions…",loadError:"Unable to load submission progress right now. Click Refresh to try again.",emptyOfflineTitle:"No local submissions yet",emptyOfflineBody:"Submit a run in offline preview mode to archive it locally in this browser.",emptyStatusTitle:"No submissions with this status",lineupPrefix:"Lineup · ",submittedPrefix:"Submitted ",rejectedLabel:"Rejection Reason: ",rejectedFallback:"No reason provided by moderator.",removedLabel:"Removal Reason: ",prevPage:"Previous",nextPage:"Next"}:{heading:"我的投稿",subtitleOnline:"查看当前投稿身份的审核进度。使用昵称投稿后，请在原浏览器查看。",subtitleOffline:"当前为离线预览模式，正在展示本浏览器中保存的本地存档投稿。",noIdentityTitle:"当前没有可查询的投稿",noIdentityBody:"提交成绩后，可以回到这里查看审核进度与管理员回复。",filterAriaLabel:"筛选审核状态",refresh:"刷新 ↻",clearOffline:"清空本地测试投稿",loading:"正在读取投稿…",loadError:"审核进度暂时无法读取，请点击刷新重试。",emptyOfflineTitle:"暂无本地测试投稿",emptyOfflineBody:"在离线预览模式下提交成绩后，会保存在本浏览器中并显示在这里。",emptyStatusTitle:"暂无此状态的投稿",lineupPrefix:"配队 · ",submittedPrefix:"投稿于 ",rejectedLabel:"拒绝理由：",rejectedFallback:"管理员未填写理由。",removedLabel:"移除原因：",prevPage:"上一页",nextPage:"下一页"};if(e.innerHTML=`<div class="section-header"><div><h2>${V(y.heading)}</h2>
    <p class="section-subtitle">${V(b?y.subtitleOffline:y.subtitleOnline)}</p>
    </div></div>`,!b&&(!t||!a)){e.insertAdjacentHTML("beforeend",`<div class="empty-state"><h3>${V(y.noIdentityTitle)}</h3><p>${V(y.noIdentityBody)}</p></div>`);return}let h=b&&g.length>0&&typeof u=="function";e.insertAdjacentHTML("beforeend",`<div class="moderation-tabs" role="group" aria-label="${V(y.filterAriaLabel)}">
    ${gr.map(F=>`<button class="outline-btn" type="button" data-status-filter="${F}" aria-pressed="false">${V(d[F])}</button>`).join("")}
    <button class="text-link-btn" type="button" data-progress-refresh>${V(y.refresh)}</button>
    ${h?`<button class="text-link-btn" type="button" data-progress-clear-offline>${V(y.clearOffline)}</button>`:""}
  </div><div data-progress-list aria-live="polite"></div>`);let v="all",S=0,C=0,w=e.querySelector("[data-progress-list]"),M=[...e.querySelectorAll("[data-status-filter]")],$=e.querySelector("[data-progress-clear-offline]");function k(F,L){let G=f?", ":"、";if(!F.length){b&&(!g||g.length===0)?w.innerHTML=`<div class="empty-state"><h3>${V(y.emptyOfflineTitle)}</h3><p>${V(y.emptyOfflineBody)}</p></div>`:w.innerHTML=`<div class="empty-state"><h3>${V(y.emptyStatusTitle)}</h3></div>`;return}w.innerHTML=F.map(T=>{let R=typeof c=="function"?c(T):{title:T?.id||"",summary:""},I=T?.status||(b?"approved":"pending"),A=b||!!(T?.isLocal||T?.offline||T?._local),D=d[I]||I,U=(Array.isArray(T?.team)?T.team:[]).map(x=>$r(x,p)).filter(Boolean).join(G),J=Sr(T?.created_at,f),re=I==="rejected"?`<p class="submission-reason"><strong>${V(y.rejectedLabel)}</strong>${V(T.review_note||y.rejectedFallback)}</p>`:I==="removed"&&T?.review_note?`<p class="submission-reason"><strong>${V(y.removedLabel)}</strong>${V(T.review_note)}</p>`:"",ne=A?`<span class="submission-status status-local" style="color:var(--gold,#e0b86a);border-color:currentColor">${V(d.local)}</span>`:"";return`<article class="review-card"><div class="review-top">
        <strong>${V(R?.title)}</strong>
        <span class="submission-badges" style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end">${ne}<span class="submission-status status-${V(I)}">${V(D)}</span></span></div>
        <div class="review-meta">${V(R?.summary)}<br>${V(y.lineupPrefix)}${V(U)}${J?`<br>${V(y.submittedPrefix)}${V(J)}`:""}</div>${re}</article>`}).join(""),(S>0||L)&&w.insertAdjacentHTML("beforeend",`<div class="form-actions">
        <button class="outline-btn" type="button" data-progress-page="-1" ${S===0?"disabled":""}>${V(y.prevPage)}</button>
        <button class="outline-btn" type="button" data-progress-page="1" ${L?"":"disabled"}>${V(y.nextPage)}</button></div>`)}async function P(){let F=++C;for(let L of M){let G=L.dataset.statusFilter===v;L.setAttribute("aria-pressed",String(G)),L.classList.toggle("selected",G)}if(b){let L=[...g||[]].filter(R=>{let I=R?.status||"approved";return v==="all"?!0:I===v}).sort(wr),G=S*tt,T=L.slice(G,G+tt+1);if(T.length===0&&S>0){S-=1,await P();return}k(T.slice(0,tt),T.length>tt);return}w.textContent=y.loading;try{let L=t.from(n).select(`id,status,review_note,created_at,${o}`).eq("player_id",a).order("created_at",{ascending:!1}).order("id",{ascending:!1});v!=="all"&&(L=L.eq("status",v));let{data:G,error:T}=await L.range(S*tt,(S+1)*tt);if(!e.isConnected||F!==C)return;if(T)throw T;if(G.length===0&&S>0){S-=1,await P();return}k(G.slice(0,tt),G.length>tt)}catch{e.isConnected&&F===C&&(w.textContent=y.loadError)}}for(let F of M)F.addEventListener("click",()=>{v=F.dataset.statusFilter,S=0,P()});e.querySelector("[data-progress-refresh]").addEventListener("click",()=>{P()}),$&&$.addEventListener("click",async()=>{if(!$.disabled){$.disabled=!0;try{let F=await u();if(!$.isConnected||!e.isConnected)return;g=Array.isArray(F)?F:[],g.length===0&&$.remove(),S=0,await P()}finally{$.isConnected&&($.disabled=!1)}}}),w.addEventListener("click",F=>{let L=F.target.closest("[data-progress-page]");!L||L.disabled||(S+=Number(L.dataset.progressPage),P())}),P()}var xt=40;function Zn(e,t,a,n=je()){let o=je(n),c=at(o),l=(p,f)=>p.map(([d,b])=>`<option value="${V(d)}"${d===f?" selected":""}>${V(b)}</option>`).join(""),u=c?{nicknameLabel:"Timekeeper",nicknamePlaceholder:"Search nickname",allLocation:`All ${t}`,divisionLabel:"Portray Tier",allDivision:"All Portray Tiers",search:"Search",reset:"Clear"}:{nicknameLabel:"玩家昵称",nicknamePlaceholder:"搜昵称的一部分",allLocation:`全部${t}`,divisionLabel:"塑造分组",allDivision:"全部塑造",search:"搜索",reset:"清空"},m=[["zero",qn("zero",o)],["max",qn("max",o)]];return`<form class="moderation-filter">
    <div class="field"><label for="moderationNickname">${V(u.nicknameLabel)}</label>
      <input id="moderationNickname" name="name" type="search" maxlength="80" value="${V(e?.name)}" placeholder="${V(u.nicknamePlaceholder)}"></div>
    <div class="field"><label for="moderationLocation">${V(t)}</label>
      <select id="moderationLocation" name="location"><option value="">${V(u.allLocation)}</option>
        ${(a||[]).map(([p,f])=>`<optgroup label="${V(p)}">${l(f,e?.location)}</optgroup>`).join("")}
      </select></div>
    <div class="field"><label for="moderationDivision">${V(u.divisionLabel)}</label>
      <select id="moderationDivision" name="division"><option value="">${V(u.allDivision)}</option>
        ${l(m,e?.division)}
      </select></div>
    <div class="moderation-filter-actions"><button type="submit" class="outline-btn">${V(u.search)}</button>
      <button type="button" class="text-link-btn" data-moderation-reset>${V(u.reset)}</button></div>
  </form>`}function Jn(e,t,a,n){e.addEventListener("submit",o=>{o.preventDefault(),o.stopPropagation();let c=new FormData(e);Object.assign(a,{name:String(c.get("name")??"").trim(),location:String(c.get("location")??""),division:String(c.get("division")??""),page:0}),n()}),e.addEventListener("change",o=>{o.target.matches("select")&&e.requestSubmit()}),e.querySelector("[data-moderation-reset]").addEventListener("click",()=>{for(let o of["name","location","division"]){let c=e.elements.namedItem(o);c&&(c.value="")}e.requestSubmit()}),t.addEventListener("click",o=>{let c=o.target.closest("[data-moderation-page]");!c||c.disabled||(a.page+=Number(c.dataset.moderationPage),n())})}function Ps(e,t,a,n){t.name&&(e=e.ilike("display_name",`%${t.name.replace(/[\\%_]/g,"\\$&")}%`)),t.location&&(e=e.eq(a,t.location)),t.division&&(e=e.eq(n,t.division));let o=t.page*xt;return e.order("created_at",{ascending:!1}).order("id",{ascending:!1}).range(o,o+xt)}function Xn(e,t,a=je()){if(e===0&&!t)return"";let n=at(a),o=n?"Previous":"上一页",c=n?`Page ${e+1}`:`第 ${e+1} 页`,l=n?"Next":"下一页";return`<div class="form-actions moderation-pagination">
    <button type="button" class="outline-btn" data-moderation-page="-1" ${e===0?"disabled":""}>${V(o)}</button>
    <span>${V(c)}</span>
    <button type="button" class="outline-btn" data-moderation-page="1" ${t?"":"disabled"}>${V(l)}</button>
  </div>`}var ei=e=>String(e??"").normalize("NFKC").trim().toLowerCase(),_r=e=>e.map(t=>String(t??"").split(/[/／]/).map(a=>a.trim()));function kr(e){return e==="zh"||e==="en"?e:typeof e=="string"&&e.trim()?e.trim().toLowerCase().startsWith("zh")?"zh":"en":typeof document<"u"&&document.body?.dataset?.lang==="zh"?"zh":"en"}var Qn={en:{slotCount:"Please enter 1–4 deployed arcanist slots.",slotLength:"Each lineup slot may contain at most 40 characters.",multiFlex:'Please place "/" flex alternatives in only one lineup slot.',emptyChoice:'Please enter an arcanist name on both sides of "/".',duplicate:"Duplicate arcanists are not allowed in the lineup or flex alternatives."},zh:{slotCount:"请填写 1—4 个出战位置。",slotLength:"每个出战位置最多填写 40 个字符。",multiFlex:"请将 / 备选填写在同一个出战位置。",emptyChoice:"请填写 / 两侧的角色名。",duplicate:"配队和备选里不能重复填写同一角色。"}};function Is(e,t){let a=Qn[kr(t)]||Qn.en;if(!Array.isArray(e)||e.length<1||e.length>4)throw new Error(a.slotCount);if(e.some(c=>Array.from(String(c??"")).length>40))throw new Error(a.slotLength);let n=_r(e);if(n.filter(c=>c.length>1).length>1)throw new Error(a.multiFlex);let o=n.flat().map(ei);if(o.some(c=>!c))throw new Error(a.emptyChoice);if(new Set(o).size!==o.length)throw new Error(a.duplicate)}function Dt(e){return Array.isArray(e)?e.map(ei).sort().join("|"):""}var Ns={},ia=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Shanghai",dateStyle:"short"}),Cr=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Shanghai",dateStyle:"short",timeStyle:"medium"});function Be(e){return e==="en"||e==="zh"?e:typeof e=="string"&&e.trim()?e.trim().toLowerCase().startsWith("zh")?"zh":"en":typeof E=="function"?E():typeof document<"u"&&document.body?.dataset?.lang==="zh"?"zh":"en"}function st(e){let t=Be(e);return typeof N=="function"?N(t):t!=="zh"}function Er(e){return typeof Y=="function"?Y(e):String(e??"").normalize("NFKC").trim().toLowerCase()}function ti(e){return typeof ze=="function"?ze(e):String(e??"").trim()}function zs(e,t){return typeof W=="function"?W(e,t):ti(e)}function Ar(e,t){if(typeof Se=="function")return Se(e,t);let a=String(e??"").trim();if(!a)return"";let n=st(t)?" / ":"/";return a.split(/[/／、,+＋]+/).map(o=>zs(o,t)).filter(Boolean).join(n)}function Ga(e,t){if(typeof me=="function")return me(e,t);let a=String(e??"").trim();return a?st(t)&&typeof Ss=="function"&&Ss(a)||a:""}function Bs(e,t,a){let n=Be(a);if(st(n)){if(typeof se=="function"){let o=se(e,n);if(o)return o}return e==="zero"?"All P0":e==="max"?"Max Portray":t?.[e]||String(e??"")}if(t?.[e])return t[e];if(typeof se=="function"){let o=se(e,n);if(o)return o}return e==="zero"?"全 0 塑造":e==="max"?"全满塑造":String(e??"")}function Fs(e,t,a){let n=Be(a);if(st(n)){if(typeof ge=="function"){let o=ge(e,n);if(o)return o}return e==="new"?"Collector's Edition":e==="rerun"?"Anomaly Gallery":t?.[e]||String(e??"")}if(t?.[e])return t[e];if(typeof ge=="function"){let o=ge(e,n);if(o)return o}return e==="new"?"鉴藏者特版":e==="rerun"?"怪相档案":String(e??"")}function ai(e){return new Error(st(e)?"Please select a valid date.":"请选择有效日期。")}function Tt(){return ia.format(new Date)}function si(e,t,a=Be()){let n=new Date(`${e}T12:00:00+08:00`);if(!/^\d{4}-\d{2}-\d{2}$/.test(e)||!Number.isFinite(n.getTime())||ia.format(n)!==e)throw ai(a);return ia.format(new Date(n.getTime()+t*24*60*60*1e3))}function Lt(e){if(!e)return"";let t=e instanceof Date?e:new Date(e);return Number.isFinite(t.getTime())?Cr.format(t):""}function ni(e,t=Be(),a={}){let n=Lt(e);return n?a===!0||!!a?.full?n:n.split(" ")[1]||n:""}function js(e,t=Be()){let a=new Date(`${e}T00:00:00+08:00`);if(!/^\d{4}-\d{2}-\d{2}$/.test(e)||!Number.isFinite(a.getTime())||ia.format(a)!==e)throw ai(t);let n=new Date(a.getTime()+1440*60*1e3);return[a.toISOString(),n.toISOString()]}function Os(e){if(!Array.isArray(e)||e.length===0)return Tt();let t="";for(let a of e){if(!a?.approved_at)continue;let n=new Date(a.approved_at);if(!Number.isFinite(n.getTime()))continue;let o=ia.format(n);(!t||o>t)&&(t=o)}return t||Tt()}function Hs(e,{date:t,division:a="",mapIds:n=[]}={}){if(!Array.isArray(e))return[];let o=t||Os(e),[c,l]=js(o),u=Date.parse(c),m=Date.parse(l),p=n instanceof Set?n:Array.isArray(n)?new Set(n.filter(Boolean)):null,f=!!(p&&p.size>0),d=String(a??"").trim();return e.filter(b=>{if(!b?.approved_at)return!1;let g=Date.parse(b.approved_at);return!(!Number.isFinite(g)||g<u||g>=m||d&&b.division!==d||f&&!p.has(b.map_id))}).sort((b,g)=>{let y=Date.parse(g.approved_at)-Date.parse(b.approved_at);return y!==0?y:String(b.id??"").localeCompare(String(g.id??""))})}function Gs(e,t,a,n,o,c=Be()){let l=Be(c),u=st(l)?"en":"zh-CN",m=o instanceof Set?o:Array.isArray(o)?new Set(o):null,p=new Map;for(let f of e||[]){if(f.section!==t||f.division!==n||a!=null&&f.edition!==a)continue;let d=Er(f.carry_name),b=p.get(d);b||(b={key:d,carry_name:zs(f.carry_name,l),carry_cn:ti(f.carry_name),rawNames:new Set,mapBest:new Map},p.set(d,b)),b.rawNames.add(f.carry_name);for(let g of f.map_scores||[]){if(m&&!m.has(g.map_id))continue;let y=g.map_id||g.name,h=b.mapBest.get(y);(!h||BigInt(g.score||0)>BigInt(h.score||0))&&b.mapBest.set(y,g)}}return[...p.values()].filter(f=>f.mapBest.size).map(f=>{let d=[...f.mapBest.values()].sort((b,g)=>{let y=BigInt(g.score||0)-BigInt(b.score||0);if(y!==0n)return y>0n?1:-1;let h=Ga(b.name,l),v=Ga(g.name,l);return String(h).localeCompare(String(v),u)});return{carry_key:f.key,carry_name:f.carry_name,carry_cn:f.carry_cn,mergedAliases:f.rawNames.size>1?[...f.rawNames]:[],map_count:d.length,map_scores:d,total:d.reduce((b,g)=>b+BigInt(g.score||0),0n)}}).sort((f,d)=>f.total!==d.total?f.total>d.total?-1:1:d.map_count-f.map_count||String(f.carry_name).localeCompare(String(d.carry_name),u)||String(f.carry_key).localeCompare(String(d.carry_key)))}function Oa(e){let t=BigInt(e);return t<=999999999999999n?Number(t):t.toString()}function oe(e){let t=String(e??"");return/^[\s]*[=+\-@\t\r]/.test(t)?`'${t}`:t}function Mr(){try{if(typeof Ns<"u"&&Ns.url)return new URL("./xlsx-0.20.3.min.js",Ns.url).href}catch{}return"./xlsx-0.20.3.min.js"}var Ha;function xr(e=Be()){if(typeof window<"u"&&window.XLSX?.writeFileXLSX)return Promise.resolve(window.XLSX);let t=st(e);return Ha||(Ha=new Promise((a,n)=>{let o=document.createElement("script");o.src=Mr(),o.onload=()=>{window.XLSX?.writeFileXLSX?a(window.XLSX):n(new Error(t?"Unable to initialize the Excel export component. Please try again.":"Excel 导出组件无法启动，请重试。"))},o.onerror=()=>{o.remove(),n(new Error(t?"Unable to load the Excel export component right now. Please try again.":"Excel 导出组件暂时无法加载，请重试。"))},document.head.append(o)}).catch(a=>{throw Ha=void 0,a})),Ha}async function Ks({date:e,divisions:t,maps:a,dailyRows:n,totals:o,divisionLabels:c={},sectionLabels:l={},canDownload:u,lang:m=Be()}){let p=Be(m),f=st(p),d=await xr(p),b=d.utils.book_new(),g=new Map((a||[]).map(v=>[v.id,v])),y=(v,S,C,w)=>{let M=d.utils.aoa_to_sheet([S,...C]);M["!cols"]=w.map($=>({wch:$})),M["!autofilter"]={ref:M["!ref"]},d.utils.book_append_sheet(b,M,v)};if(n!==null)if(f){let v=["Approved (UTC+8)","Version","Edition","Boss","Portray","Timekeeper","Main DPS","Lineup","Score","Link"],S=n.map(C=>{let w=g.get(C.map_id),M=(C.team||[]).map($=>zs($,"en")).join(", ");return[Lt(C.approved_at),oe(w?.edition),oe(Fs(w?.section,l,"en")),oe(Ga(w?.name,"en")),oe(Bs(C.division,c,"en")),oe(C.display_name),oe(Ar(C.carry,"en")),oe(M),Oa(C.score),oe(C.related_url||"")]});y("Daily Scores",v,S,[24,12,20,30,14,22,26,52,18,40])}else{let v=["通过时间（北京时间）","版本","分区","关卡","塑造","玩家昵称","主 C","阵容","积分","相关链接"],S=n.map(C=>{let w=g.get(C.map_id);return[Lt(C.approved_at),oe(w?.edition),oe(Fs(w?.section,l,"zh")),oe(w?.name),oe(Bs(C.division,c,"zh")),oe(C.display_name),oe(C.carry),oe((C.team||[]).join("、")),Oa(C.score),oe(C.related_url||"")]});y("每日新分",v,S,[24,12,16,22,14,22,26,48,18,40])}if(o!==null){let v=new Set((a||[]).map(w=>w.id)),S=new Map;for(let w of a||[]){let M=w.section==="new"?w.edition:"";S.set(`${w.section}/${M}`,{section:w.section,edition:M})}let C=[];for(let{section:w,edition:M}of S.values())for(let $ of t||[]){let k=Gs(o,w,M,$,v,p);for(let[P,F]of k.entries()){let L=new Map(F.map_scores.map(G=>[G.map_id,Oa(G.score)]));C.push([P+1,oe(Fs(w,l,p)),oe(M),oe(Bs($,c,p)),oe(F.carry_name),Oa(F.total),F.map_count,...(a||[]).map(G=>L.get(G.id)??null)])}}f?y("Carry Totals",["Rank","Edition","Version","Portray","Main DPS","Total Score","Bosses",...(a||[]).map(w=>oe(`${w.edition} · ${Ga(w.name,"en")}`))],C,[10,20,12,14,26,18,10,...(a||[]).map(()=>28)]):y("主 C 总计",["排名","分区","版本","塑造","主 C","总积分","关卡数",...(a||[]).map(w=>oe(`${w.edition} · ${w.name}`))],C,[10,16,12,14,26,18,10,...(a||[]).map(()=>25)])}let h=f?`Manes-Bulletin-${e}.xlsx`:`鬃毛邮报-${e}.xlsx`;(typeof u!="function"||u())&&d.writeFileXLSX(b,h,{compression:!0})}var ii=new Set,Ka=new Map;function Dr(e){return String(e??"").trim().toLowerCase().startsWith("en")?"en":"zh"}function Tr(){return String(globalThis.LEADERBOARD_CONFIG?.assetVersion||globalThis.__R1999_ASSET_VER__||"").trim()}function Lr(e){let t=Tr();return t?`${e}?v=${encodeURIComponent(t)}`:e}function Rr(e,t){if(!t||typeof t!="object")throw new Error(`Invalid language pack payload for ${e}`);t.dict&&hn(e,t.dict),(t.maneMechanics||t.fbMechanics)&&Fn(e,t.maneMechanics,t.maneEnToCn,t.fbMechanics),Array.isArray(t.glossary)&&Vn(e,t.glossary),t.psychubeLore&&Hn(e,t.psychubeLore),ii.add(e)}async function Us(e){let t=Dr(e);if(ii.has(t))return;if(Ka.has(t))return Ka.get(t);let a=(async()=>{let n=null;if(globalThis.__R1999_BOOT_LANG__===t&&globalThis.__R1999_LANG_PROMISE__)try{n=await globalThis.__R1999_LANG_PROMISE__}catch{n=null}if(!n){let o=await fetch(Lr(`./data/lang-${t}.json`),{cache:"default"});if(!o.ok)throw new Error(`HTTP ${o.status} loading lang-${t}.json`);n=await o.json()}Rr(t,n)})().finally(()=>{Ka.delete(t)});return Ka.set(t,a),a}var bt=null,Vs=null;async function Nt(){if(bt)return bt;if(!Vs){let e=String(globalThis.LEADERBOARD_CONFIG?.assetVersion||globalThis.__R1999_ASSET_VER__||"").trim(),t=e?`./data/offline-snapshot.json?v=${encodeURIComponent(e)}`:"./data/offline-snapshot.json";Vs=fetch(t,{cache:"default"}).then(a=>a.ok?a.json():{}).then(a=>(bt=a&&typeof a=="object"?a:{},bt)).catch(a=>(console.warn("Offline snapshot load failed:",a),bt={},bt))}return Vs}var ra=new Map;function bi(e,t){let a=t();if(a)return Promise.resolve(a);if(ra.has(e))return ra.get(e);let n=new Promise((o,c)=>{let l=String(globalThis.LEADERBOARD_CONFIG?.assetVersion||globalThis.__R1999_ASSET_VER__||"").trim(),u=document.createElement("script");u.src=l?`${e}?v=${encodeURIComponent(l)}`:e,u.async=!0,u.onload=()=>{let m=t();m?o(m):(ra.delete(e),c(new Error(`Bundle did not initialize: ${e}`)))},u.onerror=()=>{ra.delete(e),c(new Error(`Failed to load bundle: ${e}`))},document.head.appendChild(u)});return ra.set(e,n),n}var gi=()=>bi("./ocr.bundle.js",()=>globalThis.__R1999_OCR__),Pr=()=>bi("./supabase.bundle.js",()=>globalThis.__R1999_SUPABASE__),O=e=>document.querySelector(e),s=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),_=(e,t,a=E())=>N(a)?e:t,hi=["beast","plant","star","mineral","spirit","intellect"],zt=["zero","max"],Ir=["new","rerun"],Br=["pending","approved","rejected","removed"],ri=["pending","approved","rejected","removed","historical"],Fr={"fb-archive-record":{en:"this record",zh:"这条成绩",rpc:"archive_submission",arg:"p_submission_id"},"fb-archive-history":{en:"this archive entry",zh:"这条档案",rpc:"archive_historical_record",arg:"p_record_id"},"fb-archive-version":{en:"this cycle and its boards",zh:"这个版本及其榜单",rpc:"archive_version",arg:"p_version_id"}},da={"image/png":"png","image/jpeg":"jpg","image/webp":"webp"},Xs=5*1024*1024,Nr=Math.floor(4.75*1024*1024),ss=30*1024*1024;function ns(e){if(!e)return"";let t=String(e.type||"").toLowerCase().trim();if(t==="image/jpg"&&(t="image/jpeg"),da[t])return t;let a=String(e.name||"").toLowerCase();return a.endsWith(".png")?"image/png":a.endsWith(".jpg")||a.endsWith(".jpeg")?"image/jpeg":a.endsWith(".webp")?"image/webp":""}function We(e){return e>=1024*1024?`${(e/(1024*1024)).toFixed(2)} MB`:`${Math.max(1,Math.round(e/1024))} KB`}function zr(e,t,a){return new Promise(n=>e.toBlob(n,t,a))}async function is(e,t=E()){if(!e||!e.size)throw new Error(r("errProofRequired",{},t));let a=ns(e);if(!a)throw new Error(r("errProofType",{},t));if(e.size>ss)throw new Error(_("Screenshot file exceeds 30 MB limit. Please trim or resize it first.","截图文件超过 30 MB 上限，请先裁剪或压缩后再上传。",t));let n=await Mi(e);if(e.size<=Xs)return{uploadFile:e,mime:a,originalSize:e.size,finalSize:e.size,width:n.naturalWidth,height:n.naturalHeight,compressed:!1};let o=String(e.name||"proof").replace(/\.[^.]+$/,"")||"proof",c=[2560,1920,1600,1280],l=[["image/webp",.9],["image/webp",.82],["image/webp",.72],["image/jpeg",.9],["image/jpeg",.82],["image/jpeg",.72],["image/jpeg",.6]],u=n.naturalWidth,m=n.naturalHeight,p=document.createElement("canvas"),f=p.getContext("2d");if(!f)throw new Error(r("errProofSize",{},t));for(let d of c){let b=Math.min(1,d/Math.max(u,m));p.width=Math.max(1,Math.round(u*b)),p.height=Math.max(1,Math.round(m*b)),f.drawImage(n,0,0,p.width,p.height);for(let[g,y]of l){let h=await zr(p,g,y);if(h&&h.size>0&&h.size<=Nr&&da[h.type])return{uploadFile:new File([h],`${o}.${da[h.type]}`,{type:h.type}),mime:h.type,originalSize:e.size,finalSize:h.size,width:u,height:m,compressed:!0}}}throw new Error(r("errProofSize",{},t))}var yi="r1999-offline-submissions-v1",jr=location.pathname.toLowerCase().includes("flashback")?"flashback":"mane";function pe(){return window.LEADERBOARD_CONFIG?.offlineFirst!==!1}var i={mode:jr,manePage:"scores",maneDaily:{date:"",division:"",map:""},fbPage:"leaderboard",dataSource:"offline",connected:!0,loading:!1,syncingLive:!1,errorNotice:"",session:null,user:null,profile:null,isAdmin:!1,maneSection:"new",maneDivision:"zero",maneMapId:"",maneRoleMode:"carry",maneCarry:"",maneAfflatus:"",maneQuery:"",manePlayerScope:"all",manePlayerDiv:"all",maneMaps:[],maneScores:[],maneTotals:[],maneDailyScores:[],fbVersionId:"",fbStageId:"",fbGroup:"zero",fbResonanceOnly:!1,fbRoleMode:"carry",fbCarry:"",fbAfflatus:"",fbQuery:"",fbCarryScope:"period",fbCarryMetric:"appearance_count",fbVersions:[],fbStages:[],fbRecords:[],fbApprovedRecords:[],fbPlayers:[],fbArchives:[],fbCarries:[],highlightRecordId:"",maneMechOpen:!1,fbMechOpen:!1,mobileFilterOpen:!1,intelCollapsed:typeof window<"u"&&window.innerWidth<=680,maneSelectedAppraisal:-1,psyAmpLevel:5,activePsyDossierId:"",posterTheme:"parchment",glossaryOpen:null,activeDossierModal:null},H=null,oi=null,li=!1,Wa=!1,Ye="",Ge=new Map,B={chars:["","","",""],carries:[!1,!1,!1,!1],psychubes:["","","",""],resonanceCodes:["","","",""]},Z={open:!1,slotIndex:0,aff:"all",star:"all",query:"",choices:[]},te={open:!1,slotIndex:0,charName:"",star:"all",tag:"全部",query:""},pa=e=>Da(e),vt=e=>String(e||"").split(/[/／]/).map(t=>t.trim()).filter(Boolean),Ut=e=>!!e&&!pa(e)&&vt(e).length===1;function $t(e=E()){return{zero:se("zero",e),max:se("max",e)}}function Qs(e=E()){return{new:ge("new",e),rerun:ge("rerun",e)}}function vi(e=E()){return`<span class="resonance-tag">✦ ${s(r("res10FullBadge",{},e))}</span>`}function Ya(e){if(!e)return[];if(Array.isArray(e))return e.map(t=>String(t??"").trim());if(typeof e=="string")try{let t=JSON.parse(e);if(Array.isArray(t))return t.map(a=>String(a??"").trim())}catch{}return[]}function Ue(e){let t=Ya(e?.team_psychubes),a=Ya(e?.team_resonance_codes);return!t.length&&!a.length&&Array.isArray(e?.team_builds)&&(t=e.team_builds.map(n=>String(n?.psychube??"").trim()),a=e.team_builds.map(n=>String(n?.resonance_code??n?.resonanceCode??"").trim())),{psychubes:t,resonanceCodes:a}}function en(e,t=E()){return e?.isLocal?`<span class="local-record-tag">✦ ${s(r("localRecordTag",{},t))}</span>`:""}function tn(e){let t=String(e??"").trim();if(!t)return"";let a=Ta(t);if(a)return a;let n=ae(t);return n?n.name:t}function ua(e=[],t="",a=[],n=[]){let o=Array.isArray(e)?e:qr(e),c=new Set(ue(t).map(Y)),l=Ya(a),u=Ya(n);for(let m=0;m<4;m++){let p=String(o[m]??"").trim(),d=vt(p).map(tn).filter(Boolean).join("/");B.chars[m]=d,B.carries[m]=Ut(d)&&c.has(Y(d)),B.psychubes[m]=l[m]||"",B.resonanceCodes[m]=u[m]||""}}function an(){let e=E(),t=[],a=[],n=[],o=[],c=new Set;for(let m=0;m<4;m++){let p=String(B.chars[m]||"").trim(),f=String(B.psychubes[m]||"").trim(),d=String(B.resonanceCodes[m]||"").trim();if(!p){if(f||d)throw new Error(r("errSlotMissingChar",{n:m+1},e));continue}if(Array.from(p).length>40)throw new Error(r("errSlotNameTooLong",{},e));for(let b of vt(p)){let g=Y(b);if(c.has(g))throw new Error(r("errDuplicateMember",{name:W(b,e)},e));c.add(g)}if(d.length>160)throw new Error(r("errResTooLong",{},e));t.push(p),B.carries[m]&&Ut(p)&&a.push(p),n.push(f),o.push(d)}if(t.length<1||t.length>4)throw new Error(r("errTeamCount",{},e));if(!a.length)throw new Error(r("errCarryRequired",{},e));let l=n.some(Boolean),u=o.some(Boolean);return{team:t,carries:a,carry:a.join("/"),psychubes:n,resonanceCodes:o,hasPsychubes:l,hasResonance:u,hasAny:l||u}}function Za(e){let t=`${e?.code||""} ${e?.message||""} ${e?.details||""}`;return/team_psychubes|team_resonance_codes|42703|PGRST204|schema cache/i.test(t)}function ya(){try{let e=localStorage.getItem(yi);if(!e)return{mane:[],flashback:[]};let t=JSON.parse(e);return{mane:Array.isArray(t?.mane)?t.mane:[],flashback:Array.isArray(t?.flashback)?t.flashback:[]}}catch{return{mane:[],flashback:[]}}}function sn(e){try{localStorage.setItem(yi,JSON.stringify({mane:Array.isArray(e?.mane)?e.mane:[],flashback:Array.isArray(e?.flashback)?e.flashback:[]}))}catch{}}function Or(e="all"){let t=ya();e==="mane"?t.mane=[]:e==="flashback"?t.flashback=[]:(t.mane=[],t.flashback=[]),sn(t)}function Oe(e){return Array.isArray(e)?e.map(t=>({...t})):[]}function Hr(e,t,a){let n=(e||[]).map(o=>({...o,map_scores:Array.isArray(o.map_scores)?o.map_scores.map(c=>({...c})):[]}));if(!t.length)return n;for(let o of t){let c=a.get(o.map_id);if(!c)continue;let l=c.section||"new",u=l==="new"&&c.edition||"",m=o.division,p=BigInt(o.score||0);for(let f of ue(o.carry)){let d=Y(f),b=ze(f),g=n.find(v=>v.section===l&&v.edition===u&&v.division===m&&Y(v.carry_name)===d);g||(g={section:l,edition:u,division:m,carry_key:b,carry_name:b,total_score:"0",map_count:0,map_scores:[]},n.push(g));let y=g.map_scores.findIndex(v=>v.map_id===c.id),h={name:c.name,team:[...o.team||[]],score:String(p),map_id:c.id,player:o.display_name};y>=0?p>BigInt(g.map_scores[y].score||0)&&(g.map_scores[y]=h):g.map_scores.push(h),g.map_count=g.map_scores.length,g.total_score=String(g.map_scores.reduce((v,S)=>v+BigInt(S.score||0),0n))}}return n}function Ze(){let e=bt||{},t=ya(),a=t.mane.map(w=>({...w,isLocal:!0})),n=t.flashback.map(w=>({...w,isLocal:!0})),o=Oe(e.maneMaps).sort((w,M)=>String(M.edition).localeCompare(String(w.edition),"en",{numeric:!0})||w.position-M.position||String(w.name).localeCompare(String(M.name),"zh-CN")),c=new Map(o.map(w=>[w.id,w])),l=new Map,u=[...Oe(e.maneScores),...a];for(let w of u){let M=Dt((w.team||[]).map(Y)),$=`${w.map_id}::${w.division}::${M}`,k=l.get($);(!k||Je(w,k)<0)&&l.set($,w)}let m=[...l.values()],p=[...a.map(w=>({...w,approved_at:w.approved_at||w.created_at})),...Oe(e.maneDailyScores)],f=Hr(e.maneTotals,a,c),d=Oe(e.fbVersions).sort((w,M)=>String(M.code).localeCompare(String(w.code),"en",{numeric:!0})||Date.parse(M.created_at)-Date.parse(w.created_at)),b=Oe(e.fbStages),g=new Map(b.map(w=>[w.id,w])),y=new Map,h=[...Oe(e.fbRecords),...n];for(let w of h){let M=w.team_key||Dt(w.team||[]),$=`${w.stage_id}::${w.group_code}::${M}`,k=y.get($);(!k||ot(w,k)<0)&&y.set($,w)}let v=[...y.values()],S=Oe(e.fbPlayers),C=Oe(e.fbCarries);if(n.length){let w=v.filter(M=>M.isLocal);for(let M of w){let $=M.version_id||g.get(M.stage_id)?.version_id||null,k=M.player_id||`local-player:${le(M.display_name)}`;for(let P of[null,$]){let F=S.find(L=>L.version_id===P&&(L.player_id===k||le(L.display_name)===le(M.display_name)));F?F.appearance_count=Number(F.appearance_count||0)+1:S.push({version_id:P,player_id:k,display_name:M.display_name,appearance_count:1})}for(let P of ue(M.carry_name)){let F=Y(P),L=ze(P);for(let G of[null,$]){let T=C.find(R=>R.version_id===G&&Y(R.carry_name)===F);if(!T)C.push({version_id:G,carry_name:L,challenge_count:1});else{let R=new Set(v.filter(I=>(!G||I.version_id===G)&&ue(I.carry_name).some(A=>Y(A)===F)).map(I=>g.get(I.stage_id)?.challenge_id||I.stage_id));T.challenge_count=Math.max(Number(T.challenge_count||0),R.size)}}}}}i.maneMaps=o,i.maneScores=m,i.maneTotals=f,i.maneDailyScores=p,i.fbVersions=d,i.fbStages=b,i.fbRecords=v,i.fbApprovedRecords=[...Oe(e.fbApprovedRecords||e.fbRecords),...n],i.fbPlayers=S,i.fbCarries=C,i.fbArchives=Oe(e.fbArchives),Ja(),i.dataSource=pe()?"offline":"disconnected",i.connected=pe(),i.loading=!1,i.errorNotice=""}function Ja(){if(i.maneMapId){let a=i.maneMaps.find(n=>n.id===i.maneMapId);a&&a.section!==i.maneSection&&(i.maneSection=a.section)}let e=Fe();if(e.some(a=>a.id===i.maneMapId)||(i.maneMapId=e[0]?.id||""),i.fbStageId){let a=i.fbStages.find(n=>n.id===i.fbStageId);a&&a.version_id!==i.fbVersionId&&(i.fbVersionId=a.version_id)}i.fbVersions.some(a=>a.id===i.fbVersionId)||(i.fbVersionId=i.fbVersions[0]?.id||"");let t=Te(i.fbVersionId);t.some(a=>a.id===i.fbStageId)||(i.fbStageId=t[0]?.id||"")}function nn(e,t="",a=E()){let n=Pe(e);if(!n)return`<span class="psy-thumb is-fallback ${t}"><span>✦</span></span>`;let o=Ee(n,a),c=ft(n,a);return`
    <span class="psy-thumb ${t}" title="${s(o)} (${n.star}★ · ${s(c)})">
      <img class="psy-thumb-bg" src="${s(sa(n.star))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
      <img class="psy-thumb-icon" src="${s(mt(n.id))}" alt="${s(o)}" loading="lazy" decoding="async" />
    </span>`}function Gr(e,t=E()){let a=e.aff||"unknown",n=he[a]||he.unknown,o=W(e.name,t),c=Le(a,t);return`
    <span class="char-picker-card-art">
      <img class="slot-card-bg" src="./assets/uttu/bg_kapaidi.png" alt="" aria-hidden="true" loading="lazy" decoding="async" />
      ${e.portrait?`<img class="slot-portrait" src="${s(e.portrait)}" alt="${s(o)}" loading="lazy" decoding="async" />`:""}
      <img class="slot-rarity-layer" src="${s(At(e.star||6))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
      <div class="slot-vignette" aria-hidden="true"></div>
      ${n.icon?`<img class="slot-aff-img" src="${s(n.icon)}" alt="${s(c)}" loading="lazy" decoding="async" />`:""}
    </span>`}function $i(e,t=E()){let a=String(B.chars[e]||"").trim(),n=Ut(a),o=n?ae(a):null,c=a?W(a,t):"",l=n&&B.carries[e],u=B.psychubes[e]||"",m=u?Ee(u,t):"",p=B.resonanceCodes[e]||"",f=he[o?.aff||"unknown"]||he.unknown,d=e+1;return`
    <div class="build-slot-card ${a?"has-char":"is-unfilled"} ${l?"is-carry-slot":""}" data-build-slot="${e}">
      <div class="build-slot-head">
        <div class="build-slot-head-left">
          <span class="build-slot-index">${s(r("slotLabel",{n:d},t))}</span>
          <span class="build-slot-char">${s(c||(e===0?r("slotPendingChar",{},t):r("slotOptional",{},t)))}</span>
        </div>
        <button type="button" class="carry-check-btn ${l?"checked":""}" data-toggle-carry="${e}" role="checkbox" aria-checked="${l}" ${n?"":"disabled"} title="${s(n?r("slotMainDpsTitle",{},t):r("slotMainDpsDisabled",{},t))}">
          <span class="carry-check-box" aria-hidden="true">${l?"✓":""}</span>
          <span>${s(r("slotMainDps",{},t))}</span>
        </button>
      </div>
      <div class="build-slot-squares">
        <div class="picker-slot-wrap">
          <button type="button" class="picker-slot-box char-picker-trigger ${a?"is-selected":""} ${l?"is-carry":""}" data-pick-char="${e}" title="${s(a?`${r("slotPickChar",{},t)} · ${c}`:r("slotPickChar",{},t))}">
            ${a?`<span class="char-slot-thumb">
                   <img class="slot-card-bg" src="./assets/uttu/bg_kapaidi.png" alt="" aria-hidden="true" />
                   ${o?.portrait?`<img class="slot-portrait" src="${s(o.portrait)}" alt="" aria-hidden="true" />`:`<span class="char-slot-mono">${s(et(c))}</span>`}
                   <img class="slot-rarity-layer" src="${s(At(o?.star||6))}" alt="" aria-hidden="true" />
                   ${f.icon?`<img class="char-slot-aff" src="${s(f.icon)}" alt="" aria-hidden="true" />`:""}
                 </span>
                 <span class="picker-slot-name">${s(c)}</span>`:`<span class="picker-slot-plus" aria-hidden="true">＋</span>
                 <span class="picker-slot-label">${s(r("slotPickChar",{},t))}</span>`}
          </button>
          ${a?`<button type="button" class="psy-slot-clear" data-clear-char="${e}" aria-label="${s(r("slotClearChar",{n:d},t))}" title="${s(r("slotClearChar",{n:d},t))}">×</button>`:""}
        </div>

        <div class="picker-slot-wrap">
          <button type="button" class="picker-slot-box ${m?"is-selected":""}" data-pick-psy="${e}" title="${s(m?`${r("slotPickPsy",{},t)} · ${m}`:r("slotPickPsy",{},t))}">
            ${m?`${nn(u,"in-slot",t)}
                 <span class="picker-slot-name">${s(m)}</span>`:`<span class="picker-slot-plus" aria-hidden="true">＋</span>
                 <span class="picker-slot-label">${s(r("slotPickPsy",{},t))}</span>`}
          </button>
          ${m?`<button type="button" class="psy-slot-clear" data-clear-psy="${e}" aria-label="${s(r("slotClearPsy",{n:d},t))}" title="${s(r("slotClearPsy",{n:d},t))}">×</button>`:""}
        </div>
      </div>
      <div class="res-slot-wrap">
        <input type="text" class="res-code-input" data-res-slot="${e}" maxlength="160" autocomplete="off" spellcheck="false" placeholder="${s(r("slotResPlaceholder",{n:d},t))}" value="${s(p)}" aria-label="${s(r("slotResPlaceholder",{n:d},t))}" />
      </div>
    </div>`}function Si(e=E()){let t=B.chars.map((n,o)=>({c:n,i:o})).filter(n=>n.c),a=t.filter(n=>B.carries[n.i]).map(n=>W(n.c,e));return t.length?r("teamBuilderSummary",{n:t.length,carries:a.length?a.join(" / "):r("teamBuilderNoCarry",{},e)},e):r("teamBuilderEmptyHint",{},e)}function rn(e=E()){return`
    <div class="field build-slots-field">
      <div class="build-slots-label-row">
        <label>${s(r("teamBuilderLabel",{},e))}</label>
        <span class="build-slots-hint" id="teamBuilderSummary">${s(Si(e))}</span>
      </div>
      <div class="build-slots-grid" id="buildSlotsGrid">
        ${[0,1,2,3].map(t=>$i(t,e)).join("")}
      </div>
    </div>`}function qe(){let e=E(),t=O("#buildSlotsGrid");t&&(t.innerHTML=[0,1,2,3].map(o=>$i(o,e)).join(""));let a=O("#teamBuilderSummary");a&&(a.textContent=Si(e));let n=O("#maneSubmitForm, #fbSubmitForm");n&&fa(n)}var Xa={mane:"r1999-mane-submit-draft-v1",flashback:"r1999-fb-submit-draft-v1"},Kr=10080*60*1e3;function wi(e,t){return!t||typeof t!="object"?!1:Array.isArray(t.chars)&&t.chars.some(Boolean)||Array.isArray(t.psychubes)&&t.psychubes.some(Boolean)||Array.isArray(t.resonanceCodes)&&t.resonanceCodes.some(Boolean)?!0:e==="mane"?!!(String(t.display_name||"").trim()||String(t.score||"").trim()||String(t.related_url||"").trim()||String(t.contact||"").trim()):!!(String(t.rounds??"").trim()!==""||t.resonanceTen||String(t.relatedUrl||"").trim()||String(t.contact||"").trim())}function _i(e){let t=Xa[e];if(!t)return null;try{let a=localStorage.getItem(t);if(!a)return null;let n=JSON.parse(a);return!n||typeof n!="object"?null:n.updatedAt&&Date.now()-Number(n.updatedAt)>Kr?(localStorage.removeItem(t),null):wi(e,n)?n:null}catch{return null}}function ma(e){let t=Xa[e];if(t)try{localStorage.removeItem(t)}catch{}}function ki(e){if(ua(),!(!e||typeof e!="object"))for(let t=0;t<4;t++){let a=String(e.chars?.[t]??"").trim();B.chars[t]=a,B.carries[t]=!!(Ut(a)&&e.carries?.[t]),B.psychubes[t]=String(e.psychubes?.[t]??"").trim(),B.resonanceCodes[t]=String(e.resonanceCodes?.[t]??"").trim()}}function fa(e){if(!e||!e.isConnected)return;let t=e.id==="maneSubmitForm"?"mane":e.id==="fbSubmitForm"?"flashback":"";if(!t)return;let a=new FormData(e),n=t==="mane"?{map_id:String(a.get("map_id")??""),division:String(a.get("division")??""),display_name:String(a.get("display_name")??""),score:String(a.get("score")??""),related_url:String(a.get("related_url")??""),contact:String(a.get("contact")??""),chars:[...B.chars],carries:[...B.carries],psychubes:[...B.psychubes],resonanceCodes:[...B.resonanceCodes],updatedAt:Date.now()}:{nickname:String(a.get("nickname")??""),version:String(a.get("version")??""),stage:String(a.get("stage")??""),group:String(a.get("group")??""),rounds:String(a.get("rounds")??""),resonanceTen:a.has("resonanceTen"),relatedUrl:String(a.get("relatedUrl")??""),contact:String(a.get("contact")??""),chars:[...B.chars],carries:[...B.carries],psychubes:[...B.psychubes],resonanceCodes:[...B.resonanceCodes],updatedAt:Date.now()},o=wi(t,n);try{o?localStorage.setItem(Xa[t],JSON.stringify(n)):localStorage.removeItem(Xa[t])}catch{}let c=e.querySelector("#clearDraftBtn");c&&(c.hidden=!o)}function Ci(){let e=new Map;for(let t=0;t<4;t++)if(t!==Z.slotIndex)for(let a of vt(B.chars[t]))e.set(Y(a),t+1);return e}function Ei(){let e=E(),t=O("#charPickerOverlay");if(!t)return;let a=Z.choices,n=new Set(a.map(Y));t.querySelectorAll("[data-choose-char]").forEach(l=>{let u=n.has(Y(l.dataset.chooseChar));l.classList.toggle("is-selected",u&&l.classList.contains("char-card-option")),l.classList.toggle("active",u&&l.classList.contains("psy-chip")),l.setAttribute("aria-pressed",String(u))});let o=O("#charPickerSelection");if(o)if(!a.length)o.textContent=_("Select an arcanist or flex wildcard","请选择角色或任意位",e);else{let l=a.map(u=>W(u,e)).join(" / ");o.textContent=a.length>1?`${r("charPickerMultiHint",{n:a.length},e)}: ${l}`:l}let c=O("#confirmCharSelection");c&&(c.disabled=a.length===0)}function ba(){let e=E(),t=O("#charPickerGrid");if(!t)return;let a=le(Z.query),n=Ci(),o=Ma.filter(c=>Z.aff!=="all"&&!(c.aff===Z.aff||c.aff==="mineral_star"&&(Z.aff==="mineral"||Z.aff==="star"))||Z.star==="6"&&c.star!==6||Z.star==="5"&&c.star!==5||Z.star==="low"&&c.star>4?!1:a?kt(c.name,a):!0);t.innerHTML=o.length?o.map(c=>{let l=n.get(`char:${c.id}`),u=W(c.name,e),m=Le(c.aff,e),p=l?_(`In Slot ${l}`,`已在 ${l} 号位`,e):`${c.star}★ · ${m}`;return`
          <button type="button" class="char-card-option ${l?"is-used":""}" data-choose-char="${s(c.name)}" ${l?"disabled":""} title="${s(u)} (${c.star}★${l?` · ${p}`:""})">
            ${Gr(c,e)}
            <span class="char-opt-name">${s(u)}</span>
            <span class="char-opt-meta">${s(p)}</span>
          </button>`}).join(""):`<div class="empty-state" style="grid-column:1/-1;padding:12px"><p>${s(r("charPickerEmpty",{},e))}</p></div>`,t.scrollTop=0,O("#charPickerOverlay")?.querySelectorAll("[data-char-aff], [data-char-star]").forEach(c=>{let l=c.dataset.charAff===Z.aff||c.dataset.charStar===Z.star;c.classList.toggle("active",l),c.setAttribute("aria-pressed",String(l))}),Ei()}function on(){let e=E(),t=O("#charPickerRoot");if(!t)return;if(!Z.open){t.innerHTML="";return}let a=B.chars[Z.slotIndex]||"",n=vt(a).some(c=>!pa(c)&&!ae(c))?a:"",o=Z.slotIndex+1;t.innerHTML=`
    <div class="psy-picker-overlay" id="charPickerOverlay">
      <section class="psy-picker-box" role="dialog" aria-modal="true" aria-label="${s(r("charPickerTitle",{n:o},e))}">
        <button type="button" class="modal-close" data-action="close-char-picker" aria-label="${s(r("btnClose",{},e))}">×</button>
        <div class="modal-eyebrow">${s(_(`ARCANIST CODEX · ${Ma.length} ARCANISTS`,`ARCANIST CODEX · 全角色图鉴（共 ${Ma.length} 名）`,e))}</div>
        <h3>${s(r("charPickerTitle",{n:o},e))}</h3>
        <div class="psy-picker-toolbar">
          <div class="psy-picker-filters">
            <div class="psy-chip-group" role="group" aria-label="${s(r("afflatusFilterAria",{},e))}">
              <button type="button" class="psy-chip ${Z.aff==="all"?"active":""}" data-char-aff="all">${s(r("afflatusAll",{},e))}</button>
              ${hi.map(c=>{let l=he[c];return`
                  <button type="button" class="psy-chip has-aff-icon ${Z.aff===c?"active":""}" data-char-aff="${c}">
                    <img src="${s(l.icon)}" alt="" aria-hidden="true" />
                    <span>${s(Le(c,e))}</span>
                  </button>`}).join("")}
            </div>
            <div class="psy-chip-group" role="group" aria-label="${s(r("charPickerAllStars",{},e))}">
              ${[["all",r("charPickerAllStars",{},e)],["6","6★"],["5","5★"],["low",_("≤4★","4★及以下",e)]].map(([c,l])=>`<button type="button" class="psy-chip ${Z.star===c?"active":""}" data-char-star="${c}">${s(l)}</button>`).join("")}
            </div>
          </div>
          <div class="search-input-wrap">
            <img class="search-input-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
            <input id="charPickerSearch" class="filter-input has-icon" type="search" aria-label="${s(r("charPickerSearchPlaceholder",{},e))}" placeholder="${s(r("charPickerSearchPlaceholder",{},e))}" value="${s(Z.query)}" />
          </div>
        </div>
        <div class="psy-chip-group" role="group" aria-label="${s(r("charPickerWildcardHeading",{},e))}">
          ${xa.map(c=>`
            <button type="button" class="psy-chip" data-choose-char="${s(c.cn)}">${s(N(e)?c.en:c.cn)}</button>
          `).join("")}
        </div>
        <div id="charPickerGrid" class="char-picker-grid" style="min-height:0;flex:1 1 auto"></div>
        <div class="char-custom-row" style="align-items:center">
          <small id="charPickerSelection" class="field-hint" role="status" style="flex:1;min-width:0;overflow-wrap:anywhere"></small>
          <button id="confirmCharSelection" type="button" class="copper-btn" data-action="confirm-char-selection">${s(r("charPickerConfirm",{},e))}</button>
        </div>
        <small class="field-hint">${s(r("charPickerSub",{},e))}</small>
        <div class="char-custom-row">
          <input id="charCustomInput" type="text" maxlength="40" aria-label="${s(_("Custom arcanist input","手动填写角色",e))}" placeholder="${s(_("Custom name or flex options separated by /","手动填入角色，备选用 / 隔开",e))}" value="${s(n)}" />
          <button type="button" class="outline-btn" data-action="apply-custom-char">${s(_("Apply","手动填入",e))}</button>
        </div>
      </section>
    </div>`,ba()}function Ur(e){Z.open=!0,Z.slotIndex=e,Z.aff="all",Z.star="all",Z.query="",Z.choices=vt(B.chars[e]),on(),requestAnimationFrame(()=>O("#charPickerSearch")?.focus())}function va(){Z.open=!1,on()}function Vr(e){let t=tn(e),a=Y(t),n=Z.choices;n.some(o=>Y(o)===a)?Z.choices=n.filter(o=>Y(o)!==a):pa(t)?Z.choices=[t]:Z.choices=[...n.filter(o=>!pa(o)),t],Ei()}function ci(e){let t=E(),a=e.map(tn),n=a.join("/");if(!a.length||a.some(m=>!m)||Array.from(n).length>40)throw new Error(r("errSlotNameTooLong",{},t));if(a.length>1&&a.some(pa))throw new Error(_("Wildcard slots must be selected alone.","任意位需单独选择。",t));let o=a.map(Y);if(new Set(o).size!==o.length)throw new Error(_("Please pick distinct flex alternatives.","请选择不同的备选角色。",t));let c=Ci();for(let m of o)if(c.has(m)){let p=W(a[o.indexOf(m)],t);throw new Error(_(`"${p}" is already in Slot ${c.get(m)}.`,`「${p}」已在 ${c.get(m)} 号位。`,t))}let l=Z.slotIndex;if(O("#fbSubmitForm, #fbEditForm")){let m=B.chars.map((p,f)=>f===l?n:p).filter(Boolean);Is(m,t)}B.chars[l]=n,Ut(n)||(B.carries[l]=!1),qe(),va()}function ga(){let e=E(),t=O("#psyPickerGrid");if(!t)return;let a=te.query,n=ut.filter(o=>te.star!=="all"&&String(o.star)!==te.star||te.tag!=="全部"&&!o.tags.includes(te.tag)?!1:Gn(o,a));t.innerHTML=n.length?n.map(o=>{let l=Pe(B.psychubes[te.slotIndex])?.id===o.id||B.psychubes[te.slotIndex]===o.name,u=Ee(o,e),m=ft(o,e);return`
          <button type="button" class="psy-card-option ${l?"is-selected":""}" data-choose-psy="${s(o.name)}" title="${s(u)} (${o.star}★ · ${s(m)} · v${s(o.version)})">
            ${nn(o.id,"in-picker",e)}
            <span class="psy-opt-name">${s(u)}</span>
            <span class="psy-opt-meta">${o.star}★ · ${s(m)}</span>
          </button>`}).join(""):`<div class="empty-state" style="grid-column:1/-1;padding:28px 12px"><p>${s(r("psyPickerEmpty",{},e))}</p></div>`,t.scrollTop=0,O("#psyPickerOverlay")?.querySelectorAll("[data-psy-star], [data-psy-tag]").forEach(o=>{let c=o.dataset.psyStar===te.star||o.dataset.psyTag===te.tag;o.classList.toggle("active",c),o.setAttribute("aria-pressed",String(c))})}function ln(){let e=E(),t=O("#psyPickerRoot");if(!t)return;if(!te.open){t.innerHTML="";return}let a=te.slotIndex+1,n=te.charName?W(te.charName,e):"",o=n?`${r("psyPickerTitle",{n:a},e)} · ${n}`:r("psyPickerTitle",{n:a},e);t.innerHTML=`
    <div class="psy-picker-overlay" id="psyPickerOverlay">
      <section class="psy-picker-box" role="dialog" aria-modal="true" aria-label="${s(o)}">
        <button type="button" class="modal-close" data-action="close-psy-picker" aria-label="${s(r("btnClose",{},e))}">×</button>
        <div class="modal-eyebrow">${s(_(`PSYCHUBE CODEX · ${ut.length} PSYCHUBES`,`PSYCHUBE CODEX · 官方心相图鉴（共 ${ut.length} 张）`,e))}</div>
        <h3>${s(o)}</h3>
        <div class="psy-picker-toolbar">
          <div class="psy-picker-filters">
            <div class="psy-chip-group" role="group" aria-label="${s(r("charPickerAllStars",{},e))}">
              ${[["all",r("charPickerAllStars",{},e)],["6","6★"],["5","5★"],["4","4★"]].map(([c,l])=>`<button type="button" class="psy-chip ${te.star===c?"active":""}" data-psy-star="${c}">${s(l)}</button>`).join("")}
            </div>
            <div class="psy-chip-group" role="group" aria-label="${s(_("Filter by Psychube tag","按定位系别筛选心相",e))}">
              ${As.map(c=>`<button type="button" class="psy-chip ${te.tag===c.key?"active":""}" data-psy-tag="${s(c.key)}">${s(Ms(c.key,e))}</button>`).join("")}
            </div>
          </div>
          <div class="search-input-wrap">
            <img class="search-input-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
            <input id="psyPickerSearch" class="filter-input has-icon" type="search" aria-label="${s(r("psyPickerSearchPlaceholder",{},e))}" placeholder="${s(r("psyPickerSearchPlaceholder",{},e))}" value="${s(te.query)}" />
          </div>
        </div>
        <div id="psyPickerGrid" class="psy-picker-grid"></div>
      </section>
    </div>`,ga()}function Wr(e){te.open=!0,te.slotIndex=e,te.charName=String(B.chars[e]||"").trim(),te.star="all",te.tag="全部",te.query="",ln(),requestAnimationFrame(()=>O("#psyPickerSearch")?.focus())}function ha(){te.open=!1,ln()}function Qa(){return globalThis.crypto?.randomUUID?crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function le(e){return String(e??"").normalize("NFKC").trim().toLowerCase()}function ue(e){return String(e??"").split(/[/／、]/).map(t=>t.trim()).filter(Boolean)}function qr(e){return String(e??"").split(/[、，,;；\n]+/).map(t=>t.trim()).filter(Boolean)}function $a(e){let t=String(e??"").trim();if(!t)return"";let a;try{a=new URL(t)}catch{throw new Error(r("errUrlInvalid"))}if(!["http:","https:"].includes(a.protocol)||a.username||a.password||/[\s\\]/u.test(t)||a.href.length>2048)throw new Error(r("errUrlInvalid"));return a.href}function Sa(e,t=r("relatedLink")){try{let a=$a(e);return a?`<a class="text-link-btn" href="${s(a)}" target="_blank" rel="noopener noreferrer ugc">${s(t)}</a>`:""}catch{return""}}function De(e,t){return e.map(([a,n])=>`<option value="${s(a)}"${a===t?" selected":""}>${s(n)}</option>`).join("")}function Q(e){clearTimeout(oi);let t=O("#toast");t&&(t.textContent=e,t.classList.add("visible"),oi=setTimeout(()=>t.classList.remove("visible"),3800))}async function Ua(e){let t=String(e??"");if(navigator.clipboard?.writeText)try{await navigator.clipboard.writeText(t);return}catch{}let a=document.createElement("textarea");a.value=t,a.setAttribute("readonly",""),a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();let n=document.execCommand("copy");if(a.remove(),!n)throw new Error(r("toastCopyFailed"))}function ye(e,t=!1){O("#modalRoot").innerHTML=`
    <div class="modal-overlay" id="modalOverlay">
      <section class="modal-box ${t?"wide":""}" role="dialog" aria-modal="true">
        <button type="button" class="modal-close" data-action="close-modal" aria-label="${s(r("btnClose"))}">×</button>
        ${e}
      </section>
    </div>`}var ca="";function wa(e,t=E()){return N(t)?e==="fb-board"?`
      <div class="global-server-notice is-warning" role="note">
        <div class="global-server-notice-body">
          <span class="global-server-notice-tag">${s(r("globalFbNoticeTag",{},t))}</span>
          <p>${s(r("globalFbBoardNotice",{},t))}</p>
        </div>
        <button type="button" class="outline-btn global-server-notice-cta" data-action="switch-to-mane">${s(r("globalFbBoardCta",{},t))}</button>
      </div>`:e==="fb-submit"?`
      <div class="global-server-notice is-warning in-modal" role="note">
        <div class="global-server-notice-body">
          <span class="global-server-notice-tag">${s(r("globalFbNoticeTag",{},t))}</span>
          <p>${s(r("globalFbSubmitNotice",{},t))}</p>
        </div>
        <button type="button" class="outline-btn global-server-notice-cta" data-action="switch-to-mane-submit">${s(r("globalFbSubmitCta",{},t))}</button>
      </div>`:`
    <div class="global-server-notice is-welcome${e==="mane-welcome"?" in-modal":""}" role="note">
      <div class="global-server-notice-body">
        <span class="global-server-notice-tag">${s(r("globalManeNoticeTag",{},t))}</span>
        <p>${s(r("globalManeSubmitNotice",{},t))}</p>
      </div>
    </div>`:""}function jt(e){ca&&(URL.revokeObjectURL(ca),ca=""),e&&(e.innerHTML="",e.hidden=!0)}function cn(e,t,a=""){if(!e||!t)return;let n=e.querySelector(".proof-upload-meta");if(!n)return;let o=_("Click image to zoom","点击图片可放大"),c=We(t.size);n.textContent=`${t.name} · ${c}${a?` · ${a}`:""} (${o})`}function Ai(e,t,a=""){jt(e);let n=ns(t);if(!e||!t||!n||t.size>ss)return;ca=URL.createObjectURL(t);let o=_("Click image to zoom","点击图片可放大");e.innerHTML=`<img src="${s(ca)}" alt="${s(_("Screenshot preview","已选截图预览"))}" title="${s(o)}" /><span class="proof-upload-meta"></span>`,cn(e,t,a),e.hidden=!1}function Yr(e,t=_("Screenshot zoom preview","截图放大预览")){if(!e)return;es();let a=document.createElement("div");a.id="proofLightboxOverlay",a.className="proof-lightbox-overlay",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.innerHTML=`<button type="button" class="proof-lightbox-close" data-action="close-lightbox" aria-label="${s(r("btnClose"))}">×</button><img src="${s(e)}" alt="${s(t)}" />`,a.addEventListener("click",n=>{(n.target===a||n.target.closest('[data-action="close-lightbox"]'))&&es()}),document.body.append(a)}function es(){O("#proofLightboxOverlay")?.remove()}function xe(){i.activeDossierModal=null,es(),jt(),va(),ha(),O("#modalRoot").innerHTML="",rs()}function Mi(e){return new Promise((t,a)=>{if(!e?.size){a(new Error(_("Screenshot file is empty.","截图文件为空。")));return}let n=new FileReader;n.onerror=()=>a(new Error(_("Failed to read screenshot file.","截图读取失败。"))),n.onload=()=>{let o=new Image;o.onload=()=>t(o),o.onerror=()=>a(new Error(_("Screenshot could not be decoded. Please check the image file.","截图无法解码，请检查图片是否损坏。"))),o.src=n.result},n.readAsDataURL(e)})}async function X(e){let t=await e,{data:a,error:n,status:o}=t||{};if(n){if(o&&!n.status)try{n.status=o}catch{}throw n}return a}function Zr(e){let t=Number(e?.status??e?.statusCode??0);if(t>=400&&t<500&&t!==429&&t!==408)return!1;let a=String(e?.code||"");if(a&&(/^(22|23|42)/.test(a)||a==="PGRST116"||a==="PGRST301"))return!1;if(t>=500||t===429||t===408||t===0)return!0;let n=String(e?.message||"");return/fetch|network|timeout|500|502|503|504|temporarily|gateway/i.test(n)}async function Bt(e,t=2,a=450){let n;for(let o=0;o<=t;o++)try{return await e()}catch(c){if(n=c,o>=t||!Zr(c))throw c;await new Promise(l=>setTimeout(l,a*(o+1)))}throw n}async function Jr(e,t,a="*",n=null){let o=[];for(let c=0;;c+=500){let l=await Bt(()=>{let u=H.from(e).select(a);n&&(u=n(u));for(let m of t)u=u.order(m);return X(u.range(c,c+499))});if(o.push(...l||[]),!l||l.length<500)return o}}function Je(e,t){let a=BigInt(e.score||0),n=BigInt(t.score||0);return a!==n?n>a?1:-1:Date.parse(e.created_at)-Date.parse(t.created_at)||String(e.id).localeCompare(String(t.id))}function ot(e,t){return Number(e.rounds)-Number(t.rounds)||Date.parse(e.created_at)-Date.parse(t.created_at)||String(e.id).localeCompare(String(t.id))}var xi="r1999-live-swr-v1",Xr=1440*60*1e3,Ae={maneCore:!1,maneTotals:!1,maneDaily:!1,fbCore:!1,fbCarries:!1,fbPlayers:!1},it=new Map;function Qr(){try{return Object.keys(localStorage).some(e=>e.startsWith("sb-")&&e.endsWith("-auth-token")&&!!localStorage.getItem(e))}catch{return!1}}function eo(){try{let e=String(location.hash||""),t=String(location.search||"");return/(?:access_token=|refresh_token=|code=|type=magiclink|type=recovery)/i.test(`${e}&${t}`)}catch{return!1}}async function Ft(e){let t=window.LEADERBOARD_CONFIG;if(!t?.supabaseUrl||!t?.supabaseAnonKey)throw new Error(_("Missing Supabase configuration in config.js.","缺少 config.js 后端配置。"));let a=t.supabaseUrl.replace(/\/+$/,""),n=await fetch(`${a}/rest/v1/${e}`,{headers:{apikey:t.supabaseAnonKey,Authorization:`Bearer ${t.supabaseAnonKey}`,Accept:"application/json"}}),o=await n.text(),c=null;if(o)try{c=JSON.parse(o)}catch{c=null}if(!n.ok){let l=c&&(c.message||c.error_description||c.error)||`HTTP ${n.status}`,u=new Error(l);throw u.status=n.status,c?.code&&(u.code=c.code),u}return Array.isArray(c)||c&&typeof c=="object"?c:[]}async function Pt(e,t,a="*",n=""){let o=(t||[]).map(m=>m.includes(".")?m:`${m}.asc`).join(","),c=[`select=${encodeURIComponent(a)}`];n&&c.push(n),o&&c.push(`order=${encodeURIComponent(o)}`);let l=c.join("&"),u=[];for(let m=0;;m+=500){let p=await Bt(()=>Ft(`${e}?${l}&offset=${m}&limit=500`));if(u.push(...p||[]),!p||p.length<500)return u}}function to(e){let t=Array.isArray(e?.team)?e.team:[];if(!t.length)return[];if(!!e.source_history_id&&t.length<=1)return[{chars:null,displayTeam:t}];let n=t.map(l=>String(l??"").split(/[\/／]/).map(u=>u.trim()).filter(Boolean)),o=[];return n.forEach((l,u)=>{l.length>1&&o.push(u)}),o.length>1||n.some(l=>l.length===0)?[{chars:null,displayTeam:t}]:(o.length===1?n[o[0]].map(l=>n.map((u,m)=>m===o[0]?l:u[0])):[n.map(l=>l[0])]).map(l=>({chars:l.map(u=>u.normalize("NFKC").trim().toLowerCase()).sort(),displayTeam:l}))}function ao(e,t,a,n){let o=new Map((t||[]).map(d=>[d.id,d.display_name])),c=new Map((a||[]).map(d=>[d.id,d])),l=new Map((n||[]).filter(d=>!d.archived_at).map(d=>[d.id,d])),u=new Map;for(let d of e||[]){let b=c.get(d.stage_id);if(!b)continue;let g=l.get(b.version_id);if(g)for(let y of to(d)){let h=y.chars?`${d.stage_id}::${d.group_code}::C::${JSON.stringify(y.chars)}`:`${d.stage_id}::${d.group_code}::L::${d.team_key||""}`,v={row:d,stage:b,version:g,chars:y.chars,charSet:y.chars?new Set(y.chars):null,displayTeam:y.displayTeam},S=u.get(h);(!S||ot(v.row,S.row)<0)&&u.set(h,v)}}let m=new Map;for(let d of u.values()){let b=`${d.row.stage_id}::${d.row.group_code}`;m.has(b)||m.set(b,[]),m.get(b).push(d)}let p=new Map;for(let d of m.values())for(let b of d){if(b.chars&&b.row.group_code!=="max"&&d.some(h=>h.chars&&h.chars.length<b.chars.length&&h.chars.every(v=>b.charSet.has(v))))continue;let g=p.get(b.row.id);g?b.displayTeam.forEach((y,h)=>{g.slotSets[h]&&g.slotSets[h].add(y)}):(g={row:b.row,stage:b.stage,version:b.version,slotSets:b.displayTeam.map(y=>new Set([y]))},p.set(b.row.id,g))}let f=[];for(let d of p.values()){let b=d.row;f.push({id:b.id,player_id:b.player_id,stage_id:b.stage_id,group_code:b.group_code,team:d.slotSets.map(g=>[...g].sort().join("/")),team_key:b.team_key,carry_name:b.carry_name,rounds:b.rounds,created_at:b.created_at,display_name:b.credited_player||o.get(b.player_id)||"",stage_no:d.stage.stage_no,stage_name:d.stage.name,version_id:d.stage.version_id,version_name:d.version.label||d.version.code||"",related_url:b.related_url||null,resonance_ten:b.resonance_ten,team_psychubes:b.team_psychubes||null,team_resonance_codes:b.team_resonance_codes||null})}return f}function Di(e,t){let a=new Map((t||[]).map(o=>[o.id,o])),n=new Map;for(let o of e||[]){let c=a.get(o.stage_id)?.challenge_id||o.stage_id,l=o.version_id||a.get(o.stage_id)?.version_id||null;for(let u of ue(o.carry_name)){let m=l?[l,null]:[null];for(let p of m){let f=`${p||"ALL"}\0${u}`,d=n.get(f);d||(d={version_id:p,carry_name:u,challenges:new Set},n.set(f,d)),d.challenges.add(c)}}}return[...n.values()].map(({version_id:o,carry_name:c,challenges:l})=>({version_id:o,carry_name:c,challenge_count:l.size}))}function so(){try{let e=localStorage.getItem(xi);if(!e)return!1;let t=JSON.parse(e);return!t||!Number.isFinite(t.ts)||Date.now()-t.ts>Xr?!1:(Array.isArray(t.maneMaps)&&t.maneMaps.length&&(i.maneMaps=t.maneMaps),Array.isArray(t.maneScores)&&t.maneScores.length&&(i.maneScores=t.maneScores),Array.isArray(t.fbVersions)&&t.fbVersions.length&&(i.fbVersions=t.fbVersions),Array.isArray(t.fbStages)&&t.fbStages.length&&(i.fbStages=t.fbStages),Array.isArray(t.fbRecords)&&t.fbRecords.length&&(i.fbRecords=t.fbRecords,i.fbCarries=Di(i.fbRecords,i.fbStages),i.fbPlayers=[]),Array.isArray(t.fbArchives)&&(i.fbArchives=t.fbArchives),Ja(),i.mode==="flashback"?i.fbRecords.length>0:i.maneScores.length>0)}catch{return!1}}function di(){try{let e={ts:Date.now(),maneMaps:i.maneMaps,maneScores:i.maneScores,fbVersions:i.fbVersions,fbStages:i.fbStages,fbRecords:i.fbRecords,fbArchives:i.fbArchives};localStorage.setItem(xi,JSON.stringify(e))}catch{}}function Fe(e=i.maneSection){return i.maneMaps.filter(t=>t.section===e)}function gt(e){return!!e&&(!e.opens_at||Date.parse(e.opens_at)<=Date.now())}function Ot(e){return!!e&&(!e.opens_at||Date.parse(e.opens_at)<=Date.now())}function Te(e){return i.fbStages.filter(t=>t.version_id===e).sort((t,a)=>t.stage_no-a.stage_no)}function no(e){return i.fbStages.filter(t=>t.challenge_id===e.challenge_id).length}function Ti(){let e=(location.hash||"").replace(/^#/,"");if(!e)return;let[t,a=""]=e.split("?"),[n,o]=t.split("/"),c=new URLSearchParams(a),l=c.get("rec");if(n==="mane"){if(i.mode="mane",["scores","totals","daily","players","rules"].includes(o)&&(i.manePage=o),i.manePage==="daily"){let u=c.get("date");i.maneDaily.date=u&&/^\d{4}-\d{2}-\d{2}$/.test(u)?u:"";let m=c.get("div");i.maneDaily.division=m==="zero"||m==="max"?m:"",i.maneDaily.map=c.get("map")||""}else if(i.manePage==="players"){let u=c.get("scope");["all","new","rerun"].includes(u)&&(i.manePlayerScope=u);let m=c.get("div");["all","zero","max"].includes(m)&&(i.manePlayerDiv=m)}else{let u=c.get("sec");(u==="new"||u==="rerun")&&(i.maneSection=u);let m=c.get("div");(m==="zero"||m==="max")&&(i.maneDivision=m);let p=c.get("map");p&&(i.maneMapId=p)}i.maneMechOpen=c.get("mech")==="1",l?(i.highlightRecordId=`mane-${l}`,Ye=`mane-${l}`):i.highlightRecordId=""}else if(n==="flashback"){i.mode="flashback",["leaderboard","carries","players","rules"].includes(o)&&(i.fbPage=o);let u=c.get("ver");u&&(i.fbVersionId=u);let m=c.get("stage");m&&(i.fbStageId=m);let p=c.get("grp");(p==="zero"||p==="max")&&(i.fbGroup=p);let f=c.get("scope");(f==="period"||f==="all")&&(i.fbCarryScope=f);let d=c.get("metric");(d==="appearance_count"||d==="challenge_count")&&(i.fbCarryMetric=d),i.fbResonanceOnly=!l&&i.fbGroup==="zero"&&c.get("res10")==="1",i.fbMechOpen=c.get("mech")==="1",l?(i.highlightRecordId=`fb-${l}`,Ye=`fb-${l}`):i.highlightRecordId=""}}function io(){if(i.loading&&!i.maneMaps.length&&!i.fbVersions.length)return;let e=i.mode==="mane"?i.manePage:i.fbPage,t=new URLSearchParams;i.mode==="mane"?e==="scores"?(t.set("sec",i.maneSection),i.maneMapId&&t.set("map",i.maneMapId),t.set("div",i.maneDivision),i.maneMechOpen&&t.set("mech","1"),i.highlightRecordId.startsWith("mane-")&&t.set("rec",i.highlightRecordId.slice(5))):e==="totals"?(t.set("sec",i.maneSection),t.set("div",i.maneDivision)):e==="daily"?(i.maneDaily.date&&t.set("date",i.maneDaily.date),i.maneDaily.division&&t.set("div",i.maneDaily.division),i.maneDaily.map&&t.set("map",i.maneDaily.map)):e==="players"&&(i.manePlayerScope!=="all"&&t.set("scope",i.manePlayerScope),i.manePlayerDiv!=="all"&&t.set("div",i.manePlayerDiv)):e==="leaderboard"?(i.fbVersionId&&t.set("ver",i.fbVersionId),i.fbStageId&&t.set("stage",i.fbStageId),t.set("grp",i.fbGroup),i.fbGroup==="zero"&&i.fbResonanceOnly&&t.set("res10","1"),i.fbMechOpen&&t.set("mech","1"),i.highlightRecordId.startsWith("fb-")&&t.set("rec",i.highlightRecordId.slice(3))):e==="carries"?(i.fbCarryScope!=="period"&&t.set("scope",i.fbCarryScope),i.fbCarryScope==="period"&&i.fbVersionId&&t.set("ver",i.fbVersionId),i.fbCarryMetric!=="appearance_count"&&t.set("metric",i.fbCarryMetric)):e==="players"&&i.fbVersionId&&t.set("ver",i.fbVersionId);let a=t.toString(),n=`#${i.mode}/${e}${a?`?${a}`:""}`;if(location.hash!==n)try{history.replaceState(null,"",`${location.search||""}${n}`)}catch{}}function ro(e){try{let t=new URL(location.href);t.searchParams.set("lang",e),history.replaceState(null,"",`${t.pathname}${t.search}${t.hash}`)}catch{}}function pi(e){let t=E(),n=`${location.origin&&location.origin!=="null"?location.origin:""}${location.pathname}?lang=${encodeURIComponent(t)}`;if(e.mode==="mane"){if(!e.rank&&e.dailyDate){let l=new URLSearchParams({date:e.dailyDate});return e.division&&l.set("div",e.division),e.mapId&&l.set("map",e.mapId),`${n}#mane/daily?${l.toString()}`}let c=new URLSearchParams({sec:e.section||i.maneSection,map:e.mapId||i.maneMapId,div:e.division||i.maneDivision,rec:String(e.recordId||"")});return`${n}#mane/scores?${c.toString()}`}let o=new URLSearchParams({ver:e.versionId||i.fbVersionId,stage:e.stageId||i.fbStageId,grp:e.group||i.fbGroup,rec:String(e.recordId||"")});return`${n}#flashback/leaderboard?${o.toString()}`}async function Ht(){if(H)return H;let e=window.LEADERBOARD_CONFIG;if(!e?.supabaseUrl||!e?.supabaseAnonKey)throw new Error(_("Missing Supabase configuration in config.js.","缺少 config.js 后端配置。"));let t=await Pr().catch(()=>null),a=t?.createClient||t?.default?.createClient||globalThis.supabase?.createClient;if(typeof a!="function"){let n=["https://fastly.jsdelivr.net/npm/@supabase/supabase-js@2/+esm","https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm","https://esm.sh/@supabase/supabase-js@2"],o=new Function("u","return import(u)"),c;for(let l of n)try{let u=await o(l);if(typeof u?.createClient=="function"){a=u.createClient;break}}catch(u){c=u}if(typeof a!="function")throw c||new Error(_("Failed to initialize Supabase client.","初始化数据库连接失败。"))}return H=a(e.supabaseUrl,e.supabaseAnonKey),li||(li=!0,H.auth.onAuthStateChange((n,o)=>{setTimeout(()=>Gt(o).catch(()=>{}),0)})),H}async function yt(e,{force:t=!1,silentRender:a=!1}={}){if(!t&&Ae[e])return;if(it.has(e))return it.get(e);let n=(async()=>{if(e==="maneCore"){let[o,c]=await Promise.all([Bt(()=>Ft("mane_maps?select=id%2Cname%2Csection%2Cedition%2Cposition%2Copens_at%2Cactive&active=eq.true")),Pt("mane_leaderboard",["id"])]);i.maneMaps=(o||[]).sort((l,u)=>String(u.edition).localeCompare(String(l.edition),"en",{numeric:!0})||l.position-u.position||String(l.name).localeCompare(String(u.name),"zh-CN")),i.maneScores=c||[],Ae.maneCore=!0,Ja(),di(),i.dataSource="live",i.connected=!0,i.errorNotice="",i.loading=!1}else if(e==="maneTotals")i.maneTotals=await Pt("mane_carry_total_leaderboard",["section","edition","division","carry_key"]),Ae.maneTotals=!0;else if(e==="maneDaily")i.maneDailyScores=await Pt("mane_daily_scores",["id"],"id,map_id,division,display_name,carry,team,score,approved_at,related_url"),Ae.maneDaily=!0;else if(e==="fbCore"){let[o,c,l,u,m]=await Promise.all([Bt(()=>Ft("versions?select=id%2Ccode%2Clabel%2Ccreated_at%2Carchived_at%2Copens_at")),Bt(()=>Ft("stages?select=id%2Cversion_id%2Cstage_no%2Cname%2Cchallenge_id")),Bt(()=>Ft("historical_records?select=id%2Cstage_id%2Cgroup_code%2Cdisplay_order%2Ccarry_names%2Clineup_label%2Ccredited_player")),Pt("submissions",["id"],"id,player_id,credited_profile_id,credited_player,source_history_id,stage_id,group_code,team,team_key,carry_name,rounds,created_at,related_url,resonance_ten,team_psychubes,team_resonance_codes","status=eq.approved&archived_at=is.null"),Pt("profiles",["id"],"id,display_name")]),p=(o||[]).filter(d=>!d.archived_at);i.fbVersions=p.sort((d,b)=>String(b.code).localeCompare(String(d.code),"en",{numeric:!0})||Date.parse(b.created_at)-Date.parse(d.created_at)),i.fbStages=c||[],i.fbArchives=l||[];let f=new Map((m||[]).map(d=>[d.id,d.display_name]));i.fbApprovedRecords=(u||[]).map(d=>({...d,display_name:d.credited_player||f.get(d.credited_profile_id||d.player_id)||""})),i.fbRecords=ao(u,m,i.fbStages,o),i.fbCarries=Di(i.fbRecords,i.fbStages),i.fbPlayers=[],Ae.fbCore=!0,Ae.fbCarries=!0,Ae.fbPlayers=!0,Ja(),di(),i.dataSource="live",i.connected=!0,i.errorNotice="",i.loading=!1}})().finally(()=>{it.delete(e)});it.set(e,n),await n,a||K()}function Li(){if(i.mode==="flashback")return["fbCore"];let e=["maneCore"];return i.manePage==="totals"?e.push("maneTotals"):i.manePage==="daily"&&e.push("maneDaily"),e}async function oa({force:e=!1}={}){let t=window.LEADERBOARD_CONFIG;if(!t?.supabaseUrl||!t?.supabaseAnonKey||pe()&&i.dataSource==="offline")return;let a=Li().filter(n=>e||!Ae[n]&&!it.has(n));if(a.length)try{await Promise.all(a.map(n=>yt(n,{force:e})))}catch(n){console.warn("View slice load failed:",n)}}async function Ri({silent:e=!1,force:t=!0}={}){if(!i.syncingLive){i.syncingLive=!0,ls();try{await ht({keepOfflineOnFail:!0,force:t}),i.dataSource==="live"&&!e&&Q(r("offlineSyncOk"))}catch(a){console.warn("Live sync failed:",a),!i.maneMaps.length&&!i.fbStages.length&&(await Nt(),Ze()),pe()?(i.dataSource="offline",i.connected=!0,i.errorNotice=""):!i.maneScores.length&&!i.fbRecords.length&&(i.dataSource="disconnected",i.connected=!1,i.errorNotice=r("offlineSyncFail")),i.loading=!1,e||Q(r("offlineSyncFail"))}finally{i.syncingLive=!1,K()}}}async function ht({keepOfflineOnFail:e=!1,force:t=!0}={}){if(pe()&&i.dataSource==="offline"&&!H){await Nt(),Ze(),K();return}await qa;let a=[...rt];rt.clear();let n=i.mode==="flashback"?i.fbRecords.length>0:i.maneScores.length>0;n||(i.loading=!0),ls();try{let o=Li();await Promise.all(o.map(c=>yt(c,{force:t,silentRender:!0}))),i.dataSource="live",i.connected=!0,i.errorNotice="",i.loading=!1,K()}catch(o){if(a.forEach(c=>{rt.add(c)}),console.error(o),!i.maneMaps.length&&!i.fbStages.length&&(await Nt(),Ze()),pe()&&e)throw i.dataSource="offline",i.connected=!0,i.errorNotice="",o;if(n||(i.dataSource="disconnected",i.connected=!1,i.errorNotice=r("offlineSyncFail")),e)throw o}finally{i.loading=!1,K(),i.connected&&i.dataSource==="live"&&rs()}}var rt=new Set,qa=null;function rs(){if(i.dataSource!=="live"||qa||!rt.size||i.loading||O("#modalOverlay"))return;let e=[...rt];rt.clear();let t=e.map(async a=>{if(a==="mane"){Ae.maneCore=!1;let n=["maneCore"];(Ae.maneTotals||i.manePage==="totals")&&n.push("maneTotals"),(Ae.maneDaily||i.manePage==="daily")&&n.push("maneDaily"),await Promise.all(n.map(o=>yt(o,{force:!0,silentRender:!0})))}else Ae.fbCore=!1,Ae.fbCarries=!1,Ae.fbPlayers=!1,await yt("fbCore",{force:!0,silentRender:!0})});qa=Promise.allSettled(t).then(a=>{let n=!1;for(let[o,c]of a.entries())c.status!=="fulfilled"&&(rt.add(e[o]),n=!0,console.error(c.reason));qa=null,a.some(o=>o.status==="fulfilled")&&K(),n||rs()})}async function Gt(e){if(H){try{let t=e;if(t===void 0&&(t=(await X(H.auth.getSession())).session),i.session=t||null,i.user=t?.user||null,i.profile=null,i.isAdmin=!1,i.user){let[a,n]=await Promise.all([H.from("profiles").select("id,display_name").eq("id",i.user.id).maybeSingle(),H.rpc("is_admin")]);a.error||(i.profile=a.data||null),n.error||(i.isAdmin=!!n.data)}}catch(t){console.error(t)}ls()}}function Kt(e,t,a=""){return`
    <div class="ig-heading">
      <span class="ig-heading-left">
        <span class="ig-tri" aria-hidden="true">▶</span>
        <span class="ig-cn">${s(e)}</span>
        <span class="ig-bar" aria-hidden="true"></span>
        <span class="ig-en">${s(t)}</span>
      </span>
      ${a?`<span class="ig-right">${s(a)}</span>`:""}
    </div>`}function dn(e){return Array.isArray(e)&&e.length===1&&!ae(e[0])&&(/[+/／]/.test(e[0])||e[0].length>=4)}function Pi(e,t){if(!t)return!0;let a=Xt(e);return a===t||a==="mineral_star"&&(t==="mineral"||t==="star")}function os(e,t,a,n=E()){let o=N(n)?"en":"zh-CN",c=new Map;for(let l of e){let u=t==="member"?Ct(l.team,a(l)):ue(a(l)),m=new Set;for(let p of u){if(!ae(p)&&t==="member")continue;let f=Y(p);if(!f||m.has(f))continue;m.add(f);let d=W(p,n),b=ae(p),g=c.get(f);g?g.count+=1:c.set(f,{label:d,count:1,portrait:b?.portrait||"",char:b})}}return[...c.entries()].sort((l,u)=>u[1].count-l[1].count||l[1].label.localeCompare(u[1].label,o))}function Ii(e,t,a,n,o=E()){let c=os(e,"carry",t,o).slice(0,4);return c.length?`
    <div class="sidebar-meta-widget">
      ${Kt(r("headingTopCarries",{},o),r("headingTopCarriesEn",{},o),_("RUNS","出场次数",o))}
      <div class="meta-carry-list">
        ${c.map(([l,u])=>{let m=a===l,p=N(o)?u.count===1?"1 run":`${u.count} runs`:`${u.count} 次`;return`
            <button type="button" class="meta-carry-row ${m?"active":""}" data-meta-carry="${s(l)}" data-meta-mode="${s(n)}" title="${s(u.label)} · ${s(ie(u.count,o))}">
              <span class="meta-carry-avatar">
                ${u.portrait?`<img src="${s(u.portrait)}" alt="${s(u.label)}" loading="lazy" decoding="async" />`:`<span class="char-slot-mono">${s(et(u.label))}</span>`}
              </span>
              <span class="meta-carry-info">
                <span class="meta-carry-top">
                  <span class="meta-carry-name">${s(u.label)}</span>
                  <span class="meta-carry-count">${s(p)}</span>
                </span>
              </span>
            </button>`}).join("")}
      </div>
    </div>`:`
      <div class="sidebar-meta-widget">
        ${Kt(r("headingTopCarries",{},o),r("headingTopCarriesEn",{},o),_("RUNS","出场次数",o))}
        <p class="sidebar-note" style="margin:0">${s(r("topCarriesEmpty",{},o))}</p>
      </div>`}function Bi(e,t,a=E()){return`
    <div class="aff-filter-row" role="group" aria-label="${s(r("afflatusFilterAria",{},a))}">
      ${hi.map(n=>{let o=he[n],c=Le(n,a),l=e===n;return`
          <button type="button" class="aff-filter-btn ${l?"active":""}" ${t}="${n}" aria-pressed="${l}" title="${s(r("afflatusOnlyTitle",{aff:c},a))}">
            <img src="${s(o.icon)}" alt="" aria-hidden="true" />
            <span>${s(c)}</span>
          </button>`}).join("")}
    </div>`}function oo(e,t=E()){let a=String(e??"").trim();if(!a)return"";let n=Pe(a),o=Ee(n||a,t),c=`data-open-psy="${s(n?n.id:a)}" role="button" tabindex="0"`;if(!n)return`
      <div class="slot-psy-dock is-clickable" ${c} aria-label="${s(o)}">
        <span class="slot-psy-frame"><span>✦</span></span>
        <span class="slot-psy-tooltip">${s(o)}</span>
      </div>`;let l=ft(n,t);return`
    <div class="slot-psy-dock is-clickable" ${c} aria-label="${s(o)}">
      <span class="slot-psy-frame">
        <img class="slot-psy-bg" src="${s(sa(n.star))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <img class="slot-psy-icon" src="${s(mt(n.id))}" alt="${s(o)}" loading="lazy" decoding="async" />
      </span>
      <span class="slot-psy-tooltip">${s(o)} · ${n.star}★ ${s(l)}</span>
    </div>`}function pn(e,t,a=[],n=E()){let o=Ve(e,t);if(!o.length)return"";if(o.length===1&&o[0].type==="legacy")return`<div class="legacy-team-ribbon"><small>${s(r("legacyTeamLabel",{},n))}</small><span>${s(o[0].raw)}</span></div>`;let c=new Set(ue(t).map(Y)),l=Array.isArray(a)?a:[],u=N(n)?"MAIN":"主C";return`<div class="formation-strip">${o.map((m,p)=>{let f=oo(l[p],n);if(m.type==="flex"){let P=m.chars.slice(0,4),F=P.length<=2?"cols-2":P.length===3?"cols-3":"cols-4",L=La(m,n);return`
        <div class="formation-unit">
          <div class="formation-slot is-flex has-portrait" title="${s(L.title)}">
            <div class="slot-flex-collage ${F}">
              ${P.map(G=>`<img src="${s(G.portrait)}" alt="${s(W(G.name,n))}" loading="lazy" decoding="async" />`).join("")}
            </div>
            <div class="slot-vignette" aria-hidden="true"></div>
            <span class="slot-flex-tag">${s(L.tag)}</span>
            <div class="slot-namebar">${s(L.label)}</div>
          </div>
          ${f}
        </div>`}if(m.type==="wild"){let P=Ra(m,n);return`
        <div class="formation-unit">
          <div class="formation-slot is-wild" title="${s(P.title)}">
            <img class="slot-card-bg" src="./assets/uttu/bg_kapaidi.png" alt="" aria-hidden="true" loading="lazy" decoding="async" />
            <div class="slot-wild-body" aria-hidden="true">
              <span class="slot-wild-glyph">✦</span>
              <span class="slot-wild-sub">${s(P.sub)}</span>
            </div>
            <div class="slot-namebar">${s(P.label)}</div>
          </div>
          ${f}
        </div>`}let d=m.raw||"",b=m.char||ae(d),g=b?W(b.name,n):W(d,n),y=b?.aff||Xt(d),h=he[y]||he.unknown,v=Le(y,n),S=c.has(b?`char:${b.id}`:Y(d)),C=et(g),w=!!b?.portrait,M=At(b?.star||6),$=h.icon?`<img class="slot-aff-img" src="${s(h.icon)}" alt="${s(v)}" loading="lazy" decoding="async" />`:`<span class="slot-ribbon" style="background:${h.ribbon}" aria-label="${s(v)}">${Ba(y)}</span>`,k=[g,y!=="unknown"?v:"",b?.star?`${b.star}★`:"",S?r("mainDpsLabel",{},n):""].filter(Boolean).join(" · ");return`
      <div class="formation-unit">
        <div class="formation-slot is-clickable ${S?"is-carry":""} ${w?"has-portrait":""}" data-open-char="${s(b?b.name:d)}" role="button" tabindex="0" title="${s(k)}">
          <img class="slot-card-bg" src="./assets/uttu/bg_kapaidi.png" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <div class="slot-center" aria-hidden="true">
            ${Tn()}
            <span class="slot-monogram">${s(C)}</span>
          </div>
          ${w?`<img class="slot-portrait" src="${s(b.portrait)}" alt="${s(g)}" loading="lazy" decoding="async" onerror="this.closest('.formation-slot')?.classList.remove('has-portrait');this.remove()" />`:""}
          <img class="slot-rarity-layer" src="${s(M)}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <div class="slot-vignette" aria-hidden="true"></div>
          ${$}
          ${S?`<span class="slot-carry-tag">${s(u)}</span>`:""}
          <div class="slot-namebar">${s(g)}</div>
        </div>
        ${f}
      </div>`}).join("")}</div>`}function Fi(e,t=E()){let a=ae(e),n=W(e,t),o=a?.aff||Xt(e),c=he[o]||he.unknown,l=Le(o,t);return a?.portrait?`
      <span class="carry-avatar" title="${s(n)} · ${s(l)}">
        <img class="carry-avatar-pic" src="${s(a.portrait)}" alt="${s(n)}" loading="lazy" decoding="async" onerror="this.remove()" />
        <img class="carry-avatar-rar" src="${s(At(a.star||6))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        ${c.icon?`<img class="carry-avatar-aff-img" src="${s(c.icon)}" alt="${s(l)}" loading="lazy" decoding="async" />`:`<span class="carry-avatar-aff" style="background:${c.ribbon}">${Ba(o)}</span>`}
      </span>`:`<span class="inline-aff-dot" style="background:${c.ribbon}">${Ba(o)}</span>`}function Vt(e,t=E()){let a=r("rankAria",{rank:e},t);return e===1||e===2||e===3?`<span class="rank-badge medal r${e} has-official-badge" aria-label="${s(a)}"><img class="rank-badge-img" src="./assets/official/ranking-${e}.png" alt="#${e}" loading="lazy" decoding="async" /></span>`:`<span class="rank-badge" aria-label="${s(a)}">${String(e).padStart(2,"0")}</span>`}function Ys(e,t=E()){let a=Ia(e,t),n=`${a.subGrade||a.grade}${a.tag?` · ${a.tag}`:""}`;return a.img?`
      <span class="grade-badge-wrap ${a.tier}" title="${s(n)}">
        <img class="grade-badge-img" src="${s(a.img)}" alt="${s(a.subGrade||a.grade)}" loading="lazy" decoding="async" />
        ${a.tag?`<span class="grade-mythic-pill">${s(a.tag)}</span>`:""}
      </span>`:`<span class="grade-crest ${a.tier}" title="${s(n)}"><span>${s(a.grade)}</span></span>`}function lo(){let e=new Map(i.maneMaps.map(n=>[n.id,n])),t=null,a=-1n;for(let n of i.maneScores){let o=e.get(n.map_id);if(!o)continue;let c=BigInt(n.score||0);(c>a||c===a&&t&&Je(n,t.rec)<0)&&(a=c,t={rec:n,map:o,score:c})}return t}function co(){let e=new Map(i.fbStages.map(a=>[a.id,a])),t=null;for(let a of i.fbRecords){let n=e.get(a.stage_id);n&&(!t||ot(a,t.rec)<0)&&(t={rec:a,stage:n})}return t}function ls(){let e=E(),t=N(e),a=bs(window.LEADERBOARD_CONFIG?.issueMeta,e);document.body.dataset.mode=i.mode,document.body.dataset.lang=e,document.documentElement.lang=t?"en":"zh-CN",document.title=i.mode==="mane"?r("pageTitleMane",{},e):r("pageTitleFb",{},e);let n=O("#brandHomeLink");n&&n.setAttribute("aria-label",r("brandHomeAria",{},e));let o=O("#brandGlyph");o&&(o.textContent=i.mode==="mane"?r("brandGlyphMane",{},e):r("brandGlyphFb",{},e));let c=O("#brandTitle");c&&(c.textContent=i.mode==="mane"?r("brandTitleMane",{},e):r("brandTitleFb",{},e));let l=O("#brandSub");l&&(l.textContent=r("brandSub",{},e));let u=O("#modeSwitcher");u&&u.setAttribute("aria-label",r("modeSwitcherAria",{},e));let m=O("#modeManeLabel");m&&(m.textContent=r("modeMane",{},e));let p=O("#modeFbLabel");p&&(p.textContent=r("modeFlashback",{},e)),document.querySelectorAll("[data-mode-switch]").forEach(D=>{let U=D.dataset.modeSwitch===i.mode;D.classList.toggle("active",U),D.setAttribute("aria-selected",String(U))}),document.querySelectorAll("[data-set-lang]").forEach(D=>{let U=D.dataset.setLang===e;D.classList.toggle("active",U),D.setAttribute("aria-pressed",String(U))});let f=O("#connectionBadge"),d=O("#connectionText"),b=pe()&&i.dataSource==="offline",g=!b&&!i.connected&&!i.syncingLive&&!i.loading;f&&d&&(f.classList.toggle("is-offline-archive",b&&!i.syncingLive),f.classList.toggle("online",!b&&i.connected&&!i.syncingLive),f.classList.toggle("offline",g),i.syncingLive||i.loading?d.textContent=r("statusSyncing",{},e):b?d.textContent=_(`Offline Archive · v${a.version}`,`离线档案 · v${a.version}`,e):i.connected?d.textContent=r("statusLive",{},e):d.textContent=_("Connection Lost · Retry","实时连接中断 · 请重试",e));let y=O("#syncLiveBtn");y&&(y.hidden=!(b||g),y.disabled=i.syncingLive,y.textContent=i.syncingLive?r("statusSyncing",{},e):`${r("btnSyncLive",{},e)} ↻`);let h=i.connected&&i.maneMaps.some(gt),v=new Set(i.fbVersions.filter(Ot).map(D=>D.id)),S=i.connected&&i.fbStages.some(D=>v.has(D.version_id)),C=O("#submitBtn");if(C){C.disabled=i.mode==="mane"?!h:!S;let D=O("#submitBtnMain"),U=O("#submitBtnSub");D&&(D.innerHTML=t?'+ Submit<span class="cta-ext"> Record</span>':'＋ 投稿<span class="cta-ext">成绩</span>'),U&&(U.textContent=i.mode==="mane"?r("ctaSubMane",{},e):r("ctaSubFb",{},e))}let w=O("#adminCenterBtn");w&&(w.hidden=!i.isAdmin,w.innerHTML=`<span class="acc-full">${s(r("btnAdmin",{},e))}</span><span class="acc-short">${s(r("btnAdminShort",{},e))}</span>`);let M=O("#mySubmissionsBtn");M&&(M.innerHTML=`<span class="acc-full">${s(r("btnMySubmissions",{},e))}</span><span class="acc-short">${s(r("btnMySubmissionsShort",{},e))}</span>`);let $=O("#accountBtn");if($){let D=r("btnAdminLogin",{},e),U=r("btnAdminLoginShort",{},e);i.isAdmin?(D=r("accountAdmin",{},e),U=r("accountAdminShort",{},e)):i.profile?.display_name?(D=i.profile.display_name,U=i.profile.display_name.slice(0,6)):i.user&&!i.user.is_anonymous&&(D=r("accountUser",{},e),U=r("accountUserShort",{},e)),$.innerHTML=`<span class="acc-full">${s(D)}</span><span class="acc-short">${s(U)}</span>`}let k=O("#subnavBar");k&&k.setAttribute("aria-label",r("subnavAria",{},e));let P=i.mode==="mane"?[["scores",r("navScores",{},e)],["daily",r("navDaily",{},e)],["totals",r("navTotals",{},e)],["players",r("navPlayers",{},e)],["rules",r("navRules",{},e)]]:[["leaderboard",r("navFbLeaderboard",{},e)],["carries",r("navFbCarries",{},e)],["players",r("navFbPlayers",{},e)],["rules",r("navFbRules",{},e)]],F=i.mode==="mane"?i.manePage:i.fbPage,L=P.map(([D,U])=>`<button type="button" class="subnav-tab ${D===F?"active":""}" data-subpage="${D}">${s(U)}</button>`).join(""),G=i.mode==="mane"?r("subnavMetaMane",{},e):r("subnavMetaFb",{},e),T=O("#subnavTabs"),R=O("#subnavMeta");T?(T.innerHTML=L,R&&(R.textContent=G)):O("#subnav").innerHTML=`
      <div class="subnav-tabs" id="subnavTabs">${L}</div>
      <div class="subnav-right" id="subnavRight"><span class="subnav-meta" id="subnavMeta">${s(G)}</span></div>`;let I=O("#globalNotice");I&&(i.errorNotice?(I.hidden=!1,I.classList.add("is-error"),I.innerHTML=`<span>${s(i.errorNotice)}</span><button type="button" class="outline-btn" data-action="sync-live">${s(r("btnReconnect",{},e))}</button>`):(I.hidden=!0,I.classList.remove("is-error"),I.innerHTML=""));let A=O("#siteFooter");if(A){let D=t?"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin":"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",U=t?"https://reverse1999.fandom.com/wiki/Focused_Flashback":"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",J=t?"Reverse: 1999 Wiki · Mane's Bulletin ↗":r("footerWikiMane",{},e),re=t?"Reverse: 1999 Wiki · Focused Flashback ↗":r("footerWikiFb",{},e),ne=t?'Curator: <span class="is-player-name">幻化凌风</span> (<a href="https://space.bilibili.com/266889606" target="_blank" rel="noopener noreferrer">Bilibili ↗</a>) · Moderators: <span class="is-player-name">寻屿</span>, <span class="is-player-name">莳雨枫椛</span>, <span class="is-player-name">偶尔出现的神秘猫猫头</span>, <span class="is-player-name">椋-喵</span>':'社区榜单站长：幻化凌风（<a href="https://space.bilibili.com/266889606" target="_blank" rel="noopener noreferrer">哔哩哔哩主页 ↗</a>）· 管理员：寻屿、莳雨枫椛、偶尔出现的神秘猫猫头、椋-喵';A.innerHTML=`
      <div class="footer-inner">
        <div class="footer-col">
          <div class="footer-brand">
            <strong>${s(r("footerBrandTitle",{},e))}</strong>
            <span>${s(r("footerBrandSub",{},e))}</span>
          </div>
          <p class="footer-credits">${ne}</p>
        </div>
        <div class="footer-col footer-links">
          <div class="footer-ref-links">
            <a href="${s(D)}" target="_blank" rel="noopener noreferrer">${s(J)}</a>
            <a href="${s(U)}" target="_blank" rel="noopener noreferrer">${s(re)}</a>
          </div>
          <p class="footer-disclaimer">${s(r("footerDisclaimer",{},e))}</p>
        </div>
      </div>`}}function po(){let e=E(),t=bs(window.LEADERBOARD_CONFIG?.issueMeta,e);if(i.mode==="mane"){let a=Fe("new"),n=Fe("rerun"),o=new Set(i.maneScores.map(p=>le(p.display_name)).filter(Boolean)).size,c=lo(),l=c?Ie(c.map.name,c.map.section):null,u=c?Ia(c.score,e):null,m=c?`${me(c.map.name,e)} · ${Me(c.rec.division,e)}`:r("sitePeakFallback",{},e);O("#masthead").innerHTML=`
      <span class="masthead-stencil" aria-hidden="true">MANE’S BULLETIN</span>
      <div class="masthead-identity">
        <div class="masthead-title-row">
          <span class="title-seal-orb" aria-hidden="true"></span>
          <h1>${s(r("maneTitle",{},e))}</h1>
          <span class="masthead-en">${s(r("maneEnTag",{},e))}</span>
        </div>
        <span class="masthead-edition-ribbon">
          <span class="edition-hourglass" aria-hidden="true">⧗</span>
          <span>${s(t.fullLabel)}</span>
          <span class="edition-sep" aria-hidden="true"></span>
          <span class="edition-badge-text">${s(ge(i.maneSection,e))}</span>
        </span>
        <p class="masthead-motto">${s(r("maneMotto",{},e))}</p>
      </div>
      <div class="masthead-metrics" aria-label="${s(r("mastheadMetricsAria",{},e))}">
        <div class="mstat-cell">
          <strong>${i.maneScores.length||"—"}</strong>
          <small>${s(r("metricRecords",{},e))}</small>
        </div>
        <div class="mstat-cell">
          <strong>${o||"—"}</strong>
          <small>${s(r("metricInvestigators",{},e))}</small>
        </div>
        <div class="mstat-cell">
          <strong>${a.length} / ${n.length}</strong>
          <small>${s(r("metricBosses",{},e))}</small>
        </div>
        ${c?`<button type="button" class="mstat-cell mstat-jump is-peak-card" data-jump-mane-record="${s(c.rec.id)}" data-jump-section="${s(c.map.section)}" data-jump-map="${s(c.map.id)}" data-jump-div="${s(c.rec.division)}" title="${s(r("jumpPeakTitle",{source:m},e))}">
               ${l?.thumb?`<span class="peak-card-art" style="background-image:url('${s(l.thumb)}')" aria-hidden="true"></span>`:""}
               <div class="peak-card-top">
                 ${u?.img?`<img class="peak-mini-grade" src="${s(u.img)}" alt="" aria-hidden="true" />`:""}
                 <strong>${de(c.score,e)}</strong>
               </div>
               <small><span class="jump-tag">${s(r("jumpTagPeak",{},e))}</span><span class="jump-desc">${s(m)} ↗</span></small>
             </button>`:`<div class="mstat-cell"><strong>—</strong><small>${s(r("metricSitePeak",{},e))}</small></div>`}
      </div>`}else{let a=i.fbVersions.find(u=>u.id===i.fbVersionId)||i.fbVersions[0],n=Wi(i.fbVersionId).length,o=co(),c=o?Pa(o.stage):null,l=o?`${wt(o.stage.name,e)} · ${Me(o.rec.group_code,e)}`:r("fbRoundWindowFallback",{},e);O("#masthead").innerHTML=`
      <span class="masthead-stencil" aria-hidden="true">FLASHBACK</span>
      <div class="astrolabe-ornament" aria-hidden="true"></div>
      <div class="masthead-identity">
        <div class="masthead-title-row">
          <span class="title-seal-orb" aria-hidden="true"></span>
          <h1>${s(r("fbTitle",{},e))}</h1>
          <span class="masthead-en">${s(r("fbEnTag",{},e))}</span>
        </div>
        <span class="masthead-edition-ribbon">
          <span class="edition-hourglass" aria-hidden="true">⧗</span>
          <span>${s(a?Ce(a,e):r("fbCycleFallback",{},e))}</span>
          <span class="edition-sep" aria-hidden="true"></span>
          <span class="edition-badge-text">${s(r("fbRoundLimitTag",{},e))}</span>
        </span>
        <p class="masthead-motto">${s(r("fbMotto",{},e))}</p>
      </div>
      <div class="masthead-metrics" aria-label="${s(r("fbMetricsAria",{},e))}">
        <div class="mstat-cell">
          <strong>${i.fbRecords.length||"—"}</strong>
          <small>${s(r("metricRecords",{},e))}</small>
        </div>
        <div class="mstat-cell">
          <strong>${n||"—"}</strong>
          <small>${s(r("metricHonoredPlayers",{},e))}</small>
        </div>
        <div class="mstat-cell">
          <strong>${i.fbVersions.length||"—"}</strong>
          <small>${s(r("metricCycles",{},e))}</small>
        </div>
        ${o?`<button type="button" class="mstat-cell mstat-jump is-peak-card" data-jump-fb-record="${s(o.rec.id)}" data-jump-ver="${s(o.stage.version_id)}" data-jump-stage="${s(o.stage.id)}" data-jump-grp="${s(o.rec.group_code)}" title="${s(r("jumpFastestTitle",{source:l},e))}">
               ${c?.thumb?`<span class="peak-card-art" style="background-image:url('${s(c.thumb)}')" aria-hidden="true"></span>`:""}
               <div class="peak-card-top">
                 <strong>${s(ke(o.rec.rounds,e))}</strong>
               </div>
               <small><span class="jump-tag">${s(r("jumpTagFastest",{},e))}</span><span class="jump-desc">${s(l)} ↗</span></small>
             </button>`:`<div class="mstat-cell"><strong>06</strong><small>${s(r("fbRoundCap",{},e))}</small></div>`}
      </div>`}}function Ke(e,t=E()){return s(e).replace(/\[([^\]]+)\]/g,(a,n)=>{let o=Ts(n,t);return o?`<button type="button" class="mech-keyword-btn ${s(o.badgeClass)}" data-glossary-term="${s(o.key)}">[${n}]</button>`:`<span class="mech-kw">[${n}]</span>`}).replace(/【([^】]+)】/g,'<strong class="mech-em">【$1】</strong>')}function lt(){i.glossaryOpen=null;let e=O("#glossaryPopoverRoot");e&&(e.innerHTML="")}function uo(e,t){let a=E(),n=Ts(e,a),o=O("#glossaryPopoverRoot");if(!n||!o)return;let c=na[n.category]||na.special,l=n.categoryLabel||(N(a)?c.labelEn:c.labelZh),u="";if(N(a)){let S=(n.aliases||[]).filter(C=>C&&!/[\u4e00-\u9fff]/.test(C));S.length&&(u=S.slice(0,3).join(" · "))}else n.en&&n.en!==n.zh&&(u=n.en);i.glossaryOpen={key:n.key},o.innerHTML=`
    <div class="glossary-popover" id="glossaryPopover" role="dialog" aria-label="${s(r("glossaryTitle",{},a))}" style="visibility:hidden;left:12px;top:12px">
      <div class="glossary-pop-head">
        <div>
          <strong>${s(n.name)}</strong>
          <div><span class="glossary-pop-cat">${s(l)}</span></div>
          ${u?`<div class="glossary-pop-sub">${s(u)}</div>`:""}
        </div>
        <button type="button" class="glossary-pop-close" data-action="close-glossary" aria-label="${s(r("glossaryClose",{},a))}">×</button>
      </div>
      <div class="glossary-pop-body">
        <p>${Ke(n.desc,a)}</p>
      </div>
    </div>`;let m=O("#glossaryPopover");if(!m)return;let p=t?.getBoundingClientRect?t.getBoundingClientRect():null,f=window.innerWidth||1024,d=window.innerHeight||768,b=m.getBoundingClientRect(),g=b.width||320,y=b.height||160,h=p?p.left+p.width/2-g/2:(f-g)/2,v=p?p.bottom+8:(d-y)/2;h=Math.max(10,Math.min(h,f-g-10)),p&&v+y>d-12&&p.top-y-8>=10?v=p.top-y-8:v=Math.max(10,Math.min(v,d-y-10)),m.style.left=`${Math.round(h)}px`,m.style.top=`${Math.round(v)}px`,m.style.visibility="visible"}function Ni(e,t=E()){let a=Array.isArray(e?.counterTips)?e.counterTips.filter(Boolean):[];return a.length?`
    <div class="mech-tips-card">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
        <strong>✦ ${s(r("counterTipsHeading",{},t))}</strong>
        <small style="font-size:10.5px;color:var(--brass)">${s(r("glossaryHint",{},t))}</small>
      </div>
      <ul>
        ${a.map(n=>`<li>${Ke(n,t)}</li>`).join("")}
      </ul>
    </div>`:""}function mo(e,t=E()){return!e||!i.maneMechOpen?"":`
    <div class="boss-mech-drawer" role="region" aria-label="${s(r("mechAriaMane",{},t))}">
      <div class="mech-drawer-top">
        <div class="mech-top-meta">
          <span class="mech-badge">${s(e.modeTag)}</span>
          <span class="mech-field-tag">${s(e.battlefield)}</span>
          <span class="mech-favored">${s(e.favoredText)}</span>
        </div>
        <button type="button" class="mech-close-btn" data-action="toggle-mane-mech">${s(r("btnCollapseMech",{},t))}</button>
      </div>

      <div class="mech-env-block">
        <div class="mech-section-label">${s(r("mechEnvLabel",{},t))}</div>
        <ul class="mech-env-list">
          ${(e.envRules||[]).map(a=>`<li>${Ke(a,t)}</li>`).join("")}
        </ul>
      </div>

      <div class="mech-passives-block">
        <div class="mech-section-label">${s(r("mechPassivesLabel",{},t))}</div>
        <div class="mech-passives-grid">
          ${(e.passives||[]).map(a=>`
            <div class="mech-passive-card">
              <strong>${s(a.name)}</strong>
              <p>${Ke(a.desc,t)}</p>
            </div>`).join("")}
        </div>
      </div>

      ${Ni(e,t)}

      ${e.thresholds?.length?`
        <div class="mech-thresholds-block">
          <div class="mech-section-label">${s(r("mechThresholdsLabel",{},t))}</div>
          <div class="mech-threshold-grid">
            ${e.thresholds.map(a=>`
              <div class="mech-threshold-item">
                <span class="mech-score-pill">${s(a.score)}</span>
                <p>${Ke(a.desc,t)}</p>
              </div>`).join("")}
          </div>
        </div>`:""}
    </div>`}function fo(e,t=E()){return!e||!i.fbMechOpen?"":`
    <div class="boss-mech-drawer" role="region" aria-label="${s(r("mechAriaFb",{},t))}">
      <div class="mech-drawer-top">
        <div class="mech-top-meta">
          <span class="mech-badge">${s(e.modeTag)}</span>
          <span class="mech-favored">${s(r("mechEnemiesLabel",{},t))}: ${s(e.enemies)}</span>
        </div>
        <button type="button" class="mech-close-btn" data-action="toggle-fb-mech">${s(r("btnCollapseStageMech",{},t))}</button>
      </div>

      <div class="mech-env-block">
        <div class="mech-section-label">${s(r("mechFbEnvLabel",{},t))}</div>
        <ul class="mech-env-list">
          ${(e.envRules||[]).map(a=>`<li>${Ke(a,t)}</li>`).join("")}
        </ul>
      </div>

      <div class="mech-passives-block">
        <div class="mech-section-label">${s(r("mechFbPassivesLabel",{},t))}</div>
        <div class="mech-passives-grid">
          ${(e.passives||[]).map(a=>`
            <div class="mech-passive-card">
              <strong>${s(a.name)}</strong>
              <p>${Ke(a.desc,t)}</p>
            </div>`).join("")}
        </div>
      </div>

      ${Ni(e,t)}
    </div>`}function zi(e,t,a,n=E()){let o=e==="mane",c=m=>o?m.carry:m.carry_name,l=t.length,u="";if(!i.intelCollapsed)if(!l)u=`<div style="font-size:12px;color:var(--ink-muted);padding:4px 2px">${s(r("intelNoData",{},n))}</div>`;else{let m=os(t,"carry",c,n).slice(0,4),p=N(n)?"en":"zh-CN",f=new Map;for(let h of t){let v=new Set(ue(c(h)).map(Y)),S=new Set;for(let C of Ct(h.team,c(h))){let w=ae(C);if(!w)continue;let M=`char:${w.id}`;if(v.has(M)||S.has(M))continue;S.add(M);let $=f.get(M);$?$.count+=1:f.set(M,{label:W(w.name,n),count:1,portrait:w.portrait||""})}}let d=[...f.entries()].sort((h,v)=>v[1].count-h[1].count||h[1].label.localeCompare(v[1].label,p)).slice(0,4),b=new Map;for(let h of t){let{psychubes:v}=Ue(h);for(let S of v){if(!S)continue;let C=Pe(S);if(!C)continue;let w=b.get(C.id);w?w.count+=1:b.set(C.id,{psy:C,count:1})}}let g=[...b.values()].sort((h,v)=>v.count-h.count||Ee(h.psy,n).localeCompare(Ee(v.psy,n),p)).slice(0,6),y="";if(o){let h=t.map(k=>Number(k.score||0)).filter(k=>Number.isFinite(k)).sort((k,P)=>k-P),v=Math.floor(h.length/2),S=h.length?h.length%2===1?h[v]:Math.round((h[v-1]+h[v])/2):0,C=[{label:N(n)?"<10M":"<1千万",min:0,max:1e7,count:0},{label:N(n)?"10M+":"1千万+",min:1e7,max:3e7,count:0},{label:N(n)?"30M+":"3千万+",min:3e7,max:5e7,count:0},{label:N(n)?"50M+":"5千万+",min:5e7,max:1e8,count:0},{label:N(n)?"100M+":"1亿+",min:1e8,max:1/0,count:0}];for(let k of h){let P=C.find(F=>k>=F.min&&k<F.max);P&&(P.count+=1)}let w=Math.max(1,...C.map(k=>k.count)),M=a.filter(k=>k.division==="zero").sort(Je)[0],$=a.filter(k=>k.division==="max").sort(Je)[0];y=`
          <div class="intel-card">
            <div class="intel-card-head">
              <span>${s(r("intelScoreDist",{},n))}</span>
              <small>${s(r("intelMedianScore",{},n))}: ${s(ct(S,n))}</small>
            </div>
            <div class="intel-dist-chart">
              ${C.map(k=>{let P=k.count?Math.max(6,Math.round(k.count/w*44)):4;return`
                  <div class="intel-dist-col" title="${s(k.label)}: ${s(ie(k.count,n))}">
                    <span>${k.count}</span>
                    <span class="intel-dist-bar" style="height:${P}px;opacity:${k.count?1:.28}"></span>
                    <span>${s(k.label)}</span>
                  </div>`}).join("")}
            </div>
            <div class="intel-peak-diff" title="${s(r("intelPeakCompare",{},n))}">
              <span>${s(r("intelPeakP0",{},n))}: <strong>${M?s(ct(M.score,n)):"—"}</strong></span>
              <span>${s(r("intelPeakP5",{},n))}: <strong>${$?s(ct($.score,n)):"—"}</strong></span>
            </div>
          </div>`}else{let h=t.map($=>Number($.rounds)).filter($=>Number.isFinite($)),v=h.length?(h.reduce(($,k)=>$+k,0)/h.length).toFixed(1):"—",S=[0,1,2,3,4,5,6].map($=>({r:$,label:`${$}R`,count:h.filter(k=>k===$).length})),C=Math.max(1,...S.map($=>$.count)),w=a.filter($=>$.group_code==="zero").sort(ot)[0],M=a.filter($=>$.group_code==="max").sort(ot)[0];y=`
          <div class="intel-card">
            <div class="intel-card-head">
              <span>${s(r("intelRoundDist",{},n))}</span>
              <small>${s(r("intelAvgRounds",{},n))}: ${s(v==="—"?"—":`${v}R`)}</small>
            </div>
            <div class="intel-dist-chart">
              ${S.map($=>{let k=$.count?Math.max(6,Math.round($.count/C*44)):4;return`
                  <div class="intel-dist-col" title="${s(ke($.r,n))}: ${s(ie($.count,n))}">
                    <span>${$.count}</span>
                    <span class="intel-dist-bar" style="height:${k}px;opacity:${$.count?1:.28}"></span>
                    <span>${s($.label)}</span>
                  </div>`}).join("")}
            </div>
            <div class="intel-peak-diff" title="${s(r("intelPeakCompare",{},n))}">
              <span>${s(r("intelPeakP0",{},n))}: <strong>${w?s(ke(w.rounds,n)):"—"}</strong></span>
              <span>${s(r("intelPeakP5",{},n))}: <strong>${M?s(ke(M.rounds,n)):"—"}</strong></span>
            </div>
          </div>`}u=`
        <div class="intel-grid" style="grid-template-columns:repeat(auto-fit,minmax(215px,1fr))">
          <div class="intel-card">
            <div class="intel-card-head">
              <span>${s(r("intelTopCarries",{},n))}</span>
              <small>${s(r("intelUsageRate",{},n))}</small>
            </div>
            <div class="intel-bar-list">
              ${m.map(([h,v])=>{let S=Math.round(v.count/l*100),C=S>0?Math.max(4,Math.min(100,S)):0;return`
                  <button type="button" class="intel-bar-row" data-meta-carry="${s(h)}" data-meta-mode="${s(e)}" title="${s(v.label)} · ${s(ie(v.count,n))} (${S}%)">
                    <span class="intel-bar-avatar">
                      ${v.portrait?`<img src="${s(v.portrait)}" alt="${s(v.label)}" loading="lazy" decoding="async" />`:`<span class="char-slot-mono">${s(et(v.label))}</span>`}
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
              <span>${s(r("intelTopSupports",{},n))}</span>
              <small>${s(r("intelUsageRate",{},n))}</small>
            </div>
            <div class="intel-bar-list">
              ${d.length?d.map(([h,v])=>{let S=Math.round(v.count/l*100),C=S>0?Math.max(4,Math.min(100,S)):0;return`
                      <button type="button" class="intel-bar-row" data-meta-member="${s(h)}" data-meta-mode="${s(e)}" title="${s(v.label)} · ${s(ie(v.count,n))} (${S}%)">
                        <span class="intel-bar-avatar">
                          ${v.portrait?`<img src="${s(v.portrait)}" alt="${s(v.label)}" loading="lazy" decoding="async" />`:`<span class="char-slot-mono">${s(et(v.label))}</span>`}
                        </span>
                        <span class="intel-bar-main">
                          <span class="intel-bar-top">
                            <span>${s(v.label)}</span>
                            <strong>${S}%</strong>
                          </span>
                          <span class="intel-bar-track"><span class="intel-bar-fill" style="width:${C}%"></span></span>
                        </span>
                      </button>`}).join(""):`<div style="font-size:11.5px;color:var(--ink-muted)">${s(r("intelNoData",{},n))}</div>`}
            </div>
          </div>

          <div class="intel-card">
            <div class="intel-card-head">
              <span>${s(r("intelTopPsychubes",{},n))}</span>
              <small>${s(ie(g.reduce((h,v)=>h+v.count,0),n))}</small>
            </div>
            ${g.length?`<div class="intel-psy-chips">
                  ${g.map(({psy:h,count:v})=>{let S=Ee(h,n);return`
                      <button type="button" class="intel-psy-chip" data-open-psy="${s(h.id)}" title="${s(S)} ×${v}">
                        <img src="${s(mt(h.id))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
                        <span>${s(S)}</span>
                        <strong style="color:var(--gold);font-size:10px">×${v}</strong>
                      </button>`}).join("")}
                </div>`:`<div style="font-size:11.5px;color:var(--ink-muted)">${s(r("intelNoData",{},n))}</div>`}
          </div>

          ${y}
        </div>`}return`
    <section class="board-intel-bar ${i.intelCollapsed?"is-collapsed":""}" aria-label="${s(r("intelTitle",{},n))}">
      <div class="intel-header">
        <div class="intel-title-group">
          <strong>◈ ${s(r("intelTitle",{},n))}</strong>
          <span>${s(r("intelSubtitle",{},n))}</span>
        </div>
        <button type="button" class="intel-collapse-btn" data-action="toggle-intel-bar" aria-expanded="${!i.intelCollapsed}">
          ${s(i.intelCollapsed?r("intelExpand",{},n):r("intelCollapse",{},n))}
        </button>
      </div>
      ${u}
    </section>`}function ji({mode:e,record:t,rank:a,resonanceCodes:n,boardPeak:o,mapName:c="",stageFastest:l,lang:u=E()}){let m=e==="mane",p=m?t.carry:t.carry_name,{archetypes:f}=Pn(t.team,p,u),d=f.map(h=>`<span class="row-archetype-chip">${s(h.label)}</span>`).join(""),b=n.filter(Boolean).length,g=b>0?`<span class="row-res-badge">${s(r("rowResCodesCount",{n:b},u))}</span>`:"",y="";if(m){let v=(c?Es(c,t.score,u):null)?.thresholds||[];if(v.length){let S=v.map((C,w)=>{let M=C.roman||Et(w+1),$=v[w+1],k=`<span class="row-appraisal-node ${C.reached?"is-cleared":""}" title="${s(M)} · ${s(C.scoreLabel)}">${s(M)}</span>`,P=$?`<span class="row-appraisal-link ${C.reached&&$.reached?"is-cleared":""}" aria-hidden="true"></span>`:"";return k+P}).join("");y=`
        <div class="row-peak-meter has-appraisal-rail">
          <div class="row-appraisal-rail" aria-label="${s(r("appraisalActiveLabel",{},u))}">${S}</div>
        </div>`}}return`
    <div class="row-intel-col">
      ${d||g?`<div class="row-archetype-strip">${d}${g}</div>`:""}
      ${y}
    </div>`}function un(e,t,a){if(i.dataSource!=="live")return;let n=["maneCore","fbCore"];e==="player"&&n.push("maneDaily");let o=n.filter(c=>!Ae[c]);o.length&&Promise.allSettled(o.map(c=>yt(c,{silentRender:!0}))).then(()=>{i.activeDossierModal?.type===e&&i.activeDossierModal?.key===t&&O("#modalOverlay")&&a()})}function Oi(e){let t=E(),a=Rn(e,t);if(!a)return;lt(),i.activeDossierModal={type:"arcanist",key:String(e)};let n=a.id?`char:${a.id}`:Y(a.cn||e),o=he[a.aff]||he.unknown,c=Le(a.aff,t),l=a.dmg==="mental"?r("dossierDmgMental",{},t):r("dossierDmgReality",{},t),u=a.roleLabels&&a.roleLabels.length?a.roleLabels:(a.roles||[]).map($=>{let k=Fa[$];return k?N(t)?k.en:k.zh:$}),m=0,p=0,f=0,d=0n,b=null,g=new Map,y=new Map,h=($,k,P,F,L)=>{let G=Ct($,k),T=ue(k);if(!(G.some(D=>Y(D)===n)||T.some(D=>Y(D)===n)))return;if(F){m+=1;let D=BigInt(L||0);D>d&&(d=D)}else{p+=1;let D=Number(L);Number.isFinite(D)&&(b===null||D<b)&&(b=D)}T.some(D=>Y(D)===n)&&(f+=1);let I=new Set;for(let D of G){let U=ae(D);if(!U)continue;let J=`char:${U.id}`;if(J===n||I.has(J))continue;I.add(J);let re=g.get(J);re?re.count+=1:g.set(J,{char:U,count:1})}let A=Ve($,k);for(let D=0;D<A.length;D++){let U=A[D];if((U?.char?`char:${U.char.id}`:Y(U?.raw||""))===n&&P[D]){let re=Pe(P[D]);if(re){let ne=y.get(re.id);ne?ne.count+=1:y.set(re.id,{psy:re,count:1})}}}};for(let $ of i.maneScores){let{psychubes:k}=Ue($);h($.team,$.carry,k,!0,$.score)}for(let $ of i.fbRecords){let{psychubes:k}=Ue($);h($.team,$.carry_name,k,!1,$.rounds)}let v=m+p,S=v>0?`${Math.round(f/v*100)}%`:"—",C=[...g.values()].sort(($,k)=>k.count-$.count).slice(0,6),w=[...y.values()].sort(($,k)=>k.count-$.count).slice(0,6),M=!N(t)&&a.en&&a.en!==a.displayName?a.en:"";ye(`
    <div class="dossier-modal-head">
      <div class="dossier-portrait-frame">
        ${a.portrait?`<img src="${s(a.portrait)}" alt="${s(a.displayName)}" />`:`<div style="width:100%;height:100%;display:grid;place-items:center;font-family:var(--font-serif);font-size:24px;color:var(--brass)">${s(et(a.displayName))}</div>`}
      </div>
      <div style="min-width:0;flex:1">
        <div class="modal-eyebrow">${s(r("dossierCharEyebrow",{},t))}</div>
        <h2 style="margin-bottom:2px">${s(a.displayName)}</h2>
        ${M?`<div style="font-size:12.5px;color:var(--brass);margin-bottom:4px">${s(M)}</div>`:""}
        <div class="dossier-badges-row">
          <span class="dossier-pill">
            ${o.icon?`<img src="${s(o.icon)}" alt="" aria-hidden="true" />`:""}
            ${s(c)}
          </span>
          <span class="dossier-pill">${a.star}★</span>
          <span class="dossier-pill">${s(l)}</span>
          ${a.euphoria?`<span class="dossier-pill" style="border-color:var(--gold);color:#fbe3a6">✦ ${s(r("dossierEuphoria",{},t))}</span>`:""}
          ${a.version?`<span class="dossier-pill">${s(r("dossierVersion",{ver:`v${a.version}`},t))}</span>`:""}
          ${u.map($=>`<span class="dossier-pill">${s($)}</span>`).join("")}
        </div>
      </div>
    </div>

    <div class="dossier-section-title"><span>${s(r("dossierArchiveStats",{},t))}</span></div>
    <div class="dossier-stat-grid">
      <div class="dossier-stat-box">
        <strong>${m}</strong>
        <small>${s(r("dossierManeAppearances",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${p}</strong>
        <small>${s(r("dossierFbAppearances",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${s(S)}</strong>
        <small>${s(r("dossierMainDpsRate",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${d>0n?s(ct(d,t)):b!==null?s(ke(b,t)):"—"}</strong>
        <small>${s(d>0n?r("dossierPeakScore",{},t):r("dossierFastestClear",{},t))}</small>
      </div>
    </div>

    <div class="dossier-section-title"><span>${s(r("dossierTopTeammates",{},t))}</span></div>
    ${C.length?`<div class="dossier-chip-list">
          ${C.map(({char:$,count:k})=>{let P=W($.name,t);return`
              <button type="button" class="dossier-chip" data-open-char="${s($.name)}">
                ${$.portrait?`<img src="${s($.portrait)}" alt="" aria-hidden="true" />`:""}
                <span>${s(P)}</span>
                <small style="color:var(--gold)">×${k}</small>
              </button>`}).join("")}
        </div>`:`<p class="field-hint">${s(r("dossierNoData",{},t))}</p>`}

    <div class="dossier-section-title"><span>${s(r("dossierTopPsychubes",{},t))}</span></div>
    ${w.length?`<div class="dossier-chip-list">
          ${w.map(({psy:$,count:k})=>{let P=Ee($,t);return`
              <button type="button" class="dossier-chip" data-open-psy="${s($.id)}">
                <img src="${s(mt($.id))}" alt="" aria-hidden="true" style="width:20px;height:20px;object-fit:contain" />
                <span>${s(P)}</span>
                <small style="color:var(--gold)">×${k}</small>
              </button>`}).join("")}
        </div>`:`<p class="field-hint">${s(r("dossierNoData",{},t))}</p>`}

    <div class="dossier-actions-row">
      <button type="button" class="copper-btn" data-filter-dossier-char="${s(n)}">${s(r("dossierFilterBoard",{},t))}</button>
      ${a.wikiUrl?`<a class="outline-btn" href="${s(a.wikiUrl)}" target="_blank" rel="noopener noreferrer">${s(r("dossierOpenWiki",{},t))}</a>`:""}
      <button type="button" class="ghost-btn" data-action="close-modal">${s(r("btnClose",{},t))}</button>
    </div>`,!0),un("arcanist",String(e),()=>Oi(e))}var ui=["①","②","③","④","⑤","⑥","⑦","⑧"];function bo(e){let t=String(e||""),a=/(\d+(?:\.\d+)?)(%?)\s*[–—\-~至]\s*(\d+(?:\.\d+)?)(%?)/g,n=new Map,o=[],c=0;return{templateText:t.replace(a,(u,m,p,f,d)=>{let b=Number(m),g=Number(f);if(!Number.isFinite(b)||!Number.isFinite(g)||g<=b||p==="%"&&!d||!p&&d==="%"&&b>=100)return u;let y=p==="%"||d==="%",h=y?"%":"",v=`${b}|${g}|${h}`,S=n.get(v);if(!S){let C=[0,1,2,3,4].map(w=>{if(y){let $=b+(g-b)*w/4;return`${Number($.toFixed(2))}%`}let M=w===0?b:w===4?g:Math.floor(b+(g-b)*w/4);return String(M)});S={idx:o.length+1,a:b,b:g,unit:h,levels:C},n.set(v,S),o.push(S)}return c+=1,`@@PSYAMP_${S.idx}_${c}@@`}),uniqueGroups:o}}function Hi(e,t=5,a=E()){if(!e)return"";let{templateText:n,uniqueGroups:o}=bo(e);if(!o.length)return`<div class="psy-passive-box">${Ke(e,a)}</div>`;let c=Math.min(5,Math.max(1,Number(t)||5)),l=c-1,u=o.length>1,m=N(a)?"Amplification":"增幅等级",p=Ke(n,a).replace(/@@PSYAMP_(\d+)_(\d+)@@/g,(f,d)=>{let b=o[Number(d)-1];if(!b)return"";let g=ui[b.idx-1]||`(${b.idx})`;return`<span class="psy-amp-val">${s(b.levels[l])}${u?`<sup>${g}</sup>`:""}</span>`});return`
    <div class="psy-amp-bar">
      <span style="font-size:11.5px;color:var(--brass);font-family:var(--font-serif);font-weight:600">${s(m)}</span>
      <div class="psy-amp-pills" role="group" aria-label="${s(m)}">
        ${[1,2,3,4,5].map(f=>`
          <button type="button" class="psy-amp-btn ${f===c?"active":""}" data-psy-amp-level="${f}" aria-pressed="${f===c}">Lv.${f}</button>`).join("")}
      </div>
    </div>
    <div class="psy-passive-box">${p}</div>
    <div class="psy-amp-grid" aria-label="${s(m)}">
      <div class="psy-amp-row is-head ${u?"has-label":""}">
        ${u?'<span class="psy-amp-idx">#</span>':""}
        ${[1,2,3,4,5].map(f=>`
          <button type="button" class="psy-amp-cell ${f===c?"is-active":""}" data-psy-amp-level="${f}">Lv.${f}</button>`).join("")}
      </div>
      ${o.map(f=>`
        <div class="psy-amp-row ${u?"has-label":""}">
          ${u?`<span class="psy-amp-idx">${ui[f.idx-1]||f.idx}</span>`:""}
          ${f.levels.map((d,b)=>`
            <button type="button" class="psy-amp-cell ${b+1===c?"is-active":""}" data-psy-amp-level="${b+1}">${s(d)}</button>`).join("")}
        </div>`).join("")}
    </div>`}function Gi(e){let t=E(),a=xs(e,t);if(!a)return;lt();let n=i.activeDossierModal?.type==="psychube"&&i.activePsyDossierId===a.id;i.activePsyDossierId=a.id,n||(i.psyAmpLevel=5),i.activeDossierModal={type:"psychube",key:String(a.id)};let o=0,c=new Map,l=(b,g)=>{for(let y of b){let{psychubes:h}=Ue(y),v=Ve(y.team,g(y));for(let S=0;S<h.length;S++){let C=h[S]?Pe(h[S]):null;if(!C||C.id!==a.id)continue;o+=1;let w=v[S]?.char||null;if(w){let M=c.get(w.id);M?M.count+=1:c.set(w.id,{char:w,count:1})}}}};l(i.maneScores,b=>b.carry),l(i.fbRecords,b=>b.carry_name);let u=[...c.values()].sort((b,g)=>g.count-b.count).slice(0,6),m=!N(t)&&a.en&&a.en!==a.displayName?a.en:"",p=a.stats60,f=p?N(t)?p.subStatEn:p.subStatZh:a.displayStat,d=N(t)?a.tagsEn||(a.tags||[]).map(b=>Ms(b,"en")):a.tags||[];ye(`
    <div class="dossier-modal-head">
      <div class="dossier-psy-frame">
        <img src="${s(sa(a.star))}" alt="" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transform:scale(1.16)" />
        <img src="${s(mt(a.id))}" alt="${s(a.displayName)}" style="position:relative;z-index:1;width:100%;height:100%;object-fit:contain;transform:scale(1.16)" />
      </div>
      <div style="min-width:0;flex:1">
        <div class="modal-eyebrow">${s(r("dossierPsyEyebrow",{},t))}</div>
        <h2 style="margin-bottom:2px">${s(a.displayName)}</h2>
        ${m?`<div style="font-size:12.5px;color:var(--brass);margin-bottom:4px">${s(m)}</div>`:""}
        <div class="dossier-badges-row">
          <span class="dossier-pill">${a.star}★</span>
          <span class="dossier-pill">${s(a.displayStat)}</span>
          ${a.version?`<span class="dossier-pill">${s(r("dossierVersion",{ver:`v${a.version}`},t))}</span>`:""}
          ${d.map(b=>`<span class="dossier-pill">${s(b)}</span>`).join("")}
        </div>
      </div>
    </div>

    ${p?`
      <div class="dossier-section-title">
        <span>${s(r("dossierPsyStats60",{},t))}</span>
        ${f?`<span class="dossier-pill">${s(r("dossierPsySubStat",{},t))}: ${s(f)}</span>`:""}
      </div>
      <div class="psy-stat60-grid">
        <div class="psy-stat60-item"><span>${s(r("dossierPsyAtk",{},t))}</span><strong>${p.atk}</strong></div>
        <div class="psy-stat60-item"><span>${s(r("dossierPsyHp",{},t))}</span><strong>${p.hp}</strong></div>
        <div class="psy-stat60-item"><span>${s(r("dossierPsyRDef",{},t))}</span><strong>${p.rDef}</strong></div>
        <div class="psy-stat60-item"><span>${s(r("dossierPsyMDef",{},t))}</span><strong>${p.mDef}</strong></div>
      </div>`:""}

    ${a.passive?`
      <div class="dossier-section-title">
        <span>${s(r("dossierPsyPassive",{},t))}</span>
        <small style="font-family:var(--font-sans);text-transform:none;letter-spacing:0;color:var(--ink-muted)">${s(r("glossaryHint",{},t))}</small>
      </div>
      <div id="psyPassiveHost" data-psy-id="${s(a.id)}">${Hi(a.passive,i.psyAmpLevel,t)}</div>`:""}

    <div class="dossier-section-title">
      <span>${s(r("dossierPsyTopCarriers",{},t))}</span>
      <span>${s(r("dossierPsyUsage",{},t))}: ${o}</span>
    </div>
    ${u.length?`<div class="dossier-chip-list">
          ${u.map(({char:b,count:g})=>{let y=W(b.name,t);return`
              <button type="button" class="dossier-chip" data-open-char="${s(b.name)}">
                ${b.portrait?`<img src="${s(b.portrait)}" alt="" aria-hidden="true" />`:""}
                <span>${s(y)}</span>
                <small style="color:var(--gold)">×${g}</small>
              </button>`}).join("")}
        </div>`:`<p class="field-hint">${s(r("dossierNoData",{},t))}</p>`}

    <div class="dossier-actions-row">
      ${a.wikiUrl?`<a class="outline-btn" href="${s(a.wikiUrl)}" target="_blank" rel="noopener noreferrer">${s(r("dossierOpenWiki",{},t))}</a>`:""}
      <button type="button" class="ghost-btn" data-action="close-modal">${s(r("btnClose",{},t))}</button>
    </div>`,!0),un("psychube",String(a.id),()=>Gi(e))}function mi(e,t,a=E()){let n=Ve(e,t);if(!n.length)return"";if(n.length===1&&n[0].type==="legacy")return r("legacyTeamLabel",{},a);let o=N(a)?" / ":" · ";return n.map(c=>{if(c.type==="flex")return La(c,a).label;if(c.type==="wild")return Ra(c,a).label;let l=c.raw||"",u=c.char||ae(l);return u?W(u.name,a):W(l,a)}).filter(Boolean).join(o)}function Ki(e){let t=E(),a=le(e);if(!a)return;lt(),i.activeDossierModal={type:"player",key:a};let n=new Map(i.maneMaps.map($=>[$.id,$])),o=new Map(i.fbStages.map($=>[$.id,$])),c=new Map(i.fbVersions.map($=>[$.id,$])),l=new Map;for(let $ of i.maneScores){let k=`${$.map_id}::${$.division}`;l.has(k)||l.set(k,[]),l.get(k).push($)}let u=[],m=0,p=0,f=0n,d=null,b=e,g=new Map,y=$=>{for(let k of ue($)){let P=ae(k);if(!P)continue;let F=g.get(P.id);F?F.count+=1:g.set(P.id,{char:P,count:1})}};for(let $ of l.values())$.sort(Je),$.forEach((k,P)=>{if(le(k.display_name)!==a)return;b=k.display_name||b;let F=P+1;F===1&&(m+=1),F<=3&&(p+=1);let L=BigInt(k.score||0);L>f&&(f=L),y(k.carry);let G=n.get(k.map_id);u.push({mode:"mane",id:k.id,rank:F,title:G?me(G.name,t):r("modeMane",{},t),division:Me(k.division,t),metricText:de(k.score,t),carry:Se(k.carry,t),section:G?.section||"new",mapId:k.map_id,rawDiv:k.division,sortVal:Number(k.score||0)})});let h=new Map;for(let $ of i.fbRecords){let k=`${$.stage_id}::${$.group_code}`;h.has(k)||h.set(k,[]),h.get(k).push($)}for(let $ of h.values())$.sort(ot),$.forEach((k,P)=>{if(le(k.display_name)!==a)return;b=k.display_name||b;let F=P+1;F===1&&(m+=1),F<=3&&(p+=1);let L=Number(k.rounds);Number.isFinite(L)&&(d===null||L<d)&&(d=L),y(k.carry_name);let G=o.get(k.stage_id),T=G?c.get(G.version_id):null;u.push({mode:"flashback",id:k.id,rank:F,title:`${T?`${T.code} · `:""}${G?wt(G.name,t):r("modeFlashback",{},t)}`,division:Me(k.group_code,t),metricText:ke(k.rounds,t),carry:Se(k.carry_name,t),verId:G?.version_id||k.version_id||"",stageId:k.stage_id,rawDiv:k.group_code,sortVal:0})});u.sort(($,k)=>$.rank-k.rank||k.sortVal-$.sortVal);let v=[...g.values()].sort(($,k)=>k.count-$.count).slice(0,6),S=new Set(i.maneScores.map($=>$.id)),C=new Set(i.fbRecords.map($=>$.id)),w=new Map;for(let $ of i.maneDailyScores||[]){if(!$?.id||S.has($.id)||le($.display_name)!==a)continue;let k=`mane:${$.id}`;if(w.has(k))continue;let P=n.get($.map_id);w.set(k,{mode:"mane",id:$.id,title:P?me(P.name,t):r("modeMane",{},t),division:Me($.division,t),metricText:de($.score,t),carry:Se($.carry,t),teamText:mi($.team,$.carry,t),dateMs:Date.parse($.approved_at||$.created_at||"")||0,scoreVal:Number($.score||0)})}for(let $ of i.fbApprovedRecords||[]){if(!$?.id||C.has($.id)||le($.display_name)!==a)continue;let k=`flashback:${$.id}`;if(w.has(k))continue;let P=o.get($.stage_id),F=P?c.get(P.version_id):null;w.set(k,{mode:"flashback",id:$.id,title:`${F?`${F.code} · `:""}${P?wt(P.name,t):r("modeFlashback",{},t)}`,division:Me($.group_code,t),metricText:ke($.rounds,t),carry:Se($.carry_name,t),teamText:mi($.team,$.carry_name,t),dateMs:Date.parse($.created_at||"")||0,scoreVal:0})}let M=[...w.values()].sort(($,k)=>k.dateMs-$.dateMs||k.scoreVal-$.scoreVal);ye(`
    <div class="dossier-modal-head">
      <div style="min-width:0;flex:1">
        <div class="modal-eyebrow">${s(r("dossierPlayerEyebrow",{},t))}</div>
        <h2 class="is-player-name" style="margin-bottom:4px">${s(b)}</h2>
        <div class="dossier-badges-row">
          ${m>0?`<span class="hof-crown-pill">♛ ${s(r("hofCrownsLabel",{},t))} ×${m}</span>`:""}
          ${p>0?`<span class="dossier-pill">✦ ${s(r("hofPodiumsLabel",{},t))} ×${p}</span>`:""}
          <span class="dossier-pill">${s(ie(u.length,t))}</span>
        </div>
      </div>
    </div>

    <div class="dossier-stat-grid">
      <div class="dossier-stat-box">
        <strong>${m}</strong>
        <small>${s(r("dossierPlayerCrowns",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${p}</strong>
        <small>${s(r("dossierPlayerPodiums",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${u.length}</strong>
        <small>${s(r("dossierPlayerRuns",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${f>0n?s(ct(f,t)):d!==null?s(ke(d,t)):"—"}</strong>
        <small>${s(f>0n?r("dossierPlayerBestMane",{},t):r("dossierPlayerBestFb",{},t))}</small>
      </div>
    </div>

    <div class="dossier-section-title"><span>${s(r("dossierPlayerFavCarries",{},t))}</span></div>
    ${v.length?`<div class="dossier-chip-list">
          ${v.map(({char:$,count:k})=>{let P=W($.name,t);return`
              <button type="button" class="dossier-chip" data-open-char="${s($.name)}">
                ${$.portrait?`<img src="${s($.portrait)}" alt="" aria-hidden="true" />`:""}
                <span>${s(P)}</span>
                <small style="color:var(--gold)">×${k}</small>
              </button>`}).join("")}
        </div>`:`<p class="field-hint">${s(r("dossierNoData",{},t))}</p>`}

    <div class="dossier-section-title">
      <span>${s(r("dossierPlayerHistory",{},t))}</span>
      <span>${s(ie(u.length,t))}</span>
    </div>
    ${u.length?`<div class="dossier-run-list">
          ${u.map($=>{let k=$.mode==="mane"?`data-jump-mane-record="${s($.id)}" data-jump-section="${s($.section)}" data-jump-map="${s($.mapId)}" data-jump-div="${s($.rawDiv)}"`:`data-jump-fb-record="${s($.id)}" data-jump-ver="${s($.verId)}" data-jump-stage="${s($.stageId)}" data-jump-grp="${s($.rawDiv)}"`;return`
              <div class="dossier-run-row">
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    <span class="dossier-pill">${s($.mode==="mane"?r("modeMane",{},t):r("modeFlashback",{},t))}</span>
                    <strong style="color:var(--gold)">#${$.rank}</strong>
                    <strong>${s($.title)}</strong>
                    <span style="color:var(--ink-muted)">(${s($.division)})</span>
                  </div>
                  <div style="font-size:11px;color:var(--ink-muted);margin-top:3px">
                    ${s(r("mainDpsLabel",{},t))}: ${s($.carry)}
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:10px;flex-shrink:0">
                  <strong style="font-family:var(--font-display);color:var(--copper-bright)">${s($.metricText)}</strong>
                  <button type="button" class="text-link-btn" ${k}>${s(r("dossierJumpToBoard",{},t))}</button>
                </div>
              </div>`}).join("")}
        </div>`:`<p class="field-hint">${s(r("dossierNoData",{},t))}</p>`}

    ${M.length?`<div class="dossier-section-title">
           <span>${s(r("dossierPlayerSuperseded",{},t))}</span>
           <span>${s(ie(M.length,t))}</span>
         </div>
         <p class="dossier-superseded-note">${s(r("dossierSupersededNote",{},t))}</p>
         <div class="dossier-run-list">
           ${M.map($=>`
             <div class="dossier-run-row is-superseded">
               <div style="min-width:0;flex:1">
                 <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                   <span class="dossier-pill">${s($.mode==="mane"?r("modeMane",{},t):r("modeFlashback",{},t))}</span>
                   <span class="dossier-superseded-pill">${s(r("dossierSupersededTag",{},t))}</span>
                   <strong>${s($.title)}</strong>
                   <span style="color:var(--ink-muted)">(${s($.division)})</span>
                 </div>
                 <div style="font-size:11px;color:var(--ink-muted);margin-top:3px">
                   ${s(r("mainDpsLabel",{},t))}: ${s($.carry)}${$.teamText?` · ${s($.teamText)}`:""}
                 </div>
               </div>
               <div style="display:flex;align-items:center;gap:10px;flex-shrink:0">
                 <strong style="font-family:var(--font-display);color:var(--ink-muted)">${s($.metricText)}</strong>
               </div>
             </div>`).join("")}
         </div>`:""}

    <div class="dossier-actions-row">
      <button type="button" class="ghost-btn" data-action="close-modal">${s(r("btnClose",{},t))}</button>
    </div>`,!0),un("player",a,()=>Ki(e))}var Va=0;async function Ui({date:e,division:t,mapIds:a}){if(pe()&&i.dataSource==="offline")return Hs(i.maneDailyScores,{date:e,division:t,mapIds:a});let[n,o]=js(e,E()),c=[`approved_at=gte.${encodeURIComponent(n)}`,`approved_at=lt.${encodeURIComponent(o)}`];return t&&c.push(`division=eq.${encodeURIComponent(t)}`),a.length&&c.push(`map_id=in.(${a.map(l=>encodeURIComponent(l)).join(",")})`),Pt("mane_daily_scores",["approved_at.desc","id.asc"],"id,map_id,division,display_name,carry,team,score,approved_at,related_url",c.join("&"))}function Vi(){let{date:e}=i.maneDaily;return e&&/^\d{4}-\d{2}-\d{2}$/.test(e)?e:pe()&&i.dataSource==="offline"?Os(i.maneDailyScores):Tt()}function go(){let e=E(),{division:t,map:a}=i.maneDaily,n=Tt(),o=si(n,-1,e),c=Vi(),l=$t(e),u=i.maneMaps.map(b=>[b.id,me(b.name,e)]),m=pe()&&i.dataSource==="offline"?`<button type="button" class="paper-btn btn-export-offline" data-action="export-offline-excel">${s(r("btnExportExcel",{},e))}</button>`:"",p=new Map;for(let b of i.maneDailyScores||[]){let g=Lt(b?.approved_at),y=g?g.slice(0,10):"";y&&p.set(y,(p.get(y)||0)+1)}let f=[...p.entries()].sort((b,g)=>g[0].localeCompare(b[0])).slice(0,8),d=f.length?`<div class="daily-dates-bar" role="group" aria-label="${s(r("dailyActiveDates",{},e))}">
         <span style="font-family:var(--font-display);font-size:10px;letter-spacing:0.12em;color:var(--brass);text-transform:uppercase;flex-shrink:0">${s(r("dailyActiveDates",{},e))}</span>
         ${f.map(([b,g])=>`
           <button type="button" class="daily-date-chip ${b===c?"active":""}" data-mane-daily-date="${s(b)}">
             <span>${s(b)}</span>
             <small style="opacity:0.78">(${g})</small>
           </button>`).join("")}
       </div>`:"";return`<section class="board-panel">
    <div class="board-header">
      <div class="board-title-stack">
        <h2>${s(r("dailyTitle",{},e))}</h2>
        <p class="board-subtitle">${s(r("dailySubtitle",{},e))}${pe()&&i.dataSource==="offline"?` · ${s(r("dailyOfflineHint",{},e))}`:""}</p>
      </div>
      <div class="board-header-right">
        ${m}
        <button type="button" class="outline-btn" data-action="refresh-mane-daily">${s(r("btnRefresh",{},e))}</button>
      </div>
    </div>
    <div class="daily-filter-grid">
      <div class="field"><label for="maneDailyDate">${s(r("dailyDateLabel",{},e))}</label>
        <div class="daily-date-controls">
          <button type="button" class="daily-quick-btn ${c===n?"active":""}" data-mane-daily-date="${n}">${s(r("dailyToday",{},e))}</button>
          <button type="button" class="daily-quick-btn ${c===o?"active":""}" data-mane-daily-date="${o}">${s(r("dailyYesterday",{},e))}</button>
          <input id="maneDailyDate" type="date" data-mane-daily="date" value="${c}" max="${n}" aria-label="${s(r("dailyDateLabel",{},e))}" />
        </div>
      </div>
      <div class="field"><label for="maneDailyDivision">${s(r("fieldDivision",{},e))}</label>
        <select id="maneDailyDivision" data-mane-daily="division">${De([["",r("dailyAllDivisions",{},e)],...Object.entries(l)],t)}</select>
      </div>
      <div class="field"><label for="maneDailyMap">${s(r("fieldBoss",{},e))}</label>
        <select id="maneDailyMap" data-mane-daily="map">${De([["",r("dailyAllMaps",{},e)],...u],a)}</select>
      </div>
    </div>
    ${d}
    <div id="maneDailyResults" data-date="${c}" aria-live="polite"><p class="board-foot">${s(i.loading?r("emptyTitleLoading",{},e):r("dailyLoading",{},e))}</p></div>
  </section>`}async function ho(e){let t=E();if(!i.connected){i.loading||(e.textContent=r("offlineSyncFail",{},t));return}let a=++Va,n=e.dataset.date,{division:o,map:c}=i.maneDaily;try{let l=await Ui({date:n,division:o,mapIds:c?[c]:[]});if(!e.isConnected||a!==Va)return;if(!l.length){e.innerHTML=`<div class="empty-state"><h3>${s(r("dailyEmpty",{},t))}</h3></div>`;return}let u=new Map,m=new Map,p=new Map;for(let h of i.maneScores){u.set(h.id,h);let v=`${h.map_id}::${h.division}`;p.has(v)||p.set(v,[]),p.get(v).push(h)}for(let h of p.values())h.sort(Je),h.forEach((v,S)=>m.set(v.id,S+1));let f=new Map,d=l.filter(h=>!u.has(h.id)).map(h=>h.id);if(d.length&&i.dataSource==="live"){try{for(let h=0;h<d.length;h+=200){let S=d.slice(h,h+200).map(w=>encodeURIComponent(w)).join(","),C=await Ft(`mane_entries?select=id%2Cteam_psychubes%2Cteam_resonance_codes&id=in.(${S})`);for(let w of C||[])f.set(w.id,w)}}catch(h){console.warn("Could not load extra daily builds:",h)}if(!e.isConnected||a!==Va)return}let b=new Map(i.maneMaps.map(h=>[h.id,h])),g=N(t)?", ":"、",y=l.map(h=>{let v=b.get(h.map_id),S=v?.section||"new",C=Ie(v?.name||"",S),w=v?me(v.name,t):r("modeMane",{},t),M=v?ws(v.name,S,t):"",$=u.get(h.id),k=m.get(h.id)||0,{psychubes:P,resonanceCodes:F}=Ue($||f.get(h.id)||h),L=Se(h.carry,t),G=(h.team||[]).map(j=>W(j,t)),T=`mane-daily-${h.id}`;Ge.set(T,{mode:"mane",recordId:h.id,dailyDate:n,section:S,mapId:h.map_id,division:h.division,rank:k,title:w,bossEn:M,bossThumb:C.thumb,subtitle:`${ge(S,t)} · ${se(h.division,t)}`,player:h.display_name,carry:L,rawCarry:h.carry,team:h.team,displayTeam:G,psychubes:P,resonanceCodes:F,score:h.score,date:Lt(h.approved_at),related_url:h.related_url});let R=_("Time","时间",t),I=r("fieldBoss",{},t),A=r("fieldDivision",{},t),D=r("colInvestigator",{},t),U=r("colLineup",{},t),J=r("scoreLabel",{},t),re=_("Actions","操作",t),ne=new Set(ue(h.carry).map(Y)),x=Ve(h.team,h.carry),z=x.some(j=>j.type==="char"&&j.char?.portrait)?`<div class="daily-mini-lineup" style="margin-top:4px">${x.slice(0,4).map(j=>{if(j.type==="char"&&j.char?.portrait){let ce=W(j.char.name,t);return`<span class="daily-mini-card${ne.has(j.char?`char:${j.char.id}`:Y(j.raw))?" is-carry":""}" data-open-char="${s(j.char.name)}" role="button" tabindex="0" style="cursor:pointer" title="${s(ce)}"><img src="${s(j.char.portrait)}" alt="${s(ce)}" loading="lazy" decoding="async" /></span>`}return""}).join("")}</div>`:"";return`<tr>
        <td class="cell-daily-time" data-label="${s(R)}">${s(ni(h.approved_at,t))}</td>
        <td class="cell-daily-map" data-label="${s(I)}">${s(w)}</td>
        <td class="cell-daily-div" data-label="${s(A)}">${s(Me(h.division,t))}</td>
        <td class="cell-daily-player" data-label="${s(D)}"><span class="player-name is-clickable is-player-name" data-open-player="${s(h.display_name)}" role="button" tabindex="0">${s(h.display_name)}</span> ${en(h,t)}</td>
        <td class="cell-daily-lineup" data-label="${s(U)}"><div class="carry-line daily-carry-line"><span class="carry-label">${s(r("mainDpsLabel",{},t))}</span><strong>${s(L)}</strong></div><div class="daily-team-text">${s(G.join(g))} ${Sa(h.related_url,r("relatedLink",{},t))}</div>${z}</td>
        <td class="num-col cell-daily-score" data-label="${s(J)}"><span class="score-value">${de(h.score,t)}</span></td>
        <td class="cell-daily-actions" data-label="${s(re)}"><span class="daily-actions-wrap"><button type="button" class="card-trigger daily-action-btn" data-poster="${s(T)}">${s(r("viewCardBtn",{},t))}</button>${$?`<button type="button" class="text-link-btn" data-jump-mane-record="${s(h.id)}" data-jump-section="${s(S)}" data-jump-map="${s(h.map_id)}" data-jump-div="${s(h.division)}">${s(r("dailyJumpBtn",{},t))}</button>`:""}</span></td>
      </tr>`}).join("");e.innerHTML=`<p class="board-foot">${s(r("dailyCountFoot",{n:l.length,date:n},t))}</p>
      <div class="table-scroll"><table class="archive-table table-mane-daily">
        <thead><tr><th>${s(_("Time","时间",t))}</th><th>${s(r("fieldBoss",{},t))}</th><th>${s(r("fieldDivision",{},t))}</th><th>${s(r("colInvestigator",{},t))}</th><th>${s(r("mainDpsLabel",{},t))} / ${s(r("colLineup",{},t))}</th><th class="num-col">${s(r("scoreLabel",{},t))}</th><th style="text-align:right">${s(_("Actions","操作",t))}</th></tr></thead>
        <tbody>${y}</tbody>
      </table></div>`}catch{e.isConnected&&a===Va&&(e.textContent=_("Unable to load daily scores right now. Click Refresh to try again.","成绩暂时无法读取，请点击刷新。",t))}}function yo(){let e=E();if(i.manePage==="daily")return go();let t=Fe("new"),a=Fe("rerun"),n=Fe(i.maneSection);i.maneMaps.length&&!n.some(x=>x.id===i.maneMapId)&&(i.maneMapId=n[0]?.id||"");let o=`
    <div class="section-bar">
      <div class="section-tabs" role="group" aria-label="${s(r("sectionLabel",{},e))}">
        <button type="button" class="section-tab-btn ${i.maneSection==="new"?"active":""}" data-mane-section="new">
          <span>${s(ge("new",e))}</span>
          <span class="tab-count">${t.length}</span>
        </button>
        <button type="button" class="section-tab-btn ${i.maneSection==="rerun"?"active":""}" data-mane-section="rerun">
          <span>${s(ge("rerun",e))}</span>
          <span class="tab-count">${a.length}</span>
        </button>
      </div>
      <button type="button" class="ghost-btn icon-btn section-refresh-btn" data-action="refresh" title="${s(r("btnRefresh",{},e))}" aria-label="${s(r("btnRefresh",{},e))}"><img class="uttu-micro-icon" src="./assets/uttu/btn_reset.webp" alt="" aria-hidden="true" /><span class="btn-label">${s(r("btnRefresh",{},e))}</span></button>
    </div>`;if(i.manePage==="rules")return So();if(i.manePage==="players")return $o();if(i.manePage==="totals")return o+vo(n[0]?.edition||"",n);let c=n.find(x=>x.id===i.maneMapId),l=Ie(c?.name||"",i.maneSection),u=zn(c?.name||"",e),m=c?me(c.name,e):r("navScores",{},e),p=c?ws(c.name,i.maneSection,e):"",f=c?xn(c.name,e):[],d=c?Dn(c.name,i.maneSection,e):"",b=l.hero&&l.hero!==l.thumb,g=new Map,y=new Map;for(let x of i.maneScores)if(x.division===i.maneDivision){g.set(x.map_id,(g.get(x.map_id)||0)+1);let z=y.get(x.map_id);(!z||Je(x,z)<0)&&y.set(x.map_id,x)}let h=i.maneScores.filter(x=>x.map_id===i.maneMapId&&x.division==="zero").length,v=i.maneScores.filter(x=>x.map_id===i.maneMapId&&x.division==="max").length,S=i.maneScores.filter(x=>x.map_id===i.maneMapId&&x.division===i.maneDivision).sort(Je),C=S[0]||null,w=os(S,i.maneRoleMode,x=>x.carry,e),M=new Map(w.map(([x,z])=>[x,z.label]));i.maneCarry&&!M.has(i.maneCarry)&&(i.maneCarry="");let $=le(i.maneQuery),k=!!(i.maneCarry||i.maneAfflatus||$),P=S.map((x,z)=>({record:x,rank:z+1})).filter(({record:x})=>{let z=i.maneRoleMode==="member"?Ct(x.team,x.carry):ue(x.carry);return i.maneCarry&&!z.some(j=>Y(j)===i.maneCarry)||i.maneAfflatus&&!z.some(j=>Pi(j,i.maneAfflatus))?!1:$?le(x.display_name).includes($)||ue(x.carry).some(j=>kt(j,$))||(x.team||[]).some(j=>kt(j,$)):!0}),F=P.map(({record:x,rank:z})=>{let j=`mane-${x.id}`,ce=Se(x.carry,e),ee=(x.team||[]).map(_e=>W(_e,e)),{psychubes:q,resonanceCodes:we}=Ue(x);Ge.set(j,{mode:"mane",recordId:x.id,section:i.maneSection,mapId:c?.id||i.maneMapId,division:i.maneDivision,rank:z,title:m,bossEn:p,bossThumb:l.thumb,subtitle:`${ge(i.maneSection,e)} · ${se(i.maneDivision,e)}`,player:x.display_name,carry:ce,rawCarry:x.carry,team:x.team,displayTeam:ee,psychubes:q,resonanceCodes:we,score:x.score,date:be(x.created_at,e),related_url:x.related_url});let $e=z<=3?`top-${z} is-podium`:"is-regular",ve=i.highlightRecordId===j?"is-highlighted":"",fe=en(x,e);return`
      <article class="rank-row ${$e} ${ve}" data-record-row="${s(j)}">
        <div>${Vt(z,e)}</div>
        <div class="player-cell">
          <span class="player-name is-clickable is-player-name" data-open-player="${s(x.display_name)}" role="button" tabindex="0">${s(x.display_name)}</span>
          <div class="player-meta">
            <span title="${s(be(x.created_at,e))}">${s(Wt(x.created_at,e))}</span>
            ${Sa(x.related_url,r("videoGuideLink",{},e))}
            ${fe}
          </div>
        </div>
        <div class="lineup-cell">
          <div class="carry-line">
            <span class="carry-label">${s(r("mainDpsLabel",{},e))}</span>
            <span>${s(ce)}</span>
          </div>
          ${pn(x.team,x.carry,q,e)}
        </div>
        ${ji({mode:"mane",record:x,rank:z,pid:j,psychubes:q,resonanceCodes:we,boardPeak:C,mapName:c?.name||"",stageFastest:null,lang:e})}
        <div class="result-cell">
          <div class="peak-score-ticket">
            <div class="peak-score-text">
              <span class="peak-label">${s(r("scoreLabel",{},e))}</span>
              <span class="score-value">${de(x.score,e)}</span>
            </div>
            ${Ys(x.score,e)}
          </div>
          <div class="row-actions">
            <button type="button" class="card-trigger" data-poster="${s(j)}">${s(r("viewCardBtn",{},e))}</button>
          </div>
        </div>
      </article>`}).join(""),L=k?`${P.length} / ${S.length}`:`${Me(i.maneDivision,e)} · ${ie(S.length,e)}`,G=i.maneSection==="new"?r("weaknessLabel",{},e):r("favoredLabel",{},e),T=(l.weakness||[]).length?`<span class="glance-weakness"><span class="glance-label">${s(G)}</span>${l.weakness.map(x=>{let z=he[x];return z?`<span class="glance-aff-chip"><img src="${s(z.icon)}" alt="" aria-hidden="true" />${s(Le(x,e))}</span>`:""}).join("")}</span>`:"",R=c?Es(c.name,C?.score||0,e):null,I=R?.thresholds?.length?R.thresholds:[],A=i.maneSelectedAppraisal>=0&&i.maneSelectedAppraisal<I.length?i.maneSelectedAppraisal:-1,D=A>=0?I[A]:null,U=I.length?`<div class="boss-appraisal-strip" title="${s(r("appraisalClickHint",{},e))}">
         <div class="appraisal-rail">
           ${I.map((x,z)=>`
             <button type="button" class="appraisal-step ${x.reached?"is-cleared":""} ${A===z?"is-selected":""}" data-select-appraisal="${z}" aria-pressed="${A===z}" title="${s(x.scoreLabel)} · ${s(r("appraisalClickHint",{},e))}">
               <span class="appraisal-roman">${s(x.roman||Et(z+1))}</span>
               <span class="appraisal-val">${s(x.scoreLabel)}</span>
             </button>`).join("")}
         </div>
       </div>
       ${D?`
         <div class="appraisal-callout" role="region" aria-label="${s(r("appraisalActiveLabel",{},e))}">
           <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
             <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
               <strong>${s(r("rowAppraisalStage",{roman:D.roman||Et(A+1)},e))} · ${s(D.scoreLabel)}</strong>
               ${D.reached?`<span class="dossier-pill" style="border-color:rgba(130,196,136,0.52);color:#b5ebb9;background:rgba(84,152,92,0.2)">✓ ${s(r("appraisalClearedBadge",{},e))}</span>`:""}
             </div>
             <button type="button" class="text-link-btn" data-action="toggle-mane-mech">${s(i.maneMechOpen?r("btnCollapseMech",{},e):r("btnExpandMech",{},e))}</button>
           </div>
           <p>${Ke(D.desc,e)}</p>
         </div>`:""}`:"",J=i.maneScores.filter(x=>x.map_id===i.maneMapId),re=!!(k||i.maneRoleMode!=="carry"),ne=(i.maneCarry?1:0)+(i.maneAfflatus?1:0)+($?1:0)+(i.maneRoleMode==="member"?1:0);return`
    ${o}
    <div class="board-grid">
      <aside class="sidebar-panel ${i.mobileFilterOpen?"is-filter-open":""}" aria-label="${s(r("headingLineupFilter",{},e))}">
        <div class="sidebar-dossier-block">
          ${Kt(r("headingSurvey",{},e),r("headingSurveyEn",{},e),Me(i.maneDivision,e))}
          <div class="dossier-list" role="listbox" aria-label="${s(r("headingSurvey",{},e))}">
            ${n.map((x,z)=>{let j=g.get(x.id)||0,ce=y.get(x.id),ee=gt(x),q=Ie(x.name,i.maneSection),we=me(x.name,e),$e=x.edition?`v${x.edition}`:q.version?`v${q.version}`:"",ve=(q.weakness||[]).length?`<span class="dossier-aff-icons">${q.weakness.map(_e=>{let St=he[_e];return St?.icon?`<img src="${s(St.icon)}" alt="${s(Le(_e,e))}" loading="lazy" decoding="async" />`:""}).join("")}</span>`:"",fe=x.opens_at?`${i.maneSection==="new"&&$e?`${$e} · `:""}${r("opensAt",{time:ms(x.opens_at,e)},e)}`:$e||ge("rerun",e);return`
                <button type="button" class="dossier-item ${x.id===i.maneMapId?"active":""} ${ee?"":"is-upcoming"} ${q.thumb?"has-boss-bg":""}" data-mane-map="${s(x.id)}" title="${s(we)} (${s(ee?ie(j,e):_("Opening Soon","待开放",e))})">
                  ${q.thumb?`<span class="dossier-boss-art" style="background-image:url('${s(q.thumb)}');background-position:${s(q.pos)}" aria-hidden="true"></span>`:""}
                  <span class="survey-num-box" aria-hidden="true">${z+1}</span>
                  <span class="dossier-main">
                    <span class="dossier-name">${s(we)}</span>
                    <span class="dossier-meta-line">
                      ${ve}
                      <span class="dossier-sub">${s(fe)}</span>
                    </span>
                  </span>
                  <span class="dossier-right-col">
                    ${ee&&ce?`<span class="dossier-peak-preview">${s(ct(ce.score,e))}</span>`:""}
                    <span class="dossier-badge">${s(ee?ie(j,e):_("Soon","待开放",e))}</span>
                  </span>
                </button>`}).join("")||`<p class="sidebar-note">${s(r("emptyTitleLoading",{},e))}</p>`}
          </div>
        </div>

        <div class="sidebar-portrayal-block">
          ${Kt(r("headingPortrayal",{},e),r("headingPortrayalEn",{},e))}
          <div class="portrayal-control-row">
            <div class="segmented-toggle">
              <button type="button" class="seg-btn ${i.maneDivision==="zero"?"active":""}" data-mane-div="zero">
                <span>${s(se("zero",e))}</span><small>${s(ie(h,e))}</small>
              </button>
              <button type="button" class="seg-btn ${i.maneDivision==="max"?"active":""}" data-mane-div="max">
                <span>${s(se("max",e))}</span><small>${s(ie(v,e))}</small>
              </button>
            </div>
            <button type="button" class="mobile-filter-toggle ${i.mobileFilterOpen?"open":""} ${ne?"has-active":""}" data-action="toggle-mobile-filter" aria-expanded="${i.mobileFilterOpen}">
              <img class="uttu-micro-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
              <span>${s(r("mobileFilterBtn",{},e))}${ne?` (${ne})`:""}</span>
              <span class="filter-caret" aria-hidden="true">${i.mobileFilterOpen?"▴":"▾"}</span>
            </button>
          </div>
        </div>

        <div class="lineup-filter-box">
          <div class="ig-heading">
            <span class="ig-heading-left">
              <span class="ig-tri" aria-hidden="true">▶</span>
              <span class="ig-cn">${s(r("headingLineupFilter",{},e))}</span>
              <span class="ig-bar" aria-hidden="true"></span>
              <span class="ig-en">${s(r("headingLineupFilterEn",{},e))}</span>
            </span>
            <button type="button" class="filter-reset-btn" data-action="reset-mane-filter" ${re?"":"disabled"} title="${s(r("clearFilter",{},e))}">
              <img src="./assets/uttu/btn_reset.webp" alt="" aria-hidden="true" />
              <span>${s(r("resetFilter",{},e))}</span>
            </button>
          </div>

          <div class="role-mode-toggle" role="group" aria-label="${s(r("headingLineupFilter",{},e))}">
            <button type="button" class="role-pill ${i.maneRoleMode==="carry"?"active":""}" data-mane-role="carry">${s(r("roleCarryOnly",{},e))}</button>
            <button type="button" class="role-pill ${i.maneRoleMode==="member"?"active":""}" data-mane-role="member">${s(r("roleAnyMember",{},e))}</button>
          </div>

          <div class="field" style="margin-bottom:8px">
            <select id="maneCarrySelect" class="filter-select" aria-label="${s(i.maneRoleMode==="carry"?r("allCarriesOption",{},e):r("allMembersOption",{},e))}">
              <option value="">${s(i.maneRoleMode==="carry"?`${r("allCarriesOption",{},e)} (${w.length})`:`${r("allMembersOption",{},e)} (${w.length})`)}</option>
              ${De(w.map(([x,z])=>[x,`${z.label} (${z.count})`]),i.maneCarry)}
            </select>
          </div>

          ${Bi(i.maneAfflatus,"data-mane-aff",e)}

          <div class="search-input-wrap">
            <img class="search-input-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
            <input id="maneSearchInput" class="filter-input has-icon" type="search" placeholder="${s(r("searchPlaceholderMane",{},e))}" value="${s(i.maneQuery)}" aria-label="${s(r("searchPlaceholderMane",{},e))}" />
          </div>
        </div>

        ${Ii(S,x=>x.carry,i.maneCarry,"mane",e)}

        <div class="sidebar-note">
          ${s(i.maneSection==="rerun"?r("sidebarNoteRerun",{},e):r("sidebarNoteMane",{},e))}
        </div>
      </aside>

      <section class="board-panel" aria-label="${s(r("maneTitle",{},e))}">
        <div class="board-header ${l.thumb?"has-boss-art":""}">
          <span class="boss-stamp-edge" aria-hidden="true"></span>
          ${l.thumb?`<div class="boss-header-backdrop" style="background-image:url('${s(l.thumb)}');background-position:${s(l.pos)}" aria-hidden="true"></div>`:""}
          <span class="boss-wanted-wm" aria-hidden="true">WANTED</span>
          ${b?`<img class="boss-header-cutout" src="${s(l.hero)}" alt="" aria-hidden="true" loading="eager" fetchpriority="high" decoding="async" />`:""}
          <div class="boss-header-scrim" aria-hidden="true"></div>
          <div class="board-title-stack">
            <div class="boss-tips-row">
              <span class="boss-tips-label">${s(r("tipsLabel",{},e))}</span>
              ${T}
              ${f.map(x=>`<span class="tip-paper-tag">${s(x)}</span>`).join("")}
            </div>
            <div class="boss-headline-wrap">
              <h2>${s(m)}</h2>
              ${p?`<span class="boss-en-sub">${s(p)}</span>`:""}
            </div>
            <div class="boss-quick-glance">
              <span class="glance-meta">${s([i.maneSection==="new"&&c?.edition?`v${c.edition}`:"",u?.turns?ke(u.turns,e):"",c?.opens_at?r("opensAt",{time:ms(c.opens_at,e)},e):""].filter(Boolean).join(" · "))}</span>
              ${u?`<button type="button" class="mech-toggle-btn ${i.maneMechOpen?"active":""}" data-action="toggle-mane-mech" aria-expanded="${i.maneMechOpen}">${s(i.maneMechOpen?r("btnCollapseMech",{},e):r("btnExpandMech",{},e))}</button>`:""}
              ${d?`<a class="text-link-btn" href="${s(d)}" target="_blank" rel="noopener noreferrer">${s(r("bossWikiLink",{},e))}</a>`:""}
              ${i.maneCarry?`<span class="glance-active-chip">${s(i.maneRoleMode==="carry"?r("mainDpsLabel",{},e):r("roleAnyMember",{},e))}: ${s(M.get(i.maneCarry)||"")}</span>`:""}
              ${i.maneAfflatus?`<span class="glance-active-chip">${s(Le(i.maneAfflatus,e))}</span>`:""}
              ${k?`<button type="button" class="glance-clear-btn" data-action="reset-mane-filter">✕ ${s(r("clearFilter",{},e))}</button>`:""}
            </div>
            ${U}
          </div>
          <div class="boss-peak-widget">
            <div class="boss-peak-eyebrow">
              <span>${s(r("bossPeakLabel",{},e))}</span>
              <span class="boss-peak-count">${s(L)}</span>
            </div>
            ${C?`<div class="peak-score-ticket">
                   <div class="peak-score-text">
                     <span class="peak-label is-player-name">${s(C.display_name)}</span>
                     <span class="score-value">${de(C.score,e)}</span>
                   </div>
                   ${Ys(C.score,e)}
                 </div>`:`<div class="peak-score-ticket"><div class="peak-score-text"><span class="peak-label">${s(r("emptyTitleEmpty",{},e))}</span><span class="score-value">—</span></div></div>`}
            <div class="boss-peak-actions">
              ${i.connected&&gt(c)?`<button type="button" class="paper-btn boss-submit-btn" data-action="open-submit">${s(r("submitThisBoss",{},e))}</button>`:""}
            </div>
          </div>
        </div>

        ${mo(u,e)}

        ${zi("mane",S,J,e)}

        ${P.length?`<div class="rank-list">
               <div class="rank-list-head">
                 <span>${s(r("colRank",{},e))}</span><span>${s(r("colInvestigator",{},e))}</span><span>${s(r("colLineup",{},e))}</span><span>${s(r("colTactical",{},e))}</span><span class="col-right">${s(r("colScoreGrade",{},e))}</span>
               </div>
               ${F}
             </div>`:`<div class="empty-state">
               <span class="empty-glyph">✦</span>
               <h3>${s(i.loading?r("emptyTitleLoading",{},e):S.length?r("emptyTitleFiltered",{},e):c&&!gt(c)?_("Opening Soon","暂未开放",e):r("emptyTitleEmpty",{},e))}</h3>
               <p>${s(i.loading?r("statusSyncing",{},e):S.length?r("emptyDescFiltered",{},e):c&&!gt(c)?_(`Scheduled to open on ${be(c.opens_at,e)}. Submissions will unlock automatically.`,`预计于 ${be(c.opens_at,e)} 开放，届时将自动开启投稿。`,e):r("emptyDescMane",{},e))}</p>
               ${S.length?`<button type="button" class="outline-btn" data-action="reset-mane-filter">${s(r("clearFilter",{},e))}</button>`:i.connected&&gt(c)?`<button type="button" class="copper-btn" data-action="open-submit">${s(r("emptyActionSubmit",{},e))}</button>`:""}
             </div>`}
        <div class="board-foot">
          <span>${s(r("boardFootMane",{},e))}</span>
        </div>
      </section>
    </div>`}function vo(e,t=[]){let a=E(),n=i.maneSection==="new",o=t.length,c=Gs(i.maneTotals,i.maneSection,n?null:"",i.maneDivision,n?t.map(p=>p.id):null,a),l=N(a)?", ":"、",u=pe()&&i.dataSource==="offline"?`<button type="button" class="paper-btn btn-export-offline" data-action="export-offline-excel">${s(r("btnExportExcel",{},a))}</button>`:"",m=c.length?Math.max(1,Number(c[0].total||1n)):1;return`
    <div class="board-panel">
      <div class="board-header">
        <div class="board-title-stack">
          <div class="board-survey-tag"><span>${s(r("totalsEyebrow",{},a))}</span></div>
          <div class="boss-headline-wrap">
            <h2>${s(r("totalsTitle",{},a))}</h2>
            <span class="boss-en-sub">${s(ge(i.maneSection,a))}</span>
          </div>
          <div class="paper-tag-row">
            <span class="paper-tag">${s(se(i.maneDivision,a))}</span>
            <span class="paper-tag dark">${s(yn(o,a))}</span>
          </div>
        </div>
        <div class="board-header-right">
          ${u}
          <div class="segmented-toggle" style="min-width:210px">
            <button type="button" class="seg-btn ${i.maneDivision==="zero"?"active":""}" data-mane-div="zero"><span>${s(se("zero",a))}</span></button>
            <button type="button" class="seg-btn ${i.maneDivision==="max"?"active":""}" data-mane-div="max"><span>${s(se("max",a))}</span></button>
          </div>
        </div>
      </div>

      <div class="totals-methodology">
        <div class="method-item">${s(r("totalsMethodScope",{},a))}</div>
        <div class="method-item">${s(r("totalsMethodZero",{},a))}</div>
        <div class="method-item">${s(r("totalsMethodMerge",{},a))}</div>
      </div>

      ${c.length?`<div class="table-scroll">
            <table class="archive-table table-mane-totals">
              <thead><tr><th style="width:76px">${s(r("colRank",{},a))}</th><th>${s(r("mainDpsLabel",{},a))}</th><th>${s(_("Per-Boss Best Breakdown","各图最高分明细",a))}</th><th class="num-col">${s(_("Total Score","调查总分",a))}</th></tr></thead>
              <tbody>
                ${c.map((p,f)=>{let d=Math.min(100,Math.max(4,Math.round(Number(p.total||0n)/m*100)));return`
                    <tr>
                      <td class="cell-rank">${Vt(f+1,a)}</td>
                      <td class="cell-entity">
                        <div style="display:flex;align-items:center;gap:6px">
                          <span data-open-char="${s(p.carry_cn||p.carry_name)}" role="button" tabindex="0" style="cursor:pointer;display:inline-flex" title="${s(p.carry_name)}">${Fi(p.carry_cn||p.carry_name,a)}</span>
                          <button type="button" class="entity-jump-btn" data-jump-mane-carry="${s(p.carry_key)}" data-jump-carry-name="${s(p.carry_name)}" data-jump-map="${s(p.map_scores?.[0]?.map_id||"")}" title="${s(p.carry_name)}">
                            <span style="min-width:0">
                              <strong style="font-family:var(--font-serif);font-size:15px">${s(p.carry_name)}</strong>
                            </span>
                            <span class="entity-jump-arrow" aria-hidden="true">↗</span>
                          </button>
                        </div>
                      </td>
                      <td class="cell-detail">
                        <details class="map-breakdown">
                          <summary>${s(r("totalsBreakdownSummary",{count:p.map_count},a))}${o?` / ${o}`:""}</summary>
                          <ul>
                            ${(p.map_scores||[]).map(b=>{let g=Ie(b.name,i.maneSection);return`
                              <li>
                                ${g?.thumb?`<img class="breakdown-boss-thumb" src="${s(g.thumb)}" alt="" aria-hidden="true" loading="lazy" decoding="async" />`:""}
                                <strong>${s(me(b.name,a))}</strong> · <span style="display:inline;color:var(--copper-bright)">${de(b.score,a)}</span>
                                <button type="button" class="text-link-btn" style="margin-left:8px" data-jump-mane-carry="${s(p.carry_key)}" data-jump-carry-name="${s(p.carry_name)}" data-jump-map="${s(b.map_id)}">${s(r("totalsWatchMap",{},a))}</button>
                                <span>${s(r("colInvestigator",{},a))}: <em class="is-player-name" style="font-style:normal">${s(b.player)}</em> · ${s((b.team||[]).map(y=>W(y,a)).join(l))}</span>
                              </li>`}).join("")}
                          </ul>
                        </details>
                      </td>
                      <td class="num-col cell-primary" data-label="${s(_("Total Score","调查总分",a))}">
                        <span class="score-value">${de(p.total,a)}</span>
                        <div class="totals-bar-track"><div class="totals-bar-fill" style="width:${d}%"></div></div>
                      </td>
                    </tr>`}).join("")}
              </tbody>
            </table>
          </div>`:`<div class="empty-state"><span class="empty-glyph">✦</span><h3>${s(it.has("maneTotals")||i.loading?r("emptyTitleLoading",{},a):r("totalsEmpty",{},a))}</h3></div>`}
      <div class="board-foot">
        <span>${s(se(i.maneDivision,a))} · ${s(ie(c.length,a))}</span>
      </div>
    </div>`}function $o(){let e=E(),t=N(e)?"en":"zh-CN",a={all:r("playersScopeAll",{},e),new:r("playersScopeNew",{},e),rerun:r("playersScopeRerun",{},e)},n={all:r("playersDivAll",{},e),zero:se("zero",e),max:se("max",e)},o=Fe("new"),c=Fe("rerun"),l=i.manePlayerScope==="new"?o:i.manePlayerScope==="rerun"?c:[...o,...c],u=new Map(l.map(d=>[d.id,d])),m=new Map;for(let d of i.maneScores){if(!u.has(d.map_id)||i.manePlayerDiv!=="all"&&d.division!==i.manePlayerDiv)continue;let b=`${d.map_id}::${d.division}`;m.has(b)||m.set(b,[]),m.get(b).push(d)}let p=new Map;for(let d of m.values())d.sort(Je),d.forEach((b,g)=>{let y=g+1,h=le(b.display_name);if(!h)return;let v=p.get(h);v||(v={name:b.display_name,recordCount:0,firstCount:0,podiumCount:0,bestScore:0n,bestLabel:"",carryCounts:new Map,entries:[]},p.set(h,v));let S=u.get(b.map_id),C=S?me(S.name,e):r("modeMane",{},e),w=BigInt(b.score||0);v.recordCount+=1,y===1&&(v.firstCount+=1),y<=3&&(v.podiumCount+=1);for(let M of ue(b.carry)){let $=ae(M);if(!$)continue;let k=v.carryCounts.get($.id);k?k.count+=1:v.carryCounts.set($.id,{char:$,count:1})}w>v.bestScore&&(v.bestScore=w,v.bestLabel=`${C} · ${Me(b.division,e)}`),v.entries.push({id:b.id,section:S?.section||"new",mapId:b.map_id,mapName:C,division:b.division,rank:y,score:w,carry:Se(b.carry,e)})});let f=[...p.values()].map(d=>(d.entries.sort((b,g)=>b.rank-g.rank||(g.score>b.score?1:g.score<b.score?-1:0)),d.favChars=[...d.carryCounts.values()].sort((b,g)=>g.count-b.count).slice(0,3),d)).sort((d,b)=>b.recordCount-d.recordCount||b.firstCount-d.firstCount||b.podiumCount-d.podiumCount||(b.bestScore>d.bestScore?1:b.bestScore<d.bestScore?-1:0)||String(d.name).localeCompare(String(b.name),t));return`
    <div class="section-bar">
      <div class="section-tabs" role="group" aria-label="${s(r("sectionLabel",{},e))}">
        ${Object.entries(a).map(([d,b])=>`<button type="button" class="section-tab-btn ${d===i.manePlayerScope?"active":""}" data-mane-player-scope="${d}">${s(b)}</button>`).join("")}
      </div>
      <div class="section-tabs" role="group" aria-label="${s(r("fieldDivision",{},e))}">
        ${Object.entries(n).map(([d,b])=>`<button type="button" class="outline-btn ${d===i.manePlayerDiv?"selected":""}" data-mane-player-div="${d}">${s(b)}</button>`).join("")}
      </div>
    </div>

    <div class="board-panel">
      <div class="board-header">
        <div class="board-title-stack">
          <div class="boss-headline-wrap">
            <h2>${s(r("playersManeTitle",{},e))}</h2>
            <span class="boss-en-sub">Hall of Fame</span>
          </div>
          <div class="paper-tag-row">
            <span class="paper-tag">${s(a[i.manePlayerScope])}</span>
            <span class="paper-tag dark">${s(n[i.manePlayerDiv])}</span>
          </div>
        </div>
        <span class="count-tag">${s(ie(f.length,e))}</span>
      </div>

      ${f.length?`<div class="table-scroll">
            <table class="archive-table table-mane-players">
              <thead>
                <tr>
                  <th style="width:70px">${s(r("colRank",{},e))}</th>
                  <th>${s(_("Timekeeper","调查员",e))}</th>
                  <th>${s(_("Honors & Active Rankings","荣誉分布与持榜明细",e))}</th>
                  <th class="num-col">${s(r("playersBestScore",{},e))}</th>
                  <th class="num-col" style="width:128px">${s(r("playersHoldings",{},e))}</th>
                </tr>
              </thead>
              <tbody>
                ${f.map((d,b)=>`
                  <tr>
                    <td class="cell-rank">${Vt(b+1,e)}</td>
                    <td class="cell-entity">
                      <div style="display:flex;flex-direction:column;gap:4px">
                        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                          <span class="player-name is-clickable is-player-name" data-open-player="${s(d.name)}" role="button" tabindex="0">${s(d.name)}</span>
                          <button type="button" class="text-link-btn" data-jump-mane-player="${s(d.name)}" data-jump-section="${s(d.entries[0]?.section||"new")}" data-jump-map="${s(d.entries[0]?.mapId||"")}" data-jump-div="${s(d.entries[0]?.division||"zero")}">${s(r("totalsWatchMap",{},e))}</button>
                        </div>
                        ${d.favChars.length?`
                          <div class="hof-fav-chars">
                            ${d.favChars.map(({char:g})=>{let y=W(g.name,e);return g.portrait?`<img src="${s(g.portrait)}" alt="${s(y)}" title="${s(y)}" data-open-char="${s(g.name)}" role="button" tabindex="0" style="cursor:pointer" loading="lazy" decoding="async" />`:""}).join("")}
                          </div>`:""}
                      </div>
                    </td>
                    <td class="cell-detail">
                      <div class="honor-badges-row hof-medals">
                        ${d.firstCount?`<span class="hof-crown-pill">♛ ${s(r("hofCrownsLabel",{},e))} ×${d.firstCount}</span>`:""}
                        ${d.podiumCount?`<span class="honor-chip bronze">${s(r("hofPodiumsLabel",{},e))} ×${d.podiumCount}</span>`:""}
                      </div>
                      <details class="map-breakdown">
                        <summary>${s(r("playersExpandRecords",{n:d.recordCount},e))}</summary>
                        <ul>
                          ${d.entries.map(g=>`
                            <li>
                              <strong>#${g.rank} ${s(g.mapName)}</strong> (${s(Me(g.division,e))}) ·
                              <span style="display:inline;color:var(--copper-bright)">${de(g.score,e)}</span>
                              <button type="button" class="text-link-btn" style="margin-left:8px" data-jump-mane-record="${s(g.id)}" data-jump-section="${s(g.section)}" data-jump-map="${s(g.mapId)}" data-jump-div="${s(g.division)}">${s(r("totalsWatchMap",{},e))}</button>
                              <span>${s(r("mainDpsLabel",{},e))}: ${s(g.carry)}</span>
                            </li>`).join("")}
                        </ul>
                      </details>
                    </td>
                    <td class="num-col cell-secondary" data-label="${s(r("playersBestScore",{},e))}">
                      <div class="cell-metric-val">
                        <span class="score-value" style="font-size:15.5px">${de(d.bestScore,e)}</span>
                        <div class="cell-metric-sub">${s(d.bestLabel)}</div>
                      </div>
                    </td>
                    <td class="num-col cell-primary" data-label="${s(r("playersHoldings",{},e))}"><span class="score-value">${d.recordCount}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:`<div class="empty-state"><span class="empty-glyph">♙</span><h3>${s(r("playersEmpty",{},e))}</h3></div>`}
      <div class="board-foot">
        <span>${s(r("playersManeFoot",{},e))}</span>
      </div>
    </div>`}function So(){let e=E(),t=r("rulesManeItems",{},e)||[];return`
    ${wa("mane-rules",e)}
    <div class="rules-grid">
      ${t.map(([a,n,o])=>`
        <article class="rule-card">
          <span class="rule-num">${s(a)}</span>
          <h3>${s(n)}</h3>
          <p>${s(o)}</p>
        </article>`).join("")}
    </div>`}function wo(e,t,a=E()){let n=e?.enemies||[];if(!n.length)return[];let c=String(t?.enemies||"").split("+").map(l=>l.trim()).filter(Boolean);return n.map((l,u)=>{let m=c[u]||"",p=m.match(/[（(]([^）)]+)[）)]/),f=m.match(/×\s*(\d+)/),d=p?`${p[1]}${f?` ×${f[1]}`:""}`:"";return{name:N(a)?l.en:l.name,icon:l.icon,hp:d}})}function _o(){let e=E();if(i.fbPage==="rules")return Eo();if(i.fbPage==="carries")return ko();if(i.fbPage==="players")return Co();let t=i.fbVersions.find(A=>A.id===i.fbVersionId),a=Ot(t),n=Te(i.fbVersionId);i.fbVersions.length&&!n.some(A=>A.id===i.fbStageId)&&(i.fbStageId=n[0]?.id||"");let o=n.find(A=>A.id===i.fbStageId),c=jn(o,e),l=Pa(o),u=o?wt(o.name,e):r("fbTitle",{},e),m=u.split(/\s*[\/／]\s*/).map(A=>A.trim()).filter(Boolean),p=wo(l,c,e),f=N(e)?l?.wikiEn:l?.wikiZh,d=new Map,b=new Map;for(let A of i.fbRecords)if(A.group_code===i.fbGroup){d.set(A.stage_id,(d.get(A.stage_id)||0)+1);let D=b.get(A.stage_id);(D===void 0||Number(A.rounds)<D)&&b.set(A.stage_id,Number(A.rounds))}let g=i.fbRecords.filter(A=>A.stage_id===i.fbStageId&&A.group_code==="zero").length,y=i.fbRecords.filter(A=>A.stage_id===i.fbStageId&&A.group_code==="max").length,h=i.fbRecords.filter(A=>A.stage_id===i.fbStageId&&A.group_code===i.fbGroup).sort(ot),v=h[0]||null,S=os(h,i.fbRoleMode,A=>A.carry_name,e),C=new Map(S.map(([A,D])=>[A,D.label]));i.fbCarry&&!C.has(i.fbCarry)&&(i.fbCarry="");let w=le(i.fbQuery),M=i.fbGroup==="zero"&&i.fbResonanceOnly,$=!!(i.fbCarry||i.fbAfflatus||w||M),k=h.map((A,D)=>({record:A,rank:D+1})).filter(({record:A})=>{if(M&&!A.resonance_ten)return!1;let D=Ct(A.team,A.carry_name),U=i.fbRoleMode==="member"?D:ue(A.carry_name);return i.fbCarry&&!U.some(J=>Y(J)===i.fbCarry)||i.fbAfflatus&&!U.some(J=>Pi(J,i.fbAfflatus))?!1:w?le(A.display_name).includes(w)||ue(A.carry_name).some(J=>kt(J,w))||D.some(J=>kt(J,w))||(A.team||[]).some(J=>le(J).includes(w)):!0}),P=i.fbArchives.filter(A=>!M&&A.stage_id===i.fbStageId&&A.group_code===i.fbGroup).sort((A,D)=>A.display_order-D.display_order),F=k.map(({record:A,rank:D})=>{let U=`fb-${A.id}`,J=Se(A.carry_name,e),re=dn(A.team)?A.team:(A.team||[]).map(q=>W(q,e)),{psychubes:ne,resonanceCodes:x}=Ue(A);Ge.set(U,{mode:"flashback",recordId:A.id,versionId:t?.id||i.fbVersionId,stageId:o?.id||i.fbStageId,group:i.fbGroup,rank:D,title:u,bossEn:c?.code||"",bossThumb:l?.hero||"",subtitle:`${t?Ce(t,e):""} · ${se(i.fbGroup,e)}`,player:A.display_name,carry:J,rawCarry:A.carry_name,team:A.team,displayTeam:re,psychubes:ne,resonanceCodes:x,resonanceTen:!!(A.group_code==="zero"&&A.resonance_ten),rounds:A.rounds,date:be(A.created_at,e),related_url:A.related_url});let z=D<=3?`top-${D} is-podium`:"is-regular",j=i.highlightRecordId===U?"is-highlighted":"",ce=en(A,e),ee=Number(A.rounds)<=2;return`
      <article class="rank-row ${z} ${j}" data-record-row="${s(U)}">
        <div>${Vt(D,e)}</div>
        <div class="player-cell">
          <span class="player-name is-clickable is-player-name" data-open-player="${s(A.display_name)}" role="button" tabindex="0">${s(A.display_name)}</span>
          <div class="player-meta">
            <span title="${s(be(A.created_at,e))}">${s(Wt(A.created_at,e))}</span>
            ${Sa(A.related_url,r("videoGuideLink",{},e))}
            ${A.group_code==="zero"&&A.resonance_ten?vi(e):""}
            ${ce}
          </div>
        </div>
        <div class="lineup-cell">
          <div class="carry-line">
            <span class="carry-label">${s(r("mainDpsLabel",{},e))}</span>
            <span>${s(J)}</span>
          </div>
          ${pn(A.team,A.carry_name,ne,e)}
        </div>
        ${ji({mode:"flashback",record:A,rank:D,pid:U,psychubes:ne,resonanceCodes:x,boardPeak:null,mapName:"",stageFastest:v,lang:e})}
        <div class="result-cell">
          <span class="round-badge ${ee?"is-fast":""}">${A.rounds}<small>${s(N(e)?Number(A.rounds)===1?"Round":"Rounds":"回合")}</small></span>
          <div class="row-actions">
            <button type="button" class="card-trigger" data-poster="${s(U)}">${s(r("viewCardBtn",{},e))}</button>
          </div>
        </div>
      </article>`}).join(""),L=P.length?`
    <div class="board-foot"><span>${s(r("adminTabHistorical",{},e))} · ${s(se(i.fbGroup,e))}</span></div>
    <div class="table-scroll">
      <table class="archive-table table-fb-archives">
        <thead><tr><th>${s(r("mainDpsLabel",{},e))}</th><th>${s(r("legacyTeamLabel",{},e))}</th><th>${s(r("colInvestigator",{},e))}</th><th class="num-col">${s(r("colRounds",{},e))}</th></tr></thead>
        <tbody>
          ${P.map(A=>`
            <tr>
              <td class="cell-entity" data-label="${s(r("mainDpsLabel",{},e))}">${(A.carry_names||[]).map(D=>s(W(D,e))).join(" / ")}</td>
              <td class="cell-detail" data-label="${s(r("legacyTeamLabel",{},e))}">${s(A.lineup_label)}</td>
              <td class="cell-secondary is-player-name" data-label="${s(r("colInvestigator",{},e))}">${s(A.credited_player)}</td>
              <td class="num-col cell-primary" data-label="${s(r("colRounds",{},e))}">≤ 6R</td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`:"",G=$?`${k.length} / ${h.length}`:`${Me(i.fbGroup,e)} · ${ie(h.length,e)}`,T=i.fbRecords.filter(A=>A.stage_id===i.fbStageId),R=!!($||i.fbRoleMode!=="carry"),I=[i.fbCarry,i.fbAfflatus,w,i.fbRoleMode==="member",M].filter(Boolean).length;return`
    <div class="section-bar fb-section-bar">
      <div class="fb-version-picker">
        <label for="fbVersionSelect" class="fb-version-label">${s(r("versionSelectLabel",{},e))}</label>
        <select id="fbVersionSelect" class="filter-select fb-version-select">
          ${De(i.fbVersions.map(A=>[A.id,Ce(A,e)]),i.fbVersionId)}
        </select>
        ${t&&!a?`<span class="glance-active-chip fb-opens-soon-chip">✦ ${s(_(`Submissions open ${be(t.opens_at,e)}`,`${be(t.opens_at,e)} 自动开放投稿`,e))}</span>`:""}
      </div>
      <button type="button" class="ghost-btn icon-btn section-refresh-btn" data-action="refresh" title="${s(r("btnRefresh",{},e))}" aria-label="${s(r("btnRefresh",{},e))}"><img class="uttu-micro-icon" src="./assets/uttu/btn_reset.webp" alt="" aria-hidden="true" /><span class="btn-label">${s(r("btnRefresh",{},e))}</span></button>
    </div>

    ${wa("fb-board",e)}

    <div class="board-grid">
      <aside class="sidebar-panel ${i.mobileFilterOpen?"is-filter-open":""}" aria-label="${s(r("headingLineupFilter",{},e))}">
        <div class="sidebar-dossier-block">
          ${Kt(r("headingStageSelect",{},e),r("headingStageSelectEn",{},e),Me(i.fbGroup,e))}
          <div class="dossier-list">
            ${n.map(A=>{let D=d.get(A.id)||0,U=b.get(A.id),J=Pa(A),re=wt(A.name,e),ne=(J?.enemies||[]).map(x=>N(e)?x.en:x.name).join(" · ")||`Stage ${A.stage_no}`;return`
                <button type="button" class="dossier-item ${A.id===i.fbStageId?"active":""} ${J?.thumb?"has-boss-bg":""}" data-fb-stage="${s(A.id)}" title="${s(re)} (${s(ie(D,e))})">
                  ${J?.thumb?`<span class="dossier-boss-art" style="background-image:url('${s(J.thumb)}');background-position:${s(J.pos)}" aria-hidden="true"></span>`:""}
                  <span class="survey-num-box" aria-hidden="true">${Et(A.stage_no)}</span>
                  <span class="dossier-main">
                    <span class="dossier-name">${s(re)}</span>
                    <span class="dossier-sub">${s(ne)}</span>
                  </span>
                  <span class="dossier-right-col">
                    ${U!==void 0?`<span class="dossier-peak-preview">${s(r("roundsUnit",{n:U},e))}</span>`:""}
                    <span class="dossier-badge">${s(ie(D,e))}</span>
                  </span>
                </button>`}).join("")||`<p class="sidebar-note">${s(i.loading?r("emptyTitleLoading",{},e):r("emptyTitleEmpty",{},e))}</p>`}
          </div>
        </div>

        <div class="sidebar-portrayal-block">
          ${Kt(r("headingPortrayal",{},e),r("headingPortrayalEn",{},e))}
          <div class="portrayal-control-row">
            <div class="segmented-toggle">
              <button type="button" class="seg-btn ${i.fbGroup==="zero"?"active":""}" data-fb-group="zero">
                <span>${s(se("zero",e))}</span><small>${s(ie(g,e))}</small>
              </button>
              <button type="button" class="seg-btn ${i.fbGroup==="max"?"active":""}" data-fb-group="max">
                <span>${s(se("max",e))}</span><small>${s(ie(y,e))}</small>
              </button>
            </div>
            <button type="button" class="mobile-filter-toggle ${i.mobileFilterOpen?"open":""} ${I?"has-active":""}" data-action="toggle-mobile-filter" aria-expanded="${i.mobileFilterOpen}">
              <img class="uttu-micro-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
              <span>${s(r("mobileFilterBtn",{},e))}${I?` (${I})`:""}</span>
              <span class="filter-caret" aria-hidden="true">${i.mobileFilterOpen?"▴":"▾"}</span>
            </button>
          </div>
        </div>

        <div class="lineup-filter-box">
          <div class="ig-heading">
            <span class="ig-heading-left">
              <span class="ig-tri" aria-hidden="true">▶</span>
              <span class="ig-cn">${s(r("headingLineupFilter",{},e))}</span>
              <span class="ig-bar" aria-hidden="true"></span>
              <span class="ig-en">${s(r("headingLineupFilterEn",{},e))}</span>
            </span>
            <button type="button" class="filter-reset-btn" data-action="reset-fb-filter" ${R?"":"disabled"} title="${s(r("clearFilter",{},e))}">
              <img src="./assets/uttu/btn_reset.webp" alt="" aria-hidden="true" />
              <span>${s(r("resetFilter",{},e))}</span>
            </button>
          </div>

          <div class="role-mode-toggle" role="group" aria-label="${s(r("headingLineupFilter",{},e))}">
            <button type="button" class="role-pill ${i.fbRoleMode==="carry"?"active":""}" data-fb-role="carry">${s(r("roleCarryOnly",{},e))}</button>
            <button type="button" class="role-pill ${i.fbRoleMode==="member"?"active":""}" data-fb-role="member">${s(r("roleAnyMember",{},e))}</button>
          </div>

          <div class="field" style="margin-bottom:8px">
            <select id="fbCarrySelect" class="filter-select" aria-label="${s(i.fbRoleMode==="carry"?r("allCarriesOption",{},e):r("allMembersOption",{},e))}">
              <option value="">${s(i.fbRoleMode==="carry"?`${r("allCarriesOption",{},e)} (${S.length})`:`${r("allMembersOption",{},e)} (${S.length})`)}</option>
              ${De(S.map(([A,D])=>[A,`${D.label} (${D.count})`]),i.fbCarry)}
            </select>
          </div>

          ${Bi(i.fbAfflatus,"data-fb-aff",e)}

          <div class="search-input-wrap">
            <img class="search-input-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
            <input id="fbSearchInput" class="filter-input has-icon" type="search" placeholder="${s(r("searchPlaceholderFb",{},e))}" value="${s(i.fbQuery)}" aria-label="${s(r("searchPlaceholderFb",{},e))}" />
          </div>
        </div>

        ${Ii(h,A=>A.carry_name,i.fbCarry,"flashback",e)}

        <div class="sidebar-note">
          ${s(r("sidebarNoteFb",{},e))}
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
                <h2>${s(u)}</h2>
                <span class="boss-en-sub">${s(o?`PT-${Et(o.stage_no)}`:c?.code||"")}</span>
              </div>
              ${m.length?`
                <div class="fb-archetype-row">
                  ${m.map(A=>`<span class="fb-archetype-tag">✦ ${s(A)}</span>`).join("")}
                </div>`:""}
              ${p.length?`
                <div class="fb-enemy-strip">
                  ${p.map(A=>`
                    <div class="fb-enemy-chip">
                      <img class="fb-enemy-avatar" src="${s(A.icon)}" alt="${s(A.name)}" loading="eager" decoding="async" />
                      <div class="fb-enemy-meta">
                        <span class="fb-enemy-name">${s(A.name)}</span>
                        ${A.hp?`<span class="fb-enemy-hp">${s(A.hp)}</span>`:""}
                      </div>
                    </div>`).join("")}
                </div>`:""}
              <div class="boss-quick-glance">
                ${i.fbGroup==="zero"?`<button type="button" class="resonance-tag" data-action="fb-resonance" aria-pressed="${M}">✦ ${s(r("res10Filter",{},e))}</button>`:""}
                ${c?`<button type="button" class="mech-toggle-btn ${i.fbMechOpen?"active":""}" data-action="toggle-fb-mech" aria-expanded="${i.fbMechOpen}">${s(i.fbMechOpen?r("btnCollapseStageMech",{},e):r("btnExpandStageMech",{},e))}</button>`:""}
                ${f?`<a class="text-link-btn" href="${s(f)}" target="_blank" rel="noopener noreferrer">${s(r("stageWikiLink",{},e))}</a>`:""}
                ${i.fbCarry?`<span class="glance-active-chip">${s(i.fbRoleMode==="carry"?r("mainDpsLabel",{},e):r("roleAnyMember",{},e))}: ${s(C.get(i.fbCarry)||"")}</span>`:""}
                ${i.fbAfflatus?`<span class="glance-active-chip">${s(Le(i.fbAfflatus,e))}</span>`:""}
                ${$?`<button type="button" class="glance-clear-btn" data-action="reset-fb-filter">✕ ${s(r("clearFilter",{},e))}</button>`:""}
              </div>
            </div>
            <div class="boss-peak-widget">
              <div class="boss-peak-eyebrow">
                <span>${s(r("metricFastest",{},e))}</span>
                <span class="boss-peak-count">${s(G)}</span>
              </div>
              ${v?`<div class="peak-score-ticket">
                     <div class="peak-score-text">
                       <span class="peak-label is-player-name">${s(v.display_name)}</span>
                       <span class="score-value">${s(ke(v.rounds,e))}</span>
                     </div>
                   </div>`:`<div class="peak-score-ticket"><div class="peak-score-text"><span class="peak-label">${s(r("emptyTitleEmpty",{},e))}</span><span class="score-value">—</span></div></div>`}
              <div class="boss-peak-actions">
                ${i.connected&&o?a?`<button type="button" class="paper-btn boss-submit-btn" data-action="open-submit">${s(r("submitThisStage",{},e))}</button>`:`<span class="glance-active-chip">${s(_(`Opens ${Wt(t.opens_at,e)}`,`${Wt(t.opens_at,e)} 开放投稿`,e))}</span>`:""}
              </div>
            </div>
          </div>

          ${fo(c,e)}

          ${zi("flashback",h,T,e)}

          ${k.length?`<div class="rank-list">
                 <div class="rank-list-head">
                   <span>${s(r("colRank",{},e))}</span><span>${s(r("colPlayerTime",{},e))}</span><span>${s(r("colLineup",{},e))}</span><span>${s(r("colArchetype",{},e))}</span><span class="col-right">${s(r("colRounds",{},e))}</span>
                 </div>
                 ${F}
               </div>`:P.length?"":`<div class="empty-state">
                 <span class="empty-glyph">✧</span>
                 <h3>${s(i.loading?r("emptyTitleLoading",{},e):$?r("emptyTitleFiltered",{},e):t&&!a?_("Opening Soon","暂未开放投稿",e):r("emptyTitleEmpty",{},e))}</h3>
                 <p>${s(i.loading?r("statusSyncing",{},e):$?r("emptyDescFiltered",{},e):t&&!a?_(`Scheduled to open on ${be(t.opens_at,e)}. Submissions will unlock automatically; you can preview all 3 stages and boss mechanics now.`,`预计于 ${be(t.opens_at,e)} 自动开放投稿，现可提前预览三关首领、血量与机制。`,e):r("emptyDescFb",{},e))}</p>
                 ${$?`<button type="button" class="outline-btn" data-action="reset-fb-filter">${s(r("clearFilter",{},e))}</button>`:i.connected&&a?`<button type="button" class="copper-btn" data-action="open-submit">${s(r("emptyActionSubmit",{},e))}</button>`:""}
               </div>`}
          ${L}
          <div class="board-foot">
            <span>${s(r("boardFootFb",{},e))}</span>
            <button type="button" class="text-link-btn" data-action="refresh">${s(r("btnRefresh",{},e))}</button>
          </div>
        </section>

        <div class="two-cards">
          <article class="rule-card">
            <span class="rule-num">01</span>
            <h3>${s(r("fbRuleCard1Title",{},e))}</h3>
            <p>${s(r("fbRuleCard1Desc",{},e))}</p>
          </article>
          <article class="rule-card">
            <span class="rule-num">02</span>
            <h3>${s(r("fbRuleCard2Title",{},e))}</h3>
            <p>${s(r("fbRuleCard2Desc",{},e))}</p>
          </article>
        </div>
      </div>
    </div>`}function ko(){let e=E(),t=N(e)?"en":"zh-CN",a={period:r("carryScopePeriod",{},e),all:r("carryScopeAll",{},e)},n={appearance_count:r("carryMetricAppearances",{},e),challenge_count:_("Stages Cleared","通关关卡数",e)},o=i.fbCarryScope==="period"?i.fbVersionId:null,c=i.fbVersions.find(g=>g.id===o),l=i.fbCarryMetric,u=l==="appearance_count"?"challenge_count":"appearance_count",m=o?Te(o).length:new Set(i.fbStages.map(g=>g.challenge_id)).size,p=new Map(i.fbStages.map(g=>[g.id,g])),f=new Map;for(let g of i.fbRecords){if(o&&g.version_id!==o)continue;let y=p.get(g.stage_id)?.challenge_id||g.stage_id,h=JSON.stringify([y,g.group_code,g.team_key||Dt(g.team)]);for(let v of ue(g.carry_name)){let S=Y(v);f.has(S)||f.set(S,new Set),f.get(S).add(h)}}let d=new Map;for(let g of i.fbCarries){if(g.version_id!==o)continue;let y=Y(g.carry_name),h=W(g.carry_name,e),v=ze(g.carry_name),S=d.get(y);S?S.challenge_count=Math.min(m||999,Math.max(S.challenge_count,Number(g.challenge_count||0))):d.set(y,{carry_key:y,carry_name:h,carry_cn:v,appearance_count:f.get(y)?.size||0,challenge_count:Number(g.challenge_count||0)})}let b=[...d.values()].filter(g=>g[l]>0).sort((g,y)=>y[l]-g[l]||y[u]-g[u]||String(g.carry_name).localeCompare(String(y.carry_name),t));return`
    <div class="section-bar">
      <div class="section-tabs">
        ${Object.entries(a).map(([g,y])=>`<button type="button" class="section-tab-btn ${g===i.fbCarryScope?"active":""}" data-fb-carry-scope="${g}">${s(y)}</button>`).join("")}
      </div>
      <div class="section-tabs">
        ${Object.entries(n).map(([g,y])=>`<button type="button" class="outline-btn ${g===l?"selected":""}" data-fb-carry-metric="${g}">${s(y)}</button>`).join("")}
      </div>
    </div>

    <div class="board-panel">
      <div class="board-header">
        <div class="board-title-stack">
          <div class="board-survey-tag"><span>${s(_("CARRY RANKING · MAIN DPS METRICS","CARRY RANKING · 主 C 登场统计",e))}</span></div>
          <div class="boss-headline-wrap">
            <h2>${s(r("carriesPageTitle",{},e))}</h2>
            <span class="boss-en-sub">Top Arcanist Carries</span>
          </div>
          <div class="paper-tag-row">
            <span class="paper-tag dark">${s(i.fbCarryScope==="all"?r("carryScopeAll",{},e):c?Ce(c,e):r("carryScopePeriod",{},e))}</span>
          </div>
        </div>
        <span class="count-tag">${s(ie(b.length,e))}</span>
      </div>
      ${b.length?`<div class="table-scroll">
            <table class="archive-table table-fb-carries">
              <thead><tr><th style="width:76px">${s(r("colRank",{},e))}</th><th>${s(r("mainDpsLabel",{},e))}</th><th class="num-col">${s(n[l])}</th><th class="num-col">${s(n[u])}</th></tr></thead>
              <tbody>
                ${b.map((g,y)=>`
                    <tr>
                      <td class="cell-rank">${Vt(y+1,e)}</td>
                      <td class="cell-entity">
                        <div style="display:flex;align-items:center;gap:6px">
                          <span data-open-char="${s(g.carry_cn)}" role="button" tabindex="0" style="cursor:pointer;display:inline-flex" title="${s(g.carry_name)}">${Fi(g.carry_cn,e)}</span>
                          <button type="button" class="entity-jump-btn" data-jump-fb-carry="${s(g.carry_key)}" data-jump-carry-name="${s(g.carry_name)}" title="${s(g.carry_name)}">
                            <span style="min-width:0">
                              <strong style="font-family:var(--font-serif);font-size:15px">${s(g.carry_name)}</strong>
                            </span>
                            <span class="entity-jump-arrow" aria-hidden="true">↗</span>
                          </button>
                        </div>
                      </td>
                      <td class="num-col cell-primary" data-label="${s(n[l])}"><span class="score-value">${g[l]}</span></td>
                      <td class="num-col cell-secondary" data-label="${s(n[u])}" style="color:var(--linen)">${g[u]}</td>
                    </tr>`).join("")}
              </tbody>
            </table>
          </div>`:`<div class="empty-state"><span class="empty-glyph">◇</span><h3>${s(it.has("fbCarries")||i.loading?r("emptyTitleLoading",{},e):r("emptyTitleEmpty",{},e))}</h3></div>`}
      <div class="board-foot"><span>${s(r("carriesPageSub",{},e))}</span></div>
    </div>`}function Wi(e=i.fbVersionId){let t=new Map(i.fbStages.map(o=>[o.id,o])),a=new Map;for(let o of i.fbRecords){let c=String(o.display_name||"").trim(),l=le(c);if(!l)continue;let u=a.get(l);u?o.created_at&&(!u.latestAt||String(o.created_at)>String(u.latestAt))&&(u.display_name=c,u.latestAt=o.created_at):(u={key:l,display_name:c,latestAt:o.created_at||"",periodKeys:new Set,allTimeKeys:new Set},a.set(l,u));let m=t.get(o.stage_id),p=o.version_id||m?.version_id||null,f=m?.challenge_id||o.stage_id,d=o.team_key||Dt(o.team||[]);u.allTimeKeys.add(JSON.stringify([f,o.group_code,d])),e&&p===e&&u.periodKeys.add(JSON.stringify([o.stage_id,o.group_code,d]))}let n=new Map;for(let o of i.fbPlayers){let c=String(o.display_name||"").trim(),l=le(c);if(!l||a.has(l))continue;let u=n.get(l);u||(u={key:l,display_name:c,periodCount:0,appearance_count:0},n.set(l,u));let m=Number(o.appearance_count||0);o.version_id===null?u.appearance_count+=m:e&&o.version_id===e&&(u.periodCount+=m)}return[...[...a.values()].map(o=>({key:o.key,display_name:o.display_name,periodCount:o.periodKeys.size,appearance_count:o.allTimeKeys.size})),...[...n.values()].filter(o=>o.appearance_count>0||o.periodCount>0)]}function Co(){let e=E(),t=N(e)?"en":"zh-CN",a=i.fbVersions.find(l=>l.id===i.fbVersionId),n=new Map,o=new Map;for(let l of i.fbRecords){let u=`${l.stage_id}::${l.group_code}`;o.has(u)||o.set(u,[]),o.get(u).push(l)}for(let l of o.values())l.sort(ot),l.forEach((u,m)=>{let p=le(u.display_name);if(!p)return;let f=n.get(p);f||(f={crowns:0,podiums:0,carries:new Map},n.set(p,f)),m===0&&(f.crowns+=1),m<3&&(f.podiums+=1);for(let d of ue(u.carry_name)){let b=ae(d);if(!b)continue;let g=f.carries.get(b.id);g?g.count+=1:f.carries.set(b.id,{char:b,count:1})}});let c=Wi(i.fbVersionId).map(l=>{let u=n.get(l.key);return{...l,crowns:u?.crowns||0,podiums:u?.podiums||0,favChars:u?[...u.carries.values()].sort((m,p)=>p.count-m.count).slice(0,3):[]}}).sort((l,u)=>u.periodCount-l.periodCount||u.appearance_count-l.appearance_count||String(l.display_name).localeCompare(String(u.display_name),t));return`
    <div class="section-bar">
      <div class="fb-version-picker">
        <label for="fbVersionSelect" class="fb-version-label">${s(r("versionSelectLabel",{},e))}</label>
        <select id="fbVersionSelect" class="filter-select fb-version-select">
          ${De(i.fbVersions.map(l=>[l.id,Ce(l,e)]),i.fbVersionId)}
        </select>
        ${a&&!Ot(a)?`<span class="glance-active-chip fb-opens-soon-chip">✦ ${s(_(`Submissions open ${be(a.opens_at,e)}`,`${be(a.opens_at,e)} 自动开放投稿`,e))}</span>`:""}
      </div>
    </div>
    <div class="board-panel">
      <div class="board-header">
        <div class="board-title-stack">
          <div class="board-survey-tag"><span>HALL OF FAME</span></div>
          <div class="boss-headline-wrap">
            <h2>${s(r("playersFbTitle",{},e))}</h2>
            <span class="boss-en-sub">All-Time Honors</span>
          </div>
          <div class="paper-tag-row">
            <span class="paper-tag dark">${s(a?Ce(a,e):r("fbCycleFallback",{},e))}</span>
          </div>
        </div>
        <span class="count-tag">${s(ie(c.length,e))}</span>
      </div>
      ${c.length?`<div class="table-scroll">
            <table class="archive-table table-fb-players">
              <thead><tr><th style="width:76px">${s(r("colRank",{},e))}</th><th>${s(_("Timekeeper","玩家昵称",e))}</th><th class="num-col">${s(r("playersPeriodHoldings",{},e))}</th><th class="num-col">${s(r("playersAllTimeHoldings",{},e))}</th></tr></thead>
              <tbody>
                ${c.map((l,u)=>`
                  <tr>
                    <td class="cell-rank">${Vt(u+1,e)}</td>
                    <td class="cell-entity">
                      <div style="display:flex;flex-direction:column;gap:4px">
                        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                          <span class="player-name is-clickable is-player-name" data-open-player="${s(l.display_name)}" role="button" tabindex="0">${s(l.display_name)}</span>
                          <button type="button" class="text-link-btn" data-jump-fb-player="${s(l.display_name)}">${s(r("totalsWatchMap",{},e))}</button>
                        </div>
                        ${l.crowns||l.podiums?`
                          <div class="hof-medals">
                            ${l.crowns?`<span class="hof-crown-pill">♛ ${s(r("hofCrownsLabel",{},e))} ×${l.crowns}</span>`:""}
                            ${l.podiums?`<span class="honor-chip bronze">${s(r("hofPodiumsLabel",{},e))} ×${l.podiums}</span>`:""}
                          </div>`:""}
                        ${l.favChars.length?`
                          <div class="hof-fav-chars">
                            ${l.favChars.map(({char:m})=>{let p=W(m.name,e);return m.portrait?`<img src="${s(m.portrait)}" alt="${s(p)}" title="${s(p)}" data-open-char="${s(m.name)}" role="button" tabindex="0" style="cursor:pointer" loading="lazy" decoding="async" />`:""}).join("")}
                          </div>`:""}
                      </div>
                    </td>
                    <td class="num-col cell-primary" data-label="${s(r("playersPeriodHoldings",{},e))}"><span class="score-value">${l.periodCount}</span></td>
                    <td class="num-col cell-secondary" data-label="${s(r("playersAllTimeHoldings",{},e))}" style="color:var(--linen)">${l.appearance_count}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:`<div class="empty-state"><span class="empty-glyph">♙</span><h3>${s(it.has("fbPlayers")||i.loading?r("emptyTitleLoading",{},e):r("playersEmpty",{},e))}</h3></div>`}
      <div class="board-foot"><span>${s(r("playersFbFoot",{},e))}</span></div>
    </div>
    <div class="two-cards">
      <article class="rule-card">
        <span class="rule-num">∞</span>
        <h3>${s(r("fbRuleCard1Title",{},e))}</h3>
        <p>${s(r("fbRuleCard1Desc",{},e))}</p>
      </article>
      <article class="rule-card">
        <span class="rule-num">✦</span>
        <h3>${s(r("fbRuleCard2Title",{},e))}</h3>
        <p>${s(r("fbRuleCard2Desc",{},e))}</p>
      </article>
    </div>`}function Eo(){let e=E(),t=r("rulesFbItems",{},e)||[];return`
    ${wa("fb-board",e)}
    <div class="rules-grid">
      ${t.map(([a,n,o])=>`
        <article class="rule-card">
          <span class="rule-num">${s(a)}</span>
          <h3>${s(n)}</h3>
          <p>${s(o)}</p>
        </article>`).join("")}
    </div>
    <div class="sidebar-note" style="margin-top:16px">
      ${s(r("rulesFbNote",{},e))}
    </div>`}function He(e){return e?new Promise(t=>{let a=new Image;a.onload=()=>t(a),a.onerror=()=>t(null),a.src=e}):Promise.resolve(null)}function Rt(e,t,a,n,o,c,l=.08){let u=t.naturalWidth/t.naturalHeight,m=o/c,p=0,f=0,d=t.naturalWidth,b=t.naturalHeight;u>m?(d=t.naturalHeight*m,p=(t.naturalWidth-d)*.5):(b=t.naturalWidth/m,f=(t.naturalHeight-b)*l),e.drawImage(t,p,f,d,b,a,n,o,c)}function Ws(e,t,a,n,o,c,l){let u=n;for(;u>o&&(e.font=`${c} ${u}px ${l}`,!(e.measureText(t).width<=a));)u-=2;return e.font=`${c} ${u}px ${l}`,u}async function Ao(e){let t=E(),a=N(t),n=i.posterTheme==="obsidian";try{document.fonts?.ready&&await document.fonts.ready}catch{}let o=e.psychubes||[],c=e.resonanceCodes||[],l=o.some(Boolean),u=c.some(Boolean),m=1200,p=l?u?806:770:u?726:684,f=document.createElement("canvas");f.width=m,f.height=p;let d=f.getContext("2d"),b=e.mode==="mane",g=a?'"UTTU Regular", "Playfair Display", Georgia, serif':'"Noto Serif SC", "UTTU Regular", "Songti SC", "Microsoft YaHei", serif',y=a?'"Cinzel Decorative", "UTTU Regular", Georgia, serif':'"Cinzel Decorative", "Noto Serif SC", Georgia, serif',h='"UTTU Typewriter", "Courier New", monospace',v=n?{bg0:"#211914",bg1:"#15100d",bg2:"#0e0b09",fadeSolid:"#1b1410",fadeMid:"rgba(27,20,16,0.35)",fadeEnd:"rgba(27,20,16,0)",wmAlpha:.2,frameOuter:"#c89b54",frameInner:"rgba(229, 186, 115, 0.34)",stripe:b?"#df6931":"#e5ba73",kicker:"#e5ba73",title:"#fbf4e8",bossSub:"#d8a66a",sub:"#c5b7a3",rankNum:b?"#f4b068":"#f6cc78",rankLabel:"#bfa98a",divider:"rgba(229, 186, 115, 0.32)",labelMuted:"#b9a68c",player:"#faf2e4",carry:"#d2c2ac",score:b?"#f4b068":"#f6cc78",psyTitle:"#f5ebdc",psySub:"#b8a892",resBg:"rgba(255, 245, 228, 0.08)",resBorder:"rgba(229, 186, 115, 0.34)",resText:"#f3dfba",cardBorder:"#9b7b4c",cardCarryBorder:"#f0a056",legacyBorder:"rgba(229, 186, 115, 0.5)",legacyText:"#efe2ce",footLine:"rgba(229, 186, 115, 0.28)",footText:"#bda98e"}:{bg0:"#f3eadb",bg1:"#e2d4be",bg2:"#d3c0a6",fadeSolid:"#efe5d6",fadeMid:"rgba(239,229,214,0.2)",fadeEnd:"rgba(239,229,214,0)",wmAlpha:.14,frameOuter:"#8a5636",frameInner:"rgba(138, 86, 54, 0.35)",stripe:b?"#a83328":"#b2863e",kicker:b?"#8c3426":"#7b5b25",title:"#1b120d",bossSub:"#9c4e2e",sub:"#5c4738",rankNum:b?"#b93a2b":"#8d6423",rankLabel:"#6b5241",divider:"rgba(90, 56, 36, 0.32)",labelMuted:"#6b5241",player:"#1c120d",carry:"#5a4334",score:b?"#9c3d22":"#8b5e1d",psyTitle:"#2a1d15",psySub:"#6b5241",resBg:"rgba(255, 252, 245, 0.65)",resBorder:"rgba(112, 74, 46, 0.38)",resText:"#2f2017",cardBorder:"#7c5238",cardCarryBorder:"#df6931",legacyBorder:"rgba(138, 86, 54, 0.55)",legacyText:"#3c2b21",footLine:"rgba(90, 56, 36, 0.3)",footText:"#6b5241"},S=d.createLinearGradient(0,0,m,p);if(S.addColorStop(0,v.bg0),S.addColorStop(.55,v.bg1),S.addColorStop(1,v.bg2),d.fillStyle=S,d.fillRect(0,0,m,p),e.bossThumb){let T=await He(e.bossThumb);if(T){d.save(),d.globalAlpha=v.wmAlpha,Rt(d,T,m*.44,0,m*.56,280,.22);let R=d.createLinearGradient(m*.44,0,m,0);R.addColorStop(0,v.fadeSolid),R.addColorStop(.45,v.fadeMid),R.addColorStop(1,v.fadeEnd),d.globalAlpha=1,d.fillStyle=R,d.fillRect(m*.44,0,m*.56,280),d.restore()}}d.strokeStyle=v.frameOuter,d.lineWidth=4,d.strokeRect(16,16,m-32,p-32),d.strokeStyle=v.frameInner,d.lineWidth=1.5,d.strokeRect(26,26,m-52,p-52),d.fillStyle=v.stripe,d.fillRect(16,16,10,p-32),d.fillStyle=v.kicker,d.font=`600 15px ${y}`,d.fillText(b?r("posterKickerMane",{},t):r("posterKickerFb",{},t),58,70);let C=e.title||"",w=m-270;if(d.fillStyle=v.title,Ws(d,C,w,40,24,"700",g),d.fillText(C,58,122,w),e.bossEn&&!a){let R=58+Math.min(d.measureText(C).width,w)+16,I=m-210-R;I>120&&(d.fillStyle=v.bossSub,d.font=`italic 500 20px ${g}`,d.fillText(e.bossEn,R,120,I))}d.fillStyle=v.sub,d.font=`500 16px ${g}`;let M=e.subtitle||"";if(d.fillText(M,58,156,m-260),!b&&e.resonanceTen){let T=Math.min(d.measureText(M).width,m-460),R=r("posterRes10Badge",{},t);d.font=`700 12px ${g}`;let I=d.measureText(R).width+18,A=58+T+14,D=138;d.fillStyle="#3d2c1b",d.fillRect(A,D,I,24),d.strokeStyle="#8d6423",d.lineWidth=1,d.strokeRect(A,D,I,24),d.fillStyle="#f8db9e",d.fillText(R,A+9,155)}if(d.textAlign="right",d.fillStyle=v.rankNum,d.font=`700 52px ${y}`,d.fillText(e.rank>0?`#${String(e.rank).padStart(2,"0")}`:r("posterDailyLabel",{},t),m-58,122),d.fillStyle=v.rankLabel,d.font=`600 13px ${y}`,d.fillText(e.rank>0?r("posterRankLabel",{},t):r("posterDailyLabel",{},t),m-58,150),d.textAlign="left",d.strokeStyle=v.divider,d.lineWidth=1.5,d.beginPath(),d.moveTo(58,180),d.lineTo(m-58,180),d.stroke(),d.fillStyle=v.labelMuted,d.font=`600 13px ${y}`,d.fillText(r("posterInvestigator",{},t),58,216),d.fillStyle=v.player,Ws(d,e.player||"",560,30,20,"700",g),d.fillText(e.player||"",58,256,560),d.fillStyle=v.carry,d.font=`500 17px ${g}`,d.fillText(`${r("mainDpsLabel",{},t)}: ${e.carry||""}`,58,288,600),b){let T=Ia(e.score,t),R=T.img?await He(T.img):null,I=R?m-144:m-58;d.textAlign="right",d.fillStyle=v.labelMuted,d.font=`600 13px ${g}`,d.fillText(r("scoreLabel",{},t),I,216),d.fillStyle=v.score,d.font=`700 42px ${y}`,d.fillText(de(e.score,t),I,266),d.textAlign="left",R&&d.drawImage(R,m-130,202,72,72)}else d.textAlign="right",d.fillStyle=v.labelMuted,d.font=`600 13px ${g}`,d.fillText(r("colRounds",{},t),m-58,216),d.fillStyle=v.score,d.font=`700 42px ${g}`,d.fillText(ke(e.rounds,t),m-58,266),d.textAlign="left";let $=Ve(e.team,e.rawCarry||e.carry);if($.length===1&&$[0].type==="legacy")d.save(),d.strokeStyle=v.legacyBorder,d.setLineDash([6,4]),d.strokeRect(58,342,m-116,110),d.fillStyle=v.legacyText,d.font=`600 22px ${g}`,d.fillText(`${r("legacyTeamLabel",{},t)}: ${$[0].raw}`,82,406,m-160),d.restore();else if($.length){let T=new Set(ue(e.rawCarry||e.carry).map(Y)),R=248,I=262,A=30,D=58,U=320,J=await He("./assets/uttu/bg_kapaidi.png"),re=a?"MAIN":"主C";for(let ne=0;ne<Math.min(4,$.length);ne++){let x=$[ne],z=D+ne*(R+A),j=U;if(d.save(),d.fillStyle="#1b1614",d.fillRect(z,j,R,I),x.type==="flex"){let ee=La(x,t),q=x.chars.slice(0,4);if(q.length<=2){let $e=R/q.length;for(let ve=0;ve<q.length;ve++){let fe=await He(q[ve].portrait);fe&&Rt(d,fe,z+ve*$e,j,$e,I,.08)}}else{let $e=R/2,ve=I/2;for(let fe=0;fe<q.length;fe++){let _e=await He(q[fe].portrait);_e&&Rt(d,_e,z+fe%2*$e,j+Math.floor(fe/2)*ve,$e,ve,.08)}}let we=d.createLinearGradient(0,j+I-86,0,j+I);we.addColorStop(0,"rgba(10,8,7,0)"),we.addColorStop(1,"rgba(10,8,7,0.9)"),d.fillStyle=we,d.fillRect(z,j+I-86,R,86),d.fillStyle="rgba(28, 22, 18, 0.88)",d.fillRect(z+R-72,j+8,64,22),d.fillStyle="#f3d191",d.font=`700 11px ${g}`,d.textAlign="center",d.fillText(ee.tag,z+R-40,j+23,60),d.fillStyle="#fffdf9",d.font=`600 16px ${g}`,d.fillText(ee.label,z+R/2,j+I-14,R-14),d.textAlign="left",d.strokeStyle=v.cardBorder,d.lineWidth=1.5,d.strokeRect(z,j,R,I)}else if(x.type==="wild"){let ee=Ra(x,t);J&&(d.globalAlpha=.55,Rt(d,J,z,j,R,I,.5),d.globalAlpha=1),d.fillStyle="#d9b086",d.font=`700 34px ${g}`,d.textAlign="center",d.fillText("✦",z+R/2,j+I/2-6),d.fillStyle="#b9a693",d.font=`600 14px ${g}`,d.fillText(ee.sub,z+R/2,j+I/2+24),d.fillStyle="#fffdf9",d.font=`600 16px ${g}`,d.fillText(ee.label,z+R/2,j+I-14,R-14),d.textAlign="left",d.strokeStyle=v.cardBorder,d.setLineDash([5,4]),d.lineWidth=1.5,d.strokeRect(z,j,R,I),d.setLineDash([])}else{let ee=x.raw||"",q=x.char||ae(ee),we=q?W(q.name,t):W(ee,t),$e=q?.aff||Xt(ee),ve=he[$e]||he.unknown,fe=T.has(q?`char:${q.id}`:Y(ee));if(J&&(d.globalAlpha=.72,Rt(d,J,z,j,R,I,.5),d.globalAlpha=1),q?.portrait){let Ne=await He(q.portrait);Ne&&Rt(d,Ne,z,j,R,I,.06)}else d.fillStyle="rgba(237,228,215,0.45)",d.font=`700 32px ${g}`,d.textAlign="center",d.fillText(et(we),z+R/2,j+I/2),d.textAlign="left";let _e=await He(At(q?.star||6));if(_e){let Ne=R*(_e.naturalHeight/_e.naturalWidth);d.drawImage(_e,z-4,j+I-Ne+4,R+8,Ne)}let St=d.createLinearGradient(0,j+I-86,0,j+I);if(St.addColorStop(0,"rgba(10,8,7,0)"),St.addColorStop(1,"rgba(10,8,7,0.9)"),d.fillStyle=St,d.fillRect(z,j+I-86,R,86),ve.icon){let Ne=await He(ve.icon);if(Ne){let sr=30*(Ne.naturalHeight/Ne.naturalWidth);d.drawImage(Ne,z+8,j,30,sr)}}fe&&(d.fillStyle=b?"#a83328":"#d4a85a",d.fillRect(z+R-56,j+8,48,22),d.fillStyle=b?"#fff6ee":"#18130d",d.font=`700 12px ${y}`,d.textAlign="center",d.fillText(re,z+R-32,j+23),d.textAlign="left"),d.fillStyle="#fffdf9",Ws(d,we,R-18,17,13,"600",g),d.textAlign="center",d.fillText(we,z+R/2,j+I-14,R-16),d.textAlign="left",d.strokeStyle=fe?v.cardCarryBorder:v.cardBorder,d.lineWidth=fe?3:1.5,d.strokeRect(z,j,R,I)}let ce=j+I+12;if(l&&o[ne]){let ee=Pe(o[ne]),q=50;if(ee){let fe=await He(sa(ee.star)),_e=await He(mt(ee.id));fe&&d.drawImage(fe,z,ce,q,q),_e&&d.drawImage(_e,z,ce,q,q),d.strokeStyle=v.frameOuter,d.lineWidth=1,d.strokeRect(z,ce,q,q)}let we=Ee(ee||o[ne],t),$e=ee?z+q+10:z,ve=ee?R-q-10:R;d.fillStyle=v.psyTitle,d.font=`600 14px ${g}`,d.fillText(we,$e,ce+21,ve),ee&&(d.fillStyle=v.psySub,d.font=`500 12px ${g}`,d.fillText(`${ee.star}★ · ${ft(ee,t)}`,$e,ce+41,ve)),ce+=q+8}else l&&(ce+=58);if(u&&c[ne]){let ee=String(c[ne]).trim();ee&&(d.fillStyle=v.resBg,d.fillRect(z,ce,R,26),d.strokeStyle=v.resBorder,d.lineWidth=1,d.strokeRect(z,ce,R,26),d.fillStyle=v.resText,d.font=`600 11px ${h}`,d.fillText(ee,z+7,ce+17,R-14))}d.restore()}}let k=p-64;d.strokeStyle=v.footLine,d.lineWidth=1,d.setLineDash([6,4]),d.beginPath(),d.moveTo(58,k),d.lineTo(m-58,k),d.stroke(),d.setLineDash([]),d.fillStyle=v.footText,d.font=`500 13px ${h}`,d.fillText(r("posterRecordedAt",{date:e.date||""},t),58,k+28),d.textAlign="right",d.fillText(r("posterCommunityFooter",{},t),m-58,k+28),d.textAlign="left";let P=String(e.title||"record").replace(/[\\/:*?"<>|\s]+/g,"-"),F=e.rank>0?`rank${e.rank}`:"daily",L=n?"-obsidian":"",G=`r1999-${e.mode}-${P}-${F}${L}.png`;try{let T=await new Promise((A,D)=>{try{f.toBlob(U=>A(U),"image/png")}catch(U){D(U)}});if(!T)throw new Error("SecurityError");let R=URL.createObjectURL(T),I=document.createElement("a");I.href=R,I.download=G,document.body.appendChild(I),I.click(),I.remove(),setTimeout(()=>URL.revokeObjectURL(R),4e3)}catch(T){throw T?.name==="SecurityError"||/tainted|SecurityError/i.test(String(T?.message||""))?new Error(_("Browser security blocks PNG export on file://. Double-click Start-Offline-Preview.bat to run via local http://localhost and export PNGs.","本地 file:// 协议下浏览器限制画布导出 PNG，请双击 Start-Offline-Preview.bat 通过本地服务打开即可一键保存。",t)):T}}function Mo(e){let t=E(),a=Ge.get(e);if(!a)return;lt();let n=a.mode==="mane",o=n?`<div style="display:flex;align-items:center;gap:10px">
         <span class="poster-score">${de(a.score,t)}</span>
         ${Ys(a.score,t)}
       </div>`:`<span class="poster-score">${s(ke(a.rounds,t))}</span>`,c="",l="";try{c=$a(a.related_url),c&&(l=new URL(c).hostname.replace(/^www\./,""))}catch{c=""}let u=c?`<div class="poster-evidence-bar has-link">
         <div>
           <strong>${s(r("posterEvidenceHasLink",{},t))}</strong>
           <span>${s(r("posterEvidenceDomain",{host:l},t))}</span>
         </div>
         <a class="copper-btn" href="${s(c)}" target="_blank" rel="noopener noreferrer ugc">${s(r("posterEvidenceOpen",{},t))}</a>
       </div>`:`<div class="poster-evidence-bar">
         <span>${s(r("posterEvidenceNoLink",{},t))}</span>
       </div>`,m=a.psychubes||[],p=a.resonanceCodes||[],f=a.displayTeam&&a.displayTeam.length&&!dn(a.team)?a.displayTeam:(a.team||[]).map(v=>W(v,t)),d=m.some(Boolean)||p.some(Boolean),b=Math.max(f.length,m.length,p.length),g=Array.from({length:Math.min(4,b)},(v,S)=>({idx:S,code:p[S]||"",name:f[S]||r("slotLabel",{n:S+1},t)})).filter(v=>v.code),y=d?`<div class="poster-builds-section">
         <div class="poster-builds-header">
           <div class="poster-builds-heading">${s(r("posterBuildsHeading",{},t))}</div>
           ${g.length>=2?`<button type="button" class="poster-res-copy-all" data-copy-all-res="${s(e)}">${s(r("posterCopyAllRes",{n:g.length},t))}</button>`:""}
         </div>
         <div class="poster-builds-grid">
           ${Array.from({length:Math.min(4,b)},(v,S)=>{let C=m[S]||"",w=p[S]||"";if(!C&&!w)return"";let M=C?Pe(C):null,$=Ee(M||C,t),k=f[S]||r("slotLabel",{n:S+1},t);return`
               <div class="poster-build-card">
                 <div class="poster-build-top">
                   <span class="poster-build-slot">${S+1}</span>
                   <strong class="poster-build-char">${s(k)}</strong>
                 </div>
                 <div class="poster-build-main">
                   ${C?`<div class="poster-build-psy" data-open-psy="${s(M?M.id:C)}" role="button" tabindex="0" style="cursor:pointer">
                          ${nn(C,"in-poster",t)}
                          <div class="poster-psy-info">
                            <strong>${s($)}</strong>
                            ${M?`<span>${M.star}★ · ${s(ft(M,t))}</span>`:""}
                          </div>
                        </div>`:`<div class="poster-build-psy-empty">${s(r("posterNoPsy",{},t))}</div>`}
                   ${w?`<div class="poster-res-row">
                          <code class="poster-res-code" title="${s(w)}">${s(w)}</code>
                          <button type="button" class="poster-res-copy" data-copy-res-id="${s(e)}" data-copy-res-idx="${S}">${s(r("posterCopyRes",{},t))}</button>
                        </div>`:""}
                 </div>
               </div>`}).join("")}
         </div>
       </div>`:`<div class="poster-builds-empty">${s(r("posterNoBuilds",{},t))}</div>`,h=i.posterTheme==="obsidian";ye(`
    <div class="modal-eyebrow">${s(r("posterEyebrow",{},t))}</div>
    <h2>${s(r("posterTitle",{},t))}</h2>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px">
      <p class="modal-subtitle" style="margin:0">${s(r("posterSubtitle",{},t))}</p>
      <div class="poster-theme-toggle" role="group" aria-label="${s(r("posterTitle",{},t))}" style="margin-bottom:0">
        <button type="button" class="${h?"":"active"}" data-poster-theme="parchment" aria-pressed="${!h}">${s(r("posterThemeParchment",{},t))}</button>
        <button type="button" class="${h?"active":""}" data-poster-theme="obsidian" aria-pressed="${h}">${s(r("posterThemeObsidian",{},t))}</button>
      </div>
    </div>
    <div class="poster-card ${a.bossThumb?"has-boss-watermark":""} ${h?"is-obsidian":""}" id="activePosterCard">
      ${a.bossThumb?`<div class="poster-boss-wm" style="background-image:url('${s(a.bossThumb)}')" aria-hidden="true"></div>`:""}
      <div class="poster-head">
        <div>
          <div class="poster-kicker">${s(n?r("posterKickerMane",{},t):r("posterKickerFb",{},t))}</div>
          <h3>${s(a.title)}</h3>
          <div class="poster-sub-row">
            <div class="poster-sub">${s(a.subtitle)}</div>
            ${!n&&a.resonanceTen?`<span class="poster-res10-badge">${s(r("posterRes10Badge",{},t))}</span>`:""}
          </div>
        </div>
        <div class="poster-rank-box">
          <div class="poster-rank-num">${a.rank>0?`#${String(a.rank).padStart(2,"0")}`:s(r("posterDailyLabel",{},t))}</div>
          <div class="poster-rank-label">${s(a.rank>0?r("posterRankLabel",{},t):r("posterDailyLabel",{},t))}</div>
        </div>
      </div>

      <div class="poster-body">
        <div>
          <div style="font-size:11px;opacity:0.72;letter-spacing:0.1em">${s(r("posterInvestigator",{},t))}</div>
          <div class="poster-player is-player-name">${s(a.player)}</div>
          <div style="font-size:12px;opacity:0.82;margin-top:3px">${s(r("mainDpsLabel",{},t))}: ${s(a.carry)}</div>
        </div>
        <div>${o}</div>
      </div>

      ${pn(a.team,a.rawCarry||a.carry,m,t)}
      ${y}

      <div class="poster-foot">
        <span>${s(r("posterRecordedAt",{date:a.date},t))}</span>
        <span>${s(r("posterCommunityFooter",{},t))}</span>
      </div>
    </div>
    ${u}
    <div class="form-actions">
      <button type="button" class="paper-btn" data-export-poster="${s(e)}">${s(r("posterBtnSavePng",{},t))}</button>
      <button type="button" class="outline-btn" data-copy-link="${s(e)}">${s(r("posterBtnCopyLink",{},t))}</button>
      <button type="button" class="outline-btn" data-copy-poster="${s(e)}">${s(r("posterBtnCopyText",{},t))}</button>
      <button type="button" class="ghost-btn" data-action="close-modal">${s(r("posterBtnClose",{},t))}</button>
    </div>`,!0)}function xo(e,t,a=E()){return Ir.map(n=>{let o=e.filter(c=>c.section===n);return o.length?`<optgroup label="${s(ge(n,a))}">${De(o.map(c=>[c.id,me(c.name,a)]),t)}</optgroup>`:""}).join("")}function qi(e,t,a=E()){let n=$t(a);return`
    <div class="form-grid">
      <div class="field"><label for="mMap">${s(r("fieldBoss",{},a))} *</label><select id="mMap" name="map_id" required>${xo(t,e.map_id,a)}</select></div>
      <div class="field"><label for="mDiv">${s(r("fieldDivision",{},a))} *</label><select id="mDiv" name="division">${De(Object.entries(n),e.division||"zero")}</select></div>
    </div>
    <div class="form-grid">
      <div class="field"><label for="mName">${s(r("fieldPlayerName",{},a))} *</label><input id="mName" name="display_name" required minlength="2" maxlength="32" value="${s(e.display_name||"")}" /></div>
      <div class="field"><label for="mScore">${s(r("fieldScore",{},a))} *</label><input id="mScore" name="score" required inputmode="numeric" placeholder="${s(_("e.g. 30635308","例如 30635308",a))}" value="${s(e.score??"")}" /></div>
    </div>
    ${rn(a)}
    <div class="field"><label for="mLink">${s(r("fieldRelatedUrl",{},a))}</label><input id="mLink" name="related_url" type="url" maxlength="2048" placeholder="${s(r("fieldRelatedUrlPlaceholder",{},a))}" value="${s(e.related_url||"")}" /></div>`}function Yi(e,{forEdit:t=!1}={}){let a=E(),n=String(e.get("score")??"").trim().replace(/[,，]/g,""),o=Number(n),c=String(e.get("display_name")??"").trim(),l=String(e.get("division")??"");if(!zt.includes(l))throw new Error(_("Please choose All P0 or Max Portray.","请选择全 0 塑造或全满塑造。",a));if(c.length<2||c.length>32)throw new Error(r("errPlayerRequired",{},a));if(!/^\d+$/.test(n)||!Number.isSafeInteger(o)||o<1)throw new Error(r("errScoreInvalid",{},a));let u=an(),m={map_id:String(e.get("map_id")),division:l,display_name:c,team:u.team,carry:u.carry,score:o,related_url:$a(e.get("related_url"))||null};return t?(m.team_psychubes=u.hasPsychubes?u.psychubes:null,m.team_resonance_codes=u.hasResonance?u.resonanceCodes:null):(u.hasPsychubes&&(m.team_psychubes=u.psychubes),u.hasResonance&&(m.team_resonance_codes=u.resonanceCodes)),m}function Do(e,t){let a=e.querySelector("#mProof"),n=e.querySelector("#mScreenshotStatus"),o=e.querySelector("#mProofPreview"),c=e.elements.namedItem("map_id"),l=e.elements.namedItem("score"),u=!1,m=0,p=[];c.addEventListener("change",()=>{u=!0}),a.addEventListener("change",async()=>{let f=E(),d=++m;e._preparedProof=null,e._preparedProofPromise=null,p.reverse().forEach(L=>L()),p=[],qe();let b=a.files[0];if(jt(o),!b||!b.size){n.textContent="";return}if(!ns(b)){n.textContent=r("errProofType",{},f);return}if(b.size>ss){n.textContent=_("Screenshot file exceeds 30 MB limit. Please trim or resize it first.","截图文件超过 30 MB 上限，请先裁剪或压缩后再上传。",f);return}Ai(o,b),n.textContent=b.size>Xs?_("Screenshot > 5 MB: compressing for upload and analyzing…","截图超过 5 MB，正在自动压缩并识别结算截图…",f):_("Analyzing result screenshot…","正在识别结算截图…",f);let y=is(b,f);e._preparedProofPromise={sourceFile:b,promise:y};let[h,v]=await Promise.allSettled([y,gi().then(L=>L.recognizeManeScreenshot(b))]);if(!e.isConnected||m!==d)return;if(h.status==="fulfilled")e._preparedProof={sourceFile:b,...h.value},h.value.compressed&&cn(o,b,_(`Auto-compressed to ${We(h.value.finalSize)}`,`已自动压缩至 ${We(h.value.finalSize)}`,f));else{jt(o),n.textContent=h.reason?.message||r("errProofSize",{},f);return}let S=e._preparedProof?.compressed?_(` · Auto-compressed to ${We(e._preparedProof.finalSize)}`,` · 已自动压缩至 ${We(e._preparedProof.finalSize)}`,f):"";if(v.status==="rejected"){n.textContent=_("Unable to parse this screenshot; please fill in manually.","暂时无法识别这张截图，请手动填写。",f)+S;return}let C=v.value;if(!C){n.textContent=_("Could not auto-detect this layout. Please fill in fields manually.","这张图的结算版式或关卡未识别，请手动填写。",f)+S;return}let w=C.mapName?t.find(L=>L.name.replace("饥谨","饥馑")===C.mapName):null;if(w&&!u){let L=c.value;c.value=w.id,p.push(()=>{!u&&c.value===w.id&&(c.value=L)})}C.score&&!l.value&&(l.value=C.score,p.push(()=>{l.value===C.score&&(l.value="")}));for(let[L,{character:G,psychube:T}]of C.slots.entries())G&&(!B.chars[L]&&!B.chars.includes(G)&&(B.chars[L]=G,p.push(()=>{B.chars[L]===G&&!B.carries[L]&&!B.psychubes[L]&&!B.resonanceCodes[L]&&(B.chars[L]="")})),T&&B.chars[L]===G&&!B.psychubes[L]&&(B.psychubes[L]=T,p.push(()=>{B.chars[L]===G&&B.psychubes[L]===T&&(B.psychubes[L]="")})));qe();let M=C.slots.filter(L=>L.character).length,$=C.slots.filter(L=>L.psychube).length,k=C.mapName?me(C.mapName,f):_("Boss TBD (select manually)","首领待手选",f),P=M===1?"arcanist":"arcanists",F=$===1?"psychube":"psychubes";n.textContent=_(`Detected: ${k} · ${C.score?de(C.score,f):"Score TBD"} · ${M} ${P} / ${$} ${F}. Verify and mark Main DPS.`,`识别结果：${k} · ${C.score?de(C.score,f)+" 分":"积分待确认"} · ${M} 个角色 / ${$} 个心相。请核对表单，补填其余信息后提交。`,f)+S})}function qs(){let e=E(),t=i.maneMaps.filter(gt);if(!i.connected||!t.length)return Q(r("bossNotOpenYet",{},e));let a=i.profile?.display_name||"";try{a=a||localStorage.getItem("mane-nickname")||""}catch{}let n=_i("mane");n?ki(n):ua();let o=pe()&&i.dataSource==="offline",c=n?.map_id&&t.some(b=>b.id===n.map_id)?n.map_id:i.maneMapId,l=n?.division&&zt.includes(n.division)?n.division:i.maneDivision,u=n?.display_name||a,m=n?`<div class="draft-restore-bar" id="submitDraftBar"><span>✦ ${s(r("draftRestored",{},e))}</span><button type="button" class="text-link-btn" data-clear-draft="mane">${s(r("clearDraft",{},e))}</button></div>`:"",p=o?`<div class="draft-restore-bar" style="border-left-color:var(--local-teal);border-color:rgba(140,211,200,0.45);background:rgba(68,148,138,0.16)"><span>✦ ${s(r("offlineSubmitNote",{},e))}</span></div>`:"",f=wa("mane-welcome",e);ye(`
    <div class="modal-eyebrow">MANE’S BULLETIN · SUBMIT</div>
    <h2>${s(r("submitManeTitle",{},e))}</h2>
    <div class="modal-subtitle">
      <span class="resonance-tag">✦ ${s(_("Screenshot OCR Ready","已支持图像识别",e))}</span>
      <small class="field-hint" style="display:block;margin-top:6px">${s(r("submitManeSub",{},e))}</small>
    </div>
    ${f}
    ${p}
    ${m}
    <form id="maneSubmitForm">
      <div class="field">
        <label for="mProof">${s(r("fieldProof",{},e))}${o?` (${s(r("slotOptional",{},e))})`:" *"}</label>
        <input id="mProof" name="proof" type="file" accept="image/png,image/jpeg,image/webp" ${o?"":"required"} />
        <span class="field-hint">${s(o?_("Offline Sandbox Mode: screenshot optional; saved locally in your browser. Uploading one still runs OCR preview.","离线沙盒模式：截图选填，投稿保存在本机浏览器中；上传截图仍可体验自动识别。",e):r("fieldProofHint",{},e))}</span>
        <span class="field-hint" id="mScreenshotStatus" role="status"></span>
        <div id="mProofPreview" class="proof-upload-preview" hidden></div>
      </div>
      ${qi({map_id:c,division:l,display_name:u,score:n?.score||"",related_url:n?.related_url||""},t,e)}
      ${ja(e)}
      <p class="submit-portray-note">✦ ${s(r("submitPortrayLimitNote",{},e))}</p>
      <div class="form-actions">
        <button type="button" class="ghost-btn" id="clearDraftBtn" data-clear-draft="mane" ${n?"":"hidden"}>${s(r("clearDraft",{},e))}</button>
        <button type="button" class="outline-btn" data-action="close-modal">${s(r("btnCancel",{},e))}</button>
        <button type="submit" class="copper-btn">${s(r("btnSubmitNow",{},e))} →</button>
      </div>
    </form>`,!0);let d=O("#maneSubmitForm");n?.contact&&d?.elements?.namedItem("contact")&&(d.elements.namedItem("contact").value=n.contact),Do(d,t)}async function To(e){let t=E(),a=new FormData(e),n=Yi(a),o=a.get("proof"),c=!!(o&&o.size>0),l=null;if(c&&(e._preparedProof?.sourceFile===o?l=e._preparedProof:e._preparedProofPromise?.sourceFile===o?(l={sourceFile:o,...await e._preparedProofPromise.promise},e._preparedProof=l):(l={sourceFile:o,...await is(o,t)},e._preparedProof=l)),pe()&&i.dataSource==="offline"){let d=new Date().toISOString(),b=`local-${Qa()}`,g={id:b,player_id:"local-sandbox",map_id:n.map_id,division:n.division,display_name:n.display_name,team:n.team,carry:n.carry,score:n.score,related_url:n.related_url,team_psychubes:n.team_psychubes||null,team_resonance_codes:n.team_resonance_codes||null,status:"approved",isLocal:!0,created_at:d,approved_at:d},y=ya();y.mane.unshift(g),sn(y);try{localStorage.setItem("mane-nickname",n.display_name)}catch{}ma("mane"),Ze();let h=i.maneMaps.find(S=>S.id===n.map_id);i.mode="mane",i.manePage="scores",h&&(i.maneSection=h.section),i.maneMapId=n.map_id,i.maneDivision=n.division,i.maneCarry="",i.maneAfflatus="",i.maneQuery="";let v=`mane-${b}`;i.highlightRecordId=v,Ye=v,xe(),K(),Q(r("offlineSubmitSuccess",{},t));return}if(!c||!l)throw new Error(r("errProofRequired",{},t));await Ht();let u=i.session||(await X(H.auth.signInAnonymously())).session;if(!u)throw new Error(_("Could not start submission session. Please retry.","建立投稿会话失败，请重试。",t));let p=`${u.user.id}/${Qa()}.${da[l.mime]}`,f=H.storage.from("mane-proofs");await X(f.upload(p,l.uploadFile,{contentType:l.mime}));try{await X(H.rpc("submit_mane_result",{p_record:{...n,evidence_path:p},p_contact:String(a.get("contact")??"").trim()||null}))}catch(d){throw await f.remove([p]),Za(d)?new Error(_("Live database has not enabled Psychube/Resonance columns yet. Clear builds or ask an admin to run the migration.","线上数据库尚未添加心相/共鸣码存储列：请联系站长运行配套迁移 SQL，或暂时清空心相与共鸣码后再提交。",t)):d}i.session=u,i.user=u.user;try{localStorage.setItem("mane-nickname",n.display_name)}catch{}ma("mane"),xe(),Q(r("toastSubmitted",{},t))}function Zi(e,t=!1,a=E()){return`<label class="resonance-choice"${e==="zero"?"":" hidden"}>
    <input name="resonanceTen" type="checkbox"${e==="zero"?"":" disabled"}${t&&e==="zero"?" checked":""}>
    ${s(r("fieldRes10Check",{},a))}</label>`}function Lo(e,t=E()){return Te(e).map(a=>`<option value="${s(a.id)}"${a.id===i.fbStageId?" selected":""}>${s(Re(a,t))}</option>`).join("")}function Ro(e){let t=e.elements.namedItem("proof"),a=e.elements.namedItem("stage"),n=e.elements.namedItem("rounds"),o=e.elements.namedItem("version"),c=e.querySelector("#fbScreenshotStatus"),l=e.querySelector("#fbProofPreview"),u=0,m=!1,p=!1,f=[];a.addEventListener("change",()=>{m=!0,delete e.dataset.ocrStageNumber}),n.addEventListener("change",()=>{p=!0}),t.addEventListener("change",async()=>{let d=E(),b=++u;e._preparedProof=null,e._preparedProofPromise=null,f.reverse().forEach(T=>T()),f=[],qe();let g=t.files[0];if(jt(l),!g?.size){c.textContent="";return}if(!ns(g)){c.textContent=r("errProofType",{},d);return}if(g.size>ss){c.textContent=_("Screenshot file exceeds 30 MB limit. Please trim or resize it first.","截图文件超过 30 MB 上限，请先裁剪或压缩后再上传。",d);return}Ai(l,g),c.textContent=g.size>Xs?_("Screenshot > 5 MB: compressing for upload and analyzing…","截图超过 5 MB，正在自动压缩并识别通关截图…",d):_("Analyzing clear screenshot…","正在识别通关截图…",d);let h=is(g,d);e._preparedProofPromise={sourceFile:g,promise:h};let[v,S]=await Promise.allSettled([h,gi().then(T=>T.recognizeFlashbackScreenshot(g))]);if(!e.isConnected||b!==u)return;if(v.status==="fulfilled")e._preparedProof={sourceFile:g,...v.value},v.value.compressed&&cn(l,g,_(`Auto-compressed to ${We(v.value.finalSize)}`,`已自动压缩至 ${We(v.value.finalSize)}`,d));else{jt(l),c.textContent=v.reason?.message||r("errProofSize",{},d);return}let C=e._preparedProof?.compressed?_(` · Auto-compressed to ${We(e._preparedProof.finalSize)}`,` · 已自动压缩至 ${We(e._preparedProof.finalSize)}`,d):"";if(S.status==="rejected"){c.textContent=_("Unable to parse this screenshot; please fill in manually.","暂时无法识别这张截图，请手动填写。",d)+C;return}let w=S.value;if(!w){c.textContent=_("Could not auto-detect this clear screen. Please fill in manually.","暂未识别这张图的通关画面，请手动填写。",d)+C;return}let M=Te(o.value).find(T=>T.stage_no===w.stage);if(M&&!m){let T=a.value;a.value=M.id,e.dataset.ocrStageNumber=String(M.stage_no),f.push(()=>{m||(delete e.dataset.ocrStageNumber,[...a.options].some(R=>R.value===T)?a.value=T:a.selectedIndex=0)})}w.rounds!==null&&!p&&(n.value=String(w.rounds),f.push(()=>{p||(n.value="")}));let $=0,k=0;for(let[T,{character:R,psychube:I}]of w.slots.entries()){if(!R)continue;let A=B.chars.some(D=>vt(D).some(U=>Y(U)===Y(R)));!B.chars[T]&&!A&&(B.chars[T]=R,$++,f.push(()=>{B.chars[T]===R&&!B.carries[T]&&!B.psychubes[T]&&!B.resonanceCodes[T]&&(B.chars[T]="")})),I&&B.chars[T]===R&&!B.psychubes[T]&&(B.psychubes[T]=I,k++,f.push(()=>{B.chars[T]===R&&B.psychubes[T]===I&&(B.psychubes[T]="")}))}$||k?qe():fa(e);let P=M?Re(M,d):_("Stage TBD","关卡待确认",d),F=w.rounds===null?_("Rounds TBD","回合待确认",d):ke(w.rounds,d),L=$===1?"arcanist":"arcanists",G=k===1?"psychube":"psychubes";c.textContent=_(`Detected: ${P} · ${F} · ${$} ${L} / ${k} ${G}.`,`识别结果：${P} · ${F}。已预填 ${$} 个角色、${k} 个心相，请核对并补填其余信息。`,d)+C})}function ts(){let e=E();if(!i.connected||!i.fbStages.length||Wa)return;let t=i.fbVersions.filter(Ot);if(!t.length){Q(_("No cycle is currently open for submissions.","当前暂无已开放投稿的期次。",e),"error");return}let a=pe()&&i.dataSource==="offline";if(!a&&!i.user){ye(`
      <div class="modal-eyebrow">GUEST PROFILE</div>
      <h2>${s(_("Set Public Timekeeper Name","设置公开展示昵称",e))}</h2>
      <p class="modal-subtitle">${s(_("Your name will appear publicly on Focused Flashback boards and Hall of Fame.","昵称将公开显示于焦点闪回榜单与荣誉殿堂，同一浏览器会保留您的投稿身份。",e))}</p>
      <form id="fbGuestForm">
        <div class="field">
          <label for="fbGuestName">${s(r("fieldPlayerName",{},e))} *</label>
          <input id="fbGuestName" name="name" required minlength="2" maxlength="24" autocomplete="nickname" />
        </div>
        <div class="form-actions">
          <button type="button" class="outline-btn" data-action="close-modal">${s(r("btnCancel",{},e))}</button>
          <button type="submit" class="copper-btn">${s(_("Continue →","继续投稿 →",e))}</button>
        </div>
      </form>`);return}if(!a&&!i.profile){Ji(!0);return}let n=_i("flashback");n?ki(n):ua();let o=i.profile?.display_name||"";try{o=o||localStorage.getItem("mane-nickname")||""}catch{}let c=n?.nickname||o,l=n?.version&&t.some(C=>C.id===n.version)?n.version:t.some(C=>C.id===i.fbVersionId)?i.fbVersionId:t[0].id,u=Te(l),m=n?.stage&&u.some(C=>C.id===n.stage)?n.stage:u.some(C=>C.id===i.fbStageId)?i.fbStageId:u[0]?.id||"",p=n?.group&&zt.includes(n.group)?n.group:i.fbGroup,f=n&&/^[0-6]$/.test(String(n.rounds??""))?String(n.rounds):"",d=$t(e),b=i.fbVersions.filter(C=>!Ot(C)&&C.opens_at),g=b.length?`<div class="draft-restore-bar"><span>✦ ${s(_(`${Ce(b[0],e)} opens for submissions on ${be(b[0].opens_at,e)}.`,`${Ce(b[0],e)} 将于 ${be(b[0].opens_at,e)} 自动开放投稿。`,e))}</span></div>`:"",y=n?`<div class="draft-restore-bar" id="submitDraftBar"><span>✦ ${s(r("draftRestored",{},e))}</span><button type="button" class="text-link-btn" data-clear-draft="flashback">${s(r("clearDraft",{},e))}</button></div>`:"",h=a?`<div class="draft-restore-bar" style="border-left-color:var(--local-teal);border-color:rgba(140,211,200,0.45);background:rgba(68,148,138,0.16)"><span>✦ ${s(r("offlineSubmitNote",{},e))}</span></div>`:"",v=wa("fb-submit",e);ye(`
    <div class="modal-eyebrow">FLASHBACK ARCHIVE · SUBMIT</div>
    <h2>${s(r("submitFbTitle",{},e))}</h2>
    <div class="modal-subtitle">
      <span class="resonance-tag">✦ ${s(_("Screenshot OCR Ready","已支持图像识别",e))}</span>
      <small class="field-hint" style="display:block;margin-top:6px">${s(r("submitFbSub",{},e))}</small>
    </div>
    ${v}
    ${g}
    ${h}
    ${y}
    <form id="fbSubmitForm">
      <div class="field">
        <label for="fbFormProof">${s(r("fieldProof",{},e))}${a?` (${s(r("slotOptional",{},e))})`:" *"}</label>
        <input id="fbFormProof" name="proof" type="file" accept="image/png,image/jpeg,image/webp" ${a?"":"required"} />
        <span class="field-hint">${s(a?_("Offline Sandbox Mode: screenshot optional; saved locally in your browser. Uploading one still runs OCR preview.","离线沙盒模式：截图选填，投稿保存在本机浏览器中；上传截图仍可体验自动识别。",e):r("fieldProofHint",{},e))}</span>
        <span class="field-hint" id="fbScreenshotStatus" role="status"></span>
        <div id="fbProofPreview" class="proof-upload-preview" hidden></div>
      </div>
      <div class="form-grid">
        <div class="field"><label for="fbNick">${s(r("fieldPlayerName",{},e))} *</label><input id="fbNick" name="nickname" ${a?'required minlength="2" maxlength="24"':"readonly"} value="${s(c)}" /></div>
        <div class="field"><label for="fbFormVersion">${s(r("fieldVersion",{},e))} *</label><select id="fbFormVersion" name="version">${De(t.map(C=>[C.id,Ce(C,e)]),l)}</select></div>
      </div>
      <div class="form-grid">
        <div class="field"><label for="fbFormStage">${s(r("fieldStage",{},e))} *</label><select id="fbFormStage" name="stage">${De(u.map(C=>[C.id,Re(C,e)]),m)}</select></div>
        <div class="field"><label for="fbFormGroup">${s(r("fieldDivision",{},e))} *</label><select id="fbFormGroup" name="group">${De(Object.entries(d),p)}</select></div>
      </div>
      <div class="field"><label for="fbFormRounds">${s(r("fieldRounds",{},e))} *</label><select id="fbFormRounds" name="rounds" required><option value="">${s(_("Select rounds (0–6)","请选择回合数",e))}</option>${Array.from({length:7},(C,w)=>`<option value="${w}"${f===String(w)?" selected":""}>${s(r("roundsFull",{n:w},e))}</option>`).join("")}</select></div>
      ${Zi(p,!!n?.resonanceTen,e)}
      ${rn(e)}
      <div class="field">
        <label for="fbFormLink">${s(r("fieldRelatedUrl",{},e))}</label>
        <input id="fbFormLink" name="relatedUrl" type="url" maxlength="2048" placeholder="${s(r("fieldRelatedUrlPlaceholder",{},e))}" value="${s(n?.relatedUrl||"")}" />
      </div>
      ${ja(e)}
      <p class="submit-portray-note">✦ ${s(r("submitPortrayLimitNote",{},e))}</p>
      <div class="form-actions">
        <button type="button" class="ghost-btn" id="clearDraftBtn" data-clear-draft="flashback" ${n?"":"hidden"}>${s(r("clearDraft",{},e))}</button>
        <button type="button" class="outline-btn" data-action="close-modal">${s(r("btnCancel",{},e))}</button>
        <button type="submit" class="copper-btn">${s(r("btnSubmitNow",{},e))} →</button>
      </div>
    </form>`,!0);let S=O("#fbSubmitForm");n?.contact&&S?.elements?.namedItem("contact")&&(S.elements.namedItem("contact").value=n.contact),Ro(S)}async function Po(e){let t=E(),a=new FormData(e),n=String(a.get("nickname")??"").trim(),o=String(a.get("rounds")??""),c=Number(o),l=a.get("proof"),u=!!(l&&l.size>0),m=String(a.get("version")),p=String(a.get("stage")),f=String(a.get("group"));if(n.length<2||n.length>24)throw new Error(r("errPlayerRequired",{},t));if(!/^[0-6]$/.test(o))throw new Error(r("errRoundsInvalid",{},t));let d=i.fbVersions.find(C=>C.id===m);if(!Ot(d))throw new Error(_(`This cycle opens on ${be(d?.opens_at,t)}.`,`该期次将于 ${be(d?.opens_at,t)} 自动开放投稿。`,t));if(!i.fbStages.some(C=>C.id===p&&C.version_id===m))throw new Error(_("Selected cycle and stage do not match.","所选版本与关卡不匹配。",t));let b=an();Is(b.team,t);let g=$a(a.get("relatedUrl"))||null,y=null;if(u&&(e._preparedProof?.sourceFile===l?y=e._preparedProof:e._preparedProofPromise?.sourceFile===l?(y={sourceFile:l,...await e._preparedProofPromise.promise},e._preparedProof=y):(y={sourceFile:l,...await is(l,t)},e._preparedProof=y)),pe()&&i.dataSource==="offline"){let C=new Date().toISOString(),w=`local-${Qa()}`,M=i.fbStages.find(L=>L.id===p),$=i.fbVersions.find(L=>L.id===m),k={id:w,player_id:`local-player:${le(n)}`,stage_id:p,group_code:f,team:b.team,team_key:Dt(b.team),carry_name:b.carry,rounds:c,created_at:C,display_name:n,stage_no:M?.stage_no||1,stage_name:M?.name||"",version_id:m,version_name:$?.label||"",related_url:g,resonance_ten:f==="zero"&&a.has("resonanceTen"),team_psychubes:b.hasPsychubes?b.psychubes:null,team_resonance_codes:b.hasResonance?b.resonanceCodes:null,status:"approved",isLocal:!0},P=ya();P.flashback.unshift(k),sn(P);try{localStorage.setItem("mane-nickname",n)}catch{}ma("flashback"),Ze(),i.mode="flashback",i.fbPage="leaderboard",i.fbVersionId=m,i.fbStageId=p,i.fbGroup=f,i.fbResonanceOnly=!1,i.fbCarry="",i.fbAfflatus="",i.fbQuery="";let F=`fb-${w}`;i.highlightRecordId=F,Ye=F,xe(),K(),Q(r("offlineSubmitSuccess",{},t));return}if(!u||!y)throw new Error(r("errProofRequired",{},t));await Ht();let h=await X(H.rpc("flashback_existing_lineup",{p_stage_id:p,p_group_code:f,p_team:b.team,p_rounds:c}));if(h?.length){let{matched_team:C,incumbent_rounds:w}=h[0],M=(C||[]).map($=>W($,t)).join(N(t)?", ":"、");throw new Error(_(`This lineup already exists: ${M} (${w}R). Submit fewer rounds or adjust the lineup.`,`已有该队伍：${M}（${w} 回合）。请减少回合，或调整阵容。`,t))}let v=`${i.user.id}/${Qa()}.${da[y.mime]}`;await X(H.storage.from("proofs").upload(v,y.uploadFile,{contentType:y.mime,upsert:!1}));let S={stage_id:p,group_code:f,team:b.team,carry_name:b.carry,rounds:c,evidence_path:v,related_url:g,resonance_ten:f==="zero"&&a.has("resonanceTen")};b.hasPsychubes&&(S.team_psychubes=b.psychubes),b.hasResonance&&(S.team_resonance_codes=b.resonanceCodes);try{await X(H.rpc("submit_flashback_result",{p_record:S,p_contact:String(a.get("contact")??"").trim()||null}))}catch(C){throw await H.storage.from("proofs").remove([v]),Za(C)?new Error(_("Live database has not enabled Psychube/Resonance columns yet. Clear builds or ask an admin to run the migration.","线上数据库尚未添加心相/共鸣码存储列：请联系站长运行配套迁移 SQL，或暂时清空心相与共鸣码后再提交。",t)):C}ma("flashback"),xe(),await ht(),Q(r("toastSubmitted",{},t))}async function Io(){let e=E(),t=Vi(),{division:a,map:n}=i.maneDaily,o=n?i.maneMaps.filter(l=>l.id===n):i.maneMaps,c=Hs(i.maneDailyScores,{date:t,division:a,mapIds:n?[n]:[]});await Ks({date:t,divisions:a?[a]:zt,maps:o.length?o:i.maneMaps,dailyRows:c,totals:i.maneTotals,divisionLabels:$t(e),sectionLabels:Qs(e),lang:e}),Q(_("Excel workbook exported.","Excel 表格已导出。",e))}async function Bo(e=i.mode){let t=E(),a=e==="flashback",n=pe()&&i.dataSource==="offline",o=n?ya():null,c=n?a?o.flashback:o.mane:null,l=n?r("mySubOffline",{},t):_("Guest submissions are linked to this browser session — check back here for review status and moderator notes.","使用昵称投稿后，请在原浏览器查看审核进度与管理员回复。",t);ye(`<div class="moderation-tabs modal-top-tabs" role="group" aria-label="${s(r("modeSwitcherAria",{},t))}">
    <button class="outline-btn ${a?"":"selected"}" type="button" data-progress-board="mane">${s(r("modeMane",{},t))}</button>
    <button class="outline-btn ${a?"selected":""}" type="button" data-progress-board="flashback">${s(r("modeFlashback",{},t))}</button>
  </div><section id="progressPanel"></section><p class="field-hint">${s(l)}</p>`,!0);let u=O("#progressPanel");if(!u)return;let m=n?null:H;if(!n&&!m){u.innerHTML=`<div class="section-header"><div><h2>${s(r("mySubTitle",{},t))}</h2><p class="section-subtitle">${s(r("statusSyncing",{},t))}</p></div></div><p class="empty-note">${s(r("emptyTitleLoading",{},t))}</p>`;try{m=await Ht(),await Gt()}catch(p){if(!u.isConnected)return;u.innerHTML=`<div class="section-header"><div><h2>${s(r("mySubTitle",{},t))}</h2></div></div><div class="empty-state"><h3>${s(_("Unable to reach live server","暂时无法连接实时服务器",t))}</h3><p>${s(p?.message||r("offlineSyncFail",{},t))}</p><div class="form-actions"><button type="button" class="outline-btn" data-progress-board="${s(e)}">${s(_("Retry ↻","重试 ↻",t))}</button></div></div>`;return}if(!u.isConnected)return}Yn(u,{client:m,ownerId:n?null:i.user?.id,table:a?"submissions":"mane_entries",columns:a?"stage_id,group_code,carry_name,rounds,team,resonance_ten":"map_id,division,carry,score,team",offlineRows:c,onClearOffline:n?()=>(Or(a?"flashback":"mane"),Ze(),K(),Q(r("offlineClearedToast",{},t)),[]):null,lang:t,describe(p){let f=p.display_name?`${p.display_name} · `:"";if(!a){let g=i.maneMaps.find(h=>h.id===p.map_id);return{title:g?me(g.name,t):_("Hidden Boss","已隐藏地图",t),summary:`${f}${se(p.division,t)} · ${r("mainDpsLabel",{},t)}: ${Se(p.carry,t)} · ${de(p.score,t)}`}}let d=i.fbStages.find(g=>g.id===p.stage_id);return{title:d?Re(d,t):_("Hidden Stage","已隐藏关卡",t),summary:`${f}${se(p.group_code,t)}${p.resonance_ten?` · ${r("res10Badge",{},t)}`:""} · ${r("mainDpsLabel",{},t)}: ${Se(p.carry_name,t)} · ${r("roundsFull",{n:p.rounds},t)}`}}})}function fi(){let e=E();ye(`
    <div class="modal-eyebrow">ADMIN AUTHENTICATION</div>
    <h2>${s(r("loginTitle",{},e))}</h2>
    <p class="modal-subtitle">${s(r("loginSub",{},e))}</p>
    <form id="adminLoginForm">
      <div class="field">
        <label for="adminEmail">${s(r("loginEmail",{},e))} *</label>
        <input id="adminEmail" name="email" type="email" required autocomplete="email" />
      </div>
      <span class="field-hint">${s(_("A one-time magic sign-in link will be sent to your authorized moderator email.","收到邮件后，请在同一浏览器内打开一次性登录链接并返回本页。",e))}</span>
      <div class="form-actions">
        <button type="button" class="outline-btn" data-action="close-modal">${s(r("btnCancel",{},e))}</button>
        <button type="submit" class="copper-btn">${s(r("loginBtn",{},e))}</button>
      </div>
    </form>`)}function Ji(e=!1){let t=E();ye(`
    <div class="modal-eyebrow">ACCOUNT &amp; PROFILE</div>
    <h2>${s(r("profileTitle",{},t))}</h2>
    <form id="profileForm" data-for-fb="${e}">
      <div class="field">
        <label for="profileNick">${s(r("profileDisplayName",{},t))}</label>
        <input id="profileNick" name="name" required minlength="2" maxlength="24" value="${s(i.profile?.display_name||"")}" />
      </div>
      <div class="form-actions">
        ${i.user?.is_anonymous?`<button type="button" class="outline-btn" data-action="open-login">${s(r("btnAdminLogin",{},t))}</button>`:`<button type="button" class="outline-btn" data-action="logout">${s(r("logoutBtn",{},t))}</button>`}
        ${i.isAdmin?`<button type="button" class="outline-btn" data-action="open-admin">${s(r("btnAdmin",{},t))}</button>`:""}
        <button type="submit" class="copper-btn">${s(r("profileSave",{},t))}</button>
      </div>
    </form>`)}function Xi(e,t=E()){let{psychubes:a,resonanceCodes:n}=Ue(e);if(!a.some(Boolean)&&!n.some(Boolean))return"";let o=(e.team||[]).map((c,l)=>{let u=a[l]||"",m=n[l]||"";if(!u&&!m)return"";let p=W(c,t),f=u?Ee(u,t):"";return`${s(p)}: ${f?`${s(r("buildTagPsy",{},t))} [${s(f)}]`:""}${f&&m?" · ":""}${m?`${s(r("buildTagRes",{},t))} ${s(m)}`:""}`}).filter(Boolean);return o.length?`<br/>${s(_("Builds","配装",t))}: ${o.join(" | ")}`:""}var Fo={mane:{tab:"",name:"",location:"",division:"",page:0},flashback:{tab:"",name:"",location:"",division:"",page:0}},Qi=new WeakMap;async function er(e,t,a,n,o,c,l){let u=E();if(!e?.isConnected)return;let m=Fo[t];m.tab!==a&&(m.tab=a,m.page=0),o.some(([,d])=>d.some(([b])=>b===m.location))||(m.location=""),e.insertAdjacentHTML("beforebegin",Zn(m,n,o,u));let p=0;async function f(d=!1){let b=++p;d||(e.textContent=r("emptyTitleLoading",{},u));try{let g=await c(m);if(!e.isConnected||b!==p)return;if(!g.length&&m.page>0)return m.page--,f(d);e.innerHTML=l(g.slice(0,xt))+Xn(m.page,g.length>xt,u)}catch(g){e.isConnected&&b===p&&(e.textContent=`${_("Load failed","读取失败",u)}: ${g.message}`)}}Qi.set(e,{tab:a,load:f}),Jn(e.previousElementSibling,e,m,f),await f()}async function nt(e,t,a,n,{changedRankings:o=!1,card:c=null}={}){if(o&&rt.add(t),Q(n),!e?.isConnected){rs();return}let l=Qi.get(e.querySelector("#adminList"));l?.tab===a?(c?.remove(),await l.load(!0)):t==="mane"?await la(a):await It(a)}async function No(e){let t=E(),a=e.closest(".review-card"),n=a?.querySelector(".review-proof");if(!n)return;let o=n.querySelector(".review-proof-status"),c=e.dataset.proofSize==="original",l=c?"original":"preview";if(n.dataset.proofSize===l)return;let u=e.dataset.maneProof?"mane":"flashback",m=e.dataset.maneProof||e.dataset.fbProof,p=a.querySelectorAll("[data-mane-proof], [data-fb-proof]");if(![...p].some(f=>f.disabled)){p.forEach(f=>{f.disabled=!0}),o.textContent=c?_("Loading original image…","正在读取原图…",t):_("Generating preview…","正在生成截图预览…",t);try{let f;if(c){let b=u==="mane"?"mane_entries":"submissions",g=u==="mane"?"mane-proofs":"proofs",y=await X(H.from(b).select("evidence_path").eq("id",m).single());f=await X(H.storage.from(g).download(y.evidence_path))}else f=await X(H.functions.invoke("moderation-proof-preview",{body:{board:u,id:m},region:"ap-northeast-1",timeout:15e3})),f instanceof Blob&&(f=new Blob([f],{type:"image/jpeg"}));let d=await Mi(f);if(!n.isConnected)return;d.alt=c?_("Original proof screenshot","审核截图原图",t):_("Proof preview","审核截图预览",t),d.className="proof-img",n.querySelector(".review-proof-image").replaceChildren(d),n.dataset.proofSize=l,o.textContent=c?_("Showing original image.","正在显示原图。",t):_("Showing compressed preview.","正在显示压缩预览。",t)}catch{n.isConnected&&(o.textContent=c?_("Failed to load original screenshot.","原图读取失败，截图可能已过期。",t):_("Preview unavailable; try View Original.","预览暂不可用，可选择「查看原图」。",t))}finally{p.forEach(f=>{f.disabled=!1})}}}function tr(e,t,a,n=E()){if(!a)return"";let o=e==="mane"?"data-mane-proof":"data-fb-proof";return`
    <div class="review-proof">
      <span class="review-proof-status" role="status"></span>
      <div class="review-proof-image"></div>
    </div>
    <div class="review-actions">
      <button type="button" class="outline-btn" ${o}="${s(t)}">${s(_("Preview Proof","查看截图预览",n))}</button>
      <button type="button" class="text-link-btn" ${o}="${s(t)}" data-proof-size="original">${s(_("View Original","查看原图",n))}</button>
    </div>`}function zo(e){let t=E();if(!i.isAdmin)return Q(_("Admin access required.","仅管理员可导出成绩。",t));let a=new Map;for(let n of i.maneMaps){let o=`${n.edition} · ${ge(n.section,t)}`;a.has(o)||a.set(o,[]),a.get(o).push(n)}ye(`
    <div class="modal-eyebrow">MANE’S BULLETIN · EXPORT</div>
    <h2>${s(r("adminExportExcel",{},t))}</h2>
    <form id="maneExportForm">
      <fieldset style="border:1px solid var(--line-hair);margin:0 0 12px;min-width:0">
        <legend>${s(_("Sheets","导出内容",t))}</legend>
        <div style="display:flex;flex-wrap:wrap;gap:12px">
          <label><input type="checkbox" name="sheet" value="daily" checked> ${s(r("navDaily",{},t))}</label>
          <label><input type="checkbox" name="sheet" value="totals" checked> ${s(r("navTotals",{},t))}</label>
        </div>
      </fieldset>
      <div class="form-grid">
        <div class="field"><label for="maneExportDivision">${s(r("fieldDivision",{},t))}</label>
          <select id="maneExportDivision" name="division">${De([["",r("dailyAllDivisions",{},t)],...Object.entries($t(t))],"")}</select>
        </div>
      </div>
      <fieldset style="border:1px solid var(--line-hair);margin:0 0 12px;min-width:0">
        <legend>${s(r("fieldBoss",{},t))}</legend>
        <div class="form-actions" style="justify-content:flex-start;margin:6px 0">
          <button type="button" class="outline-btn" data-mane-export-maps="all">${s(r("afflatusAll",{},t))}</button>
          <button type="button" class="outline-btn" data-mane-export-maps="none">${s(r("resetFilter",{},t))}</button>
        </div>
        <div style="max-height:190px;overflow:auto">
          ${[...a].map(([n,o])=>`<div>
            <strong class="field-hint">${s(n)}</strong>
            ${o.map(c=>`<label style="display:flex;align-items:center;gap:8px">
              <input type="checkbox" name="map" value="${s(c.id)}" checked> ${s(me(c.name,t))}
            </label>`).join("")}
          </div>`).join("")}
        </div>
      </fieldset>
      <div class="form-actions">
        <button type="button" class="outline-btn" data-mane-admin="${s(e)}">${s(r("btnCancel",{},t))}</button>
        <button type="submit" class="copper-btn">${s(r("btnExportExcel",{},t))}</button>
      </div>
    </form>`,!0)}async function jo(e){let t=E();if(!i.isAdmin)throw new Error(_("Admin access required.","仅管理员可导出成绩。",t));let a=new FormData(e),n=new Set(a.getAll("sheet")),o=new Set(a.getAll("map")),c=i.maneMaps.filter(f=>o.has(f.id));if(!n.size)throw new Error(_("Select at least one sheet.","请至少选择一种导出内容。",t));if(!c.length)throw new Error(_("Select at least one boss.","请至少选择一个关卡。",t));let l=a.get("division");if(l&&!zt.includes(l))throw new Error(_("Invalid division.","筛选条件无效。",t));let u=Tt(),[m,p]=await Promise.all([n.has("daily")?Ui({date:u,division:l,mapIds:c.map(f=>f.id)}):null,n.has("totals")?Jr("mane_carry_total_leaderboard",["section","edition","division","carry_key"]):null]);!e.isConnected||!i.isAdmin||await Ks({date:u,divisions:l?[l]:zt,maps:c,dailyRows:m,totals:p,divisionLabels:$t(t),sectionLabels:Qs(t),lang:t,canDownload:()=>e.isConnected&&i.isAdmin})}async function la(e="pending"){let t=E();if(!i.isAdmin||!H)return Q(_("Admin access required.","仅管理员可访问审核后台。",t));ye(`
    <div class="modal-eyebrow">MODERATION · ${s(r("modeMane",{},t))}</div>
    <h2>${s(r("adminTitle",{},t))}</h2>
    <div class="moderation-tabs">
      ${Br.map(n=>`<button type="button" class="outline-btn ${n===e?"selected":""}" data-mane-admin="${n}">${s(fs(n,t))}</button>`).join("")}
      <button type="button" class="outline-btn" data-mane-export="${s(e)}">${s(r("adminExportExcel",{},t))}</button>
      <button type="button" class="outline-btn" data-action="mane-maps-admin">${s(r("adminMapsManage",{},t))}</button>
      <button type="button" class="ghost-btn" data-action="fb-admin-open">${s(r("modeFlashback",{},t))} ⇄</button>
    </div>
    <div id="adminList"><p class="modal-subtitle">${s(r("emptyTitleLoading",{},t))}</p></div>`,!0);let a=O("#adminList");try{let n=await X(H.from("mane_maps").select("id,name,section,edition,active").order("edition",{ascending:!1}).order("position")),o=new Map;for(let u of n){let m=`${u.edition} · ${ge(u.section,t)}`;o.has(m)||o.set(m,[]);let p=me(u.name,t);o.get(m).push([u.id,u.active?p:`${p} (${_("Hidden","隐藏",t)})`])}let c=u=>X(Ps(H.from("mane_entries").select("*,submission_contacts(contact)").eq("status",e).is("archived_at",null),u,"map_id","division")),l=N(t)?", ":"、";await er(a,"mane",e,r("fieldBoss",{},t),[...o],c,u=>u.length?u.map(m=>{let p=n.find(f=>f.id===m.map_id);return`
            <article class="review-card" data-entry="${s(m.id)}" data-revision="${s(m.updated_at)}" data-status="${s(e)}">
              <div class="review-top">
                <strong>${s(m.display_name)}</strong>
                <span class="score-value" style="font-size:16px">${de(m.score,t)}</span>
              </div>
              <div class="review-meta">
                ${s(p?me(p.name,t):_("Hidden Boss","已隐藏地图",t))} · ${s(se(m.division,t))} · ${s(be(m.created_at,t))}<br/>
                ${s(r("mainDpsLabel",{},t))}: ${s(Se(m.carry,t))} | ${s(r("colLineup",{},t))}: ${s((m.team||[]).map(f=>W(f,t)).join(l))}
                ${Xi(m,t)}
                ${m.review_note?`<br/>${s(_("Note","备注",t))}: ${s(m.review_note)}`:""}
              </div>
              ${Ls(m.submission_contacts,t)}${Sa(m.related_url,r("relatedLink",{},t))}
              ${tr("mane",m.id,m.evidence_path,t)}
              <div class="review-actions">
                <button type="button" class="outline-btn" data-mane-edit="${s(m.id)}">${s(r("adminEdit",{},t))}</button>
                ${e==="pending"?`<button type="button" class="approve-btn" data-mane-decision="approved">✓ ${s(r("adminApprove",{},t))}</button><button type="button" class="danger-btn" data-mane-decision="rejected">× ${s(r("adminReject",{},t))}</button>`:""}
                ${e==="approved"?`<button type="button" class="danger-btn" data-mane-decision="removed">${s(r("adminDelete",{},t))}</button>`:""}
                ${e==="rejected"?`<button type="button" class="approve-btn" data-action="mane-reopen">${s(_("Reopen","退回待审核",t))}</button><button type="button" class="danger-btn" data-action="mane-delete-rejected">${s(r("adminDelete",{},t))}</button>`:""}
              </div>
            </article>`}).join(""):`<div class="empty-state"><h3>${s(r("emptyTitleEmpty",{},t))}</h3></div>`)}catch(n){a?.isConnected&&(a.innerHTML=`<p class="modal-subtitle">${s(n.message)}</p>`)}}async function Zs(){let e=E();if(!i.isAdmin||!H)return;let t=await X(H.from("mane_maps").select("*").order("edition",{ascending:!1}).order("position"));ye(`
    <div class="modal-eyebrow">MANE MAPS</div>
    <h2>${s(r("adminMapsManage",{},e))}</h2>
    <div class="moderation-tabs"><button type="button" class="outline-btn" data-mane-admin="pending">← ${s(r("btnCancel",{},e))}</button></div>
    <form id="maneMapForm" style="margin-bottom:18px">
      <div class="form-grid">
        <div class="field"><label for="mmName">${s(r("fieldBoss",{},e))} *</label><input id="mmName" name="name" required maxlength="60" /></div>
        <div class="field"><label for="mmEd">${s(r("fieldVersion",{},e))} *</label><input id="mmEd" name="edition" required maxlength="30" value="${s(t[0]?.edition||"4.1")}" /></div>
        <div class="field"><label for="mmSec">${s(r("sectionLabel",{},e))}</label><select id="mmSec" name="section">${De(Object.entries(Qs(e)),"new")}</select></div>
        <div class="field"><label for="mmPos">${s(_("Order","排序值",e))}</label><input id="mmPos" name="position" type="number" min="1" value="100" required /></div>
      </div>
      <div class="form-actions"><button type="submit" class="copper-btn">${s(_("Add Boss","新增首领地图",e))}</button></div>
    </form>
    ${t.map(a=>`
      <article class="review-card" style="display:flex;align-items:center;justify-content:space-between;gap:12px">
        <div>
          <strong>${s(me(a.name,e))}</strong>
          <div class="review-meta" style="margin:2px 0 0">${s(a.edition)} · ${s(ge(a.section,e))} · ${s(a.active?_("Visible","显示中",e):_("Hidden","已隐藏",e))}</div>
        </div>
        <button type="button" class="outline-btn" data-toggle-mane-map="${s(a.id)}" data-active="${a.active}">${s(a.active?_("Hide","隐藏地图",e):_("Restore","恢复显示",e))}</button>
      </article>`).join("")}`,!0)}async function It(e="pending",t=""){let a=E();if(!i.isAdmin||!H)return Q(_("Admin access required.","仅管理员可访问审核后台。",a));ri.includes(e)||(e="pending"),ye(`
    <div class="modal-eyebrow">MODERATION · ${s(r("modeFlashback",{},a))}</div>
    <h2>${s(r("adminTitle",{},a))}</h2>
    <div class="moderation-tabs">
      ${ri.filter(o=>o!=="historical"||i.fbArchives.length).map(o=>`<button type="button" class="outline-btn ${o===e?"selected":""}" data-fb-admin="${o}">${s(fs(o,a))}</button>`).join("")}
      <button type="button" class="outline-btn" data-action="fb-versions-admin">${s(r("adminVersionsManage",{},a))}</button>
      <button type="button" class="ghost-btn" data-mane-admin="pending">${s(r("modeMane",{},a))} ⇄</button>
    </div>
    <div id="adminList"><p class="modal-subtitle">${s(r("emptyTitleLoading",{},a))}</p></div>`,!0);let n=O("#adminList");if(e==="historical"){n.innerHTML=i.fbVersions.flatMap(o=>Te(o.id).map(c=>{let l=i.fbArchives.filter(u=>u.stage_id===c.id).sort((u,m)=>u.display_order-m.display_order);return l.length?`<details class="review-card" ${t===c.id?"open":""}>
        <summary>${s(Ce(o,a))} · ${s(Re(c,a))} · ${l.length}</summary>
        ${l.map(u=>`<div class="review-card" style="margin-top:8px">
          <strong>${s(u.credited_player)}</strong>
          <div class="review-meta">${s(r("mainDpsLabel",{},a))}: ${(u.carry_names||[]).map(m=>s(W(m,a))).join(" / ")} · ${s(u.lineup_label)}</div>
          <button type="button" class="danger-btn" data-fb-archive="fb-archive-history" data-id="${s(u.id)}" data-stage="${s(c.id)}">${s(r("adminDelete",{},a))}</button>
        </div>`).join("")}
      </details>`:""})).join("")||`<p class="modal-subtitle">${s(r("emptyTitleEmpty",{},a))}</p>`;return}try{let o=i.fbVersions.map(u=>[Ce(u,a),Te(u.id).map(m=>[m.id,Re(m,a)])]),c=async u=>{let m=await X(Ps(H.from("flashback_moderation_list").select("*").eq("status",e),u,"stage_id","group_code"));if(!m.length)return m;let p=await X(H.from("submissions").select("id,team_psychubes,team_resonance_codes").in("id",m.slice(0,xt).map(d=>d.id))),f=new Map(p.map(d=>[d.id,d]));return m.map(d=>({...d,...f.get(d.id)}))},l=(N(a)," / ");await er(n,"flashback",e,r("fieldStage",{},a),o,c,u=>u.length?u.map(m=>{let p=i.fbStages.find(d=>d.id===m.stage_id),f=i.fbVersions.find(d=>d.id===p?.version_id);return`
            <article class="review-card">
              <div class="review-top">
                <strong>${s(m.display_name)} <span class="division-chip">${s(r("roundsFull",{n:m.rounds},a))}</span></strong>
                <span style="font-size:12px;color:var(--ink-muted)">${s(be(m.created_at,a))}</span>
              </div>
              <div class="review-meta">
                ${s(f?Ce(f,a):"")} · ${s(p?Re(p,a):"")} · ${s(se(m.group_code,a))}<br/>
                ${s(r("mainDpsLabel",{},a))}: ${s(Se(m.carry_name,a))} | ${s(r("colLineup",{},a))}: ${(m.team||[]).map(d=>s(W(d,a))).join(l)}
                ${Xi(m,a)}
                ${m.review_note?`<br/>${s(_("Note","备注",a))}: ${s(m.review_note)}`:""}
              </div>
              ${m.resonance_ten?vi(a):""}${Ls(m.contact,a)}${Sa(m.related_url,r("relatedLink",{},a))}
              ${tr("flashback",m.id,m.evidence_path,a)}
              <div class="review-actions">
                ${e==="pending"?`<button type="button" class="approve-btn" data-fb-review="approved" data-id="${s(m.id)}">✓ ${s(r("adminApprove",{},a))}</button><button type="button" class="danger-btn" data-fb-review="rejected" data-id="${s(m.id)}">× ${s(r("adminReject",{},a))}</button>`:""}
                ${e==="approved"?`<button type="button" class="danger-btn" data-fb-remove="${s(m.id)}">${s(r("adminDelete",{},a))}</button>`:""}
                ${e==="rejected"?`<button type="button" class="approve-btn" data-fb-reopen="${s(m.id)}">${s(_("Reopen","退回待审核",a))}</button>`:""}
                <button type="button" class="outline-btn" data-fb-edit="${s(m.id)}" data-tab="${s(e)}">${s(r("adminEdit",{},a))}</button>
                <button type="button" class="danger-btn" data-fb-archive="fb-archive-record" data-id="${s(m.id)}" data-tab="${s(e)}">${s(_("Archive","删除成绩",a))}</button>
              </div>
            </article>`}).join(""):`<div class="empty-state"><h3>${s(r("emptyTitleEmpty",{},a))}</h3></div>`)}catch(o){n?.isConnected&&(n.innerHTML=`<p class="modal-subtitle">${s(o.message)}</p>`)}}function Js(){let e=E();i.isAdmin&&ye(`
    <div class="modal-eyebrow">FLASHBACK CYCLES</div>
    <h2>${s(r("adminVersionsManage",{},e))}</h2>
    <div class="moderation-tabs">
      <button type="button" class="outline-btn" data-fb-admin="pending">← ${s(r("btnCancel",{},e))}</button>
      <button type="button" class="copper-btn" data-fb-edit-version="">+ ${s(_("New Cycle","新建版本",e))}</button>
    </div>
    ${i.fbVersions.map(t=>`
      <article class="review-card">
        <strong>${s(Ce(t,e))}</strong>
        <ul class="review-meta" style="margin:6px 0">
          ${Te(t.id).map(a=>`<li>${s(Re(a,e))}${no(a)>1?` · ${s(_("Linked recurring stage","关联重复关卡",e))}`:""}</li>`).join("")}
        </ul>
        <div class="review-actions">
          <button type="button" class="outline-btn" data-fb-edit-version="${s(t.id)}">${s(r("adminEdit",{},e))}</button>
          <button type="button" class="danger-btn" data-fb-archive="fb-archive-version" data-id="${s(t.id)}">${s(r("adminDelete",{},e))}</button>
        </div>
      </article>`).join("")||`<p class="modal-subtitle">${s(r("emptyTitleEmpty",{},e))}</p>`}`,!0)}function Oo(e=""){let t=E(),a=i.fbVersions.find(c=>c.id===e),n=Te(e),o=c=>{let l=new Map;for(let u of i.fbVersions)for(let m of Te(u.id))m.id===c?.id||l.has(m.challenge_id)||l.set(m.challenge_id,`${u.code} · ${Re(m,t)}`);return c&&!l.has(c.challenge_id)&&l.set(c.challenge_id,_("Keep current link","保留此关当前归属",t)),`<option value="">${s(c?_("Unlink as standalone stage","取消关联，作为新独立关卡",t):_("Standalone stage","作为独立关卡",t))}</option>`+[...l.entries()].map(([u,m])=>`<option value="${s(u)}"${u===c?.challenge_id?" selected":""}>${s(m)}</option>`).join("")};ye(`
    <h2>${s(a?_("Edit Cycle","编辑版本",t):_("New Cycle","新建版本",t))}</h2>
    <form id="fbVersionForm" data-id="${s(e)}">
      <div class="form-grid">
        <div class="field"><label for="fvCode">${s(_("Version Code *","版本代号 *",t))}</label><input id="fvCode" name="code" required maxlength="30" value="${s(a?.code||"")}" /></div>
        <div class="field"><label for="fvLabel">${s(_("Display Label *","展示名称 *",t))}</label><input id="fvLabel" name="label" required maxlength="80" value="${s(a?.label||"")}" /></div>
      </div>
      ${[1,2,3].map(c=>{let l=n.find(u=>u.stage_no===c);return`<div class="form-grid">
          <div class="field"><label for="fvSt${c}">${s(_(`Stage ${c} Name *`,`第 ${c} 关名称 *`,t))}</label><input id="fvSt${c}" name="stage${c}" required maxlength="80" value="${s(l?.name||"")}" /></div>
          <div class="field"><label for="fvRep${c}">${s(_(`Stage ${c} · Recurring Link`,`第 ${c} 关 · 关联重复关卡`,t))}</label><select id="fvRep${c}" name="repeat${c}">${o(l)}</select></div>
        </div>`}).join("")}
      <div class="form-actions">
        <button type="button" class="outline-btn" data-action="fb-versions-admin">${s(r("btnCancel",{},t))}</button>
        <button type="submit" class="copper-btn">${s(r("btnSaveChanges",{},t))}</button>
      </div>
    </form>`,!0)}function K(){lt(),Ge.clear(),ls(),po(),O("#workspace").innerHTML=i.mode==="mane"?yo():_o(),io();let e=O("#maneDailyResults");e&&ho(e);let t=document.querySelector(".dossier-list"),a=t?.querySelector(".dossier-item.active");if(t&&a&&t.scrollWidth>t.clientWidth+4){let n=a.offsetLeft-(t.clientWidth-a.offsetWidth)/2;t.scrollLeft=Math.max(0,n)}if(Ye){let n=document.querySelector(`[data-record-row="${CSS.escape(Ye)}"]`);n&&(Ye="",requestAnimationFrame(()=>{n.scrollIntoView({behavior:"smooth",block:"center"})}))}}document.addEventListener("click",async e=>{i.glossaryOpen&&!e.target.closest("#glossaryPopoverRoot")&&!e.target.closest("[data-glossary-term]")&&lt();let t=e.target.closest(".proof-img, .proof-upload-preview img");if(t?.src){Yr(t.src,t.alt||_("Screenshot zoom preview","截图放大预览"));return}let a=e.target.closest("[data-glossary-term]");if(a){uo(a.dataset.glossaryTerm,a);return}if(e.target.closest('[data-action="close-glossary"]')){lt();return}let n=e.target.closest("[data-open-psy]");if(n){Gi(n.dataset.openPsy);return}let o=e.target.closest("[data-open-char]");if(o){Oi(o.dataset.openChar);return}let c=e.target.closest("[data-open-player]");if(c){Ki(c.dataset.openPlayer);return}let l=e.target.closest("button, a[data-switch-mode]");if(!l)return;let u=l.closest(".modal-box");try{if(l.dataset.setLang){let p=gn(l.dataset.setLang);ro(p);try{await Us(p)}catch(f){console.warn("Language pack load failed:",f)}K(),Z.open&&on(),te.open&&ln();return}if(l.dataset.modeSwitch){i.mode=l.dataset.modeSwitch,i.maneSelectedAppraisal=-1,i.highlightRecordId="",i.mobileFilterOpen=!1,K(),oa();return}if(l.dataset.switchMode){e.preventDefault(),i.mode=l.dataset.switchMode,i.manePage="scores",i.maneSelectedAppraisal=-1,i.highlightRecordId="",i.mobileFilterOpen=!1,K(),oa();return}if(l.dataset.subpage){i.mode==="mane"?i.manePage=l.dataset.subpage:i.fbPage=l.dataset.subpage,i.highlightRecordId="",i.mobileFilterOpen=!1,K(),oa();return}if(l.dataset.metaCarry){let p=l.dataset.metaCarry;(l.dataset.metaMode||i.mode)==="mane"?(i.maneRoleMode="carry",i.maneCarry=i.maneCarry===p?"":p):(i.fbRoleMode="carry",i.fbCarry=i.fbCarry===p?"":p),K();return}if(l.dataset.metaMember){let p=l.dataset.metaMember;(l.dataset.metaMode||i.mode)==="mane"?(i.maneRoleMode="member",i.maneCarry=i.maneCarry===p?"":p):(i.fbRoleMode="member",i.fbCarry=i.fbCarry===p?"":p),K();return}if(l.dataset.psyAmpLevel!==void 0){let p=Math.min(5,Math.max(1,Number(l.dataset.psyAmpLevel)||5));i.psyAmpLevel=p;let f=O("#psyPassiveHost");if(f){let d=E(),b=xs(f.dataset.psyId||i.activePsyDossierId,d);b?.passive&&(f.innerHTML=Hi(b.passive,p,d))}return}if(l.dataset.selectAppraisal!==void 0){let p=Number(l.dataset.selectAppraisal);i.maneSelectedAppraisal=i.maneSelectedAppraisal===p?-1:p,K();return}if(l.dataset.filterDossierChar){let p=l.dataset.filterDossierChar;i.mode==="mane"?(i.manePage="scores",i.maneRoleMode="member",i.maneCarry=p,i.maneAfflatus="",i.maneQuery=""):(i.fbPage="leaderboard",i.fbRoleMode="member",i.fbCarry=p,i.fbAfflatus="",i.fbQuery=""),xe(),K();return}if(l.dataset.posterTheme){let p=l.dataset.posterTheme==="obsidian"?"obsidian":"parchment";i.posterTheme=p;let f=O("#activePosterCard");f&&f.classList.toggle("is-obsidian",p==="obsidian"),document.querySelectorAll("[data-poster-theme]").forEach(d=>{let b=d.dataset.posterTheme===p;d.classList.toggle("active",b),d.setAttribute("aria-pressed",String(b))});return}if(l.dataset.jumpManeRecord){u&&xe(),i.mode="mane",i.manePage="scores",i.maneSection=l.dataset.jumpSection||"new",i.maneMapId=l.dataset.jumpMap||"",i.maneDivision=l.dataset.jumpDiv||"max",i.maneRoleMode="carry",i.maneCarry="",i.maneAfflatus="",i.maneQuery="",i.maneSelectedAppraisal=-1;let p=`mane-${l.dataset.jumpManeRecord}`;i.highlightRecordId=p,Ye=p,K();return}if(l.dataset.jumpFbRecord){u&&xe(),i.mode="flashback",i.fbPage="leaderboard",i.fbVersionId=l.dataset.jumpVer||"",i.fbStageId=l.dataset.jumpStage||"",i.fbGroup=l.dataset.jumpGrp||"zero",i.fbResonanceOnly=!1,i.fbRoleMode="carry",i.fbCarry="",i.fbAfflatus="",i.fbQuery="";let p=`fb-${l.dataset.jumpFbRecord}`;i.highlightRecordId=p,Ye=p,K();return}if(l.dataset.maneDailyDate){i.maneDaily.date=l.dataset.maneDailyDate,K();return}if(l.dataset.jumpManeCarry){let p=l.dataset.jumpManeCarry,f=l.dataset.jumpMap||"",d=Fe(i.maneSection),b=y=>i.maneScores.some(h=>h.map_id===y&&h.division===i.maneDivision&&ue(h.carry).some(v=>Y(v)===p)),g=f&&d.some(y=>y.id===f)&&b(f)?f:"";g||(g=d.find(h=>b(h.id))?.id||(d.some(h=>h.id===f)?f:i.maneMapId)),i.mode="mane",i.manePage="scores",g&&(i.maneMapId=g),i.maneRoleMode="carry",i.maneCarry=p,i.maneAfflatus="",i.maneQuery="",i.highlightRecordId="",K();return}if(l.dataset.jumpManePlayer){let p=l.dataset.jumpManePlayer;i.mode="mane",i.manePage="scores",i.maneSection=l.dataset.jumpSection||"new",l.dataset.jumpMap&&(i.maneMapId=l.dataset.jumpMap),i.maneDivision=l.dataset.jumpDiv||"zero",i.maneRoleMode="carry",i.maneCarry="",i.maneAfflatus="",i.maneQuery=p,i.highlightRecordId="",K();return}if(l.dataset.jumpFbCarry){let p=l.dataset.jumpFbCarry,f=i.fbRecords.filter(b=>ue(b.carry_name).some(g=>Y(g)===p)),d=i.fbCarryScope==="period"&&f.find(b=>b.version_id===i.fbVersionId&&b.stage_id===i.fbStageId&&b.group_code===i.fbGroup)||i.fbCarryScope==="period"&&f.find(b=>b.version_id===i.fbVersionId&&b.stage_id===i.fbStageId)||i.fbCarryScope==="period"&&f.find(b=>b.version_id===i.fbVersionId)||f.find(b=>b.stage_id===i.fbStageId&&b.group_code===i.fbGroup)||f[0];i.mode="flashback",i.fbPage="leaderboard",d&&(i.fbVersionId=d.version_id||i.fbStages.find(b=>b.id===d.stage_id)?.version_id||i.fbVersionId,i.fbStageId=d.stage_id,i.fbGroup=d.group_code),i.fbResonanceOnly=!1,i.fbRoleMode="carry",i.fbCarry=p,i.fbAfflatus="",i.fbQuery="",i.highlightRecordId="",K();return}if(l.dataset.jumpFbPlayer){let p=l.dataset.jumpFbPlayer,f=le(p),d=i.fbRecords.filter(g=>le(g.display_name)===f),b=d.find(g=>g.version_id===i.fbVersionId&&g.stage_id===i.fbStageId&&g.group_code===i.fbGroup)||d.find(g=>g.version_id===i.fbVersionId)||d[0];i.mode="flashback",i.fbPage="leaderboard",b&&(i.fbVersionId=b.version_id||i.fbStages.find(g=>g.id===b.stage_id)?.version_id||i.fbVersionId,i.fbStageId=b.stage_id,i.fbGroup=b.group_code),i.fbResonanceOnly=!1,i.fbRoleMode="carry",i.fbCarry="",i.fbAfflatus="",i.fbQuery=p,i.highlightRecordId="",K();return}if(l.dataset.maneSection){i.maneSection=l.dataset.maneSection,i.maneCarry="",i.maneAfflatus="",i.maneQuery="",i.maneSelectedAppraisal=-1,i.highlightRecordId="",K();return}if(l.dataset.maneMap){i.maneMapId=l.dataset.maneMap,i.maneCarry="",i.maneSelectedAppraisal=-1,i.highlightRecordId="",i.manePage!=="scores"&&(i.manePage="scores"),K();return}if(l.dataset.maneDiv){i.maneDivision=l.dataset.maneDiv,i.maneCarry="",i.maneSelectedAppraisal=-1,i.highlightRecordId="",K();return}if(l.dataset.maneRole){i.maneRoleMode=l.dataset.maneRole,K();return}if(l.dataset.maneAff){i.maneAfflatus=i.maneAfflatus===l.dataset.maneAff?"":l.dataset.maneAff,K();return}if(l.dataset.manePlayerScope){i.manePlayerScope=l.dataset.manePlayerScope,K();return}if(l.dataset.manePlayerDiv){i.manePlayerDiv=l.dataset.manePlayerDiv,K();return}if(l.dataset.fbStage){i.fbStageId=l.dataset.fbStage,i.fbCarry="",i.highlightRecordId="",i.fbPage!=="leaderboard"&&(i.fbPage="leaderboard"),K();return}if(l.dataset.fbGroup){i.fbGroup=l.dataset.fbGroup,i.fbGroup!=="zero"&&(i.fbResonanceOnly=!1),i.fbCarry="",i.highlightRecordId="",K();return}if(l.dataset.fbRole){i.fbRoleMode=l.dataset.fbRole,K();return}if(l.dataset.fbAff){i.fbAfflatus=i.fbAfflatus===l.dataset.fbAff?"":l.dataset.fbAff,K();return}if(l.dataset.fbCarryScope){i.fbCarryScope=l.dataset.fbCarryScope,K();return}if(l.dataset.fbCarryMetric){i.fbCarryMetric=l.dataset.fbCarryMetric,K();return}if(l.dataset.poster){Mo(l.dataset.poster);return}if(l.dataset.exportPoster){let p=Ge.get(l.dataset.exportPoster);if(p){l.disabled=!0;let f=l.textContent;l.textContent=r("posterGenerating");try{await Ao(p),Q(r("posterSavedToast"))}finally{l.isConnected&&(l.disabled=!1,l.textContent=f)}}return}if(l.dataset.copyLink){let p=Ge.get(l.dataset.copyLink);p&&(await Ua(pi(p)),Q(r("posterCopiedLink")));return}if(l.dataset.copyPoster){let p=E(),f=Ge.get(l.dataset.copyPoster);if(f){let d=(f.displayTeam||(f.team||[]).map(S=>W(S,p))).join(N(p)?", ":"、"),b=(f.psychubes||[]).some(Boolean)?N(p)?` | Psychubes: ${(f.psychubes||[]).map(S=>S?Ee(S,p):"—").join(" / ")}`:`｜心相：${(f.psychubes||[]).map(S=>S?Ee(S,p):"—").join("/")}`:"",g=(f.resonanceCodes||[]).some(Boolean)?N(p)?` | Resonance: ${(f.resonanceCodes||[]).map(S=>S||"—").join(" / ")}`:`｜共鸣码：${(f.resonanceCodes||[]).map(S=>S||"—").join(" / ")}`:"",y=pi(f),h=f.rank>0?`#${f.rank}`:r("posterDailyLabel",{},p),v;if(N(p)){let S=f.mode==="flashback"&&f.resonanceTen?" | All P0 R10":"";v=f.mode==="mane"?`[Reverse: 1999 · Mane's Bulletin] ${h} ${f.title} (${f.subtitle}) | Timekeeper: ${f.player} | Main DPS: ${f.carry} | Lineup: ${d}${b}${g} | Score: ${de(f.score,p)} | ${y}`:`[Reverse: 1999 · Focused Flashback] ${h} ${f.title} (${f.subtitle}${S}) | Timekeeper: ${f.player} | Main DPS: ${f.carry} | Lineup: ${d}${b}${g} | Clear: ${ke(f.rounds,p)} | ${y}`}else{let S=f.mode==="flashback"&&f.resonanceTen?"｜全0塑·共鸣10":"";v=f.mode==="mane"?`【重返未来：1999 鬃毛邮报】${h} ${f.title}（${f.subtitle}）｜调查员：${f.player}｜主C：${f.carry}｜阵容：${d}${b}${g}｜积分：${de(f.score,p)}｜${y}`:`【重返未来：1999 焦点闪回】${h} ${f.title}（${f.subtitle}${S}）｜玩家：${f.player}｜主C：${f.carry}｜阵容：${d}${b}${g}｜成绩：${f.rounds} 回合｜${y}`}await Ua(v),Q(r("posterCopiedText"))}return}if(l.dataset.copyAllRes){let p=E(),f=Ge.get(l.dataset.copyAllRes);if(f){let d=f.displayTeam&&f.displayTeam.length&&!dn(f.team)?f.displayTeam:(f.team||[]).map(g=>W(g,p)),b=(f.resonanceCodes||[]).map((g,y)=>({code:String(g||"").trim(),name:d[y]||r("slotLabel",{n:y+1},p)})).filter(g=>g.code);b.length&&(await Ua(b.map(g=>`${g.name}: ${g.code}`).join(`
`)),Q(r("posterCopiedAllRes",{n:b.length},p)))}return}if(l.dataset.copyResId){let p=Ge.get(l.dataset.copyResId),f=Number(l.dataset.copyResIdx),d=p?.resonanceCodes?.[f];d&&(await Ua(d),Q(r("posterCopiedRes")));return}if(l.dataset.toggleCarry!==void 0){let p=Number(l.dataset.toggleCarry);Ut(B.chars[p])&&(B.carries[p]=!B.carries[p],qe());return}if(l.dataset.pickChar!==void 0){Ur(Number(l.dataset.pickChar));return}if(l.dataset.clearChar!==void 0){let p=Number(l.dataset.clearChar);B.chars[p]="",B.carries[p]=!1,B.psychubes[p]="",B.resonanceCodes[p]="",qe();return}if(l.dataset.charAff!==void 0){Z.aff=l.dataset.charAff,ba();return}if(l.dataset.charStar!==void 0){Z.star=l.dataset.charStar,ba();return}if(l.dataset.chooseChar!==void 0){Z.open&&Vr(l.dataset.chooseChar);return}if(l.dataset.pickPsy!==void 0){Wr(Number(l.dataset.pickPsy));return}if(l.dataset.clearPsy!==void 0){let p=Number(l.dataset.clearPsy);B.psychubes[p]="",qe();return}if(l.dataset.psyStar!==void 0){te.star=l.dataset.psyStar,ga();return}if(l.dataset.psyTag!==void 0){te.tag=l.dataset.psyTag,ga();return}if(l.dataset.choosePsy!==void 0){B.psychubes[te.slotIndex]=l.dataset.choosePsy,qe(),ha();return}let m=l.dataset.action;if(m==="toggle-intel-bar"){i.intelCollapsed=!i.intelCollapsed,K();return}if(m==="sync-live"){await Ri();return}if(m==="export-offline-excel"){await Io();return}if(m==="toggle-mobile-filter"){i.mobileFilterOpen=!i.mobileFilterOpen,K();return}if(m==="toggle-mane-mech"){i.maneMechOpen=!i.maneMechOpen,K();return}if(m==="toggle-fb-mech"){i.fbMechOpen=!i.fbMechOpen,K();return}if(m==="reset-mane-filter"){i.maneRoleMode="carry",i.maneCarry="",i.maneAfflatus="",i.maneQuery="",K();return}if(m==="reset-fb-filter"){i.fbResonanceOnly=!1,i.fbRoleMode="carry",i.fbCarry="",i.fbAfflatus="",i.fbQuery="",K();return}if(m==="fb-resonance"&&i.fbGroup==="zero"){i.fbResonanceOnly=!i.fbResonanceOnly,K();return}if(m==="apply-custom-char"){let p=O("#charCustomInput").value.split(/[/／]/).map(f=>f.trim());ci(p);return}if(m==="confirm-char-selection"){ci(Z.choices);return}if(m==="close-char-picker"){va();return}if(m==="close-psy-picker"){ha();return}if(m==="close-modal"){xe();return}if(l.dataset.clearDraft){let p=l.dataset.clearDraft;ma(p),p==="mane"?qs():p==="flashback"&&ts(),Q(_("Draft cleared.","已清空未提交草稿。"));return}if(m==="my-submissions"||l.dataset.progressBoard){await Bo(l.dataset.progressBoard||i.mode);return}if(m==="refresh"){pe()&&i.dataSource==="offline"?(await Nt(),Ze(),K(),Q(r("toastRefreshed"))):(await ht({keepOfflineOnFail:pe(),force:!0}),i.connected&&Q(r("toastRefreshed")));return}if(m==="refresh-mane-daily"){pe()&&i.dataSource==="offline"?(await Nt(),Ze()):await Promise.all([yt("maneCore",{force:!0,silentRender:!0}),yt("maneDaily",{force:!0,silentRender:!0})]),K(),Q(r("toastRefreshed"));return}if(m==="switch-to-mane"||m==="switch-to-mane-submit"){xe(),i.mode="mane",i.manePage="scores";let p=Fe("rerun");i.maneSection=p.length?"rerun":"new";let f=Fe(i.maneSection);f.some(d=>d.id===i.maneMapId)||(i.maneMapId=f[0]?.id||""),K(),await oa(),m==="switch-to-mane-submit"&&qs();return}if(m==="open-submit"||l.id==="submitBtn"){i.mode==="mane"?qs():ts();return}if(l.id==="accountBtn"){i.user?Ji(!1):fi();return}if(m==="open-login"){fi();return}if(m==="logout"){H&&await X(H.auth.signOut()),xe(),await Gt(null),Q(_("Signed out.","已退出登录。"));return}if(l.id==="adminCenterBtn"||m==="open-admin"){i.mode==="mane"?await la("pending"):await It("pending");return}if(!i.isAdmin||!H)return;if(l.dataset.maneAdmin){await la(l.dataset.maneAdmin);return}if(l.dataset.maneExport){zo(l.dataset.maneExport);return}if(l.dataset.maneExportMaps){for(let p of l.closest("form").querySelectorAll('input[name="map"]'))p.checked=l.dataset.maneExportMaps==="all";return}if(m==="mane-maps-admin"){await Zs();return}if(l.dataset.maneProof||l.dataset.fbProof){await No(l);return}if(l.dataset.maneEdit){let p=E(),f=await X(H.from("mane_entries").select("*").eq("id",l.dataset.maneEdit).single()),d=await X(H.from("mane_maps").select("*").order("position")),b=Ue(f);ua(f.team,f.carry,b.psychubes,b.resonanceCodes),ye(`
        <h2>${s(r("editRecordTitle",{},p))}</h2>
        <form id="maneEditForm" data-id="${s(f.id)}" data-revision="${s(f.updated_at)}" data-status="${s(f.status)}">
          ${qi(f,d,p)}
          <div class="form-actions">
            <button type="button" class="outline-btn" data-mane-admin="${s(f.status)}">${s(r("btnCancel",{},p))}</button>
            <button type="submit" class="copper-btn">${s(r("btnSaveChanges",{},p))}</button>
          </div>
        </form>`,!0);return}if(l.dataset.maneDecision){let p=E(),f=l.closest(".review-card"),{entry:d,revision:b,status:g}=f.dataset,y=l.dataset.maneDecision;if(y==="rejected"){Rs(l,async h=>{if(!(await X(H.from("mane_entries").update({status:"rejected",review_note:h}).eq("id",d).eq("updated_at",b).select("id"))).length)throw new Error(_("Record was modified by another moderator. Refresh and retry.","该成绩已被其他管理员修改，请重新打开。",p));await nt(u,"mane",g,_("Submission rejected.","投稿已拒绝。",p),{card:f})},p);return}if(y==="removed"&&!window.confirm(_("Remove this approved record?","确定撤下这条鬃毛成绩？",p)))return;l.disabled=!0;try{if(!(await X(H.from("mane_entries").update({status:y}).eq("id",d).eq("updated_at",b).select("id"))).length)throw new Error(_("Record was modified by another moderator.","该成绩已被其他管理员修改，请重新打开。",p));await nt(u,"mane",g,r("toastSaved",{},p),{card:f,changedRankings:!0})}finally{l.disabled=!1}return}if(m==="mane-reopen"){let{entry:p,revision:f}=l.closest(".review-card").dataset;await X(H.rpc("reopen_rejected_result",{p_board:"mane",p_id:p,p_updated_at:f})),await la("pending"),Q(_("Reopened to pending queue.","已退回待审核。"));return}if(m==="mane-delete-rejected"){let p=l.closest(".review-card");if(!window.confirm(_("Delete this rejected record?","确定删除这条已拒绝的成绩？")))return;await X(H.rpc("mane_archive_rejected",{p_id:p.dataset.entry,p_updated_at:p.dataset.revision})),await la("rejected"),Q(_("Rejected record deleted.","已删除该条拒绝记录。"));return}if(l.dataset.toggleManeMap){let p=l.dataset.active==="true";if(p&&!window.confirm(_("Hide this boss and its public board?","隐藏此地图及其公开榜单？")))return;await X(H.from("mane_maps").update({active:!p}).eq("id",l.dataset.toggleManeMap)),await ht(),await Zs(),Q(r("toastSaved"));return}if(m==="fb-admin-open"){await It("pending");return}if(l.dataset.fbAdmin){await It(l.dataset.fbAdmin);return}if(m==="fb-versions-admin"){Js();return}if(l.dataset.fbEditVersion!==void 0){Oo(l.dataset.fbEditVersion);return}if(l.dataset.fbReview){let p=E(),f=l.dataset.fbReview==="approved",d=l.closest(".review-card");if(!f){Rs(l,async b=>{await X(H.rpc("review_submission",{p_submission_id:l.dataset.id,p_decision:"rejected",p_note:b})),await nt(u,"flashback","pending",_("Submission rejected.","投稿已拒绝。",p),{card:d})},p);return}l.disabled=!0;try{await X(H.rpc("review_submission",{p_submission_id:l.dataset.id,p_decision:l.dataset.fbReview,p_note:""})),await nt(u,"flashback","pending",_("Submission approved.","审核通过。",p),{card:d,changedRankings:!0})}finally{l.disabled=!1}return}if(l.dataset.fbReopen){await X(H.rpc("reopen_rejected_result",{p_board:"flashback",p_id:l.dataset.fbReopen})),await It("pending"),Q(_("Reopened to pending queue.","已退回待审核。"));return}if(l.dataset.fbRemove){let p=window.prompt(_("Enter removal reason (2–200 chars):","请输入移除原因（2–200 字）："));if(p===null)return;let f=p.trim();if(f.length<2||f.length>200)return Q(_("Reason must be 2–200 characters.","移除原因须为 2–200 字。"));if(!window.confirm(_("Remove this approved record and recalculate honors?","确认移除这条已通过成绩并重算荣誉？")))return;await X(H.rpc("remove_submission",{p_submission_id:l.dataset.fbRemove,p_reason:f})),await nt(u,"flashback","approved",_("Record removed.","成绩已移除。"),{card:l.closest(".review-card"),changedRankings:!0});return}if(l.dataset.fbEdit){let p=E(),f=l.dataset.fbEdit,d=l.dataset.tab||"pending",b=await X(H.from("submissions").select("*,profiles(display_name)").eq("id",f).single()),g=Ue(b);ua(b.team,b.carry_name,g.psychubes,g.resonanceCodes);let y=i.fbVersions.map(h=>`<optgroup label="${s(Ce(h,p))}">${Te(h.id).map(v=>`<option value="${s(v.id)}"${v.id===b.stage_id?" selected":""}>${s(Re(v,p))}</option>`).join("")}</optgroup>`).join("");ye(`
        <h2>${s(r("editRecordTitle",{},p))}</h2>
        <form id="fbEditForm" data-id="${s(f)}" data-tab="${s(d)}">
          <div class="form-grid">
            <div class="field"><label for="feStage">${s(r("fieldStage",{},p))}</label><select id="feStage" name="stage" required>${y}</select></div>
            <div class="field"><label for="feGroup">${s(r("fieldDivision",{},p))}</label><select id="feGroup" name="group">${De(Object.entries($t(p)),b.group_code)}</select></div>
          </div>
          <div class="form-grid">
            <div class="field"><label for="feName">${s(r("fieldPlayerName",{},p))}</label><input id="feName" name="name" value="${s(b.credited_player||"")}" placeholder="${s(b.profiles?.display_name||"")}" minlength="2" maxlength="80" ${b.source_history_id?"required":""} /></div>
            <div class="field"><label for="feRounds">${s(r("fieldRounds",{},p))}</label><select id="feRounds" name="rounds">${Array.from({length:7},(h,v)=>`<option value="${v}"${b.rounds===v?" selected":""}>${s(r("roundsFull",{n:v},p))}</option>`).join("")}</select></div>
          </div>
          ${Zi(b.group_code,b.resonance_ten,p)}
          ${rn(p)}
          <div class="field"><label for="feUrl">${s(r("fieldRelatedUrl",{},p))}</label><input id="feUrl" name="url" type="url" maxlength="2048" placeholder="${s(r("fieldRelatedUrlPlaceholder",{},p))}" value="${s(b.related_url||"")}" /></div>
          <div class="form-actions">
            <button type="button" class="outline-btn" data-fb-admin="${s(d)}">${s(r("btnCancel",{},p))}</button>
            <button type="submit" class="copper-btn">${s(r("btnSaveChanges",{},p))}</button>
          </div>
        </form>`,!0);return}if(l.dataset.fbArchive){let p=E(),f=Fr[l.dataset.fbArchive];if(!f)return;let d=N(p)?f.en:f.zh;if(!window.confirm(_(`Delete ${d}? This removes it from public boards and stats.`,`删除${d}？删除后会从列表与统计中撤下。`,p)))return;if(await X(H.rpc(f.rpc,{[f.arg]:l.dataset.id})),l.dataset.fbArchive==="fb-archive-record"){await nt(u,"flashback",l.dataset.tab||"pending",_("Deleted.","已删除。",p),{card:l.closest(".review-card"),changedRankings:l.dataset.tab==="approved"});return}await ht(),l.dataset.fbArchive==="fb-archive-version"?Js():await It(l.dataset.fbArchive==="fb-archive-history"?"historical":l.dataset.tab||"pending",l.dataset.stage||""),Q(_("Deleted.","已删除。",p))}}catch(m){Q(m.message||_("Operation failed. Please try again.","操作未完成，请重试。"))}});document.addEventListener("change",e=>{let t=e.target;if(t.dataset.maneDaily)i.maneDaily[t.dataset.maneDaily]=t.value,K();else if(t.id==="maneCarrySelect")i.maneCarry=t.value,K();else if(t.id==="fbVersionSelect")i.fbVersionId=t.value,i.fbStageId=Te(i.fbVersionId)[0]?.id||"",i.fbCarry="",K();else if(t.id==="fbCarrySelect")i.fbCarry=t.value,K();else if(t.id==="fbFormVersion"){let n=O("#fbFormStage");if(n){n.innerHTML=Lo(t.value);let o=Number(t.form?.dataset.ocrStageNumber),c=Te(t.value).find(l=>l.stage_no===o);c&&(n.value=c.id)}}else if(t.id==="fbFormGroup"||t.id==="feGroup"){let n=t.form?.querySelector(".resonance-choice"),o=n?.querySelector('input[name="resonanceTen"]'),c=t.value==="zero";n&&(n.hidden=!c),o&&(o.disabled=!c,c||(o.checked=!1))}let a=t.closest?.("#maneSubmitForm, #fbSubmitForm");a&&t.type!=="file"&&fa(a)});function as(e,t,a){let n=window.scrollX,o=window.scrollY;e==="maneSearchInput"?i.maneQuery=t:i.fbQuery=t,K();let c=document.getElementById(e);if(c){try{c.focus({preventScroll:!0})}catch{c.focus()}try{c.setSelectionRange(a,a)}catch{}}(window.scrollX!==n||window.scrollY!==o)&&window.scrollTo(n,o)}document.addEventListener("input",e=>{let t=e.target;if(t.id==="maneSearchInput"){if(e.isComposing||i.maneQuery===t.value)return;as("maneSearchInput",t.value,t.selectionStart)}else if(t.id==="fbSearchInput"){if(e.isComposing||i.fbQuery===t.value)return;as("fbSearchInput",t.value,t.selectionStart)}else if(t.dataset?.resSlot!==void 0){B.resonanceCodes[Number(t.dataset.resSlot)]=t.value;let a=t.closest?.("#maneSubmitForm, #fbSubmitForm");a&&fa(a)}else if(t.id==="charPickerSearch")!e.isComposing&&Z.query!==t.value&&(Z.query=t.value,ba());else if(t.id==="psyPickerSearch")!e.isComposing&&te.query!==t.value&&(te.query=t.value,ga());else{let a=t.closest?.("#maneSubmitForm, #fbSubmitForm");a&&t.type!=="file"&&fa(a)}});document.addEventListener("compositionend",e=>{let t=e.target;t.id==="charPickerSearch"&&Z.query!==t.value?(Z.query=t.value,ba()):t.id==="psyPickerSearch"&&te.query!==t.value?(te.query=t.value,ga()):t.id==="maneSearchInput"&&i.maneQuery!==t.value?as("maneSearchInput",t.value,t.selectionStart):t.id==="fbSearchInput"&&i.fbQuery!==t.value&&as("fbSearchInput",t.value,t.selectionStart)});document.addEventListener("submit",async e=>{let t=e.target,a=t.closest(".modal-box");if(!t.id)return;e.preventDefault();let n=t.querySelector('[type="submit"]');if(!n?.disabled){n&&(n.disabled=!0);try{if(t.id==="maneSubmitForm")await To(t);else if(t.id==="maneExportForm")await jo(t);else if(t.id==="maneEditForm"&&i.isAdmin&&H){let o=Yi(new FormData(t),{forEdit:!0}),c;try{c=await X(H.from("mane_entries").update(o).eq("id",t.dataset.id).eq("updated_at",t.dataset.revision).select("id"))}catch(l){throw Za(l)?new Error(_("Database has not enabled Psychube/Resonance columns yet.","线上数据库尚未添加心相/共鸣码存储列，请先运行配套迁移 SQL。")):l}if(!c.length)throw new Error(_("Record was updated by another moderator.","成绩已被其他管理员更新，请重新打开。"));await nt(a,"mane",t.dataset.status,r("toastSaved"),{changedRankings:t.dataset.status==="approved"})}else if(t.id==="maneMapForm"&&i.isAdmin&&H){let o=new FormData(t);await X(H.from("mane_maps").insert({name:String(o.get("name")).trim(),edition:String(o.get("edition")).trim(),section:String(o.get("section")),position:Number(o.get("position"))})),await ht(),await Zs(),Q(r("toastSaved"))}else if(t.id==="fbGuestForm"){let o=String(new FormData(t).get("name")||"").trim();if(o.length<2||o.length>24)throw new Error(r("errPlayerRequired"));Wa=!0,await Ht();let c=i.user;c||(c=(await X(H.auth.signInAnonymously())).user),await X(H.from("profiles").upsert({id:c.id,display_name:o},{onConflict:"id"})),await Gt(),Wa=!1,ts()}else if(t.id==="profileForm"){let o=String(new FormData(t).get("name")||"").trim();if(!i.user||o.length<2||o.length>24)throw new Error(r("errPlayerRequired"));await X(H.from("profiles").upsert({id:i.user.id,display_name:o},{onConflict:"id"})),await Gt(),xe(),t.dataset.forFb==="true"?ts():Q(r("toastSaved"))}else if(t.id==="fbSubmitForm")await Po(t);else if(t.id==="fbEditForm"&&i.isAdmin&&H){let o=new FormData(t),c=an(),l=$a(o.get("url"))||null;await X(H.rpc("edit_submission",{p_id:t.dataset.id,p_stage_id:o.get("stage"),p_group:o.get("group"),p_team:c.team,p_carry:c.carry,p_rounds:Number(o.get("rounds")),p_credited_player:o.get("name"),p_related_url:l,p_resonance_ten:o.get("group")==="zero"&&o.has("resonanceTen")}));try{await X(H.rpc("update_submission_builds",{p_id:t.dataset.id,p_team_psychubes:c.hasPsychubes?c.psychubes:null,p_team_resonance_codes:c.hasResonance?c.resonanceCodes:null}))}catch(u){if(Za(u)||/update_submission_builds|PGRST202/i.test(`${u?.code||""} ${u?.message||""}`)){if(c.hasAny)throw new Error(_("Core record saved, but Psychube/Resonance DB migration is not installed yet.","基础成绩已保存，但线上数据库尚未运行心相迁移 SQL。"))}else throw u}await nt(a,"flashback",t.dataset.tab,r("toastSaved"),{changedRankings:t.dataset.tab==="approved"})}else if(t.id==="fbVersionForm"&&i.isAdmin&&H){let o=new FormData(t),c=String(o.get("code")||"").trim(),l=String(o.get("label")||"").trim(),u=[1,2,3].map(p=>String(o.get(`stage${p}`)||"").trim());if(!c||!l||u.some(p=>!p))throw new Error(_("Please fill in cycle code, label, and all 3 stages.","请填写完整版本与三个关卡名称。"));let m=await X(H.rpc("save_version",{p_version_id:t.dataset.id||null,p_code:c,p_label:l,p_stage_names:u,p_challenges:[1,2,3].map(p=>o.get(`repeat${p}`)||null)}));i.fbVersionId=m,i.fbStageId="",await ht(),Js(),Q(r("toastSaved"))}else if(t.id==="adminLoginForm"){let o=String(new FormData(t).get("email")||"").trim();await Ht(),await X(H.auth.signInWithOtp({email:o,options:{emailRedirectTo:new URL("./",location.href).href}})),xe(),Q(_("Magic sign-in link sent. Open it in this browser to sign in.","登录邮件已发送，请在同一浏览器查收并打开链接。"))}}catch(o){Q(o.message||_("Operation failed. Please try again.","操作失败，请重试。"))}finally{Wa=!1,n?.isConnected&&(n.disabled=!1)}}});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!e.isComposing){i.glossaryOpen?lt():O("#proofLightboxOverlay")?es():Z.open?va():te.open?ha():xe();return}if((e.key==="Enter"||e.key===" ")&&!e.isComposing){let t=e.target?.closest?.('[role="button"][data-open-char], [role="button"][data-open-psy], [role="button"][data-open-player]');t&&(e.preventDefault(),t.click())}});var ar="";document.addEventListener("pointerdown",e=>{ar=e.target?.id||""});document.addEventListener("click",e=>{let t=e.target?.id;if(!(!t||t!==ar)){if(t==="charPickerOverlay")va();else if(t==="psyPickerOverlay")ha();else if(t==="modalOverlay"){if(O("#modalOverlay form"))return;xe()}}});window.addEventListener("hashchange",()=>{Ti(),K(),oa()});async function Ho(){let e=ps();Ti();try{await Us(e)}catch(n){console.warn("Language pack load failed:",n)}let t=window.LEADERBOARD_CONFIG;if(!pe()&&!!(t?.supabaseUrl&&t?.supabaseAnonKey)){i.dataSource="live";let n=so();i.loading=!n,K(),await Ri({silent:!0,force:!0}),(Qr()||eo())&&Ht().then(()=>Gt()).catch(()=>{})}else await Nt(),Ze(),K()}Ho();})();
