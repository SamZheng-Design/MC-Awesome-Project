import build from '@hono/vite-build/cloudflare-pages'
import devServer from '@hono/vite-dev-server'
import adapter from '@hono/vite-dev-server/cloudflare'
import { defineConfig } from 'vite'

// export default defineConfig({
//   plugins: [
//     build(),
//     devServer({
//       adapter,
//       entry: 'src/index.tsx'
//     })
//   ]
// })

export default defineConfig({
  // ✅ 新增：开发服务器也走 3000 端口
  server: {
    port: 3000,
    strictPort: true,
  },
  // ✅ 新增：构建时生成 source map
  build: {
    sourcemap: true,
    minify: false,        // 调试期间关闭压缩，代码可读
  },
  plugins: [
    build(),
    devServer({
      adapter,
      entry: 'src/index.tsx'
    })
  ]
})
