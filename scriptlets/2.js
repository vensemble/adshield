// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["prevent-fetch","adsbygoogle"],
    ["noeval"],
    ["abort-on-property-read","__eiPb"],
    ["prevent-setTimeout","show"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["nowebrtc"],
    ["abort-on-property-read","LieDetector"],
    ["prevent-addEventListener","load","PopSettings"],
    ["abort-on-property-read","ExoLoader.serve"],
    ["abort-on-property-write","Fingerprint2"],
    ["prevent-xhr","request=adb"],
    ["prevent-xhr","doubleclick"],
    ["abort-on-property-read","open"],
    ["prevent-addEventListener","load","onload"],
    ["abort-current-script","setTimeout","admc"],
    ["prevent-window-open"],
    ["prevent-xhr","googlesyndication"],
    ["abort-on-property-read","Adcash"],
    ["abort-on-property-read","ExoLoader"],
    ["abort-on-property-read","loadTool"],
    ["nano-setInterval-booster"],
    ["set-constant","blurred","false"],
    ["abort-on-property-read","decodeURI"],
    ["set-constant","page_params.holiday_promo","true"],
    ["abort-on-property-write","ads_priv"],
    ["abort-on-property-read","adBlockDetected"],
    ["abort-current-script","ExoLoader"],
    ["remove-node-text","script","window.open"],
    ["abort-on-stack-trace","navigator.userAgent","pushiserve"],
    ["prevent-addEventListener","load","creativeLoaded-"],
    ["prevent-requestAnimationFrame","exoframe"],
    ["prevent-addEventListener","/^load[A-Za-z]{12,}/"],
    ["abort-on-stack-trace","document.createElement","rollexzone"],
    ["prevent-setTimeout","tick","1000"],
    ["set-constant","registerLazyExo","noopFunc"],
    ["set-constant","globalThis","null"],
    ["abort-on-property-read","NREUM"],
    ["set-constant","adblock","false"],
    ["abort-current-script","atob","decodeURIComponent"],
    ["abort-on-property-read","ExoLoader.addZone"],
    ["nano-setInterval-booster","clearInterval"],
    ["abort-on-property-read","exoJsPop101"],
    ["abort-on-property-write","ExoLoader"],
    ["abort-on-property-read","rmVideoPlay"],
    ["abort-current-script","document.querySelectorAll","popMagic"],
    ["abort-on-property-read","AdservingModule"],
    ["abort-on-property-read","__Y"],
    ["abort-on-property-read","__ads"],
    ["prevent-setTimeout","document.querySelectorAll","1000"],
    ["abort-current-script","btoa","BOOTLOADER_LOADED"],
    ["abort-on-property-write","smrtSB"],
    ["prevent-window-open","_blank"],
    ["set-constant","puShown","true"],
    ["prevent-fetch","googlesyndication"],
    ["abort-on-property-write","adBlockDetected"],
    ["prevent-addEventListener","DOMContentLoaded","adlinkfly"],
    ["abort-on-property-read","registerSlideshowAd"],
    ["prevent-setTimeout","debugger"],
    ["abort-on-property-read","mm"],
    ["prevent-fetch","method:HEAD"],
    ["abort-on-property-read","S9tt"],
    ["abort-on-property-write","popUpUrl"],
    ["abort-current-script","Object.defineProperty","trafficjunky"],
    ["abort-on-property-read","Aloader.serve"],
    ["set-constant","adsBlocked","false"],
    ["prevent-xhr","/googlesyndication|outbrain/"],
    ["abort-on-property-write","adsBlocked"],
    ["prevent-setTimeout","_0x"],
    ["set-constant","CnnXt.Event.fire","noopFunc"],
    ["prevent-setTimeout","adblock"],
    ["abort-on-property-write","I833"],
    ["json-prune","urls","urls.0"],
    ["prevent-setTimeout","location.href"],
    ["set-constant","ads","true"],
    ["abort-current-script","eval","replace"],
    ["prevent-addEventListener","","midRoll"],
    ["prevent-setTimeout","adBlocked"],
    ["abort-current-script","document.createElement","onerror"],
    ["abort-current-script","crakPopInParams"],
    ["abort-current-script","onload","onclick"],
    ["abort-on-property-read","console.log"],
    ["set-constant","flashvars.protect_block"],
    ["abort-on-property-write","checkAds"],
    ["abort-current-script","$","#pageWrapper"],
    ["abort-current-script","document.getElementById","alert"],
    ["prevent-fetch","ads"],
    ["remove-node-text","script","FingerprintJS"],
    ["prevent-setTimeout","innerHTML"],
    ["abort-on-property-read","adblockblock"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["set-constant","flashvars.popunder_url"],
    ["set-constant","is_adblocked","false"],
    ["prevent-addEventListener","click","_blank"],
    ["abort-current-script","document.documentElement","break;case $."],
    ["abort-current-script","document.oncontextmenu"],
    ["abort-current-script","document.onmousedown"],
    ["abort-current-script","document.onkeydown"],
    ["prevent-window-open","!atomtt"],
    ["set-constant","nlf.custom.userCapabilities","false"],
    ["set-constant","LoadThisScript","true"],
    ["abort-on-property-read","alert"],
    ["abort-on-property-read","aclib"],
    ["abort-on-property-read","sc_adv_out"],
    ["noeval-if","ads"],
    ["abort-current-script","Date","='\\x"],
    ["abort-current-script","document.head.appendChild","='\\x"],
    ["abort-on-property-read","scriptwz_url"],
    ["abort-current-script","document.getElementsByTagName","appendChild"],
    ["abort-on-property-read","adsBlocked"],
    ["abort-current-script","loadTool","popping"],
    ["set-constant","canRunAds","true"],
    ["abort-on-property-write","showModal"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["abort-current-script","jQuery","adblock"],
    ["abort-current-script","jQuery","ai_adb"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["replace-node-text","script","/'globalConfig':.*?\",\\s};var exportz/s","};var exportz"],
    ["set-constant","foundation.adPlayer.bitmovin","{}"],
    ["json-prune","adReinsertion"],
    ["set-constant","Object.prototype.adReinsertion.homad.enabled","false"],
    ["prevent-addEventListener","timeupdate"],
    ["prevent-addEventListener","load","undefined"],
    ["abort-current-script","document.createElement","adblock"],
    ["prevent-setInterval","iframe"],
    ["prevent-xhr","adsbygoogle"],
    ["prevent-addEventListener","","show"],
    ["abort-current-script","addEventListener","google_ad_client"],
    ["set-constant","better_ads_adblock","1"],
    ["abort-on-stack-trace","encodeURIComponent","inlineScript"],
    ["prevent-setTimeout","showModal"],
    ["prevent-setTimeout","offsetHeight"],
    ["abort-on-property-write","__aaZoneid"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["prevent-fetch","doubleclick"],
    ["prevent-setTimeout","getComputedStyle"],
    ["noeval-if","blocker"],
    ["remove-node-text","script","insertAdjacentHTML"],
    ["remove-node-text","script","adb"],
    ["prevent-setTimeout","fuckadb"],
    ["abort-on-property-write","auto_safelink"],
    ["prevent-setTimeout","magnificPopup"],
    ["prevent-addEventListener","DOMContentLoaded","daadb_get_data_fetch"],
    ["prevent-setTimeout","akadb"],
    ["remove-node-text","script","liedetector"],
    ["remove-node-text","script","closeAd"],
    ["abort-on-property-read","adConfig"],
    ["set-constant","rabLimit","-1"],
    ["abort-current-script","document.querySelector","adblock"],
    ["nano-setInterval-booster","show_download_links"],
    ["set-constant","document.hasFocus","trueFunc"],
    ["prevent-addEventListener","click","alink"],
    ["set-constant","flashvars.video_click_url"],
    ["abort-current-script","Swal.fire"],
    ["prevent-setTimeout","prompt","1000"],
    ["nano-setTimeout-booster","-1","*","0.001"],
    ["set-constant","AddAdsV2I.addBlock","false"],
    ["abort-current-script","$","popCookie"],
    ["set-constant","history.pushState","noopFunc"],
    ["set-cookie","show_only_once_per_day","1"],
    ["set-cookie","show_only_once_per_day2","1"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["remove-node-text","script","/detectedAdblock|DevTools/"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["remove-node-text","script","/popMagic|pop1stp/"],
    ["prevent-fetch","/googlesyndication|googletagservices/"],
    ["set-constant","DisableDevtool","noopFunc"],
    ["prevent-setTimeout","readyWait"],
    ["remove-node-text","script","location"],
    ["remove-node-text","script","popundersPerIP"],
    ["nano-setTimeout-booster","download","1000","0.001"],
    ["remove-node-text","script","break;case"],
    ["abort-on-stack-trace","document.getElementById","adsBlocked"],
    ["replace-node-text","script","/window.open.*;/"],
    ["json-prune-fetch-response","itemList.[-].ad_info.ad_id","","propsToMatch","url:api/recommend/item_list/"],
    ["abort-on-property-read","popurl"],
    ["remove-node-text","script","=\");"],
    ["remove-node-text","script","/adserverDomain|\\);break;case /"],
    ["set-constant","HTMLScriptElement.prototype.onerror","undefined"],
    ["prevent-setInterval","pop"],
    ["nano-setTimeout-booster","","10000","0.001"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["remove-node-text","script","{delete window["],
    ["replace-node-text","script","/\\$\\(['\"]\\.play-overlay['\"]\\)\\.click.+/s","document.getElementById(\"mainvideo\").src=srclink;player.currentTrack=0;})})","condition","srclink"],
    ["set-constant","jwDefaults.advertising","{}"],
    ["prevent-addEventListener","DOMContentLoaded","history.pushState"],
    ["set-constant","isAdblock","false"],
    ["remove-attr","onclick","button[id][onclick*=\".html\"]"],
    ["remove-node-text","script","localStorage.setItem"],
    ["set-constant","adsSlotRenderEndSeen","true"],
    ["prevent-fetch","/doubleclick|google-analytics/"],
    ["remove-node-text","script","/delete window|popundersPerIP|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],
    ["prevent-window-open","!/^\\/|_self|alexsports|nativesurge/"],
    ["abort-current-script","$","blockThisUrl"],
    ["replace-node-text","script","window.location.replace(urlRandom);"],
    ["json-prune-fetch-response","*","*.aurl","propsToMatch","/cs?id="],
    ["prevent-window-open","/^ [-\\d]/"],
    ["nano-setTimeout-booster","()=>j(e=>e-1)","*"],
    ["prevent-setTimeout","start"],
    ["remove-node-text","script","detectAdBlock"],
    ["prevent-setTimeout","sub"],
    ["noeval-if","/adblock/i"],
    ["prevent-setTimeout","testAd"],
    ["remove-node-text","script","isWindows"],
    ["abort-current-script","document.addEventListener","promos"],
    ["remove-node-text","script","offsetHeight"],
    ["remove-node-text","script","document.body.innerHTML"],
    ["prevent-window-open","/\\/4\\//"],
    ["abort-current-script","setInterval","window.open"],
    ["remove-node-text","script","\\x"],
    ["prevent-setTimeout","adsbytrafficjunkycontext"],
    ["prevent-window-open","ads"],
    ["set-constant","abp1","1"],
    ["prevent-setTimeout","ad_blocker_detector"],
    ["remove-node-text","script","window.location"],
    ["prevent-xhr","ad-ipd"],
    ["prevent-xhr","smartclip"],
    ["prevent-fetch","pub.network"],
    ["nano-setTimeout-booster","resumeGame","5000","0.001"],
    ["abort-on-property-write","__tcfapi"],
    ["set-constant","ezRewardedAds.requestAndShow","noopFunc"],
    ["nano-setTimeout-booster","timeout","*","0.02"],
    ["set-constant","__ahaEzoicLoaderError","false"],
    ["set-constant","__ahaEzoicInjectedAt","0"],
    ["nano-setInterval-booster",".value--","1000","0.001"],
    ["remove-node-text","script","_buildOverlay"],
    ["prevent-requestAnimationFrame","()=>e()"],
    ["prevent-fetch","client=ca-pub-"],
    ["prevent-fetch","adsbygoogle.js"],
    ["set-local-storage-item","scxNewsHits","$remove$"],
    ["replace-node-text","script","/\\bwindow.dataLayer =/","{let c=()=>self.KalturaPlayer?.setup&&self.invokeVideoPlayer?.call?self.invokeVideoPlayer(self.adTagUrlValue||''):setTimeout(c,150);setTimeout(c,150)}window.dataLayer ="],
    ["abort-current-script","Math.random","parseInt(localStorage['\\x"],
    ["replace-node-text","script","requestAnimationFrame(function()","/*start*/(()=>{\"use strict\";const t=JSON.parse,e=new TextDecoder,r=/^[a-z][0-9a-z]{7}$/,o=[\"is_promoted\",\"isPromoted\",\"is_third_party_ad\",\"isThirdPartyAd\"];let n=null;const c=XMLHttpRequest.prototype.setRequestHeader;function s(r,o){try{const n=atob(r.replace(/[^-\\w]/g,\"\").replace(/-/g,\"+\").replace(/_/g,\"/\")),c=n.charCodeAt(0)|n.charCodeAt(1)<<8|n.charCodeAt(2)<<16;let s=2166136261;for(let t=0;t<o.length;t++)s=Math.imul(s+o.charCodeAt(t)+1,16777619);s+=Math.imul(c+1,2654435761);let i=3;const a=()=>(s=Math.imul(s,1664525)+1013904223,n.charCodeAt(i++)-(s>>>24)&255),l=a()|a()<<8|a()<<16;if(!(l>1)||6+l>n.length)return null;const u=new Uint8Array(l);for(let t=0;t<l;t++)u[t]=a();return t(e.decode(u))}catch{return null}}XMLHttpRequest.prototype.setRequestHeader=function(t,e){return\"x-pinterest-rk\"===String(t).toLowerCase()&&(n=e),c.call(this,t,e)};const i=t=>o.some((e=>!0===t[e]));function a(t,e){if(!t||\"object\"!=typeof t||Array.isArray(t))return!1;if(i(t))return!0;for(const[o,n]of Object.entries(t))if(\"string\"==typeof n&&r.test(o))for(const t of e){const e=s(n,t);if(e)return i(e)}return!1}function l(t,e){if(!t||\"object\"!=typeof t)return 0;let r=0;if(Array.isArray(t))for(let o=t.length-1;o>=0;o--)a(t[o],e)?(t.splice(o,1),r++):r+=l(t[o],e);else for(const o of Object.values(t))r+=l(o,e);return r}JSON.parse=function(e,r){const o=t.call(this,e,r);try{if(\"string\"==typeof e&&e.includes('\"pin\"')){n=o?.client_context?.app_version||n;const t=Array.from(document.scripts,(t=>t.nonce));l(o,[...new Set([n,...t])].filter(Boolean).map((t=>`${t}:adFieldsPack`)))}}catch(t){}return o}})();document.currentScript.textContent=document.currentScript.textContent.replace(/\\/\\*start\\*\\/(.*)\\/\\*end\\*\\//,\"\");/*end*/requestAnimationFrame(function()","sedCount","1"],
    ["nano-setTimeout-booster","t++","500"],
    ["set-constant","ga","noopFunc"],
    ["set-constant","DTM.trackAsyncPV","noopFunc"],
    ["prevent-fetch","url:ipapi.co"],
    ["set-constant","jad","undefined"],
    ["set-constant","Sentry","{}"],
    ["set-constant","Sentry.init","noopFunc"],
    ["set-constant","optimizelyDatafile","{}"],
    ["set-constant","optimizelyDatafile.featureFlags","[]"],
    ["set-constant","fingerprint","{}"],
    ["set-constant","get_fingerprint","noopFunc"],
    ["nano-setTimeout-booster","adConfig","*","0.001"],
    ["set-constant","adobe","{}"],
    ["set-constant","Osano","{}"],
    ["set-constant","Osano.cm","{}"],
    ["set-constant","Osano.cm.addEventListener","noopFunc"],
    ["set-constant","Osano.cm.removeEventListener","noopFunc"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["href-sanitizer","a[href^=\"https://drivevideo.xyz/link?link=http\"]","?link"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"u=http\"]:is([href*=\".com/c/\"],[href*=\".io/c/\"],[href*=\".net/c/\"],[href*=\"?subId1=\"],[href^=\"https://affportal.bhphoto.com/dl/redventures/?\"])","?u"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"url=http\"]:is([href^=\"https://cc.\"][href*=\".com/v1/otc/\"],[href^=\"https://go.skimresources.com\"],[href^=\"https://go.redirectingat.com\"],[href^=\"https://invol.co/aff_m?\"],[href^=\"https://shop-links.co/link\"],[href^=\"https://track.effiliation.com/servlet/effi.redir?\"],[href^=\"https://atmedia.link/product?url=http\"],[href^=\"https://track.flexlinks\"],[href^=\"https://www.\"][href*=\".com/t/\"],[href*=\".prsm1.com/r?\"],[href*=\".com/click-\"],[href*=\".net/click-\"],a[href*=\".com/t/t?a=\"],[href*=\".com/a.ashx?\"],a[href*=\".dk/t/t?a=\"])","?url"],
    ["href-sanitizer","body a[href^=\"/ExternalLinkRedirect?\"][href*=\"url=http\"]","?url"],
    ["remove-cookie","/^(_pc|cX_)/","when","scroll keydown"],
    ["remove-cookie","gtagSessionId"],
    ["remove-cookie","/ph_phc|remark_lead/","when","scroll keydown"],
    ["set-local-storage-item","remark_lead","$remove$"],
    ["set-session-storage-item","/^ph_phc/","$remove$"],
    ["trusted-set-cookie","fw_se","","0","","domain",".hpplus.jp"],
    ["trusted-set-cookie","fw_uid","","0","","domain",".hpplus.jp"],
    ["set-local-storage-item","/^fw_/","$remove$"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["set-constant","AppLogBridge.hasStarted","trueFunc"],
    ["set-constant","AppLogBridge.onEventV3","noopFunc"],
    ["set-constant","AppLogBridge.profileSet","noopFunc"],
    ["set-constant","AppLogBridge.profileSetOnce","noopFunc"],
    ["set-constant","AppLogBridge.profileIncrement","noopFunc"],
    ["set-constant","AppLogBridge.profileUnset","noopFunc"],
    ["set-constant","AppLogBridge.profileAppend","noopFunc"],
    ["set-local-storage-item","/__tea_cache_events_.*/","$remove$"],
  ];
  const HOSTS = {"0vg9r.com":[15,172],"101soundboards.com":[53,185],"1337x.*":[5,72],"1337x.fyi":[199],"1337x.pro":[199],"1pack1goal.com":[116],"2024tv.ru":[176],"abcya.com":[223,238],"account.bhvr.com":[251,252,253,254],"actionviewphotography.com":[44],"acusports.com":[116],"adslink.pw":[167,168,169,170,171],"adsrt.*":[9,15,21,38,43],"afly.pro":[104],"aha-music.com":[224,225,226,227,228,229],"animefire.info":[168],"animefire.io":[211],"animefire.plus":[53],"apetube.asia":[89,90],"apkhihe.com":[149],"aryplus.tv":[59],"as.com":[53,240],"asiansex.*":[89,90],"atomohd.*":[14,98],"autopareri.com":[114],"batchkun.com":[140],"beta.plus.rtl.de":[220],"bezpolitickekorektnosti.cz":[103],"bigdickwishes.com":[1,63],"bilan.ch":[4],"blogtruyenmoi.com":[151],"bombshellbling.com":[49],"brigitte.de":[118],"business-standard.com":[37,134,198],"byseqekaho.com":[15,168,172],"camgirlfap.com":[77],"camporn.tube":[78,79],"camwhorespy.com":[15,78,79,80],"cartoonstvonline.com":[133],"cdn.4animo.xyz":[230],"cheatcloud.cc":[40],"cinetrafic.fr":[255,256,257,258,259,260],"claimlite.club":[67,136],"coatingsworld.com":[83],"commande.rhinov.pro":[243,244],"computerbild.de":[265],"creativebusybee.com":[82],"criptologico.com":[143],"cuevana3.*":[22,60,61],"cumlouder.com":[42],"daily-times.com":[4],"dailypress.com":[273],"daozoid.com":[177],"darntough.com":[267,268,269],"decorisi.com":[153],"destyy.com":[35,36],"donanimhaber.com":[264],"down.dataaps.com":[27],"downloadsoft.net":[123,128],"elixx.*":[6,45,70,71],"embedstreams.me":[17],"epe.es":[205],"etonline.com":[4,111],"etownbluejays.com":[116],"exego.app":[21,150],"fairforexbrokers.com":[54],"faucetbravo.fun":[109],"faucetcaptcha.co.in":[74],"filecrypt.*":[187,191,192,193],"filesq.net":[51],"filmi7.net":[177,178],"fivemdev.org":[53],"flixindia.xyz":[219],"fooxybabes.com":[19],"fotografareindigitale.com":[115],"freedownload.flash-files.com":[173],"gamcore.com":[15,52],"gameplayneo.com":[249],"gamersdiscussionhub.com":[141],"gayforfans.com":[27],"gculopes.com":[116],"gdflix.*":[190],"geiriadur.ac.uk":[247,248],"gloswielkopolski.pl":[126],"gmx.*":[121],"goblueraiders.com":[116],"goislander.com":[116],"gomarquette.com":[116],"govtportal.org":[85],"gozips.com":[116],"gry-online.pl":[242],"guessthe.game":[222],"handelsblatt.com":[10],"heatworld.com":[4],"hentaicovid.org":[0],"historyofroyalwomen.com":[142],"hormuz.data-tracking.net":[131],"hpplus.jp":[270,271,272],"hyperosthemes.org":[0],"idlelivelink.*":[20],"idlixku.com":[135,202,203],"ilgazzettino.it":[189],"imagefap.com":[157,158,159,160],"infidrive.net":[16,155],"inhabitat.com":[56],"iwatchfriendsonline.net":[144],"j-cast.com":[255,256,257,258,259,260],"j91.asia":[139],"javsek.net":[184],"joemonster.org":[255,256,257,258,259,260],"jovemnerd.com.br":[145],"kickass-anime.*":[212,213],"kijolariat.net":[255,256,257,258,259,260],"km77.com":[255,256,257,258,259,260],"komikcast.*":[12,13],"kurashinista.jp":[255,256,257,258,259,260],"la7.it":[11],"latribunadelpaisvasco.com":[1,54],"lavoixdux.com":[92],"lecourrier-du-soir.com":[124],"lehighsports.com":[116],"lemonsqueezyhome.com":[2],"letmewatchthis.*":[5],"lifehacker.com":[239,266],"lifehacker.jp":[255,256,257,258,259,260],"link.3dmili.com":[21],"live-tv-channels.org":[25,76],"longbeachstate.com":[116],"luxmovies.*":[15],"m4ufree.*":[5,57,58],"mangarawjp.*":[132],"mangaread.org":[209],"mediafire.com":[7],"mega.nz":[200],"megapastes.com":[55],"meteolive.it":[125],"milanreports.com":[104],"mobile.de":[245,246],"modescanlator.net":[53],"modocine.com":[210],"modsbase.com":[5],"monkeyanimalporn.com":[89,90],"mountaineast.org":[116],"msumavericks.com":[116],"muleriderathletics.com":[116],"myhindigk.com":[104],"mypornstarbook.net":[8],"myradioonline.pl":[156],"mysexybabes.com":[19,39],"myvidmate.*":[38],"nakedbabes.club":[19,39,110],"narviks.nl":[138],"neodrive.xyz":[86],"ngin-mobility.com":[4],"nibelungen-kurier.de":[99],"nikke.win":[195],"ninguno.cc":[102,196,197],"nudecelebforum.com":[1,47,48],"nurparatodos.com.ar":[130],"nyharborwebcam.com":[87],"octavestreaming.com":[231],"okulsoru.com":[127],"old-young.vip":[204],"olympustaff.com":[206,207],"onlinesudoku.games":[73],"onmovies.*":[9],"ovcdigitalnetwork.com":[116],"ovid.*":[5,9,50],"palapanews.com":[54],"pcgamingwiki.com":[262,263],"perfectgirls.*":[1,24,26],"pervclips.com":[22],"phys.org":[234],"pianetamountainbike.it":[100],"picrew.me":[255,256,257,258,259,260],"pinterest.com":[237],"play.starsites.fun":[53],"player.buffed.de":[117],"plus.rtl.de":[119,221],"pngs.gg":[125],"pocket-lint.com":[53,186],"pornahegao.xyz":[113],"pornhub.*":[23,62,214,215,216,217],"pornwish.org":[261],"powforums.com":[15,16,64],"prepared-housewives.com":[2,105,106],"prime4you.de":[218],"programmiedovetrovarli.it":[129],"pussyspace.*":[12],"pussyspace.com":[28,29,30,31,32,33,34],"pussyspace.net":[28,29,30,31,32,33,34],"puzzleship.com":[232,233],"rateyourmusic.com":[194],"richmondspiders.com":[116],"root-top.com":[88],"rtl.de":[120],"russian18.vip":[204],"savingadvice.com":[2,105,106],"schooltravelorganiser.com":[69],"sctoon.net":[101],"seazon.fr":[241],"serieslandia.com":[107],"sidearmsocial.com":[116],"smiechawatv.pl":[15],"sportsurge.net":[17,94,182],"stevivor.com":[2,105,106],"strefaagro.pl":[126],"superanimes.in":[168],"sussytoons.*":[134],"svethardware.cz":[147],"sxmislandcam.com":[87],"tanfacil.net":[95,96,97],"techbloat.com":[208],"teenhost.net":[89,90],"tempinbox.xyz":[137],"terrylove.com":[154],"the-crossword-solver.com":[255,256,257,258,259,260],"thecrazytourist.com":[108],"thefreebieguy.com":[255,256,257,258,259,260],"thelanb.com":[122],"thereporter.com":[68,273],"tiktok.com":[274,275,276,277,278,279,280,281],"timesherald.com":[273],"tradingref.com":[59,183],"trentonian.com":[68,273],"trueachievements.com":[183],"tubedupe.com":[18,75],"tudongnghia.com":[148],"tv0800.com":[133],"txori.com":[69],"tyda.se":[255,256,257,258,259,260],"typinggames.zone":[84],"tz7z9z0h.com":[201,236],"ucptt.com":[15],"url.gem-flash.com":[20],"usersdrive.com":[51,93,180,181],"vidhidevip.com":[46],"vintagetube.*":[89,90],"visible.com":[250],"visualnewshub.com":[17,102,174],"voltupload.com":[175],"watchadsontape.com":[188],"webcreator-journal.com":[135],"winit.heatworld.com":[112],"worldhistory.org":[255,256,257,258,259,260],"worldofiptv.com":[3],"www.tiktok.com":[179],"x1337x.*":[5,72],"xasiat.com":[8,41],"xhamster.*":[161,162,163,164,165,166],"xhamster11.*":[161,162,163,164,165,166],"xhamsterporno.mx":[161,162,163,164,165,166],"xhvictory.com":[161,162,163,164,165,166],"xhwebsite5.com":[161,162,163,164,165,166],"xhwide5.com":[161,162,163,164,165,166],"xmateur.com":[81,91,146,152],"yomi.to":[15],"zeenewsodia.com":[235],"zigforums.com":[65,66],"zoro.*":[15]};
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
