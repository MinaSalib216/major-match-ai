import React, { useState, useRef } from "react";

const TOTAL_Q = 18;

/* --------------------------------- language --------------------------------- */

const T = {
  en: {
    dir: "ltr",
    heroH1: "You cannot pick something you have never heard of.",
    heroLede: "Half of these questions read what you are like. The other half show you real work that exists and watch what you reach for, because nobody can choose between things they were never shown. It ends with three fields you belong in, every major inside each one, the jobs those majors lead to, what they pay, and which of them open up with one more test.",
    rules: [
      ["Length", "Exactly 18 questions. Not one more."],
      ["Time", "About 10 minutes."],
      ["Answering", "Pick as many as are true. You can swap a question you hate for a different one, but you cannot skip past it."],
      ["Where", "Written for Southern California, where basically every industry is within driving distance."],
      ["One rule", "Answer as the person you are on a normal day, not the person you are trying to become."],
    ],
    start: "Start",
    bandOpen: "Directions still open", bandFields: "Fields you belong in",
    qOf: (n) => `Question ${n} of ${TOTAL_Q}`,
    readingBack: "Reading it back", allDone: "That is all 18.",
    workingOut: "Working out what your answers add up to",
    writingNext: "Writing your next question", starting: "Starting",
    worthKnowing: "Worth knowing",
    hintCards: "Pick every one that pulls at you", hintMulti: "Pick every one that is true",
    hintChoice: "Pick the closest one", hintPairs: "Pick a side on each. Both sides cost something.",
    ownLabel: "Or say it your own way, optional",
    ownPh: "None of these fit, or here is the real answer.",
    textPh: "Two or three sentences is plenty.",
    next: "Next", finish: "Finish",
    another: "Ask me a different one", noSkip: "No skipping this one. Pick whichever is closest.",
    retry: "Try loading it again",
    exportH: "Save everything as a PDF",
    exportNote: "Pulls the full detail for every major in all three fields into one printable document: your read, the fields, every major with jobs and pay, the doors, and the first year plan. You can save one copy in each language.",
    exportEn: "English PDF", exportAr: "PDF بالعربية",
    exportFailed: "That did not finish. Press a button again to pick up where it stopped.",
    courses: "Courses inside it", skipIfShort: "Skip it if",
    exportBuilding: (a, b) => `Building the document, ${a} of ${b}`,
    savePdf: "Save as PDF", printHint: "In the print dialog, set the destination to Save as PDF.",
    backToResults: "Back to the results", docTitle: "Majors and career paths",
    forStudent: "Prepared from an 18 question interview", straightOut: "Straight out of the bachelor's",
    withOneTest: "With one more test", notLoaded: "Detail unavailable",
    errGeneric: "That did not come back cleanly. Press next to try again.",
    secFields: "Three fields you belong in", openOne: "open one",
    field: "Field", close: "close", majorsInside: "majors inside this field",
    whyYou: "Why you", inSocal: "Here in Southern California", majorsInField: "Majors in this field",
    whatStudy: "What you actually study", mathCeiling: "Math ceiling", workload: "Workload",
    filterCourse: "Filter course", classesInside: "Classes inside it",
    jobsOut: "Jobs straight out of the bachelor's",
    startPay: "start", midPay: "mid", odds: "odds",
    realTuesday: "A real Tuesday", years135: "Years 1, 3, 5", movesPay: "What moves the pay",
    goodAtIt: "Who is good at it", whoLeaves: "Who leaves", theMyth: "The myth",
    whereNear: "Where, near you", forYou: "For you specifically",
    doorsTest: "Doors this opens with one more test",
    caveat: "Pay is a rough US average before tax. Southern California runs higher and so does rent.",
    skipIf: "Skip it if", nextDoor: "Right next door",
    secDoors: "Doors you did not know were open", route: "Route", payL: "pay", realityL: "reality",
    findingDoors: "Finding the ones nobody tells you about",
    secBefore: "Before you decide",
    firstYearH: "Your first year, whichever way you go",
    firstYearP: "Take these and all three fields stay open. You do not have to decide yet.",
    pickWrong: "If you pick wrong", gutCheck: "Gut check", nobodySays: "The thing nobody says",
    workingFirstYear: "Working out your first year",
    argueH: "Argue with it",
    argueP: "Ask about a field that is not here, a job you are worried about, whether the pay is real, or what it takes to get into something that sounds impossible.",
    arguePh: "e.g. What would I actually have to do to become a pilot instead?",
    ask: "Ask", thinking: "Thinking", startOver: "Start over",
    loadMajors: "Pulling the majors inside this field", loadPay: "Getting pay numbers",
    loadGates: "Mapping the grad school routes", loadMajor: "Reading the major",
    loadHonest: "Getting the honest version", didNotLoad: "Did not load.",
    rebuilding: "Rebuilding everything in English",
  },
  ar: {
    dir: "rtl",
    heroH1: "لا يمكنك اختيار شيء لم تسمع به من قبل.",
    heroLede: "نصف هذه الأسئلة تقرأ شخصيتك. والنصف الآخر يعرض عليك مجالات عمل حقيقية ويراقب ما تنجذب إليه، لأن لا أحد يستطيع الاختيار بين أشياء لم يرها أصلًا. ينتهي الاختبار بثلاثة مجالات تنتمي إليها، وكل التخصصات داخل كل مجال، والوظائف التي تؤدي إليها، ورواتبها، وأي منها يفتح أبوابًا جديدة باختبار واحد إضافي.",
    rules: [
      ["الطول", "ثمانية عشر سؤالًا بالضبط. ولا سؤال إضافي."],
      ["الوقت", "حوالي عشر دقائق."],
      ["طريقة الإجابة", "اختر كل ما ينطبق عليك. يمكنك استبدال أي سؤال لا يعجبك بسؤال آخر، لكن لا يمكنك تخطيه."],
      ["المكان", "مكتوب لجنوب كاليفورنيا، حيث تقريبًا كل الصناعات على بُعد ساعة بالسيارة."],
      ["قاعدة واحدة", "أجب كما أنت في يوم عادي، لا كما تتمنى أن تكون."],
    ],
    start: "ابدأ",
    bandOpen: "الاتجاهات المفتوحة", bandFields: "المجالات التي تنتمي إليها",
    qOf: (n) => `السؤال ${n} من ${TOTAL_Q}`,
    readingBack: "نقرأ إجاباتك", allDone: "انتهت الأسئلة الثمانية عشر.",
    workingOut: "نحسب ما تعنيه إجاباتك",
    writingNext: "نكتب سؤالك التالي", starting: "نبدأ",
    worthKnowing: "معلومة تستحق أن تعرفها",
    hintCards: "اختر كل ما يشدّك", hintMulti: "اختر كل ما ينطبق عليك",
    hintChoice: "اختر الأقرب", hintPairs: "اختر جانبًا في كل سطر. كلا الجانبين له ثمن.",
    ownLabel: "أو قلها بكلماتك، اختياري",
    ownPh: "لا شيء من هذه يناسبني، أو هذه هي الإجابة الحقيقية.",
    textPh: "جملتان أو ثلاث تكفي.",
    next: "التالي", finish: "إنهاء",
    another: "اسألني سؤالًا آخر", noSkip: "لا يمكن تخطي هذا السؤال. اختر الأقرب إليك.",
    retry: "حاول التحميل مرة أخرى",
    exportH: "احفظ كل شيء كملف PDF",
    exportNote: "يجمع كل التفاصيل لكل تخصص في المجالات الثلاثة في مستند واحد قابل للطباعة: قراءتك، والمجالات، وكل تخصص مع الوظائف والرواتب، والأبواب، وخطة السنة الأولى. يمكنك حفظ نسخة بكل لغة.",
    exportEn: "English PDF", exportAr: "PDF بالعربية",
    exportFailed: "لم يكتمل. اضغط الزر مرة أخرى ليكمل من حيث توقف.",
    courses: "المواد داخل التخصص", skipIfShort: "تجاهله إذا",
    exportBuilding: (a, b) => `نجهّز المستند، ${a} من ${b}`,
    savePdf: "احفظ كملف PDF", printHint: "في نافذة الطباعة، اختر «حفظ كملف PDF» كوجهة.",
    backToResults: "العودة إلى النتائج", docTitle: "التخصصات والمسارات المهنية",
    forStudent: "مبني على مقابلة من ثمانية عشر سؤالًا", straightOut: "مباشرة بعد البكالوريوس",
    withOneTest: "باختبار إضافي واحد", notLoaded: "التفاصيل غير متوفرة",
    errGeneric: "لم تصل النتيجة بشكل صحيح. اضغط التالي للمحاولة مرة أخرى.",
    secFields: "ثلاثة مجالات تنتمي إليها", openOne: "افتح واحدًا",
    field: "المجال", close: "إغلاق", majorsInside: "التخصصات داخل هذا المجال",
    whyYou: "لماذا أنت", inSocal: "هنا في جنوب كاليفورنيا", majorsInField: "التخصصات في هذا المجال",
    whatStudy: "ماذا تدرس فعليًا", mathCeiling: "سقف الرياضيات", workload: "حجم الدراسة",
    filterCourse: "المادة المصفّية", classesInside: "المواد داخل التخصص",
    jobsOut: "وظائف مباشرة بعد البكالوريوس",
    startPay: "البداية", midPay: "منتصف المسيرة", odds: "صعوبة الحصول عليها",
    realTuesday: "يوم ثلاثاء حقيقي", years135: "السنة الأولى والثالثة والخامسة",
    movesPay: "ما الذي يرفع الراتب", goodAtIt: "من يبرع فيها", whoLeaves: "من يترك المهنة",
    theMyth: "الاعتقاد الخاطئ الشائع", whereNear: "أين، قريبًا منك", forYou: "بالنسبة لك تحديدًا",
    doorsTest: "أبواب يفتحها هذا التخصص باختبار إضافي واحد",
    caveat: "الأرقام متوسطات تقريبية في أمريكا قبل الضريبة. جنوب كاليفورنيا أعلى، والإيجار يأكل الفرق.",
    skipIf: "تجاهله إذا", nextDoor: "التخصصات المجاورة",
    secDoors: "أبواب لم تكن تعرف أنها مفتوحة", route: "الطريق", payL: "الراتب", realityL: "الواقع",
    findingDoors: "نبحث عن الأبواب التي لا يخبرك بها أحد",
    secBefore: "قبل أن تقرر",
    firstYearH: "سنتك الأولى، مهما اخترت",
    firstYearP: "خذ هذه المواد وتبقى المجالات الثلاثة مفتوحة. لست مضطرًا للقرار الآن.",
    pickWrong: "إذا اخترت الخطأ", gutCheck: "اختبار الحدس", nobodySays: "الشيء الذي لا يقوله أحد",
    workingFirstYear: "نجهّز سنتك الأولى",
    argueH: "اعترض على النتيجة",
    argueP: "اسأل عن مجال غير موجود هنا، أو وظيفة تقلقك، أو هل الرواتب حقيقية، أو ما الذي يتطلبه شيء يبدو مستحيلًا.",
    arguePh: "مثال: ماذا يجب أن أفعل فعليًا لأصبح طيارًا بدلًا من ذلك؟",
    ask: "اسأل", thinking: "نفكر", startOver: "ابدأ من جديد",
    loadMajors: "نجمع التخصصات داخل هذا المجال", loadPay: "نجلب الرواتب",
    loadGates: "نرسم مسارات الدراسات العليا", loadMajor: "نقرأ التخصص",
    loadHonest: "نجلب النسخة الصادقة", didNotLoad: "لم يتم التحميل.",
    rebuilding: "نعيد بناء النتائج بالعربية",
  },
};

const LANG_RULE = (lang, g) =>
  lang === "en"
    ? `Write everything you return in English.`
    : `اكتب كل النصوص التي تُرجعها بالعربية الفصحى الحديثة، بأسلوب طبيعي وبسيط يناسب شخصًا عمره 17 إلى 19 سنة. تجنب اللغة الرسمية الجامدة.
خاطب الطالب بصيغة المخاطب ${g === "f" ? "المؤنث (أنتِ، تدرسين، تختارين)" : "المذكر (أنتَ، تدرس، تختار)"} في كل الجُمل.
Keep in Latin script: exam and license names (MCAT, LSAT, GRE, PCAT, DAT, NCLEX, FE, PE, CPA, ATPL), employer and place names (JPL, SpaceX, Northrop, Scripps, Cedars Sinai, Port of Long Beach), and every money figure with its dollar sign. Use Western numerals 0 to 9.
For every major name, job title, degree, and program name: write the Arabic first then the English in parentheses, for example الهندسة الفضائية (Aerospace Engineering). The student needs the English in order to search for it.
All JSON keys stay exactly as specified, in English. Only the values are translated.`;

/* ------------------------------ interview spine ------------------------------ */

const DIMENSIONS = [
  /* Grain runs wide to narrow. Opening with six hyper specific problems meant a
     student who did not happen to recognize any of them had nothing to reach for.
     Early questions use wide territory, later ones can name the exact task,
     because by then there is a transcript to aim at. */

  // --- wide: territory, not tasks ---
  { key: "pull", kind: "exposure", type: "cards", grain: "broad",
    brief: "Six wide territories of human work, named plainly: building and making physical things, health and the body, people and behavior, money and how things move, law and argument, art and media, the natural world, computing and information. Pick six. One plain line each on the kind of person who spends their life there. No jargon, no specific job titles, no niche problems." },
  { key: "school subjects", kind: "exposure", type: "multi", grain: "broad",
    brief: "Which school subjects she actually did not mind, using ordinary subject names she has already met: math, biology, chemistry, physics, history, English, art, computing, economics, languages. Let her pick several. This is a baseline, keep it simple." },
  { key: "what holds you", kind: "behavior", type: "multi", grain: "broad",
    brief: "What genuinely holds your attention, judged by what you actually do with free time, tabs left open, arguments you get into. Keep the options broad and everyday, things any teenager would recognize in themselves." },
  { key: "people, systems, things", kind: "behavior", type: "choice", grain: "broad",
    brief: "Whether you are pulled toward people, toward systems and abstractions, or toward physical objects. Use one concrete everyday scenario, not the labels." },
  { key: "artifacts", kind: "exposure", type: "cards", grain: "broad",
    brief: "Six finished things a person could have their name on, still recognizable to anyone: a building that gets used every day, a medicine that reaches patients, a film, a law, a machine, a piece of research that changes what people do. Ask which one you would be proud to point at in ten years." },

  // --- middle: the shape of the work ---
  { key: "math reality", kind: "behavior", type: "choice", grain: "mid",
    brief: "The real relationship with math, judged by behavior. Options should separate hating it, being fine with it when it is applied to something real, liking the puzzle of it, being good at it but bored by it, and never having been taught it properly." },
  { key: "words and pages", kind: "behavior", type: "multi", grain: "mid",
    brief: "Tolerance for heavy reading and long writing, judged by evidence rather than claims." },
  { key: "ambiguity", kind: "behavior", type: "scale", grain: "mid",
    brief: "Whether you need a clear right answer or can sit in ambiguity. Anchor both ends with a real situation." },
  { key: "college subjects", kind: "exposure", type: "cards", grain: "mid",
    brief: "Six actual college courses she has never taken, with one plain line on what you really do in the class. Aim them at the territories she has already reached for, but keep at least two from somewhere else. Include a lab science, a quantitative course, and a course that is mostly argument or writing." },
  { key: "where the work happens", kind: "exposure", type: "cards", grain: "mid",
    brief: "Six real workplaces: a hospital floor, a courtroom, a workshop, a lab, a studio, an office with a view of a port, a test site, a classroom. One line on what a normal day sounds and feels like there. Ask where you could stand to be." },
  { key: "scale of impact", kind: "exposure", type: "choice", grain: "mid",
    brief: "Teach the trade off between depth and reach: one person changed completely, a thousand people helped a little, a machine that keeps working after you leave, an idea other people build on." },
  { key: "people load", kind: "behavior", type: "choice", grain: "mid",
    brief: "How much talking to people you want in a workday, and which kind: clients, patients, teammates, students, strangers, or nobody." },
  { key: "more school", kind: "behavior", type: "choice", grain: "mid",
    brief: "Appetite for grad school, licensing exams, and years of training. Be honest in each option about what that path costs in years." },

  // --- fine: aim at what the transcript already showed ---
  { key: "unfamiliar jobs", kind: "exposure", type: "cards", grain: "fine",
    brief: "Six real jobs she has almost certainly never considered, each with one honest line on what the person actually does all day. Aim at least four of them squarely at the territories she reached for earlier, and make them specific and named. Include at least one that sounds strange." },
  { key: "money and meaning", kind: "behavior", type: "pairs", grain: "fine",
    brief: "Forced trade offs between pay, stability, autonomy, status, and caring about the work. Both sides of every pair must cost something real." },
  { key: "frontier", kind: "exposure", type: "cards", grain: "fine",
    brief: "Six specific things being worked on right now that most 18 year olds have not heard about. Draw them from the territories she has shown pull toward. One factual line each, name the actual problem. Ask which ones make you want to read more." },
  { key: "what you are good at", kind: "behavior", type: "multi", grain: "fine",
    brief: "What you are actually good at, with evidence, including things you do not think count as skills. Use what the transcript already suggests to make the options sharp." },
  { key: "hard nos", kind: "behavior", type: "text", grain: "fine",
    brief: "What you would refuse to do every day even for good money, and something you stuck with long past the point it was fun. Short answer, in your own words." },
];

/* ------------------------------------ api ----------------------------------- */

/* Every request goes through a queue. Two things here are load bearing:
   a hard timeout, because a stalled fetch never settles and used to freeze the
   progress counter forever while holding its slot, and releasing the slot
   before backing off, so a retrying request cannot starve the others. */
const MAX_PARALLEL = 3;
const TIMEOUT_MS = 45000;

let inflight = 0;
const waiting = [];
function pump() { while (inflight < MAX_PARALLEL && waiting.length) { inflight++; waiting.shift()(); } }
const slot = () => new Promise((go) => { waiting.push(go); pump(); });
const release = () => { inflight = Math.max(0, inflight - 1); pump(); };
const nap = (ms) => new Promise((r) => setTimeout(r, ms));

async function once(system, user, max_tokens) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  await slot();
  try {
    const res = await fetch("/api/ask", {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: ctl.signal,
      body: JSON.stringify({ max_tokens, system, user }),
    });
    if (res.status === 429 || res.status >= 500) throw new Error("busy " + res.status);
    if (!res.ok) throw new Error("http " + res.status);
    const d = await res.json();
    const t = (d.content || []).filter((b) => b.type === "text").map((b) => b.text).join("\n");
    if (!t.trim()) throw new Error("empty");
    return t;
  } finally { clearTimeout(timer); release(); }
}

async function raw(system, user, max_tokens = 1000) {
  let last;
  for (let attempt = 0; attempt < 4; attempt++) {
    try { return await once(system, user, max_tokens); }
    catch (e) { last = e; if (attempt < 3) await nap(600 * Math.pow(2, attempt)); }
  }
  throw last || new Error("failed");
}

function carve(t) {
  let s = t.replace(/```json/g, "").replace(/```/g, "").trim();
  const o = s.indexOf("{"), a = s.indexOf("[");
  const i = o === -1 ? a : a === -1 ? o : Math.min(o, a);
  if (i === -1) throw new Error("nojson");
  s = s.slice(i);
  const c = s[0] === "{" ? "}" : "]";
  const e = s.lastIndexOf(c);
  if (e !== -1) { try { return JSON.parse(s.slice(0, e + 1)); } catch (err) {} }
  return repair(s);
}

/* A long list, or any list in Arabic, can run past the token ceiling. That leaves
   valid objects followed by a half written one, and a plain parse throws. Cut back
   to the last complete object and close the brackets. */
function repair(s) {
  const ends = [];
  for (let i = s.length - 1; i >= 0 && ends.length < 120; i--) if (s[i] === "}") ends.push(i + 1);
  const suffixes = ["", "]", "}", "]}", "}]", "}}", "}]}", "]}}"];
  for (const cut of ends) {
    const head = s.slice(0, cut).replace(/,\s*$/, "");
    for (const suf of suffixes) {
      try { const v = JSON.parse(head + suf); if (v && typeof v === "object") return v; } catch (e) {}
    }
  }
  throw new Error("unrepairable");
}
async function askJSON(sys, user, mt = 1000) {
  let last;
  for (let i = 0; i < 2; i++) {
    try { return carve(await raw(sys, user, mt)); } catch (e) { last = e; }
  }
  throw last || new Error("nojson");
}

/* Returns null instead of throwing. Every piece of the export uses this, so one
   bad response costs you that one panel and nothing else. */
async function safe(sys, user, mt = 1000) {
  try { return await askJSON(sys, user, mt); } catch (e) { return null; }
}

const NO_DASH = `Never use an em dash or an en dash in anything you return. Use commas, colons, periods, or parentheses.`;
const SECOND_PERSON = `Write to the student directly, as "you". Every sentence you return is read by them. Never write she, her, hers, he, him, they, them, "the student", or "this person" in any text you return. Write "you keep reaching for the physical stuff", never "she keeps reaching for the physical stuff".`;
const SOCAL = `The student is in Southern California. Everything exists within driving distance: JPL and the aerospace and defense corridor, SpaceX and Northrop and Boeing, the San Diego and Irvine biotech cluster, world class hospital systems, the Port of Long Beach and the largest logistics network in the country, the entertainment industry, Scripps and marine science, agriculture, immigration and entertainment law, semiconductor and medical device manufacturing, flight schools and major airline hubs. Nothing should be ruled out for being unavailable locally.`;

const INTERVIEWER = (lang, g) => `You interview one student to work out what they should study in college. The interview is exactly ${TOTAL_Q} questions and every slot has an assigned topic and kind.

${NO_DASH}
${SECOND_PERSON}
${LANG_RULE(lang, g)}
${SOCAL}

Two kinds of question:

EXPOSURE questions exist because this student does not yet know what is out there. You are laying out real options and watching which ones get picked. Your options must come from at least four different worlds, so a student who belongs in Chemical Engineering and a student who belongs in Speech Pathology would both find something to reach for.

GRAIN. Every question carries a grain, and it decides how specific your options are allowed to be. This matters more than anything else in this prompt. A question that is too specific too early is unanswerable: if none of six narrow options happen to land, the student has nothing honest to pick and the answer is noise.

- grain BROAD: wide territory only. Words a 15 year old already knows. Name the kind of work, never the exact task, never a job title, never a company or a piece of equipment. "Designing things that have to survive being dropped" is broad. "Qualifying a solder joint for vibration on a launch vehicle" is not. Every option must be something almost anyone could react to honestly.
- grain MID: the shape of the work. You can now name real courses, real workplaces, and real trade offs, but stay inside worlds the transcript has already touched, and keep at least a third of your options from somewhere else so a wrong early read can still be corrected.
- grain FINE: now be as specific and surprising as you like. Name the actual problem, the actual job, the actual thing being built. Aim most options at what the transcript already shows pull toward, because by now you have earned the right to guess.

Never write an option whose meaning depends on already knowing the field. If understanding the option requires the education the student has not had yet, rewrite it.

BEHAVIOR questions read what this person is actually like. No horoscope questions. Banned: do you like helping people, are you creative, do you prefer working alone. Use real situations, past behavior, and trade offs where both sides cost something.

Other rules:
1. Stay on the assigned topic. One short follow up on the last answer is allowed, never two in a row.
2. Options must point at genuinely different things. If an honest person could pick three because they overlap, rewrite them.
3. Always include "info": one true, specific, surprising sentence that teaches something related to this question. This is how the student finds out what exists. Make it concrete, not motivational.
4. Voice: talking to a 17 to 19 year old. Plain, warm, direct. No counselor speak.

Return ONLY JSON, no fences:
{
 "read": "one short sentence, addressed to the student as you, about what their last answer told you. Null on question 1",
 "topic": "2 to 4 word label for what this question is testing",
 "question": "the question",
 "note": "one short clarifying sentence or null",
 "info": "one true specific sentence that teaches the student something",
 "type": "cards" | "multi" | "choice" | "scale" | "pairs" | "text",
 "cards": [{"title":"the specific thing","body":"one line on what the work really is and who does it"}],
 "options": [{"label":"short and concrete","sub":"one clause of detail or null"}],
 "pairs": [{"a":"option a","b":"option b"}],
 "scale": {"low":"label for 1","high":"label for 5"},
 "placeholder": "for text type",
 "usedFollowUp": true or false
}
Use only the fields the type needs. 6 cards for cards, 5 or 6 options, 5 pairs.`;

const ANALYST = (lang, g) => `You are an academic and career advisor who tells students the truth, including the parts that make a path sound less appealing. You know what US programs require, what the jobs feel like day to day, what they really pay, and which doors open only through a specific test or license. You quote the student's own answers back at them. You never pad.

${NO_DASH}
${SECOND_PERSON}
${LANG_RULE(lang, g)}
${SOCAL}`;

const tx = (l) => l.map((x, i) => `Q${i + 1} [${x.key}] ${x.question}\nA: ${x.answer}`).join("\n\n");

/* ------------------------------------ css ----------------------------------- */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;800&family=Newsreader:opsz,wght@6..72,400;6..72,500&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap');

.mj{--paper:#E9E9E6;--card:#FCFCFB;--ink:#0B0B0C;--mute:#76767A;--line:#D2D2CE;--blue:#1440E0;--dim:#C7C7C2;
  background:var(--paper);color:var(--ink);min-height:100%;font-family:'Archivo',ui-sans-serif,system-ui,sans-serif;
  font-size:16px;line-height:1.5;padding-bottom:96px;-webkit-font-smoothing:antialiased;}
.mj *{box-sizing:border-box;}
.mj-w{max-width:760px;margin:0 auto;padding:0 22px;}
.mj h1,.mj h2,.mj h3,.mj h4{font-family:'Archivo',sans-serif;font-weight:800;letter-spacing:-.035em;line-height:1.03;margin:0;}
.mj-mono{font-family:'IBM Plex Mono',ui-monospace,monospace;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--mute);}
.mj-serif{font-family:'Newsreader',Georgia,serif;font-size:17px;line-height:1.6;}

/* language bar */
.mj-langbar{position:sticky;top:0;z-index:9;background:var(--paper);border-bottom:1px solid var(--line);}
.mj-langin{max-width:760px;margin:0 auto;padding:9px 22px;display:flex;gap:6px;align-items:center;}
.mj-lg{background:#fff;border:1px solid var(--line);padding:6px 13px;cursor:pointer;color:var(--mute);
  font-family:'IBM Plex Sans Arabic','Archivo',sans-serif;font-size:13px;font-weight:600;}
.mj-lg:hover{border-color:var(--ink);color:var(--ink);}
.mj-lg.on{background:var(--ink);border-color:var(--ink);color:#fff;}
.mj-gsep{width:1px;height:20px;background:var(--line);margin:0 6px;}

.mj-band{padding:22px 0 0;}
.mj-bandrow{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:9px;}
.mj-ticks{display:flex;gap:2px;height:26px;align-items:flex-end;}
.mj-tick{flex:1;transition:height .55s cubic-bezier(.2,.8,.2,1),background .55s ease;}

.mj-hero{padding:34px 0 0;}
.mj-hero h1{font-size:clamp(32px,6.2vw,56px);margin-top:26px;}
.mj-lede{max-width:55ch;margin-top:22px;color:#2C2C2F;}
.mj-rules{border-top:1px solid var(--line);margin-top:32px;}
.mj-rule{display:grid;grid-template-columns:110px 1fr;gap:16px;padding:13px 0;border-bottom:1px solid var(--line);align-items:baseline;}
.mj-rule p{margin:0;font-size:15px;}

.mj-btn{background:var(--ink);color:#fff;border:none;padding:15px 28px;font-family:inherit;font-weight:600;
  font-size:15px;cursor:pointer;transition:background .15s;}
.mj-btn:hover{background:var(--blue);}
.mj-btn:disabled{background:var(--dim);cursor:default;}
.mj-link{background:none;border:none;color:var(--mute);font-family:inherit;font-size:13.5px;
  text-decoration:underline;text-underline-offset:3px;cursor:pointer;padding:0;}
.mj-link:hover{color:var(--blue);}
.mj :focus-visible{outline:2px solid var(--blue);outline-offset:3px;}

.mj-count{display:flex;justify-content:space-between;align-items:baseline;margin:28px 0 10px;gap:12px;}
.mj-card{background:var(--card);border:1px solid var(--line);padding:30px;}
.mj-read{font-size:14px;color:var(--mute);border-inline-start:2px solid var(--blue);padding-inline-start:11px;margin-bottom:20px;}
.mj-q{font-size:26px;font-weight:800;letter-spacing:-.035em;line-height:1.12;}
.mj-note{color:var(--mute);font-size:14.5px;margin-top:9px;}
.mj-info{margin-top:16px;background:#F1F3FE;border-inline-start:2px solid var(--blue);padding:11px 13px;font-size:14.5px;}
.mj-info b{display:block;font-family:'IBM Plex Mono',monospace;font-size:9.5px;letter-spacing:.16em;
  text-transform:uppercase;color:var(--blue);margin-bottom:5px;font-weight:500;}
.mj-hint{margin-top:18px;}
.mj-opts{display:flex;flex-direction:column;gap:7px;margin-top:11px;}
.mj-opt{display:flex;gap:12px;text-align:start;background:#fff;border:1px solid var(--line);padding:13px 15px;cursor:pointer;
  font-family:inherit;font-size:15px;color:var(--ink);transition:border-color .12s,background .12s;}
.mj-opt:hover{border-color:var(--ink);}
.mj-opt.on{border-color:var(--blue);background:#F2F4FE;}
.mj-mark{flex:0 0 16px;height:16px;margin-top:2px;border:1px solid var(--dim);background:#fff;}
.mj-opt.on .mj-mark{background:var(--blue);border-color:var(--blue);}
.mj-opt.rnd .mj-mark{border-radius:50%;}
.mj-opt em{font-style:normal;display:block;color:var(--mute);font-size:13px;margin-top:3px;}
.mj-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(212px,1fr));gap:7px;margin-top:11px;}
.mj-ccard{text-align:start;background:#fff;border:1px solid var(--line);padding:14px;cursor:pointer;font-family:inherit;
  color:var(--ink);transition:border-color .12s,background .12s;}
.mj-ccard:hover{border-color:var(--ink);}
.mj-ccard.on{border-color:var(--blue);background:#F2F4FE;}
.mj-ccard strong{display:block;font-size:15.5px;font-weight:600;letter-spacing:-.01em;}
.mj-ccard span{display:block;font-size:13.5px;color:#57575B;margin-top:6px;line-height:1.45;}
.mj-pair{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px;}
.mj-pairbtn{background:#fff;border:1px solid var(--line);padding:13px;cursor:pointer;font-family:inherit;font-size:14.5px;
  color:var(--ink);text-align:start;}
.mj-pairbtn:hover{border-color:var(--ink);}
.mj-pairbtn.on{border-color:var(--blue);background:#F2F4FE;font-weight:600;}
.mj-scale{display:flex;gap:6px;margin-top:12px;}
.mj-scale button{flex:1;padding:17px 0;font-family:'IBM Plex Mono',monospace;font-size:15px;background:#fff;
  border:1px solid var(--line);cursor:pointer;color:var(--ink);}
.mj-scale button.on{background:var(--blue);color:#fff;border-color:var(--blue);}
.mj-ends{display:flex;justify-content:space-between;margin-top:7px;font-size:12.5px;color:var(--mute);}
.mj-ta{width:100%;padding:13px;border:1px solid var(--line);background:#fff;font-family:inherit;font-size:15px;
  resize:vertical;color:var(--ink);min-height:92px;text-align:start;}
.mj-own{margin-top:13px;}
.mj-own .mj-ta{min-height:62px;}
.mj-act{display:flex;align-items:center;gap:20px;margin-top:22px;flex-wrap:wrap;}

.mj-top{background:var(--ink);color:#F2F2EF;padding:38px 0 42px;}
.mj-top h1{color:#fff;font-size:clamp(27px,5vw,42px);margin-top:18px;}
.mj-top p{max-width:56ch;margin-top:18px;color:#C8C8C4;}
.mj-sig{display:grid;grid-template-columns:repeat(auto-fit,minmax(186px,1fr));gap:1px;background:#2A2A2C;margin-top:28px;border:1px solid #2A2A2C;}
.mj-sigcell{background:var(--ink);padding:14px;}
.mj-sigcell span{display:block;font-family:'IBM Plex Mono',monospace;font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;color:#8A8A8E;margin-bottom:6px;}
.mj-sigcell b{font-weight:500;font-size:14.5px;color:#F2F2EF;}

.mj-sec{margin:52px 0 16px;border-bottom:1.5px solid var(--ink);padding-bottom:9px;display:flex;justify-content:space-between;align-items:baseline;gap:14px;}
.mj-sec h2{font-size:23px;}
.mj-field{background:var(--card);border:1px solid var(--line);margin-bottom:12px;}
.mj-fh{width:100%;text-align:start;background:none;border:none;padding:24px;cursor:pointer;color:var(--ink);display:block;font-family:inherit;}
.mj-fh:hover{background:#F6F6F4;}
.mj-fh h3{font-size:clamp(24px,4.2vw,32px);margin:9px 0 0;}
.mj-tag{margin-top:9px;color:#4A4A4E;font-family:'Newsreader',Georgia,serif;font-size:17px;}
.mj-fbody{padding:0 24px 26px;border-top:1px solid var(--line);}
.mj-sub{margin:24px 0 10px;font-family:'IBM Plex Mono',monospace;font-size:10px;letter-spacing:.17em;text-transform:uppercase;color:var(--mute);}
.mj-p{margin:0 0 10px;}
.mj-socal{background:#F1F3FE;border-inline-start:2px solid var(--blue);padding:13px 14px;font-size:15px;}
.mj-mlist{display:flex;flex-direction:column;gap:6px;}
.mj-mrow{width:100%;text-align:start;background:#fff;border:1px solid var(--line);padding:14px;cursor:pointer;font-family:inherit;color:var(--ink);}
.mj-mrow:hover{border-color:var(--ink);}
.mj-mrow.on{border-color:var(--blue);background:#F8F9FF;}
.mj-mrow strong{font-size:16.5px;font-weight:600;}
.mj-mrow p{margin:5px 0 0;font-size:14px;color:#57575B;}
.mj-panelin{border:1px solid var(--blue);border-top:none;background:#FBFCFF;padding:4px 16px 20px;}
.mj-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(155px,1fr));gap:1px;background:var(--line);border:1px solid var(--line);}
.mj-cell{background:#fff;padding:13px;font-size:14px;}
.mj-cell b{display:block;font-family:'IBM Plex Mono',monospace;font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--mute);margin-bottom:5px;font-weight:400;}
.mj-list{margin:0;padding-inline-start:17px;}
.mj-list li{margin-bottom:7px;}
.mj-job{border:1px solid var(--line);margin-bottom:6px;background:#fff;}
.mj-jh{width:100%;text-align:start;background:none;border:none;padding:14px;cursor:pointer;color:var(--ink);font-family:inherit;}
.mj-jh:hover{background:#F6F6F4;}
.mj-jh strong{font-size:16px;font-weight:600;}
.mj-jh p{margin:5px 0 0;font-size:14px;color:#4A4A4E;}
.mj-pay{display:flex;flex-wrap:wrap;gap:13px;margin-top:9px;font-family:'IBM Plex Mono',monospace;font-size:11.5px;}
.mj-pay i{font-style:normal;color:var(--mute);}
.mj-deep{padding:2px 14px 15px;border-top:1px dashed var(--line);}
.mj-gate{border:1px solid var(--line);background:#fff;padding:15px;margin-bottom:6px;}
.mj-chain{display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin-bottom:10px;}
.mj-step{font-family:'IBM Plex Mono',monospace;font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;
  border:1px solid var(--ink);padding:5px 8px;}
.mj-step.test{background:var(--blue);border-color:var(--blue);color:#fff;}
.mj-arrow{color:var(--mute);font-size:12px;}
.mj-gate h4{font-size:16px;margin-bottom:6px;}
.mj-note2{font-size:13.5px;color:var(--mute);margin-top:8px;}
.mj-leads{margin-top:10px;display:flex;flex-direction:column;gap:5px;}
.mj-lead{background:#F7F7F5;padding:10px 12px;font-size:14px;}
.mj-lead b{font-weight:600;}
.mj-lead span{display:block;font-family:'IBM Plex Mono',monospace;font-size:11px;color:var(--mute);margin-top:4px;}
.mj-caveat{font-size:13px;color:var(--mute);margin-top:11px;}

.mj-panel{background:var(--card);border:1px solid var(--line);padding:24px;margin-bottom:10px;}
.mj-panel h3{font-size:19px;margin-bottom:11px;}
.mj-ask{background:var(--ink);color:#E8E8E5;padding:28px;margin-top:14px;}
.mj-ask h3{color:#fff;font-size:20px;}
.mj-ask p{font-size:14.5px;color:#9C9CA0;margin:9px 0 15px;max-width:52ch;}
.mj-ask textarea{width:100%;min-height:74px;padding:13px;border:1px solid #313134;background:#171719;color:#fff;
  font-family:inherit;font-size:15px;resize:vertical;text-align:start;}
.mj-ask .mj-btn{background:var(--blue);margin-top:11px;}
.mj-qa{border-top:1px solid #313134;padding-top:15px;margin-top:19px;}
.mj-qa b{display:block;color:#fff;margin-bottom:7px;font-weight:600;}
.mj-qa div{color:#C4C4C8;white-space:pre-wrap;font-family:'Newsreader',Georgia,serif;font-size:16.5px;line-height:1.6;}

.mj-load{display:flex;align-items:center;gap:10px;color:var(--mute);font-size:14px;padding:16px 0;}
.mj-dot{width:7px;height:7px;background:var(--blue);animation:mjb 1.1s ease-in-out infinite;}
@keyframes mjb{0%,100%{opacity:.2;transform:scale(.7)}50%{opacity:1;transform:scale(1.25)}}
.mj-err{background:#FBEDEC;border:1px solid #E3BEBA;color:#7E2A22;padding:13px;font-size:14px;margin-top:14px;}

/* arabic */
.mj.ar{font-family:'IBM Plex Sans Arabic',ui-sans-serif,system-ui,sans-serif;}
.mj.ar h1,.mj.ar h2,.mj.ar h3,.mj.ar h4{font-family:'IBM Plex Sans Arabic',sans-serif;font-weight:700;letter-spacing:0;line-height:1.35;}
.mj.ar .mj-serif,.mj.ar .mj-tag,.mj.ar .mj-qa div{font-family:'IBM Plex Sans Arabic',sans-serif;font-size:16px;line-height:1.9;}
.mj.ar .mj-mono,.mj.ar .mj-sub,.mj.ar .mj-cell b,.mj.ar .mj-sigcell span,.mj.ar .mj-info b,.mj.ar .mj-step,.mj.ar .mj-pay,.mj.ar .mj-lead span{
  font-family:'IBM Plex Sans Arabic',sans-serif;letter-spacing:0;text-transform:none;font-size:12px;font-weight:500;}
.mj.ar .mj-q{letter-spacing:0;line-height:1.5;font-size:23px;}
.mj.ar .mj-hero h1{line-height:1.3;}
.mj.ar .mj-scale button{font-family:'IBM Plex Sans Arabic',sans-serif;}
.mj.ar .mj-lead span,.mj.ar .mj-pay{font-size:12.5px;}

/* export document */
.mj-x{background:#fff;border-top:1px solid var(--line);padding:26px 0 60px;}
.mj-x-wrap{max-width:700px;margin:0 auto;padding:0 22px;color:#0B0B0C;}
.mj-x-ar{font-family:'IBM Plex Sans Arabic',sans-serif;}
.mj-x-ar h1,.mj-x-ar h2,.mj-x-ar h3{font-family:'IBM Plex Sans Arabic',sans-serif;letter-spacing:0;line-height:1.35;font-weight:700;}
.mj-x-ar .mj-serif{font-family:'IBM Plex Sans Arabic',sans-serif;line-height:1.9;font-size:15.5px;}
.mj-x-hint{font-size:12.5px;color:var(--mute);margin-bottom:20px;}
.mj-x-head{border-bottom:3px solid #0B0B0C;padding-bottom:20px;}
.mj-x-kicker{font-family:'IBM Plex Mono',monospace;font-size:10px;letter-spacing:.17em;text-transform:uppercase;color:#76767A;}
.mj-x-ar .mj-x-kicker{font-family:'IBM Plex Sans Arabic',sans-serif;letter-spacing:0;text-transform:none;font-size:12px;}
.mj-x-h1{font-size:30px;margin:10px 0 6px;}
.mj-x-meta{font-size:12.5px;color:#76767A;margin-bottom:12px;}
.mj-x-sig{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:#D2D2CE;border:1px solid #D2D2CE;margin-top:14px;}
.mj-x-sig div{background:#fff;padding:10px;font-size:13px;}
.mj-x-sig b{display:block;font-size:10px;color:#76767A;font-weight:500;margin-bottom:3px;}
.mj-x-field{margin-top:34px;border-top:2px solid #0B0B0C;padding-top:12px;}
.mj-x-fh{font-size:24px;margin:6px 0 2px;}
.mj-x-tag{color:#4A4A4E;font-size:14.5px;margin-bottom:8px;}
.mj-x-note{background:#F1F3FE;padding:10px 12px;font-size:13.5px;margin:8px 0;}
.mj-x-note b{display:block;font-size:10.5px;color:#1440E0;margin-bottom:3px;}
.mj-x-major{border:1px solid #D2D2CE;padding:14px;margin-top:10px;break-inside:avoid;page-break-inside:avoid;}
.mj-x-mh{font-size:17px;}
.mj-x-one{font-size:13.5px;color:#57575B;margin-top:3px;}
.mj-x-kv{font-size:13.5px;margin-top:5px;}
.mj-x-kv b{font-weight:600;margin-inline-end:6px;}
.mj-x-lab{font-family:'IBM Plex Mono',monospace;font-size:9.5px;letter-spacing:.15em;text-transform:uppercase;color:#76767A;margin:12px 0 5px;}
.mj-x-ar .mj-x-lab{font-family:'IBM Plex Sans Arabic',sans-serif;letter-spacing:0;text-transform:none;font-size:11.5px;}
.mj-x-job{border-inline-start:2px solid #D2D2CE;padding:5px 10px;margin-bottom:6px;font-size:13.5px;}
.mj-x-job b{font-weight:600;}
.mj-x-job span{display:block;font-family:'IBM Plex Mono',monospace;font-size:11px;color:#76767A;margin-top:2px;}
.mj-x-ar .mj-x-job span{font-family:'IBM Plex Sans Arabic',sans-serif;font-size:12px;}
.mj-x-foot{margin-top:30px;font-size:12px;color:#76767A;border-top:1px solid #D2D2CE;padding-top:10px;}

@media print{
  .mj-noprint,.mj-langbar{display:none!important;}
  .mj{background:#fff!important;padding:0!important;}
  .mj-x{border-top:none;padding:0;}
  .mj-x-wrap{max-width:none;padding:0;}
  .mj-x-field{break-inside:auto;}
}

@media (max-width:620px){
  .mj-card{padding:20px;}.mj-q{font-size:22px;}.mj-rule{grid-template-columns:1fr;gap:3px;}
  .mj-fh{padding:18px;}.mj-fbody{padding:0 16px 22px;}.mj-cards{grid-template-columns:1fr;}
  .mj-pair{grid-template-columns:1fr;}
}
@media (prefers-reduced-motion:reduce){.mj *{animation:none!important;transition:none!important;}}
`;

const Load = ({ t }) => <div className="mj-load"><span className="mj-dot" />{t}</div>;

function Band({ answered, done, S }) {
  const N = 60;
  const left = done ? 3 : Math.round(N - (N - 8) * (answered / TOTAL_Q));
  return (
    <div className="mj-band">
      <div className="mj-bandrow">
        <span className="mj-mono">{done ? S.bandFields : S.bandOpen}</span>
        <span className="mj-mono" style={{ color: done ? "#1440E0" : undefined }}>{done ? "3" : left}</span>
      </div>
      <div className="mj-ticks">
        {Array.from({ length: N }, (_, i) => (
          <div key={i} className="mj-tick" style={{
            height: i < left ? (done ? "26px" : "18px") : "5px",
            background: i < left ? (done ? "#1440E0" : "#0B0B0C") : "#C7C7C2",
          }} />
        ))}
      </div>
    </div>
  );
}

/* --------------------------------- component -------------------------------- */

export default function MajorFinder() {
  const [lang, setLang] = useState("en");
  const [gen, setGen] = useState("m");
  const [stage, setStage] = useState("intro");
  const [log, setLog] = useState([]);
  const [q, setQ] = useState(null);
  const [pick, setPick] = useState(null);
  const [multi, setMulti] = useState([]);
  const [pairs, setPairs] = useState({});
  const [text, setText] = useState("");
  const [own, setOwn] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(null);
  const follow = useRef(false);

  const [profile, setProfile] = useState(null);
  const [fields, setFields] = useState(null);
  const [fdata, setFdata] = useState({});
  const [mcore, setMcore] = useState({});
  const [mjobs, setMjobs] = useState({});
  const [mgates, setMgates] = useState({});
  const [deep, setDeep] = useState({});
  const [plan, setPlan] = useState(null);
  const [doors, setDoors] = useState(null);
  const [openF, setOpenF] = useState(null);
  const [openM, setOpenM] = useState(null);
  const [openJ, setOpenJ] = useState(null);
  const [skips, setSkips] = useState(0);
  const [rejected, setRejected] = useState([]);
  const [xdata, setXdata] = useState({});
  const [xdoc, setXdoc] = useState({});
  const [xlang, setXlang] = useState("en");
  const [xprog, setXprog] = useState(null);
  const [xfail, setXfail] = useState(false);
  const [askText, setAskText] = useState("");
  const [askLog, setAskLog] = useState([]);
  const top = useRef(null);

  const S = T[lang];

  /* ------------------------------ language switch ----------------------------- */

  function switchTo(nextLang, nextGen) {
    const L = nextLang ?? lang, G = nextGen ?? gen;
    if (L === lang && G === gen) return;
    setLang(L); setGen(G);
    if (stage === "quiz" && q) { nextQ(log, L, G, rejected); return; }
    if (stage === "results" && log.length >= TOTAL_Q) {
      setProfile(null); setFields(null); setFdata({}); setMcore({}); setMjobs({});
      setMgates({}); setDeep({}); setPlan(null); setDoors(null);
      setOpenF(null); setOpenM(null); setOpenJ(null); setAskLog([]);
      build(log, L, G);
    }
  }

  /* --------------------------------- interview -------------------------------- */

  async function nextQ(l, L = lang, G = gen, avoid = []) {
    setBusy(true); setErr(null);
    const d = DIMENSIONS[l.length];
    try {
      const user = `${l.length === 0 ? "No transcript yet." : `Transcript so far:\n\n${tx(l)}`}

Write question ${l.length + 1} of ${TOTAL_Q}.
Kind: ${d.kind.toUpperCase()}
Grain: ${d.grain.toUpperCase()}
Topic: ${d.key}
Instruction: ${d.brief}
Suggested type: ${d.type}
${follow.current ? "Your last question already used a follow up. Go straight at this topic with no reference back." : "You may fold in one short follow up on the last answer if it was vague or surprising."}
${avoid.length ? `The student pressed "ask me a different one" on these earlier attempts at this same topic:\n${avoid.map((x, i) => `${i + 1}. ${x}`).join("\n")}\nThey are still on this topic and still have to answer it. Write a completely different question: change the angle, change the type, use more concrete everyday situations, and make the options easier to answer honestly. Do not repeat any of the above.` : ""}`;
      const j = await askJSON(INTERVIEWER(L, G), user);
      follow.current = !!j.usedFollowUp;
      setQ({ ...j, key: d.key });
      setPick(null); setMulti([]); setPairs({}); setText(""); setOwn("");
    } catch (e) { setErr(T[L].errGeneric); }
    finally { setBusy(false); }
  }

  function submit(v) {
    const full = own.trim() ? `${v}. Own words: ${own.trim()}` : v;
    const l = [...log, { key: q.key, question: q.question, answer: full }];
    setLog(l);
    if (top.current) top.current.scrollIntoView({ behavior: "smooth", block: "start" });
    setSkips(0); setRejected([]);
    if (l.length >= TOTAL_Q) build(l); else nextQ(l);
  }

  /* Skipping never advances the counter. It swaps in a different question on the
     same topic, so 18 answers are always 18 answers. */
  function reask() {
    if (!q || skips >= 3) return;
    const next = [...rejected, q.question];
    setRejected(next); setSkips(skips + 1);
    nextQ(log, lang, gen, next);
  }

  /* ---------------------------------- results --------------------------------- */

  async function build(l, L = lang, G = gen) {
    setStage("building"); setErr(null);
    const A = ANALYST(L, G);
    try {
      const t = tx(l);
      const p = await askJSON(A, `Transcript:\n\n${t}\n\nWrite a read that could only have been written about this student. Return ONLY JSON:
{"headline":"7 to 11 words, sharp and true","summary":"3 sentences addressed to the student as you: what pulls you, how you think, and the tension inside your answers","signals":[{"label":"2 to 3 word axis","value":"5 to 9 word verdict"}]}
Exactly 6 signals.`);
      setProfile(p);

      const f = await askJSON(A, `Transcript:\n\n${t}\n\nStudent read: ${JSON.stringify(p)}

Name the 3 FIELDS this student belongs in. A field is a territory of work, not a major and not a job title. Give it a real name a person would use, for example "Flight and propulsion", "Bodies and clinical care", "Language, law and argument", "Materials and how things are made", "Money, risk and incentives", "Built environment and cities".

Rules: the three must be genuinely different from each other, not three names for the same thing. At least one must be something the student showed pull toward without naming it. Base every one on specific answers given.

Return ONLY JSON:
[{"field":"the name","tagline":"one line on what this territory is about","why":"2 sentences, addressed to the student as you, quoting specific things you said"}]`);
      setFields(f);
      setStage("results");
      f.forEach((x) => loadField(l, x.field, L, G));
      loadPlan(l, f, L, G);
      loadDoors(l, f, L, G);
    } catch (e) { setErr("Could not build the results."); setStage("building"); }
  }

  async function loadField(l, field, L = lang, G = gen) {
    setFdata((d) => ({ ...d, [field]: "loading" }));
    try {
      const j = await askJSON(ANALYST(L, G), `Student transcript:\n\n${tx(l)}\n\nField: ${field}

List the undergraduate majors that live inside this field. Include the obvious ones and at least two the student probably has not thought of. Use real major names offered at US universities, and order them by fit for this student.

Return ONLY JSON:
{"socal":"2 sentences on what this field looks like in Southern California specifically, naming real places or employers",
"majors":[{"name":"exact major name","one":"8 to 14 words on what separates it from the others here"}]}
5 majors.`);
      setFdata((d) => ({ ...d, [field]: j }));
    } catch (e) { setFdata((d) => ({ ...d, [field]: "error" })); }
  }

  function loadMajor(major) {
    if (mcore[major]) return;
    const A = ANALYST(lang, gen);
    setMcore((s) => ({ ...s, [major]: "loading" }));
    setMjobs((s) => ({ ...s, [major]: "loading" }));
    setMgates((s) => ({ ...s, [major]: "loading" }));

    askJSON(A, `Major: ${major}. Return ONLY JSON, concise, no filler:
{"what":"2 sentences on what you actually study, concrete",
"math":"the real math ceiling, name the courses","load":"honest shape of the workload","filter":"the specific course that pushes people out",
"courses":[{"name":"real course title","what":"6 to 9 words on what you do in it"}],
"wrongFor":"one blunt sentence on who should not pick this"}
4 courses.`)
      .then((j) => setMcore((s) => ({ ...s, [major]: j })))
      .catch(() => setMcore((s) => ({ ...s, [major]: "error" })));

    askJSON(A, `Major: ${major}. Return ONLY JSON: the 4 jobs people most commonly get with just this bachelor's degree, no grad school, in or near Southern California. Most common first. Realistic current pay.
{"jobs":[{"title":"specific job title","what":"one sentence on what the work actually is day to day","entry":"$XX,000","mid":"$XXX,000","odds":"a few words on how hard it is to land"}]}`)
      .then((j) => setMjobs((s) => ({ ...s, [major]: j.jobs || j })))
      .catch(() => setMjobs((s) => ({ ...s, [major]: "error" })));

    askJSON(A, `Major: ${major}. Return ONLY JSON: the 3 doors this bachelor's degree opens through a specific test, license, or graduate program. Include the non obvious ones, not only the famous one. Be concrete about the test name and the years.
{"gates":[{"test":"the exam or license, e.g. MCAT","program":"the program and how many years","reality":"one honest line on GPA, cost, and how competitive it is","leadsTo":[{"title":"job title","what":"8 to 14 words on the work","pay":"$XXX,000"}]}]}
2 jobs per gate. Be concise.`)
      .then((j) => setMgates((s) => ({ ...s, [major]: j.gates || j })))
      .catch(() => setMgates((s) => ({ ...s, [major]: "error" })));
  }

  async function loadDeep(major, title) {
    const k = major + "|" + title;
    if (deep[k]) return;
    setDeep((s) => ({ ...s, [k]: "loading" }));
    try {
      const j = await askJSON(ANALYST(lang, gen), `Job: ${title}, reached through ${major}. Student transcript:\n\n${tx(log)}

Tell the truth, including what recruiters leave out. Return ONLY JSON:
{"day":"4 sentences on a real Tuesday: actual tasks, tools, who you talk to",
"years":"what years 1, 3 and 5 look like by title","pay":"what moves the number up and what caps it",
"thrive":"who is genuinely good at this","quit":"who leaves and why","myth":"the most common wrong idea about this job",
"where":"where in Southern California this work actually happens",
"forYou":"one honest sentence addressed to the student as you, on whether this fits based on your answers"}`);
      setDeep((s) => ({ ...s, [k]: j }));
    } catch (e) { setDeep((s) => ({ ...s, [k]: "error" })); }
  }

  async function loadPlan(l, f, L = lang, G = gen) {
    try {
      setPlan(await askJSON(ANALYST(L, G), `Transcript:\n\n${tx(l)}\n\nFields: ${f.map((x) => x.field).join(", ")}

Return ONLY JSON, concise:
{"firstYear":[{"course":"specific first year course","why":"7 to 12 words on which doors it keeps open"}],
"switching":"3 sentences on what changing majors actually costs, when the real deadline is, and which direction is hardest to switch into late",
"gutCheck":"2 sentences, addressed to the student as you, telling them to notice which field they were secretly hoping for and why that reaction is data",
"truth":"2 blunt sentences on how much a major really determines a career"}
5 first year courses that serve all three fields at once.`));
    } catch (e) { setPlan("error"); }
  }

  /* One request for four careers was the largest single response in the app and
     the most likely to be cut off, and losing it lost the whole section. Now the
     model names them first in a tiny call, then each is fetched on its own. Any
     one failing costs that one card. */
  async function loadDoors(l, f, L = lang, G = gen) {
    const A = ANALYST(L, G);
    setDoors(null);
    const names = await safe(A, `Transcript:\n\n${tx(l)}\n\nFields: ${f.map((x) => x.field).join(", ")}

Name exactly 4 careers this student has almost certainly never considered but that genuinely fit the answers given, and that are reachable from Southern California. Include at least one that sounds unreachable but is not, for example astronaut, airline pilot, air traffic controller, forensic scientist, ride engineer, marine mammal vet, wildland fire behavior analyst, patent attorney.

Return ONLY JSON, nothing else: {"titles":["career","career","career","career"]}`, 400);

    const list = (names && (names.titles || names)) || [];
    if (!Array.isArray(list) || !list.length) { setDoors("error"); return; }

    const filled = await Promise.all(list.slice(0, 4).map(async (title) => {
      const j = await safe(A, `Career: ${title}. For a student in Southern California. Keep every value short. Return ONLY JSON:
{"what":"one sentence on the actual work, under 20 words",
"route":"the concrete path in under 25 words: what to major in, what test or license, how many years",
"pay":"$XXX,000","real":"under 14 words on who actually gets in"}`, 500);
      return j ? { title, ...j } : { title, what: "", route: "", pay: "", real: "" };
    }));
    setDoors(filled.filter((d) => d.route));
  }

  /* Builds one complete document in one language. Every request is failure
     tolerant: a piece that does not come back is simply absent from the page and
     never blocks the rest. The counter comes from a task list decided up front,
     so it always moves and always ends. */

  async function fetchDoc(L, tick) {
    const A = ANALYST(L, gen);
    const t = tx(log);
    const same = L === lang;

    let prof = same ? profile : null;
    let flds = same && Array.isArray(fields) ? fields : null;

    if (!prof) {
      prof = await safe(A, `Transcript:\n\n${t}\n\nWrite a read that could only have been written about this student. Return ONLY JSON:
{"headline":"7 to 11 words, sharp and true","summary":"3 sentences addressed to the student as you: what pulls you, how you think, and the tension inside your answers","signals":[{"label":"2 to 3 word axis","value":"5 to 9 word verdict"}]}
Exactly 6 signals.`);
      tick();
    }
    if (!prof) return null;

    if (!flds) {
      flds = await safe(A, `Transcript:\n\n${t}\n\nStudent read: ${JSON.stringify(prof)}

Name the 3 FIELDS this student belongs in. A field is a territory of work, not a major and not a job title. The three must be genuinely different from each other. Base every one on specific answers given.

Return ONLY JSON:
[{"field":"the name","tagline":"one line on what this territory is about","why":"2 sentences, addressed to the student as you, quoting specific things you said"}]`);
      tick();
    }
    if (!Array.isArray(flds) || !flds.length) return null;

    const fieldDocs = await Promise.all(flds.map(async (f) => {
      const have = same ? fdata[f.field] : null;
      if (have && have !== "loading" && have !== "error") { tick(); return { ...f, socal: have.socal, majors: have.majors || [] }; }
      const j = await safe(A, `Student transcript:\n\n${t}\n\nField: ${f.field}

List the undergraduate majors inside this field, ordered by fit for this student. Real major names at US universities. Return ONLY JSON:
{"socal":"2 sentences on this field in Southern California, naming real employers",
"majors":[{"name":"exact major name","one":"8 to 14 words on what separates it"}]}
5 majors.`);
      tick();
      return { ...f, socal: (j && j.socal) || "", majors: (j && j.majors) || [] };
    }));

    /* Two calls per major. One combined call kept hitting the token ceiling and
       the gateways got cut, which are the whole point of that page. */
    const allMajors = fieldDocs.flatMap((f) => f.majors.map((m) => m.name));
    await Promise.all(allMajors.map(async (name) => {
      const key = L + "|" + name;
      if (xdata[key] && xdata[key] !== "error") { tick(); tick(); return; }

      const core = await safe(A, `Major: ${name}. Keep every value short or the response gets cut off. Return ONLY JSON:
{"what":"2 short sentences on what you actually study",
"math":"the math ceiling, under 12 words","load":"the workload shape, under 12 words",
"filter":"the course that pushes people out, under 10 words",
"courses":[{"name":"real course title","what":"under 9 words on what you do in it"}],
"wrongFor":"one blunt sentence on who should not pick this",
"jobs":[{"title":"job title","what":"under 16 words on the work","entry":"$XX,000","mid":"$XXX,000","odds":"under 6 words"}]}
4 courses, 3 jobs.`);
      tick();

      const gates = await safe(A, `Major: ${name}. The doors this bachelor's opens through a specific test, license, or graduate program. Include a non obvious one, not only the famous one. Keep every value short. Return ONLY JSON:
{"gates":[{"test":"exam or license","program":"program and years, under 10 words","reality":"under 16 words on GPA, cost and competitiveness","leadsTo":[{"title":"job title","pay":"$XXX,000"}]}]}
3 gates, 2 jobs per gate.`, 800);
      tick();

      if (core || gates) setXdata((d) => ({ ...d, [key]: { ...(core || {}), gates: (gates && (gates.gates || gates)) || [] } }));
      else setXdata((d) => ({ ...d, [key]: "error" }));
    }));

    let drs = same && Array.isArray(doors) && doors.length ? doors : null;
    if (!drs) {
      const names = await safe(A, `Transcript:\n\n${t}\n\nFields: ${flds.map((x) => x.field).join(", ")}

Name exactly 4 careers this student has almost certainly never considered but that genuinely fit, reachable from Southern California. Include one that sounds unreachable but is not.
Return ONLY JSON: {"titles":["career","career","career","career"]}`, 400);
      const list = (names && (names.titles || names)) || [];
      const got = Array.isArray(list) ? await Promise.all(list.slice(0, 4).map(async (title) => {
        const j = await safe(A, `Career: ${title}. For a student in Southern California. Keep values short. Return ONLY JSON:
{"what":"one sentence, under 20 words","route":"under 25 words: major, test or license, years","pay":"$XXX,000","real":"under 14 words on who gets in"}`, 500);
        return j ? { title, ...j } : null;
      })) : [];
      drs = got.filter(Boolean);
      tick();
    }

    let pln = same && plan && plan !== "error" ? plan : null;
    if (!pln) {
      pln = await safe(A, `Transcript:\n\n${t}\n\nFields: ${flds.map((x) => x.field).join(", ")}

Return ONLY JSON, concise:
{"firstYear":[{"course":"specific first year course","why":"7 to 12 words on which doors it keeps open"}],
"switching":"3 sentences on what changing majors costs and when the real deadline is",
"gutCheck":"2 sentences, addressed to the student as you, on noticing which field you were secretly hoping for",
"truth":"2 blunt sentences on how much a major really determines a career"}
5 first year courses that serve all three fields at once.`);
      tick();
    }

    return { profile: prof, fields: fieldDocs, doors: drs || [], plan: pln };
  }

  async function exportLang(L) {
    if (xdoc[L]) { setXlang(L); setStage("export"); if (top.current) top.current.scrollIntoView({ block: "start" }); return; }

    const same = L === lang;
    const known = same && Array.isArray(fields)
      ? fields.reduce((n, f) => {
          const fd = fdata[f.field];
          return n + (fd && fd !== "loading" && fd !== "error" ? (fd.majors || []).length : 5);
        }, 0)
      : 15;
    const total = (same ? 0 : 2) + 3 + known * 2 + 2;
    let done = 0;
    setXprog({ done: 0, total });
    const tick = () => { done++; setXprog({ done: Math.min(done, total), total }); };

    setXfail(false);
    try {
      const doc = await fetchDoc(L, tick);
      if (!doc) { setXfail(true); return; }
      setXdoc((d) => ({ ...d, [L]: doc }));
      setXlang(L); setStage("export");
      if (top.current) top.current.scrollIntoView({ block: "start" });
    } catch (e) { setXfail(true); }
    finally { setXprog(null); }
  }

  async function submitAsk() {
    const question = askText.trim(); if (!question) return;
    setAskText(""); setAskLog((x) => [...x, { q: question, a: null }]);
    try {
      const a = await raw(ANALYST(lang, gen), `Transcript:\n\n${tx(log)}\n\nFields: ${(fields || []).map((f) => f.field).join(", ")}\n\nTheir question: "${question}"\n\nAnswer in under 150 words, plain text, no markdown, no em dashes. Specific and honest, reference the actual answers where useful.`);
      setAskLog((x) => x.map((y, i) => (i === x.length - 1 ? { ...y, a } : y)));
    } catch (e) {
      setAskLog((x) => x.map((y, i) => (i === x.length - 1 ? { ...y, a: "..." } : y)));
    }
  }

  const ready = !q ? false
    : q.type === "multi" || q.type === "cards" ? multi.length > 0
    : q.type === "pairs" ? Object.keys(pairs).length === (q.pairs || []).length
    : q.type === "text" ? text.trim().length > 1
    : pick !== null;

  function answerValue() {
    if (q.type === "cards") return multi.map((i) => q.cards[i].title).join("; ");
    if (q.type === "multi") return multi.map((i) => q.options[i].label).join("; ");
    if (q.type === "choice") return pick !== null ? q.options[pick].label : "Nothing fit";
    if (q.type === "pairs") return (q.pairs || []).map((p, i) => `${pairs[i] === "b" ? p.b : p.a} over ${pairs[i] === "b" ? p.a : p.b}`).join("; ");
    if (q.type === "scale") return `${pick} out of 5 where 1 is ${q.scale?.low} and 5 is ${q.scale?.high}`;
    return text.trim();
  }

  const LangBar = (
    <div className="mj-langbar">
      <div className="mj-langin">
        <button className={`mj-lg ${lang === "en" ? "on" : ""}`} onClick={() => switchTo("en")}>EN</button>
        <button className={`mj-lg ${lang === "ar" ? "on" : ""}`} onClick={() => switchTo("ar")}>عربي</button>
        {lang === "ar" && (
          <>
            <span className="mj-gsep" />
            <button className={`mj-lg ${gen === "m" ? "on" : ""}`} onClick={() => switchTo(null, "m")}>أنتَ</button>
            <button className={`mj-lg ${gen === "f" ? "on" : ""}`} onClick={() => switchTo(null, "f")}>أنتِ</button>
          </>
        )}
      </div>
    </div>
  );

  /* ---------------------------------- render --------------------------------- */

  return (
    <div className={`mj ${lang === "ar" ? "ar" : ""}`} dir={S.dir} lang={lang}>
      <style>{CSS}</style>
      {LangBar}
      <div ref={top} />

      {stage === "export" && xdoc[xlang] ? (
        (() => {
          const doc = xdoc[xlang];
          const L = T[xlang];
          const other = xlang === "en" ? "ar" : "en";
          return (
            <div className="mj-x" dir={L.dir} lang={xlang}>
              <div className={`mj-x-wrap ${xlang === "ar" ? "mj-x-ar" : ""}`}>
                <div className="mj-act mj-noprint" style={{ marginTop: 0, marginBottom: 10 }}>
                  <button className="mj-btn" onClick={() => window.print()}>{L.savePdf}</button>
                  {xprog
                    ? <Load t={L.exportBuilding(xprog.done, xprog.total)} />
                    : <button className="mj-link" onClick={() => exportLang(other)}>{other === "ar" ? S.exportAr : S.exportEn}</button>}
                  <button className="mj-link" onClick={() => setStage("results")}>{L.backToResults}</button>
                </div>
                <div className="mj-x-hint mj-noprint">{L.printHint}</div>

                <div className="mj-x-head">
                  <div className="mj-x-kicker">{L.docTitle}</div>
                  <h1 className="mj-x-h1">{doc.profile.headline}</h1>
                  <div className="mj-x-meta">{L.forStudent}</div>
                  <p className="mj-serif">{doc.profile.summary}</p>
                  <div className="mj-x-sig">
                    {(doc.profile.signals || []).map((sg, i) => (
                      <div key={i}><b>{sg.label}</b>{sg.value}</div>
                    ))}
                  </div>
                </div>

                {(doc.fields || []).map((f, fi) => (
                  <div className="mj-x-field" key={fi}>
                    <div className="mj-x-kicker">{L.field} {String(fi + 1).padStart(2, "0")}</div>
                    <h2 className="mj-x-fh">{f.field}</h2>
                    <div className="mj-x-tag">{f.tagline}</div>
                    <p className="mj-serif">{f.why}</p>
                    {f.socal && <div className="mj-x-note"><b>{L.inSocal}</b>{f.socal}</div>}

                    {(f.majors || []).map((m, mi) => {
                      const x = xdata[xlang + "|" + m.name];
                      return (
                        <div className="mj-x-major" key={mi}>
                          <h3 className="mj-x-mh">{m.name}</h3>
                          <div className="mj-x-one">{m.one}</div>
                          {(!x || x === "error") && <div className="mj-x-one">{L.notLoaded}</div>}
                          {x && x !== "error" && (
                            <>
                              <p className="mj-serif" style={{ margin: "8px 0" }}>{x.what}</p>
                              <div className="mj-x-kv"><b>{L.mathCeiling}</b>{x.math}</div>
                              {x.load && <div className="mj-x-kv"><b>{L.workload}</b>{x.load}</div>}
                              <div className="mj-x-kv"><b>{L.filterCourse}</b>{x.filter}</div>
                              {(x.courses || []).length > 0 && (
                                <>
                                  <div className="mj-x-lab">{L.courses}</div>
                                  <ul className="mj-list mj-serif" style={{ fontSize: 13.5 }}>
                                    {x.courses.map((c, ci) => <li key={ci}><strong>{c.name}</strong>, {c.what}</li>)}
                                  </ul>
                                </>
                              )}
                              <div className="mj-x-lab">{L.straightOut}</div>
                              {(x.jobs || []).map((j, ji) => (
                                <div className="mj-x-job" key={ji}>
                                  <b>{j.title}</b> {j.what}
                                  <span>{L.startPay} {j.entry} / {L.midPay} {j.mid}{j.odds ? ` / ${L.odds} ${j.odds}` : ""}</span>
                                </div>
                              ))}
                              {(x.gates || []).length > 0 && <div className="mj-x-lab">{L.withOneTest}</div>}
                              {(x.gates || []).map((g, gi) => (
                                <div className="mj-x-job" key={gi}>
                                  <b>{g.test}</b> {g.program}
                                  <span>{(g.leadsTo || []).map((t2) => `${t2.title} ${t2.pay}`).join("  /  ")}</span>
                                  {g.reality && <span>{g.reality}</span>}
                                </div>
                              ))}
                              {x.wrongFor && <div className="mj-x-kv" style={{ marginTop: 10 }}><b>{L.skipIfShort}</b>{x.wrongFor}</div>}
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}

                {Array.isArray(doc.doors) && doc.doors.length > 0 && (
                  <div className="mj-x-field">
                    <div className="mj-x-kicker">{L.secDoors}</div>
                    {doc.doors.map((d, i) => (
                      <div className="mj-x-major" key={i}>
                        <h3 className="mj-x-mh">{d.title}</h3>
                        <p className="mj-serif" style={{ margin: "6px 0" }}>{d.what}</p>
                        <div className="mj-x-kv"><b>{L.route}</b>{d.route}</div>
                        <div className="mj-x-kv"><b>{L.payL}</b>{d.pay}</div>
                        <div className="mj-x-kv"><b>{L.realityL}</b>{d.real}</div>
                      </div>
                    ))}
                  </div>
                )}

                {doc.plan && (
                  <div className="mj-x-field">
                    <div className="mj-x-kicker">{L.secBefore}</div>
                    <div className="mj-x-major">
                      <h3 className="mj-x-mh">{L.firstYearH}</h3>
                      <ul className="mj-list mj-serif">
                        {(doc.plan.firstYear || []).map((c, i) => <li key={i}><strong>{c.course}</strong>, {c.why}</li>)}
                      </ul>
                    </div>
                    <div className="mj-x-major"><h3 className="mj-x-mh">{L.pickWrong}</h3><p className="mj-serif">{doc.plan.switching}</p></div>
                    <div className="mj-x-major"><h3 className="mj-x-mh">{L.gutCheck}</h3><p className="mj-serif">{doc.plan.gutCheck}</p></div>
                    <div className="mj-x-major"><h3 className="mj-x-mh">{L.nobodySays}</h3><p className="mj-serif">{doc.plan.truth}</p></div>
                  </div>
                )}

                <div className="mj-x-foot">{L.caveat}</div>
              </div>
            </div>
          );
        })()
      ) : stage === "results" && profile ? (
        <>
          <div className="mj-top">
            <div className="mj-w">
              <Band answered={TOTAL_Q} done S={S} />
              <h1>{profile.headline}</h1>
              <p className="mj-serif">{profile.summary}</p>
              <div className="mj-sig">
                {(profile.signals || []).map((s, i) => (
                  <div className="mj-sigcell" key={i}><span>{s.label}</span><b>{s.value}</b></div>
                ))}
              </div>
            </div>
          </div>

          <div className="mj-w">
            <div className="mj-sec"><h2>{S.secFields}</h2><span className="mj-mono">{S.openOne}</span></div>

            {(fields || []).map((f, fi) => {
              const fd = fdata[f.field], open = openF === f.field;
              return (
                <div className="mj-field" key={fi}>
                  <button className="mj-fh" onClick={() => setOpenF(open ? null : f.field)}>
                    <span className="mj-mono">{S.field} {String(fi + 1).padStart(2, "0")}</span>
                    <h3>{f.field}</h3>
                    <div className="mj-tag">{f.tagline}</div>
                    <div className="mj-mono" style={{ marginTop: 13, color: "#1440E0" }}>
                      {open ? S.close : S.majorsInside}
                    </div>
                  </button>

                  {open && (
                    <div className="mj-fbody">
                      <div className="mj-sub">{S.whyYou}</div>
                      <p className="mj-p mj-serif">{f.why}</p>

                      {fd === "loading" && <Load t={S.loadMajors} />}
                      {fd === "error" && <div className="mj-err">{S.didNotLoad}</div>}
                      {fd && fd !== "loading" && fd !== "error" && (
                        <>
                          <div className="mj-sub">{S.inSocal}</div>
                          <div className="mj-socal">{fd.socal}</div>

                          <div className="mj-sub">{S.majorsInField}</div>
                          <div className="mj-mlist">
                            {(fd.majors || []).map((m, mi) => {
                              const isOpen = openM === m.name;
                              const core = mcore[m.name], jobs = mjobs[m.name], gates = mgates[m.name];
                              return (
                                <div key={mi}>
                                  <button className={`mj-mrow ${isOpen ? "on" : ""}`}
                                    onClick={() => { const n = isOpen ? null : m.name; setOpenM(n); if (n) loadMajor(m.name); }}>
                                    <strong>{m.name}</strong>
                                    <p>{m.one}</p>
                                  </button>

                                  {isOpen && (
                                    <div className="mj-panelin">
                                      {core === "loading" && <Load t={S.loadMajor} />}
                                      {core && core !== "loading" && core !== "error" && (
                                        <>
                                          <div className="mj-sub">{S.whatStudy}</div>
                                          <p className="mj-p mj-serif">{core.what}</p>
                                          <div className="mj-grid">
                                            <div className="mj-cell"><b>{S.mathCeiling}</b>{core.math}</div>
                                            <div className="mj-cell"><b>{S.workload}</b>{core.load}</div>
                                            <div className="mj-cell"><b>{S.filterCourse}</b>{core.filter}</div>
                                          </div>
                                          <div className="mj-sub">{S.classesInside}</div>
                                          <ul className="mj-list mj-serif">
                                            {(core.courses || []).map((c, ci) => <li key={ci}><strong>{c.name}</strong>, {c.what}</li>)}
                                          </ul>
                                        </>
                                      )}

                                      <div className="mj-sub">{S.jobsOut}</div>
                                      {jobs === "loading" && <Load t={S.loadPay} />}
                                      {Array.isArray(jobs) && jobs.map((j, ji) => {
                                        const k = m.name + "|" + j.title, dd = deep[k], jo = openJ === k;
                                        return (
                                          <div className="mj-job" key={ji}>
                                            <button className="mj-jh" onClick={() => { const n = jo ? null : k; setOpenJ(n); if (n) loadDeep(m.name, j.title); }}>
                                              <strong>{j.title}</strong>
                                              <p>{j.what}</p>
                                              <div className="mj-pay">
                                                <span><i>{S.startPay}</i> {j.entry}</span>
                                                <span><i>{S.midPay}</i> {j.mid}</span>
                                                <span><i>{S.odds}</i> {j.odds}</span>
                                              </div>
                                            </button>
                                            {jo && (
                                              <div className="mj-deep">
                                                {dd === "loading" && <Load t={S.loadHonest} />}
                                                {dd && dd !== "loading" && dd !== "error" && (
                                                  <>
                                                    <div className="mj-sub">{S.realTuesday}</div>
                                                    <p className="mj-p mj-serif">{dd.day}</p>
                                                    <div className="mj-grid">
                                                      <div className="mj-cell"><b>{S.years135}</b>{dd.years}</div>
                                                      <div className="mj-cell"><b>{S.movesPay}</b>{dd.pay}</div>
                                                      <div className="mj-cell"><b>{S.goodAtIt}</b>{dd.thrive}</div>
                                                      <div className="mj-cell"><b>{S.whoLeaves}</b>{dd.quit}</div>
                                                      <div className="mj-cell"><b>{S.theMyth}</b>{dd.myth}</div>
                                                      <div className="mj-cell"><b>{S.whereNear}</b>{dd.where}</div>
                                                    </div>
                                                    <div className="mj-sub">{S.forYou}</div>
                                                    <p className="mj-p mj-serif">{dd.forYou}</p>
                                                  </>
                                                )}
                                              </div>
                                            )}
                                          </div>
                                        );
                                      })}

                                      <div className="mj-sub">{S.doorsTest}</div>
                                      {gates === "loading" && <Load t={S.loadGates} />}
                                      {Array.isArray(gates) && gates.map((g, gi) => (
                                        <div className="mj-gate" key={gi}>
                                          <div className="mj-chain">
                                            <span className="mj-step">{m.name}</span>
                                            <span className="mj-arrow">{lang === "ar" ? "إلى" : "to"}</span>
                                            <span className="mj-step test">{g.test}</span>
                                            <span className="mj-arrow">{lang === "ar" ? "إلى" : "to"}</span>
                                            <span className="mj-step">{g.program}</span>
                                          </div>
                                          <div className="mj-leads">
                                            {(g.leadsTo || []).map((x, xi) => (
                                              <div className="mj-lead" key={xi}>
                                                <b>{x.title}</b>, {x.what}
                                                <span>{x.pay}</span>
                                              </div>
                                            ))}
                                          </div>
                                          <div className="mj-note2">{g.reality}</div>
                                        </div>
                                      ))}
                                      {Array.isArray(gates) && <div className="mj-caveat">{S.caveat}</div>}

                                      {core && core !== "loading" && core !== "error" && (
                                        <><div className="mj-sub">{S.skipIf}</div><p className="mj-p mj-serif">{core.wrongFor}</p></>
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="mj-sec"><h2>{S.secDoors}</h2></div>
            {!doors && <Load t={S.findingDoors} />}
            {(doors === "error" || (Array.isArray(doors) && doors.length === 0)) && (
              <div className="mj-panel">
                <div className="mj-err">{S.didNotLoad}</div>
                <div style={{ marginTop: 12 }}>
                  <button className="mj-link" onClick={() => loadDoors(log, fields)}>{S.retry}</button>
                </div>
              </div>
            )}
            {Array.isArray(doors) && doors.length > 0 && (
              <div className="mj-panel">
                {doors.map((d, i) => (
                  <div key={i} style={{ paddingBottom: 16, marginBottom: 16, borderBottom: i === doors.length - 1 ? "none" : "1px solid #D2D2CE" }}>
                    <h3 style={{ fontSize: 18 }}>{d.title}</h3>
                    <p className="mj-serif" style={{ margin: "7px 0 9px" }}>{d.what}</p>
                    <div className="mj-socal" style={{ fontSize: 14.5 }}><strong>{S.route}:</strong> {d.route}</div>
                    <div className="mj-pay" style={{ marginTop: 9 }}>
                      <span><i>{S.payL}</i> {d.pay}</span><span><i>{S.realityL}</i> {d.real}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mj-sec"><h2>{S.secBefore}</h2></div>
            {!plan && <Load t={S.workingFirstYear} />}
            {plan && plan !== "error" && (
              <>
                <div className="mj-panel">
                  <h3>{S.firstYearH}</h3>
                  <p className="mj-serif" style={{ color: "var(--mute)", marginTop: 0 }}>{S.firstYearP}</p>
                  <ul className="mj-list mj-serif" style={{ marginTop: 14 }}>
                    {(plan.firstYear || []).map((c, i) => <li key={i}><strong>{c.course}</strong>, {c.why}</li>)}
                  </ul>
                </div>
                <div className="mj-panel"><h3>{S.pickWrong}</h3><p className="mj-serif">{plan.switching}</p></div>
                <div className="mj-panel"><h3>{S.gutCheck}</h3><p className="mj-serif">{plan.gutCheck}</p></div>
                <div className="mj-panel"><h3>{S.nobodySays}</h3><p className="mj-serif">{plan.truth}</p></div>
              </>
            )}

            <div className="mj-ask">
              <h3>{S.argueH}</h3>
              <p>{S.argueP}</p>
              <textarea value={askText} onChange={(e) => setAskText(e.target.value)} placeholder={S.arguePh} />
              <div><button className="mj-btn" onClick={submitAsk} disabled={!askText.trim()}>{S.ask}</button></div>
              {askLog.map((x, i) => <div className="mj-qa" key={i}><b>{x.q}</b>{x.a ? <div>{x.a}</div> : <Load t={S.thinking} />}</div>)}
            </div>

            <div className="mj-panel mj-noprint" style={{ marginTop: 30 }}>
              <h3>{S.exportH}</h3>
              <p className="mj-serif" style={{ color: "var(--mute)", marginTop: 0 }}>{S.exportNote}</p>
              {xprog
                ? <Load t={S.exportBuilding(xprog.done, xprog.total)} />
                : (
                  <>
                    {xfail && <div className="mj-err" style={{ marginBottom: 10 }}>{S.exportFailed}</div>}
                    <div style={{ display: "flex", gap: 10, marginTop: 8, flexWrap: "wrap" }}>
                      <button className="mj-btn" onClick={() => exportLang("en")}>{S.exportEn}</button>
                      <button className="mj-btn" onClick={() => exportLang("ar")}>{S.exportAr}</button>
                    </div>
                  </>
                )}
            </div>

            <div className="mj-act">
              <button className="mj-link" onClick={() => {
                setStage("intro"); setLog([]); setQ(null); setProfile(null); setFields(null); setFdata({});
                setMcore({}); setMjobs({}); setMgates({}); setDeep({}); setPlan(null); setDoors(null);
                setOpenF(null); setOpenM(null); setOpenJ(null); setAskLog([]);
                setSkips(0); setRejected([]); setXdata({}); setXdoc({}); setXprog(null); setXfail(false); follow.current = false;
              }}>{S.startOver}</button>
            </div>
          </div>
        </>
      ) : (
        <div className="mj-w">
          {stage === "intro" && (
            <div className="mj-hero">
              <Band answered={0} S={S} />
              <h1>{S.heroH1}</h1>
              <p className="mj-lede mj-serif">{S.heroLede}</p>
              <div className="mj-rules">
                {S.rules.map((r, i) => (
                  <div className="mj-rule" key={i}><span className="mj-mono">{r[0]}</span><p>{r[1]}</p></div>
                ))}
              </div>
              <div style={{ marginTop: 30 }}>
                <button className="mj-btn" onClick={() => { setStage("quiz"); nextQ([]); }}>{S.start}</button>
              </div>
            </div>
          )}

          {(stage === "quiz" || stage === "building") && (
            <>
              <Band answered={log.length} S={S} />
              <div className="mj-count">
                <span className="mj-mono">{stage === "building" ? S.readingBack : S.qOf(Math.min(log.length + 1, TOTAL_Q))}</span>
                <span className="mj-mono">{q?.topic || ""}</span>
              </div>

              {stage === "building" ? (
                <div className="mj-card">
                  <h2 style={{ fontSize: 24 }}>{S.allDone}</h2>
                  <Load t={S.workingOut} />
                  {err && <div className="mj-err">{err}</div>}
                </div>
              ) : busy ? (
                <div className="mj-card"><Load t={log.length ? S.writingNext : S.starting} /></div>
              ) : !q ? (
                <div className="mj-card">
                  {err && <div className="mj-err">{err}</div>}
                  <button className="mj-btn" onClick={() => nextQ(log)}>{S.retry}</button>
                </div>
              ) : (
                <div className="mj-card">
                  {q.read && <div className="mj-read">{q.read}</div>}
                  <div className="mj-q">{q.question}</div>
                  {q.note && <div className="mj-note">{q.note}</div>}
                  {q.info && <div className="mj-info"><b>{S.worthKnowing}</b>{q.info}</div>}

                  {q.type === "cards" && (
                    <>
                      <div className="mj-mono mj-hint">{S.hintCards}</div>
                      <div className="mj-cards">
                        {(q.cards || []).map((c, i) => (
                          <button key={i} className={`mj-ccard ${multi.includes(i) ? "on" : ""}`}
                            onClick={() => setMulti((m) => m.includes(i) ? m.filter((x) => x !== i) : [...m, i])}>
                            <strong>{c.title}</strong><span>{c.body}</span>
                          </button>
                        ))}
                      </div>
                    </>
                  )}

                  {q.type === "multi" && (
                    <>
                      <div className="mj-mono mj-hint">{S.hintMulti}</div>
                      <div className="mj-opts">
                        {(q.options || []).map((o, i) => (
                          <button key={i} className={`mj-opt ${multi.includes(i) ? "on" : ""}`}
                            onClick={() => setMulti((m) => m.includes(i) ? m.filter((x) => x !== i) : [...m, i])}>
                            <span className="mj-mark" /><span>{o.label}{o.sub && <em>{o.sub}</em>}</span>
                          </button>
                        ))}
                      </div>
                    </>
                  )}

                  {q.type === "choice" && (
                    <>
                      <div className="mj-mono mj-hint">{S.hintChoice}</div>
                      <div className="mj-opts">
                        {(q.options || []).map((o, i) => (
                          <button key={i} className={`mj-opt rnd ${pick === i ? "on" : ""}`} onClick={() => setPick(i)}>
                            <span className="mj-mark" /><span>{o.label}{o.sub && <em>{o.sub}</em>}</span>
                          </button>
                        ))}
                      </div>
                    </>
                  )}

                  {q.type === "pairs" && (
                    <>
                      <div className="mj-mono mj-hint">{S.hintPairs}</div>
                      <div style={{ marginTop: 11 }}>
                        {(q.pairs || []).map((p, i) => (
                          <div className="mj-pair" key={i}>
                            <button className={`mj-pairbtn ${pairs[i] === "a" ? "on" : ""}`} onClick={() => setPairs((s) => ({ ...s, [i]: "a" }))}>{p.a}</button>
                            <button className={`mj-pairbtn ${pairs[i] === "b" ? "on" : ""}`} onClick={() => setPairs((s) => ({ ...s, [i]: "b" }))}>{p.b}</button>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {q.type === "scale" && (
                    <>
                      <div className="mj-scale">
                        {[1, 2, 3, 4, 5].map((n) => <button key={n} className={pick === n ? "on" : ""} onClick={() => setPick(n)}>{n}</button>)}
                      </div>
                      <div className="mj-ends"><span>{q.scale?.low}</span><span>{q.scale?.high}</span></div>
                    </>
                  )}

                  {q.type === "text" && (
                    <textarea className="mj-ta" style={{ marginTop: 14 }} value={text}
                      placeholder={q.placeholder || S.textPh} onChange={(e) => setText(e.target.value)} />
                  )}

                  {q.type !== "text" && (
                    <div className="mj-own">
                      <div className="mj-mono" style={{ marginBottom: 7 }}>{S.ownLabel}</div>
                      <textarea className="mj-ta" value={own} onChange={(e) => setOwn(e.target.value)} placeholder={S.ownPh} />
                    </div>
                  )}

                  <div className="mj-act">
                    <button className="mj-btn" disabled={!ready && !own.trim()} onClick={() => submit(ready ? answerValue() : "Nothing listed fit")}>
                      {log.length + 1 === TOTAL_Q ? S.finish : S.next}
                    </button>
                    {skips < 3
                      ? <button className="mj-link" onClick={reask}>{S.another}</button>
                      : <span className="mj-mono">{S.noSkip}</span>}
                  </div>
                  {err && <div className="mj-err">{err}</div>}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
