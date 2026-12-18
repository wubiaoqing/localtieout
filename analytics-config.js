// LocalTieout usage measurement — configuration.
// Enabled: GoatCounter site code "localtieout" (https://localtieout.goatcounter.com).
// While goatcounterCode is empty, nothing is loaded and no usage data is sent anywhere.
//
// To enable (after creating a free GoatCounter account and site):
//   1. Set goatcounterCode to your site code, e.g. "localtieout" for https://localtieout.goatcounter.com
//   2. Allow GoatCounter in the CSP (public/_headers), see operations/README.md.
//   3. Update privacy.html to say analytics is active.
window.LT_ANALYTICS = {
  goatcounterCode: "localtieout",
};
