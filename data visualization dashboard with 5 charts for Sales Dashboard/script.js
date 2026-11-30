const regionFilter = document.getElementById("regionFilter");
const quarterFilter = document.getElementById("quarterFilter");

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

const compactCurrency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1
});

const salesData = [
  { month: "Jan", quarter: "Q1", region: "North", category: "Software", channel: "Online", product: "CRM Suite", sales: 82000, profit: 24600, orders: 210 },
  { month: "Jan", quarter: "Q1", region: "South", category: "Hardware", channel: "Partner", product: "POS Terminal", sales: 61000, profit: 12200, orders: 145 },
  { month: "Jan", quarter: "Q1", region: "East", category: "Services", channel: "Direct", product: "Implementation", sales: 47000, profit: 16450, orders: 72 },
  { month: "Jan", quarter: "Q1", region: "West", category: "Subscriptions", channel: "Retail", product: "Analytics Pro", sales: 53000, profit: 19080, orders: 166 },
  { month: "Feb", quarter: "Q1", region: "North", category: "Subscriptions", channel: "Online", product: "Analytics Pro", sales: 91000, profit: 32760, orders: 238 },
  { month: "Feb", quarter: "Q1", region: "South", category: "Software", channel: "Direct", product: "CRM Suite", sales: 69000, profit: 22080, orders: 171 },
  { month: "Feb", quarter: "Q1", region: "East", category: "Hardware", channel: "Partner", product: "POS Terminal", sales: 58000, profit: 11600, orders: 132 },
  { month: "Feb", quarter: "Q1", region: "West", category: "Services", channel: "Retail", product: "Support Plan", sales: 44000, profit: 14080, orders: 91 },
  { month: "Mar", quarter: "Q1", region: "North", category: "Services", channel: "Direct", product: "Implementation", sales: 72000, profit: 25200, orders: 88 },
  { month: "Mar", quarter: "Q1", region: "South", category: "Subscriptions", channel: "Online", product: "Analytics Pro", sales: 79000, profit: 28440, orders: 205 },
  { month: "Mar", quarter: "Q1", region: "East", category: "Software", channel: "Retail", product: "CRM Suite", sales: 64000, profit: 20480, orders: 154 },
  { month: "Mar", quarter: "Q1", region: "West", category: "Hardware", channel: "Partner", product: "POS Terminal", sales: 68000, profit: 13600, orders: 149 },
  { month: "Apr", quarter: "Q2", region: "North", category: "Hardware", channel: "Partner", product: "POS Terminal", sales: 76000, profit: 15200, orders: 164 },
  { month: "Apr", quarter: "Q2", region: "South", category: "Services", channel: "Direct", product: "Support Plan", sales: 56000, profit: 17920, orders: 102 },
  { month: "Apr", quarter: "Q2", region: "East", category: "Subscriptions", channel: "Online", product: "Analytics Pro", sales: 83000, profit: 29880, orders: 226 },
  { month: "Apr", quarter: "Q2", region: "West", category: "Software", channel: "Retail", product: "CRM Suite", sales: 73000, profit: 23360, orders: 187 },
  { month: "May", quarter: "Q2", region: "North", category: "Software", channel: "Direct", product: "CRM Suite", sales: 94000, profit: 30080, orders: 224 },
  { month: "May", quarter: "Q2", region: "South", category: "Hardware", channel: "Partner", product: "POS Terminal", sales: 71000, profit: 14200, orders: 157 },
  { month: "May", quarter: "Q2", region: "East", category: "Services", channel: "Online", product: "Implementation", sales: 62000, profit: 21700, orders: 81 },
  { month: "May", quarter: "Q2", region: "West", category: "Subscriptions", channel: "Retail", product: "Analytics Pro", sales: 88000, profit: 31680, orders: 241 },
  { month: "Jun", quarter: "Q2", region: "North", category: "Subscriptions", channel: "Online", product: "Analytics Pro", sales: 102000, profit: 36720, orders: 271 },
  { month: "Jun", quarter: "Q2", region: "South", category: "Software", channel: "Retail", product: "CRM Suite", sales: 78000, profit: 24960, orders: 193 },
  { month: "Jun", quarter: "Q2", region: "East", category: "Hardware", channel: "Partner", product: "POS Terminal", sales: 69000, profit: 13800, orders: 151 },
  { month: "Jun", quarter: "Q2", region: "West", category: "Services", channel: "Direct", product: "Support Plan", sales: 59000, profit: 18880, orders: 110 },
  { month: "Jul", quarter: "Q3", region: "North", category: "Services", channel: "Direct", product: "Implementation", sales: 87000, profit: 30450, orders: 97 },
  { month: "Jul", quarter: "Q3", region: "South", category: "Subscriptions", channel: "Online", product: "Analytics Pro", sales: 93000, profit: 33480, orders: 252 },
  { month: "Jul", quarter: "Q3", region: "East", category: "Software", channel: "Retail", product: "CRM Suite", sales: 76000, profit: 24320, orders: 181 },
  { month: "Jul", quarter: "Q3", region: "West", category: "Hardware", channel: "Partner", product: "POS Terminal", sales: 72000, profit: 14400, orders: 159 },
  { month: "Aug", quarter: "Q3", region: "North", category: "Hardware", channel: "Partner", product: "POS Terminal", sales: 84000, profit: 16800, orders: 176 },
  { month: "Aug", quarter: "Q3", region: "South", category: "Services", channel: "Direct", product: "Support Plan", sales: 66000, profit: 21120, orders: 123 },
  { month: "Aug", quarter: "Q3", region: "East", category: "Subscriptions", channel: "Online", product: "Analytics Pro", sales: 96000, profit: 34560, orders: 263 },
  { month: "Aug", quarter: "Q3", region: "West", category: "Software", channel: "Retail", product: "CRM Suite", sales: 81000, profit: 25920, orders: 198 },
  { month: "Sep", quarter: "Q3", region: "North", category: "Software", channel: "Direct", product: "CRM Suite", sales: 99000, profit: 31680, orders: 232 },
  { month: "Sep", quarter: "Q3", region: "South", category: "Hardware", channel: "Partner", product: "POS Terminal", sales: 75000, profit: 15000, orders: 164 },
  { month: "Sep", quarter: "Q3", region: "East", category: "Services", channel: "Online", product: "Implementation", sales: 70000, profit: 24500, orders: 93 },
  { month: "Sep", quarter: "Q3", region: "West", category: "Subscriptions", channel: "Retail", product: "Analytics Pro", sales: 98000, profit: 35280, orders: 274 },
  { month: "Oct", quarter: "Q4", region: "North", category: "Subscriptions", channel: "Online", product: "Analytics Pro", sales: 111000, profit: 39960, orders: 296 },
  { month: "Oct", quarter: "Q4", region: "South", category: "Software", channel: "Retail", product: "CRM Suite", sales: 86000, profit: 27520, orders: 208 },
  { month: "Oct", quarter: "Q4", region: "East", category: "Hardware", channel: "Partner", product: "POS Terminal", sales: 73000, profit: 14600, orders: 158 },
  { month: "Oct", quarter: "Q4", region: "West", category: "Services", channel: "Direct", product: "Support Plan", sales: 65000, profit: 20800, orders: 121 },
  { month: "Nov", quarter: "Q4", region: "North", category: "Services", channel: "Direct", product: "Implementation", sales: 92000, profit: 32200, orders: 104 },
  { month: "Nov", quarter: "Q4", region: "South", category: "Subscriptions", channel: "Online", product: "Analytics Pro", sales: 108000, profit: 38880, orders: 291 },
  { month: "Nov", quarter: "Q4", region: "East", category: "Software", channel: "Retail", product: "CRM Suite", sales: 83000, profit: 26560, orders: 201 },
  { month: "Nov", quarter: "Q4", region: "West", category: "Hardware", channel: "Partner", product: "POS Terminal", sales: 78000, profit: 15600, orders: 168 },
  { month: "Dec", quarter: "Q4", region: "North", category: "Hardware", channel: "Partner", product: "POS Terminal", sales: 97000, profit: 19400, orders: 205 },
  { month: "Dec", quarter: "Q4", region: "South", category: "Services", channel: "Direct", product: "Support Plan", sales: 73000, profit: 23360, orders: 136 },
  { month: "Dec", quarter: "Q4", region: "East", category: "Subscriptions", channel: "Online", product: "Analytics Pro", sales: 116000, profit: 41760, orders: 311 },
  { month: "Dec", quarter: "Q4", region: "West", category: "Software", channel: "Retail", product: "CRM Suite", sales: 91000, profit: 29120, orders: 219 }
];

const monthOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const palette = ["#0f766e", "#2563eb", "#c2410c", "#7c3aed", "#15803d", "#db2777"];

function getFilteredData() {
  return salesData.filter((item) => {
    const regionMatch = regionFilter.value === "all" || item.region === regionFilter.value;
    const quarterMatch = quarterFilter.value === "all" || item.quarter === quarterFilter.value;
    return regionMatch && quarterMatch;
  });
}

function groupSum(data, key, valueKey) {
  return data.reduce((totals, item) => {
    totals[item[key]] = (totals[item[key]] || 0) + item[valueKey];
    return totals;
  }, {});
}

function groupMonth(data) {
  const totals = monthOrder.map((month) => ({ label: month, sales: 0, profit: 0 }));
  data.forEach((item) => {
    const target = totals.find((month) => month.label === item.month);
    target.sales += item.sales;
    target.profit += item.profit;
  });
  return totals.filter((item) => item.sales > 0);
}

function clearCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  const ratio = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * ratio;
  canvas.height = rect.height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, rect.width, rect.height);
  return { ctx, width: rect.width, height: rect.height };
}

function drawAxes(ctx, bounds) {
  ctx.strokeStyle = "#d9e1ee";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(bounds.left, bounds.top);
  ctx.lineTo(bounds.left, bounds.bottom);
  ctx.lineTo(bounds.right, bounds.bottom);
  ctx.stroke();
}

function drawLineChart(canvasId, data) {
  const canvas = document.getElementById(canvasId);
  const { ctx, width, height } = clearCanvas(canvas);
  const bounds = { top: 18, right: width - 18, bottom: height - 36, left: 52 };
  const maxValue = Math.max(...data.map((item) => item.sales), 1) * 1.15;
  const step = data.length > 1 ? (bounds.right - bounds.left) / (data.length - 1) : 0;
  const y = (value) => bounds.bottom - (value / maxValue) * (bounds.bottom - bounds.top);

  drawAxes(ctx, bounds);

  ctx.fillStyle = "#667085";
  ctx.font = "12px Arial";
  ctx.textAlign = "right";
  for (let i = 0; i <= 3; i++) {
    const value = (maxValue / 3) * i;
    const rowY = y(value);
    ctx.strokeStyle = "#edf1f7";
    ctx.beginPath();
    ctx.moveTo(bounds.left, rowY);
    ctx.lineTo(bounds.right, rowY);
    ctx.stroke();
    ctx.fillText(compactCurrency.format(value), bounds.left - 8, rowY + 4);
  }

  drawSeries(ctx, data.map((item, index) => [bounds.left + step * index, y(item.sales)]), "#0f766e");
  drawSeries(ctx, data.map((item, index) => [bounds.left + step * index, y(item.profit)]), "#c2410c");

  ctx.textAlign = "center";
  data.forEach((item, index) => {
    ctx.fillStyle = "#667085";
    ctx.fillText(item.label, bounds.left + step * index, bounds.bottom + 22);
  });

  drawLegend(ctx, [
    ["Sales", "#0f766e"],
    ["Profit", "#c2410c"]
  ], bounds.left, 8);
}

function drawSeries(ctx, points, color) {
  if (!points.length) {
    return;
  }

  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  points.forEach(([x, y], index) => {
    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });
  ctx.stroke();

  points.forEach(([x, y]) => {
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawBarChart(canvasId, rows, options = {}) {
  const canvas = document.getElementById(canvasId);
  const { ctx, width, height } = clearCanvas(canvas);
  const bounds = { top: 20, right: width - 18, bottom: height - 38, left: 58 };
  const maxValue = Math.max(...rows.map((item) => item.value), 1) * 1.12;
  const barGap = 16;
  const barWidth = Math.max(20, (bounds.right - bounds.left - barGap * (rows.length - 1)) / rows.length);

  drawAxes(ctx, bounds);
  ctx.font = "12px Arial";
  ctx.textAlign = "center";

  rows.forEach((item, index) => {
    const x = bounds.left + index * (barWidth + barGap);
    const barHeight = (item.value / maxValue) * (bounds.bottom - bounds.top);
    const y = bounds.bottom - barHeight;

    ctx.fillStyle = item.color || palette[index % palette.length];
    ctx.fillRect(x, y, barWidth, barHeight);

    ctx.fillStyle = "#172033";
    ctx.font = "700 12px Arial";
    ctx.fillText(options.compact ? compactCurrency.format(item.value) : item.value, x + barWidth / 2, y - 8);

    ctx.fillStyle = "#667085";
    ctx.font = "12px Arial";
    wrapLabel(ctx, item.label, x + barWidth / 2, bounds.bottom + 18, barWidth + 16);
  });
}

function drawHorizontalBarChart(canvasId, rows) {
  const canvas = document.getElementById(canvasId);
  const { ctx, width, height } = clearCanvas(canvas);
  const bounds = { top: 16, right: width - 24, bottom: height - 14, left: 108 };
  const maxValue = Math.max(...rows.map((item) => item.value), 1);
  const rowHeight = (bounds.bottom - bounds.top) / rows.length;

  ctx.font = "12px Arial";
  rows.forEach((item, index) => {
    const y = bounds.top + index * rowHeight + rowHeight * 0.2;
    const barHeight = Math.max(18, rowHeight * 0.44);
    const barWidth = ((bounds.right - bounds.left) * item.value) / maxValue;

    ctx.fillStyle = "#667085";
    ctx.textAlign = "right";
    ctx.fillText(item.label, bounds.left - 10, y + barHeight - 4);

    ctx.fillStyle = "#edf1f7";
    ctx.fillRect(bounds.left, y, bounds.right - bounds.left, barHeight);
    ctx.fillStyle = item.color || palette[index % palette.length];
    ctx.fillRect(bounds.left, y, barWidth, barHeight);

    ctx.fillStyle = "#172033";
    ctx.font = "700 12px Arial";
    if (barWidth > bounds.right - bounds.left - 74) {
      ctx.textAlign = "right";
      ctx.fillText(compactCurrency.format(item.value), bounds.left + barWidth - 8, y + barHeight - 4);
    } else {
      ctx.textAlign = "left";
      ctx.fillText(compactCurrency.format(item.value), bounds.left + barWidth + 8, y + barHeight - 4);
    }
    ctx.font = "12px Arial";
  });
}

function drawDoughnutChart(canvasId, rows) {
  const canvas = document.getElementById(canvasId);
  const { ctx, width, height } = clearCanvas(canvas);
  const isCompact = width < 420;
  const radius = Math.min(width, height) * (isCompact ? 0.22 : 0.28);
  const centerX = isCompact ? width * 0.5 : width * 0.35;
  const centerY = isCompact ? height * 0.34 : height * 0.48;
  const total = rows.reduce((sum, item) => sum + item.value, 0) || 1;
  let start = -Math.PI / 2;

  rows.forEach((item, index) => {
    const slice = (item.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, start, start + slice);
    ctx.closePath();
    ctx.fillStyle = item.color || palette[index % palette.length];
    ctx.fill();
    start += slice;
  });

  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius * 0.58, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";

  ctx.fillStyle = "#172033";
  ctx.font = "700 20px Arial";
  ctx.textAlign = "center";
  ctx.fillText(compactCurrency.format(total), centerX, centerY + 6);

  rows.forEach((item, index) => {
    const x = isCompact ? 24 + (index % 2) * (width * 0.44) : width * 0.65;
    const y = isCompact ? height * 0.68 + Math.floor(index / 2) * 34 : 36 + index * 34;
    ctx.fillStyle = item.color || palette[index % palette.length];
    ctx.fillRect(x, y - 11, 12, 12);
    ctx.fillStyle = "#172033";
    ctx.font = "700 12px Arial";
    ctx.textAlign = "left";
    ctx.fillText(item.label, x + 20, y);
    ctx.fillStyle = "#667085";
    ctx.font = "12px Arial";
    ctx.fillText(`${Math.round((item.value / total) * 100)}%`, x + 20, y + 16);
  });
}

function drawLegend(ctx, items, x, y) {
  ctx.font = "12px Arial";
  ctx.textAlign = "left";
  items.forEach(([label, color], index) => {
    const offset = index * 82;
    ctx.fillStyle = color;
    ctx.fillRect(x + offset, y, 10, 10);
    ctx.fillStyle = "#667085";
    ctx.fillText(label, x + offset + 16, y + 10);
  });
}

function wrapLabel(ctx, label, x, y, maxWidth) {
  if (ctx.measureText(label).width <= maxWidth) {
    ctx.fillText(label, x, y);
    return;
  }

  const words = label.split(" ");
  ctx.fillText(words[0], x, y);
  ctx.fillText(words.slice(1).join(" "), x, y + 14);
}

function updateMetrics(data) {
  const sales = data.reduce((sum, item) => sum + item.sales, 0);
  const profit = data.reduce((sum, item) => sum + item.profit, 0);
  const orders = data.reduce((sum, item) => sum + item.orders, 0);
  const target = data.length * 69000;
  const delta = target ? ((sales - target) / target) * 100 : 0;

  document.getElementById("totalSales").textContent = currency.format(sales);
  document.getElementById("totalOrders").textContent = orders.toLocaleString("en-US");
  document.getElementById("averageOrder").textContent = currency.format(sales / Math.max(orders, 1));
  document.getElementById("profitMargin").textContent = `${Math.round((profit / Math.max(sales, 1)) * 100)}%`;
  document.getElementById("salesDelta").textContent = `${delta >= 0 ? "+" : ""}${delta.toFixed(1)}% vs target`;
  document.getElementById("salesDelta").style.color = delta >= 0 ? "#15803d" : "#c2410c";
}

function updateDashboard() {
  const data = getFilteredData();
  const monthly = groupMonth(data);
  const categories = Object.entries(groupSum(data, "category", "sales"))
    .map(([label, value], index) => ({ label, value, color: palette[index] }))
    .sort((a, b) => b.value - a.value);
  const regions = Object.entries(groupSum(data, "region", "sales"))
    .map(([label, value], index) => ({ label, value, color: palette[index] }))
    .sort((a, b) => b.value - a.value);
  const channels = Object.entries(groupSum(data, "channel", "sales"))
    .map(([label, value], index) => ({ label, value, color: palette[index] }))
    .sort((a, b) => b.value - a.value);
  const products = Object.entries(groupSum(data, "product", "profit"))
    .map(([label, value], index) => ({ label, value, color: palette[index] }))
    .sort((a, b) => b.value - a.value);

  updateMetrics(data);
  drawLineChart("monthlyChart", monthly);
  drawDoughnutChart("categoryChart", categories);
  drawBarChart("regionChart", regions, { compact: true });
  drawBarChart("channelChart", channels, { compact: true });
  drawHorizontalBarChart("productChart", products);

  const topMonth = monthly.reduce((best, item) => item.sales > best.sales ? item : best, monthly[0] || { label: "None", sales: 0 });
  document.getElementById("topMonth").textContent = `${topMonth.label}: ${compactCurrency.format(topMonth.sales)}`;
  document.getElementById("topProduct").textContent = products[0] ? products[0].label : "No data";
}

regionFilter.addEventListener("change", updateDashboard);
quarterFilter.addEventListener("change", updateDashboard);
window.addEventListener("resize", updateDashboard);

updateDashboard();
