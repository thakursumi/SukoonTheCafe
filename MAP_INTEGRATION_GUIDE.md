# Sukoon The Cafe — Map Integration Guide (Phase 10)

- **Zero Paid APIs Introduced:** Uses existing free Google Maps embed URLs (`https://www.google.com/maps?q=<lat>,<lng>&z=17&output=embed`), Google Maps CID place links (`https://www.google.com/maps?cid=<cid>`), and Directions deep links (`https://www.google.com/maps/dir/?api=1&destination=<lat>,<lng>`). No API keys or billing credentials required in frontend code.
- **Performance Optimization:** Only **1** lazy iframe mounts on `/locate-us/` at a time (switching selection remounts `key={selectedOutlet.slug}`), preventing 4× iframe overhead on mobile data.
- **Fallback Protection:** Loading backdrop displays `"Loading Google Maps pin for <City>…"` underneath the iframe; Directions and Google Maps external links remain completely usable if iframes are blocked.
- **Future Upgrade Path (Optional):** If interactive multi-pin custom styling is ever desired, either Google Maps JavaScript API (requires billing-enabled API key restricted by HTTP referrer) or Leaflet + OpenStreetMap tiles (free, zero key) can consume `OUTLETS` lat/lng coordinates directly with zero data changes.
- **Known Existing Warning (`ISS-027`):** Legacy `?q=...&output=embed` URLs perform a `301` redirect internally inside Google Maps; upgrading to canonical Maps Embed API requires an owner-supplied API key.
