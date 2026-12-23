// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["prevent-addEventListener","load","hard_block"],
    ["noeval"],
    ["abort-on-property-read","__eiPb"],
    ["prevent-setTimeout","show"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["nowebrtc"],
    ["remove-node-text","script","adserverDomain"],
    ["abort-on-property-write","_sp_"],
    ["abort-on-property-read","admrlWpJsonP"],
    ["abort-on-property-read","LieDetector"],
    ["abort-on-property-read","ExoLoader.serve"],
    ["abort-on-property-write","Fingerprint2"],
    ["abort-on-property-read","open"],
    ["abort-on-property-read","exoNoExternalUI38djdkjDDJsio96"],
    ["prevent-window-open"],
    ["abort-current-script","$","window.open"],
    ["abort-on-property-write","adcashMacros"],
    ["prevent-xhr","googlesyndication"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["abort-on-property-read","Adcash"],
    ["abort-on-property-write","ad_abblock_ad"],
    ["abort-on-property-write","Adcash"],
    ["abort-on-property-read","ExoLoader"],
    ["abort-on-property-read","loadTool"],
    ["abort-on-stack-trace","onload","inlineScript"],
    ["nano-setInterval-booster"],
    ["abort-on-property-read","decodeURI"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["abort-on-property-read","adBlockDetected"],
    ["abort-on-property-read","AaDetector"],
    ["popads-dummy"],
    ["abort-current-script","puShown","/doOpen|popundr/"],
    ["remove-node-text","script","window.open"],
    ["prevent-setTimeout","/Adb|moneyDetect/"],
    ["abort-current-script","document.createElement","script"],
    ["abort-on-property-write","atOptions"],
    ["abort-current-script","Math","XMLHttpRequest"],
    ["set-constant","console.clear","trueFunc"],
    ["prevent-addEventListener","getexoloader"],
    ["set-constant","adsBlockerDetector","noopFunc"],
    ["set-constant","globalThis","null"],
    ["abort-on-property-read","NREUM"],
    ["set-constant","adblock","false"],
    ["set-constant","check_adblock","true"],
    ["abort-on-property-read","ExoLoader.addZone"],
    ["abort-on-property-write","encodeURIComponent"],
    ["nano-setInterval-booster","clearInterval"],
    ["prevent-addEventListener","load","2000"],
    ["prevent-addEventListener","/^(?:click|mousedown|mousemove|touchstart|touchend|touchmove)$/","system.popunder"],
    ["abort-current-script","jQuery","btoa"],
    ["abort-current-script","btoa","BOOTLOADER_LOADED"],
    ["prevent-setTimeout","nextFunction","2000"],
    ["abort-on-property-write","smrtSB"],
    ["abort-current-script","awm","location"],
    ["prevent-window-open","_blank"],
    ["prevent-fetch","googlesyndication"],
    ["abort-on-property-write","adBlockDetected"],
    ["abort-on-property-write","segs_pop"],
    ["json-prune","*","*.adserverDomain"],
    ["set-constant","__NEXT_DATA__.props.clientConfigSettings.videoAds","undefined"],
    ["abort-on-property-read","mm"],
    ["prevent-fetch","method:HEAD"],
    ["abort-on-property-read","goafricaSplashScreenAd"],
    ["abort-on-property-read","Notification"],
    ["abort-on-property-read","Aloader.serve"],
    ["prevent-setTimeout","CekAab","0"],
    ["abort-current-script","document.addEventListener","google_ad_client"],
    ["prevent-setTimeout","_0x"],
    ["set-constant","CnnXt.Event.fire","noopFunc"],
    ["abort-on-property-read","BetterJsPop"],
    ["prevent-setTimeout","location.href"],
    ["set-constant","ads","true"],
    ["abort-on-stack-trace","String.fromCharCode","stackDepth:3"],
    ["remove-attr","href","[href*=\"ccbill\"]"],
    ["abort-on-property-read","_pop"],
    ["set-constant","jQuery.adblock","false"],
    ["prevent-fetch","ads"],
    ["prevent-addEventListener","mouseout","clientWidth"],
    ["prevent-setTimeout","adrecover"],
    ["abort-on-property-write","ReactAds"],
    ["abort-current-script","document.getElementsByTagName","script"],
    ["abort-on-property-write","phtData"],
    ["prevent-setTimeout","innerHTML"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["remove-attr","onclick","[onclick^=\"window.open\"]"],
    ["abort-on-property-read","decodeURIComponent"],
    ["abort-current-script","$","urlForPopup"],
    ["prevent-setTimeout","/innerHTML|AdBlock/"],
    ["prevent-xhr","ads"],
    ["set-constant","is_adblocked","false"],
    ["abort-on-property-read","localStorage"],
    ["abort-current-script","document.documentElement","break;case $."],
    ["set-constant","ckaduMobilePop","noopFunc"],
    ["set-constant","adsAreBlocked","false"],
    ["set-constant","Adblock","false"],
    ["abort-on-stack-trace","atob","inlineScript"],
    ["prevent-setTimeout","/adblock/i"],
    ["abort-current-script","$","adblocker"],
    ["abort-on-property-read","initPu"],
    ["prevent-setTimeout","sadbl"],
    ["abort-on-property-read","aclib"],
    ["prevent-setTimeout","brave_load_popup"],
    ["set-constant","jsUnda","noopFunc"],
    ["abort-on-property-read","jwplayer.utils.Timer"],
    ["abort-current-script","Date","='\\x"],
    ["abort-current-script","document.head.appendChild","='\\x"],
    ["abort-current-script","enlace"],
    ["prevent-setTimeout","Adv"],
    ["abort-current-script","loadTool","popping"],
    ["abort-current-script","$","#divDownload"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["abort-current-script","jQuery","adblocker"],
    ["set-constant","window.__gv_org_tfa","undefined"],
    ["prevent-setTimeout","getComputedStyle","250"],
    ["abort-on-property-read","angular"],
    ["abort-current-script","$","btoa"],
    ["prevent-xhr","adsbygoogle"],
    ["set-constant","ulp_noadb","true"],
    ["set-constant","xxSetting.adBlockerDetection","false"],
    ["prevent-setTimeout","location"],
    ["abort-on-property-read","tie"],
    ["prevent-setInterval","innerHTML"],
    ["prevent-addEventListener","DOMContentLoaded","adsSrc"],
    ["set-constant","pandaAdviewValidate","true"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["prevent-window-open","?"],
    ["nano-setInterval-booster","downloadToken"],
    ["set-constant","detectAdBlock","noopFunc"],
    ["prevent-fetch","doubleclick"],
    ["set-constant","adSettings","[]"],
    ["nano-setInterval-booster","consoleLoaded?clearInterval"],
    ["noeval-if","AdBlock"],
    ["abort-on-stack-trace","atob","/zefoy\\.com\\S+:3:1/"],
    ["replace-node-text","script","({});","({}); function showHideElements(t,e){$(t).hide(),$(e).show()}function disableBtnclc(){let t=document.querySelector(\".submit-captcha\");t.disabled=!0,t.innerHTML=\"Loading...\"}function refreshButton(){$(\".refresh-capthca-btn\").addClass(\"disabled\")}function copyInput(){let t=document.querySelectorAll(\".copy-input\");t.forEach(t=>{navigator.clipboard.writeText(t.value)}),Materialize.toast(\"Copied!\",2e3)}function imgOnError(){$(\".ua-check\").html(window.atob(\"PGRpdiBjbGFzcz0idGV4dC1kYW5nZXIgZm9udC13ZWlnaHQtYm9sZCBoNSBtdC0xIj5DYXB0Y2hhIGltYWdlIGZhaWxlZCB0byBsb2FkLjxicj48YSBvbmNsaWNrPSJsb2NhdGlvbi5yZWxvYWQoKSIgc3R5bGU9ImNvbG9yOiM2MjcwZGE7Y3Vyc29yOnBvaW50ZXIiIGNsYXNzPSJ0ZXh0LWRlY29yYXRpb25lLW5vbmUiPlBsZWFzZSByZWZyZXNoIHRoZSBwYWdlLiA8aSBjbGFzcz0iZmEgZmEtcmVmcmVzaCI+PC9pPjwvYT48L2Rpdj4=\"))}$(window).on(\"load\",function(){$(\"body\").addClass(\"loaded\")}),window.history.replaceState&&window.history.replaceState(null,null,window.location.href),$(\".remove-spaces\").on(\"input\",function(){this.value=this.value.replace(/\\s/g,\"\")}),$(document).on(\"click\",\"#toast-container .toast\",function(){$(this).fadeOut(function(){$(this).remove()})}),$(\".tktemizle\").on(\"input propertychange\",function(){let t=$(this).val().match(\"access_token=(.*?)&\");t&&$(\".tktemizle\").val(t[1])}),$(document).ready(function(){let t=[{button:$(\".t-followers-button\"),menu:$(\".t-followers-menu\")},{button:$(\".t-hearts-button\"),menu:$(\".t-hearts-menu\")},{button:$(\".t-chearts-button\"),menu:$(\".t-chearts-menu\")},{button:$(\".t-views-button\"),menu:$(\".t-views-menu\")},{button:$(\".t-shares-button\"),menu:$(\".t-shares-menu\")},{button:$(\".t-favorites-button\"),menu:$(\".t-favorites-menu\")},{button:$(\".t-livestream-button\"),menu:$(\".t-livestream-menu\")},{button:$(\".ig-followers-button\"),menu:$(\".ig-followers-menu\")},{button:$(\".ig-likes-button\"),menu:$(\".ig-likes-menu\")}];$.each(t,function(t,e){e.button.click(function(){$(\".colsmenu\").addClass(\"nonec\"),e.menu.removeClass(\"nonec\")})})});"],
    ["remove-node-text","script","/'.adsbygoogle'|text-danger|warning|Adblock|_0x/"],
    ["abort-on-property-read","aoAdBlockDetected"],
    ["prevent-setTimeout","siteAccessFlag"],
    ["remove-node-text","script","deblocker"],
    ["remove-node-text","script","open"],
    ["remove-node-text","script","popunder"],
    ["set-cookie","popunder","1"],
    ["abort-current-script","document.querySelector","adblock"],
    ["prevent-setTimeout","window.location.href","300"],
    ["prevent-fetch","method:GET"],
    ["prevent-setTimeout","google"],
    ["prevent-addEventListener","DOMContentLoaded","location.replace"],
    ["abort-on-stack-trace","setTimeout","adsBlocked"],
    ["prevent-fetch","/ads|googletagmanager/"],
    ["set-constant","sharedController.adblockDetector","noopFunc"],
    ["remove-node-text","script","/adblock/i"],
    ["set-constant","checkAdBlockeraz","noopFunc"],
    ["prevent-setTimeout","/atob|innerHTML/"],
    ["remove-node-text","script","AdBlocker"],
    ["set-constant","toggleAdBlockInfo","falseFunc"],
    ["remove-node-text","script","Number"],
    ["set-constant","HTMLImageElement.prototype.onerror","undefined"],
    ["prevent-setTimeout","adblocker"],
    ["set-constant","aoAdBlockDetected","false"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["set-constant","Object.prototype.skipPreroll","true"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["set-constant","showPopunder","noopFunc"],
    ["set-constant","Object.prototype.prerollAds","[]"],
    ["prevent-setTimeout","readyWait"],
    ["nano-setInterval-booster","download","*","0.02"],
    ["abort-current-script","atob","/popundersPerIP[\\s\\S]*?Date[\\s\\S]*?getElementsByTagName[\\s\\S]*?insertBefore/"],
    ["prevent-setTimeout","adStatus"],
    ["set-constant","one_time","1"],
    ["set-cookie","popunder","yes"],
    ["remove-node-text","script","popundersPerIP"],
    ["prevent-addEventListener","load","adblock"],
    ["prevent-setTimeout","inner-ad"],
    ["set-constant","postroll","undefined"],
    ["set-constant","interstitial","undefined"],
    ["remove-node-text","h2","/creeperhost/i"],
    ["set-constant","HTMLScriptElement.prototype.onerror","undefined"],
    ["replace-node-text","script","/\\$\\(['\"]\\.play-overlay['\"]\\)\\.click.+/s","document.getElementById(\"mainvideo\").src=srclink;player.currentTrack=0;})})","condition","srclink"],
    ["set-constant","navigator.brave","undefined"],
    ["prevent-window-open","zigi_tag_id","10","obj"],
    ["prevent-addEventListener","DOMContentLoaded","blockAdBlock"],
    ["prevent-addEventListener","DOMContentLoaded","history.go"],
    ["prevent-addEventListener","click","/adsActive|POPUNDER/i"],
    ["remove-node-text","script","navigator.userAgent"],
    ["remove-node-text","script","detectedAdblock"],
    ["abort-current-script","JSON.stringify"],
    ["abort-on-property-read","jwplayer.vast"],
    ["abort-on-property-write","Fingerprent2"],
    ["nano-setTimeout-booster","grecaptcha.ready","*"],
    ["prevent-setTimeout","test.remove","100"],
    ["set-constant","isAdb","false"],
    ["prevent-window-open","_blank","1"],
    ["prevent-fetch","/ip-acl-all.php"],
    ["abort-current-script","aclib"],
    ["prevent-setTimeout","atob","120000"],
    ["set-constant","advanced_ads_check_adblocker","noopFunc"],
    ["abort-on-stack-trace","document.createElement","onload"],
    ["abort-on-stack-trace","XMLHttpRequest","/(?=^(?!.*(_next)))/"],
    ["replace-node-text","script","/document.body.appendChild.*;/"],
    ["remove-node-text","script","/delete window|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],
    ["prevent-window-open","!/^\\/|_self|alexsports|nativesurge/"],
    ["remove-cookie","videoPlayedNumber"],
    ["abort-current-script","setTimeout","window.open"],
    ["prevent-addEventListener","DOMContentLoaded","anchor.href"],
    ["prevent-addEventListener","DOMContentLoaded","-banner"],
    ["remove-node-text","script","/banner/i"],
    ["prevent-window-open","/^ [-\\d]/"],
    ["remove-node-text","script","/dismissAdBlock|533092QTEErr/"],
    ["set-constant","importFAB","undefined"],
    ["set-constant","_carbonads","{}"],
    ["set-constant","_bsa","{}"],
    ["prevent-setTimeout","sub"],
    ["replace-node-text","script","/window\\.location\\.href.*?;/"],
    ["prevent-window-open",".php"],
    ["remove-node-text","script","enable_ad_block_detector"],
    ["remove-node-text","script",".offsetHeight"],
    ["prevent-addEventListener","","BACK"],
    ["abort-current-script","$","vglnk"],
    ["abort-on-stack-trace","Math.floor","onClick"],
    ["replace-node-text","script","window.csrf_token =","window.userID = 1;window.csrf_token =","excludes","window.userID"],
    ["remove-node-text","script","/_0x|'innerHTML'/"],
    ["prevent-setTimeout","checkAdBlock"],
    ["replace-node-text","script","== \"y\"","!== \"y\""],
    ["remove-attr","onerror","script","asap","quitAfter","1000"],
    ["remove-node-text","script","adp.innerHTML"],
    ["set-constant","poseidonAdBootstrap.freestarReady","true"],
    ["set-constant","VVADS","undefined"],
    ["set-constant","FVPOA","undefined"],
    ["remove-node-text","script","!(window.adsbygoogle"],
    ["remove-node-text","script","puURL"],
    ["replace-node-text","script","/\\bwindow.dataLayer =/","{let c=()=>self.KalturaPlayer?.setup&&self.invokeVideoPlayer?.call?self.invokeVideoPlayer(self.adTagUrlValue||''):setTimeout(c,150);setTimeout(c,150)}window.dataLayer ="],
    ["abort-current-script","Math.random","parseInt(localStorage['\\x"],
    ["set-constant","DD_RUM.addAction","noopFunc"],
    ["prevent-xhr","cloudflare.com/cdn-cgi/trace"],
    ["set-constant","pa","{}"],
    ["set-constant","pa.privacy","{}"],
    ["set-constant","gfkS2sExtension","{}"],
    ["set-constant","gfkS2sExtension.HTML5VODExtension","noopFunc"],
    ["set-constant","fathom","{}"],
    ["set-constant","fathom.trackGoal","noopFunc"],
    ["set-constant","gform.utils","noopFunc"],
    ["set-constant","gform.utils.trigger","noopFunc"],
    ["set-constant","freshpaint","{}"],
    ["set-constant","freshpaint.track","noopFunc"],
    ["replace-node-text","script","var ISMLIB","!function(){const o={apply:(o,n,r)=>(new Error).stack.includes(\"refreshad\")?0:Reflect.apply(o,n,r)};window.Math.floor=new Proxy(window.Math.floor,o)}();var ISMLIB"],
    ["remove-node-text","script","api.dataunlocker.com"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["prevent-setTimeout","error-report.com"],
    ["set-constant","firebase.analytics","noopFunc"],
    ["href-sanitizer","a[href^=\"https://drivevideo.xyz/link?link=http\"]","?link"],
    ["href-sanitizer","a[href^=\"https://shopping.yahoo.com/rdlw?\"][href*=\"gcReferrer=http\"]","?gcReferrer"],
    ["remove-cookie","realm.cookiesAndJavascript"],
    ["set-local-storage-item","youbora.youboraDeviceUUID","$remove$"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["remove-cookie","_pc_private"],
    ["prevent-addEventListener","mousemove","loadSecret"],
    ["remove-node-text","script","/document\\.currentScript\\.remove|0x0/"],
    ["abort-current-script","fetch","_0x","/^data:/"],
    ["abort-on-property-write","ai_front"],
    ["abort-on-stack-trace","Function","/bxslider|wow/"],
    ["noeval-if","_0x"],
  ];
  const HOSTS = {"0123movies.*":[43,60],"10alert.com":[138],"16honeys.com":[93],"1ink.cc":[25],"7starhd.*":[14],"9animetv.to":[156],"admiregirls.su":[117],"akw.cam":[66],"aliancapes.*":[51],"aliendictionary.com":[143],"alimaniacky.cz":[87],"andhrafriends.com":[141,174,175],"anime3d.xyz":[83,84],"anime4u.pro":[218],"animeblix.*":[14],"aptisweb.com":[268,269],"arbitrarydecisions.com":[14,167,170],"arkadmin.fr":[126],"audiotools.blog":[139],"autobytel.com":[7],"autoc-one.jp":[252,253,254,255,256,257],"azmen.com":[207],"babesexy.com":[38,44],"bargainbriana.com":[2,105,106],"barranquillaestereo.com":[126],"beamng.wesupply.cx":[214],"benchmark.pl":[132],"bestgames.com":[33],"bike-urious.com":[2,105,106],"bikeportland.org":[246,247],"biletomat.pl":[155],"birdsandblooms.com":[50],"boards.net":[223],"bokepsin.in.net":[54],"boysfood.com":[45],"capo6play.com":[101,205,206],"cdn77.org":[120],"ceesty.com":[39,40,41],"chatta.it":[108],"clix4btc.com":[42],"coldfrm.org":[3],"concealednation.org":[201],"cool-style.com.tw":[252,253,254,255,256,257,258],"crohasit.*":[11],"ctinsider.com":[262],"cupra.forum":[17,115],"curseforge.com":[181],"cwseed.com":[8],"darumasushiantofagasta.cl":[270],"deliciousmagazine.pl":[132],"deltabit.co":[25],"democratandchronicle.com":[4],"divxtotal.*":[49],"doanhnghiepvn.vn":[258],"doomovie-hd.*":[131],"eaglesnovel.com":[125],"eartheclipse.com":[2,105,106],"edgedeliverynetwork.com":[54],"edumail.su":[220],"elektrotanya.com":[234],"elizabeth-mitchell.org":[56],"engadget.com":[261],"engstreams.shop":[19],"eurostream.*":[14],"eurostreaming.casino":[92],"fap.bar":[142],"fastupload.io":[154],"fesoku.net":[252,253,254,255,256,257],"fikper.com":[127,128],"filedot.to":[176],"filemoon.*":[167,170],"filmy4web.*":[14],"fivemturk.com":[28],"fjlaboratories.com":[251],"flacdownloader.com":[54,221],"flashgirlgames.com":[71],"forexwikitrading.com":[14,148],"forsal.pl":[252,253,254,255,256,257],"forum.thresholdx.net":[55],"foundit.*":[248,249],"fplstatistics.co.uk":[55],"fplstatistics.com":[76,173],"freecourseweb.com":[102],"freemockupzone.com":[148],"freeomovie.info":[13,14,260],"frembed.*":[172],"friars.com":[112],"fromwatch.com":[19,101,176],"fsiblog3.club":[189],"futura-sciences.com":[240,241],"gazetaprawna.pl":[252,253,254,255,256,257],"gearingcommander.com":[88,89],"genelify.com":[190],"generacionretro.net":[47],"getmodsapk.*":[54,171],"getthit.com":[149,150],"gifhq.com":[15,219],"go.bucketforms.com":[98],"goafricaonline.com":[62],"gobankingrates.com":[186],"gofetishsex.com":[1,64],"goutsa.com":[112],"gtaall.com":[5,63],"hb-nippon.com":[252,253,254,255,256,257],"hdvid.*":[5,11,35,52,72],"hegreartnudes.com":[109],"hygiena.com":[137],"iedprivatedqu.com":[14],"ignboards.com":[191],"imagetranslator.io":[55],"imgclick.net":[1,11],"indeed.com":[238],"indoav.app":[197],"indoav.com":[14],"informacion.es":[217],"jacquieetmicheltv.net":[90,168,169],"javeve.tv":[235],"jotapov.com":[113],"jprime.jp":[250],"jsfiddle.net":[215,216],"kalileaks.com":[118],"keywestharborwebcam.com":[82],"kisstvshow.*":[110],"kjanime.net":[65],"lacuevadeguns.com":[24],"ladepeche.fr":[91],"larazon.es":[242,243],"lifestyle.bg":[61,145,146,147],"lingeriefuckvideo.com":[83,84],"liveanimalporn.zooo.club":[83,84],"livecamrips.*":[32],"lolcalhost.ru":[167],"longhall.consulting":[267],"lustylist.com":[27],"lycomingathletics.com":[112],"mais.sbt.com.br":[263],"majalahpendidikan.com":[28],"mediapason.it":[75],"mee-cccdoz45.com":[212,237],"mega4up.*":[14,85],"meltol.net":[101,205,206],"minecraftraffle.com":[53],"mitedrive.com":[14,25],"mlbpark.donga.com":[252,253,254,255,256,257],"mmsbee42.com":[213],"molbiotools.com":[178],"montereyherald.com":[68,264],"moovitapp.com":[130],"movielinkbd4u.com":[14,188],"mrdeepfakes.com":[79,80,81],"msm-wroclaw.pl":[271],"namethatporn.com":[30],"napolipiu.com":[122],"nashobavalleyvoice.com":[264],"nba.com":[59],"nbastream.tv":[18],"net11.cc":[54,157,182,228,229,230],"networkhint.com":[129],"nsfwhowto.xyz":[111],"okstate.com":[112],"oload.*":[12,26,29,74],"ondigitalocean.app":[266],"onihimechan.com":[252,253,254,255,256,257],"orsm.net":[12],"osint-info.netlify.app":[227],"ozulscansen.com":[152],"pagalfree.com":[9,209],"pandamovies.me":[13,14,260],"pandamovies.org":[260],"pandamovies.pw":[10,14,31,34,260],"peliculasmx.net":[5,57],"pivigames.blog":[107],"planetfootball.com":[226],"platinmods.*":[25],"platinmods.com":[28],"plc4me.com":[139],"pornrabbit.com":[14],"pornvideotop.com":[12,70],"pouvideo.*":[11,14,16,192,193,194,195,196],"povw1deo.*":[11,14,16,192,193,194,195,196],"powerthesaurus.org":[20],"premid.app":[46,123],"primesrc.me":[14,54,224,225],"pussystate.com":[29],"ranaaclanhungary.com":[126],"redcarpet-fashionawards.com":[2,105,106],"redlion.net":[159],"remodelista.com":[94],"reporterherald.com":[68,264],"resortcams.com":[158],"ripplehub.site":[14,204],"rl6mans.com":[67,151,153],"rock.porn":[179,180],"romanticlesbian.com":[111],"rossoporn.com":[29],"santacruzsentinel.com":[68,264],"scimagojr.com":[177],"sex-free-movies.com":[83,84],"sexbox.online":[27],"sexmomvideos.com":[83,84],"sexybabesart.com":[44],"sexykittenporn.com":[22,23,73],"shameless.com":[13,44,104],"sharpen-free-design-generator.netlify.app":[244,245],"shineads.*":[124],"smallseotools.com":[77,78],"software-on.com":[5,14,86],"soyoungteens.com":[27],"spinbot.com":[116],"sport1.de":[0],"sportsseoul.com":[252,253,254,255,256,257],"spring.org.uk":[2,105,106],"ssrmovies.*":[14],"steanplay.*":[14,104,222],"stream.offidocs.com":[198],"streambtw.com":[21,199,200],"streamcdn.*":[12,29],"streamta.site":[183],"synoniemboek.com":[56],"tabele-kalorii.pl":[133],"taifood-blog.asia":[101,205,206],"techclips.net":[100],"teensexass.com":[83,84],"telenovelas-turcas.com.es":[14,69],"texturecan.com":[129],"thehindu.com":[95,265],"thehour.com":[262],"thenextplanet1.*":[14,144],"thereporteronline.com":[264],"theweek.co.uk":[4],"thewestmorlandgazette.co.uk":[4],"thumpertalk.com":[121],"tinyqualityhomes.org":[2,105,106],"totalsportek1000.com":[101,205],"travelerdoor.com":[239],"tribeathletics.com":[112],"tunebat.com":[252,253,254,255,256,257],"tunein.com":[166],"tvspielfilm.de":[114],"txst.com":[112],"u-s-news.com":[119],"uindex.org":[208],"ultrastreamlinks.xyz":[176],"umatechnology.org":[210,211],"uploadmall.com":[184,185],"uploadvr.com":[231],"ups2up.fun":[141,187],"uptobox.com":[5,11,103],"vgmlinks.*":[99],"vidco.pro":[6],"vidfast.pro":[202,203],"vidhd.*":[5,11,29,52],"vidoza.net":[1,14],"viralpedia.pro":[14],"virtuavixen.com":[232,233],"voodc.com":[21,58,101,205],"voyeur-house.org":[14,32],"w.grapps.me":[252,253,254,255,256,257],"watch-series.*":[5,14,36,37],"watchkobestreams.info":[96],"wecast.to":[100],"westmanga.*":[140],"westmanga.org":[14],"whatfontis.com":[97],"wvusports.com":[112],"xhamster14.*":[160,161,162,163,164,165],"xmovies8.*":[14,43,48],"xxxretrofuck.com":[83,84],"yottachess.com":[17],"ytmp3.*":[14],"zeenewstelugu.com":[236],"zefoy.com":[134,135,136,259]};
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
