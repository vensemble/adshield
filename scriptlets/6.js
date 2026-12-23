// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["prevent-fetch","adsbygoogle"],
    ["noeval"],
    ["abort-on-property-read","__eiPb"],
    ["prevent-setTimeout","adb"],
    ["prevent-setTimeout","show"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["abort-on-property-write","SZAdBlockDetection"],
    ["set-constant","_sp_.config","undefined"],
    ["nowebrtc"],
    ["abort-on-property-write","_sp_"],
    ["abort-on-property-read","_sp_.mms.startMsg"],
    ["abort-on-property-read","ExoLoader.serve"],
    ["abort-on-property-write","Fingerprint2"],
    ["prevent-xhr","doubleclick"],
    ["abort-on-property-read","stop"],
    ["abort-on-property-read","open"],
    ["prevent-addEventListener","load","onload"],
    ["abort-current-script","setTimeout","admc"],
    ["remove-node-text","script","fundingChoicesCalled"],
    ["abort-on-property-read","exoNoExternalUI38djdkjDDJsio96"],
    ["prevent-window-open"],
    ["nofab"],
    ["abort-on-property-write","adcashMacros"],
    ["prevent-xhr","googlesyndication"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["abort-on-property-read","Date.prototype.toUTCString"],
    ["abort-on-property-read","Adcash"],
    ["prevent-addEventListener","","_0x"],
    ["abort-on-property-write","Adcash"],
    ["abort-on-property-read","showAds"],
    ["abort-on-property-read","ExoLoader"],
    ["abort-on-property-read","loadTool"],
    ["nano-setInterval-booster"],
    ["set-constant","blurred","false"],
    ["abort-current-script","onload","open"],
    ["abort-on-property-read","prPuShown"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["popads.net"],
    ["abort-on-property-read","AaDetector"],
    ["remove-node-text","script","window.open"],
    ["abort-current-script","$","serve"],
    ["abort-current-script","Math","XMLHttpRequest"],
    ["set-constant","console.clear","trueFunc"],
    ["abort-on-property-read","popns"],
    ["set-constant","adblock","false"],
    ["abort-on-property-read","popTimes"],
    ["abort-current-script","document.getElementById","undefined"],
    ["abort-on-property-read","exoJsPop101"],
    ["abort-on-property-write","smrtSP"],
    ["prevent-setTimeout","nextFunction","250"],
    ["prevent-addEventListener","load","2000"],
    ["abort-current-script","ab1","ab2"],
    ["prevent-setTimeout","addEventListener","0"],
    ["set-constant","console.clear","noopFunc"],
    ["abort-on-property-write","smrtSB"],
    ["prevent-window-open","_blank"],
    ["prevent-fetch","googlesyndication"],
    ["prevent-setTimeout","innerText","2000"],
    ["prevent-xhr","/doubleclick|googlesyndication/"],
    ["prevent-fetch","method:HEAD"],
    ["prevent-addEventListener","","0x"],
    ["abort-on-property-read","popunderSetup"],
    ["prevent-addEventListener","DOMContentLoaded","preventExit"],
    ["set-constant","btoa","null"],
    ["abort-on-property-read","Aloader.serve"],
    ["abort-on-property-read","app_vars.force_disable_adblock"],
    ["prevent-addEventListener","load","url"],
    ["prevent-setTimeout","_0x"],
    ["prevent-setTimeout","n.trigger","1"],
    ["set-constant","CnnXt.Event.fire","noopFunc"],
    ["abort-on-property-read","BetterJsPop"],
    ["abort-current-script","eval","replace"],
    ["prevent-setTimeout","adb","0"],
    ["abort-on-property-read","_pop"],
    ["abort-on-property-read","console.log"],
    ["set-constant","hasPoped","true"],
    ["abort-on-property-read","NativeAd"],
    ["prevent-setTimeout","()","1000"],
    ["prevent-setTimeout","window.open"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["abort-current-script","String.prototype.charCodeAt","tabunder"],
    ["set-constant","flashvars.popunder_url"],
    ["abort-on-property-read","XMLHttpRequest"],
    ["abort-current-script","document.oncontextmenu"],
    ["abort-on-property-read","aclib"],
    ["set-constant","jsUnda","noopFunc"],
    ["set-constant","AlobaidiDetectAdBlock","true"],
    ["noeval-if","ads"],
    ["abort-on-property-read","fuckAdBlock"],
    ["abort-on-property-read","adsBlocked"],
    ["remove-attr","oncontextmenu"],
    ["abort-current-script","document.getElementById","adsrefresh"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["prevent-setTimeout","nextFunction"],
    ["prevent-setInterval","adblocker"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["abort-current-script","$","setTimeout"],
    ["abort-current-script","$","ads"],
    ["replace-node-text","script","/'globalConfig':.*?\",\\s};var exportz/s","};var exportz"],
    ["set-constant","weltConfig.switches.videoAdBlockBlocker","false"],
    ["replace-node-text","script","/if \\([a-z0-9]{10} === [a-z0-9]{10}/","if(true"],
    ["prevent-xhr","adsbygoogle"],
    ["prevent-addEventListener","","show"],
    ["abort-current-script","addEventListener","google_ad_client"],
    ["abort-current-script","$","blocker"],
    ["abort-current-script","jQuery","click"],
    ["nano-setInterval-booster","count"],
    ["prevent-setTimeout","keepChecking"],
    ["abort-current-script","document.onkeypress"],
    ["remove-node-text","script","/ConsoleBan|alert|AdBlocker/"],
    ["prevent-setTimeout","click"],
    ["abort-on-stack-trace","document.createElement","notify"],
    ["nano-setInterval-booster","counter"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["remove-node-text","style","body:is(:not(.ownlist))"],
    ["json-prune","stream.insertion.adSession stream.insertion.points stream.insertion stream.sources.*.insertion pods.0.ads"],
    ["json-prune","ads.metadata ads.document ads.dxc ads.live ads.vod"],
    ["set-constant","feature_flags.interstitial_ads_flag","false"],
    ["set-constant","feature_flags.interstitials_every_four_slides","false"],
    ["prevent-fetch","doubleclick"],
    ["prevent-setTimeout","detectImgLoad"],
    ["abort-current-script","document.getElementById","fakeElement"],
    ["prevent-addEventListener","click","open"],
    ["prevent-addEventListener","DOMContentLoaded","adlinkfly_url"],
    ["prevent-setTimeout","chkADB"],
    ["prevent-fetch","dai_iframe"],
    ["remove-node-text","script","popunder"],
    ["prevent-fetch","ima3_dai"],
    ["json-prune-fetch-response","imasdk","","propsToMatch","topaz."],
    ["set-constant","isAdBlockerActive","noopFunc"],
    ["remove-node-text","script","AdBlockEnabled"],
    ["abort-current-script","document.createElement","sliding"],
    ["remove-attr","onclick","a[onclick]"],
    ["remove-node-text","script","onerror"],
    ["noeval-if","AdBlocker"],
    ["set-constant","displayInterstitialAdConfig","false"],
    ["abort-current-script","$","noConflict"],
    ["abort-on-property-read","preroll_helper.advs"],
    ["abort-on-property-read","runad"],
    ["prevent-addEventListener","load","google-analytics"],
    ["abort-on-stack-trace","setTimeout","ads"],
    ["abort-on-property-read","atob"],
    ["replace-node-text","script","buton.setAttribute","location.href=urldes;buton.setAttribute"],
    ["prevent-setTimeout","EzoIvent"],
    ["prevent-fetch","/doubleclick|googlesyndication|vlitag/","length:10","{\"type\": \"cors\"}"],
    ["prevent-addEventListener","DOMContentLoaded","overlays"],
    ["abort-current-script","checkAdsBlocked"],
    ["abort-current-script","document.addEventListener","/google_ad_client/"],
    ["abort-current-script","Math","localStorage['\\x"],
    ["prevent-addEventListener","click","document.createElement"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["abort-current-script","$","onclick"],
    ["prevent-setTimeout","readyWait"],
    ["remove-node-text","script","location"],
    ["set-cookie","aawsmackeroo0","1"],
    ["abort-current-script","navigator","FingerprintJS"],
    ["abort-current-script","document.createElement","break;case"],
    ["remove-node-text","script",";}}};break;case $."],
    ["set-constant","GEMG.GPT.Interstitial","noopFunc"],
    ["replace-node-text","script","/(function playVideo\\(\\) \\{[\\s\\S]*?\\.remove\\(\\);[\\s\\S]*?\\})/","$1 playVideo();"],
    ["replace-node-text","script","video_urls.length != activeItem","!1"],
    ["json-prune-fetch-response","adsConfiguration","","propsToMatch","/vod"],
    ["set-constant","HTMLScriptElement.prototype.onerror","undefined"],
    ["set-local-storage-item","forcefeaturetoggle.enable_ad_block_detect","false"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["set-constant","ADS.isBannersEnabled","false"],
    ["prevent-setInterval","detector"],
    ["abort-current-script","Math.floor","src_pop"],
    ["prevent-addEventListener","DOMContentLoaded","history.go"],
    ["prevent-fetch","/gampad/ads?"],
    ["replace-node-text","script","/  function [a-zA-Z]{1,2}\\([a-zA-Z]{1,2},[a-zA-Z]{1,2}\\).*?\\(\\)\\{return [a-zA-Z]{1,2}\\;\\}\\;return [a-zA-Z]{1,2}\\(\\)\\;\\}/"],
    ["prevent-setTimeout",".adv-"],
    ["replace-node-text","script","/\\}\\)\\;\\s+\\(function\\(\\)\\{var .*?\\)\\;\\}\\)\\(\\)\\;\\s+\\$\\(\\\"\\#reportChapte/","}); $(\"#reportChapte"],
    ["prevent-setTimeout","/Executed|modal/"],
    ["prevent-setTimeout","visibility","2000"],
    ["set-constant","openPop","noopFunc"],
    ["remove-attr","data-id|data-p","[data-id],[data-p]","stay"],
    ["remove-node-text","script","var Data"],
    ["trusted-suppress-native-method","DOMTokenList.prototype.add","\"-\""],
    ["prevent-setTimeout","","10000-15000"],
    ["prevent-setTimeout","/adex|loadAds|adCollapsedCount|ad-?block/i"],
    ["prevent-setInterval","/adex|loadAds|adCollapsedCount|ad-?block/i"],
    ["prevent-requestAnimationFrame","location.reload"],
    ["prevent-addEventListener","error","/function\\([a-z]\\){[a-z]\\([a-z]\\)}/"],
    ["set-constant","OneTrust","{}"],
    ["prevent-fetch","/doubleclick|googlesyndication/","length:10","{\"type\": \"cors\"}"],
    ["nano-setTimeout-booster","remaining","","0.02"],
    ["remove-node-text","script","/delete window|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],
    ["prevent-window-open","!/^\\/|_self|alexsports|nativesurge/"],
    ["set-constant","attestHasAdBlockerActivated","true"],
    ["prevent-setTimeout","wbDeadHinweis"],
    ["prevent-setTimeout","","10000"],
    ["remove-node-text","script","/adb|ta_session_id/i"],
    ["set-constant","__venatusLoaderInit","true"],
    ["set-session-storage-item","/^ta_/","$remove$"],
    ["prevent-window-open","!y2meta"],
    ["abort-on-property-read","onkeydown"],
    ["abort-on-property-read","document.onkeydown"],
    ["abort-on-property-read","document.oncontextmenu"],
    ["abort-on-property-read","close"],
    ["prevent-window-open","/^ [-\\d]/"],
    ["prevent-addEventListener","DOMContentLoaded","/doubleclick|atob|return new Promise|aHR0c|String\\.fromCharCode|window\\[|headers|offsetHeight\\?/"],
    ["remove-cookie","/DeviceID|lpe/"],
    ["remove-node-text","script","destroyContent"],
    ["remove-node-text","script","'hidden'"],
    ["remove-node-text","script","debugger"],
    ["prevent-setInterval","EFFECTIVE_APPS_GCB_BLOCKED_MESSAGE"],
    ["remove-node-text","script","detectAdBlock"],
    ["remove-node-text","script","decodeURIComponent"],
    ["prevent-fetch","method:/head/i"],
    ["prevent-addEventListener","click","location"],
    ["prevent-setTimeout","/adsbygoogle|dispatchEvent/"],
    ["prevent-addEventListener","DOMContentLoaded","OfferwallSessionTracker"],
    ["remove-node-text","script","/popunder/i"],
    ["abort-current-script","setTimeout","getComputedStyle"],
    ["remove-node-text","script",".offsetHeight"],
    ["abort-current-script","$","vglnk"],
    ["remove-node-text","script","\"hidden\""],
    ["prevent-addEventListener","click","openPopunder"],
    ["abort-on-stack-trace","Promise.all","imageProbe"],
    ["remove-node-text","script","/google_esf|ins\\.adsbygoogle/"],
    ["prevent-addEventListener","click","fireAd"],
    ["abort-current-script","document.addEventListener","/popup/i"],
    ["remove-node-text","script","\"reverse\""],
    ["set-constant","gsmAccessGate","noopFunc"],
    ["remove-node-text","script","/adblock|simgad|publishertag|ad-banner|getcomputedstyle|offsetheight/i"],
    ["set-constant","HTMLScriptElement.prototype.onerror","noopFunc"],
    ["prevent-setTimeout","/bait|AdBlock/i"],
    ["prevent-fetch","adblock_probe"],
    ["replace-node-text","script","/\\bwindow.dataLayer =/","{let c=()=>self.KalturaPlayer?.setup&&self.invokeVideoPlayer?.call?self.invokeVideoPlayer(self.adTagUrlValue||''):setTimeout(c,150);setTimeout(c,150)}window.dataLayer ="],
    ["abort-current-script","Math.random","parseInt(localStorage['\\x"],
    ["prevent-addEventListener","load","showFallbackModal"],
    ["replace-node-text","script","/if \\(result && checkSlotData == \"\\w+\"\\)/","if (true)"],
    ["remove-node-text","script","/location\\..+xdepot.*/"],
    ["trusted-suppress-native-method","Document.prototype.createElement","/^area$/","prevent"],
    ["abort-on-property-read","HTMLAreaElement.prototype.href"],
    ["abort-on-property-read","HTMLIFrameElement.prototype.contentDocument"],
    ["prevent-addEventListener","/^(?:pointerdown|pointerup|touchstart|touchend|mousedown|mouseup|click)$/","native code"],
    ["trusted-suppress-native-method","MouseEvent","/^click$/","abort"],
    ["trusted-suppress-native-method","Document.prototype.getElementsByName","/^(?=[0-9a-z]*[0-9])[0-9a-z]{8}$/","abort"],
    ["trusted-suppress-native-method","CSSStyleDeclaration.prototype.getPropertyValue","/^--[0-9a-f]{6,8}$/","abort"],
    ["trusted-suppress-native-method","atob","/^[\\s\\S]{20000,}$/","abort"],
    ["trusted-suppress-native-method","Object.getPrototypeOf","/^\\[object Node\\]$/","abort"],
    ["trusted-suppress-native-method","Document.prototype.importNode","/^$/","abort"],
    ["trusted-suppress-native-method","Range.prototype.createContextualFragment","/<[Aa][Rr][Ee][Aa]\\b/","abort"],
    ["trusted-suppress-native-method","Document.prototype.createElementNS","/^/|/^area$/","abort"],
    ["trusted-suppress-native-method","PointerEvent","/^click$/","abort"],
    ["trusted-suppress-native-method","Document.prototype.createEvent","/^[Mm][Oo][Uu][Ss][Ee][Ee][Vv][Ee][Nn][Tt][Ss]?$/","abort"],
    ["prevent-addEventListener","/^(?:click|mousedown|mouseup|pointerdown|pointerup|touchstart|touchend)$/","/^function\\s*\\(\\w+\\)\\s*\\{\\s*return\\s+\\w+\\(\\w+\\);?\\s*\\}$/"],
    ["set-constant","document.onclick","null"],
    ["set-constant","document.onmousedown","null"],
    ["set-constant","onclick","null"],
    ["set-constant","onmousedown","null"],
    ["trusted-prevent-dom-bypass","Node.prototype.appendChild","HTMLFormElement.prototype.submit HTMLFormElement.prototype.requestSubmit"],
    ["trusted-prevent-dom-bypass","Element.prototype.append","HTMLFormElement.prototype.submit HTMLFormElement.prototype.requestSubmit"],
    ["set-constant","navigator.userActivation.isActive","false"],
    ["abort-current-script","atob","/__|aHR/"],
    ["remove-node-text","script","/_0x|-0x|0x1|decodeURIComponent|getAttribute|innerHTML\\;|parentNode|removeChild|insertBefore|TextDecoder|Int8Array|\\(window\\)|contact-form-|isFinite|getResponseHeader|atob|while|charCodeAt|stylesheet|firstChild|GHIJKLMN|charAt|fromCharCode|\\>\\>|Math\\.floor|break|\\]\\}return |fromCodePoint|\\.text\\=|window,document|reverse|continue|forEach|this|\\)\\]\\;for|\\[\\(\\\"|\\[\\s*('|\"|`)\\s*[a-z]+/"],
    ["remove-node-text","style","/\"[\\w,-]{80,}\"/"],
    ["remove-node-text","style","/(voice-family|hyphenate-character|font-feature-settings|font-variation-settings|list-style-type|speak-as|text-emphasis|will-change|content):\\\"[^:]{100,150}/s"],
    ["trusted-suppress-native-method","Element.prototype.attachShadow","/^/","abort","!/challenges\\.cloudflare\\.com|hcaptcha|recaptcha/"],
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
    ["set-constant","Object.prototype.adService.initialize","noopFunc"],
    ["set-constant","ga","noopFunc"],
    ["set-constant","_satellite","{}"],
    ["prevent-setInterval","setInterval"],
    ["replace-node-text","script","(function($)","(function(){const a=document.createElement(\"div\");document.documentElement.appendChild(a),setTimeout(()=>{a&&a.remove()},100)})(); (function($)"],
    ["prevent-fetch","api"],
    ["set-constant","googletag.cmd","{}"],
    ["set-constant","_satellite.track","noopFunc"],
    ["set-constant","sensorsDataAnalytic201505","{}"],
    ["set-constant","sensorsDataAnalytic201505.quick","noopFunc"],
    ["set-constant","smartech","noopFunc"],
    ["set-constant","utag","{}"],
    ["set-constant","utag.link","noopFunc"],
    ["set-constant","initJWPlayerMux","{}"],
    ["set-constant","initJWPlayerMux.utils","{}"],
    ["set-constant","initJWPlayerMux.utils.now","noopFunc"],
    ["json-prune","data.*.elements.edges.[].node.outboundLink"],
    ["json-prune","data.children.[].data.outbound_link"],
    ["remove-node-text","script","/join\\(\\'\\'\\)/"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["remove-node-text","script","error-report.com"],
    ["href-sanitizer","a[href^=\"https://www.linkedin.com/redir/redirect?url=http\"]","?url"],
    ["href-sanitizer","a[href^=\"/vp/player/to/?u=http\"], a[href^=\"/vp/download/goto/?u=http\"]","?u"],
    ["href-sanitizer","a[href^=\"https://drivevideo.xyz/link?link=http\"]","?link"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"u=http\"]:is([href*=\".com/c/\"],[href*=\".io/c/\"],[href*=\".net/c/\"],[href*=\"?subId1=\"],[href^=\"https://affportal.bhphoto.com/dl/redventures/?\"])","?u"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"url=http\"]:is([href^=\"https://cc.\"][href*=\".com/v1/otc/\"],[href^=\"https://go.skimresources.com\"],[href^=\"https://go.redirectingat.com\"],[href^=\"https://invol.co/aff_m?\"],[href^=\"https://shop-links.co/link\"],[href^=\"https://track.effiliation.com/servlet/effi.redir?\"],[href^=\"https://atmedia.link/product?url=http\"],[href^=\"https://track.flexlinks\"],[href^=\"https://www.\"][href*=\".com/t/\"],[href*=\".prsm1.com/r?\"],[href*=\".com/click-\"],[href*=\".net/click-\"],a[href*=\".com/t/t?a=\"],[href*=\".com/a.ashx?\"],a[href*=\".dk/t/t?a=\"])","?url"],
    ["remove-cookie","akaclientip"],
    ["remove-cookie","hive_geoloc"],
    ["remove-cookie","kt_ips"],
    ["remove-cookie","/^(_pc|cX_)/","when","scroll keydown"],
    ["remove-cookie","/_HFID|mosb/"],
    ["remove-cookie","/ppid$/"],
    ["trusted-set-cookie","trk","","0","","domain",".4game.com"],
    ["trusted-set-cookie","trk","","0","","domain",".4game.ru"],
    ["set-local-storage-item","/fingerprint|trackingEvents/","$remove$"],
    ["remove-cookie","_shopify_y","when","scroll keydown"],
    ["set-local-storage-item","/lc_anon_user_id|_constructorio_search_client_id/","$remove$"],
    ["remove-cookie","/^_sp_id/","when","scroll keydown"],
    ["set-local-storage-item","/builderVisitorId|snowplowOutQueue_cf/","$remove$"],
    ["remove-node-text","script","vglnk"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["prevent-fetch","method:POST body:/content_view|impression|page_view/"],
  ];
  const HOSTS = {"0123movie.*":[38],"0123movie.space":[20],"111.90.141.252":[137,138],"2cf0xzdu.com":[20,149],"45er-de.translate.goog":[197,198],"4game.com":[356,358],"4game.ru":[357,358],"723qrh1p.fun":[127],"9to5mac.com":[18,323],"9to5toys.com":[18],"a-b-c-d-e-f9jeats0w5hf22jbbxcrpnq37qq6nbxjwypsy.fun":[20,149],"adaptive.marketing":[337],"ah-me.com":[15,40],"alphaporno.com":[30,53],"alrincon.com":[11,15,31,34],"anime-jav.vip":[214],"animedao.com.ru":[23],"artru.net":[221],"askattest.com":[196],"autoby.jp":[338,339,340,341,342,343],"av01.media":[132,133],"babe8.net":[346],"babiato.tech":[4],"backyardboss.net":[56,171],"bagpipe.news":[122],"biblestudytools.com":[131],"blackhatworld.com":[102,135],"borntobefuck.com":[39],"braflix.win":[228],"brawlify.com":[199,200,201],"brother-usa.com":[330,331],"businessinsider.com":[322],"businessinsider.de":[353],"businessinsider.jp":[355],"bysedikamoum.com":[20,157,159],"c--ix-de.translate.goog":[197,198],"camgoddess.tv":[74,75],"camhub.cc":[57,82,182,352],"camhub.world":[181],"canada.com":[319],"carnewz.site":[175],"cartoonporno.xxx":[20,35],"christianheadlines.com":[131],"cinefreak.*":[225],"cinefreak.net":[55,226],"cinemastervip.com":[211],"claudelog.com":[218,219],"cmumavericks.com":[96],"conceptoweb-studio.com":[332,333,334],"cool--domains-de.translate.goog":[197,198],"cool--web-de.translate.goog":[197,198],"cooldns-de.translate.goog":[197,198],"coolsoftware-de.translate.goog":[197,198],"cubuffs.com":[96],"daddyfuckmovies.com":[79,80],"daftporn.com":[36],"dailycamera.com":[68,69,364],"dailydemocrat.com":[69,364],"dailynewshungary.com":[338,339,340,341,342,343],"db-creation.net":[148],"dbusports.com":[96],"defenseone.com":[165],"denverpost.com":[364],"diaobe.net":[114],"disneyplus.com":[116,117],"dizikral.com":[166,167],"dreamfancy.org":[20,49],"earnload.*":[65],"ebookmed.*":[50],"edmontonsun.com":[319],"emudesk.com":[59],"euro2024direct.ru":[163],"evaki.fun":[56,185],"eveningtimes.co.uk":[9],"evo.co.uk":[5],"exclusivomen.com":[5],"factable.com":[325,350,351],"femina.ch":[10],"filescdn.com":[20],"filmestorrent.tv":[114],"filmyfly.*":[157],"flixlatam.com":[88],"fnjplay.xyz":[212],"forum.release-apk.com":[101],"free-3dtextureshd.com":[230],"freecardano.com":[8],"freecoursesite.com":[4,71],"freeforums.net":[223],"fun--seiten-de.translate.goog":[197,198],"gazetakrakowska.pl":[103],"gekiyaku.com":[338,339,340,341,342,343],"generalpornmovies.com":[24,47],"girlsvip-matome.com":[338,339,340,341,342,343],"gk24.pl":[103],"goltelevision.com":[44],"gomacsports.com":[96],"gonzoporn.cc":[24,47],"goterriers.com":[96],"gowatchseries.net":[55,234],"gps--cache-de.translate.goog":[197,198],"graphicget.com":[140],"greeksubsmovies.me":[231],"gsmarena.com":[120,208,209],"guessthemovie.name":[216],"h-game18.xyz":[23,124],"hackedonlinegames.com":[67],"hardware--entwicklung-de.translate.goog":[197,198],"haxmaps.com":[51],"hdfcfund.com":[329],"hilfen-de.translate.goog":[197,198],"historicaerials.com":[180,238,239],"html5.gamedistribution.com":[324],"hubison.com":[96],"huntress.com":[361,362],"ikaza.net":[29],"ilforumdeibrutti.is":[232],"imgshots.com":[37],"infinityscans.net":[177,178,179],"infinityscans.org":[177,178,179],"infinityscans.xyz":[177,178,179],"islamicfinder.org":[338,339,340,341,342,343,344],"itainews.com":[338,339,340,341,342,343],"jakondo.ru":[169],"japgay.com":[87],"japscan.lol":[121],"javboys.com":[43],"javguard.xyz":[20],"kissasian.*":[20],"kitraskimisi.com":[20],"kryptografie-de.translate.goog":[197,198],"ksuathletics.com":[96],"leechpremium.link":[0,33],"leechpremium.net":[142],"lesoir.be":[3],"lg-firmwares.com":[32],"linkedin.com":[345],"littlebigsnake.com":[172],"lumens.com":[321,326],"mailtool-de.translate.goog":[197,198],"mangaku.*":[8,158],"maraudersports.com":[96],"marketmovers.it":[50],"mctechsolutions.in":[114],"megatube.xxx":[70],"microsip.org":[227],"milfzr.com":[20,81],"missyusa.com":[338,339,340,341,342,343],"mmsmaza.com":[20],"mobdi3ips.com":[16],"moenime.com":[169],"morrowplay.com":[235],"moviflex.*":[20,41],"mp3clan.*":[12],"msonglyrics.com":[134],"myanimelist.net":[115,365],"mykitsch.com":[359,360],"myplexi.fr":[217],"nesiaku.my.id":[4,103],"net--tools-de.translate.goog":[197,198],"net--tours-de.translate.goog":[197,198],"nilesoft.org":[112],"nola.com":[5],"norisoku.com":[338,339,340,341,342,343],"nowgg.lol":[56],"nueagles.com":[96],"nutraingredients.com":[136],"onlinetutorium.com":[104],"pahe.*":[20,27],"pahe.plus":[20,33,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318],"pelix.*":[20,22,38,48,54,60,63,66],"pharmaceutical-technology.com":[106],"photo--alben-de.translate.goog":[197,198],"pig-fuck.com":[79,80],"player.gamezone.de":[99],"player.pcgameshardware.de":[99],"playstreaming.win":[111],"policesecurity.com":[213],"popularmechanics.com":[52,348,349,354],"pornobait.com":[93],"printablecreative.com":[125],"programasvirtualespc.net":[54],"proxydocker.com":[77],"qul-de.translate.goog":[197,198],"realjapansex.com":[79,80],"record-bee.com":[69,364],"redisex.*":[203,204,205,206],"repelis.net":[45],"rule34video.co":[123],"secretsdujeu.com":[92],"sendspace.com":[139],"sensualgirls.org":[36],"servustv.com":[59,120,186,187,188,189,190,191],"sfirmware.com":[32],"shahid.mbc.net":[176],"shroomers.app":[130],"shrt10.com":[15,22,33],"siamblockchain.com":[184],"sinnerclownceviri.net":[94],"slideshare.net":[118,119],"smashyplayer.top":[150],"smoner.com":[33,65],"socialxup.com":[240],"softwareengineer-de.translate.goog":[197,198],"softwaresblue.com":[97],"sonixgvn.net":[107,141,143,144,145,146,147],"southparkstudios.*":[126,128,129],"sporting77.*":[20],"sportshub.to":[4,13,23,56,84,108,109,110,185],"steamclouds.online":[211],"sterham.net":[20,26,85,194,195],"stickers.gg":[102],"streamhoe.*":[15,73],"such--maschine-de.translate.goog":[197,198],"sueddeutsche.de":[5,6,7],"syracusecrunch.com":[96],"tarjetarojaenvivo.lat":[26],"techmuzz.com":[95],"tempr.email":[44],"tennisonline.me":[28,162],"thesundevils.com":[96],"thetakeout.com":[320],"thethings.com":[56,171],"ticketmaster.sg":[173],"tinyzonetv.se":[20],"tiz-cycling-live.io":[105],"tj.news":[319],"topstreams.*":[8,17,98],"tradingview.com":[120,170],"traingon.top":[222],"transfaze.com":[193],"twitchy.com":[14],"unionpayintl.com":[327,328],"uploadbeast.com":[113],"uptostream.com":[86],"upvid.*":[20],"viralharami.com":[78,210],"vizcloud.*":[38,183],"vladan.fr":[20,72],"voyeur-pornvideos.com":[1,64],"watch.shout-tv.com":[168],"watchlostonline.net":[20],"watchpornfree.*":[19,20],"watchpornfree.info":[347],"watchpornx.com":[347],"watchseries.*":[8,20,26,41,42],"web--spiele-de.translate.goog":[197,198],"webtoon.xyz":[55,220],"weekendletters.store":[229,233],"welt.de":[100,338,339,340,341,342,343],"wetter--vorhersage-de.translate.goog":[197,198],"wetteronline.*":[2],"whittierdailynews.com":[69,364],"wikifeet.com":[76],"winclassic.net":[363],"winlator.com":[56],"www.reddit.com":[335,336],"x-video.tube":[174],"x-x-x.tube":[43,160,161],"x-x-x.video":[215],"xcoic.com":[207,237],"xhamster15.*":[151,152,153,154,155,156],"xianzhenyuan.cn":[46],"xn-----0b4asja7ccgu2b4b0gd0edbjm2jpa1b1e9zva7a0347s4da2797e8qri.xn--1ck2e1b":[164],"xxx-image.com":[1,15,25,83,90,91],"xxxhentaimovies.com":[79,80],"xxxsex.pro":[79,80],"xxxtubezoo.com":[61,62],"y2meta.mobi":[202],"yogitimes.com":[89],"yomucomics.com":[58,192],"youboxtv.com":[224],"youtubetowav.net":[55],"ytmp3s.nu":[20],"z4h4.com":[207,237],"zeenewstamil.com":[236],"zentralplus.ch":[21]};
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
