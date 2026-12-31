// All amounts in millions of euros. Simulated customers, independent binary shares.
const initial = [3, -2, 5, 50, 50, 50, 0],
  neutral = [0, 0, 0, 50, 50, 50, 0];
const season = [7, 7, 8, 8, 8, 8, 9, 8, 8, 9, 10, 10];
function model([p, v, c, m, d, r, x]) {
  let rows = [],
    sales = 0,
    cost = 0;
  for (let a of [-1, 1])
    for (let b of [-1, 1])
      for (let e of [-1, 1])
        for (let k of [-1, 1]) {
          const weight = (s, z) => (s > 0 ? z : 100 - z) / 100;
          const units =
            10 *
            (1 + v / 100) *
            weight(a, m) *
            weight(b, d) *
            weight(e, r) *
            0.5;
          const revenue =
            units *
            (10 + 2 * a + b - 0.5 * e + 0.4 * k) *
            (1 + p / 100) *
            (1 + (e > 0 ? x / 100 : 0));
          const variable =
            units * (6 + 0.8 * a + 0.4 * b - 0.2 * e + 0.1 * k) * (1 + c / 100);
          rows.push({
            keys: [a, b, e, k],
            units,
            revenue,
            contribution: revenue - variable,
          });
          sales += revenue;
          cost += variable;
        }
  const profit = sales - cost - 20;
  return {
    sales,
    cost,
    profit,
    margin: (profit / sales) * 100,
    rows,
    target: ((40 + cost) * (100 + p)) / sales - 100,
  };
}
function bridge(state) {
  let temp = [...neutral],
    prev = 20;
  return [1, 0, 2, 3, 4, 5, 6].map((i) => {
    temp[i] = state[i];
    let next = model(temp).profit;
    const diff = next - prev;
    prev = next;
    return diff;
  });
}
const labels = [
  "Selling price|Prix de vente|售价",
  "Sales volume|Volume vendu|销量",
  "Unit cost|Coût unitaire|单位成本",
  "Premium share|Part premium|高端产品占比",
  "Direct sales share|Part en direct|直销占比",
  "Export share|Part export|出口占比",
  "FX on export sales|Change sur les ventes export|出口收入汇率影响",
];
const bounds = [
  [-10, 15],
  [-20, 20],
  [-10, 20],
  [10, 90],
  [10, 90],
  [10, 90],
  [-15, 15],
];
const signed = (n, k = 2) => (n > 0.000001 ? "+" : "") + fmt(n, k);
const fmt = (n, k = 2) =>
  (Math.abs(n) < 0.000001 ? 0 : n).toLocaleString(lang, {
    minimumFractionDigits: k,
    maximumFractionDigits: k,
  });
const labEl = (id) => document.getElementById(id);
let state = [...initial],
  role = 0,
  dimension = 0,
  close = 11;
function lab() {
  const range = (i) =>
    `<label class="control"><span>${t(labels[i])}</span><output id="o${i}" for="r${i}"></output><input type="range" min="${bounds[i][0]}" max="${bounds[i][1]}" value="${state[i]}" id="r${i}"></label>`;
  return `<section class="wrap lab" id="lab"><div class="kicker">${t("Operating model · Simulated data · €M|Modèle de gestion · Données simulées · M€|经营模型 · 模拟数据 · 百万欧元")}</div><h1>Business <em>Lab</em></h1>
 <div class="roles">${["FP&A", "Commercial Finance|Finance commerciale|商业财务", "Business Analytics|Analyse commerciale|商业分析"].map((s, i) => `<button data-role="${i}">${t(s)}</button>`).join("")}</div>
 <div class="board"><aside><div class="fine">${t("Assumptions|Hypothèses|调整假设")}<button id="reset">${t("Reset|Réinitialiser|重置")} ↺</button></div>${[0, 1, 2].map(range).join("")}
 <details id="more"><summary>${t("Mix, channels & FX|Mix, canaux et change|组合、渠道与汇率")}</summary>${[3, 4, 5, 6].map(range).join("")}</details></aside>
 <div class="results"><div id="kpis" aria-live="polite"></div><div id="decision"></div><div id="view"></div></div></div>
 <div class="bridge"><h3>${t("Operating profit bridge|Variation du résultat opérationnel|营业利润变动桥接")} · €M</h3><div id="water"></div></div>
 <details class="tool"><summary>${t("Assumptions and limitations|Hypothèses et limites|假设与局限")}</summary><p>${t("Budget assumes 10M units at €10, variable cost €6 per unit and €20M fixed costs. Each share starts at 50%. Premium, direct, export and customer B add €2, €1, −€0.50 and €0.40 to price, and €0.80, €0.40, −€0.20 and €0.10 to cost. The opposite segments use reversed signs. FX affects export revenue only. The bridge applies changes from left to right. Demand is set manually.|Budget de 10 M d’unités à 10 €, coût variable de 6 € et coûts fixes de 20 M€. Chaque part démarre à 50 %. Premium, direct, export et client B modifient le prix de 2, 1, −0,50 et 0,40 €, le coût de 0,80, 0,40, −0,20 et 0,10 €. Les segments opposés inversent les signes. Seules les ventes export subissent le change. Les effets sont appliqués de gauche à droite. La demande est saisie manuellement.|预算销量 1,000 万件，单价 10 欧元，单位变动成本 6 欧元，固定成本 2,000 万欧元。各维度初始各占一半。高端、直销、出口和客户 B 的单价分别调整 2、1、−0.5、0.4 欧元，成本分别调整 0.8、0.4、−0.2、0.1 欧元。另一组取相反数。汇率仅影响出口收入。桥接图从左到右依次归因，销量由用户设定。")}</p></details>
 <div class="actions files">${caseLink("forecast.xlsx", "Excel · 2027")}<button class="link" id="export">${t("Current forecast|Prévision actuelle|当前预测")} CSV ↓</button><button class="link" id="print">${t("Print or save PDF|Imprimer ou enregistrer en PDF|打印或保存 PDF")}</button><a class="link" href="${github}/Ayla-S9.github.io/blob/main/lab.js">${t("Source code|Code source|源代码")} ↗</a></div>
 <p class="note">${t("Excel opens with the original assumptions. CSV follows the sliders. The public case below is separate from the simulation.|Excel reprend les hypothèses initiales. Le CSV reprend vos réglages. Le cas public ci-dessous est indépendant de la simulation.|Excel 采用初始假设，CSV 随当前参数导出。下方财报案例独立于模拟模型。")}</p>
 ${danone()}<a class="link" href="https://www.insee.fr/fr/statistiques/2830276">INSEE ↗</a></section>`;
}
function activateLab() {
  const qs = new URLSearchParams(location.search);
  if (qs.has("s")) {
    let a = qs.get("s").split(",").map(Number);
    if (
      a.length === 7 &&
      a.every(
        (n, i) => Number.isInteger(n) && n >= bounds[i][0] && n <= bounds[i][1],
      )
    )
      state = a;
  }
  for (const [key, max] of [
    ["role", 2],
    ["dim", 3],
    ["close", 23],
  ]) {
    let n = Number(qs.get(key));
    if (!qs.has(key) || !Number.isInteger(n) || n < 0 || n > max) continue;
    if (key === "role") role = n;
    if (key === "dim") dimension = n;
    if (key === "close") close = n;
  }
  const set = () => {
    state.forEach((v, i) => (labEl("r" + i).value = v));
    renderLab();
  };
  document.querySelectorAll("[data-role]").forEach(
    (b) =>
      (b.onclick = () => {
        role = +b.dataset.role;
        renderLab();
      }),
  );
  labels.forEach(
    (_, i) =>
      (labEl("r" + i).oninput = (e) => {
        state[i] = +e.target.value;
        renderLab();
      }),
  );
  labEl("reset").onclick = () => {
    state = [...initial];
    close = 11;
    dimension = 0;
    set();
  };
  labEl("print").onclick = () => {
    const more = labEl("more"),
      monthly = labEl("monthly"),
      had = more.open,
      show = monthly?.open;
    more.open = true;
    if (monthly) monthly.open = true;
    window.addEventListener(
      "afterprint",
      () => {
        more.open = had;
        if (monthly) monthly.open = show;
      },
      { once: true },
    );
    window.print();
  };
  getForecastRows = () => [
      [
        "Month",
        "Status",
        "Budget profit EUR M",
        "Actual profit EUR M",
        "Forecast profit EUR M",
        "Forecast revenue EUR M",
        "Forecast margin %",
        "Price %",
        "Volume %",
        "Cost %",
        "Premium %",
        "Direct %",
        "Export %",
        "FX %",
      ],
      ...months(model(state)).map((r) => [
        r.iso,
        r.closed ? "Closed simulation" : "Forecast",
        r.budget,
        r.actual ?? "",
        r.fc,
        r.sales,
        r.margin,
        ...(r.closed ? r.prior : state),
      ]),
    ].map(row=>row.map(x=>typeof x==="number"?+x.toFixed(6):x));
  labEl("export").onclick = () => {
    const rows = getForecastRows();
    const url = URL.createObjectURL(
      new Blob(
        [
          rows
            .map((r) =>
              r
                .map((x) => (typeof x === "number" ? +x.toFixed(6) : x))
                .join(","),
            )
            .join("\r\n"),
        ],
        { type: "text/csv" },
      ),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "Business-Lab.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };
  set();
}
function dateAt(i) {
  return new Date(Date.UTC(2026, i, 1));
}
function months(m) {
  return Array.from({ length: 24 }, (_, j) => {
    let i = close - 11 + j,
      month = ((i % 12) + 12) % 12,
      scale = season[month] / 100,
      closed = j < 12;
    const prior = [2, -1, 3, 50, 50, 50, 0];
    let forecast = closed ? model(prior) : m;
    const actual = closed
      ? model([
          2 + (month % 3),
          (month % 4) - 2,
          2 + (month % 5),
          50,
          50,
          50,
          0,
        ]).profit * scale
      : null;
    return {
      iso: dateAt(i).toISOString().slice(0, 7),
      budget: 20 * scale,
      actual,
      fc: forecast.profit * scale,
      sales: forecast.sales * scale,
      margin: forecast.margin,
      prior,
      closed,
    };
  });
}
function fp(m) {
  const data = months(m),
    sum = (k) => data.slice(0, 12).reduce((a, r) => a + r[k], 0);
  const rows = data.map((r) => [
    r.iso,
    fmt(r.budget),
    r.closed ? fmt(r.actual) : "—",
    fmt(r.fc),
    signed((r.actual ?? r.fc) - r.budget),
  ]);
  const header = [
    "Month|Mois|月份",
    "Budget|Budget|预算",
    "Actual|Réel|实际",
    "Forecast|Prévision|预测",
    "Δ €M",
  ];
  return `<div class="line"><h3>${t("Rolling forecast|Prévision glissante|滚动预测")}</h3><label>${t("Last close|Clôture|结账月")} <select id="close">${Array.from({ length: 24 }, (_, i) => `<option value="${i}" ${i === close ? "selected" : ""}>${dateAt(i).toISOString().slice(0, 7)}</option>`).join("")}</select></label></div>
 <p class="note">${t("Operating profit · Closed months compare simulated actuals with the original forecast. The next 12 months follow the sliders. Variance is against budget.|Résultat opérationnel · Les mois clos comparent le réalisé simulé aux prévisions initiales. Les curseurs modifient les 12 mois suivants. Écart au budget.|营业利润 · 已结账月份对比模拟实际与原预测，未来 12 个月随滑杆变化。差额以预算为基准。")}</p>
 ${mini(header, [
   [
     t("Last 12m|12 m passés|过去12月"),
     fmt(20),
     fmt(sum("actual")),
     fmt(sum("fc")),
     signed(sum("actual") - 20),
   ],
   [
     t("Next 12m|12 m à venir|未来12月"),
     fmt(20),
     "—",
     fmt(m.profit),
     signed(m.profit - 20),
   ],
 ])}
 <details class="tool" id="monthly"><summary>${t("Monthly detail|Détail mensuel|月度明细")} · ${data[12].iso} → ${data[23].iso}</summary>${mini(header, rows)}</details>`;
}
function pricing(m) {
  let rows = [-5, -2, 0, 2, 5].map((change) => {
    let b = [...state];
    b[1] += change;
    let adjusted = model(b);
    return [
      signed(b[1], 0) + "%",
      signed(adjusted.target) + "%",
      fmt(adjusted.profit),
      signed(adjusted.profit - 20),
    ];
  });
  return `<h3>${t("Price needed to earn €20M|Prix requis pour dégager 20 M€|实现 2,000 万欧元利润所需调价")} · ${signed(m.target)}%</h3><p class="note">${t("Vary demand by up to 5 percentage points around your selection. Profit uses your chosen price.|La demande varie de ±5 points autour de votre choix. Le résultat utilise le prix sélectionné.|在所选销量上下浮动最多 5 个百分点。利润按当前售价计算。")}</p>${mini(["Volume|Volume|销量", "Required price Δ|Δ prix requis|所需调价", "Profit|Résultat|利润", "Δ €M"], rows)}`;
}
function analytics(m) {
  let dims = [
    "Product|Produit|产品",
    "Channel|Canal|渠道",
    "Region|Région|地区",
    "Customer|Client|客户",
  ];
  const names = [
    ["Core|Standard|基础", "Premium|Premium|高端"],
    ["Retail|Distribution|经销", "Direct|Direct|直销"],
    ["France|France|法国", "Export|Export|出口"],
    ["A", "B"],
  ];
  let rows = names[dimension].map((n, i) => {
    let items = m.rows.filter((r) => r.keys[dimension] === i * 2 - 1),
      total = (k) => items.reduce((a, r) => a + r[k], 0);
    return [
      n,
      fmt(total("units")),
      fmt(total("revenue")),
      fmt(total("contribution")),
      fmt((total("contribution") / total("revenue")) * 100, 1) + "%",
    ];
  });
  return `<div class="line"><h3>${t("Contribution by segment|Contribution par segment|细分贡献分析")}</h3><select id="dim" aria-label="${t("Segment|Segment|维度")}">${dims.map((s, i) => `<option value="${i}" ${dimension === i ? "selected" : ""}>${t(s)}</option>`).join("")}</select></div>
 ${mini([dims[dimension], "Units (M)|Qté (M)|百万件", "Sales|Ventes|收入", "CM|MCV|贡献", "%"], rows)}
 <p class="note">${t("Contribution is revenue less variable costs. Deduct €20M fixed costs once across both rows. A and B are fictional customers with equal volumes.|La marge sur coûts variables exclut les 20 M€ de coûts fixes communs. A et B sont deux clients fictifs de même volume.|贡献为收入减变动成本，两行合计后再扣除 2,000 万欧元固定费用。A、B 为销量相同的虚拟客户。")}</p>`;
}
function renderLab() {
  const m = model(state),
    d = bridge(state),
    diff = m.profit - 20;
  const terms = [
    "Volume|Volume|销量",
    "Price|Prix|价格",
    "Cost|Coût|成本",
    "Product|Produit|产品",
    "Channel|Canal|渠道",
    "Region|Région|地区",
    "FX|Change|汇率",
  ];
  const worst = d.indexOf(Math.min(...d));
  let monthly = labEl("monthly")?.open;
  document
    .querySelectorAll("[data-role]")
    .forEach((b) => b.setAttribute("aria-pressed", +b.dataset.role === role));
  document
    .querySelectorAll("[data-lang]")
    .forEach(
      (a) =>
        (a.href =
          route("lab", a.dataset.lang) +
          "&role=" +
          role +
          "&dim=" +
          dimension +
          "&close=" +
          close +
          "&s=" +
          state.join(",")),
    );
  state.forEach(
    (n, i) =>
      (labEl("o" + i).textContent =
        (n > 0 && (i < 3 || i === 6) ? "+" : "") + n + "%"),
  );
  labEl("kpis").innerHTML = [
    "Revenue|Ventes|营业收入",
    "Operating profit|Résultat opérationnel|营业利润",
    "Margin|Marge|利润率",
  ]
    .map(
      (l, i) =>
        `<div><small>${t(l)}</small><b>${fmt([m.sales, m.profit, m.margin][i])}${i === 2 ? "%" : ""}</b><span>${signed([m.sales - 100, diff, m.margin - 20][i])}${i === 2 ? " pp" : " M€"}</span></div>`,
    )
    .join("");
  const recommendation = [
    (diff < -0.00001
      ? t(
          "Below budget. Test cost reductions or a price change before committing spend.|Sous le budget. Tester des économies ou une hausse de prix avant d’engager les dépenses.|利润低于预算。承诺支出前，先测试降本或调价空间。",
        )
      : t(
          "Budget met. Stress-test lower volumes before releasing funds.|Budget atteint. Simuler une baisse des volumes avant de débloquer les fonds.|利润达到预算。批准支出前先测试销量下行情景。",
        )) +
      " Δ " +
      signed(diff) +
      " M€",
    (diff < -0.00001
      ? t(
          "Test a higher price with a small customer group. The remaining gap at this volume is|Tester une hausse sur un échantillon de clients. Écart à combler à ce volume|先选小范围客户测试提价。保持销量不变，调价幅度还差",
        )
      : t(
          "Keep the proposed price and monitor demand. Headroom at this volume is|Conserver ce prix et suivre la demande. Marge de sécurité à ce volume|可保持当前报价并跟踪需求。调价幅度高出底线",
        )) +
      " " +
      fmt(Math.abs(m.target - state[0])) +
      " pp",
    d[worst] < -0.00001
      ? t(
          "Investigate the largest drag first|Examiner en priorité la principale baisse|优先核查最大负向因素",
        ) +
        " · " +
        t(terms[worst]) +
        " " +
        signed(d[worst]) +
        " M€"
      : t(
          "No negative driver. Check segment margins before scaling.|Aucun effet négatif. Vérifier les marges par segment avant expansion.|没有负向驱动因素。扩大规模前先检查分组贡献率。",
        ),
  ];
  labEl("decision").textContent =
    recommendation[role] +
    (role === 0
      ? " · " +
        t("Target price change|Variation de prix requise|达标所需调价") +
        " " +
        signed(m.target) +
        "%"
      : "");
  labEl("view").innerHTML = [fp, pricing, analytics][role](m);
  if (role === 0) {
    labEl("monthly").open = !!monthly;
    labEl("close").onchange = (e) => {
      close = +e.target.value;
      renderLab();
      labEl("close").focus({ preventScroll: true });
    };
  }
  if (role === 2)
    labEl("dim").onchange = (e) => {
      dimension = +e.target.value;
      renderLab();
      labEl("dim").focus({ preventScroll: true });
    };
  let labels2 = ["Budget|Budget|预算", ...terms, "Forecast|Prévision|预测"];
  let y = 0,
    steps = [20, ...d, m.profit].map((n, i) => {
      if (i === 8) y = 0;
      let a = y;
      y += n;
      return [a, y];
    });
  let hi = Math.max(...steps.flat()),
    lo = Math.min(...steps.flat()),
    pos = (x) => ((hi - x) / (hi - lo)) * 75 + 13;
  labEl("water").innerHTML = steps
    .map(
      ([a, b], i) =>
        `<div><span style="top:${Math.min(pos(a), pos(b))}%">${i === 0 || i === 8 ? fmt(b) : signed(b - a)}</span><i style="--mobile:${Math.max(0.3, Math.abs(pos(a) - pos(b)) * 0.46)}%;top:${Math.min(pos(a), pos(b))}%;height:${Math.max(0.5, Math.abs(pos(a) - pos(b)))}%;background:${i === 0 || i === 8 ? "#144d40" : b < a - 1e-6 ? "#dc6740" : "#67a688"}"></i><small>${t(labels2[i])}</small></div>`,
    )
    .join("");
}
