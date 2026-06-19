import { Button } from './Button';

export default {
  title: 'Components/Button',
  component: Button,
  parameters: {
    a11y: {
      // 특정 axe 규칙 설정
      config: {
        rules: [
          {
            id: 'color-contrast',
            enabled: true,
          },
        ],
      },
    },
  },
};

// 기본 버튼
export const Default = {
  args: {
    children: '저장',
    type: 'button',
  },
};

// 아이콘 버튼 (aria-label 필요)
export const IconOnly = {
  args: {
    'aria-label': '삭제',
    icon: 'trash',
  },
};

// 비활성 버튼
export const Disabled = {
  args: {
    children: '제출',
    disabled: true,
  },
};

// 로딩 버튼
export const Loading = {
  args: {
    children: '처리 중',
    'aria-busy': true,
    disabled: true,
  },
};
