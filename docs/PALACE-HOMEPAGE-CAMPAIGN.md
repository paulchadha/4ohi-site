# Palace homepage campaign

This campaign is limited to the 4ohi.com homepage. The normal navigation, product shelf, studio links, and ongoing news remain available through Enter site. The approved Palace milestone article remains public at `news-palace-first-release.html`; do not remove or rewrite the historical article when the campaign changes.

- `pending`: public Android submission announcement, no store install link.
- `live`: after verifying that the production Palace listing is public and purchasable/installable, use the gold launch edition and direct Play link. Record `liveAt` as an ISO UTC timestamp when rolling it out.
- `off`: after about 30 days of the launch edition, restore the evergreen homepage. Preserve `liveAt` as evidence.

On a clean checkout of current origin/main, edit only `content/palace-home-campaign.json` and run:

```text
node scripts/build-site.mjs --homepage-only
node --test scripts/homepage-leaderboard-link.test.mjs
```

Commit only the phase config and generated homepage, then publish to the existing main branch and verify 4ohi.com serves the expected phase. The homepage-only generator preserves the shared shell and does not regenerate legal or news pages. Check the regular site and news link after every change.
