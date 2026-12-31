const page = document.body.dataset.page,
  home = page === "home",
  prefix = document.body.dataset.root,
  offline = location.protocol === "file:";
const langs = ["en", "fr", "zh"];
let lang = document.documentElement.lang,
  params = new URLSearchParams(location.search);
if (!home) {
  let saved = "";
  try {
    saved = localStorage.getItem("ayla-language");
  } catch {}
  lang = [params.get("lang"), location.hash.slice(1), saved, "en"].find((k) =>
    langs.includes(k),
  );
}
try {
  localStorage.setItem("ayla-language", lang);
} catch {}
const t = (s) => s.split("|")[langs.indexOf(lang)] ?? s.split("|")[0];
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
const file = (f) => prefix + "files/" + f;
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
  ai = t("AI & automation|IA et automatisation|AI 与自动化"),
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
    "I segmented 150+ prospects in France, the UK and the Nordics by purchasing cycle, budget fit and privacy requirements. I tracked weekly progress from first contact to demo.|J’ai classé plus de 150 prospects en France, au Royaume-Uni et dans les pays nordiques selon le calendrier d’achat, le budget et les exigences de confidentialité. Chaque semaine, je suivais le passage du premier contact à la démo.|按采购周期、预算匹配度与隐私要求为法国、英国及北欧的 150 多家潜在客户分层，每周跟踪从初次接触到产品演示的进展。",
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
        `<article class="job"><time>${date}</time><div><h3>${company}</h3><span>${t(role)}</span></div><p>${t(copy)}</p></article>`,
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
  return `<header><div class="wrap bar"><a class="logo" href="${route()}"><img src="${prefix}mark.svg" width="31" height="31" alt="">Ayla Shao</a><nav id="menu">${links.map(([href, label]) => `<a href="${href}">${label}</a>`).join("")}</nav><div class="langs">${langs.map((l, i) => `<a lang="${l}" data-lang="${l}" href="${route(home ? "" : page, l)}" aria-current="${lang === l}">${["EN", "FR", "中"][i]}</a>`).join("")}</div><button id="toggle" aria-controls="menu" aria-expanded="false" aria-label="Menu"><i></i><i></i></button></div></header>`;
}
function hero() {
  return `<section class="hero wrap" id="home"><div><div class="kicker">${focus}</div><h1>Ayla <em>Shao</em></h1><p class="lead">${bio}</p>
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
function recognition() {
  return `<section id="recognition" class="wrap split"><div><h2>${awards}</h2><p>SKEMA Business School · Capstone</p></div><div class="grades"><div>${t("Written research report|Rapport de recherche écrit|书面研究报告")}<b>95<small>/100</small></b></div><div>${t("Final presentation|Soutenance finale|最终展示")}<b>100<small>/100</small></b></div><div>TOEIC Listening & Reading<b>915<small>/990</small></b></div></div></section>`;
}
function profile() {
  return `<section class="wrap split" id="about"><div><h2>${about}</h2></div><div><h3>${t("From Shanghai to the French Riviera|De Shanghai à la Côte d’Azur|从上海到法国蔚蓝海岸")}</h3><p>${t("Four years in fashion retail taught me to look for what a margin hides. A freight charge, a delivery delay or a change in product mix can each change the answer. At SKEMA, I’m building on that experience through corporate finance and audit.|Quatre ans dans le prêt-à-porter m’ont appris à décomposer une marge. Un coût de transport, un retard ou une évolution du mix produit peuvent changer le diagnostic. À SKEMA, j’approfondis ces questions en finance d’entreprise et en audit.|在服装零售行业工作的四年里，我学会了从一笔运费、一次交期延误或一次产品组合变化追溯毛利波动的原因。现在我在 SKEMA 继续学习公司金融和审计。")}</p><p><b>SKEMA Business School</b><br>Global BBA · Corporate Finance · ${t("Expected July 2028|Diplôme prévu en juillet 2028|预计 2028 年 7 月毕业")}</p><p><b>Shanghai Business School</b><br>${t("Associate degree in International Business|Diplôme en commerce international (cycle court)|国际商务专科")} · 2022</p><p id="skills">${skills}</p></div></section><section id="experience" class="wrap block"><h2>${experience}</h2>${jobList()}</section>`;
}
function footer() {
  return `<footer id="contact"><div class="wrap"><h2>${contact}</h2><a class="mail" href="mailto:${email}">${email} ↗</a><div class="actions">${cvbutton}<a class="link" href="${route("cv")}">${t("All CVs|Tous les CV|所有简历")} →</a>${connect}<a class="link" href="${github}">GitHub ↗</a></div><div class="fine">© 2026 Ayla Shao <a href="#top">${t("Back to top|Haut de page|回到顶部")} ↑</a></div></div></footer>`;
}
function cv() {
  return `<section class="wrap block"><h1>${contact}</h1><p class="lead">${start}<br>${terms}</p><div class="cvgrid">${langs.map((l, i) => `<div><h3>${["English", "Français", "中文"][i]}</h3><div class="actions"><a href="${file("Ayla-Shao-" + l.toUpperCase() + ".pdf")}" class="link">PDF ↗</a>${caseLink("Ayla-Shao-" + l.toUpperCase() + ".pdf", dl)}</div></div>`).join("")}</div><p>${skills}</p><div class="actions"><a class="link" href="mailto:${email}">${email} ↗</a>${connect}</div></section>`;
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
      t("B2B prospecting|Prospection B2B|B2B 客户分层"),
      "150+",
      "Prospects researched|Prospects étudiés|潜在客户研究",
      "Who is ready for a demo?|À qui proposer une démo ?|哪些客户可以安排演示？",
      `<p>${t("I mapped procurement cycles, budget fit and privacy review requirements. In this example each confirmed criterion earns one point. L02 has budget and privacy clearance but no procurement window, so the next call should establish timing.|J’ai étudié les cycles d’achat, les budgets et les exigences de confidentialité. Dans cet exemple, chaque critère confirmé vaut un point. Pour L02, le budget et la confidentialité sont validés. Il reste à préciser le calendrier d’achat.|我按采购周期、预算匹配与隐私要求对客户分层。模拟规则中，每确认一项记一分。L02 已确认预算和隐私条件，下次沟通应先问清采购窗口。")}</p>${mini(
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
  return `<section id="automation" class="wrap block"><h2>${ai}</h2>${cards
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
      ? hero() + work() + profile() + automation() + recognition()
      : page === "projects"
        ? work() + automation()
        : page === "cv"
          ? cv()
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
  landscape();
  if (page === "lab") activateLab();
  window.addEventListener("hashchange", () => {
    const el = document.getElementById(location.hash.slice(1));
    if (el?.closest("details")) {
      const d = el.closest("details");
      if (d.hidden) document.querySelector('[data-filter=""]').click();
      d.open = true;
      el.scrollIntoView();
    }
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
