// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["prevent-fetch","adsbygoogle"],
    ["noeval"],
    ["abort-on-property-read","__eiPb"],
    ["prevent-addEventListener","","adb"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["nowebrtc"],
    ["abort-on-property-read","LieDetector"],
    ["abort-on-property-write","Fingerprint2"],
    ["prevent-xhr","doubleclick"],
    ["abort-on-property-read","open"],
    ["prevent-addEventListener","load","onload"],
    ["remove-node-text","script","fundingChoicesCalled"],
    ["abort-on-property-read","exoNoExternalUI38djdkjDDJsio96"],
    ["prevent-window-open"],
    ["nofab"],
    ["abort-current-script","$","window.open"],
    ["abort-on-property-write","adcashMacros"],
    ["prevent-xhr","googlesyndication"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["abort-on-property-read","Adcash"],
    ["prevent-addEventListener","","_0x"],
    ["abort-on-property-read","ExoLoader"],
    ["abort-on-property-read","loadTool"],
    ["abort-on-property-write","cticodes"],
    ["abort-on-property-write","imgadbpops"],
    ["abort-current-script","document.getElementById","document.write"],
    ["nano-setTimeout-booster","redirect","4000"],
    ["set-constant","blurred","false"],
    ["abort-on-property-read","decodeURI"],
    ["set-constant","page_params.holiday_promo","true"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["abort-on-property-read","adBlockDetected"],
    ["abort-on-property-read","AaDetector"],
    ["popads-dummy"],
    ["abort-on-property-read","btoa"],
    ["abort-on-property-write","AdBlockDetectorWorkaround"],
    ["abort-current-script","document.createElement","script"],
    ["set-constant","flashvars.adv_pre_vast"],
    ["prevent-addEventListener","getexoloader"],
    ["set-constant","globalThis","null"],
    ["abort-on-property-read","NREUM"],
    ["set-constant","adblock","false"],
    ["abort-current-script","document.createElement","l.parentNode.insertBefore(s"],
    ["abort-on-property-read","ExoLoader.addZone"],
    ["nano-setInterval-booster","clearInterval"],
    ["abort-on-property-read","CustomEvent"],
    ["abort-on-property-write","smrtSP"],
    ["prevent-addEventListener","load","2000"],
    ["abort-current-script","btoa","BOOTLOADER_LOADED"],
    ["abort-on-property-read","proxyLocation"],
    ["prevent-addEventListener","load","nextFunction"],
    ["abort-on-property-write","smrtSB"],
    ["set-constant","adBlockEnabled","false"],
    ["prevent-window-open","_blank"],
    ["prevent-fetch","googlesyndication"],
    ["abort-current-script","document.getElementById","adblock"],
    ["abort-current-script","JSON.parse","atob"],
    ["abort-on-property-read","mm"],
    ["abort-on-property-read","_sp_"],
    ["prevent-fetch","method:HEAD"],
    ["prevent-addEventListener","","0x"],
    ["abort-on-property-read","popAdsClickCount"],
    ["nano-setInterval-booster","","","0"],
    ["prevent-setTimeout","redirectPage"],
    ["set-constant","btoa","null"],
    ["abort-on-property-read","Aloader.serve"],
    ["prevent-addEventListener","load","url"],
    ["abort-current-script","$","open"],
    ["abort-on-property-read","adbackDebug"],
    ["abort-on-property-read","BetterJsPop"],
    ["abort-on-property-read","encodeURIComponent"],
    ["prevent-setTimeout","adblock"],
    ["abort-current-script","eval","replace"],
    ["remove-node-text","script","adsbygoogle"],
    ["abort-current-script","setTimeout","runInIframe"],
    ["abort-on-property-write","deployads"],
    ["set-constant","VMG.Components.Adblock","false"],
    ["abort-current-script","document.getElementById","blocker_div"],
    ["prevent-fetch","damoh.ani-stream.com"],
    ["prevent-setTimeout","innerHTML"],
    ["prevent-addEventListener","load","autoRecov"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["abort-on-property-write","spot"],
    ["nano-setTimeout-booster","","","0.02"],
    ["prevent-window-open","!/download\\/|link/"],
    ["abort-on-property-write","hidekeep"],
    ["abort-current-script","document.cookie","setOCookie"],
    ["abort-current-script","document.getElementById","adblockinfo"],
    ["abort-on-property-read","aclib"],
    ["abort-on-property-write","downloadJSAtOnload"],
    ["abort-current-script","Date","='\\x"],
    ["abort-current-script","document.head.appendChild","='\\x"],
    ["set-constant","pr_okvalida","true"],
    ["set-constant","flashvars.popunder_url","undefined"],
    ["abort-on-property-write","mobilePop"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["abort-on-property-read","b2a"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["remove-node-text","script","adblock"],
    ["abort-current-script","Math","'0x"],
    ["set-constant","go_popup","{}"],
    ["abort-current-script","document.onclick","popunder"],
    ["prevent-xhr","adsbygoogle"],
    ["prevent-addEventListener","","show"],
    ["abort-current-script","document.querySelectorAll","adConfig"],
    ["abort-current-script","addEventListener","google_ad_client"],
    ["prevent-addEventListener","load","antiblock"],
    ["set-constant","fake_ad","true"],
    ["prevent-setTimeout","blur"],
    ["prevent-addEventListener","","btoa"],
    ["set-constant","sgpbCanRunAds","true"],
    ["nano-setInterval-booster","time","","0.02"],
    ["prevent-fetch","/freychang|passback|popunder|tag|banquetunarmedgrater/"],
    ["set-cookie","visits","1"],
    ["prevent-setTimeout","myTestAd"],
    ["prevent-setTimeout","Ads"],
    ["prevent-setTimeout","offsetHeight"],
    ["prevent-setTimeout","open"],
    ["prevent-setTimeout","(!0)"],
    ["remove-node-text","script","popMagic"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["prevent-addEventListener","load","htmls"],
    ["prevent-fetch","doubleclick"],
    ["prevent-setTimeout","getComputedStyle"],
    ["remove-node-text","script","await fetch"],
    ["set-constant","googleAd","true"],
    ["prevent-setTimeout","/adblocker|alert/"],
    ["remove-node-text","#text","\u3010\u5e83\u544a\u3011"],
    ["remove-attr","href","a[href*=\"torrentico.top/sim/go.php\"]"],
    ["remove-node-text","script","ai_adb"],
    ["prevent-setTimeout","detect"],
    ["set-constant","S_Popup","10"],
    ["abort-current-script","document.querySelector","adblock"],
    ["prevent-window-open","","1"],
    ["abort-on-stack-trace","decodeURIComponent","autoptimize"],
    ["abort-on-property-read","doSecondPop"],
    ["remove-node-text","script","/charAt|XMLHttpRequest/"],
    ["set-constant","displayInterstitialAdConfig","false"],
    ["replace-node-text","P","/\\.[^.]+(1Password password manager|download 1Password)[^.]+/"],
    ["nano-setInterval-booster","countDown"],
    ["prevent-fetch","googletagmanager"],
    ["abort-on-stack-trace","setTimeout","ads"],
    ["remove-node-text","script","ad-block-activated"],
    ["abort-current-script","$","googleAdUrl"],
    ["replace-node-text","script","clickCount === numberOfAdsBeforeCopy","numberOfAdsBeforeCopy >= clickCount"],
    ["prevent-setTimeout","/Detect|adblock|style\\.display|\\.call\\(null\\)/"],
    ["abort-current-script","Math","localStorage['\\x"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["prevent-setTimeout","readyWait"],
    ["json-prune","ssai_manifest ad_manifest playback_info.ad_info qvt.playback_info.ad_info"],
    ["set-constant","adList","[]"],
    ["prevent-setTimeout","detectAdBlocker"],
    ["prevent-window-open","!koyso."],
    ["prevent-addEventListener","click","localStorage"],
    ["set-constant","consentGiven","true"],
    ["remove-node-text","script","popundersPerIP"],
    ["json-prune","data.searchClassifiedFeed.searchResultView.0.searchResultItemsV2.edges.[-].node.item.content.creative.clickThroughEvent.adsTrackingMetadata.metadata.adRequestId"],
    ["json-prune","data.me.personalizedFeed.feedItems.[-].promo.creative.clickThroughUrl.adsTrackingMetadata.metadata.adRequestId"],
    ["json-prune","data.me.rhrFeed.feedItems.[-].promo.creative.clickThroughUrl.adsTrackingMetadata.metadata.sponsor"],
    ["prevent-setTimeout","BN_CAMPAIGNS"],
    ["remove-node-text","script","adblocker"],
    ["set-constant","amodule.data","emptyArr"],
    ["remove-node-text","h2","/creeperhost/i"],
    ["set-constant","HTMLScriptElement.prototype.onerror","undefined"],
    ["remove-node-text","script","mdpDeblocker"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["remove-node-text","script","HTMLAllCollection"],
    ["set-cookie","aalset","1"],
    ["remove-node-text","script","/_0x|brave|onerror/"],
    ["set-constant","BJSShowUnder","{}"],
    ["set-constant","BJSShowUnder.bindTo","noopFunc"],
    ["set-constant","BJSShowUnder.add","noopFunc"],
    ["remove-node-text","script","/key in document|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],
    ["abort-on-property-write","lifeOnwer"],
    ["prevent-setTimeout","adblock","2000"],
    ["trusted-set-cookie","lastClicked","9999999999999"],
    ["remove-node-text","script","/adblock|Cuba|noadb|popundersPerIP/i"],
    ["abort-current-script","fetch","adb"],
    ["abort-current-script","document.createElement","fuckAdBlock"],
    ["remove-node-text","script","/adsBlocked|\"popundersPerIP\"/"],
    ["replace-node-text","script","/function _.*JSON.*}}/gms","function checkName(){const a = document.querySelector(\".monsters .button_wrapper .button\");const b = document.querySelector(\"#nick\");const c = \"/?from_land=1&nick=\";a.addEventListener(\"click\", function () {document.location.href = c + b.value;}); } checkName();"],
    ["remove-node-text","script","/delete window|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],
    ["remove-node-text","script","/isAdBlockActive|WebAssembly/"],
    ["prevent-window-open","/^ [-\\d]/"],
    ["prevent-addEventListener","DOMContentLoaded","Visibility"],
    ["prevent-setTimeout","Visibility"],
    ["set-constant","window.__CONFIGURATION__.adInsertion.enabled","false"],
    ["set-constant","window.__CONFIGURATION__.features.enableAdBlockerDetection","false"],
    ["remove-node-text","script","detectAdBlock"],
    ["prevent-setTimeout","sub"],
    ["abort-on-property-write","checkForAdBlocker"],
    ["prevent-window-open",".php"],
    ["prevent-addEventListener","DOMContentLoaded","setInterval"],
    ["replace-node-text","script","/self.+ads.+;/"],
    ["json-prune-xhr-response","ad_slot_recs","","propsToMatch","/doc-page/recommenders"],
    ["remove-node-text","script","/popunder/i"],
    ["remove-node-text","script","offsetHeight"],
    ["remove-node-text","script",".offsetLeft"],
    ["set-constant","Yii2App.playbackTimeout","0"],
    ["abort-current-script","document.querySelectorAll",".ad-slot"],
    ["replace-node-text","script",":{content:","no:{content:"],
    ["prevent-addEventListener","scroll","()&&"],
    ["set-constant","Object.prototype.adBlockerPop","undefined"],
    ["set-constant","admiral","undefined"],
    ["abort-on-property-read","puOverlay"],
    ["remove-node-text","script","/aoAdBlockDetected/i"],
    ["remove-node-text","script",".onerror"],
    ["abort-current-script","setTimeout","/_0x|window\\.open/"],
    ["set-constant","Object.prototype.special","true"],
    ["prevent-fetch","tag.min.js"],
    ["prevent-setTimeout",".showModal"],
    ["prevent-setTimeout","/getComputedStyle|offsetHeight/"],
    ["prevent-fetch","ads-prebid"],
    ["remove-node-text","script","shown_at"],
    ["set-session-storage-item","1024teradl:fetch-click-count","1"],
    ["prevent-addEventListener","error","/^function\\([a-z]\\)\\{[a-z]\\([a-z]\\)\\}$|!1/"],
    ["remove-node-text","script","/bait|com\\.android\\.chrome/"],
    ["replace-node-text","script","/\\bwindow.dataLayer =/","{let c=()=>self.KalturaPlayer?.setup&&self.invokeVideoPlayer?.call?self.invokeVideoPlayer(self.adTagUrlValue||''):setTimeout(c,150);setTimeout(c,150)}window.dataLayer ="],
    ["abort-current-script","Math.random","parseInt(localStorage['\\x"],
    ["prevent-fetch","-load.com/script/","length:101"],
    ["prevent-setTimeout",")](this,...","3000-6000"],
    ["set-constant","navigator.userActivation.isActive","false"],
    ["abort-current-script","atob","/__|aHR/"],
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
    ["replace-node-text","script","adsEnabled:true","adsEnabled:false"],
    ["set-constant","_satellite","{}"],
    ["set-constant","_satellite.track","noopFunc"],
    ["set-constant","yieldlove_cmd","{}"],
    ["set-constant","yieldlove_cmd.push","noopFunc"],
    ["prevent-addEventListener","load","dataset.ready","elements","script[src^=\"https://www.googletagmanager.com/gtag/js?id=\"]"],
    ["set-constant","Object.prototype.componentInScreen","noopFunc"],
    ["prevent-xhr","method:POST url:/logImpressions"],
    ["set-constant","rwt","noopFunc"],
    ["set-attr","c-wiz[data-p] [data-query] a[target=\"_blank\"][role=\"link\"]","rlhc","1"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["noeval-if","/07c225f3\\.online|content-loader\\.com|css-load\\.com|html-load\\.com/"],
    ["remove-node-text","script","KCgpPT57bGV0IGU"],
    ["href-sanitizer","a[href^=\"https://drivevideo.xyz/link?link=http\"]","?link"],
    ["href-sanitizer","a[href^=\"https://colab.research.google.com/corgiredirector?site=http\"]","?site"],
    ["href-sanitizer","a[href^=\"https://shop-links.co/link/?\"][href*=\"&url=http\"]","?url"],
    ["href-sanitizer","a[href^=\"https://redirect.viglink.com/?\"][href*=\"ourl=http\"]","?ourl"],
    ["href-sanitizer","body a[href*=\"awin1.com/\"][href*=\".php?\"][href*=\"ued=http\"]","?ued"],
    ["href-sanitizer","body a[href*=\"awin1.com/\"][href*=\".php?\"][href*=\"p=http\"]","?p"],
    ["href-sanitizer","body a[href^=\"/link.php?url=http\"]","?url"],
    ["set-cookie","bitmovin_analytics_uuid","OK"],
    ["remove-cookie","kt_ips"],
    ["remove-cookie","/_shopify_(y|sa_)/","when","scroll keydown"],
    ["remove-cookie","ajs_anonymous_id","when","scroll keydown"],
    ["remove-cookie","/incap_|s_fid/","when","scroll keydown"],
    ["set-local-storage-item","/sales-ninja|snj/","$remove$"],
    ["remove-cookie","/articlesRead|previousPage/"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["set-constant","send_gravity_event","noopFunc"],
    ["set-constant","send_recommendation_event","noopFunc"],
    ["abort-current-script","WebSocket","event.data"],
  ];
  const HOSTS = {"1024teradl.com":[221],"123moviesfree.*":[13],"188.166.182.72":[13],"1stream.eu":[13],"2fb9tsgn.fun":[13,147],"abstream.to":[13,183,184],"adffdafdsafds.sbs":[89,179],"aii.sh":[5,13,27,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293],"ainonline.com":[103],"androjungle.com":[121],"ani-stream.com":[78],"anihatsu.com":[305,306,307,308,309,310],"aopathletics.org":[98],"area51.porn":[30],"atomixhq.*":[16,85],"autoscout24.*":[146],"bagi.co.in":[137],"bchtechnologies.com":[99],"benzinpreis.de":[71,161],"blogmado.com":[112],"boredbat.com":[97],"brandstofprijzen.info":[107],"breitbart.com":[166],"brunettedeepthroat.com":[96],"butterpolish.com":[72],"buzzfeed.com":[305,306,307,308,309,310],"calbears.com":[98],"cameronaggies.com":[98],"casteloforte.com.br":[330],"cinehd.app":[59,124],"cinepiroca.com":[142],"clickorlando.com":[320],"colab.research.google.com":[314],"corneey.com":[39,40],"cosmonova-broadcast.tv":[168],"crunchyscan.st":[213],"csst.at":[206],"cuevana.is":[13],"daddylive1.*":[162],"depedlps.*":[10,70],"desifuckonline.com":[81,82],"djamix.net":[54],"djmaza.my":[13],"dlupload.com":[13],"docs.google.com":[302],"dogdrip.net":[226,227,305,306,307,308,309,310,319],"donbalon.com":[305,306,307,308,309,310],"doodle.com":[4],"dorkly.com":[48],"drrtyr.mx":[3],"dryscalpgone.com":[48],"eatcells.com":[187],"economictimes.com":[305,306,307,308,309,310],"edmontonjournal.com":[294],"edumailfree.com":[0],"electrek.co":[11],"ettv.*":[13,32],"examword.com":[118],"f4jav.xyz":[53],"fastcompany.com":[170],"fetishburg.com":[30],"filmcdn.top":[13],"filmeonline2018.net":[13],"financialpost.com":[294],"flatai.org":[99],"flix-wave.lol":[19,117],"fm.sekkaku.net":[128],"forgepattern.net":[56,89],"friv.com":[191,192],"fu-4u3omzw0.nl":[190,225],"gameshop4u.com":[175],"gcinee.com":[203],"gdfile.org":[13],"gleaks.pro":[185],"gobearcats.com":[98],"gochyu.com":[67],"golfchannel.com":[52],"gostanford.com":[98],"hacoos.com":[125],"hardgif.com":[15,198],"haveibeenpwned.com":[139],"hentaisexuality.com":[81,82],"hktvmall.com":[301],"homebooster.de":[77],"homexxx.vip":[195],"hotgameplus.com":[90],"hqbang.com":[38],"huskers.com":[98],"icy-veins.com":[68],"imgsen.*":[45],"imgtaxi.com":[21,22,23,24,25,26],"innateblogger.com":[73],"insidekstatesports.com":[98],"insidekstatesports.info":[98],"insidekstatesports.net":[98],"insidekstatesports.org":[98],"insidermonkey.com":[100],"javaguides.net":[10],"jornadaperfecta.com":[143],"jsugamecocksports.com":[98],"jyoseisama.com":[305,306,307,308,309,310],"kiddyshort.com":[27,106,122],"kijyomatome-ch.com":[305,306,307,308,309,310],"kijyomatome.com":[305,306,307,308,309,310],"kimcilonlyofc.com":[13,171],"kinox.*":[28],"kissmaturestube.com":[1,65],"kitimama-matome.net":[305,306,307,308,309,310],"kordramass.com":[102],"koyso.*":[159,160],"kuyhaa.me":[199],"laopiniondemalaga.es":[93,196],"leaderpost.com":[294],"linkshorts.*":[9,27],"listentotaxman.com":[305,306,307,308,309,310],"lnk.lt":[0,222],"lnk.news":[61,62,63],"lookmovie.*":[31,57,205],"lookmovie2.*":[202],"lookmovie2.to":[205],"lopers.com":[98],"m.viptube.com":[95],"mangakakalot.gg":[13],"mangatrend.org":[220],"mathsstudio.com":[54],"matomeblade.com":[305,306,307,308,309,310],"mejortorrents1.*":[5],"mejortorrentt.*":[5],"mercerbears.com":[98],"metacritic.com":[295],"meteoetradar.com":[8],"mexa.*":[13,88],"mindmotion93y8.shop":[140],"miro.com":[323],"mixloads.com":[32,47],"mlive.com":[4],"modrinth.com":[169],"mommybunch.com":[2],"motorgraph.com":[311,312],"moviekhhd.biz":[200],"namemc.com":[74,75],"newpelis.*":[13,46,51,60,64,66],"newsammo.com":[0,217],"newsmax.com":[108],"nextdoor.com":[163,164,165],"niketalk.com":[305,306,307,308,309,310],"nimegami.id":[34],"nohost.one":[13,173],"nto.pl":[104],"nudebabes.sexy":[12,43],"nutraingredients-asia.com":[138],"nuviatoon.com":[216],"nydailynews.com":[327],"oceanof-games.com":[9],"odkrywamyzakryte.com":[14],"oke.io":[7,9,27],"onlineweb.tools":[167],"op.gg":[180,181],"ozlosleep.com":[322],"paketmu.com":[54],"pandadevelopment.net":[0],"parents.at":[35],"paste-drop.com":[53,144,145],"paylaterin.com":[135],"pcwelt.de":[49,80],"pelisgratis.*":[51],"phois.pro":[13],"piratebayz.*":[6],"plattformj.ch":[215],"playmate.to":[218],"pleasuregirl.net":[12,22,43],"popcornstream.*":[109,110],"porhubvideo.com":[42,72,115],"porntb.com":[30],"portstmaartenwebcam.com":[79],"poweredbycovermore.com":[296,297],"premierfantasytools.com":[197],"presentation-ppt.com":[50],"pricearchive.org":[174],"problogbooster.com":[86],"produktion.de":[41],"proverbmeaning.com":[133],"proxyorb.com":[300],"putlockertv.*":[13],"raenonx.cc":[116,305,306,307,308,309,310],"ranker.com":[2,131,208,209,210],"readcomicsonline.lol":[124],"rebajagratis.com":[186],"relevantmagazine.com":[305,306,307,308,309,310],"rojadirectaenvivo.pl":[19],"scenexe2.io":[54],"screenrant.com":[54,172],"scribd.com":[201],"selfstudybrain.com":[54],"sempreupdate.com.br":[118],"senda.pl":[141],"sex-torrent.net":[129],"sexyscope.net":[157],"sfmcompile.club":[105],"shemale6.com":[321],"shmapp.ca":[121],"shrink-service.it":[9],"sky.pro":[325],"smartkhabrinews.com":[113,114],"smartworld.it":[17],"smcgaels.com":[98],"smutr.com":[33,37,94],"socks24.org":[10],"solitairehut.com":[305,306,307,308,309,310],"soundpark.*":[36,67],"southplattesentinel.com":[327],"spankbang.*":[13,176,177,178,328,329],"speedtest.net":[58],"spontacts.com":[158],"sportanalytic.com":[305,306,307,308,309,310],"sports-arena.space":[71],"sportsrec.com":[305,306,307,308,309,310],"sportstohfa.online":[89,188],"stre4mplay.*":[13,211],"streami.su":[207],"streampiay.*":[13],"streamvid.dev":[13,214],"streamvid.net":[13,84,99,126],"sumax43.autos":[182],"swissotel.com":[324],"tabootube.to":[120],"techhelpbd.com":[127],"teensark.com":[30],"teknoasian.com":[13,228,229],"testlanguages.com":[111],"thaiav.org":[195],"theherta.com":[170,219],"therichest.com":[54,172],"tmail.sys64738.at":[54],"torrent9.*":[20],"traductionjeux.com":[55],"tribuna.com":[119],"troyrecord.com":[327],"truyentranhfull.net":[130],"ultrateenporn.com":[30],"urlgalleries.net":[32,87],"vault76.info":[305,306,307,308,309,310],"vertigis.com":[212],"vidapi.xyz":[134],"vidquickly.com":[44],"vintagesexpass.com":[1,65],"viptube.com":[13],"voyeurpornsex.com":[81,82],"vtbe.net":[13],"waaw1.*":[69,136],"watch.sling.com":[156],"watchx.top":[54,132],"webcamera.pl":[204],"westword.com":[76],"whatismyip.com":[298,299],"wheatbellyblog.com":[2,91,92],"wikwiki.cv":[13],"windowslite.net":[27,101],"wizistreamz.xyz":[162],"wowtv.de":[193,194],"www.google.*":[303,304],"xda-developers.com":[54,172,315,316,317,318,326],"xhamster10.*":[148,149,150,151,152,153],"xmalay1.net":[189],"xrares.com":[18],"xtapes.me":[12,13,313],"xxxdan.com":[83],"xxxrip.net":[129],"you-porn.com":[29],"ystream.id":[13,154,155],"yupflix.com":[223],"yupflix.org":[223],"zeebiz.com":[224],"zenkaj.com":[53],"zerioncc.pl":[123],"zeroto60times.com":[2],"zimabdko.com":[5,9]};
  const EXCEPT = {"google.com":[13,89,154,179],"lookmovie.studio":[205]};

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
