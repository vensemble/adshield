// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["set-constant","ytInitialPlayerResponse.playerAds","undefined"],
    ["set-constant","ytInitialPlayerResponse.adPlacements","undefined"],
    ["set-constant","ytInitialPlayerResponse.adSlots","undefined"],
    ["set-constant","playerResponse.adPlacements","undefined"],
    ["json-prune","playerResponse.adPlacements playerResponse.playerAds playerResponse.adSlots adPlacements playerAds adSlots important"],
    ["json-prune-fetch-response","reelWatchSequenceResponse.entries.[-].command.reelWatchEndpoint.adClientParams.isAd entries.[-].command.reelWatchEndpoint.adClientParams.isAd","","propsToMatch","url:/reel_watch_sequence?"],
    ["json-prune","entries.[-].command.reelWatchEndpoint.adClientParams.isAd"],
    ["json-prune","enabled","force_disabled"],
    ["prevent-fetch","adsbygoogle"],
    ["abort-on-property-read","__eiPb"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["nowebrtc"],
    ["remove-node-text","script","adserverDomain"],
    ["abort-on-property-write","_sp_"],
    ["abort-on-property-read","_sp_.mms.startMsg"],
    ["abort-on-property-write","yafaIt"],
    ["abort-on-property-read","LieDetector"],
    ["abort-on-property-read","ExoLoader.serve"],
    ["abort-on-property-write","Fingerprint2"],
    ["abort-on-property-read","stop"],
    ["abort-on-property-read","open"],
    ["prevent-addEventListener","load","onload"],
    ["prevent-window-open"],
    ["abort-on-stack-trace","String.prototype.charCodeAt","ai_"],
    ["nofab"],
    ["prevent-xhr","googlesyndication"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["abort-on-property-read","Date.prototype.toUTCString"],
    ["abort-on-property-read","Adcash"],
    ["abort-current-script","String.fromCharCode","shift"],
    ["abort-on-property-write","Adcash"],
    ["abort-on-property-read","ExoLoader"],
    ["abort-on-property-read","loadTool"],
    ["nano-setInterval-booster"],
    ["set-constant","blurred","false"],
    ["abort-on-property-read","decodeURI"],
    ["set-constant","page_params.holiday_promo","true"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["set-constant","String.prototype.charAt","trueFunc"],
    ["nano-setTimeout-booster"],
    ["abort-on-property-read","AaDetector"],
    ["abort-current-script","$","ltvModal"],
    ["set-constant","luxuretv.config"],
    ["abort-on-property-read","popns"],
    ["set-constant","globalThis","null"],
    ["set-constant","adblock","false"],
    ["abort-current-script","atob","decodeURIComponent"],
    ["abort-current-script","document.createElement","l.parentNode.insertBefore(s"],
    ["abort-on-property-read","ExoLoader.addZone"],
    ["set-constant","isAdBlockActive","false"],
    ["abort-current-script","__ADX_URL_U"],
    ["nano-setInterval-booster","myTimer","1500"],
    ["prevent-addEventListener","load","advertising"],
    ["prevent-addEventListener","load","2000"],
    ["abort-on-property-read","__Y"],
    ["set-constant","flashvars.adv_pause_html"],
    ["abort-current-script","btoa","BOOTLOADER_LOADED"],
    ["prevent-setTimeout","nextFunction","2000"],
    ["abort-on-property-write","smrtSB"],
    ["prevent-window-open","_blank"],
    ["prevent-fetch","googlesyndication"],
    ["prevent-setTimeout","/adbl/i"],
    ["abort-on-property-write","adBlockDetected"],
    ["set-constant","isAdBlocked","false"],
    ["prevent-xhr","/enthusiastgaming|googleoptimize|googletagmanager/"],
    ["prevent-xhr","/doubleclick|googlesyndication/"],
    ["abort-current-script","decodeURI","getScriptFromCss"],
    ["prevent-fetch","method:HEAD"],
    ["prevent-xhr","ad_"],
    ["abort-current-script","onload"],
    ["prevent-setInterval","adblockerModal","1000"],
    ["set-constant","CaptchmeState.adb","undefined"],
    ["nano-setInterval-booster","timeLeft"],
    ["abort-current-script","eval","replace"],
    ["abort-current-script","Math","='\\x"],
    ["abort-on-property-read","_pop"],
    ["set-constant","google_jobrunner","true"],
    ["abort-current-script","$","#pageWrapper"],
    ["nano-setInterval-booster","time"],
    ["set-constant","sec","0"],
    ["abort-on-property-read","_wm"],
    ["prevent-setTimeout","adFilled","2500"],
    ["abort-on-property-write","decodeURI"],
    ["abort-on-property-write","phtData"],
    ["set-constant","adBlocker","false"],
    ["prevent-setTimeout","innerHTML"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["set-constant","flashvars.popunder_url"],
    ["set-constant","document.hidden","true"],
    ["set-constant","is_adblocked","false"],
    ["prevent-addEventListener","click","native code"],
    ["prevent-addEventListener","click","_blank"],
    ["set-constant","Math.pow","noopFunc"],
    ["prevent-addEventListener","mousedown","!!{});"],
    ["prevent-setTimeout","sadbl"],
    ["abort-on-property-read","aclib"],
    ["noeval-if","ads"],
    ["abort-current-script","Date","='\\x"],
    ["abort-current-script","document.head.appendChild","='\\x"],
    ["prevent-setTimeout","/$|adBlock/"],
    ["abort-on-property-read","adsBlocked"],
    ["set-constant","flashvars.adv_start_html"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["prevent-setTimeout","nextFunction"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["abort-current-script","document.createElement","adblock"],
    ["abort-current-script","globalThis","break;case"],
    ["abort-current-script","$","btoa"],
    ["remove-node-text","script","popUnderUrl"],
    ["remove-attr","data-popunder-url"],
    ["abort-on-property-read","document.write"],
    ["prevent-setTimeout","t()","0"],
    ["prevent-setTimeout","ads"],
    ["abort-on-property-read","antiAdBlockerHandler"],
    ["prevent-fetch","google-analytics"],
    ["prevent-setTimeout","Ads"],
    ["set-constant","smartLoaded","true"],
    ["abort-on-property-read","checkAdsStatus"],
    ["nano-setInterval-booster","counter"],
    ["set-constant","pandaAdviewValidate","true"],
    ["abort-on-property-write","__aaZoneid"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["prevent-setTimeout","data?"],
    ["prevent-addEventListener","load","popunder"],
    ["abort-on-property-write","DOMAssistant"],
    ["abort-on-property-write","rotator"],
    ["remove-node-text","script","antiAdBlockerHandler"],
    ["remove-node-text","script","AdBlock"],
    ["set-constant","chp_adblock_browser","noopFunc"],
    ["prevent-addEventListener","DOMContentLoaded",".clientHeight"],
    ["remove-node-text","script","popUnder"],
    ["prevent-setTimeout","fetch"],
    ["remove-node-text","script","leave_recommend"],
    ["set-constant","empire.pop","undefined"],
    ["set-constant","empire.direct","undefined"],
    ["set-constant","empire.directHideAds","undefined"],
    ["replace-node-text","script","/data: \\[.*\\],/","data: [],","condition","ads_num"],
    ["nano-setTimeout-booster","(!1)","*"],
    ["prevent-xhr","pagead2.googlesyndication.com"],
    ["set-constant","empire.mediaData.advisorMovie","1"],
    ["set-constant","empire.mediaData.advisorSerie","1"],
    ["prevent-setTimeout","/[a-z]\\(!0\\)/","800"],
    ["abort-on-property-read","eazy_ad_unblocker_dialog_opener"],
    ["remove-node-text","script","open"],
    ["set-cookie","inter","1","","reload","1"],
    ["remove-node-text","script","AdBlockEnabled"],
    ["remove-node-text","script","onerror"],
    ["remove-node-text","script","wwads"],
    ["remove-node-text","script","/adblock/i"],
    ["remove-node-text","script","adbl"],
    ["prevent-addEventListener","load","abDetectorPro"],
    ["prevent-setInterval","daadb"],
    ["remove-node-text","script","googlesyndication"],
    ["abort-current-script","addEventListener","smartpop"],
    ["prevent-fetch","/doubleclick|googlesyndication/","length:10","{\"type\":\"cors\"}"],
    ["abort-current-script","Math","localStorage['\\x"],
    ["prevent-setInterval","/0x|sandCheck/"],
    ["set-constant","hasAdBlocker","false"],
    ["prevent-setTimeout","contrformpub"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["prevent-setTimeout","trigger","0"],
    ["abort-on-property-read","__brn_private_mode"],
    ["abort-current-script","adcashMacros"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["set-constant","notifyMe","noopFunc"],
    ["prevent-addEventListener","click","location.href"],
    ["abort-current-script","$","alertmsg"],
    ["set-constant","adsClasses","undefined"],
    ["set-constant","gsecs","0"],
    ["abort-current-script","Math","/window\\['(?:\\\\x[0-9a-f]{2}){2}/"],
    ["prevent-setTimeout","readyWait"],
    ["abort-current-script","jQuery","this"],
    ["remove-node-text","script","antiAdBlock"],
    ["set-session-storage-item","realm.Oidc.3pc","$remove$"],
    ["abort-on-property-write","probeScript"],
    ["remove-node-text","script","popundersPerIP"],
    ["set-constant","GEMG.GPT.Interstitial","noopFunc"],
    ["abort-current-script","WebAssembly","Promise"],
    ["prevent-window-open","shutterstock.com"],
    ["set-constant","HTMLScriptElement.prototype.onerror","undefined"],
    ["set-constant","Object.prototype.adUrl"],
    ["replace-node-text","script","playVideo();","loadEmbedVideo();"],
    ["prevent-fetch","imasdk"],
    ["prevent-window-open","/aff|jump/"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["prevent-addEventListener","DOMContentLoaded","history.go"],
    ["noeval-if","adsbygoogle"],
    ["set-constant","flashvars.mlogo"],
    ["replace-node-text","script","vid.vast","//vid.vast"],
    ["prevent-addEventListener","load","popMagic"],
    ["prevent-addEventListener","click","window.open"],
    ["remove-node-text","script","popup"],
    ["remove-node-text","script","/key in document|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],
    ["abort-current-script","document.createElement","jsc.mgid.com"],
    ["remove-cookie","PHPSESSID"],
    ["remove-node-text","script","ads-blocked"],
    ["set-constant","flashvars.mlogo_link"],
    ["set-constant","flashvars.logo_text"],
    ["replace-node-text","script","/vastSource.*?,/","vastSource:'',"],
    ["replace-node-text","script","/window.location.href[^?]+this[^?]+;/"],
    ["set-constant","Object.prototype._adsDisabled","true"],
    ["set-constant","detectSandbox","noopFunc"],
    ["prevent-addEventListener","DOMContentLoaded","Promise"],
    ["prevent-setTimeout","push"],
    ["abort-on-stack-trace","atob","/HTMLDocument|blob/"],
    ["prevent-fetch","="],
    ["prevent-addEventListener","click","popupInterval"],
    ["replace-node-text","script","isVipUser = false","isVipUser = true"],
    ["prevent-window-open","/go/out"],
    ["remove-attr","onclick","button#download","complete"],
    ["remove-cookie","__adblocker"],
    ["replace-node-text","script",",availableAds:[",",availableAds:[],noAds:[","sedCount","1"],
    ["replace-node-text","script","function OptanonWrapper() {}","/*start*/(()=>{const o={apply:(o,t,e)=>(\"ads\"===e[0]&&\"object\"==typeof t&&null!==t&&(t.ads=()=>{}),Reflect.apply(o,t,e))};window.Object.prototype.hasOwnProperty=new Proxy(window.Object.prototype.hasOwnProperty,o)})();document.currentScript.textContent=document.currentScript.textContent.replace(/\\/\\*start\\*\\/(.*)\\/\\*end\\*\\//g,\"\");/*end*/function OptanonWrapper() {}"],
    ["prevent-addEventListener","click","href"],
    ["prevent-window-open","/pop?"],
    ["prevent-setTimeout","doubleclick"],
    ["set-constant","prads","[]"],
    ["prevent-addEventListener","","Pop"],
    ["remove-node-text","script","/^/gms","excludes","__INITIAL_STATE__"],
    ["replace-node-text","script","/$/gms","(()=>{const url=__INITIAL_STATE__.page.clickthroughPageData.url;if(url){window.location.href=url}})();","condition","__INITIAL_STATE__"],
    ["prevent-fetch","ads_"],
    ["prevent-xhr","ads_"],
    ["remove-node-text","script",".onerror"],
    ["json-prune","messages.*.ads messages.*.renderedAdsHtml"],
    ["remove-node-text","script","/_0x|'innerHTML'/"],
    ["json-prune-xhr-response","data.initPlaybackSession.adScenarios data.initPlaybackSession.adExperience.adExperienceTypes","","propsToMatch","/graphql"],
    ["set-constant","initializeNtvxSheet","noopFunc"],
    ["prevent-window-open","!youtu"],
    ["trusted-set-local-storage-item","_ad_last","$now$"],
    ["remove-node-text","script","globalThis.innerWidth"],
    ["prevent-fetch","adsbygoogle","war:googlesyndication_adsbygoogle.js"],
    ["remove-node-text","script",".offsetWidth"],
    ["replace-node-text","script","/(\\(function serverContract\\(\\)|^if \\(window\\.ytcsi|^writeEmbed)/","(()=>{if(\"YOUTUBE_PREMIUM_LOGO\"===window.ytInitialData?.topbar?.desktopTopbarRenderer?.logo?.topbarLogoRenderer?.iconImage?.iconType||\"YOUTUBE_PREMIUM_LOGO\"===document.getElementById(\"masthead\")?.attributes?.[\"logo-type\"]?.value||location.href.startsWith(\"https://www.youtube.com/tv#/\"))return;const e=window.ytcfg.data_.INNERTUBE_CONTEXT.client.userAgent;var t;t=location.href.startsWith(\"https://www.youtube.com/embed/\")?[\"channel\",\"eafg\"]:[\"channel\",\"oaeb\",\"eafg\"];let r=!1,o=t;const a=t=>{if(t){let r=e?.match?.(/Mozilla\\/5\\.0 \\([^)]+/)?.[0];window.ytcfg.data_.INNERTUBE_CONTEXT.client.userAgent=r?e.replace?.(r,r+\"; \"+t):e}else window.ytcfg.data_.INNERTUBE_CONTEXT.client.userAgent=e},n=()=>{let e=document.getElementById(\"movie_player\");return{player:e,response:e?.getPlayerResponse?.(),stats:e?.getStatsForNerds?.(),progress:e?.getProgressState?.(),buffer:e?.getPlayerStateObject?.()?.isBuffering}},s=(e,t,r)=>e&&\"0.00 s\"===t?.buffer_health_seconds&&\"0x0\"===t?.resolution&&r.length>0,l=()=>{let{player:e,response:t,stats:a,buffer:l}=n();!r&&e&&s(l,a,o)&&(t?.playbackTracking?.videostatsPlaybackUrl?.baseUrl?.includes?.(\"reloadxhr\")&&(o=o.slice(1)),r=!0)};document.addEventListener(\"DOMContentLoaded\",(function(){const e=()=>{let e,l,{player:i,response:d,stats:c,progress:p,buffer:y}=n();if(i&&(window.location.href.includes(\"/watch?\")||window.location.href.includes(\"/embed/\"))){if(p&&p.duration>0&&(p.loaded<p.duration||p.duration-p.current>1)||d?.videoDetails?.isLive){if(c&&!c?.debug_info?.startsWith?.(\"SSAP, AD\")){const t=new URLSearchParams(window.location.search),n=d.videoDetails?.videoId,u=d.playerConfig?.playbackStartConfig?.startSeconds||parseInt(t.get(\"t\"),10)||0,g=d.playabilityStatus?.errorScreen,w=JSON.stringify(g?.playerErrorMessageRenderer?.subreason?.runs||g?.playerInterstitialRenderer?.content?.interstitialViewModel?.description?.commandRuns);return void(\"UNPLAYABLE\"===d?.playabilityStatus?.status&&!g?.playerErrorMessageRenderer?.playerCaptchaViewModel&&w?.includes?.(\"WEB_PAGE_TYPE_UNKNOWN\")&&w?.includes?.(\"https://support.google.com/youtube/answer/3037019\")?(o=o.slice(1),o.length>0?a(o[0]):a(\"\"),r=!1,i.loadVideoById(n,u)):0===o.length?(r=!1,a(\"\")):s(y,c,o)&&r?(a(o[0]),r=!1,i.loadVideoById(n,u)):!r&&p.current-u>.1&&p.current-u<5&&location.href.includes(\"&list=\")&&null===i.getPlaylistId?.()&&(e=document.querySelector(\"yt-playlist-manager\"),l=e?.getPlaylistData?.(),l&&(e.setPlaylistData?.(l),e.setPlayerPlaybackControlData?.({playlistPanelRenderer:l}))))}c&&p.duration>0&&i.seekTo?.(p.duration)}}else o=t};e(),new MutationObserver((()=>{e()})).observe(document,{childList:!0,subtree:!0})})),window.Map.prototype.has=new Proxy(window.Map.prototype.has,{apply:(e,t,o)=>(\"onSnackbarMessage\"!==o?.[0]||r||l(),Reflect.apply(e,t,o))}),window.Array.prototype.push=new Proxy(window.Array.prototype.push,{apply:(e,t,r)=>{let o=r?.[0];return!o||\"object\"!=typeof o||\"Uint8Array\"!==o.constructor.name||o.buffer?.byteLength!==o.length||105!==o.length&&104!==o.length||l(),Reflect.apply(e,t,r)}});const i={apply:(e,t,r)=>{const o=r[0];return\"function\"==typeof o&&o.toString().includes(\"onAbnormalityDetected\")&&(r[0]=function(){}),Reflect.apply(e,t,r)}};window.Promise.prototype.then=new Proxy(window.Promise.prototype.then,i)})();$1","sedCount","1","excludes","MutationObserver","condition","/serverContract|js_ld|writeEmbed/"],
    ["nano-setTimeout-booster","[native code]","17000","0.001"],
    ["json-prune-fetch-response","adPlacements adSlots playerResponse.adPlacements playerResponse.adSlots [].playerResponse.adPlacements [].playerResponse.adSlots","","propsToMatch","/\\/player(\\?|$)/"],
    ["json-prune-fetch-response","adPlacements adSlots playerResponse.adPlacements playerResponse.adSlots","","propsToMatch","/playlist?"],
    ["json-prune-fetch-response","endpoint.watchEndpoint.unserializedPrefetchData.playerResponse.playerAds endpoint.watchEndpoint.unserializedPrefetchData.playerResponse.adPlacements endpoint.watchEndpoint.unserializedPrefetchData.playerResponse.adSlots","","propsToMatch","/resolve_url?"],
    ["json-prune-xhr-response","adPlacements adSlots playerResponse.adPlacements playerResponse.adSlots [].playerResponse.adPlacements [].playerResponse.adSlots","","propsToMatch","/\\/player(?:\\?.+)?$/"],
    ["remove-node-text","script","window,\"fetch\""],
    ["trusted-prevent-dom-bypass","Node.prototype.appendChild","fetch"],
    ["trusted-prevent-dom-bypass","Node.prototype.appendChild","Request"],
    ["prevent-xhr","/vast.php?"],
    ["prevent-xhr","/click\\.com|preroll|native_render\\.js|acscdn/","length:10001"],
    ["prevent-xhr","162.252.214.4","true"],
    ["prevent-xhr","c.adsco.re"],
    ["prevent-xhr","adsco.re:2087"],
    ["remove-node-text","script","/google_jobrunner|AdBlock|pubadx|embed\\.html/i"],
    ["set-local-storage-item","BLOCKED_FLAG_KEY","$remove$"],
    ["abort-on-stack-trace","document.querySelectorAll","security.js"],
    ["abort-on-property-read","Keen"],
    ["set-constant","nads.createAd","trueFunc"],
    ["set-constant","ga","noopFunc"],
    ["set-constant","newPageViewSpeedtest","noopFunc"],
    ["set-constant","initializeslideshow","noopFunc"],
    ["nano-setTimeout-booster","/TDELAY|EzoIvent/","*","0.001"],
    ["prevent-fetch","/piwik-"],
    ["set-constant","gtag","noopFunc"],
    ["set-constant","_taboola","{}"],
    ["set-constant","_taboola.push","noopFunc"],
    ["set-constant","ttd_dom_ready","noopFunc"],
    ["abort-current-script","document.createElement",".js"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["noeval-if","/07c225f3\\.online|content-loader\\.com|css-load\\.com|html-load\\.com/"],
    ["remove-node-text","script","KCgpPT57bGV0IGU"],
    ["remove-node-text","script","error-report.com"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"u=http\"]:is([href*=\".com/c/\"],[href*=\".io/c/\"],[href*=\".net/c/\"],[href*=\"?subId1=\"],[href^=\"https://affportal.bhphoto.com/dl/redventures/?\"])","?u"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"url=http\"]:is([href^=\"https://cc.\"][href*=\".com/v1/otc/\"],[href^=\"https://go.skimresources.com\"],[href^=\"https://go.redirectingat.com\"],[href^=\"https://invol.co/aff_m?\"],[href^=\"https://shop-links.co/link\"],[href^=\"https://track.effiliation.com/servlet/effi.redir?\"],[href^=\"https://atmedia.link/product?url=http\"],[href^=\"https://track.flexlinks\"],[href^=\"https://www.\"][href*=\".com/t/\"],[href*=\".prsm1.com/r?\"],[href*=\".com/click-\"],[href*=\".net/click-\"],a[href*=\".com/t/t?a=\"],[href*=\".com/a.ashx?\"],a[href*=\".dk/t/t?a=\"])","?url"],
    ["href-sanitizer","body a[href*=\"/Proxy.ashx?\"][href*=\"GR_URL=http\"]","?GR_URL"],
    ["href-sanitizer","body a[href^=\"https://www.landian.news/go?url=http\"]","?url"],
    ["remove-cookie","realm.cookiesAndJavascript"],
    ["set-local-storage-item","/mixpanel/","$remove$"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["abort-on-property-write","ftr__startScriptLoad"],
    ["remove-node-text","script","/\\\\x|0X|0x|void function/"],
    ["abort-current-script","WebSocket","event.data"],
    ["abort-on-stack-trace","Array.prototype.indexOf","isWin"],
  ];
  const HOSTS = {"0cbcq8mu.com":[22,156],"0ochi8hp.com":[22,169],"4edtcixl.xyz":[22],"a2zapk.*":[40,46,170,172],"a2zapk.io":[171],"adbypass.org":[28],"aeroxplorer.com":[113],"aiailah.com":[62],"akronnewsreporter.com":[282],"aliezstream.pro":[181],"almezoryae.com":[106],"androidadult.com":[111,113,129,130,201],"anime4up.*":[22],"animelatinohd.com":[195],"animenexus.in":[59],"anytimesbook.com":[237],"aplus.my.id":[62],"aqua2ch.net":[267,268,269,270,271,272],"arbweb.info":[101],"atalantini.online":[221],"aucfree.com":[267,268,269,270,271,272],"audiofanzine.com":[93],"babesxworld.com":[20,32,37],"biqle.*":[26,27],"boobsradar.com":[193,202,203],"brainly.*":[166,167],"brandbrief.co.kr":[273,274],"bravoerotica.com":[17],"bravoerotica.net":[55,102],"bysejikuar.com":[22,169,176],"c.newsnow.co.uk":[224,225],"c.newsnow.com":[224,225],"camwhorestv.*":[22,32,69,80,223],"cdn.tiesraides.lv":[194],"celeb.gate.cc":[91],"centerfabril.com.br":[285],"chatgpt.com":[229],"cima4u.forum":[197],"cinemaxxl.de":[45],"client.pylexnodes.net":[147],"coin-profits.xyz":[104],"collegehdsex.com":[37],"convertcase.net":[267,268,269,270,271,272,275],"coolporno.net":[103],"crotpedia.net":[97],"dailymaverick.co.za":[112],"damitv.live":[233,234],"damndelicious.net":[206],"ddlvalley.*":[18,66],"ddlvalley.me":[11],"deezer.com":[116,117],"desi.upn.bio":[92],"dicariguru.com":[62],"dictionnaire-medical.net":[57],"diendancauduong.com":[124,125,126,127],"disneyfashionista.com":[9],"ditjesendatjes.nl":[217],"dlstreams.*":[96,198],"doods.to":[22,247,248,249,250,251],"download.yasir252.com":[213,214],"e-monsite.com":[71],"embed.wcostream.com":[200,252],"empire-anime.*":[89,134,135,136,137,138,139,140,141],"empire-anime.com":[89,134,135,136,138,139],"envato-downloader.com":[115],"eodev.com":[166],"eptrail.com":[282],"eurogamer.de":[14],"eurogamer.es":[14],"eurogamer.it":[14],"eurogamer.net":[14,15],"eurogamer.pt":[14],"expressnews.com":[179,280],"fastpeoplesearch.com":[222],"fcportables.com":[173,174,284],"feet9.com":[50],"flixhouse.com":[205],"flixrave.me":[211],"fluvore.com":[11],"flvto.com.co":[22],"flygbussarna.se":[261],"footyhunter.lol":[95],"freebnbcoin.com":[132],"freepdf-books.com":[51],"frkn64modding.com":[68],"gamehub.cam":[169,196],"gamerxyt.com":[114,191],"gamingbeasts.com":[119],"gaypornhot.com":[65,155,210],"gaypornwave.com":[23,31,75],"girlsreport.net":[267,268,269,270,271,272],"givemesport.com":[60,190],"gocards.com":[105],"golobos.com":[105],"gomcpanthers.com":[105],"goto.com.np":[20,72],"gozags.com":[105],"grubstreet.com":[19],"gseagles.com":[105],"hackerranksolution.in":[153],"hamptonpirates.com":[105],"hdfriday.*":[20],"hdfull.*":[39,47,94],"hentai-moon.com":[88],"hentai.tv":[145],"hentaipaw.com":[142],"hi0ti780.fun":[22,156],"hometownstation.com":[267,268,269,270,271,272],"hotdreamsxxx.com":[83],"hulkshare.com":[70],"hwbusters.com":[150],"ibelieve.com":[146],"icutlink.com":[20,34,78,79],"imas-cg.net":[267,268,269,270,271,272],"itv.com":[22],"iwcp.co.uk":[13],"j7p.jp":[267,268,269,270,271,272],"jacquieetmichel.net":[90,109,110],"javhd.today":[22],"javplayers.com":[22],"jawapos.com":[267,268,269,270,271,272],"jisaka.com":[267,268,269,270,271,272],"joinusonline.net":[285],"jutarnji.hr":[267,268,269,270,271,272],"karanapk.com":[76],"kawarthanow.com":[152],"kicker.de":[7,259],"kidan-m.com":[267,268,269,270,271,272],"kinoz.*":[11,35,40],"kstatefootball.net":[105],"kstatefootball.org":[105],"kyoteibiyori.com":[267,268,269,270,271,272],"landian.news":[279],"lewdcorner.com":[108],"lewdgames.to":[204],"liberation.fr":[266],"liddread.com":[128],"links-url.*":[21],"livingathome.de":[10],"lucagrassetti.com":[121],"luxuretv.com":[41,42,43],"m.4khd.com":[144],"m.youtube.com":[0,1,2,3,4,5,6,242],"macserial.com":[18],"marinetraffic.live":[149],"mastaklomods.com":[73],"mediamarkt.be":[67],"mediamarkt.de":[283],"megawarez.org":[58],"mejortorrent.*":[11],"milliyet.com.tr":[9,98,99],"mimaletadepeliculas.*":[52],"mitaku.net":[44,97,183],"mlb.com":[231],"mlbstream.tv":[26],"mobalytics.gg":[281],"mockuphunts.com":[122],"morningjournal.com":[282],"mp3fy.com":[57],"mp3guild.*":[18],"multporn.net":[37],"music.youtube.com":[0,1,2,3,4,5,6],"myegy.*":[82],"mymotherlode.com":[13],"nakedgirlsroom.com":[48],"namiko.net":[185],"nammakalvi.com":[123],"newstimes.com":[280],"nextgov.com":[182],"nft-media.net":[133],"ntvs.cx":[22,232],"nuhuskies.com":[105],"oaaxpgp3.xyz":[22,156],"onloop.pro":[30],"openchat-review.me":[253,254],"originalindianporn.com":[86,87],"oui.sncf":[266],"overtake.gg":[180],"oxfordmail.co.uk":[13],"oxxfile.*":[226,227],"pandafreegames.*":[81],"pandasnovel.com":[120],"paradiseislandcam.com":[85],"paramountplus.com":[158],"pasteboard.co":[256],"pelismkvhd.com":[219],"pienovels.com":[192],"planetrugby.com":[228,230],"player.bestrapeporn.com":[22],"player.vidplus.pro":[186],"player4me.vip":[22],"playertv.net":[122],"porn.com":[22,38],"porn00.org":[22],"porncomics.me":[20],"pornfay.*":[22],"pornharlot.net":[212],"pornproxy.app":[16,22],"pornproxy.art":[16,22],"portnassauwebcam.com":[85],"pourcesoir.in":[61],"printedelectronicsnow.com":[77],"proplanta.de":[100],"prostoporno.*":[17],"pythonjobshq.com":[255],"quinnipiacbobcats.com":[105],"remotejobzone.online":[8],"ridvanmau.com":[62],"rollstroll.com":[152],"ruyashoujo.com":[143],"sabornutritivo.com":[60],"safefileku.com":[59,215],"scmp.com":[25,216],"seeklogo.com":[184],"serviceemmc.com":[118],"sex-empire.org":[22],"sharedrive.*":[22],"sommerporno.com":[103],"sport.elwatannews.com":[286],"sportalkorea.com":[267,268,269,270,271,272],"spotsaver.net":[22],"sterkinekor.com":[265],"streamup.ws":[207,208,209],"streetinsider.com":[276],"suamusica.com.br":[262,263,264],"svetatnazdraveto.bg":[25,60,188],"tamilyogi.*":[29],"tasteandtellblog.com":[56],"technofino.in":[60],"teenextrem.com":[86,87],"telepisodes.org":[33],"teleriumtv.*":[22],"tennis.stream":[189],"theargus.co.uk":[13],"theinventory.com":[257],"themehospital.co.uk":[177],"themw.com":[105],"thesimsresource.com":[63,64],"thesun.ie":[235],"tierlists.com":[260],"tieulam.info":[236],"torrentdownloads.*":[11,168],"treasl.com":[178],"tribunnews.com":[74],"tv.onefootball.com":[218],"tv.youtube.com":[0,1,2,3,5,6],"twn.hu":[267,268,269,270,271,272],"upstream.to":[20,107],"veedi.com":[84],"verizon.com":[258],"vidd.se":[36],"vidello.net":[22,131],"vidplus.pro":[187],"vidsrc.*":[12,22,28,40,54,157],"vidsrc.click":[175],"ville-ideale.fr":[159],"vip-box.app":[151],"visionias.net":[53],"visnalize.com":[60],"vxetable.cn":[148],"watchanimesub.net":[49],"watchgameofthrones.*":[40],"watchonlyfoolsandhorses.com":[22],"wcostream.*":[22,24,199],"webdesigndev.com":[22],"weights.com":[8],"whoreshub.com":[154],"wsucougars.com":[105],"wvv-fmovies.com":[22],"www.youtube.com":[0,1,2,3,5,6,238,239,240,241,242,243,244,245,246],"xhamster12.*":[160,161,162,163,164,165],"xhwebsite.com":[160,161,162,163,164,165],"xmorex.com":[220],"xxxmovies.*":[86,87],"ygosu.com":[267,268,269,270,271,272],"youtube.com":[6],"yt-downloaderz.com":[60],"zdnet.com":[276,277,278]};
  const EXCEPT = {"youtube.com":[12,22,169]};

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
