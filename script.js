const stories = [
  {
    id: 1,
    title: "رسالة من الطابق الأخير",
    category: "غموض",
    excerpt: "المصعد توقف بين الطابقين، لكن الشاشة أضاءت برقم لم يكن موجوداً في المبنى.",
    paragraphs: [
      "لم يكن في العمارة سوى ستة طوابق، ومع ذلك أصرّت اللوحة المعدنية على إظهار الرقم السابع.",
      "حين انفتح الباب، لم يكن هناك ممر؛ كانت هناك غرفة صغيرة تكتب فيها آلة كاتبة قديمة اسمي قبل أن أصل."
    ]
  },
  {
    id: 2,
    title: "ظلّ لا يشبه صاحبه",
    category: "خيال",
    excerpt: "في كل مساء عند الغروب، كان ظله يتأخر خطوة ليقرأ ما يتركه المارة على الجدار.",
    paragraphs: [
      "ظنّ الجميع أن الأمر مجرد انعكاس ضوئي، حتى لاحظ أحدهم أن الظل يلوّح بينما صاحبه يقف مكتوف اليدين.",
      "منذ تلك الليلة، صار الكاتب يترك على حافة النافذة سطراً جديداً ليرى كيف سيكمله الظل."
    ]
  },
  {
    id: 3,
    title: "مقهى ما بعد منتصف الليل",
    category: "قصص قصيرة",
    excerpt: "كوب قهوة واحد يكفي لتسمع اعترافاً لم يجرؤ صاحبه على قوله في النهار.",
    paragraphs: [
      "الضجيج يهدأ بعد منتصف الليل، وتظهر الوجوه التي تخفيها المواعيد اليومية.",
      "كل قصة هنا قصيرة، لكن أثرها يبقى حتى الفجر."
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
  modalBody.innerHTML = story.paragraphs.map(p => `<p>${p}</p>`).join("");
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