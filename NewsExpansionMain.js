var lastCompatibleVersion = 2.058;

var scriptElement =
  document.getElementById("newsExpansionScript") ||
  document.getElementById("modscript_news_expansion");

var scriptSrc = scriptElement ? scriptElement.getAttribute("src") : null;
var baseUrl = scriptSrc
  ? scriptSrc.replace(/\/NewsExpansion\.js$/, "")
  : "https://nothing-ni.github.io/News-Expansion/";

var NewsTicker = {
  baseUrl: baseUrl,
  branch: "Main-",
  version: "1.0.0",
};

Game.registerMod("news_expansion", {
  init: function () {
    if (Game.version > lastCompatibleVersion) {
      console.warn(
        "WARNING: The Cookie Clicker version (" +
          Game.version +
          ") is newer than this News Expansion version (tested up to " +
          lastCompatibleVersion +
          "). Unexpected bugs may occur."
      );
    }

    const things = [
        "eat cookies",
        "bake cookies",
        "pay taxes",
        "use a keyboard",
        "spell 'cookie'",
        "count to ten",
        "do something",
        "exist",
        "why he was in a coma",
        "feel",
        "sleep",
        "wake up",
        "remember how to smile",
        "remember his own name",
        "understand gravity",
        "count cookies",
        "stop buying grandmas",
    ];
    const topics = [
        "your cookies",
        "your grandmas",
        "the moon",
        "cookie economics",
        "wizard towers",
        "why cookies exist",
        "grandma electing mayor"
    ];
    const governmentTopics = [
        "the moon",
        "a second moon",
        "living cookies",
        "sentient grandmas",
        "wizard towers",
        "cookie-powered capitalism",
        "infinite cookies",
        "a cookie singularity",
        "an interplanetary bakery",
        "whatever is happening in your factory"
    ];

    console.log(
      [
        `News: Local YouTuber makes a ${Math.floor(Math.random() * 60) + 1}-minute documentary about ${topics[Math.floor(Math.random() * topics.length)]}.`,
        "News: The Supreme Court debates whether adding the News Expansion mod was a good idea.",
        "News: 'I love cookies,' says celebrity who craves cookies every morning.",
        "News: Supposedly, someone hates cookies?! Researchers are investigating who it is.",
        `Man wakes up from coma, forgets how to ${things[Math.floor(Math.random()*things.length)]}.`,
        `The government is researching how you made ${governmentTopics[Math.floor(Math.random() * governmentTopics.length)]}.`,
        "News: Some people say that News Expansion was a waste of time. Violence escalates.",
        "News: Man says 'it's just a dream'. Everyone thinks he's crazy.",
        "An influencer is trying to find a weakness in your cookies to post a video about it.",
        "Today is Cookie Day!",
        "The Earth is made of chocolate.",
        "News: Cookies now more popular than vegetables. Nobody surprised.",
        "News: Grandma elected mayor. Promises more cookies for everyone.",
        "News: Scientists discover traces of cookies in the atmosphere.",
        "News: International cookie reserves reach record highs.",
        `News: Cookie-related accidents increase by ${Math.floor(Math.random() * 300) + 1}%.`,
        "News: Moon found suspiciously covered in cookies.",
        "News: Researchers confirm cookies may be addictive. Bakers rejoice.",
        "News: Local baker refuses to explain where the cookies come from.",
        "News: Cookie shortage solved by making more cookies.",
        "News: Experts warn cookie economy may be getting out of hand.",
        "News: Local baker casts spell not found in official Grimoire. Wizard Tower inspectors baffled.",
        "News: Local theorist claims the moon is made of cheese. Public remains unconvinced.",
        "News: Local person says they hate cookies. Public reaction unfavorable.",
        `News: Celebrity eats ${Math.floor(Math.random() * 437) + 1} cookies. Shares recipe.`,
        "News: Witness's keyboard suffers catastrophic failure. W, R, and most vowels missing.",
        "News: Local baker reaches 50 factories. Dungeon remains missing.",
        "News: Cookie production increases. Dungeon production unchanged.",
        "News: Local baker describes news ticker as YouTube. Researchers agree. YouTube disagrees."
      ];
    )
    
    Game.registerHook("ticker", function () {
      return [
        `News: Local YouTuber makes a ${Math.floor(Math.random() * 60) + 1}-minute documentary about ${topics[Math.floor(Math.random() * topics.length)]}.`,
        "News: The Supreme Court debates whether adding the News Expansion mod was a good idea.",
        "News: 'I love cookies,' says celebrity who craves cookies every morning.",
        "News: Supposedly, someone hates cookies?! Researchers are investigating who it is.",
        `Man wakes up from coma, forgets how to ${things[Math.floor(Math.random()*things.length)]}.`,
        `The government is researching how you made ${governmentTopics[Math.floor(Math.random() * governmentTopics.length)]}.`,
        "News: Some people say that News Expansion was a waste of time. Violence escalates.",
        "News: Man says 'it's just a dream'. Everyone thinks he's crazy.",
        "An influencer is trying to find a weakness in your cookies to post a video about it.",
        "Today is Cookie Day!",
        "The Earth is made of chocolate.",
        "News: Cookies now more popular than vegetables. Nobody surprised.",
        "News: Grandma elected mayor. Promises more cookies for everyone.",
        "News: Scientists discover traces of cookies in the atmosphere.",
        "News: International cookie reserves reach record highs.",
        `News: Cookie-related accidents increase by ${Math.floor(Math.random() * 300) + 1}%.`,
        "News: Moon found suspiciously covered in cookies.",
        "News: Researchers confirm cookies may be addictive. Bakers rejoice.",
        "News: Local baker refuses to explain where the cookies come from.",
        "News: Cookie shortage solved by making more cookies.",
        "News: Experts warn cookie economy may be getting out of hand.",
        "News: Local baker casts spell not found in official Grimoire. Wizard Tower inspectors baffled.",
        "News: Local theorist claims the moon is made of cheese. Public remains unconvinced.",
        "News: Local person says they hate cookies. Public reaction unfavorable.",
        `News: Celebrity eats ${Math.floor(Math.random() * 437) + 1} cookies. Shares recipe.`,
        "News: Witness's keyboard suffers catastrophic failure. W, R, and most vowels missing.",
        "News: Local baker reaches 50 factories. Dungeon remains missing.",
        "News: Cookie production increases. Dungeon production unchanged.",
        "News: Local baker describes news ticker as YouTube. Researchers agree. YouTube disagrees."
      ];
    });

    console.log(
      "[Load] Initial Load of News Ticker Expansion v" +
        NewsTicker.branch +
        NewsTicker.version +
        " (Usually you'll see this once.)"
    );
  }
});
