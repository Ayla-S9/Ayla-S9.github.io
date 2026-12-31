const page = document.body.dataset.page,
  home = page === "home",
  prefix = document.body.dataset.root,
  offline = location.protocol === "file:";
const langs = ["en", "zh"];
let lang = document.documentElement.lang,
  params = new URLSearchParams(location.search);
if (!home) {
  let saved = "";
  try {
    saved = localStorage.getItem("ayla-language");
  } catch {}
  lang = [params.get("lang"), location.hash.slice(1), saved, "en"].map(k => k === "fr" ? "en" : k).find((k) =>
    langs.includes(k),
  );
}
try {
  localStorage.setItem("ayla-language", lang);
} catch {}
const t = (s) => s.split("|")[lang === "zh" ? 2 : 0] ?? s.split("|")[0];
const route = (key = "", l = lang, hash = "") => {
  let dir = key ? key + "/" : l === "en" ? "" : l + "/";
  return (
    prefix +
    dir +
    (offline ? "index.html" : "") +
    (key ? "?lang=" + l : "") +
    hash
  );
};
const anchor = (id) => (home ? "#" + id : route("", lang, "#" + id));
const file = (f) => prefix + "files/" + f + (!offline && f.startsWith("Ayla-Shao-") ? "?v=outreach1" : "");
const cvfile = () => file("Ayla-Shao-" + lang.toUpperCase() + ".pdf");
const linkedin = "https://www.linkedin.com/in/ayla-qingshao/",
  email = "qing.shao@skema.edu",
  github = "https://github.com/Ayla-S9";
const annual =
  "https://www.danone.com/content/dam/corp/global/danonecom/investors/en-all-publications/2026/registrationdocuments/danoneurdaccessible.pdf";
const results =
  "https://www.danone.com/newsroom/press-releases/full-year-results-2025.html";
const title = t("Selected work|Projets choisis|精选作品"),
  about = t("About|Profil|关于我"),
  experience = t("Experience|Expérience|职业经历"),
  awards = t("Recognition|Résultats|学业成绩"),
  ai = t("Tools & AI|Outils et IA|工具与 AI"),
  contact = t("CV & contact|CV et contact|简历与联系");
const skills = t(
  "Mandarin (Native) · English (TOEIC 915) · French (A2, actively improving)|Mandarin (langue maternelle) · Anglais (TOEIC 915) · Français (A2, en progression)|中文（母语） · 英语（TOEIC 915） · 法语（A2，持续学习中）",
);
const focus = t(
  "Finance · Business Analytics · AI|Finance · Analyse de données · IA|金融 · 商业分析 · 人工智能",
);
const start = t(
  "5–6 month internship from April 2027|Stage de 5 à 6 mois à partir d’avril 2027|2027 年 4 月起，可实习 5–6 个月",
);
const terms = t(
  "France · Full-time · Convention de stage available|France · Temps plein · Convention de stage possible|法国 · 全职 · 可提供学校实习协议（Convention de stage）",
);
const bio = t(
  "I study corporate finance in SKEMA Business School’s Global BBA. My work spans cross-border M&A research, business development and retail cost analysis.|Étudiante en Global BBA à SKEMA Business School, j’ai travaillé sur des projets de fusions-acquisitions transfrontalières, de prospection en Europe et d’analyse des coûts dans la distribution.|我在法国 SKEMA 商学院攻读 Global BBA，主修公司金融。曾参与跨境并购研究、欧洲市场拓展和零售成本分析。",
);
const dl = t("Download CV|Télécharger le CV|下载简历");
const down =
  '<svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" fill="none" stroke-width="1.4"><path d="M8 1v10m-4-4 4 4 4-4M2 11v3h12v-3"/></svg>';
const cvbutton = `<a class="btn" href="${cvfile()}" download>${dl} ${down}</a>`;
const connect = `<a class="link" href="${linkedin}">LinkedIn ↗</a>`;
const caseLink = (f, label) =>
  `<a class="link" href="${file(f)}" download>${label} ↓</a>`;
const jobs = [
  [
    "11.2026 — " + t("Present|Aujourd’hui|至今"),
    "QualiTaTi",
    "European business development intern|Stagiaire en développement commercial, Europe|欧洲市场拓展实习生",
    "I built a private web app to manage 150+ European prospects. I designed the sales funnel, set follow-up dates and tracked replies and demos. I review each personalized cold email before the system sends it on schedule.|J’ai créé une application web privée pour gérer plus de 150 prospects en Europe. J’ai défini les étapes de prospection et suivi les relances, les réponses et les démos. Je valide chaque e-mail personnalisé avant son envoi automatique à la date prévue.|我为自己搭建了 QualiTaTi 专属销售工作台，管理 150 多条欧洲潜客线索。我设计了从首触到演示的销售漏斗，设置跟进日期，跟踪有效回复和演示进度。个性化开发邮件经我逐封审核后，由系统按计划自动发送。",
  ],
  [
    "10 — 11.2026",
    t("Cross-border M&A|Fusions-acquisitions|跨境并购研究"),
    "Buy-side research project|Projet de recherche côté acquéreur|买方研究项目",
    "I screened 1,018 software companies using ownership, funding and public tender records. Three rounds narrowed the list to 16 companies. I prepared five priority profiles.|J’ai examiné l’actionnariat, les levées de fonds et les marchés publics de 1 018 éditeurs de logiciels. Après trois sélections successives, j’ai retenu 16 sociétés et rédigé cinq fiches prioritaires.|结合股权、融资与公开招投标记录研究 1,018 家软件企业，经过三轮筛选形成 16 家候选名单，并撰写 5 份重点企业档案。",
  ],
  [
    "07.2022 — 08.2026",
    "Groupe Beaumanoir",
    "Merchandiser & internal trainer|Gestionnaire de production et formatrice interne|商品跟单与内部培训",
    "I reconciled orders, duties and freight across 10 suppliers and 110+ styles per season. I built Power BI trackers for landed costs and delivery milestones, then trained 10 colleagues on shared procedures.|Je rapprochais commandes, droits de douane et fret pour 10 fournisseurs et plus de 110 modèles par saison. J’ai créé des tableaux de bord Power BI pour suivre coûts de revient et délais, puis formé 10 collègues aux procédures communes.|每季负责 10 家供应商、110 多款商品的订单、关税与运费核对。用 Power BI 跟踪到岸成本和交货节点，并为 10 名同事培训统一操作流程。",
  ],
  [
    "2019 · 2020",
    "Shanghai Zheji PR Consulting",
    "Data analyst intern, summer terms|Stagiaire en analyse de données, étés|数据分析暑期实习生",
    "I checked sales and inventory data from 400–500 dealerships twice a week and prepared 16 regional reports. Two dealerships stood out for slow inventory turnover.|Deux fois par semaine, je contrôlais les ventes et les stocks de 400 à 500 concessions. Mes 16 rapports régionaux ont fait ressortir deux sites à faible rotation des stocks.|每周两次核对 400–500 家经销商的销售与库存数据，编制 16 份区域报告，识别出两家库存周转缓慢的门店。",
  ],
];
function jobList() {
  return jobs
    .map(
      ([date, company, role, copy]) =>
        `<article class="job"><time>${date}</time><div><h3>${company}</h3><span>${t(role)}</span></div><p>${t(copy)}${company === "QualiTaTi" ? `<br><a class="link" href="#case3">${t("Explore my sales workspace ↑|Découvrir mon outil de prospection ↑|查看我的销售工作台 ↑")}</a>` : ""}</p></article>`,
    )
    .join("");
}
function nav() {
  const links = [
    [anchor("about"), about],
    [anchor("experience"), experience],
    [home ? "#projects" : route("projects"), title],
    [route("lab"), "Business Lab"],
    [anchor("automation"), ai],
    [anchor("recognition"), awards],
    [route("cv"), contact],
  ];
  return `<header><div class="wrap bar"><a class="logo" href="${route()}"><img src="${prefix}mark.svg" width="31" height="31" alt="">Ayla Shao</a><nav id="menu">${links.map(([href, label]) => `<a href="${href}">${label}</a>`).join("")}</nav><div class="langs">${langs.map((l, i) => `<a lang="${l}" data-lang="${l}" href="${route(home ? "" : page, l)}" aria-current="${lang === l}">${["EN", "中"][i]}</a>`).join("")}</div><button id="toggle" aria-controls="menu" aria-expanded="false" aria-label="Menu"><i></i><i></i></button></div></header>`;
}
function hero() {
  return `<section class="hero wrap" id="home"><div><div class="kicker">${focus}</div><div class="identity"><img width="241" height="241" src="${prefix}ayla.jpg" alt="${t('Portrait of Ayla Shao|Portrait d’Ayla Shao|邵晴个人照')}"><h1>Ayla <em>Shao</em></h1></div><p class="lead">${bio}</p>
<a class="toolline" href="#skills">Excel · Power BI · SQL · ${t("AI workflows|Automatisation avec l’IA|AI 工作流")} ↘</a>
<div class="status"><strong>${start}</strong><span>${terms}</span><span>${t("Seeking FP&A, financial analysis or business analytics roles|Contrôle de gestion, analyse financière ou business analytics|求职方向 · 财务计划与分析、财务分析、商业分析")}</span></div>
<div class="actions"><a class="btn fill" href="#projects">${t("View projects|Voir les projets|查看作品")} <span>↘</span></a>${cvbutton}${connect}</div></div>
<figure><canvas id="art" width="1440" height="1160" aria-hidden="true"></canvas><figcaption><span>FIG. 01</span> ${t("Margin landscape|Relief des marges|利润曲面")} <span>01 — 12</span></figcaption></figure></section>`;
}
function landscape() {
  const el = document.querySelector("#art");
  if (!el) return;
  const g = el.getContext("2d");
  if (!g) return;
  g.scale(2, 2);
  const ink = "#0b473e",
    paper = "#f8f6ef";
  const line = (x, y, a, b) => {
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(a, b);
    g.stroke();
  };
  g.lineWidth = 0.6;
  g.strokeStyle = "#c2cdc1";
  for (let i = 0; i < 13; i++) line(54 + i * 51, 48, 54 + i * 51, 526);
  for (let i = 0; i < 10; i++) line(54, 48 + i * 53, 666, 48 + i * 53);
  g.strokeStyle = ink;
  for (const x of [54, 666])
    for (const y of [48, 525]) {
      line(x - 6, y, x + 6, y);
      line(x, y - 6, x, y + 6);
    }
  g.fillStyle = "#ed633d";
  g.beginPath();
  g.arc(499, 151, 88, 0, Math.PI * 2);
  g.fill();
  const peak = (x, y) => Math.exp(-x * x - y * y);
  const pt = (u, v) => [
    16 + 524 * u + 180 * v,
    249 -
      70 * u +
      296 * v -
      230 * peak((u - 0.64) * 4.9, (v - 0.32) * 2.7) -
      109 * peak((u - 0.22) * 6, (v - 0.68) * 3.2) +
      58 * Math.sin(u * 7.5 + v * 5) * Math.sin(Math.PI * u) -
      70 * peak((u - 0.93) * 6, (v - 0.95) * 5),
  ];
  g.lineWidth = 1.18;
  const count = innerWidth < 600 ? 68 : 104;
  for (let j = 0; j <= count; j++) {
    let v = j / count;
    g.beginPath();
    for (let i = 0; i <= 200; i++) {
      let [x, y] = pt(i / 200, v);
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.strokeStyle = ink;
    g.stroke();
    g.lineTo(...pt(1, v + 1.1 / count));
    for (let i = 200; i >= 0; i--) g.lineTo(...pt(i / 200, v + 1.1 / count));
    g.closePath();
    g.fillStyle = paper;
    g.fill();
    g.beginPath();
    for (let i = 0; i <= 200; i++) {
      let p = pt(i / 200, v);
      i ? g.lineTo(...p) : g.moveTo(...p);
    }
    g.stroke();
  }
}
function recommendation() {
  const subject = t("Request for Ayla Shao’s recommendation letter|Demande de lettre de recommandation – Ayla Shao|索取邵晴的推荐信");
  return `<section class="wrap split" id="recommendation">
    <div><h2>${t("Recommendation|Recommandation|推荐信")}</h2>
    <p>Groupe Beaumanoir · <time datetime="2026-08-21">${t("21 Aug 2026|21 août 2026|2026 年 8 月 21 日")}</time></p></div>
    <div><p class="kicker">${t("From my managers’ letter|Extrait de la lettre de mes responsables|推荐信原文节选")}</p>
    <blockquote lang="en">“Driven by a strong inquisitive spirit and sharp analytical thinking, Ayla never settles for routine execution.”</blockquote>
    <p>${t("My managers highlighted how I helped French buyers and local suppliers resolve issues, then trained new colleagues in Shanghai after a training programme in Singapore.|Mes responsables soulignent mon rôle de liaison entre les équipes achats en France et les fournisseurs locaux, ainsi que la formation de nouveaux collègues à Shanghai après mon séjour de formation à Singapour.|两位主管在信中特别提到，我如何协调法国买手和本地供应商解决问题，以及在新加坡受训后，如何回到上海带教新同事。")}</p>
    <a class="link" href="mailto:${email}?subject=${encodeURIComponent(subject)}">${t("Request the full letter|Demander la lettre complète|邮件索取完整推荐信")} ↗</a></div></section>`;
}
function recognition() {
  return `<section id="recognition" class="wrap split"><div><h2>${awards}</h2><p>SKEMA Business School · Capstone</p></div><div class="grades"><div>${t("Written research report|Rapport de recherche écrit|书面研究报告")}<b>95<small>/100</small></b></div><div>${t("Final presentation|Soutenance finale|最终展示")}<b>100<small>/100</small></b></div><div>TOEIC Listening & Reading<b>915<small>/990</small></b></div></div></section>`;
}
function profile() {
  return `<section class="wrap split" id="about"><div><h2>${about}</h2></div><div><h3>${t("From Shanghai to the French Riviera|De Shanghai à la Côte d’Azur|从上海到法国蔚蓝海岸")}</h3><p>${t("Four years in fashion retail taught me to look for what a margin hides. A freight charge, a delivery delay or a change in product mix can each change the answer. At SKEMA, I’m building on that experience through corporate finance and audit.|Quatre ans dans le prêt-à-porter m’ont appris à décomposer une marge. Un coût de transport, un retard ou une évolution du mix produit peuvent changer le diagnostic. À SKEMA, j’approfondis ces questions en finance d’entreprise et en audit.|在服装零售行业工作的四年里，我学会了从一笔运费、一次交期延误或一次产品组合变化追溯毛利波动的原因。现在我在 SKEMA 继续学习公司金融和审计。")}</p><p>${t("Soon after moving to France, I joined|Dès mon arrivée en France, j’ai rejoint|刚到法国，我就加入了 Sophia Antipolis 校区的金融社团")} <a class="society" href="https://www.skema.edu/en/associations/skema-finance">SKEMA Finance</a>${t(" on the Sophia Antipolis campus to meet other students interested in finance.| sur le campus de Sophia Antipolis pour rencontrer d’autres étudiants passionnés de finance.|。这是我主动融入当地校园生活的第一步。")}</p>
  <p>${t("I learn fastest when I have a real problem to solve. When I needed to keep track of more than 150 prospects, I taught myself how to build a web app with AI. Now I can see who needs a follow-up, what we discussed and when to reach out again.|J’apprends vite quand j’ai un problème concret à résoudre. Pour suivre plus de 150 prospects, j’ai appris à créer une application web avec l’aide de l’IA. J’y retrouve les échanges passés, les personnes à relancer et les prochaines échéances.|我学新工具最快的时候，是手上有个具体问题要解决。面对 150 多条潜客线索，我自学了如何借助 AI 搭建网页工作台。现在打开一条记录，就知道上次聊了什么、下一步找谁、什么时候跟进。")}</p><p><b>SKEMA Business School</b><br>Global BBA · Corporate Finance · ${t("Expected July 2028|Diplôme prévu en juillet 2028|预计 2028 年 7 月毕业")}</p><p><b>Shanghai Business School</b><br>${t("Associate degree in International Business|Diplôme en commerce international (cycle court)|国际商务专科")} · 2022</p><p>${skills}</p></div></section><section id="experience" class="wrap block"><h2>${experience}</h2>${jobList()}</section>`;
}
function footer() {
  return `<footer id="contact"><div class="wrap"><h2>${contact}</h2><a class="mail" href="mailto:${email}">${email} ↗</a><div class="actions">${cvbutton}<a class="link" href="${route("cv")}">${t("All CVs|Tous les CV|所有简历")} →</a>${connect}<a class="link" href="${github}">GitHub ↗</a></div><div class="fine">© 2026 Ayla Shao <a href="#top">${t("Back to top|Haut de page|回到顶部")} ↑</a></div></div></footer>`;
}
function cv() {
  return `<section class="wrap block"><h1>${contact}</h1><p class="lead">${start}<br>${terms}</p><div class="cvgrid">${langs.map((l, i) => `<div><h3>${["English", "中文"][i]}</h3><div class="actions"><a href="${file("Ayla-Shao-" + l.toUpperCase() + ".pdf")}" class="link">PDF ↗</a>${caseLink("Ayla-Shao-" + l.toUpperCase() + ".pdf", dl)}</div></div>`).join("")}</div><p>${skills}</p><div class="actions"><a class="link" href="mailto:${email}">${email} ↗</a>${connect}</div></section>`;
}
function danone() {
  return `<div class="research" id="danone"><div class="kicker">${t("Public accounts · FY 2025|Comptes publiés · 2025|公开财报 · 2025 财年")}</div><h3>${t("Danone grew on a like-for-like basis. Why did reported sales fall?|Pourquoi les ventes publiées de Danone ont-elles reculé malgré la croissance en données comparables ?|达能同口径销售增长，为什么报表收入却下降？")}</h3>
<table><thead><tr><th>€M</th><th>2024</th><th>2025</th><th>Δ</th></tr></thead><tbody>
<tr><td>${t("Sales|Ventes|销售额")}</td><td>27,376</td><td>27,283</td><td>−93</td></tr>
<tr><td>${t("Recurring operating margin|Marge opérationnelle courante|经常性营业利润率")}</td><td>13.0%</td><td>13.4%</td><td>+44 bp</td></tr>
<tr><td>${t("Free cash flow|Flux de trésorerie disponible|自由现金流")}</td><td>3,003</td><td>2,799</td><td>−204</td></tr></tbody></table>
<p>${t("Volume and mix added 2.7% and pricing added 1.8% to like-for-like sales. Reported sales fell 0.34%. Currency and other effects (−5.0%), scope (−0.4%) and hyperinflation (+0.6%) explain the gap at published precision. I would use comparable growth for demand planning and reported euros for the cash budget.|Les volumes et le mix ont apporté 2,7 % et les prix 1,8 % en données comparables. Les ventes publiées ont baissé de 0,34 %. Le change et les autres effets (−5,0 %), le périmètre (−0,4 %) et l’hyperinflation (+0,6 %) expliquent l’écart aux arrondis près. Pour planifier la demande, je retiendrais les données comparables. Pour la trésorerie, je repartirais des ventes en euros, change et périmètre inclus.|销量与组合贡献 2.7%，价格贡献 1.8%，同口径销售增长 4.5%。报表销售额却下降 0.34%。按披露精度，汇率及其他因素拖累 5.0%，合并范围拖累 0.4%，高通胀会计影响贡献 0.6%。判断需求时看同口径增长，做现金预算时回到欧元报表金额。")}</p>
<p>${t("Working capital contributed €276M to cash flow, down from €534M. The €258M decline exceeded the drop in free cash flow by €54M. I would check collection and payment timing before extrapolating the higher margin. The 44 bp change uses unrounded margins.|La contribution du besoin en fonds de roulement est passée de 534 à 276 M€. Ce recul de 258 M€ dépasse de 54 M€ la baisse du flux disponible. Je vérifierais les délais de paiement et de recouvrement. Les 44 points de base reposent sur les marges non arrondies.|营运资本对现金流的正贡献从 5.34 亿降至 2.76 亿欧元，减少 2.58 亿，比自由现金流降幅多 5,400 万欧元。利润率改善时，仍需检查回款与付款节奏。44 个基点按未四舍五入的利润率计算。")}</p>
<div class="actions"><a class="link" href="${results}">Danone FY 2025 ↗</a><a class="link" href="${annual}#page=52">URD pp. 48–52 ↗</a>${caseLink("Danone-FY2025.pdf", "PDF · EN")}</div></div>`;
}
function work() {
  const projects = [
    [
      "finance research",
      "Danone · FY 2025",
      "+4.5%",
      "Comparable sales|Ventes comparables|同口径销售增长",
      "Why did free cash flow fall as margins rose?|Pourquoi le flux disponible a-t-il baissé malgré la hausse de la marge ?|利润率上升，为什么自由现金流减少？",
      danone(),
    ],
    [
      "data finance",
      "IT Audit · SQL",
      "100,000",
      "Simulated orders|Commandes simulées|模拟订单",
      "Which invoices need review before payment?|Quelles factures contrôler avant paiement ?|付款前，哪些订单值得复核？",
      `<p>${t("I use the supplier, invoice and amount to flag later duplicates. SQL finds 400 repeats, 800 bills above the purchase order and 250 missing approvals. Overlap leaves 1,200 distinct orders for review. The €20,000 excess is a reconciliation item, not a confirmed loss.|La clé associe fournisseur, facture et montant. SQL repère 400 doublons, 800 dépassements et 250 validations manquantes. Après dédoublonnage, 1 200 commandes restent à examiner. Les 20 000 € d’écart doivent être rapprochés avant de conclure à une perte.|按供应商、发票号和金额识别后续重复记录。SQL 检出 400 条重复、800 条超订单金额、250 条缺审批，合并重叠后共 1,200 条。超额合计 2 万欧元，需要核对原始凭证才能判断是否造成损失。")}</p><pre>ROW_NUMBER() OVER (
  PARTITION BY supplier, invoice, billed
  ORDER BY id
) AS occurrence</pre><p>${t("Run|Exécuter|运行")} <code>python3 analysis.py</code> · SQLite · Python 3</p><div class="actions">${caseLink("audit.zip", "Python + SQL + CSV")}${caseLink("controls.sql", "SQL")}</div>`,
    ],
    [
      "research finance",
      "M&A · Screening",
      "1,018 → 16",
      "Companies shortlisted|Entreprises retenues|企业筛选",
      "What evidence merits a closer look?|Quels indices justifient un examen approfondi ?|什么证据足以让标的进入下一轮？",
      `<p>${t("My research covered ownership, financing and tender records. I prepared five priority profiles. This fictional extract illustrates a key distinction. Missing ownership records trigger a check, while a clear sector mismatch ends the review.|J’ai étudié l’actionnariat, les financements et les appels d’offres, puis rédigé cinq fiches prioritaires. Dans cet exemple fictif, un actionnariat inconnu exige une vérification. Un secteur incompatible suffit à écarter la société.|我核对股权、融资与招投标记录，完成 5 份重点企业档案。下方模拟案例区分了两类情况，股权信息缺失时先补证，行业明确不符时才剔除。")}</p>${mini(
        [
          "ID",
          "Sector fit|Secteur adapté|行业匹配",
          "Ownership|Actionnariat|股权",
          "Action|Suite|处理",
        ],
        [
          ["T01", "✓", "✓", "Review|Étudier|复审"],
          ["T02", "✓", "?", "Verify|Vérifier|补证"],
          ["T03", "×", "✓", "Exclude|Écarter|剔除"],
        ],
      )}${caseLink("screening.csv", "CSV · EN")}`,
    ],
    [
      "data research",
      t("QualiTaTi · Sales workspace|QualiTaTi · Outil de prospection|QualiTaTi · 个人销售工作台"),
      "150+",
      "European prospects|Prospects en Europe|欧洲潜客线索",
      "How I built my own sales pipeline|Comment j’ai construit mon outil de suivi commercial|我如何搭建自己的线索漏斗与跟进系统",
      `<p>${t("I built a private web app for my work at QualiTaTi. For each lead, I wanted to see our last exchange, the next action and its due date in one place. I used AI to help build the workflow and set the rules for each stage myself.|J’ai créé une application web privée pour mon travail chez QualiTaTi. Pour chaque prospect, je voulais voir le dernier échange, la prochaine action et sa date au même endroit. J’ai utilisé l’IA pour construire le processus et défini moi-même les règles de chaque étape.|我为自己在 QualiTaTi 的外联工作搭建了一个私人网页工作台。打开一条线索，就能看到上次沟通、下一步行动和跟进日期。我自己设计漏斗和各阶段的判断规则，用 AI 辅助搭建工作流。")}</p>
        <p>${t("The workflow prepares a personalized cold email from a verified source and a relevant use case. I review each draft before automatic, scheduled delivery. I track bounced messages and automatic replies separately so they don’t inflate the number of interested prospects.|À partir d’une source vérifiée et d’un cas d’usage pertinent, l’outil prépare un premier e-mail personnalisé. Je relis et valide chaque brouillon avant l’envoi automatique programmé. Je distingue les erreurs de livraison et les réponses automatiques des marques d’intérêt.|工作流结合已核实的资料和适合对方的使用场景生成个性化开发邮件。我逐封审核通过后，系统按计划自动发送。退信和自动回复分开记录，避免把它们算作有效回复。")}</p>
        ${outreachExample()}
        <p>${t("I also prioritize leads by budget, purchasing window and privacy requirements. In this illustrative scorecard, L02 still needs a purchase date before I propose a demo.|Je classe aussi les prospects selon le budget, le calendrier d’achat et les exigences de confidentialité. Dans cet exemple fictif, je dois encore préciser la date d’achat de L02 avant de proposer une démo.|我还按预算、采购周期和隐私要求安排跟进优先级。以下为模拟评分示例，L02 尚未确定采购时间，下一步应先确认采购窗口。")}</p>${mini(
        ["ID", "Score|Note|得分", "Action|Suite|处理"],
        [
          ["L01", "3/3", "Demo|Démo|演示"],
          ["L02", "2/3", "Follow up|Relancer|跟进"],
          ["L03", "1/3", "Monitor|Veille|观察"],
        ],
      )}${caseLink("leads.csv", "CSV · EN")}`,
    ],
    [
      "data",
      t("Supplier quality|Qualité fournisseurs|供应商质量"),
      "5.0%",
      "Peak defect rate · simulation|Taux maximal simulé|模拟最高不良率",
      "Which supplier needs a corrective plan?|Quel fournisseur doit agir en priorité ?|哪家供应商应优先整改？",
      `<p>${t("My retail dashboards tracked costs and milestones. In this simulated inspection, B has 10 defective units in 200 and just 16 of 20 shipments on time. I would inspect its next batch before release. C has more defects in absolute terms but a much larger sample.|Mes tableaux suivaient les coûts et les échéances. Dans cette simulation, B compte 10 défauts sur 200 articles et 16 livraisons à temps sur 20. Je vérifierais son prochain lot avant expédition. C compte davantage de défauts sur un échantillon trois fois plus grand.|在零售工作中，我用看板跟踪成本与交付节点。模拟抽检里，B 的 200 件中有 10 件不良，20 批中仅 16 批准时。应优先复检 B 的下一批货。C 虽然不良件数更高，但抽检量是 B 的三倍。")}</p>${mini(
        [
          "ID",
          "Defects|Défauts|不良数",
          "Rate|Taux|不良率",
          "On time|À temps|准时率",
        ],
        [
          ["A", "8/400", "2%", "95%"],
          ["B", "10/200", "5%", "80%"],
          ["C", "12/600", "2%", "96.7%"],
        ],
      )}${caseLink("quality.csv", "CSV · EN")}`,
    ],
  ];
  return `<section class="wrap block" id="projects"><div class="sectionhead"><h2>${title}</h2><div class="filters">${["All|Tout|全部", "Finance|Finance|金融", "Analytics|Analyse|数据分析", "Research|Études|商业研究"].map((l, i) => `<button data-filter="${["", "finance", "data", "research"][i]}" aria-pressed="${i === 0}">${t(l)}</button>`).join("")}</div></div>
 <article class="feature" data-type="data finance"><div><div class="kicker">${t("Interactive model · Simulation|Modèle interactif · Simulation|交互模型 · 模拟数据")}</div><h3>Business <em>Lab</em></h3><p>${t("Can a 3% price increase cover a 5% rise in unit costs? Test the trade-off across 12 months, from customer mix to operating profit.|Une hausse de prix de 3 % suffit-elle face à une hausse des coûts unitaires de 5 % ? Testez l’effet sur le résultat des 12 prochains mois.|提价 3% 能否抵消单位成本上涨 5%？调整产品、渠道和区域占比，查看未来 12 个月的营业利润。")}</p><a class="btn" href="${route("lab")}">${t("Open the lab|Ouvrir le modèle|进入经营模拟")} ↗</a></div>
 <div class="preview"><div class="fine">${t("Operating profit|Résultat opérationnel|营业利润")} <span>€M</span></div><div class="bars">${[20, 19.2, 20.18].map((n, i) => `<div><b>${n.toFixed(2)}</b><i style="height:${n * 6}px"></i>${i ? "+ " + (i + 2) + "%" : t("Budget|Budget|预算")}</div>`).join("")}</div><small>${t("Price change · Volume −2% and unit cost +5% in both scenarios|Prix · Volume −2 % et coût unitaire +5 % dans les deux scénarios|两种调价情景均假设销量 −2%、单位成本 +5%")}</small></div></article>
 <div class="cases">${projects.map(([type, name, n, sub, q, body], i) => `<details data-type="${type}" id="case${i}"><summary><div class="kicker">${name}</div><div class="stat">${n}</div><small>${t(sub)}</small><h3>${t(q)}</h3></summary><div class="detail">${body}${i > 1 ? `<div>${caseLink("audit.zip", t("Reproduce · Python + SQL|Reproduire · Python + SQL|复现数据 · Python + SQL"))}</div>` : ""}</div></details>`).join("")}</div></section>`;
}
function mini(headers, rows) {
  return `<table><thead><tr>${headers.map((x) => `<th>${t(x)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => "<tr>" + r.map((x) => "<td>" + t(x) + "</td>").join("") + "</tr>").join("")}</tbody></table>`;
}
function outreachExample() {
  const steps = [
    [
      'Qualify|Qualifier|筛选',
      'Research team · L04|Équipe de recherche · L04|研究团队 · L04',
      'The team is recruiting interview participants. I check the source and record a potential use case before drafting a message.|L’équipe recrute des participants pour des entretiens. Je vérifie la source et précise le cas d’usage avant de rédiger un message.|团队正在招募访谈对象。我先核对信息来源，记录对方可能需要的访谈场景，再准备联系。',
    ],
    [
      'First contact|Premier contact|首次触达',
      'Draft for review|Brouillon à relire|待审核草稿',
      '“I saw that your team is recruiting for a new interview study. Would it help to see how to test the interview guide with a small pilot first?”|« Votre équipe recrute des participants pour une étude. Souhaitez-vous voir comment tester le guide d’entretien auprès d’un petit groupe ? »|“看到贵团队正在为新研究招募访谈对象。您是否想了解如何先用一小组受访者测试访谈提纲？”',
    ],
    [
      'Follow-up|Relance|跟进',
      'Day 3 · No reply|J+3 · Sans réponse|第 3 天 · 暂无回复',
      'I check for replies and delivery failures before following up. A bounce sends the address back for verification. An automatic reply stays out of the response count.|Je vérifie les réponses et les échecs de livraison avant toute relance. Une adresse rejetée doit être vérifiée. Les réponses automatiques sont comptées à part.|跟进前先核对收件情况。退信要重新核实地址，自动回复单独统计，不计入有效回复。',
    ],
    [
      'Demo|Démo|演示',
      'Reply received · Timing to confirm|Réponse reçue · Calendrier à préciser|收到有效回复 · 待确认时间',
      'The team asks about a pilot. I record the question and propose a short demo. I track a booking separately from a completed demo.|L’équipe demande un essai. Je note sa question et propose une courte démo. Je distingue les rendez-vous pris des démonstrations réalisées.|团队询问如何试用。我记录具体问题，提议安排简短演示，分开跟踪已预约和已完成的演示。',
    ],
  ];
  return `<div class="outreach">
    <div class="kicker">${t('Fictional example · One lead|Exemple fictif · Un prospect|模拟演示 · 一条线索')}</div>
    <div class="steps">${steps.map(([label], i) =>
      `<button type="button" aria-pressed="${i === 0}" data-step="${i}"><span>0${i+1}</span> ${t(label)}</button>`).join("")}</div>
    <div aria-live="polite">${steps.map(([, title, body], i) =>
      `<div data-panel="${i}" ${i ? "hidden" : ""}><b>${t(title)}</b><p>${t(body)}</p></div>`).join("")}</div>
  </div>`;
}
function skillsInPractice() {
  const examples = [
    ["Excel", file("forecast.xlsx"),
      "I model monthly sales and costs, then compare operating profit with budget. Change the price or product mix in the workbook to see the variance.|Je modélise les ventes et les coûts mensuels, puis je compare le résultat au budget. Dans le classeur, modifiez le prix ou le mix produit pour voir l’écart.|我用 Excel 做月度收入和成本预测，拆解营业利润与预算的差异。修改底稿里的价格或产品组合，就能看到偏差如何变化。",
      "Download the model ↓|Télécharger le modèle ↓|下载预测模型 ↓"],
    ["Power BI", anchor("experience"),
      "At Groupe Beaumanoir, I built dashboards to track landed costs and delivery milestones across 10 suppliers and more than 110 styles per season.|Chez Groupe Beaumanoir, j’ai créé des tableaux de bord pour suivre les coûts de revient et les délais de 10 fournisseurs, sur plus de 110 modèles par saison.|在 Groupe Beaumanoir，我用 Power BI 搭建看板，跟踪 10 家供应商、每季 110 多款商品的到岸成本和交付节点。",
      "View retail experience ↑|Voir mon expérience en distribution ↑|查看零售经历 ↑"],
    ["SQL", "#case1",
      "I used a window function to flag duplicate invoices in 100,000 simulated orders. After combining three checks and removing overlaps, 1,200 orders needed review.|Sur 100 000 commandes simulées, j’ai repéré les doublons avec une fonction de fenêtrage. Après rapprochement de trois contrôles, il restait 1 200 commandes à examiner.|我用 SQL 窗口函数识别重复发票。对 10 万条模拟订单执行三项检查，合并重叠结果后得到 1,200 条待复核订单。",
      "Inspect the SQL ↑|Voir les requêtes SQL ↑|查看 SQL 规则 ↑"],
    [t("AI workflows|Automatisation avec l’IA|AI 工作流"), "#case3",
      "I design my own workflows with AI, from turning screenshots into searchable notes to building a sales workspace. I define the business rules, test the output and decide what needs my approval.|Je conçois mes propres outils avec l’IA, de l’archivage de captures d’écran à la gestion de ma prospection. Je définis les règles, teste les résultats et choisis les étapes à valider moi-même.|我会自己用 AI 搭建工作流，从把截图整理成可检索的笔记，到开发销售工作台。业务规则由我制定，我会测试结果，并决定哪些步骤必须由我确认。",
      "Try the sales workflow ↑|Explorer la prospection ↑|体验销售流程 ↑"],
  ];
  return `<div class="practice" id="skills">${examples.map(([name,href,desc,label]) =>
    `<article><h3>${name}</h3><p>${t(desc)}</p><a class="link" href="${href}">${t(label)}</a></article>`).join("")}</div>
    <div class="privacy"><strong>${t("Data protection & review|Protection des données et validation|数据保护与人工复核")}</strong><p>${t("I keep real contact lists, correspondence and internal reports out of my portfolio. The sales demo uses fictional records. In my own workflow, I check the source, recipient and message before approving a scheduled email.|Je garde les listes de contacts, les échanges et les rapports internes confidentiels. La démonstration utilise des données fictives. Avant de valider un envoi programmé, je vérifie la source, le destinataire et le message.|公开演示使用虚构线索，真实联系人、邮件往来和内部报告均不公开。实际外联时，我会核对信息来源、收件人和邮件正文，审核通过后才允许系统按计划发送。")}</p></div>`;
}
function automation() {
  const cards = [
    [
      "ClipScribe",
      "Private workflow|Usage privé|私人工作流",
      "I chose phone capture and a searchable archive. Local OCR reads screenshots in three languages. AI groups related notes and suggests categories.|J’ai choisi la capture sur téléphone et une archive consultable. La reconnaissance locale lit trois langues et l’IA suggère un classement.|我选择用手机收集素材，归档后可检索。本地 OCR 识别中英法截图，AI 辅助整理和分类。",
      "Capture → OCR → Markdown|Capture → OCR → Markdown|手机截取 → 本地识别 → 归档",
    ],
    [
      "Personal AI Hub",
      "Concept|Concept|概念设计",
      "I want to separate reading from acting. In this mock-up AI proposes tasks from saved notes. I decide which to schedule.|Je distingue lecture et action. Dans cette maquette, l’IA propose des tâches à partir des notes. Je choisis celles à planifier.|我希望把阅读和行动分开。在这个模拟界面里，AI 从笔记提取待办，由我决定是否排期。",
      "Notes → Draft tasks → Review|Notes → Tâches → Validation|笔记 → 待办草稿 → 人工确认",
    ],
    [
      "Business Lab",
      "Interactive|Interactif|可操作",
      "I chose the pricing and margin questions. AI helped implement the model, charts and tests. The formulas and inputs are visible.|J’ai choisi les questions de prix et de marge. L’IA a aidé à coder le modèle, les graphiques et les tests. Les hypothèses sont visibles.|我确定定价和利润分析问题，AI 辅助实现模型、图表与测试。参数和公式均可查看。",
      "Inputs → Forecast → Decision|Hypothèses → Prévision → Décision|假设 → 预测 → 决策",
    ],
    [
      "IT Audit",
      "Simulation|Simulation|模拟案例",
      "I chose purchase orders as the audit scope. AI generated test records and SQL checks. A reviewer still needs the supporting invoices.|J’ai retenu le contrôle des commandes. L’IA a généré les données et le code SQL. La vérification des factures reste nécessaire.|我选择采购订单作为审计范围。AI 辅助生成数据与 SQL，异常仍需人工核验凭证。",
      "Orders → SQL → Exceptions|Commandes → SQL → Écarts|订单 → SQL → 异常清单",
    ],
    [
      t("Supplier quality|Qualité fournisseurs|供应商质量"),
      "Prototype|Prototype|原型",
      "I drew on my experience tracking delivery dates. AI helped build a fictional batch comparison with defect rates and on-time delivery.|Je me suis appuyée sur mon suivi des délais. L’IA a aidé à simuler des lots pour comparer les défauts et la ponctualité.|我从交付跟踪经验出发，AI 辅助创建模拟批次，对比不良率与准时率。",
      "Batches → Rates → Review|Lots → Taux → Contrôle|批次 → 指标 → 复检",
    ],
  ];
  return `<section id="automation" class="wrap block"><h2>${t("Tools & AI workflows|Outils et automatisation|分析工具与 AI 工作流")}</h2>${skillsInPractice()}${cards
    .map(
      ([n, s, b, f], i) =>
        `<details class="tool"><summary><h3>${n}</h3><span>${t(s)}</span></summary><p>${t(b)}</p><div class="flow">${t(f)}</div>${
          i < 2
            ? `<div class="mock"><small>${t("Illustrative view|Exemple fictif|模拟界面")}</small>${
                i === 0
                  ? mini(
                      ["OCR", "Category|Catégorie|分类", "File|Fichier|归档"],
                      [
                        ["FY 2025", "Finance|Finance|金融", "danone.md"],
                        ["Q4", "Sales|Ventes|销售", "volume.md"],
                      ],
                    )
                  : mini(
                      [
                        "Note|Note|笔记",
                        "Suggested task|Tâche proposée|建议待办",
                        "Status|Statut|状态",
                      ],
                      [
                        [
                          "FY 2025",
                          "Compare cash flows|Comparer les flux|对比现金流",
                          "Review|À valider|待确认",
                        ],
                        [
                          "SQL",
                          "Check duplicates|Vérifier les doublons|核对重复项",
                          "Review|À valider|待确认",
                        ],
                      ],
                    )
              }</div>`
            : `<a class="link" href="${i === 2 ? route("lab") : route("projects", lang, i === 3 ? "#case1" : "#case4")}">${t("View project|Voir le projet|查看项目")} ↗</a>`
        }</details>`,
    )
    .join("")}</section>`;
}
function boot() {
  document.documentElement.lang = lang;
  document.title = `Ayla Shao — ${home ? focus : page === "lab" ? "Business Lab" : page === "cv" ? contact : title}`;
  document.body.innerHTML =
    nav() +
    "<main>" +
    (home
      ? hero() + work() + profile() + automation() + recognition() + recommendation()
      : page === "projects"
        ? work() + automation()
        : page === "cv"
          ? cv() + recommendation()
          : lab()) +
    "</main>" +
    footer();
  const $ = (s) => document.querySelector(s),
    all = (s) => [...document.querySelectorAll(s)];
  $("#toggle").onclick = () => {
    let open = $("#menu").classList.toggle("open");
    $("#toggle").setAttribute("aria-expanded", open);
  };
  $("#menu").onclick = () => {
    if ($("#menu").classList.contains("open")) $("#toggle").click();
  };
  document.onkeydown = (e) => {
    if (e.key === "Escape" && $("#menu").classList.contains("open"))
      $("#toggle").click();
  };
  all("[data-filter]").forEach(
    (b) =>
      (b.onclick = () => {
        all("[data-filter]").forEach((a) =>
          a.setAttribute("aria-pressed", a === b),
        );
        all("[data-type]").forEach(
          (a) => (a.hidden = !a.dataset.type.includes(b.dataset.filter)),
        );
      }),
  );
  all(".outreach [data-step]").forEach((button) => {
    button.onclick = () => {
      const area = button.closest(".outreach");
      area.querySelectorAll("[data-step]").forEach((item) =>
        item.setAttribute("aria-pressed", item === button));
      area.querySelectorAll("[data-panel]").forEach((panel) =>
        panel.hidden = panel.dataset.panel !== button.dataset.step);
    };
  });
  if (!offline) {
    for (const l of langs) {
      const links=all('a[href*="files/Ayla-Shao-'+l.toUpperCase()+'.pdf"]');
      if(!links.length) continue;
      const live="https://rdhrayzbutamiluajotm.supabase.co/functions/v1/cv?lang="+l;
      const sync=async()=>{
        const status=await fetch(live+"&status=1",{cache:"no-store"}).then(r=>r.ok?r.text():"unknown").catch(()=>"unknown");
        for (const link of links) {
          link.href=status==="original"?file("Ayla-Shao-"+l.toUpperCase()+".pdf"):live+(link.hasAttribute("download")?"&download=1":"");
        }
      };
      for (const link of links) link.href=live+(link.hasAttribute("download")?"&download=1":"");
      sync();
      window.addEventListener("pageshow",e=>{if(e.persisted)sync()});
      document.addEventListener("visibilitychange",()=>{if(!document.hidden)sync()});
    }
  }
  landscape();
  if (page === "lab") activateLab();
  function showCase(hash) {
    const el = document.getElementById(hash.slice(1));
    if (el?.closest("details")) {
      const d = el.closest("details");
      if (d.hidden) document.querySelector('[data-filter=""]').click();
      d.open = true;
      el.scrollIntoView();
    }
  }
  window.addEventListener("hashchange", () => showCase(location.hash));
  all('a[href^="#case"]').forEach((a) => {
    a.addEventListener("click", () => {
      if (location.hash === a.hash) showCase(a.hash);
    });
  });
  const hash = location.hash.slice(1);
  if (hash && document.getElementById(hash)) {
    const target = document.getElementById(hash);
    if (target.closest("details")) target.closest("details").open = true;
    document.fonts.ready.then(() => target.scrollIntoView());
  }
  all("[data-lang]").forEach(
    (a) =>
      (a.onclick = () => {
        if (page !== "lab" && location.hash) a.hash = location.hash;
      }),
  );
}
boot();

