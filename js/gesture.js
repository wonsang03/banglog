'use strict';
/* 방로그 — 휴대폰 조작: 진동 · 가까운 핀 · 비교 사진 · 창 끌기 · 안내 창 넘기기 (마우스도 같은 코드로 처리) */

// 짧은 진동. vibrate를 지원하지 않는 기기(아이폰 Safari, 컴퓨터)에서는 아무것도 하지 않는다
function buzz(pattern){ try{ if(typeof navigator.vibrate === 'function') navigator.vibrate(pattern); }catch(e){} }

// 도면 핀은 작아서 손가락으로 정확히 맞히기 어렵다. 누른 곳에서 maxPx 안에 있는 가장 가까운 핀을 돌려준다
function nearestPin(svg, x, y, maxPx = 30){
  let best = null, bd = maxPx;
  svg.querySelectorAll('.pin[data-pid]').forEach(p => { const r = p.querySelector('.pin-bg').getBoundingClientRect();
    const d = Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y); if(d <= bd){ bd = d; best = p; } });
  return best;
}
