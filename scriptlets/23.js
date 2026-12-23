// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["prevent-setInterval","fireEvent","500"],
    ["prevent-fetch","adsbygoogle"],
    ["noeval"],
    ["abort-on-property-read","__eiPb"],
    ["prevent-setTimeout","show"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["nowebrtc"],
    ["abort-current-script","open"],
    ["prevent-fetch","/^/"],
    ["remove-node-text","script","adserverDomain"],
    ["prevent-addEventListener","click","showNotice"],
    ["abort-on-property-read","_sp_.mms.startMsg"],
    ["abort-on-property-write","yafaIt"],
    ["abort-on-property-read","LieDetector"],
    ["abort-on-property-write","Fingerprint2"],
    ["abort-on-property-read","open"],
    ["abort-current-script","setTimeout","admc"],
    ["abort-on-property-read","exoNoExternalUI38djdkjDDJsio96"],
    ["prevent-window-open"],
    ["abort-on-property-write","open"],
    ["abort-on-property-write","adcashMacros"],
    ["prevent-xhr","googlesyndication"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["abort-on-property-read","Adcash"],
    ["abort-current-script","String.fromCharCode","shift"],
    ["abort-on-property-read","ExoLoader"],
    ["abort-on-property-read","loadTool"],
    ["remove-attr","onclick"],
    ["set-constant","blurred","false"],
    ["abort-on-property-read","decodeURI"],
    ["abort-on-property-read","adBlockDetected"],
    ["prevent-addEventListener","","open"],
    ["abort-on-property-read","AaDetector"],
    ["popads-dummy"],
    ["abort-current-script","ExoLoader"],
    ["abort-on-property-read","isShowingAd"],
    ["abort-on-property-write","atOptions"],
    ["set-constant","adsBlockerDetector","noopFunc"],
    ["set-constant","globalThis","null"],
    ["abort-on-property-read","NREUM"],
    ["abort-on-property-read","exoJsPop101"],
    ["set-constant","cRAds","false"],
    ["set-constant","disasterpingu","false"],
    ["abort-current-script","document.querySelectorAll","popMagic"],
    ["prevent-addEventListener","load","adb"],
    ["abort-current-script","btoa","BOOTLOADER_LOADED"],
    ["prevent-setTimeout","nextFunction","2000"],
    ["prevent-addEventListener","load","nextFunction"],
    ["prevent-window-open","_blank"],
    ["prevent-fetch","googlesyndication"],
    ["abort-on-property-write","adBlockDetected"],
    ["abort-current-script","setTimeout","document.querySelector"],
    ["abort-current-script","document.getElementById","adblock"],
    ["abort-on-property-read","paywallWrapper"],
    ["nano-setTimeout-booster","ez","*","0.02"],
    ["abort-on-property-read","mm"],
    ["prevent-fetch","method:HEAD"],
    ["abort-current-script","atob","tabunder"],
    ["abort-on-property-write","decodeURIComponent"],
    ["abort-on-property-read","Aloader.serve"],
    ["abort-current-script","__htapop"],
    ["set-constant","CnnXt.Event.fire","noopFunc"],
    ["prevent-xhr","method:HEAD"],
    ["prevent-addEventListener","DOMContentLoaded","&nbsp"],
    ["abort-current-script","String.fromCharCode","decodeURIComponent"],
    ["prevent-setTimeout","location.href"],
    ["abort-current-script","eval","replace"],
    ["prevent-fetch","googlesyndication","method:HEAD"],
    ["abort-on-property-read","_pop"],
    ["set-constant","google_jobrunner","true"],
    ["prevent-fetch","ads"],
    ["abort-on-property-write","killAdBlock"],
    ["prevent-setTimeout","innerHTML"],
    ["prevent-setTimeout","readyplayer","2000"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["set-constant","adsOk","true"],
    ["set-constant","pogo.intermission.staticAdIntermissionPeriod","0"],
    ["abort-current-script","document.oncontextmenu"],
    ["abort-current-script","document.onmousedown"],
    ["abort-current-script","document.onkeydown"],
    ["set-constant","count","0"],
    ["abort-on-property-read","aclib"],
    ["abort-on-property-read","document.bridCanRunAds"],
    ["set-constant","Advertisement","1"],
    ["noeval-if","ads"],
    ["abort-current-script","Date","='\\x"],
    ["abort-current-script","document.head.appendChild","='\\x"],
    ["remove-cookie","ref_cookie"],
    ["set-constant","pr_okvalida","true"],
    ["abort-current-script","encodeURIComponent","XMLHttpRequest"],
    ["abort-current-script","disableItToContinue"],
    ["abort-current-script","loadTool","popping"],
    ["prevent-setTimeout","undefined"],
    ["abort-current-script","jQuery","fuckAdBlock"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["abort-on-property-read","b2a"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["set-constant","window.__gv_org_tfa","undefined"],
    ["abort-current-script","$","btoa"],
    ["abort-on-property-read","Number.isNaN"],
    ["set-constant","detectAdblock","noopFunc"],
    ["prevent-setTimeout","ga"],
    ["set-constant","two_worker_data_js.js","[]"],
    ["abort-on-property-read","antiAdBlockerHandler"],
    ["prevent-addEventListener","DOMContentLoaded","adsSrc"],
    ["abort-current-script","document.createElement","adsBlocked"],
    ["prevent-setTimeout","offsetHeight"],
    ["abort-on-property-write","__aaZoneid"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["abort-on-stack-trace","document.addEventListener","litespeed"],
    ["noeval-if","deblocker"],
    ["prevent-fetch","doubleclick"],
    ["prevent-addEventListener","DOMContentLoaded","googlesyndication"],
    ["set-constant","banner_is_blocked","false"],
    ["nano-setInterval-booster","consoleLoaded?clearInterval"],
    ["prevent-setTimeout","ab"],
    ["remove-node-text","script","deblocker"],
    ["set-constant","navigator.standalone","true"],
    ["href-sanitizer","a[href^=\"/p/download.html?ntlruby=\"]","?ntlruby"],
    ["set-constant","penci_adlbock.ad_blocker_detector","0"],
    ["prevent-fetch","dai_iframe"],
    ["prevent-fetch","ima3_dai"],
    ["json-prune-fetch-response","imasdk","","propsToMatch","topaz."],
    ["set-constant","document.hasFocus","trueFunc"],
    ["abort-current-script","$","popunder"],
    ["abort-on-property-write","checkAdsStatus"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["prevent-addEventListener","","adsense"],
    ["abort-current-script","Math","/window\\['(?:\\\\x[0-9a-f]{2}){2}/"],
    ["abort-current-script","JSON.parse","showTrkURL"],
    ["noeval-if","/popunder/i"],
    ["prevent-xhr","adsbygoogle","length:10"],
    ["abort-current-script","$","load_banner"],
    ["remove-node-text","script","popundersPerIP"],
    ["prevent-addEventListener","error","/\\{[a-z]\\(e\\)\\}/"],
    ["set-constant","GEMG.GPT.Interstitial","noopFunc"],
    ["set-constant","Object.prototype.ADBLOCK_DETECTION"],
    ["prevent-addEventListener","click","attached","elements","div[class=\"share-embed-container\"]"],
    ["prevent-addEventListener","click","fp-screen"],
    ["abort-current-script","document.getElementById","puURL"],
    ["json-prune","placements.processingFile"],
    ["set-constant","HTMLScriptElement.prototype.onerror","undefined"],
    ["noeval-if","/ads|chp_?ad/"],
    ["abort-current-script","b2a","ai_adb"],
    ["abort-current-script","document.getElementsByClassName","wp-ad"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["prevent-window-open","uzivo"],
    ["trusted-set-cookie","_ym_uid","$now$"],
    ["remove-node-text","script","advads"],
    ["remove-node-text","script","document.cookie"],
    ["remove-node-text","script","wpadmngr.com"],
    ["abort-on-property-write","showADBOverlay"],
    ["abort-current-script","WebAssembly","atob"],
    ["abort-on-property-write","adbEnableForPage"],
    ["set-constant","cns.library","true"],
    ["remove-node-text","script","popup"],
    ["remove-node-text","script","==\"]"],
    ["trusted-suppress-native-method","DOMTokenList.prototype.add","\"-\""],
    ["remove-node-text","script","AdBl"],
    ["abort-current-script","document.createElement","'script'"],
    ["remove-node-text","script","/adsBlocked|\"popundersPerIP\"/"],
    ["remove-node-text","script","/delete window|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],
    ["prevent-window-open","!/^\\/|_self|alexsports|nativesurge/"],
    ["remove-node-text","script","/setADBFlag|cRAds|\\;break\\;case|adManager|const popup/"],
    ["remove-node-text","script","closePlayer"],
    ["prevent-window-open","/^ [-\\d]/"],
    ["remove-node-text","script","destroyContent"],
    ["set-constant","adblockDetected","false"],
    ["set-constant","uas","[]"],
    ["prevent-xhr","url:ad/banner.gif"],
    ["prevent-setTimeout","sub"],
    ["remove-node-text","script",":visible"],
    ["remove-node-text","script","offsetHeight"],
    ["abort-current-script","addEventListener","fallback"],
    ["replace-node-text","script",":{content:","no:{content:"],
    ["remove-node-text","script",".offsetHeight"],
    ["set-constant","RLCONF.wgAdShieldActive","false"],
    ["set-constant","wgAffiliateEnabled","false"],
    ["set-constant","ads","null"],
    ["json-prune-fetch-response","ads","","propsToMatch","/play"],
    ["set-constant","openUp","noopFunc"],
    ["trusted-set-session-storage-item","updateTime","$now$"],
    ["replace-node-text","script","/var blk_key = \\'[a-zA-Z]{15}\\'/","var blk_key = 'header'"],
    ["replace-node-text","script","let ConFig","var ConFig"],
    ["set-cookie","adblock","0"],
    ["prevent-fetch","bf-ad.net"],
    ["abort-current-script","Math.random","parseInt(localStorage['\\x"],
    ["prevent-setTimeout","","4000-"],
    ["set-constant","Object.prototype.hasRightPartnership","falseFunc"],
    ["set-constant","Object.prototype.hasLeftPartnership","falseFunc"],
    ["set-constant","Object.prototype.hasTopPartnership","falseFunc"],
    ["set-constant","Object.prototype.hasBottomPartnership","falseFunc"],
    ["set-constant","Object.prototype.adService.initialize","noopFunc"],
    ["set-constant","optimizely","{}"],
    ["set-constant","optimizely.initialized","true"],
    ["set-constant","fingerprint","{}"],
    ["set-constant","fingerprint.getCookie","noopFunc"],
    ["set-constant","dataLayer.push","noopFunc"],
    ["set-constant","stLight","{}"],
    ["set-constant","stLight.options","noopFunc"],
    ["remove-node-text","script","/join\\(\\'\\'\\)/"],
    ["remove-node-text","script","api.dataunlocker.com"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["href-sanitizer","a[href^=\"/redirects/link-ad?redirectUrl=aHR0c\"]","?redirectUrl -base64"],
    ["href-sanitizer","a[href^=\"https://go.skimresources.com/\"][href*=\"&url=http\"]","?url"],
    ["href-sanitizer","a[href^=\"https://drivevideo.xyz/link?link=http\"]","?link"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"u=http\"]:is([href*=\".com/c/\"],[href*=\".io/c/\"],[href*=\".net/c/\"],[href*=\"?subId1=\"],[href^=\"https://affportal.bhphoto.com/dl/redventures/?\"])","?u"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"url=http\"]:is([href^=\"https://cc.\"][href*=\".com/v1/otc/\"],[href^=\"https://go.skimresources.com\"],[href^=\"https://go.redirectingat.com\"],[href^=\"https://invol.co/aff_m?\"],[href^=\"https://shop-links.co/link\"],[href^=\"https://track.effiliation.com/servlet/effi.redir?\"],[href^=\"https://atmedia.link/product?url=http\"],[href^=\"https://track.flexlinks\"],[href^=\"https://www.\"][href*=\".com/t/\"],[href*=\".prsm1.com/r?\"],[href*=\".com/click-\"],[href*=\".net/click-\"],a[href*=\".com/t/t?a=\"],[href*=\".com/a.ashx?\"],a[href*=\".dk/t/t?a=\"])","?url"],
    ["href-sanitizer","body a[href^=\"https://spreaker.onelink.me/\"][href*=\"&af_web_dp=http\"]","?af_web_dp"],
    ["set-cookie","Geo","OK"],
    ["remove-cookie","/^_pubcid|sbgtvNonce|SUID/"],
    ["set-local-storage-item","/^uw-/","$remove$"],
    ["set-local-storage-item","/^recommendation_uuid/","$remove$"],
    ["remove-cookie","ga_store_user_id"],
    ["remove-cookie","_pkc","when","scroll keydown"],
    ["set-local-storage-item","uw-uid","$remove$"],
    ["href-sanitizer","a[href*=\"https://www.pelando.com.br/api/redirect?url=\"]","?url"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["remove-node-text","script","/detect|FingerprintJS/"],
    ["remove-cookie","_vid_t"],
    ["set-local-storage-item","/^_vid_(lr|t)$/","$remove$"],
    ["prevent-xhr","svc.webex.com/metrics"],
    ["abort-current-script","WebSocket","event.data"],
  ];
  const HOSTS = {"0deh.com":[171,192],"123av.com":[18],"123moviesd.com":[55],"3rooodnews.net":[154],"4gamers.com.tw":[225],"6jlvu.com":[171,192],"7movierulz1.*":[18],"7review.com":[96],"9xbuddy.*":[18],"adfoc.us":[81],"animeheaven.*":[62],"anonymousemail.me":[52],"anyporn.com":[18,34,114],"apkdrill.com":[111],"arenavision.*":[18],"asianmassage.xyz":[95],"assettoworld.com":[112],"atlantic10.com":[97],"audycje.tokfm.pl":[76],"bacasitus.com":[164],"bailiwickexpress.com":[138],"batporno.com":[29],"beingmelody.com":[3],"bflix.*":[161],"binged.*":[18],"bleepingcomputer.com":[208,209,210,211,212,213],"boote-magazin.de":[147,191],"briefly.co.za":[223],"bristan.com":[204,205],"butlersports.com":[97],"call4cloud.nl":[101],"cardshare.biz":[99],"cgcosplay.org":[148,149],"cityam.com":[53],"claimsatoshi.xyz":[106],"conferenceusa.com":[97],"crackshash.com":[150],"crn.com":[21],"cyberleaks.*":[18],"dartmouthsports.com":[97],"delcotimes.com":[61,228],"digi.no":[140],"doseofporn.com":[92],"driving.ca":[198],"durtypass.com":[18,68],"elamigosweb.com":[177],"elcorreoweb.es":[176],"embedorigin.cc":[185],"eurointegration.com.ua":[208,209,210,211,212,213],"exawarosu.net":[208,209,210,211,212,213],"exey.io":[28,90,91],"fandom.com":[182,183,199,200,220],"farmersjournal.ie":[229,230,231],"fduknights.com":[97],"fitnesstipz.com":[85],"football-2ch.com":[208,209,210,211,212,213],"foreverconscious.com":[3,86,87],"fort-shop.kiev.ua":[206],"forum-xiaomi.com":[4],"foumovies.*":[58],"freecoursesonline.*":[47],"freemagazinespdf.com":[66],"freepornstream.cc":[22,40],"fuckmonstercock.com":[2,59],"fullxh.com":[127,128,129,130,131,132],"gamerant.com":[49,151],"games360rgh.com":[181],"gecmisi.com.tr":[153,193],"gestyy.com":[37,38,39],"ggjav.com":[125],"ggjav.tv":[125],"gobigtitsporn.com":[2,59],"godrakebulldogs.com":[97],"godrakebulldogs.net":[97],"gofrogs.com":[97],"gogoanimes.*":[13,18],"goodcar.com":[226],"gotporn.com":[25,31],"govandals.com":[97],"govexec.com":[141],"haloursynow.pl":[70],"hellnaw.*":[18,134,135,136],"hokiesports.com":[97],"hot-teens-movies.mobi":[74,75],"huavod.com":[189],"huavod.net":[189],"huavod.top":[189],"hunker.com":[217,218],"infokik.com":[102,103],"instamod.app":[18],"intercity.technology":[207],"ioe.vn":[201,202],"jagledam.*":[178],"japansporno.com":[74,75],"javindo.site":[174],"jeshoots.com":[69],"justpicsplease.com":[108],"k-statewomenshoops.com":[97],"k-statewomenshoops.net":[97],"k-statewomenshoops.org":[97],"katu.com":[221,222],"kemiox.com":[117],"kenshi.fandom.com":[184],"keyakizaka46matomemory.net":[208,209,210,211,212,213],"kijk.nl":[142,175],"kirarafan.com":[208,209,210,211,212,213],"kotaro269.com":[208,209,210,211,212,213],"kstreaming.*":[6,14],"l455o.com":[171,192],"laopinioncoruna.es":[89,176],"lavozdegalicia.es":[44],"leakgallery.com":[56,190],"lebensmittelpraxis.de":[46],"leckerschmecker.me":[208,209,210,211,212,213],"line-stickers.com":[50],"line25.com":[29],"linx.cc":[28],"lit.link":[214],"livesnow.me":[139],"ma-x.org":[44],"madaradex.org":[117],"magma.com":[194,195,196,197],"mahobeachcam.com":[72],"mangafreak.me":[18,51],"mcafee-com.com":[81,106,124],"mega-debrid.eu":[84],"megagames.com":[94],"minkou.jp":[208,209,210,211,212,213],"mlbstreaming.live":[18],"mobileweb.bankmellat.ir":[118],"moegirl.org.cn":[107],"mom4real.com":[45],"movearnpre.com":[174],"movies4u3.*":[18,104],"muyinteresante.es":[67],"my4w.com":[171,192],"myfitnesspal.com":[203],"myhentaicomics.com":[147,179],"nationaltoday.com":[208,209,210,211,212,213],"nativesurge.info":[23],"nativesurge.net":[82,167,168],"nativesurge.top":[18],"naughtymachinima.com":[18,26,60],"nekopoi.*":[57,133],"nekopoi.my.id":[109],"newsinlevels.com":[208,209,210,211,212,213],"newstopics.in":[1],"newyorkupstate.com":[5],"noticiascripto.site":[78,79,80],"nulakers.ca":[97],"nydus.org":[116],"ocregister.com":[61,228],"oilprice.com":[224],"ojworld.it":[233],"otoko-honne.com":[208,209,210,211,212,213],"payskip.org":[27,28,36,63],"pedroinnecco.com":[50],"pelando.com.br":[227],"play.doramasplus.net":[186],"playretrogames.com":[54],"pogo.com":[77],"pokemon-project.com":[170],"polygamia.pl":[115],"pomofocus.io":[137],"pornwex.tv":[144,145],"portnywebcam.com":[72],"programmingeeksclub.com":[49,113],"purewow.com":[217,218],"putlocker.*":[19,20],"puzzlefry.com":[71],"ragnarokscanlation.opchapters.com":[159],"redstormsports.com":[97],"rockpapershotgun.com":[11,12],"rubyvid.com":[41,156,157,158],"rue89lyon.fr":[35],"sanet.lc":[23],"saratogian.com":[61,228],"savemedia.*":[18],"schwaebische.de":[42],"seehd.*":[24],"seriesperu.com":[109],"shooshtime.com":[18],"siusalukis.com":[97],"skidrowreloaded.com":[7,8,9,10],"smashkarts.io":[173],"smgplaza.com":[110],"soccerdigestweb.com":[208,209,210,211,212,213],"soccershoes.blog":[105],"sosyalbilgiler.net":[30],"southpark.*":[121,122,123],"sportnews.to":[21,49,104,105,162,163],"sportsbite.cc":[48],"spreaker.com":[219],"starstyle.com":[215],"starzunion.com":[126],"streamdesi.com":[48],"streamed.pk":[180],"streamed.st":[180],"streamhls.to":[169],"streamix.so":[18],"strmup.cc":[18],"strmup.to":[18,139,165],"strmup.ws":[18,139],"subdivx.com":[88],"sukattojapan.com":[208,209,210,211,212,213],"sutekinakijo.com":[208,209,210,211,212,213],"taisachonthi.com":[119],"terashare.co":[48,143],"texastech.com":[97],"the2seasons.com":[3],"thedigestweb.com":[208,209,210,211,212,213],"thegamer.com":[49,151],"thehiddenbay.com":[64],"thelovenerds.com":[45],"thoptv.*":[32,73],"topito.com":[83],"tube.shegods.com":[18],"turbobit.net":[15,22,33],"tutelehd.*":[16],"tv.latinlucha.es":[166],"tvtoday.de":[0,98],"uknip.co.uk":[120],"ultimate-catch.eu":[93],"uoflsports.com":[97],"upscaler.stockphotos.com":[146],"utahsweetsavings.com":[3,86,87],"utakmice.net":[152],"uvmathletics.com":[97],"visalist.io":[1],"vtmgo.be":[112],"watchcalifornicationonline.com":[18],"watchnow.fun":[109],"webex.com":[232],"webxmaza.com":[18],"wildpictures.net":[29,43],"wired.com":[160],"wohnungsboerse.net":[100],"worder.cat":[188],"wstream.cloud":[172],"xflixbd.com":[18],"xitongku.com":[187],"xxxbfvideo.net":[18,155],"xxxparodyhd.net":[17,18,216],"ydr.com":[5],"yggtorrent.*":[14],"ymknow.xyz":[109],"ytapi.cc":[49,65],"zagreb.info":[208,209,210,211,212,213],"zch-vip.com":[208,209,210,211,212,213]};
  const EXCEPT = {};

  // ---------- Helpers ----------

  const noop = () => {};
  const isObject = (v) => (typeof v === 'object' && v !== null) || typeof v === 'function';
  const TOKEN = Math.random().toString(36).slice(2);
  // Scripts are stopped by an error with a random name, which is then kept out of the console.
  const stop = () => { throw new ReferenceError(TOKEN); };
  addEventListener('error', (e) => {
    if (String(e.message).includes(TOKEN)) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);

  // 'text' or '/regular expression/flags'. Nothing or '*' matches everything.
  function pattern(p = '') {
    if (p === '' || p === '*') return /^/;
    const m = /^\/(.+)\/([imsu]*)$/s.exec(p);
    return m ? new RegExp(m[1], m[2]) : new RegExp(p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  }
  // The same, but '!text' means "does not match".
  function matcher(p = '') {
    const not = p[0] === '!';
    const re = pattern(not ? p.slice(1) : p);
    return (s) => re.test(s) !== not;
  }
  const source = (v) => { try { return typeof v === 'object' && v ? String(v.handleEvent ?? v) : String(v); } catch { return ''; } };
  const options = (list) => { const o = {}; for (let i = 0; i < list.length; i += 2) o[list[i]] = list[i + 1]; return o; };

  // A Proxy keeps toString() native, so the page cannot tell that the function was changed.
  function wrap(owner, name, apply) {
    const fn = owner?.[name];
    if (typeof fn === 'function') owner[name] = new Proxy(fn, { apply });
  }
  function resolve(path) {
    const parts = path.split('.');
    const name = parts.pop();
    let owner = window;
    for (const p of parts) { owner = owner?.[p]; if (!isObject(owner)) return []; }
    return [owner, name];
  }
  // Calls hook on every read of window.a.b.c, also when the objects are created later.
  function onAccess(owner, path, make) {
    const i = path.indexOf('.');
    const name = i < 0 ? path : path.slice(0, i);
    const old = Object.getOwnPropertyDescriptor(owner, name);
    if (old && !old.configurable) return;
    if (i < 0) { Object.defineProperty(owner, name, make(owner[name], old)); return; }
    const rest = path.slice(i + 1);
    let value = owner[name];
    if (isObject(value)) onAccess(value, rest, make);
    if (old && isObject(value)) return;
    Object.defineProperty(owner, name, {
      configurable: true, enumerable: true, get: () => value,
      set(v) { value = v; if (isObject(v)) onAccess(v, rest, make); },
    });
  }
  function whenReady(run, stay = true) {
    const go = () => {
      run();
      if (!stay) return;
      let timer;
      new MutationObserver(() => { timer ??= setTimeout(() => { timer = undefined; run(); }, 50); })
        .observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'href'] });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go, { once: true });
    else go();
  }
  const each = (selector, run) => { try { document.querySelectorAll(selector).forEach(run); } catch { /* unknown selector */ } };

  const CONSTANTS = {
    undefined, false: false, true: true, null: null, '': '', "''": '', yes: 'yes', no: 'no', on: 'on', off: 'off', NaN,
    noopFunc: () => {}, trueFunc: () => true, falseFunc: () => false, throwFunc: () => { throw ''; }, noopCallbackFunc: () => () => {},
    noopPromiseResolve: () => Promise.resolve(new Response()), noopPromiseReject: () => Promise.reject(new Error()),
    emptyObj: {}, '{}': {}, emptyArr: [], '[]': [],
  };
  function constant(raw, as) {
    let v;
    if (Object.hasOwn(CONSTANTS, raw)) v = CONSTANTS[raw];
    else if (/^-?\d+(\.\d+)?$/.test(raw)) v = Number(raw);
    else if (raw?.startsWith('{')) { try { v = JSON.parse(raw).value; } catch { return [false]; } }
    else return [false];
    if (as === 'function') return [true, () => v];
    if (as === 'callback') return [true, () => () => v];
    if (as === 'resolved') return [true, Promise.resolve(v)];
    if (as === 'rejected') return [true, Promise.reject(v)];
    return [true, v];
  }

  // Removes 'a.b.[].c' from an object. '[]' or '{}' or '*' stands for every element, '[-]' and '{-}' remove whole elements.
  function prune(o, path, remove = true) {
    if (!isObject(o)) return false;
    const i = path.indexOf('.');
    const name = i < 0 ? path : path.slice(0, i), rest = i < 0 ? '' : path.slice(i + 1);
    if (name === '[-]' || name === '{-}') {
      let hit = false;
      for (const k of Object.keys(o).reverse()) {
        if (!prune(o[k], rest, false)) continue;
        hit = true;
        if (remove) { if (Array.isArray(o)) o.splice(k, 1); else delete o[k]; }
      }
      return hit;
    }
    if (name === '[]' || name === '{}' || name === '*') {
      if (name === '[]' && !Array.isArray(o)) return false;
      let hit = false;
      for (const k of Object.keys(o)) {
        if (rest) hit = prune(o[k], rest, remove) || hit;
        else { hit = true; if (remove) delete o[k]; }
      }
      return hit;
    }
    if (!Object.hasOwn(o, name)) return false;
    if (rest) return prune(o[name], rest, remove);
    if (remove) delete o[name];
    return true;
  }
  function pruner(paths = '', needed = '') {
    const all = paths.split(/\s+/).filter(Boolean), must = needed.split(/\s+/).filter(Boolean);
    return (o) => {
      if (isObject(o) && must.every((p) => prune(o, p, false))) for (const p of all) prune(o, p);
      return o;
    };
  }

  // 'text method:POST': every part must match the request.
  function requestMatcher(text = '') {
    const parts = text.split(/\s+/).filter(Boolean).map((p) => {
      const m = /^(url|method|body|mode|credentials|cache|referrer|redirect|keepalive|integrity|headers):(.+)$/.exec(p);
      return [m ? m[1] : 'url', matcher(m ? m[2] : p)];
    });
    return (request) => parts.length > 0 && parts.every(([k, ok]) => ok(String(request[k] ?? '')));
  }
  function fetchInfo([input, init]) {
    const r = input instanceof Request ? input : { url: String(input) };
    return { url: r.url, method: init?.method ?? r.method ?? 'GET', body: init?.body, mode: init?.mode ?? r.mode, credentials: init?.credentials ?? r.credentials };
  }
  const BODIES = { emptyObj: '{}', emptyArr: '[]', emptyStr: '', '{}': '{}', '[]': '[]' };
  const bodyOf = (directive) => (directive === 'true' ? TOKEN.repeat(4) : BODIES[directive] ?? '');

  function timers(name, needle, delay) {
    if (!needle && !delay) return;
    const okText = matcher(needle), notDelay = delay?.[0] === '!', ms = parseInt(notDelay ? delay.slice(1) : delay, 10);
    wrap(window, name, (fn, self, args) => {
      if (okText(source(args[0])) && (Number.isNaN(ms) || (Math.trunc(args[1] ?? 0) === ms) !== notDelay)) args[0] = noop;
      return Reflect.apply(fn, self, args);
    });
  }
  function faster(name, needle, delay = '1000', boost = '0.05') {
    const ok = matcher(needle), ms = parseInt(delay, 10), k = Math.min(50, Math.max(0.001, parseFloat(boost) || 0.05));
    wrap(window, name, (fn, self, args) => {
      if ((delay === '*' || args[1] === (ms || 1000)) && ok(source(args[0]))) args[1] *= k;
      return Reflect.apply(fn, self, args);
    });
  }
  function nodeText(change, nodeName, needle, extra) {
    const name = pattern(/^\/.*\/$/.test(nodeName) ? nodeName : `/^${nodeName}$/i`), re = pattern(needle);
    const o = options(extra), must = pattern(o.condition ?? o.includes), never = o.excludes ? pattern(o.excludes) : null;
    let left = Number(o.sedCount) || Infinity;
    const check = (node) => {
      if (left <= 0 || node === document.currentScript || !name.test(node.nodeName)) return;
      const text = node.textContent;
      re.lastIndex = 0;
      if (!re.test(text) || !must.test(text) || never?.test(text)) return;
      left--;
      try { node.textContent = change(text, re); } catch { /* protected by the page */ }
    };
    // Scripts are changed after they are added and before they run.
    const observer = new MutationObserver((records) => {
      for (const r of records) for (const n of r.addedNodes) {
        check(n);
        if (n.firstElementChild) n.querySelectorAll('*').forEach(check);
      }
      if (left <= 0) observer.disconnect();
    });
    observer.observe(document, { childList: true, subtree: true });
    document.querySelectorAll('*').forEach(check);
  }
  const STORED = /^(?:|undefined|null|true|false|yes|no|on|off|accept(?:ed)?|reject(?:ed)?|den(?:y|ied)|allow(?:ed)?|necessary|required|essential|ok|closed?|hide|hidden|done|dismiss(?:ed)?|\{\}|\[\]|emptyObj|emptyArr|\$remove\$|-?\d{1,5})$/i;
  const stamp = (v) => String(v).replace('$now$', Date.now()).replace('$currentDate$', Date()).replace('$currentISODate$', new Date().toISOString());
  function store(area, key, value, trusted) {
    if (!trusted && !STORED.test(value)) return;
    if (value === '$remove$') {
      const re = pattern(key);
      for (const k of Object.keys(area)) if (/^\//.test(key) ? re.test(k) : k === key) area.removeItem(k);
    } else area.setItem(key, { emptyObj: '{}', emptyArr: '[]' }[value] ?? stamp(value));
  }
  function cookie(name, value, path = '/', trusted, age = '') {
    if (!trusted && !STORED.test(value)) return;
    if (document.cookie.split('; ').includes(`${name}=${value}`)) return;
    const seconds = { '1day': 86400, '1year': 31536000 }[age] ?? Number(age);
    document.cookie = `${name}=${stamp(value)}; path=${path === 'none' ? '' : path || '/'}${seconds ? `; max-age=${seconds}` : ''}`;
  }

  // ---------- Actions used by the filter lists ----------

  const S = {
    'set-constant'(path, raw, ...rest) {
      const [known, value] = constant(raw, rest[rest.indexOf('as') + 1 || -1]);
      if (!known) return;
      if (value instanceof Promise) value.catch(noop);
      onAccess(window, path, (current, old) => {
        // A value of another type means that the page uses this name for something else.
        if (current != null && value != null && typeof current !== typeof value) return old ?? { value: current, writable: true, configurable: true };
        return { configurable: true, enumerable: true, get: () => value, set: noop };
      });
    },
    'abort-on-property-read'(path) { onAccess(window, path, () => ({ get: stop, set: noop })); },
    'abort-on-property-write'(path) {
      const [owner, name] = resolve(path);
      if (!owner) return;
      delete owner[name];
      Object.defineProperty(owner, name, { get: () => undefined, set: stop });
    },
    'abort-current-script'(path, needle, context) {
      const [owner, name] = resolve(path);
      if (!owner) return;
      const re = pattern(needle), from = context ? pattern(context) : null, me = document.currentScript;
      const old = Object.getOwnPropertyDescriptor(owner, name);
      if (old && !old.configurable) return;
      let value = owner[name];
      const check = () => {
        const s = document.currentScript;
        if (!(s instanceof HTMLScriptElement) || s === me || (from && !from.test(s.src))) return;
        if (re.test(s.textContent)) stop();
      };
      Object.defineProperty(owner, name, {
        configurable: true, enumerable: old?.enumerable ?? true,
        get() { check(); return old?.get ? old.get.call(this) : value; },
        set(v) { check(); if (old?.set) old.set.call(this, v); else value = v; },
      });
    },
    'abort-on-stack-trace'(path, needle) {
      const re = pattern(needle);
      const check = () => {
        const lines = (new Error().stack ?? '').split('\n').slice(3)
          .map((l) => l.replace(/\(?(https?:[^\s)]*)\)?/, (_, u) => (u.replace(/:\d+:\d+$/, '') === location.href.replace(/#.*/, '') ? 'inlineScript ' + u : u)).trim());
        if (re.test('stackDepth:' + lines.length + '\t' + lines.join('\t'))) stop();
      };
      onAccess(window, path, (value, old) => ({
        configurable: true, get() { check(); return old?.get ? old.get.call(this) : value; }, set(v) { check(); value = v; },
      }));
    },
    'prevent-setTimeout': (needle, delay) => timers('setTimeout', needle, delay),
    'prevent-setInterval': (needle, delay) => timers('setInterval', needle, delay),
    'prevent-requestAnimationFrame'(needle) {
      if (!needle) return;
      const ok = matcher(needle);
      wrap(window, 'requestAnimationFrame', (fn, self, args) => Reflect.apply(fn, self, ok(source(args[0])) ? [noop] : args));
    },
    'nano-setInterval-booster': (...a) => faster('setInterval', ...a),
    'nano-setTimeout-booster': (...a) => faster('setTimeout', ...a),
    'prevent-addEventListener'(type, needle, ...extra) {
      if (!type && !needle) return;
      const okType = matcher(type), okText = matcher(needle), { elements } = options(extra);
      wrap(EventTarget.prototype, 'addEventListener', (fn, self, args) => {
        const target = !elements || (elements === 'window' ? self === window : elements === 'document' ? self === document : self?.matches?.(elements));
        if (args[1] && target && okType(String(args[0])) && okText(source(args[1]))) return undefined;
        return Reflect.apply(fn, self, args);
      });
    },
    'prevent-fetch'(what, body) {
      const ok = requestMatcher(what);
      wrap(window, 'fetch', (fn, self, args) => {
        const info = fetchInfo(args);
        if (!ok(info)) return Reflect.apply(fn, self, args);
        const r = new Response(bodyOf(body), { statusText: 'OK' });
        Object.defineProperty(r, 'url', { value: info.url });
        return Promise.resolve(r);
      });
    },
    'prevent-xhr'(what, body) {
      const ok = requestMatcher(what), caught = new WeakMap();
      wrap(XMLHttpRequest.prototype, 'open', (fn, self, args) => {
        const info = { method: args[0], url: String(args[1]) };
        if (ok(info)) caught.set(self, info); else caught.delete(self);
        return Reflect.apply(fn, self, args);
      });
      wrap(XMLHttpRequest.prototype, 'send', (fn, self, args) => {
        if (!caught.has(self)) return Reflect.apply(fn, self, args);
        const text = bodyOf(body);
        let response = text;
        if (self.responseType === 'json') { try { response = JSON.parse(text); } catch { response = {}; } }
        if (self.responseType === 'arraybuffer') response = new ArrayBuffer(0);
        if (self.responseType === 'blob') response = new Blob([]);
        const values = { readyState: 4, status: 200, statusText: 'OK', response, responseURL: caught.get(self).url };
        if (/^(text)?$/.test(self.responseType)) values.responseText = text;
        for (const [k, v] of Object.entries(values)) Object.defineProperty(self, k, { value: v, configurable: true });
        setTimeout(() => { for (const e of ['readystatechange', 'load', 'loadend']) self.dispatchEvent(new Event(e)); }, 1);
        return undefined;
      });
    },
    'prevent-window-open'(needle = '', delay = '', decoy = '') {
      // The older form is ('0' or '1', pattern, delay).
      if (needle === '0' || needle === '1') [needle, delay] = [(needle === '0' ? '!' : '') + delay, decoy];
      const ok = needle ? matcher(needle) : () => true;
      const page = { closed: false, close: noop, focus: noop, blur: noop, postMessage: noop, moveTo: noop, resizeTo: noop, opener: null, location: { href: 'about:blank', replace: noop }, document: { write: noop, close: noop, open: noop } };
      wrap(window, 'open', (fn, self, args) => (ok(args.join(' ')) ? (delay || decoy ? page : null) : Reflect.apply(fn, self, args)));
    },
    'remove-node-text': (name, needle, ...extra) => nodeText(() => '', name, needle, extra),
    'replace-node-text': (name, needle, to = '', ...extra) => nodeText((text, re) => text.replace(needle === '' || needle === '*' ? text : re, to), name, needle, extra),
    'json-prune'(paths, needed, stack) {
      const run = pruner(paths, needed), from = stack && stack !== 'stackToMatch' ? pattern(stack) : null;
      const go = (o) => (!from || from.test(new Error().stack) ? run(o) : o);
      wrap(JSON, 'parse', (fn, self, args) => go(Reflect.apply(fn, self, args)));
      wrap(Response.prototype, 'json', (fn, self, args) => Reflect.apply(fn, self, args).then(go));
    },
    'json-prune-fetch-response'(paths, needed, ...extra) {
      const run = pruner(paths, needed), what = options(extra).propsToMatch, ok = what ? requestMatcher(what) : () => true;
      wrap(window, 'fetch', (fn, self, args) => {
        const answer = Reflect.apply(fn, self, args);
        if (!ok(fetchInfo(args))) return answer;
        return answer.then((r) => r.clone().json().then((o) => {
          const changed = new Response(JSON.stringify(run(o)), { status: r.status, statusText: r.statusText, headers: r.headers });
          Object.defineProperties(changed, { url: { value: r.url }, type: { value: r.type } });
          return changed;
        }).catch(() => r));
      });
    },
    'json-prune-xhr-response'(paths, needed, ...extra) {
      const run = pruner(paths, needed), what = options(extra).propsToMatch, ok = what ? requestMatcher(what) : () => true, watched = new WeakSet();
      wrap(XMLHttpRequest.prototype, 'open', (fn, self, args) => {
        if (ok({ method: args[0], url: String(args[1]) })) watched.add(self); else watched.delete(self);
        return Reflect.apply(fn, self, args);
      });
      for (const name of ['response', 'responseText']) {
        const old = Object.getOwnPropertyDescriptor(XMLHttpRequest.prototype, name);
        Object.defineProperty(XMLHttpRequest.prototype, name, {
          ...old,
          get() {
            const v = old.get.call(this);
            if (this.readyState !== 4 || !watched.has(this)) return v;
            if (typeof v !== 'string') return run(v);
            try { return JSON.stringify(run(JSON.parse(v))); } catch { return v; }
          },
        });
      }
    },
    'noeval-if'(needle) { const ok = matcher(needle); wrap(window, 'eval', (fn, self, args) => (needle && ok(String(args[0])) ? undefined : Reflect.apply(fn, self, args))); },
    noeval() { wrap(window, 'eval', noop); },
    'set-local-storage-item': (k, v) => store(localStorage, k, v),
    'set-session-storage-item': (k, v) => store(sessionStorage, k, v),
    'trusted-set-local-storage-item': (k, v) => store(localStorage, k, v, true),
    'trusted-set-session-storage-item': (k, v) => store(sessionStorage, k, v, true),
    'set-cookie': (name, value, path) => cookie(name, value, path),
    'trusted-set-cookie': (name, value, age, path) => cookie(name, value, path, true, age),
    'remove-cookie'(needle) {
      const re = pattern(needle);
      const run = () => {
        for (const pair of document.cookie.split(';')) {
          const name = pair.split('=')[0].trim();
          if (!name || !re.test(name)) continue;
          const parts = location.hostname.split('.');
          for (const domain of ['', ...parts.slice(0, -1).map((_, i) => '; domain=.' + parts.slice(i).join('.'))]) {
            document.cookie = `${name}=; max-age=0; path=/${domain}`;
          }
        }
      };
      run();
      addEventListener('beforeunload', run);
    },
    'remove-attr'(names, selector, when = '') {
      const list = names.split(/\s*\|\s*/);
      whenReady(() => each(selector || list.map((n) => `[${n}]`).join(), (el) => list.forEach((n) => el.removeAttribute(n))), !/complete/.test(when));
    },
    'remove-class'(names, selector, when = '') {
      const list = names.split(/\s*\|\s*/);
      whenReady(() => each(selector || list.map((n) => '.' + CSS.escape(n)).join(), (el) => el.classList.remove(...list)), !/complete/.test(when));
    },
    'set-attr'(selector, name, value = '') {
      if (/^on|^srcdoc$/i.test(name) || !/^(?:|true|false|\d{1,5}|\[[\w-]+\])$/.test(value)) return;
      whenReady(() => each(selector, (el) => { const v = value[0] === '[' ? el.getAttribute(value.slice(1, -1)) : value; if (v !== null && el.getAttribute(name) !== v) el.setAttribute(name, v); }));
    },
    'href-sanitizer'(selector, from = 'text') {
      const read = from[0] === '?' && !from.includes(' ') ? (a) => new URL(a.href).searchParams.get(from.slice(1))
        : /^\[[\w-]+\]$/.test(from) ? (a) => a.getAttribute(from.slice(1, -1)) : from === 'text' ? (a) => a.textContent.trim() : null;
      if (!read) return;
      whenReady(() => each(selector, (a) => { try { const u = new URL(read(a)); if (u.protocol === 'https:' && a.href !== u.href) a.href = u.href; } catch { /* no address there */ } }));
    },
    nowebrtc() {
      for (const name of ['RTCPeerConnection', 'webkitRTCPeerConnection']) {
        if (!window[name]) continue;
        const Fake = function () {};
        Object.assign(Fake.prototype, { close: noop, createDataChannel: noop, createOffer: () => new Promise(noop), setRemoteDescription: noop, addEventListener: noop, toString: () => '[object RTCPeerConnection]' });
        window[name] = Fake;
      }
    },
    'popads-dummy'() { for (const name of ['PopAds', 'popns']) { delete window[name]; Object.defineProperty(window, name, { value: {} }); } },
    'popads.net'() { for (const name of ['PopAds', 'popns']) S['abort-on-property-write'](name); },
    nofab() {
      const Fab = function () { const run = (f) => { if (typeof f === 'function') setTimeout(f, 1); return this; }; Object.assign(this, { check: () => true, clearEvent: noop, emitEvent: noop, setOption: noop, options: {}, onDetected: () => this, onNotDetected: run, on: (hit, f) => (hit ? this : run(f)) }); };
      for (const name of ['FuckAdBlock', 'BlockAdBlock', 'SniffAdBlock']) Object.defineProperty(window, name, { value: Fab });
      for (const name of ['fuckAdBlock', 'blockAdBlock', 'sniffAdBlock']) Object.defineProperty(window, name, { value: new Fab() });
    },
    'trusted-suppress-native-method'(path, signature = '', how = 'abort', stack = '') {
      const [owner, name] = resolve(path);
      const args_ = signature.split(/\s*\|\s*/).map((p) => (p === '' ? null : pattern(p.replace(/^(["'])(.*)\1$/, '$2')))), from = pattern(stack);
      wrap(owner, name, (fn, self, args) => {
        const hit = args_.length <= Math.max(1, args.length) && args_.every((re, i) => !re || re.test(typeof args[i] === 'object' && args[i] ? source(args[i]) : String(args[i])));
        if (!hit || (stack && !from.test(new Error().stack))) return Reflect.apply(fn, self, args);
        if (how === 'prevent') return undefined;
        return stop();
      });
    },
    'trusted-prevent-dom-bypass'(path, prop) {
      const [owner, name] = resolve(path);
      wrap(owner, name, (fn, self, args) => {
        const frames = args.filter((a) => a instanceof HTMLElement);
        const result = Reflect.apply(fn, self, args);
        for (const el of frames) {
          try {
            if (String(el.contentWindow) !== '[object Window]' || !/^(about:blank)?$/.test(el.getAttribute('src') ?? '')) continue;
            if (prop) { const [o, n] = resolve(prop); let w = el.contentWindow; for (const p of prop.split('.').slice(0, -1)) w = w[p]; w[n] = o[n]; }
            else Object.defineProperty(el, 'contentWindow', { value: window });
          } catch { /* another site */ }
        }
        return result;
      });
    },
  };

  // ---------- Run the rules of this site ----------

  const parts = location.hostname.split('.'), keys = [];
  for (let i = 0; i < parts.length; i++) {
    const s = parts.slice(i);
    keys.push(s.join('.'));
    if (s.length > 1) keys.push(s.slice(0, -1).join('.') + '.*');
    if (s.length > 2) keys.push(s.slice(0, -2).join('.') + '.*');
  }
  const own = (map) => keys.flatMap((k) => (Object.hasOwn(map, k) ? map[k] : []));
  const never = new Set(own(EXCEPT));
  if (never.has(-1)) return;
  for (const i of new Set(own(HOSTS))) {
    if (never.has(i)) continue;
    const [name, ...args] = RULES[i];
    try { S[name](...args); } catch { /* the other rules still work */ }
  }
})();
