const select = (selector) => document.querySelector(selector);
const tabs = [...document.querySelectorAll("[data-tab]")];
const panels = [...document.querySelectorAll('[role="tabpanel"]')];
const rangeButtons = [...document.querySelectorAll("[data-range]")];
const terrain = select("#terrain");
const plot = select("#price-plot");
const watchToggle = select("#watch-toggle");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const horizontalTabs = matchMedia("(max-width: 720px)");
const number = new Intl.NumberFormat("en-US");
const price = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", minimumFractionDigits: 2,
});
const shortPrice = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 0,
});

const markets = {
  BTC: { name: "Bitcoin", price: 64820.40, low: 63764, high: 65120, change: "+1.24%", volume: 4128 },
  ETH: { name: "Ether", price: 3426.70, low: 3351, high: 3478, change: "+0.82%", volume: 28765 },
};

const ranges = {
  "1H": {
    description: "the past hour", spread: 0.0045, times: ["11:00", "11:15", "11:30", "11:45", "12:00"],
    shape: [-0.7, -0.44, -0.49, -0.66, -0.52, -0.38, -0.03, -0.27, -0.32, 0.04, -0.12, 0.08, 0],
  },
  "4H": {
    description: "the past four hours", spread: 0.009, times: ["08:00", "09:00", "10:00", "11:00", "12:00"],
    shape: [-0.67, -0.71, -0.49, -0.25, -0.38, -0.44, -0.2, -0.13, -0.28, 0.15, 0.03, 0.17, 0],
  },
  "1D": {
    description: "the past 24 hours", spread: 0.018, times: ["12:00", "18:00", "00:00", "06:00", "12:00"],
    shape: [-0.69, -0.59, -0.63, -0.77, -0.67, -0.80, -0.67, -0.70, -0.47, -0.37, -0.40, -0.47, -0.28, -0.37, -0.26, -0.19, -0.39, -0.34, -0.1, -0.15, -0.04, 0.16, 0.09, -0.08, 0.04, 0],
  },
  "1W": {
    description: "the past week", spread: 0.064, times: ["Mon", "Wed", "Thu", "Sat", "Sun"],
    shape: [-0.58, -0.67, -0.72, -0.49, -0.59, -0.33, -0.24, -0.37, -0.44, -0.13, -0.02, -0.16, 0.11, 0.22, 0.12, 0],
  },
};

const history = [
  53320, 53580, 52760, 53010, 51360, 52420, 52290, 53910, 55340, 56110, 54880, 54980,
  54410, 55260, 55750, 57140, 59380, 60820, 60490, 59050, 58260, 57710, 59740, 61100,
  60610, 60160, 59810, 61850, 63080, 62630, 62710, 62370, 64260, 65780, 64960, 65280,
  64880, 65190, 64590, markets.BTC.price,
];

let activeMarket = "BTC";
let activeRange = "1D";
let plotAnimation;
const watched = new Set(["BTC"]);

function canvasContext(canvas) {
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height) return;
  const scale = Math.min(devicePixelRatio || 1, 2);
  const pixelsWide = Math.round(width * scale);
  const pixelsHigh = Math.round(height * scale);
  if (canvas.width !== pixelsWide || canvas.height !== pixelsHigh) {
    canvas.width = pixelsWide;
    canvas.height = pixelsHigh;
  }
  const context = canvas.getContext("2d");
  context.setTransform(pixelsWide / width, 0, 0, pixelsHigh / height, 0, 0);
  context.clearRect(0, 0, width, height);
  return { context, width, height };
}

function sampleHistory(t) {
  const position = t * (history.length - 1);
  const index = Math.floor(position);
  const next = history[Math.min(index + 1, history.length - 1)];
  return history[index] + (next - history[index]) * (position - index);
}

function drawTerrain() {
  const drawing = canvasContext(terrain);
  if (!drawing) return;
  const { context, width, height } = drawing;
  const low = Math.min(...history);
  const high = Math.max(...history);
  const columns = 98;
  const layers = 22;
  const badgeScale = Math.max(1, 600 / width);
  context.scale(width / 660, height / 358);
  context.font = '7px "IBM Plex Mono", monospace';

  function roof(t, depth) {
    const shift = depth * 0.013 * Math.sin(t * 26);
    const value = sampleHistory(Math.min(1, Math.max(0, t + shift)));
    const elevation = (value - low) / (high - low);
    const ridges = depth * (3 * Math.sin(t * 69 + depth * 6) + 5 * Math.sin(t * 28));
    return {
      x: 30 + t * 538 + depth * 74,
      y: 251 - t * 35 - elevation * 172 + depth * 59 + ridges,
      elevation,
    };
  }

  context.beginPath();
  for (let index = 0; index <= columns; index += 1) {
    const point = roof(index / columns, 1);
    if (index === 0) context.moveTo(point.x, point.y);
    else context.lineTo(point.x, point.y);
  }
  context.lineTo(642, 269);
  context.lineTo(104, 336);
  context.closePath();
  const face = context.createLinearGradient(0, 108, 0, 337);
  face.addColorStop(0, "#213553");
  face.addColorStop(1, "#141e30");
  context.fillStyle = face;
  context.fill();

  for (let column = 0; column <= columns; column += 1) {
    const t = column / columns;
    const point = roof(t, 1);
    const floor = 337 - t * 68;
    for (let y = point.y + 6, row = 0; y < floor; y += 6, row += 1) {
      const depth = 1 - (y - point.y) / (floor - point.y);
      context.fillStyle = `rgba(105, 158, 221, ${0.23 + depth * 0.25})`;
      context.fillText((column * 7 + row * 3) % 10, point.x, y);
    }
  }

  for (let layer = 0; layer < layers; layer += 1) {
    const depth = layer / (layers - 1);
    for (let column = 0; column <= columns; column += 1) {
      const t = column / columns;
      const point = roof(t, depth);
      const wave = 0.5 + 0.5 * Math.sin(t * 85 + depth * 12 + point.elevation * 14);
      const sparkle = ((column * 11 + layer * 17) % 19) / 19;
      const light = 0.32 + wave * 0.36 + sparkle * 0.23;
      context.fillStyle = `rgba(193, 219, 251, ${layer === 0 ? 0.92 : light})`;
      context.fillText((column * 3 + layer * 7 + Math.floor(sparkle * 12)) % 10, point.x, point.y);
    }
  }

  function callout(point, label, xOffset, yOffset) {
    context.font = `${11 * badgeScale}px "IBM Plex Mono", monospace`;
    const boxWidth = context.measureText(label).width + 14 * badgeScale;
    const boxHeight = 21 * badgeScale;
    const x = Math.min(647 - boxWidth, Math.max(12, point.x + xOffset));
    const y = Math.max(8, point.y + yOffset);
    const endpoint = Math.max(x + 7, Math.min(x + boxWidth - 7, point.x));
    context.strokeStyle = "#96d9b79a";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(point.x, point.y);
    context.lineTo(endpoint, y + (yOffset < 0 ? boxHeight : 0));
    context.stroke();
    context.fillStyle = "#b2e8c9";
    context.fillRect(point.x - 2, point.y - 2, 4, 4);
    context.fillRect(x, y, boxWidth, boxHeight);
    context.fillStyle = "#16261e";
    context.fillText(label, x + 7 * badgeScale, y + 14 * badgeScale);
  }

  callout(roof(history.indexOf(low) / (history.length - 1), 0.27), `Low ${shortPrice.format(low)}`, -68, -81);
  if (width >= 485) {
    callout(roof(history.indexOf(high) / (history.length - 1), 0.43), `High ${shortPrice.format(high)}`, -119, 79);
  }
  callout(roof(1, 0.13), price.format(history.at(-1)), -96, -36);
}

function drawPriceChart() {
  const drawing = canvasContext(plot);
  if (!drawing) return;
  const { context, width, height } = drawing;
  const market = markets[activeMarket];
  const range = ranges[activeRange];
  const series = range.shape.map((offset) => market.price * (1 + range.spread * offset));
  const min = Math.min(...series);
  const max = Math.max(...series);
  const estimate = (max - min) / 3;
  const magnitude = 10 ** Math.floor(Math.log10(estimate));
  const step = [1, 2, 2.5, 5, 10].map((value) => value * magnitude).find((value) => value >= estimate);
  const floor = Math.floor(min / step) * step;
  const ceiling = Math.ceil(max / step) * step;
  const left = 14;
  const right = width - 70;
  const top = 17;
  const bottom = height - 30;
  const yAt = (value) => bottom - (value - floor) / (ceiling - floor) * (bottom - top);
  const coordinates = series.map((value, index) => [
    left + index / (series.length - 1) * (right - left), yAt(value),
  ]);
  plot.setAttribute("aria-label", `Sample ${market.name} prices for ${range.description}. Latest price ${price.format(market.price)}.`);

  context.font = '10px "IBM Plex Mono", monospace';
  context.fillStyle = "#aaa8a5";
  context.strokeStyle = "#ffffff14";
  for (let value = floor; value <= ceiling; value += step) {
    const y = yAt(value);
    context.beginPath();
    context.moveTo(left, y);
    context.lineTo(right + 4, y);
    context.stroke();
    context.fillText(shortPrice.format(value), right + 11, y + 3);
  }

  range.times.forEach((label, index) => {
    const x = left + index / (range.times.length - 1) * (right - left);
    context.beginPath();
    context.moveTo(x, top);
    context.lineTo(x, bottom);
    context.stroke();
    context.fillText(label, Math.max(left, x - context.measureText(label).width * 0.5), bottom + 17);
  });

  function trace() {
    context.beginPath();
    coordinates.forEach(([x, y], index) => {
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    });
  }

  trace();
  context.lineTo(right, bottom);
  context.lineTo(left, bottom);
  context.closePath();
  const area = context.createLinearGradient(0, top, 0, bottom);
  area.addColorStop(0, "#89d4ab39");
  area.addColorStop(1, "#89d4ab02");
  context.fillStyle = area;
  context.fill();

  trace();
  context.lineJoin = "round";
  context.lineWidth = 1.8;
  context.strokeStyle = "#9de1bb";
  context.stroke();
  const [lastX, lastY] = coordinates.at(-1);
  context.beginPath();
  context.arc(lastX, lastY, 3, 0, Math.PI * 2);
  context.fillStyle = "#b4eccd";
  context.fill();
}

function updateWatchToggle() {
  const isWatched = watched.has(activeMarket);
  watchToggle.setAttribute("aria-pressed", isWatched);
  watchToggle.querySelector(".watch-icon").textContent = isWatched ? "★" : "☆";
}

function pickMarket(symbol) {
  activeMarket = symbol;
  const market = markets[symbol];
  select("#instrument-name").firstChild.nodeValue = `${market.name} `;
  select("#market-symbol").textContent = `${symbol}/USD`;
  select("#last-price").textContent = price.format(market.price).slice(1);
  select("#price-change").textContent = market.change;
  select("#low-price").textContent = shortPrice.format(market.low);
  select("#high-price").textContent = shortPrice.format(market.high);
  select("#volume-value").textContent = number.format(market.volume);
  select("#volume-unit").textContent = symbol;
  select("#range-meter").style.setProperty("--position", `${100 * (market.price - market.low) / (market.high - market.low)}%`);
  updateWatchToggle();
  drawPriceChart();
}

function pickPanel(name, focus = false) {
  for (const tab of tabs) {
    const selected = name === tab.dataset.tab;
    tab.setAttribute("aria-selected", selected);
    tab.tabIndex = selected ? 0 : -1;
    if (selected && focus) tab.focus();
  }
  for (const panel of panels) panel.hidden = panel.id !== `panel-${name}`;
  if (name === "chart") drawPriceChart();
}

function updateTabOrientation() {
  select(".panel-tabs").setAttribute("aria-orientation", horizontalTabs.matches ? "horizontal" : "vertical");
}

updateTabOrientation();
horizontalTabs.addEventListener("change", updateTabOrientation);
for (const tab of tabs) {
  tab.addEventListener("click", () => pickPanel(tab.dataset.tab));
  tab.addEventListener("keydown", (event) => {
    const previous = horizontalTabs.matches ? "ArrowLeft" : "ArrowUp";
    const next = horizontalTabs.matches ? "ArrowRight" : "ArrowDown";
    if (![previous, next, "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const index = tabs.indexOf(tab);
    const destinations = {
      [previous]: (index + tabs.length - 1) % tabs.length,
      [next]: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    pickPanel(tabs[destinations[event.key]].dataset.tab, true);
  });
}

for (const link of document.querySelectorAll("[data-open-panel]")) {
  link.addEventListener("click", () => pickPanel(link.dataset.openPanel));
}

for (const button of rangeButtons) {
  button.addEventListener("click", () => {
    if (activeRange === button.dataset.range) return;
    activeRange = button.dataset.range;
    for (const peer of rangeButtons) peer.setAttribute("aria-pressed", peer === button);
    drawPriceChart();
    plotAnimation?.cancel();
    if (!reduceMotion.matches) {
      plotAnimation = plot.animate([{ opacity: 0.55 }, { opacity: 1 }], {
        duration: 175, easing: "cubic-bezier(0.2, 0.75, 0.25, 1)",
      });
    }
  });
}

function listRow(title, detail, value, label, action) {
  const row = document.createElement("li");
  row.className = "market-row";
  row.innerHTML = '<div><strong></strong><small></small></div><span class="row-price"></span><button class="control button compact-button" type="button"></button>';
  row.querySelector("strong").textContent = title;
  row.querySelector("small").textContent = detail;
  row.querySelector(".row-price").textContent = value;
  const button = row.querySelector("button");
  button.textContent = label;
  button.addEventListener("click", () => action(row));
  return row;
}

function marketRow(symbol) {
  const market = markets[symbol];
  return listRow(market.name, `${symbol}/USD`, price.format(market.price), "Open chart", () => {
    pickPanel("chart", true);
    pickMarket(symbol);
  });
}

function refreshWatchlist() {
  select("#watch-empty").hidden = watched.size > 0;
  select("#watch-list").replaceChildren(...[...watched].map(marketRow));
}

select("#market-list").replaceChildren(...Object.keys(markets).map(marketRow));
refreshWatchlist();
watchToggle.addEventListener("click", () => {
  if (watched.has(activeMarket)) watched.delete(activeMarket);
  else watched.add(activeMarket);
  updateWatchToggle();
  refreshWatchlist();
});

const alertForm = select("#alert-form");
const alertMarket = select("#alert-market");
const alertTarget = select("#alert-target");
const alertStatus = select("#alert-status");
select("#new-alert").addEventListener("click", () => {
  pickPanel("alerts");
  alertMarket.value = activeMarket;
  alertTarget.focus();
});
alertForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const symbol = alertMarket.value;
  const formatted = price.format(alertTarget.valueAsNumber);
  const row = listRow(markets[symbol].name, `${symbol}/USD`, formatted, "Remove", (item) => {
    item.remove();
    alertStatus.textContent = `Removed the ${symbol} alert at ${formatted}.`;
    alertTarget.focus();
  });
  select("#alert-list").append(row);
  alertStatus.textContent = `Added the ${symbol} alert at ${formatted}.`;
  alertTarget.value = "";
  alertTarget.focus();
});

const terrainResize = new ResizeObserver(drawTerrain);
terrainResize.observe(terrain);
const chartResize = new ResizeObserver(drawPriceChart);
chartResize.observe(plot);
pickMarket(activeMarket);
document.fonts.load('11px "IBM Plex Mono"').then(() => {
  drawTerrain();
  drawPriceChart();
});
