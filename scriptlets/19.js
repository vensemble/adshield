// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["prevent-setInterval","header_menu_abvs","10000"],
    ["prevent-fetch","adsbygoogle"],
    ["abort-on-property-read","__eiPb"],
    ["prevent-setTimeout","show"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["nowebrtc"],
    ["abort-on-property-write","_sp_"],
    ["abort-on-property-write","Fingerprint2"],
    ["abort-on-property-read","open"],
    ["abort-on-property-read","exoNoExternalUI38djdkjDDJsio96"],
    ["prevent-window-open"],
    ["abort-on-property-write","adcashMacros"],
    ["abort-on-property-read","SBMGlobal.run.pcCallback"],
    ["prevent-addEventListener","load","(!o)"],
    ["prevent-xhr","googlesyndication"],
    ["abort-current-script","$","samInitDetection"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["remove-node-text","script","/adbl/i"],
    ["abort-current-script","$","lobster"],
    ["abort-on-property-write","openLity"],
    ["prevent-addEventListener","","_0x"],
    ["abort-on-property-read","loadTool"],
    ["set-constant","blurred","false"],
    ["abort-on-property-read","decodeURI"],
    ["abort-on-property-write","ads_priv"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["nano-setTimeout-booster"],
    ["abort-on-property-write","sc_adv_out"],
    ["abort-on-property-read","AaDetector"],
    ["popads-dummy"],
    ["abort-on-property-write","__htapop"],
    ["set-constant","flashvars.adv_pre_vast"],
    ["set-constant","check_adblock","true"],
    ["abort-current-script","document.createElement","l.parentNode.insertBefore(s"],
    ["abort-on-property-read","ExoLoader.addZone"],
    ["abort-on-property-read","CustomEvent"],
    ["abort-on-property-read","exoJsPop101"],
    ["abort-on-property-write","smrtSP"],
    ["abort-on-property-read","r3H4"],
    ["prevent-addEventListener","load","2000"],
    ["abort-current-script","document.querySelectorAll","popMagic"],
    ["abort-on-property-read","__Y"],
    ["prevent-addEventListener","/DOMContentLoaded|load/","y.readyState"],
    ["abort-on-property-write","smrtSB"],
    ["remove-attr","href","#opfk"],
    ["prevent-window-open","_blank"],
    ["abort-on-property-read","adblock"],
    ["set-constant","showAds","true"],
    ["prevent-fetch","googlesyndication"],
    ["abort-current-script","$","show"],
    ["abort-on-property-write","adBlockDetected"],
    ["prevent-xhr","/doubleclick|googlesyndication/"],
    ["abort-on-property-read","mm"],
    ["prevent-fetch","method:HEAD"],
    ["abort-current-script","document.getElementById","adblocker"],
    ["abort-on-property-read","popunderSetup"],
    ["prevent-addEventListener","/^(?:click|mousedown)$/","popunder"],
    ["prevent-addEventListener","DOMContentLoaded","preventExit"],
    ["remove-attr","srcdoc","iframe"],
    ["abort-on-property-read","__htapop"],
    ["abort-on-property-read","app_vars.force_disable_adblock"],
    ["abort-on-property-read","glxopen"],
    ["abort-on-property-read","performance"],
    ["set-constant","CnnXt.Event.fire","noopFunc"],
    ["abort-current-script","eval","replace"],
    ["remove-node-text","script","adsbygoogle"],
    ["abort-current-script","document.createElement","onerror"],
    ["abort-on-property-read","promo"],
    ["prevent-setTimeout","Adblock"],
    ["abort-current-script","crakPopInParams"],
    ["abort-on-property-read","console.log"],
    ["set-constant","flashvars.protect_block"],
    ["prevent-setTimeout","#rbm_block_active","1000"],
    ["abort-current-script","String.fromCharCode","atob"],
    ["prevent-setTimeout","innerHTML"],
    ["set-constant","google_tag_data","noopFunc"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["set-constant","flashvars.popunder_url"],
    ["prevent-xhr","ads"],
    ["prevent-setTimeout","Adblocker","10000"],
    ["abort-on-property-read","XMLHttpRequest"],
    ["abort-on-property-read","String.fromCharCode"],
    ["prevent-addEventListener","click","popundr"],
    ["prevent-window-open","adblock","1","obj"],
    ["prevent-fetch","ujsmediatags method:HEAD"],
    ["prevent-addEventListener","DOMContentLoaded","compupaste"],
    ["abort-on-property-read","redirectURL"],
    ["prevent-setTimeout","overlay","2000"],
    ["set-constant","adBlockDetector.isEnabled","falseFunc"],
    ["set-constant","$easyadvtblock","false"],
    ["set-constant","doads","true"],
    ["abort-on-property-read","advads_passive_ads"],
    ["abort-on-property-read","jwplayer.utils.Timer"],
    ["abort-current-script","Date","='\\x"],
    ["abort-current-script","document.head.appendChild","='\\x"],
    ["prevent-setTimeout","ipod"],
    ["set-constant","pr_okvalida","true"],
    ["prevent-setTimeout","","1"],
    ["abort-on-property-read","MG2Loader"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["remove-node-text","script","adblock"],
    ["prevent-xhr","homad-global-configs"],
    ["abort-current-script","$","btoa"],
    ["abort-current-script","document.onclick","popunder"],
    ["abort-current-script","$","friendlyduck"],
    ["abort-current-script","Math","decodeURIComponent"],
    ["prevent-addEventListener","click","","elements",".post.movies"],
    ["prevent-xhr","adsbygoogle"],
    ["set-constant","detectAdblock","noopFunc"],
    ["remove-node-text","script","Adblock"],
    ["set-constant","adsLoadable","true"],
    ["prevent-addEventListener","","show"],
    ["abort-on-stack-trace","console.log","/blob|injectedScript/"],
    ["set-constant","ASSetCookieAds","null"],
    ["prevent-setTimeout","0x"],
    ["abort-current-script","$","hide"],
    ["prevent-setInterval","adsbygoogle"],
    ["set-constant","adsbygoogle.loaded","true"],
    ["set-constant","Drupal.behaviors.adBlockerPopup","null"],
    ["nano-setInterval-booster","secondsLeft"],
    ["json-prune","ad_pods.0.ads.0.segments.0.media ad_pods.1.ads.1.segments.1.media ad_pods.2.ads.2.segments.2.media ad_pods.3.ads.3.segments.3.media ad_pods.4.ads.4.segments.4.media ad_pods.5.ads.5.segments.5.media ad_pods.6.ads.6.segments.6.media ad_pods.7.ads.7.segments.7.media ad_pods.8.ads.8.segments.8.media"],
    ["abort-current-script","addEventListener","AdBlocker"],
    ["set-cookie","unlock_chapter_guest","1"],
    ["remove-node-text","script","/AdTop|customElements/"],
    ["prevent-setTimeout","myTestAd"],
    ["prevent-setTimeout","click"],
    ["prevent-setTimeout","offsetHeight"],
    ["abort-on-property-write","__aaZoneid"],
    ["prevent-setTimeout","Delay"],
    ["set-constant","Cookiebot","noopFunc"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["prevent-setTimeout","site-access-popup"],
    ["abort-current-script","atob","Uint8Array"],
    ["set-constant","adblockstatus","false"],
    ["set-constant","detectAdBlock","noopFunc"],
    ["prevent-fetch","doubleclick"],
    ["prevent-setTimeout","getComputedStyle"],
    ["nano-setInterval-booster","consoleLoaded?clearInterval"],
    ["set-constant","Brid.A9.prototype.backfillAdUnits","[]"],
    ["prevent-setTimeout","displayMessage"],
    ["abort-current-script","document.addEventListener","openPopup"],
    ["remove-node-text","script","deblocker"],
    ["prevent-setTimeout","onDetected"],
    ["remove-node-text","script","navigator.brave"],
    ["set-constant","penci_adlbock.ad_blocker_detector","0"],
    ["prevent-fetch","dai_iframe"],
    ["set-constant","FAVE.settings.ads.ssai.prod.clips.enabled","false"],
    ["set-constant","FAVE.settings.ads.ssai.prod.liveAuth.enabled","false"],
    ["set-constant","FAVE.settings.ads.ssai.prod.liveUnauth.enabled","false"],
    ["json-prune-fetch-response","ssaiInfo fallback.ssaiInfo","","propsToMatch","/playbackInfo"],
    ["json-prune-xhr-response","ssaiInfo fallback.ssaiInfo","","propsToMatch","/playbackInfo"],
    ["prevent-fetch","method:GET"],
    ["prevent-setTimeout","google"],
    ["prevent-addEventListener","DOMContentLoaded","location.replace"],
    ["prevent-requestAnimationFrame","/^/"],
    ["set-constant","HTMLScriptElement.prototype.onerror","null"],
    ["prevent-addEventListener","error"],
    ["abort-on-stack-trace","document.createElement","detect"],
    ["nano-setTimeout-booster","bFired","*"],
    ["nano-setInterval-booster","scrollIncrement","*"],
    ["abort-on-stack-trace","setTimeout","adsBlocked"],
    ["remove-attr","onclick","a#downloadbtn[onclick^=\"window.open\"]","stay"],
    ["abort-on-property-write","app_advert"],
    ["set-constant","flashvars.video_click_url"],
    ["prevent-setTimeout","popup"],
    ["abort-current-script","document.write","cachebuster"],
    ["abort-on-property-read","config"],
    ["set-local-storage-item","email","true"],
    ["set-constant","HTMLImageElement.prototype.onerror","undefined"],
    ["json-prune-xhr-response","data.home.home_timeline_urt.instructions.[].entries.[-].content.itemContent.promotedMetadata","","propsToMatch","url:/Home"],
    ["json-prune-xhr-response","data.search_by_raw_query.search_timeline.timeline.instructions.[].entries.[-].content.itemContent.promotedMetadata","","propsToMatch","url:/SearchTimeline"],
    ["json-prune-xhr-response","data.threaded_conversation_with_injections_v2.instructions.[].entries.[-].content.items.[].item.itemContent.promotedMetadata","","propsToMatch","url:/TweetDetail"],
    ["json-prune-xhr-response","data.user.result.timeline_v2.timeline.instructions.[].entries.[-].content.itemContent.promotedMetadata","","propsToMatch","url:/UserTweets"],
    ["json-prune-xhr-response","data.immersiveMedia.timeline.instructions.[].entries.[-].content.itemContent.promotedMetadata","","propsToMatch","url:/ImmersiveMedia"],
    ["json-prune-fetch-response","data.*.home_timeline_urt.instructions.[].entries.[-].content.itemContent.promotedMetadata","","propsToMatch","/Home"],
    ["json-prune-fetch-response","data.threaded_conversation_with_injections_v2.instructions.[].entries.[-].content.items.[].item.itemContent.promotedMetadata","","propsToMatch","/TweetDetail"],
    ["json-prune","data.threaded_conversation_with_injections_v2.instructions.[].entries.[-].content.items.[].item.itemContent.promotedMetadata"],
    ["json-prune-fetch-response","data.search_by_raw_query.search_timeline.timeline.instructions.[].entries.[-].content.itemContent.promotedMetadata","","propsToMatch","/Search"],
    ["set-constant","powerAPITag","emptyObj"],
    ["replace-node-text","script","/(function downloadHD\\(obj\\) {)[\\s\\S]*?(datahref.*)[\\s\\S]*?(window.location.href = datahref;)[\\s\\S]*/","$1$2$3}"],
    ["prevent-fetch","/doubleclick|googlesyndication/","length:10","{\"type\":\"cors\"}"],
    ["abort-on-property-write","HTMLScriptElement.prototype.onerror"],
    ["abort-current-script","Math","localStorage['\\x"],
    ["remove-node-text","script","document.createTextNode"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["abort-current-script","$","popup"],
    ["prevent-fetch","havenclick"],
    ["set-constant","dvsize","52"],
    ["abort-on-stack-trace","jQuery","removeDLElements"],
    ["prevent-setTimeout","warn"],
    ["abort-on-property-read","adc"],
    ["set-constant","majorse","true"],
    ["remove-node-text","script","popundersPerIP"],
    ["prevent-setTimeout","media_place_list"],
    ["prevent-addEventListener","DOMContentLoaded","adb"],
    ["replace-node-text","script","/(function playVideo\\(\\) \\{[\\s\\S]*?\\.remove\\(\\);[\\s\\S]*?\\})/","$1 playVideo();"],
    ["set-constant","td_ad_background_click_link"],
    ["abort-on-property-read","EV.Dab"],
    ["remove-node-text","script","mdpDeblocker"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["remove-node-text","script","{delete window["],
    ["set-constant","adsbygoogle_ama_fc_has_run","true"],
    ["remove-node-text","script","blocking"],
    ["abort-on-stack-trace","document.getElementById","inlineScript"],
    ["set-constant","abd","{}"],
    ["abort-current-script","document.write"],
    ["json-prune-fetch-response","data.[-].inner.ctaCopy","","propsToMatch","?page="],
    ["prevent-addEventListener","click","window.open"],
    ["prevent-setTimeout","displayAdBlockedVideo"],
    ["abort-current-script","$","/undefined|displayAdBlockedVideo/"],
    ["abort-on-property-read","jwplayer.vast"],
    ["abort-on-property-write","Fingerprent2"],
    ["nano-setTimeout-booster","grecaptcha.ready","*"],
    ["prevent-setTimeout","test.remove","100"],
    ["set-constant","isAdb","false"],
    ["set-constant","__videoPlayerData.popunder","undefined"],
    ["remove-attr","onclick","button[onclick^=\"window.open\"]","stay"],
    ["remove-attr","onclick","a[href][onclick^=\"openit\"]","stay"],
    ["prevent-fetch","/googlesyndication|doubleclick/","length:10","{\"type\": \"cors\"}"],
    ["prevent-xhr","pubfuture","length:10"],
    ["set-constant","Object.prototype._adsDisabled","true"],
    ["remove-cookie","/__adblocker|ccuid/"],
    ["remove-node-text","script","__adblocker"],
    ["json-prune","*","rot_url"],
    ["json-prune","*","pop_type"],
    ["replace-node-text","script","if (_detectWebView())","return false;if (_detectWebView())"],
    ["prevent-addEventListener","error","/adblock/i"],
    ["remove-node-text","script","/admiral/i"],
    ["prevent-setTimeout","fired"],
    ["abort-current-script","document.addEventListener","lastPopupTime"],
    ["prevent-window-open","/^ [-\\d]/"],
    ["remove-node-text","script","_0x"],
    ["remove-node-text","script","advanced_ads_check_adblocker"],
    ["nano-setInterval-booster","timeleftlink","1000","0.001"],
    ["prevent-setTimeout","sub"],
    ["remove-node-text","script","isWindows"],
    ["set-constant","Object.prototype.adOnAdBlockPreventPlayback","false"],
    ["set-constant","player.preroll","noopFunc"],
    ["remove-node-text","script","enable_ad_block_detector"],
    ["remove-node-text","script","offsetHeight"],
    ["json-prune","data.getFinalClickoutUrl data.sendSraBid"],
    ["json-prune-fetch-response","data.getAd","","propsToMatch","/graphql"],
    ["abort-current-script","EventTarget.prototype.addEventListener","window.open"],
    ["set-constant","KAA.state.revspot","undefined"],
    ["set-constant","KAA.state.popads","undefined"],
    ["prevent-addEventListener","","/popMagic|shield/"],
    ["prevent-setInterval","enforceVideoShield"],
    ["abort-on-stack-trace","document.createElement","startOrchestrator"],
    ["remove-node-text","script","REDIRECT_URL"],
    ["remove-node-text","script","/_0x|'innerHTML'/"],
    ["replace-node-text","script","\"markers\":","\"nomarkers\":","condition","premidroll"],
    ["prevent-addEventListener","click","atob","protect","1"],
    ["remove-node-text","script",".offsetParent"],
    ["prevent-addEventListener","DOMContentLoaded","isBlocked"],
    ["prevent-setTimeout",".offsetHeight"],
    ["set-local-storage-item","boomlify-banner-store","$remove$"],
    ["json-prune-xhr-response","data.advanced_settings","","propsToMatch","/settings"],
    ["prevent-addEventListener","load","popupAdModal"],
    ["prevent-addEventListener","/click|load/","/document\\.location|pop\\.|exo|cookie|\\.php/"],
    ["prevent-window-open","/ok_|pemsrv\\.com|window\\.location\\.href/"],
    ["set-constant","doAdRedirect","noopFunc"],
    ["set-constant","adsbygoogle","{}"],
    ["set-constant","google_tag_manager","{}"],
    ["json-prune-fetch-response","data.ads_onload ads_onload"],
    ["json-prune","stream.ads data.ads_onload ads_onload"],
    ["replace-node-text","script","/\\bwindow.dataLayer =/","{let c=()=>self.KalturaPlayer?.setup&&self.invokeVideoPlayer?.call?self.invokeVideoPlayer(self.adTagUrlValue||''):setTimeout(c,150);setTimeout(c,150)}window.dataLayer ="],
    ["abort-current-script","Math.random","parseInt(localStorage['\\x"],
    ["set-constant","navigator.userActivation.isActive","false"],
    ["abort-current-script","atob","/__|aHR/"],
    ["set-constant","Object.prototype.adService.initialize","noopFunc"],
    ["set-constant","dvtag.getTargeting","trueFunc"],
    ["set-constant","ga","noopFunc"],
    ["abort-current-script","KeenTracking"],
    ["prevent-xhr","/recommendations."],
    ["prevent-xhr","/gtm.js"],
    ["set-constant","passFingerPrint","noopFunc"],
    ["set-constant","initializeNewRelic","noopFunc"],
    ["set-constant","moatPrebidApi","{}"],
    ["set-constant","moatPrebidApi.getMoatTargetingForPage","noopFunc"],
    ["prevent-setTimeout","googleFC"],
    ["replace-node-text","script","gtag != null","false"],
    ["set-constant","baMet.register","noopFunc"],
    ["prevent-fetch","smetrics.bankofamerica.com"],
    ["remove-node-text","script","/join\\(\\'\\'\\)/"],
    ["remove-node-text","script","api.dataunlocker.com"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["href-sanitizer","a[href^=\"https://drivevideo.xyz/link?link=http\"]","?link"],
    ["href-sanitizer","a[href*=\".justwatch.com/a?\"][href*=\"&r=http\"]","?r"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"url=http\"]:is([href^=\"https://cc.\"][href*=\".com/v1/otc/\"],[href^=\"https://go.skimresources.com\"],[href^=\"https://go.redirectingat.com\"],[href^=\"https://invol.co/aff_m?\"],[href^=\"https://shop-links.co/link\"],[href^=\"https://track.effiliation.com/servlet/effi.redir?\"],[href^=\"https://atmedia.link/product?url=http\"],[href^=\"https://track.flexlinks\"],[href^=\"https://www.\"][href*=\".com/t/\"],[href*=\".prsm1.com/r?\"],[href*=\".com/click-\"],[href*=\".net/click-\"],a[href*=\".com/t/t?a=\"],[href*=\".com/a.ashx?\"],a[href*=\".dk/t/t?a=\"])","?url"],
    ["href-sanitizer","body a[href*=\"awin1.com/\"][href*=\".php?\"][href*=\"ued=http\"]","?ued"],
    ["href-sanitizer","body a[href*=\"awin1.com/\"][href*=\".php?\"][href*=\"p=http\"]","?p"],
    ["prevent-addEventListener","","redirect"],
    ["remove-cookie","realm.cookiesAndJavascript"],
    ["json-prune","dataLayer.trackingId user.trackingId"],
    ["remove-cookie","/^blaize_/","when","scroll keydown"],
    ["remove-cookie","rdsTracking","when","scroll keydown"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["prevent-fetch","method:POST body:zaraz"],
    ["remove-cookie","/^(_tccl_|_scc_session|fpfid)/"],
    ["set-local-storage-item","/adthrive|ccuid|at_sticky_data|geo-location|OPTABLE_/","$remove$"],
    ["set-session-storage-item","/previous/","$remove$"],
    ["set-constant","adthrive._components.start","noopFunc"],
    ["set-local-storage-item","/cnc_alien_invasion_code|pixelsLastFired/","$remove$"],
    ["set-constant","data","true"],
    ["prevent-fetch","faro.civitai.com"],
    ["prevent-addEventListener","DOMContentLoaded","fullscreenEnabled"],
    ["prevent-addEventListener","beforeunload","/[Ww]orker/"],
    ["remove-node-text","script","(self);"],
    ["abort-current-script","atob","new"],
  ];
  const HOSTS = {"0rechner.de":[91],"10play.com.au":[283,284],"1movielinkbd.com":[10],"216.219.94.112":[258],"4share.vn":[10,26],"8boobs.com":[9,21,34],"8xmovies.*":[10],"91porn.com":[243],"a-b-f-dd-aa-bb-ccyh5my.fun":[10,183],"a-o.ninja":[47],"activistpost.com":[81,82],"adn.com":[99],"al.com":[4],"alcasthq.com":[62],"analxxxvideo.com":[76,77],"androidrepublic.org":[15],"anime7.download":[163],"ansembed.net":[10],"antenna.gr":[256],"apkmirror.com":[184],"apl374.me":[10],"arabcanadanews.ca":[263],"arabseed.*":[20],"art19.com":[121],"at.wetter.com":[19],"azby.fmworld.net":[279],"bbc.com":[276],"bdiptv.*":[10,28],"besthdmovies.com":[10],"bestialporn.com":[8],"bgsi.gg":[234],"bgsufalcons.com":[100],"bibme.org":[12,13],"bisceglielive.it":[72],"blisseyhusbands.com":[142],"blog.esuteru.com":[291,292,293,294,295,296],"bmacanberra.wpcomstaging.com":[238],"bmw-scooters.com":[103],"boomlify.com":[261],"bournemouthecho.co.uk":[6],"calgaryherald.com":[275],"camwhoria.com":[69,70],"carensureplan.com":[245],"casutalaurei.ro":[2],"cbssports.com":[233],"checktls.com":[118,267,268],"chicagotribune.com":[307],"citynow.it":[92],"civitai.com":[48,315],"civitai.green":[48],"civitai.red":[48],"club386.com":[202],"cnn.com":[147,148,149,150,151],"cocokara-next.com":[291,292,293,294,295,296],"codec.kyiv.ua":[204],"compucalitv.com":[86,87],"controlconceptsusa.com":[289],"cookni.net":[108],"crazyvidup.com":[58],"creatordrop.com":[289],"cuts-url.com":[22,60],"daftsex.biz":[239],"daftsex.org":[235],"dailysport.*":[8,28,73],"descargaspcpro.net":[142],"desolate.zone":[137],"dfiles.*":[16],"dfiles.eu":[7],"discover-sharm.com":[1],"dizikral1.pro":[201],"dragonnest.com":[286],"dribbblegraphics.com":[142],"dtbps3games.com":[145],"dx-tv.com":[142],"dzienniklodzki.pl":[112],"electricteeth.com":[299,300,301],"elperiodicoextremadura.com":[240],"emurom.net":[193,194],"eracast.cc":[101],"evropa2.cz":[313],"exporntoons.net":[40],"extreme-down.*":[105,106],"f6s.com":[302],"fake-it.ws":[111],"filegajah.com":[131],"filelions.*":[41],"filmibeat.com":[291,292,293,294,295,296],"filmisub.cc":[79,161],"floridagators.com":[100],"fomo.id":[212],"forplayx.ink":[48],"freegogpcgames.com":[3,10,14],"freewsad.com":[48,168],"fuckfuq.com":[76,77],"gdl.freegogpcgames.xyz":[120],"geekchamp.com":[241],"genialne.pl":[138],"germancarforum.com":[65],"girlshd.xxx":[25],"globaldjmix.com":[42],"gnomio.com":[51],"gnula.*":[10,107],"gofirmware.com":[45,213],"gomovies.*":[10,32,52],"grannysex.name":[25],"guardian-series.co.uk":[6],"gudangfirmwere.com":[122],"hausbau-forum.de":[108,109,110],"hdrez.com":[140,141],"helpmonks.com":[290],"hentaigo.com":[21,38],"hentaimama.tv":[192],"heresyoursavings.com":[2],"heysigmund.com":[2,94,95],"hianime.se":[254],"hotbabeswanted.com":[34],"hqtv.biz":[75],"hunterscomics.com":[14,206,224,225],"hwzone.co.il":[132],"ibcomputing.com":[80],"iframejav.*":[10,41],"imgdew.*":[7,10,34,35,36],"inyatrust.co.in":[135],"javlion.xyz":[41],"jezebel.com":[277],"justwatch.com":[246,247,298],"kaa.lt":[45,237,248,249,250,251,252,253],"kijyomita.com":[291,292,293,294,295,296],"klmanga.*":[128],"koddo.to":[229,230],"kongregate.com":[260],"konten.co.id":[88],"kotaku.com":[277],"laksa19.github.io":[113,114,115],"laser-pics.com":[48],"lastampa.it":[285],"laurelberninteriors.com":[226,227,228,310,311,312],"linegee.net":[10,273,274],"linklog.tiagorangel.com":[314],"linkrex.net":[8,22,30],"linksheild.site":[10],"live.arynews.tv":[242],"live.fastsports.store":[198],"lne.es":[96,240],"loader.fo":[222,223],"longfiles.com":[11],"love4u.net":[10,123],"lowellsun.com":[98,307],"maketecheasier.com":[291,292,293,294,295,296],"mallorcazeitung.es":[97,240],"mangaball.com":[262],"manoramaonline.com":[203],"masterplayer.xyz":[83],"maths.media":[48],"maths.news":[48],"matomelotte.com":[291,292,293,294,295,296],"mconverter.eu":[210],"mediacast.click":[10],"mega-p2p.net":[8],"mirrorpoi.my.id":[131],"mixed.de":[129],"mma-core.*":[214,215],"modelviewer.lol":[259],"movierulzlink.*":[82],"myfunkytravel.com":[2],"myvidster.com":[166],"netaffiliation.com":[116],"netcinebs.lat":[169],"news-leader.com":[4],"news.bg":[53,136,152,153,154,155,156,157],"nick.com":[146],"niice-woker.com":[291,292,293,294,295,296],"nonsensediamond.*":[23],"novoglam.com":[28],"nrj-play.fr":[89],"nudistube.com":[25],"nypost.com":[6,304],"nzbstars.com":[54],"okiemrolnika.pl":[1],"olemisssports.com":[100],"onlineradiobox.com":[291,292,293,294,295,296],"oploverz.*":[165,191],"owlsports.com":[100],"pagesix.com":[304,305],"panuvideo.com":[33,64,125,126],"paste.bin.sx":[143,144],"pdftoshokan.com":[264,265,266],"peachify.top":[257],"pelisplus.*":[10,11,28,37,43,44],"pentest.blog":[318,319],"pharmaguideline.com":[39],"pittsburghpanthers.com":[100],"plaion.com":[130],"planetf1.com":[255],"porngo.com":[10,28],"pornoxo.com":[29,221],"portmiamiwebcam.com":[74],"porttampawebcam.com":[74],"powvideo.*":[7,10,11,216,217,218,219,220],"programme-tv.net":[4],"rainmail.xyz":[244],"redd.tube":[167],"redis.io":[306],"ridge.com":[287],"salidzini.lv":[199],"scan-hentai.net":[200],"scat.gold":[3,66],"secondhandsongs.com":[208,209],"securegames.iwin.com":[280],"seexh.com":[185,186,187,188,189,190],"senimovie.co":[104],"sexypornpictures.org":[10],"sgvtribune.com":[63,307],"sheamateur.com":[59],"shoot-yalla.me":[17],"skidrowcrack.com":[5],"smailpro.com":[207],"socket.pearsoned.com":[282],"softwaresolutionshere.com":[10,134],"solewe.com":[127],"souq-design.com":[51,181,309],"ssstik.io":[14],"stamfordadvocate.com":[303],"streamporn.li":[297],"streamporn.pw":[297],"super.cz":[124],"taroot-rangi.com":[27],"tasty.co":[291,292,293,294,295,296],"tcpvpn.com":[68],"tekkenmods.com":[182],"thefreedictionary.com":[195,196,197],"thestar.com":[158,159,160],"thetravel.com":[48,205],"thgss.com":[117],"thisisourbliss.com":[2,94,95],"thisvid.com":[211],"tieba.baidu.com":[281],"tikmate.app":[135,179,180],"torontosun.com":[275],"tracktheta.com":[289],"turtle4up.top":[10,269,270],"twitter.com":[170,171,172,173,174,175,176,177,178],"uflash.tv":[24,84,85],"ujszo.com":[119],"unito.life":[278],"utahutes.com":[100],"vaughn.live":[0,308],"videobb.*":[10,11,41,52,61,93],"videoszoofiliahd.com":[8,56],"vidsonic.net":[231,232],"vipracing.*":[28,49],"vtubernews.jp":[291,292,293,294,295,296],"vw-page.com":[90],"watchdirty.to":[31,71,78,164],"watchluna.com":[45],"watchmalcolminthemiddle.com":[10],"watchtv24.com":[139],"web.core.windows.net":[317],"webdesignledger.com":[291,292,293,294,295,296],"webrick.com":[133],"wetter.com":[18],"wetter.de":[102],"wiacsports.com":[100],"worldaide.fr":[46],"www.bankofamerica.com":[288],"xo7c.com":[236,272],"xxxonline.cc":[16,36],"yeutienganh.com":[50],"yoututosjeff.*":[39,50],"youwatchporn.com":[297],"yt2conv.com":[10,162],"z13.web.core.windows.net":[316],"zbporn.*":[23,67],"zeenewskannada.com":[271],"zooredtube.com":[55,57]};
  const EXCEPT = {"platform.twitter.com":[170,171,172,173,174,175,176,177,178],"twitter.com":[10]};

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
