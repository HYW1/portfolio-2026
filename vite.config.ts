import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
// Import process explicitly to ensure Node.js types (including cwd) are available in this context
import process from 'node:process'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // 加载 .env 文件
  // Fix: Use process.cwd() with the imported process module to resolve the TypeScript error
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    plugins: [react()],
    base: './', 
    define: {
      'process.env': env
    },
    server: {
      proxy: {
        // 配置本地代理，解决 CORS 问题
        '/notion-api': {
          target: 'https://api.notion.com/v1',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/notion-api/, ''),
        }
      }
    },
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
    }
  }
})
