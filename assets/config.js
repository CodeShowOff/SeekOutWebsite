/**
 * SeekOut Marketing Site Configuration
 * Update these URLs before deploying to production.
 */
window.SEEKOUT_SITE_CONFIG = {
  // Base origin of your deployed @helpnearby/server instance (hosts /privacy, /terms, /s/:token)
  // Default points to local server dev port when previewing locally, or replace with your production URL.
  serverOrigin:
    window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost"
      ? "http://localhost:3001"
      : "https://helpnearby.app",

  // Direct Android APK GitHub Releases link
  androidApkUrl: "https://github.com/CodeShowOff/SeekOutWebsite/releases",

  // Replace with your iOS TestFlight or App Store link when published
  iosAppUrl: "",

  // Direct support / early-access contact email
  contactEmail: "mail.helpnearby@gmail.com",
};
