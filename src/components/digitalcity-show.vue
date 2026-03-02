<template>
  <div class="three-canvas" ref="ThreeView"></div>
</template>

<script>
import initThree from "@/assets/js/digital-city/initThree"

export default {
  data() {
    return {
      Three3D: null // 用于存储 ThreeEngine 实例
    };
  },

  mounted() {
    const dom = this.$refs.ThreeView;
    if (dom) {
      this.Three3D = initThree(dom); // 初始化 Three.js 场景
    }
  },

};
</script>

<style>
html, body, #app {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden; /* 防止滚动条出现 */
}

.three-canvas {
  width: 100%;
  height: 100%;
}
</style>