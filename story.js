const year = 2027;
const monthNames = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
const seasons = { winter: '冬', spring: '春', summer: '夏', autumn: '秋' };

const entries = [
  {
    season: 'winter', props: ['scarf', 'paw'], title: '旧围巾，新日子', alt: '小女巫围着紫色针织围巾，蹲在雪地里看小狗的脚印',
    story: '她缝好旧紫围巾的线头，围着它出门。小狗在雪里踩出一串歪歪扭扭的脚印。回家后，她照着记忆画下来，填了日历的第一页。',
  },
  {
    season: 'winter', props: ['tea', 'diary'], title: '留一个舒服的位置', alt: '穿宽松针织衫的小女巫在窗边捧着一杯茶',
    story: '雪化了，外头一连几天阴着。她换上宽松的针织衫，在白猫让出的半张毯子上喝茶。那天她在日历上写，今天就待在家里。',
  },
  {
    season: 'spring', props: ['seeds', 'blossom'], title: '口袋里装一把春天', alt: '穿浅绿外套的小女巫蹲在花树下播种',
    story: '终于能换轻外套了。她从口袋里摸到去年留下的花种，和白猫一起蹲在花盆前。种好以后，她把播种的日子圈了起来。',
  },
  {
    season: 'spring', props: ['boots', 'paw'], title: '雨靴踩过小水洼', alt: '穿雨衣和黄色雨靴的小女巫撑着伞踩过水洼',
    story: '她惦记三月种下的花，套上雨靴去看。第一对嫩叶冒出来了，小狗也踩了一脚泥。她擦干狗爪，翻开日历，在播种旁添了两片叶子。',
  },
  {
    season: 'spring', props: ['shirt', 'blossom'], title: '晒晒那件白衬衫', alt: '小女巫穿着白衬衫，在院子里晾晒衣服和紫围巾',
    story: '雨终于停了。她把白衬衫和旧围巾晾到窗边，低头才发现，四月的两片嫩叶旁边开了第一朵花。她端着杯子，多站了一会儿。',
  },
  {
    season: 'summer', props: ['boat', 'blossom'], title: '把袖子卷到手肘', alt: '小女巫卷起蓝衬衫的袖子，和猫狗在池塘边放纸船',
    story: '晒衣裳的小院渐渐热了。她卷起蓝衬衫的袖子，带猫狗去池塘放纸船。回家后，她在日历上画了那只船，也画下池边一路的树荫。',
  },
  {
    season: 'summer', props: ['basket', 'paw'], title: '傍晚再出门', alt: '小女巫穿着淡紫裙子，在树荫下和小狗散步',
    story: '六月画下的那条树荫小路，如今要到傍晚才凉快。她换上最轻的一条裙子，带小狗慢慢走。路过邻居家时，邻居递给她两颗熟果子。',
  },
  {
    season: 'summer', props: ['fruit', 'tea'], title: '绿围裙上的一点果汁', alt: '小女巫在条纹衬衫外系着绿围裙，正把果子分进盘子',
    story: '又一批果子熟了。这回她系上绿围裙分成两盘，端一盘去和邻居吃。邻居把新烤的面包掰给她一半。回家时，她记下了这顿临时的晚饭。',
  },
  {
    season: 'autumn', props: ['cardigan', 'seeds'], title: '加一件薄开衫', alt: '穿绿开衫的小女巫在花盆边收集干花荚',
    story: '傍晚要加一件薄开衫了。她出门时看见，五月开花的那几盆结了干花荚。她把花荚带回去，放在日历旁，想把今年的春天留一点给明年。',
  },
  {
    season: 'autumn', props: ['leaf', 'diary'], title: '把落叶带回家', alt: '穿暖棕外套的小女巫坐在秋日长椅上，把叶子夹进书里',
    story: '暖棕外套的口袋刚好装下一片大叶子。她想起二月那本没读完的书，于是把叶子夹在上次停下的地方，重新从那一页读起。',
  },
  {
    season: 'autumn', props: ['mitten', 'seeds'], title: '给手套补一针', alt: '穿粉色针织衫的小女巫在木桌旁缝手套',
    story: '天冷了。她像年初缝围巾那样，把开线的手套补好，又剥开九月留下的花荚，把种子装进纸袋。写上「明年春天」时，白猫凑过来闻了闻。',
  },
  {
    season: 'winter', props: ['lantern', 'scarf'], title: '把光留在窗边', alt: '重新围上紫围巾的小女巫点亮雪窗旁的小灯',
    story: '她重新围上紫围巾，在窗边点灯，从一月的脚印一直翻到年末。种子袋还放在手边。下次穿上那件轻外套，她就把种子再种下去。',
  },
];

const cover = {
  kind: 'cover', hash: 'cover', label: '封面', eyebrow: '2027 · 四季日历',
  title: ['把日子穿成', '喜欢的样子'],
  story: '用穿搭治愈情绪，用日常温暖人心。',
  note: '新日历还是空的。小女巫和猫狗约好，每个月留下一件想记住的小事，等冬天回来，再从头翻一遍。',
  alt: '戴紫色尖帽的小女巫和白猫、小狗坐在窗边',
  props: ['hat', 'paw'],
};
const ending = {
  kind: 'ending', hash: 'end', label: '尾声', eyebrow: '尾声 · 写给翻到这里的你', season: 'winter',
  title: ['平凡的日子', '也会发光'],
  story: '小女巫合上日历，小狗在窗台下睡熟了。她想起一月只画了几个脚印，后来才有一朵花、一只纸船，还有邻居分来的半块面包。明年的日历也会从空白开始。',
  note: '愿你在平凡日子里，活出自在与光亮。',
  alt: '小女巫穿着长开衫，抱着合上的日记坐在窗边',
  props: ['diary', 'lantern'],
};
const pages = [cover, ...entries.map((entry, index) => ({
  ...entry, kind: 'chapter', month: index + 1, hash: String(index + 1).padStart(2, '0'),
  label: monthNames[index],
  eyebrow: `${year} ${monthNames[index]} · ${seasons[entry.season]}`,
  title: [entry.title],
})), ending];

const elements = Object.fromEntries([
  'spread', 'spread-leaf', 'illustration', 'scene-status', 'scene-props', 'page-turn', 'eyebrow', 'page-title', 'summary',
  'cover-note', 'calendar', 'tap-hint', 'page-label', 'progress', 'open-index', 'month-index', 'month-links', 'close-index',
  'share', 'share-dialog', 'share-link', 'copy-link', 'copy-status', 'close-share',
].map(id => [id, document.getElementById(id)]));

const artVersion = '?v=3';
const nextIllustration = new Image();
nextIllustration.fetchPriority = 'low';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let current = -1;
let pageAnimations = [];

function cancelPageTurn() {
  for (const animation of pageAnimations) animation.cancel();
  pageAnimations = [];
  for (const layer of elements.spread.querySelectorAll('.outgoing-page, .turn-glint')) layer.remove();
}

function animatePageTurn(outgoing, direction) {
  outgoing.removeAttribute('id');
  for (const node of outgoing.querySelectorAll('[id]')) node.removeAttribute('id');
  outgoing.classList.add('outgoing-page');
  outgoing.setAttribute('aria-hidden', 'true');
  outgoing.inert = true;
  outgoing.style.transformOrigin = direction > 0 ? 'left center' : 'right center';
  const glint = document.createElement('span');
  glint.className = 'turn-glint';
  glint.setAttribute('aria-hidden', 'true');
  elements.spread.append(outgoing, glint);

  const timing = { duration: 490, easing: 'cubic-bezier(.38,.06,.28,1)' };
  const departure = outgoing.animate([
    { transform: 'perspective(1400px) rotateY(0deg)', opacity: 1, filter: 'brightness(1)' },
    { transform: `perspective(1400px) rotateY(${-direction * 70}deg)`, opacity: 1, filter: 'brightness(.78)', offset: .72 },
    { transform: `perspective(1400px) rotateY(${-direction * 90}deg)`, opacity: 0, filter: 'brightness(.65)' },
  ], timing);
  departure.onfinish = () => outgoing.remove();

  const sweep = glint.animate([
    { transform: `translateX(${direction * 76}%)`, opacity: 0 },
    { opacity: .76, offset: .35 },
    { opacity: .5, offset: .7 },
    { transform: `translateX(${-direction * 76}%)`, opacity: 0 },
  ], { duration: 455, delay: 55, fill: 'backwards', easing: 'ease-in-out' });
  sweep.onfinish = () => glint.remove();
  pageAnimations.push(departure, sweep, elements['spread-leaf'].animate([
    { transform: 'scale(1.02)', opacity: .72 },
    { transform: 'scale(1)', opacity: 1 },
  ], timing));
}

function renderSceneProps(props) {
  const images = props.map((prop, index) => {
    const image = document.createElement('img');
    image.className = `scene-prop scene-prop--${index === 0 ? 'main' : 'accent'}`;
    image.fetchPriority = 'low';
    image.src = `assets/props/${prop}.webp${artVersion}`;
    image.alt = '';
    return image;
  });
  elements['scene-props'].replaceChildren(...images);
}

function animateScene(delay) {
  const easing = 'cubic-bezier(.2,.7,.25,1)';
  function enter(element, keyframes, start, duration) {
    const animation = element.animate(keyframes, { delay: delay + start, duration, easing, fill: 'backwards' });
    pageAnimations.push(animation);
  }

  enter(elements.illustration, [
    { opacity: .15, transform: 'scale(1.055)' },
    { opacity: 1, transform: 'scale(1)' },
  ], 20, 440);

  const [main, accent] = elements['scene-props'].children;
  enter(accent, [
    { opacity: 0, transform: 'translate(-25px, -36px) rotate(-32deg) scale(.55)' },
    { opacity: 1, transform: 'translate(3px, 4px) rotate(7deg) scale(1.07)', offset: .78 },
    { opacity: 1, transform: 'none' },
  ], 130, 445);
  enter(main, [
    { opacity: 0, transform: 'translate(34px, 42px) rotate(26deg) scale(.65)' },
    { opacity: 1, transform: 'translate(-4px, -6px) rotate(-7deg) scale(1.08)', offset: .78 },
    { opacity: 1, transform: 'none' },
  ], 230, 475);

  const text = [elements.eyebrow, elements['page-title'], elements.summary, elements['cover-note']];
  for (const [index, line] of text.entries()) {
    if (line.hidden) continue;
    enter(line, [
      { opacity: 0, transform: 'translateY(12px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], 100 + index * 62, 340);
  }
  const calendarLines = elements.calendar.querySelectorAll('thead, tbody tr, .calendar-legend');
  for (const [index, line] of [...calendarLines].entries()) {
    enter(line, [{ opacity: 0 }, { opacity: 1 }], 260 + index * 42, 240);
  }
}

function illustrationPath(page) {
  const file = page === cover ? 'cover.jpg' : `${page.hash}.webp`;
  return `assets/${file}${artVersion}`;
}

function renderIllustration(page) {
  const source = illustrationPath(page);
  const previous = elements.illustration;
  if (previous.getAttribute('src') !== source) {
    const image = new Image();
    image.id = previous.id;
    image.className = previous.className;
    image.fetchPriority = 'high';
    image.src = source;
    previous.replaceWith(image);
    elements.illustration = image;
  }

  const image = elements.illustration;
  const status = elements['scene-status'];
  image.alt = page.alt;

  function updateStatus() {
    if (image !== elements.illustration) return;
    const ready = image.complete && image.naturalWidth > 0;
    image.hidden = !ready;
    status.hidden = ready;
    status.textContent = ready ? '' : image.complete ? '插画暂时无法加载' : '插画加载中';
  }

  image.addEventListener('load', updateStatus, { once: true });
  image.addEventListener('error', updateStatus, { once: true });
  updateStatus();
}

function calendarFor(month) {
  const firstDay = (new Date(year, month - 1, 1).getDay() + 6) % 7;
  const days = new Date(year, month, 0).getDate();
  const today = new Date();
  const todayInMonth = today.getFullYear() === year && today.getMonth() === month - 1;
  const table = document.createElement('table');
  table.setAttribute('aria-label', `${year} 年 ${month} 月日历，星期一开始`);
  const headings = table.createTHead().insertRow();
  ['一', '二', '三', '四', '五', '六', '日'].forEach((weekday, index) => {
    const th = document.createElement('th');
    th.scope = 'col';
    th.textContent = weekday;
    th.setAttribute('aria-label', `星期${weekday}`);
    if (index >= 5) th.className = 'weekend';
    headings.append(th);
  });
  const body = table.createTBody();
  let hasSchedule = false;
  let day = 1 - firstDay;
  while (day <= days) {
    const row = body.insertRow();
    for (let column = 0; column < 7; column++, day++) {
      const cell = row.insertCell();
      if (day < 1 || day > days) continue;
      if (column >= 5) cell.className = 'weekend';
      const date = document.createElement('time');
      date.dateTime = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const info = calendarDetails2027(date.dateTime);
      const dateHeader = document.createElement('span');
      dateHeader.className = 'date-header';
      dateHeader.append(calendarLabel('day-number', day));
      if (info.schedule) {
        dateHeader.append(calendarLabel(`day-status ${info.schedule === '休' ? 'rest' : 'work'}`, info.schedule));
        hasSchedule = true;
      }
      date.append(dateHeader, calendarLabel('lunar-day', info.lunar));
      const event = info.term ?? info.festival?.slice(0, 2);
      if (event) {
        const eventLabel = calendarLabel('day-event', event);
        if (info.term) eventLabel.classList.add('term');
        if (info.festival) eventLabel.classList.add('festival');
        date.append(eventLabel);
      }
      const dayLabel = [`${year}年${month}月${day}日`, `农历${info.lunarFull}`, info.term, info.festival,
        info.schedule === '休' ? '放假' : info.schedule === '班' ? '调休上班' : null];
      cell.setAttribute('aria-label', dayLabel.filter(Boolean).join('，'));
      if (todayInMonth && day === today.getDate()) date.setAttribute('aria-current', 'date');
      cell.append(date);
    }
  }
  const result = document.createDocumentFragment();
  result.append(table);
  if (hasSchedule) result.append(calendarLabel('calendar-legend', '休 放假　班 调休上班'));
  return result;
}

function calendarLabel(className, label) {
  const span = document.createElement('span');
  span.className = className;
  span.textContent = label;
  return span;
}

function show(index) {
  if (index === current) return;
  const page = pages[index];
  if (!page) return;
  const previous = current;
  const leaf = elements['spread-leaf'];
  cancelPageTurn();
  const outgoing = previous !== -1 && !reducedMotion.matches && leaf.animate ? leaf.cloneNode(true) : null;
  current = index;
  const following = pages[index + 1] ?? cover;
  const turn = elements['page-turn'];
  const title = elements['page-title'];

  leaf.className = `spread-leaf ${page.kind}`;
  leaf.dataset.season = page.season ?? '';
  elements.eyebrow.textContent = page.eyebrow;
  title.replaceChildren(page.title[0]);
  if (page.title.length > 1) title.append(document.createElement('br'), page.title[1]);
  elements.summary.textContent = page.story;
  elements['cover-note'].textContent = page.note ?? '';
  elements['cover-note'].hidden = !page.note;
  elements.calendar.hidden = !page.month;
  elements.calendar.replaceChildren(...(page.month ? [calendarFor(page.month)] : []));
  renderIllustration(page);
  renderSceneProps(page.props);
  nextIllustration.src = illustrationPath(following);
  turn.hidden = false;
  turn.setAttribute('aria-label', `翻到${following.label}`);
  elements['tap-hint'].hidden = Boolean(page.month);
  elements['tap-hint'].textContent = page === ending ? '轻点画面回到封面' : '轻点画面翻页';
  elements['page-label'].textContent = `${page.label} · ${index + 1} / ${pages.length}`;
  elements.progress.max = pages.length;
  elements.progress.value = index + 1;
  for (const [item, button] of [...elements['month-links'].children].entries()) {
    if (item === index) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  }

  if (previous !== -1) {
    if (document.activeElement !== turn) title.focus({ preventScroll: true });
    if (window.scrollY > 0) window.scrollTo(0, 0);
  }

  if (outgoing) {
    const direction = index > previous || (index === 0 && pages[previous] === ending) ? 1 : -1;
    animatePageTurn(outgoing, direction);
  }
  if (!reducedMotion.matches && leaf.animate) animateScene(outgoing ? 145 : 0);
}

function goTo(index) {
  const page = pages[index];
  if (!page) return;
  window.location.hash = page.hash;
  show(index);
}

function followLocation() {
  const hash = window.location.hash.slice(1);
  const index = pages.findIndex(page => page.hash === hash);
  show(Math.max(0, index));
}

for (const [index, page] of pages.entries()) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = page.label;
  button.addEventListener('click', () => {
    elements['month-index'].close();
    goTo(index);
  });
  elements['month-links'].append(button);
}

elements['page-turn'].addEventListener('click', () => {
  goTo((current + 1) % pages.length);
});
elements['open-index'].addEventListener('click', () => {
  elements['open-index'].focus();
  elements['month-index'].showModal();
  elements['month-links'].children[current].focus();
});
elements['close-index'].addEventListener('click', () => elements['month-index'].close());
window.addEventListener('hashchange', followLocation);
reducedMotion.addEventListener?.('change', event => {
  if (event.matches) cancelPageTurn();
});

document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || document.querySelector('dialog[open]')) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  goTo(current + (event.key === 'ArrowRight' ? 1 : -1));
});

// The hosted build shares its cover URL even if the reader is on a month page.
const publicURL = new URL(window.location.href);
publicURL.hash = '';
publicURL.search = '';
const local = ['localhost', '127.0.0.1', '[::1]'].includes(publicURL.hostname);
elements.share.hidden = publicURL.protocol !== 'https:' || local;
elements['share-link'].value = publicURL.href;
elements.share.addEventListener('click', async () => {
  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, url: publicURL.href });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  elements['copy-status'].textContent = '';
  elements.share.focus();
  elements['share-dialog'].showModal();
});
elements['close-share'].addEventListener('click', () => elements['share-dialog'].close());
elements['copy-link'].addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(publicURL.href);
    elements['copy-status'].textContent = '链接已复制';
  } catch {
    elements['share-link'].focus();
    elements['share-link'].select();
    elements['copy-status'].textContent = '请手动复制选中的链接';
  }
});

followLocation();
