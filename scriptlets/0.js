// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["prevent-addEventListener","load","Object"],
    ["noeval"],
    ["abort-on-property-read","__eiPb"],
    ["prevent-setTimeout","show"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["nowebrtc"],
    ["remove-node-text","script","adserverDomain"],
    ["abort-on-property-write","_sp_"],
    ["abort-on-property-read","ExoLoader.serve"],
    ["abort-on-property-write","Fingerprint2"],
    ["abort-on-property-read","open"],
    ["abort-current-script","setTimeout","admc"],
    ["abort-on-property-read","exoNoExternalUI38djdkjDDJsio96"],
    ["prevent-window-open"],
    ["nofab"],
    ["abort-current-script","$","window.open"],
    ["abort-on-property-read","SBMGlobal.run.pcCallback"],
    ["abort-on-property-read","SBMGlobal.run.gramCallback"],
    ["prevent-addEventListener","load","(!o)"],
    ["prevent-xhr","googlesyndication"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["abort-on-property-read","Adcash"],
    ["abort-on-property-write","Adcash"],
    ["abort-on-property-read","ExoLoader"],
    ["abort-on-property-read","loadTool"],
    ["nano-setInterval-booster"],
    ["set-constant","blurred","false"],
    ["set-constant","page_params.holiday_promo","true"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["abort-on-property-read","adBlockDetected"],
    ["popads.net"],
    ["nano-setTimeout-booster"],
    ["set-constant","ad_blocker","false"],
    ["abort-on-property-read","AaDetector"],
    ["popads-dummy"],
    ["abort-current-script","ExoLoader"],
    ["prevent-setInterval","readyState"],
    ["abort-on-property-write","__htapop"],
    ["prevent-addEventListener","click","exopop"],
    ["prevent-addEventListener","/^(?:load|click)$/","popMagic"],
    ["abort-current-script","document.createElement","script"],
    ["abort-on-property-write","atOptions"],
    ["prevent-addEventListener","getexoloader"],
    ["abort-current-script","pop3","window.open"],
    ["abort-current-script","atob","decodeURIComponent"],
    ["set-constant","check_adblock","true"],
    ["abort-current-script","document.createElement","l.parentNode.insertBefore(s"],
    ["abort-on-property-read","ExoLoader.addZone"],
    ["abort-current-script","document.getElementById","undefined"],
    ["nano-setTimeout-booster","seconds"],
    ["nano-setInterval-booster","clearInterval"],
    ["abort-on-property-read","CustomEvent"],
    ["abort-on-property-read","exoJsPop101"],
    ["abort-on-property-read","popjs.init"],
    ["abort-current-script","document.querySelectorAll","popMagic"],
    ["prevent-setTimeout","nextFunction","2000"],
    ["prevent-window-open","_blank"],
    ["prevent-setTimeout","()","2000"],
    ["prevent-fetch","googlesyndication"],
    ["prevent-setTimeout","css_class.show"],
    ["abort-current-script","$","show"],
    ["abort-on-property-write","adBlockDetected"],
    ["prevent-setTimeout","CANG","3000"],
    ["abort-current-script","document.getElementById","adblock"],
    ["set-constant","adblock","noopFunc"],
    ["json-prune","*","*.adserverDomain"],
    ["abort-current-script","JSON.parse","atob"],
    ["set-constant","blockAdBlock","noopFunc"],
    ["set-constant","openPopunder","noopFunc"],
    ["replace-node-text","script","/vastURL:.*?',/","vastURL: '',"],
    ["replace-node-text","script","/url:.*?',/","url: '',"],
    ["abort-current-script","Math.floor","hilltop"],
    ["abort-on-property-read","Notification"],
    ["abort-on-property-read","Aloader.serve"],
    ["set-constant","adblockcheck","false"],
    ["set-constant","CnnXt.Event.fire","noopFunc"],
    ["abort-on-property-read","BetterJsPop"],
    ["nano-setTimeout-booster","/.?/","4000"],
    ["prevent-setTimeout","adblock"],
    ["prevent-setTimeout","abDetected"],
    ["abort-current-script","eval","replace"],
    ["set-constant","flashvars.protect_block"],
    ["prevent-fetch","ads"],
    ["set-constant","checkadBlock","noopFunc"],
    ["prevent-setTimeout","innerHTML"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["abort-on-property-read","rid"],
    ["abort-on-stack-trace","document.createElement","inlineScript"],
    ["set-constant","adblockEnabled","false"],
    ["nano-setTimeout-booster","","","0.02"],
    ["abort-on-property-read","localStorage"],
    ["prevent-addEventListener","/^(?:mousedown|mouseup)$/","0x"],
    ["prevent-setTimeout","ai_adb"],
    ["abort-on-property-read","pa"],
    ["abort-on-stack-trace","atob","inlineScript"],
    ["abort-current-script","document.getElementById","adblockinfo"],
    ["remove-node-text","script","/adb/i"],
    ["set-constant","closeBlockerModal","false"],
    ["prevent-addEventListener","keydown"],
    ["set-constant","areAdsDisplayed","true"],
    ["nano-setTimeout-booster","tick","1000","0.001"],
    ["abort-on-property-read","Pub2a"],
    ["abort-current-script","document.write","iframe"],
    ["abort-on-property-read","MessageChannel"],
    ["remove-node-text","script","admbenefits"],
    ["abort-on-property-read","pmc_admanager.show_interrupt_ads"],
    ["noeval-if","ads"],
    ["abort-current-script","Date","='\\x"],
    ["abort-current-script","document.head.appendChild","='\\x"],
    ["set-constant","pr_okvalida","true"],
    ["abort-current-script","Promise","overlay"],
    ["abort-current-script","document.createElement","overlay"],
    ["remove-node-text","script","/\\badblock\\b/"],
    ["abort-current-script","$","getElementById"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["set-constant","adBlockDetected","true"],
    ["abort-current-script","jQuery","ai_adb"],
    ["prevent-setInterval","0x"],
    ["abort-on-property-read","b2a"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["prevent-setTimeout","bait"],
    ["abort-current-script","document.onclick","popunder"],
    ["abort-current-script","$","prompt"],
    ["prevent-xhr","adsbygoogle"],
    ["prevent-addEventListener","","show"],
    ["prevent-setTimeout","0x"],
    ["abort-current-script","addEventListener","google_ad_client"],
    ["abort-on-property-read","adblockDetector"],
    ["abort-on-property-read","asgPopScript"],
    ["abort-on-stack-trace","document.createElement","onerror"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["abort-on-stack-trace","document.getElementsByTagName","adsBlocked"],
    ["prevent-addEventListener","load","htmls"],
    ["abort-on-stack-trace","HTMLIFrameElement","inlineScript"],
    ["noeval-if","show"],
    ["prevent-setTimeout","checkAdblockUser"],
    ["set-constant","adblockEnabled","noopFunc"],
    ["prevent-addEventListener","DOMContentLoaded","document.documentElement.lang"],
    ["prevent-fetch","doubleclick"],
    ["prevent-setTimeout","getComputedStyle"],
    ["nano-setInterval-booster","consoleLoaded?clearInterval"],
    ["set-local-storage-item","WPadbd","$remove$"],
    ["abort-on-property-read","killAdKiller"],
    ["nano-setInterval-booster","current-=1","*","0.001"],
    ["prevent-setTimeout","detector"],
    ["remove-node-text","script","deblocker"],
    ["remove-node-text","script","adb"],
    ["remove-attr","href","a[href*=\"torrentico.top/sim/go.php\"]"],
    ["remove-node-text","script","ai_adb"],
    ["prevent-setTimeout","detect"],
    ["abort-on-stack-trace","document.createElement","adsBlocked"],
    ["remove-node-text","script","htmls"],
    ["prevent-fetch","dai_iframe"],
    ["json-prune-fetch-response","imasdk","","propsToMatch","topaz."],
    ["prevent-fetch","method:GET"],
    ["prevent-setTimeout","google"],
    ["abort-on-property-read","doSecondPop"],
    ["set-constant","document.hasFocus","trueFunc"],
    ["set-constant","di.app.WebplayerApp.Ads.Adblocks.app.AdBlockDetectApp.startWithParent","false"],
    ["remove-node-text","script","Symbol.iterator"],
    ["remove-node-text","script","Exo"],
    ["remove-node-text","script","Error"],
    ["json-prune-xhr-response","data.home.home_timeline_urt.instructions.[].entries.[-].content.itemContent.promotedMetadata","","propsToMatch","url:/Home"],
    ["json-prune-xhr-response","data.search_by_raw_query.search_timeline.timeline.instructions.[].entries.[-].content.itemContent.promotedMetadata","","propsToMatch","url:/SearchTimeline"],
    ["json-prune-xhr-response","data.threaded_conversation_with_injections_v2.instructions.[].entries.[-].content.items.[].item.itemContent.promotedMetadata","","propsToMatch","url:/TweetDetail"],
    ["json-prune-xhr-response","data.user.result.timeline_v2.timeline.instructions.[].entries.[-].content.itemContent.promotedMetadata","","propsToMatch","url:/UserTweets"],
    ["json-prune-xhr-response","data.immersiveMedia.timeline.instructions.[].entries.[-].content.itemContent.promotedMetadata","","propsToMatch","url:/ImmersiveMedia"],
    ["json-prune-fetch-response","data.*.home_timeline_urt.instructions.[].entries.[-].content.itemContent.promotedMetadata","","propsToMatch","/Home"],
    ["json-prune-fetch-response","data.threaded_conversation_with_injections_v2.instructions.[].entries.[-].content.items.[].item.itemContent.promotedMetadata","","propsToMatch","/TweetDetail"],
    ["json-prune","data.threaded_conversation_with_injections_v2.instructions.[].entries.[-].content.items.[].item.itemContent.promotedMetadata"],
    ["json-prune-fetch-response","data.search_by_raw_query.search_timeline.timeline.instructions.[].entries.[-].content.itemContent.promotedMetadata","","propsToMatch","/Search"],
    ["remove-node-text","script","detect"],
    ["abort-on-property-write","canRunAds"],
    ["replace-node-text","script","(document.hasFocus())","(false)"],
    ["abort-current-script","Math","localStorage['\\x"],
    ["prevent-setTimeout","offset"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["prevent-xhr","/adskeeper|bidgear|googlesyndication|mgid/"],
    ["prevent-addEventListener","mousedown","localStorage"],
    ["remove-node-text","script","adsSrc"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["prevent-fetch","ads-twitter.com"],
    ["remove-node-text","script","/popMagic|nativeads|navigator\\.brave|\\.abk_msg|\\.innerHTML|ad block|manipulation/"],
    ["prevent-setTimeout","/\\.append|\\.innerHTML|undefined|\\.css|blocker|flex|\\$\\('|obfuscatedMsg/"],
    ["abort-current-script","Math","/window\\['(?:\\\\x[0-9a-f]{2}){2}/"],
    ["abort-current-script","JSON.parse","showTrkURL"],
    ["noeval-if","/popunder/i"],
    ["abort-on-property-read","canRunAds"],
    ["abort-on-stack-trace","fetch","HTMLDocument"],
    ["prevent-addEventListener","DOMContentLoaded","antiAdBlockerHandler"],
    ["prevent-setTimeout","nads"],
    ["remove-node-text","script","popundersPerIP"],
    ["replace-node-text","script","/catch[\\s\\S]*?}/","","condition","fetch"],
    ["json-prune","[].data.displayAdsV3.data.[-].__typename"],
    ["json-prune","[].data.TopAdsProducts.data.[-].__typename"],
    ["json-prune","[].data.topads.data.[-].__typename"],
    ["remove-node-text","script","displayAdsV3"],
    ["set-constant","karte3","18"],
    ["set-constant","sandDetect","noopFunc"],
    ["prevent-setTimeout","_ET"],
    ["prevent-window-open","!hidan.sh"],
    ["replace-node-text","script","!seen","false"],
    ["prevent-window-open","!vidhidepre.com"],
    ["abort-current-script","document.getElementById","ablk"],
    ["set-constant","HTMLScriptElement.prototype.onerror","undefined"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["remove-node-text","script","LieDetector"],
    ["replace-node-text","script","(self.__next_f=","[\"timeupdate\",\"durationchange\",\"ended\",\"enterpictureinpicture\",\"leavepictureinpicture\",\"loadeddata\",\"loadedmetadata\",\"loadstart\",\"pause\",\"play\",\"playing\",\"ratechange\",\"resize\",\"seeked\",\"seeking\",\"suspend\",\"volumechange\",\"waiting\"].forEach((e=>{window.addEventListener(e,(()=>{const e=document.getElementById(\"player\"),t=document.querySelector(\".plyr__time\");e.src.startsWith(\"https://i.imgur.com\")&&\"none\"===window.getComputedStyle(t).display&&(e.src=\"https://cdn.plyr.io/static/blank.mp4\",e.paused&&e.plyr.play())}))}));(self.__next_f=","sedCount","1"],
    ["noeval-if","adsbygoogle"],
    ["prevent-addEventListener","click","window.open"],
    ["replace-node-text","script","/(function reklamla\\([^)]+\\) {)/","$1rekgecyen(0);"],
    ["remove-node-text","script","/h=decodeURIComponent|popundersPerIP|wpadmngr|popMagic/"],
    ["abort-on-stack-trace","clearTimeout","/\\b[a-z] inlineScript:/"],
    ["set-constant","aaw","{}"],
    ["set-constant","aaw.processAdsOnPage","noopFunc"],
    ["set-local-storage-item","adblock_warning_pages_count","$remove$"],
    ["set-constant","CAD.pageblockerWarning","noopFunc"],
    ["abort-current-script","document.createElement","zoneid"],
    ["trusted-suppress-native-method","HTMLScriptElement.prototype.setAttribute","\"data-cfasync\"","abort"],
    ["abort-current-script","EventTarget.prototype.addEventListener","open"],
    ["prevent-xhr","/googletagmanager|ip-api/"],
    ["remove-node-text","script","debugger"],
    ["prevent-setTimeout","sub"],
    ["remove-node-text","script","MutationObserver"],
    ["prevent-fetch","imasdk.googleapis.com"],
    ["prevent-xhr","imasdk.googleapis.com"],
    ["json-prune-fetch-response","imasdk","","propsToMatch","/topaz/api"],
    ["json-prune-xhr-response","imasdk","","propsToMatch","/topaz/api"],
    ["prevent-fetch","method:/head/i"],
    ["prevent-setTimeout",".redirected"],
    ["set-constant","appState.features.enableAdBlockerDetection","false"],
    ["remove-node-text","script","AD_URL"],
    ["prevent-setTimeout","document.body.style.overflow"],
    ["prevent-addEventListener","load","/await|clientHeight/"],
    ["prevent-setTimeout","Function"],
    ["remove-node-text","script",".offsetHeight"],
    ["prevent-fetch","/googlesyndication|doubleclick|adsterra/"],
    ["prevent-setTimeout",".adsbygoogle"],
    ["prevent-setTimeout","/googlesyndication\\.com|offsetHeight/"],
    ["replace-node-text","script","if (document.hidden)","if (1)"],
    ["replace-node-text","script","/adWindow = window.open.*?;/","adWindow = true;"],
    ["set-constant","cmgpbjs","false"],
    ["set-constant","displayAdblockOverlay","false"],
    ["set-constant","google","false"],
    ["set-constant","start_full_screen_without_ad","false"],
    ["set-constant","drupalSettings.coolmath.hide_preroll_ads","true"],
    ["set-constant","sadbl","false"],
    ["remove-node-text","script","self == top"],
    ["set-constant","arrvast","[]"],
    ["trusted-set-local-storage-item","pdadsLastClosed","$now$"],
    ["prevent-addEventListener","click","adClickThrough"],
    ["remove-node-text","script","/document\\.write|MouseEvent|z-index:9999/"],
    ["noeval-if","Adblock"],
    ["set-constant","Object.prototype.adblockPlugin","undefined"],
    ["prevent-setInterval","getComputedStyle"],
    ["json-prune-xhr-response","source.ads","","propsToMatch","/player"],
    ["set-session-storage-item","bookingSearchAlreadyOpened","true"],
    ["remove-node-text","script","offsetParent"],
    ["remove-node-text","script","abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"],
    ["prevent-setTimeout","()=>","1000"],
    ["prevent-addEventListener","/click|pointerup/","handleUserAction"],
    ["replace-node-text","script","/(setTimeout\\([\\s\\S]*?createElement\\('a'\\)[\\s\\S]*?\\},)\\s*\\d{4}(\\);)/","$1 0$2"],
    ["remove-node-text","script","/detect/i"],
    ["remove-node-text","script","adConfig"],
    ["remove-node-text","script","overflow = 'hidden'"],
    ["remove-node-text","script","/setRequestHeader|decodeURIComponent/"],
    ["prevent-xhr","/vast.php?"],
    ["prevent-xhr","/click\\.com|preroll|native_render\\.js|acscdn/","length:10001"],
    ["prevent-setTimeout","]();}","500"],
    ["prevent-xhr","162.252.214.4","true"],
    ["prevent-xhr","c.adsco.re"],
    ["prevent-xhr","adsco.re:2087"],
    ["set-constant","ga","noopFunc"],
    ["set-constant","mediator","noopFunc"],
    ["set-constant","Object.prototype.subscribe","noopFunc"],
    ["set-constant","gbTracker","{}"],
    ["set-constant","gbTracker.sendAutoSearchEvent","noopFunc"],
    ["set-constant","network_user_id"],
    ["set-constant","datalayer","[]"],
    ["set-constant","fingerprint","{}"],
    ["set-constant","get_fingerprint","noopFunc"],
    ["nano-setTimeout-booster","isPeriodic","2200","0.001"],
    ["nano-setTimeout-booster","isPeriodic","2300","0.001"],
    ["abort-current-script","document.createElement",".js"],
    ["prevent-fetch","body:browser"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["remove-node-text","script","error-report.com"],
    ["prevent-xhr","log-sdk.ksapisrv.com/rest/wd/common/log/collect method:POST"],
    ["href-sanitizer","a[href^=\"https://clicks.trx-hub.com/\"][href*=\"bn5x.net\"]","?q?u"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"url=http\"]:is([href^=\"https://cc.\"][href*=\".com/v1/otc/\"],[href^=\"https://go.skimresources.com\"],[href^=\"https://go.redirectingat.com\"],[href^=\"https://invol.co/aff_m?\"],[href^=\"https://shop-links.co/link\"],[href^=\"https://track.effiliation.com/servlet/effi.redir?\"],[href^=\"https://atmedia.link/product?url=http\"],[href^=\"https://track.flexlinks\"],[href^=\"https://www.\"][href*=\".com/t/\"],[href*=\".prsm1.com/r?\"],[href*=\".com/click-\"],[href*=\".net/click-\"],a[href*=\".com/t/t?a=\"],[href*=\".com/a.ashx?\"],a[href*=\".dk/t/t?a=\"])","?url"],
    ["href-sanitizer","body a[href*=\"/Proxy.ashx?\"][href*=\"GR_URL=http\"]","?GR_URL"],
    ["href-sanitizer","body a[href*=\".com/r.cfm?\"][href*=\"urllink=http\"]","?urllink"],
    ["href-sanitizer","body a[href^=\"https://link.zhihu.com/?target=http\"]","?target"],
    ["remove-cookie","realm.cookiesAndJavascript"],
    ["remove-cookie","/^blaize_/","when","scroll keydown"],
    ["remove-cookie","/_pcid|_pctx|amp_|cX|incap/","when","scroll keydown"],
    ["set-local-storage-item","/amplitude|lastUtms|gaAccount|cX|_ls_ttl/","$remove$"],
    ["set-session-storage-item","_cX_S","$remove$"],
    ["prevent-requestAnimationFrame","cX_atfr"],
    ["remove-cookie","/^(ev|vocuser)_/","when","scroll keydown"],
    ["remove-cookie","vmidv1"],
    ["set-local-storage-item","csg_uid","$remove$"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["prevent-xhr","viewer.json"],
    ["prevent-fetch","viewer.json"],
    ["prevent-xhr","method:/POST/i timeline.json"],
    ["prevent-fetch","method:/POST/i timeline.json"],
    ["prevent-xhr","viewer_context.json"],
    ["prevent-fetch","viewer_context.json"],
  ];
  const HOSTS = {"0l23movies.*":[87],"0xxx.ws":[13,20],"18-teen-porn.com":[28],"9908ww.com":[27],"9xupload.*":[31],"afl3ua5u.xyz":[13,175],"al4a.com":[28],"alphatv.gr":[259],"andrenalynrushplay.cfd":[227],"animefever.cc":[19],"apkship.shop":[21,197],"ashemaletube.*":[68,69,70],"auto-data.net":[63],"avoiderrors.com":[59],"babla.*":[291,292,293,294,295,296],"badgehungry.com":[2],"basketballbuzz.ca":[146],"bceagles.com":[120],"beaumontenterprise.com":[304],"bebasbokep.online":[223,224],"bien.hu":[291,292,293,294,295,296],"bordertelegraph.com":[7],"boysxclusive.com":[81],"bradleybraves.com":[120],"browncrossing.net":[21],"buickforums.com":[19],"busuu.com":[144],"c2g.at":[26,136],"camsmut.com":[271],"cheater.ninja":[50,82,198],"cheatermad.com":[50,176],"citationmachine.net":[16,17,18],"clickhole.com":[278],"cloudvideotv.*":[13,91],"colnect.com":[219,220,221,222],"consoletarget.com":[24],"coolmathgames.com":[25,247,248,249,250,251,283],"cryptonor.xyz":[88],"cut-fly.com":[13,26],"dailymail.co.uk":[72],"dailymail.com":[72],"dankmemer.lol":[196],"darknessporn.com":[42,161],"dattebayo-br.com":[186],"dayspedia.com":[291,292,293,294,295,296],"diariovasco.com":[310],"dictionary.cambridge.org":[291,292,293,294,295,296],"domaha.tv":[148],"doorblog.jp":[291,292,293,294,295,296],"dorsetecho.co.uk":[7],"drivefire.co":[33],"dualshockers.com":[58,211],"dz4up1.com":[96],"ebaticalfel.com":[13],"ecac.org":[120],"elconfidencial.com":[306,307,308,309],"emporda.info":[110,228],"esportivos.*":[197],"esportivos.fun":[204],"evileaks.*":[123],"fairyhorn.cc":[119],"fapnut.net":[269],"file.magiclen.org":[90],"filiser.eu":[213],"filmizleplus.cc":[216],"fit4art.com":[78],"fle-5r8dchma-moo.com":[13,175],"fotbolltransfers.com":[29],"franceprefecture.fr":[131,146],"freewebcart.com":[93],"friscofighters.com":[120],"frprn.com":[36],"fullywatchonline.com":[44],"fxporn69.*":[38,55,64],"gamereactor.*":[137],"getfreesmsnumber.com":[48],"gfx-station.com":[195],"goeags.com":[120],"gostream.*":[45],"gousfbulls.com":[120],"gupload.xyz":[225,256,257],"hackingwithreact.com":[100],"hayatarehber.com":[80],"hdbraze.com":[71],"hdmotori.it":[62],"hdmoviefair.*":[130],"hdtube.porn":[23,103],"hidan.co":[206,207],"hidan.sh":[206,207],"hiraethtranslation.com":[138,185],"hlsplayer.top":[13],"hostmath.com":[58],"hotjapaneseshows.com":[85,86],"hqq.*":[13,29,74,252,253],"igram.*":[25],"imgdawgknuttz.com":[41,46,95,102],"imgrock.*":[9,13,30,34,51,53,77],"imgview.*":[9,13,47,51,52],"imleagues.com":[235],"indiewire.com":[7],"iptvpulse.top":[210,242,243,244,245,246],"ithinkilikeyou.net":[107],"jacquieetmichelelite.com":[60],"japanesefuck.com":[8],"japansex.me":[85,86],"javcl.com":[118,126],"javhdvideo.org":[119],"javplayer.cc":[13],"javplayer.com":[266],"javplayer.me":[13],"jeniusplay.com":[13,150,151],"jipinsoft.com":[3],"jljbacktoclassic.com":[300,302],"kaliscan.io":[229],"kentstatesports.com":[120],"kickasssubtitles.com":[270],"kiddyearner.com":[158,173,174],"knshow.com":[241],"kontenterabox.com":[214],"kshowsubindo.org":[122],"l23movies.*":[66],"lakeshowlife.com":[291,292,293,294,295,296],"lesbianfantasyxxx.com":[1,73],"link.softoroom.org":[267],"linkz.*":[13],"live-sport.duktek.pro":[13,33],"livesport.ws":[104],"livetv.moviebite.cc":[140,260],"lovegrowswild.com":[2],"ludwig-van.com":[193],"mangamanga.*":[99],"mejortorrents.*":[5],"meong.club":[56],"mhdsports.*":[146,194],"mmacore.tv":[97],"moms.com":[58,211],"money.bg":[155,156],"money.pl":[141],"moneyhouse.ch":[121],"moonembed.*":[13,190,191,192],"morganhillwebcam.com":[84],"motofakty.pl":[125],"moviexxx.mobi":[85,86],"mrscript.net":[19],"mylivestream.pro":[22,197],"mypapercraft.net":[14],"neilpatel.com":[226],"netu.ac":[74],"newser.com":[0],"newsextv.com":[35],"nicematin.com":[238],"nitroflare.com":[15,43],"novinky.cz":[134],"nowosci.com.pl":[125],"oceanoffgames.com":[5],"officedepot.*":[281,282],"officedepot.co.cr":[279,280],"officedepot.fr":[289],"okanime.*":[5,13,114],"okusama-kijyo.com":[291,292,293,294,295,296],"olarila.com":[58,78],"onscreens.me":[76,129,157],"opvid.*":[13],"ourcoincash.xyz":[127,133,152,258],"papafoot.*":[131],"parasportontario.ca":[98],"parenting.pl":[141],"parzibyte.me":[117],"pasadenastarnews.com":[75,313],"pdfdrive.to":[255],"pezporn.com":[54],"phonenumber-lookup.info":[94],"pianetalecce.it":[209],"platinporno.com":[115],"play.1188.lv":[261],"player.xxxbestsites.com":[76],"pocketnow.com":[58,211],"pokemundo.com":[135],"pomorska.pl":[125],"pornbimbo.com":[57],"pornhat.*":[28],"pornhat.asia":[85,86],"pornohexen.com":[172],"practicequiz.com":[61],"prod-tv.wp.pl":[142],"produsat.com":[116],"profitline.hu":[291,292,293,294,295,296],"psarips.*":[9],"qcheng.cc":[143],"quefaire.be":[291,292,293,294,295,296],"quesonlosvaloreseticos.com":[124,187],"radio-deejay.com":[131],"radiotunes.com":[159],"readcomiconline.*":[128,183,184],"realgfporn.com":[8,23,34,37,38,39,40],"rediff.com":[160],"references.be":[291,292,293,294,295,296],"repack-games.com":[149,215],"rnbastreams.com":[6],"robloxscripts.com":[93],"sankaku.app":[19],"scandichotels.com":[284],"search.brave.com":[290],"selfhostt.com":[19],"send.cm":[13,212],"send.now":[212],"senmanga.com":[33],"sexanimesex.com":[85,86],"sharemods.com":[101],"sobatkeren.*":[13],"softfully.com":[82],"southhemitv.com":[291,292,293,294,295,296],"southpark.cc.com":[153,154],"splinternews.com":[278],"sportlife.es":[67],"sportsplays.com":[79],"stablerarena.com":[120],"stirr.com":[172],"sumaburayasan.com":[291,292,293,294,295,296],"superfastrelease.xyz":[239,240],"talksport.com":[236,237,264,265],"techradar.com":[4,301],"telecharger-igli4.*":[61],"teleclub.xyz":[162],"temp-mail.africa":[268],"temp-mail.lol":[234],"temp-mail.org":[83],"tempumail.com":[145],"tennisstreams.*":[11],"the-military-guide.com":[2],"theavtimes.com":[2,108,109],"theoaklandpress.com":[75,313],"theverge.com":[305,311,312],"thuglink.com":[89],"tokopedia.com":[199,200,201,202],"tportal.hr":[291,292,293,294,295,296,297],"truckingboards.com":[3],"tryboobs.com":[10,12],"tune.pk":[32],"unlvrebels.com":[120],"up-4ever.net":[13,241],"up-load.io":[1,55],"uptomega.*":[49],"variety.com":[105,106,299],"veev.to":[13,263,272,273,274,275,276,277],"vidhidepre.com":[208],"vipboxtv.*":[65],"vods.tv":[205],"waaw.*":[13,74,76,157,253,254],"washingtonpost.com":[111,112,113],"welsh-dictionary.ac.uk":[285,286],"wetter3.de":[203],"wizzair.com":[262],"wunderground.com":[7,139,287,288],"www.cc.com":[230,231,232,233],"x.com":[163,164,165,166,167,168,169,170,171,314,315,316,317,318,319],"xbaaz.com":[217,218],"xfreehd.com":[188,189],"xhamster42.*":[177,178,179,180,181,182],"xxporner.com":[115],"xxxhothub.com":[85,86],"youtubedownloader.*":[13],"yunjiema.top":[147],"yurn.online":[13],"zealtyro.com":[132],"zenradio.com":[159],"zhihu.com":[298,303],"zooqle.*":[5,92]};
  const EXCEPT = {"games.dailymail.co.uk":[72],"games.dailymail.com":[72],"vr.pornhat.*":[28]};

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
