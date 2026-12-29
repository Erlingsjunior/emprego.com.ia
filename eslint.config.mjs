import next from 'eslint-config-next/core-web-vitals'

const config = [
  { ignores: ['.next/**', 'next-env.d.ts'] },
  ...next,
  { files: ['src/**/*.tsx'], rules: { 'react/forbid-dom-props': ['error', { forbid: ['style'] }], '@next/next/no-html-link-for-pages': 'off' } },
]
export default config
