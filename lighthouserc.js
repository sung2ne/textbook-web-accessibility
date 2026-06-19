module.exports = {
  ci: {
    collect: {
      url: [
        'http://localhost:3000/',
        'http://localhost:3000/login',
        'http://localhost:3000/products',
      ],
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        'categories:accessibility': ['error', { minScore: 0.9 }],
        'categories:best-practices': ['warn', { minScore: 0.85 }],
        // 구체적인 감사 항목 설정
        'image-alt': 'error',
        'label': 'error',
        'color-contrast': 'error',
      },
    },
    upload: {
      target: 'temporary-public-storage',  // 결과를 공개 URL로 저장
    },
  },
};
