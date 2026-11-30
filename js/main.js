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

  // 3. Contact Dropdown Logic
  initContactDropdown();
});

// Contact Dropdown & One-Click Copy Helper
window.copyContactText = function (text, btn) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () {
      showCopiedFeedback(btn);
    }).catch(function () {
      fallbackCopy(text, btn);
    });
  } else {
    fallbackCopy(text, btn);
  }
};

function fallbackCopy(text, btn) {
  var ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showCopiedFeedback(btn);
  } catch (err) {
    prompt('请长按或 Ctrl+C 复制联系方式：', text);
  }
  document.body.removeChild(ta);
}

function showCopiedFeedback(btn) {
  var originalHtml = btn.innerHTML;
  btn.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> 已复制！';
  btn.classList.add('copied');
  setTimeout(function () {
    btn.innerHTML = originalHtml;
    btn.classList.remove('copied');
  }, 2000);
}

function initContactDropdown() {
  var wrapper = document.getElementById('contactDropdownWrapper');
  var btn = document.getElementById('contactTriggerBtn');
  var card = document.getElementById('contactPopoverCard');
  if (wrapper && btn && card) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = wrapper.classList.toggle('active');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    card.addEventListener('click', function (e) {
      e.stopPropagation();
    });
    document.addEventListener('click', function () {
      wrapper.classList.remove('active');
      btn.setAttribute('aria-expanded', 'false');
    });
  }
}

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
    "deviceLimit": "3-5设备",
    "aiSupport": "原生解锁 ChatGPT/Claude/Sora",
    "streamingSupport": "支持 Netflix 4K / Disney+ / YouTube 4K",
    "advantages": "月付仅需8元起，每GB单价低至0.04元，全网性价位列第一梯队，全节点采用IEPL/IPLC专线，晚高峰完全不经过公网国际出口拥堵，提供专属优惠码【weifeng90】，全周期折扣进一步降低订阅成本，针对ChatGPT与4K流媒体配置纯净原生住宅IP，解锁成功率高达99.5%",
    "disadvantages": "超高性价比导致用户基数大，建议优先挑选亚太低负载专线节点，最低档套餐有3台并发设备限制",
    "suitableFor": "新手小白科学上网入门第一站、追求极致性价比与大流量的学生党与日常办公群体、高频使用 ChatGPT 与观看 YouTube 4K 的重度用户",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "affiliateUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC"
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
    "deviceLimit": "5设备",
    "aiSupport": "原生解锁 ChatGPT/Claude/Sora",
    "streamingSupport": "支持 Netflix 4K / Disney+ / YouTube 4K",
    "advantages": "全链路100%采用IEPL陆地内网专线，晚高峰实测丢包率恒定为0.0%，原生独享IP池储备丰富，海外风控严格的网银与跨境电商平台访问无阻，提供专属优惠码【yxr888】，立享多重折扣，综合评分高达9.6分，网络延迟抖动常年低于0.7ms",
    "disadvantages": "定位中高端专线，起步门槛稍高于普通公网中转机场，冷门亚非拉国家节点较少，专注于高频热门涉外商贸地区",
    "suitableFor": "跨境电商卖家、外贸涉外办公团队、ChatGPT、Claude 与 AI 编程重度技术极客、对网络断连与晚高峰卡顿零容忍的商务人士",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "affiliateUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD"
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
    "deviceLimit": "3设备",
    "aiSupport": "原生解锁 ChatGPT/Claude/Sora",
    "streamingSupport": "支持 Netflix 4K / Disney+ / YouTube 4K",
    "advantages": "起步仅需7元/月，全网最低价梯子之一，试错成本几乎为零，提供专属折扣券【flycat888】，大促期间折上折，流量给得极度充沛，大流量刷视频与下载毫无心理负担，多入口容灾调度，日常可用率维持在99.2%以上",
    "disadvantages": "高峰期部分公网中转节点相较千元旗舰专线略有起伏，流媒体全区解锁能力中规中矩，满足主流美区日区观看",
    "suitableFor": "预算极低的学生党、打工人及备用梯子需求者、日常主要看短视频、刷社交媒体与网页查资料的轻度用户、多设备大流量下载党",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "affiliateUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx"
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
    "deviceLimit": "3设备",
    "aiSupport": "原生解锁 ChatGPT/Claude/Sora",
    "streamingSupport": "支持 Netflix 4K / Disney+ / YouTube 4K",
    "advantages": "4.9元超低门槛，一杯奶茶钱即可解决一个月科学上网需求，支持罕见的不限时流量套餐，不用不扣，永不过期，线路优化针对亚太节点调校，网页秒开体验优异，后台管理简洁直观，完美兼容Clash与小火箭一键导入",
    "disadvantages": "单线高峰期承载能力偏大众化，不建议用于超大型企业办公，冷门流媒体原生解锁稳定性稍逊千元专线",
    "suitableFor": "偶尔查阅资料、看海外新闻的极低频用户、需要长期备用梯子的外贸与科研人员（推荐不限时套餐）、对价格极度敏感的初级用户",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "affiliateUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe"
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
    "deviceLimit": "2设备",
    "aiSupport": "原生解锁 ChatGPT/Claude/Sora",
    "streamingSupport": "支持 Netflix 4K / Disney+ / YouTube 4K",
    "advantages": "月付8元起步极为温和，适合日常轻度科研查阅文献与社媒浏览，专属优惠券【firefly】立减，性价比优势显著，线路干净低延迟，亚太节点平均延迟保持在30ms左右，全天候连通率达到99.3%，很少出现整批节点离线现象",
    "disadvantages": "入门档60GB配额对于4K高码率长视频爱好者而言消耗较快，基础套餐设备并发数较少（2台）",
    "suitableFor": "轻度上网、查阅资料与日常社媒沟通的上班族、预算有限且追求清爽无广告体验的学生群体、双设备（手机+笔记本）协同工作者",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "affiliateUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC"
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
    "deviceLimit": "3设备",
    "aiSupport": "原生解锁 ChatGPT/Claude/Sora",
    "streamingSupport": "支持 Netflix 4K / Disney+ / YouTube 4K",
    "advantages": "纯IPLC专线保障，不走公网国际出口，晚高峰丢包率低于0.3%，专属优惠码【wuyou666】享受直接折减，节点解析响应极快，香港节点实测Ping仅14ms左右，全节点倍率透明1.0x，绝无任何暗藏高倍率扣费套路",
    "disadvantages": "入门套餐100GB适合常规办公与中度追剧，重度下载需升级套餐，不支持支付宝/微信以外的冷门加密货币支付",
    "suitableFor": "预算在20元以内且坚决要求使用优质IPLC专线的理性用户、外企白领、远程涉外办公人员、日常追求YouTube 4K丝滑拖拽的高清剧迷",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "affiliateUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J"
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
    "deviceLimit": "5设备",
    "aiSupport": "原生解锁 ChatGPT/Claude/Sora",
    "streamingSupport": "支持 Netflix 4K / Disney+ / YouTube 4K",
    "advantages": "全节点采用IPLC纯专线，香港节点实测Ping仅11ms，网络抖动0.5ms以内，专属优惠券【shanyue】支持全站套餐通用，外服联机（Steam/Apex/Valorant）加速效果惊艳，延迟媲美游戏专用加速器，住宅原生IP节点解锁ChatGPT与Claude成功率100%",
    "disadvantages": "单月24元在中端专线中属于合理区间，但对极低预算学生而言略有门槛，偶尔实行配额制注册以保障专线带宽冗余",
    "suitableFor": "对网络延迟极其苛刻的外服游戏玩家、需要全天候稳定连线的AI工具开发者与代码工程师、追求高品质专线体验的高端个人与小型工作室",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "affiliateUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3"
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
    "deviceLimit": "4设备",
    "aiSupport": "原生解锁 ChatGPT/Claude/Sora",
    "streamingSupport": "支持 Netflix 4K / Disney+ / YouTube 4K",
    "advantages": "率先支持VLESS现代高效协议，握手延迟低，抗DPI深度检测能力卓越，全专线节点架构，单GB单价低至0.167元，质价比极佳，香港日本节点实测延迟仅15-31ms，YouTube 4K码率轻松超越120000 Kbps，后台面板功能丰富，支持实时流量明细查询与全平台客户端订阅",
    "disadvantages": "暂未提供特定公开折扣码，日常以透明平价为主，入门套餐设备限制为4台，大家庭使用建议选择高阶套餐",
    "suitableFor": "学生党与预算有限的大流量优质专线追求者、YouTube 4K 日常播放与日常涉外办公需求、对VLESS新协议有偏好的网络极客",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "affiliateUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT"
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
    "deviceLimit": "5设备",
    "aiSupport": "原生解锁 ChatGPT/Claude/Sora",
    "streamingSupport": "支持 Netflix 4K / Disney+ / YouTube 4K",
    "advantages": "全链路高品质IPLC内网专线，香港入口延迟低至12ms，吞吐高达879Mbps，150GB入门配额远高于一般专线机场同价位段，单GB仅0.167元，4K/8K高码率视频拖拽缓冲时间保持在0.5秒以内，自研节点监测机制，故障节点5分钟内自动下线切换",
    "disadvantages": "起步价格为25元，适合对品质有一定要求的消费群体，无免费试用，需购买单月体验",
    "suitableFor": "对网络连通率与稳定性要求极高的白领与高净值用户、4K HDR 流媒体重度追剧发烧友、外企跨国视频会议（Zoom、Teams、Google Meet）常客",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "affiliateUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG"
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
    "deviceLimit": "5设备",
    "aiSupport": "原生解锁 ChatGPT/Claude/Sora",
    "streamingSupport": "支持 Netflix 4K / Disney+ / YouTube 4K",
    "advantages": "全专线骨干网络，多点入口冗余备份，突发网络波动0感知切换，支持5台并发设备，适合个人多终端或跨设备办公无缝切换，流媒体4K秒开，海外主流社媒（Twitter、Instagram）加载迅速，单GB成本核算透明合理，拒绝任何隐形收费",
    "disadvantages": "官方主要以月付季付为主，年付折扣力度相对克制，节点地区偏重核心外贸主流国家",
    "suitableFor": "跨境电商卖家（亚马逊、TikTok Shop、Shopee运营）、多任务跨设备办公的白领与科研工作者、追求极简稳定连接体验的实用派",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "affiliateUrl": "https://vip02.kuajieaff.com/#/?code=CpJKZicY"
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
    "deviceLimit": "6设备",
    "aiSupport": "原生解锁 ChatGPT/Claude/Sora",
    "streamingSupport": "支持 Netflix 4K / Disney+ / YouTube 4K",
    "advantages": "自研客户端深度调优网络传输协议，香港节点延迟低至12ms，抖动0.7ms，实测峰值下载吞吐达到995Mbps，几乎跑满千元宽带上限，专属自研客户端零配置一键登录，兼顾原生Clash与小火箭订阅，全节点配备独享原生住宅IP，AI工具与海外流媒体解锁率达100%",
    "disadvantages": "起步月付30元定位中高端，门槛在14款品牌中相对最高，由于自研技术栈深度较高，第三方特殊规则配置需参考文档",
    "suitableFor": "高码率视频与重度网络使用群体、追求极致自研专线品质与极速带宽的极客用户、外贸出海、远程开发及涉外金融交易专业人士",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "affiliateUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy"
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
    "deviceLimit": "5设备",
    "aiSupport": "原生解锁 ChatGPT/Claude/Sora",
    "streamingSupport": "支持 Netflix 4K / Disney+ / YouTube 4K",
    "advantages": "优化骨干中转与专线混合保障，吞吐大带宽能力极其强劲，香港日本节点实测延迟15-33ms，YouTube 4K速率超119000 Kbps，多设备支持度好，支持多端同时在线运行不冲突，客户端适配完善，提供保姆级图文使用教程",
    "disadvantages": "入门25元单GB成本稍高于纯低价机场，极端骨干网络抖动时需切换至专线保障节点",
    "suitableFor": "大流量下载与多设备家庭分享群体、日常重度音视频与社交平台重度刷客、追求网络带宽吞吐上限的性能党",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "affiliateUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq"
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
    "deviceLimit": "3设备",
    "aiSupport": "原生解锁 ChatGPT/Claude/Sora",
    "streamingSupport": "支持 Netflix 4K / Disney+ / YouTube 4K",
    "advantages": "月付20元处于大众消费甜蜜点，流量与价格均衡，亚太核心节点延迟保持在22-48ms之间，日常浏览轻快流畅，支持一键导入主流客户端，配置过程极简，服务器节点状态实时监控，在线率长效维持在99.1%以上",
    "disadvantages": "高峰期极少数非核心节点稍有抖动，建议优先选择香港新加坡主力节点，设备连接数按基础档位阶梯配置",
    "suitableFor": "追求简单省心与流量均衡的常规用户、日常办公查资料与影音轻度娱乐群体、中等预算的稳定实用派",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "affiliateUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr"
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
    "deviceLimit": "3设备",
    "aiSupport": "原生解锁 ChatGPT/Claude/Sora",
    "streamingSupport": "支持 Netflix 4K / Disney+ / YouTube 4K",
    "advantages": "提供专属折扣券【tt88】，在20元原本平价的基础上进一步折减，香港节点延迟实测仅12ms，吞吐高达848Mbps，看4K视频非常给力，节点覆盖亚太与欧美8大热门地区，换IP非常便捷，客服工单系统响应迅速，新手上手门槛极低",
    "disadvantages": "中转优化架构在极端国际海缆故障时稳定性略次于纯IEPL内网专线，入门版并发限制3台设备",
    "suitableFor": "日常网络浏览与音视频流媒体高频用户、中等流量使用需求的上班族与在校大学生、追求适度预算内高带宽与低延迟的综合用户",
    "status": "已实测核验",
    "lastVerified": "2026-03",
    "affiliateUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo"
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
