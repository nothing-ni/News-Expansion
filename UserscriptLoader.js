var loadInterval = setInterval(function () {
  const Game = unsafeWindow.Game;
  if (Game && Game.ready) {
    clearInterval(loadInterval);
    Game.LoadMod("https://nothing-ni.github.io/News-Expansion/NewsExpansionMain.js");
  }
}, 1000);
