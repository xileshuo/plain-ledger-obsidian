const USAGE_GUIDE_PATH = "PlainLedger 使用说明.md";
const USAGE_GUIDE_VERSION = "2026-12-29-plainledger-v11";

const USAGE_GUIDE_CONTENT = `> **PlainLedger** 是运行在 Obsidian 里的独立记账面板——账单、分类、订阅规则都保存在**你的库内 JSON**，随 Obsidian / iCloud / Git 同步，不依赖第三方账 App，也不把数据上传到云端服务。

**和记帐 App 的区别：**

\`\`\`text
记帐 App：数据在 App 里，和笔记割裂
PlainLedger：数据在库里，和日记 / 项目 / 复盘同屏共存
\`\`\`

**核心优势一览：**

| 能力 | 说明 |
|------|------|
| 库内自持 | \`Finance/PlainLedger/ledger.json\` 纯文本，可备份、可 diff、可脚本处理 |
| 三种录入 | 智能一句话、手动表单、截图 OCR（支付宝 / 微信账单截图） |
| 订阅 & 周期 | 续费提醒、待入账、分期 / 周期规则，到期一键入账 |
| 月结结转 | 每月 1 日自动将当年累计净收支结转至当月（可关） |
| 多维视图 | 账本 / 统计 / 报表 五 Tab，口径统一；日历在账本内切换 |
| 日记联动 | 记账后可选追加一行到当日 \`.md\` 笔记 |
| 全平台 | Mac / Windows / iOS / Android Obsidian 同库同步 |

---

## 目录

- [[#一、PlainLedger 适合谁]]
- [[#二、安装与文件说明]]
- [[#三、如何打开面板]]
- [[#四、公版与体验版激活]]
- [[#五、记一笔：三种方式]]
- [[#六、账本：一眼看懂本月]]
- [[#七、账本 · 统计 · 报表]]
- [[#八、订阅 · 待入账 · 周期]]
- [[#九、设置页说明]]
- [[#十、数据文件与备份]]
- [[#十一、更新说明]]
- [[#十二、常见问题]]

---

## 一、PlainLedger 适合谁

- 已经在用 Obsidian 管理生活 / 工作，希望**记账和笔记在同一体系**
- 不想 monthly 再开一个 App，又希望有**预算、趋势、报表、日历**
- 需要**订阅 / 续费 / 分期**提醒，而不是只记流水
- 重视**数据所有权**——JSON 在本地，导出 Excel / CSV 随时可做

---

## 二、安装与文件说明

**最小安装（推荐）：**

\`\`\`text
你的库/.obsidian/plugins/plain-ledger/
├── main.js
├── manifest.json
├── styles.css
└── default-ledger.json   ← 公版样例 / 可选
\`\`\`

**可选：** \`vendor/lang/\` 仅在使用**截图 OCR** 且希望离线识别时需要；不用截图可省略。

**自动生成（无需打包）：**

| 文件 | 说明 |
|------|------|
| \`.obsidian/plugins/plain-ledger/data.json\` | 插件设置（预算、激活码等），Obsidian 首次保存时自动创建 |
| \`Finance/PlainLedger/ledger.json\` | 真实账单数据，首次记账或导入后生成 |

安装后在 **设置 → 第三方插件** 启用 PlainLedger，建议重载一次。

---

## 三、如何打开面板

- 左侧 Ribbon **钱包图标**
- 命令面板：**打开 PlainLedger 面板** / **记一笔**
- 底部 Tab：**账本 · 统计 · 记一笔 · 报表 · 设置**（记一笔为底栏居中按钮）
- **iOS 快捷指令**：主屏幕或背面轻点 → 打开 URL \`obsidian://plainledger?action=capture\`（设置 → **快捷指令** 可复制；说明见《PlainLedger快捷指令使用指南》）

---

## 四、公版与体验版激活

个人版无需激活，首次打开即可使用。

### 公版（需激活码）

1. 安装并启用插件后，**首次打开会自动加载**完整分类（18 类 · 117 二级）与 **6 笔示意账单**
2. 在侧边栏激活页复制设备指纹 \`PLG-XXXXXXXX\`（绑定 **Obsidian 库名称**）
3. 发给作者获取 \`KEY-XXXXXXXX\`，输入激活码并点击 **激活**
4. 激活成功后 **永久有效**（同一库 Mac / iPhone 共享）

### 体验版（48 小时试用）

1. 安装并启用后，在侧边栏激活页点击 **「开启 48 小时试用」**
2. 点击后 **自动注入** 完整分类（18 类 · 117 二级）与 **6 笔示意账单**，无需手动恢复样例
3. 试用期间全功能可用；到期后须输入激活码才能继续记账，**库内数据不会丢失**
4. 试用中可随时输入激活码转为永久版

> **更新日志**与**完整使用说明**不会在启动时自动弹出；请在激活页或 **设置 → 关于** 手动打开。

---

## 五、记一笔：三种方式

### 智能录入（推荐）

输入自然语言，例如：

\`\`\`text
午餐 28 餐饮
打车 35 交通
工资 15000 工作收入
\`\`\`

支持金额、分类关键词、时间词（昨天 / 周天 / 上周三 / 这周五等）。没写上 / 这 / 下时，取不晚于今天的那个周几。可在 **设置 → 全局关键词** 定制映射。

### 手动录入

选一级 / 二级分类、金额、时间、备注、是否报销等，适合精确补账。

### 截图 OCR

粘贴支付宝 / 微信账单截图，自动识别金额与商户（首次需准备 OCR 语言包，可离线 \`vendor/lang\` 或联网下载）。

手机上记一笔可用系统关闭，或从标题栏往下拉关闭。有取消或保存时，不再多一层关闭按钮。

---

## 六、账本：一眼看懂本月

- **本月支出**：当前自然月支出合计，旁边是较上月环比
- **横幅右侧**：同步状态，以及待入账笔数和金额。点开可入账；点「详情」进入这条订阅或周期规则，可看阶段并编辑
- **年累计结余**：当年 1 月起累计（**不含**结转）
- **预算环**：设置本月预算后显示进度，超支高亮
- **待入账**：订阅 / 周期到期项，在横幅右侧，不在收入或结余的位置
- **账单列表**：按日分组，支持搜索、分类筛选、报销筛选。手机点搜索后，上方区域收起，搜索框留在键盘上方

**月结行：** 每月 1 日系统自动生成，只读；日合计「支」不含月结。可在 **设置 → 基础与预算 → 月结自动结转** 关闭。

---

## 七、账本 · 统计 · 报表

| Tab | 你能看到什么 |
|-----|----------------|
| **账本** | 本月横幅、预算、待入账、账单列表；可切换 **日历** 热力视图 |
| **统计** | 汇总表（10 行滚动 + 表底总计同/环）· 时间行 ⓘ 提示 · 消费洞察 |
| **记一笔** | 底栏居中按钮，智能 / 手动 / 截图记账 |
| **报表** | 分类占比环图（含「其他」桶）、主题筛选、分类明细。点上方「收入 / 支出 / 结余」，下面的列表跟着只显示对应账单；筛选状态会记住 |

各页「结余 / 支出」口径与账本一致，避免不同 Tab 数字对不上。

---

## 八、订阅 · 待入账 · 周期

在 **设置 → 规则** Tab（与常用、分类、数据并列）：

- **订阅服务**：Netflix、iCloud+ 等续费周期，到期进入待入账
- **周期 / 分期**：固定周期扣款或分期计划
- **待入账**：首页横幅右侧点开后可入账；点「详情」进入这条规则（阶段记录和编辑），不会去分类。设置里的待入账列表同样可以入账

适合管理「还没扣款但已知将要发生」的支出，避免月底才发现漏记。

---

## 九、设置页说明

Obsidian **设置 → 第三方插件 → PlainLedger** 与面板激活页 **高级配置** 为同一入口。桌面端标题格式为 **PlainLedger 配置 · 个人版 v4.0.35**（版本号在标题末尾）。分类编辑、新增和规则弹窗会叠在设置页上面。

| Tab | 内容 |
|------|------|
| 授权 | 公版 / 体验版指纹 + 激活码（个人版无此项） |
| **常用** | 基础与预算、日记联动 |
| **分类** | 一级 / 二级分类管理。图标可上传图片、从 igoutu 搜彩色图标，或输入 emoji |
| **规则** | 待入账、订阅、周期、全局关键词（点标题折叠 / 展开） |
| **数据** | 导入导出、数据目录、数据文件路径 |
| **快捷指令** | iOS 主屏 / 背面轻点：复制记一笔链接 |
| **关于** | 更新日志、使用说明、作者与套装作品 |

公版首次打开或体验版 **开启试用** 后，内置完整分类体系（18 类 · 117 二级）与 6 笔示意账单；激活后 **分类** Tab 默认展开。

---

## 十、数据文件与备份

| 路径 | 内容 |
|------|------|
| \`Finance/PlainLedger/ledger.json\` | 账单、分类、订阅、周期规则 |
| \`.obsidian/plugins/plain-ledger/data.json\` | 插件设置 |

**建议：** 定期 **设置 → 数据管理 → 导出 JSON**；大改前先导出一版。

导入支持 **PlainLedger JSON**（整包替换）与 **Excel**（默认合并流水，保留订阅 / 周期规则）。

---

## 十一、更新日志

升级后**不会**在启动时自动弹出更新日志。

随时可在 **设置 → 关于 → 更新日志** 或激活页手动打开（本次更新默认展开，历史版本折叠）。

---

## 十二、常见问题

### Q：体验版需要手动导入样例吗？

不需要。点击 **「开启 48 小时试用」** 后会自动写入分类与 6 笔示意账单。

### Q：公版样例数据能删吗？

可以。激活后清空或导入自己的 Excel / JSON 即可。

### Q：为什么没有 data.json？

\`data.json\` 是 Obsidian 在保存设置时**自动生成**的，安装包里没有是正常的。

### Q：vendor 文件夹必须吗？

不必须。只有截图 OCR 且希望离线识别时才需要 \`vendor/lang/\`。

### Q：升级后还会自动弹使用说明或更新日志吗？

不会。启动时不再自动弹出任何引导或更新弹窗；**使用说明**、**更新日志**均在激活页或 **设置 → 关于** 手动打开。

---

## 一句话总结

**Obsidian 是你的知识库，PlainLedger 是你的账本——数据留在库里，记一笔、看统计、管订阅，都在同一个面板完成。**
`;

async function ensureWelcomeGuideFile(app, settings, saveSettings) {
  try {
    const alreadyCurrent = settings?.welcomeGuideVersion === USAGE_GUIDE_VERSION;
    let guideFile = app.vault.getAbstractFileByPath(USAGE_GUIDE_PATH);
    if (!guideFile) {
      guideFile = await app.vault.create(USAGE_GUIDE_PATH, USAGE_GUIDE_CONTENT);
    } else if (!alreadyCurrent) {
      await app.vault.modify(guideFile, USAGE_GUIDE_CONTENT);
    }
    if (settings && saveSettings && !alreadyCurrent) {
      settings.welcomeGuideVersion = USAGE_GUIDE_VERSION;
      await saveSettings();
    }
    return guideFile;
  } catch (err) {
    console.warn("[PlainLedger] usage guide file", err);
    return null;
  }
}

async function openUsageGuideInNewTab(app, settings, saveSettings) {
  await ensureWelcomeGuideFile(app, settings, saveSettings);
  try {
    const file = app.vault.getAbstractFileByPath(USAGE_GUIDE_PATH);
    if (!file) return;
    const leaf = app.workspace.getLeaf("tab");
    await leaf.openFile(file);
    app.workspace.revealLeaf(leaf);
  } catch (err) {
    console.warn("[PlainLedger] open usage guide", err);
  }
}

const WELCOME_GUIDE_DISMISSED = "dismissed";

function showWelcomeGuideModal(app, plugin, options = {}) {
  if (!options.force && plugin.settings.welcomeGuideVersion === WELCOME_GUIDE_DISMISSED) return;
  plugin._welcomeShownThisSession = true;
  if (typeof injectUpdateNoticeStyles === "function") injectUpdateNoticeStyles();

  const modal = new Modal(app);
  modal.modalEl.addClass("plg-update-modal");
  modal.titleEl.hide();
  modal.contentEl.empty();

  const wrap = modal.contentEl.createDiv({ cls: "plg-update-wrap" });
  const hero = wrap.createDiv({ cls: "plg-update-hero" });
  hero.createDiv({ cls: "plg-update-badge", text: "指南" });
  hero.createEl("h2", { cls: "plg-update-title", text: "PlainLedger 快速上手" });
  hero.createEl("p", {
    cls: "plg-update-subtitle",
    text: "快速上手弹窗，需手动打开；完整文档见《PlainLedger 使用说明》。",
  });

  const body = wrap.createDiv({ cls: "plg-update-body" });
  const block = body.createDiv({ cls: "plg-update-section" });
  block.createDiv({ cls: "plg-update-section-head", text: "快速上手" });
  const list = block.createEl("ul", { cls: "plg-update-list" });
  const tips = typeof PLUGIN_EDITION === "string" && PLUGIN_EDITION === "trial24h"
    ? [
      "左侧钱包图标打开 PlainLedger 面板",
      "侧边栏点击「开启 48 小时试用」后自动加载 18 类 · 117 二级与 6 笔示意账单",
      "三种记一笔：智能一句话、手动表单、截图 OCR",
      "试用到期后输入激活码即可永久使用，库内数据不丢失",
      "分类 / 订阅 / 周期在设置页管理；完整说明可在设置中打开",
    ]
    : typeof PLUGIN_EDITION === "string" && PLUGIN_EDITION === "public"
    ? [
      "左侧钱包图标打开 PlainLedger 面板",
      "公版已内置 18 类 · 117 个二级分类，仅 6 笔示意账单",
      "三种记一笔：智能一句话、手动表单、截图 OCR",
      "公版需激活码；激活后永久有效，同库 Mac / iPhone 共享",
      "分类 / 订阅 / 周期在设置页管理；完整说明可在设置中打开",
    ]
    : [
      "左侧钱包图标打开 PlainLedger 面板",
      "三种记一笔：智能一句话、手动表单、截图 OCR",
      "账本 / 统计 / 报表 五 Tab 口径统一",
      "分类 / 订阅 / 周期在设置页管理",
      "数据保存在库内 JSON，随 iCloud / Git 同步",
    ];
  tips.forEach((note, idx) => {
    const item = list.createEl("li", { cls: "plg-update-item" });
    item.createSpan({ cls: "plg-update-num", text: String(idx + 1) });
    item.createSpan({ text: note });
  });

  const foot = wrap.createDiv({ cls: "plg-update-foot" });
  const btn = foot.createEl("button", { cls: "plg-update-btn", text: "知道了" });
  btn.onclick = async () => {
    plugin.settings.welcomeGuideVersion = WELCOME_GUIDE_DISMISSED;
    await plugin.saveSettings();
    modal.close();
  };

  modal.open();
  if (typeof elevateUpdateModalLayer === "function") elevateUpdateModalLayer(modal);
}

/** 设置页 / 激活页手动打开完整 Markdown 说明 */
async function openWelcomeGuideOnce(app, settings, saveSettings, options = {}) {
  void options;
  await openUsageGuideInNewTab(app, settings, saveSettings);
}
