<template>
    <div >
    </div>

</template>

<script setup>
import { onMounted } from 'vue';

//本地部署Dify
// // 设置全局配置
// window.difyChatbotConfig = {
//     token: '9GO9gKcEvB5xTRr3',
//     baseUrl: "http://127.0.0.1",
//     systemVariables: {
//         // user_id: 'YOU CAN DEFINE USER ID HERE',
//     },
// };
//
// // 动态加载外部 JS
// const loadScript = () => {
//     const script = document.createElement('script');
//     script.src = "http://127.0.0.1/embed.min.js";
//     script.id = '9GO9gKcEvB5xTRr3';
//     script.defer = true;
//     document.body.appendChild(script);
//
// };



//Dify云平台
// 设置全局配置
window.difyChatbotConfig = {
    token: 'ffLxJOcjHzb8ESHe',
    baseUrl: "https://udify.app/",
    systemVariables: {
        // user_id: 'YOU CAN DEFINE USER ID HERE',
    },
};

// 动态加载外部 JS
const loadScript = () => {
    const script = document.createElement('script');
    script.src = "https://udify.app/embed.min.js";
    script.id = 'ffLxJOcjHzb8ESHe';
    script.defer = true;
    document.body.appendChild(script);

};

// 在组件挂载后加载
onMounted(() => {
    loadScript();
});
</script>

<style>
#dify-chatbot-bubble-button {
    background-color: #1C64F2 !important;
}

#dify-chatbot-bubble-window {
    width: 24rem !important;
    height: 40rem !important;
}
</style>