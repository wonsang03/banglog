'use strict';
/* 방로그 — 휴대폰 조작: 진동 · 가까운 핀 · 비교 사진 · 창 끌기 · 안내 창 넘기기 (마우스도 같은 코드로 처리) */

// 짧은 진동. vibrate를 지원하지 않는 기기(아이폰 Safari, 컴퓨터)에서는 아무것도 하지 않는다
function buzz(pattern){ try{ if(typeof navigator.vibrate === 'function') navigator.vibrate(pattern); }catch(e){} }
