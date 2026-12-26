# AdSense on euprimeserwis.pl

The site loads Google's asynchronous AdSense script for verification. The manual ad units are off by default. Auto ads are controlled separately in AdSense. These are public Next.js build variables. Use hosting settings and rebuild after each change. Never put passwords or private API keys here.

## Verify the domain first

1. The script, account meta tag and ads.txt use `ca-pub-2231891160514386` by default. Only set `NEXT_PUBLIC_ADSENSE_CLIENT` to override the publisher. Leave both manual placement switches below off during verification.
2. Deploy. Check the google-adsense-account meta tag and [ads.txt](https://euprimeserwis.pl/ads.txt) against your account. The route assumes one direct Google seller. Merge records first if you use other sellers.
3. Complete any required publisher profile or payment tasks in AdSense. Verify ownership, confirm the domain status and request review when the account is ready. Check the company details, privacy notice and dated articles before publishing. The stories page contains illustrative examples.

## Enable ads after approval

Publish a Google-certified message through AdSense Privacy & messaging for the correct domain. Configure applicable regional choices including the EEA, UK and Switzerland. Use https://euprimeserwis.pl/privacy as the privacy URL. Verify the message, refusal and revocation in a controlled test. The footer links to the disclosure until Google’s consent API supplies the revocation control. This works independently of manual ad slots. The AdSense tag loads Google's messaging platform. The switch below only records readiness, it does not obtain consent itself. Leave Auto ads off so placement and page exclusions remain under application control.

Set these additional build variables in the production environment only.

| Variable | Value |
| --- | --- |
| NEXT_PUBLIC_ADSENSE_SLOT | Your 10-digit responsive display unit ID |
| NEXT_PUBLIC_ADSENSE_ARTICLE_SLOT | Optional second responsive display unit ID for mid-article and lower homepage placements |
| NEXT_PUBLIC_ADSENSE_CMP_READY | true once the message has been published |
| NEXT_PUBLIC_ADSENSE_ENABLED | true once the site is approved |

Verify with the [Google messaging test parameters](https://developers.google.com/funding-choices/fc-api-docs) and browser developer tools. Check that declining and revisiting choices works before general release. Do not click live ads. Disable the last flag and rebuild to pause ads.

## Placement and measurement

The homepage has two placements. Long articles can show a mid-article unit and an end unit. Short articles and information pages have one after the main content. Policies have no manual units. Listings show a unit after six items when there are enough results. Contact and error pages have no units. Ad requests are deferred until near the viewport. Unfilled units collapse.

Compare page RPM, viewability, page views per visit and layout shifts by device and page type over comparable periods. Change one placement at a time. Revenue depends on audience, demand, traffic, consent and fill. No approval or RPM is guaranteed.

[Publisher policies](https://support.google.com/adsense/answer/10502938) · [Consent requirements](https://support.google.com/adsense/answer/13554116) · [ads.txt](https://support.google.com/adsense/answer/12171612)
