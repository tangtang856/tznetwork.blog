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

// Airport Database for Comparison Tool (14 brands from jiediantuijian.shop)
var AIRPORT_DATA = [
  {
    "id": "breezenet",
    "name": "微风网络 Breezenet",
    "slug": "breezenet",
    "startingPrice": 8,
    "currency": "¥/月",
    "monthlyPrice": 8,
    "traffic": "200GB/月",
    "trafficGB": 200,
    "costPerGB": "¥0.040 /GB",
    "lineType": "IEPL/IPLC内网专线",
    "protocols": "Shadowsocks / V2ray / Trojan",
    "deviceLimit": "3-5台设备并发",
    "aiSupport": "ChatGPT / Claude 3.7 / Midjourney",
    "streamingSupport": "Netflix 4K / Disney+ / YouTube 4K",
    "advantages": "月付仅需8元起，每GB单价低至0.04元，全网性价位列第一梯队",
    "disadvantages": "超高性价比导致用户基数大，建议优先挑选亚太低负载专线节点",
    "suitableFor": "新手小白科学上网入门第一站",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "aff": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC"
  },
  {
    "id": "muguang",
    "name": "暮光网络",
    "slug": "muguang",
    "startingPrice": 20,
    "currency": "¥/月",
    "monthlyPrice": 20,
    "traffic": "120GB/月",
    "trafficGB": 120,
    "costPerGB": "¥0.167 /GB",
    "lineType": "纯专线节点架构",
    "protocols": "VLESS / Shadowsocks / Trojan",
    "deviceLimit": "4-8台设备",
    "aiSupport": "ChatGPT / Claude / Gemini",
    "streamingSupport": "Netflix / Disney+ / YouTube 4K",
    "advantages": "率先支持VLESS现代高效协议，握手延迟低，抗DPI深度检测能力卓越",
    "disadvantages": "暂未提供特定公开折扣码，日常以透明平价为主",
    "suitableFor": "学生党与预算有限的大流量优质专线追求者",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "aff": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT"
  },
  {
    "id": "feimaoyun",
    "name": "飞猫云",
    "slug": "feimaoyun",
    "startingPrice": 7,
    "currency": "¥/月",
    "monthlyPrice": 7,
    "traffic": "150GB/月",
    "trafficGB": 150,
    "costPerGB": "¥0.047 /GB",
    "lineType": "IEPL/中转混合",
    "protocols": "Shadowsocks / Trojan / Vmess",
    "deviceLimit": "3-5台或不限",
    "aiSupport": "ChatGPT (常用节点支持) / Claude (主力节点)",
    "streamingSupport": "YouTube 4K / Netflix部分区域 / Disney+",
    "advantages": "起步仅需7元/月，全网最低价梯子之一，试错成本几乎为零",
    "disadvantages": "高峰期部分公网中转节点相较千元旗舰专线略有起伏",
    "suitableFor": "预算极低的学生党、打工人及备用梯子需求者",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "aff": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx"
  },
  {
    "id": "wuyou",
    "name": "无忧",
    "slug": "wuyou",
    "startingPrice": 19,
    "currency": "¥/月",
    "monthlyPrice": 19,
    "traffic": "100GB/月",
    "trafficGB": 100,
    "costPerGB": "¥0.190 /GB",
    "lineType": "IPLC纯专线",
    "protocols": "Shadowsocks / Trojan",
    "deviceLimit": "3-10台设备",
    "aiSupport": "ChatGPT Plus / Claude 3.7 / Midjourney",
    "streamingSupport": "Netflix / Disney+ / YouTube 4K/8K",
    "advantages": "纯IPLC专线保障，不走公网国际出口，晚高峰丢包率低于0.3%",
    "disadvantages": "入门套餐100GB适合常规办公与中度追剧，重度下载需升级套餐",
    "suitableFor": "预算在20元以内且坚决要求使用优质IPLC专线的理性用户",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "aff": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J"
  },
  {
    "id": "lingmao",
    "name": "灵猫",
    "slug": "lingmao",
    "startingPrice": 25,
    "currency": "¥/月",
    "monthlyPrice": 25,
    "traffic": "150GB/月",
    "trafficGB": 150,
    "costPerGB": "¥0.167 /GB",
    "lineType": "IPLC纯专线",
    "protocols": "Shadowsocks / Trojan",
    "deviceLimit": "5-8台设备或不限",
    "aiSupport": "ChatGPT Plus / Claude 3.7 / Midjourney",
    "streamingSupport": "Netflix / Disney+ / YouTube 4K/8K",
    "advantages": "全链路高品质IPLC内网专线，香港入口延迟低至12ms，吞吐高达879Mbps",
    "disadvantages": "起步价格为25元，适合对品质有一定要求的消费群体",
    "suitableFor": "对网络连通率与稳定性要求极高的白领与高净值用户",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "aff": "https://vip02.civetaff.com/#/?code=SXY8qyrG"
  },
  {
    "id": "flashleap",
    "name": "闪跃 FlashLeap",
    "slug": "flashleap",
    "startingPrice": 24,
    "currency": "¥/月",
    "monthlyPrice": 24,
    "traffic": "150GB/月",
    "trafficGB": 150,
    "costPerGB": "¥0.160 /GB",
    "lineType": "IPLC纯专线",
    "protocols": "Shadowsocks / Trojan",
    "deviceLimit": "5-12台设备",
    "aiSupport": "ChatGPT Plus / Claude 3.7 / Copilot",
    "streamingSupport": "Netflix全区 / Disney+ / YouTube 4K/8K",
    "advantages": "全节点采用IPLC纯专线，香港节点实测Ping仅11ms，网络抖动0.5ms以内",
    "disadvantages": "单月24元在中端专线中属于合理区间，但对极低预算学生而言略有门槛",
    "suitableFor": "对网络延迟极其苛刻的外服游戏玩家",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "aff": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3"
  },
  {
    "id": "firefly",
    "name": "萤火虫（Firefly）",
    "slug": "firefly",
    "startingPrice": 8,
    "currency": "¥/月",
    "monthlyPrice": 8,
    "traffic": "60GB/月",
    "trafficGB": 60,
    "costPerGB": "¥0.133 /GB",
    "lineType": "优质优化线路",
    "protocols": "Shadowsocks / Vmess",
    "deviceLimit": "2-8台设备",
    "aiSupport": "ChatGPT / Claude / Gemini",
    "streamingSupport": "Netflix / YouTube 4K / Disney+",
    "advantages": "月付8元起步极为温和，适合日常轻度科研查阅文献与社媒浏览",
    "disadvantages": "入门档60GB配额对于4K高码率长视频爱好者而言消耗较快",
    "suitableFor": "轻度上网、查阅资料与日常社媒沟通的上班族",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "aff": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC"
  },
  {
    "id": "kuajiecloud",
    "name": "跨界",
    "slug": "kuajiecloud",
    "startingPrice": 20,
    "currency": "¥/月",
    "monthlyPrice": 20,
    "traffic": "120GB/月",
    "trafficGB": 120,
    "costPerGB": "¥0.167 /GB",
    "lineType": "全专线架构",
    "protocols": "Shadowsocks / Trojan",
    "deviceLimit": "5-15台设备",
    "aiSupport": "ChatGPT / Claude / Gemini",
    "streamingSupport": "Netflix / Disney+ / YouTube 4K",
    "advantages": "全专线骨干网络，多点入口冗余备份，突发网络波动0感知切换",
    "disadvantages": "官方主要以月付季付为主，年付折扣力度相对克制",
    "suitableFor": "跨境电商卖家（亚马逊、TikTok Shop、Shopee运营）",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "aff": "https://vip02.kuajieaff.com/#/?code=CpJKZicY"
  },
  {
    "id": "yinxingren",
    "name": "隐形人",
    "slug": "yinxingren",
    "startingPrice": 24,
    "currency": "¥/月",
    "monthlyPrice": 24,
    "traffic": "144GB/月",
    "trafficGB": 144,
    "costPerGB": "¥0.167 /GB",
    "lineType": "IEPL纯专线",
    "protocols": "Shadowsocks / Trojan",
    "deviceLimit": "5-12台设备",
    "aiSupport": "ChatGPT Plus / Claude 3.7 / Sora",
    "streamingSupport": "Netflix / Disney+ / YouTube 4K/8K",
    "advantages": "全链路100%采用IEPL陆地内网专线，晚高峰实测丢包率恒定为0.0%",
    "disadvantages": "定位中高端专线，起步门槛稍高于普通公网中转机场",
    "suitableFor": "跨境电商卖家、外贸涉外办公团队",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "aff": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD"
  },
  {
    "id": "feiv",
    "name": "飞V",
    "slug": "feiv",
    "startingPrice": 4.9,
    "currency": "¥/月",
    "monthlyPrice": 4.9,
    "traffic": "100GB/月",
    "trafficGB": 100,
    "costPerGB": "¥0.049 /GB",
    "lineType": "优化骨干线路",
    "protocols": "Shadowsocks / Trojan",
    "deviceLimit": "3-5台设备",
    "aiSupport": "ChatGPT常用节点 / Copilot",
    "streamingSupport": "YouTube 1080P/4K / 主流网页流媒体",
    "advantages": "4.9元超低门槛，一杯奶茶钱即可解决一个月科学上网需求",
    "disadvantages": "单线高峰期承载能力偏大众化，不建议用于超大型企业办公",
    "suitableFor": "偶尔查阅资料、看海外新闻的极低频用户",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "aff": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe"
  },
  {
    "id": "laddercloud",
    "name": "梯子云 LadderCloud",
    "slug": "laddercloud",
    "startingPrice": 25,
    "currency": "¥/月",
    "monthlyPrice": 25,
    "traffic": "125GB/月",
    "trafficGB": 125,
    "costPerGB": "¥0.200 /GB",
    "lineType": "优化中转/专线",
    "protocols": "Shadowsocks / Trojan",
    "deviceLimit": "5-15台设备",
    "aiSupport": "ChatGPT / Claude / Copilot",
    "streamingSupport": "Netflix / Disney+ / YouTube 4K",
    "advantages": "优化骨干中转与专线混合保障，吞吐大带宽能力极其强劲",
    "disadvantages": "入门25元单GB成本稍高于纯低价机场",
    "suitableFor": "大流量下载与多设备家庭分享群体",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "aff": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq"
  },
  {
    "id": "wavenet",
    "name": "浪网 WaveNet",
    "slug": "wavenet",
    "startingPrice": 30,
    "currency": "¥/月",
    "monthlyPrice": 30,
    "traffic": "150GB/月",
    "trafficGB": 150,
    "costPerGB": "¥0.200 /GB",
    "lineType": "自研优化线路",
    "protocols": "Shadowsocks / Trojan / 自研内核协议",
    "deviceLimit": "6-10台设备或不限",
    "aiSupport": "ChatGPT Plus / Claude 3.7 / Sora",
    "streamingSupport": "Netflix全区 / Disney+ / YouTube 4K/8K",
    "advantages": "自研客户端深度调优网络传输协议，香港节点延迟低至12ms，抖动0.7ms",
    "disadvantages": "起步月付30元定位中高端，门槛在14款品牌中相对最高",
    "suitableFor": "高码率视频与重度网络使用群体",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "aff": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy"
  },
  {
    "id": "lingdongcloud",
    "name": "灵动云",
    "slug": "lingdongcloud",
    "startingPrice": 20,
    "currency": "¥/月",
    "monthlyPrice": 20,
    "traffic": "100GB/月",
    "trafficGB": 100,
    "costPerGB": "¥0.200 /GB",
    "lineType": "优化节点架构",
    "protocols": "Shadowsocks / Trojan",
    "deviceLimit": "3-8台设备",
    "aiSupport": "ChatGPT常用节点 / Claude / Copilot",
    "streamingSupport": "Netflix / Disney+ / YouTube 4K",
    "advantages": "月付20元处于大众消费甜蜜点，流量与价格均衡",
    "disadvantages": "高峰期极少数非核心节点稍有抖动，建议优先选择香港新加坡主力节点",
    "suitableFor": "追求简单省心与流量均衡的常规用户",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "aff": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr"
  },
  {
    "id": "quanqiuyun",
    "name": "全球云",
    "slug": "quanqiuyun",
    "startingPrice": 20,
    "currency": "¥/月",
    "monthlyPrice": 20,
    "traffic": "120GB/月",
    "trafficGB": 120,
    "costPerGB": "¥0.167 /GB",
    "lineType": "中转优化线路",
    "protocols": "Shadowsocks / Trojan",
    "deviceLimit": "3-10台设备",
    "aiSupport": "ChatGPT / Claude / Gemini",
    "streamingSupport": "Netflix / Disney+ / YouTube 4K",
    "advantages": "提供专属折扣券【tt88】，在20元原本平价的基础上进一步折减",
    "disadvantages": "中转优化架构在极端国际海缆故障时稳定性略次于纯IEPL内网专线",
    "suitableFor": "日常网络浏览与音视频流媒体高频用户",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "aff": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo"
  }
];

function initCompareTool() {
  var container = document.getElementById('compareToolContainer');
  if (!container) return;

  var selectedAirports = ["breezenet", "yinxingren"]; // default comparison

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
          label: "直达与评测",
          key: function (a) {
            return '<div style="display:flex; flex-direction:column; gap:6px;">' +
                   '<a href="' + a.aff + '" target="_blank" rel="noopener nofollow" class="btn btn-primary btn-sm">直达官网</a>' +
                   '<a href="../review/' + a.slug + '/index.html" class="btn btn-outline btn-sm">独立评测</a>' +
                   '</div>';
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
