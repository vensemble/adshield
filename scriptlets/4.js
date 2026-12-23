// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["prevent-fetch","adsbygoogle"],
    ["abort-on-property-read","__eiPb"],
    ["prevent-setTimeout","adb"],
    ["abort-current-script","showAds"],
    ["prevent-setTimeout","adBlockerDetected"],
    ["prevent-setTimeout","show"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["prevent-fetch","/^/"],
    ["abort-on-property-write","_sp_"],
    ["abort-on-property-read","LieDetector"],
    ["abort-on-property-read","ExoLoader.serve"],
    ["abort-on-property-write","Fingerprint2"],
    ["abort-current-script","document.querySelector","popupBlocked"],
    ["abort-current-script","Math","/\\}\\s*\\(.*?\\b(self|this|window)\\b.*?\\)/"],
    ["prevent-xhr","doubleclick"],
    ["abort-on-property-read","open"],
    ["prevent-addEventListener","load","onload"],
    ["abort-current-script","setTimeout","admc"],
    ["abort-on-property-read","exoNoExternalUI38djdkjDDJsio96"],
    ["prevent-window-open"],
    ["abort-on-property-write","adcashMacros"],
    ["prevent-xhr","googlesyndication"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["abort-current-script","String.fromCharCode","shift"],
    ["prevent-addEventListener","","_0x"],
    ["abort-on-property-write","Adcash"],
    ["abort-on-property-read","loadTool"],
    ["abort-on-property-read","blockAdBlock"],
    ["nano-setInterval-booster"],
    ["set-constant","blurred","false"],
    ["abort-on-property-read","decodeURI"],
    ["set-constant","page_params.holiday_promo","true"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["abort-on-property-read","adBlockDetected"],
    ["abort-on-property-read","document.createElement"],
    ["remove-attr","href|target","a[href=\"https://imgprime.com/view.php\"][target=\"_blank\"]","complete"],
    ["nano-setTimeout-booster"],
    ["abort-on-property-read","AaDetector"],
    ["abort-on-property-read","btoa"],
    ["set-constant","flashvars.adv_pre_vast"],
    ["set-constant","flashvars.adv_pre_vast_alt"],
    ["prevent-addEventListener","getexoloader"],
    ["set-constant","can_run_ads","true"],
    ["prevent-setTimeout","test","0"],
    ["abort-current-script","atob","decodeURIComponent"],
    ["abort-on-property-read","ExoLoader.addZone"],
    ["noeval-if","replace"],
    ["abort-on-property-read","console.clear"],
    ["abort-on-property-read","exoJsPop101"],
    ["abort-on-property-write","tiPopAction"],
    ["prevent-addEventListener","load","2000"],
    ["abort-on-property-read","AdservingModule"],
    ["prevent-addEventListener","load","nextFunction"],
    ["abort-on-property-write","smrtSB"],
    ["prevent-window-open","_blank"],
    ["prevent-fetch","googlesyndication"],
    ["abort-current-script","$","show"],
    ["abort-on-property-write","adBlockDetected"],
    ["prevent-window-open","|"],
    ["abort-on-property-read","SmartWallSDK"],
    ["abort-current-script","document.getElementById","adblock"],
    ["abort-current-script","JSON.parse","atob"],
    ["prevent-fetch","method:HEAD"],
    ["abort-on-property-read","app_vars.force_disable_adblock"],
    ["abort-current-script","blur"],
    ["set-constant","CnnXt.Event.fire","noopFunc"],
    ["abort-on-property-read","encodeURIComponent"],
    ["remove-node-text","script","delete window"],
    ["abort-on-property-write","KillAdBlock"],
    ["abort-current-script","eval","replace"],
    ["remove-node-text","script","adsbygoogle"],
    ["abort-current-script","crakPopInParams"],
    ["abort-current-script","onload","onclick"],
    ["abort-on-stack-trace","Math.round","inlineScript"],
    ["set-constant","jQuery.adblock","false"],
    ["prevent-fetch","ads"],
    ["abort-current-script","addEventListener","nextFunction"],
    ["prevent-setTimeout","()","2500"],
    ["abort-on-property-read","_wm"],
    ["abort-current-script","document.getElementsByTagName","script"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["set-constant","adblockEnabled","false"],
    ["set-constant","is_adblocked","false"],
    ["abort-current-script","adBlockDetected"],
    ["abort-current-script","document.documentElement","break;case $."],
    ["href-sanitizer","a[href^=\"https://cdns.6hiidude.gold/file.php?link=http\"]","?link"],
    ["abort-on-property-write","block_detected"],
    ["prevent-addEventListener","click"],
    ["abort-current-script","document.oncontextmenu"],
    ["abort-on-property-read","checkAds"],
    ["prevent-setTimeout","displayCookieWallBanner"],
    ["abort-on-property-read","Popunder"],
    ["abort-current-script","setTimeout","bait.css"],
    ["abort-on-property-read","popunders"],
    ["prevent-setTimeout","sadbl"],
    ["abort-on-property-read","aclib"],
    ["abort-on-property-read","jwplayer.utils.Timer"],
    ["abort-on-property-write","downloadJSAtOnload"],
    ["noeval-if","ads"],
    ["set-constant","cnbc.canShowAds","true"],
    ["abort-on-property-read","loadRunative"],
    ["abort-current-script","String.prototype.charAt"],
    ["abort-on-property-read","Math.floor"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["prevent-setTimeout","nextFunction"],
    ["prevent-addEventListener","","checkTarget"],
    ["abort-current-script","jQuery","ai_adb"],
    ["prevent-setTimeout","blocker"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["prevent-addEventListener","click","popunder"],
    ["prevent-xhr","damoh"],
    ["replace-node-text","script","/\\\"homad\\\",/"],
    ["replace-node-text","script","useAdBlockDefend: true","useAdBlockDefend: false"],
    ["abort-on-property-write","daCheckManager"],
    ["abort-on-property-read","onload"],
    ["prevent-xhr","adsbygoogle"],
    ["prevent-setTimeout","modal"],
    ["prevent-setTimeout","alert"],
    ["prevent-addEventListener","DOMContentLoaded","adsBlocked"],
    ["prevent-setTimeout","keepChecking"],
    ["abort-current-script","document.onkeypress"],
    ["remove-node-text","script","/ConsoleBan|alert|AdBlocker/"],
    ["prevent-fetch","google-analytics"],
    ["abort-on-property-write","u_cfg"],
    ["abort-on-stack-trace","document.createElement","onerror"],
    ["abort-on-property-write","__aaZoneid"],
    ["prevent-setTimeout","Delay"],
    ["set-constant","timeLeft","0"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["abort-on-stack-trace","document.getElementsByTagName","adsBlocked"],
    ["abort-current-script","u_cfg"],
    ["abort-on-property-write","BetterJsPop"],
    ["prevent-setTimeout","getComputedStyle"],
    ["set-constant","adSettings","[]"],
    ["nano-setInterval-booster","consoleLoaded?clearInterval"],
    ["prevent-setTimeout","/getComputedStyle|bait/"],
    ["set-constant","AController_3","noopFunc"],
    ["replace-node-text","script","if (isBlocked)","if (false)"],
    ["remove-node-text","script","assets/check"],
    ["abort-on-stack-trace","atob","eval"],
    ["prevent-setTimeout","redURL"],
    ["abort-on-property-read","checkAdBlock"],
    ["prevent-setTimeout","onDetected"],
    ["abort-on-property-read","navigator.brave"],
    ["prevent-setTimeout","/[a-z]\\(!0\\)/","800"],
    ["prevent-setTimeout","/detectAdBlocker|window.open/"],
    ["set-constant","art3m1sItemNames.affiliate-wrapper","\"\""],
    ["remove-node-text","script","window.location.replace"],
    ["prevent-setTimeout","/adScriptPath|MMDConfig/"],
    ["json-prune","adease adeaseBlob vmap","adease"],
    ["remove-node-text","script","Exo"],
    ["noeval-if","/chp_?ad/"],
    ["remove-node-text","script","/document\\.head\\.appendChild|window\\.open/"],
    ["abort-current-script","document.cookie","document.head.appendChild"],
    ["abort-current-script","OpenInNewTab_Over"],
    ["set-constant","HTMLImageElement.prototype.onerror","undefined"],
    ["abort-current-script","Math","localStorage['\\x"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["prevent-xhr","/googlesyndication|googima\\.js|imasdk/"],
    ["prevent-fetch","/googlesyndication|googima\\.js|imasdk/"],
    ["replace-node-text","script","this.config.pop.enabled","false","sedCount","10"],
    ["prevent-xhr","fwmrm.net"],
    ["prevent-fetch","fwmrm.net"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["prevent-setTimeout","readyWait"],
    ["nano-setTimeout-booster","countdown","*"],
    ["trusted-set-cookie","adTakeOver","seen"],
    ["json-prune","adRequest"],
    ["set-constant","PageLoader.DetectAb","0"],
    ["remove-node-text","script","popundersPerIP"],
    ["set-attr","iframe#pmt-smart-frame[src=\"about:blank\"][data-pmt-player-src^=\"http\"]","src","[data-pmt-player-src]"],
    ["prevent-addEventListener","DOMContentLoaded","canRedirect"],
    ["remove-node-text","script","adblocker"],
    ["set-constant","amiblock","0"],
    ["set-session-storage-item","_x9f2e_20251112","true"],
    ["set-constant","Object.prototype.ADBLOCK_DETECTION"],
    ["replace-node-text","script","this.ads.length > this.ads_start","1==2"],
    ["remove-node-text","script","/adserverDomain|\\);break;case /"],
    ["remove-node-text","script","m9-ad-modal"],
    ["prevent-fetch","imasdk"],
    ["replace-node-text","script","(self.__next_f=","[\"timeupdate\",\"durationchange\",\"ended\",\"enterpictureinpicture\",\"leavepictureinpicture\",\"loadeddata\",\"loadedmetadata\",\"loadstart\",\"pause\",\"play\",\"playing\",\"ratechange\",\"resize\",\"seeked\",\"seeking\",\"suspend\",\"volumechange\",\"waiting\"].forEach((e=>{window.addEventListener(e,(()=>{const e=document.getElementById(\"player\"),t=document.querySelector(\".plyr__time\");e.src.startsWith(\"https://i.imgur.com\")&&\"none\"===window.getComputedStyle(t).display&&(e.src=\"https://cdn.plyr.io/static/blank.mp4\",e.paused&&e.plyr.play())}))}));(self.__next_f=","sedCount","1"],
    ["noeval-if","adsbygoogle"],
    ["prevent-setTimeout","hasAdblock"],
    ["abort-on-property-write","window.onload"],
    ["prevent-fetch","googletagmanager","length:10"],
    ["abort-current-script","document.getElementById","window.open"],
    ["prevent-xhr","/redirector\\.googlevideo\\.com\\/videoplayback[\\s\\S]*?dclk_video_ads/"],
    ["json-prune","ads breaks cuepoints times"],
    ["remove-class","ad-controls",".bitmovinplayer-container.ad-controls"],
    ["json-prune-fetch-response","streamProviders.[].adPlaylist streamProviders.[].ads","","propsToMatch","playback."],
    ["abort-on-property-read","odabd"],
    ["prevent-setTimeout","()","150"],
    ["json-prune","cuepointPlaylist vodPlaybackUrls.result.playbackUrls.cuepoints vodPlaylistedPlaybackUrls.result.playbackUrls.pauseBehavior vodPlaylistedPlaybackUrls.result.playbackUrls.pauseAdsResolution vodPlaylistedPlaybackUrls.result.playbackUrls.intraTitlePlaylist.[-].shouldShowOnScrubBar ads"],
    ["set-constant","ue_adb_chk","1"],
    ["replace-node-text","script","window.renderStoresWidgetsPluginList=","//window.renderStoresWidgetsPluginList=","condition","Custom Advertising/AWLS/Video Reveal"],
    ["set-constant","canRunAds","1"],
    ["prevent-fetch","mode:no-cors"],
    ["remove-node-text","script","/delete window|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],
    ["json-prune","*","rot_url"],
    ["prevent-window-open","/^ [-\\d]/"],
    ["set-constant","stoCazzo","true"],
    ["abort-current-script","eval","fetchAdsScript"],
    ["remove-node-text","script","wpsp_ad_blocker"],
    ["prevent-addEventListener","load","adLoaded"],
    ["prevent-addEventListener","error","adsbygoogle"],
    ["remove-node-text","script","justDetectAdblock"],
    ["prevent-setTimeout","sub"],
    ["prevent-fetch","method:/head/i"],
    ["abort-current-script","googletag"],
    ["remove-node-text","script","Datafadace"],
    ["abort-current-script","EventTarget.prototype.addEventListener","onerror"],
    ["prevent-window-open","!addons.mozilla.org"],
    ["noeval-if","innerHTML"],
    ["remove-cookie","/abd/"],
    ["remove-node-text","script","/popunder|contextmenu/"],
    ["abort-on-stack-trace","Math.floor","onClick"],
    ["replace-node-text","script","window.csrf_token =","window.userID = 1;window.csrf_token =","excludes","window.userID"],
    ["set-constant","__SSR_CONFIG__.monkey","undefined"],
    ["remove-node-text","script","baits.push"],
    ["trusted-set-local-storage-item","sc_last_pop","$now$"],
    ["remove-node-text","script",".offsetParent"],
    ["json-prune-fetch-response","data.promotions","","propsToMatch","/graphql"],
    ["replace-node-text","script","/const (adsShowModeTime|hilltopDirectLinkConsentRequired) = true;/g","const $1 = false;"],
    ["remove-node-text","script","rcom_bdScriptLoaded"],
    ["prevent-setTimeout","/offsetHeight|error\"/"],
    ["trusted-set-local-storage-item","sf:dismissed_notifications","[15]"],
    ["replace-node-text","script","/\\bwindow.dataLayer =/","{let c=()=>self.KalturaPlayer?.setup&&self.invokeVideoPlayer?.call?self.invokeVideoPlayer(self.adTagUrlValue||''):setTimeout(c,150);setTimeout(c,150)}window.dataLayer ="],
    ["abort-current-script","Math.random","parseInt(localStorage['\\x"],
    ["trusted-set-local-storage-item","account-storage","{\"state\":{\"_hasHydrated\":true","\"userId\":null","\"decryptedUserId\":null","\"email\":null","\"perks\":{\"adRemoval\":true","\"comments\":false","\"premiumFeatures\":true","\"previewReleaseAccess\":true}","\"showUserDialog\":false}","\"version\":2}"],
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
    ["remove-node-text","script","/^/","excludes","/^(\\(function\\(\\){try\\{var \\w=performance\\.getEntriesByType.{393,410}\\)\\{\\}\\}\\)\\(\\)\\;|xq\\.submit\\(\\)|xxc\\.click\\(\\)|\\(function\\(\\)\\{var \\w=\\\"\\/\\?ll_w=[a-f0-9]{32}\\..{20,50}navigator\\.sendBeacon\\)navigator\\.sendBeacon.{128}|\\s+var LLPayload \\= \\'[a-f0-9]{32}\\'.+LLNonce.+buttonText1.{10190,10210})$/s"],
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
    ["set-constant","document.prerendering","true"],
    ["set-constant","Object.prototype.adService.initialize","noopFunc"],
    ["prevent-fetch","marmalade"],
    ["prevent-xhr","cloudflare.com/cdn-cgi/trace"],
    ["set-constant","pa","{}"],
    ["set-constant","Object.prototype.setConfigurations","noopFunc"],
    ["prevent-xhr","1.1.1.1/cdn-cgi/trace"],
    ["nano-setTimeout-booster","taboola timeout","*","0.001"],
    ["nano-setTimeout-booster","clearInterval(run)","5000","0.001"],
    ["remove-cookie","didomi_token"],
    ["set-local-storage-item","didomi_token","$remove$"],
    ["set-constant","_vwo_code","{}"],
    ["set-constant","_sp_.config.events.onSPPMObjectReady","noopFunc"],
    ["set-constant","Object.prototype.shouldExpectGoogleCMP","false"],
    ["set-constant","_vwo_code.init","noopFunc"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["noeval-if","/07c225f3\\.online|content-loader\\.com|css-load\\.com|html-load\\.com/"],
    ["remove-node-text","script","KCgpPT57bGV0IGU"],
    ["href-sanitizer","a[href^=\"https://click.linksynergy.com/\"][href*=\"link?id=\"][href*=\"&murl=http\"]","?murl"],
    ["href-sanitizer","a[href^=\"https://online.adservicemedia.dk/\"][href*=\"deeplink=http\"]","?deeplink"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"u=http\"]:is([href*=\".com/c/\"],[href*=\".io/c/\"],[href*=\".net/c/\"],[href*=\"?subId1=\"],[href^=\"https://affportal.bhphoto.com/dl/redventures/?\"])","?u"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"url=http\"]:is([href^=\"https://cc.\"][href*=\".com/v1/otc/\"],[href^=\"https://go.skimresources.com\"],[href^=\"https://go.redirectingat.com\"],[href^=\"https://invol.co/aff_m?\"],[href^=\"https://shop-links.co/link\"],[href^=\"https://track.effiliation.com/servlet/effi.redir?\"],[href^=\"https://atmedia.link/product?url=http\"],[href^=\"https://track.flexlinks\"],[href^=\"https://www.\"][href*=\".com/t/\"],[href*=\".prsm1.com/r?\"],[href*=\".com/click-\"],[href*=\".net/click-\"],a[href*=\".com/t/t?a=\"],[href*=\".com/a.ashx?\"],a[href*=\".dk/t/t?a=\"])","?url"],
    ["remove-cookie","realm.cookiesAndJavascript"],
    ["remove-cookie","/^blaize_/","when","scroll keydown"],
    ["remove-cookie","/ana_client_session_id|wshh_uid/"],
    ["remove-cookie","/^_pubcid/","when","scroll keydown"],
    ["remove-cookie","device_id"],
    ["remove-cookie","/_sharedid|_lc2_fpi/"],
    ["set-local-storage-item","/_li_duid|_lc2_fpi/","$remove$"],
    ["set-session-storage-item","nxt_is_incognito","false"],
  ];
  const HOSTS = {"13tv.co.il":[320,321],"4download.net":[28,76],"4k2h4w04.xyz":[19,157],"6hiidude.gold":[85,86],"adfloz.*":[19,29],"afreesms.com":[19],"ak4eg.*":[16,131],"allmusic.com":[0],"allrecipes.com":[345,346],"an1.com":[19,171],"an1me.*":[129,130],"anigo.to":[19],"apex2nova.com":[67],"arabshentai.com":[208],"arenabg.com":[37],"asiananimaltube.org":[19],"beegvideoz.com":[80,81],"bigconv.com":[19],"bingsport.xyz":[85],"bizdustry.com":[5],"blocklayer.com":[133],"breznikar.com":[117],"btvnovinite.bg":[21,55,185],"byseraguci.com":[19,169,170],"bztube.com":[31],"camwhorescloud.com":[71,72,73],"car.com":[8],"cdn1.site":[19,169,211],"cerbahealthcare.it":[317,318],"cerberusapp.com":[206,207],"chron.com":[340],"cnbc.com":[100],"coempregos.com.br":[188],"columbian.com":[341],"comohoy.com":[142,143,144],"compromath.com":[75],"converto.io":[44],"cricfy.net":[214],"cyclones.com":[109],"daddylivehd.*":[17,95,124],"dailytribune.com":[347],"danslescoulisses.com":[343],"dk.pcpartpicker.com":[337],"dlhd.*":[183],"dlhd.sx":[124,125,197],"drakkar.st":[133],"dramafren.org":[19,69,116,169],"ebook-hell.to":[19],"ecamrips.com":[153,154,155],"eee1.lat":[156],"electriciansforums.net":[2],"elperiodicodearagon.com":[212],"etoday.co.kr":[328,329,330,331,332,333],"fapdrop.com":[140,141],"farmeramania.de":[56],"fbstream.is":[96,203],"filmizlehdizle.com":[182],"flyplayer.xyz":[19],"foxtel.com.au":[150],"freepic-downloader.com":[123],"fsicomics.com":[55],"fuckdy.com":[92],"g-streaming.com":[19],"gamekult.com":[59,91],"gewinnspiele-markt.com":[129],"gobadgers.ca":[109],"goexplorers.com":[109],"gogriz.com":[109],"golem.de":[3,4,5,111],"goplay.ml":[204],"goplay.su":[204,217,218,219],"gorro-4go5b3nj.fun":[19],"goshockers.com":[109],"govtech.com":[172],"grasoku.com":[328,329,330,331,332,333],"hagalil.com":[57],"hdstream.one":[175],"hentai-one.com":[145],"hentaisexfilms.com":[80,81],"hexupload.net":[11],"hotbabes.tv":[26,78],"ihub.live":[66],"imagetwist.com":[79,106],"imgprime.com":[34,35],"imgtorrnt.in":[10,24,32],"imx.to":[10],"instantcloud.site":[19],"intercelestial.com":[19,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313],"interssh.com":[50],"isekaitube.com":[220],"issuya.com":[328,329,330,331,332,333],"iuhoosiers.com":[109],"k-stateathletics.com":[109],"kafeteria.pl":[135],"kayifamilytv.com":[119],"kb.arlo.com":[324,327],"kfrfansub.com":[82],"ksusports.com":[109],"kumapoi.info":[99],"kuponigo.com":[148],"lamire.jp":[328,329,330,331,332,333],"lared.cl":[344],"latinluchas.com":[21],"linkconfig.com":[28],"lovetofu.cyou":[19],"loyolaramblers.com":[109],"luciferdonghua.in":[224],"m.kuku.lu":[93],"m9.news":[184],"madamnazar.io":[62,230],"madoohd.com":[134],"mangacrab.org":[215],"mangahere.onl":[51,101],"mangaraw.*":[126],"manhuaga.com":[187],"mauiinvitational.com":[109],"maxicast.*":[54],"meconomynews.com":[334,335],"megalink.*":[29,63,110],"memedroid.com":[149],"middletownpress.com":[340],"miruro.*":[223],"mobilelegends.shop":[28],"modcombo.com":[28],"moretvtime.*":[84],"motor-talk.de":[328,329,330,331,332,333],"movie4me.*":[103],"movies7.to":[19],"moviesrulz.*":[19],"mtsproducoes.*":[87],"muthead.com":[6],"mutigers.com":[109],"my-subs.co":[128],"myair.resmed.com":[319],"myair2.resmed.com":[316],"myreadingmanga.info":[18],"narto-drama.com":[228],"nbadraft.net":[328,329,330,331,332,333],"negyzetmeterarak.hu":[70],"nflscoop.xyz":[96],"nilopolisonline.com.br":[108],"notiziemusica.it":[57],"novablogitalia.*":[52],"origami.me":[116],"ottawacitizen.com":[314],"pandajogosgratis.com.br":[77],"panlasangpinoymeatrecipes.com":[1],"pcpartpicker.com":[336,338,339],"peliculas24.*":[53,64],"pemersatu.top":[226],"photos-public-domain.com":[27],"pic-upload.de":[11],"pictoa.com":[49],"pimylifeup.com":[315],"pink-sluts.net":[174],"play.nova.bg":[164,165],"plugincim.com":[33],"plyvdo.*":[19],"pngitem.com":[189],"porndex.com":[88],"pornflixhd.com":[57],"porntopic.com":[26],"porntrex.com":[166],"povvvideo.*":[19],"primewire.*":[54,221,222],"printables.com":[227],"putlockerc.*":[19],"read.amazon.*":[199,201],"reuters.com":[229],"richtoscan.com":[152],"roystream.com":[19,61],"satkurier.pl":[75,136,137,138,139],"sbs.com.au":[192,193,194,195,196],"schoolgirls-asia.org":[26],"seeitworks.com":[60],"sentinelandenterprise.com":[65,347],"sexfilmkiste.com":[104],"sextb.cc":[202,209,210],"sextb.net":[202,209,210],"sexybabesz.com":[26,45],"sharing.wtf":[178,179],"shop123.com.tw":[114],"shortearn.*":[15,29,37],"shownieuws.nl":[181],"singingdalong.*":[50],"siriusfiles.com":[36],"skidrowcodex.net":[177],"sofaflix.icu":[54,231],"softwarecrackguru.com":[98],"sourceforge.net":[328,329,330,331,332,333],"spieletipps.de":[112],"sport.de":[113],"sport.es":[202],"sportlemons.*":[30],"starcima.com":[54,225],"steamplay.*":[11,19,20,38,47,97],"streamextreme.cc":[22,48],"strikeout.*":[17,23,58],"strikeout.im":[169],"svipvids.com":[68],"tab-maker.com":[190],"taodung.com":[46],"tcheats.com":[90],"th.gl":[180,234],"thehealthsite.com":[216],"thekitchn.com":[339],"thelayoff.com":[118],"theralphretort.com":[57],"thothub.*":[39,40],"toggo.de":[173],"tonpornodujour.com":[83,94],"topgear.com":[325],"topsporter.net":[5,7,14,69,89,120,121,122],"towheaddeepthroat.com":[104],"tpz6t.com":[205,233],"traicy.com":[328,329,330,331,332,333],"trakt.tv":[147],"transfermarkt.*":[12,13],"trendsderzukunft.de":[115,127],"tuotromedico.com":[74],"tv3monde.com":[129],"tv5mondeplus.com":[322,323],"uclabruins.com":[109],"uktvplay.co.uk":[167,168],"umterps.com":[109],"unitystr.com":[55],"uptime4.com":[116],"vegamovvies.to":[9],"video.pemersatu.org":[176],"viduyy.com":[54,213],"vikuy.click":[54],"vinstartheme.com":[55],"w3cub.com":[146],"wasmarcade.com":[54],"webcheats.com.br":[42,43],"wikipekes.com":[107],"wishflix.cc":[186],"wohnmobilforum.de":[105],"wooflix.tv":[19,25],"worldstar.com":[326,342],"wvt.free.nf":[19,152,191],"www.amazon.co.jp":[198],"www.amazon.co.uk":[198],"www.amazon.com":[198,200],"www.amazon.de":[198],"xanimu.com":[41,151],"xhamster13.*":[158,159,160,161,162,163],"xhamster46.*":[158,159,160,161,162,163],"xvide.me":[80,81],"yandexcdn.com":[19],"yorkpress.co.uk":[8],"yutura.net":[328,329,330,331,332,333],"yuvutu.com":[102],"zedporn.com":[132],"zee24kalak.in":[232]};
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
