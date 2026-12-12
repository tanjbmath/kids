
/* ---------------- DATA ---------------- */
const UI_TEXT = {
  en: {
    langName:"English", flag:"🇬🇧",
    pickLevel:"Choose your level", level1:"Standard 1", level2:"Standard 2",
    level1sub:"Easier · 4-6 words", level2sub:"Harder · 6-10 words",
    fillBlankCard:"Fill in the Blank", fillBlankCardSub:"Pick the missing word",
    fillBlankModeHeading:"Choose a mode",
    fillBlankOne:"Fill in One Blank", fillBlankOneSub:"Easier · 1 missing word",
    fillBlankTwo:"Fill in Two Blanks", fillBlankTwoSub:"Harder · 2 missing words",
    fillBlankInstrBody:"Read the sentence and tap the correct word to fill in each blank. You have 2 tries per question!",
    fillBlankHint:"Tap the correct word to fill in the blank.",
    fillBlankSelectAll:"Please choose a word for every blank!",
    detectiveCard:"Word Detective", detectiveCardSub:"Crack the missing letters",
    detectiveDifficultyHeading:"Choose your difficulty",
    detectiveEasy:"Easy", detectiveEasySub:"Hide 1 letter",
    detectiveMedium:"Medium", detectiveMediumSub:"Hide 2 letters",
    detectiveHard:"Hard", detectiveHardSub:"Hide 3 letters",
    detectiveInstrBody:"Tap the correct letters to complete the word. Use the hint button if you get stuck!",
    detectiveFillAll:"Please fill in every letter first!",
    detectiveShowAnswer:"The correct word is:",
    detectiveMeaningBtn:"🔊 Meaning",
    instrTitle:"How to play", instrBody:"Tap the scrambled words below in the correct order to build the sentence. You have 2 tries per question!",
    startPlay:"Let's Play!", checkBtn:"Check", clearBtn:"Clear", removeHint:"Tap a placed word to remove it.",
    questionWorth:"This question is worth", marksWord:"marks", marksLeftWord:"marks left", nextBtn:"Next ▶",
    correctMsgs:["Amazing!","Great job!","You're a star!","Super!","Well done!"],
    wrongMsg:"Try again!", showAnswer:"The correct sentence is:",
    vocabPickBase:"Which language do you know best?", vocabPickTarget:"Which language do you want to match?",
    vocabInstrTitle:"How to play", vocabInstrBody:"Tap a word on one side, then tap its matching translation on the other side. Match all 8 pairs!",
    vocabHint:"Tap a word, then tap its match!",
    vocabCorrectMsgs:["Great match!","Nice one!","You got it!","Perfect!","Well matched!"],
    vocabMismatchMsg:"Not quite — try again!", vocabStart:"Let's Play!",
    vocabCorrectLbl:"MATCHED", vocabWrongLbl:"NEEDED RETRY", changeLangs:"Change Languages",
    vocabReviewTitle:"🎉 Great job! Take a moment to review these words before you continue.",
    vocabContinueBtn:"Continue ▶",
    vocabBonusBtn:"🌟 Start Bonus Round ▶",
    vocabBonusBanner:"🌟 Bonus Round! Match again — no hints this time!",
    vocabBonusSpeech:"No hints this time — you've got this!",
    vocabBonusReviewTitle:"🌟 Amazing! You matched everything without any hints!",
    storyInstrTitle:"How to play",
    storyStart:"Let's Play!",
    storyInstrBody:"Read two stories. Tap a word to fill the highlighted blank, or tap a different blank first. Correct words stay. Each blank starts at 10 marks. Wrong words cost 2 marks on that blank only. At zero, that answer is shown.",
    storyLevel1Sub:"5 blanks per story",
    storyLevel2Sub:"8 blanks per story",
    storyCounter:"Story",
    storyBlank:"Blank",
    storyRevealed:"Answer shown:",
    storySaveTile:"That word fits here, but another blank needs it. No marks lost.",
    storyTileCorrect:"Correct!",
    storyAltCorrect:"That fits too!",
    storyComplete:"Story complete!",
    storyPointsLabel:"Story points left",
    storyTryAnother:"Try another word",
    storyNext:"Next story →",
    storyResults:"See results →",
    storyLoading:"Loading stories…",
    storyLoadError:"Couldn’t load the stories. Tap Play to try again.",
    storyStatFinished:"STORIES FINISHED",
    storyStatWrong:"WRONG TILES",
    quitConfirm:"Finish this round now?",
    quitCancel:"Keep Playing", quitStop:"Stop",
    grades:{
      "A+":{emoji:"🏆",label:"A+",msg:"Excellent!"},
      "A":{emoji:"🥇",label:"A",msg:"Great Job!"},
      "B":{emoji:"🥈",label:"B",msg:"Well Done!"},
      "C":{emoji:"🥉",label:"C",msg:"Good Effort!"},
      "D":{emoji:"🙂",label:"D",msg:"Keep Practising!"},
      "F":{emoji:"🌱",label:"—",msg:"Needs More Practice — Don't Give Up!"}
    }
  },
  ms: {
    langName:"Bahasa Melayu", flag:"🇲🇾",
    pickLevel:"Pilih tahap anda", level1:"Tahun 1", level2:"Tahun 2",
    level1sub:"Mudah · 4-6 perkataan", level2sub:"Sukar · 6-10 perkataan",
    fillBlankCard:"Isi Tempat Kosong", fillBlankCardSub:"Pilih perkataan yang tepat",
    fillBlankModeHeading:"Pilih mod",
    fillBlankOne:"Isi Satu Tempat Kosong", fillBlankOneSub:"Mudah · 1 perkataan hilang",
    fillBlankTwo:"Isi Dua Tempat Kosong", fillBlankTwoSub:"Sukar · 2 perkataan hilang",
    fillBlankInstrBody:"Baca ayat itu dan ketik perkataan yang betul untuk mengisi setiap tempat kosong. Anda ada 2 percubaan setiap soalan!",
    fillBlankHint:"Ketik perkataan yang betul untuk mengisi tempat kosong.",
    fillBlankSelectAll:"Sila pilih satu perkataan untuk setiap tempat kosong!",
    detectiveCard:"Detektif Perkataan", detectiveCardSub:"Cari huruf yang hilang",
    detectiveDifficultyHeading:"Pilih tahap kesukaran",
    detectiveEasy:"Mudah", detectiveEasySub:"Sembunyi 1 huruf",
    detectiveMedium:"Sederhana", detectiveMediumSub:"Sembunyi 2 huruf",
    detectiveHard:"Sukar", detectiveHardSub:"Sembunyi 3 huruf",
    detectiveInstrBody:"Ketik huruf yang betul untuk melengkapkan perkataan. Gunakan butang petunjuk jika anda tersekat!",
    detectiveFillAll:"Sila isi setiap huruf dahulu!",
    detectiveShowAnswer:"Perkataan yang betul ialah:",
    detectiveMeaningBtn:"🔊 Makna",
    instrTitle:"Cara bermain", instrBody:"Ketik perkataan yang bercelaru mengikut susunan yang betul untuk membina ayat. Anda ada 2 percubaan setiap soalan!",
    startPlay:"Jom Main!", checkBtn:"Semak", clearBtn:"Padam", removeHint:"Ketik perkataan untuk membuangnya.",
    questionWorth:"Soalan ini bernilai", marksWord:"markah", marksLeftWord:"markah lagi", nextBtn:"Seterusnya ▶",
    correctMsgs:["Hebat!","Syabas!","Anda bintang!","Bagus sekali!","Terbaik!"],
    wrongMsg:"Cuba lagi!", showAnswer:"Ayat yang betul ialah:",
    vocabPickBase:"Bahasa apa yang anda paling arif?", vocabPickTarget:"Bahasa apa yang anda mahu padankan?",
    vocabInstrTitle:"Cara bermain", vocabInstrBody:"Ketik satu perkataan di satu sisi, kemudian ketik terjemahan yang sepadan di sisi lain. Padankan semua 8 pasangan!",
    vocabHint:"Ketik satu perkataan, kemudian ketik padanannya!",
    vocabCorrectMsgs:["Padanan tepat!","Bagus!","Betul!","Cantik!","Padanan hebat!"],
    vocabMismatchMsg:"Belum tepat — cuba lagi!", vocabStart:"Jom Main!",
    vocabCorrectLbl:"DIPADANKAN", vocabWrongLbl:"PERLU ULANG", changeLangs:"Tukar Bahasa",
    vocabReviewTitle:"🎉 Syabas! Luangkan masa untuk mengulang kaji perkataan ini sebelum anda teruskan.",
    vocabContinueBtn:"Teruskan ▶",
    vocabBonusBtn:"🌟 Mula Pusingan Bonus ▶",
    vocabBonusBanner:"🌟 Pusingan Bonus! Padankan semula — tiada petunjuk kali ini!",
    vocabBonusSpeech:"Tiada petunjuk kali ini — anda pasti boleh!",
    vocabBonusReviewTitle:"🌟 Hebat! Anda padankan semuanya tanpa sebarang petunjuk!",
    storyInstrTitle:"Cara bermain",
    storyStart:"Jom Main!",
    storyInstrBody:"Baca dua cerita. Ketik perkataan untuk mengisi tempat kosong yang ditandakan, atau pilih tempat kosong lain. Jawapan yang betul kekal. Setiap tempat kosong bernilai 10 markah. Jawapan yang salah menolak 2 markah untuk tempat kosong itu sahaja. Pada 0 markah, jawapan akan ditunjukkan.",
    storyLevel1Sub:"5 tempat kosong setiap cerita",
    storyLevel2Sub:"8 tempat kosong setiap cerita",
    storyCounter:"Cerita",
    storyBlank:"Tempat kosong",
    storyRevealed:"Jawapan ditunjukkan:",
    storySaveTile:"Perkataan ini sesuai di sini, tetapi diperlukan untuk tempat kosong lain. Tiada markah ditolak.",
    storyTileCorrect:"Betul!",
    storyAltCorrect:"Jawapan itu juga sesuai!",
    storyComplete:"Cerita selesai!",
    storyPointsLabel:"Baki markah cerita",
    storyTryAnother:"Cuba perkataan lain",
    storyNext:"Cerita seterusnya →",
    storyResults:"Lihat keputusan →",
    storyLoading:"Memuatkan cerita…",
    storyLoadError:"Cerita tidak dapat dimuatkan. Ketik Jom Main untuk mencuba lagi.",
    storyStatFinished:"CERITA SELESAI",
    storyStatWrong:"JAWAPAN SALAH",
    quitConfirm:"Tamatkan pusingan ini sekarang?",
    quitCancel:"Terus Bermain", quitStop:"Berhenti",
    grades:{
      "A+":{emoji:"🏆",label:"A+",msg:"Cemerlang!"},
      "A":{emoji:"🥇",label:"A",msg:"Kerja Bagus!"},
      "B":{emoji:"🥈",label:"B",msg:"Syabas!"},
      "C":{emoji:"🥉",label:"C",msg:"Usaha Baik!"},
      "D":{emoji:"🙂",label:"D",msg:"Terus Berlatih!"},
      "F":{emoji:"🌱",label:"—",msg:"Perlu Lebih Latihan — Jangan Putus Asa!"}
    }
  },
  zh: {
    langName:"简体中文", flag:"🇨🇳",
    pickLevel:"选择你的级别", level1:"一年级", level2:"二年级",
    level1sub:"简单 · 3-5个词", level2sub:"较难 · 5-8个词",
    fillBlankCard:"填空练习", fillBlankCardSub:"选出缺少的词语",
    fillBlankModeHeading:"选择模式",
    fillBlankOne:"填一个空", fillBlankOneSub:"简单 · 缺一个词",
    fillBlankTwo:"填两个空", fillBlankTwoSub:"较难 · 缺两个词",
    fillBlankInstrBody:"读一读句子，点击正确的词语填入每个空格。每题有两次机会！",
    fillBlankHint:"点击正确的词语来填空。",
    fillBlankSelectAll:"请为每个空格选一个词语！",
    detectiveCard:"词语侦探", detectiveCardSub:"找出缺少的字",
    detectiveDifficultyHeading:"选择难度",
    detectiveEasy:"简单", detectiveEasySub:"隐藏1个字母",
    detectiveMedium:"中等", detectiveMediumSub:"隐藏2个字母",
    detectiveHard:"困难", detectiveHardSub:"隐藏3个字母",
    detectiveInstrBody:"点击正确的字来完成词语。如果卡住了，可以使用提示按钮！",
    detectiveFillAll:"请先填满每一个空格！",
    detectiveShowAnswer:"正确答案是：",
    detectiveMeaningBtn:"🔊 意思",
    instrTitle:"游戏玩法", instrBody:"按照正确的顺序点击下面打乱的词语，组成正确的句子。每题有两次机会！",
    startPlay:"开始游戏！", checkBtn:"检查", clearBtn:"清除", removeHint:"点击已放置的词语可以移除它。",
    questionWorth:"这一题的满分是", marksWord:"分", marksLeftWord:"分剩余", nextBtn:"下一题 ▶",
    correctMsgs:["太棒了！","做得好！","你是明星！","真厉害！","非常好！"],
    wrongMsg:"再试一次！", showAnswer:"正确的句子是：",
    vocabPickBase:"你最熟悉哪种语言？", vocabPickTarget:"你想配对哪种语言？",
    vocabInstrTitle:"游戏玩法", vocabInstrBody:"先点击一边的词语，再点击另一边对应的翻译。配对全部8对吧！",
    vocabHint:"先点击一个词，再点击它的配对！",
    vocabCorrectMsgs:["配对成功！","真棒！","太好了！","完美！","配对正确！"],
    vocabMismatchMsg:"不太对，再试一次！", vocabStart:"开始游戏！",
    vocabCorrectLbl:"配对成功", vocabWrongLbl:"需要重试", changeLangs:"更改语言",
    vocabReviewTitle:"🎉 做得好！继续之前，先花点时间复习这些词语吧。",
    vocabContinueBtn:"继续 ▶",
    vocabBonusBtn:"🌟 开始奖励回合 ▶",
    vocabBonusBanner:"🌟 奖励回合！再配对一次——这次没有提示！",
    vocabBonusSpeech:"这次没有提示——你一定可以的！",
    vocabBonusReviewTitle:"🌟 太厉害了！你在没有任何提示的情况下完成了配对！",
    storyInstrTitle:"游戏玩法",
    storyStart:"开始游戏!",
    storyInstrBody:"每轮读两个故事。点词语填入标出的空格，也可以先选别的空格。答对的词语会保留。每个空格有10分，答错只扣该空格2分。扣完后只显示该空格的答案。",
    storyLevel1Sub:"每篇5个空格",
    storyLevel2Sub:"每篇8个空格",
    storyCounter:"故事",
    storyBlank:"空格",
    storyRevealed:"正确答案：",
    storySaveTile:"这个词也说得通，但另一个空格需要它。不扣分。",
    storyTileCorrect:"答对了！",
    storyAltCorrect:"这个答案也可以！",
    storyComplete:"故事完成！",
    storyPointsLabel:"本篇剩余分数",
    storyTryAnother:"再选一个词语",
    storyNext:"下一个故事 →",
    storyResults:"查看成绩 →",
    storyLoading:"故事加载中…",
    storyLoadError:"故事加载失败。请点击开始游戏再试一次。",
    storyStatFinished:"完成的故事",
    storyStatWrong:"选错次数",
    quitConfirm:"现在要结束这一轮吗？",
    quitCancel:"继续游戏", quitStop:"停止",
    grades:{
      "A+":{emoji:"🏆",label:"A+",msg:"太优秀了！"},
      "A":{emoji:"🥇",label:"A",msg:"做得好！"},
      "B":{emoji:"🥈",label:"B",msg:"不错！"},
      "C":{emoji:"🥉",label:"C",msg:"继续努力！"},
      "D":{emoji:"🙂",label:"D",msg:"要多多练习！"},
      "F":{emoji:"🌱",label:"—",msg:"需要更多练习 — 不要放弃！"}
    }
  }
};

// Each entry: tokens array in CORRECT order. Topic noted for variety/future expansion.
const BANK = {
  en:{
    1:[
      {topic:"Family", tokens:["I","love","my","family"]},
      {topic:"Family", tokens:["My","family","is","happy"]},
      {topic:"Family", tokens:["I","have","one","brother"]},
      {topic:"Family", tokens:["My","mother","is","kind"]},
      {topic:"School", tokens:["I","go","to","school"]},
      {topic:"School", tokens:["School","starts","at","eight"]},
      {topic:"School", tokens:["I","like","my","school"]},
      {topic:"School", tokens:["My","school","is","big"]},
      {topic:"Friends", tokens:["She","is","my","friend"]},
      {topic:"Friends", tokens:["My","friends","are","kind"]},
      {topic:"Friends", tokens:["I","play","with","friends"]},
      {topic:"Friends", tokens:["He","is","a","good","friend"]},
      {topic:"Animals", tokens:["The","cat","is","cute"]},
      {topic:"Animals", tokens:["I","have","a","dog"]},
      {topic:"Animals", tokens:["The","bird","can","fly"]},
      {topic:"Animals", tokens:["The","fish","can","swim"]},
      {topic:"Food", tokens:["I","like","fried","rice"]},
      {topic:"Food", tokens:["I","eat","bread","every","day"]},
      {topic:"Food", tokens:["She","likes","sweet","mangoes"]},
      {topic:"Food", tokens:["We","drink","milk","every","day"]},
      {topic:"Weather", tokens:["Today","is","very","hot"]},
      {topic:"Weather", tokens:["It","is","raining","today"]},
      {topic:"Weather", tokens:["The","wind","is","strong"]},
      {topic:"Weather", tokens:["Today","is","very","cold"]},
      {topic:"Colours", tokens:["My","bag","is","blue"]},
      {topic:"Colours", tokens:["Her","dress","is","pink"]},
      {topic:"Colours", tokens:["The","sun","is","yellow"]},
      {topic:"Colours", tokens:["My","shoes","are","white"]},
      {topic:"Numbers", tokens:["I","have","two","pens"]},
      {topic:"Numbers", tokens:["She","has","three","books"]},
      {topic:"Numbers", tokens:["I","see","five","birds"]},
      {topic:"Numbers", tokens:["We","have","four","chairs"]},
      {topic:"Daily routines", tokens:["I","brush","my","teeth"]},
      {topic:"Daily routines", tokens:["I","wake","up","early"]},
      {topic:"Daily routines", tokens:["I","eat","my","breakfast"]},
      {topic:"Daily routines", tokens:["I","sleep","at","night"]},
      {topic:"Nature", tokens:["The","sky","is","blue"]},
      {topic:"Nature", tokens:["The","sun","is","bright"]},
      {topic:"Nature", tokens:["I","like","green","trees"]},
      {topic:"Nature", tokens:["The","moon","is","round"]},
      {topic:"Sports", tokens:["I","like","to","play","football"]},
      {topic:"Sports", tokens:["He","likes","to","swim"]},
      {topic:"Sports", tokens:["She","can","run","fast"]},
      {topic:"Hobbies", tokens:["I","like","to","read"]},
      {topic:"Hobbies", tokens:["I","enjoy","drawing","pictures"]},
      {topic:"Hobbies", tokens:["She","likes","to","sing"]},
      {topic:"Classroom", tokens:["Our","teacher","is","kind"]},
      {topic:"Classroom", tokens:["I","sit","near","the","window"]},
      {topic:"Health", tokens:["I","wash","my","hands"]},
      {topic:"Community", tokens:["I","help","my","neighbour"]},
      {topic:"Body", tokens:["I","have","two","eyes"]},
      {topic:"Body", tokens:["My","hands","are","clean"]},
      {topic:"Clothes", tokens:["I","wear","a","red","shirt"]},
      {topic:"Clothes", tokens:["Her","dress","is","pretty"]},
      {topic:"Emotions", tokens:["I","feel","very","happy"]},
      {topic:"Emotions", tokens:["She","looks","a","little","tired"]},
      {topic:"Places", tokens:["We","live","near","the","park"]},
      {topic:"Transport", tokens:["I","ride","my","bicycle"]},
      {topic:"Music", tokens:["I","like","soft","music"]},
      {topic:"Kindness", tokens:["I","help","my","friends"]},
      {topic:"Toys", tokens:["I","have","a","new","toy"]},
      {topic:"Pets", tokens:["My","pet","fish","is","small"]},
      {topic:"Weekend", tokens:["We","play","games","on","weekends"]},
      {topic:"Art", tokens:["I","draw","a","big","sun"]},
      {topic:"Reading", tokens:["I","read","books","every","night"]},
      {topic:"Cooking", tokens:["Mother","cooks","tasty","rice"]},
      {topic:"Safety", tokens:["I","cross","the","road","carefully"]},
      {topic:"Seasons", tokens:["It","is","very","hot","today"]},
      {topic:"Technology", tokens:["I","watch","cartoons","on","television"]},
      {topic:"School Subjects", tokens:["I","enjoy","my","art","class"]},
      {topic:"Occupations", tokens:["My","father","is","a","doctor"]},
      {topic:"Occupations", tokens:["The","teacher","is","very","kind"]},
      {topic:"Shopping", tokens:["We","went","to","the","market"]},
      {topic:"Shopping", tokens:["I","bought","a","new","bag"]},
      {topic:"Birthday", tokens:["Today","is","my","birthday"]},
      {topic:"Birthday", tokens:["I","got","a","nice","gift"]},
      {topic:"Festivals", tokens:["We","celebrate","together","every","year"]},
      {topic:"Farm", tokens:["The","farmer","feeds","his","cows"]},
      {topic:"Insects", tokens:["The","ant","is","very","small"]},
      {topic:"Space", tokens:["The","moon","is","very","bright"]},
      {topic:"Beach", tokens:["We","swim","in","the","sea"]},
      {topic:"Library", tokens:["I","read","quietly","in","the","library"]},
      {topic:"Exercise", tokens:["I","exercise","every","morning"]},
      {topic:"Chores", tokens:["I","sweep","the","floor","daily"]},
      {topic:"Recycling", tokens:["We","recycle","old","paper","boxes"]},
      {topic:"Neighbourhood", tokens:["My","neighbour","is","very","friendly"]},
      {topic:"Gratitude", tokens:["I","thank","my","teacher","kindly"]},
      {topic:"Rain", tokens:["The","rain","falls","softly","outside"]},
      {topic:"Camping", tokens:["We","pitch","our","tent","together"]},
      {topic:"Directions", tokens:["Turn","left","at","the","corner"]},
      {topic:"Zoo", tokens:["We","visited","the","zoo"]},
      {topic:"Garden", tokens:["My","garden","has","flowers"]},
      {topic:"Hospital", tokens:["The","nurse","is","gentle"]},
      {topic:"Post Office", tokens:["I","posted","a","letter"]},
      {topic:"Fire Safety", tokens:["We","practise","fire","drills"]},
      {topic:"Traffic", tokens:["We","wait","for","the","light"]},
      {topic:"Manners", tokens:["I","always","say","please"]},
      {topic:"Teamwork", tokens:["We","work","well","together"]},
      {topic:"Honesty", tokens:["I","always","tell","the","truth"]},
      {topic:"Bicycle", tokens:["I","always","wear","a","helmet"]},
      {topic:"Airport", tokens:["We","waited","at","the","airport"]},
      {topic:"Restaurant", tokens:["We","ate","dinner","at","a","restaurant"]},
      {topic:"Museum", tokens:["We","visited","an","old","museum"]},
      {topic:"Doctor", tokens:["The","doctor","checked","my","health"]},
      {topic:"Swimming", tokens:["I","can","swim","very","well"]},
      {topic:"Market", tokens:["Mother","buys","vegetables","at","the","market"]},
      {topic:"Rainbow", tokens:["I","saw","a","colourful","rainbow"]},
      {topic:"Robot", tokens:["My","brother","built","a","robot"]},
      {topic:"Charity", tokens:["We","donated","toys","to","charity"]},
      {topic:"Respect", tokens:["I","respect","my","teachers","always"]},
      {topic:"Bakery", tokens:["I","smell","fresh","bread"]},
      {topic:"Cinema", tokens:["We","watched","a","movie"]},
      {topic:"Park", tokens:["We","played","in","the","park"]},
      {topic:"River", tokens:["The","river","flows","gently"]},
      {topic:"Volunteer", tokens:["I","volunteer","every","weekend"]},
      {topic:"Patience", tokens:["I","wait","my","turn","patiently"]},
      {topic:"Courage", tokens:["The","boy","showed","great","courage"]},
      {topic:"Creativity", tokens:["I","love","creative","art"]},
      {topic:"Kite", tokens:["I","fly","my","kite","outside"]},
      {topic:"Puzzle", tokens:["I","solved","a","tricky","puzzle"]},
      {topic:"Dentist", tokens:["I","brush","my","teeth","daily"]},
      {topic:"Fishing", tokens:["Father","catches","a","big","fish"]},
      {topic:"Kitchen", tokens:["Mother","stirs","the","hot","soup"]},
      {topic:"Picnic", tokens:["We","sat","on","the","grass"]},
      {topic:"Postman", tokens:["The","postman","delivers","letters","daily"]},
      {topic:"Photography", tokens:["He","takes","a","nice","photo"]},
      {topic:"Mountain", tokens:["We","climbed","a","tall","mountain"]},
      {topic:"Island", tokens:["The","island","has","white","sand"]},
      {topic:"Umbrella", tokens:["I","carry","an","umbrella","today"]},
      {topic:"Storm", tokens:["The","storm","was","very","loud"]},
      {topic:"Sports Day", tokens:["Sports","Day","is","very","fun"]},
      {topic:"Barber", tokens:["I","got","a","haircut"]},
      {topic:"Bus", tokens:["We","take","the","school","bus"]},
      {topic:"Moon", tokens:["The","moon","is","round","tonight"]},
      {topic:"Lantern", tokens:["I","hold","a","red","lantern"]},
      {topic:"Playground", tokens:["I","play","on","the","swing"]},
      {topic:"Bedtime", tokens:["I","go","to","bed","early"]},
      {topic:"Homework", tokens:["I","do","my","homework"]},
      {topic:"Ocean", tokens:["The","sea","is","blue"]},
      {topic:"Dance", tokens:["She","likes","to","dance"]},
      // New sentence practice; translated rows keep their shared index.
      {topic:"Family", tokens:["My","uncle","fixes","clocks"]},
      {topic:"School", tokens:["The","bell","rings","at","noon"]},
      {topic:"School", tokens:["Maya","sharpens","her","own","pencil"]},
      {topic:"School", tokens:["The","pupils","line","up","quietly","at","the","door"]},
      {topic:"Friends", tokens:["Ravi","lends","me","his","ruler"]},
      {topic:"Animals", tokens:["An","otter","catches","a","fish"]},
      {topic:"Animals", tokens:["The","hornbill","has","a","large","beak"]},
      {topic:"Animals", tokens:["The","goose","follows","its","chicks"]},
      {topic:"Food", tokens:["These","bean","sprouts","taste","fresh"]},
      {topic:"Food", tokens:["The","cook","slices","a","mango"]},
      {topic:"Food", tokens:["Grandma","peels","a","pomelo"]},
      {topic:"Weather", tokens:["Morning","dew","covers","the","grass"]},
      {topic:"Weather", tokens:["A","light","breeze","moves","the","curtain"]},
      {topic:"Colours", tokens:["The","blue","kite","has","a","tail"]},
      {topic:"Numbers", tokens:["Three","shells","lie","on","the","sand"]},
      {topic:"Numbers", tokens:["My","basket","holds","six","lemons"]},
      {topic:"Daily routines", tokens:["I","fold","my","blanket","neatly"]},
      {topic:"Daily routines", tokens:["My","sister","fills","the","kettle","with","water"]},
      {topic:"Nature", tokens:["The","fern","grows","beside","a","rock"]},
      {topic:"Nature", tokens:["The","petals","fall","into","the","pond"]},
      {topic:"Sports", tokens:["Aina","catches","the","ball","easily"]},
      {topic:"Transport", tokens:["The","tram","stops","near","the","library"]},
      {topic:"Transport", tokens:["The","white","sailboat","passes","the","pier"]},
      {topic:"Kitchen", tokens:["A","ladle","hangs","beside","the","stove"]},
      {topic:"Household Items", tokens:["I","wipe","my","shoes","on","the","mat"]},
      {topic:"Musical Instruments", tokens:["She","plays","a","harmonica","softly"]},
      {topic:"Nature", tokens:["A","firefly","rests","on","a","leaf"]},
      // Extended practice; translations share the same position in every language.
      {topic:"School", tokens:["Our","class","planted","a","bean","seed"]},
      {topic:"School", tokens:["The","teacher","opened","both","windows"]},
      {topic:"School", tokens:["Nora","hung","her","bag","on","a","hook"]},
      {topic:"School", tokens:["I","borrowed","a","book","about","birds"]},
      {topic:"School", tokens:["We","drew","a","map","of","our","school"]},
      {topic:"School", tokens:["The","librarian","stamped","my","card"]},
      {topic:"School", tokens:["Amir","wiped","the","whiteboard","after","class"]},
      {topic:"School", tokens:["The","class","sang","a","welcome","song"]},
      {topic:"School", tokens:["Our","teacher","counted","the","empty","chairs"]},
      {topic:"School", tokens:["This","atlas","shows","a","world","map"]},
      {topic:"Family", tokens:["My","aunt","knits","a","blue","scarf"]},
      {topic:"Family", tokens:["Dad","fixed","my","broken","umbrella"]},
      {topic:"Family", tokens:["Grandma","tells","us","a","bedtime","story"]},
      {topic:"Family", tokens:["My","cousin","gave","me","a","postcard"]},
      {topic:"Family", tokens:["We","call","our","grandfather","on","Sundays"]},
      {topic:"Family", tokens:["My","brother","lost","his","left","glove"]},
      {topic:"Family", tokens:["Mum","keeps","photos","in","an","album"]},
      {topic:"Family", tokens:["My","uncle","grows","chillies","in","pots"]},
      {topic:"Family", tokens:["We","share","a","room","on","holiday"]},
      {topic:"Family", tokens:["My","sister","picked","a","storybook","for","me"]},
      {topic:"Animals", tokens:["A","hornbill","perched","on","a","branch"]},
      {topic:"Animals", tokens:["The","puppy","chased","its","own","tail"]},
      {topic:"Animals", tokens:["A","duck","shook","its","wet","feathers"]},
      {topic:"Animals", tokens:["The","snail","crawled","under","a","leaf"]},
      {topic:"Animals", tokens:["A","gecko","hid","behind","the","clock"]},
      {topic:"Animals", tokens:["The","rabbit","nibbled","a","carrot"]},
      {topic:"Animals", tokens:["A","sparrow","landed","on","the","fence"]},
      {topic:"Animals", tokens:["The","bat","hangs","from","a","branch"]},
      {topic:"Animals", tokens:["Those","ants","carried","a","bread","crumb"]},
      {topic:"Animals", tokens:["The","crab","moved","across","the","sand"]},
      {topic:"Food", tokens:["We","sliced","a","ripe","watermelon"]},
      {topic:"Food", tokens:["Maya","spread","jam","on","her","toast"]},
      {topic:"Food", tokens:["Dad","steamed","the","sweet","potatoes"]},
      {topic:"Food", tokens:["The","milk","spilled","onto","the","tray"]},
      {topic:"Food", tokens:["We","shared","a","bowl","of","soup"]},
      {topic:"Food", tokens:["The","cook","washed","the","lettuce","leaves"]},
      {topic:"Food", tokens:["This","lemonade","tastes","a","little","sour"]},
      {topic:"Food", tokens:["I","packed","grapes","into","my","lunchbox"]},
      {topic:"Food", tokens:["The","baker","mixed","flour","with","water"]},
      {topic:"Food", tokens:["The","children","peeled","two","boiled","eggs"]},
      {topic:"Home", tokens:["The","old","clock","needs","new","batteries"]},
      {topic:"Home", tokens:["The","broom","stands","beside","the","cupboard"]},
      {topic:"Home", tokens:["We","put","the","wet","towels","outside"]},
      {topic:"Home", tokens:["I","folded","the","paper","into","a","boat"]},
      {topic:"Home", tokens:["The","blanket","slipped","off","the","bed"]},
      {topic:"Home", tokens:["The","doorbell","rang","during","dinner"]},
      {topic:"Home", tokens:["The","socks","are","inside","the","drawer"]},
      {topic:"Home", tokens:["Ravi","tightened","a","loose","screw"]},
      {topic:"Home", tokens:["The","cupboard","door","will","not","close"]},
      {topic:"Home", tokens:["We","turned","off","the","hallway","light"]},
      {topic:"Nature", tokens:["The","river","bends","around","this","hill"]},
      {topic:"Nature", tokens:["We","found","a","smooth","grey","stone"]},
      {topic:"Nature", tokens:["The","old","branch","broke","in","the","wind"]},
      {topic:"Nature", tokens:["Raindrops","cling","to","the","spider","web"]},
      {topic:"Nature", tokens:["The","garden","smells","fresh","after","rain"]},
      {topic:"Nature", tokens:["The","shadow","stretches","across","the","path"]},
      {topic:"Nature", tokens:["A","tiny","mushroom","grew","near","the","log"]},
      {topic:"Nature", tokens:["The","stream","flows","under","the","bridge"]},
      {topic:"Nature", tokens:["We","collected","dry","leaves","for","our","project"]},
      {topic:"Nature", tokens:["Bees","hover","above","the","yellow","flowers"]},
      {topic:"Transport", tokens:["The","bus","stops","outside","our","gate"]},
      {topic:"Transport", tokens:["The","ferry","carries","bicycles","across","the","river"]},
      {topic:"Transport", tokens:["This","path","leads","to","the","station"]},
      {topic:"Transport", tokens:["The","driver","checked","both","mirrors"]},
      {topic:"Transport", tokens:["The","train","arrived","at","platform","three"]},
      {topic:"Transport", tokens:["We","waited","at","a","shaded","bus","stop"]},
      {topic:"Transport", tokens:["Nora","fastened","her","seat","belt"]},
      {topic:"Transport", tokens:["The","taxi","turned","at","the","corner"]},
      {topic:"Transport", tokens:["The","cyclist","fixes","a","flat","tyre"]},
      {topic:"Transport", tokens:["A","small","lorry","carried","the","boxes"]},
      {topic:"Sports", tokens:["The","runner","tied","his","shoelaces"]},
      {topic:"Sports", tokens:["Maya","passed","the","ball","to","Ravi"]},
      {topic:"Sports", tokens:["The","players","stretched","before","the","game"]},
      {topic:"Sports", tokens:["Aina","jumped","over","the","skipping","rope"]},
      {topic:"Sports", tokens:["The","coach","blew","her","whistle","twice"]},
      {topic:"Sports", tokens:["We","took","turns","at","the","goal"]},
      {topic:"Sports", tokens:["Our","team","wore","numbered","shirts"]},
      {topic:"Sports", tokens:["The","ball","hit","the","wooden","fence"]},
      {topic:"Sports", tokens:["I","carried","my","racket","to","practice"]},
      {topic:"Sports", tokens:["The","swimmer","touched","the","pool","wall"]},
      {topic:"Art", tokens:["The","red","paint","stained","my","apron"]},
      {topic:"Art", tokens:["I","shaped","the","clay","into","a","bowl"]},
      {topic:"Art", tokens:["She","cut","a","star","from","cardboard"]}
    ],
    2:[
      {topic:"Family", tokens:["My","family","and","I","live","happily","together"]},
      {topic:"Family", tokens:["I","always","help","my","mother","with","cooking"]},
      {topic:"Family", tokens:["My","grandparents","visit","our","house","every","weekend"]},
      {topic:"Family", tokens:["My","little","sister","likes","to","play","with","me"]},
      {topic:"School", tokens:["I","go","to","school","every","morning","with","my","friends"],altTokens:[["I","go","to","school","with","my","friends","every","morning"]]},
      {topic:"School", tokens:["Our","teacher","taught","us","a","new","science","lesson","today"]},
      {topic:"School", tokens:["I","finish","my","homework","before","dinner","every","night"]},
      {topic:"School", tokens:["My","classroom","has","twenty","students"]},
      {topic:"Friends", tokens:["My","best","friend","always","helps","me","with","homework"]},
      {topic:"Friends", tokens:["We","share","our","toys","and","books","with","each","other"],altTokens:[["We","share","our","books","and","toys","with","each","other"]]},
      {topic:"Friends", tokens:["My","friends","and","I","like","to","play","together"]},
      {topic:"Friends", tokens:["She","invited","all","her","friends","to","her","birthday","party"]},
      {topic:"Animals", tokens:["The","little","rabbit","is","hopping","in","the","garden"]},
      {topic:"Animals", tokens:["My","dog","runs","happily","around","the","park","every","day"],altTokens:[["My","dog","runs","happily","every","day","around","the","park"]]},
      {topic:"Animals", tokens:["The","monkeys","are","climbing","the","tall","trees","quickly"]},
      {topic:"Animals", tokens:["A","butterfly","landed","gently","on","the","pink","flower"]},
      {topic:"Food", tokens:["My","mother","cooks","delicious","noodles","for","dinner","tonight"],altTokens:[["My","mother","cooks","delicious","noodles","tonight","for","dinner"]]},
      {topic:"Food", tokens:["We","ate","fresh","fruits","and","vegetables","for","lunch"],altTokens:[["We","ate","fresh","vegetables","and","fruits","for","lunch"]]},
      {topic:"Food", tokens:["My","father","grills","fish","on","Sunday","afternoons"]},
      {topic:"Food", tokens:["I","helped","my","grandmother","bake","cookies","yesterday","afternoon"]},
      {topic:"Weather", tokens:["It","is","raining","heavily","outside","our","classroom","today"],altTokens:[["It","is","raining","heavily","today","outside","our","classroom"]]},
      {topic:"Weather", tokens:["The","strong","wind","blew","all","the","leaves","away"]},
      {topic:"Weather", tokens:["We","wore","jackets","because","the","morning","was","cold"]},
      {topic:"Weather", tokens:["The","hot","sun","made","everyone","want","cold","drinks"]},
      {topic:"Colours", tokens:["The","bright","rainbow","has","seven","beautiful","colours","today"]},
      {topic:"Colours", tokens:["She","painted","her","bedroom","walls","a","soft","green","colour"]},
      {topic:"Colours", tokens:["My","new","shoes","are","bright","red","and","white"],altTokens:[["My","new","shoes","are","white","and","bright","red"]]},
      {topic:"Colours", tokens:["The","artist","mixed","blue","and","yellow","to","make","green"],altTokens:[["The","artist","mixed","yellow","and","blue","to","make","green"]]},
      {topic:"Numbers", tokens:["I","counted","ten","red","apples","in","the","basket"]},
      {topic:"Numbers", tokens:["Our","class","has","twenty","five","students","this","year"]},
      {topic:"Numbers", tokens:["She","collected","fifteen","seashells","at","the","beach","yesterday"],altTokens:[["She","collected","fifteen","seashells","yesterday","at","the","beach"]]},
      {topic:"Numbers", tokens:["There","are","six","chairs","around","the","dining","table"]},
      {topic:"Daily routines", tokens:["Every","morning","I","wake","up","and","brush","my","teeth"]},
      {topic:"Daily routines", tokens:["I","pack","my","school","bag","before","going","to","bed"]},
      {topic:"Daily routines", tokens:["My","brother","waters","the","plants","every","evening"]},
      {topic:"Daily routines", tokens:["We","eat","breakfast","together","as","a","family","daily"],altTokens:[["We","eat","breakfast","daily","together","as","a","family"]]},
      {topic:"Nature", tokens:["The","tall","trees","grow","beside","the","flowing","river"]},
      {topic:"Nature", tokens:["Colourful","flowers","bloom","brightly","in","our","school","garden"]},
      {topic:"Nature", tokens:["The","birds","build","their","nests","high","in","the","trees"]},
      {topic:"Nature", tokens:["Fresh","air","fills","the","forest","early","in","the","morning"]},
      {topic:"Sports", tokens:["My","classmates","and","I","play","basketball","after","school"]},
      {topic:"Sports", tokens:["She","trains","every","day","to","become","a","fast","runner"]},
      {topic:"Sports", tokens:["Our","team","won","the","football","match","last","Saturday"]},
      {topic:"Sports", tokens:["He","practices","badminton","with","his","father","every","weekend"],altTokens:[["He","practices","badminton","every","weekend","with","his","father"]]},
      {topic:"Hobbies", tokens:["I","enjoy","drawing","colourful","pictures","in","my","free","time"]},
      {topic:"Hobbies", tokens:["She","collects","stamps","from","different","countries","around","the","world"]},
      {topic:"Hobbies", tokens:["My","brother","enjoys","building","models","with","his","building","blocks"]},
      {topic:"Classroom", tokens:["Our","classroom","walls","are","decorated","with","colourful","drawings"]},
      {topic:"Health", tokens:["I","wash","my","hands","before","every","single","meal"]},
      {topic:"Community", tokens:["Our","neighbours","help","each","other","during","difficult","times"]},
      {topic:"Body", tokens:["I","wash","my","hands","and","face","every","morning"], altTokens:[["I","wash","my","face","and","hands","every","morning"]]},
      {topic:"Clothes", tokens:["I","wear","my","school","shoes","and","socks","every","day"], altTokens:[["I","wear","my","school","socks","and","shoes","every","day"]]},
      {topic:"Emotions", tokens:["I","feel","calm","and","happy","during","the","holidays"], altTokens:[["I","feel","happy","and","calm","during","the","holidays"]]},
      {topic:"Places", tokens:["We","visit","the","museum","and","the","library","every","month"], altTokens:[["We","visit","the","library","and","the","museum","every","month"]]},
      {topic:"Transport", tokens:["I","ride","my","bicycle","around","the","park","every","evening"], altTokens:[["I","ride","my","bicycle","every","evening","around","the","park"]]},
      {topic:"Music", tokens:["I","enjoy","listening","to","music","after","school","every","day"], altTokens:[["I","enjoy","listening","to","music","every","day","after","school"]]},
      {topic:"Kindness", tokens:["I","always","help","my","friends","and","classmates","at","school"], altTokens:[["I","always","help","my","classmates","and","friends","at","school"]]},
      {topic:"Environment", tokens:["We","should","keep","our","school","and","home","clean"], altTokens:[["We","should","keep","our","home","and","school","clean"]]},
      {topic:"Health", tokens:["I","eat","fruits","and","vegetables","for","good","health"], altTokens:[["I","eat","vegetables","and","fruits","for","good","health"]]},
      {topic:"Time", tokens:["I","finish","my","homework","before","dinner","every","evening"], altTokens:[["I","finish","my","homework","every","evening","before","dinner"]]},
      {topic:"Toys", tokens:["I","keep","my","toys","and","books","on","the","shelf"], altTokens:[["I","keep","my","books","and","toys","on","the","shelf"]]},
      {topic:"Pets", tokens:["I","feed","my","pet","fish","every","single","day"]},
      {topic:"Weekend", tokens:["My","family","and","I","have","picnics","every","weekend"]},
      {topic:"Art", tokens:["I","paint","colourful","pictures","during","my","art","class"]},
      {topic:"Reading", tokens:["I","borrow","story","books","from","the","school","library"]},
      {topic:"Cooking", tokens:["My","mother","cooks","delicious","curry","and","rice"], altTokens:[["My","mother","cooks","delicious","rice","and","curry"]]},
      {topic:"Safety", tokens:["We","must","cross","the","road","carefully","and","slowly"], altTokens:[["We","must","cross","the","road","slowly","and","carefully"]]},
      {topic:"Seasons", tokens:["The","weather","is","hot","and","sunny","this","week"], altTokens:[["The","weather","is","sunny","and","hot","this","week"]]},
      {topic:"Technology", tokens:["I","watch","cartoons","and","play","games","on","weekends"], altTokens:[["I","play","games","and","watch","cartoons","on","weekends"]]},
      {topic:"School Subjects", tokens:["I","enjoy","my","art","and","music","classes","at","school"], altTokens:[["I","enjoy","my","music","and","art","classes","at","school"]]},
      {topic:"Occupations", tokens:["My","father","works","as","a","doctor","in","town"]},
      {topic:"Occupations", tokens:["The","kind","teacher","helps","us","learn","new","things"]},
      {topic:"Shopping", tokens:["We","bought","fruits","and","vegetables","at","the","market"], altTokens:[["We","bought","vegetables","and","fruits","at","the","market"]]},
      {topic:"Shopping", tokens:["I","saved","my","money","to","buy","new","shoes"]},
      {topic:"Birthday", tokens:["My","friends","sang","a","song","on","my","birthday"]},
      {topic:"Birthday", tokens:["We","ate","cake","and","ice","cream","at","the","party"], altTokens:[["We","ate","ice","cream","and","cake","at","the","party"]]},
      {topic:"Festivals", tokens:["Our","family","celebrates","the","festival","with","joy","and","laughter"], altTokens:[["Our","family","celebrates","the","festival","with","laughter","and","joy"]]},
      {topic:"Farm", tokens:["The","farmer","wakes","up","early","to","feed","his","animals"]},
      {topic:"Insects", tokens:["Bees","and","butterflies","fly","around","the","colourful","flowers"]},
      {topic:"Space", tokens:["The","stars","and","the","moon","shine","brightly","at","night"], altTokens:[["The","moon","and","the","stars","shine","brightly","at","night"]]},
      {topic:"Beach", tokens:["We","collected","seashells","and","built","a","sandcastle"]},
      {topic:"Library", tokens:["I","borrow","story","books","and","comics","from","the","library"], altTokens:[["I","borrow","comics","and","story","books","from","the","library"]]},
      {topic:"Exercise", tokens:["I","stretch","and","exercise","every","single","morning"]},
      {topic:"Chores", tokens:["I","sweep","the","floor","and","wash","the","dishes"], altTokens:[["I","wash","the","dishes","and","sweep","the","floor"]]},
      {topic:"Recycling", tokens:["We","recycle","paper","and","plastic","to","protect","the","earth"], altTokens:[["We","recycle","plastic","and","paper","to","protect","the","earth"]]},
      {topic:"Neighbourhood", tokens:["My","neighbours","are","kind","and","always","willing","to","help"]},
      {topic:"Gratitude", tokens:["I","always","thank","my","parents","and","teachers","kindly"], altTokens:[["I","always","thank","my","teachers","and","parents","kindly"]]},
      {topic:"Rain", tokens:["The","rain","fell","heavily","and","the","wind","blew","strongly"]},
      {topic:"Camping", tokens:["We","pitched","our","tent","and","cooked","dinner","outdoors"]},
      {topic:"Directions", tokens:["Walk","straight","then","turn","right","at","the","traffic","light"]},
      {topic:"Zoo", tokens:["We","saw","elephants","and","tigers","at","the","zoo"], altTokens:[["We","saw","tigers","and","elephants","at","the","zoo"]]},
      {topic:"Garden", tokens:["My","mother","grows","flowers","and","vegetables","in","the","garden"], altTokens:[["My","mother","grows","vegetables","and","flowers","in","the","garden"]]},
      {topic:"Hospital", tokens:["The","kind","nurse","took","care","of","the","patients"]},
      {topic:"Post Office", tokens:["I","bought","stamps","and","posted","a","letter","today"]},
      {topic:"Fire Safety", tokens:["We","practise","fire","drills","to","stay","safe","and","calm"], altTokens:[["We","practise","fire","drills","to","stay","calm","and","safe"]]},
      {topic:"Traffic", tokens:["We","must","stop","and","look","before","crossing","the","road"]},
      {topic:"Manners", tokens:["I","always","say","please","and","thank","you","politely"]},
      {topic:"Teamwork", tokens:["We","work","together","and","help","each","other","kindly"]},
      {topic:"Honesty", tokens:["I","always","tell","the","truth","even","when","it","is","hard"]},
      {topic:"Bicycle", tokens:["I","wear","a","helmet","and","ride","my","bicycle","safely"]},
      {topic:"Airport", tokens:["We","waited","at","the","airport","for","our","flight"]},
      {topic:"Restaurant", tokens:["My","family","enjoyed","a","meal","at","a","restaurant"]},
      {topic:"Museum", tokens:["We","learned","about","history","at","the","museum"]},
      {topic:"Doctor", tokens:["The","doctor","checked","my","height","and","weight"], altTokens:[["The","doctor","checked","my","weight","and","height"]]},
      {topic:"Swimming", tokens:["I","practise","swimming","every","weekend","at","the","pool"]},
      {topic:"Market", tokens:["Mother","buys","fresh","vegetables","and","fruits","at","the","market"], altTokens:[["Mother","buys","fresh","fruits","and","vegetables","at","the","market"]]},
      {topic:"Rainbow", tokens:["After","the","rain","stopped","we","saw","a","bright","rainbow"]},
      {topic:"Robot", tokens:["My","brother","built","a","robot","using","old","boxes"]},
      {topic:"Charity", tokens:["We","donated","old","toys","and","clothes","to","charity"], altTokens:[["We","donated","old","clothes","and","toys","to","charity"]]},
      {topic:"Respect", tokens:["I","always","respect","my","teachers","and","elders"]},
      {topic:"Bakery", tokens:["We","smelled","fresh","bread","baking","at","the","bakery"]},
      {topic:"Cinema", tokens:["My","family","watched","a","movie","at","the","cinema"]},
      {topic:"Park", tokens:["We","played","games","and","ate","snacks","at","the","park"]},
      {topic:"River", tokens:["The","river","flows","gently","through","the","green","valley"]},
      {topic:"Volunteer", tokens:["I","volunteer","at","the","shelter","every","weekend"]},
      {topic:"Patience", tokens:["I","waited","patiently","for","my","turn","in","line"]},
      {topic:"Courage", tokens:["The","brave","boy","showed","great","courage","during","the","storm"]},
      {topic:"Creativity", tokens:["I","enjoy","painting","creative","pictures","after","school"]},
      {topic:"Kite", tokens:["I","flew","my","colourful","kite","high","in","the","sky"]},
      {topic:"Puzzle", tokens:["I","solved","a","tricky","puzzle","with","my","sister"]},
      {topic:"Dentist", tokens:["The","dentist","taught","me","to","brush","my","teeth","gently"]},
      {topic:"Fishing", tokens:["My","father","and","I","caught","fish","at","the","river"]},
      {topic:"Kitchen", tokens:["Mother","stirs","the","soup","while","I","set","the","table"]},
      {topic:"Picnic", tokens:["We","spread","a","mat","and","ate","sandwiches","on","the","grass"]},
      {topic:"Postman", tokens:["The","postman","delivers","letters","and","parcels","to","our","house"], altTokens:[["The","postman","delivers","parcels","and","letters","to","our","house"]]},
      {topic:"Photography", tokens:["He","takes","photos","of","flowers","and","butterflies","in","the","garden"], altTokens:[["He","takes","photos","of","butterflies","and","flowers","in","the","garden"]]},
      {topic:"Mountain", tokens:["After","a","long","climb","we","reached","the","mountain","top"]},
      {topic:"Island", tokens:["We","took","a","boat","to","the","beautiful","island"]},
      {topic:"Umbrella", tokens:["I","opened","my","umbrella","because","it","started","to","rain"]},
      {topic:"Storm", tokens:["The","strong","wind","and","heavy","rain","damaged","the","old","fence"]},
      {topic:"Sports Day", tokens:["Our","class","won","the","relay","race"]},
      {topic:"Barber", tokens:["The","barber","cut","my","hair","very","neatly"]},
      {topic:"Bus", tokens:["The","bus","stops","at","our","school","every","morning"]},
      {topic:"Moon", tokens:["We","looked","at","the","bright","moon","and","stars"]},
      {topic:"Lantern", tokens:["Children","carry","colourful","lanterns","during","the","festival"]},
      {topic:"Playground", tokens:["Children","laugh","and","play","at","the","playground"]},
      {topic:"Bedtime", tokens:["I","read","a","story","before","bedtime"]},
      {topic:"Homework", tokens:["My","teacher","gives","us","homework","every","day"]},
      {topic:"Ocean", tokens:["The","ocean","has","many","colourful","fish"]},
      {topic:"Dance", tokens:["We","practise","dancing","for","the","school","concert"]},
      // New sentence practice; translated rows keep their shared index.
      {topic:"School", tokens:["The","teacher","praised","Aina","because","she","returned","every","borrowed","book"]},
      {topic:"School", tokens:["The","pupils","sorted","their","notes","before","the","librarian","opened","the","reading","room"]},
      {topic:"School", tokens:["The","poster","that","Ravi","made","explains","how","a","seed","grows"]},
      {topic:"Friends", tokens:["Maya","offered","her","friend","a","dry","towel","because","his","bag","had","leaked"]},
      {topic:"Family", tokens:["Grandpa","turned","the","radio","down","so","the","baby","could","sleep"]},
      {topic:"Animals", tokens:["The","otter","dived","again","when","the","fish","slipped","from","its","paws"]},
      {topic:"Animals", tokens:["The","hornbill","brought","a","fig","to","the","chicks","waiting","in","the","nest"]},
      {topic:"Insects", tokens:["The","children","watched","a","firefly","without","touching","its","delicate","wings"]},
      {topic:"Food", tokens:["Mother","saved","the","pomelo","peel","because","she","wanted","to","make","jam"]},
      {topic:"Kitchen", tokens:["The","cook","used","a","measuring","cup","so","each","batch","had","enough","milk"]},
      {topic:"Food", tokens:["We","had","to","wait","until","the","rice","crackers","cooled","on","the","tray"]},
      {topic:"Weather", tokens:["The","children","brought","their","chalkboards","inside","when","it","began","to","rain"]},
      {topic:"Weather", tokens:["The","farmer","checked","the","sky","before","hanging","the","wet","clothes","outside"]},
      {topic:"Nature", tokens:["The","gardener","left","fallen","leaves","beneath","the","fern","to","keep","the","soil","moist"]},
      {topic:"Nature", tokens:["The","tide","rose","so","quickly","that","the","sandbank","disappeared","beneath","the","water"]},
      {topic:"Nature", tokens:["Maya","planted","the","seedling","where","it","would","get","morning","sunlight"]},
      {topic:"Safety", tokens:["The","guide","counted","all","the","children","before","anyone","boarded","the","boat"]},
      {topic:"Transport", tokens:["The","tram","driver","waited","until","every","passenger","had","stepped","away","from","the","door"]},
      {topic:"Transport", tokens:["The","sailboat","turned","back","because","the","wind","was","getting","stronger"]},
      {topic:"Tools", tokens:["Ravi","used","a","tape","measure","to","check","whether","the","shelf","would","fit"]},
      {topic:"Household Items", tokens:["Aina","folded","the","clean","clothes","while","her","brother","put","away","the","toys"]},
      {topic:"Musical Instruments", tokens:["The","youngest","musician","shook","the","tambourine","whenever","the","conductor","nodded"]},
      {topic:"Space", tokens:["The","class","used","a","telescope","to","study","the","large","craters","on","the","moon"]},
      {topic:"Space", tokens:["We","drew","the","moon","as","it","looked","before","the","lunar","eclipse","began"]},
      {topic:"Recycling", tokens:["The","volunteers","rinsed","the","jars","before","placing","them","in","a","special","bin"]},
      {topic:"Sports", tokens:["The","goalkeeper","dived","because","the","ball","was","heading","towards","the","corner"]},
      {topic:"Art", tokens:["The","artist","painted","over","the","mistake","after","the","first","layer","had","dried"]},
      // Extended practice; translations share the same position in every language.
      {topic:"School", tokens:["Nora","checked","the","dictionary","because","she","did","not","recognise","the","word"]},
      {topic:"School", tokens:["Our","group","labelled","each","cup","so","nobody","would","mix","them","up"]},
      {topic:"School", tokens:["We","moved","the","desks","together","before","the","group","activity","began"]},
      {topic:"School", tokens:["The","librarian","set","aside","the","atlas","that","our","teacher","had","requested"]},
      {topic:"School", tokens:["Amir","drew","arrows","to","show","which","way","the","water","flowed"]},
      {topic:"School", tokens:["Maya","chose","a","shorter","book","because","the","library","was","closing","soon"]},
      {topic:"School", tokens:["The","pupils","clapped","when","the","puppet","appeared","from","behind","the","curtain"]},
      {topic:"School", tokens:["Ravi","rewrote","his","poster","so","the","title","could","be","read","from","afar"]},
      {topic:"School", tokens:["The","teacher","lowered","the","blinds","so","everyone","could","see","the","screen","clearly"]},
      {topic:"School", tokens:["We","checked","the","date","on","the","calendar","before","sending","our","invitations"]},
      {topic:"Family", tokens:["Dad","wrapped","the","cups","in","newspaper","so","they","would","not","break"]},
      {topic:"Family", tokens:["Grandma","opened","the","album","to","show","us","what","her","village","looked","like"]},
      {topic:"Family", tokens:["My","brother","gave","me","his","gloves","because","mine","were","still","wet"]},
      {topic:"Family", tokens:["We","called","our","cousin","after","the","guests","had","gone","home"]},
      {topic:"Family", tokens:["Mum","kept","the","small","boxes","because","she","wanted","to","store","buttons"]},
      {topic:"Family", tokens:["My","sister","held","the","torch","while","I","looked","beneath","the","cupboard"]},
      {topic:"Family", tokens:["My","uncle","repaired","the","gate","that","had","come","loose","during","the","storm"]},
      {topic:"Family", tokens:["The","baby","stopped","crying","when","Grandpa","began","to","hum"]},
      {topic:"Family", tokens:["My","aunt","wrote","our","names","on","the","packages","so","we","could","tell","them","apart"]},
      {topic:"Family", tokens:["We","waited","for","our","parents","before","walking","across","the","busy","road"]},
      {topic:"Animals", tokens:["The","puppy","stayed","beside","the","door","until","its","owner","came","home"]},
      {topic:"Animals", tokens:["The","lizard","scurried","behind","the","cupboard","when","the","light","came","on"]},
      {topic:"Animals", tokens:["The","frogs","became","quiet","when","a","shadow","crossed","the","pond"]},
      {topic:"Animals", tokens:["The","heron","stood","still","until","a","small","fish","swam","past"]},
      {topic:"Animals", tokens:["The","ducklings","followed","their","mother","across","the","path","even","though","it","was","muddy"]},
      {topic:"Animals", tokens:["An","ant","turned","back","when","it","reached","the","puddle"]},
      {topic:"Animals", tokens:["The","goat","poked","its","head","through","the","fence","to","eat","the","leaves"]},
      {topic:"Animals", tokens:["The","snail","pulled","into","its","shell","when","the","leaf","moved"]},
      {topic:"Animals", tokens:["The","cat","watched","the","toy","until","it","rolled","under","the","sofa"]},
      {topic:"Animals", tokens:["We","watched","from","a","distance","so","the","birds","would","not","fly","away"]},
      {topic:"Kitchen", tokens:["The","baker","set","a","timer","so","she","would","remember","to","check","the","bread"]},
      {topic:"Kitchen", tokens:["We","covered","the","fruit","before","the","flies","reached","the","table"]},
      {topic:"Kitchen", tokens:["The","cook","added","water","because","the","soup","was","too","thick"]},
      {topic:"Kitchen", tokens:["Amir","held","the","bowl","while","Maya","poured","in","the","batter"]},
      {topic:"Kitchen", tokens:["I","borrowed","a","ladle","because","a","teaspoon","was","too","small"]},
      {topic:"Kitchen", tokens:["Nora","waited","for","the","toast","to","cool","before","spreading","the","jam"]},
      {topic:"Kitchen", tokens:["The","bananas","that","we","bought","yesterday","are","already","ripe"]},
      {topic:"Kitchen", tokens:["We","cut","the","fruit","into","equal","pieces","so","everyone","got","the","same","amount"]},
      {topic:"Kitchen", tokens:["The","rice","cooker","clicked","when","the","rice","was","ready"]},
      {topic:"Kitchen", tokens:["I","closed","the","lunchbox","lid","so","the","grapes","would","not","roll","out"]},
      {topic:"Nature", tokens:["The","guide","showed","us","where","tiny","crabs","hide","when","the","tide","goes","out"]},
      {topic:"Nature", tokens:["The","fern","began","to","wilt","because","the","soil","in","its","pot","was","dry"]},
      {topic:"Nature", tokens:["We","followed","the","path","until","we","could","hear","the","waterfall"]},
      {topic:"Nature", tokens:["The","children","made","a","windbreak","before","planting","the","young","tree"]},
      {topic:"Nature", tokens:["The","puddles","lasted","longer","where","the","trees","cast","their","shade"]},
      {topic:"Nature", tokens:["A","branch","fell","across","the","path","after","a","strong","gust"]},
      {topic:"Nature", tokens:["We","stood","beneath","the","shelter","while","the","rain","became","heavier"]},
      {topic:"Nature", tokens:["The","gardener","tied","the","vine","loosely","so","the","stem","could","grow"]},
      {topic:"Nature", tokens:["The","class","collected","rainwater","to","water","the","school","garden"]},
      {topic:"Nature", tokens:["The","wind","weakened","after","the","dark","clouds","drifted","away"]},
      {topic:"Transport", tokens:["The","taxi","stopped","because","a","family","was","crossing","the","street"]},
      {topic:"Transport", tokens:["The","cyclist","slowed","down","as","she","approached","the","sharp","bend"]},
      {topic:"Transport", tokens:["We","caught","the","train","just","before","the","doors","closed"]},
      {topic:"Transport", tokens:["The","ferry","waited","at","the","jetty","until","the","river","became","calmer"]},
      {topic:"Transport", tokens:["Amir","asked","for","directions","because","he","had","never","visited","the","station"]},
      {topic:"Transport", tokens:["The","driver","turned","on","the","headlights","when","the","fog","grew","thicker"]},
      {topic:"Transport", tokens:["The","tram","passed","the","market","while","we","were","waiting","at","the","crossing"]},
      {topic:"Transport", tokens:["Nora","checked","the","bus","number","before","she","got","on"]},
      {topic:"Transport", tokens:["The","toy","boat","drifted","away","when","the","string","came","loose"]},
      {topic:"Transport", tokens:["The","bus","took","a","longer","route","because","workers","were","repairing","the","bridge"]},
      {topic:"Sports", tokens:["Ravi","passed","the","ball","because","his","teammate","had","a","clearer","shot"]},
      {topic:"Sports", tokens:["The","players","waited","indoors","until","the","thunder","stopped"]},
      {topic:"Sports", tokens:["Maya","changed","into","dry","socks","before","the","next","race","began"]},
      {topic:"Sports", tokens:["We","painted","a","line","so","the","teams","would","know","where","to","stand"]},
      {topic:"Sports", tokens:["The","runners","took","shorter","steps","because","the","track","was","slippery"]},
      {topic:"Sports", tokens:["The","swimmer","rested","beside","the","pool","after","completing","ten","laps"]},
      {topic:"Sports", tokens:["The","coach","blew","a","whistle","when","the","players","crossed","the","line"]},
      {topic:"Sports", tokens:["We","kept","playing","although","the","other","team","scored","first"]},
      {topic:"Sports", tokens:["The","ball","rolled","through","the","gate","before","anyone","could","catch","it"]},
      {topic:"Sports", tokens:["Amir","practised","his","serves","until","he","could","hit","the","back","line"]},
      {topic:"Art", tokens:["Aina","mixed","the","paint","until","it","matched","the","colour","of","the","sky"]},
      {topic:"Art", tokens:["We","used","thick","cardboard","so","the","puppet","could","stand","up"]},
      {topic:"Art", tokens:["The","musician","played","softly","while","the","children","stepped","onto","the","stage"]},
      {topic:"Art", tokens:["Nora","let","the","glue","dry","before","attaching","ribbons","to","her","model"]},
      {topic:"Art", tokens:["The","drummer","paused","so","we","could","hear","the","flute","clearly"]},
      {topic:"Art", tokens:["I","held","the","frame","steady","while","Maya","put","the","picture","inside"]},
      {topic:"Art", tokens:["The","potter","wet","her","hands","so","the","clay","would","not","stick"]},
      {topic:"Art", tokens:["We","made","the","dragon","longer","by","adding","two","sheets","of","paper"]},
      {topic:"Art", tokens:["The","audience","laughed","when","the","puppet","wore","its","hat","backwards"]},
      {topic:"Art", tokens:["The","band","rehearsed","again","because","several","players","had","missed","the","first","beat"]},
      {topic:"Space", tokens:["We","used","a","lamp","and","a","ball","to","make","a","model","of","a","solar","eclipse"]},
      {topic:"Space", tokens:["The","class","recorded","how","the","moon","looked","on","three","different","nights"]},
      {topic:"Space", tokens:["Maya","turned","off","the","porch","light","so","she","could","see","more","stars"]}
    ]
  },
  ms:{
    1:[
      {topic:"Family", tokens:["Saya","sayang","keluarga","saya"]},
      {topic:"Family", tokens:["Keluarga","saya","sangat","bahagia"]},
      {topic:"Family", tokens:["Saya","ada","seorang","abang"]},
      {topic:"Family", tokens:["Ibu","saya","sangat","baik"]},
      {topic:"School", tokens:["Saya","pergi","ke","sekolah"]},
      {topic:"School", tokens:["Sekolah","bermula","pukul","lapan"]},
      {topic:"School", tokens:["Saya","suka","sekolah","saya"]},
      {topic:"School", tokens:["Sekolah","saya","sangat","besar"]},
      {topic:"Friends", tokens:["Dia","kawan","baik","saya"]},
      {topic:"Friends", tokens:["Kawan-kawan","saya","sangat","baik"]},
      {topic:"Friends", tokens:["Saya","bermain","dengan","kawan"]},
      {topic:"Friends", tokens:["Dia","kawan","yang","baik"]},
      {topic:"Animals", tokens:["Kucing","itu","sangat","comel"]},
      {topic:"Animals", tokens:["Saya","ada","seekor","anjing"]},
      {topic:"Animals", tokens:["Burung","itu","boleh","terbang"]},
      {topic:"Animals", tokens:["Ikan","itu","boleh","berenang"]},
      {topic:"Food", tokens:["Saya","suka","nasi","goreng"]},
      {topic:"Food", tokens:["Saya","makan","roti","setiap","hari"]},
      {topic:"Food", tokens:["Dia","suka","mangga","manis"]},
      {topic:"Food", tokens:["Kami","minum","susu","setiap","hari"]},
      {topic:"Weather", tokens:["Hari","ini","sangat","panas"]},
      {topic:"Weather", tokens:["Hari","ini","sedang","hujan"]},
      {topic:"Weather", tokens:["Angin","ini","sangat","kuat"]},
      {topic:"Weather", tokens:["Hari","ini","sangat","sejuk"]},
      {topic:"Colours", tokens:["Beg","saya","berwarna","biru"]},
      {topic:"Colours", tokens:["Baju","dia","berwarna","merah","jambu"]},
      {topic:"Colours", tokens:["Matahari","itu","berwarna","kuning"]},
      {topic:"Colours", tokens:["Kasut","saya","berwarna","putih"]},
      {topic:"Numbers", tokens:["Saya","ada","dua","pen"]},
      {topic:"Numbers", tokens:["Dia","ada","tiga","buku"]},
      {topic:"Numbers", tokens:["Saya","nampak","lima","burung"]},
      {topic:"Numbers", tokens:["Kami","ada","empat","kerusi"]},
      {topic:"Daily routines", tokens:["Saya","gosok","gigi","saya"]},
      {topic:"Daily routines", tokens:["Saya","bangun","awal","pagi"]},
      {topic:"Daily routines", tokens:["Saya","makan","sarapan","saya"]},
      {topic:"Daily routines", tokens:["Saya","tidur","pada","waktu","malam"]},
      {topic:"Nature", tokens:["Langit","itu","berwarna","biru"]},
      {topic:"Nature", tokens:["Matahari","itu","sangat","terang"]},
      {topic:"Nature", tokens:["Saya","suka","pokok","hijau"]},
      {topic:"Nature", tokens:["Bulan","itu","berbentuk","bulat"]},
      {topic:"Sports", tokens:["Saya","suka","main","bola"]},
      {topic:"Sports", tokens:["Dia","suka","berenang","juga"]},
      {topic:"Sports", tokens:["Dia","boleh","berlari","pantas"]},
      {topic:"Hobbies", tokens:["Saya","suka","membaca","buku"]},
      {topic:"Hobbies", tokens:["Saya","suka","melukis","gambar"]},
      {topic:"Hobbies", tokens:["Dia","suka","menyanyi","lagu"]},
      {topic:"Classroom", tokens:["Guru","kami","sangat","baik"]},
      {topic:"Classroom", tokens:["Saya","duduk","dekat","tingkap"]},
      {topic:"Health", tokens:["Saya","basuh","tangan","saya"]},
      {topic:"Community", tokens:["Saya","tolong","jiran","saya"]},
      {topic:"Body", tokens:["Saya","ada","dua","mata"]},
      {topic:"Body", tokens:["Tangan","saya","sangat","bersih"]},
      {topic:"Clothes", tokens:["Saya","pakai","baju","merah"]},
      {topic:"Clothes", tokens:["Baju","dia","sangat","cantik"]},
      {topic:"Emotions", tokens:["Saya","rasa","sangat","gembira"]},
      {topic:"Emotions", tokens:["Dia","kelihatan","sedikit","penat"]},
      {topic:"Places", tokens:["Kami","tinggal","dekat","taman"]},
      {topic:"Transport", tokens:["Saya","menunggang","basikal","saya"]},
      {topic:"Music", tokens:["Saya","suka","muzik","lembut"]},
      {topic:"Kindness", tokens:["Saya","menolong","kawan-kawan","saya"]},
      {topic:"Toys", tokens:["Saya","ada","mainan","baharu"]},
      {topic:"Pets", tokens:["Ikan","peliharaan","saya","kecil"]},
      {topic:"Weekend", tokens:["Kami","bermain","permainan","hujung","minggu"]},
      {topic:"Art", tokens:["Saya","lukis","matahari","besar"]},
      {topic:"Reading", tokens:["Saya","membaca","buku","setiap","malam"]},
      {topic:"Cooking", tokens:["Ibu","memasak","nasi","yang","sedap"]},
      {topic:"Safety", tokens:["Saya","melintas","jalan","dengan","berhati-hati"]},
      {topic:"Seasons", tokens:["Hari","ini","sungguh","panas"]},
      {topic:"Technology", tokens:["Saya","menonton","kartun","di","televisyen"]},
      {topic:"School Subjects", tokens:["Saya","suka","kelas","seni","saya"]},
      {topic:"Occupations", tokens:["Ayah","saya","seorang","doktor"]},
      {topic:"Occupations", tokens:["Cikgu","itu","sangat","baik"]},
      {topic:"Shopping", tokens:["Kami","pergi","ke","pasar"]},
      {topic:"Shopping", tokens:["Saya","beli","beg","baharu"]},
      {topic:"Birthday", tokens:["Hari","ini","hari","jadi","saya"]},
      {topic:"Birthday", tokens:["Saya","dapat","hadiah","yang","cantik"]},
      {topic:"Festivals", tokens:["Kami","meraikan","bersama","setiap","tahun"]},
      {topic:"Farm", tokens:["Petani","itu","memberi","makan","lembu"]},
      {topic:"Insects", tokens:["Semut","itu","sangat","kecil"]},
      {topic:"Space", tokens:["Bulan","itu","sangat","terang"]},
      {topic:"Beach", tokens:["Kami","berenang","di","laut"]},
      {topic:"Library", tokens:["Saya","membaca","dengan","tenang","di","perpustakaan"]},
      {topic:"Exercise", tokens:["Saya","bersenam","setiap","pagi"]},
      {topic:"Chores", tokens:["Saya","menyapu","lantai","setiap","hari"]},
      {topic:"Recycling", tokens:["Kami","mengitar","semula","kotak","lama"]},
      {topic:"Neighbourhood", tokens:["Jiran","saya","sangat","mesra"]},
      {topic:"Gratitude", tokens:["Saya","berterima","kasih","kepada","cikgu"]},
      {topic:"Rain", tokens:["Hujan","turun","dengan","lembut"]},
      {topic:"Camping", tokens:["Kami","mendirikan","khemah","bersama-sama"]},
      {topic:"Directions", tokens:["Belok","kiri","di","selekoh","itu"]},
      {topic:"Zoo", tokens:["Kami","melawat","zoo","itu"]},
      {topic:"Garden", tokens:["Taman","saya","ada","bunga"]},
      {topic:"Hospital", tokens:["Jururawat","itu","sangat","lembut"]},
      {topic:"Post Office", tokens:["Saya","menghantar","surat","hari","ini"]},
      {topic:"Fire Safety", tokens:["Kami","berlatih","latihan","kebakaran"]},
      {topic:"Traffic", tokens:["Kami","tunggu","lampu","hijau"]},
      {topic:"Manners", tokens:["Saya","sentiasa","cakap","tolong"]},
      {topic:"Teamwork", tokens:["Kami","bekerja","baik","bersama"]},
      {topic:"Honesty", tokens:["Saya","sentiasa","cakap","benar"]},
      {topic:"Bicycle", tokens:["Saya","sentiasa","pakai","topi","keledar"]},
      {topic:"Airport", tokens:["Kami","menunggu","di","lapangan","terbang"]},
      {topic:"Restaurant", tokens:["Kami","makan","malam","di","restoran"]},
      {topic:"Museum", tokens:["Kami","melawat","muzium","yang","lama"]},
      {topic:"Doctor", tokens:["Doktor","memeriksa","kesihatan","saya"]},
      {topic:"Swimming", tokens:["Saya","boleh","berenang","dengan","baik"]},
      {topic:"Market", tokens:["Ibu","membeli","sayur","di","pasar"]},
      {topic:"Rainbow", tokens:["Saya","nampak","pelangi","yang","cantik"]},
      {topic:"Robot", tokens:["Abang","saya","membina","robot"]},
      {topic:"Charity", tokens:["Kami","menderma","mainan","untuk","kebajikan"]},
      {topic:"Respect", tokens:["Saya","sentiasa","hormati","guru","saya"]},
      {topic:"Bakery", tokens:["Saya","hidu","roti","segar"]},
      {topic:"Cinema", tokens:["Kami","tonton","sebuah","wayang"]},
      {topic:"Park", tokens:["Kami","bermain","di","taman"]},
      {topic:"River", tokens:["Sungai","itu","mengalir","perlahan"]},
      {topic:"Volunteer", tokens:["Saya","bersukarela","setiap","hujung","minggu"]},
      {topic:"Patience", tokens:["Saya","tunggu","giliran","dengan","sabar"]},
      {topic:"Courage", tokens:["Budak","itu","sangat","berani"]},
      {topic:"Creativity", tokens:["Saya","suka","seni","kreatif"]},
      {topic:"Kite", tokens:["Saya","terbangkan","wau","di","luar"]},
      {topic:"Puzzle", tokens:["Saya","selesaikan","teka-teki","yang","sukar"]},
      {topic:"Dentist", tokens:["Saya","memberus","gigi","setiap","hari"]},
      {topic:"Fishing", tokens:["Ayah","menangkap","seekor","ikan","besar"]},
      {topic:"Kitchen", tokens:["Ibu","mengacau","sup","yang","panas"]},
      {topic:"Picnic", tokens:["Kami","duduk","di","atas","rumput"]},
      {topic:"Postman", tokens:["Posmen","menghantar","surat","setiap","hari"]},
      {topic:"Photography", tokens:["Dia","mengambil","gambar","yang","cantik"]},
      {topic:"Mountain", tokens:["Kami","mendaki","gunung","yang","tinggi"]},
      {topic:"Island", tokens:["Pulau","itu","berpasir","putih"]},
      {topic:"Umbrella", tokens:["Saya","bawa","payung","hari","ini"]},
      {topic:"Storm", tokens:["Ribut","itu","sangat","kuat"]},
      {topic:"Sports Day", tokens:["Hari","Sukan","sangat","seronok"]},
      {topic:"Barber", tokens:["Saya","bergunting","rambut"]},
      {topic:"Bus", tokens:["Kami","naik","bas","sekolah"]},
      {topic:"Moon", tokens:["Bulan","bulat","malam","ini"]},
      {topic:"Lantern", tokens:["Saya","pegang","tanglung","merah"]},
      {topic:"Playground", tokens:["Saya","bermain","buaian"]},
      {topic:"Bedtime", tokens:["Saya","tidur","awal"]},
      {topic:"Homework", tokens:["Saya","buat","kerja","rumah"]},
      {topic:"Ocean", tokens:["Laut","itu","biru"]},
      {topic:"Dance", tokens:["Dia","suka","menari"]},
      // New sentence practice; translated rows keep their shared index.
      {topic:"Family", tokens:["Pakcik","saya","membaiki","jam"]},
      {topic:"School", tokens:["Loceng","berbunyi","pada","tengah","hari"]},
      {topic:"School", tokens:["Maya","mengasah","pensil","miliknya"]},
      {topic:"School", tokens:["Murid-murid","beratur","dengan","senyap","di","pintu"]},
      {topic:"Friends", tokens:["Ravi","meminjamkan","pembarisnya","kepada","saya"]},
      {topic:"Animals", tokens:["Seekor","memerang","menangkap","ikan"]},
      {topic:"Animals", tokens:["Burung","enggang","mempunyai","paruh","yang","besar"]},
      {topic:"Animals", tokens:["Angsa","itu","mengikut","anak-anaknya"]},
      {topic:"Food", tokens:["Tauge","ini","terasa","segar"]},
      {topic:"Food", tokens:["Tukang","masak","menghiris","sebiji","mangga"]},
      {topic:"Food", tokens:["Nenek","mengupas","sebiji","limau","bali"]},
      {topic:"Weather", tokens:["Embun","pagi","menyelaputi","rumput"]},
      {topic:"Weather", tokens:["Angin","sepoi-sepoi","itu","menggerakkan","langsir"]},
      {topic:"Colours", tokens:["Layang-layang","biru","itu","mempunyai","ekor"]},
      {topic:"Numbers", tokens:["Tiga","kulit","kerang","terletak","di","atas","pasir"]},
      {topic:"Numbers", tokens:["Bakul","saya","memuatkan","enam","biji","lemon"]},
      {topic:"Daily routines", tokens:["Saya","melipat","selimut","saya","dengan","kemas"]},
      {topic:"Daily routines", tokens:["Kakak","saya","mengisi","cerek","dengan","air"]},
      {topic:"Nature", tokens:["Paku","pakis","tumbuh","di","tepi","batu"]},
      {topic:"Nature", tokens:["Kelopak","bunga","jatuh","ke","dalam","kolam"]},
      {topic:"Sports", tokens:["Aina","menangkap","bola","itu","dengan","mudah"]},
      {topic:"Transport", tokens:["Trem","berhenti","berhampiran","perpustakaan"]},
      {topic:"Transport", tokens:["Perahu","layar","putih","itu","melepasi","jeti"]},
      {topic:"Kitchen", tokens:["Senduk","tergantung","di","tepi","dapur"]},
      {topic:"Household Items", tokens:["Saya","mengelap","kasut","pada","alas","pintu"]},
      {topic:"Musical Instruments", tokens:["Dia","meniup","harmonika","dengan","perlahan"]},
      {topic:"Nature", tokens:["Seekor","kelip-kelip","hinggap","pada","daun"]},
      // Extended practice; translations share the same position in every language.
      {topic:"School", tokens:["Kelas","kami","menanam","sebiji","kacang"]},
      {topic:"School", tokens:["Guru","itu","membuka","kedua-dua","tingkap"]},
      {topic:"School", tokens:["Nora","menggantung","begnya","pada","penyangkut"]},
      {topic:"School", tokens:["Saya","meminjam","buku","tentang","burung"]},
      {topic:"School", tokens:["Kami","melukis","peta","sekolah","kami"]},
      {topic:"School", tokens:["Pustakawan","mengecap","kad","saya"]},
      {topic:"School", tokens:["Amir","mengelap","papan","putih","selepas","kelas"]},
      {topic:"School", tokens:["Kelas","itu","menyanyikan","lagu","sambutan"]},
      {topic:"School", tokens:["Guru","kami","mengira","kerusi","yang","kosong"]},
      {topic:"School", tokens:["Atlas","ini","memaparkan","peta","dunia"]},
      {topic:"Family", tokens:["Mak","cik","saya","mengait","sehelai","selendang","biru"]},
      {topic:"Family", tokens:["Ayah","membaiki","payung","saya","yang","rosak"]},
      {topic:"Family", tokens:["Nenek","bercerita","kepada","kami","sebelum","tidur"]},
      {topic:"Family", tokens:["Sepupu","saya","memberi","saya","sekeping","poskad"]},
      {topic:"Family", tokens:["Kami","menelefon","datuk","pada","hari","Ahad"]},
      {topic:"Family", tokens:["Abang","saya","kehilangan","sarung","tangan","kirinya"]},
      {topic:"Family", tokens:["Ibu","menyimpan","gambar","di","dalam","album"]},
      {topic:"Family", tokens:["Pak","cik","saya","menanam","cili","di","dalam","pasu"]},
      {topic:"Family", tokens:["Kami","berkongsi","bilik","semasa","bercuti"]},
      {topic:"Family", tokens:["Kakak","saya","memilih","buku","cerita","untuk","saya"]},
      {topic:"Animals", tokens:["Seekor","burung","enggang","hinggap","pada","dahan"]},
      {topic:"Animals", tokens:["Anak","anjing","itu","mengejar","ekornya","sendiri"]},
      {topic:"Animals", tokens:["Seekor","itik","menggoncang","bulunya","yang","basah"]},
      {topic:"Animals", tokens:["Siput","itu","merangkak","ke","bawah","daun"]},
      {topic:"Animals", tokens:["Seekor","cicak","bersembunyi","di","belakang","jam"]},
      {topic:"Animals", tokens:["Arnab","itu","menggigit","sebatang","lobak","merah"]},
      {topic:"Animals", tokens:["Seekor","burung","pipit","hinggap","pada","pagar"]},
      {topic:"Animals", tokens:["Kelawar","itu","bergantung","pada","dahan"]},
      {topic:"Animals", tokens:["Semut-semut","itu","membawa","secebis","roti"]},
      {topic:"Animals", tokens:["Ketam","itu","bergerak","merentasi","pasir"]},
      {topic:"Food", tokens:["Kami","menghiris","sebiji","tembikai","masak"]},
      {topic:"Food", tokens:["Maya","menyapu","jem","pada","roti","bakarnya"]},
      {topic:"Food", tokens:["Ayah","mengukus","ubi","keledek","itu"]},
      {topic:"Food", tokens:["Susu","itu","tertumpah","ke","atas","dulang"]},
      {topic:"Food", tokens:["Kami","berkongsi","semangkuk","sup"]},
      {topic:"Food", tokens:["Tukang","masak","membasuh","daun","selada"]},
      {topic:"Food", tokens:["Air","lemon","ini","terasa","agak","masam"]},
      {topic:"Food", tokens:["Saya","memasukkan","anggur","ke","dalam","bekas","makanan","saya"]},
      {topic:"Food", tokens:["Tukang","roti","mencampurkan","tepung","dengan","air"]},
      {topic:"Food", tokens:["Kanak-kanak","itu","mengupas","dua","biji","telur","rebus"]},
      {topic:"Home", tokens:["Jam","lama","itu","memerlukan","bateri","baharu"]},
      {topic:"Home", tokens:["Penyapu","itu","terletak","di","sebelah","almari"]},
      {topic:"Home", tokens:["Kami","meletakkan","tuala","basah","di","luar"]},
      {topic:"Home", tokens:["Saya","melipat","kertas","menjadi","sebuah","perahu"]},
      {topic:"Home", tokens:["Selimut","itu","terjatuh","dari","katil"]},
      {topic:"Home", tokens:["Loceng","pintu","berbunyi","ketika","makan","malam"]},
      {topic:"Home", tokens:["Stoking","itu","berada","di","dalam","laci"]},
      {topic:"Home", tokens:["Ravi","mengetatkan","skru","yang","longgar"]},
      {topic:"Home", tokens:["Pintu","almari","itu","tidak","boleh","ditutup"]},
      {topic:"Home", tokens:["Kami","memadamkan","lampu","di","ruang","laluan"]},
      {topic:"Nature", tokens:["Sungai","itu","berliku","mengelilingi","bukit","ini"]},
      {topic:"Nature", tokens:["Kami","menjumpai","seketul","batu","kelabu","yang","licin"]},
      {topic:"Nature", tokens:["Dahan","tua","itu","patah","ditiup","angin"]},
      {topic:"Nature", tokens:["Titisan","hujan","melekat","pada","sarang","labah-labah"]},
      {topic:"Nature", tokens:["Taman","itu","berbau","segar","selepas","hujan"]},
      {topic:"Nature", tokens:["Bayang-bayang","itu","memanjang","merentasi","laluan"]},
      {topic:"Nature", tokens:["Cendawan","kecil","tumbuh","berhampiran","kayu","balak"]},
      {topic:"Nature", tokens:["Anak","sungai","itu","mengalir","di","bawah","jambatan"]},
      {topic:"Nature", tokens:["Kami","mengumpulkan","daun","kering","untuk","projek","kami"]},
      {topic:"Nature", tokens:["Lebah","berlegar","di","atas","bunga","kuning"]},
      {topic:"Transport", tokens:["Bas","itu","berhenti","di","luar","pagar","kami"]},
      {topic:"Transport", tokens:["Feri","membawa","basikal","menyeberangi","sungai"]},
      {topic:"Transport", tokens:["Laluan","ini","menuju","ke","stesen"]},
      {topic:"Transport", tokens:["Pemandu","itu","memeriksa","kedua-dua","cermin","sisi"]},
      {topic:"Transport", tokens:["Kereta","api","tiba","di","platform","tiga"]},
      {topic:"Transport", tokens:["Kami","menunggu","di","perhentian","bas","yang","teduh"]},
      {topic:"Transport", tokens:["Nora","memasang","tali","pinggang","keledarnya"]},
      {topic:"Transport", tokens:["Teksi","itu","membelok","di","selekoh"]},
      {topic:"Transport", tokens:["Penunggang","basikal","itu","membaiki","tayar","yang","pancit"]},
      {topic:"Transport", tokens:["Sebuah","lori","kecil","membawa","kotak-kotak","itu"]},
      {topic:"Sports", tokens:["Pelari","itu","mengikat","tali","kasutnya"]},
      {topic:"Sports", tokens:["Maya","menghantar","bola","kepada","Ravi"]},
      {topic:"Sports", tokens:["Para","pemain","membuat","regangan","sebelum","perlawanan"]},
      {topic:"Sports", tokens:["Aina","melompat","melepasi","tali","lompat"]},
      {topic:"Sports", tokens:["Jurulatih","meniup","wiselnya","dua","kali"]},
      {topic:"Sports", tokens:["Kami","bergilir-gilir","menjaga","gol"]},
      {topic:"Sports", tokens:["Pasukan","kami","memakai","baju","bernombor"]},
      {topic:"Sports", tokens:["Bola","itu","terkena","pagar","kayu"]},
      {topic:"Sports", tokens:["Saya","membawa","raket","saya","ke","tempat","latihan"]},
      {topic:"Sports", tokens:["Perenang","itu","menyentuh","dinding","kolam"]},
      {topic:"Art", tokens:["Cat","merah","mengotorkan","apron","saya"]},
      {topic:"Art", tokens:["Saya","membentuk","tanah","liat","menjadi","mangkuk"]},
      {topic:"Art", tokens:["Dia","menggunting","bentuk","bintang","daripada","kadbod"]}
    ],
    2:[
      {topic:"Family", tokens:["Keluarga","saya","sangat","gembira","tinggal","bersama-sama"]},
      {topic:"Family", tokens:["Saya","selalu","membantu","ibu","saya","memasak"]},
      {topic:"Family", tokens:["Datuk","dan","nenek","saya","melawat","kami","setiap","minggu"],altTokens:[["Nenek","dan","datuk","saya","melawat","kami","setiap","minggu"]]},
      {topic:"Family", tokens:["Adik","kecil","saya","suka","bermain","dengan","saya"]},
      {topic:"School", tokens:["Saya","pergi","ke","sekolah","bersama","rakan-rakan","saya","setiap","pagi"],altTokens:[["Saya","pergi","ke","sekolah","setiap","pagi","bersama","rakan-rakan","saya"]]},
      {topic:"School", tokens:["Cikgu","kami","mengajar","pelajaran","sains","baru","hari","ini"]},
      {topic:"School", tokens:["Saya","siapkan","kerja","rumah","sebelum","makan","malam"]},
      {topic:"School", tokens:["Kelas","kami","mempunyai","dua","puluh","orang","murid"]},
      {topic:"Friends", tokens:["Kawan","baik","saya","selalu","menolong","saya","membuat","kerja","rumah"]},
      {topic:"Friends", tokens:["Kami","berkongsi","mainan","dan","buku","antara","satu","sama","lain"],altTokens:[["Kami","berkongsi","buku","dan","mainan","antara","satu","sama","lain"]]},
      {topic:"Friends", tokens:["Saya","dan","kawan-kawan","suka","bermain","bersama-sama"]},
      {topic:"Friends", tokens:["Dia","menjemput","semua","kawannya","ke","hari","jadinya"]},
      {topic:"Animals", tokens:["Arnab","kecil","itu","sedang","melompat","di","taman"]},
      {topic:"Animals", tokens:["Anjing","saya","berlari","gembira","di","taman","setiap","hari"],altTokens:[["Anjing","saya","berlari","gembira","setiap","hari","di","taman"]]},
      {topic:"Animals", tokens:["Monyet-monyet","itu","memanjat","pokok","yang","tinggi","dengan","pantas"]},
      {topic:"Animals", tokens:["Seekor","rama-rama","hinggap","di","atas","bunga","merah","jambu"]},
      {topic:"Food", tokens:["Ibu","saya","memasak","mi","yang","sedap","untuk","makan","malam"]},
      {topic:"Food", tokens:["Kami","makan","buah-buahan","segar","untuk","makan","tengah","hari"]},
      {topic:"Food", tokens:["Ayah","saya","membakar","ikan","setiap","hari","Ahad"]},
      {topic:"Food", tokens:["Saya","membantu","nenek","membakar","biskut","semalam","petang"]},
      {topic:"Weather", tokens:["Hujan","turun","dengan","lebat","di","luar","kelas","kami"]},
      {topic:"Weather", tokens:["Angin","kuat","itu","meniup","semua","daun-daun"]},
      {topic:"Weather", tokens:["Kami","memakai","jaket","kerana","pagi","itu","sejuk"]},
      {topic:"Weather", tokens:["Matahari","yang","panas","membuat","semua","orang","mahu","minuman","sejuk"]},
      {topic:"Colours", tokens:["Pelangi","yang","cantik","itu","mempunyai","tujuh","warna","indah"]},
      {topic:"Colours", tokens:["Dia","mengecat","dinding","biliknya","dengan","warna","hijau","lembut"]},
      {topic:"Colours", tokens:["Kasut","baru","saya","berwarna","merah","dan","putih","terang"],altTokens:[["Kasut","baru","saya","berwarna","putih","dan","merah","terang"]]},
      {topic:"Colours", tokens:["Pelukis","itu","mencampur","biru","dan","kuning","untuk","membuat","hijau"],altTokens:[["Pelukis","itu","mencampur","kuning","dan","biru","untuk","membuat","hijau"]]},
      {topic:"Numbers", tokens:["Saya","mengira","sepuluh","biji","epal","merah","dalam","bakul"]},
      {topic:"Numbers", tokens:["Kelas","kami","mempunyai","dua","puluh","lima","orang","murid","tahun","ini"]},
      {topic:"Numbers", tokens:["Dia","mengumpul","lima","belas","biji","kulit","siput","di","pantai"]},
      {topic:"Numbers", tokens:["Terdapat","enam","buah","kerusi","di","sekeliling","meja","makan"]},
      {topic:"Daily routines", tokens:["Setiap","pagi","saya","bangun","dan","gosok","gigi","saya"]},
      {topic:"Daily routines", tokens:["Saya","mengemas","beg","sekolah","sebelum","tidur"]},
      {topic:"Daily routines", tokens:["Abang","saya","menyiram","pokok","setiap","petang"]},
      {topic:"Daily routines", tokens:["Kami","makan","sarapan","bersama","sebagai","sebuah","keluarga","setiap","hari"],altTokens:[["Kami","makan","sarapan","setiap","hari","bersama","sebagai","sebuah","keluarga"]]},
      {topic:"Nature", tokens:["Pokok","yang","tinggi","tumbuh","di","tepi","sungai","itu"]},
      {topic:"Nature", tokens:["Bunga-bunga","berwarna-warni","mekar","dengan","indah","di","taman","sekolah","kami"]},
      {topic:"Nature", tokens:["Burung-burung","membina","sarang","tinggi","di","atas","pokok"]},
      {topic:"Nature", tokens:["Udara","segar","memenuhi","hutan","pada","awal","pagi"]},
      {topic:"Sports", tokens:["Saya","dan","rakan","sekelas","bermain","bola","keranjang","selepas","sekolah"]},
      {topic:"Sports", tokens:["Dia","berlatih","setiap","hari","untuk","menjadi","pelari","yang","pantas"]},
      {topic:"Sports", tokens:["Pasukan","kami","menang","perlawanan","bola","sepak","Sabtu","lepas"]},
      {topic:"Sports", tokens:["Dia","berlatih","badminton","bersama","ayahnya","setiap","hujung","minggu"],altTokens:[["Dia","berlatih","badminton","setiap","hujung","minggu","bersama","ayahnya"]]},
      {topic:"Hobbies", tokens:["Saya","suka","melukis","gambar","yang","berwarna-warni","pada","masa","lapang"]},
      {topic:"Hobbies", tokens:["Dia","mengumpul","setem","dari","pelbagai","negara","di","dunia"]},
      {topic:"Hobbies", tokens:["Abang","saya","suka","membina","model","dengan","blok","binaannya"]},
      {topic:"Classroom", tokens:["Dinding","kelas","kami","dihiasi","dengan","lukisan","yang","berwarna-warni"]},
      {topic:"Health", tokens:["Saya","membasuh","tangan","sebelum","setiap","kali","makan"]},
      {topic:"Community", tokens:["Jiran-jiran","kami","saling","membantu","semasa","waktu","susah"]},
      {topic:"Body", tokens:["Saya","membasuh","tangan","dan","muka","setiap","pagi"], altTokens:[["Saya","membasuh","muka","dan","tangan","setiap","pagi"]]},
      {topic:"Clothes", tokens:["Saya","memakai","kasut","dan","stokin","sekolah","setiap","hari"], altTokens:[["Saya","memakai","stokin","dan","kasut","sekolah","setiap","hari"]]},
      {topic:"Emotions", tokens:["Saya","rasa","tenang","dan","gembira","semasa","cuti","sekolah"], altTokens:[["Saya","rasa","gembira","dan","tenang","semasa","cuti","sekolah"]]},
      {topic:"Places", tokens:["Kami","melawat","muzium","dan","perpustakaan","setiap","bulan"], altTokens:[["Kami","melawat","perpustakaan","dan","muzium","setiap","bulan"]]},
      {topic:"Transport", tokens:["Saya","menunggang","basikal","di","taman","setiap","petang"], altTokens:[["Saya","menunggang","basikal","setiap","petang","di","taman"]]},
      {topic:"Music", tokens:["Saya","suka","mendengar","muzik","selepas","sekolah","setiap","hari"], altTokens:[["Saya","suka","mendengar","muzik","setiap","hari","selepas","sekolah"]]},
      {topic:"Kindness", tokens:["Saya","sentiasa","menolong","kawan","dan","rakan","sekelas","di","sekolah"], altTokens:[["Saya","sentiasa","menolong","rakan","sekelas","dan","kawan","di","sekolah"]]},
      {topic:"Environment", tokens:["Kami","perlu","menjaga","kebersihan","sekolah","dan","rumah"], altTokens:[["Kami","perlu","menjaga","kebersihan","rumah","dan","sekolah"]]},
      {topic:"Health", tokens:["Saya","makan","buah-buahan","dan","sayur-sayuran","untuk","kesihatan"], altTokens:[["Saya","makan","sayur-sayuran","dan","buah-buahan","untuk","kesihatan"]]},
      {topic:"Time", tokens:["Saya","siapkan","kerja","rumah","sebelum","makan","malam","setiap","hari"], altTokens:[["Saya","siapkan","kerja","rumah","setiap","hari","sebelum","makan","malam"]]},
      {topic:"Toys", tokens:["Saya","menyimpan","mainan","dan","buku","di","atas","rak"], altTokens:[["Saya","menyimpan","buku","dan","mainan","di","atas","rak"]]},
      {topic:"Pets", tokens:["Saya","memberi","makan","ikan","peliharaan","saya","setiap","hari"]},
      {topic:"Weekend", tokens:["Keluarga","saya","dan","saya","berkelah","setiap","hujung","minggu"]},
      {topic:"Art", tokens:["Saya","melukis","gambar","yang","berwarna-warni","semasa","kelas","seni"]},
      {topic:"Reading", tokens:["Saya","meminjam","buku","cerita","dari","perpustakaan","sekolah"]},
      {topic:"Cooking", tokens:["Ibu","saya","memasak","kari","dan","nasi","yang","sedap"], altTokens:[["Ibu","saya","memasak","nasi","dan","kari","yang","sedap"]]},
      {topic:"Safety", tokens:["Kami","perlu","melintas","jalan","dengan","berhati-hati","dan","perlahan"], altTokens:[["Kami","perlu","melintas","jalan","dengan","perlahan","dan","berhati-hati"]]},
      {topic:"Seasons", tokens:["Cuaca","sangat","panas","dan","cerah","minggu","ini"], altTokens:[["Cuaca","sangat","cerah","dan","panas","minggu","ini"]]},
      {topic:"Technology", tokens:["Saya","menonton","kartun","dan","bermain","permainan","pada","hujung","minggu"], altTokens:[["Saya","bermain","permainan","dan","menonton","kartun","pada","hujung","minggu"]]},
      {topic:"School Subjects", tokens:["Saya","suka","kelas","seni","dan","muzik","saya","di","sekolah"], altTokens:[["Saya","suka","kelas","muzik","dan","seni","saya","di","sekolah"]]},
      {topic:"Occupations", tokens:["Ayah","saya","bekerja","sebagai","doktor","di","bandar"]},
      {topic:"Occupations", tokens:["Cikgu","yang","baik","itu","membantu","kami","belajar"]},
      {topic:"Shopping", tokens:["Kami","membeli","buah-buahan","dan","sayur-sayuran","di","pasar"], altTokens:[["Kami","membeli","sayur-sayuran","dan","buah-buahan","di","pasar"]]},
      {topic:"Shopping", tokens:["Saya","menyimpan","wang","untuk","membeli","kasut","baharu"]},
      {topic:"Birthday", tokens:["Kawan-kawan","saya","menyanyi","lagu","pada","hari","jadi","saya"]},
      {topic:"Birthday", tokens:["Kami","makan","kek","dan","aiskrim","semasa","pesta"], altTokens:[["Kami","makan","aiskrim","dan","kek","semasa","pesta"]]},
      {topic:"Festivals", tokens:["Keluarga","saya","meraikan","perayaan","dengan","gembira","dan","tawa"], altTokens:[["Keluarga","saya","meraikan","perayaan","dengan","tawa","dan","gembira"]]},
      {topic:"Farm", tokens:["Petani","itu","bangun","awal","untuk","memberi","makan","haiwannya"]},
      {topic:"Insects", tokens:["Lebah","dan","rama-rama","terbang","di","sekitar","bunga","yang","berwarna-warni"]},
      {topic:"Space", tokens:["Bintang-bintang","dan","bulan","bersinar","terang","pada","waktu","malam"]},
      {topic:"Beach", tokens:["Kami","mengumpul","kulit","kerang","dan","membina","istana","pasir"]},
      {topic:"Library", tokens:["Saya","meminjam","buku","cerita","dan","komik","dari","perpustakaan"], altTokens:[["Saya","meminjam","komik","dan","buku","cerita","dari","perpustakaan"]]},
      {topic:"Exercise", tokens:["Saya","meregang","badan","dan","bersenam","setiap","pagi"]},
      {topic:"Chores", tokens:["Saya","menyapu","lantai","dan","membasuh","pinggan","mangkuk"], altTokens:[["Saya","membasuh","pinggan","mangkuk","dan","menyapu","lantai"]]},
      {topic:"Recycling", tokens:["Kami","mengitar","semula","kertas","dan","plastik","untuk","melindungi","bumi"], altTokens:[["Kami","mengitar","semula","plastik","dan","kertas","untuk","melindungi","bumi"]]},
      {topic:"Neighbourhood", tokens:["Jiran-jiran","saya","baik","dan","sentiasa","sudi","membantu"]},
      {topic:"Gratitude", tokens:["Saya","sentiasa","berterima","kasih","kepada","ibu","bapa","dan","cikgu"]},
      {topic:"Rain", tokens:["Hujan","turun","dengan","lebat","dan","angin","bertiup","kencang"]},
      {topic:"Camping", tokens:["Kami","mendirikan","khemah","dan","memasak","makan","malam","di","luar"]},
      {topic:"Directions", tokens:["Berjalan","terus","kemudian","belok","kanan","di","lampu","isyarat"]},
      {topic:"Zoo", tokens:["Kami","melihat","gajah","dan","harimau","di","zoo"], altTokens:[["Kami","melihat","harimau","dan","gajah","di","zoo"]]},
      {topic:"Garden", tokens:["Ibu","saya","menanam","bunga","dan","sayur","di","taman"], altTokens:[["Ibu","saya","menanam","sayur","dan","bunga","di","taman"]]},
      {topic:"Hospital", tokens:["Jururawat","yang","baik","menjaga","pesakit","dengan","penuh","kasih"]},
      {topic:"Post Office", tokens:["Saya","membeli","setem","dan","menghantar","surat","hari","ini"]},
      {topic:"Fire Safety", tokens:["Kami","berlatih","latihan","kebakaran","untuk","kekal","selamat"]},
      {topic:"Traffic", tokens:["Kami","perlu","berhenti","dan","lihat","sebelum","melintas","jalan"]},
      {topic:"Manners", tokens:["Saya","sentiasa","berkata","tolong","dan","terima","kasih","dengan","sopan"]},
      {topic:"Teamwork", tokens:["Kami","bekerja","bersama","dan","saling","membantu","dengan","baik"]},
      {topic:"Honesty", tokens:["Saya","sentiasa","berkata","benar","walaupun","ia","sukar"]},
      {topic:"Bicycle", tokens:["Saya","pakai","topi","keledar","dan","menunggang","basikal","dengan","selamat"]},
      {topic:"Airport", tokens:["Kami","menunggu","di","lapangan","terbang","untuk","penerbangan","kami"]},
      {topic:"Restaurant", tokens:["Keluarga","saya","menikmati","makanan","di","sebuah","restoran"]},
      {topic:"Museum", tokens:["Kami","belajar","tentang","sejarah","di","muzium"]},
      {topic:"Doctor", tokens:["Doktor","memeriksa","tinggi","dan","berat","badan","saya"], altTokens:[["Doktor","memeriksa","berat","dan","tinggi","badan","saya"]]},
      {topic:"Swimming", tokens:["Saya","berlatih","berenang","setiap","hujung","minggu","di","kolam"]},
      {topic:"Market", tokens:["Ibu","membeli","sayur","dan","buah-buahan","segar","di","pasar"], altTokens:[["Ibu","membeli","buah-buahan","dan","sayur","segar","di","pasar"]]},
      {topic:"Rainbow", tokens:["Selepas","hujan","berhenti","kami","nampak","pelangi","yang","cantik"]},
      {topic:"Robot", tokens:["Abang","saya","membina","robot","menggunakan","kotak","lama"]},
      {topic:"Charity", tokens:["Kami","menderma","mainan","dan","baju","lama","untuk","kebajikan"], altTokens:[["Kami","menderma","baju","dan","mainan","lama","untuk","kebajikan"]]},
      {topic:"Respect", tokens:["Saya","sentiasa","menghormati","guru","dan","orang","tua"]},
      {topic:"Bakery", tokens:["Kami","hidu","roti","segar","dibakar","di","kedai","roti"]},
      {topic:"Cinema", tokens:["Keluarga","saya","menonton","wayang","di","pawagam"]},
      {topic:"Park", tokens:["Kami","bermain","permainan","dan","makan","snek","di","taman"]},
      {topic:"River", tokens:["Sungai","itu","mengalir","perlahan","melalui","lembah","yang","hijau"]},
      {topic:"Volunteer", tokens:["Saya","bersukarela","di","tempat","perlindungan","setiap","hujung","minggu"]},
      {topic:"Patience", tokens:["Saya","menunggu","dengan","sabar","untuk","giliran","saya"]},
      {topic:"Courage", tokens:["Budak","lelaki","yang","berani","itu","menunjukkan","keberanian","semasa","ribut"]},
      {topic:"Creativity", tokens:["Saya","suka","melukis","gambar","kreatif","selepas","sekolah"]},
      {topic:"Kite", tokens:["Saya","menerbangkan","wau","berwarna-warni","tinggi","di","langit"]},
      {topic:"Puzzle", tokens:["Saya","menyelesaikan","teka-teki","yang","sukar","bersama","kakak","saya"]},
      {topic:"Dentist", tokens:["Doktor","gigi","mengajar","saya","memberus","gigi","dengan","lembut"]},
      {topic:"Fishing", tokens:["Ayah","dan","saya","menangkap","ikan","di","sungai"]},
      {topic:"Kitchen", tokens:["Ibu","mengacau","sup","semasa","saya","menyusun","meja","makan"]},
      {topic:"Picnic", tokens:["Kami","membentang","tikar","dan","makan","sandwic","di","atas","rumput"]},
      {topic:"Postman", tokens:["Posmen","menghantar","surat","dan","bungkusan","ke","rumah","kami"], altTokens:[["Posmen","menghantar","bungkusan","dan","surat","ke","rumah","kami"]]},
      {topic:"Photography", tokens:["Dia","mengambil","gambar","bunga","dan","rama-rama","di","taman"], altTokens:[["Dia","mengambil","gambar","rama-rama","dan","bunga","di","taman"]]},
      {topic:"Mountain", tokens:["Selepas","pendakian","yang","panjang","kami","sampai","ke","puncak","gunung"]},
      {topic:"Island", tokens:["Kami","menaiki","bot","ke","pulau","yang","indah"]},
      {topic:"Umbrella", tokens:["Saya","membuka","payung","kerana","hujan","mula","turun"]},
      {topic:"Storm", tokens:["Angin","kencang","dan","hujan","lebat","merosakkan","pagar","lama"]},
      {topic:"Sports Day", tokens:["Kelas","kami","memenangi","perlumbaan","lari","berganti-ganti"]},
      {topic:"Barber", tokens:["Tukang","gunting","memotong","rambut","saya","dengan","kemas"]},
      {topic:"Bus", tokens:["Bas","berhenti","di","sekolah","kami","setiap","pagi"]},
      {topic:"Moon", tokens:["Kami","melihat","bulan","dan","bintang","yang","terang"]},
      {topic:"Lantern", tokens:["Kanak-kanak","membawa","tanglung","berwarna-warni","semasa","perayaan"]},
      {topic:"Playground", tokens:["Kanak-kanak","ketawa","dan","bermain","di","taman","permainan"]},
      {topic:"Bedtime", tokens:["Saya","membaca","cerita","sebelum","waktu","tidur"]},
      {topic:"Homework", tokens:["Cikgu","saya","memberi","kami","kerja","rumah","setiap","hari"]},
      {topic:"Ocean", tokens:["Lautan","mempunyai","banyak","ikan","berwarna-warni"]},
      {topic:"Dance", tokens:["Kami","berlatih","menari","untuk","konsert","sekolah"]},
      // New sentence practice; translated rows keep their shared index.
      {topic:"School", tokens:["Guru","memuji","Aina","kerana","dia","memulangkan","semua","buku","yang","dipinjamnya"]},
      {topic:"School", tokens:["Murid-murid","menyusun","nota","mereka","sebelum","pustakawan","membuka","bilik","bacaan"]},
      {topic:"School", tokens:["Poster","yang","dibuat","oleh","Ravi","menerangkan","cara","sebiji","benih","tumbuh"]},
      {topic:"Friends", tokens:["Maya","menghulurkan","tuala","kering","kepada","kawannya","kerana","beg","kawannya","bocor"]},
      {topic:"Family", tokens:["Datuk","memperlahankan","bunyi","radio","supaya","bayi","itu","dapat","tidur"]},
      {topic:"Animals", tokens:["Memerang","itu","menyelam","semula","apabila","ikan","terlepas","daripada","cengkamannya"]},
      {topic:"Animals", tokens:["Burung","enggang","membawa","sebiji","buah","ara","kepada","anak-anaknya","yang","menunggu","di","dalam","sarang"]},
      {topic:"Insects", tokens:["Kanak-kanak","itu","memerhati","kelip-kelip","tanpa","menyentuh","sayapnya","yang","halus"]},
      {topic:"Food", tokens:["Ibu","menyimpan","kulit","limau","bali","kerana","dia","mahu","membuat","jem"]},
      {topic:"Kitchen", tokens:["Tukang","masak","menggunakan","cawan","penyukat","supaya","setiap","adunan","mengandungi","susu","yang","mencukupi"]},
      {topic:"Food", tokens:["Kami","perlu","menunggu","sehingga","keropok","beras","di","atas","dulang","itu","sejuk"]},
      {topic:"Weather", tokens:["Kanak-kanak","membawa","papan","tulis","mereka","masuk","apabila","hujan","mula","turun"]},
      {topic:"Weather", tokens:["Petani","itu","melihat","keadaan","langit","sebelum","menyidai","pakaian","basah","di","luar"]},
      {topic:"Nature", tokens:["Tukang","kebun","membiarkan","daun","yang","gugur","di","bawah","paku","pakis","supaya","tanahnya","kekal","lembap"]},
      {topic:"Nature", tokens:["Air","pasang","begitu","cepat","sehingga","beting","pasir","tenggelam","di","bawah","air"]},
      {topic:"Nature", tokens:["Maya","menanam","anak","pokok","itu","di","tempat","yang","menerima","cahaya","matahari","pagi"]},
      {topic:"Safety", tokens:["Pemandu","pelancong","mengira","semua","kanak-kanak","sebelum","sesiapa","pun","menaiki","perahu"]},
      {topic:"Transport", tokens:["Pemandu","trem","menunggu","sehingga","semua","penumpang","beredar","dari","pintu"]},
      {topic:"Transport", tokens:["Perahu","layar","berpatah","balik","kerana","angin","bertiup","semakin","kencang"]},
      {topic:"Tools", tokens:["Ravi","menggunakan","pita","ukur","untuk","memastikan","rak","itu","muat"]},
      {topic:"Household Items", tokens:["Aina","melipat","pakaian","bersih","sementara","adik","lelakinya","menyimpan","mainan"]},
      {topic:"Musical Instruments", tokens:["Pemuzik","yang","paling","muda","menggoncang","tamborin","setiap","kali","konduktor","mengangguk"]},
      {topic:"Space", tokens:["Kelas","itu","menggunakan","teleskop","untuk","mengkaji","kawah","besar","di","bulan"]},
      {topic:"Space", tokens:["Kami","melukis","rupa","bulan","sebelum","gerhana","bulan","bermula"]},
      {topic:"Recycling", tokens:["Sukarelawan","membilas","balang","sebelum","memasukkannya","ke","dalam","tong","khas"]},
      {topic:"Sports", tokens:["Penjaga","gol","menerkam","kerana","bola","menuju","ke","penjuru","gol"]},
      {topic:"Art", tokens:["Pelukis","mengecat","semula","bahagian","yang","tersilap","setelah","lapisan","pertama","kering"]},
      // Extended practice; translations share the same position in every language.
      {topic:"School", tokens:["Nora","menyemak","kamus","kerana","dia","tidak","mengenali","perkataan","itu"]},
      {topic:"School", tokens:["Kumpulan","kami","melabelkan","setiap","cawan","supaya","tiada","sesiapa","yang","tertukar","cawan"]},
      {topic:"School", tokens:["Kami","merapatkan","meja-meja","sebelum","aktiviti","berkumpulan","bermula"]},
      {topic:"School", tokens:["Pustakawan","mengasingkan","atlas","yang","diminta","oleh","guru","kami"]},
      {topic:"School", tokens:["Amir","melukis","anak","panah","untuk","menunjukkan","arah","aliran","air"]},
      {topic:"School", tokens:["Maya","memilih","buku","yang","lebih","pendek","kerana","perpustakaan","akan","ditutup","tidak","lama","lagi"]},
      {topic:"School", tokens:["Murid-murid","bertepuk","tangan","apabila","boneka","muncul","dari","balik","langsir"]},
      {topic:"School", tokens:["Ravi","menulis","semula","posternya","supaya","tajuknya","dapat","dibaca","dari","jauh"]},
      {topic:"School", tokens:["Guru","menurunkan","bidai","supaya","semua","orang","dapat","melihat","skrin","dengan","jelas"]},
      {topic:"School", tokens:["Kami","menyemak","tarikh","pada","kalendar","sebelum","menghantar","kad","jemputan"]},
      {topic:"Family", tokens:["Ayah","membalut","cawan","dengan","surat","khabar","supaya","cawan","tidak","pecah"]},
      {topic:"Family", tokens:["Nenek","membuka","album","untuk","menunjukkan","rupa","kampungnya","kepada","kami"]},
      {topic:"Family", tokens:["Abang","memberikan","sarung","tangannya","kepada","saya","kerana","sarung","tangan","saya","masih","basah"]},
      {topic:"Family", tokens:["Kami","menelefon","sepupu","kami","selepas","semua","tetamu","pulang"]},
      {topic:"Family", tokens:["Ibu","menyimpan","kotak-kotak","kecil","itu","kerana","mahu","menyimpan","butang"]},
      {topic:"Family", tokens:["Kakak","memegang","lampu","suluh","sementara","saya","mencari","di","bawah","almari"]},
      {topic:"Family", tokens:["Pak","cik","membaiki","pagar","yang","longgar","ketika","ribut"]},
      {topic:"Family", tokens:["Bayi","itu","berhenti","menangis","apabila","datuk","mula","bersenandung"]},
      {topic:"Family", tokens:["Mak","cik","menulis","nama","kami","pada","bungkusan","supaya","kami","dapat","membezakan","bungkusan","itu"]},
      {topic:"Family", tokens:["Kami","menunggu","ibu","bapa","kami","sebelum","melintas","jalan","yang","sibuk"]},
      {topic:"Animals", tokens:["Anak","anjing","itu","menunggu","di","sisi","pintu","sehingga","tuannya","pulang"]},
      {topic:"Animals", tokens:["Cicak","itu","berlari","ke","belakang","almari","apabila","lampu","dinyalakan"]},
      {topic:"Animals", tokens:["Katak-katak","itu","menjadi","senyap","apabila","satu","bayang","melintasi","kolam"]},
      {topic:"Animals", tokens:["Burung","pucung","itu","berdiri","diam","sehingga","seekor","ikan","kecil","berenang","melintas"]},
      {topic:"Animals", tokens:["Anak-anak","itik","mengikut","induknya","melintasi","laluan","walaupun","laluan","itu","berlumpur"]},
      {topic:"Animals", tokens:["Seekor","semut","berpatah","balik","apabila","sampai","di","lopak","air"]},
      {topic:"Animals", tokens:["Kambing","itu","menghulurkan","kepalanya","melalui","pagar","untuk","memakan","daun","di","luar"]},
      {topic:"Animals", tokens:["Siput","itu","menarik","badannya","ke","dalam","cangkerang","apabila","daun","bergerak"]},
      {topic:"Animals", tokens:["Kucing","itu","memerhati","mainan","sehingga","mainan","itu","bergolek","ke","bawah","sofa"]},
      {topic:"Animals", tokens:["Kami","memerhati","dari","jauh","supaya","burung-burung","itu","tidak","terbang","menjauh"]},
      {topic:"Kitchen", tokens:["Tukang","roti","menetapkan","pemasa","supaya","dia","ingat","untuk","memeriksa","roti"]},
      {topic:"Kitchen", tokens:["Kami","menutup","buah-buahan","sebelum","lalat","sampai","ke","meja"]},
      {topic:"Kitchen", tokens:["Tukang","masak","menambah","air","kerana","sup","itu","terlalu","pekat"]},
      {topic:"Kitchen", tokens:["Amir","memegang","mangkuk","sementara","Maya","menuangkan","adunan","ke","dalamnya"]},
      {topic:"Kitchen", tokens:["Saya","meminjam","senduk","kerana","sudu","teh","terlalu","kecil"]},
      {topic:"Kitchen", tokens:["Nora","menunggu","roti","bakar","itu","sejuk","sebelum","menyapu","jem"]},
      {topic:"Kitchen", tokens:["Pisang","yang","kami","beli","semalam","sudah","masak"]},
      {topic:"Kitchen", tokens:["Kami","memotong","buah","sama","besar","supaya","setiap","orang","mendapat","bahagian","yang","sama"]},
      {topic:"Kitchen", tokens:["Periuk","nasi","elektrik","berbunyi","apabila","nasi","sudah","masak"]},
      {topic:"Kitchen", tokens:["Saya","menutup","bekas","makanan","supaya","buah","anggur","tidak","bergolek","keluar"]},
      {topic:"Nature", tokens:["Pemandu","menunjukkan","tempat","ketam","kecil","bersembunyi","ketika","air","surut"]},
      {topic:"Nature", tokens:["Paku","pakis","mula","layu","kerana","tanah","di","dalam","pasu","sudah","kering"]},
      {topic:"Nature", tokens:["Kami","mengikut","laluan","itu","sehingga","terdengar","bunyi","air","terjun"]},
      {topic:"Nature", tokens:["Kanak-kanak","memasang","penghadang","angin","sebelum","menanam","anak","pokok","itu"]},
      {topic:"Nature", tokens:["Lopak","air","bertahan","lebih","lama","di","kawasan","yang","dinaungi","pokok"]},
      {topic:"Nature", tokens:["Sebatang","dahan","jatuh","melintang","di","laluan","selepas","angin","bertiup","kencang"]},
      {topic:"Nature", tokens:["Kami","berdiri","di","bawah","tempat","berteduh","sementara","hujan","semakin","lebat"]},
      {topic:"Nature", tokens:["Tukang","kebun","mengikat","pokok","menjalar","dengan","longgar","supaya","batangnya","dapat","membesar"]},
      {topic:"Nature", tokens:["Kelas","itu","menadah","air","hujan","untuk","menyiram","taman","sekolah"]},
      {topic:"Nature", tokens:["Angin","semakin","reda","selepas","awan","gelap","berarak","pergi"]},
      {topic:"Transport", tokens:["Teksi","berhenti","kerana","sebuah","keluarga","sedang","melintas","jalan"]},
      {topic:"Transport", tokens:["Penunggang","basikal","itu","memperlahankan","basikalnya","ketika","menghampiri","selekoh","tajam"]},
      {topic:"Transport", tokens:["Kami","sempat","menaiki","kereta","api","sebelum","pintunya","ditutup"]},
      {topic:"Transport", tokens:["Feri","menunggu","di","jeti","sehingga","sungai","menjadi","lebih","tenang"]},
      {topic:"Transport", tokens:["Amir","meminta","panduan","arah","kerana","dia","belum","pernah","ke","stesen","itu"]},
      {topic:"Transport", tokens:["Pemandu","menyalakan","lampu","hadapan","apabila","kabus","semakin","tebal"]},
      {topic:"Transport", tokens:["Trem","melepasi","pasar","ketika","kami","menunggu","di","lintasan"]},
      {topic:"Transport", tokens:["Nora","menyemak","nombor","bas","sebelum","menaikinya"]},
      {topic:"Transport", tokens:["Perahu","mainan","hanyut","apabila","talinya","terlepas"]},
      {topic:"Transport", tokens:["Bas","melalui","laluan","yang","lebih","jauh","kerana","pekerja","sedang","membaiki","jambatan"]},
      {topic:"Sports", tokens:["Ravi","menghantar","bola","kerana","rakan","sepasukannya","mempunyai","peluang","yang","lebih","baik","untuk","menjaringkan","gol"]},
      {topic:"Sports", tokens:["Para","pemain","menunggu","di","dalam","bangunan","sehingga","guruh","berhenti"]},
      {topic:"Sports", tokens:["Maya","memakai","stoking","kering","sebelum","perlumbaan","seterusnya","bermula"]},
      {topic:"Sports", tokens:["Kami","mengecat","satu","garisan","supaya","setiap","pasukan","tahu","tempat","untuk","berdiri"]},
      {topic:"Sports", tokens:["Para","pelari","mengecilkan","langkah","kerana","trek","licin"]},
      {topic:"Sports", tokens:["Perenang","berehat","di","tepi","kolam","selepas","menamatkan","sepuluh","pusingan"]},
      {topic:"Sports", tokens:["Jurulatih","meniup","wisel","apabila","para","pemain","melepasi","garisan"]},
      {topic:"Sports", tokens:["Kami","terus","bermain","walaupun","pasukan","lawan","menjaringkan","gol","terlebih","dahulu"]},
      {topic:"Sports", tokens:["Bola","bergolek","melepasi","pagar","sebelum","sempat","ditangkap"]},
      {topic:"Sports", tokens:["Amir","berlatih","membuat","servis","sehingga","dia","dapat","menghantar","bola","ke","garisan","belakang"]},
      {topic:"Art", tokens:["Aina","mencampurkan","cat","sehingga","warnanya","menyerupai","warna","langit"]},
      {topic:"Art", tokens:["Kami","menggunakan","kadbod","tebal","supaya","boneka","dapat","berdiri"]},
      {topic:"Art", tokens:["Pemuzik","bermain","dengan","perlahan","ketika","kanak-kanak","naik","ke","pentas"]},
      {topic:"Art", tokens:["Nora","membiarkan","gam","kering","sebelum","melekatkan","reben","pada","modelnya"]},
      {topic:"Art", tokens:["Pemain","dram","berhenti","seketika","supaya","kami","dapat","mendengar","bunyi","seruling","dengan","jelas"]},
      {topic:"Art", tokens:["Saya","memegang","bingkai","supaya","tidak","bergerak","sementara","Maya","memasukkan","gambar"]},
      {topic:"Art", tokens:["Pembuat","tembikar","membasahkan","tangannya","supaya","tanah","liat","tidak","melekat"]},
      {topic:"Art", tokens:["Kami","memanjangkan","naga","itu","dengan","menambah","dua","helai","kertas"]},
      {topic:"Art", tokens:["Penonton","ketawa","apabila","boneka","itu","memakai","topinya","secara","terbalik"]},
      {topic:"Art", tokens:["Kumpulan","muzik","itu","berlatih","semula","kerana","beberapa","pemain","terlepas","rentak","pertama"]},
      {topic:"Space", tokens:["Kami","menggunakan","lampu","dan","bola","untuk","membuat","model","gerhana","matahari"]},
      {topic:"Space", tokens:["Kelas","itu","merekodkan","rupa","bulan","pada","tiga","malam","yang","berbeza"]},
      {topic:"Space", tokens:["Maya","memadamkan","lampu","anjung","supaya","dia","dapat","melihat","lebih","banyak","bintang"]}
    ]
  },
  zh:{
    1:[
      {topic:"Family", tokens:["我","爱","我的","家人"]},
      {topic:"Family", tokens:["我的","家人","很","快乐"]},
      {topic:"Family", tokens:["我","有","一个","哥哥"]},
      {topic:"Family", tokens:["妈妈","很","善良"]},
      {topic:"School", tokens:["我","今天","去","学校"]},
      {topic:"School", tokens:["学校","八点","开始"]},
      {topic:"School", tokens:["我","喜欢","我的","学校"]},
      {topic:"School", tokens:["我的","学校","很","大"]},
      {topic:"Friends", tokens:["她","是","我的","朋友"]},
      {topic:"Friends", tokens:["我的","朋友们","很","好"]},
      {topic:"Friends", tokens:["我","和","朋友","一起玩"]},
      {topic:"Friends", tokens:["他","是","好","朋友"]},
      {topic:"Animals", tokens:["这只","猫","很","可爱"]},
      {topic:"Animals", tokens:["我","有","一只","狗"]},
      {topic:"Animals", tokens:["小鸟","会","飞"]},
      {topic:"Animals", tokens:["鱼","会","游泳"]},
      {topic:"Food", tokens:["我","喜欢","吃","炒饭"]},
      {topic:"Food", tokens:["我","每天","吃","面包"]},
      {topic:"Food", tokens:["她","喜欢","甜","芒果"]},
      {topic:"Food", tokens:["我们","每天","喝","牛奶"]},
      {topic:"Weather", tokens:["今天","天气","很","热"]},
      {topic:"Weather", tokens:["今天","在","下雨"]},
      {topic:"Weather", tokens:["风","很","大"]},
      {topic:"Weather", tokens:["今天","很","冷"]},
      {topic:"Colours", tokens:["我的","书包","是","蓝色的"]},
      {topic:"Colours", tokens:["她的","裙子","是","粉红色的"]},
      {topic:"Colours", tokens:["太阳","是","黄色的"]},
      {topic:"Colours", tokens:["我的","鞋子","是","白色的"]},
      {topic:"Numbers", tokens:["我","有","两支","笔"]},
      {topic:"Numbers", tokens:["她","有","三本","书"]},
      {topic:"Numbers", tokens:["我","看见","五只","鸟"]},
      {topic:"Numbers", tokens:["我们","有","四张","椅子"]},
      {topic:"Daily routines", tokens:["我","每天","都","刷牙"]},
      {topic:"Daily routines", tokens:["我","早早","起床"]},
      {topic:"Daily routines", tokens:["我","吃","我的","早餐"]},
      {topic:"Daily routines", tokens:["我","晚上","睡觉"]},
      {topic:"Nature", tokens:["天空","是","蓝色的"]},
      {topic:"Nature", tokens:["太阳","很","明亮"]},
      {topic:"Nature", tokens:["我","喜欢","绿树"]},
      {topic:"Nature", tokens:["月亮","是","圆的"]},
      {topic:"Sports", tokens:["我","喜欢","踢","足球"]},
      {topic:"Sports", tokens:["他","也","喜欢","游泳"]},
      {topic:"Sports", tokens:["她","跑得","很","快"]},
      {topic:"Hobbies", tokens:["我","喜欢","看书"]},
      {topic:"Hobbies", tokens:["我","喜欢","画画"]},
      {topic:"Hobbies", tokens:["她","喜欢","唱歌"]},
      {topic:"Classroom", tokens:["我们的","老师","很","好"]},
      {topic:"Classroom", tokens:["我","坐在","窗边"]},
      {topic:"Health", tokens:["我","洗","我的","手"]},
      {topic:"Community", tokens:["我","帮助","邻居"]},
      {topic:"Body", tokens:["我","有","两只","眼睛"]},
      {topic:"Body", tokens:["我的","手","很","干净"]},
      {topic:"Clothes", tokens:["我","穿","红色","衣服"]},
      {topic:"Clothes", tokens:["她的","裙子","很","漂亮"]},
      {topic:"Emotions", tokens:["我","感到","很","开心"]},
      {topic:"Emotions", tokens:["她","看起来","有点","累"]},
      {topic:"Places", tokens:["我们","住在","公园","附近"]},
      {topic:"Transport", tokens:["我","骑","我的","脚踏车"]},
      {topic:"Music", tokens:["我","喜欢","轻柔的","音乐"]},
      {topic:"Kindness", tokens:["我","帮助","我的","朋友"]},
      {topic:"Toys", tokens:["我","有","一个","新","玩具"]},
      {topic:"Pets", tokens:["我的","宠物","鱼","很","小"]},
      {topic:"Weekend", tokens:["我们","周末","一起","玩","游戏"]},
      {topic:"Art", tokens:["我","画","一个","大","太阳"]},
      {topic:"Reading", tokens:["我","每晚","看","书"]},
      {topic:"Cooking", tokens:["妈妈","煮","好吃的","饭"]},
      {topic:"Safety", tokens:["我","小心","过","马路"]},
      {topic:"Seasons", tokens:["今天","很","热"]},
      {topic:"Technology", tokens:["我","在","电视","看","卡通"]},
      {topic:"School Subjects", tokens:["我","喜欢","我的","美术课"]},
      {topic:"Occupations", tokens:["我的","爸爸","是","医生"]},
      {topic:"Occupations", tokens:["老师","很","善良"]},
      {topic:"Shopping", tokens:["我们","去","了","市场"]},
      {topic:"Shopping", tokens:["我","买","了","新","书包"]},
      {topic:"Birthday", tokens:["今天","是","我的","生日"]},
      {topic:"Birthday", tokens:["我","收到","一份","好","礼物"]},
      {topic:"Festivals", tokens:["我们","每年","一起","庆祝"]},
      {topic:"Farm", tokens:["农夫","喂","他的","牛"]},
      {topic:"Insects", tokens:["蚂蚁","很","小"]},
      {topic:"Space", tokens:["月亮","很","明亮"]},
      {topic:"Beach", tokens:["我们","在","海里","游泳"]},
      {topic:"Library", tokens:["我","在","图书馆","安静地","看书"]},
      {topic:"Exercise", tokens:["我","每天","早上","运动"]},
      {topic:"Chores", tokens:["我","每天","扫地"]},
      {topic:"Recycling", tokens:["我们","回收","旧","纸箱"]},
      {topic:"Neighbourhood", tokens:["我的","邻居","很","友善"]},
      {topic:"Gratitude", tokens:["我","感谢","我的","老师"]},
      {topic:"Rain", tokens:["雨","轻轻地","下"]},
      {topic:"Camping", tokens:["我们","一起","搭","帐篷"]},
      {topic:"Directions", tokens:["在","转角","处","左转"]},
      {topic:"Zoo", tokens:["我们","参观","了","动物园"]},
      {topic:"Garden", tokens:["我的","花园","有","花"]},
      {topic:"Hospital", tokens:["护士","很","温柔"]},
      {topic:"Post Office", tokens:["我","今天","寄","了","信"]},
      {topic:"Fire Safety", tokens:["我们","练习","消防","演习"]},
      {topic:"Traffic", tokens:["我们","等","绿灯"]},
      {topic:"Manners", tokens:["我","总是","说","请"]},
      {topic:"Teamwork", tokens:["我们","一起","合作","得好"]},
      {topic:"Honesty", tokens:["我","总是","说","实话"]},
      {topic:"Bicycle", tokens:["我","总是","戴","头盔"]},
      {topic:"Airport", tokens:["我们","在","机场","等待"]},
      {topic:"Restaurant", tokens:["我们","在","餐厅","吃","晚餐"]},
      {topic:"Museum", tokens:["我们","参观","了","古老的","博物馆"]},
      {topic:"Doctor", tokens:["医生","检查","我的","健康"]},
      {topic:"Swimming", tokens:["我","很","会","游泳"]},
      {topic:"Market", tokens:["妈妈","在","市场","买","蔬菜"]},
      {topic:"Rainbow", tokens:["我","看见","美丽的","彩虹"]},
      {topic:"Robot", tokens:["哥哥","做","了","一个","机器人"]},
      {topic:"Charity", tokens:["我们","捐","玩具","做","慈善"]},
      {topic:"Respect", tokens:["我","一直","尊敬","老师"]},
      {topic:"Bakery", tokens:["我","闻到","新鲜","面包"]},
      {topic:"Cinema", tokens:["我们","看","了","电影"]},
      {topic:"Park", tokens:["我们","在","公园","玩"]},
      {topic:"River", tokens:["河水","缓缓","流动"]},
      {topic:"Volunteer", tokens:["我","每个","周末","当","义工"]},
      {topic:"Patience", tokens:["我","耐心","地","排队"]},
      {topic:"Courage", tokens:["那个","男孩","很","勇敢"]},
      {topic:"Creativity", tokens:["我","喜欢","创意","艺术"]},
      {topic:"Kite", tokens:["我","在","户外","放","风筝"]},
      {topic:"Puzzle", tokens:["我","解开","了","难题"]},
      {topic:"Dentist", tokens:["我","每天","刷牙"]},
      {topic:"Fishing", tokens:["爸爸","钓到","一条","大鱼"]},
      {topic:"Kitchen", tokens:["妈妈","在","煮","热汤"]},
      {topic:"Picnic", tokens:["我们","坐","在","草地上"]},
      {topic:"Postman", tokens:["邮差","每天","送","信"]},
      {topic:"Photography", tokens:["他","拍","了","美丽的","照片"]},
      {topic:"Mountain", tokens:["我们","爬","上","高山"]},
      {topic:"Island", tokens:["小岛","有","白色的","沙滩"]},
      {topic:"Umbrella", tokens:["我","今天","带","雨伞"]},
      {topic:"Storm", tokens:["暴风雨","很","大"]},
      {topic:"Sports Day", tokens:["运动会","很","好玩"]},
      {topic:"Barber", tokens:["我","剪","了","头发"]},
      {topic:"Bus", tokens:["我们","坐","校车"]},
      {topic:"Moon", tokens:["今晚","月亮","很","圆"]},
      {topic:"Lantern", tokens:["我","提","着","红灯笼"]},
      {topic:"Playground", tokens:["我","玩","秋千"]},
      {topic:"Bedtime", tokens:["我","早早","睡觉"]},
      {topic:"Homework", tokens:["我","做","功课"]},
      {topic:"Ocean", tokens:["大海","很","蓝"]},
      {topic:"Dance", tokens:["她","喜欢","跳舞"]},
      // New sentence practice; translated rows keep their shared index.
      {topic:"Family", tokens:["我","叔叔","修理","钟表"]},
      {topic:"School", tokens:["铃声","在","中午","响起"], altTokens:[["在","中午","铃声","响起"]]},
      {topic:"School", tokens:["玛雅","把","自己的","铅笔","削尖"]},
      {topic:"School", tokens:["学生们","在","门口","安静地","排队"], altTokens:[["学生们","安静地","在","门口","排队"]]},
      {topic:"Friends", tokens:["拉维","把","他的","尺子","借给","我"]},
      {topic:"Animals", tokens:["一只","水獭","捉到","一条","鱼"]},
      {topic:"Animals", tokens:["犀鸟","有","一张","大嘴"]},
      {topic:"Animals", tokens:["那只","鹅","跟着","它的","小鹅"]},
      {topic:"Food", tokens:["这些","豆芽","吃起来","很新鲜"]},
      {topic:"Food", tokens:["厨师","把","一个","芒果","切成","薄片"]},
      {topic:"Food", tokens:["奶奶","剥开","一个","柚子"]},
      {topic:"Weather", tokens:["清晨的","露水","布满","草地"]},
      {topic:"Weather", tokens:["一阵","微风","吹动","窗帘"]},
      {topic:"Colours", tokens:["那只","蓝色的","风筝","有","一条","尾巴"]},
      {topic:"Numbers", tokens:["三枚","贝壳","留在","沙滩上"]},
      {topic:"Numbers", tokens:["我的","篮子","装着","六个","柠檬"]},
      {topic:"Daily routines", tokens:["我","把","自己的","毯子","折得","很整齐"]},
      {topic:"Daily routines", tokens:["我","姐姐","把","水壶","装满","水"]},
      {topic:"Nature", tokens:["蕨类植物","长在","一块","石头","旁边"]},
      {topic:"Nature", tokens:["花瓣","掉进","池塘","里"]},
      {topic:"Sports", tokens:["艾娜","轻松地","接住","那个","球"]},
      {topic:"Transport", tokens:["有轨电车","停在","图书馆","附近"]},
      {topic:"Transport", tokens:["那艘","白色的","帆船","驶过","码头"]},
      {topic:"Kitchen", tokens:["一把","汤勺","挂在","炉灶","旁边"]},
      {topic:"Household Items", tokens:["我","在","门垫","上","擦","鞋"]},
      {topic:"Musical Instruments", tokens:["她","轻轻地","吹奏","口琴"]},
      {topic:"Nature", tokens:["一只","萤火虫","停在","叶子","上"]},
      // Extended practice; translations share the same position in every language.
      {topic:"School", tokens:["我们班","种下了","一颗","豆子"]},
      {topic:"School", tokens:["老师","打开了","两扇","窗户"]},
      {topic:"School", tokens:["诺拉","把","书包","挂在","挂钩上"]},
      {topic:"School", tokens:["我","借了","一本","关于","鸟类的书"]},
      {topic:"School", tokens:["我们","画了","一张","学校的","地图"]},
      {topic:"School", tokens:["图书管理员","在","我的","卡片上","盖章"]},
      {topic:"School", tokens:["阿米尔","下课后","擦了","白板"]},
      {topic:"School", tokens:["全班","唱了","一首","欢迎歌"]},
      {topic:"School", tokens:["我们的","老师","数了数","空着的","椅子"]},
      {topic:"School", tokens:["这本","地图册","展示了","一张","世界地图"]},
      {topic:"Family", tokens:["我","阿姨","织着","一条","蓝色的","围巾"]},
      {topic:"Family", tokens:["爸爸","修好了","我","弄坏的","雨伞"]},
      {topic:"Family", tokens:["奶奶","在","睡前","给","我们","讲故事"]},
      {topic:"Family", tokens:["我的","表亲","送给","我","一张","明信片"]},
      {topic:"Family", tokens:["我们","每逢","星期天","都","给","爷爷","打电话"]},
      {topic:"Family", tokens:["我","哥哥","弄丢了","他的","左手","手套"]},
      {topic:"Family", tokens:["妈妈","把","照片","放在","相册里"]},
      {topic:"Family", tokens:["我","叔叔","在","花盆里","种","辣椒"]},
      {topic:"Family", tokens:["我们","度假时","合住","一间","房"]},
      {topic:"Family", tokens:["我","姐姐","给","我","选了","一本","故事书"]},
      {topic:"Animals", tokens:["一只","犀鸟","停在","树枝上"]},
      {topic:"Animals", tokens:["那只","小狗","追着","自己","的","尾巴"]},
      {topic:"Animals", tokens:["一只","鸭子","抖了抖","湿漉漉的","羽毛"]},
      {topic:"Animals", tokens:["蜗牛","爬到","一片","叶子","下面"]},
      {topic:"Animals", tokens:["一只","壁虎","躲在","时钟","后面"]},
      {topic:"Animals", tokens:["那只","兔子","啃着","一根","胡萝卜"]},
      {topic:"Animals", tokens:["一只","麻雀","落在","篱笆上"]},
      {topic:"Animals", tokens:["那只","蝙蝠","倒挂在","一根","树枝上"]},
      {topic:"Animals", tokens:["那群","蚂蚁","搬着","一小块","面包屑"]},
      {topic:"Animals", tokens:["那只","螃蟹","爬过","了","沙地"]},
      {topic:"Food", tokens:["我们","把","一个","熟透的","西瓜","切成","片"]},
      {topic:"Food", tokens:["玛雅","把","果酱","涂在","自己的","烤面包上"]},
      {topic:"Food", tokens:["爸爸","蒸了","这些","番薯"]},
      {topic:"Food", tokens:["牛奶","洒到","了","托盘上"]},
      {topic:"Food", tokens:["我们","分享","了一碗","汤"]},
      {topic:"Food", tokens:["厨师","清洗了","那些","生菜","叶子"]},
      {topic:"Food", tokens:["这杯","柠檬水","喝起来","有点","酸"]},
      {topic:"Food", tokens:["我","把","葡萄","放进","自己的","饭盒"]},
      {topic:"Food", tokens:["面包师","把","面粉","和","水","混合"]},
      {topic:"Food", tokens:["孩子们","剥了","两颗","煮熟的","鸡蛋"]},
      {topic:"Home", tokens:["那个","旧时钟","需要","换","新电池"]},
      {topic:"Home", tokens:["扫帚","立在","那个","柜子","旁边"]},
      {topic:"Home", tokens:["我们","把","湿毛巾","放到","外面"]},
      {topic:"Home", tokens:["我","把","纸","折成了","一艘","小船"]},
      {topic:"Home", tokens:["毯子","从","床上","滑落了"]},
      {topic:"Home", tokens:["门铃","在","晚餐时","响了"]},
      {topic:"Home", tokens:["袜子","放在","那个","抽屉","里面"]},
      {topic:"Home", tokens:["拉维","拧紧了","一颗","松动的","螺丝"]},
      {topic:"Home", tokens:["这个","柜门","怎么","也","关不上"]},
      {topic:"Home", tokens:["我们","关掉了","走廊上的","灯"]},
      {topic:"Nature", tokens:["河流","绕过了","这座","山丘"]},
      {topic:"Nature", tokens:["我们","找到","一块","光滑的","灰色石头"]},
      {topic:"Nature", tokens:["那根","老树枝","被","风","吹断了"]},
      {topic:"Nature", tokens:["雨滴","挂在","那张","蜘蛛网上"]},
      {topic:"Nature", tokens:["雨后","花园里","有","清新的","气味"]},
      {topic:"Nature", tokens:["影子","伸长","横过","那条","小路"]},
      {topic:"Nature", tokens:["一朵","小蘑菇","长在","木头","旁边"]},
      {topic:"Nature", tokens:["小溪","从","那座","桥下","流过"]},
      {topic:"Nature", tokens:["我们","为","这次","项目","收集","干树叶"]},
      {topic:"Nature", tokens:["蜜蜂","在","黄色的","花朵","上方","盘旋"]},
      {topic:"Transport", tokens:["巴士","停在","我们","大门的","外面"]},
      {topic:"Transport", tokens:["渡轮","载着","脚踏车","过","这条河"]},
      {topic:"Transport", tokens:["这条","小路","通向","车站"]},
      {topic:"Transport", tokens:["司机","看了看","两边的","后视镜"]},
      {topic:"Transport", tokens:["火车","到达了","第三号","站台"]},
      {topic:"Transport", tokens:["我们","在","有遮阳棚的","巴士站","等车"]},
      {topic:"Transport", tokens:["诺拉","把","自己的","安全带","系好"]},
      {topic:"Transport", tokens:["出租车","在","路口的","转角","转弯"]},
      {topic:"Transport", tokens:["骑车人","正在","修补","漏气的","轮胎"]},
      {topic:"Transport", tokens:["一辆","小货车","载着","那些","箱子"]},
      {topic:"Sports", tokens:["那名","跑步选手","系好了","自己的","鞋带"]},
      {topic:"Sports", tokens:["玛雅","把","球","传给","拉维"]},
      {topic:"Sports", tokens:["球员们","在","比赛前","做","伸展运动"]},
      {topic:"Sports", tokens:["艾娜","跳过了","脚下","那条","跳绳"]},
      {topic:"Sports", tokens:["教练","吹了","两声","自己的","哨子"]},
      {topic:"Sports", tokens:["我们","轮流","守在","球门前"]},
      {topic:"Sports", tokens:["我们","队员","穿着","带号码的","球衣"]},
      {topic:"Sports", tokens:["那个","球","撞上了","木篱笆"]},
      {topic:"Sports", tokens:["我","带着","自己的","球拍","去训练"]},
      {topic:"Sports", tokens:["游泳选手","碰到了","泳池","的","池壁"]},
      {topic:"Art", tokens:["红色的","颜料","弄脏了","我的","围裙"]},
      {topic:"Art", tokens:["我","把","黏土","捏成","一个","碗"]},
      {topic:"Art", tokens:["她","用","硬纸板","剪出","一颗","星星"]}
    ],
    2:[
      {topic:"Family", tokens:["我的","家人","和","我","住在一起","很","开心"]},
      {topic:"Family", tokens:["我","常常","帮","妈妈","做饭"]},
      {topic:"Family", tokens:["爷爷奶奶","每个星期","来看","我们"]},
      {topic:"Family", tokens:["我的","小妹妹","喜欢","和","我","一起玩"]},
      {topic:"School", tokens:["我","每天早上","和","朋友们","一起","去","学校"]},
      {topic:"School", tokens:["老师","今天","教","我们","新的","科学课"]},
      {topic:"School", tokens:["我","在晚饭前","做完","功课"]},
      {topic:"School", tokens:["我们班","有","二十个","学生"]},
      {topic:"Friends", tokens:["我","最好的","朋友","常常","帮","我","做功课"]},
      {topic:"Friends", tokens:["我们","互相","分享","玩具","和","书本"],altTokens:[["我们","互相","分享","书本","和","玩具"]]},
      {topic:"Friends", tokens:["我","和","朋友们","喜欢","一起","玩耍"]},
      {topic:"Friends", tokens:["她","邀请","所有","朋友","来参加","生日会"]},
      {topic:"Animals", tokens:["小兔子","正在","花园里","跳来跳去"]},
      {topic:"Animals", tokens:["我的","狗","每天","在公园里","开心地","跑"]},
      {topic:"Animals", tokens:["猴子们","很快地","爬上","高高的","树"]},
      {topic:"Animals", tokens:["一只","蝴蝶","轻轻地","停在","粉红色的","花上"]},
      {topic:"Food", tokens:["妈妈","今晚","煮了","美味的","面条"]},
      {topic:"Food", tokens:["我们","午餐","吃了","新鲜的","水果","和","蔬菜"],altTokens:[["我们","午餐","吃了","新鲜的","蔬菜","和","水果"]]},
      {topic:"Food", tokens:["爸爸","星期天","会","烤鱼"]},
      {topic:"Food", tokens:["昨天下午","我","帮","奶奶","烤饼干"]},
      {topic:"Weather", tokens:["外面","正在","下","大雨"]},
      {topic:"Weather", tokens:["大风","把","树叶","都","吹走了"]},
      {topic:"Weather", tokens:["因为","早上","很冷","我们","穿了","外套"]},
      {topic:"Weather", tokens:["炎热的","太阳","让","大家","都","想","喝冷饮"]},
      {topic:"Colours", tokens:["美丽的","彩虹","有","七种","颜色"]},
      {topic:"Colours", tokens:["她","把","卧室的","墙壁","漆成","淡绿色"]},
      {topic:"Colours", tokens:["我的","新","鞋子","是","鲜红色","和","白色的"],altTokens:[["我的","新","鞋子","是","白色","和","鲜红色的"]]},
      {topic:"Colours", tokens:["画家","把","蓝色","和","黄色","混合成","绿色"],altTokens:[["画家","把","黄色","和","蓝色","混合成","绿色"]]},
      {topic:"Numbers", tokens:["我","数了","篮子里的","十个","红苹果"]},
      {topic:"Numbers", tokens:["我们班","今年","有","二十五个","学生"]},
      {topic:"Numbers", tokens:["她","在海边","捡了","十五个","贝壳"]},
      {topic:"Numbers", tokens:["餐桌","周围","有","六把","椅子"]},
      {topic:"Daily routines", tokens:["我","每天早上","起床","后","刷牙"]},
      {topic:"Daily routines", tokens:["我","睡觉前","收拾好","书包"]},
      {topic:"Daily routines", tokens:["哥哥","每天傍晚","给植物","浇水"]},
      {topic:"Daily routines", tokens:["我们","一家人","每天","一起","吃早餐"]},
      {topic:"Nature", tokens:["高高的","树","长在","河边"]},
      {topic:"Nature", tokens:["五颜六色的","花","在校园里","美丽地","盛开"]},
      {topic:"Nature", tokens:["小鸟","在树上","高高地","筑巢"]},
      {topic:"Nature", tokens:["清晨","新鲜的","空气","充满了","森林"]},
      {topic:"Sports", tokens:["放学后","我","和","同学","打篮球"]},
      {topic:"Sports", tokens:["她","每天","练习","成为","一个","跑得快的","人"]},
      {topic:"Sports", tokens:["我们的","球队","上星期六","赢了","足球赛"]},
      {topic:"Sports", tokens:["他","每个周末","和","爸爸","一起","练习","羽毛球"]},
      {topic:"Hobbies", tokens:["我","喜欢","在空闲时间","画画"]},
      {topic:"Hobbies", tokens:["她","收集","来自","世界各地的","邮票"]},
      {topic:"Hobbies", tokens:["哥哥","喜欢","用积木","搭建","模型"]},
      {topic:"Classroom", tokens:["我们","教室的","墙上","贴满了","彩色的","画"]},
      {topic:"Health", tokens:["我","每次","吃饭前","都","洗手"]},
      {topic:"Community", tokens:["邻居们","在困难时","互相","帮助"]},
      {topic:"Body", tokens:["我","每天早上","洗","手","和","脸"], altTokens:[["我","每天早上","洗","脸","和","手"]]},
      {topic:"Clothes", tokens:["我","每天","穿","校鞋","和","袜子","上学"], altTokens:[["我","每天","穿","袜子","和","校鞋","上学"]]},
      {topic:"Emotions", tokens:["假期","的时候","我","感到","平静","和","开心"], altTokens:[["假期","的时候","我","感到","开心","和","平静"]]},
      {topic:"Places", tokens:["我们","每个月","参观","博物馆","和","图书馆"], altTokens:[["我们","每个月","参观","图书馆","和","博物馆"]]},
      {topic:"Transport", tokens:["我","每天傍晚","骑","脚踏车","去","公园"]},
      {topic:"Music", tokens:["我","每天","放学后","喜欢","听","音乐"]},
      {topic:"Kindness", tokens:["我","常常","帮助","朋友","和","同学"], altTokens:[["我","常常","帮助","同学","和","朋友"]]},
      {topic:"Environment", tokens:["我们","应该","保持","学校","和","家里","干净"], altTokens:[["我们","应该","保持","家里","和","学校","干净"]]},
      {topic:"Health", tokens:["我","为了","健康","吃","水果","和","蔬菜"], altTokens:[["我","为了","健康","吃","蔬菜","和","水果"]]},
      {topic:"Time", tokens:["我","每天","在","晚饭前","做完","功课"]},
      {topic:"Toys", tokens:["我","把","玩具","和","书本","放在","架子上"], altTokens:[["我","把","书本","和","玩具","放在","架子上"]]},
      {topic:"Pets", tokens:["我","每天","都","喂","我的","宠物","鱼"]},
      {topic:"Weekend", tokens:["我","的","家人","每个","周末","都","去","野餐"]},
      {topic:"Art", tokens:["我","在","美术课","画","色彩鲜艳的","图画"]},
      {topic:"Reading", tokens:["我","从","学校","图书馆","借","故事书"]},
      {topic:"Cooking", tokens:["妈妈","煮","好吃的","咖喱","和","饭"], altTokens:[["妈妈","煮","好吃的","饭","和","咖喱"]]},
      {topic:"Safety", tokens:["我们","过","马路","时","必须","小心","和","慢慢地"], altTokens:[["我们","过","马路","时","必须","慢慢地","和","小心"]]},
      {topic:"Seasons", tokens:["这个","星期","天气","又","热","又","晴朗"], altTokens:[["这个","星期","天气","又","晴朗","又","热"]]},
      {topic:"Technology", tokens:["我","周末","喜欢","看","卡通","和","玩","游戏"], altTokens:[["我","周末","喜欢","玩","游戏","和","看","卡通"]]},
      {topic:"School Subjects", tokens:["我","喜欢","学校的","美术课","和","音乐课"], altTokens:[["我","喜欢","学校的","音乐课","和","美术课"]]},
      {topic:"Occupations", tokens:["我的","爸爸","在","城里","当","医生"]},
      {topic:"Occupations", tokens:["善良的","老师","帮助","我们","学习","新","知识"]},
      {topic:"Shopping", tokens:["我们","在","市场","买","水果","和","蔬菜"], altTokens:[["我们","在","市场","买","蔬菜","和","水果"]]},
      {topic:"Shopping", tokens:["我","存钱","买","一双","新","鞋子"]},
      {topic:"Birthday", tokens:["我的","朋友们","在","我","生日","那天","唱歌"]},
      {topic:"Birthday", tokens:["我们","在","派对","上","吃","蛋糕","和","冰淇淋"], altTokens:[["我们","在","派对","上","吃","冰淇淋","和","蛋糕"]]},
      {topic:"Festivals", tokens:["我的","家人","开心","地","庆祝","节日"]},
      {topic:"Farm", tokens:["农夫","很","早","起床","喂","他的","动物"]},
      {topic:"Insects", tokens:["蜜蜂","和","蝴蝶","在","彩色的","花朵","周围","飞舞"], altTokens:[["蝴蝶","和","蜜蜂","在","彩色的","花朵","周围","飞舞"]]},
      {topic:"Space", tokens:["星星","和","月亮","在","夜晚","闪闪发光"], altTokens:[["月亮","和","星星","在","夜晚","闪闪发光"]]},
      {topic:"Beach", tokens:["我们","捡","贝壳","还","堆","了","沙堡"]},
      {topic:"Library", tokens:["我","从","图书馆","借","故事书","和","漫画"], altTokens:[["我","从","图书馆","借","漫画","和","故事书"]]},
      {topic:"Exercise", tokens:["我","每天","早上","伸展","身体","和","运动"]},
      {topic:"Chores", tokens:["我","扫地","还","洗","碗碟"], altTokens:[["我","洗","碗碟","还","扫地"]]},
      {topic:"Recycling", tokens:["我们","回收","纸张","和","塑料","来","保护","地球"], altTokens:[["我们","回收","塑料","和","纸张","来","保护","地球"]]},
      {topic:"Neighbourhood", tokens:["我的","邻居","很","友善","总是","乐意","帮忙"]},
      {topic:"Gratitude", tokens:["我","总是","感谢","我的","父母","和","老师"]},
      {topic:"Rain", tokens:["雨","下","得","很大","风","也","刮","得","很","猛"]},
      {topic:"Camping", tokens:["我们","搭","帐篷","还","在","户外","煮","晚餐"]},
      {topic:"Directions", tokens:["直走","然后","在","红绿灯","处","右转"]},
      {topic:"Zoo", tokens:["我们","在","动物园","看到","大象","和","老虎"], altTokens:[["我们","在","动物园","看到","老虎","和","大象"]]},
      {topic:"Garden", tokens:["妈妈","在","花园","种","花","和","蔬菜"], altTokens:[["妈妈","在","花园","种","蔬菜","和","花"]]},
      {topic:"Hospital", tokens:["善良的","护士","细心","照顾","病人"]},
      {topic:"Post Office", tokens:["我","买","了","邮票","还","寄","了","信"]},
      {topic:"Fire Safety", tokens:["我们","练习","消防","演习","以","保持","安全"]},
      {topic:"Traffic", tokens:["我们","过","马路","前","必须","停下","看看"]},
      {topic:"Manners", tokens:["我","总是","有","礼貌","地","说","请","和","谢谢"]},
      {topic:"Teamwork", tokens:["我们","一起","合作","还","互相","友善","帮助"]},
      {topic:"Honesty", tokens:["即使","很","难","我","也","总是","说","实话"]},
      {topic:"Bicycle", tokens:["我","戴","头盔","还","安全地","骑","脚踏车"]},
      {topic:"Airport", tokens:["我们","在","机场","等待","我们的","班机"]},
      {topic:"Restaurant", tokens:["我的","家人","在","餐厅","享用","了","一餐"]},
      {topic:"Museum", tokens:["我们","在","博物馆","学习","历史"]},
      {topic:"Doctor", tokens:["医生","检查","了","我的","身高","和","体重"], altTokens:[["医生","检查","了","我的","体重","和","身高"]]},
      {topic:"Swimming", tokens:["我","每个","周末","在","泳池","练习","游泳"]},
      {topic:"Market", tokens:["妈妈","在","市场","买","新鲜的","蔬菜","和","水果"], altTokens:[["妈妈","在","市场","买","新鲜的","水果","和","蔬菜"]]},
      {topic:"Rainbow", tokens:["雨","停","以后","我们","看见","美丽的","彩虹"]},
      {topic:"Robot", tokens:["哥哥","用","旧","纸箱","做","了","一个","机器人"]},
      {topic:"Charity", tokens:["我们","捐","玩具","和","旧","衣服","做","慈善"], altTokens:[["我们","捐","旧","衣服","和","玩具","做","慈善"]]},
      {topic:"Respect", tokens:["我","一直","尊敬","老师","和","长辈"]},
      {topic:"Bakery", tokens:["我们","在","面包店","闻到","新鲜","面包","的","香味"]},
      {topic:"Cinema", tokens:["我的","家人","在","电影院","看","了","一部","电影"]},
      {topic:"Park", tokens:["我们","在","公园","玩","游戏","还","吃","零食"]},
      {topic:"River", tokens:["河水","缓缓","流过","绿色的","山谷"]},
      {topic:"Volunteer", tokens:["我","每个","周末","在","收容所","当","义工"]},
      {topic:"Patience", tokens:["我","耐心","地","排队","等待","轮到","我"]},
      {topic:"Courage", tokens:["勇敢的","男孩","在","暴风雨","中","展现","了","勇气"]},
      {topic:"Creativity", tokens:["我","放学后","喜欢","画","有","创意","的","图画"]},
      {topic:"Kite", tokens:["我","把","彩色的","风筝","放","得","很高"]},
      {topic:"Puzzle", tokens:["我","和","姐姐","一起","解开","了","难题"]},
      {topic:"Dentist", tokens:["牙医","教","我","轻轻地","刷牙"]},
      {topic:"Fishing", tokens:["我","和","爸爸","在","河边","钓鱼"]},
      {topic:"Kitchen", tokens:["妈妈","煮","汤","的","时候","我","摆","餐桌"]},
      {topic:"Picnic", tokens:["我们","铺","好","垫子","在","草地上","吃","三明治"]},
      {topic:"Postman", tokens:["邮差","把","信","和","包裹","送到","我们","家"], altTokens:[["邮差","把","包裹","和","信","送到","我们","家"]]},
      {topic:"Photography", tokens:["他","在","花园","拍","花","和","蝴蝶"], altTokens:[["他","在","花园","拍","蝴蝶","和","花"]]},
      {topic:"Mountain", tokens:["爬","了","很","久","我们","终于","到达","山顶"]},
      {topic:"Island", tokens:["我们","坐","船","去","美丽的","小岛"]},
      {topic:"Umbrella", tokens:["开始","下雨","了","我","打开","雨伞"]},
      {topic:"Storm", tokens:["强风","和","大雨","破坏","了","旧","篱笆"]},
      {topic:"Sports Day", tokens:["我们班","赢","了","接力赛"]},
      {topic:"Barber", tokens:["理发师","把","我的","头发","剪","得","很","整齐"]},
      {topic:"Bus", tokens:["校车","每天早上","停","在","我们","学校"]},
      {topic:"Moon", tokens:["我们","看","明亮的","月亮","和","星星"]},
      {topic:"Lantern", tokens:["孩子们","在","节日","提","着","彩色的","灯笼"]},
      {topic:"Playground", tokens:["孩子们","在","游乐场","开心地","玩耍"]},
      {topic:"Bedtime", tokens:["我","睡觉","前","读","故事"],altTokens:[["睡觉","前","我","读","故事"]]},
      {topic:"Homework", tokens:["老师","每天","给","我们","功课"],altTokens:[["每天","老师","给","我们","功课"]]},
      {topic:"Ocean", tokens:["大海","里","有","很多","彩色的","鱼"]},
      {topic:"Dance", tokens:["我们","为","学校","音乐会","练习","跳舞"]},
      // New sentence practice; translated rows keep their shared index.
      {topic:"School", tokens:["老师","表扬","了","艾娜","因为","她","把","借来的","书","都","还了"]},
      {topic:"School", tokens:["管理员","打开","阅览室","之前","学生们","整理了","自己的","笔记"]},
      {topic:"School", tokens:["拉维","制作的","海报","说明了","种子","是","怎样","生长的"]},
      {topic:"Friends", tokens:["玛雅","递给","朋友","一条","干毛巾","因为","朋友的","袋子","漏了"], altTokens:[["因为","朋友的","袋子","漏了","玛雅","递给","朋友","一条","干毛巾"]]},
      {topic:"Family", tokens:["爷爷","把","收音机的","音量","调低","好让","宝宝","睡觉"]},
      {topic:"Animals", tokens:["鱼","从","水獭的","爪子里","滑脱时","水獭","又","潜入了","水中"]},
      {topic:"Animals", tokens:["犀鸟","把","一颗","无花果","带给","在","巢里","等候的","雏鸟"]},
      {topic:"Insects", tokens:["孩子们","观察","萤火虫","却","没有","碰","它","脆弱的","翅膀"]},
      {topic:"Food", tokens:["妈妈","留下","柚子皮","因为","她","想","做","果酱"], altTokens:[["因为","她","想","做","果酱","妈妈","留下","柚子皮"]]},
      {topic:"Kitchen", tokens:["厨师","用","量杯","量","牛奶","让","每份","面糊","都有","足够的","牛奶"]},
      {topic:"Food", tokens:["我们","只好","等到","托盘上的","米饼","凉下来"]},
      {topic:"Weather", tokens:["开始","下雨时","孩子们","把","自己的","小黑板","搬进","屋里"]},
      {topic:"Weather", tokens:["农夫","把","湿衣服","晾在","外面","之前","先","看了看","天色"]},
      {topic:"Nature", tokens:["园丁","把","落叶","留在","蕨类植物","下面","让","土壤","保持","湿润"]},
      {topic:"Nature", tokens:["潮水","涨得","太快","沙洲","一下子","就","被","淹没了"]},
      {topic:"Nature", tokens:["玛雅","把","幼苗","种在","早晨","有","阳光的","地方"]},
      {topic:"Safety", tokens:["大家","上船","之前","导游","先","数了数","孩子们的","人数"]},
      {topic:"Transport", tokens:["电车司机","一直","等到","所有","乘客","都","离开了","车门","附近"]},
      {topic:"Transport", tokens:["帆船","掉头","返回","因为","风","越来越","大了"], altTokens:[["因为","风","越来越","大了","帆船","掉头","返回"]]},
      {topic:"Tools", tokens:["拉维","用","卷尺","确认","书架","能不能","放得下"]},
      {topic:"Household Items", tokens:["艾娜","叠","干净的","衣服","弟弟","则","把","玩具","收好"]},
      {topic:"Musical Instruments", tokens:["指挥","每次","点头时","最年轻的","乐手","就","摇响","铃鼓"]},
      {topic:"Space", tokens:["全班","用","望远镜","观察","月球上","巨大的","撞击坑"]},
      {topic:"Space", tokens:["我们","画出","月食","开始","之前","月亮的","样子"]},
      {topic:"Recycling", tokens:["志愿者","先","冲洗","玻璃罐","再","把","它们","放进","专用的","桶里"]},
      {topic:"Sports", tokens:["守门员","飞身","扑救","因为","球","飞向了","球门的","角落"], altTokens:[["因为","球","飞向了","球门的","角落","守门员","飞身","扑救"]]},
      {topic:"Art", tokens:["第一层颜料","干了","以后","画家","用","颜料","盖住了","画错的","地方"]},
      // Extended practice; translations share the same position in every language.
      {topic:"School", tokens:["诺拉","查了","字典","因为","她","不认识","那个","词"]},
      {topic:"School", tokens:["我们小组","给","每个","杯子","贴了","标签","免得","有人","拿错"]},
      {topic:"School", tokens:["小组活动","开始","以前","我们","把","桌子","拼在","一起"]},
      {topic:"School", tokens:["图书管理员","把","我们老师","要的","那本","地图册","留了","下来"]},
      {topic:"School", tokens:["阿米尔","画了","箭头","来","表示","水流","的","方向"]},
      {topic:"School", tokens:["玛雅","选了","一本","比较短的","书","因为","图书馆","快要","关门了"]},
      {topic:"School", tokens:["木偶","从","帘子","后面","出现时","学生们","拍起","手来"]},
      {topic:"School", tokens:["拉维","重写了","海报","这样","从","远处","也","能","看清","标题"]},
      {topic:"School", tokens:["老师","放下了","百叶窗","好让","大家","看清楚","屏幕"]},
      {topic:"School", tokens:["我们","先","查看了","日历上的","日期","才","寄出","邀请卡"]},
      {topic:"Family", tokens:["爸爸","用","报纸","包好","杯子","免得","它们","碎掉"]},
      {topic:"Family", tokens:["奶奶","打开","相册","给","我们","看","她的","村子","是什么","样子"]},
      {topic:"Family", tokens:["哥哥","把","自己的","手套","给了","我","因为","我的","手套","还没干"]},
      {topic:"Family", tokens:["客人们","回家","以后","我们","给","表亲","打了","电话"]},
      {topic:"Family", tokens:["妈妈","留着","那些","小盒子","因为","她","想","用来","装","纽扣"]},
      {topic:"Family", tokens:["我","在","柜子","底下","找东西时","姐姐","拿着","手电筒","照明"]},
      {topic:"Family", tokens:["叔叔","修好了","在","暴风雨","中","松动的","大门"]},
      {topic:"Family", tokens:["爷爷","开始","哼歌","的时候","宝宝","就","不哭了"]},
      {topic:"Family", tokens:["阿姨","在","包裹上","写了","我们的","名字","好让","我们","分得清"]},
      {topic:"Family", tokens:["我们","先","等","爸爸妈妈","然后","才","一起","穿过","繁忙的","马路"]},
      {topic:"Animals", tokens:["小狗","一直","待在","门边","直到","主人","回到","家"]},
      {topic:"Animals", tokens:["灯","一亮","壁虎","就","钻到","柜子","后面"]},
      {topic:"Animals", tokens:["一个","影子","掠过","池塘","时","青蛙们","安静了","下来"]},
      {topic:"Animals", tokens:["鹭鸟","一动不动地","站着","直到","一条","小鱼","游过"]},
      {topic:"Animals", tokens:["虽然","小路上","都是","泥","小鸭们","还是","跟着","妈妈","走了","过去"]},
      {topic:"Animals", tokens:["一只","蚂蚁","走到","水坑边","就","掉头","了"]},
      {topic:"Animals", tokens:["山羊","把","头","伸出","篱笆","去","吃","外面的","叶子"]},
      {topic:"Animals", tokens:["叶子","一动","蜗牛","就","缩回","了","自己的","壳里"]},
      {topic:"Animals", tokens:["猫","盯着","玩具","看","直到","它","滚到","沙发","底下"]},
      {topic:"Animals", tokens:["我们","站在","远处","观察","免得","把","那些","鸟","吓飞"]},
      {topic:"Kitchen", tokens:["面包师","设好","计时器","这样","她","就","不会","忘记","查看","面包"]},
      {topic:"Kitchen", tokens:["苍蝇","飞到","桌边","以前","我们","把","水果","盖好","了"]},
      {topic:"Kitchen", tokens:["厨师","加了","一些","水","因为","汤","太","浓了"]},
      {topic:"Kitchen", tokens:["玛雅","往","碗里","倒面糊","时","阿米尔","扶住","了","碗"]},
      {topic:"Kitchen", tokens:["我","借了","一把","汤勺","因为","茶匙","太","小了"]},
      {topic:"Kitchen", tokens:["诺拉","等到","烤面包","凉了","才","涂上","果酱"]},
      {topic:"Kitchen", tokens:["我们","昨天","买的","香蕉","现在","已经","熟了"]},
      {topic:"Kitchen", tokens:["我们","把","水果","切成","大小相同的","块","这样","每个人","都","能","分到","一样多"]},
      {topic:"Kitchen", tokens:["米饭","煮好","的时候","电饭锅","发出了","一声","轻响"]},
      {topic:"Kitchen", tokens:["我","盖好","饭盒","免得","葡萄","从","盒子里","滚出来"]},
      {topic:"Nature", tokens:["向导","给","我们","看","退潮","时","小螃蟹","躲藏的","地方"]},
      {topic:"Nature", tokens:["蕨类植物","开始","枯萎","因为","花盆里的","泥土","已经","干了"]},
      {topic:"Nature", tokens:["我们","沿着","小路","走","直到","听见","瀑布的","声音"]},
      {topic:"Nature", tokens:["孩子们","先","装好","挡风板","然后","才","种下","小树"]},
      {topic:"Nature", tokens:["树荫","底下的","水坑","要","过","更久","才会","干"]},
      {topic:"Nature", tokens:["一阵","大风","过后","一根","树枝","横着","掉在","小路上"]},
      {topic:"Nature", tokens:["雨","越下","越大","我们","就","站在","棚子","底下"]},
      {topic:"Nature", tokens:["园丁","把","藤蔓","绑得","松一些","好让","茎","继续","生长"]},
      {topic:"Nature", tokens:["全班","一起","收集","雨水","用来","给","学校花园里的","植物","浇水"]},
      {topic:"Nature", tokens:["乌云","飘走","以后","风","渐渐","变","小了"]},
      {topic:"Transport", tokens:["出租车","停了","下来","因为","一家人","正在","过","马路"]},
      {topic:"Transport", tokens:["骑车人","快到","那个","急","弯道","时","放慢了","速度"]},
      {topic:"Transport", tokens:["车门","关上","以前","我们","刚好","赶上了","火车"]},
      {topic:"Transport", tokens:["渡轮","在","码头","等着","直到","河面","平静了","一些"]},
      {topic:"Transport", tokens:["阿米尔","向人","问路","因为","他","从来","没有","去过","那个","车站"]},
      {topic:"Transport", tokens:["雾","越来越浓","时","司机","打开了","车头的","灯"]},
      {topic:"Transport", tokens:["我们","在","过街处","等候","时","有轨电车","经过了","市场"]},
      {topic:"Transport", tokens:["诺拉","先","看了","巴士","号码","然后","才","上车"]},
      {topic:"Transport", tokens:["细绳","松脱","以后","玩具船","顺着","水流","漂走了"]},
      {topic:"Transport", tokens:["巴士","绕了","远路","因为","工人们","正在","修理","那座","桥"]},
      {topic:"Sports", tokens:["拉维","把","球","传出去","因为","队友","有","更好的","射门机会"]},
      {topic:"Sports", tokens:["队员们","在","室内","等候","直到","雷声","停了","下来"]},
      {topic:"Sports", tokens:["下一场","比赛","开始前","玛雅","换上","了","干袜子"]},
      {topic:"Sports", tokens:["我们","画了","一条线","好让","各队","知道","该","站在哪里"]},
      {topic:"Sports", tokens:["跑步选手们","把","步子","迈得","小一些","因为","跑道","很滑"]},
      {topic:"Sports", tokens:["游完","十圈","以后","游泳选手","在","泳池边","休息"]},
      {topic:"Sports", tokens:["队员们","越过","那条线","时","教练","吹响了","哨子"]},
      {topic:"Sports", tokens:["虽然","对方","先","进球","我们","还是","继续","比赛"]},
      {topic:"Sports", tokens:["还没","来得及","接住","球","它","就","滚出","了","大门"]},
      {topic:"Sports", tokens:["阿米尔","不断","练习","发球","直到","能","把球","打到","底线"]},
      {topic:"Art", tokens:["艾娜","调和","颜料","直到","调出","和","天空","一样的","颜色"]},
      {topic:"Art", tokens:["我们","用了","厚纸板","好让","木偶","可以","站起来"]},
      {topic:"Art", tokens:["孩子们","走上","舞台","时","乐手","轻轻地","演奏着"]},
      {topic:"Art", tokens:["诺拉","等","胶水","干了","才","把","丝带","贴到","模型上"]},
      {topic:"Art", tokens:["鼓手","停了","一下","好让","我们","听清","笛声"]},
      {topic:"Art", tokens:["玛雅","把","画","放进去","时","我","扶稳了","画框"]},
      {topic:"Art", tokens:["陶艺师","把","双手","弄湿","免得","黏土","粘在","手上"]},
      {topic:"Art", tokens:["我们","加上","两张","纸","把","那条","纸龙","做得","更长"]},
      {topic:"Art", tokens:["木偶","把","帽子","戴反","时","观众","都","笑了"]},
      {topic:"Art", tokens:["乐队","又","排练了","一次","因为","几名","乐手","错过了","第一拍"]},
      {topic:"Space", tokens:["我们","用","灯","和","球","做了","一个","日食","模型"]},
      {topic:"Space", tokens:["全班","记录了","月亮","在","三个","不同夜晚的","样子"]},
      {topic:"Space", tokens:["玛雅","关掉","门廊的","灯","这样","她","就","能","看到","更多","星星"]}
    ]
  }
};

// Unique token pool per language, used to generate multiple-choice distractors for Fill in the Blank.
const ALL_BANK_TOKENS = {};
["en","ms","zh"].forEach(langCode=>{
  const set = new Set();
  [1,2].forEach(lvl=>{
    BANK[langCode][lvl].forEach(q=> q.tokens.forEach(tok=> set.add(tok)));
  });
  ALL_BANK_TOKENS[langCode] = Array.from(set);
});

// 50 common, useful Standard 1/2 words, translated across all three languages.
const WORD_BANK = [
  {topic:"School", en:"book", ms:"buku", zh:"书"},
  {topic:"School", en:"pen", ms:"pen", zh:"笔"},
  {topic:"School", en:"school", ms:"sekolah", zh:"学校"},
  {topic:"School", en:"teacher", ms:"cikgu", zh:"老师"},
  {topic:"School", en:"student", ms:"murid", zh:"学生"},
  {topic:"Friends", en:"friend", ms:"kawan", zh:"朋友"},
  {topic:"Family", en:"family", ms:"keluarga", zh:"家人"},
  {topic:"Family", en:"mother", ms:"ibu", zh:"妈妈"},
  {topic:"Family", en:"father", ms:"ayah", zh:"爸爸"},
  {topic:"Family", en:"brother", ms:"abang", zh:"哥哥"},
  {topic:"Family", en:"sister", ms:"kakak", zh:"姐姐"},
  {topic:"Family", en:"house", ms:"rumah", zh:"房子"},
  {topic:"Animals", en:"cat", ms:"kucing", zh:"猫"},
  {topic:"Animals", en:"dog", ms:"anjing", zh:"狗"},
  {topic:"Animals", en:"bird", ms:"burung", zh:"鸟"},
  {topic:"Animals", en:"fish", ms:"ikan", zh:"鱼"},
  {topic:"Food", en:"rice", ms:"nasi", zh:"米饭"},
  {topic:"Food", en:"water", ms:"air", zh:"水"},
  {topic:"Food", en:"milk", ms:"susu", zh:"牛奶"},
  {topic:"Food", en:"bread", ms:"roti", zh:"面包"},
  {topic:"Food", en:"apple", ms:"epal", zh:"苹果"},
  {topic:"Food", en:"banana", ms:"pisang", zh:"香蕉"},
  {topic:"Colours", en:"red", ms:"merah", zh:"红色"},
  {topic:"Colours", en:"blue", ms:"biru", zh:"蓝色"},
  {topic:"Colours", en:"yellow", ms:"kuning", zh:"黄色"},
  {topic:"Colours", en:"green", ms:"hijau", zh:"绿色"},
  {topic:"Colours", en:"white", ms:"putih", zh:"白色"},
  {topic:"Colours", en:"black", ms:"hitam", zh:"黑色"},
  {topic:"Numbers", en:"one", ms:"satu", zh:"一"},
  {topic:"Numbers", en:"two", ms:"dua", zh:"二"},
  {topic:"Numbers", en:"three", ms:"tiga", zh:"三"},
  {topic:"Numbers", en:"four", ms:"empat", zh:"四"},
  {topic:"Numbers", en:"five", ms:"lima", zh:"五"},
  {topic:"Nature", en:"sun", ms:"matahari", zh:"太阳"},
  {topic:"Nature", en:"moon", ms:"bulan", zh:"月亮"},
  {topic:"Nature", en:"sky", ms:"langit", zh:"天空"},
  {topic:"Weather", en:"rain", ms:"hujan", zh:"雨"},
  {topic:"Weather", en:"hot", ms:"panas", zh:"热"},
  {topic:"Weather", en:"cold", ms:"sejuk", zh:"冷"},
  {topic:"Descriptions", en:"big", ms:"besar", zh:"大"},
  {topic:"Descriptions", en:"small", ms:"kecil", zh:"小"},
  {topic:"Descriptions", en:"happy", ms:"gembira", zh:"开心"},
  {topic:"Greetings", en:"good morning", ms:"selamat pagi", zh:"早上好"},
  {topic:"Greetings", en:"thanks", ms:"terima kasih", zh:"谢谢"},
  {topic:"Daily routines", en:"play", ms:"bermain", zh:"玩"},
  {topic:"Daily routines", en:"read", ms:"membaca", zh:"读书"},
  {topic:"Sports", en:"run", ms:"berlari", zh:"跑"},
  {topic:"Daily routines", en:"eat", ms:"makan", zh:"吃"},
  {topic:"Daily routines", en:"sleep", ms:"tidur", zh:"睡觉"},
  {topic:"Daily routines", en:"today", ms:"hari ini", zh:"今天"},

  {topic:"Family", en:"relative", ms:"saudara", zh:"亲戚"},

  {topic:"Numbers", en:"six", ms:"enam", zh:"六"},
  {topic:"Numbers", en:"seven", ms:"tujuh", zh:"七"},
  {topic:"Numbers", en:"eight", ms:"lapan", zh:"八"},
  {topic:"Numbers", en:"nine", ms:"sembilan", zh:"九"},
  {topic:"Numbers", en:"ten", ms:"sepuluh", zh:"十"},

  {topic:"Colours", en:"orange", ms:"jingga", zh:"橙色"},
  {topic:"Colours", en:"purple", ms:"ungu", zh:"紫色"},
  {topic:"Colours", en:"brown", ms:"coklat", zh:"棕色"},
  {topic:"Colours", en:"pink", ms:"merah jambu", zh:"粉红色"},
  {topic:"Colours", en:"grey", ms:"kelabu", zh:"灰色"},

  {topic:"Animals", en:"cow", ms:"lembu", zh:"牛"},
  {topic:"Animals", en:"goat", ms:"kambing", zh:"山羊"},
  {topic:"Animals", en:"chicken", ms:"ayam", zh:"鸡"},
  {topic:"Animals", en:"duck", ms:"itik", zh:"鸭子"},
  {topic:"Animals", en:"horse", ms:"kuda", zh:"马"},
  {topic:"Animals", en:"elephant", ms:"gajah", zh:"大象"},
  {topic:"Animals", en:"monkey", ms:"monyet", zh:"猴子"},
  {topic:"Animals", en:"lion", ms:"singa", zh:"狮子"},
  {topic:"Animals", en:"tiger", ms:"harimau", zh:"老虎"},
  {topic:"Animals", en:"rabbit", ms:"arnab", zh:"兔子"},
  {topic:"Animals", en:"frog", ms:"katak", zh:"青蛙"},
  {topic:"Animals", en:"butterfly", ms:"rama-rama", zh:"蝴蝶"},

  {topic:"Food", en:"egg", ms:"telur", zh:"鸡蛋"},
  {topic:"Food", en:"noodles", ms:"mi", zh:"面条"},
  {topic:"Food", en:"soup", ms:"sup", zh:"汤"},
  {topic:"Food", en:"vegetable", ms:"sayur", zh:"蔬菜"},
  {topic:"Food", en:"fruit", ms:"buah", zh:"水果"},
  {topic:"Food", en:"mango", ms:"mangga", zh:"芒果"},
  {topic:"Food", en:"watermelon", ms:"tembikai", zh:"西瓜"},
  {topic:"Food", en:"pineapple", ms:"nanas", zh:"菠萝"},
  {topic:"Food", en:"coconut", ms:"kelapa", zh:"椰子"},
  {topic:"Food", en:"sugar", ms:"gula", zh:"糖"},
  {topic:"Food", en:"salt", ms:"garam", zh:"盐"},
  {topic:"Food", en:"spoon", ms:"sudu", zh:"勺子"},
  {topic:"Food", en:"fork", ms:"garpu", zh:"叉子"},
  {topic:"Food", en:"plate", ms:"pinggan", zh:"盘子"},
  {topic:"Food", en:"cup", ms:"cawan", zh:"杯子"},
  {topic:"Food", en:"juice", ms:"jus", zh:"果汁"},
  {topic:"Food", en:"tea", ms:"teh", zh:"茶"},
  {topic:"Food", en:"cake", ms:"kek", zh:"蛋糕"},
  {topic:"Food", en:"sweet", ms:"manis", zh:"甜"},
  {topic:"Food", en:"sour", ms:"masam", zh:"酸"},
  {topic:"Food", en:"bitter", ms:"pahit", zh:"苦"},
  {topic:"Food", en:"spicy", ms:"pedas", zh:"辣"},
  {topic:"Food", en:"delicious", ms:"sedap", zh:"好吃"},

  {topic:"Weather", en:"windy", ms:"berangin", zh:"刮风"},
  {topic:"Weather", en:"cloudy", ms:"berawan", zh:"多云"},
  {topic:"Weather", en:"sunny", ms:"cerah", zh:"晴天"},
  {topic:"Weather", en:"thunder", ms:"guruh", zh:"雷声"},

  {topic:"Body", en:"head", ms:"kepala", zh:"头"},
  {topic:"Body", en:"hand", ms:"tangan", zh:"手"},
  {topic:"Body", en:"leg", ms:"kaki", zh:"腿"},
  {topic:"Body", en:"eye", ms:"mata", zh:"眼睛"},
  {topic:"Body", en:"ear", ms:"telinga", zh:"耳朵"},
  {topic:"Body", en:"nose", ms:"hidung", zh:"鼻子"},
  {topic:"Body", en:"mouth", ms:"mulut", zh:"嘴巴"},
  {topic:"Body", en:"hair", ms:"rambut", zh:"头发"},
  {topic:"Body", en:"tooth", ms:"gigi", zh:"牙齿"},
  {topic:"Body", en:"stomach", ms:"perut", zh:"肚子"},

  {topic:"Clothes", en:"shirt", ms:"baju", zh:"衬衫"},
  {topic:"Clothes", en:"shoes", ms:"kasut", zh:"鞋子"},
  {topic:"Clothes", en:"hat", ms:"topi", zh:"帽子"},
  {topic:"Clothes", en:"socks", ms:"stokin", zh:"袜子"},
  {topic:"Clothes", en:"pants", ms:"seluar", zh:"裤子"},
  {topic:"Clothes", en:"uniform", ms:"uniform", zh:"校服"},

  {topic:"Places", en:"park", ms:"taman", zh:"公园"},
  {topic:"Places", en:"market", ms:"pasar", zh:"市场"},
  {topic:"Places", en:"hospital", ms:"hospital", zh:"医院"},
  {topic:"Places", en:"shop", ms:"kedai", zh:"商店"},
  {topic:"Places", en:"beach", ms:"pantai", zh:"海滩"},
  {topic:"Places", en:"zoo", ms:"zoo", zh:"动物园"},
  {topic:"Places", en:"playground", ms:"taman permainan", zh:"游乐场"},
  {topic:"Places", en:"kitchen", ms:"dapur", zh:"厨房"},
  {topic:"Places", en:"bedroom", ms:"bilik tidur", zh:"卧室"},
  {topic:"Places", en:"garden", ms:"kebun", zh:"花园"},

  {topic:"Transport", en:"car", ms:"kereta", zh:"汽车"},
  {topic:"Transport", en:"bus", ms:"bas", zh:"公共汽车"},
  {topic:"Transport", en:"bicycle", ms:"basikal", zh:"自行车"},
  {topic:"Transport", en:"motorcycle", ms:"motosikal", zh:"摩托车"},
  {topic:"Transport", en:"train", ms:"kereta api", zh:"火车"},
  {topic:"Transport", en:"aeroplane", ms:"kapal terbang", zh:"飞机"},

  {topic:"Days", en:"Monday", ms:"Isnin", zh:"星期一"},
  {topic:"Days", en:"Tuesday", ms:"Selasa", zh:"星期二"},
  {topic:"Days", en:"Wednesday", ms:"Rabu", zh:"星期三"},
  {topic:"Days", en:"Thursday", ms:"Khamis", zh:"星期四"},
  {topic:"Days", en:"Friday", ms:"Jumaat", zh:"星期五"},
  {topic:"Days", en:"Saturday", ms:"Sabtu", zh:"星期六"},
  {topic:"Days", en:"Sunday", ms:"Ahad", zh:"星期日"},

  {topic:"Time", en:"morning", ms:"pagi", zh:"早上"},
  {topic:"Time", en:"afternoon", ms:"tengah hari", zh:"中午"},
  {topic:"Time", en:"evening", ms:"petang", zh:"傍晚"},
  {topic:"Time", en:"night", ms:"malam", zh:"晚上"},
  {topic:"Time", en:"tomorrow", ms:"esok", zh:"明天"},
  {topic:"Time", en:"yesterday", ms:"semalam", zh:"昨天"},
  {topic:"Time", en:"week", ms:"minggu", zh:"星期"},
  {topic:"Time", en:"hour", ms:"jam", zh:"小时"},

  {topic:"Actions", en:"walk", ms:"berjalan", zh:"走路"},
  {topic:"Actions", en:"jump", ms:"melompat", zh:"跳"},
  {topic:"Actions", en:"swim", ms:"berenang", zh:"游泳"},
  {topic:"Actions", en:"dance", ms:"menari", zh:"跳舞"},
  {topic:"Actions", en:"sing", ms:"menyanyi", zh:"唱歌"},
  {topic:"Actions", en:"write", ms:"menulis", zh:"写字"},
  {topic:"Actions", en:"draw", ms:"melukis", zh:"画画"},
  {topic:"Actions", en:"open", ms:"buka", zh:"打开"},
  {topic:"Actions", en:"close", ms:"tutup", zh:"关闭"},
  {topic:"Actions", en:"sit", ms:"duduk", zh:"坐"},
  {topic:"Actions", en:"stand", ms:"berdiri", zh:"站"},
  {topic:"Actions", en:"listen", ms:"dengar", zh:"听"},
  {topic:"Actions", en:"speak", ms:"bercakap", zh:"说话"},
  {topic:"Actions", en:"help", ms:"tolong", zh:"帮助"},
  {topic:"Actions", en:"buy", ms:"beli", zh:"买"},
  {topic:"Actions", en:"wear", ms:"pakai", zh:"穿"},

  {topic:"Descriptions", en:"tall", ms:"tinggi", zh:"高"},
  {topic:"Descriptions", en:"short", ms:"pendek", zh:"矮"},
  {topic:"Descriptions", en:"fast", ms:"pantas", zh:"快"},
  {topic:"Descriptions", en:"slow", ms:"perlahan", zh:"慢"},
  {topic:"Descriptions", en:"strong", ms:"kuat", zh:"强壮"},
  {topic:"Descriptions", en:"new", ms:"baru", zh:"新"},
  {topic:"Descriptions", en:"old", ms:"lama", zh:"旧"},
  {topic:"Descriptions", en:"clean", ms:"bersih", zh:"干净"},
  {topic:"Descriptions", en:"easy", ms:"mudah", zh:"容易"},
  {topic:"Descriptions", en:"beautiful", ms:"cantik", zh:"漂亮"},
  {topic:"Descriptions", en:"hungry", ms:"lapar", zh:"饿"},
  {topic:"Descriptions", en:"thirsty", ms:"dahaga", zh:"渴"},
  {topic:"Descriptions", en:"tired", ms:"penat", zh:"累"},
  {topic:"Descriptions", en:"sick", ms:"sakit", zh:"生病"},
  {topic:"Descriptions", en:"full", ms:"kenyang", zh:"饱"},

  {topic:"Questions", en:"what", ms:"apa", zh:"什么"},
  {topic:"Questions", en:"who", ms:"siapa", zh:"谁"},
  {topic:"Questions", en:"where", ms:"mana", zh:"哪里"},
  {topic:"Questions", en:"when", ms:"bila", zh:"什么时候"},
  {topic:"Questions", en:"why", ms:"kenapa", zh:"为什么"},
  {topic:"Questions", en:"how", ms:"bagaimana", zh:"怎么"},

  {topic:"Objects", en:"door", ms:"pintu", zh:"门"},
  {topic:"Objects", en:"window", ms:"tingkap", zh:"窗户"},
  {topic:"Objects", en:"wall", ms:"dinding", zh:"墙"},
  {topic:"Objects", en:"key", ms:"kunci", zh:"钥匙"},
  {topic:"Objects", en:"phone", ms:"telefon", zh:"电话"},
  {topic:"Objects", en:"computer", ms:"komputer", zh:"电脑"},
  {topic:"Objects", en:"television", ms:"televisyen", zh:"电视"},
  {topic:"Objects", en:"lamp", ms:"lampu", zh:"灯"},
  {topic:"Objects", en:"box", ms:"kotak", zh:"盒子"},
  {topic:"Objects", en:"ball", ms:"bola", zh:"球"},

  {topic:"Nature", en:"cloud", ms:"awan", zh:"云"},
  {topic:"Nature", en:"flower", ms:"bunga", zh:"花"},
  {topic:"Nature", en:"tree", ms:"pokok", zh:"树"},
  {topic:"Nature", en:"river", ms:"sungai", zh:"河"},
  {topic:"Nature", en:"star", ms:"bintang", zh:"星星"},
  {topic:"Nature", en:"road", ms:"jalan", zh:"路"},
  {topic:"Emotions", en:"sad", ms:"sedih", zh:"伤心"},
  {topic:"Emotions", en:"angry", ms:"marah", zh:"生气"},
  {topic:"Emotions", en:"scared", ms:"takut", zh:"害怕"},
  {topic:"Emotions", en:"surprised", ms:"terkejut", zh:"惊讶"},
  {topic:"Emotions", en:"excited", ms:"teruja", zh:"兴奋"},
  {topic:"Insects", en:"ant", ms:"semut", zh:"蚂蚁"},
  {topic:"Insects", en:"bee", ms:"lebah", zh:"蜜蜂"},
  {topic:"Insects", en:"spider", ms:"labah-labah", zh:"蜘蛛"},
  {topic:"Insects", en:"mosquito", ms:"nyamuk", zh:"蚊子"},
  {topic:"Insects", en:"cockroach", ms:"lipas", zh:"蟑螂"},
  {topic:"Sea Creatures", en:"shark", ms:"ikan yu", zh:"鲨鱼"},
  {topic:"Sea Creatures", en:"whale", ms:"ikan paus", zh:"鲸鱼"},
  {topic:"Sea Creatures", en:"turtle", ms:"penyu", zh:"海龟"},
  {topic:"Sea Creatures", en:"crab", ms:"ketam", zh:"螃蟹"},
  {topic:"Sea Creatures", en:"octopus", ms:"sotong kurita", zh:"章鱼"},
  {topic:"Shapes", en:"circle", ms:"bulatan", zh:"圆形"},
  {topic:"Shapes", en:"square", ms:"segi empat sama", zh:"正方形"},
  {topic:"Shapes", en:"triangle", ms:"segi tiga", zh:"三角形"},
  {topic:"Shapes", en:"rectangle", ms:"segi empat tepat", zh:"长方形"},
  {topic:"Shapes", en:"diamond", ms:"berlian", zh:"菱形"},
  {topic:"Directions", en:"left", ms:"kiri", zh:"左"},
  {topic:"Directions", en:"right", ms:"kanan", zh:"右"},
  {topic:"Directions", en:"up", ms:"atas", zh:"上"},
  {topic:"Directions", en:"down", ms:"bawah", zh:"下"},
  {topic:"Directions", en:"straight", ms:"lurus", zh:"直"},
  {topic:"Community Helpers", en:"doctor", ms:"doktor", zh:"医生"},
  {topic:"Community Helpers", en:"nurse", ms:"jururawat", zh:"护士"},
  {topic:"Community Helpers", en:"police officer", ms:"polis", zh:"警察"},
  {topic:"Community Helpers", en:"firefighter", ms:"bomba", zh:"消防员"},
  {topic:"Community Helpers", en:"farmer", ms:"petani", zh:"农夫"},
  {topic:"Musical Instruments", en:"piano", ms:"piano", zh:"钢琴"},
  {topic:"Musical Instruments", en:"guitar", ms:"gitar", zh:"吉他"},
  {topic:"Musical Instruments", en:"drum", ms:"gendang", zh:"鼓"},
  {topic:"Musical Instruments", en:"violin", ms:"biola", zh:"小提琴"},
  {topic:"Musical Instruments", en:"flute", ms:"seruling", zh:"笛子"},
  {topic:"Toys", en:"doll", ms:"anak patung", zh:"洋娃娃"},
  {topic:"Toys", en:"robot", ms:"robot", zh:"机器人"},
  {topic:"Toys", en:"puzzle", ms:"teka-teki", zh:"拼图"},
  {topic:"Toys", en:"blocks", ms:"blok", zh:"积木"},
  {topic:"Toys", en:"kite", ms:"layang-layang", zh:"风筝"},
  {topic:"Kitchen", en:"pot", ms:"periuk", zh:"锅"},
  {topic:"Kitchen", en:"pan", ms:"kuali", zh:"平底锅"},
  {topic:"Kitchen", en:"stove", ms:"dapur", zh:"炉子"},
  {topic:"Kitchen", en:"refrigerator", ms:"peti sejuk", zh:"冰箱"},
  {topic:"Kitchen", en:"kettle", ms:"cerek", zh:"水壶"},
  {topic:"Classroom Items", en:"ruler", ms:"pembaris", zh:"尺子"},
  {topic:"Classroom Items", en:"eraser", ms:"pemadam", zh:"橡皮擦"},
  {topic:"Classroom Items", en:"scissors", ms:"gunting", zh:"剪刀"},
  {topic:"Classroom Items", en:"glue", ms:"gam", zh:"胶水"},
  {topic:"Classroom Items", en:"crayon", ms:"krayon", zh:"蜡笔"},
  {topic:"Vegetables", en:"carrot", ms:"lobak merah", zh:"胡萝卜"},
  {topic:"Vegetables", en:"potato", ms:"kentang", zh:"土豆"},
  {topic:"Vegetables", en:"tomato", ms:"tomato", zh:"番茄"},
  {topic:"Vegetables", en:"cucumber", ms:"timun", zh:"黄瓜"},
  {topic:"Vegetables", en:"cabbage", ms:"kubis", zh:"卷心菜"},
  {topic:"Fruits", en:"grape", ms:"anggur", zh:"葡萄"},
  {topic:"Fruits", en:"strawberry", ms:"strawberi", zh:"草莓"},
  {topic:"Fruits", en:"papaya", ms:"betik", zh:"木瓜"},
  {topic:"Fruits", en:"guava", ms:"jambu batu", zh:"番石榴"},
  {topic:"Fruits", en:"durian", ms:"durian", zh:"榴莲"},
  {topic:"Technology", en:"tablet", ms:"tablet", zh:"平板电脑"},
  {topic:"Technology", en:"camera", ms:"kamera", zh:"相机"},
  {topic:"Technology", en:"headphones", ms:"fon kepala", zh:"耳机"},
  {topic:"Technology", en:"radio", ms:"radio", zh:"收音机"},
  {topic:"Technology", en:"printer", ms:"pencetak", zh:"打印机"},
  {topic:"Cleanliness", en:"soap", ms:"sabun", zh:"肥皂"},
  {topic:"Cleanliness", en:"toothbrush", ms:"berus gigi", zh:"牙刷"},
  {topic:"Cleanliness", en:"towel", ms:"tuala", zh:"毛巾"},
  {topic:"Cleanliness", en:"broom", ms:"penyapu", zh:"扫把"},
  {topic:"Cleanliness", en:"dustbin", ms:"tong sampah", zh:"垃圾桶"},
  {topic:"Safety", en:"helmet", ms:"topi keledar", zh:"头盔"},
  {topic:"Safety", en:"seatbelt", ms:"tali pinggang keledar", zh:"安全带"},
  {topic:"Safety", en:"traffic light", ms:"lampu isyarat", zh:"红绿灯"},
  {topic:"Safety", en:"zebra crossing", ms:"laluan pejalan kaki", zh:"斑马线"},
  {topic:"Safety", en:"whistle", ms:"wisel", zh:"哨子"},
  {topic:"Money", en:"coin", ms:"duit syiling", zh:"硬币"},
  {topic:"Money", en:"banknote", ms:"wang kertas", zh:"纸币"},
  {topic:"Money", en:"wallet", ms:"dompet", zh:"钱包"},
  {topic:"Money", en:"piggy bank", ms:"tabung", zh:"存钱罐"},
  {topic:"Money", en:"price", ms:"harga", zh:"价格"},
  {topic:"Sports Equipment", en:"racket", ms:"raket", zh:"球拍"},
  {topic:"Sports Equipment", en:"football", ms:"bola sepak", zh:"足球"},
  {topic:"Sports Equipment", en:"basketball", ms:"bola keranjang", zh:"篮球"},
  {topic:"Sports Equipment", en:"goal", ms:"gol", zh:"球门"},
  {topic:"Sports Equipment", en:"net", ms:"jaring", zh:"球网"},
  {topic:"Occupations", en:"chef", ms:"tukang masak", zh:"厨师"},
  {topic:"Occupations", en:"driver", ms:"pemandu", zh:"司机"},
  {topic:"Occupations", en:"singer", ms:"penyanyi", zh:"歌手"},
  {topic:"Occupations", en:"dancer", ms:"penari", zh:"舞者"},
  {topic:"Occupations", en:"artist", ms:"pelukis", zh:"画家"},
  {topic:"Nature", en:"mountain", ms:"gunung", zh:"山"},
  {topic:"Nature", en:"hill", ms:"bukit", zh:"小山"},
  {topic:"Nature", en:"lake", ms:"tasik", zh:"湖"},
  {topic:"Nature", en:"sea", ms:"laut", zh:"海"},
  {topic:"Nature", en:"forest", ms:"hutan", zh:"森林"},
  {topic:"Household Items", en:"table", ms:"meja", zh:"桌子"},
  {topic:"Household Items", en:"chair", ms:"kerusi", zh:"椅子"},
  {topic:"Household Items", en:"bed", ms:"katil", zh:"床"},
  {topic:"Household Items", en:"mirror", ms:"cermin", zh:"镜子"},
  {topic:"Household Items", en:"clock", ms:"jam", zh:"时钟"},
  {topic:"Farm Animals", en:"sheep", ms:"biri-biri", zh:"绵羊"},
  {topic:"Farm Animals", en:"pig", ms:"babi", zh:"猪"},
  {topic:"Farm Animals", en:"rooster", ms:"ayam jantan", zh:"公鸡"},
  {topic:"Farm Animals", en:"donkey", ms:"keldai", zh:"驴"},
  {topic:"Farm Animals", en:"turkey", ms:"ayam belanda", zh:"火鸡"},
  {topic:"Birds", en:"eagle", ms:"helang", zh:"老鹰"},
  {topic:"Birds", en:"owl", ms:"burung hantu", zh:"猫头鹰"},
  {topic:"Birds", en:"parrot", ms:"burung kakak tua", zh:"鹦鹉"},
  {topic:"Birds", en:"peacock", ms:"burung merak", zh:"孔雀"},
  {topic:"Birds", en:"sparrow", ms:"burung pipit", zh:"麻雀"},
  {topic:"Space", en:"astronaut", ms:"angkasawan", zh:"宇航员"},
  {topic:"Space", en:"rocket", ms:"roket", zh:"火箭"},
  {topic:"Space", en:"planet", ms:"planet", zh:"行星"},
  {topic:"Space", en:"alien", ms:"makhluk asing", zh:"外星人"},
  {topic:"Space", en:"spaceship", ms:"kapal angkasa", zh:"宇宙飞船"},
  {topic:"School Subjects", en:"mathematics", ms:"matematik", zh:"数学"},
  {topic:"School Subjects", en:"science", ms:"sains", zh:"科学"},
  {topic:"School Subjects", en:"art", ms:"seni", zh:"美术"},
  {topic:"School Subjects", en:"music", ms:"muzik", zh:"音乐"},
  {topic:"School Subjects", en:"history", ms:"sejarah", zh:"历史"},
  {topic:"Weather", en:"lightning", ms:"kilat", zh:"闪电"},
  {topic:"Weather", en:"storm", ms:"ribut", zh:"暴风雨"},
  {topic:"Weather", en:"rainbow", ms:"pelangi", zh:"彩虹"},
  {topic:"Weather", en:"snow", ms:"salji", zh:"雪"},
  {topic:"Weather", en:"fog", ms:"kabus", zh:"雾"},
  {topic:"Drinks", en:"lemonade", ms:"air limau", zh:"柠檬水"},
  {topic:"Drinks", en:"smoothie", ms:"smoothie", zh:"思慕雪"},
  {topic:"Drinks", en:"hot chocolate", ms:"coklat panas", zh:"热巧克力"},
  {topic:"Drinks", en:"soda", ms:"air soda", zh:"汽水"},
  {topic:"Drinks", en:"coconut water", ms:"air kelapa", zh:"椰子水"},
  {topic:"Camping", en:"tent", ms:"khemah", zh:"帐篷"},
  {topic:"Camping", en:"campfire", ms:"unggun api", zh:"营火"},
  {topic:"Camping", en:"backpack", ms:"beg sandang", zh:"背包"},
  {topic:"Camping", en:"flashlight", ms:"lampu suluh", zh:"手电筒"},
  {topic:"Camping", en:"sleeping bag", ms:"beg tidur", zh:"睡袋"},
  {topic:"Bakery", en:"biscuit", ms:"biskut", zh:"饼干"},
  {topic:"Bakery", en:"muffin", ms:"mufin", zh:"玛芬蛋糕"},
  {topic:"Bakery", en:"pastry", ms:"pastri", zh:"糕点"},
  {topic:"Bakery", en:"dough", ms:"doh", zh:"面团"},
  {topic:"Bakery", en:"oven", ms:"ketuhar", zh:"烤箱"},
  {topic:"Family", en:"grandmother", ms:"nenek", zh:"奶奶"},
  {topic:"Family", en:"grandfather", ms:"datuk", zh:"爷爷"},
  {topic:"Family", en:"cousin", ms:"sepupu", zh:"表兄弟姐妹"},
  {topic:"Family", en:"aunt", ms:"makcik", zh:"阿姨"},
  {topic:"Family", en:"uncle", ms:"pakcik", zh:"叔叔"},
  {topic:"Feelings", en:"jealous", ms:"cemburu", zh:"嫉妒"},
  {topic:"Feelings", en:"proud", ms:"bangga", zh:"骄傲"},
  {topic:"Feelings", en:"worried", ms:"risau", zh:"担心"},
  {topic:"Feelings", en:"confused", ms:"keliru", zh:"困惑"},
  {topic:"Feelings", en:"calm", ms:"tenang", zh:"平静"},

{topic:"School", en:"eraser", ms:"pemadam", zh:"橡皮擦"},
{topic:"School", en:"ruler", ms:"pembaris", zh:"尺子"},
{topic:"School", en:"pencil", ms:"pensel", zh:"铅笔"},
{topic:"School", en:"notebook", ms:"buku nota", zh:"笔记本"},
{topic:"School", en:"scissors", ms:"gunting", zh:"剪刀"},


{topic:"Animals", en:"zebra", ms:"zebra", zh:"斑马"},
{topic:"Animals", en:"bear", ms:"beruang", zh:"熊"},
{topic:"Animals", en:"camel", ms:"unta", zh:"骆驼"},
{topic:"Animals", en:"penguin", ms:"penguin", zh:"企鹅"},
{topic:"Animals", en:"deer", ms:"rusa", zh:"鹿"},


{topic:"Nature", en:"mountain", ms:"gunung", zh:"山"},
{topic:"Nature", en:"lake", ms:"tasik", zh:"湖"},
{topic:"Nature", en:"forest", ms:"hutan", zh:"森林"},
{topic:"Nature", en:"leaf", ms:"daun", zh:"叶子"},
{topic:"Nature", en:"stone", ms:"batu", zh:"石头"},


{topic:"Food", en:"biscuit", ms:"biskut", zh:"饼干"},
{topic:"Food", en:"ice cream", ms:"ais krim", zh:"冰淇淋"},
{topic:"Food", en:"carrot", ms:"lobak merah", zh:"胡萝卜"},
{topic:"Food", en:"onion", ms:"bawang", zh:"洋葱"},
{topic:"Food", en:"honey", ms:"madu", zh:"蜂蜜"},
{topic:"Actions", en:"run", ms:"lari", zh:"跑"},
{topic:"Actions", en:"walk", ms:"berjalan", zh:"走"},
{topic:"Actions", en:"jump", ms:"lompat", zh:"跳"},
{topic:"Actions", en:"sit", ms:"duduk", zh:"坐"},
{topic:"Actions", en:"stand", ms:"berdiri", zh:"站"},
{topic:"Actions", en:"sleep", ms:"tidur", zh:"睡觉"},
{topic:"Actions", en:"wake up", ms:"bangun", zh:"起床"},
{topic:"Actions", en:"eat", ms:"makan", zh:"吃"},
{topic:"Actions", en:"drink", ms:"minum", zh:"喝"},
{topic:"Actions", en:"read", ms:"membaca", zh:"阅读"},

{topic:"Actions", en:"write", ms:"menulis", zh:"写"},
{topic:"Actions", en:"draw", ms:"melukis", zh:"画"},
{topic:"Actions", en:"colour", ms:"mewarna", zh:"上色"},
{topic:"Actions", en:"sing", ms:"menyanyi", zh:"唱歌"},
{topic:"Actions", en:"dance", ms:"menari", zh:"跳舞"},
{topic:"Actions", en:"listen", ms:"mendengar", zh:"听"},
{topic:"Actions", en:"speak", ms:"bercakap", zh:"说"},
{topic:"Actions", en:"watch", ms:"menonton", zh:"观看"},
{topic:"Actions", en:"look", ms:"melihat", zh:"看"},
{topic:"Actions", en:"think", ms:"berfikir", zh:"思考"},

{topic:"Actions", en:"play", ms:"bermain", zh:"玩"},
{topic:"Actions", en:"swim", ms:"berenang", zh:"游泳"},
{topic:"Actions", en:"ride", ms:"menunggang", zh:"骑"},
{topic:"Actions", en:"climb", ms:"memanjat", zh:"爬"},
{topic:"Actions", en:"throw", ms:"membaling", zh:"扔"},
{topic:"Actions", en:"catch", ms:"menangkap", zh:"接住"},
{topic:"Actions", en:"kick", ms:"menendang", zh:"踢"},
{topic:"Actions", en:"push", ms:"menolak", zh:"推"},
{topic:"Actions", en:"pull", ms:"menarik", zh:"拉"},
{topic:"Actions", en:"open", ms:"membuka", zh:"打开"},

{topic:"Actions", en:"close", ms:"menutup", zh:"关闭"},
{topic:"Actions", en:"wash", ms:"membasuh", zh:"洗"},
{topic:"Actions", en:"clean", ms:"membersihkan", zh:"清洁"},
{topic:"Actions", en:"cook", ms:"memasak", zh:"烹饪"},
{topic:"Actions", en:"cut", ms:"memotong", zh:"切"},
{topic:"Actions", en:"carry", ms:"membawa", zh:"携带"},
{topic:"Actions", en:"pick", ms:"mengambil", zh:"拿起"},
{topic:"Actions", en:"give", ms:"memberi", zh:"给"},
{topic:"Actions", en:"take", ms:"mengambil", zh:"拿"},
{topic:"Actions", en:"help", ms:"membantu", zh:"帮助"},

{topic:"Actions", en:"find", ms:"mencari", zh:"寻找"},
{topic:"Actions", en:"show", ms:"menunjukkan", zh:"展示"},
{topic:"Actions", en:"learn", ms:"belajar", zh:"学习"},
{topic:"Actions", en:"teach", ms:"mengajar", zh:"教导"},
{topic:"Actions", en:"answer", ms:"menjawab", zh:"回答"},
{topic:"Actions", en:"ask", ms:"bertanya", zh:"询问"},
{topic:"Actions", en:"build", ms:"membina", zh:"建造"},
{topic:"Actions", en:"grow", ms:"membesar", zh:"成长"},
{topic:"Actions", en:"share", ms:"berkongsi", zh:"分享"},
{topic:"Actions", en:"smile", ms:"tersenyum", zh:"微笑"},
{topic:"Actions", en:"fly", ms:"terbang", zh:"飞"},
{topic:"Actions", en:"fall", ms:"jatuh", zh:"跌倒"},
{topic:"Actions", en:"hide", ms:"sembunyi", zh:"躲藏"},
{topic:"Actions", en:"laugh", ms:"ketawa", zh:"笑"},
{topic:"Actions", en:"cry", ms:"menangis", zh:"哭"},
{topic:"Actions", en:"shout", ms:"menjerit", zh:"喊叫"},
{topic:"Actions", en:"whisper", ms:"berbisik", zh:"低语"},
{topic:"Actions", en:"knock", ms:"mengetuk", zh:"敲门"},
{topic:"Actions", en:"count", ms:"mengira", zh:"数数"},
{topic:"Actions", en:"paint", ms:"mengecat", zh:"涂色"},
{topic:"Actions", en:"fold", ms:"melipat", zh:"折叠"},
{topic:"Actions", en:"wave", ms:"melambai", zh:"挥手"},
{topic:"Actions", en:"hug", ms:"memeluk", zh:"拥抱"},
{topic:"Actions", en:"point", ms:"menunjuk", zh:"指"},
{topic:"Actions", en:"touch", ms:"menyentuh", zh:"触摸"},
{topic:"Actions", en:"taste", ms:"merasa", zh:"尝"},
{topic:"Actions", en:"smell", ms:"menghidu", zh:"闻"},
{topic:"Actions", en:"hold", ms:"memegang", zh:"拿住"},
{topic:"Actions", en:"drop", ms:"menjatuhkan", zh:"掉落"},
{topic:"Actions", en:"lift", ms:"mengangkat", zh:"举起"},
{topic:"Actions", en:"roll", ms:"berguling", zh:"滚动"},
{topic:"Actions", en:"spin", ms:"berputar", zh:"旋转"},
{topic:"Actions", en:"slide", ms:"meluncur", zh:"滑动"},
{topic:"Actions", en:"crawl", ms:"merangkak", zh:"爬行"},
{topic:"Actions", en:"stretch", ms:"meregang", zh:"伸展"},
{topic:"Actions", en:"bend", ms:"membongkok", zh:"弯腰"},
{topic:"Actions", en:"stop", ms:"berhenti", zh:"停止"},
{topic:"Actions", en:"start", ms:"memulakan", zh:"开始"},
{topic:"Actions", en:"finish", ms:"menyelesaikan", zh:"完成"},
{topic:"Actions", en:"win", ms:"menang", zh:"赢"},
{topic:"Actions", en:"lose", ms:"kalah", zh:"输"},
{topic:"Actions", en:"choose", ms:"memilih", zh:"选择"},
{topic:"Actions", en:"remember", ms:"ingat", zh:"记得"},
{topic:"Actions", en:"forget", ms:"lupa", zh:"忘记"},
{topic:"Actions", en:"dream", ms:"bermimpi", zh:"做梦"},
{topic:"Actions", en:"travel", ms:"melancong", zh:"旅行"},
{topic:"Actions", en:"arrive", ms:"tiba", zh:"到达"},
{topic:"Actions", en:"enter", ms:"masuk", zh:"进入"},
{topic:"Actions", en:"leave", ms:"pergi", zh:"离开"},
{topic:"Actions", en:"follow", ms:"mengikut", zh:"跟随"},
{topic:"Actions", en:"fix", ms:"membaiki", zh:"修理"},
{topic:"Actions", en:"break", ms:"memecahkan", zh:"打破"},
{topic:"Actions", en:"plant", ms:"menanam", zh:"种植"},
{topic:"Actions", en:"water", ms:"menyiram", zh:"浇水"},
{topic:"Actions", en:"pour", ms:"menuang", zh:"倒"},
{topic:"Actions", en:"mix", ms:"mencampur", zh:"混合"},
{topic:"Actions", en:"bake", ms:"membakar", zh:"烘烤"},
{topic:"Actions", en:"send", ms:"menghantar", zh:"发送"},
{topic:"Actions", en:"call", ms:"menelefon", zh:"打电话"},
{topic:"Actions", en:"thank", ms:"berterima kasih", zh:"感谢"},
{topic:"Kitchen", en:"teapot", ms:"teko", zh:"茶壶"},
{topic:"Household Items", en:"blanket", ms:"selimut", zh:"毯子"},
{topic:"Household Items", en:"pillow", ms:"bantal", zh:"枕头"},
{topic:"Household Items", en:"curtain", ms:"langsir", zh:"窗帘"},
{topic:"Household Items", en:"mattress", ms:"tilam", zh:"床垫"},
{topic:"Cleanliness", en:"mop", ms:"mop", zh:"拖把"},
{topic:"Cleanliness", en:"bucket", ms:"baldi", zh:"桶"},
{topic:"Tools", en:"ladder", ms:"tangga", zh:"梯子"},
{topic:"Tools", en:"hammer", ms:"tukul", zh:"锤子"},
{topic:"Tools", en:"screwdriver", ms:"pemutar skru", zh:"螺丝刀"},
{topic:"Tools", en:"nail", ms:"paku", zh:"钉子"},
{topic:"Tools", en:"saw", ms:"gergaji", zh:"锯子"},
{topic:"Tools", en:"toolbox", ms:"kotak alat", zh:"工具箱"},
{topic:"Tools", en:"wrench", ms:"sepana", zh:"扳手"},
{topic:"Classroom Items", en:"calculator", ms:"kalkulator", zh:"计算器"},
{topic:"Classroom Items", en:"lunchbox", ms:"kotak makanan", zh:"饭盒"},
{topic:"Classroom Items", en:"whiteboard", ms:"papan putih", zh:"白板"},
{topic:"Classroom Items", en:"chalk", ms:"kapur", zh:"粉笔"},
{topic:"Classroom Items", en:"globe", ms:"glob", zh:"地球仪"},
{topic:"Classroom Items", en:"calendar", ms:"kalendar", zh:"日历"},
{topic:"Classroom Items", en:"microscope", ms:"mikroskop", zh:"显微镜"},
{topic:"Space", en:"telescope", ms:"teleskop", zh:"望远镜"},
{topic:"Travel", en:"compass", ms:"kompas", zh:"指南针"},
{topic:"Travel", en:"envelope", ms:"sampul surat", zh:"信封"},
{topic:"Travel", en:"stamp", ms:"setem", zh:"邮票"},
{topic:"Travel", en:"postcard", ms:"poskad", zh:"明信片"},
{topic:"Travel", en:"suitcase", ms:"beg pakaian", zh:"行李箱"},
{topic:"Travel", en:"passport", ms:"pasport", zh:"护照"},
{topic:"Travel", en:"ticket", ms:"tiket", zh:"票"},
{topic:"Travel", en:"map", ms:"peta", zh:"地图"},
{topic:"Places", en:"flag", ms:"bendera", zh:"旗帜"},
{topic:"Sports Equipment", en:"trophy", ms:"trofi", zh:"奖杯"},
{topic:"Sports Equipment", en:"medal", ms:"pingat", zh:"奖牌"},
{topic:"Objects", en:"crown", ms:"mahkota", zh:"皇冠"},
{topic:"Places", en:"castle", ms:"istana", zh:"城堡"},
{topic:"Places", en:"bridge", ms:"jambatan", zh:"桥"},
{topic:"Nature", en:"island", ms:"pulau", zh:"岛"},
{topic:"Nature", en:"waterfall", ms:"air terjun", zh:"瀑布"},
{topic:"Nature", en:"volcano", ms:"gunung berapi", zh:"火山"},
{topic:"Nature", en:"desert", ms:"gurun", zh:"沙漠"},
{topic:"Nature", en:"valley", ms:"lembah", zh:"山谷"},
{topic:"Nature", en:"cave", ms:"gua", zh:"洞穴"},
{topic:"Nature", en:"jungle", ms:"hutan", zh:"丛林"},
{topic:"Nature", en:"iceberg", ms:"aisberg", zh:"冰山"},
{topic:"Nature", en:"glacier", ms:"glasier", zh:"冰川"},
{topic:"Nature", en:"avalanche", ms:"runtuhan salji", zh:"雪崩"},
{topic:"Weather", en:"tornado", ms:"puting beliung", zh:"龙卷风"},
{topic:"Weather", en:"earthquake", ms:"gempa bumi", zh:"地震"},
{topic:"Weather", en:"tsunami", ms:"tsunami", zh:"海啸"},
{topic:"Weather", en:"hurricane", ms:"taufan", zh:"飓风"},
{topic:"Body", en:"knee", ms:"lutut", zh:"膝盖"},
{topic:"Body", en:"elbow", ms:"siku", zh:"手肘"},
{topic:"Body", en:"shoulder", ms:"bahu", zh:"肩膀"},
{topic:"Body", en:"finger", ms:"jari", zh:"手指"},
{topic:"Body", en:"toe", ms:"jari kaki", zh:"脚趾"},
{topic:"Body", en:"neck", ms:"leher", zh:"脖子"},
{topic:"Body", en:"chin", ms:"dagu", zh:"下巴"},
{topic:"Body", en:"eyebrow", ms:"kening", zh:"眉毛"},
{topic:"Occupations", en:"pilot", ms:"juruterbang", zh:"飞行员"},
{topic:"Occupations", en:"dentist", ms:"doktor gigi", zh:"牙医"},
{topic:"Occupations", en:"mechanic", ms:"mekanik", zh:"机械师"},
{topic:"Occupations", en:"librarian", ms:"pustakawan", zh:"图书管理员"},
{topic:"Occupations", en:"electrician", ms:"juruelektrik", zh:"电工"},
{topic:"Occupations", en:"plumber", ms:"tukang paip", zh:"水管工"},
{topic:"Occupations", en:"waiter", ms:"pelayan", zh:"服务员"},
{topic:"Occupations", en:"tailor", ms:"tukang jahit", zh:"裁缝"},
{topic:"Transport", en:"ship", ms:"kapal", zh:"轮船"},
{topic:"Transport", en:"submarine", ms:"kapal selam", zh:"潜水艇"},
{topic:"Transport", en:"helicopter", ms:"helikopter", zh:"直升机"},
{topic:"Transport", en:"tractor", ms:"traktor", zh:"拖拉机"},
{topic:"Transport", en:"scooter", ms:"skuter", zh:"小型摩托车"},
{topic:"Transport", en:"ambulance", ms:"ambulans", zh:"救护车"},
{topic:"Places", en:"library", ms:"perpustakaan", zh:"图书馆"},
{topic:"Places", en:"bank", ms:"bank", zh:"银行"},
{topic:"Places", en:"temple", ms:"kuil", zh:"庙宇"},
{topic:"Places", en:"farm", ms:"ladang", zh:"农场"},
{topic:"Places", en:"factory", ms:"kilang", zh:"工厂"},
{topic:"Sports", en:"badminton", ms:"badminton", zh:"羽毛球"},
{topic:"Sports", en:"hockey", ms:"hoki", zh:"曲棍球"},
{topic:"Sports", en:"tennis", ms:"tenis", zh:"网球"},
{topic:"Sports", en:"cycling", ms:"berbasikal", zh:"骑自行车"},
{topic:"Weather", en:"breeze", ms:"bayu", zh:"微风"},
{topic:"Weather", en:"humid", ms:"lembap", zh:"潮湿"},
{topic:"Weather", en:"frost", ms:"fros", zh:"霜"},
{topic:"Food", en:"sandwich", ms:"sandwic", zh:"三明治"},
{topic:"Food", en:"burger", ms:"burger", zh:"汉堡"},
{topic:"Food", en:"pizza", ms:"piza", zh:"比萨"},
{topic:"Food", en:"sausage", ms:"sosej", zh:"香肠"},
{topic:"Food", en:"pasta", ms:"pasta", zh:"意大利面"},
{topic:"Food", en:"salad", ms:"salad", zh:"沙拉"},
{topic:"Drinks", en:"coffee", ms:"kopi", zh:"咖啡"},
{topic:"Household Items", en:"fan", ms:"kipas", zh:"风扇"},
{topic:"Clothes", en:"jacket", ms:"jaket", zh:"夹克"},
{topic:"Clothes", en:"scarf", ms:"selendang", zh:"围巾"},
{topic:"Clothes", en:"glove", ms:"sarung tangan", zh:"手套"},
{topic:"Clothes", en:"belt", ms:"tali pinggang", zh:"皮带"},
{topic:"Clothes", en:"skirt", ms:"skirt", zh:"裙子"},
{topic:"Shapes", en:"heart", ms:"hati", zh:"心形"},
{topic:"Directions", en:"north", ms:"utara", zh:"北"},
{topic:"Directions", en:"south", ms:"selatan", zh:"南"},
{topic:"Animals", en:"kangaroo", ms:"kanggaru", zh:"袋鼠"},
{topic:"Animals", en:"panda", ms:"panda", zh:"熊猫"},
{topic:"Animals", en:"koala", ms:"koala", zh:"考拉"},
{topic:"Animals", en:"giraffe", ms:"zirafah", zh:"长颈鹿"},
{topic:"Animals", en:"crocodile", ms:"buaya", zh:"鳄鱼"},
{topic:"Animals", en:"squirrel", ms:"tupai", zh:"松鼠"},
{topic:"Animals", en:"hedgehog", ms:"landak", zh:"刺猬"},
{topic:"Animals", en:"fox", ms:"rubah", zh:"狐狸"},
{topic:"Animals", en:"wolf", ms:"serigala", zh:"狼"},
{topic:"Animals", en:"swan", ms:"angsa", zh:"天鹅"},
{topic:"Animals", en:"flamingo", ms:"flamingo", zh:"火烈鸟"},
{topic:"Animals", en:"ladybug", ms:"kumbang", zh:"瓢虫"},
{topic:"Animals", en:"caterpillar", ms:"ulat", zh:"毛毛虫"},
{topic:"Animals", en:"snail", ms:"siput", zh:"蜗牛"},
{topic:"Sea Creatures", en:"dolphin", ms:"lumba-lumba", zh:"海豚"},
{topic:"Sea Creatures", en:"starfish", ms:"bintang laut", zh:"海星"},
{topic:"Sea Creatures", en:"shell", ms:"kulit kerang", zh:"贝壳"},
{topic:"Nature", en:"rainforest", ms:"hutan hujan", zh:"雨林"},
{topic:"Nature", en:"pond", ms:"kolam", zh:"池塘"},
{topic:"Nature", en:"stream", ms:"anak sungai", zh:"小溪"},
{topic:"Nature", en:"coral", ms:"batu karang", zh:"珊瑚"},
{topic:"Space", en:"comet", ms:"komet", zh:"彗星"},
{topic:"Space", en:"satellite", ms:"satelit", zh:"卫星"},
{topic:"Space", en:"galaxy", ms:"galaksi", zh:"银河系"},
{topic:"Seasons", en:"spring", ms:"musim bunga", zh:"春天"},
{topic:"Seasons", en:"summer", ms:"musim panas", zh:"夏天"},
{topic:"Seasons", en:"autumn", ms:"musim luruh", zh:"秋天"},
{topic:"Seasons", en:"winter", ms:"musim sejuk", zh:"冬天"},
{topic:"Celebrations", en:"festival", ms:"perayaan", zh:"节日"},
{topic:"Celebrations", en:"lantern", ms:"tanglung", zh:"灯笼"},
{topic:"Celebrations", en:"firework", ms:"bunga api", zh:"烟花"},
{topic:"Celebrations", en:"costume", ms:"kostum", zh:"服装"},
{topic:"Celebrations", en:"mask", ms:"topeng", zh:"面具"},
{topic:"Celebrations", en:"balloon", ms:"belon", zh:"气球"},
{topic:"Celebrations", en:"candle", ms:"lilin", zh:"蜡烛"},
{topic:"Celebrations", en:"birthday", ms:"hari jadi", zh:"生日"},
{topic:"Celebrations", en:"gift", ms:"hadiah", zh:"礼物"},
{topic:"Travel", en:"visa", ms:"visa", zh:"签证"},
{topic:"Travel", en:"luggage", ms:"bagasi", zh:"行李"},
{topic:"Money", en:"receipt", ms:"resit", zh:"收据"},
{topic:"Beach", en:"lighthouse", ms:"rumah api", zh:"灯塔"},
{topic:"Beach", en:"sail", ms:"layar", zh:"帆"},
{topic:"Beach", en:"canoe", ms:"kanu", zh:"独木舟"},
{topic:"Beach", en:"kayak", ms:"kayak", zh:"皮划艇"},
{topic:"Beach", en:"surfboard", ms:"papan peluncur ombak", zh:"冲浪板"},
{topic:"Playground", en:"skateboard", ms:"papan luncur", zh:"滑板"},
{topic:"Playground", en:"trampoline", ms:"trampolin", zh:"蹦床"},
{topic:"Playground", en:"seesaw", ms:"jongkang-jongkit", zh:"跷跷板"},
{topic:"Playground", en:"swing", ms:"buaian", zh:"秋千"},
{topic:"Playground", en:"sandbox", ms:"kotak pasir", zh:"沙池"},
{topic:"Animals", en:"hippopotamus", ms:"kuda nil", zh:"河马"},
{topic:"Animals", en:"leopard", ms:"harimau bintang", zh:"豹"},
{topic:"Animals", en:"cheetah", ms:"cheetah", zh:"猎豹"},
{topic:"Animals", en:"raccoon", ms:"rakun", zh:"浣熊"},
{topic:"Animals", en:"hamster", ms:"hamster", zh:"仓鼠"},
{topic:"Insects", en:"beetle", ms:"kumbang", zh:"甲虫"},
{topic:"Insects", en:"dragonfly", ms:"pepatung", zh:"蜻蜓"},
{topic:"Fruits", en:"peach", ms:"pic", zh:"桃子"},
{topic:"Fruits", en:"pear", ms:"pear", zh:"梨"},
{topic:"Fruits", en:"cherry", ms:"ceri", zh:"樱桃"},
{topic:"Vegetables", en:"broccoli", ms:"brokoli", zh:"西兰花"},
{topic:"Vegetables", en:"pumpkin", ms:"labu", zh:"南瓜"},
{topic:"Vegetables", en:"mushroom", ms:"cendawan", zh:"蘑菇"},
{topic:"Food", en:"cheese", ms:"keju", zh:"奶酪"},
{topic:"Food", en:"yogurt", ms:"yogurt", zh:"酸奶"},
{topic:"Food", en:"porridge", ms:"bubur", zh:"粥"},
{topic:"Food", en:"dumpling", ms:"dumpling", zh:"饺子"},
{topic:"Household Items", en:"sofa", ms:"sofa", zh:"沙发"},
{topic:"Household Items", en:"microwave", ms:"ketuhar gelombang mikro", zh:"微波炉"},
{topic:"Household Items", en:"wardrobe", ms:"almari pakaian", zh:"衣柜"},
{topic:"Household Items", en:"staircase", ms:"tangga", zh:"楼梯"},
{topic:"Places", en:"fence", ms:"pagar", zh:"篱笆"},
{topic:"Occupations", en:"baker", ms:"tukang roti", zh:"面包师"},
{topic:"Occupations", en:"journalist", ms:"wartawan", zh:"记者"},
{topic:"Occupations", en:"engineer", ms:"jurutera", zh:"工程师"},
{topic:"Occupations", en:"veterinarian", ms:"doktor haiwan", zh:"兽医"},
{topic:"Sports", en:"volleyball", ms:"bola tampar", zh:"排球"},
{topic:"Sports", en:"archery", ms:"memanah", zh:"射箭"},
{topic:"Nature", en:"sunrise", ms:"matahari terbit", zh:"日出"},
{topic:"Nature", en:"sunset", ms:"matahari terbenam", zh:"日落"}
,
{topic:"Actions", en:"extend", ms:"menghulurkan tangan", zh:"伸手"},
{topic:"Actions", en:"accept", ms:"menerima", zh:"接受"},
{topic:"Time", en:"moment", ms:"seketika", zh:"一阵子"},
{topic:"Actions", en:"unwrap", ms:"membuka", zh:"拆开"},
{topic:"Objects", en:"straw rope", ms:"tali jerami", zh:"草绳"},
{topic:"Actions", en:"cook rice", ms:"memasak nasi", zh:"煮饭"},
{topic:"Descriptions", en:"ripe", ms:"masak", zh:"熟"},
{topic:"Descriptions", en:"fluffy", ms:"gebu", zh:"松软"},
{topic:"Descriptions", en:"very", ms:"sangat", zh:"非常"},
{topic:"Descriptions", en:"faint", ms:"samar-samar", zh:"淡淡的"},
{topic:"Descriptions", en:"filled", ms:"dipenuhi", zh:"充满"},
{topic:"School Subjects", en:"volume", ms:"isipadu", zh:"体积"},
{topic:"Nature", en:"plant", ms:"tumbuhan", zh:"植物"},
{topic:"Descriptions", en:"deep", ms:"dalam", zh:"深"},
{topic:"Descriptions", en:"shallow", ms:"cetek", zh:"浅"},
{topic:"Weather", en:"scorching", ms:"panas terik", zh:"炎热"},
{topic:"Actions", en:"seek shade", ms:"berteduh", zh:"乘凉"},
{topic:"Nature", en:"shade", ms:"naungan hijau", zh:"绿阴"},
{topic:"Actions", en:"observe", ms:"memerhati", zh:"观察"},
{topic:"Nature", en:"cockscomb", ms:"bunga jengger ayam", zh:"鸡冠花"},
{topic:"Birds", en:"dove", ms:"merpati putih", zh:"白鸽"},
{topic:"Birds", en:"crow", ms:"gagak", zh:"乌鸦"},
{topic:"Birds", en:"swallow", ms:"burung layang-layang", zh:"燕子"},
{topic:"Actions", en:"spread", ms:"menyebarkan", zh:"传播"},
{topic:"Descriptions", en:"skill", ms:"kemahiran", zh:"本领"},
{topic:"Nature", en:"water lily", ms:"teratai", zh:"睡莲"},
{topic:"Actions", en:"drift", ms:"hanyut", zh:"漂流"},
{topic:"Questions", en:"along with", ms:"seiring dengan", zh:"随着"},
{topic:"Actions", en:"sink", ms:"tenggelam", zh:"沉"},
{topic:"Nature", en:"seedling", ms:"anak benih", zh:"幼苗"},
{topic:"Nature", en:"thorn", ms:"duri", zh:"刺"},
{topic:"Feelings", en:"cherish", ms:"menghargai", zh:"珍惜"},
{topic:"Actions", en:"practise", ms:"berlatih", zh:"练习"},
{topic:"Actions", en:"conserve", ms:"menjimatkan", zh:"节约"},
{topic:"Cleanliness", en:"scrub", ms:"menggosok", zh:"洗刷"},
{topic:"Actions", en:"waste", ms:"membazir", zh:"浪费"},
{topic:"Family", en:"descendants", ms:"keturunan", zh:"子孙"},
{topic:"Actions", en:"emit", ms:"memancarkan", zh:"散发"},
{topic:"Tools", en:"chainsaw", ms:"gergaji elektrik", zh:"电锯"},
{topic:"Objects", en:"paint", ms:"cat", zh:"油漆"},
{topic:"Clothes", en:"uniform", ms:"uniform", zh:"制服"},
{topic:"Clothes", en:"clothes", ms:"pakaian", zh:"衣裤"},
{topic:"Technology", en:"machine", ms:"mesin", zh:"机器"},
{topic:"School Subjects", en:"pass", ms:"lulus", zh:"及格"},
{topic:"Occupations", en:"fisherman", ms:"nelayan", zh:"渔夫"},
{topic:"Feelings", en:"dislike", ms:"benci", zh:"讨厌"},
{topic:"Feelings", en:"lazy", ms:"malas", zh:"懒惰"},
{topic:"Objects", en:"riddle", ms:"teka-teki", zh:"谜语"},
{topic:"Family", en:"parents", ms:"ibu bapa", zh:"父母"},
{topic:"Questions", en:"but", ms:"tetapi", zh:"却"},
{topic:"Vegetables", en:"beans", ms:"kacang", zh:"豆子"},
{topic:"Occupations", en:"vendor", ms:"penjaja", zh:"商贩"},
{topic:"Occupations", en:"craftsman", ms:"tukang", zh:"工匠"},
{topic:"Animals", en:"weasel", ms:"cerpelai", zh:"黄鼠狼"},
{topic:"Objects", en:"basket", ms:"bakul", zh:"篮子"},
{topic:"Objects", en:"medicine", ms:"ubat", zh:"药"},
{topic:"Feelings", en:"fierce", ms:"ganas", zh:"凶恶"},
{topic:"Actions", en:"step", ms:"memijak", zh:"踏"},
{topic:"Feelings", en:"clumsy", ms:"kekok", zh:"笨"},
{topic:"Feelings", en:"thirsty", ms:"dahaga", zh:"口渴"},
{topic:"Drinks", en:"drink water", ms:"minum air", zh:"喝水"},
{topic:"Feelings", en:"calm", ms:"tenang", zh:"冷静"},
{topic:"Descriptions", en:"skilful", ms:"tangan mahir", zh:"巧手"},
{topic:"Actions", en:"grasp", ms:"genggam erat", zh:"抓紧"},
{topic:"Kitchen", en:"dishes", ms:"pinggan mangkuk", zh:"碗碟"},
{topic:"Actions", en:"quarrel", ms:"bertengkar", zh:"争吵"},
{topic:"Classroom Items", en:"dictionary", ms:"kamus", zh:"词典"},
{topic:"Actions", en:"copy", ms:"menyalin", zh:"抄"},
{topic:"Descriptions", en:"race against time", ms:"berpacu dengan masa", zh:"分秒必争"},
{topic:"Descriptions", en:"diligent", ms:"rajin dan tabah", zh:"刻苦耐劳"},
{topic:"School Subjects", en:"Chinese", ms:"Bahasa Cina", zh:"华文"},
{topic:"Nature", en:"immortal", ms:"dewa", zh:"仙人"},
{topic:"Household Items", en:"wall", ms:"dinding", zh:"墙壁"},
{topic:"Feelings", en:"sincerity", ms:"keikhlasan", zh:"诚心"},
{topic:"Actions", en:"bark", ms:"menyalak", zh:"吠"},
{topic:"Places", en:"bookstore", ms:"kedai buku", zh:"书局"},
{topic:"Descriptions", en:"careful", ms:"teliti", zh:"仔细"},
{topic:"Objects", en:"hawking", ms:"seruan penjaja", zh:"叫卖声"},
{topic:"Objects", en:"ringing", ms:"bunyi loceng", zh:"铃声"},
{topic:"Occupations", en:"customer", ms:"pelanggan", zh:"顾客"},
{topic:"Objects", en:"goods", ms:"barang dagangan", zh:"货品"},
{topic:"Descriptions", en:"countless", ms:"tidak terkira", zh:"多不胜数"},
{topic:"Musical Instruments", en:"gongs and drums", ms:"gong dan gendang", zh:"锣鼓"}
,
{topic:"Descriptions", en:"fragrant", ms:"wangi", zh:"香"},
{topic:"Descriptions", en:"beautiful", ms:"indah", zh:"美丽"},
{topic:"Descriptions", en:"clear", ms:"jernih", zh:"清澈"},
{topic:"Actions", en:"need", ms:"perlu", zh:"需要"},
{topic:"Actions", en:"spill", ms:"cicir", zh:"掉落"},
{topic:"Money", en:"savings", ms:"wang simpanan", zh:"储蓄"},
{topic:"Descriptions", en:"thrifty", ms:"cermat", zh:"节俭"},
{topic:"Actions", en:"add", ms:"menambahkan", zh:"增加"},
{topic:"Safety", en:"cautious", ms:"berhati-hati", zh:"小心"},
{topic:"Descriptions", en:"finished", ms:"habis", zh:"用完"},
{topic:"Actions", en:"manage", ms:"urus", zh:"管理"},
{topic:"Money", en:"spend", ms:"belanja", zh:"花钱"},
{topic:"Money", en:"money", ms:"wang", zh:"金钱"},
{topic:"Money", en:"cash", ms:"duit", zh:"钱"},
{topic:"Time", en:"future", ms:"masa hadapan", zh:"未来"},
{topic:"Actions", en:"plan", ms:"rancang", zh:"计划"},
{topic:"Numbers", en:"total", ms:"jumlah", zh:"总数"},
{topic:"Money", en:"balance", ms:"baki", zh:"余额"},
{topic:"Money", en:"piggy bank", ms:"tabung duit", zh:"储蓄罐"},
{topic:"Community", en:"national monument", ms:"tugu negara", zh:"国家纪念碑"},
{topic:"Community", en:"patriotic", ms:"patriotik", zh:"爱国"},
{topic:"Community", en:"presented", ms:"dipersembahkan", zh:"呈献"},
{topic:"Community", en:"sacrifice", ms:"korban", zh:"牺牲"},
{topic:"Occupations", en:"soldier", ms:"anggota tentera", zh:"军人"},
{topic:"Actions", en:"struggle", ms:"juang", zh:"奋斗"},
{topic:"Questions", en:"merely", ms:"belaka", zh:"仅仅"},
{topic:"Actions", en:"remain", ms:"tinggal", zh:"留下"},
{topic:"Places", en:"area", ms:"kawasan", zh:"地区"},
{topic:"Time", en:"often", ms:"sering", zh:"常常"},
{topic:"Actions", en:"celebrate", ms:"menyambut", zh:"庆祝"},
{topic:"Food", en:"feast", ms:"menjamu selera", zh:"大饱口福"},
{topic:"Descriptions", en:"sharp", ms:"tajam", zh:"锋利"},
{topic:"Technology", en:"advanced", ms:"canggih", zh:"先进"},
{topic:"Places", en:"tower", ms:"menara", zh:"塔"},
{topic:"Numbers", en:"age", ms:"usia", zh:"年龄"},
{topic:"Transport", en:"ferry", ms:"feri", zh:"渡轮"},
{topic:"Nature", en:"seawater", ms:"air laut", zh:"海水"},
{topic:"Places", en:"located", ms:"terletak", zh:"位于"},
{topic:"Actions", en:"place", ms:"meletakkan", zh:"放置"},
{topic:"Beach", en:"sand", ms:"pasir", zh:"沙"},
{topic:"Actions", en:"visit", ms:"kunjung", zh:"探访"},
{topic:"Actions", en:"tour", ms:"mengunjungi", zh:"参观"},
{topic:"Nature", en:"scenery", ms:"pemandangan indah", zh:"美丽的风景"},
{topic:"Sea Creatures", en:"marine life", ms:"hidupan laut", zh:"海洋生物"},
{topic:"Celebrations", en:"greeting card", ms:"kad ucapan", zh:"贺卡"},
{topic:"Classroom Items", en:"noticeboard", ms:"papan kenyataan", zh:"布告板"},
{topic:"Classroom Items", en:"exercise book", ms:"buku latihan", zh:"练习簿"},
{topic:"Classroom Items", en:"classroom", ms:"bilik darjah", zh:"教室"},
{topic:"Objects", en:"newspaper", ms:"surat khabar", zh:"报纸"},
{topic:"Time", en:"alarm clock", ms:"jam loceng", zh:"闹钟"},
{topic:"Places", en:"swimming pool", ms:"kolam renang", zh:"游泳池"},
{topic:"Time", en:"wristwatch", ms:"jam tangan", zh:"手表"},
{topic:"Insects", en:"mosquito larvae", ms:"jejentik", zh:"孑孓"},
{topic:"Classroom Items", en:"blackboard", ms:"papan tulis", zh:"黑板"},
{topic:"Celebrations", en:"Teachers' Day", ms:"hari guru", zh:"教师节"},
{topic:"Occupations", en:"class teacher", ms:"guru kelas", zh:"班主任"},
{topic:"Occupations", en:"headmaster", ms:"guru besar", zh:"校长"},
{topic:"School", en:"monitor", ms:"ketua kelas", zh:"班长"},
{topic:"Sports", en:"competition", ms:"pertandingan", zh:"比赛"},
{topic:"Hobbies", en:"interest", ms:"minat", zh:"兴趣"},
{topic:"Actions", en:"organise", ms:"mengadakan", zh:"举办"},
{topic:"Actions", en:"participate", ms:"menyertai", zh:"参加"},
{topic:"Feelings", en:"caring", ms:"prihatin", zh:"关心"},
{topic:"Actions", en:"encourage", ms:"menggalakkan", zh:"鼓励"},
{topic:"Health", en:"problem", ms:"masalah", zh:"问题"},
{topic:"Places", en:"situated", ms:"berada", zh:"处于"},
{topic:"Animals", en:"lay eggs", ms:"bertelur", zh:"下蛋"},
{topic:"Animals", en:"female", ms:"betina", zh:"雌性"},
{topic:"Animals", en:"male", ms:"jantan", zh:"雄性"},
{topic:"Community", en:"youth", ms:"pemuda", zh:"青年"},
{topic:"Feelings", en:"arrogant", ms:"sombong", zh:"傲慢"},
{topic:"Food", en:"palm sap", ms:"nira", zh:"棕榈汁"},
{topic:"Nature", en:"rattan", ms:"rotan", zh:"藤"},
{topic:"Places", en:"cape", ms:"tanjung", zh:"海角"},
{topic:"Feelings", en:"shy", ms:"malu", zh:"害羞"},
{topic:"Food", en:"entertain", ms:"jamu", zh:"款待"},
{topic:"Food", en:"rendang", ms:"rendang", zh:"仁当"},
{topic:"Food", en:"raw", ms:"mentah", zh:"生的"},
{topic:"Food", en:"crispy", ms:"rangup", zh:"脆"},
{topic:"Feelings", en:"believe", ms:"percaya", zh:"相信"},
{topic:"Actions", en:"enjoy", ms:"menikmati", zh:"享受"},
{topic:"Actions", en:"pray", ms:"sembahyang", zh:"祈祷"},
{topic:"Descriptions", en:"traditional", ms:"tradisional", zh:"传统"},
{topic:"Community", en:"guest", ms:"tetamu", zh:"客人"},
{topic:"Recycling", en:"recycle", ms:"kitar semula", zh:"回收"},
{topic:"Recycling", en:"second-hand", ms:"terpakai", zh:"用过的"},
{topic:"Actions", en:"wrap", ms:"membalut", zh:"包裹"},
{topic:"Actions", en:"invent", ms:"mereka cipta", zh:"发明"},
{topic:"Art", en:"creative", ms:"kreatif", zh:"有创意"},
{topic:"Art", en:"frame", ms:"bingkai", zh:"相框"},
{topic:"Reading", en:"bookmark", ms:"penanda buku", zh:"书签"},
{topic:"Actions", en:"create", ms:"mencipta", zh:"创造"},
{topic:"Directions", en:"beside", ms:"sebelah", zh:"旁边"},
{topic:"Numbers", en:"every", ms:"setiap", zh:"每个"},
{topic:"Actions", en:"produce", ms:"menghasilkan", zh:"生产"},
{topic:"Places", en:"exists", ms:"terdapat", zh:"存在"},
{topic:"Objects", en:"material", ms:"bahan", zh:"材料"},
{topic:"Actions", en:"use", ms:"menggunakan", zh:"使用"},
{topic:"Tools", en:"tool", ms:"alat", zh:"工具"},
{topic:"Beach", en:"sandcastle", ms:"istana pasir", zh:"沙堡"},
{topic:"Time", en:"holiday", ms:"cuti", zh:"假期"},
{topic:"Body", en:"skeleton", ms:"rangka", zh:"骨骼"},
{topic:"Community", en:"human", ms:"manusia", zh:"人类"},
{topic:"Animals", en:"lizard", ms:"cicak", zh:"蜥蜴"},
{topic:"Greetings", en:"no problem", ms:"tiada masalah", zh:"没问题"},
{topic:"Greetings", en:"bravo", ms:"syabas", zh:"做得好"},
{topic:"Greetings", en:"here you are", ms:"ini dia", zh:"给你"},
{topic:"Greetings", en:"great idea", ms:"idea yang bagus", zh:"好主意"}
,
{topic:"Actions", en:"chase", ms:"mengejar", zh:"追"},
{topic:"Actions", en:"cheer", ms:"bersorak", zh:"欢呼"},
{topic:"Actions", en:"chew", ms:"mengunyah", zh:"嚼"},
{topic:"Actions", en:"clap", ms:"bertepuk tangan", zh:"拍手"},
{topic:"Actions", en:"collect", ms:"mengumpul", zh:"收集"},
{topic:"Actions", en:"compare", ms:"membandingkan", zh:"比较"},
{topic:"Actions", en:"cross", ms:"melintas", zh:"穿过"},
{topic:"Actions", en:"scratch", ms:"menggaru", zh:"挠"},
{topic:"Actions", en:"dig", ms:"menggali", zh:"挖"},
{topic:"Actions", en:"dive", ms:"menyelam", zh:"潜水"},
{topic:"Actions", en:"explore", ms:"meneroka", zh:"探索"},
{topic:"Actions", en:"feed", ms:"memberi makan", zh:"喂"},
{topic:"Actions", en:"float", ms:"terapung", zh:"漂浮"},
{topic:"Actions", en:"guess", ms:"meneka", zh:"猜"},
{topic:"Actions", en:"hurry", ms:"bergegas", zh:"赶快"},
{topic:"Actions", en:"kiss", ms:"mencium", zh:"亲吻"},
{topic:"Actions", en:"lend", ms:"meminjamkan", zh:"借出"},
{topic:"Actions", en:"lock", ms:"mengunci", zh:"锁"},
{topic:"Actions", en:"measure", ms:"mengukur", zh:"测量"},
{topic:"Actions", en:"melt", ms:"mencair", zh:"融化"},
{topic:"Actions", en:"nod", ms:"mengangguk", zh:"点头"},
{topic:"Actions", en:"pack", ms:"mengemas", zh:"打包"},
{topic:"Actions", en:"peel", ms:"mengupas", zh:"剥"},
{topic:"Actions", en:"protect", ms:"melindungi", zh:"保护"},
{topic:"Actions", en:"rescue", ms:"menyelamatkan", zh:"营救"},
{topic:"Actions", en:"shake", ms:"menggoncang", zh:"摇晃"},
{topic:"Actions", en:"sneeze", ms:"bersin", zh:"打喷嚏"},
{topic:"Actions", en:"stir", ms:"mengacau", zh:"搅拌"},
{topic:"Actions", en:"sweep", ms:"menyapu", zh:"扫地"},
{topic:"Actions", en:"yawn", ms:"menguap", zh:"打哈欠"},

  // Additional trilingual vocabulary for the 1,000-entry milestone.
  {topic:"Animals", en:"otter", ms:"memerang", zh:"水獭"},
  {topic:"Animals", en:"Malayan tapir", ms:"tenuk", zh:"马来貘"},
  {topic:"Animals", en:"pangolin", ms:"tenggiling", zh:"穿山甲"},
  {topic:"Animals", en:"orangutan", ms:"orang utan", zh:"红毛猩猩"},
  {topic:"Animals", en:"gibbon", ms:"ungka", zh:"长臂猿"},
  {topic:"Animals", en:"bat", ms:"kelawar", zh:"蝙蝠"},
  {topic:"Animals", en:"chameleon", ms:"sesumpah", zh:"变色龙"},
  {topic:"Farm Animals", en:"buffalo", ms:"kerbau", zh:"水牛"},
  {topic:"Farm Animals", en:"quail", ms:"burung puyuh", zh:"鹌鹑"},
  {topic:"Birds", en:"hornbill", ms:"burung enggang", zh:"犀鸟"},
  {topic:"Birds", en:"kingfisher", ms:"burung pekaka", zh:"翠鸟"},
  {topic:"Birds", en:"woodpecker", ms:"burung belatuk", zh:"啄木鸟"},
  {topic:"Birds", en:"myna", ms:"burung tiung", zh:"八哥"},
  {topic:"Birds", en:"ostrich", ms:"burung unta", zh:"鸵鸟"},
  {topic:"Birds", en:"pelican", ms:"burung undan", zh:"鹈鹕"},
  {topic:"Sea Creatures", en:"seahorse", ms:"kuda laut", zh:"海马"},
  {topic:"Sea Creatures", en:"jellyfish", ms:"obor-obor", zh:"水母"},
  {topic:"Sea Creatures", en:"stingray", ms:"ikan pari", zh:"魟鱼"},
  {topic:"Sea Creatures", en:"squid", ms:"sotong", zh:"鱿鱼"},
  {topic:"Sea Creatures", en:"lobster", ms:"udang kara", zh:"龙虾"},
  {topic:"Sea Creatures", en:"oyster", ms:"tiram", zh:"牡蛎"},
  {topic:"Sea Creatures", en:"mussel", ms:"kupang", zh:"贻贝"},
  {topic:"Sea Creatures", en:"dugong", ms:"duyung", zh:"儒艮"},
  {topic:"Sea Creatures", en:"sea cucumber", ms:"gamat", zh:"海参"},
  {topic:"Sea Creatures", en:"anchovy", ms:"ikan bilis", zh:"凤尾鱼"},
  {topic:"Insects", en:"grasshopper", ms:"belalang", zh:"蚱蜢"},
  {topic:"Insects", en:"firefly", ms:"kelip-kelip", zh:"萤火虫"},
  {topic:"Insects", en:"termite", ms:"anai-anai", zh:"白蚁"},
  {topic:"Insects", en:"moth", ms:"rama-rama malam", zh:"蛾子"},
  {topic:"Insects", en:"praying mantis", ms:"belalang sembah", zh:"螳螂"},
  {topic:"Fruits", en:"mangosteen", ms:"manggis", zh:"山竹"},
  {topic:"Fruits", en:"rambutan", ms:"rambutan", zh:"红毛丹"},
  {topic:"Fruits", en:"star fruit", ms:"belimbing", zh:"杨桃"},
  {topic:"Fruits", en:"jackfruit", ms:"nangka", zh:"菠萝蜜"},
  {topic:"Fruits", en:"pomelo", ms:"limau bali", zh:"柚子"},
  {topic:"Fruits", en:"dragon fruit", ms:"buah naga", zh:"火龙果"},
  {topic:"Fruits", en:"longan", ms:"longan", zh:"龙眼"},
  {topic:"Fruits", en:"lychee", ms:"laici", zh:"荔枝"},
  {topic:"Fruits", en:"soursop", ms:"durian belanda", zh:"刺果番荔枝"},
  {topic:"Vegetables", en:"okra", ms:"bendi", zh:"秋葵"},
  {topic:"Vegetables", en:"eggplant", ms:"terung", zh:"茄子"},
  {topic:"Vegetables", en:"radish", ms:"lobak putih", zh:"白萝卜"},
  {topic:"Vegetables", en:"celery", ms:"saderi", zh:"西芹"},
  {topic:"Vegetables", en:"lettuce", ms:"selada", zh:"生菜"},
  {topic:"Vegetables", en:"water spinach", ms:"kangkung", zh:"空心菜"},
  {topic:"Vegetables", en:"bitter gourd", ms:"peria", zh:"苦瓜"},
  {topic:"Vegetables", en:"long bean", ms:"kacang panjang", zh:"豇豆"},
  {topic:"Vegetables", en:"bean sprout", ms:"tauge", zh:"豆芽"},
  {topic:"Vegetables", en:"cauliflower", ms:"kubis bunga", zh:"花椰菜"},
  {topic:"Vegetables", en:"lotus root", ms:"akar teratai", zh:"莲藕"},
  {topic:"Food", en:"tofu", ms:"tauhu", zh:"豆腐"},
  {topic:"Food", en:"peanut", ms:"kacang tanah", zh:"花生"},
  {topic:"Food", en:"cashew nut", ms:"kacang gajus", zh:"腰果"},
  {topic:"Food", en:"sesame", ms:"bijan", zh:"芝麻"},
  {topic:"Food", en:"ginger", ms:"halia", zh:"生姜"},
  {topic:"Food", en:"turmeric", ms:"kunyit", zh:"姜黄"},
  {topic:"Food", en:"lemongrass", ms:"serai", zh:"香茅"},
  {topic:"Food", en:"cinnamon", ms:"kayu manis", zh:"肉桂"},
  {topic:"Food", en:"tamarind", ms:"asam jawa", zh:"罗望子"},
  {topic:"Food", en:"vermicelli", ms:"bihun", zh:"米粉"},
  {topic:"Food", en:"prawn cracker", ms:"keropok udang", zh:"虾片"},
  {topic:"Food", en:"rice cracker", ms:"keropok beras", zh:"米饼"},
  {topic:"Kitchen", en:"chopping board", ms:"papan pemotong", zh:"砧板"},
  {topic:"Kitchen", en:"rolling pin", ms:"penggelek doh", zh:"擀面杖"},
  {topic:"Kitchen", en:"whisk", ms:"pemukul telur", zh:"打蛋器"},
  {topic:"Kitchen", en:"ladle", ms:"senduk sup", zh:"汤勺"},
  {topic:"Kitchen", en:"grater", ms:"pemarut makanan", zh:"刨丝器"},
  {topic:"Kitchen", en:"rice cooker", ms:"periuk nasi elektrik", zh:"电饭锅"},
  {topic:"Kitchen", en:"ice tray", ms:"dulang ais", zh:"冰格"},
  {topic:"Kitchen", en:"measuring cup", ms:"cawan penyukat", zh:"量杯"},
  {topic:"Household Items", en:"doormat", ms:"alas pintu", zh:"门垫"},
  {topic:"Household Items", en:"doorbell", ms:"loceng pintu", zh:"门铃"},
  {topic:"Household Items", en:"bookshelf", ms:"rak buku", zh:"书架"},
  {topic:"Household Items", en:"clothes peg", ms:"penyepit baju", zh:"晾衣夹"},
  {topic:"Household Items", en:"laundry basket", ms:"bakul pakaian", zh:"洗衣篮"},
  {topic:"Household Items", en:"dustpan", ms:"penyodok sampah", zh:"簸箕"},
  {topic:"Household Items", en:"hammock", ms:"buaian kain", zh:"吊床"},
  {topic:"Household Items", en:"mosquito net", ms:"kelambu", zh:"蚊帐"},
  {topic:"Household Items", en:"sewing machine", ms:"mesin jahit", zh:"缝纫机"},
  {topic:"Household Items", en:"ceiling", ms:"siling", zh:"天花板"},
  {topic:"Tools", en:"spade", ms:"penyodok tanah", zh:"铁锹"},
  {topic:"Tools", en:"rake", ms:"pencakar daun", zh:"耙子"},
  {topic:"Tools", en:"pliers", ms:"playar", zh:"钳子"},
  {topic:"Tools", en:"file", ms:"kikir", zh:"锉刀"},
  {topic:"Tools", en:"sandpaper", ms:"kertas pasir", zh:"砂纸"},
  {topic:"Tools", en:"wheelbarrow", ms:"kereta sorong", zh:"独轮手推车"},
  {topic:"Tools", en:"paint roller", ms:"penggelek cat", zh:"油漆滚筒"},
  {topic:"Tools", en:"tape measure", ms:"pita ukur", zh:"卷尺"},
  {topic:"Tools", en:"watering can", ms:"bekas penyiram tanaman", zh:"浇水壶"},
  {topic:"Transport", en:"cable car", ms:"kereta kabel", zh:"缆车"},
  {topic:"Transport", en:"rickshaw", ms:"beca", zh:"人力三轮车"},
  {topic:"Transport", en:"sailboat", ms:"perahu layar", zh:"帆船"},
  {topic:"Transport", en:"tram", ms:"trem", zh:"有轨电车"},
  {topic:"Transport", en:"tow truck", ms:"trak tunda", zh:"拖车"},
  {topic:"Transport", en:"hot-air balloon", ms:"belon udara panas", zh:"热气球"},
  {topic:"Transport", en:"monorail", ms:"monorel", zh:"单轨列车"},
  {topic:"Nature", en:"mangrove", ms:"pokok bakau", zh:"红树"},
  {topic:"Nature", en:"bamboo shoot", ms:"rebung", zh:"竹笋"},
  {topic:"Nature", en:"fern", ms:"paku pakis", zh:"蕨类植物"},
  {topic:"Nature", en:"moss", ms:"lumut", zh:"苔藓"},
  {topic:"Nature", en:"vine", ms:"tumbuhan menjalar", zh:"藤蔓"},
  {topic:"Nature", en:"petal", ms:"kelopak bunga", zh:"花瓣"},
  {topic:"Nature", en:"pollen", ms:"debunga", zh:"花粉"},
  {topic:"Nature", en:"tree stump", ms:"tunggul pokok", zh:"树桩"},
  {topic:"Nature", en:"pebble", ms:"batu kerikil", zh:"小石子"},
  {topic:"Nature", en:"sand dune", ms:"bukit pasir", zh:"沙丘"},
  {topic:"Nature", en:"peninsula", ms:"semenanjung", zh:"半岛"},
  {topic:"Nature", en:"estuary", ms:"muara sungai", zh:"河口"},
  {topic:"Nature", en:"meadow", ms:"padang rumput", zh:"草地"},
  {topic:"Nature", en:"tide", ms:"pasang surut", zh:"潮汐"},
  {topic:"Weather", en:"dew", ms:"embun", zh:"露水"},
  {topic:"Weather", en:"hail", ms:"hujan batu", zh:"冰雹"},
  {topic:"Weather", en:"monsoon", ms:"monsun", zh:"季风"},
  {topic:"Weather", en:"drizzle", ms:"hujan renyai", zh:"毛毛雨"},
  {topic:"Weather", en:"drought", ms:"kemarau", zh:"干旱"},
  {topic:"Weather", en:"flood", ms:"banjir", zh:"洪水"},
  {topic:"Space", en:"asteroid", ms:"asteroid", zh:"小行星"},
  {topic:"Space", en:"meteorite", ms:"meteorit", zh:"陨石"},
  {topic:"Space", en:"crater", ms:"kawah hentaman", zh:"撞击坑"},
  {topic:"Space", en:"space station", ms:"stesen angkasa", zh:"空间站"},
  {topic:"Space", en:"solar panel", ms:"panel suria", zh:"太阳能板"},
  {topic:"Space", en:"constellation", ms:"buruj", zh:"星座"},
  {topic:"Space", en:"lunar eclipse", ms:"gerhana bulan", zh:"月食"},
  {topic:"Musical Instruments", en:"harmonica", ms:"harmonika", zh:"口琴"},
  {topic:"Musical Instruments", en:"tambourine", ms:"tamborin", zh:"铃鼓"},
  {topic:"Musical Instruments", en:"accordion", ms:"akordion", zh:"手风琴"},
  {topic:"Musical Instruments", en:"cymbals", ms:"simbal", zh:"铜钹"},
  {topic:"Musical Instruments", en:"xylophone", ms:"xilofon", zh:"木琴"},
  {topic:"Musical Instruments", en:"trumpet", ms:"trompet", zh:"小号"},

  // Lower-primary classroom, home and play vocabulary (word games only).
  {"topic":"Directions","en":"underneath","ms":"di bawah","zh":"底下","wordGamesOnly":true},
  {"topic":"Directions","en":"behind","ms":"di belakang","zh":"后面","wordGamesOnly":true},
  {"topic":"Directions","en":"in front of","ms":"di hadapan","zh":"前面","wordGamesOnly":true},
  {"topic":"Directions","en":"between","ms":"di antara","zh":"在两者之间","wordGamesOnly":true},
  {"topic":"Directions","en":"nearby","ms":"berdekatan","zh":"附近","wordGamesOnly":true},
  {"topic":"Directions","en":"across from","ms":"di seberang","zh":"在对面","wordGamesOnly":true},
  {"topic":"Directions","en":"indoors","ms":"di dalam bangunan","zh":"在室内","wordGamesOnly":true},
  {"topic":"Directions","en":"outdoors","ms":"di luar bangunan","zh":"在室外","wordGamesOnly":true},
  {"topic":"Directions","en":"towards","ms":"menghala ke","zh":"朝着","wordGamesOnly":true},
  {"topic":"Directions","en":"next to the desk","ms":"di sisi meja","zh":"在桌子旁","wordGamesOnly":true},
  {"topic":"Directions","en":"in the middle","ms":"di tengah-tengah","zh":"在中间","wordGamesOnly":true},
  {"topic":"Directions","en":"on the shelf","ms":"di atas rak","zh":"在架子上","wordGamesOnly":true},
  {"topic":"Family","en":"we","ms":"kita","zh":"我们","wordGamesOnly":true},
  {"topic":"Family","en":"they","ms":"mereka","zh":"他们","wordGamesOnly":true},
  {"topic":"Family","en":"ourselves","ms":"diri kita sendiri","zh":"我们自己","wordGamesOnly":true},
  {"topic":"Family","en":"yourself","ms":"diri sendiri","zh":"你自己","wordGamesOnly":true},
  {"topic":"Family","en":"each other","ms":"satu sama lain","zh":"彼此","wordGamesOnly":true},
  {"topic":"Family","en":"both of us","ms":"kami berdua","zh":"我们俩","wordGamesOnly":true},
  {"topic":"Family","en":"all of us","ms":"kita semua","zh":"我们大家","wordGamesOnly":true},
  {"topic":"Family","en":"my turn","ms":"giliran saya","zh":"轮到我","wordGamesOnly":true},
  {"topic":"Family","en":"your turn","ms":"giliran kamu","zh":"轮到你","wordGamesOnly":true},
  {"topic":"Family","en":"my own things","ms":"barang saya sendiri","zh":"我自己的东西","wordGamesOnly":true},
  {"topic":"Family","en":"hers","ms":"miliknya","zh":"她的","wordGamesOnly":true},
  {"topic":"Family","en":"someone","ms":"seseorang","zh":"某人","wordGamesOnly":true},
  {"topic":"Family","en":"both of them","ms":"mereka berdua","zh":"他们俩","wordGamesOnly":true},
  {"topic":"Actions","en":"point to","ms":"tunjuk ke arah","zh":"指向","wordGamesOnly":true},
  {"topic":"Actions","en":"put away","ms":"simpan di tempatnya","zh":"收起来","wordGamesOnly":true},
  {"topic":"Actions","en":"give back","ms":"pulangkan","zh":"归还","wordGamesOnly":true},
  {"topic":"Actions","en":"take turns","ms":"bergilir-gilir","zh":"轮流","wordGamesOnly":true},
  {"topic":"Actions","en":"ask permission","ms":"minta kebenaran","zh":"征求同意","wordGamesOnly":true},
  {"topic":"Actions","en":"tidy the desk","ms":"kemas meja","zh":"整理桌子","wordGamesOnly":true},
  {"topic":"Actions","en":"open the window","ms":"buka tingkap","zh":"打开窗户","wordGamesOnly":true},
  {"topic":"Actions","en":"close the gate","ms":"tutup pagar","zh":"关上大门","wordGamesOnly":true},
  {"topic":"Actions","en":"fill up a cup","ms":"penuhkan cawan","zh":"装满杯子","wordGamesOnly":true},
  {"topic":"Actions","en":"wash your hands","ms":"basuh tangan","zh":"洗手","wordGamesOnly":true},
  {"topic":"Actions","en":"pick up litter","ms":"kutip sampah","zh":"捡垃圾","wordGamesOnly":true},
  {"topic":"Actions","en":"take a step back","ms":"undur selangkah","zh":"后退一步","wordGamesOnly":true},
  {"topic":"Actions","en":"read aloud","ms":"baca dengan kuat","zh":"大声朗读","wordGamesOnly":true},
  {"topic":"Actions","en":"draw a line","ms":"lukis garisan","zh":"画一条线","wordGamesOnly":true},
  {"topic":"Actions","en":"pack your bag","ms":"kemas beg","zh":"收拾书包","wordGamesOnly":true},
  {"topic":"Actions","en":"walk quietly","ms":"berjalan dengan senyap","zh":"静静地走","wordGamesOnly":true},
  {"topic":"Actions","en":"cross the road","ms":"melintas jalan raya","zh":"过马路","wordGamesOnly":true},
  {"topic":"Actions","en":"fold the paper","ms":"lipat kertas","zh":"折纸","wordGamesOnly":true},
  {"topic":"Actions","en":"water the plants","ms":"siram tanaman","zh":"给植物浇水","wordGamesOnly":true},
  {"topic":"Classroom Items","en":"one sheet of paper","ms":"sehelai kertas","zh":"一张纸","wordGamesOnly":true},
  {"topic":"Classroom Items","en":"two sticks of chalk","ms":"dua batang kapur tulis","zh":"两支粉笔","wordGamesOnly":true},
  {"topic":"Classroom Items","en":"one pencil","ms":"sebatang pensel","zh":"一支铅笔","wordGamesOnly":true},
  {"topic":"Clothes","en":"a pair of shoes","ms":"sepasang kasut","zh":"一双鞋","wordGamesOnly":true},
  {"topic":"Animals","en":"one cat","ms":"seekor kucing","zh":"一只猫","wordGamesOnly":true},
  {"topic":"Nature","en":"one tree","ms":"sebatang pokok","zh":"一棵树","wordGamesOnly":true},
  {"topic":"Household Items","en":"one chair","ms":"sebuah kerusi","zh":"一把椅子","wordGamesOnly":true},
  {"topic":"Classroom Items","en":"one schoolbag","ms":"sebuah beg sekolah","zh":"一个书包","wordGamesOnly":true},
  {"topic":"Food","en":"a bunch of bananas","ms":"sesikat pisang","zh":"一串香蕉","wordGamesOnly":true},
  {"topic":"Nature","en":"one leaf","ms":"sehelai daun","zh":"一片树叶","wordGamesOnly":true},
  {"topic":"Time","en":"at once","ms":"serta-merta","zh":"立刻","wordGamesOnly":true},
  {"topic":"Time","en":"next week","ms":"minggu depan","zh":"下星期","wordGamesOnly":true},
  {"topic":"Time","en":"just now","ms":"sebentar tadi","zh":"刚才","wordGamesOnly":true},
  {"topic":"Greetings","en":"please come in","ms":"sila masuk","zh":"请进来","wordGamesOnly":true},
  {"topic":"Descriptions","en":"even though","ms":"walaupun","zh":"尽管","wordGamesOnly":true},
  {"topic":"Descriptions","en":"so that","ms":"supaya","zh":"以便","wordGamesOnly":true},
  {"topic":"Word Types","en":"eleven","ms":"sebelas","zh":"十一","wordGamesOnly":true},
  {"topic":"Word Types","en":"twelve","ms":"dua belas","zh":"十二","wordGamesOnly":true},
  {"topic":"Word Types","en":"thirteen","ms":"tiga belas","zh":"十三","wordGamesOnly":true},
  {"topic":"Word Types","en":"fourteen","ms":"empat belas","zh":"十四","wordGamesOnly":true},
  {"topic":"Word Types","en":"fifteen","ms":"lima belas","zh":"十五","wordGamesOnly":true},
  {"topic":"Word Types","en":"sixteen","ms":"enam belas","zh":"十六","wordGamesOnly":true},
  {"topic":"Word Types","en":"seventeen","ms":"tujuh belas","zh":"十七","wordGamesOnly":true},
  {"topic":"Word Types","en":"eighteen","ms":"lapan belas","zh":"十八","wordGamesOnly":true},
  {"topic":"Word Types","en":"nineteen","ms":"sembilan belas","zh":"十九","wordGamesOnly":true},
  {"topic":"Word Types","en":"twenty","ms":"dua puluh","zh":"二十","wordGamesOnly":true},
  {"topic":"Word Types","en":"because","ms":"kerana","zh":"因为","wordGamesOnly":true},
  {"topic":"Word Types","en":"although","ms":"meskipun","zh":"虽然","wordGamesOnly":true},
  {"topic":"Word Types","en":"unless","ms":"kecuali jika","zh":"除非","wordGamesOnly":true},
  {"topic":"Word Types","en":"as soon as","ms":"sebaik sahaja","zh":"一旦","wordGamesOnly":true},
  {"topic":"Word Types","en":"whether","ms":"sama ada","zh":"是否","wordGamesOnly":true},
  {"topic":"Word Types","en":"provided that","ms":"dengan syarat","zh":"只要","wordGamesOnly":true},
  {"topic":"Word Types","en":"or else","ms":"jika tidak","zh":"要不然","wordGamesOnly":true},
  {"topic":"Word Types","en":"meanwhile","ms":"sementara itu","zh":"与此同时","wordGamesOnly":true},
  {"topic":"Word Types","en":"until","ms":"sehinggalah","zh":"直到","wordGamesOnly":true},
  {"topic":"Word Types","en":"however","ms":"namun","zh":"然而","wordGamesOnly":true},
  {"topic":"Word Types","en":"rather than choosing","ms":"daripada memilih","zh":"与其选择","wordGamesOnly":true},
  {"topic":"Word Types","en":"even if","ms":"sekalipun","zh":"即使","wordGamesOnly":true},
  {"topic":"Word Types","en":"therefore","ms":"oleh itu","zh":"因此","wordGamesOnly":true},
  {"topic":"Word Types","en":"apart from","ms":"selain","zh":"除外","wordGamesOnly":true},
  {"topic":"Word Types","en":"except for","ms":"kecuali","zh":"除了","wordGamesOnly":true},
  {"topic":"Word Types","en":"about","ms":"tentang","zh":"关于","wordGamesOnly":true},
  {"topic":"Word Types","en":"according to","ms":"menurut","zh":"按照","wordGamesOnly":true},
  {"topic":"Word Types","en":"toward the end of","ms":"menjelang","zh":"临近","wordGamesOnly":true},
  {"topic":"Word Types","en":"via","ms":"melalui","zh":"通过","wordGamesOnly":true},
  {"topic":"Word Types","en":"regarding","ms":"mengenai","zh":"有关","wordGamesOnly":true},
  {"topic":"Word Types","en":"as for","ms":"berkenaan dengan","zh":"至于","wordGamesOnly":true},
  {"topic":"Word Types","en":"up to","ms":"sehingga","zh":"截至","wordGamesOnly":true},
  {"topic":"Word Types","en":"depending on","ms":"bergantung pada","zh":"根据","wordGamesOnly":true},
  {"topic":"Word Types","en":"based on","ms":"berdasarkan","zh":"依据","wordGamesOnly":true},
  {"topic":"Word Types","en":"for the sake of","ms":"demi","zh":"为了","wordGamesOnly":true},
  {"topic":"Word Types","en":"against","ms":"menentang","zh":"针对","wordGamesOnly":true},
  {"topic":"Word Types","en":"this","ms":"ini","zh":"这个","wordGamesOnly":true},
  {"topic":"Word Types","en":"that","ms":"itu","zh":"那个","wordGamesOnly":true},
  {"topic":"Word Types","en":"these","ms":"semua yang ini","zh":"这些","wordGamesOnly":true},
  {"topic":"Word Types","en":"those","ms":"semua yang itu","zh":"那些","wordGamesOnly":true},
  {"topic":"Word Types","en":"some","ms":"beberapa","zh":"一些","wordGamesOnly":true},
  {"topic":"Word Types","en":"several","ms":"sejumlah kecil","zh":"好几个","wordGamesOnly":true},
  {"topic":"Word Types","en":"many","ms":"banyak","zh":"许多","wordGamesOnly":true},
  {"topic":"Word Types","en":"both","ms":"kedua-dua","zh":"两者","wordGamesOnly":true},
  {"topic":"Word Types","en":"another","ms":"satu lagi","zh":"另一个","wordGamesOnly":true},
  {"topic":"Word Types","en":"the remaining","ms":"selebihnya","zh":"其余","wordGamesOnly":true},
  {"topic":"Word Types","en":"whatever","ms":"apa-apa sahaja","zh":"任何","wordGamesOnly":true},
  {"topic":"Word Types","en":"gosh","ms":"alamak","zh":"天哪","wordGamesOnly":true},
  {"topic":"Word Types","en":"ouch","ms":"aduh","zh":"哎哟","wordGamesOnly":true},
  {"topic":"Word Types","en":"wow","ms":"wah","zh":"哇哦","wordGamesOnly":true},
  {"topic":"Word Types","en":"hurrah","ms":"hore","zh":"好耶","wordGamesOnly":true},
  {"topic":"Word Types","en":"yikes","ms":"aiyoyo","zh":"不好了","wordGamesOnly":true},
  {"topic":"Word Types","en":"oh no","ms":"aduhai","zh":"哎呀","wordGamesOnly":true},
  {"topic":"Word Types","en":"come on","ms":"ayuh","zh":"来吧","wordGamesOnly":true},
  {"topic":"Word Types","en":"hey","ms":"hei","zh":"喂呀","wordGamesOnly":true},
  {"topic":"Word Types","en":"phew","ms":"fuh","zh":"好险","wordGamesOnly":true},
  {"topic":"Word Types","en":"tsk","ms":"cis","zh":"啧啧","wordGamesOnly":true},
  {"topic":"Word Types","en":"hooray","ms":"hidup!","zh":"万岁","wordGamesOnly":true},
  {"topic":"Word Types","en":"good grief","ms":"amboi","zh":"我的天","wordGamesOnly":true},
  {"topic":"Word Types","en":"hmm","ms":"hmm","zh":"嗯嗯","wordGamesOnly":true},
  {"topic":"Word Types","en":"well, well!","ms":"eh, eh!","zh":"哟哟","wordGamesOnly":true},
  {"topic":"Word Types","en":"good afternoon","ms":"selamat tengah hari","zh":"中午好","wordGamesOnly":true},
  {"topic":"Word Types","en":"good evening","ms":"selamat petang","zh":"傍晚好","wordGamesOnly":true},
  {"topic":"Word Types","en":"good night","ms":"selamat malam","zh":"晚安","wordGamesOnly":true},
  {"topic":"Word Types","en":"see you again","ms":"jumpa lagi","zh":"再见","wordGamesOnly":true},
  {"topic":"Word Types","en":"take care","ms":"jaga diri","zh":"多保重","wordGamesOnly":true},
  {"topic":"Word Types","en":"welcome back","ms":"selamat kembali","zh":"欢迎回来","wordGamesOnly":true},
  {"topic":"Word Types","en":"excuse me","ms":"tumpang lalu","zh":"借过一下","wordGamesOnly":true},
  {"topic":"Word Types","en":"please sit down","ms":"sila duduk","zh":"请坐下","wordGamesOnly":true},
  {"topic":"Word Types","en":"slowly","ms":"perlahan-lahan","zh":"慢慢地","wordGamesOnly":true},
  {"topic":"Word Types","en":"clearly","ms":"dengan jelas","zh":"清楚地","wordGamesOnly":true},
  {"topic":"Word Types","en":"quietly","ms":"secara senyap","zh":"悄悄地","wordGamesOnly":true},
  {"topic":"Word Types","en":"carefully","ms":"dengan teliti","zh":"仔细地","wordGamesOnly":true},
  {"topic":"Word Types","en":"together","ms":"secara bersama","zh":"一起","wordGamesOnly":true},
  {"topic":"Word Types","en":"already","ms":"sudah","zh":"已经","wordGamesOnly":true},
  {"topic":"Word Types","en":"not yet","ms":"belum","zh":"尚未","wordGamesOnly":true},
  {"topic":"Word Types","en":"still","ms":"masih","zh":"仍然","wordGamesOnly":true},
  {"topic":"Word Types","en":"before (at some time)","ms":"pernah","zh":"曾经","wordGamesOnly":true},
  {"topic":"Word Types","en":"will (future)","ms":"akan","zh":"将要","wordGamesOnly":true},
  {"topic":"Word Types","en":"in progress","ms":"sedang","zh":"正在","wordGamesOnly":true},
  {"topic":"Word Types","en":"able to","ms":"dapat","zh":"能够","wordGamesOnly":true},
  {"topic":"Word Types","en":"may (allowed)","ms":"boleh","zh":"可以","wordGamesOnly":true},
  {"topic":"Word Types","en":"must","ms":"mesti","zh":"必须","wordGamesOnly":true},
  {"topic":"Word Types","en":"ought to","ms":"harus","zh":"应该","wordGamesOnly":true},
  {"topic":"Word Types","en":"intend to","ms":"hendak","zh":"打算","wordGamesOnly":true},
  {"topic":"Word Types","en":"wish to","ms":"mahu","zh":"想要","wordGamesOnly":true},
  {"topic":"Word Types","en":"a little (warm)","ms":"agak panas","zh":"有点热","wordGamesOnly":true},
  {"topic":"Word Types","en":"extremely tall","ms":"amat tinggi","zh":"极高","wordGamesOnly":true},
  {"topic":"Word Types","en":"the tastiest","ms":"paling sedap","zh":"最好吃的","wordGamesOnly":true},
  {"topic":"Word Types","en":"too heavy","ms":"terlalu berat","zh":"太重了","wordGamesOnly":true},
  {"topic":"Word Types","en":"really lovely","ms":"sungguh cantik","zh":"真漂亮","wordGamesOnly":true},
  {"topic":"Word Types","en":"very quiet","ms":"senyap sekali","zh":"非常安静","wordGamesOnly":true},
  {"topic":"Word Types","en":"awfully late","ms":"lambat benar","zh":"实在太迟","wordGamesOnly":true},
  {"topic":"Word Types","en":"truly sour","ms":"masam betul","zh":"酸得很","wordGamesOnly":true},
  {"topic":"Word Types","en":"beautiful indeed","ms":"indah nian","zh":"真美啊","wordGamesOnly":true},
  {"topic":"Word Types","en":"warm enough","ms":"cukup hangat","zh":"够暖和","wordGamesOnly":true},
  {"topic":"Word Types","en":"quite brave","ms":"agak berani","zh":"颇勇敢","wordGamesOnly":true},
  {"topic":"Word Types","en":"I am coming too","ms":"saya juga ikut","zh":"我也一起去","wordGamesOnly":true},
  {"topic":"Word Types","en":"even she knows","ms":"dia pun tahu","zh":"连她也知道","wordGamesOnly":true},
  {"topic":"Word Types","en":"just today","ms":"hari ini sahaja","zh":"只限今天","wordGamesOnly":true},
  {"topic":"Word Types","en":"it really is true","ms":"memang benar","zh":"的确是真的","wordGamesOnly":true},
  {"topic":"Word Types","en":"just two books","ms":"hanya dua buah buku","zh":"只有两本书","wordGamesOnly":true},
  {"topic":"Word Types","en":"let us try","ms":"cubalah kita","zh":"我们试试吧","wordGamesOnly":true},
  {"topic":"Word Types","en":"is it far?","ms":"jauhkah tempat itu?","zh":"那个地方远吗","wordGamesOnly":true},
  {"topic":"Word Types","en":"what else to do?","ms":"apatah daya?","zh":"还能怎么办呢","wordGamesOnly":true},
  {"topic":"Word Types","en":"right there","ms":"di situ juga","zh":"就在那儿","wordGamesOnly":true},
  {"topic":"Word Types","en":"still the same","ms":"sama jua","zh":"依旧一样","wordGamesOnly":true},
  {"topic":"Word Types","en":"only ten minutes","ms":"sepuluh minit sahaja","zh":"只有十分钟","wordGamesOnly":true},
  {"topic":"Word Types","en":"how many?","ms":"berapa?","zh":"多少","wordGamesOnly":true},
  {"topic":"Word Types","en":"since when?","ms":"sejak bila?","zh":"从什么时候起","wordGamesOnly":true},
  {"topic":"Word Types","en":"where from?","ms":"dari mana?","zh":"从哪里来","wordGamesOnly":true},
  {"topic":"Word Types","en":"where to?","ms":"ke mana?","zh":"去哪里","wordGamesOnly":true},
  {"topic":"Word Types","en":"with whom?","ms":"dengan siapa?","zh":"跟谁一起","wordGamesOnly":true},
  {"topic":"Word Types","en":"how long?","ms":"berapa lama?","zh":"多久","wordGamesOnly":true},
  {"topic":"Word Types","en":"east","ms":"timur","zh":"东方","wordGamesOnly":true},
  {"topic":"Word Types","en":"west","ms":"barat","zh":"西方","wordGamesOnly":true},
  {"topic":"Word Types","en":"the north-east","ms":"timur laut","zh":"东北","wordGamesOnly":true},
  {"topic":"Word Types","en":"the south-west","ms":"barat daya","zh":"西南","wordGamesOnly":true},
  {"topic":"Word Types","en":"the centre","ms":"bahagian tengah","zh":"中央","wordGamesOnly":true},
  {"topic":"Word Types","en":"the front","ms":"bahagian hadapan","zh":"前方","wordGamesOnly":true},
  {"topic":"Word Types","en":"the back","ms":"bahagian belakang","zh":"后方","wordGamesOnly":true},
  {"topic":"Word Types","en":"from (a place)","ms":"dari","zh":"来自某地","wordGamesOnly":true},
  {"topic":"Word Types","en":"from (a person)","ms":"daripada","zh":"从某人那里","wordGamesOnly":true},
  {"topic":"Word Types","en":"to (a person)","ms":"kepada","zh":"给某人","wordGamesOnly":true},
  {"topic":"Word Types","en":"since (a time)","ms":"sejak","zh":"自从","wordGamesOnly":true},
  {"topic":"Word Types","en":"for (a purpose)","ms":"untuk","zh":"用于","wordGamesOnly":true},
  {"topic":"Word Types","en":"with (a tool)","ms":"dengan","zh":"用某种工具","wordGamesOnly":true},
  {"topic":"Word Types","en":"here, take it","ms":"nah","zh":"喏给你","wordGamesOnly":true},
  {"topic":"Word Types","en":"hello there!","ms":"helo","zh":"你好呀","wordGamesOnly":true},
  {"topic":"Word Types","en":"oh, dear friend!","ms":"wahai sahabat!","zh":"啊亲爱的朋友","wordGamesOnly":true},
  {"topic":"Word Types","en":"twenty-one","ms":"dua puluh satu","zh":"二十一","wordGamesOnly":true},
  {"topic":"Word Types","en":"thirty","ms":"tiga puluh","zh":"三十","wordGamesOnly":true}
];
// Keep the established Sentence Builder hints and distractor vocabulary unchanged.
const WORD_BANK_SENTENCE_HINTS = WORD_BANK.filter(card=>!card.wordGamesOnly);


const MATH_QUESTION_BANK = [
  {
    id: 1,
    topic: "整数与基本运算",
    year: 1,
    scenario_zh: "小华有 17 颗弹珠，他的朋友再给他 11 颗弹珠。",
    question_zh: "小华现在一共有多少颗弹珠？",
    options: ["27", "38", "28", "29"],
    correct_index: 2,
    explanation_zh: "17 + 11 = 28。把两堆弹珠加起来就是答案。"
  },
  {"id":2,"topic":"整数与基本运算","year":1,"scenario_zh":"甲盒有 3 枚纽扣，乙盒有 5 枚纽扣。把两盒纽扣倒在一起。","question_zh":"把两盒纽扣合在一起，哪一道算式正确？","options":["5 − 3 = 2","3 + 5 = 8","5 + 5 = 10","3 + 3 = 6"],"correct_index":1,"explanation_zh":"甲盒的 3 枚和乙盒的 5 枚合成 8 枚，用加法表示：3 + 5 = 8。"},
  {"id":3,"topic":"整数与基本运算","year":1,"scenario_zh":"盘子上原有 7 块饼干，图中打叉的 3 块已经被取走。","question_zh":"打叉的饼干已取走。哪一道算式表示剩下的饼干？","options":["7 − 4 = 3","4 + 3 = 7","7 + 3 = 10","7 − 3 = 4"],"correct_index":3,"explanation_zh":"从 7 块中取走 3 块，要用减法。没有打叉的 4 块就是剩下的饼干。"},
  {"id":4,"topic":"整数与基本运算","year":1,"scenario_zh":"盒里原本有 9 枝彩笔。老师把其中 4 枝给了同学。","question_zh":"要找出盒里还剩多少枝彩笔，应该用什么算式？","options":["9 + 4","9 − 4","4 + 4","9 − 5"],"correct_index":1,"explanation_zh":"拿走的 4 枝要从原来的 9 枝中减去，所以用 9 − 4。"},
  {
    id: 5,
    topic: "整数与基本运算",
    year: 2,
    scenario_zh: "图书馆星期六借出了 452 本书，星期天借出了 379 本书。",
    question_zh: "这两天一共借出了多少本书？",
    options: ["821", "841", "831", "931"],
    correct_index: 2,
    explanation_zh: "452 + 379 = 831。把两天借出的数量相加。"
  },
  {
    id: 6,
    topic: "整数与基本运算",
    year: 2,
    scenario_zh: "图书馆星期六借出了 421 本书，星期天借出了 242 本书。",
    question_zh: "这两天一共借出了多少本书？",
    options: ["653", "673", "763", "663"],
    correct_index: 3,
    explanation_zh: "421 + 242 = 663。把两天借出的数量相加。"
  },
  {
    id: 7,
    topic: "整数与基本运算",
    year: 2,
    scenario_zh: "一个农场有 674 只鸡，农夫卖出了 242 只。",
    question_zh: "农场里现在还有多少只鸡？",
    options: ["422", "916", "432", "442"],
    correct_index: 2,
    explanation_zh: "674 - 242 = 432。原本的数量减去卖出的数量。"
  },
  {
    id: 8,
    topic: "整数与基本运算",
    year: 2,
    scenario_zh: "老师把学生分成 3 组，每组有 3 个人。",
    question_zh: "全班一共有多少个学生？",
    options: ["6", "12", "9", "10"],
    correct_index: 2,
    explanation_zh: "3 × 3 = 9。乘法就是把 3 组，每组 3 人加起来。"
  },
  {
    id: 9,
    topic: "整数与基本运算",
    year: 2,
    scenario_zh: "老师把学生分成 7 组，每组有 6 个人。",
    question_zh: "全班一共有多少个学生？",
    options: ["13", "49", "35", "42"],
    correct_index: 3,
    explanation_zh: "7 × 6 = 42。乘法就是把 7 组，每组 6 人加起来。"
  },
  {
    id: 10,
    topic: "整数与基本运算",
    year: 3,
    scenario_zh: "老师有 24 支铅笔，要平均分给 3 个学生。",
    question_zh: "每个学生可以得到多少支铅笔？",
    options: ["3", "9", "7", "8"],
    correct_index: 3,
    explanation_zh: "24 ÷ 3 = 8。把 24 平均分成 3 份，每份是 8。"
  },
  {
    id: 11,
    topic: "整数与基本运算",
    year: 3,
    scenario_zh: "老师有 77 支铅笔，要平均分给 7 个学生。",
    question_zh: "每个学生可以得到多少支铅笔？",
    options: ["7", "11", "10", "12"],
    correct_index: 1,
    explanation_zh: "77 ÷ 7 = 11。把 77 平均分成 7 份，每份是 11。"
  },
  {
    id: 12,
    topic: "整数与基本运算",
    year: 3,
    scenario_zh: "一盒饼干有 12 片，妈妈买了 3 盒。",
    question_zh: "妈妈一共买了多少片饼干？",
    options: ["48", "33", "36", "15"],
    correct_index: 2,
    explanation_zh: "12 × 3 = 36。每盒 12 片，共 3 盒，所以是 12 × 3。"
  },
  {
    id: 13,
    topic: "整数与基本运算",
    year: 3,
    scenario_zh: "一盒饼干有 38 片，妈妈买了 2 盒。",
    question_zh: "妈妈一共买了多少片饼干？",
    options: ["76", "40", "114", "74"],
    correct_index: 0,
    explanation_zh: "38 × 2 = 76。每盒 38 片，共 2 盒，所以是 38 × 2。"
  },
  {
    id: 14,
    topic: "整数与基本运算",
    year: 3,
    scenario_zh: "果园里摘了 64 个橙子，平均装进 8 个篮子里。",
    question_zh: "每个篮子里有多少个橙子？",
    options: ["8", "7", "56", "9"],
    correct_index: 0,
    explanation_zh: "64 ÷ 8 = 8。平均分配就是用除法计算。"
  },
  {
    id: 15,
    topic: "整数与基本运算",
    year: 1,
    scenario_zh: "数字 44 是一个两位数。",
    question_zh: "数字 44 十位上的数字是多少？",
    options: ["3", "7", "5", "4"],
    correct_index: 3,
    explanation_zh: "44 可以分成 4 个十和 4 个一，所以十位上的数字是 4。"
  },
  {
    id: 16,
    topic: "整数与基本运算",
    year: 2,
    scenario_zh: "数字 932 是一个三位数。",
    question_zh: "数字 932 百位上的数字是多少？",
    options: ["9", "2", "8", "3"],
    correct_index: 0,
    explanation_zh: "932 可以分成 9 个百、3 个十和 2 个一，所以百位上的数字是 9。"
  },
  {
    id: 17,
    topic: "整数与基本运算",
    year: 2,
    scenario_zh: "比较两个数字 755 和 800。",
    question_zh: "以下哪一个比较是正确的？",
    options: ["755 < 800", "755 = 800", "755 > 800", "800 < 755"],
    correct_index: 0,
    explanation_zh: "因为 800 比 755 大，所以 755 < 800 是正确的。"
  },
  {
    id: 18,
    topic: "整数与基本运算",
    year: 3,
    scenario_zh: "小明种了 5 排树，每排 4 棵。后来有 8 棵树枯萎了。",
    question_zh: "现在还有多少棵树是健康的？",
    options: ["13", "28", "20", "12"],
    correct_index: 3,
    explanation_zh: "先算 5 × 4 = 20 棵，再减去枯萎的 8 棵：20 - 8 = 12。"
  },
  {
    id: 19,
    topic: "整数与基本运算",
    year: 3,
    scenario_zh: "小明种了 9 排树，每排 3 棵。后来有 3 棵树枯萎了。",
    question_zh: "现在还有多少棵树是健康的？",
    options: ["25", "27", "24", "30"],
    correct_index: 2,
    explanation_zh: "先算 9 × 3 = 27 棵，再减去枯萎的 3 棵：27 - 3 = 24。"
  },
  {"id":20,"topic":"整数与基本运算","year":1,"scenario_zh":"盆里有 4 只玩具鸭，小安再放进去 2 只。老师把算式写成 4 □ 2 = 6。","question_zh":"方框里应该填哪个符号？","options":["＝","−","＋","×"],"correct_index":2,"explanation_zh":"再放进去表示增加，用加号，所以 4 + 2 = 6。"},
  {
    id: 21,
    topic: "分数、小数与百分比",
    year: 2,
    scenario_zh: "一个图形被平均分成 3 份，其中 2 份被涂上颜色。",
    question_zh: "涂色部分可以用哪一个分数表示？",
    options: ["1/3", "2/5", "2/3", "2/4"],
    correct_index: 2,
    explanation_zh: "图形共有 3 份（分母），涂色的有 2 份（分子），所以分数是 2/3。"
  },
  {
    id: 22,
    topic: "分数、小数与百分比",
    year: 2,
    scenario_zh: "一个图形被平均分成 6 份，其中 4 份被涂上颜色。",
    question_zh: "涂色部分可以用哪一个分数表示？",
    options: ["5/6", "4/7", "2/6", "4/6"],
    correct_index: 3,
    explanation_zh: "图形共有 6 份（分母），涂色的有 4 份（分子），所以分数是 4/6。"
  },
  {
    id: 23,
    topic: "分数、小数与百分比",
    year: 2,
    scenario_zh: "一个图形被平均分成 3 份，其中 1 份被涂上颜色。",
    question_zh: "涂色部分可以用哪一个分数表示？",
    options: ["1/3", "2/3", "1/4", "2/4"],
    correct_index: 0,
    explanation_zh: "图形共有 3 份（分母），涂色的有 1 份（分子），所以分数是 1/3。"
  },
  {
    id: 24,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "比较两个分数 5/10 和 6/10。",
    question_zh: "以下哪一个比较是正确的？",
    options: ["6/10 < 5/10", "5/10 > 6/10", "5/10 = 6/10", "5/10 < 6/10"],
    correct_index: 3,
    explanation_zh: "当分母相同时，分子越大，分数越大。因为 5 小于 6，所以 5/10 < 6/10。"
  },
  {
    id: 25,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "比较两个分数 1/6 和 4/6。",
    question_zh: "以下哪一个比较是正确的？",
    options: ["1/6 = 4/6", "1/6 > 4/6", "1/6 < 4/6", "4/6 < 1/6"],
    correct_index: 2,
    explanation_zh: "当分母相同时，分子越大，分数越大。因为 1 小于 4，所以 1/6 < 4/6。"
  },
  {
    id: 26,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "小美吃了蛋糕的 2/4，她的哥哥吃了 1/4。",
    question_zh: "他们两人一共吃了多少分之几的蛋糕？",
    options: ["2/4", "4/4", "3/8", "3/4"],
    correct_index: 3,
    explanation_zh: "分母相同时，直接把分子相加：2/4 + 1/4 = 3/4。"
  },
  {
    id: 27,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "小美吃了蛋糕的 1/5，她的哥哥吃了 2/5。",
    question_zh: "他们两人一共吃了多少分之几的蛋糕？",
    options: ["2/5", "3/5", "3/10", "4/5"],
    correct_index: 1,
    explanation_zh: "分母相同时，直接把分子相加：1/5 + 2/5 = 3/5。"
  },
  {
    id: 28,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "小数 6.8 由整数部分和小数部分组成。",
    question_zh: "数字 6.8 十分位（小数点后第一位）上的数字是多少？",
    options: ["6", "9", "1", "8"],
    correct_index: 3,
    explanation_zh: "在 6.8 中，小数点后的第一个数字 8 就是十分位上的数字。"
  },
  {
    id: 29,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "分数 5/10 需要转换成小数。",
    question_zh: "5/10 等于以下哪一个小数？",
    options: ["5.0", "50.0", "0.5", "0.05"],
    correct_index: 2,
    explanation_zh: "当分母是 10 时，分子的数字直接放在小数点后：5/10 = 0.5。"
  },
  {
    id: 30,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "小华跑了 5.2 千米，接着又跑了 3.7 千米。",
    question_zh: "小华一共跑了多少千米？",
    options: ["1.5", "9.0", "8.8", "8.9"],
    correct_index: 3,
    explanation_zh: "5.2 + 3.7 = 8.9。把两段距离的小数相加，注意对齐小数点。"
  },
  {
    id: 31,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "小华跑了 4.9 千米，接着又跑了 3.7 千米。",
    question_zh: "小华一共跑了多少千米？",
    options: ["8.5", "1.2", "8.6", "8.7"],
    correct_index: 2,
    explanation_zh: "4.9 + 3.7 = 8.6。把两段距离的小数相加，注意对齐小数点。"
  },
  {
    id: 32,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "一个图形被平均分成 2 份，其中 1 份被涂上颜色。",
    question_zh: "涂色部分是整个图形的百分之几？",
    options: ["50%", "75%", "100%", "25%"],
    correct_index: 0,
    explanation_zh: "涂色部分是 1/2，而 1/2 等于 50%，因为 50 是 100 的一半。"
  },
  {
    id: 33,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "一个图形被完全涂上颜色，没有留下空白部分。",
    question_zh: "涂色部分是整个图形的百分之几？",
    options: ["0%", "100%", "75%", "50%"],
    correct_index: 1,
    explanation_zh: "整个图形都被涂色，所以是全部，也就是 100%。"
  },
  {
    id: 34,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "班上有 12 个学生，其中 1/4 是女生。",
    question_zh: "班上有多少个女生？",
    options: ["3", "12", "9", "4"],
    correct_index: 0,
    explanation_zh: "要求 12 的 1/4，就是 12 ÷ 4 = 3。"
  },
  {
    id: 35,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "班上有 8 个学生，其中 1/2 是女生。",
    question_zh: "班上有多少个女生？",
    options: ["8", "3", "4", "5"],
    correct_index: 2,
    explanation_zh: "要求 8 的 1/2，就是 8 ÷ 2 = 4。"
  },
  {"id":36,"topic":"理财与RM货币","year":1,"scenario_zh":"小华有两枚 20 仙硬币，小安有四枚 10 仙硬币。","question_zh":"两个人的钱有什么关系？","options":["小华的钱较多","两人的钱一样多","小安的钱较多","两个人都没有钱"],"correct_index":1,"explanation_zh":"两枚 20 仙是 40 仙，四枚 10 仙也是 40 仙，所以总值相同。"},
  {"id":37,"topic":"理财与RM货币","year":1,"scenario_zh":"小梅想把一枚 20 仙硬币换成三枚硬币，总值不能改变。","question_zh":"哪三枚硬币可以换到？","options":["10 仙、10 仙、5 仙","20 仙、5 仙、5 仙","10 仙、5 仙、5 仙","5 仙、5 仙、5 仙"],"correct_index":2,"explanation_zh":"10 仙和两枚 5 仙合起来正好是 20 仙。"},
  {
    id: 38,
    topic: "理财与RM货币",
    year: 2,
    scenario_zh: "小玲买了一枝铅笔，花了 RM5.10，又买了一本笔记本，花了 RM2.10。",
    question_zh: "小玲一共花了多少钱？",
    options: ["RM3.00", "RM7.70", "RM7.20", "RM8.20"],
    correct_index: 2,
    explanation_zh: "RM5.10 + RM2.10 = RM7.20。把两样东西的价钱加起来。"
  },
  {
    id: 39,
    topic: "理财与RM货币",
    year: 2,
    scenario_zh: "小玲买了一枝铅笔，花了 RM6.55，又买了一本笔记本，花了 RM4.55。",
    question_zh: "小玲一共花了多少钱？",
    options: ["RM10.10", "RM2.00", "RM11.10", "RM11.60"],
    correct_index: 2,
    explanation_zh: "RM6.55 + RM4.55 = RM11.10。把两样东西的价钱加起来。"
  },
  {
    id: 40,
    topic: "理财与RM货币",
    year: 3,
    scenario_zh: "一件玩具售价 RM5.65，小华付了 RM6.00。",
    question_zh: "收银员应该找回多少钱？",
    options: ["RM0.54", "RM5.65", "RM0.84", "RM0.35"],
    correct_index: 3,
    explanation_zh: "RM6.00 - RM5.65 = RM0.35。找钱 = 付的钱 - 商品的价钱。"
  },
  {
    id: 41,
    topic: "理财与RM货币",
    year: 3,
    scenario_zh: "一件玩具售价 RM5.10，小华付了 RM7.00。",
    question_zh: "收银员应该找回多少钱？",
    options: ["RM5.10", "RM1.90", "RM1.38", "RM2.38"],
    correct_index: 1,
    explanation_zh: "RM7.00 - RM5.10 = RM1.90。找钱 = 付的钱 - 商品的价钱。"
  },
  {
    id: 42,
    topic: "理财与RM货币",
    year: 3,
    scenario_zh: "一件玩具售价 RM8.40，小华付了 RM11.00。",
    question_zh: "收银员应该找回多少钱？",
    options: ["RM2.11", "RM3.11", "RM8.40", "RM2.60"],
    correct_index: 3,
    explanation_zh: "RM11.00 - RM8.40 = RM2.60。找钱 = 付的钱 - 商品的价钱。"
  },
  {
    id: 43,
    topic: "理财与RM货币",
    year: 2,
    scenario_zh: "小华的储蓄罐里有 6 张 RM1 纸币。",
    question_zh: "RM6 等于多少仙？",
    options: ["60仙", "106仙", "6000仙", "600仙"],
    correct_index: 3,
    explanation_zh: "RM1 = 100仙，所以 RM6 = 6 × 100 = 600仙。"
  },
  {
    id: 44,
    topic: "理财与RM货币",
    year: 2,
    scenario_zh: "小玲的钱包里有 4 张 RM1 纸币。",
    question_zh: "RM4 等于多少仙？",
    options: ["104仙", "40仙", "400仙", "4000仙"],
    correct_index: 2,
    explanation_zh: "RM1 = 100仙，所以 RM4 = 4 × 100 = 400仙。"
  },
  {
    id: 45,
    topic: "理财与RM货币",
    year: 2,
    scenario_zh: "小明有 400 仙的硬币，想要换成令吉纸币。",
    question_zh: "400 仙可以换成多少令吉（RM）？",
    options: ["RM40", "RM4", "RM5", "RM3"],
    correct_index: 1,
    explanation_zh: "每 100 仙 = RM1，所以 400 仙 = 400 ÷ 100 = RM4。"
  },
  {
    id: 46,
    topic: "理财与RM货币",
    year: 2,
    scenario_zh: "商店的收银机里有 300 仙的硬币。",
    question_zh: "这些硬币的总值等于多少令吉（RM）？",
    options: ["RM4", "RM3", "RM2", "RM30"],
    correct_index: 1,
    explanation_zh: "每 100 仙 = RM1，所以 300 仙 = 300 ÷ 100 = RM3。"
  },
  {
    id: 47,
    topic: "理财与RM货币",
    year: 2,
    scenario_zh: "一条面包售价 RM2.51，一瓶牛奶售价 RM4.67。",
    question_zh: "以下哪一个说法是正确的？",
    options: ["面包比牛奶贵", "面包和牛奶一样贵", "无法比较", "面包比牛奶便宜"],
    correct_index: 3,
    explanation_zh: "因为 RM2.51 少于 RM4.67，所以面包比牛奶便宜。"
  },
  {
    id: 48,
    topic: "理财与RM货币",
    year: 3,
    scenario_zh: "一枝铅笔售价 RM4，小美要买 5 枝。",
    question_zh: "小美一共需要付多少钱？",
    options: ["RM15", "RM20", "RM24", "RM9"],
    correct_index: 1,
    explanation_zh: "RM4 × 5 = RM20。用单价乘以数量。"
  },
  {
    id: 49,
    topic: "理财与RM货币",
    year: 3,
    scenario_zh: "一枝铅笔售价 RM8，小美要买 2 枝。",
    question_zh: "小美一共需要付多少钱？",
    options: ["RM14", "RM16", "RM10", "RM24"],
    correct_index: 1,
    explanation_zh: "RM8 × 2 = RM16。用单价乘以数量。"
  },
  {
    id: 50,
    topic: "理财与RM货币",
    year: 3,
    scenario_zh: "小健每天储蓄 RM5，连续储蓄了 5 天。",
    question_zh: "小健一共储蓄了多少钱？",
    options: ["RM25", "RM30", "RM10", "RM20"],
    correct_index: 0,
    explanation_zh: "RM5 × 5 = RM25。每天存的钱乘以天数。"
  },
  {
    id: 51,
    topic: "时间与时刻",
    year: 1,
    scenario_zh: "时钟的时针指着 12，分针指着 12。",
    question_zh: "现在是几点钟？",
    options: ["8时正", "9时正", "12时正", "11时正"],
    correct_index: 2,
    explanation_zh: "当分针指向 12，时针指向几，就是几时正。所以现在是 12时正。"
  },
  {
    id: 52,
    topic: "时间与时刻",
    year: 1,
    scenario_zh: "时钟的时针指着 4，分针指着 12。",
    question_zh: "现在是几点钟？",
    options: ["12时正", "10时正", "1时正", "4时正"],
    correct_index: 3,
    explanation_zh: "当分针指向 12，时针指向几，就是几时正。所以现在是 4时正。"
  },
  {
    id: 53,
    topic: "时间与时刻",
    year: 2,
    scenario_zh: "时钟的时针指在 1 和 2 之间，分针指着 6。",
    question_zh: "现在是几点几分？",
    options: ["2时30分", "1时45分", "1时15分", "1时30分"],
    correct_index: 3,
    explanation_zh: "当分针指向 6，表示过了半小时，所以是 1时30分。"
  },
  {
    id: 54,
    topic: "时间与时刻",
    year: 2,
    scenario_zh: "时钟的时针指在 9 和 10 之间，分针指着 6。",
    question_zh: "现在是几点几分？",
    options: ["10时30分", "9时15分", "9时30分", "9时45分"],
    correct_index: 2,
    explanation_zh: "当分针指向 6，表示过了半小时，所以是 9时30分。"
  },
  {
    id: 55,
    topic: "时间与时刻",
    year: 2,
    scenario_zh: "时钟的时针刚过 3，分针指着 3。",
    question_zh: "现在是几点几分？",
    options: ["4时15分", "3时30分", "3时45分", "3时15分"],
    correct_index: 3,
    explanation_zh: "当分针指向 3，表示过了15分钟，所以是 3时15分。"
  },
  {
    id: 56,
    topic: "时间与时刻",
    year: 1,
    scenario_zh: "一个星期由星期一到星期日组成。",
    question_zh: "一个星期一共有多少天？",
    options: ["6天", "7天", "10天", "5天"],
    correct_index: 1,
    explanation_zh: "一个星期包括星期一、二、三、四、五、六、日，一共是7天。"
  },
  {
    id: 57,
    topic: "时间与时刻",
    year: 2,
    scenario_zh: "日历上显示了从一月到十二月的所有月份。",
    question_zh: "一年一共有多少个月？",
    options: ["24个月", "12个月", "11个月", "10个月"],
    correct_index: 1,
    explanation_zh: "一年从一月开始，到十二月结束，一共是12个月。"
  },
  {
    id: 58,
    topic: "时间与时刻",
    year: 2,
    scenario_zh: "时钟上的时针一天之内会转两圈。",
    question_zh: "一天一共有多少个小时？",
    options: ["48小时", "60小时", "12小时", "24小时"],
    correct_index: 3,
    explanation_zh: "一天从午夜开始到第二天午夜结束，一共是24小时。"
  },
  {"id":59,"topic":"时间与时刻","year":1,"scenario_zh":"钟面上绿色的针较长，指向 12；红色的针较短，指向 3。","question_zh":"要知道钟面是几时正，应该看哪一根针指着 3？","options":["绿色的长针","两根针都指着 3","红色的短针","钟上没有针指着 3"],"correct_index":2,"explanation_zh":"短针是时针，指着 3；长针指着 12，钟面表示 3 时正。"},
  {
    id: 60,
    topic: "时间与时刻",
    year: 3,
    scenario_zh: "小华在 2时正 开始做功课，在 5时正 做完。",
    question_zh: "小华一共花了多少时间做功课？",
    options: ["4小时", "2小时", "3小时", "5小时"],
    correct_index: 2,
    explanation_zh: "5时 - 2时 = 3小时。用结束时间减去开始时间。"
  },
  {
    id: 61,
    topic: "时间与时刻",
    year: 3,
    scenario_zh: "小华在 4时正 开始做功课，在 7时正 做完。",
    question_zh: "小华一共花了多少时间做功课？",
    options: ["4小时", "2小时", "7小时", "3小时"],
    correct_index: 3,
    explanation_zh: "7时 - 4时 = 3小时。用结束时间减去开始时间。"
  },
  {
    id: 62,
    topic: "时间与时刻",
    year: 1,
    scenario_zh: "今天是星期五。",
    question_zh: "明天是星期几？",
    options: ["星期三", "星期二", "星期六", "星期四"],
    correct_index: 2,
    explanation_zh: "星期五的隔天就是星期六，按照星期的顺序推算。"
  },
  {
    id: 63,
    topic: "时间与时刻",
    year: 1,
    scenario_zh: "今天是星期一。",
    question_zh: "明天是星期几？",
    options: ["星期五", "星期二", "星期一", "星期日"],
    correct_index: 1,
    explanation_zh: "星期一的隔天就是星期二，按照星期的顺序推算。"
  },
  {
    id: 64,
    topic: "时间与时刻",
    year: 2,
    scenario_zh: "小明早上7点起床，准备去上学。",
    question_zh: "小明起床的时间应该用以下哪一个来表示？",
    options: ["晚上7时", "早上7时", "凌晨7时", "中午7时"],
    correct_index: 1,
    explanation_zh: "早上7点是白天开始的时间，应该用“早上7时”来表示。"
  },
  {"id":65,"topic":"时间与时刻","year":1,"scenario_zh":"风筝日的三项活动都在上午：9 时画风筝，10 时放风筝，11 时收好材料。","question_zh":"画好风筝后，接下来是哪项活动？","options":["收好材料","放风筝","画风筝","吃晚饭"],"correct_index":1,"explanation_zh":"画风筝在上午 9 时。下一项是上午 10 时放风筝。"},
  {
    id: 66,
    topic: "度量衡",
    year: 3,
    scenario_zh: "一条绳子长 2 米。",
    question_zh: "这条绳子的长度等于多少厘米？",
    options: ["200 cm", "102 cm", "2000 cm", "20 cm"],
    correct_index: 0,
    explanation_zh: "1 m = 100 cm，所以 2 m = 2 × 100 = 200 cm。"
  },
  {
    id: 67,
    topic: "度量衡",
    year: 3,
    scenario_zh: "教室的黑板长 4 米。",
    question_zh: "黑板的长度等于多少厘米？",
    options: ["4000 cm", "40 cm", "400 cm", "104 cm"],
    correct_index: 2,
    explanation_zh: "1 m = 100 cm，所以 4 m = 4 × 100 = 400 cm。"
  },
  {
    id: 68,
    topic: "度量衡",
    year: 3,
    scenario_zh: "一条跑道长 900 厘米。",
    question_zh: "这条跑道的长度等于多少米？",
    options: ["8 m", "9 m", "10 m", "90 m"],
    correct_index: 1,
    explanation_zh: "100 cm = 1 m，所以 900 cm = 900 ÷ 100 = 9 m。"
  },
  {
    id: 69,
    topic: "度量衡",
    year: 3,
    scenario_zh: "一袋米重 2 千克。",
    question_zh: "这袋米的重量等于多少克？",
    options: ["1002 g", "2000 g", "200 g", "20000 g"],
    correct_index: 1,
    explanation_zh: "1 kg = 1000 g，所以 2 kg = 2 × 1000 = 2000 g。"
  },
  {
    id: 70,
    topic: "度量衡",
    year: 3,
    scenario_zh: "妈妈买了一包面粉，重量是 1 千克。",
    question_zh: "这包面粉的重量等于多少克？",
    options: ["10000 g", "100 g", "1000 g", "1001 g"],
    correct_index: 2,
    explanation_zh: "1 kg = 1000 g，所以 1 kg = 1 × 1000 = 1000 g。"
  },
  {
    id: 71,
    topic: "度量衡",
    year: 3,
    scenario_zh: "一箱苹果重 3000 克。",
    question_zh: "这箱苹果的重量等于多少千克？",
    options: ["3 kg", "4 kg", "2 kg", "30 kg"],
    correct_index: 0,
    explanation_zh: "1000 g = 1 kg，所以 3000 g = 3000 ÷ 1000 = 3 kg。"
  },
  {
    id: 72,
    topic: "度量衡",
    year: 3,
    scenario_zh: "水箱里装了 9 公升的水。",
    question_zh: "水箱里的水等于多少毫升？",
    options: ["900 mL", "1009 mL", "90000 mL", "9000 mL"],
    correct_index: 3,
    explanation_zh: "1 L = 1000 mL，所以 9 L = 9 × 1000 = 9000 mL。"
  },
  {
    id: 73,
    topic: "度量衡",
    year: 3,
    scenario_zh: "一桶油有 3 公升。",
    question_zh: "这桶油等于多少毫升？",
    options: ["1003 mL", "30000 mL", "300 mL", "3000 mL"],
    correct_index: 3,
    explanation_zh: "1 L = 1000 mL，所以 3 L = 3 × 1000 = 3000 mL。"
  },
  {
    id: 74,
    topic: "度量衡",
    year: 3,
    scenario_zh: "一瓶牛奶有 2 L，小明喝了 400 mL。",
    question_zh: "瓶子里还剩下多少 mL 的牛奶？",
    options: ["2000 mL", "1500 mL", "1700 mL", "1600 mL"],
    correct_index: 3,
    explanation_zh: "2 L = 2000 mL。2000 mL - 400 mL = 1600 mL。"
  },
  {
    id: 75,
    topic: "度量衡",
    year: 2,
    scenario_zh: "一条绳子长 77 cm，另一条绳子长 60 cm。",
    question_zh: "把两条绳子连接起来，一共有多长？",
    options: ["132 cm", "17 cm", "142 cm", "137 cm"],
    correct_index: 3,
    explanation_zh: "77 cm + 60 cm = 137 cm。把两条绳子的长度相加。"
  },
  {
    id: 76,
    topic: "度量衡",
    year: 2,
    scenario_zh: "一个西瓜重 4 kg，另一个西瓜重 5 kg。",
    question_zh: "哪一个西瓜比较重？",
    options: ["5 kg 的西瓜比较重", "4 kg 的西瓜比较重", "无法比较", "两个西瓜一样重"],
    correct_index: 0,
    explanation_zh: "因为 5 kg 大于 4 kg，所以 5 kg 的西瓜比较重。"
  },
  {
    id: 77,
    topic: "度量衡",
    year: 2,
    scenario_zh: "小华要测量教室的长度，也要测量铅笔的长度。",
    question_zh: "测量教室的长度，最适合用哪一个单位？",
    options: ["毫升 (mL)", "克 (g)", "米 (m)", "厘米 (cm)"],
    correct_index: 2,
    explanation_zh: "教室比较长，所以用“米”作为单位比较合适；铅笔比较短，才用“厘米”。"
  },
  {
    id: 78,
    topic: "度量衡",
    year: 2,
    scenario_zh: "小美要测量一颗苹果的重量，也要测量一辆汽车的重量。",
    question_zh: "测量一颗苹果的重量，最适合用哪一个单位？",
    options: ["厘米 (cm)", "克 (g)", "公升 (L)", "千克 (kg)"],
    correct_index: 1,
    explanation_zh: "苹果比较轻，所以用“克”作为单位；汽车比较重，才用“千克”。"
  },
  {
    id: 79,
    topic: "度量衡",
    year: 2,
    scenario_zh: "小健要装一杯水，也要装满一个大水桶。",
    question_zh: "装一杯水，最适合用哪一个单位来量？",
    options: ["毫升 (mL)", "米 (m)", "克 (g)", "公升 (L)"],
    correct_index: 0,
    explanation_zh: "一杯水的量比较少，所以用“毫升”；一大桶水才用“公升”。"
  },
  {
    id: 80,
    topic: "度量衡",
    year: 2,
    scenario_zh: "一袋米重 600 g，另一袋面粉重 310 g。",
    question_zh: "两袋加起来一共有多重？",
    options: ["860 g", "910 g", "290 g", "960 g"],
    correct_index: 1,
    explanation_zh: "600 g + 310 g = 910 g。把两包东西的重量相加。"
  },
  {
    id: 81,
    topic: "形状与空间",
    year: 1,
    scenario_zh: "三角形是一种常见的平面图形。",
    question_zh: "三角形有多少条边？",
    options: ["5条", "6条", "4条", "3条"],
    correct_index: 3,
    explanation_zh: "三角形的名字就说明了它有3个角，也就是3条边。"
  },
  {
    id: 82,
    topic: "形状与空间",
    year: 1,
    scenario_zh: "正方形的四条边长度都相等。",
    question_zh: "正方形有多少个角？",
    options: ["3个", "5个", "4个", "6个"],
    correct_index: 2,
    explanation_zh: "正方形是四边形，有4条边，所以也有4个角。"
  },
  {
    id: 83,
    topic: "形状与空间",
    year: 1,
    scenario_zh: "圆形是一种没有角的图形。",
    question_zh: "以下哪一个是圆形的特征？",
    options: ["没有直边，也没有角", "有3个角", "有4条边", "有6条边"],
    correct_index: 0,
    explanation_zh: "圆形是弯曲的曲线组成的，没有直的边，也没有角。"
  },
  {
    id: 84,
    topic: "形状与空间",
    year: 2,
    scenario_zh: "六边形是一种多边形。",
    question_zh: "六边形有多少条边？",
    options: ["8条", "7条", "6条", "5条"],
    correct_index: 2,
    explanation_zh: "“六边形”的意思就是有6条边的图形。"
  },
  {
    id: 85,
    topic: "形状与空间",
    year: 2,
    scenario_zh: "立方体（例如骰子）是一种立体图形。",
    question_zh: "立方体有多少个面？",
    options: ["6个", "5个", "8个", "4个"],
    correct_index: 0,
    explanation_zh: "立方体有上、下、左、右、前、后，一共6个面。"
  },
  {
    id: 86,
    topic: "形状与空间",
    year: 2,
    scenario_zh: "球体（例如皮球）是一种立体图形。",
    question_zh: "以下哪一个物体的形状最像球体？",
    options: ["红萝卜", "书本", "篮球", "罐头"],
    correct_index: 2,
    explanation_zh: "篮球是圆圆的，可以从任何方向看都一样，这就是球体的特征。"
  },
  {
    id: 87,
    topic: "形状与空间",
    year: 2,
    scenario_zh: "圆柱体的形状像一个罐头。",
    question_zh: "以下哪一个物体的形状最像圆柱体？",
    options: ["饮料罐", "足球", "金字塔", "魔方"],
    correct_index: 0,
    explanation_zh: "饮料罐的上下是圆形，中间是直直的，这就是圆柱体的形状。"
  },
  {
    id: 88,
    topic: "形状与空间",
    year: 3,
    scenario_zh: "一个图形如果对折后两边可以完全重合，就说它有对称。",
    question_zh: "以下哪一个图形对折后两边能够完全重合？",
    options: ["不规则的星星（缺角）", "普通的三角形（三边不等）", "正方形", "手写的数字7"],
    correct_index: 2,
    explanation_zh: "正方形对折后两边一样大小、一样形状，所以是对称的图形。"
  },
  {"id":89,"topic":"形状与空间","year":1,"scenario_zh":"四张卡片：甲是长方形，乙是三角形，丙是正方形，丁是圆形。","question_zh":"哪张卡片上的图形有四条一样长的直边？","options":["甲","丙","丁","乙"],"correct_index":1,"explanation_zh":"丙是正方形。它的四条直边一样长。"},
  {"id":90,"topic":"形状与空间","year":1,"scenario_zh":"小火车由一个三角形、两个长方形、一个正方形和三个圆形拼成。","question_zh":"这辆小火车的三个轮子用了什么形状？","options":["正方形","长方形","圆形","三角形"],"correct_index":2,"explanation_zh":"三个轮子都是圆形，圆形没有角。"},
  {
    id: 91,
    topic: "数据处理",
    year: 2,
    scenario_zh: "图表上每一个 🍎 图案代表 2 个水果。苹果有4个图案、香蕉有5个图案、橙子有2个图案。",
    question_zh: "香蕉一共有多少个？",
    options: ["12", "10", "8", "5"],
    correct_index: 1,
    explanation_zh: "香蕉有 5 个图案，每个图案代表 2 个，所以是 5 × 2 = 10 个。"
  },
  {
    id: 92,
    topic: "数据处理",
    year: 2,
    scenario_zh: "图表上每一个 🍎 图案代表 2 个水果。苹果有2个图案、香蕉有3个图案、橙子有4个图案。",
    question_zh: "香蕉一共有多少个？",
    options: ["4", "3", "8", "6"],
    correct_index: 3,
    explanation_zh: "香蕉有 3 个图案，每个图案代表 2 个，所以是 3 × 2 = 6 个。"
  },
  {
    id: 93,
    topic: "数据处理",
    year: 2,
    scenario_zh: "班上同学投票选择喜欢的颜色：红色8票、蓝色4票、绿色7票。",
    question_zh: "哪一个颜色得到的票数最多？",
    options: ["红色", "蓝色", "无法确定", "绿色"],
    correct_index: 0,
    explanation_zh: "比较三个颜色的票数，红色有8票，是最多的。"
  },
  {
    id: 94,
    topic: "数据处理",
    year: 2,
    scenario_zh: "班上同学最喜欢的运动调查结果：足球8人、篮球9人、羽毛球7人。",
    question_zh: "哪一种运动最少人喜欢？",
    options: ["篮球", "无法确定", "羽毛球", "足球"],
    correct_index: 2,
    explanation_zh: "比较三种运动的人数，羽毛球有7人，是最少的。"
  },
  {
    id: 95,
    topic: "数据处理",
    year: 2,
    scenario_zh: "计数表上画了正字记号：3个五画一组（共15）加上4个单画。",
    question_zh: "这些计数记号一共代表多少？",
    options: ["19", "24", "18", "20"],
    correct_index: 0,
    explanation_zh: "每5个记号画成一组（正字的一横一竖），3个五画一组（共15）加上4个单画，加起来一共是19。"
  },
  {
    id: 96,
    topic: "数据处理",
    year: 2,
    scenario_zh: "计数表上画了正字记号：2个五画一组（共10）加上1个单画。",
    question_zh: "这些计数记号一共代表多少？",
    options: ["16", "11", "12", "10"],
    correct_index: 1,
    explanation_zh: "每5个记号画成一组（正字的一横一竖），2个五画一组（共10）加上1个单画，加起来一共是11。"
  },
  {
    id: 97,
    topic: "数据处理",
    year: 2,
    scenario_zh: "三个班级参加比赛的人数分别是：一班5人、二班8人、三班6人。",
    question_zh: "三个班级一共有多少人参加比赛？",
    options: ["19", "8", "20", "18"],
    correct_index: 0,
    explanation_zh: "5 + 8 + 6 = 19。把三个班级的人数加起来。"
  },
  {
    id: 98,
    topic: "数据处理",
    year: 2,
    scenario_zh: "三个班级参加比赛的人数分别是：一班5人、二班7人、三班3人。",
    question_zh: "三个班级一共有多少人参加比赛？",
    options: ["16", "15", "14", "7"],
    correct_index: 1,
    explanation_zh: "5 + 7 + 3 = 15。把三个班级的人数加起来。"
  },
  {
    id: 99,
    topic: "数据处理",
    year: 3,
    scenario_zh: "图表上每一个 ⭐ 代表 2 颗星星奖励。甲组得到2个图案，乙组得到4个图案。",
    question_zh: "乙组比甲组多得多少颗星星奖励？",
    options: ["6", "8", "4", "2"],
    correct_index: 2,
    explanation_zh: "甲组：2×2=4颗；乙组：4×2=8颗。8-4=4颗。"
  },
  {
    id: 100,
    topic: "数据处理",
    year: 3,
    scenario_zh: "图表上每一个 ⭐ 代表 2 颗星星奖励。甲组得到4个图案，乙组得到5个图案。",
    question_zh: "乙组比甲组多得多少颗星星奖励？",
    options: ["8", "6", "2", "4"],
    correct_index: 2,
    explanation_zh: "甲组：4×2=8颗；乙组：5×2=10颗。10-8=2颗。"
  }
,
  {
    id: 101,
    topic: "整数与基本运算",
    year: 2,
    scenario_zh: "老师把学生分成 5 组，每组有 9 个人。",
    question_zh: "全班一共有多少个学生？",
    options: ["45", "40", "50", "14"],
    correct_index: 0,
    explanation_zh: "5 × 9 = 45。乘法就是把 5 组，每组 9 人加起来。"
  },
  {
    id: 102,
    topic: "整数与基本运算",
    year: 3,
    scenario_zh: "老师有 70 支铅笔，要平均分给 7 个学生。",
    question_zh: "每个学生可以得到多少支铅笔？",
    options: ["7", "9", "11", "10"],
    correct_index: 3,
    explanation_zh: "70 ÷ 7 = 10。把 70 平均分成 7 份，每份是 10。"
  },
  {
    id: 103,
    topic: "整数与基本运算",
    year: 2,
    scenario_zh: "比较两个数字 715 和 734。",
    question_zh: "以下哪一个比较是正确的？",
    options: ["734 < 715", "715 > 734", "715 = 734", "715 < 734"],
    correct_index: 3,
    explanation_zh: "因为 734 比 715 大，所以 715 < 734 是正确的。"
  },
  {
    id: 104,
    topic: "整数与基本运算",
    year: 3,
    scenario_zh: "小明种了 10 排树，每排 3 棵。后来有 8 棵树枯萎了。",
    question_zh: "现在还有多少棵树是健康的？",
    options: ["23", "30", "38", "22"],
    correct_index: 3,
    explanation_zh: "先算 10 × 3 = 30 棵，再减去枯萎的 8 棵：30 - 8 = 22。"
  },
  {
    id: 105,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "比较两个分数 3/6 和 4/6。",
    question_zh: "以下哪一个比较是正确的？",
    options: ["3/6 = 4/6", "3/6 < 4/6", "4/6 < 3/6", "3/6 > 4/6"],
    correct_index: 1,
    explanation_zh: "当分母相同时，分子越大，分数越大。因为 3 小于 4，所以 3/6 < 4/6。"
  },
  {
    id: 106,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "小华跑了 4.9 千米，接着又跑了 3.3 千米。",
    question_zh: "小华一共跑了多少千米？",
    options: ["8.1", "1.6", "8.3", "8.2"],
    correct_index: 3,
    explanation_zh: "4.9 + 3.3 = 8.2。把两段距离的小数相加，注意对齐小数点。"
  },
  {
    id: 107,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "班上有 20 个学生，其中 1/5 是女生。",
    question_zh: "班上有多少个女生？",
    options: ["4", "20", "5", "16"],
    correct_index: 0,
    explanation_zh: "要求 20 的 1/5，就是 20 ÷ 5 = 4。"
  },
  {
    id: 108,
    topic: "理财与RM货币",
    year: 3,
    scenario_zh: "一件玩具售价 RM2.45，小华付了 RM5.00。",
    question_zh: "收银员应该找回多少钱？",
    options: ["RM2.45", "RM2.04", "RM2.55", "RM3.04"],
    correct_index: 2,
    explanation_zh: "RM5.00 - RM2.45 = RM2.55。找钱 = 付的钱 - 商品的价钱。"
  },
  {
    id: 109,
    topic: "理财与RM货币",
    year: 2,
    scenario_zh: "小健存了 8 张 RM1 纸币在储蓄罐里。",
    question_zh: "这些纸币一共等于多少仙？",
    options: ["8000仙", "80仙", "800仙", "108仙"],
    correct_index: 2,
    explanation_zh: "RM1 = 100仙，所以 RM8 = 8 × 100 = 800仙。"
  },
  {
    id: 110,
    topic: "理财与RM货币",
    year: 3,
    scenario_zh: "小健每天储蓄 RM2，连续储蓄了 6 天。",
    question_zh: "小健一共储蓄了多少钱？",
    options: ["RM14", "RM12", "RM6", "RM8"],
    correct_index: 1,
    explanation_zh: "RM2 × 6 = RM12。每天存的钱乘以天数。"
  },
  {
    id: 111,
    topic: "时间与时刻",
    year: 2,
    scenario_zh: "时钟的时针刚过 9，分针指着 3。",
    question_zh: "现在是几点几分？",
    options: ["9时15分", "10时15分", "9时45分", "9时30分"],
    correct_index: 0,
    explanation_zh: "当分针指向 3，表示过了15分钟，所以是 9时15分。"
  },
  {
    id: 112,
    topic: "时间与时刻",
    year: 3,
    scenario_zh: "小华在 3时正 开始做功课，在 5时正 做完。",
    question_zh: "小华一共花了多少时间做功课？",
    options: ["3小时", "5小时", "1小时", "2小时"],
    correct_index: 3,
    explanation_zh: "5时 - 3时 = 2小时。用结束时间减去开始时间。"
  },
  {
    id: 113,
    topic: "时间与时刻",
    year: 1,
    scenario_zh: "今天是星期六。",
    question_zh: "明天是星期几？",
    options: ["星期日", "星期二", "星期三", "星期六"],
    correct_index: 0,
    explanation_zh: "星期六的隔天就是星期日，按照星期的顺序推算。"
  },
  {
    id: 114,
    topic: "度量衡",
    year: 2,
    scenario_zh: "小杯装了 427 mL 的果汁，大杯装了 275 mL 的果汁。",
    question_zh: "两杯果汁一共有多少 mL？",
    options: ["752 mL", "702 mL", "152 mL", "652 mL"],
    correct_index: 1,
    explanation_zh: "427 mL + 275 mL = 702 mL。把两杯的容量相加。"
  },
  {
    id: 115,
    topic: "度量衡",
    year: 3,
    scenario_zh: "一包糖的重量是 1000 克。",
    question_zh: "这包糖的重量等于多少千克？",
    options: ["1 kg", "10 kg", "2 kg", "0 kg"],
    correct_index: 0,
    explanation_zh: "1000 g = 1 kg，所以 1000 g = 1000 ÷ 1000 = 1 kg。"
  },
  {
    id: 116,
    topic: "度量衡",
    year: 2,
    scenario_zh: "一条绳子长 29 cm，另一条绳子长 53 cm。",
    question_zh: "把两条绳子连接起来，一共有多长？",
    options: ["82 cm", "87 cm", "24 cm", "77 cm"],
    correct_index: 0,
    explanation_zh: "29 cm + 53 cm = 82 cm。把两条绳子的长度相加。"
  },
  {
    id: 117,
    topic: "形状与空间",
    year: 2,
    scenario_zh: "五边形是一种有五条边的多边形。",
    question_zh: "五边形有多少个角？",
    options: ["6个", "4个", "5个", "3个"],
    correct_index: 2,
    explanation_zh: "五边形有5条边，边和角的数量相同，所以也有5个角。"
  },
  {
    id: 118,
    topic: "形状与空间",
    year: 2,
    scenario_zh: "圆锥体的形状像一顶生日帽。",
    question_zh: "以下哪一个物体的形状最像圆锥体？",
    options: ["生日帽", "足球", "骰子", "饮料罐"],
    correct_index: 0,
    explanation_zh: "生日帽的底部是圆形，顶端是一个尖尖的点，这就是圆锥体的形状。"
  },
  {
    id: 119,
    topic: "数据处理",
    year: 2,
    scenario_zh: "班上同学投票选择喜欢的颜色：红色7票、蓝色9票、绿色5票。",
    question_zh: "哪一个颜色得到的票数最多？",
    options: ["红色", "蓝色", "绿色", "无法确定"],
    correct_index: 1,
    explanation_zh: "比较三个颜色的票数，蓝色有9票，是最多的。"
  },
  {
    id: 120,
    topic: "数据处理",
    year: 2,
    scenario_zh: "三个班级参加比赛的人数分别是：一班2人、二班5人、三班8人。",
    question_zh: "三个班级一共有多少人参加比赛？",
    options: ["14", "8", "16", "15"],
    correct_index: 3,
    explanation_zh: "2 + 5 + 8 = 15。把三个班级的人数加起来。"
  }
,
  {"id":121,"topic":"整数与基本运算","year":1,"scenario_zh":"老师从 95 开始倒数：95、94、93。","question_zh":"93 后面，老师会数哪个数？","options":["94","91","83","92"],"correct_index":3,"explanation_zh":"倒数时，每次数少 1，所以接着数 92。"},
  {"id":122,"topic":"整数与基本运算","year":1,"scenario_zh":"写字板上有一道减法：27 − 14。","question_zh":"27 − 14 等于多少？","options":["11","13","17","23"],"correct_index":1,"explanation_zh":"27 有 2 个十和 7 个一。去掉 1 个十和 4 个一，还剩 1 个十和 3 个一，也就是 13。"},
  {
    id: 123,
    topic: "整数与基本运算",
    year: 1,
    scenario_zh: "小朋友们在按顺序数数，数到了 60。",
    question_zh: "60 后面的一个数字是多少？",
    options: ["59", "61", "62", "70"],
    correct_index: 1,
    explanation_zh: "数数时每次多 1，60 后面就是 60 + 1 = 61。"
  },
  {
    id: 124,
    topic: "整数与基本运算",
    year: 1,
    scenario_zh: "小明有 29 张贴纸，小美有 49 张贴纸。",
    question_zh: "谁的贴纸比较多？",
    options: ["小明的贴纸比较多", "小美的贴纸比较多", "无法比较", "两人一样多"],
    correct_index: 1,
    explanation_zh: "49 大于 29，所以小美的贴纸比较多。"
  },
  {
    id: 125,
    topic: "整数与基本运算",
    year: 2,
    scenario_zh: "游乐场星期六有 524 位游客，星期天有 348 位游客。",
    question_zh: "两天一共有多少位游客？",
    options: ["872", "176", "862", "882"],
    correct_index: 0,
    explanation_zh: "524 + 348 = 872。把两天的游客人数相加。"
  },
  {
    id: 126,
    topic: "整数与基本运算",
    year: 2,
    scenario_zh: "礼堂里的椅子排成 8 排，每排有 9 张椅子。",
    question_zh: "礼堂里一共有多少张椅子？",
    options: ["63", "72", "80", "17"],
    correct_index: 1,
    explanation_zh: "8 × 9 = 72。用排数乘以每排的椅子数。"
  },
  {
    id: 127,
    topic: "整数与基本运算",
    year: 3,
    scenario_zh: "图书馆有 24 本新书，要平均放在 6 个书架上。",
    question_zh: "每个书架应该放多少本书？",
    options: ["4", "5", "6", "3"],
    correct_index: 0,
    explanation_zh: "24 ÷ 6 = 4。把总数平均分配到每个书架。"
  },
  {
    id: 128,
    topic: "整数与基本运算",
    year: 3,
    scenario_zh: "面包店每天烤 7 盘蛋糕，每盘有 3 个。今天师傅额外多做了 7 个。",
    question_zh: "面包店今天一共做了多少个蛋糕？",
    options: ["28", "29", "21", "14"],
    correct_index: 0,
    explanation_zh: "先算 7 × 3 = 21 个，再加上额外的 7 个：21 + 7 = 28。"
  },
  {
    id: 129,
    topic: "整数与基本运算",
    year: 2,
    scenario_zh: "数字 65 需要四舍五入到最接近的十位数。",
    question_zh: "65 四舍五入后是多少？",
    options: ["60", "50", "70", "65"],
    correct_index: 2,
    explanation_zh: "65 的个位是 5，近似至十位时要进一，得到 70。"
  },
  {
    id: 130,
    topic: "整数与基本运算",
    year: 2,
    scenario_zh: "三个数字分别是 424、524、681。",
    question_zh: "以下哪一个数字最大？",
    options: ["524", "681", "680", "424"],
    correct_index: 1,
    explanation_zh: "比较三个数字的大小，681 是其中最大的数字。"
  },
  {
    id: 131,
    topic: "分数、小数与百分比",
    year: 2,
    scenario_zh: "妈妈有 10 颗糖果，要把一半分给妹妹。",
    question_zh: "妹妹会得到多少颗糖果？",
    options: ["6", "10", "4", "5"],
    correct_index: 3,
    explanation_zh: "一半就是平均分成 2 份，10 ÷ 2 = 5。"
  },
  {
    id: 132,
    topic: "分数、小数与百分比",
    year: 2,
    scenario_zh: "一块方形的饼干被平均分成 4 份，小华吃了其中的 1 份。",
    question_zh: "小华吃了饼干的几分之几？",
    options: ["1/4", "3/4", "2/5", "1/3"],
    correct_index: 0,
    explanation_zh: "饼干共分成 4 份，吃了 1 份，所以是 1/4。"
  },
  {
    id: 133,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "一个披萨被平均切成 8 片，小明吃了 6 片。",
    question_zh: "披萨还剩下多少分之几？",
    options: ["3/8", "2/8", "2/10", "6/8"],
    correct_index: 1,
    explanation_zh: "共有 8 片，吃了 6 片，还剩 8-6=2 片，所以是 2/8。"
  },
  {
    id: 134,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "小美有 7/8 条巧克力，她送了 2/8 条给朋友。",
    question_zh: "小美现在还剩下多少条巧克力？",
    options: ["5/8", "9/8", "6/8", "5/16"],
    correct_index: 0,
    explanation_zh: "分母相同时，分子相减：7/8 - 2/8 = 5/8。"
  },
  {
    id: 135,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "一个苹果被切成相等的几份，其中一半的部分被吃掉了。",
    question_zh: "以下哪一个分数和 1/2 相等？",
    options: ["3/6", "2/6", "3/7", "4/6"],
    correct_index: 0,
    explanation_zh: "3/6，分子和分母都除以 3，就等于 1/2。"
  },
  {
    id: 136,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "比较两个小数：3.4 和 3.7。",
    question_zh: "以下哪一个比较是正确的？",
    options: ["3.4 < 3.7", "3.7 < 3.4", "3.4 > 3.7", "3.4 = 3.7"],
    correct_index: 0,
    explanation_zh: "3.7 比 3.4 大，所以 3.4 < 3.7 是正确的。"
  },
  {
    id: 137,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "一根木棍长 6.5 米，锯掉了 3.8 米。",
    question_zh: "木棍还剩下多少米？",
    options: ["2.8", "2.6", "2.7", "10.3"],
    correct_index: 2,
    explanation_zh: "6.5 - 3.8 = 2.7。原本的长度减去锯掉的长度。"
  },
  {
    id: 138,
    topic: "分数、小数与百分比",
    year: 3,
    scenario_zh: "农场里有 20 只动物，其中 1/2 是鸭子。",
    question_zh: "农场里有多少只鸭子？",
    options: ["12", "11", "8", "10"],
    correct_index: 3,
    explanation_zh: "先算 20 ÷ 2 = 10，再乘以 1：10 × 1 = 10。"
  },
  {
    id: 139,
    topic: "理财与RM货币",
    year: 1,
    scenario_zh: "小明的储蓄罐里有 8 枚 10仙 的硬币。",
    question_zh: "储蓄罐里一共有多少仙？",
    options: ["160仙", "80仙", "18仙", "40仙"],
    correct_index: 1,
    explanation_zh: "每枚 10仙，8 枚就是 8 × 10 = 80仙。"
  },
  {
    id: 140,
    topic: "理财与RM货币",
    year: 1,
    scenario_zh: "小华有 20仙，小玲有 70仙。",
    question_zh: "谁的钱比较多？",
    options: ["无法比较", "小华的钱比较多", "小玲的钱比较多", "两人一样多"],
    correct_index: 2,
    explanation_zh: "70 大于 20，所以小玲的钱比较多。"
  },
  {"id":141,"topic":"理财与RM货币","year":1,"scenario_zh":"小卖部的练习本标价 RM7，图画本标价 RM9。","question_zh":"哪一样的价钱较低？","options":["练习本","图画本","两样一样贵","无法比较"],"correct_index":0,"explanation_zh":"RM7 比 RM9 少，所以练习本的价钱较低。"},
  {
    id: 142,
    topic: "理财与RM货币",
    year: 2,
    scenario_zh: "小华的钱包里有 1 枚 50仙、1 枚 20仙 和 3 枚 10仙 的硬币。",
    question_zh: "小华一共有多少仙？",
    options: ["120仙", "100仙", "110仙", "90仙"],
    correct_index: 1,
    explanation_zh: "1×50 + 1×20 + 3×10 = 50 + 20 + 30 = 100仙。"
  },
  {
    id: 143,
    topic: "理财与RM货币",
    year: 2,
    scenario_zh: "妈妈的钱包里有 4 张 RM1 的纸币和 3 张 RM5 的纸币。",
    question_zh: "妈妈的钱包里一共有多少钱？",
    options: ["RM18", "RM7", "RM20", "RM19"],
    correct_index: 3,
    explanation_zh: "4×RM1 + 3×RM5 = RM4 + RM15 = RM19。"
  },
  {
    id: 144,
    topic: "理财与RM货币",
    year: 3,
    scenario_zh: "小美买了一个橡皮擦，花了 RM2.20，又买了一把尺，花了 RM3.18。",
    question_zh: "小美一共花了多少钱？",
    options: ["RM5.88", "RM5.38", "RM4.88", "RM0.98"],
    correct_index: 1,
    explanation_zh: "RM2.20 + RM3.18 = RM5.38。把两样东西的价钱相加。"
  },
  {
    id: 145,
    topic: "理财与RM货币",
    year: 3,
    scenario_zh: "小健买了一份午餐，价钱是 RM5.75，他付了一张 RM10 的纸币。",
    question_zh: "收银员应该找回多少钱？",
    options: ["RM3.23", "RM4.25", "RM4.73", "RM5.23"],
    correct_index: 1,
    explanation_zh: "RM10.00 - RM5.75 = RM4.25。付的钱减去商品价钱就是找回的钱。"
  },
  {
    id: 146,
    topic: "理财与RM货币",
    year: 3,
    scenario_zh: "小玲每个星期存 RM7 到储蓄罐里，已经存了 8 个星期。",
    question_zh: "小玲的储蓄罐里一共有多少钱？",
    options: ["RM15", "RM56", "RM63", "RM48"],
    correct_index: 1,
    explanation_zh: "RM7 × 8 = RM56。每星期存的钱乘以星期数。"
  },
  {
    id: 147,
    topic: "时间与时刻",
    year: 1,
    scenario_zh: "太阳刚刚升起，小华起床刷牙。",
    question_zh: "这是一天中的什么时候？",
    options: ["中午", "半夜", "早上", "晚上"],
    correct_index: 2,
    explanation_zh: "根据描述，这是一天中的早上。"
  },
  {"id":148,"topic":"时间与时刻","year":1,"scenario_zh":"小慧在早上做操，中午吃午饭，晚上读故事。","question_zh":"这三项活动中，哪一项最晚？","options":["做操","吃午饭","同时开始","读故事"],"correct_index":3,"explanation_zh":"早上之后是中午，晚上更晚。三项活动中，读故事最晚。"},
  {
    id: 149,
    topic: "时间与时刻",
    year: 2,
    scenario_zh: "时钟的时针快要指到 5，分针指着 9。",
    question_zh: "现在是几点几分？",
    options: ["5时45分", "4时45分", "4时15分", "4时30分"],
    correct_index: 1,
    explanation_zh: "分针指向 9 表示过了 45 分钟，所以是 4时45分。"
  },
  {
    id: 150,
    topic: "时间与时刻",
    year: 2,
    scenario_zh: "今天是星期二。",
    question_zh: "2 天后是星期几？",
    options: ["星期日", "星期三", "星期五", "星期四"],
    correct_index: 3,
    explanation_zh: "从星期二往后数 2 天，就是星期四。"
  },
  {
    id: 151,
    topic: "时间与时刻",
    year: 2,
    scenario_zh: "火车早上 11时正 出发，在 15时正 到达目的地。",
    question_zh: "火车行驶了多少小时？",
    options: ["5小时", "2小时", "6小时", "4小时"],
    correct_index: 3,
    explanation_zh: "15时 - 11时 = 4小时。"
  },
  {
    id: 152,
    topic: "时间与时刻",
    year: 3,
    scenario_zh: "小华看了 2 小时的电视。",
    question_zh: "他看电视的时间是多少分钟？",
    options: ["20分钟", "60分钟", "120分钟", "200分钟"],
    correct_index: 2,
    explanation_zh: "1 小时 = 60 分钟，所以 2 小时 = 2 × 60 = 120 分钟。"
  },
  {
    id: 153,
    topic: "时间与时刻",
    year: 3,
    scenario_zh: "小明在看日历，想知道九月有多少天。",
    question_zh: "九月有多少天？",
    options: ["28天", "30天", "31天", "32天"],
    correct_index: 1,
    explanation_zh: "九月一共有 30 天。"
  },
  {"id":154,"topic":"度量衡","year":1,"scenario_zh":"用同样长的回形针量三枚书签：蓝书签长 4 枚，红书签长 7 枚，绿书签长 4 枚。","question_zh":"哪两枚书签一样长？","options":["红书签和绿书签","蓝书签和绿书签","红书签和蓝书签","三枚书签都一样长"],"correct_index":1,"explanation_zh":"蓝书签和绿书签都和 4 枚回形针一样长，所以两枚书签一样长。"},
  {"id":155,"topic":"度量衡","year":1,"scenario_zh":"直尺单位是厘米。红彩带的左端对准 2，右端对准 8。","question_zh":"红彩带长多少厘米？","options":["8 厘米","5 厘米","10 厘米","6 厘米"],"correct_index":3,"explanation_zh":"要数彩带两个端点之间的刻度间隔。从 2 到 8 有 6 个 1 厘米的间隔，所以彩带长 6 厘米。"},
  {
    id: 156,
    topic: "度量衡",
    year: 2,
    scenario_zh: "老师要同学们选择合适的单位来测量一本书的厚度。",
    question_zh: "测量一本书的厚度，最适合用哪一个单位？",
    options: ["厘米 (cm)", "公升 (L)", "克 (g)", "千米 (km)"],
    correct_index: 0,
    explanation_zh: "要根据物体的大小或多少来选择单位，测量一本书的厚度最适合用厘米 (cm)。"
  },
  {
    id: 157,
    topic: "度量衡",
    year: 3,
    scenario_zh: "运动会上准备了 6 瓶矿泉水，每瓶有 250 mL。",
    question_zh: "这些矿泉水一共有多少 mL？",
    options: ["1250 mL", "256 mL", "1500 mL", "1750 mL"],
    correct_index: 2,
    explanation_zh: "6 × 250 = 1500 mL。用瓶数乘以每瓶的容量。"
  },
  {
    id: 158,
    topic: "度量衡",
    year: 3,
    scenario_zh: "小华买了一袋重 2 kg 的米和一包重 300 g 的盐。",
    question_zh: "两样东西加起来一共重多少克？",
    options: ["2300 g", "2200 g", "302 g", "2400 g"],
    correct_index: 0,
    explanation_zh: "先把 2 kg 换成 2000 g，再相加：2000 + 300 = 2300 g。"
  },
  {
    id: 159,
    topic: "度量衡",
    year: 3,
    scenario_zh: "小美有一条 2 米长的丝带，她剪去了 50 厘米来包礼物。",
    question_zh: "丝带还剩下多少厘米？",
    options: ["200 cm", "150 cm", "250 cm", "130 cm"],
    correct_index: 1,
    explanation_zh: "先把 2 米换成 200 厘米，再计算：200 - 50 = 150 cm。"
  },
  {
    id: 160,
    topic: "度量衡",
    year: 3,
    scenario_zh: "一条绳子长 150 cm，另一条绳子长 3 m。",
    question_zh: "哪一条绳子比较长？",
    options: ["150 cm 的绳子比较长", "3 m 的绳子比较长", "两条绳子一样长", "无法比较"],
    correct_index: 1,
    explanation_zh: "3 m = 300 cm，而 300 cm 大于 150 cm，所以 3 m 的绳子比较长。"
  },
  {
    id: 161,
    topic: "形状与空间",
    year: 2,
    scenario_zh: "一张长方形的纸，长边对折后两边完全重合。",
    question_zh: "长方形有多少条边？",
    options: ["4条", "6条", "5条", "3条"],
    correct_index: 0,
    explanation_zh: "长方形有两条长边和两条短边，一共4条边。"
  },
  {
    id: 162,
    topic: "形状与空间",
    year: 3,
    scenario_zh: "一个盒子的形状像一块砖头，六个面都是长方形。",
    question_zh: "这个盒子是什么形状的立体图形？",
    options: ["圆柱体", "长方体", "球体", "圆锥体"],
    correct_index: 1,
    explanation_zh: "六个面都是长方形的立体图形，叫做长方体。"
  },
  {
    id: 163,
    topic: "形状与空间",
    year: 2,
    scenario_zh: "小华在桌子的正上方看到一盏灯，桌子的正下方有一只猫。",
    question_zh: "猫和灯的位置关系是什么？",
    options: ["猫在灯的左边", "猫在灯的下面", "猫在灯的上面", "猫在灯的右边"],
    correct_index: 1,
    explanation_zh: "灯在桌子的上方，猫在桌子的下方，所以猫在灯的下面。"
  },
  {
    id: 164,
    topic: "形状与空间",
    year: 3,
    scenario_zh: "一个图形有 3 条边和 3 个角，其中一个角是直角。",
    question_zh: "这个图形最可能是什么？",
    options: ["直角三角形", "正方形", "五边形", "圆形"],
    correct_index: 0,
    explanation_zh: "有3条边3个角，并且有一个直角，这就是直角三角形。"
  },
  {
    id: 165,
    topic: "形状与空间",
    year: 2,
    scenario_zh: "一个圆形放在一个正方形的上面。",
    question_zh: "这两个图形中，哪一个图形有角？",
    options: ["两个都没有角", "两个都有角", "正方形", "圆形"],
    correct_index: 2,
    explanation_zh: "正方形有4个角，而圆形是弯曲的，没有角。"
  },
  {"id":166,"topic":"数据处理","year":1,"scenario_zh":"图表上每一个 🌸 图案代表 1 朵花。红花有 5 个图案，黄花有 2 个图案。","question_zh":"红花和黄花一共有多少朵？","options":["3","6","7","8"],"correct_index":2,"explanation_zh":"每个花朵图案代表 1 朵。把红花和黄花两行的图案一起数，共有 7 个图案，也就是 7 朵花。"},
  {
    id: 167,
    topic: "数据处理",
    year: 2,
    scenario_zh: "宠物店的柱状图显示：猫9只、狗5只、兔子5只。",
    question_zh: "宠物店一共有多少只动物？",
    options: ["9", "19", "20", "18"],
    correct_index: 1,
    explanation_zh: "9+5+5 = 19。把三种动物的数量相加。"
  },
  {
    id: 168,
    topic: "数据处理",
    year: 2,
    scenario_zh: "班上同学最喜欢的水果调查结果：苹果9人、香蕉11人、西瓜10人。",
    question_zh: "哪一种水果最少人喜欢？",
    options: ["苹果", "香蕉", "西瓜", "无法确定"],
    correct_index: 0,
    explanation_zh: "比较人数，苹果有9人，是最少的。"
  },
  {
    id: 169,
    topic: "数据处理",
    year: 3,
    scenario_zh: "计数表显示：喜欢苹果的同学有 8 人，喜欢橙子的同学有 10 人。",
    question_zh: "喜欢橙子的同学比喜欢苹果的同学多多少人？",
    options: ["4", "3", "8", "2"],
    correct_index: 3,
    explanation_zh: "10 - 8 = 2。用较大的数减去较小的数。"
  },
  {
    id: 170,
    topic: "数据处理",
    year: 3,
    scenario_zh: "小明这三个月每月读的书数量：一月11本、二月15本、三月7本。",
    question_zh: "读书最多的月份比最少的月份多读了几本？",
    options: ["10", "9", "15", "8"],
    correct_index: 3,
    explanation_zh: "最多 15 本，最少 7 本，15 - 7 = 8 本。"
  },
  {
    id: 171, topic: "10,000以内的整数", year: 3, difficulty: "基础",
    scenario_zh: "老师在黑板上写了「九千零四十六」。",
    question_zh: "这个数应该写成哪一个数字？",
    options: ["9 406", "9 046", "9 064", "9 460"],
    correct_index: 1,
    explanation_zh: "九千零四十六写成数字是 9 046。"
  },
  {
    id: 172, topic: "10,000以内的整数", year: 3, difficulty: "基础",
    scenario_zh: "数字 7 582 中有一个数字是 7。",
    question_zh: "数字 7 的数值是多少？",
    options: ["7", "70", "700", "7 000"],
    correct_index: 3,
    explanation_zh: "7 在千位上，所以它的数值是 7 000。"
  },
  {
    id: 173, topic: "10,000以内的整数", year: 3, difficulty: "基础",
    scenario_zh: "一个数由 6 个千、3 个百、4 个十和 5 个一组成。",
    question_zh: "这个数是多少？",
    options: ["6 345", "6 435", "6 354", "6 305"],
    correct_index: 0,
    explanation_zh: "6 000 + 300 + 40 + 5 = 6 345。"
  },
  {
    id: 174, topic: "10,000以内的整数", year: 3, difficulty: "中等",
    scenario_zh: "数学活动卡上写着四个数：4 809、4 089、4 890 和 4 098。",
    question_zh: "哪一个排列是由小至大的正确顺序？",
    options: ["4 098、4 089、4 809、4 890", "4 809、4 890、4 089、4 098", "4 089、4 098、4 809、4 890", "4 890、4 809、4 098、4 089"],
    correct_index: 2,
    explanation_zh: "先比较千位，再比较百位和十位，正确顺序是 4 089、4 098、4 809、4 890。"
  },
  {
    id: 175, topic: "10,000以内的整数", year: 3, difficulty: "基础",
    scenario_zh: "运动会记录了 3 426 名学生参加活动。",
    question_zh: "3 426 是奇数还是偶数？",
    options: ["奇数", "偶数", "既是奇数也是偶数", "无法判断"],
    correct_index: 1,
    explanation_zh: "个位是 6，能被 2 整除，所以 3 426 是偶数。"
  },
  {
    id: 176, topic: "10,000以内的整数", year: 3, difficulty: "中等",
    scenario_zh: "观察数列：1 250，1 500，1 750，2 000，……",
    question_zh: "下一个数是多少？",
    options: ["2 100", "2 150", "2 250", "2 500"],
    correct_index: 2,
    explanation_zh: "每一个数增加 250，所以 2 000 + 250 = 2 250。"
  },
  {
    id: 177, topic: "10,000以内的整数", year: 3, difficulty: "中等",
    scenario_zh: "学校图书馆有 398 本故事书和 205 本科学书。",
    question_zh: "估算两种书的总数，最接近哪一个数？",
    options: ["500 本", "600 本", "700 本", "800 本"],
    correct_index: 1,
    explanation_zh: "398 约是 400，205 约是 200，400 + 200 = 600 本。"
  },
  {
    id: 178, topic: "10,000以内的整数", year: 3, difficulty: "中等",
    scenario_zh: "一间工厂一天生产了 6 748 个零件。",
    question_zh: "6 748 近似至百位是多少？",
    options: ["6 700", "6 800", "6 740", "6 750"],
    correct_index: 0,
    explanation_zh: "十位数字是 4，小于 5，因此百位不变，近似值是 6 700。"
  },
  {
    id: 179, topic: "10,000以内的整数", year: 3, difficulty: "挑战",
    scenario_zh: "小明有 0、2、5 和 8 四张数字卡，每张卡只能使用一次。",
    question_zh: "他可以组成的最大四位数是多少？",
    options: ["8 520", "8 502", "8 250", "8 205"],
    correct_index: 0,
    explanation_zh: "要组成最大数，应把数字由大至小排列，8、5、2、0，所以是 8 520。"
  },
  {
    id: 180, topic: "10,000以内的整数", year: 3, difficulty: "挑战",
    scenario_zh: "学校上午有 2 486 人参观展览，下午有 1 897 人参观展览。",
    question_zh: "把全天参观人数的总数近似至千位，答案是多少？",
    options: ["3 000 人", "4 000 人", "5 000 人", "6 000 人"],
    correct_index: 1,
    explanation_zh: "2 486 + 1 897 = 4 383。4 383 近似至千位是 4 000。"
  },
  {
    id: 181, topic: "基本运算", year: 3, difficulty: "基础",
    scenario_zh: "文具店第一天卖出 3 786 支铅笔，第二天卖出 2 459 支。",
    question_zh: "两天一共卖出多少支铅笔？",
    options: ["6 145 支", "6 235 支", "6 245 支", "6 345 支"],
    correct_index: 2,
    explanation_zh: "3 786 + 2 459 = 6 245 支。"
  },
  {
    id: 182, topic: "基本运算", year: 3, difficulty: "基础",
    scenario_zh: "仓库原有 8 002 个口罩，运走了 3 578 个。",
    question_zh: "仓库还剩下多少个口罩？",
    options: ["4 324 个", "4 424 个", "4 524 个", "5 424 个"],
    correct_index: 1,
    explanation_zh: "8 002 - 3 578 = 4 424 个。"
  },
  {
    id: 183, topic: "基本运算", year: 3, difficulty: "中等",
    scenario_zh: "书店原有 1 250 本练习簿，又进货 875 本，后来卖出 630 本。",
    question_zh: "书店现在有多少本练习簿？",
    options: ["1 495 本", "1 505 本", "1 625 本", "2 125 本"],
    correct_index: 0,
    explanation_zh: "1 250 + 875 - 630 = 2 125 - 630 = 1 495 本。"
  },
  {
    id: 184, topic: "基本运算", year: 3, difficulty: "基础",
    scenario_zh: "一间工厂每天生产 248 个玩具，连续生产 7 天。",
    question_zh: "工厂一共生产多少个玩具？",
    options: ["1 636 个", "1 686 个", "1 736 个", "1 786 个"],
    correct_index: 2,
    explanation_zh: "248 × 7 = 1 736 个。"
  },
  {
    id: 185, topic: "基本运算", year: 3, difficulty: "中等",
    scenario_zh: "老师把 3 275 张贴纸平均分给 10 个小组。",
    question_zh: "每组可得到多少张贴纸？还剩多少张？",
    options: ["327 张，余 5 张", "325 张，余 7 张", "32 张，余 75 张", "328 张，余 0 张"],
    correct_index: 0,
    explanation_zh: "3 275 ÷ 10 = 327，余数是 5。"
  },
  {
    id: 186, topic: "基本运算", year: 3, difficulty: "中等",
    scenario_zh: "学校准备了 4 500 张彩纸，先用了 1 280 张，再用了 975 张。",
    question_zh: "还剩下多少张彩纸？",
    options: ["2 145 张", "2 225 张", "2 245 张", "2 345 张"],
    correct_index: 2,
    explanation_zh: "4 500 - 1 280 - 975 = 3 220 - 975 = 2 245 张。"
  },
  {
    id: 187, topic: "基本运算", year: 3, difficulty: "中等",
    scenario_zh: "一个数加上 1 275，结果是 3 000。",
    question_zh: "这个未知数是多少？",
    options: ["1 625", "1 725", "1 825", "2 275"],
    correct_index: 1,
    explanation_zh: "未知数 = 3 000 - 1 275 = 1 725。"
  },
  {
    id: 188, topic: "基本运算", year: 3, difficulty: "挑战",
    scenario_zh: "书店原有 1 250 本故事书。上午卖出 368 本，下午卖出 427 本。",
    question_zh: "书店还剩下多少本故事书？",
    options: ["445 本", "455 本", "465 本", "475 本"],
    correct_index: 1,
    explanation_zh: "1 250 - 368 - 427 = 882 - 427 = 455 本。"
  },
  {
    id: 189, topic: "基本运算", year: 3, difficulty: "挑战",
    scenario_zh: "每箱有 24 支铅笔，学校买了 8 箱，再把铅笔平均分给 6 个小组。",
    question_zh: "每个小组可分到多少支铅笔？",
    options: ["32 支", "24 支", "36 支", "48 支"],
    correct_index: 0,
    explanation_zh: "24 × 8 = 192，192 ÷ 6 = 32 支。"
  },
  {
    id: 190, topic: "基本运算", year: 3, difficulty: "挑战",
    scenario_zh: "学校有 6 个班，每班 32 名学生。当天有 18 名学生请假，出席的学生平均每 6 人坐一张桌子。",
    question_zh: "出席的学生需要多少张桌子？",
    options: ["27 张", "28 张", "30 张", "29 张"],
    correct_index: 3,
    explanation_zh: "6 × 32 = 192，192 - 18 = 174，174 ÷ 6 = 29 张。"
  },
  {
    id: 191, topic: "分数、小数与百分比", year: 3, difficulty: "基础",
    scenario_zh: "一个蛋糕平均切成 8 份，小丽吃了其中 3 份。",
    question_zh: "哪一个分数是真分数？",
    options: ["8/3", "3/8", "1 3/8", "8/8"],
    correct_index: 1,
    explanation_zh: "真分数的分子小于分母，所以 3/8 是真分数。"
  },
  {
    id: 192, topic: "分数、小数与百分比", year: 3, difficulty: "中等",
    scenario_zh: "一条绳子平均分成 3 段，取其中 2 段。",
    question_zh: "哪一个分数与 2/3 等值？",
    options: ["3/6", "4/6", "4/5", "2/6"],
    correct_index: 1,
    explanation_zh: "把 2/3 的分子和分母同时乘以 2，得到 4/6。"
  },
  {
    id: 193, topic: "分数、小数与百分比", year: 3, difficulty: "中等",
    scenario_zh: "一盒巧克力有 5 颗，小文吃了 2 颗，哥哥吃了 1 颗。",
    question_zh: "两人一共吃了这盒巧克力的几分之几？",
    options: ["2/5", "3/5", "3/10", "1/5"],
    correct_index: 1,
    explanation_zh: "2/5 + 1/5 = 3/5。分母相同，分子相加。"
  },
  {
    id: 194, topic: "分数、小数与百分比", year: 3, difficulty: "中等",
    scenario_zh: "一张纸的 3/4 被涂上颜色，其中相当于整张纸 1/2 的部分被擦掉。",
    question_zh: "如果擦掉的是整张纸的 1/2，剩下未擦掉的涂色部分占整张纸的几分之几？",
    options: ["1/4", "2/4", "1/2", "2/3"],
    correct_index: 0,
    explanation_zh: "3/4 - 1/2 = 3/4 - 2/4 = 1/4。"
  },
  {
    id: 195, topic: "分数、小数与百分比", year: 3, difficulty: "基础",
    scenario_zh: "一条彩带的长度是 7/10 米。",
    question_zh: "7/10 米写成小数是多少米？",
    options: ["0.07 米", "0.17 米", "0.7 米", "7.0 米"],
    correct_index: 2,
    explanation_zh: "十分之七写成小数是 0.7。"
  },
  {
    id: 196, topic: "分数、小数与百分比", year: 3, difficulty: "基础",
    scenario_zh: "小美有 12.50 令吉，买文具用了 3.75 令吉。",
    question_zh: "她还剩下多少钱？",
    options: ["8.75 令吉", "9.25 令吉", "9.75 令吉", "10.25 令吉"],
    correct_index: 0,
    explanation_zh: "12.50 - 3.75 = 8.75 令吉。"
  },
  {
    id: 197, topic: "分数、小数与百分比", year: 3, difficulty: "中等",
    scenario_zh: "一个百格图有 100 个小格，其中 25 个小格涂上颜色。",
    question_zh: "哪一组表示涂色部分的数量？",
    options: ["0.25、25%、25/100", "0.25、2.5%、25/10", "2.5、25%、25/100", "0.025、25%、25/100"],
    correct_index: 0,
    explanation_zh: "25/100 = 0.25 = 25%。"
  },
  {
    id: 198, topic: "分数、小数与百分比", year: 3, difficulty: "挑战",
    scenario_zh: "一个百格图平均分成 100 个小格，其中 40 个小格涂上颜色。",
    question_zh: "涂色部分化成最简分数、小数和百分比，哪一组正确？",
    options: ["2/5、0.4、40%", "4/5、0.4、40%", "2/5、0.04、4%", "4/10、0.04、40%"],
    correct_index: 0,
    explanation_zh: "40/100 化简为 2/5，也可以写成 0.4 或 40%。"
  },
  {
    id: 199, topic: "分数、小数与百分比", year: 3, difficulty: "挑战",
    scenario_zh: "一条长 3.5 米的彩带，做手工用了 1.25 米，后来又用了 0.75 米。",
    question_zh: "彩带还剩下多少米？",
    options: ["1.25 米", "1.4 米", "1.5 米", "1.75 米"],
    correct_index: 2,
    explanation_zh: "3.5 - 1.25 - 0.75 = 3.5 - 2 = 1.5 米。"
  },
  {
    id: 200, topic: "分数、小数与百分比", year: 3, difficulty: "挑战",
    scenario_zh: "瓶子里原有 2 升果汁。小明倒出了果汁的 25%，然后加入 0.3 升水。",
    question_zh: "瓶子里的混合液现在共有多少升？",
    options: ["1.3 升", "1.5 升", "1.8 升", "2.3 升"],
    correct_index: 2,
    explanation_zh: "25% = 1/4，2 升的 1/4 是 0.5 升。2 - 0.5 + 0.3 = 1.8 升。"
  },
  {"id": 201, "topic": "度量衡", "year": 1, "scenario_zh": "美玲用同样大的回形针量书本的长度。她把回形针首尾相接，刚好排了 6 枚。", "question_zh": "这本书有多长？", "options": ["6 枚回形针长", "5 枚回形针长", "7 枚回形针长", "12 枚回形针长"], "correct_index": 0, "explanation_zh": "从头到尾刚好排了 6 枚，所以书长相当于 6 枚回形针。"},
  {"id":202,"topic":"度量衡","year":1,"scenario_zh":"图中两座积木塔用同样高的积木搭成，底部在同一条线上。甲有 3 块，乙有 6 块。","question_zh":"每块积木一样高。甲塔再加几块，就和乙塔一样高？","options":["2 块","3 块","4 块","6 块"],"correct_index":1,"explanation_zh":"从下对齐，两座塔的前三层一样高。乙塔比甲塔多 3 层，所以甲要再加 3 块。"},
  {"id": 203, "topic": "数据处理", "year": 1, "scenario_zh": "每个 ● 代表一票。\n木瓜　●●●\n香蕉　●●●●●\n西瓜　●●", "question_zh": "哪一种水果得到最多票？", "options": ["木瓜", "西瓜", "香蕉", "三种一样多"], "correct_index": 2, "explanation_zh": "香蕉有 5 个记号，木瓜有 3 个，西瓜有 2 个。5 票最多。"},
  {"id":204,"topic":"数据处理","year":1,"scenario_zh":"每个 ★ 代表一本书。\n小仪　★★\n小康　★★★★","question_zh":"两人一共读了几本书？","options":["2 本","3 本","4 本","6 本"],"correct_index":3,"explanation_zh":"每颗星代表 1 本书。先数完小仪那行，再接着数小康那行，一共数到 6 颗，所以两人一共读了 6 本书。"},
  {"id": 205, "topic": "度量衡", "year": 1, "scenario_zh": "用同样的积木量两支铅笔。红笔长 7 块积木，蓝笔长 4 块积木。", "question_zh": "红笔比蓝笔长多少块积木？", "options": ["3 块", "4 块", "7 块", "11 块"], "correct_index": 0, "explanation_zh": "用同一种积木量，7 − 4 = 3。"},
  {"id":206,"topic":"整数与基本运算","year":1,"scenario_zh":"从左边数，星星在第六个位置。图中共有八张卡片。","question_zh":"从左边数，星星排在第几个？","options":["第四个","第五个","第六个","第七个"],"correct_index":2,"explanation_zh":"从左边开始数，第六张卡片上有星星。"},
  {"id":207,"topic":"整数与基本运算","year":1,"scenario_zh":"一个数可以分成 8 和另一个数，这两个数合起来是 15。","question_zh":"图中问号代表什么数？","options":["6","7","8","9"],"correct_index":1,"explanation_zh":"8 + 7 = 15，所以另一个数是 7。"},
  {"id":208,"topic":"整数与基本运算","year":1,"scenario_zh":"图中的积木有 6 条十格积木和 3 块一格积木。","question_zh":"这些积木表示哪个数？","options":["36","60","63","69"],"correct_index":2,"explanation_zh":"6 个十和 3 个一合起来是 63。"},
  {"id":209,"topic":"整数与基本运算","year":1,"scenario_zh":"小玲折了 13 只纸鹤，弟弟又折了 9 只。","question_zh":"两人一共折了多少只纸鹤？","options":["21","22","23","12"],"correct_index":1,"explanation_zh":"13 + 9 = 22。把两人的纸鹤数量加起来。"},
  {"id":210,"topic":"整数与基本运算","year":1,"scenario_zh":"篮子里有 24 个梨，妈妈拿走了 7 个。","question_zh":"篮子里还剩多少个梨？","options":["16","18","21","17"],"correct_index":3,"explanation_zh":"24 - 7 = 17。原来的数量减去拿走的数量。"},
  {"id":211,"topic":"理财与RM货币","year":1,"scenario_zh":"小杰有一张 RM10 纸币，想换成 RM5 纸币。","question_zh":"一张 RM10 可以换成几张 RM5 纸币？","options":["2 张","3 张","4 张","5 张"],"correct_index":0,"explanation_zh":"RM5 + RM5 = RM10，所以可以换成 2 张 RM5 纸币。"},
  {"id":212,"topic":"形状与空间","year":1,"scenario_zh":"图形按圆形、正方形、三角形的顺序重复排列。图中已有圆形、正方形、三角形、圆形、正方形。","question_zh":"问号处应该放哪一种图形？","options":["长方形","圆形","三角形","正方形"],"correct_index":2,"explanation_zh":"每三个图形重复一次：圆形、正方形、三角形。所以下一个是三角形。"},
  {"id":213,"topic":"时间与时刻","year":1,"scenario_zh":"2027 年 3 月的日历上，12 日位于星期五那一栏。","question_zh":"3 月 12 日是星期几？","options":["星期四","星期五","星期六","星期日"],"correct_index":1,"explanation_zh":"在日历中找到 12，再往上看星期栏，就是星期五。"},
  {"id":214,"topic":"度量衡","year":1,"scenario_zh":"彩带的一端对准直尺的 0 cm，另一端对准 8 cm。","question_zh":"这条彩带长多少厘米？","options":["7 cm","9 cm","10 cm","8 cm"],"correct_index":3,"explanation_zh":"从 0 cm 量到 8 cm，彩带长 8 cm。"},
  {"id":215,"topic":"数据处理","year":1,"scenario_zh":"图表中每颗星代表 10 张贴纸。小安有 3 颗星，小美有 5 颗星，小文有 2 颗星。","question_zh":"小美有多少张贴纸？","options":["5 张","40 张","50 张","60 张"],"correct_index":2,"explanation_zh":"每颗星代表 10 张贴纸，5 颗星就是 50 张。"},
  {"id":216,"topic":"整数与基本运算","year":1,"scenario_zh":"上排有 5 颗珠子，下排有 4 颗珠子。","question_zh":"图中有多少颗珠子？","options":["8","9","10","7"],"correct_index":1,"explanation_zh":"5 加 4 等于 9。"},
  {"id":217,"topic":"整数与基本运算","year":1,"scenario_zh":"左边有 4 条十格积木，右边有 7 个一格积木。","question_zh":"这些积木表示哪个数？","options":["74","40","47","11"],"correct_index":2,"explanation_zh":"4 个十和 7 个一合起来是 47。"},
  {"id":218,"topic":"整数与基本运算","year":1,"scenario_zh":"纸上写着“十八”。","question_zh":"“十八”用数字怎样写？","options":["80","8","81","18"],"correct_index":3,"explanation_zh":"十八是一个十和八个一，写成 18。"},
  {"id":219,"topic":"整数与基本运算","year":1,"scenario_zh":"有三张数字卡：64、46、60。","question_zh":"哪张卡上的数最大？","options":["46","60","64","40"],"correct_index":2,"explanation_zh":"64 和 60 都有 6 个十；64 还有 4 个一，所以最大。"},
  {"id":220,"topic":"整数与基本运算","year":1,"scenario_zh":"第一袋有 32 颗弹珠，第二袋有 29 颗，第三袋有 36 颗。","question_zh":"哪一袋最少？","options":["第一袋","第二袋","第三袋","三袋一样多"],"correct_index":1,"explanation_zh":"29 小于 32，也小于 36。"},
  {"id":221,"topic":"整数与基本运算","year":1,"scenario_zh":"数字卡从左到右是 28、空格、45。","question_zh":"要从小到大排列，空格可以填什么？","options":["19","52","36","63"],"correct_index":2,"explanation_zh":"36 大于 28，也小于 45。"},
  {"id":222,"topic":"整数与基本运算","year":1,"scenario_zh":"小琪收集了 24、51 和 38 这三张数字卡。","question_zh":"哪一组是从大到小排列的？","options":["24，38，51","38，51，24","51，24，38","51，38，24"],"correct_index":3,"explanation_zh":"51 最大，接着是 38，最后是 24。"},
  {"id":223,"topic":"整数与基本运算","year":1,"scenario_zh":"从左到右排列五面旗：蓝、黄、绿、红、蓝。","question_zh":"从左数，红旗排在第几个？","options":["第二","第三","第四","第五"],"correct_index":2,"explanation_zh":"蓝旗第一，黄旗第二，绿旗第三，红旗第四。"},
  {"id":224,"topic":"整数与基本运算","year":1,"scenario_zh":"数的组成图：整体是 8，其中一部分是 3。","question_zh":"另一部分是多少？","options":["4","5","6","7"],"correct_index":1,"explanation_zh":"3 和 5 合起来是 8。"},
  {"id":225,"topic":"整数与基本运算","year":1,"scenario_zh":"数的组成图：两部分分别是 7 和 6。","question_zh":"两部分合起来是多少？","options":["12","14","13","11"],"correct_index":2,"explanation_zh":"7 和 6 合起来是 13。"},
  {"id":226,"topic":"整数与基本运算","year":1,"scenario_zh":"小妍用两个一位数合成 10。","question_zh":"哪一组正好合成 10？","options":["2 和 7","4 和 5","2 和 9","4 和 6"],"correct_index":3,"explanation_zh":"4 加 6 等于 10。"},
  {"id":227,"topic":"整数与基本运算","year":1,"scenario_zh":"计算：18 + 9。","question_zh":"和是多少？","options":["26","27","29","28"],"correct_index":1,"explanation_zh":"先用 2 把 18 补成 20，再加剩下的 7，得到 27。"},
  {"id":228,"topic":"整数与基本运算","year":1,"scenario_zh":"花盆里先开了 12 朵花，后来又开了 8 朵。","question_zh":"现在共有多少朵花？","options":["18","21","20","19"],"correct_index":2,"explanation_zh":"把先开的和后来开的相加：12 + 8 = 20。"},
  {"id":229,"topic":"整数与基本运算","year":1,"scenario_zh":"计算：30 − 8。","question_zh":"差是多少？","options":["22","21","24","28"],"correct_index":0,"explanation_zh":"30 减去 8，剩下 22。"},
  {"id":230,"topic":"整数与基本运算","year":1,"scenario_zh":"小晴有 24 张贴纸，送给弟弟 6 张。","question_zh":"小晴还剩多少张贴纸？","options":["20","17","19","18"],"correct_index":3,"explanation_zh":"从 24 减去送出的 6，得到 18。"},
  {"id":231,"topic":"整数与基本运算","year":1,"scenario_zh":"架上有 26 本书，其中 17 本是故事书，其余是图画书。","question_zh":"图画书有多少本？","options":["8","9","10","11"],"correct_index":1,"explanation_zh":"从全部的 26 本减去 17 本故事书，得到 9 本。"},
  {"id":232,"topic":"理财与RM货币","year":1,"scenario_zh":"练习图上是一张绿色马来西亚纸币，印着 RM5。","question_zh":"这张纸币的面值是多少？","options":["RM1","50 sen","RM5","RM10"],"correct_index":2,"explanation_zh":"这张绿色纸币的面值是 5 令吉。"},
  {"id":233,"topic":"理财与RM货币","year":1,"scenario_zh":"图上有一张 RM5 纸币和三张 RM1 纸币。","question_zh":"这些纸币一共值多少？","options":["RM9","RM7","RM6","RM8"],"correct_index":3,"explanation_zh":"RM5 加 RM1、RM1、RM1，一共 RM8。"},
  {"id":234,"topic":"理财与RM货币","year":1,"scenario_zh":"图上有一枚 50 sen、一枚 20 sen 和一枚 5 sen 硬币。","question_zh":"这些硬币一共值多少？","options":["75 sen","65 sen","70 sen","85 sen"],"correct_index":0,"explanation_zh":"50 + 20 + 5 = 75（仙）。"},
  {"id":235,"topic":"理财与RM货币","year":1,"scenario_zh":"阿里有一枚 50 sen 硬币。","question_zh":"可换成几枚 10 sen 硬币？","options":["4 枚","5 枚","2 枚","6 枚"],"correct_index":1,"explanation_zh":"10、20、30、40、50 仙，共五枚 10 仙的硬币。"},
  {"id":236,"topic":"理财与RM货币","year":1,"scenario_zh":"小琳想把一张 RM5 纸币换成 RM1 纸币。","question_zh":"可以换到几张 RM1 纸币？","options":["3 张","4 张","5 张","6 张"],"correct_index":2,"explanation_zh":"五张 RM1 和一张 RM5 一样值钱。"},
  {"id":237,"topic":"理财与RM货币","year":1,"scenario_zh":"左边有一枚 20 sen 和一枚 5 sen；右边有两枚 10 sen。","question_zh":"哪边的硬币总值较高？","options":["左边","右边","两边一样","无法比较"],"correct_index":0,"explanation_zh":"左边是 25 仙，右边是 20 仙。"},
  {"id":238,"topic":"理财与RM货币","year":1,"scenario_zh":"弟弟的铅笔用完了。他也想买另一辆玩具车，但今天的钱只够买一样。","question_zh":"哪一样应该先买？","options":["玩具车","铅笔","玩具飞机","贴纸"],"correct_index":1,"explanation_zh":"写字需要铅笔。已经有玩具车，所以新玩具车可以等一等。"},
  {"id":239,"topic":"形状与空间","year":1,"scenario_zh":"图中有四个图形，从左到右为圆形、长方形、三角形、正方形，分别标着 A、B、C、D。","question_zh":"哪一个是长方形？","options":["C","A","B","D"],"correct_index":2,"explanation_zh":"B 有两条较长的边和两条较短的边，四个角都是直角。"},
  {"id":240,"topic":"形状与空间","year":1,"scenario_zh":"图中是一个正方形。","question_zh":"这个图形有几个角？","options":["3","4","5","6"],"correct_index":1,"explanation_zh":"正方形有四个角。"},
  {"id":241,"topic":"形状与空间","year":1,"scenario_zh":"想一想圆形、三角形、正方形和长方形的样子。","question_zh":"哪一种图形没有角？","options":["三角形","长方形","正方形","圆形"],"correct_index":3,"explanation_zh":"圆形的边是弯曲的，没有角。"},
  {"id":242,"topic":"形状与空间","year":1,"scenario_zh":"图形依次为三角形、圆形、正方形、三角形、圆形、空格。","question_zh":"空格里应该是什么图形？","options":["圆形","正方形","长方形","三角形"],"correct_index":1,"explanation_zh":"每组依次是三角形、圆形、正方形。"},
  {"id":243,"topic":"形状与空间","year":1,"scenario_zh":"图形依次为长方形、长方形、圆形、长方形、空格、圆形。","question_zh":"空格里应该是什么图形？","options":["正方形","圆形","三角形","长方形"],"correct_index":3,"explanation_zh":"每组是两个长方形，再加一个圆形。"},
  {"id":244,"topic":"形状与空间","year":1,"scenario_zh":"图案由一个三角形屋顶、一个正方形屋身、两个小圆形窗和一扇长方形门组成。","question_zh":"屋子的图案里有几个圆形？","options":["1","3","2","4"],"correct_index":2,"explanation_zh":"两个窗都是圆形，所以有 2 个圆。"},
  {"id":245,"topic":"形状与空间","year":1,"scenario_zh":"小船的帆是两个三角形，船身是一个长方形，船身上的窗是一个圆形。","question_zh":"哪种图形在小船图案中出现了两次？","options":["圆形","正方形","三角形","长方形"],"correct_index":2,"explanation_zh":"有两张帆，每张帆是一个三角形。"},
  {"id":246,"topic":"时间与时刻","year":1,"scenario_zh":"钟面上的长针指着 12，短针指着 4。","question_zh":"钟面显示几点？","options":["12 时","5 时","4 时","3 时"],"correct_index":2,"explanation_zh":"长针在 12，是整点；短针在 4，就是 4 时。"},
  {"id":247,"topic":"时间与时刻","year":1,"scenario_zh":"钟面上的长针指着 12，短针指着 9。","question_zh":"钟面显示几点？","options":["8 时","9 时","10 时","12 时"],"correct_index":1,"explanation_zh":"短针指向 9，长针指向 12，所以是 9 时。"},
  {"id":248,"topic":"时间与时刻","year":1,"scenario_zh":"奶奶在下午 4 时到学校接小芳。","question_zh":"这件事发生在一天中的哪个时候？","options":["早上","中午","晚上","下午"],"correct_index":3,"explanation_zh":"下午 4 时是下午，不是中午或晚上。"},
  {"id":249,"topic":"时间与时刻","year":1,"scenario_zh":"一天的记录是：8 时阅读，9 时画画，10 时整理。三件事都在上午。","question_zh":"三项活动都在上午。哪项最早开始？","options":["整理","阅读","画画","同时开始"],"correct_index":1,"explanation_zh":"上午 8 时比 9 时和 10 时早。"},
  {"id":250,"topic":"时间与时刻","year":1,"scenario_zh":"2027 年 1 月的月历上，18 日在星期一这一栏。","question_zh":"1 月 18 日是星期几？","options":["星期一","星期日","星期三","星期二"],"correct_index":0,"explanation_zh":"在月历上找到 18，再向上看，就知道是星期一。"},
  {"id":251,"topic":"时间与时刻","year":1,"scenario_zh":"今天是星期二。","question_zh":"昨天是星期几？","options":["星期日","星期三","星期一","星期五"],"correct_index":2,"explanation_zh":"星期二的前一天是星期一。"},
  {"id":252,"topic":"时间与时刻","year":1,"scenario_zh":"日历上的月份按一月、二月、三月……的顺序排列。","question_zh":"十月之后是哪个月？","options":["八月","十二月","九月","十一月"],"correct_index":3,"explanation_zh":"十月的下一个月是十一月，之后才是十二月。"},
  {"id":253,"topic":"度量衡","year":1,"scenario_zh":"从纸带的一端排到另一端，正好可以排 6 个同样长的小方块。","question_zh":"纸带有几个小方块那么长？","options":["4","5","6","7"],"correct_index":2,"explanation_zh":"数对齐的方块，一共有 6 个。"},
  {"id":254,"topic":"度量衡","year":1,"scenario_zh":"纸带 A 与 4 个小方块同样长；纸带 B 与 7 个同样的小方块同样长。","question_zh":"哪一条纸带较长？","options":["纸带 B","纸带 A","一样长","无法比较"],"correct_index":0,"explanation_zh":"同样的小方块，排 7 个比排 4 个更长。"},
  {"id":255,"topic":"度量衡","year":1,"scenario_zh":"老师用同样的积木量桌边，把积木一块接一块地排好。","question_zh":"怎样排才合适？","options":["每块之间留空","把积木叠在一起","从中间开始排","从一端开始，首尾相接"],"correct_index":3,"explanation_zh":"用大小相同的积木，从桌边的一端排到另一端，不留空也不重叠。"},
  {"id":256,"topic":"度量衡","year":1,"scenario_zh":"小兰想用厘米量一本书的长。","question_zh":"哪一样工具最合适？","options":["水杯","直尺","时钟","秤"],"correct_index":1,"explanation_zh":"直尺上的刻度可以用来测量长度。"},
  {"id":257,"topic":"度量衡","year":1,"scenario_zh":"纸条左端对齐直尺的 0，右端对齐 6 cm。","question_zh":"纸条的长度是多少？","options":["5 cm","7 cm","6 cm","8 cm"],"correct_index":2,"explanation_zh":"从 0 到 6 共 6 厘米。"},
  {"id":258,"topic":"度量衡","year":1,"scenario_zh":"橡皮条左端对齐直尺的 0，右端对齐 4 cm。","question_zh":"橡皮条的长度是多少？","options":["3 cm","4 cm","6 cm","5 cm"],"correct_index":1,"explanation_zh":"橡皮条从 0 到 4，所以是 4 厘米。"},
  {"id":259,"topic":"度量衡","year":1,"scenario_zh":"纸带 A 长 7 cm，B 长 3 cm，C 长 5 cm。","question_zh":"哪条纸带最短？","options":["纸带 A","纸带 C","一样长","纸带 B"],"correct_index":3,"explanation_zh":"3 cm 小于 5 cm 和 7 cm。"},
  {"id":260,"topic":"数据处理","year":1,"scenario_zh":"图画统计图中，每个圆表示 1 本书。","question_zh":"图例中一个圆代表什么？","options":["10 本书","1 本书","2 本书","5 本书"],"correct_index":1,"explanation_zh":"图例写着一个圆代表 1。"},
  {"id":261,"topic":"数据处理","year":1,"scenario_zh":"每个方格表示 1 个风筝。红色有 3 个方格，蓝色有 5 个，绿色有 2 个。","question_zh":"蓝色风筝有几个？","options":["2","3","4","5"],"correct_index":3,"explanation_zh":"蓝色一行有 5 个方格，一个方格表示一个风筝。"},
  {"id":262,"topic":"数据处理","year":1,"scenario_zh":"每个圆表示 1 票。游泳得 6 票，跳绳得 4 票，跑步得 5 票。","question_zh":"哪项活动得到最少的票？","options":["游泳","跑步","跳绳","三项一样多"],"correct_index":2,"explanation_zh":"跳绳只有 4 个圆，比另外两项少。"},
  {"id":263,"topic":"数据处理","year":1,"scenario_zh":"每个三角形表示 10 张卡片。小文有 3 个图形，小琪有 5 个，小安有 6 个。","question_zh":"小琪有多少张卡片？","options":["5","30","50","60"],"correct_index":2,"explanation_zh":"小琪一行有 5 个三角形。数 10、20、30、40、50，所以有 50 张。"},
  {"id":264,"topic":"数据处理","year":1,"scenario_zh":"每个方格表示 10 本书。故事书有 4 个方格，图画书有 2 个，漫画书有 6 个。","question_zh":"哪一类的数量最多？","options":["漫画书","故事书","图画书","一样多"],"correct_index":0,"explanation_zh":"漫画书一行的方格最多，表示 60 本。"},
  {"id":265,"topic":"数据处理","year":1,"scenario_zh":"每个圆表示 1 只蝴蝶。星期一有 3 个圆，星期二有 4 个圆，星期三也有 4 个圆。","question_zh":"哪两天看到同样多的蝴蝶？","options":["星期一和星期二","星期二和星期三","星期一和星期三","三天都一样多"],"correct_index":1,"explanation_zh":"这两天各有 4 个圆，数量一样。"},
  {"id":266,"topic":"数据处理","year":1,"scenario_zh":"幼苗记录图里，每个三角形表示 10 株。向日葵有 2 个，菜苗有 3 个，豆苗有 5 个。","question_zh":"哪种幼苗正好有 30 株？","options":["豆苗","向日葵","三种都有","菜苗"],"correct_index":3,"explanation_zh":"3 个符号表示 30 株，菜苗一行正好有 3 个。"},
  {"id":267,"topic":"数据处理","year":1,"scenario_zh":"老师想知道班上同学最喜欢哪种水果：芒果、西瓜还是苹果。","question_zh":"哪种方法最适合收集资料？","options":["让每位同学投一票","只问老师自己","只数课室里的椅子","不问同学，直接猜"],"correct_index":0,"explanation_zh":"每人投一票，再记录每种水果的票数。"},
  {"id":268,"year":2,"topic":"整数与基本运算","scenario_zh":"图中有 3 块百格板、2 根十格条和 6 个小方块。","question_zh":"这些积木代表哪个数？","options":["326","362","236","302"],"correct_index":0,"explanation_zh":"3 个百、2 个十和 6 个一合起来是 326。"},
  {"id":269,"year":2,"topic":"整数与基本运算","scenario_zh":"小杰的贴纸册有 538 张贴纸。","question_zh":"538 里的数字 3 表示多少？","options":["50","30","3","300"],"correct_index":1,"explanation_zh":"3 在十位，表示 3 个十，也就是 30。"},
  {"id":270,"year":2,"topic":"整数与基本运算","scenario_zh":"数轴上的数每次增加 5：340、345、350、□、360。","question_zh":"方格里应该填什么数？","options":["354","365","355","351"],"correct_index":2,"explanation_zh":"350 加 5 得 355，再加 5 得 360。"},
  {"id":271,"year":2,"topic":"整数与基本运算","scenario_zh":"三个班分别捐了 185 本、204 本和 137 本旧书。","question_zh":"三个班一共捐了多少本？","options":["516 本","426 本","389 本","526 本"],"correct_index":3,"explanation_zh":"185 + 204 = 389，389 + 137 = 526。"},
  {"id":272,"year":2,"topic":"整数与基本运算","scenario_zh":"24 张卡片平均分给 4 位同学。","question_zh":"每位同学可以分到几张？","options":["6 张","4 张","8 张","20 张"],"correct_index":0,"explanation_zh":"24 ÷ 4 = 6，每人分到 6 张。"},
  {"id":273,"year":2,"topic":"整数与基本运算","scenario_zh":"创客教室有 703 根冰棒棍，先用了 168 根，再用了 95 根。","question_zh":"还剩多少根冰棒棍？","options":["630 根","440 根","450 根","535 根"],"correct_index":1,"explanation_zh":"703 − 168 = 535，535 − 95 = 440。"},
  {"id":274,"year":2,"topic":"分数、小数与百分比","scenario_zh":"纸带平均分成 4 格，左边 3 格涂成蓝色。","question_zh":"蓝色部分占整条纸带的几分之几？","options":["1/3","2/4","3/4","1/4"],"correct_index":2,"explanation_zh":"4 个相等的部分里有 3 个涂蓝，所以是 3/4。"},
  {"id":275,"year":2,"topic":"分数、小数与百分比","scenario_zh":"两条等长的纸带都平均分成 8 格。A 涂了 3 格，B 涂了 5 格。","question_zh":"哪一条纸带的涂色部分较多？","options":["A","一样多","无法比较","B"],"correct_index":3,"explanation_zh":"两条纸带一样长，每格同样大；5 格比 3 格多。"},
  {"id":276,"year":2,"topic":"分数、小数与百分比","scenario_zh":"正方形平均分成 4 小格，左边上下两格涂色。","question_zh":"把涂色部分写成分母是 4 的分数。","options":["2/4","1/4","3/4","4/4"],"correct_index":0,"explanation_zh":"总共有 4 个相等的小格，涂色的是其中 2 格，所以是 2/4。"},
  {"id":277,"year":2,"topic":"分数、小数与百分比","scenario_zh":"游戏卡分成 10 个一样大的格子，6 个格子是绿色的。","question_zh":"绿色部分用小数表示是多少？","options":["0.9","0.6","0.4","0.1"],"correct_index":1,"explanation_zh":"10 个相等的部分里有 6 个是绿色，6/10 写成 0.6。"},
  {"id":278,"year":2,"topic":"分数、小数与百分比","scenario_zh":"从 0 到 1 的数轴平均分成 10 小段，点 P 从 0 向右数起在第三条小刻度上。","question_zh":"点 P 表示哪个小数？","options":["0.4","0.7","0.3","0.2"],"correct_index":2,"explanation_zh":"每小段表示 0.1，从 0 向右数 3 小段是 0.3。"},
  {"id":279,"year":2,"topic":"分数、小数与百分比","scenario_zh":"小怡把纸带平均分成五格，一格留白，其他格都涂蓝。","question_zh":"涂蓝部分占整条纸带的几分之几？","options":["1/5","2/5","3/5","4/5"],"correct_index":3,"explanation_zh":"共 5 个相等的部分，留白 1 格，所以涂蓝 4 格。"},
  {"id":280,"year":2,"topic":"分数、小数与百分比","scenario_zh":"小玉选了一个比 0.5 大、比 0.8 小的小数。","question_zh":"她可能选了哪个小数？","options":["0.7","0.3","0.5","0.9"],"correct_index":0,"explanation_zh":"0.7 比 0.5 大，也比 0.8 小。"},
  {"id":281,"year":2,"topic":"分数、小数与百分比","scenario_zh":"两条纸带一样长。上方平均分成 2 格，涂 1 格；下方平均分成 4 格，涂 2 格。","question_zh":"两条纸带的涂色部分有什么关系？","options":["无法比较","一样多","上方较多","下方较多"],"correct_index":1,"explanation_zh":"两条纸带一样长，涂色部分都刚好占一半。"},
  {"id":282,"year":2,"topic":"理财与RM货币","scenario_zh":"故事书 RM18，彩笔 RM6，贴纸 RM7。","question_zh":"三样都买要付多少钱？","options":["RM25","RM24","RM31","RM30"],"correct_index":2,"explanation_zh":"18 + 6 + 7 = 31，所以总价是 RM31。"},
  {"id":283,"year":2,"topic":"理财与RM货币","scenario_zh":"小杰有 RM50，买了 RM16 的球和 RM8 的水壶。","question_zh":"他还剩下多少钱？","options":["RM34","RM24","RM32","RM26"],"correct_index":3,"explanation_zh":"先减 RM16 得 RM34，再减 RM8 得 RM26。"},
  {"id":284,"year":2,"topic":"理财与RM货币","scenario_zh":"图中有 1 张 RM20、1 张 RM10 和 2 张 RM5 的教学钞票。","question_zh":"这些教学钞票合起来是多少？","options":["RM40","RM35","RM30","RM45"],"correct_index":0,"explanation_zh":"20 + 10 + 5 + 5 = 40，总值是 RM40。"},
  {"id":285,"year":2,"topic":"理财与RM货币","scenario_zh":"四本相同的画册，每本售价 RM9。","question_zh":"买齐四本画册要付多少钱？","options":["RM39","RM36","RM13","RM32"],"correct_index":1,"explanation_zh":"9 × 4 = 36，总价是 RM36。"},
  {"id":286,"year":2,"topic":"时间与时刻","scenario_zh":"长针指着 4，短针已经过了 7，在 7 和 8 之间。","question_zh":"钟面显示几点几分？","options":["8 时 20 分","4 时 35 分","7 时 20 分","7 时 4 分"],"correct_index":2,"explanation_zh":"短针过了 7，长针指着 4；4 × 5 = 20，所以是 7 时 20 分。"},
  {"id":287,"year":2,"topic":"时间与时刻","scenario_zh":"左边的短针刚过 2，长针指着 2；右边的短针在 2 和 3 之间，长针指着 5。","question_zh":"依序写出左、右两个钟面的时间。","options":["2:25、2:10","2:05、2:15","3:10、3:25","2:10、2:25"],"correct_index":3,"explanation_zh":"两只钟的短针都过了 2。左边长针指着 2，表示 10 分；右边长针指着 5，表示 25 分。"},
  {"id":288,"year":2,"topic":"时间与时刻","scenario_zh":"活动表：故事会 9 时 05 分、画画 9 时 35 分、游戏 10 时 00 分。","question_zh":"哪项活动在 9 时 35 分开始？","options":["画画","故事会","游戏","都不是"],"correct_index":0,"explanation_zh":"找到 9 时 35 分，同一行写着画画。"},
  {"id":289,"year":2,"topic":"时间与时刻","scenario_zh":"礼堂的练习持续了 1 小时。","question_zh":"这相当于多少分钟？","options":["24 分钟","60 分钟","15 分钟","30 分钟"],"correct_index":1,"explanation_zh":"1 小时等于 60 分钟。"},
  {"id":290,"year":2,"topic":"度量衡","scenario_zh":"纸条左端对齐直尺的 0 cm，右端对齐 9 cm。","question_zh":"纸条长多少厘米？","options":["10 cm","7 cm","9 cm","8 cm"],"correct_index":2,"explanation_zh":"尺子从 0 开始读数，所以右端的 9 cm 就是长度。"},
  {"id":291,"year":2,"topic":"度量衡","scenario_zh":"量杯标有 0、100、200、300、400、500 mL，液面与 300 mL 刻度线齐平。","question_zh":"量杯里有多少毫升的水？","options":["200 mL","400 mL","500 mL","300 mL"],"correct_index":3,"explanation_zh":"平视液面，对齐的刻度是 300 mL。"},
  {"id":292,"year":2,"topic":"度量衡","scenario_zh":"秤的指针在 400 g 和 600 g 正中间。相邻刻度相差 100 g。","question_zh":"秤上的水果重多少克？","options":["500 g","400 g","600 g","700 g"],"correct_index":0,"explanation_zh":"400 g 往前数一个小刻度是 500 g。"},
  {"id":293,"year":2,"topic":"度量衡","scenario_zh":"小怡想测量从教室后门到前门的距离。","question_zh":"她选哪一种工具最方便？","options":["500 毫升量杯","5 米卷尺","短三角尺","厨房秤"],"correct_index":1,"explanation_zh":"教室内的距离适合用长卷尺量；秤量质量，量杯量液体体积。"},
  {"id":294,"year":2,"topic":"形状与空间","scenario_zh":"展开图有 6 个一样大的正方形：一排有 4 个，第二个的上方和下方各接 1 个。","question_zh":"沿着方格的边，把展开图折起来会得到什么？","options":["圆锥体","长方形","正方体","圆柱体"],"correct_index":2,"explanation_zh":"6 个相同的正方形分别折成正方体的 6 个面。"},
  {"id":295,"year":2,"topic":"形状与空间","scenario_zh":"图里有一个长方形和两个一样大的圆形；圆周长等于长方形的长边。","question_zh":"这些图形能围成哪个立体图形？","options":["正方体","圆锥体","正方形底的棱锥","圆柱体"],"correct_index":3,"explanation_zh":"两个圆是底面和顶面，长方形卷起来围成圆柱的侧面。"},
  {"id":296,"year":2,"topic":"形状与空间","scenario_zh":"木块有 5 个平面：底面是一个正方形，其余 4 个面都是三角形，汇在同一个顶点。","question_zh":"这是什么立体图形？","options":["正方形底的棱锥","圆锥体","正方体","长方体"],"correct_index":0,"explanation_zh":"正方形底加上 4 个三角形侧面，组成正方形底的棱锥。"},
  {"id":297,"year":2,"topic":"形状与空间","scenario_zh":"图中 A 是三角形，B 是长方形，C 是圆形，D 是正方形。","question_zh":"哪个图形没有顶点，也没有直边？","options":["D","C","A","B"],"correct_index":1,"explanation_zh":"圆形的边是弯曲的，没有顶点和直边。"},
  {"id":298,"year":2,"topic":"数据处理","scenario_zh":"柱状图中，豆子 8 粒、南瓜 6 粒、向日葵 4 粒。","question_zh":"豆子比向日葵多几粒？","options":["6 粒","12 粒","4 粒","2 粒"],"correct_index":2,"explanation_zh":"豆子的柱到 8，向日葵的柱到 4，8 − 4 = 4。"},
  {"id":299,"year":2,"topic":"数据处理","scenario_zh":"图书角的归还记录：故事书 7 本、漫画 4 本、图鉴 5 本。","question_zh":"漫画和图鉴一共有几本？","options":["11 本","12 本","16 本","9 本"],"correct_index":3,"explanation_zh":"漫画 4 本加图鉴 5 本，一共 9 本。"},
  {"id":300,"topic":"理财与RM货币","year":1,"scenario_zh":"丽文把存下的硬币摆在桌上。从左到右是：20 sen、10 sen、5 sen、10 sen。","question_zh":"图中的硬币合起来值多少？","options":["35 sen","40 sen","45 sen","55 sen"],"correct_index":2,"explanation_zh":"20 + 10 + 5 + 10 = 45（仙）。"},
  {"id":301,"topic":"理财与RM货币","year":1,"scenario_zh":"阿杰把口袋里的硬币排成一排。从左到右是：50 sen、20 sen、10 sen、20 sen。","question_zh":"图中的硬币合起来值多少？","options":["100 sen","80 sen","90 sen","95 sen"],"correct_index":0,"explanation_zh":"50 + 20 + 10 + 20 = 100（仙）。"},
  {"id":302,"topic":"理财与RM货币","year":1,"scenario_zh":"美玲想数一数储蓄罐里的硬币。从左到右是：5 sen、20 sen、10 sen、5 sen、20 sen。","question_zh":"图中的硬币合起来值多少？","options":["50 sen","55 sen","65 sen","60 sen"],"correct_index":3,"explanation_zh":"5 + 20 + 10 + 5 + 20 = 60（仙）。"},
  {"id":303,"topic":"理财与RM货币","year":1,"scenario_zh":"阿米尔把收到的纸币摆在桌上。从左到右是：RM1、RM5、RM1。","question_zh":"图中的纸币合起来值多少？","options":["RM6","RM7","RM8","RM9"],"correct_index":1,"explanation_zh":"1 + 5 + 1 = 7（令吉）。"},
  {"id":304,"topic":"理财与RM货币","year":1,"scenario_zh":"小安从储蓄袋里取出了两张纸币。从左到右是：RM5、RM5。","question_zh":"图中的纸币合起来值多少？","options":["RM5","RM8","RM10","RM9"],"correct_index":2,"explanation_zh":"5 + 5 = 10（令吉）。"},
  {"id":305,"year":1,"topic":"理财与RM货币","scenario_zh":"欣怡把存钱袋里的硬币排了出来。图中从左到右依次是 5 sen、10 sen、5 sen。","question_zh":"图中的硬币一共值多少？","options":["20 sen","15 sen","25 sen","30 sen"],"correct_index":0,"explanation_zh":"5 + 10 + 5 = 20（仙）。"},
  {"id":306,"year":1,"topic":"理财与RM货币","scenario_zh":"阿里正在数桌上的硬币。图中从左到右依次是 20 sen、5 sen、10 sen。","question_zh":"图中的硬币一共值多少？","options":["25 sen","35 sen","30 sen","45 sen"],"correct_index":1,"explanation_zh":"20 + 5 + 10 = 35（仙）。"},
  {"id":307,"year":1,"topic":"理财与RM货币","scenario_zh":"小美想知道盒子里的硬币一共值多少。图中从左到右依次是 10 sen、20 sen、20 sen。","question_zh":"图中的硬币一共值多少？","options":["30 sen","40 sen","50 sen","60 sen"],"correct_index":2,"explanation_zh":"10 + 20 + 20 = 50（仙）。"},
  {"id":308,"year":1,"topic":"理财与RM货币","scenario_zh":"明明把今天存下的硬币放在桌上。图中从左到右依次是 50 sen、10 sen、5 sen。","question_zh":"图中的硬币一共值多少？","options":["55 sen","60 sen","70 sen","65 sen"],"correct_index":3,"explanation_zh":"50 + 10 + 5 = 65（仙）。"},
  {"id":309,"year":1,"topic":"理财与RM货币","scenario_zh":"小芳把五枚硬币摆成一排。图中从左到右依次是 5 sen、20 sen、5 sen、20 sen、20 sen。","question_zh":"图中的硬币一共值多少？","options":["70 sen","60 sen","65 sen","80 sen"],"correct_index":0,"explanation_zh":"5 + 20 + 5 + 20 + 20 = 70（仙）。"},
  {"id":310,"year":1,"topic":"理财与RM货币","scenario_zh":"阿迪拿出了三枚教学硬币。图中从左到右依次是 20 sen、50 sen、20 sen。","question_zh":"图中的硬币一共值多少？","options":["70 sen","90 sen","80 sen","100 sen"],"correct_index":1,"explanation_zh":"20 + 50 + 20 = 90（仙）。"},
  {"id":311,"year":1,"topic":"理财与RM货币","scenario_zh":"小琳想算出这排硬币的总值。图中从左到右依次是 20 sen、20 sen、20 sen、20 sen、20 sen。","question_zh":"图中的硬币一共值多少？","options":["60 sen","80 sen","100 sen","90 sen"],"correct_index":2,"explanation_zh":"20 + 20 + 20 + 20 + 20 = 100（仙）。"},
  {"id":312,"year":1,"topic":"理财与RM货币","scenario_zh":"乐乐在数三张教学纸币。图中从左到右依次是 RM1、RM1、RM1。","question_zh":"图中的纸币一共值多少？","options":["RM2","RM4","RM5","RM3"],"correct_index":3,"explanation_zh":"1 + 1 + 1 = 3（令吉）。"},
  {"id":313,"year":1,"topic":"理财与RM货币","scenario_zh":"小欣把纸币从钱包里拿出来。图中从左到右依次是 RM1、RM1、RM1、RM1。","question_zh":"图中的纸币一共值多少？","options":["RM4","RM3","RM5","RM6"],"correct_index":0,"explanation_zh":"1 + 1 + 1 + 1 = 4（令吉）。"},
  {"id":314,"year":1,"topic":"理财与RM货币","scenario_zh":"拉维把两张纸币放在一起。图中从左到右依次是 RM1、RM5。","question_zh":"图中的纸币一共值多少？","options":["RM4","RM6","RM5","RM7"],"correct_index":1,"explanation_zh":"1 + 5 = 6（令吉）。"},
  {"id":315,"year":1,"topic":"理财与RM货币","scenario_zh":"小雨在数盒子里的纸币。图中从左到右依次是 RM1、RM1、RM1、RM5、RM1。","question_zh":"图中的纸币一共值多少？","options":["RM7","RM8","RM9","RM10"],"correct_index":2,"explanation_zh":"1 + 1 + 1 + 5 + 1 = 9（令吉）。"},
  {"id":316,"year":1,"topic":"理财与RM货币","scenario_zh":"小杰把六张纸币放在垫子上。图中从左到右依次是 RM5、RM1、RM1、RM1、RM1、RM1。","question_zh":"图中的纸币一共值多少？","options":["RM8","RM9","RM7","RM10"],"correct_index":3,"explanation_zh":"5 + 1 + 1 + 1 + 1 + 1 = 10（令吉）。"},
  {"id":317,"year":1,"topic":"时间与时刻","scenario_zh":"故事会开始时钟面的分针指向 12，时针指向 2。","question_zh":"钟面显示几点？","options":["2时","3时","1时","12时"],"correct_index":0,"explanation_zh":"分针指着 12，时针指着 2，所以是 2 时。"},
  {"id":318,"year":1,"topic":"时间与时刻","scenario_zh":"美玲吃晚饭时钟面的分针指向 12，时针指向 6。","question_zh":"钟面显示几点？","options":["7时","6时","5时","12时"],"correct_index":1,"explanation_zh":"分针指着 12，时针指着 6，所以是 6 时。"},
  {"id":319,"year":1,"topic":"时间与时刻","scenario_zh":"学校义卖开始时钟面的分针指向 12，时针指向 11。","question_zh":"钟面显示几点？","options":["12时","10时","11时","9时"],"correct_index":2,"explanation_zh":"分针指着 12，时针指着 11，所以是 11 时。"},
  {"id":320,"year":1,"topic":"时间与时刻","scenario_zh":"小明到图书馆时钟面的分针指向 12，时针指向 8。","question_zh":"钟面显示几点？","options":["9时","7时","12时","8时"],"correct_index":3,"explanation_zh":"分针指着 12，时针指着 8，所以是 8 时。"},
  {"id":321,"year":1,"topic":"时间与时刻","scenario_zh":"左边钟面是 7 时，右边钟面是 10 时。两件事都在上午。","question_zh":"两个钟面都表示上午。哪一个钟面的时间较早？","options":["左边","右边","同一时间","无法比较"],"correct_index":0,"explanation_zh":"上午 7 时比上午 10 时早。"},
  {"id":322,"year":1,"topic":"时间与时刻","scenario_zh":"小妮的上午活动：7 时起床，8 时吃早餐，10 时到公园。","question_zh":"吃早餐后，小妮做什么？","options":["起床","到公园","吃晚餐","睡觉"],"correct_index":1,"explanation_zh":"8 时吃早餐，接下来的活动是 10 时到公园。"},
  {"id":323,"year":1,"topic":"时间与时刻","scenario_zh":"2027 年 2 月的日历上，9 日在星期二这一栏。","question_zh":"看日历：2 月 9 日是星期几？","options":["星期三","星期四","星期二","星期五"],"correct_index":2,"explanation_zh":"找到 9 日，再往上看。它在星期二那一栏。"},
  {"id":324,"year":1,"topic":"时间与时刻","scenario_zh":"2027 年 6 月的日历上，24 日在星期四这一栏。","question_zh":"看日历：6 月 24 日是星期几？","options":["星期五","星期六","星期日","星期四"],"correct_index":3,"explanation_zh":"找到 24 日，再往上看。它在星期四那一栏。"},
  {"id":325,"year":1,"topic":"时间与时刻","scenario_zh":"明天是星期四。","question_zh":"今天是星期几？","options":["星期三","星期一","星期四","星期五"],"correct_index":0,"explanation_zh":"星期四前一天是星期三。"},
  {"id":326,"year":1,"topic":"时间与时刻","scenario_zh":"学校在八月义卖，义卖结束后，下一个月有运动会。","question_zh":"运动会在哪个月？","options":["七月","九月","八月","十月"],"correct_index":1,"explanation_zh":"八月的下一个月是九月。"},
  {"id":327,"year":1,"topic":"时间与时刻","scenario_zh":"放学后，欣欣看到夕阳落下，家人准备吃晚饭。","question_zh":"这通常是一天中的哪个时候？","options":["清晨","上午","傍晚","中午"],"correct_index":2,"explanation_zh":"太阳落下、家人准备吃晚饭，说明是傍晚。"},
  {"id":328,"year":1,"topic":"时间与时刻","scenario_zh":"这周星期六要到公园野餐。","question_zh":"星期六的后一天是星期几？","options":["星期一","星期五","星期三","星期日"],"correct_index":3,"explanation_zh":"星期六之后紧接着星期日。"},
  {"id":329,"year":1,"topic":"度量衡","scenario_zh":"叶子的图卡的左端对齐 0 刻度，右端对齐 3 cm。","question_zh":"叶子的图卡有多长？","options":["3 cm","2 cm","4 cm","5 cm"],"correct_index":0,"explanation_zh":"从 0 开始读数，末端在 3 cm，所以长度是 3 cm。"},
  {"id":330,"year":1,"topic":"度量衡","scenario_zh":"绿色书签的左端对齐 0 刻度，右端对齐 5 cm。","question_zh":"绿色书签有多长？","options":["4 cm","5 cm","6 cm","7 cm"],"correct_index":1,"explanation_zh":"从 0 开始读数，末端在 5 cm，所以长度是 5 cm。"},
  {"id":331,"year":1,"topic":"度量衡","scenario_zh":"红色丝带的左端对齐 0 刻度，右端对齐 7 cm。","question_zh":"红色丝带有多长？","options":["6 cm","8 cm","7 cm","9 cm"],"correct_index":2,"explanation_zh":"从 0 开始读数，末端在 7 cm，所以长度是 7 cm。"},
  {"id":332,"year":1,"topic":"度量衡","scenario_zh":"黄色纸带的左端对齐 0 刻度，右端对齐 8 cm。","question_zh":"黄色纸带有多长？","options":["7 cm","9 cm","10 cm","8 cm"],"correct_index":3,"explanation_zh":"从 0 开始读数，末端在 8 cm，所以长度是 8 cm。"},
  {"id":333,"year":1,"topic":"度量衡","scenario_zh":"蓝色纸条的左端对齐 0 刻度，右端对齐 9 cm。","question_zh":"蓝色纸条有多长？","options":["9 cm","8 cm","10 cm","6 cm"],"correct_index":0,"explanation_zh":"从 0 开始读数，末端在 9 cm，所以长度是 9 cm。"},
  {"id":334,"year":1,"topic":"度量衡","scenario_zh":"淡紫色的画纸条的左端对齐 0 刻度，右端对齐 10 cm。","question_zh":"淡紫色的画纸条有多长？","options":["7 cm","10 cm","8 cm","9 cm"],"correct_index":1,"explanation_zh":"从 0 开始读数，末端在 10 cm，所以长度是 10 cm。"},
  {"id":335,"year":1,"topic":"度量衡","scenario_zh":"橡皮擦正好等于 3 块首尾相接的等长积木。","question_zh":"橡皮擦有几块积木那么长？","options":["2","4","3","5"],"correct_index":2,"explanation_zh":"图中用一样长的积木排满，数得 3 块。"},
  {"id":336,"year":1,"topic":"度量衡","scenario_zh":"彩色书签正好等于 5 块首尾相接的等长积木。","question_zh":"彩色书签有几块积木那么长？","options":["4","6","7","5"],"correct_index":3,"explanation_zh":"图中用一样长的积木排满，数得 5 块。"},
  {"id":337,"year":1,"topic":"度量衡","scenario_zh":"练习册的宽正好等于 8 块首尾相接的等长积木。","question_zh":"练习册的宽有几块积木那么长？","options":["8","7","9","10"],"correct_index":0,"explanation_zh":"图中用一样长的积木排满，数得 8 块。"},
  {"id":338,"year":1,"topic":"度量衡","scenario_zh":"蓝纸带等于 6 块积木长，黄纸带等于 4 块。所有积木同样长。","question_zh":"哪一条纸带较长？","options":["黄纸带","蓝纸带","一样长","无法比较"],"correct_index":1,"explanation_zh":"6 块和 4 块相比，积木块数越多，长度就越长。"},
  {"id":339,"year":1,"topic":"度量衡","scenario_zh":"红线等于 3 块积木长，绿线等于 7 块。所有积木同样长。","question_zh":"哪一条线较短？","options":["绿线","一样长","红线","无法比较"],"correct_index":2,"explanation_zh":"3 块和 7 块相比，积木块数越多，长度就越长。"},
  {"id":340,"year":1,"topic":"度量衡","scenario_zh":"紫色书签等于 8 块积木长，绿色书签等于 5 块。所有积木同样长。","question_zh":"哪一个书签较短？","options":["紫色书签","一样长","无法比较","绿色书签"],"correct_index":3,"explanation_zh":"8 块和 5 块相比，积木块数越多，长度就越长。"},
  {"id":341,"year":1,"topic":"度量衡","scenario_zh":"红彩带等于 6 块积木长，绿彩带等于 6 块。所有积木同样长。","question_zh":"两条彩带的长度有什么关系？","options":["一样长","红彩带","绿彩带","无法比较"],"correct_index":0,"explanation_zh":"两条都是 6 块积木长，所以一样长。"},
  {"id":342,"year":1,"topic":"度量衡","scenario_zh":"小君要用厘米量卡片的宽。","question_zh":"他最适合用什么工具？","options":["秒表","厘米直尺","量杯","温度计"],"correct_index":1,"explanation_zh":"厘米是长度单位；厘米直尺可以量卡片的宽。"},
  {"id":343,"year":1,"topic":"度量衡","scenario_zh":"子文用一样大的方块排在画笔旁。他想量画笔的长度。","question_zh":"哪一种放法正确？","options":["把几块积木叠起来","让每块之间留下空格","从笔的一端排到另一端，方块首尾相接","只在笔的一端放一块"],"correct_index":2,"explanation_zh":"长短相同的方块应从物体一端起首尾相接，中间不能留空或重叠。"},
  {"id":344,"year":1,"topic":"度量衡","scenario_zh":"手工课上，甲纸条长 9 cm，乙纸条长 4 cm。","question_zh":"甲比乙长多少？","options":["4 cm","6 cm","13 cm","5 cm"],"correct_index":3,"explanation_zh":"9 − 4 = 5，所以甲比乙长 5 cm。"},
  {"id":345,"year":1,"topic":"度量衡","scenario_zh":"小光剪了三条纸带，分别长 5 cm、2 cm 和 8 cm。","question_zh":"哪一个长度排在中间？","options":["5 cm","2 cm","8 cm","15 cm"],"correct_index":0,"explanation_zh":"从短到长排列是 2 cm、5 cm、8 cm。"},
  {"id":346,"year":1,"topic":"形状与空间","scenario_zh":"老师把四张图形卡放在桌上。A 是长方形，B 是三角形，C 是正方形，D 是圆形。","question_zh":"哪个图形是三角形？","options":["A","B","C","D"],"correct_index":1,"explanation_zh":"B 的样子是三角形。"},
  {"id":347,"year":1,"topic":"形状与空间","scenario_zh":"美美在图形游戏里翻开四张卡。A 是三角形，B 是正方形，C 是圆形，D 是长方形。","question_zh":"哪个图形是圆形？","options":["A","B","C","D"],"correct_index":2,"explanation_zh":"C 的样子是圆形。"},
  {"id":348,"year":1,"topic":"形状与空间","scenario_zh":"小安在美术课上选出一张图形卡。A 是正方形，B 是圆形，C 是长方形，D 是三角形。","question_zh":"哪个图形是正方形？","options":["B","C","D","A"],"correct_index":3,"explanation_zh":"A 的样子是正方形。"},
  {"id":349,"year":1,"topic":"形状与空间","scenario_zh":"杰文把四块纸片依序排好。A 是圆形，B 是长方形，C 是正方形，D 是三角形。","question_zh":"哪个图形是长方形？","options":["B","A","C","D"],"correct_index":0,"explanation_zh":"B 的样子是长方形。"},
  {"id":350,"year":1,"topic":"形状与空间","scenario_zh":"布条上的图案重复排列。图案从左到右是长方形、正方形、长方形、正方形、空格、正方形。","question_zh":"图案重复排列，空格里应放哪一种图形？","options":["圆形","长方形","正方形","三角形"],"correct_index":1,"explanation_zh":"按照前面的排列顺序重复，空格应填长方形。"},
  {"id":351,"year":1,"topic":"形状与空间","scenario_zh":"纸盒装饰上的图案反复排列。图案从左到右是三角形、圆形、圆形、空格、圆形、圆形。","question_zh":"图案重复排列，空格里应放哪一种图形？","options":["圆形","正方形","三角形","长方形"],"correct_index":2,"explanation_zh":"按照前面的排列顺序重复，空格应填三角形。"},
  {"id":352,"year":1,"topic":"形状与空间","scenario_zh":"班上的彩带有重复图案。图案从左到右是圆形、正方形、长方形、空格、正方形、长方形。","question_zh":"图案重复排列，空格里应放哪一种图形？","options":["正方形","三角形","长方形","圆形"],"correct_index":3,"explanation_zh":"按照前面的排列顺序重复，空格应填圆形。"},
  {"id":353,"year":1,"topic":"形状与空间","scenario_zh":"小青给书签设计了重复图案。图案从左到右是长方形、长方形、三角形、空格、长方形、三角形。","question_zh":"图案重复排列，空格里应放哪一种图形？","options":["长方形","圆形","正方形","三角形"],"correct_index":0,"explanation_zh":"按照前面的排列顺序重复，空格应填长方形。"},
  {"id":354,"year":1,"topic":"形状与空间","scenario_zh":"围栏贴纸的图案反复排列。图案从左到右是正方形、三角形、正方形、正方形、三角形、空格、正方形。","question_zh":"图案重复排列，空格里应放哪一种图形？","options":["圆形","正方形","三角形","长方形"],"correct_index":1,"explanation_zh":"按照前面的排列顺序重复，空格应填正方形。"},
  {"id":355,"year":1,"topic":"形状与空间","scenario_zh":"玩具积木的图案重复排列。图案从左到右是圆形、正方形、圆形、正方形、圆形、空格。","question_zh":"图案重复排列，空格里应放哪一种图形？","options":["圆形","三角形","正方形","长方形"],"correct_index":2,"explanation_zh":"按照前面的排列顺序重复，空格应填正方形。"},
  {"id":356,"year":1,"topic":"形状与空间","scenario_zh":"火箭顶部有一个三角形，两侧各有一个三角形；中间有一个长方形和一个圆形。","question_zh":"火箭图案中有几个三角形？","options":["1","2","4","3"],"correct_index":3,"explanation_zh":"在图中逐一找出三角形，一共 3 个。"},
  {"id":357,"year":1,"topic":"形状与空间","scenario_zh":"雪人的头和身体各有一个圆形。旁边有一个长方形和一个正方形。","question_zh":"雪人图案中有几个圆形？","options":["2","1","3","4"],"correct_index":0,"explanation_zh":"在图中逐一找出圆形，一共 2 个。"},
  {"id":358,"year":1,"topic":"形状与空间","scenario_zh":"车身是一个长方形，两扇窗是两个正方形，车轮是两个圆形。","question_zh":"公共汽车图案中有几个正方形？","options":["1","2","3","4"],"correct_index":1,"explanation_zh":"在图中逐一找出正方形，一共 2 个。"},
  {"id":359,"year":1,"topic":"形状与空间","scenario_zh":"花心有一个圆形，花心上方、左方和右方各有一个圆形，下面有一个长方形。","question_zh":"小花图案中有几个圆形？","options":["1","2","4","3"],"correct_index":2,"explanation_zh":"在图中逐一找出圆形，一共 4 个。"},
  {"id":360,"year":1,"topic":"形状与空间","scenario_zh":"小华要剪一个有三条直边的图形。","question_zh":"他应该剪哪种图形？","options":["圆形","正方形","长方形","三角形"],"correct_index":3,"explanation_zh":"三角形有三条直边。"},
  {"id":361,"year":1,"topic":"形状与空间","scenario_zh":"美玲画了一个边是弯曲的图形，还没有角。","question_zh":"她画的是哪一种图形？","options":["圆形","正方形","三角形","长方形"],"correct_index":0,"explanation_zh":"圆形没有角，边是弯曲的。"},
  {"id":362,"year":1,"topic":"形状与空间","scenario_zh":"有一种平面图形，四条边都一样长，而且有四个角。","question_zh":"它可以是哪一个？","options":["圆形","正方形","三角形","半圆"],"correct_index":1,"explanation_zh":"这几个选项里，正方形有四条一样长的边和四个角。"},
  {"id":363,"year":1,"topic":"数据处理","scenario_zh":"课间活动的图画统计图。每个圆形代表 1 票。画画有 3 个圆形，阅读有 5 个圆形，跳绳有 4 个圆形。","question_zh":"根据图，哪一项的数量最多？","options":["画画","跳绳","阅读","三项一样多"],"correct_index":2,"explanation_zh":"阅读有 5 个图形，图形数最多。"},
  {"id":364,"year":1,"topic":"数据处理","scenario_zh":"彩色气球的图画统计图。每个方格代表 1 个。红气球有 6 个方格，蓝气球有 4 个方格，黄气球有 2 个方格。","question_zh":"根据图，哪一项的数量最少？","options":["红气球","蓝气球","三项一样多","黄气球"],"correct_index":3,"explanation_zh":"黄气球有 2 个图形，图形数最少。"},
  {"id":365,"year":1,"topic":"数据处理","scenario_zh":"动物贴纸的图画统计图。每个星形代表 1 张。小猫有 3 个星形，小狗有 6 个星形，小兔有 4 个星形。","question_zh":"小狗贴纸有多少张？","options":["6 张","5 张","7 张","8 张"],"correct_index":0,"explanation_zh":"小狗一行有 6 个图形，每个代表 1 张，所以是 6 张。"},
  {"id":366,"year":1,"topic":"数据处理","scenario_zh":"今天借书的图画统计图。每个圆形代表 1 本。童话有 4 个圆形，图鉴有 3 个圆形，儿歌有 5 个圆形。","question_zh":"童话和图鉴的数量合起来是多少？","options":["6 本","7 本","8 本","9 本"],"correct_index":1,"explanation_zh":"每个圆代表 1 本书。数完童话那行，再接着数图鉴那行，共有 7 个圆，表示 7 本书。"},
  {"id":367,"year":1,"topic":"数据处理","scenario_zh":"做好的书签的图画统计图。每个方格代表 1 张。一组有 5 个方格，二组有 3 个方格，三组有 2 个方格。","question_zh":"一组比二组的数量多多少？","options":["1 张","3 张","2 张","4 张"],"correct_index":2,"explanation_zh":"每个方格代表 1 张书签。从两行左边开始，一格对一格配对。一组有 2 格没配到，所以一组多 2 张。"},
  {"id":368,"year":1,"topic":"数据处理","scenario_zh":"喜欢的水果的图画统计图。每个星形代表 10 票。山竹有 2 个星形，香蕉有 4 个星形，橙子有 3 个星形。","question_zh":"香蕉得到多少票？","options":["4 票","30 票","50 票","40 票"],"correct_index":3,"explanation_zh":"香蕉一行有 4 个图形，每个代表 10 票，所以是 40 票。"},
  {"id":369,"year":1,"topic":"数据处理","scenario_zh":"爱喝的饮料的图画统计图。每个方格代表 10 票。豆奶有 4 个方格，白开水有 6 个方格，牛奶有 3 个方格。","question_zh":"根据图，哪一项的数量最少？","options":["牛奶","豆奶","白开水","三项一样多"],"correct_index":0,"explanation_zh":"牛奶有 3 个图形，图形数最少。"},
  {"id":370,"year":1,"topic":"数据处理","scenario_zh":"盆栽记录的图画统计图。每个圆形代表 1 盆。兰花有 3 个圆形，薄荷有 3 个圆形，豆苗有 2 个圆形。","question_zh":"哪两项的数量一样？","options":["兰花和豆苗","兰花和薄荷","薄荷和豆苗","没有两项一样"],"correct_index":1,"explanation_zh":"兰花和薄荷都是 3 个图形，所以数量一样。"},
  {"id":371,"year":1,"topic":"数据处理","scenario_zh":"讲故事的人数的图画统计图。每个星形代表 10 人。甲队有 2 个星形，乙队有 5 个星形，丙队有 4 个星形。","question_zh":"根据图，哪一项的数量最多？","options":["甲队","丙队","乙队","三项一样多"],"correct_index":2,"explanation_zh":"乙队有 5 个图形，图形数最多。"},
  {"id":372,"year":1,"topic":"数据处理","scenario_zh":"捡到的贝壳的图画统计图。每个方格代表 1 枚。小欣有 1 个方格，阿里有 4 个方格，美玲有 6 个方格。","question_zh":"美玲捡了多少枚贝壳？","options":["5 枚","7 枚","8 枚","6 枚"],"correct_index":3,"explanation_zh":"美玲一行有 6 个图形，每个代表 1 枚，所以是 6 枚。"},
  {"id":373,"year":1,"topic":"数据处理","scenario_zh":"果园收成的图画统计图。每个圆形代表 10 个。木瓜有 2 个圆形，芒果有 5 个圆形，番石榴有 4 个圆形。","question_zh":"哪一项正好有 20 个？","options":["木瓜","芒果","番石榴","三项都有"],"correct_index":0,"explanation_zh":"每个图形代表 10 个，木瓜有 2 个图形，正好是 20 个。"},
  {"id":374,"year":1,"topic":"数据处理","scenario_zh":"送往学校的画册的图画统计图。每个方格代表 10 本。一年级有 4 个方格，二年级有 2 个方格，三年级有 4 个方格。","question_zh":"哪两项的数量一样？","options":["一年级和二年级","一年级和三年级","二年级和三年级","没有两项一样"],"correct_index":1,"explanation_zh":"一年级和三年级都是 4 个图形，所以数量一样。"},
  {"id":375,"year":1,"topic":"数据处理","scenario_zh":"图书角值日的图画统计图。每个星形代表 1 本。小安有 2 个星形，小明有 3 个星形，小君有 6 个星形。","question_zh":"小安和小明的数量合起来是多少？","options":["4 本","6 本","5 本","7 本"],"correct_index":2,"explanation_zh":"每颗星代表 1 本书。先数完小安那行，再接着数小明那行，共有 5 颗星，表示 5 本书。"},
  {"id":376,"year":1,"topic":"数据处理","scenario_zh":"制作风车的图画统计图。每个圆形代表 1 个。红风车有 4 个圆形，蓝风车有 2 个圆形，绿风车有 5 个圆形。","question_zh":"红风车比蓝风车的数量多多少？","options":["1 个","3 个","4 个","2 个"],"correct_index":3,"explanation_zh":"每个圆代表 1 个风车。把红风车和蓝风车两行的圆一个对一个配对，还留下 2 个没有配到的红风车。"},
  {"id":377,"year":1,"topic":"数据处理","scenario_zh":"图书节票数的图画统计图。每个星形代表 10 票。故事剧有 3 个星形，木偶剧有 6 个星形，朗诵有 2 个星形。","question_zh":"木偶剧得到多少票？","options":["60 票","6 票","50 票","70 票"],"correct_index":0,"explanation_zh":"木偶剧一行有 6 个图形，每个代表 10 票，所以是 60 票。"},
  {"id":378,"year":1,"topic":"数据处理","scenario_zh":"老师想知道大家怎样来上学：走路、坐巴士还是坐汽车。","question_zh":"哪一种方法最适合收集这项资料？","options":["只问值日生","请每位同学选自己来上学的方法","记录大家的鞋子颜色","用自己的上学方法代替全班"],"correct_index":1,"explanation_zh":"让每位同学选一次，可以记录全班实际的上学方法。"},
  {"id":379,"year":1,"topic":"数据处理","scenario_zh":"小惠想记录一星期内出现的晴天和雨天。","question_zh":"每天应该记录哪一项资料？","options":["自己的身高","书的页数","当天是晴还是雨","当天带了几枝笔"],"correct_index":2,"explanation_zh":"每天记录当天的天气，才能完成晴天和雨天的统计。"},
  {"id":380,"year":1,"topic":"数据处理","scenario_zh":"统计最喜欢的球类时，每位同学只能投一票。小美把一位同学的投票记了两次。","question_zh":"小美应该怎样改？","options":["给每个人加一票","把这个人的两票都删掉","保留两票，不用改","把多记的一票删掉"],"correct_index":3,"explanation_zh":"每人只投一票，去掉重复记录的一票才准确。"},
  {"id":381,"year":2,"topic":"整数与基本运算","scenario_zh":"学校花圃种了 238 棵小苗，又种了 147 棵。","question_zh":"现在共有多少棵小苗？","options":["485","385","375","395"],"correct_index":1,"explanation_zh":"238 + 147 = 385。"},
  {"id":382,"year":2,"topic":"整数与基本运算","scenario_zh":"运动会有 620 面小旗，发出了 286 面。","question_zh":"还有多少面小旗？","options":["434","294","334","344"],"correct_index":2,"explanation_zh":"620 − 286 = 334。"},
  {"id":383,"year":2,"topic":"整数与基本运算","scenario_zh":"图书角有 263 本故事书、105 本图鉴和 87 本漫画。","question_zh":"共有多少本书？","options":["445","465","368","455"],"correct_index":3,"explanation_zh":"263 + 105 = 368，368 + 87 = 455。"},
  {"id":384,"year":2,"topic":"整数与基本运算","scenario_zh":"数字 407 的十位是 0。","question_zh":"407 由哪三个数位值组成？","options":["400、0、7","40、0、7","400、70、0","700、0、4"],"correct_index":0,"explanation_zh":"4 在百位、0 在十位、7 在个位，所以是 400、0、7。"},
  {"id":385,"year":2,"topic":"整数与基本运算","scenario_zh":"四张卡片上写着 391、319、913、931。","question_zh":"哪个数最小？","options":["931","319","391","913"],"correct_index":1,"explanation_zh":"319 与 391 的百位相同；十位的 1 比 9 小。"},
  {"id":386,"year":2,"topic":"整数与基本运算","scenario_zh":"小志有 6 袋弹珠，每袋装了 4 颗。","question_zh":"他一共有多少颗弹珠？","options":["20","28","24","10"],"correct_index":2,"explanation_zh":"6 × 4 = 24。"},
  {"id":387,"year":2,"topic":"整数与基本运算","scenario_zh":"老师把 35 张彩纸平均分成 5 份。","question_zh":"每份有几张？","options":["5","6","8","7"],"correct_index":3,"explanation_zh":"35 ÷ 5 = 7。"},
  {"id":388,"year":2,"topic":"整数与基本运算","scenario_zh":"餐厅把 42 个面包装袋，每袋装 7 个。","question_zh":"可以装满多少袋？","options":["6","5","7","8"],"correct_index":0,"explanation_zh":"42 ÷ 7 = 6。"},
  {"id":389,"year":2,"topic":"整数与基本运算","scenario_zh":"展览第一天来了 396 人。","question_zh":"396 四舍五入到最接近的百位是多少？","options":["500","400","390","300"],"correct_index":1,"explanation_zh":"396 的十位是 9，所以百位进一：400。"},
  {"id":390,"year":2,"topic":"整数与基本运算","scenario_zh":"果园采了 867 个果实，先运走 240 个，又运走 310 个。","question_zh":"果园还剩多少个？","options":["327","557","317","307"],"correct_index":2,"explanation_zh":"867 − 240 = 627，627 − 310 = 317。"},
  {"id":391,"year":2,"topic":"整数与基本运算","scenario_zh":"数轴从左到右是 470、480、空格、500。","question_zh":"空格里该填什么数？","options":["485","495","510","490"],"correct_index":3,"explanation_zh":"每次增加 10；480 + 10 = 490。"},
  {"id":392,"year":2,"topic":"分数、小数与百分比","scenario_zh":"彩带平均分成 4 格，其中 1 格涂蓝。","question_zh":"涂蓝的部分占整条的几分之几？","options":["1/4","2/4","1/5","1/6"],"correct_index":0,"explanation_zh":"一共有 4 个相等的部分，涂蓝的是其中 1 个，所以是 1/4。"},
  {"id":393,"year":2,"topic":"分数、小数与百分比","scenario_zh":"饼干条平均分成 7 格，其中 3 格涂蓝。","question_zh":"涂蓝的部分占整条的几分之几？","options":["3/9","3/7","2/7","3/8"],"correct_index":1,"explanation_zh":"一共有 7 个相等的部分，涂蓝的是其中 3 个，所以是 3/7。"},
  {"id":394,"year":2,"topic":"分数、小数与百分比","scenario_zh":"标签纸平均分成 9 格，其中 2 格涂蓝。","question_zh":"涂蓝的部分占整条的几分之几？","options":["2/10","3/9","2/9","1/9"],"correct_index":2,"explanation_zh":"一共有 9 个相等的部分，涂蓝的是其中 2 个，所以是 2/9。"},
  {"id":395,"year":2,"topic":"分数、小数与百分比","scenario_zh":"手工纸条平均分成 6 格，其中 5 格涂蓝。","question_zh":"涂蓝的部分占整条的几分之几？","options":["4/6","5/7","5/8","5/6"],"correct_index":3,"explanation_zh":"一共有 6 个相等的部分，涂蓝的是其中 5 个，所以是 5/6。"},
  {"id":396,"year":2,"topic":"分数、小数与百分比","scenario_zh":"色卡平均分成 3 格，其中 2 格涂蓝。","question_zh":"涂蓝的部分占整条的几分之几？","options":["2/3","1/3","2/4","2/5"],"correct_index":0,"explanation_zh":"一共有 3 个相等的部分，涂蓝的是其中 2 个，所以是 2/3。"},
  {"id":397,"year":2,"topic":"分数、小数与百分比","scenario_zh":"长方形贴纸条平均分成 8 格，其中 7 格涂蓝。","question_zh":"涂蓝的部分占整条的几分之几？","options":["7/10","7/8","6/8","7/9"],"correct_index":1,"explanation_zh":"一共有 8 个相等的部分，涂蓝的是其中 7 个，所以是 7/8。"},
  {"id":398,"year":2,"topic":"分数、小数与百分比","scenario_zh":"两条纸带一样长，也都平分成 7 格。上方涂 2 格，下方涂 4 格。","question_zh":"哪条纸带的涂色部分更多？","options":["一样多","无法比较","下方纸带","上方纸带"],"correct_index":2,"explanation_zh":"每格同样大；4 格比 2 格多。"},
  {"id":399,"year":2,"topic":"分数、小数与百分比","scenario_zh":"两条纸带一样长，也都平分成 9 格。上方涂 6 格，下方涂 3 格。","question_zh":"哪条纸带的涂色部分更多？","options":["下方纸带","一样多","无法比较","上方纸带"],"correct_index":3,"explanation_zh":"每格同样大；6 格比 3 格多。"},
  {"id":400,"year":2,"topic":"分数、小数与百分比","scenario_zh":"两条纸带一样长，也都平分成 5 格。上方涂 2 格，下方涂 3 格。","question_zh":"哪条纸带的涂色部分更多？","options":["下方纸带","上方纸带","一样多","无法比较"],"correct_index":0,"explanation_zh":"每格同样大；3 格比 2 格多。"},
  {"id":401,"year":2,"topic":"分数、小数与百分比","scenario_zh":"色带平均分成 10 格，有 2 格是蓝色的。","question_zh":"涂色的部分用小数表示是多少？","options":["0.9","0.2","0.1","0.5"],"correct_index":1,"explanation_zh":"2/10 就是 0.2。"},
  {"id":402,"year":2,"topic":"分数、小数与百分比","scenario_zh":"色带平均分成 10 格，有 5 格是绿色的。","question_zh":"涂色的部分用小数表示是多少？","options":["0.8","0.9","0.5","0.2"],"correct_index":2,"explanation_zh":"5/10 就是 0.5。"},
  {"id":403,"year":2,"topic":"分数、小数与百分比","scenario_zh":"色带平均分成 10 格，有 9 格是蓝色的。","question_zh":"涂色的部分用小数表示是多少？","options":["0.2","0.5","0.7","0.9"],"correct_index":3,"explanation_zh":"9/10 就是 0.9。"},
  {"id":404,"year":2,"topic":"分数、小数与百分比","scenario_zh":"数轴从 0 到 1，平均分成十段。点 P 在从 0 起第 8 个小刻度。","question_zh":"点 P 表示哪个小数？","options":["0.8","0.4","0.7","0.9"],"correct_index":0,"explanation_zh":"每小段表示 0.1，8 小段就是 0.8。"},
  {"id":405,"year":2,"topic":"分数、小数与百分比","scenario_zh":"小文把 1/10 写成小数。","question_zh":"她应该写什么？","options":["0.9","0.1","0.01","1.0"],"correct_index":1,"explanation_zh":"十分之一写作 0.1。"},
  {"id":406,"year":2,"topic":"分数、小数与百分比","scenario_zh":"蓝色水彩用掉了十分之七。","question_zh":"十分之七写成小数是多少？","options":["0.3","0.8","0.7","0.07"],"correct_index":2,"explanation_zh":"7/10 表示 7 个 0.1，所以是 0.7。"},
  {"id":407,"year":2,"topic":"分数、小数与百分比","scenario_zh":"小丽写了 0.8，阿志写了 0.6。","question_zh":"哪一句正确？","options":["0.8 < 0.6","0.8 = 0.6","两个数都大于 1","0.8 > 0.6"],"correct_index":3,"explanation_zh":"8 个十分之一比 6 个十分之一多。"},
  {"id":408,"year":2,"topic":"分数、小数与百分比","scenario_zh":"有四个小数：0.4、0.2、0.9、0.6。","question_zh":"哪一个数最小？","options":["0.2","0.4","0.9","0.6"],"correct_index":0,"explanation_zh":"2 个十分之一最少，所以 0.2 最小。"},
  {"id":409,"year":2,"topic":"理财与RM货币","scenario_zh":"书展的钱盒里有 RM20、RM5、RM5。","question_zh":"这些纸币合起来是多少令吉？","options":["RM35","RM30","RM28","RM32"],"correct_index":1,"explanation_zh":"20 + 5 + 5 = 30（令吉）。"},
  {"id":410,"year":2,"topic":"理财与RM货币","scenario_zh":"美术课义卖的钱袋里有 RM50、RM20、RM10。","question_zh":"这些纸币合起来是多少令吉？","options":["RM82","RM85","RM80","RM78"],"correct_index":2,"explanation_zh":"50 + 20 + 10 = 80（令吉）。"},
  {"id":411,"year":2,"topic":"理财与RM货币","scenario_zh":"班级活动的信封里有 RM10、RM10、RM1、RM1。","question_zh":"这些纸币合起来是多少令吉？","options":["RM20","RM24","RM27","RM22"],"correct_index":3,"explanation_zh":"10 + 10 + 1 + 1 = 22（令吉）。"},
  {"id":412,"year":2,"topic":"理财与RM货币","scenario_zh":"阅读角的捐款盒里有 RM20、RM10、RM5、RM1。","question_zh":"这些纸币合起来是多少令吉？","options":["RM36","RM34","RM38","RM41"],"correct_index":0,"explanation_zh":"20 + 10 + 5 + 1 = 36（令吉）。"},
  {"id":413,"year":2,"topic":"理财与RM货币","scenario_zh":"从左到右的硬币面值是 50 sen、20 sen、5 sen、10 sen。","question_zh":"这些硬币合起来是多少仙？","options":["95 sen","85 sen","75 sen","90 sen"],"correct_index":1,"explanation_zh":"50 + 20 + 5 + 10 = 85（仙）。"},
  {"id":414,"year":2,"topic":"理财与RM货币","scenario_zh":"从左到右的硬币面值是 20 sen、20 sen、10 sen、5 sen。","question_zh":"这些硬币合起来是多少仙？","options":["60 sen","65 sen","55 sen","45 sen"],"correct_index":2,"explanation_zh":"20 + 20 + 10 + 5 = 55（仙）。"},
  {"id":415,"year":2,"topic":"理财与RM货币","scenario_zh":"书签卖 RM6，便签卖 RM9。","question_zh":"两样都买要付多少？","options":["RM14","RM17","RM20","RM15"],"correct_index":3,"explanation_zh":"6 + 9 = 15。总价是 RM15。"},
  {"id":416,"year":2,"topic":"理财与RM货币","scenario_zh":"排球卖 RM24，球网卖 RM38。","question_zh":"两样都买要付多少？","options":["RM62","RM61","RM64","RM67"],"correct_index":0,"explanation_zh":"24 + 38 = 62。总价是 RM62。"},
  {"id":417,"year":2,"topic":"理财与RM货币","scenario_zh":"剪纸套装卖 RM17，橡皮章卖 RM13。","question_zh":"两样都买要付多少？","options":["RM35","RM30","RM29","RM32"],"correct_index":1,"explanation_zh":"17 + 13 = 30。总价是 RM30。"},
  {"id":418,"year":2,"topic":"理财与RM货币","scenario_zh":"小台灯卖 RM28。小欣付了 RM50。","question_zh":"店员应找回多少？","options":["RM23","RM27","RM22","RM19"],"correct_index":2,"explanation_zh":"50 − 28 = 22。应找回 RM22。"},
  {"id":419,"year":2,"topic":"理财与RM货币","scenario_zh":"地图册卖 RM32。小欣付了 RM40。","question_zh":"店员应找回多少？","options":["RM5","RM9","RM13","RM8"],"correct_index":3,"explanation_zh":"40 − 32 = 8。应找回 RM8。"},
  {"id":420,"year":2,"topic":"理财与RM货币","scenario_zh":"乒乓球拍卖 RM43。小欣付了 RM60。","question_zh":"店员应找回多少？","options":["RM17","RM14","RM18","RM22"],"correct_index":0,"explanation_zh":"60 − 43 = 17。应找回 RM17。"},
  {"id":421,"year":2,"topic":"理财与RM货币","scenario_zh":"水彩笔每套 RM8。小华买了 5 套。","question_zh":"一共要付多少？","options":["RM46","RM40","RM36","RM42"],"correct_index":1,"explanation_zh":"8 × 5 = 40，所以一共要付 RM40。"},
  {"id":422,"year":2,"topic":"理财与RM货币","scenario_zh":"杯垫每套 RM6。小华买了 4 套。","question_zh":"一共要付多少？","options":["RM26","RM30","RM24","RM20"],"correct_index":2,"explanation_zh":"6 × 4 = 24，所以一共要付 RM24。"},
  {"id":423,"year":2,"topic":"理财与RM货币","scenario_zh":"兴趣班的活动费是 RM48，由 8 位同学平分。","question_zh":"每位同学应付多少？","options":["RM4","RM7","RM10","RM6"],"correct_index":3,"explanation_zh":"48 ÷ 8 = 6，所以每人付 RM6。"},
  {"id":424,"year":2,"topic":"理财与RM货币","scenario_zh":"园艺组的材料费是 RM60，由 5 位同学平分。","question_zh":"每位同学应付多少？","options":["RM12","RM10","RM13","RM16"],"correct_index":0,"explanation_zh":"60 ÷ 5 = 12，所以每人付 RM12。"},
  {"id":425,"year":2,"topic":"时间与时刻","scenario_zh":"短针在 3 时之后，长针从 12 顺时针走了 5 个小刻度。","question_zh":"钟面显示什么时间？","options":["3:55","3:05","4:05","3:10"],"correct_index":1,"explanation_zh":"短针还没有到下一小时，长针指向第 5 个分钟刻度，所以是 3:05。"},
  {"id":426,"year":2,"topic":"时间与时刻","scenario_zh":"短针在 6 时之后，长针从 12 顺时针走了 10 个小刻度。","question_zh":"钟面显示什么时间？","options":["6:15","6:00","6:10","7:10"],"correct_index":2,"explanation_zh":"短针还没有到下一小时，长针指向第 10 个分钟刻度，所以是 6:10。"},
  {"id":427,"year":2,"topic":"时间与时刻","scenario_zh":"短针在 8 时之后，长针从 12 顺时针走了 40 个小刻度。","question_zh":"钟面显示什么时间？","options":["9:40","8:45","8:30","8:40"],"correct_index":3,"explanation_zh":"短针还没有到下一小时，长针指向第 40 个分钟刻度，所以是 8:40。"},
  {"id":428,"year":2,"topic":"时间与时刻","scenario_zh":"短针在 1 时之后，长针从 12 顺时针走了 55 个小刻度。","question_zh":"钟面显示什么时间？","options":["1:55","2:55","1:00","1:45"],"correct_index":0,"explanation_zh":"短针还没有到下一小时，长针指向第 55 个分钟刻度，所以是 1:55。"},
  {"id":429,"year":2,"topic":"时间与时刻","scenario_zh":"短针在 11 时之后，长针从 12 顺时针走了 25 个小刻度。","question_zh":"钟面显示什么时间？","options":["11:15","11:25","12:25","11:30"],"correct_index":1,"explanation_zh":"短针还没有到下一小时，长针指向第 25 个分钟刻度，所以是 11:25。"},
  {"id":430,"year":2,"topic":"时间与时刻","scenario_zh":"短针在 4 时之后，长针从 12 顺时针走了 35 个小刻度。","question_zh":"钟面显示什么时间？","options":["4:40","4:25","4:35","5:35"],"correct_index":2,"explanation_zh":"短针还没有到下一小时，长针指向第 35 个分钟刻度，所以是 4:35。"},
  {"id":431,"year":2,"topic":"时间与时刻","scenario_zh":"短针在 2 时之后，长针从 12 顺时针走了 15 个小刻度。","question_zh":"钟面显示什么时间？","options":["3:15","2:20","2:05","2:15"],"correct_index":3,"explanation_zh":"短针还没有到下一小时，长针指向第 15 个分钟刻度，所以是 2:15。"},
  {"id":432,"year":2,"topic":"时间与时刻","scenario_zh":"短针在 10 时之后，长针从 12 顺时针走了 45 个小刻度。","question_zh":"钟面显示什么时间？","options":["10:45","11:45","10:50","10:35"],"correct_index":0,"explanation_zh":"短针还没有到下一小时，长针指向第 45 个分钟刻度，所以是 10:45。"},
  {"id":433,"year":2,"topic":"时间与时刻","scenario_zh":"美术营时间表：剪纸 8:15、画画 8:40、拼贴 9:10。","question_zh":"画画在什么时候开始？","options":["12:00","8:40","8:15","9:10"],"correct_index":1,"explanation_zh":"找到“画画”这一行，读出右边的时间 8:40。"},
  {"id":434,"year":2,"topic":"时间与时刻","scenario_zh":"义卖会时间表：开场 9:05、故事分享 9:35、收拾 10:20。","question_zh":"收拾在什么时候开始？","options":["9:35","12:00","10:20","9:05"],"correct_index":2,"explanation_zh":"找到“收拾”这一行，读出右边的时间 10:20。"},
  {"id":435,"year":2,"topic":"时间与时刻","scenario_zh":"图书馆时间表：选书 10:25、朗读 10:50、借书 11:15。","question_zh":"选书在什么时候开始？","options":["10:50","11:15","12:00","10:25"],"correct_index":3,"explanation_zh":"找到“选书”这一行，读出右边的时间 10:25。"},
  {"id":436,"year":2,"topic":"时间与时刻","scenario_zh":"科学日时间表：看标本 1:10、实验 1:45、分享 2:05。","question_zh":"实验在什么时候开始？","options":["1:45","1:10","2:05","12:00"],"correct_index":0,"explanation_zh":"找到“实验”这一行，读出右边的时间 1:45。"},
  {"id":437,"year":2,"topic":"时间与时刻","scenario_zh":"学校的早晨活动持续了一个小时。","question_zh":"一个小时有多少分钟？","options":["12 分钟","60 分钟","30 分钟","24 分钟"],"correct_index":1,"explanation_zh":"分针走一圈是 60 分钟，也就是 1 小时。"},
  {"id":438,"year":2,"topic":"时间与时刻","scenario_zh":"从今天早上相同的时刻到明天早上，正好过了一天。","question_zh":"一天共有多少小时？","options":["48 小时","60 小时","24 小时","12 小时"],"correct_index":2,"explanation_zh":"时针转两圈才到第二天同一时刻，12 + 12 = 24 小时。"},
  {"id":439,"year":2,"topic":"时间与时刻","scenario_zh":"小美在时间卡上写着“下午三时零五分”。","question_zh":"哪一个写法和时间卡相符？","options":["下午 3:50","上午 3:05","下午 5:03","下午 3:05"],"correct_index":3,"explanation_zh":"三时是 3 小时，零五分写作 :05，时段是下午。"},
  {"id":440,"year":2,"topic":"时间与时刻","scenario_zh":"老师写了“上午九时半”。","question_zh":"哪一个写法正确？","options":["上午 9:30","上午 9:03","下午 9:30","上午 8:30"],"correct_index":0,"explanation_zh":"半小时是 30 分钟，九时半就是 9:30。"},
  {"id":441,"year":2,"topic":"度量衡","scenario_zh":"橡皮的左端对齐 0 cm，右端对齐 5 cm。","question_zh":"橡皮长多少厘米？","options":["6 cm","5 cm","3 cm","4 cm"],"correct_index":1,"explanation_zh":"从 0 cm 量到 5 cm，长度是 5 cm。"},
  {"id":442,"year":2,"topic":"度量衡","scenario_zh":"美术纸条的左端对齐 0 cm，右端对齐 8 cm。","question_zh":"美术纸条长多少厘米？","options":["7 cm","9 cm","8 cm","6 cm"],"correct_index":2,"explanation_zh":"从 0 cm 量到 8 cm，长度是 8 cm。"},
  {"id":443,"year":2,"topic":"度量衡","scenario_zh":"标签纸的左端对齐 0 cm，右端对齐 11 cm。","question_zh":"标签纸长多少厘米？","options":["9 cm","10 cm","12 cm","11 cm"],"correct_index":3,"explanation_zh":"从 0 cm 量到 11 cm，长度是 11 cm。"},
  {"id":444,"year":2,"topic":"度量衡","scenario_zh":"树叶的左端对齐 0 cm，右端对齐 7 cm。","question_zh":"树叶长多少厘米？","options":["7 cm","5 cm","6 cm","8 cm"],"correct_index":0,"explanation_zh":"从 0 cm 量到 7 cm，长度是 7 cm。"},
  {"id":445,"year":2,"topic":"度量衡","scenario_zh":"透明量杯里的液面对齐 100 mL 的刻度。","question_zh":"量杯里有多少毫升的水？","options":["400 mL","100 mL","200 mL","300 mL"],"correct_index":1,"explanation_zh":"平视液面，它与 100 mL 的刻度线齐平。"},
  {"id":446,"year":2,"topic":"度量衡","scenario_zh":"实验量杯里的液面对齐 200 mL 的刻度。","question_zh":"量杯里有多少毫升的水？","options":["300 mL","400 mL","200 mL","100 mL"],"correct_index":2,"explanation_zh":"平视液面，它与 200 mL 的刻度线齐平。"},
  {"id":447,"year":2,"topic":"度量衡","scenario_zh":"带把手的量杯里的液面对齐 400 mL 的刻度。","question_zh":"量杯里有多少毫升的水？","options":["100 mL","200 mL","300 mL","400 mL"],"correct_index":3,"explanation_zh":"平视液面，它与 400 mL 的刻度线齐平。"},
  {"id":448,"year":2,"topic":"度量衡","scenario_zh":"大口量杯里的液面对齐 500 mL 的刻度。","question_zh":"量杯里有多少毫升的水？","options":["500 mL","100 mL","200 mL","300 mL"],"correct_index":0,"explanation_zh":"平视液面，它与 500 mL 的刻度线齐平。"},
  {"id":449,"year":2,"topic":"度量衡","scenario_zh":"用秤称一包坚果。指针对准 300 g 的刻度。","question_zh":"一包坚果重多少？","options":["500 g","300 g","200 g","400 g"],"correct_index":1,"explanation_zh":"先看单位，再读指针对准的刻度：300 g。"},
  {"id":450,"year":2,"topic":"度量衡","scenario_zh":"用秤称一袋豆子。指针对准 700 g 的刻度。","question_zh":"一袋豆子重多少？","options":["800 g","900 g","700 g","600 g"],"correct_index":2,"explanation_zh":"先看单位，再读指针对准的刻度：700 g。"},
  {"id":451,"year":2,"topic":"度量衡","scenario_zh":"用秤称一篮番石榴。指针对准 3 kg 的刻度。","question_zh":"一篮番石榴重多少？","options":["2 kg","4 kg","5 kg","3 kg"],"correct_index":3,"explanation_zh":"先看单位，再读指针对准的刻度：3 kg。"},
  {"id":452,"year":2,"topic":"度量衡","scenario_zh":"用秤称一袋土壤。指针对准 6 kg 的刻度。","question_zh":"一袋土壤重多少？","options":["6 kg","5 kg","7 kg","8 kg"],"correct_index":0,"explanation_zh":"先看单位，再读指针对准的刻度：6 kg。"},
  {"id":453,"year":2,"topic":"度量衡","scenario_zh":"阿玲想量一块橡皮的长度。","question_zh":"哪一个单位最合适？","options":["克（g）","厘米（cm）","千克（kg）","毫升（mL）"],"correct_index":1,"explanation_zh":"橡皮很短，用厘米比较方便。"},
  {"id":454,"year":2,"topic":"度量衡","scenario_zh":"书架 A 高约 1 m，书架 B 明显比它高。","question_zh":"怎样估计书架 B 的高度比较合理？","options":["正好 1 m","不到 10 cm","大于 1 m","小于 1 m"],"correct_index":2,"explanation_zh":"B 比 1 m 的书架高，所以应大于 1 m。"},
  {"id":455,"year":2,"topic":"度量衡","scenario_zh":"乐乐想称一袋水果有多重。","question_zh":"应该用哪一样工具？","options":["卷尺","秒表","量杯","秤"],"correct_index":3,"explanation_zh":"秤用来测量物体的质量。"},
  {"id":456,"year":2,"topic":"度量衡","scenario_zh":"妈妈想量一小瓶药水的体积。","question_zh":"哪个单位最适合？","options":["毫升（mL）","米（m）","克（g）","小时"],"correct_index":0,"explanation_zh":"药水是液体，容量较小，用毫升。"},
  {"id":457,"year":2,"topic":"度量衡","scenario_zh":"一个大水壶的容量约 2 L。一个小杯明显装得更少。","question_zh":"怎样估计小杯的容量？","options":["用千克表示","少于 2 L","多于 2 L","正好 2 L"],"correct_index":1,"explanation_zh":"小杯容纳的液体比 2 L 的水壶少，所以容量小于 2 L。"},
  {"id":458,"year":2,"topic":"形状与空间","scenario_zh":"图中画出一个三角形。","question_zh":"图中的图形有多少个顶点？","options":["4","5","3","2"],"correct_index":2,"explanation_zh":"三条边相交形成三个顶点。"},
  {"id":459,"year":2,"topic":"形状与空间","scenario_zh":"图中画出一个长方形。","question_zh":"图中的图形有多少条直边？","options":["2","3","5","4"],"correct_index":3,"explanation_zh":"长方形上下各一条直边，左右也各一条，共四条。"},
  {"id":460,"year":2,"topic":"形状与空间","scenario_zh":"图中画出一个五边形。","question_zh":"图中的图形有多少条边？","options":["5","3","4","6"],"correct_index":0,"explanation_zh":"沿图形外围数，共有五条边。"},
  {"id":461,"year":2,"topic":"形状与空间","scenario_zh":"图中画出一个六边形。","question_zh":"图中的图形有多少个顶点？","options":["7","6","4","5"],"correct_index":1,"explanation_zh":"每相邻两条边相交成一个顶点；图中共有六个。"},
  {"id":462,"year":2,"topic":"形状与空间","scenario_zh":"图中画出一个圆形。","question_zh":"图中的图形有哪些边？","options":["四条直边","两条直边和一条弯边","只有弯边","只有直边"],"correct_index":2,"explanation_zh":"圆形的边是连续弯曲的，没有直边。"},
  {"id":463,"year":2,"topic":"形状与空间","scenario_zh":"图中画出一个八边形。","question_zh":"图中的图形有多少条直边？","options":["5","6","7","8"],"correct_index":3,"explanation_zh":"沿外框数一数，一共有八条直边。"},
  {"id":464,"year":2,"topic":"形状与空间","scenario_zh":"模型像一颗骰子，六个面都是相同的正方形。","question_zh":"图中的立体模型叫什么？","options":["正方体","长方体","圆锥体","圆柱体"],"correct_index":0,"explanation_zh":"六个同样的正方形是正方体的面。"},
  {"id":465,"year":2,"topic":"形状与空间","scenario_zh":"模型像一个纸巾盒，呈长盒子形。","question_zh":"图中的立体模型叫什么？","options":["圆柱体","长方体","正方体","圆锥体"],"correct_index":1,"explanation_zh":"它像长盒子，是长方体。"},
  {"id":466,"year":2,"topic":"形状与空间","scenario_zh":"模型有一个圆形底面，上端收成尖点。","question_zh":"图中的立体模型叫什么？","options":["长方体","圆柱体","圆锥体","正方体"],"correct_index":2,"explanation_zh":"有圆形底面及一个尖顶的是圆锥体。"},
  {"id":467,"year":2,"topic":"形状与空间","scenario_zh":"模型上、下两端都是相同的圆形。","question_zh":"图中的立体模型叫什么？","options":["正方体","长方体","圆锥体","圆柱体"],"correct_index":3,"explanation_zh":"两个相同的圆形是圆柱体的两个底面。"},
  {"id":468,"year":2,"topic":"形状与空间","scenario_zh":"模型像一个圆滚滚的球，表面没有平面。","question_zh":"图中的立体模型叫什么？","options":["球体","正方体","长方体","圆锥体"],"correct_index":0,"explanation_zh":"它只有弯曲表面，是球体。"},
  {"id":469,"year":2,"topic":"形状与空间","scenario_zh":"模型的底是正方形，四个三角形侧面都连到同一个尖顶。","question_zh":"图中的立体模型叫什么？","options":["圆锥体","正方形底的棱锥","正方体","长方体"],"correct_index":1,"explanation_zh":"这个模型的正方形底和四个三角形侧面组成正方形底的棱锥。"},
  {"id":470,"year":2,"topic":"形状与空间","scenario_zh":"展开图有六个一样大的正方形：五个正方形接成十字形，十字形下端再接一格。","question_zh":"把展开图正确折起来，会得到什么？","options":["圆锥体","球体","正方体","圆柱体"],"correct_index":2,"explanation_zh":"折起来时，六个大小相同的正方形围成正方体。"},
  {"id":471,"year":2,"topic":"形状与空间","scenario_zh":"展开图有六个一样大的正方形：四格排成一行，第二格上方和第三格下方各接一格。","question_zh":"把展开图正确折起来，会得到什么？","options":["圆柱体","圆锥体","球体","正方体"],"correct_index":3,"explanation_zh":"折起来时，六个大小相同的正方形围成正方体。"},
  {"id":472,"year":2,"topic":"形状与空间","scenario_zh":"展开图有三对相同的长方形，没有正方形。","question_zh":"折起来会得到什么？","options":["长方体","正方体","圆锥体","圆柱体"],"correct_index":0,"explanation_zh":"三对大小两两相同的长方形围成长盒子，即长方体。"},
  {"id":473,"year":2,"topic":"形状与空间","scenario_zh":"展开图包含两个相同的圆和一个长方形。","question_zh":"卷起长方形，再接上两个圆，会得到什么？","options":["圆锥体","圆柱体","正方体","球体"],"correct_index":1,"explanation_zh":"长方形围成侧面，两个圆分别盖住上下两端。"},
  {"id":474,"year":2,"topic":"形状与空间","scenario_zh":"展开图的中间有一个正方形。它的每条边都连着一个三角形。","question_zh":"把这张展开图正确折起来，会得到什么？","options":["正方体","球体","正方形底的棱锥","圆柱体"],"correct_index":2,"explanation_zh":"正方形是底面，四个三角形向上折并在尖顶相遇。"},
  {"id":475,"year":2,"topic":"数据处理","scenario_zh":"借书记录：绘本 8、图鉴 6、漫画 4。","question_zh":"哪一项的数量最多？","options":["图鉴","漫画","各项一样多","绘本"],"correct_index":3,"explanation_zh":"绘本是 8，图鉴是 6，漫画是 4；所以绘本的数量最多。"},
  {"id":476,"year":2,"topic":"数据处理","scenario_zh":"小组种的花：紫花 5、黄花 9、白花 7。","question_zh":"哪一项的数量最少？","options":["紫花","黄花","白花","各项一样多"],"correct_index":0,"explanation_zh":"紫花是 5，黄花是 9，白花是 7；所以紫花的数量最少。"},
  {"id":477,"year":2,"topic":"数据处理","scenario_zh":"早晨送达的箱子：周一 10、周二 7、周三 5。","question_zh":"数量最多的一项比最少的一项多多少？","options":["7","5","4","6"],"correct_index":1,"explanation_zh":"10 − 5 = 5。"},
  {"id":478,"year":2,"topic":"数据处理","scenario_zh":"美术材料盒：彩纸 3、木棒 8、绳圈 6。","question_zh":"彩纸和绳圈两项合起来是多少？","options":["10","12","9","7"],"correct_index":2,"explanation_zh":"3 + 6 = 9。"},
  {"id":479,"year":2,"topic":"数据处理","scenario_zh":"果园采摘：青芒果 12、番石榴 10、红毛丹 7。","question_zh":"番石榴这一项的数量是多少？","options":["12","7","13","10"],"correct_index":3,"explanation_zh":"找到“番石榴”那一项，读出 10。"},
  {"id":480,"year":2,"topic":"数据处理","scenario_zh":"图书角归还：周一 4、周二 5、周三 9。","question_zh":"哪一项的数量最多？","options":["周三","周一","周二","各项一样多"],"correct_index":0,"explanation_zh":"周一是 4，周二是 5，周三是 9；所以周三的数量最多。"},
  {"id":481,"year":2,"topic":"数据处理","scenario_zh":"贴纸投票：海洋 6、星空 10、森林 8。","question_zh":"数量最多的一项比最少的一项多多少？","options":["6","4","3","5"],"correct_index":1,"explanation_zh":"10 − 6 = 4。"},
  {"id":482,"year":2,"topic":"数据处理","scenario_zh":"回收活动：纸盒 8、铁罐 11、塑料瓶 9。","question_zh":"纸盒和塑料瓶两项合起来是多少？","options":["18","20","17","15"],"correct_index":2,"explanation_zh":"8 + 9 = 17。"},
  {"id":483,"year":2,"topic":"数据处理","scenario_zh":"幼苗观察：豆苗 7、玉米苗 6、花苗 8。","question_zh":"玉米苗这一项的数量是多少？","options":["7","8","9","6"],"correct_index":3,"explanation_zh":"找到“玉米苗”那一项，读出 6。"},
  {"id":484,"year":2,"topic":"数据处理","scenario_zh":"工艺展示：纸船 10、风车 4、纸袋 9。","question_zh":"哪一项的数量最少？","options":["风车","纸船","纸袋","各项一样多"],"correct_index":0,"explanation_zh":"纸船是 10，风车是 4，纸袋是 9；所以风车的数量最少。"},
  {"id":485,"year":2,"topic":"数据处理","scenario_zh":"运动项目投票：跑步 11、游泳 8、踢球 6。","question_zh":"数量最多的一项比最少的一项多多少？","options":["7","5","4","6"],"correct_index":1,"explanation_zh":"11 − 6 = 5。"},
  {"id":486,"year":2,"topic":"数据处理","scenario_zh":"宠物照片展：小狗 6、小猫 8、小兔 5。","question_zh":"小狗和小兔两项合起来是多少？","options":["12","14","11","9"],"correct_index":2,"explanation_zh":"6 + 5 = 11。"},
  {"id":487,"year":2,"topic":"数据处理","scenario_zh":"图书角新增书籍：童话书 9、故事书 8、科学书 12。","question_zh":"故事书这一项的数量是多少？","options":["9","12","13","8"],"correct_index":3,"explanation_zh":"找到“故事书”那一项，读出 8。"},
  {"id":488,"year":2,"topic":"数据处理","scenario_zh":"三个班捐出的植物：松树苗 7、果树苗 11、花苗 4。","question_zh":"松树苗和花苗两项合起来是多少？","options":["11","9","12","14"],"correct_index":0,"explanation_zh":"7 + 4 = 11。"},
  {"id":489,"year":2,"topic":"数据处理","scenario_zh":"文具收集表：铅笔 7、量尺 9、橡皮 6。","question_zh":"哪一项的数量最多？","options":["各项一样多","量尺","铅笔","橡皮"],"correct_index":1,"explanation_zh":"铅笔是 7，量尺是 9，橡皮是 6；所以量尺的数量最多。"},
  {"id":490,"year":2,"topic":"数据处理","scenario_zh":"班级参观地点投票：农场 9、果园 5、博物馆 7。","question_zh":"数量最多的一项比最少的一项多多少？","options":["5","6","4","3"],"correct_index":2,"explanation_zh":"9 − 5 = 4。"},
  {"id":491,"year":3,"topic":"整数与基本运算","scenario_zh":"学校图书室有 1 265 本中文书和 1 438 本英文书。这个月又添了 307 本图画书。","question_zh":"现在一共有多少本书？","options":["3 100","3 010","2 713","2 910"],"correct_index":1,"explanation_zh":"1 265 + 1 438 = 2 703，再加 307 得 3 010。"},
  {"id":492,"year":3,"topic":"整数与基本运算","scenario_zh":"体育馆原有 2 460 个座位。维修期间关闭了 385 个，比赛当天又恢复了 125 个。","question_zh":"比赛当天有多少个座位可用？","options":["1 950","2 075","2 340","2 200"],"correct_index":3,"explanation_zh":"2 460 − 385 = 2 075，再加 125 得 2 200。"},
  {"id":493,"year":3,"topic":"整数与基本运算","scenario_zh":"农场星期一收了 2 325 个鸡蛋，星期二比星期一少收 486 个。","question_zh":"星期二收了多少个鸡蛋？","options":["1 839","1 910","2 811","1 939"],"correct_index":0,"explanation_zh":"比星期一少 486 个，用 2 325 − 486 = 1 839。"},
  {"id":494,"year":3,"topic":"整数与基本运算","scenario_zh":"园艺组种了 8 排花，每排有 123 株。","question_zh":"一共种了多少株花？","options":["131","984","924","894"],"correct_index":1,"explanation_zh":"8 排都有 123 株，所以 123 × 8 = 984。"},
  {"id":495,"year":3,"topic":"整数与基本运算","scenario_zh":"博物馆准备了 756 张贴纸，平均装进 7 个信封。","question_zh":"每个信封里有多少张贴纸？","options":["118","96","108","107"],"correct_index":2,"explanation_zh":"756 ÷ 7 = 108；108 × 7 = 756。"},
  {"id":496,"year":3,"topic":"整数与基本运算","scenario_zh":"文具店原有 876 枝铅笔，今天卖了 275 枝。","question_zh":"还剩多少枝铅笔？","options":["601","876","611","531"],"correct_index":0,"explanation_zh":"876 − 275 = 601。"},
  {"id":497,"year":3,"topic":"整数与基本运算","scenario_zh":"清洁小组收了 696 个可回收物品，平均分给 8 组来分类。","question_zh":"每组分到多少个物品？","options":["88","87","51","36"],"correct_index":1,"explanation_zh":"696 ÷ 8 = 87。"},
  {"id":498,"year":3,"topic":"整数与基本运算","scenario_zh":"果园上午装好 630 个橙子，下午又装了 173 个。","question_zh":"全天共装好多少个橙子？","options":["703","813","803","630"],"correct_index":2,"explanation_zh":"630 + 173 = 803。"},
  {"id":499,"year":3,"topic":"整数与基本运算","scenario_zh":"礼堂可以坐 3 125 人。第一场有 1 847 位观众。","question_zh":"第一场还有多少个空位？","options":["1 378","1 288","4 972","1 278"],"correct_index":3,"explanation_zh":"总座位减去人数：3 125 − 1 847 = 1 278。"},
  {"id":500,"year":3,"topic":"整数与基本运算","scenario_zh":"制作风筝需要 560 张纸。老师已经拿到了 238 张，又找来 157 张。","question_zh":"还缺多少张纸？","options":["175","165","322","403"],"correct_index":1,"explanation_zh":"238 + 157 = 395，560 − 395 = 165。"},
  {"id":501,"year":3,"topic":"整数与基本运算","scenario_zh":"两所学校合作种树。第一所种了 1 575 棵，第二所种了 1 920 棵。","question_zh":"两所学校种的树相差多少棵？","options":["445","3 495","345","355"],"correct_index":2,"explanation_zh":"比较多少，应从较大的数减去较小的数：1 920 − 1 575 = 345。"},
  {"id":502,"year":3,"topic":"整数与基本运算","scenario_zh":"面包房星期五上午做了 992 个餐包，下午又做了 112 个。","question_zh":"星期五一共做了多少个餐包？","options":["992","1 004","1 084","1 104"],"correct_index":3,"explanation_zh":"992 + 112 = 1 104。"},
  {"id":503,"year":3,"topic":"整数与基本运算","scenario_zh":"操场边原有 504 个球。三年级领走了 145 个。","question_zh":"还剩多少个球？","options":["359","504","369","449"],"correct_index":0,"explanation_zh":"504 − 145 = 359。"},
  {"id":504,"year":3,"topic":"整数与基本运算","scenario_zh":"动物园上个月卖出 3 760 张入场券。这个月比上个月多卖 545 张。","question_zh":"这个月卖了多少张入场券？","options":["4 205","3 215","4 305","4 215"],"correct_index":2,"explanation_zh":"3 760 + 545 = 4 305。"},
  {"id":505,"year":3,"topic":"整数与基本运算","scenario_zh":"学校把 2 160 张邀请卡平均分给 9 个班。","question_zh":"每班分到多少张邀请卡？","options":["256","246","272","240"],"correct_index":3,"explanation_zh":"2 160 ÷ 9 = 240。"},
  {"id":506,"year":3,"topic":"整数与基本运算","scenario_zh":"科学周上午有 1 473 人到场，下午有 1 689 人，晚上有 722 人。","question_zh":"这三个时段合计有多少人次到场？","options":["3 884","3 162","3 904","3 874"],"correct_index":0,"explanation_zh":"1 473 + 1 689 = 3 162；再加 722 得 3 884。"},
  {"id":507,"year":3,"topic":"整数与基本运算","scenario_zh":"义卖会买了 70 个纸袋，每包有 10 个。","question_zh":"义卖会买了多少包纸袋？","options":["15","7","6","8"],"correct_index":1,"explanation_zh":"70 ÷ 10 = 7。"},
  {"id":508,"year":3,"topic":"整数与基本运算","scenario_zh":"仓库有 1 350 个纸盒。上午送出 275 个，下午送出的数量与上午相同。","question_zh":"仓库里还剩多少个？","options":["1 075","900","780","800"],"correct_index":3,"explanation_zh":"送出 275 + 275 = 550；1 350 − 550 = 800。"},
  {"id":509,"year":3,"topic":"整数与基本运算","scenario_zh":"老师把 1 086 张彩纸平均分给 6 个展品小组。","question_zh":"每组领到多少张彩纸？","options":["181","156","171","1 710"],"correct_index":0,"explanation_zh":"1 086 ÷ 6 = 181。"},
  {"id":510,"year":3,"topic":"理财与RM货币","scenario_zh":"美术组购买颜料和画笔，价格分别是 RM36.80 和 RM17.55。","question_zh":"一共花了多少钱？","options":["RM54.45","RM54.35","RM44.35","RM53.35"],"correct_index":1,"explanation_zh":"把两件物品的价钱相加：RM36.80 + RM17.55 = RM54.35。"},
  {"id":511,"year":3,"topic":"理财与RM货币","scenario_zh":"小琪用 RM50.00 付款，买了一副价值 RM27.65 的球拍。","question_zh":"可以找回多少钱？","options":["RM23.35","RM22.45","RM22.35","RM27.35"],"correct_index":2,"explanation_zh":"付出的钱减去球拍价钱：RM50.00 − RM27.65 = RM22.35。"},
  {"id":512,"year":3,"topic":"理财与RM货币","scenario_zh":"一盒彩笔卖 RM14.25。学校买了 6 盒。","question_zh":"一共要付多少钱？","options":["RM85.50","RM84.50","RM85.60","RM20.25"],"correct_index":0,"explanation_zh":"RM14.25 × 6 = RM85.50。"},
  {"id":513,"year":3,"topic":"理财与RM货币","scenario_zh":"4 位同学平均分担 RM38.40 的材料费。","question_zh":"每位需付多少钱？","options":["RM10.60","RM9.60","RM8.60","RM9.85"],"correct_index":1,"explanation_zh":"把 RM38.40 平均分成 4 份：RM38.40 ÷ 4 = RM9.60。"},
  {"id":514,"year":3,"topic":"理财与RM货币","scenario_zh":"小安存了 RM75.50。买书花了 RM26.80，买本子花了 RM8.90。","question_zh":"小安还剩多少钱？","options":["RM39.70","RM40.80","RM39.80","RM48.70"],"correct_index":2,"explanation_zh":"RM75.50 − RM26.80 = RM48.70；RM48.70 − RM8.90 = RM39.80。"},
  {"id":515,"year":3,"topic":"理财与RM货币","scenario_zh":"学校买椅子共花了 RM77.00，买桌子花了 RM126.90。","question_zh":"学校一共花了多少钱？","options":["RM165.40","RM193.90","RM204.90","RM203.90"],"correct_index":3,"explanation_zh":"RM77.00 + RM126.90 = RM203.90。"},
  {"id":516,"year":3,"topic":"理财与RM货币","scenario_zh":"运动会收入 RM246.75，买奖品花了 RM97.85。","question_zh":"收入还剩多少钱？","options":["RM344.60","RM148.90","RM147.90","RM149.90"],"correct_index":1,"explanation_zh":"RM246.75 − RM97.85 = RM148.90。"},
  {"id":517,"year":3,"topic":"理财与RM货币","scenario_zh":"两个班捐款，甲班捐 RM48.95，乙班比甲班多捐 RM13.75。","question_zh":"乙班捐了多少钱？","options":["RM61.70","RM62.80","RM62.70","RM35.20"],"correct_index":2,"explanation_zh":"乙班捐得较多，用加法：RM48.95 + RM13.75 = RM62.70。"},
  {"id":518,"year":3,"topic":"理财与RM货币","scenario_zh":"一本绘本原价 RM28.40，现减价 RM5.75。","question_zh":"现价是多少？","options":["RM21.65","RM23.65","RM34.15","RM22.65"],"correct_index":3,"explanation_zh":"从原价减去减价金额：RM28.40 − RM5.75 = RM22.65。"},
  {"id":519,"year":3,"topic":"理财与RM货币","scenario_zh":"校队平分 RM139.50 的车资，共有 5 人。","question_zh":"每人付多少钱？","options":["RM27.90","RM27.80","RM28.90","RM25.50"],"correct_index":0,"explanation_zh":"RM139.50 ÷ 5 = RM27.90。"},
  {"id":520,"year":3,"topic":"理财与RM货币","scenario_zh":"展览会的门票每张 RM8.60。老师买 9 张票。","question_zh":"买票一共需要多少钱？","options":["RM78.00","RM80.60","RM77.40","RM76.40"],"correct_index":2,"explanation_zh":"RM8.60 × 9 = RM77.40。"},
  {"id":521,"year":3,"topic":"理财与RM货币","scenario_zh":"社团有 RM64.00，收到了 RM35.70 的捐款，后来又花了 RM23.45。","question_zh":"最后还有多少钱？","options":["RM99.70","RM75.25","RM77.25","RM76.25"],"correct_index":3,"explanation_zh":"RM64.00 + RM35.70 = RM99.70；减 RM23.45 得 RM76.25。"},
  {"id":522,"year":3,"topic":"理财与RM货币","scenario_zh":"一家文具店进货 10 套笔，每套进价 RM12.45。","question_zh":"这批笔的进货费用是多少？","options":["RM124.50","RM123.50","RM124.05","RM12.45"],"correct_index":0,"explanation_zh":"RM12.45 × 10 = RM124.50。"},
  {"id":523,"year":3,"topic":"理财与RM货币","scenario_zh":"三个班级分别筹得 RM65.60、RM84.45 和 RM123.25。","question_zh":"共筹得多少钱？","options":["RM274.30","RM273.30","RM263.30","RM273.20"],"correct_index":1,"explanation_zh":"RM65.60 + RM84.45 = RM150.05，再加 RM123.25 得 RM273.30。"},
  {"id":524,"year":3,"topic":"理财与RM货币","scenario_zh":"仓库订了 100 个纸袋，每个 RM0.35。","question_zh":"一共要付多少钱？","options":["RM30.50","RM3.50","RM350.00","RM35.00"],"correct_index":3,"explanation_zh":"RM0.35 × 100 = RM35.00。"},
  {"id":525,"year":3,"topic":"理财与RM货币","scenario_zh":"练习货币卡上印有 SGD 和 Singapore dollar。","question_zh":"图中是哪一个国家的货币？","options":["新加坡","泰国","印度尼西亚","菲律宾"],"correct_index":0,"explanation_zh":"SGD 是新加坡元的货币代码。"},
  {"id":526,"year":3,"topic":"理财与RM货币","scenario_zh":"练习货币卡上印有 THB 和 Thai baht。","question_zh":"图中是哪一个国家的货币？","options":["文莱","泰国","新加坡","越南"],"correct_index":1,"explanation_zh":"THB 是泰铢的货币代码。"},
  {"id":527,"year":3,"topic":"理财与RM货币","scenario_zh":"小明的午餐还没买，书包里已有一支能用的笔。他想再买一支新款笔。","question_zh":"如果钱只够买一样，应该先买什么？","options":["贴纸","玩具车","午餐","新款笔"],"correct_index":2,"explanation_zh":"午餐是今天的需要；已有可用的笔，新款笔可以等。"},
  {"id":528,"year":3,"topic":"理财与RM货币","scenario_zh":"小静打算把一部分零用钱留下，以便日后购买学习用品。","question_zh":"她把钱留下来的做法叫什么？","options":["储蓄","消费","借款","找钱"],"correct_index":0,"explanation_zh":"把现在不用的钱留下来，以后再用，就是储蓄。"},
  {"id":529,"year":3,"topic":"时间与时刻","scenario_zh":"周六足球训练持续 2 小时 15 分钟。","question_zh":"这等于多少分钟？","options":["75 分钟","135 分钟","125 分钟","215 分钟"],"correct_index":1,"explanation_zh":"2 小时等于 120 分钟；120 + 15 = 135。"},
  {"id":530,"year":3,"topic":"时间与时刻","scenario_zh":"一段热身音乐长 2 分 18 秒。","question_zh":"音乐一共长多少秒？","options":["218 秒","78 秒","138 秒","128 秒"],"correct_index":2,"explanation_zh":"2 分钟有 120 秒；再加 18 秒得 138 秒。"},
  {"id":531,"year":3,"topic":"时间与时刻","scenario_zh":"学校广播一共播放了 180 秒。","question_zh":"这等于多少分钟？","options":["2 分钟","4 分钟","18 分钟","3 分钟"],"correct_index":3,"explanation_zh":"1 分钟有 60 秒；180 ÷ 60 = 3。"},
  {"id":532,"year":3,"topic":"时间与时刻","scenario_zh":"小慧参加为期 4 周的阅读活动。","question_zh":"4 周合计有多少天？","options":["32 天","28 天","24 天","30 天"],"correct_index":1,"explanation_zh":"1 周有 7 天；4 × 7 = 28。"},
  {"id":533,"year":3,"topic":"时间与时刻","scenario_zh":"观察日记记录了 3 年的天气。","question_zh":"3 年一共有多少个月？","options":["30 个月","42 个月","36 个月","24 个月"],"correct_index":2,"explanation_zh":"1 年有 12 个月；3 × 12 = 36。"},
  {"id":534,"year":3,"topic":"时间与时刻","scenario_zh":"科学馆参观活动持续 150 分钟。","question_zh":"活动用了多少小时和分钟？","options":["1 小时 50 分钟","2 小时 15 分钟","3 小时 30 分钟","2 小时 30 分钟"],"correct_index":3,"explanation_zh":"150 = 120 + 30，120 分钟等于 2 小时。"},
  {"id":535,"year":3,"topic":"时间与时刻","scenario_zh":"小组先讨论 25 分钟，再制作 40 分钟，最后整理 15 分钟。","question_zh":"一共用了多少分钟？","options":["80 分钟","65 分钟","70 分钟","90 分钟"],"correct_index":0,"explanation_zh":"25 + 40 + 15 = 80。"},
  {"id":536,"year":3,"topic":"时间与时刻","scenario_zh":"视频原长 98 秒。剪掉开头 12 秒和结尾 9 秒。","question_zh":"剪好后还剩多少秒？","options":["89 秒","79 秒","77 秒","86 秒"],"correct_index":2,"explanation_zh":"98 − 12 − 9 = 77。"},
  {"id":537,"year":3,"topic":"时间与时刻","scenario_zh":"手工活动分为 3 个环节，每个环节 22 分钟。","question_zh":"总共需要多少分钟？","options":["44 分钟","62 分钟","69 分钟","66 分钟"],"correct_index":3,"explanation_zh":"22 × 3 = 66。"},
  {"id":538,"year":3,"topic":"时间与时刻","scenario_zh":"3 位同学平均使用 96 秒录制朗诵。","question_zh":"每人可用多少秒？","options":["32 秒","31 秒","33 秒","36 秒"],"correct_index":0,"explanation_zh":"96 ÷ 3 = 32。"},
  {"id":539,"year":3,"topic":"时间与时刻","scenario_zh":"两段广播分别长 1 分 45 秒和 2 分 35 秒。","question_zh":"合起来有多长？","options":["4 分 30 秒","4 分 20 秒","3 分 20 秒","4 分 10 秒"],"correct_index":1,"explanation_zh":"45 + 35 = 80 秒，即 1 分 20 秒；合计 1 + 2 + 1 = 4 分 20 秒。"},
  {"id":540,"year":3,"topic":"时间与时刻","scenario_zh":"原有 2 小时用于布置展览。实际用了 1 小时 35 分钟。","question_zh":"还剩多少分钟？","options":["15 分钟","35 分钟","45 分钟","25 分钟"],"correct_index":3,"explanation_zh":"2 小时 = 120 分钟，1 小时 35 分钟 = 95 分钟；120 − 95 = 25。"},
  {"id":541,"year":3,"topic":"时间与时刻","scenario_zh":"一场游戏有两轮，第一轮 75 秒，第二轮 47 秒。","question_zh":"两轮合共多少秒？","options":["122 秒","112 秒","125 秒","132 秒"],"correct_index":0,"explanation_zh":"75 + 47 = 122。"},
  {"id":542,"year":3,"topic":"时间与时刻","scenario_zh":"小华有 90 分钟练习，先读了 34 分钟，再写了 27 分钟。","question_zh":"还剩多少分钟？","options":["39 分钟","29 分钟","19 分钟","27 分钟"],"correct_index":1,"explanation_zh":"34 + 27 = 61，90 − 61 = 29。"},
  {"id":543,"year":3,"topic":"时间与时刻","scenario_zh":"学校安排 4 场简报，每场 18 分钟。","question_zh":"这 4 场简报一共多久？","options":["1 小时 22 分钟","2 小时 12 分钟","1 小时 12 分钟","1 小时 2 分钟"],"correct_index":2,"explanation_zh":"18 × 4 = 72 分钟。72 = 60 + 12。"},
  {"id":544,"year":3,"topic":"时间与时刻","scenario_zh":"有一段 4 分钟的录音，要平均分成 5 段。","question_zh":"每段长多少秒？","options":["48 秒","45 秒","50 秒","60 秒"],"correct_index":0,"explanation_zh":"4 分钟等于 240 秒；240 ÷ 5 = 48。"},
  {"id":545,"year":3,"topic":"时间与时刻","scenario_zh":"2027年4月的月历，第1天是星期四，班级旅行标记在14日。","question_zh":"班级旅行在星期几？","options":["星期日","星期三","星期四","星期五"],"correct_index":1,"explanation_zh":"在月历上找到 14 日，向上看所在栏，就是星期三。"},
  {"id":546,"year":3,"topic":"时间与时刻","scenario_zh":"2028年2月的月历，第1天是星期二，园艺活动标记在19日。","question_zh":"园艺活动在星期几？","options":["星期一","星期三","星期六","星期日"],"correct_index":2,"explanation_zh":"在月历上找到 19 日，向上看所在栏，就是星期六。"},
  {"id":547,"year":3,"topic":"时间与时刻","scenario_zh":"2027年7月的月历，第1天是星期四，科学展标记在27日。","question_zh":"科学展在星期几？","options":["星期三","星期四","星期六","星期二"],"correct_index":3,"explanation_zh":"在月历上找到 27 日，向上看所在栏，就是星期二。"},
  {"id":548,"year":3,"topic":"时间与时刻","scenario_zh":"短针在 6 与 7 之间；长针指向 8。","question_zh":"钟面显示几点几分？","options":["6 时 08 分","6 时 40 分","7 时 40 分","6 时 20 分"],"correct_index":1,"explanation_zh":"短针已过 6；长针每走一大格是 5 分钟：8 × 5 = 40。"},
  {"id":549,"year":3,"topic":"时间与时刻","scenario_zh":"短针在 11 与 12 之间；长针指向 7。","question_zh":"钟面显示几点几分？","options":["11 时 25 分","11 时 07 分","11 时 35 分","12 时 35 分"],"correct_index":2,"explanation_zh":"短针已过 11；长针每走一大格是 5 分钟：7 × 5 = 35。"},
  {"id":550,"year":3,"topic":"时间与时刻","scenario_zh":"短针在 3 与 4 之间；长针指向 11。","question_zh":"钟面显示几点几分？","options":["4 时 55 分","3 时 05 分","3 时 11 分","3 时 55 分"],"correct_index":3,"explanation_zh":"短针已过 3；长针每走一大格是 5 分钟：11 × 5 = 55。"},
  {"id":551,"year":3,"topic":"时间与时刻","scenario_zh":"课外活动时间表：绘画 9:15；阅读 10:05；羽毛球 10:35。","question_zh":"从「绘画」开始到「阅读」开始，相隔多久？","options":["50 分钟","55 分钟","60 分钟","65 分钟"],"correct_index":0,"explanation_zh":"把两个时刻换成从午夜起算的分钟数并相减，相隔 50 分钟。"},
  {"id":552,"year":3,"topic":"时间与时刻","scenario_zh":"小组简报时间表：兰组 8:45；梅组 9:00；竹组 9:25。","question_zh":"从「梅组」开始到「竹组」开始，相隔多久？","options":["35 分钟","40 分钟","25 分钟","30 分钟"],"correct_index":2,"explanation_zh":"把两个时刻换成从午夜起算的分钟数并相减，相隔 25 分钟。"},
  {"id":553,"year":3,"topic":"时间与时刻","scenario_zh":"农场参观时间表：看动物 13:30；做记号 14:10；喂羊 14:25。","question_zh":"从「看动物」开始到「喂羊」开始，相隔多久？","options":["60 分钟","65 分钟","70 分钟","55 分钟"],"correct_index":3,"explanation_zh":"把两个时刻换成从午夜起算的分钟数并相减，相隔 55 分钟。"},
  {"id":554,"year":3,"topic":"度量衡","scenario_zh":"布条长 3 m 24 cm。","question_zh":"用厘米表示是多少？","options":["324 cm","304 cm","342 cm","3 024 cm"],"correct_index":0,"explanation_zh":"3 m = 300 cm；300 + 24 = 324 cm。"},
  {"id":555,"year":3,"topic":"度量衡","scenario_zh":"跳绳长 275 cm。","question_zh":"用米和厘米表示是多少？","options":["3 m 75 cm","2 m 75 cm","2 m 57 cm","27 m 5 cm"],"correct_index":1,"explanation_zh":"275 cm = 200 cm + 75 cm = 2 m 75 cm。"},
  {"id":556,"year":3,"topic":"度量衡","scenario_zh":"三段绳分别长 85 cm、135 cm 和 160 cm。","question_zh":"接在一起且不重叠，共长多少？","options":["365 cm","375 cm","390 cm","380 cm"],"correct_index":3,"explanation_zh":"85 + 135 = 220；220 + 160 = 380 cm。"},
  {"id":557,"year":3,"topic":"度量衡","scenario_zh":"长 9 m 35 cm 的丝带剪去 2 m 60 cm。","question_zh":"剩下多长？","options":["6 m 75 cm","7 m 25 cm","7 m 75 cm","6 m 25 cm"],"correct_index":0,"explanation_zh":"935 − 260 = 675 cm，就是 6 m 75 cm。"},
  {"id":558,"year":3,"topic":"度量衡","scenario_zh":"每段竹条长 45 cm，要 7 段一样长的竹条。","question_zh":"总长多少？","options":["325 cm","315 cm","285 cm","305 cm"],"correct_index":1,"explanation_zh":"45 × 7 = 315 cm。"},
  {"id":559,"year":3,"topic":"度量衡","scenario_zh":"用一根 7 m 20 cm 的麻绳，平均剪成 8 段。","question_zh":"每段有多长？","options":["95 cm","100 cm","90 cm","80 cm"],"correct_index":2,"explanation_zh":"7 m 20 cm = 720 cm；720 ÷ 8 = 90 cm。"},
  {"id":560,"year":3,"topic":"度量衡","scenario_zh":"一袋豆子重 4 kg 230 g。","question_zh":"用克表示是多少？","options":["4 230 g","4 023 g","4 320 g","4 203 g"],"correct_index":0,"explanation_zh":"4 kg = 4 000 g，再加 230 g 得 4 230 g。"},
  {"id":561,"year":3,"topic":"度量衡","scenario_zh":"米店原有 5 kg 200 g 的米，后来卖出 1 kg 650 g。","question_zh":"还剩多少米？","options":["4 kg 550 g","3 kg 550 g","4 kg 450 g","3 kg 450 g"],"correct_index":1,"explanation_zh":"5 200 − 1 650 = 3 550 g，即 3 kg 550 g。"},
  {"id":562,"year":3,"topic":"度量衡","scenario_zh":"一个水果篮重 850 g。6 个同样重的水果篮放在一起。","question_zh":"一共有多重？","options":["5 kg 10 g","5 kg 600 g","5 kg 100 g","4 kg 900 g"],"correct_index":2,"explanation_zh":"850 × 6 = 5 100 g = 5 kg 100 g。"},
  {"id":563,"year":3,"topic":"度量衡","scenario_zh":"糕点师把 3 kg 糖平均分装到 8 个罐子。","question_zh":"每罐有多少克糖？","options":["325 g","350 g","400 g","375 g"],"correct_index":3,"explanation_zh":"3 000 ÷ 8 = 375 g。"},
  {"id":564,"year":3,"topic":"度量衡","scenario_zh":"桶里有 2 L 350 mL 的水。","question_zh":"一共有多少毫升？","options":["2 530 mL","2 350 mL","2 035 mL","2 305 mL"],"correct_index":1,"explanation_zh":"2 L = 2 000 mL；2 000 + 350 = 2 350 mL。"},
  {"id":565,"year":3,"topic":"度量衡","scenario_zh":"两个容器分别有 1 L 750 mL 和 2 L 680 mL。","question_zh":"倒在一起有多少？","options":["4 L 340 mL","4 L 530 mL","4 L 430 mL","3 L 430 mL"],"correct_index":2,"explanation_zh":"1 750 + 2 680 = 4 430 mL，即 4 L 430 mL。"},
  {"id":566,"year":3,"topic":"度量衡","scenario_zh":"把 3 L 150 mL 果汁平均倒进 7 个空瓶。","question_zh":"每瓶有多少毫升？","options":["420 mL","440 mL","460 mL","450 mL"],"correct_index":3,"explanation_zh":"3 150 ÷ 7 = 450 mL。"},
  {"id":567,"year":3,"topic":"度量衡","scenario_zh":"直尺上，彩带从 2 cm 的刻度开始，另一端对齐 11 cm 的刻度。","question_zh":"图中的彩带有多长？","options":["9 cm","11 cm","12 cm","13 cm"],"correct_index":0,"explanation_zh":"彩带不从零开始；用终点读数减去起点读数：11 − 2 = 9 cm。"},
  {"id":568,"year":3,"topic":"度量衡","scenario_zh":"直尺上，彩带从 3 cm 的刻度开始，另一端对齐 14 cm 的刻度。","question_zh":"图中的彩带有多长？","options":["15 cm","16 cm","11 cm","14 cm"],"correct_index":2,"explanation_zh":"彩带不从零开始；用终点读数减去起点读数：14 − 3 = 11 cm。"},
  {"id":569,"year":3,"topic":"度量衡","scenario_zh":"量杯的刻度相差 100 mL；水面与从零开始的第四条刻度齐平。","question_zh":"量杯里有多少毫升的水？","options":["300 mL","450 mL","500 mL","400 mL"],"correct_index":3,"explanation_zh":"从零沿刻度向上数 4 格，每格 100 mL，所以是 400 mL。"},
  {"id":570,"year":3,"topic":"形状与空间","scenario_zh":"图中是一个正方体。","question_zh":"这个立体图形有几个平面？","options":["6","5","7","8"],"correct_index":0,"explanation_zh":"正方体有 6 个平面，其中两个是相对、大小相同的底面。"},
  {"id":571,"year":3,"topic":"形状与空间","scenario_zh":"图中是一个正方体。","question_zh":"这个立体图形有几个顶点？","options":["10","8","7","9"],"correct_index":1,"explanation_zh":"数两个相同底面的角：每个底面 4 个，合计 8 个顶点。"},
  {"id":572,"year":3,"topic":"形状与空间","scenario_zh":"图中是正方体。","question_zh":"把积木转一个方向以后，棱的总数会是多少？","options":["6","8","16","12"],"correct_index":3,"explanation_zh":"旋转不会改变棱的数目；两个相对的面各 4 条棱，另有 4 条棱把它们连接起来。"},
  {"id":573,"year":3,"topic":"形状与空间","scenario_zh":"图中是一个长方体。","question_zh":"这个立体图形有几个平面？","options":["6","5","7","8"],"correct_index":0,"explanation_zh":"长方体有 6 个平面，其中两个是相对、大小相同的底面。"},
  {"id":574,"year":3,"topic":"形状与空间","scenario_zh":"图中是一个长方体。","question_zh":"这个立体图形有几个顶点？","options":["10","8","7","9"],"correct_index":1,"explanation_zh":"数两个相同底面的角：每个底面 4 个，合计 8 个顶点。"},
  {"id":575,"year":3,"topic":"形状与空间","scenario_zh":"图中是长方体，有一个平面标成绿色。","question_zh":"绿色的面是什么形状？","options":["圆形","五边形","长方形","三角形"],"correct_index":2,"explanation_zh":"绿色的面有四条边、四个直角；相邻的边不等长，是长方形。"},
  {"id":576,"year":3,"topic":"形状与空间","scenario_zh":"图中是一个三棱柱。","question_zh":"这个立体图形有几个平面？","options":["5","4","6","7"],"correct_index":0,"explanation_zh":"三棱柱有 5 个平面，其中两个是相对、大小相同的底面。"},
  {"id":577,"year":3,"topic":"形状与空间","scenario_zh":"图中是一个三棱柱。","question_zh":"这个立体图形有几个顶点？","options":["8","6","5","7"],"correct_index":1,"explanation_zh":"数两个相同底面的角：每个底面 3 个，合计 6 个顶点。"},
  {"id":578,"year":3,"topic":"形状与空间","scenario_zh":"图中是三棱柱，有一个底面标成绿色。","question_zh":"绿色的底面是什么形状？","options":["正方形","五边形","三角形","长方形"],"correct_index":2,"explanation_zh":"绿色底面有三条直边和三个角，是三角形。"},
  {"id":579,"year":3,"topic":"形状与空间","scenario_zh":"图中是一个各边等长的图形，有 5 条直边。","question_zh":"这个正多边形叫什么？","options":["六边形","七边形","八边形","五边形"],"correct_index":3,"explanation_zh":"这个图形有 5 条直边，所以叫正五边形。"},
  {"id":580,"year":3,"topic":"形状与空间","scenario_zh":"图中是一个各边等长的图形，有 6 条直边。","question_zh":"这个正多边形叫什么？","options":["八边形","六边形","五边形","七边形"],"correct_index":1,"explanation_zh":"这个图形有 6 条直边，所以叫正六边形。"},
  {"id":581,"year":3,"topic":"形状与空间","scenario_zh":"图中是一个各边等长的图形，有 7 条直边。","question_zh":"这个正多边形叫什么？","options":["六边形","八边形","七边形","五边形"],"correct_index":2,"explanation_zh":"这个图形有 7 条直边，所以叫正七边形。"},
  {"id":582,"year":3,"topic":"形状与空间","scenario_zh":"图中是一个各边等长的图形，有 8 条直边。","question_zh":"这个正多边形叫什么？","options":["五边形","六边形","七边形","八边形"],"correct_index":3,"explanation_zh":"这个图形有 8 条直边，所以叫正八边形。"},
  {"id":583,"year":3,"topic":"形状与空间","scenario_zh":"图中的正五边形画出一条竖直的对称轴。","question_zh":"这个图形一共有几条对称轴？","options":["5","4","6","7"],"correct_index":0,"explanation_zh":"正五边形的对称轴条数与它的边数相同，一共有 5 条。"},
  {"id":584,"year":3,"topic":"形状与空间","scenario_zh":"图中的正六边形画出一条竖直的对称轴。","question_zh":"这个图形一共有几条对称轴？","options":["7","8","6","5"],"correct_index":2,"explanation_zh":"正六边形的对称轴条数与它的边数相同，一共有 6 条。"},
  {"id":585,"year":3,"topic":"形状与空间","scenario_zh":"图中的正七边形画出一条竖直的对称轴。","question_zh":"这个图形一共有几条对称轴？","options":["6","8","9","7"],"correct_index":3,"explanation_zh":"正七边形的对称轴条数与它的边数相同，一共有 7 条。"},
  {"id":586,"year":3,"topic":"形状与空间","scenario_zh":"图中的正八边形画出一条竖直的对称轴。","question_zh":"这个图形一共有几条对称轴？","options":["8","7","9","10"],"correct_index":0,"explanation_zh":"正八边形的对称轴条数与它的边数相同，一共有 8 条。"},
  {"id":587,"year":3,"topic":"形状与空间","scenario_zh":"从左往右依次是五边形、六边形、五边形、六边形、五边形，最后一个位置留空。","question_zh":"按照图中的规律，问号处应放什么？","options":["八边形","六边形","五边形","七边形"],"correct_index":1,"explanation_zh":"找出重复的一组，接着排。下一个图形应是六边形。"},
  {"id":588,"year":3,"topic":"形状与空间","scenario_zh":"从左往右依次是七边形、七边形、八边形、七边形、七边形，最后一个位置留空。","question_zh":"按照图中的规律，问号处应放什么？","options":["五边形","六边形","七边形","八边形"],"correct_index":3,"explanation_zh":"找出重复的一组，接着排。下一个图形应是八边形。"},
  {"id":589,"year":3,"topic":"形状与空间","scenario_zh":"从左往右依次是八边形、六边形、七边形、八边形、六边形，最后一个位置留空。","question_zh":"按照图中的规律，问号处应放什么？","options":["七边形","五边形","六边形","八边形"],"correct_index":0,"explanation_zh":"找出重复的一组，接着排。下一个图形应是七边形。"},
  {"id":590,"year":3,"topic":"形状与空间","scenario_zh":"从左往右依次是五边形、八边形、八边形、五边形、八边形，最后一个位置留空。","question_zh":"按照图中的规律，问号处应放什么？","options":["七边形","八边形","五边形","六边形"],"correct_index":1,"explanation_zh":"找出重复的一组，接着排。下一个图形应是八边形。"},
  {"id":591,"year":3,"topic":"形状与空间","scenario_zh":"以左下角为起点，横轴向右、纵轴向上。图中各地点：球场（1，3）；水池（2，1）；花园（3，4）；凉亭（4，2）；书屋（5，3）；沙坑（6，1）。","question_zh":"球场位于哪个位置？","options":["（3，4）","（4，2）","（1，3）","（2，1）"],"correct_index":2,"explanation_zh":"先读横轴 1，再读纵轴 3，记为 （1，3）。"},
  {"id":592,"year":3,"topic":"形状与空间","scenario_zh":"以左下角为起点，横轴向右、纵轴向上。图中各地点：球场（1，3）；水池（2，1）；花园（3，4）；凉亭（4，2）；书屋（5，3）；沙坑（6，1）。","question_zh":"从起点向右 2 格，再向上 1 格，会到哪里？","options":["水池","花园","凉亭","书屋"],"correct_index":0,"explanation_zh":"先沿横轴向右，再沿纵轴向上，得到 水池。"},
  {"id":593,"year":3,"topic":"形状与空间","scenario_zh":"以左下角为起点，横轴向右、纵轴向上。图中各地点：球场（1，3）；水池（2，1）；花园（3，4）；凉亭（4，2）；书屋（5，3）；沙坑（6，1）。","question_zh":"花园位于哪个位置？","options":["（6，1）","（3，4）","（4，2）","（5，3）"],"correct_index":1,"explanation_zh":"先读横轴 3，再读纵轴 4，记为 （3，4）。"},
  {"id":594,"year":3,"topic":"形状与空间","scenario_zh":"以左下角为起点，横轴向右、纵轴向上。图中各地点：球场（1，3）；水池（2，1）；花园（3，4）；凉亭（4，2）；书屋（5，3）；沙坑（6，1）。","question_zh":"从起点向右 4 格，再向上 2 格，会到哪里？","options":["沙坑","球场","凉亭","书屋"],"correct_index":2,"explanation_zh":"先沿横轴向右，再沿纵轴向上，得到 凉亭。"},
  {"id":595,"year":3,"topic":"形状与空间","scenario_zh":"以左下角为起点，横轴向右、纵轴向上。图中各地点：球场（1，3）；水池（2，1）；花园（3，4）；凉亭（4，2）；书屋（5，3）；沙坑（6，1）。","question_zh":"书屋位于哪个位置？","options":["（6，1）","（1，3）","（2，1）","（5，3）"],"correct_index":3,"explanation_zh":"先读横轴 5，再读纵轴 3，记为 （5，3）。"},
  {"id":596,"year":3,"topic":"形状与空间","scenario_zh":"以左下角为起点，横轴向右、纵轴向上。图中各地点：球场（1，3）；水池（2，1）；花园（3，4）；凉亭（4，2）；书屋（5，3）；沙坑（6，1）。","question_zh":"从起点向右 6 格，再向上 1 格，会到哪里？","options":["花园","沙坑","球场","水池"],"correct_index":1,"explanation_zh":"先沿横轴向右，再沿纵轴向上，得到 沙坑。"},
  {"id":597,"year":3,"topic":"数据处理","scenario_zh":"午餐投票：面条 4 票；米饭 7 票；三明治 3 票。","question_zh":"条形图中，面条对应的数量是多少？","options":["5 票","6 票","4 票","3 票"],"correct_index":2,"explanation_zh":"沿着面条所在的一行读取，数量是 4 票。"},
  {"id":598,"year":3,"topic":"数据处理","scenario_zh":"图书借阅：童话 5 本；科学 8 本；漫画 6 本。","question_zh":"条形图中，最多的一组比最少的一组多多少？","options":["4 本","5 本","6 本","3 本"],"correct_index":3,"explanation_zh":"最多的是 8，最少的是 5；8 − 5 = 3。"},
  {"id":599,"year":3,"topic":"数据处理","scenario_zh":"材料收集：报纸 8 件；铁罐 4 件；纸盒 6 件。","question_zh":"条形图中，三组一共有多少？","options":["18 件","17 件","19 件","20 件"],"correct_index":0,"explanation_zh":"把三个数量相加：8 + 4 + 6 = 18。"},
  {"id":600,"year":3,"topic":"数据处理","scenario_zh":"春季种植：豆苗 6 株；红花 9 株；黄花 5 株。","question_zh":"条形图中，豆苗对应的数量是多少？","options":["7 株","8 株","6 株","5 株"],"correct_index":2,"explanation_zh":"沿着豆苗所在的一行读取，数量是 6 株。"},
  {"id":601,"year":3,"topic":"数据处理","scenario_zh":"班级活动：画画 7 人；跳绳 10 人；下棋 8 人。","question_zh":"条形图中，最多的一组比最少的一组多多少？","options":["4 人","5 人","6 人","3 人"],"correct_index":3,"explanation_zh":"最多的是 10，最少的是 7；10 − 7 = 3。"},
  {"id":602,"year":3,"topic":"数据处理","scenario_zh":"读书记录：星期二 3 本；星期三 6 本；星期四 8 本。","question_zh":"条形图中，三组一共有多少？","options":["17 本","16 本","18 本","19 本"],"correct_index":0,"explanation_zh":"把三个数量相加：3 + 6 + 8 = 17。"},
  {"id":603,"year":3,"topic":"数据处理","scenario_zh":"展览人数：上午 9 人；中午 6 人；下午 12 人。","question_zh":"条形图中，上午对应的数量是多少？","options":["11 人","9 人","8 人","10 人"],"correct_index":1,"explanation_zh":"沿着上午所在的一行读取，数量是 9 人。"},
  {"id":604,"year":3,"topic":"数据处理","scenario_zh":"课堂用具：彩笔 8 件；尺子 4 件；胶棒 5 件。","question_zh":"条形图中，最多的一组比最少的一组多多少？","options":["5 件","6 件","7 件","4 件"],"correct_index":3,"explanation_zh":"最多的是 8，最少的是 4；8 − 4 = 4。"},
  {"id":605,"year":3,"topic":"数据处理","scenario_zh":"入场贴纸：早班 10 张；午班 20 张；晚班 15 张。","question_zh":"图画统计图中，早班对应的数量是多少？","options":["10 张","9 张","11 张","12 张"],"correct_index":0,"explanation_zh":"沿着早班所在的一行读取，数量是 10 张。"},
  {"id":606,"year":3,"topic":"数据处理","scenario_zh":"旧书捐赠：甲组 8 本；乙组 12 本；丙组 4 本。","question_zh":"图画统计图中，最多的一组比最少的一组多多少？","options":["11 本","8 本","9 本","10 本"],"correct_index":1,"explanation_zh":"最多的是 12，最少的是 4；12 − 4 = 8。"},
  {"id":607,"year":3,"topic":"数据处理","scenario_zh":"观鸟记录：星期一 3 只；星期二 5 只；星期三 4 只。","question_zh":"图画统计图中，三组一共有多少？","options":["13 只","14 只","12 只","11 只"],"correct_index":2,"explanation_zh":"把三个数量相加：3 + 5 + 4 = 12。"},
  {"id":608,"year":3,"topic":"数据处理","scenario_zh":"果园收成：苹果 60 个；柚子 20 个；橙子 40 个。","question_zh":"图画统计图中，苹果对应的数量是多少？","options":["60 个","59 个","61 个","62 个"],"correct_index":0,"explanation_zh":"沿着苹果所在的一行读取，数量是 60 个。"},
  {"id":609,"year":3,"topic":"数据处理","scenario_zh":"运动积分：绿队 20 分；蓝队 15 分；红队 25 分。","question_zh":"图画统计图中，最多的一组比最少的一组多多少？","options":["13 分","10 分","11 分","12 分"],"correct_index":1,"explanation_zh":"最多的是 25，最少的是 15；25 − 15 = 10。"},
  {"id":610,"year":3,"topic":"数据处理","scenario_zh":"美术工具：彩笔 15 枝；水笔 12 枝；画刷 18 枝。","question_zh":"图画统计图中，三组一共有多少？","options":["46 枝","47 枝","45 枝","44 枝"],"correct_index":2,"explanation_zh":"把三个数量相加：15 + 12 + 18 = 45。"},
  {"id":611,"year":3,"topic":"数据处理","scenario_zh":"社团选择圆形图：音乐占 30%、美术占 25%、体育占 45%。","question_zh":"哪一组所占的部分最大？","options":["音乐","美术","三组一样","体育"],"correct_index":3,"explanation_zh":"比较百分比，体育的 45% 最大。"},
  {"id":612,"year":3,"topic":"数据处理","scenario_zh":"假日活动圆形图：阅读占 40%、游戏占 35%、散步占 25%。","question_zh":"哪一组所占的部分最小？","options":["三组一样","散步","阅读","游戏"],"correct_index":1,"explanation_zh":"比较百分比，散步的 25% 最小。"},
  {"id":613,"year":3,"topic":"数据处理","scenario_zh":"饲养宠物圆形图：猫占 50%、鱼占 35%、鸟占 15%。","question_zh":"鸟占百分之多少？","options":["35%","100%","15%","50%"],"correct_index":2,"explanation_zh":"用图例找出鸟对应的颜色，再读它所占的百分比。"},
  {"id":614,"year":3,"topic":"数据处理","scenario_zh":"水果选择圆形图：香蕉占 15%、芒果占 30%、葡萄占 55%。","question_zh":"哪一组所占的部分最大？","options":["香蕉","芒果","三组一样","葡萄"],"correct_index":3,"explanation_zh":"比较百分比，葡萄的 55% 最大。"},
  {"id":615,"year":3,"topic":"数据处理","scenario_zh":"纸张颜色圆形图：红色占 20%、黄色占 30%、蓝色占 50%。","question_zh":"哪一组所占的部分最小？","options":["红色","黄色","蓝色","三组一样"],"correct_index":0,"explanation_zh":"比较百分比，红色的 20% 最小。"},
  {"id":616,"year":3,"topic":"数据处理","scenario_zh":"前往学校圆形图：走路占 25%、巴士占 45%、汽车占 30%。","question_zh":"汽车占百分之多少？","options":["45%","100%","30%","25%"],"correct_index":2,"explanation_zh":"用图例找出汽车对应的颜色，再读它所占的百分比。"},
  {"id":617,"year":3,"topic":"数据处理","scenario_zh":"乐器投票圆形图：手鼓占 15%、口琴占 25%、钢琴占 60%。","question_zh":"哪一组所占的部分最大？","options":["手鼓","口琴","三组一样","钢琴"],"correct_index":3,"explanation_zh":"比较百分比，钢琴的 60% 最大。"},
  {"id":618,"year":3,"topic":"数据处理","scenario_zh":"午餐投票。登记表：面条4、米饭7、三明治3；图案数：面条4、米饭6、三明治3。每个圆点代表 1 票。","question_zh":"哪一组的两种记录不一致？","options":["米饭","面条","三明治","三组都一致"],"correct_index":0,"explanation_zh":"米饭的登记表写 7，但图上只有 6 个圆点。"},
  {"id":619,"year":3,"topic":"数据处理","scenario_zh":"图书借阅。登记表：童话5、科学8、漫画6；图案数：童话5、科学8、漫画5。每个圆点代表 1 本。","question_zh":"哪一组的两种记录不一致？","options":["三组都一致","漫画","童话","科学"],"correct_index":1,"explanation_zh":"漫画的登记表写 6，但图上只有 5 个圆点。"},
  {"id":620,"year":3,"topic":"数据处理","scenario_zh":"材料收集。登记表：报纸8、铁罐4、纸盒6；图案数：报纸7、铁罐4、纸盒6。每个圆点代表 1 件。","question_zh":"哪一组的两种记录不一致？","options":["铁罐","纸盒","三组都一致","报纸"],"correct_index":3,"explanation_zh":"报纸的登记表写 8，但图上只有 7 个圆点。"},
  {"id":621,"year":3,"topic":"数据处理","scenario_zh":"春季种植。登记表：豆苗6、红花9、黄花5；图案数：豆苗6、红花8、黄花5。每个圆点代表 1 株。","question_zh":"哪一组的两种记录不一致？","options":["红花","豆苗","黄花","三组都一致"],"correct_index":0,"explanation_zh":"红花的登记表写 9，但图上只有 8 个圆点。"},
  {"id":622,"year":3,"topic":"数据处理","scenario_zh":"班级活动。登记表：画画7、跳绳10、下棋8；图案数：画画7、跳绳10、下棋7。每个圆点代表 1 人。","question_zh":"哪一组的两种记录不一致？","options":["三组都一致","下棋","画画","跳绳"],"correct_index":1,"explanation_zh":"下棋的登记表写 8，但图上只有 7 个圆点。"},
  {"id":623,"year":3,"topic":"10,000以内的整数","scenario_zh":"门牌上写着 6 274。","question_zh":"数字 2 在什么数位？","options":["个位","千位","百位","十位"],"correct_index":2,"explanation_zh":"从右往左依次是个、十、百、千；2 在百位。"},
  {"id":624,"year":3,"topic":"10,000以内的整数","scenario_zh":"材料编号是 8 561。","question_zh":"数字 5 的数值是多少？","options":["500","5","50","5 000"],"correct_index":0,"explanation_zh":"5 在百位，所以表示 5 个百，即 500。"},
  {"id":625,"year":3,"topic":"10,000以内的整数","scenario_zh":"仓库编号是 3 907。","question_zh":"数字 9 的数值是多少？","options":["9 000","900","9","90"],"correct_index":1,"explanation_zh":"9 在百位，表示 900。"},
  {"id":626,"year":3,"topic":"10,000以内的整数","scenario_zh":"一个数由 4 个千、2 个百、0 个十和 6 个一组成。","question_zh":"这个数是多少？","options":["4 260","2 406","4 206","4 026"],"correct_index":2,"explanation_zh":"4 000 + 200 + 0 + 6 = 4 206。"},
  {"id":627,"year":3,"topic":"10,000以内的整数","scenario_zh":"数字牌写着 9 035。","question_zh":"哪一个是正确的展开式？","options":["9 000 + 300 + 5","900 + 30 + 5","9 000 + 3 + 50","9 000 + 30 + 5"],"correct_index":3,"explanation_zh":"0 在百位，不增加数值，因此是 9 000 + 30 + 5。"},
  {"id":628,"year":3,"topic":"10,000以内的整数","scenario_zh":"数字牌写着 5 608。","question_zh":"其中有几个千、几个百？","options":["5 个千、0 个百","5 个千、6 个百","6 个千、5 个百","5 个千、8 个百"],"correct_index":1,"explanation_zh":"从左到右，5 在千位，6 在百位。"},
  {"id":629,"year":3,"topic":"10,000以内的整数","scenario_zh":"图书编号有 4 089、4 098、4 980 和 4 809。","question_zh":"最小的编号是多少？","options":["4 980","4 809","4 089","4 098"],"correct_index":2,"explanation_zh":"千位相同，先看百位；百位相同为 0 的两数中，8 个十小于 9 个十。"},
  {"id":630,"year":3,"topic":"10,000以内的整数","scenario_zh":"比赛记录中出现了 7 382 和 7 328。","question_zh":"比较这两个数，哪个较大？","options":["7 328","两个数一样大","无法比较","7 382"],"correct_index":3,"explanation_zh":"两数的千位和百位一样；十位上 8 大于 2，所以 7 382 较大。"},
  {"id":631,"year":3,"topic":"10,000以内的整数","scenario_zh":"有四张卡：6 405、6 540、6 045、6 450。","question_zh":"哪组按从小到大排列？","options":["6 045，6 405，6 450，6 540","6 045，6 450，6 405，6 540","6 405，6 045，6 450，6 540","6 540，6 450，6 405，6 045"],"correct_index":0,"explanation_zh":"比较千位后，依次比较百位、十位和个位。"},
  {"id":632,"year":3,"topic":"10,000以内的整数","scenario_zh":"一组数依次是 3 250、3 350、3 450。","question_zh":"按同一规律，下一个数是多少？","options":["3 500","3 650","3 550","3 460"],"correct_index":2,"explanation_zh":"每次增加 100；3 450 + 100 = 3 550。"},
  {"id":633,"year":3,"topic":"10,000以内的整数","scenario_zh":"数列依次是 8 600、8 300、8 000。","question_zh":"按同一规律，下一个数是多少？","options":["7 900","7 800","8 300","7 700"],"correct_index":3,"explanation_zh":"每次减少 300；8 000 − 300 = 7 700。"},
  {"id":634,"year":3,"topic":"10,000以内的整数","scenario_zh":"礼堂有 4 786 个座位。","question_zh":"把这个数四舍五入到最接近的百位，结果是多少？","options":["4 800","4 700","4 780","5 000"],"correct_index":0,"explanation_zh":"4 786 位于 4 700 与 4 800 之间，十位是 8，向上进到 4 800。"},
  {"id":635,"year":3,"topic":"10,000以内的整数","scenario_zh":"印好的记录表有 6 315 张。","question_zh":"把这个数四舍五入到最接近的十位，结果是多少？","options":["6 400","6 320","6 310","6 300"],"correct_index":1,"explanation_zh":"个位是 5，向上进到下一个整十数 6 320。"},
  {"id":636,"year":3,"topic":"10,000以内的整数","scenario_zh":"展览登记了 7 432 人次。","question_zh":"把这个数四舍五入到最接近的千位，结果是多少？","options":["7 400","7 430","8 000","7 000"],"correct_index":3,"explanation_zh":"百位是 4，小于 5，保留 7 个千，其他位改成 0。"},
  {"id":637,"year":3,"topic":"10,000以内的整数","scenario_zh":"数卡上写着 2 648。","question_zh":"在相邻的两个整数中，紧接在它后面的是哪个数？","options":["2 649","2 647","2 650","2 748"],"correct_index":0,"explanation_zh":"紧接在后面的数比它大 1：2 648 + 1 = 2 649。"},
  {"id":638,"year":3,"topic":"10,000以内的整数","scenario_zh":"编号从 1 999 开始，每次增加 1。","question_zh":"下一个编号是多少？","options":["2 001","2 000","1 900","1 998"],"correct_index":1,"explanation_zh":"1 999 加 1 后，连续进位得到 2 000。"},
  {"id":639,"year":3,"topic":"10,000以内的整数","scenario_zh":"数字卡上有 4、7、0、2，每张只用一次。","question_zh":"可以组成的最小四位数是多少？","options":["2 407","2 740","2 047","2 470"],"correct_index":2,"explanation_zh":"千位不能放 0，所以从 2 开始，再按从小到大放 0、4、7。"},
  {"id":640,"year":3,"topic":"10,000以内的整数","scenario_zh":"一个数比 8 999 大 1。","question_zh":"这个数是多少？","options":["9 000","8 998","8 999","9 100"],"correct_index":0,"explanation_zh":"8 999 + 1 = 9 000。"},
  {"id":641,"year":3,"topic":"10,000以内的整数","scenario_zh":"广告牌上写着「六千零四十五」。","question_zh":"用数字写出来是哪个数？","options":["6 054","6 045","6 450","6 405"],"correct_index":1,"explanation_zh":"六千加四十再加五：6 000 + 40 + 5 = 6 045。"},
  {"id":642,"year":3,"topic":"10,000以内的整数","scenario_zh":"一个数有 1 个万，其他数位上都是 0。","question_zh":"这个数是多少？","options":["100","1 001","10 000","1 000"],"correct_index":2,"explanation_zh":"1 个万就是 10 000。"},
  {"id":643,"year":3,"topic":"基本运算","scenario_zh":"算式：3 426 + 4 571。","question_zh":"算出的结果是多少？","options":["7 897","7 987","8 007","7 997"],"correct_index":3,"explanation_zh":"个位对齐，从个位开始相加，满十就进一。3 426 + 4 571 = 7 997。"},
  {"id":644,"year":3,"topic":"基本运算","scenario_zh":"算式：2 365 + 4 728。","question_zh":"算出的结果是多少？","options":["7 193","7 093","7 083","6 993"],"correct_index":1,"explanation_zh":"个位对齐，从个位开始相加，满十就进一。2 365 + 4 728 = 7 093。"},
  {"id":645,"year":3,"topic":"基本运算","scenario_zh":"算式：1 384 + 2 652。","question_zh":"算出的结果是多少？","options":["4 046","4 026","4 036","3 936"],"correct_index":2,"explanation_zh":"个位对齐，从个位开始相加，满十就进一。1 384 + 2 652 = 4 036。"},
  {"id":646,"year":3,"topic":"基本运算","scenario_zh":"算式：5 683 + 2 479。","question_zh":"算出的结果是多少？","options":["8 062","8 152","8 262","8 162"],"correct_index":3,"explanation_zh":"个位对齐，从个位开始相加，满十就进一。5 683 + 2 479 = 8 162。"},
  {"id":647,"year":3,"topic":"基本运算","scenario_zh":"算式：9 421 − 3 765。","question_zh":"算出的结果是多少？","options":["5 656","5 756","5 646","5 556"],"correct_index":0,"explanation_zh":"按数位相减，不够减时向前一位借一。9 421 − 3 765 = 5 656。"},
  {"id":648,"year":3,"topic":"基本运算","scenario_zh":"算式：6 025 − 2 187。","question_zh":"算出的结果是多少？","options":["3 848","3 738","3 838","3 938"],"correct_index":2,"explanation_zh":"按数位相减，不够减时向前一位借一。6 025 − 2 187 = 3 838。"},
  {"id":649,"year":3,"topic":"基本运算","scenario_zh":"算式：8 500 − 2 648。","question_zh":"算出的结果是多少？","options":["5 952","5 862","5 752","5 852"],"correct_index":3,"explanation_zh":"按数位相减，不够减时向前一位借一。8 500 − 2 648 = 5 852。"},
  {"id":650,"year":3,"topic":"基本运算","scenario_zh":"算式：7 036 − 4 829。","question_zh":"算出的结果是多少？","options":["2 207","2 307","2 217","2 107"],"correct_index":0,"explanation_zh":"按数位相减，不够减时向前一位借一。7 036 − 4 829 = 2 207。"},
  {"id":651,"year":3,"topic":"基本运算","scenario_zh":"算式：549 × 7。","question_zh":"算出的结果是多少？","options":["3 943","3 843","3 743","3 853"],"correct_index":1,"explanation_zh":"按数位相乘，最后把各部分合起来：549 × 7 = 3 843。"},
  {"id":652,"year":3,"topic":"基本运算","scenario_zh":"算式：724 × 6。","question_zh":"算出的结果是多少？","options":["4 244","4 334","4 444","4 344"],"correct_index":3,"explanation_zh":"按数位相乘，最后把各部分合起来：724 × 6 = 4 344。"},
  {"id":653,"year":3,"topic":"基本运算","scenario_zh":"算式：928 × 4。","question_zh":"算出的结果是多少？","options":["3 712","3 612","3 722","3 812"],"correct_index":0,"explanation_zh":"按数位相乘，最后把各部分合起来：928 × 4 = 3 712。"},
  {"id":654,"year":3,"topic":"基本运算","scenario_zh":"算式：78 × 100。","question_zh":"算出的结果是多少？","options":["8 700","7 800","780","7 080"],"correct_index":1,"explanation_zh":"按数位相乘，最后把各部分合起来：78 × 100 = 7 800。"},
  {"id":655,"year":3,"topic":"基本运算","scenario_zh":"算式：3 648 ÷ 8。","question_zh":"算出的结果是多少？","options":["465","466","456","446"],"correct_index":2,"explanation_zh":"把 3 648 平均分成 8 份，每份 456。用 456 × 8 = 3 648 检查。"},
  {"id":656,"year":3,"topic":"基本运算","scenario_zh":"算式：5 985 ÷ 7。","question_zh":"算出的结果是多少？","options":["855","845","850","865"],"correct_index":0,"explanation_zh":"把 5 985 平均分成 7 份，每份 855。用 855 × 7 = 5 985 检查。"},
  {"id":657,"year":3,"topic":"基本运算","scenario_zh":"算式：4 095 ÷ 5。","question_zh":"算出的结果是多少？","options":["815","819","809","829"],"correct_index":1,"explanation_zh":"把 4 095 平均分成 5 份，每份 819。用 819 × 5 = 4 095 检查。"},
  {"id":658,"year":3,"topic":"基本运算","scenario_zh":"算式：7 600 ÷ 100。","question_zh":"算出的结果是多少？","options":["67","7","76","760"],"correct_index":2,"explanation_zh":"把 7 600 平均分成 100 份，每份 76。用 76 × 100 = 7 600 检查。"},
  {"id":659,"year":3,"topic":"基本运算","scenario_zh":"算式：2 314 + 4 276 + 125。","question_zh":"算出的结果是多少？","options":["6 465","6 475","6 705","6 715"],"correct_index":3,"explanation_zh":"2 314 + 4 276 = 6 590；再加 125 = 6 715。"},
  {"id":660,"year":3,"topic":"基本运算","scenario_zh":"算式：7 865 − 2 570 − 489。","question_zh":"算出的结果是多少？","options":["4 816","4 806","4 906","4 796"],"correct_index":1,"explanation_zh":"7 865 − 2 570 = 5 295；再减 489 = 4 806。"},
  {"id":661,"year":3,"topic":"基本运算","scenario_zh":"算式：3 075 + 1 628 + 302。","question_zh":"算出的结果是多少？","options":["5 015","5 007","5 005","4 995"],"correct_index":2,"explanation_zh":"3 075 + 1 628 = 4 703；再加 302 = 5 005。"},
  {"id":662,"year":3,"topic":"基本运算","scenario_zh":"算式：9 120 − 1 864 − 605。","question_zh":"算出的结果是多少？","options":["6 551","6 661","6 751","6 651"],"correct_index":3,"explanation_zh":"9 120 − 1 864 = 7 256；再减 605 = 6 651。"},
  {"id":663,"topic":"整数与基本运算","year":1,"scenario_zh":"美玲画了 8 颗星，又画了 6 颗。","question_zh":"她一共画了多少颗星？","options":["14","13","15","2"],"correct_index":0,"explanation_zh":"8 + 6 = 14。"},
  {"id":664,"topic":"整数与基本运算","year":1,"scenario_zh":"篮子里有 9 个橙子，又放进 12 个。","question_zh":"篮子里现在有多少个橙子？","options":["20","21","22","3"],"correct_index":1,"explanation_zh":"9 + 12 = 21。"},
  {"id":665,"topic":"整数与基本运算","year":1,"scenario_zh":"小宇用 16 块积木搭了一座桥，又用了 7 块做桥墩。","question_zh":"小宇一共用了多少块积木？","options":["22","24","23","9"],"correct_index":2,"explanation_zh":"16 + 7 = 23。"},
  {"id":666,"topic":"整数与基本运算","year":1,"scenario_zh":"学校花园有 13 朵红花和 15 朵黄花。","question_zh":"红花和黄花一共有多少朵？","options":["27","29","2","28"],"correct_index":3,"explanation_zh":"13 + 15 = 28。"},
  {"id":667,"topic":"整数与基本运算","year":1,"scenario_zh":"算式：5 + 14。","question_zh":"和是多少？","options":["19","18","20","9"],"correct_index":0,"explanation_zh":"5 + 14 = 19。"},
  {"id":668,"topic":"整数与基本运算","year":1,"scenario_zh":"算式：23 + 6。","question_zh":"和是多少？","options":["28","29","30","17"],"correct_index":1,"explanation_zh":"23 + 6 = 29。"},
  {"id":669,"topic":"整数与基本运算","year":1,"scenario_zh":"算式：17 + 8。","question_zh":"和是多少？","options":["24","26","25","9"],"correct_index":2,"explanation_zh":"17 + 8 = 25。"},
  {"id":670,"topic":"整数与基本运算","year":1,"scenario_zh":"算式：3 + 26。","question_zh":"和是多少？","options":["28","30","23","29"],"correct_index":3,"explanation_zh":"3 + 26 = 29。"},
  {"id":671,"topic":"整数与基本运算","year":1,"scenario_zh":"算式：19 + 11。","question_zh":"和是多少？","options":["30","29","8","28"],"correct_index":0,"explanation_zh":"19 + 11 = 30。"},
  {"id":672,"topic":"整数与基本运算","year":1,"scenario_zh":"水池里有 17 只玩具鸭。老师取走了 8 只。","question_zh":"水池里还剩多少只玩具鸭？","options":["8","9","10","25"],"correct_index":1,"explanation_zh":"17 − 8 = 9。"},
  {"id":673,"topic":"整数与基本运算","year":1,"scenario_zh":"小安做了 28 个书签，送给同学 9 个。","question_zh":"小安还剩多少个书签？","options":["18","20","19","17"],"correct_index":2,"explanation_zh":"28 − 9 = 19。"},
  {"id":674,"topic":"整数与基本运算","year":1,"scenario_zh":"树枝上有 13 只鸟，飞走了 6 只。","question_zh":"树枝上还剩多少只鸟？","options":["6","8","19","7"],"correct_index":3,"explanation_zh":"13 − 6 = 7。"},
  {"id":675,"topic":"整数与基本运算","year":1,"scenario_zh":"班上有 25 支画笔，其中 14 支用完了。","question_zh":"还有多少支画笔可以用？","options":["11","10","12","9"],"correct_index":0,"explanation_zh":"25 − 14 = 11。"},
  {"id":676,"topic":"整数与基本运算","year":1,"scenario_zh":"一盒彩纸有 30 张。小青用掉了 17 张。","question_zh":"这盒彩纸还有多少张？","options":["12","13","14","11"],"correct_index":1,"explanation_zh":"30 − 17 = 13。"},
  {"id":677,"topic":"整数与基本运算","year":1,"scenario_zh":"算式：22 − 7。","question_zh":"差是多少？","options":["14","16","15","29"],"correct_index":2,"explanation_zh":"22 − 7 = 15。"},
  {"id":678,"topic":"整数与基本运算","year":1,"scenario_zh":"算式：24 − 8。","question_zh":"差是多少？","options":["15","17","14","16"],"correct_index":3,"explanation_zh":"24 − 8 = 16。"},
  {"id":679,"topic":"整数与基本运算","year":1,"scenario_zh":"算式：29 − 5。","question_zh":"差是多少？","options":["24","23","25","22"],"correct_index":0,"explanation_zh":"29 − 5 = 24。"},
  {"id":680,"topic":"整数与基本运算","year":1,"scenario_zh":"算式：16 − 7。","question_zh":"差是多少？","options":["8","9","10","23"],"correct_index":1,"explanation_zh":"16 − 7 = 9。"},
  {"id":681,"topic":"整数与基本运算","year":1,"scenario_zh":"算式：19 − 0。","question_zh":"差是多少？","options":["18","20","19","17"],"correct_index":2,"explanation_zh":"19 − 0 = 19。"},
  {"id":682,"topic":"整数与基本运算","year":2,"scenario_zh":"图书角有 268 本故事书和 173 本科学书。","question_zh":"两类书一共有多少本？","options":["441","431","451","95"],"correct_index":0,"explanation_zh":"268 + 173 = 441。"},
  {"id":683,"topic":"整数与基本运算","year":2,"scenario_zh":"早上有 375 位访客进了公园，下午有 248 位。","question_zh":"一天共有多少位访客？","options":["613","623","633","127"],"correct_index":1,"explanation_zh":"375 + 248 = 623。"},
  {"id":684,"topic":"整数与基本运算","year":2,"scenario_zh":"算式：407 + 186。","question_zh":"算出的结果是多少？","options":["583","603","593","221"],"correct_index":2,"explanation_zh":"407 + 186 = 593。"},
  {"id":685,"topic":"整数与基本运算","year":2,"scenario_zh":"算式：539 + 267。","question_zh":"算出的结果是多少？","options":["796","816","272","806"],"correct_index":3,"explanation_zh":"539 + 267 = 806。"},
  {"id":686,"topic":"整数与基本运算","year":2,"scenario_zh":"算式：333 + 449。","question_zh":"算出的结果是多少？","options":["782","772","792","116"],"correct_index":0,"explanation_zh":"333 + 449 = 782。"},
  {"id":687,"topic":"整数与基本运算","year":2,"scenario_zh":"合作社有 718 本练习簿，卖出了 265 本。","question_zh":"合作社还剩多少本练习簿？","options":["443","453","463","983"],"correct_index":1,"explanation_zh":"718 − 265 = 453。"},
  {"id":688,"topic":"整数与基本运算","year":2,"scenario_zh":"公园准备了 604 张入场券，用掉了 386 张。","question_zh":"还剩多少张入场券？","options":["208","228","218","990"],"correct_index":2,"explanation_zh":"604 − 386 = 218。"},
  {"id":689,"topic":"整数与基本运算","year":2,"scenario_zh":"算式：901 − 476。","question_zh":"算出的结果是多少？","options":["415","435","405","425"],"correct_index":3,"explanation_zh":"901 − 476 = 425。"},
  {"id":690,"topic":"整数与基本运算","year":2,"scenario_zh":"算式：750 − 285。","question_zh":"算出的结果是多少？","options":["465","455","475","445"],"correct_index":0,"explanation_zh":"750 − 285 = 465。"},
  {"id":691,"topic":"整数与基本运算","year":2,"scenario_zh":"算式：863 − 197。","question_zh":"算出的结果是多少？","options":["656","666","676","646"],"correct_index":1,"explanation_zh":"863 − 197 = 666。"},
  {"id":692,"topic":"整数与基本运算","year":2,"scenario_zh":"羽毛球课用 4 个筒，每个筒里有 7 个球。","question_zh":"一共有多少个羽毛球？","options":["27","29","28","21"],"correct_index":2,"explanation_zh":"7 × 4 = 28。"},
  {"id":693,"topic":"整数与基本运算","year":2,"scenario_zh":"小组做了 6 张海报，每张海报贴了 8 张照片。","question_zh":"一共贴了多少张照片？","options":["47","49","40","48"],"correct_index":3,"explanation_zh":"8 × 6 = 48。"},
  {"id":694,"topic":"整数与基本运算","year":2,"scenario_zh":"算式：9 × 3。","question_zh":"算出的结果是多少？","options":["27","26","28","18"],"correct_index":0,"explanation_zh":"9 × 3 = 27。"},
  {"id":695,"topic":"整数与基本运算","year":2,"scenario_zh":"算式：7 × 9。","question_zh":"算出的结果是多少？","options":["62","63","64","56"],"correct_index":1,"explanation_zh":"7 × 9 = 63。"},
  {"id":696,"topic":"整数与基本运算","year":2,"scenario_zh":"算式：8 × 4。","question_zh":"算出的结果是多少？","options":["31","33","32","24"],"correct_index":2,"explanation_zh":"8 × 4 = 32。"},
  {"id":697,"topic":"整数与基本运算","year":2,"scenario_zh":"老师把 49 个风车平均分给 7 组。","question_zh":"每组分到几个风车？","options":["6","8","5","7"],"correct_index":3,"explanation_zh":"49 ÷ 7 = 7。"},
  {"id":698,"topic":"整数与基本运算","year":2,"scenario_zh":"小青把 54 张卡片平均装进 6 个信封。","question_zh":"每个信封里放几张卡片？","options":["9","8","10","7"],"correct_index":0,"explanation_zh":"54 ÷ 6 = 9。"},
  {"id":699,"topic":"整数与基本运算","year":2,"scenario_zh":"算式：56 ÷ 8。","question_zh":"算出的结果是多少？","options":["6","7","8","5"],"correct_index":1,"explanation_zh":"56 ÷ 8 = 7。"},
  {"id":700,"topic":"整数与基本运算","year":2,"scenario_zh":"算式：45 ÷ 5。","question_zh":"算出的结果是多少？","options":["8","10","9","7"],"correct_index":2,"explanation_zh":"45 ÷ 5 = 9。"},
  {"id":701,"topic":"整数与基本运算","year":2,"scenario_zh":"算式：28 ÷ 4。","question_zh":"算出的结果是多少？","options":["6","8","5","7"],"correct_index":3,"explanation_zh":"28 ÷ 4 = 7。"},
  {"id":702,"topic":"基本运算","year":3,"scenario_zh":"算式：2 857 + 3 946。","question_zh":"算出的结果是多少？","options":["6 703","6 803","6 903","1 089"],"correct_index":1,"explanation_zh":"2 857 + 3 946 = 6 803。"},
  {"id":703,"topic":"基本运算","year":3,"scenario_zh":"算式：4 698 + 2 752。","question_zh":"算出的结果是多少？","options":["7 350","7 550","7 450","1 946"],"correct_index":2,"explanation_zh":"4 698 + 2 752 = 7 450。"},
  {"id":704,"topic":"基本运算","year":3,"scenario_zh":"算式：1 906 + 3 879。","question_zh":"算出的结果是多少？","options":["5 685","5 885","1 973","5 785"],"correct_index":3,"explanation_zh":"1 906 + 3 879 = 5 785。"},
  {"id":705,"topic":"基本运算","year":3,"scenario_zh":"算式：5 047 + 2 685。","question_zh":"算出的结果是多少？","options":["7 732","7 632","7 832","2 362"],"correct_index":0,"explanation_zh":"5 047 + 2 685 = 7 732。"},
  {"id":706,"topic":"基本运算","year":3,"scenario_zh":"算式：3 678 + 4 125。","question_zh":"算出的结果是多少？","options":["7 703","7 803","7 903","447"],"correct_index":1,"explanation_zh":"3 678 + 4 125 = 7 803。"},
  {"id":707,"topic":"基本运算","year":3,"scenario_zh":"算式：8 002 − 3 746。","question_zh":"算出的结果是多少？","options":["4 156","4 356","4 256","4 056"],"correct_index":2,"explanation_zh":"8 002 − 3 746 = 4 256。"},
  {"id":708,"topic":"基本运算","year":3,"scenario_zh":"算式：7 063 − 2 894。","question_zh":"算出的结果是多少？","options":["4 069","4 269","9 957","4 169"],"correct_index":3,"explanation_zh":"7 063 − 2 894 = 4 169。"},
  {"id":709,"topic":"基本运算","year":3,"scenario_zh":"算式：9 500 − 6 284。","question_zh":"算出的结果是多少？","options":["3 216","3 116","3 316","3 016"],"correct_index":0,"explanation_zh":"9 500 − 6 284 = 3 216。"},
  {"id":710,"topic":"基本运算","year":3,"scenario_zh":"算式：6 482 − 1 739。","question_zh":"算出的结果是多少？","options":["4 643","4 743","4 843","8 221"],"correct_index":1,"explanation_zh":"6 482 − 1 739 = 4 743。"},
  {"id":711,"topic":"基本运算","year":3,"scenario_zh":"算式：9 004 − 5 947。","question_zh":"算出的结果是多少？","options":["2 957","3 157","3 057","2 857"],"correct_index":2,"explanation_zh":"9 004 − 5 947 = 3 057。"},
  {"id":712,"topic":"基本运算","year":3,"scenario_zh":"算式：582 × 7。","question_zh":"算出的结果是多少？","options":["3 974","4 174","3 492","4 074"],"correct_index":3,"explanation_zh":"582 × 7 = 4 074。"},
  {"id":713,"topic":"基本运算","year":3,"scenario_zh":"算式：1 468 × 6。","question_zh":"算出的结果是多少？","options":["8 808","8 708","8 908","7 340"],"correct_index":0,"explanation_zh":"1 468 × 6 = 8 808。"},
  {"id":714,"topic":"基本运算","year":3,"scenario_zh":"算式：684 × 10。","question_zh":"算出的结果是多少？","options":["6 740","6 840","6 940","6 156"],"correct_index":1,"explanation_zh":"684 × 10 = 6 840。"},
  {"id":715,"topic":"基本运算","year":3,"scenario_zh":"算式：79 × 100。","question_zh":"算出的结果是多少？","options":["7 800","8 000","7 900","7 821"],"correct_index":2,"explanation_zh":"79 × 100 = 7 900。"},
  {"id":716,"topic":"基本运算","year":3,"scenario_zh":"算式：9 × 1 000。","question_zh":"算出的结果是多少？","options":["8 900","9 100","8 991","9 000"],"correct_index":3,"explanation_zh":"9 × 1 000 = 9 000。"},
  {"id":717,"topic":"基本运算","year":3,"scenario_zh":"算式：5 408 ÷ 8。","question_zh":"算出的结果是多少？","options":["676","666","686","656"],"correct_index":0,"explanation_zh":"5 408 ÷ 8 = 676。"},
  {"id":718,"topic":"基本运算","year":3,"scenario_zh":"算式：5 859 ÷ 9。","question_zh":"算出的结果是多少？","options":["641","651","661","631"],"correct_index":1,"explanation_zh":"5 859 ÷ 9 = 651。"},
  {"id":719,"topic":"基本运算","year":3,"scenario_zh":"算式：6 910 ÷ 10。","question_zh":"算出的结果是多少？","options":["681","701","691","671"],"correct_index":2,"explanation_zh":"6 910 ÷ 10 = 691。"},
  {"id":720,"topic":"基本运算","year":3,"scenario_zh":"算式：7 800 ÷ 100。","question_zh":"算出的结果是多少？","options":["77","79","76","78"],"correct_index":3,"explanation_zh":"7 800 ÷ 100 = 78。"},
  {"id":721,"topic":"基本运算","year":3,"scenario_zh":"算式：6 000 ÷ 1 000。","question_zh":"算出的结果是多少？","options":["6","5","7","4"],"correct_index":0,"explanation_zh":"6 000 ÷ 1 000 = 6。"},
  {"id":722,"topic":"整数与基本运算","year":1,"scenario_zh":"看山林路标，从左往右找规律。","question_zh":"问号应该换成哪个数？","options":["23","29","24","25"],"correct_index":2,"explanation_zh":"从左往右，每一步加 1，所以空格填 24。"},
  {"id":723,"topic":"整数与基本运算","year":1,"scenario_zh":"看倒数站牌，从左往右找规律。","question_zh":"问号应该换成哪个数？","options":["60","61","62","66"],"correct_index":1,"explanation_zh":"从左往右，每一步减 1，所以空格填 61。"},
  {"id":724,"topic":"整数与基本运算","year":1,"scenario_zh":"看木桥编号，从左往右找规律。","question_zh":"问号应该换成哪个数？","options":["35","31","30","29"],"correct_index":2,"explanation_zh":"从左往右，每一步加 10，所以空格填 30。"},
  {"id":725,"topic":"整数与基本运算","year":1,"scenario_zh":"看拼图编号，从左往右找规律。","question_zh":"问号应该换成哪个数？","options":["19","25","20","21"],"correct_index":2,"explanation_zh":"从左往右，每一步加 1，所以空格填 20。"},
  {"id":726,"topic":"整数与基本运算","year":1,"scenario_zh":"看下山路标，从左往右找规律。","question_zh":"问号应该换成哪个数？","options":["71","70","69","75"],"correct_index":1,"explanation_zh":"从左往右，每一步减 10，所以空格填 70。"},
  {"id":727,"topic":"整数与基本运算","year":1,"scenario_zh":"看“仓库木片”图。每条长积木有 10 格，每块小积木有 1 格。","question_zh":"图中积木表示哪个数？","options":["43","44","33","34"],"correct_index":3,"explanation_zh":"3 个十和 4 个一合起来是 34。"},
  {"id":728,"topic":"整数与基本运算","year":1,"scenario_zh":"看“益智积木”图。每条长积木有 10 格，每块小积木有 1 格。","question_zh":"个位上应该写几？","options":["7","8","2","6"],"correct_index":0,"explanation_zh":"右边每块小积木表示 1 个一，共有 7 块。"},
  {"id":729,"topic":"整数与基本运算","year":1,"scenario_zh":"看“木工坊”图。每条长积木有 10 格，每块小积木有 1 格。","question_zh":"左边有多少个十？","options":["2","5","4","6"],"correct_index":1,"explanation_zh":"左边每一条表示 1 个十，数一数共有 5 条。"},
  {"id":730,"topic":"整数与基本运算","year":1,"scenario_zh":"看“数数小站”图。每条长积木有 10 格，每块小积木有 1 格。","question_zh":"图中积木表示哪个数？","options":["45","56","46","64"],"correct_index":2,"explanation_zh":"4 个十和 6 个一合起来是 46。"},
  {"id":731,"topic":"整数与基本运算","year":1,"scenario_zh":"看“十个一捆”图。每条长积木有 10 格，每块小积木有 1 格。","question_zh":"图中积木表示哪个数？","options":["62","63","73","36"],"correct_index":1,"explanation_zh":"6 个十和 3 个一合起来是 63。"},
  {"id":732,"topic":"整数与基本运算","year":1,"scenario_zh":"每个小方块表示一张邮票。","question_zh":"每个小方块表示一张邮票。哪一道算式能算出两盒一共有多少张邮票？","options":["7 + 1","7 + 4","4 + 4","7 − 4"],"correct_index":1,"explanation_zh":"两盒的数量合起来要用加法：7 + 4。"},
  {"id":733,"topic":"整数与基本运算","year":1,"scenario_zh":"每个方块代表一个饭团，打叉的已经吃掉。","question_zh":"每个方块代表一个饭团，打叉的已经吃掉。还剩多少个饭团？","options":["13","5","9","8"],"correct_index":3,"explanation_zh":"原有 13，去掉 5：13 − 5 = 8。"},
  {"id":734,"topic":"整数与基本运算","year":1,"scenario_zh":"每个方块表示一个花盆。","question_zh":"每个方块表示一个花盆。小美比小林多多少个花盆？","options":["4","8","5","3"],"correct_index":3,"explanation_zh":"8 − 5 = 3。"},
  {"id":735,"topic":"整数与基本运算","year":1,"scenario_zh":"用方格表示可放彩珠的位置。实心格已经放了彩珠。","question_zh":"用方格表示可放彩珠的位置。实心格已经放了彩珠。还要放多少颗彩珠才装满？","options":["5","8","6","14"],"correct_index":2,"explanation_zh":"共有 14 个位置，用了 8 个：14 − 8 = 6。"},
  {"id":736,"topic":"整数与基本运算","year":1,"scenario_zh":"每个方块表示一个风车。","question_zh":"每个方块表示一个风车。小林还要增加多少个风车，才和小美一样多？","options":["3","4","9","6"],"correct_index":0,"explanation_zh":"9 − 6 = 3。"},
  {"id":737,"topic":"整数与基本运算","year":1,"scenario_zh":"看“花店标牌”图，从左边开始数。","question_zh":"从左边数，谁在第 3 位？","options":["菊","竹","兰","梅"],"correct_index":1,"explanation_zh":"从左边开始，把最左边那一格当作第 1 位；第 3 位是“竹”。"},
  {"id":738,"topic":"整数与基本运算","year":1,"scenario_zh":"看“动物拼牌”图，从右边开始数。","question_zh":"从右边数，谁在第 2 位？","options":["鸭","猫","羊","兔"],"correct_index":2,"explanation_zh":"从右边开始，把最右边那一格当作第 1 位；第 2 位是“羊”。"},
  {"id":739,"topic":"整数与基本运算","year":1,"scenario_zh":"看“天气车厢”图，从左边开始数。","question_zh":"从左边数，雨在第几位？","options":["4","2","1","3"],"correct_index":1,"explanation_zh":"从左边开始，把最左边那一格当作第 1 位；第 2 位是“雨”。"},
  {"id":740,"topic":"整数与基本运算","year":1,"scenario_zh":"看“季节书签”图，从右边开始数。","question_zh":"从右边数，夏在第几位？","options":["4","2","1","3"],"correct_index":3,"explanation_zh":"从右边开始，把最右边那一格当作第 1 位；第 3 位是“夏”。"},
  {"id":741,"topic":"整数与基本运算","year":1,"scenario_zh":"看“队列号码牌”图，从右边开始数。","question_zh":"从右边数，谁在第 4 位？","options":["D","A","C","B"],"correct_index":3,"explanation_zh":"从右边开始，把最右边那一格当作第 1 位；第 4 位是“B”。"},
  {"id":742,"topic":"理财与RM货币","year":1,"scenario_zh":"看“储蓄盒”里的金额图。","question_zh":"这些钱合起来是多少？","options":["RM6","RM7","RM8","RM5"],"correct_index":1,"explanation_zh":"把图中面额相加：5 + 1 + 1 = 7（令吉）。"},
  {"id":743,"topic":"理财与RM货币","year":1,"scenario_zh":"看“文具零钱”里的金额图。","question_zh":"这些钱合起来是多少？","options":["80 仙","75 仙","85 仙","50 仙"],"correct_index":0,"explanation_zh":"把图中面额相加：50 + 20 + 10 = 80（仙）。"},
  {"id":744,"topic":"理财与RM货币","year":1,"scenario_zh":"看“书店纸币”里的金额图。","question_zh":"这些钱合起来是多少？","options":["RM5","RM9","RM8","RM7"],"correct_index":2,"explanation_zh":"把图中面额相加：5 + 1 + 1 + 1 = 8（令吉）。"},
  {"id":745,"topic":"理财与RM货币","year":1,"scenario_zh":"看“小市集”里的金额图。","question_zh":"这些钱合起来是多少？","options":["20 仙","50 仙","45 仙","55 仙"],"correct_index":1,"explanation_zh":"把图中面额相加：20 + 20 + 5 + 5 = 50（仙）。"},
  {"id":746,"topic":"理财与RM货币","year":1,"scenario_zh":"看“零钱小盘”里的金额图。","question_zh":"这些钱合起来是多少？","options":["70 仙","60 仙","50 仙","65 仙"],"correct_index":3,"explanation_zh":"把图中面额相加：50 + 10 + 5 = 65（仙）。"},
  {"id":747,"topic":"理财与RM货币","year":1,"scenario_zh":"纸币一排放。","question_zh":"哪一张是 RM5 的纸币？","options":["右边","中间","左边","三张都是"],"correct_index":1,"explanation_zh":"中间纸币标着 RM5。"},
  {"id":748,"topic":"理财与RM货币","year":1,"scenario_zh":"三枚硬币的面额不同。","question_zh":"哪一枚硬币是 10 仙？","options":["三枚都是","中间","左边","右边"],"correct_index":1,"explanation_zh":"中间硬币标着 10 sen，就是 10 仙。"},
  {"id":749,"topic":"理财与RM货币","year":1,"scenario_zh":"把图中的纸币换成相同总值的 RM1 纸币。","question_zh":"一张 RM5 可以换几张 RM1？","options":["4","6","10","5"],"correct_index":3,"explanation_zh":"5 张 RM1 等于一张 RM5。"},
  {"id":750,"topic":"理财与RM货币","year":1,"scenario_zh":"把图中的硬币换成相同总值的 10 仙硬币。","question_zh":"50 仙可以换几枚 10 仙硬币？","options":["6","5","10","4"],"correct_index":1,"explanation_zh":"5 枚 10 仙的总值等于 50 仙。"},
  {"id":751,"topic":"理财与RM货币","year":1,"scenario_zh":"比较两张纸币。","question_zh":"哪一张面额较大？","options":["左边","右边","一样大","无法比较"],"correct_index":1,"explanation_zh":"右边 RM5 比左边 RM1 大。"},
  {"id":752,"topic":"时间与时刻","year":1,"scenario_zh":"看“早读钟”。","question_zh":"钟面表示几时？","options":["4 时","8 时","6 时","7 时"],"correct_index":3,"explanation_zh":"长针指着 12，短针指着 7，所以是7 时。"},
  {"id":753,"topic":"时间与时刻","year":1,"scenario_zh":"看“课间钟”。","question_zh":"钟面表示几时？","options":["8 时","9 时","6 时","10 时"],"correct_index":1,"explanation_zh":"长针指着 12，短针指着 9，所以是9 时。"},
  {"id":754,"topic":"时间与时刻","year":1,"scenario_zh":"看“操场钟”。","question_zh":"钟面表示几时？","options":["3 时","5 时","1 时","4 时"],"correct_index":3,"explanation_zh":"长针指着 12，短针指着 4，所以是4 时。"},
  {"id":755,"topic":"时间与时刻","year":1,"scenario_zh":"看“午前钟”。","question_zh":"钟面表示几时？","options":["10 时","12 时","8 时","11 时"],"correct_index":3,"explanation_zh":"长针指着 12，短针指着 11，所以是11 时。"},
  {"id":756,"topic":"时间与时刻","year":1,"scenario_zh":"观察钟面和活动提示。","question_zh":"下午画画从什么时候开始？","options":["上午 2 时","下午 3 时","晚上 2 时","下午 2 时"],"correct_index":3,"explanation_zh":"长针指 12，短针指 2。图中是午饭后的画画时间，所以是下午 2 时。"},
  {"id":757,"topic":"时间与时刻","year":1,"scenario_zh":"月历上绿色标出读书日。","question_zh":"绿色标出读书日。读书日之后 1 天是几号？","options":["5 号","7 号","4 号","6 号"],"correct_index":3,"explanation_zh":"读书日是 5 号。往后数 1 天是 6 号。"},
  {"id":758,"topic":"时间与时刻","year":1,"scenario_zh":"月历上绿色标出美术课。","question_zh":"绿色标出美术课。美术课之前 1 天是几号？","options":["5 号","6 号","8 号","7 号"],"correct_index":1,"explanation_zh":"美术课是 7 号。往前数 1 天是 6 号。"},
  {"id":759,"topic":"时间与时刻","year":1,"scenario_zh":"月历上绿色标出运动会。","question_zh":"绿色标出运动会。运动会之后 2 天是几号？","options":["11 号","10 号","9 号","12 号"],"correct_index":0,"explanation_zh":"运动会是 9 号。往后数 2 天是 11 号。"},
  {"id":760,"topic":"时间与时刻","year":1,"scenario_zh":"月历上绿色标出故事会。","question_zh":"绿色标出故事会。故事会之后 1 天是几号？","options":["4 号","5 号","6 号","3 号"],"correct_index":1,"explanation_zh":"故事会是 4 号。往后数 1 天是 5 号。"},
  {"id":761,"topic":"时间与时刻","year":1,"scenario_zh":"月历上绿色标出合唱练习。","question_zh":"绿色标出合唱练习。合唱练习之前 2 天是几号？","options":["5 号","3 号","6 号","4 号"],"correct_index":3,"explanation_zh":"合唱练习是 6 号。往前数 2 天是 4 号。"},
  {"id":762,"topic":"形状与空间","year":1,"scenario_zh":"看“窗花纸”里的四块图形。","question_zh":"哪个图形是圆形？","options":["B","C","A","D"],"correct_index":0,"explanation_zh":"B 是圆形。观察边的形状和长度，转动不会改变图形的种类。"},
  {"id":763,"topic":"形状与空间","year":1,"scenario_zh":"看“纸牌”里的四块图形。","question_zh":"图形 A 是什么形状？","options":["圆形","长方形","三角形","正方形"],"correct_index":1,"explanation_zh":"A 是长方形。观察边的形状和长度，转动不会改变图形的种类。"},
  {"id":764,"topic":"形状与空间","year":1,"scenario_zh":"看“转过的纸片”里的四块图形。","question_zh":"图形 A 是什么形状？","options":["圆形","长方形","正方形","三角形"],"correct_index":2,"explanation_zh":"A 是正方形。观察边的形状和长度，转动不会改变图形的种类。"},
  {"id":765,"topic":"形状与空间","year":1,"scenario_zh":"看“拼贴盒”里的四块图形。","question_zh":"哪个图形是三角形？","options":["B","A","C","D"],"correct_index":2,"explanation_zh":"C 是三角形。观察边的形状和长度，转动不会改变图形的种类。"},
  {"id":766,"topic":"形状与空间","year":1,"scenario_zh":"把两个一样大的正方形沿完整的一条边拼在一起。","question_zh":"两个正方形拼在一起后，外框是什么形状？","options":["正方形","三角形","圆形","长方形"],"correct_index":3,"explanation_zh":"拼在一起后，外框有四个直角，两条长边分别是短边的两倍。"},
  {"id":767,"topic":"形状与空间","year":1,"scenario_zh":"“小旗”按同一个规律重复排列。","question_zh":"问号处应放哪个图形？","options":["三角形","正方形","长方形","圆形"],"correct_index":0,"explanation_zh":"按“三角形、三角形、圆形”的顺序反复排列，问号处是三角形。"},
  {"id":768,"topic":"形状与空间","year":1,"scenario_zh":"“彩砖”按同一个规律重复排列。","question_zh":"问号处应放哪个图形？","options":["三角形","圆形","正方形","长方形"],"correct_index":2,"explanation_zh":"按“正方形、圆形”的顺序反复排列，问号处是正方形。"},
  {"id":769,"topic":"形状与空间","year":1,"scenario_zh":"“拼花”按同一个规律重复排列。","question_zh":"问号处应放哪个图形？","options":["正方形","三角形","圆形","长方形"],"correct_index":0,"explanation_zh":"按“圆形、三角形、正方形”的顺序反复排列，问号处是正方形。"},
  {"id":770,"topic":"形状与空间","year":1,"scenario_zh":"“游戏标记”按同一个规律重复排列。","question_zh":"问号处应放哪个图形？","options":["三角形","长方形","正方形","圆形"],"correct_index":1,"explanation_zh":"按“长方形、正方形、正方形”的顺序反复排列，问号处是长方形。"},
  {"id":771,"topic":"形状与空间","year":1,"scenario_zh":"“节庆挂饰”按同一个规律重复排列。","question_zh":"问号处应放哪个图形？","options":["圆形","三角形","长方形","正方形"],"correct_index":3,"explanation_zh":"按“三角形、圆形、圆形、正方形”的顺序反复排列，问号处是正方形。"},
  {"id":772,"topic":"度量衡","year":1,"scenario_zh":"三条物品都用同样大小的方格表示。","question_zh":"哪一条最长？","options":["A","C","B","一样长"],"correct_index":2,"explanation_zh":"三条分别占 5、8、7 格；最大是 8 格。"},
  {"id":773,"topic":"度量衡","year":1,"scenario_zh":"三条物品都用同样大小的方格表示。","question_zh":"B 的长度是多少格？","options":["3","4","7","5"],"correct_index":0,"explanation_zh":"数 B 行的方格，有 3 格。"},
  {"id":774,"topic":"度量衡","year":1,"scenario_zh":"三条物品都用同样大小的方格表示。","question_zh":"B 比 A 长几格？","options":["6","9","4","5"],"correct_index":3,"explanation_zh":"9 − 4 = 5 格。"},
  {"id":775,"topic":"度量衡","year":1,"scenario_zh":"三条物品都用同样大小的方格表示。","question_zh":"C 比 B 短几格？","options":["6","2","8","3"],"correct_index":1,"explanation_zh":"8 − 6 = 2 格。"},
  {"id":776,"topic":"度量衡","year":1,"scenario_zh":"三条物品都用同样大小的方格表示。","question_zh":"哪一条最短？","options":["A","一样长","B","C"],"correct_index":2,"explanation_zh":"三条分别占 9、4、7 格，最短的是 B。"},
  {"id":777,"topic":"度量衡","year":1,"scenario_zh":"图上的刻度以厘米为单位。","question_zh":"把缎带左端对准 0。它长多少厘米？","options":["6 厘米","5 厘米","4 厘米","3 厘米"],"correct_index":2,"explanation_zh":"从 0 量起，另一端对准 4，所以长 4 厘米。"},
  {"id":778,"topic":"度量衡","year":1,"scenario_zh":"图上的刻度以厘米为单位。","question_zh":"把小木条左端对准 0。它长多少厘米？","options":["8 厘米","7 厘米","9 厘米","6 厘米"],"correct_index":1,"explanation_zh":"从 0 量起，另一端对准 7，所以长 7 厘米。"},
  {"id":779,"topic":"度量衡","year":1,"scenario_zh":"图上的刻度以厘米为单位。","question_zh":"把葱叶左端对准 0。它长多少厘米？","options":["6 厘米","8 厘米","5 厘米","7 厘米"],"correct_index":0,"explanation_zh":"从 0 量起，另一端对准 6，所以长 6 厘米。"},
  {"id":780,"topic":"度量衡","year":1,"scenario_zh":"图上的刻度以厘米为单位。","question_zh":"把蜡笔左端对准 0。它长多少厘米？","options":["9 厘米","10 厘米","8 厘米","7 厘米"],"correct_index":2,"explanation_zh":"从 0 量起，另一端对准 8，所以长 8 厘米。"},
  {"id":781,"topic":"度量衡","year":1,"scenario_zh":"图上的刻度以厘米为单位。","question_zh":"直尺上相邻的两个整数刻度相隔多少厘米？","options":["1 厘米","3 厘米","2 厘米","4 厘米"],"correct_index":0,"explanation_zh":"每两个相邻整数刻度之间相隔 1 厘米。"},
  {"id":782,"topic":"度量衡","year":1,"scenario_zh":"看厘米尺或已量好的长度。","question_zh":"哪根木条最长？","options":["一样长","A","C","B"],"correct_index":3,"explanation_zh":"B 长 7 厘米，比 A 和 C 都长。"},
  {"id":783,"topic":"度量衡","year":1,"scenario_zh":"看厘米尺或已量好的长度。","question_zh":"哪根皮筋最短？","options":["一样长","B","C","A"],"correct_index":1,"explanation_zh":"B 长 4 厘米，比 A 和 C 都短。"},
  {"id":784,"topic":"度量衡","year":1,"scenario_zh":"看厘米尺或已量好的长度。","question_zh":"哪两条丝带一样长？","options":["三条都一样","A 和 B","B 和 C","A 和 C"],"correct_index":1,"explanation_zh":"A 和 B都长 5 厘米。"},
  {"id":785,"topic":"度量衡","year":1,"scenario_zh":"看厘米尺或已量好的长度。","question_zh":"哪两条纸条一样长？","options":["三条都一样","A 和 B","B 和 C","A 和 C"],"correct_index":3,"explanation_zh":"A 和 C都长 6 厘米。"},
  {"id":786,"topic":"度量衡","year":1,"scenario_zh":"看厘米尺或已量好的长度。","question_zh":"要用尺正确量线绳的长度，线绳左端应该对准哪里？","options":["6 刻度","1 刻度","0 刻度","尺子左边缘"],"correct_index":2,"explanation_zh":"从 0 刻度量起，另一端对准的数就是长度。"},
  {"id":787,"topic":"数据处理","year":1,"scenario_zh":"每个圆点代表 1 次记录。","question_zh":"每个圆点代表 1 次记录。哪一项的记录最多？","options":["柚子","都一样","木瓜","香蕉"],"correct_index":0,"explanation_zh":"柚子有 5 个圆点，是最多的。"},
  {"id":788,"topic":"数据处理","year":1,"scenario_zh":"每个圆点代表 1 次记录。","question_zh":"每个圆点代表 1 次记录。哪一项的记录最少？","options":["都一样","足球","跳绳","跑步"],"correct_index":3,"explanation_zh":"跑步有 3 个圆点，是最少的。"},
  {"id":789,"topic":"数据处理","year":1,"scenario_zh":"每个圆点代表 10 次记录。","question_zh":"每个圆点代表 10 次记录。紫色有多少次记录？","options":["30","10","20","2"],"correct_index":2,"explanation_zh":"紫色有 2 个圆点，每个代表 10 次，一共 20 次。"},
  {"id":790,"topic":"数据处理","year":1,"scenario_zh":"每个圆点代表 10 次记录。","question_zh":"每个圆点代表 10 次记录。麻雀有多少次记录？","options":["6","50","60","70"],"correct_index":2,"explanation_zh":"麻雀有 6 个圆点，每个代表 10 次，一共 60 次。"},
  {"id":791,"topic":"数据处理","year":1,"scenario_zh":"每个圆点代表 1 次记录。","question_zh":"每个圆点代表 1 次记录。要把鼓的记录从象形统计图抄到表格里，应该填几？","options":["6","4","7","5"],"correct_index":3,"explanation_zh":"鼓这一行有 5 个圆点。每个表示 1 次，所以表格填 5。"},
  {"id":792,"topic":"数据处理","year":1,"scenario_zh":"观察“借书记录”中的数字。","question_zh":"哪一种书借出最多？","options":["绘本","童话","漫画","都一样"],"correct_index":2,"explanation_zh":"7 最大，漫画借出最多。"},
  {"id":793,"topic":"数据处理","year":1,"scenario_zh":"观察“值日表”中的数字。","question_zh":"周三有多少人值日？","options":["3","5","2","4"],"correct_index":2,"explanation_zh":"看周三这一行，有 2 人。"},
  {"id":794,"topic":"数据处理","year":1,"scenario_zh":"观察“报名表”中的数字。","question_zh":"哪项活动有 8 人报名？","options":["没有这一项","剪纸","唱歌","绘画"],"correct_index":3,"explanation_zh":"找右栏的数字 8，它对应的是绘画。"},
  {"id":795,"topic":"数据处理","year":1,"scenario_zh":"观察“文具篮”中的数字。","question_zh":"把文具数量填进新表格，彩笔这一栏应该写几？","options":["2","3","7","8"],"correct_index":2,"explanation_zh":"彩笔这一行写着 7。"},
  {"id":796,"topic":"数据处理","year":1,"scenario_zh":"观察“种植记录”中的数字。","question_zh":"哪两种植物的棵数相同？","options":["玉米和秋葵","番茄和秋葵","三种都相同","番茄和玉米"],"correct_index":3,"explanation_zh":"番茄和玉米都是 4 棵。"},
  {"id":797,"topic":"整数与基本运算","year":1,"scenario_zh":"队列中的每个小牌代表一位小朋友。","question_zh":"小英的前面有几位小朋友？","options":["5","3","4","2"],"correct_index":2,"explanation_zh":"从队首到小英之前有 4 个小牌。"},
  {"id":798,"topic":"整数与基本运算","year":1,"scenario_zh":"每捆纸有 10 张，另有几张没有成捆。","question_zh":"每捆有 10 张纸。三捆纸和图中的散纸合起来是多少张？","options":["40","30","35","53"],"correct_index":2,"explanation_zh":"3 捆是 30 张，另加 5 张，30 + 5 = 35。"},
  {"id":799,"topic":"整数与基本运算","year":1,"scenario_zh":"椅子图表示小巴士的座位。绿椅子已有人，白椅子是空位。","question_zh":"绿色是已占座位，白色是空位。哪一道算式可以算出空位的数量？","options":["12 + 8","12 − 8","12 − 12","8 − 4"],"correct_index":1,"explanation_zh":"从 12 个座位里去掉 8 个已坐人的座位，应算 12 − 8。"},
  {"id":800,"topic":"整数与基本运算","year":1,"scenario_zh":"上面的大格表示总数，下面两个小格表示两部分。","question_zh":"上格是总数，下方两格是两部分。右下方的问号表示多少？","options":["8","7","15","6"],"correct_index":3,"explanation_zh":"总数是 15，一部分是 9，另一部分是 15 − 9 = 6。"},
  {"id":801,"topic":"整数与基本运算","year":1,"scenario_zh":"把一张上排数卡和一张下排数卡配成一组。","question_zh":"从上、下两排各选一张。和是 14 的一组是哪两张卡？","options":["5 和 6","5 和 7","8 和 7","8 和 6"],"correct_index":3,"explanation_zh":"8 + 6 = 14。"},
  {"id":802,"topic":"整数与基本运算","year":1,"scenario_zh":"小文把 16 和 13 相加。","question_zh":"和是多少？","options":["30","27","28","29"],"correct_index":3,"explanation_zh":"16 + 13 = 29。"},
  {"id":803,"topic":"整数与基本运算","year":1,"scenario_zh":"想一想怎样把 28 拆成十和个位，再减。","question_zh":"28 − 9 等于多少？","options":["18","21","19","20"],"correct_index":2,"explanation_zh":"28 − 9 = 19。"},
  {"id":804,"topic":"整数与基本运算","year":1,"scenario_zh":"小宇把 37 枚徽章整理成每十枚一袋。","question_zh":"可以装满几袋？","options":["3","10","4","7"],"correct_index":0,"explanation_zh":"37 里有 3 个十，所以能装满 3 袋。"},
  {"id":805,"topic":"整数与基本运算","year":1,"scenario_zh":"小花整理藏书。左边书架有 14 本书，右边书架有 11 本书。","question_zh":"两个书架一共有多少本书？","options":["25","26","24","23"],"correct_index":0,"explanation_zh":"14 + 11 = 25（本）。"},
  {"id":806,"topic":"整数与基本运算","year":1,"scenario_zh":"老师写下 31、36、39 和 33。","question_zh":"哪个数最接近 40？","options":["33","39","31","36"],"correct_index":1,"explanation_zh":"39 与 40 只相差 1。"},
  {"id":807,"topic":"整数与基本运算","year":1,"scenario_zh":"小华练习倒数。","question_zh":"从 46 倒数两个数，停在几？","options":["43","44","45","48"],"correct_index":1,"explanation_zh":"从 46 往回数两步：45、44。"},
  {"id":808,"topic":"理财与RM货币","year":1,"scenario_zh":"小雪手里有一张 RM10 纸币。","question_zh":"换成 RM5 纸币后，有几张？","options":["2","1","5","3"],"correct_index":0,"explanation_zh":"两张 RM5 的总值等于 RM10。"},
  {"id":809,"topic":"理财与RM货币","year":1,"scenario_zh":"小雨桌上有两张纸币：RM1 和 RM5。","question_zh":"哪一张面额比较大？","options":["RM5","不能比较","一样大","RM1"],"correct_index":0,"explanation_zh":"RM5 比 RM1 大。"},
  {"id":810,"topic":"理财与RM货币","year":1,"scenario_zh":"小军钱包里有一枚 20 仙硬币和一枚 10 仙硬币。","question_zh":"两枚的总值是多少？","options":["30 仙","50 仙","20 仙","10 仙"],"correct_index":0,"explanation_zh":"20 + 10 = 30（仙）。"},
  {"id":811,"topic":"时间与时刻","year":1,"scenario_zh":"故事时间从上午 9 时开始，经过 1 小时结束。","question_zh":"结束时是上午几时？","options":["9 时","8 时","11 时","10 时"],"correct_index":3,"explanation_zh":"上午 9 时往后推 1 小时是上午 10 时。"},
  {"id":812,"topic":"时间与时刻","year":1,"scenario_zh":"学校星期四办运动会，第二天有颁奖礼。","question_zh":"颁奖礼在星期几？","options":["星期四","星期六","星期五","星期三"],"correct_index":2,"explanation_zh":"星期四之后的一天是星期五。"},
  {"id":813,"topic":"时间与时刻","year":1,"scenario_zh":"图书角 4 时开放，5 时关门。两个时刻都是下午。","question_zh":"图书角开放了多久？","options":["1 小时","5 小时","4 小时","2 小时"],"correct_index":0,"explanation_zh":"从 4 时到 5 时经过 1 小时。"},
  {"id":814,"topic":"形状与空间","year":1,"scenario_zh":"小英摸到一块平面拼片。它由 3 条直边围成。","question_zh":"它一定是什么形状？","options":["正方形","三角形","圆形","长方形"],"correct_index":1,"explanation_zh":"由三条直边围成的平面图形是三角形。"},
  {"id":815,"topic":"形状与空间","year":1,"scenario_zh":"小东用手沿着圆形纸片的边走一圈。","question_zh":"他会经过几个角？","options":["2","1","0","4"],"correct_index":2,"explanation_zh":"圆形只有弯弯的边，没有角。"},
  {"id":816,"topic":"形状与空间","year":1,"scenario_zh":"老师让大家说出正方形的特点。","question_zh":"正方形有几条长度相同的边？","options":["1","3","4","2"],"correct_index":2,"explanation_zh":"正方形的四条边一样长。"},
  {"id":817,"topic":"度量衡","year":1,"scenario_zh":"用同一把尺量得甲绳长 9 厘米、乙绳长 6 厘米。","question_zh":"哪根绳较短？","options":["无法比较","一样长","甲绳","乙绳"],"correct_index":3,"explanation_zh":"6 厘米比 9 厘米短。"},
  {"id":818,"topic":"度量衡","year":1,"scenario_zh":"甲纸带和乙纸带用同样大的积木来量。甲长 11 块，乙长 8 块。","question_zh":"哪条较长？","options":["无法比较","乙纸带","一样长","甲纸带"],"correct_index":3,"explanation_zh":"用同样大的积木量，11 块比 8 块长，所以甲纸带较长。"},
  {"id":819,"topic":"数据处理","year":1,"scenario_zh":"班上投票选游戏。跳房子有 5 票，捉迷藏有 8 票，踢毽子有 6 票。","question_zh":"哪一种游戏的票数最多？","options":["踢毽子","三种一样多","跳房子","捉迷藏"],"correct_index":3,"explanation_zh":"8 比 5 和 6 都大，所以捉迷藏票数最多。"},
  {"id":820,"topic":"数据处理","year":1,"scenario_zh":"表格有三行。橙子卖出 8 个，西瓜卖出 2 个，芒果卖出 6 个。","question_zh":"表格里哪种水果卖出 6 个？","options":["三种都是","芒果","橙子","西瓜"],"correct_index":1,"explanation_zh":"表格里数字 6 对应的是芒果。"},
  {"id":821,"topic":"数据处理","year":1,"scenario_zh":"老师要记录不同颜色的彩笔各有几支。","question_zh":"哪一项信息适合填在数量一栏？","options":["我喜欢红色","蓝色 7 支","彩笔是新的","盒子很漂亮"],"correct_index":1,"explanation_zh":"“蓝色 7 支”说明蓝色彩笔的具体数量，可用来填表。"},
  {"id":822,"year":2,"topic":"整数与基本运算","scenario_zh":"环保日收集站在三个时段分别收到 327、248 和 160 份。","question_zh":"根据图中的记录，一共收到多少份？","options":["735","575","725","745"],"correct_index":0,"explanation_zh":"把三个时段的数量相加：327＋248＋160＝735。"},
  {"id":823,"year":2,"topic":"整数与基本运算","scenario_zh":"图中有 5 块百格板，每块代表 100。","question_zh":"把这些百格板代表的数写成中文。","options":["五十","五百","五","五千"],"correct_index":1,"explanation_zh":"五个一百是 500，读作五百。"},
  {"id":824,"year":2,"topic":"整数与基本运算","scenario_zh":"图书整理日在三个时段分别收到 184、395 和 220 份。","question_zh":"根据图中的记录，一共收到多少份？","options":["579","789","799","809"],"correct_index":2,"explanation_zh":"把三个时段的数量相加：184＋395＋220＝799。"},
  {"id":825,"year":2,"topic":"整数与基本运算","scenario_zh":"溪边标牌从左到右是 125、130、空格、140、145，相邻两项的差相同。","question_zh":"问号处应该写哪个数？","options":["130","140","145","135"],"correct_index":3,"explanation_zh":"规律是每次增加 5，第 3 项是 135。"},
  {"id":826,"year":2,"topic":"整数与基本运算","scenario_zh":"从左到右排列编号：314、327、空格、329、346。","question_zh":"从小到大排列时，问号只能是哪个数？","options":["328","326","329","338"],"correct_index":0,"explanation_zh":"327 后、329 前的整数只有 328。"},
  {"id":827,"year":2,"topic":"整数与基本运算","scenario_zh":"图中的起点是 638。箭头指示向下数，每次减 2。","question_zh":"按图从 638 开始连着读四个数，应读哪一组？","options":["638、640、642、644","638、636、634、632","638、637、636、635","638、633、628、623"],"correct_index":1,"explanation_zh":"从 638 开始，每次减 2，读 638、636、634、632。"},
  {"id":828,"year":2,"topic":"整数与基本运算","scenario_zh":"拼布扣子排成 6 行，每行 7 个。","question_zh":"这个长方形队形里一共有多少个？","options":["13","35","42","48"],"correct_index":2,"explanation_zh":"6 行，每行 7 个。7 × 6＝42。"},
  {"id":829,"year":2,"topic":"整数与基本运算","scenario_zh":"育苗小盆排成 4 行，每行 8 个。","question_zh":"这个长方形队形里一共有多少个？","options":["12","24","36","32"],"correct_index":3,"explanation_zh":"4 行，每行 8 个。8 × 4＝32。"},
  {"id":830,"year":2,"topic":"整数与基本运算","scenario_zh":"育苗盘排成七行，每行十格，每格一颗种子。","question_zh":"图中的育苗盘一共有几颗种子？","options":["70","17","60","80"],"correct_index":0,"explanation_zh":"7 个十是 70，10 × 7＝70。"},
  {"id":831,"year":2,"topic":"整数与基本运算","scenario_zh":"风筝编号有 570、507 和 705。","question_zh":"把图中的三个数从小到大排列，哪个数在中间？","options":["507","570","705","571"],"correct_index":1,"explanation_zh":"排序后是 507、570、705，中间是 570。"},
  {"id":832,"year":2,"topic":"整数与基本运算","scenario_zh":"摊位号码有 816、861 和 618。","question_zh":"把图中的三个数从小到大排列，哪个数在中间？","options":["861","618","816","817"],"correct_index":2,"explanation_zh":"排序后是 618、816、861，中间是 816。"},
  {"id":833,"year":2,"topic":"整数与基本运算","scenario_zh":"甲、乙两个透明容器一样大，里面的珠子相同。甲约有 50 颗，乙装得明显比甲满得多。","question_zh":"用甲作参考，对乙的珠子数量作哪项估计最合理？","options":["少于 50 颗","正好 50 颗","一颗也没有","多于 50 颗"],"correct_index":3,"explanation_zh":"容器一样大，珠子大小相同，乙装得多得多，所以估计多于 50 颗。"},
  {"id":834,"year":2,"topic":"分数、小数与百分比","scenario_zh":"手作书签有 4 个相等的格子，其中 2 个是绿色，其他是白色。","question_zh":"以总格数作分母，白色部分是整条图形的几分之几？","options":["2/4","1/4","3/4","2/3"],"correct_index":0,"explanation_zh":"白色有 4－2＝2 格，总共 4 格，所以是 2/4。"},
  {"id":835,"year":2,"topic":"分数、小数与百分比","scenario_zh":"彩绘窗格有 8 个相等的格子，其中 3 个是绿色，其他是白色。","question_zh":"以总格数作分母，白色部分是整条图形的几分之几？","options":["1/8","5/8","2/8","3/8"],"correct_index":1,"explanation_zh":"白色有 8－3＝5 格，总共 8 格，所以是 5/8。"},
  {"id":836,"year":2,"topic":"分数、小数与百分比","scenario_zh":"图书换领卡有 10 个相等的格子，其中 7 个是绿色，其他是白色。","question_zh":"以总格数作分母，白色部分是整条图形的几分之几？","options":["1/10","2/10","3/10","4/10"],"correct_index":2,"explanation_zh":"白色有 10－7＝3 格，总共 10 格，所以是 3/10。"},
  {"id":837,"year":2,"topic":"分数、小数与百分比","scenario_zh":"长廊色砖有 5 个相等的格子，其中 3 个是绿色，其他是白色。","question_zh":"以总格数作分母，白色部分是整条图形的几分之几？","options":["1/5","3/5","4/5","2/5"],"correct_index":3,"explanation_zh":"白色有 5－3＝2 格，总共 5 格，所以是 2/5。"},
  {"id":838,"year":2,"topic":"分数、小数与百分比","scenario_zh":"操场接力进度条一样长，都分成 10 格。甲涂了 2 格，乙涂了 5 格。","question_zh":"哪一个小数表示涂得较多的那一条？","options":["0.5","0.2","0.4","0.3"],"correct_index":0,"explanation_zh":"比较 0.2 和 0.5。涂色格数较多的是 5 格，对应 0.5。"},
  {"id":839,"year":2,"topic":"分数、小数与百分比","scenario_zh":"风车涂色进度条一样长，都分成 10 格。甲涂了 9 格，乙涂了 6 格。","question_zh":"哪一个小数表示涂得较多的那一条？","options":["0.6","0.9","0.8","0.7"],"correct_index":1,"explanation_zh":"比较 0.9 和 0.6。涂色格数较多的是 9 格，对应 0.9。"},
  {"id":840,"year":2,"topic":"分数、小数与百分比","scenario_zh":"剪纸进度进度条一样长，都分成 10 格。甲涂了 1 格，乙涂了 8 格。","question_zh":"哪一个小数表示涂得较多的那一条？","options":["0.1","0.7","0.8","0.6"],"correct_index":2,"explanation_zh":"比较 0.1 和 0.8。涂色格数较多的是 8 格，对应 0.8。"},
  {"id":841,"year":2,"topic":"分数、小数与百分比","scenario_zh":"陶砖铺设进度条一样长，都分成 10 格。甲涂了 7 格，乙涂了 5 格。","question_zh":"哪一个小数表示涂得较多的那一条？","options":["0.5","0.6","0.0","0.7"],"correct_index":3,"explanation_zh":"比较 0.7 和 0.5。涂色格数较多的是 7 格，对应 0.7。"},
  {"id":842,"year":2,"topic":"分数、小数与百分比","scenario_zh":"从 0 到 1 被等分成十段，点 P 在 0 右边第 2 个刻度处。","question_zh":"点 P 表示哪个小数？","options":["0.2","0.0","0.1","0.3"],"correct_index":0,"explanation_zh":"每一小段是 0.1。从 0 起数 2 小段，得到 0.2。"},
  {"id":843,"year":2,"topic":"分数、小数与百分比","scenario_zh":"从 0 到 1 被等分成十段，点 P 在 0 右边第 5 个刻度处。","question_zh":"点 P 表示哪个小数？","options":["0.3","0.5","0.4","0.6"],"correct_index":1,"explanation_zh":"每一小段是 0.1。从 0 起数 5 小段，得到 0.5。"},
  {"id":844,"year":2,"topic":"分数、小数与百分比","scenario_zh":"从 0 到 1 被等分成十段，点 P 在 0 右边第 4 个刻度处。","question_zh":"点 P 表示哪个小数？","options":["0.2","0.3","0.4","0.5"],"correct_index":2,"explanation_zh":"每一小段是 0.1。从 0 起数 4 小段，得到 0.4。"},
  {"id":845,"year":2,"topic":"分数、小数与百分比","scenario_zh":"从 0 到 1 被等分成十段，点 P 在 0 右边第 8 个刻度处。","question_zh":"点 P 表示哪个小数？","options":["0.6","0.7","0.9","0.8"],"correct_index":3,"explanation_zh":"每一小段是 0.1。从 0 起数 8 小段，得到 0.8。"},
  {"id":846,"year":2,"topic":"理财与RM货币","scenario_zh":"曲奇义卖：芝麻饼 RM6，燕麦饼 RM11，椰丝饼 RM8。","question_zh":"三种商品各买一件，一共要付多少钱？","options":["RM25","RM14","RM26","RM24"],"correct_index":0,"explanation_zh":"三个价格相加：RM6＋RM11＋RM8＝RM25。"},
  {"id":847,"year":2,"topic":"理财与RM货币","scenario_zh":"运动用品店：跳绳 RM12，软球 RM15，手环 RM7。","question_zh":"三种商品各买一件，一共要付多少钱？","options":["RM19","RM34","RM35","RM33"],"correct_index":1,"explanation_zh":"三个价格相加：RM12＋RM15＋RM7＝RM34。"},
  {"id":848,"year":2,"topic":"理财与RM货币","scenario_zh":"园艺小摊：种子 RM8，花盆 RM9，手套 RM6。","question_zh":"三种商品各买一件，一共要付多少钱？","options":["RM14","RM24","RM23","RM22"],"correct_index":2,"explanation_zh":"三个价格相加：RM8＋RM9＋RM6＝RM23。"},
  {"id":849,"year":2,"topic":"理财与RM货币","scenario_zh":"校园书亭：方格本 RM4，字帖 RM8，绘本 RM16。","question_zh":"三种商品各买一件，一共要付多少钱？","options":["RM20","RM29","RM27","RM28"],"correct_index":3,"explanation_zh":"三个价格相加：RM4＋RM8＋RM16＝RM28。"},
  {"id":850,"year":2,"topic":"理财与RM货币","scenario_zh":"收银条显示付款 RM50，商品总价 RM37。","question_zh":"收银员应该找回多少钱？","options":["RM13","RM12","RM14","RM15"],"correct_index":0,"explanation_zh":"找回的钱＝付的钱－总价：RM50－RM37＝RM13。"},
  {"id":851,"year":2,"topic":"理财与RM货币","scenario_zh":"收银条显示付款 RM20，商品总价 RM13。","question_zh":"收银员应该找回多少钱？","options":["RM6","RM7","RM8","RM9"],"correct_index":1,"explanation_zh":"找回的钱＝付的钱－总价：RM20－RM13＝RM7。"},
  {"id":852,"year":2,"topic":"理财与RM货币","scenario_zh":"收银条显示付款 RM50，商品总价 RM28。","question_zh":"收银员应该找回多少钱？","options":["RM21","RM23","RM22","RM24"],"correct_index":2,"explanation_zh":"找回的钱＝付的钱－总价：RM50－RM28＝RM22。"},
  {"id":853,"year":2,"topic":"理财与RM货币","scenario_zh":"收银条显示付款 RM100，商品总价 RM46。","question_zh":"收银员应该找回多少钱？","options":["RM53","RM55","RM56","RM54"],"correct_index":3,"explanation_zh":"找回的钱＝付的钱－总价：RM100－RM46＝RM54。"},
  {"id":854,"year":2,"topic":"理财与RM货币","scenario_zh":"钱袋里有 2 张 RM10、3 张 RM5、4 张 RM1。","question_zh":"图中的教学钞票合计多少钱？","options":["RM39","RM38","RM40","RM41"],"correct_index":0,"explanation_zh":"2 × RM10＋3 × RM5＋4 × RM1＝RM39。"},
  {"id":855,"year":2,"topic":"理财与RM货币","scenario_zh":"钱袋里有 1 张 RM10、2 张 RM5、5 张 RM1。","question_zh":"图中的教学钞票合计多少钱？","options":["RM24","RM25","RM26","RM27"],"correct_index":1,"explanation_zh":"1 × RM10＋2 × RM5＋5 × RM1＝RM25。"},
  {"id":856,"year":2,"topic":"理财与RM货币","scenario_zh":"钱袋里有 3 张 RM10、2 张 RM5、1 张 RM1。","question_zh":"图中的教学钞票合计多少钱？","options":["RM40","RM42","RM41","RM43"],"correct_index":2,"explanation_zh":"3 × RM10＋2 × RM5＋1 × RM1＝RM41。"},
  {"id":857,"year":2,"topic":"理财与RM货币","scenario_zh":"教学硬币上写着 MALAYSIA 和 50 SEN。","question_zh":"图中是马来西亚哪一种面值的硬币？","options":["20 仙","10 仙","RM50","50 仙"],"correct_index":3,"explanation_zh":"硬币标的是 50 SEN，也就是 50 仙，不是 RM50。"},
  {"id":858,"year":2,"topic":"时间与时刻","scenario_zh":"开始时是 8 时 10 分，结束时是 8 时 35 分。两者都在同一时段。","question_zh":"哪一项依序写出开始和结束的时间？","options":["8:10、8:35","8:35、8:10","9:10、9:35","8:15、8:35"],"correct_index":0,"explanation_zh":"左边钟面是 8:10，右边钟面是 8:35。短针表示小时，长针表示分钟。"},
  {"id":859,"year":2,"topic":"时间与时刻","scenario_zh":"开始时是 10 时 20 分，结束时是 10 时 40 分。两者都在同一时段。","question_zh":"哪一项依序写出开始和结束的时间？","options":["10:40、10:20","10:20、10:40","11:20、11:40","10:25、10:40"],"correct_index":1,"explanation_zh":"左边钟面是 10:20，右边钟面是 10:40。短针表示小时，长针表示分钟。"},
  {"id":860,"year":2,"topic":"时间与时刻","scenario_zh":"开始时是 3 时 5 分，结束时是 3 时 35 分。两者都在同一时段。","question_zh":"哪一项依序写出开始和结束的时间？","options":["3:35、3:05","4:05、4:35","3:05、3:35","3:10、3:35"],"correct_index":2,"explanation_zh":"左边钟面是 3:05，右边钟面是 3:35。短针表示小时，长针表示分钟。"},
  {"id":861,"year":2,"topic":"时间与时刻","scenario_zh":"开始时是 2 时 15 分，结束时是 2 时 50 分。两者都在同一时段。","question_zh":"哪一项依序写出开始和结束的时间？","options":["2:50、2:15","3:15、3:50","2:20、2:50","2:15、2:50"],"correct_index":3,"explanation_zh":"左边钟面是 2:15，右边钟面是 2:50。短针表示小时，长针表示分钟。"},
  {"id":862,"year":2,"topic":"时间与时刻","scenario_zh":"开始钟面显示短针在 9 和 10 之间，长针对应 45 分。","question_zh":"活动开始的时间是什么？","options":["9:45","9:40","9:55","9:30"],"correct_index":0,"explanation_zh":"短针走过 9，还未到 10；长针对应 45 分，所以是 9:45。"},
  {"id":863,"year":2,"topic":"时间与时刻","scenario_zh":"开始钟面显示短针在 10 和 11 之间，长针对应 55 分。","question_zh":"活动开始的时间是什么？","options":["10:50","10:55","11:05","10:40"],"correct_index":1,"explanation_zh":"短针走过 10，还未到 11；长针对应 55 分，所以是 10:55。"},
  {"id":864,"year":2,"topic":"时间与时刻","scenario_zh":"开始钟面显示短针在 2 和 3 之间，长针对应 50 分。","question_zh":"活动开始的时间是什么？","options":["2:45","3:00","2:50","2:35"],"correct_index":2,"explanation_zh":"短针走过 2，还未到 3；长针对应 50 分，所以是 2:50。"},
  {"id":865,"year":2,"topic":"时间与时刻","scenario_zh":"开始钟面显示短针在 3 和 4 之间，长针对应 40 分。","question_zh":"活动开始的时间是什么？","options":["3:35","3:50","3:25","3:40"],"correct_index":3,"explanation_zh":"短针走过 3，还未到 4；长针对应 40 分，所以是 3:40。"},
  {"id":866,"year":2,"topic":"时间与时刻","scenario_zh":"体育体验日安排：跳远在 8:15 开始，接力在 8:35 开始，投球在 9:10 开始。","question_zh":"「接力」在几点几分开始？","options":["8:35","8:15","9:10","8:00"],"correct_index":0,"explanation_zh":"找到活动表中「接力」那一行，对应时间是 8:35。"},
  {"id":867,"year":2,"topic":"时间与时刻","scenario_zh":"科学体验站安排：称量在 9:20 开始，观察在 9:40 开始，记录在 10:05 开始。","question_zh":"「记录」在几点几分开始？","options":["9:20","10:05","9:40","10:00"],"correct_index":1,"explanation_zh":"找到活动表中「记录」那一行，对应时间是 10:05。"},
  {"id":868,"year":2,"topic":"时间与时刻","scenario_zh":"户外创作会安排：采样在 10:10 开始，绘画在 10:30 开始，分享在 11:10 开始。","question_zh":"「采样」在几点几分开始？","options":["10:30","11:10","10:10","10:00"],"correct_index":2,"explanation_zh":"找到活动表中「采样」那一行，对应时间是 10:10。"},
  {"id":869,"year":2,"topic":"时间与时刻","scenario_zh":"茶点准备日安排：分杯在 2:20 开始，倒水在 2:50 开始，收桌在 3:15 开始。","question_zh":"「倒水」在几点几分开始？","options":["2:20","3:15","2:00","2:50"],"correct_index":3,"explanation_zh":"找到活动表中「倒水」那一行，对应时间是 2:50。"},
  {"id":870,"year":2,"topic":"度量衡","scenario_zh":"手工纸带的左端对齐 0 cm，右端对齐 11 cm。","question_zh":"图中物品实际长多少厘米？","options":["11 cm","9 cm","10 cm","12 cm"],"correct_index":0,"explanation_zh":"左端对齐 0 cm，因此读右端的刻度 11 cm。"},
  {"id":871,"year":2,"topic":"度量衡","scenario_zh":"小木片的左端对齐 0 cm，右端对齐 13 cm。","question_zh":"图中物品实际长多少厘米？","options":["11 cm","13 cm","12 cm","14 cm"],"correct_index":1,"explanation_zh":"左端对齐 0 cm，因此读右端的刻度 13 cm。"},
  {"id":872,"year":2,"topic":"度量衡","scenario_zh":"丝带样本的左端对齐 0 cm，右端对齐 12 cm。","question_zh":"图中物品实际长多少厘米？","options":["10 cm","11 cm","12 cm","13 cm"],"correct_index":2,"explanation_zh":"左端对齐 0 cm，因此读右端的刻度 12 cm。"},
  {"id":873,"year":2,"topic":"度量衡","scenario_zh":"纸板长条的左端对齐 0 cm，右端对齐 15 cm。","question_zh":"图中物品实际长多少厘米？","options":["13 cm","14 cm","16 cm","15 cm"],"correct_index":3,"explanation_zh":"左端对齐 0 cm，因此读右端的刻度 15 cm。"},
  {"id":874,"year":2,"topic":"度量衡","scenario_zh":"倒水前量杯有 450 mL，倒完后剩 200 mL，相邻标出的数字刻度相差 100 mL。","question_zh":"读一读右边量杯：倒完后，量杯里还有多少水？","options":["200 mL","150 mL","250 mL","300 mL"],"correct_index":0,"explanation_zh":"看右边量杯的液面，读到 200 mL。"},
  {"id":875,"year":2,"topic":"度量衡","scenario_zh":"倒水前量杯有 300 mL，倒完后剩 100 mL，相邻标出的数字刻度相差 100 mL。","question_zh":"读一读右边量杯：倒完后，量杯里还有多少水？","options":["50 mL","100 mL","150 mL","200 mL"],"correct_index":1,"explanation_zh":"看右边量杯的液面，读到 100 mL。"},
  {"id":876,"year":2,"topic":"度量衡","scenario_zh":"倒水前量杯有 500 mL，倒完后剩 250 mL，相邻标出的数字刻度相差 100 mL。","question_zh":"读一读右边量杯：倒完后，量杯里还有多少水？","options":["200 mL","300 mL","250 mL","350 mL"],"correct_index":2,"explanation_zh":"看右边量杯的液面，读到 250 mL。"},
  {"id":877,"year":2,"topic":"度量衡","scenario_zh":"倒水前量杯有 400 mL，倒完后剩 150 mL，相邻标出的数字刻度相差 100 mL。","question_zh":"读一读右边量杯：倒完后，量杯里还有多少水？","options":["100 mL","200 mL","250 mL","150 mL"],"correct_index":3,"explanation_zh":"看右边量杯的液面，读到 150 mL。"},
  {"id":878,"year":2,"topic":"度量衡","scenario_zh":"秤的读数：西瓜 4 kg；菠萝 2 kg。","question_zh":"读取「菠萝」的秤。它有多重？","options":["2 kg","4 kg","2 g","3 kg"],"correct_index":0,"explanation_zh":"「菠萝」的读数是 2 kg；kg 表示千克。"},
  {"id":879,"year":2,"topic":"度量衡","scenario_zh":"秤的读数：甲袋 7 kg；乙袋 3 kg。","question_zh":"读取「乙袋」的秤。它有多重？","options":["7 kg","3 kg","3 g","4 kg"],"correct_index":1,"explanation_zh":"「乙袋」的读数是 3 kg；kg 表示千克。"},
  {"id":880,"year":2,"topic":"度量衡","scenario_zh":"秤的读数：甲箱 9 kg；乙箱 5 kg。","question_zh":"读取「乙箱」的秤。它有多重？","options":["9 kg","5 g","5 kg","6 kg"],"correct_index":2,"explanation_zh":"「乙箱」的读数是 5 kg；kg 表示千克。"},
  {"id":881,"year":2,"topic":"度量衡","scenario_zh":"甲是一袋豆子，重 2 kg。乙是三袋同样重的豆子。","question_zh":"不用算出确切读数，估计乙的总质量。","options":["小于 2 kg","等于 2 kg","没有质量","大于 2 kg"],"correct_index":3,"explanation_zh":"乙有三袋，每袋与甲同样重，因此乙比 2 kg 重。"},
  {"id":882,"year":2,"topic":"形状与空间","scenario_zh":"剪纸拼图中：甲是三角形、乙是圆形、丙是长方形、丁是正方形。","question_zh":"哪个图形有这样的特点：没有直边，也没有顶点？","options":["乙","甲","丙","丁"],"correct_index":0,"explanation_zh":"乙是圆形，它没有直边，也没有顶点。"},
  {"id":883,"year":2,"topic":"形状与空间","scenario_zh":"班级美术展中：甲是正方形、乙是圆形、丙是三角形、丁是长方形。","question_zh":"哪个图形有这样的特点：三条直边和三个顶点？","options":["甲","丙","乙","丁"],"correct_index":1,"explanation_zh":"丙是三角形，它有三条直边和三个顶点。"},
  {"id":884,"year":2,"topic":"形状与空间","scenario_zh":"游园导览符号中：甲是长方形、乙是正方形、丙是圆形、丁是三角形。","question_zh":"哪个图形有这样的特点：四个直角，两条长边一样长、两条短边也一样长？","options":["乙","丙","甲","丁"],"correct_index":2,"explanation_zh":"甲是长方形，它有四个直角，两条长边一样长、两条短边也一样长。"},
  {"id":885,"year":2,"topic":"形状与空间","scenario_zh":"积木印花中：甲是圆形、乙是三角形、丙是正方形、丁是长方形。","question_zh":"哪个图形有这样的特点：四个直角，两条长边一样长、两条短边也一样长？","options":["甲","乙","丙","丁"],"correct_index":3,"explanation_zh":"丁是长方形，它有四个直角，两条长边一样长、两条短边也一样长。"},
  {"id":886,"year":2,"topic":"形状与空间","scenario_zh":"图中是圆柱体，用橙色标出它的一个平面。","question_zh":"把橙色面印在纸上，会印出哪个平面图形？","options":["圆形","三角形","正方形","长方形"],"correct_index":0,"explanation_zh":"圆柱体的标记面是圆形。印出来的边界就是圆形。"},
  {"id":887,"year":2,"topic":"形状与空间","scenario_zh":"图中是正方形底的棱锥，用橙色标出它的一个平面。","question_zh":"把橙色面印在纸上，会印出哪个平面图形？","options":["三角形","正方形","长方形","圆形"],"correct_index":1,"explanation_zh":"正方形底的棱锥的标记面是正方形。印出来的边界就是正方形。"},
  {"id":888,"year":2,"topic":"形状与空间","scenario_zh":"图中是一个正方体，橙色标出它上方的一个正方形面。旁边是一张纸。","question_zh":"用这个正方体描出一个正方形，应该怎样做？","options":["只在纸上描一个角","只沿一条边画一笔","把橙色面贴在纸上，沿边描一圈","在纸上随手画一个圆"],"correct_index":2,"explanation_zh":"把正方形面平放在纸上，沿四条边描一圈，就能描出正方形。"},
  {"id":889,"year":2,"topic":"形状与空间","scenario_zh":"中间一排四个正方形。第一个正上方与第二个正下方各接一个。图中标星的是最上方的正方形。","question_zh":"标星这一面是什么形状？","options":["圆形","三角形","五边形","正方形"],"correct_index":3,"explanation_zh":"标星面有四条等长的边和四个直角。"},
  {"id":890,"year":2,"topic":"形状与空间","scenario_zh":"中间一排四个正方形。第三个正上方与正下方各接一个。标星的是最下方的正方形。","question_zh":"折好后，立体图形共有几个面？","options":["6","4","5","8"],"correct_index":0,"explanation_zh":"平铺的六个正方形，每个折成一个面，一共六个面。"},
  {"id":891,"year":2,"topic":"形状与空间","scenario_zh":"竖列四个正方形，第二个左右各接一个。标星的正方形在竖列顶端。","question_zh":"沿着边折好纸样，会形成哪种立体图形？","options":["圆柱体","正方体","圆锥体","正方形底的棱锥"],"correct_index":1,"explanation_zh":"这是六个相同正方形组成的正方体展开图。折好后得到正方体。"},
  {"id":892,"year":2,"topic":"数据处理","scenario_zh":"环保站分类的条形统计图：水瓶 6 件，铁罐 12 件，纸筒 8 件。","question_zh":"铁罐比纸筒多几件？","options":["2 件","6 件","4 件","8 件"],"correct_index":2,"explanation_zh":"读出两根直条的高度，12－8＝4 件。"},
  {"id":893,"year":2,"topic":"数据处理","scenario_zh":"庭园种植记录的条形统计图：香草 8 盆，豆苗 14 盆，小花 6 盆。","question_zh":"豆苗比小花多几盆？","options":["6 盆","10 盆","12 盆","8 盆"],"correct_index":3,"explanation_zh":"读出两根直条的高度，14－6＝8 盆。"},
  {"id":894,"year":2,"topic":"数据处理","scenario_zh":"生日贺卡图案的条形统计图：小树 8 张，小船 10 张，风筝 6 张。","question_zh":"小船比风筝多几张？","options":["4 张","2 张","6 张","8 张"],"correct_index":0,"explanation_zh":"读出两根直条的高度，10－6＝4 张。"},
  {"id":895,"year":2,"topic":"数据处理","scenario_zh":"动物角贴纸的条形统计图：兔子 6 张，小鱼 14 张，小鸟 10 张。","question_zh":"小鱼比小鸟多几张？","options":["2 张","4 张","6 张","8 张"],"correct_index":1,"explanation_zh":"读出两根直条的高度，14－10＝4 张。"},
  {"id":896,"year":2,"topic":"数据处理","scenario_zh":"手作坊人数的条形统计图：串珠 3 项，捏陶 6 项，折纸 4 项。","question_zh":"把三个类别的数量合起来，一共有多少项？","options":["9","10","13","14"],"correct_index":2,"explanation_zh":"三个类别相加：3＋6＋4＝13 项。"},
  {"id":897,"year":2,"topic":"数据处理","scenario_zh":"晨读借书记录的条形统计图：故事 5 项，科学 4 项，图画 6 项。","question_zh":"把三个类别的数量合起来，一共有多少项？","options":["9","10","16","15"],"correct_index":3,"explanation_zh":"三个类别相加：5＋4＋6＝15 项。"},
  {"id":898,"year":2,"topic":"数据处理","scenario_zh":"果汁口味调查的条形统计图：橙汁 2 项，西瓜汁 7 项，葡萄汁 4 项。","question_zh":"把三个类别的数量合起来，一共有多少项？","options":["13","9","11","14"],"correct_index":0,"explanation_zh":"三个类别相加：2＋7＋4＝13 项。"},
  {"id":899,"year":2,"topic":"数据处理","scenario_zh":"周末借用展板的条形统计图：图工组 7 项，语言组 5 项，科学组 9 项。","question_zh":"按数量从多到少排，第二项是哪一组？","options":["语言组","图工组","科学组","三组一样多"],"correct_index":1,"explanation_zh":"9＞7＞5，所以第二项是图工组。"},
  {"id":900,"year":2,"topic":"数据处理","scenario_zh":"旧衣回收的条形统计图：一班 9 项，二班 7 项，三班 10 项。","question_zh":"按数量从多到少排，第二项是哪一组？","options":["二班","三班","一班","三组一样多"],"correct_index":2,"explanation_zh":"10＞9＞7，所以第二项是一班。"},
  {"id":901,"year":2,"topic":"数据处理","scenario_zh":"公园活动计数的条形统计图：滑梯区 8 项，球场区 9 项，骑车区 6 项。","question_zh":"按数量从多到少排，第二项是哪一组？","options":["球场区","骑车区","三组一样多","滑梯区"],"correct_index":3,"explanation_zh":"9＞8＞6，所以第二项是滑梯区。"},
  {"id":902,"year":2,"topic":"整数与基本运算","scenario_zh":"仓库早上有 385 个空罐，午后又送来 247 个。","question_zh":"仓库现在有多少个空罐？","options":["632","622","642","732"],"correct_index":0,"explanation_zh":"385＋247＝632，所以一共有 632 个。"},
  {"id":903,"year":2,"topic":"整数与基本运算","scenario_zh":"美术课把 70 张贴纸平均分给 10 位学生。","question_zh":"每位学生分到几张贴纸？","options":["6","7","8","10"],"correct_index":1,"explanation_zh":"把 70 平均分作 10 份：70 ÷ 10＝7。"},
  {"id":904,"year":2,"topic":"整数与基本运算","scenario_zh":"一箱有 36 个柑。小朋友把柑平均装进 6 个袋子。","question_zh":"每个袋子装几个柑？","options":["5","7","6","8"],"correct_index":2,"explanation_zh":"把 36 平均分成 6 份：36 ÷ 6＝6。"},
  {"id":905,"year":2,"topic":"整数与基本运算","scenario_zh":"小宇的登记号码是 407。","question_zh":"号码里的 4 表示多少？","options":["4","40","407","400"],"correct_index":3,"explanation_zh":"4 在百位，表示 4 个百，也就是 400。"},
  {"id":906,"year":2,"topic":"分数、小数与百分比","scenario_zh":"两位同学记录了 0.2 和 0.5。","question_zh":"哪个小数比较大？","options":["0.5","0.2","两个一样大","无法比较"],"correct_index":0,"explanation_zh":"十分位的 5 比 2 大，因此 0.5 比 0.2 大。"},
  {"id":907,"year":2,"topic":"分数、小数与百分比","scenario_zh":"小安和弟弟各有一张大小相同的纸。小安用了 1/4，弟弟用了 3/4。","question_zh":"谁用的纸较多？","options":["小安","弟弟","一样多","无法判断"],"correct_index":1,"explanation_zh":"两张纸同样大；3/4 比 1/4 大，因此弟弟用得较多。"},
  {"id":908,"year":2,"topic":"分数、小数与百分比","scenario_zh":"一本小册子的第一份奖券写着 7/10。","question_zh":"把 7/10 写成小数，是多少？","options":["0.1","0.3","0.7","0.9"],"correct_index":2,"explanation_zh":"7/10 是 7 个十分之一；写成小数就是 0.7。"},
  {"id":909,"year":2,"topic":"理财与RM货币","scenario_zh":"两本同价的故事书合计 RM18。","question_zh":"每本故事书多少钱？","options":["RM6","RM8","RM10","RM9"],"correct_index":3,"explanation_zh":"两本一样贵，把 RM18 平均分成两份，每份 RM9。"},
  {"id":910,"year":2,"topic":"理财与RM货币","scenario_zh":"阿宁每天存 RM4，他已经连续存了 7 天。","question_zh":"这 7 天他一共存了多少钱？","options":["RM28","RM11","RM21","RM32"],"correct_index":0,"explanation_zh":"每天存 RM4，存了 7 天，4 × 7＝28。"},
  {"id":911,"year":2,"topic":"理财与RM货币","scenario_zh":"小琪有 RM45。她买了售价 RM19 的笔袋和售价 RM16 的彩笔。","question_zh":"她还剩多少钱？","options":["RM16","RM10","RM19","RM26"],"correct_index":1,"explanation_zh":"先减 RM19，再减 RM16：RM45－RM19－RM16＝RM10。"},
  {"id":912,"year":2,"topic":"时间与时刻","scenario_zh":"音乐社做了一张报到时间表。姐姐是上午七点二十分报到。","question_zh":"时间表上应记作哪个时间？","options":["7:02","7:12","7:20","8:20"],"correct_index":2,"explanation_zh":"小时是 7，分钟是 20，写作 7:20。"},
  {"id":913,"year":2,"topic":"时间与时刻","scenario_zh":"班上的计时器记录了完整的一天。","question_zh":"一天有多少小时？","options":["12 小时","48 小时","60 小时","24 小时"],"correct_index":3,"explanation_zh":"一天等于 24 小时。"},
  {"id":914,"year":2,"topic":"时间与时刻","scenario_zh":"绘画课长度为 1 小时。","question_zh":"1 小时等于多少分钟？","options":["60 分钟","15 分钟","30 分钟","90 分钟"],"correct_index":0,"explanation_zh":"钟表的长针转一整圈是 60 分钟，也就是 1 小时。"},
  {"id":915,"year":2,"topic":"度量衡","scenario_zh":"教室门大约有两米高。","question_zh":"把这个高度用符号表示，哪项正确？","options":["2 cm","2 m","2 kg","2 mL"],"correct_index":1,"explanation_zh":"米的单位符号是 m，用来表示长度。"},
  {"id":916,"year":2,"topic":"度量衡","scenario_zh":"小水杯的容积是 250 毫升。","question_zh":"怎样用符号正确写出这个容积？","options":["250 cm","250 g","250 mL","250 m"],"correct_index":2,"explanation_zh":"mL 是毫升的单位符号，用来表示液体容积。"},
  {"id":917,"year":2,"topic":"度量衡","scenario_zh":"一袋米重 4 千克。另一袋看起来同样大，但还没称重。","question_zh":"想知道第二袋实际有多重，应该用什么？","options":["软尺","量杯","钟表","秤"],"correct_index":3,"explanation_zh":"用秤称量物品的质量，再读出数值。"},
  {"id":918,"year":2,"topic":"形状与空间","scenario_zh":"老师拿出一个盒子。它有六个大小相同的正方形面。","question_zh":"这个盒子最符合哪个立体图形？","options":["正方体","圆柱体","圆锥体","球体"],"correct_index":0,"explanation_zh":"正方体有六个大小相同的正方形面。"},
  {"id":919,"year":2,"topic":"形状与空间","scenario_zh":"阿兰画了轮廓线封闭的四边形。四条边都一样长，四个角都是直角。","question_zh":"她画的是什么形状？","options":["等边三角形","正方形","圆形","五边形"],"correct_index":1,"explanation_zh":"四条边等长，且四个角都是直角，符合正方形。"},
  {"id":920,"year":2,"topic":"数据处理","scenario_zh":"同学们要记录大家最喜欢的运动。","question_zh":"以下哪一项适合用作运动的类别？","options":["上课时间","同学的身高","羽毛球","每人带了多少钱"],"correct_index":2,"explanation_zh":"羽毛球是一种运动，可以与其他运动分开记录。"},
  {"id":921,"year":2,"topic":"数据处理","scenario_zh":"老师想统计雨天时有多少同学带了雨伞、穿了雨衣，或两样都没带。","question_zh":"以下哪一种做法最能避免把同一位同学登记两次？","options":["什么都不记","带伞和穿雨衣都在全班人数上再加一人","只记第一个进门的人","为每人登记一次，可选两样都有"],"correct_index":3,"explanation_zh":"设独立的选项：只带伞、只穿雨衣、两样都有、两样都没有。每人只选一类。"},
  {"id":922,"topic":"10,000以内的整数","year":3,"scenario_zh":"环保站记录牌：千位是 6，百位是 0，十位是 7，个位是 3。","question_zh":"十位上的数字代表多少？","options":["7","700","70","7,000"],"correct_index":2,"explanation_zh":"6,073 的十位是 7，它表示 7 × 10 = 70。"},
  {"id":923,"topic":"10,000以内的整数","year":3,"scenario_zh":"观鸟区编号：千位是 4，百位是 8，十位是 0，个位是 6。","question_zh":"百位上的数字代表多少？","options":["80","800","8,000","8"],"correct_index":1,"explanation_zh":"4,806 的百位是 8，它表示 8 × 100 = 800。"},
  {"id":924,"topic":"10,000以内的整数","year":3,"scenario_zh":"试车的里程牌按先后写着 9,600、9,500、9,400、9,300。","question_zh":"按这个顺序，每次怎样数？","options":["往下数 10","往下数 100","往下数 1,000","往上数 100"],"correct_index":1,"explanation_zh":"每个数都比前一个数少 100，所以是一百一百地往下数。"},
  {"id":925,"topic":"10,000以内的整数","year":3,"scenario_zh":"里程牌数轴上，从左到右五个等距刻度依次为3,500、3,550、？、3,650、3,700，箭头指向问号。","question_zh":"箭头指向哪个整数？","options":["3,700","3,600","3,650","3,550"],"correct_index":1,"explanation_zh":"相邻刻度相差 50。按相同间隔往右数，问号是 3,600。"},
  {"id":926,"topic":"坐标","year":3,"scenario_zh":"以左下角为原点。书屋在右 2 格、上 3 格处；车站在右 1 格、上 1 格处；花圃在右 4 格、上 2 格处。","question_zh":"从原点往右几格，再往上几格可以到书屋？","options":["右 1 格，上 2 格","右 2 格，上 3 格","右 4 格，上 3 格","右 3 格，上 2 格"],"correct_index":1,"explanation_zh":"先看横轴，再看竖轴。书屋在右 2 格、上 3 格处。"},
  {"id":927,"topic":"10,000以内的整数","year":3,"scenario_zh":"游园人数数轴上，从左到右五个等距刻度依次为6,920、？、6,940、6,950、6,960，箭头指向问号。","question_zh":"箭头指向哪个整数？","options":["6,950","6,920","6,930","6,940"],"correct_index":2,"explanation_zh":"相邻刻度相差 10。按相同间隔往右数，问号是 6,930。"},
  {"id":928,"topic":"10,000以内的整数","year":3,"scenario_zh":"转盘数字卡上有四个数字：0、6、2、9。每张卡必须用一次。","question_zh":"用这四张卡排出的最小四位数是什么？","options":["2,096","9,206","2,069","2,609"],"correct_index":2,"explanation_zh":"千位不能是 0。依照题目要求，排列成 2,069。"},
  {"id":929,"topic":"10,000以内的整数","year":3,"scenario_zh":"邮票数字卡上有四个数字：6、1、4、8。每张卡必须用一次。","question_zh":"用这四张卡排出的最大四位数是什么？","options":["8,614","6,841","8,461","8,641"],"correct_index":3,"explanation_zh":"千位不能是 0。依照题目要求，排列成 8,641。"},
  {"id":930,"topic":"10,000以内的整数","year":3,"scenario_zh":"甲区：6,028；乙区：6,280；丙区：6,082。","question_zh":"三个区中，最少的数量是多少？","options":["6,037","6,280","6,028","6,082"],"correct_index":2,"explanation_zh":"从千位向右逐位比较，最低的是 6,028。"},
  {"id":931,"topic":"10,000以内的整数","year":3,"scenario_zh":"甲区：9,059；乙区：9,509；丙区：9,590。","question_zh":"三个区中，最多的数量是多少？","options":["9,590","9,599","9,059","9,509"],"correct_index":0,"explanation_zh":"从千位向右逐位比较，最高的是 9,590。"},
  {"id":932,"topic":"基本运算","year":3,"scenario_zh":"挂钩排成 4 行，每行 7 个。","question_zh":"一共有多少个挂钩？","options":["32 个","28 个","11 个","21 个"],"correct_index":1,"explanation_zh":"4 × 7 = 28。"},
  {"id":933,"topic":"基本运算","year":3,"scenario_zh":"幼苗排成 5 行，每行 8 株。","question_zh":"一共有多少株幼苗？","options":["40 株","32 株","13 株","45 株"],"correct_index":0,"explanation_zh":"5 × 8 = 40。"},
  {"id":934,"topic":"基本运算","year":3,"scenario_zh":"三角旗排成 3 行，每行 9 面。","question_zh":"一共有多少面三角旗？","options":["30 面","18 面","27 面","12 面"],"correct_index":2,"explanation_zh":"3 × 9 = 27。"},
  {"id":935,"topic":"基本运算","year":3,"scenario_zh":"原有 345 份校报；甲班领走 128 份校报；乙班领走 76 份校报。","question_zh":"还剩多少份校报？","options":["141","217","293","269"],"correct_index":0,"explanation_zh":"345 − 128 − 76 = 141。"},
  {"id":936,"topic":"基本运算","year":3,"scenario_zh":"原有 249 块路标；先增加 173 块路标；再增加 96 块路标。","question_zh":"现在共有多少块路标？","options":["422","326","345","518"],"correct_index":3,"explanation_zh":"249 + 173 + 96 = 518。"},
  {"id":937,"topic":"基本运算","year":3,"scenario_zh":"原有 412 本书；先增加 96 本书；再增加 125 本书。","question_zh":"现在共有多少本书？","options":["537","633","508","383"],"correct_index":1,"explanation_zh":"412 + 96 + 125 = 633。"},
  {"id":938,"topic":"基本运算","year":3,"scenario_zh":"有 144 枚徽章，平均分给 8 个小队。","question_zh":"每队分得多少枚徽章？","options":["18","19","21","17"],"correct_index":0,"explanation_zh":"144 ÷ 8 = 18。"},
  {"id":939,"topic":"基本运算","year":3,"scenario_zh":"有 162 本书，每盒装 9 本书，全部装完。","question_zh":"共需要多少个盒子？","options":["19","21","18","17"],"correct_index":2,"explanation_zh":"162 ÷ 9 = 18。"},
  {"id":940,"topic":"基本运算","year":3,"scenario_zh":"第一辆货车载 18 筐果子，第二辆载 6 筐。","question_zh":"第一辆载的果子是第二辆的多少倍？","options":["6","4","3","2"],"correct_index":2,"explanation_zh":"18 ÷ 6 = 3。"},
  {"id":941,"topic":"基本运算","year":3,"scenario_zh":"有 175 张票，每盒装 7 张票，全部装完。","question_zh":"共需要多少个盒子？","options":["25","24","28","26"],"correct_index":0,"explanation_zh":"175 ÷ 7 = 25。"},
  {"id":942,"topic":"分数、小数与百分比","year":3,"scenario_zh":"两条同样长的条带。上条等分为 8 格，涂绿 4 格；下条等分为 2 格，涂绿 1 格。","question_zh":"上面的 4/8 和下面哪个分数相等？","options":["3/8","2/3","1/2","1/4"],"correct_index":2,"explanation_zh":"两条带涂绿的长度相同，都是全长的一半，所以 4/8 = 1/2。"},
  {"id":943,"topic":"分数、小数与百分比","year":3,"scenario_zh":"长条分成 10 个一样大的格子，6 格是绿色。","question_zh":"把图中的绿色部分写成最简分数。","options":["2/5","6/10","3/10","3/5"],"correct_index":3,"explanation_zh":"绿色部分占 6/10。分子和分母同时除以 2，得到最简分数 3/5。"},
  {"id":944,"topic":"分数、小数与百分比","year":3,"scenario_zh":"两个等大的长条，各分成 5 格。第一条 5 格都是绿色，第二条有 2 格绿色。","question_zh":"两条的绿色合起来，用带分数表示是多少？","options":["1 又 2/5","1 又 3/5","2 又 1/5","2 又 2/5"],"correct_index":0,"explanation_zh":"第一个长条表示 1，第二个绿色部分是 2/5，合起来是 1 又 2/5。"},
  {"id":945,"topic":"分数、小数与百分比","year":3,"scenario_zh":"百格板中有 46 个绿色方格，其余没有涂色。","question_zh":"用小数表示图中的绿色部分。","options":["0.54","0.46","0.64","0.046"],"correct_index":1,"explanation_zh":"100 个等份中涂了 46 份，46/100 = 0.46。"},
  {"id":946,"topic":"分数、小数与百分比","year":3,"scenario_zh":"值日进度牌写着已完成 37%。","question_zh":"37% 应该怎样读？","options":["百分之七十三","百分之三十七","百分之三百七十","百分之三"],"correct_index":1,"explanation_zh":"百分号前面的数是 37，所以读作百分之三十七。"},
  {"id":947,"topic":"分数、小数与百分比","year":3,"scenario_zh":"方格图共有 100 个大小相同的方格，其中 64 格是蓝色的，其余空白。","question_zh":"空白格占百分之几？","options":["35%","36%","64%","37%"],"correct_index":1,"explanation_zh":"空白格有 100 − 64 = 36 格，占 36%。"},
  {"id":948,"topic":"分数、小数与百分比","year":3,"scenario_zh":"方格图共有 100 个大小相同的方格，其中 82 格是蓝色的，其余空白。","question_zh":"蓝色格占百分之几？","options":["18%","82%","81%","83%"],"correct_index":1,"explanation_zh":"蓝色格有 82 格，占 82%。"},
  {"id":949,"topic":"分数、小数与百分比","year":3,"scenario_zh":"果汁甲瓶标示 0.62 L，乙瓶标示 0.26 L。","question_zh":"哪个容量较大？","options":["无法比较","0.62 L","两个一样","0.26 L"],"correct_index":1,"explanation_zh":"整数部分都是 0，十分位 6 大于 2，所以 0.62 L 较大。"},
  {"id":950,"topic":"分数、小数与百分比","year":3,"scenario_zh":"甲盒彩纸用去 0.28，乙盒同样多的彩纸用去 0.37。","question_zh":"将两份用量相加，是多少？","options":["0.75","0.65","0.09","0.55"],"correct_index":1,"explanation_zh":"把小数点对齐再相加，0.28 + 0.37 = 0.65。"},
  {"id":951,"topic":"分数、小数与百分比","year":3,"scenario_zh":"甲号瓶里有 0.84 L，乙号瓶里有 0.27 L。","question_zh":"甲号瓶比乙号瓶多多少升？","options":["0.57 L","0.61 L","0.67 L","0.47 L"],"correct_index":0,"explanation_zh":"0.84 − 0.27 = 0.57 L。"},
  {"id":952,"topic":"理财与RM货币","year":3,"scenario_zh":"放大镜：RM18.50；观察本：RM7.60。","question_zh":"每样买一件，一共要付多少钱？","options":["RM26.20","RM25.10","RM26.10","RM27.10"],"correct_index":2,"explanation_zh":"RM18.50 + RM7.60 = RM26.10。"},
  {"id":953,"topic":"理财与RM货币","year":3,"scenario_zh":"阿盛带了 RM30.00。买一个布袋花 RM13.90，朋友后来再给他 RM8.50。","question_zh":"他现在有多少钱？","options":["RM24.60","RM16.10","RM21.50","RM35.40"],"correct_index":0,"explanation_zh":"先减去花掉的钱，再加上朋友给的钱：RM30.00 − RM13.90 + RM8.50 = RM24.60。"},
  {"id":954,"topic":"理财与RM货币","year":3,"scenario_zh":"跳绳：RM12.30；羽毛球：RM5.50。","question_zh":"跳绳比羽毛球贵多少钱？","options":["RM5.80","RM6.80","RM6.90","RM7.80"],"correct_index":1,"explanation_zh":"RM12.30 − RM5.50 = RM6.80。"},
  {"id":955,"topic":"理财与RM货币","year":3,"scenario_zh":"小杯：RM14.60；托盘：RM9.20。","question_zh":"小杯比托盘贵多少钱？","options":["RM6.40","RM5.40","RM4.40","RM5.50"],"correct_index":1,"explanation_zh":"RM14.60 − RM9.20 = RM5.40。"},
  {"id":956,"topic":"理财与RM货币","year":3,"scenario_zh":"果汁一杯：RM6.80；付给店员：RM10.00。","question_zh":"只买这一件，应找回多少钱？","options":["RM2.20","RM3.30","RM3.20","RM4.20"],"correct_index":2,"explanation_zh":"RM10.00 − RM6.80 = RM3.20。"},
  {"id":957,"topic":"理财与RM货币","year":3,"scenario_zh":"种植手套：RM16.90；付给店员：RM20.00。","question_zh":"只买这一件，应找回多少钱？","options":["RM3.10","RM4.10","RM2.10","RM3.20"],"correct_index":0,"explanation_zh":"RM20.00 − RM16.90 = RM3.10。"},
  {"id":958,"topic":"理财与RM货币","year":3,"scenario_zh":"每包粘土 RM4.50，买 4 包。","question_zh":"一共要付多少钱？","options":["RM18.00","RM18.10","RM17.00","RM19.00"],"correct_index":0,"explanation_zh":"RM4.50 × 4 = RM18.00。"},
  {"id":959,"topic":"理财与RM货币","year":3,"scenario_zh":"5 盒图钉总价是 RM28.70，每盒价格相同。","question_zh":"每盒图钉多少钱？","options":["RM4.74","RM6.74","RM5.84","RM5.74"],"correct_index":3,"explanation_zh":"RM28.70 ÷ 5 = RM5.74。"},
  {"id":960,"topic":"理财与RM货币","year":3,"scenario_zh":"旅行柜台的一张价签写着“泰国：฿50”，另一张写着“新加坡：S$5”。","question_zh":"哪一个是泰国的货币单位？","options":["新加坡元","马来西亚令吉","印尼盾","泰铢"],"correct_index":3,"explanation_zh":"泰国使用泰铢，常见的符号是 ฿。"},
  {"id":961,"topic":"理财与RM货币","year":3,"scenario_zh":"纸钞面值依次为RM10、RM10、RM1；硬币面值依次为50 仙、50 仙、5 仙。","question_zh":"这些纸钞和硬币一共有多少钱？","options":["RM22.55","RM21.05","RM22.15","RM22.05"],"correct_index":3,"explanation_zh":"纸钞共有 RM21，硬币共有 105 仙。合起来是 RM22.05。"},
  {"id":962,"topic":"时间与时刻","year":3,"scenario_zh":"钟面上的长针指着数字 4，短针在 9 和 10 之间。","question_zh":"钟面显示几点几分？","options":["10:20","9:20","9:25","9:35"],"correct_index":1,"explanation_zh":"短针已经过了 9，长针指向 4，表示 20 分，所以是 9 时 20 分。"},
  {"id":963,"topic":"时间与时刻","year":3,"scenario_zh":"钟面上的长针指着数字 9，短针在 2 和 3 之间。","question_zh":"钟面显示几点几分？","options":["2:00","2:45","2:50","3:45"],"correct_index":1,"explanation_zh":"短针已经过了 2，长针指向 9，表示 45 分，所以是 2 时 45 分。"},
  {"id":964,"topic":"时间与时刻","year":3,"scenario_zh":"钟面上的长针指着数字 7，短针在 11 和 12 之间。","question_zh":"钟面显示几点几分？","options":["11:50","11:35","11:40","12:35"],"correct_index":1,"explanation_zh":"短针已经过了 11，长针指向 7，表示 35 分，所以是 11 时 35 分。"},
  {"id":965,"topic":"时间与时刻","year":3,"scenario_zh":"钟面上的长针指着数字 2，短针在 6 和 7 之间。","question_zh":"钟面显示几点几分？","options":["6:15","7:10","6:10","6:25"],"correct_index":2,"explanation_zh":"短针已经过了 6，长针指向 2，表示 10 分，所以是 6 时 10 分。"},
  {"id":966,"topic":"时间与时刻","year":3,"scenario_zh":"开始时间是 09:45，结束时间是 10:20。","question_zh":"这段活动持续多少分钟？","options":["35 分钟","25 分钟","55 分钟","40 分钟"],"correct_index":0,"explanation_zh":"从 09:45 数到 10:20，相隔 35 分钟。"},
  {"id":967,"topic":"时间与时刻","year":3,"scenario_zh":"告示牌上写着电影片长 1 小时 15 分钟。","question_zh":"这部电影长多少分钟？","options":["75 分钟","70 分钟","65 分钟","85 分钟"],"correct_index":0,"explanation_zh":"1 小时等于 60 分钟，60 + 15 = 75 分钟。"},
  {"id":968,"topic":"时间与时刻","year":3,"scenario_zh":"接力活动共有 3 个回合，每回合用 15 分钟。","question_zh":"三个回合一共用多久？","options":["55 分钟","45 分钟","35 分钟","30 分钟"],"correct_index":1,"explanation_zh":"3 × 15 分钟 = 45 分钟。"},
  {"id":969,"topic":"时间与时刻","year":3,"scenario_zh":"开始时间是 08:38，经过 47 分钟结束。","question_zh":"火车什么时候抵达？","options":["09:30","09:25","09:15","09:45"],"correct_index":1,"explanation_zh":"08:38 往后推 47 分钟，是 09:25。"},
  {"id":970,"topic":"时间与时刻","year":3,"scenario_zh":"开始时间是 15:50，经过 35 分钟结束。","question_zh":"活动什么时候结束？","options":["16:15","16:25","16:45","16:30"],"correct_index":1,"explanation_zh":"15:50 往后推 35 分钟，是 16:25。"},
  {"id":971,"topic":"时间与时刻","year":3,"scenario_zh":"开放时间是 09:15，第一批游客提早 26 分钟到。","question_zh":"第一批游客什么时候到？","options":["08:54","08:49","09:09","08:39"],"correct_index":1,"explanation_zh":"09:15 往前推 26 分钟，是 08:49。"},
  {"id":972,"topic":"度量衡","year":3,"scenario_zh":"整段量到 9 cm；前面 2 cm 是空出来的，剩下的画成红线。","question_zh":"用总长减掉空出的部分，红色带子有多长？","options":["10 cm","9 cm","7 cm","6 cm"],"correct_index":2,"explanation_zh":"9 cm − 2 cm = 7 cm。"},
  {"id":973,"topic":"度量衡","year":3,"scenario_zh":"整段量到 7 cm；前面 1 cm 是空出来的，剩下的画成红线。","question_zh":"用总长减掉空出的部分，红色铅笔芯有多长？","options":["5 cm","9 cm","7 cm","6 cm"],"correct_index":3,"explanation_zh":"7 cm − 1 cm = 6 cm。"},
  {"id":974,"topic":"度量衡","year":3,"scenario_zh":"甲袋质量是 2 kg 500 g，乙袋是 1 kg 350 g。","question_zh":"两袋加起来有多重？","options":["3 kg 850 g","2 kg 850 g","3 kg 750 g","3 kg 150 g"],"correct_index":0,"explanation_zh":"2 kg + 1 kg = 3 kg，500 g + 350 g = 850 g，所以一共是 3 kg 850 g。"},
  {"id":975,"topic":"度量衡","year":3,"scenario_zh":"量杯每格 200 mL，原液面在 600 mL。","question_zh":"再倒入 200 mL，此时共有多少毫升？","options":["400 mL","600 mL","800 mL","1,000 mL"],"correct_index":2,"explanation_zh":"600 + 200 = 800 mL。"},
  {"id":976,"topic":"度量衡","year":3,"scenario_zh":"量杯每格 100 mL，原液面在 400 mL。","question_zh":"再倒入 100 mL，此时共有多少毫升？","options":["600 mL","400 mL","300 mL","500 mL"],"correct_index":3,"explanation_zh":"400 + 100 = 500 mL。"},
  {"id":977,"topic":"度量衡","year":3,"scenario_zh":"量杯每格 250 mL，原液面在 750 mL。","question_zh":"再倒入 250 mL，此时共有多少毫升？","options":["500 mL","1,000 mL","750 mL","1,250 mL"],"correct_index":1,"explanation_zh":"750 + 250 = 1,000 mL。"},
  {"id":978,"topic":"度量衡","year":3,"scenario_zh":"每袋豆子重 450 g，有三袋一样重。","question_zh":"三袋豆子一共重多少克？","options":["1,150 g","1,350 g","900 g","1,450 g"],"correct_index":1,"explanation_zh":"450 g × 3 = 1,350 g。"},
  {"id":979,"topic":"度量衡","year":3,"scenario_zh":"木条的记录是 3 米又 45 厘米。","question_zh":"用厘米表示，共是多少？","options":["345 cm","45 cm","300 cm","445 cm"],"correct_index":0,"explanation_zh":"1 米 = 100 厘米。3 米又 45 厘米 = 345 cm。"},
  {"id":980,"topic":"度量衡","year":3,"scenario_zh":"饮用水的记录是 4 升又 650 毫升。","question_zh":"用毫升表示，共是多少？","options":["650 mL","4,650 mL","4,000 mL","4,750 mL"],"correct_index":1,"explanation_zh":"1 升 = 1,000 毫升。4 升又 650 毫升 = 4,650 mL。"},
  {"id":981,"topic":"度量衡","year":3,"scenario_zh":"包裹的记录是 1 千克又 625 克。","question_zh":"用克表示，共是多少？","options":["1,000 g","625 g","1,725 g","1,625 g"],"correct_index":3,"explanation_zh":"1 千克 = 1,000 克。1 千克又 625 克 = 1,625 g。"},
  {"id":982,"topic":"坐标","year":3,"scenario_zh":"以左下角为原点。入口在右 1 格、上 1 格处；宝箱在右 4 格、上 3 格处；秋千在右 2 格、上 2 格处。","question_zh":"从入口走到宝箱，往右和往上各走几格？","options":["右 2 格，上 3 格","右 4 格，上 3 格","右 3 格，上 2 格","右 3 格，上 3 格"],"correct_index":2,"explanation_zh":"从 (1, 1) 到 (4, 3)，向右 4 − 1 = 3 格，向上 3 − 1 = 2 格。"},
  {"id":983,"topic":"坐标","year":3,"scenario_zh":"以左下角为原点。球场在右 3 格、上 2 格处；水池在右 2 格、上 3 格处；长凳在右 4 格、上 3 格处；树在右 1 格、上 1 格处。","question_zh":"从原点向右走 3 格，再向上走 2 格，会到哪里？","options":["球场","长凳","树","水池"],"correct_index":0,"explanation_zh":"先沿横轴向右数 3 格，再向上数 2 格，落点是球场。"},
  {"id":984,"topic":"坐标","year":3,"scenario_zh":"以左下角为原点。雕塑在右 1 格、上 4 格处；陶器在右 2 格、上 2 格处；地球仪在右 4 格、上 1 格处。","question_zh":"陶器在原点右边和上方各几格？","options":["右 3 格，上 2 格","右 4 格，上 1 格","右 2 格，上 2 格","右 1 格，上 4 格"],"correct_index":2,"explanation_zh":"陶器与横轴的 2、竖轴的 2 对齐。"},
  {"id":985,"topic":"形状与空间","year":3,"scenario_zh":"这个平面图形有 7 条边，边都一样长，角也一样大。","question_zh":"图中是什么正多边形？","options":["正八边形","正五边形","正七边形","正六边形"],"correct_index":2,"explanation_zh":"图中有 7 条等长的边和 7 个一样大的角，所以是正七边形。"},
  {"id":986,"topic":"形状与空间","year":3,"scenario_zh":"装饰板从左到右，依次是正六边形、正五边形、正六边形、正五边形，最后一个位置留空。","question_zh":"按同样的规律，最后一个位置应放什么图形？","options":["正八边形","正五边形","正六边形","正七边形"],"correct_index":2,"explanation_zh":"正六边形和正五边形轮流出现，正五边形后是正六边形。"},
  {"id":987,"topic":"形状与空间","year":3,"scenario_zh":"这个平面图形有 5 条边，边都一样长，角也一样大。","question_zh":"图中是什么正多边形？","options":["正五边形","正六边形","正八边形","正七边形"],"correct_index":0,"explanation_zh":"图中有 5 条等长的边和 5 个一样大的角，所以是正五边形。"},
  {"id":988,"topic":"形状与空间","year":3,"scenario_zh":"一张长方形纸，虚线竖着穿过正中央，沿虚线折起后两半可以完全重合。","question_zh":"图中的虚线是什么？","options":["长方形的一条边","对角线","对称轴","不对称的折痕"],"correct_index":2,"explanation_zh":"沿竖虚线对折，两边完全重合，所以它是对称轴。"},
  {"id":989,"topic":"坐标","year":3,"scenario_zh":"以左下角为原点。帐篷在右 4 格、上 3 格处；水龙头在右 2 格、上 3 格处；消防站在右 1 格、上 1 格处。","question_zh":"从帐篷出发去水龙头，不改变上下位置，要往哪边走几格？","options":["向上 2 格","向右 2 格","向下 2 格","向左 2 格"],"correct_index":3,"explanation_zh":"两处同在第 3 横行。横轴从 4 到 2，所以往左走 2 格。"},
  {"id":990,"topic":"形状与空间","year":3,"scenario_zh":"图中是一只长方体木箱，正面用绿色标出；这个面有四个直角，长边和短边不一样长。","question_zh":"绿色的面是什么平面图形？","options":["三角形","梯形","长方形","正方形"],"correct_index":2,"explanation_zh":"绿色面有 4 个直角，长边和短边不等长，所以是长方形。"},
  {"id":991,"topic":"形状与空间","year":3,"scenario_zh":"甲是一个长方体，乙是一个圆柱体。","question_zh":"哪个说法正确？","options":["甲和乙都有曲面","甲和乙都没有曲面","甲没有曲面，乙有曲面","甲有曲面，乙没有曲面"],"correct_index":2,"explanation_zh":"长方体的所有面都是平面，圆柱体的侧面是曲面。"},
  {"id":992,"topic":"数据处理","year":3,"scenario_zh":"圆形统计图：A 表示松鼠，占整圆的 1/4；B 表示山鸟，占整圆的 1/2；C 表示青蛙，占整圆的 1/4。","question_zh":"哪一种动物留下的脚印最多？","options":["三种一样","松鼠","山鸟","青蛙"],"correct_index":2,"explanation_zh":"代表山鸟的 B 区占了一整半，是最大的部分。"},
  {"id":993,"topic":"数据处理","year":3,"scenario_zh":"圆形统计图：A 表示甲班，占整圆的 1/2；B 表示乙班，占整圆的 1/4；C 表示丙班，占整圆的 1/4。","question_zh":"乙班和丙班合在一起，和哪一个班一样多？","options":["乙班","丙班","甲班","没有一个班"],"correct_index":2,"explanation_zh":"乙班和丙班各占四分之一，合在一起是二分之一，正好和甲班相同。"},
  {"id":994,"topic":"数据处理","year":3,"scenario_zh":"圆形统计图：A 表示周五，占整圆的 1/6；B 表示周六，占整圆的 1/2；C 表示周日，占整圆的 1/3。","question_zh":"哪一天的扇形占整图最小的部分？","options":["周日","周六","周五","三天一样"],"correct_index":2,"explanation_zh":"A 表示周五，是圆形统计图上最小的扇形。"},
  {"id":995,"topic":"数据处理","year":3,"scenario_zh":"圆形统计图：A 表示香菜，占整圆的 1/4；B 表示豆苗，占整圆的 1/2；C 表示葱苗，占整圆的 1/4。","question_zh":"哪一种菜苗占全部移植数量的一半？","options":["三种都不是","香菜","葱苗","豆苗"],"correct_index":3,"explanation_zh":"B 表示豆苗。图中 B 刚好是整个圆的一半。"},
  {"id":996,"topic":"数据处理","year":3,"scenario_zh":"圆形统计图：A 表示桥梁，占整圆的 1/4；B 表示灯笼，占整圆的 1/4；C 表示风车，占整圆的 1/2。","question_zh":"哪两个图案的票数相同？","options":["三个都一样","桥梁和风车","桥梁和灯笼","灯笼和风车"],"correct_index":2,"explanation_zh":"A 和 B 的扇形一样大，分别代表桥梁和灯笼。"},
  {"id":997,"topic":"数据处理","year":3,"scenario_zh":"两图使用同一组数据。A 甲区有 6，在圆形统计图中也用同一字母标出；B 乙区有 18，在圆形统计图中也用同一字母标出；C 丙区有 12，在圆形统计图中也用同一字母标出。","question_zh":"圆形统计图中最大的扇形，与条形统计图中的哪个组别相对应？","options":["乙区","两张图不能比较","丙区","甲区"],"correct_index":0,"explanation_zh":"图中的最大扇形标示为 B，条形统计图里的 B 也表示乙区。"},
  {"id":998,"topic":"数据处理","year":3,"scenario_zh":"两图使用同一组数据。A 上午有 8，在圆形统计图中也用同一字母标出；B 中午有 12，在圆形统计图中也用同一字母标出；C 下午有 20，在圆形统计图中也用同一字母标出。","question_zh":"圆形统计图中最小的扇形，与条形统计图中的哪个组别相对应？","options":["上午","两张图不能比较","中午","下午"],"correct_index":0,"explanation_zh":"图中的最小扇形标示为 A，条形统计图里的 A 也表示上午。"},
  {"id":999,"topic":"数据处理","year":3,"scenario_zh":"两图使用同一组数据。A 蓝组有 8，在圆形统计图中也用同一字母标出；B 绿组有 6，在圆形统计图中也用同一字母标出；C 橙组有 12，在圆形统计图中也用同一字母标出。","question_zh":"圆形统计图中最大的扇形，与条形统计图中的哪个组别相对应？","options":["绿组","橙组","两张图不能比较","蓝组"],"correct_index":1,"explanation_zh":"图中的最大扇形标示为 C，条形统计图里的 C 也表示橙组。"},
  {"id":1000,"topic":"数据处理","year":3,"scenario_zh":"每个记录代表一票：漫画、自然、故事、漫画、自然、故事、漫画、自然、故事、漫画、自然、故事、漫画、故事、漫画、故事、故事。","question_zh":"把相同的记录归到一类，哪一类的票数最多？","options":["自然","漫画","三类一样多","故事"],"correct_index":3,"explanation_zh":"按类别点数：漫画 6 票，自然 4 票，故事 7 票。所以故事最多。"},
  {"id":1001,"topic":"数据处理","year":3,"scenario_zh":"每个记录代表一票：书签、零钱袋、贴纸、书签、零钱袋、贴纸、书签、零钱袋、贴纸、书签、零钱袋、贴纸、零钱袋、贴纸、零钱袋、零钱袋。","question_zh":"把相同的记录归到一类，哪一类的票数最多？","options":["贴纸","零钱袋","书签","三类一样多"],"correct_index":1,"explanation_zh":"按类别点数：书签 4 票，零钱袋 7 票，贴纸 5 票。所以零钱袋最多。"},
  {"id":1002,"topic":"10,000以内的整数","year":3,"scenario_zh":"演出大厅有两块大小相近、座位排列也相近的区域。左区已经数过，约有 1,200 个座位。","question_zh":"不用逐一数，整个大厅的座位最合理的估计是多少？","options":["约 1,200 个","约 240 个","约 2,400 个","约 9,000 个"],"correct_index":2,"explanation_zh":"右区的座位数应该和左区差不多。整个大厅大约有 1,200 + 1,200 = 2,400 个座位。"},
  {"id":1003,"topic":"10,000以内的整数","year":3,"scenario_zh":"集邮编号写作“八千零四十九”。","question_zh":"用数字应该怎样写？","options":["8009","8409","8490","8049"],"correct_index":3,"explanation_zh":"八千是 8,000，四十九是 49，合起来是 8,049。"},
  {"id":1004,"topic":"10,000以内的整数","year":3,"scenario_zh":"车站接待 6,760 名乘客。","question_zh":"人数取到最接近的千位是多少？","options":["6,000","6,800","7,000","8,000"],"correct_index":2,"explanation_zh":"百位是 7，大于 4，千位进一，得 7,000。"},
  {"id":1005,"topic":"基本运算","year":3,"scenario_zh":"自行车社登记了 367 人。后来又有 128 人加入，43 人退出。","question_zh":"现在社团有多少人？","options":["409","538","452","495"],"correct_index":2,"explanation_zh":"367 + 128 − 43 = 452。"},
  {"id":1006,"topic":"基本运算","year":3,"scenario_zh":"社区合唱队的 128 名队员分成 8 组，每组人数相同。","question_zh":"每组有多少人？","options":["16","18","12","14"],"correct_index":0,"explanation_zh":"128 ÷ 8 = 16。"},
  {"id":1007,"topic":"基本运算","year":3,"scenario_zh":"美术室有 97 张纸，每套材料包括 6 张纸。","question_zh":"最多能配成多少套完整材料？","options":["15","18","16","17"],"correct_index":2,"explanation_zh":"97 ÷ 6 = 16 余 1，剩下的 1 张不够再配一套。"},
  {"id":1008,"topic":"分数、小数与百分比","year":3,"scenario_zh":"汤锅里有 0.85 L 汤。小维舀出 0.38 L。","question_zh":"还剩多少升汤？","options":["0.57 L","0.47 L","0.53 L","0.43 L"],"correct_index":1,"explanation_zh":"两位小数的小数点对齐。0.85 − 0.38 = 0.47 L。"},
  {"id":1009,"topic":"分数、小数与百分比","year":3,"scenario_zh":"书签设计中，有 35/100 的面积涂成黄色。","question_zh":"黄色面积占百分之几？","options":["3.5%","65%","30%","35%"],"correct_index":3,"explanation_zh":"35/100 表示每 100 份中有 35 份，就是 35%。"},
  {"id":1010,"topic":"分数、小数与百分比","year":3,"scenario_zh":"雅玲折了两条同样长的纸带。第一条用去全长的 3/9，第二条用去全长的 5/9。","question_zh":"第二条多用去一条纸带长度的几分之几？","options":["3/9","2/9","5/9","8/9"],"correct_index":1,"explanation_zh":"纸带全长相同，等分也相同。5/9 − 3/9 = 2/9。"},
  {"id":1011,"topic":"理财与RM货币","year":3,"scenario_zh":"文具店的笔记本每本 RM3.80。佳仪买了 3 本。","question_zh":"她共需付多少钱？","options":["RM11.40","RM10.40","RM12.40","RM11.80"],"correct_index":0,"explanation_zh":"RM3.80 × 3 = RM11.40。"},
  {"id":1012,"topic":"理财与RM货币","year":3,"scenario_zh":"书包破了已经不能装书。阿莉也想再买一个游戏钥匙扣，可是零用钱只够买一样。","question_zh":"哪一种选择先照顾了需要？","options":["只买第二个钥匙扣","把钱都用来买贴纸","先买可用的书包","先买钥匙扣"],"correct_index":2,"explanation_zh":"上学要用书包装书，能用的书包是需要；钥匙扣是想要的东西。"},
  {"id":1013,"topic":"理财与RM货币","year":3,"scenario_zh":"小贩把 RM36 平分给 8 名帮忙的孩子。","question_zh":"每个孩子分到多少钱？","options":["RM4.00","RM4.05","RM5.50","RM4.50"],"correct_index":3,"explanation_zh":"RM36 ÷ 8 = RM4.50。"},
  {"id":1014,"topic":"时间与时刻","year":3,"scenario_zh":"录音原长 3 分钟，主持人剪掉 24 秒。","question_zh":"录音还剩多少秒？","options":["204","164","156","150"],"correct_index":2,"explanation_zh":"3 分钟是 180 秒，180 − 24 = 156 秒。"},
  {"id":1015,"topic":"时间与时刻","year":3,"scenario_zh":"一个课外小组约好每周五见一次，连续见面六周，每周都见。","question_zh":"第一次和第六次见面相隔多少天？","options":["28","42","36","35"],"correct_index":3,"explanation_zh":"从第 1 次到第 6 次有 5 个一周的间隔，所以是 5 × 7 = 35 天。"},
  {"id":1016,"topic":"度量衡","year":3,"scenario_zh":"每次清洗滤网需要 375 mL 清水。园艺班连续清洗三次。","question_zh":"一共用了多少毫升水？","options":["750","1125","1025","1175"],"correct_index":1,"explanation_zh":"375 × 3 = 1,125 mL。"},
  {"id":1017,"topic":"度量衡","year":3,"scenario_zh":"一条 6 m 长的细绳被剪成 4 段，每段同样长。","question_zh":"每段有多少厘米？","options":["175","150","140","200"],"correct_index":1,"explanation_zh":"6 m = 600 cm，600 ÷ 4 = 150 cm。"},
  {"id":1018,"topic":"形状与空间","year":3,"scenario_zh":"一块图案板是正八边形。所有边都一样长，所有角也一样大。","question_zh":"正八边形一共有几条对称轴？","options":["6 条","4 条","8 条","10 条"],"correct_index":2,"explanation_zh":"正八边形有 4 条经过相对顶点的对称轴，另有 4 条经过相对边中点的对称轴，合计 8 条。"},
  {"id":1019,"topic":"形状与空间","year":3,"scenario_zh":"一个纸盒有一对大小相同的三角形底面，另外三个面都是长方形。","question_zh":"这个纸盒是哪一种立体图形？","options":["圆柱体","三棱柱","长方体","正方体"],"correct_index":1,"explanation_zh":"有两个相同的三角形底面和三个长方形侧面的立体图形是三棱柱。"},
  {"id":1020,"topic":"数据处理","year":3,"scenario_zh":"童书角的借阅单依次写着：漫画、童话、漫画、科学、科学、童话、漫画。","question_zh":"按图书类别统计，漫画一共被借出几次？","options":["2 次","4 次","3 次","7 次"],"correct_index":2,"explanation_zh":"一条记录算一次，把三条“漫画”记录归到同一类，所以共 3 次。"},
  {"id":1021,"topic":"数据处理","year":3,"scenario_zh":"同学们写下喜欢的颜色：蓝、绿、蓝、黄、绿、蓝、黄、绿。","question_zh":"按颜色分类，应分成几类？","options":["2 类","8 类","4 类","3 类"],"correct_index":3,"explanation_zh":"所有记录只出现了蓝、绿、黄三种颜色，所以分成 3 类。"},
];


// Word category map for Fill in the Blank distractor generation (same part-of-speech/semantic group).
const TOKEN_CATEGORY = (function(){
  const TOPIC_TO_CATEGORY = {"Actions": "VERB", "Animals": "NOUN_ANIMAL", "Bakery": "NOUN_FOOD", "Beach": "NOUN_PLACE", "Birds": "NOUN_ANIMAL", "Body": "NOUN_BODY", "Camping": "NOUN_OBJECT", "Celebrations": "NOUN_ABSTRACT", "Classroom Items": "NOUN_OBJECT", "Cleanliness": "NOUN_OBJECT", "Clothes": "NOUN_OBJECT", "Colours": "ADJECTIVE", "Community Helpers": "NOUN_PERSON", "Daily routines": "VERB", "Days": "NOUN_TIME", "Descriptions": "ADJECTIVE", "Directions": "ADVERB", "Drinks": "NOUN_FOOD", "Emotions": "ADJECTIVE", "Family": "NOUN_PERSON", "Farm Animals": "NOUN_ANIMAL", "Feelings": "ADJECTIVE", "Food": "NOUN_FOOD", "Friends": "NOUN_PERSON", "Fruits": "NOUN_FOOD", "Greetings": "GREETING", "Household Items": "NOUN_OBJECT", "Insects": "NOUN_ANIMAL", "Kitchen": "NOUN_OBJECT", "Money": "NOUN_OBJECT", "Musical Instruments": "NOUN_OBJECT", "Nature": "NOUN_NATURE", "Numbers": "NUMBER", "Objects": "NOUN_OBJECT", "Occupations": "NOUN_PERSON", "Places": "NOUN_PLACE", "Playground": "NOUN_OBJECT", "Questions": "QUESTION", "Safety": "NOUN_OBJECT", "School": "NOUN_OBJECT", "School Subjects": "NOUN_ABSTRACT", "Sea Creatures": "NOUN_ANIMAL", "Seasons": "NOUN_TIME", "Shapes": "NOUN_OBJECT", "Space": "NOUN_NATURE", "Sports": "NOUN_ABSTRACT", "Sports Equipment": "NOUN_OBJECT", "Technology": "NOUN_OBJECT", "Time": "NOUN_TIME", "Tools": "NOUN_OBJECT", "Toys": "NOUN_OBJECT", "Transport": "NOUN_OBJECT", "Travel": "NOUN_OBJECT", "Vegetables": "NOUN_FOOD", "Weather": "NOUN_NATURE"};
  const MANUAL = {"en": {"a": "DETERMINER", "after": "PREPOSITION", "afternoons": "NOUN_TIME", "air": "NOUN_NATURE", "all": "DETERMINER", "always": "ADVERB", "and": "CONJUNCTION", "apples": "NOUN_FOOD", "are": "VERB_BE", "around": "PREPOSITION", "as": "CONJUNCTION", "at": "PREPOSITION", "ate": "VERB", "away": "ADVERB", "bag": "NOUN_OBJECT", "basket": "NOUN_OBJECT", "because": "CONJUNCTION", "become": "VERB", "before": "PREPOSITION", "beside": "PREPOSITION", "best": "ADJECTIVE", "birds": "NOUN_ANIMAL", "blew": "VERB", "bloom": "VERB", "books": "NOUN_OBJECT", "borrow": "VERB", "breakfast": "NOUN_FOOD", "bright": "ADJECTIVE", "brightly": "ADVERB", "brush": "VERB", "building": "NOUN_PLACE", "can": "MODAL", "carefully": "ADVERB", "cartoons": "NOUN_OBJECT", "chairs": "NOUN_OBJECT", "class": "NOUN_ABSTRACT", "classes": "NOUN_ABSTRACT", "classmates": "NOUN_PERSON", "classroom": "NOUN_PLACE", "climbing": "VERB", "collected": "VERB", "collects": "VERB", "colourful": "ADJECTIVE", "colours": "NOUN_ABSTRACT", "cookies": "NOUN_FOOD", "cooking": "VERB", "cooks": "VERB", "counted": "VERB", "countries": "NOUN_PLACE", "cross": "VERB", "curry": "NOUN_FOOD", "cute": "ADJECTIVE", "daily": "ADVERB", "day": "NOUN_TIME", "decorated": "VERB", "different": "ADJECTIVE", "difficult": "ADJECTIVE", "dining": "ADJECTIVE", "dinner": "NOUN_FOOD", "drawing": "VERB", "drawings": "NOUN_OBJECT", "dress": "NOUN_OBJECT", "drinks": "NOUN_FOOD", "during": "PREPOSITION", "each": "DETERMINER", "early": "ADVERB", "enjoy": "VERB", "enjoys": "VERB", "every": "DETERMINER", "everyone": "NOUN_PERSON", "eyes": "NOUN_BODY", "face": "NOUN_BODY", "feed": "VERB", "feel": "VERB", "fifteen": "NUMBER", "fills": "VERB", "flowers": "NOUN_NATURE", "flowing": "VERB", "for": "PREPOSITION", "free": "ADJECTIVE", "fresh": "ADJECTIVE", "fried": "ADJECTIVE", "friends": "NOUN_PERSON", "from": "PREPOSITION", "fruits": "NOUN_FOOD", "games": "NOUN_ABSTRACT", "gently": "ADVERB", "go": "VERB", "going": "VERB", "good": "ADJECTIVE", "grandparents": "NOUN_PERSON", "grills": "VERB", "hands": "NOUN_BODY", "happily": "ADVERB", "has": "VERB_BE", "have": "VERB_BE", "he": "PRONOUN", "health": "NOUN_ABSTRACT", "heavily": "ADVERB", "helped": "VERB", "helps": "VERB", "her": "PRONOUN", "high": "ADJECTIVE", "his": "PRONOUN", "holidays": "NOUN_TIME", "home": "ADVERB", "homework": "NOUN_ABSTRACT", "hopping": "VERB", "i": "PRONOUN", "in": "PREPOSITION", "invited": "VERB", "is": "VERB_BE", "it": "PRONOUN", "jackets": "NOUN_OBJECT", "keep": "VERB", "kind": "ADJECTIVE", "landed": "VERB", "last": "ADJECTIVE", "leaves": "NOUN_NATURE", "lesson": "NOUN_ABSTRACT", "like": "VERB", "likes": "VERB", "listening": "VERB", "little": "ADJECTIVE", "live": "VERB", "looks": "VERB", "love": "VERB", "lunch": "NOUN_FOOD", "made": "VERB", "make": "VERB", "mangoes": "NOUN_FOOD", "match": "NOUN_ABSTRACT", "me": "PRONOUN", "meal": "NOUN_FOOD", "mixed": "ADJECTIVE", "models": "NOUN_OBJECT", "monkeys": "NOUN_ANIMAL", "month": "NOUN_TIME", "mother": "NOUN_PERSON", "museum": "NOUN_PLACE", "must": "MODAL", "my": "PRONOUN", "near": "PREPOSITION", "neighbour": "NOUN_PERSON", "neighbours": "NOUN_PERSON", "nests": "NOUN_NATURE", "on": "PREPOSITION", "other": "DETERMINER", "our": "PRONOUN", "outside": "ADVERB", "pack": "VERB", "painted": "VERB", "party": "NOUN_ABSTRACT", "pens": "NOUN_OBJECT", "pet": "NOUN_ANIMAL", "picnics": "NOUN_ABSTRACT", "pictures": "NOUN_OBJECT", "plants": "NOUN_NATURE", "practices": "VERB", "pretty": "ADJECTIVE", "quickly": "ADVERB", "raining": "VERB", "round": "ADJECTIVE", "runner": "NOUN_PERSON", "runs": "VERB", "school": "NOUN_PLACE", "seashells": "NOUN_NATURE", "see": "VERB", "she": "PRONOUN", "shelf": "NOUN_OBJECT", "should": "MODAL", "single": "ADJECTIVE", "slowly": "ADVERB", "soft": "ADJECTIVE", "stamps": "NOUN_OBJECT", "starts": "VERB", "story": "NOUN_OBJECT", "students": "NOUN_PERSON", "tasty": "ADJECTIVE", "taught": "VERB", "team": "NOUN_PERSON", "teeth": "NOUN_BODY", "the": "DETERMINER", "their": "PRONOUN", "there": "DETERMINER", "this": "PRONOUN", "time": "NOUN_TIME", "times": "NOUN_TIME", "to": "PREPOSITION", "today": "NOUN_TIME", "together": "ADVERB", "tonight": "NOUN_TIME", "toy": "NOUN_OBJECT", "toys": "NOUN_OBJECT", "trains": "NOUN_OBJECT", "trees": "NOUN_NATURE", "twenty": "NUMBER", "us": "PRONOUN", "vegetables": "NOUN_FOOD", "very": "ADVERB", "visit": "VERB", "wake": "VERB", "walls": "NOUN_OBJECT", "want": "VERB", "was": "VERB_BE", "waters": "NOUN_FOOD", "we": "PRONOUN", "weather": "NOUN_NATURE", "weekend": "NOUN_TIME", "weekends": "NOUN_TIME", "wind": "NOUN_NATURE", "with": "PREPOSITION", "won": "VERB", "wore": "VERB", "world": "NOUN_PLACE", "year": "NOUN_TIME", "went": "VERB", "bought": "VERB", "got": "VERB", "nice": "ADJECTIVE", "celebrate": "VERB", "feeds": "VERB", "cows": "NOUN_ANIMAL", "quietly": "ADVERB", "exercise": "VERB", "sweep": "VERB", "floor": "NOUN_OBJECT", "recycle": "VERB", "paper": "NOUN_OBJECT", "boxes": "NOUN_OBJECT", "friendly": "ADJECTIVE", "kindly": "ADVERB", "falls": "VERB", "softly": "ADVERB", "pitch": "VERB", "turn": "VERB", "corner": "NOUN_PLACE", "visited": "VERB", "gentle": "ADJECTIVE", "posted": "VERB", "letter": "NOUN_OBJECT", "practise": "VERB", "fire": "NOUN_NATURE", "drills": "NOUN_ABSTRACT", "wait": "VERB", "light": "NOUN_OBJECT", "say": "VERB", "please": "ADVERB", "work": "VERB", "well": "ADVERB", "tell": "VERB", "truth": "NOUN_ABSTRACT", "works": "VERB", "town": "NOUN_PLACE", "things": "NOUN_OBJECT", "saved": "VERB", "money": "NOUN_OBJECT", "sang": "VERB", "song": "NOUN_OBJECT", "ice": "NOUN_FOOD", "cream": "NOUN_FOOD", "celebrates": "VERB", "joy": "NOUN_ABSTRACT", "laughter": "NOUN_ABSTRACT", "wakes": "VERB", "animals": "NOUN_ANIMAL", "bees": "NOUN_ANIMAL", "butterflies": "NOUN_ANIMAL", "stars": "NOUN_NATURE", "shine": "VERB", "built": "VERB", "sandcastle": "NOUN_OBJECT", "comics": "NOUN_OBJECT", "dishes": "NOUN_OBJECT", "plastic": "NOUN_OBJECT", "protect": "VERB", "earth": "NOUN_NATURE", "willing": "ADJECTIVE", "parents": "NOUN_PERSON", "teachers": "NOUN_PERSON", "fell": "VERB", "strongly": "ADVERB", "pitched": "VERB", "cooked": "VERB", "outdoors": "ADVERB", "then": "ADVERB", "traffic": "NOUN_ABSTRACT", "elephants": "NOUN_ANIMAL", "tigers": "NOUN_ANIMAL", "grows": "VERB", "took": "VERB", "care": "NOUN_ABSTRACT", "of": "PREPOSITION", "patients": "NOUN_PERSON", "stay": "VERB", "safe": "ADJECTIVE", "crossing": "VERB", "you": "PRONOUN", "politely": "ADVERB", "even": "ADVERB", "hard": "ADJECTIVE", "safely": "ADVERB", "sports": "NOUN_ABSTRACT", "fun": "ADJECTIVE", "haircut": "NOUN_ABSTRACT", "relay": "NOUN_ABSTRACT", "race": "NOUN_ABSTRACT", "barber": "NOUN_PERSON", "neatly": "ADVERB", "stops": "VERB", "looked": "VERB", "children": "NOUN_PERSON", "lanterns": "NOUN_OBJECT"}, "ms": {"abang": "NOUN_PERSON", "ada": "VERB_BE", "adalah": "VERB_BE", "adik": "NOUN_PERSON", "ali": "NOUN_PERSON", "angin": "NOUN_NATURE", "anjing": "NOUN_ANIMAL", "antara": "PREPOSITION", "arnab": "NOUN_ANIMAL", "awal": "ADVERB", "ayah": "NOUN_PERSON", "ayahnya": "NOUN_PERSON", "bahagia": "ADJECTIVE", "baharu": "ADJECTIVE", "baik": "ADJECTIVE", "baju": "NOUN_OBJECT", "bakul": "NOUN_OBJECT", "basuh": "VERB", "beg": "NOUN_OBJECT", "belas": "NUMBER", "berbentuk": "VERB", "berhati-hati": "ADVERB", "berkelah": "VERB", "berlatih": "VERB", "bermula": "VERB", "bersama": "ADVERB", "bersama-sama": "ADVERB", "berwarna": "ADJECTIVE", "berwarna-warni": "ADJECTIVE", "biji": "NOUN_OBJECT", "biliknya": "NOUN_PLACE", "binaannya": "NOUN_OBJECT", "boleh": "MODAL", "buah-buahan": "NOUN_FOOD", "bulan": "NOUN_TIME", "bulat": "ADJECTIVE", "bunga-bunga": "NOUN_NATURE", "burung": "NOUN_ANIMAL", "burung-burung": "NOUN_ANIMAL", "cerita": "NOUN_OBJECT", "cikgu": "NOUN_PERSON", "comel": "ADJECTIVE", "cuaca": "NOUN_NATURE", "cuti": "NOUN_TIME", "dalam": "PREPOSITION", "dan": "CONJUNCTION", "dari": "PREPOSITION", "datuk": "NOUN_PERSON", "daun-daun": "NOUN_NATURE", "dekat": "PREPOSITION", "dengan": "PREPOSITION", "di": "PREPOSITION", "dia": "PRONOUN", "dihiasi": "VERB", "dinding": "NOUN_OBJECT", "dunia": "NOUN_PLACE", "gambar": "NOUN_OBJECT", "goreng": "ADJECTIVE", "gosok": "VERB", "guru": "NOUN_PERSON", "hari": "NOUN_TIME", "hinggap": "VERB", "hujan": "NOUN_NATURE", "hujung": "NOUN_TIME", "ibu": "NOUN_PERSON", "ikan": "NOUN_ANIMAL", "indah": "ADJECTIVE", "ini": "PRONOUN", "itu": "PRONOUN", "jadinya": "VERB", "jambu": "NOUN_FOOD", "jiran": "NOUN_PERSON", "jiran-jiran": "NOUN_PERSON", "juga": "ADVERB", "kali": "NOUN_TIME", "kami": "PRONOUN", "kari": "NOUN_FOOD", "kartun": "NOUN_OBJECT", "kasut": "NOUN_OBJECT", "kawan": "NOUN_PERSON", "kawan-kawan": "NOUN_PERSON", "kawannya": "NOUN_PERSON", "ke": "PREPOSITION", "kebersihan": "NOUN_ABSTRACT", "kelas": "NOUN_ABSTRACT", "kelihatan": "VERB", "keluarga": "NOUN_PERSON", "kerana": "CONJUNCTION", "keranjang": "NOUN_OBJECT", "kerja": "NOUN_ABSTRACT", "kesihatan": "NOUN_ABSTRACT", "kucing": "NOUN_ANIMAL", "kulit": "NOUN_OBJECT", "lagu": "NOUN_OBJECT", "lain": "DETERMINER", "langit": "NOUN_NATURE", "lapang": "ADJECTIVE", "lebat": "ADJECTIVE", "lembut": "ADJECTIVE", "lepas": "PREPOSITION", "luar": "ADVERB", "lukis": "VERB", "lukisan": "NOUN_OBJECT", "mahu": "MODAL", "main": "VERB", "mainan": "NOUN_OBJECT", "masa": "NOUN_TIME", "matahari": "NOUN_NATURE", "mekar": "VERB", "melawat": "VERB", "melintas": "VERB", "memakai": "VERB", "membuat": "VERB", "memenuhi": "VERB", "meminjam": "VERB", "mempunyai": "VERB_BE", "mengemas": "VERB", "mengumpul": "VERB", "meniup": "VERB", "menjadi": "VERB", "menjaga": "VERB", "menjemput": "VERB", "menolong": "VERB", "menyimpan": "VERB", "minuman": "NOUN_FOOD", "model": "NOUN_OBJECT", "monyet-monyet": "NOUN_ANIMAL", "muka": "NOUN_BODY", "musim": "NOUN_TIME", "muzium": "NOUN_PLACE", "nampak": "VERB", "negara": "NOUN_PLACE", "orang": "NOUN_PERSON", "pada": "PREPOSITION", "pasukan": "NOUN_PERSON", "pelajaran": "NOUN_ABSTRACT", "pelangi": "NOUN_NATURE", "pelari": "NOUN_PERSON", "pelbagai": "DETERMINER", "peliharaan": "NOUN_ANIMAL", "pelukis": "NOUN_PERSON", "perlawanan": "NOUN_ABSTRACT", "perlu": "MODAL", "permainan": "NOUN_ABSTRACT", "pokok": "NOUN_NATURE", "pukul": "NOUN_TIME", "puluh": "NUMBER", "rak": "NOUN_OBJECT", "rakan": "NOUN_PERSON", "rakan-rakan": "NOUN_PERSON", "rasa": "VERB", "saling": "ADVERB", "sama": "ADJECTIVE", "sangat": "ADVERB", "sarang": "NOUN_NATURE", "sarapan": "NOUN_FOOD", "saya": "PRONOUN", "sayang": "VERB", "sayur-sayuran": "NOUN_FOOD", "sebagai": "PREPOSITION", "sebelum": "PREPOSITION", "sebuah": "DETERMINER", "sedang": "ADVERB", "sedikit": "ADVERB", "seekor": "DETERMINER", "segar": "ADJECTIVE", "sekarang": "NOUN_TIME", "sekelas": "NOUN_PERSON", "sekeliling": "PREPOSITION", "sekolah": "NOUN_PLACE", "selalu": "ADVERB", "selepas": "PREPOSITION", "semasa": "PREPOSITION", "semua": "DETERMINER", "sentiasa": "ADVERB", "seorang": "DETERMINER", "sepak": "VERB", "setiap": "DETERMINER", "siapkan": "VERB", "suka": "VERB", "susah": "ADJECTIVE", "tahun": "NOUN_TIME", "tangan": "NOUN_BODY", "tengah": "PREPOSITION", "tepi": "PREPOSITION", "terang": "ADJECTIVE", "terdapat": "VERB_BE", "tinggal": "VERB", "tumbuh": "VERB", "turun": "VERB", "udara": "NOUN_NATURE", "untuk": "PREPOSITION", "waktu": "NOUN_TIME", "warna": "NOUN_ABSTRACT", "yang": "DETERMINER", "jadi": "NOUN_ABSTRACT", "dapat": "VERB", "meraikan": "VERB", "bersenam": "VERB", "menyapu": "VERB", "lantai": "NOUN_OBJECT", "mengitar": "VERB", "semula": "ADVERB", "mesra": "ADJECTIVE", "berterima": "VERB", "kasih": "NOUN_ABSTRACT", "kepada": "PREPOSITION", "mendirikan": "VERB", "belok": "VERB", "selekoh": "NOUN_PLACE", "surat": "NOUN_OBJECT", "latihan": "NOUN_ABSTRACT", "kebakaran": "NOUN_NATURE", "tunggu": "VERB", "cakap": "VERB", "bekerja": "VERB", "benar": "ADJECTIVE", "keledar": "NOUN_OBJECT", "bandar": "NOUN_PLACE", "membeli": "VERB", "wang": "NOUN_OBJECT", "aiskrim": "NOUN_FOOD", "pesta": "NOUN_ABSTRACT", "tawa": "NOUN_ABSTRACT", "haiwannya": "NOUN_ANIMAL", "sekitar": "PREPOSITION", "bintang-bintang": "NOUN_NATURE", "bersinar": "VERB", "kerang": "NOUN_NATURE", "pasir": "NOUN_NATURE", "komik": "NOUN_OBJECT", "badan": "NOUN_BODY", "mangkuk": "NOUN_OBJECT", "kertas": "NOUN_OBJECT", "plastik": "NOUN_OBJECT", "melindungi": "VERB", "bumi": "NOUN_NATURE", "sudi": "ADJECTIVE", "bapa": "NOUN_PERSON", "bertiup": "VERB", "kencang": "ADJECTIVE", "terus": "ADVERB", "kemudian": "ADVERB", "isyarat": "NOUN_OBJECT", "pesakit": "NOUN_PERSON", "penuh": "ADJECTIVE", "kekal": "VERB", "selamat": "ADJECTIVE", "lihat": "VERB", "berkata": "VERB", "terima": "VERB", "sopan": "ADJECTIVE", "walaupun": "CONJUNCTION", "ia": "PRONOUN", "sukar": "ADJECTIVE", "sungguh": "ADVERB", "sukan": "NOUN_ABSTRACT", "seronok": "ADJECTIVE", "bergunting": "VERB", "naik": "VERB", "pegang": "VERB", "memenangi": "VERB", "perlumbaan": "NOUN_ABSTRACT", "berganti-ganti": "ADJECTIVE", "kemas": "ADJECTIVE", "kanak-kanak": "NOUN_PERSON"}, "zh": {"一个": "DETERMINER", "一只": "DETERMINER", "一家人": "NOUN_PERSON", "一起": "ADVERB", "一起玩": "VERB", "七种": "NUMBER", "三本": "NUMBER", "上学": "VERB", "上星期六": "NOUN_TIME", "下雨": "VERB", "世界各地的": "ADJECTIVE", "两只": "NUMBER", "两支": "NUMBER", "为了": "PREPOSITION", "也": "ADVERB", "书包": "NOUN_OBJECT", "书本": "NOUN_OBJECT", "二十个": "NUMBER", "二十五个": "NUMBER", "互相": "ADVERB", "五只": "NUMBER", "五颜六色的": "ADJECTIVE", "人": "NOUN_PERSON", "今年": "NOUN_TIME", "今天": "NOUN_TIME", "今晚": "NOUN_TIME", "从": "PREPOSITION", "他": "PRONOUN", "会": "MODAL", "住在": "VERB", "住在一起": "VERB", "保持": "VERB", "借": "VERB", "假期": "NOUN_TIME", "做功课": "VERB", "做完": "VERB", "做饭": "VERB", "停在": "VERB", "健康": "NOUN_ABSTRACT", "充满了": "VERB", "八点": "NOUN_TIME", "六把": "NUMBER", "刷牙": "VERB", "功课": "NOUN_ABSTRACT", "十个": "NUMBER", "十五个": "NUMBER", "午餐": "NOUN_FOOD", "博物馆": "NOUN_PLACE", "卡通": "NOUN_OBJECT", "卧室的": "ADJECTIVE", "去": "VERB", "参观": "VERB", "又": "CONJUNCTION", "可爱": "ADJECTIVE", "吃了": "VERB", "吃早餐": "VERB", "吃饭前": "NOUN_TIME", "同学": "NOUN_PERSON", "后": "PREPOSITION", "吹走了": "VERB", "周围": "PREPOSITION", "周末": "NOUN_TIME", "和": "CONJUNCTION", "咖喱": "NOUN_FOOD", "喂": "VERB", "喜欢": "VERB", "喝冷饮": "VERB", "四张": "NUMBER", "因为": "CONJUNCTION", "图画": "NOUN_OBJECT", "圆的": "ADJECTIVE", "在": "PREPOSITION", "在公园里": "NOUN_PLACE", "在困难时": "NOUN_TIME", "在晚饭前": "NOUN_TIME", "在树上": "NOUN_PLACE", "在校园里": "NOUN_PLACE", "在海边": "NOUN_PLACE", "在空闲时间": "NOUN_TIME", "坐在": "VERB", "墙上": "NOUN_PLACE", "墙壁": "NOUN_OBJECT", "外套": "NOUN_OBJECT", "外面": "NOUN_PLACE", "大家": "NOUN_PERSON", "大雨": "NOUN_NATURE", "大风": "NOUN_NATURE", "天气": "NOUN_NATURE", "她": "PRONOUN", "她的": "PRONOUN", "好": "ADJECTIVE", "好吃的": "ADJECTIVE", "学校的": "ADJECTIVE", "宠物": "NOUN_ANIMAL", "家里": "NOUN_PLACE", "小兔子": "NOUN_ANIMAL", "小妹妹": "NOUN_PERSON", "小心": "ADVERB", "小鸟": "NOUN_ANIMAL", "帮": "VERB", "常常": "ADVERB", "应该": "MODAL", "开心地": "ADVERB", "彩色的": "ADJECTIVE", "很": "ADVERB", "很冷": "ADJECTIVE", "很快地": "ADVERB", "必须": "MODAL", "快乐": "ADJECTIVE", "想": "VERB", "感到": "VERB", "慢慢地": "ADVERB", "成为": "VERB", "我": "PRONOUN", "我们": "PRONOUN", "我们班": "NOUN_PERSON", "我们的": "PRONOUN", "我的": "PRONOUN", "所有": "DETERMINER", "打篮球": "VERB", "把": "PREPOSITION", "捡了": "VERB", "搭建": "VERB", "收拾好": "VERB", "收集": "VERB", "放在": "VERB", "放学后": "NOUN_TIME", "故事书": "NOUN_OBJECT", "教": "VERB", "教室的": "ADJECTIVE", "数了": "VERB", "新的": "ADJECTIVE", "新鲜的": "ADJECTIVE", "早早": "ADVERB", "早餐": "NOUN_FOOD", "时": "CONJUNCTION", "明亮": "ADJECTIVE", "星期天": "NOUN_TIME", "昨天下午": "NOUN_TIME", "是": "VERB_BE", "晚饭前": "NOUN_TIME", "晴朗": "ADJECTIVE", "最好的": "ADJECTIVE", "有": "VERB_BE", "有点": "ADVERB", "朋友们": "NOUN_PERSON", "来参加": "VERB", "来看": "VERB", "来自": "VERB", "架子上": "NOUN_PLACE", "树叶": "NOUN_NATURE", "校鞋": "NOUN_OBJECT", "模型": "NOUN_OBJECT", "正在": "ADVERB", "每个": "DETERMINER", "每个周末": "NOUN_TIME", "每个星期": "NOUN_TIME", "每个月": "NOUN_TIME", "每天": "NOUN_TIME", "每天傍晚": "NOUN_TIME", "每天早上": "NOUN_TIME", "每晚": "NOUN_TIME", "每次": "NOUN_TIME", "河边": "NOUN_PLACE", "洗手": "VERB", "淡绿色": "ADJECTIVE", "混合成": "VERB", "清晨": "NOUN_TIME", "游戏": "NOUN_ABSTRACT", "漆成": "VERB", "炎热的": "ADJECTIVE", "炒饭": "NOUN_FOOD", "烤饼干": "VERB", "烤鱼": "NOUN_FOOD", "煮": "VERB", "煮了": "VERB", "爬上": "VERB", "爱": "VERB", "爷爷奶奶": "NOUN_PERSON", "猴子们": "NOUN_ANIMAL", "玩具": "NOUN_OBJECT", "玩耍": "VERB", "球队": "NOUN_PERSON", "生日会": "NOUN_ABSTRACT", "用积木": "NOUN_OBJECT", "白色的": "ADJECTIVE", "的": "DETERMINER", "的时候": "CONJUNCTION", "盛开": "VERB", "看书": "VERB", "看见": "VERB", "看起来": "VERB", "睡觉前": "NOUN_TIME", "科学课": "NOUN_ABSTRACT", "空气": "NOUN_NATURE", "穿了": "VERB", "窗边": "NOUN_PLACE", "筑巢": "VERB", "篮子里的": "ADJECTIVE", "粉红色的": "ADJECTIVE", "红苹果": "NOUN_FOOD", "练习": "VERB", "给植物": "NOUN_NATURE", "绿树": "NOUN_NATURE", "美丽地": "ADVERB", "美丽的": "ADJECTIVE", "美味的": "ADJECTIVE", "美术课": "NOUN_ABSTRACT", "脚踏车": "NOUN_OBJECT", "脸": "NOUN_BODY", "色彩鲜艳的": "ADJECTIVE", "花上": "NOUN_NATURE", "花园里": "NOUN_PLACE", "蓝色的": "ADJECTIVE", "衣服": "NOUN_OBJECT", "让": "VERB", "贴满了": "VERB", "赢了": "VERB", "足球赛": "NOUN_ABSTRACT", "跑得": "VERB", "跑得快的": "ADJECTIVE", "跳来跳去": "VERB", "轻柔的": "ADJECTIVE", "轻轻地": "ADVERB", "过": "VERB", "这个": "PRONOUN", "这只": "PRONOUN", "邀请": "VERB", "邻居": "NOUN_PERSON", "邻居们": "NOUN_PERSON", "都": "ADVERB", "野餐": "NOUN_ABSTRACT", "长在": "VERB", "附近": "PREPOSITION", "音乐课": "NOUN_ABSTRACT", "颜色": "NOUN_ABSTRACT", "风": "NOUN_NATURE", "餐桌": "NOUN_OBJECT", "饭": "NOUN_FOOD", "马路": "NOUN_PLACE", "高高地": "ADVERB", "高高的": "ADJECTIVE", "鲜红色": "ADJECTIVE", "黄色的": "ADJECTIVE", "善良": "ADJECTIVE", "了": "DETERMINER", "收到": "VERB", "一份": "DETERMINER", "每年": "NOUN_TIME", "庆祝": "VERB", "他的": "PRONOUN", "海里": "NOUN_PLACE", "安静地": "ADVERB", "运动": "VERB", "扫地": "VERB", "回收": "VERB", "纸箱": "NOUN_OBJECT", "友善": "ADJECTIVE", "搭": "VERB", "转角": "NOUN_PLACE", "处": "NOUN_PLACE", "左转": "VERB", "温柔": "ADJECTIVE", "寄": "VERB", "信": "NOUN_OBJECT", "消防": "NOUN_ABSTRACT", "演习": "NOUN_ABSTRACT", "等": "VERB", "绿灯": "NOUN_OBJECT", "总是": "ADVERB", "请": "ADVERB", "合作": "VERB", "得好": "ADVERB", "实话": "NOUN_ABSTRACT", "戴": "VERB", "城里": "NOUN_PLACE", "当": "VERB", "善良的": "ADJECTIVE", "知识": "NOUN_ABSTRACT", "存钱": "VERB", "一双": "DETERMINER", "那天": "NOUN_TIME", "派对": "NOUN_ABSTRACT", "地": "DETERMINER", "早": "ADVERB", "动物": "NOUN_ANIMAL", "花朵": "NOUN_NATURE", "飞舞": "VERB", "夜晚": "NOUN_TIME", "闪闪发光": "VERB", "捡": "VERB", "还": "CONJUNCTION", "堆": "VERB", "沙堡": "NOUN_OBJECT", "漫画": "NOUN_OBJECT", "身体": "NOUN_BODY", "碗碟": "NOUN_OBJECT", "纸张": "NOUN_OBJECT", "塑料": "NOUN_OBJECT", "来": "VERB", "保护": "VERB", "地球": "NOUN_NATURE", "乐意": "ADJECTIVE", "帮忙": "VERB", "父母": "NOUN_PERSON", "得": "DETERMINER", "很大": "ADJECTIVE", "刮": "VERB", "猛": "ADJECTIVE", "户外": "NOUN_PLACE", "晚餐": "NOUN_FOOD", "直走": "VERB", "然后": "CONJUNCTION", "右转": "VERB", "看到": "VERB", "种": "VERB", "细心": "ADVERB", "照顾": "VERB", "病人": "NOUN_PERSON", "以": "CONJUNCTION", "安全": "ADJECTIVE", "前": "PREPOSITION", "停下": "VERB", "看看": "VERB", "礼貌": "NOUN_ABSTRACT", "即使": "CONJUNCTION", "难": "ADJECTIVE", "安全地": "ADVERB", "运动会": "NOUN_ABSTRACT", "好玩": "ADJECTIVE", "剪": "VERB", "校车": "NOUN_OBJECT", "圆": "ADJECTIVE", "提": "VERB", "着": "DETERMINER", "红灯笼": "NOUN_OBJECT", "接力赛": "NOUN_ABSTRACT", "理发师": "NOUN_PERSON", "整齐": "ADJECTIVE", "明亮的": "ADJECTIVE", "孩子们": "NOUN_PERSON"}};
  const map = {en:{}, ms:{}, zh:{}};
  ["en","ms","zh"].forEach(function(lang){
    WORD_BANK_SENTENCE_HINTS.forEach(function(e){ map[lang][e[lang].toLowerCase()] = TOPIC_TO_CATEGORY[e.topic]; });
    Object.keys(MANUAL[lang]).forEach(function(k){ map[lang][k] = MANUAL[lang][k]; });
  });
  return map;
})();

/* ---------------- SENTENCE ALIGNMENT + WORD MEANINGS (Sentence Builder) ---------------- */
// BANK[lang][level][i] are translations of each other: the same index means the same sentence in en / ms / zh.
["en","ms","zh"].forEach(function(l){ [1,2].forEach(function(v){ BANK[l][v].forEach(function(q,i){ q.idx = i; q.lv = v; }); }); });

// Hand-written meanings for words that are not in WORD_BANK. Format: token -> [first other language, second other language]
// (English word -> [Malay, Chinese]; Malay word -> [English, Chinese]; Chinese word -> [English, Malay]).
const TOKEN_GLOSS = {
  en:{
    "sports":["sukan", "运动"],
    "fun":["seronok", "好玩"],
    "haircut":["gunting rambut", "理发"],
    "relay":["berganti-ganti", "接力"],
    "race":["perlumbaan", "比赛"],
    "barber":["tukang gunting", "理发师"],
    "neatly":["dengan kemas", "整齐地"],
    "stops":["berhenti", "停"],
    "looked":["melihat", "看了"],
    "children":["kanak-kanak", "孩子们"],
    "lanterns":["tanglung", "灯笼"],
    "a":["satu", "一个"],
    "about":["tentang", "关于"],
    "after":["selepas", "之后"],
    "afternoons":["petang", "下午"],
    "air":["udara", "空气"],
    "airport":["lapangan terbang", "机场"],
    "all":["semua", "所有"],
    "always":["sentiasa", "总是"],
    "an":["satu", "一个"],
    "and":["dan", "和"],
    "animals":["haiwan", "动物"],
    "apples":["epal", "苹果"],
    "are":["adalah", "是"],
    "around":["di sekitar", "周围"],
    "as":["sebagai", "作为"],
    "at":["di", "在"],
    "ate":["makan", "吃了"],
    "away":["pergi", "走"],
    "bag":["beg", "书包"],
    "bakery":["kedai roti", "面包店"],
    "baking":["membakar", "烘烤"],
    "because":["kerana", "因为"],
    "become":["menjadi", "成为"],
    "bees":["lebah", "蜜蜂"],
    "before":["sebelum", "之前"],
    "best":["terbaik", "最好的"],
    "birds":["burung", "鸟"],
    "blew":["meniup", "吹"],
    "bloom":["mekar", "盛开"],
    "boat":["bot", "船"],
    "books":["buku", "书"],
    "borrow":["meminjam", "借"],
    "bought":["membeli", "买了"],
    "boxes":["kotak", "盒子"],
    "boy":["budak lelaki", "男孩"],
    "brave":["berani", "勇敢"],
    "breakfast":["sarapan", "早餐"],
    "bright":["terang", "明亮"],
    "brightly":["dengan terang", "明亮地"],
    "brush":["memberus", "刷"],
    "building":["membina", "建造"],
    "built":["membina", "建造了"],
    "butterflies":["rama-rama", "蝴蝶"],
    "buys":["membeli", "买"],
    "can":["boleh", "能"],
    "care":["menjaga", "照顾"],
    "carefully":["dengan berhati-hati", "小心地"],
    "cartoons":["kartun", "卡通"],
    "catches":["menangkap", "抓住"],
    "caught":["menangkap", "抓到"],
    "celebrates":["meraikan", "庆祝"],
    "chairs":["kerusi", "椅子"],
    "charity":["kebajikan", "慈善"],
    "checked":["memeriksa", "检查了"],
    "cinema":["pawagam", "电影院"],
    "class":["kelas", "班级"],
    "classes":["kelas", "课"],
    "classmates":["rakan sekelas", "同学"],
    "climbed":["mendaki", "爬了"],
    "climbing":["memanjat", "攀爬"],
    "collected":["mengumpul", "收集了"],
    "collects":["mengumpul", "收集"],
    "colourful":["berwarna-warni", "五彩的"],
    "colours":["warna", "颜色"],
    "comics":["komik", "漫画"],
    "cooked":["memasak", "煮了"],
    "cookies":["biskut", "饼干"],
    "cooking":["memasak", "做饭"],
    "cooks":["memasak", "煮"],
    "corner":["sudut", "转角"],
    "counted":["mengira", "数了"],
    "countries":["negara", "国家"],
    "courage":["keberanian", "勇气"],
    "cows":["lembu", "牛"],
    "cream":["krim", "奶油"],
    "crossing":["melintas", "穿过"],
    "curry":["kari", "咖喱"],
    "cute":["comel", "可爱"],
    "daily":["setiap hari", "每天"],
    "damaged":["merosakkan", "破坏了"],
    "day":["hari", "天"],
    "decorated":["dihiasi", "装饰"],
    "delivers":["menghantar", "递送"],
    "different":["berbeza", "不同的"],
    "difficult":["susah", "困难"],
    "dining":["makan", "用餐"],
    "dinner":["makan malam", "晚餐"],
    "donated":["menderma", "捐了"],
    "drawing":["melukis", "画画"],
    "drawings":["lukisan", "图画"],
    "dress":["gaun", "裙子"],
    "drills":["latihan", "演习"],
    "drinks":["minuman", "饮料"],
    "during":["semasa", "在期间"],
    "each":["setiap", "每"],
    "early":["awal", "早"],
    "earth":["bumi", "地球"],
    "elders":["orang tua", "长辈"],
    "elephants":["gajah", "大象"],
    "enjoyed":["menikmati", "享受了"],
    "enjoys":["menikmati", "喜欢"],
    "even":["walaupun", "即使"],
    "everyone":["semua orang", "大家"],
    "exercise":["bersenam", "运动"],
    "eyes":["mata", "眼睛"],
    "face":["muka", "脸"],
    "falls":["turun", "落下"],
    "feeds":["memberi makan", "喂"],
    "feel":["rasa", "感到"],
    "fell":["turun", "下了"],
    "fifteen":["lima belas", "十五"],
    "fills":["memenuhi", "充满"],
    "fire":["api", "火"],
    "flew":["menerbangkan", "放飞了"],
    "flight":["penerbangan", "航班"],
    "floor":["lantai", "地板"],
    "flowers":["bunga", "花"],
    "flowing":["mengalir", "流动的"],
    "flows":["mengalir", "流动"],
    "for":["untuk", "为了"],
    "free":["lapang", "空闲的"],
    "fresh":["segar", "新鲜"],
    "fried":["goreng", "炒"],
    "friendly":["mesra", "友善"],
    "friends":["kawan", "朋友"],
    "from":["dari", "从"],
    "fruits":["buah-buahan", "水果"],
    "games":["permainan", "游戏"],
    "gentle":["lembut", "温柔"],
    "gently":["dengan lembut", "轻轻地"],
    "go":["pergi", "去"],
    "going":["pergi", "去"],
    "good":["baik", "好"],
    "got":["dapat", "得到了"],
    "grandparents":["datuk nenek", "爷爷奶奶"],
    "grass":["rumput", "草地"],
    "great":["hebat", "很棒"],
    "grills":["membakar", "烤"],
    "grows":["menanam", "种植"],
    "hands":["tangan", "手"],
    "happily":["dengan gembira", "开心地"],
    "hard":["sukar", "困难"],
    "has":["ada", "有"],
    "have":["ada", "有"],
    "he":["dia", "他"],
    "health":["kesihatan", "健康"],
    "heavily":["dengan lebat", "大"],
    "heavy":["lebat", "大的"],
    "height":["tinggi", "身高"],
    "helped":["membantu", "帮助了"],
    "helps":["membantu", "帮助"],
    "her":["dia", "她的"],
    "high":["tinggi", "高"],
    "his":["dia", "他的"],
    "holidays":["cuti", "假期"],
    "home":["rumah", "家"],
    "homework":["kerja rumah", "功课"],
    "hopping":["melompat", "跳来跳去"],
    "i":["saya", "我"],
    "ice":["ais", "冰"],
    "in":["di", "在"],
    "invited":["menjemput", "邀请了"],
    "is":["adalah", "是"],
    "it":["ia", "它"],
    "jackets":["jaket", "外套"],
    "joy":["kegembiraan", "快乐"],
    "keep":["simpan", "保持"],
    "kind":["baik", "善良"],
    "kindly":["dengan baik", "友善地"],
    "landed":["hinggap", "停下"],
    "last":["lepas", "上个"],
    "laughter":["tawa", "笑声"],
    "learned":["belajar", "学习了"],
    "leaves":["daun", "叶子"],
    "lesson":["pelajaran", "课"],
    "letter":["surat", "信"],
    "letters":["surat", "信"],
    "light":["lampu", "灯"],
    "like":["suka", "喜欢"],
    "likes":["suka", "喜欢"],
    "line":["barisan", "队伍"],
    "listening":["mendengar", "听"],
    "little":["kecil", "小"],
    "live":["tinggal", "住"],
    "long":["panjang", "长"],
    "looks":["kelihatan", "看起来"],
    "loud":["kuat", "大声"],
    "love":["sayang", "爱"],
    "lunch":["makan tengah hari", "午餐"],
    "made":["membuat", "做了"],
    "make":["membuat", "做"],
    "mangoes":["mangga", "芒果"],
    "mat":["tikar", "垫子"],
    "match":["perlawanan", "比赛"],
    "me":["saya", "我"],
    "meal":["hidangan", "一餐"],
    "mixed":["bercampur", "混合"],
    "models":["model", "模型"],
    "monkeys":["monyet", "猴子"],
    "month":["bulan", "月"],
    "movie":["wayang", "电影"],
    "museum":["muzium", "博物馆"],
    "must":["mesti", "必须"],
    "my":["saya", "我的"],
    "near":["dekat", "附近"],
    "neighbour":["jiran", "邻居"],
    "neighbours":["jiran", "邻居"],
    "nests":["sarang", "鸟巢"],
    "nice":["cantik", "好的"],
    "of":["bagi", "的"],
    "on":["di atas", "在上"],
    "opened":["membuka", "打开了"],
    "other":["lain", "其他"],
    "our":["kami", "我们的"],
    "outdoors":["di luar", "户外"],
    "outside":["di luar", "外面"],
    "painted":["mengecat", "漆了"],
    "painting":["melukis", "画画"],
    "paper":["kertas", "纸"],
    "parcels":["bungkusan", "包裹"],
    "party":["pesta", "派对"],
    "patiently":["dengan sabar", "耐心地"],
    "patients":["pesakit", "病人"],
    "pens":["pen", "笔"],
    "pet":["haiwan peliharaan", "宠物"],
    "photo":["gambar", "照片"],
    "photos":["gambar", "照片"],
    "picnics":["berkelah", "野餐"],
    "pictures":["gambar", "图画"],
    "pitch":["mendirikan", "搭"],
    "pitched":["mendirikan", "搭了"],
    "plants":["tumbuhan", "植物"],
    "plastic":["plastik", "塑料"],
    "played":["bermain", "玩了"],
    "please":["tolong", "请"],
    "politely":["dengan sopan", "有礼貌地"],
    "pool":["kolam", "泳池"],
    "posted":["menghantar", "寄了"],
    "postman":["posmen", "邮差"],
    "practices":["berlatih", "练习"],
    "pretty":["cantik", "漂亮"],
    "quickly":["dengan pantas", "很快地"],
    "quietly":["dengan tenang", "安静地"],
    "raining":["hujan", "下雨"],
    "reached":["sampai", "到达了"],
    "respect":["hormat", "尊敬"],
    "restaurant":["restoran", "餐厅"],
    "round":["bulat", "圆的"],
    "runner":["pelari", "跑者"],
    "runs":["berlari", "跑"],
    "safe":["selamat", "安全"],
    "safely":["dengan selamat", "安全地"],
    "sandwiches":["sandwic", "三明治"],
    "sang":["menyanyi", "唱了"],
    "sat":["duduk", "坐了"],
    "saved":["menyimpan", "存了"],
    "say":["berkata", "说"],
    "seashells":["kulit kerang", "贝壳"],
    "see":["nampak", "看见"],
    "set":["menyusun", "摆"],
    "she":["dia", "她"],
    "shelf":["rak", "架子"],
    "shelter":["tempat perlindungan", "收容所"],
    "shine":["bersinar", "闪耀"],
    "should":["perlu", "应该"],
    "showed":["menunjukkan", "展现了"],
    "single":["satu", "单"],
    "slowly":["perlahan", "慢慢地"],
    "smelled":["menghidu", "闻到了"],
    "snacks":["snek", "零食"],
    "soft":["lembut", "柔软"],
    "softly":["dengan lembut", "轻轻地"],
    "solved":["menyelesaikan", "解开了"],
    "song":["lagu", "歌"],
    "stamps":["setem", "邮票"],
    "stars":["bintang", "星星"],
    "started":["mula", "开始了"],
    "starts":["bermula", "开始"],
    "stay":["kekal", "保持"],
    "stirs":["mengacau", "搅拌"],
    "stopped":["berhenti", "停了"],
    "story":["cerita", "故事"],
    "strongly":["dengan kuat", "猛烈地"],
    "students":["murid", "学生"],
    "swimming":["berenang", "游泳"],
    "takes":["mengambil", "拍"],
    "tasty":["sedap", "好吃的"],
    "taught":["mengajar", "教了"],
    "teachers":["guru", "老师"],
    "team":["pasukan", "球队"],
    "teeth":["gigi", "牙齿"],
    "tell":["beritahu", "说"],
    "the":["itu", "这"],
    "their":["mereka", "他们的"],
    "then":["kemudian", "然后"],
    "there":["di sana", "那里"],
    "things":["benda", "事物"],
    "this":["ini", "这"],
    "through":["melalui", "穿过"],
    "tigers":["harimau", "老虎"],
    "time":["masa", "时间"],
    "times":["masa", "时候"],
    "to":["untuk", "去"],
    "together":["bersama", "一起"],
    "tonight":["malam ini", "今晚"],
    "took":["mengambil", "乘坐"],
    "top":["puncak", "顶部"],
    "town":["bandar", "城里"],
    "toy":["mainan", "玩具"],
    "toys":["mainan", "玩具"],
    "traffic":["lalu lintas", "交通"],
    "trains":["berlatih", "训练"],
    "trees":["pokok", "树"],
    "tricky":["rumit", "棘手"],
    "truth":["kebenaran", "实话"],
    "turn":["belok", "转"],
    "twenty":["dua puluh", "二十"],
    "umbrella":["payung", "雨伞"],
    "us":["kami", "我们"],
    "using":["menggunakan", "使用"],
    "vegetables":["sayur-sayuran", "蔬菜"],
    "visit":["melawat", "参观"],
    "visited":["melawat", "参观了"],
    "volunteer":["bersukarela", "当义工"],
    "wait":["tunggu", "等"],
    "waited":["menunggu", "等了"],
    "wake":["bangun", "醒来"],
    "wakes":["bangun", "起床"],
    "walls":["dinding", "墙"],
    "want":["mahu", "想"],
    "was":["adalah", "是"],
    "watched":["menonton", "看了"],
    "waters":["menyiram", "浇水"],
    "we":["kami", "我们"],
    "weather":["cuaca", "天气"],
    "weekend":["hujung minggu", "周末"],
    "weekends":["hujung minggu", "周末"],
    "weight":["berat", "体重"],
    "well":["baik", "好"],
    "went":["pergi", "去了"],
    "while":["semasa", "当"],
    "willing":["sudi", "乐意"],
    "wind":["angin", "风"],
    "with":["dengan", "和"],
    "won":["menang", "赢了"],
    "wore":["memakai", "穿了"],
    "work":["bekerja", "工作"],
    "works":["bekerja", "工作"],
    "world":["dunia", "世界"],
    "year":["tahun", "年"],
    "you":["anda", "你"],
    "do":["buat", "做"],
    "bedtime":["waktu tidur", "睡觉时间"],
    "gives":["memberi", "给"],
    "ocean":["lautan", "大海"],
    "many":["banyak", "很多"],
    "dancing":["menari", "跳舞"],
    "concert":["konsert", "音乐会"],
    "fixes":["membaiki","修理"],
    "clocks":["jam","钟表"],
    "bell":["loceng","铃"],
    "rings":["berbunyi","响"],
    "noon":["tengah hari","中午"],
    "sharpens":["mengasah","削尖"],
    "own":["sendiri","自己的"],
    "pupils":["murid-murid","学生"],
    "lends":["meminjamkan","借给"],
    "large":["besar","大"],
    "beak":["paruh","鸟嘴"],
    "goose":["angsa","鹅"],
    "follows":["mengikut","跟着"],
    "its":["nya","它的"],
    "chicks":["anak ayam","小鸡"],
    "these":["ini","这些"],
    "bean":["kacang","豆"],
    "sprouts":["tauge","芽"],
    "slices":["menghiris","切片"],
    "grandma":["nenek","奶奶"],
    "peels":["mengupas","剥皮"],
    "covers":["menyelaputi","覆盖"],
    "moves":["menggerakkan","移动"],
    "tail":["ekor","尾巴"],
    "shells":["kulit kerang","贝壳"],
    "lie":["terletak","躺着"],
    "holds":["memuatkan","装着"],
    "lemons":["lemon","柠檬"],
    "rock":["batu","石头"],
    "petals":["kelopak bunga","花瓣"],
    "into":["ke dalam","进去"],
    "easily":["dengan mudah","轻松地"],
    "passes":["melepasi","经过"],
    "pier":["jeti","码头"],
    "hangs":["tergantung","挂着"],
    "wipe":["mengelap","擦"],
    "plays":["memainkan","演奏"],
    "rests":["hinggap","停歇"],
    "planted":["menanam","种下"],
    "seed":["biji benih","种子"],
    "both":["kedua-dua","两个"],
    "windows":["tingkap","窗户"],
    "hung":["menggantung","挂"],
    "hook":["penyangkut","挂钩"],
    "borrowed":["meminjam","借"],
    "drew":["melukis","画"],
    "stamped":["mengecap","盖章"],
    "card":["kad","卡片"],
    "wiped":["mengelap","擦"],
    "welcome":["sambutan","欢迎"],
    "empty":["kosong","空的"],
    "atlas":["atlas","地图册"],
    "shows":["memaparkan","展示"],
    "knits":["mengait","编织"],
    "dad":["ayah","爸爸"],
    "fixed":["membaiki","修好"],
    "broken":["rosak","坏了的"],
    "tells":["memberitahu","告诉"],
    "gave":["memberi","给"],
    "sundays":["hari Ahad","星期天"],
    "lost":["kehilangan","弄丢"],
    "mum":["ibu","妈妈"],
    "keeps":["menyimpan","保存"],
    "album":["album","相册"],
    "chillies":["cili","辣椒"],
    "pots":["pasu","花盆"],
    "room":["bilik","房间"],
    "picked":["memilih","挑选"],
    "storybook":["buku cerita","故事书"],
    "perched":["hinggap","栖息"],
    "branch":["dahan","树枝"],
    "puppy":["anak anjing","小狗"],
    "chased":["mengejar","追赶"],
    "shook":["menggoncang","抖动"],
    "wet":["basah","湿的"],
    "feathers":["bulu","羽毛"],
    "crawled":["merangkak","爬"],
    "under":["di bawah","下面"],
    "gecko":["cicak","壁虎"],
    "hid":["bersembunyi","躲藏"],
    "behind":["di belakang","后面"],
    "nibbled":["menggigit","啃"],
    "those":["itu","那些"],
    "ants":["semut","蚂蚁"],
    "carried":["membawa","搬运"],
    "crumb":["cebis","面包屑"],
    "moved":["bergerak","移动"],
    "across":["merentasi","横过"],
    "sliced":["menghiris","切成片"],
    "jam":["jem","果酱"],
    "toast":["roti bakar","烤面包"],
    "steamed":["mengukus","蒸"],
    "potatoes":["ubi kentang","马铃薯"],
    "spilled":["tertumpah","洒了"],
    "onto":["ke atas","到上面"],
    "tray":["dulang","托盘"],
    "shared":["berkongsi","分享"],
    "bowl":["mangkuk","碗"],
    "washed":["membasuh","清洗"],
    "tastes":["terasa","尝起来"],
    "packed":["memasukkan","装进"],
    "grapes":["anggur","葡萄"],
    "flour":["tepung","面粉"],
    "peeled":["mengupas","剥"],
    "boiled":["rebus","煮熟的"],
    "eggs":["telur","鸡蛋"],
    "needs":["memerlukan","需要"],
    "batteries":["bateri","电池"],
    "stands":["berdiri","立着"],
    "cupboard":["almari","柜子"],
    "put":["meletakkan","放"],
    "towels":["tuala","毛巾"],
    "folded":["melipat","折"],
    "slipped":["tergelincir","滑落"],
    "off":["dari","离开"],
    "rang":["berbunyi","响了"],
    "inside":["di dalam","里面"],
    "drawer":["laci","抽屉"],
    "tightened":["mengetatkan","拧紧"],
    "loose":["longgar","松的"],
    "screw":["skru","螺丝"],
    "will":["akan","将要"],
    "not":["tidak","不"],
    "turned":["membelok","转"],
    "hallway":["ruang laluan","走廊"],
    "bends":["berliku","弯曲"],
    "found":["menjumpai","找到"],
    "smooth":["licin","光滑"],
    "broke":["patah","断了"],
    "raindrops":["titisan hujan","雨滴"],
    "cling":["melekat","粘着"],
    "web":["sarang labah-labah","蜘蛛网"],
    "smells":["berbau","闻起来"],
    "shadow":["bayang-bayang","影子"],
    "stretches":["memanjang","伸长"],
    "path":["laluan","小路"],
    "tiny":["kecil","很小的"],
    "grew":["tumbuh","长出"],
    "log":["kayu balak","木头"],
    "dry":["kering","干的"],
    "project":["projek","项目"],
    "hover":["berlegar","盘旋"],
    "above":["di atas","上方"],
    "gate":["pagar","大门"],
    "carries":["membawa","载着"],
    "bicycles":["basikal","脚踏车"],
    "leads":["menuju","通向"],
    "station":["stesen","车站"],
    "mirrors":["cermin","镜子"],
    "arrived":["tiba","到达"],
    "platform":["platform","站台"],
    "shaded":["teduh","有遮阳的"],
    "fastened":["memasang","系好"],
    "seat":["tempat duduk","座位"],
    "taxi":["teksi","出租车"],
    "cyclist":["penunggang basikal","骑车人"],
    "flat":["pancit","漏气的"],
    "tyre":["tayar","轮胎"],
    "lorry":["lori","小货车"],
    "tied":["mengikat","系"],
    "shoelaces":["tali kasut","鞋带"],
    "passed":["menghantar","传"],
    "players":["pemain","球员"],
    "stretched":["meregang","伸展"],
    "game":["perlawanan","比赛"],
    "jumped":["melompat","跳"],
    "over":["melepasi","越过"],
    "skipping":["melompat","跳绳"],
    "rope":["tali","绳子"],
    "coach":["jurulatih","教练"],
    "twice":["dua kali","两次"],
    "turns":["giliran","轮次"],
    "numbered":["bernombor","带号码的"],
    "shirts":["baju","衣服"],
    "hit":["terkena","撞上"],
    "wooden":["kayu","木制的"],
    "practice":["latihan","训练"],
    "swimmer":["perenang","游泳选手"],
    "touched":["menyentuh","碰到"],
    "stained":["mengotorkan","弄脏"],
    "apron":["apron","围裙"],
    "shaped":["membentuk","捏成"],
    "clay":["tanah liat","黏土"],
    "cardboard":["kadbod","硬纸板"],
    "praised":["memuji","表扬"],
    "returned":["memulangkan","归还"],
    "sorted":["menyusun","整理"],
    "notes":["nota","笔记"],
    "reading":["bacaan","阅读"],
    "poster":["poster","海报"],
    "that":["yang","那个"],
    "explains":["menerangkan","说明"],
    "offered":["menghulurkan","递给"],
    "had":["mempunyai","有"],
    "leaked":["bocor","漏了"],
    "grandpa":["datuk","爷爷"],
    "so":["supaya","好让"],
    "baby":["bayi","宝宝"],
    "could":["dapat","能够"],
    "dived":["menyelam","潜入"],
    "again":["semula","再次"],
    "paws":["kaki","爪子"],
    "brought":["membawa","带来"],
    "fig":["buah ara","无花果"],
    "waiting":["menunggu","等候"],
    "nest":["sarang","鸟巢"],
    "without":["tanpa","没有"],
    "touching":["menyentuh","碰"],
    "delicate":["halus","纤细"],
    "wings":["sayap","翅膀"],
    "wanted":["mahu","想要"],
    "used":["menggunakan","使用"],
    "measuring":["mengukur","量"],
    "batch":["adunan","一批"],
    "enough":["mencukupi","足够"],
    "until":["sehingga","直到"],
    "crackers":["keropok","饼干"],
    "cooled":["sejuk","凉了"],
    "chalkboards":["papan tulis","黑板"],
    "began":["mula","开始"],
    "hanging":["menyidai","晾"],
    "gardener":["tukang kebun","园丁"],
    "fallen":["gugur","落下的"],
    "beneath":["di bawah","在下面"],
    "soil":["tanah","土壤"],
    "moist":["lembap","湿润"],
    "rose":["naik","上涨"],
    "sandbank":["beting pasir","沙洲"],
    "disappeared":["hilang","消失了"],
    "would":["akan","会"],
    "get":["mendapat","得到"],
    "sunlight":["cahaya matahari","阳光"],
    "guide":["pemandu pelancong","导游"],
    "anyone":["sesiapa","任何人"],
    "boarded":["menaiki","上船"],
    "passenger":["penumpang","乘客"],
    "stepped":["melangkah","迈步"],
    "back":["balik","返回"],
    "getting":["semakin","越来越"],
    "stronger":["lebih kuat","更强"],
    "tape":["pita ukur","卷尺"],
    "check":["menyemak","检查"],
    "whether":["sama ada","是否"],
    "fit":["muat","放得下"],
    "youngest":["paling muda","最年轻的"],
    "musician":["pemuzik","乐手"],
    "whenever":["setiap kali","每当"],
    "conductor":["konduktor","指挥"],
    "nodded":["mengangguk","点头"],
    "study":["mengkaji","研究"],
    "craters":["kawah","环形山"],
    "lunar":["bulan","月亮的"],
    "eclipse":["gerhana","食"],
    "volunteers":["sukarelawan","志愿者"],
    "rinsed":["membilas","冲洗"],
    "jars":["balang","罐子"],
    "placing":["meletakkan","放置"],
    "them":["mereka","它们"],
    "special":["khas","专用的"],
    "bin":["tong","桶"],
    "goalkeeper":["penjaga gol","守门员"],
    "heading":["menuju","朝向"],
    "towards":["ke arah","向着"],
    "mistake":["kesilapan","错误"],
    "first":["pertama","第一"],
    "layer":["lapisan","层"],
    "dried":["kering","干了"],
    "did":["buat","做"],
    "recognise":["mengenali","认出"],
    "word":["perkataan","词语"],
    "group":["kumpulan","小组"],
    "labelled":["melabelkan","贴标签"],
    "nobody":["tiada sesiapa","没有人"],
    "desks":["meja","书桌"],
    "activity":["aktiviti","活动"],
    "aside":["ke tepi","放在一边"],
    "requested":["diminta","要求的"],
    "arrows":["anak panah","箭头"],
    "which":["yang mana","哪个"],
    "way":["arah","方向"],
    "flowed":["mengalir","流动"],
    "chose":["memilih","选了"],
    "shorter":["lebih pendek","比较短"],
    "closing":["ditutup","关门"],
    "soon":["tidak lama lagi","快要"],
    "clapped":["bertepuk tangan","拍手"],
    "puppet":["boneka","木偶"],
    "appeared":["muncul","出现"],
    "rewrote":["menulis semula","重写"],
    "title":["tajuk","标题"],
    "be":["menjadi","是"],
    "afar":["jauh","远处"],
    "lowered":["menurunkan","放下"],
    "blinds":["bidai","百叶窗"],
    "screen":["skrin","屏幕"],
    "clearly":["dengan jelas","清楚地"],
    "date":["tarikh","日期"],
    "sending":["menghantar","寄出"],
    "invitations":["kad jemputan","邀请卡"],
    "wrapped":["membalut","包好"],
    "cups":["cawan","杯子"],
    "they":["mereka","它们"],
    "village":["kampung","村子"],
    "gloves":["sarung tangan","手套"],
    "mine":["milik saya","我的"],
    "were":["ialah","是"],
    "still":["masih","仍然"],
    "called":["menelefon","打电话"],
    "guests":["tetamu","客人"],
    "gone":["pulang","离开了"],
    "kept":["menyimpan","留着"],
    "store":["menyimpan","存放"],
    "buttons":["butang","纽扣"],
    "held":["memegang","拿着"],
    "torch":["lampu suluh","手电筒"],
    "repaired":["membaiki","修好了"],
    "come":["datang","来"],
    "crying":["menangis","哭"],
    "hum":["bersenandung","哼歌"],
    "wrote":["menulis","写"],
    "names":["nama","名字"],
    "packages":["bungkusan","包裹"],
    "apart":["berasingan","分开"],
    "walking":["berjalan","走"],
    "busy":["sibuk","繁忙"],
    "stayed":["tinggal","待着"],
    "owner":["tuan","主人"],
    "came":["datang","回来"],
    "scurried":["berlari","快步跑"],
    "frogs":["katak","青蛙"],
    "became":["menjadi","变得"],
    "quiet":["senyap","安静"],
    "crossed":["melintasi","掠过"],
    "heron":["burung pucung","鹭鸟"],
    "stood":["berdiri","站着"],
    "swam":["berenang","游"],
    "past":["melintas","经过"],
    "ducklings":["anak itik","小鸭"],
    "followed":["mengikut","跟着"],
    "though":["walaupun","虽然"],
    "muddy":["berlumpur","泥泞的"],
    "puddle":["lopak air","水坑"],
    "poked":["menghulurkan","伸出"],
    "pulled":["menarik","拉"],
    "rolled":["bergolek","滚"],
    "distance":["jarak","距离"],
    "timer":["pemasa","计时器"],
    "covered":["menutup","盖好"],
    "flies":["lalat","苍蝇"],
    "added":["menambah","加了"],
    "too":["terlalu","太"],
    "thick":["pekat","浓的"],
    "poured":["menuangkan","倒"],
    "batter":["adunan","面糊"],
    "teaspoon":["sudu teh","茶匙"],
    "cool":["sejuk","变凉"],
    "spreading":["menyapu","涂抹"],
    "bananas":["pisang","香蕉"],
    "already":["sudah","已经"],
    "equal":["sama","相同"],
    "pieces":["potongan","块"],
    "same":["sama","一样"],
    "amount":["jumlah","数量"],
    "cooker":["periuk nasi elektrik","电饭锅"],
    "clicked":["berbunyi","发出轻响"],
    "ready":["siap","准备好了"],
    "closed":["menutup","盖上"],
    "lid":["penutup","盖子"],
    "out":["keluar","出来"],
    "crabs":["ketam","螃蟹"],
    "goes":["surut","退去"],
    "wilt":["layu","枯萎"],
    "hear":["mendengar","听见"],
    "windbreak":["penghadang angin","挡风板"],
    "planting":["menanam","种植"],
    "young":["muda","幼小的"],
    "puddles":["lopak air","水坑"],
    "lasted":["bertahan","持续"],
    "longer":["lebih lama","更久"],
    "cast":["menjatuhkan","投下"],
    "gust":["angin kencang","阵风"],
    "heavier":["lebih lebat","更大"],
    "loosely":["dengan longgar","松松地"],
    "stem":["batang","茎"],
    "rainwater":["air hujan","雨水"],
    "weakened":["reda","减弱"],
    "dark":["gelap","暗的"],
    "clouds":["awan","云"],
    "drifted":["berarak","飘移"],
    "street":["jalan","街道"],
    "slowed":["memperlahankan","放慢"],
    "approached":["menghampiri","靠近"],
    "just":["tepat","刚好"],
    "doors":["pintu","门"],
    "jetty":["jeti","码头"],
    "calmer":["lebih tenang","更平静"],
    "asked":["meminta","问"],
    "directions":["arah","方向"],
    "never":["belum pernah","从来没有"],
    "headlights":["lampu hadapan","车头灯"],
    "thicker":["lebih tebal","更浓"],
    "number":["nombor","号码"],
    "string":["tali","细绳"],
    "route":["laluan","路线"],
    "workers":["pekerja","工人"],
    "repairing":["membaiki","修理"],
    "teammate":["rakan sepasukan","队友"],
    "clearer":["lebih jelas","更清楚"],
    "shot":["jaringan","射门"],
    "indoors":["di dalam bangunan","室内"],
    "changed":["menukar","更换"],
    "next":["seterusnya","下一个"],
    "teams":["pasukan","队伍"],
    "know":["tahu","知道"],
    "runners":["pelari","跑步者"],
    "steps":["langkah","步子"],
    "track":["trek","跑道"],
    "slippery":["licin","滑的"],
    "rested":["berehat","休息"],
    "completing":["menamatkan","完成"],
    "laps":["pusingan","圈"],
    "playing":["bermain","玩"],
    "although":["walaupun","虽然"],
    "scored":["menjaringkan","进球"],
    "practised":["berlatih","练习"],
    "serves":["servis","发球"],
    "matched":["menyerupai","相配"],
    "stage":["pentas","舞台"],
    "let":["membiarkan","让"],
    "attaching":["melekatkan","贴上"],
    "ribbons":["reben","丝带"],
    "model":["model","模型"],
    "drummer":["pemain dram","鼓手"],
    "paused":["berhenti seketika","停了一下"],
    "steady":["tetap","稳稳地"],
    "picture":["gambar","图画"],
    "potter":["pembuat tembikar","陶艺师"],
    "stick":["melekat","粘住"],
    "dragon":["naga","龙"],
    "by":["dengan","通过"],
    "adding":["menambah","加上"],
    "sheets":["helai","张"],
    "audience":["penonton","观众"],
    "laughed":["ketawa","笑了"],
    "backwards":["terbalik","反过来"],
    "band":["kumpulan muzik","乐队"],
    "rehearsed":["berlatih","排练"],
    "several":["beberapa","几个"],
    "missed":["terlepas","错过"],
    "beat":["rentak","拍子"],
    "solar":["matahari","太阳的"],
    "recorded":["merekodkan","记录"],
    "nights":["malam","夜晚"],
    "porch":["anjung","门廊"],
    "more":["lebih banyak","更多"],
  },
  ms:{
    "sukan":["sports", "运动"],
    "seronok":["fun", "好玩"],
    "bergunting":["get a haircut", "理发"],
    "naik":["ride/board", "搭乘"],
    "pegang":["hold", "拿着"],
    "memenangi":["win", "赢"],
    "perlumbaan":["race", "比赛"],
    "berganti-ganti":["relay", "接力"],
    "kemas":["neat", "整齐"],
    "kanak-kanak":["children", "孩子们"],
    "ada":["have/there is", "有"],
    "adalah":["is/are", "是"],
    "adik":["younger sibling", "弟弟妹妹"],
    "aiskrim":["ice cream", "冰淇淋"],
    "ali":["Ali (name)", "阿里"],
    "angin":["wind", "风"],
    "antara":["between", "之间"],
    "awal":["early", "早"],
    "ayahnya":["his/her father", "他的爸爸"],
    "badan":["body", "身体"],
    "bahagia":["happy", "快乐"],
    "baharu":["new", "新的"],
    "baik":["good/kind", "好"],
    "bandar":["town", "城镇"],
    "bapa":["father", "爸爸"],
    "basuh":["wash", "洗"],
    "bawa":["bring", "带"],
    "beg":["bag", "书包"],
    "bekerja":["work", "工作"],
    "belas":["-teen", "十几"],
    "belok":["turn", "转弯"],
    "benar":["true", "真的"],
    "berani":["brave", "勇敢"],
    "berat":["heavy/weight", "重"],
    "berbentuk":["shaped like", "形状是"],
    "berkata":["say", "说"],
    "berkelah":["picnic", "野餐"],
    "bermula":["begin", "开始"],
    "berpasir":["sandy", "多沙的"],
    "bersama":["together", "一起"],
    "bersama-sama":["together", "一起"],
    "bersenam":["exercise", "运动"],
    "bersinar":["shine", "闪耀"],
    "bersukarela":["volunteer", "当义工"],
    "berterima":["thank", "感谢"],
    "bertiup":["blow", "吹"],
    "berwarna":["coloured", "有颜色的"],
    "berwarna-warni":["colourful", "五彩的"],
    "biji":["seed/piece", "颗"],
    "biliknya":["his/her room", "他的房间"],
    "binaannya":["his/her building", "他的积木"],
    "bintang-bintang":["stars", "星星"],
    "boleh":["can", "可以"],
    "bot":["boat", "船"],
    "buah-buahan":["fruits", "水果"],
    "budak":["child", "孩子"],
    "bulat":["round", "圆的"],
    "bumi":["earth", "地球"],
    "bunga-bunga":["flowers", "花"],
    "bungkusan":["parcel", "包裹"],
    "burung-burung":["birds", "鸟"],
    "cakap":["speak", "说"],
    "cerita":["story", "故事"],
    "comel":["cute", "可爱"],
    "cuaca":["weather", "天气"],
    "dan":["and", "和"],
    "dapat":["get/can", "得到"],
    "dari":["from", "从"],
    "daun-daun":["leaves", "树叶"],
    "dekat":["near", "附近"],
    "dengan":["with", "和"],
    "di":["at/in", "在"],
    "dia":["he/she", "他/她"],
    "dibakar":["baked/grilled", "烤的"],
    "dihiasi":["decorated", "被装饰"],
    "dunia":["world", "世界"],
    "gambar":["picture", "图画"],
    "giliran":["turn", "轮到"],
    "goreng":["fried", "炒"],
    "gosok":["rub/brush", "刷"],
    "guru":["teacher", "老师"],
    "haiwannya":["his/her animals", "他的动物"],
    "hari":["day", "天"],
    "hidu":["smell", "闻"],
    "hinggap":["perch/land", "停在"],
    "hormati":["respect", "尊敬"],
    "hujung":["end", "尾"],
    "ia":["it", "它"],
    "ini":["this", "这"],
    "isyarat":["signal", "信号"],
    "itu":["that/the", "那"],
    "jadi":["become/so", "成为"],
    "jadinya":["become", "成为"],
    "jambu":["guava", "番石榴"],
    "jiran":["neighbour", "邻居"],
    "jiran-jiran":["neighbours", "邻居们"],
    "juga":["also", "也"],
    "kali":["time (occasion)", "次"],
    "kami":["we/us", "我们"],
    "kari":["curry", "咖喱"],
    "kartun":["cartoon", "卡通"],
    "kasih":["love/thanks", "爱"],
    "kawan-kawan":["friends", "朋友们"],
    "kawannya":["his/her friend", "他的朋友"],
    "ke":["to", "到"],
    "kebajikan":["charity", "慈善"],
    "kebakaran":["fire", "火灾"],
    "keberanian":["courage", "勇气"],
    "kebersihan":["cleanliness", "清洁"],
    "kekal":["remain", "保持"],
    "kelas":["class", "班"],
    "keledar":["helmet", "头盔"],
    "kelihatan":["look/appear", "看起来"],
    "kemudian":["then", "然后"],
    "kencang":["strong", "强"],
    "kepada":["to", "给"],
    "kerana":["because", "因为"],
    "kerang":["shell", "贝壳"],
    "keranjang":["basket", "篮子"],
    "kerja":["work", "工作"],
    "kertas":["paper", "纸"],
    "kesihatan":["health", "健康"],
    "komik":["comic", "漫画"],
    "kulit":["skin/shell", "皮"],
    "lagu":["song", "歌"],
    "lain":["other", "其他"],
    "lantai":["floor", "地板"],
    "lapang":["free", "空闲"],
    "lapangan":["field", "场"],
    "latihan":["practice/drill", "练习"],
    "lebat":["heavy", "大"],
    "lelaki":["male", "男"],
    "lembut":["soft/gentle", "柔软"],
    "lepas":["past/after", "过"],
    "lihat":["see", "看"],
    "luar":["outside", "外面"],
    "lukis":["draw", "画"],
    "lukisan":["drawing", "图画"],
    "mahu":["want", "想"],
    "main":["play", "玩"],
    "mainan":["toy", "玩具"],
    "makanan":["food", "食物"],
    "mangkuk":["bowl", "碗"],
    "masa":["time", "时间"],
    "mekar":["bloom", "盛开"],
    "melalui":["through", "通过"],
    "melawat":["visit", "参观"],
    "memakai":["wear", "穿"],
    "membeli":["buy", "买"],
    "membentang":["spread", "铺开"],
    "memberus":["brush", "刷"],
    "membuat":["make", "做"],
    "memenuhi":["fill", "充满"],
    "memeriksa":["check", "检查"],
    "meminjam":["borrow", "借"],
    "mempunyai":["have", "拥有"],
    "menaiki":["ride/board", "乘"],
    "mendaki":["climb", "爬"],
    "menderma":["donate", "捐"],
    "mendirikan":["set up", "搭"],
    "menerbangkan":["fly (a kite)", "放飞"],
    "mengalir":["flow", "流"],
    "menghormati":["respect", "尊敬"],
    "mengitar":["recycle", "回收"],
    "meniup":["blow", "吹"],
    "menjadi":["become", "成为"],
    "menjaga":["take care of", "照顾"],
    "menjemput":["invite", "邀请"],
    "menolong":["help", "帮助"],
    "menunggu":["wait", "等"],
    "menyimpan":["keep/save", "存"],
    "menyusun":["arrange", "摆"],
    "meraikan":["celebrate", "庆祝"],
    "merosakkan":["damage", "破坏"],
    "mesra":["friendly", "友善"],
    "minuman":["drink", "饮料"],
    "model":["model", "模型"],
    "monyet-monyet":["monkeys", "猴子"],
    "muka":["face", "脸"],
    "mula":["start", "开始"],
    "musim":["season", "季节"],
    "muzium":["museum", "博物馆"],
    "nampak":["see", "看见"],
    "negara":["country", "国家"],
    "orang":["person", "人"],
    "pada":["at/on", "在"],
    "panjang":["long", "长"],
    "pasukan":["team", "球队"],
    "pawagam":["cinema", "电影院"],
    "payung":["umbrella", "雨伞"],
    "pelajaran":["lesson", "课"],
    "pelari":["runner", "跑者"],
    "pelbagai":["various", "各种"],
    "peliharaan":["pet", "宠物"],
    "pendakian":["climb", "攀登"],
    "penerbangan":["flight", "航班"],
    "penuh":["full", "满"],
    "perlawanan":["match", "比赛"],
    "perlindungan":["shelter", "庇护"],
    "permainan":["game", "游戏"],
    "pesakit":["patient", "病人"],
    "pesta":["party", "派对"],
    "plastik":["plastic", "塑料"],
    "posmen":["postman", "邮差"],
    "pukul":["o'clock", "点钟"],
    "puluh":["tens", "十"],
    "puncak":["peak", "山顶"],
    "rak":["shelf", "架子"],
    "rakan":["friend", "朋友"],
    "rakan-rakan":["friends", "朋友们"],
    "rasa":["feel", "感到"],
    "restoran":["restaurant", "餐厅"],
    "rumput":["grass", "草"],
    "sabar":["patient", "耐心"],
    "saling":["each other", "互相"],
    "sama":["same", "相同"],
    "sampai":["arrive", "到达"],
    "sarang":["nest", "鸟巢"],
    "sarapan":["breakfast", "早餐"],
    "saya":["I/my", "我"],
    "sayang":["love", "爱"],
    "sayur-sayuran":["vegetables", "蔬菜"],
    "sebagai":["as", "作为"],
    "sebelum":["before", "之前"],
    "sebuah":["a (one)", "一个"],
    "sedang":["currently", "正在"],
    "sedikit":["a little", "一点"],
    "seekor":["a (animal)", "一只"],
    "segar":["fresh", "新鲜"],
    "sekarang":["now", "现在"],
    "sekelas":["classmate", "同班"],
    "sekeliling":["around", "周围"],
    "sekitar":["around", "周围"],
    "selalu":["always", "总是"],
    "selamat":["safe", "安全"],
    "selekoh":["corner", "转角"],
    "selepas":["after", "之后"],
    "selesaikan":["solve", "解决"],
    "semasa":["during", "在期间"],
    "semua":["all", "所有"],
    "semula":["again", "再次"],
    "sentiasa":["always", "总是"],
    "seorang":["a (person)", "一位"],
    "sepak":["kick", "踢"],
    "siapkan":["finish", "完成"],
    "snek":["snack", "零食"],
    "sopan":["polite", "有礼貌"],
    "sudi":["willing", "乐意"],
    "suka":["like", "喜欢"],
    "sukar":["difficult", "困难"],
    "surat":["letter", "信"],
    "susah":["difficult", "困难"],
    "tahun":["year", "年"],
    "tawa":["laughter", "笑声"],
    "tempat":["place", "地方"],
    "tengah":["middle", "中间"],
    "tentang":["about", "关于"],
    "tepi":["side", "旁边"],
    "terang":["bright", "明亮"],
    "terbangkan":["fly", "放飞"],
    "terima":["receive", "接受"],
    "terus":["straight", "直走"],
    "tikar":["mat", "垫子"],
    "tonton":["watch", "看"],
    "tua":["old", "老"],
    "tumbuh":["grow", "生长"],
    "tunggu":["wait", "等"],
    "turun":["fall/descend", "下"],
    "udara":["air", "空气"],
    "untuk":["for", "为了"],
    "waktu":["time", "时候"],
    "walaupun":["although", "虽然"],
    "warna":["colour", "颜色"],
    "wau":["kite", "风筝"],
    "wayang":["movie", "电影"],
    "yang":["that/which", "的"],
    "sungguh":["really", "真的"],
    "buat":["do/make", "做"],
    "lautan":["ocean", "大海"],
    "banyak":["many", "很多"],
    "konsert":["concert", "音乐会"],
    "loceng":["bell","铃"],
    "berbunyi":["to ring","响"],
    "mengasah":["to sharpen","削尖"],
    "pensil":["pencil","铅笔"],
    "miliknya":["his/hers","他的"],
    "murid-murid":["pupils","学生们"],
    "beratur":["to line up","排队"],
    "senyap":["quiet","安静"],
    "pembarisnya":["his ruler","他的尺子"],
    "enggang":["hornbill","犀鸟"],
    "paruh":["beak","鸟嘴"],
    "anak-anaknya":["its young","它的孩子"],
    "terasa":["tastes/feels","尝起来"],
    "menghiris":["to slice","切片"],
    "sebiji":["one (fruit)","一个（果子）"],
    "limau":["lime/citrus","柑橘"],
    "bali":["pomelo","柚子"],
    "menyelaputi":["to cover","覆盖"],
    "sepoi-sepoi":["gentle breeze","微风"],
    "menggerakkan":["to move","吹动"],
    "ekor":["tail","尾巴"],
    "memuatkan":["to hold","装着"],
    "lemon":["lemon","柠檬"],
    "mengisi":["to fill","装满"],
    "pakis":["fern","蕨类"],
    "kelopak":["petal","花瓣"],
    "berhampiran":["near","附近"],
    "perahu":["boat","船"],
    "melepasi":["to pass","驶过"],
    "jeti":["pier","码头"],
    "senduk":["ladle","汤勺"],
    "tergantung":["hanging","挂着"],
    "mengelap":["to wipe","擦"],
    "alas":["mat","垫子"],
    "kedua-dua":["both","两个"],
    "menggantung":["to hang","挂"],
    "begnya":["her bag","她的书包"],
    "penyangkut":["hook","挂钩"],
    "mengecap":["to stamp","盖章"],
    "kad":["card","卡片"],
    "papan":["board","板"],
    "menyanyikan":["to sing","唱"],
    "sambutan":["welcome","欢迎"],
    "kosong":["empty","空的"],
    "atlas":["atlas","地图册"],
    "memaparkan":["to show","展示"],
    "mak":["mother","妈妈"],
    "cik":["aunt","阿姨"],
    "mengait":["to knit","编织"],
    "sehelai":["one (piece)","一条"],
    "rosak":["broken","坏了的"],
    "bercerita":["to tell a story","讲故事"],
    "sekeping":["one (piece)","一张"],
    "kehilangan":["to lose","弄丢"],
    "sarung":["cover/case","套子"],
    "kirinya":["his left","他的左边"],
    "album":["album","相册"],
    "pak":["uncle","叔叔"],
    "cili":["chilli","辣椒"],
    "pasu":["flower pot","花盆"],
    "bilik":["room","房间"],
    "bercuti":["on holiday","度假"],
    "dahan":["branch","树枝"],
    "anak":["child","孩子"],
    "ekornya":["its tail","它的尾巴"],
    "sendiri":["own","自己"],
    "bulunya":["its feathers","它的羽毛"],
    "basah":["wet","湿的"],
    "bersembunyi":["to hide","躲藏"],
    "belakang":["behind","后面"],
    "menggigit":["to bite","啃"],
    "sebatang":["one (stick)","一根"],
    "lobak":["carrot","胡萝卜"],
    "pipit":["sparrow","麻雀"],
    "bergantung":["to hang","倒挂"],
    "semut-semut":["ants","蚂蚁"],
    "secebis":["a crumb","一小块"],
    "bergerak":["to move","移动"],
    "merentasi":["to cross","横过"],
    "jem":["jam","果酱"],
    "bakarnya":["toasted","烤过的"],
    "mengukus":["to steam","蒸"],
    "ubi":["tuber","薯"],
    "keledek":["sweet potato","番薯"],
    "tertumpah":["spilled","洒了"],
    "dulang":["tray","托盘"],
    "semangkuk":["a bowl of","一碗"],
    "agak":["rather","有点"],
    "memasukkan":["to put in","放进"],
    "bekas":["container","容器"],
    "mencampurkan":["to mix","混合"],
    "tepung":["flour","面粉"],
    "rebus":["boiled","煮熟的"],
    "memerlukan":["to need","需要"],
    "bateri":["battery","电池"],
    "almari":["cupboard","柜子"],
    "terjatuh":["to fall off","掉落"],
    "ketika":["when","当"],
    "stoking":["socks","袜子"],
    "laci":["drawer","抽屉"],
    "mengetatkan":["to tighten","拧紧"],
    "skru":["screw","螺丝"],
    "longgar":["loose","松的"],
    "tidak":["no/not","不"],
    "ditutup":["to be closed","被关上"],
    "memadamkan":["to turn off","关掉"],
    "ruang":["space/room","空间"],
    "laluan":["passage/path","通道"],
    "berliku":["to wind","弯曲"],
    "mengelilingi":["to go around","绕过"],
    "menjumpai":["to find","找到"],
    "seketul":["one (lump)","一块"],
    "licin":["smooth/slippery","光滑"],
    "patah":["snapped","断了"],
    "ditiup":["blown","被吹"],
    "titisan":["drop","水滴"],
    "melekat":["to stick","粘着"],
    "berbau":["to smell","闻起来"],
    "bayang-bayang":["shadow","影子"],
    "memanjang":["to lengthen","伸长"],
    "kayu":["wood","木头"],
    "balak":["log","原木"],
    "mengumpulkan":["to collect","收集"],
    "kering":["dry","干的"],
    "projek":["project","项目"],
    "berlegar":["to hover","盘旋"],
    "menyeberangi":["to cross","横渡"],
    "menuju":["heading to","通向"],
    "stesen":["station","车站"],
    "sisi":["side","侧面"],
    "api":["fire","火"],
    "platform":["platform","站台"],
    "perhentian":["stop","停靠站"],
    "teduh":["shaded","有遮阳的"],
    "memasang":["to fasten","系上"],
    "tali":["rope","绳子"],
    "pinggang":["waist","腰"],
    "keledarnya":["her seat belt","她的安全带"],
    "teksi":["taxi","出租车"],
    "membelok":["to turn","转弯"],
    "penunggang":["rider","骑车人"],
    "tayar":["tyre","轮胎"],
    "pancit":["flat (tyre)","漏气"],
    "lori":["lorry","小货车"],
    "kotak-kotak":["boxes","箱子"],
    "mengikat":["to tie","系"],
    "kasutnya":["his shoes","他的鞋"],
    "para":["the (plural)","各位"],
    "pemain":["player","球员"],
    "regangan":["stretching","伸展"],
    "jurulatih":["coach","教练"],
    "wiselnya":["her whistle","她的哨子"],
    "bergilir-gilir":["to take turns","轮流"],
    "bernombor":["numbered","带号码的"],
    "terkena":["to be hit","撞上"],
    "perenang":["swimmer","游泳选手"],
    "mengotorkan":["to stain","弄脏"],
    "apron":["apron","围裙"],
    "membentuk":["to shape","捏成"],
    "tanah":["soil","泥土"],
    "liat":["clay","黏土"],
    "menggunting":["to cut","剪"],
    "bentuk":["shape","形状"],
    "daripada":["from","从"],
    "kadbod":["cardboard","硬纸板"],
    "memuji":["to praise","表扬"],
    "memulangkan":["to return","归还"],
    "dipinjamnya":["borrowed","借来的"],
    "nota":["notes","笔记"],
    "mereka":["they/their","他们"],
    "bacaan":["reading","阅读"],
    "poster":["poster","海报"],
    "dibuat":["made","制作的"],
    "oleh":["by","由"],
    "menerangkan":["to explain","说明"],
    "cara":["how/way","方法"],
    "benih":["seed","种子"],
    "menghulurkan":["to hand over","递给"],
    "bocor":["leaked","漏了"],
    "memperlahankan":["to slow down","调低"],
    "bunyi":["sound","声音"],
    "supaya":["so that","好让"],
    "bayi":["baby","宝宝"],
    "apabila":["when","当"],
    "terlepas":["slipped away","滑脱"],
    "cengkamannya":["its grip","它的爪"],
    "ara":["fig","无花果"],
    "tanpa":["without","没有"],
    "sayapnya":["its wings","它的翅膀"],
    "halus":["delicate/fine","纤细"],
    "penyukat":["measuring cup","量杯"],
    "adunan":["batter/mixture","面糊"],
    "mengandungi":["contains","含有"],
    "mencukupi":["enough","足够"],
    "sehingga":["until","直到"],
    "keropok":["crackers","饼干"],
    "beras":["rice","米"],
    "tulis":["write","写"],
    "keadaan":["condition","情况"],
    "menyidai":["to hang out clothes","晾"],
    "membiarkan":["to let","让"],
    "gugur":["fallen","落下的"],
    "tanahnya":["its soil","它的土壤"],
    "pasang":["rising tide","涨"],
    "begitu":["so","那么"],
    "cepat":["quickly","快"],
    "beting":["sandbank","沙洲"],
    "cahaya":["light","光"],
    "pelancong":["tourist","游客"],
    "sesiapa":["anyone","任何人"],
    "pun":["too/any","也"],
    "penumpang":["passenger","乘客"],
    "beredar":["to move away","走开"],
    "berpatah":["to turn back","掉头"],
    "balik":["back","回"],
    "semakin":["getting more","越来越"],
    "pita":["tape","带子"],
    "ukur":["measure","测量"],
    "memastikan":["to make sure","确认"],
    "muat":["to fit","放得下"],
    "sementara":["while","同时"],
    "lelakinya":["her brother","她的弟弟"],
    "pemuzik":["musician","乐手"],
    "paling":["most","最"],
    "muda":["young","年轻"],
    "konduktor":["conductor","指挥"],
    "mengkaji":["to study","研究"],
    "kawah":["crater","环形山"],
    "rupa":["look/appearance","样子"],
    "gerhana":["eclipse","食"],
    "sukarelawan":["volunteers","志愿者"],
    "membilas":["to rinse","冲洗"],
    "balang":["jar","罐子"],
    "memasukkannya":["to put them in","把它们放进去"],
    "tong":["bin","桶"],
    "khas":["special","专用的"],
    "penjaga":["keeper","守卫"],
    "menerkam":["to lunge","扑救"],
    "penjuru":["corner","角落"],
    "bahagian":["part","部分"],
    "tersilap":["mistaken","画错的"],
    "setelah":["after","之后"],
    "lapisan":["layer","层"],
    "pertama":["first","第一"],
    "menyemak":["to check","检查"],
    "mengenali":["to recognise","认出"],
    "perkataan":["word","词语"],
    "kumpulan":["group","小组"],
    "melabelkan":["to label","贴标签"],
    "tiada":["no/none","没有"],
    "tertukar":["mixed up","拿错"],
    "merapatkan":["to move together","拼在一起"],
    "meja-meja":["desks","桌子"],
    "aktiviti":["activity","活动"],
    "berkumpulan":["in a group","小组的"],
    "mengasingkan":["to set aside","留出"],
    "diminta":["requested","要求的"],
    "panah":["arrow","箭"],
    "arah":["direction","方向"],
    "aliran":["flow","水流"],
    "lebih":["more","更"],
    "akan":["will","将要"],
    "lagi":["more/again","再"],
    "bertepuk":["to clap","拍"],
    "boneka":["puppet","木偶"],
    "muncul":["to appear","出现"],
    "posternya":["his poster","他的海报"],
    "tajuknya":["its title","它的标题"],
    "dibaca":["to be read","被读"],
    "jauh":["far","远处"],
    "menurunkan":["to lower","放下"],
    "bidai":["blinds","百叶窗"],
    "skrin":["screen","屏幕"],
    "jelas":["clear","清楚"],
    "tarikh":["date","日期"],
    "jemputan":["invitation","邀请"],
    "khabar":["news","新闻"],
    "pecah":["to break","碎"],
    "kampungnya":["her village","她的村子"],
    "memberikan":["to give","给"],
    "tangannya":["his hands","他的手"],
    "masih":["still","仍然"],
    "pulang":["to go home","回家"],
    "butang":["button","纽扣"],
    "suluh":["torch","手电筒"],
    "bersenandung":["to hum","哼歌"],
    "nama":["name","名字"],
    "membezakan":["to tell apart","分辨"],
    "sibuk":["busy","繁忙"],
    "tuannya":["its owner","它的主人"],
    "dinyalakan":["switched on","被打开"],
    "katak-katak":["frogs","青蛙"],
    "bayang":["shadow","影子"],
    "melintasi":["to cross","掠过"],
    "pucung":["heron","鹭鸟"],
    "diam":["still/quiet","不动"],
    "anak-anak":["young ones","小动物"],
    "induknya":["its mother","它的妈妈"],
    "berlumpur":["muddy","泥泞的"],
    "lopak":["puddle","水坑"],
    "kepalanya":["its head","它的头"],
    "memakan":["to eat","吃"],
    "badannya":["its body","它的身体"],
    "cangkerang":["shell","壳"],
    "bergolek":["to roll","滚"],
    "menjauh":["to fly far away","飞远"],
    "menetapkan":["to set","设定"],
    "pemasa":["timer","计时器"],
    "lalat":["fly","苍蝇"],
    "menambah":["to add","加"],
    "terlalu":["too","太"],
    "pekat":["thick","浓的"],
    "menuangkan":["to pour","倒"],
    "dalamnya":["inside it","里面"],
    "bakar":["toast/grill","烤"],
    "sudah":["already","已经"],
    "mendapat":["to get","得到"],
    "elektrik":["electric","电动的"],
    "keluar":["out","出来"],
    "surut":["to recede","退潮"],
    "layu":["to wilt","枯萎"],
    "terdengar":["can be heard","听见"],
    "terjun":["waterfall","瀑布"],
    "penghadang":["barrier","挡板"],
    "bertahan":["to last","持续"],
    "dinaungi":["shaded","被遮荫"],
    "melintang":["lying across","横着"],
    "menjalar":["to creep (vine)","藤蔓"],
    "batangnya":["its stem","它的茎"],
    "menadah":["to collect rainwater","接住"],
    "reda":["to subside","减弱"],
    "gelap":["dark","暗的"],
    "berarak":["to drift","飘移"],
    "basikalnya":["her bicycle","她的脚踏车"],
    "menghampiri":["to approach","靠近"],
    "sempat":["to be in time","赶上"],
    "pintunya":["its doors","它的门"],
    "meminta":["to ask for","请求"],
    "panduan":["guidance","指引"],
    "belum":["not yet","还没"],
    "pernah":["ever","曾经"],
    "menyalakan":["to switch on","打开"],
    "hadapan":["front","前面"],
    "tebal":["thick","浓"],
    "lintasan":["crossing","过街处"],
    "nombor":["number","号码"],
    "menaikinya":["to get on it","上车"],
    "talinya":["its string","它的绳子"],
    "pekerja":["workers","工人"],
    "sepasukannya":["his teammate","他的队友"],
    "peluang":["chance","机会"],
    "menjaringkan":["to score","射进"],
    "bangunan":["building","建筑物"],
    "seterusnya":["next","下一个"],
    "garisan":["line","线"],
    "tahu":["to know","知道"],
    "mengecilkan":["to make smaller","缩小"],
    "langkah":["step","步子"],
    "trek":["track","跑道"],
    "berehat":["to rest","休息"],
    "menamatkan":["to finish","完成"],
    "pusingan":["lap","圈"],
    "lawan":["opponent","对方"],
    "terlebih":["first","先"],
    "dahulu":["before","之前"],
    "ditangkap":["to be caught","被接住"],
    "servis":["serve","发球"],
    "warnanya":["its colour","它的颜色"],
    "menyerupai":["to resemble","像"],
    "pentas":["stage","舞台"],
    "melekatkan":["to stick on","贴上"],
    "reben":["ribbon","丝带"],
    "modelnya":["her model","她的模型"],
    "dram":["drum","鼓"],
    "pembuat":["maker","制作者"],
    "tembikar":["pottery","陶器"],
    "membasahkan":["to wet","弄湿"],
    "memanjangkan":["to lengthen","加长"],
    "naga":["dragon","龙"],
    "helai":["sheet","张"],
    "penonton":["audience","观众"],
    "topinya":["its hat","它的帽子"],
    "secara":["in a way","方式"],
    "terbalik":["backwards","反"],
    "beberapa":["several","几个"],
    "rentak":["beat","拍子"],
    "merekodkan":["to record","记录"],
    "berbeza":["different","不同的"],
    "anjung":["porch","门廊"],
  },
  zh:{
    "运动会":["sports day", "hari sukan"],
    "好玩":["fun", "seronok"],
    "剪":["cut", "gunting"],
    "校车":["school bus", "bas sekolah"],
    "圆":["round", "bulat"],
    "提":["carry", "bawa"],
    "着":["(ongoing marker)", "(penanda)"],
    "红灯笼":["red lantern", "tanglung merah"],
    "接力赛":["relay race", "perlumbaan lari berganti-ganti"],
    "理发师":["barber", "tukang gunting"],
    "整齐":["neat", "kemas"],
    "明亮的":["bright", "terang"],
    "孩子们":["children", "kanak-kanak"],
    "一个":["a/one", "satu"],
    "一份":["a (portion)", "satu"],
    "一双":["a pair of", "sepasang"],
    "一只":["a (animal)", "seekor"],
    "一家人":["family", "keluarga"],
    "一条":["a (long thing)", "satu"],
    "一直":["always", "sentiasa"],
    "一起":["together", "bersama"],
    "一起玩":["play together", "bermain bersama"],
    "一部":["a (film)", "sebuah"],
    "一餐":["a meal", "satu hidangan"],
    "七种":["seven kinds", "tujuh jenis"],
    "三本":["three (books)", "tiga buah"],
    "上学":["go to school", "pergi ke sekolah"],
    "上星期六":["last Saturday", "Sabtu lepas"],
    "下雨":["rain", "hujan"],
    "世界各地的":["from around the world", "dari seluruh dunia"],
    "两只":["two (animals)", "dua ekor"],
    "两支":["two (pens)", "dua batang"],
    "中":["in/during", "dalam"],
    "为了":["in order to", "untuk"],
    "久":["long (time)", "lama"],
    "义工":["volunteer", "sukarelawan"],
    "乐意":["willing", "sudi"],
    "也":["also", "juga"],
    "书包":["school bag", "beg sekolah"],
    "书本":["books", "buku"],
    "了":["(completed)", "(telah)"],
    "二十个":["twenty", "dua puluh"],
    "二十五个":["twenty-five", "dua puluh lima"],
    "互相":["each other", "saling"],
    "五只":["five (animals)", "lima ekor"],
    "五颜六色的":["colourful", "berwarna-warni"],
    "享用":["enjoy (eat)", "menikmati"],
    "人":["person", "orang"],
    "今年":["this year", "tahun ini"],
    "今晚":["tonight", "malam ini"],
    "从":["from", "dari"],
    "他":["he", "dia"],
    "他的":["his", "miliknya"],
    "以":["in order to", "untuk"],
    "以后":["after", "selepas"],
    "会":["can/will", "boleh"],
    "住在":["live in", "tinggal di"],
    "住在一起":["live together", "tinggal bersama"],
    "体重":["weight", "berat badan"],
    "保持":["keep", "kekal"],
    "信":["letter", "surat"],
    "借":["borrow", "meminjam"],
    "做":["do/make", "buat"],
    "做功课":["do homework", "buat kerja rumah"],
    "做完":["finish doing", "siap buat"],
    "做饭":["cook", "memasak"],
    "停":["stop", "berhenti"],
    "停下":["stop", "berhenti"],
    "停在":["perch on", "hinggap"],
    "健康":["health", "kesihatan"],
    "充满了":["full of", "dipenuhi"],
    "八点":["eight o'clock", "pukul lapan"],
    "六把":["six (chairs)", "enam buah"],
    "创意":["creative", "kreatif"],
    "刮":["blow", "bertiup"],
    "刷牙":["brush teeth", "memberus gigi"],
    "前":["before", "sebelum"],
    "功课":["homework", "kerja rumah"],
    "动物":["animal", "haiwan"],
    "勇敢":["brave", "berani"],
    "勇敢的":["brave", "berani"],
    "勇气":["courage", "keberanian"],
    "十个":["ten", "sepuluh"],
    "十五个":["fifteen", "lima belas"],
    "午餐":["lunch", "makan tengah hari"],
    "博物馆":["museum", "muzium"],
    "卡通":["cartoon", "kartun"],
    "卧室的":["bedroom's", "bilik tidur"],
    "即使":["even if", "walaupun"],
    "去":["go", "pergi"],
    "又":["and also", "juga"],
    "友善":["friendly", "mesra"],
    "古老的":["ancient", "purba"],
    "可爱":["cute", "comel"],
    "右转":["turn right", "belok kanan"],
    "吃了":["ate", "makan"],
    "吃早餐":["eat breakfast", "makan sarapan"],
    "吃饭前":["before meals", "sebelum makan"],
    "合作":["cooperate", "bekerjasama"],
    "同学":["classmate", "rakan sekelas"],
    "后":["after", "selepas"],
    "吹走了":["blew away", "ditiup pergi"],
    "周围":["around", "sekeliling"],
    "周末":["weekend", "hujung minggu"],
    "和":["and", "dan"],
    "咖喱":["curry", "kari"],
    "善良":["kind", "baik hati"],
    "善良的":["kind", "baik hati"],
    "喜欢":["like", "suka"],
    "喝冷饮":["drink cold drinks", "minum minuman sejuk"],
    "四张":["four (sheets)", "empat keping"],
    "因为":["because", "kerana"],
    "图画":["picture", "gambar"],
    "圆的":["round", "bulat"],
    "在":["at/in", "di"],
    "在公园里":["in the park", "di taman"],
    "在困难时":["in hard times", "semasa susah"],
    "在晚饭前":["before dinner", "sebelum makan malam"],
    "在树上":["on the tree", "di atas pokok"],
    "在校园里":["on campus", "di kawasan sekolah"],
    "在海边":["at the seaside", "di tepi pantai"],
    "在空闲时间":["in free time", "pada masa lapang"],
    "地":["(adverb marker)", "(penanda)"],
    "地球":["earth", "bumi"],
    "坐在":["sit at", "duduk di"],
    "垫子":["mat", "tikar"],
    "城里":["in town", "di bandar"],
    "堆":["pile up", "membina"],
    "塑料":["plastic", "plastik"],
    "墙上":["on the wall", "di dinding"],
    "处":["place", "tempat"],
    "外套":["jacket", "jaket"],
    "外面":["outside", "di luar"],
    "夜晚":["night", "malam"],
    "大家":["everyone", "semua orang"],
    "大雨":["heavy rain", "hujan lebat"],
    "大风":["strong wind", "angin kencang"],
    "大鱼":["big fish", "ikan besar"],
    "天气":["weather", "cuaca"],
    "她":["she", "dia"],
    "她的":["her", "miliknya"],
    "好":["good", "baik"],
    "好吃的":["tasty", "sedap"],
    "存钱":["save money", "menyimpan wang"],
    "学校的":["school's", "sekolah"],
    "安全":["safe", "selamat"],
    "安全地":["safely", "dengan selamat"],
    "安静地":["quietly", "dengan tenang"],
    "实话":["truth", "kebenaran"],
    "宠物":["pet", "haiwan peliharaan"],
    "家":["home", "rumah"],
    "家里":["at home", "di rumah"],
    "寄":["post", "pos"],
    "尊敬":["respect", "hormat"],
    "小兔子":["little rabbit", "arnab kecil"],
    "小妹妹":["little sister", "adik perempuan"],
    "小岛":["small island", "pulau kecil"],
    "小鸟":["little bird", "burung kecil"],
    "展现":["show", "menunjukkan"],
    "山顶":["mountain top", "puncak gunung"],
    "左转":["turn left", "belok kiri"],
    "带":["bring", "bawa"],
    "帮":["help", "bantu"],
    "帮忙":["help", "tolong"],
    "应该":["should", "perlu"],
    "开心地":["happily", "dengan gembira"],
    "强风":["strong wind", "angin kuat"],
    "当":["work as", "menjadi"],
    "彩色的":["coloured", "berwarna"],
    "很":["very", "sangat"],
    "很冷":["very cold", "sangat sejuk"],
    "很大":["very big", "sangat besar"],
    "很快地":["quickly", "dengan cepat"],
    "很高":["very high", "sangat tinggi"],
    "得":["(complement marker)", "(penanda)"],
    "得好":["well", "dengan baik"],
    "必须":["must", "mesti"],
    "快乐":["happy", "gembira"],
    "总是":["always", "sentiasa"],
    "想":["want/think", "mahu"],
    "感到":["feel", "rasa"],
    "慈善":["charity", "kebajikan"],
    "慢慢地":["slowly", "perlahan-lahan"],
    "成为":["become", "menjadi"],
    "我":["I/me", "saya"],
    "我们":["we/us", "kami"],
    "我们班":["our class", "kelas kami"],
    "我们的":["our", "milik kami"],
    "我的":["my", "milik saya"],
    "戴":["wear", "memakai"],
    "户外":["outdoors", "di luar"],
    "所有":["all", "semua"],
    "打篮球":["play basketball", "main bola keranjang"],
    "把":["(object marker)", "(penanda)"],
    "拍":["take (photo)", "ambil"],
    "捐":["donate", "menderma"],
    "捡":["pick up", "kutip"],
    "捡了":["picked up", "kutip"],
    "排队":["queue", "beratur"],
    "搭":["build/set up", "mendirikan"],
    "搭建":["build", "membina"],
    "摆":["arrange", "menyusun"],
    "收到":["receive", "menerima"],
    "收容所":["shelter", "tempat perlindungan"],
    "收拾好":["tidy up", "mengemas"],
    "放":["put", "letak"],
    "放在":["put on", "letak di"],
    "放学后":["after school", "selepas sekolah"],
    "故事书":["storybook", "buku cerita"],
    "教":["teach", "mengajar"],
    "教室的":["classroom's", "bilik darjah"],
    "数了":["counted", "mengira"],
    "新的":["new", "baharu"],
    "新鲜":["fresh", "segar"],
    "新鲜的":["fresh", "segar"],
    "早":["early", "awal"],
    "早早":["early", "awal-awal"],
    "早餐":["breakfast", "sarapan"],
    "时":["when", "apabila"],
    "时候":["time", "masa"],
    "明亮":["bright", "terang"],
    "星期天":["Sunday", "Ahad"],
    "昨天下午":["yesterday afternoon", "petang semalam"],
    "是":["is/am/are", "ialah"],
    "晚餐":["dinner", "makan malam"],
    "晚饭前":["before dinner", "sebelum makan malam"],
    "晴朗":["sunny", "cerah"],
    "最好的":["best", "terbaik"],
    "有":["have", "ada"],
    "有点":["a little", "agak"],
    "朋友们":["friends", "kawan-kawan"],
    "机场":["airport", "lapangan terbang"],
    "来":["come", "datang"],
    "来参加":["come to join", "datang menyertai"],
    "来看":["come to see", "datang melihat"],
    "来自":["come from", "datang dari"],
    "架子上":["on the shelf", "di atas rak"],
    "树叶":["leaves", "daun"],
    "校鞋":["school shoes", "kasut sekolah"],
    "检查":["check", "memeriksa"],
    "模型":["model", "model"],
    "正在":["currently", "sedang"],
    "每个周末":["every weekend", "setiap hujung minggu"],
    "每个星期":["every week", "setiap minggu"],
    "每个月":["every month", "setiap bulan"],
    "每天":["every day", "setiap hari"],
    "每天傍晚":["every evening", "setiap petang"],
    "每天早上":["every morning", "setiap pagi"],
    "每年":["every year", "setiap tahun"],
    "每晚":["every night", "setiap malam"],
    "每次":["every time", "setiap kali"],
    "沙滩":["beach", "pantai"],
    "河水":["river water", "air sungai"],
    "河边":["riverside", "tepi sungai"],
    "泳池":["swimming pool", "kolam renang"],
    "洗手":["wash hands", "basuh tangan"],
    "派对":["party", "pesta"],
    "流动":["flow", "mengalir"],
    "流过":["flow through", "mengalir melalui"],
    "海里":["in the sea", "di laut"],
    "消防":["fire-fighting", "bomba"],
    "淡绿色":["light green", "hijau muda"],
    "混合成":["mix into", "dicampur menjadi"],
    "清晨":["early morning", "awal pagi"],
    "温柔":["gentle", "lembut"],
    "游戏":["game", "permainan"],
    "漆成":["painted", "dicat"],
    "演习":["drill", "latihan"],
    "漫画":["comic", "komik"],
    "炎热的":["hot", "panas"],
    "炒饭":["fried rice", "nasi goreng"],
    "烤饼干":["bake cookies", "membakar biskut"],
    "烤鱼":["grilled fish", "ikan bakar"],
    "热汤":["hot soup", "sup panas"],
    "然后":["then", "kemudian"],
    "照片":["photo", "gambar"],
    "照顾":["take care of", "menjaga"],
    "煮":["cook", "masak"],
    "煮了":["cooked", "memasak"],
    "爬上":["climb up", "memanjat"],
    "爱":["love", "sayang"],
    "爷爷奶奶":["grandparents", "datuk nenek"],
    "猛":["fierce", "kuat"],
    "猴子们":["monkeys", "monyet-monyet"],
    "玩具":["toy", "mainan"],
    "玩耍":["play", "bermain"],
    "班机":["flight", "penerbangan"],
    "球队":["team", "pasukan"],
    "生日会":["birthday party", "parti hari jadi"],
    "用":["use", "guna"],
    "用积木":["with blocks", "dengan blok"],
    "电影":["movie", "wayang"],
    "电影院":["cinema", "pawagam"],
    "男孩":["boy", "budak lelaki"],
    "病人":["patient", "pesakit"],
    "白色的":["white", "putih"],
    "的":["(possessive)", "(milik)"],
    "的时候":["when", "ketika"],
    "盛开":["bloom", "mekar"],
    "直走":["go straight", "jalan terus"],
    "看书":["read", "membaca"],
    "看到":["see", "nampak"],
    "看看":["take a look", "lihat"],
    "看见":["see", "nampak"],
    "看起来":["look like", "nampak"],
    "睡觉前":["before sleeping", "sebelum tidur"],
    "知识":["knowledge", "pengetahuan"],
    "破坏":["damage", "merosakkan"],
    "礼貌":["politeness", "kesopanan"],
    "种":["plant", "menanam"],
    "科学课":["science class", "kelas sains"],
    "空气":["air", "udara"],
    "穿了":["wore", "memakai"],
    "窗边":["by the window", "tepi tingkap"],
    "等":["wait", "tunggu"],
    "等待":["wait", "menunggu"],
    "筑巢":["build a nest", "membina sarang"],
    "篮子里的":["in the basket", "dalam bakul"],
    "粉红色的":["pink", "merah jambu"],
    "红苹果":["red apple", "epal merah"],
    "纸张":["paper", "kertas"],
    "纸箱":["paper box", "kotak kertas"],
    "细心":["careful", "teliti"],
    "终于":["finally", "akhirnya"],
    "给植物":["to the plants", "kepada tumbuhan"],
    "绿树":["green tree", "pokok hijau"],
    "绿灯":["green light", "lampu hijau"],
    "绿色的":["green", "hijau"],
    "缓缓":["slowly", "perlahan"],
    "美丽地":["beautifully", "dengan indah"],
    "美丽的":["beautiful", "cantik"],
    "美味的":["delicious", "sedap"],
    "美术课":["art class", "kelas seni"],
    "耐心":["patient", "sabar"],
    "脚踏车":["bicycle", "basikal"],
    "脸":["face", "muka"],
    "船":["boat", "bot"],
    "色彩鲜艳的":["brightly coloured", "berwarna cerah"],
    "艺术":["art", "seni"],
    "花上":["on the flowers", "di atas bunga"],
    "花园里":["in the garden", "di taman"],
    "花朵":["flower", "bunga"],
    "草地上":["on the grass", "di atas rumput"],
    "蓝色的":["blue", "biru"],
    "衣服":["clothes", "baju"],
    "解开":["solve", "menyelesaikan"],
    "让":["let", "biarkan"],
    "请":["please", "tolong"],
    "贴满了":["covered with", "dilekat penuh"],
    "赢了":["won", "menang"],
    "足球赛":["football match", "perlawanan bola sepak"],
    "跑得":["run (complement)", "berlari"],
    "跑得快的":["fast-running", "yang laju"],
    "跳来跳去":["hop around", "melompat-lompat"],
    "身体":["body", "badan"],
    "身高":["height", "tinggi"],
    "转角":["corner", "sudut"],
    "轮到":["take turns", "giliran"],
    "轻柔的":["soft", "lembut"],
    "轻轻地":["gently", "dengan lembut"],
    "过":["cross/pass", "melintas"],
    "运动":["exercise", "bersenam"],
    "还":["also/still", "juga"],
    "这个":["this", "ini"],
    "这只":["this (animal)", "ini"],
    "送":["send", "hantar"],
    "送到":["deliver to", "hantar ke"],
    "邀请":["invite", "jemput"],
    "那个":["that", "itu"],
    "那天":["that day", "hari itu"],
    "邮差":["postman", "posmen"],
    "邻居":["neighbour", "jiran"],
    "邻居们":["neighbours", "jiran-jiran"],
    "都":["all/both", "semua"],
    "野餐":["picnic", "berkelah"],
    "钓到":["catch (fish)", "tangkap"],
    "钓鱼":["fishing", "memancing"],
    "铺":["spread", "bentang"],
    "长在":["grow on", "tumbuh di"],
    "长辈":["elders", "orang tua"],
    "闪闪发光":["sparkle", "berkilauan"],
    "闻到":["smell", "menghidu"],
    "附近":["nearby", "berdekatan"],
    "难":["difficult", "susah"],
    "难题":["puzzle", "teka-teki"],
    "雨伞":["umbrella", "payung"],
    "零食":["snacks", "snek"],
    "面包店":["bakery", "kedai roti"],
    "音乐课":["music class", "kelas muzik"],
    "颜色":["colour", "warna"],
    "风":["wind", "angin"],
    "飞舞":["flutter", "berterbangan"],
    "餐厅":["restaurant", "restoran"],
    "餐桌":["dining table", "meja makan"],
    "饭":["rice/meal", "nasi"],
    "香味":["fragrance", "bau harum"],
    "马路":["road", "jalan raya"],
    "高山":["mountain", "gunung"],
    "高高地":["high up", "tinggi-tinggi"],
    "高高的":["tall", "tinggi"],
    "鲜红色的":["bright red", "merah terang"],
    "鲜红色":["bright red", "merah terang"],
    "黄色的":["yellow", "kuning"],
    "大海":["sea/ocean", "laut"],
    "蓝":["blue", "biru"],
    "读":["read", "membaca"],
    "故事":["story", "cerita"],
    "里":["in/inside", "dalam"],
    "很多":["many", "banyak"],
    "为":["for", "untuk"],
    "音乐会":["concert", "konsert"],
    "钟表":["clock","jam"],
    "响起":["to ring out","berbunyi"],
    "自己的":["own","sendiri"],
    "削尖":["to sharpen","mengasah"],
    "学生们":["pupils","murid-murid"],
    "门口":["doorway","pintu"],
    "借给":["to lend","meminjamkan"],
    "捉到":["to catch","menangkap"],
    "一张":["one (sheet)","sehelai"],
    "大嘴":["big beak","paruh besar"],
    "那只":["that","itu"],
    "鹅":["goose","angsa"],
    "跟着":["to follow","mengikut"],
    "它的":["its","nya"],
    "小鹅":["gosling","anak angsa"],
    "这些":["these","ini"],
    "吃起来":["tastes","terasa"],
    "很新鲜":["very fresh","sangat segar"],
    "切成":["to cut into","menghiris"],
    "薄片":["thin slices","kepingan nipis"],
    "剥开":["to peel open","mengupas"],
    "清晨的":["morning","pagi"],
    "布满":["covered with","menyelaputi"],
    "一阵":["a burst of","sepoi-sepoi"],
    "吹动":["to blow","menggerakkan"],
    "尾巴":["tail","ekor"],
    "三枚":["three (pieces)","tiga keping"],
    "留在":["to remain","terletak"],
    "沙滩上":["on the beach","di atas pasir"],
    "装着":["holds","memuatkan"],
    "六个":["six","enam"],
    "柠檬":["lemon","lemon"],
    "折得":["to fold","melipat"],
    "很整齐":["very neatly","dengan kemas"],
    "装满":["to fill","mengisi"],
    "一块":["one (piece)","seketul"],
    "掉进":["to fall into","jatuh ke dalam"],
    "轻松地":["easily","dengan mudah"],
    "那艘":["that (boat)","itu"],
    "驶过":["to sail past","melepasi"],
    "码头":["pier","jeti"],
    "一把":["one (item)","sebatang"],
    "挂在":["hanging on","tergantung"],
    "炉灶":["stove","dapur"],
    "擦":["to wipe","mengelap"],
    "鞋":["shoes","kasut"],
    "吹奏":["to play a wind instrument","meniup"],
    "种下了":["planted","menanam"],
    "一颗":["one (seed)","sebiji"],
    "打开了":["opened","membuka"],
    "两扇":["two (windows)","dua keping"],
    "挂钩上":["on the hook","pada penyangkut"],
    "借了":["borrowed","meminjam"],
    "一本":["one (book)","sebuah"],
    "关于":["about","tentang"],
    "鸟类的书":["book about birds","buku tentang burung"],
    "画了":["drew","melukis"],
    "卡片上":["on the card","pada kad"],
    "盖章":["to stamp","mengecap"],
    "下课后":["after class","selepas kelas"],
    "擦了":["wiped","mengelap"],
    "全班":["the whole class","seluruh kelas"],
    "唱了":["sang","menyanyikan"],
    "一首":["one (song)","sebuah"],
    "欢迎歌":["welcome song","lagu sambutan"],
    "数了数":["counted","mengira"],
    "空着的":["empty","kosong"],
    "这本":["this (book)","ini"],
    "地图册":["atlas","atlas"],
    "展示了":["shows","memaparkan"],
    "世界地图":["world map","peta dunia"],
    "织着":["is knitting","mengait"],
    "修好了":["fixed","membaiki"],
    "弄坏的":["broken","rosak"],
    "睡前":["before bed","sebelum tidur"],
    "讲故事":["to tell a story","bercerita"],
    "表亲":["cousin","sepupu"],
    "送给":["to give","memberi"],
    "每逢":["every","setiap"],
    "弄丢了":["lost","kehilangan"],
    "左手":["left hand","tangan kiri"],
    "相册里":["in the album","di dalam album"],
    "花盆里":["in the pot","di dalam pasu"],
    "辣椒":["chilli","cili"],
    "度假时":["on holiday","semasa bercuti"],
    "合住":["to share a room","berkongsi"],
    "一间":["one (room)","sebuah"],
    "房":["room","bilik"],
    "选了":["picked","memilih"],
    "树枝上":["on the branch","pada dahan"],
    "小狗":["puppy","anak anjing"],
    "追着":["chasing","mengejar"],
    "自己":["own","sendiri"],
    "抖了抖":["shook","menggoncang"],
    "湿漉漉的":["wet","basah"],
    "羽毛":["feathers","bulu"],
    "爬到":["crawled to","merangkak"],
    "一片":["one (leaf)","sekeping"],
    "下面":["below","bawah"],
    "壁虎":["gecko","cicak"],
    "躲在":["hid at","bersembunyi"],
    "后面":["behind","belakang"],
    "啃着":["nibbling","menggigit"],
    "一根":["one (stick)","sebatang"],
    "落在":["landed on","hinggap"],
    "篱笆上":["on the fence","pada pagar"],
    "倒挂在":["hanging upside down","bergantung"],
    "那群":["that group of","kumpulan itu"],
    "搬着":["carrying","membawa"],
    "一小块":["a small piece","secebis"],
    "面包屑":["bread crumb","serbuk roti"],
    "爬过":["crawled across","merentasi"],
    "沙地":["sand","pasir"],
    "熟透的":["ripe","masak"],
    "片":["slice","keping"],
    "果酱":["jam","jem"],
    "涂在":["spread on","menyapu"],
    "烤面包上":["on the toast","pada roti bakar"],
    "蒸了":["steamed","mengukus"],
    "番薯":["sweet potato","ubi keledek"],
    "洒到":["spilled onto","tertumpah"],
    "托盘上":["on the tray","pada dulang"],
    "了一碗":["a bowl of","semangkuk"],
    "清洗了":["washed","membasuh"],
    "那些":["those","itu"],
    "这杯":["this cup of","ini"],
    "喝起来":["tastes","terasa"],
    "放进":["put into","memasukkan"],
    "面粉":["flour","tepung"],
    "剥了":["peeled","mengupas"],
    "两颗":["two (eggs)","dua biji"],
    "煮熟的":["boiled","rebus"],
    "旧时钟":["old clock","jam lama"],
    "换":["to change","menukar"],
    "新电池":["new battery","bateri baharu"],
    "扫帚":["broom","penyapu"],
    "立在":["stands at","terletak"],
    "柜子":["cupboard","almari"],
    "湿毛巾":["wet towels","tuala basah"],
    "放到":["put","meletakkan"],
    "纸":["paper","kertas"],
    "折成了":["folded into","melipat"],
    "一艘":["one (boat)","sebuah"],
    "小船":["small boat","perahu kecil"],
    "床上":["on the bed","atas katil"],
    "滑落了":["slipped off","terjatuh"],
    "晚餐时":["at dinner","semasa makan malam"],
    "响了":["rang","berbunyi"],
    "抽屉":["drawer","laci"],
    "里面":["inside","di dalam"],
    "拧紧了":["tightened","mengetatkan"],
    "松动的":["loose","longgar"],
    "螺丝":["screw","skru"],
    "柜门":["cupboard door","pintu almari"],
    "关不上":["will not close","tidak boleh ditutup"],
    "关掉了":["turned off","memadamkan"],
    "走廊上的":["hallway","di ruang laluan"],
    "河流":["river","sungai"],
    "绕过了":["went around","mengelilingi"],
    "这座":["this","ini"],
    "山丘":["hill","bukit"],
    "找到":["found","menjumpai"],
    "光滑的":["smooth","licin"],
    "灰色石头":["grey stone","batu kelabu"],
    "那根":["that (branch)","itu"],
    "老树枝":["old branch","dahan tua"],
    "被":["was (passive)","oleh"],
    "吹断了":["blown and broken","ditiup patah"],
    "雨滴":["raindrops","titisan hujan"],
    "那张":["that (web)","itu"],
    "蜘蛛网上":["on the spider web","pada sarang labah-labah"],
    "雨后":["after rain","selepas hujan"],
    "清新的":["fresh","segar"],
    "气味":["smell","bau"],
    "影子":["shadow","bayang-bayang"],
    "伸长":["to stretch","memanjang"],
    "横过":["across","merentasi"],
    "那条":["that","itu"],
    "小路":["path","laluan"],
    "一朵":["one (flower)","sekuntum"],
    "小蘑菇":["small mushroom","cendawan kecil"],
    "木头":["log","kayu balak"],
    "那座":["that","itu"],
    "桥下":["under the bridge","di bawah jambatan"],
    "这次":["this time","kali ini"],
    "项目":["project","projek"],
    "干树叶":["dry leaves","daun kering"],
    "上方":["above","di atas"],
    "盘旋":["to hover","berlegar"],
    "巴士":["bus","bas"],
    "大门的":["gate","pagar"],
    "载着":["carrying","membawa"],
    "这条河":["this river","sungai ini"],
    "这条":["this","ini"],
    "通向":["leads to","menuju"],
    "车站":["station","stesen"],
    "看了看":["looked at","memeriksa"],
    "两边的":["both sides","kedua-dua"],
    "后视镜":["mirrors","cermin sisi"],
    "到达了":["arrived","tiba"],
    "第三号":["number three","nombor tiga"],
    "站台":["platform","platform"],
    "有遮阳棚的":["shaded","teduh"],
    "巴士站":["bus stop","perhentian bas"],
    "等车":["waiting for the bus","menunggu bas"],
    "系好":["to fasten","memasang"],
    "出租车":["taxi","teksi"],
    "路口的":["at the corner","di selekoh"],
    "转弯":["to turn","membelok"],
    "骑车人":["cyclist","penunggang basikal"],
    "修补":["to repair","membaiki"],
    "漏气的":["flat","pancit"],
    "轮胎":["tyre","tayar"],
    "一辆":["one (vehicle)","sebuah"],
    "小货车":["small lorry","lori kecil"],
    "箱子":["boxes","kotak"],
    "那名":["that (person)","itu"],
    "跑步选手":["runner","pelari"],
    "系好了":["tied","mengikat"],
    "鞋带":["shoelaces","tali kasut"],
    "传给":["passed to","menghantar"],
    "球员们":["players","pemain"],
    "比赛前":["before the game","sebelum perlawanan"],
    "伸展运动":["stretching","regangan"],
    "跳过了":["jumped over","melompat"],
    "脚下":["underfoot","di bawah kaki"],
    "跳绳":["skipping rope","tali lompat"],
    "教练":["coach","jurulatih"],
    "吹了":["blew","meniup"],
    "两声":["two (times)","dua kali"],
    "轮流":["taking turns","bergilir-gilir"],
    "守在":["guarding","menjaga"],
    "球门前":["in front of the goal","di depan gol"],
    "队员":["team members","ahli pasukan"],
    "穿着":["wearing","memakai"],
    "带号码的":["numbered","bernombor"],
    "球衣":["jersey","baju bola"],
    "撞上了":["hit","terkena"],
    "木篱笆":["wooden fence","pagar kayu"],
    "带着":["carried","membawa"],
    "去训练":["to practice","ke latihan"],
    "游泳选手":["swimmer","perenang"],
    "碰到了":["touched","menyentuh"],
    "池壁":["pool wall","dinding kolam"],
    "红色的":["red","merah"],
    "颜料":["paint","cat"],
    "弄脏了":["stained","mengotorkan"],
    "围裙":["apron","apron"],
    "黏土":["clay","tanah liat"],
    "捏成":["shaped into","membentuk"],
    "碗":["bowl","mangkuk"],
    "硬纸板":["cardboard","kadbod"],
    "剪出":["cut out","menggunting"],
    "表扬":["to praise","memuji"],
    "借来的":["borrowed","dipinjam"],
    "还了":["returned","memulangkan"],
    "管理员":["librarian","pustakawan"],
    "阅览室":["reading room","bilik bacaan"],
    "之前":["before","sebelum"],
    "整理了":["sorted","menyusun"],
    "笔记":["notes","nota"],
    "制作的":["made","dibuat"],
    "海报":["poster","poster"],
    "说明了":["explains","menerangkan"],
    "种子":["seed","benih"],
    "怎样":["how","bagaimana"],
    "生长的":["growing","tumbuh"],
    "递给":["handed to","menghulurkan"],
    "干毛巾":["dry towel","tuala kering"],
    "朋友的":["friend's","kawan"],
    "袋子":["bag","beg"],
    "漏了":["leaked","bocor"],
    "收音机的":["radio's","radio"],
    "音量":["volume","bunyi"],
    "调低":["turned down","memperlahankan"],
    "好让":["so that","supaya"],
    "宝宝":["baby","bayi"],
    "水獭的":["otter's","memerang"],
    "爪子里":["in its paws","dalam cengkeraman"],
    "滑脱时":["when it slipped","apabila terlepas"],
    "潜入了":["dived in","menyelam"],
    "水中":["in the water","di dalam air"],
    "无花果":["fig","buah ara"],
    "带给":["brought to","membawa"],
    "巢里":["in the nest","dalam sarang"],
    "等候的":["waiting","menunggu"],
    "雏鸟":["chicks","anak burung"],
    "没有":["without","tanpa"],
    "碰":["to touch","menyentuh"],
    "它":["it","ia"],
    "脆弱的":["delicate","halus"],
    "翅膀":["wings","sayap"],
    "柚子皮":["pomelo peel","kulit limau bali"],
    "量":["to measure","menyukat"],
    "每份":["each portion","setiap adunan"],
    "面糊":["batter","adunan"],
    "都有":["all have","mempunyai"],
    "足够的":["enough","mencukupi"],
    "只好":["had to","terpaksa"],
    "等到":["wait until","menunggu sehingga"],
    "托盘上的":["on the tray","di atas dulang"],
    "凉下来":["to cool down","sejuk"],
    "下雨时":["when it rained","apabila hujan"],
    "小黑板":["small chalkboard","papan tulis kecil"],
    "搬进":["carried in","membawa masuk"],
    "屋里":["indoors","ke dalam rumah"],
    "湿衣服":["wet clothes","pakaian basah"],
    "晾在":["hung out","menyidai"],
    "先":["first","dahulu"],
    "天色":["sky","keadaan langit"],
    "园丁":["gardener","tukang kebun"],
    "落叶":["fallen leaves","daun gugur"],
    "土壤":["soil","tanah"],
    "湿润":["moist","lembap"],
    "潮水":["tide","air pasang"],
    "涨得":["rose","naik"],
    "太快":["too fast","terlalu cepat"],
    "沙洲":["sandbank","beting pasir"],
    "一下子":["all at once","sekali"],
    "就":["then","lalu"],
    "淹没了":["submerged","tenggelam"],
    "种在":["planted at","menanam"],
    "早晨":["morning","pagi"],
    "阳光的":["sunlight","cahaya matahari"],
    "地方":["place","tempat"],
    "上船":["to board the boat","menaiki perahu"],
    "导游":["guide","pemandu pelancong"],
    "孩子们的":["the children's","kanak-kanak"],
    "人数":["number of people","bilangan"],
    "电车司机":["tram driver","pemandu trem"],
    "乘客":["passengers","penumpang"],
    "离开了":["moved away","beredar"],
    "车门":["door","pintu"],
    "掉头":["to turn back","berpatah balik"],
    "返回":["to return","balik"],
    "越来越":["more and more","semakin"],
    "大了":["stronger","kencang"],
    "确认":["to confirm","memastikan"],
    "能不能":["whether it can","sama ada boleh"],
    "放得下":["to fit","muat"],
    "叠":["to fold","melipat"],
    "干净的":["clean","bersih"],
    "弟弟":["younger brother","adik lelaki"],
    "则":["while","manakala"],
    "收好":["put away","menyimpan"],
    "指挥":["conductor","konduktor"],
    "点头时":["when nodding","apabila mengangguk"],
    "最年轻的":["youngest","paling muda"],
    "乐手":["musician","pemuzik"],
    "摇响":["to shake","menggoncang"],
    "月球上":["on the moon","di bulan"],
    "巨大的":["huge","besar"],
    "画出":["drew","melukis"],
    "月亮的":["the moon's","bulan"],
    "样子":["look","rupa"],
    "志愿者":["volunteers","sukarelawan"],
    "冲洗":["to rinse","membilas"],
    "玻璃罐":["glass jars","balang kaca"],
    "再":["then","kemudian"],
    "它们":["them","mereka"],
    "专用的":["special","khas"],
    "桶里":["in the bin","dalam tong"],
    "守门员":["goalkeeper","penjaga gol"],
    "飞身":["to dive","menerkam"],
    "扑救":["to save","menyelamatkan"],
    "飞向了":["flew towards","menuju"],
    "球门的":["the goal's","gol"],
    "角落":["corner","penjuru"],
    "第一层颜料":["first layer of paint","lapisan cat pertama"],
    "干了":["dried","kering"],
    "盖住了":["covered","menutup"],
    "画错的":["mistaken","tersilap"],
    "查了":["checked","menyemak"],
    "字典":["dictionary","kamus"],
    "不认识":["did not recognise","tidak mengenali"],
    "词":["word","perkataan"],
    "我们小组":["our group","kumpulan kami"],
    "贴了":["stuck on","melekatkan"],
    "标签":["label","label"],
    "免得":["so that not","supaya tidak"],
    "有人":["someone","sesiapa"],
    "拿错":["mix up","tertukar"],
    "小组活动":["group activity","aktiviti berkumpulan"],
    "以前":["before","sebelum"],
    "拼在":["pushed together","merapatkan"],
    "我们老师":["our teacher","guru kami"],
    "要的":["wanted","diminta"],
    "那本":["that (book)","itu"],
    "留了":["set aside","mengasingkan"],
    "下来":["down","turun"],
    "箭头":["arrows","anak panah"],
    "表示":["to show","menunjukkan"],
    "水流":["water flow","aliran air"],
    "方向":["direction","arah"],
    "比较短的":["shorter","lebih pendek"],
    "快要":["about to","tidak lama lagi"],
    "关门了":["closing","ditutup"],
    "木偶":["puppet","boneka"],
    "帘子":["curtain","langsir"],
    "出现时":["when it appeared","apabila muncul"],
    "拍起":["clapped","bertepuk"],
    "手来":["hands","tangan"],
    "重写了":["rewrote","menulis semula"],
    "这样":["so that","supaya"],
    "远处":["far away","jauh"],
    "能":["can","dapat"],
    "看清":["see clearly","melihat jelas"],
    "标题":["title","tajuk"],
    "放下了":["lowered","menurunkan"],
    "百叶窗":["blinds","bidai"],
    "看清楚":["see clearly","melihat dengan jelas"],
    "屏幕":["screen","skrin"],
    "查看了":["checked","menyemak"],
    "日历上的":["on the calendar","pada kalendar"],
    "日期":["date","tarikh"],
    "才":["only then","baru"],
    "寄出":["sent out","menghantar"],
    "邀请卡":["invitation cards","kad jemputan"],
    "包好":["wrapped","membalut"],
    "碎掉":["to break","pecah"],
    "相册":["album","album"],
    "村子":["village","kampung"],
    "是什么":["what it is","apa"],
    "给了":["gave","memberi"],
    "还没干":["not yet dry","masih basah"],
    "客人们":["guests","tetamu"],
    "回家":["went home","pulang"],
    "打了":["called","menelefon"],
    "留着":["kept","menyimpan"],
    "小盒子":["small boxes","kotak kecil"],
    "用来":["used for","untuk"],
    "装":["to hold","menyimpan"],
    "纽扣":["buttons","butang"],
    "底下":["underneath","di bawah"],
    "找东西时":["while looking for something","semasa mencari"],
    "拿着":["holding","memegang"],
    "照明":["lighting","menyinari"],
    "大门":["gate","pagar"],
    "哼歌":["to hum","bersenandung"],
    "不哭了":["stopped crying","berhenti menangis"],
    "包裹上":["on the packages","pada bungkusan"],
    "写了":["wrote","menulis"],
    "名字":["names","nama"],
    "分得清":["tell apart","membezakan"],
    "爸爸妈妈":["parents","ibu bapa"],
    "繁忙的":["busy","sibuk"],
    "待在":["stayed at","menunggu"],
    "门边":["by the door","di sisi pintu"],
    "直到":["until","sehingga"],
    "主人":["owner","tuan"],
    "回到":["returned to","pulang"],
    "一亮":["lit up","menyala"],
    "钻到":["slipped to","berlari ke"],
    "掠过":["crossed","melintasi"],
    "青蛙们":["frogs","katak-katak"],
    "安静了":["became quiet","menjadi senyap"],
    "鹭鸟":["heron","burung pucung"],
    "一动不动地":["without moving","tidak bergerak"],
    "站着":["standing","berdiri"],
    "小鱼":["small fish","ikan kecil"],
    "游过":["swam past","berenang melintas"],
    "虽然":["although","walaupun"],
    "小路上":["on the path","di laluan"],
    "都是":["all is","semua"],
    "泥":["mud","lumpur"],
    "小鸭们":["ducklings","anak itik"],
    "还是":["still","masih"],
    "走了":["walked","berjalan"],
    "过去":["across","melintas"],
    "走到":["walked to","sampai"],
    "水坑边":["at the puddle","di lopak air"],
    "伸出":["stretched out","menghulurkan"],
    "外面的":["outside","di luar"],
    "一动":["moved","bergerak"],
    "缩回":["pulled back","menarik"],
    "壳里":["into its shell","dalam cangkerang"],
    "盯着":["staring at","memerhati"],
    "滚到":["rolled to","bergolek"],
    "站在":["standing at","berdiri"],
    "吓飞":["scare away","menakutkan"],
    "设好":["set","menetapkan"],
    "计时器":["timer","pemasa"],
    "不会":["will not","tidak"],
    "查看":["check","memeriksa"],
    "苍蝇":["flies","lalat"],
    "飞到":["flew to","sampai"],
    "桌边":["the table","meja"],
    "盖好":["covered","menutup"],
    "加了":["added","menambah"],
    "一些":["some","sedikit"],
    "太":["too","terlalu"],
    "浓了":["thick","pekat"],
    "往":["into","ke dalam"],
    "碗里":["in the bowl","dalam mangkuk"],
    "倒面糊":["poured batter","menuang adunan"],
    "扶住":["held steady","memegang"],
    "茶匙":["teaspoon","sudu teh"],
    "小了":["too small","terlalu kecil"],
    "烤面包":["toast","roti bakar"],
    "凉了":["cooled","sejuk"],
    "涂上":["spread on","menyapu"],
    "买的":["bought","beli"],
    "现在":["now","sekarang"],
    "已经":["already","sudah"],
    "熟了":["ripe","masak"],
    "大小相同的":["equal-sized","sama besar"],
    "块":["pieces","potong"],
    "每个人":["everyone","setiap orang"],
    "分到":["got","mendapat"],
    "一样多":["the same amount","sama banyak"],
    "煮好":["cooked","masak"],
    "发出了":["gave out","mengeluarkan"],
    "一声":["one (sound)","satu"],
    "轻响":["soft click","bunyi halus"],
    "盒子里":["in the box","dalam bekas"],
    "滚出来":["roll out","bergolek keluar"],
    "向导":["guide","pemandu"],
    "退潮":["tide goes out","air surut"],
    "小螃蟹":["tiny crabs","ketam kecil"],
    "躲藏的":["hiding","bersembunyi"],
    "枯萎":["to wilt","layu"],
    "花盆里的":["in the pot","dalam pasu"],
    "泥土":["soil","tanah"],
    "沿着":["along","mengikut"],
    "听见":["to hear","mendengar"],
    "瀑布的":["waterfall's","air terjun"],
    "声音":["sound","bunyi"],
    "装好":["installed","memasang"],
    "挡风板":["windbreak","penghadang angin"],
    "种下":["planted","menanam"],
    "小树":["young tree","anak pokok"],
    "树荫":["tree shade","naungan pokok"],
    "底下的":["under","di bawah"],
    "水坑":["puddles","lopak air"],
    "要":["need to","perlu"],
    "更久":["longer","lebih lama"],
    "才会":["only then","baru"],
    "干":["dry","kering"],
    "过后":["after","selepas"],
    "树枝":["branch","dahan"],
    "横着":["sideways","melintang"],
    "掉在":["fell on","jatuh"],
    "越下":["rained harder","semakin lebat"],
    "越大":["heavier","semakin besar"],
    "棚子":["shelter","tempat berteduh"],
    "绑得":["tied","mengikat"],
    "松一些":["loosely","longgar"],
    "茎":["stem","batang"],
    "继续":["to continue","terus"],
    "生长":["to grow","membesar"],
    "雨水":["rainwater","air hujan"],
    "学校花园里的":["in the school garden","taman sekolah"],
    "乌云":["dark clouds","awan gelap"],
    "飘走":["drifted away","berarak pergi"],
    "渐渐":["gradually","semakin"],
    "变":["became","menjadi"],
    "停了":["stopped","berhenti"],
    "快到":["approaching","menghampiri"],
    "急":["sharp","tajam"],
    "弯道":["bend","selekoh"],
    "放慢了":["slowed down","memperlahankan"],
    "速度":["speed","kelajuan"],
    "关上":["closed","ditutup"],
    "刚好":["just in time","sempat"],
    "赶上了":["caught","menaiki"],
    "等着":["waiting","menunggu"],
    "河面":["river surface","permukaan sungai"],
    "平静了":["became calm","menjadi tenang"],
    "向人":["from someone","kepada orang"],
    "问路":["asked for directions","meminta arah"],
    "从来":["never","tidak pernah"],
    "去过":["been to","pernah pergi"],
    "越来越浓":["thicker","semakin tebal"],
    "车头的":["front","hadapan"],
    "过街处":["crossing","lintasan"],
    "等候":["waiting","menunggu"],
    "经过了":["passed","melepasi"],
    "看了":["looked at","menyemak"],
    "号码":["number","nombor"],
    "上车":["got on","menaiki"],
    "细绳":["string","tali"],
    "松脱":["came loose","terlepas"],
    "玩具船":["toy boat","perahu mainan"],
    "顺着":["following","mengikut"],
    "漂走了":["drifted away","hanyut"],
    "绕了":["took a detour","melalui"],
    "远路":["longer way","jauh"],
    "工人们":["workers","pekerja"],
    "传出去":["passed away","menghantar"],
    "队友":["teammate","rakan sepasukan"],
    "更好的":["better","lebih baik"],
    "射门机会":["chance to shoot","peluang menjaringkan"],
    "队员们":["players","pemain"],
    "室内":["indoors","di dalam bangunan"],
    "下一场":["next","seterusnya"],
    "开始前":["before it starts","sebelum bermula"],
    "换上":["changed into","memakai"],
    "干袜子":["dry socks","stoking kering"],
    "一条线":["a line","satu garisan"],
    "各队":["each team","setiap pasukan"],
    "知道":["to know","tahu"],
    "该":["should","harus"],
    "站在哪里":["where to stand","tempat berdiri"],
    "跑步选手们":["runners","pelari"],
    "步子":["steps","langkah"],
    "迈得":["took","melangkah"],
    "小一些":["smaller","lebih kecil"],
    "跑道":["track","trek"],
    "很滑":["very slippery","sangat licin"],
    "游完":["finished swimming","selesai berenang"],
    "十圈":["ten laps","sepuluh pusingan"],
    "泳池边":["by the pool","tepi kolam"],
    "休息":["to rest","berehat"],
    "越过":["crossed","melepasi"],
    "那条线":["that line","garisan itu"],
    "吹响了":["blew","meniup"],
    "对方":["the other team","pihak lawan"],
    "进球":["scored","menjaringkan gol"],
    "还没":["not yet","belum"],
    "来得及":["in time","sempat"],
    "滚出":["rolled out","bergolek keluar"],
    "不断":["constantly","terus"],
    "发球":["serves","servis"],
    "把球":["the ball","bola"],
    "打到":["hit to","menghantar"],
    "底线":["back line","garisan belakang"],
    "调和":["to mix","mencampurkan"],
    "调出":["to match","menyerupai"],
    "一样的":["the same","sama"],
    "用了":["used","menggunakan"],
    "厚纸板":["thick cardboard","kadbod tebal"],
    "可以":["can","boleh"],
    "站起来":["stand up","berdiri"],
    "走上":["stepped onto","naik ke"],
    "舞台":["stage","pentas"],
    "演奏着":["playing","bermain"],
    "丝带":["ribbons","reben"],
    "贴到":["stuck onto","melekatkan"],
    "模型上":["on the model","pada model"],
    "鼓手":["drummer","pemain dram"],
    "一下":["briefly","seketika"],
    "听清":["hear clearly","mendengar jelas"],
    "笛声":["flute sound","bunyi seruling"],
    "放进去":["put inside","memasukkan"],
    "扶稳了":["held steady","memegang"],
    "画框":["frame","bingkai"],
    "陶艺师":["potter","pembuat tembikar"],
    "双手":["both hands","kedua tangan"],
    "弄湿":["wet","membasahkan"],
    "粘在":["stick to","melekat"],
    "手上":["on the hands","pada tangan"],
    "加上":["adding","menambah"],
    "两张":["two (sheets)","dua helai"],
    "纸龙":["paper dragon","naga kertas"],
    "做得":["made","membuat"],
    "更长":["longer","lebih panjang"],
    "戴反":["wore backwards","memakai terbalik"],
    "观众":["audience","penonton"],
    "笑了":["laughed","ketawa"],
    "乐队":["band","kumpulan muzik"],
    "排练了":["rehearsed","berlatih"],
    "一次":["once","sekali"],
    "几名":["several","beberapa"],
    "错过了":["missed","terlepas"],
    "第一拍":["first beat","rentak pertama"],
    "做了":["made","membuat"],
    "日食":["solar eclipse","gerhana matahari"],
    "记录了":["recorded","merekodkan"],
    "三个":["three","tiga"],
    "不同夜晚的":["different nights","malam berbeza"],
    "关掉":["turned off","memadamkan"],
    "门廊的":["porch","anjung"],
    "更多":["more","lebih banyak"],
  }
};

let _glossFromBank = null;
function getTokenGloss(lang, token){
  const key = token.toLowerCase();
  const manual = TOKEN_GLOSS[lang] && TOKEN_GLOSS[lang][key];
  if(manual) return manual;
  if(!_glossFromBank){
    _glossFromBank = {en:{}, ms:{}, zh:{}};
    WORD_BANK_SENTENCE_HINTS.forEach(function(e){
      ["en","ms","zh"].forEach(function(l){
        const k = e[l].toLowerCase();
        if(!_glossFromBank[l][k]) _glossFromBank[l][k] = ["en","ms","zh"].filter(function(x){ return x!==l; }).map(function(x){ return e[x]; });
      });
    });
  }
  return _glossFromBank[lang][key] || null;
}


/* ---------------- STORY BLANKS DATA ----------------
   Each story: title, standard (1 or 2), difficulty (1-5), theme, grammar_focus,
   learning_objective, story text with ____1____.____5____ blanks (all same
   grammar category), an 8-word word_bank (5 correct answers + 3 distractors
   of the same category), the answers keyed 1-5, an explanation per blank
   (<=20 words), and one hint. To expand the dataset, just add more objects
   in the same shape to any language's array below. */
// Story Blanks packs live under assets/story-blanks/ and load on demand.

/* Arithmetic ranges describe generation rules, never a question bank. */
const ARITHMETIC_OPERATIONS = {
  addition:{label:"Addition", symbol:"+"},
  subtraction:{label:"Subtraction", symbol:"−"},
  multiplication:{label:"Multiplication", symbol:"×"},
  division:{label:"Division", symbol:"÷"}
};
const ARITHMETIC_LEVELS = {
  easy:{label:"Easy", emoji:"🌱", limit:20, factor:5},
  medium:{label:"Medium", emoji:"🌟", limit:100, factor:10},
  hard:{label:"Hard", emoji:"🔥", limit:1000, factor:12, minMultiplier:2}
};

/* ---------------- STATE ---------------- */
let state = {
  mode:"sentence",
  lang:"en", level:1, questions:[], qIndex:0,
  correctCount:0, wrongCount:0, score:0, starsThisQ:0, totalStars:0,
  attempts:0, placed:[], bank:[], marksPerQuestion:10, resolved:false,
  // fill in the blank state
  fillBlankCount:1, fillBlankQuestions:[], fillBlankIndex:0,
  fillBlankCorrectCount:0, fillBlankWrongCount:0, fillBlankScore:0, fillBlankTotalStars:0,
  fillBlankAttempts:0, fillBlankMarksPerQuestion:10, fillBlankResolved:false,
  // word detective state
  detectiveLang:"en", detectiveDifficulty:"easy", detectiveQuestions:[], detectiveIndex:0,
  detectiveCorrectCount:0, detectiveWrongCount:0, detectiveScore:0, detectiveTotalStars:0,
  detectiveAttempts:0, detectiveResolved:false, detectiveTotalPossible:100,
  // math quiz state
  mathQuizYear:"all", mathQuizQuestions:[], mathQuizIndex:0,
  mathQuizCorrectCount:0, mathQuizWrongCount:0, mathQuizScore:0, mathQuizTotalStars:0,
  mathQuizAttempts:0, mathQuizResolved:false, mathQuizMarksPerQuestion:10, mathQuizTotalPossible:100,
  // vocab match state
  baseLang:"en", targetLang:"ms",
  vocabPairs:[], leftTiles:[], rightTiles:[],
  selection:null, wrongCounts:{}, matchedCount:0,
  vocabScore:0, vocabWrong:0, vocabFirstTry:0, vocabRetried:0, vocabMarksPerPair:10,
  vocabTotalPossible:100, vocabHintsDisabled:false, vocabBonusEligible:false,
  vocabBonusActive:false, vocabBonusDone:false,
  // story blanks state
  storyLang:"en", storyLevel:1, storyQuestions:[], storyIndex:0,
  storyPlaced:[], storyBank:[], storyPoints:50, storyBlankMarks:[], storySelectedBlank:0, storyWrongBlank:-1, storySettled:false,
  storyCorrectCount:0, storyWrongCount:0, storyScore:0, storyMarksPerStory:50,
  // arithmetic practice state: only the current question is kept
  arithmeticOperation:"addition", arithmeticDifficulty:"easy", arithmeticIndex:0,
  arithmeticTotalQuestions:10, arithmeticSchedule:[], arithmeticUsed:new Set(),
  arithmeticQuestion:null, arithmeticAttempts:0, arithmeticResolved:false,
  arithmeticCorrectCount:0, arithmeticWrongCount:0, arithmeticScore:0, arithmeticFinished:false,

  // math word problems state
  mathLang:"en", mathYear:1, mathIndex:0, mathTotalQuestions:10,
  mathCurrentQuestion:null, mathAttempts:0, mathResolved:false,
  mathCorrectCount:0, mathWrongCount:0, mathScore:0, mathTotalStars:0,
  // sound settings
  soundOn:true
};

/* ---------------- DAILY PRACTICE ROUND HOOK ----------------
   Daily Practice runs a short round in each house. Everything else, including
   the Lumvee embed, keeps the full round. */
/* Foxwood Village reads a round's difficulty as 1 (easy) to 3 (hard) when it
   rolls for a collectible. Houses without a difficulty pick stay at the middle. */
function villageTier(value){
  const text=String(value==null?"":value).trim().toLowerCase();
  if(text==="easy")return 1;
  if(text==="hard")return 3;
  if(text==="medium")return 2;
  const number=Number(text);
  if(text!==""&&Number.isFinite(number))return Math.max(1,Math.min(3,Math.round(number)));
  return 2;
}

function dailyRound(normal, short){
  return (typeof window !== "undefined" && window.DAILY_PRACTICE && window.DAILY_PRACTICE.active) ? short : normal;
}

/* ---------------- ANSWER ROW ----------------
   Before an answer the row offers Check (and Clear where the house has one).
   Once the question is answered, Next takes Check's exact place, so the row
   never shows a dead Check beside a second Next. Scoring, round length and the
   Lumvee contract are untouched. */
const ANSWER_ROWS = {
  sentence: { check: "btn-check", clear: "btn-clear", next: "btn-next" },
  fillblank: { check: "btn-fillblank-check", next: "btn-fillblank-next" },
  detective: { check: "btn-detective-check", clear: "btn-detective-clear", next: "btn-detective-next" },
  arithmetic: { check: "btn-arithmetic-check", next: "btn-arithmetic-next" },
  math: { check: "btn-math-check", next: "btn-math-next" }
};

function resetAnswerRow(row){
  const ids = ANSWER_ROWS[row];
  const check = document.getElementById(ids.check);
  const next = document.getElementById(ids.next);
  if(check){ check.hidden = false; check.style.display = ""; check.disabled = false; }
  if(ids.clear){
    const clear = document.getElementById(ids.clear);
    if(clear){ clear.hidden = false; clear.style.display = ""; clear.disabled = false; }
  }
  if(next) next.style.display = "none";
}

function resolveAnswerRow(row){
  const ids = ANSWER_ROWS[row];
  const check = document.getElementById(ids.check);
  const next = document.getElementById(ids.next);
  if(!check || !next) return;
  /* Next takes Check's place in the row. */
  const buttonRow = check.parentNode;
  if(buttonRow && next.parentNode === buttonRow && typeof buttonRow.insertBefore === "function" && check.nextSibling !== next){
    buttonRow.insertBefore(next, check);
  }
  check.hidden = true;
  check.style.display = "none";
  check.disabled = true;
  if(ids.clear){
    const clear = document.getElementById(ids.clear);
    if(clear){ clear.hidden = true; clear.style.display = "none"; clear.disabled = true; }
  }
  next.style.display = "";
}

/* ---------------- SOUND EFFECTS ---------------- */
let audioCtx = null;
function getAudioCtx(){
  if(!audioCtx){
    const AC = window.AudioContext || window.webkitAudioContext;
    if(!AC) return null;
    audioCtx = new AC();
  }
  if(audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function playTone(freq, startTime, duration, type, gainPeak){
  const ctx = getAudioCtx();
  if(!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type || "sine";
  osc.frequency.setValueAtTime(freq, startTime);
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(gainPeak || 0.18, startTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

function playTapSound(){
  if(!state.soundOn) return;
  const ctx = getAudioCtx();
  if(!ctx) return;
  playTone(520, ctx.currentTime, 0.08, "sine", 0.12);
}

function playCorrectSound(){
  if(!state.soundOn) return;
  const ctx = getAudioCtx();
  if(!ctx) return;
  const t = ctx.currentTime;
  playTone(523.25, t, 0.14, "triangle", 0.18);      // C5
  playTone(659.25, t + 0.09, 0.14, "triangle", 0.18); // E5
  playTone(783.99, t + 0.18, 0.22, "triangle", 0.2);  // G5
}

function playWrongSound(){
  if(!state.soundOn) return;
  const ctx = getAudioCtx();
  if(!ctx) return;
  const t = ctx.currentTime;
  playTone(220, t, 0.16, "sawtooth", 0.14);
  playTone(174.61, t + 0.12, 0.2, "sawtooth", 0.14);
}

function playMatchSound(){
  if(!state.soundOn) return;
  const ctx = getAudioCtx();
  if(!ctx) return;
  const t = ctx.currentTime;
  playTone(659.25, t, 0.1, "sine", 0.16);
  playTone(987.77, t + 0.08, 0.16, "sine", 0.18);
}

function playFanfare(){
  if(!state.soundOn) return;
  const ctx = getAudioCtx();
  if(!ctx) return;
  const t = ctx.currentTime;
  const notes = [523.25, 587.33, 659.25, 783.99, 987.77];
  notes.forEach((f, i)=> playTone(f, t + i*0.11, 0.2, "triangle", 0.2));
  playTone(1046.5, t + notes.length*0.11, 0.4, "triangle", 0.24);
}

function playCoinSound(){
  if(!state.soundOn) return;
  const ctx = getAudioCtx();
  if(!ctx) return;
  const t = ctx.currentTime;
  playTone(988, t, 0.08, "square", 0.1);
  playTone(1319, t + 0.06, 0.14, "square", 0.12);
}

function toggleSound(){
  state.soundOn = !state.soundOn;
  document.querySelectorAll(".sound-toggle-btn").forEach(btn=>{
    btn.textContent = state.soundOn ? "🔊" : "🔇";
  });
  if(state.soundOn) playTapSound();
}

/* ---------------- NAV ---------------- */
function goTo(name){
  if (name === "game" || /-game$/.test(name)) { if (window.WAStudent) window.WAStudent.beginAttempt(); }
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  document.getElementById("screen-"+name).classList.add("active");
  window.scrollTo({top:0, behavior:"smooth"});
  if(name==="language"){ state.mode="sentence"; renderLanguageGrid(); }
  if(name==="level") renderLevelGrid();
  if(name==="instructions") renderInstructions();
  if(name==="fillblank-mode") renderFillBlankModeGrid();
  if(name==="fillblank-instructions") renderFillBlankInstructions();
  if(name==="detective-language") renderDetectiveLanguageGrid();
  if(name==="detective-category" || name==="vocab-category") renderWordCategoryGrid(name.split("-")[0]);
  if(name==="detective-difficulty") renderDetectiveDifficultyGrid();
  if(name==="detective-instructions") renderDetectiveInstructions();
  if(name==="mathquiz-year") renderMathQuizYearGrid();
  if(name==="vocab-base"){ state.mode="vocab"; renderVocabBaseGrid(); }
  if(name==="vocab-target") renderVocabTargetGrid();
  if(name==="vocab-difficulty") renderVocabDifficultyGrid();
  if(name==="vocab-instructions") renderVocabInstructions();
  if(name==="story-language"){ state.mode="story"; renderStoryLanguageGrid(); }
  if(name==="story-level") renderStoryLevelGrid();
  if(name==="story-instructions") renderStoryInstructions();
  if(name==="arithmetic-operation"){ state.mode="arithmetic"; }
  if(name==="arithmetic-difficulty") renderArithmeticDifficulty();
  if(name==="arithmetic-instructions") renderArithmeticInstructions();
  if(name==="math-language"){ state.mode="math"; }
  if(name==="math-year") renderMathYearGrid();
  if(name==="math-instructions") renderMathInstructions();
  window.updateLearningHouse?.(name);
}

function renderLanguageGrid(){
  const grid = document.getElementById("language-grid");
  grid.innerHTML = "";
  Object.keys(UI_TEXT).forEach(code=>{
    const t = UI_TEXT[code];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-card" + (state.lang===code ? " selected":"");
    button.innerHTML = `<span class="emoji">${t.flag}</span>${t.langName}`;
    button.onclick = ()=>{ state.lang = code; goTo("level"); };
    grid.appendChild(button);
  });
}

function renderLevelGrid(){
  const t = UI_TEXT[state.lang];
  document.getElementById("level-heading").textContent = t.pickLevel;
  const grid = document.getElementById("level-grid");
  grid.innerHTML = `
    <button type="button" class="choice-card" onclick="goTo('fillblank-mode')"><span class="emoji">🧩</span>${t.fillBlankCard}<small>${t.fillBlankCardSub}</small></button>
    <button type="button" class="choice-card" onclick="pickLevel(1)"><span class="emoji">🌱</span>${t.level1}<small>${t.level1sub}</small></button>
    <button type="button" class="choice-card" onclick="pickLevel(2)"><span class="emoji">🌟</span>${t.level2}<small>${t.level2sub}</small></button>
  `;
}
function pickLevel(lvl){ state.level = lvl; goTo("instructions"); }

function renderFillBlankModeGrid(){
  const t = UI_TEXT[state.lang];
  document.getElementById("fillblank-mode-heading").textContent = t.fillBlankModeHeading;
  const grid = document.getElementById("fillblank-mode-grid");
  grid.innerHTML = `
    <button type="button" class="choice-card" onclick="pickFillBlankMode(1)"><span class="emoji">🔲</span>${t.fillBlankOne}<small>${t.fillBlankOneSub}</small></button>
    <button type="button" class="choice-card" onclick="pickFillBlankMode(2)"><span class="emoji">🟪</span>${t.fillBlankTwo}<small>${t.fillBlankTwoSub}</small></button>
  `;
}
function pickFillBlankMode(n){ state.fillBlankCount = n; goTo("fillblank-instructions"); }

function renderFillBlankInstructions(){
  const t = UI_TEXT[state.lang];
  document.getElementById("fillblank-instr-title").textContent = t.instrTitle;
  document.getElementById("fillblank-instr-text").textContent = t.fillBlankInstrBody;
  document.getElementById("btn-start-fillblank").textContent = "⭐ " + t.startPlay;
}

function renderInstructions(){
  const t = UI_TEXT[state.lang];
  document.getElementById("instr-title").textContent = t.instrTitle;
  document.getElementById("instr-text").textContent = t.instrBody;
  document.getElementById("btn-start-game").textContent = "⭐ " + t.startPlay;
}

/* ---------------- VOCAB MATCH: NAV/RENDER ---------------- */
function renderVocabBaseGrid(){
  const grid = document.getElementById("vocab-base-grid");
  grid.innerHTML = "";
  Object.keys(UI_TEXT).forEach(code=>{
    const t = UI_TEXT[code];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-card" + (state.baseLang===code ? " selected":"");
    button.innerHTML = `<span class="emoji">${t.flag}</span>${t.langName}`;
    button.onclick = ()=>{
      state.baseLang = code;
      if(state.targetLang===code){ state.targetLang = Object.keys(UI_TEXT).find(c=>c!==code); }
      goTo("vocab-target");
    };
    grid.appendChild(button);
  });
  document.getElementById("vocab-base-heading").textContent = UI_TEXT[state.baseLang].vocabPickBase;
}

function renderVocabTargetGrid(){
  const t = UI_TEXT[state.baseLang];
  document.getElementById("vocab-target-heading").textContent = t.vocabPickTarget;
  const grid = document.getElementById("vocab-target-grid");
  grid.innerHTML = "";
  Object.keys(UI_TEXT).filter(code=>code!==state.baseLang).forEach(code=>{
    const lt = UI_TEXT[code];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-card" + (state.targetLang===code ? " selected":"");
    button.innerHTML = `<span class="emoji">${lt.flag}</span>${lt.langName}`;
    button.onclick = ()=>{ state.targetLang = code; state.vocabDifficulty = "mixed"; state.vocabCategory = "mixed"; goTo("vocab-category"); };
    grid.appendChild(button);
  });
}

const VOCAB_ROUND_PAIRS = 8;
const MINI_VOCAB_UI = {
  en:{instructions:"Tap a word, then tap its translation. Match 8 pairs. Play well to unlock the no-hint bonus!", start:"Round 1 · With hints", bonus:"Bonus · No hints", matched:"Matched", select:"Select a word to use hints.", listen:"🔊 Listen", translate:"🌐 Translation", close:"Hide translation", hearHint:"🔊 Hear translation"},
  ms:{instructions:"Ketik perkataan, kemudian ketik terjemahannya. Padankan 8 pasangan. Padankan dengan baik untuk membuka bonus tanpa petunjuk!", start:"Pusingan 1 · Dengan petunjuk", bonus:"Bonus · Tanpa petunjuk", matched:"Padanan", select:"Pilih perkataan untuk petunjuk.", listen:"🔊 Dengar", translate:"🌐 Terjemahan", close:"Sembunyikan terjemahan", hearHint:"🔊 Dengar terjemahan"},
  zh:{instructions:"点击一个词，再点击它的翻译。配对 8 对。表现出色即可解锁无提示奖励回合！", start:"第一回合 · 有提示", bonus:"奖励回合 · 无提示", matched:"已配对", select:"先选一个词语，再用提示。", listen:"🔊 听词语", translate:"🌐 看翻译", close:"收起翻译", hearHint:"🔊 听翻译"}
};
function renderVocabInstructions(){
  const t = UI_TEXT[state.baseLang];
  document.getElementById("vocab-instr-title").textContent = t.vocabInstrTitle;
  document.getElementById("vocab-instr-text").textContent = MINI_VOCAB_UI[state.baseLang].instructions;
  document.getElementById("btn-start-vocab").textContent = "⭐ " + t.vocabStart;
  const demo = wordMatchCards(state.targetLang, state.vocabCategory, state.vocabDifficulty)[0] || WORD_BANK[0];
  const demoRow = document.getElementById("vocab-demo-row");
  demoRow.innerHTML = `
    <span class="demo-tile">${demo[state.baseLang]}</span>
    <span class="arrow">↔</span>
    <span class="demo-tile" style="background:#EAFCF2; box-shadow:0 4px 0 #2A9E63;">${demo[state.targetLang]}</span>
  `;
}

/* ---------------- VOCAB MATCH: GAME LOGIC ---------------- */
function getHintWord(pair){

  const langs = ["en","ms","zh"];

  const hintLang = langs.find(
    l => l !== state.baseLang && l !== state.targetLang
  );

  return pair[hintLang];
}

function toggleTooltip(id){

  document.querySelectorAll(".lang-tooltip.show")
    .forEach(t => {
      if(t.id !== id){
        t.classList.remove("show");
      }
    });

  document.getElementById(id)
    .classList.toggle("show");
}
function speakHintWord(pair){

  const langs = ["en","ms","zh"];

  const hintLang = langs.find(
    l => l !== state.baseLang &&
         l !== state.targetLang
  );

  const text = pair[hintLang];

  const utterance =
    new SpeechSynthesisUtterance(text);

  if(hintLang === "en"){
    utterance.lang = "en-US";
  }
  else if(hintLang === "ms"){
    utterance.lang = "ms-MY";
  }
  else if(hintLang === "zh"){
    utterance.lang = "zh-CN";
  }

  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

function speakTileWord(pair){

  const lang = state.targetLang;
  const text = pair[lang];

  const utterance =
    new SpeechSynthesisUtterance(text);

  if(lang === "en"){
    utterance.lang = "en-US";
  }
  else if(lang === "ms"){
    utterance.lang = "ms-MY";
  }
  else if(lang === "zh"){
    utterance.lang = "zh-CN";
  }

  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}
function startVocabGame(){
  const pairCount = dailyRound(VOCAB_ROUND_PAIRS, 5);
  const usedBase = new Set(), usedTarget = new Set(), pool = [];
  const difficulty = state.vocabDifficulty || "mixed";
  const category = state.vocabCategory || "mixed";
  let ordered = category === "mixed" && difficulty === "mixed"
    ? shuffle(typeof wordMatchCards === "function" ? wordMatchCards(state.targetLang,category,difficulty) : WORD_BANK)
    : matchCategoryPairs(state.baseLang,state.targetLang,category,true,difficulty);
  if(difficulty === "easy" && typeof prioritiseStarterCards === "function"){
    ordered = prioritiseStarterCards(ordered,Math.min(6,pairCount));
  }
  for(const entry of ordered){
    const base = entry[state.baseLang], target = entry[state.targetLang];
    if(usedBase.has(base) || usedTarget.has(target)) continue;
    pool.push(entry);
    usedBase.add(base);
    usedTarget.add(target);
    if(pool.length === pairCount) break;
  }
  if(pool.length < pairCount) { goTo("vocab-difficulty"); return; }
  state.vocabPairs = pool;
  state.leftTiles = shuffle(pool.map((w,i)=>({pairId:i, word:w[state.baseLang], matched:false})));
  state.rightTiles = shuffle(pool.map((w,i)=>({pairId:i, word:w[state.targetLang], matched:false})));
  state.selection = null;
  state.wrongCounts = {};
  state.matchedCount = 0;
  state.vocabScore = 0;
  state.vocabWrong = 0;
  state.vocabFirstTry = 0;
  state.vocabRetried = 0;
  state.vocabMarksPerPair = 50 / pool.length; // hinted round contributes up to 50 marks
  state.vocabTotalPossible = 100; // fixed total: hinted round 50 + no-hints round 50
  state.vocabHintsDisabled = false;
  state.vocabBonusEligible = false;
  state.vocabBonusActive = false;
  state.vocabBonusDone = false;
  goTo("vocab-game");
  document.getElementById("vocab-grid-wrap").style.display = "";
  document.getElementById("vocab-review-wrap").style.display = "none";
  document.getElementById("vocab-bonus-banner").style.display = "none";
  renderVocabBoard();
  updateVocabTopBar();
  document.getElementById("vocab-speech").textContent = MINI_VOCAB_HINT_UI[state.baseLang].how;
}

function updateVocabTopBar(){
  const t = MINI_VOCAB_UI[state.baseLang];
  document.getElementById("vocab-counter").textContent = `${t.matched} ${state.matchedCount}/${state.vocabPairs.length}`;
  document.getElementById("vocab-progress-fill").style.width = (state.matchedCount/state.vocabPairs.length*100)+"%";
  const first = !state.vocabHintsDisabled;
  document.getElementById("vocab-score-pill").textContent = "🏅 " + state.vocabScore + "/" + (first ? 50 : 100);
  const phase = document.getElementById("vocab-phase");
  phase.hidden = false;
  phase.textContent = first ? t.start : t.bonus;
}

const VOCAB_PAIR_COLORS = [
  {bg:"#FFE9EC", border:"#F2718B"},
  {bg:"#FFF3D6", border:"#E8A33D"},
  {bg:"#EAFCF2", border:"#2A9E63"},
  {bg:"#EAF4FF", border:"#4F9DDE"},
  {bg:"#F3EAFF", border:"#9B6BD6"},
  {bg:"#FFE9D6", border:"#E8763D"},
  {bg:"#E6FFF6", border:"#2AB6A0"},
  {bg:"#FFEAF8", border:"#D661C0"},
  {bg:"#F0FFE0", border:"#7AC93C"},
  {bg:"#E9ECFF", border:"#6C7BFF"}
];

const MINI_VOCAB_HINT_UI = {
  en:{hint:"Word hint", done:"Done", meaning:"Translation", how:"Tap words to match. Tap 🔊 for a hint."},
  ms:{hint:"Petunjuk perkataan", done:"Selesai", meaning:"Terjemahan", how:"Ketik perkataan untuk memadankan. Ketik 🔊 untuk petunjuk."},
  zh:{hint:"词语提示", done:"完成", meaning:"翻译", how:"点击词语配对，点击 🔊 查看提示。"}
};
function openMiniVocabHelp(tile, lang){
  if(state.vocabHintsDisabled || tile.matched) return;
  const pair = state.vocabPairs[tile.pairId];
  if(!pair) return;
  const box = document.getElementById("vocab-help");
  const entry = document.getElementById("vocab-help-word");
  const listen = document.getElementById("vocab-help-listen");
  const glossWord = document.getElementById("vocab-help-gloss-word");
  const hearGloss = document.getElementById("vocab-help-hear-gloss");
  const done = document.getElementById("vocab-help-close");
  const t = MINI_VOCAB_UI[state.baseLang];
  const hints = MINI_VOCAB_HINT_UI[state.baseLang];
  const supportsSpeech = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const hintLang = ["en","ms","zh"].find(key => key !== state.baseLang && key !== state.targetLang);
  const hintWord = getHintWord(pair);
  entry.textContent = tile.word;
  entry.lang = lang;
  done.textContent = hints.done;
  done.onclick = () => box.close();
  listen.textContent = t.listen;
  listen.hidden = !supportsSpeech;
  listen.onclick = () => speakSentence(tile.word, lang);
  document.getElementById("vocab-help-gloss-label").textContent = hints.meaning;
  glossWord.textContent = hintWord;
  glossWord.lang = hintLang || "";
  hearGloss.textContent = t.hearHint;
  hearGloss.hidden = !supportsSpeech;
  hearGloss.onclick = () => speakSentence(hintWord, hintLang);
  box.showModal();
}

function renderVocabBoard(){
  for(const [side,tiles] of [["left",state.leftTiles],["right",state.rightTiles]]){
    const col = document.getElementById("vocab-col-"+side);
    const lang = side === "left" ? state.baseLang : state.targetLang;
    col.replaceChildren(...tiles.map((tile,idx)=>{
      const button = document.createElement("button");
      const selected = state.selection?.side === side && state.selection.idx === idx;
      button.type = "button";
      button.className = "vocab-tile" + (tile.matched ? " matched" : "") + (selected ? " selected" : "");
      button.lang = lang;
      if(lang !== "zh" && /[A-Za-z]{10}/.test(tile.word)) button.classList.add("vocab-long-word");
      button.textContent = tile.word;
      button.disabled = tile.matched;
      button.setAttribute("aria-pressed",String(selected));
      if(tile.matched){
        const c = VOCAB_PAIR_COLORS[tile.pairId % VOCAB_PAIR_COLORS.length];
        button.style.background = c.bg;
        button.style.borderColor = c.border;
        button.style.boxShadow = "0 3px 0 " + c.border;
      }
      button.onclick = (e) => {
        selectVocabTile(side, idx);
        if(e.detail === 0){
          const current = col.querySelectorAll(".vocab-tile")[idx];
          if(current && !current.disabled) current.focus();
          else col.querySelector(".vocab-tile:not(:disabled)")?.focus();
        }
      };
      if(state.vocabHintsDisabled) return button;
      const row = document.createElement("div");
      row.className = "vocab-tile-row";
      const hint = document.createElement("button");
      hint.type = "button";
      hint.className = "vocab-tile-hint";
      hint.textContent = "🔊";
      hint.setAttribute("aria-label", MINI_VOCAB_HINT_UI[state.baseLang].hint + ": " + tile.word);
      hint.setAttribute("aria-haspopup","dialog");
      hint.disabled = tile.matched;
      hint.onclick = () => openMiniVocabHelp(tile, lang);
      row.append(button, hint);
      return row;
    }));
  }
}

function selectVocabTile(side, idx){
  const tiles = side==="left" ? state.leftTiles : state.rightTiles;
  if(tiles[idx].matched) return;

  if(!state.selection){
    state.selection = {side, idx};
    playTapSound();
    renderVocabBoard();
    return;
  }
  if(state.selection.side === side){
    // clicking within the same column: switch or clear selection
    state.selection = (state.selection.idx===idx) ? null : {side, idx};
    renderVocabBoard();
    return;
  }

  // Different column: attempt a match
  const leftIdx = side==="left" ? idx : state.selection.idx;
  const rightIdx = side==="right" ? idx : state.selection.idx;
  const leftTile = state.leftTiles[leftIdx];
  const rightTile = state.rightTiles[rightIdx];
  const t = UI_TEXT[state.baseLang];

  if(leftTile.pairId === rightTile.pairId){
    leftTile.matched = true;
    rightTile.matched = true;
    state.matchedCount++;
    const wrongCount = state.wrongCounts[leftTile.pairId] || 0;
    const marksEarned = Math.max(0, state.vocabMarksPerPair - 2*wrongCount);
    state.vocabScore += marksEarned;
    if(wrongCount > 0){ state.vocabWrong++; state.vocabRetried++; } else { state.vocabFirstTry++; }
    state.selection = null;
    document.getElementById("vocab-speech").textContent = t.vocabCorrectMsgs[Math.floor(Math.random()*t.vocabCorrectMsgs.length)];
    document.getElementById("mascot-vocab").classList.add("happy");
    playMatchSound();
    setTimeout(()=>document.getElementById("mascot-vocab").classList.remove("happy"), 650);
    renderVocabBoard();
    updateVocabTopBar();
    if(state.matchedCount>=state.vocabPairs.length){
      if(!state.vocabBonusActive){
        const inLumveeEntry = document.getElementById("quest-reward") &&
          new URLSearchParams(window.location.search).get("entry") === "1";
        state.vocabBonusEligible = Boolean(inLumveeEntry) || state.vocabScore > 45;
      } else {
        state.vocabBonusDone = true;
        state.vocabBonusActive = false;
      }
      setTimeout(showVocabReview, 900);
    } else {
      launchConfetti(10);
    }
  } else {
    state.wrongCounts[leftTile.pairId] = (state.wrongCounts[leftTile.pairId] || 0) + 1;
    state.wrongCounts[rightTile.pairId] = (state.wrongCounts[rightTile.pairId] || 0) + 1;
    document.getElementById("vocab-speech").textContent = t.vocabMismatchMsg;
    document.getElementById("mascot-vocab").classList.add("sad");
    playWrongSound();
    setTimeout(()=>document.getElementById("mascot-vocab").classList.remove("sad"), 500);
    // flash mismatch styling briefly on both tiles
    state.selection = null;
    renderVocabBoard();
    const matchTile = (col, index) => {
      const element = document.getElementById("vocab-col-" + col).children[index];
      return element?.classList.contains("vocab-tile-row") ? element.firstElementChild : element;
    };
    const leftEl = matchTile("left",leftIdx);
    const rightEl = matchTile("right",rightIdx);
    if(leftEl) leftEl.classList.add("mismatch");
    if(rightEl) rightEl.classList.add("mismatch");
  }
}

function showVocabReview(){
  const t = UI_TEXT[state.baseLang];
  document.getElementById("vocab-grid-wrap").style.display = "none";
  const hintDialog = document.getElementById("vocab-help");
  if(hintDialog?.open) hintDialog.close();
  document.getElementById("vocab-review-wrap").style.display = "";
  document.getElementById("vocab-review-title").textContent =
    state.vocabBonusDone ? t.vocabBonusReviewTitle : t.vocabReviewTitle;
  document.getElementById("btn-vocab-continue").textContent =
    (!state.vocabBonusDone && state.vocabBonusEligible) ? t.vocabBonusBtn : t.vocabContinueBtn;
  const listEl = document.getElementById("vocab-review-list");
  listEl.innerHTML = "";
  state.vocabPairs.forEach((pair, pairId)=>{
    const c = VOCAB_PAIR_COLORS[pairId % VOCAB_PAIR_COLORS.length];
    const row = document.createElement("div");
    row.className = "vocab-review-pair";
    row.style.setProperty("--pair-bg", c.bg);
    row.style.setProperty("--pair-border", c.border);
    const source = document.createElement("span");
    source.lang = state.baseLang;
    source.textContent = pair[state.baseLang];
    const link = document.createElement("span");
    link.className = "vocab-review-link";
    link.setAttribute("aria-hidden", "true");
    link.textContent = "↔";
    const target = document.createElement("span");
    target.lang = state.targetLang;
    target.textContent = pair[state.targetLang];
    row.append(source, link, target);
    listEl.appendChild(row);
  });
  document.getElementById("vocab-speech").textContent = t.vocabCorrectMsgs[Math.floor(Math.random()*t.vocabCorrectMsgs.length)];
  launchConfetti(20);
}

function vocabContinueAfterReview(){
  if(state.vocabBonusEligible && !state.vocabBonusDone && !state.vocabBonusActive){
    startVocabBonusRound();
  } else {
    showVocabResults();
  }
}

function startVocabBonusRound(){
  const t = UI_TEXT[state.baseLang];
  state.vocabBonusActive = true;
  state.vocabHintsDisabled = true;
  state.leftTiles = shuffle(state.vocabPairs.map((w,i)=>({pairId:i, word:w[state.baseLang], matched:false})));
  state.rightTiles = shuffle(state.vocabPairs.map((w,i)=>({pairId:i, word:w[state.targetLang], matched:false})));
  state.selection = null;
  state.wrongCounts = {};
  state.matchedCount = 0;
  // Keep the displayed maximum fixed at 100; the no-hints round contributes the remaining 50 marks.
  document.getElementById("vocab-grid-wrap").style.display = "";
  document.getElementById("vocab-review-wrap").style.display = "none";
  const banner = document.getElementById("vocab-bonus-banner");
  banner.style.display = "none";
  banner.textContent = t.vocabBonusBanner;
  renderVocabBoard();
  updateVocabTopBar();
  document.getElementById("vocab-speech").textContent = t.vocabBonusSpeech;
  document.getElementById("mascot-vocab").classList.add("happy");
  setTimeout(()=>document.getElementById("mascot-vocab").classList.remove("happy"), 900);
}

function showVocabResults(){
  const t = UI_TEXT[state.baseLang];
  document.getElementById("vocab-bonus-banner").style.display = "none";
  const score = state.vocabScore;
  const total = state.vocabTotalPossible || Math.round(state.matchedCount * state.vocabMarksPerPair);
  const ratio = total ? score/total : 0;
  const starsEarned = Math.round(ratio * 10);
  let gradeKey;
  if(state.matchedCount===0) gradeKey="F";
  else if(ratio>=0.9) gradeKey="A+";
  else if(ratio>=0.75) gradeKey="A";
  else if(ratio>=0.6) gradeKey="B";
  else if(ratio>=0.4) gradeKey="C";
  else if(ratio>0) gradeKey="D";
  else gradeKey="F";
  const g = t.grades[gradeKey];
  document.getElementById("grade-emoji").textContent = g.emoji;
  document.getElementById("grade-label").textContent = g.label;
  document.getElementById("grade-msg").textContent = g.msg;
  document.getElementById("stat-score").textContent = score + "/" + total;
  document.getElementById("stat-correct").textContent = state.vocabFirstTry;
  document.getElementById("stat-wrong").textContent = state.vocabWrong;
  document.getElementById("stat-correct-label").textContent = t.vocabCorrectLbl;
  document.getElementById("stat-wrong-label").textContent = t.vocabWrongLbl;
  document.getElementById("stars-row").textContent = "⭐".repeat(starsEarned) + "☆".repeat(Math.max(0,10-starsEarned));

  const btn1 = document.getElementById("btn-result-1");
  const btn2 = document.getElementById("btn-result-2");
  const btn3 = document.getElementById("btn-result-3");
  btn1.textContent = "🔁 " + t.vocabStart;
  btn1.onclick = startVocabGame;
  btn2.textContent = "🌐 " + t.changeLangs;
  btn2.onclick = ()=>goTo("vocab-base");
  btn3.onclick = ()=>goTo("welcome");

  window.WAStudent.recordAttempt({gameMode:"word-match",score:state.vocabScore,maxScore:100,correct:state.matchedCount,incorrect:state.vocabWrong,difficulty:villageTier(state.vocabDifficulty),hintsUsed:state.vocabHintsDisabled?0:1});
  goTo("results");
  if(ratio>=0.6){ playFanfare(); launchConfetti(40); }
}

/* ---------------- STORY BLANKS: NAV/RENDER ---------------- */
function renderStoryLanguageGrid(){
  const grid = document.getElementById("story-language-grid");
  grid.innerHTML = "";
  Object.keys(UI_TEXT).forEach(code=>{
    const t = UI_TEXT[code];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-card" + (state.storyLang===code ? " selected":"");
    button.innerHTML = `<span class="emoji">${t.flag}</span>${t.langName}`;
    button.onclick = ()=>{ state.storyLang = code; goTo("story-level"); };
    grid.appendChild(button);
  });
}

function renderStoryLevelGrid(){
  const t = UI_TEXT[state.storyLang];
  document.getElementById("story-level-heading").textContent = t.pickLevel;
  const grid = document.getElementById("story-level-grid");
  grid.innerHTML = `
    <button type="button" class="choice-card" onclick="pickStoryLevel(1)"><span class="emoji">🌱</span>${t.level1}<small>${t.storyLevel1Sub}</small></button>
    <button type="button" class="choice-card" onclick="pickStoryLevel(2)"><span class="emoji">🌟</span>${t.level2}<small>${t.storyLevel2Sub}</small></button>
  `;
}
function pickStoryLevel(lvl){ state.storyLevel = lvl; goTo("story-instructions"); }

function renderStoryInstructions(){
  const t = UI_TEXT[state.storyLang];
  document.getElementById("story-instr-title").textContent = t.storyInstrTitle;
  document.getElementById("story-instr-text").textContent = t.storyInstrBody;
  document.getElementById("story-load-message").textContent = "";
  document.getElementById("btn-start-story").textContent = "⭐ " + t.storyStart;
}

/* ---------------- STORY BLANKS: GAME LOGIC ---------------- */
const STORY_ROUND_LENGTH = 2;
const STORY_WRONG_TILE_COST = 2;
const STORY_MARKS_PER_BLANK = 10;
const storyPacks = new Map();
const storyDecks = new Map();

function storyBlankCount(level){ return level === 2 ? 8 : 5; }

function fetchStoryPack(lang, level){
  const key = lang + "-" + level;
  if(!storyPacks.has(key)){
    const path = "assets/story-blanks/" + key + ".json?v=two-story-2";
    const pending = fetch(path).then(response=>{
      if(!response.ok) throw Error("Story pack unavailable");
      return response.json();
    }).then(rows=>{
      if(!Array.isArray(rows) || rows.length < STORY_ROUND_LENGTH ||
        rows.some(q=>q.standard !== level || Object.keys(q.answers).length !== storyBlankCount(level))){
        throw Error("Story pack has the wrong level or blank count");
      }
      return rows;
    }).catch(err=>{
      storyPacks.delete(key);
      throw err;
    });
    storyPacks.set(key,pending);
  }
  return storyPacks.get(key);
}

function drawStoryRound(rows, key){
  let {remaining, previous} = storyDecks.get(key) || {remaining:[], previous:[]};
  const chosen = [];
  while(chosen.length < dailyRound(STORY_ROUND_LENGTH, 1)){
    if(!remaining.length){
      const avoid = new Set([...previous,...chosen].map(q=>q.id));
      const fresh = shuffle(rows);
      remaining = fresh.filter(q=>!avoid.has(q.id)).concat(fresh.filter(q=>avoid.has(q.id)));
    }
    const next = remaining.shift();
    if(!chosen.some(q=>q.id === next.id)) chosen.push(next);
  }
  storyDecks.set(key,{remaining,previous:chosen});
  return chosen;
}

async function startStoryGame(){
  const lang = state.storyLang;
  const level = state.storyLevel;
  const fromResults = document.getElementById("screen-results").classList.contains("active");
  const origin = document.getElementById(fromResults ? "screen-results" : "screen-story-instructions");
  const button = document.getElementById(fromResults ? "btn-result-1" : "btn-start-story");
  if(button.disabled) return;
  const t = UI_TEXT[lang];
  const notice = document.getElementById("story-load-message");
  notice.textContent = "";
  if(fromResults){
    // Retry uses the same pack or shows a recoverable loading error.
    goTo("story-instructions");
    return startStoryGame();
  }
  button.disabled = true;
  button.textContent = t.storyLoading;
  try {
    const pool = await fetchStoryPack(lang,level);
    if(!origin.classList.contains("active") || lang !== state.storyLang || level !== state.storyLevel) return;
    state.storyQuestions = drawStoryRound(pool,lang + "-" + level);
    state.storyIndex = 0;
    state.storyCorrectCount = 0;
    state.storyWrongCount = 0;
    state.storyScore = 0;
    state.storyMarksPerStory = storyBlankCount(level) * STORY_MARKS_PER_BLANK;
    goTo("story-game");
    loadStoryQuestion();
  } catch {
    if(origin.classList.contains("active")) notice.textContent = t.storyLoadError;
  } finally {
    button.disabled = false;
    button.textContent = "⭐ " + t.storyStart;
  }
}

function updateStoryPoints(){
  const t = UI_TEXT[state.storyLang];
  const points = state.storyPoints + "/" + state.storyMarksPerStory;
  const pill = document.getElementById("story-score-pill");
  pill.textContent = "🏅 " + points;
  pill.setAttribute("aria-label",t.storyPointsLabel + " " + points);
  const active = state.storySelectedBlank;
  const label = active < 0
    ? t.storyComplete
    : t.storyBlank + " " + (active+1) + ": " + state.storyBlankMarks[active] + "/" + STORY_MARKS_PER_BLANK;
  document.getElementById("story-speech").textContent = label;
  document.getElementById("story-tray-heading").textContent = label;
  const raw = state.storyQuestions[state.storyIndex]?.story || "";
  const marker = "____" + (active+1) + "____";
  const sentences = typeof Intl.Segmenter === "function"
    ? Array.from(new Intl.Segmenter(state.storyLang, {granularity:"sentence"}).segment(raw), row=>row.segment)
    : raw.split(/(?<=[。！？!?]|[.])\s*/);
  const sentence = active < 0 ? "" : sentences.find(part=>part.includes(marker)) || raw;
  document.getElementById("story-tray-context").textContent = active < 0 ? "" : sentence.trim().replace(/____(\d)____/g, (_, n)=>state.storyPlaced[+n-1]?.word || (+n === active+1 ? "[" + n + " …]" : "…"));
}

function loadStoryQuestion(){
  const t = UI_TEXT[state.storyLang];
  const q = state.storyQuestions[state.storyIndex];
  state.storyPoints = state.storyMarksPerStory;
  state.storySettled = false;
  state.storyWrongBlank = -1;
  state.storySelectedBlank = 0;
  state.storyPlaced = new Array(storyBlankCount(q.standard)).fill(null);
  state.storyBlankMarks = state.storyPlaced.map(()=>STORY_MARKS_PER_BLANK);
  state.storyBank = shuffle(q.word_bank.map((w,i)=>({word:w,id:i,used:false})));
  document.getElementById("story-counter").textContent = t.storyCounter + " " + (state.storyIndex+1) + "/" + state.storyQuestions.length;
  document.getElementById("story-progress-fill").style.width = ((state.storyIndex)/state.storyQuestions.length*100)+"%";
  document.getElementById("story-title").textContent = q.title;
  const pageArt = document.getElementById("story-illustration");
  const artImage = document.getElementById("story-illustration-image");
  const alt = typeof STORY_BLANKS_ART === "object" && Object.hasOwn(STORY_BLANKS_ART,q.id)
    ? STORY_BLANKS_ART[q.id] : "";
  pageArt.hidden = !alt;
  if(alt){
    artImage.alt = alt;
    artImage.onerror = ()=>{ pageArt.hidden = true; };
    artImage.src = "assets/story-blanks/art/" + q.id.toLowerCase() + ".webp";
  } else {
    artImage.onerror = null;
    artImage.removeAttribute("src");
    artImage.alt = "";
  }
  document.getElementById("story-hint-line").textContent = q.hint;
  const feedback = document.getElementById("story-feedback-line");
  feedback.textContent = "";
  feedback.className = "feedback-line";
  document.getElementById("story-next-row").hidden = true;
  document.getElementById("story-word-bank").hidden = false;
  document.getElementById("story-hint-line").hidden = false;
  document.getElementById("mascot-story").classList.remove("happy","sad");
  updateStoryPoints();
  renderStoryText();
  renderStoryBank();
}

function renderStoryText(){
  const q = state.storyQuestions[state.storyIndex];
  const t = UI_TEXT[state.storyLang];
  const container = document.getElementById("story-text");
  container.replaceChildren();
  q.story.split(/____(\d)____/).forEach((part,i)=>{
    if(i % 2 === 0){
      if(part) container.appendChild(document.createTextNode(part));
      return;
    }
    const num = Number(part);
    const index = num-1;
    const placed = state.storyPlaced[index];
    const picked = !placed && index === state.storySelectedBlank;
    const el = document.createElement(placed ? "span" : "button");
    el.className = "story-blank" + (placed ? (placed.revealed ? " filled revealed" : " filled correct") : picked ? " selected" : "") +
      (index === state.storyWrongBlank ? " wrong" : "");
    el.textContent = placed ? placed.word : num + " ···";
    if(placed) {
      el.title = placed.word === q.answers[String(num)] ? q.explanations[String(num)] : t.storyAltCorrect;
      if(placed.revealed) el.setAttribute("aria-label",t.storyRevealed + " " + placed.word);
    }
    if(!placed){
      el.type = "button";
      el.setAttribute("aria-label",t.storyBlank + " " + num + ", " + state.storyBlankMarks[index] + "/" + STORY_MARKS_PER_BLANK);
      el.setAttribute("aria-pressed",String(picked));
      el.onclick = event=>{
        if(state.storySettled) return;
        if(state.storySelectedBlank !== index) document.getElementById("story-feedback-line").textContent = "";
        state.storySelectedBlank = index;
        state.storyWrongBlank = -1;
        updateStoryPoints();
        renderStoryText();
        if(event.detail === 0) document.querySelector("#story-word-bank button:not(:disabled)")?.focus();
      };
    }
    container.appendChild(el);
  });
}

function renderStoryBank(){
  const bank = document.getElementById("story-word-bank");
  bank.replaceChildren();
  for(const tile of state.storyBank){
    const el = document.createElement("button");
    el.type = "button";
    el.className = "bank-tile" + (tile.used ? " used" : "");
    el.textContent = tile.word;
    el.disabled = tile.used || state.storySettled;
    el.onclick = event=>placeStoryTile(tile.id,event.detail === 0);
    bank.appendChild(el);
  }
}

// Accept only the choices reviewed for this blank, never blanket synonyms.
function storyTileFits(q,index,word){
  const key = String(index+1);
  return word === q.answers[key] || q.alternatives?.[key]?.includes(word) === true;
}

// Match physical tiles, not distinct words: separate copies can fill repeated
// answers. Prefer the canonical answer when multiple complete plans exist.
function planStoryAnswers(q,placed,bank,skip=-1,reservedId=-1){
  const available = bank.filter(t=>!t.used && t.id !== reservedId);
  const pending = placed.flatMap((value,index)=>value || index === skip ? [] : [index]);
  const choices = pending.map(index=>available
    .map((tile,pos)=>({tile,pos}))
    .filter(({tile})=>storyTileFits(q,index,tile.word))
    .sort((a,b)=>Number(b.tile.word===q.answers[String(index+1)])-Number(a.tile.word===q.answers[String(index+1)]))
  );
  const dead = new Set();
  const plan = Array(placed.length).fill(null);
  function assign(cursor,used){
    if(cursor===pending.length) return true;
    const key = cursor + ":" + used;
    if(dead.has(key)) return false;
    for(const {tile,pos} of choices[cursor]){
      const bit = 1 << pos;
      if(used & bit) continue;
      plan[pending[cursor]] = tile;
      if(assign(cursor+1,used|bit)) return true;
    }
    plan[pending[cursor]] = null;
    dead.add(key);
    return false;
  }
  return assign(0,0) ? plan : null;
}

function placeStoryTile(id, keyboard = false){
  if(state.storySettled) return;
  const tile = state.storyBank.find(t=>t.id === id);
  if(!tile || tile.used) return;
  const index = state.storySelectedBlank;
  if(index < 0 || state.storyPlaced[index]) return;
  const t = UI_TEXT[state.storyLang];
  const q = state.storyQuestions[state.storyIndex];
  const feedback = document.getElementById("story-feedback-line");
  const mascot = document.getElementById("mascot-story");
  if(!storyTileFits(q,index,tile.word)){
    const cost = Math.min(STORY_WRONG_TILE_COST,state.storyBlankMarks[index]);
    state.storyBlankMarks[index] -= cost;
    state.storyPoints -= cost;
    state.storyWrongCount++;
    mascot.classList.remove("happy");
    mascot.classList.add("sad");
    feedback.className = "feedback-line no";
    playWrongSound();
    if(state.storyBlankMarks[index] === 0){
      // An already accepted alternative may have used the canonical tile.
      // Reveal a tile from a complete remaining solution instead.
      const revealTile = planStoryAnswers(q,state.storyPlaced,state.storyBank)?.[index];
      if(!revealTile) return; // Published packs must always have a complete plan.
      feedback.className = "feedback-line story-reveal";
      feedback.textContent = t.storyRevealed + " " + revealTile.word;
      resolveStoryBlank(index,revealTile,true,keyboard);
    } else {
      state.storyWrongBlank = index;
      feedback.textContent = "↻ " + t.storyTryAnother + " (−" + cost + " " + t.marksWord + ")";
      updateStoryPoints();
      renderStoryText();
    }
    return;
  }

  if(q.alternatives && !planStoryAnswers(q,state.storyPlaced,state.storyBank,index,tile.id)){
    state.storyWrongBlank = -1;
    feedback.className = "feedback-line story-reveal";
    feedback.textContent = t.storySaveTile;
    renderStoryText();
    return;
  }
  mascot.classList.remove("sad");
  mascot.classList.add("happy");
  feedback.className = "feedback-line ok";
  feedback.textContent = "✓ " + (tile.word === q.answers[String(index+1)] ? t.storyTileCorrect : t.storyAltCorrect);
  playCorrectSound();
  resolveStoryBlank(index,tile,false,keyboard);
}

function resolveStoryBlank(index,tile,revealed,keyboard){
  tile.used = true;
  state.storyPlaced[index] = {word:tile.word,revealed};
  state.storyWrongBlank = -1;
  state.storySelectedBlank = state.storyPlaced.indexOf(null);
  updateStoryPoints();
  renderStoryText();

  if(state.storySelectedBlank === -1){
    state.storySettled = true;
    state.storyCorrectCount++;
    state.storyScore += state.storyPoints;
    document.getElementById("story-progress-fill").style.width = ((state.storyIndex+1)/state.storyQuestions.length*100)+"%";
    document.getElementById("story-word-bank").hidden = true;
    document.getElementById("story-hint-line").hidden = true;
    if(!revealed) document.getElementById("story-feedback-line").textContent = "";
    const t = UI_TEXT[state.storyLang];
    const next = document.getElementById("btn-story-next");
    next.textContent = state.storyIndex+1 === state.storyQuestions.length ? t.storyResults : t.storyNext;
    document.getElementById("story-next-row").hidden = false;
    if(keyboard) next.focus();
  }
  renderStoryBank();
  if(keyboard && !state.storySettled) document.querySelector("#story-word-bank button:not(:disabled)")?.focus();
}

function nextStoryQuestion(){
  if(!state.storySettled || !document.getElementById("screen-story-game").classList.contains("active")) return;
  state.storyIndex++;
  if(state.storyIndex >= state.storyQuestions.length) showStoryResults();
  else {
    loadStoryQuestion();
    document.getElementById("story-title").focus({preventScroll:true});
    document.getElementById("story-title").scrollIntoView({block:"center",behavior:"instant"});
  }
}


function showStoryResults(){
  const t = UI_TEXT[state.storyLang];
  const attempted = state.storyCorrectCount; // Early exit includes only finished stories.
  const total = Math.round(attempted * state.storyMarksPerStory);
  const score = state.storyScore;
  const ratio = total ? score/total : 0;
  const starsEarned = Math.round(ratio * 10);
  let gradeKey;
  if(total===0) gradeKey="F";
  else if(ratio>=0.9) gradeKey="A+";
  else if(ratio>=0.75) gradeKey="A";
  else if(ratio>=0.6) gradeKey="B";
  else if(ratio>=0.4) gradeKey="C";
  else if(ratio>0) gradeKey="D";
  else gradeKey="F";
  const g = t.grades[gradeKey];
  document.getElementById("grade-emoji").textContent = g.emoji;
  document.getElementById("grade-label").textContent = g.label;
  document.getElementById("grade-msg").textContent = g.msg;
  document.getElementById("stat-score").textContent = score + "/" + total;
  document.getElementById("stat-correct").textContent = state.storyCorrectCount;
  document.getElementById("stat-wrong").textContent = state.storyWrongCount;
  document.getElementById("stat-correct-label").textContent = t.storyStatFinished;
  document.getElementById("stat-wrong-label").textContent = t.storyStatWrong;
  document.getElementById("stars-row").textContent = "⭐".repeat(starsEarned) + "☆".repeat(Math.max(0,10-starsEarned));

  const btn1 = document.getElementById("btn-result-1");
  const btn2 = document.getElementById("btn-result-2");
  const btn3 = document.getElementById("btn-result-3");
  btn1.textContent = "🔁 " + t.storyStart;
  btn1.onclick = startStoryGame;
  btn2.textContent = "🌐 " + t.changeLangs;
  btn2.onclick = ()=>goTo("story-level");
  btn3.onclick = ()=>goTo("welcome");

  window.WAStudent.recordAttempt({gameMode:"story-blanks",score:state.storyScore,maxScore:total||state.storyMarksPerStory * STORY_ROUND_LENGTH,correct:state.storyCorrectCount,incorrect:state.storyWrongCount,difficulty:villageTier(state.storyLevel),hintsUsed:0});
  goTo("results");
  if(ratio>=0.6){ playFanfare(); launchConfetti(40); }
}

/* ---------------- ARITHMETIC PRACTICE ---------------- */
function arithmeticOperationLabel(){
  return state.arithmeticOperation === "mixed" ? "Mixed Practice" : ARITHMETIC_OPERATIONS[state.arithmeticOperation].label;
}

function pickArithmeticOperation(operation){
  if(operation !== "mixed" && !ARITHMETIC_OPERATIONS[operation]) return;
  state.arithmeticOperation = operation;
  goTo("arithmetic-difficulty");
}

function renderArithmeticDifficulty(){
  document.getElementById("arithmetic-operation-label").textContent = arithmeticOperationLabel();
  const grid = document.getElementById("arithmetic-difficulty-grid");
  grid.replaceChildren();
  Object.entries(ARITHMETIC_LEVELS).forEach(([key, level])=>{
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-card";
    let detail;
    if(state.arithmeticOperation === "addition") detail = "Totals up to " + level.limit.toLocaleString("en");
    else if(state.arithmeticOperation === "subtraction") detail = "Numbers up to " + level.limit.toLocaleString("en");
    else if(state.arithmeticOperation === "multiplication") detail = "Factors from " + (level.minMultiplier ?? 0) + " to " + level.factor;
    else if(state.arithmeticOperation === "division") detail = "Divisors 1–" + level.factor + "; answers 0–" + level.factor;
    else detail = "+ / − up to " + level.limit.toLocaleString("en") + (level.minMultiplier ? "; × factors " + level.minMultiplier + "–" + level.factor + "; ÷ facts up to " + level.factor : "; × / ÷ facts up to " + level.factor);
    button.innerHTML = '<span class="emoji">' + level.emoji + '</span>' + level.label + '<small>' + detail + '</small>';
    button.onclick = ()=>{
      state.arithmeticDifficulty = key;
      goTo("arithmetic-instructions");
    };
    grid.appendChild(button);
  });
}

function renderArithmeticInstructions(){
  document.getElementById("arithmetic-instr-settings").textContent = arithmeticOperationLabel() + " · " + ARITHMETIC_LEVELS[state.arithmeticDifficulty].label;
}

function startArithmeticGame(){
  state.mode = "arithmetic";
  state.arithmeticIndex = 0;
  state.arithmeticCorrectCount = 0;
  state.arithmeticWrongCount = 0;
  state.arithmeticScore = 0;
  state.arithmeticFinished = false;
  state.arithmeticQuestion = null;
  state.arithmeticUsed = new Set();
  const operations = Object.keys(ARITHMETIC_OPERATIONS);
  // Two of each operation, plus two random extras, in a shuffled ten-question round.
  state.arithmeticSchedule = state.arithmeticOperation === "mixed"
    ? shuffle(operations.concat(operations, shuffle(operations).slice(0,2)))
    : Array(state.arithmeticTotalQuestions).fill(state.arithmeticOperation);
  goTo("arithmetic-game");
  loadArithmeticQuestion();
}

function generateArithmeticQuestion(operation, difficulty, used){
  const level = ARITHMETIC_LEVELS[difficulty];
  const isBasic = operation === "addition" || operation === "subtraction";
  const width = (isBasic ? level.limit : level.factor) + 1;
  const minMultiplier = level.minMultiplier ?? 0;
  const multiplierWidth = width - minMultiplier;
  const size = isBasic ? width * (width + 1) / 2 : operation === "division" ? level.factor * width : multiplierWidth * multiplierWidth;
  const start = Math.floor(Math.random() * size);
  const numberUse = Array(width).fill(0), answerUse = Array(width).fill(0);
  if(!isBasic){
    for(const key of used){
      const [mode, first, second] = key.split(":");
      if(mode !== operation) continue;
      const a = Number(first), b = Number(second);
      if(operation === "multiplication"){
        numberUse[a]++;
        numberUse[b]++;
      } else {
        numberUse[b]++;
        answerUse[a / b]++;
      }
    }
  }
  let chosen = null, bestUse = Infinity, tied = 0;
  // Scan a finite set of number combinations, without constructing a bank.
  // Addition/subtraction use a random starting pair. Facts use random ties
  // between the best-balanced unused choices, even with repeated random values.
  for(let offset=0; offset<size; offset++){
    const pair = (start + offset) % size;
    let a, b, answer;
    if(isBasic){
      // Decode a uniformly chosen position in the triangle of valid pairs.
      // Scanning a square of pairs would overproduce questions ending in zero.
      const row = Math.floor((Math.sqrt(8 * pair + 1) - 1) / 2);
      const column = pair - row * (row + 1) / 2;
      a = operation === "addition" ? column : row;
      b = operation === "addition" ? row - column : column;
      answer = operation === "addition" ? row : row - column;
    } else if(operation === "multiplication"){
      a = minMultiplier + Math.floor(pair / multiplierWidth);
      b = minMultiplier + pair % multiplierWidth;
      answer = a * b;
    } else {
      answer = pair % width;
      b = Math.floor(pair / width) + 1;
      a = b * answer;
    }
    // Multiplication facts are identical when the factors change order.
    const key = operation === "multiplication"
      ? operation + ":" + Math.min(a, b) + ":" + Math.max(a, b)
      : operation + ":" + a + ":" + b;
    if(used.has(key)) continue;
    const question = {operation, a, b, answer, key};
    if(isBasic){
      used.add(key);
      return question;
    }
    // Prefer the least-practised numbers, choosing randomly between equal
    // candidates. Count both multiplication factors, including equal factors.
    // For division, balance divisors and whole-number answers independently.
    const use = operation === "multiplication"
      ? numberUse[a] + numberUse[b] + (a === b ? 1 : 0)
      : numberUse[b] + answerUse[answer];
    if(use < bestUse){ bestUse = use; tied = 0; }
    if(use === bestUse && Math.random() * ++tied < 1) chosen = question;
  }
  if(chosen){ used.add(chosen.key); return chosen; }
  throw new Error("No unused arithmetic questions remain for this level.");
}

function loadArithmeticQuestion(){
  state.arithmeticQuestion = generateArithmeticQuestion(state.arithmeticSchedule[state.arithmeticIndex], state.arithmeticDifficulty, state.arithmeticUsed);
  state.arithmeticAttempts = 0;
  state.arithmeticResolved = false;
  const q = state.arithmeticQuestion;
  document.getElementById("mascot-arithmetic").classList.remove("happy","sad");
  document.getElementById("arithmetic-counter").textContent = "Q " + (state.arithmeticIndex + 1) + "/" + state.arithmeticTotalQuestions;
  document.getElementById("arithmetic-game-settings").textContent = arithmeticOperationLabel() + " · " + ARITHMETIC_LEVELS[state.arithmeticDifficulty].label;
  document.getElementById("arithmetic-equation").textContent = q.a + " " + ARITHMETIC_OPERATIONS[q.operation].symbol + " " + q.b + " = ?";
  document.getElementById("arithmetic-answer").value = "";
  document.getElementById("arithmetic-feedback").textContent = "";
  document.getElementById("arithmetic-feedback").className = "feedback-line";
  document.querySelectorAll(".arithmetic-key").forEach(button=>button.disabled=false);
  resetAnswerRow("arithmetic");
  updateArithmeticProgress();
  document.getElementById("arithmetic-answer").focus({preventScroll:true});
}

function updateArithmeticProgress(){
  const completed = state.arithmeticCorrectCount + state.arithmeticWrongCount;
  document.getElementById("arithmetic-progress-fill").style.width = (completed / state.arithmeticTotalQuestions * 100) + "%";
  document.getElementById("arithmetic-progress").setAttribute("aria-valuenow", completed);
  document.getElementById("arithmetic-score-pill").textContent = "🏅 " + state.arithmeticScore + "/" + (state.arithmeticTotalQuestions * 10);
}

function enterArithmeticKey(key){
  if(state.arithmeticResolved || state.arithmeticFinished || !state.arithmeticQuestion) return;
  const input = document.getElementById("arithmetic-answer");
  if(key === "clear") input.value = "";
  else if(key === "backspace") input.value = input.value.slice(0,-1);
  else if(/^[0-9]$/.test(key)){
    if(input.value === "0") input.value = key;
    else if(input.value.length < input.maxLength) input.value += key;
  }
}

function arithmeticRetryTip(operation, difficulty){
  switch(operation){
    case "addition": return difficulty === "easy"
      ? "Start at the bigger number and count on."
      : "Break the number you are adding into hundreds, tens and ones.";
    case "subtraction": return difficulty === "easy"
      ? "Start at the first number and count back."
      : "Subtract in parts: hundreds, then tens, then ones.";
    case "multiplication": return "Think of equal groups. Count the same amount in each group.";
    case "division": return "Make equal groups of the second number. Count how many groups fit.";
    default: return "Take it one step at a time.";
  }
}

function checkArithmeticAnswer(){
  if(state.arithmeticResolved || state.arithmeticFinished || !state.arithmeticQuestion) return;
  const input = document.getElementById("arithmetic-answer");
  const feedback = document.getElementById("arithmetic-feedback");
  if(!/^[0-9]+$/.test(input.value)){
    feedback.className = "feedback-line no";
    feedback.textContent = "Enter your answer using the number pad.";
    return;
  }
  const q = state.arithmeticQuestion;
  if(Number(input.value) === q.answer){
    const marks = state.arithmeticAttempts === 0 ? 10 : 5;
    state.arithmeticScore += marks;
    state.arithmeticCorrectCount++;
    feedback.className = "feedback-line ok";
    feedback.textContent = "✅ Great job! +" + marks + " marks. " + q.a + " " + ARITHMETIC_OPERATIONS[q.operation].symbol + " " + q.b + " = " + q.answer;
    document.getElementById("mascot-arithmetic").classList.add("happy");
    playCorrectSound();
    resolveArithmeticQuestion();
  } else {
    state.arithmeticAttempts++;
    playWrongSound();
    feedback.className = "feedback-line no";
    if(state.arithmeticAttempts >= 2){
      state.arithmeticWrongCount++;
      feedback.textContent = "💡 Let's check: " + q.a + " " + ARITHMETIC_OPERATIONS[q.operation].symbol + " " + q.b + " = " + q.answer + ". Keep practising!";
      document.getElementById("mascot-arithmetic").classList.add("sad");
      resolveArithmeticQuestion();
    } else {
      feedback.className = "feedback-line arithmetic-retry";
      feedback.textContent = arithmeticRetryTip(q.operation, state.arithmeticDifficulty) + " 1 try left · 5 marks.";
      input.value = "";
      input.focus({preventScroll:true});
      // Bring the retry advice into view without shifting the keypad on wider screens.
      feedback.scrollIntoView?.({block:"nearest"});
    }
  }
}

function resolveArithmeticQuestion(){
  state.arithmeticResolved = true;
  document.querySelectorAll(".arithmetic-key").forEach(button=>button.disabled=true);
  const next = document.getElementById("btn-arithmetic-next");
  next.textContent = state.arithmeticIndex === state.arithmeticTotalQuestions - 1 ? "See Results ▶" : "Next ▶";
  resolveAnswerRow("arithmetic");
  updateArithmeticProgress();
  next.focus({preventScroll:true});
}

function nextArithmeticQuestion(){
  if(!state.arithmeticResolved || state.arithmeticFinished) return;
  state.arithmeticIndex++;
  if(state.arithmeticIndex >= state.arithmeticTotalQuestions) showArithmeticResults();
  else loadArithmeticQuestion();
}

function showArithmeticResults(){
  if(state.arithmeticFinished) return;
  state.arithmeticFinished = true;
  state.arithmeticResolved = true;
  const attempted = state.arithmeticCorrectCount + state.arithmeticWrongCount;
  if(attempted === 0){ goTo("welcome"); return; }
  const score = state.arithmeticScore, maxScore = attempted * 10, ratio = score / maxScore;
  const gradeKey = ratio >= .9 ? "A+" : ratio >= .75 ? "A" : ratio >= .6 ? "B" : ratio >= .4 ? "C" : ratio > 0 ? "D" : "F";
  const grade = UI_TEXT.en.grades[gradeKey];
  document.getElementById("grade-emoji").textContent = grade.emoji;
  document.getElementById("grade-label").textContent = grade.label;
  document.getElementById("grade-msg").textContent = grade.msg;
  document.getElementById("stat-score").textContent = score + "/" + maxScore;
  document.getElementById("stat-correct").textContent = state.arithmeticCorrectCount;
  document.getElementById("stat-wrong").textContent = state.arithmeticWrongCount;
  document.getElementById("stat-correct-label").textContent = "CORRECT";
  document.getElementById("stat-wrong-label").textContent = "INCORRECT";
  const stars = Math.round(ratio * 10);
  document.getElementById("stars-row").textContent = "⭐".repeat(stars) + "☆".repeat(10-stars);
  const replay = document.getElementById("btn-result-1"), settings = document.getElementById("btn-result-2");
  replay.textContent = "🔁 Play Again";
  replay.onclick = startArithmeticGame;
  settings.textContent = "🧮 Change Practice";
  settings.onclick = ()=>goTo("arithmetic-operation");
  document.getElementById("btn-result-3").onclick = ()=>goTo("welcome");
  if(window.WAStudent) window.WAStudent.recordAttempt({gameMode:"arithmetic-practice",score,maxScore,correct:state.arithmeticCorrectCount,incorrect:state.arithmeticWrongCount,difficulty:villageTier(state.arithmeticDifficulty),hintsUsed:0});
  goTo("results");
  if(ratio >= .6){ playFanfare(); launchConfetti(40); }
}

function quitArithmeticGame(){
  openQuitModal("en", showArithmeticResults);
}

if(typeof document !== "undefined" && typeof document.addEventListener === "function") document.addEventListener("keydown", event=>{
  if(!document.getElementById("screen-arithmetic-game").classList.contains("active") || document.getElementById("quit-modal-overlay").classList.contains("open")) return;
  if(document.getElementById("wa-profile-modal").classList.contains("open")) return;
  if(event.ctrlKey || event.metaKey || event.altKey || event.isComposing || event.repeat) return;
  const key = event.key;
  if(/^[0-9]$/.test(key) || key === "Backspace" || key === "Delete"){
    event.preventDefault();
    enterArithmeticKey(key === "Backspace" ? "backspace" : key === "Delete" ? "clear" : key);
  } else if(key === "Enter" && event.target.tagName !== "BUTTON"){
    event.preventDefault();
    if(state.arithmeticResolved) nextArithmeticQuestion();
    else checkArithmeticAnswer();
  }
});

/* Curated Chinese word problems for Malaysian Standard 2–3 students.
   Answers are numeric because the existing quiz uses a numeric answer field. */
const MATH_ZH_Y2_Y3_BANK = [
  {scenario:"文具店原有245支铅笔。上午卖出78支，下午又卖出56支。",question:"文具店还剩下多少支铅笔？",answer:111,explanation:"245 − 78 − 56 = 111支。"},
  {scenario:"老师买了8盒彩色笔，每盒有12支。她把其中35支分给学生。",question:"老师还剩下多少支彩色笔？",answer:61,explanation:"8 × 12 = 96；96 − 35 = 61支。"},
  {scenario:"一辆巴士原有36名乘客。第一站有9人下车，第二站有14人上车。",question:"现在巴士上有多少名乘客？",answer:41,explanation:"36 − 9 + 14 = 41人。"},
  {scenario:"妈妈买了3袋橙子，每袋有8个。她把橙子平均分给4个孩子。",question:"每个孩子得到多少个橙子？",answer:6,explanation:"3 × 8 = 24；24 ÷ 4 = 6个。"},
  {scenario:"美玲有RM50。她买了一本RM18的书和一盒彩色笔，彩色笔售价RM12。",question:"美玲还剩下多少钱？（输入令吉数额，不必输入RM）",answer:20,explanation:"18 + 12 = 30；50 − 30 = RM20。"},
  {scenario:"一场电影下午2时25分开始，下午4时05分结束。",question:"这场电影一共播放了多少分钟？",answer:100,explanation:"2时25分到3时25分是60分钟，再到4时05分是40分钟；共100分钟。"},
  {scenario:"农夫收获了96个鸡蛋，每盒装6个。他卖出了11盒鸡蛋。",question:"农夫还剩下多少个鸡蛋？",answer:30,explanation:"96 ÷ 6 = 16盒；16 − 11 = 5盒；5 × 6 = 30个。"},
  {scenario:"一本故事书有120页。小华星期一读了28页，星期二读了35页。",question:"小华还有多少页没有读？",answer:57,explanation:"28 + 35 = 63；120 − 63 = 57页。"},
  {scenario:"一条彩带长5米。手工课用了185厘米，之后又用了120厘米。",question:"彩带还剩下多少厘米？",answer:195,explanation:"5米 = 500厘米；500 − 185 − 120 = 195厘米。"},
  {scenario:"学校准备了7箱矿泉水，每箱有24瓶。运动会后还剩下58瓶。",question:"运动会期间一共喝了多少瓶矿泉水？",answer:110,explanation:"7 × 24 = 168；168 − 58 = 110瓶。"}
];

/* ---------------- MATH WORD PROBLEMS ---------------- */
function pickMathLang(lang){
  state.mathLang = lang;
  goTo("math-year");
}

function renderMathYearGrid(){
  const isZh = state.mathLang === "zh";
  document.getElementById("math-year-heading").textContent = isZh ? "选择你的年级" : "Choose your year";
  const grid = document.getElementById("math-year-grid");
  grid.innerHTML = "";
  const yearLabels = isZh
    ? ["一年级","二年级","三年级","四年级","五年级","六年级"]
    : ["Year 1","Year 2","Year 3","Year 4","Year 5","Year 6"];
  for(let y=1; y<=6; y++){
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-card";
    button.innerHTML = '<span class="emoji">🧮</span>' + yearLabels[y-1];
    button.onclick = ()=> pickMathYear(y);
    grid.appendChild(button);
  }
}

function pickMathYear(year){
  state.mathYear = year;
  goTo("math-instructions");
}

function renderMathInstructions(){
  const isZh = state.mathLang === "zh";
  document.getElementById("math-instr-title").textContent = isZh ? "游戏玩法" : "How to play";
  document.getElementById("math-instr-text").textContent = isZh
    ? "阅读十道应用题，输入数字作答。每题有两次机会。"
    : "Solve ten word problems. Enter a number for each answer. You have two tries per question.";
  document.getElementById("btn-start-math").textContent = isZh ? "⭐ 开始游戏！" : "⭐ Let's Play!";
}

function startMathGame(){
  state.mathIndex = 0;
  state.mathCorrectCount = 0;
  state.mathWrongCount = 0;
  state.mathScore = 0;
  state.mathTotalStars = 0;
  state.mathQuestionQueue = makeWordProblemRound(state.mathYear, state.mathLang);
  goTo("math-game");
  requestMathQuestion();
}

// Each bilingual template shares one calculation. A round varies both the context and the numbers.
function makeWordProblemRound(year, lang){
  const zh = lang === "zh";
  const scale = [0, 1, 5, 25, 100, 250, 500][year];
  const rand = max => 1 + Math.floor(Math.random() * max);
  const units = shuffle(Array.from({length: 10}, (_, i) => i + 1));
  const questions = units.map((offset, i) => {
    const a = (10 + offset) * scale, b = rand(8) * scale;
    const problem = (en, cn, ask, askZh, answer, explanation) =>
      ({scenario:zh ? cn : en, question:zh ? askZh : ask, answer, explanation});
    if(year >= 4 && i % 5 === 2){
      if(year === 4){
        const parts = [1,2,3][offset % 3];
        return problem(`A garden is divided into four equal beds. Vegetables grow in ${parts} of them.`,
          `菜园平均分成四块，其中${parts}块种了蔬菜。`, "What percentage of the garden grows vegetables? Enter the number.",
          "种蔬菜的部分占菜园的百分之几？只输入数字。", parts*25, `${parts}/4 × 100% = ${parts*25}%`);
      }
      if(year === 5){
        const hours = offset/4;
        return problem(`A group spends ${hours} hours preparing a class exhibition.`, `一组同学用了${hours}小时准备班级展览。`,
          "How many minutes is that?", "这段时间是多少分钟？", hours*60, `${hours} × 60 = ${hours*60}`);
      }
      return problem(`A drink has 2 parts juice to 3 parts water. A jug contains ${offset*250} mL of the mixture.`,
        `果汁和水按 2 比 3 调配。一壶调好的饮料共有${offset*250}毫升。`, "How many millilitres of juice are in the jug?",
        "壶里有多少毫升果汁？", offset*100, `${offset*250} ÷ (2 + 3) × 2 = ${offset*100}`);
    }
    switch(i % 5){
      case 0: return problem(`The library has ${a} storybooks. A family donates ${b} more.`, `图书馆有${a}本故事书。一个家庭捐了${b}本。`,
        "How many storybooks are there now?", "现在共有多少本故事书？", a+b, `${a} + ${b} = ${a+b}`);
      case 1: return problem(`Mei has ${a} seeds. She plants ${b}.`, `美美有${a}颗种子，种下了${b}颗。`,
        "How many seeds are left?", "还剩下多少颗种子？", a-b, `${a} − ${b} = ${a-b}`);
      case 2: return problem(`The red team collects ${a} cans. The blue team collects ${b}.`, `红队收集了${a}个空罐，蓝队收集了${b}个。`,
        "How many more cans does the red team collect?", "红队比蓝队多收集多少个空罐？", a-b, `${a} − ${b} = ${a-b}`);
      case 3: {
        const groups = year === 1 ? 2 : rand(4)+1, each = year === 2 ? Math.min(10,offset) : a;
        return problem(`There are ${groups} trays with ${each} buns on each tray.`, `桌上有${groups}盘面包，每盘有${each}个。`,
          "How many buns are there altogether?", "一共有多少个面包？", groups*each, year===1 ? `${each} + ${each} = ${2*each}` : `${groups} × ${each} = ${groups*each}`);
      }
      default: return problem(`A bus has ${a} passengers. At the stop, ${b} get off and 3 get on.`, `巴士上有${a}人。到站后，${b}人下车，3人上车。`,
        "How many passengers are on the bus now?", "现在车上有多少名乘客？", a-b+3, `${a} − ${b} + 3 = ${a-b+3}`);
    }
  });
  if(zh && (year === 2 || year === 3)){
    const curated = MATH_ZH_Y2_Y3_BANK.filter((_, i) => ([0,2,4,7].includes(i) ? 2 : 3) === year);
    questions.splice(0, curated.length, ...curated);
  }
  return shuffle(questions);
}

function requestMathQuestion(){
  const q = state.mathQuestionQueue[state.mathIndex];
  state.mathAttempts = 0;
  state.mathResolved = false;
  state.mathCurrentQuestion = q;
  document.getElementById("math-counter").textContent = "Q " + (state.mathIndex+1) + "/" + state.mathTotalQuestions;
  document.getElementById("math-progress-fill").style.width = ((state.mathIndex)/state.mathTotalQuestions*100)+"%";
  document.getElementById("math-score-pill").textContent = "🏅 " + state.mathScore + "/100";
  document.getElementById("math-feedback-line").textContent = "";
  document.getElementById("math-feedback-line").className = "feedback-line";
  resetAnswerRow("math");
  document.getElementById("math-answer-input").value = "";
  document.getElementById("math-scenario").textContent = q.scenario;
  document.getElementById("math-question").textContent = q.question;
  document.getElementById("math-answer-input").disabled = false;
  document.getElementById("math-answer-input").focus();
}

function checkMathAnswer(){
  if(state.mathResolved || !state.mathCurrentQuestion) return;
  const t = UI_TEXT[state.mathLang];
  const q = state.mathCurrentQuestion;
  const feedback = document.getElementById("math-feedback-line");
  const inputEl = document.getElementById("math-answer-input");
  const userVal = parseFloat(inputEl.value);

  if(inputEl.value.trim() === "" || isNaN(userVal)){
    feedback.className = "feedback-line no";
    feedback.textContent = state.mathLang === "zh" ? "请先输入你的答案！" : "Type your answer first!";
    return;
  }

  const isCorrect = Math.abs(userVal - q.answer) < 0.001;

  if(isCorrect){
    const marksEarned = state.mathAttempts === 0 ? 10 : 5;
    state.mathCorrectCount++;
    state.mathScore += marksEarned;
    document.getElementById("math-score-pill").textContent = "🏅 " + state.mathScore + "/100";
    feedback.className = "feedback-line ok";
    feedback.innerHTML = "✅ " + t.correctMsgs[Math.floor(Math.random()*t.correctMsgs.length)] + " +" + marksEarned + " " + t.marksWord + "<br><span class=\"science-explain\">" + q.explanation + "</span>";
    document.getElementById("mascot-math").classList.add("happy");
    playCorrectSound();
    launchConfetti();
    resolveMathQuestion();
  } else {
    state.mathAttempts++;
    document.getElementById("mascot-math").classList.add("sad");
    playWrongSound();
    setTimeout(()=>document.getElementById("mascot-math").classList.remove("sad"), 500);
    if(state.mathAttempts >= 2){
      feedback.className = "feedback-line no";
      feedback.innerHTML = "💡 " + (state.mathLang==="zh" ? "正确答案是 " : "The correct answer is ") + q.answer + " (0 " + t.marksWord + ")<br><span class=\"science-explain\">" + q.explanation + "</span>";
      state.mathWrongCount++;
      resolveMathQuestion();
    } else {
      feedback.className = "feedback-line no";
      feedback.textContent = "❌ " + t.wrongMsg + " (1 " + (state.mathLang==="zh" ? "次机会" : "try left") + ")";
    }
  }
}

function resolveMathQuestion(){
  state.mathResolved = true;
  document.getElementById("math-answer-input").disabled = true;
  resolveAnswerRow("math");
}

function nextMathQuestion(){
  document.getElementById("mascot-math").classList.remove("happy","sad");
  state.mathIndex++;
  if(state.mathIndex >= state.mathTotalQuestions){
    showMathResults();
  } else {
    requestMathQuestion();
  }
}

function showMathResults(){
  const t = UI_TEXT[state.mathLang];
  const score = state.mathScore;
  const attempted = state.mathCorrectCount + state.mathWrongCount;
  const maxPossible = attempted * 10;
  const ratio = maxPossible ? score/maxPossible : 0;
  const starsEarned = Math.round(ratio * 10);
  let gradeKey;
  if(attempted===0) gradeKey="F";
  else if(ratio>=0.9) gradeKey="A+";
  else if(ratio>=0.75) gradeKey="A";
  else if(ratio>=0.6) gradeKey="B";
  else if(ratio>=0.4) gradeKey="C";
  else if(ratio>0) gradeKey="D";
  else gradeKey="F";
  const g = t.grades[gradeKey];
  document.getElementById("grade-emoji").textContent = g.emoji;
  document.getElementById("grade-label").textContent = g.label;
  document.getElementById("grade-msg").textContent = g.msg;
  document.getElementById("stat-score").textContent = score + "/" + maxPossible;
  document.getElementById("stat-correct").textContent = state.mathCorrectCount;
  document.getElementById("stat-wrong").textContent = state.mathWrongCount;
  document.getElementById("stat-correct-label").textContent = "CORRECT";
  document.getElementById("stat-wrong-label").textContent = "INCORRECT";
  document.getElementById("stars-row").textContent = "⭐".repeat(starsEarned) + "☆".repeat(Math.max(0,10-starsEarned));

  const btn1 = document.getElementById("btn-result-1");
  const btn2 = document.getElementById("btn-result-2");
  const btn3 = document.getElementById("btn-result-3");
  btn1.textContent = "🔁 Play Again";
  btn1.onclick = startMathGame;
  btn2.textContent = "🌐 Change Year";
  btn2.onclick = ()=>goTo("math-year");
  btn3.onclick = ()=>goTo("welcome");

  window.WAStudent.recordAttempt({gameMode:"math-word-problems",score:score,maxScore:maxPossible||100,correct:state.mathCorrectCount,incorrect:state.mathWrongCount,difficulty:villageTier(state.mathYear),hintsUsed:0});
  goTo("results");
  if(ratio>=0.6){ playFanfare(); launchConfetti(40); }
}

function quitMathGame(){
  openQuitModal(state.mathLang, ()=>{
    showMathResults();
  });
}

/* ---------------- GAME LOGIC ---------------- */
function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

function startGame(){
  const pool = BANK[state.lang][state.level];
  const chosen = shuffle(pool).slice(0, Math.min(dailyRound(10, 5), pool.length));
  state.questions = chosen;
  state.qIndex = 0;
  state.correctCount = 0;
  state.wrongCount = 0;
  state.score = 0;
  state.totalStars = 0;
  state.marksPerQuestion = Math.round((100/chosen.length) * 10) / 10; // 10 marks each when there are 10 questions
  goTo("game");
  loadQuestion();
}

function loadQuestion(){
  const t = UI_TEXT[state.lang];
  const q = state.questions[state.qIndex];
  state.attempts = 0;
  state.resolved = false;
  state.placed = [];
  state.bank = shuffle(q.tokens.map((w,i)=>({word:w, id:i, used:false})));
  // guard against accidental already-correct shuffle for very short sentences
  document.getElementById("question-counter").textContent = `Q ${state.qIndex+1}/${state.questions.length}`;
  document.getElementById("progress-fill").style.width = ((state.qIndex)/state.questions.length*100)+"%";
  document.getElementById("score-pill").textContent = "🏅 " + state.score + "/100";
  document.getElementById("hint-line").innerHTML = t.removeHint + " " + (t.questionWorth || "This question is worth") + ' <span id="q-marks-left">' + state.marksPerQuestion + '</span> ' + (t.marksWord || "marks") + ".";
  document.getElementById("feedback-line").textContent = "";
  document.getElementById("feedback-line").className = "feedback-line";
  document.getElementById("sentence-translations").style.display = "none";
  document.getElementById("sentence-translations").innerHTML = "";
  document.getElementById("mascot-speech").textContent = mascotPrompt();
  resetAnswerRow("sentence");
  document.getElementById("btn-next").textContent = t.nextBtn;
  renderTiles();
}

function mascotPrompt(){
  const prompts = {
    en:["Let's build this sentence!","You can do it!","Tap the words in order!"],
    ms:["Jom bina ayat ini!","Anda boleh!","Ketik perkataan mengikut urutan!"],
    zh:["我们来组句子吧！","你可以的！","按顺序点击词语吧！"]
  };
  const arr = prompts[state.lang];
  return arr[Math.floor(Math.random()*arr.length)];
}

function addTileMeaning(el, word, tipId){
  const label = document.createElement("span");
  label.textContent = word;
  el.appendChild(label);
  const gloss = getTokenGloss(state.lang, word);
  if(!gloss) return;
  const icon = document.createElement("span");
  icon.className = "lang-hint-icon";
  icon.textContent = "🌐";
  icon.addEventListener("click", function(e){ e.stopPropagation(); toggleTooltip(tipId); });
  const tip = document.createElement("div");
  tip.className = "lang-tooltip";
  tip.id = tipId;
  tip.textContent = gloss.join(", ");
  el.appendChild(icon);
  el.appendChild(tip);
}

function sentenceText(tokens, lang){
  return lang === "zh" ? tokens.join("") : tokens.join(" ");
}

function speakSentence(text, lang){
  if(!text || !("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang === "en" ? "en-US" : lang === "ms" ? "ms-MY" : "zh-CN";
  utterance.rate = 0.9;
  const voices = window.speechSynthesis.getVoices();
  const prefix = lang === "zh" ? /^zh(-|_)/i : lang === "ms" ? /^ms(-|_)/i : /^en(-|_)/i;
  const voice = voices.find(v => prefix.test(v.lang));
  if(voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}

function createSentenceAudioButton(text, lang){
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "sentence-audio-btn";
  btn.textContent = "🔊";
  btn.title = "Play sentence";
  btn.setAttribute("aria-label", "Play sentence aloud");
  btn.addEventListener("click", function(e){
    e.stopPropagation();
    speakSentence(text, lang);
  });
  return btn;
}

function showSentenceTranslations(q){
  const el = document.getElementById("sentence-translations");
  if(!el || q.idx === undefined) return;
  el.innerHTML = "";
  ["en","ms","zh"].filter(function(l){ return l !== state.lang; }).forEach(function(l){
    const tq = BANK[l][q.lv] && BANK[l][q.lv][q.idx];
    if(!tq) return;
    const txt = sentenceText(tq.tokens, l);
    const row = document.createElement("div");
    row.className = "trans-row";
    const flag = document.createElement("span");
    flag.className = "trans-flag";
    flag.textContent = UI_TEXT[l].flag;
    const sentence = document.createElement("span");
    sentence.className = "trans-sentence-text";
    sentence.textContent = txt;
    row.appendChild(flag);
    row.appendChild(sentence);
    row.appendChild(createSentenceAudioButton(txt, l));
    el.appendChild(row);
  });
  el.style.display = el.children.length ? "" : "none";
}

function renderTiles(){
  const targetEl = document.getElementById("sentence-target");
  const bankEl = document.getElementById("word-bank");
  targetEl.className = "sentence-target";
  targetEl.innerHTML = "";
  state.placed.forEach((tile, idx)=>{
    const el = document.createElement("button");
    el.className = "placed-tile";
    addTileMeaning(el, tile.word, "tipP_" + idx);
    el.onclick = ()=> removeTile(idx);
    targetEl.appendChild(el);
  });
  if(state.placed.length===0){
    const ph = document.createElement("span");
    ph.style.color = "#b7b2d9"; ph.style.fontWeight="700"; ph.style.fontSize="14px";
    ph.textContent = "···";
    targetEl.appendChild(ph);
  }
  bankEl.innerHTML = "";
  state.bank.forEach((tile)=>{
    const el = document.createElement("button");
    el.className = "bank-tile" + (tile.used ? " used":"");
    addTileMeaning(el, tile.word, "tipB_" + tile.id);
    el.disabled = tile.used;
    el.onclick = ()=> placeTile(tile.id);
    bankEl.appendChild(el);
  });
}

function placeTile(id){
  if(state.resolved) return;
  const tile = state.bank.find(t=>t.id===id);
  if(!tile || tile.used) return;
  tile.used = true;
  state.placed.push({word:tile.word, id:tile.id});
  playTapSound();
  renderTiles();
}

function removeTile(idx){
  if(state.resolved) return;
  const removed = state.placed[idx];
  state.placed.splice(idx,1);
  const bt = state.bank.find(t=>t.id===removed.id);
  if(bt) bt.used = false;
  renderTiles();
}

function clearAnswer(){
  if(state.resolved) return;
  state.placed.forEach(p=>{
    const bt = state.bank.find(t=>t.id===p.id);
    if(bt) bt.used=false;
  });
  state.placed = [];
  renderTiles();
}

function checkAnswer(){
  const t = UI_TEXT[state.lang];
  const q = state.questions[state.qIndex];
  const targetEl = document.getElementById("sentence-target");
  const feedback = document.getElementById("feedback-line");
  const userAns = state.placed.map(p=>p.word).join("");
  const correctAns = q.tokens.join("");
  const acceptedAnswers = [correctAns].concat((q.altTokens || []).map(alt=>alt.join("")));
  const isFull = state.placed.length === q.tokens.length;
  const maxWrongAttempts = Math.ceil(state.marksPerQuestion / 2); // 10 marks, -2 each => 5 tries

  if(isFull && acceptedAnswers.includes(userAns)){
    const marksEarned = Math.max(0, state.marksPerQuestion - 2*state.attempts);
    targetEl.className = "sentence-target correct";
    feedback.className = "feedback-line ok";
    feedback.textContent = "✅ " + t.correctMsgs[Math.floor(Math.random()*t.correctMsgs.length)] + " +" + marksEarned + " " + (t.marksWord || "marks");
    state.correctCount++;
    state.score += marksEarned;
    state.totalStars++;
    document.getElementById("score-pill").textContent = "🏅 " + state.score + "/100";
    document.getElementById("q-marks-left").textContent = 0;
    document.getElementById("mascot-game").classList.add("happy");
    playCorrectSound();
    launchConfetti();
    const completedSentence = sentenceText(q.tokens, state.lang);
    targetEl.appendChild(createSentenceAudioButton(completedSentence, state.lang));
    showSentenceTranslations(q);
    resolveQuestion();
  } else {
    state.attempts++;
    targetEl.className = "sentence-target wrong";
    document.getElementById("mascot-game").classList.add("sad");
    playWrongSound();
    setTimeout(()=>document.getElementById("mascot-game").classList.remove("sad"), 500);
    const marksLeft = Math.max(0, state.marksPerQuestion - 2*state.attempts);
    document.getElementById("q-marks-left").textContent = marksLeft;
    if(state.attempts >= maxWrongAttempts || marksLeft <= 0){
      feedback.className = "feedback-line no";
      feedback.textContent = "💡 " + t.showAnswer + " " + q.tokens.join(" ") + " (0 " + (t.marksWord || "marks") + ")";
      state.wrongCount++;
      resolveQuestion();
    } else {
      feedback.className = "feedback-line no";
      feedback.textContent = "❌ " + t.wrongMsg + " (" + marksLeft + " " + (t.marksLeftWord || "marks left") + ")";
    }
  }
}

function resolveQuestion(){
  state.resolved = true;
  resolveAnswerRow("sentence");
}

function nextQuestion(){
  document.getElementById("mascot-game").classList.remove("happy","sad");
  state.qIndex++;
  if(state.qIndex >= state.questions.length){
    showResults();
  } else {
    loadQuestion();
  }
}

function showResults(){
  document.getElementById("progress-fill").style.width = "100%";
  const t = UI_TEXT[state.lang];
  const score = state.score;
  const attempted = state.correctCount + state.wrongCount; // questions completed so far (handles early exit)
  const maxPossible = attempted * state.marksPerQuestion;
  const ratio = maxPossible ? score/maxPossible : 0;
  const starsEarned = Math.round(ratio * 10);
  let gradeKey;
  if(attempted===0) gradeKey="F";
  else if(ratio>=0.9) gradeKey="A+";
  else if(ratio>=0.75) gradeKey="A";
  else if(ratio>=0.6) gradeKey="B";
  else if(ratio>=0.4) gradeKey="C";
  else if(ratio>0) gradeKey="D";
  else gradeKey="F";
  const g = t.grades[gradeKey];
  document.getElementById("grade-emoji").textContent = g.emoji;
  document.getElementById("grade-label").textContent = g.label;
  document.getElementById("grade-msg").textContent = g.msg;
  document.getElementById("stat-score").textContent = score + "/" + maxPossible;
  document.getElementById("stat-correct").textContent = state.correctCount;
  document.getElementById("stat-wrong").textContent = state.wrongCount;
  document.getElementById("stars-row").textContent = "⭐".repeat(starsEarned) + "☆".repeat(Math.max(0,10-starsEarned));
  document.getElementById("stat-correct-label").textContent = "CORRECT";
  document.getElementById("stat-wrong-label").textContent = "INCORRECT";
  const btn1 = document.getElementById("btn-result-1");
  const btn2 = document.getElementById("btn-result-2");
  const btn3 = document.getElementById("btn-result-3");
  btn1.textContent = "🔁 Play Again";
  btn1.onclick = startGame;
  btn2.textContent = "🌐 Change Level";
  btn2.onclick = ()=>goTo("level");
  btn3.onclick = ()=>goTo("welcome");
  window.WAStudent.recordAttempt({gameMode:"sentence-builder",score:score,maxScore:maxPossible||100,correct:state.correctCount,incorrect:state.wrongCount,difficulty:villageTier(state.level),hintsUsed:0});
  goTo("results");
  if(ratio>=0.6){ playFanfare(); launchConfetti(40); }
}

/* ---------------- QUIT / EXIT MID-GAME ---------------- */
let pendingQuitAction = null;

function openQuitModal(lang, actionFn){
  const t = UI_TEXT[lang];
  document.getElementById("quit-modal-text").textContent = t.quitConfirm;
  document.getElementById("quit-modal-cancel").textContent = t.quitCancel;
  document.getElementById("quit-modal-confirm").textContent = t.quitStop;
  pendingQuitAction = actionFn;
  const dialog = document.getElementById("quit-modal-overlay");
  dialog.classList.add("open");
  dialog.showModal();
}

function closeQuitModal(){
  const dialog = document.getElementById("quit-modal-overlay");
  dialog.close();
  dialog.classList.remove("open");
  pendingQuitAction = null;
}

function confirmQuitNow(){
  const action = pendingQuitAction;
  const dialog = document.getElementById("quit-modal-overlay");
  dialog.close();
  dialog.classList.remove("open");
  pendingQuitAction = null;
  if(action) action();
}

function quitSentenceGame(){
  openQuitModal(state.lang, ()=>{
    document.getElementById("btn-check").disabled = true;
    showResults();
  });
}

/* ---------------- FILL IN THE BLANK ---------------- */
function startFillBlankGame(){
  const pool = BANK[state.lang][1].concat(BANK[state.lang][2]);
  const minLen = state.fillBlankCount + 2; // keep some surrounding context words
  const eligible = pool.filter(q => q.tokens.length >= minLen);
  const source = eligible.length >= 10 ? eligible : pool;
  const chosen = shuffle(source).slice(0, Math.min(10, source.length));
  state.fillBlankQuestions = chosen.map(q => buildFillBlankQuestion(q));
  state.fillBlankIndex = 0;
  state.fillBlankCorrectCount = 0;
  state.fillBlankWrongCount = 0;
  state.fillBlankScore = 0;
  state.fillBlankTotalStars = 0;
  state.fillBlankMarksPerQuestion = Math.round((100/state.fillBlankQuestions.length) * 10) / 10;
  goTo("fillblank-game");
  loadFillBlankQuestion();
}

function buildFillBlankQuestion(q){
  const n = Math.min(state.fillBlankCount, q.tokens.length - 1);
  const indices = shuffle(q.tokens.map((_,i)=>i)).slice(0, n).sort((a,b)=>a-b);
  const globalPool = ALL_BANK_TOKENS[state.lang];
  const catMap = TOKEN_CATEGORY[state.lang];
  const usedInThisQuestion = new Set();
  const blanks = indices.map(idx=>{
    const correct = q.tokens[idx];
    const correctCategory = catMap[correct.toLowerCase()];
    // Prefer distractors that share the correct word's category (same part-of-speech/semantic group).
    let candidatePool = globalPool.filter(w=>
      w !== correct &&
      !usedInThisQuestion.has(w.toLowerCase()) &&
      catMap[w.toLowerCase()] === correctCategory
    );
    // Fall back to the full pool if there aren't enough same-category words (should be rare).
    if(candidatePool.length < 3){
      const fallback = globalPool.filter(w=> w !== correct && !usedInThisQuestion.has(w.toLowerCase()));
      candidatePool = candidatePool.concat(fallback.filter(w=>!candidatePool.includes(w)));
    }
    const distractors = shuffle(candidatePool).slice(0,3);
    distractors.forEach(w=>usedInThisQuestion.add(w.toLowerCase()));
    const options = shuffle([correct, ...distractors]);
    return {idx, correct, options, selected:null};
  });
  return {tokens:q.tokens, blanks};
}

function loadFillBlankQuestion(){
  const t = UI_TEXT[state.lang];
  const q = state.fillBlankQuestions[state.fillBlankIndex];
  state.fillBlankAttempts = 0;
  state.fillBlankResolved = false;
  q.blanks.forEach(b=> b.selected = null);
  document.getElementById("fillblank-counter").textContent = `Q ${state.fillBlankIndex+1}/${state.fillBlankQuestions.length}`;
  document.getElementById("fillblank-progress-fill").style.width = ((state.fillBlankIndex)/state.fillBlankQuestions.length*100)+"%";
  document.getElementById("fillblank-score-pill").textContent = "🏅 " + state.fillBlankScore + "/100";
  document.getElementById("fillblank-hint-line").innerHTML = t.fillBlankHint + " " + (t.questionWorth || "This question is worth") + ' <span id="fillblank-marks-left">' + state.fillBlankMarksPerQuestion + '</span> ' + (t.marksWord || "marks") + ".";
  document.getElementById("fillblank-feedback-line").textContent = "";
  document.getElementById("fillblank-feedback-line").className = "feedback-line";
  document.getElementById("fillblank-speech").textContent = fillBlankMascotPrompt();
  resetAnswerRow("fillblank");
  document.getElementById("btn-fillblank-next").textContent = t.nextBtn;
  renderFillBlankSentence();
  renderFillBlankOptions();
}

function fillBlankMascotPrompt(){
  const prompts = {
    en:["Pick the missing word!","What word fits here?","You can do it!"],
    ms:["Pilih perkataan yang hilang!","Perkataan apa yang sesuai?","Anda boleh!"],
    zh:["选出缺少的词语！","哪个词最合适？","你可以的！"]
  };
  const arr = prompts[state.lang];
  return arr[Math.floor(Math.random()*arr.length)];
}

function renderFillBlankSentence(){
  const q = state.fillBlankQuestions[state.fillBlankIndex];
  const el = document.getElementById("fillblank-sentence");
  const multi = q.blanks.length > 1;
  const parts = q.tokens.map((tok, i)=>{
    const bIdx = q.blanks.findIndex(b=>b.idx===i);
    if(bIdx === -1) return tok;
    const blank = q.blanks[bIdx];
    const filled = blank.selected !== null;
    const cls = "story-blank" + (filled ? " filled":"");
    const label = multi ? String(bIdx+1) : "";
    const text = filled ? blank.options[blank.selected] : ("___" + label + "___");
    return `<span class="${cls}" data-blank="${bIdx}">${text}</span>`;
  });
  el.innerHTML = parts.join(" ");
}

function renderFillBlankOptions(){
  const q = state.fillBlankQuestions[state.fillBlankIndex];
  const wrap = document.getElementById("fillblank-options-wrap");
  wrap.innerHTML = "";
  const multi = q.blanks.length > 1;
  q.blanks.forEach((blank, bIdx)=>{
    const group = document.createElement("div");
    group.className = "fillblank-group";
    if(multi){
      const label = document.createElement("div");
      label.className = "fillblank-group-label";
      label.textContent = "Blank " + (bIdx+1);
      group.appendChild(label);
    }
    const row = document.createElement("div");
    row.className = "word-bank";
    blank.options.forEach((opt, oIdx)=>{
      const btn = document.createElement("button");
      btn.className = "bank-tile" + (blank.selected===oIdx ? " selected":"");
      btn.textContent = opt;
      btn.disabled = state.fillBlankResolved;
      btn.onclick = ()=> selectFillBlankOption(bIdx, oIdx);
      row.appendChild(btn);
    });
    group.appendChild(row);
    wrap.appendChild(group);
  });
}

function selectFillBlankOption(blankIdx, optionIdx){
  if(state.fillBlankResolved) return;
  const q = state.fillBlankQuestions[state.fillBlankIndex];
  q.blanks[blankIdx].selected = optionIdx;
  playTapSound();
  renderFillBlankSentence();
  renderFillBlankOptions();
}

function checkFillBlankAnswer(){
  const t = UI_TEXT[state.lang];
  const q = state.fillBlankQuestions[state.fillBlankIndex];
  const feedback = document.getElementById("fillblank-feedback-line");
  const allSelected = q.blanks.every(b=>b.selected!==null);
  if(!allSelected){
    feedback.className = "feedback-line no";
    feedback.textContent = "⚠️ " + t.fillBlankSelectAll;
    return;
  }
  const maxWrongAttempts = Math.ceil(state.fillBlankMarksPerQuestion / 2);
  const allCorrect = q.blanks.every(b=> b.options[b.selected] === b.correct);

  if(allCorrect){
    const marksEarned = Math.max(0, state.fillBlankMarksPerQuestion - 2*state.fillBlankAttempts);
    feedback.className = "feedback-line ok";
    feedback.textContent = "✅ " + t.correctMsgs[Math.floor(Math.random()*t.correctMsgs.length)] + " +" + marksEarned + " " + (t.marksWord || "marks");
    state.fillBlankCorrectCount++;
    state.fillBlankScore += marksEarned;
    state.fillBlankTotalStars++;
    document.getElementById("fillblank-score-pill").textContent = "🏅 " + state.fillBlankScore + "/100";
    document.getElementById("fillblank-marks-left").textContent = 0;
    document.getElementById("mascot-fillblank").classList.add("happy");
    document.querySelectorAll("#fillblank-sentence .story-blank").forEach(elx=>elx.classList.add("correct"));
    playCorrectSound();
    launchConfetti();
    resolveFillBlankQuestion();
  } else {
    state.fillBlankAttempts++;
    document.getElementById("mascot-fillblank").classList.add("sad");
    document.querySelectorAll("#fillblank-sentence .story-blank").forEach(elx=>elx.classList.add("wrong"));
    playWrongSound();
    setTimeout(()=>{
      document.getElementById("mascot-fillblank").classList.remove("sad");
      document.querySelectorAll("#fillblank-sentence .story-blank").forEach(elx=>elx.classList.remove("wrong"));
    }, 500);
    const marksLeft = Math.max(0, state.fillBlankMarksPerQuestion - 2*state.fillBlankAttempts);
    document.getElementById("fillblank-marks-left").textContent = marksLeft;
    if(state.fillBlankAttempts >= maxWrongAttempts || marksLeft <= 0){
      feedback.className = "feedback-line no";
      feedback.textContent = "💡 " + t.showAnswer + " " + q.tokens.join(" ") + " (0 " + (t.marksWord || "marks") + ")";
      state.fillBlankWrongCount++;
      resolveFillBlankQuestion();
    } else {
      feedback.className = "feedback-line no";
      feedback.textContent = "❌ " + t.wrongMsg + " (" + marksLeft + " " + (t.marksLeftWord || "marks left") + ")";
    }
  }
}

function resolveFillBlankQuestion(){
  state.fillBlankResolved = true;
  resolveAnswerRow("fillblank");
  renderFillBlankOptions();
}

function nextFillBlankQuestion(){
  document.getElementById("mascot-fillblank").classList.remove("happy","sad");
  state.fillBlankIndex++;
  if(state.fillBlankIndex >= state.fillBlankQuestions.length){
    showFillBlankResults();
  } else {
    loadFillBlankQuestion();
  }
}

function showFillBlankResults(){
  document.getElementById("fillblank-progress-fill").style.width = "100%";
  const t = UI_TEXT[state.lang];
  const score = state.fillBlankScore;
  const attempted = state.fillBlankCorrectCount + state.fillBlankWrongCount;
  const maxPossible = attempted * state.fillBlankMarksPerQuestion;
  const ratio = maxPossible ? score/maxPossible : 0;
  const starsEarned = Math.round(ratio * 10);
  let gradeKey;
  if(attempted===0) gradeKey="F";
  else if(ratio>=0.9) gradeKey="A+";
  else if(ratio>=0.75) gradeKey="A";
  else if(ratio>=0.6) gradeKey="B";
  else if(ratio>=0.4) gradeKey="C";
  else if(ratio>0) gradeKey="D";
  else gradeKey="F";
  const g = t.grades[gradeKey];
  document.getElementById("grade-emoji").textContent = g.emoji;
  document.getElementById("grade-label").textContent = g.label;
  document.getElementById("grade-msg").textContent = g.msg;
  document.getElementById("stat-score").textContent = score + "/" + maxPossible;
  document.getElementById("stat-correct").textContent = state.fillBlankCorrectCount;
  document.getElementById("stat-wrong").textContent = state.fillBlankWrongCount;
  document.getElementById("stars-row").textContent = "⭐".repeat(starsEarned) + "☆".repeat(Math.max(0,10-starsEarned));
  document.getElementById("stat-correct-label").textContent = "CORRECT";
  document.getElementById("stat-wrong-label").textContent = "INCORRECT";
  const btn1 = document.getElementById("btn-result-1");
  const btn2 = document.getElementById("btn-result-2");
  const btn3 = document.getElementById("btn-result-3");
  btn1.textContent = "🔁 Play Again";
  btn1.onclick = startFillBlankGame;
  btn2.textContent = "🌐 Change Mode";
  btn2.onclick = ()=>goTo("fillblank-mode");
  btn3.onclick = ()=>goTo("welcome");
  window.WAStudent.recordAttempt({gameMode:"fill-in-the-blank",score:score,maxScore:maxPossible||100,correct:state.fillBlankCorrectCount,incorrect:state.fillBlankWrongCount,difficulty:2,hintsUsed:0});
  goTo("results");
  if(ratio>=0.6){ playFanfare(); launchConfetti(40); }
}

function quitFillBlankGame(){
  openQuitModal(state.lang, ()=>{
    document.getElementById("btn-fillblank-check").disabled = true;
    showFillBlankResults();
  });
}

/* ---------------- WORD DETECTIVE ---------------- */
const DETECTIVE_HIDDEN_COUNT = {easy:1, medium:2, hard:3};

function renderDetectiveLanguageGrid(){
  const grid = document.getElementById("detective-language-grid");
  grid.innerHTML = "";
  Object.keys(UI_TEXT).forEach(code=>{
    const t = UI_TEXT[code];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-card";
    button.innerHTML = `<span class="emoji">${t.flag}</span>${t.langName}`;
    button.onclick = ()=>{
      state.detectiveLang = code;
      state.detectiveCategory = "mixed";
      if(code === "zh") state.detectiveDifficulty = "easy";
      goTo("detective-category");
    };
    grid.appendChild(button);
  });
}

function renderDetectiveDifficultyGrid(){
  const t = UI_TEXT[state.detectiveLang];
  document.getElementById("detective-difficulty-heading").textContent = t.detectiveDifficultyHeading;
  const grid = document.getElementById("detective-difficulty-grid");
  grid.innerHTML = `
    <button type="button" class="choice-card" ${detectiveDifficultyAllowed("easy") ? "" : "disabled"} onclick="pickDetectiveDifficulty('easy')"><span class="emoji">🔍</span>${t.detectiveEasy}<small>${t.detectiveEasySub}</small></button>
    <button type="button" class="choice-card" ${detectiveDifficultyAllowed("medium") ? "" : "disabled"} onclick="pickDetectiveDifficulty('medium')"><span class="emoji">🕵️</span>${t.detectiveMedium}<small>${t.detectiveMediumSub}</small></button>
    <button type="button" class="choice-card" ${detectiveDifficultyAllowed("hard") ? "" : "disabled"} onclick="pickDetectiveDifficulty('hard')"><span class="emoji">🧩</span>${t.detectiveHard}<small>${t.detectiveHardSub}</small></button>
  `;
}
function pickDetectiveDifficulty(diff){
  if (!detectiveDifficultyAllowed(diff)) return;
  state.detectiveDifficulty = diff;
  goTo("detective-instructions");
}

function detectiveInstrBack(){
  goTo(state.detectiveLang === "zh" ? "detective-category" : "detective-difficulty");
}

function renderDetectiveInstructions(){
  const t = UI_TEXT[state.detectiveLang];
  document.getElementById("detective-instr-title").textContent = t.instrTitle;
  document.getElementById("detective-instr-text").textContent = t.detectiveInstrBody;
  document.getElementById("btn-start-detective").textContent = "⭐ " + t.startPlay;
}

function buildDetectivePool(lang, hiddenCount){
  const bank = typeof compactVocabularyAvailable === "function" && compactVocabularyAvailable()
    ? WORD_MATCH_COMPACT : WORD_BANK;
  if(lang === "zh"){
    return bank.filter(e => Array.from(e.zh).length >= 2);
  }
  return bank.filter(e => {
    const letterCount = e[lang].split("").filter(ch => /[A-Za-z]/.test(ch)).length;
    return letterCount >= hiddenCount + 1;
  });
}

function buildDetectiveQuestion(entry, lang, hiddenCount){
  if(lang === "zh"){
    const chars = Array.from(entry.zh);
    const hidePos = Math.floor(Math.random() * chars.length);
    const correctChar = chars[hidePos];
    const allChars = new Set();
    WORD_BANK.forEach(e2 => Array.from(e2.zh).forEach(c => allChars.add(c)));
    allChars.delete(correctChar);
    const distractors = shuffle(Array.from(allChars)).slice(0, 3);
    const tiles = [{id:"dt0", letter:correctChar, correct:true, used:false}]
      .concat(distractors.map((d,i)=>({id:"dx"+i, letter:d, correct:false, used:false})));
    return {
      entry, lang, hiddenCount:1,
      displayChars: chars.map((c,i)=> i===hidePos ? null : c),
      blanks: [{pos:hidePos, correct:correctChar}],
      choiceTiles: shuffle(tiles),
      placed: [null],
      hintUsed:false
    };
  }
  const word = entry[lang].toUpperCase();
  const chars = word.split("");
  const letterPositions = [];
  chars.forEach((ch,i)=>{ if(/[A-Z]/.test(ch)) letterPositions.push(i); });
  const hidePositions = shuffle(letterPositions).slice(0, hiddenCount).sort((a,b)=>a-b);
  const blanks = hidePositions.map(pos=>({pos, correct:chars[pos]}));
  const correctSet = new Set(blanks.map(b=>b.correct));
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").filter(l=>!correctSet.has(l));
  const distractors = shuffle(alphabet).slice(0,3);
  const tiles = blanks.map((b,i)=>({id:"dt"+i, letter:b.correct, correct:true, used:false}))
    .concat(distractors.map((d,i)=>({id:"dx"+i, letter:d, correct:false, used:false})));
  return {
    entry, lang, hiddenCount,
    displayChars: chars.map((c,i)=> hidePositions.includes(i) ? null : c),
    blanks,
    choiceTiles: shuffle(tiles),
    placed: new Array(blanks.length).fill(null),
    hintUsed:false
  };
}

function startDetectiveGame(){
  const lang = state.detectiveLang;
  const hiddenCount = lang === "zh" ? 1 : DETECTIVE_HIDDEN_COUNT[state.detectiveDifficulty];
  let pool = buildDetectivePool(lang, hiddenCount);
  const compact = typeof compactVocabularyAvailable === "function" && compactVocabularyAvailable();
  if(compact){
    pool = distinctCategoryDetective(lang,hiddenCount,state.detectiveCategory,state.detectiveDifficulty || "easy");
    if(pool.length < 10) { goTo("detective-category"); return; }
  } else if (state.detectiveCategory && state.detectiveCategory !== "mixed") {
    pool = distinctCategoryDetective(lang, hiddenCount, state.detectiveCategory);
    if(pool.length < 10) { goTo("detective-category"); return; }
  }
  if(pool.length < 10){
    pool = lang === "zh"
      ? WORD_BANK.filter(e => Array.from(e.zh).length >= 2)
      : WORD_BANK.filter(e => e[lang].split("").filter(ch=>/[A-Za-z]/.test(ch)).length >= 2);
  }
  let order = shuffle(pool);
  if(compact && state.detectiveDifficulty === "easy") order = prioritiseStarterCards(order,8);
  const chosen = order.slice(0, Math.min(dailyRound(10, 5), pool.length));
  state.detectiveQuestions = chosen.map(e => buildDetectiveQuestion(e, lang, hiddenCount));
  state.detectiveIndex = 0;
  state.detectiveCorrectCount = 0;
  state.detectiveWrongCount = 0;
  state.detectiveScore = 0;
  state.detectiveTotalStars = 0;
  state.detectiveTotalPossible = state.detectiveQuestions.length * 10;
  goTo("detective-game");
  loadDetectiveQuestion();
}

function detectiveMascotPrompt(lang){
  const prompts = {
    en:["Crack the code!","What letter is missing?","You can solve it!"],
    ms:["Cari huruf yang hilang!","Apa jawapannya?","Anda pasti boleh!"],
    zh:["找出缺少的字！","答案是什么？","你可以的！"]
  };
  const arr = prompts[lang];
  return arr[Math.floor(Math.random()*arr.length)];
}

function loadDetectiveQuestion(){
  const t = UI_TEXT[state.detectiveLang];
  state.detectiveAttempts = 0;
  state.detectiveResolved = false;
  document.getElementById("detective-counter").textContent = `Q ${state.detectiveIndex+1}/${state.detectiveQuestions.length}`;
  document.getElementById("detective-progress-fill").style.width = ((state.detectiveIndex)/state.detectiveQuestions.length*100)+"%";
  document.getElementById("detective-score-pill").textContent = "🏅 " + state.detectiveScore + "/" + state.detectiveTotalPossible;
  document.getElementById("detective-feedback-line").textContent = "";
  document.getElementById("detective-feedback-line").className = "feedback-line";
  document.getElementById("detective-speech").textContent = detectiveMascotPrompt(state.detectiveLang);
  document.getElementById("detective-hint-area").style.display = "none";
  document.getElementById("detective-hint-area").textContent = "";
  document.getElementById("btn-detective-hint").disabled = false;
  resetAnswerRow("detective");
  document.getElementById("btn-detective-next").textContent = t.nextBtn;
  document.getElementById("btn-detective-meaning").style.display = "none";
  document.getElementById("btn-detective-meaning").textContent = t.detectiveMeaningBtn;
  document.getElementById("detective-meaning-area").style.display = "none";
  document.getElementById("detective-meaning-area").textContent = "";
  renderDetectiveWord();
  renderDetectiveBank();
}

function renderDetectiveWord(){
  const q = state.detectiveQuestions[state.detectiveIndex];
  const el = document.getElementById("detective-word");
  el.innerHTML = "";
  let blankIdx = 0;
  q.displayChars.forEach((ch)=>{
    // Keep word boundaries visible in multiword English and Malay answers.
    if(ch === " "){
      const space = document.createElement("span");
      space.className = "detective-word-space";
      space.textContent = "\u00a0";
      space.setAttribute("aria-hidden", "true");
      el.appendChild(space);
      return;
    }
    const character = ch !== null ? ch : (q.placed[blankIdx]?.letter || "_");
    const item = document.createElement("span");
    item.className = "detective-character-item";
    const glyph = document.createElement("span");
    glyph.textContent = character;
    if(ch === null){
      const myIdx = blankIdx;
      glyph.className = "story-blank" + (q.placed[myIdx] ? " filled":"");
      glyph.dataset.blank = myIdx;
      glyph.onclick = ()=>removeDetectiveLetter(myIdx);
      blankIdx++;
    }
    item.appendChild(glyph);
    if(q.lang === "zh" && character !== "_"){
      item.appendChild(createDetectiveAudioButton(character));
    }
    el.appendChild(item);
  });
}

function renderDetectiveBank(){
  const q = state.detectiveQuestions[state.detectiveIndex];
  const wrap = document.getElementById("detective-choice-wrap");
  wrap.innerHTML = "";
  q.choiceTiles.forEach(tile=>{
    if(q.lang === "zh"){
      const choice = document.createElement("div");
      choice.className = "detective-choice-with-audio";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bank-tile" + (tile.used ? " used":"");
      btn.textContent = tile.letter;
      btn.disabled = tile.used || state.detectiveResolved;
      btn.onclick = ()=> placeDetectiveLetter(tile.id);
      choice.append(btn, createDetectiveAudioButton(tile.letter));
      wrap.appendChild(choice);
    } else {
      const btn = document.createElement("button");
      btn.className = "bank-tile" + (tile.used ? " used":"");
      btn.textContent = tile.letter;
      btn.disabled = tile.used || state.detectiveResolved;
      btn.onclick = ()=> placeDetectiveLetter(tile.id);
      wrap.appendChild(btn);
    }
  });
}

function createDetectiveAudioButton(character){
  const audioBtn = document.createElement("button");
  audioBtn.type = "button";
  audioBtn.className = "detective-choice-audio";
  audioBtn.textContent = "🔊";
  audioBtn.title = "朗读这个字";
  audioBtn.setAttribute("aria-label", "朗读 " + character);
  audioBtn.disabled = state.detectiveResolved;
  audioBtn.onclick = (event)=>{
    event.stopPropagation();
    speakDetectiveChoice(character);
  };
  return audioBtn;
}

function speakDetectiveChoice(character){
  if(!character || !("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(character);
  utterance.lang = "zh-CN";
  utterance.rate = 0.85;
  const voices = window.speechSynthesis.getVoices();
  const chineseVoice = voices.find(voice => /^zh(-|_)/i.test(voice.lang));
  if(chineseVoice) utterance.voice = chineseVoice;
  window.speechSynthesis.speak(utterance);
}

function placeDetectiveLetter(id){
  if(state.detectiveResolved) return;
  const q = state.detectiveQuestions[state.detectiveIndex];
  const tile = q.choiceTiles.find(t=>t.id===id);
  if(!tile || tile.used) return;
  const emptyIdx = q.placed.findIndex(p=>p===null);
  if(emptyIdx === -1) return;
  tile.used = true;
  q.placed[emptyIdx] = {letter:tile.letter, id:tile.id};
  playTapSound();
  renderDetectiveWord();
  renderDetectiveBank();
}

function removeDetectiveLetter(blankIdx){
  if(state.detectiveResolved) return;
  const q = state.detectiveQuestions[state.detectiveIndex];
  const placedTile = q.placed[blankIdx];
  if(!placedTile) return;
  const tile = q.choiceTiles.find(t=>t.id===placedTile.id);
  if(tile) tile.used = false;
  q.placed[blankIdx] = null;
  renderDetectiveWord();
  renderDetectiveBank();
}

function clearDetectiveAnswer(){
  if(state.detectiveResolved) return;
  const q = state.detectiveQuestions[state.detectiveIndex];
  q.placed = q.placed.map(()=>null);
  q.choiceTiles.forEach(t=>t.used=false);
  renderDetectiveWord();
  renderDetectiveBank();
}

function revealDetectiveHint(){
  const q = state.detectiveQuestions[state.detectiveIndex];
  if(q.hintUsed || state.detectiveResolved) return;
  q.hintUsed = true;
  const otherLangs = ["en","ms","zh"].filter(l=>l!==state.detectiveLang);
  const hintLang = otherLangs[Math.floor(Math.random()*otherLangs.length)];
  const hintText = q.entry[hintLang];
  document.getElementById("detective-hint-area").textContent = "💡 " + hintText;
  document.getElementById("detective-hint-area").style.display = "";
  document.getElementById("btn-detective-hint").disabled = true;
}

function playDetectiveMeaning(){
  const q = state.detectiveQuestions[state.detectiveIndex];
  const langCodeMap = {en:"en-US", ms:"ms-MY", zh:"zh-CN"};
  const priority = ["zh","en","ms"];
  const otherLangs = priority.filter(l=>l!==state.detectiveLang);
  const playWord = state.detectiveLang === "zh" ? q.entry.zh : q.entry[state.detectiveLang].toUpperCase();
  const playText = q.entry[state.detectiveLang];
  const text1 = q.entry[otherLangs[0]];
  const text2 = q.entry[otherLangs[1]];
  document.getElementById("detective-meaning-area").textContent = "🔊 " + playWord + " is " + text1 + "，" + text2;
  document.getElementById("detective-meaning-area").style.display = "";

  speechSynthesis.cancel();
  const u0 = new SpeechSynthesisUtterance(playText);
  u0.lang = langCodeMap[state.detectiveLang];
  const u1 = new SpeechSynthesisUtterance(text1);
  u1.lang = langCodeMap[otherLangs[0]];
  const u2 = new SpeechSynthesisUtterance(text2);
  u2.lang = langCodeMap[otherLangs[1]];
  speechSynthesis.speak(u0);
  speechSynthesis.speak(u1);
  speechSynthesis.speak(u2);
}

function checkDetectiveAnswer(){
  const t = UI_TEXT[state.detectiveLang];
  const q = state.detectiveQuestions[state.detectiveIndex];
  const feedback = document.getElementById("detective-feedback-line");

  if(q.placed.some(p=>p===null)){
    feedback.className = "feedback-line no";
    feedback.textContent = "⚠️ " + t.detectiveFillAll;
    return;
  }

  const allCorrect = q.blanks.every((b,i)=> q.placed[i].letter === b.correct);
  const maxWrongAttempts = 5;

  if(allCorrect){
    const marksEarned = q.hintUsed ? 5 : 10;
    document.querySelectorAll("#detective-word .story-blank").forEach(el=>el.classList.add("correct"));
    feedback.className = "feedback-line ok";
    feedback.textContent = "✅ " + t.correctMsgs[Math.floor(Math.random()*t.correctMsgs.length)] + " +" + marksEarned + " " + (t.marksWord || "marks");
    state.detectiveCorrectCount++;
    state.detectiveScore += marksEarned;
    state.detectiveTotalStars++;
    document.getElementById("detective-score-pill").textContent = "🏅 " + state.detectiveScore + "/" + state.detectiveTotalPossible;
    document.getElementById("mascot-detective").classList.add("happy");
    playCorrectSound();
    launchConfetti();
    resolveDetectiveQuestion();
    document.getElementById("btn-detective-meaning").style.display = "";
  } else {
    state.detectiveAttempts++;
    document.getElementById("mascot-detective").classList.add("sad");
    document.querySelectorAll("#detective-word .story-blank").forEach(el=>el.classList.add("wrong"));
    playWrongSound();
    setTimeout(()=>{
      document.getElementById("mascot-detective").classList.remove("sad");
      document.querySelectorAll("#detective-word .story-blank").forEach(el=>el.classList.remove("wrong"));
    }, 500);
    if(state.detectiveAttempts >= maxWrongAttempts){
      const answerWord = state.detectiveLang === "zh" ? q.entry.zh : q.entry[state.detectiveLang].toUpperCase();
      feedback.className = "feedback-line no";
      feedback.textContent = "💡 " + t.detectiveShowAnswer + " " + answerWord + " (0 " + (t.marksWord || "marks") + ")";
      state.detectiveWrongCount++;
      resolveDetectiveQuestion();
    } else {
      feedback.className = "feedback-line no";
      feedback.textContent = "❌ " + t.wrongMsg;
    }
  }
}

function resolveDetectiveQuestion(){
  state.detectiveResolved = true;
  document.getElementById("btn-detective-hint").disabled = true;
  resolveAnswerRow("detective");
  renderDetectiveBank();
}

function nextDetectiveQuestion(){
  document.getElementById("mascot-detective").classList.remove("happy","sad");
  state.detectiveIndex++;
  if(state.detectiveIndex >= state.detectiveQuestions.length){
    showDetectiveResults();
  } else {
    loadDetectiveQuestion();
  }
}

function showDetectiveResults(){
  document.getElementById("detective-progress-fill").style.width = "100%";
  const t = UI_TEXT[state.detectiveLang];
  const score = state.detectiveScore;
  const attempted = state.detectiveCorrectCount + state.detectiveWrongCount;
  const maxPossible = attempted * 10;
  const ratio = maxPossible ? score/maxPossible : 0;
  const starsEarned = Math.round(ratio * 10);
  let gradeKey;
  if(attempted===0) gradeKey="F";
  else if(ratio>=0.9) gradeKey="A+";
  else if(ratio>=0.75) gradeKey="A";
  else if(ratio>=0.6) gradeKey="B";
  else if(ratio>=0.4) gradeKey="C";
  else if(ratio>0) gradeKey="D";
  else gradeKey="F";
  const g = t.grades[gradeKey];
  document.getElementById("grade-emoji").textContent = g.emoji;
  document.getElementById("grade-label").textContent = g.label;
  document.getElementById("grade-msg").textContent = g.msg;
  document.getElementById("stat-score").textContent = score + "/" + maxPossible;
  document.getElementById("stat-correct").textContent = state.detectiveCorrectCount;
  document.getElementById("stat-wrong").textContent = state.detectiveWrongCount;
  document.getElementById("stars-row").textContent = "⭐".repeat(starsEarned) + "☆".repeat(Math.max(0,10-starsEarned));
  document.getElementById("stat-correct-label").textContent = "CORRECT";
  document.getElementById("stat-wrong-label").textContent = "INCORRECT";
  const btn1 = document.getElementById("btn-result-1");
  const btn2 = document.getElementById("btn-result-2");
  const btn3 = document.getElementById("btn-result-3");
  btn1.textContent = "🔁 Play Again";
  btn1.onclick = startDetectiveGame;
  btn2.textContent = WORD_CATEGORY_COPY[state.detectiveLang].title;
  btn2.onclick = ()=> goTo("detective-category");
  btn3.onclick = ()=>goTo("welcome");
  window.WAStudent.recordAttempt({gameMode:"word-detective",score:score,maxScore:maxPossible||100,correct:state.detectiveCorrectCount,incorrect:state.detectiveWrongCount,difficulty:villageTier(state.detectiveDifficulty),hintsUsed:0});
  goTo("results");
  if(ratio>=0.6){ playFanfare(); launchConfetti(40); }
}

function quitDetectiveGame(){
  openQuitModal(state.detectiveLang, ()=>{
    document.getElementById("btn-detective-check").disabled = true;
    showDetectiveResults();
  });
}

/* ---------------- MATH QUIZ ---------------- */
function renderMathQuizYearGrid(){
  const grid = document.getElementById("mathquiz-year-grid");
  grid.innerHTML = `
    <button type="button" class="choice-card" onclick="pickMathQuizYear('1')"><span class="emoji">🌱</span>一年级</button>
    <button type="button" class="choice-card" onclick="pickMathQuizYear('2')"><span class="emoji">🌿</span>二年级</button>
    <button type="button" class="choice-card" onclick="pickMathQuizYear('3')"><span class="emoji">🌳</span>三年级</button>
    <button type="button" class="choice-card" onclick="pickMathQuizYear('all')"><span class="emoji">🎯</span>综合挑战</button>
  `;
}
function mathQuizTopic(q){
  return (q.year === 3 && MATH_QUIZ_YEAR_THREE_DISPLAY[q.id]?.topic) || q.topic;
}
function mathQuizPool(year, topic = ""){
  return MATH_QUESTION_BANK.filter(q => (year === "all" || q.year === Number(year)) && (!topic || mathQuizTopic(q) === topic));
}
function pickMathQuizYear(year){
  state.mathQuizYear = year;
  const selector = document.getElementById("mathquiz-topic");
  selector.replaceChildren(new Option("综合练习", ""));
  const pool = mathQuizPool(year);
  for(const topic of new Set(pool.map(mathQuizTopic))){
    const count = Math.min(10, pool.filter(q => mathQuizTopic(q) === topic).length);
    selector.add(new Option(topic + "（" + count + "题）", topic));
  }
  goTo("mathquiz-instructions");
}

// Approved Math Quiz artwork. Files are local and loaded only for the current question.
const MATH_QUIZ_VISUALS = Object.freeze({
  "1": {
    "mode": "optional",
    "asset": "q001.svg"
  },
  "3": {
    "mode": "optional",
    "asset": "q003.svg"
  },
  "8": {
    "mode": "optional",
    "asset": "q008.svg"
  },
  "10": {
    "mode": "optional",
    "asset": "q010.svg"
  },
  "15": {
    "mode": "optional",
    "asset": "q015.svg"
  },
  "21": {
    "mode": "required",
    "asset": "q021.svg",
    "stem": "涂色部分可以用哪一个分数表示？"
  },
  "22": {
    "mode": "required",
    "asset": "q022.svg",
    "stem": "涂色部分可以用哪一个分数表示？"
  },
  "23": {
    "mode": "required",
    "asset": "q023.svg",
    "stem": "涂色部分可以用哪一个分数表示？"
  },
  "24": {
    "mode": "optional",
    "asset": "q024.svg"
  },
  "26": {
    "mode": "optional",
    "asset": "q026.svg"
  },
  "32": {
    "mode": "required",
    "asset": "q032.svg",
    "stem": "涂色部分是整个图形的百分之几？"
  },
  "33": {
    "mode": "required",
    "asset": "q033.svg",
    "stem": "涂色部分是整个图形的百分之几？"
  },
  "34": {
    "mode": "optional",
    "asset": "q034.svg"
  },
  "51": {
    "mode": "required",
    "asset": "q051.svg",
    "stem": "时钟显示几点钟？"
  },
  "52": {
    "mode": "required",
    "asset": "q052.svg",
    "stem": "时钟显示几点钟？"
  },
  "53": {
    "mode": "required",
    "asset": "q053.svg",
    "stem": "时钟显示几点几分？"
  },
  "54": {
    "mode": "required",
    "asset": "q054.svg",
    "stem": "时钟显示几点几分？"
  },
  "55": {
    "mode": "required",
    "asset": "q055.svg",
    "stem": "时钟显示几点几分？"
  },
  "60": {
    "mode": "optional",
    "asset": "q060.svg"
  },
  "66": {
    "mode": "optional",
    "asset": "q066.svg"
  },
  "69": {
    "mode": "optional",
    "asset": "q069.svg"
  },
  "72": {
    "mode": "optional",
    "asset": "q072.svg"
  },
  "75": {
    "mode": "optional",
    "asset": "q075.svg"
  },
  "81": {
    "mode": "required",
    "asset": "q081.svg",
    "stem": "这个三角形有多少条边？"
  },
  "82": {
    "mode": "required",
    "asset": "q082.svg",
    "stem": "这个正方形有多少个角？"
  },
  "83": {
    "mode": "required",
    "asset": "q083.svg",
    "stem": "以下哪一个是圆形的特征？"
  },
  "84": {
    "mode": "required",
    "asset": "q084.svg",
    "stem": "这个六边形有多少条边？"
  },
  "85": {
    "mode": "required",
    "asset": "q085.svg",
    "stem": "这个立方体一共有多少个面？"
  },
  "86": {
    "mode": "required",
    "asset": "q086.svg",
    "stem": "以下哪一个物体的形状最像球体？",
    "choices": [
      "q086-0.svg",
      "q086-1.svg",
      "q086-2.svg",
      "q086-3.svg"
    ]
  },
  "87": {
    "mode": "required",
    "asset": "q087.svg",
    "stem": "以下哪一个物体的形状最像圆柱体？",
    "choices": [
      "q087-0.svg",
      "q087-1.svg",
      "q087-2.svg",
      "q087-3.svg"
    ]
  },
  "88": {
    "mode": "required",
    "asset": "q088.svg",
    "stem": "以下哪一个图形对折后两边能够完全重合？",
    "choices": [
      "q088-0.svg",
      "q088-1.svg",
      "q088-2.svg",
      "q088-3.svg"
    ],
    "labels": [
      "不规则的星星",
      "三边不等的三角形",
      "正方形",
      "手写的数字7"
    ]
  },
  "89": {
    "mode": "required",
    "asset": "q089.svg",
    "stem": "小狗站在桌子的哪一边？"
  },
  "90": {
    "mode": "required",
    "asset": "q090.svg",
    "stem": "橙子和盒子的位置关系是什么？"
  },
  "91": {
    "mode": "required",
    "asset": "q091.svg",
    "stem": "香蕉一共有多少个？"
  },
  "92": {
    "mode": "required",
    "asset": "q092.svg",
    "stem": "香蕉一共有多少个？"
  },
  "95": {
    "mode": "required",
    "asset": "q095.svg",
    "stem": "这些计数记号一共代表多少？"
  },
  "96": {
    "mode": "required",
    "asset": "q096.svg",
    "stem": "这些计数记号一共代表多少？"
  },
  "99": {
    "mode": "required",
    "asset": "q099.svg",
    "stem": "乙组比甲组多得多少颗星星奖励？"
  },
  "100": {
    "mode": "required",
    "asset": "q100.svg",
    "stem": "乙组比甲组多得多少颗星星奖励？"
  },
  "111": {
    "mode": "required",
    "asset": "q111.svg",
    "stem": "时钟显示几点几分？"
  },
  "117": {
    "mode": "required",
    "asset": "q117.svg",
    "stem": "这个五边形有多少个角？"
  },
  "118": {
    "mode": "required",
    "asset": "q118.svg",
    "stem": "以下哪一个物体的形状最像圆锥体？",
    "choices": [
      "q118-0.svg",
      "q118-1.svg",
      "q118-2.svg",
      "q118-3.svg"
    ]
  },
  "129": {
    "mode": "optional",
    "asset": "q129.svg"
  },
  "132": {
    "mode": "optional",
    "asset": "q132.svg"
  },
  "139": {
    "mode": "optional",
    "asset": "q139.svg"
  },
  "142": {
    "mode": "optional",
    "asset": "q142.svg"
  },
  "143": {
    "mode": "optional",
    "asset": "q143.svg"
  },
  "145": {
    "mode": "optional",
    "asset": "q145.svg"
  },
  "149": {
    "mode": "required",
    "asset": "q149.svg",
    "stem": "时钟显示几点几分？"
  },
  "155": {
    "mode": "required",
    "asset": "q155.svg",
    "stem": "观察天平。哪一个比较重？"
  },
  "157": {
    "mode": "optional",
    "asset": "q157.svg"
  },
  "161": {
    "mode": "required",
    "asset": "q161.svg",
    "stem": "这个长方形有多少条边？"
  },
  "162": {
    "mode": "required",
    "asset": "q162.svg",
    "stem": "这个盒子是什么形状的立体图形？"
  },
  "163": {
    "mode": "required",
    "asset": "q163.svg",
    "stem": "猫和灯的位置关系是什么？"
  },
  "164": {
    "mode": "required",
    "asset": "q164.svg",
    "stem": "这个图形是什么？"
  },
  "165": {
    "mode": "required",
    "asset": "q165.svg",
    "stem": "这两个图形中，哪一个图形有角？"
  },
  "166": {
    "mode": "required",
    "asset": "q166.svg",
    "stem": "红花和黄花一共有多少朵？"
  },
  "167": {
    "mode": "required",
    "asset": "q167.svg",
    "stem": "宠物店一共有多少只动物？"
  },
  "169": {
    "mode": "required",
    "asset": "q169.svg",
    "stem": "喜欢橙子的同学比喜欢苹果的同学多多少人？"
  },
  "197": {
    "mode": "required",
    "asset": "q197.svg",
    "stem": "观察百格图。哪一组表示涂色部分的数量？"
  },
  "198": {
    "mode": "required",
    "asset": "q198.svg",
    "stem": "涂色部分化成最简分数、小数和百分比，哪一组正确？"
  },
  "200": {
    "mode": "optional",
    "asset": "q200.svg"
  },
  "206": {
    "mode": "required",
    "asset": "q206.svg",
    "stem": "从左边数，星星排在第几个？"
  },
  "207": {
    "mode": "required",
    "asset": "q207.svg",
    "stem": "图中问号代表什么数？"
  },
  "208": {
    "mode": "required",
    "asset": "q208.svg",
    "stem": "这些积木表示哪个数？"
  },
  "209": {
    "mode": "optional",
    "asset": "q209.svg"
  },
  "210": {
    "mode": "optional",
    "asset": "q210.svg"
  },
  "211": {
    "mode": "required",
    "asset": "q211.svg",
    "stem": "一张 RM10 可以换成几张 RM5 纸币？"
  },
  "212": {
    "mode": "required",
    "asset": "q212.svg",
    "stem": "问号处应该放哪一种图形？"
  },
  "213": {
    "mode": "required",
    "asset": "q213.svg",
    "stem": "3 月 12 日是星期几？"
  },
  "214": {
    "mode": "required",
    "asset": "q214.svg",
    "stem": "这条彩带长多少厘米？"
  },
  "215": {
    "mode": "required",
    "asset": "q215.svg",
    "stem": "小美有多少张贴纸？"
  },
  "25": {"mode":"optional","asset":"q025.svg","alt":"两条同样长的分数条。每条分成6格，第一条涂1格，第二条涂4格。"},
  "27": {"mode":"optional","asset":"q027.svg","alt":"一块蛋糕平分成5份：小美吃了1份，哥哥吃了2份。"},
  "29": {"mode":"optional","asset":"q029.svg","alt":"分数条平分成10格，涂色5格。"},
  "35": {"mode":"optional","asset":"q035.svg","alt":"8个学生平均分为2组，图中标出其中1组。"},
  "61": {"mode":"optional","asset":"q061.svg","alt":"时间线从4时到7时，每格代表1小时。"},
  "105": {"mode":"optional","asset":"q105.svg","alt":"两条同样长的分数条。每条分成6格，第一条涂3格，第二条涂4格。"},
  "107": {"mode":"optional","asset":"q107.svg","alt":"20个学生平均分为5组，图中标出其中1组。"},
  "112": {"mode":"optional","asset":"q112.svg","alt":"时间线从3时到5时，每格代表1小时。"},
  "133": {"mode":"optional","asset":"q133.svg","alt":"比萨平分成8片，交叉线标记已吃掉的6片。"},
  "134": {"mode":"optional","asset":"q134.svg","alt":"巧克力条分为8格，原有7格；黄色的2格送给了朋友。"},
  "135": {"mode":"optional","asset":"q135.svg","alt":"两条等长分数条，上面分成两格，涂一格；下面分成六格。"},
  "136": {"mode":"optional","asset":"q136.svg","alt":"两数都有3个一。每条分成10格，第一条涂4格，第二条涂7格。"},
  "138": {"mode":"optional","asset":"q138.svg","alt":"20个动物平均分为2组，图中标出其中1组。"},
  "153": {"mode":"required","asset":"q153.svg","alt":"2027年9月日历：第一行从星期三1日开始，最后一行排到星期四30日。","stem":"看日历：九月有多少天？"},
  "159": {"mode":"optional","asset":"q159.svg","alt":"彩带原长2米，黄色的50厘米是剪掉的部分。"},
  "160": {"mode":"optional","asset":"q160.svg","alt":"两条绳子按同一比例画出，第一条150厘米，第二条3米。"},
  "170": {"mode":"required","asset":"q170.svg","alt":"小明读书数量条形图：一月11本、二月15本、三月7本。","stem":"读书最多的月份比最少的月份多读了几本？"},
  "172": {"mode":"optional","asset":"q172.svg","alt":"数位表：千位7、百位5、十位8、个位2。"},
  "173": {"mode":"optional","asset":"q173.svg","alt":"数位表：千位6、百位3、十位4、个位5。"},
  "176": {"mode":"optional","asset":"q176.svg","alt":"数线依次标示1250、1500、1750、2000，下一刻度是问号。"},
  "179": {"mode":"optional","asset":"q179.svg","alt":"有四张数字卡：0、2、5、8，每张只能使用一次。"},
  "191": {"mode":"optional","asset":"q191.svg","alt":"蛋糕平分成8份，涂色3格表示吃掉的部分。"},
  "192": {"mode":"optional","asset":"q192.svg","alt":"上面的绳子平分3段，涂色2段；下面同样长的绳子平分6段。"},
  "193": {"mode":"optional","asset":"q193.svg","alt":"五格代表五颗巧克力，两格是小文吃的，一格是哥哥吃的。"},
  "194": {"mode":"optional","asset":"q194.svg","alt":"两条分数带同样长。第一条分成四格，涂了三格；第二条分成两半，标出擦掉的一半。"},
  "195": {"mode":"optional","asset":"q195.svg","alt":"一米长的彩带平分成十格，涂色7格。"},
  "201": {"mode":"required","asset":"q201.svg","stem":"这本书有多长？"},
  "203": {"mode":"required","asset":"q203.svg","stem":"哪一种水果得到最多票？"},
  "204": {"mode":"required","asset":"q204.svg","stem":"两人一共读了几本书？"},
  "205": {"mode":"required","asset":"q205.svg","stem":"红笔比蓝笔长多少块积木？"},
  "216": {"mode":"required","asset":"q216.svg","stem":"图中有多少颗珠子？"},
  "217": {"mode":"required","asset":"q217.svg","stem":"这些积木表示哪个数？"},
  "221": {"mode":"required","asset":"q221.svg","stem":"要从小到大排列，空格可以填什么？"},
  "223": {"mode":"required","asset":"q223.svg","stem":"从左数，红旗排在第几个？"},
  "224": {"mode":"required","asset":"q224.svg","stem":"另一部分是多少？"},
  "225": {"mode":"required","asset":"q225.svg","stem":"两部分合起来是多少？"},
  "232": {"mode":"required","asset":"q232.svg","stem":"这张纸币的面值是多少？"},
  "233": {"mode":"required","asset":"q233.svg","stem":"这些纸币一共值多少？"},
  "234": {"mode":"required","asset":"q234.svg","stem":"这些硬币一共值多少？"},
  "235": {"mode":"optional","asset":"q235.svg"},
  "237": {"mode":"required","asset":"q237.svg","stem":"哪边的硬币总值较高？"},
  "239": {"mode":"required","asset":"q239.svg","stem":"哪一个是长方形？"},
  "240": {"mode":"required","asset":"q240.svg","stem":"这个图形有几个角？"},
  "241": {"mode":"optional","asset":"q241.svg"},
  "242": {"mode":"required","asset":"q242.svg","stem":"空格里应该是什么图形？"},
  "243": {"mode":"required","asset":"q243.svg","stem":"空格里应该是什么图形？"},
  "244": {"mode":"required","asset":"q244.svg","stem":"屋子的图案里有几个圆形？"},
  "245": {"mode":"required","asset":"q245.svg","stem":"哪种图形在小船图案中出现了两次？"},
  "246": {"mode":"required","asset":"q246.svg","stem":"钟面显示几点？"},
  "247": {"mode":"required","asset":"q247.svg","stem":"钟面显示几点？"},
  "249": {"mode":"required","asset":"q249.svg","stem":"三项活动都在上午。哪项最早开始？"},
  "250": {"mode":"required","asset":"q250.svg","stem":"1 月 18 日是星期几？"},
  "253": {"mode":"required","asset":"q253.svg","stem":"纸带有几个小方块那么长？"},
  "254": {"mode":"required","asset":"q254.svg","stem":"哪一条纸带较长？"},
  "257": {"mode":"required","asset":"q257.svg","stem":"纸条的长度是多少？"},
  "258": {"mode":"required","asset":"q258.svg","stem":"橡皮条的长度是多少？"},
  "259": {"mode":"required","asset":"q259.svg","stem":"哪条纸带最短？"},
  "260": {"mode":"required","asset":"q260.svg","stem":"图例中一个圆代表什么？"},
  "261": {"mode":"required","asset":"q261.svg","stem":"蓝色风筝有几个？"},
  "262": {"mode":"required","asset":"q262.svg","stem":"哪项活动得到最少的票？"},
  "263": {"mode":"required","asset":"q263.svg","stem":"小琪有多少张卡片？"},
  "264": {"mode":"required","asset":"q264.svg","stem":"哪一类的数量最多？"},
  "265": {"mode":"required","asset":"q265.svg","stem":"哪两天看到同样多的蝴蝶？"},
  "266": {"mode":"required","asset":"q266.svg","stem":"哪种幼苗正好有 30 株？"},
  "268": {"mode":"optional","asset":"q268.svg"},
  "270": {"mode":"optional","asset":"q270.svg"},
  "274": {"mode":"required","asset":"q274.svg","stem":"蓝色部分占整条纸带的几分之几？"},
  "275": {"mode":"required","asset":"q275.svg","stem":"哪一条纸带的涂色部分较多？"},
  "276": {"mode":"required","asset":"q276.svg","stem":"把涂色部分写成分母是 4 的分数。"},
  "277": {"mode":"required","asset":"q277.svg","stem":"绿色部分用小数表示是多少？"},
  "278": {"mode":"required","asset":"q278.svg","stem":"点 P 表示哪个小数？"},
  "279": {"mode":"required","asset":"q279.svg","stem":"涂蓝部分占整条纸带的几分之几？"},
  "281": {"mode":"required","asset":"q281.svg","stem":"两条纸带的涂色部分有什么关系？"},
  "284": {"mode":"required","asset":"q284.svg","stem":"这些教学钞票合起来是多少？"},
  "286": {"mode":"required","asset":"q286.svg","stem":"钟面显示几点几分？"},
  "287": {"mode":"required","asset":"q287.svg","stem":"依序写出左、右两个钟面的时间。"},
  "288": {"mode":"required","asset":"q288.svg","stem":"哪项活动在 9 时 35 分开始？"},
  "290": {"mode":"required","asset":"q290.svg","stem":"纸条长多少厘米？"},
  "291": {"mode":"required","asset":"q291.svg","stem":"量杯里有多少毫升的水？"},
  "292": {"mode":"required","asset":"q292.svg","stem":"秤上的水果重多少克？"},
  "294": {"mode":"required","asset":"q294.svg","stem":"沿着方格的边，把展开图折起来会得到什么？"},
  "295": {"mode":"required","asset":"q295.svg","stem":"这些图形能围成哪个立体图形？"},
  "296": {"mode":"required","asset":"q296.svg","stem":"这是什么立体图形？"},
  "297": {"mode":"required","asset":"q297.svg","stem":"哪个图形没有顶点，也没有直边？"},
  "298": {"mode":"required","asset":"q298.svg","stem":"豆子比向日葵多几粒？"},
  "299": {"mode":"required","asset":"q299.svg","stem":"漫画和图鉴一共有几本？"},
  "300": {"mode":"required","asset":"q300.svg","stem":"图中的硬币合起来值多少？","alt":"丽文把存下的硬币摆在桌上。从左到右是：20 sen、10 sen、5 sen、10 sen。"},
  "301": {"mode":"required","asset":"q301.svg","stem":"图中的硬币合起来值多少？","alt":"阿杰把口袋里的硬币排成一排。从左到右是：50 sen、20 sen、10 sen、20 sen。"},
  "302": {"mode":"required","asset":"q302.svg","stem":"图中的硬币合起来值多少？","alt":"美玲想数一数储蓄罐里的硬币。从左到右是：5 sen、20 sen、10 sen、5 sen、20 sen。"},
  "303": {"mode":"required","asset":"q303.svg","stem":"图中的纸币合起来值多少？","alt":"阿米尔把收到的纸币摆在桌上。从左到右是：RM1、RM5、RM1。"},
  "304": {"mode":"required","asset":"q304.svg","stem":"图中的纸币合起来值多少？","alt":"小安从储蓄袋里取出了两张纸币。从左到右是：RM5、RM5。"},
  "305": {"mode":"required","asset":"q305.svg","stem":"图中的硬币一共值多少？","alt":"欣怡把存钱袋里的硬币排了出来。图中从左到右依次是 5 sen、10 sen、5 sen。"},
  "306": {"mode":"required","asset":"q306.svg","stem":"图中的硬币一共值多少？","alt":"阿里正在数桌上的硬币。图中从左到右依次是 20 sen、5 sen、10 sen。"},
  "307": {"mode":"required","asset":"q307.svg","stem":"图中的硬币一共值多少？","alt":"小美想知道盒子里的硬币一共值多少。图中从左到右依次是 10 sen、20 sen、20 sen。"},
  "308": {"mode":"required","asset":"q308.svg","stem":"图中的硬币一共值多少？","alt":"明明把今天存下的硬币放在桌上。图中从左到右依次是 50 sen、10 sen、5 sen。"},
  "309": {"mode":"required","asset":"q309.svg","stem":"图中的硬币一共值多少？","alt":"小芳把五枚硬币摆成一排。图中从左到右依次是 5 sen、20 sen、5 sen、20 sen、20 sen。"},
  "310": {"mode":"required","asset":"q310.svg","stem":"图中的硬币一共值多少？","alt":"阿迪拿出了三枚教学硬币。图中从左到右依次是 20 sen、50 sen、20 sen。"},
  "311": {"mode":"required","asset":"q311.svg","stem":"图中的硬币一共值多少？","alt":"小琳想算出这排硬币的总值。图中从左到右依次是 20 sen、20 sen、20 sen、20 sen、20 sen。"},
  "312": {"mode":"required","asset":"q312.svg","stem":"图中的纸币一共值多少？","alt":"乐乐在数三张教学纸币。图中从左到右依次是 RM1、RM1、RM1。"},
  "313": {"mode":"required","asset":"q313.svg","stem":"图中的纸币一共值多少？","alt":"小欣把纸币从钱包里拿出来。图中从左到右依次是 RM1、RM1、RM1、RM1。"},
  "314": {"mode":"required","asset":"q314.svg","stem":"图中的纸币一共值多少？","alt":"拉维把两张纸币放在一起。图中从左到右依次是 RM1、RM5。"},
  "315": {"mode":"required","asset":"q315.svg","stem":"图中的纸币一共值多少？","alt":"小雨在数盒子里的纸币。图中从左到右依次是 RM1、RM1、RM1、RM5、RM1。"},
  "316": {"mode":"required","asset":"q316.svg","stem":"图中的纸币一共值多少？","alt":"小杰把六张纸币放在垫子上。图中从左到右依次是 RM5、RM1、RM1、RM1、RM1、RM1。"},
  "317": {"mode":"required","asset":"q317.svg","stem":"钟面显示几点？","alt":"故事会开始时钟面的分针指向 12，时针指向 2。"},
  "318": {"mode":"required","asset":"q318.svg","stem":"钟面显示几点？","alt":"美玲吃晚饭时钟面的分针指向 12，时针指向 6。"},
  "319": {"mode":"required","asset":"q319.svg","stem":"钟面显示几点？","alt":"学校义卖开始时钟面的分针指向 12，时针指向 11。"},
  "320": {"mode":"required","asset":"q320.svg","stem":"钟面显示几点？","alt":"小明到图书馆时钟面的分针指向 12，时针指向 8。"},
  "321": {"mode":"required","asset":"q321.svg","stem":"两个钟面都表示上午。哪一个钟面的时间较早？","alt":"左边钟面是 7 时，右边钟面是 10 时。两件事都在上午。"},
  "322": {"mode":"required","asset":"q322.svg","stem":"吃早餐后，小妮做什么？","alt":"小妮的上午活动：7 时起床，8 时吃早餐，10 时到公园。"},
  "323": {"mode":"required","asset":"q323.svg","stem":"看日历：2 月 9 日是星期几？","alt":"2027 年 2 月的日历上，9 日在星期二这一栏。"},
  "324": {"mode":"required","asset":"q324.svg","stem":"看日历：6 月 24 日是星期几？","alt":"2027 年 6 月的日历上，24 日在星期四这一栏。"},
  "329": {"mode":"required","asset":"q329.svg","stem":"叶子的图卡有多长？","alt":"叶子的图卡的左端对齐 0 刻度，右端对齐 3 cm。"},
  "330": {"mode":"required","asset":"q330.svg","stem":"绿色书签有多长？","alt":"绿色书签的左端对齐 0 刻度，右端对齐 5 cm。"},
  "331": {"mode":"required","asset":"q331.svg","stem":"红色丝带有多长？","alt":"红色丝带的左端对齐 0 刻度，右端对齐 7 cm。"},
  "332": {"mode":"required","asset":"q332.svg","stem":"黄色纸带有多长？","alt":"黄色纸带的左端对齐 0 刻度，右端对齐 8 cm。"},
  "333": {"mode":"required","asset":"q333.svg","stem":"蓝色纸条有多长？","alt":"蓝色纸条的左端对齐 0 刻度，右端对齐 9 cm。"},
  "334": {"mode":"required","asset":"q334.svg","stem":"淡紫色的画纸条有多长？","alt":"淡紫色的画纸条的左端对齐 0 刻度，右端对齐 10 cm。"},
  "335": {"mode":"required","asset":"q335.svg","stem":"橡皮擦有几块积木那么长？","alt":"橡皮擦正好等于 3 块首尾相接的等长积木。"},
  "336": {"mode":"required","asset":"q336.svg","stem":"彩色书签有几块积木那么长？","alt":"彩色书签正好等于 5 块首尾相接的等长积木。"},
  "337": {"mode":"required","asset":"q337.svg","stem":"练习册的宽有几块积木那么长？","alt":"练习册的宽正好等于 8 块首尾相接的等长积木。"},
  "338": {"mode":"required","asset":"q338.svg","stem":"哪一条纸带较长？","alt":"蓝纸带等于 6 块积木长，黄纸带等于 4 块。所有积木同样长。"},
  "339": {"mode":"required","asset":"q339.svg","stem":"哪一条线较短？","alt":"红线等于 3 块积木长，绿线等于 7 块。所有积木同样长。"},
  "340": {"mode":"required","asset":"q340.svg","stem":"哪一个书签较短？","alt":"紫色书签等于 8 块积木长，绿色书签等于 5 块。所有积木同样长。"},
  "341": {"mode":"required","asset":"q341.svg","stem":"两条彩带的长度有什么关系？","alt":"红彩带等于 6 块积木长，绿彩带等于 6 块。所有积木同样长。"},
  "346": {"mode":"required","asset":"q346.svg","stem":"哪个图形是三角形？","alt":"老师把四张图形卡放在桌上。A 是长方形，B 是三角形，C 是正方形，D 是圆形。"},
  "347": {"mode":"required","asset":"q347.svg","stem":"哪个图形是圆形？","alt":"美美在图形游戏里翻开四张卡。A 是三角形，B 是正方形，C 是圆形，D 是长方形。"},
  "348": {"mode":"required","asset":"q348.svg","stem":"哪个图形是正方形？","alt":"小安在美术课上选出一张图形卡。A 是正方形，B 是圆形，C 是长方形，D 是三角形。"},
  "349": {"mode":"required","asset":"q349.svg","stem":"哪个图形是长方形？","alt":"杰文把四块纸片依序排好。A 是圆形，B 是长方形，C 是正方形，D 是三角形。"},
  "350": {"mode":"required","asset":"q350.svg","stem":"图案重复排列，空格里应放哪一种图形？","alt":"布条上的图案重复排列。图案从左到右是长方形、正方形、长方形、正方形、空格、正方形。"},
  "351": {"mode":"required","asset":"q351.svg","stem":"图案重复排列，空格里应放哪一种图形？","alt":"纸盒装饰上的图案反复排列。图案从左到右是三角形、圆形、圆形、空格、圆形、圆形。"},
  "352": {"mode":"required","asset":"q352.svg","stem":"图案重复排列，空格里应放哪一种图形？","alt":"班上的彩带有重复图案。图案从左到右是圆形、正方形、长方形、空格、正方形、长方形。"},
  "353": {"mode":"required","asset":"q353.svg","stem":"图案重复排列，空格里应放哪一种图形？","alt":"小青给书签设计了重复图案。图案从左到右是长方形、长方形、三角形、空格、长方形、三角形。"},
  "354": {"mode":"required","asset":"q354.svg","stem":"图案重复排列，空格里应放哪一种图形？","alt":"围栏贴纸的图案反复排列。图案从左到右是正方形、三角形、正方形、正方形、三角形、空格、正方形。"},
  "355": {"mode":"required","asset":"q355.svg","stem":"图案重复排列，空格里应放哪一种图形？","alt":"玩具积木的图案重复排列。图案从左到右是圆形、正方形、圆形、正方形、圆形、空格。"},
  "356": {"mode":"required","asset":"q356.svg","stem":"火箭图案中有几个三角形？","alt":"火箭顶部有一个三角形，两侧各有一个三角形；中间有一个长方形和一个圆形。"},
  "357": {"mode":"required","asset":"q357.svg","stem":"雪人图案中有几个圆形？","alt":"雪人的头和身体各有一个圆形。旁边有一个长方形和一个正方形。"},
  "358": {"mode":"required","asset":"q358.svg","stem":"公共汽车图案中有几个正方形？","alt":"车身是一个长方形，两扇窗是两个正方形，车轮是两个圆形。"},
  "359": {"mode":"required","asset":"q359.svg","stem":"小花图案中有几个圆形？","alt":"花心有一个圆形，花心上方、左方和右方各有一个圆形，下面有一个长方形。"},
  "363": {"mode":"required","asset":"q363.svg","stem":"根据图，哪一项的数量最多？","alt":"课间活动的图画统计图。每个圆形代表 1 票。画画有 3 个圆形，阅读有 5 个圆形，跳绳有 4 个圆形。"},
  "364": {"mode":"required","asset":"q364.svg","stem":"根据图，哪一项的数量最少？","alt":"彩色气球的图画统计图。每个方格代表 1 个。红气球有 6 个方格，蓝气球有 4 个方格，黄气球有 2 个方格。"},
  "365": {"mode":"required","asset":"q365.svg","stem":"小狗贴纸有多少张？","alt":"动物贴纸的图画统计图。每个星形代表 1 张。小猫有 3 个星形，小狗有 6 个星形，小兔有 4 个星形。"},
  "366": {"mode":"required","asset":"q366.svg","stem":"童话和图鉴的数量合起来是多少？","alt":"今天借书的图画统计图。每个圆形代表 1 本。童话有 4 个圆形，图鉴有 3 个圆形，儿歌有 5 个圆形。"},
  "367": {"mode":"required","asset":"q367.svg","stem":"一组比二组的数量多多少？","alt":"做好的书签的图画统计图。每个方格代表 1 张。一组有 5 个方格，二组有 3 个方格，三组有 2 个方格。"},
  "368": {"mode":"required","asset":"q368.svg","stem":"香蕉得到多少票？","alt":"喜欢的水果的图画统计图。每个星形代表 10 票。山竹有 2 个星形，香蕉有 4 个星形，橙子有 3 个星形。"},
  "369": {"mode":"required","asset":"q369.svg","stem":"根据图，哪一项的数量最少？","alt":"爱喝的饮料的图画统计图。每个方格代表 10 票。豆奶有 4 个方格，白开水有 6 个方格，牛奶有 3 个方格。"},
  "370": {"mode":"required","asset":"q370.svg","stem":"哪两项的数量一样？","alt":"盆栽记录的图画统计图。每个圆形代表 1 盆。兰花有 3 个圆形，薄荷有 3 个圆形，豆苗有 2 个圆形。"},
  "371": {"mode":"required","asset":"q371.svg","stem":"根据图，哪一项的数量最多？","alt":"讲故事的人数的图画统计图。每个星形代表 10 人。甲队有 2 个星形，乙队有 5 个星形，丙队有 4 个星形。"},
  "372": {"mode":"required","asset":"q372.svg","stem":"美玲捡了多少枚贝壳？","alt":"捡到的贝壳的图画统计图。每个方格代表 1 枚。小欣有 1 个方格，阿里有 4 个方格，美玲有 6 个方格。"},
  "373": {"mode":"required","asset":"q373.svg","stem":"哪一项正好有 20 个？","alt":"果园收成的图画统计图。每个圆形代表 10 个。木瓜有 2 个圆形，芒果有 5 个圆形，番石榴有 4 个圆形。"},
  "374": {"mode":"required","asset":"q374.svg","stem":"哪两项的数量一样？","alt":"送往学校的画册的图画统计图。每个方格代表 10 本。一年级有 4 个方格，二年级有 2 个方格，三年级有 4 个方格。"},
  "375": {"mode":"required","asset":"q375.svg","stem":"小安和小明的数量合起来是多少？","alt":"图书角值日的图画统计图。每个星形代表 1 本。小安有 2 个星形，小明有 3 个星形，小君有 6 个星形。"},
  "376": {"mode":"required","asset":"q376.svg","stem":"红风车比蓝风车的数量多多少？","alt":"制作风车的图画统计图。每个圆形代表 1 个。红风车有 4 个圆形，蓝风车有 2 个圆形，绿风车有 5 个圆形。"},
  "377": {"mode":"required","asset":"q377.svg","stem":"木偶剧得到多少票？","alt":"图书节票数的图画统计图。每个星形代表 10 票。故事剧有 3 个星形，木偶剧有 6 个星形，朗诵有 2 个星形。"},
  "391": {"mode":"required","asset":"q391.svg","stem":"空格里该填什么数？","alt":"数轴从左到右是 470、480、空格、500。"},
  "392": {"mode":"required","asset":"q392.svg","stem":"涂蓝的部分占整条的几分之几？","alt":"彩带平均分成 4 格，其中 1 格涂蓝。"},
  "393": {"mode":"required","asset":"q393.svg","stem":"涂蓝的部分占整条的几分之几？","alt":"饼干条平均分成 7 格，其中 3 格涂蓝。"},
  "394": {"mode":"required","asset":"q394.svg","stem":"涂蓝的部分占整条的几分之几？","alt":"标签纸平均分成 9 格，其中 2 格涂蓝。"},
  "395": {"mode":"required","asset":"q395.svg","stem":"涂蓝的部分占整条的几分之几？","alt":"手工纸条平均分成 6 格，其中 5 格涂蓝。"},
  "396": {"mode":"required","asset":"q396.svg","stem":"涂蓝的部分占整条的几分之几？","alt":"色卡平均分成 3 格，其中 2 格涂蓝。"},
  "397": {"mode":"required","asset":"q397.svg","stem":"涂蓝的部分占整条的几分之几？","alt":"长方形贴纸条平均分成 8 格，其中 7 格涂蓝。"},
  "398": {"mode":"required","asset":"q398.svg","stem":"哪条纸带的涂色部分更多？","alt":"两条纸带一样长，也都平分成 7 格。上方涂 2 格，下方涂 4 格。"},
  "399": {"mode":"required","asset":"q399.svg","stem":"哪条纸带的涂色部分更多？","alt":"两条纸带一样长，也都平分成 9 格。上方涂 6 格，下方涂 3 格。"},
  "400": {"mode":"required","asset":"q400.svg","stem":"哪条纸带的涂色部分更多？","alt":"两条纸带一样长，也都平分成 5 格。上方涂 2 格，下方涂 3 格。"},
  "401": {"mode":"required","asset":"q401.svg","stem":"涂色的部分用小数表示是多少？","alt":"色带平均分成 10 格，有 2 格是蓝色的。"},
  "402": {"mode":"required","asset":"q402.svg","stem":"涂色的部分用小数表示是多少？","alt":"色带平均分成 10 格，有 5 格是绿色的。"},
  "403": {"mode":"required","asset":"q403.svg","stem":"涂色的部分用小数表示是多少？","alt":"色带平均分成 10 格，有 9 格是蓝色的。"},
  "404": {"mode":"required","asset":"q404.svg","stem":"点 P 表示哪个小数？","alt":"数轴从 0 到 1，平均分成十段。点 P 在从 0 起第 8 个小刻度。"},
  "409": {"mode":"required","asset":"q409.svg","stem":"这些纸币合起来是多少令吉？","alt":"书展的钱盒里有 RM20、RM5、RM5。"},
  "410": {"mode":"required","asset":"q410.svg","stem":"这些纸币合起来是多少令吉？","alt":"美术课义卖的钱袋里有 RM50、RM20、RM10。"},
  "411": {"mode":"required","asset":"q411.svg","stem":"这些纸币合起来是多少令吉？","alt":"班级活动的信封里有 RM10、RM10、RM1、RM1。"},
  "412": {"mode":"required","asset":"q412.svg","stem":"这些纸币合起来是多少令吉？","alt":"阅读角的捐款盒里有 RM20、RM10、RM5、RM1。"},
  "413": {"mode":"required","asset":"q413.svg","stem":"这些硬币合起来是多少仙？","alt":"从左到右的硬币面值是 50 sen、20 sen、5 sen、10 sen。"},
  "414": {"mode":"required","asset":"q414.svg","stem":"这些硬币合起来是多少仙？","alt":"从左到右的硬币面值是 20 sen、20 sen、10 sen、5 sen。"},
  "425": {"mode":"required","asset":"q425.svg","stem":"钟面显示什么时间？","alt":"短针在 3 时之后，长针从 12 顺时针走了 5 个小刻度。"},
  "426": {"mode":"required","asset":"q426.svg","stem":"钟面显示什么时间？","alt":"短针在 6 时之后，长针从 12 顺时针走了 10 个小刻度。"},
  "427": {"mode":"required","asset":"q427.svg","stem":"钟面显示什么时间？","alt":"短针在 8 时之后，长针从 12 顺时针走了 40 个小刻度。"},
  "428": {"mode":"required","asset":"q428.svg","stem":"钟面显示什么时间？","alt":"短针在 1 时之后，长针从 12 顺时针走了 55 个小刻度。"},
  "429": {"mode":"required","asset":"q429.svg","stem":"钟面显示什么时间？","alt":"短针在 11 时之后，长针从 12 顺时针走了 25 个小刻度。"},
  "430": {"mode":"required","asset":"q430.svg","stem":"钟面显示什么时间？","alt":"短针在 4 时之后，长针从 12 顺时针走了 35 个小刻度。"},
  "431": {"mode":"required","asset":"q431.svg","stem":"钟面显示什么时间？","alt":"短针在 2 时之后，长针从 12 顺时针走了 15 个小刻度。"},
  "432": {"mode":"required","asset":"q432.svg","stem":"钟面显示什么时间？","alt":"短针在 10 时之后，长针从 12 顺时针走了 45 个小刻度。"},
  "433": {"mode":"required","asset":"q433.svg","stem":"画画在什么时候开始？","alt":"美术营时间表：剪纸 8:15、画画 8:40、拼贴 9:10。"},
  "434": {"mode":"required","asset":"q434.svg","stem":"收拾在什么时候开始？","alt":"义卖会时间表：开场 9:05、故事分享 9:35、收拾 10:20。"},
  "435": {"mode":"required","asset":"q435.svg","stem":"选书在什么时候开始？","alt":"图书馆时间表：选书 10:25、朗读 10:50、借书 11:15。"},
  "436": {"mode":"required","asset":"q436.svg","stem":"实验在什么时候开始？","alt":"科学日时间表：看标本 1:10、实验 1:45、分享 2:05。"},
  "441": {"mode":"required","asset":"q441.svg","stem":"橡皮长多少厘米？","alt":"橡皮的左端对齐 0 cm，右端对齐 5 cm。"},
  "442": {"mode":"required","asset":"q442.svg","stem":"美术纸条长多少厘米？","alt":"美术纸条的左端对齐 0 cm，右端对齐 8 cm。"},
  "443": {"mode":"required","asset":"q443.svg","stem":"标签纸长多少厘米？","alt":"标签纸的左端对齐 0 cm，右端对齐 11 cm。"},
  "444": {"mode":"required","asset":"q444.svg","stem":"树叶长多少厘米？","alt":"树叶的左端对齐 0 cm，右端对齐 7 cm。"},
  "445": {"mode":"required","asset":"q445.svg","stem":"量杯里有多少毫升的水？","alt":"透明量杯里的液面对齐 100 mL 的刻度。"},
  "446": {"mode":"required","asset":"q446.svg","stem":"量杯里有多少毫升的水？","alt":"实验量杯里的液面对齐 200 mL 的刻度。"},
  "447": {"mode":"required","asset":"q447.svg","stem":"量杯里有多少毫升的水？","alt":"带把手的量杯里的液面对齐 400 mL 的刻度。"},
  "448": {"mode":"required","asset":"q448.svg","stem":"量杯里有多少毫升的水？","alt":"大口量杯里的液面对齐 500 mL 的刻度。"},
  "449": {"mode":"required","asset":"q449.svg","stem":"一包坚果重多少？","alt":"用秤称一包坚果。指针对准 300 g 的刻度。"},
  "450": {"mode":"required","asset":"q450.svg","stem":"一袋豆子重多少？","alt":"用秤称一袋豆子。指针对准 700 g 的刻度。"},
  "451": {"mode":"required","asset":"q451.svg","stem":"一篮番石榴重多少？","alt":"用秤称一篮番石榴。指针对准 3 kg 的刻度。"},
  "452": {"mode":"required","asset":"q452.svg","stem":"一袋土壤重多少？","alt":"用秤称一袋土壤。指针对准 6 kg 的刻度。"},
  "458": {"mode":"required","asset":"q458.svg","stem":"图中的图形有多少个顶点？","alt":"图中画出一个三角形。"},
  "459": {"mode":"required","asset":"q459.svg","stem":"图中的图形有多少条直边？","alt":"图中画出一个长方形。"},
  "460": {"mode":"required","asset":"q460.svg","stem":"图中的图形有多少条边？","alt":"图中画出一个五边形。"},
  "461": {"mode":"required","asset":"q461.svg","stem":"图中的图形有多少个顶点？","alt":"图中画出一个六边形。"},
  "462": {"mode":"required","asset":"q462.svg","stem":"图中的图形有哪些边？","alt":"图中画出一个圆形。"},
  "463": {"mode":"required","asset":"q463.svg","stem":"图中的图形有多少条直边？","alt":"图中画出一个八边形。"},
  "464": {"mode":"required","asset":"q464.svg","stem":"图中的立体模型叫什么？","alt":"模型像一颗骰子，六个面都是相同的正方形。"},
  "465": {"mode":"required","asset":"q465.svg","stem":"图中的立体模型叫什么？","alt":"模型像一个纸巾盒，呈长盒子形。"},
  "466": {"mode":"required","asset":"q466.svg","stem":"图中的立体模型叫什么？","alt":"模型有一个圆形底面，上端收成尖点。"},
  "467": {"mode":"required","asset":"q467.svg","stem":"图中的立体模型叫什么？","alt":"模型上、下两端都是相同的圆形。"},
  "468": {"mode":"required","asset":"q468.svg","stem":"图中的立体模型叫什么？","alt":"模型像一个圆滚滚的球，表面没有平面。"},
  "469": {"mode":"required","asset":"q469.svg","stem":"图中的立体模型叫什么？","alt":"模型的底是正方形，四个三角形侧面都连到同一个尖顶。"},
  "470": {"mode":"required","asset":"q470.svg","stem":"把展开图正确折起来，会得到什么？","alt":"展开图有六个一样大的正方形：五个正方形接成十字形，十字形下端再接一格。"},
  "471": {"mode":"required","asset":"q471.svg","stem":"把展开图正确折起来，会得到什么？","alt":"展开图有六个一样大的正方形：四格排成一行，第二格上方和第三格下方各接一格。"},
  "472": {"mode":"required","asset":"q472.svg","stem":"折起来会得到什么？","alt":"展开图有三对相同的长方形，没有正方形。"},
  "473": {"mode":"required","asset":"q473.svg","stem":"卷起长方形，再接上两个圆，会得到什么？","alt":"展开图包含两个相同的圆和一个长方形。"},
  "474": {"mode":"required","asset":"q474.svg","stem":"把这张展开图正确折起来，会得到什么？","alt":"展开图的中间有一个正方形。它的每条边都连着一个三角形。"},
  "475": {"mode":"required","asset":"q475.svg","stem":"哪一项的数量最多？","alt":"借书记录：绘本 8、图鉴 6、漫画 4。"},
  "476": {"mode":"required","asset":"q476.svg","stem":"哪一项的数量最少？","alt":"小组种的花：紫花 5、黄花 9、白花 7。"},
  "477": {"mode":"required","asset":"q477.svg","stem":"数量最多的一项比最少的一项多多少？","alt":"早晨送达的箱子：周一 10、周二 7、周三 5。"},
  "478": {"mode":"required","asset":"q478.svg","stem":"彩纸和绳圈两项合起来是多少？","alt":"美术材料盒：彩纸 3、木棒 8、绳圈 6。"},
  "479": {"mode":"required","asset":"q479.svg","stem":"番石榴这一项的数量是多少？","alt":"果园采摘：青芒果 12、番石榴 10、红毛丹 7。"},
  "480": {"mode":"required","asset":"q480.svg","stem":"哪一项的数量最多？","alt":"图书角归还：周一 4、周二 5、周三 9。"},
  "481": {"mode":"required","asset":"q481.svg","stem":"数量最多的一项比最少的一项多多少？","alt":"贴纸投票：海洋 6、星空 10、森林 8。"},
  "482": {"mode":"required","asset":"q482.svg","stem":"纸盒和塑料瓶两项合起来是多少？","alt":"回收活动：纸盒 8、铁罐 11、塑料瓶 9。"},
  "483": {"mode":"required","asset":"q483.svg","stem":"玉米苗这一项的数量是多少？","alt":"幼苗观察：豆苗 7、玉米苗 6、花苗 8。"},
  "484": {"mode":"required","asset":"q484.svg","stem":"哪一项的数量最少？","alt":"工艺展示：纸船 10、风车 4、纸袋 9。"},
  "485": {"mode":"required","asset":"q485.svg","stem":"数量最多的一项比最少的一项多多少？","alt":"运动项目投票：跑步 11、游泳 8、踢球 6。"},
  "486": {"mode":"required","asset":"q486.svg","stem":"小狗和小兔两项合起来是多少？","alt":"宠物照片展：小狗 6、小猫 8、小兔 5。"},
  "487": {"mode":"required","asset":"q487.svg","stem":"故事书这一项的数量是多少？","alt":"图书角新增书籍：童话书 9、故事书 8、科学书 12。"},
  "488": {"mode":"required","asset":"q488.svg","stem":"松树苗和花苗两项合起来是多少？","alt":"三个班捐出的植物：松树苗 7、果树苗 11、花苗 4。"},
  "489": {"mode":"required","asset":"q489.svg","stem":"哪一项的数量最多？","alt":"文具收集表：铅笔 7、量尺 9、橡皮 6。"},
  "490": {"mode":"required","asset":"q490.svg","stem":"数量最多的一项比最少的一项多多少？","alt":"班级参观地点投票：农场 9、果园 5、博物馆 7。"},
  "525": {"mode":"required","asset":"q525.svg","stem":"图中是哪一个国家的货币？","alt":"练习货币卡上印有 SGD 和 Singapore dollar。"},
  "526": {"mode":"required","asset":"q526.svg","stem":"图中是哪一个国家的货币？","alt":"练习货币卡上印有 THB 和 Thai baht。"},
  "545": {"mode":"required","asset":"q545.svg","stem":"班级旅行在星期几？","alt":"2027年4月的月历，第1天是星期四，班级旅行标记在14日。"},
  "546": {"mode":"required","asset":"q546.svg","stem":"园艺活动在星期几？","alt":"2028年2月的月历，第1天是星期二，园艺活动标记在19日。"},
  "547": {"mode":"required","asset":"q547.svg","stem":"科学展在星期几？","alt":"2027年7月的月历，第1天是星期四，科学展标记在27日。"},
  "548": {"mode":"required","asset":"q548.svg","stem":"钟面显示几点几分？","alt":"短针在 6 与 7 之间；长针指向 8。"},
  "549": {"mode":"required","asset":"q549.svg","stem":"钟面显示几点几分？","alt":"短针在 11 与 12 之间；长针指向 7。"},
  "550": {"mode":"required","asset":"q550.svg","stem":"钟面显示几点几分？","alt":"短针在 3 与 4 之间；长针指向 11。"},
  "551": {"mode":"required","asset":"q551.svg","stem":"从「绘画」开始到「阅读」开始，相隔多久？","alt":"课外活动时间表：绘画 9:15；阅读 10:05；羽毛球 10:35。"},
  "552": {"mode":"required","asset":"q552.svg","stem":"从「梅组」开始到「竹组」开始，相隔多久？","alt":"小组简报时间表：兰组 8:45；梅组 9:00；竹组 9:25。"},
  "553": {"mode":"required","asset":"q553.svg","stem":"从「看动物」开始到「喂羊」开始，相隔多久？","alt":"农场参观时间表：看动物 13:30；做记号 14:10；喂羊 14:25。"},
  "567": {"mode":"required","asset":"q567.svg","stem":"图中的彩带有多长？","alt":"直尺上，彩带从 2 cm 的刻度开始，另一端对齐 11 cm 的刻度。"},
  "568": {"mode":"required","asset":"q568.svg","stem":"图中的彩带有多长？","alt":"直尺上，彩带从 3 cm 的刻度开始，另一端对齐 14 cm 的刻度。"},
  "569": {"mode":"required","asset":"q569.svg","stem":"量杯里有多少毫升的水？","alt":"量杯的刻度相差 100 mL；水面与从零开始的第四条刻度齐平。"},
  "570": {"mode":"required","asset":"q570.svg","stem":"这个立体图形有几个平面？","alt":"图中是一个正方体，请想象它的正面、背面和其他平面。"},
  "571": {"mode":"required","asset":"q571.svg","stem":"这个立体图形有几个顶点？","alt":"图中是一个正方体。"},
  "572": {"mode":"required","asset":"q572.svg","stem":"把积木转一个方向以后，棱的总数会是多少？","alt":"图中是正方体。"},
  "573": {"mode":"required","asset":"q573.svg","stem":"这个立体图形有几个平面？","alt":"图中是一个长方体，请想象它的正面、背面和其他平面。"},
  "574": {"mode":"required","asset":"q574.svg","stem":"这个立体图形有几个顶点？","alt":"图中是一个长方体。"},
  "575": {"mode":"required","asset":"q575.svg","stem":"绿色的面是什么形状？","alt":"绿色面有四条直边和四个直角，两对相对的边分别一样长，相邻边不一样长。"},
  "576": {"mode":"required","asset":"q576.svg","stem":"这个立体图形有几个平面？","alt":"图中是一个三棱柱，请想象它的正面、背面和其他平面。"},
  "577": {"mode":"required","asset":"q577.svg","stem":"这个立体图形有几个顶点？","alt":"图中是一个三棱柱。"},
  "578": {"mode":"required","asset":"q578.svg","stem":"绿色的底面是什么形状？","alt":"绿色底面有三条直边和三个角。"},
  "579": {"mode":"required","asset":"q579.svg","stem":"这个正多边形叫什么？","alt":"图中是一个各边等长的图形，有 5 条直边。"},
  "580": {"mode":"required","asset":"q580.svg","stem":"这个正多边形叫什么？","alt":"图中是一个各边等长的图形，有 6 条直边。"},
  "581": {"mode":"required","asset":"q581.svg","stem":"这个正多边形叫什么？","alt":"图中是一个各边等长的图形，有 7 条直边。"},
  "582": {"mode":"required","asset":"q582.svg","stem":"这个正多边形叫什么？","alt":"图中是一个各边等长的图形，有 8 条直边。"},
  "583": {"mode":"required","asset":"q583.svg","stem":"这个图形一共有几条对称轴？","alt":"图中的正五边形画出一条竖直的对称轴。"},
  "584": {"mode":"required","asset":"q584.svg","stem":"这个图形一共有几条对称轴？","alt":"图中的正六边形画出一条竖直的对称轴。"},
  "585": {"mode":"required","asset":"q585.svg","stem":"这个图形一共有几条对称轴？","alt":"图中的正七边形画出一条竖直的对称轴。"},
  "586": {"mode":"required","asset":"q586.svg","stem":"这个图形一共有几条对称轴？","alt":"图中的正八边形画出一条竖直的对称轴。"},
  "587": {"mode":"required","asset":"q587.svg","stem":"按照图中的规律，问号处应放什么？","alt":"从左往右依次是五边形、六边形、五边形、六边形、五边形，最后一个位置留空。"},
  "588": {"mode":"required","asset":"q588.svg","stem":"按照图中的规律，问号处应放什么？","alt":"从左往右依次是七边形、七边形、八边形、七边形、七边形，最后一个位置留空。"},
  "589": {"mode":"required","asset":"q589.svg","stem":"按照图中的规律，问号处应放什么？","alt":"从左往右依次是八边形、六边形、七边形、八边形、六边形，最后一个位置留空。"},
  "590": {"mode":"required","asset":"q590.svg","stem":"按照图中的规律，问号处应放什么？","alt":"从左往右依次是五边形、八边形、八边形、五边形、八边形，最后一个位置留空。"},
  "591": {"mode":"required","asset":"q591.svg","stem":"球场位于哪个位置？","alt":"以左下角为起点，横轴向右、纵轴向上。图中各地点：球场（1，3）；水池（2，1）；花园（3，4）；凉亭（4，2）；书屋（5，3）；沙坑（6，1）。"},
  "592": {"mode":"required","asset":"q592.svg","stem":"从起点向右 2 格，再向上 1 格，会到哪里？","alt":"以左下角为起点，横轴向右、纵轴向上。图中各地点：球场（1，3）；水池（2，1）；花园（3，4）；凉亭（4，2）；书屋（5，3）；沙坑（6，1）。"},
  "593": {"mode":"required","asset":"q593.svg","stem":"花园位于哪个位置？","alt":"以左下角为起点，横轴向右、纵轴向上。图中各地点：球场（1，3）；水池（2，1）；花园（3，4）；凉亭（4，2）；书屋（5，3）；沙坑（6，1）。"},
  "594": {"mode":"required","asset":"q594.svg","stem":"从起点向右 4 格，再向上 2 格，会到哪里？","alt":"以左下角为起点，横轴向右、纵轴向上。图中各地点：球场（1，3）；水池（2，1）；花园（3，4）；凉亭（4，2）；书屋（5，3）；沙坑（6，1）。"},
  "595": {"mode":"required","asset":"q595.svg","stem":"书屋位于哪个位置？","alt":"以左下角为起点，横轴向右、纵轴向上。图中各地点：球场（1，3）；水池（2，1）；花园（3，4）；凉亭（4，2）；书屋（5，3）；沙坑（6，1）。"},
  "596": {"mode":"required","asset":"q596.svg","stem":"从起点向右 6 格，再向上 1 格，会到哪里？","alt":"以左下角为起点，横轴向右、纵轴向上。图中各地点：球场（1，3）；水池（2，1）；花园（3，4）；凉亭（4，2）；书屋（5，3）；沙坑（6，1）。"},
  "597": {"mode":"required","asset":"q597.svg","stem":"条形图中，面条对应的数量是多少？","alt":"午餐投票：面条 4 票；米饭 7 票；三明治 3 票。"},
  "598": {"mode":"required","asset":"q598.svg","stem":"条形图中，最多的一组比最少的一组多多少？","alt":"图书借阅：童话 5 本；科学 8 本；漫画 6 本。"},
  "599": {"mode":"required","asset":"q599.svg","stem":"条形图中，三组一共有多少？","alt":"材料收集：报纸 8 件；铁罐 4 件；纸盒 6 件。"},
  "600": {"mode":"required","asset":"q600.svg","stem":"条形图中，豆苗对应的数量是多少？","alt":"春季种植：豆苗 6 株；红花 9 株；黄花 5 株。"},
  "601": {"mode":"required","asset":"q601.svg","stem":"条形图中，最多的一组比最少的一组多多少？","alt":"班级活动：画画 7 人；跳绳 10 人；下棋 8 人。"},
  "602": {"mode":"required","asset":"q602.svg","stem":"条形图中，三组一共有多少？","alt":"读书记录：星期二 3 本；星期三 6 本；星期四 8 本。"},
  "603": {"mode":"required","asset":"q603.svg","stem":"条形图中，上午对应的数量是多少？","alt":"展览人数：上午 9 人；中午 6 人；下午 12 人。"},
  "604": {"mode":"required","asset":"q604.svg","stem":"条形图中，最多的一组比最少的一组多多少？","alt":"课堂用具：彩笔 8 件；尺子 4 件；胶棒 5 件。"},
  "605": {"mode":"required","asset":"q605.svg","stem":"图画统计图中，早班对应的数量是多少？","alt":"入场贴纸：早班 10 张；午班 20 张；晚班 15 张。"},
  "606": {"mode":"required","asset":"q606.svg","stem":"图画统计图中，最多的一组比最少的一组多多少？","alt":"旧书捐赠：甲组 8 本；乙组 12 本；丙组 4 本。"},
  "607": {"mode":"required","asset":"q607.svg","stem":"图画统计图中，三组一共有多少？","alt":"观鸟记录：星期一 3 只；星期二 5 只；星期三 4 只。"},
  "608": {"mode":"required","asset":"q608.svg","stem":"图画统计图中，苹果对应的数量是多少？","alt":"果园收成：苹果 60 个；柚子 20 个；橙子 40 个。"},
  "609": {"mode":"required","asset":"q609.svg","stem":"图画统计图中，最多的一组比最少的一组多多少？","alt":"运动积分：绿队 20 分；蓝队 15 分；红队 25 分。"},
  "610": {"mode":"required","asset":"q610.svg","stem":"图画统计图中，三组一共有多少？","alt":"美术工具：彩笔 15 枝；水笔 12 枝；画刷 18 枝。"},
  "611": {"mode":"required","asset":"q611.svg","stem":"哪一组所占的部分最大？","alt":"社团选择圆形图：音乐占 30%、美术占 25%、体育占 45%。"},
  "612": {"mode":"required","asset":"q612.svg","stem":"哪一组所占的部分最小？","alt":"假日活动圆形图：阅读占 40%、游戏占 35%、散步占 25%。"},
  "613": {"mode":"required","asset":"q613.svg","stem":"鸟占百分之多少？","alt":"饲养宠物圆形图：猫占 50%、鱼占 35%、鸟占 15%。"},
  "614": {"mode":"required","asset":"q614.svg","stem":"哪一组所占的部分最大？","alt":"水果选择圆形图：香蕉占 15%、芒果占 30%、葡萄占 55%。"},
  "615": {"mode":"required","asset":"q615.svg","stem":"哪一组所占的部分最小？","alt":"纸张颜色圆形图：红色占 20%、黄色占 30%、蓝色占 50%。"},
  "616": {"mode":"required","asset":"q616.svg","stem":"汽车占百分之多少？","alt":"前往学校圆形图：走路占 25%、巴士占 45%、汽车占 30%。"},
  "617": {"mode":"required","asset":"q617.svg","stem":"哪一组所占的部分最大？","alt":"乐器投票圆形图：手鼓占 15%、口琴占 25%、钢琴占 60%。"},
  "618": {"mode":"required","asset":"q618.svg","stem":"哪一组的两种记录不一致？","alt":"午餐投票。登记表：面条4、米饭7、三明治3；图案数：面条4、米饭6、三明治3。每个圆点代表 1 票。"},
  "619": {"mode":"required","asset":"q619.svg","stem":"哪一组的两种记录不一致？","alt":"图书借阅。登记表：童话5、科学8、漫画6；图案数：童话5、科学8、漫画5。每个圆点代表 1 本。"},
  "620": {"mode":"required","asset":"q620.svg","stem":"哪一组的两种记录不一致？","alt":"材料收集。登记表：报纸8、铁罐4、纸盒6；图案数：报纸7、铁罐4、纸盒6。每个圆点代表 1 件。"},
  "621": {"mode":"required","asset":"q621.svg","stem":"哪一组的两种记录不一致？","alt":"春季种植。登记表：豆苗6、红花9、黄花5；图案数：豆苗6、红花8、黄花5。每个圆点代表 1 株。"},
  "622": {"mode":"required","asset":"q622.svg","stem":"哪一组的两种记录不一致？","alt":"班级活动。登记表：画画7、跳绳10、下棋8；图案数：画画7、跳绳10、下棋7。每个圆点代表 1 人。"},
  "722": {"mode":"required","asset":"q722.svg","stem":"问号应该换成哪个数？","alt":"从左往右：22、23、空格、25、26。"},
  "723": {"mode":"required","asset":"q723.svg","stem":"问号应该换成哪个数？","alt":"从左往右：64、63、62、空格、60。"},
  "724": {"mode":"required","asset":"q724.svg","stem":"问号应该换成哪个数？","alt":"从左往右：10、20、空格、40、50。"},
  "725": {"mode":"required","asset":"q725.svg","stem":"问号应该换成哪个数？","alt":"从左往右：16、17、18、19、空格。"},
  "726": {"mode":"required","asset":"q726.svg","stem":"问号应该换成哪个数？","alt":"从左往右：80、空格、60、50、40。"},
  "727": {"mode":"required","asset":"q727.svg","stem":"图中积木表示哪个数？","alt":"左边有 3 条十格积木，右边有 4 块一格积木。"},
  "728": {"mode":"required","asset":"q728.svg","stem":"个位上应该写几？","alt":"左边有 2 条十格积木，右边有 7 块一格积木。"},
  "729": {"mode":"required","asset":"q729.svg","stem":"左边有多少个十？","alt":"左边有 5 条十格积木，右边有 2 块一格积木。"},
  "730": {"mode":"required","asset":"q730.svg","stem":"图中积木表示哪个数？","alt":"左边有 4 条十格积木，右边有 6 块一格积木。"},
  "731": {"mode":"required","asset":"q731.svg","stem":"图中积木表示哪个数？","alt":"左边有 6 条十格积木，右边有 3 块一格积木。"},
  "732": {"mode":"required","asset":"q732.svg","stem":"每个小方块表示一张邮票。哪一道算式能算出两盒一共有多少张邮票？","alt":"左盒 7 格，右盒 4 格。"},
  "733": {"mode":"required","asset":"q733.svg","stem":"每个方块代表一个饭团，打叉的已经吃掉。还剩多少个饭团？","alt":"13 格中有 5 格打叉。"},
  "734": {"mode":"required","asset":"q734.svg","stem":"每个方块表示一个花盆。小美比小林多多少个花盆？","alt":"小美 8 格，小林 5 格。"},
  "735": {"mode":"required","asset":"q735.svg","stem":"用方格表示可放彩珠的位置。实心格已经放了彩珠。还要放多少颗彩珠才装满？","alt":"14 个格子中 8 个已放满。"},
  "736": {"mode":"required","asset":"q736.svg","stem":"每个方块表示一个风车。小林还要增加多少个风车，才和小美一样多？","alt":"小美 9 格，小林 6 格。"},
  "737": {"mode":"required","asset":"q737.svg","stem":"从左边数，谁在第 3 位？","alt":"从左到右：梅、兰、竹、菊、荷。"},
  "738": {"mode":"required","asset":"q738.svg","stem":"从右边数，谁在第 2 位？","alt":"从左到右：猫、鸭、兔、羊、鱼。"},
  "739": {"mode":"required","asset":"q739.svg","stem":"从左边数，雨在第几位？","alt":"从左到右：风、雨、云、雪、雷。"},
  "740": {"mode":"required","asset":"q740.svg","stem":"从右边数，夏在第几位？","alt":"从左到右：春、夏、秋、冬。"},
  "741": {"mode":"required","asset":"q741.svg","stem":"从右边数，谁在第 4 位？","alt":"从左到右：A、B、C、D、E。"},
  "742": {"mode":"required","asset":"q742.svg","stem":"这些钱合起来是多少？","alt":"面额：RM5、RM1、RM1。"},
  "743": {"mode":"required","asset":"q743.svg","stem":"这些钱合起来是多少？","alt":"面额：50 仙、20 仙、10 仙。"},
  "744": {"mode":"required","asset":"q744.svg","stem":"这些钱合起来是多少？","alt":"面额：RM5、RM1、RM1、RM1。"},
  "745": {"mode":"required","asset":"q745.svg","stem":"这些钱合起来是多少？","alt":"面额：20 仙、20 仙、5 仙、5 仙。"},
  "746": {"mode":"required","asset":"q746.svg","stem":"这些钱合起来是多少？","alt":"面额：50 仙、10 仙、5 仙。"},
  "747": {"mode":"required","asset":"q747.svg","stem":"哪一张是 RM5 的纸币？","alt":"从左到右：RM1、RM5、RM10。"},
  "748": {"mode":"required","asset":"q748.svg","stem":"哪一枚硬币是 10 仙？","alt":"从左到右：50 仙、10 仙、5 仙。"},
  "749": {"mode":"required","asset":"q749.svg","stem":"一张 RM5 可以换几张 RM1？","alt":"从左到右：RM5。"},
  "750": {"mode":"required","asset":"q750.svg","stem":"50 仙可以换几枚 10 仙硬币？","alt":"从左到右：50 仙。"},
  "751": {"mode":"required","asset":"q751.svg","stem":"哪一张面额较大？","alt":"从左到右：RM1、RM5。"},
  "752": {"mode":"required","asset":"q752.svg","stem":"钟面表示几时？","alt":"长针指向 12。短针指向 7。"},
  "753": {"mode":"required","asset":"q753.svg","stem":"钟面表示几时？","alt":"长针指向 12。短针指向 9。"},
  "754": {"mode":"required","asset":"q754.svg","stem":"钟面表示几时？","alt":"长针指向 12。短针指向 4。"},
  "755": {"mode":"required","asset":"q755.svg","stem":"钟面表示几时？","alt":"长针指向 12。短针指向 11。"},
  "756": {"mode":"required","asset":"q756.svg","stem":"下午画画从什么时候开始？","alt":"长针指向 12。短针指向 2。 活动提示：午饭后画画。"},
  "757": {"mode":"required","asset":"q757.svg","stem":"绿色标出读书日。读书日之后 1 天是几号？","alt":"绿色标在 5 号。月历日期连续，每行从星期一排到星期日。"},
  "758": {"mode":"required","asset":"q758.svg","stem":"绿色标出美术课。美术课之前 1 天是几号？","alt":"绿色标在 7 号。月历日期连续，每行从星期一排到星期日。"},
  "759": {"mode":"required","asset":"q759.svg","stem":"绿色标出运动会。运动会之后 2 天是几号？","alt":"绿色标在 9 号。月历日期连续，每行从星期一排到星期日。"},
  "760": {"mode":"required","asset":"q760.svg","stem":"绿色标出故事会。故事会之后 1 天是几号？","alt":"绿色标在 4 号。月历日期连续，每行从星期一排到星期日。"},
  "761": {"mode":"required","asset":"q761.svg","stem":"绿色标出合唱练习。合唱练习之前 2 天是几号？","alt":"绿色标在 6 号。月历日期连续，每行从星期一排到星期日。"},
  "762": {"mode":"required","asset":"q762.svg","stem":"哪个图形是圆形？","alt":"A：三角形；B：圆形；C：正方形；D：长方形。"},
  "763": {"mode":"required","asset":"q763.svg","stem":"图形 A 是什么形状？","alt":"A：长方形；B：正方形；C：圆形；D：三角形。"},
  "764": {"mode":"required","asset":"q764.svg","stem":"图形 A 是什么形状？","alt":"A：正方形；B：三角形；C：长方形；D：圆形。"},
  "765": {"mode":"required","asset":"q765.svg","stem":"哪个图形是三角形？","alt":"A：圆形；B：长方形；C：三角形；D：正方形。"},
  "766": {"mode":"required","asset":"q766.svg","stem":"两个正方形拼在一起后，外框是什么形状？","alt":"两个同样大的正方形并排，右边和左边完整重合。"},
  "767": {"mode":"required","asset":"q767.svg","stem":"问号处应放哪个图形？","alt":"从左到右：三角形、三角形、圆形、三角形、三角形、圆形、三角形、空白。"},
  "768": {"mode":"required","asset":"q768.svg","stem":"问号处应放哪个图形？","alt":"从左到右：正方形、圆形、正方形、圆形、正方形、圆形、空白。"},
  "769": {"mode":"required","asset":"q769.svg","stem":"问号处应放哪个图形？","alt":"从左到右：圆形、三角形、正方形、圆形、三角形、正方形、圆形、三角形、空白。"},
  "770": {"mode":"required","asset":"q770.svg","stem":"问号处应放哪个图形？","alt":"从左到右：长方形、正方形、正方形、长方形、正方形、正方形、空白。"},
  "771": {"mode":"required","asset":"q771.svg","stem":"问号处应放哪个图形？","alt":"从左到右：三角形、圆形、圆形、正方形、三角形、圆形、圆形、空白。"},
  "772": {"mode":"required","asset":"q772.svg","stem":"哪一条最长？","alt":"A 占 5 格，B 占 8 格，C 占 7 格。"},
  "773": {"mode":"required","asset":"q773.svg","stem":"B 的长度是多少格？","alt":"A 占 7 格，B 占 3 格，C 占 5 格。"},
  "774": {"mode":"required","asset":"q774.svg","stem":"B 比 A 长几格？","alt":"A 占 4 格，B 占 9 格，C 占 6 格。"},
  "775": {"mode":"required","asset":"q775.svg","stem":"C 比 B 短几格？","alt":"A 占 3 格，B 占 8 格，C 占 6 格。"},
  "776": {"mode":"required","asset":"q776.svg","stem":"哪一条最短？","alt":"A 占 9 格，B 占 4 格，C 占 7 格。"},
  "777": {"mode":"required","asset":"q777.svg","stem":"把缎带左端对准 0。它长多少厘米？","alt":"缎带左端对准 0，右端对准 4 的刻度。"},
  "778": {"mode":"required","asset":"q778.svg","stem":"把小木条左端对准 0。它长多少厘米？","alt":"小木条左端对准 0，右端对准 7 的刻度。"},
  "779": {"mode":"required","asset":"q779.svg","stem":"把葱叶左端对准 0。它长多少厘米？","alt":"葱叶左端对准 0，右端对准 6 的刻度。"},
  "780": {"mode":"required","asset":"q780.svg","stem":"把蜡笔左端对准 0。它长多少厘米？","alt":"蜡笔左端对准 0，右端对准 8 的刻度。"},
  "781": {"mode":"required","asset":"q781.svg","stem":"直尺上相邻的两个整数刻度相隔多少厘米？","alt":"直尺的厘米刻度依次为 0、1、2、3、4、5、6、7、8、9，突出显示两相邻刻度 4 和 5。"},
  "782": {"mode":"required","asset":"q782.svg","stem":"哪根木条最长？","alt":"A 长 4 厘米；B 长 7 厘米；C 长 6 厘米。"},
  "783": {"mode":"required","asset":"q783.svg","stem":"哪根皮筋最短？","alt":"A 长 5 厘米；B 长 4 厘米；C 长 8 厘米。"},
  "784": {"mode":"required","asset":"q784.svg","stem":"哪两条丝带一样长？","alt":"A 长 5 厘米；B 长 5 厘米；C 长 8 厘米。"},
  "785": {"mode":"required","asset":"q785.svg","stem":"哪两条纸条一样长？","alt":"A 长 6 厘米；B 长 4 厘米；C 长 6 厘米。"},
  "786": {"mode":"required","asset":"q786.svg","stem":"要用尺正确量线绳的长度，线绳左端应该对准哪里？","alt":"线绳摆在尺子上方，当前没有从 0 刻度开始。"},
  "787": {"mode":"required","asset":"q787.svg","stem":"每个圆点代表 1 次记录。哪一项的记录最多？","alt":"柚子有 5 个圆点，香蕉有 3 个圆点，木瓜有 4 个圆点。"},
  "788": {"mode":"required","asset":"q788.svg","stem":"每个圆点代表 1 次记录。哪一项的记录最少？","alt":"足球有 4 个圆点，跳绳有 5 个圆点，跑步有 3 个圆点。"},
  "789": {"mode":"required","asset":"q789.svg","stem":"每个圆点代表 10 次记录。紫色有多少次记录？","alt":"蓝色有 3 个圆点，紫色有 2 个圆点，绿色有 5 个圆点。"},
  "790": {"mode":"required","asset":"q790.svg","stem":"每个圆点代表 10 次记录。麻雀有多少次记录？","alt":"青蛙有 3 个圆点，麻雀有 6 个圆点，蚂蚁有 2 个圆点。"},
  "791": {"mode":"required","asset":"q791.svg","stem":"每个圆点代表 1 次记录。要把鼓的记录从象形统计图抄到表格里，应该填几？","alt":"鼓有 5 个圆点，笛有 2 个圆点，铃有 4 个圆点。"},
  "792": {"mode":"required","asset":"q792.svg","stem":"哪一种书借出最多？","alt":"绘本：6，童话：4，漫画：7。"},
  "793": {"mode":"required","asset":"q793.svg","stem":"周三有多少人值日？","alt":"周一：3，周二：5，周三：2。"},
  "794": {"mode":"required","asset":"q794.svg","stem":"哪项活动有 8 人报名？","alt":"剪纸：6，绘画：8，唱歌：5。"},
  "795": {"mode":"required","asset":"q795.svg","stem":"把文具数量填进新表格，彩笔这一栏应该写几？","alt":"彩笔：7，铅笔：2，毛笔：3。"},
  "796": {"mode":"required","asset":"q796.svg","stem":"哪两种植物的棵数相同？","alt":"番茄：4，玉米：4，秋葵：7。"},
  "797": {"mode":"required","asset":"q797.svg","stem":"小英的前面有几位小朋友？","alt":"队首在左。小英排在第 5 位，她后面还有 2 位。"},
  "798": {"mode":"required","asset":"q798.svg","stem":"每捆有 10 张纸。三捆纸和图中的散纸合起来是多少张？","alt":"左边 3 捆，每捆 10 张；右边 5 张。"},
  "799": {"mode":"required","asset":"q799.svg","stem":"绿色是已占座位，白色是空位。哪一道算式可以算出空位的数量？","alt":"12 个座位中 8 个绿色，4 个白色。"},
  "800": {"mode":"required","asset":"q800.svg","stem":"上格是总数，下方两格是两部分。右下方的问号表示多少？","alt":"上方总数为 15，下方左格为 9，右格为空白。"},
  "801": {"mode":"required","asset":"q801.svg","stem":"从上、下两排各选一张。和是 14 的一组是哪两张卡？","alt":"上排有 5 和 8，下排有 7 和 6。"},
  "822": {"mode":"required","asset":"q822.svg","stem":"根据图中的记录，一共收到多少份？","alt":"环保日收集站在三个时段分别收到 327、248 和 160 份。"},
  "823": {"mode":"required","asset":"q823.svg","stem":"把这些百格板代表的数写成中文。","alt":"图中有 5 块百格板，每块代表 100。"},
  "824": {"mode":"required","asset":"q824.svg","stem":"根据图中的记录，一共收到多少份？","alt":"图书整理日在三个时段分别收到 184、395 和 220 份。"},
  "825": {"mode":"required","asset":"q825.svg","stem":"问号处应该写哪个数？","alt":"溪边标牌从左到右是 125、130、空格、140、145，相邻两项的差相同。"},
  "826": {"mode":"required","asset":"q826.svg","stem":"从小到大排列时，问号只能是哪个数？","alt":"从左到右排列编号：314、327、空格、329、346。"},
  "827": {"mode":"required","asset":"q827.svg","stem":"按图从 638 开始连着读四个数，应读哪一组？","alt":"图中的起点是 638。箭头指示向下数，每次减 2。"},
  "828": {"mode":"required","asset":"q828.svg","stem":"这个长方形队形里一共有多少个？","alt":"拼布扣子排成 6 行，每行 7 个。"},
  "829": {"mode":"required","asset":"q829.svg","stem":"这个长方形队形里一共有多少个？","alt":"育苗小盆排成 4 行，每行 8 个。"},
  "830": {"mode":"required","asset":"q830.svg","stem":"图中的育苗盘一共有几颗种子？","alt":"育苗盘排成七行，每行十格，每格一颗种子。"},
  "831": {"mode":"required","asset":"q831.svg","stem":"把图中的三个数从小到大排列，哪个数在中间？","alt":"风筝编号有 570、507 和 705。"},
  "832": {"mode":"required","asset":"q832.svg","stem":"把图中的三个数从小到大排列，哪个数在中间？","alt":"摊位号码有 816、861 和 618。"},
  "833": {"mode":"required","asset":"q833.svg","stem":"用甲作参考，对乙的珠子数量作哪项估计最合理？","alt":"甲、乙两个透明容器一样大，里面的珠子相同。甲约有 50 颗，乙装得明显比甲满得多。"},
  "834": {"mode":"required","asset":"q834.svg","stem":"以总格数作分母，白色部分是整条图形的几分之几？","alt":"手作书签有 4 个相等的格子，其中 2 个是绿色，其他是白色。"},
  "835": {"mode":"required","asset":"q835.svg","stem":"以总格数作分母，白色部分是整条图形的几分之几？","alt":"彩绘窗格有 8 个相等的格子，其中 3 个是绿色，其他是白色。"},
  "836": {"mode":"required","asset":"q836.svg","stem":"以总格数作分母，白色部分是整条图形的几分之几？","alt":"图书换领卡有 10 个相等的格子，其中 7 个是绿色，其他是白色。"},
  "837": {"mode":"required","asset":"q837.svg","stem":"以总格数作分母，白色部分是整条图形的几分之几？","alt":"长廊色砖有 5 个相等的格子，其中 3 个是绿色，其他是白色。"},
  "838": {"mode":"required","asset":"q838.svg","stem":"哪一个小数表示涂得较多的那一条？","alt":"操场接力进度条一样长，都分成 10 格。甲涂了 2 格，乙涂了 5 格。"},
  "839": {"mode":"required","asset":"q839.svg","stem":"哪一个小数表示涂得较多的那一条？","alt":"风车涂色进度条一样长，都分成 10 格。甲涂了 9 格，乙涂了 6 格。"},
  "840": {"mode":"required","asset":"q840.svg","stem":"哪一个小数表示涂得较多的那一条？","alt":"剪纸进度进度条一样长，都分成 10 格。甲涂了 1 格，乙涂了 8 格。"},
  "841": {"mode":"required","asset":"q841.svg","stem":"哪一个小数表示涂得较多的那一条？","alt":"陶砖铺设进度条一样长，都分成 10 格。甲涂了 7 格，乙涂了 5 格。"},
  "842": {"mode":"required","asset":"q842.svg","stem":"点 P 表示哪个小数？","alt":"从 0 到 1 被等分成十段，点 P 在 0 右边第 2 个刻度处。"},
  "843": {"mode":"required","asset":"q843.svg","stem":"点 P 表示哪个小数？","alt":"从 0 到 1 被等分成十段，点 P 在 0 右边第 5 个刻度处。"},
  "844": {"mode":"required","asset":"q844.svg","stem":"点 P 表示哪个小数？","alt":"从 0 到 1 被等分成十段，点 P 在 0 右边第 4 个刻度处。"},
  "845": {"mode":"required","asset":"q845.svg","stem":"点 P 表示哪个小数？","alt":"从 0 到 1 被等分成十段，点 P 在 0 右边第 8 个刻度处。"},
  "846": {"mode":"required","asset":"q846.svg","stem":"三种商品各买一件，一共要付多少钱？","alt":"曲奇义卖：芝麻饼 RM6，燕麦饼 RM11，椰丝饼 RM8。"},
  "847": {"mode":"required","asset":"q847.svg","stem":"三种商品各买一件，一共要付多少钱？","alt":"运动用品店：跳绳 RM12，软球 RM15，手环 RM7。"},
  "848": {"mode":"required","asset":"q848.svg","stem":"三种商品各买一件，一共要付多少钱？","alt":"园艺小摊：种子 RM8，花盆 RM9，手套 RM6。"},
  "849": {"mode":"required","asset":"q849.svg","stem":"三种商品各买一件，一共要付多少钱？","alt":"校园书亭：方格本 RM4，字帖 RM8，绘本 RM16。"},
  "850": {"mode":"required","asset":"q850.svg","stem":"收银员应该找回多少钱？","alt":"收银条显示付款 RM50，商品总价 RM37。"},
  "851": {"mode":"required","asset":"q851.svg","stem":"收银员应该找回多少钱？","alt":"收银条显示付款 RM20，商品总价 RM13。"},
  "852": {"mode":"required","asset":"q852.svg","stem":"收银员应该找回多少钱？","alt":"收银条显示付款 RM50，商品总价 RM28。"},
  "853": {"mode":"required","asset":"q853.svg","stem":"收银员应该找回多少钱？","alt":"收银条显示付款 RM100，商品总价 RM46。"},
  "854": {"mode":"required","asset":"q854.svg","stem":"图中的教学钞票合计多少钱？","alt":"钱袋里有 2 张 RM10、3 张 RM5、4 张 RM1。"},
  "855": {"mode":"required","asset":"q855.svg","stem":"图中的教学钞票合计多少钱？","alt":"钱袋里有 1 张 RM10、2 张 RM5、5 张 RM1。"},
  "856": {"mode":"required","asset":"q856.svg","stem":"图中的教学钞票合计多少钱？","alt":"钱袋里有 3 张 RM10、2 张 RM5、1 张 RM1。"},
  "857": {"mode":"required","asset":"q857.svg","stem":"图中是马来西亚哪一种面值的硬币？","alt":"教学硬币上写着 MALAYSIA 和 50 SEN。"},
  "858": {"mode":"required","asset":"q858.svg","stem":"哪一项依序写出开始和结束的时间？","alt":"开始时是 8 时 10 分，结束时是 8 时 35 分。两者都在同一时段。"},
  "859": {"mode":"required","asset":"q859.svg","stem":"哪一项依序写出开始和结束的时间？","alt":"开始时是 10 时 20 分，结束时是 10 时 40 分。两者都在同一时段。"},
  "860": {"mode":"required","asset":"q860.svg","stem":"哪一项依序写出开始和结束的时间？","alt":"开始时是 3 时 5 分，结束时是 3 时 35 分。两者都在同一时段。"},
  "861": {"mode":"required","asset":"q861.svg","stem":"哪一项依序写出开始和结束的时间？","alt":"开始时是 2 时 15 分，结束时是 2 时 50 分。两者都在同一时段。"},
  "862": {"mode":"required","asset":"q862.svg","stem":"活动开始的时间是什么？","alt":"开始钟面显示短针在 9 和 10 之间，长针对应 45 分。"},
  "863": {"mode":"required","asset":"q863.svg","stem":"活动开始的时间是什么？","alt":"开始钟面显示短针在 10 和 11 之间，长针对应 55 分。"},
  "864": {"mode":"required","asset":"q864.svg","stem":"活动开始的时间是什么？","alt":"开始钟面显示短针在 2 和 3 之间，长针对应 50 分。"},
  "865": {"mode":"required","asset":"q865.svg","stem":"活动开始的时间是什么？","alt":"开始钟面显示短针在 3 和 4 之间，长针对应 40 分。"},
  "866": {"mode":"required","asset":"q866.svg","stem":"「接力」在几点几分开始？","alt":"体育体验日安排：跳远在 8:15 开始，接力在 8:35 开始，投球在 9:10 开始。"},
  "867": {"mode":"required","asset":"q867.svg","stem":"「记录」在几点几分开始？","alt":"科学体验站安排：称量在 9:20 开始，观察在 9:40 开始，记录在 10:05 开始。"},
  "868": {"mode":"required","asset":"q868.svg","stem":"「采样」在几点几分开始？","alt":"户外创作会安排：采样在 10:10 开始，绘画在 10:30 开始，分享在 11:10 开始。"},
  "869": {"mode":"required","asset":"q869.svg","stem":"「倒水」在几点几分开始？","alt":"茶点准备日安排：分杯在 2:20 开始，倒水在 2:50 开始，收桌在 3:15 开始。"},
  "870": {"mode":"required","asset":"q870.svg","stem":"图中物品实际长多少厘米？","alt":"手工纸带的左端对齐 0 cm，右端对齐 11 cm。"},
  "871": {"mode":"required","asset":"q871.svg","stem":"图中物品实际长多少厘米？","alt":"小木片的左端对齐 0 cm，右端对齐 13 cm。"},
  "872": {"mode":"required","asset":"q872.svg","stem":"图中物品实际长多少厘米？","alt":"丝带样本的左端对齐 0 cm，右端对齐 12 cm。"},
  "873": {"mode":"required","asset":"q873.svg","stem":"图中物品实际长多少厘米？","alt":"纸板长条的左端对齐 0 cm，右端对齐 15 cm。"},
  "874": {"mode":"required","asset":"q874.svg","stem":"读一读右边量杯：倒完后，量杯里还有多少水？","alt":"倒水前量杯有 450 mL，倒完后剩 200 mL，相邻标出的数字刻度相差 100 mL。"},
  "875": {"mode":"required","asset":"q875.svg","stem":"读一读右边量杯：倒完后，量杯里还有多少水？","alt":"倒水前量杯有 300 mL，倒完后剩 100 mL，相邻标出的数字刻度相差 100 mL。"},
  "876": {"mode":"required","asset":"q876.svg","stem":"读一读右边量杯：倒完后，量杯里还有多少水？","alt":"倒水前量杯有 500 mL，倒完后剩 250 mL，相邻标出的数字刻度相差 100 mL。"},
  "877": {"mode":"required","asset":"q877.svg","stem":"读一读右边量杯：倒完后，量杯里还有多少水？","alt":"倒水前量杯有 400 mL，倒完后剩 150 mL，相邻标出的数字刻度相差 100 mL。"},
  "878": {"mode":"required","asset":"q878.svg","stem":"读取「菠萝」的秤。它有多重？","alt":"秤的读数：西瓜 4 kg；菠萝 2 kg。"},
  "879": {"mode":"required","asset":"q879.svg","stem":"读取「乙袋」的秤。它有多重？","alt":"秤的读数：甲袋 7 kg；乙袋 3 kg。"},
  "880": {"mode":"required","asset":"q880.svg","stem":"读取「乙箱」的秤。它有多重？","alt":"秤的读数：甲箱 9 kg；乙箱 5 kg。"},
  "881": {"mode":"required","asset":"q881.svg","stem":"不用算出确切读数，估计乙的总质量。","alt":"甲是一袋豆子，重 2 kg。乙是三袋同样重的豆子。"},
  "882": {"mode":"required","asset":"q882.svg","stem":"哪个图形有这样的特点：没有直边，也没有顶点？","alt":"剪纸拼图中：甲是三角形、乙是圆形、丙是长方形、丁是正方形。"},
  "883": {"mode":"required","asset":"q883.svg","stem":"哪个图形有这样的特点：三条直边和三个顶点？","alt":"班级美术展中：甲是正方形、乙是圆形、丙是三角形、丁是长方形。"},
  "884": {"mode":"required","asset":"q884.svg","stem":"哪个图形有这样的特点：四个直角，两条长边一样长、两条短边也一样长？","alt":"游园导览符号中：甲是长方形、乙是正方形、丙是圆形、丁是三角形。"},
  "885": {"mode":"required","asset":"q885.svg","stem":"哪个图形有这样的特点：四个直角，两条长边一样长、两条短边也一样长？","alt":"积木印花中：甲是圆形、乙是三角形、丙是正方形、丁是长方形。"},
  "886": {"mode":"required","asset":"q886.svg","stem":"把橙色面印在纸上，会印出哪个平面图形？","alt":"图中是圆柱体，用橙色标出它的一个平面。"},
  "887": {"mode":"required","asset":"q887.svg","stem":"把橙色面印在纸上，会印出哪个平面图形？","alt":"图中是正方形底的棱锥，用橙色标出它的一个平面。"},
  "888": {"mode":"required","asset":"q888.svg","stem":"用这个正方体描出一个正方形，应该怎样做？","alt":"图中是一个正方体，橙色标出它上方的一个正方形面。旁边是一张纸。"},
  "889": {"mode":"required","asset":"q889.svg","stem":"标星这一面是什么形状？","alt":"中间一排四个正方形。第一个正上方与第二个正下方各接一个。图中标星的是最上方的正方形。"},
  "890": {"mode":"required","asset":"q890.svg","stem":"折好后，立体图形共有几个面？","alt":"中间一排四个正方形。第三个正上方与正下方各接一个。标星的是最下方的正方形。"},
  "891": {"mode":"required","asset":"q891.svg","stem":"沿着边折好纸样，会形成哪种立体图形？","alt":"竖列四个正方形，第二个左右各接一个。标星的正方形在竖列顶端。"},
  "892": {"mode":"required","asset":"q892.svg","stem":"铁罐比纸筒多几件？","alt":"环保站分类的条形统计图：水瓶 6 件，铁罐 12 件，纸筒 8 件。"},
  "893": {"mode":"required","asset":"q893.svg","stem":"豆苗比小花多几盆？","alt":"庭园种植记录的条形统计图：香草 8 盆，豆苗 14 盆，小花 6 盆。"},
  "894": {"mode":"required","asset":"q894.svg","stem":"小船比风筝多几张？","alt":"生日贺卡图案的条形统计图：小树 8 张，小船 10 张，风筝 6 张。"},
  "895": {"mode":"required","asset":"q895.svg","stem":"小鱼比小鸟多几张？","alt":"动物角贴纸的条形统计图：兔子 6 张，小鱼 14 张，小鸟 10 张。"},
  "896": {"mode":"required","asset":"q896.svg","stem":"把三个类别的数量合起来，一共有多少项？","alt":"手作坊人数的条形统计图：串珠 3 项，捏陶 6 项，折纸 4 项。"},
  "897": {"mode":"required","asset":"q897.svg","stem":"把三个类别的数量合起来，一共有多少项？","alt":"晨读借书记录的条形统计图：故事 5 项，科学 4 项，图画 6 项。"},
  "898": {"mode":"required","asset":"q898.svg","stem":"把三个类别的数量合起来，一共有多少项？","alt":"果汁口味调查的条形统计图：橙汁 2 项，西瓜汁 7 项，葡萄汁 4 项。"},
  "899": {"mode":"required","asset":"q899.svg","stem":"按数量从多到少排，第二项是哪一组？","alt":"周末借用展板的条形统计图：图工组 7 项，语言组 5 项，科学组 9 项。"},
  "900": {"mode":"required","asset":"q900.svg","stem":"按数量从多到少排，第二项是哪一组？","alt":"旧衣回收的条形统计图：一班 9 项，二班 7 项，三班 10 项。"},
  "901": {"mode":"required","asset":"q901.svg","stem":"按数量从多到少排，第二项是哪一组？","alt":"公园活动计数的条形统计图：滑梯区 8 项，球场区 9 项，骑车区 6 项。"},
  "922": {"mode":"required","asset":"q922.svg","stem":"十位上的数字代表多少？","alt":"环保站记录牌：千位是 6，百位是 0，十位是 7，个位是 3。"},
  "923": {"mode":"required","asset":"q923.svg","stem":"百位上的数字代表多少？","alt":"观鸟区编号：千位是 4，百位是 8，十位是 0，个位是 6。"},
  "924": {"mode":"required","asset":"q924.svg","stem":"按这个顺序，每次怎样数？","alt":"试车的里程牌按先后写着 9,600、9,500、9,400、9,300。"},
  "925": {"mode":"required","asset":"q925.svg","stem":"箭头指向哪个整数？","alt":"里程牌数轴上，从左到右五个等距刻度依次为3,500、3,550、？、3,650、3,700，箭头指向问号。"},
  "926": {"mode":"required","asset":"q926.svg","stem":"从原点往右几格，再往上几格可以到书屋？","alt":"以左下角为原点。书屋在右 2 格、上 3 格处；车站在右 1 格、上 1 格处；花圃在右 4 格、上 2 格处。"},
  "927": {"mode":"required","asset":"q927.svg","stem":"箭头指向哪个整数？","alt":"游园人数数轴上，从左到右五个等距刻度依次为6,920、？、6,940、6,950、6,960，箭头指向问号。"},
  "928": {"mode":"required","asset":"q928.svg","stem":"用这四张卡排出的最小四位数是什么？","alt":"转盘数字卡上有四个数字：0、6、2、9。每张卡必须用一次。"},
  "929": {"mode":"required","asset":"q929.svg","stem":"用这四张卡排出的最大四位数是什么？","alt":"邮票数字卡上有四个数字：6、1、4、8。每张卡必须用一次。"},
  "930": {"mode":"required","asset":"q930.svg","stem":"三个区中，最少的数量是多少？","alt":"甲区：6,028；乙区：6,280；丙区：6,082。"},
  "931": {"mode":"required","asset":"q931.svg","stem":"三个区中，最多的数量是多少？","alt":"甲区：9,059；乙区：9,509；丙区：9,590。"},
  "932": {"mode":"required","asset":"q932.svg","stem":"一共有多少个挂钩？","alt":"挂钩排成 4 行，每行 7 个。"},
  "933": {"mode":"required","asset":"q933.svg","stem":"一共有多少株幼苗？","alt":"幼苗排成 5 行，每行 8 株。"},
  "934": {"mode":"required","asset":"q934.svg","stem":"一共有多少面三角旗？","alt":"三角旗排成 3 行，每行 9 面。"},
  "935": {"mode":"required","asset":"q935.svg","stem":"还剩多少份校报？","alt":"原有 345 份校报；甲班领走 128 份校报；乙班领走 76 份校报。"},
  "936": {"mode":"required","asset":"q936.svg","stem":"现在共有多少块路标？","alt":"原有 249 块路标；先增加 173 块路标；再增加 96 块路标。"},
  "937": {"mode":"required","asset":"q937.svg","stem":"现在共有多少本书？","alt":"原有 412 本书；先增加 96 本书；再增加 125 本书。"},
  "938": {"mode":"required","asset":"q938.svg","stem":"每队分得多少枚徽章？","alt":"有 144 枚徽章，平均分给 8 个小队。"},
  "939": {"mode":"required","asset":"q939.svg","stem":"共需要多少个盒子？","alt":"有 162 本书，每盒装 9 本书，全部装完。"},
  "940": {"mode":"required","asset":"q940.svg","stem":"第一辆载的果子是第二辆的多少倍？","alt":"第一辆货车载 18 筐果子，第二辆载 6 筐。"},
  "941": {"mode":"required","asset":"q941.svg","stem":"共需要多少个盒子？","alt":"有 175 张票，每盒装 7 张票，全部装完。"},
  "942": {"mode":"required","asset":"q942.svg","stem":"上面的 4/8 和下面哪个分数相等？","alt":"两条同样长的条带。上条等分为 8 格，涂绿 4 格；下条等分为 2 格，涂绿 1 格。"},
  "943": {"mode":"required","asset":"q943.svg","stem":"把图中的绿色部分写成最简分数。","alt":"长条分成 10 个一样大的格子，6 格是绿色。"},
  "944": {"mode":"required","asset":"q944.svg","stem":"两条的绿色合起来，用带分数表示是多少？","alt":"两个等大的长条，各分成 5 格。第一条 5 格都是绿色，第二条有 2 格绿色。"},
  "945": {"mode":"required","asset":"q945.svg","stem":"用小数表示图中的绿色部分。","alt":"百格板中有 46 个绿色方格，其余没有涂色。"},
  "946": {"mode":"required","asset":"q946.svg","stem":"37% 应该怎样读？","alt":"值日进度牌写着已完成 37%。"},
  "947": {"mode":"required","asset":"q947.svg","stem":"空白格占百分之几？","alt":"方格图共有 100 个大小相同的方格，其中 64 格是蓝色的，其余空白。"},
  "948": {"mode":"required","asset":"q948.svg","stem":"蓝色格占百分之几？","alt":"方格图共有 100 个大小相同的方格，其中 82 格是蓝色的，其余空白。"},
  "949": {"mode":"required","asset":"q949.svg","stem":"哪个容量较大？","alt":"果汁甲瓶标示 0.62 L，乙瓶标示 0.26 L。"},
  "950": {"mode":"required","asset":"q950.svg","stem":"将两份用量相加，是多少？","alt":"甲盒彩纸用去 0.28，乙盒同样多的彩纸用去 0.37。"},
  "951": {"mode":"required","asset":"q951.svg","stem":"甲号瓶比乙号瓶多多少升？","alt":"甲号瓶里有 0.84 L，乙号瓶里有 0.27 L。"},
  "952": {"mode":"required","asset":"q952.svg","stem":"每样买一件，一共要付多少钱？","alt":"放大镜：RM18.50；观察本：RM7.60。"},
  "953": {"mode":"required","asset":"q953.svg","stem":"他现在有多少钱？","alt":"阿盛带了 RM30.00。买一个布袋花 RM13.90，朋友后来再给他 RM8.50。"},
  "954": {"mode":"required","asset":"q954.svg","stem":"跳绳比羽毛球贵多少钱？","alt":"跳绳：RM12.30；羽毛球：RM5.50。"},
  "955": {"mode":"required","asset":"q955.svg","stem":"小杯比托盘贵多少钱？","alt":"小杯：RM14.60；托盘：RM9.20。"},
  "956": {"mode":"required","asset":"q956.svg","stem":"只买这一件，应找回多少钱？","alt":"果汁一杯：RM6.80；付给店员：RM10.00。"},
  "957": {"mode":"required","asset":"q957.svg","stem":"只买这一件，应找回多少钱？","alt":"种植手套：RM16.90；付给店员：RM20.00。"},
  "958": {"mode":"required","asset":"q958.svg","stem":"一共要付多少钱？","alt":"每包粘土 RM4.50，买 4 包。"},
  "959": {"mode":"required","asset":"q959.svg","stem":"每盒图钉多少钱？","alt":"5 盒图钉总价是 RM28.70，每盒价格相同。"},
  "960": {"mode":"required","asset":"q960.svg","stem":"哪一个是泰国的货币单位？","alt":"旅行柜台的一张价签写着“泰国：฿50”，另一张写着“新加坡：S$5”。"},
  "961": {"mode":"required","asset":"q961.svg","stem":"这些纸钞和硬币一共有多少钱？","alt":"纸钞面值依次为RM10、RM10、RM1；硬币面值依次为50 仙、50 仙、5 仙。"},
  "962": {"mode":"required","asset":"q962.svg","stem":"钟面显示几点几分？","alt":"钟面上的长针指着数字 4，短针在 9 和 10 之间。"},
  "963": {"mode":"required","asset":"q963.svg","stem":"钟面显示几点几分？","alt":"钟面上的长针指着数字 9，短针在 2 和 3 之间。"},
  "964": {"mode":"required","asset":"q964.svg","stem":"钟面显示几点几分？","alt":"钟面上的长针指着数字 7，短针在 11 和 12 之间。"},
  "965": {"mode":"required","asset":"q965.svg","stem":"钟面显示几点几分？","alt":"钟面上的长针指着数字 2，短针在 6 和 7 之间。"},
  "966": {"mode":"required","asset":"q966.svg","stem":"这段活动持续多少分钟？","alt":"开始时间是 09:45，结束时间是 10:20。"},
  "967": {"mode":"required","asset":"q967.svg","stem":"这部电影长多少分钟？","alt":"告示牌上写着电影片长 1 小时 15 分钟。"},
  "968": {"mode":"required","asset":"q968.svg","stem":"三个回合一共用多久？","alt":"接力活动共有 3 个回合，每回合用 15 分钟。"},
  "969": {"mode":"required","asset":"q969.svg","stem":"火车什么时候抵达？","alt":"开始时间是 08:38，经过 47 分钟结束。"},
  "970": {"mode":"required","asset":"q970.svg","stem":"活动什么时候结束？","alt":"开始时间是 15:50，经过 35 分钟结束。"},
  "971": {"mode":"required","asset":"q971.svg","stem":"第一批游客什么时候到？","alt":"开放时间是 09:15，第一批游客提早 26 分钟到。"},
  "972": {"mode":"required","asset":"q972.svg","stem":"用总长减掉空出的部分，红色带子有多长？","alt":"整段量到 9 cm；前面 2 cm 是空出来的，剩下的画成红线。"},
  "973": {"mode":"required","asset":"q973.svg","stem":"用总长减掉空出的部分，红色铅笔芯有多长？","alt":"整段量到 7 cm；前面 1 cm 是空出来的，剩下的画成红线。"},
  "974": {"mode":"required","asset":"q974.svg","stem":"两袋加起来有多重？","alt":"甲袋质量是 2 kg 500 g，乙袋是 1 kg 350 g。"},
  "975": {"mode":"required","asset":"q975.svg","stem":"再倒入 200 mL，此时共有多少毫升？","alt":"量杯每格 200 mL，原液面在 600 mL。"},
  "976": {"mode":"required","asset":"q976.svg","stem":"再倒入 100 mL，此时共有多少毫升？","alt":"量杯每格 100 mL，原液面在 400 mL。"},
  "977": {"mode":"required","asset":"q977.svg","stem":"再倒入 250 mL，此时共有多少毫升？","alt":"量杯每格 250 mL，原液面在 750 mL。"},
  "978": {"mode":"required","asset":"q978.svg","stem":"三袋豆子一共重多少克？","alt":"每袋豆子重 450 g，有三袋一样重。"},
  "979": {"mode":"required","asset":"q979.svg","stem":"用厘米表示，共是多少？","alt":"木条的记录是 3 米又 45 厘米。"},
  "980": {"mode":"required","asset":"q980.svg","stem":"用毫升表示，共是多少？","alt":"饮用水的记录是 4 升又 650 毫升。"},
  "981": {"mode":"required","asset":"q981.svg","stem":"用克表示，共是多少？","alt":"包裹的记录是 1 千克又 625 克。"},
  "982": {"mode":"required","asset":"q982.svg","stem":"从入口走到宝箱，往右和往上各走几格？","alt":"以左下角为原点。入口在右 1 格、上 1 格处；宝箱在右 4 格、上 3 格处；秋千在右 2 格、上 2 格处。"},
  "983": {"mode":"required","asset":"q983.svg","stem":"从原点向右走 3 格，再向上走 2 格，会到哪里？","alt":"以左下角为原点。球场在右 3 格、上 2 格处；水池在右 2 格、上 3 格处；长凳在右 4 格、上 3 格处；树在右 1 格、上 1 格处。"},
  "984": {"mode":"required","asset":"q984.svg","stem":"陶器在原点右边和上方各几格？","alt":"以左下角为原点。雕塑在右 1 格、上 4 格处；陶器在右 2 格、上 2 格处；地球仪在右 4 格、上 1 格处。"},
  "985": {"mode":"required","asset":"q985.svg","stem":"图中是什么正多边形？","alt":"这个平面图形有 7 条边，边都一样长，角也一样大。"},
  "986": {"mode":"required","asset":"q986.svg","stem":"按同样的规律，最后一个位置应放什么图形？","alt":"装饰板从左到右，依次是正六边形、正五边形、正六边形、正五边形，最后一个位置留空。"},
  "987": {"mode":"required","asset":"q987.svg","stem":"图中是什么正多边形？","alt":"这个平面图形有 5 条边，边都一样长，角也一样大。"},
  "988": {"mode":"required","asset":"q988.svg","stem":"图中的虚线是什么？","alt":"一张长方形纸，虚线竖着穿过正中央，沿虚线折起后两半可以完全重合。"},
  "989": {"mode":"required","asset":"q989.svg","stem":"从帐篷出发去水龙头，不改变上下位置，要往哪边走几格？","alt":"以左下角为原点。帐篷在右 4 格、上 3 格处；水龙头在右 2 格、上 3 格处；消防站在右 1 格、上 1 格处。"},
  "990": {"mode":"required","asset":"q990.svg","stem":"绿色的面是什么平面图形？","alt":"图中是一只长方体木箱，正面用绿色标出；这个面有四个直角，长边和短边不一样长。"},
  "991": {"mode":"required","asset":"q991.svg","stem":"哪个说法正确？","alt":"甲是一个长方体，乙是一个圆柱体。"},
  "992": {"mode":"required","asset":"q992.svg","stem":"哪一种动物留下的脚印最多？","alt":"圆形统计图：A 表示松鼠，占整圆的 1/4；B 表示山鸟，占整圆的 1/2；C 表示青蛙，占整圆的 1/4。"},
  "993": {"mode":"required","asset":"q993.svg","stem":"乙班和丙班合在一起，和哪一个班一样多？","alt":"圆形统计图：A 表示甲班，占整圆的 1/2；B 表示乙班，占整圆的 1/4；C 表示丙班，占整圆的 1/4。"},
  "994": {"mode":"required","asset":"q994.svg","stem":"哪一天的扇形占整图最小的部分？","alt":"圆形统计图：A 表示周五，占整圆的 1/6；B 表示周六，占整圆的 1/2；C 表示周日，占整圆的 1/3。"},
  "995": {"mode":"required","asset":"q995.svg","stem":"哪一种菜苗占全部移植数量的一半？","alt":"圆形统计图：A 表示香菜，占整圆的 1/4；B 表示豆苗，占整圆的 1/2；C 表示葱苗，占整圆的 1/4。"},
  "996": {"mode":"required","asset":"q996.svg","stem":"哪两个图案的票数相同？","alt":"圆形统计图：A 表示桥梁，占整圆的 1/4；B 表示灯笼，占整圆的 1/4；C 表示风车，占整圆的 1/2。"},
  "997": {"mode":"required","asset":"q997.svg","stem":"圆形统计图中最大的扇形，与条形统计图中的哪个组别相对应？","alt":"两图使用同一组数据。A 甲区有 6，在圆形统计图中也用同一字母标出；B 乙区有 18，在圆形统计图中也用同一字母标出；C 丙区有 12，在圆形统计图中也用同一字母标出。"},
  "998": {"mode":"required","asset":"q998.svg","stem":"圆形统计图中最小的扇形，与条形统计图中的哪个组别相对应？","alt":"两图使用同一组数据。A 上午有 8，在圆形统计图中也用同一字母标出；B 中午有 12，在圆形统计图中也用同一字母标出；C 下午有 20，在圆形统计图中也用同一字母标出。"},
  "999": {"mode":"required","asset":"q999.svg","stem":"圆形统计图中最大的扇形，与条形统计图中的哪个组别相对应？","alt":"两图使用同一组数据。A 蓝组有 8，在圆形统计图中也用同一字母标出；B 绿组有 6，在圆形统计图中也用同一字母标出；C 橙组有 12，在圆形统计图中也用同一字母标出。"},
  "1000": {"mode":"required","asset":"q1000.svg","stem":"把相同的记录归到一类，哪一类的票数最多？","alt":"每个记录代表一票：漫画、自然、故事、漫画、自然、故事、漫画、自然、故事、漫画、自然、故事、漫画、故事、漫画、故事、故事。"},
  "1001": {"mode":"required","asset":"q1001.svg","stem":"把相同的记录归到一类，哪一类的票数最多？","alt":"每个记录代表一票：书签、零钱袋、贴纸、书签、零钱袋、贴纸、书签、零钱袋、贴纸、书签、零钱袋、贴纸、零钱袋、贴纸、零钱袋、零钱袋。"},
  "2": {"mode":"required","asset":"y1-kp2027-q2.svg","stem":"把两盒纽扣合在一起，哪一道算式正确？","alt":"盒甲有 3 枚纽扣，盒乙有 5 枚纽扣。现在要把两盒合在一起。"},
  "3": {"mode":"required","asset":"y1-kp2027-q3.svg","stem":"打叉的饼干已取走。哪一道算式表示剩下的饼干？","alt":"盘里原有 7 块饼干，从左到右最后 3 块被打叉，表示取走。"},
  "59": {"mode":"required","asset":"y1-kp2027-q59.svg","stem":"要知道钟面是几时正，应该看哪一根针指着 3？","alt":"绿色长针指向 12，红色短针指向 3。"},
  "89": {"mode":"required","asset":"y1-kp2027-q89.svg","stem":"哪张卡片上的图形有四条一样长的直边？","alt":"甲是一个较宽的长方形，乙是三角形，丙是正方形，丁是圆形。"},
  "90": {"mode":"required","asset":"y1-kp2027-q90.svg","stem":"这辆小火车的三个轮子用了什么形状？","alt":"小火车有三角形车头、长方形车身、正方形驾驶室，下面三个轮子的边都是弯的，没有直边或角。"},
  "155": {"mode":"required","asset":"y1-kp2027-q155.svg","stem":"红彩带长多少厘米？","alt":"直尺显示厘米；彩带左端对准 2 厘米，右端对准 8 厘米。"},
  "202": {"mode":"required","asset":"y1-kp2027-q202.svg","stem":"每块积木一样高。甲塔再加几块，就和乙塔一样高？","alt":"积木都一样高，两座塔从同一条底线向上搭。左边甲塔有 3 块，右边乙塔有 6 块。"},
});
const MATH_QUIZ_VISUAL_PATH = "assets/math-quiz/";

// Shorter Year 1 display copy; the canonical question bank and answer keys stay intact.
const MATH_QUIZ_YEAR_ONE_DISPLAY = Object.freeze({
  "1": {"scenario":"小华有 17 颗弹珠，朋友又给他 11 颗。","stem":"现在一共有多少颗？"},
  "4": {"scenario":"盒里有 9 支彩笔，老师送出 4 支。","stem":"哪道算式能算出剩下几支？"},
  "15": {"scenario":"","stem":"44 的十位数字是几？"},
  "20": {"scenario":"","stem":"4 □ 2 = 6。□ 里填什么符号？"},
  "36": {"scenario":"小华有两枚 20 仙，小安有四枚 10 仙。","stem":"比一比，哪一句对？"},
  "37": {"scenario":"","stem":"一枚 20 仙可以换成哪三枚硬币？"},
  "56": {"scenario":"","stem":"一个星期有几天？"},
  "65": {"scenario":"风筝日：上午 9 时画风筝，10 时放风筝，11 时收材料。","stem":"画完风筝后做什么？","visual":{"mode":"required","asset":"y1-guide-q65.svg","alt":"上午 9 时画风筝，10 时放风筝，11 时收材料。"}},
  "121": {"scenario":"","stem":"95、94、93，接着倒数是几？"},
  "122": {"scenario":"","stem":"27 − 14 = ?"},
  "123": {"scenario":"","stem":"从小到大数，60 后面是几？"},
  "141": {"scenario":"练习本 RM7，图画本 RM9。","stem":"哪样比较便宜？"},
  "148": {"scenario":"早上做操，中午吃饭，晚上读故事。","stem":"哪项活动最晚？"},
  "154": {"scenario":"用相同的回形针量书签：蓝 4 枚，红 7 枚，绿 4 枚。","stem":"哪两枚书签一样长？","visual":{"mode":"required","asset":"y1-guide-q154.svg","alt":"用相同的回形针量书签：蓝色 4 枚、红色 7 枚、绿色 4 枚。"}},
  "218": {"scenario":"","stem":"“十八”用数字怎么写？"},
  "219": {"scenario":"","stem":"64、46、60，哪个数最大？"},
  "222": {"scenario":"","stem":"24、51、38，哪一组是从大到小排的？"},
  "226": {"scenario":"","stem":"哪两个一位数合起来是 10？"},
  "227": {"scenario":"","stem":"18 + 9 = ?"},
  "229": {"scenario":"","stem":"30 − 8 = ?"},
  "238": {"scenario":"弟弟没有铅笔了，也想买玩具车。钱只够买一样。","stem":"该先买什么？"},
  "241": {"scenario":"","stem":"哪种图形没有角？"},
  "252": {"scenario":"","stem":"十月的下一个月是几月？"},
  "255": {"scenario":"用相同的积木量桌边的长度。","stem":"用积木量桌边，哪种排法正确？","visual":{"mode":"required","asset":"y1-guide-q255.svg","alt":"同样大小的积木：A 每块之间留空；B 有积木叠起来；C 从桌边中间开始排；D 从一端开始连着排到另一端。","labels":["A","B","C","D"]}},
  "267": {"scenario":"","stem":"怎样找出全班最喜欢的水果？"},
  "327": {"scenario":"太阳快下山了，家人准备吃晚饭。","stem":"这通常是什么时候？"},
  "328": {"scenario":"","stem":"星期六的下一天是星期几？"},
  "342": {"scenario":"","stem":"用什么工具量卡片有几厘米宽？"},
  "343": {"scenario":"用相同的方块量画笔的长度。","stem":"用方块量画笔，哪种排法正确？","visual":{"mode":"required","asset":"y1-guide-q343.svg","alt":"同样大小的方块：A 把几块叠起来；B 每块之间留空；C 从画笔一端连着排到另一端；D 只在一端放一块。","labels":["A","B","C","D"]}},
  "344": {"scenario":"甲纸条长 9 cm，乙长 4 cm。","stem":"甲比乙长几厘米？"},
  "345": {"scenario":"","stem":"5 cm、2 cm、8 cm，从短到长排，哪个在中间？"},
  "360": {"scenario":"","stem":"哪种图形有三条直边？"},
  "361": {"scenario":"","stem":"哪种图形的边是弯的，没有角？"},
  "362": {"scenario":"","stem":"哪种图形有四个角，四条边一样长？"},
  "378": {"scenario":"","stem":"怎样知道全班同学是怎么来上学的？"},
  "380": {"scenario":"每人投一票。小美把同一人的票记了两次。","stem":"该怎么改？"},
  "665": {"scenario":"小宇用 16 块积木搭桥，再用 7 块做桥墩。","stem":"一共用了多少块？"},
  "667": {"scenario":"","stem":"5 + 14 = ?"},
  "668": {"scenario":"","stem":"23 + 6 = ?"},
  "669": {"scenario":"","stem":"17 + 8 = ?"},
  "670": {"scenario":"","stem":"3 + 26 = ?"},
  "671": {"scenario":"","stem":"19 + 11 = ?"},
  "677": {"scenario":"","stem":"22 − 7 = ?"},
  "678": {"scenario":"","stem":"24 − 8 = ?"},
  "679": {"scenario":"","stem":"29 − 5 = ?"},
  "680": {"scenario":"","stem":"16 − 7 = ?"},
  "681": {"scenario":"","stem":"19 − 0 = ?"},
  "735": {"stem":"空格还要放几颗彩珠？"},
  "791": {"stem":"每个圆点算 1 次。鼓的次数一栏填几？"},
  "799": {"stem":"哪道算式能算出空位数？"},
  "802": {"scenario":"","stem":"16 + 13 = ?"},
  "803": {"scenario":"把 28 拆成 20 和 8。","stem":"28 − 9 = ?"},
  "805": {"scenario":"左边有 14 本书，右边有 11 本。","stem":"一共多少本？"},
  "807": {"scenario":"","stem":"从 46 往回数两步，停在几？"},
  "809": {"scenario":"","stem":"RM1 和 RM5，哪张纸币面额较大？"},
  "810": {"scenario":"","stem":"一枚 20 仙和一枚 10 仙，一共多少仙？"},
  "814": {"scenario":"","stem":"哪种图形由三条直边围成？"},
  "815": {"scenario":"","stem":"圆形有几个角？"},
  "816": {"scenario":"","stem":"正方形有几条一样长的边？"},
  "817": {"scenario":"甲绳长 9 厘米，乙绳长 6 厘米。","stem":"哪根较短？"},
  "818": {"scenario":"用同样的积木量纸带：甲长 11 块，乙长 8 块。","stem":"哪条较长？"},
  "819": {"scenario":"跳房子 5 票，捉迷藏 8 票，踢毽子 6 票。","stem":"哪种游戏的票数最多？","visual":{"mode":"required","asset":"y1-guide-q819.svg","alt":"游戏票数：跳房子 5 票、捉迷藏 8 票、踢毽子 6 票。"}},
  "820": {"scenario":"橙子卖出 8 个，西瓜 2 个，芒果 6 个。","stem":"哪种水果卖出 6 个？","visual":{"mode":"required","asset":"y1-guide-q820.svg","alt":"水果卖出数量：橙子 8 个、西瓜 2 个、芒果 6 个。"}},
});

// Year 2 reading and visual support; canonical questions and answer keys stay intact.
const MATH_QUIZ_YEAR_TWO_DISPLAY = Object.freeze({
  "5": {"scenario":"周六借出 452 本书，周日借出 379 本。","stem":"两天共借出多少本？"},
  "6": {"scenario":"周六借出 421 本书，周日借出 242 本。","stem":"两天共借出多少本？"},
  "7": {"scenario":"农场有 674 只鸡，卖了 242 只。","stem":"还剩多少只鸡？"},
  "16": {"scenario":"","stem":"932 的百位数字是几？"},
  "17": {"scenario":"","stem":"755 和 800，哪项比较正确？"},
  "38": {"scenario":"铅笔 RM5.10，笔记本 RM2.10。","stem":"两样一共多少钱？"},
  "39": {"scenario":"铅笔 RM6.55，笔记本 RM4.55。","stem":"两样一共多少钱？"},
  "43": {"scenario":"","stem":"RM6 等于多少仙？"},
  "44": {"scenario":"","stem":"RM4 等于多少仙？"},
  "45": {"scenario":"","stem":"400 仙等于多少令吉？"},
  "46": {"scenario":"","stem":"300 仙等于多少令吉？"},
  "47": {"scenario":"面包 RM2.51，牛奶 RM4.67。","stem":"哪一句对？"},
  "57": {"scenario":"","stem":"一年有几个月？"},
  "58": {"scenario":"","stem":"一天有多少小时？"},
  "64": {"scenario":"小明在早晨七点起床。","stem":"哪一个时间写法正确？"},
  "75": {"scenario":"两条绳子分别长 77 cm 和 60 cm。","stem":"接起来有多长？"},
  "77": {"scenario":"","stem":"量教室的长度，用什么单位最合适？"},
  "78": {"scenario":"","stem":"苹果的重量用什么单位表示最合适？"},
  "79": {"scenario":"","stem":"量一杯水的容量，用什么单位最合适？"},
  "93": {"scenario":"","stem":"哪种颜色的票数最多？","visual":{"mode":"required","asset":"y2-guide-q93.svg","alt":"颜色票数：红色 8、蓝色 4、绿色 7。"}},
  "94": {"scenario":"","stem":"哪种运动最少人喜欢？","visual":{"mode":"required","asset":"y2-guide-q94.svg","alt":"运动人数：足球 8、篮球 9、羽毛球 7。"}},
  "95": {"explanation":"一个完整的“正”字代表 5 个。3 个“正”字加上 4 笔，一共是 19 个。"},
  "96": {"explanation":"一个完整的“正”字代表 5 个。2 个“正”字加上 1 笔，一共是 11 个。"},
  "97": {"scenario":"","stem":"三个班共有多少人参赛？","visual":{"mode":"required","asset":"y2-guide-q97.svg","alt":"班级参赛人数：一班 5、二班 8、三班 6。"}},
  "98": {"scenario":"","stem":"三个班共有多少人参赛？","visual":{"mode":"required","asset":"y2-guide-q98.svg","alt":"班级参赛人数：一班 5、二班 7、三班 3。"}},
  "103": {"scenario":"","stem":"715 和 734，哪项比较正确？"},
  "114": {"scenario":"两杯果汁分别有 427 mL 和 275 mL。","stem":"一共有多少毫升？"},
  "116": {"scenario":"两条绳子分别长 29 cm 和 53 cm。","stem":"接起来有多长？"},
  "119": {"scenario":"","stem":"哪种颜色的票数最多？","visual":{"mode":"required","asset":"y2-guide-q119.svg","alt":"颜色票数：红色 7、蓝色 9、绿色 5。"}},
  "120": {"scenario":"","stem":"三个班共有多少人参赛？","visual":{"mode":"required","asset":"y2-guide-q120.svg","alt":"班级参赛人数：一班 2、二班 5、三班 8。"}},
  "125": {"scenario":"游乐场周六有 524 位游客，周日有 348 位。","stem":"两天共有多少位游客？"},
  "132": {"scenario":"饼干平均分成 4 份，小华吃了 1 份。","stem":"他吃了几分之几？"},
  "142": {"scenario":"小华有 1 枚 50 仙、1 枚 20 仙和 3 枚 10 仙。","stem":"一共多少仙？"},
  "143": {"scenario":"妈妈有 4 张 RM1 和 3 张 RM5。","stem":"一共有多少钱？"},
  "156": {"scenario":"","stem":"量一本书的厚度，用什么单位最合适？"},
  "168": {"scenario":"","stem":"哪种水果最少人喜欢？","visual":{"mode":"required","asset":"y2-guide-q168.svg","alt":"水果人数：苹果 9、香蕉 11、西瓜 10。"}},
  "268": {"scenario":"","stem":"这些积木表示哪个数？","visual":{"mode":"required","asset":"q268.svg","alt":"有 3 块百格板、2 根十格条和 6 个小方块。"}},
  "269": {"scenario":"","stem":"538 里的 3 表示多少？"},
  "270": {"scenario":"","stem":"每次加 5：340、345、350、□、360。□ 里填几？"},
  "271": {"scenario":"三个班各捐了 185 本、204 本和 137 本书。","stem":"一共捐了多少本？"},
  "273": {"scenario":"有 703 根冰棒棍，先用 168 根，再用 95 根。","stem":"还剩多少根？"},
  "384": {"scenario":"","stem":"407 的百位、十位和个位各表示多少？"},
  "385": {"scenario":"","stem":"391、319、913、931，哪个最小？"},
  "390": {"scenario":"有 867 个果实，先运走 240 个，再运走 310 个。","stem":"还剩多少个？"},
  "405": {"scenario":"","stem":"把 1/10 写成小数，是多少？"},
  "408": {"scenario":"","stem":"0.4、0.2、0.9、0.6，哪个最小？"},
  "437": {"scenario":"","stem":"1 小时等于多少分钟？"},
  "439": {"scenario":"","stem":"“下午三时零五分”怎么写？"},
  "454": {"scenario":"","stem":"书架 B 大约有多高？","visual":{"mode":"required","asset":"y2-guide-q454.svg","alt":"书架 A 高约 1 米。图中两座书架放在同一条地面上，B 明显比 A 高。"}},
  "457": {"scenario":"","stem":"小杯大约能装多少水？","visual":{"mode":"required","asset":"y2-guide-q457.svg","alt":"水壶容量约 2 升；图中的小杯明显比水壶装得少。"}},
  "684": {"scenario":"","stem":"407 + 186 = ?"},
  "685": {"scenario":"","stem":"539 + 267 = ?"},
  "686": {"scenario":"","stem":"333 + 449 = ?"},
  "689": {"scenario":"","stem":"901 − 476 = ?"},
  "690": {"scenario":"","stem":"750 − 285 = ?"},
  "691": {"scenario":"","stem":"863 − 197 = ?"},
  "694": {"scenario":"","stem":"9 × 3 = ?"},
  "695": {"scenario":"","stem":"7 × 9 = ?"},
  "696": {"scenario":"","stem":"8 × 4 = ?"},
  "699": {"scenario":"","stem":"56 ÷ 8 = ?"},
  "700": {"scenario":"","stem":"45 ÷ 5 = ?"},
  "701": {"scenario":"","stem":"28 ÷ 4 = ?"},
  "902": {"scenario":"仓库有 385 个空罐，又收到 247 个。","stem":"现在有多少个？"},
  "905": {"scenario":"","stem":"407 里的 4 表示多少？"},
  "906": {"scenario":"","stem":"0.2 和 0.5，哪个较大？"},
  "907": {"scenario":"两张纸一样大。小安用了 1/4，弟弟用了 3/4。","stem":"谁用得较多？","visual":{"mode":"optional","asset":"y2-guide-q907.svg","alt":"两条一样长的纸带，各分成 4 等份。小安涂了 1 格，弟弟涂了 3 格。"}},
  "908": {"scenario":"","stem":"把 7/10 写成小数，是多少？"},
  "911": {"scenario":"小琪有 RM45。她买了 RM19 的笔袋和 RM16 的彩笔。","stem":"还剩多少钱？"},
  "912": {"scenario":"","stem":"“上午七点二十分”怎么写？"},
  "913": {"scenario":"","stem":"一天有多少小时？"},
  "914": {"scenario":"","stem":"1 小时等于多少分钟？"},
  "917": {"scenario":"两袋米看起来一样大，其中一袋重 4 千克。","stem":"用什么量另一袋的重量？"},
  "918": {"scenario":"","stem":"哪个立体图形有六个一样大的正方形面？"},
  "919": {"scenario":"","stem":"四条边一样长，四个角都是直角。这是什么图形？"},
  "921": {"scenario":"有些同学既带伞又穿雨衣。","stem":"怎样记录才不会把同一个人算两次？"},
});

// Year 3 revisions overlay stable IDs; original bank and artwork remain intact.
const MATH_QUIZ_YEAR_THREE_DISPLAY = Object.freeze({
  10: {"scenario": "把 24 支铅笔平分给 3 人。","stem": "每人分到几支？"},
  11: {"scenario": "把 77 支铅笔平分给 7 人。","stem": "每人分到几支？"},
  14: {"scenario": "把 64 个橙子平均放进 8 篮。","stem": "每篮有几个？"},
  18: {"scenario": "苗圃原有 240 棵树苗，添了 85 棵，送出 67 棵。","stem": "还剩几棵？","options": ["248","258","268","392"],"correct": 1,"explanation": "240 + 85 − 67 = 258（棵）。","visual": null},
  19: {"scenario": "园里有 438 棵树，移走 107 棵，新种了 79 棵。","stem": "现在有几棵树？","options": ["252","410","424","466"],"correct": 1,"explanation": "438 − 107 + 79 = 410（棵）。","visual": null},
  26: {"scenario": "小美吃了蛋糕的 2/4，哥哥吃了 1/4。","stem": "两人共吃了整块蛋糕的几分之几？"},
  27: {"scenario": "小美吃了蛋糕的 1/5，哥哥吃了 2/5。","stem": "两人共吃了整块蛋糕的几分之几？"},
  28: {"scenario": "","stem": "6.8 的十分位上是哪个数字？"},
  30: {"scenario": "小华用了 0.24 kg 面团，又加了 0.36 kg。","stem": "一共用了多少千克面团？","options": ["0.12 kg","0.50 kg","0.60 kg","0.62 kg"],"correct": 2,"explanation": "0.24 + 0.36 = 0.60（kg）。","visual": null},
  31: {"scenario": "一张纸先涂红了整张的 0.19，再涂蓝了另一部分，占整张的 0.47。","stem": "两种颜色共占整张纸的多少？","options": ["0.28","0.56","0.66","0.76"],"correct": 2,"explanation": "0.19 + 0.47 = 0.66，所以共涂了整张彩纸的 0.66。","visual": null},
  34: {"scenario": "一张纸平均分成 8 格，涂了 2 格。","stem": "哪个分数和涂色部分相等？","options": ["1/2","1/3","1/4","3/8"],"correct": 2,"explanation": "涂色占 2/8；分子和分母都除以 2，得到 1/4。","visual": {"mode": "optional","asset": "y3-guide-q34.svg","alt": "一张纸平均分成 8 格，涂了 2 格。"}},
  35: {"scenario": "一条丝带剪去全长的 1/6，又剪去 2/6。","stem": "一共剪去全长的几分之几？","options": ["1/6","2/6","3/6","5/6"],"correct": 2,"explanation": "分母都是 6，分子相加：1/6 + 2/6 = 3/6。","visual": {"mode": "optional","asset": "y3-guide-q35.svg","alt": "一条丝带剪去全长的 1/6，又剪去 2/6。"}},
  40: {"scenario": "玩具售价 RM5.65，付 RM6.00。","stem": "找回多少钱？"},
  41: {"scenario": "玩具售价 RM5.10，付 RM7.00。","stem": "找回多少钱？"},
  42: {"scenario": "玩具售价 RM8.40，付 RM11.00。","stem": "找回多少钱？"},
  60: {"scenario": "小华从下午 2 时做到下午 5 时。","stem": "功课做了几小时？"},
  61: {"scenario": "小华从下午 4 时做到晚上 7 时。","stem": "功课做了几小时？"},
  102: {"scenario": "把 70 支铅笔平分给 7 人。","stem": "每人分到几支？"},
  104: {"scenario": "苗圃把树苗装成 8 盘，每盘 18 株。再平均分给 6 组。","stem": "每组分到几株？","options": ["21","24","27","48"],"correct": 1,"explanation": "8 × 18 = 144，144 ÷ 6 = 24（株）。","visual": null},
  106: {"scenario": "量杯有 0.84 L 水，用去 0.37 L。","stem": "还剩多少升？","options": ["0.43 L","0.47 L","0.51 L","0.57 L"],"correct": 1,"explanation": "0.84 − 0.37 = 0.47（L）。","visual": null},
  107: {"scenario": "蛋糕涂了 6/9 的表面。","stem": "6/9 的最简分数是哪个？","options": ["1/2","2/3","3/4","4/9"],"correct": 1,"explanation": "6 和 9 都除以 3，得到 2/3。","visual": {"mode": "optional","asset": "y3-guide-q107.svg","alt": "蛋糕涂了 6/9 的表面。"}},
  108: {"scenario": "玩具售价 RM2.45，付 RM5.00。","stem": "找回多少钱？"},
  112: {"scenario": "小华从下午 3 时做到下午 5 时。","stem": "功课做了几小时？"},
  127: {"scenario": "把 24 本书平均放在 6 个书架。","stem": "每个书架放几本？"},
  128: {"scenario": "面包店烤了 9 盘蛋糕，每盘 12 个。平均装入 6 箱。","stem": "每箱装几个？","options": ["12","15","18","24"],"correct": 2,"explanation": "9 × 12 ÷ 6 = 18（个）。","visual": null},
  133: {"scenario": "比萨平分成 8 片，小明吃了 6 片。","stem": "还剩下整个比萨的几分之几？"},
  134: {"scenario": "小美有 7/8 条巧克力，送出 2/8 条。","stem": "还剩多少条？"},
  135: {"scenario": "","stem": "哪个分数和 1/2 相等？"},
  138: {"scenario": "一张纸原先涂了 7/10，擦掉整张纸的 4/10。","stem": "涂色部分还占几分之几？","options": ["1/10","2/10","3/10","4/10"],"correct": 2,"explanation": "7/10 − 4/10 = 3/10。","visual": {"mode": "optional","asset": "y3-guide-q138.svg","alt": "一张纸原先涂了 7/10，擦掉整张纸的 4/10。"}},
  144: {"scenario": "橡皮擦 RM2.20，尺 RM3.18。","stem": "两件共花多少钱？"},
  145: {"scenario": "午餐售价 RM5.75，付 RM10。","stem": "找回多少钱？"},
  146: {"scenario": "小玲每周存 RM7，共存了 8 周。","stem": "她存了多少钱？"},
  157: {"scenario": "每瓶水有 250 mL。","stem": "6 瓶共有多少 mL？"},
  158: {"scenario": "米重 2 kg，盐重 300 g。","stem": "两样共重多少克？"},
  159: {"scenario": "丝带长 2 m，剪去 50 cm。","stem": "还剩多少厘米？"},
  164: {"scenario": "立体图形的两个底面都是三角形。","stem": "这个立体图形有几条棱？","options": ["5 条","6 条","8 条","9 条"],"correct": 3,"explanation": "两个三角形各有 3 条棱，另有 3 条棱把它们连起来：3 + 3 + 3 = 9。","visual": {"mode": "required","asset": "y3-guide-q164.svg","alt": "三棱柱的两个三角形底面分别有三条棱，并有对应的棱把两个底面连起来。"}},
  174: {"scenario": "","stem": "把 4 809、4 089、4 890 和 4 098 由小到大排列。"},
  177: {"scenario": "图书馆有 398 本故事书和 205 本科学书。","stem": "两种书合计约有几本？"},
  179: {"scenario": "数字卡：0、2、5、8。每张只用一次。","stem": "最大能组成哪个四位数？"},
  180: {"scenario": "上午有 2 486 人，下午有 1 897 人。","stem": "全天总人数四舍五入到千位是多少？"},
  181: {"scenario": "文具店两天分别卖出 3 786 和 2 459 支铅笔。","stem": "共卖出几支？"},
  183: {"scenario": "书店原有 1 250 本练习簿，进货 875 本，卖出 630 本。","stem": "现在有几本？"},
  184: {"scenario": "工厂每天做 248 个玩具。","stem": "7 天共做了几个？"},
  185: {"scenario": "把 3 275 张贴纸平分给 10 组。","stem": "每组几张？余几张？"},
  186: {"scenario": "原有 4 500 张彩纸，用了 1 280 张和 975 张。","stem": "还剩几张？"},
  188: {"scenario": "有 1 250 本故事书，售出 368 本和 427 本。","stem": "还剩几本？"},
  189: {"scenario": "8 箱铅笔，每箱 24 支，平分给 6 组。","stem": "每组几支？"},
  190: {"scenario": "礼堂有 7 个班，每班 30 人。每 6 人坐一张桌子。","stem": "一共需要几张桌子？","options": ["30","32","35","42"],"correct": 2,"explanation": "7 × 30 = 210，210 ÷ 6 = 35（张）。","visual": null},
  193: {"scenario": "一盒有 5 颗巧克力，两人各吃了 2 颗和 1 颗。","stem": "共吃了整盒的几分之几？"},
  194: {"scenario": "一张纸涂了 3/4，擦去整张纸的 1/2。","stem": "还有几分之几涂着颜色？","options": ["1/4","3/8","1/2","2/3"]},
  196: {"topic": "理财与RM货币"},
  199: {"scenario": "彩带长 3.5 米，先用 1.25 米，再用 0.75 米。","stem": "还剩几米？"},
  200: {"scenario": "一张百格图有 100 个同样大的格子，涂了 25 格。","stem": "涂色部分占百分之几？","options": ["4%","15%","25%","75%"],"correct": 2,"explanation": "25 格占 100 格的 25/100，也就是 25%。","visual": {"mode": "optional","asset": "y3-guide-q200.svg","alt": "一张百格图有 100 个同样大的格子，涂了 25 格。"}},
  491: {"scenario": "图书室有 1 265 本中文书、1 438 本英文书和 307 本图画书。","stem": "共有几本书？"},
  492: {"scenario": "体育馆有 2 460 个座位。关闭 385 个后，重开了 125 个。","stem": "有几个座位可用？"},
  493: {"scenario": "周一收了 2 325 个鸡蛋，周二少收 486 个。","stem": "周二收了几个？"},
  495: {"scenario": "把 756 张贴纸平分装入 7 个信封。","stem": "每个信封装几张？"},
  497: {"scenario": "把 696 件物品平分给 8 组。","stem": "每组分到几件？"},
  498: {"scenario": "果园上午装了 630 个橙子，下午装了 173 个。","stem": "共装了几个？"},
  499: {"scenario": "礼堂有 3 125 个座位，来了 1 847 人。","stem": "还有几个空位？"},
  500: {"scenario": "做风筝要 560 张纸，已有 238 张，又找到 157 张。","stem": "还缺几张？"},
  501: {"scenario": "两所学校分别种了 1 575 棵和 1 920 棵树。","stem": "相差几棵？"},
  502: {"scenario": "面包店上午做了 992 个餐包，下午做了 112 个。","stem": "共做了几个？"},
  504: {"scenario": "动物园上月卖了 3 760 张票，本月多卖 545 张。","stem": "本月卖了几张？"},
  506: {"scenario": "早上 1 473 人次、下午 1 689 人次、晚上 722 人次。","stem": "到场人数合计有多少人次？"},
  508: {"scenario": "仓库有 1 350 个纸盒，上午和下午各送出 275 个。","stem": "还剩几个？"},
  510: {"scenario": "颜料 RM36.80，画笔 RM17.55。","stem": "共花了多少钱？"},
  511: {"scenario": "球拍售价 RM27.65，付 RM50.00。","stem": "找回多少钱？"},
  514: {"scenario": "小安有 RM75.50，买书花 RM26.80，买本子花 RM8.90。","stem": "还剩多少钱？"},
  515: {"scenario": "椅子花了 RM77.00，桌子花了 RM126.90。","stem": "共花了多少钱？"},
  516: {"scenario": "运动会收入 RM246.75，奖品花了 RM97.85。","stem": "还剩多少钱？"},
  517: {"scenario": "甲班捐了 RM48.95，乙班多捐 RM13.75。","stem": "乙班捐了多少？"},
  521: {"scenario": "社团有 RM64.00，收到 RM35.70 后又花了 RM23.45。","stem": "还剩多少钱？"},
  522: {"scenario": "一套笔卖 RM12.45。","stem": "买 10 套要多少钱？"},
  523: {"scenario": "三个班各筹得 RM65.60、RM84.45、RM123.25。","stem": "共筹得多少？"},
  527: {"scenario": "小明没买午餐，手上已有能用的笔。","stem": "钱只够买一样，先买什么？"},
  528: {"scenario": "小静把一些零用钱留着以后用。","stem": "这叫什么？"},
  535: {"scenario": "讨论 25 分钟、制作 40 分钟、整理 15 分钟。","stem": "共用了几分钟？"},
  556: {"scenario": "把 85 cm、135 cm 和 160 cm 的三段绳接起来，不重叠。","stem": "总长多少？"},
  569: {"visual": {"mode": "required","asset": "q569.svg","stem": "量杯里有多少毫升的水？","alt": "量杯从 0 开始，每格相差 100 mL。水面比零刻度高四格。"}},
  591: {"topic": "坐标","visual": {"mode": "required","asset": "y3-guide-campus-map.svg","stem": "球场位于哪个位置？","alt": "以左下角为起点，横轴向右、纵轴向上。图中各地点：球场（1，3）；水池（2，1）；花园（3，4）；凉亭（4，2）；书屋（5，3）；沙坑（6，1）。"}},
  592: {"topic": "坐标","visual": {"mode": "required","asset": "y3-guide-campus-map.svg","stem": "从起点向右 2 格，再向上 1 格，会到哪里？","alt": "以左下角为起点，横轴向右、纵轴向上。图中各地点：球场（1，3）；水池（2，1）；花园（3，4）；凉亭（4，2）；书屋（5，3）；沙坑（6，1）。"}},
  593: {"topic": "坐标","visual": {"mode": "required","asset": "y3-guide-campus-map.svg","stem": "花园位于哪个位置？","alt": "以左下角为起点，横轴向右、纵轴向上。图中各地点：球场（1，3）；水池（2，1）；花园（3，4）；凉亭（4，2）；书屋（5，3）；沙坑（6，1）。"}},
  594: {"topic": "坐标","visual": {"mode": "required","asset": "y3-guide-campus-map.svg","stem": "从起点向右 4 格，再向上 2 格，会到哪里？","alt": "以左下角为起点，横轴向右、纵轴向上。图中各地点：球场（1，3）；水池（2，1）；花园（3，4）；凉亭（4，2）；书屋（5，3）；沙坑（6，1）。"}},
  595: {"topic": "坐标","visual": {"mode": "required","asset": "y3-guide-campus-map.svg","stem": "书屋位于哪个位置？","alt": "以左下角为起点，横轴向右、纵轴向上。图中各地点：球场（1，3）；水池（2，1）；花园（3，4）；凉亭（4，2）；书屋（5，3）；沙坑（6，1）。"}},
  596: {"topic": "坐标","visual": {"mode": "required","asset": "y3-guide-campus-map.svg","stem": "从起点向右 6 格，再向上 1 格，会到哪里？","alt": "以左下角为起点，横轴向右、纵轴向上。图中各地点：球场（1，3）；水池（2，1）；花园（3，4）；凉亭（4，2）；书屋（5，3）；沙坑（6，1）。"}},
  629: {"scenario": "","stem": "4 089、4 098、4 980、4 809，哪个最小？"},
  632: {"scenario": "","stem": "按规律填数：3 250、3 350、3 450、？"},
  634: {"scenario": "","stem": "4 786 四舍五入到百位是多少？"},
  635: {"scenario": "","stem": "6 315 四舍五入到十位是多少？"},
  636: {"scenario": "","stem": "7 432 四舍五入到千位是多少？"},
  962: {"scenario": "音乐课在上午开始。","stem": "音乐课在上午几点开始？","visual": {"mode": "required","asset": "y3-guide-q962.svg","stem": "钟面显示几点几分？","alt": "音乐课在上午开始。钟面上的长针指着数字 4，短针在 9 和 10 之间。"}},
  963: {"scenario": "美术课在下午开始。","stem": "美术课在下午几点开始？","visual": {"mode": "required","asset": "y3-guide-q963.svg","stem": "钟面显示几点几分？","alt": "美术课在下午开始。钟面上的长针指着数字 9，短针在 2 和 3 之间。"}},
  964: {"scenario": "图书馆活动在上午开始。","stem": "图书馆活动在上午几点开始？","visual": {"mode": "required","asset": "y3-guide-q964.svg","stem": "钟面显示几点几分？","alt": "图书馆活动在上午开始。钟面上的长针指着数字 7，短针在 11 和 12 之间。"}},
  965: {"scenario": "晨练在早上开始。","stem": "晨练在早上几点开始？","visual": {"mode": "required","asset": "y3-guide-q965.svg","stem": "钟面显示几点几分？","alt": "晨练在早上开始。钟面上的长针指着数字 2，短针在 6 和 7 之间。"}},
  1002: {"scenario": "两区的座位排列相似，面积也差不多。左区约有 1 200 个座位。","stem": "两区合计约有几个座位？"},
  1005: {"scenario": "自行车社原有 367 人，新增 128 人，退出 43 人。","stem": "现在有多少人？"},
  1010: {"scenario": "两条等长纸带，分别用去 3/9 和 5/9。","stem": "第二条多用了全长的几分之几？"},
  1012: {"scenario": "书包坏了，阿莉也想买钥匙扣。钱只够买一样。","stem": "该先买什么？"},
  1015: {"scenario": "小组连续六周，每周五见面。","stem": "第一次和第六次相隔几天？","visual": {"mode": "optional","asset": "y3-guide-q1015.svg","alt": "小组连续六周，每周五见面。"}},
  1016: {"scenario": "洗一次滤网用 375 mL 水。","stem": "洗三次共用多少毫升？"},
  1018: {"scenario": "这是一个正八边形。","stem": "它有几条对称轴？","visual": {"mode": "required","asset": "y3-guide-q1018.svg","alt": "一个八条边等长、八个角一样大的正八边形。"}},
  1019: {"scenario": "纸盒有两个相同的三角形面和三个长方形面。","stem": "是什么立体图形？","visual": {"mode": "optional","asset": "y3-guide-q1019.svg","alt": "纸盒有两个相同的三角形面和三个长方形面。"}},
  1020: {"scenario": "借阅记录：漫画、童话、漫画、科学、科学、童话、漫画。","stem": "漫画借出几次？","visual": {"mode": "required","asset": "y3-guide-q1020.svg","alt": "借阅记录：漫画、童话、漫画、科学、科学、童话、漫画。"}},
  1021: {"scenario": "同学们写下喜欢的颜色：蓝、绿、蓝、黄、绿、蓝、黄、绿。","stem": "这些颜色能分成几类？","visual": {"mode": "required","asset": "y3-guide-q1021.svg","alt": "同学们写下喜欢的颜色：蓝、绿、蓝、黄、绿、蓝、黄、绿。"}},
});

function prepareMathQuizQuestion(q, shuffledIdxs = shuffle([0,1,2,3])){
  const display = q.year === 1 ? MATH_QUIZ_YEAR_ONE_DISPLAY[q.id]
    : q.year === 2 ? MATH_QUIZ_YEAR_TWO_DISPLAY[q.id]
    : q.year === 3 ? MATH_QUIZ_YEAR_THREE_DISPLAY[q.id] : null;
  const visual = display?.visual !== undefined ? display.visual : (MATH_QUIZ_VISUALS[q.id] || null);
  const labels = display?.options || visual?.labels || q.options;
  return {
    id:q.id, topic:mathQuizTopic(q), year:q.year, difficulty:q.difficulty,
    scenario_zh:display?.scenario ?? q.scenario_zh, question_zh:display?.stem ?? (visual?.stem || q.question_zh),
    options:shuffledIdxs.map(i => labels[i]),
    correct_index:shuffledIdxs.indexOf(display?.correct ?? q.correct_index),
    explanation_zh:display?.explanation ?? q.explanation_zh,
    visual,
    optionImages:visual?.choices ? shuffledIdxs.map(i => visual.choices[i]) : null
  };
}

function openMathQuizDiagram(img){
  if(!img.complete || !img.naturalWidth) return;
  const dialog = document.createElement("dialog");
  dialog.className = "mathquiz-diagram-dialog";
  dialog.setAttribute("aria-label", "放大图片");
  const close = document.createElement("button");
  close.type = "button";
  close.className = "mathquiz-hint-toggle";
  close.textContent = "关闭图片";
  close.onclick = () => dialog.close();
  const hint = document.createElement("p");
  hint.textContent = "左右滑动查看整张图";
  const pan = document.createElement("div");
  pan.className = "mathquiz-diagram-pan";
  pan.tabIndex = 0;
  pan.setAttribute("aria-label","可左右滚动的图片");
  const large = document.createElement("img");
  large.src = img.src;
  large.alt = img.alt;
  pan.appendChild(large);
  dialog.append(close, hint, pan);
  dialog.addEventListener("close", () => dialog.remove(), {once:true});
  document.body.appendChild(dialog);
  dialog.showModal();
  close.focus();
}

function renderMathQuizVisual(q){
  const scenario = document.getElementById("mathquiz-scenario");
  const panel = document.getElementById("mathquiz-visual");
  panel.replaceChildren();
  panel.hidden = true;
  scenario.hidden = q.visual?.mode === "required" || !q.scenario_zh.trim();
  if(!q.visual || q.optionImages) return;
  panel.hidden = false;
  const img = document.createElement("img");
  img.className = "mathquiz-visual-image";
  img.alt = q.visual.alt || q.scenario_zh;
  img.decoding = "async";
  img.onerror = () => {
    if(!img.isConnected) return;
    if(q.visual.alt) scenario.textContent = q.visual.alt;
    panel.hidden = true;
    scenario.hidden = !(q.visual.alt || q.scenario_zh).trim();
  };
  let zoom = null;
  if(q.year === 3){
    zoom = document.createElement("button");
    zoom.type = "button";
    zoom.className = "mathquiz-hint-toggle mathquiz-diagram-zoom";
    zoom.textContent = "放大图片";
    zoom.hidden = true;
    zoom.onclick = () => openMathQuizDiagram(img);
    img.onload = () => { zoom.hidden = img.hidden; };
  }
  const loadImage = () => {
    if(!img.hasAttribute("src")) img.src = MATH_QUIZ_VISUAL_PATH + q.visual.asset;
  };
  if(q.visual.mode === "optional"){
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "mathquiz-hint-toggle";
    toggle.textContent = "💡 图片提示";
    toggle.setAttribute("aria-expanded","false");
    img.hidden = true;
    toggle.onclick = () => {
      img.hidden = !img.hidden;
      toggle.setAttribute("aria-expanded",String(!img.hidden));
      toggle.textContent = img.hidden ? "💡 图片提示" : "收起图片提示";
      if(zoom) zoom.hidden = img.hidden || !img.naturalWidth;
      if(!img.hidden) loadImage();
    };
    panel.appendChild(toggle);
  }
  panel.appendChild(img);
  if(zoom) panel.appendChild(zoom);
  if(q.visual.mode === "required") loadImage();
}

function startMathQuizGame(){
  const pool = mathQuizPool(state.mathQuizYear, document.getElementById("mathquiz-topic").value);
  const chosen = shuffle(pool).slice(0, dailyRound(10, 5));
  // Keep answer keys and picture choices in the same shuffled order.
  state.mathQuizQuestions = chosen.map(q => prepareMathQuizQuestion(q));
  state.mathQuizIndex = 0;
  state.mathQuizCorrectCount = 0;
  state.mathQuizWrongCount = 0;
  state.mathQuizScore = 0;
  state.mathQuizTotalStars = 0;
  state.mathQuizMarksPerQuestion = 10;
  state.mathQuizTotalPossible = state.mathQuizQuestions.length * 10;
  goTo("mathquiz-game");
  loadMathQuizQuestion();
}

function mathQuizMascotPrompt(){
  const prompts = ["加油，你可以的！","仔细想一想！","相信自己！","慢慢算，别着急！"];
  return prompts[Math.floor(Math.random()*prompts.length)];
}

function loadMathQuizQuestion(){
  const t = UI_TEXT.zh;
  state.mathQuizAttempts = 0;
  state.mathQuizResolved = false;
  const q = state.mathQuizQuestions[state.mathQuizIndex];
  document.getElementById("mathquiz-counter").textContent = `Q ${state.mathQuizIndex+1}/${state.mathQuizQuestions.length}`;
  document.getElementById("mathquiz-progress-fill").style.width = ((state.mathQuizIndex)/state.mathQuizQuestions.length*100)+"%";
  document.getElementById("mathquiz-score-pill").textContent = "🏅 " + state.mathQuizScore + "/" + state.mathQuizTotalPossible;
  document.getElementById("mathquiz-speech").textContent = mathQuizMascotPrompt();
  document.getElementById("mathquiz-scenario").textContent = q.scenario_zh;
  document.getElementById("mathquiz-question").textContent = q.question_zh;
  document.getElementById("screen-mathquiz-game").classList.toggle("mathquiz-year-three", q.year === 3);
  renderMathQuizVisual(q);
  document.getElementById("mathquiz-feedback-line").textContent = "";
  document.getElementById("mathquiz-feedback-line").className = "feedback-line";
  document.getElementById("btn-mathquiz-next").style.display = "none";
  document.getElementById("btn-mathquiz-next").textContent = t.nextBtn;
  renderMathQuizOptions();
}

function renderMathQuizOptions(){
  const q = state.mathQuizQuestions[state.mathQuizIndex];
  const wrap = document.getElementById("mathquiz-options-wrap");
  wrap.innerHTML = "";
  wrap.classList.toggle("has-picture-options",Boolean(q.optionImages));
  q.options.forEach((opt, idx)=>{
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "bank-tile";
    if(q.optionImages){
      const img = document.createElement("img");
      img.className = "mathquiz-choice-image";
      img.alt = ""; // Adjacent text provides the accessible choice name.
      img.decoding = "async";
      img.onerror = () => img.remove();
      img.src = MATH_QUIZ_VISUAL_PATH + q.optionImages[idx];
      btn.appendChild(img);
    }
    const label = document.createElement("span");
    label.textContent = opt;
    btn.appendChild(label);
    btn.disabled = state.mathQuizResolved;
    btn.onclick = ()=> selectMathQuizOption(idx);
    wrap.appendChild(btn);
  });
}

function selectMathQuizOption(idx){
  if(state.mathQuizResolved) return;
  const t = UI_TEXT.zh;
  const q = state.mathQuizQuestions[state.mathQuizIndex];
  const feedback = document.getElementById("mathquiz-feedback-line");
  const buttons = document.querySelectorAll("#mathquiz-options-wrap .bank-tile");
  const maxWrongAttempts = 3;

  if(idx === q.correct_index){
    const marksEarned = Math.max(4, state.mathQuizMarksPerQuestion - 2*state.mathQuizAttempts);
    buttons[idx].classList.add("correct");
    buttons.forEach(b=>b.disabled = true);
    feedback.className = "feedback-line ok";
    feedback.innerHTML = "✅ " + t.correctMsgs[Math.floor(Math.random()*t.correctMsgs.length)] + " +" + marksEarned + " " + t.marksWord +
      "<div class=\"mathquiz-explain\">💡 " + q.explanation_zh + "</div>";
    state.mathQuizCorrectCount++;
    state.mathQuizScore += marksEarned;
    state.mathQuizTotalStars++;
    document.getElementById("mathquiz-score-pill").textContent = "🏅 " + state.mathQuizScore + "/" + state.mathQuizTotalPossible;
    document.getElementById("mascot-mathquiz").classList.add("happy");
    playCorrectSound();
    launchConfetti();
    resolveMathQuizQuestion();
  } else {
    state.mathQuizAttempts++;
    buttons[idx].classList.add("wrong");
    buttons[idx].disabled = true;
    document.getElementById("mascot-mathquiz").classList.add("sad");
    playWrongSound();
    setTimeout(()=> document.getElementById("mascot-mathquiz").classList.remove("sad"), 500);
    if(state.mathQuizAttempts >= maxWrongAttempts){
      const correctBtn = buttons[q.correct_index];
      if(correctBtn) correctBtn.classList.add("correct");
      buttons.forEach(b=>b.disabled = true);
      feedback.className = "feedback-line no";
      feedback.innerHTML = "💡 " + t.showAnswer + " " + q.options[q.correct_index] +
        " (0 " + t.marksWord + ")<div class=\"mathquiz-explain\">💡 " + q.explanation_zh + "</div>";
      state.mathQuizWrongCount++;
      resolveMathQuizQuestion();
    } else {
      feedback.className = "feedback-line no";
      feedback.textContent = "❌ " + t.wrongMsg;
    }
  }
}

function resolveMathQuizQuestion(){
  state.mathQuizResolved = true;
  document.getElementById("btn-mathquiz-next").style.display = "";
}

function nextMathQuizQuestion(){
  document.getElementById("mascot-mathquiz").classList.remove("happy","sad");
  state.mathQuizIndex++;
  if(state.mathQuizIndex >= state.mathQuizQuestions.length){
    showMathQuizResults();
  } else {
    loadMathQuizQuestion();
  }
}

function showMathQuizResults(){
  document.getElementById("mathquiz-progress-fill").style.width = "100%";
  const t = UI_TEXT.zh;
  const score = state.mathQuizScore;
  const attempted = state.mathQuizCorrectCount + state.mathQuizWrongCount;
  const maxPossible = attempted * 10;
  const ratio = maxPossible ? score/maxPossible : 0;
  const starsEarned = Math.round(ratio * 10);
  let gradeKey;
  if(attempted===0) gradeKey="F";
  else if(ratio>=0.9) gradeKey="A+";
  else if(ratio>=0.75) gradeKey="A";
  else if(ratio>=0.6) gradeKey="B";
  else if(ratio>=0.4) gradeKey="C";
  else if(ratio>0) gradeKey="D";
  else gradeKey="F";
  const g = t.grades[gradeKey];
  document.getElementById("grade-emoji").textContent = g.emoji;
  document.getElementById("grade-label").textContent = g.label;
  document.getElementById("grade-msg").textContent = g.msg;
  document.getElementById("stat-score").textContent = score + "/" + maxPossible;
  document.getElementById("stat-correct").textContent = state.mathQuizCorrectCount;
  document.getElementById("stat-wrong").textContent = state.mathQuizWrongCount;
  document.getElementById("stars-row").textContent = "⭐".repeat(starsEarned) + "☆".repeat(Math.max(0,10-starsEarned));
  document.getElementById("stat-correct-label").textContent = "CORRECT";
  document.getElementById("stat-wrong-label").textContent = "INCORRECT";
  const btn1 = document.getElementById("btn-result-1");
  const btn2 = document.getElementById("btn-result-2");
  const btn3 = document.getElementById("btn-result-3");
  btn1.textContent = "🔁 Play Again";
  btn1.onclick = startMathQuizGame;
  btn2.textContent = "🌐 Change Year";
  btn2.onclick = ()=> goTo("mathquiz-year");
  btn3.onclick = ()=>goTo("welcome");
  window.WAStudent.recordAttempt({gameMode:"math-quiz",score:score,maxScore:maxPossible||100,correct:state.mathQuizCorrectCount,incorrect:state.mathQuizWrongCount,difficulty:villageTier(state.mathQuizYear),hintsUsed:0});
  goTo("results");
  if(ratio>=0.6){ playFanfare(); launchConfetti(40); }
}

function quitMathQuizGame(){
  openQuitModal("zh", ()=>{
    showMathQuizResults();
  });
}

function quitVocabGame(){
  openQuitModal(state.baseLang, ()=>{
    showVocabResults();
  });
}
function quitStoryGame(){
  openQuitModal(state.storyLang, ()=>{
    showStoryResults();
  });
}

/* ---------------- CONFETTI ---------------- */
function launchConfetti(n=24){
  const colors = ["#FF6F61","#FFD23F","#3FCB86","#6C7BFF","#FF9F1C"];
  for(let i=0;i<n;i++){
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random()*100+"vw";
    c.style.background = colors[Math.floor(Math.random()*colors.length)];
    c.style.borderRadius = Math.random()>0.5 ? "50%" : "2px";
    const duration = 1.6+Math.random()*1.2;
    c.style.transition = `transform ${duration}s ease-in, opacity ${duration}s ease-in`;
    document.body.appendChild(c);
    requestAnimationFrame(()=>{
      c.style.transform = `translateY(${window.innerHeight+40}px) rotate(${Math.random()*720-360}deg)`;
      c.style.opacity = "0.15";
    });
    setTimeout(()=>c.remove(), duration*1000+100);
  }
}

/* ---------------- BACKGROUND CLOUDS ---------------- */
function makeClouds(){
  for(let i=0;i<5;i++){
    const cl = document.createElement("div");
    cl.className="cloud";
    const size = 60+Math.random()*100;
    cl.style.width = size+"px";
    cl.style.height = size*0.55+"px";
    cl.style.top = (Math.random()*40)+"vh";
    cl.style.left = (Math.random()*100)+"vw";
    document.body.appendChild(cl);
  }
}
makeClouds();
