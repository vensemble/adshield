// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["noeval"],
    ["abort-on-property-read","__eiPb"],
    ["prevent-setTimeout","show"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["nowebrtc"],
    ["abort-on-property-read","LieDetector"],
    ["abort-on-property-read","ExoLoader.serve"],
    ["abort-on-property-write","Fingerprint2"],
    ["abort-on-property-read","open"],
    ["abort-current-script","setTimeout","admc"],
    ["prevent-window-open"],
    ["nofab"],
    ["abort-on-property-write","adcashMacros"],
    ["prevent-xhr","googlesyndication"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["abort-on-property-read","Adcash"],
    ["remove-node-text","script","/adbl/i"],
    ["abort-on-property-write","Adcash"],
    ["abort-on-property-read","ExoLoader"],
    ["nano-setInterval-booster"],
    ["set-constant","blurred","false"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["abort-on-property-read","adBlockDetected"],
    ["nano-setTimeout-booster"],
    ["prevent-addEventListener","","open"],
    ["abort-on-property-read","AaDetector"],
    ["popads-dummy"],
    ["abort-current-script","puShown","/doOpen|popundr/"],
    ["remove-node-text","script","window.open"],
    ["prevent-setTimeout","checkAdblockUser","1000"],
    ["prevent-setTimeout","checkPub","6000"],
    ["abort-current-script","document.createElement","l.parentNode.insertBefore(s"],
    ["abort-on-property-write","encodeURIComponent"],
    ["abort-on-property-read","raConf"],
    ["abort-current-script","document.getElementById","undefined"],
    ["prevent-setTimeout","document.querySelector","5000"],
    ["abort-on-property-read","CustomEvent"],
    ["abort-on-property-read","exoJsPop101"],
    ["set-constant","cRAds","false"],
    ["prevent-addEventListener","load","2000"],
    ["abort-current-script","document.querySelectorAll","popMagic"],
    ["abort-on-property-read","__Y"],
    ["prevent-addEventListener","","'0x"],
    ["abort-current-script","btoa","BOOTLOADER_LOADED"],
    ["prevent-setTimeout","nextFunction","2000"],
    ["abort-on-property-write","smrtSB"],
    ["prevent-window-open","_blank"],
    ["prevent-fetch","googlesyndication"],
    ["abort-on-property-write","adBlockDetected"],
    ["prevent-setTimeout","updato-overlay","500"],
    ["prevent-window-open","/amazon-adsystem|example\\.com/"],
    ["set-constant","_ctrl_vt.blocked.ad_script","false"],
    ["abort-on-property-read","mm"],
    ["abort-on-property-read","require"],
    ["abort-on-property-read","getUrlParameter"],
    ["prevent-fetch","method:HEAD"],
    ["prevent-addEventListener","","0x"],
    ["abort-current-script","$","userAgent"],
    ["abort-on-property-read","popunderSetup"],
    ["remove-cookie","da325"],
    ["abort-on-stack-trace","document.cookie","https"],
    ["abort-current-script","$","html"],
    ["abort-on-property-read","capapubli"],
    ["set-constant","btoa","null"],
    ["abort-on-property-read","app_vars.force_disable_adblock"],
    ["abort-on-property-write","SubmitDownload1"],
    ["prevent-setTimeout","show()"],
    ["set-constant","CnnXt.Event.fire","noopFunc"],
    ["abort-on-property-read","encodeURIComponent"],
    ["prevent-setTimeout","adblock"],
    ["prevent-setTimeout","location.href"],
    ["abort-current-script","eval","replace"],
    ["prevent-setTimeout","adsbygoogle"],
    ["prevent-setTimeout","location.href","10000"],
    ["abort-current-script","document.createElement","Tool"],
    ["abort-on-property-write","phtData"],
    ["set-constant","StileApp.somecontrols.adBlockDetected","noopFunc"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["abort-current-script","document.documentElement","break;case $."],
    ["nano-setInterval-booster","time.html","1000"],
    ["remove-node-text","script","/adblock.php"],
    ["set-constant","showPremLite","true"],
    ["set-constant","closeBlockerModal","false"],
    ["prevent-setTimeout","adblock","5"],
    ["abort-on-stack-trace","document.getElementById","onLoadEvent"],
    ["abort-current-script","document.getElementById","send"],
    ["remove-attr","href","#clickfakeplayer"],
    ["prevent-setInterval","visibility","1000"],
    ["abort-on-property-read","aclib"],
    ["abort-current-script","document.write","iframe"],
    ["abort-on-property-read","pu"],
    ["abort-current-script","Date","='\\x"],
    ["abort-current-script","document.head.appendChild","='\\x"],
    ["prevent-addEventListener","mousedown","preventDefault"],
    ["abort-on-property-read","detectAdBlock"],
    ["abort-on-property-read","Base64"],
    ["prevent-fetch","google"],
    ["abort-current-script","adver"],
    ["abort-current-script","document.createElement","tcpusher"],
    ["prevent-addEventListener","","window.open"],
    ["abort-on-property-read","preadvercb"],
    ["prevent-setInterval","complete","50"],
    ["prevent-setInterval","document.readyState"],
    ["set-constant","prerollMain","undefined"],
    ["prevent-setTimeout","adsBlocked"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["abort-on-property-read","Connext"],
    ["abort-current-script","String.fromCharCode","break;"],
    ["prevent-addEventListener","","checkTarget"],
    ["json-prune","data.[].vast_url"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["abort-current-script","document.getElementById","deleted"],
    ["abort-current-script","doOnce"],
    ["abort-current-script","eval","AdBlock"],
    ["abort-on-property-read","onload"],
    ["noeval-if","debugger"],
    ["prevent-xhr","adsbygoogle"],
    ["abort-on-property-read","adblockDetect"],
    ["remove-node-text","script","WebAssembly"],
    ["prevent-addEventListener","","show"],
    ["prevent-setTimeout","Detected","500"],
    ["abort-current-script","jQuery","blocker"],
    ["set-constant","adsbygoogle.loaded","true"],
    ["prevent-window-open","!refine?search"],
    ["prevent-window-open","!t.me"],
    ["set-constant","adBlockDetected","null"],
    ["prevent-addEventListener","DOMContentLoaded","AdBlock"],
    ["prevent-setTimeout","ads"],
    ["prevent-setTimeout","myTestAd"],
    ["prevent-setTimeout","ShowAdBLockerNotice"],
    ["prevent-setTimeout","offsetHeight"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["abort-on-stack-trace","document.getElementsByTagName","adsBlocked"],
    ["set-constant","waldoSlotIds","true"],
    ["nano-setTimeout-booster","redirectpage","13500","0.001"],
    ["prevent-setTimeout","offsetHeight","100"],
    ["prevent-fetch","doubleclick"],
    ["nano-setInterval-booster","consoleLoaded?clearInterval"],
    ["abort-current-script","RegExp","googlebot"],
    ["prevent-setTimeout","/salesPopup|mira-snackbar/"],
    ["abort-on-property-write","Script_Manager"],
    ["remove-attr","onclick","button[onclick^=\"window.open\"]"],
    ["prevent-setTimeout","/children\\('ins'\\)|Adblock|adsbygoogle/"],
    ["set-constant","dct","0"],
    ["remove-node-text","script","deblocker"],
    ["remove-node-text","#text","/\\[vkExUnit_ad area=(after|before)\\]/"],
    ["prevent-setTimeout","onDetected"],
    ["remove-node-text","script","navigator.brave"],
    ["abort-on-property-write","document.ready"],
    ["replace-node-text","script","//$('#btn_download').click();","$('#btn_download').click();","sedCount","1"],
    ["nano-setInterval-booster","counter","1000","0.001"],
    ["set-constant","Object.prototype.adblockDetector","noopFunc"],
    ["prevent-fetch","method:GET"],
    ["set-constant","loadpagecheck","noopFunc"],
    ["prevent-addEventListener","load","modal_blocker"],
    ["prevent-addEventListener","click","isOpened"],
    ["remove-node-text","script","egoTab"],
    ["prevent-addEventListener","/adblock/i"],
    ["replace-node-text","script","IFRAME","BODY"],
    ["prevent-setInterval","daadb"],
    ["nano-setInterval-booster","countDown"],
    ["set-constant","aoAdBlockDetected","false"],
    ["replace-node-text","script","document.getElementById('choralplayer_reference_script')","!document.getElementById('choralplayer_reference_script')"],
    ["nano-setInterval-booster","download"],
    ["nano-setInterval-booster","","1000","0.001"],
    ["json-prune-fetch-response","data.device.adsParams data.device.adSponsorshipTemplate","","propsToMatch","url:/appconfig"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["set-constant","PlayerLogic.prototype.detectADB","noopFunc"],
    ["prevent-fetch","ads-twitter.com"],
    ["json-prune","*","all"],
    ["prevent-fetch","havenclick"],
    ["prevent-setTimeout","readyWait"],
    ["abort-on-property-read","document.body.style.backgroundPosition"],
    ["prevent-addEventListener","load","doTest"],
    ["remove-node-text","script","lolgAdblockWall"],
    ["nano-setInterval-booster","countdown"],
    ["remove-node-text","script","showAd"],
    ["prevent-xhr","adinplay.com"],
    ["remove-node-text","script","popundersPerIP"],
    ["json-prune-fetch-response","adDetails","","propsToMatch","/secure?"],
    ["nano-setTimeout-booster","count"],
    ["prevent-addEventListener","load","adblock"],
    ["remove-node-text","script","/interceptClickEvent|onbeforeunload|popMagic|location\\.replace/"],
    ["abort-current-script","onbeforeunload","ask"],
    ["abort-current-script","addEventListener","location.replace"],
    ["abort-current-script","navigator","interceptClickEvent"],
    ["prevent-setTimeout","location.replace"],
    ["set-cookie","clicked","1","","reload","1"],
    ["abort-current-script","gtag","adblock"],
    ["noeval-if","adblock"],
    ["remove-node-text","script","/adserverDomain|\\);break;case /"],
    ["set-constant","HTMLScriptElement.prototype.onerror","undefined"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["abort-on-property-write","_pop"],
    ["remove-node-text","script","Anzeige"],
    ["abort-current-script","clearTimeout","popundersPerIP"],
    ["prevent-setInterval","aclib"],
    ["abort-on-stack-trace","document.createElement","createInvisibleTrigger"],
    ["prevent-addEventListener","DOMContentLoaded","showPopup"],
    ["remove-node-text","script","wpadmngr.com"],
    ["remove-node-text","script","setADBFlag"],
    ["abort-on-property-read","jwplayer.vast"],
    ["abort-on-property-write","Fingerprent2"],
    ["nano-setTimeout-booster","grecaptcha.ready","*"],
    ["prevent-setTimeout","test.remove","100"],
    ["set-constant","isAdb","false"],
    ["set-constant","showModal","noopFunc"],
    ["prevent-addEventListener","DOMContentLoaded","adBlockNotice"],
    ["set-constant","doOpen","undefined"],
    ["set-session-storage-item","_x_popped","{}"],
    ["remove-node-text","script","/alert|brave|blocker/i"],
    ["prevent-window-open","/^ [-\\d]/"],
    ["prevent-setTimeout","googlesyndication"],
    ["prevent-addEventListener","click","adId"],
    ["prevent-fetch","method:/head/i"],
    ["replace-node-text","script","window.location.href","// window.location.href"],
    ["prevent-setTimeout","TNCMS.DMP"],
    ["abort-current-script","document.addEventListener","fallback"],
    ["prevent-setTimeout","touchstart","1000"],
    ["prevent-window-open","!/\\/download|\\/play|cdn\\.videy\\.co/"],
    ["remove-node-text","script",".offsetHeight"],
    ["prevent-fetch","www/delivery"],
    ["prevent-fetch","/\\/js/"],
    ["abort-on-property-read","detector_launch"],
    ["abort-on-property-read","puOverlay"],
    ["remove-node-text","script","/overlay/i"],
    ["remove-node-text","script","/offsetHeight|\\.test/"],
    ["prevent-xhr","protectsubrev.com","length:10"],
    ["prevent-addEventListener","error","dispatchEvent(window.catchdo)"],
    ["prevent-setTimeout","En(e-1)"],
    ["prevent-addEventListener","click","/redirect.php?"],
    ["prevent-setTimeout","._$","2000"],
    ["prevent-setInterval","._$","3000"],
    ["remove-node-text","script","/\\.onerror|offsetHeight|Bait|getComputedStyle|dimCheck|getBoundingClientRect|x69|height===0|width===0|eval|banner-zone|no-store|\\'flex\\'|String\\.fromCharCode|media-slot-bottom|String\\.fromCodePoint|join\\(''\\)|\\[decodeURIComponent\\(|style\\.setProperty|join\\('-'\\)|cache:|\\.then|'\\+'|fl\\${''}ex|contentWindow\\.document|ublock|wall-trigger|abp|adguard|'style'|'setProperty'|document\\.currentScript\\.previousElementSibling/"],
    ["replace-node-text","script","player.pause();"],
    ["replace-node-text","script","if (gate)","player.play();if (false)"],
    ["remove-node-text","script","/AdClasses|bait/i"],
    ["remove-node-text","script","data:image/png"],
    ["prevent-setTimeout","=void 0"],
    ["trusted-set-local-storage-item","aninami-smartlink-last","$now$"],
    ["remove-node-text","script","/adBottomWrap|doubleclick/"],
    ["abort-on-property-read","shaman"],
    ["set-local-storage-item","removeAdv","true"],
    ["prevent-setTimeout","","15000"],
    ["replace-node-text","script","/\\bwindow.dataLayer =/","{let c=()=>self.KalturaPlayer?.setup&&self.invokeVideoPlayer?.call?self.invokeVideoPlayer(self.adTagUrlValue||''):setTimeout(c,150);setTimeout(c,150)}window.dataLayer ="],
    ["abort-current-script","Math.random","parseInt(localStorage['\\x"],
    ["replace-node-text","script","(popupLoaded)","(true)"],
    ["remove-node-text","script","/\\${''}|body:JSON\\.stringify/"],
    ["set-constant","Element.prototype.attachShadow","noopFunc"],
    ["remove-attr","style","div[class][style*=\"2147483647\"]","asap","quitAfter","1000"],
    ["set-constant","document.adoptedStyleSheets","undefined"],
    ["set-constant","ga","noopFunc"],
    ["set-constant","DTM.trackAsyncPV","noopFunc"],
    ["remove-attr","data-trm-action|data-trm-category|data-trm-label",".trm_event","stay"],
    ["set-constant","Object.prototype.setDisableFlashAds","noopFunc"],
    ["prevent-xhr","api"],
    ["set-constant","AdmostClient","{}"],
    ["nano-setTimeout-booster","native code","15000","0.001"],
    ["nano-setTimeout-booster","(null)","5000","0.001"],
    ["set-constant","pa","{}"],
    ["replace-node-text","script","/window\\.dataLayer.+?(location\\.replace\\(\\S+?\\)).*/","$1"],
    ["set-constant","sensorsDataAnalytic201505","{}"],
    ["set-constant","sensorsDataAnalytic201505.track","noopFunc"],
    ["trusted-set-cookie","ak_bmsc","","0","","domain",".nvidia.com"],
    ["set-constant","ClickOmniPartner","noopFunc"],
    ["set-constant","ramp","undefined"],
    ["abort-on-property-write","ADMITAD"],
    ["set-constant","_hjSettings","undefined"],
    ["set-constant","google_tag_manager","undefined"],
    ["remove-node-text","script","/^Function\\(\\\"/"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["prevent-xhr","method:POST"],
    ["href-sanitizer","a[href^=\"/vp/player/to/?u=http\"], a[href^=\"/vp/download/goto/?u=http\"]","?u"],
    ["href-sanitizer","a[href^=\"https://drivevideo.xyz/link?link=http\"]","?link"],
    ["href-sanitizer","a[href^=\"https://click.linksynergy.com/deeplink?id=\"][href*=\"&murl=\"]","?murl"],
    ["href-sanitizer","a[href*=\"?\"][href*=\"&url=http\"]","?url"],
    ["href-sanitizer","a[href*=\"?\"][href*=\"&u=http\"]","?u"],
    ["href-sanitizer","a[href^=\"https://app.adjust.com/\"][href*=\"?fallback=http\"]","?fallback"],
    ["href-sanitizer","body a[href^=\"/redirect?url=http\"]","?url"],
    ["set-local-storage-item","/__anon_id|browserId/","$remove$"],
    ["href-sanitizer","a[href*=\"https://www.preisjaeger.at/visit/\"][title^=\"https://\"]","[title]"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["prevent-xhr","cmp.inmobi.com/geoip"],
    ["href-sanitizer","a[href^=\"https://zdcs.link/\"]","?u"],
    ["abort-current-script","document.createElement",".onerror"],
    ["abort-current-script","WebSocket","event.data"],
  ];
  const HOSTS = {"1337x.unblocked.*":[8],"26efp.com":[218,252],"456movie.com":[202],"51bonusrummy.in":[119,206],"5masterzzz.site":[46],"7moviesrulz.*":[10],"94.103.83.138":[10],"a1movies.*":[10,205],"aalah.me":[48],"adultgamesworld.com":[215],"aihumanizer.ai":[291],"ajt.xooit.org":[179],"allcalidad.*":[45,56,63,87,113],"allindiaroundup.com":[121],"anime-jl.net":[230],"animekb.*":[4],"aninami.site":[46,246],"antenasport.online":[15],"api.dock.agacad.com":[267],"apkprime.org":[165],"arldeemix.com":[196],"aroratr.club":[139],"arsiv.mackolik.com":[263],"ausfile.com":[7,23,65],"autocentrum.pl":[138],"bab.la":[277,278,279,280,281,282],"barchart.com":[82],"bdupload.*":[23],"bestwish.lol":[10],"bostoncommons.net":[5,105],"bysebuho.com":[10,173,178],"callofwar.com":[201],"caracol.com.co":[47,259],"cbr.com":[47,199],"cellmapper.net":[143,144],"choralia.net":[163,164],"classicreload.com":[66],"clik.pw":[8],"coloradohometownweekly.com":[293],"comidacaseira.me":[159],"comunidadgzone.es":[44],"coverapi.space":[10],"crackle.com":[166],"ctrl.blog":[51],"dagensnytt.com":[180],"dailyfreebits.com":[61],"dailystar.co.uk":[264,265,294],"dataunlocker.com":[274,275,276],"dbupatriots.com":[111],"dbupatriots.org":[111],"demae-can.com":[260],"dhtpre.com":[207],"dichvureviewmap.com":[47],"dktechnicalmate.com":[71,127,135,136],"donk69.com":[75],"downev.com":[47],"drivers.plus":[133],"dropdrive.rip":[131],"dutchycorp.*":[20,71,80,81],"dziennikbaltycki.pl":[120],"ebook3000.com":[12],"eio.io":[20,22,64,97],"elamigosgamez.com":[29],"elitegoltv.org":[8],"embed4me.com":[46,220],"embedtv.best":[253],"endbasic.dev":[283],"entertainment-focus.com":[1,92,93],"etoland.co.kr":[277,278,279,280,281,282],"ewybory.eu":[243],"f16px.com":[10,178],"fdownloader.net":[183],"fembed.*":[10,12,41,52],"ffmovies.*":[10,108],"firmy.cz":[247,248],"flixbaba.com":[137],"footybite.to":[24],"foreversparkly.com":[1,92,93],"forum.dji.com":[268,269],"fosslinux.com":[130],"freepasses.org":[145,156],"freepikdownloader.com":[155],"freshremix.net":[154],"frogogo.ru":[273],"fstore.biz":[19,20,34],"fuck-beeg.com":[77,78],"fuckundies.com":[27,77,78],"fxstreet-id.com":[277,278,279,280,281,282],"gamecopyworld.*":[74],"gametop.com":[85],"gazetalubuska.pl":[120],"gbsagbo.com":[28],"ge-map-overlays.appspot.com":[13,72],"gentside.com":[30],"gigaho.com":[115],"gobison.com":[111],"godlike.com":[217],"godriveplayer.com":[10],"goyabu.us":[173],"gp24.pl":[120],"grantorrents.*":[23],"gsurl.*":[94],"guessthephrase.xyz":[221],"hardcoreluv.com":[40],"hbrfrance.fr":[30],"heimporno.com":[106],"hentaihaven.*":[228],"hentaihaven.xxx":[10,116,141,174,175,176,177],"hieunguyenphoto.com":[69,182],"home-xxx-videos.com":[21],"huoqwk.com":[225],"hurawatch.*":[10],"imageshimage.com":[109],"imgsto.*":[36],"interestingengineering.com":[244,245],"inxxx.com":[157],"iogames.space":[272],"jkanime.*":[10],"juba-get.com":[95],"kingstreamz.site":[185],"kitapsan.com.tr":[297],"kkscript.com":[222],"lanjutkeun.*":[39],"leagueofgraphs.com":[69,181],"leak.sx":[147,148],"legendsofmodding.org":[233],"lifematome.blog":[146],"liveon.*":[9],"lkc21.net":[10,25],"losporn.org":[6,10,285],"ludigames.com":[128],"luzernerzeitung.ch":[84],"maggotdrowning.com":[214],"majikichi.com":[277,278,279,280,281,282],"manga1000.*":[149],"manhuatop.org":[46],"marketplace.nvidia.com":[271],"mashable.com":[295],"mathplayground.com":[198,234,235,236],"mathstutor.life":[47],"mcall.com":[293],"mdplay.top":[10,173,178],"mhn.quest":[69],"midwestconference.org":[111],"miltonfriedmancores.org":[48],"missavtv.com":[117,137],"modelisme.com":[83],"motorradonline.de":[11],"moviesdl.cc":[227],"movix.blog":[10],"movstube.net":[14,37],"mrpiracy.*":[5,10,112],"musiclutter.xyz":[16],"myhentaigallery.com":[224],"myperfectweather.com":[188],"naturalbd.com":[68],"netzwelt.de":[277,278,279,280,281,282],"njavtv.com":[216],"nkunorse.com":[111],"notebookcheck-ru.com":[86],"novohot.com":[25],"nowinstock.net":[286,287,288],"nulledteam.com":[57],"nvidia.com":[270],"nwusports.com":[111],"nyaa.land":[10],"o2.pl":[138],"onworks.net":[126],"openloadmovies.*":[25],"orovillemr.com":[67,293],"outdoormatome.com":[277,278,279,280,281,282],"ovcsports.com":[111],"pak-mcqs.net":[200],"paranormal-ch.com":[277,278,279,280,281,282],"partner.nonamejose.sx":[249,250],"paypal.com":[289],"picksandparlays.net":[277,278,279,280,281,282],"picturelol.com":[10,18],"pilotonline.com":[293],"pimpandhost.com":[187],"pirateblue.com":[111],"pirateblue.net":[111],"pirateblue.org":[111],"playcast.click":[10],"player.euroxxx.net":[10],"poranny.pl":[120],"pornhost.com":[32,33],"pornincest.net":[232],"pornoreino.com":[8,18],"pornretro.xyz":[106],"poscitechs.*":[185],"powv1deo.*":[7,10,12,208,209,210,211,212],"preisjaeger.at":[292],"pressian.com":[277,278,279,280,281,282],"programsolve.com":[132],"qualityrental.com":[297],"radio.zone":[160],"radiotimes.com":[3],"realmadryt.pl":[153],"recipahi.com":[127,135,136,151],"redporno.cz":[6],"rentbyowner.com":[124],"reporterpb.com.br":[213],"repretel.com":[158],"rolltide.com":[111],"romfirmware.com":[114],"royaledudes.io":[184],"rsrlink.in":[132],"safetxt.net":[28],"sagewater.com":[162],"santafenewmexican.com":[223],"sexroute.net":[106],"sexvid.*":[18,90,91],"showdownforrelief.com":[111],"speedweek.com":[229],"spokesman.com":[107],"sport890.com.uy":[195],"stagatvfiles.com":[10,79,142],"stardima.com":[237],"stiletv.it":[76],"strand-co.com":[296],"stre4mpay.one":[10,231],"streamcash.to":[10,240,241,242,254,255,256,257],"stronakobiet.pl":[120],"studyinghuman6js.shop":[161],"subtorrents.*":[0,4,26,54,62,63],"thechroniclesofhome.com":[1,92,93],"thedaddy.*":[197],"theroot.com":[258],"thisisrussia.io":[10],"thousandbabes.com":[25],"tiz-cycling.*":[122],"to.com.pl":[120],"touchgal.ink":[290],"toureiffel.paris":[266],"trigonevo.com":[71,145],"tsubasa.im":[73],"tsz.com.np":[219],"tubepornclassic.com":[98,99,100,101,102,103,104],"ubbulls.com":[111],"underhentai.net":[19,125],"updato.com":[35,49],"uploadboy.com":[150],"ustreasuryyieldcurve.com":[134],"video.genyt.net":[10],"videyx.cam":[55,70,226],"vidlii.com":[88,111,123],"vidlink.pro":[17,46,89,202,203,204],"vippers.jp":[277,278,279,280,281,282],"vod.pl":[152],"vpntester.org":[140],"vstdrive.in":[96],"vvvvid.it":[110],"warps.club":[118],"watchmoviesrulz.com":[10],"watchseries.unblocked.*":[4],"wco.tv":[262],"webbro.*":[25],"webmaal.cfd":[185],"webseriessex.com":[31,71,129],"webtor.io":[10],"whisperingauroras.com":[25],"windowcleaningforums.co.uk":[2],"wishfast.top":[38],"worldfreeware.com":[53],"wort-suchen.de":[277,278,279,280,281,282],"www.twitch.tv":[50],"xhamster5.*":[167,168,169,170,171,172],"xhbranch5.com":[167,168,169,170,171,172],"xhchannel.com":[167,168,169,170,171,172],"xhofficial.com":[167,168,169,170,171,172],"xmovies08.org":[42],"xnxxcom.xyz":[40,189,190,191,192,193,194],"xsz-av.com":[10],"xxxmom.net":[284],"xxxvideo.asia":[77,78],"y2down.cc":[10],"yairalon.com.br":[297],"yellowblissroad.com":[43],"ymix.to":[238,239],"zee24taas.com":[251],"zee5.com":[186,261],"zootube1.com":[58,59,60]};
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
