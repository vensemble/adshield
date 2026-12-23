// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["set-constant","ytInitialPlayerResponse.playerAds","undefined"],
    ["set-constant","ytInitialPlayerResponse.adPlacements","undefined"],
    ["set-constant","ytInitialPlayerResponse.adSlots","undefined"],
    ["set-constant","playerResponse.adPlacements","undefined"],
    ["json-prune","playerResponse.adPlacements playerResponse.playerAds playerResponse.adSlots adPlacements playerAds adSlots important"],
    ["json-prune-fetch-response","reelWatchSequenceResponse.entries.[-].command.reelWatchEndpoint.adClientParams.isAd entries.[-].command.reelWatchEndpoint.adClientParams.isAd","","propsToMatch","url:/reel_watch_sequence?"],
    ["json-prune","entries.[-].command.reelWatchEndpoint.adClientParams.isAd"],
    ["json-prune","enabled","force_disabled"],
    ["prevent-fetch","adsbygoogle"],
    ["noeval"],
    ["abort-on-property-read","navigator.userAgent"],
    ["abort-on-property-read","__eiPb"],
    ["prevent-setTimeout","adb"],
    ["prevent-setTimeout","show"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["nowebrtc"],
    ["abort-on-property-write","_sp_"],
    ["abort-on-property-read","_sp_.mms.startMsg"],
    ["abort-on-property-read","LieDetector"],
    ["abort-on-property-write","Fingerprint2"],
    ["nano-setTimeout-booster","_0x","*"],
    ["prevent-xhr","doubleclick"],
    ["remove-node-text","script","Promise"],
    ["abort-on-property-read","open"],
    ["prevent-addEventListener","load","onload"],
    ["abort-on-property-read","exoNoExternalUI38djdkjDDJsio96"],
    ["prevent-window-open"],
    ["abort-current-script","$","window.open"],
    ["abort-on-property-write","adcashMacros"],
    ["prevent-xhr","googlesyndication"],
    ["set-constant","Object.prototype.hideAds","true"],
    ["abort-on-property-read","Adcash"],
    ["remove-node-text","script","/adbl/i"],
    ["prevent-addEventListener","","_0x"],
    ["abort-current-script","$","AdBlocker"],
    ["abort-on-property-read","runAdblock"],
    ["prevent-setTimeout","admc"],
    ["abort-current-script","document.createElement","admc"],
    ["abort-on-property-write","Adcash"],
    ["abort-on-property-read","ExoLoader"],
    ["remove-attr","onclick"],
    ["nano-setInterval-booster"],
    ["set-constant","blurred","false"],
    ["set-constant","flashvars.adv_pre_src"],
    ["abort-on-property-write","ads_priv"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["abort-current-script","$","Adblock"],
    ["abort-on-property-read","AaDetector"],
    ["remove-node-text","script","window.open"],
    ["abort-current-script","Math","XMLHttpRequest"],
    ["set-constant","flashvars.adv_pre_vast"],
    ["prevent-addEventListener","getexoloader"],
    ["set-constant","globalThis","null"],
    ["abort-on-property-read","NREUM"],
    ["abort-current-script","atob","decodeURIComponent"],
    ["abort-on-property-read","ExoLoader.addZone"],
    ["abort-on-property-read","console.clear"],
    ["abort-on-property-read","CustomEvent"],
    ["abort-on-property-read","exoJsPop101"],
    ["abort-on-property-read","popjs.init"],
    ["prevent-setTimeout","nextFunction","250"],
    ["prevent-addEventListener","click","preventDefault"],
    ["prevent-addEventListener","load","2000"],
    ["abort-current-script","document.querySelectorAll","popMagic"],
    ["abort-on-property-read","__Y"],
    ["set-constant","$.fx.off","true"],
    ["prevent-setTimeout","nextFunction","2000"],
    ["prevent-addEventListener","load","nextFunction"],
    ["prevent-window-open","_blank"],
    ["abort-current-script","getCookie"],
    ["prevent-addEventListener","","history.go"],
    ["abort-current-script","is_noadblock","window.location"],
    ["set-constant","showAds","true"],
    ["prevent-fetch","googlesyndication"],
    ["prevent-setTimeout","/adbl/i"],
    ["abort-current-script","$","show"],
    ["abort-on-property-write","adBlockDetected"],
    ["set-constant","cxStartDetectionProcess","noopFunc"],
    ["abort-on-property-read","Abd_Detector"],
    ["nano-setInterval-booster","counter","2000"],
    ["prevent-setTimeout","css_class"],
    ["abort-current-script","JSON.parse","atob"],
    ["abort-on-property-read","require"],
    ["abort-on-property-read","_sp_"],
    ["prevent-addEventListener","/^(?:click|mousedown)$/","_0x"],
    ["abort-on-property-read","app_vars.force_disable_adblock"],
    ["abort-on-property-read","googletag"],
    ["set-constant","atob","noopFunc"],
    ["prevent-addEventListener","","Date"],
    ["set-constant","CnnXt.Event.fire","noopFunc"],
    ["prevent-setTimeout","adblock"],
    ["abort-current-script","Object.assign","popunder"],
    ["abort-current-script","document.getElementById","ad_block"],
    ["set-constant","time","0"],
    ["abort-current-script","eval","replace"],
    ["abort-on-property-read","_pop"],
    ["set-constant","adblockDetector","trueFunc"],
    ["set-constant","flashvars.protect_block"],
    ["set-constant","flashvars.video_click_url","undefined"],
    ["prevent-setTimeout","google_jobrunner"],
    ["prevent-fetch","ads"],
    ["prevent-fetch","doubleclick","length:10","{\"type\":\"cors\"}"],
    ["prevent-setTimeout","null","4000"],
    ["abort-current-script","addEventListener","nextFunction"],
    ["prevent-setTimeout","()","15000"],
    ["abort-current-script","String.fromCharCode","atob"],
    ["set-constant","adBlockDetected","noopFunc"],
    ["prevent-setTimeout","innerHTML"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["abort-on-property-write","spot"],
    ["prevent-xhr","ads"],
    ["set-constant","adblockEnabled","false"],
    ["set-constant","is_adblocked","false"],
    ["abort-current-script","spr"],
    ["abort-current-script","atob","encodeURIComponent"],
    ["abort-on-stack-trace","Math","inlineScript"],
    ["abort-on-property-read","popjs"],
    ["set-constant","pop_target","null"],
    ["set-constant","is_banner","true"],
    ["abort-on-property-write","showMsgAb"],
    ["abort-current-script","Date","='\\x"],
    ["abort-current-script","document.head.appendChild","='\\x"],
    ["prevent-setTimeout","offsetWidth"],
    ["abort-on-property-write","cancelAdBlocker"],
    ["abort-current-script","Math.round","zonefile"],
    ["abort-on-property-read","b2a"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["set-constant","foundation.adPlayer.bitmovin","{}"],
    ["set-constant","window.__gv_org_tfa","undefined"],
    ["set-constant","getHomadConfig","noopFunc"],
    ["prevent-addEventListener","DOMContentLoaded","btoa"],
    ["remove-attr","href","a#clickfakeplayer"],
    ["prevent-addEventListener","","show"],
    ["prevent-addEventListener","/.?/","popMagic"],
    ["prevent-setTimeout","checkSiteNormalLoad"],
    ["prevent-setTimeout",".show","1000"],
    ["abort-on-property-write","c325"],
    ["prevent-setInterval",".hide"],
    ["abort-current-script","$","localStorage"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["noeval-if","deblocker"],
    ["json-prune","props.sponsoredAlternative"],
    ["abort-on-stack-trace","document.querySelector","/showModal|chooseAction|doAction|callbackAdsBlocked/"],
    ["abort-current-script","String.fromCharCode","fetch"],
    ["prevent-addEventListener","DOMContentLoaded","window.open"],
    ["prevent-addEventListener","click","_shouldProcessLink"],
    ["remove-node-text","script","deblocker"],
    ["remove-node-text","script","adb"],
    ["remove-node-text","#text","PR:"],
    ["set-local-storage-item","adf_plays","2"],
    ["replace-node-text","script","adv_","","condition","flashvars"],
    ["abort-on-stack-trace","String.prototype.charCodeAt","$"],
    ["prevent-addEventListener","error"],
    ["remove-node-text","script","/$.*(css|oncontextmenu)/"],
    ["remove-node-text","script","onerror"],
    ["prevent-setTimeout","/AdBlock/i"],
    ["set-constant","blockingAds","false"],
    ["remove-cookie","ab"],
    ["remove-node-text","script","Exo"],
    ["abort-on-stack-trace","setTimeout","ads"],
    ["set-constant","HTMLImageElement.prototype.onerror","undefined"],
    ["remove-class","rodo","body.rodo"],
    ["set-constant","rodo.checkIsDidomiConsent","noopFunc"],
    ["remove-node-text","script","Ads"],
    ["remove-node-text","script","detect"],
    ["replace-node-text","script","/if\\(.&&.\\.target\\)/","if(false)"],
    ["abort-current-script","Math","localStorage['\\x"],
    ["prevent-addEventListener","click","document.createElement"],
    ["prevent-addEventListener","click","ShouldShow"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["json-prune","result.responses.[].response.result.cards.[-].data.offers"],
    ["prevent-setTimeout","ADB"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["set-constant","testerli","false"],
    ["abort-current-script","Math","/window\\['(?:\\\\x[0-9a-f]{2}){2}/"],
    ["abort-current-script","JSON.parse","showTrkURL"],
    ["noeval-if","/popunder/i"],
    ["prevent-setTimeout","readyWait"],
    ["abort-on-property-read","document.body.style.backgroundPosition"],
    ["prevent-window-open","?key="],
    ["set-constant","onloadUI","noopFunc"],
    ["remove-node-text","script","popundersPerIP"],
    ["abort-current-script","document.readyState","callbackAdsBlocked"],
    ["set-local-storage-item","adDisplayed","$remove$"],
    ["prevent-fetch","/adinplay|googlesyndication/"],
    ["prevent-fetch","/ethicalads\\.io|nitropay\\.com/"],
    ["set-constant","HTMLImageElement.prototype.onload","undefined"],
    ["prevent-addEventListener","load","img"],
    ["set-constant","Image.prototype.complete","false"],
    ["set-constant","Element.prototype.getBoundingClientRect","undefined"],
    ["prevent-setTimeout",".length"],
    ["set-constant","HTMLImageElement.prototype.naturalWidth","240"],
    ["remove-node-text","script","/adserverDomain|\\);break;case /"],
    ["set-constant","HTMLScriptElement.prototype.onerror","undefined"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["noeval-if","adsbygoogle"],
    ["set-constant","Object.prototype.DetectByGoogleAd","noopFunc"],
    ["abort-current-script","onload","localStorage"],
    ["remove-node-text","script","navigator.userAgent"],
    ["abort-on-property-read","document.documentElement.clientWidth"],
    ["prevent-xhr","taboola"],
    ["prevent-fetch","fundingchoicesmessages"],
    ["json-prune-fetch-response","configs.*.properties.componentConfigs.slideshowConfigs.*.interstitialNativeAds","","propsToMatch","url:/config"],
    ["json-prune-fetch-response","*","list.[].link.kicker","propsToMatch","/content/v1/cms/api/amp/Document"],
    ["json-prune-fetch-response","properties.tiles.[-].isAd","","propsToMatch","/mestripewc/default/config"],
    ["abort-current-script","Math.random","ExoLoader"],
    ["abort-on-property-write","afStorage"],
    ["abort-on-property-read","jwplayer.vast"],
    ["abort-on-property-write","Fingerprent2"],
    ["nano-setTimeout-booster","grecaptcha.ready","*"],
    ["prevent-setTimeout","test.remove","100"],
    ["set-constant","isAdb","false"],
    ["prevent-setTimeout","adBlockerModal"],
    ["noeval-if","style.display"],
    ["prevent-fetch","mode:no-cors"],
    ["prevent-fetch","googlesyndication","length:40000-60000"],
    ["prevent-fetch","googlesyndication","method:HEAD mode:no-cors"],
    ["remove-node-text","script","videoList"],
    ["prevent-fetch","/rekaa"],
    ["prevent-addEventListener","click","PopURL"],
    ["prevent-addEventListener","DOMContentLoaded","checkAdBlocker"],
    ["set-constant","uas","[]"],
    ["prevent-setTimeout","/createElement|addEventListener|clientHeight/"],
    ["set-constant","uberad_mode"],
    ["prevent-window-open","!notunmovie"],
    ["replace-node-text","script","playerUnlocked = false","playerUnlocked = true"],
    ["set-constant","flashvars.adv_pre_url"],
    ["prevent-addEventListener","click","_pop"],
    ["prevent-setInterval","window.open"],
    ["prevent-setInterval","._$"],
    ["prevent-setTimeout","._$"],
    ["remove-attr","onerror","img[onerror]","stay"],
    ["prevent-setInterval","localStorage["],
    ["prevent-setTimeout","window.getComputedStyle"],
    ["set-session-storage-item","adblockDismissed","1"],
    ["json-prune-fetch-response","*.*","","propsToMatch","/api/banners"],
    ["prevent-addEventListener","DOMContentLoaded","checkBanners"],
    ["prevent-setTimeout","._$","2000"],
    ["prevent-setInterval","._$","3000"],
    ["replace-node-text","script","if (!prerollPlayed)","if(!prerollPlayed){prerollPlayed=true;prerollActive=true;startMainVideo();}if (false)"],
    ["replace-node-text","script","video.onclick = null;"],
    ["set-constant","__kbAdBait","true"],
    ["set-constant","foxizParams.adDetectorMethod"],
    ["replace-node-text","script","const _ad","const _ad = undefined; const ad"],
    ["set-cookie","popupAdSeen","3","","reload","1"],
    ["prevent-window-open","!comix."],
    ["set-constant","OffscreenCanvas.prototype.getContext","undefined"],
    ["abort-on-stack-trace","Image",".js"],
    ["abort-on-stack-trace","Element.prototype.removeChild","/blocked|tick/"],
    ["set-constant","Object.prototype.adService.initialize","noopFunc"],
    ["set-constant","ga","noopFunc"],
    ["nano-setTimeout-booster","isPeriodic","*"],
    ["nano-setTimeout-booster","b()","3000"],
    ["nano-setTimeout-booster","ads","*"],
    ["set-constant","sensorsDataAnalytic201505","{}"],
    ["set-constant","sensorsDataAnalytic201505.init","noopFunc"],
    ["set-constant","sensorsDataAnalytic201505.quick","noopFunc"],
    ["set-constant","sensorsDataAnalytic201505.track","noopFunc"],
    ["prevent-fetch","cloudflare.com/cdn-cgi/trace"],
    ["set-constant","gtm","{}"],
    ["set-constant","gtm.trackEvent","noopFunc"],
    ["set-constant","Object.prototype.disablecommercials","true"],
    ["set-constant","Object.prototype._autoPlayOnlyWithPrerollAd","false"],
    ["replace-node-text","script","document.querySelectorAll","window.addEventListener(\"load\",()=>{if(!document.querySelector(\"section[class^='ShowComicViewer-module-scss-module']\")){return;}const script=document.createElement(\"script\");script.src=\"https://cdn.viafoura.net/entry/index.js\";document.head.appendChild(script)});document.querySelectorAll"],
    ["set-constant","_hjSettings","undefined"],
    ["set-constant","google_tag_manager","undefined"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["href-sanitizer","a[href^=\"https://deeplink.musescore.com/redirect?to=http\"]","?to"],
    ["set-local-storage-item","/^rt_/","$remove$"],
    ["href-sanitizer","a[href^=\"https://drivevideo.xyz/link?link=http\"]","?link"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"u=http\"]:is([href*=\".com/c/\"],[href*=\".io/c/\"],[href*=\".net/c/\"],[href*=\"?subId1=\"],[href^=\"https://affportal.bhphoto.com/dl/redventures/?\"])","?u"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"url=http\"]:is([href^=\"https://cc.\"][href*=\".com/v1/otc/\"],[href^=\"https://go.skimresources.com\"],[href^=\"https://go.redirectingat.com\"],[href^=\"https://invol.co/aff_m?\"],[href^=\"https://shop-links.co/link\"],[href^=\"https://track.effiliation.com/servlet/effi.redir?\"],[href^=\"https://atmedia.link/product?url=http\"],[href^=\"https://track.flexlinks\"],[href^=\"https://www.\"][href*=\".com/t/\"],[href*=\".prsm1.com/r?\"],[href*=\".com/click-\"],[href*=\".net/click-\"],a[href*=\".com/t/t?a=\"],[href*=\".com/a.ashx?\"],a[href*=\".dk/t/t?a=\"])","?url"],
    ["href-sanitizer","body a[href^=\"https://sspai.com/link?target=http\"]","?target"],
    ["set-constant","flashvars.event_reporting"],
    ["remove-cookie","kt_qparams"],
    ["remove-cookie","kt_referer"],
    ["remove-cookie","MicrosoftApplicationsTelemetryDeviceId","when","scroll keydown"],
    ["remove-cookie","kt_ips"],
    ["set-local-storage-item","uuid","$remove$"],
    ["remove-cookie","anonymous_user_id"],
    ["set-local-storage-item","RC_PLAYER_USER_ID","$remove$"],
    ["remove-cookie","/articlesRead|previousPage/"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["remove-cookie","/^DEVICEFP/"],
    ["trusted-set-cookie","DEVICEFP","00000000000","","","domain",".hoyoverse.com"],
    ["trusted-set-cookie","DEVICEFP_SEED_ID","","0","","domain",".hoyoverse.com"],
    ["trusted-set-cookie","DEVICEFP_SEED_TIME","","0","","domain",".hoyoverse.com"],
    ["abort-current-script","fetch","_0x","/^data:/"],
    ["abort-on-property-write","ai_front"],
  ];
  const HOSTS = {"123movieshub.*":[81],"3dzip.org":[21,99,101,102],"4live.online":[226],"4tube.com":[39,44],"4tube.live":[26,228],"680thefan.com":[289],"7daystodiemods.com":[126],"9animes.ru":[29],"adultdeepfakes.com":[150,151],"ahmedmode.*":[13],"alaskananooks.com":[127],"alternativeto.net":[142],"ambonkita.com":[76],"anime-i.com":[66],"anime-odcinki.pl":[72,95],"animixstream.com":[26],"anitube.*":[58,106,131],"anitube.us":[178],"anitube.vip":[178,206],"anitube22.vip":[206],"antenasports.ru":[81],"apkdelisi.net":[147],"aranzulla.it":[10],"b3infoarena.in":[62],"bamgosu.site":[272,273,274,275,276,277],"bananamovies.org":[280],"besthugecocks.com":[45],"betweenjpandkr.blog":[149],"bolighub.dk":[270,271],"brainzaps.tv":[68],"brasilsimulatormods.com":[140],"browser.lol":[199,239],"brushnewstribune.com":[293],"bsierad.com":[76],"btdb.*":[23,33,56,88],"bypass.city":[31],"bypass.link":[73],"bysekoze.com":[26,178,183],"bysewihe.com":[26,178,183],"caesarjaco.co.id":[298,299],"cambro.io":[203],"camcam.cc":[8],"camwhorez.tv":[43,50,97,232],"canberratimes.com.au":[77],"carryflix.com":[220],"carryflix.icu":[126],"ciudadgamer.com":[115],"cokcok.stream":[249],"coloradodaily.com":[293],"comix.*":[238],"comix.li":[251],"comix.st":[251],"comix.to":[26,233,234,235,236,237,243,244],"comix.ws":[251],"computerfrage.net":[272,273,274,275,276,277],"counterstrike-hack.leforum.eu":[184],"crazygames.com":[190],"cwtvembeds.com":[26,97,98],"daddylive.*":[15,26,47,82,198,212],"daddylivestream.com":[198],"darkwanderer.net":[13],"decompiler.com":[153,161,191,192,193,194,195,196,197,252,253,254],"denofgeek.com":[14],"desiupload.*":[69,70],"dstat.space":[241,242],"dvd-flix.com":[160],"dz4soft.*":[9,62],"dziennikzachodni.pl":[133],"earn.punjabworks.com":[32],"embedwish.com":[64,154],"erothots.co":[26],"eservice.directauto.com":[265,266],"eurotruck2.com.br":[67],"faceittracker.net":[207],"festyy.com":[52,53],"file4go.*":[92,93],"file4go.com":[178],"filemooon.top":[26,180,181,182],"filesharing.io":[120],"filext.com":[166],"filmweb.pl":[48,162,163,164],"firstasianpussy.com":[108,109],"flixhub.co":[230],"focus.de":[7,17,129],"footballtransfer.com.ua":[272,273,274,275,276,277],"footballtransfer.ru":[272,273,274,275,276,277],"freepublicporn.com":[51,159],"fxstreet-vn.com":[272,273,274,275,276,277],"gamedrive.*":[61,94,126,143,144,145,146],"ganool.*":[15,84],"gazetawroclawska.pl":[133],"gocomics.com":[269],"godtube.com":[86],"goldderby.com":[16],"gometrostate.com":[127],"gorecenter.com":[126],"gradehgplus.com":[227],"greenarrowtv.com":[11,121,122],"gulf-up.com":[47],"hacchaka.net":[272,273,274,275,276,277],"hackstore.me":[114],"hawaiiathletics.com":[127],"hd-tch.com":[103],"hdfilmcehennemi2.cx":[189],"heavyfetish.com":[43,284,285,286,288],"hentai2w.com":[51,211],"hesgoal-live.io":[24],"hoyoverse.com":[295,296,297],"hwreload.it":[75],"icgaels.com":[127],"ici.radio-canada.ca":[291],"illicoporno.com":[113],"imgoutlet.*":[19,26,57,58],"ipamod.com":[141],"isekaipalace.com":[72],"kamababa.desi":[204],"kickbd.org":[199,247],"king-pes.*":[24],"kingjav.biz":[245,246],"kinmaweb.jp":[272,273,274,275,276,277],"klyker.com":[201],"kstatewomenshoops.com":[127],"kstatewomenshoops.net":[127],"kstatewomenshoops.org":[127],"letemsvetemapplem.eu":[223,224],"limetorrents.*":[18,24,26,33,49,91],"livingstondaily.com":[83],"loawa.com":[272,273,274,275,276,277],"loptelink.com":[42],"magesy.blog":[74],"mail.yahoo.com":[90,176,177],"makeuseof.com":[73,200,292],"manhuarmmtl.com":[220],"mathplayzone.com":[272,273,274,275,276,277],"metin2alerts.com":[73],"miniurl.*":[42,85],"mobygames.com":[282],"morrisvillemustangs.com":[127],"moviefone.com":[16],"moviepilot.de":[20,21,22],"moviesrulzfree.*":[26],"movs4u.*":[33],"msn.com":[287],"mtg-print.com":[100],"musescore.com":[278,279],"musicbusinessworldwide.com":[229],"neoxsoftworks.eu":[240],"nexusmods.com":[157,158],"nmb48-mtm.com":[272,273,274,275,276,277],"nowtv.com.tr":[96],"npb-news.com":[272,273,274,275,276,277],"nxxn.live":[26,228],"oeffentlicher-dienst.info":[179],"officegamespot.com":[125],"oimsmosy.fun":[26,167],"omavs.com":[127],"onemanhua.com":[134,135],"onle.co":[41],"onlinevideoconverter.*":[26],"oranhightech.com":[124],"oraridiapertura24.it":[272,273,274,275,276,277],"orusoku.com":[272,273,274,275,276,277],"otakomu.jp":[272,273,274,275,276,277],"ottawasun.com":[255],"oxy.*":[27,138,139],"pashplus.jp":[272,273,274,275,276,277],"pcgamez-download.com":[116],"pcgeeks-games.com":[148],"pelispedia24.*":[26,132],"pes6.es":[202],"pesktop.com":[26],"pixabay.com":[290],"play-games.com":[111],"playboy.de":[16],"player.rtl2.de":[130],"playrust.io":[88],"playtube.tv":[26],"poplinks.*":[147,155,156],"pornflip.com":[23,118],"pornkai.com":[137],"pornovka.cz":[100],"portevergladeswebcam.com":[107],"powstream.*":[26],"powvldeo.*":[19,26,28,213,214,215,216,217],"premio.io":[264],"pro.iqsmartgames.com":[26],"proxytpb.*":[84],"qlinks.eu":[42],"radio-osterreich.at":[272,273,274,275,276,277],"rarbg.how":[225],"readingeagle.com":[293],"redensarten-index.de":[12,119],"redtub.live":[26,228],"reportera.co.kr":[272,273,274,275,276,277],"revealname.com":[65],"rjno1.com":[205],"sampledrive.org":[219],"sankakucomplex.com":[30],"satcesc.com":[80],"scriptsrbx.com":[29],"sembunyi.in":[117],"share.hntv.tv":[260,261,262,263],"sheknows.com":[281],"shemalepower.xyz":[26],"shutupandgo.travel":[11,121,122],"siamfishing.com":[71],"sledujfilmy.io":[250],"soft112.com":[41],"sportea.link":[187],"sportlive.*":[40],"sspai.com":[283],"steamcrackedgames.com":[26],"stern.de":[14,128],"storefront.com.ng":[13],"streamflash.sx":[231],"streamingworld.*":[19,47,54],"sunporno.com":[25,55],"techacrobat.com":[76],"tekniikanmaailma.fi":[267,268],"teracourses.com":[218],"theacc.com":[127],"thefastlaneforum.com":[136],"thememypc.net":[78,79],"theonion.com":[256,258,259],"thepiratebay.*":[59,84,110],"thepiratebay.org":[19],"thetelegraphandargus.co.uk":[16],"thotchicks.com":[26],"tonspion.de":[104],"topmovies.*":[26],"tornadomovies.*":[87],"torrentgalaxy.*":[152],"totaldebrid.*":[60],"tusachmanga.com":[68],"ufret.jp":[272,273,274,275,276,277],"uhdwalls.com":[248],"uiiumovie.*":[188],"ukdevilz.com":[63],"ukiahdailyjournal.com":[89,293],"unite-guide.com":[165],"universityequality.com":[73],"unlockxh4.com":[170,171,172,173,174,175],"upns.*":[26,168],"uupbom.com":[26],"vdl.np-downloader.com":[185],"vgamerz.com":[11,121,122],"voipreview.org":[112],"vortez.net":[26,46],"watcho.com":[257],"wcoanimedub.tv":[99],"webcamsdolls.com":[123],"windsorstar.com":[255],"wkusports.com":[127],"word-grabber.com":[272,273,274,275,276,277],"wowescape.com":[8],"www.hoyoverse.com":[294],"www.msn.com":[208,209,210,222],"xhadult2.com":[170,171,172,173,174,175],"xmovie.pro":[108,109],"xopenload.me":[280],"xopenload.net":[280],"xopenload.pw":[280],"xpaja.net":[105],"xvideos.com":[26,169],"xxxjapaneseporntube.com":[108,109],"youtubekids.com":[0,1,2,3,4,5,6],"yts.*":[15,26,33,35,36,37,38],"yumacs.com":[127],"zakzak.co.jp":[272,273,274,275,276,277],"zone.msn.com":[221],"zonebourse.com":[34,186]};
  const EXCEPT = {"daddylive.link":[82],"oxy.edu":[27,138,139],"www.hoyoverse.com":[295,296,297]};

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
