// S3 GE Test 1 Complete Question Bank (Bilingual Explanations: Traditional Chinese + English)
// Includes all uploaded worksheets:
// - PDF Q1-35 + Gerund & to-infinitive Q1-20 (with Q2 'not' correction)
// - Activity Book A p.11-14 (U3 Vocab Meanings & Gap-filling + Phrasal Verbs Part V)
// - Tenses Worksheet (Text 1-3, 21 blanks)
// - Reported Questions Transformation Worksheet (12 questions)

window.QUIZ_DATA = {
  categories: [
    {
      id: "phrasal-verb",
      group: "self-test",
      code: "S3_Phrasal verb",
      nameEn: "S3_Phrasal verb",
      nameZh: "S3 短語動詞 (Phrasal Verbs)",
      descEn: "Worksheet Q11–20 + Activity Book p.13–14 Part V · Multiple Choice",
      descZh: "工作紙 Q11–20 ＋ 活動冊 p.13–14 Part V · 選擇題",
      questionType: "mc",
      sourceTag: "pdf",
      icon: "🔤"
    },
    {
      id: "gerund-infinitive",
      group: "self-test",
      code: "S3_Gerund & to-if",
      nameEn: "S3_Gerund & to-if",
      nameZh: "S3 動名詞與不定詞 (Gerund & to-infinitive)",
      descEn: "Worksheet Q1–20 (with Q2 'not' correction) · Fill in the blanks",
      descZh: "工作紙第 1–20 題（已含第 2 題 Not 修正）· 填充題",
      questionType: "fill",
      sourceTag: "pdf",
      icon: "✍️"
    },
    {
      id: "inventions",
      group: "self-test",
      code: "S3_General knowledge about inventions",
      nameEn: "S3_General knowledge about inventions",
      nameZh: "S3 發明常識 (Inventions)",
      descEn: "Worksheet Q21–35 · Multiple Choice",
      descZh: "工作紙第 21–35 題 · 選擇題",
      questionType: "mc",
      sourceTag: "pdf",
      icon: "💡"
    },
    {
      id: "reported-question",
      group: "self-test",
      code: "S3_Reported question",
      nameEn: "S3_Reported question",
      nameZh: "S3 間接問句改寫 (Reported Questions)",
      descEn: "Transformation Worksheet Q1–12 · Direct to Indirect Speech",
      descZh: "工作紙 Part II 第 1–12 題 · 直接問句改間接問句",
      questionType: "fill",
      sourceTag: "pdf",
      icon: "💬"
    },
    {
      id: "u3-meanings",
      group: "self-test",
      code: "26-27_S3_U3_Meanings",
      nameEn: "26-27_S3_U3_Meanings",
      nameZh: "26-27 S3 Unit 3 詞彙與釋義 (p.11–13)",
      descEn: "Activity Book A p.11–13 Part I–IV · Meanings & Gap-filling",
      descZh: "活動冊 p.11–13 Part I–IV · 詞彙釋義與填充題",
      questionType: "fill",
      sourceTag: "pdf",
      icon: "📖"
    },
    {
      id: "tenses",
      group: "extra-pdf",
      code: "S3_Tenses",
      nameEn: "Tenses (Text 1–3)",
      nameZh: "時態綜合填充 (Tenses Text 1–3)",
      descEn: "Tenses Worksheet Part I (Text 1, 2 & 3) · 21 blanks",
      descZh: "時態工作紙 Part I（Text 1–3 共 21 題）· 填充題",
      questionType: "fill",
      sourceTag: "pdf",
      icon: "⏱️"
    },
    {
      id: "directions",
      group: "extra-pdf",
      code: "S3_Asking for Directions",
      nameEn: "Asking for & Giving Directions",
      nameZh: "問路與指路對話 (PDF Q1–10)",
      descEn: "Worksheet Q1–10 · Multiple Choice",
      descZh: "工作紙第 1–10 題 · 選擇題",
      questionType: "mc",
      sourceTag: "pdf",
      icon: "🗺️"
    }
  ],

  questions: {
    // ==========================================
    // 1. S3_Phrasal verb (PDF Q11-20 + Activity Book p.13-14 Part V Q1-10)
    // ==========================================
    "phrasal-verb": [
      {
        id: "pv-11",
        num: 11,
        type: "mc",
        prompt: "The report did not ____ the latest data, which could change the conclusions.",
        options: [
          { key: "A", text: "put off" },
          { key: "B", text: "calm down" },
          { key: "C", text: "account for" },
          { key: "D", text: "breathe in" }
        ],
        answer: "C",
        explanationZh: "account for 意為「考慮到、將……納入計算／解釋」。句意：「這份報告沒有把最新數據納入考慮，這可能會改變結論。」put off＝推遲；calm down＝冷靜；breathe in＝吸氣。",
        explanationEn: "'Account for' means to take into consideration or include in a calculation/explanation. 'Put off' = postpone; 'calm down' = relax; 'breathe in' = inhale."
      },
      {
        id: "pv-12",
        num: 12,
        type: "mc",
        prompt: "I need to ___ the problems in Maths.",
        options: [
          { key: "A", text: "deal with" },
          { key: "B", text: "breathe out" },
          { key: "C", text: "cheer up" },
          { key: "D", text: "get away" }
        ],
        answer: "A",
        explanationZh: "deal with 意為「處理、解決」。句意：「我需要處理數學上的難題。」cheer up＝振作；get away＝離開／逃脫。",
        explanationEn: "'Deal with' means to handle or solve a problem. 'Cheer up' = become happier; 'get away' = escape/leave."
      },
      {
        id: "pv-13",
        num: 13,
        type: "mc",
        prompt: "She needs to ____ a quiet place to revise for the coming quiz.",
        options: [
          { key: "A", text: "deal with" },
          { key: "B", text: "look for" },
          { key: "C", text: "think about" },
          { key: "D", text: "chill out" }
        ],
        answer: "B",
        explanationZh: "look for 意為「尋找」。句意：「她需要找一個安靜的地方來溫習即將到來的測驗。」deal with＝處理；think about＝思考；chill out＝放鬆。",
        explanationEn: "'Look for' means to search for or try to find. She needs to find a quiet place to revise."
      },
      {
        id: "pv-14",
        num: 14,
        type: "mc",
        prompt: "If things get too tense during group projects, I suggest we take a quick break to ____ by playing UNO.",
        options: [
          { key: "A", text: "think about" },
          { key: "B", text: "chill out" },
          { key: "C", text: "account for" },
          { key: "D", text: "breathe out" }
        ],
        answer: "B",
        explanationZh: "chill out 意為「放鬆、輕鬆一下」。句意：「如果小組專題討論氣氛太緊張，我建議我們稍作休息，玩玩 UNO 放鬆一下。」",
        explanationEn: "'Chill out' means to relax and stop feeling stressed or tense. Playing UNO during a break helps everyone relax."
      },
      {
        id: "pv-15",
        num: 15,
        type: "mc",
        prompt: "You shouldn't ____ your homework until the last minute. Try to finish it early.",
        options: [
          { key: "A", text: "put off" },
          { key: "B", text: "focus on" },
          { key: "C", text: "look for" },
          { key: "D", text: "combine with" }
        ],
        answer: "A",
        explanationZh: "put off 意為「推遲、拖延」。句意：「你不應該把功課拖到最後一刻，試著早點完成。」focus on＝專注於；look for＝尋找；combine with＝與……結合。",
        explanationEn: "'Put off' means to delay or postpone doing something until a later time."
      },
      {
        id: "pv-16",
        num: 16,
        type: "mc",
        prompt: "You can ___ your ideas with others to create a better design.",
        options: [
          { key: "A", text: "turn into" },
          { key: "B", text: "combine with" },
          { key: "C", text: "chill out" },
          { key: "D", text: "deal with" }
        ],
        answer: "B",
        explanationZh: "combine (with) 意為「結合」。句意：「你可以把你的想法和別人的結合起來，創作出更好的設計。」turn into＝變成；chill out＝放鬆；deal with＝處理。",
        explanationEn: "'Combine with' means to join or merge things together. Combining ideas with others helps create a better design."
      },
      {
        id: "pv-17",
        num: 17,
        type: "mc",
        prompt: "He instructed the students to ___ deeply before the exam.",
        options: [
          { key: "A", text: "put off" },
          { key: "B", text: "fall behind" },
          { key: "C", text: "account for" },
          { key: "D", text: "breathe in" }
        ],
        answer: "D",
        explanationZh: "breathe in deeply 意為「深吸一口氣」。句意：「他指示學生在考試前深吸氣。」put off＝推遲；fall behind＝落後；account for＝解釋／佔……比例。",
        explanationEn: "'Breathe in' means to inhale air. 'Breathe in deeply' is a common collocation before a stressful event like an exam."
      },
      {
        id: "pv-18",
        num: 18,
        type: "mc",
        prompt: "When I get angry, I take a deep breath to ___.",
        options: [
          { key: "A", text: "break down" },
          { key: "B", text: "focus on" },
          { key: "C", text: "calm down" },
          { key: "D", text: "turn off" }
        ],
        answer: "C",
        explanationZh: "calm down 意為「冷靜下來」。句意：「當我生氣時，我會深呼吸讓自己冷靜下來。」break down＝故障／崩潰；focus on＝專注；turn off＝關閉。",
        explanationEn: "'Calm down' means to become less angry, upset, or excited. Taking a deep breath helps you calm down."
      },
      {
        id: "pv-19",
        num: 19,
        type: "mc",
        prompt: "She decided to ___ her health by exercising regularly.",
        options: [
          { key: "A", text: "focus on" },
          { key: "B", text: "fill up" },
          { key: "C", text: "break down" },
          { key: "D", text: "combine with" }
        ],
        answer: "A",
        explanationZh: "focus on 意為「專注於、重視」。句意：「她決定透過規律運動來注重自己的健康。」fill up＝裝滿；break down＝壞掉；combine with＝結合。",
        explanationEn: "'Focus on' means to give special attention to something. She decided to pay more attention to her health."
      },
      {
        id: "pv-20",
        num: 20,
        type: "mc",
        prompt: "Many students do not ___ the importance of reading.",
        options: [
          { key: "A", text: "compete with" },
          { key: "B", text: "think about" },
          { key: "C", text: "focus on" },
          { key: "D", text: "carry on" }
        ],
        answer: "B",
        explanationZh: "think about 意為「思考、考慮到」。句意：「許多學生沒有思考閱讀的重要性。」compete with＝與……競爭；carry on＝繼續。",
        explanationEn: "'Think about' means to consider or reflect on something. Many students do not stop to consider how important reading is."
      },
      // Activity Book p.13-14 Part V (10 questions)
      {
        id: "pv-ab-1",
        num: "V-1",
        type: "mc",
        context: "Activity Book p.13 Part V",
        prompt: "During my trip to the museum, I ____ a fascinating exhibit on ancient civilizations.",
        options: [
          { key: "A", text: "came across" },
          { key: "B", text: "found out" },
          { key: "C", text: "went down" }
        ],
        answer: "A",
        explanationZh: "come across 意為「偶然發現／遇見」。句意：「在參觀博物館時，我偶然發現了一個關於古文明的精彩展覽。」found out＝查明資訊；went down＝下降。",
        explanationEn: "'Came across' means to find or discover something by chance. 'Found out' is for learning facts/information."
      },
      {
        id: "pv-ab-2",
        num: "V-2",
        type: "mc",
        context: "Activity Book p.13 Part V",
        prompt: "The flowers in the garden ____ a sweet fragrance that attracts bees and butterflies.",
        options: [
          { key: "A", text: "get out" },
          { key: "B", text: "pay off" },
          { key: "C", text: "give off" }
        ],
        answer: "C",
        explanationZh: "give off 意為「散發出（氣味、熱量、光線等）」。句意：「花園裡的花朵散發出香甜的氣味，吸引蜜蜂和蝴蝶。」",
        explanationEn: "'Give off' means to emit or produce a smell, heat, light, or gas."
      },
      {
        id: "pv-ab-3",
        num: "V-3",
        type: "mc",
        context: "Activity Book p.13 Part V",
        prompt: "It's nice to simply ____ and enjoy the peacefulness of the morning in Barcelona.",
        options: [
          { key: "A", text: "sit around" },
          { key: "B", text: "reach out" },
          { key: "C", text: "pick up" }
        ],
        answer: "A",
        explanationZh: "sit around 意為「悠閒地坐著消磨時間」。句意：「在巴塞隆納的早晨，只是悠閒地坐著享受寧靜真好。」reach out＝伸手／聯繫；pick up＝撿起／接送。",
        explanationEn: "'Sit around' means to spend time sitting idly and relaxing."
      },
      {
        id: "pv-ab-4",
        num: "V-4",
        type: "mc",
        context: "Activity Book p.13 Part V",
        prompt: "The rainy weather made us ____ our picnic plans for another day.",
        options: [
          { key: "A", text: "send back" },
          { key: "B", text: "put off" },
          { key: "C", text: "go out" }
        ],
        answer: "B",
        explanationZh: "put off 意為「推遲、延期」。句意：「下雨天讓我們不得不把野餐計劃推遲到改天。」send back＝退回；go out＝外出／熄滅。",
        explanationEn: "'Put off' means to postpone or delay plans to a later date."
      },
      {
        id: "pv-ab-5",
        num: "V-5",
        type: "mc",
        context: "Activity Book p.14 Part V",
        prompt: "If you're looking for a good restaurant, you should ____ to see what people recommend.",
        options: [
          { key: "A", text: "ask around" },
          { key: "B", text: "grow up" },
          { key: "C", text: "break down" }
        ],
        answer: "A",
        explanationZh: "ask around 意為「四處打聽」。句意：「如果你想找一家好餐廳，應該四處打聽一下大家推薦什麼。」",
        explanationEn: "'Ask around' means to ask several people for information or recommendations."
      },
      {
        id: "pv-ab-6",
        num: "V-6",
        type: "mc",
        context: "Activity Book p.14 Part V",
        prompt: "Jacky ____ his pocket to pull out an exercise book for revision.",
        options: [
          { key: "A", text: "put on" },
          { key: "B", text: "broke down" },
          { key: "C", text: "reached into" }
        ],
        answer: "C",
        explanationZh: "reach into 意為「把手伸進……裡面」。句意：「Jacky 把手伸進口袋裡拿出一本練習簿來溫習。」put on＝穿上；broke down＝故障。",
        explanationEn: "'Reached into' means to put one's hand inside a pocket or bag to grab something."
      },
      {
        id: "pv-ab-7",
        num: "V-7",
        type: "mc",
        context: "Activity Book p.14 Part V",
        prompt: "Troy: Have you ____ what career you're going to focus on for our Life Skills presentation?",
        options: [
          { key: "A", text: "find out" },
          { key: "B", text: "figure out" },
          { key: "C", text: "carry on" }
        ],
        answer: "B",
        explanationZh: "figure out 意為「想清楚、弄明白、決定出」。句意：「你想好在生活技能簡報中要專注介紹哪個職業了嗎？」carry on＝繼續。",
        explanationEn: "'Figure out' means to think carefully and decide or work out an answer/plan."
      },
      {
        id: "pv-ab-8",
        num: "V-8",
        type: "mc",
        context: "Activity Book p.14 Part V",
        prompt: "Dara: Yes, I just finished the assignment. I didn't want to ____ time — I have to present it in front of the class on Monday morning — so I got it done last night.",
        options: [
          { key: "A", text: "run out of" },
          { key: "B", text: "set out" },
          { key: "C", text: "put together" }
        ],
        answer: "A",
        explanationZh: "run out of (time) 意為「用完（時間）、時間不夠」。set out＝出發／著手；put together＝組裝。",
        explanationEn: "'Run out of' means to have no more left (here, running out of time before the deadline)."
      },
      {
        id: "pv-ab-9",
        num: "V-9",
        type: "mc",
        context: "Activity Book p.14 Part V",
        prompt: "Troy: Good for you! What career did you ____ for the presentation?",
        options: [
          { key: "A", text: "get back" },
          { key: "B", text: "go down" },
          { key: "C", text: "come up with" }
        ],
        answer: "C",
        explanationZh: "come up with 意為「想出（主意、方案、題目）」。句意：「你為簡報想出了什麼職業題目？」",
        explanationEn: "'Come up with' means to think of or suggest an idea or topic."
      },
      {
        id: "pv-ab-10",
        num: "V-10",
        type: "mc",
        context: "Activity Book p.14 Part V",
        prompt: "Dara: You'll ____ on Monday morning ...",
        options: [
          { key: "A", text: "find out" },
          { key: "B", text: "sent back" },
          { key: "C", text: "pick up" }
        ],
        answer: "A",
        explanationZh: "find out 意為「得知、發現（答案／真相）」。句意：「你星期一早上就會知道了……」",
        explanationEn: "'Find out' means to discover or learn a piece of information."
      }
    ],

    // ==========================================
    // 2. S3_Gerund & to-if (PDF Q1-20)
    // ==========================================
    "gerund-infinitive": [
      {
        id: "gi-1",
        num: 1,
        type: "fill",
        before: "My mum reminded me ",
        hint: "buy",
        after: " some fruit after school.",
        answer: "to buy",
        accepted: ["to buy"],
        explanationZh: "動詞 remind 的固定結構為 remind + sb. + to-infinitive（提醒某人做某事），所以填 to buy。",
        explanationEn: "The verb 'remind' follows the pattern: remind + object + to-infinitive -> 'to buy'."
      },
      {
        id: "gi-2",
        num: 2,
        type: "fill",
        before: "Janice chose ",
        hint: "not wear",
        after: " that expensive sneaker on a rainy day.",
        answer: "not to wear",
        accepted: ["not to wear"],
        explanationZh: "動詞 choose 後面接 to-infinitive；否定形式把 not 放在 to 前面，即 choose not to do sth.，所以填 not to wear。",
        explanationEn: "'Choose' is followed by a to-infinitive. For the negative form, place 'not' before 'to' -> 'not to wear'."
      },
      {
        id: "gi-3",
        num: 3,
        type: "fill",
        before: "Would you mind ",
        hint: "not play",
        after: " here?",
        answer: "not playing",
        accepted: ["not playing"],
        explanationZh: "mind 後面接動名詞 (V-ing)；否定形式把 not 放在 V-ing 前面，即 mind not doing sth.，所以填 not playing。",
        explanationEn: "'Mind' is followed by a gerund (-ing). For the negative form, place 'not' before the gerund -> 'not playing'."
      },
      {
        id: "gi-4",
        num: 4,
        type: "fill",
        before: "I want ",
        hint: "develop",
        after: " my public speaking skills so I can speak confidently in class.",
        answer: "to develop",
        accepted: ["to develop"],
        explanationZh: "want 後面固定接 to-infinitive（want to do sth.），所以填 to develop。",
        explanationEn: "'Want' is always followed by a to-infinitive -> 'to develop'."
      },
      {
        id: "gi-5",
        num: 5,
        type: "fill",
        before: "Samuel decided ",
        hint: "try",
        after: " the new board with his friends.",
        answer: "to try",
        accepted: ["to try"],
        explanationZh: "decide 後面固定接 to-infinitive（decide to do sth. 決定做某事），所以填 to try。",
        explanationEn: "'Decide' is followed by a to-infinitive -> 'to try'."
      },
      {
        id: "gi-6",
        num: 6,
        type: "fill",
        before: "The children agreed ",
        hint: "not shout",
        after: " in the library.",
        answer: "not to shout",
        accepted: ["not to shout"],
        explanationZh: "agree 後面接 to-infinitive；否定形式為 agree not to do sth.（同意不做某事），所以填 not to shout。",
        explanationEn: "'Agree' is followed by a to-infinitive. The negative form puts 'not' before 'to' -> 'not to shout'."
      },
      {
        id: "gi-7",
        num: 7,
        type: "fill",
        before: "He stopped ",
        hint: "smoke",
        after: " when he got sick.",
        answer: "smoking",
        accepted: ["smoking"],
        explanationZh: "stop + V-ing 表示「停止／戒掉正在做的事」；stop + to V 則是「停下來去做另一件事」。句意是生病後「戒菸」，所以填 smoking。",
        explanationEn: "'Stop + gerund' means to quit an activity (stop smoking). 'Stop + to-infinitive' means to pause in order to do something else."
      },
      {
        id: "gi-8",
        num: 8,
        type: "fill",
        before: "During the interview, Joanne avoided ",
        hint: "answer",
        after: " questions about her family.",
        answer: "answering",
        accepted: ["answering"],
        explanationZh: "avoid 後面固定接動名詞 (V-ing)（avoid doing sth. 避免做某事），所以填 answering。",
        explanationEn: "'Avoid' is always followed by a gerund (-ing) -> 'answering'."
      },
      {
        id: "gi-9",
        num: 9,
        type: "fill",
        before: "The plants need ",
        hint: "water",
        after: " every morning.",
        answer: "watering",
        accepted: ["watering"],
        explanationZh: "當主詞是事物（the plants）時，need + V-ing 表示被動意義「需要被……」（相當於 need to be watered），所以填 watering。",
        explanationEn: "With a non-living/passive subject ('The plants'), 'need + gerund' carries a passive meaning (= need to be watered) -> 'watering'."
      },
      {
        id: "gi-10",
        num: 10,
        type: "fill",
        before: "We hope ",
        hint: "take",
        after: " part in school music festival.",
        answer: "to take",
        accepted: ["to take"],
        explanationZh: "hope 後面固定接 to-infinitive（hope to do sth. 希望做某事），所以填 to take。",
        explanationEn: "'Hope' is followed by a to-infinitive -> 'to take'."
      },
      {
        id: "gi-11",
        num: 11,
        type: "fill",
        before: "He hates ",
        hint: "not spend",
        after: " good use of his pocket money.",
        answer: "not spending",
        accepted: ["not spending"],
        explanationZh: "本題考 hate + V-ing（討厭做某事），否定形式把 not 放在動名詞前，填 not spending。",
        explanationEn: "'Hate' here takes a gerund (-ing) for a general dislike, with 'not' placed before the gerund -> 'not spending'."
      },
      {
        id: "gi-12",
        num: 12,
        type: "fill",
        before: "She prefers ",
        hint: "swim",
        after: " to running.",
        answer: "swimming",
        accepted: ["swimming"],
        explanationZh: "固定句型：prefer + V-ing + to + V-ing（喜歡……勝過……）。因為後面是 to running，前面也要用動名詞，且 swim 須重複字尾 m 變成 swimming。",
        explanationEn: "Pattern: 'prefer + gerund + to + gerund'. Because 'to running' follows, use the gerund 'swimming' (double the 'm')."
      },
      {
        id: "gi-13",
        num: 13,
        type: "fill",
        before: "She decided ",
        hint: "join",
        after: " the singing contest in school.",
        answer: "to join",
        accepted: ["to join"],
        explanationZh: "decide 後面固定接 to-infinitive（decide to do sth.），所以填 to join。",
        explanationEn: "'Decide' is followed by a to-infinitive -> 'to join'."
      },
      {
        id: "gi-14",
        num: 14,
        type: "fill",
        before: "We plan ",
        hint: "have",
        after: " a picnic if the weather is good.",
        answer: "to have",
        accepted: ["to have"],
        explanationZh: "plan 後面固定接 to-infinitive（plan to do sth. 計劃做某事），所以填 to have。",
        explanationEn: "'Plan' is followed by a to-infinitive -> 'to have'."
      },
      {
        id: "gi-15",
        num: 15,
        type: "fill",
        before: "Connie considered ",
        hint: "not go",
        after: " to the picnic on a rainy day.",
        answer: "not going",
        accepted: ["not going"],
        explanationZh: "consider 後面固定接動名詞 (V-ing)；否定形式把 not 放在 V-ing 前面，即 consider not doing sth.，所以填 not going。",
        explanationEn: "'Consider' is followed by a gerund (-ing). Place 'not' before the gerund -> 'not going'."
      },
      {
        id: "gi-16",
        num: 16,
        type: "fill",
        before: "She promised ",
        hint: "not make",
        after: " noise in class.",
        answer: "not to make",
        accepted: ["not to make"],
        explanationZh: "promise 後面接 to-infinitive；否定形式為 promise not to do sth.（答應不做某事），所以填 not to make。",
        explanationEn: "'Promise' is followed by a to-infinitive. For the negative form, use 'not to' -> 'not to make'."
      },
      {
        id: "gi-17",
        num: 17,
        type: "fill",
        before: "They refused ",
        hint: "attend",
        after: " the meeting after school.",
        answer: "to attend",
        accepted: ["to attend"],
        explanationZh: "refuse 後面固定接 to-infinitive（refuse to do sth. 拒絕做某事），所以填 to attend。",
        explanationEn: "'Refuse' is always followed by a to-infinitive -> 'to attend'."
      },
      {
        id: "gi-18",
        num: 18,
        type: "fill",
        before: "Our classmates agreed ",
        hint: "help",
        after: " each other with group project.",
        answer: "to help",
        accepted: ["to help"],
        explanationZh: "agree 後面固定接 to-infinitive（agree to do sth. 同意做某事），所以填 to help。",
        explanationEn: "'Agree' is followed by a to-infinitive -> 'to help'."
      },
      {
        id: "gi-19",
        num: 19,
        type: "fill",
        before: "We finished ",
        hint: "paint",
        after: " the poster for the class activities.",
        answer: "painting",
        accepted: ["painting"],
        explanationZh: "finish 後面固定接動名詞 (V-ing)（finish doing sth. 完成某事），所以填 painting。",
        explanationEn: "'Finish' is always followed by a gerund (-ing) -> 'painting'."
      },
      {
        id: "gi-20",
        num: 20,
        type: "fill",
        before: "Tim preferred ",
        hint: "eat",
        after: " less sweet food to stay healthy.",
        answer: "to eat",
        accepted: ["to eat"],
        explanationZh: "prefer 後面沒有接「to + V-ing」作比較，而是表示特定選擇／意願時，用 prefer + to-infinitive，填 to eat。",
        explanationEn: "When not comparing two gerunds with 'to', 'prefer' commonly takes a to-infinitive -> 'to eat'."
      }
    ],

    // ==========================================
    // 3. S3_General knowledge about inventions (PDF Q21-35)
    // ==========================================
    "inventions": [
      {
        id: "inv-21",
        num: 21,
        type: "mc",
        prompt: "Which household product did Percy Spencer invent that could heat food?",
        options: [
          { key: "A", text: "Toaster" },
          { key: "B", text: "Microwave oven" },
          { key: "C", text: "Refrigerator" },
          { key: "D", text: "Dishwasher" }
        ],
        answer: "B",
        explanationZh: "美國工程師 Percy Spencer（珀西·史賓賽）在 1945 年研究雷達磁控管時，發現口袋裡的巧克力融化，進而發明了微波爐（Microwave oven）。",
        explanationEn: "Percy Spencer invented the microwave oven in 1945 after noticing a candy bar melted in his pocket near radar equipment."
      },
      {
        id: "inv-22",
        num: 22,
        type: "mc",
        prompt: "Who invented the first practical safety pin?",
        options: [
          { key: "A", text: "James Watt" },
          { key: "B", text: "Marie Curie" },
          { key: "C", text: "Charles Darwin" },
          { key: "D", text: "Walter Hunt" }
        ],
        answer: "D",
        explanationZh: "美國發明家 Walter Hunt（華特·杭特）於 1849 年發明了第一個實用的安全別針（safety pin）。",
        explanationEn: "Walter Hunt invented the modern safety pin in 1849."
      },
      {
        id: "inv-23",
        num: 23,
        type: "mc",
        prompt: "Which scientist improved the telescope and discovered four large moons orbiting Jupiter?",
        options: [
          { key: "A", text: "Albert Einstein" },
          { key: "B", text: "Gregor Mendel" },
          { key: "C", text: "Galileo Galilei" },
          { key: "D", text: "Michael Faraday" }
        ],
        answer: "C",
        explanationZh: "義大利天文學家 Galileo Galilei（伽利略）改良了望遠鏡，並於 1610 年發現了木星的四顆大型衛星（伽利略衛星）。",
        explanationEn: "Galileo Galilei improved the telescope and discovered Jupiter's four largest moons in 1610."
      },
      {
        id: "inv-24",
        num: 24,
        type: "mc",
        prompt: "Who invented the first portable camera and making photography easy for everyday people?",
        options: [
          { key: "A", text: "Isaac Newton" },
          { key: "B", text: "Thomas Edison" },
          { key: "C", text: "Alexander Graham Bell" },
          { key: "D", text: "George Eastman" }
        ],
        answer: "D",
        explanationZh: "George Eastman（喬治·伊士曼，柯達創辦人）發明了膠捲與第一台便攜式相機（Kodak camera），讓普通人也能輕鬆拍照。",
        explanationEn: "George Eastman (founder of Kodak) invented roll film and the first portable Kodak camera."
      },
      {
        id: "inv-25",
        num: 25,
        type: "mc",
        prompt: "Who invented an early electric battery?",
        options: [
          { key: "A", text: "Alessandro Volta" },
          { key: "B", text: "Louis Pasteur" },
          { key: "C", text: "Isaac Newton" },
          { key: "D", text: "James Watt" }
        ],
        answer: "A",
        explanationZh: "義大利物理學家 Alessandro Volta（亞歷山卓·伏特）於 1800 年發明了伏打電堆（早期電池），電壓單位「伏特 (Volt)」就是以他命名。",
        explanationEn: "Alessandro Volta invented the voltaic pile (early electric battery) in 1800. The unit 'volt' is named after him."
      },
      {
        id: "inv-26",
        num: 26,
        type: "mc",
        prompt: "Who is famous for developing a practical incandescent light bulb?",
        options: [
          { key: "A", text: "Galileo Galilei" },
          { key: "B", text: "Thomas Edison" },
          { key: "C", text: "Gregor Mendel" },
          { key: "D", text: "Marie Curie" }
        ],
        answer: "B",
        explanationZh: "Thomas Edison（愛迪生）研製出耐用、可商業化使用的白熾燈泡（incandescent light bulb）。",
        explanationEn: "Thomas Edison developed the first commercially practical incandescent light bulb."
      },
      {
        id: "inv-27",
        num: 27,
        type: "mc",
        prompt: "Who made the first successful powered airplane flight in 1903?",
        options: [
          { key: "A", text: "Thomas Edison" },
          { key: "B", text: "Albert Einstein" },
          { key: "C", text: "The Wright brothers" },
          { key: "D", text: "Galileo Galilei" }
        ],
        answer: "C",
        explanationZh: "萊特兄弟（The Wright brothers）於 1903 年完成了人類史上首次受控動力飛機飛行。",
        explanationEn: "Orville and Wilbur Wright achieved the first powered airplane flight in 1903."
      },
      {
        id: "inv-28",
        num: 28,
        type: "mc",
        prompt: "Who invented the first working television system in the 1920s?",
        options: [
          { key: "A", text: "John Logie Baird" },
          { key: "B", text: "Nikola Tesla" },
          { key: "C", text: "Galileo Galilei" },
          { key: "D", text: "Charles Darwin" }
        ],
        answer: "A",
        explanationZh: "蘇格蘭工程師 John Logie Baird（約翰·羅吉·貝爾德）在 1920 年代發明並演示了世界上第一套可運作的電視系統。",
        explanationEn: "John Logie Baird demonstrated the world's first working television system in the 1920s."
      },
      {
        id: "inv-29",
        num: 29,
        type: "mc",
        prompt: "Which scientist is famous for the law of gravity?",
        options: [
          { key: "A", text: "Albert Einstein" },
          { key: "B", text: "Isaac Newton" },
          { key: "C", text: "Marie Curie" },
          { key: "D", text: "Gregor Mendel" }
        ],
        answer: "B",
        explanationZh: "英國科學家 Isaac Newton（牛頓）提出了萬有引力定律（law of gravity）。",
        explanationEn: "Sir Isaac Newton formulated the universal law of gravity."
      },
      {
        id: "inv-30",
        num: 30,
        type: "mc",
        prompt: "A: Who ______ the Internet?  B: Vint Cerf and Robert Kahn.",
        options: [
          { key: "A", text: "invented" },
          { key: "B", text: "included" },
          { key: "C", text: "insisted" },
          { key: "D", text: "inclined" }
        ],
        answer: "A",
        explanationZh: "invented 意為「發明」。Vint Cerf 和 Robert Kahn 設計了 TCP/IP 協議，被譽為「網際網路之父」。",
        explanationEn: "'Invented' means created something new. Vint Cerf and Robert Kahn designed TCP/IP for the Internet."
      },
      {
        id: "inv-31",
        num: 31,
        type: "mc",
        prompt: "Which invention helps people see tiny things that are too small for our eyes?",
        options: [
          { key: "A", text: "Thermometer" },
          { key: "B", text: "Microscope" },
          { key: "C", text: "Telescope" },
          { key: "D", text: "Stethoscope" }
        ],
        answer: "B",
        explanationZh: "Microscope 是「顯微鏡」，用來觀察肉眼看不見的微小事物。Telescope＝望遠鏡；Thermometer＝溫度計；Stethoscope＝聽診器。",
        explanationEn: "A microscope magnifies tiny objects too small for our eyes to see."
      },
      {
        id: "inv-32",
        num: 32,
        type: "mc",
        prompt: "Who invented the first practical steam engine which helped power trains and factories?",
        options: [
          { key: "A", text: "Walter Hunt" },
          { key: "B", text: "Thomas Edison" },
          { key: "C", text: "Alexander Graham Bell" },
          { key: "D", text: "James Watt" }
        ],
        answer: "D",
        explanationZh: "James Watt（詹姆斯·瓦特）改良並製造出實用的蒸汽機（steam engine），大幅推動了工業革命。",
        explanationEn: "James Watt developed the first practical steam engine powering trains and factories."
      },
      {
        id: "inv-33",
        num: 33,
        type: "mc",
        prompt: "Who invented the first practical sewing machine widely used for making clothes?",
        options: [
          { key: "A", text: "Isaac Singer" },
          { key: "B", text: "Albert Einstein" },
          { key: "C", text: "Galileo Galilei" },
          { key: "D", text: "Michael Faraday" }
        ],
        answer: "A",
        explanationZh: "Isaac Singer（勝家縫紉機創辦人）改良並普及了實用的縫紉機（sewing machine）。",
        explanationEn: "Isaac Singer developed the first practical and widely used sewing machine."
      },
      {
        id: "inv-34",
        num: 34,
        type: "mc",
        prompt: "Who designed the first modern computer printer?",
        options: [
          { key: "A", text: "Alexander Graham Bell" },
          { key: "B", text: "Thomas Edison" },
          { key: "C", text: "Charles Babbage" },
          { key: "D", text: "Isaac Newton" }
        ],
        answer: "C",
        explanationZh: "「電腦之父」Charles Babbage（查爾斯·巴貝奇）在設計差分機時，設計了第一台機械式電腦印表機。",
        explanationEn: "Charles Babbage designed the first mechanical computer printer for his Difference Engine."
      },
      {
        id: "inv-35",
        num: 35,
        type: "mc",
        prompt: "Who invented the first practical telephone which allowed people to talk to each other over long distances?",
        options: [
          { key: "A", text: "Thomas Edison" },
          { key: "B", text: "Guglielmo Marconi" },
          { key: "C", text: "Nikola Tesla" },
          { key: "D", text: "Alexander Graham Bell" }
        ],
        answer: "D",
        explanationZh: "Alexander Graham Bell（貝爾）於 1876 年發明了第一台實用的電話（telephone）。",
        explanationEn: "Alexander Graham Bell invented the first practical telephone in 1876."
      }
    ],

    // ==========================================
    // 4. S3_Reported question (Real Transformation Worksheet Q1-12)
    // ==========================================
    "reported-question": [
      {
        id: "rq-1",
        num: 1,
        type: "fill",
        context: "Change direct speech into indirect speech",
        before: "'Did the parrot eat nuts in the cage, Jeff?' asked Susan.\n→ ",
        hint: "write full indirect sentence",
        after: "",
        answer: "Susan asked Jeff if the parrot had eaten nuts in the cage.",
        accepted: [
          "Susan asked Jeff if the parrot had eaten nuts in the cage.",
          "Susan asked Jeff whether the parrot had eaten nuts in the cage."
        ],
        explanationZh: "Yes/No 問句用 if / whether 連接；過去簡單式（Did ... eat）退一格為過去完成式（had eaten）；並改為直述語序，句尾用句號。",
        explanationEn: "Use 'if/whether' for Yes/No questions, backshift past simple ('Did...eat') to past perfect ('had eaten'), and use statement word order."
      },
      {
        id: "rq-2",
        num: 2,
        type: "fill",
        context: "Change direct speech into indirect speech",
        before: "'When do you want to take your dog for a walk?' Sue asked Ben and Peter.\n→ ",
        hint: "write full indirect sentence",
        after: "",
        answer: "Sue asked Ben and Peter when they wanted to take their dog for a walk.",
        accepted: [
          "Sue asked Ben and Peter when they wanted to take their dog for a walk."
        ],
        explanationZh: "保留疑問詞 when，去掉助動詞 do；you → they，your → their；現在簡單式 want 退一格變成過去式 wanted。",
        explanationEn: "Keep 'when', drop 'do', change pronouns ('you' -> 'they', 'your' -> 'their'), and backshift 'want' -> 'wanted'."
      },
      {
        id: "rq-3",
        num: 3,
        type: "fill",
        context: "Change direct speech into indirect speech",
        before: "'Have you been to Macao?' Kelly asked Matthew.\n→ ",
        hint: "write full indirect sentence",
        after: "",
        answer: "Kelly asked Matthew if he had been to Macao.",
        accepted: [
          "Kelly asked Matthew if he had been to Macao.",
          "Kelly asked Matthew whether he had been to Macao."
        ],
        explanationZh: "Yes/No 問句用 if / whether；you → he；現在完成式（Have ... been）退一格變成過去完成式（had been）。",
        explanationEn: "Use 'if/whether', change 'you' -> 'he', and backshift present perfect ('Have...been') to past perfect ('had been')."
      },
      {
        id: "rq-4",
        num: 4,
        type: "fill",
        context: "Change direct speech into indirect speech",
        before: "'What game are you playing on your smartphones?' Frank asked Ann and John.\n→ ",
        hint: "write full indirect sentence",
        after: "",
        answer: "Frank asked Ann and John what game they were playing on their smartphones.",
        accepted: [
          "Frank asked Ann and John what game they were playing on their smartphones."
        ],
        explanationZh: "保留 what game；you → they，your → their；現在進行式（are playing）退一格為過去進行式（were playing），改為直述語序。",
        explanationEn: "Keep 'what game', change 'you/your' -> 'they/their', and backshift 'are playing' -> 'were playing' in statement order."
      },
      {
        id: "rq-5",
        num: 5,
        type: "fill",
        context: "Change direct speech into indirect speech",
        before: "'Why are you late again, Rita?' asked Jeffrey.\n→ ",
        hint: "write full indirect sentence",
        after: "",
        answer: "Jeffrey asked Rita why she was late again.",
        accepted: [
          "Jeffrey asked Rita why she was late again."
        ],
        explanationZh: "保留 why；you → she；are 退一格變成 was；語序為主詞 + 動詞（why she was late again）。",
        explanationEn: "Keep 'why', change 'you' -> 'she', backshift 'are' -> 'was', and use statement order ('why she was late again')."
      },
      {
        id: "rq-6",
        num: 6,
        type: "fill",
        context: "Change direct speech into indirect speech",
        before: "'Do you like playing basketball in your free time, Jack?' asked Tony.\n→ ",
        hint: "write full indirect sentence",
        after: "",
        answer: "Tony asked Jack if he liked playing basketball in his free time.",
        accepted: [
          "Tony asked Jack if he liked playing basketball in his free time.",
          "Tony asked Jack whether he liked playing basketball in his free time."
        ],
        explanationZh: "Yes/No 問句用 if / whether，去掉助動詞 Do；you → he，your → his；like 退一格變成 liked。",
        explanationEn: "Use 'if/whether', drop 'Do', change 'you/your' -> 'he/his', and backshift 'like' -> 'liked'."
      },
      {
        id: "rq-7",
        num: 7,
        type: "fill",
        context: "Change direct speech into indirect speech",
        before: "'Are you going to the library?' Ivan asked Sam.\n→ ",
        hint: "write full indirect sentence",
        after: "",
        answer: "Ivan asked Sam if he was going to the library.",
        accepted: [
          "Ivan asked Sam if he was going to the library.",
          "Ivan asked Sam whether he was going to the library."
        ],
        explanationZh: "Yes/No 問句用 if / whether；you → he；are going 退一格為 was going；直述語序為 if he was going to the library。",
        explanationEn: "Use 'if/whether', change 'you' -> 'he', and backshift 'are going' -> 'was going' in statement order."
      },
      {
        id: "rq-8",
        num: 8,
        type: "fill",
        context: "Change direct speech into indirect speech",
        before: "'What time will you be home from the office today?' my father asked me.\n→ ",
        hint: "write full indirect sentence",
        after: "",
        answer: "My father asked me what time I would be home from the office that day.",
        accepted: [
          "My father asked me what time I would be home from the office that day."
        ],
        explanationZh: "保留 what time；you → I；will 退一格為 would；時間副詞 today 改為 that day。",
        explanationEn: "Keep 'what time', change 'you' -> 'I', backshift 'will' -> 'would', and change 'today' -> 'that day'."
      },
      {
        id: "rq-9",
        num: 9,
        type: "fill",
        context: "Change direct speech into indirect speech",
        before: "'Did you have the English lesson in this classroom, Henry?' asked Mr Fong.\n→ ",
        hint: "write full indirect sentence",
        after: "",
        answer: "Mr Fong asked Henry if he had had the English lesson in that classroom.",
        accepted: [
          "Mr Fong asked Henry if he had had the English lesson in that classroom.",
          "Mr Fong asked Henry whether he had had the English lesson in that classroom.",
          "Mr. Fong asked Henry if he had had the English lesson in that classroom.",
          "Mr. Fong asked Henry whether he had had the English lesson in that classroom."
        ],
        explanationZh: "過去簡單式（Did ... have）退一格變成過去完成式（had had）；指示代名詞 this 改為 that（in that classroom）。",
        explanationEn: "Past simple ('Did...have') backshifts to past perfect ('had had'), and 'this' changes to 'that'."
      },
      {
        id: "rq-10",
        num: 10,
        type: "fill",
        context: "Change direct speech into indirect speech",
        before: "'Did you make the mango cake by yourself, Jason?' asked Eason.\n→ ",
        hint: "write full indirect sentence",
        after: "",
        answer: "Eason asked Jason if he had made the mango cake by himself.",
        accepted: [
          "Eason asked Jason if he had made the mango cake by himself.",
          "Eason asked Jason whether he had made the mango cake by himself."
        ],
        explanationZh: "Yes/No 問句用 if / whether；過去式（Did ... make）退一格為過去完成式（had made）；反身代名詞 yourself → himself。",
        explanationEn: "Use 'if/whether', backshift 'Did...make' -> 'had made', and change 'yourself' -> 'himself'."
      },
      {
        id: "rq-11",
        num: 11,
        type: "fill",
        context: "Change direct speech into indirect speech",
        before: "'Is there a good film on TV this afternoon?' Lisa asked Vic.\n→ ",
        hint: "write full indirect sentence",
        after: "",
        answer: "Lisa asked Vic if there was a good film on TV that afternoon.",
        accepted: [
          "Lisa asked Vic if there was a good film on TV that afternoon.",
          "Lisa asked Vic whether there was a good film on TV that afternoon."
        ],
        explanationZh: "Is there 改為直述語序並退一格：there was；this afternoon 改為 that afternoon。",
        explanationEn: "Use 'if/whether', change 'Is there' -> 'there was', and change 'this afternoon' -> 'that afternoon'."
      },
      {
        id: "rq-12",
        num: 12,
        type: "fill",
        context: "Change direct speech into indirect speech",
        before: "'Must we be at the hall by five o'clock?' asked the teachers.\n→ ",
        hint: "write full indirect sentence",
        after: "",
        answer: "The teachers asked if they had to be at the hall by five o'clock.",
        accepted: [
          "The teachers asked if they had to be at the hall by five o'clock.",
          "The teachers asked whether they had to be at the hall by five o'clock.",
          "The teachers asked if they had to be at the hall by 5 o'clock.",
          "The teachers asked whether they had to be at the hall by 5 o'clock."
        ],
        explanationZh: "we → they；情態動詞 must 表示義務時，在間接引語中退一格為 had to（if they had to be...）。",
        explanationEn: "Change 'we' -> 'they', and backshift 'must' (obligation) to 'had to'."
      }
    ],

    // ==========================================
    // 5. 26-27_S3_U3_Meanings (Activity Book A p.11-13 Part I-IV)
    // ==========================================
    "u3-meanings": [
      // Part I: Meanings table (p.11)
      {
        id: "u3-i-1",
        num: "I-1",
        part: "meanings",
        type: "fill",
        pos: "n.",
        meaningZh: "慷慨、大方",
        example: "Thank you for your generosity in donating books to the school.",
        context: "Part I · Unit 3 Vocabulary Meaning",
        before: "Meaning: a generous attitude → ",
        hint: "n.",
        after: "",
        answer: "generosity",
        accepted: ["generosity"],
        explanationZh: "generosity (n.) 意為「慷慨、大方（a generous attitude）」，由形容詞 generous 變化而來。",
        explanationEn: "'Generosity' (n.) means a generous attitude or willingness to give."
      },
      {
        id: "u3-i-2",
        num: "I-2",
        part: "meanings",
        type: "fill",
        pos: "n. phr.",
        meaningZh: "背景故事",
        example: "Every superhero movie gives the main character an interesting back story.",
        context: "Part I · Unit 3 Vocabulary Meaning",
        before: "Meaning: history or background story of someone or something → ",
        hint: "n. phr.",
        after: "",
        answer: "back story",
        accepted: ["back story", "backstory"],
        explanationZh: "back story (n. phr.) 意為「背景故事（history or background story of someone or something）」。",
        explanationEn: "'Back story' (or 'backstory') means the history or background story of someone or something."
      },
      {
        id: "u3-i-3",
        num: "I-3",
        part: "meanings",
        type: "fill",
        pos: "adj.",
        meaningZh: "不切實際的",
        example: "Wearing high heels for a mountain hike is completely impractical.",
        context: "Part I · Unit 3 Vocabulary Meaning",
        before: "Meaning: not sensible or possible for practical reasons → ",
        hint: "adj.",
        after: "",
        answer: "impractical",
        accepted: ["impractical"],
        explanationZh: "impractical (adj.) 意為「不切實際的（not sensible or possible for practical reasons）」，字首 im- 表否定。",
        explanationEn: "'Impractical' (adj.) means not sensible, realistic, or workable for practical reasons."
      },
      {
        id: "u3-i-4",
        num: "I-4",
        part: "meanings",
        type: "fill",
        pos: "v.",
        meaningZh: "列入決選名單／入圍",
        example: "The judges decided to shortlist five students for the final round.",
        context: "Part I · Unit 3 Vocabulary Meaning",
        before: "Meaning: to put someone on a list of the most suitable people for a job or a competition → ",
        hint: "v.",
        after: "",
        answer: "shortlist",
        accepted: ["shortlist"],
        explanationZh: "shortlist (v.) 意為「將……列入決選名單／入圍名單」。",
        explanationEn: "'Shortlist' (v.) means to put someone on a final list of the most suitable candidates."
      },
      {
        id: "u3-i-5",
        num: "I-5",
        part: "meanings",
        type: "fill",
        pos: "v.",
        meaningZh: "超過、超出",
        example: "Your luggage weight must not exceed 20 kilograms.",
        context: "Part I · Unit 3 Vocabulary Meaning",
        before: "Meaning: to be more than a particular number or amount → ",
        hint: "v.",
        after: "",
        answer: "exceed",
        accepted: ["exceed"],
        explanationZh: "exceed (v.) 意為「超過、超出（某個數字或數量）」。",
        explanationEn: "'Exceed' (v.) means to be greater than a particular number, limit, or amount."
      },
      {
        id: "u3-i-6",
        num: "I-6",
        part: "meanings",
        type: "fill",
        pos: "adj.",
        meaningZh: "鄰近的、附近的",
        example: "Students from neighbouring schools joined the science fair.",
        context: "Part I · Unit 3 Vocabulary Meaning",
        before: "Meaning: near the place where you are talking about → ",
        hint: "adj.",
        after: "",
        answer: "neighbouring",
        accepted: ["neighbouring", "neighboring"],
        explanationZh: "neighbouring (adj.) 意為「鄰近的、附近的（near the place where you are talking about）」。",
        explanationEn: "'Neighbouring' (adj.) means located next to or very near the place being talked about."
      },
      {
        id: "u3-i-7",
        num: "I-7",
        part: "meanings",
        type: "fill",
        pos: "adj.",
        meaningZh: "有營養的",
        example: "Fresh vegetables and fruit make a very nutritious meal.",
        context: "Part I · Unit 3 Vocabulary Meaning",
        before: "Meaning: containing plenty of natural substances that your body needs to stay healthy → ",
        hint: "adj.",
        after: "",
        answer: "nutritious",
        accepted: ["nutritious"],
        explanationZh: "nutritious (adj.) 意為「有營養的（containing plenty of natural substances that your body needs to stay healthy）」。",
        explanationEn: "'Nutritious' (adj.) describes food rich in substances your body needs to stay healthy."
      },
      {
        id: "u3-i-8",
        num: "I-8",
        part: "meanings",
        type: "fill",
        pos: "v.",
        meaningZh: "窒息、使窒息",
        example: "Keep plastic bags away from babies so they will not suffocate.",
        context: "Part I · Unit 3 Vocabulary Meaning",
        before: "Meaning: to die or make someone or something die by preventing from breathing in oxygen → ",
        hint: "v.",
        after: "",
        answer: "suffocate",
        accepted: ["suffocate"],
        explanationZh: "suffocate (v.) 意為「窒息、使窒息」。",
        explanationEn: "'Suffocate' (v.) means to die or cause death by stopping breathing/oxygen."
      },

      // Part II: Gap-filling with word box (p.11-12)
      {
        id: "u3-ii-1",
        num: "II-1",
        type: "fill",
        context: "Part II Word Box: stage / invention / impactful / category / accidentally / (not) strive / soggy / estate / appreciate / entertainment",
        before: "The government is working hard to develop the ",
        hint: "word from box",
        after: " into a popular tourist destination.",
        answer: "estate",
        accepted: ["estate"],
        explanationZh: "estate 意為「莊園／地產／屋苑」，句意：「政府正努力把這片莊園／地區打造成熱門旅遊景點。」注意不要誤填 entertainment。",
        explanationEn: "'Estate' refers to a large area of land/property that can be developed into a tourist destination."
      },
      {
        id: "u3-ii-2",
        num: "II-2",
        type: "fill",
        context: "Part II Word Box: stage / invention / impactful / category / accidentally / (not) strive / soggy / estate / appreciate / entertainment",
        before: "Jordan ",
        hint: "(not) strive",
        after: " to seek help when he is struggling with his studies.",
        answer: "doesn't strive",
        accepted: ["doesn't strive", "does not strive"],
        explanationZh: "字庫給的是 (not) strive，主詞 Jordan 為第三人稱單數、現在式，否定形寫作 doesn't strive（或 does not strive）。",
        explanationEn: "The box specifies '(not) strive'. With third-person singular 'Jordan' in present simple, use 'doesn't strive' (or 'does not strive')."
      },
      {
        id: "u3-ii-3",
        num: "II-3",
        type: "fill",
        context: "Part II Word Box: stage / invention / impactful / category / accidentally / (not) strive / soggy / estate / appreciate / entertainment",
        before: "Sally ",
        hint: "word from box",
        after: " dropped her phone when she was trying to take a picture on the way to school.",
        answer: "accidentally",
        accepted: ["accidentally"],
        explanationZh: "accidentally (adv.) 意為「意外地、不小心」，修飾動詞 dropped。",
        explanationEn: "'Accidentally' (adv.) modifies 'dropped', meaning by mistake / unintentionally."
      },
      {
        id: "u3-ii-4",
        num: "II-4",
        type: "fill",
        context: "Part II Word Box: stage / invention / impactful / category / accidentally / (not) strive / soggy / estate / appreciate / entertainment",
        before: "Our biology teacher explained that each ",
        hint: "word from box",
        after: " of animals has unique characteristics.",
        answer: "category",
        accepted: ["category"],
        explanationZh: "category (n.) 意為「類別、種類」。each category of animals＝每一類動物。",
        explanationEn: "'Category' (n.) means a class or group of things/animals with shared features."
      },
      {
        id: "u3-ii-5a",
        num: "II-5a",
        type: "fill",
        context: "Part II Word Box: stage / invention / impactful / category / accidentally / (not) strive / soggy / estate / appreciate / entertainment",
        before: "The ",
        hint: "word from box",
        after: " of the internet was one of the most impactful developments of the 20th century.",
        answer: "invention",
        accepted: ["invention"],
        explanationZh: "the invention of the internet 意為「網際網路的發明」。",
        explanationEn: "'Invention' (n.) fits 'The invention of the internet'."
      },
      {
        id: "u3-ii-5b",
        num: "II-5b",
        type: "fill",
        context: "Part II Word Box: stage / invention / impactful / category / accidentally / (not) strive / soggy / estate / appreciate / entertainment",
        before: "The invention of the internet was one of the most ",
        hint: "word from box",
        after: " developments of the 20th century.",
        answer: "impactful",
        accepted: ["impactful"],
        explanationZh: "impactful (adj.) 意為「有重大影響力的」，修飾名詞 developments。",
        explanationEn: "'Impactful' (adj.) means having a major effect or influence."
      },
      {
        id: "u3-ii-6a",
        num: "II-6a",
        type: "fill",
        context: "Part II Word Box: stage / invention / impactful / category / accidentally / (not) strive / soggy / estate / appreciate / entertainment",
        before: "In the final ",
        hint: "word from box",
        after: " of rehearsals for the school play, we focused on perfecting our lines and appreciating the teamwork involved.",
        answer: "stage",
        accepted: ["stage"],
        explanationZh: "in the final stage of rehearsals 意為「在排練的最後階段」。",
        explanationEn: "'Stage' (n.) here means a phase or period ('the final stage of rehearsals')."
      },
      {
        id: "u3-ii-6b",
        num: "II-6b",
        type: "fill",
        context: "Part II Word Box: stage / invention / impactful / category / accidentally / (not) strive / soggy / estate / appreciate / entertainment",
        before: "In the final stage of rehearsals for the school play, we focused on perfecting our lines and ",
        hint: "appreciate — change form if necessary",
        after: " the teamwork involved.",
        answer: "appreciating",
        accepted: ["appreciating"],
        explanationZh: "前面是 focused on perfecting ... and ______，與 perfecting 並列在介系詞 on 後面，所以 appreciate 要改為動名詞 appreciating！",
        explanationEn: "Parallel to 'perfecting' after the preposition 'on' ('focused on perfecting ... and appreciating'), so 'appreciate' must take the -ing form: 'appreciating'."
      },
      {
        id: "u3-ii-7a",
        num: "II-7a",
        type: "fill",
        context: "Part II (p.12) Word Box: accurately / desirable / obstacle / interchangeable / test / ideate",
        before: "In our science class, we were tasked with creating a project that ",
        hint: "word from box",
        after: " demonstrates the principles of physics.",
        answer: "accurately",
        accepted: ["accurately"],
        explanationZh: "修飾動詞 demonstrates 要用副詞 accurately（準確地），不可用形容詞 desirable。",
        explanationEn: "An adverb is needed to modify the verb 'demonstrates' -> 'accurately' (not the adjective 'desirable')."
      },
      {
        id: "u3-ii-7b",
        num: "II-7b",
        type: "fill",
        context: "Part II (p.12) Word Box: accurately / desirable / obstacle / interchangeable / test / ideate",
        before: "However, we faced a/an ",
        hint: "word from box",
        after: " when we realized our initial materials were not suitable.",
        answer: "obstacle",
        accepted: ["obstacle"],
        explanationZh: "obstacle (n.) 意為「障礙、困難」。face an obstacle＝面臨困難。",
        explanationEn: "'Obstacle' (n.) means a difficulty or problem that blocks progress."
      },
      {
        id: "u3-ii-7c",
        num: "II-7c",
        type: "fill",
        context: "Part II (p.12) Word Box: accurately / desirable / obstacle / interchangeable / test / ideate",
        before: "Fortunately, we discovered that some of our supplies were ",
        hint: "word from box",
        after: ", allowing us to adapt quickly.",
        answer: "interchangeable",
        accepted: ["interchangeable"],
        explanationZh: "interchangeable (adj.) 意為「可互換的」，因為材料可互換，所以能快速調整。",
        explanationEn: "'Interchangeable' (adj.) means able to be swapped or used in place of each other."
      },
      {
        id: "u3-ii-7d",
        num: "II-7d",
        type: "fill",
        context: "Part II (p.12) Word Box: accurately / desirable / obstacle / interchangeable / test / ideate",
        before: "As we ",
        hint: "test — change form if necessary",
        after: " our final model, we took time to ideate new ways to present our findings.",
        answer: "tested",
        accepted: ["tested"],
        explanationZh: "整段文章用過去式敘述（were tasked / faced / realized / took），所以 test 須改為過去式 tested。",
        explanationEn: "The whole paragraph is in the past tense, so 'test' changes to 'tested'."
      },
      {
        id: "u3-ii-7e",
        num: "II-7e",
        type: "fill",
        context: "Part II (p.12) Word Box: accurately / desirable / obstacle / interchangeable / test / ideate",
        before: "As we tested our final model, we took time to ",
        hint: "word from box",
        after: " new ways to present our findings.",
        answer: "ideate",
        accepted: ["ideate"],
        explanationZh: "ideate (v.) 意為「構思、發想創意」，接在 to 後面用原形動詞。",
        explanationEn: "'Ideate' (v.) means to form or brainstorm new ideas."
      },

      // Part III: TripTik 100 E-bike (p.12)
      {
        id: "u3-iii-a",
        num: "III-a",
        type: "fill",
        context: "Part III (TripTik 100 E-bike) Word Box: built-in / energy-efficient / demand for / feature / low-cost / moveable",
        before: "the most ",
        hint: "word from box",
        after: " model – 100 miles on a single charge",
        answer: "energy-efficient",
        accepted: ["energy-efficient"],
        explanationZh: "energy-efficient 意為「節能的、高能效的」（充電一次可行駛 100 英里）。",
        explanationEn: "'Energy-efficient' means using little energy to achieve a lot (100 miles on one charge)."
      },
      {
        id: "u3-iii-b",
        num: "III-b",
        type: "fill",
        context: "Part III (TripTik 100 E-bike) Word Box: built-in / energy-efficient / demand for / feature / low-cost / moveable",
        before: "has a ",
        hint: "word from box",
        after: " GPS (Global Positioning System) – can keep track of routes travelled",
        answer: "built-in",
        accepted: ["built-in"],
        explanationZh: "built-in 意為「內建的、內置的」（built-in GPS）。",
        explanationEn: "'Built-in' means integrated directly into the product ('a built-in GPS')."
      },
      {
        id: "u3-iii-c",
        num: "III-c",
        type: "fill",
        context: "Part III (TripTik 100 E-bike) Word Box: built-in / energy-efficient / demand for / feature / low-cost / moveable",
        before: "has a 'smart' brakes ",
        hint: "word from box",
        after: " – adjust brake force automatically",
        answer: "feature",
        accepted: ["feature"],
        explanationZh: "feature (n.) 意為「特色、功能」（smart brakes feature＝智能煞車功能）。",
        explanationEn: "'Feature' (n.) means a special characteristic or function of a product."
      },
      {
        id: "u3-iii-d",
        num: "III-d",
        type: "fill",
        context: "Part III (TripTik 100 E-bike) Word Box: built-in / energy-efficient / demand for / feature / low-cost / moveable",
        before: "a three-month wait for stock – there is a huge ",
        hint: "word from box",
        after: " this bike!",
        answer: "demand for",
        accepted: ["demand for"],
        explanationZh: "demand for 意為「對……的需求」（要等三個月才有貨，表示需求量很大）。",
        explanationEn: "'Demand for' means strong customer desire to buy a product."
      },
      {
        id: "u3-iii-e",
        num: "III-e",
        type: "fill",
        context: "Part III (TripTik 100 E-bike) Word Box: built-in / energy-efficient / demand for / feature / low-cost / moveable",
        before: "a/an ",
        hint: "word from box",
        after: " seat that adapts to different rider heights.",
        answer: "moveable",
        accepted: ["moveable", "movable"],
        explanationZh: "moveable 意為「可移動／可調節的」，可配合不同騎行者身高調整座椅。",
        explanationEn: "'Moveable' (or 'movable') means able to be moved or adjusted."
      },

      // Part IV: Podcast Interview — INVENTING THE FUTURE (p.13)
      {
        id: "u3-iv-1",
        num: "IV-1",
        type: "fill",
        context: "Part IV (T-spex Podcast) Word Box: demand for / design / feature / function / inspired by / launch / prototype / solution to",
        before: "Andy: Well, they're still in the development stage, but I have a ",
        hint: "word from box",
        after: " here. These are my T-spex, short for 'teacher's spectacles'.",
        answer: "prototype",
        accepted: ["prototype"],
        explanationZh: "prototype (n.) 意為「原型機、試作模型」，仍在開發階段時拿出來展示的是 prototype。",
        explanationEn: "'Prototype' (n.) is the first working model of an invention during development."
      },
      {
        id: "u3-iv-2",
        num: "IV-2",
        type: "fill",
        context: "Part IV (T-spex Podcast) Word Box: demand for / design / feature / function / inspired by / launch / prototype / solution to",
        before: "Andy: Yes, but these are not ordinary glasses. One ",
        hint: "word from box",
        after: " is rear vision – you can see behind you.",
        answer: "feature",
        accepted: ["feature"],
        explanationZh: "feature (n.) 意為「特點、特色」（其中一個特色是後視功能）。",
        explanationEn: "'Feature' (n.) refers to a notable quality or capability of the glasses."
      },
      {
        id: "u3-iv-3",
        num: "IV-3",
        type: "fill",
        context: "Part IV (T-spex Podcast) Word Box: demand for / design / feature / function / inspired by / launch / prototype / solution to",
        before: "Clare: Wow! What's the ",
        hint: "word from box",
        after: " of this button?",
        answer: "function",
        accepted: ["function"],
        explanationZh: "function (n.) 意為「功能、用途」（這顆按鈕的功能是什麼？）。",
        explanationEn: "'Function' (n.) means the purpose or role of a button or part."
      },
      {
        id: "u3-iv-4",
        num: "IV-4",
        type: "fill",
        context: "Part IV (T-spex Podcast) Word Box: demand for / design / feature / function / inspired by / launch / prototype / solution to",
        before: "Andy: The T-spex are a ",
        hint: "word from box",
        after: " that problem.",
        answer: "solution to",
        accepted: ["solution to"],
        explanationZh: "a solution to a problem 是固定搭配，意為「解決該問題的辦法」（注意介系詞 to 不可漏掉）。",
        explanationEn: "'Solution to' is the standard collocation: 'a solution to that problem'."
      },
      {
        id: "u3-iv-5",
        num: "IV-5",
        type: "fill",
        context: "Part IV (T-spex Podcast) Word Box: demand for / design / feature / function / inspired by / launch / prototype / solution to",
        before: "Clare: Which means you were ",
        hint: "word from box",
        after: " your time in the classroom?",
        answer: "inspired by",
        accepted: ["inspired by"],
        explanationZh: "be inspired by 意為「受到……的啟發」。",
        explanationEn: "'Inspired by' means getting creative ideas from an experience."
      },
      {
        id: "u3-iv-6",
        num: "IV-6",
        type: "fill",
        context: "Part IV (T-spex Podcast) Word Box: demand for / design / feature / function / inspired by / launch / prototype / solution to",
        before: "Andy: Yes. Also, I know from talking to other teachers that there is a ",
        hint: "word from box",
        after: " these T-spex.",
        answer: "demand for",
        accepted: ["demand for"],
        explanationZh: "there is a demand for ... 意為「市場對……有需求」。",
        explanationEn: "'Demand for' means people want to buy or use the product."
      },
      {
        id: "u3-iv-7",
        num: "IV-7",
        type: "fill",
        context: "Part IV (T-spex Podcast) Word Box: demand for / design / feature / function / inspired by / launch / prototype / solution to",
        before: "Andy: I showed many teachers my ",
        hint: "word from box",
        after: ". Some of them made suggestions, so I could improve the T-spex.",
        answer: "design",
        accepted: ["design"],
        explanationZh: "design (n.) 意為「設計、設計圖」。",
        explanationEn: "'Design' (n.) refers to the plan or blueprint of the invention."
      },
      {
        id: "u3-iv-8",
        num: "IV-8",
        type: "fill",
        context: "Part IV (T-spex Podcast) Word Box: demand for / design / feature / function / inspired by / launch / prototype / solution to",
        before: "Clare: Fantastic! Do you have a ",
        hint: "word from box",
        after: " date for your T-spex?",
        answer: "launch",
        accepted: ["launch"],
        explanationZh: "launch date 意為「上市／發布日期」。",
        explanationEn: "'Launch date' means the date when a new product is officially released."
      }
    ],

    // ==========================================
    // 6. S3_Tenses (Tenses Worksheet Text 1, 2, 3 — 21 blanks)
    // ==========================================
    "tenses": [
      // Text 1
      {
        id: "t-1-1",
        num: "1-1",
        type: "fill",
        context: "Text 1 · School Concert",
        before: "Before the school concert began, Maya ",
        hint: "practise",
        after: " the piano every evening for several weeks.",
        answer: "had been practising",
        accepted: ["had been practising", "had been practicing"],
        explanationZh: "「Before + 過去式 (began)」加上持續時間「for several weeks」，強調在過去某時間點之前一直持續進行的動作，用過去完成進行式：had been practising。",
        explanationEn: "'Before the concert began' + 'for several weeks' emphasizes an ongoing action up to a past event -> past perfect continuous: 'had been practising'."
      },
      {
        id: "t-1-2",
        num: "1-2",
        type: "fill",
        context: "Text 1 · School Concert",
        before: "Yesterday, she ",
        hint: "perform",
        after: " her favorite song in front of the audience.",
        answer: "performed",
        accepted: ["performed"],
        explanationZh: "時間副詞 Yesterday（昨天）表示明確的過去時間，用過去簡單式 performed。",
        explanationEn: "'Yesterday' marks a finished past time -> past simple: 'performed'."
      },
      {
        id: "t-1-3",
        num: "1-3",
        type: "fill",
        context: "Text 1 · School Concert",
        before: "She ",
        hint: "receive",
        after: " many compliments since the concert,",
        answer: "has received",
        accepted: ["has received"],
        explanationZh: "since the concert（自音樂會以來至今）是現在完成式的典型標誌，主詞 she 用 has received。",
        explanationEn: "'Since the concert' connects a past starting point to the present -> present perfect: 'has received'."
      },
      {
        id: "t-1-4",
        num: "1-4",
        type: "fill",
        context: "Text 1 · School Concert",
        before: "...and she now ",
        hint: "help",
        after: " other students prepare for their performances.",
        answer: "is helping",
        accepted: ["is helping"],
        explanationZh: "時間副詞 now 表示現在正在進行的動作，用現在進行式 is helping。",
        explanationEn: "'Now' indicates an action happening currently -> present continuous: 'is helping'."
      },

      // Text 2
      {
        id: "t-2-1",
        num: "2-1",
        type: "fill",
        context: "Text 2 · Late to the Restaurant",
        before: "Tony: Why ",
        hint: "you / late",
        after: " to the restaurant yesterday?",
        answer: "were you late",
        accepted: ["were you late"],
        explanationZh: "yesterday 用過去式，形容詞 late 需搭配 be 動詞，問句倒裝為 were you late。",
        explanationEn: "'Yesterday' requires past simple; with the adjective 'late', use 'be' in question order: 'were you late'."
      },
      {
        id: "t-2-2",
        num: "2-2",
        type: "fill",
        context: "Text 2 · Late to the Restaurant",
        before: "Tony: How unlucky! What ",
        hint: "you / do",
        after: " when I called you?",
        answer: "were you doing",
        accepted: ["were you doing"],
        explanationZh: "when I called you（當我打電話給你時）指過去某一刻正在做什麼，用過去進行式：were you doing。",
        explanationEn: "An action in progress at a specific past moment ('when I called you') -> past continuous: 'were you doing'."
      },
      {
        id: "t-2-3",
        num: "2-3",
        type: "fill",
        context: "Text 2 · Late to the Restaurant",
        before: "Kitty: I ",
        hint: "wait",
        after: " at the platform for almost fifteen minutes before the next train arrived.",
        answer: "had been waiting",
        accepted: ["had been waiting"],
        explanationZh: "「for almost fifteen minutes」＋「before the next train arrived」強調在過去某動作前持續進行了一段時間，用過去完成進行式 had been waiting。",
        explanationEn: "'For almost fifteen minutes before the next train arrived' -> past perfect continuous: 'had been waiting'."
      },
      {
        id: "t-2-4",
        num: "2-4",
        type: "fill",
        context: "Text 2 · Late to the Restaurant",
        before: "Kitty: I had been waiting at the platform for almost fifteen minutes before the next train ",
        hint: "arrive",
        after: ".",
        answer: "arrived",
        accepted: ["arrived"],
        explanationZh: "在 before 子句中表示過去較晚發生的單次事件，用過去簡單式 arrived。",
        explanationEn: "The later past event in the 'before' clause takes past simple: 'arrived'."
      },
      {
        id: "t-2-5",
        num: "2-5",
        type: "fill",
        context: "Text 2 · Late to the Restaurant",
        before: "Kitty: The previous train ",
        hint: "already / leave",
        after: " by the time I got there.",
        answer: "had already left",
        accepted: ["had already left"],
        explanationZh: "「by the time + 過去式」搭配 already，表示在過去某刻之前已經完成的動作，用過去完成式 had already left。",
        explanationEn: "'By the time I got there' + 'already' -> past perfect: 'had already left'."
      },
      {
        id: "t-2-6",
        num: "2-6",
        type: "fill",
        context: "Text 2 · Late to the Restaurant",
        before: "Kitty: The previous train had already left by the time I ",
        hint: "get",
        after: " there.",
        answer: "got",
        accepted: ["got"],
        explanationZh: "by the time 後面描述過去到達的那一刻，用過去簡單式 got。",
        explanationEn: "The 'by the time' clause uses past simple: 'got'."
      },
      {
        id: "t-2-7",
        num: "2-7",
        type: "fill",
        context: "Text 2 · Late to the Restaurant",
        before: "Tony: ",
        hint: "you / have",
        after: " to wait much longer?",
        answer: "Did you have",
        accepted: ["Did you have"],
        explanationZh: "詢問過去是否必須等更久，一般動詞 have to 的過去簡單式問句用 Did you have。",
        explanationEn: "Past simple question with 'have to' uses 'Did': 'Did you have'."
      },
      {
        id: "t-2-8",
        num: "2-8",
        type: "fill",
        context: "Text 2 · Late to the Restaurant",
        before: "Kitty: Yes, but I ",
        hint: "get",
        after: " to the restaurant as soon as I could.",
        answer: "got",
        accepted: ["got"],
        explanationZh: "後文搭配過去式 could，敘述昨天發生的事，用過去簡單式 got。",
        explanationEn: "Matches past tense 'could' for a finished past event -> 'got'."
      },

      // Text 3
      {
        id: "t-3-1",
        num: "3-1",
        type: "fill",
        context: "Text 3 · City Book Fair",
        before: "Mark: Lisa! What a coincidence. ",
        hint: "you / try",
        after: " to take photos with the publishers and bought anything yet?",
        answer: "Have you tried",
        accepted: ["Have you tried"],
        explanationZh: "句尾有 yet 且與後面並列 bought，詢問「到目前為止有沒有試過……」，用現在完成式 Have you tried。",
        explanationEn: "'Yet' and parallel past participle 'bought' signal present perfect: 'Have you tried'."
      },
      {
        id: "t-3-2",
        num: "3-2",
        type: "fill",
        context: "Text 3 · City Book Fair",
        before: "Mark: You should. I ",
        hint: "arrive",
        after: " an hour ago,",
        answer: "arrived",
        accepted: ["arrived"],
        explanationZh: "an hour ago（一小時前）是明確過去時間，必須用過去簡單式 arrived。",
        explanationEn: "'An hour ago' is a specific finished past time -> past simple: 'arrived'."
      },
      {
        id: "t-3-3",
        num: "3-3",
        type: "fill",
        context: "Text 3 · City Book Fair",
        before: "...and I ",
        hint: "already / buy",
        after: " too many books.",
        answer: "have already bought",
        accepted: ["have already bought"],
        explanationZh: "already 表示「（至今）已經買了太多書」，強調現在手上的結果，用現在完成式 have already bought。",
        explanationEn: "'Already' expressing a present result -> present perfect: 'have already bought'."
      },
      {
        id: "t-3-4",
        num: "3-4",
        type: "fill",
        context: "Text 3 · City Book Fair",
        before: "Mark: A science-fiction novel, a cookbook, and a travel guide. I ",
        hint: "come",
        after: " to this fair every year, but I always discover something new.",
        answer: "come",
        accepted: ["come"],
        explanationZh: "every year（每年）表示習慣性動作，用現在簡單式 come。",
        explanationEn: "'Every year' describes a regular habit -> present simple: 'come'."
      },
      {
        id: "t-3-5",
        num: "3-5",
        type: "fill",
        context: "Text 3 · City Book Fair",
        before: "Lisa: I know. Look at that booth! People ",
        hint: "queue",
        after: " for the new fantasy series. Shall we join them?",
        answer: "are queuing",
        accepted: ["are queuing", "are queueing"],
        explanationZh: "Look at that booth!（看那個攤位！）提示眼前正在發生的動作，用現在進行式 are queuing。",
        explanationEn: "'Look at that booth!' signals an action happening right now -> present continuous: 'are queuing'."
      },
      {
        id: "t-3-6",
        num: "3-6",
        type: "fill",
        context: "Text 3 · City Book Fair",
        before: "Mark: Sure. I ",
        hint: "hear",
        after: " that the author is here today, too.",
        answer: "have heard",
        accepted: ["have heard", "heard"],
        explanationZh: "表示「我聽說作者今天也在這裡」（消息與現在有關），工作紙標準答案為現在完成式 have heard。",
        explanationEn: "Present perfect 'have heard' is used for recent news relevant to now ('today')."
      },
      {
        id: "t-3-7",
        num: "3-7",
        type: "fill",
        context: "Text 3 · City Book Fair",
        before: "Lisa: Really? I'd love to get my book signed. Do you know when the signing ",
        hint: "start",
        after: "?",
        answer: "starts",
        accepted: ["starts"],
        explanationZh: "活動行程／時間表（簽書會幾點開始）用現在簡單式，主詞 the signing 為單數，填 starts。",
        explanationEn: "Scheduled events/timetables use present simple -> 'starts'."
      },
      {
        id: "t-3-8",
        num: "3-8",
        type: "fill",
        context: "Text 3 · City Book Fair",
        before: "Lisa: By the way, ",
        hint: "you / know",
        after: " when the fair finishes?",
        answer: "do you know",
        accepted: ["do you know"],
        explanationZh: "know 是狀態動詞，詢問現在是否知道，用現在簡單式問句 do you know。",
        explanationEn: "'Know' is a stative verb; use present simple question -> 'do you know'."
      },
      {
        id: "t-3-9",
        num: "3-9",
        type: "fill",
        context: "Text 3 · City Book Fair",
        before: "Mark: It finishes this Sunday, so we'd better ",
        hint: "make",
        after: " the most of it today.",
        answer: "make",
        accepted: ["make"],
        explanationZh: "固定句型 had better ('d better) + 原形動詞（最好做某事），所以填 make。",
        explanationEn: "'Had better' ('d better) is always followed by the bare infinitive -> 'make'."
      }
    ],

    // ==========================================
    // 7. Asking for Directions (PDF Q1-10)
    // ==========================================
    "directions": [
      {
        id: "dir-1",
        num: 1,
        type: "mc",
        prompt: "A: Excuse me, how can I get to the nearest train station?\nB: ______",
        options: [
          { key: "A", text: "Yes, I take the train to school every day." },
          { key: "B", text: "Go straight ahead and turn left at the bank." },
          { key: "C", text: "No, the train ticket is not very expensive." },
          { key: "D", text: "Sorry, I forgot to bring my umbrella today." }
        ],
        answer: "B",
        explanationZh: "A 問「請問怎樣去最近的火車站？」(how can I get to...)，應該回答指路方向：「Go straight ahead and turn left at the bank.（直走並在銀行處左轉）」。",
        explanationEn: "A is asking for directions ('how can I get to...'). The correct reply gives clear directions: 'Go straight ahead and turn left at the bank.'"
      },
      {
        id: "dir-2",
        num: 2,
        type: "mc",
        prompt: "Tom: Is the Ruins of St. Paul far from here, Amy?\nAmy: ______",
        options: [
          { key: "A", text: "No, it's just a five-minute walk from here." },
          { key: "B", text: "Yes, the museum opens at nine o'clock." },
          { key: "C", text: "No, I visited it with my parents last week." },
          { key: "D", text: "Yes, there are many old pictures inside." }
        ],
        answer: "A",
        explanationZh: "Tom 問「大三巴離這裡遠嗎？」，應回答距離／步行時間：「No, it's just a five-minute walk from here.（不遠，從這裡走路只要五分鐘）」。",
        explanationEn: "Tom asks about distance ('Is it far from here?'). The correct reply directly answers the distance: 'No, it's just a five-minute walk from here.'"
      },
      {
        id: "dir-3",
        num: 3,
        type: "mc",
        prompt: "A: ______\nB: Walk past the post office, and you'll see it on your right.",
        options: [
          { key: "A", text: "What time does the post office close today?" },
          { key: "B", text: "Could you tell me where the Red Library is?" },
          { key: "C", text: "How much does it cost to send a letter?" },
          { key: "D", text: "Did you buy any stamps at the post office?" }
        ],
        answer: "B",
        explanationZh: "B 回答了路線指示「走過郵局，你就會在右邊看到它」，因此 A 一定是在問某個地點在哪裡：「Could you tell me where the Red Library is?」。",
        explanationEn: "B gives walking directions ('Walk past the post office, and you'll see it on your right'), so A must be asking for a location ('Could you tell me where the Red Library is?')."
      },
      {
        id: "dir-4",
        num: 4,
        type: "mc",
        prompt: "David: Excuse me, am I going the right way to the bus stop?\nSarah: ______",
        options: [
          { key: "A", text: "The bus usually comes every ten minutes." },
          { key: "B", text: "You can wait for the bus over there." },
          { key: "C", text: "Sorry, you need to go back and turn right." },
          { key: "D", text: "It takes about twenty minutes by taxi." }
        ],
        answer: "C",
        explanationZh: "David 問「請問我這樣走去巴士站方向對嗎？」，Sarah 應回答方向是否正確：「Sorry, you need to go back and turn right.（抱歉，你需要往回走然後右轉）」。",
        explanationEn: "David asks whether he is heading in the right direction. The correct reply directly corrects his route: 'Sorry, you need to go back and turn right.'"
      },
      {
        id: "dir-5",
        num: 5,
        type: "mc",
        prompt: "A: Where is the nearest supermarket around here?\nB: ______",
        options: [
          { key: "A", text: "I usually buy fruit and snacks there." },
          { key: "B", text: "It is open from morning until night." },
          { key: "C", text: "There is one right across from the bakery." },
          { key: "D", text: "You can pay by cash or phone." }
        ],
        answer: "C",
        explanationZh: "A 問「這附近最近的超市在哪裡？」，應回答具體位置：「There is one right across from the bakery.（麵包店正對面就有一間）」（across from＝在……對面）。",
        explanationEn: "A asks for the location ('Where is...'). The correct reply gives the exact location: 'There is one right across from the bakery.'"
      },
      {
        id: "dir-6",
        num: 6,
        type: "mc",
        prompt: "Kevin: Should I take the first turning on the left, Chloe?\nChloe: ______",
        options: [
          { key: "A", text: "No, take the second turning on the left instead." },
          { key: "B", text: "Yes, I left my schoolbag on the chair there." },
          { key: "C", text: "No, there are many cars on the road today." },
          { key: "D", text: "Yes, the park is a nice place to walk." }
        ],
        answer: "A",
        explanationZh: "Kevin 問「我應該在第一個路口左轉嗎？」，應直接回答轉彎指示：「No, take the second turning on the left instead.（不，改在第二個路口左轉）」。",
        explanationEn: "Kevin asks which turning to take. The correct reply directly answers and corrects him: 'No, take the second turning on the left instead.'"
      },
      {
        id: "dir-7",
        num: 7,
        type: "mc",
        prompt: "A: ______\nB: Yes, just cross the bridge and it's in front of you.",
        options: [
          { key: "A", text: "When will the shopping mall open?" },
          { key: "B", text: "Is the shopping mall across the river?" },
          { key: "C", text: "What do you want to buy at the mall?" },
          { key: "D", text: "How many floors does the mall have?" }
        ],
        answer: "B",
        explanationZh: "B 以 Yes 開頭並說「只要過了橋，它就在你面前」，因此 A 是一個關於位置的 Yes/No 問句：「Is the shopping mall across the river?（商場在河對面嗎？）」。",
        explanationEn: "B replies 'Yes, just cross the bridge and it's in front of you,' matching the Yes/No location question 'Is the shopping mall across the river?'."
      },
      {
        id: "dir-8",
        num: 8,
        type: "mc",
        prompt: "Ms. Lee: Thank you very much for showing me the way to the restaurant.\nBen: ______",
        options: [
          { key: "A", text: "Go straight and turn right at the corner." },
          { key: "B", text: "The hospital is next to the police station." },
          { key: "C", text: "I hope you will get well very soon." },
          { key: "D", text: "You're welcome. Have a nice day!" }
        ],
        answer: "D",
        explanationZh: "對方說「非常感謝你為我指路」，禮貌的回應是：「You're welcome. Have a nice day!（不客氣，祝你有美好的一天！）」。",
        explanationEn: "The polite response to 'Thank you very much' is 'You're welcome. Have a nice day!'."
      },
      {
        id: "dir-9",
        num: 9,
        type: "mc",
        prompt: "A: Which bus goes to the Macao Tower from here?\nB: ______",
        options: [
          { key: "A", text: "It is quite far from our school." },
          { key: "B", text: "You can take Bus 9A. It stops outside the entrance." },
          { key: "C", text: "We plan to have a walk this Sunday." },
          { key: "D", text: "Let’s enjoy our dinner there." }
        ],
        answer: "B",
        explanationZh: "A 問「從這裡搭哪路巴士可以到澳門旅遊塔？」，應直接回答路線號碼：「You can take Bus 9A. It stops outside the entrance.」。",
        explanationEn: "A asks 'Which bus goes to the Macao Tower?'. The correct reply directly answers with the bus number and stop info ('You can take Bus 9A...')."
      },
      {
        id: "dir-10",
        num: 10,
        type: "mc",
        prompt: "A: ______\nB: You can walk along this road and turn left.",
        options: [
          { key: "A", text: "How long does it take to walk around Senado Square?" },
          { key: "B", text: "Excuse me, how can I get to Senado Square?" },
          { key: "C", text: "What is Senado Square famous for?" },
          { key: "D", text: "Who did you go to Senado Square with?" }
        ],
        answer: "B",
        explanationZh: "B 給出步行路線「你可以沿著這條路走然後左轉」，因此 A 是在問如何前往議事亭前地：「Excuse me, how can I get to Senado Square?」。",
        explanationEn: "B gives walking directions, answering 'Excuse me, how can I get to Senado Square?'."
      }
    ]
  }
};
