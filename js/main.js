// 헤더 스크롤 효과
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('is-scrolled', window.scrollY > 20);
});

// 모바일 메뉴
const nav = document.getElementById('nav');
document.getElementById('navToggle').addEventListener('click', () => nav.classList.toggle('is-open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('is-open')));

// 터미널 타이핑 애니메이션
const lines = [
  { t: '$ blueprint build --project robot-arm', c: '' },
  { t: '> 요구사항 분석 ............ done', c: 'ok' },
  { t: '> CAD 모델링 (142 parts) ... done', c: 'ok' },
  { t: '> FEA 구조 해석 ............ safety 2.4', c: 'ok' },
  { t: '> 공차 검토 ................ 3 warnings', c: 'warn' },
  { t: '> 펌웨어 빌드 v1.4.2 ....... done', c: 'ok' },
  { t: '> 시제품 검증 .............. PASS', c: 'ok' },
  { t: '', c: '' },
  { t: '✔ Ready for production.', c: 'ok' },
];
const term = document.getElementById('terminal');
let li = 0, ci = 0;
function typeLine() {
  if (li >= lines.length) {
    term.insertAdjacentHTML('beforeend', '<span class="cursor">&nbsp;</span>');
    return;
  }
  const { t, c } = lines[li];
  if (ci === 0) {
    const span = document.createElement('span');
    if (c) span.className = c;
    span.id = 'l' + li;
    term.appendChild(span);
  }
  const span = document.getElementById('l' + li);
  if (ci < t.length) {
    span.textContent += t[ci++];
    setTimeout(typeLine, li === 0 ? 45 : 14);
  } else {
    span.textContent += '\n';
    li++; ci = 0;
    setTimeout(typeLine, 260);
  }
}
typeLine();

// 숫자 카운터
const counters = document.querySelectorAll('.counter');
const countObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, target = +el.dataset.target;
    const start = performance.now(), dur = 1400;
    const step = now => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    countObs.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(c => countObs.observe(c));

// 스크롤 등장
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-visible'); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 90 + 'ms';
  revealObs.observe(el);
});

// 프로젝트 필터
document.getElementById('filters').addEventListener('click', e => {
  const btn = e.target.closest('.filter');
  if (!btn) return;
  document.querySelectorAll('.filter').forEach(b => b.classList.toggle('is-active', b === btn));
  const f = btn.dataset.filter;
  document.querySelectorAll('.project').forEach(p => {
    p.classList.toggle('is-hidden', f !== 'all' && p.dataset.cat !== f);
  });
});

// 문의 폼 (데모: 실제 전송 없음)
const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');
form.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll('[required]').forEach(f => {
    const valid = f.value.trim() && (f.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
    f.classList.toggle('invalid', !valid);
    if (!valid) ok = false;
  });
  if (!ok) {
    msg.textContent = '필수 항목을 올바르게 입력해 주세요.';
    msg.className = 'form__msg err';
    return;
  }
  msg.textContent = '요청이 접수됐습니다. 곧 연락드릴게요!';
  msg.className = 'form__msg ok';
  form.reset();
});
