// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["noeval"],
    ["abort-on-property-read","__eiPb"],
    ["abort-on-property-read","detector"],
    ["prevent-setTimeout","adb"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["nowebrtc"],
    ["abort-on-property-write","Fingerprint2"],
    ["abort-on-property-read","open"],
    ["prevent-addEventListener","load","onload"],
    ["abort-on-property-read","exoNoExternalUI38djdkjDDJsio96"],
    ["prevent-window-open"],
    ["abort-on-property-write","adcashMacros"],
    ["prevent-xhr","googlesyndication"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["abort-on-property-read","Adcash"],
    ["remove-node-text","script","/adbl/i"],
    ["abort-current-script","String.fromCharCode","shift"],
    ["abort-on-property-read","PopAds"],
    ["prevent-addEventListener","","_0x"],
    ["prevent-addEventListener","","Adblock"],
    ["abort-on-property-write","Adcash"],
    ["abort-on-property-read","ExoLoader"],
    ["abort-on-property-read","loadTool"],
    ["nano-setInterval-booster"],
    ["set-constant","blurred","false"],
    ["abort-on-property-read","decodeURI"],
    ["set-constant","page_params.holiday_promo","true"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["abort-on-property-write","t4PP"],
    ["prevent-addEventListener","","open"],
    ["abort-on-property-read","AaDetector"],
    ["popads-dummy"],
    ["remove-node-text","script","window.open"],
    ["abort-on-property-read","btoa"],
    ["abort-current-script","document.createElement","script"],
    ["abort-current-script","Math","XMLHttpRequest"],
    ["set-constant","console.clear","trueFunc"],
    ["abort-on-property-read","popns"],
    ["abort-on-property-read","ALoader"],
    ["abort-current-script","atob","decodeURIComponent"],
    ["prevent-addEventListener","","_blank"],
    ["abort-on-property-read","ExoLoader.addZone"],
    ["abort-on-property-read","console.clear"],
    ["abort-current-script","document.getElementById","undefined"],
    ["abort-on-property-read","exoJsPop101"],
    ["abort-on-property-write","tiPopAction"],
    ["abort-on-property-read","AdservingModule"],
    ["abort-on-property-read","__Y"],
    ["noeval-if","ExoLoader"],
    ["set-constant","flashvars.adv_pause_html"],
    ["abort-current-script","btoa","BOOTLOADER_LOADED"],
    ["abort-on-property-read","PerformanceLongTaskTiming"],
    ["abort-on-property-write","smrtSB"],
    ["prevent-window-open","_blank"],
    ["abort-on-property-read","dataPopUnder"],
    ["abort-current-script","__ads"],
    ["abort-current-script","setTimeout","____POP"],
    ["prevent-fetch","googlesyndication"],
    ["abort-on-property-write","adBlockDetected"],
    ["prevent-setTimeout","innerText","2000"],
    ["prevent-addEventListener","DOMContentLoaded","shortener"],
    ["set-constant","openPopunder","noopFunc"],
    ["abort-on-property-read","Aloader.serve"],
    ["abort-on-property-read","app_vars.force_disable_adblock"],
    ["set-constant","_sp_.msg.displayMessage","noopFunc"],
    ["abort-on-property-read","glxopen"],
    ["abort-current-script","$","open"],
    ["abort-on-property-read","googletag"],
    ["prevent-xhr","method:HEAD"],
    ["set-constant","frg","1"],
    ["remove-attr","target"],
    ["set-constant","ads","true"],
    ["abort-current-script","$","#pageWrapper"],
    ["set-constant","gadb","false"],
    ["prevent-setTimeout","showPopup"],
    ["abort-on-property-write","adBlocker"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["nano-setTimeout-booster","tick"],
    ["prevent-setTimeout","/adblock/i"],
    ["abort-current-script","RegExp","'0x"],
    ["abort-on-property-write","ABD"],
    ["abort-on-property-read","adtoniq"],
    ["remove-attr","href","#clickfakeplayer"],
    ["abort-on-property-read","aclib"],
    ["abort-on-property-read","jwplayer.utils.Timer"],
    ["noeval-if","ads"],
    ["remove-attr","type","input[value^=\"http\"]"],
    ["abort-current-script","Date","='\\x"],
    ["abort-current-script","document.head.appendChild","='\\x"],
    ["abort-on-property-read","$REACTBASE_STATE.serverModules.push"],
    ["abort-current-script","Math.random","Exoloader"],
    ["prevent-setTimeout","offsetWidth"],
    ["prevent-addEventListener","/^(?:click|mousedown|mouseup)$/","di()"],
    ["prevent-addEventListener","popstate"],
    ["prevent-setTimeout","check","1"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["abort-on-property-read","adUnits"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["replace-node-text","script","/'globalConfig':.*?\",\\s};var exportz/s","};var exportz"],
    ["prevent-xhr","damoh"],
    ["abort-current-script","setTimeout","popi"],
    ["abort-current-script","$","detected"],
    ["abort-current-script","document.getElementById","length"],
    ["noeval-if","debugger"],
    ["prevent-setTimeout","0x"],
    ["abort-on-property-read","STREAM_CONFIGS"],
    ["remove-attr","target",".clickbutton"],
    ["prevent-addEventListener","load",".appendChild"],
    ["prevent-setTimeout","native"],
    ["nano-setInterval-booster","countdown","*","0.001"],
    ["abort-on-property-read","mdp_deblocker"],
    ["prevent-setTimeout","alert"],
    ["prevent-addEventListener","mouseleave","NativeDisplayAdID"],
    ["prevent-addEventListener","DOMContentLoaded","adsBlocked"],
    ["nano-setTimeout-booster","","10000","0"],
    ["abort-current-script","addEventListener","blocker"],
    ["set-constant","sssp","emptyObj"],
    ["remove-cookie","qusnyQusny"],
    ["remove-attr","style","[style*=\"background-image: url\"]","stay"],
    ["remove-attr","href","[href*=\"click?\"]","stay"],
    ["prevent-setTimeout","offsetHeight"],
    ["prevent-setTimeout","Delay"],
    ["abort-on-stack-trace","document.getElementsByTagName","adsBlocked"],
    ["abort-on-stack-trace","parseInt","adsBlocked"],
    ["abort-current-script","document.dispatchEvent"],
    ["prevent-fetch","doubleclick"],
    ["prevent-setTimeout","getComputedStyle"],
    ["nano-setInterval-booster","consoleLoaded?clearInterval"],
    ["set-local-storage-item","WPadbd","$remove$"],
    ["remove-node-text","script","AdBlock"],
    ["abort-current-script","document.createElement","click"],
    ["prevent-addEventListener","click","open"],
    ["prevent-addEventListener","scroll","function(e)"],
    ["remove-node-text","script","deblocker"],
    ["replace-node-text","script","/reymit_ads_for_categories\\.length>0|reymit_ads_for_streams\\.length>0/g","false"],
    ["prevent-setTimeout","/adsbygoogle|adblock|innerHTML|setTimeout/"],
    ["prevent-requestAnimationFrame","/innerHTML|_0x/"],
    ["prevent-setTimeout","biteDisplay"],
    ["set-constant","blext","true"],
    ["set-constant","nudgeAdBlock","noopFunc"],
    ["prevent-xhr","/googlesyndication|ads/"],
    ["prevent-setInterval","analytics.initialized"],
    ["abort-on-property-read","GeneratorAds"],
    ["abort-on-stack-trace","setTimeout","adsBlocked"],
    ["replace-node-text","script","/if \\(api && url\\).+/s","window.location.href = url","condition","quick-link"],
    ["remove-node-text","script","/ads?Block/i"],
    ["remove-node-text","script","chkADB"],
    ["json-prune-fetch-response","plugins.adService"],
    ["json-prune","plugins.adService"],
    ["remove-node-text","script","/window\\[\\'open\\'\\]/"],
    ["abort-on-stack-trace","setTimeout","ads"],
    ["prevent-requestAnimationFrame","++"],
    ["abort-current-script","document.createElement","globalThis"],
    ["trusted-suppress-native-method","fetch","\"flashtalking\""],
    ["prevent-addEventListener","click","triggered"],
    ["abort-current-script","Math","localStorage['\\x"],
    ["prevent-addEventListener","click","ShouldShow"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["replace-node-text","script","(adEnable)","(true)"],
    ["replace-node-text","script","(download_click == false)","(false)"],
    ["replace-node-text","script","blockCompletely();"],
    ["set-cookie","ads","10"],
    ["set-constant","download_click","true"],
    ["remove-node-text","script","name="],
    ["nano-setInterval-booster","downloadTimer"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["set-cookie","__pf","1"],
    ["prevent-setTimeout","readyWait"],
    ["set-constant","NoAdBlock","noopFunc"],
    ["remove-node-text","script","imgSrc"],
    ["remove-node-text","script","popundersPerIP"],
    ["remove-node-text","script","aclib.runPop"],
    ["remove-node-text","script","fromCharCode"],
    ["prevent-addEventListener","load","showcfkModal"],
    ["set-constant","Object.prototype.ADBLOCK_DETECTION"],
    ["prevent-xhr","/ad/"],
    ["prevent-setTimeout","ad_block_detector"],
    ["set-constant","cabdSettings","undefined"],
    ["abort-current-script","WebAssembly","Promise"],
    ["set-constant","HTMLScriptElement.prototype.onerror","undefined"],
    ["remove-node-text","script","adetect"],
    ["set-constant","Object.prototype.adUrl"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["prevent-window-open","!vidsrc."],
    ["noeval-if","adsbygoogle"],
    ["prevent-setTimeout","document['\\x"],
    ["abort-on-property-write","showADBOverlay"],
    ["set-local-storage-item","adWatched","true"],
    ["nano-setInterval-booster","circle_animation"],
    ["nano-setTimeout-booster","CountBack","990"],
    ["prevent-xhr","cloudflareinsights"],
    ["abort-on-property-write","onpopstate"],
    ["remove-class","froc-blur","","stay"],
    ["remove-node-text","script","/delete window|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],
    ["prevent-window-open","!/^\\/|_self|alexsports|nativesurge/"],
    ["remove-node-text","script","/eval|adb/i"],
    ["set-constant","SaveFiles.add","noopFunc"],
    ["remove-node-text","script","catcher"],
    ["abort-current-script","document.createElement","pop_tag"],
    ["prevent-window-open","/^ [-\\d]/"],
    ["replace-node-text","script","/window\\.location\\.replace\\([^)]+\\);?/g"],
    ["prevent-window-open","!magnetdl.","1"],
    ["remove-node-text","script","/dismissAdBlock|533092QTEErr/"],
    ["remove-node-text","script","detectAdBlock"],
    ["remove-node-text","script","ad-gate"],
    ["prevent-setTimeout",".adsbygoogle"],
    ["abort-current-script","Date.now","shouldRun"],
    ["set-local-storage-item","pbs_action_taken","true"],
    ["trusted-set-local-storage-item","pbs_action_time","$now$"],
    ["remove-node-text","script","const popup"],
    ["prevent-setTimeout","._$","2000"],
    ["prevent-setInterval","._$","3000"],
    ["prevent-setTimeout","utilAds"],
    ["prevent-fetch","/adsbygoogle|google-analytics|ads-twitter|doubleclick/"],
    ["prevent-setTimeout","detectAdBlock"],
    ["prevent-setTimeout","/offsetHeight|getComputedStyle/"],
    ["set-constant","adb_failed","false"],
    ["replace-node-text","script","= '30'","= '0'"],
    ["remove-node-text","script",".open","includes","\\\\x20*"],
    ["prevent-setTimeout","/timed out|\\?\\?=/"],
    ["prevent-fetch","method:HEAD","length:10001"],
    ["replace-node-text","script","/\\bwindow.dataLayer =/","{let c=()=>self.KalturaPlayer?.setup&&self.invokeVideoPlayer?.call?self.invokeVideoPlayer(self.adTagUrlValue||''):setTimeout(c,150);setTimeout(c,150)}window.dataLayer ="],
    ["abort-current-script","Math.random","parseInt(localStorage['\\x"],
    ["replace-node-text","script","//tele();","telek3();"],
    ["replace-node-text","script","/!\\(Object\\.values.*?return false;/g"],
    ["replace-node-text","script","/[a-z]+\\(\\) &&/","!0&&"],
    ["remove-node-text","script","location.reload"],
    ["set-constant","Object.prototype.adService.initialize","noopFunc"],
    ["remove-attr","data-woman-ex","a[href][data-woman-ex]"],
    ["set-constant","pa","{}"],
    ["set-constant","YT.ImaManager","noopFunc"],
    ["set-constant","UOLPD","{}"],
    ["set-constant","UOLPD.dataLayer","{}"],
    ["set-constant","__configuredDFPTags","{}"],
    ["set-constant","URL_VAST_YOUTUBE","{}"],
    ["set-constant","cpd_configdata","{}"],
    ["set-constant","cpd_configdata.url"],
    ["set-constant","_etmc","{}"],
    ["set-constant","_etmc.push","noopFunc"],
    ["set-constant","clicky","{}"],
    ["set-constant","clicky.goal","noopFunc"],
    ["set-constant","Adkit","noopFunc"],
    ["set-constant","pa.sendEvent","noopFunc"],
    ["set-constant","adobeDataLayer","{}"],
    ["set-constant","adobeDataLayer.push","noopFunc"],
    ["set-constant","freestar.newAdSlots","trueFunc"],
    ["set-constant","pa.getVisitorId","noopFunc"],
    ["abort-on-stack-trace","btoa","send"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["noeval-if","/07c225f3\\.online|content-loader\\.com|css-load\\.com|html-load\\.com/"],
    ["remove-node-text","script","error-report.com"],
    ["href-sanitizer","a[href^=\"https://click.linksynergy.com/\"][href*=\"link?id=\"][href*=\"&murl=http\"]","?murl"],
    ["href-sanitizer","a[href^=\"https://drivevideo.xyz/link?link=http\"]","?link"],
    ["set-constant","Object.prototype.updateModifiedCommerceUrl","noopFunc"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"u=http\"]:is([href*=\".com/c/\"],[href*=\".io/c/\"],[href*=\".net/c/\"],[href*=\"?subId1=\"],[href^=\"https://affportal.bhphoto.com/dl/redventures/?\"])","?u"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"url=http\"]:is([href^=\"https://cc.\"][href*=\".com/v1/otc/\"],[href^=\"https://go.skimresources.com\"],[href^=\"https://go.redirectingat.com\"],[href^=\"https://invol.co/aff_m?\"],[href^=\"https://shop-links.co/link\"],[href^=\"https://track.effiliation.com/servlet/effi.redir?\"],[href^=\"https://atmedia.link/product?url=http\"],[href^=\"https://track.flexlinks\"],[href^=\"https://www.\"][href*=\".com/t/\"],[href*=\".prsm1.com/r?\"],[href*=\".com/click-\"],[href*=\".net/click-\"],a[href*=\".com/t/t?a=\"],[href*=\".com/a.ashx?\"],a[href*=\".dk/t/t?a=\"])","?url"],
    ["href-sanitizer","body a[href^=\"https://go.redirectingat.com/\"][href*=\"&url=http\"]","?url"],
    ["href-sanitizer","body a[href*=\"awin1.com/\"][href*=\".php?\"][href*=\"ued=http\"]","?ued"],
    ["href-sanitizer","body a[href*=\"awin1.com/\"][href*=\".php?\"][href*=\"p=http\"]","?p"],
    ["remove-cookie","/bitmovin_analytics_uuid|sbgtvNonce|SUID/","when","scroll keydown"],
    ["prevent-xhr","/VisitorAPI|AppMeasurement/"],
    ["set-constant","Visitor","{}"],
    ["href-sanitizer","a[href*=\"https://www.mydealz.de/visit/\"][title^=\"https://\"]","[title]"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["abort-on-stack-trace","window.screen.height","setTimeout"],
  ];
  const HOSTS = {"123anime.*":[10,65,101],"2kspecialist.net":[116],"3movs.com":[31,48,49],"9now.nine.com.au":[247],"a6iqb4m8.xyz":[10,156],"abczdrowie.pl":[128],"acdriftingpro.com":[109,110],"aeonax.com":[104],"alldeepfake.ink":[10],"animepahe.*":[7,12,16,17],"animesexclip.com":[76,77],"animesup.info":[171],"apl373.me":[53],"apritos.com":[58],"asd.pics":[53],"ate60vs7zcjhsjo5qgv8.com":[189],"autoembed.app":[121,219],"autoembed.cc":[10,30,187],"badtaste.it":[19],"barefeetonthedashboard.com":[1,88,89],"barfuck.com":[27],"bbcuck.com":[209],"befap.com":[21,45],"bestreamsports.org":[201],"bigtitsxxxsex.com":[0,10,38],"blog.jp":[254,255,256,257,258,259],"bonstreams.net":[5],"brillen.de":[34],"bunkr.la":[131],"bysetayico.com":[10,171,173],"c1z39.com":[205,228],"campusfrance.org":[235,248],"cashbux.work":[86],"cctvwiki.com":[151],"chaturflix.cam":[225,226],"choco0202.work":[254,255,256,257,258,259],"cinetux.*":[52,83],"claimbits.net":[174],"cnet.com":[264,265,266],"columbiacougars.com":[98],"computer76.ru":[3],"cpmlink.net":[5,13,23,40],"cpopchanelofficial.com":[95],"crichdplays.ru":[171],"cuatro.com":[90],"cutdl.xyz":[24,63],"daytonflyers.com":[98],"donghuaworld.com":[53,123,146],"dvm360.com":[142],"elmundo.es":[97],"enjoyfuck.com":[0,62],"eroticmoviesonline.me":[5,150],"ezaudiobookforsoul.com":[183],"femdomtb.com":[7,59],"fileone.tv":[10],"filespace.com":[185,186],"flashplayer.fullstacks.net":[73],"flyanimes.cloud":[171],"freenem.com":[5],"freex2line.online":[94,152,153,154,155],"freex2line.onlinex":[57],"fullhd4k.com":[23],"games4king.com":[70],"gamezhero.com":[71],"gayfor.us":[37],"gaypornhdfree.*":[114],"giornalone.it":[254,255,256,257,258,259],"gloryshole.com":[125],"gohuskies.com":[98],"goracers.com":[98],"gputrends.net":[193],"guiafinanceiro.top":[222,223],"hikvision.com":[235,248,252],"home-made-videos.com":[27,96],"hornpot.net":[84,199,200],"hscprojects.com":[144],"idokep.hu":[254,255,256,257,258,259],"iir.ai":[6,7,24,35,63,108],"ikarishintou.com":[254,255,256,257,258,259],"imihu.net":[254,255,256,257,258,259],"iprima.cz":[148,149],"iqksisgw.xyz":[191],"itpro.co.uk":[4],"jamaicaobserver.com":[254,255,256,257,258,259],"japanxxx.asia":[76,77],"k511.me":[43],"katfile.*":[10,78,79,132,164,165,166,167,168,169],"kukaj.io":[10],"kwejk.pl":[198],"kyousoku.net":[254,255,256,257,258,259],"laleggepertutti.it":[254,255,256,257,258,259],"latinabbw.xyz":[96],"learn-cpp.org":[179],"letsdopuzzles.com":[147],"lewdzone.com":[184,194,195],"linkshortify.com":[145],"m.timesofindia.com":[3],"macrotrends.net":[80,81,245,246],"magnetdl.*":[206,207],"mainlinemedianews.com":[274],"mamastar.jp":[254,255,256,257,258,259],"mandai.com":[249,250],"mangafire.to":[53,172,216,217],"mangakakalove.com":[10],"manganato.gg":[10],"manwan.xyz":[112],"marketbeat.com":[113],"mcfucker.com":[28],"mega-dvdrip.*":[60],"megadrive-emulator.com":[138,139],"meteopool.org":[12],"mhdtvsports.*":[15,134],"mlwbd.*":[86,87],"mmastreams.me":[20],"mmsmasala.com":[208],"montrealgazette.com":[233],"motherandbaby.co.uk":[4],"moviesnation.*":[53,197],"mp4upload.com":[11,14],"mpo-mag.com":[72],"mxdrop.click":[224],"mydealz.de":[273],"mywatchseries.*":[5],"naniplay.com":[10],"naruldonghua.com":[190],"natgeotv.com":[271,272],"nationalpost.com":[233],"nbcnews.com":[262,265,266,268,269],"needrom.com":[136,137],"nelomanga.net":[10],"netflixporno.net":[9,10,263],"netoff.co.jp":[243,244],"newsonthegotoday.com":[106,107],"nontonx.com":[229,230,231,232],"nosubapp.com":[220],"novojoy.com":[30],"ocsoku.com":[254,255,256,257,258,259],"ondebola.com":[218],"oneidadispatch.com":[274],"onetimethrough.com":[1],"opentunnel.net":[68,196],"oswegolakers.com":[98],"oxfordlearnersdictionaries.com":[254,255,256,257,258,259],"paktech2.com":[61,178],"parentcircle.com":[133],"peliculas-dvdrip.*":[46,60],"perplexity.ai":[275],"personality-database.com":[251],"pixvid.org":[53],"plagiarismchecker.co":[74],"player.gayfor.us":[10],"player.videogameszone.de":[99],"polygon.com":[57,188],"pornoeggs.com":[7],"pornslash.com":[53],"pornult.com":[10,33,44,91,92],"pornve.com":[10,69],"pornwatchers.com":[21,27],"postermockup.com":[144],"primevid.click":[10],"qvzidojm.com":[205,228],"replica-watch.info":[114],"reymit.ir":[135],"ringsidenews.com":[67],"savealoonie.com":[111],"savefiles.*":[203],"savefiles.com":[192,202],"sexxxanimal.com":[76,77],"seznam.cz":[118],"seznamzpravy.cz":[105,119,120],"sheshaft.com":[25],"short-fly.com":[24],"silkengirl.*":[9,22,41],"skpb.live":[39],"soundpark-club.*":[34,66],"soy502.com":[103],"spambox.xyz":[182],"speedporn.*":[9,10],"speedporn.net":[263],"speedporn.pw":[263],"speisekarte.de":[122],"sportmargin.live":[176],"sportmargin.online":[176],"sportsonline.si":[177],"sportsonline.so":[20],"srvy.ninja":[140,141],"stayglam.com":[50],"stoutbluedevils.com":[98],"subsvip.com":[115],"sulasokvids.net":[212],"sunshine-live.de":[241,242],"techsynchron.com":[213,214,215],"tek.no":[100],"telecinco.es":[90],"theglobeandmail.com":[75],"thehackernews.com":[175],"thertstv.com":[211],"thewebsitesbridge.com":[57],"thisisfutbol.com":[51],"timesofindia.com":[2],"topflix.*":[10,23,42],"topspeed.com":[57,188],"topstarnews.net":[260,261],"topvideosgay.com":[7],"totalsportekhd.com":[29],"towsontigers.com":[98],"tubesex.me":[0,62],"tuxnews.it":[124],"tv.wp.pl":[129],"tweakers.net":[253],"ujav.me":[10,47,85],"ultimateninjablazingx.com":[1,88,89],"uns.bio":[10],"uol.com.br":[236,237,238,239,240],"usgamer.net":[64],"usi32.com":[254,255,256,257,258,259],"uwbadgers.com":[98],"vandaaginside.nl":[180,181],"vanillatweaks.net":[170],"vermangasporno.com":[18,54],"vidop.*":[36,93],"vids.st":[32,204],"vintage-erotica-forum.com":[10,55,56],"voyeurxxxfree.com":[0,62],"walftech.com":[10,221],"watchhentai.net":[130],"watchsuitsonline.net":[10],"webnoveltranslations.com":[210],"weknowconquer.com":[127],"windowscentral.com":[267],"windowsonarm.org":[126],"woman.excite.co.jp":[234],"wpde.com":[270],"www.seznam.cz":[117],"x2download.com":[143],"xhplanet2.com":[158,159,160,161,162,163],"xhspot.com":[158,159,160,161,162,163],"xiaomi-miui.gr":[102],"xvideos2.com":[10,157],"youporn.*":[26],"your-daily-girl.com":[82],"yumstories.com":[27],"zeenewspunjabi.com":[227],"zwergenstadt.com":[8],"zxi.mytechroad.com":[123]};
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
