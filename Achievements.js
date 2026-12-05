window.NewsExpansionModules = window.NewsExpansionModules || {};

window.NewsExpansionModules.initAchievements = function (mod) {
  new Game.Achievement(
    "Oddly Specific",
    "Bake at least <b>437 cookies</b>.",
    [0, 5]
  );

  new Game.Achievement(
    "Breaking News!",
    "See a headline added by the <b>News Expansion Mod</b>.",
    [27, 7]
  );

  new Game.Achievement(
    "Tabloid Addiction+",
    "Click on the News Ticker <b>100 times</b>.",
    [27, 7]
  );

  let goldenAch = new Game.Achievement(
    "Too Much Golden Cookies",
    "Click <b>77,777 golden cookies</b>.",
    [27, 6]
  );
  goldenAch.pool = "shadow";

  let unpronounceableAch = new Game.Achievement(
    "Unpronounceable",
    "Reach <b>7.3e189</b> (or 7.3 unsexagintillion) cookies.",
    [12, 0]
  );
  unpronounceableAch.pool = "shadow";

  let readerAch = new Game.Achievement(
    "A Really Good Reader",
    "Get the <b>'A really good guide book'</b> item. Usually unobtainable.",
    [22, 12]
  );
  readerAch.pool = "shadow";

  let doomAch = new Game.Achievement(
    "Doomscroller",
    "Click on the News Ticker <b>200 times</b>.",
    [27, 7]
  );
  doomAch.pool = "shadow";

  let keyboardAch = new Game.Achievement(
    "Keyboard Catastrophe",
    "Name your bakery without W, R, and any vowels.",
    [11, 0]
  );
  keyboardAch.pool = "shadow";

  // Ensure every achievement has its display description (ddesc) populated
  const modAchievements = [
    "Oddly Specific",
    "Breaking News!",
    "Tabloid Addiction+",
    "Too Much Golden Cookies",
    "Unpronounceable",
    "A Really Good Reader",
    "Doomscroller",
    "Keyboard Catastrophe"
  ];

  for (const name of modAchievements) {
    if (Game.Achievements[name]) {
      Game.Achievements[name].ddesc = Game.Achievements[name].baseDesc;
    }
  }

  Game.registerHook("check", () => {
    // Normal achievements
    if (Game.cookiesEarned >= 437) {
      Game.Win("Oddly Specific");
    }
    if (Game.Ticker && Game.Ticker.includes("437")) {
      Game.Win("Breaking News!");
    }
    if (Game.tickerClicks >= 100) {
      Game.Win("Tabloid Addiction+");
    }

    // Shadow achievements
    if (Game.goldenClicks >= 77777) {
      if (!Game.HasAchiev("Too Much Golden Cookies")) {
        Game.Notify(
          "Grinding",
          "You really waited for those gold cookies? Well you truly earn respect... if you're not a cheater.",
          [27, 6]
        );
      }
      Game.Win("Too Much Golden Cookies");
    }

    if (Game.Has("A really good guide book")) {
      if (!Game.HasAchiev("A Really Good Reader")) {
        Game.Notify(
          "Unobtainable",
          "How did you get this achievement? This is basically impossible, either you cheated using the console or opensesame, you don't really deserve this, you cheater.",
          [22, 12]
        );
      }
      Game.Win("A Really Good Reader");
    }

    if (Game.cookiesEarned >= 7.3e189) {
      if (!Game.HasAchiev("Unpronounceable")) {
        Game.Notify(
          "Dedicated",
          "Well, wow, you really dedicated your life to get this achievement, eh? Well you have 100% bragging rights about it... well if you didn't cheat.",
          [12, 0]
        );
      }
      Game.Win("Unpronounceable");
    }

    if (Game.tickerClicks >= 200) {
      if (!Game.HasAchiev("Doomscroller")) {
        Game.Notify(
          "NewsTube",
          "You're really making this like YouTube huh, at least you don't need another app/tab to waste RAM space on. (if you're a pc player)",
          [27, 7]
        );
      }
      Game.Win("Doomscroller");
    }

    // Keyboard Catastrophe: only letters allowed are consonants except W and R
    const cleanName = Game.bakeryName.trim();
    if (cleanName.length > 0 && /^[b-df-hj-np-tv-xz ]+$/i.test(cleanName)) {
      if (!Game.HasAchiev("Keyboard Catastrophe")) {
        Game.Notify(
          "Broken Keys",
          "Your W, R, and vowel keys are completely gone. At least your bakery still works.",
          [11, 0]
        );
      }
      Game.Win("Keyboard Catastrophe");
    }
  });
};
