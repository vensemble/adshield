// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["prevent-fetch","adsbygoogle"],
    ["noeval"],
    ["abort-on-property-read","__eiPb"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["nowebrtc"],
    ["abort-on-property-write","_sp_"],
    ["abort-on-property-read","ExoLoader.serve"],
    ["abort-on-property-write","Fingerprint2"],
    ["abort-on-property-read","open"],
    ["abort-current-script","setTimeout","admc"],
    ["prevent-window-open"],
    ["abort-on-stack-trace","String.prototype.charCodeAt","ai_"],
    ["nofab"],
    ["abort-current-script","$","window.open"],
    ["abort-on-property-write","adcashMacros"],
    ["prevent-xhr","googlesyndication"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["abort-on-property-read","Adcash"],
    ["remove-node-text","script","/adbl/i"],
    ["abort-on-property-read","ExoLoader"],
    ["set-constant","blurred","false"],
    ["abort-on-property-read","decodeURI"],
    ["abort-on-property-write","__NA"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["abort-on-property-read","adBlockDetected"],
    ["popads.net"],
    ["abort-on-property-read","AaDetector"],
    ["abort-current-script","document.createElement","script"],
    ["abort-on-property-write","atOptions"],
    ["prevent-addEventListener","getexoloader"],
    ["set-constant","adblock","false"],
    ["abort-on-property-write","popzone"],
    ["set-constant","FlixPop.isPopGloballyEnabled","falseFunc"],
    ["prevent-addEventListener","","/exo"],
    ["abort-on-property-read","ExoLoader.addZone"],
    ["abort-on-property-read","console.clear"],
    ["abort-current-script","document.getElementById","undefined"],
    ["abort-on-property-read","CustomEvent"],
    ["abort-on-property-read","exoJsPop101"],
    ["abort-on-property-read","popjs.init"],
    ["abort-current-script","addEventListener","-0x"],
    ["abort-on-property-write","smrtSP"],
    ["abort-current-script","atob"],
    ["abort-on-property-read","AdservingModule"],
    ["abort-on-property-read","__Y"],
    ["abort-current-script","btoa","BOOTLOADER_LOADED"],
    ["prevent-addEventListener","load","nextFunction"],
    ["abort-on-property-write","smrtSB"],
    ["prevent-window-open","_blank"],
    ["abort-on-property-read","adblock"],
    ["set-constant","puShown","true"],
    ["set-cookie","ADBp","yes"],
    ["set-cookie","ADBpcount","1"],
    ["abort-on-property-write","EPeventFire"],
    ["prevent-setTimeout","additional_src","300"],
    ["prevent-fetch","googlesyndication"],
    ["abort-on-property-write","adBlockDetected"],
    ["prevent-addEventListener","DOMContentLoaded","adlinkfly"],
    ["set-constant","path"],
    ["json-prune","*","*.adserverDomain"],
    ["abort-on-property-read","mm"],
    ["prevent-addEventListener","DOMContentLoaded","shortener"],
    ["prevent-addEventListener","","0x"],
    ["nano-setInterval-booster","","","0"],
    ["prevent-addEventListener","/^(?:click|mousedown)$/","_0x"],
    ["abort-current-script","addEventListener","document.createElement"],
    ["abort-on-property-write","btoa"],
    ["remove-attr","srcdoc","iframe"],
    ["abort-on-property-write","decodeURIComponent"],
    ["abort-on-property-read","Aloader.serve"],
    ["abort-on-property-read","app_vars.force_disable_adblock"],
    ["abort-current-script","document.addEventListener","google_ad_client"],
    ["prevent-setTimeout","_0x"],
    ["abort-on-property-write","adBlockRunning"],
    ["prevent-setTimeout","n.trigger","1"],
    ["set-constant","CnnXt.Event.fire","noopFunc"],
    ["abort-on-property-read","BetterJsPop"],
    ["remove-attr","target"],
    ["prevent-setTimeout","location.href"],
    ["abort-on-property-write","checkAdBlocker"],
    ["abort-current-script","Math.floor","iframeTestTimeMS"],
    ["abort-current-script","document.getElementById","banner"],
    ["prevent-fetch","ads"],
    ["prevent-addEventListener","load","isBlanketFound"],
    ["abort-current-script","addEventListener","nextFunction"],
    ["prevent-window-open","//"],
    ["remove-node-text","script","FingerprintJS"],
    ["set-constant","gadb","false"],
    ["prevent-setTimeout","showPopup"],
    ["prevent-setTimeout","innerHTML"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["remove-attr","onclick","[onclick^=\"window.open\"]"],
    ["nano-setTimeout-booster","tick"],
    ["prevent-xhr","ads"],
    ["prevent-setTimeout","adspot_top","1500"],
    ["abort-on-property-read","XMLHttpRequest"],
    ["abort-current-script","I833"],
    ["abort-on-property-read","TID"],
    ["prevent-window-open","!/download\\/|link/"],
    ["prevent-setTimeout","adblock","5"],
    ["abort-current-script","document.getElementById","block"],
    ["prevent-addEventListener","/^/","0x"],
    ["prevent-setInterval","visibility","1000"],
    ["prevent-setTimeout","sadbl"],
    ["abort-current-script","Object.defineProperty","break;case"],
    ["abort-on-property-read","aclib"],
    ["abort-on-property-read","jwplayer.utils.Timer"],
    ["noeval-if","ads"],
    ["abort-current-script","Date","='\\x"],
    ["abort-current-script","document.head.appendChild","='\\x"],
    ["set-constant","pr_okvalida","true"],
    ["abort-current-script","btoa","href"],
    ["abort-on-property-read","adsBlocked"],
    ["abort-on-property-write","mdp_deblocker"],
    ["abort-current-script","$","modal"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["prevent-setTimeout","nextFunction"],
    ["nano-setInterval-booster","i--"],
    ["set-constant","Time_Start","0"],
    ["abort-on-property-read","b2a"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["remove-node-text","script","homad"],
    ["abort-on-property-read","doads"],
    ["abort-current-script","$",".test"],
    ["abort-on-property-read","googlefc"],
    ["abort-on-property-read","adthrive"],
    ["prevent-addEventListener","DOMContentLoaded","AdBlock"],
    ["set-constant","adBlock","false"],
    ["nano-setTimeout-booster","shortConfig","15000"],
    ["abort-on-property-write","akadb"],
    ["set-cookie","unlock_chapter_guest","1"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["abort-current-script","$",".show"],
    ["remove-class","unclickable","","stay"],
    ["remove-node-text","script","/deblocker|chp_ad/"],
    ["abort-current-script","document.createElement","window.open"],
    ["prevent-addEventListener","click","open"],
    ["prevent-window-open","cpmecs"],
    ["set-cookie","ads","off"],
    ["prevent-setTimeout","/adlink/i"],
    ["remove-attr","onclick","[onclick]","complete"],
    ["replace-node-text","script","/window.open.adUrl.*;/"],
    ["replace-node-text","script","openNewTabAdClicked = false","openNewTabAdClicked = true","sedCount","3"],
    ["replace-node-text","script","copyAdClicked = false","copyAdClicked = true","sedCount","3"],
    ["prevent-window-open","noreferrer"],
    ["abort-on-stack-trace","Object.getPrototypeOf","plugins"],
    ["remove-node-text","#text","/\u30b9\u30dd\u30f3\u30b5\u30fc\u30ea\u30f3\u30af|Sponsored Link|\u5e7f\u544a/"],
    ["prevent-setTimeout","onDetected"],
    ["remove-node-text","script","navigator.brave"],
    ["set-constant","penci_adlbock.ad_blocker_detector","0"],
    ["prevent-setTimeout","/GoToURL|delay/"],
    ["prevent-setTimeout","window.location.href","300"],
    ["abort-on-stack-trace","decodeURIComponent","autoptimize"],
    ["abort-on-property-read","doSecondPop"],
    ["remove-node-text","script","axios"],
    ["abort-on-stack-trace","setTimeout","adsBlocked"],
    ["set-constant","di.app.WebplayerApp.Ads.Adblocks.app.AdBlockDetectApp.startWithParent","false"],
    ["remove-node-text","script","/charAt|XMLHttpRequest/"],
    ["remove-node-text","script","/adblock/i"],
    ["json-prune","response.ads"],
    ["json-prune-fetch-response","response.ads","","propsToMatch","/api"],
    ["nano-setInterval-booster","show","1000","0.001"],
    ["remove-node-text","script","Exo"],
    ["noeval-if","/chp_?ad/"],
    ["remove-node-text","script","/window\\[\\'open\\'\\]/"],
    ["set-constant","aipAPItag.prerollSkipped","true"],
    ["set-constant","aipAPItag.setPreRollStatus","trueFunc"],
    ["remove-node-text","script","googlesyndication"],
    ["prevent-fetch","/doubleclick|googlesyndication/","length:10","{\"type\":\"cors\"}"],
    ["prevent-xhr","/googlesyndication|nitropay/"],
    ["prevent-setTimeout","height"],
    ["abort-on-property-write","uBlockActive"],
    ["remove-node-text","script","/shown_at|WebAssembly/"],
    ["abort-current-script","globalThis","shown_at"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["set-constant","clicked","true"],
    ["set-constant","eClicked","true"],
    ["set-constant","number","0"],
    ["set-constant","sync","true"],
    ["set-constant","Object.prototype.prerollAds","[]"],
    ["remove-node-text","script","/adpreserve|\\/0x/i"],
    ["set-cookie","__pf","1"],
    ["abort-current-script","onload","puHref"],
    ["nano-setInterval-booster","countdown"],
    ["abort-on-property-read","popUrl"],
    ["remove-node-text","script","popundersPerIP"],
    ["prevent-setTimeout","...","300"],
    ["prevent-setTimeout","/\\{[a-z]\\(!0\\)\\}/"],
    ["remove-attr","onclick","[onclick*=\"_blank\"]","complete"],
    ["prevent-addEventListener","click","overlay"],
    ["remove-node-text","script","initializeInterstitial"],
    ["set-session-storage-item","adViewed","true"],
    ["set-constant","HTMLScriptElement.prototype.onerror","undefined"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["remove-node-text","script","{delete window["],
    ["prevent-fetch","snigelweb.com"],
    ["abort-current-script","document.createElement","open"],
    ["abort-current-script","document.addEventListener","popunder"],
    ["prevent-addEventListener","click","PopUnder"],
    ["abort-current-script","document.addEventListener","location.href"],
    ["noeval-if","adsbygoogle"],
    ["remove-node-text","script","/adbl/i","stay","1"],
    ["set-local-storage-item","ad_free_expiry","9999999999999"],
    ["prevent-addEventListener","click","window.open"],
    ["remove-attr","data-id|data-p","[data-id],[data-p]","stay"],
    ["abort-on-property-read","jwplayer.vast"],
    ["abort-on-property-write","Fingerprent2"],
    ["nano-setTimeout-booster","grecaptcha.ready","*"],
    ["prevent-setTimeout","test.remove","100"],
    ["set-constant","isAdb","false"],
    ["prevent-addEventListener","/click|mouse|touch/","_0x"],
    ["set-constant","puOverlay","noopFunc"],
    ["abort-on-property-write","opopnso"],
    ["abort-on-property-write","c0ZZ"],
    ["remove-node-text","script","var Data"],
    ["remove-node-text","script","#adbd"],
    ["set-cookie","downloadbypass","1"],
    ["remove-node-text","script","ab.php"],
    ["abort-on-stack-trace","String.prototype.charCodeAt","https"],
    ["abort-current-script","Date.prototype.toISOString","wpadmngr.com"],
    ["remove-node-text","script","/delete window|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],
    ["prevent-window-open","!/^\\/|_self|alexsports|nativesurge/"],
    ["trusted-set-cookie","welcome_message_1","true","","","reload","1"],
    ["remove-node-text","script","advanced_ads_check_adblocker"],
    ["prevent-setTimeout","moneyDetect"],
    ["prevent-addEventListener","play","openPopunder"],
    ["prevent-setTimeout","sub"],
    ["set-cookie","skipAd","1","","reload","1"],
    ["prevent-addEventListener","DOMContentLoaded","handleRedirect"],
    ["json-prune","data","data.availableProductCount"],
    ["remove-node-text","script","isWindows"],
    ["remove-node-text","script",".offsetHeight"],
    ["set-constant","clicked","2"],
    ["set-constant","adNotificationDetected","false"],
    ["noeval-if","Adblock"],
    ["remove-node-text","script","/request|_0x/"],
    ["remove-node-text","script","/_0x|'innerHTML'/"],
    ["remove-node-text","script","_blank","includes","window.open"],
    ["remove-node-text","#text","/Adblock/i"],
    ["set-constant","HTMLScriptElement.prototype.onload","noopFunc"],
    ["prevent-addEventListener","","enforce"],
    ["prevent-fetch","highperformanceformat"],
    ["remove-node-text","script","__kgrun"],
    ["remove-node-text","noscript","kgate"],
    ["prevent-setTimeout","__kgrun"],
    ["set-constant","googletag._loaded_","true"],
    ["set-constant","googletag.pubadsReady","true"],
    ["prevent-setTimeout","/try{[a-z]\\(\\)}catch\\([a-z]\\){}/"],
    ["set-constant","Object.prototype.adService.initialize","noopFunc"],
    ["set-constant","ga","noopFunc"],
    ["set-constant","Object.prototype.bk_addPageCtx","noopFunc"],
    ["set-constant","Object.prototype.bk_doJSTag","noopFunc"],
    ["set-constant","adn","{}"],
    ["set-constant","adn.clearDivs","noopFunc"],
    ["set-constant","JSGlobals.prebidEnabled","false"],
    ["nano-setTimeout-booster","[native code]","3000","0.001"],
    ["nano-setTimeout-booster","i||(e(),i=!0)","2500","0.001"],
    ["remove-node-text","script","/join\\(\\'\\'\\)/"],
    ["remove-node-text","script","api.dataunlocker.com"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["href-sanitizer","a[href^=\"/vp/player/to/?u=http\"], a[href^=\"/vp/download/goto/?u=http\"]","?u"],
    ["trusted-set-cookie","inudid","","0","","domain",".investing.com"],
    ["trusted-set-cookie","udid","","0","","domain",".investing.com"],
    ["trusted-set-cookie","smd","","0","","domain",".investing.com"],
    ["remove-cookie","ahoy_visitor"],
    ["remove-cookie","ahoy_visit"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["prevent-xhr","method:POST url:pfanalytics.bentasker.co.uk"],
    ["remove-node-text","script","String.fromCharCode"],
    ["abort-current-script","WebSocket","event.data"],
  ];
  const HOSTS = {"00m.in":[162],"12thman.com":[121],"1337x.ninjaproxy1.com":[4,78],"4meplayer.com":[48],"abhijith.page":[264],"acortalo.*":[12,63,181,182,183,184],"advocate-news.com":[277],"alexsports.*":[106,226,227],"almursi.com":[56],"anihq.cc":[243,244],"aniwave.*":[48,187],"aniwave.uk":[200,224],"appstore-discounts.com":[36],"aquipelis.*":[41,47],"asmwall.com":[49],"aspireatlas.com":[279],"avcesar.com":[95],"bandyforbundet.no":[258,259],"beeg.porn":[271],"bentasker.co.uk":[278],"beritabangka.com":[56],"beritasulteng.com":[56],"bikeradar.com":[3],"bluemediafiles.*":[8,118,119],"bmamag.com":[229],"bocopreps.com":[277],"bolly4u.*":[8,96],"bonsaiprolink.shop":[108],"calgarysun.com":[254],"camsrip.com":[168],"ccthesims.com":[150],"chd4.com":[79],"chicoer.com":[74,75,277],"cine.to":[62],"cloudapps.herokuapp.com":[87],"cloudgallery.net":[26,35],"comicleaks.com":[263],"corrector.app":[146],"cracked-games.org":[10,237],"crosswordsolver.com":[265,266,267,268,269,270],"crypt.cybar.to":[143,144,145],"cryptorank.io":[192,193],"cybar.to":[137,138,139,140,141,142],"cybar.xyz":[137,138,139,140],"dailyfreeman.com":[277],"decrypt.day":[0],"descarga-animex.*":[56],"dev.to":[275,276],"dewimg.*":[10,40],"di.fm":[157],"dldokan.store":[234],"donnaglamour.it":[73],"drivebot.*":[151],"eldia.es":[111,232],"elperiodico.com":[232],"empflix.com":[10,31,32,33],"emugameday.com":[121],"enryucomics.com":[206],"eporner.com":[51,52,53,54],"eslauthority.com":[2],"ex-foary.com":[4,8,70],"exeo.app":[20],"falatron.com":[134],"fapdig.com":[27],"faperplace.com":[16,38],"fatgirlskinny.net":[83],"fc2stream.tv":[44,136],"fernsehserien.de":[125],"fetcheveryone.com":[223],"fileq.games":[48],"fileq.net":[10,238],"filerice.com":[13],"flixsix.com":[46],"football365.com":[242],"footballfancast.com":[55,199],"freecricket.net":[132],"freegames.com":[230],"games2rule.com":[77],"getdatgadget.com":[2,109,110],"gizmodo.com":[255],"globalssh.net":[84],"go2share.net":[55],"godmods.com":[114],"goflix.sbs":[48,228],"gogriffs.com":[121],"gojo2.com":[120],"golderotica.com":[90,91],"gowyo.com":[121],"guitarnick.com":[81],"gurusiana.id":[55],"hdmp4mania2.com":[222],"hdpornt.com":[19,22],"headlinepolitics.com":[5],"hentaianimezone.com":[188],"hextank.io":[166,167],"hl-live.de":[117],"hodgepodgehippie.com":[2,109,110],"hogtiehub.com":[245,246,247],"holavid.com":[68],"igg-games.com":[65,66,67],"im9.eu":[186],"imgtown.*":[7,10,34,37,38,39,40],"intro-hd.net":[15,18,164,169],"investing.com":[82,239,272,273,274],"iplayerhls.com":[221],"j-town.net":[265,266,267,268,269,270],"jacquieetmicheltv2.net":[185],"japanfuck.*":[90,91],"javmix.app":[50],"judgehype.com":[265,266,267,268,269,270],"keran.co":[158],"ketoconnect.net":[45],"kiss-anime.*":[4],"klartext-ne.de":[71],"kurazone.net":[26],"lacronicabadajoz.com":[232],"lacuarta.com":[265,266,267,268,269,270],"livexscores.com":[55],"loveroms.*":[16],"lsusports.net":[121],"macrumors.com":[126],"mathsspot.com":[55],"mebelinovdom.com":[280],"mega-mkv.com":[57,61],"miamiairportcam.com":[89],"mitly.us":[8,14,20,24,28],"mobilestalk.net":[236],"mockupplanet.com":[156],"moneycontrol.com":[196,197],"moviedokan.*":[48,203],"movierulzfree.*":[10],"moviesshub.*":[0],"moviesxxx.cc":[16,38],"multishows.top":[207,208],"mustardseedmoney.com":[2],"naijavault.com":[237],"national-park.com":[209],"ncaa.com":[55],"neonmag.fr":[3],"news-und-nachrichten.de":[30],"nicomanga.com":[10,131],"novelhall.com":[155],"novoporn.com":[26],"omegascans.org":[225],"onlinexxx.cc":[16,38],"orgasmlist.com":[23],"osubeavers.com":[121],"osuskins.net":[170,171,172],"pageflutter.com":[45],"pantieshub.net":[231],"pctfenix.*":[14,26,97,98,99],"pewresearch.org":[255],"philippinenmagazin.de":[56],"pitube.net":[241],"plainasianporn.com":[90,91],"planetminecraft.com":[189],"player.smashy.stream":[10,173,174],"player.smashystream.com":[10,173,174],"pockettactics.com":[80],"pokopow.com":[220],"pop-player.com":[160,161],"pornleaks.in":[108,148,149],"pottsmerc.com":[277],"povwideo.*":[7,10,14,211,212,213,214,215],"powcloud.org":[216,217,218,219],"privateindianmovies.com":[23],"psychologyjunkie.com":[45],"punishworld.com":[29,163],"pupupul.site":[190],"pussytubeebony.com":[1,69],"qpython.club":[127],"questloops.com":[120,164],"ratemyteachers.com":[101],"realbbc.xyz":[116],"recosoku.com":[265,266,267,268,269,270],"redlandsdailyfacts.com":[75,277],"regio7.cat":[111,232],"remaxhd.*":[10,21],"resizer.myct.jp":[147],"ryaktive.com":[263],"saikyo-jump.com":[265,266,267,268,269,270],"scubidu.eu":[11],"searchenginereports.net":[88],"seireshd.com":[112],"seirsanduk.*":[25],"series9movies.com":[10,165],"seulink.*":[20,60],"sexmazahd.com":[10],"simplyvoyage.com":[3],"skillmineopportunities.com":[132],"smartermuver.com":[17],"smumustangs.com":[121],"snhupenmen.com":[121],"softdevelopp.com":[240],"solarchaine.com":[113],"spaziogames.it":[124,235],"spiegel.de":[122],"standard.co.uk":[260,261,262],"stemplay.*":[10,107],"stream2watch.*":[42,43],"streameast.*":[4,17,102,103,104,105],"sunbtc.space":[128],"superembeds.com":[10],"svapo.it":[56],"tagblatt.ch":[100],"taigoforum.de":[133],"tamaratattles.com":[2,109,110],"tastefullyeclectic.com":[2,109,110],"teknisitv.com":[153],"teluguflix.*":[135],"textreverse.com":[201],"texviewer.herokuapp.com":[253],"tiendaenlinea.claro.com.ni":[256,257],"tnp98.xyz":[10,152],"tokuzilla.net":[48,194,195],"toono.in":[233],"torrentkong.cc":[248,249,250],"txstatebobcats.com":[121],"ukathletics.com":[121],"ustream.*":[10,35],"ustream.pro":[191],"utepminermaniacs.com":[121],"uwakitaiken.com":[265,266,267,268,269,270],"vectorx.top":[55],"verkaufsoffener-sonntag.com":[265,266,267,268,269,270],"videovak.com":[204,205],"vidplay.*":[210],"vinovo.to":[10,202],"viprow.*":[9,58,59,85,86],"voicenews.com":[277],"waaaw.*":[76,154],"watchfacebook.com":[108],"web.livecricket.is":[4],"web2.0calc.*":[123],"writedroid.*":[72,94,129,130],"wvuathletics.com":[121],"xboxdynasty.de":[159],"xhamster7.*":[175,176,177,178,179,180],"xhreal3.com":[175,176,177,178,179,180],"xrivonet.info":[4,7,10,64],"xxxvideos247.com":[6],"yepi.com":[115],"yourlust.com":[6,29],"zeefiles.*":[10,92,93],"zeta-ai.io":[198,251,252],"zilla-xr.xyz":[10],"zippyshare.day":[55]};
  const EXCEPT = {"chatango.com":[10,106,226,227]};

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
