import { createApp, reactive } from 'vue'
import VueCesium from 'vue-cesium'
import 'vue-cesium/dist/index.css'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'
import {router} from './router/index'
import axios from 'axios'
import VueAxios from 'vue-axios'
import qs from 'qs'
import DataVVue3 from '@kjgl77/datav-vue3'

axios.defaults.withCredentials=false;
const app = createApp(App)
app.config.globalProperties.$axios=axios;
app.config.globalProperties.$qs=qs;
app.config.globalProperties.$gdapi = "4bf90380cb3db3d8e955b9208f289cce";

const globalState = reactive({
    showGeoJson: false,
});

app.config.globalProperties.$globalState = globalState;
app.use(ElementPlus)
app.use(DataVVue3)
app.use(VueCesium, {
    cesiumPath: 'https://cesium.com/downloads/cesiumjs/releases/1.91/Build/Cesium/Cesium.js',
    // cesiumPath: 'https://www.files.zouran.top/Cesium/Cesium.js',
    accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI5MWVhZmFlYS1mYWU2LTQ2ZDQtOTk5ZS03ZGE3MjQyM2FlODYiLCJpZCI6NjE3MjEsImlhdCI6MTYyNjMxMzk3NX0.bdlFAJG5w5iqwdFiFxPfW_h4H5nElCoyqIY0WjUcBvU'
})

app.use(VueAxios,axios).use(router).mount('#app')
app.config.devtools=true
