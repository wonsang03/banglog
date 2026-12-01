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
  // 화면 좌표 → 틀 안 좌표. 컴퓨터 화면에서는 기기 프레임에 CSS zoom이 걸려 화면 px와 요소 px가 다르다
  const local = (cx, cy) => { const r = box(), k = el.offsetWidth / (r.width || el.offsetWidth || 1); return [(cx - r.left) * k, (cy - r.top) * k]; };
  // 사진이 틀 밖으로 빠지지 않게 이동 범위를 자른다(요소 px 기준)
  const clampT = () => { z.tx = Math.min(0, Math.max(el.offsetWidth * (1 - z.s), z.tx)); z.ty = Math.min(0, Math.max(el.offsetHeight * (1 - z.s), z.ty)); };
  const unzoom = () => { z.s = 1; z.tx = 0; z.ty = 0; apply(); };
  // 틀 안의 점 (px, py)를 제자리에 둔 채 배율 s로
  const zoomAt = (s, px, py) => { s = Math.min(4, Math.max(1, s)); const k = s / z.s; z.tx = px - (px - z.tx) * k; z.ty = py - (py - z.ty) * k; z.s = s; clampT(); apply(); };
  const setX = cx => { const r = box(), v = Math.min(100, Math.max(0, (cx - r.left) / r.width * 100)); el.style.setProperty('--x', v.toFixed(1) + '%'); if(inp) inp.value = Math.round(v); };
  apply();
  const pts = new Map(); let mode = null, start = null, pinch = null, lastTap = null, quietUntil = 0;
  // 처음 한 번 뜨는 조작 안내: 사진을 만지거나 확대 버튼을 누르면 사라지고 다시 나오지 않는다
  const dismissTip = () => { const tip = el.querySelector('.cmp-tip'); if(!tip) return; tip.remove(); S.seen = S.seen || {}; S.seen.cmpTip = true; saveState(); };
  const zb = el.querySelector('.cmp-zoom');
  // 확대 버튼은 확대하면 숨는다. 키보드 초점이 사라지지 않게 "원래 크기"로 옮기고, 되돌리면 다시 확대 버튼으로
  if(zb) zb.addEventListener('click', ev => { ev.stopPropagation(); dismissTip(); zoomAt(2, el.offsetWidth / 2, el.offsetHeight / 2); const r = el.querySelector('.cmp-reset'); if(r) r.focus(); });
  el.addEventListener('pointerdown', e => {
    if(e.target.closest('.cmp-reset, .cmp-zoom')) return;
    dismissTip();
    pts.set(e.pointerId, {x:e.clientX, y:e.clientY});
    try{ el.setPointerCapture(e.pointerId); }catch(_){}
    // 밀기가 취소되면 되돌릴 수 있게 처음 경계선 자리를 기억한다
    if(pts.size === 1){ mode = null; start = {x:e.clientX, y:e.clientY, x0:el.style.getPropertyValue('--x'), v0:inp ? inp.value : null}; }
    else if(pts.size === 2){ const [a, b] = [...pts.values()], [mx, my] = local((a.x + b.x) / 2, (a.y + b.y) / 2); mode = 'pinch';
      pinch = {d:Math.hypot(a.x - b.x, a.y - b.y) || 1, s:z.s, tx:z.tx, ty:z.ty, mx, my}; }
  });
  el.addEventListener('pointermove', e => {
    if(!pts.has(e.pointerId)) return; pts.set(e.pointerId, {x:e.clientX, y:e.clientY});
    if(mode === 'pinch'){ if(pts.size < 2) return; const [a, b] = [...pts.values()], [mx, my] = local((a.x + b.x) / 2, (a.y + b.y) / 2);
      const s = Math.min(4, Math.max(1, pinch.s * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d));
      // 처음 두 손가락 가운데에 있던 사진 속 점이 지금 두 손가락 가운데에 머물게
      const ix = (pinch.mx - pinch.tx) / pinch.s, iy = (pinch.my - pinch.ty) / pinch.s;
      z.s = s; z.tx = mx - ix * s; z.ty = my - iy * s; clampT(); apply(); return; }
    if(pts.size !== 1 || !start || mode === 'none' || mode === 'done') return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    // 가로가 먼저 8px 넘으면 경계선, 세로가 먼저면 손대지 않는다(브라우저가 화면을 스크롤). 마우스는 조금만 움직여도 경계선
    if(!mode){ if(e.pointerType === 'mouse' ? Math.hypot(dx, dy) > 3 : Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) mode = 'x'; else if(Math.abs(dy) > 8) mode = 'none'; }
    if(mode === 'x') setX(e.clientX);
  });
  const end = e => {
    if(!pts.has(e.pointerId)) return; pts.delete(e.pointerId);
    // 끌기·두 손가락 직후에 따라오는 click은 톡으로 치지 않는다
    if(mode === 'pinch' || mode === 'done'){ quietUntil = performance.now() + 350; mode = pts.size ? 'done' : null; if(!pts.size) start = null; if(z.s < 1.02) unzoom(); return; }
    if(mode === 'x'){ quietUntil = performance.now() + 350;
      // 브라우저가 스크롤로 가져갔다(pointercancel)면 경계선을 처음 자리로 되돌린다
      if(e.type === 'pointercancel' && start){ el.style.setProperty('--x', start.x0); if(inp && start.v0 != null) inp.value = start.v0; } }
    if(!pts.size){ mode = null; start = null; }
  };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  // 톡과 두 번 톡은 click으로 판정한다. 빠르게 스크롤되는 화면을 멈추려고 친 톡에는 click이 오지 않아 경계선이 움직이지 않는다
  el.addEventListener('click', e => {
    if(e.target.closest('.cmp-reset, .cmp-zoom') || performance.now() < quietUntil) return;
    const now = performance.now();
    if(lastTap && now - lastTap.t < 300 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30){ if(z.s > 1.001) unzoom(); else zoomAt(2, ...local(e.clientX, e.clientY)); lastTap = null; }
    else { setX(e.clientX); lastTap = {t:now, x:e.clientX, y:e.clientY}; }
  });
  // 휠: 그냥 굴리면 화면 스크롤(사진 위에서도 막지 않는다). Ctrl/⌘+휠(터치패드 두 손가락 벌리기)은 커서 기준 확대.
  // 확대한 동안에는 휠로 사진을 옮기고, 끝에 닿으면 다시 화면이 스크롤되게 넘긴다. 마우스는 두 번 클릭으로도 확대
  el.addEventListener('wheel', e => {
    if(e.ctrlKey || e.metaKey){ e.preventDefault(); zoomAt(z.s * Math.exp(-e.deltaY * .004), ...local(e.clientX, e.clientY)); return; }
    if(z.s <= 1.001) return;
    const k = el.offsetWidth / (box().width || el.offsetWidth || 1), tx0 = z.tx, ty0 = z.ty;
    z.tx -= e.deltaX * k; z.ty -= e.deltaY * k; clampT();
    if(z.tx !== tx0 || z.ty !== ty0){ e.preventDefault(); apply(); }
  }, {passive:false});
  // 두 손가락은 확대·이동에 쓴다. touch-action:pan-y라도 두 손가락 세로 이동을 브라우저가 스크롤로 가져가지 않게 막는다(한 손가락 세로 스크롤은 그대로)
  el.addEventListener('touchmove', e => { if(e.touches && e.touches.length > 1 && e.cancelable) e.preventDefault(); }, {passive:false});
  const rs = el.querySelector('.cmp-reset'); if(rs) rs.addEventListener('click', ev => { ev.stopPropagation(); unzoom(); if(zb) zb.focus(); });
}

// 아래에서 올라오는 창: 손잡이(창 위쪽 전체 폭 40px)를 아래로 끌면 따라 내려오고, 충분히 내리거나 빠르게 내리면 닫힌다
function bindSheetDrag(panel, onClose){
  const h = panel && panel.querySelector('.handle'); if(!h || panel.dataset.b) return; panel.dataset.b = 1;
  const scrim = panel.parentElement && panel.parentElement.querySelector('.scrim'); let s = null;
  // k: 화면 px → 요소 px(컴퓨터 화면의 기기 프레임 zoom에서도 창이 마우스를 그대로 따라오게). 닫기 판정은 화면 px 기준
  h.addEventListener('pointerdown', e => { s = {y:e.clientY, t:performance.now(), id:e.pointerId, dy:0, k:panel.offsetHeight / (panel.getBoundingClientRect().height || panel.offsetHeight || 1)};
    try{ h.setPointerCapture(e.pointerId); }catch(_){} panel.style.animation = 'none'; panel.style.transition = 'none'; });
  h.addEventListener('pointermove', e => { if(!s || e.pointerId !== s.id) return; s.dy = Math.max(0, e.clientY - s.y);
    panel.style.transform = `translateY(${s.dy * s.k}px)`; if(scrim) scrim.style.opacity = String(Math.max(0, 1 - s.dy * s.k / (panel.offsetHeight || 1))); });
  const end = e => { if(!s || e.pointerId !== s.id) return; const dy = s.dy, v = dy / Math.max(1, performance.now() - s.t); s = null;
    panel.style.transition = 'transform .2s var(--ease)';
    if(dy > 100 || (v > .5 && dy > 20)){ panel.style.transform = 'translateY(100%)'; buzz(8); setTimeout(onClose, 180); }
    else { panel.style.transform = ''; if(scrim) scrim.style.opacity = ''; } };
  h.addEventListener('pointerup', end); h.addEventListener('pointercancel', end);
}

// 촬영 안내 창: 좌우로 밀면 이전·다음 핀. 끄는 동안 내용이 손가락을 따라오고, 넘길 핀이 없으면 1/3만 움직인다
let lastSwipe = 0;
// 스와이프 직후의 click은 무시한다. 넘긴 뒤 새로 그린 창의 버튼에 click이 떨어질 수 있어서 문서 전체에서 막는다
document.addEventListener('click', e => { if(performance.now() - lastSwipe < 350){ e.stopPropagation(); e.preventDefault(); } }, true);
function bindGuideSwipe(el, onSwipe, canGo = () => true){
  if(!el || el.dataset.b) return; el.dataset.b = 1;
  const body = el.querySelector('#gBody'); let s = null;
  el.addEventListener('pointerdown', e => { if(e.pointerType === 'mouse' && e.button !== 0) return;
    s = {x:e.clientX, y:e.clientY, id:e.pointerId, h:false, k:el.offsetWidth / (el.getBoundingClientRect().width || el.offsetWidth || 1)}; });
  el.addEventListener('pointermove', e => {
    if(!s || e.pointerId !== s.id) return; const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if(!s.h){
      if(Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.5){ s.h = true; try{ el.setPointerCapture(e.pointerId); }catch(_){} if(body){ body.style.animation = 'none'; body.style.transition = 'none'; } }
      else { if(Math.abs(dy) > 10) s = null; return; }
    }
    if(body) body.style.transform = `translateX(${(canGo(dx < 0 ? 1 : -1) ? dx : dx / 3) * s.k}px)`;
  });
  const end = e => { if(!s || e.pointerId !== s.id) return; const st = s; s = null; if(!st.h) return;
    const dx = e.clientX - st.x, dy = e.clientY - st.y, dir = dx < 0 ? 1 : -1; lastSwipe = performance.now();
    // 취소(pointercancel)는 좌표를 믿을 수 없어(Chrome은 0,0) 넘기지 않고 제자리로
    if(e.type === 'pointerup' && Math.abs(dx) >= 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && canGo(dir)) onSwipe(dir);
    else if(body){ body.style.transition = 'transform .25s var(--ease)'; body.style.transform = ''; } };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
}

// 도면 핀은 작아서 손가락으로 정확히 맞히기 어렵다. 누른 곳에서 maxPx 안에 있는 가장 가까운 핀을 돌려준다
function nearestPin(svg, x, y, maxPx = 30){
  let best = null, bd = maxPx;
  svg.querySelectorAll('.pin[data-pid]').forEach(p => { const r = p.querySelector('.pin-bg').getBoundingClientRect();
    const d = Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y); if(d <= bd){ bd = d; best = p; } });
  return best;
}
