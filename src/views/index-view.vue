<template>
    <div style="height: 100vh; position: relative;">

        <div v-if="false">
            <VoiceDetect/>
        </div>
        <div class="aiassistant" >
            <AiAssistantEarthquake />
        </div>
        <div class="headbox">
            <module-head></module-head>
        </div>
        <div class="blob">
        </div>
        <div class="text">
            <button class="button" @click="$router.push('/')">
                开始探索吧！
                <svg fill="currentColor" viewBox="0 0 24 24" class="icon">
                    <path
                        clip-rule="evenodd"
                        d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm4.28 10.28a.75.75 0 000-1.06l-3-3a.75.75 0 10-1.06 1.06l1.72 1.72H8.25a.75.75 0 000 1.5h5.69l-1.72 1.72a.75.75 0 101.06 1.06l3-3z"
                        fill-rule="evenodd"
                    ></path>
                </svg>
            </button>
        </div>
        <div class="moduleleaf">
            <module-one></module-one>
        </div>
        <div class="connect">
            <div class="card wallet" @click="dialogVisible = true">
                <div class="overlay"></div>
                <div class="circle">
                    <svg xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="23 29 78 60" height="60px" width="78px">
                        <defs></defs>
                        <g transform="translate(23.000000, 29.500000)" fill-rule="evenodd" fill="none" stroke-width="1" stroke="none" id="icon">
                            <rect rx="4.70247832" height="21.8788565" width="9.40495664" y="26.0333433" x="67.8357511" fill="#AC8BE9" id="Rectangle-3"></rect>
                            <rect rx="4.70247832" height="10.962961" width="9.40495664" y="38.776399" x="67.8357511" fill="#6A5297" id="Rectangle-3"></rect>
                            <polygon points="57.3086772 0 67.1649301 26.3776902 14.4413177 45.0699507 4.58506484 18.6922605" fill="#6A5297" id="Rectangle-2">
                            </polygon>
                            <path fill="#8B6FC0" id="Rectangle" d="M0,19.6104296 C0,16.2921718 2.68622235,13.6021923 5.99495032,13.6021923 L67.6438591,13.6021923 C70.9547788,13.6021923 73.6388095,16.2865506 73.6388095,19.6104296 L73.6388095,52.6639057 C73.6388095,55.9821635 70.9525871,58.672143 67.6438591,58.672143 L5.99495032,58.672143 C2.68403068,58.672143 0,55.9877847 0,52.6639057 L0,19.6104296 Z"></path>
                            <path fill="#F6F1FF" id="Fill-12" d="M47.5173769,27.0835169 C45.0052827,24.5377699 40.9347162,24.5377699 38.422622,27.0835169 L36.9065677,28.6198808 L35.3905134,27.0835169 C32.8799903,24.5377699 28.8078527,24.5377699 26.2957585,27.0835169 C23.7852354,29.6292639 23.7852354,33.7559532 26.2957585,36.3001081 L36.9065677,47.0530632 L47.5173769,36.3001081 C50.029471,33.7559532 50.029471,29.6292639 47.5173769,27.0835169"></path>
                            <rect height="12.863158" width="15.6082259" y="26.1162588" x="58.0305835" fill="#AC8BE9" id="Rectangle-4"></rect>
                            <ellipse ry="2.23319575" rx="2.20116007" cy="33.0919007" cx="65.8346965" fill="#FFFFFF" id="Oval">
                            </ellipse>
                        </g>
                    </svg>
                </div>
                <p>联系我们！</p>
            </div>
        </div>
        <div class="imagebox">
            <el-carousel :interval="4000" type="card" style="height: 100%">
                <el-carousel-item v-for="item in 8" :key="item" style="height: 100%; margin: 0;padding: 0; display: flex; justify-content: center; align-items: center;">
                    <el-image
                        :src="`${baseUrl}image${item}.png`"
                        fit="contain"
                        style="width: 100%; height: 100%;"
                    />
                </el-carousel-item>
            </el-carousel>
        </div>

        <el-dialog
            title="联系方式"
            v-model="dialogVisible"
            width="30%"
            >
            <div class="spanlist">
                <span style="color: white">邮箱：</span>
                <span style="color: black">yubinux@yeah.net</span>
            </div>
            <div class="spanlist">
                <span style="color: white">电话：</span>
                <span style="color: black">19634756172</span>
            </div>
            <div class="spanlist">
                <span style="color: white">院校：</span>
                <span style="color: black">上海海洋大学</span>
            </div>
            <div class="spanlist">
                <span style="color: white">部门：</span>
                <span style="color: black">信息学院</span>
            </div>

        </el-dialog>
        <div  style="width: 100%; height: 100%; overflow: hidden; position: relative;">
            <!-- Web Component 的引入 -->
            <spline-viewer
                hint
                loading-anim-type="none"
                url="https://prod.spline.design/MeYSG3JmHz-b1x6q/scene.splinecode"
                style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"
            ></spline-viewer>
            <div
                class="floating-text"
                style="position: absolute; top: 10%; left: 15%; height: 40px; width: 650px; z-index: 100; color: #F5F5F5;
                font-weight: bolder;
                text-shadow: 0px 0px 5px rgba(255, 255, 255, 0.7), 0px 0px 10px rgba(255, 255, 255, 0.6), 0px 0px 15px rgba(255, 255, 255, 0.1);
                font-size: 2.3em;
                "
            >
                <span>
                    基于深度学习与无人机航空遥感的地震应急救援决策系统
                </span>

            </div>
            <div>
                <el-image :src="titleUrl"
                          style="position: absolute; left: 6%;top:11%;height: 80px;width: 80px"
                >
                </el-image>
            </div>
            <div
                class="hiddenlogo"
                style="position: absolute; bottom: 2%; right: 0; height: 40px; width: 200px; z-index: 100; background-color: black;"
            ></div>
        </div>
        <footer style="position: absolute; bottom: 0%;width: 100%;left: 30%">
            <div style="color: white;
            font-weight: bolder;"
            >
                <p>版权所有：中国地震应急搜救中心</p>
                <p>项目支持：国家自然科学基金项目“基于无人机遥感和移动定位数据潮汐特征的地震人员精细化评估伤亡方法研究”</p>
                <p>项目编号：42061073</p>
            </div>
        </footer>
    </div>

</template>

<script>
import ModuleOne from "@/components/module/module-one.vue";
import ModuleHead from "@/components/module/module-head.vue";
import AiAssistantEarthquake from "@/components/aiassistant/ai-assistant-earthquake.vue";
import {baseURLs} from "@/axios/http-config";
import VoiceDetect from "@/components/aiassistant/voice-detect.vue";
export default {
    name: 'index-view',
    components: {VoiceDetect, ModuleHead, ModuleOne,AiAssistantEarthquake},
    data(){
        return{
            dialogVisible:false,
            baseUrl:baseURLs.fileApi+"/index/",
            titleUrl:baseURLs.fileApi+"/logo.png"
        }
    },
    mounted() {
        // 动态加载 CDN 脚本
        const script = document.createElement('script');
        script.type = 'module';
        script.src = 'https://unpkg.com/@splinetool/viewer@1.9.65/build/spline-viewer.js'; //  CDN
        document.head.appendChild(script); // 将脚本加入到文档中
    }
};
</script>

<style scoped>
/* 可根据需要自定义样式 */
* {
    margin: 0;
    padding: 0;
}

.floating-text {
    animation: floatAnimation 2s ease-in-out infinite;
}

@keyframes floatAnimation {
    0% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-10px); /* 上浮10px */
    }
    100% {
        transform: translateY(0);
    }
}

.blob {
    position: absolute;
    z-index: 1;
    top: 8%;
    right: 0%;
    width: 150px;
    height: 150px;
    border-radius: 50%;
    background-color: #FFB84D;
    transition: background-color 1s ease;
    opacity: 1;
    filter: blur(12px);
    animation: blob-bounce 5s infinite ease;
    display: flex; /* 使用 flexbox 排列文本 */
    justify-content: center; /* 垂直居中文本 */
    align-items: center; /* 水平居中文本 */
}

.blob:hover {
    background-color: #fffde4;
}

.spanlist{
    margin: 5%;
    padding: 2%;
    font-size: 1.3em;
    font-weight: bolder;
}

@keyframes blob-bounce {
    0% {
        transform: translate(-50%, -50%) translate3d(0, 0, 0);
    }

    25% {
        transform: translate(-50%, -50%) translate3d(100%, 0, 0);
    }

    50% {
        transform: translate(-50%, -50%) translate3d(100%, 100%, 0);
    }
}
.text{
    position: absolute;
    color: white;
    font-size: 16px;
    font-weight: bold;
    z-index: 2;
    bottom: 10%;
    left: 46%;
}
.moduleleaf{
    position: absolute;
    z-index: 2;
    width: 10%;
    height: 20%;
    top: 22%;
    right: 33%;

}
.connect{
    position: absolute;
    z-index: 2;
    bottom: 4%;
    left: 4%;
}

.button {
    position: relative;
    transition: all 0.3s ease-in-out;
    box-shadow: 0px 12px 24px rgba(0, 0, 0, 0.2); /* 增大阴影效果 */
    padding-block: 0.75rem;  /* 增大垂直内边距 */
    padding-inline: 1.5rem;  /* 增大水平内边距 */
    background-color: rgb(0 107 179);
    border-radius: 9999px;  /* 继续保持圆形 */
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #ffff;
    gap: 12px;  /* 增大间距 */
    font-weight: bold;
    border: 3px solid #ffffff4d;
    outline: none;
    overflow: hidden;
    font-size: 18px;  /* 增大字体 */
}

.icon {
    width: 30px;  /* 增大图标大小 */
    height: 30px;  /* 增大图标大小 */
    transition: all 0.3s ease-in-out;
}

.button:hover {
    transform: scale(1.1);  /* 增大缩放比例 */
    border-color: #fff9;
}

.button:hover .icon {
    transform: translate(6px);  /* 增大图标的移动范围 */
}

.button:hover::before {
    animation: shine 1.5s ease-out infinite;
}

.button::before {
    content: "";
    position: absolute;
    width: 120px;  /* 增大光效宽度 */
    height: 100%;
    background-image: linear-gradient(
        120deg,
        rgba(255, 255, 255, 0) 30%,
        rgba(255, 255, 255, 0.8),
        rgba(255, 255, 255, 0) 70%
    );
    top: 0;
    left: -120px;  /* 配合增加的宽度 */
    opacity: 0.6;
}

@keyframes shine {
    0% {
        left: -120px;
    }

    60% {
        left: 100%;
    }

    to {
        left: 100%;
    }
}
.wallet {
    --bg-color: #ceb2fc;
    --bg-color-light: #f0e7ff;
    --text-color-hover: #fff;
    --box-shadow-color: rgba(206, 178, 252, 0.48);
}

.card {
    width: 165px; /* 原来是 220px，缩小 25% */
    height: 240.75px; /* 原来是 321px，缩小 25% */
    background: #fff;
    border-top-right-radius: 10px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    position: relative;
    box-shadow: 0 10.5px 19.5px rgba(0, 0, 0, 0.04); /* 缩小阴影 */
    transition: all 0.3s ease-out;
    text-decoration: none;
}

.card:hover {
    transform: translateY(-3.75px) scale(1.00375) translateZ(0); /* 适当缩小 hover 动画 */
    box-shadow: 0 18px 27px rgba(0, 0, 0, 0.11),
    0 18px 34.5px var(--box-shadow-color);
}

.card:hover .overlay {
    transform: scale(3) translateZ(0); /* 缩小 hover 时的缩放 */
}

.card:hover .circle {
    border-color: var(--bg-color-light);
    background: var(--bg-color);
}

.card:hover .circle:after {
    background: var(--bg-color-light);
}

.card:hover p {
    color: var(--text-color-hover);
}

.card p {
    font-size: 12.75px; /* 原来是 17px，缩小 25% */
    color: #4c5656;
    margin-top: 22.5px; /* 原来是 30px，缩小 25% */
    z-index: 1000;
    transition: color 0.3s ease-out;
}

.circle {
    width: 98.25px; /* 原来是 131px，缩小 25% */
    height: 98.25px; /* 原来是 131px，缩小 25% */
    border-radius: 50%;
    background: #fff;
    border: 1.5px solid var(--bg-color); /* 原来是 2px，缩小 25% */
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    z-index: 1;
    transition: all 0.3s ease-out;
}

.circle:after {
    content: "";
    width: 88.5px; /* 原来是 118px，缩小 25% */
    height: 88.5px; /* 原来是 118px，缩小 25% */
    display: block;
    position: absolute;
    background: var(--bg-color);
    border-radius: 50%;
    top: 5.25px; /* 原来是 7px，缩小 25% */
    left: 5.25px; /* 原来是 7px，缩小 25% */
    transition: opacity 0.3s ease-out;
}

.circle svg {
    z-index: 10000;
    transform: translateZ(0);
}

.overlay {
    width: 88.5px; /* 原来是 118px，缩小 25% */
    position: absolute;
    height: 88.5px; /* 原来是 118px，缩小 25% */
    border-radius: 50%;
    background: var(--bg-color);
    top: 52.5px; /* 原来是 70px，缩小 25% */
    left: 37.5px; /* 原来是 50px，缩小 25% */
    z-index: 0;
    transition: transform 0.3s ease-out;
}

.imagebox {
    position: absolute;
    width: 40%;
    height: 40%;
    background-color: rgba(255, 255, 255, 0.5);
    top: 27%;
    left: 15%;
    z-index: 2;
    border-radius: 7px;
    box-shadow: 0 6px 15px rgba(255, 255, 255, 1);
}

.like{
    position: absolute;
    width: 7%;
    height: 5%;
    bottom: 2%;
    right: 2%;
    z-index: 105;

}
.like-wrapper {
    --gap: 0.5em;
    --radius: 0.35em;
    display: flex;
    align-items: center;
    text-align: center;
    justify-content: center;
    --dot-bg: #212121;
    --dot-color: #313131;
    --dot-size: 1px;
    --dot-space: 22px;
    background: linear-gradient(
        90deg,
        var(--dot-bg) calc(var(--dot-space) - var(--dot-size)),
        transparent 1%
    )
    center / var(--dot-space) var(--dot-space),
    linear-gradient(
        var(--dot-bg) calc(var(--dot-space) - var(--dot-size)),
        transparent 1%
    )
    center / var(--dot-space) var(--dot-space),
    var(--dot-color);
    border: 0.1em solid #313131;
    padding: 0.5em;
    border-radius: var(--radius);
    box-shadow: 0 0 1em 0.5em rgba(0, 0, 0, 0.1);
    cursor: pointer;
}

.check[type="checkbox"] {
    display: none;
}

.container {
    display: flex;
    align-items: center;
    cursor: pointer;
    margin-top: -0.25em;
    margin-bottom: -0.25em;
}

.icon {
    width: 1.5em;
    height: 1.5em;
    margin-left: 0.5em;
    fill: white;
    transition: opacity 0.3s ease-in-out;
}

.icon.active {
    display: none;
    fill: #f52121;
}

.check[type="checkbox"]:checked + .container .icon.active {
    display: inline-block;
    animation: wiggle 0.5s ease-in-out;
}

.check[type="checkbox"]:checked + .container .icon.inactive {
    display: none;
}

.like-text {
    margin-left: 0.5em;
    padding: 0.5em;
    color: white;
    font-family: Arial, sans-serif;
    font-weight: bolder;
}

@keyframes wiggle {
    0%,
    100% {
        transform: rotate(0deg);
    }
    25% {
        transform: rotate(-10deg);
    }
    50% {
        transform: rotate(10deg);
    }
    75% {
        transform: rotate(-10deg);
    }
}

.headbox{
    position: absolute;
    width: 100%;
    height: 7%;
    top: 0;
    left: 0;
    z-index: 100;
}


</style>
