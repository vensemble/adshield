// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["prevent-fetch","adsbygoogle"],
    ["noeval"],
    ["abort-on-property-read","__eiPb"],
    ["prevent-setTimeout","show"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["nowebrtc"],
    ["abort-on-property-write","_sp_"],
    ["abort-on-property-read","LieDetector"],
    ["abort-on-property-read","ExoLoader.serve"],
    ["abort-on-property-write","Fingerprint2"],
    ["prevent-xhr","doubleclick"],
    ["abort-on-property-read","open"],
    ["remove-node-text","script","fundingChoicesCalled"],
    ["abort-on-property-read","exoNoExternalUI38djdkjDDJsio96"],
    ["prevent-window-open"],
    ["abort-on-stack-trace","String.prototype.charCodeAt","ai_"],
    ["nofab"],
    ["abort-on-property-write","adcashMacros"],
    ["prevent-xhr","googlesyndication"],
    ["set-constant","Object.prototype._getSalesHouseConfigurations","noopFunc"],
    ["prevent-fetch","player-feedback"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["abort-on-property-read","Adcash"],
    ["prevent-addEventListener","","_0x"],
    ["abort-on-property-read","showAds"],
    ["abort-on-property-read","loadTool"],
    ["remove-attr","onclick"],
    ["abort-current-script","$","undefined"],
    ["nano-setInterval-booster"],
    ["set-constant","blurred","false"],
    ["abort-on-property-read","decodeURI"],
    ["set-constant","page_params.holiday_promo","true"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["abort-on-property-read","adBlockDetected"],
    ["nano-setTimeout-booster"],
    ["prevent-addEventListener","","open"],
    ["abort-on-property-read","AaDetector"],
    ["popads-dummy"],
    ["abort-current-script","ExoLoader"],
    ["abort-on-property-read","_abb"],
    ["remove-node-text","script","window.open"],
    ["abort-on-property-write","AdBlockDetectorWorkaround"],
    ["prevent-setTimeout","apstagLOADED"],
    ["prevent-addEventListener","getexoloader"],
    ["abort-on-property-read","oms.ads_detect"],
    ["abort-on-property-read","popns"],
    ["abort-current-script","atob","decodeURIComponent"],
    ["prevent-setInterval","_0x"],
    ["abort-on-property-read","ExoLoader.addZone"],
    ["set-constant","isAdBlockActive","false"],
    ["abort-on-property-read","phantomPopunders"],
    ["abort-on-property-read","exoJsPop101"],
    ["abort-on-property-write","smrtSP"],
    ["set-constant","cRAds","false"],
    ["abort-on-property-write","ExoLoader"],
    ["abort-current-script","document.querySelectorAll","popMagic"],
    ["abort-on-property-read","__Y"],
    ["abort-on-property-read","__NA"],
    ["abort-current-script","btoa","BOOTLOADER_LOADED"],
    ["prevent-setTimeout","nextFunction","2000"],
    ["prevent-addEventListener","load","nextFunction"],
    ["abort-on-property-write","smrtSB"],
    ["remove-attr","href","#opfk"],
    ["prevent-window-open","_blank"],
    ["prevent-addEventListener","","history.go"],
    ["abort-on-property-read","dataPopUnder"],
    ["set-constant","puShown","true"],
    ["prevent-fetch","openx"],
    ["prevent-fetch","googlesyndication"],
    ["abort-on-property-write","adBlockDetected"],
    ["set-constant","path"],
    ["json-prune","*","*.adserverDomain"],
    ["prevent-window-open","","10"],
    ["abort-current-script","JSON.parse","atob"],
    ["remove-node-text","script","/delete window|adserverDomain|FingerprintJS/"],
    ["abort-on-property-read","mm"],
    ["set-constant","caca","noopFunc"],
    ["abort-on-property-read","getUrlParameter"],
    ["prevent-addEventListener","/^(?:click|mousedown)$/","_0x"],
    ["abort-current-script","setTimeout","aadblock"],
    ["abort-on-property-read","capapubli"],
    ["set-constant","btoa","null"],
    ["abort-current-script","document.addEventListener","google_ad_client"],
    ["prevent-setTimeout","show()"],
    ["set-constant","CnnXt.Event.fire","noopFunc"],
    ["abort-on-property-read","ReviveBannerInterstitial"],
    ["abort-on-property-read","FuckAdBlock"],
    ["abort-on-property-read","_0x311a"],
    ["abort-current-script","$","#pageWrapper"],
    ["abort-current-script","$","banner"],
    ["abort-current-script","addEventListener","nextFunction"],
    ["prevent-setTimeout","myaabpfun","3000"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["set-constant","flashvars.popunder_url"],
    ["prevent-setTimeout","checkStopBlock"],
    ["prevent-setTimeout","an_message","500"],
    ["set-constant","SubmitDownload1","noopFunc"],
    ["prevent-setTimeout","timeoutChecker"],
    ["abort-current-script","document.oncontextmenu"],
    ["abort-current-script","document.onmousedown"],
    ["abort-current-script","document.onkeydown"],
    ["abort-on-property-write","ABD"],
    ["set-constant","pop_target","null"],
    ["prevent-window-open","/^/","1"],
    ["abort-on-property-read","aclib"],
    ["abort-on-property-write","ai_adb_overlay"],
    ["abort-on-property-read","jwplayer.utils.Timer"],
    ["noeval-if","ads"],
    ["abort-on-property-read","$REACTBASE_STATE.serverModules.push"],
    ["set-constant","pr_okvalida","true"],
    ["set-constant","firefaucet","true"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["abort-on-property-read","Connext"],
    ["abort-on-property-read","b2a"],
    ["nano-setInterval-booster","","*","0"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["remove-node-text","script","adblock"],
    ["abort-current-script","Math","'0x"],
    ["prevent-xhr","adsbygoogle"],
    ["abort-current-script","allclick_Public"],
    ["remove-attr","href","a#clickfakeplayer"],
    ["remove-attr","href",".fake_player > [href][target]"],
    ["prevent-addEventListener","","show"],
    ["prevent-setTimeout",".show"],
    ["abort-on-property-read","document.write"],
    ["prevent-addEventListener","click","adobeModalTestABenabled"],
    ["set-constant","FEATURE_DISABLE_ADOBE_POPUP_BY_COUNTRY","true"],
    ["abort-on-property-read","antiAdBlockerHandler"],
    ["prevent-window-open","php"],
    ["prevent-fetch","ima"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["noeval-if","String.fromCharCode"],
    ["abort-current-script","atob","Uint8Array"],
    ["prevent-setTimeout","getComputedStyle"],
    ["abort-current-script","document.createElement","window.open"],
    ["prevent-addEventListener","click","open"],
    ["prevent-setTimeout","replace"],
    ["abort-on-stack-trace","setTimeout","dontask"],
    ["remove-cookie","/vs|to|vs_spon|tgpOut|current_click/"],
    ["prevent-setTimeout","displayMessage"],
    ["set-constant","checkAdBlocker","noopFunc"],
    ["prevent-setTimeout","chkADB"],
    ["prevent-setTimeout","displayMessage","2000"],
    ["abort-on-property-write","detectAdblocker"],
    ["set-constant","google.ima.settings.setDisableFlashAds","noopFunc"],
    ["remove-attr","onclick","[type=\"submit\"]"],
    ["set-constant","vidorev_jav_plugin_video_ads_object","{}"],
    ["set-constant","vidorev_jav_plugin_video_ads_object_post","{}"],
    ["remove-node-text","script","/userAgent|adb|htmls/"],
    ["abort-current-script","document.querySelector","adblock"],
    ["remove-node-text","script","ad blocker"],
    ["set-constant","di.app.WebplayerApp.Ads.Adblocks.app.AdBlockDetectApp.startWithParent","false"],
    ["remove-node-text","script","onerror"],
    ["remove-node-text","script","/adblock/i"],
    ["json-prune","response.ads"],
    ["json-prune-fetch-response","response.ads","","propsToMatch","/api"],
    ["remove-node-text","script","/offsetHeight|popup/i"],
    ["replace-node-text","script","(hasBlocker)","(false)"],
    ["prevent-setInterval","daadb"],
    ["prevent-setInterval","banner"],
    ["prevent-addEventListener","click","clickCount"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["prevent-setTimeout","warn"],
    ["abort-on-property-read","adc"],
    ["set-constant","majorse","true"],
    ["remove-node-text","script","window.warn"],
    ["set-constant","completed","1"],
    ["prevent-setTimeout","readyWait"],
    ["nano-setInterval-booster","invoke","1000"],
    ["prevent-window-open","?key="],
    ["prevent-addEventListener","click","splashPage"],
    ["prevent-setTimeout","current.children"],
    ["set-constant","tmDetectAdBlocker","falseFunc"],
    ["remove-node-text","script","popundersPerIP"],
    ["nano-setInterval-booster","/count|verify|isCompleted/","","0.001"],
    ["prevent-fetch","/outbrain|adligature|quantserve|adligature|srvtrck/"],
    ["set-constant","HTMLScriptElement.prototype.onerror","undefined"],
    ["remove-node-text","script","/h=decodeURIComponent|popundersPerIP|adserverDomain/"],
    ["prevent-fetch","imasdk"],
    ["set-constant","playerEnhancedConfig.run","throwFunc"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["noeval-if","adsbygoogle"],
    ["remove-node-text","script","kmtAdsData"],
    ["remove-node-text","script","wpadmngr.com"],
    ["abort-on-property-write","showADBOverlay"],
    ["abort-current-script","WebAssembly","atob"],
    ["prevent-xhr","springserve.com"],
    ["prevent-addEventListener","click","window.open"],
    ["abort-current-script","document.addEventListener","Adblock"],
    ["remove-node-text","script","return a.split"],
    ["set-constant","runCheck","noopFunc"],
    ["abort-current-script","document.createElement","'script'"],
    ["abort-on-stack-trace","HTMLElement.prototype.click","_0x"],
    ["remove-node-text","script","/delete window|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],
    ["prevent-window-open","!/^\\/|_self|alexsports|nativesurge/"],
    ["abort-current-script","atob","self.Math"],
    ["remove-node-text","script","self.loadPW"],
    ["nano-setInterval-booster","()=>{var c=Kb","1000","0.2"],
    ["prevent-window-open","/^ [-\\d]/"],
    ["set-constant","uas","[]"],
    ["prevent-setTimeout","sub"],
    ["remove-node-text","script","/adConfig|'ph'/"],
    ["prevent-addEventListener","popstate","window.location.href"],
    ["remove-node-text","script",".offsetHeight"],
    ["remove-node-text","script",".onerror"],
    ["abort-current-script","btoa","replace"],
    ["remove-node-text","script","adbWarn"],
    ["abort-current-script","document.addEventListener","/popup/i"],
    ["prevent-addEventListener","DOMContentLoaded","popup-dialog-id"],
    ["json-prune-fetch-response","sponsor ad_provider","","propsToMatch","api.openlua.cloud"],
    ["prevent-addEventListener","error","script-error"],
    ["abort-on-stack-trace","Element.prototype.remove","probe"],
    ["abort-on-stack-trace","HTMLElement.prototype.remove","probe"],
    ["remove-node-text","script","!adsbygoogle.loaded"],
    ["remove-node-text","script","adoptout"],
    ["replace-node-text","script","/AdblockDialogContainer/i"],
    ["prevent-setTimeout","jso$"],
    ["abort-current-script","Math.random","parseInt(localStorage['\\x"],
    ["set-constant","scriptBlocked","false"],
    ["set-constant","blocked","false"],
    ["set-constant","testUrls","[]"],
    ["abort-on-property-read","Handlers"],
    ["abort-on-property-read","Settings"],
    ["prevent-setTimeout","initializeAdblockDetection"],
    ["abort-current-script","document.createElement","detection-bait"],
    ["prevent-setTimeout",".offsetHeight>0"],
    ["replace-node-text","script","/ ads\\.map[\\S\\s\\n]+?join\\(''\\)/"],
    ["abort-on-property-read","MONETIZER101.init"],
    ["nano-setTimeout-booster","/outboundLink/"],
    ["set-constant","ga","noopFunc"],
    ["set-constant","DD_RUM.addTiming","noopFunc"],
    ["set-constant","Object.prototype.isInitialLoadDisabled","noopFunc"],
    ["prevent-xhr","lr-ingest.io"],
    ["set-constant","Sentry","{}"],
    ["set-constant","Sentry.init","noopFunc"],
    ["set-constant","ShowRewards","noopFunc"],
    ["set-cookie","am-sub","1"],
    ["remove-node-text","script","adBlockEnabled"],
    ["set-constant","executaGoogleAnalytics3","noopFunc"],
    ["set-constant","Sentry.configureScope","noopFunc"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["remove-node-text","script","error-report.com"],
    ["href-sanitizer","a[href^=\"https://drivevideo.xyz/link?link=http\"]","?link"],
    ["href-sanitizer","a[href^=\"http://www.jdoqocy.com/click-\"][href*=\"?URL=http\"]","?URL"],
    ["href-sanitizer","a[href^=\"https://track.adtraction.com/t/t?\"][href*=\"&url=http\"]","?url"],
    ["remove-cookie","realm.cookiesAndJavascript"],
    ["remove-cookie","MicrosoftApplicationsTelemetryDeviceId","when","scroll keydown"],
    ["remove-cookie","MicrosoftApplicationsTelemetryFirstLaunchTime"],
    ["trusted-set-cookie","MicrosoftApplicationsTelemetryDeviceId","","0"],
    ["set-local-storage-item","bp-analytics","$remove$"],
    ["trusted-set-cookie","attribution_user_id","","0","","domain",".typeform.com"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["set-local-storage-item","/^avoinspector/","$remove$"],
    ["abort-current-script","WebSocket","event.data"],
  ];
  const HOSTS = {"123mkv.*":[14],"123moviesc.*":[75],"2monkeys.jp":[241,242,243,244,245,246],"2umovies.*":[46],"5278.cc":[91],"58n1.com":[199,218],"5mgz1.com":[199,218],"5movierulz2.*":[14],"69games.xxx":[14,66],"adbull.*":[26],"alfalfalfa.com":[241,242,243,244,245,246],"allcelebspics.com":[131],"amateurporn.co":[49,94],"ancensored.com":[36,78],"animalextremesex.com":[92,93],"arakpop.net":[206],"babesaround.com":[36],"babyjimaditya.com":[69],"basseqwevewcewcewecwcw.xyz":[14],"bbf.lt":[28],"bollydrive.*":[64,136,192],"boredpanda.com":[255],"bravotube.asia":[92,93],"broomfieldenterprise.com":[257],"btvplus.bg":[18,68,153,179,180],"bustybloom.com":[13],"calculate.plus":[95],"cdn.gledaitv.*":[222,223,224,225],"cdn.gledaitv.live":[132],"cdn256.xyz":[105,194,195],"cheatglobal.com":[90],"chyoa.com":[54,57],"clickjogos.com.br":[236],"cloudvideo.tv":[14,75,97],"comparili.net":[131],"cr7-soccer.store":[105,194],"crazytoys.xyz":[112],"cyclingnews.com":[4,228,229],"dameungrrr.videoid.baby":[203],"dark-gaming.com":[233],"deadspin.com":[230],"diaridegirona.cat":[110,201],"diminimalis.com":[69],"dirtyship.com":[65],"donkparty.com":[14,50],"dotycat.com":[191],"drakecomic.*":[141],"dronedj.com":[12],"ds.163.com":[234,235,240],"dzapk.com":[63,157],"ebc.com.br":[239],"eclypsia.com":[58],"emoji.gg":[119,197],"encurtalink.*":[29,75],"erogen.su":[32],"fantasticporn.net":[92,93],"fapality.com":[11,32],"faqwiki.*":[154],"faqwiki.us":[128,226],"fareeqx.com":[217],"filedown.*":[14],"filespayouts.com":[40],"finofilipino.org":[76],"firefaucet.win":[16,111],"fo76db.com":[227],"footballleagueworld.co.uk":[68,181],"fordownloader.com":[18,151],"form.typeform.com":[256],"freeadultvideos.cc":[21,51],"freepik.com":[126,127],"freeshot.live":[55,176],"freethesaurus.com":[163,164,165,166,167],"freshplaza.com":[160],"fullboys.com":[63,170],"g-porno.com":[14],"g9r6.com":[14,162,168],"gaminginfos.com":[125,149],"getexploits.com":[172],"gledaitv.*":[219,220,221,222,223,224,225],"goetbutigers.com":[116],"gogoanimetv.*":[14,36,47],"gol24.pl":[123],"gotgayporn.com":[30],"guidetnt.com":[49],"handirect.fr":[183],"hdeuropix.*":[7,36,37],"hdvintagetube.com":[92,93],"helicomicro.com":[182],"hentaipulse.com":[38],"homemoviestube.com":[30,161],"hotgirlpix.com":[189],"hotpress.info":[59],"htmlgames.com":[67],"iiv.pl":[28],"inkapelis.*":[9,21,36,52,61,79],"investmentwatchblog.com":[102,118],"iptvbin.com":[15],"isthereanydeal.com":[249,250],"jin115.com":[241,242,243,244,245,246],"jollibee.com.vn":[259],"k-statesports.com":[116],"k-statesports.net":[116],"k-statesports.org":[116],"kinoking.cc":[204],"kissanime.*":[18],"l99j.com":[199,218],"labelandnarrowweb.com":[88],"laopiniondezamora.es":[110,201],"leakshaven.com":[68],"lecturel.com":[60,129],"legia.net":[98],"leviathanmanga.com":[45],"link-to.net":[28,60],"lmtonline.com":[251],"m.shuhaige.net":[190],"mangacanblog.com":[60],"manhwaclub.net":[63,202],"mascac.org":[116],"mavplay.*":[14,17,56,75,107],"measuringflower.com":[2],"mediaite.com":[237],"medihelp.life":[106],"mercurynews.com":[84,257],"microsoft.com":[252,254],"mirrored.to":[63,188,196],"misterdonghua.in":[14],"mitele.es":[109],"mojomojo-licarca.com":[241,242,243,244,245,246],"movierulzwatch.*":[14],"msdos-games.com":[134],"mycima.pink":[215],"natomanga.com":[14],"nbabox.co":[105,194,195],"news-herald.com":[113,257],"ngelag.com":[86],"nontongo.win":[178],"now.gg":[68],"now.us":[68],"nudegista.com":[31],"nusports.com":[116],"onlinemschool.com":[44],"openlua.cloud":[177,210,211,212,213],"opjav.com":[14],"orangespotlight.com":[33],"ortograf.pl":[130],"otakuanimess.net":[162],"pakkotoisto.com":[27],"pandadoc.com":[238],"pandamovie.*":[13,14],"pandamovie.in":[248],"pandamovie.info":[248],"papahd.info":[174],"peachprintable.com":[142],"pelispedia.*":[34,62,120,121,122],"pepperlivestream.online":[22],"phototrans.de":[214],"phototrans.eu":[214],"phototrans.hu":[214],"phototrans.net":[214],"phototrans.pl":[214],"pianokafe.com":[69],"pilotsglobal.com":[209],"pittband.com":[116],"player.glomex.com":[19,20],"player.popfun.co.uk":[155,156],"playvids.com":[11,103],"pnd.*":[9,36],"porngames.tv":[14,66],"pornid.*":[30],"pornoman.pl":[30,87],"pornonline.cc":[21,51],"porntube18.cc":[21,51],"pornxs.com":[38,39],"purduesports.com":[116],"pussyspot.net":[30,55],"qa2h.com":[199,218],"qatarstreams.me":[105,194,195],"rabbitsfun.com":[13,25,48],"radio-australia.org":[241,242,243,244,245,246],"rargb.to":[35],"rcostation.xyz":[207],"redpornblog.com":[36],"restegourmet.de":[169],"rockradio.com":[152],"rojadirectatv.*":[52],"rubyvidhub.com":[53,184,185,186],"rufiiguta.com":[104,193],"russland.jetzt":[140],"s.sseluxx.com":[28],"s2-log.com":[241,242,243,244,245,246],"safeframe.googlesyndication.com":[198],"salamanca24horas.com":[85],"samsungmagazine.eu":[241,242,243,244,245,246],"sarugbymag.co.za":[24],"savevideo.me":[89],"savevideo.tube":[14,36],"scriptzhub.com":[83],"seattletimes.com":[42],"secure-signup.net":[247],"securenetsystems.net":[117],"semawur.com":[11,115],"sexvideos.host":[14,137,138,139],"shuraba-matome.com":[241,242,243,244,245,246],"siliconvalley.com":[257],"silverpetticoatreview.com":[2],"skinnyms.com":[58],"snapwordz.com":[68,154],"sporteurope.tv":[145],"stmruby.com":[53,184,185,186],"stockhideout.com":[159],"streamm4u.*":[5,36],"stylist.co.uk":[232],"subtorrents1.*":[1,5,37,77,80,81],"tecnoaldia.net":[99,100,101],"teenpornvideo.sex":[32],"teenpornvideo.xxx":[8],"thatgossip.com":[241,242,243,244,245,246],"timestamp.fr":[146],"tmailor.com":[173],"tnlive.sk":[216],"toramemoblog.com":[82,108,114],"totalsportek.*":[35],"totalsportek.app":[131],"tptvencore.co.uk":[187],"trade2win.com":[124],"true-gaming.net":[144],"truthnews.de":[3],"tudigitale.it":[96],"tvbanywherena.com":[158],"tvhay.*":[147,148],"tvline.com":[6],"tweaktown.com":[241,242,243,244,245,246],"tz.de":[19,241,242,243,244,245,246],"ukchat.co.uk":[171],"unblockedgames.world":[175],"updateroj24.com":[0],"utsports.com":[116],"uwatchfree.*":[23],"veekyforums.com":[14],"vietnamanswer.com":[150],"vintageporntubes.com":[8,43],"vipbox.*":[70,71,72,73,74],"vogue.com":[258],"voici.fr":[10,231],"vstream.id":[200],"web.skype.com":[252,253],"xca.cymru":[205,208],"xclusivejams.*":[30],"xiaopan.co":[41],"xpornium.net":[135],"xxmovz.com":[30],"xxxtik.com":[133],"yoima.hatenadiary.com":[143]};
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
