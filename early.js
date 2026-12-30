// AdShield - https://github.com/vensemble/adshield
// Copyright (C) 2026 vensemble and AdShield contributors. SPDX-License-Identifier: GPL-3.0-only. See NOTICE.md
'use strict';
// The usual names of ad boxes and cookie banners: '.class', '#id' or '<tag'. Selectors of the filter lists with one of these
// names are sent to a page as soon as it starts, before it is looked through, so such boxes are never drawn.
// Only the lists decide what is hidden: a name without a filter does nothing, and exceptions for a site still count.
const EARLY = `
#AdContainerTop #ad-box #ad-slot #ad-slot1 #ad-slot2 #ad-slot4 #ad-top #ad-wrapper #ad_banner #ad_bnr_atf_01 #ad_container #ad_rect_btf_01
#ad_rect_btf_02 #ad_slot #ad_top #ad_wrapper #adbox #adchoicesBtn #adcontainer #ads-banner #ads-container #ads-slot #ads-top #ads-wrapper #ads_banner
#ads_box #ads_container #ads_top #ads_wrapper #adscontainer #adslot1 #adslot2 #adslot3 #adslot4 #adslot5 #adslot6 #adslot7 #adslot_1 #adslot_2
#adslot_left #adslot_rect #adslot_top #adtop #adv-BoxP #adv-Middle1 #adv-Middle2 #adv-Top #advert-banner #advert-box #advert-top #advert-wrapper
#advert_banner #advert_box #advert_container #advert_top #adverttop #adwrapper #banner-ad #banner-ad-container #cookie-alert #cookie-banner
#cookie-law-bar #cookie-law-info-bar #cookiebanner #cookiebar #cookielaw-bar #cookienotice #cookiepopup #didomi-notice #gdpr-banner #gdpr-cookie
#gdpr-cookieNotice #gdprbanner #gdprcookie #gdprcookiealert #gdprcookiepopup #google-ad #google-ads #google-adsense #google-adwords #google_ad_1
#google_ad_2 #google_ad_3 #google_ad_container #google_ad_slot #google_ads #google_ads_1 #google_ads_box #google_ads_frame #google_ads_frame1_anchor
#google_ads_frame2_anchor #google_ads_frame3_anchor #google_ads_frame4_anchor #google_ads_frame5_anchor #google_ads_frame6_anchor #google_adsense
#google_adsense_ad #googlead #googlead2 #googleadleft #googleads #googleads1 #googleadsense #googleadstop #m-banner-bannerAd #mgid-container
#mgid_iframe #moove_gdpr_cookie_info_bar #onetrust-banner-sdk #onetrust-consent-sdk #outbrain #outbrain-id #outbrain-section #outbrain-wrapper
#outbrain1 #outbrainAdWrapper #outbrainWidget #outbrain_widget_0 #taboola #taboola-ad #taboola-adverts #taboola-below #taboola-below-article-1
#taboola-below-disco-board #taboola-below-main-column #taboola-belowarticle #taboola-bottom #taboola-bottom-main-column #taboola-div
#taboola-homepage-thumbnails #taboola-horizontal-toolbar #taboola-in-feed-thumbnails #taboola-newsletter #taboola-placeholder #taboola-right-rail
#taboola-right-rail-express #taboola-text-2-columns-mix #taboola-vid-container #taboola-widget-wrapper #taboolaContainerWrapper_0 #taboola_bottom
#taboola_responsive_wrapper #taboola_side #taboola_wrapper #top-ad #top-ad-banner #top-ad-container #top-ad-slot #top-ad-wrapper .Ad .Ad--loading
.Ad--sidebar .AdSense .OUTBRAIN .ad .ad--container .ad--footer .ad--mid-content .ad--outstream .ad--rail .ad--section .ad--wrapper .ad-300
.ad-banner-wrapper .ad-block .ad-body .ad-bottom .ad-callout-wrapper .ad-center .ad-content .ad-frame .ad-giga .ad-google .ad-holder .ad-item
.ad-label .ad-leaderboard .ad-links .ad-mobile .ad-mpu .ad-section .ad-sidebar .ad-slot .ad-slot--mostpop .ad-slot--mpu-banner-ad .ad-slot--rendered
.ad-slot--top-above-nav .ad-slot-banner .ad-slot-container .ad-slot-header .ad-slot-inview .ad-slotRg .ad-slotRgc .ad-slot__oas .ad-stickyhero
.ad-stickyhero-enable-mobile .ad-top .ad-w-300 .ad-w-728 .ad-w-970 .ad-wireframe .ad-wrap .ad-wrapper .adArea .adBox .adColumn .adContent .adHolder
.adLabel .adLeaderboard .adPlaceholder .adRenderer .adSense .adSlot .adSlotHeaderContainer .adSpace .adTop .adUnit .adWrap .adWrapper .adZone .ad_area
.ad_banner .ad_block .ad_bottom .ad_box .ad_container .ad_content .ad_holder .ad_label .ad_leaderboard .ad_placeholder .ad_row .ad_sidebar .ad_slot
.ad_space .ad_top .ad_wrap .ad_wrapper .ad_zone .adarea .adbannertop .adbottom .adbtn .adholder .adplaceholder .adpopup .ads .ads-banner
.ads-bilboards .ads-block .ads-bottom .ads-box .ads-content .ads-holder .ads-label .ads-leaderboard .ads-left .ads-placeholder .ads-right .ads-sidebar
.ads-top .ads-wrap .ads-wrapper .ads-zone .adsArea .adsBanner .adsBlock .adsBottom .adsLabel .adsSpacing .adsTop .adsWrap .ads_area .ads_banner
.ads_block .ads_box .ads_container .ads_content .ads_holder .ads_label .ads_leaderboard .ads_placeholder .ads_sidebar .ads_slot .ads_top .ads_unit
.ads_wrap .ads_wrapper .adsarea .adsblock .adsbottom .adsbygoogle .adscontainer .adsidebar .adsleaderboard .adslot .adslot970 .adslotMid .adslot_1
.adslot_1m .adslot_2 .adslot_2m .adslot_3 .adslot_300 .adslot_3d .adslot_3m .adslot_4 .adslot_728 .adslot_popup .adslot_side1 .adslothead .adslotleft
.adslotright .adspace .adstop .adszone .adtop .adunit .adunit-wrapper .advert .advert-banner .advert-block .advert-bottom .advert-box
.advert-container .advert-content .advert-label .advert-leaderboard .advert-placeholder .advert-sidebar .advert-top .advert-unit .advert-wrap
.advert-wrapper .advertBanner .advertBlock .advertBottom .advertBox .advertContainer .advertSlot .advertWrapper .advert_area .advert_banner
.advert_block .advert_box .advert_container .advert_label .advert_leaderboard .advert_top .advert_wrapper .advertbox .advertisement
.advertisement-block .advertisement-bottom .advertisement-box .advertisement-container .advertisement-content .advertisement-holder
.advertisement-label .advertisement-leaderboard .advertisement-placeholder .advertisement-sidebar .advertisement-space .advertisement-top
.advertisement-wrapper .advertisementBanner .advertisementBlock .advertisementBox .advertisementContainer .advertisementLabel .advertisementTop
.advertisement_box .advertisement_container .advertisement_top .advertisement_wrapper .advertisementwrap .advertlabel .advertspace .adverttop .adwrap
.adzone .amp-ad .banner-ad-block .banner-ad-container .banner-ad-label .banner-ad-skeleton-box .banner-ad-space .banner-ad-wrap .banner-ad-wrapper
.bannerAd .bannerAdContainer .bannerAdLeaderboard .bannerAdSidebar .bannerAdWrap .banner_ad_container .banner_ad_leaderboard .banner_ad_wrapper
.block--ad .bottom-ad .boxad .card--article-ad .cc-banner .cmp-app_gdpr .contentAd .contentAds .cookie-banner .cookie-bar .cookie-consent
.cookie-law-bar .cookie-law-info-bar .cookie-notice .cookie-popup .cookiebanner .cookiebar .cookieconsent .cookielaw-bar .cookienotice .cookies
.dfp-leaderboard-container .dfp-slot .display-ad .display-ad-block .displayAd .displayAdSlot .displayAdUnit .dotcom-ad .fig-ad-content .footer-ad
.footer-ad-unit .footer-ad-wrap .footerAd .footerAdUnit .footerAdWrapper .footerAdslot .footer_ad .footer_ad_container .gdpr-banner .gdpr-cookieNotice
.gdpr-cookie_message .gdpr-cookiebanner .gdpr-cookies .gdprcookie_blocker .google-ad .google-ad-block .google-ad-container .google-ad-content
.google-ad-placeholder .google-ad-sidebar .google-ad-space .google-ads .google-ads-bottom .google-ads-container .google-ads-leaderboard
.google-ads-sidebar .google-ads-wrapper .google-adsense .googleAd .googleAdBox .googleAdContainer .googleAdWrapper .googleAds .googleAdsContainer
.google_ad .google_ad_container .google_ad_label .google_ad_wide .google_add .google_admanager .google_ads .google_ads_content .google_ads_sidebar
.google_adsense .google_adsense1 .google_adsense_footer .googlead .googleadArea .googleadbottom .googleadcontainer .googleaddiv .googleads
.googleadsense .googleadsrectangle .googleadv .googleadvertisement .googleadwrap .header-ad .header-ad-area .header-ad-banner .header-ad-box
.header-ad-container .header-ad-holder .header-ad-space .header-ad-top .header-ad-wrap .header-ad-wrapper .header-ad-zone .header-adbanner
.header-adbox .header-adspace .headerAd .headerAdBanner .headerAdContainer .headerAdWrapper .headerAdspace .header_ad .header_ad_space .header_adspace
.homepage__native-ad .js-ad .js-ad-slot .m-ad .masthead-ad .mgid-wrapper .mgid_3x2 .native-ad .native-ad-container .native-ad-slot .nativeAd
.native_ad .native_ad_wrap .onet-ad .onetrust-pc-dark-filter .outbrain .outbrain-ad-slot .outbrain-ad-units .outbrain-ads .outbrain-bg .outbrain-bloc
.outbrain-content .outbrain-group .outbrain-module .outbrain-placeholder .outbrain-recommended .outbrain-widget .outbrain-wrap .outbrain-wrapper
.outbrainAdHeight .outbrainWidget .outbrain__main .outbrain_container .outbrain_skybox .outbrainad .outbrainbox .partner-ad .rectangle_ad
.revcontent-wrap .section-ad .section_ad .sidebar-ad .sidebar-ad-area .sidebar-ad-box .sidebar-ad-container .sidebar-ad-label .sidebar-ad-slot
.sidebar-ad-top .sidebar-ad-wrapper .sidebar-adbox .sidebarAd .sidebar_ad .sidebar_ad_container .sidebar_ad_holder .sidebar_ad_leaderboard .sky_ad_top
.sponsored-post .sticky-ad .sticky-ad-bottom .sticky-ad-container .sticky-ad-wrapper .sticky-ads .stickyAd .stickyAdWrapper .sticky_ad_sidebar
.sticky_ad_wrapper .taboola .taboola-above-article .taboola-ad .taboola-banner .taboola-block .taboola-bottom-adunit .taboola-container .taboola-frame
.taboola-general .taboola-in-plug-wrap .taboola-inbetweener .taboola-item .taboola-like-block .taboola-module .taboola-placeholder .taboola-recommends
.taboola-sidebar .taboola-sidebar-container .taboola-skip-wrapper .taboola-vertical .taboola-widget .taboola-wrapper .taboolaArticle .taboolaDiv
.taboolaHeight .taboola__container .taboola_blk .taboola_body_ad .taboola_container .taboola_lhs .taboola_module .taboolaads .taboolaloader .top-ad
.top-ad-area .top-ad-block .top-ad-container .top-ad-content .top-ad-sidebar .top-ad-slot .top-ad-space .top-ad-unit .top-ad-wrap .top-ad-wrapper
.top-ad-zone .top-adbox .top-adspace .top-banner-ad-container .top-item-ad .topAd .topAdBanner .topAdBlock .topAdContainer .topAdWrap .topAdWrapper
.top_ad .top_ad_banner .top_ad_holder .top_ad_label .top_ad_wrap .top_ad_wrapper .top_adspace .trc-content-sponsored .trc-first-recommendation
.trc-spotlight-first-recommendation .trc_excludable .trc_rbox .trc_rbox_border_elm .trc_rbox_div .trc_related_container .trc_spotlight_item
.truste_box_overlay .truste_cm_outerdiv .truste_overlay .ue-c-ad .video-ad-bottom .video-ad-container .video-ad-content .video_ad .widget-ads <ad-slot
<amp-ad <amp-embed <cookie-bar <cookie-notice <cookie-popup <gdpr-cookies
`;
