import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './styles/main.css'

const app = createApp(App)
app.use(createPinia())
app.mount('#app')
document.title = `sOcIalb00k`;
// import Main from './components/PostCard.vue'
// createApp(Main).mount('#maint')