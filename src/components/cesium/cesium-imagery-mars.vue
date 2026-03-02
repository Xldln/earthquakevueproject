<template>
  <vc-layer-imagery
    :alpha="imageryConfig.alpha"
    :brightness="imageryConfig.brightness"
    :contrast="imageryConfig.contrast"
    :sort-order="10"
    :show="imageryConfig.mapStyle==='mars_w'"
  >
    <vc-imagery-provider-wmts
      ref="provider"
      url="https://moon.bao.ac.cn/gis3globleMarsMoon/tiles/getTiles/MarsTile/1000/jpg/{TileMatrix}/{TileRow}/{TileCol}"
      layer="World_Street_Map"
      format="image/jpeg"
      wmts-style="default"
      tile-matrix-set-i-d="default028mm"
    />
  </vc-layer-imagery>
</template>
<script>
export default {
  name: "CesiumImageryMars",
  props:{
    mapStyle:{
      type:String,
      default: 'img_w'
    },
    show:{
      type:Boolean,
      default: true
    },
  },
  data(){
    return{
      imageryConfig:{
        alpha:1,
        brightness:1,
        contrast:1
      }
    }
  }
}
</script>
<style scoped>

</style>