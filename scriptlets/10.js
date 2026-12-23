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
    ["abort-on-property-read","_sp_.mms.startMsg"],
    ["abort-on-property-read","ExoLoader.serve"],
    ["abort-on-property-write","Fingerprint2"],
    ["set-constant","AdController","noopFunc"],
    ["abort-on-property-read","open"],
    ["prevent-addEventListener","load","onload"],
    ["abort-current-script","setTimeout","admc"],
    ["remove-node-text","script","fundingChoicesCalled"],
    ["abort-on-property-read","exoNoExternalUI38djdkjDDJsio96"],
    ["prevent-window-open"],
    ["nofab"],
    ["abort-current-script","$","window.open"],
    ["prevent-xhr","googlesyndication"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["abort-on-property-read","Adcash"],
    ["abort-on-property-read","ExoLoader"],
    ["abort-on-property-read","loadTool"],
    ["remove-attr","onclick"],
    ["set-constant","blurred","false"],
    ["abort-on-property-read","decodeURI"],
    ["abort-on-property-read","prPuShown"],
    ["set-constant","flashvars.adv_pre_src"],
    ["abort-on-property-write","ab_detected"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["abort-on-property-read","adBlockDetected"],
    ["abort-on-property-read","AaDetector"],
    ["popads-dummy"],
    ["set-constant","blockAdBlock","true"],
    ["abort-on-property-read","jQuery.hello"],
    ["prevent-addEventListener","getexoloader"],
    ["set-constant","check_adblock","true"],
    ["prevent-addEventListener","","_blank"],
    ["abort-on-property-read","ExoLoader.addZone"],
    ["abort-on-property-read","Aloader"],
    ["abort-on-property-read","advobj"],
    ["noeval-if","replace"],
    ["set-constant","$.magnificPopup.open","noopFunc"],
    ["abort-on-property-read","console.clear"],
    ["abort-on-property-read","exoJsPop101"],
    ["abort-on-property-read","popjs.init"],
    ["set-constant","cRAds","false"],
    ["prevent-addEventListener","click","preventDefault"],
    ["abort-on-property-read","__Y"],
    ["abort-current-script","btoa","BOOTLOADER_LOADED"],
    ["prevent-setTimeout","nextFunction","2000"],
    ["prevent-addEventListener","load","nextFunction"],
    ["abort-on-property-write","smrtSB"],
    ["set-constant","adBlockEnabled","false"],
    ["prevent-window-open","_blank"],
    ["abort-on-property-read","adblock"],
    ["set-constant","puShown","true"],
    ["prevent-fetch","googlesyndication"],
    ["abort-on-property-write","adBlockDetected"],
    ["prevent-setTimeout","innerText","2000"],
    ["abort-current-script","document.getElementById","adblock"],
    ["prevent-fetch","method:HEAD"],
    ["prevent-setTimeout","initializeCourier","3000"],
    ["abort-on-property-read","_0xbeb9"],
    ["nano-setInterval-booster","","1800"],
    ["abort-current-script","$","azar"],
    ["prevent-setTimeout","_0x","2000"],
    ["abort-on-property-read","Aloader.serve"],
    ["abort-on-property-read","app_vars.force_disable_adblock"],
    ["set-constant","CaptchmeState.adb","undefined"],
    ["abort-on-property-read","glxopen"],
    ["abort-current-script","document.addEventListener","google_ad_client"],
    ["abort-on-property-read","adbackDebug"],
    ["abort-on-property-read","googletag"],
    ["set-constant","CnnXt.Event.fire","noopFunc"],
    ["abort-on-property-read","setExoCookie"],
    ["abort-current-script","eval","replace"],
    ["prevent-setTimeout","warning","100"],
    ["abort-on-property-write","close_screen"],
    ["abort-current-script","$","initDetection"],
    ["prevent-fetch","ads"],
    ["abort-on-property-read","_wm"],
    ["prevent-addEventListener","click","trigger"],
    ["prevent-setInterval","()","5000"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["abort-on-property-write","Ha"],
    ["abort-on-property-read","decodeURIComponent"],
    ["abort-on-property-read","adsanity_ad_block_vars"],
    ["abort-on-property-read","pace"],
    ["set-constant","openInNewTab","noopFunc"],
    ["set-constant","pr_okvalida","true"],
    ["prevent-fetch","zomap.de"],
    ["abort-current-script","jQuery","undefined"],
    ["prevent-setTimeout","AdBlock"],
    ["prevent-fetch","google"],
    ["abort-on-property-read","parcelRequire"],
    ["abort-current-script","loadTool","popping"],
    ["prevent-addEventListener","load","appendChild"],
    ["prevent-setTimeout","adBlock"],
    ["prevent-setTimeout","adsBlocked"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["prevent-setTimeout","nextFunction"],
    ["abort-current-script","jQuery","ai_adb"],
    ["prevent-setTimeout","blocker"],
    ["prevent-setInterval","0x"],
    ["abort-on-property-read","b2a"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["replace-node-text","script","/\\\"homad\\\",/"],
    ["prevent-setTimeout","getComputedStyle","250"],
    ["prevent-addEventListener","scroll","getElementById"],
    ["prevent-setTimeout","{r()","0"],
    ["abort-current-script","$","btoa"],
    ["abort-current-script","eval","AdBlock"],
    ["remove-node-text","script","WebAssembly"],
    ["prevent-addEventListener","","show"],
    ["set-constant","adsbygoogle","trueFunc"],
    ["set-constant","player.ads.cuePoints","undefined"],
    ["abort-on-property-read","ignore_adblock"],
    ["abort-on-property-read","$.prototype.offset"],
    ["prevent-setTimeout","alert"],
    ["abort-on-property-read","pareAdblock"],
    ["prevent-fetch","doubleclick"],
    ["prevent-setTimeout","getComputedStyle"],
    ["nano-setInterval-booster","consoleLoaded?clearInterval"],
    ["abort-current-script","document.getElementById","fakeElement"],
    ["set-constant","slideShow.displayInterstitial","true"],
    ["remove-node-text","script","deblocker"],
    ["abort-on-property-read","ai_wait_for_jquery"],
    ["prevent-setInterval","ads"],
    ["prevent-addEventListener","load","document.getElementById"],
    ["prevent-setInterval","onerror"],
    ["set-constant","checkAdBlocker","noopFunc"],
    ["prevent-setInterval","show"],
    ["prevent-addEventListener","DOMContentLoaded","daadb_get_data_fetch"],
    ["prevent-addEventListener","click","popactive"],
    ["set-cookie","popunder","1"],
    ["set-cookie","visited","1"],
    ["remove-node-text","script","Brave"],
    ["prevent-window-open","","1"],
    ["prevent-addEventListener","mousedown","pop.doEvent"],
    ["abort-on-property-write","infoey"],
    ["remove-node-text","script","/eval.*RegExp/"],
    ["noeval-if","/chp_?ad/"],
    ["remove-node-text","script","pop1stp"],
    ["set-constant","HTMLImageElement.prototype.onerror","undefined"],
    ["remove-node-text","script","fetch"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["set-constant","detectedAdblock","noopFunc"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["remove-node-text","script","adBlock"],
    ["abort-current-script","Math","/window\\['(?:\\\\x[0-9a-f]{2}){2}/"],
    ["abort-current-script","JSON.parse","showTrkURL"],
    ["noeval-if","/popunder/i"],
    ["prevent-setTimeout","readyWait"],
    ["abort-current-script","document.addEventListener","window.open"],
    ["prevent-setTimeout","video-popup"],
    ["abort-current-script","atob","/popundersPerIP[\\s\\S]*?Date[\\s\\S]*?getElementsByTagName[\\s\\S]*?insertBefore/"],
    ["prevent-setTimeout","detectAdblock"],
    ["abort-current-script","document.addEventListener","randomNumber"],
    ["remove-node-text","script","catch"],
    ["nano-setInterval-booster","timer"],
    ["prevent-setTimeout","getComputedStyle(el)"],
    ["set-constant","Object.prototype.ADBLOCK_DETECTION"],
    ["prevent-setTimeout","document.createElement"],
    ["set-constant","HTMLScriptElement.prototype.onerror","undefined"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["replace-node-text","script","/\\$\\(['\"]\\.play-overlay['\"]\\)\\.click.+/s","document.getElementById(\"mainvideo\").src=srclink;player.currentTrack=0;})})","condition","srclink"],
    ["prevent-window-open","!nikaplayer.com"],
    ["json-prune-fetch-response","data.[].affiliate_url","","propsToMatch","cdnpk.net/v2/images/search?"],
    ["remove-node-text","script","wpadmngr.com"],
    ["abort-on-property-write","showADBOverlay"],
    ["abort-current-script","WebAssembly","atob"],
    ["remove-node-text","script","/account_ad_blocker|tmaAB/"],
    ["json-prune","result.adverts"],
    ["json-prune","data.pinotPausedPlaybackPage"],
    ["abort-current-script","document.createElement","jsc.mgid.com"],
    ["abort-current-script","document.getElementById","adb"],
    ["abort-current-script","$","cdgPops"],
    ["abort-current-script","document.addEventListener","localStorage"],
    ["set-constant","LCI.adBlockDetectorEnabled","false"],
    ["prevent-window-open","/^ [-\\d]/"],
    ["remove-node-text","script","_0x"],
    ["noeval-if","googlesyndication"],
    ["prevent-setTimeout","sub"],
    ["replace-node-text","script","popupAdsUrl","nopopup"],
    ["replace-node-text","script","window.location.href","// window.location.href"],
    ["remove-node-text","script","isWindows"],
    ["prevent-setTimeout","=>"],
    ["prevent-setTimeout","/Werbeblocker|refresh\\\\/"],
    ["set-constant","cwAdblockDisabled","true"],
    ["abort-current-script","$","vglnk"],
    ["remove-node-text","script","piano"],
    ["prevent-setTimeout","/initPops|popLite|popunder/"],
    ["replace-node-text","script","/adv_pre_src.*,/"],
    ["remove-node-text","script","navigator?.brave"],
    ["trusted-set-session-storage-item","lastAdTime","$now$"],
    ["prevent-setTimeout","Advert"],
    ["remove-node-text","script",".offsetParent"],
    ["prevent-fetch","/googlesyndication|doubleclick|favicon.ico/"],
    ["remove-node-text","script","/visibility === 'hidden'|adConfig/"],
    ["abort-current-script","Math.random","parseInt(localStorage['\\x"],
    ["set-constant","ga","noopFunc"],
    ["prevent-xhr","mobileanalytics"],
    ["replace-node-text","script","(function($)","(function(){const a=document.createElement(\"div\");document.documentElement.appendChild(a),setTimeout(()=>{a&&a.remove()},100)})(); (function($)"],
    ["abort-on-stack-trace","History","/(^(?!.*(Function|HTMLDocument).*))/"],
    ["set-constant","dcsMultiTrack","noopFunc"],
    ["set-constant","urlStrArray","noopFunc"],
    ["set-constant","google_optimize","{}"],
    ["set-constant","google_optimize.get","noopFunc"],
    ["replace-node-text","script","WB.defer","window.wbads={public:{getDailymotionAdsParamsForScript:function(a,b){b(\"\")},setTargetingOnPosition:function(a,b){return}}};WB.defer","condition","wbads.public.setTargetingOnPosition"],
    ["set-constant","_etmc","{}"],
    ["set-constant","_etmc.push","noopFunc"],
    ["prevent-xhr","live.streamtheworld.com/partnerIds"],
    ["remove-node-text","script","/join\\(\\'\\'\\)/"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["prevent-setTimeout","error-report.com"],
    ["href-sanitizer","a[href^=\"//duckduckgo.com/l/?uddg=\"]","?uddg"],
    ["href-sanitizer","a[href^=\"https://drivevideo.xyz/link?link=http\"]","?link"],
    ["href-sanitizer","a.autolinker_link[href*=\".com/t/\"][href*=\"url=http\"]","?url"],
    ["remove-cookie","kt_ips"],
    ["href-sanitizer","a[href*=\"https://nl.pepper.com/visit/\"][title^=\"https://\"]","[title]"],
    ["href-sanitizer","a[href*=\"https://www.pepper.pl/visit/\"][title^=\"https://\"]","[title]"],
    ["href-sanitizer","a[href*=\"https://www.pepper.ru/visit/\"][title^=\"https://\"]","[title]"],
    ["href-sanitizer","a[href*=\"https://www.promodescuentos.com/visit/\"][title^=\"https://\"]","[title]"],
    ["remove-node-text","script","vglnk"],
    ["prevent-fetch","eventing"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["href-sanitizer","a[href^=\"https://cna.st/\"][data-offer-url^=\"https://\"]","[data-offer-url]"],
    ["href-sanitizer","a[href^=\"https://dlaf.jp/\"][href*=\"/url/http\"]","/\\/url\\/(http.+)/ -uricomponent"],
    ["remove-cookie","/_shopify_y|yotpo_pixel/","when","scroll keydown"],
    ["prevent-xhr","method:POST body:/\"track\"|adblock/"],
    ["prevent-fetch","method:POST body:tracker"],
    ["remove-node-text","script","TextDecoder"],
    ["abort-current-script","String.prototype.toLowerCase","Contract"],
    ["noeval-if","tigervip2"],
    ["abort-current-script","WebSocket","event.data"],
    ["abort-on-stack-trace","XMLHttpRequest","/wp-content"],
  ];
  const HOSTS = {"10gb.vn":[152],"1xxx-tube.com":[1,66],"2ddl.*":[4],"373news.com":[219,220,221,222,223,224],"4umods.com":[202],"538.nl":[167],"5j386s9.sbs":[14],"9to5google.com":[12,208],"adhs-zentrum.de":[193,194,240],"adsafelink.com":[14,23,67],"advertape.net":[171],"afilmywap.*":[31,69],"agefi.fr":[110],"angelgals.com":[34,37,96],"animedb.in":[128],"animesonlinecc.us":[153],"animetsu.net":[199],"animexxxsex.com":[83,84],"anysex.club":[83,84],"anysex.com":[20,24,28,42,74],"archivebate.com":[18,56],"ark-unity.com":[225],"arrisalah-jakarta.com":[57],"atlasstudiousa.com":[16,53,113],"babygaga.com":[56,170],"baylorbears.com":[106],"bdsmstreak.com":[6,36],"besargaji.com":[14],"bg-mania.jp":[219,220,221,222,223,224],"bgmiupdate.com.in":[144],"bi-girl.net":[105],"bidouillesikea.com":[71],"blog.livedoor.jp":[70,219,220,221,222,223,224],"bluerabbitrx.com":[215,216],"buffsports.*":[153],"burningseries.*":[22,46],"bysesayeveum.com":[14,153,158],"cadenadial.com":[209],"chasingthedonkey.com":[14],"cherrynudes.com":[96],"ckxsfm.com":[124],"clickapi.net":[53,189],"comdotgame.com":[182],"coursera.org":[235],"creditcardgenerator.com":[99],"cryptoearns.com":[137,140],"csurams.com":[106],"cults3d.com":[219,220,221,222,223,224],"dailygeekshow.com":[33],"dailylocal.com":[73,236],"dallasnews.com":[61],"davescomputertips.com":[132,133],"dearcreatives.com":[2],"denverbroncos.com":[60],"desired.de":[107],"dexterclearance.com":[154],"diariodeibiza.es":[90,188],"diariodemallorca.es":[90,188],"dirtyyoungbitches.com":[30],"dolldivine.com":[219,220,221,222,223,224],"dvdporngay.com":[86],"dziennikpolski24.pl":[114],"edikted.com":[239],"elpasotimes.com":[5],"elperiodicomediterraneo.com":[188],"embedplayer.xyz":[14],"enmods.com":[202],"erogamescape.org":[238],"eslfast.com":[76],"ev-times.com":[219,220,221,222,223,224],"exe.app":[14,23,29,67,94],"exe.io":[14,67,95],"fansmega.com":[14],"filesamba.*":[80],"flaticon.com":[173],"flexxporn.com":[100],"flostreams.xyz":[19],"forums.redflagdeals.com":[228],"freebitcoin.win":[29,68],"fullassia.com":[14],"fullvideosporn.com":[197],"furher.in":[14],"futbolsayfasi.net":[181],"gadzetomania.pl":[123],"gemfellowship.org":[242],"gentlemansgazette.com":[48],"giff.cloud":[122],"girlsgogames.co.uk":[72],"gobobcats.com":[106],"goducks.com":[106],"grasshopper.com":[212,213],"gsmhamza.com":[17],"hartico.tv":[108],"hawtcelebs.com":[77],"hdvideo9.com":[14],"heartlife-matome.com":[219,220,221,222,223,224],"html.duckduckgo.com":[226],"igualdad.iaa.csic.es":[243],"imgcloud.pw":[31],"imgmaze.*":[7,14,37,43,44],"independent.co.uk":[121],"indexsubtitle.cc":[164],"insidemarketing.it":[54],"ispunlock.*":[88],"itopmusics.com":[59,161],"iusedtobeaboss.com":[139],"izzylaif.com":[92],"j.gs":[7],"jaiefra.com":[29],"jalopnik.com":[206],"japanesexxxporn.com":[83,84],"japannews.yomiuri.co.jp":[196],"javhahaha.us":[47],"javwide.*":[30],"jenismac.com":[141],"joyn.at":[91],"joyn.ch":[91],"joyn.de":[91],"julesburgadvocate.com":[236],"jumboporn.xyz":[21],"jumpsokuhou.com":[219,220,221,222,223,224],"keezmovies.surf":[83,84],"kijoden.com":[219,220,221,222,223,224],"kijomatomelog.com":[219,220,221,222,223,224],"kkinstagram.com":[190],"komorkomania.pl":[123],"konoyubitomare.jp":[219,220,221,222,223,224],"lamarledger.com":[236],"ldblog.jp":[219,220,221,222,223,224],"lecrabeinfo.net":[184],"lewdsteam.com":[204],"libertycity.net":[165],"lineupexperts.com":[177],"link.tl":[62,63],"lite.duckduckgo.com":[226],"livedoor.biz":[219,220,221,222,223,224],"livedoor.blog":[219,220,221,222,223,224],"lordpremium.*":[50],"lycoathletics.com":[106],"mangabats.com":[14],"mangalist.org":[104],"maps.blitzortung.org":[201],"masteranime.tv":[35],"mathdf.com":[52],"medscape.com":[125],"megaxh.com":[146,147,148,149,150,151],"mesquitaonline.com":[103],"mhdsportstv.*":[126],"milfxxxpussy.com":[83,84],"mongri.net":[57],"motchill.*":[134],"movieruls.*":[14],"movierulzs.*":[14],"moviesonlinefree.*":[14,186],"mp3cut.net":[27],"mujeresdesnudas.club":[9,64],"nandemo-uketori.com":[219,220,221,222,223,224],"narcity.com":[85],"netchimp.co.uk":[127],"netflix.com":[178,179],"nevadawolfpack.com":[106],"news18.com":[109],"nexusgames.to":[53,159],"nhl66.ir":[14],"nikaplayer.com":[172],"nl.pepper.com":[230],"nobledicion.yoveo.xyz":[187],"nohat.cc":[0,117,118],"nonktube.com":[14,24],"noticias.gospelmais.com.br":[32],"nulledbear.com":[101],"nuovo.vidplayer.live":[53],"nzpocketguide.com":[87],"oklivetv.com":[241],"oncehelp.com":[9,23,81],"onhockey.tv":[4],"onlytech.com":[75,168],"onvid.*":[4,7,51],"oportaln10.com.br":[57],"orgyxxxhub.com":[20,38,39,40],"orirom.com":[112],"osxinfo.net":[111],"otakukan.com":[97],"ozap.com":[214],"paginadanoticia.com.br":[120],"pepper.pl":[231],"pepper.ru":[232],"petitfute.com":[219,220,221,222,223,224],"ping.gg":[218],"pitchfork.com":[237],"player.amperwave.net":[217],"player4u.xyz":[138],"polskatimes.pl":[114],"porcore.com":[14,55],"pornjapanesesex.com":[83,84],"pornkino.cc":[13,14,227],"powerpyx.com":[219,220,221,222,223,224],"proboards.com":[195,234],"promodescuentos.com":[233],"putlocker9.*":[7],"qoshe.com":[98],"radiotormentamx.com":[10],"raidrush.net":[166],"rapidkil.com.au":[246],"redbluffdailynews.com":[73,236],"rojadirectatvlive.*":[14],"royale-games.com":[183],"rubystm.com":[45,174,175,176],"safehomefarm.com":[57],"shupirates.com":[106],"silive.com":[3],"snopes.com":[192],"ssdhostting.com":[17],"streamruby.com":[45,174,175,176],"streamtape.*":[171],"suikora.com":[53,203],"surf-magazin.de":[169],"suzylu.co.uk":[115,116],"syracusefan.com":[78],"szamoldki.hu":[219,220,221,222,223,224],"szaszmotorshop.hu":[245],"tainguyenmienphi.com":[142,163],"tandess.com":[162],"techyorker.com":[191],"tecnoyfoto.com":[75],"thaiairways.com":[210,211],"thebullspen.com":[145],"thots.tv":[198],"tomarnarede.pt":[126],"top16.net":[135,136],"torlock.*":[4,11],"tradersunion.com":[160],"transparentcalifornia.com":[41,219,220,221,222,223,224],"tubexxxone.com":[1,66],"tubsexer.*":[58],"tucinehd.com":[49,143],"tutsnode.*":[105],"tvepg.eu":[119],"uploadbox.io":[82],"uploadev.*":[14,89],"usdtoreros.com":[106],"uwakich.com":[219,220,221,222,223,224],"v1kkm.com":[185,205],"vid2faf.*":[14],"vidbox.ac":[53,60,122],"vidbox.dev":[53,60,122],"vidbox.vc":[53,60,122],"vide-greniers.org":[79],"villanova.com":[106],"viper.to":[14],"vipsister23.com":[219,220,221,222,223,224],"viu.com":[207],"voyageforum.com":[93],"watch-my-gf.com":[25],"watchallchannels.com":[102],"watchcartoononline.*":[15,180],"watchmygf.me":[1,9,26,41],"watchporn.cc":[18,43],"watchporn.to":[229],"watchtvchh.*":[11],"wendycode.com":[65],"wheelofgold.com":[129,130,131],"wiwo.de":[8],"world-fusigi.net":[219,220,221,222,223,224],"www.cambe.pr.gov.br":[244],"xhamster19.*":[146,147,148,149,150,151],"xhamster4.*":[146,147,148,149,150,151],"xhlease.world":[146,147,148,149,150,151],"xhopen.com":[146,147,148,149,150,151],"xxxteenyporn.com":[83,84],"xxxyoungtv.com":[83,84],"z12z0vla.*":[14,155,156,157],"zxcprime.icu":[14,200]};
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
