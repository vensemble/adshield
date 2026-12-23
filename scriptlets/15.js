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
    ["set-constant","nsShowMaxCount","0"],
    ["prevent-fetch","toiads"],
    ["set-constant","objVc.interstitial_web"],
    ["prevent-setInterval","adb"],
    ["abort-on-property-read","__eiPb"],
    ["prevent-addEventListener","","adb"],
    ["prevent-setTimeout","adb"],
    ["prevent-setTimeout","show"],
    ["abort-on-property-read","SmartAdServerASMI"],
    ["replace-node-text","script","\"adBlockWallEnabled\":true","\"adBlockWallEnabled\":false"],
    ["nano-setTimeout-booster","","10000"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["nowebrtc"],
    ["abort-current-script","$","_sp_._networkListenerData"],
    ["abort-on-property-read","ExoLoader.serve"],
    ["prevent-xhr","doubleclick"],
    ["abort-on-property-read","open"],
    ["abort-on-property-read","exoNoExternalUI38djdkjDDJsio96"],
    ["prevent-window-open"],
    ["abort-on-stack-trace","String.prototype.charCodeAt","ai_"],
    ["abort-on-property-write","adcashMacros"],
    ["prevent-xhr","googlesyndication"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["abort-on-property-read","Adcash"],
    ["abort-current-script","addEventListener","displayMessage"],
    ["remove-attr","onclick"],
    ["nano-setInterval-booster"],
    ["set-constant","blurred","false"],
    ["abort-on-property-read","decodeURI"],
    ["abort-on-property-read","exoOpts"],
    ["abort-on-property-read","doOpen"],
    ["set-constant","page_params.holiday_promo","true"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["abort-on-property-read","adBlockDetected"],
    ["nano-setTimeout-booster"],
    ["abort-on-property-read","AaDetector"],
    ["popads-dummy"],
    ["set-constant","blockAdBlock","true"],
    ["prevent-setTimeout","disableDeveloper"],
    ["abort-on-property-read","hasAdBlock"],
    ["prevent-addEventListener","","pop"],
    ["set-constant","Object.prototype.AdOverlay","noopFunc"],
    ["set-constant","tkn_popunder","null"],
    ["abort-on-stack-trace","document.querySelector","detect"],
    ["set-constant","adblock","false"],
    ["prevent-setTimeout","checkPub","6000"],
    ["set-constant","isAdBlockActive","false"],
    ["nano-setInterval-booster","clearInterval"],
    ["abort-on-property-read","exoJsPop101"],
    ["abort-current-script","addEventListener","-0x"],
    ["set-constant","xRds","true"],
    ["set-constant","cRAds","false"],
    ["abort-on-property-read","__Y"],
    ["abort-current-script","btoa","BOOTLOADER_LOADED"],
    ["prevent-addEventListener","load","nextFunction"],
    ["abort-current-script","document.getElementsByTagName","onclick"],
    ["prevent-window-open","_blank"],
    ["prevent-fetch","googlesyndication"],
    ["abort-on-property-write","adBlockDetected"],
    ["abort-on-property-read","SmartWallSDK"],
    ["abort-current-script","document.getElementById","adblock"],
    ["abort-on-property-read","mm"],
    ["prevent-fetch","method:HEAD"],
    ["abort-current-script","document.getElementById","try"],
    ["prevent-xhr","/adnxs.com|onetag-sys.com|teads.tv|google-analytics.com|rubiconproject.com|casalemedia.com/"],
    ["set-constant","sp_ad","true"],
    ["abort-on-property-read","app_vars.force_disable_adblock"],
    ["abort-current-script","document.getElementById","testadblock"],
    ["set-constant","UhasAB","false"],
    ["set-constant","CnnXt.Event.fire","noopFunc"],
    ["abort-current-script","eval","replace"],
    ["set-constant","VMG.Components.Adblock","false"],
    ["abort-current-script","document.getElementById","blocker_div"],
    ["prevent-fetch","ads"],
    ["abort-current-script","$","adblock"],
    ["prevent-setTimeout","innerHTML"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["nano-setTimeout-booster","tick"],
    ["abort-on-property-write","spot"],
    ["set-constant","isal","true"],
    ["abort-current-script","document.addEventListener","click"],
    ["abort-current-script","document.getElementById","overlay"],
    ["abort-current-script","setInterval","location"],
    ["abort-on-property-read","popad"],
    ["prevent-window-open","!za.gl","0"],
    ["set-constant","document.hidden","true"],
    ["nano-setInterval-booster","seconds"],
    ["abort-on-property-read","my_pop"],
    ["abort-current-script","document.oncontextmenu"],
    ["abort-current-script","document.onmousedown"],
    ["prevent-setTimeout","bait","1"],
    ["abort-current-script","I833"],
    ["abort-on-property-read","TID"],
    ["prevent-window-open","!/download\\/|link/"],
    ["abort-current-script","jQuery","popunder"],
    ["prevent-setTimeout","/adblock/i"],
    ["prevent-setTimeout","null"],
    ["abort-on-property-write","mfbDetect"],
    ["abort-current-script","document.addEventListener","nextFunction"],
    ["remove-attr","href","#clickfakeplayer"],
    ["prevent-setInterval","visibility","1000"],
    ["abort-on-property-read","aclib"],
    ["set-constant","show_dfp_preroll","false"],
    ["set-constant","show_youtube_preroll","false"],
    ["abort-on-property-read","pageParams.dispAds"],
    ["prevent-addEventListener","scroll","_0x"],
    ["abort-on-property-write","ai_adb_overlay"],
    ["noeval-if","ads"],
    ["abort-current-script","Date","='\\x"],
    ["abort-current-script","document.head.appendChild","='\\x"],
    ["abort-on-property-write","popup_ads"],
    ["abort-current-script","Math.random","zonefile"],
    ["prevent-fetch","adsafeprotected"],
    ["abort-current-script","adver"],
    ["set-constant","prerollMain","undefined"],
    ["prevent-addEventListener","/^(click|mousedown|mousemove|touchstart|touchend|touchmove)/","system.popunder"],
    ["set-constant","Fingerprint2","true"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["prevent-addEventListener","","checkTarget"],
    ["nano-setInterval-booster","","*","0"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["abort-current-script","$","MutationObserver"],
    ["abort-on-property-read","LIDetector"],
    ["remove-node-text","script","ProbeError"],
    ["prevent-addEventListener","DOMContentLoaded","btoa"],
    ["abort-current-script","document.createElement","adblock"],
    ["set-constant","fabActive","false"],
    ["abort-current-script","$","onload"],
    ["prevent-xhr","adsbygoogle"],
    ["prevent-addEventListener","","show"],
    ["prevent-addEventListener","","ads"],
    ["abort-on-property-read","mdpDeBlocker"],
    ["prevent-setInterval","adsbygoogle"],
    ["prevent-setTimeout","bADBlock"],
    ["abort-current-script","$","zendplace"],
    ["prevent-addEventListener","mouseover","event.triggered"],
    ["prevent-addEventListener","blur","console.log"],
    ["abort-current-script","jQuery","modal"],
    ["abort-on-stack-trace","Element.prototype.matches","litespeed"],
    ["prevent-setTimeout","offsetHeight"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["abort-on-stack-trace","document.getElementsByTagName","adsBlocked"],
    ["prevent-setTimeout","getComputedStyle"],
    ["set-constant","DHAntiAdBlocker","true"],
    ["remove-node-text","script","AdBlock"],
    ["abort-current-script","String.fromCharCode","fetch"],
    ["remove-node-text","script","deblocker"],
    ["remove-node-text","#text","\u30b9\u30dd\u30f3\u30b5\u30fc\u30c9\u30ea\u30f3\u30af"],
    ["replace-node-text","script","/devtoolsDetector\\.launch\\(\\)\\;/"],
    ["set-constant","google.ima.settings.setDisableFlashAds","noopFunc"],
    ["remove-node-text","script","ai_adb"],
    ["href-sanitizer","a[href^=\"https://www.adtival.network/\"][href*=\"&url=\"]","?url"],
    ["remove-node-text","script","is_antiblock_refresh"],
    ["set-constant","S_Popup","10"],
    ["set-constant","rabLimit","-1"],
    ["prevent-fetch","method:GET"],
    ["prevent-setTimeout","google"],
    ["prevent-addEventListener","DOMContentLoaded","location.replace"],
    ["remove-node-text","script","egoTab"],
    ["remove-node-text","script","onerror"],
    ["prevent-addEventListener","/adblock/i"],
    ["prevent-setInterval","daadb"],
    ["prevent-setTimeout","adblocker"],
    ["abort-on-property-write","checkAdsStatus"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["replace-node-text","script","var debounceTimer;","window.addEventListener(\"load\",()=>{document.querySelector('#players div[id]:has(> a > div[class^=\"close_reklama\"])')?.click?.()});var debounceTimer;","sedCount","1"],
    ["json-prune","adtagparameter","enabled"],
    ["abort-current-script","Math","/window\\['(?:\\\\x[0-9a-f]{2}){2}/"],
    ["abort-current-script","JSON.parse","showTrkURL"],
    ["noeval-if","/popunder/i"],
    ["trusted-set-cookie","adTakeOver","seen"],
    ["abort-current-script","jQuery","this"],
    ["remove-node-text","script","mega-enlace.com/ext.php?o="],
    ["replace-node-text","script","window._taboola =","(()=>{const e={apply:(e,o,l)=>o.closest(\"body > video[src^=\\\"blob:\\\"]\")===o?Promise.resolve(!0):Reflect.apply(e,o,l)};HTMLVideoElement.prototype.play=new Proxy(HTMLVideoElement.prototype.play,e)})();window._taboola ="],
    ["set-cookie","dummy","1","","reload","1"],
    ["remove-attr","onclick","[onclick=\"goToURL();\"]","complete"],
    ["prevent-addEventListener","click","overlay"],
    ["set-constant","HTMLScriptElement.prototype.onerror","undefined"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["remove-attr","onclick","button[onclick*=\"open\"]"],
    ["prevent-addEventListener","click","clicksCount"],
    ["prevent-addEventListener","DOMContentLoaded","length"],
    ["set-constant","Element.prototype.closest","falseFunc"],
    ["replace-node-text","script","window.dataLayer =","(()=>{const time=parseInt(document.querySelector(\"meta[http-equiv=\\\"refresh\\\"]\").content.split(\";\")[0])*1000+1000;setTimeout(()=>{document.body.innerHTML=document.body.innerHTML},time)})();window.dataLayer =","sedCount","1"],
    ["remove-node-text","script","/h=decodeURIComponent|popundersPerIP|window\\.open|\\.createElement/"],
    ["set-constant","NativeAd","noopFunc"],
    ["abort-on-property-read","app_advert"],
    ["abort-current-script","document.createElement","jsc.mgid.com"],
    ["abort-current-script","document.write","insertAd"],
    ["remove-node-text","script","/delete window|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],
    ["prevent-window-open","!/^\\/|_self|alexsports|nativesurge/"],
    ["json-prune","*","rot_url"],
    ["json-prune","*","pop_type"],
    ["abort-current-script","document.createElement","pop_tag"],
    ["abort-on-property-read","ConsoleBan"],
    ["abort-on-property-read","disableDevtool"],
    ["abort-on-property-read","ondevtoolopen"],
    ["abort-on-property-read","onkeydown"],
    ["abort-on-property-read","window.location.href"],
    ["abort-on-property-read","window.history.back"],
    ["set-constant","DisableDevtool","undefined"],
    ["prevent-window-open","/^ [-\\d]/"],
    ["abort-on-stack-trace","Math.floor","_insertDirectAdLink"],
    ["remove-node-text","script","destroyContent"],
    ["remove-node-text","script","detectAdBlock"],
    ["set-constant","__aab_init","true"],
    ["set-constant","show_videoad_limited","noopFunc"],
    ["set-constant","__NATIVEADS_CANARY__","true"],
    ["remove-node-text","script","/const ads/i"],
    ["prevent-setTimeout","TNCMS.DMP"],
    ["remove-node-text","script","/pirate/i"],
    ["remove-node-text","script","offsetHeight"],
    ["remove-node-text","script",".offsetHeight"],
    ["remove-node-text","script","function(error)"],
    ["prevent-addEventListener","click","!adShown"],
    ["replace-node-text","script","startPreroll();"],
    ["remove-node-text","script","adScripts"],
    ["remove-node-text","script","/_0x|'innerHTML'/"],
    ["trusted-set-local-storage-item","dvt_p_ts","[$now$]"],
    ["set-session-storage-item","kw_ad_shown","5"],
    ["set-session-storage-item","kw_ad_clicks","2"],
    ["trusted-set-session-storage-item","kw_ad_last","$now$"],
    ["json-prune-fetch-response","playerHeadScriptSnippets","","propsToMatch","/api/config"],
    ["prevent-addEventListener","","triggerPopunder"],
    ["remove-node-text","script","protectedDomains"],
    ["set-constant","checkJuicyPopBlocked","noopFunc"],
    ["prevent-fetch","adsbygoogle","","","throttle","40"],
    ["replace-node-text","script","\"popup_enabled\":1","\"popup_enabled\":0"],
    ["json-prune-fetch-response","endpoint.watchEndpoint.unserializedPrefetchData.playerResponse.playerAds endpoint.watchEndpoint.unserializedPrefetchData.playerResponse.adPlacements endpoint.watchEndpoint.unserializedPrefetchData.playerResponse.adSlots","","propsToMatch","/resolve_url?"],
    ["abort-current-script","Math.random","parseInt(localStorage['\\x"],
    ["set-constant","adBlockDetected","undefined"],
    ["prevent-setTimeout","/offsetHeight|loaded/"],
    ["prevent-setTimeout","/unknown|BLOCKED/i"],
    ["trusted-suppress-native-method","Element.prototype.attachShadow","/^/","abort","!/challenges\\.cloudflare\\.com|hcaptcha|recaptcha/"],
    ["trusted-suppress-native-method","Node.prototype.appendChild","/HTMLIFrameElement/","abort","/^(?![\\s\\S]*challenges\\.cloudflare\\.com)[\\s\\S]*\\/script\\.min\\.js/"],
    ["trusted-suppress-native-method","Node.prototype.insertBefore","/HTMLIFrameElement/","abort","/^(?![\\s\\S]*challenges\\.cloudflare\\.com)[\\s\\S]*\\/script\\.min\\.js/"],
    ["trusted-suppress-native-method","Node.prototype.replaceChild","/HTMLIFrameElement/","abort","/^(?![\\s\\S]*challenges\\.cloudflare\\.com)[\\s\\S]*\\/script\\.min\\.js/"],
    ["trusted-suppress-native-method","Element.prototype.append","/HTMLIFrameElement/","abort","/^(?![\\s\\S]*challenges\\.cloudflare\\.com)[\\s\\S]*\\/script\\.min\\.js/"],
    ["trusted-suppress-native-method","Element.prototype.prepend","/HTMLIFrameElement/","abort","/^(?![\\s\\S]*challenges\\.cloudflare\\.com)[\\s\\S]*\\/script\\.min\\.js/"],
    ["trusted-suppress-native-method","Element.prototype.after","/HTMLIFrameElement/","abort","/^(?![\\s\\S]*challenges\\.cloudflare\\.com)[\\s\\S]*\\/script\\.min\\.js/"],
    ["trusted-suppress-native-method","Element.prototype.before","/HTMLIFrameElement/","abort","/^(?![\\s\\S]*challenges\\.cloudflare\\.com)[\\s\\S]*\\/script\\.min\\.js/"],
    ["trusted-suppress-native-method","Element.prototype.replaceWith","/HTMLIFrameElement/","abort","/^(?![\\s\\S]*challenges\\.cloudflare\\.com)[\\s\\S]*\\/script\\.min\\.js/"],
    ["trusted-suppress-native-method","Element.prototype.insertAdjacentElement","/^/|/HTMLIFrameElement/","abort","/^(?![\\s\\S]*challenges\\.cloudflare\\.com)[\\s\\S]*\\/script\\.min\\.js/"],
    ["trusted-suppress-native-method","Navigator.prototype.sendBeacon","/\\/i\\/[0-9a-f]{8}\\/[0-9a-f]{10}|\\/api\\/v1\\/|[?&]ver=[0-9a-z]{6}\\.[0-9a-f]{8}/","prevent"],
    ["prevent-fetch","/\\/i\\/[0-9a-f]{8}\\/[0-9a-f]{10}|\\/api\\/v1\\/|[?&]ver=[0-9a-z]{6}\\.[0-9a-f]{8}/"],
    ["trusted-suppress-native-method","URL.createObjectURL","/^/","abort"],
    ["trusted-suppress-native-method","Element.prototype.setHTMLUnsafe","/^/","abort"],
    ["trusted-suppress-native-method","Document.parseHTMLUnsafe","/^/","abort"],
    ["trusted-prevent-dom-bypass","Node.prototype.appendChild","Element.prototype.attachShadow"],
    ["trusted-prevent-dom-bypass","Node.prototype.appendChild","Element.prototype.setHTMLUnsafe"],
    ["trusted-prevent-dom-bypass","Node.prototype.appendChild","Document.parseHTMLUnsafe"],
    ["trusted-prevent-dom-bypass","Node.prototype.appendChild","Node.prototype.appendChild Element.prototype.prepend Element.prototype.append Node.prototype.insertBefore Element.prototype.after Element.prototype.before Function.prototype.toString fetch Object.getOwnPropertyDescriptor Object.prototype.hasOwnProperty Array.isArray Element.prototype.attachShadow"],
    ["trusted-prevent-dom-bypass","Node.prototype.insertBefore","Node.prototype.appendChild Element.prototype.prepend Element.prototype.append Node.prototype.insertBefore Element.prototype.after Element.prototype.before Function.prototype.toString fetch Object.getOwnPropertyDescriptor Object.prototype.hasOwnProperty Array.isArray Element.prototype.attachShadow"],
    ["trusted-prevent-dom-bypass","Element.prototype.append","Node.prototype.appendChild Element.prototype.prepend Element.prototype.append Node.prototype.insertBefore Element.prototype.after Element.prototype.before Function.prototype.toString fetch Object.getOwnPropertyDescriptor Object.prototype.hasOwnProperty Array.isArray Element.prototype.attachShadow"],
    ["trusted-prevent-dom-bypass","Element.prototype.prepend","Node.prototype.appendChild Element.prototype.prepend Element.prototype.append Node.prototype.insertBefore Element.prototype.after Element.prototype.before Function.prototype.toString fetch Object.getOwnPropertyDescriptor Object.prototype.hasOwnProperty Array.isArray Element.prototype.attachShadow"],
    ["trusted-prevent-dom-bypass","Element.prototype.after","Node.prototype.appendChild Element.prototype.prepend Element.prototype.append Node.prototype.insertBefore Element.prototype.after Element.prototype.before Function.prototype.toString fetch Object.getOwnPropertyDescriptor Object.prototype.hasOwnProperty Array.isArray Element.prototype.attachShadow"],
    ["trusted-prevent-dom-bypass","Element.prototype.before","Node.prototype.appendChild Element.prototype.prepend Element.prototype.append Node.prototype.insertBefore Element.prototype.after Element.prototype.before Function.prototype.toString fetch Object.getOwnPropertyDescriptor Object.prototype.hasOwnProperty Array.isArray Element.prototype.attachShadow"],
    ["trusted-suppress-native-method","Element.prototype.setAttribute","/^[Ss][Rr][Cc][Dd][Oo][Cc]$/","abort"],
    ["trusted-suppress-native-method","Node.prototype.appendChild","/^ov$/","abort"],
    ["trusted-suppress-native-method","Node.prototype.insertBefore","/^ov$/","abort"],
    ["trusted-suppress-native-method","Node.prototype.replaceChild","/^ov$/","abort"],
    ["trusted-suppress-native-method","Element.prototype.append","/^ov$/","abort"],
    ["trusted-suppress-native-method","Element.prototype.prepend","/^ov$/","abort"],
    ["trusted-suppress-native-method","Element.prototype.after","/^ov$/","abort"],
    ["trusted-suppress-native-method","Element.prototype.before","/^ov$/","abort"],
    ["trusted-suppress-native-method","Element.prototype.replaceWith","/^ov$/","abort"],
    ["trusted-suppress-native-method","Element.prototype.insertAdjacentElement","/^/|/^ov$/","abort"],
    ["trusted-suppress-native-method","HTMLDialogElement.prototype.showModal","undefined","abort"],
    ["trusted-suppress-native-method","HTMLElement.prototype.showPopover","undefined","abort"],
    ["trusted-suppress-native-method","HTMLElement.prototype.togglePopover","/^/","abort"],
    ["abort-on-stack-trace","Object.prototype.stage","/./"],
    ["trusted-suppress-native-method","Document.prototype.adoptNode","/^/","abort"],
    ["trusted-suppress-native-method","Document.prototype.write","/[Ss][Hh][Aa][Dd][Oo][Ww][Rr][Oo][Oo][Tt]/","abort"],
    ["trusted-suppress-native-method","Document.prototype.writeln","/[Ss][Hh][Aa][Dd][Oo][Ww][Rr][Oo][Oo][Tt]/","abort"],
    ["trusted-prevent-dom-bypass","Node.prototype.appendChild","Document.prototype.write Document.prototype.writeln Document.prototype.adoptNode"],
    ["trusted-prevent-dom-bypass","Node.prototype.insertBefore","Document.prototype.write Document.prototype.writeln Document.prototype.adoptNode Element.prototype.attachShadow"],
    ["trusted-prevent-dom-bypass","Node.prototype.replaceChild","Document.prototype.write Document.prototype.writeln Document.prototype.adoptNode Element.prototype.attachShadow"],
    ["trusted-prevent-dom-bypass","Element.prototype.replaceWith","Document.prototype.write Document.prototype.writeln Document.prototype.adoptNode Element.prototype.attachShadow"],
    ["trusted-prevent-dom-bypass","Element.prototype.replaceChildren","Document.prototype.write Document.prototype.writeln Document.prototype.adoptNode Element.prototype.attachShadow"],
    ["trusted-suppress-native-method","Object.create","null","abort","/^stackDepth:\\d+(?:\\t [^\\t]*(?:injectedScript|inlineScript)[^\\t]*)*\\t (?:[^\\t .]*[<\\/] )?https?:\\/\\/[^\\t ]+\\/script\\.min\\.js[^\\t]*(?:\\t [^\\t]*\\/script\\.min\\.js[^\\t]*)*$/"],
    ["trusted-suppress-native-method","Object.setPrototypeOf","|null","abort","/^stackDepth:\\d+(?:\\t [^\\t]*(?:injectedScript|inlineScript)[^\\t]*)*\\t (?:[^\\t .]*[<\\/] )?https?:\\/\\/[^\\t ]+\\/script\\.min\\.js[^\\t]*(?:\\t [^\\t]*\\/script\\.min\\.js[^\\t]*)*$/"],
    ["trusted-suppress-native-method","Reflect.setPrototypeOf","|null","abort","/^stackDepth:\\d+(?:\\t [^\\t]*(?:injectedScript|inlineScript)[^\\t]*)*\\t (?:[^\\t .]*[<\\/] )?https?:\\/\\/[^\\t ]+\\/script\\.min\\.js[^\\t]*(?:\\t [^\\t]*\\/script\\.min\\.js[^\\t]*)*$/"],
    ["trusted-suppress-native-method","Document.prototype.write","|/[Ss][Hh][Aa][Dd][Oo][Ww][Rr][Oo][Oo][Tt]/","abort"],
    ["trusted-suppress-native-method","Document.prototype.writeln","|/[Ss][Hh][Aa][Dd][Oo][Ww][Rr][Oo][Oo][Tt]/","abort"],
    ["trusted-suppress-native-method","Document.prototype.write","/<[Tt][Ee][Mm][Pp][Ll][Aa][Tt][Ee]\\s*$/","abort"],
    ["trusted-suppress-native-method","Document.prototype.createElement","/^\\w+-/","abort"],
    ["trusted-suppress-native-method","Document.prototype.createElementNS","|/^\\w+-/","abort"],
    ["trusted-prevent-dom-bypass","Node.prototype.appendChild","Document.prototype.createElement"],
    ["trusted-prevent-dom-bypass","Node.prototype.appendChild","Document.prototype.createElementNS"],
    ["trusted-suppress-native-method","CSSStyleSheet.prototype.replaceSync","/^/","abort"],
    ["trusted-prevent-dom-bypass","Node.prototype.appendChild","CSSStyleSheet.prototype.replaceSync"],
    ["trusted-suppress-native-method","CSSStyleSheet.prototype.replace","/^/","abort"],
    ["trusted-suppress-native-method","CSSStyleSheet.prototype.insertRule","/^/","abort"],
    ["trusted-suppress-native-method","CSSStyleSheet.prototype.addRule","/^/","abort"],
    ["trusted-suppress-native-method","CSSGroupingRule.prototype.insertRule","/^/","abort"],
    ["abort-on-property-write","document.adoptedStyleSheets"],
    ["trusted-suppress-native-method","CustomElementRegistry.prototype.define","/^/","abort","/\\/script\\.min\\.js/"],
    ["set-constant","Object.prototype.adService.initialize","noopFunc"],
    ["set-constant","_aps","{}"],
    ["set-constant","DD_RUM.addTiming","noopFunc"],
    ["abort-on-property-read","JadIds"],
    ["set-constant","_gsq","{}"],
    ["set-constant","_gsq.push","noopFunc"],
    ["set-constant","_gsDevice"],
    ["set-constant","s","{}"],
    ["set-constant","s.tl","noopFunc"],
    ["set-constant","appInfo.snowplow.trackSelfDescribingEvent","noopFunc"],
    ["remove-node-text","script","/join\\(\\'\\'\\)/"],
    ["remove-node-text","script","api.dataunlocker.com"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["remove-node-text","script","error-report.com"],
    ["prevent-setTimeout","error-report.com"],
    ["href-sanitizer","a[href^=\"https://click.linksynergy.com/\"][href*=\"link?id=\"][href*=\"&murl=http\"]","?murl"],
    ["href-sanitizer","a[href^=\"/vp/player/to/?u=http\"], a[href^=\"/vp/download/goto/?u=http\"]","?u"],
    ["href-sanitizer","a[href^=\"https://drivevideo.xyz/link?link=http\"]","?link"],
    ["href-sanitizer","a[href*=\".justwatch.com/a?\"][href*=\"&r=http\"]","?r"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"u=http\"]:is([href*=\".com/c/\"],[href*=\".io/c/\"],[href*=\".net/c/\"],[href*=\"?subId1=\"],[href^=\"https://affportal.bhphoto.com/dl/redventures/?\"])","?u"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"url=http\"]:is([href^=\"https://cc.\"][href*=\".com/v1/otc/\"],[href^=\"https://go.skimresources.com\"],[href^=\"https://go.redirectingat.com\"],[href^=\"https://invol.co/aff_m?\"],[href^=\"https://shop-links.co/link\"],[href^=\"https://track.effiliation.com/servlet/effi.redir?\"],[href^=\"https://atmedia.link/product?url=http\"],[href^=\"https://track.flexlinks\"],[href^=\"https://www.\"][href*=\".com/t/\"],[href*=\".prsm1.com/r?\"],[href*=\".com/click-\"],[href*=\".net/click-\"],a[href*=\".com/t/t?a=\"],[href*=\".com/a.ashx?\"],a[href*=\".dk/t/t?a=\"])","?url"],
    ["href-sanitizer","body a[href*=\"awin1.com/\"][href*=\".php?\"][href*=\"ued=http\"]","?ued"],
    ["href-sanitizer","body a[href*=\"awin1.com/\"][href*=\".php?\"][href*=\"p=http\"]","?p"],
    ["href-sanitizer","body a[href*=\".com/r.cfm?\"][href*=\"urllink=http\"]","?urllink"],
    ["remove-cookie","realm.cookiesAndJavascript"],
    ["remove-cookie","_boundless_tracking_id"],
    ["remove-cookie","/LithiumVisitor|ValueSurveyVisitorCount|VISITOR_BEACON/"],
    ["remove-cookie","kt_ips"],
    ["remove-cookie","dvid","when","scroll keydown"],
    ["set-local-storage-item","marketingCloudVisitorID","$remove$"],
    ["set-local-storage-item","PERSONAL_FLIGHT_emperiaResponse","$remove$"],
    ["remove-cookie","kim-tracker-uid"],
    ["remove-cookie","/swym-|yotpo_/","when","scroll keydown"],
    ["set-local-storage-item","/^boostSD/","$remove$"],
    ["remove-cookie","/^_pk_id./","when","scroll keydown"],
    ["set-local-storage-item","_gal1","$remove$"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["prevent-fetch","method:POST body:/pageview|engagement/"],
    ["remove-node-text","script","/\\\\x|0X|0x|void function/"],
    ["remove-node-text","script","randomUUID"],
    ["abort-current-script","WebSocket","event.data"],
  ];
  const HOSTS = {"007stockchat.com":[169],"1xfaucet.com":[220],"academiadelmotor.es":[65],"acapellas4u.co.uk":[98],"acefile.co":[118],"adria.gg":[316],"adrissa.com.co":[350],"adultdvdparadise.com":[24,25,327],"agar.live":[214],"aikatu.jp":[317,318,319,320,321,322,324],"allevertakstream.space":[109,197,198],"allindiabullion.com":[224],"allkpop.com":[87],"allotech-dz.com":[77],"alternet.org":[104],"androidecuatoriano.xyz":[171],"animefreak.to":[28],"animeyubi.com":[25],"aniwixi.xyz":[231],"aofsoru.com":[31],"app-sorteos.com":[167],"arcadeprehacks.com":[119],"asiaflix.net":[210],"ayobelajarbareng.com":[127],"babaktv.com":[25,158],"barstoolsports.com":[181,182],"beautypageants.indiatimes.com":[113],"bemyhole.com":[166],"betaseries.com":[13],"bharian.com.my":[66],"bild.de":[15,16],"bombuj.*":[80,173],"boundhub.com":[193],"boundless.com":[335],"buildtheearth.net":[344],"camchickscaps.com":[114],"camseek.tv":[35],"chaos2ch.com":[317,318,319,320,321,322],"cheatography.com":[170],"cheatsquad.gg":[54,108,147],"chefkoch.de":[18],"cizitensports.com":[349],"clapway.com":[169],"coinlyhub.com":[23,34,73,94,124],"collegefootballplayoff.com":[128],"community.fortinet.com":[336],"compilationtube.xyz":[125],"dailymotion.com":[215],"deepswapnude.com":[125],"digimanie.cz":[162],"digital-thread.com":[317,318,319,320,321,322],"dr-farfar.com":[25,138,139],"drivelinks.me":[96,97],"ecacsports.com":[128],"echodnia.eu":[137],"economictimes.indiatimes.com":[9,10],"economist.co.kr":[317,318,319,320,321,322],"educationbluesky.com":[64],"enlacito.com":[234],"epson.com.cn":[309,310,311],"erogames.to":[233],"f2movies.*":[42],"faz.net":[20],"fc-lc.com":[106],"filecatchers.com":[158,348],"filecrate.store":[222],"fileditchfiles.me":[219,347],"filepress.*":[144],"files.cx":[42],"files.im":[29,85],"fileszero.com":[211],"filmex.to":[69],"filmy4wap.co.in":[25,191,192],"filmy4wap.uno":[25],"filmydown.*":[25],"financialjuice.com":[145],"finfang.*":[25,175,176,177],"fiuxy2.co":[180],"flashingjungle.com":[39,123],"fortmorgantimes.com":[346],"freeltc.online":[115],"freezehost.pro":[220],"freiepresse.de":[75],"fuck55.net":[326],"gadgets.es":[53,151],"gala.com":[345],"gala.de":[18],"gala.fr":[18,22,52,60,307],"game-repack.site":[25],"gaypornmasters.com":[26],"germanvibes.org":[148],"girlmms.com":[25],"globalrph.com":[45,317,318,319,320,321,322],"goanimes.vip":[172],"gocreighton.com":[128],"gol245.online":[25],"golf-live.at":[317,318,319,320,321,322],"googlvideo.com":[25,68],"governing.com":[178],"greekfun.net":[63,199,200],"hdporn.net":[36,37],"hentaipornpics.net":[142,143],"hindimearticles.net":[25],"homestratosphere.com":[11,116,117],"honyaku-channel.net":[317,318,319,320,321,322],"hotovs.com":[38],"hotscope.tv":[25],"howtogeek.com":[64,186],"id.condenast.com":[314],"idoitmyself.xyz":[156],"imagenpic.com":[126],"imgtag.co.kr":[140],"imgviu.*":[25,56],"indojavstream.com":[63,201],"indopanas.cyou":[25,223],"insidehook.com":[325,329,330,331,332,333],"jav.sb":[196],"jisakuhibi.jp":[155],"joziporn.com":[148],"kagane.*":[25,226],"kawaii-anime.com":[63,150,227,228,229],"kazefuri.net":[159],"kcra.com":[157],"khsm.io":[108],"kimbino.bg":[341],"kimbino.ro":[341],"knowyourphrase.com":[11,116,117],"kurierlubelski.pl":[137],"l8e8.com":[209,237],"letterboxd.com":[328],"ligainsider.de":[129,130,131,240],"litecoin.host":[136],"livenewschat.eu":[317,318,319,320,321,322],"livestreams.*":[63],"lnbzi.com":[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304],"lrtrojans.com":[128],"magicseaweed.com":[11],"mahfda.com":[213],"mahjongchest.com":[317,318,319,320,321,322],"makemytrip.com":[338,339,340],"manysex.com":[160],"mega1080p.*":[132],"metabomb.net":[18],"mfw09.org":[25],"mgeko.cc":[216],"miaminewtimes.com":[78],"mmsbee.*":[146],"mmsmasala27.com":[221],"moin.de":[317,318,319,320,321,322],"motscroises.fr":[317,318,319,320,321,322],"moviesapi.club":[25,64,95,161],"moviesmod.*":[25],"mrt.com":[334],"msuspartans.com":[128],"muragon.com":[317,318,319,320,321,322],"mycoolmoviez.*":[19],"myfreeblack.com":[105],"myfxbook.com":[103],"negumo.com":[134],"newhome.de":[79],"newsweekjapan.jp":[317,318,319,320,321,322],"nextorrent.*":[32,102],"nysainfo.pl":[139],"oceanbreezenyc.org":[128],"oii.la":[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304],"ojogos.com.br":[72],"oneupload.to":[58],"ontariofarmer.com":[305],"optimum.net":[312,313],"otomoto.pl":[63],"palermotoday.it":[141],"pctnew.*":[27,42,99,100,101],"pelis28.*":[25,107],"pelisplus2.*":[62],"pkbiosfix.com":[14,152],"pornclassic.tube":[121,122],"porndig.com":[48,49],"pornhd.com":[21,25,43,46,47],"pornyfap.com":[39],"portcanaveralwebcam.com":[82],"protopage.com":[112],"redecanais.*":[202,203,204,205,206,207,208],"resplace.com":[179],"reviewjournal.com":[76],"roleplayer.me":[317,318,319,320,321,322],"savegame.pro":[149],"segops.madisonspecs.com":[315],"sensacine.com":[308],"seoschmiede.at":[218],"seselah.com":[65],"severeporn.com":[337],"sexu.tv":[326],"sexynakeds.com":[42],"sfile.mobi":[33],"shoebacca.com":[342,343],"shutupandtakemyyen.com":[331,332],"singletrackworld.com":[167],"sms-receive.net":[81],"solarmovie.*":[25,42],"solarmovie.id":[42],"spiele.bild.de":[17],"sportlemon.*":[35],"sportsnest.co":[30],"streamwish.*":[57,58,59],"swdw.net":[136],"swiftuploads.com":[25,153,187,188,189,190],"tbib.org":[39],"tdtnews.com":[217],"techmyntra.net":[41],"techperiod.com":[44],"teczpert.com":[148],"tekken8combo.kagewebsite.com":[64],"teksnologi.com":[154],"tennis365.com":[225],"tf1.fr":[120],"theandroidpro.com":[40],"thecelticblog.com":[60],"thedailybeast.com":[306],"thepiratebay10.org":[86],"timesofindia.indiatimes.com":[7,8,12,13],"tiroalpaloes.net":[61],"todaytvseries1.com":[232],"tokuzl.net":[63,183,184],"topsport.bg":[69,163,164,165],"trrs.pro":[25],"ttsfree.com":[67],"tubereader.me":[103,168],"turkishaudiocenter.com":[14],"tvchoicemagazine.co.uk":[135],"tvtropes.org":[185,239,323],"u26bekrb.fun":[238],"uicflames.com":[128],"uiporn.com":[39],"undeniable.info":[74],"uporno.xxx":[39],"vancouversun.com":[305],"vegamovies3.org":[25],"ver-pelis.*":[25,29],"videocdnal24.xyz":[25],"videos.porndig.com":[50],"vidload.net":[42],"vidload.online":[235],"vidneo.cc":[230],"vidsrc-embed.ru":[25,30],"viz.com":[110,111],"vsd.fr":[52],"vttpi.com":[133],"warmteensex.com":[83,84],"watchcartoonsonline.*":[195],"websitesball.com":[64],"windroid777.com":[212],"winfuture.de":[174,317,318,319,320,321,322],"woffordterriers.com":[128],"worldfree4u.*":[25],"wpsimplehacks.com":[14],"www.youtube-nocookie.com":[236],"xanimeporn.com":[25],"xxxonlinefree.com":[29,55],"xxxscenes.net":[24,25,327],"yacht.de":[185],"youmath.it":[13,70,71],"young-pussy.com":[21],"youtube-nocookie.com":[0,1,2,3,4,5,6],"ythd.org":[30],"za.gl":[88,89,90,91,92,93],"zinkmovies.in":[194],"zokaj.net":[63],"zrozz.com":[51]};
  const EXCEPT = {"youtube-nocookie.com":[25]};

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
