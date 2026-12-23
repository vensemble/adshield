// Generated from the uBlock Origin filter lists (GPL-3.0) - do not edit.
// Runs only on the sites listed in HOSTS and stops the scripts that insert ads or detect ad blockers.
(() => {
  'use strict';
  const RULES = [
    ["prevent-fetch","adsbygoogle"],
    ["noeval"],
    ["json-prune","require.0.3.0.__bbox.require.[].3.1.__bbox.result.data.serpResponse.results.edges.[-].relay_rendering_strategy.view_model.story.sponsored_data.ad_id"],
    ["replace-node-text","script","/\"[a-z0-9]{8}\":true,/g","","condition","compat_iframe_token"],
    ["json-prune","require.0.3.0.__bbox.require.[].3.1.__bbox.result.data.node","require.0.3.0.__bbox.require.[].3.1.__bbox.result.data.node.story.sponsored_data.ad_id"],
    ["json-prune","require.0.3.0.__bbox.require.[].3.1.__bbox.result.data.marketplace_search.feed_units.edges.[-].node.story.sponsored_data.ad_id"],
    ["json-prune","require.0.3.0.__bbox.require.[].3.1.__bbox.result.data.viewer.marketplace_feed_stories.edges.[-].node.story.sponsored_data.ad_id"],
    ["json-prune-xhr-response","data.viewer.instream_video_ads data.scrubber","","propsToMatch","/api/graphql"],
    ["abort-on-property-read","__eiPb"],
    ["prevent-setTimeout","adb"],
    ["prevent-setTimeout","show"],
    ["abort-on-property-read","_sp_._networkListenerData"],
    ["nowebrtc"],
    ["abort-on-property-write","_sp_"],
    ["abort-on-property-read","LieDetector"],
    ["abort-on-property-write","Fingerprint2"],
    ["abort-on-property-read","open"],
    ["abort-on-property-read","adblock_added"],
    ["abort-on-property-read","exoNoExternalUI38djdkjDDJsio96"],
    ["prevent-window-open"],
    ["prevent-xhr","googlesyndication"],
    ["set-constant","Object.prototype._getSalesHouseConfigurations","noopFunc"],
    ["abort-on-property-read","Date.prototype.toUTCString"],
    ["abort-on-property-read","Adcash"],
    ["prevent-addEventListener","","_0x"],
    ["abort-on-property-read","loadTool"],
    ["abort-on-property-read","jQuery.adblock"],
    ["nano-setInterval-booster"],
    ["set-constant","blurred","false"],
    ["abort-on-property-read","document.dispatchEvent"],
    ["abort-on-property-read","adBlockDetected"],
    ["abort-on-property-read","AaDetector"],
    ["popads-dummy"],
    ["prevent-setTimeout","/Adb|moneyDetect/"],
    ["set-constant","_site_ads_ns","true"],
    ["abort-on-property-read","popns"],
    ["prevent-setTimeout","checkAdblockUser","1000"],
    ["prevent-setTimeout","checkPub","6000"],
    ["abort-on-property-read","ExoLoader.addZone"],
    ["abort-on-property-read","console.clear"],
    ["abort-on-property-write","closeMyAd"],
    ["abort-on-property-write","smrtSP"],
    ["abort-on-property-read","__Y"],
    ["abort-current-script","btoa","BOOTLOADER_LOADED"],
    ["prevent-setTimeout","nextFunction","2000"],
    ["set-constant","adBlockEnabled","false"],
    ["prevent-window-open","_blank"],
    ["prevent-setTimeout","()","2000"],
    ["prevent-fetch","googlesyndication"],
    ["abort-current-script","$","show"],
    ["abort-on-property-write","adBlockDetected"],
    ["set-constant","cxStartDetectionProcess","noopFunc"],
    ["abort-current-script","JSON.parse","atob"],
    ["abort-current-script","btoa"],
    ["abort-current-script","$","blockAds"],
    ["abort-on-property-read","mm"],
    ["abort-on-property-read","adSSetup"],
    ["abort-on-property-read","Aloader.serve"],
    ["abort-current-script","$","open"],
    ["abort-current-script","document.addEventListener","google_ad_client"],
    ["abort-current-script","document.getElementById","ads"],
    ["abort-current-script","$","adblockDetected"],
    ["prevent-addEventListener","click","read_cookie"],
    ["abort-current-script","eval","replace"],
    ["set-constant","GNCA_Ad_Support","true"],
    ["abort-current-script","document.createElement","onerror"],
    ["set-constant","VMG.Components.Adblock","false"],
    ["set-constant","jQuery.adblock","false"],
    ["set-constant","google_jobrunner","true"],
    ["abort-on-property-write","check"],
    ["prevent-fetch","ads"],
    ["set-constant","adBlockDetected","noopFunc"],
    ["prevent-setTimeout","innerHTML"],
    ["prevent-setInterval","()","5000"],
    ["abort-on-property-read","popit"],
    ["prevent-addEventListener","popstate","noPop"],
    ["abort-on-stack-trace","document.createElement","inlineScript"],
    ["nano-setInterval-booster","clearInterval","*"],
    ["abort-on-property-read","pace"],
    ["prevent-addEventListener","DOMContentLoaded","/adblock/i"],
    ["prevent-setTimeout","/adblock/i"],
    ["abort-on-property-read","popunder"],
    ["prevent-setTimeout","adb","6000"],
    ["prevent-addEventListener","/^/","0x"],
    ["prevent-setInterval","visibility","1000"],
    ["prevent-setTimeout","sadbl"],
    ["abort-on-property-read","aclib"],
    ["noeval-if","ads"],
    ["abort-current-script","Date","='\\x"],
    ["abort-current-script","document.head.appendChild","='\\x"],
    ["abort-current-script","document.createElement","pop"],
    ["abort-current-script","loadTool","popping"],
    ["nano-setInterval-booster","/SplashScreen|BannerAd/"],
    ["nano-setTimeout-booster","/SplashScreen|BannerAd/"],
    ["abort-on-property-read","b2a"],
    ["set-constant","blockAdBlock","trueFunc"],
    ["remove-node-text","script","adblock"],
    ["abort-current-script","$","ads"],
    ["replace-node-text","script","/'globalConfig':.*?\",\\s};var exportz/s","};var exportz"],
    ["abort-on-property-read","downloadJSAtOnload"],
    ["prevent-addEventListener","adblockActivated"],
    ["abort-current-script","globalThis","break;case"],
    ["prevent-xhr","adsbygoogle"],
    ["abort-current-script","Math","'\\x"],
    ["prevent-addEventListener","","show"],
    ["abort-on-property-read","googlefc"],
    ["prevent-setTimeout","ads"],
    ["prevent-window-open","ppcnt"],
    ["remove-attr","data-ppcnt_ads","main[onclick]"],
    ["abort-current-script","document.createElement","adsBlocked"],
    ["abort-current-script","$","push-allow-modal"],
    ["abort-on-property-write","__aaZoneid"],
    ["remove-node-text","script","popMagic"],
    ["trusted-suppress-native-method","eval","\"adsBlocked\""],
    ["set-constant","detectAdBlock","noopFunc"],
    ["prevent-setTimeout","getComputedStyle"],
    ["abort-on-property-read","VAST"],
    ["nano-setInterval-booster","consoleLoaded?clearInterval"],
    ["abort-current-script","$","blockAdBlock"],
    ["prevent-setTimeout","ab"],
    ["remove-node-text","script","end_click"],
    ["abort-current-script","Math.imul"],
    ["remove-node-text","script","await"],
    ["abort-current-script","decodeURIComponent","'shift'"],
    ["set-constant","di.app.WebplayerApp.Ads.Adblocks.app.AdBlockDetectApp.startWithParent","false"],
    ["remove-node-text","script","adbl"],
    ["set-constant","google.ima.OmidVerificationVendor","{}"],
    ["abort-current-script","ips.controller.register"],
    ["nano-setInterval-booster","wait"],
    ["prevent-fetch","/adsbygoogle|doubleclick/"],
    ["remove-node-text","script","pop1stp"],
    ["abort-on-stack-trace","setTimeout","data"],
    ["abort-on-property-write","protection"],
    ["set-constant","xtime","0"],
    ["set-cookie","ts_popunder","true","","reload","1"],
    ["replace-node-text","script","popunder","","condition","popunder","stay","1"],
    ["prevent-addEventListener","click","[native code]","elements",".main-wrap"],
    ["abort-current-script","document.createElement","window.ts"],
    ["remove-node-text","script","bannerRight"],
    ["remove-cookie","video_view_count"],
    ["prevent-addEventListener","click","clickCount"],
    ["abort-current-script","$","popup"],
    ["abort-current-script","EventTarget.prototype.addEventListener","delete window"],
    ["remove-node-text","script","adBlockDetected"],
    ["set-constant","Object.prototype.setNeedShowAdblockWarning","noopFunc"],
    ["abort-current-script","document.addEventListener","window.open"],
    ["prevent-addEventListener","load","detect-modal"],
    ["set-constant","nitroAds.abp","true"],
    ["set-attr","iframe[data-src-cmplz][src=\"about:blank\"]","src","[data-src-cmplz]"],
    ["remove-node-text","script","popundersPerIP"],
    ["set-cookie","dscl","1"],
    ["set-cookie","ppndr","1"],
    ["replace-node-text","script","this.ads.length > this.ads_start","1==2"],
    ["set-constant","HTMLScriptElement.prototype.onerror","undefined"],
    ["prevent-fetch","/clarity|googlesyndication/"],
    ["prevent-window-open","/aff|jump/"],
    ["set-constant","Object.prototype.ads.nopreroll_","true"],
    ["replace-node-text","script","/\\$\\(['\"]\\.play-overlay['\"]\\)\\.click.+/s","document.getElementById(\"mainvideo\").src=srclink;player.currentTrack=0;})})","condition","srclink"],
    ["prevent-setTimeout","getComputedStyle(testAd)"],
    ["prevent-addEventListener","click","doThePop"],
    ["prevent-fetch","thanksgivingdelights"],
    ["abort-on-stack-trace","document.createElement","yes.onclick"],
    ["json-prune","playlist.movie.advertising.ad_server"],
    ["prevent-addEventListener","click","window.open"],
    ["remove-node-text","script","/wpadmngr|adserverDomain/"],
    ["abort-on-property-read","aclib.runPop"],
    ["set-constant","Object.prototype._parseVAST","noopFunc"],
    ["set-constant","Object.prototype.createAdBlocker","noopFunc"],
    ["set-constant","Object.prototype.isAdPeriod","falseFunc"],
    ["json-prune-fetch-response","breaks custom_breaks_data pause_ads video_metadata.end_credits_time","pause_ads","propsToMatch","/playlist"],
    ["json-prune-fetch-response","breaks custom_breaks_data pause_ads video_metadata.end_credits_time","breaks","propsToMatch","/playlist"],
    ["json-prune-fetch-response","breaks custom_breaks_data pause_ads","","propsToMatch","/playlist"],
    ["json-prune","breaks custom_breaks_data pause_ads"],
    ["json-prune","breaks custom_breaks_data pause_ads video_metadata.end_credits_time","pause_ads"],
    ["json-prune","breaks custom_breaks_data pause_ads video_metadata.end_credits_time","breaks"],
    ["remove-node-text","script","==\"]"],
    ["set-constant","URLlist","[]"],
    ["remove-node-text","script","/delete window|popundersPerIP|var FingerprintJS|adserverDomain|globalThis;break;case|ai_adb|adContainer/"],
    ["prevent-window-open","!/^\\/|_self|alexsports|nativesurge/"],
    ["prevent-window-open","/^ [-\\d]/"],
    ["remove-node-text","#text","adinserter"],
    ["json-prune-xhr-response","cue_points","","propsToMatch","/playback"],
    ["remove-node-text","script","'shift']());"],
    ["remove-node-text","script","/probe|adblock|__asPicks/i"],
    ["remove-node-text","script","poroAdblockWall"],
    ["prevent-addEventListener","click","showAdWithLogic"],
    ["json-prune","require.0.3.0.__bbox.require.[].3.1.__bbox.result.data.viewer.sideFeedUnit.nodes.[].new_adverts.nodes.[-].sponsored_data"],
    ["json-prune-xhr-response","data.viewer.sideFeedUnit.nodes.[].new_adverts.nodes.[-].sponsored_data","","propsToMatch","/graphql"],
    ["json-prune","require.0.3.0.__bbox.require.[].3.1.__bbox.result.data.serpResponse.results.edges.[-].rendering_strategy.view_model.story.sponsored_data.ad_id"],
    ["trusted-prevent-dom-bypass","Node.prototype.appendChild","JSON.parse"],
    ["trusted-prevent-dom-bypass","Node.prototype.appendChild","Function.prototype.toString"],
    ["trusted-prevent-dom-bypass","Node.prototype.insertBefore","JSON.parse"],
    ["trusted-prevent-dom-bypass","Node.prototype.insertBefore","Function.prototype.toString"],
    ["trusted-prevent-dom-bypass","Element.prototype.insertAdjacentElement","JSON.parse"],
    ["trusted-prevent-dom-bypass","Element.prototype.insertAdjacentElement","Function.prototype.toString"],
    ["trusted-prevent-dom-bypass","Element.prototype.append","JSON.parse"],
    ["trusted-prevent-dom-bypass","Element.prototype.append","Function.prototype.toString"],
    ["trusted-prevent-dom-bypass","Element.prototype.prepend","JSON.parse"],
    ["trusted-prevent-dom-bypass","Element.prototype.prepend","Function.prototype.toString"],
    ["trusted-prevent-dom-bypass","Element.prototype.before","JSON.parse"],
    ["trusted-prevent-dom-bypass","Element.prototype.before","Function.prototype.toString"],
    ["trusted-prevent-dom-bypass","Element.prototype.after","JSON.parse"],
    ["trusted-prevent-dom-bypass","Element.prototype.after","Function.prototype.toString"],
    ["trusted-prevent-dom-bypass","Node.prototype.appendChild","Object.getOwnPropertyDescriptor"],
    ["trusted-prevent-dom-bypass","Node.prototype.appendChild","XMLHttpRequest.prototype"],
    ["trusted-prevent-dom-bypass","Node.prototype.insertBefore","Object.getOwnPropertyDescriptor"],
    ["trusted-prevent-dom-bypass","Node.prototype.insertBefore","XMLHttpRequest.prototype"],
    ["trusted-prevent-dom-bypass","Element.prototype.after","Object.getOwnPropertyDescriptor"],
    ["trusted-prevent-dom-bypass","Element.prototype.after","XMLHttpRequest.prototype"],
    ["trusted-prevent-dom-bypass","Element.prototype.append","Object.getOwnPropertyDescriptor"],
    ["trusted-prevent-dom-bypass","Element.prototype.append","XMLHttpRequest.prototype"],
    ["trusted-prevent-dom-bypass","Element.prototype.before","Object.getOwnPropertyDescriptor"],
    ["trusted-prevent-dom-bypass","Element.prototype.before","XMLHttpRequest.prototype"],
    ["trusted-prevent-dom-bypass","Element.prototype.insertAdjacentElement","Object.getOwnPropertyDescriptor"],
    ["trusted-prevent-dom-bypass","Element.prototype.insertAdjacentElement","XMLHttpRequest.prototype"],
    ["trusted-prevent-dom-bypass","Element.prototype.prepend","Object.getOwnPropertyDescriptor"],
    ["trusted-prevent-dom-bypass","Element.prototype.prepend","XMLHttpRequest.prototype"],
    ["abort-current-script","Math.random","parseInt(localStorage['\\x"],
    ["remove-node-text","script","adserverDomain","excludes","debugger"],
    ["replace-node-text","script","/window.navigator.brave.+;/","false;"],
    ["prevent-fetch","summerday","length:10","{\"type\":\"cors\"}"],
    ["set-constant","Object.prototype.adService.initialize","noopFunc"],
    ["set-constant","Object.prototype.omidAccessModeRules","{}"],
    ["set-constant","analytics","{}"],
    ["set-constant","_conv_q","{}"],
    ["set-constant","_conv_q.push","noopFunc"],
    ["set-constant","Adman","{}"],
    ["set-constant","Origami","{}"],
    ["set-constant","Origami.fastclick","noopFunc"],
    ["set-constant","Sentry","{}"],
    ["set-constant","fp","{}"],
    ["set-constant","fp.t","noopFunc"],
    ["set-constant","fp.s","noopFunc"],
    ["set-constant","WURFL","{}"],
    ["set-constant","mParticle.Identity.getCurrentUser","noopFunc"],
    ["set-constant","dapTracker","{}"],
    ["set-constant","dapTracker.track","noopFunc"],
    ["set-constant","RISKX","{}"],
    ["set-constant","RISKX.go","noopFunc"],
    ["set-constant","RISKX.setSid","noopFunc"],
    ["set-constant","Sentry.onLoad","noopFunc"],
    ["remove-node-text","script","/join\\(\\'\\'\\)/"],
    ["set-local-storage-item","adshield-analytics-uuid","$remove$"],
    ["set-local-storage-item","/_fa_bGFzdF9iZmFfYXQ=$/","$remove$"],
    ["set-local-storage-item","/_fa_dXVpZA==$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWNjZXB0YWJsZV9hZHM=$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfaXNfYmxvY2tpbmdfYWRz$/","$remove$"],
    ["set-local-storage-item","/_fa_Y2FjaGVfYWRibG9ja19jaXJjdW12ZW50X3Njb3Jl$/","$remove$"],
    ["href-sanitizer","a[href^=\"https://click.linksynergy.com/\"][href*=\"link?id=\"][href*=\"&murl=http\"]","?murl"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"u=http\"]:is([href*=\".com/c/\"],[href*=\".io/c/\"],[href*=\".net/c/\"],[href*=\"?subId1=\"],[href^=\"https://affportal.bhphoto.com/dl/redventures/?\"])","?u"],
    ["href-sanitizer","body a[href*=\"?\"][href*=\"url=http\"]:is([href^=\"https://cc.\"][href*=\".com/v1/otc/\"],[href^=\"https://go.skimresources.com\"],[href^=\"https://go.redirectingat.com\"],[href^=\"https://invol.co/aff_m?\"],[href^=\"https://shop-links.co/link\"],[href^=\"https://track.effiliation.com/servlet/effi.redir?\"],[href^=\"https://atmedia.link/product?url=http\"],[href^=\"https://track.flexlinks\"],[href^=\"https://www.\"][href*=\".com/t/\"],[href*=\".prsm1.com/r?\"],[href*=\".com/click-\"],[href*=\".net/click-\"],a[href*=\".com/t/t?a=\"],[href*=\".com/a.ashx?\"],a[href*=\".dk/t/t?a=\"])","?url"],
    ["href-sanitizer","body a[href*=\"/Proxy.ashx?\"][href*=\"GR_URL=http\"]","?GR_URL"],
    ["href-sanitizer","body a[href*=\"awin1.com/\"][href*=\".php?\"][href*=\"ued=http\"]","?ued"],
    ["href-sanitizer","body a[href*=\"awin1.com/\"][href*=\".php?\"][href*=\"p=http\"]","?p"],
    ["href-sanitizer","body a[rel=\"sponsored nofollow\"][href^=\"https://fsx.i-run.fr/?\"][href*=\"redir=http\"]","?redir"],
    ["href-sanitizer","body a[rel=\"sponsored nofollow\"][href*=\".tradeinn.com/ts/\"][href*=\"trg=http\"]","?trg"],
    ["href-sanitizer","body a[href^=\"https://gate.sc\"][href*=\"?url=http\"]","?url"],
    ["remove-cookie","/_pcid|_pctx|amp_|cX|incap/","when","scroll keydown"],
    ["set-local-storage-item","/amplitude|lastUtms|gaAccount|cX|_ls_ttl/","$remove$"],
    ["set-session-storage-item","_cX_S","$remove$"],
    ["prevent-requestAnimationFrame","cX_atfr"],
    ["remove-cookie","/^ig-|ph_phc_/","when","scroll keydown"],
    ["set-local-storage-item","/^ph_phc_/","$remove$"],
    ["set-session-storage-item","/^ph_phc_/","$remove$"],
    ["remove-cookie","/sc_anonymous_id|sc_tracking_anonymous_id/","when","scroll keydown"],
    ["set-local-storage-item","/sc_tracking_anonymous_id|statsig/","$remove$"],
    ["href-sanitizer","a[href*=\"https://www.dealabs.com/visit/\"][title^=\"https://\"]","[title]"],
    ["set-session-storage-item","nxt_is_incognito","false"],
    ["set-constant","linkfire.tracking","{}"],
  ];
  const HOSTS = {"123moviess.*":[52,76],"18adultgames.com":[176],"2glho.org":[179,217],"45.86.86.235":[63],"4j.com":[47],"adultgamescollector.com":[19],"advtpe.com":[157],"amindi.org":[58],"androidonepro.com":[99],"anibatch.me":[44],"anichin.top":[19],"animez.org":[19],"aniroleplay.com":[242,243,244,245,246,247],"applescoop.org":[183],"arcaxbydz.id":[114],"atdhe.*":[32],"atlantichockeyonline.com":[95],"autobild.de":[56],"balbums.st":[19],"bandle.app":[147],"bloggingawaydebt.com":[8],"blogx.almontsf.com":[59],"boobgirlz.com":[25],"book.trivago.com":[237,238,239],"brainknock.net":[86,177,178],"browardpalmbeach.com":[66],"bubraves.com":[95],"canoe.com":[221],"chanto.jp.net":[242,243,244,245,246,247],"cinemalibero.*":[19,31],"cl1ca.com":[28,55],"classicalradio.com":[124],"cmtracker.net":[102],"courant.com":[267],"cricwatch.io":[86,177,178],"cruciverba.it":[242,243,244,245,246,247],"cryptstream.de":[119],"cwtv.com":[181],"dailyecho.co.uk":[13],"darts-scoring.com":[48],"dealabs.com":[266],"diariodenavarra.es":[79,80],"divinelifestyle.com":[8],"dogfoodadvisor.com":[249],"downsub.com":[15],"dropzy.io":[19],"duellinksmeta.com":[1],"educ4m.com":[149],"embed.hideiframe.com":[19],"en-thunderscans.com":[158],"europixhd.*":[14,19,31,32],"expertplay.net":[127],"fflivegame.com":[185],"firestream.site":[153],"firestream.to":[153,182],"fntimes.com":[242,243,244,245,246,247],"forgee.xyz":[142,163],"fotoblogia.pl":[117],"foxsports.com.au":[51],"fr.streamon-sport.ru":[65],"free-sms-receive.com":[9],"ft.com":[11],"fullfilmizlesene.net":[152],"fussball.news":[30],"gamearter.com":[92,93],"garoetpos.com":[71],"gazzetta.gr":[226],"gazzetta.it":[100],"globalnews.ca":[64],"goodnewsnetwork.org":[8,88,89],"goodreturns.in":[242,243,244,245,246,247],"goprincetontigers.com":[95],"gothunderbirds.ca":[95],"gplastra.com":[87,131],"gra.pl":[104],"grid.id":[103],"gs24.pl":[104],"guhoyas.com":[95],"hancinema.net":[154],"hardcoregamer.com":[48,156],"harshfaucet.com":[109],"healf.com":[261,262,263],"help.cashctrl.com":[227,228],"hivelr.com":[146],"hltv.org":[19],"hmt6u.com":[179,217],"hornyconfessions.com":[113],"hostingunlock.com":[49],"hotcopper.com.au":[54,242,243,244,245,246,247],"huffingtonpost.co.uk":[13],"huffingtonpost.com":[13],"hulu.com":[166,167,168,169,170,171,172,173,174],"hydrax.*":[24],"iceland.co.uk":[230,231,232],"ihdstreams.*":[86,177],"informer.com":[17],"iporntv.net":[90],"iusm.co.kr":[242,243,244,245,246,247],"jacksonguitars.com":[223],"javball.com":[0,35],"javfc2.xyz":[19,101,159,160,161],"jokersportshd.org":[155],"journaldemontreal.com":[257,258,259,260],"justembeds.xyz":[19],"justjared.com":[8],"katmoviehd.*":[121],"khoaiphim.com":[120],"kurashiru.com":[242,243,244,245,246,247],"lecturisiarome.ro":[8],"linkjust.com":[28],"linkos.*":[19],"livemint.com":[235,236],"lordchannel.com":[122],"m4u.*":[19],"mediaset.es":[125],"megafile.io":[73],"merkur.de":[21],"midhudsonnews.com":[242,243,244,245,246,247],"minutolivre.com":[50],"mlsbd.co":[19,145],"mov2day.*":[14],"movieon21.*":[19],"mylust.com":[29,39],"n.fcd.su":[110],"nbcsports.com":[234],"neoteo.com":[67],"nicekkk.com":[123],"ohmymag.*":[11],"ohmymag.com":[37],"ohorse.com":[69],"omuzaani.me":[218,219,220],"onifile.com":[27],"otakuindo.*":[22],"overwatchporn.xxx":[111,112],"pa1n.xyz":[113],"pacersports.com":[95],"palabr.as":[242,243,244,245,246,247],"pastetot.com":[19],"penis-bilder.com":[81],"pesprofessionals.com":[10],"photooxy.com":[118],"platform.autods.com":[224,225],"player.pcgames.de":[98],"pobre.*":[19,70],"pornhoarder.*":[164],"pornhoarder.net":[19,165],"porno-baguette.com":[150,151],"pornsocket.com":[34],"porofessor.gg":[184],"portbermudawebcam.com":[72],"rasoi.me":[113],"ravenscans.com":[63],"roaringapps.com":[229,240],"sandiegouniontribune.com":[105,267],"sansat.link":[23],"satdl.com":[132,133],"scopateitaliane.it":[29],"sevenst.us":[94],"sexseeimage.com":[140],"sexybabes.club":[38,91],"sfajacks.com":[95],"sfastwish.com":[42],"short-url.link":[27,62],"shrib.com":[82],"simsdom.com":[19,77],"sizecharts.net":[180],"smartcharts.net":[233],"smarturl.it":[268],"songs.*":[31],"soundcloud.com":[256,264,265],"southfreak.*":[19],"space.com":[248,249,250,251,252,253],"sport-passion.fr":[250,254,255],"sportitalialive.com":[106],"sshkit.com":[129],"startseite.to":[12],"statisticsanddata.org":[148],"stream.nbcsports.com":[45],"suanoticia.online":[27],"tarjetarojatvonline.*":[40,41],"tarnkappe.info":[115],"tbsradio.jp":[242,243,244,245,246,247],"techhx.com":[68],"techtobo.com":[97],"tennisactu.net":[60],"thecozyapron.com":[43],"theendlessmeal.com":[43],"thesciencetoday.com":[175],"theshedend.com":[96],"thestreameast.*":[12,83,84,85,86],"thurrott.com":[61],"ticonsiglio.com":[26],"timesnewsgroup.com.au":[141],"tip.etip-staging.etip.io":[241],"totalfuckmovies.com":[74,75],"tpb.*":[78],"tr.link":[107,108],"tranny.one":[16,18,32],"tromcap.com":[113],"truesteamachievements.com":[153],"tubemania.org":[19],"tvn24.pl":[162],"ucfknights.com":[95],"ultimate-guitar.com":[144],"unlimitedfiles.xyz":[19],"urlcero.*":[16,36],"usatoday.com":[11],"utepminers.com":[95],"uyeshare.cc":[19,130],"video.gazzetta.it":[126,222],"vik1ngfile.site":[46],"vikingf1le.us.to":[46],"voxfm.pl":[9],"wallpaperaccess.com":[27],"wapkiz.com":[50],"web.facebook.com":[2,3,4,5,6,7,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216],"web1s.asia":[87,128],"webmatrices.com":[20],"wkutickets.com":[95],"wkyc.com":[53],"www.facebook.com":[2,3,4,5,6,7,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216],"x86.co.kr":[143],"xfeed.com":[46],"xgroovy.com":[116],"xhamster8.*":[134,135,136,137,138,139],"xhdate.world":[134,135,136,137,138,139],"xhtree.com":[134,135,136,137,138,139],"xxxtubenote.com":[1,57],"yiv.com":[33],"youjizz.com":[1],"yummytummyaarthi.com":[8,88,89]};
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
