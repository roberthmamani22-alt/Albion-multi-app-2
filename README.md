# Albion MultiApp 2.0 — starter reconstruction

New Expo + React Native + TypeScript project. Target server: Americas (West). All tools are free; there is no purchase or subscription module.

## Current working foundation
- Offline production-return calculator (LPB -> return rate).
- Refining bonus-city presets and optional Focus bonus.
- Generic crafting profit calculator with material return, station cost, tax and setup fee.
- Transport/arbitrage profit and ROI calculator.
- On-demand market price lookup using Albion Online Data Project Americas API.
- Dark, mobile-first UI and tabs.

## Run

```bash
npm install
npx expo start
```

For Android build, configure EAS or local Android tooling and run `npx expo run:android`.

## Important accuracy notes
- Missing market prices are not treated as zero.
- Community market data is player-submitted and can be incomplete or stale.
- The crafting screen currently uses a generic material line, not a complete recipe database. Do not use it as an authoritative profit quote until item recipes, returnable inputs, city/category bonuses, station nutrition/fees, item value, taxes and daily bonuses are populated from a versioned game-data source.
- The initial refining city presets follow the commonly documented royal-city refining specialties: wood/Fort Sterling, fiber/Lymhurst, stone/Bridgewatch, hide/Martlock, ore/Thetford. Hideouts/islands require user-entered bonus values.
- API calls are on demand to avoid excessive requests and respect rate limits. Cache and backoff should be added before public release.

## Planned modules
1. Versioned item/recipe dataset and full item search.
2. Multi-material refining and crafting bill of materials.
3. City-to-city market comparison, buy/sell order selection, history charts.
4. Black Market comparison and transport route planner.
5. Focus efficiency and specialization profiles.
6. Inventory, saved calculations, watchlists and price alerts.
7. Import/export and Spanish/English/Portuguese localization.

## APK reconstruction notes
The supplied APK is Expo-based (`assets/app.config` reports Expo, package `com.albionmultiapp`, version 1.1.9) and contains a Hermes Android bundle. This is compiled application code, not the original editable project. This repository is a clean rebuild, not a recovered copy of the lost source. Original assets and screens still need extraction/review before claiming feature parity.
