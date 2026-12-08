const $ = (id) => document.getElementById(id);

const passages = {
  en: {
    warmup: "asdf jkl; asdf jkl; fj fj dk dk sl sl a; a; the quick brown fox jumps over the lazy dog.",
    words: "office election practice accuracy keyboard finger speed document report letter notice employee duty record typing",
    sentences: "Accuracy is more important than speed in the beginning. Keep your fingers on the home row. Practice every day to improve.",
    paragraph: "A good typist builds accuracy before increasing speed. Sit comfortably, keep your wrists relaxed, and use the correct fingers for each key. Look at the screen instead of the keyboard. Regular practice will improve confidence and typing rhythm.",
    office: "To, The District Election Officer. Subject: Submission of duty compliance report. All assigned employees are directed to report to the office at the scheduled time and complete the duties entrusted to them."
  },
  hi: {
    warmup: "क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह",
    words: "कार्यालय निर्वाचन अधिकारी कर्मचारी आदेश सूचना आवेदन उपस्थिति कार्यवाही रिपोर्ट प्रशिक्षण अभ्यास शुद्धता गति",
    sentences: "नियमित अभ्यास से टाइपिंग की गति और शुद्धता में सुधार होता है। पहले सही टाइप करें, फिर धीरे-धीरे गति बढ़ाएँ।",
    paragraph: "कार्यालय में प्राप्त निर्देशों के अनुसार सभी संबंधित कार्मिक निर्धारित समय पर उपस्थित होना सुनिश्चित करें। प्रत्येक कर्मचारी अपने दायित्वों का निर्वहन सावधानीपूर्वक करे तथा आवश्यक अभिलेख समय पर प्रस्तुत करे।",
    office: "कार्यालय जिला निर्वाचन अधिकारी, जिला ______ (राजस्थान)। विषय: निर्वाचन कार्य हेतु कार्मिकों की ड्यूटी लगाए जाने के संबंध में। संबंधित कार्मिक निर्धारित दिनांक एवं समय पर उपस्थित होकर सौंपे गए दायित्वों का निर्वहन सुनिश्चित करें।"
  }
};

const testTexts = {
  en: "A professional typist works with accuracy, patience and consistency. Begin with the home row keys and use the correct finger for every key. Do not rush to increase your speed. Read the passage carefully, maintain a steady rhythm, and correct your mistakes through daily practice. Good typing skills help in preparing letters, reports, notices and official documents efficiently.",
  hi: "नियमित अभ्यास से हिंदी टाइपिंग की गति और शुद्धता में सुधार होता है। टाइपिंग करते समय सही उंगली का उपयोग करें और स्क्रीन पर ध्यान रखें। कार्यालयीन कार्यों में पत्र, आदेश, सूचना तथा रिपोर्ट स्पष्ट और त्रुटिरहित होनी चाहिए। किसी भी दस्तावेज को अंतिम रूप देने से पहले उसकी वर्तनी, मात्रा, विराम चिह्न और प्रारूप की जाँच अवश्य करें।"
};

let profile = JSON.parse(localStorage.getItem("typingProfile") || "null");
let scores = JSON.parse(localStorage.getItem("typingScores") || "[]");
let timerInterval = null, secondsLeft = 60, testStartedAt = 0, active = false;

function updateDashboard() {
  const en = scores.filter(s => s.lang === "en");
  const hi = scores.filter(s => s.lang === "hi" && s.metric === "word");
  $("bestEnglish").textContent = en.length ? Math.max(...en.map(s => s.net)).toFixed(1) : "—";
  $("bestHindi").textContent = hi.length ? Math.max(...hi.map(s => s.net)).toFixed(1) : "—";
  $("lastAccuracy").textContent = scores.length ? scores[scores.length - 1].accuracy.toFixed(1) + "%" : "—";
  $("testsDone").textContent = scores.length;
}
updateDashboard();

if (profile) {
  $("language").value = profile.language;
  $("layout").value = profile.layout;
  $("speed").value = profile.speed;
  $("level").value = profile.level;
  $("profileMessage").textContent = "आपकी पिछली ट्रेनिंग सेटिंग लोड हो गई है।";
}

$("saveProfile").addEventListener("click", () => {
  profile = { language: $("language").value, layout: $("layout").value, speed: $("speed").value, level: $("level").value };
  localStorage.setItem("typingProfile", JSON.stringify(profile));
  $("profileMessage").textContent = "सेटअप सेव हो गया! अब Practice या Typing Test से शुरुआत करें।";
  if (profile.language === "hi") $("practiceLanguage").value = "hi";
  if (profile.language === "en") $("practiceLanguage").value = "en";
});

function loadPractice() {
  const lang = $("practiceLanguage").value, type = $("practiceType").value;
  $("practiceText").textContent = passages[lang][type];
  $("practiceInput").value = "";
  $("practiceCount").textContent = "0 characters typed";
}
["practiceLanguage","practiceType"].forEach(id => $(id).addEventListener("change", loadPractice));
$("newPractice").addEventListener("click", loadPractice);
$("practiceInput").addEventListener("input", () => {
  const n = $("practiceInput").value.length;
  $("practiceCount").textContent = `${n} characters typed`;
});
loadPractice();

function resetTest() {
  clearInterval(timerInterval);
  active = false;
  secondsLeft = Number($("testDuration").value) * 60;
  $("timer").textContent = formatTime(secondsLeft);
  $("testState").textContent = "शुरू करने के लिए तैयार";
  $("testInput").disabled = true;
  $("testInput").value = "";
  $("startTest").disabled = false;
  $("startTest").textContent = "Start Test";
  $("result").hidden = true;
  loadTestPassage();
}
function formatTime(s) { return `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`; }
function loadTestPassage() {
  $("testPassage").textContent = testTexts[$("testLanguage").value];
}
$("testLanguage").addEventListener("change", resetTest);
$("testDuration").addEventListener("change", resetTest);
$("hindiMetric").addEventListener("change", resetTest);
$("resetTest").addEventListener("click", resetTest);

$("startTest").addEventListener("click", () => {
  if (active) return;
  resetTest();
  active = true;
  secondsLeft = Number($("testDuration").value) * 60;
  testStartedAt = Date.now();
  $("timer").textContent = formatTime(secondsLeft);
  $("testState").textContent = "टेस्ट चल रहा है";
  $("testInput").disabled = false;
  $("testInput").focus();
  $("startTest").disabled = true;
  timerInterval = setInterval(() => {
    secondsLeft--;
    $("timer").textContent = formatTime(Math.max(0, secondsLeft));
    if (secondsLeft <= 0) finishTest();
  }, 1000);
});
$("testInput").addEventListener("input", () => {
  if (!active) return;
  if ($("testInput").value.length >= $("testPassage").textContent.length) finishTest();
});

function finishTest() {
  if (!active) return;
  clearInterval(timerInterval);
  active = false;
  const elapsed = Math.max(1, Math.min(Number($("testDuration").value) * 60, (Date.now() - testStartedAt) / 1000));
  const mins = elapsed / 60;
  const typed = $("testInput").value;
  const lang = $("testLanguage").value;
  const metric = lang === "hi" ? $("hindiMetric").value : "wpm";
  const typedChars = typed.length;
  const target = $("testPassage").textContent;
  const targetWords = target.trim().split(/\s+/).filter(Boolean);
  const typedWords = typed.trim().split(/\s+/).filter(Boolean);
  let correctChars = 0;
  for (let i=0; i<Math.min(typed.length,target.length); i++) if (typed[i] === target[i]) correctChars++;
  const charAccuracy = typed.length ? correctChars / typed.length * 100 : 0;
  const wordCorrect = typedWords.reduce((n,w,i) => n + (w === targetWords[i] ? 1 : 0), 0);
  const wordAccuracy = typedWords.length ? wordCorrect / typedWords.length * 100 : 0;
  let gross, net, unit, accuracy, total, correct, incorrect;
  if (lang === "hi" && metric === "char") {
    gross = typedChars / mins;
    accuracy = charAccuracy;
    net = gross * accuracy / 100;
    unit = "CPM";
    total = typedChars; correct = correctChars; incorrect = Math.max(0, typedChars - correctChars);
  } else if (lang === "hi") {
    gross = typedWords.length / mins;
    accuracy = wordAccuracy;
    net = gross * accuracy / 100;
    unit = "शब्द/मिनट";
    total = typedWords.length; correct = wordCorrect; incorrect = Math.max(0,total-correct);
  } else {
    gross = typedChars / 5 / mins;
    accuracy = charAccuracy;
    net = gross * accuracy / 100;
    unit = "WPM";
    total = typedWords.length; correct = wordCorrect; incorrect = Math.max(0,total-correct);
  }
  $("gross").textContent = `${gross.toFixed(1)} ${unit}`;
  $("net").textContent = `${net.toFixed(1)} ${unit}`;
  $("accuracy").textContent = `${accuracy.toFixed(1)}%`;
  $("totalWords").textContent = total;
  $("correctWords").textContent = correct;
  $("incorrectWords").textContent = incorrect;
  $("mistakes").textContent = `अक्षर मिलान: ${correctChars}/${typedChars} सही। ${typed.length < target.length ? "समय पूरा होने से पहले passage पूरा नहीं हुआ।" : "Passage पूरा किया गया।"}`;
  $("advice").textContent = accuracy < 90 ? "सुझाव: अभी गति बढ़ाने के बजाय धीरे टाइप करें। जिन अक्षरों/मात्राओं में गलती हुई, उनका अलग अभ्यास करें।" : accuracy < 97 ? "सुझाव: अच्छी शुरुआत! अगला लक्ष्य accuracy 97% करना और समान rhythm बनाए रखना है।" : "बहुत अच्छा! अब इसी accuracy को बनाए रखते हुए धीरे-धीरे speed बढ़ाएँ।";
  scores.push({lang,metric, gross,net,accuracy, date:new Date().toISOString()});
  localStorage.setItem("typingScores", JSON.stringify(scores));
  updateDashboard();
  $("result").hidden = false;
  $("testInput").disabled = true;
  $("testState").textContent = "टेस्ट पूरा हुआ";
  $("startTest").disabled = false;
  $("startTest").textContent = "Retake Test";
}
loadTestPassage();
resetTest();
