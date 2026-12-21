const splashSeenKey = "laBellaSplashSeen";

if (sessionStorage.getItem(splashSeenKey) === "1") {
  document.documentElement.classList.add("splash-seen");
} else {
  sessionStorage.setItem(splashSeenKey, "1");
  window.addEventListener("load", () => {
    const splashScreen = document.getElementById("splashScreen");
    if (splashScreen) {
      window.setTimeout(() => splashScreen.classList.add("is-hidden"), 2400);
    }
  });
}
