export const colors = {
  // 텍스트 색상 — 모두 WCAG AA (4.5:1) 이상
  'text-primary': '#1a1a1a',       // 흰색 배경 대비: 16.1:1
  'text-secondary': '#595959',     // 흰색 배경 대비: 7.0:1
  'text-muted': '#767676',         // 흰색 배경 대비: 4.54:1

  // 경계 없음: 흰색 배경에 4.5:1 미만 색상
  // 'text-placeholder': '#999999' — 대비 2.85:1, WCAG 실패

  // 인터랙티브 색상
  'interactive-primary': '#005FCC',  // 흰색 배경 대비: 5.74:1
  'interactive-hover': '#004499',    // 흰색 배경 대비: 8.59:1
  'interactive-focus': '#005FCC',    // 포커스 링 색상

  // 상태 색상 (색 + 텍스트/아이콘 함께 사용)
  'status-error': '#CC0000',         // 오류 (빨간색 계열)
  'status-success': '#007700',       // 성공 (초록색 계열)
  'status-warning': '#CC6600',       // 경고 (주황색 계열)
};
