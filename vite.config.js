import {defineConfig} from 'vite';
import {fileURLToPath} from 'node:url';
const root=path=>fileURLToPath(new URL(path,import.meta.url));
export default defineConfig({server:{host:'0.0.0.0',proxy:{'/api':{target:'https://br-long-flower-bgq09v2t-findback.compute.c-9.eu-central-1.aws.neon.tech',changeOrigin:true,secure:true}}},build:{rollupOptions:{input:{home:root('./index.html'),admin:root('./admin/index.html')}}}});
