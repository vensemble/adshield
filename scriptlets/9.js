// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["set-constant","ytInitialPlayerResponse.playerAds","undefined"],
    ["set-constant","ytInitialPlayerResponse.adPlacements","undefined"],
    ["set-constant","playerResponse.adPlacements","undefined"],
    ["prevent-fetch","adsbygoogle"],
    ["noeval"],
    ["abort-on-property-read","__eiPb"],
    ["prevent-setTimeout","adb"],
    ["prevent-setTimeout","show"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["nowebrtc"],
    ["abort-on-property-read","LieDetector"],
    ["abort-on-property-read","ExoLoader.serve"],
    ["abort-on-property-write","Fingerprint2"],
    ["prevent-xhr","doubleclick"],
    ["abort-on-property-read","open"],
    ["prevent-addEventListener","load","onload"],
    ["abort-on-property-read","ga.length"],
    ["prevent-window-open"],
    ["nofab"],
    ["abort-current-script","$","window.open"],
    ["abort-on-property-read","SBMGlobal.run.gramCallback"],
    ["prevent-addEventListener","load","(!i)"],
    ["prevent-xhr","googlesyndication"],
    ["abort-on-property-read","Adcash"],
    ["remove-node-text","script","/adbl/i"],
    ["abort-current-script","String.fromCharCode","shift"],
    ["abort-on-property-read","loadTool"],
    ["remove-attr","onclick"],
    ["nano-setInterval-booster"],
    ["set-constant","blurred","false"],
    ["abort-on-property-read","decodeURI"],
    ["abort-on-property-read","doOpen"],
    ["set-constant","flashvars.adv_pre_src"],
    ["set-constant","page_params.holiday_promo","true"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["abort-on-property-read","adBlockDetected"],
    ["nano-setTimeout-booster"],
    ["abort-on-property-read","AaDetector"],
    ["nano-setInterval-booster","stop()"],
    ["set-constant","VikiPlayer.prototype.pingAbFactor","noopFunc"],
    ["set-constant","player.options.disableAds","true"],
    ["abort-current-script","document.createElement","script"],
    ["set-constant","flashvars.adv_pre_vast"],
    ["set-constant","__ads","true"],
    ["abort-current-script","jQuery","ready"],
    ["prevent-setTimeout","checkPub","6000"],
    ["abort-on-property-read","ExoLoader.addZone"],
    ["set-constant","isAdBlockActive","false"],
    ["abort-on-property-read","exoJsPop101"],
    ["prevent-setTimeout","nextFunction","250"],
    ["prevent-addEventListener","click","preventDefault"],
    ["abort-current-script","btoa","BOOTLOADER_LOADED"],
    ["prevent-window-open","_blank"],
    ["prevent-addEventListener","load","hblocked"],
    ["abort-current-script","$","AdBlockUtil"],
    ["set-constant","showAds","true"],
    ["prevent-fetch","googlesyndication"],
    ["prevent-addEventListener","","/adbl/i"],
    ["prevent-setTimeout","/adbl/i"],
    ["prevent-addEventListener","error","","elements","[src]"],
    ["abort-on-property-write","adBlockDetected"],
    ["prevent-addEventListener","DOMContentLoaded","adlinkfly"],
    ["prevent-setTimeout","innerText","2000"],
    ["prevent-window-open","","10"],
    ["abort-current-script","JSON.parse","atob"],
    ["abort-on-property-write","$getWin"],
    ["prevent-addEventListener","/^(?:click|mousedown)$/","_0x"],
    ["abort-current-script","readCookieDelit"],
    ["abort-current-script","onload"],
    ["abort-on-property-read","app_vars.force_disable_adblock"],
    ["abort-on-property-write","adsHeight"],
    ["remove-attr","onmousemove","button"],
    ["abort-current-script","$","open"],
    ["prevent-addEventListener","load","adverts-top-container"],
    ["prevent-setTimeout","rbm_block_active","1000"],
    ["prevent-setTimeout","n.trigger","1"],
    ["set-constant","CnnXt.Event.fire","noopFunc"],
    ["prevent-setTimeout","adblock"],
    ["abort-on-property-write","KillAdBlock"],
    ["abort-current-script","eval","replace"],
    ["abort-current-script","setTimeout","iframeTestTimeMS"],
    ["prevent-setInterval","_checkBait"],
    ["abort-on-property-read","isAdEnabled"],
    ["abort-current-script","crakPopInParams"],
    ["set-constant","flashvars.protect_block"],
    ["prevent-addEventListener","load","showModal"],
    ["abort-on-property-read","_wm"],
    ["prevent-setTimeout","showPopup"],
    ["prevent-setTimeout","innerHTML"],
    ["prevent-addEventListener","load","autoRecov"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["set-constant","flashvars.popunder_url"],
    ["set-constant","document.hidden","true"],
    ["prevent-addEventListener","/^(?:click|mousedown)$/","ppu"],
    ["abort-current-script","document.oncontextmenu"],
    ["abort-current-script","document.onmousedown"],
    ["abort-current-script","document.onkeydown"],
    ["prevent-setInterval",".append","1000"],
    ["abort-current-script","jQuery","popunder"],
    ["abort-on-property-read","checkAds"],
    ["prevent-xhr","svonm"],
    ["prevent-setTimeout","/adblock/i"],
    ["prevent-setTimeout","ag_adBlockerDetected"],
    ["abort-on-property-read","adtoniq"],
    ["abort-on-property-read","aclib"],
    ["prevent-addEventListener","load","PrivateMode"],
    ["noeval-if","tmohentai"],
    ["abort-on-property-write","ai_adb_overlay"],
    ["noeval-if","ads"],
    ["prevent-window-open","!api?call=","10","obj"],
    ["json-prune","value.media.ad_breaks"],
    ["prevent-setInterval","onAdVideoStart"],
    ["prevent-addEventListener","","\\"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["abort-on-property-read","b2a"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["set-constant","foundation.adPlayer.bitmovin","{}"],
    ["prevent-setTimeout","r()","0"],
    ["prevent-setInterval","visibility"],
    ["abort-on-property-read","penci_adlbock"],
    ["set-constant","gWkbAdVert","true"],
    ["set-constant","noblock","true"],
    ["prevent-addEventListener","","show"],
    ["prevent-setTimeout","0x"],
    ["abort-current-script","document.querySelectorAll","adConfig"],
    ["prevent-setTimeout","offsetHeight"],
    ["nano-setInterval-booster","counter"],
    ["prevent-setTimeout","Delay"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["abort-on-stack-trace","document.getElementsByTagName","adsBlocked"],
    ["nano-setInterval-booster","consoleLoaded?clearInterval"],
    ["remove-node-text","script","AdBlock"],
    ["prevent-addEventListener","DOMContentLoaded","window.open"],
    ["remove-node-text","script","deblocker"],
    ["remove-node-text","#text","\u95a2\u9023\u52d5\u753b"],
    ["set-constant","empire.pop","undefined"],
    ["set-constant","empire.direct","undefined"],
    ["set-constant","empire.directHideAds","undefined"],
    ["replace-node-text","script","/data: \\[.*\\],/","data: [],","condition","ads_num"],
    ["nano-setTimeout-booster","(!1)","*"],
    ["prevent-xhr","pagead2.googlesyndication.com"],
    ["abort-current-script","RegExp","$"],
    ["set-constant","penci_adlbock.ad_blocker_detector","0"],
    ["abort-on-property-write","counter"],
    ["json-prune","avails"],
    ["noeval-if","UserCustomPop"],
    ["json-prune","playerResponse.adPlacements playerResponse.playerAds adPlacements playerAds"],
    ["abort-current-script","document.addEventListener","AdBlock"],
    ["abort-on-stack-trace","setTimeout","adsBlocked"],
    ["remove-node-text","script","/adblock/i"],
    ["set-constant","flashvars.video_click_url"],
    ["remove-node-text","script","ai_cookie"],
    ["prevent-setTimeout","/data?|hideLayer/"],
    ["prevent-addEventListener","load","abDetectorPro"],
    ["noeval-if","/chp_?ad/"],
    ["remove-node-text","script","AdBlocker"],
    ["prevent-setInterval","banner"],
    ["set-constant","QiyiPlayerProphetData.a.data","{}"],
    ["replace-node-text","script","startTime: '5'","startTime: '0'"],
    ["prevent-fetch","/api/v1/events"],
    ["set-constant","Scribd.Blob.AdBlockerModal","noopFunc"],
    ["json-prune","ads"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["nano-setTimeout-booster","0x","*"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["json-prune-fetch-response","response.ads","","propsToMatch","/streams"],
    ["prevent-setTimeout","getComputedStyle","2000"],
    ["abort-current-script","document.readyState","initializeChecks"],
    ["abort-on-stack-trace","fetch","HTMLDocument"],
    ["abort-on-property-read","showada"],
    ["abort-current-script","jQuery","this"],
    ["set-constant","ifmax","true"],
    ["noeval-if","shift"],
    ["set-constant","nitroAds.abp","true"],
    ["json-prune","PlaybackDetails.[].DaiVod"],
    ["replace-node-text","script","scri12pts && ifra2mes && coo1kies","true"],
    ["replace-node-text","script","(scri12pts && ifra2mes)","(true)"],
    ["remove-node-text","script","Popup"],
    ["replace-node-text","script","var _Hasync","jfun_show_TV();var _Hasync"],
    ["prevent-setTimeout",".clientHeight"],
    ["abort-current-script","WebAssembly","Promise"],
    ["json-prune","ads.[-].ad_id"],
    ["set-constant","adBlockerDetected","false"],
    ["abort-on-property-read","pum_popups"],
    ["prevent-setTimeout","hasAdblock"],
    ["remove-node-text","script","ads_block"],
    ["nano-setTimeout-booster","","","0"],
    ["set-constant","_n_app.popunder","null"],
    ["set-constant","_n_app.options.ads.show_popunders","false"],
    ["replace-node-text","script","popunder","p"],
    ["set-constant","N_BetterJsPop.object","{}"],
    ["abort-current-script","document.createElement","warning"],
    ["set-constant","FOXIZ_MAIN_SCRIPT.siteAccessDetector","noopFunc"],
    ["remove-node-text","script","wpquads_adblocker_check"],
    ["abort-on-stack-trace","document.readyState","drama-online"],
    ["abort-on-stack-trace","document.createElement","Object.init"],
    ["prevent-setTimeout","#ad_blocker_detector"],
    ["abort-on-stack-trace","Array.prototype.includes","adblockTrigger"],
    ["remove-node-text","script","/delete window|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],
    ["prevent-window-open","!/^\\/|_self|alexsports|nativesurge/"],
    ["set-constant","ga","trueFunc"],
    ["remove-node-text","script","remove('hidden')"],
    ["prevent-addEventListener","DOMContentLoaded","document.getElementById"],
    ["prevent-window-open","/^ [-\\d]/"],
    ["prevent-addEventListener","DOMContentLoaded","Popunder"],
    ["replace-node-text","script","window.dataLayer =","(()=>{document.querySelectorAll(`form:has(> input[value$=\".mp3\"])`).forEach(el=>{let url=el.querySelector(\"input\").getAttribute(\"value\");el.setAttribute(\"action\",url)})})();window.dataLayer =","sedCount","1"],
    ["remove-node-text","script","adblock_popup"],
    ["prevent-setTimeout","/createElement|addEventListener|clientHeight/"],
    ["remove-node-text","script",".offsetHeight"],
    ["remove-node-text","script","popLink"],
    ["prevent-addEventListener","","Pop"],
    ["set-constant","flashvars.adv_pre_url"],
    ["remove-node-text","script","window.SCHEDULE.home"],
    ["set-constant","__US_CONFIG__.ads.adblock_measure_enabled","false"],
    ["set-constant","__US_CONFIG__.ads.adblock_wall_enabled","false"],
    ["set-constant","__US_CONFIG__.ads.urls"],
    ["remove-node-text","script","/_0x|'innerHTML'/"],
    ["abort-on-property-read","juicy_tags"],
    ["prevent-addEventListener","load","injectAd"],
    ["json-prune-fetch-response","adsterraSmartLink adsterraSmartLink2","","propsToMatch","/access"],
    ["remove-node-text","script","offsetParent"],
    ["remove-node-text","script","blur"],
    ["prevent-addEventListener","load","ADBLOCK"],
    ["remove-node-text","script",".showModal()"],
    ["json-prune","*.props.videoPlayerAds *.props.postButtonAds"],
    ["remove-node-text","script","/onerror|offsetHeight|no-store/"],
    ["replace-node-text","script","/\"(?:(?:ad_admiral|adblock_paywall)\":[^,}]*|experiment_id\":\"(?:hard_block|adblock_paywall)_[^\"]*\"),?/","","sedCount","1"],
    ["prevent-xhr","/vast.php?"],
    ["prevent-xhr","/click\\.com|preroll|native_render\\.js|acscdn/","length:10001"],
    ["prevent-setTimeout","]();}","500"],
    ["prevent-xhr","162.252.214.4","true"],
    ["prevent-xhr","c.adsco.re"],
    ["prevent-xhr","adsco.re:2087"],
    ["abort-current-script","Math.random","parseInt(localStorage['\\x"],
    ["set-constant","Object.prototype.adService.initialize","noopFunc"],
    ["prevent-xhr","/api/analytics"],
    ["set-constant","DD_RUM.addTiming","noopFunc"],
    ["set-attr",":is(.watch-on-link-logo, li.post) img.ezlazyload[src^=\"data:image\"][data-ezsrc]","src","[data-ezsrc]"],
    ["set-constant","dplus","{}"],
    ["set-constant","dplus.track","noopFunc"],
    ["set-constant","google.ima.dai","{}"],
    ["prevent-xhr","/froloa.js"],
    ["replace-node-text","script","!function","setTimeout((()=>{document.querySelectorAll(\"a[href]\").forEach((e=>{Object.keys(e).forEach((t=>{t.startsWith(\"__reactProps\")&&\"function\"==typeof e[t].onClick&&e[t].onClick.toString().includes(\"preventDefault\")&&(e[t].onClick=void 0)}))}))}),3e3);!function"],
    ["set-constant","sensors","{}"],
    ["set-constant","sensors.init","noopFunc"],
    ["set-constant","adobePageView","noopFunc"],
    ["set-constant","adobeSearchBox","noopFunc"],
    ["prevent-addEventListener","click","","elements",".dropdown-menu a[href]"],
    ["replace-node-text","script","/(window\\.AdObserverManager\\.register\\('ds[ps][cp]-footer_?r?'\\);)/","(()=>{window.addEventListener(\"load\",(()=>{const t=document.querySelector(\"#openwebSection\"),e=document.querySelector(\"div[data-spot-id]\");if(!e||!t)return;const d=e.getAttribute(\"data-spot-id\");if(!d)return;var o;((t,e,d)=>{const o=document.createElement(\"div\");o.setAttribute(\"data-spotim-module\",\"conversation\"),o.setAttribute(\"data-spot-id\",t),o.dataset.postId=e,d.appendChild(o)})(d,Math.abs((o=document.title,[...o].reduce(((t,e)=>Math.imul(31,t)+e.charCodeAt(0)|0),0))),t);const a=document.createElement(\"script\");a.setAttribute(\"src\",`https://launcher.spot.im/spot/${d}`),a.setAttribute(\"async\",\"\"),document.head.appendChild(a)}));})();$1","sedCount","1"],
    ["remove-node-text","script","Object.getOwnPropertyDescriptor(Document.prototype"],
    ["set-constant","String.prototype.allReplace","1"],
    ["set-constant","ambossAnalytics","{}"],
    ["set-constant","ambossAnalytics.getUserAttribution","noopFunc"],
    ["set-constant","_uxa","{}"],
    ["set-constant","_uxa.push","noopFunc"],
    ["set-constant","googleAnalytics","noopFunc"],
    ["remove-node-text","script","/join\\(\\'\\'\\)/"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["remove-node-text","script","error-report.com"],
    ["json-prune","require.0.3.0.__bbox.define.[].2.is_linkshim_supported"],
    ["prevent-addEventListener","","/(ping|score)Url"],
    ["remove-cookie","realm.cookiesAndJavascript"],
    ["remove-cookie","kt_ips"],
    ["set-constant","process","{}"],
    ["set-constant","process.env","{}"],
    ["remove-cookie","/sstk_anonymous_id|htjs_anonymous_id/","when","scroll keydown"],
    ["set-local-storage-item","/htjs_|stck_|statsig/","$remove$"],
    ["remove-cookie","bunsar_visitor_id","when","scroll keydown"],
    ["set-local-storage-item","/__anon_id|efl-uuid/","$remove$"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["prevent-fetch","method:POST body:zaraz"],
    ["href-sanitizer","a.btn[href^=\"https://zxro.com/u/?url=http\"]","?url"],
    ["remove-cookie","/cX_P|_pc/"],
    ["set-local-storage-item","/^_cX_/","$remove$"],
    ["prevent-xhr","body:pageview method:POST"],
    ["remove-node-text","script","String.fromCharCode"],
    ["abort-current-script","WebSocket","event.data"],
  ];
  const HOSTS = {"18xxx.xyz":[17,185,213],"4shared.com":[98],"7mmtv.*":[31],"7mmtv.sx":[17,184],"ableitungsrechner.net":[103],"accuretawealth.com":[262],"acienciasgalilei.com":[73],"allpornflix.com":[230],"amboss.com":[257,258],"americansoda.co.uk":[287],"animeflix.ltd":[17],"animeunity.to":[183],"apps2app.com":[52,227],"arcadepunks.com":[4,120],"arealgamer.org":[127],"areascans.net":[109],"asianlbfm.net":[26],"autokult.pl":[131],"avitter.net":[115],"azmath.info":[156],"bayimg.com":[94],"bde4.*":[18,28],"bhoomtv.*":[150],"blog.cloudflare.com":[281],"blogmura.com":[263,264,265,266,267,268],"bostonherald.com":[75,76,280],"bs.to":[27,50],"burbuja.info":[142],"cambabe.*":[68,83],"camwhores.*":[17,26,32,42,68,84,86,151,216,217],"camwhores.tv":[62],"camwhoresbay.com":[67],"canaltdt.es":[85],"casabasics.es":[286],"chromeready.com":[143],"cinema.com.my":[263,264,265,266,267,268],"cinema.de":[101],"cocogals.com":[26],"coinsrev.com":[56],"crichd-player.top":[170],"cricket365.com":[222],"crunchyroll.com":[111,112],"ctpost.com":[272],"cyberstumble.com":[115],"daily.co.jp":[254,263,264,265,266,267,268],"dailyuploads.net":[17,19],"dazn.com":[180],"deano.me":[176],"digicol.dpm.org.cn":[244,245],"djx10.org":[209,239],"downloadpirate.com":[12,52],"drama-online.tv":[200],"drivemoe.com":[175],"dropgame.jp":[263,264,265,266,267,268,269],"dukeofed.org":[253],"duplichecker.com":[87],"dvdrev.com":[135],"easybib.com":[20,21,28],"embedseek.xyz":[52],"embedstream.me":[64],"empire-streamz.*":[139],"empire-streamz.fr":[93,136,137,138,140,141],"esgentside.com":[8],"eskarock.pl":[6],"eu-proxy.startpage.com":[0,1,2,147],"everand.com":[160,161],"fearmp4.ru":[191],"filehorse.com":[47],"film-adult.com":[52],"firstinspires.org":[261],"flo.com.tr":[278,279],"fluentu.com":[5],"fm-arena.com":[172],"fmodpro.com":[231],"foodiesgallery.com":[190],"forqueen.cz":[287],"ftopx.com":[26,46,48],"fullvoyeur.com":[60],"fxmag.pl":[22],"gal-dem.com":[128],"games.wkb.jp":[121,122],"geo.de":[89,117],"geo.fr":[13,45,65,242],"gioialive.it":[74],"giveawayoftheday.com":[81],"glodls.*":[9,215],"goislanders.com":[116],"goxavier.com":[116],"graphicgoogle.com":[149],"haaretz.co.il":[53,54,55],"haaretz.com":[53,54,55,56],"handypornos.net":[114],"hentaicop.com":[224],"hes-goals.*":[148],"hes-goals.io":[132],"hesgoal-vip.to":[24],"hesgoal.ltd":[214],"hesgoal.wiki":[214],"hortidaily.com":[157],"huim.com":[82],"idedroidsafelink.*":[15],"idnes.cz":[271],"igay69.com":[63,152,153],"ilcamminodiluce.it":[129],"imageweb.ws":[17],"indianpornvideo.online":[90,91],"insuredhome.org":[33],"iptvspor.com":[35],"iqiyi.com":[158],"irresistiblepets.net":[5],"itmedia.co.jp":[283,284],"jablickar.cz":[263,264,265,266,267,268],"javnew.net":[125],"javsub.my":[223],"javx.*":[52,133],"jnovels.com":[78],"journal-advocate.com":[280],"keralatelecom.info":[6],"kickassanime.*":[177],"kickassanime.ch":[178],"kissjav.*":[186,273],"kompas.com":[80],"kurakura21.space":[146],"lesbianvideotube.com":[114],"letras.mus.br":[118],"lfpress.com":[240],"lnk2.cc":[36,113],"lostineu.eu":[128],"mangovideo.*":[41,92],"matacoco.com":[263,264,265,266,267,268],"mathcrave.com":[154,155],"mavanimes.co":[37],"medibok.se":[129],"megane.com.pl":[56],"megavideo.*":[17],"mhdtvmax.*":[134,174],"movie4u.live":[37],"moviediskhd.cloud":[197],"moviehaxx.pro":[14],"moviemaniak.com":[10,203],"mp3y.info":[17],"multi.xxx":[151],"mynaturalfamily.com":[51],"myporntape.com":[26],"mysostech.com":[108],"nakastream.tv":[225],"nauci-njemacki.com":[129],"nemumemo.com":[115],"nhentai.net":[17,193,194,195,196],"northeast.aaa.com":[259,260],"oneessentialcommunity.com":[51],"onepace.co":[17],"onlinesoccermanager.com":[188],"onual.com":[282],"ouo.*":[9,37,38],"pbabes.com":[37],"pendujatt.com.se":[211],"pennlive.com":[8,106],"perchance.org":[181,182],"pfps.gg":[206,207,208],"pirate.*":[66],"plagiarismdetector.net":[87],"planetsuzy.org":[43,44],"play.virginmediatelevision.ie":[145,171],"plylive.*":[17],"polenjournal.de":[228],"pooembed.eu":[17,285],"poophq.com":[17,226,233,234,235,236,237,238],"porn4fans.com":[62,212],"pornfactors.com":[99],"pornfeet.xyz":[114],"porno-365.*":[201],"porno-tour.*":[34,62],"portstthomaswebcam.com":[88],"povvldeo.*":[12,17],"powlideo.*":[17],"purediablo.com":[179],"qrcodemonkey.net":[202],"receive-sms-online.info":[16],"reclameaqui.com.br":[248],"redheaddeepthroat.com":[114],"reviewdiv.com":[198,199],"ripplestream4u.shop":[23],"riprendiamocicatania.com":[129],"rlxoff.com":[210],"rmcmv.*":[119],"sainsburys.co.uk":[187],"samfordsports.com":[116],"sandrives.*":[49],"scripai.com":[102],"seekplayer.vip":[17],"serially.it":[162],"sexytrunk.com":[34],"shrinkearn.com":[14],"shutterstock.com":[276,277],"slate.com":[57,58,59],"sms-ol.com":[229],"solution-hub.com":[17],"sp-today.com":[47],"sportlemonx.*":[30],"sportzonline.site":[105,204,205],"squallchannel.com":[263,264,265,266,267,268],"starmusiq.*":[9,47],"starstreams.pro":[3],"startpage.com":[232],"sulasokvid.icu":[17],"syracuse.com":[8],"tampabay.com":[76],"teamtalk.com":[222],"technewsworld.com":[189],"thegatewaypundit.com":[104,255,256],"thehappierhomemaker.com":[51],"thehouseofportable.com":[169],"themoviesflix.*":[52],"theprovince.com":[240],"threads.com":[270],"threads.net":[270],"timesunion.com":[272],"tires.costco.ca":[251],"tires.costco.com":[251,252],"tmohentai.com":[11,107],"tobys.dk":[100],"todoandroid.live":[95,96,97],"todopolicia.com":[7],"tophostdeal.com":[22],"total-sportek.to":[24],"trainerscity.com":[159],"trendyol.com":[274,275],"tv.bdix.app":[52,173],"uconnhuskies.com":[116],"uhcougars.com":[116],"uniquestream.net":[219,220,221],"unrealengine.com":[241],"upmedia.mg":[263,264,265,266,267,268],"urlpay.net":[25,28],"user.guancha.cn":[249,250],"uwlathletics.com":[116],"uxjvp.pro":[17],"vidstream.*":[110],"viki.com":[39,40],"vinaurl.*":[14,29,69,70,71],"virginmediatelevision.ie":[246,247],"watchmonkonline.com":[14],"websitesbridge.com":[56],"wericmartin.com":[218],"willitsnews.com":[280],"wnynewsnow.com":[243],"worldsports.*":[105,204],"worthcrete.com":[17,79,126],"wp.pl":[131],"wspolczesna.pl":[123],"www.cloudflare.com":[281],"xerifetech.com":[124,130],"xhamster18.*":[163,164,165,166,167,168],"xhamster3.*":[163,164,165,166,167,168],"xhardhempus.net":[77],"xn--31byd1i.net":[56],"xxxpornmilf.com":[90,91],"yify-subtitles.org":[144],"youku.com":[192],"zpaste.net":[61,72]};
  const EXCEPT = {"cloudflare.com":[17,170]};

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
