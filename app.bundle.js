(()=>{var mn="r1999-lang",wa=null;function Qe(e){let t=String(e??"").trim().toLowerCase();return t?t==="zh"||t.startsWith("zh-")||t==="cn"||t==="zh_cn"?"zh":t==="en"||t.startsWith("en-")?"en":null:null}function fn(e){if(!(typeof document>"u"))try{document.documentElement&&(document.documentElement.lang=e==="zh"?"zh-CN":"en"),document.body&&(document.body.dataset.lang=e)}catch{}}function sr(){if(typeof location>"u")return null;try{let e=new URLSearchParams(location.search||""),t=Qe(e.get("lang"));if(t)return t}catch{}return null}function nr(){if(typeof window>"u")return null;try{return Qe(window.localStorage?.getItem(mn))}catch{return null}}function ir(){if(typeof navigator>"u")return null;let e=Array.isArray(navigator.languages)&&navigator.languages.length?navigator.languages:[navigator.language];for(let t of e){let a=Qe(t);if(a)return a}return null}function un(e){return String(e??"").trim().toLowerCase()==="auto"?ir()||"zh":Qe(e)}function cs(){let e=sr(),t=nr(),a=typeof document<"u"?un(document.documentElement?.dataset?.defaultLang):null,n=un(globalThis.LEADERBOARD_CONFIG?.defaultLang),o=e||t||a||n||"zh";return wa=o,fn(o),o}function E(){return wa||cs()}function bn(e){let t=Qe(e)||"zh";if(wa=t,typeof window<"u")try{window.localStorage?.setItem(mn,t)}catch{}return fn(t),t}function N(e=E()){return(Qe(e)||E())==="en"}var os={en:{brandTitleMane:"Mane's Bulletin · Global Archive",brandTitleFb:"Focused Flashback · Speedrun Archive",brandSub:"REVERSE: 1999 · COMMUNITY LEADERBOARD",statusSyncing:"Syncing Archive…",emptyTitleLoading:"Syncing live leaderboard…",offlineSyncFail:"Unable to reach live archive. Check network or retry.",btnSyncLive:"Sync Live",langToggleAria:"Switch language between English and Chinese"},zh:{brandTitleMane:"鬃毛邮报 · 调查总榜",brandTitleFb:"焦点闪回 · 纪录档案",brandSub:"REVERSE: 1999 · COMMUNITY ARCHIVE",statusSyncing:"同步档案库…",emptyTitleLoading:"正在同步最新榜单数据…",offlineSyncFail:"实时数据库暂时无法连接，请检查网络或点击同步。",btnSyncLive:"同步在线库",langToggleAria:"切换中英文界面"}},Sa={en:{...os.en},zh:{...os.zh}};function gn(e,t){let a=Qe(e);!a||!t||typeof t!="object"||Object.assign(Sa[a],t)}function r(e,t={},a=E()){let n=Qe(a)||E();if(n==="en"&&t&&typeof t=="object"){if((e==="roundsFull"||e==="turnsUnit")&&t.n!==void 0&&Number(t.n)===1)return"1 Round";if(e==="countUnit"&&t.n!==void 0&&Number(t.n)===1)return"1 entry";if(e==="rowResCodesCount"&&t.n!==void 0&&Number(t.n)===1)return"1 Res Code";if(e==="totalsBreakdownSummary"&&t.count!==void 0&&Number(t.count)===1)return"1 boss tallied";if(e==="dailyCountFoot"&&t.n!==void 0&&Number(t.n)===1)return`1 approved record on ${t.date??"{date}"}`;if(e==="playersExpandRecords"&&t.n!==void 0&&Number(t.n)===1)return"View 1 held record ▾";if(e==="posterCopyAllRes"&&t.n!==void 0&&Number(t.n)===1)return"Copy Resonance Code (1)";if(e==="posterCopiedAllRes"&&t.n!==void 0&&Number(t.n)===1)return"Copied 1 Resonance Code."}let o=Sa[n]?.[e]??os[n]?.[e]??Sa.zh?.[e]??Sa.en?.[e]??e;return typeof o!="string"||!t||typeof t!="object"?o:o.replace(/\{([a-zA-Z0-9_]+)\}/g,(c,l)=>t[l]!==void 0&&t[l]!==null?String(t[l]):c)}function _e(e,t=E()){return N(t)?Number(e)===1?"1 Round":`${e} Rounds`:`${e} 回合`}function ie(e,t=E()){return N(t)?Number(e)===1?"1 entry":`${e} entries`:`${e} 条`}function hn(e,t=E()){return N(t)?Number(e)===1?"1 boss":`${e} bosses`:`${e} 图`}var _a=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function ds(e){if(!e)return null;let t=e instanceof Date?e:new Date(e);return Number.isNaN(t.getTime())?null:t}function Xe(e){return String(e).padStart(2,"0")}function de(e,t=E()){if(e==null||e==="")return"—";let a=N(t)?"en-US":"zh-CN";if(typeof e=="bigint")return e.toLocaleString(a);let n=String(e).replace(/,/g,"").trim();if(!n)return"—";if(/^-?\d+$/.test(n))try{return BigInt(n).toLocaleString(a)}catch{return Number(n).toLocaleString(a)}let o=Number(n);return Number.isFinite(o)?o.toLocaleString(a):n}function ct(e,t=E()){if(e==null||e==="")return"—";let a=Number(typeof e=="bigint"?e:String(e).replace(/,/g,"").trim());if(!Number.isFinite(a))return"—";let n=Math.abs(a),o=(c,l)=>c.toFixed(l).replace(/\.0+$/,"").replace(/(\.\d*[1-9])0+$/,"$1");return N(t)?n>=1e9?`${o(a/1e9,2)}B`:n>=1e6?`${o(a/1e6,n>=1e7?1:2)}M`:n>=1e3?`${o(a/1e3,n>=1e5?0:1)}K`:de(a,"en"):n>=1e8?`${o(a/1e8,2)}亿`:n>=1e4?`${o(a/1e4,n>=1e6?0:1)}万`:de(a,"zh")}function Ue(e,t=E()){let a=ds(e);if(!a)return"—";let n=a.getFullYear(),o=a.getMonth(),c=a.getDate(),l=Xe(a.getHours()),p=Xe(a.getMinutes());return N(t)?`${_a[o]} ${c}, ${n}, ${l}:${p}`:`${n}-${Xe(o+1)}-${Xe(c)} ${l}:${p}`}function ps(e,t=E()){let a=ds(e);if(!a)return"—";let n=a.getMonth(),o=a.getDate();return N(t)?`${_a[n]} ${o}`:`${Xe(n+1)}/${Xe(o)}`}function us(e,t=E()){let a=ds(e);if(!a)return"—";let n=a.getMonth(),o=a.getDate(),c=Xe(a.getHours()),l=Xe(a.getMinutes());return N(t)?`${_a[n]} ${o}, ${c}:${l}`:`${n+1}月${o}日 ${c}:${l}`}function ae(e,t=E()){let a=String(e??"").trim().toLowerCase();return N(t)?a==="zero"||a==="p0"?"All P0":a==="max"||a==="p5"?"Max Portray (P5)":a==="all"||a===""?"All Divisions":String(e??""):a==="zero"||a==="p0"?"全 0 塑造":a==="max"||a==="p5"?"全满塑造":a==="all"||a===""?"全部塑造":String(e??"")}function Ee(e,t=E()){let a=String(e??"").trim().toLowerCase();return N(t)?a==="zero"||a==="p0"?"P0":a==="max"||a==="p5"?"P5":a==="all"||a===""?"All":String(e??""):a==="zero"||a==="p0"?"全0塑":a==="max"||a==="p5"?"满塑":a==="all"||a===""?"全部":String(e??"")}function be(e,t=E()){let a=String(e??"").trim().toLowerCase();return N(t)?a==="new"||a==="collector"?"Collector's Edition":a==="rerun"||a==="gallery"?"Anomaly Gallery":a==="all"||a===""?"All Editions":String(e??""):a==="new"||a==="collector"?"鉴藏者特版":a==="rerun"||a==="gallery"?"怪相档案":a==="all"||a===""?"全部分区":String(e??"")}function De(e,t=E()){let a=String(e??"").trim().toLowerCase(),n={beast:{en:"Beast",zh:"兽"},plant:{en:"Plant",zh:"木"},star:{en:"Star",zh:"星"},mineral:{en:"Mineral",zh:"岩"},spirit:{en:"Spirit",zh:"灵"},intellect:{en:"Intellect",zh:"智"},mineral_star:{en:"Mineral / Star",zh:"岩/星"},unknown:{en:"Arcanist",zh:"秘"}},o=n[a]||n.unknown;return N(t)?o.en:o.zh}function ms(e,t=E()){let a=String(e??"").trim().toLowerCase(),o={pending:{en:"Pending",zh:"待审核"},approved:{en:"Approved",zh:"已通过"},rejected:{en:"Rejected",zh:"已拒绝"},removed:{en:"Removed",zh:"已移除"},historical:{en:"Historical",zh:"历史档案"}}[a];return o?N(t)?o.en:o.zh:String(e??"")}function ls(e){return String(e??"").replace(/(\d{1,2})\/(\d{1,2})/g,(t,a,n)=>{let o=Number(a)-1,c=Number(n);return o>=0&&o<12&&c>=1&&c<=31?`${_a[o]} ${c}`:`${a}/${n}`}).replace(/[–—-]/g," – ").replace(/\s{2,}/g," ").trim()}function Te(e,t=E()){if(!e)return N(t)?"Focused Flashback":"焦点闪回";let a=typeof e=="string"?e:String(e.label||e.code||""),n=typeof e=="object"?String(e.code||""):"";if(!N(t))return a||n;let o=a.match(/([0-9]+\.[0-9]+|S\d+)?\s*[·.\-]?\s*第\s*(\d+)\s*期\s*(?:[（(]([^）)]+)[）)])?/i);if(o){let l=o[1]||n,p=o[2],u=o[3]?` (${ls(o[3])})`:"";return`${l?`v${l.replace(/^v/i,"")} · `:""}Cycle ${p}${u}`}let c=a.replace(/第\s*(\d+)\s*期/g,"Cycle $1").replace(/焦点闪回/g,"Focused Flashback").replace(/（/g," (").replace(/）/g,")").replace(/(\d{1,2}\/\d{1,2}\s*[–—-]\s*\d{1,2}\/\d{1,2})/g,l=>ls(l)).replace(/\s+/g," ").trim();return/[\u4e00-\u9fff]/.test(c)?n?`v${n.replace(/^v/i,"")} · Focused Flashback`:"Focused Flashback":c||(n?`v${n.replace(/^v/i,"")}`:"Focused Flashback")}var rr=[["额外行动","Extra Action"],["马头鱼尾兽","Hippocampus"],["卡律布狄斯","Charybdis"],["野生斯库拉","Wild Scylla"],["斯库拉","Scylla"],["金毛羊","Golden-Fleeced Ram"],["日熄蝙蝠","Eclipse Bat"],["洞知","Pursuit"],["余辉","Lingering Glow"],["术具","Conduit"],["仪式","Ultimate"],["电能","Dynamo"],["薪血","Bloodtithe"],["启示","Inspiration"],["升阶","Rank Up"],["位移","Shift"],["燃烧","Burn"],["中毒","Poison"],["石化","Petrify"],["第一关","Stage 1"],["第二关","Stage 2"],["第三关","Stage 3"],["第1关","Stage 1"],["第2关","Stage 2"],["第3关","Stage 3"]],or={"Ⅰ":"I","Ⅱ":"II","Ⅲ":"III","Ⅳ":"IV","Ⅴ":"V","Ⅵ":"VI"};function wt(e,t=E()){let a=String(e??"").trim(),n=a.replace(/^(?:Stage\s*\d+|第[一二三四五六\d]+关|[ⅠⅡⅢⅣⅤⅥⅦⅧⅨⅩ]+|\d+)\s*[·．.\-]\s*/i,"").trim()||a;return N(t)?Le(n,"en").replace(/^(?:Stage\s*\d+|[IVX]+)\s*·\s*/i,"").trim():n}function Le(e,t=E()){let a=typeof e=="string"?e:String(e?.name??""),n=typeof e=="object"&&e!==null?Number(e.stage_no||e.stageNo||0):0;if(!N(t))return a||(n?`第 ${n} 关`:"");let o=a.normalize("NFKC").trim();if(!o)return n?`Stage ${n}`:"";o=o.replace(/[ⅠⅡⅢⅣⅤⅥ]/g,c=>or[c]||c),o=o.replace(/[／/]/g," / ");for(let[c,l]of rr)o.includes(c)&&(o=o.split(c).join(l));return o=o.replace(/\s*\/\s*/g," / ").replace(/\s*·\s*/g," · ").replace(/\s{2,}/g," ").trim(),/[\u4e00-\u9fff]/.test(o)?n===1?"I · Pursuit / Extra Action":n===2?"II · Lingering Glow / Ultimate":n===3?"III · Conduit / Ultimate":n?`Stage ${n}`:o.replace(/[\u4e00-\u9fff]+/g,"").trim()||"Flashback Stage":o}function fs(e=globalThis.LEADERBOARD_CONFIG?.issueMeta,t=E()){let a=e||{version:"4.2",title:"荒野或仙境",titleEn:"The Waters and the Wild",period:"12/10 – 01/21",periodEn:"Dec 10 – Jan 21"},n=String(a.version||"4.2");if(N(t)){let l=a.titleEn||"The Waters and the Wild",p=a.periodEn||ls(a.period||"12/10 – 01/21");return{version:n,title:l,period:p,fullLabel:`v${n.replace(/^v/i,"")} · ${l} (${p})`}}let o=a.title||"荒野或仙境",c=a.period||"12/10 – 01/21";return{version:n,title:o,period:c,fullLabel:`${n} · ${o}（${c}）`}}var ge={beast:{label:"兽",en:"BEAST",enLabel:"Beast",color:"#e59a8d",ribbon:"#8f3430",border:"#c45c52",icon:"./assets/uttu/aff_beast.png"},plant:{label:"木",en:"PLANT",enLabel:"Plant",color:"#a9d4b0",ribbon:"#476e50",border:"#6fa07a",icon:"./assets/uttu/aff_plant.png"},star:{label:"星",en:"STAR",enLabel:"Star",color:"#a3c8e6",ribbon:"#3f5f7c",border:"#6892b8",icon:"./assets/uttu/aff_star.png"},mineral:{label:"岩",en:"MINERAL",enLabel:"Mineral",color:"#e4c48a",ribbon:"#7f5e35",border:"#b88f54",icon:"./assets/uttu/aff_mineral.png"},spirit:{label:"灵",en:"SPIRIT",enLabel:"Spirit",color:"#cbb2e8",ribbon:"#61487c",border:"#9474b8",icon:"./assets/uttu/aff_spirit.png"},intellect:{label:"智",en:"INTELLECT",enLabel:"Intellect",color:"#ebd083",ribbon:"#7b6832",border:"#bfa14b",icon:"./assets/uttu/aff_intellect.png"},mineral_star:{label:"岩/星",en:"MINERAL·STAR",enLabel:"Mineral / Star",color:"#d4c8b8",ribbon:"#5d6370",border:"#9ab0c8",icon:"./assets/uttu/aff_mineral_star.png"},unknown:{label:"秘",en:"ARCANIST",enLabel:"Arcanist",color:"#d8c5ae",ribbon:"#514136",border:"#8a6f59",icon:""}},ys=new Map([["槲寄生",{id:10001,aff:"plant",star:6,en:"Druvis III"}],["红弩箭",{id:10002,aff:"star",star:6,en:"Lilya"}],["尼克·波顿",{id:10003,aff:"beast",star:4,en:"Nick Bottom"}],["小春雀儿",{id:10004,aff:"plant",star:4,en:"Eagle"}],["未锈铠",{id:10005,aff:"spirit",star:6,en:"A Knight"}],["苏芙比",{id:10006,aff:"plant",star:6,en:"Sotheby"}],["X",{id:10007,aff:"intellect",star:5,en:"X"}],["玛丽莲",{id:10008,aff:"beast",star:5,en:"Sweetheart"}],["弄臣",{id:10009,aff:"star",star:3,en:"The Fool"}],["冬",{id:10010,aff:"plant",star:4,en:"Зима"}],["芭妮芭妮",{id:10011,aff:"beast",star:4,en:"Bunny Bunny"}],["狼群",{id:10012,aff:"beast",star:4,en:"Pavia"}],["婴儿蓝",{id:10013,aff:"star",star:5,en:"Baby Blue"}],["夏利",{id:10014,aff:"star",star:5,en:"Charlie"}],["雾行者",{id:10015,aff:"star",star:4,en:"Oliver Fog"}],["柏林以东",{id:10016,aff:"plant",star:5,en:"Bkornblume"}],["帕米埃",{id:10017,aff:"beast",star:5,en:"Dikke"}],["十四行诗",{id:10018,aff:"mineral",star:5,en:"Sonetto"}],["气球派对",{id:10019,aff:"mineral",star:5,en:"Balloon Party"}],["星锑",{id:10020,aff:"star",star:6,en:"Regulus"}],["红斗篷",{id:10021,aff:"mineral",star:4,en:"Mondlicht"}],["无线电小姐",{id:10022,aff:"spirit",star:2,en:"Ms. Radio"}],["APPLe",{id:10023,aff:"star",star:4,en:"APPLe"}],["拉拉泉",{id:10025,aff:"plant",star:3,en:"La Source"}],["铅玻璃",{id:10026,aff:"mineral",star:4,en:"Cristallo"}],["百夫长",{id:10027,aff:"beast",star:6,en:"Centurion"}],["TTT",{id:10028,aff:"star",star:4,en:"TTT"}],["星之眼",{id:10029,aff:"star",star:3,en:"aliEn T"}],["莉拉妮",{id:10030,aff:"beast",star:3,en:"Leilani"}],["约翰·提托",{id:10031,aff:"intellect",star:3,en:"John Titor"}],["讣告人",{id:10032,aff:"mineral",star:5,en:"Necrologist"}],["五色月",{id:10033,aff:"plant",star:5,en:"Satsuki"}],["泥鯭的士",{id:10034,aff:"plant",star:6,en:"An-an Lee"}],["丽莎&路易斯",{id:10035,aff:"spirit",star:3,en:"Twins Sleep"}],["玛蒂尔达",{id:10036,aff:"star",star:5,en:"Matilda"}],["爱宠",{id:10037,aff:"plant",star:4,en:"Rabies"}],["坦南特",{id:10038,aff:"beast",star:5,en:"Tennant"}],["莫桑女士",{id:10039,aff:"mineral",star:4,en:"Ms. Moissan"}],["贝蒂",{id:10040,aff:"mineral",star:3,en:"Bette"}],["吵闹鬼",{id:10041,aff:"spirit",star:4,en:"Poltergeist"}],["兔毛手袋",{id:10042,aff:"beast",star:6,en:"Medicine Pocket"}],["远旅",{id:10043,aff:"star",star:6,en:"Voyager"}],["喀嚓喀嚓",{id:10044,aff:"spirit",star:5,en:"Click"}],["哒哒达利",{id:10045,aff:"beast",star:3,en:"Darley Clatter"}],["温妮弗雷德",{id:10046,aff:"mineral",star:6,en:"Eternity"}],["新巴别塔",{id:10047,aff:"mineral",star:6,en:"Ms. NewBabel"}],["牙仙",{id:10048,aff:"star",star:6,en:"Tooth Fairy"}],["洋葱头",{id:10049,aff:"mineral",star:3,en:"ONiON"}],["斯普特尼克",{id:10050,aff:"star",star:3,en:"Sputnik"}],["洁西卡",{id:10051,aff:"plant",star:6,en:"Jessica"}],["小梅斯梅尔",{id:10052,aff:"intellect",star:4,en:"Mesmer Jr."}],["埃里克",{id:10053,aff:"star",star:4,en:"Erick"}],["门",{id:10054,aff:"intellect",star:2,en:"Door"}],["金蜜儿",{id:10055,aff:"star",star:5,en:"Blonney"}],["恐怖通",{id:10056,aff:"mineral",star:5,en:"Horropedia"}],["梅兰妮",{id:10057,aff:"beast",star:6,en:"Melania"}],["皮克勒斯",{id:10058,aff:"mineral",star:6,en:"Pickles"}],["挖掘艺术",{id:10059,aff:"plant",star:5,en:"Diggers"}],["37",{id:10060,aff:"star",star:6,en:"37"}],["伽菈波那",{id:10061,aff:"mineral",star:6,en:"Kaalaa Baunaa"}],["坎吉拉",{id:10062,aff:"plant",star:5,en:"Kanjira"}],["鬃毛沙砾",{id:10063,aff:"beast",star:6,en:"Shamane"}],["6",{id:10064,aff:"intellect",star:6,en:"6"}],["可燃点",{id:10065,aff:"beast",star:6,en:"Spathodea"}],["和平乌鲁",{id:10066,aff:"mineral",star:5,en:"Ulu"}],["爱兹拉",{id:10067,aff:"star",star:6,en:"Ezra"}],["沙丝绒",{id:10068,aff:"beast",star:5,en:"Desert Flannel"}],["曲娘",{id:10069,aff:"mineral",star:6,en:"Jiu Niangzi"}],["小叶尼塞",{id:10070,aff:"star",star:5,en:"Yenisei"}],["葛天",{id:10071,aff:"beast",star:6,en:"Getian"}],["伊索尔德",{id:10072,aff:"spirit",star:6,en:"Isolde"}],["马库斯",{id:10073,aff:"plant",star:6,en:"Marcus"}],["维拉",{id:10074,aff:"plant",star:6,en:"Vila"}],["阿夫西维",{id:10075,aff:"plant",star:5,en:"Avgust"}],["北方哨歌",{id:10076,aff:"star",star:6,en:"Windsong"}],["塞梅尔维斯",{id:10077,aff:"mineral",star:6,en:"Semmelweis"}],["露西",{id:10078,aff:"intellect",star:6,en:"Lucy"}],["罗蕾莱",{id:10079,aff:"star",star:5,en:"Lorelei"}],["卡卡尼亚",{id:10080,aff:"plant",star:6,en:"Kakania"}],["J",{id:10081,aff:"beast",star:6,en:"J"}],["先驱者",{id:10082,aff:"spirit",star:3,en:"Pioneer"}],["环状水星",{id:10083,aff:"spirit",star:6,en:"Mercuria"}],["蓝手帕",{id:10084,aff:"spirit",star:6,en:"Tuesday"}],["数羊羔",{id:10085,aff:"spirit",star:5,en:"Barbara"}],["阿尔古斯",{id:10086,aff:"plant",star:6,en:"Argus"}],["天使娜娜",{id:10087,aff:"beast",star:6,en:"Anjo Nala"}],["邓肯先生",{id:10088,aff:"beast",star:5,en:"Mr. Duncan"}],["白朗姆",{id:10089,aff:"intellect",star:4,en:"White Rum"}],["洛佩拉",{id:10090,aff:"beast",star:6,en:"Lopera"}],["笃笃骨",{id:10091,aff:"plant",star:6,en:"Willow"}],["纸信圈儿",{id:10092,aff:"star",star:6,en:"Flutterpage"}],["宽檐帽",{id:10093,aff:"mineral",star:5,en:"Brimley"}],["芭卡洛儿",{id:10094,aff:"star",star:6,en:"Barcarola"}],["图图石子",{id:10095,aff:"mineral",star:6,en:"Fatutu"}],["梁月",{id:10096,aff:"star",star:6,en:"Liang Yue"}],["空脑袋",{id:10097,aff:"plant",star:5,en:"Loggerhead"}],["菲林士多",{id:10098,aff:"plant",star:6,en:"Noire"}],["虚构集",{id:10099,aff:"mineral",star:6,en:"Recoleta"}],["阿莱夫",{id:10100,aff:"intellect",star:6,en:"Aleph"}],["冷周六",{id:10101,aff:"plant",star:6,en:"Hissabeth"}],["命名日",{id:10102,aff:"mineral",star:5,en:"Name Day"}],["库珀花环",{id:10103,aff:"star",star:6,en:"Kiperina"}],["诺谛卡",{id:10104,aff:"spirit",star:6,en:"Nautika"}],["乌尔里希",{id:10105,aff:"intellect",star:6,en:"Ulrich"}],["嚼嚼松果",{id:10106,aff:"plant",star:5,en:"Buddy Fairchild"}],["莫莉德尔",{id:10107,aff:"beast",star:6,en:"Moldir"}],["玛丽安娜",{id:10108,aff:"mineral",star:6,en:"Sentinel"}],["卡戎",{id:10109,aff:"spirit",star:6,en:"Charon"}],["艾吉奥·奥迪托雷",{id:10110,aff:"star",star:6,en:"Ezio Auditore"}],["卡珊德拉",{id:10111,aff:"mineral",star:6,en:"Kassandra"}],["阿利克西欧斯",{id:10112,aff:"beast",star:5,en:"Alexios"}],["野树莓",{id:10113,aff:"mineral",star:6,en:"Rubuska"}],["告死鸟",{id:10114,aff:"intellect",star:6,en:"Corvus"}],["贝丽尔",{id:10115,aff:"intellect",star:6,en:"Beryl"}],["灰调蓝",{id:10116,aff:"beast",star:6,en:"Brume"}],["玛尔纱",{id:10117,aff:"beast",star:6,en:"Marsha"}],["伊戈尔",{id:10118,aff:"beast",star:6,en:"Igor"}],["鹭鸶剪",{id:10119,aff:"plant",star:6,en:"Paper Heron"}],["芦草结",{id:10120,aff:"plant",star:4,en:"Reed"}],["程和光",{id:10121,aff:"star",star:6,en:"Cheng Heguang"}],["洛伦兹蝴蝶",{id:10122,aff:"intellect",star:6,en:"Lorentz Butterfly"}],["《湖边的女人》",{id:10123,aff:"plant",star:4,en:"Lady by the Lake"}],["拉莫纳",{id:10124,aff:"plant",star:6,en:"Ramona"}],["哑谜",{id:10125,aff:"intellect",star:6,en:"Enigma"}],["小瑞安侬",{id:10126,aff:"beast",star:6,en:"Rhiannon"}],["珐琅眼",{id:10127,aff:"mineral",star:6,en:"Coppélia"}],["银装小春雀儿",{id:10128,aff:"plant",star:5,en:"Silverwing Eagle"}],["无名者",{id:10129,aff:"mineral",star:6,en:"Ms. Stranger"}],["回声谣",{id:10130,aff:"mineral",star:6,en:"Everecho"}],["奠基石",{id:10131,aff:"mineral",star:6,en:"Cornerstone"}],["双生舞伶",{id:10132,aff:"mineral_star",star:6,en:"The Twins"}],["诺拉",{id:10133,aff:"spirit",star:4,en:"NORA"}],["赫多涅",{id:10134,aff:"mineral",star:6,en:"Hedone"}],["纳西索斯",{id:10135,aff:"beast",star:6,en:"Narcissus"}],["狩勋女巫红弩箭",{id:10136,aff:"star",star:6,en:"Huntsworn Lilya"}],["格林杜尔",{id:10137,aff:"beast",star:4,en:"Glyndŵr"}],["德雷克",{id:10138,aff:"beast",star:6,en:"Drake"}],["佩施塔",{id:10139,aff:"star",star:6,en:"Perchta"}],["伊芙琳",{id:10140,aff:"beast",star:6,en:"Evelyn"}],["爱丝琳",{id:10141,aff:"spirit",star:6,en:"Aisling"}],["波泽蒂",{id:10142,aff:"mineral",star:5,en:"Bozzetto"}]]),Ea=[...ys.entries()].map(([e,t])=>({name:e,...t,portrait:`./assets/portraits/${t.id}.webp`})).sort((e,t)=>t.star-e.star||t.id-e.id),bs=new Map([["joe","J"],["j","J"],["艾吉奥","艾吉奥·奥迪托雷"],["ezio","艾吉奥·奥迪托雷"],["湖边的女人","《湖边的女人》"],["湖中的女人","《湖边的女人》"],["库伯花环","库珀花环"],["银装小春雀","银装小春雀儿"],["小春雀","小春雀儿"],["狩红","狩勋女巫红弩箭"],["施佩塔","佩施塔"],["莫基石","奠基石"],["玛尔莎","玛尔纱"],["瑞安侬","小瑞安侬"],["瑞","小瑞安侬"],["洛伦兹","洛伦兹蝴蝶"],["珐郎眼","珐琅眼"],["法郎眼","珐琅眼"],["芭卡洛尔","芭卡洛儿"],["狗","皮克勒斯"],["水星","环状水星"],["娜娜","天使娜娜"],["泥鯭的士","泥鯭的士"],["泥猛的士","泥鯭的士"],["安安","泥鯭的士"],["槲寄生","槲寄生"],["新巴别塔","新巴别塔"],["巴别塔","新巴别塔"],["兔毛","兔毛手袋"],["气球","气球派对"],["哨歌","北方哨歌"],["纸信","纸信圈儿"],["圈儿","纸信圈儿"],["小鹿","洁西卡"],["百夫","百夫长"],["未锈铠","未锈铠"],["远旅","远旅"],["星锑","星锑"],["tf","牙仙"],["tooth","牙仙"],["bp","气球派对"],["balloon","气球派对"],["medpoc","兔毛手袋"],["med pocket","兔毛手袋"],["mp","兔毛手袋"],["aal","泥鯭的士"],["anan","泥鯭的士"],["an-an","泥鯭的士"],["kb","伽菈波那"],["kaalaa","伽菈波那"],["kaala","伽菈波那"],["bd","伽菈波那"],["black dwarf","伽菈波那"],["bk","柏林以东"],["bkorn","柏林以东"],["fp","纸信圈儿"],["flutter","纸信圈儿"],["f22","图图石子"],["ftt","图图石子"],["ly","梁月"],["liang","梁月"],["ws","北方哨歌"],["wind","北方哨歌"],["newbabel","新巴别塔"],["babel","新巴别塔"],["ms newbabel","新巴别塔"],["anjo","天使娜娜"],["nala","天使娜娜"],["reco","虚构集"],["kip","库珀花环"],["kiper","库珀花环"],["cass","卡珊德拉"],["kass","卡珊德拉"],["alex","阿利克西欧斯"],["druvis","槲寄生"],["d3","槲寄生"],["semmel","塞梅尔维斯"],["semm","塞梅尔维斯"],["marcus","马库斯"],["marc","马库斯"],["lilya","红弩箭"],["hlilya","狩勋女巫红弩箭"],["h-lilya","狩勋女巫红弩箭"],["sp lilya","狩勋女巫红弩箭"],["splilya","狩勋女巫红弩箭"],["huntsworn","狩勋女巫红弩箭"],["zima","冬"],["alien t","星之眼"],["alient","星之眼"],["onion","洋葱头"],["apple","APPLe"],["ezra theodore","爱兹拉"],["ezra","爱兹拉"],["theodore","爱兹拉"],["lady of the lake","《湖边的女人》"],["lbtl","《湖边的女人》"],["lake","《湖边的女人》"],["coppelia","珐琅眼"],["copp","珐琅眼"],["glyndwr","格林杜尔"],["glyn","格林杜尔"],["peishta","佩施塔"],["perch","佩施塔"],["eve","伊芙琳"],["ev","伊芙琳"],["aisling","爱丝琳"],["ais","爱丝琳"],["bozzetto","波泽蒂"],["bozz","波泽蒂"],["soth","苏芙比"],["spath","可燃点"],["spatho","可燃点"],["jiu","曲娘"],["merc","环状水星"],["barc","芭卡洛儿"],["barca","芭卡洛儿"],["hissa","冷周六"],["hiss","冷周六"],["naut","诺谛卡"],["ulr","乌尔里希"],["mold","莫莉德尔"],["sent","玛丽安娜"],["marianne","玛丽安娜"],["rubu","野树莓"],["corv","告死鸟"],["ph","鹭鸶剪"],["heron","鹭鸶剪"],["cheng","程和光"],["chg","程和光"],["heguang","程和光"],["lb","洛伦兹蝴蝶"],["lorentz","洛伦兹蝴蝶"],["butterfly","洛伦兹蝴蝶"],["rhia","小瑞安侬"],["swe","银装小春雀儿"],["seagle","银装小春雀儿"],["silverwing","银装小春雀儿"],["sp eagle","银装小春雀儿"],["stranger","无名者"],["ms stranger","无名者"],["ee","回声谣"],["cs","奠基石"],["corner","奠基石"],["twins","双生舞伶"],["the twins","双生舞伶"],["nora","诺拉"],["hedo","赫多涅"],["narc","纳西索斯"],["kaka","卡卡尼亚"],["iso","伊索尔德"],["reg","星锑"],["cent","百夫长"],["mel","梅兰妮"],["necro","讣告人"],["pick","皮克勒斯"],["dog","皮克勒斯"],["puppy","皮克勒斯"],["sham","鬃毛沙砾"],["tues","蓝手帕"],["lop","洛佩拉"],["will","笃笃骨"],["voy","远旅"],["eter","温妮弗雷德"],["jess","洁西卡"],["changeling","洁西卡"],["deer","洁西卡"],["ak","未锈铠"],["knight","未锈铠"],["bf","嚼嚼松果"],["buddy","嚼嚼松果"],["fairchild","嚼嚼松果"],["df","沙丝绒"],["flannel","沙丝绒"],["yeni","小叶尼塞"],["duncan","邓肯先生"],["mr duncan","邓肯先生"],["wr","白朗姆"],["rum","白朗姆"],["nd","命名日"],["nameday","命名日"],["fool","弄臣"],["radio","无线电小姐"],["ms radio","无线电小姐"],["moissan","莫桑女士"],["ms moissan","莫桑女士"],["mesmer","小梅斯梅尔"],["mesmer jr","小梅斯梅尔"],["darley","哒哒达利"],["twins sleep","丽莎&路易斯"],["lisa & louise","丽莎&路易斯"],["lisa and louise","丽莎&路易斯"],["oliver","雾行者"],["fog","雾行者"],["nick","尼克·波顿"],["bunny","芭妮芭妮"],["baby","婴儿蓝"],["john","约翰·提托"],["titor","约翰·提托"],["la source","拉拉泉"],["lasource","拉拉泉"],["polter","吵闹鬼"],["horro","恐怖通"],["adler","哑谜"],["enigma","哑谜"],["ramona","拉莫纳"],["beryl","贝丽尔"],["brume","灰调蓝"],["marsha","玛尔纱"],["igor","伊戈尔"],["charon","卡戎"],["aleph","阿莱夫"],["noire","菲林士多"],["logger","空脑袋"],["brim","宽檐帽"],["barb","数羊羔"],["argus","阿尔古斯"],["lorelei","罗蕾莱"],["lucy","露西"],["vila","维拉"],["avgust","阿夫西维"],["getian","葛天"],["gt","葛天"],["sonetto","十四行诗"],["dikke","帕米埃"],["charlie","夏利"],["matilda","玛蒂尔达"],["tennant","坦南特"],["satsuki","五色月"],["sweetheart","玛丽莲"],["blonney","金蜜儿"],["diggers","挖掘艺术"],["kanjira","坎吉拉"],["ulu","和平乌鲁"],["pioneer","先驱者"],["reed","芦草结"],["drake","德雷克"]]),dt=new Map,vs=new Map;for(let[e,t]of ys.entries()){let a={name:e,...t};dt.set(e.normalize("NFKC").trim().toLowerCase(),a),t.en&&dt.set(t.en.normalize("NFKC").trim().toLowerCase(),a),vs.set(t.id,[])}for(let[e,t]of bs.entries()){let a=String(e).normalize("NFKC").trim().toLowerCase(),n=dt.get(String(t).normalize("NFKC").trim().toLowerCase());if(!n)continue;dt.has(a)||dt.set(a,n);let o=vs.get(n.id);o&&!o.includes(a)&&o.push(a)}var Aa=[{cn:"任意生存",en:"Any Sustain",shortEn:"Sustain",aliases:["任意生存","生存位","治疗位","任意治疗","any sustain","any healer","sustain","healer"]},{cn:"任意角色",en:"Any Arcanist",shortEn:"Any",aliases:["任意角色","任意","自由位","自由","随意","补位","任意补位","any arcanist","any","flex","wildcard"]},{cn:"任意拐位",en:"Any Support",shortEn:"Support",aliases:["任意拐位","拐位","有拐力","任意辅助","有拐力的角色","any support","support","buffer"]}],Vt=new Map;for(let e of Aa){Vt.set(e.cn.toLowerCase(),e),Vt.set(e.en.toLowerCase(),e);for(let t of e.aliases)Vt.set(t.toLowerCase(),e)}function Wt(e){let t=String(e??"").trim();return t?Vt.has(t.toLowerCase())?!0:/^(?:任意|有拐力|自由|随意|补位|拐位|生存位|治疗位|any\b|flex\b|wildcard\b)/i.test(t):!1}function Ma(e){return Wt(e)}function xa(e){let t=String(e??"").normalize("NFKC").trim();if(!t)return null;let a=Vt.get(t.toLowerCase());return a?a.cn:/生存|治疗|奶|sustain|heal/i.test(t)&&Wt(t)?"任意生存":/拐|辅助|support|buff/i.test(t)&&Wt(t)?"任意拐位":Wt(t)?"任意角色":null}function qt(e,t=E()){let a=String(e??"").normalize("NFKC").trim(),n=xa(a);if(n){let o=Aa.find(c=>c.cn===n);if(o)return t==="zh"?o.cn:o.en}return t==="zh"?a||"自由位":/[\u4e00-\u9fff]/.test(a)?"Any Arcanist":a||"Any Arcanist"}function lr(e){return String(e??"").normalize("NFKC").replace(/[（(][^）)]*[）)]/g,"").replace(/^(?:[12一二]?狂想|[12]狂|[0-5]塑|满塑)\s*/u,"").trim()}function te(e){let t=lr(e);if(!t)return null;let a=t.toLowerCase(),n=bs.get(t)||bs.get(a);if(n){let c=dt.get(n.normalize("NFKC").trim().toLowerCase());if(c)return{...c,portrait:`./assets/portraits/${c.id}.webp`}}let o=dt.get(a);if(o)return{...o,portrait:`./assets/portraits/${o.id}.webp`};if(!/[+/／]|或者|或则/.test(t)&&t.length<=14){let c=null;for(let[l,p]of ys.entries())l.length>=2&&!/^\d+$/.test(l)&&t.includes(l)&&(!c||l.length>c.name.length)&&(c={name:l,...p});if(c)return{...c,portrait:`./assets/portraits/${c.id}.webp`}}return null}var ka=new Map([["即兴咒语",{cn:"即兴咒语",en:"Impromptu Incantation",aff:"unknown",mono:"IMP"}],["即兴咒语·星",{cn:"即兴咒语·星",en:"Impromptu · Star",aff:"star",mono:"IMP"}],["即兴咒语·木",{cn:"即兴咒语·木",en:"Impromptu · Plant",aff:"plant",mono:"IMP"}],["即兴咒语·兽",{cn:"即兴咒语·兽",en:"Impromptu · Beast",aff:"beast",mono:"IMP"}],["即兴咒语·岩",{cn:"即兴咒语·岩",en:"Impromptu · Mineral",aff:"mineral",mono:"IMP"}],["即兴咒语·灵",{cn:"即兴咒语·灵",en:"Impromptu · Spirit",aff:"spirit",mono:"IMP"}],["即兴咒语·智",{cn:"即兴咒语·智",en:"Impromptu · Intellect",aff:"intellect",mono:"IMP"}]]);function pt(e){let t=String(e??"").normalize("NFKC").trim();if(!t)return null;if(ka.has(t))return ka.get(t);let a=t.toLowerCase();for(let o of ka.values())if(o.en.toLowerCase()===a)return o;let n=a.match(/^impromptu(?:\s*incantation)?(?:\s*[·•:\-]\s*|\s+)(star|plant|beast|mineral|spirit|intellect)$/i);if(n){let o=n[1].toLowerCase();for(let c of ka.values())if(c.aff===o)return c}return null}function q(e){let t=te(e);if(t)return`char:${t.id}`;let a=pt(e);if(a)return`special:${a.cn}`;let n=xa(e);return n?`wild:${n}`:String(e??"").normalize("NFKC").trim().toLowerCase()}function Ne(e){let t=te(e);if(t)return t.name;let a=pt(e);return a?a.cn:String(e??"").trim()}function V(e,t=E()){let a=String(e??"").trim();if(!a)return"";if(Ma(a))return qt(a,t);let n=pt(a);if(n)return t==="zh"?n.cn:n.en;let o=te(a);if(o)return t==="zh"?o.name:o.en||o.name;if(/[/／]/.test(a)){let c=a.split(/[/／]/).map(l=>l.trim()).filter(Boolean);if(c.length>1)return c.map(l=>V(l,t)).join(t==="zh"?"/":" / ")}return a}function $e(e,t=E()){let a=String(e??"").trim();if(!a)return"";let n=a.split(/[/／+、,，]/).map(o=>o.trim()).filter(Boolean);return n.length?n.map(o=>V(o,t)).join(" / "):a}function kt(e,t){let a=String(t??"").normalize("NFKC").trim().toLowerCase();if(!a||String(e??"").normalize("NFKC").trim().toLowerCase().includes(a))return!0;if(Ma(e)){let l=qt(e,"en").toLowerCase(),p=qt(e,"zh").toLowerCase();if(l.includes(a)||p.includes(a))return!0}let o=pt(e);if(o&&(o.cn.toLowerCase().includes(a)||o.en.toLowerCase().includes(a)||"impromptu incantation".includes(a)))return!0;let c=te(e);if(c){if(c.name.normalize("NFKC").toLowerCase().includes(a)||c.en&&c.en.normalize("NFKC").toLowerCase().includes(a))return!0;let l=te(a);if(l&&l.id===c.id)return!0;let p=vs.get(c.id)||[];for(let u of p)if(u===a||a.length>=2&&u.length>=3&&u.includes(a))return!0}return!1}var vn=new Map([["37","37"],["6","6"],["joe","J"],["j","J"],["瑞","小瑞安侬"],["纸","纸信圈儿"],["圈","纸信圈儿"],["佩","佩施塔"],["德","德雷克"],["鬃","鬃毛沙砾"],["伊","伊索尔德"],["燃","可燃点"],["莫","莫莉德尔"],["纳","纳西索斯"],["程","程和光"],["梅","梅兰妮"],["乌","乌尔里希"],["戈","伊戈尔"],["哑","哑谜"],["哨","北方哨歌"],["蝶","洛伦兹蝴蝶"],["洛","洛佩拉"],["卡","卡卡尼亚"],["戎","卡戎"],["鹭","鹭鸶剪"],["灰","灰调蓝"],["维","维拉"],["水","环状水星"],["环","环状水星"],["娜","天使娜娜"],["草","芦草结"],["纱","玛尔纱"],["拉","拉莫纳"],["蓝","蓝手帕"],["月","梁月"],["莱","阿莱夫"],["花","库珀花环"],["珐","珐琅眼"],["赫","赫多涅"],["回","回声谣"],["舞","双生舞伶"],["百","百夫长"],["红","狩勋女巫红弩箭"],["珊","卡珊德拉"],["菲","菲林士多"],["冷","冷周六"],["虚","虚构集"],["葛","葛天"],["蛾","无名者"],["诺","诺谛卡"],["塞","塞梅尔维斯"],["莓","野树莓"],["贝","贝丽尔"],["鸭","牙仙"],["牙","牙仙"],["露","露西"],["芭","芭卡洛儿"],["狗","皮克勒斯"],["图","图图石子"],["兔","兔毛手袋"],["鹿","洁西卡"],["曲","曲娘"],["阿","阿尔古斯"],["苏","苏芙比"],["柏","柏林以东"],["泥","泥鯭的士"],["安","泥鯭的士"],["温","温妮弗雷德"],["塔","新巴别塔"],["星","星锑"],["远","远旅"],["铠","未锈铠"],["槲","槲寄生"],["笃","笃笃骨"]]);function gs(e,t=""){let a=String(e??"").trim();if(!a)return null;if(a==="红"&&t.includes("红弩箭")&&!t.includes("狩"))return te("红弩箭");let n=te(a);if(n)return n;let o=vn.get(a)||vn.get(a.toLowerCase());return o?te(o):null}function Cn(e,t=""){let a=String(e??"").normalize("NFKC").trim(),n=[],o=0;for(;o<a.length;){if(/\s/.test(a[o])){o+=1;continue}if(a.slice(o,o+3).toLowerCase()==="joe"){let u=te("J");u&&n.push(u),o+=3;continue}if(a.slice(o,o+2)==="37"){let u=te("37");u&&n.push(u),o+=2;continue}let p=gs(a[o],t);if(!p)return null;n.push(p),o+=1}return n.length?n:null}function Ca(e,t=""){let a=String(e??"").trim();if(!a)return null;let n=te(a);if(n)return{type:"char",raw:a,char:n};let o=pt(a);if(o)return{type:"archetype",raw:a,special:o};if(Wt(a))return{type:"wild",raw:a,label:a.length>6?a.slice(0,6):a};if(/[/／]|或者|或则|或/.test(a)){let l=a.split(/[/／]|或者|或则|或/).map(f=>f.trim()).filter(Boolean),p=[],u=new Set,m=!1;for(let f of l){let d=gs(f,t);if(d){u.has(d.id)||(u.add(d.id),p.push(d));continue}let b=Cn(f,t);if(b){b.length>1&&(m=!0);for(let g of b)u.has(g.id)||(u.add(g.id),p.push(g))}}if(p.length===1&&l.length===1)return{type:"char",raw:a,char:p[0]};if(p.length>=1){let f=m?"多组合":`${l.length}选1`,d=p.length<=2?p.map(b=>b.name.slice(0,3)).join("/"):`${p[0].name.slice(0,3)}等${p.length}人`;return{type:"flex",raw:a,chars:p,optionCount:l.length,hasCombo:m,tag:f,label:d}}}let c=gs(a,t);return c?{type:"char",raw:a,char:c}:{type:"unknown",raw:a}}function Ta(e,t=E()){let a=Array.isArray(e?.chars)?e.chars:[],n=Number(e?.optionCount)||a.length||2,o=!!(e?.hasCombo||e?.tag==="多组合");if(t==="zh"){let f=o?"多组合":`${n}选1`,d=a.map(h=>h.name),b=d.length<=2?d.map(h=>h.slice(0,3)).join("/"):`${d[0].slice(0,3)}等${d.length}人`,g=d.join(" / ");return{tag:f,label:b,fullList:g,title:`可选替换位（${f}）：${g}`}}let c=o?"COMBO":`1 OF ${n}`,l=a.map(f=>f.en||f.name),p=(f,d=9)=>f.length>d?`${f.slice(0,d-1)}…`:f,u=l.length<=2?l.map(f=>p(f,8)).join(" / "):`${p(l[0],9)} +${l.length-1}`,m=l.join(" / ");return{tag:c,label:u,fullList:m,title:`Flex (${c}): ${m}`}}function Da(e,t=E()){let a=String(e?.raw||e?.label||"").trim();if(t==="zh"){let o=e?.label||qt(a,"zh");return{sub:"自由位",label:o,title:`自由补位：${a||o}`}}let n=qt(a,"en");return{sub:"FLEX",label:n,title:`Flex Slot: ${n}`}}function Ve(e,t=""){let a=Array.isArray(e)?e.map(u=>String(u??"").trim()).filter(Boolean):[];if(!a.length)return[];if(a.length>1)return a.map(u=>Ca(u,t)).filter(Boolean);let n=a[0],o=te(n);if(o)return[{type:"char",raw:n,char:o}];let c=n.split(/[+＋]/).map(u=>u.trim()).filter(Boolean),l=[],p=!0;for(let u=0;u<c.length;u++){let m=c[u];if(u===0){if(/[/／]/.test(m)){let g=m.split(/[/／]/).map(y=>y.trim()).filter(Boolean).map(y=>Ca(y,t));if(g.length>=2&&g.every(y=>y&&y.type!=="unknown")){l.push(...g);continue}}let f=Cn(m,t);if(f){for(let b of f)l.push({type:"char",raw:b.name,char:b});continue}let d=Ca(m,t);if(d&&d.type!=="unknown")l.push(d);else{p=!1;break}}else{let f=Ca(m,t);if(f&&f.type!=="unknown")l.push(f);else{p=!1;break}}}return p&&l.length?l:[{type:"legacy",raw:n}]}function Ct(e,t=""){let a=Ve(e,t),n=[];for(let o of a)if(o.type==="char"&&o.char)n.push(o.char.name);else if(o.type==="flex"&&o.chars?.length)for(let c of o.chars)n.push(c.name);else o.raw&&n.push(o.raw);return n}function Yt(e){let t=te(e);if(t?.aff)return t.aff;let a=String(e??"");return a.includes("·木")?"plant":a.includes("·星")?"star":a.includes("·岩")?"mineral":a.includes("·兽")?"beast":a.includes("·灵")?"spirit":a.includes("·智")?"intellect":"unknown"}var cr="https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.2",dr="https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",En="https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",An="https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",Ut=new Map([["时代遗留物",{cn:"时代遗留物",en:"Relics of the Era",version:"4.2",edition:"Collector's Edition",editionTagEn:"4.2 Collector's Edition",weakness:["mineral","spirit"],tags:[],tagsEn:[],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.2",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a2_boss1.webp",hero:"./assets/bosses/v4a2_boss1_wide.webp",pos:"50% 22%"}],["神话的遗闻",{cn:"神话的遗闻",en:"Eidolon of Avarice",version:"4.1",edition:"Collector's Edition",editionTagEn:"4.1 Collector's Edition",weakness:["star","plant"],tags:["群体伤害","爆发伤害"],tagsEn:["Mass DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a1_boss1.webp",hero:"./assets/bosses/v4a1_boss1_wide.webp",pos:"50% 22%"}],["思想的表观",{cn:"思想的表观",en:"Manifestation of Thought",version:"4.1",edition:"Collector's Edition",editionTagEn:"4.1 Collector's Edition",weakness:["intellect","beast"],tags:["护盾","额外行动"],tagsEn:["Shield","Extra Action"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a1_boss2.webp",hero:"./assets/bosses/v4a1_boss2_wide.webp",pos:"50% 24%"}],["生命的饥馑",{cn:"生命的饥馑",en:"Coveter of Eternity",version:"4.1",edition:"Collector's Edition",editionTagEn:"4.1 Collector's Edition",weakness:["mineral","spirit"],tags:["仪式伤害","即时治疗"],tagsEn:["Ultimate DMG","Instant Heal"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a1_boss3.webp",hero:"./assets/bosses/v4a1_boss3_wide.webp",pos:"50% 18%"}],["生命的饥谨",{cn:"生命的饥馑",en:"Coveter of Eternity",version:"4.1",edition:"Collector's Edition",editionTagEn:"4.1 Collector's Edition",weakness:["mineral","spirit"],tags:["仪式伤害","即时治疗"],tagsEn:["Ultimate DMG","Instant Heal"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A54.1",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a1_boss3.webp",hero:"./assets/bosses/v4a1_boss3_wide.webp",pos:"50% 18%"}],["子弹的冬年",{cn:"子弹的冬年",en:"The Bullet-Torn Winter",version:"4.0",edition:"Witness's Edition",editionTagEn:"v4.0 Anomaly Gallery",weakness:["star","beast"],tags:["群体伤害","爆发伤害"],tagsEn:["Mass DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v4a0_boss1.webp",hero:"./assets/bosses/v4a0_boss1.webp",pos:"50% 22%"}],["急性猩红症·Ⅱ型",{cn:"急性猩红症·Ⅱ型",en:"Insatiable Bloodsucker Type II",version:"3.9",edition:"Witness's Edition",editionTagEn:"v3.9 Anomaly Gallery",weakness:["beast","plant","star","mineral"],tags:["自然灵感","仪式解控"],tagsEn:["Natural Afflatus","Ultimate Cleanse"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v3a9_boss1.webp",hero:"./assets/bosses/v3a9_boss1.webp",pos:"50% 24%"}],["太阳的宠臣",{cn:"太阳的宠臣",en:"The Sun's Thrall",version:"3.8",edition:"Witness's Edition",editionTagEn:"v3.8 Anomaly Gallery",weakness:["star","mineral"],tags:["治疗咒语","主动攻击"],tagsEn:["Heal Incantation","Active Attack"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin",thumb:"./assets/bosses/v3a8_boss1.webp",hero:"./assets/bosses/v3a8_boss1.webp",pos:"50% 28%"}],["旧日的荣耀",{cn:"旧日的荣耀",en:"Glory Days Manifest",version:"3.7",edition:"Witness's Edition",editionTagEn:"v3.7 Anomaly Gallery",weakness:["mineral","spirit"],tags:["多增益叠层","爆发伤害"],tagsEn:["1-target DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Glory_Days_Manifest_(Enemy)",thumb:"./assets/bosses/v3a7_boss1.webp",hero:"./assets/bosses/v3a7_boss1.webp",dossier:"./assets/bosses/global_glory_days_manifest_dossier.webp",pos:"50% 22%"}],["自我同情者",{cn:"自我同情者",en:"The Self-Pitying Avenger",version:"S02",edition:"Witness's Edition",editionTagEn:"S02 Anomaly Gallery",weakness:["star","mineral"],tags:["现实创伤","及时治疗"],tagsEn:["Mass DMG","Instant Heal"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/The_Self-Pitying_Avenger_(Enemy)",thumb:"./assets/bosses/sp02_boss1.webp",hero:"./assets/bosses/sp02_boss1.webp",dossier:"./assets/bosses/global_self_pitying_avenger_dossier.webp",pos:"50% 25%"}],["超限的囚徒·Ⅱ型",{cn:"超限的囚徒·Ⅱ型",en:"Captive of Transcendentality Type II",version:"3.6",edition:"Witness's Edition",editionTagEn:"v3.6 Anomaly Gallery",weakness:["spirit","intellect"],tags:["术阵仪式","单体爆发"],tagsEn:["1-target DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Captive_of_Transcendentality_Type_II_(Enemy)",thumb:"./assets/bosses/v3a6_boss1.webp",hero:"./assets/bosses/v3a6_boss1.webp",dossier:"./assets/bosses/global_captive_t2_dossier.webp",pos:"50% 20%"}],["信仰的移位·Ⅱ型",{cn:"信仰的移位·Ⅱ型",en:"Distortion of Faith Type II",version:"3.5",edition:"Witness's Edition",editionTagEn:"v3.5 Anomaly Gallery",weakness:["intellect","beast"],tags:["术法输出","增益解崩"],tagsEn:["Mass DMG","Debuff Incantation"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Distortion_of_Faith_Type_II_(Enemy)",thumb:"./assets/bosses/v3a5_boss1.webp",hero:"./assets/bosses/v3a5_boss1.webp",dossier:"./assets/bosses/global_distortion_of_faith_t2_dossier.webp",pos:"50% 24%"}],["毁灭的履带",{cn:"毁灭的履带",en:"Caterpillar of Destruction",version:"3.4",edition:"Witness's Edition",editionTagEn:"v3.4 Anomaly Gallery",weakness:["plant","star"],tags:["克制群攻","破甲暴露"],tagsEn:["Mass DMG","Dispel Buff"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Caterpillar_of_Destruction_(Enemy)",thumb:"./assets/bosses/v3a4_boss1.webp",hero:"./assets/bosses/v3a4_boss1.webp",dossier:"./assets/bosses/global_caterpillar_of_destruction_dossier.webp",pos:"50% 35%"}],["急性猩红症",{cn:"急性猩红症",en:"Insatiable Bloodsucker",version:"3.3",edition:"Witness's Edition",editionTagEn:"v3.3 Anomaly Gallery",weakness:["beast","spirit","intellect"],tags:["群体伤害","仪式清debuff"],tagsEn:["Mass DMG","Buff Incantation"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Insatiable_Bloodsucker_(Enemy)",thumb:"./assets/bosses/v3a3_boss1.webp",hero:"./assets/bosses/v3a3_boss1.webp",dossier:"./assets/bosses/global_insatiable_bloodsucker_dossier.webp",pos:"50% 28%"}],["超限的囚徒",{cn:"超限的囚徒",en:"Captive of Transcendentality",version:"3.2",edition:"Witness's Edition",editionTagEn:"v3.2 Anomaly Gallery",weakness:["beast","intellect"],tags:["单体追击","3回合仪式窗"],tagsEn:["1-target DMG","Burst DMG"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Captive_of_Transcendentality_(Enemy)",thumb:"./assets/bosses/v3a2_boss2.webp",hero:"./assets/bosses/v3a2_boss2.webp",dossier:"./assets/bosses/global_captive_t1_dossier.webp",pos:"50% 20%"}],["蜕化的残响",{cn:"蜕化的残响",en:"The Cocooned Lament",version:"3.2",edition:"Witness's Edition",editionTagEn:"v3.2 Anomaly Gallery",weakness:["mineral","beast"],tags:["精神创伤","额外行动"],tagsEn:["Mass DMG","Extra Action"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/The_Cocooned_Lament_(Enemy)",thumb:"./assets/bosses/v3a2_boss1.webp",hero:"./assets/bosses/v3a2_boss1.webp",dossier:"./assets/bosses/global_cocooned_lament_dossier.webp",pos:"50% 30%"}],["信仰的移位",{cn:"信仰的移位",en:"Distortion of Faith",version:"3.2",edition:"Witness's Edition",editionTagEn:"v3.2 Anomaly Gallery",weakness:["spirit","intellect"],tags:["群体伤害","主动减益"],tagsEn:["Mass DMG","Debuff Incantation"],wiki:"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",wikiEn:"https://reverse1999.fandom.com/wiki/Distortion_of_Faith_(Enemy)",thumb:"./assets/bosses/v3a2_boss3.webp",hero:"./assets/bosses/v3a2_boss3.webp",dossier:"./assets/bosses/global_distortion_of_faith_t1_dossier.webp",pos:"50% 24%"}]]),hs=new Map;for(let[e,t]of Ut.entries())if(t.en){let a=t.en.toLowerCase();hs.has(a)||hs.set(a,t.cn||e)}var $n=["Ⅰ","Ⅱ","Ⅲ","Ⅳ","Ⅴ","Ⅵ","Ⅶ","Ⅷ","Ⅸ","Ⅹ","Ⅺ","Ⅻ","ⅩⅢ","ⅩⅣ","ⅩⅤ","ⅩⅥ","ⅩⅦ","ⅩⅧ","ⅩⅨ","ⅩⅩ"];function Zt(e){let t=Number(e)-1;return t>=0&&t<$n.length?$n[t]:String(e??"")}function Pe(e,t="new"){let a=String(e??"").trim();if(Ut.has(a))return Ut.get(a);let n=hs.get(a.toLowerCase());return n&&Ut.has(n)?Ut.get(n):{cn:a,en:t==="new"?"Collector's Edition Survey":"Anomaly Gallery Specimen",version:"",edition:t==="new"?"Collector's Edition":"Witness's Edition",editionTagEn:t==="new"?"Collector's Edition":"Anomaly Gallery",weakness:[],tags:[],tagsEn:[],wiki:t==="new"?cr:En,wikiEn:An,thumb:"",hero:"",pos:"50% 25%"}}function $s(e,t="new"){return Pe(e,t).en}function me(e,t=E()){let a=String(e??"").trim(),n=Pe(a);return t==="zh"?n.cn||a:n.en||a}function Ss(e,t="new",a=E()){let n=Pe(e,t);return a==="zh"?n.en:n.editionTagEn||(t==="new"?"Collector's Edition":"Anomaly Gallery")}function Mn(e,t=E()){let a=Pe(e);return t==="zh"?Array.isArray(a.tags)?a.tags:[]:Array.isArray(a.tagsEn)&&a.tagsEn.length?a.tagsEn:[]}function xn(e,t="new",a=E()){let n=Pe(e,t);return a==="zh"?n.wiki||(t==="new"?dr:En):n.wikiEn||An}var _t=[{stageNo:1,match:["洞知","额外行动","pursuit","extra action","charybdis","hippocampus","pt-i"],hero:"./assets/bosses/fb_stage1.webp",thumb:"./assets/bosses/fb_stage1.webp",pos:"50% 22%",wikiEn:"https://reverse1999.fandom.com/wiki/Focused_Flashback",wikiZh:"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",enemies:[{name:"马头鱼尾兽",en:"Hippocampus",icon:"./assets/bosses/fb_hippocampus_icon.png",art:"./assets/bosses/fb_hippocampus.webp"},{name:"卡律布狄斯",en:"Charybdis",icon:"./assets/bosses/fb_charybdis_icon.png",art:"./assets/bosses/fb_stage1.webp"}]},{stageNo:2,match:["余辉","斯库拉","lingering glow","afterglow","scylla","pt-ii"],hero:"./assets/bosses/fb_stage2.webp",thumb:"./assets/bosses/fb_stage2.webp",pos:"50% 24%",wikiEn:"https://reverse1999.fandom.com/wiki/Focused_Flashback",wikiZh:"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",enemies:[{name:"斯库拉",en:"Scylla",icon:"./assets/bosses/fb_scylla_icon.png",art:"./assets/bosses/fb_scylla.webp"},{name:"野生斯库拉",en:"Wild Scylla",icon:"./assets/bosses/fb_wild_scylla_icon.png",art:"./assets/bosses/fb_stage2.webp"}]},{stageNo:3,match:["术具","金毛羊","conduit","golden","ram","eclipse","pt-iii"],hero:"./assets/bosses/fb_stage3.webp",thumb:"./assets/bosses/fb_stage3.webp",pos:"50% 20%",wikiEn:"https://reverse1999.fandom.com/wiki/Focused_Flashback",wikiZh:"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",enemies:[{name:"金毛羊",en:"Golden-Fleeced Ram",icon:"./assets/bosses/fb_golden_fleece_icon.png",art:"./assets/bosses/fb_stage3.webp"}]}];function La(e){if(e==null)return _t[0];if(typeof e=="number")return _t.find(c=>c.stageNo===e)||_t[0];let a=(typeof e=="string"?e:String(e.name||"")).toLowerCase(),n=_t.find(c=>c.match.some(l=>a.includes(l)));if(n)return n;let o=Number(typeof e=="object"?e.stage_no||e.stageNo:e);return _t.find(c=>c.stageNo===o)||_t[0]}function Et(e){return`./assets/uttu/bg_pz00${Math.min(6,Math.max(2,Number(e)||6))}.webp`}var Sn=[{minScore:5e4,grade:"C",subGrade:"C",tier:"c",tagEn:"",tagZh:"",labelEn:"C",labelZh:"C",imgEn:"./assets/grades/global_c.webp",imgZh:"./assets/grades/c4.webp"},{minScore:15e4,grade:"B",subGrade:"B",tier:"b",tagEn:"",tagZh:"",labelEn:"B",labelZh:"B",imgEn:"./assets/grades/global_b.webp",imgZh:"./assets/grades/b4.webp"},{minScore:3e5,grade:"A",subGrade:"A",tier:"a",tagEn:"",tagZh:"",labelEn:"A",labelZh:"A",imgEn:"./assets/grades/global_a.webp",imgZh:"./assets/grades/a4.webp"},{minScore:5e5,grade:"S",subGrade:"S",tier:"s",tagEn:"",tagZh:"",labelEn:"S",labelZh:"S",imgEn:"./assets/grades/global_s.webp",imgZh:"./assets/grades/s_v4.webp"},{minScore:8e5,grade:"SS",subGrade:"SS",tier:"ss",tagEn:"",tagZh:"",labelEn:"SS",labelZh:"SS",imgEn:"./assets/grades/global_ss.webp",imgZh:"./assets/grades/ss_v4.webp"},{minScore:125e4,grade:"SSS",subGrade:"SSS I",tier:"sss",tagEn:"",tagZh:"",labelEn:"SSS I",labelZh:"SSS Ⅰ",imgEn:"./assets/grades/global_sss1.webp",imgZh:"./assets/grades/sss_prism.webp"},{minScore:25e5,grade:"SSS",subGrade:"SSS II",tier:"sss",tagEn:"",tagZh:"",labelEn:"SSS II",labelZh:"SSS Ⅱ",imgEn:"./assets/grades/global_sss2.webp",imgZh:"./assets/grades/sss_prism.webp"},{minScore:5e6,grade:"SSS",subGrade:"SSS III",tier:"sss",tagEn:"",tagZh:"",labelEn:"SSS III",labelZh:"SSS Ⅲ",imgEn:"./assets/grades/global_sss3.webp",imgZh:"./assets/grades/sss_prism.webp"},{minScore:1e7,grade:"SSS",subGrade:"SSS IV",tier:"sss",tagEn:"",tagZh:"",labelEn:"SSS IV",labelZh:"SSS Ⅳ",imgEn:"./assets/grades/global_sss4.webp",imgZh:"./assets/grades/global_sss4.webp"},{minScore:1e8,grade:"SSS",subGrade:"SSS IV",tier:"mythic",tagEn:"100M+",tagZh:"破亿",labelEn:"SSS IV · 100M+ Mythic",labelZh:"SSS Ⅳ · 破亿",imgEn:"./assets/grades/global_sss4.webp",imgZh:"./assets/grades/sss_prism.webp"}];function Ra(e,t=E()){let a=typeof e=="bigint"?e:BigInt(Math.max(0,Math.trunc(Number(String(e||0).replace(/,/g,""))||0))),n=t!=="zh";for(let o=Sn.length-1;o>=0;o--){let c=Sn[o];if(a>=BigInt(c.minScore))return{grade:c.grade,subGrade:c.subGrade,tier:c.tier,tag:n?c.tagEn:c.tagZh,img:n?c.imgEn:c.imgZh}}return{grade:"—",subGrade:"—",tier:"none",tag:"",img:""}}function Pa(e){switch(e){case"beast":return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17L9 6l3 5 3-5 4 11-7 3-7-3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="14" r="1.6" fill="currentColor"/></svg>';case"plant":return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V8m0 0C12 5 15.5 4 18 5c0 3.5-2.5 6-6 6m0-3C12 5 8.5 4 6 5c0 3.5 2.5 6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';case"star":return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.1 6.4L20.5 12l-6.4 2.1L12 20.5l-2.1-6.4L3.5 12l6.4-2.1L12 3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';case"mineral":return'<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,3 19.5,9.5 16.5,20 7.5,20 4.5,9.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 3v17M4.5 9.5h15" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.65"/></svg>';case"spirit":return'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 4.5a7.5 7.5 0 1 0 4 13.8A6.2 6.2 0 0 1 15.5 4.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="16.5" cy="9" r="1.4" fill="currentColor"/></svg>';case"intellect":return'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="1.6"/><polygon points="12,6 17,15 7,15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>';default:return'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2.5 2"/><path d="M12 7v10M7 12h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>'}}function Tn(){return`<svg class="slot-insight-svg" viewBox="0 0 40 34" aria-hidden="true">
    <polygon points="16,4 28,26 4,26" fill="none" stroke="currentColor" stroke-width="1.4" />
    <polygon points="24,9 35,28 13,28" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.72" />
  </svg>`}function et(e){let t=String(e??"").trim();if(!t)return"IX";if(/^(?:impromptu|即兴咒语)/i.test(t))return"IMP";if(/^[A-Za-z0-9]{1,3}$/.test(t))return t.toUpperCase();let a=t.match(/^[A-Za-z0-9]+/);return a&&a[0].length<=3?a[0].toUpperCase():Array.from(t).slice(0,2).join("")}var Ia={dps:{en:"DPS",zh:"主C输出"},"sub-dps":{en:"Sub-DPS",zh:"副C输出"},support:{en:"Support",zh:"辅助增伤"},sustain:{en:"Sustain",zh:"生存保障"},shield:{en:"Shield",zh:"护盾"},heal:{en:"Heal",zh:"治疗"},"extra-action":{en:"Extra Action",zh:"额外行动"},pursuit:{en:"Pursuit",zh:"洞知追击"},ultimate:{en:"Ultimate",zh:"至终仪式"},impromptu:{en:"Impromptu Incantation",zh:"即兴咒语"},burn:{en:"Burn",zh:"燃烧"},poison:{en:"Poison",zh:"中毒"},bloodtithe:{en:"Bloodtithe",zh:"薪血"},dynamo:{en:"Dynamo",zh:"电能"},"lingering-glow":{en:"Lingering Glow",zh:"余辉"},conduit:{en:"Conduit",zh:"术具"},"rank-up":{en:"Rank Up",zh:"升阶"},debuff:{en:"Debuff",zh:"减益削弱"},control:{en:"Control",zh:"控制"},counter:{en:"Counter / Riposte",zh:"反制 / 反击"}},Dn={槲寄生:{dmg:"mental",roles:["dps","control","support","rank-up"],euphoria:!0,version:"1.0"},红弩箭:{dmg:"reality",roles:["dps","extra-action","ultimate"],euphoria:!0,version:"1.0"},"尼克·波顿":{dmg:"mental",roles:["support","sustain"],euphoria:!1,version:"1.0"},小春雀儿:{dmg:"reality",roles:["dps","debuff"],euphoria:!1,version:"1.0"},未锈铠:{dmg:"reality",roles:["dps","ultimate"],euphoria:!0,version:"1.0"},苏芙比:{dmg:"reality",roles:["heal","sustain","poison"],euphoria:!0,version:"1.0"},X:{dmg:"reality",roles:["sub-dps","control","debuff"],euphoria:!1,version:"1.0"},玛丽莲:{dmg:"reality",roles:["dps","control"],euphoria:!1,version:"1.0"},弄臣:{dmg:"mental",roles:["sustain","counter"],euphoria:!1,version:"1.0"},冬:{dmg:"mental",roles:["support","control"],euphoria:!1,version:"1.0"},芭妮芭妮:{dmg:"reality",roles:["heal","sustain"],euphoria:!1,version:"1.0"},狼群:{dmg:"mental",roles:["dps","sustain"],euphoria:!1,version:"1.0"},婴儿蓝:{dmg:"mental",roles:["debuff","control"],euphoria:!1,version:"1.0"},夏利:{dmg:"mental",roles:["dps","sub-dps"],euphoria:!1,version:"1.0"},雾行者:{dmg:"reality",roles:["support","sustain"],euphoria:!1,version:"1.0"},柏林以东:{dmg:"reality",roles:["debuff","sub-dps","control","ultimate"],euphoria:!0,version:"1.0"},帕米埃:{dmg:"mental",roles:["sub-dps","heal"],euphoria:!1,version:"1.0"},十四行诗:{dmg:"reality",roles:["support","control","sub-dps"],euphoria:!1,version:"1.0"},气球派对:{dmg:"reality",roles:["heal","sustain","counter"],euphoria:!1,version:"1.0"},星锑:{dmg:"mental",roles:["sub-dps","support","impromptu","conduit"],euphoria:!0,version:"1.0"},红斗篷:{dmg:"reality",roles:["dps"],euphoria:!1,version:"1.0"},无线电小姐:{dmg:"mental",roles:["control","debuff"],euphoria:!1,version:"1.0"},APPLe:{dmg:"mental",roles:["sub-dps","heal"],euphoria:!1,version:"1.0"},拉拉泉:{dmg:"mental",roles:["heal","sustain"],euphoria:!1,version:"1.0"},铅玻璃:{dmg:"reality",roles:["support","sustain"],euphoria:!1,version:"1.0"},百夫长:{dmg:"reality",roles:["dps","ultimate"],euphoria:!0,version:"1.0"},TTT:{dmg:"mental",roles:["sub-dps","debuff"],euphoria:!1,version:"1.0"},星之眼:{dmg:"reality",roles:["sub-dps","control","counter"],euphoria:!1,version:"1.0"},莉拉妮:{dmg:"reality",roles:["support","sub-dps"],euphoria:!1,version:"1.0"},"约翰·提托":{dmg:"reality",roles:["shield","support"],euphoria:!1,version:"1.0"},讣告人:{dmg:"mental",roles:["support","sustain"],euphoria:!1,version:"1.0"},五色月:{dmg:"mental",roles:["sub-dps","control"],euphoria:!1,version:"1.0"},泥鯭的士:{dmg:"reality",roles:["support","rank-up","impromptu","control"],euphoria:!0,version:"1.0"},"丽莎&路易斯":{dmg:"mental",roles:["support","control"],euphoria:!1,version:"1.0"},玛蒂尔达:{dmg:"mental",roles:["sub-dps","impromptu","lingering-glow"],euphoria:!0,version:"1.0"},爱宠:{dmg:"reality",roles:["sub-dps","poison"],euphoria:!1,version:"1.0"},坦南特:{dmg:"reality",roles:["shield","sustain","debuff"],euphoria:!0,version:"1.0"},莫桑女士:{dmg:"reality",roles:["shield","control"],euphoria:!1,version:"1.0"},贝蒂:{dmg:"reality",roles:["shield","support"],euphoria:!1,version:"1.0"},吵闹鬼:{dmg:"mental",roles:["sustain","support"],euphoria:!1,version:"1.0"},兔毛手袋:{dmg:"mental",roles:["heal","sustain","debuff","control"],euphoria:!0,version:"1.0"},远旅:{dmg:"mental",roles:["sub-dps","control","counter","impromptu"],euphoria:!0,version:"1.0"},喀嚓喀嚓:{dmg:"mental",roles:["sub-dps","debuff"],euphoria:!1,version:"1.0"},哒哒达利:{dmg:"mental",roles:["support"],euphoria:!1,version:"1.0"},温妮弗雷德:{dmg:"reality",roles:["dps","bloodtithe","ultimate"],euphoria:!0,version:"1.0"},新巴别塔:{dmg:"reality",roles:["shield","sustain","counter"],euphoria:!0,version:"1.0"},洋葱头:{dmg:"reality",roles:["sub-dps"],euphoria:!1,version:"1.0"},斯普特尼克:{dmg:"mental",roles:["sustain","counter","control"],euphoria:!1,version:"1.0"},小梅斯梅尔:{dmg:"mental",roles:["sub-dps","control"],euphoria:!1,version:"1.0"},埃里克:{dmg:"reality",roles:["sub-dps","debuff"],euphoria:!1,version:"1.0"},门:{dmg:"reality",roles:["support","shield"],euphoria:!1,version:"1.0"},梅兰妮:{dmg:"mental",roles:["dps","ultimate"],euphoria:!0,version:"1.1"},皮克勒斯:{dmg:"mental",roles:["support","sub-dps","extra-action"],euphoria:!0,version:"1.1"},挖掘艺术:{dmg:"mental",roles:["control","shield","debuff"],euphoria:!1,version:"1.1"},牙仙:{dmg:"mental",roles:["heal","sustain","debuff","impromptu"],euphoria:!0,version:"1.2"},洁西卡:{dmg:"reality",roles:["dps","poison"],euphoria:!0,version:"1.2"},金蜜儿:{dmg:"reality",roles:["dps"],euphoria:!1,version:"1.2"},恐怖通:{dmg:"mental",roles:["sub-dps","debuff"],euphoria:!1,version:"1.2"},伽菈波那:{dmg:"mental",roles:["dps","extra-action"],euphoria:!0,version:"1.3"},坎吉拉:{dmg:"mental",roles:["sub-dps","poison","debuff"],euphoria:!1,version:"1.3"},鬃毛沙砾:{dmg:"reality",roles:["support","debuff","ultimate"],euphoria:!0,version:"1.3"},37:{dmg:"mental",roles:["sub-dps","extra-action","pursuit"],euphoria:!0,version:"1.4"},6:{dmg:"mental",roles:["support","debuff","sustain"],euphoria:!0,version:"1.4"},可燃点:{dmg:"reality",roles:["dps","burn","lingering-glow"],euphoria:!0,version:"1.5"},和平乌鲁:{dmg:"mental",roles:["support","burn"],euphoria:!1,version:"1.5"},爱兹拉:{dmg:"mental",roles:["shield","sustain","bloodtithe","dynamo"],euphoria:!0,version:"1.5"},沙丝绒:{dmg:"reality",roles:["support","sub-dps","counter"],euphoria:!1,version:"1.5"},曲娘:{dmg:"reality",roles:["dps","extra-action"],euphoria:!0,version:"1.6"},小叶尼塞:{dmg:"mental",roles:["heal","shield","sustain"],euphoria:!1,version:"1.6"},葛天:{dmg:"reality",roles:["support","debuff","ultimate"],euphoria:!0,version:"1.6"},伊索尔德:{dmg:"reality",roles:["support","sub-dps","burn","lingering-glow"],euphoria:!0,version:"1.7"},马库斯:{dmg:"mental",roles:["dps","rank-up"],euphoria:!0,version:"1.7"},维拉:{dmg:"mental",roles:["heal","support","sustain","rank-up"],euphoria:!0,version:"1.8"},阿夫西维:{dmg:"mental",roles:["support","heal"],euphoria:!1,version:"1.8"},北方哨歌:{dmg:"mental",roles:["dps","extra-action"],euphoria:!0,version:"1.8"},塞梅尔维斯:{dmg:"reality",roles:["support","sub-dps","bloodtithe"],euphoria:!0,version:"1.9"},露西:{dmg:"reality",roles:["dps","extra-action","dynamo"],euphoria:!0,version:"1.9"},罗蕾莱:{dmg:"mental",roles:["support","sub-dps"],euphoria:!1,version:"1.9"},卡卡尼亚:{dmg:"mental",roles:["sustain","support","sub-dps"],euphoria:!1,version:"1.9"},J:{dmg:"reality",roles:["shield","counter","burn","sustain"],euphoria:!0,version:"2.0"},先驱者:{dmg:"mental",roles:["shield","support"],euphoria:!1,version:"2.0"},环状水星:{dmg:"mental",roles:["support","rank-up"],euphoria:!0,version:"2.0"},蓝手帕:{dmg:"mental",roles:["support","debuff","poison"],euphoria:!0,version:"2.1"},数羊羔:{dmg:"mental",roles:["shield","heal","sustain"],euphoria:!1,version:"2.1"},阿尔古斯:{dmg:"reality",roles:["sub-dps","debuff","rank-up"],euphoria:!0,version:"2.1"},天使娜娜:{dmg:"mental",roles:["dps","extra-action","ultimate","control"],euphoria:!0,version:"2.2"},邓肯先生:{dmg:"reality",roles:["sub-dps","counter"],euphoria:!1,version:"2.2"},白朗姆:{dmg:"reality",roles:["control","support"],euphoria:!1,version:"2.2"},洛佩拉:{dmg:"reality",roles:["support","burn","extra-action","heal"],euphoria:!0,version:"2.2"},笃笃骨:{dmg:"mental",roles:["dps","poison"],euphoria:!0,version:"2.3"},纸信圈儿:{dmg:"reality",roles:["support","sub-dps","extra-action"],euphoria:!1,version:"2.3"},宽檐帽:{dmg:"mental",roles:["support","extra-action"],euphoria:!1,version:"2.3"},芭卡洛儿:{dmg:"mental",roles:["dps","impromptu","support"],euphoria:!1,version:"2.4"},图图石子:{dmg:"mental",roles:["heal","sustain","extra-action","support"],euphoria:!1,version:"2.4"},梁月:{dmg:"reality",roles:["dps","extra-action"],euphoria:!0,version:"2.5"},空脑袋:{dmg:"mental",roles:["heal","sustain","support"],euphoria:!1,version:"2.5"},菲林士多:{dmg:"mental",roles:["dps","ultimate","extra-action"],euphoria:!0,version:"2.5"},虚构集:{dmg:"reality",roles:["dps","ultimate"],euphoria:!0,version:"2.6"},阿莱夫:{dmg:"mental",roles:["support","impromptu","sub-dps"],euphoria:!1,version:"2.6"},冷周六:{dmg:"mental",roles:["dps","ultimate","control"],euphoria:!0,version:"2.7"},命名日:{dmg:"mental",roles:["support","sub-dps","ultimate"],euphoria:!1,version:"2.7"},库珀花环:{dmg:"mental",roles:["shield","sustain","support","impromptu"],euphoria:!1,version:"2.7"},诺谛卡:{dmg:"reality",roles:["dps","bloodtithe"],euphoria:!0,version:"2.8"},乌尔里希:{dmg:"reality",roles:["support","sub-dps","dynamo","extra-action"],euphoria:!0,version:"2.8"},嚼嚼松果:{dmg:"reality",roles:["dps","ultimate"],euphoria:!1,version:"2.8"},莫莉德尔:{dmg:"reality",roles:["support","ultimate","counter"],euphoria:!0,version:"2.8"},玛丽安娜:{dmg:"reality",roles:["sub-dps","support","bloodtithe"],euphoria:!1,version:"3.0"},卡戎:{dmg:"mental",roles:["support","dynamo","extra-action"],euphoria:!1,version:"3.0"},"艾吉奥·奥迪托雷":{dmg:"reality",roles:["dps","extra-action","poison","counter"],euphoria:!1,version:"S01"},卡珊德拉:{dmg:"reality",roles:["sub-dps","support","extra-action","ultimate"],euphoria:!1,version:"S01"},阿利克西欧斯:{dmg:"reality",roles:["dps","ultimate"],euphoria:!1,version:"S01"},野树莓:{dmg:"reality",roles:["heal","sustain","support","bloodtithe"],euphoria:!1,version:"3.1"},告死鸟:{dmg:"mental",roles:["dps","dynamo","extra-action"],euphoria:!1,version:"3.1"},贝丽尔:{dmg:"mental",roles:["dps","lingering-glow","extra-action","rank-up"],euphoria:!1,version:"3.2"},灰调蓝:{dmg:"mental",roles:["dps","dynamo","extra-action"],euphoria:!1,version:"3.2"},玛尔纱:{dmg:"reality",roles:["shield","sustain","support","lingering-glow"],euphoria:!1,version:"3.3"},伊戈尔:{dmg:"reality",roles:["dps","ultimate","extra-action"],euphoria:!1,version:"3.3"},鹭鸶剪:{dmg:"reality",roles:["dps","impromptu"],euphoria:!1,version:"3.4"},芦草结:{dmg:"mental",roles:["support"],euphoria:!1,version:"3.4"},程和光:{dmg:"reality",roles:["sub-dps","support","extra-action"],euphoria:!1,version:"3.4"},洛伦兹蝴蝶:{dmg:"mental",roles:["support","sub-dps","lingering-glow"],euphoria:!1,version:"3.5"},"《湖边的女人》":{dmg:"mental",roles:["sub-dps","support"],euphoria:!1,version:"3.5"},拉莫纳:{dmg:"mental",roles:["dps","poison"],euphoria:!1,version:"3.5"},哑谜:{dmg:"reality",roles:["shield","sustain","support","dynamo"],euphoria:!1,version:"3.6"},小瑞安侬:{dmg:"mental",roles:["support","sustain"],euphoria:!1,version:"3.7"},珐琅眼:{dmg:"reality",roles:["dps","conduit","support"],euphoria:!1,version:"3.7"},银装小春雀儿:{dmg:"reality",roles:["sub-dps","support","ultimate","extra-action"],euphoria:!1,version:"3.7"},无名者:{dmg:"mental",roles:["dps","ultimate"],euphoria:!1,version:"3.7"},回声谣:{dmg:"reality",roles:["heal","sustain","support","conduit"],euphoria:!1,version:"3.8"},奠基石:{dmg:"reality",roles:["dps","counter","shield"],euphoria:!1,version:"3.8"},双生舞伶:{dmg:"reality",roles:["dps","conduit"],euphoria:!1,version:"S02"},诺拉:{dmg:"reality",roles:["support","sub-dps"],euphoria:!1,version:"S02"},赫多涅:{dmg:"reality",roles:["support","sub-dps","conduit"],euphoria:!1,version:"3.9"},纳西索斯:{dmg:"mental",roles:["heal","sustain","support","ultimate"],euphoria:!1,version:"3.9"},狩勋女巫红弩箭:{dmg:"reality",roles:["dps","pursuit","extra-action"],euphoria:!1,version:"4.0"},格林杜尔:{dmg:"reality",roles:["sub-dps","support","extra-action"],euphoria:!1,version:"4.0"},德雷克:{dmg:"mental",roles:["sub-dps","support","lingering-glow"],euphoria:!1,version:"4.0"},佩施塔:{dmg:"reality",roles:["heal","sustain","support","pursuit"],euphoria:!1,version:"4.1"},伊芙琳:{dmg:"reality",roles:["dps","ultimate"],euphoria:!1,version:"4.1"},爱丝琳:{dmg:"reality",roles:["support","bloodtithe"],euphoria:!1,version:"4.2"},波泽蒂:{dmg:"reality",roles:["dps","bloodtithe"],euphoria:!1,version:"4.2"}};function wn(e,t){return e==="mental"?t==="zh"?"精神创伤":"Mental DMG":t==="zh"?"现实创伤":"Reality DMG"}function _n(e,t){return(e||[]).map(a=>{let n=Ia[a];return n?t==="zh"?n.zh:n.en:a})}function Ln(e,t=E()){let a="https://uttu.merui.net/profiles",n=te(e);if(n){let c=Dn[n.name]||{dmg:"reality",roles:["dps"],euphoria:!1,version:""},l=t==="zh"?n.name:n.en||n.name,p=t==="zh"?`https://res1999.huijiwiki.com/wiki/${encodeURIComponent(n.name)}`:`https://reverse1999.fandom.com/wiki/${encodeURIComponent(String(n.en||n.name).replace(/ /g,"_"))}`;return{...n,cn:n.name,en:n.en,displayName:l,dmg:c.dmg,dmgLabel:wn(c.dmg,t),roles:[...c.roles],roleLabels:_n(c.roles,t),euphoria:!!c.euphoria,version:c.version,wikiUrl:p,uttuUrl:a}}let o=pt(e);if(o){let c=["impromptu","dps"],l=t==="zh"?o.cn:o.en,p=t==="zh"?"https://res1999.huijiwiki.com/wiki/%E5%8D%B3%E5%85%B4%E5%92%92%E8%AF%AD":"https://reverse1999.fandom.com/wiki/Impromptu_Incantation";return{id:null,name:o.cn,cn:o.cn,en:o.en,aff:o.aff||"unknown",star:6,portrait:"",displayName:l,dmg:"mental",dmgLabel:wn("mental",t),roles:c,roleLabels:_n(c,t),euphoria:!1,version:"2.4",wikiUrl:p,uttuUrl:a}}return null}var kn=["impromptu","bloodtithe","dynamo","lingering-glow","conduit","pursuit","poison","burn","rank-up","extra-action","ultimate","counter","shield"],pr=new Map([["impromptu",1.35],["bloodtithe",1.35],["dynamo",1.35],["lingering-glow",1.35],["conduit",1.35],["pursuit",1.35],["poison",1.3],["burn",1.25],["rank-up",1.25],["extra-action",1],["ultimate",1],["counter",1.05],["shield",.85]]);function Rn(e,t="",a=E()){let n=Ve(e,t),o=new Map,c=new Map,l=(h,y)=>{let v=pr.get(h);v&&o.set(h,(o.get(h)||0)+y*v)},p=(h,y,v)=>{if(!h)return;let S=Dn[h.name];if(S?.roles)for(let A of S.roles)l(A,y);v&&h.aff&&h.aff!=="unknown"&&c.set(h.aff,(c.get(h.aff)||0)+1)},u=new Set;for(let h of n)if(h.type==="char"&&h.char)u.add(h.char.id),p(h.char,1.5,!0);else if(h.type==="archetype"&&h.special)l("impromptu",3.5),h.special.aff&&h.special.aff!=="unknown"&&c.set(h.special.aff,(c.get(h.special.aff)||0)+1);else if(h.type==="flex"&&Array.isArray(h.chars)&&h.chars.length){let y=.9/h.chars.length;for(let S of h.chars)p(S,y,!1);let v=new Set(h.chars.map(S=>S.aff).filter(S=>S&&S!=="unknown"));if(v.size===1){let S=[...v][0];c.set(S,(c.get(S)||0)+1)}}let m=String(t??"").trim();if(m){let h=m.split(/[/／+、,，]/).map(y=>y.trim()).filter(Boolean);for(let y of h){let v=pt(y);if(v){l("impromptu",3.5),c.size===0&&v.aff&&v.aff!=="unknown"&&c.set(v.aff,(c.get(v.aff)||0)+1);continue}let S=te(y);S&&p(S,1.8,!u.has(S.id)&&c.size===0)}}let f=[...o.entries()].filter(([,h])=>h>=1.2).sort((h,y)=>Math.abs(y[1]-h[1])>.05?y[1]-h[1]:kn.indexOf(h[0])-kn.indexOf(y[0])),d=[];for(let[h,y]of f){if(d.length>=2||d.length===1&&y<f[0][1]*.45)break;h==="shield"&&d.length>=1&&!d.includes("counter")||d.push(h)}let b=d.map(h=>{let y=Ia[h];return{key:h,label:y?a==="zh"?y.zh:y.en:h}}),g=[...c.entries()].sort((h,y)=>y[1]-h[1]).map(([h,y])=>{let v=ge[h]||ge.unknown;return{aff:h,label:a==="zh"?v.label:v.enLabel,count:y}});return{archetypes:b,afflatusCounts:g}}var Jt={en:new Map,zh:new Map},In=new Map,Xt={en:[],zh:[]},_s=new Map,ks=[];function Ba(e){return String(e||E()).trim().toLowerCase().startsWith("en")?"en":"zh"}function Bn(e,t,a,n){let o=Ba(e);if(t&&typeof t=="object"){let c=Jt[o];c.clear();for(let[l,p]of Object.entries(t))c.set(l,p),_s.set(l,p);if(c.has("生命的饥馑")&&!c.has("生命的饥谨")){let l=c.get("生命的饥馑");c.set("生命的饥谨",l),_s.set("生命的饥谨",l)}}if(a&&typeof a=="object")for(let[c,l]of Object.entries(a))In.set(String(c).toLowerCase(),l);Array.isArray(n)&&(Xt[o]=n,ks.length=0,ks.push(...n))}function ur(e){if(Jt[e].size)return Jt[e];let t=e==="en"?"zh":"en";return Jt[t].size?Jt[t]:_s}function mr(e){if(Xt[e].length)return Xt[e];let t=e==="en"?"zh":"en";return Xt[t].length?Xt[t]:ks}function Fn(e,t){let a=String(e??"").trim();if(!a)return null;let n=ur(t),o=n.get(a);if(!o){let c=In.get(a.toLowerCase());c&&(o=n.get(c))}return o||null}function Nn(e,t=E()){let a=Ba(t),n=Fn(e,a);return n?{turns:n.turns,nameEn:n.nameEn,modeTag:n.modeTag||"",battlefield:n.battlefield||"",favoredText:n.favoredText||"",envRules:n.envRules||[],passives:n.passives||[],counterTips:n.counterTips||[],thresholds:n.thresholds||[]}:null}function Cs(e,t,a=E()){let n=Ba(a),c=Fn(e,n)?.thresholds||null;if(!Array.isArray(c)||c.length===0)return{currentStage:0,roman:"",scoreLabel:"",desc:"",nextStage:null,thresholds:[]};let l=Number(typeof t=="string"?t.replace(/,/g,"").trim():t),p=Number.isFinite(l)?l:0,u=0,m=c.map((b,g)=>{let h=Number(b.minScore)||0,y=p>=h;return y&&(u=g+1),{stage:g+1,roman:b.roman||"",minScore:h,score:b.score,scoreLabel:b.score,desc:b.desc,reached:y}}),f=u>0?m[u-1]:null,d=u<m.length?m[u]:null;return{currentStage:u,roman:f?f.roman:"",scoreLabel:f?f.scoreLabel:"",desc:f?f.desc:"",nextStage:d?{roman:d.roman,minScore:d.minScore,scoreLabel:d.scoreLabel,desc:d.desc}:null,thresholds:m}}function ws(e){return e?{stageNo:e.stageNo,code:e.code,name:e.name||e.nameCn||e.nameEn||"",modeTag:e.modeTag||"",enemies:e.enemies||"",envRules:e.envRules||[],passives:e.passives||[],counterTips:e.counterTips||[]}:null}function zn(e,t=E()){if(e==null)return null;let a=Ba(t),n=mr(a);if(typeof e=="number"){let m=n.find(f=>f.stageNo===e)||null;return ws(m)}let c=(typeof e=="string"?e:String(e.name||"")).toLowerCase(),l=n.find(m=>(m.match||[]).some(f=>c.includes(String(f).toLowerCase())));if(l)return ws(l);let p=Number(typeof e=="object"?e.stage_no||e.stageNo:e),u=n.find(m=>m.stageNo===p)||null;return ws(u)}var Es=[{key:"全部",zh:"全部",en:"All",shortEn:"All"},{key:"攻击",zh:"攻击",en:"ATK",shortEn:"ATK",wikiTagId:"1"},{key:"暴击",zh:"暴击",en:"Critical",shortEn:"Crit",wikiTagId:"2"},{key:"辅助",zh:"辅助",en:"Support",shortEn:"Support",wikiTagId:"5"},{key:"生存",zh:"生存",en:"Survival",shortEn:"Survival",wikiTagId:"4"},{key:"治疗",zh:"治疗",en:"Heal",shortEn:"Healing",wikiTagId:"3"}],Qt=new Map;for(let e of Es)Qt.set(e.key,e),Qt.set(e.en.toLowerCase(),e),Qt.set(e.shortEn.toLowerCase(),e);var jn={攻击力:"ATK",生命值:"HP",暴击率:"Critical Rate",暴击创伤:"Critical DMG",创伤加成:"DMG Bonus",受创减免:"DMG Taken Reduction",受创回复:"DMG Heal",术法威力:"Incantation Might",仪式威力:"Ultimate Might",治疗率:"Healing Done",现实防御:"Reality DEF",精神防御:"Mental DEF"},ut=[{id:"1583",name:"柔软的誓言",en:"A Sapling's Resolve",star:6,version:"4.2",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1582",name:"食梦者之梦",en:"The Dream-Eater's Dream",star:6,version:"4.2",stat:"暴击创伤",statEn:"Critical DMG",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1581",name:"可食用谜题",en:"An Edible Puzzle",star:6,version:"4.1",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1580",name:"纯洁的棺床",en:"The Coffin of Purity",star:6,version:"4.1",stat:"受创回复",statEn:"DMG Heal",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3200,rDef:160,mDef:160}},{id:"1579",name:"灵知当齐一",en:"Flows in All Things Alike",star:6,version:"4.0",stat:"攻击力",statEn:"ATK",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1578",name:"宿命之向背",en:"To Choose Against Fate",star:6,version:"4.0",stat:"暴击创伤",statEn:"Critical DMG",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1577",name:"立于风暴脊",en:"Atop the Tempest",star:6,version:"4.0",stat:"攻击力",statEn:"ATK",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:3e3,rDef:150,mDef:150}},{id:"1576",name:"拢于心潮间",en:"Tides Held Within",star:6,version:"3.9",stat:"攻击力",statEn:"ATK",tags:["治疗","辅助"],tagsEn:["Heal","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1575",name:"宣告以弦鸣",en:"Arrow of Verdict",star:6,version:"3.9",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:3200,rDef:150,mDef:150}},{id:"1574",name:"光影的栖所",en:"Where Light and Shadows Rest",star:6,version:"3.8",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2800,rDef:160,mDef:160}},{id:"1573",name:"光之外的梦",en:"A Dream Beyond Light",star:6,version:"3.8",stat:"攻击力",statEn:"ATK",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1572",name:"科学编舞法",en:"The Dance of Science",star:6,version:"s02",stat:"暴击创伤",statEn:"Critical DMG",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:3e3,rDef:160,mDef:140}},{id:"1571",name:"艺术原子能",en:"The Art of Atoms",star:6,version:"s02",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:3e3,rDef:140,mDef:160}},{id:"1570",name:"圣歌应缄默",en:"The Silent Anthem",star:6,version:"3.7",stat:"暴击创伤",statEn:"Critical DMG",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:3e3,rDef:160,mDef:140}},{id:"1569",name:"蜕至我为我",en:"Until I Am Me",star:6,version:"3.7",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:3e3,rDef:140,mDef:160}},{id:"1568",name:"昨日雨声轻",en:"The Soft Rain of Yesterday",star:6,version:"3.7",stat:"受创减免",statEn:"DMG Taken Reduction",tags:["辅助"],tagsEn:["Support"],stats60:{atk:390,hp:3e3,rDef:160,mDef:160}},{id:"1567",name:"解答的边界",en:"The Riddle's Limit",star:6,version:"3.6",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:3200,rDef:140,mDef:140}},{id:"1566",name:"世界多喧闹",en:"Drown Out the Hustle",star:6,version:"3.5",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:2800,rDef:140,mDef:160}},{id:"1565",name:"振翅一瞬间",en:"The Fluttering Moment",star:6,version:"3.5",stat:"暴击率",statEn:"Critical Rate",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:2800,rDef:160,mDef:140}},{id:"1564",name:"功名尘与土",en:"All Honor is but Dust",star:6,version:"3.4",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:2600,rDef:150,mDef:150}},{id:"1563",name:"天地一悠游",en:"Wayfarer of the Dao",star:6,version:"3.4",stat:"暴击创伤",statEn:"Critical DMG",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:390,hp:2800,rDef:150,mDef:150}},{id:"1562",name:"行至阿刻戎",en:"Across the Acheron",star:6,version:"3.3",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2800,rDef:150,mDef:150}},{id:"1561",name:"我心如赤焰",en:"Singleness of Heart",star:6,version:"3.3",stat:"暴击率",statEn:"Critical Rate",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1560",name:"无意识梦魇",en:"Shadows in the Subconscious",star:6,version:"3.2",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:370,hp:2600,rDef:160,mDef:160}},{id:"1559",name:"跃过命运线",en:"Her Willful Leap",star:6,version:"3.2",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1558",name:"千万次应验",en:"The Thousandfold Fate",star:6,version:"3.2",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:390,hp:2600,rDef:150,mDef:150}},{id:"1557",name:"生者的苦旅",en:"Bitter March of the Living",star:6,version:"3.1",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1556",name:"流浪即兴曲",en:"The Wandering Improviser",star:6,version:"3.1",stat:"生命值",statEn:"HP",tags:["治疗","生存","辅助"],tagsEn:["Heal","Survival","Support"],stats60:{atk:320,hp:3800,rDef:160,mDef:160}},{id:"1555",name:"汇入涓流中",en:"Into the Gentle Current",star:6,version:"s01",stat:"生命值",statEn:"HP",tags:["暴击","生存"],tagsEn:["Critical","Survival"],stats60:{atk:360,hp:3800,rDef:140,mDef:140}},{id:"1554",name:"向种子呢喃",en:"Buds Yet to Bloom",star:6,version:"3.0",stat:"暴击率",statEn:"Critical Rate",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1553",name:"归乡哀悼词",en:"Homecoming Lament",star:6,version:"3.0",stat:"生命值",statEn:"HP",tags:["暴击","生存"],tagsEn:["Critical","Survival"],stats60:{atk:360,hp:3800,rDef:140,mDef:140}},{id:"1552",name:"史诗的终点",en:"An Epic's End",star:6,version:"s01",stat:"攻击力",statEn:"ATK",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1551",name:"钟响于暮色",en:"As the Bell Tolls",star:6,version:"s01",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1550",name:"思维一激灵",en:"A Tingle of a Thought",star:6,version:"2.8",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1549",name:"家庭指导员",en:"Family Mentor",star:6,version:"2.8",stat:"生命值",statEn:"HP",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1548",name:"心音墓志铭",en:"Embrace the Past",star:6,version:"2.8",stat:"生命值",statEn:"HP",tags:["暴击","生存"],tagsEn:["Critical","Survival"],stats60:{atk:390,hp:4300,rDef:90,mDef:90}},{id:"1547",name:"春日轻步至",en:"Aurora After Winter",star:6,version:"2.7",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:360,hp:3e3,rDef:160,mDef:160}},{id:"1546",name:"双焦点问答",en:"Never-Ending Q&A",star:6,version:"2.7",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2800,rDef:150,mDef:150}},{id:"1545",name:"脑室即囚室",en:"Mental Cage",star:6,version:"2.6",stat:"术法威力",statEn:"Incantation Might",tags:["攻击","辅助"],tagsEn:["ATK","Support"],stats60:{atk:380,hp:2800,rDef:160,mDef:150}},{id:"1544",name:"最后的投掷",en:"The Final Roll",star:6,version:"2.6",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2800,rDef:150,mDef:160}},{id:"1543",name:"造梦的预演",en:"Rehearsal of Dreams",star:6,version:"2.5",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:2800,rDef:160,mDef:160}},{id:"1542",name:"收到请回答",en:"Ready on Call",star:6,version:"2.5",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:390,hp:2600,rDef:150,mDef:150}},{id:"1541",name:"惶然的贝壳",en:"Cracks in the Shell",star:6,version:"2.4",stat:"攻击力",statEn:"ATK",tags:["治疗","辅助"],tagsEn:["Heal","Support"],stats60:{atk:360,hp:2800,rDef:160,mDef:160}},{id:"1540",name:"离别变奏曲",en:"Addio Coda",star:6,version:"2.4",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2800,rDef:140,mDef:160}},{id:"1539",name:"秒针栖息地",en:"On the Hand of Time",star:6,version:"2.3",stat:"暴击创伤",statEn:"Critical DMG",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:160,mDef:160}},{id:"1538",name:"无韵律跳步",en:"Offbeat Strides",star:6,version:"2.3",stat:"攻击力",statEn:"ATK",tags:["攻击","生存"],tagsEn:["ATK","Survival"],stats60:{atk:360,hp:2800,rDef:160,mDef:160}},{id:"1537",name:"第三次信任",en:"The Third Commitment",star:6,version:"2.2",stat:"生命值",statEn:"HP",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:340,hp:2800,rDef:160,mDef:160}},{id:"1536",name:"非物质真情",en:"Transcendent Love",star:6,version:"2.2",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:390,hp:2600,rDef:150,mDef:150}},{id:"1535",name:"微渺的愿景",en:"Tiny Wish",star:6,version:"2.3",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:340,hp:3e3,rDef:160,mDef:160}},{id:"1534",name:"寻入夜深处",en:"Stray Off the Path",star:6,version:"2.1",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2600,rDef:150,mDef:150}},{id:"1533",name:"女佣看见了",en:"And the Maid Says",star:6,version:"2.1",stat:"暴击率",statEn:"Critical Rate",tags:["辅助","暴击"],tagsEn:["Support","Critical"],stats60:{atk:360,hp:2600,rDef:160,mDef:160}},{id:"1532",name:"漫行如泉流",en:"Starlight Wellspring",star:6,version:"2.0",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:380,hp:2200,rDef:150,mDef:170}},{id:"1531",name:"不可诉之轻",en:"The Unbearable Lightness",star:6,version:"2.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:370,hp:2200,rDef:170,mDef:160}},{id:"1530",name:"来自最深处",en:"From the Depths",star:6,version:"2.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击","生存"],tagsEn:["ATK","Survival"],stats60:{atk:380,hp:1600,rDef:180,mDef:190}},{id:"1529",name:"渐近的雨声",en:"Approaching Rain",star:6,version:"1.9",stat:"术法威力",statEn:"Incantation Might",tags:["生存"],tagsEn:["Survival"],stats60:{atk:340,hp:2800,rDef:190,mDef:150}},{id:"1528",name:"勇敢者赠言",en:"The Fighter's Best Wishes",star:6,version:"1.9",stat:"生命值",statEn:"HP",tags:["生存"],tagsEn:["Survival"],stats60:{atk:300,hp:2800,rDef:170,mDef:190}},{id:"1527",name:"行进的步音",en:"Steps Forward",star:6,version:"1.9",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:390,hp:2e3,rDef:160,mDef:160}},{id:"1526",name:"故尝试证明",en:"For Rehabilitation",star:6,version:"1.8",stat:"暴击率",statEn:"Critical Rate",tags:["暴击","攻击"],tagsEn:["Critical","ATK"],stats60:{atk:360,hp:2100,rDef:180,mDef:180}},{id:"1525",name:"黎明将到来",en:"Dawn Is Coming",star:6,version:"1.8",stat:"治疗率",statEn:"Healing Done",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:360,hp:2700,rDef:150,mDef:180}},{id:"1524",name:"另一个故事",en:"Another Story",star:6,version:"1.7",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2200,rDef:140,mDef:180}},{id:"1523",name:"敲响这窄门",en:"Knock on the Door",star:6,version:"1.7",stat:"暴击率",statEn:"Critical Rate",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:380,hp:2400,rDef:150,mDef:160}},{id:"1522",name:"此刻无新事",en:"Same Old Story",star:6,version:"1.6",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:370,hp:1900,rDef:160,mDef:170}},{id:"1521",name:"在四方城外",en:"Outside the City",star:6,version:"1.6",stat:"暴击率",statEn:"Critical Rate",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:370,hp:2400,rDef:170,mDef:160}},{id:"1515",name:"漫长悄悄话",en:"Long Night Talk",star:6,version:"1.5",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2e3,rDef:170,mDef:160}},{id:"1514",name:"请保持平衡",en:"Balance, Please",star:6,version:"1.4",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2200,rDef:170,mDef:170}},{id:"1513",name:"沉默与向往",en:"Silent and Adoring",star:6,version:"1.4",stat:"攻击力",statEn:"ATK",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:350,hp:2e3,rDef:170,mDef:170}},{id:"1512",name:"可度量之心",en:"The Carat of a Heart",star:6,version:"1.3",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:340,hp:2600,rDef:160,mDef:160}},{id:"1511",name:"在仙境之外",en:"Beyond Wonderland",star:6,version:"1.2",stat:"生命值",statEn:"HP",tags:["攻击","暴击","治疗"],tagsEn:["ATK","Critical","Heal"],stats60:{atk:350,hp:2600,rDef:150,mDef:160}},{id:"1510",name:"必要的记录",en:"His Bounden Duty",star:6,version:"1.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击","治疗"],tagsEn:["ATK","Heal"],stats60:{atk:410,hp:2e3,rDef:160,mDef:160}},{id:"1509",name:"大娱乐至上",en:"Luxurious Leisure",star:6,version:"1.1",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:380,hp:2200,rDef:170,mDef:170}},{id:"1508",name:"好奇心宝贝",en:"That Inquisitive Dear",star:6,version:"1.0",stat:"治疗率",statEn:"Healing Done",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:360,hp:2600,rDef:180,mDef:160}},{id:"1507",name:"掌声如雷鸣",en:"Thunderous Applause",star:6,version:"1.0",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:330,hp:2200,rDef:180,mDef:170}},{id:"1504",name:"夜色亵渎者",en:"Blasphemer of Night",star:6,version:"1.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:2200,rDef:180,mDef:180}},{id:"1503",name:"第二次生命",en:"Her Second Life",star:6,version:"1.0",stat:"攻击力",statEn:"ATK",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:350,hp:2800,rDef:120,mDef:220}},{id:"1502",name:"跳房子游戏",en:"Hopscotch",star:6,version:"1.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:370,hp:2200,rDef:150,mDef:200}},{id:"1501",name:"美丽新世界",en:"Brave New World",star:6,version:"1.0",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:370,hp:2200,rDef:200,mDef:150}},{id:"4104",name:"笑语欢声",en:"Laughter and Laughter",star:5,version:"1.0",stat:"受创减免",statEn:"DMG Taken Reduction",tags:["治疗","生存"],tagsEn:["Heal","Survival"],stats60:{atk:280,hp:2200,rDef:150,mDef:150}},{id:"4103",name:"自由的心",en:"A Free Heart",star:5,version:"1.0",stat:"生命值",statEn:"HP",tags:["生存"],tagsEn:["Survival"],stats60:{atk:260,hp:2200,rDef:160,mDef:160}},{id:"1454",name:"拾级所至",en:"Where the Stairs Lead",star:5,version:"4.2",stat:"攻击力",statEn:"ATK",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:340,hp:2200,rDef:120,mDef:120}},{id:"1453",name:"夜以继夜",en:"Night After Night",star:5,version:"4.2",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:260,hp:2800,rDef:140,mDef:140}},{id:"1452",name:"完满之路",en:"The Path to Perfection",star:5,version:"4.1",stat:"创伤加成",statEn:"DMG Bonus",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1451",name:"当下之喜",en:"Living in the Moment",star:5,version:"4.0",stat:"暴击率",statEn:"Critical Rate",tags:["暴击","辅助"],tagsEn:["Critical","Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1450",name:"以饰真相",en:"Dressing Up the Truth",star:5,version:"3.9",stat:"攻击力",statEn:"ATK",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:1800,rDef:120,mDef:120}},{id:"1449",name:"暂别旧夜",en:"Farewell to the Old Night",star:5,version:"3.8",stat:"生命值",statEn:"HP",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2200,rDef:120,mDef:120}},{id:"1448",name:"成长阵痛",en:"Growing Pains",star:5,version:"3.7",stat:"攻击力",statEn:"ATK",tags:["辅助"],tagsEn:["Support"],stats60:{atk:360,hp:1800,rDef:120,mDef:120}},{id:"1447",name:"天助自助",en:"Luck Be a Lady",star:5,version:"3.5",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:1800,rDef:120,mDef:120}},{id:"1446",name:"无事听风",en:"The Wind's Listener",star:5,version:"3.4",stat:"创伤加成",statEn:"DMG Bonus",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1445",name:"世多别离",en:"Parting's Quiet Lament",star:5,version:"3.3",stat:"暴击创伤",statEn:"Critical DMG",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1444",name:"“倒影”所指",en:"In Their Figures",star:5,version:"3.2",stat:"创伤加成",statEn:"DMG Bonus",tags:["辅助"],tagsEn:["Support"],stats60:{atk:340,hp:2e3,rDef:130,mDef:130}},{id:"1443",name:"碑文已逝",en:"Faded Epitaphs",star:5,version:"3.1",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1442",name:"偷天换日",en:"Substitutes and Simulacra",star:5,version:"3.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:260,hp:2600,rDef:140,mDef:140}},{id:"1441",name:"路边尘埃",en:"Dust on the Roadside",star:5,version:"2.8",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1440",name:"新旧歌谣",en:"Melodies Old and New",star:5,version:"2.7",stat:"生命值",statEn:"HP",tags:["治疗","辅助"],tagsEn:["Heal","Support"],stats60:{atk:260,hp:2600,rDef:150,mDef:150}},{id:"1439",name:"镜头注脚",en:"Off the Scene",star:5,version:"2.6",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:260,hp:2600,rDef:200,mDef:100}},{id:"1438",name:"惊魂拍档",en:"Your Friendly Exorcist",star:5,version:"2.5",stat:"攻击力",statEn:"ATK",tags:["辅助"],tagsEn:["Support"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1437",name:"纵情一曲",en:"Belt It Out",star:5,version:"2.4",stat:"攻击力",statEn:"ATK",tags:["辅助"],tagsEn:["Support"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1436",name:"迷途以外",en:"One with the Flow",star:5,version:"2.3",stat:"生命值",statEn:"HP",tags:["生存","辅助"],tagsEn:["Survival","Support"],stats60:{atk:280,hp:2400,rDef:150,mDef:150}},{id:"1435",name:"留置心底",en:"The Severed and the Rest",star:5,version:"2.2",stat:"精神防御",statEn:"Mental DEF",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1434",name:"落于现象",en:"Falling for a Sweet Phenomenon",star:5,version:"2.2",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:360,hp:1900,rDef:120,mDef:120}},{id:"1433",name:"无人问津",en:"The Loner",star:5,version:"2.1",stat:"生命值",statEn:"HP",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:280,hp:2600,rDef:140,mDef:140}},{id:"1432",name:"绘声绘色",en:"Spinning Yarns",star:5,version:"2.1",stat:"攻击力",statEn:"ATK",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:300,hp:2200,rDef:140,mDef:140}},{id:"1431",name:"自食苦果",en:"You Deserve It",star:5,version:"2.0",stat:"治疗率",statEn:"Healing Done",tags:["攻击","治疗"],tagsEn:["ATK","Heal"],stats60:{atk:330,hp:1900,rDef:150,mDef:130}},{id:"1430",name:"黯然失色",en:"Her Mournful Face",star:5,version:"2.0",stat:"攻击力",statEn:"ATK",tags:["攻击","治疗"],tagsEn:["ATK","Heal"],stats60:{atk:360,hp:1900,rDef:130,mDef:120}},{id:"1429",name:"踽踽独行",en:"Going Along Alone",star:5,version:"1.9",stat:"攻击力",statEn:"ATK",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:320,hp:2100,rDef:140,mDef:130}},{id:"1428",name:"形影相随",en:"In the Shadow",star:5,version:"1.9",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:360,hp:1100,rDef:150,mDef:140}},{id:"1427",name:"无声注视",en:"Silent Gaze",star:5,version:"1.8",stat:"攻击力",statEn:"ATK",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:310,hp:1800,rDef:150,mDef:140}},{id:"1426",name:"夜夜亦然",en:"Night After Night",star:5,version:"1.8",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:340,hp:1500,rDef:140,mDef:140}},{id:"1425",name:"齿轮之外",en:"Beyond the Gears",star:5,version:"1.7",stat:"仪式威力",statEn:"Ultimate Might",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:310,hp:2e3,rDef:140,mDef:150}},{id:"1424",name:"昨日往事",en:"His Tail",star:5,version:"1.7",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:320,hp:1900,rDef:140,mDef:140}},{id:"1423",name:"崭新一页",en:"A New Leaf",star:5,version:"1.6",stat:"受创减免",statEn:"DMG Taken Reduction",tags:["生存"],tagsEn:["Survival"],stats60:{atk:280,hp:2200,rDef:150,mDef:150}},{id:"1422",name:"茶歇时间",en:"Tea Break",star:5,version:"1.6",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:320,hp:1900,rDef:140,mDef:140}},{id:"1421",name:"勇往直前",en:"Let's Set Sail",star:5,version:"1.5",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:300,hp:2e3,rDef:150,mDef:140}},{id:"1420",name:"步此苦旅",en:"Take the Hard Journey",star:5,version:"1.5",stat:"治疗率",statEn:"Healing Done",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:280,hp:2e3,rDef:150,mDef:160}},{id:"1414",name:"荒唐余生",en:"Remaining Absurdity",star:5,version:"1.4",stat:"现实防御",statEn:"Reality DEF",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:280,hp:2e3,rDef:190,mDef:120}},{id:"1413",name:"食足餮满",en:"A Satisfied Eater",star:5,version:"1.4",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:310,hp:2e3,rDef:140,mDef:140}},{id:"1411",name:"远大前程",en:"Her Bright Future",star:5,version:"1.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:300,hp:2e3,rDef:150,mDef:140}},{id:"1407",name:"午后小憩",en:"An Afternoon Nap",star:5,version:"1.0",stat:"暴击率",statEn:"Critical Rate",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:280,hp:2e3,rDef:140,mDef:140}},{id:"1405",name:"示我以真",en:"Decode",star:5,version:"1.0",stat:"治疗率",statEn:"Healing Done",tags:["治疗","生存"],tagsEn:["Heal","Survival"],stats60:{atk:300,hp:1800,rDef:150,mDef:150}},{id:"1404",name:"无束无拘",en:"The Footloose",star:5,version:"1.0",stat:"仪式威力",statEn:"Ultimate Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:310,hp:2e3,rDef:140,mDef:140}},{id:"1402",name:"明日亦然",en:"Tomorrow Also",star:5,version:"1.0",stat:"暴击创伤",statEn:"Critical DMG",tags:["攻击","暴击"],tagsEn:["ATK","Critical"],stats60:{atk:290,hp:2e3,rDef:140,mDef:160}},{id:"1401",name:"心驰神往",en:"Yearning Desire",star:5,version:"1.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:300,hp:1800,rDef:160,mDef:140}},{id:"1310",name:"静谧",en:"Meek",star:4,version:"1.0",stat:"治疗率",statEn:"Healing Done",tags:["治疗"],tagsEn:["Heal"],stats60:{atk:210,hp:1400,rDef:110,mDef:110}},{id:"1309",name:"绿毒",en:"Venomous",star:4,version:"1.0",stat:"创伤加成",statEn:"DMG Bonus",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:220,hp:1200,rDef:120,mDef:110}},{id:"1308",name:"无餍",en:"Covet",star:4,version:"1.0",stat:"暴击率",statEn:"Critical Rate",tags:["暴击"],tagsEn:["Critical"],stats60:{atk:200,hp:1400,rDef:110,mDef:110}},{id:"1307",name:"崇奉",en:"Bow",star:4,version:"1.0",stat:"术法威力",statEn:"Incantation Might",tags:["攻击"],tagsEn:["ATK"],stats60:{atk:220,hp:1300,rDef:110,mDef:110}},{id:"1306",name:"领航",en:"Navigating",star:4,version:"1.0",stat:"受创减免",statEn:"DMG Taken Reduction",tags:["生存"],tagsEn:["Survival"],stats60:{atk:190,hp:1400,rDef:120,mDef:120}}],Fa={en:new Map,zh:new Map};function On(e,t){let a=String(e||"").trim().toLowerCase().startsWith("en")?"en":"zh";if(!t||typeof t!="object")return;let n=Fa[a];n.clear();for(let[o,c]of Object.entries(t))n.set(String(o),c)}var ea=new Map,At=new Map;for(let e of ut)ea.set(String(e.id),e),At.set(e.name.normalize("NFKC").trim().toLowerCase(),e),e.en&&At.set(e.en.normalize("NFKC").trim().toLowerCase(),e);var fr=new Map([["the unknown artist","1433"],["the carat of a heart","1512"]]);for(let[e,t]of fr.entries()){let a=ea.get(t);a&&!At.has(e)&&At.set(e,a)}function ta(e){return`./assets/psychubes/bg_${[4,5,6].includes(Number(e))?Number(e):6}.webp`}function mt(e){return`./assets/psychubes/${e}.webp`}function Re(e){if(e&&typeof e=="object"&&e.id)return ea.get(String(e.id))||e;let t=String(e??"").normalize("NFKC").trim();if(!t)return null;if(ea.has(t))return ea.get(t);let a=t.toLowerCase();if(At.has(a))return At.get(a);for(let n of ut)if(n.name.includes(t)||t.includes(n.name)||n.en&&n.en.toLowerCase()===a)return n;if(a.length>=4){for(let n of ut)if(n.en&&n.en.toLowerCase().includes(a))return n}return null}function ke(e,t=E()){let a=Re(e);return a?t==="zh"?a.name:a.en||a.name:String(e??"").trim()}function ft(e,t=E()){let a=typeof e=="object"&&e!==null?e:Re(e);if(!a){let n=String(e??"").trim();return t==="zh"?n:jn[n]||n}return t==="zh"?a.stat:a.statEn||jn[a.stat]||a.stat}function As(e,t=E()){let a=String(e??"").trim(),n=Qt.get(a)||Qt.get(a.toLowerCase());return n?t==="zh"?n.zh:n.en:a}function Hn(e,t){let a=String(t??"").normalize("NFKC").trim().toLowerCase();return a?e?!!(String(e.id||"").toLowerCase().includes(a)||String(e.name||"").normalize("NFKC").toLowerCase().includes(a)||String(e.en||"").normalize("NFKC").toLowerCase().includes(a)||String(e.stat||"").normalize("NFKC").toLowerCase().includes(a)||String(e.statEn||"").toLowerCase().includes(a)||String(e.version||"").toLowerCase().includes(a)||Array.isArray(e.tags)&&e.tags.some(n=>String(n).toLowerCase().includes(a))||Array.isArray(e.tagsEn)&&e.tagsEn.some(n=>String(n).toLowerCase().includes(a))):!1:!0}function Ms(e,t=E()){let a=Re(e);if(!a)return null;let n=String(t||E()).trim().toLowerCase().startsWith("en")?"en":"zh",o=Fa[n]?.get(String(a.id))||Fa.zh.get(String(a.id))||Fa.en.get(String(a.id))||null,c=ke(a,n),l=ft(a,n),p=n==="zh"?`https://res1999.huijiwiki.com/wiki/${encodeURIComponent(a.name)}`:`https://reverse1999.fandom.com/wiki/${encodeURIComponent(String(a.en||a.name).replace(/ /g,"_"))}`,u=o?.passive||"",m=o?.subStat||"";return{...a,displayName:c,displayStat:l,stats60:a.stats60?{...a.stats60,subStat:m,subStatEn:n==="en"?m:"",subStatZh:n==="zh"?m:""}:null,passiveEn:n==="en"?u:"",passiveZh:n==="zh"?u:"",passive:u,wikiUrl:p}}var aa={pos:{labelEn:"Pos Status",labelZh:"属性增益",badgeClass:"is-pos"},neg:{labelEn:"Neg Status",labelZh:"负面状态",badgeClass:"is-neg"},control:{labelEn:"Control",labelZh:"控制状态",badgeClass:"is-control"},stats:{labelEn:"Stats Down / Up",labelZh:"数值增减",badgeClass:"is-stats"},special:{labelEn:"Special / Force Field",labelZh:"特殊 / 术阵",badgeClass:"is-special"},boss:{labelEn:"Boss Mechanic",labelZh:"首领专属词条",badgeClass:"is-boss"}};function Gn(e){return String(e??"").normalize("NFKC").trim().replace(/^[\[\]【】「」『』]+|[\[\]【】「」『』]+$/g,"").replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/\s+/g," ").trim().toLowerCase()}var xs={en:new Map,zh:new Map};function Kn(e){return String(e||E()).trim().toLowerCase().startsWith("en")?"en":"zh"}function Un(e,t){let a=Kn(e);if(!Array.isArray(t))return;let n=xs[a];n.clear();for(let o of t){let c=[o.key,o.en,o.zh,...o.aliases||[]];for(let l of c){let p=Gn(l);p&&!n.has(p)&&n.set(p,o)}}}function Ts(e,t=E()){let a=Gn(e);if(!a)return null;let n=Kn(t),o=xs[n],c=xs[n==="en"?"zh":"en"],l=o.get(a)||c.get(a);if(!l)return null;let p=aa[l.category]||aa.special;return{...l,name:n==="zh"?l.zh:l.en,categoryLabel:n==="zh"?p.labelZh:p.labelEn,badgeClass:p.badgeClass,desc:l.desc??(n==="zh"?l.descZh:l.descEn)??""}}var Vn={en:{all:"All",pending:"Pending",approved:"Approved",rejected:"Rejected",removed:"Removed",local:"Local Archive"},zh:{all:"全部",pending:"待审核",approved:"已通过",rejected:"已拒绝",removed:"已移除",local:"本地存档"}},br=["all","pending","approved","rejected"],tt=20,U=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),gr=new Intl.DateTimeFormat("en-US",{dateStyle:"short",timeStyle:"short",timeZone:"Asia/Shanghai"}),hr=new Intl.DateTimeFormat("zh-CN",{dateStyle:"short",timeStyle:"short",timeZone:"Asia/Shanghai"});function ze(e){return e==="en"||e==="zh"?e:typeof e=="string"&&e.trim()?e.trim().toLowerCase().startsWith("zh")?"zh":"en":typeof E=="function"?E():typeof document<"u"&&document.body?.dataset?.lang==="zh"?"zh":"en"}function at(e){let t=ze(e);return typeof N=="function"?N(t):t!=="zh"}function yr(e){return at(e)?Vn.en:Vn.zh}function vr(e,t){return typeof V=="function"?V(e,t):typeof Ne=="function"?Ne(e):String(e??"").trim()}function Wn(e,t){let a=ze(t);if(typeof ae=="function"){let n=ae(e,a);if(n)return n}if(at(a)){if(e==="zero")return"All P0";if(e==="max")return"Max Portray"}else{if(e==="zero")return"全 0 塑造";if(e==="max")return"全满塑造"}return String(e??"")}function $r(e,t){if(!e)return"";let a=e instanceof Date?e:new Date(e);return Number.isFinite(a.getTime())?(t?gr:hr).format(a):String(e)}function Sr(e,t){let a=Date.parse(e?.created_at||""),n=Date.parse(t?.created_at||""),o=Number.isFinite(a),c=Number.isFinite(n);return o&&c&&n!==a?n-a:o!==c?c?1:-1:String(t?.id??"").localeCompare(String(e?.id??""))}function Na(e=ze()){let t=at(e),a=t?"Email (Optional)":"联系方式（选填）",n=t?"e.g. yourname@example.com":"例如：QQ 123456789 或邮箱",o=t?"Used by moderators to contact you via email if clarification is needed. Never shown publicly.":"若成绩有疑问，方便管理员联系你。联系方式仅审核管理员可见。";return`<div class="field">
  <label for="submissionContact">${U(a)}</label>
  <input id="submissionContact" name="contact" maxlength="120" inputmode="${t?"email":"text"}"
    placeholder="${U(n)}" aria-describedby="submissionContactHint">
  <span class="field-hint" id="submissionContactHint">${U(o)}</span>
</div>`}var Zo=Na();function Ds(e,t=ze()){let a=typeof e=="string"?e:(Array.isArray(e)?e[0]:e)?.contact;return a?`<p class="review-contact">${at(t)?"Contact: ":"联系方式："}${U(a)}</p>`:""}function Ls(e,t,a=ze()){let n=at(a),o=e.closest(".review-actions"),c=o.parentElement.querySelector(".rejection-form");if(c){c.elements.namedItem("reason").focus();return}let l=n?{ariaLabel:"Reject Submission",reasonLabel:"Rejection Reason",placeholder:"Enter 2–200 characters",hint:'The submitter can view this reason under "My Submissions".',cancel:"Cancel",confirm:"Confirm Reject",submitting:"Submitting…",lengthError:"Rejection reason must be 2–200 characters.",fallbackError:"Submission failed. Please try again."}:{ariaLabel:"拒绝成绩",reasonLabel:"拒绝理由",placeholder:"请填写 2–200 字",hint:"投稿者可以在「我的投稿」查看这条理由。",cancel:"取消",confirm:"确认拒绝",submitting:"正在提交…",lengthError:"拒绝理由需要 2–200 个字符。",fallbackError:"提交失败，请重试。"},p=document.createElement("form");p.className="rejection-form",p.noValidate=!0,p.setAttribute("aria-label",l.ariaLabel),p.innerHTML=`<label class="field">${U(l.reasonLabel)}
    <textarea name="reason" rows="3" maxlength="200" required placeholder="${U(l.placeholder)}"></textarea>
    <span class="field-hint">${U(l.hint)}</span>
  </label><p class="rejection-error" role="alert"></p>
  <div class="form-actions"><button type="button" class="outline-btn">${U(l.cancel)}</button>
    <button type="submit" class="danger-btn">${U(l.confirm)}</button></div>`;let u=p.elements.namedItem("reason"),m=p.querySelector('button[type="button"]'),f=p.querySelector('button[type="submit"]'),d=p.querySelector('[role="alert"]');function b(){p.remove(),e.isConnected&&e.focus()}m.addEventListener("click",b),p.addEventListener("keydown",g=>{g.key==="Escape"&&(g.preventDefault(),g.stopPropagation(),f.disabled||b())}),p.addEventListener("submit",async g=>{if(g.preventDefault(),g.stopPropagation(),f.disabled)return;let h=u.value.trim(),y=Array.from(h).length;if(y<2||y>200){d.textContent=l.lengthError,u.focus();return}d.textContent="",f.disabled=m.disabled=u.disabled=!0,f.textContent=l.submitting;try{await t(h),p.remove()}catch(v){d.textContent=v?.message||l.fallbackError,f.disabled=m.disabled=u.disabled=!1,f.textContent=l.confirm,u.focus()}}),o.after(p),u.focus()}function qn(e,{client:t,ownerId:a,table:n,columns:o,describe:c,offlineRows:l=null,onClearOffline:p=null,lang:u=ze()}={}){let m=ze(u),f=at(m),d=yr(m),b=Array.isArray(l),g=b?l:null,h=f?{heading:"My Submissions",subtitleOnline:"Track moderation progress for your current submitter identity. Guest submissions are stored per browser.",subtitleOffline:"Offline preview mode — showing submissions archived locally in this browser.",noIdentityTitle:"No submissions available to view",noIdentityBody:"Submit a score first, then return here to track review status and moderator notes.",filterAriaLabel:"Filter by review status",refresh:"Refresh ↻",clearOffline:"Clear Local Submissions",loading:"Loading submissions…",loadError:"Unable to load submission progress right now. Click Refresh to try again.",emptyOfflineTitle:"No local submissions yet",emptyOfflineBody:"Submit a run in offline preview mode to archive it locally in this browser.",emptyStatusTitle:"No submissions with this status",lineupPrefix:"Lineup · ",submittedPrefix:"Submitted ",rejectedLabel:"Rejection Reason: ",rejectedFallback:"No reason provided by moderator.",removedLabel:"Removal Reason: ",prevPage:"Previous",nextPage:"Next"}:{heading:"我的投稿",subtitleOnline:"查看当前投稿身份的审核进度。使用昵称投稿后，请在原浏览器查看。",subtitleOffline:"当前为离线预览模式，正在展示本浏览器中保存的本地存档投稿。",noIdentityTitle:"当前没有可查询的投稿",noIdentityBody:"提交成绩后，可以回到这里查看审核进度与管理员回复。",filterAriaLabel:"筛选审核状态",refresh:"刷新 ↻",clearOffline:"清空本地测试投稿",loading:"正在读取投稿…",loadError:"审核进度暂时无法读取，请点击刷新重试。",emptyOfflineTitle:"暂无本地测试投稿",emptyOfflineBody:"在离线预览模式下提交成绩后，会保存在本浏览器中并显示在这里。",emptyStatusTitle:"暂无此状态的投稿",lineupPrefix:"配队 · ",submittedPrefix:"投稿于 ",rejectedLabel:"拒绝理由：",rejectedFallback:"管理员未填写理由。",removedLabel:"移除原因：",prevPage:"上一页",nextPage:"下一页"};if(e.innerHTML=`<div class="section-header"><div><h2>${U(h.heading)}</h2>
    <p class="section-subtitle">${U(b?h.subtitleOffline:h.subtitleOnline)}</p>
    </div></div>`,!b&&(!t||!a)){e.insertAdjacentHTML("beforeend",`<div class="empty-state"><h3>${U(h.noIdentityTitle)}</h3><p>${U(h.noIdentityBody)}</p></div>`);return}let y=b&&g.length>0&&typeof p=="function";e.insertAdjacentHTML("beforeend",`<div class="moderation-tabs" role="group" aria-label="${U(h.filterAriaLabel)}">
    ${br.map(B=>`<button class="outline-btn" type="button" data-status-filter="${B}" aria-pressed="false">${U(d[B])}</button>`).join("")}
    <button class="text-link-btn" type="button" data-progress-refresh>${U(h.refresh)}</button>
    ${y?`<button class="text-link-btn" type="button" data-progress-clear-offline>${U(h.clearOffline)}</button>`:""}
  </div><div data-progress-list aria-live="polite"></div>`);let v="all",S=0,A=0,_=e.querySelector("[data-progress-list]"),M=[...e.querySelectorAll("[data-status-filter]")],$=e.querySelector("[data-progress-clear-offline]");function C(B,R){let G=f?", ":"、";if(!B.length){b&&(!g||g.length===0)?_.innerHTML=`<div class="empty-state"><h3>${U(h.emptyOfflineTitle)}</h3><p>${U(h.emptyOfflineBody)}</p></div>`:_.innerHTML=`<div class="empty-state"><h3>${U(h.emptyStatusTitle)}</h3></div>`;return}_.innerHTML=B.map(D=>{let T=typeof c=="function"?c(D):{title:D?.id||"",summary:""},w=D?.status||(b?"approved":"pending"),I=b||!!(D?.isLocal||D?.offline||D?._local),F=d[w]||w,W=(Array.isArray(D?.team)?D.team:[]).map(x=>vr(x,m)).filter(Boolean).join(G),ne=$r(D?.created_at,f),re=w==="rejected"?`<p class="submission-reason"><strong>${U(h.rejectedLabel)}</strong>${U(D.review_note||h.rejectedFallback)}</p>`:w==="removed"&&D?.review_note?`<p class="submission-reason"><strong>${U(h.removedLabel)}</strong>${U(D.review_note)}</p>`:"",se=I?`<span class="submission-status status-local" style="color:var(--gold,#e0b86a);border-color:currentColor">${U(d.local)}</span>`:"";return`<article class="review-card"><div class="review-top">
        <strong>${U(T?.title)}</strong>
        <span class="submission-badges" style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end">${se}<span class="submission-status status-${U(w)}">${U(F)}</span></span></div>
        <div class="review-meta">${U(T?.summary)}<br>${U(h.lineupPrefix)}${U(W)}${ne?`<br>${U(h.submittedPrefix)}${U(ne)}`:""}</div>${re}</article>`}).join(""),(S>0||R)&&_.insertAdjacentHTML("beforeend",`<div class="form-actions">
        <button class="outline-btn" type="button" data-progress-page="-1" ${S===0?"disabled":""}>${U(h.prevPage)}</button>
        <button class="outline-btn" type="button" data-progress-page="1" ${R?"":"disabled"}>${U(h.nextPage)}</button></div>`)}async function L(){let B=++A;for(let R of M){let G=R.dataset.statusFilter===v;R.setAttribute("aria-pressed",String(G)),R.classList.toggle("selected",G)}if(b){let R=[...g||[]].filter(T=>{let w=T?.status||"approved";return v==="all"?!0:w===v}).sort(Sr),G=S*tt,D=R.slice(G,G+tt+1);if(D.length===0&&S>0){S-=1,await L();return}C(D.slice(0,tt),D.length>tt);return}_.textContent=h.loading;try{let R=t.from(n).select(`id,status,review_note,created_at,${o}`).eq("player_id",a).order("created_at",{ascending:!1}).order("id",{ascending:!1});v!=="all"&&(R=R.eq("status",v));let{data:G,error:D}=await R.range(S*tt,(S+1)*tt);if(!e.isConnected||B!==A)return;if(D)throw D;if(G.length===0&&S>0){S-=1,await L();return}C(G.slice(0,tt),G.length>tt)}catch{e.isConnected&&B===A&&(_.textContent=h.loadError)}}for(let B of M)B.addEventListener("click",()=>{v=B.dataset.statusFilter,S=0,L()});e.querySelector("[data-progress-refresh]").addEventListener("click",()=>{L()}),$&&$.addEventListener("click",async()=>{if(!$.disabled){$.disabled=!0;try{let B=await p();if(!$.isConnected||!e.isConnected)return;g=Array.isArray(B)?B:[],g.length===0&&$.remove(),S=0,await L()}finally{$.isConnected&&($.disabled=!1)}}}),_.addEventListener("click",B=>{let R=B.target.closest("[data-progress-page]");!R||R.disabled||(S+=Number(R.dataset.progressPage),L())}),L()}var Mt=40;function Yn(e,t,a,n=ze()){let o=ze(n),c=at(o),l=(m,f)=>m.map(([d,b])=>`<option value="${U(d)}"${d===f?" selected":""}>${U(b)}</option>`).join(""),p=c?{nicknameLabel:"Timekeeper",nicknamePlaceholder:"Search nickname",allLocation:`All ${t}`,divisionLabel:"Portray Tier",allDivision:"All Portray Tiers",search:"Search",reset:"Clear"}:{nicknameLabel:"玩家昵称",nicknamePlaceholder:"搜昵称的一部分",allLocation:`全部${t}`,divisionLabel:"塑造分组",allDivision:"全部塑造",search:"搜索",reset:"清空"},u=[["zero",Wn("zero",o)],["max",Wn("max",o)]];return`<form class="moderation-filter">
    <div class="field"><label for="moderationNickname">${U(p.nicknameLabel)}</label>
      <input id="moderationNickname" name="name" type="search" maxlength="80" value="${U(e?.name)}" placeholder="${U(p.nicknamePlaceholder)}"></div>
    <div class="field"><label for="moderationLocation">${U(t)}</label>
      <select id="moderationLocation" name="location"><option value="">${U(p.allLocation)}</option>
        ${(a||[]).map(([m,f])=>`<optgroup label="${U(m)}">${l(f,e?.location)}</optgroup>`).join("")}
      </select></div>
    <div class="field"><label for="moderationDivision">${U(p.divisionLabel)}</label>
      <select id="moderationDivision" name="division"><option value="">${U(p.allDivision)}</option>
        ${l(u,e?.division)}
      </select></div>
    <div class="moderation-filter-actions"><button type="submit" class="outline-btn">${U(p.search)}</button>
      <button type="button" class="text-link-btn" data-moderation-reset>${U(p.reset)}</button></div>
  </form>`}function Zn(e,t,a,n){e.addEventListener("submit",o=>{o.preventDefault(),o.stopPropagation();let c=new FormData(e);Object.assign(a,{name:String(c.get("name")??"").trim(),location:String(c.get("location")??""),division:String(c.get("division")??""),page:0}),n()}),e.addEventListener("change",o=>{o.target.matches("select")&&e.requestSubmit()}),e.querySelector("[data-moderation-reset]").addEventListener("click",()=>{for(let o of["name","location","division"]){let c=e.elements.namedItem(o);c&&(c.value="")}e.requestSubmit()}),t.addEventListener("click",o=>{let c=o.target.closest("[data-moderation-page]");!c||c.disabled||(a.page+=Number(c.dataset.moderationPage),n())})}function Rs(e,t,a,n){t.name&&(e=e.ilike("display_name",`%${t.name.replace(/[\\%_]/g,"\\$&")}%`)),t.location&&(e=e.eq(a,t.location)),t.division&&(e=e.eq(n,t.division));let o=t.page*Mt;return e.order("created_at",{ascending:!1}).order("id",{ascending:!1}).range(o,o+Mt)}function Jn(e,t,a=ze()){if(e===0&&!t)return"";let n=at(a),o=n?"Previous":"上一页",c=n?`Page ${e+1}`:`第 ${e+1} 页`,l=n?"Next":"下一页";return`<div class="form-actions moderation-pagination">
    <button type="button" class="outline-btn" data-moderation-page="-1" ${e===0?"disabled":""}>${U(o)}</button>
    <span>${U(c)}</span>
    <button type="button" class="outline-btn" data-moderation-page="1" ${t?"":"disabled"}>${U(l)}</button>
  </div>`}var Qn=e=>String(e??"").normalize("NFKC").trim().toLowerCase(),wr=e=>e.map(t=>String(t??"").split(/[/／]/).map(a=>a.trim()));function _r(e){return e==="zh"||e==="en"?e:typeof e=="string"&&e.trim()?e.trim().toLowerCase().startsWith("zh")?"zh":"en":typeof document<"u"&&document.body?.dataset?.lang==="zh"?"zh":"en"}var Xn={en:{slotCount:"Please enter 1–4 deployed arcanist slots.",slotLength:"Each lineup slot may contain at most 40 characters.",multiFlex:'Please place "/" flex alternatives in only one lineup slot.',emptyChoice:'Please enter an arcanist name on both sides of "/".',duplicate:"Duplicate arcanists are not allowed in the lineup or flex alternatives."},zh:{slotCount:"请填写 1—4 个出战位置。",slotLength:"每个出战位置最多填写 40 个字符。",multiFlex:"请将 / 备选填写在同一个出战位置。",emptyChoice:"请填写 / 两侧的角色名。",duplicate:"配队和备选里不能重复填写同一角色。"}};function Ps(e,t){let a=Xn[_r(t)]||Xn.en;if(!Array.isArray(e)||e.length<1||e.length>4)throw new Error(a.slotCount);if(e.some(c=>Array.from(String(c??"")).length>40))throw new Error(a.slotLength);let n=wr(e);if(n.filter(c=>c.length>1).length>1)throw new Error(a.multiFlex);let o=n.flat().map(Qn);if(o.some(c=>!c))throw new Error(a.emptyChoice);if(new Set(o).size!==o.length)throw new Error(a.duplicate)}function xt(e){return Array.isArray(e)?e.map(Qn).sort().join("|"):""}var Fs={},sa=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Shanghai",dateStyle:"short"}),kr=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Shanghai",dateStyle:"short",timeStyle:"medium"});function Ie(e){return e==="en"||e==="zh"?e:typeof e=="string"&&e.trim()?e.trim().toLowerCase().startsWith("zh")?"zh":"en":typeof E=="function"?E():typeof document<"u"&&document.body?.dataset?.lang==="zh"?"zh":"en"}function st(e){let t=Ie(e);return typeof N=="function"?N(t):t!=="zh"}function Cr(e){return typeof q=="function"?q(e):String(e??"").normalize("NFKC").trim().toLowerCase()}function ei(e){return typeof Ne=="function"?Ne(e):String(e??"").trim()}function Ns(e,t){return typeof V=="function"?V(e,t):ei(e)}function Er(e,t){if(typeof $e=="function")return $e(e,t);let a=String(e??"").trim();if(!a)return"";let n=st(t)?" / ":"/";return a.split(/[/／、,+＋]+/).map(o=>Ns(o,t)).filter(Boolean).join(n)}function Oa(e,t){if(typeof me=="function")return me(e,t);let a=String(e??"").trim();return a?st(t)&&typeof $s=="function"&&$s(a)||a:""}function Is(e,t,a){let n=Ie(a);if(st(n)){if(typeof ae=="function"){let o=ae(e,n);if(o)return o}return e==="zero"?"All P0":e==="max"?"Max Portray":t?.[e]||String(e??"")}if(t?.[e])return t[e];if(typeof ae=="function"){let o=ae(e,n);if(o)return o}return e==="zero"?"全 0 塑造":e==="max"?"全满塑造":String(e??"")}function Bs(e,t,a){let n=Ie(a);if(st(n)){if(typeof be=="function"){let o=be(e,n);if(o)return o}return e==="new"?"Collector's Edition":e==="rerun"?"Anomaly Gallery":t?.[e]||String(e??"")}if(t?.[e])return t[e];if(typeof be=="function"){let o=be(e,n);if(o)return o}return e==="new"?"鉴藏者特版":e==="rerun"?"怪相档案":String(e??"")}function ti(e){return new Error(st(e)?"Please select a valid date.":"请选择有效日期。")}function Tt(){return sa.format(new Date)}function ai(e,t,a=Ie()){let n=new Date(`${e}T12:00:00+08:00`);if(!/^\d{4}-\d{2}-\d{2}$/.test(e)||!Number.isFinite(n.getTime())||sa.format(n)!==e)throw ti(a);return sa.format(new Date(n.getTime()+t*24*60*60*1e3))}function Dt(e){if(!e)return"";let t=e instanceof Date?e:new Date(e);return Number.isFinite(t.getTime())?kr.format(t):""}function si(e,t=Ie(),a={}){let n=Dt(e);return n?a===!0||!!a?.full?n:n.split(" ")[1]||n:""}function zs(e,t=Ie()){let a=new Date(`${e}T00:00:00+08:00`);if(!/^\d{4}-\d{2}-\d{2}$/.test(e)||!Number.isFinite(a.getTime())||sa.format(a)!==e)throw ti(t);let n=new Date(a.getTime()+1440*60*1e3);return[a.toISOString(),n.toISOString()]}function js(e){if(!Array.isArray(e)||e.length===0)return Tt();let t="";for(let a of e){if(!a?.approved_at)continue;let n=new Date(a.approved_at);if(!Number.isFinite(n.getTime()))continue;let o=sa.format(n);(!t||o>t)&&(t=o)}return t||Tt()}function Os(e,{date:t,division:a="",mapIds:n=[]}={}){if(!Array.isArray(e))return[];let o=t||js(e),[c,l]=zs(o),p=Date.parse(c),u=Date.parse(l),m=n instanceof Set?n:Array.isArray(n)?new Set(n.filter(Boolean)):null,f=!!(m&&m.size>0),d=String(a??"").trim();return e.filter(b=>{if(!b?.approved_at)return!1;let g=Date.parse(b.approved_at);return!(!Number.isFinite(g)||g<p||g>=u||d&&b.division!==d||f&&!m.has(b.map_id))}).sort((b,g)=>{let h=Date.parse(g.approved_at)-Date.parse(b.approved_at);return h!==0?h:String(b.id??"").localeCompare(String(g.id??""))})}function Hs(e,t,a,n,o,c=Ie()){let l=Ie(c),p=st(l)?"en":"zh-CN",u=o instanceof Set?o:Array.isArray(o)?new Set(o):null,m=new Map;for(let f of e||[]){if(f.section!==t||f.edition!==a||f.division!==n)continue;let d=Cr(f.carry_name),b=m.get(d);b||(b={key:d,carry_name:Ns(f.carry_name,l),carry_cn:ei(f.carry_name),rawNames:new Set,mapBest:new Map},m.set(d,b)),b.rawNames.add(f.carry_name);for(let g of f.map_scores||[]){if(u&&!u.has(g.map_id))continue;let h=g.map_id||g.name,y=b.mapBest.get(h);(!y||BigInt(g.score||0)>BigInt(y.score||0))&&b.mapBest.set(h,g)}}return[...m.values()].filter(f=>f.mapBest.size).map(f=>{let d=[...f.mapBest.values()].sort((b,g)=>{let h=BigInt(g.score||0)-BigInt(b.score||0);if(h!==0n)return h>0n?1:-1;let y=Oa(b.name,l),v=Oa(g.name,l);return String(y).localeCompare(String(v),p)});return{carry_key:f.key,carry_name:f.carry_name,carry_cn:f.carry_cn,mergedAliases:f.rawNames.size>1?[...f.rawNames]:[],map_count:d.length,map_scores:d,total:d.reduce((b,g)=>b+BigInt(g.score||0),0n)}}).sort((f,d)=>f.total!==d.total?f.total>d.total?-1:1:d.map_count-f.map_count||String(f.carry_name).localeCompare(String(d.carry_name),p)||String(f.carry_key).localeCompare(String(d.carry_key)))}function za(e){let t=BigInt(e);return t<=999999999999999n?Number(t):t.toString()}function oe(e){let t=String(e??"");return/^[\s]*[=+\-@\t\r]/.test(t)?`'${t}`:t}function Ar(){try{if(typeof Fs<"u"&&Fs.url)return new URL("./xlsx-0.20.3.min.js",Fs.url).href}catch{}return"./xlsx-0.20.3.min.js"}var ja;function Mr(e=Ie()){if(typeof window<"u"&&window.XLSX?.writeFileXLSX)return Promise.resolve(window.XLSX);let t=st(e);return ja||(ja=new Promise((a,n)=>{let o=document.createElement("script");o.src=Ar(),o.onload=()=>{window.XLSX?.writeFileXLSX?a(window.XLSX):n(new Error(t?"Unable to initialize the Excel export component. Please try again.":"Excel 导出组件无法启动，请重试。"))},o.onerror=()=>{o.remove(),n(new Error(t?"Unable to load the Excel export component right now. Please try again.":"Excel 导出组件暂时无法加载，请重试。"))},document.head.append(o)}).catch(a=>{throw ja=void 0,a})),ja}async function Gs({date:e,divisions:t,maps:a,dailyRows:n,totals:o,divisionLabels:c={},sectionLabels:l={},canDownload:p,lang:u=Ie()}){let m=Ie(u),f=st(m),d=await Mr(m),b=d.utils.book_new(),g=new Map((a||[]).map(v=>[v.id,v])),h=(v,S,A,_)=>{let M=d.utils.aoa_to_sheet([S,...A]);M["!cols"]=_.map($=>({wch:$})),M["!autofilter"]={ref:M["!ref"]},d.utils.book_append_sheet(b,M,v)};if(n!==null)if(f){let v=["Approved (UTC+8)","Version","Edition","Boss","Portray","Timekeeper","Main DPS","Lineup","Score","Link"],S=n.map(A=>{let _=g.get(A.map_id),M=(A.team||[]).map($=>Ns($,"en")).join(", ");return[Dt(A.approved_at),oe(_?.edition),oe(Bs(_?.section,l,"en")),oe(Oa(_?.name,"en")),oe(Is(A.division,c,"en")),oe(A.display_name),oe(Er(A.carry,"en")),oe(M),za(A.score),oe(A.related_url||"")]});h("Daily Scores",v,S,[24,12,20,30,14,22,26,52,18,40])}else{let v=["通过时间（北京时间）","版本","分区","关卡","塑造","玩家昵称","主 C","阵容","积分","相关链接"],S=n.map(A=>{let _=g.get(A.map_id);return[Dt(A.approved_at),oe(_?.edition),oe(Bs(_?.section,l,"zh")),oe(_?.name),oe(Is(A.division,c,"zh")),oe(A.display_name),oe(A.carry),oe((A.team||[]).join("、")),za(A.score),oe(A.related_url||"")]});h("每日新分",v,S,[24,12,16,22,14,22,26,48,18,40])}if(o!==null){let v=new Set((a||[]).map(_=>_.id)),S=new Map;for(let _ of a||[]){let M=_.section==="new"?_.edition:"";S.set(`${_.section}/${M}`,{section:_.section,edition:M})}let A=[];for(let{section:_,edition:M}of S.values())for(let $ of t||[]){let C=Hs(o,_,M,$,v,m);for(let[L,B]of C.entries()){let R=new Map(B.map_scores.map(G=>[G.map_id,za(G.score)]));A.push([L+1,oe(Bs(_,l,m)),oe(M),oe(Is($,c,m)),oe(B.carry_name),za(B.total),B.map_count,...(a||[]).map(G=>R.get(G.id)??null)])}}f?h("Carry Totals",["Rank","Edition","Version","Portray","Main DPS","Total Score","Bosses",...(a||[]).map(_=>oe(`${_.edition} · ${Oa(_.name,"en")}`))],A,[10,20,12,14,26,18,10,...(a||[]).map(()=>28)]):h("主 C 总计",["排名","分区","版本","塑造","主 C","总积分","关卡数",...(a||[]).map(_=>oe(`${_.edition} · ${_.name}`))],A,[10,16,12,14,26,18,10,...(a||[]).map(()=>25)])}let y=f?`Manes-Bulletin-${e}.xlsx`:`鬃毛邮报-${e}.xlsx`;(typeof p!="function"||p())&&d.writeFileXLSX(b,y,{compression:!0})}var ni=new Set,Ha=new Map;function xr(e){return String(e??"").trim().toLowerCase().startsWith("en")?"en":"zh"}function Tr(){return String(globalThis.LEADERBOARD_CONFIG?.assetVersion||globalThis.__R1999_ASSET_VER__||"").trim()}function Dr(e){let t=Tr();return t?`${e}?v=${encodeURIComponent(t)}`:e}function Lr(e,t){if(!t||typeof t!="object")throw new Error(`Invalid language pack payload for ${e}`);t.dict&&gn(e,t.dict),(t.maneMechanics||t.fbMechanics)&&Bn(e,t.maneMechanics,t.maneEnToCn,t.fbMechanics),Array.isArray(t.glossary)&&Un(e,t.glossary),t.psychubeLore&&On(e,t.psychubeLore),ni.add(e)}async function Ks(e){let t=xr(e);if(ni.has(t))return;if(Ha.has(t))return Ha.get(t);let a=(async()=>{let n=null;if(globalThis.__R1999_BOOT_LANG__===t&&globalThis.__R1999_LANG_PROMISE__)try{n=await globalThis.__R1999_LANG_PROMISE__}catch{n=null}if(!n){let o=await fetch(Dr(`./data/lang-${t}.json`),{cache:"default"});if(!o.ok)throw new Error(`HTTP ${o.status} loading lang-${t}.json`);n=await o.json()}Lr(t,n)})().finally(()=>{Ha.delete(t)});return Ha.set(t,a),a}var bt=null,Us=null;async function Ft(){if(bt)return bt;if(!Us){let e=String(globalThis.LEADERBOARD_CONFIG?.assetVersion||globalThis.__R1999_ASSET_VER__||"").trim(),t=e?`./data/offline-snapshot.json?v=${encodeURIComponent(e)}`:"./data/offline-snapshot.json";Us=fetch(t,{cache:"default"}).then(a=>a.ok?a.json():{}).then(a=>(bt=a&&typeof a=="object"?a:{},bt)).catch(a=>(console.warn("Offline snapshot load failed:",a),bt={},bt))}return Us}var na=new Map;function fi(e,t){let a=t();if(a)return Promise.resolve(a);if(na.has(e))return na.get(e);let n=new Promise((o,c)=>{let l=String(globalThis.LEADERBOARD_CONFIG?.assetVersion||globalThis.__R1999_ASSET_VER__||"").trim(),p=document.createElement("script");p.src=l?`${e}?v=${encodeURIComponent(l)}`:e,p.async=!0,p.onload=()=>{let u=t();u?o(u):(na.delete(e),c(new Error(`Bundle did not initialize: ${e}`)))},p.onerror=()=>{na.delete(e),c(new Error(`Failed to load bundle: ${e}`))},document.head.appendChild(p)});return na.set(e,n),n}var bi=()=>fi("./ocr.bundle.js",()=>globalThis.__R1999_OCR__),Rr=()=>fi("./supabase.bundle.js",()=>globalThis.__R1999_SUPABASE__),O=e=>document.querySelector(e),s=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),k=(e,t,a=E())=>N(a)?e:t,gi=["beast","plant","star","mineral","spirit","intellect"],Nt=["zero","max"],Pr=["new","rerun"],Ir=["pending","approved","rejected","removed"],ii=["pending","approved","rejected","removed","historical"],Br={"fb-archive-record":{en:"this record",zh:"这条成绩",rpc:"archive_submission",arg:"p_submission_id"},"fb-archive-history":{en:"this archive entry",zh:"这条档案",rpc:"archive_historical_record",arg:"p_record_id"},"fb-archive-version":{en:"this cycle and its boards",zh:"这个版本及其榜单",rpc:"archive_version",arg:"p_version_id"}},la={"image/png":"png","image/jpeg":"jpg","image/webp":"webp"},Js=5*1024*1024,Fr=Math.floor(4.75*1024*1024),ts=30*1024*1024;function as(e){if(!e)return"";let t=String(e.type||"").toLowerCase().trim();if(t==="image/jpg"&&(t="image/jpeg"),la[t])return t;let a=String(e.name||"").toLowerCase();return a.endsWith(".png")?"image/png":a.endsWith(".jpg")||a.endsWith(".jpeg")?"image/jpeg":a.endsWith(".webp")?"image/webp":""}function We(e){return e>=1024*1024?`${(e/(1024*1024)).toFixed(2)} MB`:`${Math.max(1,Math.round(e/1024))} KB`}function Nr(e,t,a){return new Promise(n=>e.toBlob(n,t,a))}async function ss(e,t=E()){if(!e||!e.size)throw new Error(r("errProofRequired",{},t));let a=as(e);if(!a)throw new Error(r("errProofType",{},t));if(e.size>ts)throw new Error(k("Screenshot file exceeds 30 MB limit. Please trim or resize it first.","截图文件超过 30 MB 上限，请先裁剪或压缩后再上传。",t));let n=await Ai(e);if(e.size<=Js)return{uploadFile:e,mime:a,originalSize:e.size,finalSize:e.size,width:n.naturalWidth,height:n.naturalHeight,compressed:!1};let o=String(e.name||"proof").replace(/\.[^.]+$/,"")||"proof",c=[2560,1920,1600,1280],l=[["image/webp",.9],["image/webp",.82],["image/webp",.72],["image/jpeg",.9],["image/jpeg",.82],["image/jpeg",.72],["image/jpeg",.6]],p=n.naturalWidth,u=n.naturalHeight,m=document.createElement("canvas"),f=m.getContext("2d");if(!f)throw new Error(r("errProofSize",{},t));for(let d of c){let b=Math.min(1,d/Math.max(p,u));m.width=Math.max(1,Math.round(p*b)),m.height=Math.max(1,Math.round(u*b)),f.drawImage(n,0,0,m.width,m.height);for(let[g,h]of l){let y=await Nr(m,g,h);if(y&&y.size>0&&y.size<=Fr&&la[y.type])return{uploadFile:new File([y],`${o}.${la[y.type]}`,{type:y.type}),mime:y.type,originalSize:e.size,finalSize:y.size,width:p,height:u,compressed:!0}}}throw new Error(r("errProofSize",{},t))}var hi="r1999-offline-submissions-v1",zr=location.pathname.toLowerCase().includes("flashback")?"flashback":"mane";function pe(){return window.LEADERBOARD_CONFIG?.offlineFirst!==!1}var i={mode:zr,manePage:"scores",maneDaily:{date:"",division:"",map:""},fbPage:"leaderboard",dataSource:"offline",connected:!0,loading:!1,syncingLive:!1,errorNotice:"",session:null,user:null,profile:null,isAdmin:!1,maneSection:"new",maneTotalsEdition:"",maneDivision:"zero",maneMapId:"",maneRoleMode:"carry",maneCarry:"",maneAfflatus:"",maneQuery:"",manePlayerScope:"all",manePlayerDiv:"all",maneMaps:[],maneScores:[],maneTotals:[],maneDailyScores:[],fbVersionId:"",fbStageId:"",fbGroup:"zero",fbResonanceOnly:!1,fbRoleMode:"carry",fbCarry:"",fbAfflatus:"",fbQuery:"",fbCarryScope:"period",fbCarryMetric:"appearance_count",fbVersions:[],fbStages:[],fbRecords:[],fbApprovedRecords:[],fbPlayers:[],fbArchives:[],fbCarries:[],highlightRecordId:"",maneMechOpen:!1,fbMechOpen:!1,mobileFilterOpen:!1,intelCollapsed:typeof window<"u"&&window.innerWidth<=680,maneSelectedAppraisal:-1,psyAmpLevel:5,activePsyDossierId:"",posterTheme:"parchment",glossaryOpen:null,activeDossierModal:null},H=null,ri=null,oi=!1,Ua=!1,Ye="",He=new Map,P={chars:["","","",""],carries:[!1,!1,!1,!1],psychubes:["","","",""],resonanceCodes:["","","",""]},Y={open:!1,slotIndex:0,aff:"all",star:"all",query:"",choices:[]},ee={open:!1,slotIndex:0,charName:"",star:"all",tag:"全部",query:""},ca=e=>Ma(e),vt=e=>String(e||"").split(/[/／]/).map(t=>t.trim()).filter(Boolean),Gt=e=>!!e&&!ca(e)&&vt(e).length===1;function $t(e=E()){return{zero:ae("zero",e),max:ae("max",e)}}function Xs(e=E()){return{new:be("new",e),rerun:be("rerun",e)}}function yi(e=E()){return`<span class="resonance-tag">✦ ${s(r("res10FullBadge",{},e))}</span>`}function Wa(e){if(!e)return[];if(Array.isArray(e))return e.map(t=>String(t??"").trim());if(typeof e=="string")try{let t=JSON.parse(e);if(Array.isArray(t))return t.map(a=>String(a??"").trim())}catch{}return[]}function Ke(e){let t=Wa(e?.team_psychubes),a=Wa(e?.team_resonance_codes);return!t.length&&!a.length&&Array.isArray(e?.team_builds)&&(t=e.team_builds.map(n=>String(n?.psychube??"").trim()),a=e.team_builds.map(n=>String(n?.resonance_code??n?.resonanceCode??"").trim())),{psychubes:t,resonanceCodes:a}}function Qs(e,t=E()){return e?.isLocal?`<span class="local-record-tag">✦ ${s(r("localRecordTag",{},t))}</span>`:""}function en(e){let t=String(e??"").trim();if(!t)return"";let a=xa(t);if(a)return a;let n=te(t);return n?n.name:t}function da(e=[],t="",a=[],n=[]){let o=Array.isArray(e)?e:Wr(e),c=new Set(ue(t).map(q)),l=Wa(a),p=Wa(n);for(let u=0;u<4;u++){let m=String(o[u]??"").trim(),d=vt(m).map(en).filter(Boolean).join("/");P.chars[u]=d,P.carries[u]=Gt(d)&&c.has(q(d)),P.psychubes[u]=l[u]||"",P.resonanceCodes[u]=p[u]||""}}function tn(){let e=E(),t=[],a=[],n=[],o=[],c=new Set;for(let u=0;u<4;u++){let m=String(P.chars[u]||"").trim(),f=String(P.psychubes[u]||"").trim(),d=String(P.resonanceCodes[u]||"").trim();if(!m){if(f||d)throw new Error(r("errSlotMissingChar",{n:u+1},e));continue}if(Array.from(m).length>40)throw new Error(r("errSlotNameTooLong",{},e));for(let b of vt(m)){let g=q(b);if(c.has(g))throw new Error(r("errDuplicateMember",{name:V(b,e)},e));c.add(g)}if(d.length>160)throw new Error(r("errResTooLong",{},e));t.push(m),P.carries[u]&&Gt(m)&&a.push(m),n.push(f),o.push(d)}if(t.length<1||t.length>4)throw new Error(r("errTeamCount",{},e));if(!a.length)throw new Error(r("errCarryRequired",{},e));let l=n.some(Boolean),p=o.some(Boolean);return{team:t,carries:a,carry:a.join("/"),psychubes:n,resonanceCodes:o,hasPsychubes:l,hasResonance:p,hasAny:l||p}}function qa(e){let t=`${e?.code||""} ${e?.message||""} ${e?.details||""}`;return/team_psychubes|team_resonance_codes|42703|PGRST204|schema cache/i.test(t)}function ga(){try{let e=localStorage.getItem(hi);if(!e)return{mane:[],flashback:[]};let t=JSON.parse(e);return{mane:Array.isArray(t?.mane)?t.mane:[],flashback:Array.isArray(t?.flashback)?t.flashback:[]}}catch{return{mane:[],flashback:[]}}}function an(e){try{localStorage.setItem(hi,JSON.stringify({mane:Array.isArray(e?.mane)?e.mane:[],flashback:Array.isArray(e?.flashback)?e.flashback:[]}))}catch{}}function jr(e="all"){let t=ga();e==="mane"?t.mane=[]:e==="flashback"?t.flashback=[]:(t.mane=[],t.flashback=[]),an(t)}function je(e){return Array.isArray(e)?e.map(t=>({...t})):[]}function Or(e,t,a){let n=(e||[]).map(o=>({...o,map_scores:Array.isArray(o.map_scores)?o.map_scores.map(c=>({...c})):[]}));if(!t.length)return n;for(let o of t){let c=a.get(o.map_id);if(!c)continue;let l=c.section||"new",p=l==="new"&&c.edition||"",u=o.division,m=BigInt(o.score||0);for(let f of ue(o.carry)){let d=q(f),b=Ne(f),g=n.find(v=>v.section===l&&v.edition===p&&v.division===u&&q(v.carry_name)===d);g||(g={section:l,edition:p,division:u,carry_key:b,carry_name:b,total_score:"0",map_count:0,map_scores:[]},n.push(g));let h=g.map_scores.findIndex(v=>v.map_id===c.id),y={name:c.name,team:[...o.team||[]],score:String(m),map_id:c.id,player:o.display_name};h>=0?m>BigInt(g.map_scores[h].score||0)&&(g.map_scores[h]=y):g.map_scores.push(y),g.map_count=g.map_scores.length,g.total_score=String(g.map_scores.reduce((v,S)=>v+BigInt(S.score||0),0n))}}return n}function Ze(){let e=bt||{},t=ga(),a=t.mane.map(_=>({..._,isLocal:!0})),n=t.flashback.map(_=>({..._,isLocal:!0})),o=je(e.maneMaps).sort((_,M)=>String(M.edition).localeCompare(String(_.edition),"en",{numeric:!0})||_.position-M.position||String(_.name).localeCompare(String(M.name),"zh-CN")),c=new Map(o.map(_=>[_.id,_])),l=new Map,p=[...je(e.maneScores),...a];for(let _ of p){let M=xt((_.team||[]).map(q)),$=`${_.map_id}::${_.division}::${M}`,C=l.get($);(!C||Je(_,C)<0)&&l.set($,_)}let u=[...l.values()],m=[...a.map(_=>({..._,approved_at:_.approved_at||_.created_at})),...je(e.maneDailyScores)],f=Or(e.maneTotals,a,c),d=je(e.fbVersions).sort((_,M)=>String(M.code).localeCompare(String(_.code),"en",{numeric:!0})||Date.parse(M.created_at)-Date.parse(_.created_at)),b=je(e.fbStages),g=new Map(b.map(_=>[_.id,_])),h=new Map,y=[...je(e.fbRecords),...n];for(let _ of y){let M=_.team_key||xt(_.team||[]),$=`${_.stage_id}::${_.group_code}::${M}`,C=h.get($);(!C||ot(_,C)<0)&&h.set($,_)}let v=[...h.values()],S=je(e.fbPlayers),A=je(e.fbCarries);if(n.length){let _=v.filter(M=>M.isLocal);for(let M of _){let $=M.version_id||g.get(M.stage_id)?.version_id||null,C=M.player_id||`local-player:${le(M.display_name)}`;for(let L of[null,$]){let B=S.find(R=>R.version_id===L&&(R.player_id===C||le(R.display_name)===le(M.display_name)));B?B.appearance_count=Number(B.appearance_count||0)+1:S.push({version_id:L,player_id:C,display_name:M.display_name,appearance_count:1})}for(let L of ue(M.carry_name)){let B=q(L),R=Ne(L);for(let G of[null,$]){let D=A.find(T=>T.version_id===G&&q(T.carry_name)===B);if(!D)A.push({version_id:G,carry_name:R,challenge_count:1});else{let T=new Set(v.filter(w=>(!G||w.version_id===G)&&ue(w.carry_name).some(I=>q(I)===B)).map(w=>g.get(w.stage_id)?.challenge_id||w.stage_id));D.challenge_count=Math.max(Number(D.challenge_count||0),T.size)}}}}}i.maneMaps=o,i.maneScores=u,i.maneTotals=f,i.maneDailyScores=m,i.fbVersions=d,i.fbStages=b,i.fbRecords=v,i.fbApprovedRecords=[...je(e.fbApprovedRecords||e.fbRecords),...n],i.fbPlayers=S,i.fbCarries=A,i.fbArchives=je(e.fbArchives),Ya(),i.dataSource=pe()?"offline":"disconnected",i.connected=pe(),i.loading=!1,i.errorNotice=""}function Ya(){if(i.maneMapId){let a=i.maneMaps.find(n=>n.id===i.maneMapId);a&&a.section!==i.maneSection&&(i.maneSection=a.section)}let e=Be();if(e.some(a=>a.id===i.maneMapId)||(i.maneMapId=e[0]?.id||""),i.fbStageId){let a=i.fbStages.find(n=>n.id===i.fbStageId);a&&a.version_id!==i.fbVersionId&&(i.fbVersionId=a.version_id)}i.fbVersions.some(a=>a.id===i.fbVersionId)||(i.fbVersionId=i.fbVersions[0]?.id||"");let t=xe(i.fbVersionId);t.some(a=>a.id===i.fbStageId)||(i.fbStageId=t[0]?.id||"")}function sn(e,t="",a=E()){let n=Re(e);if(!n)return`<span class="psy-thumb is-fallback ${t}"><span>✦</span></span>`;let o=ke(n,a),c=ft(n,a);return`
    <span class="psy-thumb ${t}" title="${s(o)} (${n.star}★ · ${s(c)})">
      <img class="psy-thumb-bg" src="${s(ta(n.star))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
      <img class="psy-thumb-icon" src="${s(mt(n.id))}" alt="${s(o)}" loading="lazy" decoding="async" />
    </span>`}function Hr(e,t=E()){let a=e.aff||"unknown",n=ge[a]||ge.unknown,o=V(e.name,t),c=De(a,t);return`
    <span class="char-picker-card-art">
      <img class="slot-card-bg" src="./assets/uttu/bg_kapaidi.png" alt="" aria-hidden="true" loading="lazy" decoding="async" />
      ${e.portrait?`<img class="slot-portrait" src="${s(e.portrait)}" alt="${s(o)}" loading="lazy" decoding="async" />`:""}
      <img class="slot-rarity-layer" src="${s(Et(e.star||6))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
      <div class="slot-vignette" aria-hidden="true"></div>
      ${n.icon?`<img class="slot-aff-img" src="${s(n.icon)}" alt="${s(c)}" loading="lazy" decoding="async" />`:""}
    </span>`}function vi(e,t=E()){let a=String(P.chars[e]||"").trim(),n=Gt(a),o=n?te(a):null,c=a?V(a,t):"",l=n&&P.carries[e],p=P.psychubes[e]||"",u=p?ke(p,t):"",m=P.resonanceCodes[e]||"",f=ge[o?.aff||"unknown"]||ge.unknown,d=e+1;return`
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
                   <img class="slot-rarity-layer" src="${s(Et(o?.star||6))}" alt="" aria-hidden="true" />
                   ${f.icon?`<img class="char-slot-aff" src="${s(f.icon)}" alt="" aria-hidden="true" />`:""}
                 </span>
                 <span class="picker-slot-name">${s(c)}</span>`:`<span class="picker-slot-plus" aria-hidden="true">＋</span>
                 <span class="picker-slot-label">${s(r("slotPickChar",{},t))}</span>`}
          </button>
          ${a?`<button type="button" class="psy-slot-clear" data-clear-char="${e}" aria-label="${s(r("slotClearChar",{n:d},t))}" title="${s(r("slotClearChar",{n:d},t))}">×</button>`:""}
        </div>

        <div class="picker-slot-wrap">
          <button type="button" class="picker-slot-box ${u?"is-selected":""}" data-pick-psy="${e}" title="${s(u?`${r("slotPickPsy",{},t)} · ${u}`:r("slotPickPsy",{},t))}">
            ${u?`${sn(p,"in-slot",t)}
                 <span class="picker-slot-name">${s(u)}</span>`:`<span class="picker-slot-plus" aria-hidden="true">＋</span>
                 <span class="picker-slot-label">${s(r("slotPickPsy",{},t))}</span>`}
          </button>
          ${u?`<button type="button" class="psy-slot-clear" data-clear-psy="${e}" aria-label="${s(r("slotClearPsy",{n:d},t))}" title="${s(r("slotClearPsy",{n:d},t))}">×</button>`:""}
        </div>
      </div>
      <div class="res-slot-wrap">
        <input type="text" class="res-code-input" data-res-slot="${e}" maxlength="160" autocomplete="off" spellcheck="false" placeholder="${s(r("slotResPlaceholder",{n:d},t))}" value="${s(m)}" aria-label="${s(r("slotResPlaceholder",{n:d},t))}" />
      </div>
    </div>`}function $i(e=E()){let t=P.chars.map((n,o)=>({c:n,i:o})).filter(n=>n.c),a=t.filter(n=>P.carries[n.i]).map(n=>V(n.c,e));return t.length?r("teamBuilderSummary",{n:t.length,carries:a.length?a.join(" / "):r("teamBuilderNoCarry",{},e)},e):r("teamBuilderEmptyHint",{},e)}function nn(e=E()){return`
    <div class="field build-slots-field">
      <div class="build-slots-label-row">
        <label>${s(r("teamBuilderLabel",{},e))}</label>
        <span class="build-slots-hint" id="teamBuilderSummary">${s($i(e))}</span>
      </div>
      <div class="build-slots-grid" id="buildSlotsGrid">
        ${[0,1,2,3].map(t=>vi(t,e)).join("")}
      </div>
    </div>`}function qe(){let e=E(),t=O("#buildSlotsGrid");t&&(t.innerHTML=[0,1,2,3].map(o=>vi(o,e)).join(""));let a=O("#teamBuilderSummary");a&&(a.textContent=$i(e));let n=O("#maneSubmitForm, #fbSubmitForm");n&&ua(n)}var Za={mane:"r1999-mane-submit-draft-v1",flashback:"r1999-fb-submit-draft-v1"},Gr=10080*60*1e3;function Si(e,t){return!t||typeof t!="object"?!1:Array.isArray(t.chars)&&t.chars.some(Boolean)||Array.isArray(t.psychubes)&&t.psychubes.some(Boolean)||Array.isArray(t.resonanceCodes)&&t.resonanceCodes.some(Boolean)?!0:e==="mane"?!!(String(t.display_name||"").trim()||String(t.score||"").trim()||String(t.related_url||"").trim()||String(t.contact||"").trim()):!!(String(t.rounds??"").trim()!==""||t.resonanceTen||String(t.relatedUrl||"").trim()||String(t.contact||"").trim())}function wi(e){let t=Za[e];if(!t)return null;try{let a=localStorage.getItem(t);if(!a)return null;let n=JSON.parse(a);return!n||typeof n!="object"?null:n.updatedAt&&Date.now()-Number(n.updatedAt)>Gr?(localStorage.removeItem(t),null):Si(e,n)?n:null}catch{return null}}function pa(e){let t=Za[e];if(t)try{localStorage.removeItem(t)}catch{}}function _i(e){if(da(),!(!e||typeof e!="object"))for(let t=0;t<4;t++){let a=String(e.chars?.[t]??"").trim();P.chars[t]=a,P.carries[t]=!!(Gt(a)&&e.carries?.[t]),P.psychubes[t]=String(e.psychubes?.[t]??"").trim(),P.resonanceCodes[t]=String(e.resonanceCodes?.[t]??"").trim()}}function ua(e){if(!e||!e.isConnected)return;let t=e.id==="maneSubmitForm"?"mane":e.id==="fbSubmitForm"?"flashback":"";if(!t)return;let a=new FormData(e),n=t==="mane"?{map_id:String(a.get("map_id")??""),division:String(a.get("division")??""),display_name:String(a.get("display_name")??""),score:String(a.get("score")??""),related_url:String(a.get("related_url")??""),contact:String(a.get("contact")??""),chars:[...P.chars],carries:[...P.carries],psychubes:[...P.psychubes],resonanceCodes:[...P.resonanceCodes],updatedAt:Date.now()}:{nickname:String(a.get("nickname")??""),version:String(a.get("version")??""),stage:String(a.get("stage")??""),group:String(a.get("group")??""),rounds:String(a.get("rounds")??""),resonanceTen:a.has("resonanceTen"),relatedUrl:String(a.get("relatedUrl")??""),contact:String(a.get("contact")??""),chars:[...P.chars],carries:[...P.carries],psychubes:[...P.psychubes],resonanceCodes:[...P.resonanceCodes],updatedAt:Date.now()},o=Si(t,n);try{o?localStorage.setItem(Za[t],JSON.stringify(n)):localStorage.removeItem(Za[t])}catch{}let c=e.querySelector("#clearDraftBtn");c&&(c.hidden=!o)}function ki(){let e=new Map;for(let t=0;t<4;t++)if(t!==Y.slotIndex)for(let a of vt(P.chars[t]))e.set(q(a),t+1);return e}function Ci(){let e=E(),t=O("#charPickerOverlay");if(!t)return;let a=Y.choices,n=new Set(a.map(q));t.querySelectorAll("[data-choose-char]").forEach(l=>{let p=n.has(q(l.dataset.chooseChar));l.classList.toggle("is-selected",p&&l.classList.contains("char-card-option")),l.classList.toggle("active",p&&l.classList.contains("psy-chip")),l.setAttribute("aria-pressed",String(p))});let o=O("#charPickerSelection");if(o)if(!a.length)o.textContent=k("Select an arcanist or flex wildcard","请选择角色或任意位",e);else{let l=a.map(p=>V(p,e)).join(" / ");o.textContent=a.length>1?`${r("charPickerMultiHint",{n:a.length},e)}: ${l}`:l}let c=O("#confirmCharSelection");c&&(c.disabled=a.length===0)}function ma(){let e=E(),t=O("#charPickerGrid");if(!t)return;let a=le(Y.query),n=ki(),o=Ea.filter(c=>Y.aff!=="all"&&!(c.aff===Y.aff||c.aff==="mineral_star"&&(Y.aff==="mineral"||Y.aff==="star"))||Y.star==="6"&&c.star!==6||Y.star==="5"&&c.star!==5||Y.star==="low"&&c.star>4?!1:a?kt(c.name,a):!0);t.innerHTML=o.length?o.map(c=>{let l=n.get(`char:${c.id}`),p=V(c.name,e),u=De(c.aff,e),m=l?k(`In Slot ${l}`,`已在 ${l} 号位`,e):`${c.star}★ · ${u}`;return`
          <button type="button" class="char-card-option ${l?"is-used":""}" data-choose-char="${s(c.name)}" ${l?"disabled":""} title="${s(p)} (${c.star}★${l?` · ${m}`:""})">
            ${Hr(c,e)}
            <span class="char-opt-name">${s(p)}</span>
            <span class="char-opt-meta">${s(m)}</span>
          </button>`}).join(""):`<div class="empty-state" style="grid-column:1/-1;padding:12px"><p>${s(r("charPickerEmpty",{},e))}</p></div>`,t.scrollTop=0,O("#charPickerOverlay")?.querySelectorAll("[data-char-aff], [data-char-star]").forEach(c=>{let l=c.dataset.charAff===Y.aff||c.dataset.charStar===Y.star;c.classList.toggle("active",l),c.setAttribute("aria-pressed",String(l))}),Ci()}function rn(){let e=E(),t=O("#charPickerRoot");if(!t)return;if(!Y.open){t.innerHTML="";return}let a=P.chars[Y.slotIndex]||"",n=vt(a).some(c=>!ca(c)&&!te(c))?a:"",o=Y.slotIndex+1;t.innerHTML=`
    <div class="psy-picker-overlay" id="charPickerOverlay">
      <section class="psy-picker-box" role="dialog" aria-modal="true" aria-label="${s(r("charPickerTitle",{n:o},e))}">
        <button type="button" class="modal-close" data-action="close-char-picker" aria-label="${s(r("btnClose",{},e))}">×</button>
        <div class="modal-eyebrow">${s(k(`ARCANIST CODEX · ${Ea.length} ARCANISTS`,`ARCANIST CODEX · 全角色图鉴（共 ${Ea.length} 名）`,e))}</div>
        <h3>${s(r("charPickerTitle",{n:o},e))}</h3>
        <div class="psy-picker-toolbar">
          <div class="psy-picker-filters">
            <div class="psy-chip-group" role="group" aria-label="${s(r("afflatusFilterAria",{},e))}">
              <button type="button" class="psy-chip ${Y.aff==="all"?"active":""}" data-char-aff="all">${s(r("afflatusAll",{},e))}</button>
              ${gi.map(c=>{let l=ge[c];return`
                  <button type="button" class="psy-chip has-aff-icon ${Y.aff===c?"active":""}" data-char-aff="${c}">
                    <img src="${s(l.icon)}" alt="" aria-hidden="true" />
                    <span>${s(De(c,e))}</span>
                  </button>`}).join("")}
            </div>
            <div class="psy-chip-group" role="group" aria-label="${s(r("charPickerAllStars",{},e))}">
              ${[["all",r("charPickerAllStars",{},e)],["6","6★"],["5","5★"],["low",k("≤4★","4★及以下",e)]].map(([c,l])=>`<button type="button" class="psy-chip ${Y.star===c?"active":""}" data-char-star="${c}">${s(l)}</button>`).join("")}
            </div>
          </div>
          <div class="search-input-wrap">
            <img class="search-input-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
            <input id="charPickerSearch" class="filter-input has-icon" type="search" aria-label="${s(r("charPickerSearchPlaceholder",{},e))}" placeholder="${s(r("charPickerSearchPlaceholder",{},e))}" value="${s(Y.query)}" />
          </div>
        </div>
        <div class="psy-chip-group" role="group" aria-label="${s(r("charPickerWildcardHeading",{},e))}">
          ${Aa.map(c=>`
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
          <input id="charCustomInput" type="text" maxlength="40" aria-label="${s(k("Custom arcanist input","手动填写角色",e))}" placeholder="${s(k("Custom name or flex options separated by /","手动填入角色，备选用 / 隔开",e))}" value="${s(n)}" />
          <button type="button" class="outline-btn" data-action="apply-custom-char">${s(k("Apply","手动填入",e))}</button>
        </div>
      </section>
    </div>`,ma()}function Kr(e){Y.open=!0,Y.slotIndex=e,Y.aff="all",Y.star="all",Y.query="",Y.choices=vt(P.chars[e]),rn(),requestAnimationFrame(()=>O("#charPickerSearch")?.focus())}function ha(){Y.open=!1,rn()}function Ur(e){let t=en(e),a=q(t),n=Y.choices;n.some(o=>q(o)===a)?Y.choices=n.filter(o=>q(o)!==a):ca(t)?Y.choices=[t]:Y.choices=[...n.filter(o=>!ca(o)),t],Ci()}function li(e){let t=E(),a=e.map(en),n=a.join("/");if(!a.length||a.some(u=>!u)||Array.from(n).length>40)throw new Error(r("errSlotNameTooLong",{},t));if(a.length>1&&a.some(ca))throw new Error(k("Wildcard slots must be selected alone.","任意位需单独选择。",t));let o=a.map(q);if(new Set(o).size!==o.length)throw new Error(k("Please pick distinct flex alternatives.","请选择不同的备选角色。",t));let c=ki();for(let u of o)if(c.has(u)){let m=V(a[o.indexOf(u)],t);throw new Error(k(`"${m}" is already in Slot ${c.get(u)}.`,`「${m}」已在 ${c.get(u)} 号位。`,t))}let l=Y.slotIndex;if(O("#fbSubmitForm, #fbEditForm")){let u=P.chars.map((m,f)=>f===l?n:m).filter(Boolean);Ps(u,t)}P.chars[l]=n,Gt(n)||(P.carries[l]=!1),qe(),ha()}function fa(){let e=E(),t=O("#psyPickerGrid");if(!t)return;let a=ee.query,n=ut.filter(o=>ee.star!=="all"&&String(o.star)!==ee.star||ee.tag!=="全部"&&!o.tags.includes(ee.tag)?!1:Hn(o,a));t.innerHTML=n.length?n.map(o=>{let l=Re(P.psychubes[ee.slotIndex])?.id===o.id||P.psychubes[ee.slotIndex]===o.name,p=ke(o,e),u=ft(o,e);return`
          <button type="button" class="psy-card-option ${l?"is-selected":""}" data-choose-psy="${s(o.name)}" title="${s(p)} (${o.star}★ · ${s(u)} · v${s(o.version)})">
            ${sn(o.id,"in-picker",e)}
            <span class="psy-opt-name">${s(p)}</span>
            <span class="psy-opt-meta">${o.star}★ · ${s(u)}</span>
          </button>`}).join(""):`<div class="empty-state" style="grid-column:1/-1;padding:28px 12px"><p>${s(r("psyPickerEmpty",{},e))}</p></div>`,t.scrollTop=0,O("#psyPickerOverlay")?.querySelectorAll("[data-psy-star], [data-psy-tag]").forEach(o=>{let c=o.dataset.psyStar===ee.star||o.dataset.psyTag===ee.tag;o.classList.toggle("active",c),o.setAttribute("aria-pressed",String(c))})}function on(){let e=E(),t=O("#psyPickerRoot");if(!t)return;if(!ee.open){t.innerHTML="";return}let a=ee.slotIndex+1,n=ee.charName?V(ee.charName,e):"",o=n?`${r("psyPickerTitle",{n:a},e)} · ${n}`:r("psyPickerTitle",{n:a},e);t.innerHTML=`
    <div class="psy-picker-overlay" id="psyPickerOverlay">
      <section class="psy-picker-box" role="dialog" aria-modal="true" aria-label="${s(o)}">
        <button type="button" class="modal-close" data-action="close-psy-picker" aria-label="${s(r("btnClose",{},e))}">×</button>
        <div class="modal-eyebrow">${s(k(`PSYCHUBE CODEX · ${ut.length} PSYCHUBES`,`PSYCHUBE CODEX · 官方心相图鉴（共 ${ut.length} 张）`,e))}</div>
        <h3>${s(o)}</h3>
        <div class="psy-picker-toolbar">
          <div class="psy-picker-filters">
            <div class="psy-chip-group" role="group" aria-label="${s(r("charPickerAllStars",{},e))}">
              ${[["all",r("charPickerAllStars",{},e)],["6","6★"],["5","5★"],["4","4★"]].map(([c,l])=>`<button type="button" class="psy-chip ${ee.star===c?"active":""}" data-psy-star="${c}">${s(l)}</button>`).join("")}
            </div>
            <div class="psy-chip-group" role="group" aria-label="${s(k("Filter by Psychube tag","按定位系别筛选心相",e))}">
              ${Es.map(c=>`<button type="button" class="psy-chip ${ee.tag===c.key?"active":""}" data-psy-tag="${s(c.key)}">${s(As(c.key,e))}</button>`).join("")}
            </div>
          </div>
          <div class="search-input-wrap">
            <img class="search-input-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
            <input id="psyPickerSearch" class="filter-input has-icon" type="search" aria-label="${s(r("psyPickerSearchPlaceholder",{},e))}" placeholder="${s(r("psyPickerSearchPlaceholder",{},e))}" value="${s(ee.query)}" />
          </div>
        </div>
        <div id="psyPickerGrid" class="psy-picker-grid"></div>
      </section>
    </div>`,fa()}function Vr(e){ee.open=!0,ee.slotIndex=e,ee.charName=String(P.chars[e]||"").trim(),ee.star="all",ee.tag="全部",ee.query="",on(),requestAnimationFrame(()=>O("#psyPickerSearch")?.focus())}function ba(){ee.open=!1,on()}function Ja(){return globalThis.crypto?.randomUUID?crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function le(e){return String(e??"").normalize("NFKC").trim().toLowerCase()}function ue(e){return String(e??"").split(/[/／、]/).map(t=>t.trim()).filter(Boolean)}function Wr(e){return String(e??"").split(/[、，,;；\n]+/).map(t=>t.trim()).filter(Boolean)}function ya(e){let t=String(e??"").trim();if(!t)return"";let a;try{a=new URL(t)}catch{throw new Error(r("errUrlInvalid"))}if(!["http:","https:"].includes(a.protocol)||a.username||a.password||/[\s\\]/u.test(t)||a.href.length>2048)throw new Error(r("errUrlInvalid"));return a.href}function va(e,t=r("relatedLink")){try{let a=ya(e);return a?`<a class="text-link-btn" href="${s(a)}" target="_blank" rel="noopener noreferrer ugc">${s(t)}</a>`:""}catch{return""}}function Me(e,t){return e.map(([a,n])=>`<option value="${s(a)}"${a===t?" selected":""}>${s(n)}</option>`).join("")}function X(e){clearTimeout(ri);let t=O("#toast");t&&(t.textContent=e,t.classList.add("visible"),ri=setTimeout(()=>t.classList.remove("visible"),3800))}async function Ga(e){let t=String(e??"");if(navigator.clipboard?.writeText)try{await navigator.clipboard.writeText(t);return}catch{}let a=document.createElement("textarea");a.value=t,a.setAttribute("readonly",""),a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();let n=document.execCommand("copy");if(a.remove(),!n)throw new Error(r("toastCopyFailed"))}function he(e,t=!1){O("#modalRoot").innerHTML=`
    <div class="modal-overlay" id="modalOverlay">
      <section class="modal-box ${t?"wide":""}" role="dialog" aria-modal="true">
        <button type="button" class="modal-close" data-action="close-modal" aria-label="${s(r("btnClose"))}">×</button>
        ${e}
      </section>
    </div>`}var oa="";function $a(e,t=E()){return N(t)?e==="fb-board"?`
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
    </div>`:""}function zt(e){oa&&(URL.revokeObjectURL(oa),oa=""),e&&(e.innerHTML="",e.hidden=!0)}function ln(e,t,a=""){if(!e||!t)return;let n=e.querySelector(".proof-upload-meta");if(!n)return;let o=k("Click image to zoom","点击图片可放大"),c=We(t.size);n.textContent=`${t.name} · ${c}${a?` · ${a}`:""} (${o})`}function Ei(e,t,a=""){zt(e);let n=as(t);if(!e||!t||!n||t.size>ts)return;oa=URL.createObjectURL(t);let o=k("Click image to zoom","点击图片可放大");e.innerHTML=`<img src="${s(oa)}" alt="${s(k("Screenshot preview","已选截图预览"))}" title="${s(o)}" /><span class="proof-upload-meta"></span>`,ln(e,t,a),e.hidden=!1}function qr(e,t=k("Screenshot zoom preview","截图放大预览")){if(!e)return;Xa();let a=document.createElement("div");a.id="proofLightboxOverlay",a.className="proof-lightbox-overlay",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.innerHTML=`<button type="button" class="proof-lightbox-close" data-action="close-lightbox" aria-label="${s(r("btnClose"))}">×</button><img src="${s(e)}" alt="${s(t)}" />`,a.addEventListener("click",n=>{(n.target===a||n.target.closest('[data-action="close-lightbox"]'))&&Xa()}),document.body.append(a)}function Xa(){O("#proofLightboxOverlay")?.remove()}function Ae(){i.activeDossierModal=null,Xa(),zt(),ha(),ba(),O("#modalRoot").innerHTML="",ns()}function Ai(e){return new Promise((t,a)=>{if(!e?.size){a(new Error(k("Screenshot file is empty.","截图文件为空。")));return}let n=new FileReader;n.onerror=()=>a(new Error(k("Failed to read screenshot file.","截图读取失败。"))),n.onload=()=>{let o=new Image;o.onload=()=>t(o),o.onerror=()=>a(new Error(k("Screenshot could not be decoded. Please check the image file.","截图无法解码，请检查图片是否损坏。"))),o.src=n.result},n.readAsDataURL(e)})}async function J(e){let t=await e,{data:a,error:n,status:o}=t||{};if(n){if(o&&!n.status)try{n.status=o}catch{}throw n}return a}function Yr(e){let t=Number(e?.status??e?.statusCode??0);if(t>=400&&t<500&&t!==429&&t!==408)return!1;let a=String(e?.code||"");if(a&&(/^(22|23|42)/.test(a)||a==="PGRST116"||a==="PGRST301"))return!1;if(t>=500||t===429||t===408||t===0)return!0;let n=String(e?.message||"");return/fetch|network|timeout|500|502|503|504|temporarily|gateway/i.test(n)}async function It(e,t=2,a=450){let n;for(let o=0;o<=t;o++)try{return await e()}catch(c){if(n=c,o>=t||!Yr(c))throw c;await new Promise(l=>setTimeout(l,a*(o+1)))}throw n}async function Zr(e,t,a="*",n=null){let o=[];for(let c=0;;c+=500){let l=await It(()=>{let p=H.from(e).select(a);n&&(p=n(p));for(let u of t)p=p.order(u);return J(p.range(c,c+499))});if(o.push(...l||[]),!l||l.length<500)return o}}function Je(e,t){let a=BigInt(e.score||0),n=BigInt(t.score||0);return a!==n?n>a?1:-1:Date.parse(e.created_at)-Date.parse(t.created_at)||String(e.id).localeCompare(String(t.id))}function ot(e,t){return Number(e.rounds)-Number(t.rounds)||Date.parse(e.created_at)-Date.parse(t.created_at)||String(e.id).localeCompare(String(t.id))}var Mi="r1999-live-swr-v1",Jr=1440*60*1e3,Ce={maneCore:!1,maneTotals:!1,maneDaily:!1,fbCore:!1,fbCarries:!1,fbPlayers:!1},it=new Map;function Xr(){try{return Object.keys(localStorage).some(e=>e.startsWith("sb-")&&e.endsWith("-auth-token")&&!!localStorage.getItem(e))}catch{return!1}}function Qr(){try{let e=String(location.hash||""),t=String(location.search||"");return/(?:access_token=|refresh_token=|code=|type=magiclink|type=recovery)/i.test(`${e}&${t}`)}catch{return!1}}async function Bt(e){let t=window.LEADERBOARD_CONFIG;if(!t?.supabaseUrl||!t?.supabaseAnonKey)throw new Error(k("Missing Supabase configuration in config.js.","缺少 config.js 后端配置。"));let a=t.supabaseUrl.replace(/\/+$/,""),n=await fetch(`${a}/rest/v1/${e}`,{headers:{apikey:t.supabaseAnonKey,Authorization:`Bearer ${t.supabaseAnonKey}`,Accept:"application/json"}}),o=await n.text(),c=null;if(o)try{c=JSON.parse(o)}catch{c=null}if(!n.ok){let l=c&&(c.message||c.error_description||c.error)||`HTTP ${n.status}`,p=new Error(l);throw p.status=n.status,c?.code&&(p.code=c.code),p}return Array.isArray(c)||c&&typeof c=="object"?c:[]}async function Rt(e,t,a="*",n=""){let o=(t||[]).map(u=>u.includes(".")?u:`${u}.asc`).join(","),c=[`select=${encodeURIComponent(a)}`];n&&c.push(n),o&&c.push(`order=${encodeURIComponent(o)}`);let l=c.join("&"),p=[];for(let u=0;;u+=500){let m=await It(()=>Bt(`${e}?${l}&offset=${u}&limit=500`));if(p.push(...m||[]),!m||m.length<500)return p}}function eo(e){let t=Array.isArray(e?.team)?e.team:[];if(!t.length)return[];if(!!e.source_history_id&&t.length<=1)return[{chars:null,displayTeam:t}];let n=t.map(l=>String(l??"").split(/[\/／]/).map(p=>p.trim()).filter(Boolean)),o=[];return n.forEach((l,p)=>{l.length>1&&o.push(p)}),o.length>1||n.some(l=>l.length===0)?[{chars:null,displayTeam:t}]:(o.length===1?n[o[0]].map(l=>n.map((p,u)=>u===o[0]?l:p[0])):[n.map(l=>l[0])]).map(l=>({chars:l.map(p=>p.normalize("NFKC").trim().toLowerCase()).sort(),displayTeam:l}))}function to(e,t,a,n){let o=new Map((t||[]).map(d=>[d.id,d.display_name])),c=new Map((a||[]).map(d=>[d.id,d])),l=new Map((n||[]).filter(d=>!d.archived_at).map(d=>[d.id,d])),p=new Map;for(let d of e||[]){let b=c.get(d.stage_id);if(!b)continue;let g=l.get(b.version_id);if(g)for(let h of eo(d)){let y=h.chars?`${d.stage_id}::${d.group_code}::C::${JSON.stringify(h.chars)}`:`${d.stage_id}::${d.group_code}::L::${d.team_key||""}`,v={row:d,stage:b,version:g,chars:h.chars,charSet:h.chars?new Set(h.chars):null,displayTeam:h.displayTeam},S=p.get(y);(!S||ot(v.row,S.row)<0)&&p.set(y,v)}}let u=new Map;for(let d of p.values()){let b=`${d.row.stage_id}::${d.row.group_code}`;u.has(b)||u.set(b,[]),u.get(b).push(d)}let m=new Map;for(let d of u.values())for(let b of d){if(b.chars&&b.row.group_code!=="max"&&d.some(y=>y.chars&&y.chars.length<b.chars.length&&y.chars.every(v=>b.charSet.has(v))))continue;let g=m.get(b.row.id);g?b.displayTeam.forEach((h,y)=>{g.slotSets[y]&&g.slotSets[y].add(h)}):(g={row:b.row,stage:b.stage,version:b.version,slotSets:b.displayTeam.map(h=>new Set([h]))},m.set(b.row.id,g))}let f=[];for(let d of m.values()){let b=d.row;f.push({id:b.id,player_id:b.player_id,stage_id:b.stage_id,group_code:b.group_code,team:d.slotSets.map(g=>[...g].sort().join("/")),team_key:b.team_key,carry_name:b.carry_name,rounds:b.rounds,created_at:b.created_at,display_name:b.credited_player||o.get(b.player_id)||"",stage_no:d.stage.stage_no,stage_name:d.stage.name,version_id:d.stage.version_id,version_name:d.version.label||d.version.code||"",related_url:b.related_url||null,resonance_ten:b.resonance_ten,team_psychubes:b.team_psychubes||null,team_resonance_codes:b.team_resonance_codes||null})}return f}function xi(e,t){let a=new Map((t||[]).map(o=>[o.id,o])),n=new Map;for(let o of e||[]){let c=a.get(o.stage_id)?.challenge_id||o.stage_id,l=o.version_id||a.get(o.stage_id)?.version_id||null;for(let p of ue(o.carry_name)){let u=l?[l,null]:[null];for(let m of u){let f=`${m||"ALL"}\0${p}`,d=n.get(f);d||(d={version_id:m,carry_name:p,challenges:new Set},n.set(f,d)),d.challenges.add(c)}}}return[...n.values()].map(({version_id:o,carry_name:c,challenges:l})=>({version_id:o,carry_name:c,challenge_count:l.size}))}function ao(){try{let e=localStorage.getItem(Mi);if(!e)return!1;let t=JSON.parse(e);return!t||!Number.isFinite(t.ts)||Date.now()-t.ts>Jr?!1:(Array.isArray(t.maneMaps)&&t.maneMaps.length&&(i.maneMaps=t.maneMaps),Array.isArray(t.maneScores)&&t.maneScores.length&&(i.maneScores=t.maneScores),Array.isArray(t.fbVersions)&&t.fbVersions.length&&(i.fbVersions=t.fbVersions),Array.isArray(t.fbStages)&&t.fbStages.length&&(i.fbStages=t.fbStages),Array.isArray(t.fbRecords)&&t.fbRecords.length&&(i.fbRecords=t.fbRecords,i.fbCarries=xi(i.fbRecords,i.fbStages),i.fbPlayers=[]),Array.isArray(t.fbArchives)&&(i.fbArchives=t.fbArchives),Ya(),i.mode==="flashback"?i.fbRecords.length>0:i.maneScores.length>0)}catch{return!1}}function ci(){try{let e={ts:Date.now(),maneMaps:i.maneMaps,maneScores:i.maneScores,fbVersions:i.fbVersions,fbStages:i.fbStages,fbRecords:i.fbRecords,fbArchives:i.fbArchives};localStorage.setItem(Mi,JSON.stringify(e))}catch{}}function Be(e=i.maneSection){return i.maneMaps.filter(t=>t.section===e)}function gt(e){return!!e&&(!e.opens_at||Date.parse(e.opens_at)<=Date.now())}function xe(e){return i.fbStages.filter(t=>t.version_id===e).sort((t,a)=>t.stage_no-a.stage_no)}function so(e){return i.fbStages.filter(t=>t.challenge_id===e.challenge_id).length}function Ti(){let e=(location.hash||"").replace(/^#/,"");if(!e)return;let[t,a=""]=e.split("?"),[n,o]=t.split("/"),c=new URLSearchParams(a),l=c.get("rec");if(n==="mane"){if(i.mode="mane",["scores","totals","daily","players","rules"].includes(o)&&(i.manePage=o),i.manePage==="daily"){let p=c.get("date");i.maneDaily.date=p&&/^\d{4}-\d{2}-\d{2}$/.test(p)?p:"";let u=c.get("div");i.maneDaily.division=u==="zero"||u==="max"?u:"",i.maneDaily.map=c.get("map")||""}else if(i.manePage==="players"){let p=c.get("scope");["all","new","rerun"].includes(p)&&(i.manePlayerScope=p);let u=c.get("div");["all","zero","max"].includes(u)&&(i.manePlayerDiv=u)}else{let p=c.get("sec");(p==="new"||p==="rerun")&&(i.maneSection=p);let u=c.get("div");(u==="zero"||u==="max")&&(i.maneDivision=u);let m=c.get("map");m&&(i.maneMapId=m)}i.maneMechOpen=c.get("mech")==="1",l?(i.highlightRecordId=`mane-${l}`,Ye=`mane-${l}`):i.highlightRecordId=""}else if(n==="flashback"){i.mode="flashback",["leaderboard","carries","players","rules"].includes(o)&&(i.fbPage=o);let p=c.get("ver");p&&(i.fbVersionId=p);let u=c.get("stage");u&&(i.fbStageId=u);let m=c.get("grp");(m==="zero"||m==="max")&&(i.fbGroup=m);let f=c.get("scope");(f==="period"||f==="all")&&(i.fbCarryScope=f);let d=c.get("metric");(d==="appearance_count"||d==="challenge_count")&&(i.fbCarryMetric=d),i.fbResonanceOnly=!l&&i.fbGroup==="zero"&&c.get("res10")==="1",i.fbMechOpen=c.get("mech")==="1",l?(i.highlightRecordId=`fb-${l}`,Ye=`fb-${l}`):i.highlightRecordId=""}}function no(){if(i.loading&&!i.maneMaps.length&&!i.fbVersions.length)return;let e=i.mode==="mane"?i.manePage:i.fbPage,t=new URLSearchParams;i.mode==="mane"?e==="scores"?(t.set("sec",i.maneSection),i.maneMapId&&t.set("map",i.maneMapId),t.set("div",i.maneDivision),i.maneMechOpen&&t.set("mech","1"),i.highlightRecordId.startsWith("mane-")&&t.set("rec",i.highlightRecordId.slice(5))):e==="totals"?(t.set("sec",i.maneSection),t.set("div",i.maneDivision)):e==="daily"?(i.maneDaily.date&&t.set("date",i.maneDaily.date),i.maneDaily.division&&t.set("div",i.maneDaily.division),i.maneDaily.map&&t.set("map",i.maneDaily.map)):e==="players"&&(i.manePlayerScope!=="all"&&t.set("scope",i.manePlayerScope),i.manePlayerDiv!=="all"&&t.set("div",i.manePlayerDiv)):e==="leaderboard"?(i.fbVersionId&&t.set("ver",i.fbVersionId),i.fbStageId&&t.set("stage",i.fbStageId),t.set("grp",i.fbGroup),i.fbGroup==="zero"&&i.fbResonanceOnly&&t.set("res10","1"),i.fbMechOpen&&t.set("mech","1"),i.highlightRecordId.startsWith("fb-")&&t.set("rec",i.highlightRecordId.slice(3))):e==="carries"?(i.fbCarryScope!=="period"&&t.set("scope",i.fbCarryScope),i.fbCarryScope==="period"&&i.fbVersionId&&t.set("ver",i.fbVersionId),i.fbCarryMetric!=="appearance_count"&&t.set("metric",i.fbCarryMetric)):e==="players"&&i.fbVersionId&&t.set("ver",i.fbVersionId);let a=t.toString(),n=`#${i.mode}/${e}${a?`?${a}`:""}`;if(location.hash!==n)try{history.replaceState(null,"",`${location.search||""}${n}`)}catch{}}function io(e){try{let t=new URL(location.href);t.searchParams.set("lang",e),history.replaceState(null,"",`${t.pathname}${t.search}${t.hash}`)}catch{}}function di(e){let t=E(),n=`${location.origin&&location.origin!=="null"?location.origin:""}${location.pathname}?lang=${encodeURIComponent(t)}`;if(e.mode==="mane"){if(!e.rank&&e.dailyDate){let l=new URLSearchParams({date:e.dailyDate});return e.division&&l.set("div",e.division),e.mapId&&l.set("map",e.mapId),`${n}#mane/daily?${l.toString()}`}let c=new URLSearchParams({sec:e.section||i.maneSection,map:e.mapId||i.maneMapId,div:e.division||i.maneDivision,rec:String(e.recordId||"")});return`${n}#mane/scores?${c.toString()}`}let o=new URLSearchParams({ver:e.versionId||i.fbVersionId,stage:e.stageId||i.fbStageId,grp:e.group||i.fbGroup,rec:String(e.recordId||"")});return`${n}#flashback/leaderboard?${o.toString()}`}async function jt(){if(H)return H;let e=window.LEADERBOARD_CONFIG;if(!e?.supabaseUrl||!e?.supabaseAnonKey)throw new Error(k("Missing Supabase configuration in config.js.","缺少 config.js 后端配置。"));let t=await Rr().catch(()=>null),a=t?.createClient||t?.default?.createClient||globalThis.supabase?.createClient;if(typeof a!="function"){let n=["https://fastly.jsdelivr.net/npm/@supabase/supabase-js@2/+esm","https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm","https://esm.sh/@supabase/supabase-js@2"],o=new Function("u","return import(u)"),c;for(let l of n)try{let p=await o(l);if(typeof p?.createClient=="function"){a=p.createClient;break}}catch(p){c=p}if(typeof a!="function")throw c||new Error(k("Failed to initialize Supabase client.","初始化数据库连接失败。"))}return H=a(e.supabaseUrl,e.supabaseAnonKey),oi||(oi=!0,H.auth.onAuthStateChange((n,o)=>{setTimeout(()=>Ot(o).catch(()=>{}),0)})),H}async function yt(e,{force:t=!1,silentRender:a=!1}={}){if(!t&&Ce[e])return;if(it.has(e))return it.get(e);let n=(async()=>{if(e==="maneCore"){let[o,c]=await Promise.all([It(()=>Bt("mane_maps?select=id%2Cname%2Csection%2Cedition%2Cposition%2Copens_at%2Cactive&active=eq.true")),Rt("mane_leaderboard",["id"])]);i.maneMaps=(o||[]).sort((l,p)=>String(p.edition).localeCompare(String(l.edition),"en",{numeric:!0})||l.position-p.position||String(l.name).localeCompare(String(p.name),"zh-CN")),i.maneScores=c||[],Ce.maneCore=!0,Ya(),ci(),i.dataSource="live",i.connected=!0,i.errorNotice="",i.loading=!1}else if(e==="maneTotals")i.maneTotals=await Rt("mane_carry_total_leaderboard",["section","edition","division","carry_key"]),Ce.maneTotals=!0;else if(e==="maneDaily")i.maneDailyScores=await Rt("mane_daily_scores",["id"],"id,map_id,division,display_name,carry,team,score,approved_at,related_url"),Ce.maneDaily=!0;else if(e==="fbCore"){let[o,c,l,p,u]=await Promise.all([It(()=>Bt("versions?select=id%2Ccode%2Clabel%2Ccreated_at%2Carchived_at")),It(()=>Bt("stages?select=id%2Cversion_id%2Cstage_no%2Cname%2Cchallenge_id")),It(()=>Bt("historical_records?select=id%2Cstage_id%2Cgroup_code%2Cdisplay_order%2Ccarry_names%2Clineup_label%2Ccredited_player")),Rt("submissions",["id"],"id,player_id,credited_profile_id,credited_player,source_history_id,stage_id,group_code,team,team_key,carry_name,rounds,created_at,related_url,resonance_ten,team_psychubes,team_resonance_codes","status=eq.approved&archived_at=is.null"),Rt("profiles",["id"],"id,display_name")]),m=(o||[]).filter(d=>!d.archived_at);i.fbVersions=m.sort((d,b)=>String(b.code).localeCompare(String(d.code),"en",{numeric:!0})||Date.parse(b.created_at)-Date.parse(d.created_at)),i.fbStages=c||[],i.fbArchives=l||[];let f=new Map((u||[]).map(d=>[d.id,d.display_name]));i.fbApprovedRecords=(p||[]).map(d=>({...d,display_name:d.credited_player||f.get(d.credited_profile_id||d.player_id)||""})),i.fbRecords=to(p,u,i.fbStages,o),i.fbCarries=xi(i.fbRecords,i.fbStages),i.fbPlayers=[],Ce.fbCore=!0,Ce.fbCarries=!0,Ce.fbPlayers=!0,Ya(),ci(),i.dataSource="live",i.connected=!0,i.errorNotice="",i.loading=!1}})().finally(()=>{it.delete(e)});it.set(e,n),await n,a||K()}function Di(){if(i.mode==="flashback")return["fbCore"];let e=["maneCore"];return i.manePage==="totals"?e.push("maneTotals"):i.manePage==="daily"&&e.push("maneDaily"),e}async function ia({force:e=!1}={}){let t=window.LEADERBOARD_CONFIG;if(!t?.supabaseUrl||!t?.supabaseAnonKey||pe()&&i.dataSource==="offline")return;let a=Di().filter(n=>e||!Ce[n]&&!it.has(n));if(a.length)try{await Promise.all(a.map(n=>yt(n,{force:e})))}catch(n){console.warn("View slice load failed:",n)}}async function Li({silent:e=!1,force:t=!0}={}){if(!i.syncingLive){i.syncingLive=!0,rs();try{await ht({keepOfflineOnFail:!0,force:t}),i.dataSource==="live"&&!e&&X(r("offlineSyncOk"))}catch(a){console.warn("Live sync failed:",a),!i.maneMaps.length&&!i.fbStages.length&&(await Ft(),Ze()),pe()?(i.dataSource="offline",i.connected=!0,i.errorNotice=""):!i.maneScores.length&&!i.fbRecords.length&&(i.dataSource="disconnected",i.connected=!1,i.errorNotice=r("offlineSyncFail")),i.loading=!1,e||X(r("offlineSyncFail"))}finally{i.syncingLive=!1,K()}}}async function ht({keepOfflineOnFail:e=!1,force:t=!0}={}){if(pe()&&i.dataSource==="offline"&&!H){await Ft(),Ze(),K();return}await Va;let a=[...rt];rt.clear();let n=i.mode==="flashback"?i.fbRecords.length>0:i.maneScores.length>0;n||(i.loading=!0),rs();try{let o=Di();await Promise.all(o.map(c=>yt(c,{force:t,silentRender:!0}))),i.dataSource="live",i.connected=!0,i.errorNotice="",i.loading=!1,K()}catch(o){if(a.forEach(c=>{rt.add(c)}),console.error(o),!i.maneMaps.length&&!i.fbStages.length&&(await Ft(),Ze()),pe()&&e)throw i.dataSource="offline",i.connected=!0,i.errorNotice="",o;if(n||(i.dataSource="disconnected",i.connected=!1,i.errorNotice=r("offlineSyncFail")),e)throw o}finally{i.loading=!1,K(),i.connected&&i.dataSource==="live"&&ns()}}var rt=new Set,Va=null;function ns(){if(i.dataSource!=="live"||Va||!rt.size||i.loading||O("#modalOverlay"))return;let e=[...rt];rt.clear();let t=e.map(async a=>{if(a==="mane"){Ce.maneCore=!1;let n=["maneCore"];(Ce.maneTotals||i.manePage==="totals")&&n.push("maneTotals"),(Ce.maneDaily||i.manePage==="daily")&&n.push("maneDaily"),await Promise.all(n.map(o=>yt(o,{force:!0,silentRender:!0})))}else Ce.fbCore=!1,Ce.fbCarries=!1,Ce.fbPlayers=!1,await yt("fbCore",{force:!0,silentRender:!0})});Va=Promise.allSettled(t).then(a=>{let n=!1;for(let[o,c]of a.entries())c.status!=="fulfilled"&&(rt.add(e[o]),n=!0,console.error(c.reason));Va=null,a.some(o=>o.status==="fulfilled")&&K(),n||ns()})}async function Ot(e){if(H){try{let t=e;if(t===void 0&&(t=(await J(H.auth.getSession())).session),i.session=t||null,i.user=t?.user||null,i.profile=null,i.isAdmin=!1,i.user){let[a,n]=await Promise.all([H.from("profiles").select("id,display_name").eq("id",i.user.id).maybeSingle(),H.rpc("is_admin")]);a.error||(i.profile=a.data||null),n.error||(i.isAdmin=!!n.data)}}catch(t){console.error(t)}rs()}}function Ht(e,t,a=""){return`
    <div class="ig-heading">
      <span class="ig-heading-left">
        <span class="ig-tri" aria-hidden="true">▶</span>
        <span class="ig-cn">${s(e)}</span>
        <span class="ig-bar" aria-hidden="true"></span>
        <span class="ig-en">${s(t)}</span>
      </span>
      ${a?`<span class="ig-right">${s(a)}</span>`:""}
    </div>`}function cn(e){return Array.isArray(e)&&e.length===1&&!te(e[0])&&(/[+/／]/.test(e[0])||e[0].length>=4)}function Ri(e,t){if(!t)return!0;let a=Yt(e);return a===t||a==="mineral_star"&&(t==="mineral"||t==="star")}function is(e,t,a,n=E()){let o=N(n)?"en":"zh-CN",c=new Map;for(let l of e){let p=t==="member"?Ct(l.team,a(l)):ue(a(l)),u=new Set;for(let m of p){if(!te(m)&&t==="member")continue;let f=q(m);if(!f||u.has(f))continue;u.add(f);let d=V(m,n),b=te(m),g=c.get(f);g?g.count+=1:c.set(f,{label:d,count:1,portrait:b?.portrait||"",char:b})}}return[...c.entries()].sort((l,p)=>p[1].count-l[1].count||l[1].label.localeCompare(p[1].label,o))}function Pi(e,t,a,n,o=E()){let c=is(e,"carry",t,o).slice(0,4);return c.length?`
    <div class="sidebar-meta-widget">
      ${Ht(r("headingTopCarries",{},o),r("headingTopCarriesEn",{},o),k("RUNS","出场次数",o))}
      <div class="meta-carry-list">
        ${c.map(([l,p])=>{let u=a===l,m=N(o)?p.count===1?"1 run":`${p.count} runs`:`${p.count} 次`;return`
            <button type="button" class="meta-carry-row ${u?"active":""}" data-meta-carry="${s(l)}" data-meta-mode="${s(n)}" title="${s(p.label)} · ${s(ie(p.count,o))}">
              <span class="meta-carry-avatar">
                ${p.portrait?`<img src="${s(p.portrait)}" alt="${s(p.label)}" loading="lazy" decoding="async" />`:`<span class="char-slot-mono">${s(et(p.label))}</span>`}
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
        ${Ht(r("headingTopCarries",{},o),r("headingTopCarriesEn",{},o),k("RUNS","出场次数",o))}
        <p class="sidebar-note" style="margin:0">${s(r("topCarriesEmpty",{},o))}</p>
      </div>`}function Ii(e,t,a=E()){return`
    <div class="aff-filter-row" role="group" aria-label="${s(r("afflatusFilterAria",{},a))}">
      ${gi.map(n=>{let o=ge[n],c=De(n,a),l=e===n;return`
          <button type="button" class="aff-filter-btn ${l?"active":""}" ${t}="${n}" aria-pressed="${l}" title="${s(r("afflatusOnlyTitle",{aff:c},a))}">
            <img src="${s(o.icon)}" alt="" aria-hidden="true" />
            <span>${s(c)}</span>
          </button>`}).join("")}
    </div>`}function ro(e,t=E()){let a=String(e??"").trim();if(!a)return"";let n=Re(a),o=ke(n||a,t),c=`data-open-psy="${s(n?n.id:a)}" role="button" tabindex="0"`;if(!n)return`
      <div class="slot-psy-dock is-clickable" ${c} aria-label="${s(o)}">
        <span class="slot-psy-frame"><span>✦</span></span>
        <span class="slot-psy-tooltip">${s(o)}</span>
      </div>`;let l=ft(n,t);return`
    <div class="slot-psy-dock is-clickable" ${c} aria-label="${s(o)}">
      <span class="slot-psy-frame">
        <img class="slot-psy-bg" src="${s(ta(n.star))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <img class="slot-psy-icon" src="${s(mt(n.id))}" alt="${s(o)}" loading="lazy" decoding="async" />
      </span>
      <span class="slot-psy-tooltip">${s(o)} · ${n.star}★ ${s(l)}</span>
    </div>`}function dn(e,t,a=[],n=E()){let o=Ve(e,t);if(!o.length)return"";if(o.length===1&&o[0].type==="legacy")return`<div class="legacy-team-ribbon"><small>${s(r("legacyTeamLabel",{},n))}</small><span>${s(o[0].raw)}</span></div>`;let c=new Set(ue(t).map(q)),l=Array.isArray(a)?a:[],p=N(n)?"MAIN":"主C";return`<div class="formation-strip">${o.map((u,m)=>{let f=ro(l[m],n);if(u.type==="flex"){let L=u.chars.slice(0,4),B=L.length<=2?"cols-2":L.length===3?"cols-3":"cols-4",R=Ta(u,n);return`
        <div class="formation-unit">
          <div class="formation-slot is-flex has-portrait" title="${s(R.title)}">
            <div class="slot-flex-collage ${B}">
              ${L.map(G=>`<img src="${s(G.portrait)}" alt="${s(V(G.name,n))}" loading="lazy" decoding="async" />`).join("")}
            </div>
            <div class="slot-vignette" aria-hidden="true"></div>
            <span class="slot-flex-tag">${s(R.tag)}</span>
            <div class="slot-namebar">${s(R.label)}</div>
          </div>
          ${f}
        </div>`}if(u.type==="wild"){let L=Da(u,n);return`
        <div class="formation-unit">
          <div class="formation-slot is-wild" title="${s(L.title)}">
            <img class="slot-card-bg" src="./assets/uttu/bg_kapaidi.png" alt="" aria-hidden="true" loading="lazy" decoding="async" />
            <div class="slot-wild-body" aria-hidden="true">
              <span class="slot-wild-glyph">✦</span>
              <span class="slot-wild-sub">${s(L.sub)}</span>
            </div>
            <div class="slot-namebar">${s(L.label)}</div>
          </div>
          ${f}
        </div>`}let d=u.raw||"",b=u.char||te(d),g=b?V(b.name,n):V(d,n),h=b?.aff||Yt(d),y=ge[h]||ge.unknown,v=De(h,n),S=c.has(b?`char:${b.id}`:q(d)),A=et(g),_=!!b?.portrait,M=Et(b?.star||6),$=y.icon?`<img class="slot-aff-img" src="${s(y.icon)}" alt="${s(v)}" loading="lazy" decoding="async" />`:`<span class="slot-ribbon" style="background:${y.ribbon}" aria-label="${s(v)}">${Pa(h)}</span>`,C=[g,h!=="unknown"?v:"",b?.star?`${b.star}★`:"",S?r("mainDpsLabel",{},n):""].filter(Boolean).join(" · ");return`
      <div class="formation-unit">
        <div class="formation-slot is-clickable ${S?"is-carry":""} ${_?"has-portrait":""}" data-open-char="${s(b?b.name:d)}" role="button" tabindex="0" title="${s(C)}">
          <img class="slot-card-bg" src="./assets/uttu/bg_kapaidi.png" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <div class="slot-center" aria-hidden="true">
            ${Tn()}
            <span class="slot-monogram">${s(A)}</span>
          </div>
          ${_?`<img class="slot-portrait" src="${s(b.portrait)}" alt="${s(g)}" loading="lazy" decoding="async" onerror="this.closest('.formation-slot')?.classList.remove('has-portrait');this.remove()" />`:""}
          <img class="slot-rarity-layer" src="${s(M)}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <div class="slot-vignette" aria-hidden="true"></div>
          ${$}
          ${S?`<span class="slot-carry-tag">${s(p)}</span>`:""}
          <div class="slot-namebar">${s(g)}</div>
        </div>
        ${f}
      </div>`}).join("")}</div>`}function Bi(e,t=E()){let a=te(e),n=V(e,t),o=a?.aff||Yt(e),c=ge[o]||ge.unknown,l=De(o,t);return a?.portrait?`
      <span class="carry-avatar" title="${s(n)} · ${s(l)}">
        <img class="carry-avatar-pic" src="${s(a.portrait)}" alt="${s(n)}" loading="lazy" decoding="async" onerror="this.remove()" />
        <img class="carry-avatar-rar" src="${s(Et(a.star||6))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        ${c.icon?`<img class="carry-avatar-aff-img" src="${s(c.icon)}" alt="${s(l)}" loading="lazy" decoding="async" />`:`<span class="carry-avatar-aff" style="background:${c.ribbon}">${Pa(o)}</span>`}
      </span>`:`<span class="inline-aff-dot" style="background:${c.ribbon}">${Pa(o)}</span>`}function Kt(e,t=E()){let a=r("rankAria",{rank:e},t);return e===1||e===2||e===3?`<span class="rank-badge medal r${e} has-official-badge" aria-label="${s(a)}"><img class="rank-badge-img" src="./assets/official/ranking-${e}.png" alt="#${e}" loading="lazy" decoding="async" /></span>`:`<span class="rank-badge" aria-label="${s(a)}">${String(e).padStart(2,"0")}</span>`}function qs(e,t=E()){let a=Ra(e,t),n=`${a.subGrade||a.grade}${a.tag?` · ${a.tag}`:""}`;return a.img?`
      <span class="grade-badge-wrap ${a.tier}" title="${s(n)}">
        <img class="grade-badge-img" src="${s(a.img)}" alt="${s(a.subGrade||a.grade)}" loading="lazy" decoding="async" />
        ${a.tag?`<span class="grade-mythic-pill">${s(a.tag)}</span>`:""}
      </span>`:`<span class="grade-crest ${a.tier}" title="${s(n)}"><span>${s(a.grade)}</span></span>`}function oo(){let e=new Map(i.maneMaps.map(n=>[n.id,n])),t=null,a=-1n;for(let n of i.maneScores){let o=e.get(n.map_id);if(!o)continue;let c=BigInt(n.score||0);(c>a||c===a&&t&&Je(n,t.rec)<0)&&(a=c,t={rec:n,map:o,score:c})}return t}function lo(){let e=new Map(i.fbStages.map(a=>[a.id,a])),t=null;for(let a of i.fbRecords){let n=e.get(a.stage_id);n&&(!t||ot(a,t.rec)<0)&&(t={rec:a,stage:n})}return t}function rs(){let e=E(),t=N(e),a=fs(window.LEADERBOARD_CONFIG?.issueMeta,e);document.body.dataset.mode=i.mode,document.body.dataset.lang=e,document.documentElement.lang=t?"en":"zh-CN",document.title=i.mode==="mane"?r("pageTitleMane",{},e):r("pageTitleFb",{},e);let n=O("#brandHomeLink");n&&n.setAttribute("aria-label",r("brandHomeAria",{},e));let o=O("#brandGlyph");o&&(o.textContent=i.mode==="mane"?r("brandGlyphMane",{},e):r("brandGlyphFb",{},e));let c=O("#brandTitle");c&&(c.textContent=i.mode==="mane"?r("brandTitleMane",{},e):r("brandTitleFb",{},e));let l=O("#brandSub");l&&(l.textContent=r("brandSub",{},e));let p=O("#modeSwitcher");p&&p.setAttribute("aria-label",r("modeSwitcherAria",{},e));let u=O("#modeManeLabel");u&&(u.textContent=r("modeMane",{},e));let m=O("#modeFbLabel");m&&(m.textContent=r("modeFlashback",{},e)),document.querySelectorAll("[data-mode-switch]").forEach(I=>{let F=I.dataset.modeSwitch===i.mode;I.classList.toggle("active",F),I.setAttribute("aria-selected",String(F))}),document.querySelectorAll("[data-set-lang]").forEach(I=>{let F=I.dataset.setLang===e;I.classList.toggle("active",F),I.setAttribute("aria-pressed",String(F))});let f=O("#connectionBadge"),d=O("#connectionText"),b=pe()&&i.dataSource==="offline",g=!b&&!i.connected&&!i.syncingLive&&!i.loading;f&&d&&(f.classList.toggle("is-offline-archive",b&&!i.syncingLive),f.classList.toggle("online",!b&&i.connected&&!i.syncingLive),f.classList.toggle("offline",g),i.syncingLive||i.loading?d.textContent=r("statusSyncing",{},e):b?d.textContent=k(`Offline Archive · v${a.version}`,`离线档案 · v${a.version}`,e):i.connected?d.textContent=r("statusLive",{},e):d.textContent=k("Connection Lost · Retry","实时连接中断 · 请重试",e));let h=O("#syncLiveBtn");h&&(h.hidden=!(b||g),h.disabled=i.syncingLive,h.textContent=i.syncingLive?r("statusSyncing",{},e):`${r("btnSyncLive",{},e)} ↻`);let y=i.connected&&i.maneMaps.some(gt),v=i.connected&&i.fbStages.length>0,S=O("#submitBtn");if(S){S.disabled=i.mode==="mane"?!y:!v;let I=O("#submitBtnMain"),F=O("#submitBtnSub");I&&(I.innerHTML=t?'+ Submit<span class="cta-ext"> Record</span>':'＋ 投稿<span class="cta-ext">成绩</span>'),F&&(F.textContent=i.mode==="mane"?r("ctaSubMane",{},e):r("ctaSubFb",{},e))}let A=O("#adminCenterBtn");A&&(A.hidden=!i.isAdmin,A.innerHTML=`<span class="acc-full">${s(r("btnAdmin",{},e))}</span><span class="acc-short">${s(r("btnAdminShort",{},e))}</span>`);let _=O("#mySubmissionsBtn");_&&(_.innerHTML=`<span class="acc-full">${s(r("btnMySubmissions",{},e))}</span><span class="acc-short">${s(r("btnMySubmissionsShort",{},e))}</span>`);let M=O("#accountBtn");if(M){let I=r("btnAdminLogin",{},e),F=r("btnAdminLoginShort",{},e);i.isAdmin?(I=r("accountAdmin",{},e),F=r("accountAdminShort",{},e)):i.profile?.display_name?(I=i.profile.display_name,F=i.profile.display_name.slice(0,6)):i.user&&!i.user.is_anonymous&&(I=r("accountUser",{},e),F=r("accountUserShort",{},e)),M.innerHTML=`<span class="acc-full">${s(I)}</span><span class="acc-short">${s(F)}</span>`}let $=O("#subnavBar");$&&$.setAttribute("aria-label",r("subnavAria",{},e));let C=i.mode==="mane"?[["scores",r("navScores",{},e)],["daily",r("navDaily",{},e)],["totals",r("navTotals",{},e)],["players",r("navPlayers",{},e)],["rules",r("navRules",{},e)]]:[["leaderboard",r("navFbLeaderboard",{},e)],["carries",r("navFbCarries",{},e)],["players",r("navFbPlayers",{},e)],["rules",r("navFbRules",{},e)]],L=i.mode==="mane"?i.manePage:i.fbPage,B=C.map(([I,F])=>`<button type="button" class="subnav-tab ${I===L?"active":""}" data-subpage="${I}">${s(F)}</button>`).join(""),R=i.mode==="mane"?r("subnavMetaMane",{},e):r("subnavMetaFb",{},e),G=O("#subnavTabs"),D=O("#subnavMeta");G?(G.innerHTML=B,D&&(D.textContent=R)):O("#subnav").innerHTML=`
      <div class="subnav-tabs" id="subnavTabs">${B}</div>
      <div class="subnav-right" id="subnavRight"><span class="subnav-meta" id="subnavMeta">${s(R)}</span></div>`;let T=O("#globalNotice");T&&(i.errorNotice?(T.hidden=!1,T.classList.add("is-error"),T.innerHTML=`<span>${s(i.errorNotice)}</span><button type="button" class="outline-btn" data-action="sync-live">${s(r("btnReconnect",{},e))}</button>`):(T.hidden=!0,T.classList.remove("is-error"),T.innerHTML=""));let w=O("#siteFooter");if(w){let I=t?"https://reverse1999.fandom.com/wiki/Mane%27s_Bulletin":"https://res1999.huijiwiki.com/wiki/%E9%AC%83%E6%AF%9B%E9%82%AE%E6%8A%A5",F=t?"https://reverse1999.fandom.com/wiki/Focused_Flashback":"https://res1999.huijiwiki.com/wiki/%E7%84%A6%E7%82%B9%E9%97%AA%E5%9B%9E",W=t?"Reverse: 1999 Wiki · Mane's Bulletin ↗":r("footerWikiMane",{},e),ne=t?"Reverse: 1999 Wiki · Focused Flashback ↗":r("footerWikiFb",{},e),re=t?'Curator: <span class="is-player-name">幻化凌风</span> (<a href="https://space.bilibili.com/266889606" target="_blank" rel="noopener noreferrer">Bilibili ↗</a>) · Moderators: <span class="is-player-name">寻屿</span>, <span class="is-player-name">莳雨枫椛</span>, <span class="is-player-name">偶尔出现的神秘猫猫头</span>, <span class="is-player-name">椋-喵</span>':'社区榜单站长：幻化凌风（<a href="https://space.bilibili.com/266889606" target="_blank" rel="noopener noreferrer">哔哩哔哩主页 ↗</a>）· 管理员：寻屿、莳雨枫椛、偶尔出现的神秘猫猫头、椋-喵';w.innerHTML=`
      <div class="footer-inner">
        <div class="footer-col">
          <div class="footer-brand">
            <strong>${s(r("footerBrandTitle",{},e))}</strong>
            <span>${s(r("footerBrandSub",{},e))}</span>
          </div>
          <p class="footer-credits">${re}</p>
        </div>
        <div class="footer-col footer-links">
          <div class="footer-ref-links">
            <a href="${s(I)}" target="_blank" rel="noopener noreferrer">${s(W)}</a>
            <a href="${s(F)}" target="_blank" rel="noopener noreferrer">${s(ne)}</a>
          </div>
          <p class="footer-disclaimer">${s(r("footerDisclaimer",{},e))}</p>
        </div>
      </div>`}}function co(){let e=E(),t=fs(window.LEADERBOARD_CONFIG?.issueMeta,e);if(i.mode==="mane"){let a=Be("new"),n=Be("rerun"),o=new Set(i.maneScores.map(m=>le(m.display_name)).filter(Boolean)).size,c=oo(),l=c?Pe(c.map.name,c.map.section):null,p=c?Ra(c.score,e):null,u=c?`${me(c.map.name,e)} · ${Ee(c.rec.division,e)}`:r("sitePeakFallback",{},e);O("#masthead").innerHTML=`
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
          <span class="edition-badge-text">${s(be(i.maneSection,e))}</span>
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
        ${c?`<button type="button" class="mstat-cell mstat-jump is-peak-card" data-jump-mane-record="${s(c.rec.id)}" data-jump-section="${s(c.map.section)}" data-jump-map="${s(c.map.id)}" data-jump-div="${s(c.rec.division)}" title="${s(r("jumpPeakTitle",{source:u},e))}">
               ${l?.thumb?`<span class="peak-card-art" style="background-image:url('${s(l.thumb)}')" aria-hidden="true"></span>`:""}
               <div class="peak-card-top">
                 ${p?.img?`<img class="peak-mini-grade" src="${s(p.img)}" alt="" aria-hidden="true" />`:""}
                 <strong>${de(c.score,e)}</strong>
               </div>
               <small><span class="jump-tag">${s(r("jumpTagPeak",{},e))}</span><span class="jump-desc">${s(u)} ↗</span></small>
             </button>`:`<div class="mstat-cell"><strong>—</strong><small>${s(r("metricSitePeak",{},e))}</small></div>`}
      </div>`}else{let a=i.fbVersions.find(p=>p.id===i.fbVersionId)||i.fbVersions[0],n=Vi(i.fbVersionId).length,o=lo(),c=o?La(o.stage):null,l=o?`${wt(o.stage.name,e)} · ${Ee(o.rec.group_code,e)}`:r("fbRoundWindowFallback",{},e);O("#masthead").innerHTML=`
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
          <span>${s(a?Te(a,e):r("fbCycleFallback",{},e))}</span>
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
                 <strong>${s(_e(o.rec.rounds,e))}</strong>
               </div>
               <small><span class="jump-tag">${s(r("jumpTagFastest",{},e))}</span><span class="jump-desc">${s(l)} ↗</span></small>
             </button>`:`<div class="mstat-cell"><strong>06</strong><small>${s(r("fbRoundCap",{},e))}</small></div>`}
      </div>`}}function Ge(e,t=E()){return s(e).replace(/\[([^\]]+)\]/g,(a,n)=>{let o=Ts(n,t);return o?`<button type="button" class="mech-keyword-btn ${s(o.badgeClass)}" data-glossary-term="${s(o.key)}">[${n}]</button>`:`<span class="mech-kw">[${n}]</span>`}).replace(/【([^】]+)】/g,'<strong class="mech-em">【$1】</strong>')}function lt(){i.glossaryOpen=null;let e=O("#glossaryPopoverRoot");e&&(e.innerHTML="")}function po(e,t){let a=E(),n=Ts(e,a),o=O("#glossaryPopoverRoot");if(!n||!o)return;let c=aa[n.category]||aa.special,l=n.categoryLabel||(N(a)?c.labelEn:c.labelZh),p="";if(N(a)){let S=(n.aliases||[]).filter(A=>A&&!/[\u4e00-\u9fff]/.test(A));S.length&&(p=S.slice(0,3).join(" · "))}else n.en&&n.en!==n.zh&&(p=n.en);i.glossaryOpen={key:n.key},o.innerHTML=`
    <div class="glossary-popover" id="glossaryPopover" role="dialog" aria-label="${s(r("glossaryTitle",{},a))}" style="visibility:hidden;left:12px;top:12px">
      <div class="glossary-pop-head">
        <div>
          <strong>${s(n.name)}</strong>
          <div><span class="glossary-pop-cat">${s(l)}</span></div>
          ${p?`<div class="glossary-pop-sub">${s(p)}</div>`:""}
        </div>
        <button type="button" class="glossary-pop-close" data-action="close-glossary" aria-label="${s(r("glossaryClose",{},a))}">×</button>
      </div>
      <div class="glossary-pop-body">
        <p>${Ge(n.desc,a)}</p>
      </div>
    </div>`;let u=O("#glossaryPopover");if(!u)return;let m=t?.getBoundingClientRect?t.getBoundingClientRect():null,f=window.innerWidth||1024,d=window.innerHeight||768,b=u.getBoundingClientRect(),g=b.width||320,h=b.height||160,y=m?m.left+m.width/2-g/2:(f-g)/2,v=m?m.bottom+8:(d-h)/2;y=Math.max(10,Math.min(y,f-g-10)),m&&v+h>d-12&&m.top-h-8>=10?v=m.top-h-8:v=Math.max(10,Math.min(v,d-h-10)),u.style.left=`${Math.round(y)}px`,u.style.top=`${Math.round(v)}px`,u.style.visibility="visible"}function Fi(e,t=E()){let a=Array.isArray(e?.counterTips)?e.counterTips.filter(Boolean):[];return a.length?`
    <div class="mech-tips-card">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
        <strong>✦ ${s(r("counterTipsHeading",{},t))}</strong>
        <small style="font-size:10.5px;color:var(--brass)">${s(r("glossaryHint",{},t))}</small>
      </div>
      <ul>
        ${a.map(n=>`<li>${Ge(n,t)}</li>`).join("")}
      </ul>
    </div>`:""}function uo(e,t=E()){return!e||!i.maneMechOpen?"":`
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
          ${(e.envRules||[]).map(a=>`<li>${Ge(a,t)}</li>`).join("")}
        </ul>
      </div>

      <div class="mech-passives-block">
        <div class="mech-section-label">${s(r("mechPassivesLabel",{},t))}</div>
        <div class="mech-passives-grid">
          ${(e.passives||[]).map(a=>`
            <div class="mech-passive-card">
              <strong>${s(a.name)}</strong>
              <p>${Ge(a.desc,t)}</p>
            </div>`).join("")}
        </div>
      </div>

      ${Fi(e,t)}

      ${e.thresholds?.length?`
        <div class="mech-thresholds-block">
          <div class="mech-section-label">${s(r("mechThresholdsLabel",{},t))}</div>
          <div class="mech-threshold-grid">
            ${e.thresholds.map(a=>`
              <div class="mech-threshold-item">
                <span class="mech-score-pill">${s(a.score)}</span>
                <p>${Ge(a.desc,t)}</p>
              </div>`).join("")}
          </div>
        </div>`:""}
    </div>`}function mo(e,t=E()){return!e||!i.fbMechOpen?"":`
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
          ${(e.envRules||[]).map(a=>`<li>${Ge(a,t)}</li>`).join("")}
        </ul>
      </div>

      <div class="mech-passives-block">
        <div class="mech-section-label">${s(r("mechFbPassivesLabel",{},t))}</div>
        <div class="mech-passives-grid">
          ${(e.passives||[]).map(a=>`
            <div class="mech-passive-card">
              <strong>${s(a.name)}</strong>
              <p>${Ge(a.desc,t)}</p>
            </div>`).join("")}
        </div>
      </div>

      ${Fi(e,t)}
    </div>`}function Ni(e,t,a,n=E()){let o=e==="mane",c=u=>o?u.carry:u.carry_name,l=t.length,p="";if(!i.intelCollapsed)if(!l)p=`<div style="font-size:12px;color:var(--ink-muted);padding:4px 2px">${s(r("intelNoData",{},n))}</div>`;else{let u=is(t,"carry",c,n).slice(0,4),m=N(n)?"en":"zh-CN",f=new Map;for(let y of t){let v=new Set(ue(c(y)).map(q)),S=new Set;for(let A of Ct(y.team,c(y))){let _=te(A);if(!_)continue;let M=`char:${_.id}`;if(v.has(M)||S.has(M))continue;S.add(M);let $=f.get(M);$?$.count+=1:f.set(M,{label:V(_.name,n),count:1,portrait:_.portrait||""})}}let d=[...f.entries()].sort((y,v)=>v[1].count-y[1].count||y[1].label.localeCompare(v[1].label,m)).slice(0,4),b=new Map;for(let y of t){let{psychubes:v}=Ke(y);for(let S of v){if(!S)continue;let A=Re(S);if(!A)continue;let _=b.get(A.id);_?_.count+=1:b.set(A.id,{psy:A,count:1})}}let g=[...b.values()].sort((y,v)=>v.count-y.count||ke(y.psy,n).localeCompare(ke(v.psy,n),m)).slice(0,6),h="";if(o){let y=t.map(C=>Number(C.score||0)).filter(C=>Number.isFinite(C)).sort((C,L)=>C-L),v=Math.floor(y.length/2),S=y.length?y.length%2===1?y[v]:Math.round((y[v-1]+y[v])/2):0,A=[{label:N(n)?"<10M":"<1千万",min:0,max:1e7,count:0},{label:N(n)?"10M+":"1千万+",min:1e7,max:3e7,count:0},{label:N(n)?"30M+":"3千万+",min:3e7,max:5e7,count:0},{label:N(n)?"50M+":"5千万+",min:5e7,max:1e8,count:0},{label:N(n)?"100M+":"1亿+",min:1e8,max:1/0,count:0}];for(let C of y){let L=A.find(B=>C>=B.min&&C<B.max);L&&(L.count+=1)}let _=Math.max(1,...A.map(C=>C.count)),M=a.filter(C=>C.division==="zero").sort(Je)[0],$=a.filter(C=>C.division==="max").sort(Je)[0];h=`
          <div class="intel-card">
            <div class="intel-card-head">
              <span>${s(r("intelScoreDist",{},n))}</span>
              <small>${s(r("intelMedianScore",{},n))}: ${s(ct(S,n))}</small>
            </div>
            <div class="intel-dist-chart">
              ${A.map(C=>{let L=C.count?Math.max(6,Math.round(C.count/_*44)):4;return`
                  <div class="intel-dist-col" title="${s(C.label)}: ${s(ie(C.count,n))}">
                    <span>${C.count}</span>
                    <span class="intel-dist-bar" style="height:${L}px;opacity:${C.count?1:.28}"></span>
                    <span>${s(C.label)}</span>
                  </div>`}).join("")}
            </div>
            <div class="intel-peak-diff" title="${s(r("intelPeakCompare",{},n))}">
              <span>${s(r("intelPeakP0",{},n))}: <strong>${M?s(ct(M.score,n)):"—"}</strong></span>
              <span>${s(r("intelPeakP5",{},n))}: <strong>${$?s(ct($.score,n)):"—"}</strong></span>
            </div>
          </div>`}else{let y=t.map($=>Number($.rounds)).filter($=>Number.isFinite($)),v=y.length?(y.reduce(($,C)=>$+C,0)/y.length).toFixed(1):"—",S=[0,1,2,3,4,5,6].map($=>({r:$,label:`${$}R`,count:y.filter(C=>C===$).length})),A=Math.max(1,...S.map($=>$.count)),_=a.filter($=>$.group_code==="zero").sort(ot)[0],M=a.filter($=>$.group_code==="max").sort(ot)[0];h=`
          <div class="intel-card">
            <div class="intel-card-head">
              <span>${s(r("intelRoundDist",{},n))}</span>
              <small>${s(r("intelAvgRounds",{},n))}: ${s(v==="—"?"—":`${v}R`)}</small>
            </div>
            <div class="intel-dist-chart">
              ${S.map($=>{let C=$.count?Math.max(6,Math.round($.count/A*44)):4;return`
                  <div class="intel-dist-col" title="${s(_e($.r,n))}: ${s(ie($.count,n))}">
                    <span>${$.count}</span>
                    <span class="intel-dist-bar" style="height:${C}px;opacity:${$.count?1:.28}"></span>
                    <span>${s($.label)}</span>
                  </div>`}).join("")}
            </div>
            <div class="intel-peak-diff" title="${s(r("intelPeakCompare",{},n))}">
              <span>${s(r("intelPeakP0",{},n))}: <strong>${_?s(_e(_.rounds,n)):"—"}</strong></span>
              <span>${s(r("intelPeakP5",{},n))}: <strong>${M?s(_e(M.rounds,n)):"—"}</strong></span>
            </div>
          </div>`}p=`
        <div class="intel-grid" style="grid-template-columns:repeat(auto-fit,minmax(215px,1fr))">
          <div class="intel-card">
            <div class="intel-card-head">
              <span>${s(r("intelTopCarries",{},n))}</span>
              <small>${s(r("intelUsageRate",{},n))}</small>
            </div>
            <div class="intel-bar-list">
              ${u.map(([y,v])=>{let S=Math.round(v.count/l*100),A=S>0?Math.max(4,Math.min(100,S)):0;return`
                  <button type="button" class="intel-bar-row" data-meta-carry="${s(y)}" data-meta-mode="${s(e)}" title="${s(v.label)} · ${s(ie(v.count,n))} (${S}%)">
                    <span class="intel-bar-avatar">
                      ${v.portrait?`<img src="${s(v.portrait)}" alt="${s(v.label)}" loading="lazy" decoding="async" />`:`<span class="char-slot-mono">${s(et(v.label))}</span>`}
                    </span>
                    <span class="intel-bar-main">
                      <span class="intel-bar-top">
                        <span>${s(v.label)}</span>
                        <strong>${S}%</strong>
                      </span>
                      <span class="intel-bar-track"><span class="intel-bar-fill" style="width:${A}%"></span></span>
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
              ${d.length?d.map(([y,v])=>{let S=Math.round(v.count/l*100),A=S>0?Math.max(4,Math.min(100,S)):0;return`
                      <button type="button" class="intel-bar-row" data-meta-member="${s(y)}" data-meta-mode="${s(e)}" title="${s(v.label)} · ${s(ie(v.count,n))} (${S}%)">
                        <span class="intel-bar-avatar">
                          ${v.portrait?`<img src="${s(v.portrait)}" alt="${s(v.label)}" loading="lazy" decoding="async" />`:`<span class="char-slot-mono">${s(et(v.label))}</span>`}
                        </span>
                        <span class="intel-bar-main">
                          <span class="intel-bar-top">
                            <span>${s(v.label)}</span>
                            <strong>${S}%</strong>
                          </span>
                          <span class="intel-bar-track"><span class="intel-bar-fill" style="width:${A}%"></span></span>
                        </span>
                      </button>`}).join(""):`<div style="font-size:11.5px;color:var(--ink-muted)">${s(r("intelNoData",{},n))}</div>`}
            </div>
          </div>

          <div class="intel-card">
            <div class="intel-card-head">
              <span>${s(r("intelTopPsychubes",{},n))}</span>
              <small>${s(ie(g.reduce((y,v)=>y+v.count,0),n))}</small>
            </div>
            ${g.length?`<div class="intel-psy-chips">
                  ${g.map(({psy:y,count:v})=>{let S=ke(y,n);return`
                      <button type="button" class="intel-psy-chip" data-open-psy="${s(y.id)}" title="${s(S)} ×${v}">
                        <img src="${s(mt(y.id))}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
                        <span>${s(S)}</span>
                        <strong style="color:var(--gold);font-size:10px">×${v}</strong>
                      </button>`}).join("")}
                </div>`:`<div style="font-size:11.5px;color:var(--ink-muted)">${s(r("intelNoData",{},n))}</div>`}
          </div>

          ${h}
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
      ${p}
    </section>`}function zi({mode:e,record:t,rank:a,resonanceCodes:n,boardPeak:o,mapName:c="",stageFastest:l,lang:p=E()}){let u=e==="mane",m=u?t.carry:t.carry_name,{archetypes:f}=Rn(t.team,m,p),d=f.map(y=>`<span class="row-archetype-chip">${s(y.label)}</span>`).join(""),b=n.filter(Boolean).length,g=b>0?`<span class="row-res-badge">${s(r("rowResCodesCount",{n:b},p))}</span>`:"",h="";if(u){let v=(c?Cs(c,t.score,p):null)?.thresholds||[];if(v.length){let S=v.map((A,_)=>{let M=A.roman||Zt(_+1),$=v[_+1],C=`<span class="row-appraisal-node ${A.reached?"is-cleared":""}" title="${s(M)} · ${s(A.scoreLabel)}">${s(M)}</span>`,L=$?`<span class="row-appraisal-link ${A.reached&&$.reached?"is-cleared":""}" aria-hidden="true"></span>`:"";return C+L}).join("");h=`
        <div class="row-peak-meter has-appraisal-rail">
          <div class="row-appraisal-rail" aria-label="${s(r("appraisalActiveLabel",{},p))}">${S}</div>
        </div>`}}return`
    <div class="row-intel-col">
      ${d||g?`<div class="row-archetype-strip">${d}${g}</div>`:""}
      ${h}
    </div>`}function pn(e,t,a){if(i.dataSource!=="live")return;let n=["maneCore","fbCore"];e==="player"&&n.push("maneDaily");let o=n.filter(c=>!Ce[c]);o.length&&Promise.allSettled(o.map(c=>yt(c,{silentRender:!0}))).then(()=>{i.activeDossierModal?.type===e&&i.activeDossierModal?.key===t&&O("#modalOverlay")&&a()})}function ji(e){let t=E(),a=Ln(e,t);if(!a)return;lt(),i.activeDossierModal={type:"arcanist",key:String(e)};let n=a.id?`char:${a.id}`:q(a.cn||e),o=ge[a.aff]||ge.unknown,c=De(a.aff,t),l=a.dmg==="mental"?r("dossierDmgMental",{},t):r("dossierDmgReality",{},t),p=a.roleLabels&&a.roleLabels.length?a.roleLabels:(a.roles||[]).map($=>{let C=Ia[$];return C?N(t)?C.en:C.zh:$}),u=0,m=0,f=0,d=0n,b=null,g=new Map,h=new Map,y=($,C,L,B,R)=>{let G=Ct($,C),D=ue(C);if(!(G.some(F=>q(F)===n)||D.some(F=>q(F)===n)))return;if(B){u+=1;let F=BigInt(R||0);F>d&&(d=F)}else{m+=1;let F=Number(R);Number.isFinite(F)&&(b===null||F<b)&&(b=F)}D.some(F=>q(F)===n)&&(f+=1);let w=new Set;for(let F of G){let W=te(F);if(!W)continue;let ne=`char:${W.id}`;if(ne===n||w.has(ne))continue;w.add(ne);let re=g.get(ne);re?re.count+=1:g.set(ne,{char:W,count:1})}let I=Ve($,C);for(let F=0;F<I.length;F++){let W=I[F];if((W?.char?`char:${W.char.id}`:q(W?.raw||""))===n&&L[F]){let re=Re(L[F]);if(re){let se=h.get(re.id);se?se.count+=1:h.set(re.id,{psy:re,count:1})}}}};for(let $ of i.maneScores){let{psychubes:C}=Ke($);y($.team,$.carry,C,!0,$.score)}for(let $ of i.fbRecords){let{psychubes:C}=Ke($);y($.team,$.carry_name,C,!1,$.rounds)}let v=u+m,S=v>0?`${Math.round(f/v*100)}%`:"—",A=[...g.values()].sort(($,C)=>C.count-$.count).slice(0,6),_=[...h.values()].sort(($,C)=>C.count-$.count).slice(0,6),M=!N(t)&&a.en&&a.en!==a.displayName?a.en:"";he(`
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
          ${p.map($=>`<span class="dossier-pill">${s($)}</span>`).join("")}
        </div>
      </div>
    </div>

    <div class="dossier-section-title"><span>${s(r("dossierArchiveStats",{},t))}</span></div>
    <div class="dossier-stat-grid">
      <div class="dossier-stat-box">
        <strong>${u}</strong>
        <small>${s(r("dossierManeAppearances",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${m}</strong>
        <small>${s(r("dossierFbAppearances",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${s(S)}</strong>
        <small>${s(r("dossierMainDpsRate",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${d>0n?s(ct(d,t)):b!==null?s(_e(b,t)):"—"}</strong>
        <small>${s(d>0n?r("dossierPeakScore",{},t):r("dossierFastestClear",{},t))}</small>
      </div>
    </div>

    <div class="dossier-section-title"><span>${s(r("dossierTopTeammates",{},t))}</span></div>
    ${A.length?`<div class="dossier-chip-list">
          ${A.map(({char:$,count:C})=>{let L=V($.name,t);return`
              <button type="button" class="dossier-chip" data-open-char="${s($.name)}">
                ${$.portrait?`<img src="${s($.portrait)}" alt="" aria-hidden="true" />`:""}
                <span>${s(L)}</span>
                <small style="color:var(--gold)">×${C}</small>
              </button>`}).join("")}
        </div>`:`<p class="field-hint">${s(r("dossierNoData",{},t))}</p>`}

    <div class="dossier-section-title"><span>${s(r("dossierTopPsychubes",{},t))}</span></div>
    ${_.length?`<div class="dossier-chip-list">
          ${_.map(({psy:$,count:C})=>{let L=ke($,t);return`
              <button type="button" class="dossier-chip" data-open-psy="${s($.id)}">
                <img src="${s(mt($.id))}" alt="" aria-hidden="true" style="width:20px;height:20px;object-fit:contain" />
                <span>${s(L)}</span>
                <small style="color:var(--gold)">×${C}</small>
              </button>`}).join("")}
        </div>`:`<p class="field-hint">${s(r("dossierNoData",{},t))}</p>`}

    <div class="dossier-actions-row">
      <button type="button" class="copper-btn" data-filter-dossier-char="${s(n)}">${s(r("dossierFilterBoard",{},t))}</button>
      ${a.wikiUrl?`<a class="outline-btn" href="${s(a.wikiUrl)}" target="_blank" rel="noopener noreferrer">${s(r("dossierOpenWiki",{},t))}</a>`:""}
      <button type="button" class="ghost-btn" data-action="close-modal">${s(r("btnClose",{},t))}</button>
    </div>`,!0),pn("arcanist",String(e),()=>ji(e))}var pi=["①","②","③","④","⑤","⑥","⑦","⑧"];function fo(e){let t=String(e||""),a=/(\d+(?:\.\d+)?)(%?)\s*[–—\-~至]\s*(\d+(?:\.\d+)?)(%?)/g,n=new Map,o=[],c=0;return{templateText:t.replace(a,(p,u,m,f,d)=>{let b=Number(u),g=Number(f);if(!Number.isFinite(b)||!Number.isFinite(g)||g<=b||m==="%"&&!d||!m&&d==="%"&&b>=100)return p;let h=m==="%"||d==="%",y=h?"%":"",v=`${b}|${g}|${y}`,S=n.get(v);if(!S){let A=[0,1,2,3,4].map(_=>{if(h){let $=b+(g-b)*_/4;return`${Number($.toFixed(2))}%`}let M=_===0?b:_===4?g:Math.floor(b+(g-b)*_/4);return String(M)});S={idx:o.length+1,a:b,b:g,unit:y,levels:A},n.set(v,S),o.push(S)}return c+=1,`@@PSYAMP_${S.idx}_${c}@@`}),uniqueGroups:o}}function Oi(e,t=5,a=E()){if(!e)return"";let{templateText:n,uniqueGroups:o}=fo(e);if(!o.length)return`<div class="psy-passive-box">${Ge(e,a)}</div>`;let c=Math.min(5,Math.max(1,Number(t)||5)),l=c-1,p=o.length>1,u=N(a)?"Amplification":"增幅等级",m=Ge(n,a).replace(/@@PSYAMP_(\d+)_(\d+)@@/g,(f,d)=>{let b=o[Number(d)-1];if(!b)return"";let g=pi[b.idx-1]||`(${b.idx})`;return`<span class="psy-amp-val">${s(b.levels[l])}${p?`<sup>${g}</sup>`:""}</span>`});return`
    <div class="psy-amp-bar">
      <span style="font-size:11.5px;color:var(--brass);font-family:var(--font-serif);font-weight:600">${s(u)}</span>
      <div class="psy-amp-pills" role="group" aria-label="${s(u)}">
        ${[1,2,3,4,5].map(f=>`
          <button type="button" class="psy-amp-btn ${f===c?"active":""}" data-psy-amp-level="${f}" aria-pressed="${f===c}">Lv.${f}</button>`).join("")}
      </div>
    </div>
    <div class="psy-passive-box">${m}</div>
    <div class="psy-amp-grid" aria-label="${s(u)}">
      <div class="psy-amp-row is-head ${p?"has-label":""}">
        ${p?'<span class="psy-amp-idx">#</span>':""}
        ${[1,2,3,4,5].map(f=>`
          <button type="button" class="psy-amp-cell ${f===c?"is-active":""}" data-psy-amp-level="${f}">Lv.${f}</button>`).join("")}
      </div>
      ${o.map(f=>`
        <div class="psy-amp-row ${p?"has-label":""}">
          ${p?`<span class="psy-amp-idx">${pi[f.idx-1]||f.idx}</span>`:""}
          ${f.levels.map((d,b)=>`
            <button type="button" class="psy-amp-cell ${b+1===c?"is-active":""}" data-psy-amp-level="${b+1}">${s(d)}</button>`).join("")}
        </div>`).join("")}
    </div>`}function Hi(e){let t=E(),a=Ms(e,t);if(!a)return;lt();let n=i.activeDossierModal?.type==="psychube"&&i.activePsyDossierId===a.id;i.activePsyDossierId=a.id,n||(i.psyAmpLevel=5),i.activeDossierModal={type:"psychube",key:String(a.id)};let o=0,c=new Map,l=(b,g)=>{for(let h of b){let{psychubes:y}=Ke(h),v=Ve(h.team,g(h));for(let S=0;S<y.length;S++){let A=y[S]?Re(y[S]):null;if(!A||A.id!==a.id)continue;o+=1;let _=v[S]?.char||null;if(_){let M=c.get(_.id);M?M.count+=1:c.set(_.id,{char:_,count:1})}}}};l(i.maneScores,b=>b.carry),l(i.fbRecords,b=>b.carry_name);let p=[...c.values()].sort((b,g)=>g.count-b.count).slice(0,6),u=!N(t)&&a.en&&a.en!==a.displayName?a.en:"",m=a.stats60,f=m?N(t)?m.subStatEn:m.subStatZh:a.displayStat,d=N(t)?a.tagsEn||(a.tags||[]).map(b=>As(b,"en")):a.tags||[];he(`
    <div class="dossier-modal-head">
      <div class="dossier-psy-frame">
        <img src="${s(ta(a.star))}" alt="" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transform:scale(1.16)" />
        <img src="${s(mt(a.id))}" alt="${s(a.displayName)}" style="position:relative;z-index:1;width:100%;height:100%;object-fit:contain;transform:scale(1.16)" />
      </div>
      <div style="min-width:0;flex:1">
        <div class="modal-eyebrow">${s(r("dossierPsyEyebrow",{},t))}</div>
        <h2 style="margin-bottom:2px">${s(a.displayName)}</h2>
        ${u?`<div style="font-size:12.5px;color:var(--brass);margin-bottom:4px">${s(u)}</div>`:""}
        <div class="dossier-badges-row">
          <span class="dossier-pill">${a.star}★</span>
          <span class="dossier-pill">${s(a.displayStat)}</span>
          ${a.version?`<span class="dossier-pill">${s(r("dossierVersion",{ver:`v${a.version}`},t))}</span>`:""}
          ${d.map(b=>`<span class="dossier-pill">${s(b)}</span>`).join("")}
        </div>
      </div>
    </div>

    ${m?`
      <div class="dossier-section-title">
        <span>${s(r("dossierPsyStats60",{},t))}</span>
        ${f?`<span class="dossier-pill">${s(r("dossierPsySubStat",{},t))}: ${s(f)}</span>`:""}
      </div>
      <div class="psy-stat60-grid">
        <div class="psy-stat60-item"><span>${s(r("dossierPsyAtk",{},t))}</span><strong>${m.atk}</strong></div>
        <div class="psy-stat60-item"><span>${s(r("dossierPsyHp",{},t))}</span><strong>${m.hp}</strong></div>
        <div class="psy-stat60-item"><span>${s(r("dossierPsyRDef",{},t))}</span><strong>${m.rDef}</strong></div>
        <div class="psy-stat60-item"><span>${s(r("dossierPsyMDef",{},t))}</span><strong>${m.mDef}</strong></div>
      </div>`:""}

    ${a.passive?`
      <div class="dossier-section-title">
        <span>${s(r("dossierPsyPassive",{},t))}</span>
        <small style="font-family:var(--font-sans);text-transform:none;letter-spacing:0;color:var(--ink-muted)">${s(r("glossaryHint",{},t))}</small>
      </div>
      <div id="psyPassiveHost" data-psy-id="${s(a.id)}">${Oi(a.passive,i.psyAmpLevel,t)}</div>`:""}

    <div class="dossier-section-title">
      <span>${s(r("dossierPsyTopCarriers",{},t))}</span>
      <span>${s(r("dossierPsyUsage",{},t))}: ${o}</span>
    </div>
    ${p.length?`<div class="dossier-chip-list">
          ${p.map(({char:b,count:g})=>{let h=V(b.name,t);return`
              <button type="button" class="dossier-chip" data-open-char="${s(b.name)}">
                ${b.portrait?`<img src="${s(b.portrait)}" alt="" aria-hidden="true" />`:""}
                <span>${s(h)}</span>
                <small style="color:var(--gold)">×${g}</small>
              </button>`}).join("")}
        </div>`:`<p class="field-hint">${s(r("dossierNoData",{},t))}</p>`}

    <div class="dossier-actions-row">
      ${a.wikiUrl?`<a class="outline-btn" href="${s(a.wikiUrl)}" target="_blank" rel="noopener noreferrer">${s(r("dossierOpenWiki",{},t))}</a>`:""}
      <button type="button" class="ghost-btn" data-action="close-modal">${s(r("btnClose",{},t))}</button>
    </div>`,!0),pn("psychube",String(a.id),()=>Hi(e))}function ui(e,t,a=E()){let n=Ve(e,t);if(!n.length)return"";if(n.length===1&&n[0].type==="legacy")return r("legacyTeamLabel",{},a);let o=N(a)?" / ":" · ";return n.map(c=>{if(c.type==="flex")return Ta(c,a).label;if(c.type==="wild")return Da(c,a).label;let l=c.raw||"",p=c.char||te(l);return p?V(p.name,a):V(l,a)}).filter(Boolean).join(o)}function Gi(e){let t=E(),a=le(e);if(!a)return;lt(),i.activeDossierModal={type:"player",key:a};let n=new Map(i.maneMaps.map($=>[$.id,$])),o=new Map(i.fbStages.map($=>[$.id,$])),c=new Map(i.fbVersions.map($=>[$.id,$])),l=new Map;for(let $ of i.maneScores){let C=`${$.map_id}::${$.division}`;l.has(C)||l.set(C,[]),l.get(C).push($)}let p=[],u=0,m=0,f=0n,d=null,b=e,g=new Map,h=$=>{for(let C of ue($)){let L=te(C);if(!L)continue;let B=g.get(L.id);B?B.count+=1:g.set(L.id,{char:L,count:1})}};for(let $ of l.values())$.sort(Je),$.forEach((C,L)=>{if(le(C.display_name)!==a)return;b=C.display_name||b;let B=L+1;B===1&&(u+=1),B<=3&&(m+=1);let R=BigInt(C.score||0);R>f&&(f=R),h(C.carry);let G=n.get(C.map_id);p.push({mode:"mane",id:C.id,rank:B,title:G?me(G.name,t):r("modeMane",{},t),division:Ee(C.division,t),metricText:de(C.score,t),carry:$e(C.carry,t),section:G?.section||"new",mapId:C.map_id,rawDiv:C.division,sortVal:Number(C.score||0)})});let y=new Map;for(let $ of i.fbRecords){let C=`${$.stage_id}::${$.group_code}`;y.has(C)||y.set(C,[]),y.get(C).push($)}for(let $ of y.values())$.sort(ot),$.forEach((C,L)=>{if(le(C.display_name)!==a)return;b=C.display_name||b;let B=L+1;B===1&&(u+=1),B<=3&&(m+=1);let R=Number(C.rounds);Number.isFinite(R)&&(d===null||R<d)&&(d=R),h(C.carry_name);let G=o.get(C.stage_id),D=G?c.get(G.version_id):null;p.push({mode:"flashback",id:C.id,rank:B,title:`${D?`${D.code} · `:""}${G?wt(G.name,t):r("modeFlashback",{},t)}`,division:Ee(C.group_code,t),metricText:_e(C.rounds,t),carry:$e(C.carry_name,t),verId:G?.version_id||C.version_id||"",stageId:C.stage_id,rawDiv:C.group_code,sortVal:0})});p.sort(($,C)=>$.rank-C.rank||C.sortVal-$.sortVal);let v=[...g.values()].sort(($,C)=>C.count-$.count).slice(0,6),S=new Set(i.maneScores.map($=>$.id)),A=new Set(i.fbRecords.map($=>$.id)),_=new Map;for(let $ of i.maneDailyScores||[]){if(!$?.id||S.has($.id)||le($.display_name)!==a)continue;let C=`mane:${$.id}`;if(_.has(C))continue;let L=n.get($.map_id);_.set(C,{mode:"mane",id:$.id,title:L?me(L.name,t):r("modeMane",{},t),division:Ee($.division,t),metricText:de($.score,t),carry:$e($.carry,t),teamText:ui($.team,$.carry,t),dateMs:Date.parse($.approved_at||$.created_at||"")||0,scoreVal:Number($.score||0)})}for(let $ of i.fbApprovedRecords||[]){if(!$?.id||A.has($.id)||le($.display_name)!==a)continue;let C=`flashback:${$.id}`;if(_.has(C))continue;let L=o.get($.stage_id),B=L?c.get(L.version_id):null;_.set(C,{mode:"flashback",id:$.id,title:`${B?`${B.code} · `:""}${L?wt(L.name,t):r("modeFlashback",{},t)}`,division:Ee($.group_code,t),metricText:_e($.rounds,t),carry:$e($.carry_name,t),teamText:ui($.team,$.carry_name,t),dateMs:Date.parse($.created_at||"")||0,scoreVal:0})}let M=[..._.values()].sort(($,C)=>C.dateMs-$.dateMs||C.scoreVal-$.scoreVal);he(`
    <div class="dossier-modal-head">
      <div style="min-width:0;flex:1">
        <div class="modal-eyebrow">${s(r("dossierPlayerEyebrow",{},t))}</div>
        <h2 class="is-player-name" style="margin-bottom:4px">${s(b)}</h2>
        <div class="dossier-badges-row">
          ${u>0?`<span class="hof-crown-pill">♛ ${s(r("hofCrownsLabel",{},t))} ×${u}</span>`:""}
          ${m>0?`<span class="dossier-pill">✦ ${s(r("hofPodiumsLabel",{},t))} ×${m}</span>`:""}
          <span class="dossier-pill">${s(ie(p.length,t))}</span>
        </div>
      </div>
    </div>

    <div class="dossier-stat-grid">
      <div class="dossier-stat-box">
        <strong>${u}</strong>
        <small>${s(r("dossierPlayerCrowns",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${m}</strong>
        <small>${s(r("dossierPlayerPodiums",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${p.length}</strong>
        <small>${s(r("dossierPlayerRuns",{},t))}</small>
      </div>
      <div class="dossier-stat-box">
        <strong>${f>0n?s(ct(f,t)):d!==null?s(_e(d,t)):"—"}</strong>
        <small>${s(f>0n?r("dossierPlayerBestMane",{},t):r("dossierPlayerBestFb",{},t))}</small>
      </div>
    </div>

    <div class="dossier-section-title"><span>${s(r("dossierPlayerFavCarries",{},t))}</span></div>
    ${v.length?`<div class="dossier-chip-list">
          ${v.map(({char:$,count:C})=>{let L=V($.name,t);return`
              <button type="button" class="dossier-chip" data-open-char="${s($.name)}">
                ${$.portrait?`<img src="${s($.portrait)}" alt="" aria-hidden="true" />`:""}
                <span>${s(L)}</span>
                <small style="color:var(--gold)">×${C}</small>
              </button>`}).join("")}
        </div>`:`<p class="field-hint">${s(r("dossierNoData",{},t))}</p>`}

    <div class="dossier-section-title">
      <span>${s(r("dossierPlayerHistory",{},t))}</span>
      <span>${s(ie(p.length,t))}</span>
    </div>
    ${p.length?`<div class="dossier-run-list">
          ${p.map($=>{let C=$.mode==="mane"?`data-jump-mane-record="${s($.id)}" data-jump-section="${s($.section)}" data-jump-map="${s($.mapId)}" data-jump-div="${s($.rawDiv)}"`:`data-jump-fb-record="${s($.id)}" data-jump-ver="${s($.verId)}" data-jump-stage="${s($.stageId)}" data-jump-grp="${s($.rawDiv)}"`;return`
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
                  <button type="button" class="text-link-btn" ${C}>${s(r("dossierJumpToBoard",{},t))}</button>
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
    </div>`,!0),pn("player",a,()=>Gi(e))}var Ka=0;async function Ki({date:e,division:t,mapIds:a}){if(pe()&&i.dataSource==="offline")return Os(i.maneDailyScores,{date:e,division:t,mapIds:a});let[n,o]=zs(e,E()),c=[`approved_at=gte.${encodeURIComponent(n)}`,`approved_at=lt.${encodeURIComponent(o)}`];return t&&c.push(`division=eq.${encodeURIComponent(t)}`),a.length&&c.push(`map_id=in.(${a.map(l=>encodeURIComponent(l)).join(",")})`),Rt("mane_daily_scores",["approved_at.desc","id.asc"],"id,map_id,division,display_name,carry,team,score,approved_at,related_url",c.join("&"))}function Ui(){let{date:e}=i.maneDaily;return e&&/^\d{4}-\d{2}-\d{2}$/.test(e)?e:pe()&&i.dataSource==="offline"?js(i.maneDailyScores):Tt()}function bo(){let e=E(),{division:t,map:a}=i.maneDaily,n=Tt(),o=ai(n,-1,e),c=Ui(),l=$t(e),p=i.maneMaps.map(b=>[b.id,`${b.edition} · ${me(b.name,e)}`]),u=pe()&&i.dataSource==="offline"?`<button type="button" class="paper-btn btn-export-offline" data-action="export-offline-excel">${s(r("btnExportExcel",{},e))}</button>`:"",m=new Map;for(let b of i.maneDailyScores||[]){let g=Dt(b?.approved_at),h=g?g.slice(0,10):"";h&&m.set(h,(m.get(h)||0)+1)}let f=[...m.entries()].sort((b,g)=>g[0].localeCompare(b[0])).slice(0,8),d=f.length?`<div class="daily-dates-bar" role="group" aria-label="${s(r("dailyActiveDates",{},e))}">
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
        ${u}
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
        <select id="maneDailyDivision" data-mane-daily="division">${Me([["",r("dailyAllDivisions",{},e)],...Object.entries(l)],t)}</select>
      </div>
      <div class="field"><label for="maneDailyMap">${s(r("fieldBoss",{},e))}</label>
        <select id="maneDailyMap" data-mane-daily="map">${Me([["",r("dailyAllMaps",{},e)],...p],a)}</select>
      </div>
    </div>
    ${d}
    <div id="maneDailyResults" data-date="${c}" aria-live="polite"><p class="board-foot">${s(i.loading?r("emptyTitleLoading",{},e):r("dailyLoading",{},e))}</p></div>
  </section>`}async function go(e){let t=E();if(!i.connected){i.loading||(e.textContent=r("offlineSyncFail",{},t));return}let a=++Ka,n=e.dataset.date,{division:o,map:c}=i.maneDaily;try{let l=await Ki({date:n,division:o,mapIds:c?[c]:[]});if(!e.isConnected||a!==Ka)return;if(!l.length){e.innerHTML=`<div class="empty-state"><h3>${s(r("dailyEmpty",{},t))}</h3></div>`;return}let p=new Map,u=new Map,m=new Map;for(let y of i.maneScores){p.set(y.id,y);let v=`${y.map_id}::${y.division}`;m.has(v)||m.set(v,[]),m.get(v).push(y)}for(let y of m.values())y.sort(Je),y.forEach((v,S)=>u.set(v.id,S+1));let f=new Map,d=l.filter(y=>!p.has(y.id)).map(y=>y.id);if(d.length&&i.dataSource==="live"){try{for(let y=0;y<d.length;y+=200){let S=d.slice(y,y+200).map(_=>encodeURIComponent(_)).join(","),A=await Bt(`mane_entries?select=id%2Cteam_psychubes%2Cteam_resonance_codes&id=in.(${S})`);for(let _ of A||[])f.set(_.id,_)}}catch(y){console.warn("Could not load extra daily builds:",y)}if(!e.isConnected||a!==Ka)return}let b=new Map(i.maneMaps.map(y=>[y.id,y])),g=N(t)?", ":"、",h=l.map(y=>{let v=b.get(y.map_id),S=v?.section||"new",A=Pe(v?.name||"",S),_=v?me(v.name,t):r("modeMane",{},t),M=v?Ss(v.name,S,t):"",$=p.get(y.id),C=u.get(y.id)||0,{psychubes:L,resonanceCodes:B}=Ke($||f.get(y.id)||y),R=$e(y.carry,t),G=(y.team||[]).map(j=>V(j,t)),D=`mane-daily-${y.id}`;He.set(D,{mode:"mane",recordId:y.id,dailyDate:n,section:S,mapId:y.map_id,division:y.division,rank:C,title:_,bossEn:M,bossThumb:A.thumb,subtitle:`${be(S,t)} · ${ae(y.division,t)}`,player:y.display_name,carry:R,rawCarry:y.carry,team:y.team,displayTeam:G,psychubes:L,resonanceCodes:B,score:y.score,date:Dt(y.approved_at),related_url:y.related_url});let T=k("Time","时间",t),w=r("fieldBoss",{},t),I=r("fieldDivision",{},t),F=r("colInvestigator",{},t),W=r("colLineup",{},t),ne=r("scoreLabel",{},t),re=k("Actions","操作",t),se=new Set(ue(y.carry).map(q)),x=Ve(y.team,y.carry),z=x.some(j=>j.type==="char"&&j.char?.portrait)?`<div class="daily-mini-lineup" style="margin-top:4px">${x.slice(0,4).map(j=>{if(j.type==="char"&&j.char?.portrait){let ce=V(j.char.name,t);return`<span class="daily-mini-card${se.has(j.char?`char:${j.char.id}`:q(j.raw))?" is-carry":""}" data-open-char="${s(j.char.name)}" role="button" tabindex="0" style="cursor:pointer" title="${s(ce)}"><img src="${s(j.char.portrait)}" alt="${s(ce)}" loading="lazy" decoding="async" /></span>`}return""}).join("")}</div>`:"";return`<tr>
        <td class="cell-daily-time" data-label="${s(T)}">${s(si(y.approved_at,t))}</td>
        <td class="cell-daily-map" data-label="${s(w)}">${s(_)}</td>
        <td class="cell-daily-div" data-label="${s(I)}">${s(Ee(y.division,t))}</td>
        <td class="cell-daily-player" data-label="${s(F)}"><span class="player-name is-clickable is-player-name" data-open-player="${s(y.display_name)}" role="button" tabindex="0">${s(y.display_name)}</span> ${Qs(y,t)}</td>
        <td class="cell-daily-lineup" data-label="${s(W)}"><div class="carry-line daily-carry-line"><span class="carry-label">${s(r("mainDpsLabel",{},t))}</span><strong>${s(R)}</strong></div><div class="daily-team-text">${s(G.join(g))} ${va(y.related_url,r("relatedLink",{},t))}</div>${z}</td>
        <td class="num-col cell-daily-score" data-label="${s(ne)}"><span class="score-value">${de(y.score,t)}</span></td>
        <td class="cell-daily-actions" data-label="${s(re)}"><span class="daily-actions-wrap"><button type="button" class="card-trigger daily-action-btn" data-poster="${s(D)}">${s(r("viewCardBtn",{},t))}</button>${$?`<button type="button" class="text-link-btn" data-jump-mane-record="${s(y.id)}" data-jump-section="${s(S)}" data-jump-map="${s(y.map_id)}" data-jump-div="${s(y.division)}">${s(r("dailyJumpBtn",{},t))}</button>`:""}</span></td>
      </tr>`}).join("");e.innerHTML=`<p class="board-foot">${s(r("dailyCountFoot",{n:l.length,date:n},t))}</p>
      <div class="table-scroll"><table class="archive-table table-mane-daily">
        <thead><tr><th>${s(k("Time","时间",t))}</th><th>${s(r("fieldBoss",{},t))}</th><th>${s(r("fieldDivision",{},t))}</th><th>${s(r("colInvestigator",{},t))}</th><th>${s(r("mainDpsLabel",{},t))} / ${s(r("colLineup",{},t))}</th><th class="num-col">${s(r("scoreLabel",{},t))}</th><th style="text-align:right">${s(k("Actions","操作",t))}</th></tr></thead>
        <tbody>${h}</tbody>
      </table></div>`}catch{e.isConnected&&a===Ka&&(e.textContent=k("Unable to load daily scores right now. Click Refresh to try again.","成绩暂时无法读取，请点击刷新。",t))}}function ho(){let e=E();if(i.manePage==="daily")return bo();let t=Be("new"),a=Be("rerun"),n=Be(i.maneSection);i.maneMaps.length&&!n.some(x=>x.id===i.maneMapId)&&(i.maneMapId=n[0]?.id||"");let o=`
    <div class="section-bar">
      <div class="section-tabs" role="group" aria-label="${s(r("sectionLabel",{},e))}">
        <button type="button" class="section-tab-btn ${i.maneSection==="new"?"active":""}" data-mane-section="new">
          <span>${s(be("new",e))}</span>
          <span class="tab-count">${t.length}</span>
        </button>
        <button type="button" class="section-tab-btn ${i.maneSection==="rerun"?"active":""}" data-mane-section="rerun">
          <span>${s(be("rerun",e))}</span>
          <span class="tab-count">${a.length}</span>
        </button>
      </div>
      <button type="button" class="ghost-btn icon-btn section-refresh-btn" data-action="refresh" title="${s(r("btnRefresh",{},e))}" aria-label="${s(r("btnRefresh",{},e))}"><img class="uttu-micro-icon" src="./assets/uttu/btn_reset.webp" alt="" aria-hidden="true" /><span class="btn-label">${s(r("btnRefresh",{},e))}</span></button>
    </div>`;if(i.manePage==="rules")return $o();if(i.manePage==="players")return vo();if(i.manePage==="totals")return o+yo(n[0]?.edition||"",n);let c=n.find(x=>x.id===i.maneMapId),l=Pe(c?.name||"",i.maneSection),p=Nn(c?.name||"",e),u=c?me(c.name,e):r("navScores",{},e),m=c?Ss(c.name,i.maneSection,e):"",f=c?Mn(c.name,e):[],d=c?xn(c.name,i.maneSection,e):"",b=l.hero&&l.hero!==l.thumb,g=new Map,h=new Map;for(let x of i.maneScores)if(x.division===i.maneDivision){g.set(x.map_id,(g.get(x.map_id)||0)+1);let z=h.get(x.map_id);(!z||Je(x,z)<0)&&h.set(x.map_id,x)}let y=i.maneScores.filter(x=>x.map_id===i.maneMapId&&x.division==="zero").length,v=i.maneScores.filter(x=>x.map_id===i.maneMapId&&x.division==="max").length,S=i.maneScores.filter(x=>x.map_id===i.maneMapId&&x.division===i.maneDivision).sort(Je),A=S[0]||null,_=is(S,i.maneRoleMode,x=>x.carry,e),M=new Map(_.map(([x,z])=>[x,z.label]));i.maneCarry&&!M.has(i.maneCarry)&&(i.maneCarry="");let $=le(i.maneQuery),C=!!(i.maneCarry||i.maneAfflatus||$),L=S.map((x,z)=>({record:x,rank:z+1})).filter(({record:x})=>{let z=i.maneRoleMode==="member"?Ct(x.team,x.carry):ue(x.carry);return i.maneCarry&&!z.some(j=>q(j)===i.maneCarry)||i.maneAfflatus&&!z.some(j=>Ri(j,i.maneAfflatus))?!1:$?le(x.display_name).includes($)||ue(x.carry).some(j=>kt(j,$))||(x.team||[]).some(j=>kt(j,$)):!0}),B=L.map(({record:x,rank:z})=>{let j=`mane-${x.id}`,ce=$e(x.carry,e),Q=(x.team||[]).map(we=>V(we,e)),{psychubes:Z,resonanceCodes:Se}=Ke(x);He.set(j,{mode:"mane",recordId:x.id,section:i.maneSection,mapId:c?.id||i.maneMapId,division:i.maneDivision,rank:z,title:u,bossEn:m,bossThumb:l.thumb,subtitle:`${be(i.maneSection,e)} · ${ae(i.maneDivision,e)}`,player:x.display_name,carry:ce,rawCarry:x.carry,team:x.team,displayTeam:Q,psychubes:Z,resonanceCodes:Se,score:x.score,date:Ue(x.created_at,e),related_url:x.related_url});let ve=z<=3?`top-${z} is-podium`:"is-regular",ye=i.highlightRecordId===j?"is-highlighted":"",fe=Qs(x,e);return`
      <article class="rank-row ${ve} ${ye}" data-record-row="${s(j)}">
        <div>${Kt(z,e)}</div>
        <div class="player-cell">
          <span class="player-name is-clickable is-player-name" data-open-player="${s(x.display_name)}" role="button" tabindex="0">${s(x.display_name)}</span>
          <div class="player-meta">
            <span title="${s(Ue(x.created_at,e))}">${s(us(x.created_at,e))}</span>
            ${va(x.related_url,r("videoGuideLink",{},e))}
            ${fe}
          </div>
        </div>
        <div class="lineup-cell">
          <div class="carry-line">
            <span class="carry-label">${s(r("mainDpsLabel",{},e))}</span>
            <span>${s(ce)}</span>
          </div>
          ${dn(x.team,x.carry,Z,e)}
        </div>
        ${zi({mode:"mane",record:x,rank:z,pid:j,psychubes:Z,resonanceCodes:Se,boardPeak:A,mapName:c?.name||"",stageFastest:null,lang:e})}
        <div class="result-cell">
          <div class="peak-score-ticket">
            <div class="peak-score-text">
              <span class="peak-label">${s(r("scoreLabel",{},e))}</span>
              <span class="score-value">${de(x.score,e)}</span>
            </div>
            ${qs(x.score,e)}
          </div>
          <div class="row-actions">
            <button type="button" class="card-trigger" data-poster="${s(j)}">${s(r("viewCardBtn",{},e))}</button>
          </div>
        </div>
      </article>`}).join(""),R=C?`${L.length} / ${S.length}`:`${Ee(i.maneDivision,e)} · ${ie(S.length,e)}`,G=i.maneSection==="new"?r("weaknessLabel",{},e):r("favoredLabel",{},e),D=(l.weakness||[]).length?`<span class="glance-weakness"><span class="glance-label">${s(G)}</span>${l.weakness.map(x=>{let z=ge[x];return z?`<span class="glance-aff-chip"><img src="${s(z.icon)}" alt="" aria-hidden="true" />${s(De(x,e))}</span>`:""}).join("")}</span>`:"",T=c?Cs(c.name,A?.score||0,e):null,w=T?.thresholds?.length?T.thresholds:[],I=i.maneSelectedAppraisal>=0&&i.maneSelectedAppraisal<w.length?i.maneSelectedAppraisal:-1,F=I>=0?w[I]:null,W=w.length?`<div class="boss-appraisal-strip" title="${s(r("appraisalClickHint",{},e))}">
         <div class="appraisal-rail">
           ${w.map((x,z)=>`
             <button type="button" class="appraisal-step ${x.reached?"is-cleared":""} ${I===z?"is-selected":""}" data-select-appraisal="${z}" aria-pressed="${I===z}" title="${s(x.scoreLabel)} · ${s(r("appraisalClickHint",{},e))}">
               <span class="appraisal-roman">${s(x.roman||Zt(z+1))}</span>
               <span class="appraisal-val">${s(x.scoreLabel)}</span>
             </button>`).join("")}
         </div>
       </div>
       ${F?`
         <div class="appraisal-callout" role="region" aria-label="${s(r("appraisalActiveLabel",{},e))}">
           <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
             <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
               <strong>${s(r("rowAppraisalStage",{roman:F.roman||Zt(I+1)},e))} · ${s(F.scoreLabel)}</strong>
               ${F.reached?`<span class="dossier-pill" style="border-color:rgba(130,196,136,0.52);color:#b5ebb9;background:rgba(84,152,92,0.2)">✓ ${s(r("appraisalClearedBadge",{},e))}</span>`:""}
             </div>
             <button type="button" class="text-link-btn" data-action="toggle-mane-mech">${s(i.maneMechOpen?r("btnCollapseMech",{},e):r("btnExpandMech",{},e))}</button>
           </div>
           <p>${Ge(F.desc,e)}</p>
         </div>`:""}`:"",ne=i.maneScores.filter(x=>x.map_id===i.maneMapId),re=!!(C||i.maneRoleMode!=="carry"),se=(i.maneCarry?1:0)+(i.maneAfflatus?1:0)+($?1:0)+(i.maneRoleMode==="member"?1:0);return`
    ${o}
    <div class="board-grid">
      <aside class="sidebar-panel ${i.mobileFilterOpen?"is-filter-open":""}" aria-label="${s(r("headingLineupFilter",{},e))}">
        <div class="sidebar-dossier-block">
          ${Ht(r("headingSurvey",{},e),r("headingSurveyEn",{},e),Ee(i.maneDivision,e))}
          <div class="dossier-list" role="listbox" aria-label="${s(r("headingSurvey",{},e))}">
            ${n.map((x,z)=>{let j=g.get(x.id)||0,ce=h.get(x.id),Q=gt(x),Z=Pe(x.name,i.maneSection),Se=me(x.name,e),ve=x.edition?`v${x.edition}`:Z.version?`v${Z.version}`:"",ye=(Z.weakness||[]).length?`<span class="dossier-aff-icons">${Z.weakness.map(we=>{let St=ge[we];return St?.icon?`<img src="${s(St.icon)}" alt="${s(De(we,e))}" loading="lazy" decoding="async" />`:""}).join("")}</span>`:"",fe=x.opens_at?`${i.maneSection==="new"&&ve?`${ve} · `:""}${r("opensAt",{time:ps(x.opens_at,e)},e)}`:ve||be("rerun",e);return`
                <button type="button" class="dossier-item ${x.id===i.maneMapId?"active":""} ${Q?"":"is-upcoming"} ${Z.thumb?"has-boss-bg":""}" data-mane-map="${s(x.id)}" title="${s(Se)} (${s(Q?ie(j,e):k("Opening Soon","待开放",e))})">
                  ${Z.thumb?`<span class="dossier-boss-art" style="background-image:url('${s(Z.thumb)}');background-position:${s(Z.pos)}" aria-hidden="true"></span>`:""}
                  <span class="survey-num-box" aria-hidden="true">${z+1}</span>
                  <span class="dossier-main">
                    <span class="dossier-name">${s(Se)}</span>
                    <span class="dossier-meta-line">
                      ${ye}
                      <span class="dossier-sub">${s(fe)}</span>
                    </span>
                  </span>
                  <span class="dossier-right-col">
                    ${Q&&ce?`<span class="dossier-peak-preview">${s(ct(ce.score,e))}</span>`:""}
                    <span class="dossier-badge">${s(Q?ie(j,e):k("Soon","待开放",e))}</span>
                  </span>
                </button>`}).join("")||`<p class="sidebar-note">${s(r("emptyTitleLoading",{},e))}</p>`}
          </div>
        </div>

        <div class="sidebar-portrayal-block">
          ${Ht(r("headingPortrayal",{},e),r("headingPortrayalEn",{},e))}
          <div class="portrayal-control-row">
            <div class="segmented-toggle">
              <button type="button" class="seg-btn ${i.maneDivision==="zero"?"active":""}" data-mane-div="zero">
                <span>${s(ae("zero",e))}</span><small>${s(ie(y,e))}</small>
              </button>
              <button type="button" class="seg-btn ${i.maneDivision==="max"?"active":""}" data-mane-div="max">
                <span>${s(ae("max",e))}</span><small>${s(ie(v,e))}</small>
              </button>
            </div>
            <button type="button" class="mobile-filter-toggle ${i.mobileFilterOpen?"open":""} ${se?"has-active":""}" data-action="toggle-mobile-filter" aria-expanded="${i.mobileFilterOpen}">
              <img class="uttu-micro-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
              <span>${s(r("mobileFilterBtn",{},e))}${se?` (${se})`:""}</span>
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
              <option value="">${s(i.maneRoleMode==="carry"?`${r("allCarriesOption",{},e)} (${_.length})`:`${r("allMembersOption",{},e)} (${_.length})`)}</option>
              ${Me(_.map(([x,z])=>[x,`${z.label} (${z.count})`]),i.maneCarry)}
            </select>
          </div>

          ${Ii(i.maneAfflatus,"data-mane-aff",e)}

          <div class="search-input-wrap">
            <img class="search-input-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
            <input id="maneSearchInput" class="filter-input has-icon" type="search" placeholder="${s(r("searchPlaceholderMane",{},e))}" value="${s(i.maneQuery)}" aria-label="${s(r("searchPlaceholderMane",{},e))}" />
          </div>
        </div>

        ${Pi(S,x=>x.carry,i.maneCarry,"mane",e)}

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
              ${D}
              ${f.map(x=>`<span class="tip-paper-tag">${s(x)}</span>`).join("")}
            </div>
            <div class="boss-headline-wrap">
              <h2>${s(u)}</h2>
              ${m?`<span class="boss-en-sub">${s(m)}</span>`:""}
            </div>
            <div class="boss-quick-glance">
              <span class="glance-meta">${s([i.maneSection==="new"&&c?.edition?`v${c.edition}`:"",p?.turns?_e(p.turns,e):"",c?.opens_at?r("opensAt",{time:ps(c.opens_at,e)},e):""].filter(Boolean).join(" · "))}</span>
              ${p?`<button type="button" class="mech-toggle-btn ${i.maneMechOpen?"active":""}" data-action="toggle-mane-mech" aria-expanded="${i.maneMechOpen}">${s(i.maneMechOpen?r("btnCollapseMech",{},e):r("btnExpandMech",{},e))}</button>`:""}
              ${d?`<a class="text-link-btn" href="${s(d)}" target="_blank" rel="noopener noreferrer">${s(r("bossWikiLink",{},e))}</a>`:""}
              ${i.maneCarry?`<span class="glance-active-chip">${s(i.maneRoleMode==="carry"?r("mainDpsLabel",{},e):r("roleAnyMember",{},e))}: ${s(M.get(i.maneCarry)||"")}</span>`:""}
              ${i.maneAfflatus?`<span class="glance-active-chip">${s(De(i.maneAfflatus,e))}</span>`:""}
              ${C?`<button type="button" class="glance-clear-btn" data-action="reset-mane-filter">✕ ${s(r("clearFilter",{},e))}</button>`:""}
            </div>
            ${W}
          </div>
          <div class="boss-peak-widget">
            <div class="boss-peak-eyebrow">
              <span>${s(r("bossPeakLabel",{},e))}</span>
              <span class="boss-peak-count">${s(R)}</span>
            </div>
            ${A?`<div class="peak-score-ticket">
                   <div class="peak-score-text">
                     <span class="peak-label is-player-name">${s(A.display_name)}</span>
                     <span class="score-value">${de(A.score,e)}</span>
                   </div>
                   ${qs(A.score,e)}
                 </div>`:`<div class="peak-score-ticket"><div class="peak-score-text"><span class="peak-label">${s(r("emptyTitleEmpty",{},e))}</span><span class="score-value">—</span></div></div>`}
            <div class="boss-peak-actions">
              ${i.connected&&gt(c)?`<button type="button" class="paper-btn boss-submit-btn" data-action="open-submit">${s(r("submitThisBoss",{},e))}</button>`:""}
            </div>
          </div>
        </div>

        ${uo(p,e)}

        ${Ni("mane",S,ne,e)}

        ${L.length?`<div class="rank-list">
               <div class="rank-list-head">
                 <span>${s(r("colRank",{},e))}</span><span>${s(r("colInvestigator",{},e))}</span><span>${s(r("colLineup",{},e))}</span><span>${s(r("colTactical",{},e))}</span><span class="col-right">${s(r("colScoreGrade",{},e))}</span>
               </div>
               ${B}
             </div>`:`<div class="empty-state">
               <span class="empty-glyph">✦</span>
               <h3>${s(i.loading?r("emptyTitleLoading",{},e):S.length?r("emptyTitleFiltered",{},e):c&&!gt(c)?k("Opening Soon","暂未开放",e):r("emptyTitleEmpty",{},e))}</h3>
               <p>${s(i.loading?r("statusSyncing",{},e):S.length?r("emptyDescFiltered",{},e):c&&!gt(c)?k(`Scheduled to open on ${Ue(c.opens_at,e)}. Submissions will unlock automatically.`,`预计于 ${Ue(c.opens_at,e)} 开放，届时将自动开启投稿。`,e):r("emptyDescMane",{},e))}</p>
               ${S.length?`<button type="button" class="outline-btn" data-action="reset-mane-filter">${s(r("clearFilter",{},e))}</button>`:i.connected&&gt(c)?`<button type="button" class="copper-btn" data-action="open-submit">${s(r("emptyActionSubmit",{},e))}</button>`:""}
             </div>`}
        <div class="board-foot">
          <span>${s(r("boardFootMane",{},e))}</span>
        </div>
      </section>
    </div>`}function yo(e,t=[]){let a=E(),n=i.maneSection==="new",o=n?[...new Set(t.map(h=>h.edition).filter(Boolean))]:[],c=i.maneTotalsEdition&&o.includes(i.maneTotalsEdition)?i.maneTotalsEdition:o[0]||e,l=n&&c?t.filter(h=>h.edition===c):t,p=n?c:"",u=l.length,m=Hs(i.maneTotals,i.maneSection,p,i.maneDivision,n?l.map(h=>h.id):null,a),f=N(a)?", ":"、",d=pe()&&i.dataSource==="offline"?`<button type="button" class="paper-btn btn-export-offline" data-action="export-offline-excel">${s(r("btnExportExcel",{},a))}</button>`:"",b=n&&o.length>1?`<div class="segmented-toggle totals-edition-toggle" role="group" aria-label="${s(r("fieldVersion",{},a))}">
         ${o.map(h=>`<button type="button" class="seg-btn ${h===c?"active":""}" data-mane-totals-ed="${s(h)}"><span>v${s(h)}</span></button>`).join("")}
       </div>`:"",g=m.length?Math.max(1,Number(m[0].total||1n)):1;return`
    <div class="board-panel">
      <div class="board-header">
        <div class="board-title-stack">
          <div class="board-survey-tag"><span>${s(r("totalsEyebrow",{},a))}</span></div>
          <div class="boss-headline-wrap">
            <h2>${s(r("totalsTitle",{},a))}</h2>
            <span class="boss-en-sub">${s(be(i.maneSection,a))}${c?` · v${s(c)}`:""}</span>
          </div>
          <div class="paper-tag-row">
            <span class="paper-tag">${s(ae(i.maneDivision,a))}</span>
            <span class="paper-tag dark">${s(hn(u,a))}</span>
          </div>
        </div>
        <div class="board-header-right">
          ${d}
          ${b}
          <div class="segmented-toggle" style="min-width:210px">
            <button type="button" class="seg-btn ${i.maneDivision==="zero"?"active":""}" data-mane-div="zero"><span>${s(ae("zero",a))}</span></button>
            <button type="button" class="seg-btn ${i.maneDivision==="max"?"active":""}" data-mane-div="max"><span>${s(ae("max",a))}</span></button>
          </div>
        </div>
      </div>

      <div class="totals-methodology">
        <div class="method-item">${s(r("totalsMethodScope",{},a))}</div>
        <div class="method-item">${s(r("totalsMethodZero",{},a))}</div>
        <div class="method-item">${s(r("totalsMethodMerge",{},a))}</div>
      </div>

      ${m.length?`<div class="table-scroll">
            <table class="archive-table table-mane-totals">
              <thead><tr><th style="width:76px">${s(r("colRank",{},a))}</th><th>${s(r("mainDpsLabel",{},a))}</th><th>${s(k("Per-Boss Best Breakdown","各图最高分明细",a))}</th><th class="num-col">${s(k("Total Score","调查总分",a))}</th></tr></thead>
              <tbody>
                ${m.map((h,y)=>{let v=Math.min(100,Math.max(4,Math.round(Number(h.total||0n)/g*100)));return`
                    <tr>
                      <td class="cell-rank">${Kt(y+1,a)}</td>
                      <td class="cell-entity">
                        <div style="display:flex;align-items:center;gap:6px">
                          <span data-open-char="${s(h.carry_cn||h.carry_name)}" role="button" tabindex="0" style="cursor:pointer;display:inline-flex" title="${s(h.carry_name)}">${Bi(h.carry_cn||h.carry_name,a)}</span>
                          <button type="button" class="entity-jump-btn" data-jump-mane-carry="${s(h.carry_key)}" data-jump-carry-name="${s(h.carry_name)}" data-jump-map="${s(h.map_scores?.[0]?.map_id||"")}" title="${s(h.carry_name)}">
                            <span style="min-width:0">
                              <strong style="font-family:var(--font-serif);font-size:15px">${s(h.carry_name)}</strong>
                            </span>
                            <span class="entity-jump-arrow" aria-hidden="true">↗</span>
                          </button>
                        </div>
                      </td>
                      <td class="cell-detail">
                        <details class="map-breakdown">
                          <summary>${s(r("totalsBreakdownSummary",{count:h.map_count},a))}${u?` / ${u}`:""}</summary>
                          <ul>
                            ${(h.map_scores||[]).map(S=>{let A=Pe(S.name,i.maneSection);return`
                              <li>
                                ${A?.thumb?`<img class="breakdown-boss-thumb" src="${s(A.thumb)}" alt="" aria-hidden="true" loading="lazy" decoding="async" />`:""}
                                <strong>${s(me(S.name,a))}</strong> · <span style="display:inline;color:var(--copper-bright)">${de(S.score,a)}</span>
                                <button type="button" class="text-link-btn" style="margin-left:8px" data-jump-mane-carry="${s(h.carry_key)}" data-jump-carry-name="${s(h.carry_name)}" data-jump-map="${s(S.map_id)}">${s(r("totalsWatchMap",{},a))}</button>
                                <span>${s(r("colInvestigator",{},a))}: <em class="is-player-name" style="font-style:normal">${s(S.player)}</em> · ${s((S.team||[]).map(_=>V(_,a)).join(f))}</span>
                              </li>`}).join("")}
                          </ul>
                        </details>
                      </td>
                      <td class="num-col cell-primary" data-label="${s(k("Total Score","调查总分",a))}">
                        <span class="score-value">${de(h.total,a)}</span>
                        <div class="totals-bar-track"><div class="totals-bar-fill" style="width:${v}%"></div></div>
                      </td>
                    </tr>`}).join("")}
              </tbody>
            </table>
          </div>`:`<div class="empty-state"><span class="empty-glyph">✦</span><h3>${s(it.has("maneTotals")||i.loading?r("emptyTitleLoading",{},a):r("totalsEmpty",{},a))}</h3></div>`}
      <div class="board-foot">
        <span>${s(ae(i.maneDivision,a))} · ${s(ie(m.length,a))}</span>
      </div>
    </div>`}function vo(){let e=E(),t=N(e)?"en":"zh-CN",a={all:r("playersScopeAll",{},e),new:r("playersScopeNew",{},e),rerun:r("playersScopeRerun",{},e)},n={all:r("playersDivAll",{},e),zero:ae("zero",e),max:ae("max",e)},o=Be("new"),c=Be("rerun"),l=i.manePlayerScope==="new"?o:i.manePlayerScope==="rerun"?c:[...o,...c],p=new Map(l.map(d=>[d.id,d])),u=new Map;for(let d of i.maneScores){if(!p.has(d.map_id)||i.manePlayerDiv!=="all"&&d.division!==i.manePlayerDiv)continue;let b=`${d.map_id}::${d.division}`;u.has(b)||u.set(b,[]),u.get(b).push(d)}let m=new Map;for(let d of u.values())d.sort(Je),d.forEach((b,g)=>{let h=g+1,y=le(b.display_name);if(!y)return;let v=m.get(y);v||(v={name:b.display_name,recordCount:0,firstCount:0,podiumCount:0,bestScore:0n,bestLabel:"",carryCounts:new Map,entries:[]},m.set(y,v));let S=p.get(b.map_id),A=S?me(S.name,e):r("modeMane",{},e),_=BigInt(b.score||0);v.recordCount+=1,h===1&&(v.firstCount+=1),h<=3&&(v.podiumCount+=1);for(let M of ue(b.carry)){let $=te(M);if(!$)continue;let C=v.carryCounts.get($.id);C?C.count+=1:v.carryCounts.set($.id,{char:$,count:1})}_>v.bestScore&&(v.bestScore=_,v.bestLabel=`${A} · ${Ee(b.division,e)}`),v.entries.push({id:b.id,section:S?.section||"new",mapId:b.map_id,mapName:A,division:b.division,rank:h,score:_,carry:$e(b.carry,e)})});let f=[...m.values()].map(d=>(d.entries.sort((b,g)=>b.rank-g.rank||(g.score>b.score?1:g.score<b.score?-1:0)),d.favChars=[...d.carryCounts.values()].sort((b,g)=>g.count-b.count).slice(0,3),d)).sort((d,b)=>b.recordCount-d.recordCount||b.firstCount-d.firstCount||b.podiumCount-d.podiumCount||(b.bestScore>d.bestScore?1:b.bestScore<d.bestScore?-1:0)||String(d.name).localeCompare(String(b.name),t));return`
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
                  <th>${s(k("Timekeeper","调查员",e))}</th>
                  <th>${s(k("Honors & Active Rankings","荣誉分布与持榜明细",e))}</th>
                  <th class="num-col">${s(r("playersBestScore",{},e))}</th>
                  <th class="num-col" style="width:128px">${s(r("playersHoldings",{},e))}</th>
                </tr>
              </thead>
              <tbody>
                ${f.map((d,b)=>`
                  <tr>
                    <td class="cell-rank">${Kt(b+1,e)}</td>
                    <td class="cell-entity">
                      <div style="display:flex;flex-direction:column;gap:4px">
                        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                          <span class="player-name is-clickable is-player-name" data-open-player="${s(d.name)}" role="button" tabindex="0">${s(d.name)}</span>
                          <button type="button" class="text-link-btn" data-jump-mane-player="${s(d.name)}" data-jump-section="${s(d.entries[0]?.section||"new")}" data-jump-map="${s(d.entries[0]?.mapId||"")}" data-jump-div="${s(d.entries[0]?.division||"zero")}">${s(r("totalsWatchMap",{},e))}</button>
                        </div>
                        ${d.favChars.length?`
                          <div class="hof-fav-chars">
                            ${d.favChars.map(({char:g})=>{let h=V(g.name,e);return g.portrait?`<img src="${s(g.portrait)}" alt="${s(h)}" title="${s(h)}" data-open-char="${s(g.name)}" role="button" tabindex="0" style="cursor:pointer" loading="lazy" decoding="async" />`:""}).join("")}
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
                              <strong>#${g.rank} ${s(g.mapName)}</strong> (${s(Ee(g.division,e))}) ·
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
    </div>`}function $o(){let e=E(),t=r("rulesManeItems",{},e)||[];return`
    ${$a("mane-rules",e)}
    <div class="rules-grid">
      ${t.map(([a,n,o])=>`
        <article class="rule-card">
          <span class="rule-num">${s(a)}</span>
          <h3>${s(n)}</h3>
          <p>${s(o)}</p>
        </article>`).join("")}
    </div>`}function So(e,t,a=E()){let n=e?.enemies||[];if(!n.length)return[];let c=String(t?.enemies||"").split("+").map(l=>l.trim()).filter(Boolean);return n.map((l,p)=>{let u=c[p]||"",m=u.match(/[（(]([^）)]+)[）)]/),f=u.match(/×\s*(\d+)/),d=m?`${m[1]}${f?` ×${f[1]}`:""}`:"";return{name:N(a)?l.en:l.name,icon:l.icon,hp:d}})}function wo(){let e=E();if(i.fbPage==="rules")return Co();if(i.fbPage==="carries")return _o();if(i.fbPage==="players")return ko();let t=i.fbVersions.find(w=>w.id===i.fbVersionId),a=xe(i.fbVersionId);i.fbVersions.length&&!a.some(w=>w.id===i.fbStageId)&&(i.fbStageId=a[0]?.id||"");let n=a.find(w=>w.id===i.fbStageId),o=zn(n,e),c=La(n),l=n?wt(n.name,e):r("fbTitle",{},e),p=l.split(/\s*[\/／]\s*/).map(w=>w.trim()).filter(Boolean),u=So(c,o,e),m=N(e)?c?.wikiEn:c?.wikiZh,f=new Map,d=new Map;for(let w of i.fbRecords)if(w.group_code===i.fbGroup){f.set(w.stage_id,(f.get(w.stage_id)||0)+1);let I=d.get(w.stage_id);(I===void 0||Number(w.rounds)<I)&&d.set(w.stage_id,Number(w.rounds))}let b=i.fbRecords.filter(w=>w.stage_id===i.fbStageId&&w.group_code==="zero").length,g=i.fbRecords.filter(w=>w.stage_id===i.fbStageId&&w.group_code==="max").length,h=i.fbRecords.filter(w=>w.stage_id===i.fbStageId&&w.group_code===i.fbGroup).sort(ot),y=h[0]||null,v=is(h,i.fbRoleMode,w=>w.carry_name,e),S=new Map(v.map(([w,I])=>[w,I.label]));i.fbCarry&&!S.has(i.fbCarry)&&(i.fbCarry="");let A=le(i.fbQuery),_=i.fbGroup==="zero"&&i.fbResonanceOnly,M=!!(i.fbCarry||i.fbAfflatus||A||_),$=h.map((w,I)=>({record:w,rank:I+1})).filter(({record:w})=>{if(_&&!w.resonance_ten)return!1;let I=Ct(w.team,w.carry_name),F=i.fbRoleMode==="member"?I:ue(w.carry_name);return i.fbCarry&&!F.some(W=>q(W)===i.fbCarry)||i.fbAfflatus&&!F.some(W=>Ri(W,i.fbAfflatus))?!1:A?le(w.display_name).includes(A)||ue(w.carry_name).some(W=>kt(W,A))||I.some(W=>kt(W,A))||(w.team||[]).some(W=>le(W).includes(A)):!0}),C=i.fbArchives.filter(w=>!_&&w.stage_id===i.fbStageId&&w.group_code===i.fbGroup).sort((w,I)=>w.display_order-I.display_order),L=$.map(({record:w,rank:I})=>{let F=`fb-${w.id}`,W=$e(w.carry_name,e),ne=cn(w.team)?w.team:(w.team||[]).map(Q=>V(Q,e)),{psychubes:re,resonanceCodes:se}=Ke(w);He.set(F,{mode:"flashback",recordId:w.id,versionId:t?.id||i.fbVersionId,stageId:n?.id||i.fbStageId,group:i.fbGroup,rank:I,title:l,bossEn:o?.code||"",bossThumb:c?.hero||"",subtitle:`${t?Te(t,e):""} · ${ae(i.fbGroup,e)}`,player:w.display_name,carry:W,rawCarry:w.carry_name,team:w.team,displayTeam:ne,psychubes:re,resonanceCodes:se,resonanceTen:!!(w.group_code==="zero"&&w.resonance_ten),rounds:w.rounds,date:Ue(w.created_at,e),related_url:w.related_url});let x=I<=3?`top-${I} is-podium`:"is-regular",z=i.highlightRecordId===F?"is-highlighted":"",j=Qs(w,e),ce=Number(w.rounds)<=2;return`
      <article class="rank-row ${x} ${z}" data-record-row="${s(F)}">
        <div>${Kt(I,e)}</div>
        <div class="player-cell">
          <span class="player-name is-clickable is-player-name" data-open-player="${s(w.display_name)}" role="button" tabindex="0">${s(w.display_name)}</span>
          <div class="player-meta">
            <span title="${s(Ue(w.created_at,e))}">${s(us(w.created_at,e))}</span>
            ${va(w.related_url,r("videoGuideLink",{},e))}
            ${w.group_code==="zero"&&w.resonance_ten?yi(e):""}
            ${j}
          </div>
        </div>
        <div class="lineup-cell">
          <div class="carry-line">
            <span class="carry-label">${s(r("mainDpsLabel",{},e))}</span>
            <span>${s(W)}</span>
          </div>
          ${dn(w.team,w.carry_name,re,e)}
        </div>
        ${zi({mode:"flashback",record:w,rank:I,pid:F,psychubes:re,resonanceCodes:se,boardPeak:null,mapName:"",stageFastest:y,lang:e})}
        <div class="result-cell">
          <span class="round-badge ${ce?"is-fast":""}">${w.rounds}<small>${s(N(e)?Number(w.rounds)===1?"Round":"Rounds":"回合")}</small></span>
          <div class="row-actions">
            <button type="button" class="card-trigger" data-poster="${s(F)}">${s(r("viewCardBtn",{},e))}</button>
          </div>
        </div>
      </article>`}).join(""),B=C.length?`
    <div class="board-foot"><span>${s(r("adminTabHistorical",{},e))} · ${s(ae(i.fbGroup,e))}</span></div>
    <div class="table-scroll">
      <table class="archive-table table-fb-archives">
        <thead><tr><th>${s(r("mainDpsLabel",{},e))}</th><th>${s(r("legacyTeamLabel",{},e))}</th><th>${s(r("colInvestigator",{},e))}</th><th class="num-col">${s(r("colRounds",{},e))}</th></tr></thead>
        <tbody>
          ${C.map(w=>`
            <tr>
              <td class="cell-entity" data-label="${s(r("mainDpsLabel",{},e))}">${(w.carry_names||[]).map(I=>s(V(I,e))).join(" / ")}</td>
              <td class="cell-detail" data-label="${s(r("legacyTeamLabel",{},e))}">${s(w.lineup_label)}</td>
              <td class="cell-secondary is-player-name" data-label="${s(r("colInvestigator",{},e))}">${s(w.credited_player)}</td>
              <td class="num-col cell-primary" data-label="${s(r("colRounds",{},e))}">≤ 6R</td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`:"",R=M?`${$.length} / ${h.length}`:`${Ee(i.fbGroup,e)} · ${ie(h.length,e)}`,G=i.fbRecords.filter(w=>w.stage_id===i.fbStageId),D=!!(M||i.fbRoleMode!=="carry"),T=[i.fbCarry,i.fbAfflatus,A,i.fbRoleMode==="member",_].filter(Boolean).length;return`
    <div class="section-bar fb-section-bar">
      <div class="fb-version-picker">
        <label for="fbVersionSelect" class="fb-version-label">${s(r("versionSelectLabel",{},e))}</label>
        <select id="fbVersionSelect" class="filter-select fb-version-select">
          ${Me(i.fbVersions.map(w=>[w.id,Te(w,e)]),i.fbVersionId)}
        </select>
      </div>
      <button type="button" class="ghost-btn icon-btn section-refresh-btn" data-action="refresh" title="${s(r("btnRefresh",{},e))}" aria-label="${s(r("btnRefresh",{},e))}"><img class="uttu-micro-icon" src="./assets/uttu/btn_reset.webp" alt="" aria-hidden="true" /><span class="btn-label">${s(r("btnRefresh",{},e))}</span></button>
    </div>

    ${$a("fb-board",e)}

    <div class="board-grid">
      <aside class="sidebar-panel ${i.mobileFilterOpen?"is-filter-open":""}" aria-label="${s(r("headingLineupFilter",{},e))}">
        <div class="sidebar-dossier-block">
          ${Ht(r("headingStageSelect",{},e),r("headingStageSelectEn",{},e),Ee(i.fbGroup,e))}
          <div class="dossier-list">
            ${a.map(w=>{let I=f.get(w.id)||0,F=d.get(w.id),W=La(w),ne=wt(w.name,e),re=(W?.enemies||[]).map(se=>N(e)?se.en:se.name).join(" · ")||`Stage ${w.stage_no}`;return`
                <button type="button" class="dossier-item ${w.id===i.fbStageId?"active":""} ${W?.thumb?"has-boss-bg":""}" data-fb-stage="${s(w.id)}" title="${s(ne)} (${s(ie(I,e))})">
                  ${W?.thumb?`<span class="dossier-boss-art" style="background-image:url('${s(W.thumb)}');background-position:${s(W.pos)}" aria-hidden="true"></span>`:""}
                  <span class="survey-num-box" aria-hidden="true">${Zt(w.stage_no)}</span>
                  <span class="dossier-main">
                    <span class="dossier-name">${s(ne)}</span>
                    <span class="dossier-sub">${s(re)}</span>
                  </span>
                  <span class="dossier-right-col">
                    ${F!==void 0?`<span class="dossier-peak-preview">${s(r("roundsUnit",{n:F},e))}</span>`:""}
                    <span class="dossier-badge">${s(ie(I,e))}</span>
                  </span>
                </button>`}).join("")||`<p class="sidebar-note">${s(i.loading?r("emptyTitleLoading",{},e):r("emptyTitleEmpty",{},e))}</p>`}
          </div>
        </div>

        <div class="sidebar-portrayal-block">
          ${Ht(r("headingPortrayal",{},e),r("headingPortrayalEn",{},e))}
          <div class="portrayal-control-row">
            <div class="segmented-toggle">
              <button type="button" class="seg-btn ${i.fbGroup==="zero"?"active":""}" data-fb-group="zero">
                <span>${s(ae("zero",e))}</span><small>${s(ie(b,e))}</small>
              </button>
              <button type="button" class="seg-btn ${i.fbGroup==="max"?"active":""}" data-fb-group="max">
                <span>${s(ae("max",e))}</span><small>${s(ie(g,e))}</small>
              </button>
            </div>
            <button type="button" class="mobile-filter-toggle ${i.mobileFilterOpen?"open":""} ${T?"has-active":""}" data-action="toggle-mobile-filter" aria-expanded="${i.mobileFilterOpen}">
              <img class="uttu-micro-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
              <span>${s(r("mobileFilterBtn",{},e))}${T?` (${T})`:""}</span>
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
            <button type="button" class="filter-reset-btn" data-action="reset-fb-filter" ${D?"":"disabled"} title="${s(r("clearFilter",{},e))}">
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
              <option value="">${s(i.fbRoleMode==="carry"?`${r("allCarriesOption",{},e)} (${v.length})`:`${r("allMembersOption",{},e)} (${v.length})`)}</option>
              ${Me(v.map(([w,I])=>[w,`${I.label} (${I.count})`]),i.fbCarry)}
            </select>
          </div>

          ${Ii(i.fbAfflatus,"data-fb-aff",e)}

          <div class="search-input-wrap">
            <img class="search-input-icon" src="./assets/uttu/btn_search.webp" alt="" aria-hidden="true" />
            <input id="fbSearchInput" class="filter-input has-icon" type="search" placeholder="${s(r("searchPlaceholderFb",{},e))}" value="${s(i.fbQuery)}" aria-label="${s(r("searchPlaceholderFb",{},e))}" />
          </div>
        </div>

        ${Pi(h,w=>w.carry_name,i.fbCarry,"flashback",e)}

        <div class="sidebar-note">
          ${s(r("sidebarNoteFb",{},e))}
        </div>
      </aside>

      <div>
        <section class="board-panel">
          <div class="board-header ${c?.hero?"has-fb-art":""}">
            <span class="boss-stamp-edge" aria-hidden="true"></span>
            ${c?.hero?`<div class="boss-header-backdrop" style="background-image:url('${s(c.hero)}');background-position:${s(c.pos)}" aria-hidden="true"></div>`:""}
            <div class="boss-header-scrim" aria-hidden="true"></div>
            <div class="board-title-stack">
              <div class="boss-headline-wrap">
                <h2>${s(l)}</h2>
                <span class="boss-en-sub">${s(o?.code||`STAGE ${n?.stage_no||""}`)}</span>
              </div>
              ${p.length?`
                <div class="fb-archetype-row">
                  ${p.map(w=>`<span class="fb-archetype-tag">✦ ${s(w)}</span>`).join("")}
                </div>`:""}
              ${u.length?`
                <div class="fb-enemy-strip">
                  ${u.map(w=>`
                    <div class="fb-enemy-chip">
                      <img class="fb-enemy-avatar" src="${s(w.icon)}" alt="${s(w.name)}" loading="eager" decoding="async" />
                      <div class="fb-enemy-meta">
                        <span class="fb-enemy-name">${s(w.name)}</span>
                        ${w.hp?`<span class="fb-enemy-hp">${s(w.hp)}</span>`:""}
                      </div>
                    </div>`).join("")}
                </div>`:""}
              <div class="boss-quick-glance">
                ${i.fbGroup==="zero"?`<button type="button" class="resonance-tag" data-action="fb-resonance" aria-pressed="${_}">✦ ${s(r("res10Filter",{},e))}</button>`:""}
                ${o?`<button type="button" class="mech-toggle-btn ${i.fbMechOpen?"active":""}" data-action="toggle-fb-mech" aria-expanded="${i.fbMechOpen}">${s(i.fbMechOpen?r("btnCollapseStageMech",{},e):r("btnExpandStageMech",{},e))}</button>`:""}
                ${m?`<a class="text-link-btn" href="${s(m)}" target="_blank" rel="noopener noreferrer">${s(r("stageWikiLink",{},e))}</a>`:""}
                ${i.fbCarry?`<span class="glance-active-chip">${s(i.fbRoleMode==="carry"?r("mainDpsLabel",{},e):r("roleAnyMember",{},e))}: ${s(S.get(i.fbCarry)||"")}</span>`:""}
                ${i.fbAfflatus?`<span class="glance-active-chip">${s(De(i.fbAfflatus,e))}</span>`:""}
                ${M?`<button type="button" class="glance-clear-btn" data-action="reset-fb-filter">✕ ${s(r("clearFilter",{},e))}</button>`:""}
              </div>
            </div>
            <div class="boss-peak-widget">
              <div class="boss-peak-eyebrow">
                <span>${s(r("metricFastest",{},e))}</span>
                <span class="boss-peak-count">${s(R)}</span>
              </div>
              ${y?`<div class="peak-score-ticket">
                     <div class="peak-score-text">
                       <span class="peak-label is-player-name">${s(y.display_name)}</span>
                       <span class="score-value">${s(_e(y.rounds,e))}</span>
                     </div>
                   </div>`:`<div class="peak-score-ticket"><div class="peak-score-text"><span class="peak-label">${s(r("emptyTitleEmpty",{},e))}</span><span class="score-value">—</span></div></div>`}
              <div class="boss-peak-actions">
                ${i.connected&&n?`<button type="button" class="paper-btn boss-submit-btn" data-action="open-submit">${s(r("submitThisStage",{},e))}</button>`:""}
              </div>
            </div>
          </div>

          ${mo(o,e)}

          ${Ni("flashback",h,G,e)}

          ${$.length?`<div class="rank-list">
                 <div class="rank-list-head">
                   <span>${s(r("colRank",{},e))}</span><span>${s(r("colPlayerTime",{},e))}</span><span>${s(r("colLineup",{},e))}</span><span>${s(r("colArchetype",{},e))}</span><span class="col-right">${s(r("colRounds",{},e))}</span>
                 </div>
                 ${L}
               </div>`:C.length?"":`<div class="empty-state">
                 <span class="empty-glyph">✧</span>
                 <h3>${s(i.loading?r("emptyTitleLoading",{},e):M?r("emptyTitleFiltered",{},e):r("emptyTitleEmpty",{},e))}</h3>
                 <p>${s(i.loading?r("statusSyncing",{},e):M?r("emptyDescFiltered",{},e):r("emptyDescFb",{},e))}</p>
                 ${M?`<button type="button" class="outline-btn" data-action="reset-fb-filter">${s(r("clearFilter",{},e))}</button>`:i.connected?`<button type="button" class="copper-btn" data-action="open-submit">${s(r("emptyActionSubmit",{},e))}</button>`:""}
               </div>`}
          ${B}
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
    </div>`}function _o(){let e=E(),t=N(e)?"en":"zh-CN",a={period:r("carryScopePeriod",{},e),all:r("carryScopeAll",{},e)},n={appearance_count:r("carryMetricAppearances",{},e),challenge_count:k("Stages Cleared","通关关卡数",e)},o=i.fbCarryScope==="period"?i.fbVersionId:null,c=i.fbVersions.find(g=>g.id===o),l=i.fbCarryMetric,p=l==="appearance_count"?"challenge_count":"appearance_count",u=o?xe(o).length:new Set(i.fbStages.map(g=>g.challenge_id)).size,m=new Map(i.fbStages.map(g=>[g.id,g])),f=new Map;for(let g of i.fbRecords){if(o&&g.version_id!==o)continue;let h=m.get(g.stage_id)?.challenge_id||g.stage_id,y=JSON.stringify([h,g.group_code,g.team_key||xt(g.team)]);for(let v of ue(g.carry_name)){let S=q(v);f.has(S)||f.set(S,new Set),f.get(S).add(y)}}let d=new Map;for(let g of i.fbCarries){if(g.version_id!==o)continue;let h=q(g.carry_name),y=V(g.carry_name,e),v=Ne(g.carry_name),S=d.get(h);S?S.challenge_count=Math.min(u||999,Math.max(S.challenge_count,Number(g.challenge_count||0))):d.set(h,{carry_key:h,carry_name:y,carry_cn:v,appearance_count:f.get(h)?.size||0,challenge_count:Number(g.challenge_count||0)})}let b=[...d.values()].filter(g=>g[l]>0).sort((g,h)=>h[l]-g[l]||h[p]-g[p]||String(g.carry_name).localeCompare(String(h.carry_name),t));return`
    <div class="section-bar">
      <div class="section-tabs">
        ${Object.entries(a).map(([g,h])=>`<button type="button" class="section-tab-btn ${g===i.fbCarryScope?"active":""}" data-fb-carry-scope="${g}">${s(h)}</button>`).join("")}
      </div>
      <div class="section-tabs">
        ${Object.entries(n).map(([g,h])=>`<button type="button" class="outline-btn ${g===l?"selected":""}" data-fb-carry-metric="${g}">${s(h)}</button>`).join("")}
      </div>
    </div>

    <div class="board-panel">
      <div class="board-header">
        <div class="board-title-stack">
          <div class="board-survey-tag"><span>${s(k("CARRY RANKING · MAIN DPS METRICS","CARRY RANKING · 主 C 登场统计",e))}</span></div>
          <div class="boss-headline-wrap">
            <h2>${s(r("carriesPageTitle",{},e))}</h2>
            <span class="boss-en-sub">Top Arcanist Carries</span>
          </div>
          <div class="paper-tag-row">
            <span class="paper-tag dark">${s(i.fbCarryScope==="all"?r("carryScopeAll",{},e):c?Te(c,e):r("carryScopePeriod",{},e))}</span>
          </div>
        </div>
        <span class="count-tag">${s(ie(b.length,e))}</span>
      </div>
      ${b.length?`<div class="table-scroll">
            <table class="archive-table table-fb-carries">
              <thead><tr><th style="width:76px">${s(r("colRank",{},e))}</th><th>${s(r("mainDpsLabel",{},e))}</th><th class="num-col">${s(n[l])}</th><th class="num-col">${s(n[p])}</th></tr></thead>
              <tbody>
                ${b.map((g,h)=>`
                    <tr>
                      <td class="cell-rank">${Kt(h+1,e)}</td>
                      <td class="cell-entity">
                        <div style="display:flex;align-items:center;gap:6px">
                          <span data-open-char="${s(g.carry_cn)}" role="button" tabindex="0" style="cursor:pointer;display:inline-flex" title="${s(g.carry_name)}">${Bi(g.carry_cn,e)}</span>
                          <button type="button" class="entity-jump-btn" data-jump-fb-carry="${s(g.carry_key)}" data-jump-carry-name="${s(g.carry_name)}" title="${s(g.carry_name)}">
                            <span style="min-width:0">
                              <strong style="font-family:var(--font-serif);font-size:15px">${s(g.carry_name)}</strong>
                            </span>
                            <span class="entity-jump-arrow" aria-hidden="true">↗</span>
                          </button>
                        </div>
                      </td>
                      <td class="num-col cell-primary" data-label="${s(n[l])}"><span class="score-value">${g[l]}</span></td>
                      <td class="num-col cell-secondary" data-label="${s(n[p])}" style="color:var(--linen)">${g[p]}</td>
                    </tr>`).join("")}
              </tbody>
            </table>
          </div>`:`<div class="empty-state"><span class="empty-glyph">◇</span><h3>${s(it.has("fbCarries")||i.loading?r("emptyTitleLoading",{},e):r("emptyTitleEmpty",{},e))}</h3></div>`}
      <div class="board-foot"><span>${s(r("carriesPageSub",{},e))}</span></div>
    </div>`}function Vi(e=i.fbVersionId){let t=new Map(i.fbStages.map(o=>[o.id,o])),a=new Map;for(let o of i.fbRecords){let c=String(o.display_name||"").trim(),l=le(c);if(!l)continue;let p=a.get(l);p?o.created_at&&(!p.latestAt||String(o.created_at)>String(p.latestAt))&&(p.display_name=c,p.latestAt=o.created_at):(p={key:l,display_name:c,latestAt:o.created_at||"",periodKeys:new Set,allTimeKeys:new Set},a.set(l,p));let u=t.get(o.stage_id),m=o.version_id||u?.version_id||null,f=u?.challenge_id||o.stage_id,d=o.team_key||xt(o.team||[]);p.allTimeKeys.add(JSON.stringify([f,o.group_code,d])),e&&m===e&&p.periodKeys.add(JSON.stringify([o.stage_id,o.group_code,d]))}let n=new Map;for(let o of i.fbPlayers){let c=String(o.display_name||"").trim(),l=le(c);if(!l||a.has(l))continue;let p=n.get(l);p||(p={key:l,display_name:c,periodCount:0,appearance_count:0},n.set(l,p));let u=Number(o.appearance_count||0);o.version_id===null?p.appearance_count+=u:e&&o.version_id===e&&(p.periodCount+=u)}return[...[...a.values()].map(o=>({key:o.key,display_name:o.display_name,periodCount:o.periodKeys.size,appearance_count:o.allTimeKeys.size})),...[...n.values()].filter(o=>o.appearance_count>0||o.periodCount>0)]}function ko(){let e=E(),t=N(e)?"en":"zh-CN",a=i.fbVersions.find(l=>l.id===i.fbVersionId),n=new Map,o=new Map;for(let l of i.fbRecords){let p=`${l.stage_id}::${l.group_code}`;o.has(p)||o.set(p,[]),o.get(p).push(l)}for(let l of o.values())l.sort(ot),l.forEach((p,u)=>{let m=le(p.display_name);if(!m)return;let f=n.get(m);f||(f={crowns:0,podiums:0,carries:new Map},n.set(m,f)),u===0&&(f.crowns+=1),u<3&&(f.podiums+=1);for(let d of ue(p.carry_name)){let b=te(d);if(!b)continue;let g=f.carries.get(b.id);g?g.count+=1:f.carries.set(b.id,{char:b,count:1})}});let c=Vi(i.fbVersionId).map(l=>{let p=n.get(l.key);return{...l,crowns:p?.crowns||0,podiums:p?.podiums||0,favChars:p?[...p.carries.values()].sort((u,m)=>m.count-u.count).slice(0,3):[]}}).sort((l,p)=>p.periodCount-l.periodCount||p.appearance_count-l.appearance_count||String(l.display_name).localeCompare(String(p.display_name),t));return`
    <div class="section-bar">
      <div class="fb-version-picker">
        <label for="fbVersionSelect" class="fb-version-label">${s(r("versionSelectLabel",{},e))}</label>
        <select id="fbVersionSelect" class="filter-select fb-version-select">
          ${Me(i.fbVersions.map(l=>[l.id,Te(l,e)]),i.fbVersionId)}
        </select>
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
            <span class="paper-tag dark">${s(a?Te(a,e):r("fbCycleFallback",{},e))}</span>
          </div>
        </div>
        <span class="count-tag">${s(ie(c.length,e))}</span>
      </div>
      ${c.length?`<div class="table-scroll">
            <table class="archive-table table-fb-players">
              <thead><tr><th style="width:76px">${s(r("colRank",{},e))}</th><th>${s(k("Timekeeper","玩家昵称",e))}</th><th class="num-col">${s(r("playersPeriodHoldings",{},e))}</th><th class="num-col">${s(r("playersAllTimeHoldings",{},e))}</th></tr></thead>
              <tbody>
                ${c.map((l,p)=>`
                  <tr>
                    <td class="cell-rank">${Kt(p+1,e)}</td>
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
                            ${l.favChars.map(({char:u})=>{let m=V(u.name,e);return u.portrait?`<img src="${s(u.portrait)}" alt="${s(m)}" title="${s(m)}" data-open-char="${s(u.name)}" role="button" tabindex="0" style="cursor:pointer" loading="lazy" decoding="async" />`:""}).join("")}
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
    </div>`}function Co(){let e=E(),t=r("rulesFbItems",{},e)||[];return`
    ${$a("fb-board",e)}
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
    </div>`}function Oe(e){return e?new Promise(t=>{let a=new Image;a.onload=()=>t(a),a.onerror=()=>t(null),a.src=e}):Promise.resolve(null)}function Lt(e,t,a,n,o,c,l=.08){let p=t.naturalWidth/t.naturalHeight,u=o/c,m=0,f=0,d=t.naturalWidth,b=t.naturalHeight;p>u?(d=t.naturalHeight*u,m=(t.naturalWidth-d)*.5):(b=t.naturalWidth/u,f=(t.naturalHeight-b)*l),e.drawImage(t,m,f,d,b,a,n,o,c)}function Vs(e,t,a,n,o,c,l){let p=n;for(;p>o&&(e.font=`${c} ${p}px ${l}`,!(e.measureText(t).width<=a));)p-=2;return e.font=`${c} ${p}px ${l}`,p}async function Eo(e){let t=E(),a=N(t),n=i.posterTheme==="obsidian";try{document.fonts?.ready&&await document.fonts.ready}catch{}let o=e.psychubes||[],c=e.resonanceCodes||[],l=o.some(Boolean),p=c.some(Boolean),u=1200,m=l?p?806:770:p?726:684,f=document.createElement("canvas");f.width=u,f.height=m;let d=f.getContext("2d"),b=e.mode==="mane",g=a?'"UTTU Regular", "Playfair Display", Georgia, serif':'"Noto Serif SC", "UTTU Regular", "Songti SC", "Microsoft YaHei", serif',h=a?'"Cinzel Decorative", "UTTU Regular", Georgia, serif':'"Cinzel Decorative", "Noto Serif SC", Georgia, serif',y='"UTTU Typewriter", "Courier New", monospace',v=n?{bg0:"#211914",bg1:"#15100d",bg2:"#0e0b09",fadeSolid:"#1b1410",fadeMid:"rgba(27,20,16,0.35)",fadeEnd:"rgba(27,20,16,0)",wmAlpha:.2,frameOuter:"#c89b54",frameInner:"rgba(229, 186, 115, 0.34)",stripe:b?"#df6931":"#e5ba73",kicker:"#e5ba73",title:"#fbf4e8",bossSub:"#d8a66a",sub:"#c5b7a3",rankNum:b?"#f4b068":"#f6cc78",rankLabel:"#bfa98a",divider:"rgba(229, 186, 115, 0.32)",labelMuted:"#b9a68c",player:"#faf2e4",carry:"#d2c2ac",score:b?"#f4b068":"#f6cc78",psyTitle:"#f5ebdc",psySub:"#b8a892",resBg:"rgba(255, 245, 228, 0.08)",resBorder:"rgba(229, 186, 115, 0.34)",resText:"#f3dfba",cardBorder:"#9b7b4c",cardCarryBorder:"#f0a056",legacyBorder:"rgba(229, 186, 115, 0.5)",legacyText:"#efe2ce",footLine:"rgba(229, 186, 115, 0.28)",footText:"#bda98e"}:{bg0:"#f3eadb",bg1:"#e2d4be",bg2:"#d3c0a6",fadeSolid:"#efe5d6",fadeMid:"rgba(239,229,214,0.2)",fadeEnd:"rgba(239,229,214,0)",wmAlpha:.14,frameOuter:"#8a5636",frameInner:"rgba(138, 86, 54, 0.35)",stripe:b?"#a83328":"#b2863e",kicker:b?"#8c3426":"#7b5b25",title:"#1b120d",bossSub:"#9c4e2e",sub:"#5c4738",rankNum:b?"#b93a2b":"#8d6423",rankLabel:"#6b5241",divider:"rgba(90, 56, 36, 0.32)",labelMuted:"#6b5241",player:"#1c120d",carry:"#5a4334",score:b?"#9c3d22":"#8b5e1d",psyTitle:"#2a1d15",psySub:"#6b5241",resBg:"rgba(255, 252, 245, 0.65)",resBorder:"rgba(112, 74, 46, 0.38)",resText:"#2f2017",cardBorder:"#7c5238",cardCarryBorder:"#df6931",legacyBorder:"rgba(138, 86, 54, 0.55)",legacyText:"#3c2b21",footLine:"rgba(90, 56, 36, 0.3)",footText:"#6b5241"},S=d.createLinearGradient(0,0,u,m);if(S.addColorStop(0,v.bg0),S.addColorStop(.55,v.bg1),S.addColorStop(1,v.bg2),d.fillStyle=S,d.fillRect(0,0,u,m),e.bossThumb){let D=await Oe(e.bossThumb);if(D){d.save(),d.globalAlpha=v.wmAlpha,Lt(d,D,u*.44,0,u*.56,280,.22);let T=d.createLinearGradient(u*.44,0,u,0);T.addColorStop(0,v.fadeSolid),T.addColorStop(.45,v.fadeMid),T.addColorStop(1,v.fadeEnd),d.globalAlpha=1,d.fillStyle=T,d.fillRect(u*.44,0,u*.56,280),d.restore()}}d.strokeStyle=v.frameOuter,d.lineWidth=4,d.strokeRect(16,16,u-32,m-32),d.strokeStyle=v.frameInner,d.lineWidth=1.5,d.strokeRect(26,26,u-52,m-52),d.fillStyle=v.stripe,d.fillRect(16,16,10,m-32),d.fillStyle=v.kicker,d.font=`600 15px ${h}`,d.fillText(b?r("posterKickerMane",{},t):r("posterKickerFb",{},t),58,70);let A=e.title||"",_=u-270;if(d.fillStyle=v.title,Vs(d,A,_,40,24,"700",g),d.fillText(A,58,122,_),e.bossEn&&!a){let T=58+Math.min(d.measureText(A).width,_)+16,w=u-210-T;w>120&&(d.fillStyle=v.bossSub,d.font=`italic 500 20px ${g}`,d.fillText(e.bossEn,T,120,w))}d.fillStyle=v.sub,d.font=`500 16px ${g}`;let M=e.subtitle||"";if(d.fillText(M,58,156,u-260),!b&&e.resonanceTen){let D=Math.min(d.measureText(M).width,u-460),T=r("posterRes10Badge",{},t);d.font=`700 12px ${g}`;let w=d.measureText(T).width+18,I=58+D+14,F=138;d.fillStyle="#3d2c1b",d.fillRect(I,F,w,24),d.strokeStyle="#8d6423",d.lineWidth=1,d.strokeRect(I,F,w,24),d.fillStyle="#f8db9e",d.fillText(T,I+9,155)}if(d.textAlign="right",d.fillStyle=v.rankNum,d.font=`700 52px ${h}`,d.fillText(e.rank>0?`#${String(e.rank).padStart(2,"0")}`:r("posterDailyLabel",{},t),u-58,122),d.fillStyle=v.rankLabel,d.font=`600 13px ${h}`,d.fillText(e.rank>0?r("posterRankLabel",{},t):r("posterDailyLabel",{},t),u-58,150),d.textAlign="left",d.strokeStyle=v.divider,d.lineWidth=1.5,d.beginPath(),d.moveTo(58,180),d.lineTo(u-58,180),d.stroke(),d.fillStyle=v.labelMuted,d.font=`600 13px ${h}`,d.fillText(r("posterInvestigator",{},t),58,216),d.fillStyle=v.player,Vs(d,e.player||"",560,30,20,"700",g),d.fillText(e.player||"",58,256,560),d.fillStyle=v.carry,d.font=`500 17px ${g}`,d.fillText(`${r("mainDpsLabel",{},t)}: ${e.carry||""}`,58,288,600),b){let D=Ra(e.score,t),T=D.img?await Oe(D.img):null,w=T?u-144:u-58;d.textAlign="right",d.fillStyle=v.labelMuted,d.font=`600 13px ${g}`,d.fillText(r("scoreLabel",{},t),w,216),d.fillStyle=v.score,d.font=`700 42px ${h}`,d.fillText(de(e.score,t),w,266),d.textAlign="left",T&&d.drawImage(T,u-130,202,72,72)}else d.textAlign="right",d.fillStyle=v.labelMuted,d.font=`600 13px ${g}`,d.fillText(r("colRounds",{},t),u-58,216),d.fillStyle=v.score,d.font=`700 42px ${g}`,d.fillText(_e(e.rounds,t),u-58,266),d.textAlign="left";let $=Ve(e.team,e.rawCarry||e.carry);if($.length===1&&$[0].type==="legacy")d.save(),d.strokeStyle=v.legacyBorder,d.setLineDash([6,4]),d.strokeRect(58,342,u-116,110),d.fillStyle=v.legacyText,d.font=`600 22px ${g}`,d.fillText(`${r("legacyTeamLabel",{},t)}: ${$[0].raw}`,82,406,u-160),d.restore();else if($.length){let D=new Set(ue(e.rawCarry||e.carry).map(q)),T=248,w=262,I=30,F=58,W=320,ne=await Oe("./assets/uttu/bg_kapaidi.png"),re=a?"MAIN":"主C";for(let se=0;se<Math.min(4,$.length);se++){let x=$[se],z=F+se*(T+I),j=W;if(d.save(),d.fillStyle="#1b1614",d.fillRect(z,j,T,w),x.type==="flex"){let Q=Ta(x,t),Z=x.chars.slice(0,4);if(Z.length<=2){let ve=T/Z.length;for(let ye=0;ye<Z.length;ye++){let fe=await Oe(Z[ye].portrait);fe&&Lt(d,fe,z+ye*ve,j,ve,w,.08)}}else{let ve=T/2,ye=w/2;for(let fe=0;fe<Z.length;fe++){let we=await Oe(Z[fe].portrait);we&&Lt(d,we,z+fe%2*ve,j+Math.floor(fe/2)*ye,ve,ye,.08)}}let Se=d.createLinearGradient(0,j+w-86,0,j+w);Se.addColorStop(0,"rgba(10,8,7,0)"),Se.addColorStop(1,"rgba(10,8,7,0.9)"),d.fillStyle=Se,d.fillRect(z,j+w-86,T,86),d.fillStyle="rgba(28, 22, 18, 0.88)",d.fillRect(z+T-72,j+8,64,22),d.fillStyle="#f3d191",d.font=`700 11px ${g}`,d.textAlign="center",d.fillText(Q.tag,z+T-40,j+23,60),d.fillStyle="#fffdf9",d.font=`600 16px ${g}`,d.fillText(Q.label,z+T/2,j+w-14,T-14),d.textAlign="left",d.strokeStyle=v.cardBorder,d.lineWidth=1.5,d.strokeRect(z,j,T,w)}else if(x.type==="wild"){let Q=Da(x,t);ne&&(d.globalAlpha=.55,Lt(d,ne,z,j,T,w,.5),d.globalAlpha=1),d.fillStyle="#d9b086",d.font=`700 34px ${g}`,d.textAlign="center",d.fillText("✦",z+T/2,j+w/2-6),d.fillStyle="#b9a693",d.font=`600 14px ${g}`,d.fillText(Q.sub,z+T/2,j+w/2+24),d.fillStyle="#fffdf9",d.font=`600 16px ${g}`,d.fillText(Q.label,z+T/2,j+w-14,T-14),d.textAlign="left",d.strokeStyle=v.cardBorder,d.setLineDash([5,4]),d.lineWidth=1.5,d.strokeRect(z,j,T,w),d.setLineDash([])}else{let Q=x.raw||"",Z=x.char||te(Q),Se=Z?V(Z.name,t):V(Q,t),ve=Z?.aff||Yt(Q),ye=ge[ve]||ge.unknown,fe=D.has(Z?`char:${Z.id}`:q(Q));if(ne&&(d.globalAlpha=.72,Lt(d,ne,z,j,T,w,.5),d.globalAlpha=1),Z?.portrait){let Fe=await Oe(Z.portrait);Fe&&Lt(d,Fe,z,j,T,w,.06)}else d.fillStyle="rgba(237,228,215,0.45)",d.font=`700 32px ${g}`,d.textAlign="center",d.fillText(et(Se),z+T/2,j+w/2),d.textAlign="left";let we=await Oe(Et(Z?.star||6));if(we){let Fe=T*(we.naturalHeight/we.naturalWidth);d.drawImage(we,z-4,j+w-Fe+4,T+8,Fe)}let St=d.createLinearGradient(0,j+w-86,0,j+w);if(St.addColorStop(0,"rgba(10,8,7,0)"),St.addColorStop(1,"rgba(10,8,7,0.9)"),d.fillStyle=St,d.fillRect(z,j+w-86,T,86),ye.icon){let Fe=await Oe(ye.icon);if(Fe){let ar=30*(Fe.naturalHeight/Fe.naturalWidth);d.drawImage(Fe,z+8,j,30,ar)}}fe&&(d.fillStyle=b?"#a83328":"#d4a85a",d.fillRect(z+T-56,j+8,48,22),d.fillStyle=b?"#fff6ee":"#18130d",d.font=`700 12px ${h}`,d.textAlign="center",d.fillText(re,z+T-32,j+23),d.textAlign="left"),d.fillStyle="#fffdf9",Vs(d,Se,T-18,17,13,"600",g),d.textAlign="center",d.fillText(Se,z+T/2,j+w-14,T-16),d.textAlign="left",d.strokeStyle=fe?v.cardCarryBorder:v.cardBorder,d.lineWidth=fe?3:1.5,d.strokeRect(z,j,T,w)}let ce=j+w+12;if(l&&o[se]){let Q=Re(o[se]),Z=50;if(Q){let fe=await Oe(ta(Q.star)),we=await Oe(mt(Q.id));fe&&d.drawImage(fe,z,ce,Z,Z),we&&d.drawImage(we,z,ce,Z,Z),d.strokeStyle=v.frameOuter,d.lineWidth=1,d.strokeRect(z,ce,Z,Z)}let Se=ke(Q||o[se],t),ve=Q?z+Z+10:z,ye=Q?T-Z-10:T;d.fillStyle=v.psyTitle,d.font=`600 14px ${g}`,d.fillText(Se,ve,ce+21,ye),Q&&(d.fillStyle=v.psySub,d.font=`500 12px ${g}`,d.fillText(`${Q.star}★ · ${ft(Q,t)}`,ve,ce+41,ye)),ce+=Z+8}else l&&(ce+=58);if(p&&c[se]){let Q=String(c[se]).trim();Q&&(d.fillStyle=v.resBg,d.fillRect(z,ce,T,26),d.strokeStyle=v.resBorder,d.lineWidth=1,d.strokeRect(z,ce,T,26),d.fillStyle=v.resText,d.font=`600 11px ${y}`,d.fillText(Q,z+7,ce+17,T-14))}d.restore()}}let C=m-64;d.strokeStyle=v.footLine,d.lineWidth=1,d.setLineDash([6,4]),d.beginPath(),d.moveTo(58,C),d.lineTo(u-58,C),d.stroke(),d.setLineDash([]),d.fillStyle=v.footText,d.font=`500 13px ${y}`,d.fillText(r("posterRecordedAt",{date:e.date||""},t),58,C+28),d.textAlign="right",d.fillText(r("posterCommunityFooter",{},t),u-58,C+28),d.textAlign="left";let L=String(e.title||"record").replace(/[\\/:*?"<>|\s]+/g,"-"),B=e.rank>0?`rank${e.rank}`:"daily",R=n?"-obsidian":"",G=`r1999-${e.mode}-${L}-${B}${R}.png`;try{let D=await new Promise((I,F)=>{try{f.toBlob(W=>I(W),"image/png")}catch(W){F(W)}});if(!D)throw new Error("SecurityError");let T=URL.createObjectURL(D),w=document.createElement("a");w.href=T,w.download=G,document.body.appendChild(w),w.click(),w.remove(),setTimeout(()=>URL.revokeObjectURL(T),4e3)}catch(D){throw D?.name==="SecurityError"||/tainted|SecurityError/i.test(String(D?.message||""))?new Error(k("Browser security blocks PNG export on file://. Double-click Start-Offline-Preview.bat to run via local http://localhost and export PNGs.","本地 file:// 协议下浏览器限制画布导出 PNG，请双击 Start-Offline-Preview.bat 通过本地服务打开即可一键保存。",t)):D}}function Ao(e){let t=E(),a=He.get(e);if(!a)return;lt();let n=a.mode==="mane",o=n?`<div style="display:flex;align-items:center;gap:10px">
         <span class="poster-score">${de(a.score,t)}</span>
         ${qs(a.score,t)}
       </div>`:`<span class="poster-score">${s(_e(a.rounds,t))}</span>`,c="",l="";try{c=ya(a.related_url),c&&(l=new URL(c).hostname.replace(/^www\./,""))}catch{c=""}let p=c?`<div class="poster-evidence-bar has-link">
         <div>
           <strong>${s(r("posterEvidenceHasLink",{},t))}</strong>
           <span>${s(r("posterEvidenceDomain",{host:l},t))}</span>
         </div>
         <a class="copper-btn" href="${s(c)}" target="_blank" rel="noopener noreferrer ugc">${s(r("posterEvidenceOpen",{},t))}</a>
       </div>`:`<div class="poster-evidence-bar">
         <span>${s(r("posterEvidenceNoLink",{},t))}</span>
       </div>`,u=a.psychubes||[],m=a.resonanceCodes||[],f=a.displayTeam&&a.displayTeam.length&&!cn(a.team)?a.displayTeam:(a.team||[]).map(v=>V(v,t)),d=u.some(Boolean)||m.some(Boolean),b=Math.max(f.length,u.length,m.length),g=Array.from({length:Math.min(4,b)},(v,S)=>({idx:S,code:m[S]||"",name:f[S]||r("slotLabel",{n:S+1},t)})).filter(v=>v.code),h=d?`<div class="poster-builds-section">
         <div class="poster-builds-header">
           <div class="poster-builds-heading">${s(r("posterBuildsHeading",{},t))}</div>
           ${g.length>=2?`<button type="button" class="poster-res-copy-all" data-copy-all-res="${s(e)}">${s(r("posterCopyAllRes",{n:g.length},t))}</button>`:""}
         </div>
         <div class="poster-builds-grid">
           ${Array.from({length:Math.min(4,b)},(v,S)=>{let A=u[S]||"",_=m[S]||"";if(!A&&!_)return"";let M=A?Re(A):null,$=ke(M||A,t),C=f[S]||r("slotLabel",{n:S+1},t);return`
               <div class="poster-build-card">
                 <div class="poster-build-top">
                   <span class="poster-build-slot">${S+1}</span>
                   <strong class="poster-build-char">${s(C)}</strong>
                 </div>
                 <div class="poster-build-main">
                   ${A?`<div class="poster-build-psy" data-open-psy="${s(M?M.id:A)}" role="button" tabindex="0" style="cursor:pointer">
                          ${sn(A,"in-poster",t)}
                          <div class="poster-psy-info">
                            <strong>${s($)}</strong>
                            ${M?`<span>${M.star}★ · ${s(ft(M,t))}</span>`:""}
                          </div>
                        </div>`:`<div class="poster-build-psy-empty">${s(r("posterNoPsy",{},t))}</div>`}
                   ${_?`<div class="poster-res-row">
                          <code class="poster-res-code" title="${s(_)}">${s(_)}</code>
                          <button type="button" class="poster-res-copy" data-copy-res-id="${s(e)}" data-copy-res-idx="${S}">${s(r("posterCopyRes",{},t))}</button>
                        </div>`:""}
                 </div>
               </div>`}).join("")}
         </div>
       </div>`:`<div class="poster-builds-empty">${s(r("posterNoBuilds",{},t))}</div>`,y=i.posterTheme==="obsidian";he(`
    <div class="modal-eyebrow">${s(r("posterEyebrow",{},t))}</div>
    <h2>${s(r("posterTitle",{},t))}</h2>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px">
      <p class="modal-subtitle" style="margin:0">${s(r("posterSubtitle",{},t))}</p>
      <div class="poster-theme-toggle" role="group" aria-label="${s(r("posterTitle",{},t))}" style="margin-bottom:0">
        <button type="button" class="${y?"":"active"}" data-poster-theme="parchment" aria-pressed="${!y}">${s(r("posterThemeParchment",{},t))}</button>
        <button type="button" class="${y?"active":""}" data-poster-theme="obsidian" aria-pressed="${y}">${s(r("posterThemeObsidian",{},t))}</button>
      </div>
    </div>
    <div class="poster-card ${a.bossThumb?"has-boss-watermark":""} ${y?"is-obsidian":""}" id="activePosterCard">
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

      ${dn(a.team,a.rawCarry||a.carry,u,t)}
      ${h}

      <div class="poster-foot">
        <span>${s(r("posterRecordedAt",{date:a.date},t))}</span>
        <span>${s(r("posterCommunityFooter",{},t))}</span>
      </div>
    </div>
    ${p}
    <div class="form-actions">
      <button type="button" class="paper-btn" data-export-poster="${s(e)}">${s(r("posterBtnSavePng",{},t))}</button>
      <button type="button" class="outline-btn" data-copy-link="${s(e)}">${s(r("posterBtnCopyLink",{},t))}</button>
      <button type="button" class="outline-btn" data-copy-poster="${s(e)}">${s(r("posterBtnCopyText",{},t))}</button>
      <button type="button" class="ghost-btn" data-action="close-modal">${s(r("posterBtnClose",{},t))}</button>
    </div>`,!0)}function Mo(e,t,a=E()){return Pr.map(n=>{let o=e.filter(c=>c.section===n);return o.length?`<optgroup label="${s(be(n,a))}">${Me(o.map(c=>[c.id,`${c.edition} · ${me(c.name,a)}`]),t)}</optgroup>`:""}).join("")}function Wi(e,t,a=E()){let n=$t(a);return`
    <div class="form-grid">
      <div class="field"><label for="mMap">${s(r("fieldBoss",{},a))} *</label><select id="mMap" name="map_id" required>${Mo(t,e.map_id,a)}</select></div>
      <div class="field"><label for="mDiv">${s(r("fieldDivision",{},a))} *</label><select id="mDiv" name="division">${Me(Object.entries(n),e.division||"zero")}</select></div>
    </div>
    <div class="form-grid">
      <div class="field"><label for="mName">${s(r("fieldPlayerName",{},a))} *</label><input id="mName" name="display_name" required minlength="2" maxlength="32" value="${s(e.display_name||"")}" /></div>
      <div class="field"><label for="mScore">${s(r("fieldScore",{},a))} *</label><input id="mScore" name="score" required inputmode="numeric" placeholder="${s(k("e.g. 30635308","例如 30635308",a))}" value="${s(e.score??"")}" /></div>
    </div>
    ${nn(a)}
    <div class="field"><label for="mLink">${s(r("fieldRelatedUrl",{},a))}</label><input id="mLink" name="related_url" type="url" maxlength="2048" placeholder="${s(r("fieldRelatedUrlPlaceholder",{},a))}" value="${s(e.related_url||"")}" /></div>`}function qi(e,{forEdit:t=!1}={}){let a=E(),n=String(e.get("score")??"").trim().replace(/[,，]/g,""),o=Number(n),c=String(e.get("display_name")??"").trim(),l=String(e.get("division")??"");if(!Nt.includes(l))throw new Error(k("Please choose All P0 or Max Portray.","请选择全 0 塑造或全满塑造。",a));if(c.length<2||c.length>32)throw new Error(r("errPlayerRequired",{},a));if(!/^\d+$/.test(n)||!Number.isSafeInteger(o)||o<1)throw new Error(r("errScoreInvalid",{},a));let p=tn(),u={map_id:String(e.get("map_id")),division:l,display_name:c,team:p.team,carry:p.carry,score:o,related_url:ya(e.get("related_url"))||null};return t?(u.team_psychubes=p.hasPsychubes?p.psychubes:null,u.team_resonance_codes=p.hasResonance?p.resonanceCodes:null):(p.hasPsychubes&&(u.team_psychubes=p.psychubes),p.hasResonance&&(u.team_resonance_codes=p.resonanceCodes)),u}function xo(e,t){let a=e.querySelector("#mProof"),n=e.querySelector("#mScreenshotStatus"),o=e.querySelector("#mProofPreview"),c=e.elements.namedItem("map_id"),l=e.elements.namedItem("score"),p=!1,u=0,m=[];c.addEventListener("change",()=>{p=!0}),a.addEventListener("change",async()=>{let f=E(),d=++u;e._preparedProof=null,e._preparedProofPromise=null,m.reverse().forEach(R=>R()),m=[],qe();let b=a.files[0];if(zt(o),!b||!b.size){n.textContent="";return}if(!as(b)){n.textContent=r("errProofType",{},f);return}if(b.size>ts){n.textContent=k("Screenshot file exceeds 30 MB limit. Please trim or resize it first.","截图文件超过 30 MB 上限，请先裁剪或压缩后再上传。",f);return}Ei(o,b),n.textContent=b.size>Js?k("Screenshot > 5 MB: compressing for upload and analyzing…","截图超过 5 MB，正在自动压缩并识别结算截图…",f):k("Analyzing result screenshot…","正在识别结算截图…",f);let h=ss(b,f);e._preparedProofPromise={sourceFile:b,promise:h};let[y,v]=await Promise.allSettled([h,bi().then(R=>R.recognizeManeScreenshot(b))]);if(!e.isConnected||u!==d)return;if(y.status==="fulfilled")e._preparedProof={sourceFile:b,...y.value},y.value.compressed&&ln(o,b,k(`Auto-compressed to ${We(y.value.finalSize)}`,`已自动压缩至 ${We(y.value.finalSize)}`,f));else{zt(o),n.textContent=y.reason?.message||r("errProofSize",{},f);return}let S=e._preparedProof?.compressed?k(` · Auto-compressed to ${We(e._preparedProof.finalSize)}`,` · 已自动压缩至 ${We(e._preparedProof.finalSize)}`,f):"";if(v.status==="rejected"){n.textContent=k("Unable to parse this screenshot; please fill in manually.","暂时无法识别这张截图，请手动填写。",f)+S;return}let A=v.value;if(!A){n.textContent=k("Could not auto-detect this layout. Please fill in fields manually.","这张图的结算版式或关卡未识别，请手动填写。",f)+S;return}let _=A.mapName?t.find(R=>R.name.replace("饥谨","饥馑")===A.mapName):null;if(_&&!p){let R=c.value;c.value=_.id,m.push(()=>{!p&&c.value===_.id&&(c.value=R)})}A.score&&!l.value&&(l.value=A.score,m.push(()=>{l.value===A.score&&(l.value="")}));for(let[R,{character:G,psychube:D}]of A.slots.entries())G&&(!P.chars[R]&&!P.chars.includes(G)&&(P.chars[R]=G,m.push(()=>{P.chars[R]===G&&!P.carries[R]&&!P.psychubes[R]&&!P.resonanceCodes[R]&&(P.chars[R]="")})),D&&P.chars[R]===G&&!P.psychubes[R]&&(P.psychubes[R]=D,m.push(()=>{P.chars[R]===G&&P.psychubes[R]===D&&(P.psychubes[R]="")})));qe();let M=A.slots.filter(R=>R.character).length,$=A.slots.filter(R=>R.psychube).length,C=A.mapName?me(A.mapName,f):k("Boss TBD (select manually)","首领待手选",f),L=M===1?"arcanist":"arcanists",B=$===1?"psychube":"psychubes";n.textContent=k(`Detected: ${C} · ${A.score?de(A.score,f):"Score TBD"} · ${M} ${L} / ${$} ${B}. Verify and mark Main DPS.`,`识别结果：${C} · ${A.score?de(A.score,f)+" 分":"积分待确认"} · ${M} 个角色 / ${$} 个心相。请核对表单，补填其余信息后提交。`,f)+S})}function Ws(){let e=E(),t=i.maneMaps.filter(gt);if(!i.connected||!t.length)return X(r("bossNotOpenYet",{},e));let a=i.profile?.display_name||"";try{a=a||localStorage.getItem("mane-nickname")||""}catch{}let n=wi("mane");n?_i(n):da();let o=pe()&&i.dataSource==="offline",c=n?.map_id&&t.some(b=>b.id===n.map_id)?n.map_id:i.maneMapId,l=n?.division&&Nt.includes(n.division)?n.division:i.maneDivision,p=n?.display_name||a,u=n?`<div class="draft-restore-bar" id="submitDraftBar"><span>✦ ${s(r("draftRestored",{},e))}</span><button type="button" class="text-link-btn" data-clear-draft="mane">${s(r("clearDraft",{},e))}</button></div>`:"",m=o?`<div class="draft-restore-bar" style="border-left-color:var(--local-teal);border-color:rgba(140,211,200,0.45);background:rgba(68,148,138,0.16)"><span>✦ ${s(r("offlineSubmitNote",{},e))}</span></div>`:"",f=$a("mane-welcome",e);he(`
    <div class="modal-eyebrow">MANE’S BULLETIN · SUBMIT</div>
    <h2>${s(r("submitManeTitle",{},e))}</h2>
    <div class="modal-subtitle">
      <span class="resonance-tag">✦ ${s(k("Screenshot OCR Ready","已支持图像识别",e))}</span>
      <small class="field-hint" style="display:block;margin-top:6px">${s(r("submitManeSub",{},e))}</small>
    </div>
    ${f}
    ${m}
    ${u}
    <form id="maneSubmitForm">
      <div class="field">
        <label for="mProof">${s(r("fieldProof",{},e))}${o?` (${s(r("slotOptional",{},e))})`:" *"}</label>
        <input id="mProof" name="proof" type="file" accept="image/png,image/jpeg,image/webp" ${o?"":"required"} />
        <span class="field-hint">${s(o?k("Offline Sandbox Mode: screenshot optional; saved locally in your browser. Uploading one still runs OCR preview.","离线沙盒模式：截图选填，投稿保存在本机浏览器中；上传截图仍可体验自动识别。",e):r("fieldProofHint",{},e))}</span>
        <span class="field-hint" id="mScreenshotStatus" role="status"></span>
        <div id="mProofPreview" class="proof-upload-preview" hidden></div>
      </div>
      ${Wi({map_id:c,division:l,display_name:p,score:n?.score||"",related_url:n?.related_url||""},t,e)}
      ${Na(e)}
      <p class="submit-portray-note">✦ ${s(r("submitPortrayLimitNote",{},e))}</p>
      <div class="form-actions">
        <button type="button" class="ghost-btn" id="clearDraftBtn" data-clear-draft="mane" ${n?"":"hidden"}>${s(r("clearDraft",{},e))}</button>
        <button type="button" class="outline-btn" data-action="close-modal">${s(r("btnCancel",{},e))}</button>
        <button type="submit" class="copper-btn">${s(r("btnSubmitNow",{},e))} →</button>
      </div>
    </form>`,!0);let d=O("#maneSubmitForm");n?.contact&&d?.elements?.namedItem("contact")&&(d.elements.namedItem("contact").value=n.contact),xo(d,t)}async function To(e){let t=E(),a=new FormData(e),n=qi(a),o=a.get("proof"),c=!!(o&&o.size>0),l=null;if(c&&(e._preparedProof?.sourceFile===o?l=e._preparedProof:e._preparedProofPromise?.sourceFile===o?(l={sourceFile:o,...await e._preparedProofPromise.promise},e._preparedProof=l):(l={sourceFile:o,...await ss(o,t)},e._preparedProof=l)),pe()&&i.dataSource==="offline"){let d=new Date().toISOString(),b=`local-${Ja()}`,g={id:b,player_id:"local-sandbox",map_id:n.map_id,division:n.division,display_name:n.display_name,team:n.team,carry:n.carry,score:n.score,related_url:n.related_url,team_psychubes:n.team_psychubes||null,team_resonance_codes:n.team_resonance_codes||null,status:"approved",isLocal:!0,created_at:d,approved_at:d},h=ga();h.mane.unshift(g),an(h);try{localStorage.setItem("mane-nickname",n.display_name)}catch{}pa("mane"),Ze();let y=i.maneMaps.find(S=>S.id===n.map_id);i.mode="mane",i.manePage="scores",y&&(i.maneSection=y.section),i.maneMapId=n.map_id,i.maneDivision=n.division,i.maneCarry="",i.maneAfflatus="",i.maneQuery="";let v=`mane-${b}`;i.highlightRecordId=v,Ye=v,Ae(),K(),X(r("offlineSubmitSuccess",{},t));return}if(!c||!l)throw new Error(r("errProofRequired",{},t));await jt();let p=i.session||(await J(H.auth.signInAnonymously())).session;if(!p)throw new Error(k("Could not start submission session. Please retry.","建立投稿会话失败，请重试。",t));let m=`${p.user.id}/${Ja()}.${la[l.mime]}`,f=H.storage.from("mane-proofs");await J(f.upload(m,l.uploadFile,{contentType:l.mime}));try{await J(H.rpc("submit_mane_result",{p_record:{...n,evidence_path:m},p_contact:String(a.get("contact")??"").trim()||null}))}catch(d){throw await f.remove([m]),qa(d)?new Error(k("Live database has not enabled Psychube/Resonance columns yet. Clear builds or ask an admin to run the migration.","线上数据库尚未添加心相/共鸣码存储列：请联系站长运行配套迁移 SQL，或暂时清空心相与共鸣码后再提交。",t)):d}i.session=p,i.user=p.user;try{localStorage.setItem("mane-nickname",n.display_name)}catch{}pa("mane"),Ae(),X(r("toastSubmitted",{},t))}function Yi(e,t=!1,a=E()){return`<label class="resonance-choice"${e==="zero"?"":" hidden"}>
    <input name="resonanceTen" type="checkbox"${e==="zero"?"":" disabled"}${t&&e==="zero"?" checked":""}>
    ${s(r("fieldRes10Check",{},a))}</label>`}function Do(e,t=E()){return xe(e).map(a=>`<option value="${s(a.id)}"${a.id===i.fbStageId?" selected":""}>${s(Le(a,t))}</option>`).join("")}function Lo(e){let t=e.elements.namedItem("proof"),a=e.elements.namedItem("stage"),n=e.elements.namedItem("rounds"),o=e.elements.namedItem("version"),c=e.querySelector("#fbScreenshotStatus"),l=e.querySelector("#fbProofPreview"),p=0,u=!1,m=!1,f=[];a.addEventListener("change",()=>{u=!0,delete e.dataset.ocrStageNumber}),n.addEventListener("change",()=>{m=!0}),t.addEventListener("change",async()=>{let d=E(),b=++p;e._preparedProof=null,e._preparedProofPromise=null,f.reverse().forEach(D=>D()),f=[],qe();let g=t.files[0];if(zt(l),!g?.size){c.textContent="";return}if(!as(g)){c.textContent=r("errProofType",{},d);return}if(g.size>ts){c.textContent=k("Screenshot file exceeds 30 MB limit. Please trim or resize it first.","截图文件超过 30 MB 上限，请先裁剪或压缩后再上传。",d);return}Ei(l,g),c.textContent=g.size>Js?k("Screenshot > 5 MB: compressing for upload and analyzing…","截图超过 5 MB，正在自动压缩并识别通关截图…",d):k("Analyzing clear screenshot…","正在识别通关截图…",d);let y=ss(g,d);e._preparedProofPromise={sourceFile:g,promise:y};let[v,S]=await Promise.allSettled([y,bi().then(D=>D.recognizeFlashbackScreenshot(g))]);if(!e.isConnected||b!==p)return;if(v.status==="fulfilled")e._preparedProof={sourceFile:g,...v.value},v.value.compressed&&ln(l,g,k(`Auto-compressed to ${We(v.value.finalSize)}`,`已自动压缩至 ${We(v.value.finalSize)}`,d));else{zt(l),c.textContent=v.reason?.message||r("errProofSize",{},d);return}let A=e._preparedProof?.compressed?k(` · Auto-compressed to ${We(e._preparedProof.finalSize)}`,` · 已自动压缩至 ${We(e._preparedProof.finalSize)}`,d):"";if(S.status==="rejected"){c.textContent=k("Unable to parse this screenshot; please fill in manually.","暂时无法识别这张截图，请手动填写。",d)+A;return}let _=S.value;if(!_){c.textContent=k("Could not auto-detect this clear screen. Please fill in manually.","暂未识别这张图的通关画面，请手动填写。",d)+A;return}let M=xe(o.value).find(D=>D.stage_no===_.stage);if(M&&!u){let D=a.value;a.value=M.id,e.dataset.ocrStageNumber=String(M.stage_no),f.push(()=>{u||(delete e.dataset.ocrStageNumber,[...a.options].some(T=>T.value===D)?a.value=D:a.selectedIndex=0)})}_.rounds!==null&&!m&&(n.value=String(_.rounds),f.push(()=>{m||(n.value="")}));let $=0,C=0;for(let[D,{character:T,psychube:w}]of _.slots.entries()){if(!T)continue;let I=P.chars.some(F=>vt(F).some(W=>q(W)===q(T)));!P.chars[D]&&!I&&(P.chars[D]=T,$++,f.push(()=>{P.chars[D]===T&&!P.carries[D]&&!P.psychubes[D]&&!P.resonanceCodes[D]&&(P.chars[D]="")})),w&&P.chars[D]===T&&!P.psychubes[D]&&(P.psychubes[D]=w,C++,f.push(()=>{P.chars[D]===T&&P.psychubes[D]===w&&(P.psychubes[D]="")}))}$||C?qe():ua(e);let L=M?Le(M,d):k("Stage TBD","关卡待确认",d),B=_.rounds===null?k("Rounds TBD","回合待确认",d):_e(_.rounds,d),R=$===1?"arcanist":"arcanists",G=C===1?"psychube":"psychubes";c.textContent=k(`Detected: ${L} · ${B} · ${$} ${R} / ${C} ${G}.`,`识别结果：${L} · ${B}。已预填 ${$} 个角色、${C} 个心相，请核对并补填其余信息。`,d)+A})}function Qa(){let e=E();if(!i.connected||!i.fbStages.length||Ua)return;let t=pe()&&i.dataSource==="offline";if(!t&&!i.user){he(`
      <div class="modal-eyebrow">GUEST PROFILE</div>
      <h2>${s(k("Set Public Timekeeper Name","设置公开展示昵称",e))}</h2>
      <p class="modal-subtitle">${s(k("Your name will appear publicly on Focused Flashback boards and Hall of Fame.","昵称将公开显示于焦点闪回榜单与荣誉殿堂，同一浏览器会保留您的投稿身份。",e))}</p>
      <form id="fbGuestForm">
        <div class="field">
          <label for="fbGuestName">${s(r("fieldPlayerName",{},e))} *</label>
          <input id="fbGuestName" name="name" required minlength="2" maxlength="24" autocomplete="nickname" />
        </div>
        <div class="form-actions">
          <button type="button" class="outline-btn" data-action="close-modal">${s(r("btnCancel",{},e))}</button>
          <button type="submit" class="copper-btn">${s(k("Continue →","继续投稿 →",e))}</button>
        </div>
      </form>`);return}if(!t&&!i.profile){Zi(!0);return}let a=wi("flashback");a?_i(a):da();let n=i.profile?.display_name||"";try{n=n||localStorage.getItem("mane-nickname")||""}catch{}let o=a?.nickname||n,c=a?.version&&i.fbVersions.some(y=>y.id===a.version)?a.version:i.fbVersionId,l=xe(c),p=a?.stage&&l.some(y=>y.id===a.stage)?a.stage:l.some(y=>y.id===i.fbStageId)?i.fbStageId:l[0]?.id||"",u=a?.group&&Nt.includes(a.group)?a.group:i.fbGroup,m=a&&/^[0-6]$/.test(String(a.rounds??""))?String(a.rounds):"",f=$t(e),d=a?`<div class="draft-restore-bar" id="submitDraftBar"><span>✦ ${s(r("draftRestored",{},e))}</span><button type="button" class="text-link-btn" data-clear-draft="flashback">${s(r("clearDraft",{},e))}</button></div>`:"",b=t?`<div class="draft-restore-bar" style="border-left-color:var(--local-teal);border-color:rgba(140,211,200,0.45);background:rgba(68,148,138,0.16)"><span>✦ ${s(r("offlineSubmitNote",{},e))}</span></div>`:"",g=$a("fb-submit",e);he(`
    <div class="modal-eyebrow">FLASHBACK ARCHIVE · SUBMIT</div>
    <h2>${s(r("submitFbTitle",{},e))}</h2>
    <div class="modal-subtitle">
      <span class="resonance-tag">✦ ${s(k("Screenshot OCR Ready","已支持图像识别",e))}</span>
      <small class="field-hint" style="display:block;margin-top:6px">${s(r("submitFbSub",{},e))}</small>
    </div>
    ${g}
    ${b}
    ${d}
    <form id="fbSubmitForm">
      <div class="field">
        <label for="fbFormProof">${s(r("fieldProof",{},e))}${t?` (${s(r("slotOptional",{},e))})`:" *"}</label>
        <input id="fbFormProof" name="proof" type="file" accept="image/png,image/jpeg,image/webp" ${t?"":"required"} />
        <span class="field-hint">${s(t?k("Offline Sandbox Mode: screenshot optional; saved locally in your browser. Uploading one still runs OCR preview.","离线沙盒模式：截图选填，投稿保存在本机浏览器中；上传截图仍可体验自动识别。",e):r("fieldProofHint",{},e))}</span>
        <span class="field-hint" id="fbScreenshotStatus" role="status"></span>
        <div id="fbProofPreview" class="proof-upload-preview" hidden></div>
      </div>
      <div class="form-grid">
        <div class="field"><label for="fbNick">${s(r("fieldPlayerName",{},e))} *</label><input id="fbNick" name="nickname" ${t?'required minlength="2" maxlength="24"':"readonly"} value="${s(o)}" /></div>
        <div class="field"><label for="fbFormVersion">${s(r("fieldVersion",{},e))} *</label><select id="fbFormVersion" name="version">${Me(i.fbVersions.map(y=>[y.id,Te(y,e)]),c)}</select></div>
      </div>
      <div class="form-grid">
        <div class="field"><label for="fbFormStage">${s(r("fieldStage",{},e))} *</label><select id="fbFormStage" name="stage">${Me(l.map(y=>[y.id,Le(y,e)]),p)}</select></div>
        <div class="field"><label for="fbFormGroup">${s(r("fieldDivision",{},e))} *</label><select id="fbFormGroup" name="group">${Me(Object.entries(f),u)}</select></div>
      </div>
      <div class="field"><label for="fbFormRounds">${s(r("fieldRounds",{},e))} *</label><select id="fbFormRounds" name="rounds" required><option value="">${s(k("Select rounds (0–6)","请选择回合数",e))}</option>${Array.from({length:7},(y,v)=>`<option value="${v}"${m===String(v)?" selected":""}>${s(r("roundsFull",{n:v},e))}</option>`).join("")}</select></div>
      ${Yi(u,!!a?.resonanceTen,e)}
      ${nn(e)}
      <div class="field">
        <label for="fbFormLink">${s(r("fieldRelatedUrl",{},e))}</label>
        <input id="fbFormLink" name="relatedUrl" type="url" maxlength="2048" placeholder="${s(r("fieldRelatedUrlPlaceholder",{},e))}" value="${s(a?.relatedUrl||"")}" />
      </div>
      ${Na(e)}
      <p class="submit-portray-note">✦ ${s(r("submitPortrayLimitNote",{},e))}</p>
      <div class="form-actions">
        <button type="button" class="ghost-btn" id="clearDraftBtn" data-clear-draft="flashback" ${a?"":"hidden"}>${s(r("clearDraft",{},e))}</button>
        <button type="button" class="outline-btn" data-action="close-modal">${s(r("btnCancel",{},e))}</button>
        <button type="submit" class="copper-btn">${s(r("btnSubmitNow",{},e))} →</button>
      </div>
    </form>`,!0);let h=O("#fbSubmitForm");a?.contact&&h?.elements?.namedItem("contact")&&(h.elements.namedItem("contact").value=a.contact),Lo(h)}async function Ro(e){let t=E(),a=new FormData(e),n=String(a.get("nickname")??"").trim(),o=String(a.get("rounds")??""),c=Number(o),l=a.get("proof"),p=!!(l&&l.size>0),u=String(a.get("version")),m=String(a.get("stage")),f=String(a.get("group"));if(n.length<2||n.length>24)throw new Error(r("errPlayerRequired",{},t));if(!/^[0-6]$/.test(o))throw new Error(r("errRoundsInvalid",{},t));if(!i.fbStages.some(S=>S.id===m&&S.version_id===u))throw new Error(k("Selected cycle and stage do not match.","所选版本与关卡不匹配。",t));let d=tn();Ps(d.team,t);let b=ya(a.get("relatedUrl"))||null,g=null;if(p&&(e._preparedProof?.sourceFile===l?g=e._preparedProof:e._preparedProofPromise?.sourceFile===l?(g={sourceFile:l,...await e._preparedProofPromise.promise},e._preparedProof=g):(g={sourceFile:l,...await ss(l,t)},e._preparedProof=g)),pe()&&i.dataSource==="offline"){let S=new Date().toISOString(),A=`local-${Ja()}`,_=i.fbStages.find(B=>B.id===m),M=i.fbVersions.find(B=>B.id===u),$={id:A,player_id:`local-player:${le(n)}`,stage_id:m,group_code:f,team:d.team,team_key:xt(d.team),carry_name:d.carry,rounds:c,created_at:S,display_name:n,stage_no:_?.stage_no||1,stage_name:_?.name||"",version_id:u,version_name:M?.label||"",related_url:b,resonance_ten:f==="zero"&&a.has("resonanceTen"),team_psychubes:d.hasPsychubes?d.psychubes:null,team_resonance_codes:d.hasResonance?d.resonanceCodes:null,status:"approved",isLocal:!0},C=ga();C.flashback.unshift($),an(C);try{localStorage.setItem("mane-nickname",n)}catch{}pa("flashback"),Ze(),i.mode="flashback",i.fbPage="leaderboard",i.fbVersionId=u,i.fbStageId=m,i.fbGroup=f,i.fbResonanceOnly=!1,i.fbCarry="",i.fbAfflatus="",i.fbQuery="";let L=`fb-${A}`;i.highlightRecordId=L,Ye=L,Ae(),K(),X(r("offlineSubmitSuccess",{},t));return}if(!p||!g)throw new Error(r("errProofRequired",{},t));await jt();let h=await J(H.rpc("flashback_existing_lineup",{p_stage_id:m,p_group_code:f,p_team:d.team,p_rounds:c}));if(h?.length){let{matched_team:S,incumbent_rounds:A}=h[0],_=(S||[]).map(M=>V(M,t)).join(N(t)?", ":"、");throw new Error(k(`This lineup already exists: ${_} (${A}R). Submit fewer rounds or adjust the lineup.`,`已有该队伍：${_}（${A} 回合）。请减少回合，或调整阵容。`,t))}let y=`${i.user.id}/${Ja()}.${la[g.mime]}`;await J(H.storage.from("proofs").upload(y,g.uploadFile,{contentType:g.mime,upsert:!1}));let v={stage_id:m,group_code:f,team:d.team,carry_name:d.carry,rounds:c,evidence_path:y,related_url:b,resonance_ten:f==="zero"&&a.has("resonanceTen")};d.hasPsychubes&&(v.team_psychubes=d.psychubes),d.hasResonance&&(v.team_resonance_codes=d.resonanceCodes);try{await J(H.rpc("submit_flashback_result",{p_record:v,p_contact:String(a.get("contact")??"").trim()||null}))}catch(S){throw await H.storage.from("proofs").remove([y]),qa(S)?new Error(k("Live database has not enabled Psychube/Resonance columns yet. Clear builds or ask an admin to run the migration.","线上数据库尚未添加心相/共鸣码存储列：请联系站长运行配套迁移 SQL，或暂时清空心相与共鸣码后再提交。",t)):S}pa("flashback"),Ae(),await ht(),X(r("toastSubmitted",{},t))}async function Po(){let e=E(),t=Ui(),{division:a,map:n}=i.maneDaily,o=n?i.maneMaps.filter(l=>l.id===n):i.maneMaps,c=Os(i.maneDailyScores,{date:t,division:a,mapIds:n?[n]:[]});await Gs({date:t,divisions:a?[a]:Nt,maps:o.length?o:i.maneMaps,dailyRows:c,totals:i.maneTotals,divisionLabels:$t(e),sectionLabels:Xs(e),lang:e}),X(k("Excel workbook exported.","Excel 表格已导出。",e))}async function Io(e=i.mode){let t=E(),a=e==="flashback",n=pe()&&i.dataSource==="offline",o=n?ga():null,c=n?a?o.flashback:o.mane:null,l=n?r("mySubOffline",{},t):k("Guest submissions are linked to this browser session — check back here for review status and moderator notes.","使用昵称投稿后，请在原浏览器查看审核进度与管理员回复。",t);he(`<div class="moderation-tabs modal-top-tabs" role="group" aria-label="${s(r("modeSwitcherAria",{},t))}">
    <button class="outline-btn ${a?"":"selected"}" type="button" data-progress-board="mane">${s(r("modeMane",{},t))}</button>
    <button class="outline-btn ${a?"selected":""}" type="button" data-progress-board="flashback">${s(r("modeFlashback",{},t))}</button>
  </div><section id="progressPanel"></section><p class="field-hint">${s(l)}</p>`,!0);let p=O("#progressPanel");if(!p)return;let u=n?null:H;if(!n&&!u){p.innerHTML=`<div class="section-header"><div><h2>${s(r("mySubTitle",{},t))}</h2><p class="section-subtitle">${s(r("statusSyncing",{},t))}</p></div></div><p class="empty-note">${s(r("emptyTitleLoading",{},t))}</p>`;try{u=await jt(),await Ot()}catch(m){if(!p.isConnected)return;p.innerHTML=`<div class="section-header"><div><h2>${s(r("mySubTitle",{},t))}</h2></div></div><div class="empty-state"><h3>${s(k("Unable to reach live server","暂时无法连接实时服务器",t))}</h3><p>${s(m?.message||r("offlineSyncFail",{},t))}</p><div class="form-actions"><button type="button" class="outline-btn" data-progress-board="${s(e)}">${s(k("Retry ↻","重试 ↻",t))}</button></div></div>`;return}if(!p.isConnected)return}qn(p,{client:u,ownerId:n?null:i.user?.id,table:a?"submissions":"mane_entries",columns:a?"stage_id,group_code,carry_name,rounds,team,resonance_ten":"map_id,division,carry,score,team",offlineRows:c,onClearOffline:n?()=>(jr(a?"flashback":"mane"),Ze(),K(),X(r("offlineClearedToast",{},t)),[]):null,lang:t,describe(m){let f=m.display_name?`${m.display_name} · `:"";if(!a){let g=i.maneMaps.find(y=>y.id===m.map_id);return{title:g?me(g.name,t):k("Hidden Boss","已隐藏地图",t),summary:`${f}${ae(m.division,t)} · ${r("mainDpsLabel",{},t)}: ${$e(m.carry,t)} · ${de(m.score,t)}`}}let d=i.fbStages.find(g=>g.id===m.stage_id);return{title:d?Le(d,t):k("Hidden Stage","已隐藏关卡",t),summary:`${f}${ae(m.group_code,t)}${m.resonance_ten?` · ${r("res10Badge",{},t)}`:""} · ${r("mainDpsLabel",{},t)}: ${$e(m.carry_name,t)} · ${r("roundsFull",{n:m.rounds},t)}`}}})}function mi(){let e=E();he(`
    <div class="modal-eyebrow">ADMIN AUTHENTICATION</div>
    <h2>${s(r("loginTitle",{},e))}</h2>
    <p class="modal-subtitle">${s(r("loginSub",{},e))}</p>
    <form id="adminLoginForm">
      <div class="field">
        <label for="adminEmail">${s(r("loginEmail",{},e))} *</label>
        <input id="adminEmail" name="email" type="email" required autocomplete="email" />
      </div>
      <span class="field-hint">${s(k("A one-time magic sign-in link will be sent to your authorized moderator email.","收到邮件后，请在同一浏览器内打开一次性登录链接并返回本页。",e))}</span>
      <div class="form-actions">
        <button type="button" class="outline-btn" data-action="close-modal">${s(r("btnCancel",{},e))}</button>
        <button type="submit" class="copper-btn">${s(r("loginBtn",{},e))}</button>
      </div>
    </form>`)}function Zi(e=!1){let t=E();he(`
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
    </form>`)}function Ji(e,t=E()){let{psychubes:a,resonanceCodes:n}=Ke(e);if(!a.some(Boolean)&&!n.some(Boolean))return"";let o=(e.team||[]).map((c,l)=>{let p=a[l]||"",u=n[l]||"";if(!p&&!u)return"";let m=V(c,t),f=p?ke(p,t):"";return`${s(m)}: ${f?`${s(r("buildTagPsy",{},t))} [${s(f)}]`:""}${f&&u?" · ":""}${u?`${s(r("buildTagRes",{},t))} ${s(u)}`:""}`}).filter(Boolean);return o.length?`<br/>${s(k("Builds","配装",t))}: ${o.join(" | ")}`:""}var Bo={mane:{tab:"",name:"",location:"",division:"",page:0},flashback:{tab:"",name:"",location:"",division:"",page:0}},Xi=new WeakMap;async function Qi(e,t,a,n,o,c,l){let p=E();if(!e?.isConnected)return;let u=Bo[t];u.tab!==a&&(u.tab=a,u.page=0),o.some(([,d])=>d.some(([b])=>b===u.location))||(u.location=""),e.insertAdjacentHTML("beforebegin",Yn(u,n,o,p));let m=0;async function f(d=!1){let b=++m;d||(e.textContent=r("emptyTitleLoading",{},p));try{let g=await c(u);if(!e.isConnected||b!==m)return;if(!g.length&&u.page>0)return u.page--,f(d);e.innerHTML=l(g.slice(0,Mt))+Jn(u.page,g.length>Mt,p)}catch(g){e.isConnected&&b===m&&(e.textContent=`${k("Load failed","读取失败",p)}: ${g.message}`)}}Xi.set(e,{tab:a,load:f}),Zn(e.previousElementSibling,e,u,f),await f()}async function nt(e,t,a,n,{changedRankings:o=!1,card:c=null}={}){if(o&&rt.add(t),X(n),!e?.isConnected){ns();return}let l=Xi.get(e.querySelector("#adminList"));l?.tab===a?(c?.remove(),await l.load(!0)):t==="mane"?await ra(a):await Pt(a)}async function Fo(e){let t=E(),a=e.closest(".review-card"),n=a?.querySelector(".review-proof");if(!n)return;let o=n.querySelector(".review-proof-status"),c=e.dataset.proofSize==="original",l=c?"original":"preview";if(n.dataset.proofSize===l)return;let p=e.dataset.maneProof?"mane":"flashback",u=e.dataset.maneProof||e.dataset.fbProof,m=a.querySelectorAll("[data-mane-proof], [data-fb-proof]");if(![...m].some(f=>f.disabled)){m.forEach(f=>{f.disabled=!0}),o.textContent=c?k("Loading original image…","正在读取原图…",t):k("Generating preview…","正在生成截图预览…",t);try{let f;if(c){let b=p==="mane"?"mane_entries":"submissions",g=p==="mane"?"mane-proofs":"proofs",h=await J(H.from(b).select("evidence_path").eq("id",u).single());f=await J(H.storage.from(g).download(h.evidence_path))}else f=await J(H.functions.invoke("moderation-proof-preview",{body:{board:p,id:u},region:"ap-northeast-1",timeout:15e3})),f instanceof Blob&&(f=new Blob([f],{type:"image/jpeg"}));let d=await Ai(f);if(!n.isConnected)return;d.alt=c?k("Original proof screenshot","审核截图原图",t):k("Proof preview","审核截图预览",t),d.className="proof-img",n.querySelector(".review-proof-image").replaceChildren(d),n.dataset.proofSize=l,o.textContent=c?k("Showing original image.","正在显示原图。",t):k("Showing compressed preview.","正在显示压缩预览。",t)}catch{n.isConnected&&(o.textContent=c?k("Failed to load original screenshot.","原图读取失败，截图可能已过期。",t):k("Preview unavailable; try View Original.","预览暂不可用，可选择「查看原图」。",t))}finally{m.forEach(f=>{f.disabled=!1})}}}function er(e,t,a,n=E()){if(!a)return"";let o=e==="mane"?"data-mane-proof":"data-fb-proof";return`
    <div class="review-proof">
      <span class="review-proof-status" role="status"></span>
      <div class="review-proof-image"></div>
    </div>
    <div class="review-actions">
      <button type="button" class="outline-btn" ${o}="${s(t)}">${s(k("Preview Proof","查看截图预览",n))}</button>
      <button type="button" class="text-link-btn" ${o}="${s(t)}" data-proof-size="original">${s(k("View Original","查看原图",n))}</button>
    </div>`}function No(e){let t=E();if(!i.isAdmin)return X(k("Admin access required.","仅管理员可导出成绩。",t));let a=new Map;for(let n of i.maneMaps){let o=`${n.edition} · ${be(n.section,t)}`;a.has(o)||a.set(o,[]),a.get(o).push(n)}he(`
    <div class="modal-eyebrow">MANE’S BULLETIN · EXPORT</div>
    <h2>${s(r("adminExportExcel",{},t))}</h2>
    <form id="maneExportForm">
      <fieldset style="border:1px solid var(--line-hair);margin:0 0 12px;min-width:0">
        <legend>${s(k("Sheets","导出内容",t))}</legend>
        <div style="display:flex;flex-wrap:wrap;gap:12px">
          <label><input type="checkbox" name="sheet" value="daily" checked> ${s(r("navDaily",{},t))}</label>
          <label><input type="checkbox" name="sheet" value="totals" checked> ${s(r("navTotals",{},t))}</label>
        </div>
      </fieldset>
      <div class="form-grid">
        <div class="field"><label for="maneExportDivision">${s(r("fieldDivision",{},t))}</label>
          <select id="maneExportDivision" name="division">${Me([["",r("dailyAllDivisions",{},t)],...Object.entries($t(t))],"")}</select>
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
    </form>`,!0)}async function zo(e){let t=E();if(!i.isAdmin)throw new Error(k("Admin access required.","仅管理员可导出成绩。",t));let a=new FormData(e),n=new Set(a.getAll("sheet")),o=new Set(a.getAll("map")),c=i.maneMaps.filter(f=>o.has(f.id));if(!n.size)throw new Error(k("Select at least one sheet.","请至少选择一种导出内容。",t));if(!c.length)throw new Error(k("Select at least one boss.","请至少选择一个关卡。",t));let l=a.get("division");if(l&&!Nt.includes(l))throw new Error(k("Invalid division.","筛选条件无效。",t));let p=Tt(),[u,m]=await Promise.all([n.has("daily")?Ki({date:p,division:l,mapIds:c.map(f=>f.id)}):null,n.has("totals")?Zr("mane_carry_total_leaderboard",["section","edition","division","carry_key"]):null]);!e.isConnected||!i.isAdmin||await Gs({date:p,divisions:l?[l]:Nt,maps:c,dailyRows:u,totals:m,divisionLabels:$t(t),sectionLabels:Xs(t),lang:t,canDownload:()=>e.isConnected&&i.isAdmin})}async function ra(e="pending"){let t=E();if(!i.isAdmin||!H)return X(k("Admin access required.","仅管理员可访问审核后台。",t));he(`
    <div class="modal-eyebrow">MODERATION · ${s(r("modeMane",{},t))}</div>
    <h2>${s(r("adminTitle",{},t))}</h2>
    <div class="moderation-tabs">
      ${Ir.map(n=>`<button type="button" class="outline-btn ${n===e?"selected":""}" data-mane-admin="${n}">${s(ms(n,t))}</button>`).join("")}
      <button type="button" class="outline-btn" data-mane-export="${s(e)}">${s(r("adminExportExcel",{},t))}</button>
      <button type="button" class="outline-btn" data-action="mane-maps-admin">${s(r("adminMapsManage",{},t))}</button>
      <button type="button" class="ghost-btn" data-action="fb-admin-open">${s(r("modeFlashback",{},t))} ⇄</button>
    </div>
    <div id="adminList"><p class="modal-subtitle">${s(r("emptyTitleLoading",{},t))}</p></div>`,!0);let a=O("#adminList");try{let n=await J(H.from("mane_maps").select("id,name,section,edition,active").order("edition",{ascending:!1}).order("position")),o=new Map;for(let p of n){let u=`${p.edition} · ${be(p.section,t)}`;o.has(u)||o.set(u,[]);let m=me(p.name,t);o.get(u).push([p.id,p.active?m:`${m} (${k("Hidden","隐藏",t)})`])}let c=p=>J(Rs(H.from("mane_entries").select("*,submission_contacts(contact)").eq("status",e).is("archived_at",null),p,"map_id","division")),l=N(t)?", ":"、";await Qi(a,"mane",e,r("fieldBoss",{},t),[...o],c,p=>p.length?p.map(u=>{let m=n.find(f=>f.id===u.map_id);return`
            <article class="review-card" data-entry="${s(u.id)}" data-revision="${s(u.updated_at)}" data-status="${s(e)}">
              <div class="review-top">
                <strong>${s(u.display_name)}</strong>
                <span class="score-value" style="font-size:16px">${de(u.score,t)}</span>
              </div>
              <div class="review-meta">
                ${s(m?me(m.name,t):k("Hidden Boss","已隐藏地图",t))} · ${s(ae(u.division,t))} · ${s(Ue(u.created_at,t))}<br/>
                ${s(r("mainDpsLabel",{},t))}: ${s($e(u.carry,t))} | ${s(r("colLineup",{},t))}: ${s((u.team||[]).map(f=>V(f,t)).join(l))}
                ${Ji(u,t)}
                ${u.review_note?`<br/>${s(k("Note","备注",t))}: ${s(u.review_note)}`:""}
              </div>
              ${Ds(u.submission_contacts,t)}${va(u.related_url,r("relatedLink",{},t))}
              ${er("mane",u.id,u.evidence_path,t)}
              <div class="review-actions">
                <button type="button" class="outline-btn" data-mane-edit="${s(u.id)}">${s(r("adminEdit",{},t))}</button>
                ${e==="pending"?`<button type="button" class="approve-btn" data-mane-decision="approved">✓ ${s(r("adminApprove",{},t))}</button><button type="button" class="danger-btn" data-mane-decision="rejected">× ${s(r("adminReject",{},t))}</button>`:""}
                ${e==="approved"?`<button type="button" class="danger-btn" data-mane-decision="removed">${s(r("adminDelete",{},t))}</button>`:""}
                ${e==="rejected"?`<button type="button" class="approve-btn" data-action="mane-reopen">${s(k("Reopen","退回待审核",t))}</button><button type="button" class="danger-btn" data-action="mane-delete-rejected">${s(r("adminDelete",{},t))}</button>`:""}
              </div>
            </article>`}).join(""):`<div class="empty-state"><h3>${s(r("emptyTitleEmpty",{},t))}</h3></div>`)}catch(n){a?.isConnected&&(a.innerHTML=`<p class="modal-subtitle">${s(n.message)}</p>`)}}async function Ys(){let e=E();if(!i.isAdmin||!H)return;let t=await J(H.from("mane_maps").select("*").order("edition",{ascending:!1}).order("position"));he(`
    <div class="modal-eyebrow">MANE MAPS</div>
    <h2>${s(r("adminMapsManage",{},e))}</h2>
    <div class="moderation-tabs"><button type="button" class="outline-btn" data-mane-admin="pending">← ${s(r("btnCancel",{},e))}</button></div>
    <form id="maneMapForm" style="margin-bottom:18px">
      <div class="form-grid">
        <div class="field"><label for="mmName">${s(r("fieldBoss",{},e))} *</label><input id="mmName" name="name" required maxlength="60" /></div>
        <div class="field"><label for="mmEd">${s(r("fieldVersion",{},e))} *</label><input id="mmEd" name="edition" required maxlength="30" value="${s(t[0]?.edition||"4.1")}" /></div>
        <div class="field"><label for="mmSec">${s(r("sectionLabel",{},e))}</label><select id="mmSec" name="section">${Me(Object.entries(Xs(e)),"new")}</select></div>
        <div class="field"><label for="mmPos">${s(k("Order","排序值",e))}</label><input id="mmPos" name="position" type="number" min="1" value="100" required /></div>
      </div>
      <div class="form-actions"><button type="submit" class="copper-btn">${s(k("Add Boss","新增首领地图",e))}</button></div>
    </form>
    ${t.map(a=>`
      <article class="review-card" style="display:flex;align-items:center;justify-content:space-between;gap:12px">
        <div>
          <strong>${s(me(a.name,e))}</strong>
          <div class="review-meta" style="margin:2px 0 0">${s(a.edition)} · ${s(be(a.section,e))} · ${s(a.active?k("Visible","显示中",e):k("Hidden","已隐藏",e))}</div>
        </div>
        <button type="button" class="outline-btn" data-toggle-mane-map="${s(a.id)}" data-active="${a.active}">${s(a.active?k("Hide","隐藏地图",e):k("Restore","恢复显示",e))}</button>
      </article>`).join("")}`,!0)}async function Pt(e="pending",t=""){let a=E();if(!i.isAdmin||!H)return X(k("Admin access required.","仅管理员可访问审核后台。",a));ii.includes(e)||(e="pending"),he(`
    <div class="modal-eyebrow">MODERATION · ${s(r("modeFlashback",{},a))}</div>
    <h2>${s(r("adminTitle",{},a))}</h2>
    <div class="moderation-tabs">
      ${ii.filter(o=>o!=="historical"||i.fbArchives.length).map(o=>`<button type="button" class="outline-btn ${o===e?"selected":""}" data-fb-admin="${o}">${s(ms(o,a))}</button>`).join("")}
      <button type="button" class="outline-btn" data-action="fb-versions-admin">${s(r("adminVersionsManage",{},a))}</button>
      <button type="button" class="ghost-btn" data-mane-admin="pending">${s(r("modeMane",{},a))} ⇄</button>
    </div>
    <div id="adminList"><p class="modal-subtitle">${s(r("emptyTitleLoading",{},a))}</p></div>`,!0);let n=O("#adminList");if(e==="historical"){n.innerHTML=i.fbVersions.flatMap(o=>xe(o.id).map(c=>{let l=i.fbArchives.filter(p=>p.stage_id===c.id).sort((p,u)=>p.display_order-u.display_order);return l.length?`<details class="review-card" ${t===c.id?"open":""}>
        <summary>${s(Te(o,a))} · ${s(Le(c,a))} · ${l.length}</summary>
        ${l.map(p=>`<div class="review-card" style="margin-top:8px">
          <strong>${s(p.credited_player)}</strong>
          <div class="review-meta">${s(r("mainDpsLabel",{},a))}: ${(p.carry_names||[]).map(u=>s(V(u,a))).join(" / ")} · ${s(p.lineup_label)}</div>
          <button type="button" class="danger-btn" data-fb-archive="fb-archive-history" data-id="${s(p.id)}" data-stage="${s(c.id)}">${s(r("adminDelete",{},a))}</button>
        </div>`).join("")}
      </details>`:""})).join("")||`<p class="modal-subtitle">${s(r("emptyTitleEmpty",{},a))}</p>`;return}try{let o=i.fbVersions.map(p=>[Te(p,a),xe(p.id).map(u=>[u.id,Le(u,a)])]),c=async p=>{let u=await J(Rs(H.from("flashback_moderation_list").select("*").eq("status",e),p,"stage_id","group_code"));if(!u.length)return u;let m=await J(H.from("submissions").select("id,team_psychubes,team_resonance_codes").in("id",u.slice(0,Mt).map(d=>d.id))),f=new Map(m.map(d=>[d.id,d]));return u.map(d=>({...d,...f.get(d.id)}))},l=(N(a)," / ");await Qi(n,"flashback",e,r("fieldStage",{},a),o,c,p=>p.length?p.map(u=>{let m=i.fbStages.find(d=>d.id===u.stage_id),f=i.fbVersions.find(d=>d.id===m?.version_id);return`
            <article class="review-card">
              <div class="review-top">
                <strong>${s(u.display_name)} <span class="division-chip">${s(r("roundsFull",{n:u.rounds},a))}</span></strong>
                <span style="font-size:12px;color:var(--ink-muted)">${s(Ue(u.created_at,a))}</span>
              </div>
              <div class="review-meta">
                ${s(f?Te(f,a):"")} · ${s(m?Le(m,a):"")} · ${s(ae(u.group_code,a))}<br/>
                ${s(r("mainDpsLabel",{},a))}: ${s($e(u.carry_name,a))} | ${s(r("colLineup",{},a))}: ${(u.team||[]).map(d=>s(V(d,a))).join(l)}
                ${Ji(u,a)}
                ${u.review_note?`<br/>${s(k("Note","备注",a))}: ${s(u.review_note)}`:""}
              </div>
              ${u.resonance_ten?yi(a):""}${Ds(u.contact,a)}${va(u.related_url,r("relatedLink",{},a))}
              ${er("flashback",u.id,u.evidence_path,a)}
              <div class="review-actions">
                ${e==="pending"?`<button type="button" class="approve-btn" data-fb-review="approved" data-id="${s(u.id)}">✓ ${s(r("adminApprove",{},a))}</button><button type="button" class="danger-btn" data-fb-review="rejected" data-id="${s(u.id)}">× ${s(r("adminReject",{},a))}</button>`:""}
                ${e==="approved"?`<button type="button" class="danger-btn" data-fb-remove="${s(u.id)}">${s(r("adminDelete",{},a))}</button>`:""}
                ${e==="rejected"?`<button type="button" class="approve-btn" data-fb-reopen="${s(u.id)}">${s(k("Reopen","退回待审核",a))}</button>`:""}
                <button type="button" class="outline-btn" data-fb-edit="${s(u.id)}" data-tab="${s(e)}">${s(r("adminEdit",{},a))}</button>
                <button type="button" class="danger-btn" data-fb-archive="fb-archive-record" data-id="${s(u.id)}" data-tab="${s(e)}">${s(k("Archive","删除成绩",a))}</button>
              </div>
            </article>`}).join(""):`<div class="empty-state"><h3>${s(r("emptyTitleEmpty",{},a))}</h3></div>`)}catch(o){n?.isConnected&&(n.innerHTML=`<p class="modal-subtitle">${s(o.message)}</p>`)}}function Zs(){let e=E();i.isAdmin&&he(`
    <div class="modal-eyebrow">FLASHBACK CYCLES</div>
    <h2>${s(r("adminVersionsManage",{},e))}</h2>
    <div class="moderation-tabs">
      <button type="button" class="outline-btn" data-fb-admin="pending">← ${s(r("btnCancel",{},e))}</button>
      <button type="button" class="copper-btn" data-fb-edit-version="">+ ${s(k("New Cycle","新建版本",e))}</button>
    </div>
    ${i.fbVersions.map(t=>`
      <article class="review-card">
        <strong>${s(Te(t,e))}</strong>
        <ul class="review-meta" style="margin:6px 0">
          ${xe(t.id).map(a=>`<li>${s(Le(a,e))}${so(a)>1?` · ${s(k("Linked recurring stage","关联重复关卡",e))}`:""}</li>`).join("")}
        </ul>
        <div class="review-actions">
          <button type="button" class="outline-btn" data-fb-edit-version="${s(t.id)}">${s(r("adminEdit",{},e))}</button>
          <button type="button" class="danger-btn" data-fb-archive="fb-archive-version" data-id="${s(t.id)}">${s(r("adminDelete",{},e))}</button>
        </div>
      </article>`).join("")||`<p class="modal-subtitle">${s(r("emptyTitleEmpty",{},e))}</p>`}`,!0)}function jo(e=""){let t=E(),a=i.fbVersions.find(c=>c.id===e),n=xe(e),o=c=>{let l=new Map;for(let p of i.fbVersions)for(let u of xe(p.id))u.id===c?.id||l.has(u.challenge_id)||l.set(u.challenge_id,`${p.code} · ${Le(u,t)}`);return c&&!l.has(c.challenge_id)&&l.set(c.challenge_id,k("Keep current link","保留此关当前归属",t)),`<option value="">${s(c?k("Unlink as standalone stage","取消关联，作为新独立关卡",t):k("Standalone stage","作为独立关卡",t))}</option>`+[...l.entries()].map(([p,u])=>`<option value="${s(p)}"${p===c?.challenge_id?" selected":""}>${s(u)}</option>`).join("")};he(`
    <h2>${s(a?k("Edit Cycle","编辑版本",t):k("New Cycle","新建版本",t))}</h2>
    <form id="fbVersionForm" data-id="${s(e)}">
      <div class="form-grid">
        <div class="field"><label for="fvCode">${s(k("Version Code *","版本代号 *",t))}</label><input id="fvCode" name="code" required maxlength="30" value="${s(a?.code||"")}" /></div>
        <div class="field"><label for="fvLabel">${s(k("Display Label *","展示名称 *",t))}</label><input id="fvLabel" name="label" required maxlength="80" value="${s(a?.label||"")}" /></div>
      </div>
      ${[1,2,3].map(c=>{let l=n.find(p=>p.stage_no===c);return`<div class="form-grid">
          <div class="field"><label for="fvSt${c}">${s(k(`Stage ${c} Name *`,`第 ${c} 关名称 *`,t))}</label><input id="fvSt${c}" name="stage${c}" required maxlength="80" value="${s(l?.name||"")}" /></div>
          <div class="field"><label for="fvRep${c}">${s(k(`Stage ${c} · Recurring Link`,`第 ${c} 关 · 关联重复关卡`,t))}</label><select id="fvRep${c}" name="repeat${c}">${o(l)}</select></div>
        </div>`}).join("")}
      <div class="form-actions">
        <button type="button" class="outline-btn" data-action="fb-versions-admin">${s(r("btnCancel",{},t))}</button>
        <button type="submit" class="copper-btn">${s(r("btnSaveChanges",{},t))}</button>
      </div>
    </form>`,!0)}function K(){lt(),He.clear(),rs(),co(),O("#workspace").innerHTML=i.mode==="mane"?ho():wo(),no();let e=O("#maneDailyResults");e&&go(e);let t=document.querySelector(".dossier-list"),a=t?.querySelector(".dossier-item.active");if(t&&a&&t.scrollWidth>t.clientWidth+4){let n=a.offsetLeft-(t.clientWidth-a.offsetWidth)/2;t.scrollLeft=Math.max(0,n)}if(Ye){let n=document.querySelector(`[data-record-row="${CSS.escape(Ye)}"]`);n&&(Ye="",requestAnimationFrame(()=>{n.scrollIntoView({behavior:"smooth",block:"center"})}))}}document.addEventListener("click",async e=>{i.glossaryOpen&&!e.target.closest("#glossaryPopoverRoot")&&!e.target.closest("[data-glossary-term]")&&lt();let t=e.target.closest(".proof-img, .proof-upload-preview img");if(t?.src){qr(t.src,t.alt||k("Screenshot zoom preview","截图放大预览"));return}let a=e.target.closest("[data-glossary-term]");if(a){po(a.dataset.glossaryTerm,a);return}if(e.target.closest('[data-action="close-glossary"]')){lt();return}let n=e.target.closest("[data-open-psy]");if(n){Hi(n.dataset.openPsy);return}let o=e.target.closest("[data-open-char]");if(o){ji(o.dataset.openChar);return}let c=e.target.closest("[data-open-player]");if(c){Gi(c.dataset.openPlayer);return}let l=e.target.closest("button, a[data-switch-mode]");if(!l)return;let p=l.closest(".modal-box");try{if(l.dataset.setLang){let m=bn(l.dataset.setLang);io(m);try{await Ks(m)}catch(f){console.warn("Language pack load failed:",f)}K(),Y.open&&rn(),ee.open&&on();return}if(l.dataset.modeSwitch){i.mode=l.dataset.modeSwitch,i.maneSelectedAppraisal=-1,i.highlightRecordId="",i.mobileFilterOpen=!1,K(),ia();return}if(l.dataset.switchMode){e.preventDefault(),i.mode=l.dataset.switchMode,i.manePage="scores",i.maneSelectedAppraisal=-1,i.highlightRecordId="",i.mobileFilterOpen=!1,K(),ia();return}if(l.dataset.subpage){i.mode==="mane"?i.manePage=l.dataset.subpage:i.fbPage=l.dataset.subpage,i.highlightRecordId="",i.mobileFilterOpen=!1,K(),ia();return}if(l.dataset.metaCarry){let m=l.dataset.metaCarry;(l.dataset.metaMode||i.mode)==="mane"?(i.maneRoleMode="carry",i.maneCarry=i.maneCarry===m?"":m):(i.fbRoleMode="carry",i.fbCarry=i.fbCarry===m?"":m),K();return}if(l.dataset.metaMember){let m=l.dataset.metaMember;(l.dataset.metaMode||i.mode)==="mane"?(i.maneRoleMode="member",i.maneCarry=i.maneCarry===m?"":m):(i.fbRoleMode="member",i.fbCarry=i.fbCarry===m?"":m),K();return}if(l.dataset.psyAmpLevel!==void 0){let m=Math.min(5,Math.max(1,Number(l.dataset.psyAmpLevel)||5));i.psyAmpLevel=m;let f=O("#psyPassiveHost");if(f){let d=E(),b=Ms(f.dataset.psyId||i.activePsyDossierId,d);b?.passive&&(f.innerHTML=Oi(b.passive,m,d))}return}if(l.dataset.selectAppraisal!==void 0){let m=Number(l.dataset.selectAppraisal);i.maneSelectedAppraisal=i.maneSelectedAppraisal===m?-1:m,K();return}if(l.dataset.filterDossierChar){let m=l.dataset.filterDossierChar;i.mode==="mane"?(i.manePage="scores",i.maneRoleMode="member",i.maneCarry=m,i.maneAfflatus="",i.maneQuery=""):(i.fbPage="leaderboard",i.fbRoleMode="member",i.fbCarry=m,i.fbAfflatus="",i.fbQuery=""),Ae(),K();return}if(l.dataset.posterTheme){let m=l.dataset.posterTheme==="obsidian"?"obsidian":"parchment";i.posterTheme=m;let f=O("#activePosterCard");f&&f.classList.toggle("is-obsidian",m==="obsidian"),document.querySelectorAll("[data-poster-theme]").forEach(d=>{let b=d.dataset.posterTheme===m;d.classList.toggle("active",b),d.setAttribute("aria-pressed",String(b))});return}if(l.dataset.jumpManeRecord){p&&Ae(),i.mode="mane",i.manePage="scores",i.maneSection=l.dataset.jumpSection||"new",i.maneMapId=l.dataset.jumpMap||"",i.maneDivision=l.dataset.jumpDiv||"max",i.maneRoleMode="carry",i.maneCarry="",i.maneAfflatus="",i.maneQuery="",i.maneSelectedAppraisal=-1;let m=`mane-${l.dataset.jumpManeRecord}`;i.highlightRecordId=m,Ye=m,K();return}if(l.dataset.jumpFbRecord){p&&Ae(),i.mode="flashback",i.fbPage="leaderboard",i.fbVersionId=l.dataset.jumpVer||"",i.fbStageId=l.dataset.jumpStage||"",i.fbGroup=l.dataset.jumpGrp||"zero",i.fbResonanceOnly=!1,i.fbRoleMode="carry",i.fbCarry="",i.fbAfflatus="",i.fbQuery="";let m=`fb-${l.dataset.jumpFbRecord}`;i.highlightRecordId=m,Ye=m,K();return}if(l.dataset.maneDailyDate){i.maneDaily.date=l.dataset.maneDailyDate,K();return}if(l.dataset.jumpManeCarry){let m=l.dataset.jumpManeCarry,f=l.dataset.jumpMap||"",d=Be(i.maneSection),b=h=>i.maneScores.some(y=>y.map_id===h&&y.division===i.maneDivision&&ue(y.carry).some(v=>q(v)===m)),g=f&&d.some(h=>h.id===f)&&b(f)?f:"";g||(g=d.find(y=>b(y.id))?.id||(d.some(y=>y.id===f)?f:i.maneMapId)),i.mode="mane",i.manePage="scores",g&&(i.maneMapId=g),i.maneRoleMode="carry",i.maneCarry=m,i.maneAfflatus="",i.maneQuery="",i.highlightRecordId="",K();return}if(l.dataset.jumpManePlayer){let m=l.dataset.jumpManePlayer;i.mode="mane",i.manePage="scores",i.maneSection=l.dataset.jumpSection||"new",l.dataset.jumpMap&&(i.maneMapId=l.dataset.jumpMap),i.maneDivision=l.dataset.jumpDiv||"zero",i.maneRoleMode="carry",i.maneCarry="",i.maneAfflatus="",i.maneQuery=m,i.highlightRecordId="",K();return}if(l.dataset.jumpFbCarry){let m=l.dataset.jumpFbCarry,f=i.fbRecords.filter(b=>ue(b.carry_name).some(g=>q(g)===m)),d=i.fbCarryScope==="period"&&f.find(b=>b.version_id===i.fbVersionId&&b.stage_id===i.fbStageId&&b.group_code===i.fbGroup)||i.fbCarryScope==="period"&&f.find(b=>b.version_id===i.fbVersionId&&b.stage_id===i.fbStageId)||i.fbCarryScope==="period"&&f.find(b=>b.version_id===i.fbVersionId)||f.find(b=>b.stage_id===i.fbStageId&&b.group_code===i.fbGroup)||f[0];i.mode="flashback",i.fbPage="leaderboard",d&&(i.fbVersionId=d.version_id||i.fbStages.find(b=>b.id===d.stage_id)?.version_id||i.fbVersionId,i.fbStageId=d.stage_id,i.fbGroup=d.group_code),i.fbResonanceOnly=!1,i.fbRoleMode="carry",i.fbCarry=m,i.fbAfflatus="",i.fbQuery="",i.highlightRecordId="",K();return}if(l.dataset.jumpFbPlayer){let m=l.dataset.jumpFbPlayer,f=le(m),d=i.fbRecords.filter(g=>le(g.display_name)===f),b=d.find(g=>g.version_id===i.fbVersionId&&g.stage_id===i.fbStageId&&g.group_code===i.fbGroup)||d.find(g=>g.version_id===i.fbVersionId)||d[0];i.mode="flashback",i.fbPage="leaderboard",b&&(i.fbVersionId=b.version_id||i.fbStages.find(g=>g.id===b.stage_id)?.version_id||i.fbVersionId,i.fbStageId=b.stage_id,i.fbGroup=b.group_code),i.fbResonanceOnly=!1,i.fbRoleMode="carry",i.fbCarry="",i.fbAfflatus="",i.fbQuery=m,i.highlightRecordId="",K();return}if(l.dataset.maneSection){i.maneSection=l.dataset.maneSection,i.maneCarry="",i.maneAfflatus="",i.maneQuery="",i.maneSelectedAppraisal=-1,i.highlightRecordId="",K();return}if(l.dataset.maneMap){i.maneMapId=l.dataset.maneMap,i.maneCarry="",i.maneSelectedAppraisal=-1,i.highlightRecordId="",i.manePage!=="scores"&&(i.manePage="scores"),K();return}if(l.dataset.maneDiv){i.maneDivision=l.dataset.maneDiv,i.maneCarry="",i.maneSelectedAppraisal=-1,i.highlightRecordId="",K();return}if(l.dataset.maneTotalsEd){i.maneTotalsEdition=l.dataset.maneTotalsEd,K();return}if(l.dataset.maneRole){i.maneRoleMode=l.dataset.maneRole,K();return}if(l.dataset.maneAff){i.maneAfflatus=i.maneAfflatus===l.dataset.maneAff?"":l.dataset.maneAff,K();return}if(l.dataset.manePlayerScope){i.manePlayerScope=l.dataset.manePlayerScope,K();return}if(l.dataset.manePlayerDiv){i.manePlayerDiv=l.dataset.manePlayerDiv,K();return}if(l.dataset.fbStage){i.fbStageId=l.dataset.fbStage,i.fbCarry="",i.highlightRecordId="",i.fbPage!=="leaderboard"&&(i.fbPage="leaderboard"),K();return}if(l.dataset.fbGroup){i.fbGroup=l.dataset.fbGroup,i.fbGroup!=="zero"&&(i.fbResonanceOnly=!1),i.fbCarry="",i.highlightRecordId="",K();return}if(l.dataset.fbRole){i.fbRoleMode=l.dataset.fbRole,K();return}if(l.dataset.fbAff){i.fbAfflatus=i.fbAfflatus===l.dataset.fbAff?"":l.dataset.fbAff,K();return}if(l.dataset.fbCarryScope){i.fbCarryScope=l.dataset.fbCarryScope,K();return}if(l.dataset.fbCarryMetric){i.fbCarryMetric=l.dataset.fbCarryMetric,K();return}if(l.dataset.poster){Ao(l.dataset.poster);return}if(l.dataset.exportPoster){let m=He.get(l.dataset.exportPoster);if(m){l.disabled=!0;let f=l.textContent;l.textContent=r("posterGenerating");try{await Eo(m),X(r("posterSavedToast"))}finally{l.isConnected&&(l.disabled=!1,l.textContent=f)}}return}if(l.dataset.copyLink){let m=He.get(l.dataset.copyLink);m&&(await Ga(di(m)),X(r("posterCopiedLink")));return}if(l.dataset.copyPoster){let m=E(),f=He.get(l.dataset.copyPoster);if(f){let d=(f.displayTeam||(f.team||[]).map(S=>V(S,m))).join(N(m)?", ":"、"),b=(f.psychubes||[]).some(Boolean)?N(m)?` | Psychubes: ${(f.psychubes||[]).map(S=>S?ke(S,m):"—").join(" / ")}`:`｜心相：${(f.psychubes||[]).map(S=>S?ke(S,m):"—").join("/")}`:"",g=(f.resonanceCodes||[]).some(Boolean)?N(m)?` | Resonance: ${(f.resonanceCodes||[]).map(S=>S||"—").join(" / ")}`:`｜共鸣码：${(f.resonanceCodes||[]).map(S=>S||"—").join(" / ")}`:"",h=di(f),y=f.rank>0?`#${f.rank}`:r("posterDailyLabel",{},m),v;if(N(m)){let S=f.mode==="flashback"&&f.resonanceTen?" | All P0 R10":"";v=f.mode==="mane"?`[Reverse: 1999 · Mane's Bulletin] ${y} ${f.title} (${f.subtitle}) | Timekeeper: ${f.player} | Main DPS: ${f.carry} | Lineup: ${d}${b}${g} | Score: ${de(f.score,m)} | ${h}`:`[Reverse: 1999 · Focused Flashback] ${y} ${f.title} (${f.subtitle}${S}) | Timekeeper: ${f.player} | Main DPS: ${f.carry} | Lineup: ${d}${b}${g} | Clear: ${_e(f.rounds,m)} | ${h}`}else{let S=f.mode==="flashback"&&f.resonanceTen?"｜全0塑·共鸣10":"";v=f.mode==="mane"?`【重返未来：1999 鬃毛邮报】${y} ${f.title}（${f.subtitle}）｜调查员：${f.player}｜主C：${f.carry}｜阵容：${d}${b}${g}｜积分：${de(f.score,m)}｜${h}`:`【重返未来：1999 焦点闪回】${y} ${f.title}（${f.subtitle}${S}）｜玩家：${f.player}｜主C：${f.carry}｜阵容：${d}${b}${g}｜成绩：${f.rounds} 回合｜${h}`}await Ga(v),X(r("posterCopiedText"))}return}if(l.dataset.copyAllRes){let m=E(),f=He.get(l.dataset.copyAllRes);if(f){let d=f.displayTeam&&f.displayTeam.length&&!cn(f.team)?f.displayTeam:(f.team||[]).map(g=>V(g,m)),b=(f.resonanceCodes||[]).map((g,h)=>({code:String(g||"").trim(),name:d[h]||r("slotLabel",{n:h+1},m)})).filter(g=>g.code);b.length&&(await Ga(b.map(g=>`${g.name}: ${g.code}`).join(`
`)),X(r("posterCopiedAllRes",{n:b.length},m)))}return}if(l.dataset.copyResId){let m=He.get(l.dataset.copyResId),f=Number(l.dataset.copyResIdx),d=m?.resonanceCodes?.[f];d&&(await Ga(d),X(r("posterCopiedRes")));return}if(l.dataset.toggleCarry!==void 0){let m=Number(l.dataset.toggleCarry);Gt(P.chars[m])&&(P.carries[m]=!P.carries[m],qe());return}if(l.dataset.pickChar!==void 0){Kr(Number(l.dataset.pickChar));return}if(l.dataset.clearChar!==void 0){let m=Number(l.dataset.clearChar);P.chars[m]="",P.carries[m]=!1,P.psychubes[m]="",P.resonanceCodes[m]="",qe();return}if(l.dataset.charAff!==void 0){Y.aff=l.dataset.charAff,ma();return}if(l.dataset.charStar!==void 0){Y.star=l.dataset.charStar,ma();return}if(l.dataset.chooseChar!==void 0){Y.open&&Ur(l.dataset.chooseChar);return}if(l.dataset.pickPsy!==void 0){Vr(Number(l.dataset.pickPsy));return}if(l.dataset.clearPsy!==void 0){let m=Number(l.dataset.clearPsy);P.psychubes[m]="",qe();return}if(l.dataset.psyStar!==void 0){ee.star=l.dataset.psyStar,fa();return}if(l.dataset.psyTag!==void 0){ee.tag=l.dataset.psyTag,fa();return}if(l.dataset.choosePsy!==void 0){P.psychubes[ee.slotIndex]=l.dataset.choosePsy,qe(),ba();return}let u=l.dataset.action;if(u==="toggle-intel-bar"){i.intelCollapsed=!i.intelCollapsed,K();return}if(u==="sync-live"){await Li();return}if(u==="export-offline-excel"){await Po();return}if(u==="toggle-mobile-filter"){i.mobileFilterOpen=!i.mobileFilterOpen,K();return}if(u==="toggle-mane-mech"){i.maneMechOpen=!i.maneMechOpen,K();return}if(u==="toggle-fb-mech"){i.fbMechOpen=!i.fbMechOpen,K();return}if(u==="reset-mane-filter"){i.maneRoleMode="carry",i.maneCarry="",i.maneAfflatus="",i.maneQuery="",K();return}if(u==="reset-fb-filter"){i.fbResonanceOnly=!1,i.fbRoleMode="carry",i.fbCarry="",i.fbAfflatus="",i.fbQuery="",K();return}if(u==="fb-resonance"&&i.fbGroup==="zero"){i.fbResonanceOnly=!i.fbResonanceOnly,K();return}if(u==="apply-custom-char"){let m=O("#charCustomInput").value.split(/[/／]/).map(f=>f.trim());li(m);return}if(u==="confirm-char-selection"){li(Y.choices);return}if(u==="close-char-picker"){ha();return}if(u==="close-psy-picker"){ba();return}if(u==="close-modal"){Ae();return}if(l.dataset.clearDraft){let m=l.dataset.clearDraft;pa(m),m==="mane"?Ws():m==="flashback"&&Qa(),X(k("Draft cleared.","已清空未提交草稿。"));return}if(u==="my-submissions"||l.dataset.progressBoard){await Io(l.dataset.progressBoard||i.mode);return}if(u==="refresh"){pe()&&i.dataSource==="offline"?(await Ft(),Ze(),K(),X(r("toastRefreshed"))):(await ht({keepOfflineOnFail:pe(),force:!0}),i.connected&&X(r("toastRefreshed")));return}if(u==="refresh-mane-daily"){pe()&&i.dataSource==="offline"?(await Ft(),Ze()):await Promise.all([yt("maneCore",{force:!0,silentRender:!0}),yt("maneDaily",{force:!0,silentRender:!0})]),K(),X(r("toastRefreshed"));return}if(u==="switch-to-mane"||u==="switch-to-mane-submit"){Ae(),i.mode="mane",i.manePage="scores";let m=Be("rerun");i.maneSection=m.length?"rerun":"new";let f=Be(i.maneSection);f.some(d=>d.id===i.maneMapId)||(i.maneMapId=f[0]?.id||""),K(),await ia(),u==="switch-to-mane-submit"&&Ws();return}if(u==="open-submit"||l.id==="submitBtn"){i.mode==="mane"?Ws():Qa();return}if(l.id==="accountBtn"){i.user?Zi(!1):mi();return}if(u==="open-login"){mi();return}if(u==="logout"){H&&await J(H.auth.signOut()),Ae(),await Ot(null),X(k("Signed out.","已退出登录。"));return}if(l.id==="adminCenterBtn"||u==="open-admin"){i.mode==="mane"?await ra("pending"):await Pt("pending");return}if(!i.isAdmin||!H)return;if(l.dataset.maneAdmin){await ra(l.dataset.maneAdmin);return}if(l.dataset.maneExport){No(l.dataset.maneExport);return}if(l.dataset.maneExportMaps){for(let m of l.closest("form").querySelectorAll('input[name="map"]'))m.checked=l.dataset.maneExportMaps==="all";return}if(u==="mane-maps-admin"){await Ys();return}if(l.dataset.maneProof||l.dataset.fbProof){await Fo(l);return}if(l.dataset.maneEdit){let m=E(),f=await J(H.from("mane_entries").select("*").eq("id",l.dataset.maneEdit).single()),d=await J(H.from("mane_maps").select("*").order("position")),b=Ke(f);da(f.team,f.carry,b.psychubes,b.resonanceCodes),he(`
        <h2>${s(r("editRecordTitle",{},m))}</h2>
        <form id="maneEditForm" data-id="${s(f.id)}" data-revision="${s(f.updated_at)}" data-status="${s(f.status)}">
          ${Wi(f,d,m)}
          <div class="form-actions">
            <button type="button" class="outline-btn" data-mane-admin="${s(f.status)}">${s(r("btnCancel",{},m))}</button>
            <button type="submit" class="copper-btn">${s(r("btnSaveChanges",{},m))}</button>
          </div>
        </form>`,!0);return}if(l.dataset.maneDecision){let m=E(),f=l.closest(".review-card"),{entry:d,revision:b,status:g}=f.dataset,h=l.dataset.maneDecision;if(h==="rejected"){Ls(l,async y=>{if(!(await J(H.from("mane_entries").update({status:"rejected",review_note:y}).eq("id",d).eq("updated_at",b).select("id"))).length)throw new Error(k("Record was modified by another moderator. Refresh and retry.","该成绩已被其他管理员修改，请重新打开。",m));await nt(p,"mane",g,k("Submission rejected.","投稿已拒绝。",m),{card:f})},m);return}if(h==="removed"&&!window.confirm(k("Remove this approved record?","确定撤下这条鬃毛成绩？",m)))return;l.disabled=!0;try{if(!(await J(H.from("mane_entries").update({status:h}).eq("id",d).eq("updated_at",b).select("id"))).length)throw new Error(k("Record was modified by another moderator.","该成绩已被其他管理员修改，请重新打开。",m));await nt(p,"mane",g,r("toastSaved",{},m),{card:f,changedRankings:!0})}finally{l.disabled=!1}return}if(u==="mane-reopen"){let{entry:m,revision:f}=l.closest(".review-card").dataset;await J(H.rpc("reopen_rejected_result",{p_board:"mane",p_id:m,p_updated_at:f})),await ra("pending"),X(k("Reopened to pending queue.","已退回待审核。"));return}if(u==="mane-delete-rejected"){let m=l.closest(".review-card");if(!window.confirm(k("Delete this rejected record?","确定删除这条已拒绝的成绩？")))return;await J(H.rpc("mane_archive_rejected",{p_id:m.dataset.entry,p_updated_at:m.dataset.revision})),await ra("rejected"),X(k("Rejected record deleted.","已删除该条拒绝记录。"));return}if(l.dataset.toggleManeMap){let m=l.dataset.active==="true";if(m&&!window.confirm(k("Hide this boss and its public board?","隐藏此地图及其公开榜单？")))return;await J(H.from("mane_maps").update({active:!m}).eq("id",l.dataset.toggleManeMap)),await ht(),await Ys(),X(r("toastSaved"));return}if(u==="fb-admin-open"){await Pt("pending");return}if(l.dataset.fbAdmin){await Pt(l.dataset.fbAdmin);return}if(u==="fb-versions-admin"){Zs();return}if(l.dataset.fbEditVersion!==void 0){jo(l.dataset.fbEditVersion);return}if(l.dataset.fbReview){let m=E(),f=l.dataset.fbReview==="approved",d=l.closest(".review-card");if(!f){Ls(l,async b=>{await J(H.rpc("review_submission",{p_submission_id:l.dataset.id,p_decision:"rejected",p_note:b})),await nt(p,"flashback","pending",k("Submission rejected.","投稿已拒绝。",m),{card:d})},m);return}l.disabled=!0;try{await J(H.rpc("review_submission",{p_submission_id:l.dataset.id,p_decision:l.dataset.fbReview,p_note:""})),await nt(p,"flashback","pending",k("Submission approved.","审核通过。",m),{card:d,changedRankings:!0})}finally{l.disabled=!1}return}if(l.dataset.fbReopen){await J(H.rpc("reopen_rejected_result",{p_board:"flashback",p_id:l.dataset.fbReopen})),await Pt("pending"),X(k("Reopened to pending queue.","已退回待审核。"));return}if(l.dataset.fbRemove){let m=window.prompt(k("Enter removal reason (2–200 chars):","请输入移除原因（2–200 字）："));if(m===null)return;let f=m.trim();if(f.length<2||f.length>200)return X(k("Reason must be 2–200 characters.","移除原因须为 2–200 字。"));if(!window.confirm(k("Remove this approved record and recalculate honors?","确认移除这条已通过成绩并重算荣誉？")))return;await J(H.rpc("remove_submission",{p_submission_id:l.dataset.fbRemove,p_reason:f})),await nt(p,"flashback","approved",k("Record removed.","成绩已移除。"),{card:l.closest(".review-card"),changedRankings:!0});return}if(l.dataset.fbEdit){let m=E(),f=l.dataset.fbEdit,d=l.dataset.tab||"pending",b=await J(H.from("submissions").select("*,profiles(display_name)").eq("id",f).single()),g=Ke(b);da(b.team,b.carry_name,g.psychubes,g.resonanceCodes);let h=i.fbVersions.map(y=>`<optgroup label="${s(Te(y,m))}">${xe(y.id).map(v=>`<option value="${s(v.id)}"${v.id===b.stage_id?" selected":""}>${s(Le(v,m))}</option>`).join("")}</optgroup>`).join("");he(`
        <h2>${s(r("editRecordTitle",{},m))}</h2>
        <form id="fbEditForm" data-id="${s(f)}" data-tab="${s(d)}">
          <div class="form-grid">
            <div class="field"><label for="feStage">${s(r("fieldStage",{},m))}</label><select id="feStage" name="stage" required>${h}</select></div>
            <div class="field"><label for="feGroup">${s(r("fieldDivision",{},m))}</label><select id="feGroup" name="group">${Me(Object.entries($t(m)),b.group_code)}</select></div>
          </div>
          <div class="form-grid">
            <div class="field"><label for="feName">${s(r("fieldPlayerName",{},m))}</label><input id="feName" name="name" value="${s(b.credited_player||"")}" placeholder="${s(b.profiles?.display_name||"")}" minlength="2" maxlength="80" ${b.source_history_id?"required":""} /></div>
            <div class="field"><label for="feRounds">${s(r("fieldRounds",{},m))}</label><select id="feRounds" name="rounds">${Array.from({length:7},(y,v)=>`<option value="${v}"${b.rounds===v?" selected":""}>${s(r("roundsFull",{n:v},m))}</option>`).join("")}</select></div>
          </div>
          ${Yi(b.group_code,b.resonance_ten,m)}
          ${nn(m)}
          <div class="field"><label for="feUrl">${s(r("fieldRelatedUrl",{},m))}</label><input id="feUrl" name="url" type="url" maxlength="2048" placeholder="${s(r("fieldRelatedUrlPlaceholder",{},m))}" value="${s(b.related_url||"")}" /></div>
          <div class="form-actions">
            <button type="button" class="outline-btn" data-fb-admin="${s(d)}">${s(r("btnCancel",{},m))}</button>
            <button type="submit" class="copper-btn">${s(r("btnSaveChanges",{},m))}</button>
          </div>
        </form>`,!0);return}if(l.dataset.fbArchive){let m=E(),f=Br[l.dataset.fbArchive];if(!f)return;let d=N(m)?f.en:f.zh;if(!window.confirm(k(`Delete ${d}? This removes it from public boards and stats.`,`删除${d}？删除后会从列表与统计中撤下。`,m)))return;if(await J(H.rpc(f.rpc,{[f.arg]:l.dataset.id})),l.dataset.fbArchive==="fb-archive-record"){await nt(p,"flashback",l.dataset.tab||"pending",k("Deleted.","已删除。",m),{card:l.closest(".review-card"),changedRankings:l.dataset.tab==="approved"});return}await ht(),l.dataset.fbArchive==="fb-archive-version"?Zs():await Pt(l.dataset.fbArchive==="fb-archive-history"?"historical":l.dataset.tab||"pending",l.dataset.stage||""),X(k("Deleted.","已删除。",m))}}catch(u){X(u.message||k("Operation failed. Please try again.","操作未完成，请重试。"))}});document.addEventListener("change",e=>{let t=e.target;if(t.dataset.maneDaily)i.maneDaily[t.dataset.maneDaily]=t.value,K();else if(t.id==="maneCarrySelect")i.maneCarry=t.value,K();else if(t.id==="fbVersionSelect")i.fbVersionId=t.value,i.fbStageId=xe(i.fbVersionId)[0]?.id||"",i.fbCarry="",K();else if(t.id==="fbCarrySelect")i.fbCarry=t.value,K();else if(t.id==="fbFormVersion"){let n=O("#fbFormStage");if(n){n.innerHTML=Do(t.value);let o=Number(t.form?.dataset.ocrStageNumber),c=xe(t.value).find(l=>l.stage_no===o);c&&(n.value=c.id)}}else if(t.id==="fbFormGroup"||t.id==="feGroup"){let n=t.form?.querySelector(".resonance-choice"),o=n?.querySelector('input[name="resonanceTen"]'),c=t.value==="zero";n&&(n.hidden=!c),o&&(o.disabled=!c,c||(o.checked=!1))}let a=t.closest?.("#maneSubmitForm, #fbSubmitForm");a&&t.type!=="file"&&ua(a)});function es(e,t,a){let n=window.scrollX,o=window.scrollY;e==="maneSearchInput"?i.maneQuery=t:i.fbQuery=t,K();let c=document.getElementById(e);if(c){try{c.focus({preventScroll:!0})}catch{c.focus()}try{c.setSelectionRange(a,a)}catch{}}(window.scrollX!==n||window.scrollY!==o)&&window.scrollTo(n,o)}document.addEventListener("input",e=>{let t=e.target;if(t.id==="maneSearchInput"){if(e.isComposing||i.maneQuery===t.value)return;es("maneSearchInput",t.value,t.selectionStart)}else if(t.id==="fbSearchInput"){if(e.isComposing||i.fbQuery===t.value)return;es("fbSearchInput",t.value,t.selectionStart)}else if(t.dataset?.resSlot!==void 0){P.resonanceCodes[Number(t.dataset.resSlot)]=t.value;let a=t.closest?.("#maneSubmitForm, #fbSubmitForm");a&&ua(a)}else if(t.id==="charPickerSearch")!e.isComposing&&Y.query!==t.value&&(Y.query=t.value,ma());else if(t.id==="psyPickerSearch")!e.isComposing&&ee.query!==t.value&&(ee.query=t.value,fa());else{let a=t.closest?.("#maneSubmitForm, #fbSubmitForm");a&&t.type!=="file"&&ua(a)}});document.addEventListener("compositionend",e=>{let t=e.target;t.id==="charPickerSearch"&&Y.query!==t.value?(Y.query=t.value,ma()):t.id==="psyPickerSearch"&&ee.query!==t.value?(ee.query=t.value,fa()):t.id==="maneSearchInput"&&i.maneQuery!==t.value?es("maneSearchInput",t.value,t.selectionStart):t.id==="fbSearchInput"&&i.fbQuery!==t.value&&es("fbSearchInput",t.value,t.selectionStart)});document.addEventListener("submit",async e=>{let t=e.target,a=t.closest(".modal-box");if(!t.id)return;e.preventDefault();let n=t.querySelector('[type="submit"]');if(!n?.disabled){n&&(n.disabled=!0);try{if(t.id==="maneSubmitForm")await To(t);else if(t.id==="maneExportForm")await zo(t);else if(t.id==="maneEditForm"&&i.isAdmin&&H){let o=qi(new FormData(t),{forEdit:!0}),c;try{c=await J(H.from("mane_entries").update(o).eq("id",t.dataset.id).eq("updated_at",t.dataset.revision).select("id"))}catch(l){throw qa(l)?new Error(k("Database has not enabled Psychube/Resonance columns yet.","线上数据库尚未添加心相/共鸣码存储列，请先运行配套迁移 SQL。")):l}if(!c.length)throw new Error(k("Record was updated by another moderator.","成绩已被其他管理员更新，请重新打开。"));await nt(a,"mane",t.dataset.status,r("toastSaved"),{changedRankings:t.dataset.status==="approved"})}else if(t.id==="maneMapForm"&&i.isAdmin&&H){let o=new FormData(t);await J(H.from("mane_maps").insert({name:String(o.get("name")).trim(),edition:String(o.get("edition")).trim(),section:String(o.get("section")),position:Number(o.get("position"))})),await ht(),await Ys(),X(r("toastSaved"))}else if(t.id==="fbGuestForm"){let o=String(new FormData(t).get("name")||"").trim();if(o.length<2||o.length>24)throw new Error(r("errPlayerRequired"));Ua=!0,await jt();let c=i.user;c||(c=(await J(H.auth.signInAnonymously())).user),await J(H.from("profiles").upsert({id:c.id,display_name:o},{onConflict:"id"})),await Ot(),Ua=!1,Qa()}else if(t.id==="profileForm"){let o=String(new FormData(t).get("name")||"").trim();if(!i.user||o.length<2||o.length>24)throw new Error(r("errPlayerRequired"));await J(H.from("profiles").upsert({id:i.user.id,display_name:o},{onConflict:"id"})),await Ot(),Ae(),t.dataset.forFb==="true"?Qa():X(r("toastSaved"))}else if(t.id==="fbSubmitForm")await Ro(t);else if(t.id==="fbEditForm"&&i.isAdmin&&H){let o=new FormData(t),c=tn(),l=ya(o.get("url"))||null;await J(H.rpc("edit_submission",{p_id:t.dataset.id,p_stage_id:o.get("stage"),p_group:o.get("group"),p_team:c.team,p_carry:c.carry,p_rounds:Number(o.get("rounds")),p_credited_player:o.get("name"),p_related_url:l,p_resonance_ten:o.get("group")==="zero"&&o.has("resonanceTen")}));try{await J(H.rpc("update_submission_builds",{p_id:t.dataset.id,p_team_psychubes:c.hasPsychubes?c.psychubes:null,p_team_resonance_codes:c.hasResonance?c.resonanceCodes:null}))}catch(p){if(qa(p)||/update_submission_builds|PGRST202/i.test(`${p?.code||""} ${p?.message||""}`)){if(c.hasAny)throw new Error(k("Core record saved, but Psychube/Resonance DB migration is not installed yet.","基础成绩已保存，但线上数据库尚未运行心相迁移 SQL。"))}else throw p}await nt(a,"flashback",t.dataset.tab,r("toastSaved"),{changedRankings:t.dataset.tab==="approved"})}else if(t.id==="fbVersionForm"&&i.isAdmin&&H){let o=new FormData(t),c=String(o.get("code")||"").trim(),l=String(o.get("label")||"").trim(),p=[1,2,3].map(m=>String(o.get(`stage${m}`)||"").trim());if(!c||!l||p.some(m=>!m))throw new Error(k("Please fill in cycle code, label, and all 3 stages.","请填写完整版本与三个关卡名称。"));let u=await J(H.rpc("save_version",{p_version_id:t.dataset.id||null,p_code:c,p_label:l,p_stage_names:p,p_challenges:[1,2,3].map(m=>o.get(`repeat${m}`)||null)}));i.fbVersionId=u,i.fbStageId="",await ht(),Zs(),X(r("toastSaved"))}else if(t.id==="adminLoginForm"){let o=String(new FormData(t).get("email")||"").trim();await jt(),await J(H.auth.signInWithOtp({email:o,options:{emailRedirectTo:new URL("./",location.href).href}})),Ae(),X(k("Magic sign-in link sent. Open it in this browser to sign in.","登录邮件已发送，请在同一浏览器查收并打开链接。"))}}catch(o){X(o.message||k("Operation failed. Please try again.","操作失败，请重试。"))}finally{Ua=!1,n?.isConnected&&(n.disabled=!1)}}});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!e.isComposing){i.glossaryOpen?lt():O("#proofLightboxOverlay")?Xa():Y.open?ha():ee.open?ba():Ae();return}if((e.key==="Enter"||e.key===" ")&&!e.isComposing){let t=e.target?.closest?.('[role="button"][data-open-char], [role="button"][data-open-psy], [role="button"][data-open-player]');t&&(e.preventDefault(),t.click())}});var tr="";document.addEventListener("pointerdown",e=>{tr=e.target?.id||""});document.addEventListener("click",e=>{let t=e.target?.id;if(!(!t||t!==tr)){if(t==="charPickerOverlay")ha();else if(t==="psyPickerOverlay")ba();else if(t==="modalOverlay"){if(O("#modalOverlay form"))return;Ae()}}});window.addEventListener("hashchange",()=>{Ti(),K(),ia()});async function Oo(){let e=cs();Ti();try{await Ks(e)}catch(n){console.warn("Language pack load failed:",n)}let t=window.LEADERBOARD_CONFIG;if(!pe()&&!!(t?.supabaseUrl&&t?.supabaseAnonKey)){i.dataSource="live";let n=ao();i.loading=!n,K(),await Li({silent:!0,force:!0}),(Xr()||Qr())&&jt().then(()=>Ot()).catch(()=>{})}else await Ft(),Ze(),K()}Oo();})();
