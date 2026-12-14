import fs from "fs";
import path from "path";
import vm from "vm";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

const code = [
  fs.readFileSync(path.join(root, "src/lunar-lite.ts"), "utf8"),
  fs.readFileSync(path.join(root, "src/smart-parser.ts"), "utf8"),
].join("\n");

const sandbox = {
  module: { exports: {} },
  exports: {},
  console,
  require: () => ({}),
  pad2: (n) => String(n).padStart(2, "0"),
  dateKey: (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
};
vm.createContext(sandbox);
vm.runInContext(code, sandbox);

const parseSmartInput = sandbox.parseSmartInput;

const categories = [
  {
    name: "餐饮",
    flow: "expense",
    subcategories: [{ name: "午餐", keywords: ["午饭", "午餐"] }],
  },
  {
    name: "交通",
    flow: "expense",
    subcategories: [{ name: "打车", keywords: ["滴滴", "打车"] }],
  },
  {
    name: "工资",
    flow: "income",
    subcategories: [],
  },
];

const tests = [
  {
    name: "午餐金额",
    input: "午餐22",
    expect: (p) => p && !p.error && p.amount === 22 && p.category === "餐饮",
  },
  {
    name: "分类和金额之间的空格",
    input: "午餐 26.8",
    expect: (p) => p && !p.error && p.amount === 26.8 && p.subcategory === "午餐",
  },
  {
    name: "空格金额像月日也当金额",
    input: "午餐 12.5",
    expect: (p) => {
      const now = new Date();
      const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
      return p && !p.error && p.amount === 12.5 && p.subcategory === "午餐" && String(p.datetime).startsWith(today);
    },
  },
  {
    name: "空格金额带元",
    input: "午饭 26.8元",
    expect: (p) => p && !p.error && p.amount === 26.8 && p.subcategory === "午餐",
  },
  {
    name: "句首月日仍是日期",
    input: "6.5午餐30",
    expect: (p) => p && !p.error && p.amount === 30 && p.subcategory === "午餐",
  },
  {
    name: "报销识别",
    input: "打车35报销",
    expect: (p) => p && p.reimburse === true && p.amount === 35,
  },
  {
    name: "空输入报错",
    input: "   ",
    expect: (p) => !p || p.error,
  },
  {
    name: "收入工资",
    input: "工资11000",
    expect: (p) => p && p.flow === "income" && p.amount === 11000,
  },
  {
    name: "中文金额三元",
    input: "可乐三元",
    expect: (p) => p && !p.error && p.amount === 3,
  },
  {
    name: "中文金额十五元",
    input: "打车十五元",
    expect: (p) => p && !p.error && p.amount === 15,
  },
  {
    name: "中文金额无元",
    input: "可乐三",
    expect: (p) => p && !p.error && p.amount === 3,
  },
  {
    name: "周天记到最近的周日",
    input: "周天理发20",
    expect: (p) => p && !p.error && p.amount === 20 && String(p.datetime).startsWith(expectedWeekdayKey("", "天")) && !String(p.note || "").includes("周"),
  },
  {
    name: "上周三",
    input: "上周三午餐22",
    expect: (p) => p && !p.error && p.amount === 22 && p.subcategory === "午餐" && String(p.datetime).startsWith(expectedWeekdayKey("上", "三")),
  },
  {
    name: "这周五可以是还没到的那天",
    input: "这周五打车10",
    expect: (p) => p && !p.error && p.amount === 10 && String(p.datetime).startsWith(expectedWeekdayKey("这", "五")),
  },
  {
    name: "星期天等同周天",
    input: "星期天午餐15",
    expect: (p) => p && !p.error && p.amount === 15 && String(p.datetime).startsWith(expectedWeekdayKey("", "日")),
  },
];

function expectedWeekdayKey(prefix, dayChar) {
  const index = { 天: 0, 日: 0, 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6 };
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const week = new Date(today);
  week.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  const weekday = index[dayChar];
  if (prefix === "上") week.setDate(week.getDate() - 7);
  else if (prefix === "下") week.setDate(week.getDate() + 7);
  else if (!prefix) {
    const add = weekday === 0 ? 6 : weekday - 1;
    const thisWeek = new Date(week);
    thisWeek.setDate(week.getDate() + add);
    if (thisWeek.getTime() > today.getTime()) week.setDate(week.getDate() - 7);
  }
  const add = weekday === 0 ? 6 : weekday - 1;
  const d = new Date(week);
  d.setDate(week.getDate() + add);
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

let failed = 0;
for (const t of tests) {
  const parsed = parseSmartInput(t.input, categories, {}, []);
  const ok = t.expect(parsed);
  if (ok) {
    console.log(`✓ ${t.name}`);
  } else {
    failed += 1;
    console.error(`✗ ${t.name}`, parsed);
  }
}

if (failed > 0) {
  process.exit(1);
}
console.log(`\n${tests.length} passed`);
