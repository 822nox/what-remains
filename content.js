// ============================================================
//  What Remains Between Us - CONTENT
//  组员只需要改这个文件，不用碰其他代码。
//  Placeholder text below: replace with the real (anonymised) chat.
// ============================================================

window.CONTENT = {
  // Name shown at the top of the chat (use an initial, keep it anonymous)
  friendName: "B.",

  // First screen after scanning
  intro: {
    question: "Before you open the chat,<br>what do you remember?",
    note: "You don't need to type anything. Just remember."
  },

  // The chat record, in order.
  //   { date: "..." }                         -> date line
  //   { from: "them" | "me", text, time }     -> a message
  //       wait: ms before it appears (optional)
  //       seen: "Seen 23:47"  (optional, only for "me")
  //       noReply: true       (optional: they start typing, then stop)
  //   { memory: "..." }                       -> what I remember (not in the record)
  chat: [
    { date: "25 Dec 2023" },
    { from: "them", text: "Merry Christmas! nice meeting you today", time: "22:14" },
    { from: "me",   text: "you too. still thinking about that terrible karaoke", time: "22:16" },
    { from: "them", text: "never speak of it again", time: "22:16" },
    { memory: "I remember we talked until 3am that night." },

    { date: "14 Mar 2024" },
    { from: "me",   text: "are you awake?", time: "01:12" },
    { from: "them", text: "always, for you", time: "01:12" },
    { from: "me",   text: "can I call?", time: "01:13" },
    { from: "them", text: "calling now", time: "01:13" },

    { date: "9 Aug 2024" },
    { from: "them", text: "sorry, super busy this week", time: "18:40" },
    { from: "me",   text: "no worries!", time: "21:02", wait: 1800 },

    { date: "1 Jan 2025" },
    { from: "me",   text: "happy new year", time: "00:01" },
    { from: "them", text: "you too", time: "14:37", wait: 2600 },
    { memory: "I remember they said they missed me." },

    { date: "28 Sep 2025" },
    { from: "me",   text: "how have you been?", time: "23:45", seen: "Seen 23:47", noReply: true }
  ],

  // Lines that float on the big screen (screen.html)
  screenMemories: [
    "we talked until 3am",
    "they said they missed me",
    "the karaoke was fun, actually",
    "I think I called first",
    "it was snowing, I think",
    "always, for you"
  ],

  // Ending captions
  endings: {
    keep:   "Nothing was deleted.<br>But read again, it doesn't mean what it meant.",
    me:     "You deleted it from your phone.<br>Their copy is still there.",
    both:   "Both phones now say a message was deleted.<br>Both remember something was there.",
    all:    "Your record is empty.<br>Only what you remember is left. Theirs is still full.",
    question: "Which one is what happened?"
  }
};
