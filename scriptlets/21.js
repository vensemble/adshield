// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["prevent-fetch","adsbygoogle"],
    ["noeval"],
    ["abort-on-property-read","__eiPb"],
    ["nowebrtc"],
    ["abort-on-property-write","_sp_"],
    ["abort-on-property-read","_sp_.mms.startMsg"],
    ["abort-on-property-read","LieDetector"],
    ["abort-on-property-read","newcontent"],
    ["abort-on-property-read","ExoLoader.serve"],
    ["abort-on-property-write","Fingerprint2"],
    ["abort-on-property-read","open"],
    ["prevent-addEventListener","load","onload"],
    ["abort-on-property-read","exoNoExternalUI38djdkjDDJsio96"],
    ["prevent-window-open"],
    ["abort-on-stack-trace","String.prototype.charCodeAt","ai_"],
    ["abort-on-property-write","open"],
    ["prevent-xhr","googlesyndication"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["abort-on-property-read","Adcash"],
    ["prevent-addEventListener","","_0x"],
    ["abort-on-property-read","ExoLoader"],
    ["abort-on-property-read","loadTool"],
    ["abort-on-property-read","RunAds"],
    ["nano-setInterval-booster"],
    ["set-constant","blurred","false"],
    ["set-constant","page_params.holiday_promo","true"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["abort-on-property-read","adBlockDetected"],
    ["nano-setTimeout-booster"],
    ["prevent-addEventListener","","open"],
    ["abort-on-property-read","AaDetector"],
    ["popads-dummy"],
    ["abort-current-script","puShown","/doOpen|popundr/"],
    ["abort-on-property-write","pURL"],
    ["abort-on-property-read","btoa"],
    ["abort-current-script","document.createElement","script"],
    ["prevent-addEventListener","getexoloader"],
    ["abort-on-property-read","popns"],
    ["nano-setTimeout-booster","dlw","40000"],
    ["nano-setTimeout-booster","ctt()","1000","0.001"],
    ["set-constant","globalThis","null"],
    ["set-constant","adblock","false"],
    ["abort-current-script","atob","decodeURIComponent"],
    ["abort-on-property-read","console.clear"],
    ["abort-current-script","document.getElementById","undefined"],
    ["abort-on-property-write","stagedPopUnder"],
    ["abort-on-property-read","exoJsPop101"],
    ["abort-current-script","addEventListener","-0x"],
    ["abort-on-property-read","rmVideoPlay"],
    ["prevent-addEventListener","click","preventDefault"],
    ["abort-current-script","document.querySelectorAll","popMagic"],
    ["abort-on-property-read","__Y"],
    ["abort-current-script","btoa","BOOTLOADER_LOADED"],
    ["prevent-addEventListener","load","nextFunction"],
    ["abort-on-property-write","smrtSB"],
    ["prevent-window-open","_blank"],
    ["abort-on-property-read","dataPopUnder"],
    ["prevent-fetch","googlesyndication"],
    ["abort-current-script","$","show"],
    ["abort-on-property-write","adBlockDetected"],
    ["prevent-addEventListener","DOMContentLoaded","adlinkfly"],
    ["prevent-window-open","","10"],
    ["prevent-xhr","/doubleclick|googlesyndication/"],
    ["abort-on-property-read","mm"],
    ["prevent-fetch","method:HEAD"],
    ["abort-current-script","$","azar"],
    ["prevent-addEventListener","/^(?:click|mousedown)$/","_0x"],
    ["prevent-setTimeout","_0x","2000"],
    ["abort-current-script","atob","decodeURI"],
    ["abort-current-script","onload"],
    ["abort-current-script","Object.defineProperty","trafficjunky"],
    ["abort-on-property-write","decodeURIComponent"],
    ["abort-on-property-read","Aloader.serve"],
    ["prevent-addEventListener","mouseup","_blank"],
    ["abort-on-property-read","app_vars.force_disable_adblock"],
    ["abort-on-property-read","glxopen"],
    ["set-constant","CnnXt.Event.fire","noopFunc"],
    ["prevent-xhr","method:HEAD"],
    ["abort-current-script","String.fromCharCode","decodeURIComponent"],
    ["abort-current-script","Object.defineProperty","document.body.appendChild"],
    ["abort-on-property-read","BetterJsPop"],
    ["set-constant","adblock","1"],
    ["abort-current-script","eval","replace"],
    ["remove-node-text","script","adsbygoogle"],
    ["abort-current-script","jQuery","AdBlock"],
    ["set-constant","VMG.Components.Adblock","false"],
    ["abort-on-property-read","_pop"],
    ["abort-current-script","onload","onclick"],
    ["set-constant","hasPoped","true"],
    ["set-constant","jQuery.adblock","false"],
    ["abort-current-script","document.getElementById","alert"],
    ["prevent-fetch","ads"],
    ["prevent-setTimeout","()","1000"],
    ["set-constant","cmnnrunads","true"],
    ["prevent-setTimeout","innerHTML"],
    ["prevent-addEventListener","load","autoRecov"],
    ["set-constant","check","true"],
    ["prevent-setTimeout","checkStopBlock"],
    ["prevent-addEventListener","click","_blank"],
    ["abort-on-property-read","my_pop"],
    ["prevent-window-open","!?safelink_redirect="],
    ["set-constant","tieneAdblock","0"],
    ["abort-current-script","document.oncontextmenu"],
    ["abort-current-script","document.onmousedown"],
    ["abort-current-script","document.onkeydown"],
    ["abort-on-property-read","Date.prototype.toGMTString"],
    ["abort-on-property-read","initPu"],
    ["abort-on-property-read","jsUnda"],
    ["set-constant","pop_target","null"],
    ["abort-current-script","document.createElement","console"],
    ["abort-on-property-write","ab_cl"],
    ["abort-current-script","document.addEventListener","nextFunction"],
    ["prevent-window-open","/^/","1"],
    ["abort-on-property-read","V4ss"],
    ["abort-on-property-read","aclib"],
    ["abort-current-script","Date","='\\x"],
    ["abort-current-script","document.head.appendChild","='\\x"],
    ["abort-on-property-write","wutimeBotPattern"],
    ["set-constant","adBlockDetected","false"],
    ["prevent-setTimeout","offsetWidth"],
    ["abort-current-script","$","AdBlock"],
    ["abort-on-property-read","setNptTechAdblockerCookie"],
    ["prevent-setTimeout","stop-scrolling"],
    ["prevent-setTimeout","blockUI","2000"],
    ["abort-on-property-read","parcelRequire"],
    ["prevent-addEventListener","popstate"],
    ["set-constant","adv","true"],
    ["prevent-addEventListener","","bi()"],
    ["remove-node-text","script","ExoLoader"],
    ["prevent-addEventListener","","checkTarget"],
    ["abort-on-property-read","b2a"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["prevent-addEventListener","click","popunder"],
    ["remove-node-text","script","adblock"],
    ["prevent-xhr","adsbygoogle"],
    ["prevent-addEventListener","","show"],
    ["set-constant","letShowAds","true"],
    ["prevent-fetch","url:!luscious.net"],
    ["set-constant","Object.prototype.adblock_detected","false"],
    ["set-constant","ads_unblocked","true"],
    ["prevent-setTimeout","samOverlay"],
    ["abort-on-property-read","ea.add"],
    ["abort-current-script","addEventListener","Blocker"],
    ["nano-setInterval-booster","count"],
    ["set-cookie","unlock_chapter_guest","1"],
    ["abort-current-script","document.createElement","dataset.zone"],
    ["set-constant","_popAdInitialized","true"],
    ["prevent-setTimeout","offsetHeight"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["prevent-addEventListener","load","htmls"],
    ["set-constant","adblockstatus","false"],
    ["prevent-fetch","doubleclick"],
    ["remove-node-text","script","deblocker"],
    ["abort-on-property-write","NREUM"],
    ["abort-current-script","ips","adb"],
    ["remove-node-text","#text","\u30b9\u30dd\u30f3\u30b5\u30fc\u30ea\u30f3\u30af"],
    ["prevent-window-open","!abyss.to","1"],
    ["prevent-setTimeout","siteAccessPopup"],
    ["set-cookie","popunder","1"],
    ["replace-node-text","script","/for\\s*\\(\\s*(const|let|var).*?\\)\\;return\\;\\}_/g","_","condition","attribute"],
    ["set-constant","loadpagecheck","noopFunc"],
    ["abort-on-property-read","doSecondPop"],
    ["prevent-setInterval","debugger"],
    ["prevent-setTimeout","popup"],
    ["abort-on-property-read","aab"],
    ["remove-node-text","script","AaDetector"],
    ["prevent-fetch","/adsbygoogle|doubleclick/"],
    ["abort-on-stack-trace","onload","bodyElement.removeChild"],
    ["prevent-xhr","/googlesyndication|nitropay/"],
    ["prevent-setTimeout","height"],
    ["abort-on-property-write","uBlockActive"],
    ["abort-current-script","Math","localStorage['\\x"],
    ["nano-setTimeout-booster","startDownload","8000"],
    ["prevent-xhr","fwmrm.net"],
    ["prevent-fetch","fwmrm.net"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["abort-current-script","$","/adblock/i"],
    ["prevent-setTimeout","readyWait"],
    ["trusted-suppress-native-method","Node.prototype.removeChild","/^\\[object HTMLImageElement\\]$/","prevent","/emojis8\\.js:/"],
    ["nano-setInterval-booster","/attachonce == false/","800","0.001"],
    ["remove-node-text","script","/fairAdblock|popMagic/"],
    ["prevent-setTimeout","adbl"],
    ["remove-node-text","script","popundersPerIP"],
    ["abort-on-stack-trace","document.getElementById","adsBlocked"],
    ["abort-on-stack-trace","document.getElementById","/(?=^(?!.*(orchestrate|cloudflare)))/"],
    ["set-constant","Object.prototype.ADBLOCK_DETECTION"],
    ["json-prune-fetch-response","assets.preroll assets.prerollDebug","","propsToMatch","/stream-link"],
    ["prevent-setTimeout","document.createElement"],
    ["remove-attr","onclick","a[href][onclick^=\"window.open\"]","complete"],
    ["prevent-addEventListener","click","overlay"],
    ["remove-node-text","script","/adserverDomain|\\);break;case /"],
    ["set-constant","HTMLScriptElement.prototype.onerror","undefined"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["abort-current-script","setTimeout","aclib.runPop"],
    ["abort-current-script","document.write"],
    ["set-constant","checkerimg","noopFunc"],
    ["abort-current-script","setTimeout","document.getElementById"],
    ["prevent-setTimeout","sentry"],
    ["remove-node-text","script","navigator.userAgent"],
    ["set-cookie","BetterJsPop0","1"],
    ["prevent-addEventListener","consent:loaded","ads"],
    ["remove-node-text","script","\"clickadu\""],
    ["json-prune","props.ads props.sideAd props.infoAd"],
    ["replace-node-text","script","preroll_timer_current == 0 && preroll_player_called == false","true"],
    ["set-constant","isAdBlocked","noopFunc"],
    ["set-cookie","downloadbypass","1"],
    ["prevent-fetch","/doubleclick|googlesyndication/","length:10","{\"type\": \"cors\"}"],
    ["prevent-fetch","mode:no-cors"],
    ["remove-node-text","script","/delete window|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],
    ["prevent-window-open","!/^\\/|_self|alexsports|nativesurge/"],
    ["set-constant","adbon","0"],
    ["set-constant","uas","[]"],
    ["prevent-fetch","widgets.outbrain.com"],
    ["prevent-addEventListener","load","blockAdBlock"],
    ["set-cookie","garb","1"],
    ["prevent-setTimeout",".getComputedStyle"],
    ["prevent-window-open","!_self"],
    ["replace-node-text","script","/\\\\\"ad_block\\\\\":true/","\\\"ad_block\\\":false","includes","FeatureSwitchManager","sedCount","1"],
    ["replace-node-text","script","anti_adblock_enabled:true","anti_adblock_enabled:false"],
    ["remove-node-text","script","/adBottomWrap|doubleclick/"],
    ["abort-on-property-read","shaman"],
    ["remove-node-text","script","_adblockerdetected"],
    ["remove-cookie","_adblockerdetected"],
    ["prevent-setTimeout","/timed out|\\?\\?=/"],
    ["prevent-fetch","method:HEAD","length:10001"],
    ["remove-node-text","script","0x","includes","eval"],
    ["replace-node-text","script","/\\bwindow.dataLayer =/","{let c=()=>self.KalturaPlayer?.setup&&self.invokeVideoPlayer?.call?self.invokeVideoPlayer(self.adTagUrlValue||''):setTimeout(c,150);setTimeout(c,150)}window.dataLayer ="],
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
    ["set-constant","generateGalleryAd","noopFunc"],
    ["nano-setInterval-booster","skipAdSeconds","","0.02"],
    ["set-constant","turnerAnalyticsObj","{}"],
    ["set-constant","turnerAnalyticsObj.setVideoObject4AnalyticsProperty","noopFunc"],
    ["set-constant","turnerAnalyticsObj.getVideoObject4AnalyticsProperty","noopFunc"],
    ["set-constant","WURFL","{}"],
    ["set-constant","ga.sendGaEvent","noopFunc"],
    ["set-constant","googletag.setConfig","noopFunc"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["href-sanitizer","a[href^=\"https://drivevideo.xyz/link?link=http\"]","?link"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"u=http\"]:is([href*=\".com/c/\"],[href*=\".io/c/\"],[href*=\".net/c/\"],[href*=\"?subId1=\"],[href^=\"https://affportal.bhphoto.com/dl/redventures/?\"])","?u"],
    ["href-sanitizer","body a[href*=\"awin1.com/\"][href*=\".php?\"][href*=\"ued=http\"]","?ued"],
    ["href-sanitizer","body a[href*=\"awin1.com/\"][href*=\".php?\"][href*=\"p=http\"]","?p"],
    ["href-sanitizer","body a[href^=\"https://www.douban.com/link2/?url=http\"]","?url"],
    ["remove-cookie","realm.cookiesAndJavascript"],
    ["remove-cookie","/__ta_|_shopify_y/","when","scroll keydown"],
    ["remove-cookie","/articlesRead|previousPage/"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["remove-cookie","/_alooma/"],
  ];
  const HOSTS = {"123movies.*":[10],"17track.net":[297],"1fichier.com":[3,38,39],"1shortlink.com":[136],"398fitus.com":[13,177],"4movierulz.*":[19],"4tests.com":[41],"akb48glabo.com":[299,300,301,302,303,304],"anakteknik.co.id":[0],"anallievent.com":[2],"andiim3.com":[84],"androidpolice.com":[57,192,312],"anon-v.com":[68,69],"app.simracing.gp":[215],"areaconnect.com":[299,300,301,302,303,304],"argio-logic.net":[90],"automobile-catalog.com":[299,300,301,302,303,304],"bbyhaber.com":[59],"beinmatch.*":[13],"bestialitysextaboo.com":[65],"bgmateriali.com":[181],"bigbuttshub2.top":[207,212],"bigbuttshubvideos.com":[207,212],"bigten.org":[131],"bike-magazin.de":[191],"blog-dnz.com":[204],"blogo.jp":[299,300,301,302,303,304],"bostonscally.com":[311],"camwhoreshd.com":[13,21,87,88],"capshd.*":[13],"carbonite.co.za":[176],"celebjihad.com":[56],"celebmix.com":[89],"cineb.rs":[13],"code.world":[296],"comnuan.com":[93],"creators.nafezly.com":[91],"crichd.*":[30],"dallasobserver.com":[85],"dareda.net":[299,300,301,302,303,304],"desiremovies.*":[19,109],"devdrive.cloud":[44],"digipuzzle.net":[16],"digit77.com":[142],"dirtyporn.cc":[17,46],"docer.*":[139],"doctoraux.com":[57],"dogsexporn.net":[62,206],"douban.com":[309],"download.megaup.net":[159],"downloadming.*":[71],"dragontea.ink":[178,179],"dreamdth.com":[58,82,117,118,187],"earnhub.net":[149,167],"edmdls.com":[160],"efukt.com":[10,49,67],"elespanol.com":[101],"expressilustrowany.pl":[135],"fc.lc":[1,24,27,74,111,112],"feed2all.org":[37,199],"fightingillini.com":[131],"filemirage.com":[13],"filmoviplex.com":[13,80,161,162],"films5k.com":[51],"fitting-it-all-in.com":[2],"footballstream.tv":[17],"foxseotools.com":[24,100],"freemcserver.net":[299,300,301,302,303,304],"freevpshere.com":[13,150],"fullhdxxx.com":[13,20,34,125,126],"fuskator.com":[1,141],"fxstreet.*":[299,300,301,302,303,304],"gamejksokuhou.com":[299,300,301,302,303,304],"gametohkenranbu.sakuraweb.com":[155],"generate.plus":[97],"georgiadogs.com":[131],"getmaths.co.uk":[148],"golightsgo.com":[131],"goodstream.one":[210],"greatandhra.com":[214],"hailstate.com":[131],"hartvannederland.nl":[185],"healbot.dpm15.net":[59],"hentai2read.com":[13,200,201,202],"hotbeautyhealth.com":[52],"houstonpress.com":[85],"howdy.id":[166],"huitranslation.com":[130],"icdrama.*":[81],"icegame.ro":[134],"imagehaha.com":[13,129],"indesignskills.com":[2,115,116],"indianporngirl10.com":[203],"instream.pro":[182],"inutomo11.com":[299,300,301,302,303,304],"isekaibrasil.com":[175],"jazbaat.in":[152],"jmzkzesy.xyz":[13,171],"jobfound.org":[64,151,197],"joyousplay.xyz":[18,190],"juegoviejo.com":[28],"juneauharborwebcam.com":[94],"kamehaus.net":[211],"ketubanjiwa.com":[123],"kinoger.*":[13,51],"kinoger.re":[98],"kinoger.ru":[99],"kinoger.to":[3],"kmo.to":[156],"kstateathletics.com":[131],"kstatesports.com":[131],"lendrive.web.id":[34],"leprogres.fr":[2,115,116],"lgwebos.com":[154],"limiteddollqjc.shop":[184],"linkspaid.com":[89,92],"lover937.net":[194,195,196],"luscious.net":[13,43,137,138],"mac2sell.net":[64],"macwelt.de":[95],"mangakuri.online":[218],"mangasail.*":[81],"mangoparody.com":[305],"mangoporn.co":[12,13,305],"mangoporn.net":[13,26,32,33,305],"manhuarmtl.com":[13],"megapornfreehd.com":[113],"mexicogob.com":[102,103,104],"miniwebtool.com":[133],"mkv-pastes.com":[60],"momondo.com":[13],"morencius.com":[55],"mortaltech.com":[148],"moto.it":[57],"moviebaztv.com":[182],"movierulz2free.*":[13],"movisubmalay.*":[46,75],"mrbenne.com":[180],"myneobuxportal.com":[89],"navysports.com":[131],"netatama.net":[299,300,301,302,303,304],"nhregister.com":[310],"nieuwsvandedag.nl":[185],"nightdreambabe.com":[30],"njwildlifecam.com":[94],"notebookcheck.*":[110],"notebookcheck.net":[306],"novelgames.com":[292],"npo.nl":[186],"o2tvseries4u.com":[205],"omeuemprego.online":[83],"onepiecepower.com":[114],"orlandosentinel.com":[313],"osuskinner.com":[168,169,170],"oumaga-times.com":[299,300,301,302,303,304],"outletpic.*":[13,47],"pe.com":[76],"peekvids.com":[10,108],"phoenixnewtimes.com":[85],"phoneswiki.com":[89],"pingit.*":[9,10,24,30,48,86],"pinoyrecipe.net":[2,115,116],"pirateproxy.*":[3,9,66,78,79],"playertv24.com":[13],"pmvhaven.com":[46],"politico.com":[291],"pornodoido.com":[20],"pornx.to":[13],"powstreen.*":[13],"prad.de":[122],"privatemoviez.*":[143],"puzzlegarage.com":[299,300,301,302,303,304],"quizz.biz":[77],"rawstory.com":[121],"redtube.*":[13,25,70],"registercitizen.com":[310],"rgb.vn":[157],"rmdown.com":[15],"rt3dmodels.com":[152],"rule34.xxx":[7],"salisburyjournal.co.uk":[4],"sat-sharing.com":[198],"savingsomegreen.com":[130],"sbsun.com":[76,313],"schrauben-normen.de":[53],"scoreland.name":[13],"sextingforum.net":[45],"sexwebvideo.com":[0],"sh.st":[40],"shorten.*":[13,30,74,124],"shush.se":[96],"simulatormods.com":[82],"skintagsgone.com":[52],"soccerfullmatch.com":[216],"soccerworldcup.me":[114,208,209],"soconsports.com":[131],"solobari.it":[213],"south-park-tv.fr":[158],"sreality.cz":[219,220],"srnky.com":[227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290],"srt.am":[3,22,28],"stownrusis.com":[13],"streamcenter.xyz":[114,208,209],"strefabiznesu.pl":[135],"striphub.cam":[223,224],"sun-sentinel.com":[313],"surrit.store":[13],"tainio-mania.online":[13,63,165],"text-compare.com":[299,300,301,302,303,304],"thesukan.net":[14],"thetemp.email":[0],"thetimes.co.uk":[153],"thisiswhyimbroke.com":[307,308],"thothd.to":[119],"tickzoo.tv":[61,163],"timesheraldonline.com":[76,313],"tntdrama.com":[293,294,295],"topeuropix.*":[6,13,19,30,31],"tpi.li":[227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290],"trancehost.com":[183],"trustnet.com":[298],"truyen-hentai.com":[13,128,164],"tubtic.com":[207],"tukoz.com":[55,188,189],"turkmmo.com":[120,140],"tusfiles.com":[9,13,35],"tvporn.cc":[17,46],"tyler-brown.com":[50],"u.co.uk":[173,174,217],"uii.io":[1,3,13,73],"unipanthers.com":[131],"updown.link":[147,172],"ur.ly":[23],"urbia.de":[5],"ustrendynews.com":[148],"vibestreams.*":[55,132],"videoxxx.cc":[17,46],"videq.cloud":[57],"voirfilms.*":[13,42,54],"voyeurspyporn.com":[1,72],"vpnmentor.com":[314],"watarukiti.com":[299,300,301,302,303,304],"watchfreexxx.net":[8,20,35,36,105,106,107,305],"watchxxxfree.pw":[12,13,305],"weloma.*":[13,144,145,146],"whentostream.com":[225],"workers.dev":[221,222],"worldjournal.com":[299,300,301,302,303,304],"xcafe.com":[26,31,127],"xn--mlaregvle-02af.nu":[29],"xxxbunker.com":[13],"youporngay.com":[25],"zeenews.com":[226],"zerotopay.com":[11],"zone-telechargement.ing":[193]};
  const EXCEPT = {"pingit.com":[9,10,24,30,48,86],"uii.io":[1]};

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
