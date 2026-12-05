window.NewsExpansionModules = window.NewsExpansionModules || {};

window.NewsExpansionModules.initAchievements = function (mod) {
  new Game.Achievement(
    "Oddly Specific",
    "Bake at least <b>437 cookies</b>.<q>Scientists still don't know why this number matters.</q>",
    [0, 5]
  );

  Game.registerHook("check", () => {
    if (Game.cookiesEarned >= 437) {
      Game.Win("Oddly Specific");
    }
  });
};
