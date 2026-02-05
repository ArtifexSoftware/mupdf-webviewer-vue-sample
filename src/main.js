import { createApp } from 'vue'
import App from './App.vue'
import './main.css'
import { initMuPDFWebViewer } from 'mupdf-webviewer'

createApp(App).mount('#app')

initMuPDFWebViewer('#viewer', `${location.origin}/sample.pdf`)
