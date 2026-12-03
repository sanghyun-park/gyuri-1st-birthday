import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: 하위 경로에 배포한다면 './' 또는 '/경로/'로 바꿔 주세요.
export default defineConfig({
  plugins: [react()],
  base: './',
});
