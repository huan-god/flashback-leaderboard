(()=>{var vn="r1999-lang",Ca=null;function et(e){let t=String(e??"").trim().toLowerCase();return t?t==="zh"||t.startsWith("zh-")||t==="cn"||t==="zh_cn"?"zh":t==="en"||t.startsWith("en-")?"en":null:null}function $n(e){if(!(typeof document>"u"))try{document.documentElement&&(document.documentElement.lang=e==="zh"?"zh-CN":"en"),document.body&&(document.body.dataset.lang=e)}catch{}}function pr(){if(typeof location>"u")return null;try{let e=new URLSearchParams(location.search||""),t=et(e.get("lang"));if(t)return t}catch{}return null}function ur(){if(typeof window>"u")return null;try{return et(window.localStorage?.getItem(vn))}catch{return null}}function mr(){if(typeof navigator>"u")return null;let e=Array.isArray(navigator.languages)&&navigator.languages.length?navigator.languages:[navigator.language];for(let t of e){let s=et(t);if(s)return s}return null}function yn(e){return String(e??"").trim().toLowerCase()==="auto"?mr()||"zh":et(e)}function fs(){let e=pr(),t=ur(),s=typeof document<"u"?yn(document.documentElement?.dataset?.defaultLang):null,n=yn(globalThis.LEADERBOARD_CONFIG?.defaultLang),o=e||t||s||n||"zh";return Ca=o,$n(o),o}function E(){return Ca||fs()}function Sn(e){let t=et(e)||"zh";if(Ca=t,typeof window<"u")try{window.localStorage?.setItem(vn,t)}catch{}return $n(t),t}function N(e=E()){return(et(e)||E())==="en"}var us={en:{brandTitleMane:"Mane's Bulletin · Global Archive",brandTitleFb:"Focused Flashback · Speedrun Archive",brandSub:"REVERSE: 1999 · COMMUNITY LEADERBOARD",statusSyncing:"Syncing Archive…",emptyTitleLoading:"Syncing live leaderboard…",offlineSyncFail:"Unable to reach live archive. Check network or retry.",btnSyncLive:"Sync Live",langToggleAria:"Switch language between English and Chinese"},zh:{brandTitleMane:"鬃毛邮报 · 调查总榜",brandTitleFb:"焦点闪回 · 纪录档案",brandSub:"REVERSE: 1999 · COMMUNITY ARCHIVE",statusSyncing:"同步档案库…",emptyTitleLoading:"正在同步最新榜单数据…",offlineSyncFail:"实时数据库暂时无法连接，请检查网络或点击同步。",btnSyncLive:"同步在线库",langToggleAria:"切换中英文界面"}},ka={en:{...us.en},zh:{...us.zh}};function wn(e,t){let s=et(e);!s||!t||typeof t!="object"||Object.assign(ka[s],t)}function r(e,t={},s=E()){let n=et(s)||E();if(n==="en"&&t&&typeof t=="object"){if((e==="roundsFull"||e==="turnsUnit")&&t.n!==void 0&&Number(t.n)===1)return"1 Round";if(e==="countUnit"&&t.n!==void 0&&Number(t.n)===1)return"1 entry";if(e==="rowResCodesCount"&&t.n!==void 0&&Number(t.n)===1)return"1 Res Code";if(e==="totalsBreakdownSummary"&&t.count!==void 0&&Number(t.count)===1)return"1 boss tallied";if(e==="dailyCountFoot"&&t.n!==void 0&&Number(t.n)===1)return`1 approved record on ${t.date??"{date}"}`;if(e==="playersExpandRecords"&&t.n!==void 0&&Number(t.n)===1)return"View 1 held record ▾";if(e==="posterCopyAllRes"&&t.n!==void 0&&Number(t.n)===1)return"Copy Resonance Code (1)";if(e==="posterCopiedAllRes"&&t.n!==void 0&&Number(t.n)===1)return"Copied 1 Resonance Code."}let o=ka[n]?.[e]??us[n]?.[e]??ka.zh?.[e]??ka.en?.[e]??e;return typeof o!="string"||!t||typeof t!="object"?o:o.replace(/\{([a-zA-Z0-9_]+)\}/g,(c,l)=>t[l]!==void 0&&t[l]!==null?String(t[l]):c)}function Ce(e,t=E()){return N(t)?Number(e)===1?"1 Round":`${e} Rounds`:`${e} 回合`}function oe(e,t=E()){return N(t)?Number(e)===1?"1 entry":`${e} entries`:`${e} 条`}function _n(e,t=E()){return N(t)?Number(e)===1?"1 boss":`${e} bosses`:`${e} 图`}var Ea=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function bs(e){if(!e)return null;let t=e instanceof Date?e:new Date(e);return Number.isNaN(t.getTime())?null:t}function Qe(e){return String(e).padStart(2,"0")}function me(e,t=E()){if(e==null||e==="")return"—";let s=N(t)?"en-US":"zh-CN";if(typeof e=="bigint")return e.toLocaleString(s);let n=String(e).replace(/,/g,"").trim();if(!n)return"—";if(/^-?\d+$/.test(n))try{return BigInt(n).toLocaleString(s)}catch{return Number(n).toLocaleString(s)}let o=Number(n);return Number.isFinite(o)?o.toLocaleString(s):n}function ut(e,t=E()){if(e==null||e==="")return"—";let s=Number(typeof e=="bigint"?e:String(e).replace(/,/g,"").trim());if(!Number.isFinite(s))return"—";let n=Math.abs(s),o=(c,l)=>c.toFixed(l).replace(/\.0+$/,"").replace(/(\.\d*[1-9])0+$/,"$1");return N(t)?n>=1e9?`${o(s/1e9,2)}B`:n>=1e6?`${o(s/1e6,n>=1e7?1:2)}M`:n>=1e3?`${o(s/1e3,n>=1e5?0:1)}K`:me(s,"en"):n>=1e8?`${o(s/1e8,2)}亿`:n>=1e4?`${o(s/1e4,n>=1e6?0:1)}万`:me(s,"zh")}function ve(e,t=E()){let s=bs(e);if(!s)return"—";let n=s.getFullYear(),o=s.getMonth(),c=s.getDate(),l=Qe(s.getHours()),p=Qe(s.getMinutes());return N(t)?`${Ea[o]} ${c}, ${n}, ${l}:${p}`:`${n}-${Qe(o+1)}-${Qe(c)} ${l}:${p}`}function hs(e,t=E()){let s=bs(e);if(!s)return"—";let n=s.getMonth(),o=s.getDate();return N(t)?`${Ea[n]} ${o}`:`${Qe(n+1)}/${Qe(o)}`}function qt(e,t=E()){let s=bs(e);if(!s)return"—";let n=s.getMonth(),o=s.getDate(),c=Qe(s.getHours()),l=Qe(s.getMinutes());return N(t)?`${Ea[n]} ${o}, ${c}:${l}`:`${n+1}月${o}日 ${c}:${l}`}function ne(e,t=E()){let s=String(e??"").trim().toLowerCase();return N(t)?s==="zero"||s==="p0"?"All P0":s==="max"||s==="p5"?"Max Portray (P5)":s==="all"||s===""?"All Divisions":String(e??""):s==="zero"||s==="p0"?"全 0 塑造":s==="max"||s==="p5"?"全满塑造":s==="all"||s===""?"全部塑造":String(e??"")}function De(e,t=E()){let s=String(e??"").trim().toLowerCase();return N(t)?s==="zero"||s==="p0"?"P0":s==="max"||s==="p5"?"P5":s==="all"||s===""?"All":String(e??""):s==="zero"||s==="p0"?"全0塑":s==="max"||s==="p5"?"满塑":s==="all"||s===""?"全部":String(e??"")}function ge(e,t=E()){let s=String(e??"").trim().toLowerCase();return N(t)?s==="new"||s==="collector"?"Collector's Edition":s==="rerun"||s==="gallery"?"Anomaly Gallery":s==="all"||s===""?"All Editions":String(e??""):s==="new"||s==="collector"?"鉴藏者特版":s==="rerun"||s==="gallery"?"怪相档案":s==="all"||s===""?"全部分区":String(e??"")}function Pe(e,t=E()){let s=String(e??"").trim().toLowerCase(),n={beast:{en:"Beast",zh:"兽"},plant:{en:"Plant",zh:"木"},star:{en:"Star",zh:"星"},mineral:{en:"Mineral",zh:"岩"},spirit:{en:"Spirit",zh:"灵"},intellect:{en:"Intellect",zh:"智"},mineral_star:{en:"Mineral / Star",zh:"岩/星"},unknown:{en:"Arcanist",zh:"秘"}},o=n[s]||n.unknown;return N(t)?o.en:o.zh}function gs(e,t=E()){let s=String(e??"").trim().toLowerCase(),o={pending:{en:"Pending",zh:"待审核"},approved:{en:"Approved",zh:"已通过"},rejected:{en:"Rejected",zh:"已拒绝"},removed:{en:"Removed",zh:"已移除"},historical:{en:"Historical",zh:"历史档案"}}[s];return o?N(t)?o.en:o.zh:String(e??"")}function ms(e){return String(e??"").replace(/(\d{1,2})\/(\d{1,2})/g,(t,s,n)=>{let o=Number(s)-1,c=Number(n);return o>=0&&o<12&&c>=1&&c<=31?`${Ea[o]} ${c}`:`${s}/${n}`}).replace(/[–—-]/g," – ").replace(/\s{2,}/g," ").trim()}function Ee(e,t=E()){if(!e)return N(t)?"Focused Flashback":"焦点闪回";let s=typeof e=="string"?e:String(e.label||e.code||""),n=typeof e=="object"?String(e.code||""):"";if(!N(t))return s||n;let o=s.match(/([0-9]+\.[0-9]+|S\d+)?\s*[·.\-]?\s*第\s*(\d+)\s*期\s*(?:[（(]([^）)]+)[）)])?/i);if(o){let l=o[1]||n,p=o[2],u=o[3]?` (${ms(o[3])})`:"";return`${l?`v${l.replace(/^v/i,"")} · `:""}Cycle ${p}${u}`}let c=s.replace(/第\s*(\d+)\s*期/g,"Cycle $1").replace(/焦点闪回/g,"Focused Flashback").replace(/（/g," (").replace(/）/g,")").replace(/(\d{1,2}\/\d{1,2}\s*[–—-]\s*\d{1,2}\/\d{1,2})/g,l=>ms(l)).replace(/\s+/g," ").trim();return/[\u4e00-\u9fff]/.test(c)?n?`v${n.replace(/^v/i,"")} · Focused Flashback`:"Focused Flashback":c||(n?`v${n.replace(/^v/i,"")}`:"Focused Flashback")}var fr=[["额外行动","Extra Action"],["虔诚的追随者","Devout Follower"],["失控的模型","The Runaway Model"],["共振回声石","Resonant Echo Stones"],["马头鱼尾兽","Hippocampus"],["卡律布狄斯","Charybdis"],["野生斯库拉","Wild Scylla"],["斯库拉","Scylla"],["金毛羊","Golden-Fleeced Ram"],["日熄蝙蝠","Eclipse Bat"],["洞知","Pursuit"],["余辉","Lingering Glow"],["术具","Conduit"],["仪式","Ultimate"],["电能","Dynamo"],["薪血","Bloodtithe"],["启示","Inspiration"],["升阶","Rank Up"],["位移","Shift"],["燃烧","Burn"],["中毒","Poison"],["石化","Petrify"],["第一关","Stage 1"],["第二关","Stage 2"],["第三关","Stage 3"],["第1关","Stage 1"],["第2关","Stage 2"],["第3关","Stage 3"]],br={"Ⅰ":"I","Ⅱ":"II","Ⅲ":"III","Ⅳ":"IV","Ⅴ":"V","Ⅵ":"VI"};function kt(e,t=E()){let s=String(e??"").trim(),n=s.replace(/^(?:Stage\s*\d+|第[一二三四五六\d]+关|[ⅠⅡⅢⅣⅤⅥⅦⅧⅨⅩ]+|\d+)\s*[·．.\-]\s*/i,"").trim()||s;return N(t)?Re(n,"en").replace(/^(?:Stage\s*\d+|[IVX]+)\s*·\s*/i,"").trim():n}function Re(e,t=E()){let s=typeof e=="string"?e:String(e?.name??""),n=typeof e=="object"&&e!==null?Number(e.stage_no||e.stageNo||0):0;if(!N(t))return s||(n?`第 ${n} 关`:"");let o=s.normalize("NFKC").trim();if(!o)return n?`Stage ${n}`:"";o=o.replace(/[ⅠⅡⅢⅣⅤⅥ]/g,c=>br[c]||c),o=o.replace(/[／/]/g," / ");for(let[c,l]of fr)o.includes(c)&&(o=o.split(c).join(l));return o=o.replace(/\s*\/\s*/g," / ").replace(/\s*·\s*/g," · ").replace(/\s{2,}/g," ").trim(),/[\u4e00-\u9fff]/.test(o)?n===1?"I · Pursuit / Extra Action":n===2?"II · Lingering Glow / Ultimate":n===3?"III · Conduit / Ultimate":n?`Stage ${n}`:o.replace(/[\u4e00-\u9fff]+/g,"").trim()||"Flashback Stage":o}function ys(e=globalThis.LEADERBOARD_CONFIG?.issueMeta,t=E()){let s=e||{version:"4.2",title:"荒野或仙境",titleEn:"The Waters and the Wild",period:"12/10 – 01/21",periodEn:"Dec 10 – Jan 21"},n=String(s.version||"4.2");if(N(t)){let l=s.titleEn||"The Waters and the Wild",p=s.periodEn||ms(s.period||"12/10 – 01/21");return{version:n,title:l,period:p,fullLabel:`v${n.replace(/^v/i,"")} · ${l} (${p})`}}let o=s.title||"荒野或仙境",c=s.period||"12/10 – 01/21";return{version:n,title:o,period:c,fullLabel:`${n} · ${o}（${c}）`}}var $e={beast:{label:"兽",en:"BEAST",enLabel:"Beast",color:"#e59a8d",ribbon:"#8f3430",border:"#c45c52",icon:"./assets/uttu/aff_beast.png"},plant:{label:"木",en:"PLANT",enLabel:"Plant",color:"#a9d4b0",ribbon:"#476e50",border:"#6fa07a",icon:"./assets/uttu/aff_plant.png"},star:{label:"星",en:"STAR",enLabel:"Star",color:"#a3c8e6",ribbon:"#3f5f7c",border:"#6892b8",icon:"./assets/uttu/aff_star.png"},mineral:{label:"岩",en:"MINERAL",enLabel:"Mineral",color:"#e4c48a",ribbon:"#7f5e35",border:"#b88f54",icon:"./assets/uttu/aff_mineral.png"},spirit:{label:"灵",en:"SPIRIT",enLabel:"Spirit",color:"#cbb2e8",ribbon:"#61487c",border:"#9474b8",icon:"./assets/uttu/aff_spirit.png"},intellect:{label:"智",en:"INTELLECT",enLabel:"Intellect",color:"#ebd083",ribbon:"#7b6832",border:"#bfa14b",icon:"./assets/uttu/aff_intellect.png"},mineral_star:{label:"岩/星",en:"MINERAL·STAR",enLabel:"Mineral / Star",color:"#d4c8b8",ribbon:"#5d6370",border:"#9ab0c8",icon:"./assets/uttu/aff_mineral_star.png"},unknown:{label:"秘",en:"ARCANIST",enLabel:"Arcanist",color:"#d8c5ae",ribbon:"#514136",border:"#8a6f59",icon:""}},ws=new Map([["槲寄生",{id:10001,aff:"plant",star:6,en:"Druvis III"}],["红弩箭",{id:10002,aff:"star",star:6,en:"Lilya"}],["尼克·波顿",{id:10003,aff:"beast",star:4,en:"Nick Bottom"}],["小春雀儿",{id:10004,aff:"plant",star:4,en:"Eagle"}],["未锈铠",{id:10005,aff:"spirit",star:6,en:"A Knight"}],["苏芙比",{id:10006,aff:"plant",star:6,en:"Sotheby"}],["X",{id:10007,aff:"intellect",star:5,en:"X"}],["玛丽莲",{id:10008,aff:"beast",star:5,en:"Sweetheart"}],["弄臣",{id:10009,aff:"star",star:3,en:"The Fool"}],["冬",{id:10010,aff:"plant",star:4,en:"Зима"}],["芭妮芭妮",{id:10011,aff:"beast",star:4,en:"Bunny Bunny"}],["狼群",{id:10012,aff:"beast",star:4,en:"Pavia"}],["婴儿蓝",{id:10013,aff:"star",star:5,en:"Baby Blue"}],["夏利",{id:10014,aff:"star",star:5,en:"Charlie"}],["雾行者",{id:10015,aff:"star",star:4,en:"Oliver Fog"}],["柏林以东",{id:10016,aff:"plant",star:5,en:"Bkornblume"}],["帕米埃",{id:10017,aff:"beast",star:5,en:"Dikke"}],["十四行诗",{id:10018,aff:"mineral",star:5,en:"Sonetto"}],["气球派对",{id:10019,aff:"mineral",star:5,en:"Balloon Party"}],["星锑",{id:10020,aff:"star",star:6,en:"Regulus"}],["红斗篷",{id:10021,aff:"mineral",star:4,en:"Mondlicht"}],["无线电小姐",{id:10022,aff:"spirit",star:2,en:"Ms. Radio"}],["APPLe",{id:10023,aff:"star",star:4,en:"APPLe"}],["拉拉泉",{id:10025,aff:"plant",star:3,en:"La Source"}],["铅玻璃",{id:10026,aff:"mineral",star:4,en:"Cristallo"}],["百夫长",{id:10027,aff:"beast",star:6,en:"Centurion"}],["TTT",{id:10028,aff:"star",star:4,en:"TTT"}],["星之眼",{id:10029,aff:"star",star:3,en:"aliEn T"}],["莉拉妮",{id:10030,aff:"beast",star:3,en:"Leilani"}],["约翰·提托",{id:10031,aff:"intellect",star:3,en:"John Titor"}],["讣告人",{id:10032,aff:"mineral",star:5,en:"Necrologist"}],["五色月",{id:10033,aff:"plant",star:5,en:"Satsuki"}],["泥鯭的士",{id:10034,aff:"plant",star:6,en:"An-an Lee"}],["丽莎&路易斯",{id:10035,aff:"spirit",star:3,en:"Twins Sleep"}],["玛蒂尔达",{id:10036,aff:"star",star:5,en:"Matilda"}],["爱宠",{id:10037,aff:"plant",star:4,en:"Rabies"}],["坦南特",{id:10038,aff:"beast",star:5,en:"Tennant"}],["莫桑女士",{id:10039,aff:"mineral",star:4,en:"Ms. Moissan"}],["贝蒂",{id:10040,aff:"mineral",star:3,en:"Bette"}],["吵闹鬼",{id:10041,aff:"spirit",star:4,en:"Poltergeist"}],["兔毛手袋",{id:10042,aff:"beast",star:6,en:"Medicine Pocket"}],["远旅",{id:10043,aff:"star",star:6,en:"Voyager"}],["喀嚓喀嚓",{id:10044,aff:"spirit",star:5,en:"Click"}],["哒哒达利",{id:10045,aff:"beast",star:3,en:"Darley Clatter"}],["温妮弗雷德",{id:10046,aff:"mineral",star:6,en:"Eternity"}],["新巴别塔",{id:10047,aff:"mineral",star:6,en:"Ms. NewBabel"}],["牙仙",{id:10048,aff:"star",star:6,en:"Tooth Fairy"}],["洋葱头",{id:10049,aff:"mineral",star:3,en:"ONiON"}],["斯普特尼克",{id:10050,aff:"star",star:3,en:"Sputnik"}],["洁西卡",{id:10051,aff:"plant",star:6,en:"Jessica"}],["小梅斯梅尔",{id:10052,aff:"intellect",star:4,en:"Mesmer Jr."}],["埃里克",{id:10053,aff:"star",star:4,en:"Erick"}],["门",{id:10054,aff:"intellect",star:2,en:"Door"}],["金蜜儿",{id:10055,aff:"star",star:5,en:"Blonney"}],["恐怖通",{id:10056,aff:"mineral",star:5,en:"Horropedia"}],["梅兰妮",{id:10057,aff:"beast",star:6,en:"Melania"}],["皮克勒斯",{id:10058,aff:"mineral",star:6,en:"Pickles"}],["挖掘艺术",{id:10059,aff:"plant",star:5,en:"Diggers"}],["37",{id:10060,aff:"star",star:6,en:"37"}],["伽菈波那",{id:10061,aff:"mineral",star:6,en:"Kaalaa Baunaa"}],["坎吉拉",{id:10062,aff:"plant",star:5,en:"Kanjira"}],["鬃毛沙砾",{id:10063,aff:"beast",star:6,en:"Shamane"}],["6",{id:10064,aff:"intellect",star:6,en:"6"}],["可燃点",{id:10065,aff:"beast",star:6,en:"Spathodea"}],["和平乌鲁",{id:10066,aff:"mineral",star:5,en:"Ulu"}],["爱兹拉",{id:10067,aff:"star",star:6,en:"Ezra"}],["沙丝绒",{id:10068,aff:"beast",star:5,en:"Desert Flannel"}],["曲娘",{id:10069,aff:"mineral",star:6,en:"Jiu Niangzi"}],["小叶尼塞",{id:10070,aff:"star",star:5,en:"Yenisei"}],["葛天",{id:10071,aff:"beast",star:6,en:"Getian"}],["伊索尔德",{id:10072,aff:"spirit",star:6,en:"Isolde"}],["马库斯",{id:10073,aff:"plant",star:6,en:"Marcus"}],["维拉",{id:10074,aff:"plant",star:6,en:"Vila"}],["阿夫西维",{id:10075,aff:"plant",star:5,en:"Avgust"}],["北方哨歌",{id:10076,aff:"star",star:6,en:"Windsong"}],["塞梅尔维斯",{id:10077,aff:"mineral",star:6,en:"Semmelweis"}],["露西",{id:10078,aff:"intellect",star:6,en:"Lucy"}],["罗蕾莱",{id:10079,aff:"star",star:5,en:"Lorelei"}],["卡卡尼亚",{id:10080,aff:"plant",star:6,en:"Kakania"}],["J",{id:10081,aff:"beast",star:6,en:"J"}],["先驱者",{id:10082,aff:"spirit",star:3,en:"Pioneer"}],["环状水星",{id:10083,aff:"spirit",star:6,en:"Mercuria"}],["蓝手帕",{id:10084,aff:"spirit",star:6,en:"Tuesday"}],["数羊羔",{id:10085,aff:"spirit",star:5,en:"Barbara"}],["阿尔古斯",{id:10086,aff:"plant",star:6,en:"Argus"}],["天使娜娜",{id:10087,aff:"beast",star:6,en:"Anjo Nala"}],["邓肯先生",{id:10088,aff:"beast",star:5,en:"Mr. Duncan"}],["白朗姆",{id:10089,aff:"intellect",star:4,en:"White Rum"}],["洛佩拉",{id:10090,aff:"beast",star:6,en:"Lopera"}],["笃笃骨",{id:10091,aff:"plant",star:6,en:"Willow"}],["纸信圈儿",{id:10092,aff:"star",star:6,en:"Flutterpage"}],["宽檐帽",{id:10093,aff:"mineral",star:5,en:"Brimley"}],["芭卡洛儿",{id:10094,aff:"star",star:6,en:"Barcarola"}],["图图石子",{id:10095,aff:"mineral",star:6,en:"Fatutu"}],["梁月",{id:10096,aff:"star",star:6,en:"Liang Yue"}],["空脑袋",{id:10097,aff:"plant",star:5,en:"Loggerhead"}],["菲林士多",{id:10098,aff:"plant",star:6,en:"Noire"}],["虚构集",{id:10099,aff:"mineral",star:6,en:"Recoleta"}],["阿莱夫",{id:10100,aff:"intellect",star:6,en:"Aleph"}],["冷周六",{id:10101,aff:"plant",star:6,en:"Hissabeth"}],["命名日",{id:10102,aff:"mineral",star:5,en:"Name Day"}],["库珀花环",{id:10103,aff:"star",star:6,en:"Kiperina"}],["诺谛卡",{id:10104,aff:"spirit",star:6,en:"Nautika"}],["乌尔里希",{id:10105,aff:"intellect",star:6,en:"Ulrich"}],["嚼嚼松果",{id:10106,aff:"plant",star:5,en:"Buddy Fairchild"}],["莫莉德尔",{id:10107,aff:"beast",star:6,en:"Moldir"}],["玛丽安娜",{id:10108,aff:"mineral",star:6,en:"Sentinel"}],["卡戎",{id:10109,aff:"spirit",star:6,en:"Charon"}],["艾吉奥·奥迪托雷",{id:10110,aff:"star",star:6,en:"Ezio Auditore"}],["卡珊德拉",{id:10111,aff:"mineral",star:6,en:"Kassandra"}],["阿利克西欧斯",{id:10112,aff:"beast",star:5,en:"Alexios"}],["野树莓",{id:10113,aff:"mineral",star:6,en:"Rubuska"}],["告死鸟",{id:10114,aff:"intellect",star:6,en:"Corvus"}],["贝丽尔",{id:10115,aff:"intellect",star:6,en:"Beryl"}],["灰调蓝",{id:10116,aff:"beast",star:6,en:"Brume"}],["玛尔纱",{id:10117,aff:"beast",star:6,en:"Marsha"}],["伊戈尔",{id:10118,aff:"beast",star:6,en:"Igor"}],["鹭鸶剪",{id:10119,aff:"plant",star:6,en:"Paper Heron"}],["芦草结",{id:10120,aff:"plant",star:4,en:"Reed"}],["程和光",{id:10121,aff:"star",star:6,en:"Cheng Heguang"}],["洛伦兹蝴蝶",{id:10122,aff:"intellect",star:6,en:"Lorentz Butterfly"}],["《湖边的女人》",{id:10123,aff:"plant",star:4,en:"Lady by the Lake"}],["拉莫纳",{id:10124,aff:"plant",star:6,en:"Ramona"}],["哑谜",{id:10125,aff:"intellect",star:6,en:"Enigma"}],["小瑞安侬",{id:10126,aff:"beast",star:6,en:"Rhiannon"}],["珐琅眼",{id:10127,aff:"mineral",star:6,en:"Coppélia"}],["银装小春雀儿",{id:10128,aff:"plant",star:5,en:"Silverwing Eagle"}],["无名者",{id:10129,aff:"mineral",star:6,en:"Ms. Stranger"}],["回声谣",{id:10130,aff:"mineral",star:6,en:"Everecho"}],["奠基石",{id:10131,aff:"mineral",star:6,en:"Cornerstone"}],["双生舞伶",{id:10132,aff:"mineral_star",star:6,en:"The Twins"}],["诺拉",{id:10133,aff:"spirit",star:4,en:"NORA"}],["赫多涅",{id:10134,aff:"mineral",star:6,en:"Hedone"}],["纳西索斯",{id:10135,aff:"beast",star:6,en:"Narcissus"}],["狩勋女巫红弩箭",{id:10136,aff:"star",star:6,en:"Huntsworn Lilya"}],["格林杜尔",{id:10137,aff:"beast",star:4,en:"Glyndŵr"}],["德雷克",{id:10138,aff:"beast",star:6,en:"Drake"}],["佩施塔",{id:10139,aff:"star",star:6,en:"Perchta"}],["伊芙琳",{id:10140,aff:"beast",star:6,en:"Evelyn"}],["爱丝琳",{id:10141,aff:"spirit",star:6,en:"Aisling"}],["波泽蒂",{id:10142,aff:"mineral",star:5,en:"Bozzetto"}]]),Ta=[...ws.entries()].map(([e,t])=>({name:e,...t,portrait:`./assets/portraits/${t.id}.webp`})).sort((e,t)=>t.star-e.star||t.id-e.id),vs=new Map([["joe","J"],["j","J"],["艾吉奥","艾吉奥·奥迪托雷"],["ezio","艾吉奥·奥迪托雷"],["湖边的女人","《湖边的女人》"],["湖中的女人","《湖边的女人》"],["库伯花环","库珀花环"],["银装小春雀","银装小春雀儿"],["小春雀","小春雀儿"],["狩红","狩勋女巫红弩箭"],["施佩塔","佩施塔"],["莫基石","奠基石"],["玛尔莎","玛尔纱"],["瑞安侬","小瑞安侬"],["瑞","小瑞安侬"],["洛伦兹","洛伦兹蝴蝶"],["珐郎眼","珐琅眼"],["法郎眼","珐琅眼"],["芭卡洛尔","芭卡洛儿"],["狗","皮克勒斯"],["水星","环状水星"],["娜娜","天使娜娜"],["泥鯭的士","泥鯭的士"],["泥猛的士","泥鯭的士"],["安安","泥鯭的士"],["槲寄生","槲寄生"],["新巴别塔","新巴别塔"],["巴别塔","新巴别塔"],["兔毛","兔毛手袋"],["气球","气球派对"],["哨歌","北方哨歌"],["纸信","纸信圈儿"],["圈儿","纸信圈儿"],["小鹿","洁西卡"],["百夫","百夫长"],["未锈铠","未锈铠"],["远旅","远旅"],["星锑","星锑"],["tf","牙仙"],["tooth","牙仙"],["bp","气球派对"],["balloon","气球派对"],["medpoc","兔毛手袋"],["med pocket","兔毛手袋"],["mp","兔毛手袋"],["aal","泥鯭的士"],["anan","泥鯭的士"],["an-an","泥鯭的士"],["kb","伽菈波那"],["kaalaa","伽菈波那"],["kaala","伽菈波那"],["bd","伽菈波那"],["black dwarf","伽菈波那"],["bk","柏林以东"],["bkorn","柏林以东"],["fp","纸信圈儿"],["flutter","纸信圈儿"],["f22","图图石子"],["ftt","图图石子"],["ly","梁月"],["liang","梁月"],["ws","北方哨歌"],["wind","北方哨歌"],["newbabel","新巴别塔"],["babel","新巴别塔"],["ms newbabel","新巴别塔"],["anjo","天使娜娜"],["nala","天使娜娜"],["reco","虚构集"],["kip","库珀花环"],["kiper","库珀花环"],["cass","卡珊德拉"],["kass","卡珊德拉"],["alex","阿利克西欧斯"],["druvis","槲寄生"],["d3","槲寄生"],["semmel","塞梅尔维斯"],["semm","塞梅尔维斯"],["marcus","马库斯"],["marc","马库斯"],["lilya","红弩箭"],["hlilya","狩勋女巫红弩箭"],["h-lilya","狩勋女巫红弩箭"],["sp lilya","狩勋女巫红弩箭"],["splilya","狩勋女巫红弩箭"],["huntsworn","狩勋女巫红弩箭"],["zima","冬"],["alien t","星之眼"],["alient","星之眼"],["onion","洋葱头"],["apple","APPLe"],["ezra theodore","爱兹拉"],["ezra","爱兹拉"],["theodore","爱兹拉"],["lady of the lake","《湖边的女人》"],["lbtl","《湖边的女人》"],["lake","《湖边的女人》"],["coppelia","珐琅眼"],["copp","珐琅眼"],["glyndwr","格林杜尔"],["glyn","格林杜尔"],["peishta","佩施塔"],["perch","佩施塔"],["eve","伊芙琳"],["ev","伊芙琳"],["aisling","爱丝琳"],["ais","爱丝琳"],["bozzetto","波泽蒂"],["bozz","波泽蒂"],["soth","苏芙比"],["spath","可燃点"],["spatho","可燃点"],["jiu","曲娘"],["merc","环状水星"],["barc","芭卡洛儿"],["barca","芭卡洛儿"],["hissa","冷周六"],["hiss","冷周六"],["naut","诺谛卡"],["ulr","乌尔里希"],["mold","莫莉德尔"],["sent","玛丽安娜"],["marianne","玛丽安娜"],["rubu","野树莓"],["corv","告死鸟"],["ph","鹭鸶剪"],["heron","鹭鸶剪"],["cheng","程和光"],["chg","程和光"],["heguang","程和光"],["lb","洛伦兹蝴蝶"],["lorentz","洛伦兹蝴蝶"],["butterfly","洛伦兹蝴蝶"],["rhia","小瑞安侬"],["swe","银装小春雀儿"],["seagle","银装小春雀儿"],["silverwing","银装小春雀儿"],["sp eagle","银装小春雀儿"],["stranger","无名者"],["ms stranger","无名者"],["ee","回声谣"],["cs","奠基石"],["corner","奠基石"],["twins","双生舞伶"],["the twins","双生舞伶"],["nora","诺拉"],["hedo","赫多涅"],["narc","纳西索斯"],["kaka","卡卡尼亚"],["iso","伊索尔德"],["reg","星锑"],["cent","百夫长"],["mel","梅兰妮"],["necro","讣告人"],["pick","皮克勒斯"],["dog","皮克勒斯"],["puppy","皮克勒斯"],["sham","鬃毛沙砾"],["tues","蓝手帕"],["lop","洛佩拉"],["will","笃笃骨"],["voy","远旅"],["eter","温妮弗雷德"],["jess","洁西卡"],["changeling","洁西卡"],["deer","洁西卡"],["ak","未锈铠"],["knight","未锈铠"],["bf","嚼嚼松果"],["buddy","嚼嚼松果"],["fairchild","嚼嚼松果"],["df","沙丝绒"],["flannel","沙丝绒"],["yeni","小叶尼塞"],["duncan","邓肯先生"],["mr duncan","邓肯先生"],["wr","白朗姆"],["rum","白朗姆"],["nd","命名日"],["nameday","命名日"],["fool","弄臣"],["radio","无线电小姐"],["ms radio","无线电小姐"],["moissan","莫桑女士"],["ms moissan","莫桑女士"],["mesmer","小梅斯梅尔"],["mesmer jr","小梅斯梅尔"],["darley","哒哒达利"],["twins sleep","丽莎&路易斯"],["lisa & louise","丽莎&路易斯"],["lisa and louise","丽莎&路易斯"],["oliver","雾行者"],["fog","雾行者"],["nick","尼克·波顿"],["bunny","芭妮芭妮"],["baby","婴儿蓝"],["john","约翰·提托"],["titor","约翰·提托"],["la source","拉拉泉"],["lasource","拉拉泉"],["polter","吵闹鬼"],["horro","恐怖通"],["adler","哑谜"],["enigma","哑谜"],["ramona","拉莫纳"],["beryl","贝丽尔"],["brume","灰调蓝"],["marsha","玛尔纱"],["igor","伊戈尔"],["charon","卡戎"],["aleph","阿莱夫"],["noire","菲林士多"],["logger","空脑袋"],["brim","宽檐帽"],["barb","数羊羔"],["argus","阿尔古斯"],["lorelei","罗蕾莱"],["lucy","露西"],["vila","维拉"],["avgust","阿夫西维"],["getian","葛天"],["gt","葛天"],["sonetto","十四行诗"],["dikke","帕米埃"],["charlie","夏利"],["matilda","玛蒂尔达"],["tennant","坦南特"],["satsuki","五色月"],["sweetheart","玛丽莲"],["blonney","金蜜儿"],["diggers","挖掘艺术"],["kanjira","坎吉拉"],["ulu","和平乌鲁"],["pioneer","先驱者"],["reed","芦草结"],["drake","德雷克"]]),mt=new Map,_s=new Map;for(let[e,t]of ws.entries()){let s={name:e,...t};mt.set(e.normalize("NFKC").trim().toLowerCase(),s),t.en&&mt.set(t.en.normalize("NFKC").trim().toLowerCase(),s),_s.set(t.id,[])}for(let[e,t]of vs.entries()){let s=String(e).normalize("NFKC").trim().toLowerCase(),n=mt.get(String(t).normalize("NFKC").trim().toLowerCase());if(!n)continue;mt.has(s)||mt.set(s,n);let o=_s.get(n.id);o&&!o.includes(s)&&o.push(s)}var xa=[{cn:"任意生存",en:"Any Sustain",shortEn:"Sustain",aliases:["任意生存","生存位","治疗位","任意治疗","any sustain","any healer","sustain","healer"]},{cn:"任意角色",en:"Any Arcanist",shortEn:"Any",aliases:["任意角色","任意","自由位","自由","随意","补位","任意补位","any arcanist","any","flex","wildcard"]},{cn:"任意拐位",en:"Any Support",shortEn:"Support",aliases:["任意拐位","拐位","有拐力","任意辅助","有拐力的角色","any support","support","buffer"]}],Zt=new Map;for(let e of xa){Zt.set(e.cn.toLowerCase(),e),Zt.set(e.en.toLowerCase(),e);for(let t of e.aliases)Zt.set(t.toLowerCase(),e)}function Jt(e){let t=String(e??"").trim();return t?Zt.has(t.toLowerCase())?!0:/^(?:任意|有拐力|自由|随意|补位|拐位|生存位|治疗位|any\b|flex\b|wildcard\b)/i.test(t):!1}function Da(e){return Jt(e)}function La(e){let t=String(e??"").normalize("NFKC").trim();if(!t)return null;let s=Zt.get(t.toLowerCase());return s?s.cn:/生存|治疗|奶|sustain|heal/i.test(t)&&Jt(t)?"任意生存":/拐|辅助|support|buff/i.test(t)&&Jt(t)?"任意拐位":Jt(t)?"任意角色":null}function Xt(e,t=E()){let s=String(e??"").normalize("NFKC").trim(),n=La(s);if(n){let o=xa.find(c=>c.cn===n);if(o)return t==="zh"?o.cn:o.en}return t==="zh"?s||"自由位":/[\u4e00-\u9fff]/.test(s)?"Any Arcanist":s||"Any Arcanist"}function hr(e){return String(e??"").normalize("NFKC").replace(/[（(][^）)]*[）)]/g,"").replace(/^(?:[12一二]?狂想|[12]狂|[0-5]塑|满塑)\s*/u,"").trim()}function ae(e){let t=hr(e);if(!t)return null;let s=t.toLowerCase(),n=vs.get(t)||vs.get(s);if(n){let c=mt.get(n.normalize("NFKC").trim().toLowerCase());if(c)return{...c,portrait:`./assets/portraits/${c.id}.webp`}}let o=mt.get(s);if(o)return{...o,portrait:`./assets/portraits/${o.id}.webp`};if(!/[+/／]|或者|或则/.test(t)&&t.length<=14){let c=null;for(let[l,p]of ws.entries())l.length>=2&&!/^\d+$/.test(l)&&t.includes(l)&&(!c||l.length>c.name.length)&&(c={name:l,...p});if(c)return{...c,portrait:`./assets/portraits/${c.id}.webp`}}return null}var Aa=new Map([["即兴咒语",{cn:"即兴咒语",en:"Impromptu Incantation",aff:"unknown",mono:"IMP"}],["即兴咒语·星",{cn:"即兴咒语·星",en:"Impromptu · Star",aff:"star",mono:"IMP"}],["即兴咒语·木",{cn:"即兴咒语·木",en:"Impromptu · Plant",aff:"plant",mono:"IMP"}],["即兴咒语·兽",{cn:"即兴咒语·兽",en:"Impromptu · Beast",aff:"beast",mono:"IMP"}],["即兴咒语·岩",{cn:"即兴咒语·岩",en:"Impromptu · Mineral",aff:"mineral",mono:"IMP"}],["即兴咒语·灵",{cn:"即兴咒语·灵",en:"Impromptu · Spirit",aff:"spirit",mono:"IMP"}],["即兴咒语·智",{cn:"即兴咒语·智",en:"Impromptu · Intellect",aff:"intellect",mono:"IMP"}]]);function ft(e){let t=String(e??"").normalize("NFKC").trim();if(!t)return null;if(Aa.has(t))return Aa.get(t);let s=t.toLowerCase();for(let o of Aa.values())if(o.en.toLowerCase()===s)return o;let n=s.match(/^impromptu(?:\s*incantation)?(?:\s*[·•:\-]\s*|\s+)(star|plant|beast|mineral|spirit|intellect)$/i);if(n){let o=n[1].toLowerCase();for(let c of Aa.values())if(c.aff===o)return c}return null}function Y(e){let t=ae(e);if(t)return`char:${t.id}`;let s=ft(e);if(s)return`special:${s.cn}`;let n=La(e);return n?`wild:${n}`:String(e??"").normalize("NFKC").trim().toLowerCase()}function je(e){let t=ae(e);if(t)return t.name;let s=ft(e);return s?s.cn:String(e??"").trim()}function U(e,t=E()){let s=String(e??"").trim();if(!s)return"";if(Da(s))return Xt(s,t);let n=ft(s);if(n)return t==="zh"?n.cn:n.en;let o=ae(s);if(o)return t==="zh"?o.name:o.en||o.name;if(/[/／]/.test(s)){let c=s.split(/[/／]/).map(l=>l.trim()).filter(Boolean);if(c.length>1)return c.map(l=>U(l,t)).join(t==="zh"?"/":" / ")}return s}function _e(e,t=E()){let s=String(e??"").trim();if(!s)return"";let n=s.split(/[/／+、,，]/).map(o=>o.trim()).filter(Boolean);return n.length?n.map(o=>U(o,t)).join(" / "):s}function Et(e,t){let s=String(t??"").normalize("NFKC").trim().toLowerCase();if(!s||String(e??"").normalize("NFKC").trim().toLowerCase().includes(s))return!0;if(Da(e)){let l=Xt(e,"en").toLowerCase(),p=Xt(e,"zh").toLowerCase();if(l.includes(s)||p.includes(s))return!0}let o=ft(e);if(o&&(o.cn.toLowerCase().includes(s)||o.en.toLowerCase().includes(s)||"impromptu incantation".includes(s)))return!0;let c=ae(e);if(c){if(c.name.normalize("NFKC").toLowerCase().includes(s)||c.en&&c.en.normalize("NFKC").toLowerCase().includes(s))return!0;let l=ae(s);if(l&&l.id===c.id)return!0;let p=_s.get(c.id)||[];for(let u of p)if(u===s||s.length>=2&&u.length>=3&&u.includes(s))return!0}return!1}var Cn=new Map([["37","37"],["6","6"],["joe","J"],["j","J"],["瑞","小瑞安侬"],["纸","纸信圈儿"],["圈","纸信圈儿"],["佩","佩施塔"],["德","德雷克"],["鬃","鬃毛沙砾"],["伊","伊索尔德"],["燃","可燃点"],["莫","莫莉德尔"],["纳","纳西索斯"],["程","程和光"],["梅","梅兰妮"],["乌","乌尔里希"],["戈","伊戈尔"],["哑","哑谜"],["哨","北方哨歌"],["蝶","洛伦兹蝴蝶"],["洛","洛佩拉"],["卡","卡卡尼亚"],["戎","卡戎"],["鹭","鹭鸶剪"],["灰","灰调蓝"],["维","维拉"],["水","环状水星"],["环","环状水星"],["娜","天使娜娜"],["草","芦草结"],["纱","玛尔纱"],["拉","拉莫纳"],["蓝","蓝手帕"],["月","梁月"],["莱","阿莱夫"],["花","库珀花环"],["珐","珐琅眼"],["赫","赫多涅"],["回","回声谣"],["舞","双生舞伶"],["百","百夫长"],["红","狩勋女巫红弩箭"],["珊","卡珊德拉"],["菲","菲林士多"],["冷","冷周六"],["虚","虚构集"],["葛","葛天"],["蛾","无名者"],["诺","诺谛卡"],["塞","塞梅尔维斯"],["莓","野树莓"],["贝","贝丽尔"],["鸭","牙仙"],["牙","牙仙"],["露","露西"],["芭","芭卡洛儿"],["狗","皮克勒斯"],["图","图图石子"],["兔","兔毛手袋"],["鹿","洁西卡"],["曲","曲娘"],["阿","阿尔古斯"],["苏","苏芙比"],["柏","柏林以东"],["泥","泥鯭的士"],["安","泥鯭的士"],["温","温妮弗雷德"],["塔","新巴别塔"],["星","星锑"],["远","远旅"],["铠","未锈铠"],["槲","槲寄生"],["笃","笃笃骨"]]);function $s(e,t=""){let s=String(e??"").trim();if(!s)return null;if(s==="红"&&t.includes("红弩箭")&&!t.includes("狩"))return ae("红弩箭");let n=ae(s);if(n)return n;let o=Cn.get(s)||Cn.get(s.toLowerCase());return o?ae(o):null}function Dn(e,t=""){let s=String(e??"").normalize("NFKC").trim(),n=[],o=0;for(;o<s.length;){if(/\s/.test(s[o])){o+=1;continue}if(s.slice(o,o+3).toLowerCase()==="joe"){let u=ae("J");u&&n.push(u),o+=3;continue}if(s.slice(o,o+2)==="37"){let u=ae("37");u&&n.push(u),o+=2;continue}let p=$s(s[o],t);if(!p)return null;n.push(p),o+=1}return n.length?n:null}function Ma(e,t=""){let s=String(e??"").trim();if(!s)return null;let n=ae(s);if(n)return{type:"char",raw:s,char:n};let o=ft(s);if(o)return{type:"archetype",raw:s,special:o};if(Jt(s))return{type:"wild",raw:s,label:s.length>6?s.slice(0,6):s};if(/[/／]|或者|或则|或/.test(s)){let l=s.split(/[/／]|或者|或则|或/).map(f=>f.trim()).filter(Boolean),p=[],u=new Set,m=!1;for(let f of l){let d=$s(f,t);if(d){u.has(d.id)||(u.add(d.id),p.push(d));continue}let b=Dn(f,t);if(b){b.length>1&&(m=!0);for(let h of b)u.has(h.id)||(u.add(h.id),p.push(h))}}if(p.length===1&&l.length===1)return{type:"char",raw:s,char:p[0]};if(p.length>=1){let f=m?"多组合":`${l.length}选1`,d=p.length<=2?p.map(b=>b.name.slice(0,3)).join("/"):`${p[0].name.slice(0,3)}等${p.length}人`;return{type:"flex",raw:s,chars:p,optionCount:l.length,hasCombo:m,tag:f,label:d}}}let c=$s(s,t);return c?{type:"char",raw:s,char:c}:{type:"unknown",raw:s}}function Pa(e,t=E()){let s=Array.isArray(e?.chars)?e.chars:[],n=Number(e?.optionCount)||s.length||2,o=!!(e?.hasCombo||e?.tag==="多组合");if(t==="zh"){let f=o?"多组合":`${n}选1`,d=s.map($=>$.name),b=d.length<=2?d.map($=>$.slice(0,3)).join("/"):`${d[0].slice(0,3)}等${d.length}人`,h=d.join(" / ");return{tag:f,label:b,fullList:h,title:`可选替换位（${f}）：${h}`}}let c=o?"COMBO":`1 OF ${n}`,l=s.map(f=>f.en||f.name),p=(f,d=9)=>f.length>d?`${f.slice(0,d-1)}…`:f,u=l.length<=2?l.map(f=>p(f,8)).join(" / "):`${p(l[0],9)} +${l.length-1}`,m=l.join(" / ");return{tag:c,label:u,fullList:m,title:`Flex (${c}): ${m}`}}function Ra(e,t=E()){let s=String(e?.raw||e?.label||"").trim();if(t==="zh"){let o=e?.label||Xt(s,"zh");return{sub:"自由位",label:o,title:`自由补位：${s||o}`}}let n=Xt(s,"en");return{sub:"FLEX",label:n,title:`Flex Slot: ${n}`}}function We(e,t=""){let s=Array.isArray(e)?e.map(u=>String(u??"").trim()).filter(Boolean):[];if(!s.length)return[];if(s.length>1)return s.map(u=>Ma(u,t)).filter(Boolean);let n=s[0],o=ae(n);if(o)return[{type:"char",raw:n,char:o}];let c=n.split(/[+＋]/).map(u=>u.trim()).filter(Boolean),l=[],p=!0;for(let u=0;u<c.length;u++){let m=c[u];if(u===0){if(/[/／]/.test(m)){let h=m.split(/[/／]/).map(g=>g.trim()).filter(Boolean).map(g=>Ma(g,t));if(h.length>=2&&h.every(g=>g&&g.type!=="unknown")){l.push(...h);continue}}let f=Dn(m,t);if(f){for(let b of f)l.push({type:"char",raw:b.name,char:b});continue}let d=Ma(m,t);if(d&&d.type!=="unknown")l.push(d);else{p=!1;break}}else{let f=Ma(m,t);if(f&&f.type!=="unknown")l.push(f);else{p=!1;break}}}return p&&l.length?l:[{type:"legacy",raw:n}]}function At(e,t=""){let s=We(e,t),n=[];for(let o of s)if(o.type==="char"&&o.char)n.push(o.char.name);else if(o.type==="flex"&&o.chars?.length)for(let c of o.chars)n.push(c.name);else o.raw&&n.push(o.raw);return n}function Qt(e){let t=ae(e);if(t?.aff)return t.aff;let s=String(e??"");return s.includes("·木")?"plant":s.includes("·星")?"star":s.includes("·岩")?"mineral":s.includes("·兽")?"beast":s.includes("·灵")?"spirit":s.includes("·智")?"intellect":"unknown"}var gr="https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.2",yr="https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",Ln="https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",Pn="https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",Yt=new Map([["时代遗留物",{cn:"时代遗留物",en:"Remains of the Era",version:"4.2",edition:"Collector's Edition",editionTagEn:"4.2 Collector's Edition",weakness:["mineral","spirit"],tags:["岩灵增幅","反击仪式"],tagsEn:["Mineral / Spirit","Counter & Ultimate"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.2",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a2_boss1.webp",hero:"./assets/bosses/v4a2_boss1_wide.webp",pos:"50% 22%"}],["神话的遗闻",{cn:"神话的遗闻",en:"Eidolon of Avarice",version:"4.1",edition:"Collector's Edition",editionTagEn:"4.1 Collector's Edition",weakness:["star","plant"],tags:["群体伤害","爆发伤害"],tagsEn:["Mass DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a1_boss1.webp",hero:"./assets/bosses/v4a1_boss1_wide.webp",pos:"50% 22%"}],["思想的表观",{cn:"思想的表观",en:"Manifestation of Thought",version:"4.1",edition:"Collector's Edition",editionTagEn:"4.1 Collector's Edition",weakness:["intellect","beast"],tags:["护盾","额外行动"],tagsEn:["Shield","Extra Action"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a1_boss2.webp",hero:"./assets/bosses/v4a1_boss2_wide.webp",pos:"50% 24%"}],["生命的饥馑",{cn:"生命的饥馑",en:"Coveter of Eternity",version:"4.1",edition:"Collector's Edition",editionTagEn:"4.1 Collector's Edition",weakness:["mineral","spirit"],tags:["仪式伤害","即时治疗"],tagsEn:["Ultimate DMG","Instant Heal"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a1_boss3.webp",hero:"./assets/bosses/v4a1_boss3_wide.webp",pos:"50% 18%"}],["生命的饥谨",{cn:"生命的饥馑",en:"Coveter of Eternity",version:"4.1",edition:"Collector's Edition",editionTagEn:"4.1 Collector's Edition",weakness:["mineral","spirit"],tags:["仪式伤害","即时治疗"],tagsEn:["Ultimate DMG","Instant Heal"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a1_boss3.webp",hero:"./assets/bosses/v4a1_boss3_wide.webp",pos:"50% 18%"}],["子弹的冬年",{cn:"子弹的冬年",en:"The Bullet-Torn Winter",version:"4.0",edition:"Witness's Edition",editionTagEn:"v4.0 Anomaly Gallery",weakness:["star","beast"],tags:["群体伤害","爆发伤害"],tagsEn:["Mass DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a0_boss1.webp",hero:"./assets/bosses/v4a0_boss1.webp",pos:"50% 22%"}],["急性猩红症·Ⅱ型",{cn:"急性猩红症·Ⅱ型",en:"Insatiable Bloodsucker Type II",version:"3.9",edition:"Witness's Edition",editionTagEn:"v3.9 Anomaly Gallery",weakness:["beast","plant","star","mineral"],tags:["自然灵感","仪式解控"],tagsEn:["Natural Afflatus","Ultimate Cleanse"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v3a9_boss1.webp",hero:"./assets/bosses/v3a9_boss1.webp",pos:"50% 24%"}],["太阳的宠臣",{cn:"太阳的宠臣",en:"The Sun's Thrall",version:"3.8",edition:"Witness's Edition",editionTagEn:"v3.8 Anomaly Gallery",weakness:["star","mineral"],tags:["治疗咒语","主动攻击"],tagsEn:["Heal Incantation","Active Attack"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v3a8_boss1.webp",hero:"./assets/bosses/v3a8_boss1.webp",pos:"50% 28%"}],["旧日的荣耀",{cn:"旧日的荣耀",en:"Glory Days Manifest",version:"3.7",edition:"Witness's Edition",editionTagEn:"v3.7 Anomaly Gallery",weakness:["mineral","spirit"],tags:["多增益叠层","爆发伤害"],tagsEn:["1-target DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Glory_Days_Manifest_(Enemy)",thumb:"./assets/bosses/v3a7_boss1.webp",hero:"./assets/bosses/v3a7_boss1.webp",dossier:"./assets/bosses/global_glory_days_manifest_dossier.webp",pos:"50% 22%"}],["自我同情者",{cn:"自我同情者",en:"The Self-Pitying Avenger",version:"S02",edition:"Witness's Edition",editionTagEn:"S02 Anomaly Gallery",weakness:["star","mineral"],tags:["现实创伤","及时治疗"],tagsEn:["Mass DMG","Instant Heal"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/The_Self-Pitying_Avenger_(Enemy)",thumb:"./assets/bosses/sp02_boss1.webp",hero:"./assets/bosses/sp02_boss1.webp",dossier:"./assets/bosses/global_self_pitying_avenger_dossier.webp",pos:"50% 25%"}],["超限的囚徒·Ⅱ型",{cn:"超限的囚徒·Ⅱ型",en:"Captive of Transcendentality Type II",version:"3.6",edition:"Witness's Edition",editionTagEn:"v3.6 Anomaly Gallery",weakness:["spirit","intellect"],tags:["术阵仪式","单体爆发"],tagsEn:["1-target DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Captive_of_Transcendentality_Type_II_(Enemy)",thumb:"./assets/bosses/v3a6_boss1.webp",hero:"./assets/bosses/v3a6_boss1.webp",dossier:"./assets/bosses/global_captive_t2_dossier.webp",pos:"50% 20%"}],["信仰的移位·Ⅱ型",{cn:"信仰的移位·Ⅱ型",en:"Distortion of Faith Type II",version:"3.5",edition:"Witness's Edition",editionTagEn:"v3.5 Anomaly Gallery",weakness:["intellect","beast"],tags:["术法输出","增益解崩"],tagsEn:["Mass DMG","Debuff Incantation"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Distortion_of_Faith_Type_II_(Enemy)",thumb:"./assets/bosses/v3a5_boss1.webp",hero:"./assets/bosses/v3a5_boss1.webp",dossier:"./assets/bosses/global_distortion_of_faith_t2_dossier.webp",pos:"50% 24%"}],["毁灭的履带",{cn:"毁灭的履带",en:"Caterpillar of Destruction",version:"3.4",edition:"Witness's Edition",editionTagEn:"v3.4 Anomaly Gallery",weakness:["plant","star"],tags:["克制群攻","破甲暴露"],tagsEn:["Mass DMG","Dispel Buff"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Caterpillar_of_Destruction_(Enemy)",thumb:"./assets/bosses/v3a4_boss1.webp",hero:"./assets/bosses/v3a4_boss1.webp",dossier:"./assets/bosses/global_caterpillar_of_destruction_dossier.webp",pos:"50% 35%"}],["急性猩红症",{cn:"急性猩红症",en:"Insatiable Bloodsucker",version:"3.3",edition:"Witness's Edition",editionTagEn:"v3.3 Anomaly Gallery",weakness:["beast","spirit","intellect"],tags:["群体伤害","仪式清debuff"],tagsEn:["Mass DMG","Buff Incantation"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Insatiable_Bloodsucker_(Enemy)",thumb:"./assets/bosses/v3a3_boss1.webp",hero:"./assets/bosses/v3a3_boss1.webp",dossier:"./assets/bosses/global_insatiable_bloodsucker_dossier.webp",pos:"50% 28%"}],["超限的囚徒",{cn:"超限的囚徒",en:"Captive of Transcendentality",version:"3.2",edition:"Witness's Edition",editionTagEn:"v3.2 Anomaly Gallery",weakness:["beast","intellect"],tags:["单体追击","3回合仪式窗"],tagsEn:["1-target DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Captive_of_Transcendentality_(Enemy)",thumb:"./assets/bosses/v3a2_boss2.webp",hero:"./assets/bosses/v3a2_boss2.webp",dossier:"./assets/bosses/global_captive_t1_dossier.webp",pos:"50% 20%"}],["蜕化的残响",{cn:"蜕化的残响",en:"The Cocooned Lament",version:"3.2",edition:"Witness's Edition",editionTagEn:"v3.2 Anomaly Gallery",weakness:["mineral","beast"],tags:["精神创伤","额外行动"],tagsEn:["Mass DMG","Extra Action"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/The_Cocooned_Lament_(Enemy)",thumb:"./assets/bosses/v3a2_boss1.webp",hero:"./assets/bosses/v3a2_boss1.webp",dossier:"./assets/bosses/global_cocooned_lament_dossier.webp",pos:"50% 30%"}],["信仰的移位",{cn:"信仰的移位",en:"Distortion of Faith",version:"3.2",edition:"Witness's Edition",editionTagEn:"v3.2 Anomaly Gallery",weakness:["spirit","intellect"],tags:["群体伤害","主动减益"],tagsEn:["Mass DMG","Debuff Incantation"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Distortion_of_Faith_(Enemy)",thumb:"./assets/bosses/v3a2_boss3.webp",hero:"./assets/bosses/v3a2_boss3.webp",dossier:"./assets/bosses/global_distortion_of_faith_t1_dossier.webp",pos:"50% 24%"}]]),Ss=new Map;for(let[e,t]of Yt.entries())if(t.en){let s=t.en.toLowerCase();Ss.has(s)||Ss.set(s,t.cn||e)}var En=["Ⅰ","Ⅱ","Ⅲ","Ⅳ","Ⅴ","Ⅵ","Ⅶ","Ⅷ","Ⅸ","Ⅹ","Ⅺ","Ⅻ","ⅩⅢ","ⅩⅣ","ⅩⅤ","ⅩⅥ","ⅩⅦ","ⅩⅧ","ⅩⅨ","ⅩⅩ"];function Mt(e){let t=Number(e)-1;return t>=0&&t<En.length?En[t]:String(e??"")}function Fe(e,t="new"){let s=String(e??"").trim();if(Yt.has(s))return Yt.get(s);let n=Ss.get(s.toLowerCase());return n&&Yt.has(n)?Yt.get(n):{cn:s,en:t==="new"?"Collector's Edition Survey":"Anomaly Gallery Specimen",version:"",edition:t==="new"?"Collector's Edition":"Witness's Edition",editionTagEn:t==="new"?"Collector's Edition":"Anomaly Gallery",weakness:[],tags:[],tagsEn:[],wiki:t==="new"?gr:Ln,wikiEn:Pn,thumb:"",hero:"",pos:"50% 25%"}}function ks(e,t="new"){return Fe(e,t).en}function le(e,t=E()){let s=String(e??"").trim(),n=Fe(s);return t==="zh"?n.cn||s:n.en||s}function Cs(e,t="new",s=E()){let n=Fe(e,t);return s==="zh"?n.en:n.editionTagEn||(t==="new"?"Collector's Edition":"Anomaly Gallery")}function Rn(e,t=E()){let s=Fe(e);return t==="zh"?Array.isArray(s.tags)?s.tags:[]:Array.isArray(s.tagsEn)&&s.tagsEn.length?s.tagsEn:[]}function In(e,t="new",s=E()){let n=Fe(e,t);return s==="zh"?n.wiki||(t==="new"?yr:Ln):n.wikiEn||Pn}var Ct=[{stageNo:1,match:["薪血","bloodtithe","虔诚的追随者","devout follower","devout believer"],hero:"./assets/bosses/fb_devout_follower.webp",thumb:"./assets/bosses/fb_devout_follower.webp",pos:"50% 20%",wikiEn:"https://reverse1999.fandom.com/wiki/Focused_Flashback",wikiZh:"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",enemies:[{name:"虔诚的追随者",en:"Devout Follower",icon:"./assets/bosses/fb_devout_follower_icon.png",art:"./assets/bosses/fb_devout_follower.webp"}]},{stageNo:2,match:["中毒","启示","poison","inspiration","impromptu","失控的模型","共振回声石","runaway model","echo stone"],hero:"./assets/bosses/fb_runaway_model.webp",thumb:"./assets/bosses/fb_runaway_model.webp",pos:"50% 22%",wikiEn:"https://reverse1999.fandom.com/wiki/Focused_Flashback",wikiZh:"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",enemies:[{name:"失控的模型",en:"The Runaway Model",icon:"./assets/bosses/fb_runaway_model_icon.png",art:"./assets/bosses/fb_runaway_model.webp"},{name:"共振回声石",en:"Resonant Echo Stones",icon:"./assets/bosses/fb_echo_stones_icon.png",art:"./assets/bosses/fb_echo_stones.webp"}]},{stageNo:3,match:["洞知","额外行动","pursuit","extra action","charybdis","hippocampus"],hero:"./assets/bosses/fb_stage1.webp",thumb:"./assets/bosses/fb_stage1.webp",pos:"50% 22%",wikiEn:"https://reverse1999.fandom.com/wiki/Focused_Flashback",wikiZh:"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",enemies:[{name:"马头鱼尾兽",en:"Hippocampus",icon:"./assets/bosses/fb_hippocampus_icon.png",art:"./assets/bosses/fb_hippocampus.webp"},{name:"卡律布狄斯",en:"Charybdis",icon:"./assets/bosses/fb_charybdis_icon.png",art:"./assets/bosses/fb_stage1.webp"}]},{stageNo:2,match:["余辉","斯库拉","lingering glow","afterglow","scylla"],hero:"./assets/bosses/fb_stage2.webp",thumb:"./assets/bosses/fb_stage2.webp",pos:"50% 24%",wikiEn:"https://reverse1999.fandom.com/wiki/Focused_Flashback",wikiZh:"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",enemies:[{name:"斯库拉",en:"Scylla",icon:"./assets/bosses/fb_scylla_icon.png",art:"./assets/bosses/fb_scylla.webp"},{name:"野生斯库拉",en:"Wild Scylla",icon:"./assets/bosses/fb_wild_scylla_icon.png",art:"./assets/bosses/fb_stage2.webp"}]},{stageNo:3,match:["术具","金毛羊","conduit","golden-fleeced","golden fleece","ram","eclipse bat"],hero:"./assets/bosses/fb_stage3.webp",thumb:"./assets/bosses/fb_stage3.webp",pos:"50% 20%",wikiEn:"https://reverse1999.fandom.com/wiki/Focused_Flashback",wikiZh:"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",enemies:[{name:"金毛羊",en:"Golden-Fleeced Ram",icon:"./assets/bosses/fb_golden_fleece_icon.png",art:"./assets/bosses/fb_stage3.webp"}]}];function Ia(e){if(e==null)return Ct[0];if(typeof e=="number")return Ct.find(c=>c.stageNo===e)||Ct[0];let s=(typeof e=="string"?e:String(e.name||"")).toLowerCase(),n=Ct.find(c=>c.match.some(l=>s.includes(l)));if(n)return n;let o=Number(typeof e=="object"?e.stage_no||e.stageNo:e);return Ct.find(c=>c.stageNo===o)||Ct[0]}function Tt(e){return`./assets/uttu/bg_pz00${Math.min(6,Math.max(2,Number(e)||6))}.webp`}var An=[{minScore:5e4,grade:"C",subGrade:"C",tier:"c",tagEn:"",tagZh:"",labelEn:"C",labelZh:"C",imgEn:"./assets/grades/global_c.webp",imgZh:"./assets/grades/c4.webp"},{minScore:15e4,grade:"B",subGrade:"B",tier:"b",tagEn:"",tagZh:"",labelEn:"B",labelZh:"B",imgEn:"./assets/grades/global_b.webp",imgZh:"./assets/grades/b4.webp"},{minScore:3e5,grade:"A",subGrade:"A",tier:"a",tagEn:"",tagZh:"",labelEn:"A",labelZh:"A",imgEn:"./assets/grades/global_a.webp",imgZh:"./assets/grades/a4.webp"},{minScore:5e5,grade:"S",subGrade:"S",tier:"s",tagEn:"",tagZh:"",labelEn:"S",labelZh:"S",imgEn:"./assets/grades/global_s.webp",imgZh:"./assets/grades/s_v4.webp"},{minScore:8e5,grade:"SS",subGrade:"SS",tier:"ss",tagEn:"",tagZh:"",labelEn:"SS",labelZh:"SS",imgEn:"./assets/grades/global_ss.webp",imgZh:"./assets/grades/ss_v4.webp"},{minScore:125e4,grade:"SSS",subGrade:"SSS I",tier:"sss",tagEn:"",tagZh:"",labelEn:"SSS I",labelZh:"SSS Ⅰ",imgEn:"./assets/grades/global_sss1.webp",imgZh:"./assets/grades/sss_prism.webp"},{minScore:25e5,grade:"SSS",subGrade:"SSS II",tier:"sss",tagEn:"",tagZh:"",labelEn:"SSS II",labelZh:"SSS Ⅱ",imgEn:"./assets/grades/global_sss2.webp",imgZh:"./assets/grades/sss_prism.webp"},{minScore:5e6,grade:"SSS",subGrade:"SSS III",tier:"sss",tagEn:"",tagZh:"",labelEn:"SSS III",labelZh:"SSS Ⅲ",imgEn:"./assets/grades/global_sss3.webp",imgZh:"./assets/grades/sss_prism.webp"},{minScore:1e7,grade:"SSS",subGrade:"SSS IV",tier:"sss",tagEn:"",tagZh:"",labelEn:"SSS IV",labelZh:"SSS Ⅳ",imgEn:"./assets/grades/global_sss4.webp",imgZh:"./assets/grades/global_sss4.webp"},{minScore:1e8,grade:"SSS",subGrade:"SSS IV",tier:"mythic",tagEn:"100M+",tagZh:"破亿",labelEn:"SSS IV · 100M+ Mythic",labelZh:"SSS Ⅳ · 破亿",imgEn:"./assets/grades/global_sss4.webp",imgZh:"./assets/grades/sss_prism.webp"}];function Ba(e,t=E()){let s=typeof e=="bigint"?e:BigInt(Math.max(0,Math.trunc(Number(String(e||0).replace(/,/g,""))||0))),n=t!=="zh";for(let o=An.length-1;o>=0;o--){let c=An[o];if(s>=BigInt(c.minScore))return{grade:c.grade,subGrade:c.subGrade,tier:c.tier,tag:n?c.tagEn:c.tagZh,img:n?c.imgEn:c.imgZh}}return{grade:"—",subGrade:"—",tier:"none",tag:"",img:""}}function Fa(e){switch(e){case"beast":return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17L9 6l3 5 3-5 4 11-7 3-7-3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="14" r="1.6" fill="currentColor"/></svg>';case"plant":return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V8m0 0C12 5 15.5 4 18 5c0 3.5-2.5 6-6 6m0-3C12 5 8.5 4 6 5c0 3.5 2.5 6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';case"star":return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.1 6.4L20.5 12l-6.4 2.1L12 20.5l-2.1-6.4L3.5 12l6.4-2.1L12 3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';case"mineral":return'<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,3 19.5,9.5 16.5,20 7.5,20 4.5,9.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 3v17M4.5 9.5h15" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.65"/></svg>';case"spirit":return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 4.5a7.5 7.5 0 1 0 4 13.8A6.2 6.2 0 0 1 15.5 4.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="16.5" cy="9" r="1.4" fill="currentColor"/></svg>';case"intellect":return'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="1.6"/><polygon points="12,6 17,15 7,15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>';default:return'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2.5 2"/><path d="M12 7v10M7 12h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'}}function Bn(){return`<svg class="slot-insight-svg" viewBox="0 0 40 34" aria-hidden="true">
    <polygon points="16,4 28,26 4,26" fill="none" stroke="currentColor" stroke-width="1.4" />
    <polygon points="24,9 35,28 13,28" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.72" />
  </svg>`}function tt(e){let t=String(e??"").trim();if(!t)return"IX";if(/^(?:impromptu|即兴咒语)/i.test(t))return"IMP";if(/^[A-Za-z0-9]{1,3}$/.test(t))return t.toUpperCase();let s=t.match(/^[A-Za-z0-9]+/);return s&&s[0].length<=3?s[0].toUpperCase():Array.from(t).slice(0,2).join("")}var Na={dps:{en:"DPS",zh:"主C输出"},"sub-dps":{en:"Sub-DPS",zh:"副C输出"},support:{en:"Support",zh:"辅助增伤"},sustain:{en:"Sustain",zh:"生存保障"},shield:{en:"Shield",zh:"护盾"},heal:{en:"Heal",zh:"治疗"},"extra-action":{en:"Extra Action",zh:"额外行动"},pursuit:{en:"Pursuit",zh:"洞知追击"},ultimate:{en:"Ultimate",zh:"至终仪式"},impromptu:{en:"Impromptu Incantation",zh:"即兴咒语"},burn:{en:"Burn",zh:"燃烧"},poison:{en:"Poison",zh:"中毒"},bloodtithe:{en:"Bloodtithe",zh:"薪血"},dynamo:{en:"Dynamo",zh:"电能"},"lingering-glow":{en:"Lingering Glow",zh:"余辉"},conduit:{en:"Conduit",zh:"术具"},"rank-up":{en:"Rank Up",zh:"升阶"},debuff:{en:"Debuff",zh:"减益削弱"},control:{en:"Control",zh:"控制"},counter:{en:"Counter / Riposte",zh:"反制 / 反击"}},Fn={槲寄生:{dmg:"mental",roles:["dps","control","support","rank-up"],euphoria:!0,version:"1.0"},红弩箭:{dmg:"reality",roles:["dps","extra-action","ultimate"],euphoria:!0,version:"1.0"},"尼克·波顿":{dmg:"mental",roles:["support","sustain"],euphoria:!1,version:"1.0"},小春雀儿:{dmg:"reality",roles:["dps","debuff"],euphoria:!1,version:"1.0"},未锈铠:{dmg:"reality",roles:["dps","ultimate"],euphoria:!0,version:"1.0"},苏芙比:{dmg:"reality",roles:["heal","sustain","poison"],euphoria:!0,version:"1.0"},X:{dmg:"reality",roles:["sub-dps","control","debuff"],euphoria:!1,version:"1.0"},玛丽莲:{dmg:"reality",roles:["dps","control"],euphoria:!1,version:"1.0"},弄臣:{dmg:"mental",roles:["sustain","counter"],euphoria:!1,version:"1.0"},冬:{dmg:"mental",roles:["support","control"],euphoria:!1,version:"1.0"},芭妮芭妮:{dmg:"reality",roles:["heal","sustain"],euphoria:!1,version:"1.0"},狼群:{dmg:"mental",roles:["dps","sustain"],euphoria:!1,version:"1.0"},婴儿蓝:{dmg:"mental",roles:["debuff","control"],euphoria:!1,version:"1.0"},夏利:{dmg:"mental",roles:["dps","sub-dps"],euphoria:!1,version:"1.0"},雾行者:{dmg:"reality",roles:["support","sustain"],euphoria:!1,version:"1.0"},柏林以东:{dmg:"reality",roles:["debuff","sub-dps","control","ultimate"],euphoria:!0,version:"1.0"},帕米埃:{dmg:"mental",roles:["sub-dps","heal"],euphoria:!1,version:"1.0"},十四行诗:{dmg:"reality",roles:["support","control","sub-dps"],euphoria:!1,version:"1.0"},气球派对:{dmg:"reality",roles:["heal","sustain","counter"],euphoria:!1,version:"1.0"},星锑:{dmg:"mental",roles:["sub-dps","support","impromptu","conduit"],euphoria:!0,version:"1.0"},红斗篷:{dmg:"reality",roles:["dps"],euphoria:!1,version:"1.0"},无线电小姐:{dmg:"mental",roles:["control","debuff"],euphoria:!1,version:"1.0"},APPLe:{dmg:"mental",roles:["sub-dps","heal"],euphoria:!1,version:"1.0"},拉拉泉:{dmg:"mental",roles:["heal","sustain"],euphoria:!1,version:"1.0"},铅玻璃:{dmg:"reality",roles:["support","sustain"],euphoria:!1,version:"1.0"},百夫长:{dmg:"reality",roles:["dps","ultimate"],euphoria:!0,version:"1.0"},TTT:{dmg:"mental",roles:["sub-dps","debuff"],euphoria:!1,version:"1.0"},星之眼:{dmg:"reality",roles:["sub-dps","control","counter"],euphoria:!1,version:"1.0"},莉拉妮:{dmg:"reality",roles:["support","sub-dps"],euphoria:!1,version:"1.0"},"约翰·提托":{dmg:"reality",roles:["shield","support"],euphoria:!1,version:"1.0"},讣告人:{dmg:"mental",roles:["support","sustain"],euphoria:!1,version:"1.0"},五色月:{dmg:"mental",roles:["sub-dps","control"],euphoria:!1,version:"1.0"},泥鯭的士:{dmg:"reality",roles:["support","rank-up","impromptu","control"],euphoria:!0,version:"1.0"},"丽莎&路易斯":{dmg:"mental",roles:["support","control"],euphoria:!1,version:"1.0"},玛蒂尔达:{dmg:"mental",roles:["sub-dps","impromptu","lingering-glow"],euphoria:!0,version:"1.0"},爱宠:{dmg:"reality",roles:["sub-dps","poison"],euphoria:!1,version:"1.0"},坦南特:{dmg:"reality",roles:["shield","sustain","debuff"],euphoria:!0,version:"1.0"},莫桑女士:{dmg:"reality",roles:["shield","control"],euphoria:!1,version:"1.0"},贝蒂:{dmg:"reality",roles:["shield","support"],euphoria:!1,version:"1.0"},吵闹鬼:{dmg:"mental",roles:["sustain","support"],euphoria:!1,version:"1.0"},兔毛手袋:{dmg:"mental",roles:["heal","sustain","debuff","control"],euphoria:!0,version:"1.0"},远旅:{dmg:"mental",roles:["sub-dps","control","counter","impromptu"],euphoria:!0,version:"1.0"},喀嚓喀嚓:{dmg:"mental",roles:["sub-dps","debuff"],euphoria:!1,version:"1.0"},哒哒达利:{dmg:"mental",roles:["support"],euphoria:!1,version:"1.0"},温妮弗雷德:{dmg:"reality",roles:["dps","bloodtithe","ultimate"],euphoria:!0,version:"1.0"},新巴别塔:{dmg:"reality",roles:["shield","sustain","counter"],euphoria:!0,version:"1.0"},洋葱头:{dmg:"reality",roles:["sub-dps"],euphoria:!1,version:"1.0"},斯普特尼克:{dmg:"mental",roles:["sustain","counter","control"],euphoria:!1,version:"1.0"},小梅斯梅尔:{dmg:"mental",roles:["sub-dps","control"],euphoria:!1,version:"1.0"},埃里克:{dmg:"reality",roles:["sub-dps","debuff"],euphoria:!1,version:"1.0"},门:{dmg:"reality",roles:["support","shield"],euphoria:!1,version:"1.0"},梅兰妮:{dmg:"mental",roles:["dps","ultimate"],euphoria:!0,version:"1.1"},皮克勒斯:{dmg:"mental",roles:["support","sub-dps","extra-action"],euphoria:!0,version:"1.1"},挖掘艺术:{dmg:"mental",roles:["control","shield","debuff"],euphoria:!1,version:"1.1"},牙仙:{dmg:"mental",roles:["heal","sustain","debuff","impromptu"],euphoria:!0,version:"1.2"},洁西卡:{dmg:"reality",roles:["dps","poison"],euphoria:!0,version:"1.2"},金蜜儿:{dmg:"reality",roles:["dps"],euphoria:!1,version:"1.2"},恐怖通:{dmg:"mental",roles:["sub-dps","debuff"],euphoria:!1,version:"1.2"},伽菈波那:{dmg:"mental",roles:["dps","extra-action"],euphoria:!0,version:"1.3"},坎吉拉:{dmg:"mental",roles:["sub-dps","poison","debuff"],euphoria:!1,version:"1.3"},鬃毛沙砾:{dmg:"reality",roles:["support","debuff","ultimate"],euphoria:!0,version:"1.3"},37:{dmg:"mental",roles:["sub-dps","extra-action","pursuit"],euphoria:!0,version:"1.4"},6:{dmg:"mental",roles:["support","debuff","sustain"],euphoria:!0,version:"1.4"},可燃点:{dmg:"reality",roles:["dps","burn","lingering-glow"],euphoria:!0,version:"1.5"},和平乌鲁:{dmg:"mental",roles:["support","burn"],euphoria:!1,version:"1.5"},爱兹拉:{dmg:"mental",roles:["shield","sustain","bloodtithe","dynamo"],euphoria:!0,version:"1.5"},沙丝绒:{dmg:"reality",roles:["support","sub-dps","counter"],euphoria:!1,version:"1.5"},曲娘:{dmg:"reality",roles:["dps","extra-action"],euphoria:!0,version:"1.6"},小叶尼塞:{dmg:"mental",roles:["heal","shield","sustain"],euphoria:!1,version:"1.6"},葛天:{dmg:"reality",roles:["support","debuff","ultimate"],euphoria:!0,version:"1.6"},伊索尔德:{dmg:"reality",roles:["support","sub-dps","burn","lingering-glow"],euphoria:!0,version:"1.7"},马库斯:{dmg:"mental",roles:["dps","rank-up"],euphoria:!0,version:"1.7"},维拉:{dmg:"mental",roles:["heal","support","sustain","rank-up"],euphoria:!0,version:"1.8"},阿夫西维:{dmg:"mental",roles:["support","heal"],euphoria:!1,version:"1.8"},北方哨歌:{dmg:"mental",roles:["dps","extra-action"],euphoria:!0,version:"1.8"},塞梅尔维斯:{dmg:"reality",roles:["support","sub-dps","bloodtithe"],euphoria:!0,version:"1.9"},露西:{dmg:"reality",roles:["dps","extra-action","dynamo"],euphoria:!0,version:"1.9"},罗蕾莱:{dmg:"mental",roles:["support","sub-dps"],euphoria:!1,version:"1.9"},卡卡尼亚:{dmg:"mental",roles:["sustain","support","sub-dps"],euphoria:!1,version:"1.9"},J:{dmg:"reality",roles:["shield","counter","burn","sustain"],euphoria:!0,version:"2.0"},先驱者:{dmg:"mental",roles:["shield","support"],euphoria:!1,version:"2.0"},环状水星:{dmg:"mental",roles:["support","rank-up"],euphoria:!0,version:"2.0"},蓝手帕:{dmg:"mental",roles:["support","debuff","poison"],euphoria:!0,version:"2.1"},数羊羔:{dmg:"mental",roles:["shield","heal","sustain"],euphoria:!1,version:"2.1"},阿尔古斯:{dmg:"reality",roles:["sub-dps","debuff","rank-up"],euphoria:!0,version:"2.1"},天使娜娜:{dmg:"mental",roles:["dps","extra-action","ultimate","control"],euphoria:!0,version:"2.2"},邓肯先生:{dmg:"reality",roles:["sub-dps","counter"],euphoria:!1,version:"2.2"},白朗姆:{dmg:"reality",roles:["control","support"],euphoria:!1,version:"2.2"},洛佩拉:{dmg:"reality",roles:["support","burn","extra-action","heal"],euphoria:!0,version:"2.2"},笃笃骨:{dmg:"mental",roles:["dps","poison"],euphoria:!0,version:"2.3"},纸信圈儿:{dmg:"reality",roles:["support","sub-dps","extra-action"],euphoria:!1,version:"2.3"},宽檐帽:{dmg:"mental",roles:["support","extra-action"],euphoria:!1,version:"2.3"},芭卡洛儿:{dmg:"mental",roles:["dps","impromptu","support"],euphoria:!1,version:"2.4"},图图石子:{dmg:"mental",roles:["heal","sustain","extra-action","support"],euphoria:!1,version:"2.4"},梁月:{dmg:"reality",roles:["dps","extra-action"],euphoria:!0,version:"2.5"},空脑袋:{dmg:"mental",roles:["heal","sustain","support"],euphoria:!1,version:"2.5"},菲林士多:{dmg:"mental",roles:["dps","ultimate","extra-action"],euphoria:!0,version:"2.5"},虚构集:{dmg:"reality",roles:["dps","ultimate"],euphoria:!0,version:"2.6"},阿莱夫:{dmg:"mental",roles:["support","impromptu","sub-dps"],euphoria:!1,version:"2.6"},冷周六:{dmg:"mental",roles:["dps","ultimate","control"],euphoria:!0,version:"2.7"},命名日:{dmg:"mental",roles:["support","sub-dps","ultimate"],euphoria:!1,version:"2.7"},库珀花环:{dmg:"mental",roles:["shield","sustain","support","impromptu"],euphoria:!1,version:"2.7"},诺谛卡:{dmg:"reality",roles:["dps","bloodtithe"],euphoria:!0,version:"2.8"},乌尔里希:{dmg:"reality",roles:["support","sub-dps","dynamo","extra-action"],euphoria:!0,version:"2.8"},嚼嚼松果:{dmg:"reality",roles:["dps","ultimate"],euphoria:!1,version:"2.8"},莫莉德尔:{dmg:"reality",roles:["support","ultimate","counter"],euphoria:!0,version:"2.8"},玛丽安娜:{dmg:"reality",roles:["sub-dps","support","bloodtithe"],euphoria:!1,version:"3.0"},卡戎:{dmg:"mental",roles:["support","dynamo","extra-action"],euphoria:!1,version:"3.0"},"艾吉奥·奥迪托雷":{dmg:"reality",roles:["dps","extra-action","poison","counter"],euphoria:!1,version:"S01"},卡珊德拉:{dmg:"reality",roles:["sub-dps","support","extra-action","ultimate"],euphoria:!1,version:"S01"},阿利克西欧斯:{dmg:"reality",roles:["dps","ultimate"],euphoria:!1,version:"S01"},野树莓:{dmg:"reality",roles:["heal","sustain","support","bloodtithe"],euphoria:!1,version:"3.1"},告死鸟:{dmg:"mental",roles:["dps","dynamo","extra-action"],euphoria:!1,version:"3.1"},贝丽尔:{dmg:"mental",roles:["dps","lingering-glow","extra-action","rank-up"],euphoria:!1,version:"3.2"},灰调蓝:{dmg:"mental",roles:["dps","dynamo","extra-action"],euphoria:!1,version:"3.2"},玛尔纱:{dmg:"reality",roles:["shield","sustain","support","lingering-glow"],euphoria:!1,version:"3.3"},伊戈尔:{dmg:"reality",roles:["dps","ultimate","extra-action"],euphoria:!1,version:"3.3"},鹭鸶剪:{dmg:"reality",roles:["dps","impromptu"],euphoria:!1,version:"3.4"},芦草结:{dmg:"mental",roles:["support"],euphoria:!1,version:"3.4"},程和光:{dmg:"reality",roles:["sub-dps","support","extra-action"],euphoria:!1,version:"3.4"},洛伦兹蝴蝶:{dmg:"mental",roles:["support","sub-dps","lingering-glow"],euphoria:!1,version:"3.5"},"《湖边的女人》":{dmg:"mental",roles:["sub-dps","support"],euphoria:!1,version:"3.5"},拉莫纳:{dmg:"mental",roles:["dps","poison"],euphoria:!1,version:"3.5"},哑谜:{dmg:"reality",roles:["shield","sustain","support","dynamo"],euphoria:!1,version:"3.6"},小瑞安侬:{dmg:"mental",roles:["support","sustain"],euphoria:!1,version:"3.7"},珐琅眼:{dmg:"reality",roles:["dps","conduit","support"],euphoria:!1,version:"3.7"},银装小春雀儿:{dmg:"reality",roles:["sub-dps","support","ultimate","extra-action"],euphoria:!1,version:"3.7"},无名者:{dmg:"mental",roles:["dps","ultimate"],euphoria:!1,version:"3.7"},回声谣:{dmg:"reality",roles:["heal","sustain","support","conduit"],euphoria:!1,version:"3.8"},奠基石:{dmg:"reality",roles:["dps","counter","shield"],euphoria:!1,version:"3.8"},双生舞伶:{dmg:"reality",roles:["dps","conduit"],euphoria:!1,version:"S02"},诺拉:{dmg:"reality",roles:["support","sub-dps"],euphoria:!1,version:"S02"},赫多涅:{dmg:"reality",roles:["support","sub-dps","conduit"],euphoria:!1,version:"3.9"},纳西索斯:{dmg:"mental",roles:["heal","sustain","support","ultimate"],euphoria:!1,version:"3.9"},狩勋女巫红弩箭:{dmg:"reality",roles:["dps","pursuit","extra-action"],euphoria:!1,version:"4.0"},格林杜尔:{dmg:"reality",roles:["sub-dps","support","extra-action"],euphoria:!1,version:"4.0"},德雷克:{dmg:"mental",roles:["sub-dps","support","lingering-glow"],euphoria:!1,version:"4.0"},佩施塔:{dmg:"reality",roles:["heal","sustain","support","pursuit"],euphoria:!1,version:"4.1"},伊芙琳:{dmg:"reality",roles:["dps","ultimate"],euphoria:!1,version:"4.1"},爱丝琳:{dmg:"reality",roles:["support","bloodtithe"],euphoria:!1,version:"4.2"},波泽蒂:{dmg:"reality",roles:["dps","bloodtithe"],euphoria:!1,version:"4.2"}};function Mn(e,t){return e==="mental"?t==="zh"?"精神创伤":"Mental DMG":t==="zh"?"现实创伤":"Reality DMG"}function Tn(e,t){return(e||[]).map(s=>{let n=Na[s];return n?t==="zh"?n.zh:n.en:s})}function Nn(e,t=E()){let s="https://uttu.merui.net/profiles",n=ae(e);if(n){let c=Fn[n.name]||{dmg:"reality",roles:["dps"],euphoria:!1,version:""},l=t==="zh"?n.name:n.en||n.name,p=t==="zh"?`https://res1999.huijiwiki.com/wiki/${encodeURIComponent(n.name)}`:`https://reverse1999.fandom.com/wiki/${encodeURIComponent(String(n.en||n.name).replace(/ /g,"_"))}`;return{...n,cn:n.name,en:n.en,displayName:l,dmg:c.dmg,dmgLabel:Mn(c.dmg,t),roles:[...c.roles],roleLabels:Tn(c.roles,t),euphoria:!!c.euphoria,version:c.version,wikiUrl:p,uttuUrl:s}}let o=ft(e);if(o){let c=["impromptu","dps"],l=t==="zh"?o.cn:o.en,p=t==="zh"?"https://res1999.huijiwiki.com/wiki/%E5%8D%B3%E5%85%B4%E5%92%92%E8%AF%AD":"https://reverse1999.fandom.com/wiki/Impromptu_Incantation";return{id:null,name:o.cn,cn:o.cn,en:o.en,aff:o.aff||"unknown",star:6,portrait:"",displayName:l,dmg:"mental",dmgLabel:Mn("mental",t),roles:c,roleLabels:Tn(c,t),euphoria:!1,version:"2.4",wikiUrl:p,uttuUrl:s}}return null}var xn=["impromptu","bloodtithe","dynamo","lingering-glow","conduit","pursuit","poison","burn","rank-up","extra-action","ultimate","counter","shield"],vr=new Map([["impromptu",1.35],["bloodtithe",1.35],["dynamo",1.35],["lingering-glow",1.35],["conduit",1.35],["pursuit",1.35],["poison",1.3],["burn",1.25],["rank-up",1.25],["extra-action",1],["ultimate",1],["counter",1.05],["shield",.85]]);function zn(e,t="",s=E()){let n=We(e,t),o=new Map,c=new Map,l=($,g)=>{let v=vr.get($);v&&o.set($,(o.get($)||0)+g*v)},p=($,g,v)=>{if(!$)return;let S=Fn[$.name];if(S?.roles)for(let M of S.roles)l(M,g);v&&$.aff&&$.aff!=="unknown"&&c.set($.aff,(c.get($.aff)||0)+1)},u=new Set;for(let $ of n)if($.type==="char"&&$.char)u.add($.char.id),p($.char,1.5,!0);else if($.type==="archetype"&&$.special)l("impromptu",3.5),$.special.aff&&$.special.aff!=="unknown"&&c.set($.special.aff,(c.get($.special.aff)||0)+1);else if($.type==="flex"&&Array.isArray($.chars)&&$.chars.length){let g=.9/$.chars.length;for(let S of $.chars)p(S,g,!1);let v=new Set($.chars.map(S=>S.aff).filter(S=>S&&S!=="unknown"));if(v.size===1){let S=[...v][0];c.set(S,(c.get(S)||0)+1)}}let m=String(t??"").trim();if(m){let $=m.split(/[/／+、,，]/).map(g=>g.trim()).filter(Boolean);for(let g of $){let v=ft(g);if(v){l("impromptu",3.5),c.size===0&&v.aff&&v.aff!=="unknown"&&c.set(v.aff,(c.get(v.aff)||0)+1);continue}let S=ae(g);S&&p(S,1.8,!u.has(S.id)&&c.size===0)}}let f=[...o.entries()].filter(([,$])=>$>=1.2).sort(($,g)=>Math.abs(g[1]-$[1])>.05?g[1]-$[1]:xn.indexOf($[0])-xn.indexOf(g[0])),d=[];for(let[$,g]of f){if(d.length>=2||d.length===1&&g<f[0][1]*.45)break;$==="shield"&&d.length>=1&&!d.includes("counter")||d.push($)}let b=d.map($=>{let g=Na[$];return{key:$,label:g?s==="zh"?g.zh:g.en:$}}),h=[...c.entries()].sort(($,g)=>g[1]-$[1]).map(([$,g])=>{let v=$e[$]||$e.unknown;return{aff:$,label:s==="zh"?v.label:v.enLabel,count:g}});return{archetypes:b,afflatusCounts:h}}var ea={en:new Map,zh:new Map},On=new Map,ta={en:[],zh:[]},As=new Map,Ms=[];function za(e){return String(e||E()).trim().toLowerCase().startsWith("en")?"en":"zh"}function Hn(e,t,s,n){let o=za(e);if(t&&typeof t=="object"){let c=ea[o];c.clear();for(let[l,p]of Object.entries(t))c.set(l,p),As.set(l,p);if(c.has("生命的饥馑")&&!c.has("生命的饥谨")){let l=c.get("生命的饥馑");c.set("生命的饥谨",l),As.set("生命的饥谨",l)}}if(s&&typeof s=="object")for(let[c,l]of Object.entries(s))On.set(String(c).toLowerCase(),l);Array.isArray(n)&&(ta[o]=n,Ms.length=0,Ms.push(...n))}function $r(e){if(ea[e].size)return ea[e];let t=e==="en"?"zh":"en";return ea[t].size?ea[t]:As}function Sr(e){if(ta[e].length)return ta[e];let t=e==="en"?"zh":"en";return ta[t].length?ta[t]:Ms}function Gn(e,t){let s=String(e??"").trim();if(!s)return null;let n=$r(t),o=n.get(s);if(!o){let c=On.get(s.toLowerCase());c&&(o=n.get(c))}return o||null}function Kn(e,t=E()){let s=za(t),n=Gn(e,s);return n?{turns:n.turns,nameEn:n.nameEn,modeTag:n.modeTag||"",battlefield:n.battlefield||"",favoredText:n.favoredText||"",envRules:n.envRules||[],passives:n.passives||[],counterTips:n.counterTips||[],thresholds:n.thresholds||[]}:null}function Ts(e,t,s=E()){let n=za(s),c=Gn(e,n)?.thresholds||null;if(!Array.isArray(c)||c.length===0)return{currentStage:0,roman:"",scoreLabel:"",desc:"",nextStage:null,thresholds:[]};let l=Number(typeof t=="string"?t.replace(/,/g,"").trim():t),p=Number.isFinite(l)?l:0,u=0,m=c.map((b,h)=>{let $=Number(b.minScore)||0,g=p>=$;return g&&(u=h+1),{stage:h+1,roman:b.roman||"",minScore:$,score:b.score,scoreLabel:b.score,desc:b.desc,reached:g}}),f=u>0?m[u-1]:null,d=u<m.length?m[u]:null;return{currentStage:u,roman:f?f.roman:"",scoreLabel:f?f.scoreLabel:"",desc:f?f.desc:"",nextStage:d?{roman:d.roman,minScore:d.minScore,scoreLabel:d.scoreLabel,desc:d.desc}:null,thresholds:m}}function Es(e){return e?{stageNo:e.stageNo,code:e.code,name:e.name||e.nameCn||e.nameEn||"",modeTag:e.modeTag||"",enemies:e.enemies||"",envRules:e.envRules||[],passives:e.passives||[],counterTips:e.counterTips||[]}:null}function Un(e,t=E()){if(e==null)return null;let s=za(t),n=Sr(s);if(typeof e=="number"){let m=n.find(f=>f.stageNo===e)||null;return Es(m)}let c=(typeof e=="string"?e:String(e.name||"")).toLowerCase(),l=n.find(m=>(m.match||[]).some(f=>c.includes(String(f).toLowerCase())));if(l)return Es(l);let p=Number(typeof e=="object"?e.stage_no||e.stageNo:e),u=n.find(m=>m.stageNo===p)||null;return Es(u)}var xs=[{key:"全部",zh:"全部",en:"All",shortEn:"All"},{key:"攻击",zh:"攻击",en:"ATK",shortEn:"ATK",wikiTagId:"1"},{key:"暴击",zh:"暴击",en:"Critical",shortEn:"Crit",wikiTagId:"2"},{key:"辅助",zh:"辅助",en:"Support",shortEn:"Support",wikiTagId:"5"},{key:"生存",zh:"生存",en:"Survival",shortEn:"Survival",wikiTagId:"4"},{key:"治疗",zh:"治疗",en:"Heal",shortEn:"Healing",wikiTagId:"3"}],aa=new Map;for(let e of xs)aa.set(e.key,e),aa.set(e.en.toLowerCase(),e),aa.set(e.shortEn.toLowerCase(),e);var Vn={攻击力:"ATK",生命值:"HP",暴击率:"Critical Rate",暴击创伤:"Critical DMG",创伤加成:"DMG Bonus",受创减免:"DMG Taken Reduction",受创回复:"DMG Heal",术法威力:"Incantation Might",仪式威力:"Ultimate Might",治疗率:"Healing Done",现实防御:"Reality DEF",精神防御:"Mental DEF"},bt=[{id:"1583",name:"柔软的誓言",en:"A Sapling's Resolve",star:6,version:"4.2",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1582",name:"食梦者之梦",en:"The Dream-Eater's Dream",star:6,version:"4.2",stat:"暴击创伤",statEn:"Critical DMG",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1581",name:"可食用谜题",en:"An Edible Puzzle",star:6,version:"4.1",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1580",name:"纯洁的棺床",en:"The Coffin of Purity",star:6,version:"4.1",stat:"受创回复",statEn:"DMG Heal",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3200,rDef:160,mDef:160}},{id:"1579",name:"灵知当齐一",en:"Flows in All Things Alike",star:6,version:"4.0",stat:"攻击力",statEn:"ATK",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1578",name:"宿命之向背",en:"To Choose Against Fate",star:6,version:"4.0",stat:"暴击创伤",statEn:"Critical DMG",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1577",name:"立于风暴脊",en:"Atop the Tempest",star:6,version:"4.0",stat:"攻击力",statEn:"ATK",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1576",name:"拢于心潮间",en:"Tides Held Within",star:6,version:"3.9",stat:"攻击力",statEn:"ATK",tags:["治疗","辅助"],tagsEn:["Heal","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1575",name:"宣告以弦鸣",en:"Arrow of Verdict",star:6,version:"3.9",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:3200,rDef:150,mDef:150}},{id:"1574",name:"光影的栖所",en:"Where Light and Shadows Rest",star:6,version:"3.8",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2800,rDef:160,mDef:160}},{id:"1573",name:"光之外的梦",en:"A Dream Beyond Light",star:6,version:"3.8",stat:"攻击力",statEn:"ATK",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1572",name:"科学编舞法",en:"The Dance of Science",star:6,version:"s02",stat:"暴击创伤",statEn:"Critical DMG",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:3e3,rDef:160,mDef:140}},{id:"1571",name:"艺术原子能",en:"The Art of Atoms",star:6,version:"s02",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:3e3,rDef:140,mDef:160}},{id:"1570",name:"圣歌应缄默",en:"The Silent Anthem",star:6,version:"3.7",stat:"暴击创伤",statEn:"Critical DMG",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:3e3,rDef:160,mDef:140}},{id:"1569",name:"蜕至我为我",en:"Until I Am Me",star:6,version:"3.7",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:3e3,rDef:140,mDef:160}},{id:"1568",name:"昨日雨声轻",en:"The Soft Rain of Yesterday",star:6,version:"3.7",stat:"受创减免",statEn:"DMG Taken Reduction",tags:["辅助"],tagsEn:["Support"],stats60:{atk:390,hp:3e3,rDef:160,mDef:160}},{id:"1567",name:"解答的边界",en:"The Riddle's Limit",star:6,version:"3.6",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:3200,rDef:140,mDef:140}},{id:"1566",name:"世界多喧闹",en:"Drown Out the Hustle",star:6,version:"3.5",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:2800,rDef:140,mDef:160}},{id:"1565",name:"振翅一瞬间",en:"The Fluttering Moment",star:6,version:"3.5",stat:"暴击率",statEn:"Critical Rate",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:2800,rDef:160,mDef:140}},{id:"1564",name:"功名尘与土",en:"All Honor is but Dust",star:6,version:"3.4",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:2600,rDef:150,mDef:150}},{id:"1563",name:"天地一悠游",en:"Wayfarer of the Dao",star:6,version:"3.4",stat:"暴击创伤",statEn:"Critical DMG",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:390,hp:2800,rDef:150,mDef:150}},{id:"1562",name:"行至阿刻戎",en:"Across the Acheron",star:6,version:"3.3",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2800,rDef:150,mDef:150}},{id:"1561",name:"我心如赤焰",en:"Singleness of Heart",star:6,version:"3.3",stat:"暴击率",statEn:"Critical Rate",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1560",name:"无意识梦魇",en:"Shadows in the Subconscious",star:6,version:"3.2",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:370,hp:2600,rDef:160,mDef:160}},{id:"1559",name:"跃过命运线",en:"Her Willful Leap",star:6,version:"3.2",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1558",name:"千万次应验",en:"The Thousandfold Fate",star:6,version:"3.2",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:390,hp:2600,rDef:150,mDef:150}},{id:"1557",name:"生者的苦旅",en:"Bitter March of the Living",star:6,version:"3.1",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1556",name:"流浪即兴曲",en:"The Wandering Improviser",star:6,version:"3.1",stat:"生命值",statEn:"HP",tags:["治疗","生存","辅助"],tagsEn:["Heal","Survival","Support"],stats60:{atk:320,hp:3800,rDef:160,mDef:160}},{id:"1555",name:"汇入涓流中",en:"Into the Gentle Current",star:6,version:"s01",stat:"生命值",statEn:"HP",tags:["暴击","生存"],tagsEn:["Critical","Survival"],stats60:{atk:360,hp:3800,rDef:140,mDef:140}},{id:"1554",name:"向种子呢喃",en:"Buds Yet to Bloom",star:6,version:"3.0",stat:"暴击率",statEn:"Critical Rate",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1553",name:"归乡哀悼词",en:"Homecoming Lament",star:6,version:"3.0",stat:"生命值",statEn:"HP",tags:["暴击","生存"],tagsEn:["Critical","Survival"],stats60:{atk:360,hp:3800,rDef:140,mDef:140}},{id:"1552",name:"史诗的终点",en:"An Epic's End",star:6,version:"s01",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1551",name:"钟响于暮色",en:"As the Bell Tolls",star:6,version:"s01",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1550",name:"思维一激灵",en:"A Tingle of a Thought",star:6,version:"2.8",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1549",name:"家庭指导员",en:"Family Mentor",star:6,version:"2.8",stat:"生命值",statEn:"HP",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1548",name:"心音墓志铭",en:"Embrace the Past",star:6,version:"2.8",stat:"生命值",statEn:"HP",tags:["暴击","生存"],tagsEn:["Critical","Survival"],stats60:{atk:390,hp:4300,rDef:90,mDef:90}},{id:"1547",name:"春日轻步至",en:"Aurora After Winter",star:6,version:"2.7",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1546",name:"双焦点问答",en:"Never-Ending Q&A",star:6,version:"2.7",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2800,rDef:150,mDef:150}},{id:"1545",name:"脑室即囚室",en:"Mental Cage",star:6,version:"2.6",stat:"术法威力",statEn:"Incantation Might",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:2800,rDef:160,mDef:150}},{id:"1544",name:"最后的投掷",en:"The Final Roll",star:6,version:"2.6",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2800,rDef:150,mDef:160}},{id:"1543",name:"造梦的预演",en:"Rehearsal of Dreams",star:6,version:"2.5",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:2800,rDef:160,mDef:160}},{id:"1542",name:"收到请回答",en:"Ready on Call",star:6,version:"2.5",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:390,hp:2600,rDef:150,mDef:150}},{id:"1541",name:"惶然的贝壳",en:"Cracks in the Shell",star:6,version:"2.4",stat:"攻击力",statEn:"ATK",tags:["治疗","辅助"],tagsEn:["Heal","Support"],stats60:{atk:360,hp:2800,rDef:160,mDef:160}},{id:"1540",name:"离别变奏曲",en:"Addio Coda",star:6,version:"2.4",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2800,rDef:140,mDef:160}},{id:"1539",name:"秒针栖息地",en:"On the Hand of Time",star:6,version:"2.3",stat:"暴击创伤",statEn:"Critical DMG",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1538",name:"无韵律跳步",en:"Offbeat Strides",star:6,version:"2.3",stat:"攻击力",statEn:"ATK",tags:["攻击","生存"],tagsEn:["ATK","Survival"],stats60:{atk:360,hp:2800,rDef:160,mDef:160}},{id:"1537",name:"第三次信任",en:"The Third Commitment",star:6,version:"2.2",stat:"生命值",statEn:"HP",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:340,hp:2800,rDef:160,mDef:160}},{id:"1536",name:"非物质真情",en:"Transcendent Love",star:6,version:"2.2",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:390,hp:2600,rDef:150,mDef:150}},{id:"1535",name:"微渺的愿景",en:"Tiny Wish",star:6,version:"2.3",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:340,hp:3e3,rDef:160,mDef:160}},{id:"1534",name:"寻入夜深处",en:"Stray Off the Path",star:6,version:"2.1",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:150,mDef:150}},{id:"1533",name:"女佣看见了",en:"And the Maid Says",star:6,version:"2.1",stat:"暴击率",statEn:"Critical Rate",tags:["辅助","暴击"],tagsEn:["Support","Critical"],stats60:{atk:360,hp:2600,rDef:160,mDef:160}},{id:"1532",name:"漫行如泉流",en:"Starlight Wellspring",star:6,version:"2.0",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2200,rDef:150,mDef:170}},{id:"1531",name:"不可诉之轻",en:"The Unbearable Lightness",star:6,version:"2.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:370,hp:2200,rDef:170,mDef:160}},{id:"1530",name:"来自最深处",en:"From the Depths",star:6,version:"2.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击","生存"],tagsEn:["ATK","Survival"],stats60:{atk:380,hp:1600,rDef:180,mDef:190}},{id:"1529",name:"渐近的雨声",en:"Approaching Rain",star:6,version:"1.9",stat:"术法威力",statEn:"Incantation Might",tags:["生存"],tagsEn:["Survival"],stats60:{atk:340,hp:2800,rDef:190,mDef:150}},{id:"1528",name:"勇敢者赠言",en:"The Fighter's Best Wishes",star:6,version:"1.9",stat:"生命值",statEn:"HP",tags:["生存"],tagsEn:["Survival"],stats60:{atk:300,hp:2800,rDef:170,mDef:190}},{id:"1527",name:"行进的步音",en:"Steps Forward",star:6,version:"1.9",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:390,hp:2e3,rDef:160,mDef:160}},{id:"1526",name:"故尝试证明",en:"For Rehabilitation",star:6,version:"1.8",stat:"暴击率",statEn:"Critical Rate",tags:["暴击","攻击"],tagsEn:["Critical","ATK"],stats60:{atk:360,hp:2100,rDef:180,mDef:180}},{id:"1525",name:"黎明将到来",en:"Dawn Is Coming",star:6,version:"1.8",stat:"治疗率",statEn:"Healing Done",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:360,hp:2700,rDef:150,mDef:180}},{id:"1524",name:"另一个故事",en:"Another Story",star:6,version:"1.7",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2200,rDef:140,mDef:180}},{id:"1523",name:"敲响这窄门",en:"Knock on the Door",star:6,version:"1.7",stat:"暴击率",statEn:"Critical Rate",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:380,hp:2400,rDef:150,mDef:160}},{id:"1522",name:"此刻无新事",en:"Same Old Story",star:6,version:"1.6",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:370,hp:1900,rDef:160,mDef:170}},{id:"1521",name:"在四方城外",en:"Outside the City",star:6,version:"1.6",stat:"暴击率",statEn:"Critical Rate",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:370,hp:2400,rDef:170,mDef:160}},{id:"1515",name:"漫长悄悄话",en:"Long Night Talk",star:6,version:"1.5",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2e3,rDef:170,mDef:160}},{id:"1514",name:"请保持平衡",en:"Balance, Please",star:6,version:"1.4",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2200,rDef:170,mDef:170}},{id:"1513",name:"沉默与向往",en:"Silent and Adoring",star:6,version:"1.4",stat:"攻击力",statEn:"ATK",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:350,hp:2e3,rDef:170,mDef:170}},{id:"1512",name:"可度量之心",en:"The Carat of a Heart",star:6,version:"1.3",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:340,hp:2600,rDef:160,mDef:160}},{id:"1511",name:"在仙境之外",en:"Beyond Wonderland",star:6,version:"1.2",stat:"生命值",statEn:"HP",tags:["攻击","暴击","治疗"],tagsEn:["ATK","Critical","Heal"],stats60:{atk:350,hp:2600,rDef:150,mDef:160}},{id:"1510",name:"必要的记录",en:"His Bounden Duty",star:6,version:"1.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击","治疗"],tagsEn:["ATK","Heal"],stats60:{atk:410,hp:2e3,rDef:160,mDef:160}},{id:"1509",name:"大娱乐至上",en:"Luxurious Leisure",star:6,version:"1.1",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2200,rDef:170,mDef:170}},{id:"1508",name:"好奇心宝贝",en:"That Inquisitive Dear",star:6,version:"1.0",stat:"治疗率",statEn:"Healing Done",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:360,hp:2600,rDef:180,mDef:160}},{id:"1507",name:"掌声如雷鸣",en:"Thunderous Applause",star:6,version:"1.0",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:330,hp:2200,rDef:180,mDef:170}},{id:"1504",name:"夜色亵渎者",en:"Blasphemer of Night",star:6,version:"1.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:2200,rDef:180,mDef:180}},{id:"1503",name:"第二次生命",en:"Her Second Life",star:6,version:"1.0",stat:"攻击力",statEn:"ATK",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:350,hp:2800,rDef:120,mDef:220}},{id:"1502",name:"跳房子游戏",en:"Hopscotch",star:6,version:"1.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:370,hp:2200,rDef:150,mDef:200}},{id:"1501",name:"美丽新世界",en:"Brave New World",star:6,version:"1.0",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:370,hp:2200,rDef:200,mDef:150}},{id:"4104",name:"笑语欢声",en:"Laughter and Laughter",star:5,version:"1.0",stat:"受创减免",statEn:"DMG Taken Reduction",tags:["治疗","生存"],tagsEn:["Heal","Survival"],stats60:{atk:280,hp:2200,rDef:150,mDef:150}},{id:"4103",name:"自由的心",en:"A Free Heart",star:5,version:"1.0",stat:"生命值",statEn:"HP",tags:["生存"],tagsEn:["Survival"],stats60:{atk:260,hp:2200,rDef:160,mDef:160}},{id:"1454",name:"拾级所至",en:"Where the Stairs Lead",star:5,version:"4.2",stat:"攻击力",statEn:"ATK",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:340,hp:2200,rDef:120,mDef:120}},{id:"1453",name:"夜以继夜",en:"Night After Night",star:5,version:"4.2",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:260,hp:2800,rDef:140,mDef:140}},{id:"1452",name:"完满之路",en:"The Path to Perfection",star:5,version:"4.1",stat:"创伤加成",statEn:"DMG Bonus",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1451",name:"当下之喜",en:"Living in the Moment",star:5,version:"4.0",stat:"暴击率",statEn:"Critical Rate",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1450",name:"以饰真相",en:"Dressing Up the Truth",star:5,version:"3.9",stat:"攻击力",statEn:"ATK",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:1800,rDef:120,mDef:120}},{id:"1449",name:"暂别旧夜",en:"Farewell to the Old Night",star:5,version:"3.8",stat:"生命值",statEn:"HP",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2200,rDef:120,mDef:120}},{id:"1448",name:"成长阵痛",en:"Growing Pains",star:5,version:"3.7",stat:"攻击力",statEn:"ATK",tags:["辅助"],tagsEn:["Support"],stats60:{atk:360,hp:1800,rDef:120,mDef:120}},{id:"1447",name:"天助自助",en:"Luck Be a Lady",star:5,version:"3.5",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:1800,rDef:120,mDef:120}},{id:"1446",name:"无事听风",en:"The Wind's Listener",star:5,version:"3.4",stat:"创伤加成",statEn:"DMG Bonus",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1445",name:"世多别离",en:"Parting's Quiet Lament",star:5,version:"3.3",stat:"暴击创伤",statEn:"Critical DMG",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1444",name:"“倒影”所指",en:"In Their Figures",star:5,version:"3.2",stat:"创伤加成",statEn:"DMG Bonus",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1443",name:"碑文已逝",en:"Faded Epitaphs",star:5,version:"3.1",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1442",name:"偷天换日",en:"Substitutes and Simulacra",star:5,version:"3.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:260,hp:2600,rDef:140,mDef:140}},{id:"1441",name:"路边尘埃",en:"Dust on the Roadside",star:5,version:"2.8",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1440",name:"新旧歌谣",en:"Melodies Old and New",star:5,version:"2.7",stat:"生命值",statEn:"HP",tags:["治疗","辅助"],tagsEn:["Heal","Support"],stats60:{atk:260,hp:2600,rDef:150,mDef:150}},{id:"1439",name:"镜头注脚",en:"Off the Scene",star:5,version:"2.6",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:260,hp:2600,rDef:200,mDef:100}},{id:"1438",name:"惊魂拍档",en:"Your Friendly Exorcist",star:5,version:"2.5",stat:"攻击力",statEn:"ATK",tags:["辅助"],tagsEn:["Support"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1437",name:"纵情一曲",en:"Belt It Out",star:5,version:"2.4",stat:"攻击力",statEn:"ATK",tags:["辅助"],tagsEn:["Support"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1436",name:"迷途以外",en:"One with the Flow",star:5,version:"2.3",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:280,hp:2400,rDef:150,mDef:150}},{id:"1435",name:"留置心底",en:"The Severed and the Rest",star:5,version:"2.2",stat:"精神防御",statEn:"Mental DEF",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1434",name:"落于现象",en:"Falling for a Sweet Phenomenon",star:5,version:"2.2",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:360,hp:1900,rDef:120,mDef:120}},{id:"1433",name:"无人问津",en:"The Loner",star:5,version:"2.1",stat:"生命值",statEn:"HP",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:280,hp:2600,rDef:140,mDef:140}},{id:"1432",name:"绘声绘色",en:"Spinning Yarns",star:5,version:"2.1",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1431",name:"自食苦果",en:"You Deserve It",star:5,version:"2.0",stat:"治疗率",statEn:"Healing Done",tags:["攻击","治疗"],tagsEn:["ATK","Heal"],stats60:{atk:330,hp:1900,rDef:150,mDef:130}},{id:"1430",name:"黯然失色",en:"Her Mournful Face",star:5,version:"2.0",stat:"攻击力",statEn:"ATK",tags:["攻击","治疗"],tagsEn:["ATK","Heal"],stats60:{atk:360,hp:1900,rDef:130,mDef:120}},{id:"1429",name:"踽踽独行",en:"Going Along Alone",star:5,version:"1.9",stat:"攻击力",statEn:"ATK",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:320,hp:2100,rDef:140,mDef:130}},{id:"1428",name:"形影相随",en:"In the Shadow",star:5,version:"1.9",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:1100,rDef:150,mDef:140}},{id:"1427",name:"无声注视",en:"Silent Gaze",star:5,version:"1.8",stat:"攻击力",statEn:"ATK",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:310,hp:1800,rDef:150,mDef:140}},{id:"1426",name:"夜夜亦然",en:"Night After Night",star:5,version:"1.8",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:340,hp:1500,rDef:140,mDef:140}},{id:"1425",name:"齿轮之外",en:"Beyond the Gears",star:5,version:"1.7",stat:"仪式威力",statEn:"Ultimate Might",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:310,hp:2e3,rDef:140,mDef:150}},{id:"1424",name:"昨日往事",en:"His Tail",star:5,version:"1.7",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:320,hp:1900,rDef:140,mDef:140}},{id:"1423",name:"崭新一页",en:"A New Leaf",star:5,version:"1.6",stat:"受创减免",statEn:"DMG Taken Reduction",tags:["生存"],tagsEn:["Survival"],stats60:{atk:280,hp:2200,rDef:150,mDef:150}},{id:"1422",name:"茶歇时间",en:"Tea Break",star:5,version:"1.6",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:320,hp:1900,rDef:140,mDef:140}},{id:"1421",name:"勇往直前",en:"Let's Set Sail",star:5,version:"1.5",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:300,hp:2e3,rDef:150,mDef:140}},{id:"1420",name:"步此苦旅",en:"Take the Hard Journey",star:5,version:"1.5",stat:"治疗率",statEn:"Healing Done",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:280,hp:2e3,rDef:150,mDef:160}},{id:"1414",name:"荒唐余生",en:"Remaining Absurdity",star:5,version:"1.4",stat:"现实防御",statEn:"Reality DEF",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:280,hp:2e3,rDef:190,mDef:120}},{id:"1413",name:"食足餮满",en:"A Satisfied Eater",star:5,version:"1.4",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:310,hp:2e3,rDef:140,mDef:140}},{id:"1411",name:"远大前程",en:"Her Bright Future",star:5,version:"1.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:300,hp:2e3,rDef:150,mDef:140}},{id:"1407",name:"午后小憩",en:"An Afternoon Nap",star:5,version:"1.0",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:280,hp:2e3,rDef:140,mDef:140}},{id:"1405",name:"示我以真",en:"Decode",star:5,version:"1.0",stat:"治疗率",statEn:"Healing Done",tags:["治疗","生存"],tagsEn:["Heal","Survival"],stats60:{atk:300,hp:1800,rDef:150,mDef:150}},{id:"1404",name:"无束无拘",en:"The Footloose",star:5,version:"1.0",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:310,hp:2e3,rDef:140,mDef:140}},{id:"1402",name:"明日亦然",en:"Tomorrow Also",star:5,version:"1.0",stat:"暴击创伤",statEn:"Critical DMG",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:290,hp:2e3,rDef:140,mDef:160}},{id:"1401",name:"心驰神往",en:"Yearning Desire",star:5,version:"1.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:300,hp:1800,rDef:160,mDef:140}},{id:"1310",name:"静谧",en:"Meek",star:4,version:"1.0",stat:"治疗率",statEn:"Healing Done",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:210,hp:1400,rDef:110,mDef:110}},{id:"1309",name:"绿毒",en:"Venomous",star:4,version:"1.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:220,hp:1200,rDef:120,mDef:110}},{id:"1308",name:"无餍",en:"Covet",star:4,version:"1.0",stat:"暴击率",statEn:"Critical Rate",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:200,hp:1400,rDef:110,mDef:110}},{id:"1307",name:"崇奉",en:"Bow",star:4,version:"1.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:220,hp:1300,rDef:110,mDef:110}},{id:"1306",name:"领航",en:"Navigating",star:4,version:"1.0",stat:"受创减免",statEn:"DMG Taken Reduction",tags:["生存"],tagsEn:["Survival"],stats60:{atk:190,hp:1400,rDef:120,mDef:120}}],ja={en:new Map,zh:new Map};function Wn(e,t){let s=String(e||"").trim().toLowerCase().startsWith("en")?"en":"zh";if(!t||typeof t!="object")return;let n=ja[s];n.clear();for(let[o,c]of Object.entries(t))n.set(String(o),c)}var sa=new Map,xt=new Map;for(let e of bt)sa.set(String(e.id),e),xt.set(e.name.normalize("NFKC").trim().toLowerCase(),e),e.en&&xt.set(e.en.normalize("NFKC").trim().toLowerCase(),e);var wr=new Map([["the unknown artist","1433"],["the carat of a heart","1512"]]);for(let[e,t]of wr.entries()){let s=sa.get(t);s&&!xt.has(e)&&xt.set(e,s)}function na(e){return`./assets/psychubes/bg_${[4,5,6].includes(Number(e))?Number(e):6}.webp`}function ht(e){return`./assets/psychubes/${e}.webp`}function Ie(e){if(e&&typeof e=="object"&&e.id)return sa.get(String(e.id))||e;let t=String(e??"").normalize("NFKC").trim();if(!t)return null;if(sa.has(t))return sa.get(t);let s=t.toLowerCase();if(xt.has(s))return xt.get(s);for(let n of bt)if(n.name.includes(t)||t.includes(n.name)||n.en&&n.en.toLowerCase()===s)return n;if(s.length>=4){for(let n of bt)if(n.en&&n.en.toLowerCase().includes(s))return n}return null}function Ae(e,t=E()){let s=Ie(e);return s?t==="zh"?s.name:s.en||s.name:String(e??"").trim()}function gt(e,t=E()){let s=typeof e=="object"&&e!==null?e:Ie(e);if(!s){let n=String(e??"").trim();return t==="zh"?n:Vn[n]||n}return t==="zh"?s.stat:s.statEn||Vn[s.stat]||s.stat}function Ds(e,t=E()){let s=String(e??"").trim(),n=aa.get(s)||aa.get(s.toLowerCase());return n?t==="zh"?n.zh:n.en:s}function qn(e,t){let s=String(t??"").normalize("NFKC").trim().toLowerCase();return s?e?!!(String(e.id||"").toLowerCase().includes(s)||String(e.name||"").normalize("NFKC").toLowerCase().includes(s)||String(e.en||"").normalize("NFKC").toLowerCase().includes(s)||String(e.stat||"").normalize("NFKC").toLowerCase().includes(s)||String(e.statEn||"").toLowerCase().includes(s)||String(e.version||"").toLowerCase().includes(s)||Array.isArray(e.tags)&&e.tags.some(n=>String(n).toLowerCase().includes(s))||Array.isArray(e.tagsEn)&&e.tagsEn.some(n=>String(n).toLowerCase().includes(s))):!1:!0}function Ls(e,t=E()){let s=Ie(e);if(!s)return null;let n=String(t||E()).trim().toLowerCase().startsWith("en")?"en":"zh",o=ja[n]?.get(String(s.id))||ja.zh.get(String(s.id))||ja.en.get(String(s.id))||null,c=Ae(s,n),l=gt(s,n),p=n==="zh"?`https://res1999.huijiwiki.com/wiki/${encodeURIComponent(s.name)}`:`https://reverse1999.fandom.com/wiki/${encodeURIComponent(String(s.en||s.name).replace(/ /g,"_"))}`,u=o?.passive||"",m=o?.subStat||"";return{...s,displayName:c,displayStat:l,stats60:s.stats60?{...s.stats60,subStat:m,subStatEn:n==="en"?m:"",subStatZh:n==="zh"?m:""}:null,passiveEn:n==="en"?u:"",passiveZh:n==="zh"?u:"",passive:u,wikiUrl:p}}var ia={pos:{labelEn:"Pos Status",labelZh:"属性增益",badgeClass:"is-pos"},neg:{labelEn:"Neg Status",labelZh:"负面状态",badgeClass:"is-neg"},control:{labelEn:"Control",labelZh:"控制状态",badgeClass:"is-control"},stats:{labelEn:"Stats Down / Up",labelZh:"数值增减",badgeClass:"is-stats"},special:{labelEn:"Special / Force Field",labelZh:"特殊 / 术阵",badgeClass:"is-special"},boss:{labelEn:"Boss Mechanic",labelZh:"首领专属词条",badgeClass:"is-boss"}};function Yn(e){return String(e??"").normalize("NFKC").trim().replace(/^[\[\]【】「」『』]+|[\[\]【】「」『』]+$/g,"").replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/\s+/g," ").trim().toLowerCase()}var Ps={en:new Map,zh:new Map};function Zn(e){return String(e||E()).trim().toLowerCase().startsWith("en")?"en":"zh"}function Jn(e,t){let s=Zn(e);if(!Array.isArray(t))return;let n=Ps[s];n.clear();for(let o of t){let c=[o.key,o.en,o.zh,...o.aliases||[]];for(let l of c){let p=Yn(l);p&&!n.has(p)&&n.set(p,o)}}}function Rs(e,t=E()){let s=Yn(e);if(!s)return null;let n=Zn(t),o=Ps[n],c=Ps[n==="en"?"zh":"en"],l=o.get(s)||c.get(s);if(!l)return null;let p=ia[l.category]||ia.special;return{...l,name:n==="zh"?l.zh:l.en,categoryLabel:n==="zh"?p.labelZh:p.labelEn,badgeClass:p.badgeClass,desc:l.desc??(n==="zh"?l.descZh:l.descEn)??""}}var Xn={en:{all:"All",pending:"Pending",approved:"Approved",rejected:"Rejected",removed:"Removed",local:"Local Archive"},zh:{all:"全部",pending:"待审核",approved:"已通过",rejected:"已拒绝",removed:"已移除",local:"本地存档"}},_r=["all","pending","approved","rejected"],at=20,K=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),kr=new Intl.DateTimeFormat("en-US",{dateStyle:"short",timeStyle:"short",timeZone:"Asia/Shanghai"}),Cr=new Intl.DateTimeFormat("zh-CN",{dateStyle:"short",timeStyle:"short",timeZone:"Asia/Shanghai"});function Oe(e){return e==="en"||e==="zh"?e:typeof e=="string"&&e.trim()?e.trim().toLowerCase().startsWith("zh")?"zh":"en":typeof E=="function"?E():typeof document<"u"&&document.body?.dataset?.lang==="zh"?"zh":"en"}function st(e){let t=Oe(e);return typeof N=="function"?N(t):t!=="zh"}function Er(e){return st(e)?Xn.en:Xn.zh}function Ar(e,t){return typeof U=="function"?U(e,t):typeof je=="function"?je(e):String(e??"").trim()}function Qn(e,t){let s=Oe(t);if(typeof ne=="function"){let n=ne(e,s);if(n)return n}if(st(s)){if(e==="zero")return"All P0";if(e==="max")return"Max Portray"}else{if(e==="zero")return"全 0 塑造";if(e==="max")return"全满塑造"}return String(e??"")}function Mr(e,t){if(!e)return"";let s=e instanceof Date?e:new Date(e);return Number.isFinite(s.getTime())?(t?kr:Cr).format(s):String(e)}function Tr(e,t){let s=Date.parse(e?.created_at||""),n=Date.parse(t?.created_at||""),o=Number.isFinite(s),c=Number.isFinite(n);return o&&c&&n!==s?n-s:o!==c?c?1:-1:String(t?.id??"").localeCompare(String(e?.id??""))}function Oa(e=Oe()){let t=st(e),s=t?"Email (Optional)":"联系方式（选填）",n=t?"e.g. yourname@example.com":"例如：QQ 123456789 或邮箱",o=t?"Used by moderators to contact you via email if clarification is needed. Never shown publicly.":"若成绩有疑问，方便管理员联系你。联系方式仅审核管理员可见。";return`<div class="field">
  <label for="submissionContact">${K(s)}</label>
  <input id="submissionContact" name="contact" maxlength="120" inputmode="${t?"email":"text"}"
    placeholder="${K(n)}" aria-describedby="submissionContactHint">
  <span class="field-hint" id="submissionContactHint">${K(o)}</span>
</div>`}var il=Oa();function Is(e,t=Oe()){let s=typeof e=="string"?e:(Array.isArray(e)?e[0]:e)?.contact;return s?`<p class="review-contact">${st(t)?"Contact: ":"联系方式："}${K(s)}</p>`:""}function Bs(e,t,s=Oe()){let n=st(s),o=e.closest(".review-actions"),c=o.parentElement.querySelector(".rejection-form");if(c){c.elements.namedItem("reason").focus();return}let l=n?{ariaLabel:"Reject Submission",reasonLabel:"Rejection Reason",placeholder:"Enter 2–200 characters",hint:'The submitter can view this reason under "My Submissions".',cancel:"Cancel",confirm:"Confirm Reject",submitting:"Submitting…",lengthError:"Rejection reason must be 2–200 characters.",fallbackError:"Submission failed. Please try again."}:{ariaLabel:"拒绝成绩",reasonLabel:"拒绝理由",placeholder:"请填写 2–200 字",hint:"投稿者可以在「我的投稿」查看这条理由。",cancel:"取消",confirm:"确认拒绝",submitting:"正在提交…",lengthError:"拒绝理由需要 2–200 个字符。",fallbackError:"提交失败，请重试。"},p=document.createElement("form");p.className="rejection-form",p.noValidate=!0,p.setAttribute("aria-label",l.ariaLabel),p.innerHTML=`<label class="field">${K(l.reasonLabel)}
    <textarea name="reason" rows="3" maxlength="200" required placeholder="${K(l.placeholder)}"></textarea>
    <span class="field-hint">${K(l.hint)}</span>
  </label><p class="rejection-error" role="alert"></p>
  <div class="form-actions"><button type="button" class="outline-btn">${K(l.cancel)}</button>
    <button type="submit" class="danger-btn">${K(l.confirm)}</button></div>`;let u=p.elements.namedItem("reason"),m=p.querySelector('button[type="button"]'),f=p.querySelector('button[type="submit"]'),d=p.querySelector('[role="alert"]');function b(){p.remove(),e.isConnected&&e.focus()}m.addEventListener("click",b),p.addEventListener("keydown",h=>{h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),f.disabled||b())}),p.addEventListener("submit",async h=>{if(h.preventDefault(),h.stopPropagation(),f.disabled)return;let $=u.value.trim(),g=Array.from($).length;if(g<2||g>200){d.textContent=l.lengthError,u.focus();return}d.textContent="",f.disabled=m.disabled=u.disabled=!0,f.textContent=l.submitting;try{await t($),p.remove()}catch(v){d.textContent=v?.message||l.fallbackError,f.disabled=m.disabled=u.disabled=!1,f.textContent=l.confirm,u.focus()}}),o.after(p),u.focus()}function ei(e,{client:t,ownerId:s,table:n,columns:o,describe:c,offlineRows:l=null,onClearOffline:p=null,lang:u=Oe()}={}){let m=Oe(u),f=st(m),d=Er(m),b=Array.isArray(l),h=b?l:null,$=f?{heading:"My Submissions",subtitleOnline:"Track moderation progress for your current submitter identity. Guest submissions are stored per browser.",subtitleOffline:"Offline preview mode — showing submissions archived locally in this browser.",noIdentityTitle:"No submissions available to view",noIdentityBody:"Submit a score first, then return here to track review status and moderator notes.",filterAriaLabel:"Filter by review status",refresh:"Refresh ↻",clearOffline:"Clear Local Submissions",loading:"Loading submissions…",loadError:"Unable to load submission progress right now. Click Refresh to try again.",emptyOfflineTitle:"No local submissions yet",emptyOfflineBody:"Submit a run in offline preview mode to archive it locally in this browser.",emptyStatusTitle:"No submissions with this status",lineupPrefix:"Lineup · ",submittedPrefix:"Submitted ",rejectedLabel:"Rejection Reason: ",rejectedFallback:"No reason provided by moderator.",removedLabel:"Removal Reason: ",prevPage:"Previous",nextPage:"Next"}:{heading:"我的投稿",subtitleOnline:"查看当前投稿身份的审核进度。使用昵称投稿后，请在原浏览器查看。",subtitleOffline:"当前为离线预览模式，正在展示本浏览器中保存的本地存档投稿。",noIdentityTitle:"当前没有可查询的投稿",noIdentityBody:"提交成绩后，可以回到这里查看审核进度与管理员回复。",filterAriaLabel:"筛选审核状态",refresh:"刷新 ↻",clearOffline:"清空本地测试投稿",loading:"正在读取投稿…",loadError:"审核进度暂时无法读取，请点击刷新重试。",emptyOfflineTitle:"暂无本地测试投稿",emptyOfflineBody:"在离线预览模式下提交成绩后，会保存在本浏览器中并显示在这里。",emptyStatusTitle:"暂无此状态的投稿",lineupPrefix:"配队 · ",submittedPrefix:"投稿于 ",rejectedLabel:"拒绝理由：",rejectedFallback:"管理员未填写理由。",removedLabel:"移除原因：",prevPage:"上一页",nextPage:"下一页"};if(e.innerHTML=`<div class="section-header"><div><h2>${K($.heading)}</h2>
    <p class="section-subtitle">${K(b?$.subtitleOffline:$.subtitleOnline)}</p>
    </div></div>`,!b&&(!t||!s)){e.insertAdjacentHTML("beforeend",`<div class="empty-state"><h3>${K($.noIdentityTitle)}</h3><p>${K($.noIdentityBody)}</p></div>`);return}let g=b&&h.length>0&&typeof p=="function";e.insertAdjacentHTML("beforeend",`<div class="moderation-tabs" role="group" aria-label="${K($.filterAriaLabel)}">
    ${_r.map(B=>`<button class="outline-btn" type="button" data-status-filter="${B}" aria-pressed="false">${K(d[B])}</button>`).join("")}
    <button class="text-link-btn" type="button" data-progress-refresh>${K($.refresh)}</button>
    ${g?`<button class="text-link-btn" type="button" data-progress-clear-offline>${K($.clearOffline)}</button>`:""}
  </div><div data-progress-list aria-live="polite"></div>`);let v="all",S=0,M=0,_=e.querySelector("[data-progress-list]"),T=[...e.querySelectorAll("[data-status-filter]")],y=e.querySelector("[data-progress-clear-offline]");function k(B,D){let O=f?", ":"、";if(!B.length){b&&(!h||h.length===0)?_.innerHTML=`<div class="empty-state"><h3>${K($.emptyOfflineTitle)}</h3><p>${K($.emptyOfflineBody)}</p></div>`:_.innerHTML=`<div class="empty-state"><h3>${K($.emptyStatusTitle)}</h3></div>`;return}_.innerHTML=B.map(L=>{let P=typeof c=="function"?c(L):{title:L?.id||"",summary:""},R=L?.status||(b?"approved":"pending"),ie=b||!!(L?.isLocal||L?.offline||L?._local),F=d[R]||R,C=(Array.isArray(L?.team)?L.team:[]).map(ye=>Ar(ye,m)).filter(Boolean).join(O),G=Mr(L?.created_at,f),se=R==="rejected"?`<p class="submission-reason"><strong>${K($.rejectedLabel)}</strong>${K(L.review_note||$.rejectedFallback)}</p>`:R==="removed"&&L?.review_note?`<p class="submission-reason"><strong>${K($.removedLabel)}</strong>${K(L.review_note)}</p>`:"",X=ie?`<span class="submission-status status-local" style="color:var(--gold,#e0b86a);border-color:currentColor">${K(d.local)}</span>`:"";return`<article class="review-card"><div class="review-top">
        <strong>${K(P?.title)}</strong>
        <span class="submission-badges" style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end">${X}<span class="submission-status status-${K(R)}">${K(F)}</span></span></div>
        <div class="review-meta">${K(P?.summary)}<br>${K($.lineupPrefix)}${K(C)}${G?`<br>${K($.submittedPrefix)}${K(G)}`:""}</div>${se}</article>`}).join(""),(S>0||D)&&_.insertAdjacentHTML("beforeend",`<div class="form-actions">
        <button class="outline-btn" type="button" data-progress-page="-1" ${S===0?"disabled":""}>${K($.prevPage)}</button>
        <button class="outline-btn" type="button" data-progress-page="1" ${D?"":"disabled"}>${K($.nextPage)}</button></div>`)}async function x(){let B=++M;for(let D of T){let O=D.dataset.statusFilter===v;D.setAttribute("aria-pressed",String(O)),D.classList.toggle("selected",O)}if(b){let D=[...h||[]].filter(P=>{let R=P?.status||"approved";return v==="all"?!0:R===v}).sort(Tr),O=S*at,L=D.slice(O,O+at+1);if(L.length===0&&S>0){S-=1,await x();return}k(L.slice(0,at),L.length>at);return}_.textContent=$.loading;try{let D=t.from(n).select(`id,status,review_note,created_at,${o}`).eq("player_id",s).order("created_at",{ascending:!1}).order("id",{ascending:!1});v!=="all"&&(D=D.eq("status",v));let{data:O,error:L}=await D.range(S*at,(S+1)*at);if(!e.isConnected||B!==M)return;if(L)throw L;if(O.length===0&&S>0){S-=1,await x();return}k(O.slice(0,at),O.length>at)}catch{e.isConnected&&B===M&&(_.textContent=$.loadError)}}for(let B of T)B.addEventListener("click",()=>{v=B.dataset.statusFilter,S=0,x()});e.querySelector("[data-progress-refresh]").addEventListener("click",()=>void x()),y&&y.addEventListener("click",async()=>{if(!y.disabled){y.disabled=!0;try{let B=await p();if(!y.isConnected||!e.isConnected)return;h=Array.isArray(B)?B:[],h.length===0&&y.remove(),S=0,await x()}finally{y.isConnected&&(y.disabled=!1)}}}),_.addEventListener("click",B=>{let D=B.target.closest("[data-progress-page]");!D||D.disabled||(S+=Number(D.dataset.progressPage),x())}),x()}var Dt=40;function ti(e,t,s,n=Oe()){let o=Oe(n),c=st(o),l=(m,f)=>m.map(([d,b])=>`<option value="${K(d)}"${d===f?" selected":""}>${K(b)}</option>`).join(""),p=c?{nicknameLabel:"Timekeeper",nicknamePlaceholder:"Search nickname",allLocation:`All ${t}`,divisionLabel:"Portray Tier",allDivision:"All Portray Tiers",search:"Search",reset:"Clear"}:{nicknameLabel:"玩家昵称",nicknamePlaceholder:"搜昵称的一部分",allLocation:`全部${t}`,divisionLabel:"塑造分组",allDivision:"全部塑造",search:"搜索",reset:"清空"},u=[["zero",Qn("zero",o)],["max",Qn("max",o)]];return`<form class="moderation-filter">
    <div class="field"><label for="moderationNickname">${K(p.nicknameLabel)}</label>
      <input id="moderationNickname" name="name" type="search" maxlength="80" value="${K(e?.name)}" placeholder="${K(p.nicknamePlaceholder)}"></div>
    <div class="field"><label for="moderationLocation">${K(t)}</label>
      <select id="moderationLocation" name="location"><option value="">${K(p.allLocation)}</option>
        ${(s||[]).map(([m,f])=>`<optgroup label="${K(m)}">${l(f,e?.location)}</optgroup>`).join("")}
      </select></div>
    <div class="field"><label for="moderationDivision">${K(p.divisionLabel)}</label>
      <select id="moderationDivision" name="division"><option value="">${K(p.allDivision)}</option>
        ${l(u,e?.division)}
      </select></div>
    <div class="moderation-filter-actions"><button type="submit" class="outline-btn">${K(p.search)}</button>
      <button type="button" class="text-link-btn" data-moderation-reset>${K(p.reset)}</button></div>
  </form>`}function ai(e,t,s,n){e.addEventListener("submit",o=>{o.preventDefault(),o.stopPropagation();let c=new FormData(e);Object.assign(s,{name:String(c.get("name")??"").trim(),location:String(c.get("location")??""),division:String(c.get("division")??""),page:0}),n()}),e.addEventListener("change",o=>{o.target.matches("select")&&e.requestSubmit()}),e.querySelector("[data-moderation-reset]").addEventListener("click",()=>{for(let o of["name","location","division"]){let c=e.elements.namedItem(o);c&&(c.value="")}e.requestSubmit()}),t.addEventListener("click",o=>{let c=o.target.closest("[data-moderation-page]");!c||c.disabled||(s.page+=Number(c.dataset.moderationPage),n())})}function Fs(e,t,s,n){t.name&&(e=e.ilike("display_name",`%${t.name.replace(/[\\%_]/g,"\\$&")}%`)),t.location&&(e=e.eq(s,t.location)),t.division&&(e=e.eq(n,t.division));let o=t.page*Dt;return e.order("created_at",{ascending:!1}).order("id",{ascending:!1}).range(o,o+Dt)}function si(e,t,s=Oe()){if(e===0&&!t)return"";let n=st(s),o=n?"Previous":"上一页",c=n?`Page ${e+1}`:`第 ${e+1} 页`,l=n?"Next":"下一页";return`<div class="form-actions moderation-pagination">
    <button type="button" class="outline-btn" data-moderation-page="-1" ${e===0?"disabled":""}>${K(o)}</button>
    <span>${K(c)}</span>
    <button type="button" class="outline-btn" data-moderation-page="1" ${t?"":"disabled"}>${K(l)}</button>
  </div>`}var ii=e=>String(e??"").normalize("NFKC").trim().toLowerCase(),xr=e=>e.map(t=>String(t??"").split(/[/／]/).map(s=>s.trim()));function Dr(e){return e==="zh"||e==="en"?e:typeof e=="string"&&e.trim()?e.trim().toLowerCase().startsWith("zh")?"zh":"en":typeof document<"u"&&document.body?.dataset?.lang==="zh"?"zh":"en"}var ni={en:{slotCount:"Please enter 1–4 deployed arcanist slots.",slotLength:"Each lineup slot may contain at most 40 characters.",multiFlex:'Please place "/" flex alternatives in only one lineup slot.',emptyChoice:'Please enter an arcanist name on both sides of "/".',duplicate:"Duplicate arcanists are not allowed in the lineup or flex alternatives."},zh:{slotCount:"请填写 1—4 个出战位置。",slotLength:"每个出战位置最多填写 40 个字符。",multiFlex:"请将 / 备选填写在同一个出战位置。",emptyChoice:"请填写 / 两侧的角色名。",duplicate:"配队和备选里不能重复填写同一角色。"}};function Ns(e,t){let s=ni[Dr(t)]||ni.en;if(!Array.isArray(e)||e.length<1||e.length>4)throw new Error(s.slotCount);if(e.some(c=>Array.from(String(c??"")).length>40))throw new Error(s.slotLength);let n=xr(e);if(n.filter(c=>c.length>1).length>1)throw new Error(s.multiFlex);let o=n.flat().map(ii);if(o.some(c=>!c))throw new Error(s.emptyChoice);if(new Set(o).size!==o.length)throw new Error(s.duplicate)}function Lt(e){return Array.isArray(e)?e.map(ii).sort().join("|"):""}var Os={},ra=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Shanghai",dateStyle:"short"}),Lr=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Shanghai",dateStyle:"short",timeStyle:"medium"});function Ne(e){return e==="en"||e==="zh"?e:typeof e=="string"&&e.trim()?e.trim().toLowerCase().startsWith("zh")?"zh":"en":typeof E=="function"?E():typeof document<"u"&&document.body?.dataset?.lang==="zh"?"zh":"en"}function nt(e){let t=Ne(e);return typeof N=="function"?N(t):t!=="zh"}function Pr(e){return typeof Y=="function"?Y(e):String(e??"").normalize("NFKC").trim().toLowerCase()}function ri(e){return typeof je=="function"?je(e):String(e??"").trim()}function Hs(e,t){return typeof U=="function"?U(e,t):ri(e)}function Rr(e,t){if(typeof _e=="function")return _e(e,t);let s=String(e??"").trim();if(!s)return"";let n=nt(t)?" / ":"/";return s.split(/[/／、,+＋]+/).map(o=>Hs(o,t)).filter(Boolean).join(n)}function Ka(e,t){if(typeof le=="function")return le(e,t);let s=String(e??"").trim();return s?nt(t)&&typeof ks=="function"&&ks(s)||s:""}function zs(e,t,s){let n=Ne(s);if(nt(n)){if(typeof ne=="function"){let o=ne(e,n);if(o)return o}return e==="zero"?"All P0":e==="max"?"Max Portray":t?.[e]||String(e??"")}if(t?.[e])return t[e];if(typeof ne=="function"){let o=ne(e,n);if(o)return o}return e==="zero"?"全 0 塑造":e==="max"?"全满塑造":String(e??"")}function js(e,t,s){let n=Ne(s);if(nt(n)){if(typeof ge=="function"){let o=ge(e,n);if(o)return o}return e==="new"?"Collector's Edition":e==="rerun"?"Anomaly Gallery":t?.[e]||String(e??"")}if(t?.[e])return t[e];if(typeof ge=="function"){let o=ge(e,n);if(o)return o}return e==="new"?"鉴藏者特版":e==="rerun"?"怪相档案":String(e??"")}function oi(e){return new Error(nt(e)?"Please select a valid date.":"请选择有效日期。")}function Pt(){return ra.format(new Date)}function li(e,t,s=Ne()){let n=new Date(`${e}T12:00:00+08:00`);if(!/^\d{4}-\d{2}-\d{2}$/.test(e)||!Number.isFinite(n.getTime())||ra.format(n)!==e)throw oi(s);return ra.format(new Date(n.getTime()+t*24*60*60*1e3))}function Rt(e){if(!e)return"";let t=e instanceof Date?e:new Date(e);return Number.isFinite(t.getTime())?Lr.format(t):""}function ci(e,t=Ne(),s={}){let n=Rt(e);return n?s===!0||!!s?.full?n:n.split(" ")[1]||n:""}function Gs(e,t=Ne()){let s=new Date(`${e}T00:00:00+08:00`);if(!/^\d{4}-\d{2}-\d{2}$/.test(e)||!Number.isFinite(s.getTime())||ra.format(s)!==e)throw oi(t);let n=new Date(s.getTime()+1440*60*1e3);return[s.toISOString(),n.toISOString()]}function Ks(e){if(!Array.isArray(e)||e.length===0)return Pt();let t="";for(let s of e){if(!s?.approved_at)continue;let n=new Date(s.approved_at);if(!Number.isFinite(n.getTime()))continue;let o=ra.format(n);(!t||o>t)&&(t=o)}return t||Pt()}function Us(e,{date:t,division:s="",mapIds:n=[]}={}){if(!Array.isArray(e))return[];let o=t||Ks(e),[c,l]=Gs(o),p=Date.parse(c),u=Date.parse(l),m=n instanceof Set?n:Array.isArray(n)?new Set(n.filter(Boolean)):null,f=!!(m&&m.size>0),d=String(s??"").trim();return e.filter(b=>{if(!b?.approved_at)return!1;let h=Date.parse(b.approved_at);return!(!Number.isFinite(h)||h<p||h>=u||d&&b.division!==d||f&&!m.has(b.map_id))}).sort((b,h)=>{let $=Date.parse(h.approved_at)-Date.parse(b.approved_at);return $!==0?$:String(b.id??"").localeCompare(String(h.id??""))})}function Vs(e,t,s,n,o,c=Ne()){let l=Ne(c),p=nt(l)?"en":"zh-CN",u=o instanceof Set?o:Array.isArray(o)?new Set(o):null;if(t===null&&u?.size!==3)return[];let m=new Map;for(let f of e||[]){if(f.division!==n||t!==null&&f.section!==t||s!=null&&f.edition!==s)continue;let d=Pr(f.carry_name),b=m.get(d);b||(b={key:d,carry_name:Hs(f.carry_name,l),carry_cn:ri(f.carry_name),rawNames:new Set,mapBest:new Map},m.set(d,b)),b.rawNames.add(f.carry_name);for(let h of f.map_scores||[]){if(u&&!u.has(h.map_id))continue;let $=h.map_id||h.name,g=b.mapBest.get($);(!g||BigInt(h.score||0)>BigInt(g.score||0))&&b.mapBest.set($,h)}}return[...m.values()].filter(f=>f.mapBest.size).map(f=>{let d=[...f.mapBest.values()].sort((b,h)=>{let $=BigInt(h.score||0)-BigInt(b.score||0);if($!==0n)return $>0n?1:-1;let g=Ka(b.name,l),v=Ka(h.name,l);return String(g).localeCompare(String(v),p)});return{carry_key:f.key,carry_name:f.carry_name,carry_cn:f.carry_cn,mergedAliases:f.rawNames.size>1?[...f.rawNames]:[],map_count:d.length,map_scores:d,total:d.reduce((b,h)=>b+BigInt(h.score||0),0n)}}).sort((f,d)=>f.total!==d.total?f.total>d.total?-1:1:d.map_count-f.map_count||String(f.carry_name).localeCompare(String(d.carry_name),p)||String(f.carry_key).localeCompare(String(d.carry_key)))}function Ha(e){let t=BigInt(e);return t<=999999999999999n?Number(t):t.toString()}function ce(e){let t=String(e??"");return/^[\s]*[=+\-@\t\r]/.test(t)?`'${t}`:t}function Ir(){try{if(typeof Os<"u"&&Os.url)return new URL("./xlsx-0.20.3.min.js",Os.url).href}catch{}return"./xlsx-0.20.3.min.js"}var Ga;function Br(e=Ne()){if(typeof window<"u"&&window.XLSX?.writeFileXLSX)return Promise.resolve(window.XLSX);let t=nt(e);return Ga||(Ga=new Promise((s,n)=>{let o=document.createElement("script");o.src=Ir(),o.onload=()=>{window.XLSX?.writeFileXLSX?s(window.XLSX):n(new Error(t?"Unable to initialize the Excel export component. Please try again.":"Excel 导出组件无法启动，请重试。"))},o.onerror=()=>{o.remove(),n(new Error(t?"Unable to load the Excel export component right now. Please try again.":"Excel 导出组件暂时无法加载，请重试。"))},document.head.append(o)}).catch(s=>{throw Ga=void 0,s})),Ga}async function Ws({date:e,divisions:t,maps:s,dailyRows:n,totals:o,currentMaps:c=null,divisionLabels:l={},sectionLabels:p={},canDownload:u,lang:m=Ne()}){let f=Ne(m),d=nt(f),b=await Br(f),h=b.utils.book_new(),$=new Map((s||[]).map(S=>[S.id,S])),g=(S,M,_,T)=>{let y=b.utils.aoa_to_sheet([M,..._]);y["!cols"]=T.map(k=>({wch:k})),y["!autofilter"]={ref:y["!ref"]},b.utils.book_append_sheet(h,y,S)};if(n!==null)if(d){let S=["Approved (UTC+8)","Version","Edition","Boss","Portray","Timekeeper","Main DPS","Lineup","Score","Link"],M=n.map(_=>{let T=$.get(_.map_id),y=(_.team||[]).map(k=>Hs(k,"en")).join(", ");return[Rt(_.approved_at),ce(T?.edition),ce(js(T?.section,p,"en")),ce(Ka(T?.name,"en")),ce(zs(_.division,l,"en")),ce(_.display_name),ce(Rr(_.carry,"en")),ce(y),Ha(_.score),ce(_.related_url||"")]});g("Daily Scores",S,M,[24,12,20,30,14,22,26,52,18,40])}else{let S=["通过时间（北京时间）","版本","分区","关卡","塑造","玩家昵称","主 C","阵容","积分","相关链接"],M=n.map(_=>{let T=$.get(_.map_id);return[Rt(_.approved_at),ce(T?.edition),ce(js(T?.section,p,"zh")),ce(T?.name),ce(zs(_.division,l,"zh")),ce(_.display_name),ce(_.carry),ce((_.team||[]).join("、")),Ha(_.score),ce(_.related_url||"")]});g("每日新分",S,M,[24,12,16,22,14,22,26,48,18,40])}if(o!==null){if(c&&(c.length!==3||!c.every(Boolean)))throw new Error(d?"Refresh the current bosses before exporting.":"请先刷新本期三图再导出。");let S=c||s||[],M=new Set(S.map(y=>y.id)),_=new Map;if(c)_.set("current",{section:null,edition:null});else for(let y of S){let k=y.section==="new"?y.edition:"";_.set(`${y.section}/${k}`,{section:y.section,edition:k})}let T=[];for(let{section:y,edition:k}of _.values())for(let x of t||[]){let B=Vs(o,y,k,x,M,f);for(let[D,O]of B.entries()){let L=new Map(O.map_scores.map(P=>[P.map_id,Ha(P.score)]));T.push([D+1,c?d?"Current three":"本期三图":ce(js(y,p,f)),ce(k),ce(zs(x,l,f)),ce(O.carry_name),Ha(O.total),O.map_count,...S.map(P=>L.get(P.id)??null)])}}d?g("Carry Totals",["Rank","Edition","Version","Portray","Main DPS","Total Score","Bosses",...S.map(y=>ce(`${y.edition} · ${Ka(y.name,"en")}`))],T,[10,20,12,14,26,18,10,...S.map(()=>28)]):g("主 C 总计",["排名","分区","版本","塑造","主 C","总积分","关卡数",...S.map(y=>ce(`${y.edition} · ${y.name}`))],T,[10,16,12,14,26,18,10,...S.map(()=>25)])}let v=d?`Manes-Bulletin-${e}.xlsx`:`鬃毛邮报-${e}.xlsx`;(typeof u!="function"||u())&&b.writeFileXLSX(h,v,{compression:!0})}var di=new Set,Ua=new Map;function Fr(e){return String(e??"").trim().toLowerCase().startsWith("en")?"en":"zh"}function Nr(){return String(globalThis.LEADERBOARD_CONFIG?.assetVersion||globalThis.__R1999_ASSET_VER__||"").trim()}function zr(e){let t=Nr();return t?`${e}?v=${encodeURIComponent(t)}`:e}function jr(e,t){if(!t||typeof t!="object")throw new Error(`Invalid language pack payload for ${e}`);t.dict&&wn(e,t.dict),(t.maneMechanics||t.fbMechanics)&&Hn(e,t.maneMechanics,t.maneEnToCn,t.fbMechanics),Array.isArray(t.glossary)&&Jn(e,t.glossary),t.psychubeLore&&Wn(e,t.psychubeLore),di.add(e)}async function qs(e){let t=Fr(e);if(di.has(t))return;if(Ua.has(t))return Ua.get(t);let s=(async()=>{let n=null;if(globalThis.__R1999_BOOT_LANG__===t&&globalThis.__R1999_LANG_PROMISE__)try{n=await globalThis.__R1999_LANG_PROMISE__}catch{n=null}if(!n){let o=await fetch(zr(`./data/lang-${t}.json`),{cache:"default"});if(!o.ok)throw new Error(`HTTP ${o.status} loading lang-${t}.json`);n=await o.json()}jr(t,n)})().finally(()=>{Ua.delete(t)});return Ua.set(t,s),s}var yt=null,Ys=null;async function Nt(){if(yt)return yt;if(!Ys){let e=String(globalThis.LEADERBOARD_CONFIG?.assetVersion||globalThis.__R1999_ASSET_VER__||"").trim(),t=e?`./data/offline-snapshot.json?v=${encodeURIComponent(e)}`:"./data/offline-snapshot.json";Ys=fetch(t,{cache:"default"}).then(s=>s.ok?s.json():{}).then(s=>(yt=s&&typeof s=="object"?s:{},yt)).catch(s=>(console.warn("Offline snapshot load failed:",s),yt={},yt))}return Ys}var oa=new Map;function $i(e,t){let s=t();if(s)return Promise.resolve(s);if(oa.has(e))return oa.get(e);let n=new Promise((o,c)=>{let l=String(globalThis.LEADERBOARD_CONFIG?.assetVersion||globalThis.__R1999_ASSET_VER__||"").trim(),p=document.createElement("script");p.src=l?`${e}?v=${encodeURIComponent(l)}`:e,p.async=!0,p.onload=()=>{let u=t();u?o(u):(oa.delete(e),c(new Error(`Bundle did not initialize: ${e}`)))},p.onerror=()=>{oa.delete(e),c(new Error(`Failed to load bundle: ${e}`))},document.head.appendChild(p)});return oa.set(e,n),n}var Si=()=>$i("./ocr.bundle.js",()=>globalThis.__R1999_OCR__),Or=()=>$i("./supabase.bundle.js",()=>globalThis.__R1999_SUPABASE__),z=e=>document.querySelector(e),a=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),w=(e,t,s=E())=>N(s)?e:t,wi=["beast","plant","star","mineral","spirit","intellect"],zt=["zero","max"],Hr=["new","rerun"],Gr=["pending","approved","rejected","removed"],pi=["pending","approved","rejected","removed","historical"],Kr={"fb-archive-record":{en:"this record",zh:"这条成绩",rpc:"archive_submission",arg:"p_submission_id"},"fb-archive-history":{en:"this archive entry",zh:"这条档案",rpc:"archive_historical_record",arg:"p_record_id"},"fb-archive-version":{en:"this cycle and its boards",zh:"这个版本及其榜单",rpc:"archive_version",arg:"p_version_id"}},pa={"image/png":"png","image/jpeg":"jpg","image/webp":"webp"},tn=5*1024*1024,Ur=Math.floor(4.75*1024*1024),ns=30*1024*1024;function is(e){if(!e)return"";let t=String(e.type||"").toLowerCase().trim();if(t==="image/jpg"&&(t="image/jpeg"),pa[t])return t;let s=String(e.name||"").toLowerCase();return s.endsWith(".png")?"image/png":s.endsWith(".jpg")||s.endsWith(".jpeg")?"image/jpeg":s.endsWith(".webp")?"image/webp":""}function qe(e){return e>=1024*1024?`${(e/(1024*1024)).toFixed(2)} MB`:`${Math.max(1,Math.round(e/1024))} KB`}function Vr(e,t,s){return new Promise(n=>e.toBlob(n,t,s))}async function rs(e,t=E()){if(!e||!e.size)throw new Error(r("errProofRequired",{},t));let s=is(e);if(!s)throw new Error(r("errProofType",{},t));if(e.size>ns)throw new Error(w("Screenshot file exceeds 30 MB limit. Please trim or resize it first.","截图文件超过 30 MB 上限，请先裁剪或压缩后再上传。",t));let n=await Pi(e);if(e.size<=tn)return{uploadFile:e,mime:s,originalSize:e.size,finalSize:e.size,width:n.naturalWidth,height:n.naturalHeight,compressed:!1};let o=String(e.name||"proof").replace(/\.[^.]+$/,"")||"proof",c=[2560,1920,1600,1280],l=[["image/webp",.9],["image/webp",.82],["image/webp",.72],["image/jpeg",.9],["image/jpeg",.82],["image/jpeg",.72],["image/jpeg",.6]],p=n.naturalWidth,u=n.naturalHeight,m=document.createElement("canvas"),f=m.getContext("2d");if(!f)throw new Error(r("errProofSize",{},t));for(let d of c){let b=Math.min(1,d/Math.max(p,u));m.width=Math.max(1,Math.round(p*b)),m.height=Math.max(1,Math.round(u*b)),f.drawImage(n,0,0,m.width,m.height);for(let[h,$]of l){let g=await Vr(m,h,$);if(g&&g.size>0&&g.size<=Ur&&pa[g.type])return{uploadFile:new File([g],`${o}.${pa[g.type]}`,{type:g.type}),mime:g.type,originalSize:e.size,finalSize:g.size,width:p,height:u,compressed:!0}}}throw new Error(r("errProofSize",{},t))}var _i="r1999-offline-submissions-v1",Wr=location.pathname.toLowerCase().includes("flashback")?"flashback":"mane";function fe(){return window.LEADERBOARD_CONFIG?.offlineFirst!==!1}var i={mode:Wr,manePage:"scores",maneDaily:{date:"",division:"",map:""},fbPage:"leaderboard",dataSource:"offline",connected:!0,loading:!1,syncingLive:!1,errorNotice:"",session:null,user:null,profile:null,isAdmin:!1,maneSection:"new",maneTotalSection:"new",maneTotalMapIds:[],maneTotalsFailed:!1,maneDivision:"zero",maneMapId:"",maneRoleMode:"carry",maneCarry:"",maneAfflatus:"",maneQuery:"",manePlayerScope:"all",manePlayerDiv:"all",maneMaps:[],maneScores:[],maneTotals:[],maneDailyScores:[],fbVersionId:"",fbStageId:"",fbGroup:"zero",fbResonanceOnly:!1,fbRoleMode:"carry",fbCarry:"",fbAfflatus:"",fbQuery:"",fbCarryScope:"period",fbCarryMetric:"appearance_count",fbVersions:[],fbStages:[],fbRecords:[],fbApprovedRecords:[],fbPlayers:[],fbArchives:[],fbCarries:[],highlightRecordId:"",maneMechOpen:!1,fbMechOpen:!1,mobileFilterOpen:!1,intelCollapsed:typeof window<"u"&&window.innerWidth<=680,maneSelectedAppraisal:-1,psyAmpLevel:5,activePsyDossierId:"",posterTheme:"parchment",glossaryOpen:null,activeDossierModal:null},j=null,ui=null,mi=!1,qa=!1,Ze="",Ke=new Map,I={chars:["","","",""],carries:[!1,!1,!1,!1],psychubes:["","","",""],resonanceCodes:["","","",""]},Z={open:!1,slotIndex:0,aff:"all",star:"all",query:"",choices:[]},te={open:!1,slotIndex:0,charName:"",star:"all",tag:"全部",query:""},ua=e=>Da(e),wt=e=>String(e||"").split(/[/／]/).map(t=>t.trim()).filter(Boolean),Vt=e=>!!e&&!ua(e)&&wt(e).length===1;function _t(e=E()){return{zero:ne("zero",e),max:ne("max",e)}}function an(e=E()){return{new:ge("new",e),rerun:ge("rerun",e)}}function ki(e=E()){return`<span class="resonance-tag">✦ ${a(r("res10FullBadge",{},e))}</span>`}function Za(e){if(!e)return[];if(Array.isArray(e))return e.map(t=>String(t??"").trim());if(typeof e=="string")try{let t=JSON.parse(e);if(Array.isArray(t))return t.map(s=>String(s??"").trim())}catch{}return[]}function Ve(e){let t=Za(e?.team_psychubes),s=Za(e?.team_resonance_codes);return!t.length&&!s.length&&Array.isArray(e?.team_builds)&&(t=e.team_builds.map(n=>String(n?.psychube??"").trim()),s=e.team_builds.map(n=>String(n?.resonance_code??n?.resonanceCode??"").trim())),{psychubes:t,resonanceCodes:s}}function sn(e,t=E()){return e?.isLocal?`<span class="local-record-tag">✦ ${a(r("localRecordTag",{},t))}</span>`:""}function nn(e){let t=String(e??"").trim();if(!t)return"";let s=La(t);if(s)return s;let n=ae(t);return n?n.name:t}function ma(e=[],t="",s=[],n=[]){let o=Array.isArray(e)?e:to(e),c=new Set(be(t).map(Y)),l=Za(s),p=Za(n);for(let u=0;u<4;u++){let m=String(o[u]??"").trim(),d=wt(m).map(nn).filter(Boolean).join("/");I.chars[u]=d,I.carries[u]=Vt(d)&&c.has(Y(d)),I.psychubes[u]=l[u]||"",I.resonanceCodes[u]=p[u]||""}}function rn(){let e=E(),t=[],s=[],n=[],o=[],c=new Set;for(let u=0;u<4;u++){let m=String(I.chars[u]||"").trim(),f=String(I.psychubes[u]||"").trim(),d=String(I.resonanceCodes[u]||"").trim();if(!m){if(f||d)throw new Error(r("errSlotMissingChar",{n:u+1},e));continue}if(Array.from(m).length>40)throw new Error(r("errSlotNameTooLong",{},e));for(let b of wt(m)){let h=Y(b);if(c.has(h))throw new Error(r("errDuplicateMember",{name:U(b,e)},e));c.add(h)}if(d.length>160)throw new Error(r("errResTooLong",{},e));t.push(m),I.carries[u]&&Vt(m)&&s.push(m),n.push(f),o.push(d)}if(t.length<1||t.length>4)throw new Error(r("errTeamCount",{},e));if(!s.length)throw new Error(r("errCarryRequired",{},e));let l=n.some(Boolean),p=o.some(Boolean);return{team:t,carries:s,carry:s.join("/"),psychubes:n,resonanceCodes:o,hasPsychubes:l,hasResonance:p,hasAny:l||p}}function Ja(e){let t=`${e?.code||""} ${e?.message||""} ${e?.details||""}`;return/team_psychubes|team_resonance_codes|42703|PGRST204|schema cache/i.test(t)}function va(){try{let e=localStorage.getItem(_i);if(!e)return{mane:[],flashback:[]};let t=JSON.parse(e);return{mane:Array.isArray(t?.mane)?t.mane:[],flashback:Array.isArray(t?.flashback)?t.flashback:[]}}catch{return{mane:[],flashback:[]}}}function on(e){try{localStorage.setItem(_i,JSON.stringify({mane:Array.isArray(e?.mane)?e.mane:[],flashback:Array.isArray(e?.flashback)?e.flashback:[]}))}catch{}}function qr(e="all"){let t=va();e==="mane"?t.mane=[]:e==="flashback"?t.flashback=[]:(t.mane=[],t.flashback=[]),on(t)}function He(e){return Array.isArray(e)?e.map(t=>({...t})):[]}function Yr(e,t,s){let n=(e||[]).map(o=>({...o,map_scores:Array.isArray(o.map_scores)?o.map_scores.map(c=>({...c})):[]}));if(!t.length)return n;for(let o of t){let c=s.get(o.map_id);if(!c)continue;let l=c.section||"new",p=l==="new"&&c.edition||"",u=o.division,m=BigInt(o.score||0);for(let f of be(o.carry)){let d=Y(f),b=je(f),h=n.find(v=>v.section===l&&v.edition===p&&v.division===u&&Y(v.carry_name)===d);h||(h={section:l,edition:p,division:u,carry_key:b,carry_name:b,total_score:"0",map_count:0,map_scores:[]},n.push(h));let $=h.map_scores.findIndex(v=>v.map_id===c.id),g={name:c.name,team:[...o.team||[]],score:String(m),map_id:c.id,player:o.display_name};$>=0?m>BigInt(h.map_scores[$].score||0)&&(h.map_scores[$]=g):h.map_scores.push(g),h.map_count=h.map_scores.length,h.total_score=String(h.map_scores.reduce((v,S)=>v+BigInt(S.score||0),0n))}}return n}function Je(){let e=yt||{},t=va(),s=t.mane.map(_=>({..._,isLocal:!0})),n=t.flashback.map(_=>({..._,isLocal:!0})),o=He(e.maneMaps).sort((_,T)=>String(T.edition).localeCompare(String(_.edition),"en",{numeric:!0})||_.position-T.position||String(_.name).localeCompare(String(T.name),"zh-CN")),c=new Map(o.map(_=>[_.id,_])),l=new Map,p=[...He(e.maneScores),...s];for(let _ of p){let T=Lt((_.team||[]).map(Y)),y=`${_.map_id}::${_.division}::${T}`,k=l.get(y);(!k||Xe(_,k)<0)&&l.set(y,_)}let u=[...l.values()],m=[...s.map(_=>({..._,approved_at:_.approved_at||_.created_at})),...He(e.maneDailyScores)],f=Yr(e.maneTotals,s,c),d=He(e.fbVersions).sort((_,T)=>String(T.code).localeCompare(String(_.code),"en",{numeric:!0})||Date.parse(T.created_at)-Date.parse(_.created_at)),b=He(e.fbStages),h=new Map(b.map(_=>[_.id,_])),$=new Map,g=[...He(e.fbRecords),...n];for(let _ of g){let T=_.team_key||Lt(_.team||[]),y=`${_.stage_id}::${_.group_code}::${T}`,k=$.get(y);(!k||lt(_,k)<0)&&$.set(y,_)}let v=[...$.values()],S=He(e.fbPlayers),M=He(e.fbCarries);if(n.length){let _=v.filter(T=>T.isLocal);for(let T of _){let y=T.version_id||h.get(T.stage_id)?.version_id||null,k=T.player_id||`local-player:${de(T.display_name)}`;for(let x of[null,y]){let B=S.find(D=>D.version_id===x&&(D.player_id===k||de(D.display_name)===de(T.display_name)));B?B.appearance_count=Number(B.appearance_count||0)+1:S.push({version_id:x,player_id:k,display_name:T.display_name,appearance_count:1})}for(let x of be(T.carry_name)){let B=Y(x),D=je(x);for(let O of[null,y]){let L=M.find(P=>P.version_id===O&&Y(P.carry_name)===B);if(!L)M.push({version_id:O,carry_name:D,challenge_count:1});else{let P=new Set(v.filter(R=>(!O||R.version_id===O)&&be(R.carry_name).some(ie=>Y(ie)===B)).map(R=>h.get(R.stage_id)?.challenge_id||R.stage_id));L.challenge_count=Math.max(Number(L.challenge_count||0),P.size)}}}}}i.maneMaps=o,i.maneScores=u,i.maneTotals=f,i.maneTotalMapIds=e.maneTotalMapIds||[],i.maneDailyScores=m,i.fbVersions=d,i.fbStages=b,i.fbRecords=v,i.fbApprovedRecords=[...He(e.fbApprovedRecords||e.fbRecords),...n],i.fbPlayers=S,i.fbCarries=M,i.fbArchives=He(e.fbArchives),Xa(),i.dataSource=fe()?"offline":"disconnected",i.connected=fe(),i.loading=!1,i.errorNotice=""}function Xa(){if(i.maneMapId){let s=i.maneMaps.find(n=>n.id===i.maneMapId);s&&s.section!==i.maneSection&&(i.maneSection=s.section)}let e=ze();if(e.some(s=>s.id===i.maneMapId)||(i.maneMapId=e[0]?.id||""),i.fbStageId){let s=i.fbStages.find(n=>n.id===i.fbStageId);s&&s.version_id!==i.fbVersionId&&(i.fbVersionId=s.version_id)}i.fbVersions.some(s=>s.id===i.fbVersionId)||(i.fbVersionId=i.fbVersions[0]?.id||"");let t=Le(i.fbVersionId);t.some(s=>s.id===i.fbStageId)||(i.fbStageId=t[0]?.id||"")}function ln(e,t="",s=E()){let n=Ie(e);if(!n)return`<span class="psy-thumb is-fallback ${t}"><span>✦</span></span>`;let o=Ae(n,s),c=gt(n,s);return`
    <span class="psy-thumb ${t}" title="${a(o)} (${n.star}★ · ${a(c)})">
      <img class="psy-thumb-bg" src="${a(na(n.star))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
      <img class="psy-thumb-icon" src="${a(ht(n.id))}" alt="${a(o)}" loading="lazy" decoding="async" />
    </span>`}function Zr(e,t=E()){let s=e.aff||"unknown",n=$e[s]||$e.unknown,o=U(e.name,t),c=Pe(s,t);return`
    <span class="char-picker-card-art">
      <img class="slot-card-bg" src="./assets/uttu/bg_kapaidi.png" alt="" aria-hidden="true" loading="lazy" decoding="async" />
      ${e.portrait?`<img class="slot-portrait" src="${a(e.portrait)}" alt="${a(o)}" loading="lazy" decoding="async" />`:""}
      <img class="slot-rarity-layer" src="${a(Tt(e.star||6))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
      <div class="slot-vignette" aria-hidden="true"></div>
      ${n.icon?`<img class="slot-aff-img" src="${a(n.icon)}" alt="${a(c)}" loading="lazy" decoding="async" />`:""}
    </span>`}function Ci(e,t=E()){let s=String(I.chars[e]||"").trim(),n=Vt(s),o=n?ae(s):null,c=s?U(s,t):"",l=n&&I.carries[e],p=I.psychubes[e]||"",u=p?Ae(p,t):"",m=I.resonanceCodes[e]||"",f=$e[o?.aff||"unknown"]||$e.unknown,d=e+1;return`
    <div class="build-slot-card ${s?"has-char":"is-unfilled"} ${l?"is-carry-slot":""}" data-build-slot="${e}">
      <div class="build-slot-head">
        <div class="build-slot-head-left">
          <span class="build-slot-index">${a(r("slotLabel",{n:d},t))}</span>
          <span class="build-slot-char">${a(c||(e===0?r("slotPendingChar",{},t):r("slotOptional",{},t)))}</span>
        </div>
        <button type="button" class="carry-check-btn ${l?"checked":""}" data-toggle-carry="${e}" role="checkbox" aria-checked="${l}" ${n?"":"disabled"} title="${a(n?r("slotMainDpsTitle",{},t):r("slotMainDpsDisabled",{},t))}">
          <span class="carry-check-box" aria-hidden="true">${l?"✓":""}</span>
          <span>${a(r("slotMainDps",{},t))}</span>
        </button>
      </div>
      <div class="build-slot-squares">
        <div class="picker-slot-wrap">
          <button type="button" class="picker-slot-box char-picker-trigger ${s?"is-selected":""} ${l?"is-carry":""}" data-pick-char="${e}" title="${a(s?`${r("slotPickChar",{},t)} · ${c}`:r("slotPickChar",{},t))}">
            ${s?`<span class="char-slot-thumb">
                   <img class="slot-card-bg" src="./assets/uttu/bg_kapaidi.png" alt="" aria-hidden="true" />
                   ${o?.portrait?`<img class="slot-portrait" src="${a(o.portrait)}" alt="" aria-hidden="true" />`:`<span class="char-slot-mono">${a(tt(c))}</span>`}
                   <img class="slot-rarity-layer" src="${a(Tt(o?.star||6))}" alt="" aria-hidden="true" />
                   ${f.icon?`<img class="char-slot-aff" src="${a(f.icon)}" alt="" aria-hidden="true" />`:""}
                 </span>
                 <span class="picker-slot-name">${a(c)}</span>`:`<span class="picker-slot-plus" aria-hidden="true">＋</span>
                 <span class="picker-slot-label">${a(r("slotPickChar",{},t))}</span>`}
          </button>
          ${s?`<button type="button" class="psy-slot-clear" data-clear-char="${e}" aria-label="${a(r("slotClearChar",{n:d},t))}" title="${a(r("slotClearChar",{n:d},t))}">×</button>`:""}
        </div>

        <div class="picker-slot-wrap">
          <button type="button" class="picker-slot-box ${u?"is-selected":""}" data-pick-psy="${e}" title="${a(u?`${r("slotPickPsy",{},t)} · ${u}`:r("slotPickPsy",{},t))}">
            ${u?`${ln(p,"in-slot",t)}
                 <span class="picker-slot-name">${a(u)}</span>`:`<span class="picker-slot-plus" aria-hidden="true">＋</span>
                 <span class="picker-slot-label">${a(r("slotPickPsy",{},t))}</span>`}
          </button>
          ${u?`<button type="button" class="psy-slot-clear" data-clear-psy="${e}" aria-label="${a(r("slotClearPsy",{n:d},t))}" title="${a(r("slotClearPsy",{n:d},t))}">×</button>`:""}
        </div>
      </div>
      <div class="res-slot-wrap">
        <input type="text" class="res-code-input" data-res-slot="${e}" maxlength="160" autocomplete="off" spellcheck="false" placeholder="${a(r("slotResPlaceholder",{n:d},t))}" value="${a(m)}" aria-label="${a(r("slotResPlaceholder",{n:d},t))}" />
      </div>
    </div>`}function Ei(e=E()){let t=I.chars.map((n,o)=>({c:n,i:o})).filter(n=>n.c),s=t.filter(n=>I.carries[n.i]).map(n=>U(n.c,e));return t.length?r("teamBuilderSummary",{n:t.length,carries:s.length?s.join(" / "):r("teamBuilderNoCarry",{},e)},e):r("teamBuilderEmptyHint",{},e)}function cn(e=E()){return`
    <div class="field build-slots-field">
      <div class="build-slots-label-row">
        <label>${a(r("teamBuilderLabel",{},e))}</label>
        <span class="build-slots-hint" id="teamBuilderSummary">${a(Ei(e))}</span>
      </div>
      <div class="build-slots-grid" id="buildSlotsGrid">
        ${[0,1,2,3].map(t=>Ci(t,e)).join("")}
      </div>
    </div>`}function Ye(){let e=E(),t=z("#buildSlotsGrid");t&&(t.innerHTML=[0,1,2,3].map(o=>Ci(o,e)).join(""));let s=z("#teamBuilderSummary");s&&(s.textContent=Ei(e));let n=z("#maneSubmitForm, #fbSubmitForm");n&&ba(n)}var Qa={mane:"r1999-mane-submit-draft-v1",flashback:"r1999-fb-submit-draft-v1"},Jr=10080*60*1e3;function Ai(e,t){return!t||typeof t!="object"?!1:Array.isArray(t.chars)&&t.chars.some(Boolean)||Array.isArray(t.psychubes)&&t.psychubes.some(Boolean)||Array.isArray(t.resonanceCodes)&&t.resonanceCodes.some(Boolean)?!0:e==="mane"?!!(String(t.display_name||"").trim()||String(t.score||"").trim()||String(t.related_url||"").trim()||String(t.contact||"").trim()):!!(String(t.rounds??"").trim()!==""||t.resonanceTen||String(t.relatedUrl||"").trim()||String(t.contact||"").trim())}function Mi(e){let t=Qa[e];if(!t)return null;try{let s=localStorage.getItem(t);if(!s)return null;let n=JSON.parse(s);return!n||typeof n!="object"?null:n.updatedAt&&Date.now()-Number(n.updatedAt)>Jr?(localStorage.removeItem(t),null):Ai(e,n)?n:null}catch{return null}}function fa(e){let t=Qa[e];if(t)try{localStorage.removeItem(t)}catch{}}function Ti(e){if(ma(),!(!e||typeof e!="object"))for(let t=0;t<4;t++){let s=String(e.chars?.[t]??"").trim();I.chars[t]=s,I.carries[t]=!!(Vt(s)&&e.carries?.[t]),I.psychubes[t]=String(e.psychubes?.[t]??"").trim(),I.resonanceCodes[t]=String(e.resonanceCodes?.[t]??"").trim()}}function ba(e){if(!e||!e.isConnected)return;let t=e.id==="maneSubmitForm"?"mane":e.id==="fbSubmitForm"?"flashback":"";if(!t)return;let s=new FormData(e),n=t==="mane"?{map_id:String(s.get("map_id")??""),division:String(s.get("division")??""),display_name:String(s.get("display_name")??""),score:String(s.get("score")??""),related_url:String(s.get("related_url")??""),contact:String(s.get("contact")??""),chars:[...I.chars],carries:[...I.carries],psychubes:[...I.psychubes],resonanceCodes:[...I.resonanceCodes],updatedAt:Date.now()}:{nickname:String(s.get("nickname")??""),version:String(s.get("version")??""),stage:String(s.get("stage")??""),group:String(s.get("group")??""),rounds:String(s.get("rounds")??""),resonanceTen:s.has("resonanceTen"),relatedUrl:String(s.get("relatedUrl")??""),contact:String(s.get("contact")??""),chars:[...I.chars],carries:[...I.carries],psychubes:[...I.psychubes],resonanceCodes:[...I.resonanceCodes],updatedAt:Date.now()},o=Ai(t,n);try{o?localStorage.setItem(Qa[t],JSON.stringify(n)):localStorage.removeItem(Qa[t])}catch{}let c=e.querySelector("#clearDraftBtn");c&&(c.hidden=!o)}function xi(){let e=new Map;for(let t=0;t<4;t++)if(t!==Z.slotIndex)for(let s of wt(I.chars[t]))e.set(Y(s),t+1);return e}function Di(){let e=E(),t=z("#charPickerOverlay");if(!t)return;let s=Z.choices,n=new Set(s.map(Y));t.querySelectorAll("[data-choose-char]").forEach(l=>{let p=n.has(Y(l.dataset.chooseChar));l.classList.toggle("is-selected",p&&l.classList.contains("char-card-option")),l.classList.toggle("active",p&&l.classList.contains("psy-chip")),l.setAttribute("aria-pressed",String(p))});let o=z("#charPickerSelection");if(o)if(!s.length)o.textContent=w("Select an arcanist or flex wildcard","请选择角色或任意位",e);else{let l=s.map(p=>U(p,e)).join(" / ");o.textContent=s.length>1?`${r("charPickerMultiHint",{n:s.length},e)}: ${l}`:l}let c=z("#confirmCharSelection");c&&(c.disabled=s.length===0)}function ha(){let e=E(),t=z("#charPickerGrid");if(!t)return;let s=de(Z.query),n=xi(),o=Ta.filter(c=>Z.aff!=="all"&&!(c.aff===Z.aff||c.aff==="mineral_star"&&(Z.aff==="mineral"||Z.aff==="star"))||Z.star==="6"&&c.star!==6||Z.star==="5"&&c.star!==5||Z.star==="low"&&c.star>4?!1:s?Et(c.name,s):!0);t.innerHTML=o.length?o.map(c=>{let l=n.get(`char:${c.id}`),p=U(c.name,e),u=Pe(c.aff,e),m=l?w(`In Slot ${l}`,`已在 ${l} 号位`,e):`${c.star}★ · ${u}`;return`
          <button type="button" class="char-card-option ${l?"is-used":""}" data-choose-char="${a(c.name)}" ${l?"disabled":""} title="${a(p)} (${c.star}★${l?` · ${m}`:""})">
            ${Zr(c,e)}
            <span class="char-opt-name">${a(p)}</span>
            <span class="char-opt-meta">${a(m)}</span>
          </button>`}).join(""):`<div class="empty-state" style="grid-column:1/-1;padding:12px"><p>${a(r("charPickerEmpty",{},e))}</p></div>`,t.scrollTop=0,z("#charPickerOverlay")?.querySelectorAll("[data-char-aff], [data-char-star]").forEach(c=>{let l=c.dataset.charAff===Z.aff||c.dataset.charStar===Z.star;c.classList.toggle("active",l),c.setAttribute("aria-pressed",String(l))}),Di()}function dn(){let e=E(),t=z("#charPickerRoot");if(!t)return;if(!Z.open){t.innerHTML="";return}let s=I.chars[Z.slotIndex]||"",n=wt(s).some(c=>!ua(c)&&!ae(c))?s:"",o=Z.slotIndex+1;t.innerHTML=`
    <div class="psy-picker-overlay" id="charPickerOverlay">
      <section class="psy-picker-box" role="dialog" aria-modal="true" aria-label="${a(r("charPickerTitle",{n:o},e))}">
        <button type="button" class="modal-close" data-action="close-char-picker" aria-label="${a(r("btnClose",{},e))}">×</button>
        <div class="modal-eyebrow">${a(w(`ARCANIST CODEX · ${Ta.length} ARCANISTS`,`ARCANIST CODEX · 全角色图鉴（共 ${Ta.length} 名）`,e))}</div>
        <h3>${a(r("charPickerTitle",{n:o},e))}</h3>
        <div class="psy-picker-toolbar">
          <div class="psy-picker-filters">
            <div class="psy-chip-group" role="group" aria-label="${a(r("afflatusFilterAria",{},e))}">
              <button type="button" class="psy-chip ${Z.aff==="all"?"active":""}" data-char-aff="all">${a(r("afflatusAll",{},e))}</button>
              ${wi.map(c=>{let l=$e[c];return`
                  <button type="button" class="psy-chip has-aff-icon ${Z.aff===c?"active":""}" data-char-aff="${c}">
                    <img src="${a(l.icon)}" alt="" aria-hidden="true" />
                    <span>${a(Pe(c,e))}</span>
                  </button>`}).join("")}
            </div>
            <div class="psy-chip-group" role="group" aria-label="${a(r("charPickerAllStars",{},e))}">
              ${[["all",r("charPickerAllStars",{},e)],["6","6★"],["5","5★"],["low",w("≤4★","4★及以下",e)]].map(([c,l])=>`<button type="button" class="psy-chip ${Z.star===c?"active":""}" data-char-star="${c}">${a(l)}</button>`).join("")}
            </div>
          </div>
          <div class="search-input-wrap">
            <img class="search-input-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
            <input id="charPickerSearch" class="filter-input has-icon" type="search" aria-label="${a(r("charPickerSearchPlaceholder",{},e))}" placeholder="${a(r("charPickerSearchPlaceholder",{},e))}" value="${a(Z.query)}" />
          </div>
        </div>
        <div class="psy-chip-group" role="group" aria-label="${a(r("charPickerWildcardHeading",{},e))}">
          ${xa.map(c=>`
            <button type="button" class="psy-chip" data-choose-char="${a(c.cn)}">${a(N(e)?c.en:c.cn)}</button>
          `).join("")}
        </div>
        <div id="charPickerGrid" class="char-picker-grid" style="min-height:0;flex:1 1 auto"></div>
        <div class="char-custom-row" style="align-items:center">
          <small id="charPickerSelection" class="field-hint" role="status" style="flex:1;min-width:0;overflow-wrap:anywhere"></small>
          <button id="confirmCharSelection" type="button" class="copper-btn" data-action="confirm-char-selection">${a(r("charPickerConfirm",{},e))}</button>
        </div>
        <small class="field-hint">${a(r("charPickerSub",{},e))}</small>
        <div class="char-custom-row">
          <input id="charCustomInput" type="text" maxlength="40" aria-label="${a(w("Custom arcanist input","手动填写角色",e))}" placeholder="${a(w("Custom name or flex options separated by /","手动填入角色，备选用 / 隔开",e))}" value="${a(n)}" />
          <button type="button" class="outline-btn" data-action="apply-custom-char">${a(w("Apply","手动填入",e))}</button>
        </div>
      </section>
    </div>`,ha()}function Xr(e){Z.open=!0,Z.slotIndex=e,Z.aff="all",Z.star="all",Z.query="",Z.choices=wt(I.chars[e]),dn(),requestAnimationFrame(()=>z("#charPickerSearch")?.focus())}function $a(){Z.open=!1,dn()}function Qr(e){let t=nn(e),s=Y(t),n=Z.choices;n.some(o=>Y(o)===s)?Z.choices=n.filter(o=>Y(o)!==s):ua(t)?Z.choices=[t]:Z.choices=[...n.filter(o=>!ua(o)),t],Di()}function fi(e){let t=E(),s=e.map(nn),n=s.join("/");if(!s.length||s.some(u=>!u)||Array.from(n).length>40)throw new Error(r("errSlotNameTooLong",{},t));if(s.length>1&&s.some(ua))throw new Error(w("Wildcard slots must be selected alone.","任意位需单独选择。",t));let o=s.map(Y);if(new Set(o).size!==o.length)throw new Error(w("Please pick distinct flex alternatives.","请选择不同的备选角色。",t));let c=xi();for(let u of o)if(c.has(u)){let m=U(s[o.indexOf(u)],t);throw new Error(w(`"${m}" is already in Slot ${c.get(u)}.`,`「${m}」已在 ${c.get(u)} 号位。`,t))}let l=Z.slotIndex;if(z("#fbSubmitForm, #fbEditForm")){let u=I.chars.map((m,f)=>f===l?n:m).filter(Boolean);Ns(u,t)}I.chars[l]=n,Vt(n)||(I.carries[l]=!1),Ye(),$a()}function ga(){let e=E(),t=z("#psyPickerGrid");if(!t)return;let s=te.query,n=bt.filter(o=>te.star!=="all"&&String(o.star)!==te.star||te.tag!=="全部"&&!o.tags.includes(te.tag)?!1:qn(o,s));t.innerHTML=n.length?n.map(o=>{let l=Ie(I.psychubes[te.slotIndex])?.id===o.id||I.psychubes[te.slotIndex]===o.name,p=Ae(o,e),u=gt(o,e);return`
          <button type="button" class="psy-card-option ${l?"is-selected":""}" data-choose-psy="${a(o.name)}" title="${a(p)} (${o.star}★ · ${a(u)} · v${a(o.version)})">
            ${ln(o.id,"in-picker",e)}
            <span class="psy-opt-name">${a(p)}</span>
            <span class="psy-opt-meta">${o.star}★ · ${a(u)}</span>
          </button>`}).join(""):`<div class="empty-state" style="grid-column:1/-1;padding:28px 12px"><p>${a(r("psyPickerEmpty",{},e))}</p></div>`,t.scrollTop=0,z("#psyPickerOverlay")?.querySelectorAll("[data-psy-star], [data-psy-tag]").forEach(o=>{let c=o.dataset.psyStar===te.star||o.dataset.psyTag===te.tag;o.classList.toggle("active",c),o.setAttribute("aria-pressed",String(c))})}function pn(){let e=E(),t=z("#psyPickerRoot");if(!t)return;if(!te.open){t.innerHTML="";return}let s=te.slotIndex+1,n=te.charName?U(te.charName,e):"",o=n?`${r("psyPickerTitle",{n:s},e)} · ${n}`:r("psyPickerTitle",{n:s},e);t.innerHTML=`
    <div class="psy-picker-overlay" id="psyPickerOverlay">
      <section class="psy-picker-box" role="dialog" aria-modal="true" aria-label="${a(o)}">
        <button type="button" class="modal-close" data-action="close-psy-picker" aria-label="${a(r("btnClose",{},e))}">×</button>
        <div class="modal-eyebrow">${a(w(`PSYCHUBE CODEX · ${bt.length} PSYCHUBES`,`PSYCHUBE CODEX · 官方心相图鉴（共 ${bt.length} 张）`,e))}</div>
        <h3>${a(o)}</h3>
        <div class="psy-picker-toolbar">
          <div class="psy-picker-filters">
            <div class="psy-chip-group" role="group" aria-label="${a(r("charPickerAllStars",{},e))}">
              ${[["all",r("charPickerAllStars",{},e)],["6","6★"],["5","5★"],["4","4★"]].map(([c,l])=>`<button type="button" class="psy-chip ${te.star===c?"active":""}" data-psy-star="${c}">${a(l)}</button>`).join("")}
            </div>
            <div class="psy-chip-group" role="group" aria-label="${a(w("Filter by Psychube tag","按定位系别筛选心相",e))}">
              ${xs.map(c=>`<button type="button" class="psy-chip ${te.tag===c.key?"active":""}" data-psy-tag="${a(c.key)}">${a(Ds(c.key,e))}</button>`).join("")}
            </div>
          </div>
          <div class="search-input-wrap">
            <img class="search-input-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
            <input id="psyPickerSearch" class="filter-input has-icon" type="search" aria-label="${a(r("psyPickerSearchPlaceholder",{},e))}" placeholder="${a(r("psyPickerSearchPlaceholder",{},e))}" value="${a(te.query)}" />
          </div>
        </div>
        <div id="psyPickerGrid" class="psy-picker-grid"></div>
      </section>
    </div>`,ga()}function eo(e){te.open=!0,te.slotIndex=e,te.charName=String(I.chars[e]||"").trim(),te.star="all",te.tag="全部",te.query="",pn(),requestAnimationFrame(()=>z("#psyPickerSearch")?.focus())}function ya(){te.open=!1,pn()}function es(){return globalThis.crypto?.randomUUID?crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function de(e){return String(e??"").normalize("NFKC").trim().toLowerCase()}function be(e){return String(e??"").split(/[/／、]/).map(t=>t.trim()).filter(Boolean)}function to(e){return String(e??"").split(/[、，,;；\n]+/).map(t=>t.trim()).filter(Boolean)}function Sa(e){let t=String(e??"").trim();if(!t)return"";let s;try{s=new URL(t)}catch{throw new Error(r("errUrlInvalid"))}if(!["http:","https:"].includes(s.protocol)||s.username||s.password||/[\s\\]/u.test(t)||s.href.length>2048)throw new Error(r("errUrlInvalid"));return s.href}function wa(e,t=r("relatedLink")){try{let s=Sa(e);return s?`<a class="text-link-btn" href="${a(s)}" target="_blank" rel="noopener noreferrer ugc">${a(t)}</a>`:""}catch{return""}}function Te(e,t){return e.map(([s,n])=>`<option value="${a(s)}"${s===t?" selected":""}>${a(n)}</option>`).join("")}function Q(e){clearTimeout(ui);let t=z("#toast");t&&(t.textContent=e,t.classList.add("visible"),ui=setTimeout(()=>t.classList.remove("visible"),3800))}async function Va(e){let t=String(e??"");if(navigator.clipboard?.writeText)try{await navigator.clipboard.writeText(t);return}catch{}let s=document.createElement("textarea");s.value=t,s.setAttribute("readonly",""),s.style.position="fixed",s.style.opacity="0",document.body.appendChild(s),s.select();let n=document.execCommand("copy");if(s.remove(),!n)throw new Error(r("toastCopyFailed"))}function we(e,t=!1){z("#modalRoot").innerHTML=`
    <div class="modal-overlay" id="modalOverlay">
      <section class="modal-box ${t?"wide":""}" role="dialog" aria-modal="true">
        <button type="button" class="modal-close" data-action="close-modal" aria-label="${a(r("btnClose"))}">×</button>
        ${e}
      </section>
    </div>`}var da="";function _a(e,t=E()){return N(t)?e==="fb-board"?`
      <div class="global-server-notice is-warning" role="note">
        <div class="global-server-notice-body">
          <span class="global-server-notice-tag">${a(r("globalFbNoticeTag",{},t))}</span>
          <p>${a(r("globalFbBoardNotice",{},t))}</p>
        </div>
        <button type="button" class="outline-btn global-server-notice-cta" data-action="switch-to-mane">${a(r("globalFbBoardCta",{},t))}</button>
      </div>`:e==="fb-submit"?`
      <div class="global-server-notice is-warning in-modal" role="note">
        <div class="global-server-notice-body">
          <span class="global-server-notice-tag">${a(r("globalFbNoticeTag",{},t))}</span>
          <p>${a(r("globalFbSubmitNotice",{},t))}</p>
        </div>
        <button type="button" class="outline-btn global-server-notice-cta" data-action="switch-to-mane-submit">${a(r("globalFbSubmitCta",{},t))}</button>
      </div>`:`
    <div class="global-server-notice is-welcome${e==="mane-welcome"?" in-modal":""}" role="note">
      <div class="global-server-notice-body">
        <span class="global-server-notice-tag">${a(r("globalManeNoticeTag",{},t))}</span>
        <p>${a(r("globalManeSubmitNotice",{},t))}</p>
      </div>
    </div>`:""}function jt(e){da&&(URL.revokeObjectURL(da),da=""),e&&(e.innerHTML="",e.hidden=!0)}function un(e,t,s=""){if(!e||!t)return;let n=e.querySelector(".proof-upload-meta");if(!n)return;let o=w("Click image to zoom","点击图片可放大"),c=qe(t.size);n.textContent=`${t.name} · ${c}${s?` · ${s}`:""} (${o})`}function Li(e,t,s=""){jt(e);let n=is(t);if(!e||!t||!n||t.size>ns)return;da=URL.createObjectURL(t);let o=w("Click image to zoom","点击图片可放大");e.innerHTML=`<img src="${a(da)}" alt="${a(w("Screenshot preview","已选截图预览"))}" title="${a(o)}" /><span class="proof-upload-meta"></span>`,un(e,t,s),e.hidden=!1}function ao(e,t=w("Screenshot zoom preview","截图放大预览")){if(!e)return;ts();let s=document.createElement("div");s.id="proofLightboxOverlay",s.className="proof-lightbox-overlay",s.setAttribute("role","dialog"),s.setAttribute("aria-modal","true"),s.innerHTML=`<button type="button" class="proof-lightbox-close" data-action="close-lightbox" aria-label="${a(r("btnClose"))}">×</button><img src="${a(e)}" alt="${a(t)}" />`,s.addEventListener("click",n=>{(n.target===s||n.target.closest('[data-action="close-lightbox"]'))&&ts()}),document.body.append(s)}function ts(){z("#proofLightboxOverlay")?.remove()}function Me(){i.activeDossierModal=null,ts(),jt(),$a(),ya(),z("#modalRoot").innerHTML="",ls()}function Pi(e){return new Promise((t,s)=>{if(!e?.size){s(new Error(w("Screenshot file is empty.","截图文件为空。")));return}let n=new FileReader;n.onerror=()=>s(new Error(w("Failed to read screenshot file.","截图读取失败。"))),n.onload=()=>{let o=new Image;o.onload=()=>t(o),o.onerror=()=>s(new Error(w("Screenshot could not be decoded. Please check the image file.","截图无法解码，请检查图片是否损坏。"))),o.src=n.result},n.readAsDataURL(e)})}async function J(e){let t=await e,{data:s,error:n,status:o}=t||{};if(n){if(o&&!n.status)try{n.status=o}catch{}throw n}return s}function so(e){let t=Number(e?.status??e?.statusCode??0);if(t>=400&&t<500&&t!==429&&t!==408)return!1;let s=String(e?.code||"");if(s&&(/^(22|23|42)/.test(s)||s==="PGRST116"||s==="PGRST301"))return!1;if(t>=500||t===429||t===408||t===0)return!0;let n=String(e?.message||"");return/fetch|network|timeout|500|502|503|504|temporarily|gateway/i.test(n)}async function $t(e,t=2,s=450){let n;for(let o=0;o<=t;o++)try{return await e()}catch(c){if(n=c,o>=t||!so(c))throw c;await new Promise(l=>setTimeout(l,s*(o+1)))}throw n}async function no(e,t,s="*",n=null){let o=[];for(let c=0;;c+=500){let l=await $t(()=>{let p=j.from(e).select(s);n&&(p=n(p));for(let u of t)p=p.order(u);return J(p.range(c,c+499))});if(o.push(...l||[]),!l||l.length<500)return o}}function Xe(e,t){let s=BigInt(e.score||0),n=BigInt(t.score||0);return s!==n?n>s?1:-1:Date.parse(e.created_at)-Date.parse(t.created_at)||String(e.id).localeCompare(String(t.id))}function lt(e,t){return Number(e.rounds)-Number(t.rounds)||Date.parse(e.created_at)-Date.parse(t.created_at)||String(e.id).localeCompare(String(t.id))}var Ri="r1999-live-swr-v2",io=1440*60*1e3,Se={maneCore:!1,maneTotals:!1,maneDaily:!1,fbCore:!1,fbCarries:!1,fbPlayers:!1},Be=new Map;function ro(){try{return Object.keys(localStorage).some(e=>e.startsWith("sb-")&&e.endsWith("-auth-token")&&!!localStorage.getItem(e))}catch{return!1}}function oo(){try{let e=String(location.hash||""),t=String(location.search||"");return/(?:access_token=|refresh_token=|code=|type=magiclink|type=recovery)/i.test(`${e}&${t}`)}catch{return!1}}async function St(e){let t=window.LEADERBOARD_CONFIG;if(!t?.supabaseUrl||!t?.supabaseAnonKey)throw new Error(w("Missing Supabase configuration in config.js.","缺少 config.js 后端配置。"));let s=t.supabaseUrl.replace(/\/+$/,""),n=await fetch(`${s}/rest/v1/${e}`,{headers:{apikey:t.supabaseAnonKey,Authorization:`Bearer ${t.supabaseAnonKey}`,Accept:"application/json"}}),o=await n.text(),c=null;if(o)try{c=JSON.parse(o)}catch{c=null}if(!n.ok){let l=c&&(c.message||c.error_description||c.error)||`HTTP ${n.status}`,p=new Error(l);throw p.status=n.status,c?.code&&(p.code=c.code),p}return Array.isArray(c)||c&&typeof c=="object"?c:[]}async function Bt(e,t,s="*",n=""){let o=(t||[]).map(u=>u.includes(".")?u:`${u}.asc`).join(","),c=[`select=${encodeURIComponent(s)}`];n&&c.push(n),o&&c.push(`order=${encodeURIComponent(o)}`);let l=c.join("&"),p=[];for(let u=0;;u+=500){let m=await $t(()=>St(`${e}?${l}&offset=${u}&limit=500`));if(p.push(...m||[]),!m||m.length<500)return p}}function Ot(e){return!!(e.source_stage_id&&e.source_stage_id!==e.stage_id)}function os(){let e=new Map;for(let t of i.fbRecords)(!e.has(t.id)||!Ot(t))&&e.set(t.id,t);return[...e.values()]}function lo(e){let t=Array.isArray(e?.team)?e.team:[];if(!t.length)return[];if(!!e.source_history_id&&t.length<=1)return[{chars:null,displayTeam:t}];let n=t.map(l=>String(l??"").split(/[\/／]/).map(p=>p.trim()).filter(Boolean)),o=[];return n.forEach((l,p)=>{l.length>1&&o.push(p)}),o.length>1||n.some(l=>l.length===0)?[{chars:null,displayTeam:t}]:(o.length===1?n[o[0]].map(l=>n.map((p,u)=>u===o[0]?l:p[0])):[n.map(l=>l[0])]).map(l=>({chars:l.map(p=>p.normalize("NFKC").trim().toLowerCase()).sort(),displayTeam:l}))}function co(e,t,s,n){let o=new Map((t||[]).map(d=>[d.id,d.display_name])),c=new Map((s||[]).map(d=>[d.id,d])),l=new Map((n||[]).filter(d=>!d.archived_at).map(d=>[d.id,d])),p=new Map;for(let d of e||[]){let b=c.get(d.stage_id);if(!b)continue;let h=l.get(b.version_id);if(h)for(let $ of lo(d)){let g=$.chars?`${d.stage_id}::${d.group_code}::C::${JSON.stringify($.chars)}`:`${d.stage_id}::${d.group_code}::L::${d.team_key||""}`,v={row:d,stage:b,version:h,chars:$.chars,charSet:$.chars?new Set($.chars):null,displayTeam:$.displayTeam},S=p.get(g);(!S||lt(v.row,S.row)<0)&&p.set(g,v)}}let u=new Map;for(let d of p.values()){let b=`${d.row.stage_id}::${d.row.group_code}`;u.has(b)||u.set(b,[]),u.get(b).push(d)}let m=new Map;for(let d of u.values())for(let b of d){if(b.chars&&b.row.group_code!=="max"&&d.some(v=>v.chars&&v.chars.length<b.chars.length&&v.chars.every(S=>b.charSet.has(S))))continue;let h=`${b.row.stage_id}::${b.row.id}`,$=m.get(h);$?b.displayTeam.forEach((g,v)=>{$.slotSets[v]&&$.slotSets[v].add(g)}):($={row:b.row,stage:b.stage,version:b.version,slotSets:b.displayTeam.map(g=>new Set([g]))},m.set(h,$))}let f=[];for(let d of m.values()){let b=d.row;f.push({id:b.id,player_id:b.player_id,stage_id:b.stage_id,source_stage_id:b.source_stage_id||b.stage_id,group_code:b.group_code,team:d.slotSets.map(h=>[...h].sort().join("/")),team_key:b.team_key,carry_name:b.carry_name,rounds:b.rounds,created_at:b.created_at,display_name:b.credited_player||o.get(b.player_id)||"",stage_no:d.stage.stage_no,stage_name:d.stage.name,version_id:d.stage.version_id,version_name:d.version.label||d.version.code||"",related_url:b.related_url||null,resonance_ten:b.resonance_ten,team_psychubes:b.team_psychubes||null,team_resonance_codes:b.team_resonance_codes||null})}return f}function Ii(e,t){let s=new Map((t||[]).map(o=>[o.id,o])),n=new Map;for(let o of e||[]){let c=s.get(o.stage_id)?.challenge_id||o.stage_id,l=o.version_id||s.get(o.stage_id)?.version_id||null;for(let p of be(o.carry_name)){let u=l?[l,null]:[null];for(let m of u){let f=`${m||"ALL"}\0${p}`,d=n.get(f);d||(d={version_id:m,carry_name:p,challenges:new Set},n.set(f,d)),d.challenges.add(c)}}}return[...n.values()].map(({version_id:o,carry_name:c,challenges:l})=>({version_id:o,carry_name:c,challenge_count:l.size}))}function po(){try{let e=localStorage.getItem(Ri);if(!e)return!1;let t=JSON.parse(e);return!t||!Number.isFinite(t.ts)||Date.now()-t.ts>io?!1:(Array.isArray(t.maneMaps)&&t.maneMaps.length&&(i.maneMaps=t.maneMaps),Array.isArray(t.maneScores)&&t.maneScores.length&&(i.maneScores=t.maneScores),Array.isArray(t.fbVersions)&&t.fbVersions.length&&(i.fbVersions=t.fbVersions),Array.isArray(t.fbStages)&&t.fbStages.length&&(i.fbStages=t.fbStages),Array.isArray(t.fbRecords)&&t.fbRecords.length&&(i.fbRecords=t.fbRecords,i.fbCarries=Ii(i.fbRecords,i.fbStages),i.fbPlayers=[]),Array.isArray(t.fbArchives)&&(i.fbArchives=t.fbArchives),Xa(),i.mode==="flashback"?i.fbRecords.length>0:i.maneScores.length>0)}catch{return!1}}function bi(){try{let e={ts:Date.now(),maneMaps:i.maneMaps,maneScores:i.maneScores,fbVersions:i.fbVersions,fbStages:i.fbStages,fbRecords:i.fbRecords,fbArchives:i.fbArchives};localStorage.setItem(Ri,JSON.stringify(e))}catch{}}function ze(e=i.maneSection){return i.maneMaps.filter(t=>t.section===e)}var mn=["map_1","map_2","map_3"];async function fn(){let[e]=await $t(()=>St("mane_total_maps?select=map_1,map_2,map_3")),t=mn.map(s=>e?.[s]);if(t.some(s=>!s)||new Set(t).size!==3)throw new Error(w("Could not load the current three bosses.","本期总分榜选图加载失败，请刷新重试。"));return t}function Bi(){let e=i.maneTotalMapIds.map(t=>i.maneMaps.find(s=>s.id===t));return e.length===3&&e.every(Boolean)?e:[]}function Fi(e){return i.manePage!=="totals"?ge(i.maneSection,e):i.maneTotalSection==="new"?r("currentThree",{},e):ge("rerun",e)}function vt(e){return!!e&&(!e.opens_at||Date.parse(e.opens_at)<=Date.now())}function Ht(e){return!!e&&(!e.opens_at||Date.parse(e.opens_at)<=Date.now())}function Le(e){return i.fbStages.filter(t=>t.version_id===e).sort((t,s)=>t.stage_no-s.stage_no)}function uo(e){return i.fbStages.filter(t=>t.challenge_id===e.challenge_id).length}function Ni(){let e=(location.hash||"").replace(/^#/,"");if(!e)return;let[t,s=""]=e.split("?"),[n,o]=t.split("/"),c=new URLSearchParams(s),l=c.get("rec");if(n==="mane"){if(i.mode="mane",["scores","totals","daily","players","rules"].includes(o)&&(i.manePage=o),i.manePage==="daily"){let p=c.get("date");i.maneDaily.date=p&&/^\d{4}-\d{2}-\d{2}$/.test(p)?p:"";let u=c.get("div");i.maneDaily.division=u==="zero"||u==="max"?u:"",i.maneDaily.map=c.get("map")||""}else if(i.manePage==="players"){let p=c.get("scope");["all","new","rerun"].includes(p)&&(i.manePlayerScope=p);let u=c.get("div");["all","zero","max"].includes(u)&&(i.manePlayerDiv=u)}else{let p=c.get("sec");i.manePage==="totals"?i.maneTotalSection=p==="rerun"?"rerun":"new":(p==="new"||p==="rerun")&&(i.maneSection=p);let u=c.get("div");(u==="zero"||u==="max")&&(i.maneDivision=u);let m=c.get("map");m&&(i.maneMapId=m)}i.maneMechOpen=c.get("mech")==="1",l?(i.highlightRecordId=`mane-${l}`,Ze=`mane-${l}`):i.highlightRecordId=""}else if(n==="flashback"){i.mode="flashback",["leaderboard","carries","players","rules"].includes(o)&&(i.fbPage=o);let p=c.get("ver");p&&(i.fbVersionId=p);let u=c.get("stage");u&&(i.fbStageId=u);let m=c.get("grp");(m==="zero"||m==="max")&&(i.fbGroup=m);let f=c.get("scope");(f==="period"||f==="all")&&(i.fbCarryScope=f);let d=c.get("metric");(d==="appearance_count"||d==="challenge_count")&&(i.fbCarryMetric=d),i.fbResonanceOnly=!l&&i.fbGroup==="zero"&&c.get("res10")==="1",i.fbMechOpen=c.get("mech")==="1",l?(i.highlightRecordId=`fb-${l}`,Ze=`fb-${l}`):i.highlightRecordId=""}}function mo(){if(i.loading&&!i.maneMaps.length&&!i.fbVersions.length)return;let e=i.mode==="mane"?i.manePage:i.fbPage,t=new URLSearchParams;i.mode==="mane"?e==="scores"?(t.set("sec",i.maneSection),i.maneMapId&&t.set("map",i.maneMapId),t.set("div",i.maneDivision),i.maneMechOpen&&t.set("mech","1"),i.highlightRecordId.startsWith("mane-")&&t.set("rec",i.highlightRecordId.slice(5))):e==="totals"?(t.set("sec",i.maneTotalSection),t.set("div",i.maneDivision)):e==="daily"?(i.maneDaily.date&&t.set("date",i.maneDaily.date),i.maneDaily.division&&t.set("div",i.maneDaily.division),i.maneDaily.map&&t.set("map",i.maneDaily.map)):e==="players"&&(i.manePlayerScope!=="all"&&t.set("scope",i.manePlayerScope),i.manePlayerDiv!=="all"&&t.set("div",i.manePlayerDiv)):e==="leaderboard"?(i.fbVersionId&&t.set("ver",i.fbVersionId),i.fbStageId&&t.set("stage",i.fbStageId),t.set("grp",i.fbGroup),i.fbGroup==="zero"&&i.fbResonanceOnly&&t.set("res10","1"),i.fbMechOpen&&t.set("mech","1"),i.highlightRecordId.startsWith("fb-")&&t.set("rec",i.highlightRecordId.slice(3))):e==="carries"?(i.fbCarryScope!=="period"&&t.set("scope",i.fbCarryScope),i.fbCarryScope==="period"&&i.fbVersionId&&t.set("ver",i.fbVersionId),i.fbCarryMetric!=="appearance_count"&&t.set("metric",i.fbCarryMetric)):e==="players"&&i.fbVersionId&&t.set("ver",i.fbVersionId);let s=t.toString(),n=`#${i.mode}/${e}${s?`?${s}`:""}`;if(location.hash!==n)try{history.replaceState(null,"",`${location.search||""}${n}`)}catch{}}function fo(e){try{let t=new URL(location.href);t.searchParams.set("lang",e),history.replaceState(null,"",`${t.pathname}${t.search}${t.hash}`)}catch{}}function hi(e){let t=E(),n=`${location.origin&&location.origin!=="null"?location.origin:""}${location.pathname}?lang=${encodeURIComponent(t)}`;if(e.mode==="mane"){if(!e.rank&&e.dailyDate){let l=new URLSearchParams({date:e.dailyDate});return e.division&&l.set("div",e.division),e.mapId&&l.set("map",e.mapId),`${n}#mane/daily?${l.toString()}`}let c=new URLSearchParams({sec:e.section||i.maneSection,map:e.mapId||i.maneMapId,div:e.division||i.maneDivision,rec:String(e.recordId||"")});return`${n}#mane/scores?${c.toString()}`}let o=new URLSearchParams({ver:e.versionId||i.fbVersionId,stage:e.stageId||i.fbStageId,grp:e.group||i.fbGroup,rec:String(e.recordId||"")});return`${n}#flashback/leaderboard?${o.toString()}`}async function Gt(){if(j)return j;let e=window.LEADERBOARD_CONFIG;if(!e?.supabaseUrl||!e?.supabaseAnonKey)throw new Error(w("Missing Supabase configuration in config.js.","缺少 config.js 后端配置。"));let t=await Or().catch(()=>null),s=t?.createClient||t?.default?.createClient||globalThis.supabase?.createClient;if(typeof s!="function"){let n=["https://fastly.jsdelivr.net/npm/@supabase/supabase-js@2/+esm","https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm","https://esm.sh/@supabase/supabase-js@2"],o=new Function("u","return import(u)"),c;for(let l of n)try{let p=await o(l);if(typeof p?.createClient=="function"){s=p.createClient;break}}catch(p){c=p}if(typeof s!="function")throw c||new Error(w("Failed to initialize Supabase client.","初始化数据库连接失败。"))}return j=s(e.supabaseUrl,e.supabaseAnonKey),mi||(mi=!0,j.auth.onAuthStateChange((n,o)=>{setTimeout(()=>Kt(o).catch(()=>{}),0)})),j}async function ct(e,{force:t=!1,silentRender:s=!1}={}){if(!t&&Se[e])return;if(Be.has(e))return Be.get(e);let n=(async()=>{if(e==="maneCore"){let[o,c]=await Promise.all([$t(()=>St("mane_maps?select=id%2Cname%2Csection%2Cedition%2Cposition%2Copens_at%2Cactive&active=eq.true")),Bt("mane_leaderboard",["id"])]);i.maneMaps=(o||[]).sort((l,p)=>String(p.edition).localeCompare(String(l.edition),"en",{numeric:!0})||l.position-p.position||String(l.name).localeCompare(String(p.name),"zh-CN")),i.maneScores=c||[],Se.maneCore=!0,Xa(),bi(),i.dataSource="live",i.connected=!0,i.errorNotice="",i.loading=!1}else if(e==="maneTotals"){i.maneTotalsFailed=!1;let[o,c]=await Promise.all([Bt("mane_carry_total_leaderboard",["section","edition","division","carry_key"]),fn()]).catch(l=>{throw i.maneTotalsFailed=!0,i.maneTotalMapIds=[],l});!Be.has("maneCore")&&c.some(l=>!i.maneMaps.some(p=>p.id===l))&&await ct("maneCore",{force:!0,silentRender:!0}),i.maneTotals=o,i.maneTotalMapIds=c,Se.maneTotals=!0}else if(e==="maneDaily")i.maneDailyScores=await Bt("mane_daily_scores",["id"],"id,map_id,division,display_name,carry,team,score,approved_at,related_url"),Se.maneDaily=!0;else if(e==="fbCore"){let[o,c,l,p,u]=await Promise.all([$t(()=>St("versions?select=id%2Ccode%2Clabel%2Ccreated_at%2Carchived_at%2Copens_at")),$t(()=>St("stages?select=id%2Cversion_id%2Cstage_no%2Cname%2Cchallenge_id")),$t(()=>St("historical_records?select=id%2Cstage_id%2Cgroup_code%2Cdisplay_order%2Ccarry_names%2Clineup_label%2Ccredited_player")),Bt("flashback_rank_entries",["stage_id","id"]),Bt("profiles",["id"],"id,display_name")]),m=(o||[]).filter(d=>!d.archived_at);i.fbVersions=m.sort((d,b)=>String(b.code).localeCompare(String(d.code),"en",{numeric:!0})||Date.parse(b.created_at)-Date.parse(d.created_at)),i.fbStages=c||[],i.fbArchives=l||[];let f=new Map((u||[]).map(d=>[d.id,d.display_name]));i.fbApprovedRecords=(p||[]).filter(d=>!Ot(d)).map(d=>({...d,display_name:d.credited_player||f.get(d.credited_profile_id||d.player_id)||""})),i.fbRecords=co(p,u,i.fbStages,o),i.fbCarries=Ii(i.fbRecords,i.fbStages),i.fbPlayers=[],Se.fbCore=!0,Se.fbCarries=!0,Se.fbPlayers=!0,Xa(),bi(),i.dataSource="live",i.connected=!0,i.errorNotice="",i.loading=!1}})().finally(()=>{Be.delete(e)});Be.set(e,n),await n,s||H()}function zi(){if(i.mode==="flashback")return["fbCore"];let e=["maneCore"];return i.manePage==="totals"?e.push("maneTotals"):i.manePage==="daily"&&e.push("maneDaily"),e}async function la({force:e=!1}={}){let t=window.LEADERBOARD_CONFIG;if(!t?.supabaseUrl||!t?.supabaseAnonKey||fe()&&i.dataSource==="offline")return;let s=zi().filter(n=>e||!Se[n]&&!Be.has(n));if(s.length)try{await Promise.all(s.map(n=>ct(n,{force:e})))}catch(n){console.warn("View slice load failed:",n),s.includes("maneTotals")&&H()}}async function ji({silent:e=!1,force:t=!0}={}){if(!i.syncingLive){i.syncingLive=!0,ds();try{await ot({keepOfflineOnFail:!0,force:t}),i.dataSource==="live"&&!e&&Q(r("offlineSyncOk"))}catch(s){console.warn("Live sync failed:",s),!i.maneMaps.length&&!i.fbStages.length&&(await Nt(),Je()),fe()?(i.dataSource="offline",i.connected=!0,i.errorNotice=""):!i.maneScores.length&&!i.fbRecords.length&&(i.dataSource="disconnected",i.connected=!1,i.errorNotice=r("offlineSyncFail")),i.loading=!1,e||Q(r("offlineSyncFail"))}finally{i.syncingLive=!1,H()}}}async function ot({keepOfflineOnFail:e=!1,force:t=!0}={}){if(fe()&&i.dataSource==="offline"&&!j){await Nt(),Je(),H();return}await Ya;let s=[...rt];rt.clear();let n=i.mode==="flashback"?i.fbRecords.length>0:i.maneScores.length>0;n||(i.loading=!0),ds();try{let o=zi();await Promise.all(o.map(c=>ct(c,{force:t,silentRender:!0}))),i.dataSource="live",i.connected=!0,i.errorNotice="",i.loading=!1,H()}catch(o){if(s.forEach(c=>{rt.add(c)}),console.error(o),!i.maneMaps.length&&!i.fbStages.length&&(await Nt(),Je()),fe()&&e)throw i.dataSource="offline",i.connected=!0,i.errorNotice="",o;if(n||(i.dataSource="disconnected",i.connected=!1,i.errorNotice=r("offlineSyncFail")),e)throw o}finally{i.loading=!1,H(),i.connected&&i.dataSource==="live"&&ls()}}var rt=new Set,Ya=null;function ls(){if(i.dataSource!=="live"||Ya||!rt.size||i.loading||z("#modalOverlay"))return;let e=[...rt];rt.clear();let t=e.map(async s=>{if(s==="mane"){Se.maneCore=!1;let n=["maneCore"];(Se.maneTotals||i.manePage==="totals")&&n.push("maneTotals"),(Se.maneDaily||i.manePage==="daily")&&n.push("maneDaily"),await Promise.all(n.map(o=>ct(o,{force:!0,silentRender:!0})))}else Se.fbCore=!1,Se.fbCarries=!1,Se.fbPlayers=!1,await ct("fbCore",{force:!0,silentRender:!0})});Ya=Promise.allSettled(t).then(s=>{let n=!1;for(let[o,c]of s.entries())c.status!=="fulfilled"&&(rt.add(e[o]),n=!0,console.error(c.reason));Ya=null,s.some(o=>o.status==="fulfilled")&&H(),n||ls()})}async function Kt(e){if(j){try{let t=e;if(t===void 0&&(t=(await J(j.auth.getSession())).session),i.session=t||null,i.user=t?.user||null,i.profile=null,i.isAdmin=!1,i.user){let[s,n]=await Promise.all([j.from("profiles").select("id,display_name").eq("id",i.user.id).maybeSingle(),j.rpc("is_admin")]);s.error||(i.profile=s.data||null),n.error||(i.isAdmin=!!n.data)}}catch(t){console.error(t)}ds()}}function Ut(e,t,s=""){return`
    <div class="ig-heading">
      <span class="ig-heading-left">
        <span class="ig-tri" aria-hidden="true">▶</span>
        <span class="ig-cn">${a(e)}</span>
        <span class="ig-bar" aria-hidden="true"></span>
        <span class="ig-en">${a(t)}</span>
      </span>
      ${s?`<span class="ig-right">${a(s)}</span>`:""}
    </div>`}function bn(e){return Array.isArray(e)&&e.length===1&&!ae(e[0])&&(/[+/／]/.test(e[0])||e[0].length>=4)}function Oi(e,t){if(!t)return!0;let s=Qt(e);return s===t||s==="mineral_star"&&(t==="mineral"||t==="star")}function cs(e,t,s,n=E()){let o=N(n)?"en":"zh-CN",c=new Map;for(let l of e){let p=t==="member"?At(l.team,s(l)):be(s(l)),u=new Set;for(let m of p){if(!ae(m)&&t==="member")continue;let f=Y(m);if(!f||u.has(f))continue;u.add(f);let d=U(m,n),b=ae(m),h=c.get(f);h?h.count+=1:c.set(f,{label:d,count:1,portrait:b?.portrait||"",char:b})}}return[...c.entries()].sort((l,p)=>p[1].count-l[1].count||l[1].label.localeCompare(p[1].label,o))}function Hi(e,t,s,n,o=E()){let c=cs(e,"carry",t,o).slice(0,4);return c.length?`
    <div class="sidebar-meta-widget">
      ${Ut(r("headingTopCarries",{},o),r("headingTopCarriesEn",{},o),w("RUNS","出场次数",o))}
      <div class="meta-carry-list">
        ${c.map(([l,p])=>{let u=s===l,m=N(o)?p.count===1?"1 run":`${p.count} runs`:`${p.count} 次`;return`
            <button type="button" class="meta-carry-row ${u?"active":""}" data-meta-carry="${a(l)}" data-meta-mode="${a(n)}" title="${a(p.label)} · ${a(oe(p.count,o))}">
              <span class="meta-carry-avatar">
                ${p.portrait?`<img src="${a(p.portrait)}" alt="${a(p.label)}" loading="lazy" decoding="async" />`:`<span class="char-slot-mono">${a(tt(p.label))}</span>`}
              </span>
              <span class="meta-carry-info">
                <span class="meta-carry-top">
                  <span class="meta-carry-name">${a(p.label)}</span>
                  <span class="meta-carry-count">${a(m)}</span>
                </span>
              </span>
            </button>`}).join("")}
      </div>
    </div>`:`
      <div class="sidebar-meta-widget">
        ${Ut(r("headingTopCarries",{},o),r("headingTopCarriesEn",{},o),w("RUNS","出场次数",o))}
        <p class="sidebar-note" style="margin:0">${a(r("topCarriesEmpty",{},o))}</p>
      </div>`}function Gi(e,t,s=E()){return`
    <div class="aff-filter-row" role="group" aria-label="${a(r("afflatusFilterAria",{},s))}">
      ${wi.map(n=>{let o=$e[n],c=Pe(n,s),l=e===n;return`
          <button type="button" class="aff-filter-btn ${l?"active":""}" ${t}="${n}" aria-pressed="${l}" title="${a(r("afflatusOnlyTitle",{aff:c},s))}">
            <img src="${a(o.icon)}" alt="" aria-hidden="true" />
            <span>${a(c)}</span>
          </button>`}).join("")}
    </div>`}function bo(e,t=E()){let s=String(e??"").trim();if(!s)return"";let n=Ie(s),o=Ae(n||s,t),c=`data-open-psy="${a(n?n.id:s)}" role="button" tabindex="0"`;if(!n)return`
      <div class="slot-psy-dock is-clickable" ${c} aria-label="${a(o)}">
        <span class="slot-psy-frame"><span>✦</span></span>
        <span class="slot-psy-tooltip">${a(o)}</span>
      </div>`;let l=gt(n,t);return`
    <div class="slot-psy-dock is-clickable" ${c} aria-label="${a(o)}">
      <span class="slot-psy-frame">
        <img class="slot-psy-bg" src="${a(na(n.star))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <img class="slot-psy-icon" src="${a(ht(n.id))}" alt="${a(o)}" loading="lazy" decoding="async" />
      </span>
      <span class="slot-psy-tooltip">${a(o)} · ${n.star}★ ${a(l)}</span>
    </div>`}function hn(e,t,s=[],n=E()){let o=We(e,t);if(!o.length)return"";if(o.length===1&&o[0].type==="legacy")return`<div class="legacy-team-ribbon"><small>${a(r("legacyTeamLabel",{},n))}</small><span>${a(o[0].raw)}</span></div>`;let c=new Set(be(t).map(Y)),l=Array.isArray(s)?s:[],p=N(n)?"MAIN":"主C";return`<div class="formation-strip">${o.map((u,m)=>{let f=bo(l[m],n);if(u.type==="flex"){let x=u.chars.slice(0,4),B=x.length<=2?"cols-2":x.length===3?"cols-3":"cols-4",D=Pa(u,n);return`
        <div class="formation-unit">
          <div class="formation-slot is-flex has-portrait" title="${a(D.title)}">
            <div class="slot-flex-collage ${B}">
              ${x.map(O=>`<img src="${a(O.portrait)}" alt="${a(U(O.name,n))}" loading="lazy" decoding="async" />`).join("")}
            </div>
            <div class="slot-vignette" aria-hidden="true"></div>
            <span class="slot-flex-tag">${a(D.tag)}</span>
            <div class="slot-namebar">${a(D.label)}</div>
          </div>
          ${f}
        </div>`}if(u.type==="wild"){let x=Ra(u,n);return`
        <div class="formation-unit">
          <div class="formation-slot is-wild" title="${a(x.title)}">
            <img class="slot-card-bg" src="./assets/uttu/bg_kapaidi.png" alt="" aria-hidden="true" loading="lazy" decoding="async" />
            <div class="slot-wild-body" aria-hidden="true">
              <span class="slot-wild-glyph">✦</span>
              <span class="slot-wild-sub">${a(x.sub)}</span>
            </div>
            <div class="slot-namebar">${a(x.label)}</div>
          </div>
          ${f}
        </div>`}let d=u.raw||"",b=u.char||ae(d),h=b?U(b.name,n):U(d,n),$=b?.aff||Qt(d),g=$e[$]||$e.unknown,v=Pe($,n),S=c.has(b?`char:${b.id}`:Y(d)),M=tt(h),_=!!b?.portrait,T=Tt(b?.star||6),y=g.icon?`<img class="slot-aff-img" src="${a(g.icon)}" alt="${a(v)}" loading="lazy" decoding="async" />`:`<span class="slot-ribbon" style="background:${g.ribbon}" aria-label="${a(v)}">${Fa($)}</span>`,k=[h,$!=="unknown"?v:"",b?.star?`${b.star}★`:"",S?r("mainDpsLabel",{},n):""].filter(Boolean).join(" · ");return`
      <div class="formation-unit">
        <div class="formation-slot is-clickable ${S?"is-carry":""} ${_?"has-portrait":""}" data-open-char="${a(b?b.name:d)}" role="button" tabindex="0" title="${a(k)}">
          <img class="slot-card-bg" src="./assets/uttu/bg_kapaidi.png" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <div class="slot-center" aria-hidden="true">
            ${Bn()}
            <span class="slot-monogram">${a(M)}</span>
          </div>
          ${_?`<img class="slot-portrait" src="${a(b.portrait)}" alt="${a(h)}" loading="lazy" decoding="async" onerror="this.closest('.formation-slot')?.classList.remove('has-portrait');this.remove()" />`:""}
          <img class="slot-rarity-layer" src="${a(T)}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <div class="slot-vignette" aria-hidden="true"></div>
          ${y}
          ${S?`<span class="slot-carry-tag">${a(p)}</span>`:""}
          <div class="slot-namebar">${a(h)}</div>
        </div>
        ${f}
      </div>`}).join("")}</div>`}function Ki(e,t=E()){let s=ae(e),n=U(e,t),o=s?.aff||Qt(e),c=$e[o]||$e.unknown,l=Pe(o,t);return s?.portrait?`
      <span class="carry-avatar" title="${a(n)} · ${a(l)}">
        <img class="carry-avatar-pic" src="${a(s.portrait)}" alt="${a(n)}" loading="lazy" decoding="async" onerror="this.remove()" />
        <img class="carry-avatar-rar" src="${a(Tt(s.star||6))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        ${c.icon?`<img class="carry-avatar-aff-img" src="${a(c.icon)}" alt="${a(l)}" loading="lazy" decoding="async" />`:`<span class="carry-avatar-aff" style="background:${c.ribbon}">${Fa(o)}</span>`}
      </span>`:`<span class="inline-aff-dot" style="background:${c.ribbon}">${Fa(o)}</span>`}function Wt(e,t=E()){let s=r("rankAria",{rank:e},t);return e===1||e===2||e===3?`<span class="rank-badge medal r${e} has-official-badge" aria-label="${a(s)}"><img class="rank-badge-img" src="./assets/official/ranking-${e}.png" alt="#${e}" loading="lazy" decoding="async" /></span>`:`<span class="rank-badge" aria-label="${a(s)}">${String(e).padStart(2,"0")}</span>`}function Xs(e,t=E()){let s=Ba(e,t),n=`${s.subGrade||s.grade}${s.tag?` · ${s.tag}`:""}`;return s.img?`
      <span class="grade-badge-wrap ${s.tier}" title="${a(n)}">
        <img class="grade-badge-img" src="${a(s.img)}" alt="${a(s.subGrade||s.grade)}" loading="lazy" decoding="async" />
        ${s.tag?`<span class="grade-mythic-pill">${a(s.tag)}</span>`:""}
      </span>`:`<span class="grade-crest ${s.tier}" title="${a(n)}"><span>${a(s.grade)}</span></span>`}function ho(){let e=new Map(i.maneMaps.map(n=>[n.id,n])),t=null,s=-1n;for(let n of i.maneScores){let o=e.get(n.map_id);if(!o)continue;let c=BigInt(n.score||0);(c>s||c===s&&t&&Xe(n,t.rec)<0)&&(s=c,t={rec:n,map:o,score:c})}return t}function go(){let e=new Map(i.fbStages.map(s=>[s.id,s])),t=null;for(let s of os()){let n=e.get(s.stage_id);n&&(!t||lt(s,t.rec)<0)&&(t={rec:s,stage:n})}return t}function ds(){let e=E(),t=N(e),s=ys(window.LEADERBOARD_CONFIG?.issueMeta,e);document.body.dataset.mode=i.mode,document.body.dataset.lang=e,document.documentElement.lang=t?"en":"zh-CN",document.title=i.mode==="mane"?r("pageTitleMane",{},e):r("pageTitleFb",{},e);let n=z("#brandHomeLink");n&&n.setAttribute("aria-label",r("brandHomeAria",{},e));let o=z("#brandGlyph");o&&(o.textContent=i.mode==="mane"?r("brandGlyphMane",{},e):r("brandGlyphFb",{},e));let c=z("#brandTitle");c&&(c.textContent=i.mode==="mane"?r("brandTitleMane",{},e):r("brandTitleFb",{},e));let l=z("#brandSub");l&&(l.textContent=r("brandSub",{},e));let p=z("#modeSwitcher");p&&p.setAttribute("aria-label",r("modeSwitcherAria",{},e));let u=z("#modeManeLabel");u&&(u.textContent=r("modeMane",{},e));let m=z("#modeFbLabel");m&&(m.textContent=r("modeFlashback",{},e)),document.querySelectorAll("[data-mode-switch]").forEach(F=>{let C=F.dataset.modeSwitch===i.mode;F.classList.toggle("active",C),F.setAttribute("aria-selected",String(C))}),document.querySelectorAll("[data-set-lang]").forEach(F=>{let C=F.dataset.setLang===e;F.classList.toggle("active",C),F.setAttribute("aria-pressed",String(C))});let f=z("#connectionBadge"),d=z("#connectionText"),b=fe()&&i.dataSource==="offline",h=!b&&!i.connected&&!i.syncingLive&&!i.loading;f&&d&&(f.classList.toggle("is-offline-archive",b&&!i.syncingLive),f.classList.toggle("online",!b&&i.connected&&!i.syncingLive),f.classList.toggle("offline",h),i.syncingLive||i.loading?d.textContent=r("statusSyncing",{},e):b?d.textContent=w(`Offline Archive · v${s.version}`,`离线档案 · v${s.version}`,e):i.connected?d.textContent=r("statusLive",{},e):d.textContent=w("Connection Lost · Retry","实时连接中断 · 请重试",e));let $=z("#syncLiveBtn");$&&($.hidden=!(b||h),$.disabled=i.syncingLive,$.textContent=i.syncingLive?r("statusSyncing",{},e):`${r("btnSyncLive",{},e)} ↻`);let g=i.connected&&i.maneMaps.some(vt),v=new Set(i.fbVersions.filter(Ht).map(F=>F.id)),S=i.connected&&i.fbStages.some(F=>v.has(F.version_id)),M=z("#submitBtn");if(M){M.disabled=i.mode==="mane"?!g:!S;let F=z("#submitBtnMain"),C=z("#submitBtnSub");F&&(F.innerHTML=t?'+ Submit<span class="cta-ext"> Record</span>':'＋ 投稿<span class="cta-ext">成绩</span>'),C&&(C.textContent=i.mode==="mane"?r("ctaSubMane",{},e):r("ctaSubFb",{},e))}let _=z("#adminCenterBtn");_&&(_.hidden=!i.isAdmin,_.innerHTML=`<span class="acc-full">${a(r("btnAdmin",{},e))}</span><span class="acc-short">${a(r("btnAdminShort",{},e))}</span>`);let T=z("#mySubmissionsBtn");T&&(T.innerHTML=`<span class="acc-full">${a(r("btnMySubmissions",{},e))}</span><span class="acc-short">${a(r("btnMySubmissionsShort",{},e))}</span>`);let y=z("#accountBtn");if(y){let F=r("btnAdminLogin",{},e),C=r("btnAdminLoginShort",{},e);i.isAdmin?(F=r("accountAdmin",{},e),C=r("accountAdminShort",{},e)):i.profile?.display_name?(F=i.profile.display_name,C=i.profile.display_name.slice(0,6)):i.user&&!i.user.is_anonymous&&(F=r("accountUser",{},e),C=r("accountUserShort",{},e)),y.innerHTML=`<span class="acc-full">${a(F)}</span><span class="acc-short">${a(C)}</span>`}let k=z("#subnavBar");k&&k.setAttribute("aria-label",r("subnavAria",{},e));let x=i.mode==="mane"?[["scores",r("navScores",{},e)],["daily",r("navDaily",{},e)],["totals",r("navTotals",{},e)],["players",r("navPlayers",{},e)],["rules",r("navRules",{},e)]]:[["leaderboard",r("navFbLeaderboard",{},e)],["carries",r("navFbCarries",{},e)],["players",r("navFbPlayers",{},e)],["rules",r("navFbRules",{},e)]],B=i.mode==="mane"?i.manePage:i.fbPage,D=x.map(([F,C])=>`<button type="button" class="subnav-tab ${F===B?"active":""}" data-subpage="${F}">${a(C)}</button>`).join(""),O=i.mode==="mane"?r("subnavMetaMane",{},e):r("subnavMetaFb",{},e),L=z("#subnavTabs"),P=z("#subnavMeta");L?(L.innerHTML=D,P&&(P.textContent=O)):z("#subnav").innerHTML=`
      <div class="subnav-tabs" id="subnavTabs">${D}</div>
      <div class="subnav-right" id="subnavRight"><span class="subnav-meta" id="subnavMeta">${a(O)}</span></div>`;let R=z("#globalNotice");R&&(i.errorNotice?(R.hidden=!1,R.classList.add("is-error"),R.innerHTML=`<span>${a(i.errorNotice)}</span><button type="button" class="outline-btn" data-action="sync-live">${a(r("btnReconnect",{},e))}</button>`):(R.hidden=!0,R.classList.remove("is-error"),R.innerHTML=""));let ie=z("#siteFooter");if(ie){let F=t?"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin":"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",C=t?"https://reverse1999.fandom.com/wiki/Focused_Flashback":"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",G=t?"Reverse: 1999 Wiki · Mane's Bulletin ↗":r("footerWikiMane",{},e),se=t?"Reverse: 1999 Wiki · Focused Flashback ↗":r("footerWikiFb",{},e),X=t?'Curator: <span class="is-player-name">幻化凌风</span> (<a href="https://space.bilibili.com/266889606" target="_blank" rel="noopener noreferrer">Bilibili ↗</a>) · Moderators: <span class="is-player-name">寻屿</span>, <span class="is-player-name">莳雨枫椛</span>, <span class="is-player-name">偶尔出现的神秘猫猫头</span>, <span class="is-player-name">椋-喵</span>':'社区榜单站长：幻化凌风（<a href="https://space.bilibili.com/266889606" target="_blank" rel="noopener noreferrer">哔哩哔哩主页 ↗</a>）· 管理员：寻屿、莳雨枫椛、偶尔出现的神秘猫猫头、椋-喵';ie.innerHTML=`
      <div class="footer-inner">
        <div class="footer-col">
          <div class="footer-brand">
            <strong>${a(r("footerBrandTitle",{},e))}</strong>
            <span>${a(r("footerBrandSub",{},e))}</span>
          </div>
          <p class="footer-credits">${X}</p>
        </div>
        <div class="footer-col footer-links">
          <div class="footer-ref-links">
            <a href="${a(F)}" target="_blank" rel="noopener noreferrer">${a(G)}</a>
            <a href="${a(C)}" target="_blank" rel="noopener noreferrer">${a(se)}</a>
          </div>
          <p class="footer-disclaimer">${a(r("footerDisclaimer",{},e))}</p>
        </div>
      </div>`}}function yo(){let e=E(),t=ys(window.LEADERBOARD_CONFIG?.issueMeta,e);if(i.mode==="mane"){let s=ze("new"),n=ze("rerun"),o=new Set(i.maneScores.map(m=>de(m.display_name)).filter(Boolean)).size,c=ho(),l=c?Fe(c.map.name,c.map.section):null,p=c?Ba(c.score,e):null,u=c?`${le(c.map.name,e)} · ${De(c.rec.division,e)}`:r("sitePeakFallback",{},e);z("#masthead").innerHTML=`
      <span class="masthead-stencil" aria-hidden="true">MANE’S BULLETIN</span>
      <div class="masthead-identity">
        <div class="masthead-title-row">
          <span class="title-seal-orb" aria-hidden="true"></span>
          <h1>${a(r("maneTitle",{},e))}</h1>
          <span class="masthead-en">${a(r("maneEnTag",{},e))}</span>
        </div>
        <span class="masthead-edition-ribbon">
          <span class="edition-hourglass" aria-hidden="true">⧗</span>
          <span>${a(t.fullLabel)}</span>
          <span class="edition-sep" aria-hidden="true"></span>
          <span class="edition-badge-text">${a(Fi(e))}</span>
        </span>
        <p class="masthead-motto">${a(r("maneMotto",{},e))}</p>
      </div>
      <div class="masthead-metrics" aria-label="${a(r("mastheadMetricsAria",{},e))}">
        <div class="mstat-cell">
          <strong>${i.maneScores.length||"—"}</strong>
          <small>${a(r("metricRecords",{},e))}</small>
        </div>
        <div class="mstat-cell">
          <strong>${o||"—"}</strong>
          <small>${a(r("metricInvestigators",{},e))}</small>
        </div>
        <div class="mstat-cell">
          <strong>${s.length} / ${n.length}</strong>
          <small>${a(r("metricBosses",{},e))}</small>
        </div>
        ${c?`<button type="button" class="mstat-cell mstat-jump is-peak-card" data-jump-mane-record="${a(c.rec.id)}" data-jump-section="${a(c.map.section)}" data-jump-map="${a(c.map.id)}" data-jump-div="${a(c.rec.division)}" title="${a(r("jumpPeakTitle",{source:u},e))}">
               ${l?.thumb?`<span class="peak-card-art" style="background-image:url('${a(l.thumb)}')" aria-hidden="true"></span>`:""}
               <div class="peak-card-top">
                 ${p?.img?`<img class="peak-mini-grade" src="${a(p.img)}" alt="" aria-hidden="true" />`:""}
                 <strong>${me(c.score,e)}</strong>
               </div>
               <small><span class="jump-tag">${a(r("jumpTagPeak",{},e))}</span><span class="jump-desc">${a(u)} ↗</span></small>
             </button>`:`<div class="mstat-cell"><strong>—</strong><small>${a(r("metricSitePeak",{},e))}</small></div>`}
      </div>`}else{let s=i.fbVersions.find(p=>p.id===i.fbVersionId)||i.fbVersions[0],n=er(i.fbVersionId).length,o=go(),c=o?Ia(o.stage):null,l=o?`${kt(o.stage.name,e)} · ${De(o.rec.group_code,e)}`:r("fbRoundWindowFallback",{},e);z("#masthead").innerHTML=`
      <span class="masthead-stencil" aria-hidden="true">FLASHBACK</span>
      <div class="astrolabe-ornament" aria-hidden="true"></div>
      <div class="masthead-identity">
        <div class="masthead-title-row">
          <span class="title-seal-orb" aria-hidden="true"></span>
          <h1>${a(r("fbTitle",{},e))}</h1>
          <span class="masthead-en">${a(r("fbEnTag",{},e))}</span>
        </div>
        <span class="masthead-edition-ribbon">
          <span class="edition-hourglass" aria-hidden="true">⧗</span>
          <span>${a(s?Ee(s,e):r("fbCycleFallback",{},e))}</span>
          <span class="edition-sep" aria-hidden="true"></span>
          <span class="edition-badge-text">${a(r("fbRoundLimitTag",{},e))}</span>
        </span>
        <p class="masthead-motto">${a(r("fbMotto",{},e))}</p>
      </div>
      <div class="masthead-metrics" aria-label="${a(r("fbMetricsAria",{},e))}">
        <div class="mstat-cell">
          <strong>${os().length||"—"}</strong>
          <small>${a(r("metricRecords",{},e))}</small>
        </div>
        <div class="mstat-cell">
          <strong>${n||"—"}</strong>
          <small>${a(r("metricHonoredPlayers",{},e))}</small>
        </div>
        <div class="mstat-cell">
          <strong>${i.fbVersions.length||"—"}</strong>
          <small>${a(r("metricCycles",{},e))}</small>
        </div>
        ${o?`<button type="button" class="mstat-cell mstat-jump is-peak-card" data-jump-fb-record="${a(o.rec.id)}" data-jump-ver="${a(o.stage.version_id)}" data-jump-stage="${a(o.stage.id)}" data-jump-grp="${a(o.rec.group_code)}" title="${a(r("jumpFastestTitle",{source:l},e))}">
               ${c?.thumb?`<span class="peak-card-art" style="background-image:url('${a(c.thumb)}')" aria-hidden="true"></span>`:""}
               <div class="peak-card-top">
                 <strong>${a(Ce(o.rec.rounds,e))}</strong>
               </div>
               <small><span class="jump-tag">${a(r("jumpTagFastest",{},e))}</span><span class="jump-desc">${a(l)} ↗</span></small>
             </button>`:`<div class="mstat-cell"><strong>06</strong><small>${a(r("fbRoundCap",{},e))}</small></div>`}
      </div>`}}function Ue(e,t=E()){return a(e).replace(/\[([^\]]+)\]/g,(s,n)=>{let o=Rs(n,t);return o?`<button type="button" class="mech-keyword-btn ${a(o.badgeClass)}" data-glossary-term="${a(o.key)}">[${n}]</button>`:`<span class="mech-kw">[${n}]</span>`}).replace(/【([^】]+)】/g,'<strong class="mech-em">【$1】</strong>')}function dt(){i.glossaryOpen=null;let e=z("#glossaryPopoverRoot");e&&(e.innerHTML="")}function vo(e,t){let s=E(),n=Rs(e,s),o=z("#glossaryPopoverRoot");if(!n||!o)return;let c=ia[n.category]||ia.special,l=n.categoryLabel||(N(s)?c.labelEn:c.labelZh),p="";if(N(s)){let S=(n.aliases||[]).filter(M=>M&&!/[\u4e00-\u9fff]/.test(M));S.length&&(p=S.slice(0,3).join(" · "))}else n.en&&n.en!==n.zh&&(p=n.en);i.glossaryOpen={key:n.key},o.innerHTML=`
    <div class="glossary-popover" id="glossaryPopover" role="dialog" aria-label="${a(r("glossaryTitle",{},s))}" style="visibility:hidden;left:12px;top:12px">
      <div class="glossary-pop-head">
        <div>
          <strong>${a(n.name)}</strong>
          <div><span class="glossary-pop-cat">${a(l)}</span></div>
          ${p?`<div class="glossary-pop-sub">${a(p)}</div>`:""}
        </div>
        <button type="button" class="glossary-pop-close" data-action="close-glossary" aria-label="${a(r("glossaryClose",{},s))}">×</button>
      </div>
      <div class="glossary-pop-body">
        <p>${Ue(n.desc,s)}</p>
      </div>
    </div>`;let u=z("#glossaryPopover");if(!u)return;let m=t?.getBoundingClientRect?t.getBoundingClientRect():null,f=window.innerWidth||1024,d=window.innerHeight||768,b=u.getBoundingClientRect(),h=b.width||320,$=b.height||160,g=m?m.left+m.width/2-h/2:(f-h)/2,v=m?m.bottom+8:(d-$)/2;g=Math.max(10,Math.min(g,f-h-10)),m&&v+$>d-12&&m.top-$-8>=10?v=m.top-$-8:v=Math.max(10,Math.min(v,d-$-10)),u.style.left=`${Math.round(g)}px`,u.style.top=`${Math.round(v)}px`,u.style.visibility="visible"}function Ui(e,t=E()){let s=Array.isArray(e?.counterTips)?e.counterTips.filter(Boolean):[];return s.length?`
    <div class="mech-tips-card">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
        <strong>✦ ${a(r("counterTipsHeading",{},t))}</strong>
        <small style="font-size:10.5px;color:var(--brass)">${a(r("glossaryHint",{},t))}</small>
      </div>
      <ul>
        ${s.map(n=>`<li>${Ue(n,t)}</li>`).join("")}
      </ul>
    </div>`:""}function $o(e,t=E()){return!e||!i.maneMechOpen?"":`
    <div class="boss-mech-drawer" role="region" aria-label="${a(r("mechAriaMane",{},t))}">
      <div class="mech-drawer-top">
        <div class="mech-top-meta">
          <span class="mech-badge">${a(e.modeTag)}</span>
          <span class="mech-field-tag">${a(e.battlefield)}</span>
          <span class="mech-favored">${a(e.favoredText)}</span>
        </div>
        <button type="button" class="mech-close-btn" data-action="toggle-mane-mech">${a(r("btnCollapseMech",{},t))}</button>
      </div>

      <div class="mech-env-block">
        <div class="mech-section-label">${a(r("mechEnvLabel",{},t))}</div>
        <ul class="mech-env-list">
          ${(e.envRules||[]).map(s=>`<li>${Ue(s,t)}</li>`).join("")}
        </ul>
      </div>

      <div class="mech-passives-block">
        <div class="mech-section-label">${a(r("mechPassivesLabel",{},t))}</div>
        <div class="mech-passives-grid">
          ${(e.passives||[]).map(s=>`
            <div class="mech-passive-card">
              <strong>${a(s.name)}</strong>
              <p>${Ue(s.desc,t)}</p>
            </div>`).join("")}
        </div>
      </div>

      ${Ui(e,t)}

      ${e.thresholds?.length?`
        <div class="mech-thresholds-block">
          <div class="mech-section-label">${a(r("mechThresholdsLabel",{},t))}</div>
          <div class="mech-threshold-grid">
            ${e.thresholds.map(s=>`
              <div class="mech-threshold-item">
                <span class="mech-score-pill">${a(s.score)}</span>
                <p>${Ue(s.desc,t)}</p>
              </div>`).join("")}
          </div>
        </div>`:""}
    </div>`}function So(e,t=E()){return!e||!i.fbMechOpen?"":`
    <div class="boss-mech-drawer" role="region" aria-label="${a(r("mechAriaFb",{},t))}">
      <div class="mech-drawer-top">
        <div class="mech-top-meta">
          <span class="mech-badge">${a(e.modeTag)}</span>
          <span class="mech-favored">${a(r("mechEnemiesLabel",{},t))}: ${a(e.enemies)}</span>
        </div>
        <button type="button" class="mech-close-btn" data-action="toggle-fb-mech">${a(r("btnCollapseStageMech",{},t))}</button>
      </div>

      <div class="mech-env-block">
        <div class="mech-section-label">${a(r("mechFbEnvLabel",{},t))}</div>
        <ul class="mech-env-list">
          ${(e.envRules||[]).map(s=>`<li>${Ue(s,t)}</li>`).join("")}
        </ul>
      </div>

      <div class="mech-passives-block">
        <div class="mech-section-label">${a(r("mechFbPassivesLabel",{},t))}</div>
        <div class="mech-passives-grid">
          ${(e.passives||[]).map(s=>`
            <div class="mech-passive-card">
              <strong>${a(s.name)}</strong>
              <p>${Ue(s.desc,t)}</p>
            </div>`).join("")}
        </div>
      </div>

      ${Ui(e,t)}
    </div>`}function Vi(e,t,s,n=E()){let o=e==="mane",c=u=>o?u.carry:u.carry_name,l=t.length,p="";if(!i.intelCollapsed)if(!l)p=`<div style="font-size:12px;color:var(--ink-muted);padding:4px 2px">${a(r("intelNoData",{},n))}</div>`;else{let u=cs(t,"carry",c,n).slice(0,4),m=N(n)?"en":"zh-CN",f=new Map;for(let g of t){let v=new Set(be(c(g)).map(Y)),S=new Set;for(let M of At(g.team,c(g))){let _=ae(M);if(!_)continue;let T=`char:${_.id}`;if(v.has(T)||S.has(T))continue;S.add(T);let y=f.get(T);y?y.count+=1:f.set(T,{label:U(_.name,n),count:1,portrait:_.portrait||""})}}let d=[...f.entries()].sort((g,v)=>v[1].count-g[1].count||g[1].label.localeCompare(v[1].label,m)).slice(0,4),b=new Map;for(let g of t){let{psychubes:v}=Ve(g);for(let S of v){if(!S)continue;let M=Ie(S);if(!M)continue;let _=b.get(M.id);_?_.count+=1:b.set(M.id,{psy:M,count:1})}}let h=[...b.values()].sort((g,v)=>v.count-g.count||Ae(g.psy,n).localeCompare(Ae(v.psy,n),m)).slice(0,6),$="";if(o){let g=t.map(k=>Number(k.score||0)).filter(k=>Number.isFinite(k)).sort((k,x)=>k-x),v=Math.floor(g.length/2),S=g.length?g.length%2===1?g[v]:Math.round((g[v-1]+g[v])/2):0,M=[{label:N(n)?"<10M":"<1千万",min:0,max:1e7,count:0},{label:N(n)?"10M+":"1千万+",min:1e7,max:3e7,count:0},{label:N(n)?"30M+":"3千万+",min:3e7,max:5e7,count:0},{label:N(n)?"50M+":"5千万+",min:5e7,max:1e8,count:0},{label:N(n)?"100M+":"1亿+",min:1e8,max:1/0,count:0}];for(let k of g){let x=M.find(B=>k>=B.min&&k<B.max);x&&(x.count+=1)}let _=Math.max(1,...M.map(k=>k.count)),T=s.filter(k=>k.division==="zero").sort(Xe)[0],y=s.filter(k=>k.division==="max").sort(Xe)[0];$=`
          <div class="intel-card">
            <div class="intel-card-head">
              <span>${a(r("intelScoreDist",{},n))}</span>
              <small>${a(r("intelMedianScore",{},n))}: ${a(ut(S,n))}</small>
            </div>
            <div class="intel-dist-chart">
              ${M.map(k=>{let x=k.count?Math.max(6,Math.round(k.count/_*44)):4;return`
                  <div class="intel-dist-col" title="${a(k.label)}: ${a(oe(k.count,n))}">
                    <span>${k.count}</span>
                    <span class="intel-dist-bar" style="height:${x}px;opacity:${k.count?1:.28}"></span>
                    <span>${a(k.label)}</span>
                  </div>`}).join("")}
            </div>
            <div class="intel-peak-diff" title="${a(r("intelPeakCompare",{},n))}">
              <span>${a(r("intelPeakP0",{},n))}: <strong>${T?a(ut(T.score,n)):"—"}</strong></span>
              <span>${a(r("intelPeakP5",{},n))}: <strong>${y?a(ut(y.score,n)):"—"}</strong></span>
            </div>
          </div>`}else{let g=t.map(y=>Number(y.rounds)).filter(y=>Number.isFinite(y)),v=g.length?(g.reduce((y,k)=>y+k,0)/g.length).toFixed(1):"—",S=[0,1,2,3,4,5,6].map(y=>({r:y,label:`${y}R`,count:g.filter(k=>k===y).length})),M=Math.max(1,...S.map(y=>y.count)),_=s.filter(y=>y.group_code==="zero").sort(lt)[0],T=s.filter(y=>y.group_code==="max").sort(lt)[0];$=`
          <div class="intel-card">
            <div class="intel-card-head">
              <span>${a(r("intelRoundDist",{},n))}</span>
              <small>${a(r("intelAvgRounds",{},n))}: ${a(v==="—"?"—":`${v}R`)}</small>
            </div>
            <div class="intel-dist-chart">
              ${S.map(y=>{let k=y.count?Math.max(6,Math.round(y.count/M*44)):4;return`
                  <div class="intel-dist-col" title="${a(Ce(y.r,n))}: ${a(oe(y.count,n))}">
                    <span>${y.count}</span>
                    <span class="intel-dist-bar" style="height:${k}px;opacity:${y.count?1:.28}"></span>
                    <span>${a(y.label)}</span>
                  </div>`}).join("")}
            </div>
            <div class="intel-peak-diff" title="${a(r("intelPeakCompare",{},n))}">
              <span>${a(r("intelPeakP0",{},n))}: <strong>${_?a(Ce(_.rounds,n)):"—"}</strong></span>
              <span>${a(r("intelPeakP5",{},n))}: <strong>${T?a(Ce(T.rounds,n)):"—"}</strong></span>
            </div>
          </div>`}p=`
        <div class="intel-grid" style="grid-template-columns:repeat(auto-fit,minmax(215px,1fr))">
          <div class="intel-card">
            <div class="intel-card-head">
              <span>${a(r("intelTopCarries",{},n))}</span>
              <small>${a(r("intelUsageRate",{},n))}</small>
            </div>
            <div class="intel-bar-list">
              ${u.map(([g,v])=>{let S=Math.round(v.count/l*100),M=S>0?Math.max(4,Math.min(100,S)):0;return`
                  <button type="button" class="intel-bar-row" data-meta-carry="${a(g)}" data-meta-mode="${a(e)}" title="${a(v.label)} · ${a(oe(v.count,n))} (${S}%)">
                    <span class="intel-bar-avatar">
                      ${v.portrait?`<img src="${a(v.portrait)}" alt="${a(v.label)}" loading="lazy" decoding="async" />`:`<span class="char-slot-mono">${a(tt(v.label))}</span>`}
                    </span>
                    <span class="intel-bar-main">
                      <span class="intel-bar-top">
                        <span>${a(v.label)}</span>
                        <strong>${S}%</strong>
                      </span>
                      <span class="intel-bar-track"><span class="intel-bar-fill" style="width:${M}%"></span></span>
                    </span>
                  </button>`}).join("")}
            </div>
          </div>

          <div class="intel-card">
            <div class="intel-card-head">
              <span>${a(r("intelTopSupports",{},n))}</span>
              <small>${a(r("intelUsageRate",{},n))}</small>
            </div>
            <div class="intel-bar-list">
              ${d.length?d.map(([g,v])=>{let S=Math.round(v.count/l*100),M=S>0?Math.max(4,Math.min(100,S)):0;return`
                      <button type="button" class="intel-bar-row" data-meta-member="${a(g)}" data-meta-mode="${a(e)}" title="${a(v.label)} · ${a(oe(v.count,n))} (${S}%)">
                        <span class="intel-bar-avatar">
                          ${v.portrait?`<img src="${a(v.portrait)}" alt="${a(v.label)}" loading="lazy" decoding="async" />`:`<span class="char-slot-mono">${a(tt(v.label))}</span>`}
                        </span>
                        <span class="intel-bar-main">
                          <span class="intel-bar-top">
                            <span>${a(v.label)}</span>
                            <strong>${S}%</strong>
                          </span>
                          <span class="intel-bar-track"><span class="intel-bar-fill" style="width:${M}%"></span></span>
                        </span>
                      </button>`}).join(""):`<div style="font-size:11.5px;color:var(--ink-muted)">${a(r("intelNoData",{},n))}</div>`}
            </div>
          </div>

          <div class="intel-card">
            <div class="intel-card-head">
              <span>${a(r("intelTopPsychubes",{},n))}</span>
              <small>${a(oe(h.reduce((g,v)=>g+v.count,0),n))}</small>
            </div>
            ${h.length?`<div class="intel-psy-chips">
                  ${h.map(({psy:g,count:v})=>{let S=Ae(g,n);return`
                      <button type="button" class="intel-psy-chip" data-open-psy="${a(g.id)}" title="${a(S)} ×${v}">
                        <img src="${a(ht(g.id))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
                        <span>${a(S)}</span>
                        <strong style="color:var(--gold);font-size:10px">×${v}</strong>
                      </button>`}).join("")}
                </div>`:`<div style="font-size:11.5px;color:var(--ink-muted)">${a(r("intelNoData",{},n))}</div>`}
          </div>

          ${$}
        </div>`}return`
    <section class="board-intel-bar ${i.intelCollapsed?"is-collapsed":""}" aria-label="${a(r("intelTitle",{},n))}">
      <div class="intel-header">
        <div class="intel-title-group">
          <strong>◈ ${a(r("intelTitle",{},n))}</strong>
          <span>${a(r("intelSubtitle",{},n))}</span>
        </div>
        <button type="button" class="intel-collapse-btn" data-action="toggle-intel-bar" aria-expanded="${!i.intelCollapsed}">
          ${a(i.intelCollapsed?r("intelExpand",{},n):r("intelCollapse",{},n))}
        </button>
      </div>
      ${p}
    </section>`}function Wi({mode:e,record:t,rank:s,resonanceCodes:n,boardPeak:o,mapName:c="",stageFastest:l,lang:p=E()}){let u=e==="mane",m=u?t.carry:t.carry_name,{archetypes:f}=zn(t.team,m,p),d=f.map(g=>`<span class="row-archetype-chip">${a(g.label)}</span>`).join(""),b=n.filter(Boolean).length,h=b>0?`<span class="row-res-badge">${a(r("rowResCodesCount",{n:b},p))}</span>`:"",$="";if(u){let v=(c?Ts(c,t.score,p):null)?.thresholds||[];if(v.length){let S=v.map((M,_)=>{let T=M.roman||Mt(_+1),y=v[_+1],k=`<span class="row-appraisal-node ${M.reached?"is-cleared":""}" title="${a(T)} · ${a(M.scoreLabel)}">${a(T)}</span>`,x=y?`<span class="row-appraisal-link ${M.reached&&y.reached?"is-cleared":""}" aria-hidden="true"></span>`:"";return k+x}).join("");$=`
        <div class="row-peak-meter has-appraisal-rail">
          <div class="row-appraisal-rail" aria-label="${a(r("appraisalActiveLabel",{},p))}">${S}</div>
        </div>`}}return`
    <div class="row-intel-col">
      ${d||h?`<div class="row-archetype-strip">${d}${h}</div>`:""}
      ${$}
    </div>`}function gn(e,t,s){if(i.dataSource!=="live")return;let n=["maneCore","fbCore"];e==="player"&&n.push("maneDaily");let o=n.filter(c=>!Se[c]);o.length&&Promise.allSettled(o.map(c=>ct(c,{silentRender:!0}))).then(()=>{i.activeDossierModal?.type===e&&i.activeDossierModal?.key===t&&z("#modalOverlay")&&s()})}function qi(e){let t=E(),s=Nn(e,t);if(!s)return;dt(),i.activeDossierModal={type:"arcanist",key:String(e)};let n=s.id?`char:${s.id}`:Y(s.cn||e),o=$e[s.aff]||$e.unknown,c=Pe(s.aff,t),l=s.dmg==="mental"?r("dossierDmgMental",{},t):r("dossierDmgReality",{},t),p=s.roleLabels&&s.roleLabels.length?s.roleLabels:(s.roles||[]).map(y=>{let k=Na[y];return k?N(t)?k.en:k.zh:y}),u=0,m=0,f=0,d=0n,b=null,h=new Map,$=new Map,g=(y,k,x,B,D)=>{let O=At(y,k),L=be(k);if(!(O.some(F=>Y(F)===n)||L.some(F=>Y(F)===n)))return;if(B){u+=1;let F=BigInt(D||0);F>d&&(d=F)}else{m+=1;let F=Number(D);Number.isFinite(F)&&(b===null||F<b)&&(b=F)}L.some(F=>Y(F)===n)&&(f+=1);let R=new Set;for(let F of O){let C=ae(F);if(!C)continue;let G=`char:${C.id}`;if(G===n||R.has(G))continue;R.add(G);let se=h.get(G);se?se.count+=1:h.set(G,{char:C,count:1})}let ie=We(y,k);for(let F=0;F<ie.length;F++){let C=ie[F];if((C?.char?`char:${C.char.id}`:Y(C?.raw||""))===n&&x[F]){let se=Ie(x[F]);if(se){let X=$.get(se.id);X?X.count+=1:$.set(se.id,{psy:se,count:1})}}}};for(let y of i.maneScores){let{psychubes:k}=Ve(y);g(y.team,y.carry,k,!0,y.score)}for(let y of os()){let{psychubes:k}=Ve(y);g(y.team,y.carry_name,k,!1,y.rounds)}let v=u+m,S=v>0?`${Math.round(f/v*100)}%`:"—",M=[...h.values()].sort((y,k)=>k.count-y.count).slice(0,6),_=[...$.values()].sort((y,k)=>k.count-y.count).slice(0,6),T=!N(t)&&s.en&&s.en!==s.displayName?s.en:"";we(`
    <div class="dossier-modal-head">
      <div class="dossier-portrait-frame">
        ${s.portrait?`<img src="${a(s.portrait)}" alt="${a(s.displayName)}" />`:`<div style="width:100%;height:100%;display:grid;place-items:center;font-family:var(--font-serif);font-size:24px;color:var(--brass)">${a(tt(s.displayName))}</div>`}
      </div>
      <div style="min-width:0;flex:1">
        <div class="modal-eyebrow">${a(r("dossierCharEyebrow",{},t))}</div>
        <h2 style="margin-bottom:2px">${a(s.displayName)}</h2>
        ${T?`<div style="font-size:12.5px;color:var(--brass);margin-bottom:4px">${a(T)}</div>`:""}
        <div class="dossier-badges-row">
          <span class="dossier-pill">
            ${o.icon?`<img src="${a(o.icon)}" alt="" aria-hidden="true" />`:""}
            ${a(c)}
          </span>
          <span class="dossier-pill">${s.star}★</span>
          <span class="dossier-pill">${a(l)}</span>
          ${s.euphoria?`<span class="dossier-pill" style="border-color:var(--gold);color:#fbe3a6">✦ ${a(r("dossierEuphoria",{},t))}</span>`:""}
          ${s.version?`<span class="dossier-pill">${a(r("dossierVersion",{ver:`v${s.version}`},t))}</span>`:""}
          ${p.map(y=>`<span class="dossier-pill">${a(y)}</span>`).join("")}
        </div>
      </div>
    </div>

    <div class="dossier-section-title"><span>${a(r("dossierArchiveStats",{},t))}</span></div>
    <div class="dossier-stat-grid">
      <div class="dossier-stat-box">
        <strong>${u}</strong>
        <small>${a(r("dossierManeAppearances",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${m}</strong>
        <small>${a(r("dossierFbAppearances",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${a(S)}</strong>
        <small>${a(r("dossierMainDpsRate",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${d>0n?a(ut(d,t)):b!==null?a(Ce(b,t)):"—"}</strong>
        <small>${a(d>0n?r("dossierPeakScore",{},t):r("dossierFastestClear",{},t))}</small>
      </div>
    </div>

    <div class="dossier-section-title"><span>${a(r("dossierTopTeammates",{},t))}</span></div>
    ${M.length?`<div class="dossier-chip-list">
          ${M.map(({char:y,count:k})=>{let x=U(y.name,t);return`
              <button type="button" class="dossier-chip" data-open-char="${a(y.name)}">
                ${y.portrait?`<img src="${a(y.portrait)}" alt="" aria-hidden="true" />`:""}
                <span>${a(x)}</span>
                <small style="color:var(--gold)">×${k}</small>
              </button>`}).join("")}
        </div>`:`<p class="field-hint">${a(r("dossierNoData",{},t))}</p>`}

    <div class="dossier-section-title"><span>${a(r("dossierTopPsychubes",{},t))}</span></div>
    ${_.length?`<div class="dossier-chip-list">
          ${_.map(({psy:y,count:k})=>{let x=Ae(y,t);return`
              <button type="button" class="dossier-chip" data-open-psy="${a(y.id)}">
                <img src="${a(ht(y.id))}" alt="" aria-hidden="true" style="width:20px;height:20px;object-fit:contain" />
                <span>${a(x)}</span>
                <small style="color:var(--gold)">×${k}</small>
              </button>`}).join("")}
        </div>`:`<p class="field-hint">${a(r("dossierNoData",{},t))}</p>`}

    <div class="dossier-actions-row">
      <button type="button" class="copper-btn" data-filter-dossier-char="${a(n)}">${a(r("dossierFilterBoard",{},t))}</button>
      ${s.wikiUrl?`<a class="outline-btn" href="${a(s.wikiUrl)}" target="_blank" rel="noopener noreferrer">${a(r("dossierOpenWiki",{},t))}</a>`:""}
      <button type="button" class="ghost-btn" data-action="close-modal">${a(r("btnClose",{},t))}</button>
    </div>`,!0),gn("arcanist",String(e),()=>qi(e))}var gi=["①","②","③","④","⑤","⑥","⑦","⑧"];function wo(e){let t=String(e||""),s=/(\d+(?:\.\d+)?)(%?)\s*[–—\-~至]\s*(\d+(?:\.\d+)?)(%?)/g,n=new Map,o=[],c=0;return{templateText:t.replace(s,(p,u,m,f,d)=>{let b=Number(u),h=Number(f);if(!Number.isFinite(b)||!Number.isFinite(h)||h<=b||m==="%"&&!d||!m&&d==="%"&&b>=100)return p;let $=m==="%"||d==="%",g=$?"%":"",v=`${b}|${h}|${g}`,S=n.get(v);if(!S){let M=[0,1,2,3,4].map(_=>{if($){let y=b+(h-b)*_/4;return`${Number(y.toFixed(2))}%`}let T=_===0?b:_===4?h:Math.floor(b+(h-b)*_/4);return String(T)});S={idx:o.length+1,a:b,b:h,unit:g,levels:M},n.set(v,S),o.push(S)}return c+=1,`@@PSYAMP_${S.idx}_${c}@@`}),uniqueGroups:o}}function Yi(e,t=5,s=E()){if(!e)return"";let{templateText:n,uniqueGroups:o}=wo(e);if(!o.length)return`<div class="psy-passive-box">${Ue(e,s)}</div>`;let c=Math.min(5,Math.max(1,Number(t)||5)),l=c-1,p=o.length>1,u=N(s)?"Amplification":"增幅等级",m=Ue(n,s).replace(/@@PSYAMP_(\d+)_(\d+)@@/g,(f,d)=>{let b=o[Number(d)-1];if(!b)return"";let h=gi[b.idx-1]||`(${b.idx})`;return`<span class="psy-amp-val">${a(b.levels[l])}${p?`<sup>${h}</sup>`:""}</span>`});return`
    <div class="psy-amp-bar">
      <span style="font-size:11.5px;color:var(--brass);font-family:var(--font-serif);font-weight:600">${a(u)}</span>
      <div class="psy-amp-pills" role="group" aria-label="${a(u)}">
        ${[1,2,3,4,5].map(f=>`
          <button type="button" class="psy-amp-btn ${f===c?"active":""}" data-psy-amp-level="${f}" aria-pressed="${f===c}">Lv.${f}</button>`).join("")}
      </div>
    </div>
    <div class="psy-passive-box">${m}</div>
    <div class="psy-amp-grid" aria-label="${a(u)}">
      <div class="psy-amp-row is-head ${p?"has-label":""}">
        ${p?'<span class="psy-amp-idx">#</span>':""}
        ${[1,2,3,4,5].map(f=>`
          <button type="button" class="psy-amp-cell ${f===c?"is-active":""}" data-psy-amp-level="${f}">Lv.${f}</button>`).join("")}
      </div>
      ${o.map(f=>`
        <div class="psy-amp-row ${p?"has-label":""}">
          ${p?`<span class="psy-amp-idx">${gi[f.idx-1]||f.idx}</span>`:""}
          ${f.levels.map((d,b)=>`
            <button type="button" class="psy-amp-cell ${b+1===c?"is-active":""}" data-psy-amp-level="${b+1}">${a(d)}</button>`).join("")}
        </div>`).join("")}
    </div>`}function Zi(e){let t=E(),s=Ls(e,t);if(!s)return;dt();let n=i.activeDossierModal?.type==="psychube"&&i.activePsyDossierId===s.id;i.activePsyDossierId=s.id,n||(i.psyAmpLevel=5),i.activeDossierModal={type:"psychube",key:String(s.id)};let o=0,c=new Map,l=(b,h)=>{for(let $ of b){let{psychubes:g}=Ve($),v=We($.team,h($));for(let S=0;S<g.length;S++){let M=g[S]?Ie(g[S]):null;if(!M||M.id!==s.id)continue;o+=1;let _=v[S]?.char||null;if(_){let T=c.get(_.id);T?T.count+=1:c.set(_.id,{char:_,count:1})}}}};l(i.maneScores,b=>b.carry),l(os(),b=>b.carry_name);let p=[...c.values()].sort((b,h)=>h.count-b.count).slice(0,6),u=!N(t)&&s.en&&s.en!==s.displayName?s.en:"",m=s.stats60,f=m?N(t)?m.subStatEn:m.subStatZh:s.displayStat,d=N(t)?s.tagsEn||(s.tags||[]).map(b=>Ds(b,"en")):s.tags||[];we(`
    <div class="dossier-modal-head">
      <div class="dossier-psy-frame">
        <img src="${a(na(s.star))}" alt="" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transform:scale(1.16)" />
        <img src="${a(ht(s.id))}" alt="${a(s.displayName)}" style="position:relative;z-index:1;width:100%;height:100%;object-fit:contain;transform:scale(1.16)" />
      </div>
      <div style="min-width:0;flex:1">
        <div class="modal-eyebrow">${a(r("dossierPsyEyebrow",{},t))}</div>
        <h2 style="margin-bottom:2px">${a(s.displayName)}</h2>
        ${u?`<div style="font-size:12.5px;color:var(--brass);margin-bottom:4px">${a(u)}</div>`:""}
        <div class="dossier-badges-row">
          <span class="dossier-pill">${s.star}★</span>
          <span class="dossier-pill">${a(s.displayStat)}</span>
          ${s.version?`<span class="dossier-pill">${a(r("dossierVersion",{ver:`v${s.version}`},t))}</span>`:""}
          ${d.map(b=>`<span class="dossier-pill">${a(b)}</span>`).join("")}
        </div>
      </div>
    </div>

    ${m?`
      <div class="dossier-section-title">
        <span>${a(r("dossierPsyStats60",{},t))}</span>
        ${f?`<span class="dossier-pill">${a(r("dossierPsySubStat",{},t))}: ${a(f)}</span>`:""}
      </div>
      <div class="psy-stat60-grid">
        <div class="psy-stat60-item"><span>${a(r("dossierPsyAtk",{},t))}</span><strong>${m.atk}</strong></div>
        <div class="psy-stat60-item"><span>${a(r("dossierPsyHp",{},t))}</span><strong>${m.hp}</strong></div>
        <div class="psy-stat60-item"><span>${a(r("dossierPsyRDef",{},t))}</span><strong>${m.rDef}</strong></div>
        <div class="psy-stat60-item"><span>${a(r("dossierPsyMDef",{},t))}</span><strong>${m.mDef}</strong></div>
      </div>`:""}

    ${s.passive?`
      <div class="dossier-section-title">
        <span>${a(r("dossierPsyPassive",{},t))}</span>
        <small style="font-family:var(--font-sans);text-transform:none;letter-spacing:0;color:var(--ink-muted)">${a(r("glossaryHint",{},t))}</small>
      </div>
      <div id="psyPassiveHost" data-psy-id="${a(s.id)}">${Yi(s.passive,i.psyAmpLevel,t)}</div>`:""}

    <div class="dossier-section-title">
      <span>${a(r("dossierPsyTopCarriers",{},t))}</span>
      <span>${a(r("dossierPsyUsage",{},t))}: ${o}</span>
    </div>
    ${p.length?`<div class="dossier-chip-list">
          ${p.map(({char:b,count:h})=>{let $=U(b.name,t);return`
              <button type="button" class="dossier-chip" data-open-char="${a(b.name)}">
                ${b.portrait?`<img src="${a(b.portrait)}" alt="" aria-hidden="true" />`:""}
                <span>${a($)}</span>
                <small style="color:var(--gold)">×${h}</small>
              </button>`}).join("")}
        </div>`:`<p class="field-hint">${a(r("dossierNoData",{},t))}</p>`}

    <div class="dossier-actions-row">
      ${s.wikiUrl?`<a class="outline-btn" href="${a(s.wikiUrl)}" target="_blank" rel="noopener noreferrer">${a(r("dossierOpenWiki",{},t))}</a>`:""}
      <button type="button" class="ghost-btn" data-action="close-modal">${a(r("btnClose",{},t))}</button>
    </div>`,!0),gn("psychube",String(s.id),()=>Zi(e))}function yi(e,t,s=E()){let n=We(e,t);if(!n.length)return"";if(n.length===1&&n[0].type==="legacy")return r("legacyTeamLabel",{},s);let o=N(s)?" / ":" · ";return n.map(c=>{if(c.type==="flex")return Pa(c,s).label;if(c.type==="wild")return Ra(c,s).label;let l=c.raw||"",p=c.char||ae(l);return p?U(p.name,s):U(l,s)}).filter(Boolean).join(o)}function Ji(e){let t=E(),s=de(e);if(!s)return;dt(),i.activeDossierModal={type:"player",key:s};let n=new Map(i.maneMaps.map(y=>[y.id,y])),o=new Map(i.fbStages.map(y=>[y.id,y])),c=new Map(i.fbVersions.map(y=>[y.id,y])),l=new Map;for(let y of i.maneScores){let k=`${y.map_id}::${y.division}`;l.has(k)||l.set(k,[]),l.get(k).push(y)}let p=[],u=0,m=0,f=0n,d=null,b=e,h=new Map,$=y=>{for(let k of be(y)){let x=ae(k);if(!x)continue;let B=h.get(x.id);B?B.count+=1:h.set(x.id,{char:x,count:1})}};for(let y of l.values())y.sort(Xe),y.forEach((k,x)=>{if(de(k.display_name)!==s)return;b=k.display_name||b;let B=x+1;B===1&&(u+=1),B<=3&&(m+=1);let D=BigInt(k.score||0);D>f&&(f=D),$(k.carry);let O=n.get(k.map_id);p.push({mode:"mane",id:k.id,rank:B,title:O?le(O.name,t):r("modeMane",{},t),division:De(k.division,t),metricText:me(k.score,t),carry:_e(k.carry,t),section:O?.section||"new",mapId:k.map_id,rawDiv:k.division,sortVal:Number(k.score||0)})});let g=new Map;for(let y of i.fbRecords){let k=`${y.stage_id}::${y.group_code}`;g.has(k)||g.set(k,[]),g.get(k).push(y)}for(let y of g.values())y.sort(lt),y.forEach((k,x)=>{if(Ot(k)||de(k.display_name)!==s)return;b=k.display_name||b;let B=x+1;B===1&&(u+=1),B<=3&&(m+=1);let D=Number(k.rounds);Number.isFinite(D)&&(d===null||D<d)&&(d=D),$(k.carry_name);let O=o.get(k.stage_id),L=O?c.get(O.version_id):null;p.push({mode:"flashback",id:k.id,rank:B,title:`${L?`${L.code} · `:""}${O?kt(O.name,t):r("modeFlashback",{},t)}`,division:De(k.group_code,t),metricText:Ce(k.rounds,t),carry:_e(k.carry_name,t),verId:O?.version_id||k.version_id||"",stageId:k.stage_id,rawDiv:k.group_code,sortVal:0})});p.sort((y,k)=>y.rank-k.rank||k.sortVal-y.sortVal);let v=[...h.values()].sort((y,k)=>k.count-y.count).slice(0,6),S=new Set(i.maneScores.map(y=>y.id)),M=new Set(i.fbRecords.map(y=>y.id)),_=new Map;for(let y of i.maneDailyScores||[]){if(!y?.id||S.has(y.id)||de(y.display_name)!==s)continue;let k=`mane:${y.id}`;if(_.has(k))continue;let x=n.get(y.map_id);_.set(k,{mode:"mane",id:y.id,title:x?le(x.name,t):r("modeMane",{},t),division:De(y.division,t),metricText:me(y.score,t),carry:_e(y.carry,t),teamText:yi(y.team,y.carry,t),dateMs:Date.parse(y.approved_at||y.created_at||"")||0,scoreVal:Number(y.score||0)})}for(let y of i.fbApprovedRecords||[]){if(!y?.id||M.has(y.id)||de(y.display_name)!==s)continue;let k=`flashback:${y.id}`;if(_.has(k))continue;let x=o.get(y.stage_id),B=x?c.get(x.version_id):null;_.set(k,{mode:"flashback",id:y.id,title:`${B?`${B.code} · `:""}${x?kt(x.name,t):r("modeFlashback",{},t)}`,division:De(y.group_code,t),metricText:Ce(y.rounds,t),carry:_e(y.carry_name,t),teamText:yi(y.team,y.carry_name,t),dateMs:Date.parse(y.created_at||"")||0,scoreVal:0})}let T=[..._.values()].sort((y,k)=>k.dateMs-y.dateMs||k.scoreVal-y.scoreVal);we(`
    <div class="dossier-modal-head">
      <div style="min-width:0;flex:1">
        <div class="modal-eyebrow">${a(r("dossierPlayerEyebrow",{},t))}</div>
        <h2 class="is-player-name" style="margin-bottom:4px">${a(b)}</h2>
        <div class="dossier-badges-row">
          ${u>0?`<span class="hof-crown-pill">♛ ${a(r("hofCrownsLabel",{},t))} ×${u}</span>`:""}
          ${m>0?`<span class="dossier-pill">✦ ${a(r("hofPodiumsLabel",{},t))} ×${m}</span>`:""}
          <span class="dossier-pill">${a(oe(p.length,t))}</span>
        </div>
      </div>
    </div>

    <div class="dossier-stat-grid">
      <div class="dossier-stat-box">
        <strong>${u}</strong>
        <small>${a(r("dossierPlayerCrowns",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${m}</strong>
        <small>${a(r("dossierPlayerPodiums",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${p.length}</strong>
        <small>${a(r("dossierPlayerRuns",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${f>0n?a(ut(f,t)):d!==null?a(Ce(d,t)):"—"}</strong>
        <small>${a(f>0n?r("dossierPlayerBestMane",{},t):r("dossierPlayerBestFb",{},t))}</small>
      </div>
    </div>

    <div class="dossier-section-title"><span>${a(r("dossierPlayerFavCarries",{},t))}</span></div>
    ${v.length?`<div class="dossier-chip-list">
          ${v.map(({char:y,count:k})=>{let x=U(y.name,t);return`
              <button type="button" class="dossier-chip" data-open-char="${a(y.name)}">
                ${y.portrait?`<img src="${a(y.portrait)}" alt="" aria-hidden="true" />`:""}
                <span>${a(x)}</span>
                <small style="color:var(--gold)">×${k}</small>
              </button>`}).join("")}
        </div>`:`<p class="field-hint">${a(r("dossierNoData",{},t))}</p>`}

    <div class="dossier-section-title">
      <span>${a(r("dossierPlayerHistory",{},t))}</span>
      <span>${a(oe(p.length,t))}</span>
    </div>
    ${p.length?`<div class="dossier-run-list">
          ${p.map(y=>{let k=y.mode==="mane"?`data-jump-mane-record="${a(y.id)}" data-jump-section="${a(y.section)}" data-jump-map="${a(y.mapId)}" data-jump-div="${a(y.rawDiv)}"`:`data-jump-fb-record="${a(y.id)}" data-jump-ver="${a(y.verId)}" data-jump-stage="${a(y.stageId)}" data-jump-grp="${a(y.rawDiv)}"`;return`
              <div class="dossier-run-row">
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    <span class="dossier-pill">${a(y.mode==="mane"?r("modeMane",{},t):r("modeFlashback",{},t))}</span>
                    <strong style="color:var(--gold)">#${y.rank}</strong>
                    <strong>${a(y.title)}</strong>
                    <span style="color:var(--ink-muted)">(${a(y.division)})</span>
                  </div>
                  <div style="font-size:11px;color:var(--ink-muted);margin-top:3px">
                    ${a(r("mainDpsLabel",{},t))}: ${a(y.carry)}
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:10px;flex-shrink:0">
                  <strong style="font-family:var(--font-display);color:var(--copper-bright)">${a(y.metricText)}</strong>
                  <button type="button" class="text-link-btn" ${k}>${a(r("dossierJumpToBoard",{},t))}</button>
                </div>
              </div>`}).join("")}
        </div>`:`<p class="field-hint">${a(r("dossierNoData",{},t))}</p>`}

    ${T.length?`<div class="dossier-section-title">
           <span>${a(r("dossierPlayerSuperseded",{},t))}</span>
           <span>${a(oe(T.length,t))}</span>
         </div>
         <p class="dossier-superseded-note">${a(r("dossierSupersededNote",{},t))}</p>
         <div class="dossier-run-list">
           ${T.map(y=>`
             <div class="dossier-run-row is-superseded">
               <div style="min-width:0;flex:1">
                 <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                   <span class="dossier-pill">${a(y.mode==="mane"?r("modeMane",{},t):r("modeFlashback",{},t))}</span>
                   <span class="dossier-superseded-pill">${a(r("dossierSupersededTag",{},t))}</span>
                   <strong>${a(y.title)}</strong>
                   <span style="color:var(--ink-muted)">(${a(y.division)})</span>
                 </div>
                 <div style="font-size:11px;color:var(--ink-muted);margin-top:3px">
                   ${a(r("mainDpsLabel",{},t))}: ${a(y.carry)}${y.teamText?` · ${a(y.teamText)}`:""}
                 </div>
               </div>
               <div style="display:flex;align-items:center;gap:10px;flex-shrink:0">
                 <strong style="font-family:var(--font-display);color:var(--ink-muted)">${a(y.metricText)}</strong>
               </div>
             </div>`).join("")}
         </div>`:""}

    <div class="dossier-actions-row">
      <button type="button" class="ghost-btn" data-action="close-modal">${a(r("btnClose",{},t))}</button>
    </div>`,!0),gn("player",s,()=>Ji(e))}var Wa=0;async function Xi({date:e,division:t,mapIds:s}){if(fe()&&i.dataSource==="offline")return Us(i.maneDailyScores,{date:e,division:t,mapIds:s});let[n,o]=Gs(e,E()),c=[`approved_at=gte.${encodeURIComponent(n)}`,`approved_at=lt.${encodeURIComponent(o)}`];return t&&c.push(`division=eq.${encodeURIComponent(t)}`),s.length&&c.push(`map_id=in.(${s.map(l=>encodeURIComponent(l)).join(",")})`),Bt("mane_daily_scores",["approved_at.desc","id.asc"],"id,map_id,division,display_name,carry,team,score,approved_at,related_url",c.join("&"))}function Qi(){let{date:e}=i.maneDaily;return e&&/^\d{4}-\d{2}-\d{2}$/.test(e)?e:fe()&&i.dataSource==="offline"?Ks(i.maneDailyScores):Pt()}function _o(){let e=E(),{division:t,map:s}=i.maneDaily,n=Pt(),o=li(n,-1,e),c=Qi(),l=_t(e),p=i.maneMaps.map(b=>[b.id,le(b.name,e)]),u=fe()&&i.dataSource==="offline"?`<button type="button" class="paper-btn btn-export-offline" data-action="export-offline-excel">${a(r("btnExportExcel",{},e))}</button>`:"",m=new Map;for(let b of i.maneDailyScores||[]){let h=Rt(b?.approved_at),$=h?h.slice(0,10):"";$&&m.set($,(m.get($)||0)+1)}let f=[...m.entries()].sort((b,h)=>h[0].localeCompare(b[0])).slice(0,8),d=f.length?`<div class="daily-dates-bar" role="group" aria-label="${a(r("dailyActiveDates",{},e))}">
         <span style="font-family:var(--font-display);font-size:10px;letter-spacing:0.12em;color:var(--brass);text-transform:uppercase;flex-shrink:0">${a(r("dailyActiveDates",{},e))}</span>
         ${f.map(([b,h])=>`
           <button type="button" class="daily-date-chip ${b===c?"active":""}" data-mane-daily-date="${a(b)}">
             <span>${a(b)}</span>
             <small style="opacity:0.78">(${h})</small>
           </button>`).join("")}
       </div>`:"";return`<section class="board-panel">
    <div class="board-header">
      <div class="board-title-stack">
        <h2>${a(r("dailyTitle",{},e))}</h2>
        <p class="board-subtitle">${a(r("dailySubtitle",{},e))}${fe()&&i.dataSource==="offline"?` · ${a(r("dailyOfflineHint",{},e))}`:""}</p>
      </div>
      <div class="board-header-right">
        ${u}
        <button type="button" class="outline-btn" data-action="refresh-mane-daily">${a(r("btnRefresh",{},e))}</button>
      </div>
    </div>
    <div class="daily-filter-grid">
      <div class="field"><label for="maneDailyDate">${a(r("dailyDateLabel",{},e))}</label>
        <div class="daily-date-controls">
          <button type="button" class="daily-quick-btn ${c===n?"active":""}" data-mane-daily-date="${n}">${a(r("dailyToday",{},e))}</button>
          <button type="button" class="daily-quick-btn ${c===o?"active":""}" data-mane-daily-date="${o}">${a(r("dailyYesterday",{},e))}</button>
          <input id="maneDailyDate" type="date" data-mane-daily="date" value="${c}" max="${n}" aria-label="${a(r("dailyDateLabel",{},e))}" />
        </div>
      </div>
      <div class="field"><label for="maneDailyDivision">${a(r("fieldDivision",{},e))}</label>
        <select id="maneDailyDivision" data-mane-daily="division">${Te([["",r("dailyAllDivisions",{},e)],...Object.entries(l)],t)}</select>
      </div>
      <div class="field"><label for="maneDailyMap">${a(r("fieldBoss",{},e))}</label>
        <select id="maneDailyMap" data-mane-daily="map">${Te([["",r("dailyAllMaps",{},e)],...p],s)}</select>
      </div>
    </div>
    ${d}
    <div id="maneDailyResults" data-date="${c}" aria-live="polite"><p class="board-foot">${a(i.loading?r("emptyTitleLoading",{},e):r("dailyLoading",{},e))}</p></div>
  </section>`}async function ko(e){let t=E();if(!i.connected){i.loading||(e.textContent=r("offlineSyncFail",{},t));return}let s=++Wa,n=e.dataset.date,{division:o,map:c}=i.maneDaily;try{let l=await Xi({date:n,division:o,mapIds:c?[c]:[]});if(!e.isConnected||s!==Wa)return;if(!l.length){e.innerHTML=`<div class="empty-state"><h3>${a(r("dailyEmpty",{},t))}</h3></div>`;return}let p=new Map,u=new Map,m=new Map;for(let g of i.maneScores){p.set(g.id,g);let v=`${g.map_id}::${g.division}`;m.has(v)||m.set(v,[]),m.get(v).push(g)}for(let g of m.values())g.sort(Xe),g.forEach((v,S)=>u.set(v.id,S+1));let f=new Map,d=l.filter(g=>!p.has(g.id)).map(g=>g.id);if(d.length&&i.dataSource==="live"){try{for(let g=0;g<d.length;g+=200){let S=d.slice(g,g+200).map(_=>encodeURIComponent(_)).join(","),M=await St(`mane_entries?select=id%2Cteam_psychubes%2Cteam_resonance_codes&id=in.(${S})`);for(let _ of M||[])f.set(_.id,_)}}catch(g){console.warn("Could not load extra daily builds:",g)}if(!e.isConnected||s!==Wa)return}let b=new Map(i.maneMaps.map(g=>[g.id,g])),h=N(t)?", ":"、",$=l.map(g=>{let v=b.get(g.map_id),S=v?.section||"new",M=Fe(v?.name||"",S),_=v?le(v.name,t):r("modeMane",{},t),T=v?Cs(v.name,S,t):"",y=p.get(g.id),k=u.get(g.id)||0,{psychubes:x,resonanceCodes:B}=Ve(y||f.get(g.id)||g),D=_e(g.carry,t),O=(g.team||[]).map(A=>U(A,t)),L=`mane-daily-${g.id}`;Ke.set(L,{mode:"mane",recordId:g.id,dailyDate:n,section:S,mapId:g.map_id,division:g.division,rank:k,title:_,bossEn:T,bossThumb:M.thumb,subtitle:`${ge(S,t)} · ${ne(g.division,t)}`,player:g.display_name,carry:D,rawCarry:g.carry,team:g.team,displayTeam:O,psychubes:x,resonanceCodes:B,score:g.score,date:Rt(g.approved_at),related_url:g.related_url});let P=w("Time","时间",t),R=r("fieldBoss",{},t),ie=r("fieldDivision",{},t),F=r("colInvestigator",{},t),C=r("colLineup",{},t),G=r("scoreLabel",{},t),se=w("Actions","操作",t),X=new Set(be(g.carry).map(Y)),ye=We(g.team,g.carry),W=ye.some(A=>A.type==="char"&&A.char?.portrait)?`<div class="daily-mini-lineup" style="margin-top:4px">${ye.slice(0,4).map(A=>{if(A.type==="char"&&A.char?.portrait){let V=U(A.char.name,t);return`<span class="daily-mini-card${X.has(A.char?`char:${A.char.id}`:Y(A.raw))?" is-carry":""}" data-open-char="${a(A.char.name)}" role="button" tabindex="0" style="cursor:pointer" title="${a(V)}"><img src="${a(A.char.portrait)}" alt="${a(V)}" loading="lazy" decoding="async" /></span>`}return""}).join("")}</div>`:"";return`<tr>
        <td class="cell-daily-time" data-label="${a(P)}">${a(ci(g.approved_at,t))}</td>
        <td class="cell-daily-map" data-label="${a(R)}">${a(_)}</td>
        <td class="cell-daily-div" data-label="${a(ie)}">${a(De(g.division,t))}</td>
        <td class="cell-daily-player" data-label="${a(F)}"><span class="player-name is-clickable is-player-name" data-open-player="${a(g.display_name)}" role="button" tabindex="0">${a(g.display_name)}</span> ${sn(g,t)}</td>
        <td class="cell-daily-lineup" data-label="${a(C)}"><div class="carry-line daily-carry-line"><span class="carry-label">${a(r("mainDpsLabel",{},t))}</span><strong>${a(D)}</strong></div><div class="daily-team-text">${a(O.join(h))} ${wa(g.related_url,r("relatedLink",{},t))}</div>${W}</td>
        <td class="num-col cell-daily-score" data-label="${a(G)}"><span class="score-value">${me(g.score,t)}</span></td>
        <td class="cell-daily-actions" data-label="${a(se)}"><span class="daily-actions-wrap"><button type="button" class="card-trigger daily-action-btn" data-poster="${a(L)}">${a(r("viewCardBtn",{},t))}</button>${y?`<button type="button" class="text-link-btn" data-jump-mane-record="${a(g.id)}" data-jump-section="${a(S)}" data-jump-map="${a(g.map_id)}" data-jump-div="${a(g.division)}">${a(r("dailyJumpBtn",{},t))}</button>`:""}</span></td>
      </tr>`}).join("");e.innerHTML=`<p class="board-foot">${a(r("dailyCountFoot",{n:l.length,date:n},t))}</p>
      <div class="table-scroll"><table class="archive-table table-mane-daily">
        <thead><tr><th>${a(w("Time","时间",t))}</th><th>${a(r("fieldBoss",{},t))}</th><th>${a(r("fieldDivision",{},t))}</th><th>${a(r("colInvestigator",{},t))}</th><th>${a(r("mainDpsLabel",{},t))} / ${a(r("colLineup",{},t))}</th><th class="num-col">${a(r("scoreLabel",{},t))}</th><th style="text-align:right">${a(w("Actions","操作",t))}</th></tr></thead>
        <tbody>${$}</tbody>
      </table></div>`}catch{e.isConnected&&s===Wa&&(e.textContent=w("Unable to load daily scores right now. Click Refresh to try again.","成绩暂时无法读取，请点击刷新。",t))}}function Co(){let e=E();if(i.manePage==="daily")return _o();let t=i.manePage==="totals",s=t?i.maneTotalSection:i.maneSection,n=t?Bi():ze("new"),o=ze("rerun"),c=ze(i.maneSection);i.maneMaps.length&&!c.some(A=>A.id===i.maneMapId)&&(i.maneMapId=c[0]?.id||"");let l=`
    <div class="section-bar">
      <div class="section-tabs" role="group" aria-label="${a(r("sectionLabel",{},e))}">
        <button type="button" class="section-tab-btn ${s==="new"?"active":""}" data-mane-section="new">
          <span>${a(t?r("currentThree",{},e):ge("new",e))}</span>
          <span class="tab-count">${t?3:n.length}</span>
        </button>
        <button type="button" class="section-tab-btn ${s==="rerun"?"active":""}" data-mane-section="rerun">
          <span>${a(ge("rerun",e))}</span>
          <span class="tab-count">${o.length}</span>
        </button>
      </div>
      <button type="button" class="ghost-btn icon-btn section-refresh-btn" data-action="refresh" title="${a(r("btnRefresh",{},e))}" aria-label="${a(r("btnRefresh",{},e))}"><img class="uttu-micro-icon" src="./assets/uttu/btn_reset.webp" alt="" aria-hidden="true" /><span class="btn-label">${a(r("btnRefresh",{},e))}</span></button>
    </div>`;if(i.manePage==="rules")return Mo();if(i.manePage==="players")return Ao();if(t)return l+Eo(s==="new"?n:o);let p=c.find(A=>A.id===i.maneMapId),u=Fe(p?.name||"",i.maneSection),m=Kn(p?.name||"",e),f=p?le(p.name,e):r("navScores",{},e),d=p?Cs(p.name,i.maneSection,e):"",b=p?Rn(p.name,e):[],h=p?In(p.name,i.maneSection,e):"",$=u.hero&&u.hero!==u.thumb,g=new Map,v=new Map;for(let A of i.maneScores)if(A.division===i.maneDivision){g.set(A.map_id,(g.get(A.map_id)||0)+1);let V=v.get(A.map_id);(!V||Xe(A,V)<0)&&v.set(A.map_id,A)}let S=i.maneScores.filter(A=>A.map_id===i.maneMapId&&A.division==="zero").length,M=i.maneScores.filter(A=>A.map_id===i.maneMapId&&A.division==="max").length,_=i.maneScores.filter(A=>A.map_id===i.maneMapId&&A.division===i.maneDivision).sort(Xe),T=_[0]||null,y=cs(_,i.maneRoleMode,A=>A.carry,e),k=new Map(y.map(([A,V])=>[A,V.label]));i.maneCarry&&!k.has(i.maneCarry)&&(i.maneCarry="");let x=de(i.maneQuery),B=!!(i.maneCarry||i.maneAfflatus||x),D=_.map((A,V)=>({record:A,rank:V+1})).filter(({record:A})=>{let V=i.maneRoleMode==="member"?At(A.team,A.carry):be(A.carry);return i.maneCarry&&!V.some(q=>Y(q)===i.maneCarry)||i.maneAfflatus&&!V.some(q=>Oi(q,i.maneAfflatus))?!1:x?de(A.display_name).includes(x)||be(A.carry).some(q=>Et(q,x))||(A.team||[]).some(q=>Et(q,x)):!0}),O=D.map(({record:A,rank:V})=>{let q=`mane-${A.id}`,ee=_e(A.carry,e),he=(A.team||[]).map(ke=>U(ke,e)),{psychubes:re,resonanceCodes:pe}=Ve(A);Ke.set(q,{mode:"mane",recordId:A.id,section:i.maneSection,mapId:p?.id||i.maneMapId,division:i.maneDivision,rank:V,title:f,bossEn:d,bossThumb:u.thumb,subtitle:`${ge(i.maneSection,e)} · ${ne(i.maneDivision,e)}`,player:A.display_name,carry:ee,rawCarry:A.carry,team:A.team,displayTeam:he,psychubes:re,resonanceCodes:pe,score:A.score,date:ve(A.created_at,e),related_url:A.related_url});let ue=V<=3?`top-${V} is-podium`:"is-regular",xe=i.highlightRecordId===q?"is-highlighted":"",pt=sn(A,e);return`
      <article class="rank-row ${ue} ${xe}" data-record-row="${a(q)}">
        <div>${Wt(V,e)}</div>
        <div class="player-cell">
          <span class="player-name is-clickable is-player-name" data-open-player="${a(A.display_name)}" role="button" tabindex="0">${a(A.display_name)}</span>
          <div class="player-meta">
            <span title="${a(ve(A.created_at,e))}">${a(qt(A.created_at,e))}</span>
            ${wa(A.related_url,r("videoGuideLink",{},e))}
            ${pt}
          </div>
        </div>
        <div class="lineup-cell">
          <div class="carry-line">
            <span class="carry-label">${a(r("mainDpsLabel",{},e))}</span>
            <span>${a(ee)}</span>
          </div>
          ${hn(A.team,A.carry,re,e)}
        </div>
        ${Wi({mode:"mane",record:A,rank:V,pid:q,psychubes:re,resonanceCodes:pe,boardPeak:T,mapName:p?.name||"",stageFastest:null,lang:e})}
        <div class="result-cell">
          <div class="peak-score-ticket">
            <div class="peak-score-text">
              <span class="peak-label">${a(r("scoreLabel",{},e))}</span>
              <span class="score-value">${me(A.score,e)}</span>
            </div>
            ${Xs(A.score,e)}
          </div>
          <div class="row-actions">
            <button type="button" class="card-trigger" data-poster="${a(q)}">${a(r("viewCardBtn",{},e))}</button>
          </div>
        </div>
      </article>`}).join(""),L=B?`${D.length} / ${_.length}`:`${De(i.maneDivision,e)} · ${oe(_.length,e)}`,P=i.maneSection==="new"?r("weaknessLabel",{},e):r("favoredLabel",{},e),R=(u.weakness||[]).length?`<span class="glance-weakness"><span class="glance-label">${a(P)}</span>${u.weakness.map(A=>{let V=$e[A];return V?`<span class="glance-aff-chip"><img src="${a(V.icon)}" alt="" aria-hidden="true" />${a(Pe(A,e))}</span>`:""}).join("")}</span>`:"",ie=p?Ts(p.name,T?.score||0,e):null,F=ie?.thresholds?.length?ie.thresholds:[],C=i.maneSelectedAppraisal>=0&&i.maneSelectedAppraisal<F.length?i.maneSelectedAppraisal:-1,G=C>=0?F[C]:null,se=F.length?`<div class="boss-appraisal-strip" title="${a(r("appraisalClickHint",{},e))}">
         <div class="appraisal-rail">
           ${F.map((A,V)=>`
             <button type="button" class="appraisal-step ${A.reached?"is-cleared":""} ${C===V?"is-selected":""}" data-select-appraisal="${V}" aria-pressed="${C===V}" title="${a(A.scoreLabel)} · ${a(r("appraisalClickHint",{},e))}">
               <span class="appraisal-roman">${a(A.roman||Mt(V+1))}</span>
               <span class="appraisal-val">${a(A.scoreLabel)}</span>
             </button>`).join("")}
         </div>
       </div>
       ${G?`
         <div class="appraisal-callout" role="region" aria-label="${a(r("appraisalActiveLabel",{},e))}">
           <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
             <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
               <strong>${a(r("rowAppraisalStage",{roman:G.roman||Mt(C+1)},e))} · ${a(G.scoreLabel)}</strong>
               ${G.reached?`<span class="dossier-pill" style="border-color:rgba(130,196,136,0.52);color:#b5ebb9;background:rgba(84,152,92,0.2)">✓ ${a(r("appraisalClearedBadge",{},e))}</span>`:""}
             </div>
             <button type="button" class="text-link-btn" data-action="toggle-mane-mech">${a(i.maneMechOpen?r("btnCollapseMech",{},e):r("btnExpandMech",{},e))}</button>
           </div>
           <p>${Ue(G.desc,e)}</p>
         </div>`:""}`:"",X=i.maneScores.filter(A=>A.map_id===i.maneMapId),ye=!!(B||i.maneRoleMode!=="carry"),W=(i.maneCarry?1:0)+(i.maneAfflatus?1:0)+(x?1:0)+(i.maneRoleMode==="member"?1:0);return`
    ${l}
    <div class="board-grid">
      <aside class="sidebar-panel ${i.mobileFilterOpen?"is-filter-open":""}" aria-label="${a(r("headingLineupFilter",{},e))}">
        <div class="sidebar-dossier-block">
          ${Ut(r("headingSurvey",{},e),r("headingSurveyEn",{},e),De(i.maneDivision,e))}
          <div class="dossier-list" role="listbox" aria-label="${a(r("headingSurvey",{},e))}">
            ${c.map((A,V)=>{let q=g.get(A.id)||0,ee=v.get(A.id),he=vt(A),re=Fe(A.name,i.maneSection),pe=le(A.name,e),ue=A.edition?`v${A.edition}`:re.version?`v${re.version}`:"",xe=(re.weakness||[]).length?`<span class="dossier-aff-icons">${re.weakness.map(ke=>{let ps=$e[ke];return ps?.icon?`<img src="${a(ps.icon)}" alt="${a(Pe(ke,e))}" loading="lazy" decoding="async" />`:""}).join("")}</span>`:"",pt=A.opens_at?`${i.maneSection==="new"&&ue?`${ue} · `:""}${r("opensAt",{time:hs(A.opens_at,e)},e)}`:ue||ge("rerun",e);return`
                <button type="button" class="dossier-item ${A.id===i.maneMapId?"active":""} ${he?"":"is-upcoming"} ${re.thumb?"has-boss-bg":""}" data-mane-map="${a(A.id)}" title="${a(pe)} (${a(he?oe(q,e):w("Opening Soon","待开放",e))})">
                  ${re.thumb?`<span class="dossier-boss-art" style="background-image:url('${a(re.thumb)}');background-position:${a(re.pos)}" aria-hidden="true"></span>`:""}
                  <span class="survey-num-box" aria-hidden="true">${V+1}</span>
                  <span class="dossier-main">
                    <span class="dossier-name">${a(pe)}</span>
                    <span class="dossier-meta-line">
                      ${xe}
                      <span class="dossier-sub">${a(pt)}</span>
                    </span>
                  </span>
                  <span class="dossier-right-col">
                    ${he&&ee?`<span class="dossier-peak-preview">${a(ut(ee.score,e))}</span>`:""}
                    <span class="dossier-badge">${a(he?oe(q,e):w("Soon","待开放",e))}</span>
                  </span>
                </button>`}).join("")||`<p class="sidebar-note">${a(r("emptyTitleLoading",{},e))}</p>`}
          </div>
        </div>

        <div class="sidebar-portrayal-block">
          ${Ut(r("headingPortrayal",{},e),r("headingPortrayalEn",{},e))}
          <div class="portrayal-control-row">
            <div class="segmented-toggle">
              <button type="button" class="seg-btn ${i.maneDivision==="zero"?"active":""}" data-mane-div="zero">
                <span>${a(ne("zero",e))}</span><small>${a(oe(S,e))}</small>
              </button>
              <button type="button" class="seg-btn ${i.maneDivision==="max"?"active":""}" data-mane-div="max">
                <span>${a(ne("max",e))}</span><small>${a(oe(M,e))}</small>
              </button>
            </div>
            <button type="button" class="mobile-filter-toggle ${i.mobileFilterOpen?"open":""} ${W?"has-active":""}" data-action="toggle-mobile-filter" aria-expanded="${i.mobileFilterOpen}">
              <img class="uttu-micro-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
              <span>${a(r("mobileFilterBtn",{},e))}${W?` (${W})`:""}</span>
              <span class="filter-caret" aria-hidden="true">${i.mobileFilterOpen?"▴":"▾"}</span>
            </button>
          </div>
        </div>

        <div class="lineup-filter-box">
          <div class="ig-heading">
            <span class="ig-heading-left">
              <span class="ig-tri" aria-hidden="true">▶</span>
              <span class="ig-cn">${a(r("headingLineupFilter",{},e))}</span>
              <span class="ig-bar" aria-hidden="true"></span>
              <span class="ig-en">${a(r("headingLineupFilterEn",{},e))}</span>
            </span>
            <button type="button" class="filter-reset-btn" data-action="reset-mane-filter" ${ye?"":"disabled"} title="${a(r("clearFilter",{},e))}">
              <img src="./assets/uttu/btn_reset.webp" alt="" aria-hidden="true" />
              <span>${a(r("resetFilter",{},e))}</span>
            </button>
          </div>

          <div class="role-mode-toggle" role="group" aria-label="${a(r("headingLineupFilter",{},e))}">
            <button type="button" class="role-pill ${i.maneRoleMode==="carry"?"active":""}" data-mane-role="carry">${a(r("roleCarryOnly",{},e))}</button>
            <button type="button" class="role-pill ${i.maneRoleMode==="member"?"active":""}" data-mane-role="member">${a(r("roleAnyMember",{},e))}</button>
          </div>

          <div class="field" style="margin-bottom:8px">
            <select id="maneCarrySelect" class="filter-select" aria-label="${a(i.maneRoleMode==="carry"?r("allCarriesOption",{},e):r("allMembersOption",{},e))}">
              <option value="">${a(i.maneRoleMode==="carry"?`${r("allCarriesOption",{},e)} (${y.length})`:`${r("allMembersOption",{},e)} (${y.length})`)}</option>
              ${Te(y.map(([A,V])=>[A,`${V.label} (${V.count})`]),i.maneCarry)}
            </select>
          </div>

          ${Gi(i.maneAfflatus,"data-mane-aff",e)}

          <div class="search-input-wrap">
            <img class="search-input-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
            <input id="maneSearchInput" class="filter-input has-icon" type="search" placeholder="${a(r("searchPlaceholderMane",{},e))}" value="${a(i.maneQuery)}" aria-label="${a(r("searchPlaceholderMane",{},e))}" />
          </div>
        </div>

        ${Hi(_,A=>A.carry,i.maneCarry,"mane",e)}

        <div class="sidebar-note">
          ${a(i.maneSection==="rerun"?r("sidebarNoteRerun",{},e):r("sidebarNoteMane",{},e))}
        </div>
      </aside>

      <section class="board-panel" aria-label="${a(r("maneTitle",{},e))}">
        <div class="board-header ${u.thumb?"has-boss-art":""}">
          <span class="boss-stamp-edge" aria-hidden="true"></span>
          ${u.thumb?`<div class="boss-header-backdrop" style="background-image:url('${a(u.thumb)}');background-position:${a(u.pos)}" aria-hidden="true"></div>`:""}
          <span class="boss-wanted-wm" aria-hidden="true">WANTED</span>
          ${$?`<img class="boss-header-cutout" src="${a(u.hero)}" alt="" aria-hidden="true" loading="eager" fetchpriority="high" decoding="async" />`:""}
          <div class="boss-header-scrim" aria-hidden="true"></div>
          <div class="board-title-stack">
            <div class="boss-tips-row">
              <span class="boss-tips-label">${a(r("tipsLabel",{},e))}</span>
              ${R}
              ${b.map(A=>`<span class="tip-paper-tag">${a(A)}</span>`).join("")}
            </div>
            <div class="boss-headline-wrap">
              <h2>${a(f)}</h2>
              ${d?`<span class="boss-en-sub">${a(d)}</span>`:""}
            </div>
            <div class="boss-quick-glance">
              <span class="glance-meta">${a([i.maneSection==="new"&&p?.edition?`v${p.edition}`:"",m?.turns?Ce(m.turns,e):"",p?.opens_at?r("opensAt",{time:hs(p.opens_at,e)},e):""].filter(Boolean).join(" · "))}</span>
              ${m?`<button type="button" class="mech-toggle-btn ${i.maneMechOpen?"active":""}" data-action="toggle-mane-mech" aria-expanded="${i.maneMechOpen}">${a(i.maneMechOpen?r("btnCollapseMech",{},e):r("btnExpandMech",{},e))}</button>`:""}
              ${h?`<a class="text-link-btn" href="${a(h)}" target="_blank" rel="noopener noreferrer">${a(r("bossWikiLink",{},e))}</a>`:""}
              ${i.maneCarry?`<span class="glance-active-chip">${a(i.maneRoleMode==="carry"?r("mainDpsLabel",{},e):r("roleAnyMember",{},e))}: ${a(k.get(i.maneCarry)||"")}</span>`:""}
              ${i.maneAfflatus?`<span class="glance-active-chip">${a(Pe(i.maneAfflatus,e))}</span>`:""}
              ${B?`<button type="button" class="glance-clear-btn" data-action="reset-mane-filter">✕ ${a(r("clearFilter",{},e))}</button>`:""}
            </div>
            ${se}
          </div>
          <div class="boss-peak-widget">
            <div class="boss-peak-eyebrow">
              <span>${a(r("bossPeakLabel",{},e))}</span>
              <span class="boss-peak-count">${a(L)}</span>
            </div>
            ${T?`<div class="peak-score-ticket">
                   <div class="peak-score-text">
                     <span class="peak-label is-player-name">${a(T.display_name)}</span>
                     <span class="score-value">${me(T.score,e)}</span>
                   </div>
                   ${Xs(T.score,e)}
                 </div>`:`<div class="peak-score-ticket"><div class="peak-score-text"><span class="peak-label">${a(r("emptyTitleEmpty",{},e))}</span><span class="score-value">—</span></div></div>`}
            <div class="boss-peak-actions">
              ${i.connected&&vt(p)?`<button type="button" class="paper-btn boss-submit-btn" data-action="open-submit">${a(r("submitThisBoss",{},e))}</button>`:""}
            </div>
          </div>
        </div>

        ${$o(m,e)}

        ${Vi("mane",_,X,e)}

        ${D.length?`<div class="rank-list">
               <div class="rank-list-head">
                 <span>${a(r("colRank",{},e))}</span><span>${a(r("colInvestigator",{},e))}</span><span>${a(r("colLineup",{},e))}</span><span>${a(r("colTactical",{},e))}</span><span class="col-right">${a(r("colScoreGrade",{},e))}</span>
               </div>
               ${O}
             </div>`:`<div class="empty-state">
               <span class="empty-glyph">✦</span>
               <h3>${a(i.loading?r("emptyTitleLoading",{},e):_.length?r("emptyTitleFiltered",{},e):p&&!vt(p)?w("Opening Soon","暂未开放",e):r("emptyTitleEmpty",{},e))}</h3>
               <p>${a(i.loading?r("statusSyncing",{},e):_.length?r("emptyDescFiltered",{},e):p&&!vt(p)?w(`Scheduled to open on ${ve(p.opens_at,e)}. Submissions will unlock automatically.`,`预计于 ${ve(p.opens_at,e)} 开放，届时将自动开启投稿。`,e):r("emptyDescMane",{},e))}</p>
               ${_.length?`<button type="button" class="outline-btn" data-action="reset-mane-filter">${a(r("clearFilter",{},e))}</button>`:i.connected&&vt(p)?`<button type="button" class="copper-btn" data-action="open-submit">${a(r("emptyActionSubmit",{},e))}</button>`:""}
             </div>`}
        <div class="board-foot">
          <span>${a(r("boardFootMane",{},e))}</span>
        </div>
      </section>
    </div>`}function Eo(e){let t=E(),s=i.maneTotalSection==="new",n=e.length;if(s&&!n){let m=!i.maneTotalsFailed&&(i.loading||Be.has("maneCore")||Be.has("maneTotals")||!Se.maneTotals&&i.dataSource==="live")?r("emptyTitleLoading",{},t):w("Could not load the current three bosses. Please refresh.","本期三图加载失败，请刷新重试。",t);return`<div class="empty-state" role="status"><h3>${a(m)}</h3></div>`}let o=Vs(i.maneTotals,s?null:"rerun",null,i.maneDivision,e.map(u=>u.id),t),c=N(t)?", ":"、",l=fe()&&i.dataSource==="offline"?`<button type="button" class="paper-btn btn-export-offline" data-action="export-offline-excel">${a(r("btnExportExcel",{},t))}</button>`:"",p=o.length?Math.max(1,Number(o[0].total||1n)):1;return`
    <div class="board-panel">
      <div class="board-header">
        <div class="board-title-stack">
          <div class="board-survey-tag"><span>${a(r("totalsEyebrow",{},t))}</span></div>
          <div class="boss-headline-wrap">
            <h2>${a(r("totalsTitle",{},t))}</h2>
            <span class="boss-en-sub">${a(Fi(t))}</span>
          </div>
          <div class="paper-tag-row">
            <span class="paper-tag">${a(ne(i.maneDivision,t))}</span>
            <span class="paper-tag dark">${a(_n(n,t))}</span>
          </div>
        </div>
        <div class="board-header-right">
          ${l}
          <div class="segmented-toggle" style="min-width:210px">
            <button type="button" class="seg-btn ${i.maneDivision==="zero"?"active":""}" data-mane-div="zero"><span>${a(ne("zero",t))}</span></button>
            <button type="button" class="seg-btn ${i.maneDivision==="max"?"active":""}" data-mane-div="max"><span>${a(ne("max",t))}</span></button>
          </div>
        </div>
      </div>

      <div class="totals-methodology">
        ${s?`<strong style="font-size:14px">${e.map(u=>a(le(u.name,t))).join(" ＋ ")}</strong>`:""}
        <div class="method-item">${a(r(s?"totalsMethodCurrent":"totalsMethodScope",{},t))}</div>
        <div class="method-item">${a(r("totalsMethodZero",{},t))}</div>
        <div class="method-item">${a(r("totalsMethodMerge",{},t))}</div>
      </div>

      ${o.length?`<div class="table-scroll">
            <table class="archive-table table-mane-totals">
              <thead><tr><th style="width:76px">${a(r("colRank",{},t))}</th><th>${a(r("mainDpsLabel",{},t))}</th><th>${a(w("Per-Boss Best Breakdown","各图最高分明细",t))}</th><th class="num-col">${a(w("Total Score","调查总分",t))}</th></tr></thead>
              <tbody>
                ${o.map((u,m)=>{let f=Math.min(100,Math.max(4,Math.round(Number(u.total||0n)/p*100)));return`
                    <tr>
                      <td class="cell-rank">${Wt(m+1,t)}</td>
                      <td class="cell-entity">
                        <div style="display:flex;align-items:center;gap:6px">
                          <span data-open-char="${a(u.carry_cn||u.carry_name)}" role="button" tabindex="0" style="cursor:pointer;display:inline-flex" title="${a(u.carry_name)}">${Ki(u.carry_cn||u.carry_name,t)}</span>
                          <button type="button" class="entity-jump-btn" data-jump-mane-carry="${a(u.carry_key)}" data-jump-carry-name="${a(u.carry_name)}" data-jump-map="${a(u.map_scores?.[0]?.map_id||"")}" title="${a(u.carry_name)}">
                            <span style="min-width:0">
                              <strong style="font-family:var(--font-serif);font-size:15px">${a(u.carry_name)}</strong>
                            </span>
                            <span class="entity-jump-arrow" aria-hidden="true">↗</span>
                          </button>
                        </div>
                      </td>
                      <td class="cell-detail">
                        <details class="map-breakdown">
                          <summary>${a(r("totalsBreakdownSummary",{count:u.map_count},t))}${n?` / ${n}`:""}</summary>
                          <ul>
                            ${(u.map_scores||[]).map(d=>{let b=Fe(d.name,e.find(h=>h.id===d.map_id)?.section);return`
                              <li>
                                ${b?.thumb?`<img class="breakdown-boss-thumb" src="${a(b.thumb)}" alt="" aria-hidden="true" loading="lazy" decoding="async" />`:""}
                                <strong>${a(le(d.name,t))}</strong> · <span style="display:inline;color:var(--copper-bright)">${me(d.score,t)}</span>
                                <button type="button" class="text-link-btn" style="margin-left:8px" data-jump-mane-carry="${a(u.carry_key)}" data-jump-carry-name="${a(u.carry_name)}" data-jump-map="${a(d.map_id)}">${a(r("totalsWatchMap",{},t))}</button>
                                <span>${a(r("colInvestigator",{},t))}: <em class="is-player-name" style="font-style:normal">${a(d.player)}</em> · ${a((d.team||[]).map(h=>U(h,t)).join(c))}</span>
                              </li>`}).join("")}
                          </ul>
                        </details>
                      </td>
                      <td class="num-col cell-primary" data-label="${a(w("Total Score","调查总分",t))}">
                        <span class="score-value">${me(u.total,t)}</span>
                        <div class="totals-bar-track"><div class="totals-bar-fill" style="width:${f}%"></div></div>
                      </td>
                    </tr>`}).join("")}
              </tbody>
            </table>
          </div>`:`<div class="empty-state"><span class="empty-glyph">✦</span><h3>${a(Be.has("maneTotals")||i.loading?r("emptyTitleLoading",{},t):r("totalsEmpty",{},t))}</h3></div>`}
      <div class="board-foot">
        <span>${a(ne(i.maneDivision,t))} · ${a(oe(o.length,t))}</span>
      </div>
    </div>`}function Ao(){let e=E(),t=N(e)?"en":"zh-CN",s={all:r("playersScopeAll",{},e),new:r("playersScopeNew",{},e),rerun:r("playersScopeRerun",{},e)},n={all:r("playersDivAll",{},e),zero:ne("zero",e),max:ne("max",e)},o=ze("new"),c=ze("rerun"),l=i.manePlayerScope==="new"?o:i.manePlayerScope==="rerun"?c:[...o,...c],p=new Map(l.map(d=>[d.id,d])),u=new Map;for(let d of i.maneScores){if(!p.has(d.map_id)||i.manePlayerDiv!=="all"&&d.division!==i.manePlayerDiv)continue;let b=`${d.map_id}::${d.division}`;u.has(b)||u.set(b,[]),u.get(b).push(d)}let m=new Map;for(let d of u.values())d.sort(Xe),d.forEach((b,h)=>{let $=h+1,g=de(b.display_name);if(!g)return;let v=m.get(g);v||(v={name:b.display_name,recordCount:0,firstCount:0,podiumCount:0,bestScore:0n,bestLabel:"",carryCounts:new Map,entries:[]},m.set(g,v));let S=p.get(b.map_id),M=S?le(S.name,e):r("modeMane",{},e),_=BigInt(b.score||0);v.recordCount+=1,$===1&&(v.firstCount+=1),$<=3&&(v.podiumCount+=1);for(let T of be(b.carry)){let y=ae(T);if(!y)continue;let k=v.carryCounts.get(y.id);k?k.count+=1:v.carryCounts.set(y.id,{char:y,count:1})}_>v.bestScore&&(v.bestScore=_,v.bestLabel=`${M} · ${De(b.division,e)}`),v.entries.push({id:b.id,section:S?.section||"new",mapId:b.map_id,mapName:M,division:b.division,rank:$,score:_,carry:_e(b.carry,e)})});let f=[...m.values()].map(d=>(d.entries.sort((b,h)=>b.rank-h.rank||(h.score>b.score?1:h.score<b.score?-1:0)),d.favChars=[...d.carryCounts.values()].sort((b,h)=>h.count-b.count).slice(0,3),d)).sort((d,b)=>b.recordCount-d.recordCount||b.firstCount-d.firstCount||b.podiumCount-d.podiumCount||(b.bestScore>d.bestScore?1:b.bestScore<d.bestScore?-1:0)||String(d.name).localeCompare(String(b.name),t));return`
    <div class="section-bar">
      <div class="section-tabs" role="group" aria-label="${a(r("sectionLabel",{},e))}">
        ${Object.entries(s).map(([d,b])=>`<button type="button" class="section-tab-btn ${d===i.manePlayerScope?"active":""}" data-mane-player-scope="${d}">${a(b)}</button>`).join("")}
      </div>
      <div class="section-tabs" role="group" aria-label="${a(r("fieldDivision",{},e))}">
        ${Object.entries(n).map(([d,b])=>`<button type="button" class="outline-btn ${d===i.manePlayerDiv?"selected":""}" data-mane-player-div="${d}">${a(b)}</button>`).join("")}
      </div>
    </div>

    <div class="board-panel">
      <div class="board-header">
        <div class="board-title-stack">
          <div class="boss-headline-wrap">
            <h2>${a(r("playersManeTitle",{},e))}</h2>
            <span class="boss-en-sub">Hall of Fame</span>
          </div>
          <div class="paper-tag-row">
            <span class="paper-tag">${a(s[i.manePlayerScope])}</span>
            <span class="paper-tag dark">${a(n[i.manePlayerDiv])}</span>
          </div>
        </div>
        <span class="count-tag">${a(oe(f.length,e))}</span>
      </div>

      ${f.length?`<div class="table-scroll">
            <table class="archive-table table-mane-players">
              <thead>
                <tr>
                  <th style="width:70px">${a(r("colRank",{},e))}</th>
                  <th>${a(w("Timekeeper","调查员",e))}</th>
                  <th>${a(w("Honors & Active Rankings","荣誉分布与持榜明细",e))}</th>
                  <th class="num-col">${a(r("playersBestScore",{},e))}</th>
                  <th class="num-col" style="width:128px">${a(r("playersHoldings",{},e))}</th>
                </tr>
              </thead>
              <tbody>
                ${f.map((d,b)=>`
                  <tr>
                    <td class="cell-rank">${Wt(b+1,e)}</td>
                    <td class="cell-entity">
                      <div style="display:flex;flex-direction:column;gap:4px">
                        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                          <span class="player-name is-clickable is-player-name" data-open-player="${a(d.name)}" role="button" tabindex="0">${a(d.name)}</span>
                          <button type="button" class="text-link-btn" data-jump-mane-player="${a(d.name)}" data-jump-section="${a(d.entries[0]?.section||"new")}" data-jump-map="${a(d.entries[0]?.mapId||"")}" data-jump-div="${a(d.entries[0]?.division||"zero")}">${a(r("totalsWatchMap",{},e))}</button>
                        </div>
                        ${d.favChars.length?`
                          <div class="hof-fav-chars">
                            ${d.favChars.map(({char:h})=>{let $=U(h.name,e);return h.portrait?`<img src="${a(h.portrait)}" alt="${a($)}" title="${a($)}" data-open-char="${a(h.name)}" role="button" tabindex="0" style="cursor:pointer" loading="lazy" decoding="async" />`:""}).join("")}
                          </div>`:""}
                      </div>
                    </td>
                    <td class="cell-detail">
                      <div class="honor-badges-row hof-medals">
                        ${d.firstCount?`<span class="hof-crown-pill">♛ ${a(r("hofCrownsLabel",{},e))} ×${d.firstCount}</span>`:""}
                        ${d.podiumCount?`<span class="honor-chip bronze">${a(r("hofPodiumsLabel",{},e))} ×${d.podiumCount}</span>`:""}
                      </div>
                      <details class="map-breakdown">
                        <summary>${a(r("playersExpandRecords",{n:d.recordCount},e))}</summary>
                        <ul>
                          ${d.entries.map(h=>`
                            <li>
                              <strong>#${h.rank} ${a(h.mapName)}</strong> (${a(De(h.division,e))}) ·
                              <span style="display:inline;color:var(--copper-bright)">${me(h.score,e)}</span>
                              <button type="button" class="text-link-btn" style="margin-left:8px" data-jump-mane-record="${a(h.id)}" data-jump-section="${a(h.section)}" data-jump-map="${a(h.mapId)}" data-jump-div="${a(h.division)}">${a(r("totalsWatchMap",{},e))}</button>
                              <span>${a(r("mainDpsLabel",{},e))}: ${a(h.carry)}</span>
                            </li>`).join("")}
                        </ul>
                      </details>
                    </td>
                    <td class="num-col cell-secondary" data-label="${a(r("playersBestScore",{},e))}">
                      <div class="cell-metric-val">
                        <span class="score-value" style="font-size:15.5px">${me(d.bestScore,e)}</span>
                        <div class="cell-metric-sub">${a(d.bestLabel)}</div>
                      </div>
                    </td>
                    <td class="num-col cell-primary" data-label="${a(r("playersHoldings",{},e))}"><span class="score-value">${d.recordCount}</span></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:`<div class="empty-state"><span class="empty-glyph">♙</span><h3>${a(r("playersEmpty",{},e))}</h3></div>`}
      <div class="board-foot">
        <span>${a(r("playersManeFoot",{},e))}</span>
      </div>
    </div>`}function Mo(){let e=E(),t=r("rulesManeItems",{},e)||[];return`
    ${_a("mane-rules",e)}
    <div class="rules-grid">
      ${t.map(([s,n,o])=>`
        <article class="rule-card">
          <span class="rule-num">${a(s)}</span>
          <h3>${a(n)}</h3>
          <p>${a(o)}</p>
        </article>`).join("")}
    </div>`}function To(e,t,s=E()){let n=e?.enemies||[];if(!n.length)return[];let c=String(t?.enemies||"").split("+").map(l=>l.trim()).filter(Boolean);return n.map((l,p)=>{let u=c[p]||"",m=u.match(/[（(]([^）)]+)[）)]/),f=u.match(/×\s*(\d+)/),d=m?`${m[1]}${f?` ×${f[1]}`:""}`:"";return{name:N(s)?l.en:l.name,icon:l.icon,hp:d}})}function xo(){let e=E();if(i.fbPage==="rules")return Po();if(i.fbPage==="carries")return Do();if(i.fbPage==="players")return Lo();let t=i.fbVersions.find(C=>C.id===i.fbVersionId),s=Ht(t),n=Le(i.fbVersionId);i.fbVersions.length&&!n.some(C=>C.id===i.fbStageId)&&(i.fbStageId=n[0]?.id||"");let o=n.find(C=>C.id===i.fbStageId),c=Un(o,e),l=Ia(o),p=o?kt(o.name,e):r("fbTitle",{},e),u=p.split(/\s*[\/／]\s*/).map(C=>C.trim()).filter(Boolean),m=To(l,c,e),f=N(e)?l?.wikiEn:l?.wikiZh,d=new Map,b=new Map;for(let C of i.fbRecords)if(C.group_code===i.fbGroup){d.set(C.stage_id,(d.get(C.stage_id)||0)+1);let G=b.get(C.stage_id);(G===void 0||Number(C.rounds)<G)&&b.set(C.stage_id,Number(C.rounds))}let h=i.fbRecords.filter(C=>C.stage_id===i.fbStageId&&C.group_code==="zero").length,$=i.fbRecords.filter(C=>C.stage_id===i.fbStageId&&C.group_code==="max").length,g=i.fbRecords.filter(C=>C.stage_id===i.fbStageId&&C.group_code===i.fbGroup).sort(lt),v=g[0]||null,S=g.filter(Ot).length,M=new Map(i.fbStages.map(C=>[C.id,i.fbVersions.find(G=>G.id===C.version_id)?.code])),_=cs(g,i.fbRoleMode,C=>C.carry_name,e),T=new Map(_.map(([C,G])=>[C,G.label]));i.fbCarry&&!T.has(i.fbCarry)&&(i.fbCarry="");let y=de(i.fbQuery),k=i.fbGroup==="zero"&&i.fbResonanceOnly,x=!!(i.fbCarry||i.fbAfflatus||y||k),B=g.map((C,G)=>({record:C,rank:G+1})).filter(({record:C})=>{if(k&&!C.resonance_ten)return!1;let G=At(C.team,C.carry_name),se=i.fbRoleMode==="member"?G:be(C.carry_name);return i.fbCarry&&!se.some(X=>Y(X)===i.fbCarry)||i.fbAfflatus&&!se.some(X=>Oi(X,i.fbAfflatus))?!1:y?de(C.display_name).includes(y)||be(C.carry_name).some(X=>Et(X,y))||G.some(X=>Et(X,y))||(C.team||[]).some(X=>de(X).includes(y)):!0}),D=i.fbArchives.filter(C=>!k&&C.stage_id===i.fbStageId&&C.group_code===i.fbGroup).sort((C,G)=>C.display_order-G.display_order),O=B.map(({record:C,rank:G})=>{let se=`fb-${C.id}`,X=_e(C.carry_name,e),ye=bn(C.team)?C.team:(C.team||[]).map(pe=>U(pe,e)),{psychubes:W,resonanceCodes:A}=Ve(C);Ke.set(se,{mode:"flashback",recordId:C.id,versionId:t?.id||i.fbVersionId,stageId:o?.id||i.fbStageId,group:i.fbGroup,rank:G,title:p,bossEn:c?.code||"",bossThumb:l?.hero||"",subtitle:`${t?Ee(t,e):""} · ${ne(i.fbGroup,e)}`,player:C.display_name,carry:X,rawCarry:C.carry_name,team:C.team,displayTeam:ye,psychubes:W,resonanceCodes:A,resonanceTen:!!(C.group_code==="zero"&&C.resonance_ten),rounds:C.rounds,date:ve(C.created_at,e),related_url:C.related_url});let V=G<=3?`top-${G} is-podium`:"is-regular",q=i.highlightRecordId===se?"is-highlighted":"",ee=sn(C,e),he=Ot(C)?M.get(C.source_stage_id):"",re=Number(C.rounds)<=2;return`
      <article class="rank-row ${V} ${q}" data-record-row="${a(se)}">
        <div>${Wt(G,e)}</div>
        <div class="player-cell">
          <span class="player-name is-clickable is-player-name" data-open-player="${a(C.display_name)}" role="button" tabindex="0">${a(C.display_name)}</span>
          <div class="player-meta">
            <span title="${a(ve(C.created_at,e))}">${a(qt(C.created_at,e))}</span>
            ${he?`<span class="paper-tag dark" data-fb-inherited>${a(w(`From ${he}`,`${he} 沿用`,e))}</span>`:""}
            ${wa(C.related_url,r("videoGuideLink",{},e))}
            ${C.group_code==="zero"&&C.resonance_ten?ki(e):""}
            ${ee}
          </div>
        </div>
        <div class="lineup-cell">
          <div class="carry-line">
            <span class="carry-label">${a(r("mainDpsLabel",{},e))}</span>
            <span>${a(X)}</span>
          </div>
          ${hn(C.team,C.carry_name,W,e)}
        </div>
        ${Wi({mode:"flashback",record:C,rank:G,pid:se,psychubes:W,resonanceCodes:A,boardPeak:null,mapName:"",stageFastest:v,lang:e})}
        <div class="result-cell">
          <span class="round-badge ${re?"is-fast":""}">${C.rounds}<small>${a(N(e)?Number(C.rounds)===1?"Round":"Rounds":"回合")}</small></span>
          <div class="row-actions">
            <button type="button" class="card-trigger" data-poster="${a(se)}">${a(r("viewCardBtn",{},e))}</button>
          </div>
        </div>
      </article>`}).join(""),L=D.length?`
    <div class="board-foot"><span>${a(r("adminTabHistorical",{},e))} · ${a(ne(i.fbGroup,e))}</span></div>
    <div class="table-scroll">
      <table class="archive-table table-fb-archives">
        <thead><tr><th>${a(r("mainDpsLabel",{},e))}</th><th>${a(r("legacyTeamLabel",{},e))}</th><th>${a(r("colInvestigator",{},e))}</th><th class="num-col">${a(r("colRounds",{},e))}</th></tr></thead>
        <tbody>
          ${D.map(C=>`
            <tr>
              <td class="cell-entity" data-label="${a(r("mainDpsLabel",{},e))}">${(C.carry_names||[]).map(G=>a(U(G,e))).join(" / ")}</td>
              <td class="cell-detail" data-label="${a(r("legacyTeamLabel",{},e))}">${a(C.lineup_label)}</td>
              <td class="cell-secondary is-player-name" data-label="${a(r("colInvestigator",{},e))}">${a(C.credited_player)}</td>
              <td class="num-col cell-primary" data-label="${a(r("colRounds",{},e))}">≤ 6R</td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`:"",P=x?`${B.length} / ${g.length}`:`${De(i.fbGroup,e)} · ${oe(g.length,e)}`,R=i.fbRecords.filter(C=>C.stage_id===i.fbStageId),ie=!!(x||i.fbRoleMode!=="carry"),F=[i.fbCarry,i.fbAfflatus,y,i.fbRoleMode==="member",k].filter(Boolean).length;return`
    <div class="section-bar fb-section-bar">
      <div class="fb-version-picker">
        <label for="fbVersionSelect" class="fb-version-label">${a(r("versionSelectLabel",{},e))}</label>
        <select id="fbVersionSelect" class="filter-select fb-version-select">
          ${Te(i.fbVersions.map(C=>[C.id,Ee(C,e)]),i.fbVersionId)}
        </select>
        ${t&&!s?`<span class="glance-active-chip fb-opens-soon-chip">✦ ${a(w(`Submissions open ${ve(t.opens_at,e)}`,`${ve(t.opens_at,e)} 自动开放投稿`,e))}</span>`:""}
      </div>
      <button type="button" class="ghost-btn icon-btn section-refresh-btn" data-action="refresh" title="${a(r("btnRefresh",{},e))}" aria-label="${a(r("btnRefresh",{},e))}"><img class="uttu-micro-icon" src="./assets/uttu/btn_reset.webp" alt="" aria-hidden="true" /><span class="btn-label">${a(r("btnRefresh",{},e))}</span></button>
    </div>

    ${_a("fb-board",e)}

    <div class="board-grid">
      <aside class="sidebar-panel ${i.mobileFilterOpen?"is-filter-open":""}" aria-label="${a(r("headingLineupFilter",{},e))}">
        <div class="sidebar-dossier-block">
          ${Ut(r("headingStageSelect",{},e),r("headingStageSelectEn",{},e),De(i.fbGroup,e))}
          <div class="dossier-list">
            ${n.map(C=>{let G=d.get(C.id)||0,se=b.get(C.id),X=Ia(C),ye=kt(C.name,e),W=(X?.enemies||[]).map(A=>N(e)?A.en:A.name).join(" · ")||`Stage ${C.stage_no}`;return`
                <button type="button" class="dossier-item ${C.id===i.fbStageId?"active":""} ${X?.thumb?"has-boss-bg":""}" data-fb-stage="${a(C.id)}" title="${a(ye)} (${a(oe(G,e))})">
                  ${X?.thumb?`<span class="dossier-boss-art" style="background-image:url('${a(X.thumb)}');background-position:${a(X.pos)}" aria-hidden="true"></span>`:""}
                  <span class="survey-num-box" aria-hidden="true">${Mt(C.stage_no)}</span>
                  <span class="dossier-main">
                    <span class="dossier-name">${a(ye)}</span>
                    <span class="dossier-sub">${a(W)}</span>
                  </span>
                  <span class="dossier-right-col">
                    ${se!==void 0?`<span class="dossier-peak-preview">${a(r("roundsUnit",{n:se},e))}</span>`:""}
                    <span class="dossier-badge">${a(oe(G,e))}</span>
                  </span>
                </button>`}).join("")||`<p class="sidebar-note">${a(i.loading?r("emptyTitleLoading",{},e):r("emptyTitleEmpty",{},e))}</p>`}
          </div>
        </div>

        <div class="sidebar-portrayal-block">
          ${Ut(r("headingPortrayal",{},e),r("headingPortrayalEn",{},e))}
          <div class="portrayal-control-row">
            <div class="segmented-toggle">
              <button type="button" class="seg-btn ${i.fbGroup==="zero"?"active":""}" data-fb-group="zero">
                <span>${a(ne("zero",e))}</span><small>${a(oe(h,e))}</small>
              </button>
              <button type="button" class="seg-btn ${i.fbGroup==="max"?"active":""}" data-fb-group="max">
                <span>${a(ne("max",e))}</span><small>${a(oe($,e))}</small>
              </button>
            </div>
            <button type="button" class="mobile-filter-toggle ${i.mobileFilterOpen?"open":""} ${F?"has-active":""}" data-action="toggle-mobile-filter" aria-expanded="${i.mobileFilterOpen}">
              <img class="uttu-micro-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
              <span>${a(r("mobileFilterBtn",{},e))}${F?` (${F})`:""}</span>
              <span class="filter-caret" aria-hidden="true">${i.mobileFilterOpen?"▴":"▾"}</span>
            </button>
          </div>
        </div>

        <div class="lineup-filter-box">
          <div class="ig-heading">
            <span class="ig-heading-left">
              <span class="ig-tri" aria-hidden="true">▶</span>
              <span class="ig-cn">${a(r("headingLineupFilter",{},e))}</span>
              <span class="ig-bar" aria-hidden="true"></span>
              <span class="ig-en">${a(r("headingLineupFilterEn",{},e))}</span>
            </span>
            <button type="button" class="filter-reset-btn" data-action="reset-fb-filter" ${ie?"":"disabled"} title="${a(r("clearFilter",{},e))}">
              <img src="./assets/uttu/btn_reset.webp" alt="" aria-hidden="true" />
              <span>${a(r("resetFilter",{},e))}</span>
            </button>
          </div>

          <div class="role-mode-toggle" role="group" aria-label="${a(r("headingLineupFilter",{},e))}">
            <button type="button" class="role-pill ${i.fbRoleMode==="carry"?"active":""}" data-fb-role="carry">${a(r("roleCarryOnly",{},e))}</button>
            <button type="button" class="role-pill ${i.fbRoleMode==="member"?"active":""}" data-fb-role="member">${a(r("roleAnyMember",{},e))}</button>
          </div>

          <div class="field" style="margin-bottom:8px">
            <select id="fbCarrySelect" class="filter-select" aria-label="${a(i.fbRoleMode==="carry"?r("allCarriesOption",{},e):r("allMembersOption",{},e))}">
              <option value="">${a(i.fbRoleMode==="carry"?`${r("allCarriesOption",{},e)} (${_.length})`:`${r("allMembersOption",{},e)} (${_.length})`)}</option>
              ${Te(_.map(([C,G])=>[C,`${G.label} (${G.count})`]),i.fbCarry)}
            </select>
          </div>

          ${Gi(i.fbAfflatus,"data-fb-aff",e)}

          <div class="search-input-wrap">
            <img class="search-input-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
            <input id="fbSearchInput" class="filter-input has-icon" type="search" placeholder="${a(r("searchPlaceholderFb",{},e))}" value="${a(i.fbQuery)}" aria-label="${a(r("searchPlaceholderFb",{},e))}" />
          </div>
        </div>

        ${Hi(g,C=>C.carry_name,i.fbCarry,"flashback",e)}

        <div class="sidebar-note">
          ${a(r("sidebarNoteFb",{},e))}
        </div>
      </aside>

      <div>
        <section class="board-panel">
          <div class="board-header ${l?.hero?"has-fb-art":""}">
            <span class="boss-stamp-edge" aria-hidden="true"></span>
            ${l?.hero?`<div class="boss-header-backdrop" style="background-image:url('${a(l.hero)}');background-position:${a(l.pos)}" aria-hidden="true"></div>`:""}
            <div class="boss-header-scrim" aria-hidden="true"></div>
            <div class="board-title-stack">
              <div class="boss-headline-wrap">
                <h2>${a(p)}</h2>
                <span class="boss-en-sub">${a(o?`PT-${Mt(o.stage_no)}`:c?.code||"")}</span>
              </div>
              ${u.length?`
                <div class="fb-archetype-row">
                  ${u.map(C=>`<span class="fb-archetype-tag">✦ ${a(C)}</span>`).join("")}
                </div>`:""}
              ${m.length?`
                <div class="fb-enemy-strip">
                  ${m.map(C=>`
                    <div class="fb-enemy-chip">
                      <img class="fb-enemy-avatar" src="${a(C.icon)}" alt="${a(C.name)}" loading="eager" decoding="async" />
                      <div class="fb-enemy-meta">
                        <span class="fb-enemy-name">${a(C.name)}</span>
                        ${C.hp?`<span class="fb-enemy-hp">${a(C.hp)}</span>`:""}
                      </div>
                    </div>`).join("")}
                </div>`:""}
              <div class="boss-quick-glance">
                ${S?`<span class="glance-active-chip">${a(w(`${S} returning records`,`沿用往期 ${S} 条`,e))}</span>`:""}
                ${i.fbGroup==="zero"?`<button type="button" class="resonance-tag" data-action="fb-resonance" aria-pressed="${k}">✦ ${a(r("res10Filter",{},e))}</button>`:""}
                ${c?`<button type="button" class="mech-toggle-btn ${i.fbMechOpen?"active":""}" data-action="toggle-fb-mech" aria-expanded="${i.fbMechOpen}">${a(i.fbMechOpen?r("btnCollapseStageMech",{},e):r("btnExpandStageMech",{},e))}</button>`:""}
                ${f?`<a class="text-link-btn" href="${a(f)}" target="_blank" rel="noopener noreferrer">${a(r("stageWikiLink",{},e))}</a>`:""}
                ${i.fbCarry?`<span class="glance-active-chip">${a(i.fbRoleMode==="carry"?r("mainDpsLabel",{},e):r("roleAnyMember",{},e))}: ${a(T.get(i.fbCarry)||"")}</span>`:""}
                ${i.fbAfflatus?`<span class="glance-active-chip">${a(Pe(i.fbAfflatus,e))}</span>`:""}
                ${x?`<button type="button" class="glance-clear-btn" data-action="reset-fb-filter">✕ ${a(r("clearFilter",{},e))}</button>`:""}
              </div>
            </div>
            <div class="boss-peak-widget">
              <div class="boss-peak-eyebrow">
                <span>${a(r("metricFastest",{},e))}</span>
                <span class="boss-peak-count">${a(P)}</span>
              </div>
              ${v?`<div class="peak-score-ticket">
                     <div class="peak-score-text">
                       <span class="peak-label is-player-name">${a(v.display_name)}</span>
                       <span class="score-value">${a(Ce(v.rounds,e))}</span>
                     </div>
                   </div>`:`<div class="peak-score-ticket"><div class="peak-score-text"><span class="peak-label">${a(r("emptyTitleEmpty",{},e))}</span><span class="score-value">—</span></div></div>`}
              <div class="boss-peak-actions">
                ${i.connected&&o?s?`<button type="button" class="paper-btn boss-submit-btn" data-action="open-submit">${a(r("submitThisStage",{},e))}</button>`:`<span class="glance-active-chip">${a(w(`Opens ${qt(t.opens_at,e)}`,`${qt(t.opens_at,e)} 开放投稿`,e))}</span>`:""}
              </div>
            </div>
          </div>

          ${So(c,e)}

          ${Vi("flashback",g,R,e)}

          ${B.length?`<div class="rank-list">
                 <div class="rank-list-head">
                   <span>${a(r("colRank",{},e))}</span><span>${a(r("colPlayerTime",{},e))}</span><span>${a(r("colLineup",{},e))}</span><span>${a(r("colArchetype",{},e))}</span><span class="col-right">${a(r("colRounds",{},e))}</span>
                 </div>
                 ${O}
               </div>`:D.length?"":`<div class="empty-state">
                 <span class="empty-glyph">✧</span>
                 <h3>${a(i.loading?r("emptyTitleLoading",{},e):x?r("emptyTitleFiltered",{},e):t&&!s?w("Opening Soon","暂未开放投稿",e):r("emptyTitleEmpty",{},e))}</h3>
                 <p>${a(i.loading?r("statusSyncing",{},e):x?r("emptyDescFiltered",{},e):t&&!s?w(`Scheduled to open on ${ve(t.opens_at,e)}. Submissions will unlock automatically; you can preview all 3 stages and boss mechanics now.`,`预计于 ${ve(t.opens_at,e)} 自动开放投稿，现可提前预览三关首领、血量与机制。`,e):r("emptyDescFb",{},e))}</p>
                 ${x?`<button type="button" class="outline-btn" data-action="reset-fb-filter">${a(r("clearFilter",{},e))}</button>`:i.connected&&s?`<button type="button" class="copper-btn" data-action="open-submit">${a(r("emptyActionSubmit",{},e))}</button>`:""}
               </div>`}
          ${L}
          <div class="board-foot">
            <span>${a(r("boardFootFb",{},e))}</span>
            <button type="button" class="text-link-btn" data-action="refresh">${a(r("btnRefresh",{},e))}</button>
          </div>
        </section>

        <div class="two-cards">
          <article class="rule-card">
            <span class="rule-num">01</span>
            <h3>${a(r("fbRuleCard1Title",{},e))}</h3>
            <p>${a(r("fbRuleCard1Desc",{},e))}</p>
          </article>
          <article class="rule-card">
            <span class="rule-num">02</span>
            <h3>${a(r("fbRuleCard2Title",{},e))}</h3>
            <p>${a(r("fbRuleCard2Desc",{},e))}</p>
          </article>
        </div>
      </div>
    </div>`}function Do(){let e=E(),t=N(e)?"en":"zh-CN",s={period:r("carryScopePeriod",{},e),all:r("carryScopeAll",{},e)},n={appearance_count:r("carryMetricAppearances",{},e),challenge_count:w("Stages Cleared","通关关卡数",e)},o=i.fbCarryScope==="period"?i.fbVersionId:null,c=i.fbVersions.find(h=>h.id===o),l=i.fbCarryMetric,p=l==="appearance_count"?"challenge_count":"appearance_count",u=o?Le(o).length:new Set(i.fbStages.map(h=>h.challenge_id)).size,m=new Map(i.fbStages.map(h=>[h.id,h])),f=new Map;for(let h of i.fbRecords){if(o&&h.version_id!==o)continue;let $=m.get(h.stage_id)?.challenge_id||h.stage_id,g=JSON.stringify([$,h.group_code,h.team_key||Lt(h.team)]);for(let v of be(h.carry_name)){let S=Y(v);f.has(S)||f.set(S,new Set),f.get(S).add(g)}}let d=new Map;for(let h of i.fbCarries){if(h.version_id!==o)continue;let $=Y(h.carry_name),g=U(h.carry_name,e),v=je(h.carry_name),S=d.get($);S?S.challenge_count=Math.min(u||999,Math.max(S.challenge_count,Number(h.challenge_count||0))):d.set($,{carry_key:$,carry_name:g,carry_cn:v,appearance_count:f.get($)?.size||0,challenge_count:Number(h.challenge_count||0)})}let b=[...d.values()].filter(h=>h[l]>0).sort((h,$)=>$[l]-h[l]||$[p]-h[p]||String(h.carry_name).localeCompare(String($.carry_name),t));return`
    <div class="section-bar">
      <div class="section-tabs">
        ${Object.entries(s).map(([h,$])=>`<button type="button" class="section-tab-btn ${h===i.fbCarryScope?"active":""}" data-fb-carry-scope="${h}">${a($)}</button>`).join("")}
      </div>
      <div class="section-tabs">
        ${Object.entries(n).map(([h,$])=>`<button type="button" class="outline-btn ${h===l?"selected":""}" data-fb-carry-metric="${h}">${a($)}</button>`).join("")}
      </div>
    </div>

    <div class="board-panel">
      <div class="board-header">
        <div class="board-title-stack">
          <div class="board-survey-tag"><span>${a(w("CARRY RANKING · MAIN DPS METRICS","CARRY RANKING · 主 C 登场统计",e))}</span></div>
          <div class="boss-headline-wrap">
            <h2>${a(r("carriesPageTitle",{},e))}</h2>
            <span class="boss-en-sub">Top Arcanist Carries</span>
          </div>
          <div class="paper-tag-row">
            <span class="paper-tag dark">${a(i.fbCarryScope==="all"?r("carryScopeAll",{},e):c?Ee(c,e):r("carryScopePeriod",{},e))}</span>
          </div>
        </div>
        <span class="count-tag">${a(oe(b.length,e))}</span>
      </div>
      ${b.length?`<div class="table-scroll">
            <table class="archive-table table-fb-carries">
              <thead><tr><th style="width:76px">${a(r("colRank",{},e))}</th><th>${a(r("mainDpsLabel",{},e))}</th><th class="num-col">${a(n[l])}</th><th class="num-col">${a(n[p])}</th></tr></thead>
              <tbody>
                ${b.map((h,$)=>`
                    <tr>
                      <td class="cell-rank">${Wt($+1,e)}</td>
                      <td class="cell-entity">
                        <div style="display:flex;align-items:center;gap:6px">
                          <span data-open-char="${a(h.carry_cn)}" role="button" tabindex="0" style="cursor:pointer;display:inline-flex" title="${a(h.carry_name)}">${Ki(h.carry_cn,e)}</span>
                          <button type="button" class="entity-jump-btn" data-jump-fb-carry="${a(h.carry_key)}" data-jump-carry-name="${a(h.carry_name)}" title="${a(h.carry_name)}">
                            <span style="min-width:0">
                              <strong style="font-family:var(--font-serif);font-size:15px">${a(h.carry_name)}</strong>
                            </span>
                            <span class="entity-jump-arrow" aria-hidden="true">↗</span>
                          </button>
                        </div>
                      </td>
                      <td class="num-col cell-primary" data-label="${a(n[l])}"><span class="score-value">${h[l]}</span></td>
                      <td class="num-col cell-secondary" data-label="${a(n[p])}" style="color:var(--linen)">${h[p]}</td>
                    </tr>`).join("")}
              </tbody>
            </table>
          </div>`:`<div class="empty-state"><span class="empty-glyph">◇</span><h3>${a(Be.has("fbCarries")||i.loading?r("emptyTitleLoading",{},e):r("emptyTitleEmpty",{},e))}</h3></div>`}
      <div class="board-foot"><span>${a(r("carriesPageSub",{},e))}</span></div>
    </div>`}function er(e=i.fbVersionId){let t=new Map(i.fbStages.map(o=>[o.id,o])),s=new Map;for(let o of i.fbRecords){let c=String(o.display_name||"").trim(),l=de(c);if(!l)continue;let p=s.get(l);p?o.created_at&&(!p.latestAt||String(o.created_at)>String(p.latestAt))&&(p.display_name=c,p.latestAt=o.created_at):(p={key:l,display_name:c,latestAt:o.created_at||"",periodKeys:new Set,allTimeKeys:new Set},s.set(l,p));let u=t.get(o.stage_id),m=o.version_id||u?.version_id||null,f=u?.challenge_id||o.stage_id,d=o.team_key||Lt(o.team||[]);p.allTimeKeys.add(JSON.stringify([f,o.group_code,d])),e&&m===e&&p.periodKeys.add(JSON.stringify([o.stage_id,o.group_code,d]))}let n=new Map;for(let o of i.fbPlayers){let c=String(o.display_name||"").trim(),l=de(c);if(!l||s.has(l))continue;let p=n.get(l);p||(p={key:l,display_name:c,periodCount:0,appearance_count:0},n.set(l,p));let u=Number(o.appearance_count||0);o.version_id===null?p.appearance_count+=u:e&&o.version_id===e&&(p.periodCount+=u)}return[...[...s.values()].map(o=>({key:o.key,display_name:o.display_name,periodCount:o.periodKeys.size,appearance_count:o.allTimeKeys.size})),...[...n.values()].filter(o=>o.appearance_count>0||o.periodCount>0)]}function Lo(){let e=E(),t=N(e)?"en":"zh-CN",s=i.fbVersions.find(l=>l.id===i.fbVersionId),n=new Map,o=new Map;for(let l of i.fbRecords){let p=`${l.stage_id}::${l.group_code}`;o.has(p)||o.set(p,[]),o.get(p).push(l)}for(let l of o.values())l.sort(lt),l.forEach((p,u)=>{if(Ot(p))return;let m=de(p.display_name);if(!m)return;let f=n.get(m);f||(f={crowns:0,podiums:0,carries:new Map},n.set(m,f)),u===0&&(f.crowns+=1),u<3&&(f.podiums+=1);for(let d of be(p.carry_name)){let b=ae(d);if(!b)continue;let h=f.carries.get(b.id);h?h.count+=1:f.carries.set(b.id,{char:b,count:1})}});let c=er(i.fbVersionId).map(l=>{let p=n.get(l.key);return{...l,crowns:p?.crowns||0,podiums:p?.podiums||0,favChars:p?[...p.carries.values()].sort((u,m)=>m.count-u.count).slice(0,3):[]}}).sort((l,p)=>p.periodCount-l.periodCount||p.appearance_count-l.appearance_count||String(l.display_name).localeCompare(String(p.display_name),t));return`
    <div class="section-bar">
      <div class="fb-version-picker">
        <label for="fbVersionSelect" class="fb-version-label">${a(r("versionSelectLabel",{},e))}</label>
        <select id="fbVersionSelect" class="filter-select fb-version-select">
          ${Te(i.fbVersions.map(l=>[l.id,Ee(l,e)]),i.fbVersionId)}
        </select>
        ${s&&!Ht(s)?`<span class="glance-active-chip fb-opens-soon-chip">✦ ${a(w(`Submissions open ${ve(s.opens_at,e)}`,`${ve(s.opens_at,e)} 自动开放投稿`,e))}</span>`:""}
      </div>
    </div>
    <div class="board-panel">
      <div class="board-header">
        <div class="board-title-stack">
          <div class="board-survey-tag"><span>HALL OF FAME</span></div>
          <div class="boss-headline-wrap">
            <h2>${a(r("playersFbTitle",{},e))}</h2>
            <span class="boss-en-sub">All-Time Honors</span>
          </div>
          <div class="paper-tag-row">
            <span class="paper-tag dark">${a(s?Ee(s,e):r("fbCycleFallback",{},e))}</span>
          </div>
        </div>
        <span class="count-tag">${a(oe(c.length,e))}</span>
      </div>
      ${c.length?`<div class="table-scroll">
            <table class="archive-table table-fb-players">
              <thead><tr><th style="width:76px">${a(r("colRank",{},e))}</th><th>${a(w("Timekeeper","玩家昵称",e))}</th><th class="num-col">${a(r("playersPeriodHoldings",{},e))}</th><th class="num-col">${a(r("playersAllTimeHoldings",{},e))}</th></tr></thead>
              <tbody>
                ${c.map((l,p)=>`
                  <tr>
                    <td class="cell-rank">${Wt(p+1,e)}</td>
                    <td class="cell-entity">
                      <div style="display:flex;flex-direction:column;gap:4px">
                        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                          <span class="player-name is-clickable is-player-name" data-open-player="${a(l.display_name)}" role="button" tabindex="0">${a(l.display_name)}</span>
                          <button type="button" class="text-link-btn" data-jump-fb-player="${a(l.display_name)}">${a(r("totalsWatchMap",{},e))}</button>
                        </div>
                        ${l.crowns||l.podiums?`
                          <div class="hof-medals">
                            ${l.crowns?`<span class="hof-crown-pill">♛ ${a(r("hofCrownsLabel",{},e))} ×${l.crowns}</span>`:""}
                            ${l.podiums?`<span class="honor-chip bronze">${a(r("hofPodiumsLabel",{},e))} ×${l.podiums}</span>`:""}
                          </div>`:""}
                        ${l.favChars.length?`
                          <div class="hof-fav-chars">
                            ${l.favChars.map(({char:u})=>{let m=U(u.name,e);return u.portrait?`<img src="${a(u.portrait)}" alt="${a(m)}" title="${a(m)}" data-open-char="${a(u.name)}" role="button" tabindex="0" style="cursor:pointer" loading="lazy" decoding="async" />`:""}).join("")}
                          </div>`:""}
                      </div>
                    </td>
                    <td class="num-col cell-primary" data-label="${a(r("playersPeriodHoldings",{},e))}"><span class="score-value">${l.periodCount}</span></td>
                    <td class="num-col cell-secondary" data-label="${a(r("playersAllTimeHoldings",{},e))}" style="color:var(--linen)">${l.appearance_count}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:`<div class="empty-state"><span class="empty-glyph">♙</span><h3>${a(Be.has("fbPlayers")||i.loading?r("emptyTitleLoading",{},e):r("playersEmpty",{},e))}</h3></div>`}
      <div class="board-foot"><span>${a(r("playersFbFoot",{},e))}</span></div>
    </div>
    <div class="two-cards">
      <article class="rule-card">
        <span class="rule-num">∞</span>
        <h3>${a(r("fbRuleCard1Title",{},e))}</h3>
        <p>${a(r("fbRuleCard1Desc",{},e))}</p>
      </article>
      <article class="rule-card">
        <span class="rule-num">✦</span>
        <h3>${a(r("fbRuleCard2Title",{},e))}</h3>
        <p>${a(r("fbRuleCard2Desc",{},e))}</p>
      </article>
    </div>`}function Po(){let e=E(),t=r("rulesFbItems",{},e)||[];return`
    ${_a("fb-board",e)}
    <div class="rules-grid">
      ${t.map(([s,n,o])=>`
        <article class="rule-card">
          <span class="rule-num">${a(s)}</span>
          <h3>${a(n)}</h3>
          <p>${a(o)}</p>
        </article>`).join("")}
    </div>
    <div class="sidebar-note" style="margin-top:16px">
      ${a(r("rulesFbNote",{},e))}
    </div>`}function Ge(e){return e?new Promise(t=>{let s=new Image;s.onload=()=>t(s),s.onerror=()=>t(null),s.src=e}):Promise.resolve(null)}function It(e,t,s,n,o,c,l=.08){let p=t.naturalWidth/t.naturalHeight,u=o/c,m=0,f=0,d=t.naturalWidth,b=t.naturalHeight;p>u?(d=t.naturalHeight*u,m=(t.naturalWidth-d)*.5):(b=t.naturalWidth/u,f=(t.naturalHeight-b)*l),e.drawImage(t,m,f,d,b,s,n,o,c)}function Zs(e,t,s,n,o,c,l){let p=n;for(;p>o&&(e.font=`${c} ${p}px ${l}`,!(e.measureText(t).width<=s));)p-=2;return e.font=`${c} ${p}px ${l}`,p}async function Ro(e){let t=E(),s=N(t),n=i.posterTheme==="obsidian";try{document.fonts?.ready&&await document.fonts.ready}catch{}let o=e.psychubes||[],c=e.resonanceCodes||[],l=o.some(Boolean),p=c.some(Boolean),u=1200,m=l?p?806:770:p?726:684,f=document.createElement("canvas");f.width=u,f.height=m;let d=f.getContext("2d"),b=e.mode==="mane",h=s?'"UTTU Regular", "Playfair Display", Georgia, serif':'"Noto Serif SC", "UTTU Regular", "Songti SC", "Microsoft YaHei", serif',$=s?'"Cinzel Decorative", "UTTU Regular", Georgia, serif':'"Cinzel Decorative", "Noto Serif SC", Georgia, serif',g='"UTTU Typewriter", "Courier New", monospace',v=n?{bg0:"#211914",bg1:"#15100d",bg2:"#0e0b09",fadeSolid:"#1b1410",fadeMid:"rgba(27,20,16,0.35)",fadeEnd:"rgba(27,20,16,0)",wmAlpha:.2,frameOuter:"#c89b54",frameInner:"rgba(229, 186, 115, 0.34)",stripe:b?"#df6931":"#e5ba73",kicker:"#e5ba73",title:"#fbf4e8",bossSub:"#d8a66a",sub:"#c5b7a3",rankNum:b?"#f4b068":"#f6cc78",rankLabel:"#bfa98a",divider:"rgba(229, 186, 115, 0.32)",labelMuted:"#b9a68c",player:"#faf2e4",carry:"#d2c2ac",score:b?"#f4b068":"#f6cc78",psyTitle:"#f5ebdc",psySub:"#b8a892",resBg:"rgba(255, 245, 228, 0.08)",resBorder:"rgba(229, 186, 115, 0.34)",resText:"#f3dfba",cardBorder:"#9b7b4c",cardCarryBorder:"#f0a056",legacyBorder:"rgba(229, 186, 115, 0.5)",legacyText:"#efe2ce",footLine:"rgba(229, 186, 115, 0.28)",footText:"#bda98e"}:{bg0:"#f3eadb",bg1:"#e2d4be",bg2:"#d3c0a6",fadeSolid:"#efe5d6",fadeMid:"rgba(239,229,214,0.2)",fadeEnd:"rgba(239,229,214,0)",wmAlpha:.14,frameOuter:"#8a5636",frameInner:"rgba(138, 86, 54, 0.35)",stripe:b?"#a83328":"#b2863e",kicker:b?"#8c3426":"#7b5b25",title:"#1b120d",bossSub:"#9c4e2e",sub:"#5c4738",rankNum:b?"#b93a2b":"#8d6423",rankLabel:"#6b5241",divider:"rgba(90, 56, 36, 0.32)",labelMuted:"#6b5241",player:"#1c120d",carry:"#5a4334",score:b?"#9c3d22":"#8b5e1d",psyTitle:"#2a1d15",psySub:"#6b5241",resBg:"rgba(255, 252, 245, 0.65)",resBorder:"rgba(112, 74, 46, 0.38)",resText:"#2f2017",cardBorder:"#7c5238",cardCarryBorder:"#df6931",legacyBorder:"rgba(138, 86, 54, 0.55)",legacyText:"#3c2b21",footLine:"rgba(90, 56, 36, 0.3)",footText:"#6b5241"},S=d.createLinearGradient(0,0,u,m);if(S.addColorStop(0,v.bg0),S.addColorStop(.55,v.bg1),S.addColorStop(1,v.bg2),d.fillStyle=S,d.fillRect(0,0,u,m),e.bossThumb){let L=await Ge(e.bossThumb);if(L){d.save(),d.globalAlpha=v.wmAlpha,It(d,L,u*.44,0,u*.56,280,.22);let P=d.createLinearGradient(u*.44,0,u,0);P.addColorStop(0,v.fadeSolid),P.addColorStop(.45,v.fadeMid),P.addColorStop(1,v.fadeEnd),d.globalAlpha=1,d.fillStyle=P,d.fillRect(u*.44,0,u*.56,280),d.restore()}}d.strokeStyle=v.frameOuter,d.lineWidth=4,d.strokeRect(16,16,u-32,m-32),d.strokeStyle=v.frameInner,d.lineWidth=1.5,d.strokeRect(26,26,u-52,m-52),d.fillStyle=v.stripe,d.fillRect(16,16,10,m-32),d.fillStyle=v.kicker,d.font=`600 15px ${$}`,d.fillText(b?r("posterKickerMane",{},t):r("posterKickerFb",{},t),58,70);let M=e.title||"",_=u-270;if(d.fillStyle=v.title,Zs(d,M,_,40,24,"700",h),d.fillText(M,58,122,_),e.bossEn&&!s){let P=58+Math.min(d.measureText(M).width,_)+16,R=u-210-P;R>120&&(d.fillStyle=v.bossSub,d.font=`italic 500 20px ${h}`,d.fillText(e.bossEn,P,120,R))}d.fillStyle=v.sub,d.font=`500 16px ${h}`;let T=e.subtitle||"";if(d.fillText(T,58,156,u-260),!b&&e.resonanceTen){let L=Math.min(d.measureText(T).width,u-460),P=r("posterRes10Badge",{},t);d.font=`700 12px ${h}`;let R=d.measureText(P).width+18,ie=58+L+14,F=138;d.fillStyle="#3d2c1b",d.fillRect(ie,F,R,24),d.strokeStyle="#8d6423",d.lineWidth=1,d.strokeRect(ie,F,R,24),d.fillStyle="#f8db9e",d.fillText(P,ie+9,155)}if(d.textAlign="right",d.fillStyle=v.rankNum,d.font=`700 52px ${$}`,d.fillText(e.rank>0?`#${String(e.rank).padStart(2,"0")}`:r("posterDailyLabel",{},t),u-58,122),d.fillStyle=v.rankLabel,d.font=`600 13px ${$}`,d.fillText(e.rank>0?r("posterRankLabel",{},t):r("posterDailyLabel",{},t),u-58,150),d.textAlign="left",d.strokeStyle=v.divider,d.lineWidth=1.5,d.beginPath(),d.moveTo(58,180),d.lineTo(u-58,180),d.stroke(),d.fillStyle=v.labelMuted,d.font=`600 13px ${$}`,d.fillText(r("posterInvestigator",{},t),58,216),d.fillStyle=v.player,Zs(d,e.player||"",560,30,20,"700",h),d.fillText(e.player||"",58,256,560),d.fillStyle=v.carry,d.font=`500 17px ${h}`,d.fillText(`${r("mainDpsLabel",{},t)}: ${e.carry||""}`,58,288,600),b){let L=Ba(e.score,t),P=L.img?await Ge(L.img):null,R=P?u-144:u-58;d.textAlign="right",d.fillStyle=v.labelMuted,d.font=`600 13px ${h}`,d.fillText(r("scoreLabel",{},t),R,216),d.fillStyle=v.score,d.font=`700 42px ${$}`,d.fillText(me(e.score,t),R,266),d.textAlign="left",P&&d.drawImage(P,u-130,202,72,72)}else d.textAlign="right",d.fillStyle=v.labelMuted,d.font=`600 13px ${h}`,d.fillText(r("colRounds",{},t),u-58,216),d.fillStyle=v.score,d.font=`700 42px ${h}`,d.fillText(Ce(e.rounds,t),u-58,266),d.textAlign="left";let y=We(e.team,e.rawCarry||e.carry);if(y.length===1&&y[0].type==="legacy")d.save(),d.strokeStyle=v.legacyBorder,d.setLineDash([6,4]),d.strokeRect(58,342,u-116,110),d.fillStyle=v.legacyText,d.font=`600 22px ${h}`,d.fillText(`${r("legacyTeamLabel",{},t)}: ${y[0].raw}`,82,406,u-160),d.restore();else if(y.length){let L=new Set(be(e.rawCarry||e.carry).map(Y)),P=248,R=262,ie=30,F=58,C=320,G=await Ge("./assets/uttu/bg_kapaidi.png"),se=s?"MAIN":"主C";for(let X=0;X<Math.min(4,y.length);X++){let ye=y[X],W=F+X*(P+ie),A=C;if(d.save(),d.fillStyle="#1b1614",d.fillRect(W,A,P,R),ye.type==="flex"){let q=Pa(ye,t),ee=ye.chars.slice(0,4);if(ee.length<=2){let re=P/ee.length;for(let pe=0;pe<ee.length;pe++){let ue=await Ge(ee[pe].portrait);ue&&It(d,ue,W+pe*re,A,re,R,.08)}}else{let re=P/2,pe=R/2;for(let ue=0;ue<ee.length;ue++){let xe=await Ge(ee[ue].portrait);xe&&It(d,xe,W+ue%2*re,A+Math.floor(ue/2)*pe,re,pe,.08)}}let he=d.createLinearGradient(0,A+R-86,0,A+R);he.addColorStop(0,"rgba(10,8,7,0)"),he.addColorStop(1,"rgba(10,8,7,0.9)"),d.fillStyle=he,d.fillRect(W,A+R-86,P,86),d.fillStyle="rgba(28, 22, 18, 0.88)",d.fillRect(W+P-72,A+8,64,22),d.fillStyle="#f3d191",d.font=`700 11px ${h}`,d.textAlign="center",d.fillText(q.tag,W+P-40,A+23,60),d.fillStyle="#fffdf9",d.font=`600 16px ${h}`,d.fillText(q.label,W+P/2,A+R-14,P-14),d.textAlign="left",d.strokeStyle=v.cardBorder,d.lineWidth=1.5,d.strokeRect(W,A,P,R)}else if(ye.type==="wild"){let q=Ra(ye,t);G&&(d.globalAlpha=.55,It(d,G,W,A,P,R,.5),d.globalAlpha=1),d.fillStyle="#d9b086",d.font=`700 34px ${h}`,d.textAlign="center",d.fillText("✦",W+P/2,A+R/2-6),d.fillStyle="#b9a693",d.font=`600 14px ${h}`,d.fillText(q.sub,W+P/2,A+R/2+24),d.fillStyle="#fffdf9",d.font=`600 16px ${h}`,d.fillText(q.label,W+P/2,A+R-14,P-14),d.textAlign="left",d.strokeStyle=v.cardBorder,d.setLineDash([5,4]),d.lineWidth=1.5,d.strokeRect(W,A,P,R),d.setLineDash([])}else{let q=ye.raw||"",ee=ye.char||ae(q),he=ee?U(ee.name,t):U(q,t),re=ee?.aff||Qt(q),pe=$e[re]||$e.unknown,ue=L.has(ee?`char:${ee.id}`:Y(q));if(G&&(d.globalAlpha=.72,It(d,G,W,A,P,R,.5),d.globalAlpha=1),ee?.portrait){let ke=await Ge(ee.portrait);ke&&It(d,ke,W,A,P,R,.06)}else d.fillStyle="rgba(237,228,215,0.45)",d.font=`700 32px ${h}`,d.textAlign="center",d.fillText(tt(he),W+P/2,A+R/2),d.textAlign="left";let xe=await Ge(Tt(ee?.star||6));if(xe){let ke=P*(xe.naturalHeight/xe.naturalWidth);d.drawImage(xe,W-4,A+R-ke+4,P+8,ke)}let pt=d.createLinearGradient(0,A+R-86,0,A+R);if(pt.addColorStop(0,"rgba(10,8,7,0)"),pt.addColorStop(1,"rgba(10,8,7,0.9)"),d.fillStyle=pt,d.fillRect(W,A+R-86,P,86),pe.icon){let ke=await Ge(pe.icon);if(ke){let dr=30*(ke.naturalHeight/ke.naturalWidth);d.drawImage(ke,W+8,A,30,dr)}}ue&&(d.fillStyle=b?"#a83328":"#d4a85a",d.fillRect(W+P-56,A+8,48,22),d.fillStyle=b?"#fff6ee":"#18130d",d.font=`700 12px ${$}`,d.textAlign="center",d.fillText(se,W+P-32,A+23),d.textAlign="left"),d.fillStyle="#fffdf9",Zs(d,he,P-18,17,13,"600",h),d.textAlign="center",d.fillText(he,W+P/2,A+R-14,P-16),d.textAlign="left",d.strokeStyle=ue?v.cardCarryBorder:v.cardBorder,d.lineWidth=ue?3:1.5,d.strokeRect(W,A,P,R)}let V=A+R+12;if(l&&o[X]){let q=Ie(o[X]),ee=50;if(q){let ue=await Ge(na(q.star)),xe=await Ge(ht(q.id));ue&&d.drawImage(ue,W,V,ee,ee),xe&&d.drawImage(xe,W,V,ee,ee),d.strokeStyle=v.frameOuter,d.lineWidth=1,d.strokeRect(W,V,ee,ee)}let he=Ae(q||o[X],t),re=q?W+ee+10:W,pe=q?P-ee-10:P;d.fillStyle=v.psyTitle,d.font=`600 14px ${h}`,d.fillText(he,re,V+21,pe),q&&(d.fillStyle=v.psySub,d.font=`500 12px ${h}`,d.fillText(`${q.star}★ · ${gt(q,t)}`,re,V+41,pe)),V+=ee+8}else l&&(V+=58);if(p&&c[X]){let q=String(c[X]).trim();q&&(d.fillStyle=v.resBg,d.fillRect(W,V,P,26),d.strokeStyle=v.resBorder,d.lineWidth=1,d.strokeRect(W,V,P,26),d.fillStyle=v.resText,d.font=`600 11px ${g}`,d.fillText(q,W+7,V+17,P-14))}d.restore()}}let k=m-64;d.strokeStyle=v.footLine,d.lineWidth=1,d.setLineDash([6,4]),d.beginPath(),d.moveTo(58,k),d.lineTo(u-58,k),d.stroke(),d.setLineDash([]),d.fillStyle=v.footText,d.font=`500 13px ${g}`,d.fillText(r("posterRecordedAt",{date:e.date||""},t),58,k+28),d.textAlign="right",d.fillText(r("posterCommunityFooter",{},t),u-58,k+28),d.textAlign="left";let x=String(e.title||"record").replace(/[\\/:*?"<>|\s]+/g,"-"),B=e.rank>0?`rank${e.rank}`:"daily",D=n?"-obsidian":"",O=`r1999-${e.mode}-${x}-${B}${D}.png`;try{let L=await new Promise((ie,F)=>{try{f.toBlob(C=>ie(C),"image/png")}catch(C){F(C)}});if(!L)throw new Error("SecurityError");let P=URL.createObjectURL(L),R=document.createElement("a");R.href=P,R.download=O,document.body.appendChild(R),R.click(),R.remove(),setTimeout(()=>URL.revokeObjectURL(P),4e3)}catch(L){throw L?.name==="SecurityError"||/tainted|SecurityError/i.test(String(L?.message||""))?new Error(w("Browser security blocks PNG export on file://. Double-click Start-Offline-Preview.bat to run via local http://localhost and export PNGs.","本地 file:// 协议下浏览器限制画布导出 PNG，请双击 Start-Offline-Preview.bat 通过本地服务打开即可一键保存。",t)):L}}function Io(e){let t=E(),s=Ke.get(e);if(!s)return;dt();let n=s.mode==="mane",o=n?`<div style="display:flex;align-items:center;gap:10px">
         <span class="poster-score">${me(s.score,t)}</span>
         ${Xs(s.score,t)}
       </div>`:`<span class="poster-score">${a(Ce(s.rounds,t))}</span>`,c="",l="";try{c=Sa(s.related_url),c&&(l=new URL(c).hostname.replace(/^www\./,""))}catch{c=""}let p=c?`<div class="poster-evidence-bar has-link">
         <div>
           <strong>${a(r("posterEvidenceHasLink",{},t))}</strong>
           <span>${a(r("posterEvidenceDomain",{host:l},t))}</span>
         </div>
         <a class="copper-btn" href="${a(c)}" target="_blank" rel="noopener noreferrer ugc">${a(r("posterEvidenceOpen",{},t))}</a>
       </div>`:`<div class="poster-evidence-bar">
         <span>${a(r("posterEvidenceNoLink",{},t))}</span>
       </div>`,u=s.psychubes||[],m=s.resonanceCodes||[],f=s.displayTeam&&s.displayTeam.length&&!bn(s.team)?s.displayTeam:(s.team||[]).map(v=>U(v,t)),d=u.some(Boolean)||m.some(Boolean),b=Math.max(f.length,u.length,m.length),h=Array.from({length:Math.min(4,b)},(v,S)=>({idx:S,code:m[S]||"",name:f[S]||r("slotLabel",{n:S+1},t)})).filter(v=>v.code),$=d?`<div class="poster-builds-section">
         <div class="poster-builds-header">
           <div class="poster-builds-heading">${a(r("posterBuildsHeading",{},t))}</div>
           ${h.length>=2?`<button type="button" class="poster-res-copy-all" data-copy-all-res="${a(e)}">${a(r("posterCopyAllRes",{n:h.length},t))}</button>`:""}
         </div>
         <div class="poster-builds-grid">
           ${Array.from({length:Math.min(4,b)},(v,S)=>{let M=u[S]||"",_=m[S]||"";if(!M&&!_)return"";let T=M?Ie(M):null,y=Ae(T||M,t),k=f[S]||r("slotLabel",{n:S+1},t);return`
               <div class="poster-build-card">
                 <div class="poster-build-top">
                   <span class="poster-build-slot">${S+1}</span>
                   <strong class="poster-build-char">${a(k)}</strong>
                 </div>
                 <div class="poster-build-main">
                   ${M?`<div class="poster-build-psy" data-open-psy="${a(T?T.id:M)}" role="button" tabindex="0" style="cursor:pointer">
                          ${ln(M,"in-poster",t)}
                          <div class="poster-psy-info">
                            <strong>${a(y)}</strong>
                            ${T?`<span>${T.star}★ · ${a(gt(T,t))}</span>`:""}
                          </div>
                        </div>`:`<div class="poster-build-psy-empty">${a(r("posterNoPsy",{},t))}</div>`}
                   ${_?`<div class="poster-res-row">
                          <code class="poster-res-code" title="${a(_)}">${a(_)}</code>
                          <button type="button" class="poster-res-copy" data-copy-res-id="${a(e)}" data-copy-res-idx="${S}">${a(r("posterCopyRes",{},t))}</button>
                        </div>`:""}
                 </div>
               </div>`}).join("")}
         </div>
       </div>`:`<div class="poster-builds-empty">${a(r("posterNoBuilds",{},t))}</div>`,g=i.posterTheme==="obsidian";we(`
    <div class="modal-eyebrow">${a(r("posterEyebrow",{},t))}</div>
    <h2>${a(r("posterTitle",{},t))}</h2>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px">
      <p class="modal-subtitle" style="margin:0">${a(r("posterSubtitle",{},t))}</p>
      <div class="poster-theme-toggle" role="group" aria-label="${a(r("posterTitle",{},t))}" style="margin-bottom:0">
        <button type="button" class="${g?"":"active"}" data-poster-theme="parchment" aria-pressed="${!g}">${a(r("posterThemeParchment",{},t))}</button>
        <button type="button" class="${g?"active":""}" data-poster-theme="obsidian" aria-pressed="${g}">${a(r("posterThemeObsidian",{},t))}</button>
      </div>
    </div>
    <div class="poster-card ${s.bossThumb?"has-boss-watermark":""} ${g?"is-obsidian":""}" id="activePosterCard">
      ${s.bossThumb?`<div class="poster-boss-wm" style="background-image:url('${a(s.bossThumb)}')" aria-hidden="true"></div>`:""}
      <div class="poster-head">
        <div>
          <div class="poster-kicker">${a(n?r("posterKickerMane",{},t):r("posterKickerFb",{},t))}</div>
          <h3>${a(s.title)}</h3>
          <div class="poster-sub-row">
            <div class="poster-sub">${a(s.subtitle)}</div>
            ${!n&&s.resonanceTen?`<span class="poster-res10-badge">${a(r("posterRes10Badge",{},t))}</span>`:""}
          </div>
        </div>
        <div class="poster-rank-box">
          <div class="poster-rank-num">${s.rank>0?`#${String(s.rank).padStart(2,"0")}`:a(r("posterDailyLabel",{},t))}</div>
          <div class="poster-rank-label">${a(s.rank>0?r("posterRankLabel",{},t):r("posterDailyLabel",{},t))}</div>
        </div>
      </div>

      <div class="poster-body">
        <div>
          <div style="font-size:11px;opacity:0.72;letter-spacing:0.1em">${a(r("posterInvestigator",{},t))}</div>
          <div class="poster-player is-player-name">${a(s.player)}</div>
          <div style="font-size:12px;opacity:0.82;margin-top:3px">${a(r("mainDpsLabel",{},t))}: ${a(s.carry)}</div>
        </div>
        <div>${o}</div>
      </div>

      ${hn(s.team,s.rawCarry||s.carry,u,t)}
      ${$}

      <div class="poster-foot">
        <span>${a(r("posterRecordedAt",{date:s.date},t))}</span>
        <span>${a(r("posterCommunityFooter",{},t))}</span>
      </div>
    </div>
    ${p}
    <div class="form-actions">
      <button type="button" class="paper-btn" data-export-poster="${a(e)}">${a(r("posterBtnSavePng",{},t))}</button>
      <button type="button" class="outline-btn" data-copy-link="${a(e)}">${a(r("posterBtnCopyLink",{},t))}</button>
      <button type="button" class="outline-btn" data-copy-poster="${a(e)}">${a(r("posterBtnCopyText",{},t))}</button>
      <button type="button" class="ghost-btn" data-action="close-modal">${a(r("posterBtnClose",{},t))}</button>
    </div>`,!0)}function Bo(e,t,s=E()){return Hr.map(n=>{let o=e.filter(c=>c.section===n);return o.length?`<optgroup label="${a(ge(n,s))}">${Te(o.map(c=>[c.id,le(c.name,s)]),t)}</optgroup>`:""}).join("")}function tr(e,t,s=E()){let n=_t(s);return`
    <div class="form-grid">
      <div class="field"><label for="mMap">${a(r("fieldBoss",{},s))} *</label><select id="mMap" name="map_id" required>${Bo(t,e.map_id,s)}</select></div>
      <div class="field"><label for="mDiv">${a(r("fieldDivision",{},s))} *</label><select id="mDiv" name="division">${Te(Object.entries(n),e.division||"zero")}</select></div>
    </div>
    <div class="form-grid">
      <div class="field"><label for="mName">${a(r("fieldPlayerName",{},s))} *</label><input id="mName" name="display_name" required minlength="2" maxlength="32" value="${a(e.display_name||"")}" /></div>
      <div class="field"><label for="mScore">${a(r("fieldScore",{},s))} *</label><input id="mScore" name="score" required inputmode="numeric" placeholder="${a(w("e.g. 30635308","例如 30635308",s))}" value="${a(e.score??"")}" /></div>
    </div>
    ${cn(s)}
    <div class="field"><label for="mLink">${a(r("fieldRelatedUrl",{},s))}</label><input id="mLink" name="related_url" type="url" maxlength="2048" placeholder="${a(r("fieldRelatedUrlPlaceholder",{},s))}" value="${a(e.related_url||"")}" /></div>`}function ar(e,{forEdit:t=!1}={}){let s=E(),n=String(e.get("score")??"").trim().replace(/[,，]/g,""),o=Number(n),c=String(e.get("display_name")??"").trim(),l=String(e.get("division")??"");if(!zt.includes(l))throw new Error(w("Please choose All P0 or Max Portray.","请选择全 0 塑造或全满塑造。",s));if(c.length<2||c.length>32)throw new Error(r("errPlayerRequired",{},s));if(!/^\d+$/.test(n)||!Number.isSafeInteger(o)||o<1)throw new Error(r("errScoreInvalid",{},s));let p=rn(),u={map_id:String(e.get("map_id")),division:l,display_name:c,team:p.team,carry:p.carry,score:o,related_url:Sa(e.get("related_url"))||null};return t?(u.team_psychubes=p.hasPsychubes?p.psychubes:null,u.team_resonance_codes=p.hasResonance?p.resonanceCodes:null):(p.hasPsychubes&&(u.team_psychubes=p.psychubes),p.hasResonance&&(u.team_resonance_codes=p.resonanceCodes)),u}function Fo(e,t){let s=e.querySelector("#mProof"),n=e.querySelector("#mScreenshotStatus"),o=e.querySelector("#mProofPreview"),c=e.elements.namedItem("map_id"),l=e.elements.namedItem("score"),p=!1,u=0,m=[];c.addEventListener("change",()=>{p=!0}),s.addEventListener("change",async()=>{let f=E(),d=++u;e._preparedProof=null,e._preparedProofPromise=null,m.reverse().forEach(D=>D()),m=[],Ye();let b=s.files[0];if(jt(o),!b||!b.size){n.textContent="";return}if(!is(b)){n.textContent=r("errProofType",{},f);return}if(b.size>ns){n.textContent=w("Screenshot file exceeds 30 MB limit. Please trim or resize it first.","截图文件超过 30 MB 上限，请先裁剪或压缩后再上传。",f);return}Li(o,b),n.textContent=b.size>tn?w("Screenshot > 5 MB: compressing for upload and analyzing…","截图超过 5 MB，正在自动压缩并识别结算截图…",f):w("Analyzing result screenshot…","正在识别结算截图…",f);let $=rs(b,f);e._preparedProofPromise={sourceFile:b,promise:$};let[g,v]=await Promise.allSettled([$,Si().then(D=>D.recognizeManeScreenshot(b))]);if(!e.isConnected||u!==d)return;if(g.status==="fulfilled")e._preparedProof={sourceFile:b,...g.value},g.value.compressed&&un(o,b,w(`Auto-compressed to ${qe(g.value.finalSize)}`,`已自动压缩至 ${qe(g.value.finalSize)}`,f));else{jt(o),n.textContent=g.reason?.message||r("errProofSize",{},f);return}let S=e._preparedProof?.compressed?w(` · Auto-compressed to ${qe(e._preparedProof.finalSize)}`,` · 已自动压缩至 ${qe(e._preparedProof.finalSize)}`,f):"";if(v.status==="rejected"){n.textContent=w("Unable to parse this screenshot; please fill in manually.","暂时无法识别这张截图，请手动填写。",f)+S;return}let M=v.value;if(!M){n.textContent=w("Could not auto-detect this layout. Please fill in fields manually.","这张图的结算版式或关卡未识别，请手动填写。",f)+S;return}let _=M.mapName?t.find(D=>D.name.replace("饥谨","饥馑")===M.mapName):null;if(_&&!p){let D=c.value;c.value=_.id,m.push(()=>{!p&&c.value===_.id&&(c.value=D)})}M.score&&!l.value&&(l.value=M.score,m.push(()=>{l.value===M.score&&(l.value="")}));for(let[D,{character:O,psychube:L}]of M.slots.entries())O&&(!I.chars[D]&&!I.chars.includes(O)&&(I.chars[D]=O,m.push(()=>{I.chars[D]===O&&!I.carries[D]&&!I.psychubes[D]&&!I.resonanceCodes[D]&&(I.chars[D]="")})),L&&I.chars[D]===O&&!I.psychubes[D]&&(I.psychubes[D]=L,m.push(()=>{I.chars[D]===O&&I.psychubes[D]===L&&(I.psychubes[D]="")})));Ye();let T=M.slots.filter(D=>D.character).length,y=M.slots.filter(D=>D.psychube).length,k=M.mapName?le(M.mapName,f):w("Boss TBD (select manually)","首领待手选",f),x=T===1?"arcanist":"arcanists",B=y===1?"psychube":"psychubes";n.textContent=w(`Detected: ${k} · ${M.score?me(M.score,f):"Score TBD"} · ${T} ${x} / ${y} ${B}. Verify and mark Main DPS.`,`识别结果：${k} · ${M.score?me(M.score,f)+" 分":"积分待确认"} · ${T} 个角色 / ${y} 个心相。请核对表单，补填其余信息后提交。`,f)+S})}function Js(){let e=E(),t=i.maneMaps.filter(vt);if(!i.connected||!t.length)return Q(r("bossNotOpenYet",{},e));let s=i.profile?.display_name||"";try{s=s||localStorage.getItem("mane-nickname")||""}catch{}let n=Mi("mane");n?Ti(n):ma();let o=fe()&&i.dataSource==="offline",c=n?.map_id&&t.some(b=>b.id===n.map_id)?n.map_id:i.maneMapId,l=n?.division&&zt.includes(n.division)?n.division:i.maneDivision,p=n?.display_name||s,u=n?`<div class="draft-restore-bar" id="submitDraftBar"><span>✦ ${a(r("draftRestored",{},e))}</span><button type="button" class="text-link-btn" data-clear-draft="mane">${a(r("clearDraft",{},e))}</button></div>`:"",m=o?`<div class="draft-restore-bar" style="border-left-color:var(--local-teal);border-color:rgba(140,211,200,0.45);background:rgba(68,148,138,0.16)"><span>✦ ${a(r("offlineSubmitNote",{},e))}</span></div>`:"",f=_a("mane-welcome",e);we(`
    <div class="modal-eyebrow">MANE’S BULLETIN · SUBMIT</div>
    <h2>${a(r("submitManeTitle",{},e))}</h2>
    <div class="modal-subtitle">
      <span class="resonance-tag">✦ ${a(w("Screenshot OCR Ready","已支持图像识别",e))}</span>
      <small class="field-hint" style="display:block;margin-top:6px">${a(r("submitManeSub",{},e))}</small>
    </div>
    ${f}
    ${m}
    ${u}
    <form id="maneSubmitForm">
      <div class="field">
        <label for="mProof">${a(r("fieldProof",{},e))}${o?` (${a(r("slotOptional",{},e))})`:" *"}</label>
        <input id="mProof" name="proof" type="file" accept="image/png,image/jpeg,image/webp" ${o?"":"required"} />
        <span class="field-hint">${a(o?w("Offline Sandbox Mode: screenshot optional; saved locally in your browser. Uploading one still runs OCR preview.","离线沙盒模式：截图选填，投稿保存在本机浏览器中；上传截图仍可体验自动识别。",e):r("fieldProofHint",{},e))}</span>
        <span class="field-hint" id="mScreenshotStatus" role="status"></span>
        <div id="mProofPreview" class="proof-upload-preview" hidden></div>
      </div>
      ${tr({map_id:c,division:l,display_name:p,score:n?.score||"",related_url:n?.related_url||""},t,e)}
      ${Oa(e)}
      <p class="submit-portray-note">✦ ${a(r("submitPortrayLimitNote",{},e))}</p>
      <div class="form-actions">
        <button type="button" class="ghost-btn" id="clearDraftBtn" data-clear-draft="mane" ${n?"":"hidden"}>${a(r("clearDraft",{},e))}</button>
        <button type="button" class="outline-btn" data-action="close-modal">${a(r("btnCancel",{},e))}</button>
        <button type="submit" class="copper-btn">${a(r("btnSubmitNow",{},e))} →</button>
      </div>
    </form>`,!0);let d=z("#maneSubmitForm");n?.contact&&d?.elements?.namedItem("contact")&&(d.elements.namedItem("contact").value=n.contact),Fo(d,t)}async function No(e){let t=E(),s=new FormData(e),n=ar(s),o=s.get("proof"),c=!!(o&&o.size>0),l=null;if(c&&(e._preparedProof?.sourceFile===o?l=e._preparedProof:e._preparedProofPromise?.sourceFile===o?(l={sourceFile:o,...await e._preparedProofPromise.promise},e._preparedProof=l):(l={sourceFile:o,...await rs(o,t)},e._preparedProof=l)),fe()&&i.dataSource==="offline"){let d=new Date().toISOString(),b=`local-${es()}`,h={id:b,player_id:"local-sandbox",map_id:n.map_id,division:n.division,display_name:n.display_name,team:n.team,carry:n.carry,score:n.score,related_url:n.related_url,team_psychubes:n.team_psychubes||null,team_resonance_codes:n.team_resonance_codes||null,status:"approved",isLocal:!0,created_at:d,approved_at:d},$=va();$.mane.unshift(h),on($);try{localStorage.setItem("mane-nickname",n.display_name)}catch{}fa("mane"),Je();let g=i.maneMaps.find(S=>S.id===n.map_id);i.mode="mane",i.manePage="scores",g&&(i.maneSection=g.section),i.maneMapId=n.map_id,i.maneDivision=n.division,i.maneCarry="",i.maneAfflatus="",i.maneQuery="";let v=`mane-${b}`;i.highlightRecordId=v,Ze=v,Me(),H(),Q(r("offlineSubmitSuccess",{},t));return}if(!c||!l)throw new Error(r("errProofRequired",{},t));await Gt();let p=i.session||(await J(j.auth.signInAnonymously())).session;if(!p)throw new Error(w("Could not start submission session. Please retry.","建立投稿会话失败，请重试。",t));let m=`${p.user.id}/${es()}.${pa[l.mime]}`,f=j.storage.from("mane-proofs");await J(f.upload(m,l.uploadFile,{contentType:l.mime}));try{await J(j.rpc("submit_mane_result",{p_record:{...n,evidence_path:m},p_contact:String(s.get("contact")??"").trim()||null}))}catch(d){throw await f.remove([m]),Ja(d)?new Error(w("Live database has not enabled Psychube/Resonance columns yet. Clear builds or ask an admin to run the migration.","线上数据库尚未添加心相/共鸣码存储列：请联系站长运行配套迁移 SQL，或暂时清空心相与共鸣码后再提交。",t)):d}i.session=p,i.user=p.user;try{localStorage.setItem("mane-nickname",n.display_name)}catch{}fa("mane"),Me(),Q(r("toastSubmitted",{},t))}function sr(e,t=!1,s=E()){return`<label class="resonance-choice"${e==="zero"?"":" hidden"}>
    <input name="resonanceTen" type="checkbox"${e==="zero"?"":" disabled"}${t&&e==="zero"?" checked":""}>
    ${a(r("fieldRes10Check",{},s))}</label>`}function zo(e,t=E()){return Le(e).map(s=>`<option value="${a(s.id)}"${s.id===i.fbStageId?" selected":""}>${a(Re(s,t))}</option>`).join("")}function jo(e){let t=e.elements.namedItem("proof"),s=e.elements.namedItem("stage"),n=e.elements.namedItem("rounds"),o=e.elements.namedItem("version"),c=e.querySelector("#fbScreenshotStatus"),l=e.querySelector("#fbProofPreview"),p=0,u=!1,m=!1,f=[];s.addEventListener("change",()=>{u=!0,delete e.dataset.ocrStageNumber}),n.addEventListener("change",()=>{m=!0}),t.addEventListener("change",async()=>{let d=E(),b=++p;e._preparedProof=null,e._preparedProofPromise=null,f.reverse().forEach(L=>L()),f=[],Ye();let h=t.files[0];if(jt(l),!h?.size){c.textContent="";return}if(!is(h)){c.textContent=r("errProofType",{},d);return}if(h.size>ns){c.textContent=w("Screenshot file exceeds 30 MB limit. Please trim or resize it first.","截图文件超过 30 MB 上限，请先裁剪或压缩后再上传。",d);return}Li(l,h),c.textContent=h.size>tn?w("Screenshot > 5 MB: compressing for upload and analyzing…","截图超过 5 MB，正在自动压缩并识别通关截图…",d):w("Analyzing clear screenshot…","正在识别通关截图…",d);let g=rs(h,d);e._preparedProofPromise={sourceFile:h,promise:g};let[v,S]=await Promise.allSettled([g,Si().then(L=>L.recognizeFlashbackScreenshot(h))]);if(!e.isConnected||b!==p)return;if(v.status==="fulfilled")e._preparedProof={sourceFile:h,...v.value},v.value.compressed&&un(l,h,w(`Auto-compressed to ${qe(v.value.finalSize)}`,`已自动压缩至 ${qe(v.value.finalSize)}`,d));else{jt(l),c.textContent=v.reason?.message||r("errProofSize",{},d);return}let M=e._preparedProof?.compressed?w(` · Auto-compressed to ${qe(e._preparedProof.finalSize)}`,` · 已自动压缩至 ${qe(e._preparedProof.finalSize)}`,d):"";if(S.status==="rejected"){c.textContent=w("Unable to parse this screenshot; please fill in manually.","暂时无法识别这张截图，请手动填写。",d)+M;return}let _=S.value;if(!_){c.textContent=w("Could not auto-detect this clear screen. Please fill in manually.","暂未识别这张图的通关画面，请手动填写。",d)+M;return}let T=Le(o.value).find(L=>L.stage_no===_.stage);if(T&&!u){let L=s.value;s.value=T.id,e.dataset.ocrStageNumber=String(T.stage_no),f.push(()=>{u||(delete e.dataset.ocrStageNumber,[...s.options].some(P=>P.value===L)?s.value=L:s.selectedIndex=0)})}_.rounds!==null&&!m&&(n.value=String(_.rounds),f.push(()=>{m||(n.value="")}));let y=0,k=0;for(let[L,{character:P,psychube:R}]of _.slots.entries()){if(!P)continue;let ie=I.chars.some(F=>wt(F).some(C=>Y(C)===Y(P)));!I.chars[L]&&!ie&&(I.chars[L]=P,y++,f.push(()=>{I.chars[L]===P&&!I.carries[L]&&!I.psychubes[L]&&!I.resonanceCodes[L]&&(I.chars[L]="")})),R&&I.chars[L]===P&&!I.psychubes[L]&&(I.psychubes[L]=R,k++,f.push(()=>{I.chars[L]===P&&I.psychubes[L]===R&&(I.psychubes[L]="")}))}y||k?Ye():ba(e);let x=T?Re(T,d):w("Stage TBD","关卡待确认",d),B=_.rounds===null?w("Rounds TBD","回合待确认",d):Ce(_.rounds,d),D=y===1?"arcanist":"arcanists",O=k===1?"psychube":"psychubes";c.textContent=w(`Detected: ${x} · ${B} · ${y} ${D} / ${k} ${O}.`,`识别结果：${x} · ${B}。已预填 ${y} 个角色、${k} 个心相，请核对并补填其余信息。`,d)+M})}function as(){let e=E();if(!i.connected||!i.fbStages.length||qa)return;let t=i.fbVersions.filter(Ht);if(!t.length){Q(w("No cycle is currently open for submissions.","当前暂无已开放投稿的期次。",e),"error");return}let s=fe()&&i.dataSource==="offline";if(!s&&!i.user){we(`
      <div class="modal-eyebrow">GUEST PROFILE</div>
      <h2>${a(w("Set Public Timekeeper Name","设置公开展示昵称",e))}</h2>
      <p class="modal-subtitle">${a(w("Your name will appear publicly on Focused Flashback boards and Hall of Fame.","昵称将公开显示于焦点闪回榜单与荣誉殿堂，同一浏览器会保留您的投稿身份。",e))}</p>
      <form id="fbGuestForm">
        <div class="field">
          <label for="fbGuestName">${a(r("fieldPlayerName",{},e))} *</label>
          <input id="fbGuestName" name="name" required minlength="2" maxlength="24" autocomplete="nickname" />
        </div>
        <div class="form-actions">
          <button type="button" class="outline-btn" data-action="close-modal">${a(r("btnCancel",{},e))}</button>
          <button type="submit" class="copper-btn">${a(w("Continue →","继续投稿 →",e))}</button>
        </div>
      </form>`);return}if(!s&&!i.profile){nr(!0);return}let n=Mi("flashback");n?Ti(n):ma();let o=i.profile?.display_name||"";try{o=o||localStorage.getItem("mane-nickname")||""}catch{}let c=n?.nickname||o,l=n?.version&&t.some(M=>M.id===n.version)?n.version:t.some(M=>M.id===i.fbVersionId)?i.fbVersionId:t[0].id,p=Le(l),u=n?.stage&&p.some(M=>M.id===n.stage)?n.stage:p.some(M=>M.id===i.fbStageId)?i.fbStageId:p[0]?.id||"",m=n?.group&&zt.includes(n.group)?n.group:i.fbGroup,f=n&&/^[0-6]$/.test(String(n.rounds??""))?String(n.rounds):"",d=_t(e),b=i.fbVersions.filter(M=>!Ht(M)&&M.opens_at),h=b.length?`<div class="draft-restore-bar"><span>✦ ${a(w(`${Ee(b[0],e)} opens for submissions on ${ve(b[0].opens_at,e)}.`,`${Ee(b[0],e)} 将于 ${ve(b[0].opens_at,e)} 自动开放投稿。`,e))}</span></div>`:"",$=n?`<div class="draft-restore-bar" id="submitDraftBar"><span>✦ ${a(r("draftRestored",{},e))}</span><button type="button" class="text-link-btn" data-clear-draft="flashback">${a(r("clearDraft",{},e))}</button></div>`:"",g=s?`<div class="draft-restore-bar" style="border-left-color:var(--local-teal);border-color:rgba(140,211,200,0.45);background:rgba(68,148,138,0.16)"><span>✦ ${a(r("offlineSubmitNote",{},e))}</span></div>`:"",v=_a("fb-submit",e);we(`
    <div class="modal-eyebrow">FLASHBACK ARCHIVE · SUBMIT</div>
    <h2>${a(r("submitFbTitle",{},e))}</h2>
    <div class="modal-subtitle">
      <span class="resonance-tag">✦ ${a(w("Screenshot OCR Ready","已支持图像识别",e))}</span>
      <small class="field-hint" style="display:block;margin-top:6px">${a(r("submitFbSub",{},e))}</small>
    </div>
    ${v}
    ${h}
    ${g}
    ${$}
    <form id="fbSubmitForm">
      <div class="field">
        <label for="fbFormProof">${a(r("fieldProof",{},e))}${s?` (${a(r("slotOptional",{},e))})`:" *"}</label>
        <input id="fbFormProof" name="proof" type="file" accept="image/png,image/jpeg,image/webp" ${s?"":"required"} />
        <span class="field-hint">${a(s?w("Offline Sandbox Mode: screenshot optional; saved locally in your browser. Uploading one still runs OCR preview.","离线沙盒模式：截图选填，投稿保存在本机浏览器中；上传截图仍可体验自动识别。",e):r("fieldProofHint",{},e))}</span>
        <span class="field-hint" id="fbScreenshotStatus" role="status"></span>
        <div id="fbProofPreview" class="proof-upload-preview" hidden></div>
      </div>
      <div class="form-grid">
        <div class="field"><label for="fbNick">${a(r("fieldPlayerName",{},e))} *</label><input id="fbNick" name="nickname" ${s?'required minlength="2" maxlength="24"':"readonly"} value="${a(c)}" /></div>
        <div class="field"><label for="fbFormVersion">${a(r("fieldVersion",{},e))} *</label><select id="fbFormVersion" name="version">${Te(t.map(M=>[M.id,Ee(M,e)]),l)}</select></div>
      </div>
      <div class="form-grid">
        <div class="field"><label for="fbFormStage">${a(r("fieldStage",{},e))} *</label><select id="fbFormStage" name="stage">${Te(p.map(M=>[M.id,Re(M,e)]),u)}</select></div>
        <div class="field"><label for="fbFormGroup">${a(r("fieldDivision",{},e))} *</label><select id="fbFormGroup" name="group">${Te(Object.entries(d),m)}</select></div>
      </div>
      <div class="field"><label for="fbFormRounds">${a(r("fieldRounds",{},e))} *</label><select id="fbFormRounds" name="rounds" required><option value="">${a(w("Select rounds (0–6)","请选择回合数",e))}</option>${Array.from({length:7},(M,_)=>`<option value="${_}"${f===String(_)?" selected":""}>${a(r("roundsFull",{n:_},e))}</option>`).join("")}</select></div>
      ${sr(m,!!n?.resonanceTen,e)}
      ${cn(e)}
      <div class="field">
        <label for="fbFormLink">${a(r("fieldRelatedUrl",{},e))}</label>
        <input id="fbFormLink" name="relatedUrl" type="url" maxlength="2048" placeholder="${a(r("fieldRelatedUrlPlaceholder",{},e))}" value="${a(n?.relatedUrl||"")}" />
      </div>
      ${Oa(e)}
      <p class="submit-portray-note">✦ ${a(r("submitPortrayLimitNote",{},e))}</p>
      <div class="form-actions">
        <button type="button" class="ghost-btn" id="clearDraftBtn" data-clear-draft="flashback" ${n?"":"hidden"}>${a(r("clearDraft",{},e))}</button>
        <button type="button" class="outline-btn" data-action="close-modal">${a(r("btnCancel",{},e))}</button>
        <button type="submit" class="copper-btn">${a(r("btnSubmitNow",{},e))} →</button>
      </div>
    </form>`,!0);let S=z("#fbSubmitForm");n?.contact&&S?.elements?.namedItem("contact")&&(S.elements.namedItem("contact").value=n.contact),jo(S)}async function Oo(e){let t=E(),s=new FormData(e),n=String(s.get("nickname")??"").trim(),o=String(s.get("rounds")??""),c=Number(o),l=s.get("proof"),p=!!(l&&l.size>0),u=String(s.get("version")),m=String(s.get("stage")),f=String(s.get("group"));if(n.length<2||n.length>24)throw new Error(r("errPlayerRequired",{},t));if(!/^[0-6]$/.test(o))throw new Error(r("errRoundsInvalid",{},t));let d=i.fbVersions.find(M=>M.id===u);if(!Ht(d))throw new Error(w(`This cycle opens on ${ve(d?.opens_at,t)}.`,`该期次将于 ${ve(d?.opens_at,t)} 自动开放投稿。`,t));if(!i.fbStages.some(M=>M.id===m&&M.version_id===u))throw new Error(w("Selected cycle and stage do not match.","所选版本与关卡不匹配。",t));let b=rn();Ns(b.team,t);let h=Sa(s.get("relatedUrl"))||null,$=null;if(p&&(e._preparedProof?.sourceFile===l?$=e._preparedProof:e._preparedProofPromise?.sourceFile===l?($={sourceFile:l,...await e._preparedProofPromise.promise},e._preparedProof=$):($={sourceFile:l,...await rs(l,t)},e._preparedProof=$)),fe()&&i.dataSource==="offline"){let M=new Date().toISOString(),_=`local-${es()}`,T=i.fbStages.find(D=>D.id===m),y=i.fbVersions.find(D=>D.id===u),k={id:_,player_id:`local-player:${de(n)}`,stage_id:m,group_code:f,team:b.team,team_key:Lt(b.team),carry_name:b.carry,rounds:c,created_at:M,display_name:n,stage_no:T?.stage_no||1,stage_name:T?.name||"",version_id:u,version_name:y?.label||"",related_url:h,resonance_ten:f==="zero"&&s.has("resonanceTen"),team_psychubes:b.hasPsychubes?b.psychubes:null,team_resonance_codes:b.hasResonance?b.resonanceCodes:null,status:"approved",isLocal:!0},x=va();x.flashback.unshift(k),on(x);try{localStorage.setItem("mane-nickname",n)}catch{}fa("flashback"),Je(),i.mode="flashback",i.fbPage="leaderboard",i.fbVersionId=u,i.fbStageId=m,i.fbGroup=f,i.fbResonanceOnly=!1,i.fbCarry="",i.fbAfflatus="",i.fbQuery="";let B=`fb-${_}`;i.highlightRecordId=B,Ze=B,Me(),H(),Q(r("offlineSubmitSuccess",{},t));return}if(!p||!$)throw new Error(r("errProofRequired",{},t));await Gt();let g=await J(j.rpc("flashback_existing_lineup",{p_stage_id:m,p_group_code:f,p_team:b.team,p_rounds:c}));if(g?.length){let{matched_team:M,incumbent_rounds:_}=g[0],T=(M||[]).map(y=>U(y,t)).join(N(t)?", ":"、");throw new Error(w(`This lineup already exists: ${T} (${_}R). Submit fewer rounds or adjust the lineup.`,`已有该队伍：${T}（${_} 回合）。请减少回合，或调整阵容。`,t))}let v=`${i.user.id}/${es()}.${pa[$.mime]}`;await J(j.storage.from("proofs").upload(v,$.uploadFile,{contentType:$.mime,upsert:!1}));let S={stage_id:m,group_code:f,team:b.team,carry_name:b.carry,rounds:c,evidence_path:v,related_url:h,resonance_ten:f==="zero"&&s.has("resonanceTen")};b.hasPsychubes&&(S.team_psychubes=b.psychubes),b.hasResonance&&(S.team_resonance_codes=b.resonanceCodes);try{await J(j.rpc("submit_flashback_result",{p_record:S,p_contact:String(s.get("contact")??"").trim()||null}))}catch(M){throw await j.storage.from("proofs").remove([v]),Ja(M)?new Error(w("Live database has not enabled Psychube/Resonance columns yet. Clear builds or ask an admin to run the migration.","线上数据库尚未添加心相/共鸣码存储列：请联系站长运行配套迁移 SQL，或暂时清空心相与共鸣码后再提交。",t)):M}fa("flashback"),Me(),await ot(),Q(r("toastSubmitted",{},t))}async function Ho(){let e=E(),t=Qi(),{division:s,map:n}=i.maneDaily,o=n?i.maneMaps.filter(l=>l.id===n):i.maneMaps,c=Us(i.maneDailyScores,{date:t,division:s,mapIds:n?[n]:[]});await Ws({date:t,divisions:s?[s]:zt,maps:o.length?o:i.maneMaps,dailyRows:c,totals:i.maneTotals,currentMaps:i.manePage==="totals"&&i.maneTotalSection==="new"?Bi():null,divisionLabels:_t(e),sectionLabels:an(e),lang:e}),Q(w("Excel workbook exported.","Excel 表格已导出。",e))}async function Go(e=i.mode){let t=E(),s=e==="flashback",n=fe()&&i.dataSource==="offline",o=n?va():null,c=n?s?o.flashback:o.mane:null,l=n?r("mySubOffline",{},t):w("Guest submissions are linked to this browser session — check back here for review status and moderator notes.","使用昵称投稿后，请在原浏览器查看审核进度与管理员回复。",t);we(`<div class="moderation-tabs modal-top-tabs" role="group" aria-label="${a(r("modeSwitcherAria",{},t))}">
    <button class="outline-btn ${s?"":"selected"}" type="button" data-progress-board="mane">${a(r("modeMane",{},t))}</button>
    <button class="outline-btn ${s?"selected":""}" type="button" data-progress-board="flashback">${a(r("modeFlashback",{},t))}</button>
  </div><section id="progressPanel"></section><p class="field-hint">${a(l)}</p>`,!0);let p=z("#progressPanel");if(!p)return;let u=n?null:j;if(!n&&!u){p.innerHTML=`<div class="section-header"><div><h2>${a(r("mySubTitle",{},t))}</h2><p class="section-subtitle">${a(r("statusSyncing",{},t))}</p></div></div><p class="empty-note">${a(r("emptyTitleLoading",{},t))}</p>`;try{u=await Gt(),await Kt()}catch(m){if(!p.isConnected)return;p.innerHTML=`<div class="section-header"><div><h2>${a(r("mySubTitle",{},t))}</h2></div></div><div class="empty-state"><h3>${a(w("Unable to reach live server","暂时无法连接实时服务器",t))}</h3><p>${a(m?.message||r("offlineSyncFail",{},t))}</p><div class="form-actions"><button type="button" class="outline-btn" data-progress-board="${a(e)}">${a(w("Retry ↻","重试 ↻",t))}</button></div></div>`;return}if(!p.isConnected)return}ei(p,{client:u,ownerId:n?null:i.user?.id,table:s?"submissions":"mane_entries",columns:s?"stage_id,group_code,carry_name,rounds,team,resonance_ten":"map_id,division,carry,score,team",offlineRows:c,onClearOffline:n?()=>(qr(s?"flashback":"mane"),Je(),H(),Q(r("offlineClearedToast",{},t)),[]):null,lang:t,describe(m){let f=m.display_name?`${m.display_name} · `:"";if(!s){let h=i.maneMaps.find(g=>g.id===m.map_id);return{title:h?le(h.name,t):w("Hidden Boss","已隐藏地图",t),summary:`${f}${ne(m.division,t)} · ${r("mainDpsLabel",{},t)}: ${_e(m.carry,t)} · ${me(m.score,t)}`}}let d=i.fbStages.find(h=>h.id===m.stage_id);return{title:d?Re(d,t):w("Hidden Stage","已隐藏关卡",t),summary:`${f}${ne(m.group_code,t)}${m.resonance_ten?` · ${r("res10Badge",{},t)}`:""} · ${r("mainDpsLabel",{},t)}: ${_e(m.carry_name,t)} · ${r("roundsFull",{n:m.rounds},t)}`}}})}function vi(){let e=E();we(`
    <div class="modal-eyebrow">ADMIN AUTHENTICATION</div>
    <h2>${a(r("loginTitle",{},e))}</h2>
    <p class="modal-subtitle">${a(r("loginSub",{},e))}</p>
    <form id="adminLoginForm">
      <div class="field">
        <label for="adminEmail">${a(r("loginEmail",{},e))} *</label>
        <input id="adminEmail" name="email" type="email" required autocomplete="email" />
      </div>
      <span class="field-hint">${a(w("A one-time magic sign-in link will be sent to your authorized moderator email.","收到邮件后，请在同一浏览器内打开一次性登录链接并返回本页。",e))}</span>
      <div class="form-actions">
        <button type="button" class="outline-btn" data-action="close-modal">${a(r("btnCancel",{},e))}</button>
        <button type="submit" class="copper-btn">${a(r("loginBtn",{},e))}</button>
      </div>
    </form>`)}function nr(e=!1){let t=E();we(`
    <div class="modal-eyebrow">ACCOUNT &amp; PROFILE</div>
    <h2>${a(r("profileTitle",{},t))}</h2>
    <form id="profileForm" data-for-fb="${e}">
      <div class="field">
        <label for="profileNick">${a(r("profileDisplayName",{},t))}</label>
        <input id="profileNick" name="name" required minlength="2" maxlength="24" value="${a(i.profile?.display_name||"")}" />
      </div>
      <div class="form-actions">
        ${i.user?.is_anonymous?`<button type="button" class="outline-btn" data-action="open-login">${a(r("btnAdminLogin",{},t))}</button>`:`<button type="button" class="outline-btn" data-action="logout">${a(r("logoutBtn",{},t))}</button>`}
        ${i.isAdmin?`<button type="button" class="outline-btn" data-action="open-admin">${a(r("btnAdmin",{},t))}</button>`:""}
        <button type="submit" class="copper-btn">${a(r("profileSave",{},t))}</button>
      </div>
    </form>`)}function ir(e,t=E()){let{psychubes:s,resonanceCodes:n}=Ve(e);if(!s.some(Boolean)&&!n.some(Boolean))return"";let o=(e.team||[]).map((c,l)=>{let p=s[l]||"",u=n[l]||"";if(!p&&!u)return"";let m=U(c,t),f=p?Ae(p,t):"";return`${a(m)}: ${f?`${a(r("buildTagPsy",{},t))} [${a(f)}]`:""}${f&&u?" · ":""}${u?`${a(r("buildTagRes",{},t))} ${a(u)}`:""}`}).filter(Boolean);return o.length?`<br/>${a(w("Builds","配装",t))}: ${o.join(" | ")}`:""}var Ko={mane:{tab:"",name:"",location:"",division:"",page:0},flashback:{tab:"",name:"",location:"",division:"",page:0}},rr=new WeakMap;async function or(e,t,s,n,o,c,l){let p=E();if(!e?.isConnected)return;let u=Ko[t];u.tab!==s&&(u.tab=s,u.page=0),o.some(([,d])=>d.some(([b])=>b===u.location))||(u.location=""),e.insertAdjacentHTML("beforebegin",ti(u,n,o,p));let m=0;async function f(d=!1){let b=++m;d||(e.textContent=r("emptyTitleLoading",{},p));try{let h=await c(u);if(!e.isConnected||b!==m)return;if(!h.length&&u.page>0)return u.page--,f(d);e.innerHTML=l(h.slice(0,Dt))+si(u.page,h.length>Dt,p)}catch(h){e.isConnected&&b===m&&(e.textContent=`${w("Load failed","读取失败",p)}: ${h.message}`)}}rr.set(e,{tab:s,load:f}),ai(e.previousElementSibling,e,u,f),await f()}async function it(e,t,s,n,{changedRankings:o=!1,card:c=null}={}){if(o&&rt.add(t),Q(n),!e?.isConnected){ls();return}let l=rr.get(e.querySelector("#adminList"));l?.tab===s?(c?.remove(),await l.load(!0)):t==="mane"?await ca(s):await Ft(s)}async function Uo(e){let t=E(),s=e.closest(".review-card"),n=s?.querySelector(".review-proof");if(!n)return;let o=n.querySelector(".review-proof-status"),c=e.dataset.proofSize==="original",l=c?"original":"preview";if(n.dataset.proofSize===l)return;let p=e.dataset.maneProof?"mane":"flashback",u=e.dataset.maneProof||e.dataset.fbProof,m=s.querySelectorAll("[data-mane-proof], [data-fb-proof]");if(![...m].some(f=>f.disabled)){m.forEach(f=>{f.disabled=!0}),o.textContent=c?w("Loading original image…","正在读取原图…",t):w("Generating preview…","正在生成截图预览…",t);try{let f;if(c){let b=p==="mane"?"mane_entries":"submissions",h=p==="mane"?"mane-proofs":"proofs",$=await J(j.from(b).select("evidence_path").eq("id",u).single());f=await J(j.storage.from(h).download($.evidence_path))}else f=await J(j.functions.invoke("moderation-proof-preview",{body:{board:p,id:u},region:"ap-northeast-1",timeout:15e3})),f instanceof Blob&&(f=new Blob([f],{type:"image/jpeg"}));let d=await Pi(f);if(!n.isConnected)return;d.alt=c?w("Original proof screenshot","审核截图原图",t):w("Proof preview","审核截图预览",t),d.className="proof-img",n.querySelector(".review-proof-image").replaceChildren(d),n.dataset.proofSize=l,o.textContent=c?w("Showing original image.","正在显示原图。",t):w("Showing compressed preview.","正在显示压缩预览。",t)}catch{n.isConnected&&(o.textContent=c?w("Failed to load original screenshot.","原图读取失败，截图可能已过期。",t):w("Preview unavailable; try View Original.","预览暂不可用，可选择「查看原图」。",t))}finally{m.forEach(f=>{f.disabled=!1})}}}function lr(e,t,s,n=E()){if(!s)return"";let o=e==="mane"?"data-mane-proof":"data-fb-proof";return`
    <div class="review-proof">
      <span class="review-proof-status" role="status"></span>
      <div class="review-proof-image"></div>
    </div>
    <div class="review-actions">
      <button type="button" class="outline-btn" ${o}="${a(t)}">${a(w("Preview Proof","查看截图预览",n))}</button>
      <button type="button" class="text-link-btn" ${o}="${a(t)}" data-proof-size="original">${a(w("View Original","查看原图",n))}</button>
    </div>`}function Vo(e){let t=E();if(!i.isAdmin)return Q(w("Admin access required.","仅管理员可导出成绩。",t));let s=new Map;for(let n of i.maneMaps){let o=`${n.edition} · ${ge(n.section,t)}`;s.has(o)||s.set(o,[]),s.get(o).push(n)}we(`
    <div class="modal-eyebrow">MANE’S BULLETIN · EXPORT</div>
    <h2>${a(r("adminExportExcel",{},t))}</h2>
    <form id="maneExportForm">
      <fieldset style="border:1px solid var(--line-hair);margin:0 0 12px;min-width:0">
        <legend>${a(w("Sheets","导出内容",t))}</legend>
        <div style="display:flex;flex-wrap:wrap;gap:12px">
          <label><input type="checkbox" name="sheet" value="daily" checked> ${a(r("navDaily",{},t))}</label>
          <label><input type="checkbox" name="sheet" value="totals" checked> ${a(r("navTotals",{},t))}</label>
        </div>
      </fieldset>
      <div class="form-grid">
        <div class="field"><label for="maneExportDivision">${a(r("fieldDivision",{},t))}</label>
          <select id="maneExportDivision" name="division">${Te([["",r("dailyAllDivisions",{},t)],...Object.entries(_t(t))],"")}</select>
        </div>
        <div class="field"><label for="maneExportScope">${a(r("navTotals",{},t))}</label>
          <select id="maneExportScope" name="totalScope">
            <option value="current">${a(r("currentThree",{},t))}</option>
            <option value="custom">${a(w("Selected bosses by edition","按下方所选地图分区、分版本统计",t))}</option>
          </select>
        </div>
      </div>
      <fieldset style="border:1px solid var(--line-hair);margin:0 0 12px;min-width:0">
        <legend>${a(w("Bosses for daily scores and custom totals","每日新分与自选总分的地图",t))}</legend>
        <div class="form-actions" style="justify-content:flex-start;margin:6px 0">
          <button type="button" class="outline-btn" data-mane-export-maps="all">${a(r("afflatusAll",{},t))}</button>
          <button type="button" class="outline-btn" data-mane-export-maps="none">${a(r("resetFilter",{},t))}</button>
        </div>
        <div style="max-height:190px;overflow:auto">
          ${[...s].map(([n,o])=>`<div>
            <strong class="field-hint">${a(n)}</strong>
            ${o.map(c=>`<label style="display:flex;align-items:center;gap:8px">
              <input type="checkbox" name="map" value="${a(c.id)}" checked> ${a(le(c.name,t))}
            </label>`).join("")}
          </div>`).join("")}
        </div>
      </fieldset>
      <div class="form-actions">
        <button type="button" class="outline-btn" data-mane-admin="${a(e)}">${a(r("btnCancel",{},t))}</button>
        <button type="submit" class="copper-btn">${a(r("btnExportExcel",{},t))}</button>
      </div>
    </form>`,!0)}async function Wo(e){let t=E();if(!i.isAdmin)throw new Error(w("Admin access required.","仅管理员可导出成绩。",t));let s=new FormData(e),n=new Set(s.getAll("sheet")),o=new Set(s.getAll("map")),c=i.maneMaps.filter(b=>o.has(b.id));if(!n.size)throw new Error(w("Select at least one sheet.","请至少选择一种导出内容。",t));let l=n.has("totals")&&s.get("totalScope")==="current";if(!c.length&&(n.has("daily")||!l))throw new Error(w("Select at least one boss.","请至少选择一个关卡。",t));let p=s.get("division");if(p&&!zt.includes(p))throw new Error(w("Invalid division.","筛选条件无效。",t));let u=Pt(),[m,f,d]=await Promise.all([n.has("daily")?Xi({date:u,division:p,mapIds:c.map(b=>b.id)}):null,n.has("totals")?no("mane_carry_total_leaderboard",["section","edition","division","carry_key"]):null,l?fn():null]);!e.isConnected||!i.isAdmin||await Ws({date:u,divisions:p?[p]:zt,maps:c,dailyRows:m,totals:f,currentMaps:d?.map(b=>i.maneMaps.find(h=>h.id===b)),divisionLabels:_t(t),sectionLabels:an(t),lang:t,canDownload:()=>e.isConnected&&i.isAdmin})}async function ca(e="pending"){let t=E();if(!i.isAdmin||!j)return Q(w("Admin access required.","仅管理员可访问审核后台。",t));we(`
    <div class="modal-eyebrow">MODERATION · ${a(r("modeMane",{},t))}</div>
    <h2>${a(r("adminTitle",{},t))}</h2>
    <div class="moderation-tabs">
      ${Gr.map(n=>`<button type="button" class="outline-btn ${n===e?"selected":""}" data-mane-admin="${n}">${a(gs(n,t))}</button>`).join("")}
      <button type="button" class="outline-btn" data-mane-export="${a(e)}">${a(r("adminExportExcel",{},t))}</button>
      <button type="button" class="outline-btn" data-action="mane-maps-admin">${a(r("adminMapsManage",{},t))}</button>
      <button type="button" class="ghost-btn" data-action="fb-admin-open">${a(r("modeFlashback",{},t))} ⇄</button>
    </div>
    <div id="adminList"><p class="modal-subtitle">${a(r("emptyTitleLoading",{},t))}</p></div>`,!0);let s=z("#adminList");try{let n=await J(j.from("mane_maps").select("id,name,section,edition,active").order("edition",{ascending:!1}).order("position")),o=new Map;for(let p of n){let u=`${p.edition} · ${ge(p.section,t)}`;o.has(u)||o.set(u,[]);let m=le(p.name,t);o.get(u).push([p.id,p.active?m:`${m} (${w("Hidden","隐藏",t)})`])}let c=p=>J(Fs(j.from("mane_entries").select("*,submission_contacts(contact)").eq("status",e).is("archived_at",null),p,"map_id","division")),l=N(t)?", ":"、";await or(s,"mane",e,r("fieldBoss",{},t),[...o],c,p=>p.length?p.map(u=>{let m=n.find(f=>f.id===u.map_id);return`
            <article class="review-card" data-entry="${a(u.id)}" data-revision="${a(u.updated_at)}" data-status="${a(e)}">
              <div class="review-top">
                <strong>${a(u.display_name)}</strong>
                <span class="score-value" style="font-size:16px">${me(u.score,t)}</span>
              </div>
              <div class="review-meta">
                ${a(m?le(m.name,t):w("Hidden Boss","已隐藏地图",t))} · ${a(ne(u.division,t))} · ${a(ve(u.created_at,t))}<br/>
                ${a(r("mainDpsLabel",{},t))}: ${a(_e(u.carry,t))} | ${a(r("colLineup",{},t))}: ${a((u.team||[]).map(f=>U(f,t)).join(l))}
                ${ir(u,t)}
                ${u.review_note?`<br/>${a(w("Note","备注",t))}: ${a(u.review_note)}`:""}
              </div>
              ${Is(u.submission_contacts,t)}${wa(u.related_url,r("relatedLink",{},t))}
              ${lr("mane",u.id,u.evidence_path,t)}
              <div class="review-actions">
                <button type="button" class="outline-btn" data-mane-edit="${a(u.id)}">${a(r("adminEdit",{},t))}</button>
                ${e==="pending"?`<button type="button" class="approve-btn" data-mane-decision="approved">✓ ${a(r("adminApprove",{},t))}</button><button type="button" class="danger-btn" data-mane-decision="rejected">× ${a(r("adminReject",{},t))}</button>`:""}
                ${e==="approved"?`<button type="button" class="danger-btn" data-mane-decision="removed">${a(r("adminDelete",{},t))}</button>`:""}
                ${e==="rejected"?`<button type="button" class="approve-btn" data-action="mane-reopen">${a(w("Reopen","退回待审核",t))}</button><button type="button" class="danger-btn" data-action="mane-delete-rejected">${a(r("adminDelete",{},t))}</button>`:""}
              </div>
            </article>`}).join(""):`<div class="empty-state"><h3>${a(r("emptyTitleEmpty",{},t))}</h3></div>`)}catch(n){s?.isConnected&&(s.innerHTML=`<p class="modal-subtitle">${a(n.message)}</p>`)}}function qo(e,t,s){let n=e.filter(o=>o.active).map(o=>[o.id,`${le(o.name,s)} · ${o.edition} · ${ge(o.section,s)}`]);return`<form id="maneTotalMapsForm" class="review-card">
    <h3 style="margin:0 0 6px">${a(w("Current three bosses","总分榜选图",s))}</h3>
    <p class="review-meta">${a(w("Choose three distinct visible bosses from any version. Saving updates both divisions and keeps all individual records.","从显示中的地图任选三张，可跨版本、跨分区。保存后两个塑造组一起换榜，单图成绩保留。",s))}</p>
    <div class="form-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr))">
      ${mn.map((o,c)=>`<div class="field">
        <label for="total-${o}">${a(w(`Boss ${c+1}`,`第 ${c+1} 张图`,s))}</label>
        <select required id="total-${o}" name="${o}" data-original="${a(t[c])}">
          ${Te([["",w("Select boss","选择地图",s)],...n],t[c])}
        </select>
      </div>`).join("")}
    </div>
    <div class="form-actions" style="margin-top:0">
      <button type="submit" class="copper-btn">${a(w("Save current bosses","保存总分榜选图",s))}</button>
    </div>
  </form>`}async function Yo(e){let t=mn.map(l=>e.elements.namedItem(l)),s=t.map(l=>l.value);if(s.some(l=>!l)||new Set(s).size!==3)throw new Error(w("Select three different bosses.","请选择三张不同的地图。"));let n=Object.fromEntries(t.map(l=>[l.name,l.dataset.original])),o=Object.fromEntries(t.map(l=>[l.name,l.value])),c;try{c=await J(j.from("mane_total_maps").update(o).match(n).select("map_1,map_2,map_3"))}catch(l){throw l.code==="23503"?new Error(w("A boss has been hidden. Reopen Manage Bosses.","有地图已被隐藏，请重新打开地图管理。")):l}if(!c.length)throw new Error(w("Selection changed. Reopen Manage Bosses.","选图已被其他管理员修改，请重新打开地图管理。"));await Be.get("maneTotals")?.catch(()=>{}),i.maneTotalMapIds=s,i.maneTotalSection="new",Se.maneTotals=!1,e.isConnected&&Me(),H(),await ot(),Q(w("Current bosses saved for both divisions.","总分榜选图已保存，两个塑造组均已更新。"))}async function Qs(){let e=E();if(!i.isAdmin||!j)return;let[t,s]=await Promise.all([J(j.from("mane_maps").select("*").order("edition",{ascending:!1}).order("position")),fn()]);we(`
    <div class="modal-eyebrow">MANE MAPS</div>
    <h2>${a(r("adminMapsManage",{},e))}</h2>
    <div class="moderation-tabs"><button type="button" class="outline-btn" data-mane-admin="pending">← ${a(r("btnCancel",{},e))}</button></div>
    ${qo(t,s,e)}
    <form id="maneMapForm" style="margin-bottom:18px">
      <div class="form-grid">
        <div class="field"><label for="mmName">${a(r("fieldBoss",{},e))} *</label><input id="mmName" name="name" required maxlength="60" /></div>
        <div class="field"><label for="mmEd">${a(r("fieldVersion",{},e))} *</label><input id="mmEd" name="edition" required maxlength="30" value="${a(t[0]?.edition||"4.1")}" /></div>
        <div class="field"><label for="mmSec">${a(r("sectionLabel",{},e))}</label><select id="mmSec" name="section">${Te(Object.entries(an(e)),"new")}</select></div>
        <div class="field"><label for="mmPos">${a(w("Order","排序值",e))}</label><input id="mmPos" name="position" type="number" min="1" value="100" required /></div>
      </div>
      <div class="form-actions"><button type="submit" class="copper-btn">${a(w("Add Boss","新增首领地图",e))}</button></div>
    </form>
    ${t.map(n=>`
      <article class="review-card" style="display:flex;align-items:center;justify-content:space-between;gap:12px">
        <div>
          <strong>${a(le(n.name,e))}</strong>
          <div class="review-meta" style="margin:2px 0 0">${a(n.edition)} · ${a(ge(n.section,e))} · ${a(n.active?w("Visible","显示中",e):w("Hidden","已隐藏",e))}</div>
        </div>
        ${s.includes(n.id)?`<span class="paper-tag dark" style="flex-shrink:0">${a(r("currentThree",{},e))}</span>`:`<button type="button" class="outline-btn" data-toggle-mane-map="${a(n.id)}" data-active="${n.active}">${a(n.active?w("Hide","隐藏地图",e):w("Restore","恢复显示",e))}</button>`}
      </article>`).join("")}`,!0)}async function Ft(e="pending",t=""){let s=E();if(!i.isAdmin||!j)return Q(w("Admin access required.","仅管理员可访问审核后台。",s));pi.includes(e)||(e="pending"),we(`
    <div class="modal-eyebrow">MODERATION · ${a(r("modeFlashback",{},s))}</div>
    <h2>${a(r("adminTitle",{},s))}</h2>
    <div class="moderation-tabs">
      ${pi.filter(o=>o!=="historical"||i.fbArchives.length).map(o=>`<button type="button" class="outline-btn ${o===e?"selected":""}" data-fb-admin="${o}">${a(gs(o,s))}</button>`).join("")}
      <button type="button" class="outline-btn" data-action="fb-versions-admin">${a(r("adminVersionsManage",{},s))}</button>
      <button type="button" class="ghost-btn" data-mane-admin="pending">${a(r("modeMane",{},s))} ⇄</button>
    </div>
    <div id="adminList"><p class="modal-subtitle">${a(r("emptyTitleLoading",{},s))}</p></div>`,!0);let n=z("#adminList");if(e==="historical"){n.innerHTML=i.fbVersions.flatMap(o=>Le(o.id).map(c=>{let l=i.fbArchives.filter(p=>p.stage_id===c.id).sort((p,u)=>p.display_order-u.display_order);return l.length?`<details class="review-card" ${t===c.id?"open":""}>
        <summary>${a(Ee(o,s))} · ${a(Re(c,s))} · ${l.length}</summary>
        ${l.map(p=>`<div class="review-card" style="margin-top:8px">
          <strong>${a(p.credited_player)}</strong>
          <div class="review-meta">${a(r("mainDpsLabel",{},s))}: ${(p.carry_names||[]).map(u=>a(U(u,s))).join(" / ")} · ${a(p.lineup_label)}</div>
          <button type="button" class="danger-btn" data-fb-archive="fb-archive-history" data-id="${a(p.id)}" data-stage="${a(c.id)}">${a(r("adminDelete",{},s))}</button>
        </div>`).join("")}
      </details>`:""})).join("")||`<p class="modal-subtitle">${a(r("emptyTitleEmpty",{},s))}</p>`;return}try{let o=i.fbVersions.map(p=>[Ee(p,s),Le(p.id).map(u=>[u.id,Re(u,s)])]),c=async p=>{let u=await J(Fs(j.from("flashback_moderation_list").select("*").eq("status",e),p,"stage_id","group_code"));if(!u.length)return u;let m=await J(j.from("submissions").select("id,team_psychubes,team_resonance_codes").in("id",u.slice(0,Dt).map(d=>d.id))),f=new Map(m.map(d=>[d.id,d]));return u.map(d=>({...d,...f.get(d.id)}))},l=(N(s)," / ");await or(n,"flashback",e,r("fieldStage",{},s),o,c,p=>p.length?p.map(u=>{let m=i.fbStages.find(d=>d.id===u.stage_id),f=i.fbVersions.find(d=>d.id===m?.version_id);return`
            <article class="review-card">
              <div class="review-top">
                <strong>${a(u.display_name)} <span class="division-chip">${a(r("roundsFull",{n:u.rounds},s))}</span></strong>
                <span style="font-size:12px;color:var(--ink-muted)">${a(ve(u.created_at,s))}</span>
              </div>
              <div class="review-meta">
                ${a(f?Ee(f,s):"")} · ${a(m?Re(m,s):"")} · ${a(ne(u.group_code,s))}<br/>
                ${a(r("mainDpsLabel",{},s))}: ${a(_e(u.carry_name,s))} | ${a(r("colLineup",{},s))}: ${(u.team||[]).map(d=>a(U(d,s))).join(l)}
                ${ir(u,s)}
                ${u.review_note?`<br/>${a(w("Note","备注",s))}: ${a(u.review_note)}`:""}
              </div>
              ${u.resonance_ten?ki(s):""}${Is(u.contact,s)}${wa(u.related_url,r("relatedLink",{},s))}
              ${lr("flashback",u.id,u.evidence_path,s)}
              <div class="review-actions">
                ${e==="pending"?`<button type="button" class="approve-btn" data-fb-review="approved" data-id="${a(u.id)}">✓ ${a(r("adminApprove",{},s))}</button><button type="button" class="danger-btn" data-fb-review="rejected" data-id="${a(u.id)}">× ${a(r("adminReject",{},s))}</button>`:""}
                ${e==="approved"?`<button type="button" class="danger-btn" data-fb-remove="${a(u.id)}">${a(r("adminDelete",{},s))}</button>`:""}
                ${e==="rejected"?`<button type="button" class="approve-btn" data-fb-reopen="${a(u.id)}">${a(w("Reopen","退回待审核",s))}</button>`:""}
                <button type="button" class="outline-btn" data-fb-edit="${a(u.id)}" data-tab="${a(e)}">${a(r("adminEdit",{},s))}</button>
                <button type="button" class="danger-btn" data-fb-archive="fb-archive-record" data-id="${a(u.id)}" data-tab="${a(e)}">${a(w("Archive","删除成绩",s))}</button>
              </div>
            </article>`}).join(""):`<div class="empty-state"><h3>${a(r("emptyTitleEmpty",{},s))}</h3></div>`)}catch(o){n?.isConnected&&(n.innerHTML=`<p class="modal-subtitle">${a(o.message)}</p>`)}}function en(){let e=E();i.isAdmin&&we(`
    <div class="modal-eyebrow">FLASHBACK CYCLES</div>
    <h2>${a(r("adminVersionsManage",{},e))}</h2>
    <div class="moderation-tabs">
      <button type="button" class="outline-btn" data-fb-admin="pending">← ${a(r("btnCancel",{},e))}</button>
      <button type="button" class="copper-btn" data-fb-edit-version="">+ ${a(w("New Cycle","新建版本",e))}</button>
    </div>
    ${i.fbVersions.map(t=>`
      <article class="review-card">
        <strong>${a(Ee(t,e))}</strong>
        <ul class="review-meta" style="margin:6px 0">
          ${Le(t.id).map(s=>`<li>${a(Re(s,e))}${uo(s)>1?` · ${a(w("Linked recurring stage","关联重复关卡",e))}`:""}</li>`).join("")}
        </ul>
        <div class="review-actions">
          <button type="button" class="outline-btn" data-fb-edit-version="${a(t.id)}">${a(r("adminEdit",{},e))}</button>
          <button type="button" class="danger-btn" data-fb-archive="fb-archive-version" data-id="${a(t.id)}">${a(r("adminDelete",{},e))}</button>
        </div>
      </article>`).join("")||`<p class="modal-subtitle">${a(r("emptyTitleEmpty",{},e))}</p>`}`,!0)}function Zo(e=""){let t=E(),s=i.fbVersions.find(c=>c.id===e),n=Le(e),o=c=>{let l=new Map;for(let p of i.fbVersions)for(let u of Le(p.id))u.id===c?.id||l.has(u.challenge_id)||l.set(u.challenge_id,`${p.code} · ${Re(u,t)}`);return c&&!l.has(c.challenge_id)&&l.set(c.challenge_id,w("Keep current link","保留此关当前归属",t)),`<option value="">${a(c?w("Unlink as standalone stage","取消关联，作为新独立关卡",t):w("Standalone stage","作为独立关卡",t))}</option>`+[...l.entries()].map(([p,u])=>`<option value="${a(p)}"${p===c?.challenge_id?" selected":""}>${a(u)}</option>`).join("")};we(`
    <h2>${a(s?w("Edit Cycle","编辑版本",t):w("New Cycle","新建版本",t))}</h2>
    <form id="fbVersionForm" data-id="${a(e)}">
      <div class="form-grid">
        <div class="field"><label for="fvCode">${a(w("Version Code *","版本代号 *",t))}</label><input id="fvCode" name="code" required maxlength="30" value="${a(s?.code||"")}" /></div>
        <div class="field"><label for="fvLabel">${a(w("Display Label *","展示名称 *",t))}</label><input id="fvLabel" name="label" required maxlength="80" value="${a(s?.label||"")}" /></div>
      </div>
      ${[1,2,3].map(c=>{let l=n.find(p=>p.stage_no===c);return`<div class="form-grid">
          <div class="field"><label for="fvSt${c}">${a(w(`Stage ${c} Name *`,`第 ${c} 关名称 *`,t))}</label><input id="fvSt${c}" name="stage${c}" required maxlength="80" value="${a(l?.name||"")}" /></div>
          <div class="field"><label for="fvRep${c}">${a(w(`Stage ${c} · Recurring Link`,`第 ${c} 关 · 关联重复关卡`,t))}</label><select id="fvRep${c}" name="repeat${c}">${o(l)}</select></div>
        </div>`}).join("")}
      <div class="form-actions">
        <button type="button" class="outline-btn" data-action="fb-versions-admin">${a(r("btnCancel",{},t))}</button>
        <button type="submit" class="copper-btn">${a(r("btnSaveChanges",{},t))}</button>
      </div>
    </form>`,!0)}function H(){dt(),Ke.clear(),ds(),yo(),z("#workspace").innerHTML=i.mode==="mane"?Co():xo(),mo();let e=z("#maneDailyResults");e&&ko(e);let t=document.querySelector(".dossier-list"),s=t?.querySelector(".dossier-item.active");if(t&&s&&t.scrollWidth>t.clientWidth+4){let n=s.offsetLeft-(t.clientWidth-s.offsetWidth)/2;t.scrollLeft=Math.max(0,n)}if(Ze){let n=document.querySelector(`[data-record-row="${CSS.escape(Ze)}"]`);n&&(Ze="",requestAnimationFrame(()=>{n.scrollIntoView({behavior:"smooth",block:"center"})}))}}document.addEventListener("click",async e=>{i.glossaryOpen&&!e.target.closest("#glossaryPopoverRoot")&&!e.target.closest("[data-glossary-term]")&&dt();let t=e.target.closest(".proof-img, .proof-upload-preview img");if(t?.src){ao(t.src,t.alt||w("Screenshot zoom preview","截图放大预览"));return}let s=e.target.closest("[data-glossary-term]");if(s){vo(s.dataset.glossaryTerm,s);return}if(e.target.closest('[data-action="close-glossary"]')){dt();return}let n=e.target.closest("[data-open-psy]");if(n){Zi(n.dataset.openPsy);return}let o=e.target.closest("[data-open-char]");if(o){qi(o.dataset.openChar);return}let c=e.target.closest("[data-open-player]");if(c){Ji(c.dataset.openPlayer);return}let l=e.target.closest("button, a[data-switch-mode]");if(!l)return;let p=l.closest(".modal-box");try{if(l.dataset.setLang){let m=Sn(l.dataset.setLang);fo(m);try{await qs(m)}catch(f){console.warn("Language pack load failed:",f)}H(),Z.open&&dn(),te.open&&pn();return}if(l.dataset.modeSwitch){i.mode=l.dataset.modeSwitch,i.maneSelectedAppraisal=-1,i.highlightRecordId="",i.mobileFilterOpen=!1,H(),la();return}if(l.dataset.switchMode){e.preventDefault(),i.mode=l.dataset.switchMode,i.manePage="scores",i.maneSelectedAppraisal=-1,i.highlightRecordId="",i.mobileFilterOpen=!1,H(),la();return}if(l.dataset.subpage){i.mode==="mane"?(i.manePage=l.dataset.subpage,i.manePage==="totals"&&(i.maneTotalSection="new",Se.maneTotals=!1)):i.fbPage=l.dataset.subpage,i.highlightRecordId="",i.mobileFilterOpen=!1,H(),la();return}if(l.dataset.metaCarry){let m=l.dataset.metaCarry;(l.dataset.metaMode||i.mode)==="mane"?(i.maneRoleMode="carry",i.maneCarry=i.maneCarry===m?"":m):(i.fbRoleMode="carry",i.fbCarry=i.fbCarry===m?"":m),H();return}if(l.dataset.metaMember){let m=l.dataset.metaMember;(l.dataset.metaMode||i.mode)==="mane"?(i.maneRoleMode="member",i.maneCarry=i.maneCarry===m?"":m):(i.fbRoleMode="member",i.fbCarry=i.fbCarry===m?"":m),H();return}if(l.dataset.psyAmpLevel!==void 0){let m=Math.min(5,Math.max(1,Number(l.dataset.psyAmpLevel)||5));i.psyAmpLevel=m;let f=z("#psyPassiveHost");if(f){let d=E(),b=Ls(f.dataset.psyId||i.activePsyDossierId,d);b?.passive&&(f.innerHTML=Yi(b.passive,m,d))}return}if(l.dataset.selectAppraisal!==void 0){let m=Number(l.dataset.selectAppraisal);i.maneSelectedAppraisal=i.maneSelectedAppraisal===m?-1:m,H();return}if(l.dataset.filterDossierChar){let m=l.dataset.filterDossierChar;i.mode==="mane"?(i.manePage="scores",i.maneRoleMode="member",i.maneCarry=m,i.maneAfflatus="",i.maneQuery=""):(i.fbPage="leaderboard",i.fbRoleMode="member",i.fbCarry=m,i.fbAfflatus="",i.fbQuery=""),Me(),H();return}if(l.dataset.posterTheme){let m=l.dataset.posterTheme==="obsidian"?"obsidian":"parchment";i.posterTheme=m;let f=z("#activePosterCard");f&&f.classList.toggle("is-obsidian",m==="obsidian"),document.querySelectorAll("[data-poster-theme]").forEach(d=>{let b=d.dataset.posterTheme===m;d.classList.toggle("active",b),d.setAttribute("aria-pressed",String(b))});return}if(l.dataset.jumpManeRecord){p&&Me(),i.mode="mane",i.manePage="scores",i.maneSection=l.dataset.jumpSection||"new",i.maneMapId=l.dataset.jumpMap||"",i.maneDivision=l.dataset.jumpDiv||"max",i.maneRoleMode="carry",i.maneCarry="",i.maneAfflatus="",i.maneQuery="",i.maneSelectedAppraisal=-1;let m=`mane-${l.dataset.jumpManeRecord}`;i.highlightRecordId=m,Ze=m,H();return}if(l.dataset.jumpFbRecord){p&&Me(),i.mode="flashback",i.fbPage="leaderboard",i.fbVersionId=l.dataset.jumpVer||"",i.fbStageId=l.dataset.jumpStage||"",i.fbGroup=l.dataset.jumpGrp||"zero",i.fbResonanceOnly=!1,i.fbRoleMode="carry",i.fbCarry="",i.fbAfflatus="",i.fbQuery="";let m=`fb-${l.dataset.jumpFbRecord}`;i.highlightRecordId=m,Ze=m,H();return}if(l.dataset.maneDailyDate){i.maneDaily.date=l.dataset.maneDailyDate,H();return}if(l.dataset.jumpManeCarry){let m=l.dataset.jumpManeCarry,f=l.dataset.jumpMap||"",d=i.maneMaps.find(g=>g.id===f);d&&(i.maneSection=d.section);let b=ze(i.maneSection),h=g=>i.maneScores.some(v=>v.map_id===g&&v.division===i.maneDivision&&be(v.carry).some(S=>Y(S)===m)),$=d?.id;$||($=b.find(v=>h(v.id))?.id||i.maneMapId),i.mode="mane",i.manePage="scores",$&&(i.maneMapId=$),i.maneRoleMode="carry",i.maneCarry=m,i.maneAfflatus="",i.maneQuery="",i.highlightRecordId="",H();return}if(l.dataset.jumpManePlayer){let m=l.dataset.jumpManePlayer;i.mode="mane",i.manePage="scores",i.maneSection=l.dataset.jumpSection||"new",l.dataset.jumpMap&&(i.maneMapId=l.dataset.jumpMap),i.maneDivision=l.dataset.jumpDiv||"zero",i.maneRoleMode="carry",i.maneCarry="",i.maneAfflatus="",i.maneQuery=m,i.highlightRecordId="",H();return}if(l.dataset.jumpFbCarry){let m=l.dataset.jumpFbCarry,f=i.fbRecords.filter(b=>be(b.carry_name).some(h=>Y(h)===m)),d=i.fbCarryScope==="period"&&f.find(b=>b.version_id===i.fbVersionId&&b.stage_id===i.fbStageId&&b.group_code===i.fbGroup)||i.fbCarryScope==="period"&&f.find(b=>b.version_id===i.fbVersionId&&b.stage_id===i.fbStageId)||i.fbCarryScope==="period"&&f.find(b=>b.version_id===i.fbVersionId)||f.find(b=>b.stage_id===i.fbStageId&&b.group_code===i.fbGroup)||f[0];i.mode="flashback",i.fbPage="leaderboard",d&&(i.fbVersionId=d.version_id||i.fbStages.find(b=>b.id===d.stage_id)?.version_id||i.fbVersionId,i.fbStageId=d.stage_id,i.fbGroup=d.group_code),i.fbResonanceOnly=!1,i.fbRoleMode="carry",i.fbCarry=m,i.fbAfflatus="",i.fbQuery="",i.highlightRecordId="",H();return}if(l.dataset.jumpFbPlayer){let m=l.dataset.jumpFbPlayer,f=de(m),d=i.fbRecords.filter(h=>de(h.display_name)===f),b=d.find(h=>h.version_id===i.fbVersionId&&h.stage_id===i.fbStageId&&h.group_code===i.fbGroup)||d.find(h=>h.version_id===i.fbVersionId)||d[0];i.mode="flashback",i.fbPage="leaderboard",b&&(i.fbVersionId=b.version_id||i.fbStages.find(h=>h.id===b.stage_id)?.version_id||i.fbVersionId,i.fbStageId=b.stage_id,i.fbGroup=b.group_code),i.fbResonanceOnly=!1,i.fbRoleMode="carry",i.fbCarry="",i.fbAfflatus="",i.fbQuery=m,i.highlightRecordId="",H();return}if(l.dataset.maneSection){if(i.manePage==="totals"){i.maneTotalSection=l.dataset.maneSection,H();return}i.maneSection=l.dataset.maneSection,i.maneCarry="",i.maneAfflatus="",i.maneQuery="",i.maneSelectedAppraisal=-1,i.highlightRecordId="",H();return}if(l.dataset.maneMap){i.maneMapId=l.dataset.maneMap,i.maneCarry="",i.maneSelectedAppraisal=-1,i.highlightRecordId="",i.manePage!=="scores"&&(i.manePage="scores"),H();return}if(l.dataset.maneDiv){i.maneDivision=l.dataset.maneDiv,i.maneCarry="",i.maneSelectedAppraisal=-1,i.highlightRecordId="",H();return}if(l.dataset.maneRole){i.maneRoleMode=l.dataset.maneRole,H();return}if(l.dataset.maneAff){i.maneAfflatus=i.maneAfflatus===l.dataset.maneAff?"":l.dataset.maneAff,H();return}if(l.dataset.manePlayerScope){i.manePlayerScope=l.dataset.manePlayerScope,H();return}if(l.dataset.manePlayerDiv){i.manePlayerDiv=l.dataset.manePlayerDiv,H();return}if(l.dataset.fbStage){i.fbStageId=l.dataset.fbStage,i.fbCarry="",i.highlightRecordId="",i.fbPage!=="leaderboard"&&(i.fbPage="leaderboard"),H();return}if(l.dataset.fbGroup){i.fbGroup=l.dataset.fbGroup,i.fbGroup!=="zero"&&(i.fbResonanceOnly=!1),i.fbCarry="",i.highlightRecordId="",H();return}if(l.dataset.fbRole){i.fbRoleMode=l.dataset.fbRole,H();return}if(l.dataset.fbAff){i.fbAfflatus=i.fbAfflatus===l.dataset.fbAff?"":l.dataset.fbAff,H();return}if(l.dataset.fbCarryScope){i.fbCarryScope=l.dataset.fbCarryScope,H();return}if(l.dataset.fbCarryMetric){i.fbCarryMetric=l.dataset.fbCarryMetric,H();return}if(l.dataset.poster){Io(l.dataset.poster);return}if(l.dataset.exportPoster){let m=Ke.get(l.dataset.exportPoster);if(m){l.disabled=!0;let f=l.textContent;l.textContent=r("posterGenerating");try{await Ro(m),Q(r("posterSavedToast"))}finally{l.isConnected&&(l.disabled=!1,l.textContent=f)}}return}if(l.dataset.copyLink){let m=Ke.get(l.dataset.copyLink);m&&(await Va(hi(m)),Q(r("posterCopiedLink")));return}if(l.dataset.copyPoster){let m=E(),f=Ke.get(l.dataset.copyPoster);if(f){let d=(f.displayTeam||(f.team||[]).map(S=>U(S,m))).join(N(m)?", ":"、"),b=(f.psychubes||[]).some(Boolean)?N(m)?` | Psychubes: ${(f.psychubes||[]).map(S=>S?Ae(S,m):"—").join(" / ")}`:`｜心相：${(f.psychubes||[]).map(S=>S?Ae(S,m):"—").join("/")}`:"",h=(f.resonanceCodes||[]).some(Boolean)?N(m)?` | Resonance: ${(f.resonanceCodes||[]).map(S=>S||"—").join(" / ")}`:`｜共鸣码：${(f.resonanceCodes||[]).map(S=>S||"—").join(" / ")}`:"",$=hi(f),g=f.rank>0?`#${f.rank}`:r("posterDailyLabel",{},m),v;if(N(m)){let S=f.mode==="flashback"&&f.resonanceTen?" | All P0 R10":"";v=f.mode==="mane"?`[Reverse: 1999 · Mane's Bulletin] ${g} ${f.title} (${f.subtitle}) | Timekeeper: ${f.player} | Main DPS: ${f.carry} | Lineup: ${d}${b}${h} | Score: ${me(f.score,m)} | ${$}`:`[Reverse: 1999 · Focused Flashback] ${g} ${f.title} (${f.subtitle}${S}) | Timekeeper: ${f.player} | Main DPS: ${f.carry} | Lineup: ${d}${b}${h} | Clear: ${Ce(f.rounds,m)} | ${$}`}else{let S=f.mode==="flashback"&&f.resonanceTen?"｜全0塑·共鸣10":"";v=f.mode==="mane"?`【重返未来：1999 鬃毛邮报】${g} ${f.title}（${f.subtitle}）｜调查员：${f.player}｜主C：${f.carry}｜阵容：${d}${b}${h}｜积分：${me(f.score,m)}｜${$}`:`【重返未来：1999 焦点闪回】${g} ${f.title}（${f.subtitle}${S}）｜玩家：${f.player}｜主C：${f.carry}｜阵容：${d}${b}${h}｜成绩：${f.rounds} 回合｜${$}`}await Va(v),Q(r("posterCopiedText"))}return}if(l.dataset.copyAllRes){let m=E(),f=Ke.get(l.dataset.copyAllRes);if(f){let d=f.displayTeam&&f.displayTeam.length&&!bn(f.team)?f.displayTeam:(f.team||[]).map(h=>U(h,m)),b=(f.resonanceCodes||[]).map((h,$)=>({code:String(h||"").trim(),name:d[$]||r("slotLabel",{n:$+1},m)})).filter(h=>h.code);b.length&&(await Va(b.map(h=>`${h.name}: ${h.code}`).join(`
`)),Q(r("posterCopiedAllRes",{n:b.length},m)))}return}if(l.dataset.copyResId){let m=Ke.get(l.dataset.copyResId),f=Number(l.dataset.copyResIdx),d=m?.resonanceCodes?.[f];d&&(await Va(d),Q(r("posterCopiedRes")));return}if(l.dataset.toggleCarry!==void 0){let m=Number(l.dataset.toggleCarry);Vt(I.chars[m])&&(I.carries[m]=!I.carries[m],Ye());return}if(l.dataset.pickChar!==void 0){Xr(Number(l.dataset.pickChar));return}if(l.dataset.clearChar!==void 0){let m=Number(l.dataset.clearChar);I.chars[m]="",I.carries[m]=!1,I.psychubes[m]="",I.resonanceCodes[m]="",Ye();return}if(l.dataset.charAff!==void 0){Z.aff=l.dataset.charAff,ha();return}if(l.dataset.charStar!==void 0){Z.star=l.dataset.charStar,ha();return}if(l.dataset.chooseChar!==void 0){Z.open&&Qr(l.dataset.chooseChar);return}if(l.dataset.pickPsy!==void 0){eo(Number(l.dataset.pickPsy));return}if(l.dataset.clearPsy!==void 0){let m=Number(l.dataset.clearPsy);I.psychubes[m]="",Ye();return}if(l.dataset.psyStar!==void 0){te.star=l.dataset.psyStar,ga();return}if(l.dataset.psyTag!==void 0){te.tag=l.dataset.psyTag,ga();return}if(l.dataset.choosePsy!==void 0){I.psychubes[te.slotIndex]=l.dataset.choosePsy,Ye(),ya();return}let u=l.dataset.action;if(u==="toggle-intel-bar"){i.intelCollapsed=!i.intelCollapsed,H();return}if(u==="sync-live"){await ji();return}if(u==="export-offline-excel"){await Ho();return}if(u==="toggle-mobile-filter"){i.mobileFilterOpen=!i.mobileFilterOpen,H();return}if(u==="toggle-mane-mech"){i.maneMechOpen=!i.maneMechOpen,H();return}if(u==="toggle-fb-mech"){i.fbMechOpen=!i.fbMechOpen,H();return}if(u==="reset-mane-filter"){i.maneRoleMode="carry",i.maneCarry="",i.maneAfflatus="",i.maneQuery="",H();return}if(u==="reset-fb-filter"){i.fbResonanceOnly=!1,i.fbRoleMode="carry",i.fbCarry="",i.fbAfflatus="",i.fbQuery="",H();return}if(u==="fb-resonance"&&i.fbGroup==="zero"){i.fbResonanceOnly=!i.fbResonanceOnly,H();return}if(u==="apply-custom-char"){let m=z("#charCustomInput").value.split(/[/／]/).map(f=>f.trim());fi(m);return}if(u==="confirm-char-selection"){fi(Z.choices);return}if(u==="close-char-picker"){$a();return}if(u==="close-psy-picker"){ya();return}if(u==="close-modal"){Me();return}if(l.dataset.clearDraft){let m=l.dataset.clearDraft;fa(m),m==="mane"?Js():m==="flashback"&&as(),Q(w("Draft cleared.","已清空未提交草稿。"));return}if(u==="my-submissions"||l.dataset.progressBoard){await Go(l.dataset.progressBoard||i.mode);return}if(u==="refresh"){fe()&&i.dataSource==="offline"?(await Nt(),Je(),H(),Q(r("toastRefreshed"))):(await ot({keepOfflineOnFail:fe(),force:!0}),i.connected&&Q(r("toastRefreshed")));return}if(u==="refresh-mane-daily"){fe()&&i.dataSource==="offline"?(await Nt(),Je()):await Promise.all([ct("maneCore",{force:!0,silentRender:!0}),ct("maneDaily",{force:!0,silentRender:!0})]),H(),Q(r("toastRefreshed"));return}if(u==="switch-to-mane"||u==="switch-to-mane-submit"){Me(),i.mode="mane",i.manePage="scores";let m=ze("rerun");i.maneSection=m.length?"rerun":"new";let f=ze(i.maneSection);f.some(d=>d.id===i.maneMapId)||(i.maneMapId=f[0]?.id||""),H(),await la(),u==="switch-to-mane-submit"&&Js();return}if(u==="open-submit"||l.id==="submitBtn"){i.mode==="mane"?Js():as();return}if(l.id==="accountBtn"){i.user?nr(!1):vi();return}if(u==="open-login"){vi();return}if(u==="logout"){j&&await J(j.auth.signOut()),Me(),await Kt(null),Q(w("Signed out.","已退出登录。"));return}if(l.id==="adminCenterBtn"||u==="open-admin"){i.mode==="mane"?await ca("pending"):await Ft("pending");return}if(!i.isAdmin||!j)return;if(l.dataset.maneAdmin){await ca(l.dataset.maneAdmin);return}if(l.dataset.maneExport){Vo(l.dataset.maneExport);return}if(l.dataset.maneExportMaps){for(let m of l.closest("form").querySelectorAll('input[name="map"]'))m.checked=l.dataset.maneExportMaps==="all";return}if(u==="mane-maps-admin"){await Qs();return}if(l.dataset.maneProof||l.dataset.fbProof){await Uo(l);return}if(l.dataset.maneEdit){let m=E(),f=await J(j.from("mane_entries").select("*").eq("id",l.dataset.maneEdit).single()),d=await J(j.from("mane_maps").select("*").order("position")),b=Ve(f);ma(f.team,f.carry,b.psychubes,b.resonanceCodes),we(`
        <h2>${a(r("editRecordTitle",{},m))}</h2>
        <form id="maneEditForm" data-id="${a(f.id)}" data-revision="${a(f.updated_at)}" data-status="${a(f.status)}">
          ${tr(f,d,m)}
          <div class="form-actions">
            <button type="button" class="outline-btn" data-mane-admin="${a(f.status)}">${a(r("btnCancel",{},m))}</button>
            <button type="submit" class="copper-btn">${a(r("btnSaveChanges",{},m))}</button>
          </div>
        </form>`,!0);return}if(l.dataset.maneDecision){let m=E(),f=l.closest(".review-card"),{entry:d,revision:b,status:h}=f.dataset,$=l.dataset.maneDecision;if($==="rejected"){Bs(l,async g=>{if(!(await J(j.from("mane_entries").update({status:"rejected",review_note:g}).eq("id",d).eq("updated_at",b).select("id"))).length)throw new Error(w("Record was modified by another moderator. Refresh and retry.","该成绩已被其他管理员修改，请重新打开。",m));await it(p,"mane",h,w("Submission rejected.","投稿已拒绝。",m),{card:f})},m);return}if($==="removed"&&!window.confirm(w("Remove this approved record?","确定撤下这条鬃毛成绩？",m)))return;l.disabled=!0;try{if(!(await J(j.from("mane_entries").update({status:$}).eq("id",d).eq("updated_at",b).select("id"))).length)throw new Error(w("Record was modified by another moderator.","该成绩已被其他管理员修改，请重新打开。",m));await it(p,"mane",h,r("toastSaved",{},m),{card:f,changedRankings:!0})}finally{l.disabled=!1}return}if(u==="mane-reopen"){let{entry:m,revision:f}=l.closest(".review-card").dataset;await J(j.rpc("reopen_rejected_result",{p_board:"mane",p_id:m,p_updated_at:f})),await ca("pending"),Q(w("Reopened to pending queue.","已退回待审核。"));return}if(u==="mane-delete-rejected"){let m=l.closest(".review-card");if(!window.confirm(w("Delete this rejected record?","确定删除这条已拒绝的成绩？")))return;await J(j.rpc("mane_archive_rejected",{p_id:m.dataset.entry,p_updated_at:m.dataset.revision})),await ca("rejected"),Q(w("Rejected record deleted.","已删除该条拒绝记录。"));return}if(l.dataset.toggleManeMap){let m=l.dataset.active==="true";if(m&&!window.confirm(w("Hide this boss and its public board?","隐藏此地图及其公开榜单？")))return;try{await J(j.from("mane_maps").update({active:!m}).eq("id",l.dataset.toggleManeMap))}catch(f){throw f.code==="23503"?new Error(w("Replace this boss in the current three before hiding it.","请先在总分榜选图中替换这张地图，再隐藏它。")):f}await ot(),await Qs(),Q(r("toastSaved"));return}if(u==="fb-admin-open"){await Ft("pending");return}if(l.dataset.fbAdmin){await Ft(l.dataset.fbAdmin);return}if(u==="fb-versions-admin"){en();return}if(l.dataset.fbEditVersion!==void 0){Zo(l.dataset.fbEditVersion);return}if(l.dataset.fbReview){let m=E(),f=l.dataset.fbReview==="approved",d=l.closest(".review-card");if(!f){Bs(l,async b=>{await J(j.rpc("review_submission",{p_submission_id:l.dataset.id,p_decision:"rejected",p_note:b})),await it(p,"flashback","pending",w("Submission rejected.","投稿已拒绝。",m),{card:d})},m);return}l.disabled=!0;try{await J(j.rpc("review_submission",{p_submission_id:l.dataset.id,p_decision:l.dataset.fbReview,p_note:""})),await it(p,"flashback","pending",w("Submission approved.","审核通过。",m),{card:d,changedRankings:!0})}finally{l.disabled=!1}return}if(l.dataset.fbReopen){await J(j.rpc("reopen_rejected_result",{p_board:"flashback",p_id:l.dataset.fbReopen})),await Ft("pending"),Q(w("Reopened to pending queue.","已退回待审核。"));return}if(l.dataset.fbRemove){let m=window.prompt(w("Enter removal reason (2–200 chars):","请输入移除原因（2–200 字）："));if(m===null)return;let f=m.trim();if(f.length<2||f.length>200)return Q(w("Reason must be 2–200 characters.","移除原因须为 2–200 字。"));if(!window.confirm(w("Remove this approved record and recalculate honors?","确认移除这条已通过成绩并重算荣誉？")))return;await J(j.rpc("remove_submission",{p_submission_id:l.dataset.fbRemove,p_reason:f})),await it(p,"flashback","approved",w("Record removed.","成绩已移除。"),{card:l.closest(".review-card"),changedRankings:!0});return}if(l.dataset.fbEdit){let m=E(),f=l.dataset.fbEdit,d=l.dataset.tab||"pending",b=await J(j.from("submissions").select("*,profiles(display_name)").eq("id",f).single()),h=Ve(b);ma(b.team,b.carry_name,h.psychubes,h.resonanceCodes);let $=i.fbVersions.map(g=>`<optgroup label="${a(Ee(g,m))}">${Le(g.id).map(v=>`<option value="${a(v.id)}"${v.id===b.stage_id?" selected":""}>${a(Re(v,m))}</option>`).join("")}</optgroup>`).join("");we(`
        <h2>${a(r("editRecordTitle",{},m))}</h2>
        <form id="fbEditForm" data-id="${a(f)}" data-tab="${a(d)}">
          <div class="form-grid">
            <div class="field"><label for="feStage">${a(r("fieldStage",{},m))}</label><select id="feStage" name="stage" required>${$}</select></div>
            <div class="field"><label for="feGroup">${a(r("fieldDivision",{},m))}</label><select id="feGroup" name="group">${Te(Object.entries(_t(m)),b.group_code)}</select></div>
          </div>
          <div class="form-grid">
            <div class="field"><label for="feName">${a(r("fieldPlayerName",{},m))}</label><input id="feName" name="name" value="${a(b.credited_player||"")}" placeholder="${a(b.profiles?.display_name||"")}" minlength="2" maxlength="80" ${b.source_history_id?"required":""} /></div>
            <div class="field"><label for="feRounds">${a(r("fieldRounds",{},m))}</label><select id="feRounds" name="rounds">${Array.from({length:7},(g,v)=>`<option value="${v}"${b.rounds===v?" selected":""}>${a(r("roundsFull",{n:v},m))}</option>`).join("")}</select></div>
          </div>
          ${sr(b.group_code,b.resonance_ten,m)}
          ${cn(m)}
          <div class="field"><label for="feUrl">${a(r("fieldRelatedUrl",{},m))}</label><input id="feUrl" name="url" type="url" maxlength="2048" placeholder="${a(r("fieldRelatedUrlPlaceholder",{},m))}" value="${a(b.related_url||"")}" /></div>
          <div class="form-actions">
            <button type="button" class="outline-btn" data-fb-admin="${a(d)}">${a(r("btnCancel",{},m))}</button>
            <button type="submit" class="copper-btn">${a(r("btnSaveChanges",{},m))}</button>
          </div>
        </form>`,!0);return}if(l.dataset.fbArchive){let m=E(),f=Kr[l.dataset.fbArchive];if(!f)return;let d=N(m)?f.en:f.zh;if(!window.confirm(w(`Delete ${d}? This removes it from public boards and stats.`,`删除${d}？删除后会从列表与统计中撤下。`,m)))return;if(await J(j.rpc(f.rpc,{[f.arg]:l.dataset.id})),l.dataset.fbArchive==="fb-archive-record"){await it(p,"flashback",l.dataset.tab||"pending",w("Deleted.","已删除。",m),{card:l.closest(".review-card"),changedRankings:l.dataset.tab==="approved"});return}await ot(),l.dataset.fbArchive==="fb-archive-version"?en():await Ft(l.dataset.fbArchive==="fb-archive-history"?"historical":l.dataset.tab||"pending",l.dataset.stage||""),Q(w("Deleted.","已删除。",m))}}catch(u){Q(u.message||w("Operation failed. Please try again.","操作未完成，请重试。"))}});document.addEventListener("change",e=>{let t=e.target;if(t.dataset.maneDaily)i.maneDaily[t.dataset.maneDaily]=t.value,H();else if(t.id==="maneCarrySelect")i.maneCarry=t.value,H();else if(t.id==="fbVersionSelect")i.fbVersionId=t.value,i.fbStageId=Le(i.fbVersionId)[0]?.id||"",i.fbCarry="",H();else if(t.id==="fbCarrySelect")i.fbCarry=t.value,H();else if(t.id==="fbFormVersion"){let n=z("#fbFormStage");if(n){n.innerHTML=zo(t.value);let o=Number(t.form?.dataset.ocrStageNumber),c=Le(t.value).find(l=>l.stage_no===o);c&&(n.value=c.id)}}else if(t.id==="fbFormGroup"||t.id==="feGroup"){let n=t.form?.querySelector(".resonance-choice"),o=n?.querySelector('input[name="resonanceTen"]'),c=t.value==="zero";n&&(n.hidden=!c),o&&(o.disabled=!c,c||(o.checked=!1))}let s=t.closest?.("#maneSubmitForm, #fbSubmitForm");s&&t.type!=="file"&&ba(s)});function ss(e,t,s){let n=window.scrollX,o=window.scrollY;e==="maneSearchInput"?i.maneQuery=t:i.fbQuery=t,H();let c=document.getElementById(e);if(c){try{c.focus({preventScroll:!0})}catch{c.focus()}try{c.setSelectionRange(s,s)}catch{}}(window.scrollX!==n||window.scrollY!==o)&&window.scrollTo(n,o)}document.addEventListener("input",e=>{let t=e.target;if(t.id==="maneSearchInput"){if(e.isComposing||i.maneQuery===t.value)return;ss("maneSearchInput",t.value,t.selectionStart)}else if(t.id==="fbSearchInput"){if(e.isComposing||i.fbQuery===t.value)return;ss("fbSearchInput",t.value,t.selectionStart)}else if(t.dataset?.resSlot!==void 0){I.resonanceCodes[Number(t.dataset.resSlot)]=t.value;let s=t.closest?.("#maneSubmitForm, #fbSubmitForm");s&&ba(s)}else if(t.id==="charPickerSearch")!e.isComposing&&Z.query!==t.value&&(Z.query=t.value,ha());else if(t.id==="psyPickerSearch")!e.isComposing&&te.query!==t.value&&(te.query=t.value,ga());else{let s=t.closest?.("#maneSubmitForm, #fbSubmitForm");s&&t.type!=="file"&&ba(s)}});document.addEventListener("compositionend",e=>{let t=e.target;t.id==="charPickerSearch"&&Z.query!==t.value?(Z.query=t.value,ha()):t.id==="psyPickerSearch"&&te.query!==t.value?(te.query=t.value,ga()):t.id==="maneSearchInput"&&i.maneQuery!==t.value?ss("maneSearchInput",t.value,t.selectionStart):t.id==="fbSearchInput"&&i.fbQuery!==t.value&&ss("fbSearchInput",t.value,t.selectionStart)});document.addEventListener("submit",async e=>{let t=e.target,s=t.closest(".modal-box");if(!t.id)return;e.preventDefault();let n=t.querySelector('[type="submit"]');if(!n?.disabled){n&&(n.disabled=!0);try{if(t.id==="maneSubmitForm")await No(t);else if(t.id==="maneExportForm")await Wo(t);else if(t.id==="maneEditForm"&&i.isAdmin&&j){let o=ar(new FormData(t),{forEdit:!0}),c;try{c=await J(j.from("mane_entries").update(o).eq("id",t.dataset.id).eq("updated_at",t.dataset.revision).select("id"))}catch(l){throw Ja(l)?new Error(w("Database has not enabled Psychube/Resonance columns yet.","线上数据库尚未添加心相/共鸣码存储列，请先运行配套迁移 SQL。")):l}if(!c.length)throw new Error(w("Record was updated by another moderator.","成绩已被其他管理员更新，请重新打开。"));await it(s,"mane",t.dataset.status,r("toastSaved"),{changedRankings:t.dataset.status==="approved"})}else if(t.id==="maneTotalMapsForm"&&i.isAdmin&&j)await Yo(t);else if(t.id==="maneMapForm"&&i.isAdmin&&j){let o=new FormData(t);await J(j.from("mane_maps").insert({name:String(o.get("name")).trim(),edition:String(o.get("edition")).trim(),section:String(o.get("section")),position:Number(o.get("position"))})),await ot(),await Qs(),Q(r("toastSaved"))}else if(t.id==="fbGuestForm"){let o=String(new FormData(t).get("name")||"").trim();if(o.length<2||o.length>24)throw new Error(r("errPlayerRequired"));qa=!0,await Gt();let c=i.user;c||(c=(await J(j.auth.signInAnonymously())).user),await J(j.from("profiles").upsert({id:c.id,display_name:o},{onConflict:"id"})),await Kt(),qa=!1,as()}else if(t.id==="profileForm"){let o=String(new FormData(t).get("name")||"").trim();if(!i.user||o.length<2||o.length>24)throw new Error(r("errPlayerRequired"));await J(j.from("profiles").upsert({id:i.user.id,display_name:o},{onConflict:"id"})),await Kt(),Me(),t.dataset.forFb==="true"?as():Q(r("toastSaved"))}else if(t.id==="fbSubmitForm")await Oo(t);else if(t.id==="fbEditForm"&&i.isAdmin&&j){let o=new FormData(t),c=rn(),l=Sa(o.get("url"))||null;await J(j.rpc("edit_submission",{p_id:t.dataset.id,p_stage_id:o.get("stage"),p_group:o.get("group"),p_team:c.team,p_carry:c.carry,p_rounds:Number(o.get("rounds")),p_credited_player:o.get("name"),p_related_url:l,p_resonance_ten:o.get("group")==="zero"&&o.has("resonanceTen")}));try{await J(j.rpc("update_submission_builds",{p_id:t.dataset.id,p_team_psychubes:c.hasPsychubes?c.psychubes:null,p_team_resonance_codes:c.hasResonance?c.resonanceCodes:null}))}catch(p){if(Ja(p)||/update_submission_builds|PGRST202/i.test(`${p?.code||""} ${p?.message||""}`)){if(c.hasAny)throw new Error(w("Core record saved, but Psychube/Resonance DB migration is not installed yet.","基础成绩已保存，但线上数据库尚未运行心相迁移 SQL。"))}else throw p}await it(s,"flashback",t.dataset.tab,r("toastSaved"),{changedRankings:t.dataset.tab==="approved"})}else if(t.id==="fbVersionForm"&&i.isAdmin&&j){let o=new FormData(t),c=String(o.get("code")||"").trim(),l=String(o.get("label")||"").trim(),p=[1,2,3].map(m=>String(o.get(`stage${m}`)||"").trim());if(!c||!l||p.some(m=>!m))throw new Error(w("Please fill in cycle code, label, and all 3 stages.","请填写完整版本与三个关卡名称。"));let u=await J(j.rpc("save_version",{p_version_id:t.dataset.id||null,p_code:c,p_label:l,p_stage_names:p,p_challenges:[1,2,3].map(m=>o.get(`repeat${m}`)||null)}));i.fbVersionId=u,i.fbStageId="",await ot(),en(),Q(r("toastSaved"))}else if(t.id==="adminLoginForm"){let o=String(new FormData(t).get("email")||"").trim();await Gt(),await J(j.auth.signInWithOtp({email:o,options:{emailRedirectTo:new URL("./",location.href).href}})),Me(),Q(w("Magic sign-in link sent. Open it in this browser to sign in.","登录邮件已发送，请在同一浏览器查收并打开链接。"))}}catch(o){Q(o.message||w("Operation failed. Please try again.","操作失败，请重试。"))}finally{qa=!1,n?.isConnected&&(n.disabled=!1)}}});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!e.isComposing){i.glossaryOpen?dt():z("#proofLightboxOverlay")?ts():Z.open?$a():te.open?ya():Me();return}if((e.key==="Enter"||e.key===" ")&&!e.isComposing){let t=e.target?.closest?.('[role="button"][data-open-char], [role="button"][data-open-psy], [role="button"][data-open-player]');t&&(e.preventDefault(),t.click())}});var cr="";document.addEventListener("pointerdown",e=>{cr=e.target?.id||""});document.addEventListener("click",e=>{let t=e.target?.id;if(!(!t||t!==cr)){if(t==="charPickerOverlay")$a();else if(t==="psyPickerOverlay")ya();else if(t==="modalOverlay"){if(z("#modalOverlay form"))return;Me()}}});window.addEventListener("hashchange",()=>{Ni(),H(),la()});async function Jo(){let e=fs();Ni();try{await qs(e)}catch(n){console.warn("Language pack load failed:",n)}let t=window.LEADERBOARD_CONFIG;if(!fe()&&!!(t?.supabaseUrl&&t?.supabaseAnonKey)){i.dataSource="live";let n=po();i.loading=!n,H(),await ji({silent:!0,force:!0}),(ro()||oo())&&Gt().then(()=>Kt()).catch(()=>{})}else await Nt(),Je(),H()}Jo();})();
