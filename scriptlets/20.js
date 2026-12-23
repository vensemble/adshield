// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["noeval"],
    ["abort-on-property-read","__eiPb"],
    ["prevent-setTimeout","adb"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["nowebrtc"],
    ["abort-on-property-write","_sp_"],
    ["abort-on-property-read","_sp_.mms.startMsg"],
    ["abort-on-property-read","retrievalService"],
    ["abort-on-property-read","LieDetector"],
    ["abort-on-property-read","ExoLoader.serve"],
    ["abort-on-property-read","open"],
    ["prevent-addEventListener","load","onload"],
    ["abort-on-property-read","exoNoExternalUI38djdkjDDJsio96"],
    ["prevent-window-open"],
    ["nofab"],
    ["abort-current-script","$","window.open"],
    ["abort-on-property-read","SBMGlobal.run.gramCallback"],
    ["prevent-xhr","googlesyndication"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["remove-node-text","script","/adbl/i"],
    ["prevent-addEventListener","","_0x"],
    ["abort-current-script","jQuery","TestAdBlock"],
    ["abort-on-property-read","ExoLoader"],
    ["abort-on-property-read","loadTool"],
    ["abort-on-property-write","cticodes"],
    ["abort-on-property-write","imgadbpops"],
    ["abort-current-script","document.getElementById","document.write"],
    ["nano-setTimeout-booster","redirect","4000"],
    ["nano-setInterval-booster"],
    ["set-constant","blurred","false"],
    ["abort-on-property-read","decodeURI"],
    ["set-constant","showPopunder","false"],
    ["abort-on-property-write","IS_ADBLOCK"],
    ["set-constant","page_params.holiday_promo","true"],
    ["abort-on-property-write","ads_priv"],
    ["set-constant","adsEnabled","true"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["abort-on-property-read","adBlockDetected"],
    ["abort-on-property-read","mz"],
    ["abort-on-property-read","AaDetector"],
    ["popads-dummy"],
    ["abort-current-script","ExoLoader"],
    ["abort-current-script","Math","XMLHttpRequest"],
    ["set-constant","flashvars.adv_pre_vast"],
    ["set-constant","flashvars.adv_pre_vast_alt"],
    ["set-constant","x_width","1"],
    ["prevent-addEventListener","getexoloader"],
    ["prevent-addEventListener","","pop"],
    ["set-constant","adblock","false"],
    ["abort-on-property-read","ads.pop_url"],
    ["set-cookie","popunder_stop","1"],
    ["abort-current-script","atob","decodeURIComponent"],
    ["set-constant","console.clear","undefined"],
    ["set-constant","check_adblock","true"],
    ["abort-current-script","document.createElement","l.parentNode.insertBefore(s"],
    ["abort-on-property-read","addElementToBody"],
    ["nano-setTimeout-booster","seconds"],
    ["nano-setInterval-booster","clearInterval"],
    ["abort-current-script","addEventListener","-0x"],
    ["abort-on-property-write","closeMyAd"],
    ["abort-on-property-write","smrtSP"],
    ["prevent-setTimeout","nextFunction","250"],
    ["prevent-addEventListener","load","2000"],
    ["abort-current-script","jQuery","pp12"],
    ["abort-on-property-read","__Y"],
    ["abort-current-script","jQuery","btoa"],
    ["abort-current-script","btoa","BOOTLOADER_LOADED"],
    ["set-constant","console.clear","noopFunc"],
    ["prevent-setTimeout","nextFunction","2000"],
    ["abort-on-property-read","popMagic.init"],
    ["prevent-addEventListener","load","nextFunction"],
    ["abort-on-property-write","smrtSB"],
    ["prevent-window-open","_blank"],
    ["abort-current-script","getCookie"],
    ["set-constant","showAds","true"],
    ["prevent-fetch","googlesyndication"],
    ["abort-on-property-write","adBlockDetected"],
    ["abort-current-script","document.getElementById","adblock"],
    ["prevent-setTimeout","()","50"],
    ["abort-on-property-read","mm"],
    ["prevent-fetch","method:HEAD"],
    ["set-constant","safelink.adblock","false"],
    ["abort-on-property-write","xhr.prototype.realSend"],
    ["prevent-addEventListener","/^(?:click|mousedown)$/","_0x"],
    ["abort-on-property-read","Notification"],
    ["abort-on-property-read","Aloader.serve"],
    ["nano-setInterval-booster","yuidea-","*"],
    ["abort-on-property-write","getIfc"],
    ["prevent-setTimeout","_0x"],
    ["set-constant","adblockcheck","false"],
    ["prevent-window-open","!bergblock","10"],
    ["set-constant","_pop","noopFunc"],
    ["set-constant","CnnXt.Event.fire","noopFunc"],
    ["prevent-xhr","method:HEAD"],
    ["abort-on-property-read","BetterJsPop"],
    ["prevent-setTimeout","adblock"],
    ["abort-on-property-write","Aloader"],
    ["abort-on-property-write","bindall"],
    ["abort-current-script","eval","replace"],
    ["set-constant","jQuery.adblock","false"],
    ["abort-current-script","$","#DontBloxMyAdZ"],
    ["prevent-setTimeout","google_jobrunner"],
    ["abort-current-script","document.getElementById","adpbtest"],
    ["prevent-fetch","doubleclick","length:10","{\"type\":\"cors\"}"],
    ["prevent-setTimeout","innerHTML"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["abort-on-property-write","spot"],
    ["abort-on-property-read","decodeURIComponent"],
    ["set-constant","awm","true"],
    ["prevent-setTimeout","/offsetHeight|google|Global/"],
    ["abort-on-property-read","XMLHttpRequest"],
    ["abort-on-property-read","nombre_dominio"],
    ["abort-current-script","Math.random","banner"],
    ["replace-node-text","script","/\\$.*embed.*.appendTo.*;/","","condition","appendTo"],
    ["abort-current-script","document.oncontextmenu"],
    ["abort-current-script","document.onmousedown"],
    ["abort-current-script","document.onkeydown"],
    ["abort-on-property-read","adsanity_ad_block_vars"],
    ["remove-node-text","script","/adb/i"],
    ["set-constant","closeBlockerModal","false"],
    ["prevent-setTimeout","null"],
    ["abort-current-script","document.createElement","__esModule"],
    ["abort-current-script","Math","break"],
    ["abort-on-property-read","myFunction_ads"],
    ["set-constant","gkAdsWerbung","true"],
    ["abort-on-property-read","popunder"],
    ["abort-on-property-read","alert"],
    ["remove-attr","href","#clickfakeplayer"],
    ["prevent-setInterval","visibility","1000"],
    ["abort-on-property-read","aclib"],
    ["noeval-if","ads"],
    ["abort-current-script","Date","='\\x"],
    ["abort-current-script","document.head.appendChild","='\\x"],
    ["set-constant","pr_okvalida","true"],
    ["prevent-setTimeout","AdBlock"],
    ["abort-on-stack-trace","Object","mark"],
    ["abort-on-property-read","Base64"],
    ["prevent-setTimeout","mdpDeBlocker"],
    ["prevent-setTimeout","","1"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["abort-on-property-read","$ADP"],
    ["set-constant","load_pop_power","noopFunc"],
    ["abort-current-script","jQuery","ai_adb"],
    ["prevent-xhr","doubleclick","length:10"],
    ["abort-on-property-read","b2a"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["abort-current-script","$","ads"],
    ["replace-node-text","script","/\\\"homad\\\":\\{\\\"state\\\":\\\"enabled\\\"\\}/","\"homad\":{\"state\":\"disabled\"}"],
    ["prevent-setTimeout","Debug"],
    ["abort-current-script","document.createElement","adblock"],
    ["prevent-window-open","!gdrivedownload"],
    ["prevent-xhr","adsbygoogle"],
    ["abort-current-script","_pop"],
    ["abort-on-property-write","backgroundBanner"],
    ["prevent-addEventListener","click","interstitial"],
    ["prevent-setTimeout","modal"],
    ["abort-on-property-read","checkABlockP"],
    ["abort-current-script","addEventListener","ADBLOCK"],
    ["abort-on-property-read","document.write"],
    ["abort-on-property-read","adcashMacros"],
    ["abort-current-script","addEventListener","blocker"],
    ["prevent-xhr","adswizz.com"],
    ["abort-on-property-read","antiAdBlockerHandler"],
    ["abort-on-property-read","checkAdsStatus"],
    ["remove-node-text","script","/AdBlock/i"],
    ["prevent-setTimeout","Delay"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["abort-on-property-read","chp_adblock_browser"],
    ["set-constant","detectAdBlock","noopFunc"],
    ["prevent-fetch","doubleclick"],
    ["nano-setTimeout-booster","decodeURL","*"],
    ["nano-setInterval-booster","updateProgress","*"],
    ["json-prune","adblock popup vast"],
    ["abort-on-property-write","Script_Manager"],
    ["prevent-addEventListener","DOMContentLoaded","window.open"],
    ["remove-node-text","script","deblocker"],
    ["prevent-setTimeout","onDetected"],
    ["trusted-suppress-native-method","Storage.prototype.setItem","searchCount"],
    ["set-constant","setTimer","0"],
    ["prevent-setTimeout","siteAccessPopup"],
    ["remove-node-text","script","app_checkext"],
    ["prevent-fetch","method:GET"],
    ["json-prune","data.reg"],
    ["prevent-xhr","time-events"],
    ["set-constant","phxSiteConfig.gallery.ads.interstitialFrequency","emptyObj"],
    ["remove-class","has-ad-top|has-ad-right",".m-gallery-overlay.has-ad-top.has-ad-right"],
    ["set-constant","loadpagecheck","noopFunc"],
    ["abort-current-script","jQuery","popupAt"],
    ["set-constant","di.app.WebplayerApp.Ads.Adblocks.app.AdBlockDetectApp.startWithParent","false"],
    ["abort-on-property-write","app_advert"],
    ["href-sanitizer","a[href^=\"https://linkshortify.com/\"][href*=\"url=http\"]","?url"],
    ["prevent-addEventListener","DOMContentLoaded","document.documentElement.lang.toLowerCase"],
    ["remove-node-text","script","onerror"],
    ["set-constant","displayInterstitialAdConfig","false"],
    ["prevent-fetch","/adsbygoogle|doubleclick/"],
    ["json-prune","session.showAds"],
    ["nano-setInterval-booster","countDown"],
    ["remove-node-text","script","/document\\.head\\.appendChild|window\\.open/"],
    ["abort-current-script","document.cookie","document.head.appendChild"],
    ["abort-current-script","OpenInNewTab_Over"],
    ["remove-node-text","script","googlesyndication"],
    ["remove-node-text","script","/detectedAdblock|DevTools/"],
    ["nano-setInterval-booster","downloadTimer"],
    ["noeval-if","adsBlocked"],
    ["remove-node-text","script","adsSrc"],
    ["prevent-fetch","/ads|google/","length:10","{\"type\": \"cors\"}"],
    ["set-constant","detectedAdblock","noopFunc"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["prevent-fetch","ads-twitter.com"],
    ["prevent-setTimeout","readyWait"],
    ["abort-on-property-read","popUrl"],
    ["remove-node-text","script","popundersPerIP"],
    ["abort-current-script","jQuery","ad-block"],
    ["abort-current-script","document.readyState","mdpDeblocker"],
    ["set-constant","GEMG.GPT.Interstitial","noopFunc"],
    ["replace-node-text","script","/(function playVideo\\(\\) \\{[\\s\\S]*?\\.remove\\(\\);[\\s\\S]*?\\})/","$1 playVideo();"],
    ["prevent-setTimeout","console.clear"],
    ["set-constant","isAdBlockDetected","false"],
    ["set-constant","pData.adblockOverlayEnabled","0"],
    ["abort-on-property-write","detectedAdblock"],
    ["prevent-setTimeout","document.createElement"],
    ["set-constant","HTMLScriptElement.prototype.onerror","undefined"],
    ["prevent-window-open","/aff|jump/"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["replace-node-text","script","/\\$\\(['\"]\\.play-overlay['\"]\\)\\.click.+/s","document.getElementById(\"mainvideo\").src=srclink;player.currentTrack=0;})})","condition","srclink"],
    ["replace-node-text","script","window.dataLayer =","(()=>{const time=parseInt(document.querySelector(\"meta[http-equiv=\\\"refresh\\\"]\").content.split(\";\")[0])*1000+1000;setTimeout(()=>{document.body.innerHTML=document.body.innerHTML},time)})();window.dataLayer =","sedCount","1"],
    ["remove-node-text","script","/h=decodeURIComponent|popundersPerIP|window\\.open|\\.createElement/"],
    ["set-constant","window.navigator.brave","undefined"],
    ["prevent-setTimeout","hasAdblock"],
    ["prevent-addEventListener","click","/inter"],
    ["set-constant","ABLK","false"],
    ["trusted-set-cookie","in_d4","1","","","domain","hanime.tv"],
    ["json-prune","cuepointPlaylist vodPlaybackUrls.result.playbackUrls.cuepoints vodPlaylistedPlaybackUrls.result.playbackUrls.pauseBehavior vodPlaylistedPlaybackUrls.result.playbackUrls.pauseAdsResolution vodPlaylistedPlaybackUrls.result.playbackUrls.intraTitlePlaylist.[-].shouldShowOnScrubBar ads"],
    ["set-constant","ue_adb_chk","1"],
    ["json-prune","show_adverts"],
    ["set-constant","countDown","0"],
    ["remove-node-text","script","/popundersPerIP|adserverDomain|wpadmngr/"],
    ["prevent-addEventListener","mouseup","open"],
    ["set-cookie","downloadbypass","1"],
    ["abort-current-script","document.readyState","adsBlocked"],
    ["abort-current-script","document.querySelector","akadb"],
    ["prevent-fetch","mode:no-cors"],
    ["remove-node-text","script","/delete window|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],
    ["prevent-window-open","!/^\\/|_self|alexsports|nativesurge/"],
    ["set-constant","uas","[]"],
    ["prevent-fetch","widgets.outbrain.com"],
    ["remove-cookie","__adblocker"],
    ["prevent-setTimeout","sub"],
    ["prevent-window-open",".php"],
    ["prevent-window-open","!notunmovie"],
    ["prevent-fetch","method:/head/i"],
    ["noeval-if","#fab"],
    ["prevent-setInterval",".submit"],
    ["remove-node-text","script","\\x"],
    ["replace-node-text","script","setInterval"],
    ["abort-on-property-read","puOverlay"],
    ["remove-node-text","script","function(error)"],
    ["prevent-setTimeout","En(e-1)"],
    ["set-constant","__revCatchInitialized","true"],
    ["replace-node-text","script","/.*/gms","window.__adbLevel = 0; window.__adbScore = 0;","condition","bait"],
    ["remove-node-text","script","monetag"],
    ["prevent-xhr","/admaven|adspyglass/"],
    ["abort-on-stack-trace","document.createElement","openNewTab"],
    ["abort-current-script","setTimeout","/eeea5e31|new\\s+Function/"],
    ["abort-on-property-read","Handlers"],
    ["abort-on-property-read","Settings"],
    ["prevent-setTimeout","initializeAdblockDetection"],
    ["abort-current-script","document.createElement","detection-bait"],
    ["prevent-fetch","g.doubleclick.net","length:100000"],
    ["prevent-fetch","favicon","length:252"],
    ["set-constant","Object.prototype.adService.initialize","noopFunc"],
    ["remove-attr","class|style","div[id^=\"los40_gpt\"]"],
    ["set-constant","huecosPBS.nstdX","null"],
    ["json-prune","config.globalInteractions.[].bsData"],
    ["set-constant","DTM.trackAsyncPV","noopFunc"],
    ["prevent-addEventListener","click","/event_callback=function\\(\\){window\\.location=t\\.getAttribute\\(\"href\"\\)/"],
    ["nano-setTimeout-booster","readyPromise","5000","0.001"],
    ["set-constant","apntag.refresh","noopFunc"],
    ["set-constant","Munchkin","{}"],
    ["set-constant","Munchkin.init","noopFunc"],
    ["remove-node-text","script","/join\\(\\\"\\\"\\)/"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["remove-node-text","script","error-report.com"],
    ["remove-cookie","_ALGOLIA","when","scroll keydown"],
    ["href-sanitizer","a[href^=\"/vp/player/to/?u=http\"], a[href^=\"/vp/download/goto/?u=http\"]","?u"],
    ["href-sanitizer","a[href^=\"https://drivevideo.xyz/link?link=http\"]","?link"],
    ["href-sanitizer","a[href^=\"https://steamcommunity.com/linkfilter/?url=http\"]","?url"],
    ["href-sanitizer","a[href^=\"https://steamcommunity.com/linkfilter/?u=http\"]","?u"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"url=http\"]:is([href^=\"https://cc.\"][href*=\".com/v1/otc/\"],[href^=\"https://go.skimresources.com\"],[href^=\"https://go.redirectingat.com\"],[href^=\"https://invol.co/aff_m?\"],[href^=\"https://shop-links.co/link\"],[href^=\"https://track.effiliation.com/servlet/effi.redir?\"],[href^=\"https://atmedia.link/product?url=http\"],[href^=\"https://track.flexlinks\"],[href^=\"https://www.\"][href*=\".com/t/\"],[href*=\".prsm1.com/r?\"],[href*=\".com/click-\"],[href*=\".net/click-\"],a[href*=\".com/t/t?a=\"],[href*=\".com/a.ashx?\"],a[href*=\".dk/t/t?a=\"])","?url"],
    ["set-local-storage-item","/^(pe-|sndp-laneitem-impressions)/","$remove$"],
    ["set-local-storage-item","optimizely-vuid","$remove$"],
    ["set-local-storage-item","etx-settings","$remove$"],
    ["remove-cookie","/_pk_id|hk01_annonymous_id/","when","scroll keydown"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["abort-current-script","fetch","_0x","/^data:/"],
    ["abort-on-property-write","ai_front"],
  ];
  const HOSTS = {"1movierulzhd.hair":[152],"1movierulzhd.pro":[152],"20min.ch":[3,277],"720pxmovies.blogspot.com":[13,123,124],"7xm.xyz":[98,165],"aamulehti.fi":[295],"ad-itech.blogspot.com":[11],"addtobucketlist.com":[101],"allfeeds.*":[13],"almohtarif-tech.net":[11],"altebwsneno.blogspot.com":[76],"androgamer.org":[143],"androidauthority.com":[289,294],"animeflv.*":[63],"animesonliner4.com":[208],"anonymfile.com":[236],"ap7am.com":[282,283,284,285,286,287],"apl375.me":[72],"ar-atech.blogspot.com":[37],"arabic-robot.blogspot.com":[150],"artribune.com":[136],"asia.5ivttv.vip":[214],"asssex-hd.com":[0,85],"audiotag.info":[110],"autofrage.net":[282,283,284,285,286,287],"automoto.it":[75,181],"avengerinator.blogspot.com":[70],"bdsmx.tube":[38],"bg-gledai.*":[77,129,168],"bg-gledai.video":[265,266,267,268],"bigcockfreetube.com":[0,85],"bigsouthsports.com":[146],"bitchute.com":[17,235],"bitcoinminingforex.blogspot.com":[13,14],"blizzboygames.net":[4],"boyfriendtv.com":[126,154,155],"brutalanimalsfuck.com":[105,106],"btv.bg":[17,75],"bysesukior.com":[13,208,210],"caroloportunidades.com.br":[208,229],"carparts.com":[296],"cbc.ca":[82,276],"citethisforme.com":[16],"clasicotas.org":[13,112],"cle0desktop.blogspot.com":[47,68],"clixwarez.blogspot.com":[37],"cloudwish.xyz":[245],"cmsdetect.com":[72],"codeproject.com":[5,7],"collater.al":[118],"courseleader.net":[130,243,244],"cuatrolatastv.blogspot.com":[153],"dafontvn.com":[150],"dailyboulder.com":[75],"dailybreeze.com":[92,299],"dailynews.com":[92,299],"deletedspeedstreams.blogspot.com":[95],"desiflix.*":[13],"developer.arm.com":[279,280],"devoloperxda.blogspot.com":[11],"direct-dl.*":[13],"divxtotal1.*":[65],"dizikral2.pro":[216],"dnevno.hr":[282,283,284,285,286,287],"dobrapogoda24.pl":[139],"dpstream.*":[128,142],"dramabeans.com":[282,283,284,285,286,287,288],"dramakrsubindo.blogspot.com":[10],"dziennik.pl":[282,283,284,285,286,287],"easy-coin.*":[113],"edaily.co.kr":[282,283,284,285,286,287],"eg4link.*":[28],"eltern.de":[6],"embdproxy.xyz":[176],"estrepublicain.fr":[1],"estudyme.com":[170],"extremotvplay.com":[10],"fansubseries.com.br":[211],"fap18.net":[290],"farodevigo.es":[134,248],"fastssh.com":[195],"faucetdump.com":[147],"fightinghawks.com":[146],"file.org":[201],"filmy4waps.org":[13,226,227],"finanzasdomesticas.com":[152,209],"flatpanelshd.com":[282,283,284,285,286,287],"formatlibrary.com":[170],"freemodsapp.in":[98,221],"freep.com":[35],"freepornvideo.sex":[9],"freesoftpdfdownload.blogspot.com":[18,62],"fullxxxmovies.me":[12,13,291],"fullxxxmovies.net":[10],"funzen.net":[13,138],"furucombo.app":[281],"game-kentang.blogspot.com":[28],"gamelopte.com":[86],"gamestorrents.*":[8],"gbadamud.blogspot.com":[161],"gdriveplayer.*":[39,151],"gfsvideos.com":[13,36],"global.novelpia.com":[269,270],"gogoanime.*":[13,51,52,53,54],"gojacks.com":[146],"golog.jp":[282,283,284,285,286,287],"gophersports.com":[146],"gotigersgo.com":[146],"gottanut.com":[36],"gourmetsupremacy.com":[121],"gutekueche.at":[125],"gwusports.com":[146],"hamzag.com":[167],"hanime.tv":[230,231,232],"hanime.xxx":[13,173,174],"hardcorelesbian.xyz":[140],"hd-analporn.com":[0,85],"hentai-vl.blogspot.com":[62],"hentaibooty.com":[188],"hentaisd.*":[8],"hinatasoul.com":[208],"history.com":[184,185,186],"hk01.com":[298],"hmanga.world":[251],"hmc-id.blogspot.com":[135],"hollywoodhinditracks2.blogspot.com":[51],"hotcars.com":[75,224],"hotfm.audio":[162],"hotpornfile.org":[46,87,88,89,90],"https-xhamster.com":[300,301],"imgwallet.com":[21,22,23,24,25,26,27],"indi-share.com":[56,57],"indianyug.com":[180],"infinityfree.com":[282,283,284,285,286,287],"iplocation.net":[282,283,284,285,286,287],"ironwinter6m.shop":[197],"javggvideo.xyz":[13],"javideo.net":[13],"jazzradio.com":[189],"jizzbunker.com":[84,107,111,114],"jokerscores.com":[223],"jpopsingles.eu":[17,192,202,203,204,205,206,207],"k-statefootball.net":[146],"k-statefootball.org":[146],"katiescucina.com":[1,132,133],"keepvid.*":[13],"keysbrasil.blogspot.com":[68],"kicaunews.com":[76],"kino-zeit.de":[73],"kitizawa.com":[282,283,284,285,286,287],"kittycatcam.com":[104],"kleinezeitung.at":[247],"kpopjjang.com":[108,137],"ksuowls.com":[146],"ktmx.pro":[62],"kutubistan.blogspot.com":[161],"lancashiretelegraph.co.uk":[5],"ldoceonline.com":[282,283,284,285,286,287],"letsworkremotely.com":[1,132,133],"levante-emv.com":[134,248],"lexpress.fr":[297],"lin-ks.*":[28],"linclik.com":[29],"linkfinal.com":[29],"lippycorn.com":[122],"lirik3satu.blogspot.com":[62],"listar-mc.net":[193],"livesports4u.pw":[212],"lolhentai.net":[13,23],"los40.com":[75,272,273,275],"lurdchinexgist.blogspot.com":[62],"lusthero.com":[78],"m4maths.com":[127],"manpeace.org":[159],"math-aids.com":[258,259],"mathaeser.de":[2],"mazpic.*":[13,58],"me-encantas.com":[115,116,117],"mega-hentai2.blogspot.com":[37],"mejortorrento.*":[4],"mendocinobeacon.com":[299],"merlininkazani.com":[177],"met.bz":[0,39],"metrolagu.cam":[13,75],"mimaletamusical.blogspot.com":[4,62],"mjsbigblog.com":[1,132,133],"mmsbee27.com":[257],"movied.link":[250],"movies4u.*":[13,163,190,191],"mp3fiber.com":[70,83,91],"multiup.eu":[253],"multiup.io":[72,253,254,255],"multiup.org":[253],"nakiny.com":[145],"news30over.com":[282,283,284,285,286,287],"niu-pack.com":[146],"noicetranslations.blogspot.com":[164],"notunmovie.link":[13],"notunmovie.net":[13],"notunmovie.org":[250],"nsfwmonster.com":[15,249],"nunflix.org":[13],"nutraingredients-latam.com":[194],"nxbrew.net":[119],"o2tvseries.com":[239],"oeffnungszeitenbuch.de":[282,283,284,285,286,287],"oggitreviso.it":[166],"online-smss.com":[242,246],"onlyfans.to":[72,260,261,262,263],"onlyssh.my.id":[241],"optionsprofitcalculator.com":[282,283,284,285,286,287],"oyungibi.com":[99],"pachinkopachisro.com":[282,283,284,285,286,287],"patriotathleticfund.com":[146],"pay4fans.com":[13],"pekalongan-cits.blogspot.com":[70],"perfektdamen.*":[0,34,41],"persoenlich.com":[282,283,284,285,286,287],"pickcrackpasswords.blogspot.com":[109],"play.history.com":[183],"polseksongs.blogspot.com":[252],"pompanobeachcam.com":[104],"popcdn.day":[220],"porngem.com":[67],"pornhdin.com":[9,10],"pornluck.com":[33],"pornomico.com":[30,40,46,55],"pornvideospass.com":[96,97],"pornwatch.ws":[12,13,291],"pravda.com.ua":[282,283,284,285,286,287],"prescottenews.com":[120],"pressenterprise.com":[299],"primevideo.com":[234],"printablecrush.com":[66],"prisjakt.no":[278],"programme.tv":[3],"projetomotog.blogspot.com":[62],"purplex.app":[238],"quelleestladifference.fr":[11],"quotesshine.com":[169],"realgm.com":[5],"reliabletv.me":[228],"reshare.pm":[13],"ripleyfieldworktracker.com":[213],"rojadirecta.*":[59,60],"rollrivers.com":[146],"route-fifty.com":[215],"ruidrive.com":[182],"rysafe.blogspot.com":[61],"s0ft4pc.com":[103,144],"sataniabatch.blogspot.com":[14],"savelinks.*":[8,13,175],"scamalot.com":[100],"scarletknights.com":[146],"scenedl.org":[187],"scrubson.blogspot.com":[160],"sdmoviespoint.*":[131],"senaleszdhd.blogspot.com":[70],"sexteenxxxtube.com":[105,106],"shomareh-yab.ir":[178],"shoot-yalla-tv.live":[19],"shortgoo.blogspot.com":[28,74],"showcamrips.com":[198,199,200],"simpmusic.org":[17,72],"situsberita2terbaru.blogspot.com":[102],"slashdot.org":[282,283,284,285,286,287],"sleazyneasy.com":[30,43,44,45],"slidesaver.app":[72],"softdroid4u.blogspot.com":[161],"soundboards.gg":[152],"speedrun.com":[196],"sportstream.live":[157],"store.steampowered.com":[292,293],"stories.los40.com":[274],"straemplay.org":[13,256],"strcloud.in":[225],"streamfree.to":[80,93],"streamingnow.mov":[13,237],"t-online.de":[148],"tapepops.com":[225],"teensex.*":[105,106],"thapcam.net":[156],"the-voice-of-germany.de":[141],"thefreedommatrix.blogspot.com":[62],"thenightwithoutthedawn.blogspot.com":[88],"theouterhaven.net":[143],"thestarphoenix.com":[271],"thevidhd.*":[4,71],"times-standard.com":[92,299],"tips97tech.blogspot.com":[150],"tnaflix.asia":[105,106],"tnaflix.com":[46,49,50],"tonanmedia.my.id":[28,74,179],"tralhasvarias.blogspot.com":[171,172],"tribeclub.com":[146],"truetrophies.com":[222],"tube8.*":[13,20,31,32,33],"tubous.com":[36,69],"txxx.asia":[105,106],"urlaubspartner.net":[48],"vidcloud.*":[13,30,42,51,64,76,94],"videzz.net":[217,218,219],"vikiporn.com":[30,46],"vizcloud2.*":[39],"watchdocumentaries.com":[282,283,284,285,286,287],"wfmz.com":[282,283,284,285,286,287],"whoisnovel.com":[240],"willow.arlen.icu":[13],"wojtekczytawh40k.blogspot.com":[158],"world-iptv.club":[264],"wwd.com":[5],"www.primevideo.com":[233],"xberuang.*":[28,81],"ymovies.vip":[79],"youjizzz.club":[105,106],"yusepjaelani.blogspot.com":[149],"zeeebatch.blogspot.com":[37]};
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
