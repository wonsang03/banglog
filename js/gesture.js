'use strict';
/* 방로그 — 휴대폰 조작: 진동 · 가까운 핀 · 비교 사진 · 창 끌기 · 안내 창 넘기기 (마우스도 같은 코드로 처리) */

// 짧은 진동. vibrate를 지원하지 않는 기기(아이폰 Safari, 컴퓨터)에서는 아무것도 하지 않는다
function buzz(pattern){ try{ if(typeof navigator.vibrate === 'function') navigator.vibrate(pattern); }catch(e){} }

// 비교 사진: 한 손가락 = 경계선(좌우로 밀기, 톡 누르기), 두 손가락 = 확대·이동, 두 번 톡 = 2배/원래 크기, 휠 = 확대.
// 확대 상태는 ui.cz에 두고 핀·비교 시점(key)이 바뀌면 원래 크기로 돌아간다.
function bindCompare(el, key){
  if(!el || el.dataset.b) return; el.dataset.b = 1;
  if(!ui.cz || ui.cz.key !== key) ui.cz = {key, s:1, tx:0, ty:0};
  const z = ui.cz, inp = el.querySelector('input'), box = () => el.getBoundingClientRect();
  const apply = () => { el.style.setProperty('--s', z.s); el.style.setProperty('--tx', z.tx + 'px'); el.style.setProperty('--ty', z.ty + 'px'); el.classList.toggle('zoomed', z.s > 1.001); };
  // 사진이 틀 밖으로 빠지지 않게 이동 범위를 자른다
  const clampT = () => { const r = box(); z.tx = Math.min(0, Math.max(r.width * (1 - z.s), z.tx)); z.ty = Math.min(0, Math.max(r.height * (1 - z.s), z.ty)); };
  const unzoom = () => { z.s = 1; z.tx = 0; z.ty = 0; apply(); };
  // 틀 안의 점 (px, py)를 제자리에 둔 채 배율 s로
  const zoomAt = (s, px, py) => { s = Math.min(4, Math.max(1, s)); const k = s / z.s; z.tx = px - (px - z.tx) * k; z.ty = py - (py - z.ty) * k; z.s = s; clampT(); apply(); };
  const setX = cx => { const r = box(), v = Math.min(100, Math.max(0, (cx - r.left) / r.width * 100)); el.style.setProperty('--x', v.toFixed(1) + '%'); if(inp) inp.value = Math.round(v); };
  apply();
  const pts = new Map(); let mode = null, start = null, pinch = null, lastTap = null;
  el.addEventListener('pointerdown', e => {
    if(e.target.closest('.cmp-reset')) return;
    pts.set(e.pointerId, {x:e.clientX, y:e.clientY});
    try{ el.setPointerCapture(e.pointerId); }catch(_){}
    if(pts.size === 1){ mode = null; start = {x:e.clientX, y:e.clientY, t:performance.now()}; }
    else if(pts.size === 2){ const [a, b] = [...pts.values()], r = box(); mode = 'pinch';
      pinch = {d:Math.hypot(a.x - b.x, a.y - b.y) || 1, s:z.s, tx:z.tx, ty:z.ty, mx:(a.x + b.x) / 2 - r.left, my:(a.y + b.y) / 2 - r.top}; }
  });
  el.addEventListener('pointermove', e => {
    if(!pts.has(e.pointerId)) return; pts.set(e.pointerId, {x:e.clientX, y:e.clientY});
    if(mode === 'pinch'){ if(pts.size < 2) return; const [a, b] = [...pts.values()], r = box();
      const s = Math.min(4, Math.max(1, pinch.s * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d));
      // 처음 두 손가락 가운데에 있던 사진 속 점이 지금 두 손가락 가운데에 머물게
      const ix = (pinch.mx - pinch.tx) / pinch.s, iy = (pinch.my - pinch.ty) / pinch.s;
      z.s = s; z.tx = (a.x + b.x) / 2 - r.left - ix * s; z.ty = (a.y + b.y) / 2 - r.top - iy * s; clampT(); apply(); return; }
    if(pts.size !== 1 || !start || mode === 'none' || mode === 'done') return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    // 가로가 먼저 8px 넘으면 경계선, 세로가 먼저면 손대지 않는다(브라우저가 화면을 스크롤). 마우스는 조금만 움직여도 경계선
    if(!mode){ if(e.pointerType === 'mouse' ? Math.hypot(dx, dy) > 3 : Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) mode = 'x'; else if(Math.abs(dy) > 8) mode = 'none'; }
    if(mode === 'x') setX(e.clientX);
  });
  const end = e => {
    if(!pts.has(e.pointerId)) return; pts.delete(e.pointerId);
    if(mode === 'pinch' || mode === 'done'){ mode = pts.size ? 'done' : null; if(!pts.size) start = null; if(z.s < 1.02) unzoom(); return; }
    if(e.type === 'pointerup' && start && !mode){
      const now = performance.now();
      if(now - start.t < 300){
        if(lastTap && now - lastTap.t < 300 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30){ const r = box(); if(z.s > 1.001) unzoom(); else zoomAt(2, e.clientX - r.left, e.clientY - r.top); lastTap = null; }
        else { setX(e.clientX); lastTap = {t:now, x:e.clientX, y:e.clientY}; }
      }
    }
    if(!pts.size){ mode = null; start = null; }
  };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  // 휠: 위로 굴리면 확대. 원래 크기에서 아래로 굴리면 가로채지 않고 화면을 스크롤한다
  el.addEventListener('wheel', e => { if(e.deltaY > 0 && z.s <= 1.001) return; e.preventDefault(); const r = box(); zoomAt(z.s * Math.exp(-e.deltaY * .0015), e.clientX - r.left, e.clientY - r.top); }, {passive:false});
  const rs = el.querySelector('.cmp-reset'); if(rs) rs.addEventListener('click', ev => { ev.stopPropagation(); unzoom(); });
}

// 도면 핀은 작아서 손가락으로 정확히 맞히기 어렵다. 누른 곳에서 maxPx 안에 있는 가장 가까운 핀을 돌려준다
function nearestPin(svg, x, y, maxPx = 30){
  let best = null, bd = maxPx;
  svg.querySelectorAll('.pin[data-pid]').forEach(p => { const r = p.querySelector('.pin-bg').getBoundingClientRect();
    const d = Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y); if(d <= bd){ bd = d; best = p; } });
  return best;
}
