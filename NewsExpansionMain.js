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
  version: "3.0.0",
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
      "remember why he was in a coma",
      "feel",
      "sleep",
      "wake up",
      "smile",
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
      "grandma being elected mayor",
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
      "whatever is happening in your factory",
    ];

Game.registerHook("ticker", function () {
      const rand = (max) => Math.floor(Math.random() * max) + 1;
      const baker = Game.bakeryName;

      const accidentLines = Array.from({ length: 10 }, () => [
        `News: Cookie-related accidents increase by ${rand(300)}%.`,
        `News: Accidents caused due to cookies being popular by ${rand(100)}% more.`,
        `News: Accidents caused due to gramdmas eating ${rand(100)} thousand cookies in 1 hour.`,
        `News: ${rand(100)} thousand accidents happened today.`,
        `News: All accidents increased by ${rand(300)}%.`
      ]).flat();

      const celebrityLines = Array.from({ length: 10 }, () => [
        `News: Celebrity eats ${rand(437)} cookies. Shares recipe.`,
        `News: Celebrity admitted he never ate a cookie in his life. ${rand(100)} million viewers shocked.`,
        `News: Celebrity wants cookies. Spent ${rand(100)} thousand dollars for ${rand(10)} thousand cookies.`,
        `News: Celebrity eats ${rand(437)} cookies live on camera.`,
        `News: Celebrity eats ${rand(250)} thousand cookies in under ${rand(5)} hours. ${rand(100)} million viewers shocked.`,
        "News: Celebrity attempts to eat 438 cookies. Fails."
      ]).flat();

      // 1. Start with your base headlines
      let list = [
        ...topics.map(
          (topic) =>
            `News: Local YouTuber makes a ${rand(60)}-minute documentary about ${topic}.`
        ),
        ...things.map(
          (thing) => `Man wakes up from coma, forgets how to ${thing}.`
        ),
        ...governmentTopics.map(
          (govTopic) =>
            `The government is researching how ${baker} made ${govTopic}.`
        ),
        ...accidentLines,
        ...celebrityLines,
        "News: The Supreme Court debates whether adding the News Expansion mod was a good idea.",
        "News: 'I love cookies,' says celebrity who craves cookies every morning.",
        "News: Some people say that News Expansion was a waste of time. Violence escalates.",
        "News: Man says 'it's just a dream'. Everyone thinks he's crazy.",
        `News: An influencer is trying to find a weakness in ${baker}'s cookies to post a video about it.`,
        "Today is Cookie Day!",
        "The Earth is made of chocolate.",
        "News: Cookies now more popular than vegetables. Nobody surprised.",
        "News: Scientists discover traces of cookies in the atmosphere.",
        "News: International cookie reserves reach record highs.",
        "News: Moon found suspiciously covered in cookies.",
        "News: Researchers confirm cookies may be addictive. Bakers rejoice.",
        `News: ${baker} refuses to explain where the cookies come from.`,
        "News: Cookie shortage solved by making more cookies.",
        "News: Experts warn cookie economy may be getting out of hand.",
        "News: Local theorist claims the moon is made of cheese. Public remains unconvinced.",
        "News: Local person says they hate cookies. Public reaction unfavorable.",
        "News: Witness's keyboard suffers catastrophic failure. W, R, and most vowels missing.",
        `News: ${baker} describes news ticker as YouTube. Researchers agree. YouTube disagrees.`,
        "News: Local baker reaches 7.3 unsectrigquinquagunsexillion cookies. Scientists refuse to pronounce the number.",
        "This news ticker text is a part of News Expansion Mod.",
        "News: Chocolate mines caused more cookies to be more popular than vegetables. Nobody suprised.",
        `News: Fruits are being overshadowed by cookies. Person #${rand(10000)} said 'Not good.'`,
        `News: Every food is now overshadowed by cookies. Cause: ${baker}'s bakery.`,
        "Weird newborn spotted, 'its really normal', says doctor.",
        `News: Local mod developer discovers that random numbers and random topics make headlines feel alive. Ticker click rate increases by ${rand(437)}%.`
      ];

      // 2. Conditional: Building milestones
      if (Game.Objects["Cursor"].amount >= 1) {
        list.push("The first click to your cookie. The baking begins.");
        list.push(`News: Cursor is tired from making cookies ${Game.cookieClicks} times.`);
        list.push(`News: Cursor retired at just ${rand(100)} clicks old.`)
      }

      if (Game.Objects["Cursor"].amount >= 50) {
        list.push(`News: 'The cursor forms a mouse wheel', says ${baker}.`);
        list.push(`News: ${Game.Objects["Cursor"].amount} cursors being enslaved. ${baker} refuses to explain where the cursors came from.`);
        list.push(`News: ${Game.Objects["Cursor"].amount} cursors has clicked ${Game.cookieClicks} times in their whole life.`);
        list.push(`News: ${Game.Objects["Cursor"].amount} cursors has clicked ${rand(100)} thousand times in under ${rand(5)} hours. ${baker} suprised.`);
      }
  
      if (Game.Objects["Grandma"].amount >= 1) {
        list.push("News: Grandma elected mayor. Promises more cookies for everyone.");
        list.push("News: Grandma advertises everyone to elect her mayor.");
      }
      if (Game.Objects["Grandma"].amount >= 100) {
        list.push("News: Grandma mayors form union. Demand higher rolling-pin budgets.");
        list.push(`News: Grandma wants more rolling pins. About ${rand(100)} more.`);
      }

      if (Game.Objects["Farm"].amount >= 1 && Game.Objects["Farm"].level >= 1) {
        if (Game.Objects["Wizard tower"].level >= 1 && Game.Objects["Temple"].level >= 1) {
          list.push(`${baker} discovers agriculture after mastering religion and magic. Economists uncomfortable. Grandmas interested.`);
        }
      }
  
      if (Game.Objects["Wizard tower"].amount >= 1) {
        list.push(`News: ${baker} casts spell not found in official Grimoire. Wizard Tower inspectors baffled.`);
        list.push(`News: ${baker} casts ${rand(20)} spells in under one hour. Wizards shocked.`);
      }
  
      if (Game.Objects["Factory"].amount >= 50) {
        list.push(`News: ${baker} reaches 50 factories. Dungeon remains missing.`);
        list.push(`News: Cookie production increases by ${rand(300)}%. Dungeon production unchanged.`);
      }

      // 3. Conditional: Cookie milestones
      if (Game.cookiesEarned >= 437) {
        list.push("News: Scientists discover the mysterious number 437 appearing everywhere.");
        list.push("News: Celebrity accidentally eats 437 cookies. Mathematicians concerned.");
        list.push("News: Researchers confirm exactly 437 reasons to keep baking cookies.");
        list.push("News: Local baker reaches 437 cookies. Universe remains stable.");
        list.push("News: Exactly 437 cookies reported missing. Investigation ongoing.");
        list.push("News: The number 437 has been declared important for unknown reasons.");
        list.push("News: Experts ask why 437 keeps appearing. Nobody knows.");
        list.push("News: 437 cookies baked. Achievement: being oddly specific.");
      }
  
      if (Game.cookiesEarned >= 1000000) {
        list.push(`News: Economists confirm ${baker}'s bakery now outproduces several small nations.`);
        list.push(`${rand(100)} stock investors want to invest in ${baker}'s bakery.`);
        list.push(`News: ${baker}'s bakery officially becomes a multi-million cookie enterprise.`);
        list.push(`News: Interviewing ${baker} coming soon, asking them what were his inspiration to bake cookies.`)
      }
      if (Game.cookiesEarned >= 1000000000) {
        list.push(`News: Economists confirm ${baker}'s bakery is now like a multi-billion dollar company.`);
        list.push(`${rand(100)} stock investors really want to invest in ${baker}'s bakery.`);
        list.push("Keep on going? Well it's too late to go back now.");
        list.push("It would be a waste of time if you wiped your save right now.");
        list.push("It's probably too late to quit now.");
        list.push("You've gotten this far. Why stop?");
        list.push(`News: Upcoming interview with ${baker}: "What inspired you to bake cookies?"`)
      }
      if (Game.cookiesEarned >= 1000000000000) {
        list.push(`News: Scientists now confirm ${baker}'s bakery exceeds every single multi-billion dollar company.`);
        list.push(`News: ${baker}'s bakery has enough cookies to fill ${rand(10)} olympic swimming pools.`);
        list.push(`News: Dont miss tonight's interview of ${baker}, asking them how did they make ${Game.cookiesEarned} cookies.`);
        list.push(`News: ${baker}'s bakery has enough cookies to stack to the moon ${rand(50)} times.`)
      }

      // 4. Conditional: Grandmapocalypse
      if (Game.elderWrath >= 1) {
        list.push(`News: Wrinklers spotted near ${baker}'s bakery. Health inspectors unsure how to classify them.`);
        list.push(`News: Wrinklers keep eating the big cookie. ${baker} popped them for good.`);
        list.push(`News: Grandmas keep eating local bakeries' cookies; ${rand(100)} thousand local bakers annoyed.`);
      }

      // 5. Conditional: Seasons
      if (Game.season === "halloween") {
        list.push("News: Trick-or-treaters disappointed when houses only hand out plain cookies.");
        list.push("News: Ghosts remained unattractive due to cookies being the main treat in Halloween.");
        list.push("News: Cookies have overshadowed candies due to cookie popularity.");
      }
      if (Game.season === "christmas" && Game.cookiesEarned >= 1000000000) {
        list.push(`News: Santa files restraining order after ${baker} leaves ${rand(40)} billion cookies by the chimney.`);
        list.push(`News: Santa expects ${rand(5)} cookies, actually ${rand(10)} billion cookies.`);
        list.push(`News: Local person left ${rand(10)} billion candies instead of cookies. Santa not happy.`);
      }
      if (Game.season === "christmas") {
        list.push(`News: The elves file restraining order after Santa forced them to make ${rand(10)} thousand gifts.`);
        list.push(`News: ${rand(100)} reindeers appears out of thin air. Nobody knows why.`);
        list.push(`News: Santa wants more reindeers. About ${rand(100)} more.`)
      }

      return list;
    });

  console.log(
      "[Load] Initial Load of News Ticker Expansion " +
      NewsTicker.branch + " v" +
      NewsTicker.version +
      " (Usually you'll see this once.)"
  );
  },
});
