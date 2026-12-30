const stories = [
  {
    id: 1,
    title: "رسالة من الطابق الأخير",
    category: "ماورائيات",
    excerpt: "المصعد توقف بين الطابقين، لكن الشاشة أضاءت برقم لم يكن موجوداً في المبنى.",
    paragraphs: [
      `لم يكن في العمارة سوى ستة طوابق، ومع ذلك أصرّت اللوحة المعدنية على إظهار الرقم السابع.`,
      `حين انفتح الباب، لم يكن هناك ممر؛ كانت هناك غرفة صغيرة تكتب فيها آلة كاتبة قديمة اسمي قبل أن أصل.`
    ]
  },
  {
    id: 2,
    title: "ظلّ لا يشبه صاحبه",
    category: "خيال",
    excerpt: "في كل مساء عند الغروب، كان ظله يتأخر خطوة ليقرأ ما يتركه المارة على الجدار.",
    paragraphs: [
      `ظنّ الجميع أن الأمر مجرد انعكاس ضوئي، حتى لاحظ أحدهم أن الظل يلوّح بينما صاحبه يقف مكتوف اليدين.`,
      `منذ تلك الليلة، صار الكاتب يترك على حافة النافذة سطراً جديداً ليرى كيف سيكمله الظل.`
    ]
  },
  {
    id: 3,
    title: "مقهى ما بعد منتصف الليل",
    category: "قصص قصيرة",
    excerpt: "كوب قهوة واحد يكفي لتسمع اعترافاً لم يجرؤ صاحبه على قوله في النهار.",
    paragraphs: [
      `الضجيج يهدأ بعد منتصف الليل، وتظهر الوجوه التي تخفيها المواعيد اليومية.`,
      `كل قصة هنا قصيرة، لكن أثرها يبقى حتى الفجر.`
    ]
  },
  {
    id: 4,
    title: "SCP-001 — حارس البوابة",
    category: "SCP",
    image: "scp001.jpeg",
    excerpt: "كائن أبيض ضخم بأجنحة متفرعة وسيف بحرارة الشمس يحرس بوابة غامضة، وتُراقبه المؤسسة من مسافة لا تقل عن 1 كم.",
    paragraphs: [
      `رمز العنصر: SCP-001 | الاسم الشائع: حارس البوابة`,
      `مقدمة عن مؤسسة SCP: منظمة تُعنى بجمع الكائنات الخارقة للطبيعة وحماية البشرية، وتُقسّمها أساساً إلى ثلاث فئات: آمن (غير مؤذٍ وأليف غالباً)، وفئة أخطر دُرست وتُحتجز تحت حراسة مشددة، وفئة الأخطر عالمياً التي قد تدمر البشرية إذا أُطلقت.`,
      `الشكل والسيف: كيان أبيض طويل يمتلك أجنحة كبيرة تتفرع منها أجنحة أخرى، يقف حاملاً سيفاً يُقال إن حرارته تقارب حرارة الشمس دون أن يؤثر ذلك على محيطه المباشر.`,
      `المكان والبوابة: يقف في موقع مجهول يحرس بوابة يرى من ينظر إليها فواكه وعناصر غير مألوفة، ويُرجّح ارتباطها ببعد آخر، ولم يدخلها أحد بسببه.`,
      `القدرة والحالة: يمتلك القدرة على إنهاء العالم بسرعة إذا تحرك، وهو في حالة خمول منذ سنوات طويلة وسط روايات تربط تحركه بنهاية العالم.`,
      `أصل المعرفة: يذكر رئيس المؤسسة أن الكيان تواصل معه تخاطرياً وكان دافعاً لتأسيس مؤسسة SCP لاحتجاز المخلوقات الخارقة.`,
      `المراقبة ومحاولات الاختراق: تُفرض مراقبة من مسافة لا تقل عن 1 كيلومتر؛ إذ احترقت فرقة اقتربت في أقل من ثانية، ودُمّرت طائرة مسيّرة فور تجاوز الحد، ثم انفجرت 1000 طائرة مسيّرة في لمح البصر، وعند قصفه بصاروخ تحول إلى فتات وانتقل الانفجار إلى المحيط بشكل غامض.`,
      `تنويه: ملفات SCP تتأرجح بين الطرح الخيالي والجدل حول واقعيتها، وما ورد هنا نقلٌ لسرد الملفات المتداولة.`
    ]
  },
 
  {
    id: 5,
    title: "SCP-101 — Hungry Bag (الحقيبة الجائعة)",
    category: "SCP",
    image: "scp101.jpeg",
    excerpt: "حقيبة تتكيّف مع ما يجذب الناظر، وتخفي بداخلها 32 سنّة حادة ولساناً يصل طوله إلى 3.5 متر يُرجّح انتماؤه لبُعد آخر.",
    paragraphs: [
      `رمز العنصر: SCP-101 | الاسم الشائع: Hungry Bag (الحقيبة الجائعة)`,
      `المظهر والقدرة على الجذب: حقيبة بلا شكل ثابت تتغير لتأخذ المظهر الذي يجذب الشخص الذي أمامها، وتبدو من الخارج كشنطة عادية.`,
      `ما بداخلها: فم مرعب يضم 32 سنّة بيضاء مُصفَرّة حادة ومتشابهة، ولساناً طويلاً يتراوح طوله بين 50 سم و350 سم (3.5 متر). ويُرجّح ارتباط هذا الفم بكائن ضخم وشرس في بُعد آخر.`,
      `قصة 1979 (البداية والفندق): أرسل مديرٌ موظفاً يُدعى كوبر بطائرة خاصة إلى فندق، وهناك تلقى اتصالاً من مجهول لاستلام الحقيبة داخل صندوق. وعندما أخرج كوبر الحقيبة من الصندوق انهار الرجل وطالبه بأخذ الصندوق، فهرب كوبر بالحقيبة. وفي الفندق اختفت إحدى المخدات الأربع من السرير أثناء استحمامه، ثم استُدعي للعودة مقابل تعويض كبير.`,
      `حادثة الطائرة والهبوط: أثناء رحلة العودة سقطت الحقيبة ثم وُضعت بجانبه، وبعدها وقع إنذار وتآكل مفاجئ في المحركات واشتعلت الأجنحة. قفز كوبر بالباراشوت ممسكاً بالحقيبة، وخلال الهبوط عضّت الحقيبة يده وقطعتها، فسقط في جبال كاسكيد بشمال غرب المحيط الهادئ ولقي حتفه.`,
      `اكتشاف المؤسسة والاحتواء: عثرت مؤسسة SCP على جثمان كوبر متحللاً وإلى جواره الحقيبة مع آثار عض في ذراعه، وبعد التحقق من هويته وُضعت الحقيبة في حاوية خرسانية واستُخدمت لالتهام المخلفات دون أن تُخرج أي فضلات—ما دعم فرضية أنها جزء من كيان في بُعد آخر.`,
      `تنويه: تبقى واقعية مؤسسة SCP محل جدل، وما ورد هنا نقلٌ للسرد المتداول عن الكيان.`
    ]
  },
    ]
  },
  {
    id: 6,
    title: "SCP-096 — الخجول",
    category: "SCP",
    image: "images/scp-096.jpg",
    excerpt: "فئة الاحتواء: Euclid — كيان بشري طويل يستجيب بعنف لأي رؤية مباشرة أو مصوّرة لوجهه.",
    paragraphs: [
      `رمز العنصر: SCP-096`,
      `فئة الاحتواء: Euclid`,
      `إجراءات الاحتواء الخاصة: يُحتجز في زنزانة مكعبة بمساحة 5×5×5 أمتار مع فحص دوري للتأكد من عدم وجود صور أو لقطات لوجهه.`,
      `الوصف: أضف هنا تفاصيل SCP-096 وحوادث المطاردة.`
    ]
  },
  {
    id: 7,
    title: "SCP-049 — طبيب الطاعون",
    category: "SCP",
    image: "images/scp-049.jpg",
    excerpt: "فئة الاحتواء: Euclid — كيان شبيه بالبشر يرتدي زي أطباء الطاعون ويسعى لعلاج ما يسميه «الآفة».",
    paragraphs: [
      `رمز العنصر: SCP-049`,
      `فئة الاحتواء: Euclid`,
      `إجراءات الاحتواء الخاصة: يُنقل في قفص مقيد وفق بروتوكولات الموقع مع منع التلامس الجسدي المباشر.`,
      `الوصف: أضف هنا تفاصيل SCP-049 وملاحظات المقابلات.`
    ]
  },
  {
    id: 8,
    title: "SCP-4975 — الوقت قد حان",
    category: "SCP",
    image: "images/scp-4975.jpg",
    excerpt: "فئة الاحتواء: Keter — كيان يرتبط بصوت تكتكة حاد يسبق وقوع الحوادث المميتة.",
    paragraphs: [
      `رمز العنصر: SCP-4975`,
      `فئة الاحتواء: Keter`,
      `إجراءات الاحتواء الخاصة: مراقبة المناطق المتأثرة صوتياً وعزل أي إشارات تكتكة غير مفسرة فور رصدها.`,
      `الوصف: أضف هنا تفاصيل SCP-4975 ومراحل الظهور.`
    ]
  }
];

const grid = document.getElementById("storiesGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("readerModal");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalBody = document.getElementById("modalBody");
const themeToggle = document.getElementById("themeToggle");
const htmlEl = document.documentElement;

let activeCategory = "all";

function renderStories() {
  const filtered = activeCategory === "all"
    ? stories
    : stories.filter(s => s.category === activeCategory);

  grid.innerHTML = filtered.map(story => `
    <article class="story-card">
      <div>
        ${story.image ? `<img class="story-thumb" src="${story.image}" alt="${story.title}" loading="lazy" onerror="this.remove()">` : ""}
        <span class="badge">${story.category}</span>
        <h2>${story.title}</h2>
        <p class="story-excerpt">${story.excerpt}</p>
      </div>
      <button class="btn-read" type="button" data-id="${story.id}">اقرأ القصة</button>
    </article>
  `).join("");
}

function openStory(id) {
  const story = stories.find(s => s.id === Number(id));
  if (!story) return;
  modalTitle.textContent = story.title;
  modalCategory.textContent = story.category;
  const imageHtml = story.image
    ? `<img class="modal-cover" src="${story.image}" alt="${story.title}" onerror="this.remove()">`
    : "";
  modalBody.innerHTML = imageHtml + story.paragraphs.map(p => `<p>${p}</p>`).join("");
  modal.hidden = false;
}

function closeStory() {
  modal.hidden = true;
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-read");
  if (btn) openStory(btn.dataset.id);
});

document.getElementById("closeModal").addEventListener("click", closeStory);
document.getElementById("closeBackdrop").addEventListener("click", closeStory);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeStory();
});

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderStories();
  });
});

themeToggle.addEventListener("click", () => {
  const isDark = htmlEl.getAttribute("data-theme") !== "light";
  htmlEl.setAttribute("data-theme", isDark ? "light" : "dark");
  themeToggle.textContent = isDark ? "وضع ليلي" : "وضع نهاري";
});

renderStories();
