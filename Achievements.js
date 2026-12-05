window.NewsExpansionModules = window.NewsExpansionModules || {};

window.NewsExpansionModules.initAchievements = function (mod) {
  new Game.Achievement(
    "Oddly Specific",
    "Bake at least 437 cookies.",
    [0, 5]
  );
  new Game.Achievement(
    "Breaking News!",
    "Read a headline that is made by the News Expansion Mod.",
    [27, 7]
  )
  new Game.Achievement(
    "Tabloid Addiction+",
    "Click on the News Ticker 100 times.",
    [27, 7]
  )

  let goldenAch = new Game.Achievement(
    "Too Much Golden Cookies",
    "Click 77,777 golden cookies.",
    [27, 6]
  );
  goldenAch.pool = "shadow";

  let unpronounceableAch = new Game.Achievement(
    "Unpronounceable",
    "Reach 7.3e189 (or 7.3 unsexagintillion) cookies.",
    [12, 0]
  );
  unpronounceableAch.pool = "shadow";

  let readerAch = new Game.Achievement(
    "A Really Good Reader",
    "Get the 'A really good guide book' item. Usually unobtainable.",
    [22, 12]
  );
  readerAch.pool = "shadow";

  let doomAch = new Game.Achievement(
    "Doomscroller",
    "Click on the News Ticker 200 times.",
    [27, 7]
  )
  doomAch.pool = "shadow";

  let keyboardAch = new Game.Achievement(
    "Keyboard Catastrophe",
    "Name your bakery name without W, R, and any vowels.",
    [11, 0]
  )
  keyboardAch.pool = "shadow";

  Game.registerHook("check", () => {
    // Normal achievements
    if (Game.cookiesEarned >= 437) {
      Game.Win("Oddly Specific");
    }
    if (Game.Ticker.includes(437)) {
      Game.Win("Breaking News!");
    }
    if (Game.TickerClicks >= 100) {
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

    if (Game.TickerClicks >= 200) {
      if (!Game.HasAchiev("Doomscroller")) {
        Game.Notify(
          "NewsTube",
          "You're really making this like YouTube huh, at least you dont need another app/tab to waste RAM space on. (if you're a pc player)",
          [27, 7]
        );
      }
      Game.Win("Doomscoller");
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
