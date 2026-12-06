// 香港天文台 2027 年公历与农历日期对照表：
// https://www.hko.gov.hk/tc/gts/time/calendar/text/files/T2027c.txt
const lunarMonths2027 = [
  ['2027-12-28', '十二月'], ['2027-11-28', '十一月'], ['2027-10-29', '十月'],
  ['2027-09-30', '九月'], ['2027-09-01', '八月'], ['2027-08-02', '七月'],
  ['2027-07-04', '六月'], ['2027-06-05', '五月'], ['2027-05-06', '四月'],
  ['2027-04-07', '三月'], ['2027-03-08', '二月'], ['2027-02-06', '正月'],
  ['2027-01-08', '十二月'], ['2026-12-09', '十一月'],
];

const lunarDayNames = [
  '初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
  '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
  '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十',
];

const solarTerms2027 = {
  '01-05': '小寒', '01-20': '大寒', '02-04': '立春', '02-19': '雨水',
  '03-06': '惊蛰', '03-21': '春分', '04-05': '清明', '04-20': '谷雨',
  '05-06': '立夏', '05-21': '小满', '06-06': '芒种', '06-21': '夏至',
  '07-07': '小暑', '07-23': '大暑', '08-08': '立秋', '08-23': '处暑',
  '09-08': '白露', '09-23': '秋分', '10-08': '寒露', '10-23': '霜降',
  '11-07': '立冬', '11-22': '小雪', '12-07': '大雪', '12-22': '冬至',
};

// 国办发明电〔2026〕10号：
// https://chinajob.mohrss.gov.cn/h5/c/2026-11-09/635850.shtml
const holidayBreaks2027 = [
  ['01-01', '01-03'], ['02-05', '02-13'], ['04-03', '04-05'], ['05-01', '05-05'],
  ['06-09', '06-09'], ['09-15', '09-15'], ['10-01', '10-07'],
];
const makeupWorkdays2027 = new Set(['01-31', '02-14', '05-08', '09-26', '10-09']);
const festivalNames2027 = {
  '01-01': '元旦', '02-05': '除夕', '02-06': '春节', '04-05': '清明节',
  '05-01': '劳动节', '06-09': '端午节', '09-15': '中秋节', '10-01': '国庆节',
};

function calendarDetails2027(isoDate) {
  const key = isoDate.slice(5);
  const [start, month] = lunarMonths2027.find(([date]) => date <= isoDate);
  const lunarOffset = (Date.parse(isoDate) - Date.parse(start)) / 86400000;
  const lunarDay = lunarDayNames[lunarOffset];
  const shortMonth = { 十一月: '冬月', 十二月: '腊月' }[month] ?? month;
  const holiday = holidayBreaks2027.some(([first, last]) => key >= first && key <= last);
  return {
    lunar: lunarOffset === 0 ? shortMonth : lunarDay,
    lunarFull: month + lunarDay,
    term: solarTerms2027[key],
    festival: festivalNames2027[key],
    schedule: holiday ? '休' : makeupWorkdays2027.has(key) ? '班' : '',
  };
}
