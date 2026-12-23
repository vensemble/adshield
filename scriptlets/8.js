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
    ["abort-on-property-read","AntiAd.check"],
    ["abort-on-property-read","_sp_.mms.startMsg"],
    ["abort-on-property-read","LieDetector"],
    ["abort-on-property-write","Fingerprint2"],
    ["abort-on-property-read","open"],
    ["prevent-addEventListener","load","onload"],
    ["abort-current-script","setTimeout","admc"],
    ["abort-on-property-read","exoNoExternalUI38djdkjDDJsio96"],
    ["prevent-window-open"],
    ["nofab"],
    ["prevent-xhr","googlesyndication"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["abort-on-property-read","Adcash"],
    ["prevent-addEventListener","","_0x"],
    ["abort-on-property-read","ExoLoader"],
    ["abort-on-property-read","loadTool"],
    ["nano-setInterval-booster"],
    ["set-constant","blurred","false"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["abort-on-property-read","adBlockDetected"],
    ["nano-setTimeout-booster"],
    ["abort-on-property-read","AaDetector"],
    ["remove-node-text","script","window.open"],
    ["abort-current-script","document.createElement","script"],
    ["abort-on-property-read","popns"],
    ["set-constant","adblock","false"],
    ["set-constant","console.clear","undefined"],
    ["abort-current-script","document.createElement","l.parentNode.insertBefore(s"],
    ["abort-on-property-read","ExoLoader.addZone"],
    ["set-constant","adblockSuspected","false"],
    ["nano-setInterval-booster","countdown","2000"],
    ["prevent-addEventListener","load","2000"],
    ["prevent-addEventListener","load","adb"],
    ["set-constant","App.views.adsView.adblock","false"],
    ["abort-current-script","decodeURI","atob"],
    ["prevent-setTimeout","nextFunction","2000"],
    ["prevent-addEventListener","load","nextFunction"],
    ["prevent-setTimeout","byepopup","5000"],
    ["prevent-window-open","_blank"],
    ["prevent-fetch","googlesyndication"],
    ["abort-on-property-write","adBlockDetected"],
    ["json-prune","*","*.adserverDomain"],
    ["abort-on-property-read","mm"],
    ["abort-on-property-read","getUrlParameter"],
    ["abort-current-script","onload","btoa"],
    ["prevent-fetch","method:HEAD"],
    ["nano-setInterval-booster","","","0"],
    ["prevent-setTimeout","ads","750"],
    ["abort-on-property-read","Aloader.serve"],
    ["set-constant","adsBlocked","false"],
    ["set-constant","CaptchmeState.adb","undefined"],
    ["abort-on-property-read","glxopen"],
    ["abort-current-script","$","open"],
    ["abort-on-property-read","htaUrl"],
    ["set-constant","CnnXt.Event.fire","noopFunc"],
    ["abort-on-property-read","encodeURIComponent"],
    ["prevent-setTimeout","adblock"],
    ["remove-node-text","script","delete window"],
    ["abort-current-script","eval","replace"],
    ["prevent-setTimeout","adb","0"],
    ["set-constant","jQuery.adblock","1"],
    ["abort-on-property-read","Debugger"],
    ["prevent-setTimeout","adblock_popup","500"],
    ["abort-on-property-write","mockingbird"],
    ["abort-current-script","crakPopInParams"],
    ["abort-current-script","onload","onclick"],
    ["abort-on-property-read","console.log"],
    ["set-constant","hasPoped","true"],
    ["abort-current-script","document.getElementById","onscroll"],
    ["abort-current-script","$","#pageWrapper"],
    ["prevent-setTimeout","innerHTML"],
    ["prevent-addEventListener","load","autoRecov"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["abort-current-script","$","adBlockChecker"],
    ["prevent-setInterval","_$","12345"],
    ["prevent-xhr","ads"],
    ["nano-setInterval-booster","seconds"],
    ["nano-setInterval-booster","","","0.02"],
    ["set-constant","t","0"],
    ["abort-current-script","$",".height"],
    ["abort-current-script","document.documentElement","break;case $."],
    ["abort-on-stack-trace","Math","inlineScript"],
    ["prevent-setTimeout","'0x"],
    ["prevent-setTimeout","Math.round","1000"],
    ["abort-on-property-read","aclib"],
    ["noeval-if","ads"],
    ["abort-current-script","Date","='\\x"],
    ["abort-current-script","document.head.appendChild","='\\x"],
    ["set-constant","pr_okvalida","true"],
    ["abort-on-property-read","scriptwz_url"],
    ["abort-on-property-read","loadRunative"],
    ["abort-on-property-read","pwparams"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["abort-current-script","$","Math.random"],
    ["set-constant","ezstandalone.enabled","true"],
    ["json-prune","enabled","testhide"],
    ["prevent-addEventListener","DOMContentLoaded","scriptwz_url"],
    ["set-constant","go_popup","{}"],
    ["abort-current-script","globalThis","break;case"],
    ["prevent-setTimeout","purple_box"],
    ["remove-node-text","script","WebAssembly"],
    ["abort-current-script","String.fromCharCode","window[_0x"],
    ["prevent-addEventListener","","show"],
    ["abort-on-property-read","___tp"],
    ["abort-current-script","document.querySelector","XF"],
    ["abort-on-property-read","adblockDetector"],
    ["abort-current-script","onload","adblock"],
    ["set-constant","koddostu_com_adblock_yok","null"],
    ["set-cookie","unlock_chapter_guest","1"],
    ["abort-on-property-write","__aaZoneid"],
    ["abort-current-script","jQuery","ga"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["json-prune","*.tanya_video_ads"],
    ["noeval-if","deblocker"],
    ["abort-current-script","document.createElement","script.src"],
    ["set-constant","adScriptLoaded","true"],
    ["remove-node-text","script","alert","condition","adblock"],
    ["prevent-setTimeout","Adb"],
    ["set-constant","DHAntiAdBlocker","true"],
    ["nano-setInterval-booster","consoleLoaded?clearInterval"],
    ["abort-current-script","document.getElementById","fakeElement"],
    ["prevent-setTimeout","touchstart"],
    ["remove-node-text","script","deblocker"],
    ["set-constant","google.ima.settings.setDisableFlashAds","noopFunc"],
    ["prevent-setTimeout","/[a-z]\\(!0\\)/","800"],
    ["remove-node-text","script","myModal"],
    ["prevent-fetch","method:GET"],
    ["prevent-addEventListener","load","[native code]"],
    ["prevent-addEventListener","DOMContentLoaded","document.documentElement.lang.toLowerCase"],
    ["set-constant","checkAdsStatus","noopFunc"],
    ["prevent-setTimeout",".redirect"],
    ["prevent-addEventListener","load","document.querySelectorAll"],
    ["remove-node-text","script","onerror"],
    ["abort-on-property-write","popName"],
    ["set-constant","settings.adBlockDetectionEnabled","false"],
    ["nano-setTimeout-booster","setC"],
    ["abort-current-script","addEventListener","fetch"],
    ["prevent-setTimeout","/native|\\{n\\(\\)/"],
    ["remove-attr","style","[style^=\"background\"]","stay"],
    ["remove-attr","href","[target^=\"_\"]","stay"],
    ["set-constant","reklam_1_saniye","0"],
    ["set-constant","reklam_1_gecsaniye","0"],
    ["set-constant","reklamsayisi","1"],
    ["set-constant","reklam_1"],
    ["prevent-setTimeout","psresimler"],
    ["set-constant","HTMLImageElement.prototype.onerror","undefined"],
    ["nano-setTimeout-booster","countdown","*","0.001"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["abort-current-script","adcashMacros"],
    ["abort-current-script","JSON.parse","break;case"],
    ["prevent-xhr","fwmrm.net"],
    ["prevent-fetch","fwmrm.net"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["set-constant","clicked","true"],
    ["set-constant","eClicked","true"],
    ["set-constant","number","0"],
    ["set-constant","sync","true"],
    ["prevent-setTimeout","readyWait"],
    ["abort-current-script","onload","puHref"],
    ["set-cookie","npabp","1"],
    ["abort-current-script","document.addEventListener","window.open"],
    ["abort-current-script","document.write","onerror"],
    ["remove-node-text","script","/bait/i"],
    ["remove-node-text","script","popundersPerIP"],
    ["prevent-addEventListener","DOMContentLoaded","adb"],
    ["prevent-fetch","jssdks.mparticle.com"],
    ["remove-node-text","script","/adserverDomain|\\);break;case /"],
    ["json-prune","sorts.[].recommendationList.[-].contentMetadata.EncryptedAdTrackingData"],
    ["prevent-fetch","imasdk"],
    ["prevent-window-open","!/mlbbox\\.me|_self/"],
    ["json-prune","gifs.[-].cta.link"],
    ["json-prune","boosted_gifs"],
    ["prevent-addEventListener","click","openDirectLinkAd"],
    ["abort-current-script","WebAssembly","atob"],
    ["prevent-setTimeout","/adblock|isblock/i"],
    ["remove-node-text","script","/h=decodeURIComponent|popundersPerIP/"],
    ["set-constant","vast_urls","{}"],
    ["abort-current-script","MutationObserver","removedNodes.forEach"],
    ["remove-node-text","script","#adbd"],
    ["replace-node-text","script","/^var \\w+=\\[.+/","(()=>{let e=[];document.addEventListener(\"DOMContentLoaded\",(()=>{const t=document.querySelector(\"body script\").textContent.match(/\"] = '(.*?)'/g);if(!t)return;t.forEach((t=>{const r=t.replace(/.*'(.*?)'/,\"$1\");e.push(r)}));const r=document.querySelector('.dl_button[href*=\"preview\"]').href.split(\"?\")[1];e.includes(r)&&(e=e.filter((e=>e!==r)));document.querySelectorAll(\".dl_button[href]\").forEach((t=>{t.target=\"_blank\";let r=t.cloneNode(!0);r.href=t.href.replace(/\\?.*/,`?${e[0]}`),t.after(r);let o=t.cloneNode(!0);o.href=t.href.replace(/\\?.*/,`?${e[1]}`),t.after(o)}))}))})();","sedCount","1"],
    ["abort-current-script","$","underpop"],
    ["prevent-addEventListener","DOMContentLoaded","_0x"],
    ["noeval-if","style.display"],
    ["prevent-setInterval","/adb/i"],
    ["noeval-if","/adb/i"],
    ["set-constant","openAdBlockPopup","noopFunc"],
    ["noeval-if","adbl"],
    ["remove-node-text","script","/delete window|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],
    ["prevent-window-open","!/^\\/|_self|alexsports|nativesurge/"],
    ["trusted-suppress-native-method","DOMTokenList.prototype.add","\"-\"","prevent","/wp-content\\/uploads\\/[a-z]+\\/[a-z]+\\.js/"],
    ["set-cookie","pum-32600","true"],
    ["set-cookie","pum-44957","true"],
    ["prevent-window-open","/^ [-\\d]/"],
    ["set-constant","__lxCfg.global_links"],
    ["abort-current-script","EventTarget.prototype.addEventListener",".offsetHeight === 0"],
    ["prevent-setTimeout","googlesyndication"],
    ["prevent-addEventListener","load","&&"],
    ["prevent-setTimeout","sub"],
    ["prevent-setInterval","childNodes"],
    ["json-prune","results.[-].advertisement"],
    ["prevent-fetch","/partners/home"],
    ["replace-node-text","script","jQuery.fn.center","window.addEventListener(\"load\",()=>{if (typeof load_3rdparties===\"function\"){load_3rdparties()}});jQuery.fn.center"],
    ["remove-node-text","script","/FingerprintJS|Adcash/"],
    ["prevent-setTimeout","TNCMS.DMP"],
    ["abort-on-property-read","pbjs.libLoaded"],
    ["prevent-fetch","/doubleclick|googlesyndication/"],
    ["prevent-setTimeout","location.href","5000"],
    ["abort-on-stack-trace","Promise","imageProbe"],
    ["remove-node-text","script",".onerror"],
    ["abort-current-script","Date.now","shouldRun"],
    ["remove-node-text","script","/_0x|'innerHTML'/"],
    ["set-constant","initializeNtvxSheet","noopFunc"],
    ["replace-node-text","script","/.*/gms","window.__adbLevel = 0; window.__adbScore = 0;","condition","bait"],
    ["remove-node-text","script","monetag"],
    ["prevent-xhr","/admaven|adspyglass/"],
    ["abort-on-stack-trace","document.createElement","openNewTab"],
    ["json-prune","sponsored_ads"],
    ["prevent-setTimeout","innerHTML.length:0"],
    ["replace-node-text","script","var now =","return;var now ="],
    ["prevent-setTimeout",".offsetHeight"],
    ["set-constant","HTMLScriptElement.prototype.onload","noopFunc"],
    ["remove-node-text","script","VK_DIRECT_AD"],
    ["remove-node-text","style","page-feature"],
    ["remove-node-text","script","'error'"],
    ["abort-on-stack-trace","ResizeObserver","checkBait"],
    ["remove-node-text","script",".visibility = 'hidden'"],
    ["abort-current-script","Math.random","parseInt(localStorage['\\x"],
    ["replace-node-text","script","function processEmbImg","location.pathname.startsWith(\"/search\")&&(document.querySelector(\"ol#b_results > li.b_algo > .b_title > h2 > a[id][ads]\")||window.addEventListener(\"scroll\",(()=>{for(const t of Object.keys(window).sort())\"function\"==typeof window[t]&&/^[a-z]+$/.test(t)&&document.querySelector(\"ol#b_results > li.b_algo > .b_title > h2 > a#\"+t)?.setAttribute?.(\"ads\",\"\")})));function processEmbImg","sedCount","1"],
    ["set-constant","akamaiDisableServerIpLookup","noopFunc"],
    ["set-constant","pubg.unload","noopFunc"],
    ["set-constant","chameleonVideo.adDisabledRequested","true"],
    ["set-constant","iom","{}"],
    ["set-constant","iom.c","noopFunc"],
    ["set-constant","hasAdblocker","true"],
    ["set-constant","Sentry","{}"],
    ["set-constant","Sentry.init","noopFunc"],
    ["set-constant","MT","{}"],
    ["set-constant","MT.track","noopFunc"],
    ["set-constant","Sentry.addBreadcrumb","noopFunc"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["prevent-setTimeout","error-report.com"],
    ["abort-on-property-read","dataLayer"],
    ["href-sanitizer","body a[href^=\"/rebates/welcome?url=http\"]","?url"],
    ["href-sanitizer","a[href*=\"bing.com/ck/a\"]","?u /^a1(.*)$/ -base64"],
    ["href-sanitizer","a[href^=\"https://drivevideo.xyz/link?link=http\"]","?link"],
    ["href-sanitizer","body a[href^=\"https://ref.gamer.com.tw/redir.php?url=http\"]","?url"],
    ["remove-cookie","MicrosoftApplicationsTelemetryDeviceId","when","scroll keydown"],
    ["set-constant","Object.prototype.has_opted_out_tracking","trueFunc"],
    ["remove-cookie","X-XAct-ID"],
    ["remove-cookie","/^fosp_|orig_aid/"],
    ["set-local-storage-item","/^fosp_|orig_aid/","$remove$"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["remove-attr","onclick|oncontextmenu|onmouseover","a[href][onclick*=\"this.href\"]","stay"],
    ["remove-cookie","/^DEVICEFP/"],
    ["trusted-set-cookie","DEVICEFP","00000000000","","","domain",".hoyolab.com"],
    ["trusted-set-cookie","DEVICEFP_SEED_ID","","0","","domain",".hoyolab.com"],
    ["trusted-set-cookie","DEVICEFP_SEED_TIME","","0","","domain",".hoyolab.com"],
    ["set-local-storage-item","APMPLUS1000165","$remove$"],
    ["remove-attr","onclick","a[onclick=\"fire_download_click_tracking();\"]","complete"],
    ["href-sanitizer","a[href^=\"https://dlaf.jp/\"][href*=\"/url/http\"]","/\\/url\\/(http.+)/ -uricomponent"],
    ["href-sanitizer","a[href^=\"https://cts.businesswire.com/ct/CT?\"][href*=\"url=http\"]","?url"],
    ["prevent-fetch","url:/undefined method:POST"],
    ["abort-current-script","fetch","_0x","/^data:/"],
    ["abort-on-property-write","ai_front"],
    ["abort-current-script","WebSocket","event.data"],
  ];
  const HOSTS = {"173.249.8.3":[13,63],"5movies.*":[47],"8tracks.com":[38],"abogadosrosarinos.com":[279,280],"acortar.*":[14,51,165,166,167,168],"adictox.com":[29],"anobii.com":[236],"archiwumalle.pl":[117],"asianboy.fans":[201],"au-di-tions.com":[1],"avene-hebergement.com":[279,280],"azel.info":[116],"azoranov.com":[118],"betterbuttchallenge.com":[1,92,93],"bharathwick.com":[129],"big12sports.com":[99],"bilasport.net":[97],"bilinovel.com":[193,194,195],"bing.com":[239,259,260,263],"bitcosite.com":[22,44,63,122,123],"blogcreativos.com":[91],"bokugents.com":[91,139],"bollywoodshaadis.com":[45,66],"br.de":[240],"btvsport.bg":[15,44,180],"burlington-record.com":[268],"camcaps.*":[13,128],"caminspector.net":[69,70,71,72],"canadianunderwriter.ca":[68],"canoncitydailyrecord.com":[268],"capital.de":[76],"casthill.net":[13,90,199,200],"cinecloud.*":[218,219],"coindice.win":[24,55],"colearn.id":[119],"collinsdictionary.com":[251,252,253,254,255,256],"convert-case.softbaba.com":[112],"cruisingearth.com":[2],"cryptonetos.ru":[113],"custommapposter.com":[44],"cybertechng.com":[22,104],"daddyhd.*":[17,187],"dailybulletin.com":[59,268],"dailydot.com":[278],"danet.vn":[50,231,232],"danseisama.com":[251,252,253,254,255,256],"dfast.app":[153],"dilar.tube":[50,152],"doujindesu.*":[36,107,108],"dramathical.stream":[13,164,169],"durhamopenhouses.com":[127],"dz4link.com":[8,13,22],"ecom.wixapps.net":[246,247],"embedgram.com":[13],"eplsite.uk":[9,26],"ericdraken.com":[258],"erogamescape.dyndns.org":[276],"eromanga-show.com":[131],"essen-und-trinken.de":[6],"exactlyhowlong.com":[91],"excelsiorcalifornia.com":[268],"exploader.net":[191],"f4scdn.com":[43],"fanatik.com.tr":[1,92,93],"fangraphs.com":[100,101],"fapomania.com":[13],"fautsy.com":[82],"fellowsfilm.com":[111],"fgcuathletics.com":[99],"fikfak.net":[98],"filmizletv.*":[21,147,148,149,150,151],"forge.plebmasters.de":[211,212],"forum.blu-ray.com":[269],"freegamescasual.com":[67],"freemomstube.com":[0,53],"freevpn.us":[198],"ftlauderdalewebcam.com":[75],"fupa.net":[65],"gamecocksonline.com":[99],"gamer.com.tw":[5,262],"gameszap.com":[81],"gg.deals":[234],"ghbrisk.com":[190],"gloria.hr":[251,252,253,254,255,256],"gloucestershirelive.co.uk":[242],"gniewkowo.eu":[210],"goblackbears.com":[99],"gocurrycracker.com":[60],"godeacs.com":[99],"golf365.com":[222],"gomoviesc.*":[13],"grabpussy.com":[26],"grantorrent.*":[7,8,16,25,48,49],"greeleytribune.com":[268],"griffinathletics.com":[99],"hagerty.com":[248,249],"hanimesubth.com":[41],"happi.com":[74],"hard-tubesex.com":[0,53],"hdporn92.com":[170],"hentaikai.com":[13,121],"hiddenleaf.to":[184],"hitomi.la":[0,9],"hoca5.com":[62],"hoyolab.com":[271,272,273,274],"humanbenchmark.com":[241],"hydrogen.lat":[208],"hyperdebrid.*":[39],"imdpu9eq.com":[204,238],"imgur.com":[264],"inkworldmagazine.com":[74],"iwanttfc.com":[141],"jellynote.com":[42],"jmty.jp":[251,252,253,254,255,256],"juliaeachsomeone.com":[13,31,105,185],"kaas.ro":[17,90],"karaoketexty.cz":[144,145,146],"katestube.com":[13,88],"kfc.com":[177],"ki24.info":[37],"kijolifehack.com":[251,252,253,254,255,256],"kingofdown.com":[10],"kokostream.net":[13],"krx18.com":[172,173,174],"l2crypt.com":[91],"laprovincia.es":[94,209],"leeapk.com":[13,205,206],"leechall.*":[21],"leechall.com":[32],"legionpeliculas.org":[83,84],"letribunaldunet.fr":[64],"liblo.jp":[251,252,253,254,255,256],"linovelib.com":[196],"lizs-early-learning-spot.com":[1,92,93],"lonestarconference.org":[99],"loudountimes.com":[215],"loverugbyleague.com":[220,222],"madchensex.com":[19],"mainbabes.com":[20,33],"mainlinks.xyz":[13],"masslive.com":[3],"matometemitatta.com":[251,252,253,254,255,256],"mcloud.*":[26],"mcloud.guru":[43],"mediaindonesia.com":[251,252,253,254,255,256],"megafire.net":[118],"mentalfloss.com":[251,252,253,254,255,256],"meteo60.fr":[251,252,253,254,255,256],"microify.com":[8],"mlbbox.me":[86,164,181,214],"mtlurb.com":[106],"mumu.watch":[230],"myesports.gg":[133],"myjest.com":[80],"mykhel.com":[251,252,253,254,255,256,257],"nadidetarifler.com":[114],"nepalieducate.com":[207],"netmovies.to":[13],"niuhuskies.com":[99],"nowiny24.pl":[109],"ntv.cx":[13,223],"oe24.at":[243,244],"ondemandkorea.com":[216,217,251,252,253,254,255,256],"optifine.net":[89],"oregonlive.com":[3],"parametric-architecture.com":[197],"pawastreams.*":[13],"pawastreams.org":[17],"picbaron.com":[0,9,18,20],"playarcady.com":[27],"poop.*":[13],"porconocer.com":[73],"powvdeo.*":[13],"praxis-jugendarbeit.de":[40],"present.rssing.com":[142],"pressandguide.com":[268],"principiaathletics.com":[99],"prod.hydra.sophos.com":[246,250],"ptztv.live":[229],"publicrecords.netronline.com":[189],"pureleaks.net":[140],"pysznosci.pl":[126],"rackusreads.com":[125],"rainanime.*":[96],"rajtamil.org":[43],"rawinu.com":[13,115],"redgifs.com":[182,183],"redsexhub.com":[77,78],"republicain-lorrain.fr":[1,92,93],"roadrunnersathletics.com":[99],"roblox.com":[179,277],"rule34hentai.net":[9],"s1p1cd.com":[13],"savesubs.com":[13],"scrapywar.com":[63],"ske48matome.net":[251,252,253,254,255,256],"skibiditoilet.yourmom.eu.org":[44],"socialmediagirls.com":[13],"softwaredescargas.com":[95,103],"sotemnovinhas.com":[14],"sound-park.*":[28,57],"spaste.com":[14],"sporx.com":[213],"springfieldspringfield.co.uk":[52],"spycock.com":[8,13,23],"stmify.com":[235],"stream4free.*":[41],"streamshunters.eu":[90,199],"sulasok.*":[221],"sulasok.mom":[13],"superdeporte.es":[94,209],"supertipzz.online":[175],"supervideo.*":[26],"supforums.com":[15,54,58],"sxyprn.*":[16,29,32,116,188],"takimag.com":[176],"talkwithstranger.com":[251,252,253,254,255,256],"techedubyte.com":[44,120,134,135,136,137,138],"teensextube.xxx":[23],"terra.com.br":[265],"texassports.com":[99],"theclashify.com":[61],"thefmovies.*":[13,87,88],"thelinuxcode.com":[202,203],"themeslide.com":[25,35],"thenation.com":[110],"thenewsherald.com":[268],"tinxahoivn.com":[132],"torlock2.*":[4,11],"torrentdownload.*":[13,160,161],"torrentz2eu.*":[16,56,57],"toyoheadquarters.com":[23],"trust.zone":[30],"tugaflix.*":[9],"tulsahurricane.com":[99],"tv2.no":[102],"tvguia.es":[85],"twatis.com":[23,33],"twitchmetrics.net":[171],"ucirvinesports.com":[99],"udemy-downloader.com":[143],"uktvplay.uktv.co.uk":[162,163],"up-shop.org":[281],"upbolt.to":[43,224,225,226,227],"usctrojans.com":[99],"usfdons.com":[99],"utrockets.com":[99],"vidaextra.com":[245],"videezy.com":[192,275],"video1exa.live":[233],"vikatan.com":[186],"virtualstudybrain.com":[44],"vnexpress.net":[266,267],"voembed.net":[237],"volokit2.com":[17,46,178],"watchtvseries.*":[4],"wcvb.com":[130],"webnovel.com":[34],"wemakesites.net":[79],"www.hoyolab.com":[270],"xcums.com":[60],"xhamster-art.com":[77,78],"xhamster17.*":[154,155,156,157,158,159],"xhamster2.*":[154,155,156,157,158,159],"xhamster20.*":[154,155,156,157,158,159],"xhbig.com":[154,155,156,157,158,159],"xprime4u.*":[13],"xprivo.com":[228],"xxxstream.me":[12,13,261],"ziggogratis.site":[90,199,200],"zona-leros.com":[124]};
  const EXCEPT = {"www.hoyolab.com":[271,272,273]};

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
