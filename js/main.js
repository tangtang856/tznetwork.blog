/**
 * TZ Network Blog (tznetwork.blog)
 * Pure Native Lightweight JavaScript
 * Offline & file:// compatible, zero external dependencies
 */

document.addEventListener('DOMContentLoaded', function () {
  // 1. Mobile Menu Toggle
  var menuToggle = document.getElementById('menuToggle');
  var navMenu = document.getElementById('navMenu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
      navMenu.classList.toggle('open');
    });
  }

  // 2. Comparison Tool Logic (if on compare page)
  initCompareTool();
});

// Airport Database for Comparison Tool
var AIRPORT_DATA = [
  {
    id: "tag-internet",
    name: "TAG Internet",
    slug: "tag-internet",
    startingPrice: 160,
    currency: "¥/季",
    monthlyPrice: 53.3,
    traffic: "250GB/月起",
    trafficGB: 250,
    costPerGB: "0.21元/GB",
    lineType: "全球原生高品质专线 (90+国家地区)",
    protocols: "SS (Shadowsocks)",
    deviceLimit: "10个设备",
    aiSupport: "原生支持 ChatGPT/Claude/Sora",
    streamingSupport: "全线解锁 Netflix / Disney+ / HBO",
    advantages: "全球罕见冷门国家最多、原生独享IP多、晚高峰稳如磐石",
    disadvantages: "价格较高无月付（季付起步），门槛较高",
    suitableFor: "外贸商务、出海多国运营、高预算重度用户",
    status: "已深度核实 (实测体验)",
    lastVerified: "2026-03"
  },
  {
    id: "flowercloud",
    name: "花云 FlowerCloud",
    slug: "flowercloud",
    startingPrice: 39,
    currency: "¥/月",
    monthlyPrice: 39,
    traffic: "100GB/月起",
    trafficGB: 100,
    costPerGB: "0.39元/GB",
    lineType: "纯BGP企业级内网互联专线",
    protocols: "Shadowsocks / Trojan",
    deviceLimit: "无硬性限制 (合理使用)",
    aiSupport: "完美支持 ChatGPT/Gemini/Claude",
    streamingSupport: "支持 Netflix/Disney+ 4K原生解锁",
    advantages: "5年老牌、晚高峰0丢包低抖动、运维响应极快",
    disadvantages: "单GB成本偏中高端、入门套餐流量适中",
    suitableFor: "追求极致晚高峰稳定性、白领及技术开发者",
    status: "已深度核实 (实测体验)",
    lastVerified: "2026-03"
  },
  {
    id: "kuromis",
    name: "Kuromis 库洛米",
    slug: "kuromis",
    startingPrice: 30,
    currency: "¥/月",
    monthlyPrice: 30,
    traffic: "120GB/月起",
    trafficGB: 120,
    costPerGB: "0.25元/GB",
    lineType: "全IEPL顶级内网专线",
    protocols: "Shadowsocks / Hysteria2",
    deviceLimit: "5个设备",
    aiSupport: "ChatGPT / Claude 独立解锁",
    streamingSupport: "主流流媒体一键4K解锁",
    advantages: "UI极具科技质感、线路节点延迟极低、支持新协议",
    disadvantages: "小而美规模，偶尔限量注册",
    suitableFor: "追求低延迟极客、游戏加速、流媒体高码率党",
    status: "已深度核实 (实测体验)",
    lastVerified: "2026-03"
  },
  {
    id: "flyingbird",
    name: "飞鸟云 FlyingBird",
    slug: "flyingbird",
    startingPrice: 15,
    currency: "¥/月",
    monthlyPrice: 15,
    traffic: "100GB/月起",
    trafficGB: 100,
    costPerGB: "0.15元/GB",
    lineType: "优质中继 + 核心IEPL混合调度",
    protocols: "Shadowsocks / V2ray",
    deviceLimit: "3-5台",
    aiSupport: "支持 ChatGPT / Copilot",
    streamingSupport: "支持常见流媒体解锁",
    advantages: "入门门槛低，15元月付月结，学生与平民性价比高",
    disadvantages: "极少数极端晚高峰偶有波动",
    suitableFor: "学生、轻度办公、追求高性价比首选",
    status: "已深度核实 (实测体验)",
    lastVerified: "2026-03"
  },
  {
    id: "feimaocloud",
    name: "肥猫云 FeimaoCloud",
    slug: "feimaocloud",
    startingPrice: 12,
    currency: "¥/月",
    monthlyPrice: 12,
    traffic: "150GB/月起",
    trafficGB: 150,
    costPerGB: "0.08元/GB",
    lineType: "高性价比公网中继优质节点",
    protocols: "Trojan / Shadowsocks",
    deviceLimit: "不限设备数",
    aiSupport: "主流节点支持 ChatGPT",
    streamingSupport: "支持 YouTube 4K / 部分Netflix",
    advantages: "流量大且极其便宜，平价大碗，不限设备",
    disadvantages: "抗极端封锁能力稍逊于纯IEPL专线",
    suitableFor: "大流量下载党、备用梯子、预算有限者",
    status: "已深度核实 (实测体验)",
    lastVerified: "2026-03"
  }
];

function initCompareTool() {
  var container = document.getElementById('compareToolContainer');
  if (!container) return;

  var selectedAirports = ["flowercloud", "flyingbird"]; // default comparison

  var selector = document.getElementById('airportSelector');
  var addBtn = document.getElementById('addAirportBtn');
  var pillsContainer = document.getElementById('selectedAirportPills');
  var tableBody = document.getElementById('compareTableBody');
  var tableHeadRow = document.getElementById('compareHeadRow');

  function render() {
    // 1. Render pills
    if (pillsContainer) {
      pillsContainer.innerHTML = '';
      selectedAirports.forEach(function (id) {
        var ap = AIRPORT_DATA.find(function (a) { return a.id === id; });
        if (!ap) return;
        var pill = document.createElement('div');
        pill.className = 'airport-pill';
        pill.innerHTML = '<span>' + ap.name + '</span><button class="remove-btn" data-id="' + ap.id + '" title="移除">&times;</button>';
        pillsContainer.appendChild(pill);
      });

      // Bind remove events
      var removeBtns = pillsContainer.querySelectorAll('.remove-btn');
      removeBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var removeId = this.getAttribute('data-id');
          if (selectedAirports.length <= 1) {
            alert('至少保留 1 个机场进行查看比较');
            return;
          }
          selectedAirports = selectedAirports.filter(function (id) { return id !== removeId; });
          render();
        });
      });
    }

    // 2. Render table
    if (tableHeadRow && tableBody) {
      // Headers
      var headHtml = '<th>对比维度</th>';
      selectedAirports.forEach(function (id) {
        var ap = AIRPORT_DATA.find(function (a) { return a.id === id; });
        headHtml += '<th>' + (ap ? ap.name : id) + '</th>';
      });
      tableHeadRow.innerHTML = headHtml;

      // Rows
      var dimensions = [
        { label: "起步价格", key: function (a) { return a.startingPrice + " " + a.currency; } },
        { label: "折算月费", key: function (a) { return "约 ¥" + a.monthlyPrice + " / 月"; } },
        { label: "起步月流量", key: function (a) { return a.traffic; } },
        { label: "单 GB 成本", key: function (a) { return a.costPerGB; } },
        { label: "线路架构", key: function (a) { return a.lineType; } },
        { label: "传输协议", key: function (a) { return a.protocols; } },
        { label: "设备限制", key: function (a) { return a.deviceLimit; } },
        { label: "AI 工具解锁", key: function (a) { return a.aiSupport; } },
        { label: "流媒体 4K", key: function (a) { return a.streamingSupport; } },
        { label: "突出优势", key: function (a) { return a.advantages; } },
        { label: "潜在短板", key: function (a) { return a.disadvantages; } },
        { label: "推荐适合人群", key: function (a) { return a.suitableFor; } },
        { label: "核验状态", key: function (a) { return '<span class="badge-verified">' + a.status + ' (' + a.lastVerified + ')</span>'; } },
        {
          label: "深度评测与详情",
          key: function (a) {
            // Note: Use relative path depending on page depth
            return '<a href="../review/' + a.slug + '/index.html" class="btn btn-outline btn-sm">查看独立评测</a>';
          }
        }
      ];

      var bodyHtml = '';
      dimensions.forEach(function (dim) {
        bodyHtml += '<tr><td style="font-weight:700; background-color: var(--bg-alt); white-space:nowrap;">' + dim.label + '</td>';
        selectedAirports.forEach(function (id) {
          var ap = AIRPORT_DATA.find(function (a) { return a.id === id; });
          bodyHtml += '<td>' + (ap ? dim.key(ap) : '-') + '</td>';
        });
        bodyHtml += '</tr>';
      });
      tableBody.innerHTML = bodyHtml;
    }
  }

  if (addBtn && selector) {
    addBtn.addEventListener('click', function () {
      var val = selector.value;
      if (!val) return;
      if (selectedAirports.indexOf(val) !== -1) {
        alert('该机场已在对比列表中');
        return;
      }
      if (selectedAirports.length >= 4) {
        alert('最多同时支持 4 家机场进行横向对比，请先移除已有品牌');
        return;
      }
      selectedAirports.push(val);
      render();
    });
  }

  render();
}
