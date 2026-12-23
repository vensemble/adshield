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
    ["nowebrtc"],
    ["abort-on-property-write","_sp_"],
    ["abort-on-property-read","LieDetector"],
    ["abort-on-property-write","Fingerprint2"],
    ["abort-on-property-read","open"],
    ["abort-current-script","setTimeout","admc"],
    ["abort-on-property-read","exoNoExternalUI38djdkjDDJsio96"],
    ["prevent-window-open"],
    ["abort-current-script","$","window.open"],
    ["abort-on-property-write","adcashMacros"],
    ["prevent-xhr","googlesyndication"],
    ["abort-current-script","decodeURI","decodeURIComponent"],
    ["remove-node-text","script","/adbl/i"],
    ["abort-current-script","String.fromCharCode","shift"],
    ["prevent-addEventListener","","_0x"],
    ["abort-on-property-read","loadTool"],
    ["remove-attr","onclick"],
    ["nano-setInterval-booster"],
    ["set-constant","blurred","false"],
    ["abort-on-property-read","decodeURI"],
    ["set-constant","flashvars.adv_pre_src"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["nano-setTimeout-booster"],
    ["abort-on-property-read","AaDetector"],
    ["popads-dummy"],
    ["abort-current-script","ExoLoader"],
    ["prevent-addEventListener","getexoloader"],
    ["set-constant","adblock","false"],
    ["prevent-setTimeout","checkPub","6000"],
    ["set-constant","console.clear","undefined"],
    ["abort-on-property-read","ExoLoader.addZone"],
    ["abort-current-script","document.getElementById","undefined"],
    ["abort-on-property-read","exoJsPop101"],
    ["abort-current-script","addEventListener","-0x"],
    ["prevent-addEventListener","load","2000"],
    ["abort-on-property-read","document.createEvent"],
    ["abort-on-property-write","ShowAdbblock"],
    ["prevent-setTimeout","style"],
    ["abort-current-script","btoa","BOOTLOADER_LOADED"],
    ["prevent-addEventListener","load","nextFunction"],
    ["abort-on-property-write","smrtSB"],
    ["prevent-window-open","_blank"],
    ["prevent-fetch","googlesyndication"],
    ["abort-on-property-write","adBlockDetected"],
    ["prevent-addEventListener","DOMContentLoaded","adlinkfly"],
    ["abort-current-script","jQuery","document.cookie"],
    ["set-constant","attr","{}"],
    ["set-constant","scriptSrc"],
    ["abort-on-property-read","SmartWallSDK"],
    ["abort-on-property-read","mm"],
    ["abort-on-property-read","require"],
    ["prevent-xhr","/^(?!.*(einthusan\\.io|yahoo|rtnotif|ajax|quantcast|bugsnag))/"],
    ["abort-on-property-read","getUrlParameter"],
    ["prevent-fetch","method:HEAD"],
    ["set-constant","safelink.adblock","false"],
    ["abort-current-script","atob","tabunder"],
    ["abort-current-script","$","azar"],
    ["abort-on-property-read","jsPopunder"],
    ["prevent-addEventListener","/^(?:click|mousedown)$/","_0x"],
    ["abort-current-script","onload"],
    ["abort-on-property-read","Aloader.serve"],
    ["abort-on-property-read","app_vars.force_disable_adblock"],
    ["abort-on-property-read","glxopen"],
    ["prevent-setInterval","user=null","1000"],
    ["set-constant","adblockcheck","false"],
    ["set-constant","CnnXt.Event.fire","noopFunc"],
    ["prevent-setTimeout","KeepOpeningPops","1000"],
    ["remove-node-text","script","delete window"],
    ["abort-current-script","eval","replace"],
    ["set-constant","flashvars.protect_block"],
    ["abort-current-script","$","#pageWrapper"],
    ["prevent-fetch","ads"],
    ["prevent-window-open","//"],
    ["prevent-setTimeout","document.cookie","2500"],
    ["prevent-setTimeout","window.open"],
    ["prevent-setTimeout","innerHTML"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["set-constant","flashvars.popunder_url"],
    ["set-constant","document.hidden","true"],
    ["nano-setTimeout-booster","","","0.02"],
    ["abort-on-property-read","String.fromCharCode"],
    ["abort-current-script","document.oncontextmenu"],
    ["abort-current-script","document.onmousedown"],
    ["abort-current-script","document.onkeydown"],
    ["abort-on-property-read","td_ad_background_click_link"],
    ["remove-node-text","script","/adb/i"],
    ["prevent-xhr","/\\/VisitorAPI\\.js|\\/AppMeasurement\\.js/"],
    ["nano-setTimeout-booster","tick","1000","0.001"],
    ["abort-on-property-read","aclib"],
    ["noeval-if","ads"],
    ["abort-current-script","Date","='\\x"],
    ["abort-current-script","document.head.appendChild","='\\x"],
    ["set-constant","pr_okvalida","true"],
    ["prevent-setTimeout","offsetWidth"],
    ["prevent-setTimeout","/ai_adb|_0x/"],
    ["prevent-setTimeout","","1"],
    ["set-constant","dclm_ajax_var.disclaimer_redirect_url"],
    ["abort-current-script","jQuery","adblock"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["replace-node-text","script","/'globalConfig':.*?\",\\s};var exportz/s","};var exportz"],
    ["set-constant","Object.prototype.adReinsertion.homad.enabled","false"],
    ["abort-current-script","$","offsetHeight"],
    ["abort-on-property-read","onload"],
    ["prevent-xhr","adsbygoogle"],
    ["prevent-setTimeout","modal"],
    ["abort-current-script","decodeURIComponent","ai_"],
    ["set-constant","Adv_ab","false"],
    ["remove-node-text","script","window[_0x"],
    ["abort-current-script","document.addEventListener","adsBlocked"],
    ["set-cookie","unlock_chapter_guest","1"],
    ["abort-on-property-write","u_cfg"],
    ["prevent-addEventListener","","AdB"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["prevent-xhr","adx"],
    ["nano-setInterval-booster","consoleLoaded?clearInterval"],
    ["abort-current-script","document.createElement","window.open"],
    ["remove-node-text","script","antiAdBlockerHandler"],
    ["remove-node-text","script","insertAdjacentHTML"],
    ["abort-current-script","document.getElementById","fakeElement"],
    ["remove-node-text","script","deblocker"],
    ["remove-attr","href","a[href*=\"torrentico.top/sim/go.php\"]"],
    ["remove-node-text","script","ai_adb"],
    ["set-constant","empire.pop","undefined"],
    ["set-constant","empire.direct","undefined"],
    ["set-constant","empire.directHideAds","undefined"],
    ["replace-node-text","script","/data: \\[.*\\],/","data: [],","condition","ads_num"],
    ["nano-setTimeout-booster","(!1)","*"],
    ["prevent-xhr","pagead2.googlesyndication.com"],
    ["set-constant","penci_adlbock.ad_blocker_detector","0"],
    ["remove-node-text","script","popunder"],
    ["prevent-setTimeout","popUnder"],
    ["remove-node-text","script","clientHeight"],
    ["prevent-fetch","method:GET"],
    ["prevent-setTimeout","google"],
    ["prevent-addEventListener","DOMContentLoaded","location.replace"],
    ["prevent-addEventListener","error"],
    ["json-prune","response.ads"],
    ["json-prune-fetch-response","response.ads","","propsToMatch","/api"],
    ["set-constant","flashvars.video_click_url"],
    ["remove-node-text","script","Exo"],
    ["prevent-setTimeout","removeChild"],
    ["nano-setTimeout-booster","total","1000","0.001"],
    ["abort-current-script","document.write","innerWidth"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["prevent-xhr","/\\/ad\\/g\\/1/"],
    ["json-prune","adverts.breaks"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["abort-on-stack-trace","document.addEventListener","blocker"],
    ["abort-current-script","Math","/window\\['(?:\\\\x[0-9a-f]{2}){2}/"],
    ["abort-current-script","JSON.parse","showTrkURL"],
    ["noeval-if","/popunder/i"],
    ["prevent-setTimeout","readyWait"],
    ["nano-setInterval-booster","countdown","*"],
    ["remove-node-text","script","document.createElement(\"script\")"],
    ["remove-node-text","script","popundersPerIP"],
    ["prevent-fetch","doubleclick.net"],
    ["json-prune-fetch-response","data.search.products.[-].sponsored_ad.ad_source","","propsToMatch","url:/plp_search_v2?"],
    ["json-prune-fetch-response","data_source_modules.*.module_data.search_response.products.[-].sponsored_ad.ad_source","","propsToMatch","/pages/slp"],
    ["remove-node-text","script","adblocker"],
    ["json-prune-fetch-response","session.sessionAds session.sessionAdsRequired","","propsToMatch","/session"],
    ["abort-current-script","WebAssembly","Promise"],
    ["set-constant","HTMLScriptElement.prototype.onerror","undefined"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["prevent-addEventListener","DOMContentLoaded","history.go"],
    ["set-constant","flashvars.mlogo"],
    ["remove-node-text","script","checkAdBlock"],
    ["set-cookie","pop","1"],
    ["prevent-fetch","/googlesyndication|doubleclick/"],
    ["abort-on-property-read","jwplayer.vast"],
    ["abort-on-property-write","Fingerprent2"],
    ["nano-setTimeout-booster","grecaptcha.ready","*"],
    ["prevent-setTimeout","test.remove","100"],
    ["set-constant","isAdb","false"],
    ["json-prune-xhr-response","movie.advertising","","propsToMatch","/playlist?"],
    ["prevent-addEventListener","DOMContentLoaded","detect"],
    ["set-cookie","download-counter","1"],
    ["prevent-window-open","_blank","20"],
    ["remove-node-text","script","/delete window|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],
    ["prevent-window-open","!/^\\/|_self|alexsports|nativesurge/"],
    ["set-constant","extInstalled","true"],
    ["prevent-setTimeout","location.replace","100"],
    ["abort-current-script","EventTarget.prototype.addEventListener","open"],
    ["prevent-setTimeout","bait.remove"],
    ["json-prune","*","rot_url"],
    ["json-prune","*","pop_type"],
    ["prevent-addEventListener","DOMContentLoaded","anchor.href"],
    ["remove-node-text","script","/andbox|adBlock|data-zone|histats|contextmenu|ConsoleBan/"],
    ["set-constant","DisableDevtool","undefined"],
    ["prevent-window-open","/^ [-\\d]/"],
    ["prevent-setTimeout","mode:\"no-cors\""],
    ["set-constant","uas","[]"],
    ["abort-on-property-read","redirectOnClick"],
    ["prevent-addEventListener","click","handlePopup"],
    ["remove-node-text","script","detectAdBlock"],
    ["set-constant","pre_roll_url"],
    ["set-constant","post_roll_url"],
    ["prevent-addEventListener","click","link.click"],
    ["remove-node-text","script","offsetHeight"],
    ["set-local-storage-item","student_id","$remove$"],
    ["prevent-setTimeout","nitroAds"],
    ["remove-node-text","style",".modal-content"],
    ["prevent-window-open","!/^https:\\/\\/sendvid\\.com\\/[0-9a-z]+$/"],
    ["remove-node-text","script","shouldPop"],
    ["prevent-addEventListener","click","clkUnder"],
    ["set-constant","adsArr","{}"],
    ["json-prune","steamBanner clickAds clickAdsUa clickAdsRu pushNotification"],
    ["prevent-window-open","!storiesig"],
    ["set-constant","aclib","trueFunc"],
    ["set-constant","AdProvider","noopFunc"],
    ["set-constant","AdProvider.push","noopFunc"],
    ["nano-setTimeout-booster","timeLeft--","*"],
    ["remove-node-text","script","/dataset\\.zone|fireSmartlink/"],
    ["prevent-xhr","googlesyndication","length:1000-1010"],
    ["remove-node-text","script","/adBottomWrap|doubleclick/"],
    ["abort-on-property-read","shaman"],
    ["prevent-setTimeout",".offsetHeight"],
    ["remove-node-text","script","guard"],
    ["replace-node-text","script","count < 0","count > 0"],
    ["set-constant","adblock_detector","false"],
    ["remove-node-text","script","adblock-detector"],
    ["abort-current-script","Math.random","parseInt(localStorage['\\x"],
    ["prevent-xhr","/^https:\\/\\/pagead2\\.googlesyndication\\.com\\/pagead\\/js\\/adsbygoogle\\.js\\?client=ca-pub-3497863494706299$/"],
    ["remove-attr","data-instype","ins.adsbygoogle:has(> div#aswift_0_host)","stay"],
    ["prevent-fetch","url:https://googleads.g.doubleclick.net/pagead/ads?client=ca-pub-3497863494706299 method:HEAD mode:no-cors","","","throttle","121"],
    ["replace-node-text","script","var menuSlideProtection","/*start*/!function(){\"use strict\";const t=Function.prototype.toString,e=new WeakMap;let n=0;const o=(t,n)=>{if(\"function\"==typeof t&&(e.set(t,`function ${n}() { [native code] }`),n))try{Object.defineProperty(t,\"name\",{value:n,configurable:!0})}catch(t){}return t},r=window.MessageChannel;window.MessageChannel=o((function(){return new r}),\"MessageChannel\");[\"A1\",\"A6\"].forEach((t=>{try{Object.defineProperty(window,t,{get:()=>!1,set:()=>{},configurable:!0})}catch(t){}}));const i=window.Date,c=i.now,s=window.performance.now.bind(window.performance);window.Date=o(class extends i{constructor(...t){return super(...t)}static now(){return c()}},\"Date\"),window.performance.now=o((()=>s()+n),\"now\");const a=t=>{try{const e=Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype,\"contentWindow\").get;Object.defineProperty(t,\"contentWindow\",{get:function(){const t=e.apply(this);return t&&t.Function&&t.Function.prototype.toString!==window.Function.prototype.toString&&(t.Function.prototype.toString=window.Function.prototype.toString),t},configurable:!0})}catch(t){}},p=document.createElement;document.createElement=o((function(t){const e=p.apply(this,arguments);return t&&\"iframe\"===t.toLowerCase()&&a(e),e}),\"createElement\");const u=Element.prototype.appendChild;Element.prototype.appendChild=o((function(t){return t&&\"IFRAME\"===t.tagName&&a(t),u.apply(this,arguments)}),\"appendChild\"),window.addEventListener(\"load\",(()=>{const t=()=>document.querySelectorAll(\"iframe\").forEach((t=>{const e=t.getAttribute(\"src\");if(e&&e.includes(\"lmt=\")){const n=e.replace(/([?&]lmt=)\\d+/,`$1${Math.floor(Date.now()/1e3)}`);e!==n&&t.setAttribute(\"src\",n)}}));setTimeout(t,150),setTimeout(t,1e3)}));const d=window.performance,l=d.getEntriesByType,g=(t,e,n)=>{const o=window.PerformanceResourceTiming?window.PerformanceResourceTiming.prototype:Object.prototype,r=Object.create(o),i={name:t,entryType:\"resource\",initiatorType:e,startTime:n,duration:45,redirectStart:0,redirectEnd:0,fetchStart:n,domainLookupStart:n,domainLookupEnd:n+2,connectStart:n+2,connectEnd:n+5,secureConnectionStart:0,requestStart:n+5,responseStart:n+20,responseEnd:n+45,transferSize:1200,encodedBodySize:900,decodedBodySize:900,serverTiming:[]};return Object.keys(i).forEach((t=>{Object.defineProperty(r,t,{value:i[t],writable:!0,enumerable:!0,configurable:!0})})),r.toJSON=function(){return i},r},y=o((function(t){let e=[];try{e=l.call(d,t)||[]}catch(t){e=[]}if(\"resource\"===t){const t=Array.from(e),n=g(\"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3497863494706299\",\"script\",120.5),o=g(\"https://pagead2.googlesyndication.com/pagead/managed/js/adsense/m202608260101/show_ads_impl_fy2021.js\",\"script\",240.8),r=g(\"https://googleads.g.doubleclick.net/pagead/html/r20260825/r20190131/zrt_lookup_fy2021.html\",\"iframe\",310.2),i=g(\"https://ep1.adtrafficquality.google/getconfig/sodar\",\"xmlhttprequest\",400),c=g(\"https://pagead2.googlesyndication.com/pagead/ping?e=1\",\"fetch\",450),s=g(\"https://pagead2.googlesyndication.com/pagead/gen_204\",\"other\",500);return t.push(n,o,r,i,c,s),t}return e}),\"getEntriesByType\");try{Object.defineProperty(d,\"getEntriesByType\",{value:y,configurable:!0,writable:!0})}catch(t){d.getEntriesByType=y}const f=Array.prototype.push;Array.prototype.push=o((function(...t){if((t=>{if(!t)return!1;const e=t.split(\"\\n\").length-1;return e>=4&&e<=6&&(t.includes(\"_executeCallback\")||/at\\s+([0-9A-Z_a-z]{1,3}|<anonymous>)\\s+\\(/.test(t))})((new Error).stack)){const e=t.filter((t=>![\"fetch\",\"XMLHttpRequest\"].includes(t)));return 0===e.length&&t.length>0?this.length:f.apply(this,e)}return f.apply(this,t)}),\"push\");const w=window.XMLHttpRequest;window.XMLHttpRequest=o((function(){return new w(...arguments)}),\"XMLHttpRequest\"),window.XMLHttpRequest.prototype=w.prototype,Object.setPrototypeOf(window.XMLHttpRequest,w),Function.prototype.toString=o((function(){if(e.has(this))return e.get(this);return[\"XMLHttpRequest\",\"fetch\",\"querySelectorAll\",\"bind\",\"push\",\"toString\",\"addEventListener\",\"now\",\"Date\",\"match\",\"createElement\",\"getEntriesByType\",\"setTimeout\",\"MessageChannel\",\"postMessage\"].includes(this.name)?`function ${this.name}() { [native code] }`:t.apply(this,arguments)}),\"toString\");const h=window.fetch;window.fetch=o((function(t){return\"string\"==typeof t&&t.includes(\"googleads\")?h.apply(this,arguments).then((t=>(n+=40,t))):h.apply(this,arguments)}),\"fetch\");const m=window.setTimeout;window.setTimeout=o((function(t,e){if(\"function\"==typeof t){const e=t.toString().replace(/\\s+/g,\"\");if(e.length<50&&/[$0-9A-Z_a-z]+&&[$0-9A-Z_a-z]+\\(\\)/i.test(e))return}return m.apply(this,arguments)}),\"setTimeout\")}();document.currentScript.textContent=document.currentScript.textContent.replace(/\\/\\*start\\*\\/(.*)\\/\\*end\\*\\//,\"\");/*end*/var menuSlideProtection","sedCount","1"],
    ["abort-on-property-read","Worker.prototype.postMessage"],
    ["prevent-fetch","pagead2.googlesyndication.com/pagead/js/adsbygoogle.js method:HEAD","emptyStr"],
    ["trusted-suppress-native-method","Node.prototype.contains","{\"className\":\"adsbygoogle\"}","abort"],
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
    ["set-constant","Object.prototype.vjsPlayer.ads","noopFunc"],
    ["nano-setTimeout-booster","native code","15000","0.001"],
    ["nano-setTimeout-booster","(null)","5000","0.001"],
    ["set-constant","listingGoogleEETracking","noopFunc"],
    ["set-constant","UOLPD","{}"],
    ["set-constant","UOLPD.dataLayer","{}"],
    ["set-constant","__configuredDFPTags","{}"],
    ["nano-setTimeout-booster","/EzoIvent|TDELAY/","5000"],
    ["set-constant","turnerAnalyticsObj","{}"],
    ["set-constant","turnerAnalyticsObj.setVideoObject4AnalyticsProperty","noopFunc"],
    ["set-constant","sensors.track","noopFunc"],
    ["remove-node-text","script","/join\\(\\'\\'\\)/"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["prevent-setTimeout","error-report.com"],
    ["href-sanitizer","a[href^=\"https://click.linksynergy.com/\"][href*=\"link?id=\"][href*=\"&murl=http\"]","?murl"],
    ["href-sanitizer","a[href^=\"/vp/player/to/?u=http\"], a[href^=\"/vp/download/goto/?u=http\"]","?u"],
    ["href-sanitizer","a[href^=\"https://go.redirectingat.com?url=http\"]","?url"],
    ["href-sanitizer","a[href^=\"https://click.linksynergy.com/deeplink?id=\"][href*=\"&murl=http\"]","?murl"],
    ["href-sanitizer","a[href^=\"https://disq.us/url?url=\"][title^=\"http\"]","[title]"],
    ["href-sanitizer","a[href^=\"https://disq.us/?url=http\"]","?url"],
    ["href-sanitizer","a[href^=\"https://steamcommunity.com/linkfilter/?url=http\"]","?url"],
    ["href-sanitizer","a[href^=\"https://steamcommunity.com/linkfilter/?u=http\"]","?u"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"u=http\"]:is([href*=\".com/c/\"],[href*=\".io/c/\"],[href*=\".net/c/\"],[href*=\"?subId1=\"],[href^=\"https://affportal.bhphoto.com/dl/redventures/?\"])","?u"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"url=http\"]:is([href^=\"https://cc.\"][href*=\".com/v1/otc/\"],[href^=\"https://go.skimresources.com\"],[href^=\"https://go.redirectingat.com\"],[href^=\"https://invol.co/aff_m?\"],[href^=\"https://shop-links.co/link\"],[href^=\"https://track.effiliation.com/servlet/effi.redir?\"],[href^=\"https://atmedia.link/product?url=http\"],[href^=\"https://track.flexlinks\"],[href^=\"https://www.\"][href*=\".com/t/\"],[href*=\".prsm1.com/r?\"],[href*=\".com/click-\"],[href*=\".net/click-\"],a[href*=\".com/t/t?a=\"],[href*=\".com/a.ashx?\"],a[href*=\".dk/t/t?a=\"])","?url"],
    ["href-sanitizer","body a[href*=\"/Proxy.ashx?\"][href*=\"GR_URL=http\"]","?GR_URL"],
    ["remove-cookie","realm.cookiesAndJavascript"],
    ["remove-cookie","disqus_unique","when","scroll keydown"],
    ["trusted-set-cookie","disqus_unique","0","","","domain","disqus.com"],
    ["set-constant","process","{}"],
    ["set-constant","process.env","{}"],
    ["set-local-storage-item","/_user_id$/","$remove$"],
    ["prevent-xhr","analytics/bulk-pixel"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["abort-current-script","atob","new Function(atob("],
    ["abort-current-script","WebSocket","event.data"],
  ];
  const HOSTS = {"123animes.*":[29,68],"2chblog.jp":[317,318,319,320,321,322],"46matome.net":[317,318,319,320,321,322],"5play.*":[164],"5play.app":[47,229],"69teentube.com":[27],"7fractals.icu":[95,189,190],"9mod.com":[222],"absoluporn.*":[31],"adshort.*":[9,13,24],"airtel.in":[341],"allitebooks.*":[6],"allnewindianporn.com":[82,83],"androidaba.*":[49],"angrybirdsnest.com":[33],"animehub.ac":[16],"artificialnudes.com":[103],"as-web.jp":[317,318,319,320,321,322],"atomtt.com":[11],"autoexpress.co.uk":[5],"av1encodes.com":[173],"aznude.com":[220,221],"babesinporn.com":[12,21,36],"beeimg.com":[79,80],"bigsouthnetwork.com":[105],"biologianet.com":[309,310,311],"bitdomain.biz":[316],"blog.tangwudi.com":[128],"broncathleticfund.com":[105],"call2friends.com":[109],"cambrevenements.com":[119],"camslib.com":[65],"capoplay.net":[95,189,190],"careersatcouncil.com.au":[125],"cda-hd.cc":[29],"cesoirtv.com":[7,317,318,319,320,321,322],"channel4.com":[156,157],"chzzkban.xyz":[238,239],"ciberdvd.*":[13,46],"clksz.com":[240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303],"closermag.fr":[98],"codelivly.com":[138],"coinfaucet.io":[6,61],"convertinmp4.com":[6],"cosmicapp.co":[0],"cosplaynsfw.xyz":[103],"couponscorpion.com":[16],"cracksports.me":[95,189,190],"crazydl.net":[4],"crazyshit.com":[51],"criollasx.com":[204],"crx7601.com":[317,318,319,320,321,322],"cryptofaucet.xyz":[74],"czxxx.org":[70],"dailypost.co.uk":[306,307],"dailyrevs.com":[110],"diarioinformacion.com":[99],"disqus.com":[328,329,336,337],"diyphotography.net":[118],"dlapk4all.com":[20,68],"dokumen.tips":[86],"doubtnut.com":[210],"dozarte.com":[22,37],"earncrypto.co.in":[120],"eastbaytimes.com":[71,342],"einthusan.*":[57],"elamigosedition.com":[13,159],"ellibrepensador.com":[56],"elotrolado.net":[326],"embedme.*":[13,160,161,162],"empire-stream.*":[85,129,130,131,132,133,134],"empire-streaming.*":[85,129,130,131,132,133,134],"esportstales.com":[186],"exactpay.online":[100],"f4splay.vip":[47],"fast-dl.*":[13],"faucetcrypto.com":[48,69],"fgochaldeas.com":[317,318,319,320,321,322],"filecloud.*":[13],"filmez.club":[13],"fmovies.*":[13,35,55,149],"footstockings.com":[75,84,145],"fortnitetracker.com":[211],"freecode.sh":[59],"freerealvideo.com":[82,83],"freeserverhostingweb.club":[88,89,90],"ftlauderdalebeachcam.com":[81],"garaz.cz":[225,226],"genialetricks.de":[317,318,319,320,321,322],"genpick.app":[173],"getfiles.co.uk":[177],"getintopc.com":[101],"gopack.com":[105],"gopsusports.com":[105],"grantorrent1.*":[9,17,58],"hbculifestyle.com":[2,97,98],"hdstreamverse.cloud":[209],"heureka.cz":[317,318,319,320,321,322],"homeschoolgiveaways.com":[44],"honkailab.com":[317,318,319,320,321,322],"hotkitchenbag.com":[48],"hotxxxpussy.com":[82,83],"houstonchronicle.com":[335],"ibooks.to":[128],"illustratemagazine.com":[135],"instaporno.net":[103],"italianoxxx.com":[27],"japanporn.*":[82,83],"jastrzabpost.pl":[121],"javenglish.cc":[47],"javindosub.site":[202],"javtiful.com":[19,25,39,92,115],"jlaforums.com":[224],"join2babes.com":[29],"juegos.eleconomista.es":[23,28],"kakarotfoot.ru":[95,189],"khatrimazafull.*":[8],"kijyokatu.com":[317,318,319,320,321,322],"kinkyporn.cc":[17,38],"kio.ac":[201],"knowt.com":[317,318,319,320,321,322],"kobe-journal.com":[317,318,319,320,321,322],"kzjou.com":[200,232],"lampungway.com":[49],"layardrama21.*":[96],"ledauphine.com":[2,97,98],"lejdd.fr":[54],"lemino.docomo.ne.jp":[167],"link4rev.site":[24],"live4all.net":[198],"magazinelib.com":[228],"mailgen.biz":[124],"mamadu.pl":[102],"maniac.de":[91],"marmiton.org":[7],"matchora.live":[223],"meinvz.eu":[227,230,231],"mhdstream.*":[126],"mielec.pl":[165],"mjakmama24.pl":[147],"mmastream.me":[189],"modporntube.com":[1,66],"movierulz.*":[13],"movierulzz.*":[13],"moviescounter.*":[8,20],"mumuplayer.com":[340],"mycloudz.cc":[13,14,122],"mylivewallpapers.com":[77],"mynet.com":[317,318,319,320,321,322,323],"myvidplay.com":[13],"n-tv.de":[107],"nar.k-ba.net":[45],"nationalgeographic.fr":[34,93],"nauathletics.com":[105],"netfree.cc":[188],"netplayz.ru":[47,178],"nettiauto.com":[308],"neurotray.com":[312],"newmovierulz.*":[87],"newsobserver.com":[113],"nexdrive.*":[13],"ngsingleissues.nationalgeographic.com":[343],"nihonkuni.com":[13,116],"nodo313.net":[18],"novostrong.com":[29],"noxx.to":[29,114],"nuevos-mu.ucoz.com":[40],"nutraceuticalsworld.com":[76],"nyaa.iss.ink":[137],"okhatrimaza.*":[30,68],"opensubtitles.com":[191],"opensubtitles.org":[187],"pagalworld.us":[197],"papalah.com":[49],"photovoltaikforum.com":[108],"pics-view.com":[208],"piratebay.*":[29,64],"pisshamster.com":[32,146],"play.geforcenow.com":[171],"player.gamesaktuell.de":[106],"player.pl":[185],"player.pop.co.uk":[143,144],"plyjam.*":[52,53],"pornexpanse.com":[1,66],"pornlore.com":[206,207],"pornokeep.com":[1,66],"powerover.online":[166],"powerover.site":[95,189],"powvibeo.*":[9,13,15,180,181,182,183,184],"pptvhd36.com":[317,318,319,320,321,322],"pronpic.org":[41,42,43],"pvpoke-re.com":[233,234,235,236,237],"raetsel-hilfe.de":[317,318,319,320,321,322],"redecanaistv.*":[199],"remixsearch.es":[170],"remixsearch.net":[170],"retroporn.world":[82,83],"rupertisdivingintoocean.com":[13,158,163],"savespendsplurge.com":[2,97,98],"semuanyabola.com":[112],"sendvid.com":[213,214],"serengo.net":[34],"sethphat.com":[148],"sextor.org":[127],"sheepesports.com":[179],"simpleflying.com":[48,174],"sms-receive-online.com":[3],"snapinsta.to":[212],"snapinstadownload.xyz":[95,189,190],"sosovalue.com":[315],"sportsloverz.xyz":[166],"steamcommunity.com":[330,331],"stitichsports.com":[123],"storiesig.info":[217,218],"streampass.shop":[95,189,190],"supertelevisionhd.com":[29],"target.com":[168,169],"technews.tw":[104],"teknorizen.*":[60],"telerium.*":[8,13,72,73],"thegrowthop.com":[304],"themorningsun.com":[342],"therelaxedhomeschool.com":[2],"thesportster.com":[48,174],"tik-tok.porn":[215,216],"tmearn.*":[13,24,29,67],"tomshardware.com":[324,327,332,333,334],"transparentnevada.com":[317,318,319,320,321,322],"traumporno.com":[103],"trendyol-milla.com":[338,339],"trutv.com":[313,314],"tu.no":[142],"tvnow247.top":[219],"tvojstyl.sk":[344],"twincities.com":[71,342],"uncpbraves.com":[105],"up4stream.com":[136,175],"upapk.io":[94],"usnews.com":[305],"utahstateaggies.com":[105],"utepathletics.com":[105],"vectorizer.io":[111],"vegamoviese.blog":[13],"vibraporn.com":[21],"vid123.net":[325],"videos1002.com":[62,63],"vidnest.*":[13],"vidnest.fun":[195,196],"vidnest.io":[192,193,194,195,196],"vidnest.live":[192,193,194,195,196],"viduro.top":[13],"viewfr.com":[24],"vipstand.*":[78],"viralxxxporn.com":[26,176],"watch4hd.*":[10],"webcafe.bg":[59,139,140,141],"winnipegsun.com":[304],"wmubroncos.com":[105],"worldstreams.click":[117],"woxikon.*":[317,318,319,320,321,322],"xhadult3.com":[150,151,152,153,154,155],"xhplanet1.com":[150,151,152,153,154,155],"xmoviesforyou.*":[172],"yakkun.com":[317,318,319,320,321,322],"yelitzonpc.com":[119],"z80ne.com":[205],"zlpaste.net":[50],"zoominar.online":[203]};
  const EXCEPT = {"disqus.com":[13,158]};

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
