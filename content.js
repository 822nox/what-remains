// ============================================================
//  What Remains Between Us - CONTENT (v2)
//  组员只改这个文件。每个 episode = 一段回忆 + 一小段聊天记录。
//  扫码后随机出现其中一段。下面都是占位内容，换成真实（匿名）内容即可。
//
//  remember : 当事人"记得的版本"（1-3 句）
//  chat     : 真实记录（3-6 条）。time 用 24 小时 "HH:MM"
//  key      : 关键消息是第几条（从 0 开始数）。删除时它最后消失
//  seen     : 可选，"Seen 23:47"
//  noReply  : 可选，true = 对方开始输入，然后没有回复
// ============================================================

window.CONTENT = {
  friendName: "B.",

  intro: {
    question: "Before you open the chat,<br>what do you remember?",
    note: "You don't need to type anything. Just remember."
  },

  episodes: [
    {
      date: "25 Dec 2023",
      remember: ["We talked until 3am.", "I think they said they were glad they met me."],
      chat: [
        { from: "them", text: "Merry Christmas! nice meeting you today", time: "22:14" },
        { from: "me",   text: "you too. that karaoke was terrible", time: "22:16" },
        { from: "them", text: "never speak of it again", time: "22:31" },
        { from: "me",   text: "ok goodnight then", time: "22:32" }
      ],
      key: 3
    },
    {
      date: "9 Aug 2024",
      remember: ["They always replied straight away.", "I wasn't upset at all."],
      chat: [
        { from: "them", text: "sorry, super busy this week", time: "18:40" },
        { from: "me",   text: "no worries!", time: "21:02" },
        { from: "them", text: "thanks for understanding", time: "11:15" }
      ],
      key: 1
    },
    {
      date: "28 Sep 2025",
      remember: ["I waited for a reply all night.", "They were typing for a long time."],
      chat: [
        { from: "me", text: "how have you been?", time: "23:45" }
      ],
      key: 0,
      seen: "Seen 23:47",
      noReply: true
    }
  ],

  // 大屏幕 screen.html 上漂浮的回忆句子
  screenMemories: [
    "we talked until 3am",
    "they said they were glad they met me",
    "they always replied straight away",
    "I wasn't upset at all",
    "I waited for a reply all night",
    "they were typing for a long time"
  ],

  texts: {
    openRecord: "OPEN THE RECORD",
    afterDelete: "The words are gone.<br>The times, the gaps and the empty spaces are still here.",
    afterKeep: "You kept it.<br>It still doesn't match what you remember.",
    letGo: "You let go. Nothing was deleted.",
    question: "Which one is what happened?"
  }
};
