(function () {
      "use strict";

      const DATA = {"years":[2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023],"provinces":[{"name":"Beijing","region":"North","values":[17653.3,19568.3,21746.0,23577.5,26034.1,28438.7,31325.9,35161.4,37767.0,38503.6,44350.7,45222.4,47353.7]},{"name":"Tianjin","region":"North","values":[8240.8,9193.0,10075.2,10749.2,10889.2,11487.0,12468.2,13411.1,14097.2,14230.8,16093.2,16588.5,17211.8]},{"name":"Hebei","region":"North","values":[21711.7,23437.3,24659.1,25644.1,26744.1,28879.7,31065.5,32947.0,35623.5,36821.5,41205.4,43198.3,45660.0]},{"name":"Shanxi","region":"North","values":[11005.1,11819.7,12171.8,12307.0,12036.1,12160.1,14679.1,16153.1,17311.0,18202.7,23087.8,25653.2,26050.8]},{"name":"Inner Mongolia","region":"North","values":[9610.8,10638.9,11584.9,12377.3,13062.7,13879.0,15009.9,16252.9,17479.4,17623.4,21584.8,23795.7,25020.5]},{"name":"Liaoning","region":"Northeast","values":[16585.3,18127.6,19534.3,20381.5,20657.8,20832.0,22105.4,24113.5,25665.9,25839.0,28471.0,29739.7,31389.8]},{"name":"Jilin","region":"Northeast","values":[7857.7,8831.3,9608.6,10077.0,10162.9,10603.5,11083.0,11437.4,11949.4,12499.5,13431.1,13121.4,13942.7]},{"name":"Heilongjiang","region":"Northeast","values":[10074.0,11171.0,12017.0,12357.1,12023.2,12280.9,12659.5,13205.7,13962.5,14000.1,15292.8,16359.2,16470.7]},{"name":"Shanghai","region":"East","values":[20406.1,21774.9,23809.4,25964.5,27821.6,30963.9,34378.3,37769.1,40241.2,41603.9,47059.4,48594.5,51404.5]},{"name":"Jiangsu","region":"East","values":[49689.5,54658.4,60505.2,66228.3,71876.0,78261.2,86512.9,93456.3,99836.9,104566.6,119853.2,124564.2,130924.3]},{"name":"Zhejiang","region":"East","values":[32353.1,34978.5,38023.3,40744.1,44222.0,48095.8,53135.2,59311.7,64632.0,67164.5,76765.3,80770.0,85619.6]},{"name":"Anhui","region":"East","values":[16532.7,18613.7,20888.2,22880.7,24142.7,26801.2,30141.8,34377.3,37584.8,38628.8,43102.8,45525.1,48227.5]},{"name":"Fujian","region":"East","values":[18195.2,20510.8,22851.7,25329.4,27307.5,30199.2,34432.2,39204.8,42479.1,43682.0,49602.6,52099.6,54801.7]},{"name":"Jiangxi","region":"East","values":[11717.4,12952.8,14473.4,15858.6,17031.1,18761.2,20497.6,23016.9,24724.0,25825.4,29838.2,31568.1,32677.1]},{"name":"Shandong","region":"East","values":[39622.0,43584.3,48058.1,51552.7,56159.1,59702.6,63958.6,67864.4,72024.3,74355.9,84838.0,89519.4,94206.4]},{"name":"Henan","region":"Central","values":[26212.2,28878.5,31621.4,34611.2,36798.2,40167.7,44586.5,50273.5,53739.3,54160.6,57806.9,58807.4,60627.7]},{"name":"Hubei","region":"Central","values":[20228.3,22921.0,25851.7,28805.9,30661.6,33767.6,37624.2,42425.5,45557.0,43017.6,50093.3,53445.4,56794.3]},{"name":"Hunan","region":"Central","values":[19176.4,21513.7,23916.3,26309.1,28811.7,31225.0,34127.7,36629.3,39930.7,41693.7,45751.9,47957.9,50667.5]},{"name":"Guangdong","region":"South","values":[54009.6,58057.6,63757.3,69593.4,75820.8,83493.4,93004.8,101875.9,110468.1,113708.9,127577.4,132547.1,137905.4]},{"name":"Guangxi","region":"South","values":[10472.7,11496.6,12680.6,13856.7,15030.2,16417.2,18071.7,19951.7,21341.5,22250.7,25311.5,26419.7,27501.7]},{"name":"Hainan","region":"South","values":[2525.1,2863.6,3201.9,3541.2,3782.7,4151.0,4552.9,5004.2,5442.1,5640.8,6508.9,6912.8,7590.2]},{"name":"Chongqing","region":"Southwest","values":[10314.1,11797.8,13275.8,14911.7,16305.9,18271.1,20260.8,21866.8,23689.6,25158.1,28092.5,28771.8,30614.3]},{"name":"Sichuan","region":"Southwest","values":[21313.1,24224.9,26858.4,29357.5,30829.1,33879.2,38517.1,43539.0,47168.6,49445.1,55131.3,57609.4,61353.4]},{"name":"Guizhou","region":"Southwest","values":[5690.5,6828.1,8079.9,9297.5,10887.1,12133.9,14067.3,15886.6,17251.8,18308.3,19921.3,20579.5,21513.7]},{"name":"Yunnan","region":"Southwest","values":[9666.2,11266.3,13027.0,14275.1,15358.6,16773.6,18864.6,21427.5,23902.1,25214.5,27895.3,29301.1,30595.8]},{"name":"Tibet","region":"Southwest","values":[620.8,721.1,840.3,954.8,1063.6,1197.4,1381.0,1583.5,1750.3,1956.5,2145.1,2235.4,2532.9]},{"name":"Shaanxi","region":"Northwest","values":[12320.1,14311.5,16106.3,17635.6,18188.3,19354.6,21776.1,24354.8,26214.5,26297.0,30476.6,33035.6,33976.5]},{"name":"Gansu","region":"Northwest","values":[4880.7,5469.1,6108.3,6629.4,6793.4,7207.1,7642.6,8364.7,9053.3,9323.1,10608.0,11553.6,12345.7]},{"name":"Qinghai","region":"Northwest","values":[1388.3,1547.9,1736.1,1875.1,2054.3,2310.7,2517.0,2799.9,3020.2,3080.6,3446.3,3677.4,3849.2]},{"name":"Ningxia","region":"Northwest","values":[1959.3,2162.0,2364.9,2516.4,2644.7,2853.3,3271.6,3580.6,3841.5,4036.2,4666.5,5168.1,5368.8]},{"name":"Xinjiang","region":"Northwest","values":[6607.6,7499.5,8518.4,9400.2,9545.7,9913.9,11460.8,13110.1,14024.9,14262.2,16791.5,18550.5,19603.3]}]};
      const fontStack = "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
      const regionOrder = ["East", "South", "Central", "North", "West"];
      const REGION_LABELS = {
        id: { East: "Timur", South: "Selatan", Central: "Tengah", North: "Utara", West: "Barat" },
        en: { East: "East", South: "South", Central: "Central", North: "North", West: "West" },
        cn: { East: "东部", South: "南部", Central: "中部", North: "北部", West: "西部" }
      };
      let currentLang = "id";
      let regionLabel = REGION_LABELS[currentLang];
      const regionColor = { East: "#2f6fed", South: "#ef7a5c", Central: "#2fb6a8", North: "#d9a441", West: "#8b5a2b" };
      const REGION_MEMBERS = {
        East: ["Shanghai", "Jiangsu", "Zhejiang", "Fujian", "Shandong"],
        South: ["Guangdong", "Guangxi", "Hainan"],
        Central: ["Henan", "Hubei", "Hunan", "Anhui", "Jiangxi"],
        North: ["Beijing", "Tianjin", "Hebei", "Shanxi", "Inner Mongolia", "Liaoning", "Jilin", "Heilongjiang"],
        West: ["Chongqing", "Sichuan", "Guizhou", "Yunnan", "Tibet", "Shaanxi", "Gansu", "Qinghai", "Ningxia", "Xinjiang"]
      };
      const REGION_BY_PROVINCE = {};
      Object.entries(REGION_MEMBERS).forEach(([region, names]) => names.forEach((name) => { REGION_BY_PROVINCE[name] = region; }));
      const regionOf = (p) => REGION_BY_PROVINCE[p.name];

      const I18N = {
        id: {
          title: "Kekuatan Ekonomi Provinsi China <span>2011-2023</span>",
          period: "Periode",
          coverage: "Cakupan",
          coverageValue: "31 provinsi",
          source: "Sumber",
          trendTitle: "Tren Total GDP",
          trendSub: "Akumulasi GDP 31 provinsi 2011-2023 dalam triliun yuan.",
          trendCallout: "Total GDP 31 provinsi pada 2023 sebesar <strong>128,38 triliun yuan</strong>, naik <strong>2,57 kali</strong> sejak 2011.",
          regionTitle: "Pangsa Wilayah",
          regionSub: "Kontribusi lima wilayah geografis terhadap total GDP 31 provinsi 2023. Pengelompokan dibagi ke dalam lima wilayah geografis, berbeda dari klasifikasi NBS (Four Major Economic Regions), untuk mempermudah perbandingan visual antarwilayah.",
          barTitle: "Top 10 Provinsi Teratas",
          barSub: "Sepuluh provinsi dengan GDP terbesar 2023, diurutkan dari yang tertinggi.",
          barCallout: "Top 10 provinsi teratas menyumbang <strong>61,09%</strong> total GDP 31 provinsi pada 2023. Separuh daftar ini diisi oleh lima provinsi Timur, yaitu Jiangsu, Shandong, Zhejiang, Fujian, dan Shanghai (32,48%), diikuti satu provinsi Selatan, yaitu Guangdong (10,74%), dan empat provinsi Tengah dan Barat, yaitu Sichuan, Henan, Hubei, dan Hunan (17,87%). Di luar Top 10, 21 provinsi lain hanya berbagi 38,91%.",
          mapTitle: "Peta Pertumbuhan GDP",
          mapSub: "Warna lebih pekat menunjukkan pertumbuhan lebih cepat.",
          growth: "pertumbuhan",
          highest: "Tertinggi",
          lowest: "Terendah",
          dumbbellTitle: "Ukuran Ekonomi",
          dumbbellSub: "Perbandingan GDP 2011 dan 2023 per provinsi dalam triliun yuan.",
          dumbbellCallout: "Selisih GDP 2011-2023 paling besar ada di Guangdong (+8,39 triliun yuan) dan Jiangsu (+8,12 triliun yuan), sedangkan median kenaikan provinsi 2,09 triliun yuan. Tibet tetap tumbuh 4,08x tetapi hanya bertambah 0,19 triliun yuan, sehingga laju pertumbuhan yang tinggi <strong>belum tentu</strong> menghasilkan kenaikan nominal yang besar.",
          footer: "<strong>Sumber data:</strong> NBS Data Platform, 2011-2023. Jumlah GDP 31 provinsi mungkin tidak sama persis dengan GDP nasional karena perbedaan metode penghitungan.",
          unitGdp: "triliun yuan",
          noData: "Tidak ada data",
          growthLabel: "Pertumbuhan",
          langAria: "Ganti bahasa"
        },
        en: {
          title: "Economic Strength of China Provinces <span>2011-2023</span>",
          period: "Period",
          coverage: "Coverage",
          coverageValue: "31 provinces",
          source: "Source",
          trendTitle: "Total GDP Trend",
          trendSub: "Cumulative GDP of 31 provinces, 2011-2023, in trillion yuan.",
          trendCallout: "Total GDP of 31 provinces in 2023 was <strong>128.38 trillion yuan</strong>, up <strong>2.57 times</strong> from 2011.",
          regionTitle: "Regional Share",
          regionSub: "Contribution of five geographic regions to the total GDP of 31 provinces in 2023. The grouping uses five geographic regions, different from the NBS classification (Four Major Economic Regions), to make visual comparison between regions easier.",
          barTitle: "Top 10 Provinces",
          barSub: "Ten provinces with the largest 2023 GDP, sorted from highest.",
          barCallout: "The top 10 provinces account for <strong>61.09%</strong> of the total GDP of 31 provinces in 2023. Half of this list is made up of five eastern provinces, namely Jiangsu, Shandong, Zhejiang, Fujian, and Shanghai (32.48%), followed by one southern province, Guangdong (10.74%), and four central and western provinces, namely Sichuan, Henan, Hubei, and Hunan (17.87%). Outside the top 10, the other 21 provinces share only 38.91%.",
          mapTitle: "GDP Growth Map",
          mapSub: "Darker colors indicate faster growth.",
          growth: "growth",
          highest: "Highest",
          lowest: "Lowest",
          dumbbellTitle: "Economic Size",
          dumbbellSub: "Comparison of 2011 and 2023 GDP per province in trillion yuan.",
          dumbbellCallout: "The largest GDP increase from 2011 to 2023 was in Guangdong (+8.39 trillion yuan) and Jiangsu (+8.12 trillion yuan), while the median provincial increase was 2.09 trillion yuan. Tibet still grew 4.08x but added only 0.19 trillion yuan, so a high growth rate does <strong>not necessarily</strong> produce a large nominal increase.",
          footer: "<strong>Data source:</strong> NBS Data Platform, 2011-2023. The GDP sum of 31 provinces may not exactly match national GDP due to differences in calculation methods.",
          unitGdp: "trillion yuan",
          noData: "No data",
          growthLabel: "Growth",
          langAria: "Change language"
        },
        cn: {
          title: "中国省份经济实力 <span>2011-2023</span>",
          period: "时期",
          coverage: "范围",
          coverageValue: "31 个省份",
          source: "来源",
          trendTitle: "GDP 总量趋势",
          trendSub: "31 个省份 GDP 累计，2011-2023，单位：万亿元。",
          trendCallout: "2023 年 31 个省份 GDP 总量为 <strong>128.38 万亿元</strong>，较 2011 年增长 <strong>2.57 倍</strong>。",
          regionTitle: "地区占比",
          regionSub: "五个地理区域对 2023 年 31 个省份 GDP 总量的贡献。此处按五个地理区域分组，不同于国家统计局的四大经济区域分类，以便于区域间的可视化比较。",
          barTitle: "GDP 前十省份",
          barSub: "2023 年 GDP 最高的十个省份，按从高到低排序。",
          barCallout: "前十省份占 2023 年 31 个省份 GDP 总量的 <strong>61.09%</strong>。榜单中有一半由五个东部省份组成，即江苏、山东、浙江、福建和上海（32.48%），其次是南部省份广东（10.74%），以及四个中部和西部省份，即四川、河南、湖北和湖南（17.87%）。前十之外，其余 21 个省份仅占 38.91%。",
          mapTitle: "GDP 增长地图",
          mapSub: "颜色越深表示增长越快。",
          growth: "增长",
          highest: "最高",
          lowest: "最低",
          dumbbellTitle: "经济规模",
          dumbbellSub: "各省 2011 与 2023 年 GDP 对比，单位：万亿元。",
          dumbbellCallout: "2011 至 2023 年 GDP 增量最大的是广东（+8.39 万亿元）和江苏（+8.12 万亿元），各省增量中位数为 2.09 万亿元。西藏仍增长 4.08 倍，但仅增加 0.19 万亿元，因此高增长率<strong>未必</strong>带来大的名义增量。",
          footer: "<strong>数据来源：</strong>NBS 数据平台，2011-2023。由于计算方法不同，31 个省份 GDP 之和可能与全国 GDP 不完全一致。",
          unitGdp: "万亿元",
          noData: "暂无数据",
          growthLabel: "增长",
          langAria: "切换语言"
        }
      };
      const LANG_LABELS = { id: "ID", en: "EN", cn: "CN" };
      const MAP_CALLOUT = {
        id: "Tibet tumbuh paling cepat (4,08x), sedangkan Heilongjiang paling lambat (1,63x). Warna menunjukkan wilayah Barat Daya cenderung tumbuh cepat, sementara Timur Laut melambat.",
        en: "Tibet grew fastest (4.08x), while Heilongjiang grew slowest (1.63x). The colors show that the Southwest tends to grow fast, while the Northeast slows.",
        cn: "西藏增长最快（4.08 倍），黑龙江增长最慢（1.63 倍）。颜色显示西南地区增长较快，而东北地区有所放缓。"
      };
      const LANG_CYCLE = ["id", "en", "cn"];

      function t(key) {
        const dict = I18N[currentLang] || I18N.id;
        return dict[key] !== undefined ? dict[key] : I18N.id[key] !== undefined ? I18N.id[key] : key;
      }

      function regionPhrase(region, capitalize) {
        if (currentLang === "en") return regionLabel[region] + " region";
        if (currentLang === "cn") return regionLabel[region] + "地区";
        const phrase = "wilayah " + regionLabel[region];
        return capitalize ? phrase.charAt(0).toUpperCase() + phrase.slice(1) : phrase;
      }

      const locale = () => currentLang === "id" ? "id-ID" : currentLang === "cn" ? "zh-CN" : "en-US";
      const makeFmt = (options) => ({ format: (value) => new Intl.NumberFormat(locale(), options).format(value) });
      const fmt = makeFmt({ maximumFractionDigits: 2 });
      const fmt2 = makeFmt({ minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const fmt1 = makeFmt({ minimumFractionDigits: 1, maximumFractionDigits: 1 });
      const toT = (v) => v / 10000;
      const byId = (id) => document.getElementById(id);
      const provinces = DATA.provinces;
      const LAST = DATA.years.length - 1;
      const lastYear = DATA.years[LAST];
      const lastValue = (p) => p.values[LAST];
      const byName = (name) => provinces.find((p) => p.name === name);

      const growthStops = ["#fbf1dc", "#f6d59b", "#f0ad68", "#e87f55", "#c9574f", "#933349"];
      const growthValues = provinces.map((p) => lastValue(p) / p.values[0]);
      const growthMin = Math.floor(Math.min(...growthValues) * 10) / 10;
      const growthMax = Math.ceil(Math.max(...growthValues) * 10) / 10;

      function hexToRgb(hex) {
        const h = hex.replace("#", "");
        return [
          parseInt(h.slice(0, 2), 16),
          parseInt(h.slice(2, 4), 16),
          parseInt(h.slice(4, 6), 16)
        ];
      }

      function mixHex(a, b, t) {
        const ca = hexToRgb(a);
        const cb = hexToRgb(b);
        return "rgb(" + ca.map((v, i) => Math.round(v + (cb[i] - v) * t)).join(", ") + ")";
      }

      function growthColor(value) {
        const t = Math.max(0, Math.min(1, (value - growthMin) / (growthMax - growthMin)));
        const pos = t * (growthStops.length - 1);
        const idx = Math.min(Math.floor(pos), growthStops.length - 2);
        return mixHex(growthStops[idx], growthStops[idx + 1], pos - idx);
      }

      function showChartError(message) {
        const box = document.createElement("div");
        box.className = "chart-error";
        box.textContent = message;
        document.querySelector(".page").prepend(box);
      }

      function init() {
        if (typeof Chart === "undefined") {
          showChartError("Chart.js gagal dimuat. Periksa koneksi internet lalu muat ulang halaman.");
          return;
        }

        Chart.defaults.font.family = fontStack;
        Chart.defaults.font.size = 11.5;
        Chart.defaults.color = "#6b7280";

        const total2011 = provinces.reduce((sum, p) => sum + p.values[0], 0);
        const totalLast = provinces.reduce((sum, p) => sum + lastValue(p), 0);
        const topByName = [...provinces].sort((a, b) => lastValue(b) - lastValue(a));
        const top5 = topByName.slice(0, 5);
        const top10 = topByName.slice(0, 10);
        const regionTotals = {};
        const regionProvinces = {};
        regionOrder.forEach((r) => { regionTotals[r] = 0; });
        provinces.forEach((p) => {
          const group = regionOf(p);
          regionTotals[group] = (regionTotals[group] || 0) + lastValue(p);
        });
        regionOrder.forEach((r) => {
          regionProvinces[r] = REGION_MEMBERS[r].slice();
        });
        let activeRegion = "East";

        document.querySelectorAll("[data-region-legend]").forEach((el) => {
          regionOrder.forEach((r) => {
            const span = document.createElement("span");
            const dot = document.createElement("i");
            dot.style.background = regionColor[r];
            span.appendChild(dot);
            span.appendChild(document.createTextNode(regionLabel[r]));
            el.appendChild(span);
          });
        });

        const tooltipStyle = {
          backgroundColor: "rgba(255, 255, 255, 0.98)",
          titleColor: "#17181c",
          bodyColor: "#4b5563",
          borderColor: "#e5e7eb",
          borderWidth: 1,
          padding: 12,
          cornerRadius: 10,
          boxPadding: 4,
          usePointStyle: true,
          caretPadding: 6,
          titleFont: { size: 11.5, weight: "700", family: fontStack },
          bodyFont: { size: 11.5, weight: "500", family: fontStack }
        };


        // Doughnut chart: regional share 2023
        const centerText = {
          id: "centerText",
          afterDraw(chart) {
            const meta = chart.getDatasetMeta(0);
            if (!meta.data.length) return;
            const { x, y } = meta.data[0];
            const ctx = chart.ctx;
            ctx.save();
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillStyle = "#17181c";
            ctx.font = "700 21px " + fontStack;
            ctx.fillText(fmt2.format(regionTotals[activeRegion] / totalLast * 100) + "%", x, y - 8);
            ctx.fillStyle = "#6b7280";
            ctx.font = "500 9.5px " + fontStack;
            ctx.fillText(regionPhrase(activeRegion), x, y + 11);
            ctx.fillStyle = "#8b91a0";
            ctx.font = "500 9px " + fontStack;
            ctx.fillText(fmt2.format(toT(regionTotals[activeRegion])) + " " + t("unitGdp"), x, y + 24);
            ctx.restore();
          }
        };

        new Chart(byId("doughnutChart"), {
          type: "doughnut",
          data: {
            labels: regionOrder.map((r) => regionLabel[r]),
            datasets: [{
              data: regionOrder.map((r) => toT(regionTotals[r])),
              backgroundColor: regionOrder.map((r) => regionColor[r]),
              borderWidth: 0,
              spacing: 3,
              borderRadius: 5,
              hoverOffset: 5
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "78%",
            layout: { padding: 8 },
            events: ["click"],
            onClick(event, _elements, chart) {
              const nativeEvent = event && event.native ? event.native : event;
              const touch = nativeEvent && (nativeEvent.changedTouches && nativeEvent.changedTouches[0] ? nativeEvent.changedTouches[0] : nativeEvent.touches && nativeEvent.touches[0] ? nativeEvent.touches[0] : null);
              const clientX = touch ? touch.clientX : nativeEvent ? nativeEvent.clientX : null;
              const clientY = touch ? touch.clientY : nativeEvent ? nativeEvent.clientY : null;
              if (clientX === null || clientY === null) return;
              const rect = chart.canvas.getBoundingClientRect();
              if (!rect.width || !rect.height) return;
              const x = (clientX - rect.left) * (chart.width / rect.width);
              const y = (clientY - rect.top) * (chart.height / rect.height);
              const meta = chart.getDatasetMeta(0);
              const index = meta.data.findIndex((arc) => arc.inRange(x, y));
              if (index < 0) return;
              const nextRegion = regionOrder[index];
              if (nextRegion !== activeRegion) {
                activeRegion = nextRegion;
                chart.update("none");
              }
            },
            plugins: {
              legend: { display: false },
              tooltip: { enabled: false }
            }
          },
          plugins: [centerText]
        });

        function renderRegionLegend() {
          const legend = byId("regionLegend");
          legend.innerHTML = "";
          regionOrder.forEach((r) => {
            const row = document.createElement("div");
            row.className = "region-row";
            const name = document.createElement("span");
            name.className = "region-name";
            const dot = document.createElement("i");
            dot.style.background = regionColor[r];
            const text = document.createElement("span");
            text.className = "region-text";
            const main = document.createElement("span");
            main.className = "region-main";
            main.textContent = regionLabel[r];
            const provincesText = document.createElement("span");
            provincesText.className = "region-provinces";
            provincesText.textContent = " (" + regionProvinces[r].join(", ") + ")";
            text.append(main, provincesText);
            name.appendChild(dot);
            name.appendChild(text);
            row.appendChild(name);
            legend.appendChild(row);
          });
        }
        renderRegionLegend();

        // Bar chart: top 10 provinces 2023
        const barValueLabels = {
          id: "barValueLabels",
          afterDatasetsDraw(chart) {
            if (chart.config.type !== "bar") return;
            const { ctx } = chart;
            const meta = chart.getDatasetMeta(0);
            const values = chart.data.datasets[0].data;
            ctx.save();
            ctx.font = "600 10.5px " + fontStack;
            ctx.fillStyle = "#6b7280";
            ctx.textAlign = "center";
            ctx.textBaseline = "bottom";
            meta.data.forEach((bar, i) => {
              ctx.fillText(fmt1.format(values[i]), bar.x, bar.y - 7);
            });
            ctx.restore();
          }
        };

        const mobileBarLabels = {
          id: "mobileBarLabels",
          afterDatasetsDraw(chart) {
            if (chart.config.type !== "bar" || chart.width >= 480) return;
            const { ctx } = chart;
            const meta = chart.getDatasetMeta(0);
            const bottom = chart.scales.x.bottom;
            ctx.save();
            ctx.font = "600 8px " + fontStack;
            ctx.fillStyle = "#374151";
            ctx.textAlign = "center";
            ctx.textBaseline = "top";
            meta.data.forEach((bar, i) => {
              ctx.fillText(chart.data.labels[i], bar.x, bottom + (i % 2 ? 24 : 8));
            });
            ctx.restore();
          }
        };

        new Chart(byId("barChart"), {
          type: "bar",
          data: {
            labels: top10.map((p) => p.name),
            datasets: [{
              label: "GDP " + lastYear,
              data: top10.map((p) => +toT(lastValue(p)).toFixed(2)),
              backgroundColor: top10.map((p) => regionColor[regionOf(p)]),
              borderRadius: { topLeft: 6, topRight: 6, bottomLeft: 0, bottomRight: 0 },
              borderSkipped: false,
              categoryPercentage: 0.72,
              barPercentage: 0.78,
              maxBarThickness: 34
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            layout: { padding: { top: 28, right: 6, bottom: window.innerWidth < 480 ? 34 : 0, left: 0 } },
            plugins: {
              legend: { display: false },
              tooltip: {
                ...tooltipStyle,
                callbacks: {
                  title: (items) => items[0].label,
                  label: (ctx) => " GDP " + lastYear + ": " + fmt.format(ctx.parsed.y) + " " + t("unitGdp")
                }
              }
            },
            scales: {
              x: {
                grid: { display: false },
                border: { display: false },
                ticks: {
                  display: (context) => context.chart.width >= 480,
                  color: "#374151",
                  font: { size: 9.5, weight: "600", family: fontStack },
                  maxRotation: 0,
                  minRotation: 0,
                  autoSkip: false,
                  padding: 6
                }
              },
              y: {
                beginAtZero: true,
                suggestedMax: 16,
                grid: { color: "#eef0f5", drawTicks: false },
                border: { display: false },
                ticks: { color: "#8b91a0", font: { size: 11, family: fontStack }, padding: 8, stepSize: 4, callback: (v) => fmt.format(v) }
              }
            }
          },
          plugins: [barValueLabels, mobileBarLabels]
        });

        const totalByYear = DATA.years.map((_, i) => provinces.reduce((sum, p) => sum + p.values[i], 0));

        new Chart(byId("areaChart"), {
          type: "line",
          data: {
            labels: DATA.years,
            datasets: [{
              label: "Total GDP",
              data: totalByYear.map(toT),
              borderColor: "#2f6fed",
              borderWidth: 2.2,
              pointRadius: 0,
              pointHoverRadius: 4,
              pointBackgroundColor: "#2f6fed",
              tension: 0.35,
              fill: true,
              backgroundColor: (context) => {
                const { ctx, chartArea } = context.chart;
                if (!chartArea) return "rgba(47, 111, 237, 0.16)";
                const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
                gradient.addColorStop(0, "rgba(47, 111, 237, 0.30)");
                gradient.addColorStop(1, "rgba(47, 111, 237, 0.02)");
                return gradient;
              }
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: "index", intersect: false },
            layout: { padding: { top: 8, right: 8, bottom: 0, left: 0 } },
            plugins: {
              legend: { display: false },
              tooltip: {
                ...tooltipStyle,
                callbacks: {
                  title: (items) => items[0].label,
                  label: (ctx) => " Total GDP: " + fmt2.format(ctx.parsed.y) + " " + t("unitGdp")
                }
              }
            },
            scales: {
              x: {
                grid: { display: false },
                border: { display: false },
                ticks: { color: "#8b91a0", font: { size: 10.5, family: fontStack }, maxRotation: 0, autoSkip: true, maxTicksLimit: 7, padding: 6 }
              },
              y: {
                beginAtZero: true,
                max: 140,
                grid: { color: "#eef0f5", drawTicks: false },
                border: { display: false },
                ticks: { color: "#8b91a0", font: { size: 11, family: fontStack }, padding: 8, stepSize: 40, callback: (v) => fmt.format(v) }
              }
            }
          }
        });

        const dumbbellProvinces = [...provinces].sort((a, b) => lastValue(b) - lastValue(a));

        const dumbbellDots = {
          id: "dumbbellDots",
          afterDatasetsDraw(chart) {
            const meta = chart.getDatasetMeta(0);
            const x = chart.scales.x;
            const ctx = chart.ctx;
            ctx.save();
            meta.data.forEach((bar, i) => {
              const p = dumbbellProvinces[i];
              const color = regionColor[regionOf(p)];
              const y = bar.y;
              const xa = x.getPixelForValue(toT(p.values[0]));
              const xb = x.getPixelForValue(toT(lastValue(p)));
              ctx.beginPath();
              ctx.arc(xa, y, 3.8, 0, Math.PI * 2);
              ctx.fillStyle = "#ffffff";
              ctx.fill();
              ctx.lineWidth = 1.6;
              ctx.strokeStyle = color;
              ctx.stroke();
              ctx.beginPath();
              ctx.arc(xb, y, 4.4, 0, Math.PI * 2);
              ctx.fillStyle = color;
              ctx.fill();
              ctx.lineWidth = 1.2;
              ctx.strokeStyle = "#ffffff";
              ctx.stroke();
            });
            ctx.restore();
          }
        };

        new Chart(byId("dumbbellChart"), {
          type: "bar",
          data: {
            labels: dumbbellProvinces.map((p) => p.name),
            datasets: [{
              label: "Rentang GDP 2011-2023",
              data: dumbbellProvinces.map((p) => [+toT(p.values[0]).toFixed(3), +toT(lastValue(p)).toFixed(3)]),
              backgroundColor: dumbbellProvinces.map((p) => regionColor[regionOf(p)] + "33"),
              borderColor: dumbbellProvinces.map((p) => regionColor[regionOf(p)] + "66"),
              borderWidth: 1,
              borderRadius: 999,
              borderSkipped: false,
              barPercentage: 0.48,
              categoryPercentage: 0.86
            }]
          },
          options: {
            indexAxis: "y",
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: "nearest", axis: "y", intersect: false },
            layout: { padding: { top: 4, right: 10, bottom: 0, left: 0 } },
            plugins: {
              legend: { display: false },
              tooltip: {
                ...tooltipStyle,
                callbacks: {
                  title: (items) => dumbbellProvinces[items[0].dataIndex].name,
                  label: (ctx) => {
                    const p = dumbbellProvinces[ctx.dataIndex];
                    const a = toT(p.values[0]);
                    const b = toT(lastValue(p));
                    return [
                      " GDP 2011: " + fmt2.format(a) + " " + t("unitGdp"),
                      " GDP 2023: " + fmt2.format(b) + " " + t("unitGdp"),
                      " " + (currentLang === "id" ? "Selisih" : currentLang === "en" ? "Difference" : "差值") + ": " + fmt2.format(b - a) + " " + t("unitGdp")
                    ];
                  }
                }
              }
            },
            scales: {
              x: {
                beginAtZero: true,
                suggestedMax: 15,
                grid: { color: "#eef0f5" },
                border: { display: false },
                ticks: { color: "#8b91a0", font: { size: 10.5, family: fontStack }, padding: 6, callback: (v) => fmt.format(v) }
              },
              y: {
                grid: { display: false },
                border: { display: false },
                ticks: { color: "#374151", font: { size: 9.5, weight: "600", family: fontStack }, padding: 6, autoSkip: false }
              }
            }
          },
          plugins: [dumbbellDots]
        });

        if (typeof echarts === "undefined" || typeof CHINA_PROVINCES_GEOJSON === "undefined") {
          const box = document.createElement("div");
          box.className = "chart-error";
          box.textContent = "Peta gagal dimuat. Periksa koneksi internet lalu muat ulang halaman.";
          byId("mapChart").replaceWith(box);
          return;
        }

        const growthRows = provinces.map((p) => ({
          name: p.name,
          growth: lastValue(p) / p.values[0]
        }));
        const topGrowth = growthRows.reduce((a, b) => (b.growth > a.growth ? b : a));
        const bottomGrowth = growthRows.reduce((a, b) => (b.growth < a.growth ? b : a));
        byId("mapMin").textContent = fmt1.format(growthMin) + "x";
        byId("mapMax").textContent = fmt1.format(growthMax) + "x";
        byId("mapTop").textContent = topGrowth.name + " " + fmt2.format(topGrowth.growth) + "x";
        byId("mapBottom").textContent = bottomGrowth.name + " " + fmt2.format(bottomGrowth.growth) + "x";

        const mapOverrides = {
          "Hong Kong": { factor: [1.8, 1.8], offset: [0, 0] },
          "Macau": { factor: [10.5, 7], offset: [-0.44, -0.03] }
        };
        const mapFeatures = CHINA_PROVINCES_GEOJSON.features.map((feature) => {
          const override = mapOverrides[feature.properties.name];
          if (!override) return feature;
          const pivot = feature.properties.centroid || feature.properties.center;
          const scaled = JSON.parse(JSON.stringify(feature));
          const scaleRing = (ring) => ring.map(([lon, lat]) => [
            pivot[0] + override.offset[0] + (lon - pivot[0]) * override.factor[0],
            pivot[1] + override.offset[1] + (lat - pivot[1]) * override.factor[1]
          ]);
          if (scaled.geometry.type === "Polygon") {
            scaled.geometry.coordinates = scaled.geometry.coordinates.map(scaleRing);
          } else if (scaled.geometry.type === "MultiPolygon") {
            scaled.geometry.coordinates = scaled.geometry.coordinates.map((polygon) => polygon.map(scaleRing));
          }
          return scaled;
        });
        echarts.registerMap("china-provinces", { type: "FeatureCollection", features: mapFeatures });
        const mapData = provinces.map((p) => {
          const first = p.values[0];
          const last = lastValue(p);
          const growth = last / first;
          const color = growthColor(growth);
          return {
            name: p.name,
            value: +growth.toFixed(3),
            growth,
            first,
            last,
            region: regionOf(p),
            itemStyle: { areaColor: color },
            emphasis: { itemStyle: { areaColor: color, borderColor: "#17181c", borderWidth: 1.3 } }
          };
        });

        function getMapLayout() {
          const box = byId("mapChart");
          const w = box.clientWidth;
          const h = box.clientHeight;
          if (!w || !h) return { layoutSize: "100%", layoutCenter: ["50%", "50%"] };
          const padX = w < 520 ? 6 : 12;
          const padY = w < 520 ? 8 : 16;
          const aspect = 554 / 398;
          const mapWidth = Math.min(w - padX * 2, (h - padY * 2) * aspect);
          const mapHeight = mapWidth / aspect;
          return {
            layoutSize: mapWidth / 0.99,
            layoutCenter: ["50%", ((h / 2 + 0.14 * mapHeight) / h * 100) + "%"]
          };
        }

        const initialMapLayout = getMapLayout();
        const mapChart = echarts.init(byId("mapChart"));
        mapChart.setOption({
          animationDuration: 500,
          tooltip: {
            trigger: "item",
            confine: true,
            backgroundColor: "rgba(255, 255, 255, 0.98)",
            borderColor: "#e5e7eb",
            borderWidth: 1,
            padding: [11, 13],
            textStyle: { color: "#4b5563", fontSize: 11.5, fontFamily: fontStack, lineHeight: 19 },
            extraCssText: "border-radius: 10px; box-shadow: 0 12px 30px -14px rgba(55, 48, 90, 0.28);",
            formatter: (params) => {
              const d = params.data;
              if (!d || d.growth === undefined) return "<strong>" + params.name + "</strong><br><span style='color:#6b7280'>" + t("noData") + "</span>";
              return "<strong>" + d.name + "</strong><br><span style='color:#6b7280'>" + regionPhrase(d.region, true) + "</span><br><br>" +
                t("growthLabel") + " " + DATA.years[0] + "-" + lastYear + ": <strong style='color:#17181c'>" + fmt2.format(d.growth) + "x</strong><br>" +
                "GDP " + DATA.years[0] + ": " + fmt.format(toT(d.first)) + " " + t("unitGdp") + "<br>" +
                "GDP " + lastYear + ": " + fmt.format(toT(d.last)) + " " + t("unitGdp");
            }
          },
          series: [{
            type: "map",
            map: "china-provinces",
            roam: false,
            aspectScale: 0.8,
            layoutCenter: initialMapLayout.layoutCenter,
            layoutSize: initialMapLayout.layoutSize,
            selectedMode: false,
            label: { show: false },
            itemStyle: { areaColor: "#dfe3ea", borderColor: "#ffffff", borderWidth: 1 },
            emphasis: {
              label: { show: false },
              itemStyle: { areaColor: "#d3d9e2", borderColor: "#17181c", borderWidth: 1.2 }
            },
            data: mapData
          }]
        });

        const TEXT_BINDINGS = [
          ["h1", "title"],
          [".meta div:nth-child(1) dt", "period"],
          [".meta div:nth-child(2) dt", "coverage"],
          [".meta div:nth-child(2) dd", "coverageValue"],
          [".meta div:nth-child(3) dt", "source"],
          ["#area-title", "trendTitle"],
          [".trend .card-sub", "trendSub"],
          [".trend .callout", "trendCallout"],
          ["#region-title", "regionTitle"],
          [".regions .card-sub", "regionSub"],
          ["#bar-title", "barTitle"],
          [".ranking .card-sub", "barSub"],
          [".ranking .callout", "barCallout"],
          ["#provinces-title", "mapTitle"],
          [".provinces .card-sub", "mapSub"],
          [".map-scale span:last-child", "growth"],
          ["#dumbbell-title", "dumbbellTitle"],
          [".dumbbell .card-sub", "dumbbellSub"],
          [".dumbbell .callout", "dumbbellCallout"],
          [".footer p", "footer"]
        ];

        function applyLanguage(lang) {
          currentLang = lang;
          regionLabel = REGION_LABELS[lang];
          document.documentElement.lang = lang === "cn" ? "zh-CN" : lang;
          TEXT_BINDINGS.forEach(([selector, key]) => {
            const el = document.querySelector(selector);
            if (el) el.innerHTML = t(key);
          });
          const top = byId("mapTop")?.textContent || "-";
          const bottom = byId("mapBottom")?.textContent || "-";
          const extremes = document.querySelectorAll(".map-extremes span");
          if (extremes[0]) extremes[0].innerHTML = t("highest") + ": <strong id=\"mapTop\">" + top + "</strong>";
          if (extremes[1]) extremes[1].innerHTML = t("lowest") + ": <strong id=\"mapBottom\">" + bottom + "</strong>";
          const mapCallout = document.querySelector(".map-callout");
          if (mapCallout) mapCallout.textContent = MAP_CALLOUT[lang];
          byId("langLabel").textContent = LANG_LABELS[lang];
          byId("langToggle").setAttribute("aria-label", t("langAria"));
          renderRegionLegend();
          const doughnut = Chart.getChart(byId("doughnutChart"));
          if (doughnut) {
            doughnut.data.labels = regionOrder.map((r) => regionLabel[r]);
            doughnut.update();
          }
          ["areaChart", "barChart", "dumbbellChart"].forEach((id) => {
            const chart = Chart.getChart(byId(id));
            if (chart) chart.update();
          });
        }

        byId("langToggle").addEventListener("click", () => {
          const next = LANG_CYCLE[(LANG_CYCLE.indexOf(currentLang) + 1) % LANG_CYCLE.length];
          applyLanguage(next);
        });

        if (window.ResizeObserver) {
          new ResizeObserver(() => {
            mapChart.resize();
            mapChart.setOption({ series: [getMapLayout()] });
          }).observe(byId("mapChart"));
        } else {
          window.addEventListener("resize", () => {
            mapChart.resize();
            mapChart.setOption({ series: [getMapLayout()] });
          });
        }
      }

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(init);
      } else {
        init();
      }
    })();
