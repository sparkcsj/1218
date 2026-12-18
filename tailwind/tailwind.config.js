/** index.html을 고친 뒤에는 이 폴더에서 `npm run build:css`로 ../vendor/app.css를 다시 만드세요. */
module.exports = {
  content: ['../index.html'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Pretendard Variable"', 'Pretendard', 'system-ui', 'sans-serif'] },
      colors: {
        navy: '#1E293B', point: '#3B82F6',
        honest: '#10B981', caution: '#F59E0B', exaggerate: '#EF4444',
        paper: '#FBF7EF', manila: '#F1DFAE', manilaDark: '#D9BF7A', ink: '#3B2F22'
      }
    }
  }
};
