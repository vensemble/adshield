// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["json-prune","enabled","force_disabled"],
    ["prevent-fetch","adsbygoogle"],
    ["noeval"],
    ["abort-on-property-read","__eiPb"],
    ["prevent-setTimeout","adb"],
    ["remove-node-text","script","\"Anzeige\""],
    ["prevent-setTimeout","show"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["nowebrtc"],
    ["abort-on-property-write","_sp_"],
    ["abort-on-property-read","_sp_.mms.startMsg"],
    ["abort-on-property-write","yafaIt"],
    ["abort-on-property-read","ExoLoader.serve"],
    ["abort-on-property-write","Fingerprint2"],
    ["abort-on-property-read","open"],
    ["prevent-addEventListener","load","onload"],
    ["abort-current-script","setTimeout","admc"],
    ["prevent-window-open"],
    ["nofab"],
    ["abort-on-property-write","adcashMacros"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["abort-on-property-read","Adcash"],
    ["remove-node-text","script","/adbl/i"],
    ["prevent-addEventListener","","_0x"],
    ["abort-on-property-read","ExoLoader"],
    ["abort-on-property-read","loadTool"],
    ["prevent-addEventListener","/^(?:click|mousedown)$/","bypassEventsInProxies"],
    ["abort-on-property-read","jQuery.adblock"],
    ["abort-current-script","$","test-block"],
    ["abort-current-script","$","adi"],
    ["abort-current-script","$","undefined"],
    ["abort-on-property-read","ads_block"],
    ["abort-on-property-read","blockAdBlock"],
    ["nano-setInterval-booster"],
    ["set-constant","blurred","false"],
    ["abort-on-property-read","decodeURI"],
    ["set-constant","flashvars.adv_pre_src"],
    ["set-constant","page_params.holiday_promo","true"],
    ["abort-on-property-write","ads_priv"],
    ["set-constant","adsEnabled","true"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["abort-on-property-read","AaDetector"],
    ["popads-dummy"],
    ["abort-current-script","document.createElement","script"],
    ["set-constant","console.clear","trueFunc"],
    ["prevent-addEventListener","getexoloader"],
    ["abort-on-property-read","popns"],
    ["abort-on-property-read","tabUnder"],
    ["abort-current-script","atob","decodeURIComponent"],
    ["abort-on-property-write","encodeURIComponent"],
    ["set-constant","isAdBlockActive","false"],
    ["abort-on-property-read","exoJsPop101"],
    ["abort-current-script","addEventListener","-0x"],
    ["abort-on-property-write","smrtSP"],
    ["abort-current-script","stop","adblock"],
    ["prevent-addEventListener","load","2000"],
    ["abort-current-script","btoa","BOOTLOADER_LOADED"],
    ["prevent-addEventListener","load","nextFunction"],
    ["abort-on-property-write","smrtSB"],
    ["prevent-window-open","_blank"],
    ["prevent-fetch","googlesyndication"],
    ["abort-on-property-write","adBlockDetected"],
    ["prevent-setTimeout","innerText","2000"],
    ["abort-on-property-read","mm"],
    ["prevent-addEventListener","mousedown","trigger"],
    ["set-constant","Ok","true"],
    ["prevent-window-open","given"],
    ["abort-on-property-read","Notification"],
    ["set-constant","CnnXt.Event.fire","noopFunc"],
    ["prevent-setTimeout","$"],
    ["set-constant","ads","true"],
    ["abort-current-script","eval","replace"],
    ["prevent-setTimeout","adsbygoogle"],
    ["abort-current-script","jQuery","dismissAdBlock"],
    ["prevent-addEventListener","click","_0x"],
    ["abort-on-property-read","checkAdblock"],
    ["abort-current-script","$","#pageWrapper"],
    ["prevent-setTimeout","google_jobrunner"],
    ["prevent-fetch","ads"],
    ["abort-current-script","$","adblock"],
    ["set-constant","noAdBlock","true"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["nano-setInterval-booster","","","0.02"],
    ["set-constant","t","0"],
    ["abort-current-script","document.documentElement","break;case $."],
    ["abort-current-script","RegExp","0x"],
    ["abort-on-property-read","adsanity_ad_block_vars"],
    ["set-constant","runAdBlocker","false"],
    ["abort-on-property-write","document.getElementsByClassName"],
    ["abort-current-script","document.createElement","document.head.appendChild"],
    ["prevent-window-open","/^/","1"],
    ["abort-on-property-read","aclib"],
    ["set-constant","jsUnda","noopFunc"],
    ["noeval-if","ads"],
    ["abort-on-property-write","adblockCheck"],
    ["abort-current-script","$","AdBlock"],
    ["abort-on-property-write","adblock"],
    ["abort-on-property-read","detectAdBlock"],
    ["prevent-fetch","google"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["abort-on-property-read","adUnits"],
    ["prevent-setTimeout","afs_ads","2000"],
    ["abort-on-property-read","b2a"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["replace-node-text","script","/\\\"homad\\\",/"],
    ["abort-on-stack-trace","XMLHttpRequest.prototype.open","svonm.com"],
    ["set-constant","window.__gv_org_tfa","undefined"],
    ["prevent-addEventListener","timeupdate"],
    ["set-constant","ab","false"],
    ["set-constant","adsbygoogle","null"],
    ["prevent-xhr","/youboranqs01|spotx|springserve/"],
    ["prevent-setTimeout","test","100"],
    ["prevent-addEventListener","click","saveLastEvent"],
    ["set-cookie","juicyads0","1"],
    ["set-cookie","juicyads1","1"],
    ["set-cookie","juicyads2","1"],
    ["abort-on-property-read","initAdserver"],
    ["abort-on-property-read","splashpage.init"],
    ["prevent-addEventListener","","show"],
    ["abort-on-property-read","ppload"],
    ["abort-on-property-read","RegAdBlocking"],
    ["abort-current-script","document.createElement","a.adm"],
    ["abort-current-script","atob","_0x"],
    ["prevent-addEventListener","DOMContentLoaded","adsBlocked"],
    ["abort-on-property-write","c325"],
    ["abort-on-property-read","eazy_ad_unblocker"],
    ["abort-on-property-read","antiAdBlockerHandler"],
    ["prevent-fetch","google-analytics"],
    ["abort-on-property-read","checkAdsStatus"],
    ["abort-on-property-write","__aaZoneid"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["prevent-addEventListener","load","htmls"],
    ["noeval-if","show"],
    ["prevent-fetch","/adoto|googlesyndication/"],
    ["prevent-fetch","doubleclick"],
    ["set-constant","DHAntiAdBlocker","true"],
    ["nano-setInterval-booster","consoleLoaded?clearInterval"],
    ["prevent-setTimeout","offsetHeight","200"],
    ["abort-current-script","document.getElementById","fakeElement"],
    ["prevent-addEventListener","DOMContentLoaded","window.open"],
    ["remove-attr","onload","[onload^=\"window.open\"]"],
    ["prevent-addEventListener","load","blocker"],
    ["remove-node-text","script","deblocker"],
    ["abort-on-stack-trace","Error","/stackDepth:1\\s/"],
    ["remove-node-text","#text","\u30b9\u30dd\u30f3\u30b5\u30fc\u30c9\u30ea\u30f3\u30af"],
    ["abort-on-stack-trace","localStorage","tryShowVideoAdAsync"],
    ["abort-on-property-read","navigator.brave"],
    ["remove-node-text","script","getComputedStyle"],
    ["remove-node-text","script","/adconfig/i"],
    ["prevent-setTimeout","adBlockDetected"],
    ["abort-current-script","document.getElementById","/Content/_AdBlock/AdBlockDetected.html"],
    ["abort-on-property-write","adBlckActive"],
    ["prevent-setInterval","AB.html"],
    ["set-constant","feedBack.showAffilaePromo","noopFunc"],
    ["set-constant","ShowAdvertising","{}"],
    ["remove-node-text","script","Brave"],
    ["prevent-addEventListener","DOMContentLoaded","document.documentElement.lang.toLowerCase"],
    ["set-constant","displayInterstitialAdConfig","false"],
    ["set-constant","google.ima.OmidVerificationVendor","{}"],
    ["remove-node-text","script","Exo"],
    ["json-prune-fetch-response","adBreaks.[].startingOffset adBreaks.[].adBreakDuration adBreaks.[].ads adBreaks.[].startTime adBreak adBreakLocations","","propsToMatch","/session.json"],
    ["prevent-xhr","criteo"],
    ["set-constant","HTMLImageElement.prototype.onerror","undefined"],
    ["prevent-requestAnimationFrame","++"],
    ["abort-current-script","document.createElement","globalThis"],
    ["trusted-suppress-native-method","fetch","\"flashtalking\""],
    ["remove-node-text","script","pop.doEvent"],
    ["abort-current-script","fetch","adblock"],
    ["set-constant","hasAdBlocker","false"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["abort-current-script","eval","_0x"],
    ["prevent-setTimeout","readyWait"],
    ["remove-node-text","script","/fetch|adb/i"],
    ["remove-node-text","script","/bait/i"],
    ["prevent-setTimeout","detectAdblock"],
    ["set-constant","nitroAds.abp","true"],
    ["abort-current-script","document.getElementById","deblocker","/^data:text\\/javascript/"],
    ["set-session-storage-item","realm.Oidc.3pc","$remove$"],
    ["remove-node-text","script","popundersPerIP"],
    ["abort-on-stack-trace","document.getElementById","adsBlocked"],
    ["prevent-addEventListener","DOMContentLoaded","leaderboardAd"],
    ["abort-current-script","document.addEventListener","#leaderboardAd"],
    ["set-constant","HTMLScriptElement.prototype.onerror","undefined"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["prevent-addEventListener","click","openPopupForChapter"],
    ["abort-on-property-read","Object.prototype.popupOpened"],
    ["abort-current-script","clearTimeout","popundersPerIP"],
    ["set-constant","jwDefaults.advertising","{}"],
    ["prevent-addEventListener","load","detect"],
    ["replace-node-text","script","(self.__next_f=","[\"timeupdate\",\"durationchange\",\"ended\",\"enterpictureinpicture\",\"leavepictureinpicture\",\"loadeddata\",\"loadedmetadata\",\"loadstart\",\"pause\",\"play\",\"playing\",\"ratechange\",\"resize\",\"seeked\",\"seeking\",\"suspend\",\"volumechange\",\"waiting\"].forEach((e=>{window.addEventListener(e,(()=>{const e=document.getElementById(\"player\"),t=document.querySelector(\".plyr__time\");e.src.startsWith(\"https://i.imgur.com\")&&\"none\"===window.getComputedStyle(t).display&&(e.src=\"https://cdn.plyr.io/static/blank.mp4\",e.paused&&e.plyr.play())}))}));(self.__next_f=","sedCount","1"],
    ["remove-node-text","script","/_0x|brave|onerror/"],
    ["prevent-addEventListener","click","/adsActive|POPUNDER/i"],
    ["abort-current-script","showTav"],
    ["replace-node-text","style","{height:370px;}","{height:70px;}"],
    ["prevent-addEventListener","click","window.open"],
    ["abort-on-property-read","jwplayer.vast"],
    ["abort-on-property-write","Fingerprent2"],
    ["nano-setTimeout-booster","grecaptcha.ready","*"],
    ["prevent-setTimeout","test.remove","100"],
    ["set-constant","isAdb","false"],
    ["abort-current-script","document.createElement","moa_id"],
    ["set-constant","countDown","0"],
    ["abort-current-script","document.querySelector","akadb"],
    ["prevent-setTimeout","AdBlocker"],
    ["set-cookie","not-robot","true"],
    ["prevent-addEventListener","click","popMagic"],
    ["replace-node-text","script","!document.getElementById","document.getElementById"],
    ["abort-current-script","document.addEventListener","adblock"],
    ["json-prune","bannerad sidebar ti_sidebar"],
    ["remove-node-text","script","detectAdBlock"],
    ["prevent-setTimeout","sub"],
    ["href-sanitizer","a[href^=\"https://toonhub4u.com/redirect/\"]","?url -base64"],
    ["prevent-addEventListener","DOMContentLoaded","handleRedirect"],
    ["prevent-addEventListener","message","_0x"],
    ["remove-node-text","script","offsetHeight"],
    ["prevent-setTimeout","","3200-"],
    ["prevent-addEventListener","/ADBLOCK|ADSENSE/"],
    ["json-prune-fetch-response","data.ads_load","","propsToMatch","/api/stream"],
    ["prevent-fetch","-load.com/script/","length:101"],
    ["prevent-setTimeout",")](this,...","3000-6000"],
    ["prevent-setTimeout","(new Error(","3000-6000"],
    ["json-prune-xhr-response","stream.insertion","","propsToMatch","/video/auth/media"],
    ["set-constant","_satellite","{}"],
    ["set-constant","_satellite.getVisitorId","noopFunc"],
    ["set-constant","TRC","{}"],
    ["set-constant","TRC._taboolaClone","[]"],
    ["prevent-xhr","ads.viralize.tv"],
    ["set-constant","_satellite.kpCustomEvent","noopFunc"],
    ["remove-node-text","script","/join\\(\\'\\'\\)/"],
    ["remove-node-text","script","api.dataunlocker.com"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["set-constant","bmak.js_post","false"],
    ["prevent-xhr","method:POST"],
    ["href-sanitizer","a[href^=\"/vp/player/to/?u=http\"], a[href^=\"/vp/download/goto/?u=http\"]","?u"],
    ["prevent-addEventListener","","/(ping|score)Url"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"url=http\"]:is([href^=\"https://cc.\"][href*=\".com/v1/otc/\"],[href^=\"https://go.skimresources.com\"],[href^=\"https://go.redirectingat.com\"],[href^=\"https://invol.co/aff_m?\"],[href^=\"https://shop-links.co/link\"],[href^=\"https://track.effiliation.com/servlet/effi.redir?\"],[href^=\"https://atmedia.link/product?url=http\"],[href^=\"https://track.flexlinks\"],[href^=\"https://www.\"][href*=\".com/t/\"],[href*=\".prsm1.com/r?\"],[href*=\".com/click-\"],[href*=\".net/click-\"],a[href*=\".com/t/t?a=\"],[href*=\".com/a.ashx?\"],a[href*=\".dk/t/t?a=\"])","?url"],
    ["remove-cookie","realm.cookiesAndJavascript"],
    ["trusted-set-cookie","_sharedid","","0","","domain",".naszemiasto.pl"],
    ["set-local-storage-item","ld:$anonUserId","$remove$"],
    ["remove-cookie","/articlesRead|previousPage/"],
    ["href-sanitizer","a[href*=\"https://www.chollometro.com/visit/\"][title^=\"https://\"]","[title]"],
    ["href-sanitizer","a[href*=\"https://www.hotukdeals.com/visit/\"][title^=\"https://\"]","[title]"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["prevent-xhr","discord.com/api/v9/science"],
    ["remove-cookie","/^AMP_/"],
    ["set-session-storage-item","VR-INJECTOR-INSTANCES-MAP","$remove$"],
    ["prevent-fetch","method:POST body:tracker"],
    ["abort-current-script","atob","new Function(atob("],
  ];
  const HOSTS = {"111movies.com":[193],"123link.*":[27,28,29,30,31,32,33,34],"444.coffee":[2],"4br.me":[34,63],"4tymode.win":[57],"7mm003.cc":[17],"9gag.com":[207],"9hentai.*":[113],"9hentai.so":[114,115,116],"abs-cbn.com":[135,200,233,256,257],"abyssplay.pages.dev":[59],"ad4msan.com":[214],"adblocktape.*":[17],"adelaidepawnbroker.com":[37],"adshrink.it":[14,57],"adyou.*":[26],"aipebel.com":[143,157],"akb48matomemory.com":[237,238,239,240,241,242],"allosurf.net":[181],"allusione.org":[103],"animahd.com":[59],"animelok.xyz":[17],"anisubindo.*":[57],"arenascan.com":[186],"azmovies.to":[123],"bakai.org":[57],"bangpremier.com":[150],"bitlk.com":[14,34],"blog.textpage.xyz":[126],"bracontece.com.br":[61],"buzzfeednews.com":[237,238,239,240,241,242],"bysefujedu.com":[17,176,178],"camberlion.com":[235],"cbs.com":[169],"cdiscount.com":[3],"cgaa.org":[144],"chat.tchatche.com":[151,152,153,154,155],"chawomenshockey.com":[104],"chip.de":[0,107],"chollometro.com":[252],"choose.kaiserpermanente.org":[234],"cimanow.cc":[60,147,162,163,164,165,166],"cloudorchestranova.com":[59],"collider.com":[60,190],"configspc.com":[93],"cornerstoneconfessions.com":[3],"couchtuner.*":[86],"crimsonav.com":[259],"criticker.com":[215],"cryptoclicks.net":[168],"cuse.com":[104],"dailypudding.com":[21,92],"daotranslate.*":[183],"desbloqueador.*":[64,65,66],"developerinsider.co":[88],"dfbplay.tv":[60],"diariocordoba.com":[217],"digitask.ru":[138],"dinnerexa.com":[17],"discord.com":[255],"downloadfilm.website":[78],"dramamate.*":[8],"dump.xxx":[12,14,42],"duplex-full.lol":[17],"dynamicminister.net":[201],"dynamix.top":[213],"ebookdz.com":[69],"eletronicabr.com":[112],"emueagles.com":[104],"eska.pl":[4],"espn.com":[228],"expressbydgoski.pl":[119],"familyhandyman.com":[9,56],"familyporner.com":[45,160],"fastdour.store":[219],"femalefirst.co.uk":[120],"fetishshrine.com":[35],"fileplanet.com":[199],"fingerprint.com":[244],"fir3.net":[34,63],"freelancer.taxmachine.be":[236],"freemp3.tube":[17],"freepatternsarea.com":[6],"freepik-downloader.com":[128],"freeviewmovies.com":[49,50],"fuck-xnxx.com":[81,82],"galaxyos.net":[6],"game.digitap.eu":[223],"gameblog.in":[71],"gamemodsbase.com":[6],"gdtot.*":[14,43],"giga.de":[105,106],"girlxxx.vip":[216],"globlenews.in":[60],"goarmywestpoint.com":[104],"godrakebulldog.com":[104],"gofile.download":[1,212],"gofile.to":[208],"gofucker.com":[245],"golancers.ca":[104],"gundamlog.com":[237,238,239,240,241,242],"haafedk2.com":[148],"hannibalfm.net":[131],"heraldscotland.com":[9],"hideout.*":[54],"hopper.com":[250],"horairesdouverture24.fr":[237,238,239,240,241,242],"hotukdeals.com":[253],"hotxxxjapanese.com":[81,82],"hubzter.com":[87],"ilmessaggero.it":[194],"interfans.org":[96,124],"interracial.com":[17],"interviewgig.com":[15],"iowaconference.com":[104],"isplus.com":[237,238,239,240,241,242],"itaishinja.com":[237,238,239,240,241,242],"jennylist.xyz":[25],"jnews1.com":[237,238,239,240,241,242],"jockantv.com":[14,141],"joguinhosgratis.com":[131],"kolyoom.com":[110],"kompasiana.com":[117,237,238,239,240,241,242],"kungfutv.net":[140],"legionprogramas.org":[53,58,83,84],"lenkino.*":[62],"letmejerk3.com":[23,24],"levelupalone.com":[46],"lewebde.com":[133],"libramemoria.com":[3],"lidovky.cz":[246],"link.turkdown.com":[34],"linkshub.*":[17],"liveuamap.com":[80],"looptorrent.org":[129],"lscomic.com":[94],"m.akkxs.net":[177],"macombdaily.com":[68,254],"mad4wheels.com":[72,97],"manga1001.*":[130],"manoramamax.com":[159],"marca.com":[101],"marinij.com":[254],"maxisciences.com":[7],"mel.fm":[18],"minesweeperquest.com":[237,238,239,240,241,242],"mirrorace.*":[41,42,74],"mixrootmod.com":[134],"mkvcage.*":[8],"moonquill.com":[89],"morikinoko.com":[237,238,239,240,241,242],"motorcyclenews.com":[7],"movielinkbd.*":[59,198],"movieweb.com":[60,190,251],"mpg.football":[70],"msmorristown.com":[139],"mz-web.de":[90],"nana-press.com":[237,238,239,240,241,242],"naszemiasto.pl":[119,249],"news-buzz1.com":[237,238,239,240,241,242],"nj.com":[7],"nookgaming.com":[235],"novelasesp.*":[55],"nutraingredients-usa.com":[158],"nuxhallas.click":[185],"odtmag.com":[76],"okteve.com":[258],"onlyfaucet.com":[179],"ontools.net":[142],"otherweb.com":[247],"ottxmaza.com":[17],"peetube.cc":[20,51],"percentagecalculator.guru":[98],"perverzija.com":[220],"pichaloca.com":[24],"picrok.*":[17,52],"pipocamoderna.com.br":[61],"planetaminecraft.com":[109],"pluto.tv":[161],"pornerbros.com":[24,38,39,40],"povvideo.*":[13,17,19,202,203,204,205,206],"presstelegram.com":[68,254],"pudelek.pl":[137],"puhutv.com":[95],"rakuten.tv":[111],"rank1-media.com":[145],"realmoasis.com":[191,192],"recherche-ebook.fr":[182],"regenzi.site":[197],"reverso.net":[79],"rmacsports.org":[104],"ronorp.net":[195],"screenflash.io":[146],"sexontheboat.xyz":[100],"sfchronicle.com":[184,248],"shrtfly.*":[14,47],"slobodnadalmacija.hr":[237,238,239,240,241,242],"slreamplay.*":[17,204],"smithsonianmag.com":[187,188],"smsonline.cloud":[225,226,227,237,238,239,240,241,242],"sousou-no-frieren.com":[167],"spectrum.ieee.org":[118],"stagatv.com":[85],"tacobell.com":[243],"tamilmv.*":[8,48],"tchatche.com":[156],"techtalkcounty.com":[211],"telegraph.co.uk":[229,230],"theregister.co.uk":[121,122],"thotcity.su":[36],"timescall.com":[68,254],"tipranks.com":[231,232],"tokyomotion.com":[130],"toonhub4u.me":[218],"totalcsgo.com":[59,149],"tour-magazin.de":[189],"towerofgod.me":[94],"tronxminer.com":[132],"tryigit.dev":[221],"tubesafari.com":[125],"turkdown.com":[41],"tv-films.co.uk":[210],"tvtv.ca":[237,238,239,240,241,242],"tvtv.us":[237,238,239,240,241,242],"twister.porn":[14],"twitchnosub.com":[180,222],"ufacw.com":[99],"uhdmovies.*":[17],"uncwsports.com":[104],"userupload.*":[22],"vg247.com":[10,11],"vidup.*":[44,91],"vinylcollective.com":[73],"vipleague.*":[16,176],"virtualdinerbot.com":[182],"vsembed.com":[224],"vz.lt":[79],"wcoforever.net":[50,77],"web.de":[5,108],"whyvpn.my.id":[209],"willcycle.com":[136],"worldsex.com":[40,67],"wpgdadatong.com":[75],"xhaccess.com":[170,171,172,173,174,175],"xhmoon5.com":[170,171,172,173,174,175],"xhreal2.com":[170,171,172,173,174,175],"xhtotal.com":[170,171,172,173,174,175],"xvideos-full.com":[17],"xxxymovies.com":[130],"yaoiotaku.com":[102],"yourlifeupdated.net":[94],"zalukaj.io":[196],"zeeplayer.pages.dev":[127],"zehnporn.com":[25],"zeiz.me":[33]};
  const EXCEPT = {"dev.fingerprint.com":[244],"docs.fingerprint.com":[244]};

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
