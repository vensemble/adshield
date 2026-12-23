// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["prevent-fetch","adsbygoogle"],
    ["noeval"],
    ["abort-on-property-read","__eiPb"],
    ["prevent-setTimeout","show"],
    ["nano-setTimeout-booster","","10000"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["nowebrtc"],
    ["remove-node-text","script","adserverDomain"],
    ["abort-on-property-write","_sp_"],
    ["abort-on-property-read","_sp_.mms.startMsg"],
    ["abort-on-property-read","ExoLoader.serve"],
    ["abort-on-property-read","open"],
    ["abort-on-property-read","exoNoExternalUI38djdkjDDJsio96"],
    ["prevent-window-open"],
    ["abort-on-property-write","adcashMacros"],
    ["prevent-xhr","googlesyndication"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["remove-node-text","script","/adbl/i"],
    ["prevent-addEventListener","","_0x"],
    ["abort-on-property-write","Adcash"],
    ["abort-on-property-read","ExoLoader"],
    ["abort-on-property-read","loadTool"],
    ["abort-on-property-write","cticodes"],
    ["abort-on-property-write","imgadbpops"],
    ["abort-current-script","document.getElementById","document.write"],
    ["nano-setTimeout-booster","redirect","4000"],
    ["set-constant","blurred","false"],
    ["abort-on-property-read","decodeURI"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["abort-on-property-read","adBlockDetected"],
    ["abort-on-property-read","AaDetector"],
    ["popads-dummy"],
    ["abort-current-script","ExoLoader"],
    ["abort-current-script","puShown","/doOpen|popundr/"],
    ["remove-node-text","script","window.open"],
    ["replace-node-text","script","art.on('video:play', setUpAds);","art.on('video:play');"],
    ["abort-on-property-read","btoa"],
    ["set-constant","console.clear","trueFunc"],
    ["prevent-addEventListener","getexoloader"],
    ["prevent-setTimeout","Blocco","2000"],
    ["abort-current-script","document.createElement","l.parentNode.insertBefore(s"],
    ["abort-on-property-read","ExoLoader.addZone"],
    ["abort-on-property-write","encodeURIComponent"],
    ["set-constant","isAdBlockActive","false"],
    ["abort-current-script","document.getElementById","undefined"],
    ["set-constant","adsenseadBlock","noopFunc"],
    ["abort-on-property-read","exoJsPop101"],
    ["prevent-addEventListener","load","adb"],
    ["abort-on-property-read","Int32Array"],
    ["prevent-setTimeout","nextFunction","2000"],
    ["prevent-addEventListener","load","nextFunction"],
    ["abort-on-property-write","smrtSB"],
    ["prevent-window-open","_blank"],
    ["abort-on-property-read","dataPopUnder"],
    ["prevent-addEventListener","/error|canplay/","(t)"],
    ["prevent-fetch","googlesyndication"],
    ["abort-current-script","$","show"],
    ["abort-on-property-write","adBlockDetected"],
    ["prevent-addEventListener","DOMContentLoaded","adlinkfly"],
    ["prevent-setTimeout","innerText","2000"],
    ["abort-on-property-read","mm"],
    ["prevent-fetch","method:HEAD"],
    ["abort-current-script","onload"],
    ["remove-attr","checked","input#chkIsAdd"],
    ["abort-on-property-read","document.cookie"],
    ["prevent-addEventListener","click","pop_under"],
    ["prevent-setTimeout","location.href","500"],
    ["abort-on-property-read","glxopen"],
    ["prevent-setTimeout","_0x"],
    ["abort-current-script","document.getElementById","overlayBtn"],
    ["set-constant","_ti_update_user","noopFunc"],
    ["prevent-setTimeout","adblock"],
    ["set-constant","ads","true"],
    ["abort-current-script","eval","replace"],
    ["abort-current-script","crakPopInParams"],
    ["abort-current-script","onload","onclick"],
    ["abort-current-script","$","#pageWrapper"],
    ["prevent-setTimeout","google_jobrunner"],
    ["prevent-fetch","ads"],
    ["abort-current-script","addEventListener","nextFunction"],
    ["set-constant","gadb","false"],
    ["abort-current-script","$","gandalfads"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["abort-on-property-write","Ha"],
    ["abort-current-script","JSON","_0x"],
    ["prevent-xhr","svonm"],
    ["prevent-window-open","/^/","1"],
    ["abort-on-property-read","aclib"],
    ["noeval-if","ads"],
    ["abort-current-script","Date","='\\x"],
    ["abort-current-script","document.head.appendChild","='\\x"],
    ["set-constant","pr_okvalida","true"],
    ["abort-current-script","document.addEventListener","Popup"],
    ["set-constant","$.ajax","trueFunc"],
    ["abort-on-property-write","adblockerpopup"],
    ["abort-current-script","$","AdBlock"],
    ["abort-current-script","document.getElementById","for-variations"],
    ["abort-on-property-write","ExoSupport"],
    ["prevent-addEventListener","/^(?:click|mousedown|mouseup)$/","di()"],
    ["prevent-setTimeout","()"],
    ["prevent-setTimeout","mdpDeBlocker"],
    ["prevent-setTimeout","/_0x|debug/"],
    ["prevent-setInterval","/_0x|debug/"],
    ["prevent-addEventListener","click","my_inter_listen"],
    ["remove-node-text","script","myreadCookie"],
    ["prevent-setTimeout","","1"],
    ["abort-current-script","$","modal"],
    ["remove-node-text","script","ExoLoader"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["abort-on-property-read","adUnits"],
    ["abort-on-property-read","b2a"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["replace-node-text","script","/\\\"homad\\\",/"],
    ["set-constant","foundation.adPlayer.bitmovin","{}"],
    ["set-constant","window.__gv_org_tfa","undefined"],
    ["prevent-setTimeout","getComputedStyle","250"],
    ["set-constant","noBlocker","true"],
    ["remove-attr","href",".link"],
    ["prevent-addEventListener","","show"],
    ["set-local-storage-item","ADB_ACTIVE_STATUS","$remove$"],
    ["prevent-setInterval","adsbygoogle"],
    ["abort-on-property-read","_cpp"],
    ["set-constant","questpassGuard","noopFunc"],
    ["set-constant","isAdBlockerEnabled","false"],
    ["abort-on-property-read","eazy_ad_unblocker"],
    ["href-sanitizer","a[href^=\"https://azrom.net/\"][href*=\"?url=\"]","?url"],
    ["abort-current-script","navigator","popunder"],
    ["prevent-setTimeout","myTestAd"],
    ["abort-current-script","Math.floor","Math.random"],
    ["prevent-setTimeout","showModal"],
    ["prevent-setTimeout","ad_listener"],
    ["prevent-window-open","!shrdsk"],
    ["set-cookie","ad_opened","true"],
    ["abort-on-property-read","checkAdsStatus"],
    ["prevent-setTimeout","offsetHeight"],
    ["set-constant","pandaAdviewValidate","true"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["prevent-addEventListener","load","htmls"],
    ["abort-current-script","Promise","Adb"],
    ["nano-setTimeout-booster","redirectpage","13500","0.001"],
    ["set-constant","adblockstatus","false"],
    ["set-constant","detectAdBlock","noopFunc"],
    ["prevent-fetch","ad-delivery"],
    ["noeval-if","adb"],
    ["prevent-setTimeout","getComputedStyle"],
    ["set-constant","DHAntiAdBlocker","true"],
    ["nano-setInterval-booster","consoleLoaded?clearInterval"],
    ["set-constant","Object.prototype.adBlocked","false"],
    ["prevent-setTimeout","displayMessage"],
    ["remove-node-text","script","deblocker"],
    ["set-constant","googletag","true"],
    ["abort-on-property-write","pbjs"],
    ["prevent-setInterval","ads"],
    ["set-constant","tOS2","150"],
    ["nano-setInterval-booster","_0x","*","0.001"],
    ["remove-node-text","script","adb"],
    ["abort-current-script","addEventListener","MutationObserver"],
    ["json-prune","success.page.spaces.player.widget_wrappers.[].widget.data.intervention_data"],
    ["set-constant","navigator.standalone","true"],
    ["abort-current-script","document.createElement","appendChild"],
    ["remove-node-text","script","htmls"],
    ["abort-on-property-read","adConfig"],
    ["remove-node-text","script","popunder"],
    ["json-prune","avails"],
    ["json-prune-fetch-response","avails","","propsToMatch","amazonaws.com"],
    ["prevent-window-open","","1"],
    ["prevent-addEventListener","click","/sandbox/i"],
    ["set-attr","iframe#iframesrc","src","[data-src]"],
    ["nano-setInterval-booster","countDown"],
    ["abort-on-stack-trace","setTimeout","ads"],
    ["set-constant","HTMLImageElement.prototype.onerror","undefined"],
    ["remove-node-text","script","/hasAdblock|detect/"],
    ["prevent-addEventListener","load","ads"],
    ["prevent-xhr","/doubleclick|googlesyndication/","length:10"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["prevent-fetch","/googlesyndication|googletagservices/"],
    ["prevent-setTimeout","readyWait"],
    ["abort-on-property-read","showada"],
    ["abort-on-stack-trace","Object.defineProperty","https"],
    ["remove-node-text","script","popundersPerIP"],
    ["prevent-fetch","googlesyndication","","{\"type\":\"cors\"}"],
    ["abort-current-script","document.readyState","mdpDeblocker"],
    ["remove-node-text","script","catch"],
    ["json-prune-fetch-response","layout.sections.mainContentCollection.components.[].data.productTiles.[-].sponsoredCreative.adGroupId","","propsToMatch","/search"],
    ["prevent-fetch","imasdk"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["remove-node-text","script","{delete window["],
    ["set-constant","elimina_profilazione","1"],
    ["set-constant","elimina_pubblicita","1"],
    ["remove-node-text","script","navigator.userAgent"],
    ["remove-node-text","script","AdBl"],
    ["prevent-window-open","_blank","1"],
    ["prevent-setTimeout","length"],
    ["remove-node-text","script","/alert|brave|blocker/i"],
    ["set-constant","advanced_ads_check_adblocker","noopFunc"],
    ["json-prune","[].props.slides.[-].adIndex"],
    ["remove-node-text","script","/ai_|eval|Google/"],
    ["remove-node-text","script","/delete window|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],
    ["prevent-window-open","!/^\\/|_self|alexsports|nativesurge/"],
    ["remove-node-text","script","freestar"],
    ["prevent-window-open","/^ [-\\d]/"],
    ["set-local-storage-item","superberb_disable","1"],
    ["trusted-set-local-storage-item","superberb_disable_date","$now$"],
    ["remove-node-text","script","initPopunder"],
    ["abort-current-script","document.addEventListener","adblock"],
    ["remove-node-text","script","detectAdBlock"],
    ["prevent-setTimeout","sub"],
    ["remove-node-text","script","offsetHeight"],
    ["trusted-set-local-storage-item","gtv_adfree_status_v1","{\"active\":true,\"checkedAt\":$now$,\"expiresAt\":0,\"emailMasked\":null}"],
    ["nano-setTimeout-booster","adRendered","*","0.001"],
    ["nano-setInterval-booster","counter--","*"],
    ["replace-node-text","script","if (bait)","if (false)"],
    ["prevent-window-open","maddenwiped"],
    ["replace-node-text","script","let ConFig","var ConFig"],
    ["remove-node-text","script","location.href"],
    ["remove-node-text","script","offsetParent"],
    ["prevent-setTimeout","/\\{[a-z]+\\(\\)\\}/"],
    ["prevent-setInterval",".value||"],
    ["prevent-addEventListener","visibilitychange",".value&&"],
    ["prevent-setTimeout","OzB.adb"],
    ["prevent-setTimeout","/adblock|Error|getComputedStyle/"],
    ["remove-node-text","script","AdProvider"],
    ["remove-node-text","script","/detect/i"],
    ["replace-node-text","script","/\\bwindow.dataLayer =/","{let c=()=>self.KalturaPlayer?.setup&&self.invokeVideoPlayer?.call?self.invokeVideoPlayer(self.adTagUrlValue||''):setTimeout(c,150);setTimeout(c,150)}window.dataLayer ="],
    ["abort-current-script","Math.random","parseInt(localStorage['\\x"],
    ["set-constant","DD_RUM.addAction","noopFunc"],
    ["nano-setTimeout-booster","native code","15000","0.001"],
    ["nano-setTimeout-booster","(null)","5000","0.001"],
    ["set-constant","iom","{}"],
    ["set-constant","populateClientData4RBA","noopFunc"],
    ["nano-setInterval-booster","adv","*"],
    ["set-constant","AnalyticsEventTrackingJS","{}"],
    ["set-constant","AnalyticsEventTrackingJS.addToBasket","noopFunc"],
    ["set-constant","AnalyticsEventTrackingJS.trackErrorMessage","noopFunc"],
    ["set-constant","moatPrebidApi","{}"],
    ["set-constant","moatPrebidApi.getMoatTargetingForPage","noopFunc"],
    ["set-constant","DD_RUM.addError","noopFunc"],
    ["set-constant","_vwo_code","{}"],
    ["set-constant","elasticApm","{}"],
    ["set-constant","elasticApm.init","noopFunc"],
    ["set-constant","adex","{}"],
    ["set-constant","adex.getAdexUser","noopFunc"],
    ["set-constant","newrelic","{}"],
    ["set-constant","newrelic.setCustomAttribute","noopFunc"],
    ["abort-on-property-read","_oEa"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["remove-node-text","script","error-report.com"],
    ["set-local-storage-item","segmentDeviceId","$remove$"],
    ["href-sanitizer","a[href^=\"https://metager.org/partner/r?link=http\"]","?link"],
    ["href-sanitizer","a[href*=\"go.redirectingat.com\"][href*=\"url=http\"]","?url"],
    ["href-sanitizer","a[href^=\"https://slickdeals.net/?\"][href*=\"u2=http\"]","?u2"],
    ["prevent-xhr","fingerprintjs-pro-react"],
    ["remove-cookie","/^(_pc|cX_)/","when","scroll keydown"],
    ["remove-cookie","/^AMCVS?_/"],
    ["remove-cookie","fly_vid","when","scroll keydown"],
    ["set-local-storage-item","/fmscw_resp|intercom/","$remove$"],
    ["set-session-storage-item","CBSNEWS.features.fms-params","$remove$"],
    ["remove-cookie","/^\\.(b|s|xp|ub\\.)id/","when","scroll keydown"],
    ["set-local-storage-item","/__anon_id|browserId/","$remove$"],
    ["set-local-storage-item","IIElevenLabsDubbingResult","$remove$"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["prevent-xhr","cmp.inmobi.com/geoip"],
    ["trusted-set-cookie","_sharedid","","0","","domain",".mirror.co.uk"],
    ["remove-cookie","/_vf|mantisid|pbjs_/"],
    ["set-local-storage-item","/_analytics|ppid/","$remove$"],
    ["remove-cookie","/^_pk_/"],
  ];
  const HOSTS = {"10.com.au":[241,242],"123movierulz.*":[13],"1337x.unblockit.*":[11,36],"2embed.*":[60,166,167,168],"3bmeteo.com":[194,195,237],"3dprintersforum.co.uk":[81],"alimaniac.com":[64],"all-nationz.com":[252,253,254,255,256,257],"alliptvlinks.com":[125,173,174],"allporncomic.com":[46,98],"alphr.com":[5],"alttyab.net":[3,119,137],"animesaturn.cx":[193],"animeshqip.org":[0,145,198],"animeshqip.site":[186],"animeyabu.net":[181],"animeyabu.org":[181],"app.blubank.com":[159],"aquariumgays.com":[73,122],"arizonawildcats.com":[112],"asianal.xyz":[109],"auburntigers.com":[112],"audinifer.com":[34],"auto-crypto.click":[189],"azrom.net":[3,119,126],"badjojo.com":[42],"badmouth1.com":[252,253,254,255,256,257],"bcuathletics.com":[112],"bdsmkingdom.xyz":[109],"bdsmporn.cc":[16,46],"beautypackaging.com":[76,95],"bergwelten.com":[227],"bestsportslive.org":[203],"bigshare.io":[13,34,35],"bintangplus.com":[57],"bitchesgirls.com":[13],"bitsmagic.fun":[161],"bizjournals.com":[61,264,265],"blick.ch":[5],"blwideas.com":[2,90,91],"br.nacaodamusica.com":[57],"brbeast.com":[13],"buffstreamz.com":[6,107],"buffzone.com":[272],"businesssoftwarehere.com":[141],"camgirlbay.net":[62],"camvideos.org":[74,75],"carbuzz.com":[55,192],"cbsnews.com":[266,267,268],"cdn.vifey.de":[52,221],"celebritymovieblog.com":[33],"citibank.com.sg":[236],"cn-av.vip":[212],"condorsoft.co":[15],"contractpharma.com":[76],"crackstreamer.net":[7],"crimsonscrolls.net":[211],"cuevana8.com":[13],"ddwloclawek.pl":[47,123,124],"deepbrid.com":[44,45],"denverpioneers.com":[112],"desifakes.com":[196],"dloady.com":[56],"dna.fr":[2],"dobreprogramy.pl":[147],"douploads.*":[56,63],"drakerelays.org":[112],"dropbang.net":[88,204,205],"dsharer.com":[184],"e-glossa.it":[39],"eftacrypto.com":[138],"elevenlabs.io":[271],"eroprofile.com":[32],"expansion.com":[110],"explorecams.com":[143],"extremereportbot.com":[102,103],"eztv.*":[6],"f75s.com":[13,183],"fap-nation.org":[73],"fapeza.com":[208,209],"faresgame.com":[29],"fbstreams.*":[181],"fitforfun.de":[115],"fiveslot777.com":[252,253,254,255,256,257],"flstv.online":[19],"fmovies0.cc":[13,135,182],"freepornsex.net":[130,170],"freeroms.com":[163],"freevipservers.net":[199],"fullporner.com":[53,162],"fuqer.com":[10,11,31],"fyxxr.to":[59],"gadgetbond.com":[0],"galaxus.de":[269],"gamefront.com":[4,96],"getwallpapers.com":[217],"globetv.app":[215,216],"godlikeproductions.com":[200],"goheels.com":[112],"gomoviesfree.*":[67],"goo.st":[141],"gosexpod.com":[28,104,105],"gsmturkey.net":[50],"gunauc.net":[187],"guum5.com":[207,231],"heavy.com":[78],"hentaibatch.com":[160],"hornyhill.*":[13,171],"hostserverz.com":[15],"hotstar.com":[158],"hotstunners.com":[12,21,41],"huaren.live":[220],"humbot.ai":[270],"iggtech.com":[188],"ihow.info":[116],"imgadult.com":[20,21,22,23,24,25],"indiakablog.com":[140],"intellischool.id":[263],"javturbo.xyz":[13],"julieseatsandtreats.com":[2],"jumpmanclubbrasil.com.br":[79],"justpaste.top":[137],"katoikos.world":[197],"kino.de":[113,247,248],"kreuzwortraetsel.de":[252,253,254,255,256,257],"laopiniondemurcia.es":[92,213],"lapresse.ca":[8,117],"letmejerk.com":[18,20],"lightsnovel.com":[136],"lineup11.net":[223,224,225],"liquipedia.net":[277],"logicieleducatif.fr":[252,253,254,255,256,257],"login.asda.com":[249,250],"lulacloud.com":[185],"m5g.it":[57],"mahajobwala.in":[17],"malaymail.com":[252,253,254,255,256,257],"manta.com":[252,253,254,255,256,257,258],"marie-claire.es":[72],"mathongo.com":[218],"maxcheaters.com":[71],"megalinks.info":[58],"metager.org":[260],"meuanime.info":[181],"mgoblue.com":[112],"mhdtvworld.*":[150],"mindbodygreen.com":[259],"mirror.co.uk":[202,233,234,273,274,275,276],"momsextube.pro":[82,83],"motohigh.pl":[106],"moviejones.de":[69],"movies123.*":[13,30],"mtlblog.com":[84],"multivideodownloader.com":[137],"myaew.com":[191],"nauci-engleski.com":[137],"nbc.com":[164,165],"needbux.com":[73],"neverdims.com":[138],"newscon.org":[68,151,152,153,154,155,156],"newslive.com":[1],"newzjunky.com":[89],"northwalespioneer.co.uk":[9],"nouvelobs.com":[252,253,254,255,256,257],"nsfw247.to":[101],"okleak.com":[89],"onlinefetishporn.cc":[16,46],"opatil.com":[222],"openspeedtest.com":[77],"osmhelper.com":[214],"ovagames.com":[85],"ozbargain.com.au":[226],"paradisepost.com":[272],"pastepvp.org":[51],"pc-builds.com":[206],"pelisplushd.*":[13,14],"peppe8o.com":[111],"phodoi.vn":[111],"pixhost.*":[228],"playpaste.com":[93,94],"porndoe.com":[11,65,66],"pornktubes.net":[40,73,128],"premiumstream.live":[118],"projectfreetv.*":[18],"pruefernavi.de":[245,246],"pussytorrents.org":[21],"realbooru.com":[10],"realcanadiansuperstore.ca":[190],"receitasdaora.online":[172],"retrosexfilms.com":[82,83],"rgl.vn":[26],"roshy.tv":[210],"rostercon.com":[252,253,254,255,256,257],"rpupdate.cc":[73],"samash.com":[97],"schoener-wohnen.de":[5,114],"scribens.com":[252,253,254,255,256,257],"scribens.fr":[252,253,254,255,256,257],"secuhex.com":[3],"sexo5k.com":[108],"sfr.fr":[251],"shrdsk.me":[52,131,132,133,134],"sideplusleaks.com":[144],"sixsistersstuff.com":[48],"slickdeals.net":[261,262],"sociologicamente.it":[157],"soninow.com":[121],"soonersports.com":[112],"splay.id":[145,219],"sportowy24.pl":[119],"sssinstagram.com":[13],"staige.tv":[148],"stellarthread.com":[88,204,205],"strangernervousql.shop":[169],"stream.nflbox.me":[88,204,205],"suedkurier.de":[70],"svetserialu.*":[229],"szbz.de":[235],"t3n.de":[120],"tatacommunications.com":[244],"teachmemicro.com":[146],"telemagazyn.pl":[119],"telesrbija.com":[139],"texteditor.nsspot.net":[80],"textograto.com":[100],"thenewsdrill.com":[61],"thichcode.net":[142],"titsintops.com":[27,129],"tubator.com":[38],"turkleech.com":[49],"turtleboysports.com":[2,90,91],"universfreebox.com":[2,90,91],"upzone.cc":[44],"v2movies.click":[13],"v2movies.me":[13],"vev.*":[37,87,99],"vibuxer.com":[34],"vitalitygames.com":[55],"voiceofdenton.com":[201],"vox.de":[86],"vrporn.com":[127],"vuinsider.com":[3],"waitrosecellar.com":[238,239,240],"wcoanimesub.tv":[43],"weirdwolf.net":[13],"xhamster1.*":[175,176,177,178,179,180],"xhamster16.*":[175,176,177,178,179,180],"xxxanimemovies.com":[82,83],"youwatch-serie.com":[149],"zakuzaku911.com":[252,253,254,255,256,257],"zazzybabes.com":[21,54],"zee24ghanta.com":[230],"zeenews.india.com":[0],"zillow.com":[232,243]};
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
