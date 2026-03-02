<template>

  <!--  <div>-->
  <!--    <button @click="test">查看数据</button>-->
  <!--  </div>-->

  <vc-entity
      :position="endpositon"
      :show="showflag"
  >
    <vc-graphics-ellipse
        :semi-minor-axis="50.0"
        :semi-major-axis="50.0"
        :material="[255, 0, 0, 125]"
    />
    <vc-graphics-label
        text="待救援点"
        font="20px sans-serif"
        :pixel-offset="[0, 20]"
        fill-color="red"
    />
  </vc-entity>

  <vc-entity
      v-for="(position, index) in updatepositions" :key="index"
  >
    <vc-graphics-polyline
        :positions="position"
        :show="showflag"
        material="red"
        width="5"

    >
    </vc-graphics-polyline>
  </vc-entity>

</template>

<script>
import gcoord from "gcoord";

export default {

  props: {

    positionlist: {
      type: Array,
      default: () => [{
        "lng": 114.455128,
        "lat": 23.927171
      }]
    },

    endpositon: {
      type: Array,
      default: () => [100.246377, 25.59694]
    },

    showflag: {
      type: Boolean,
      default: false
    },
  },

  methods: {
    test() {
      console.log(this.positionlist);
      this.positionlist.forEach((position, index) => {
        console.log(`Position ${index}:`, position);
      })
    },

    GCJ02toWGS84(coord) {
      return gcoord.transform(
          coord,
          gcoord.GCJ02, //当前坐标系
          gcoord.WGS84
      );
    }
  },
  computed: {
    updatepositions() {
      const resultlist = [];
      const list = this.positionlist;
      console.log(list);

      for (let k = 0; k < list.length; k++) {

        let pathlist = []
        let steplist = list[k];
        // console.log(steplist);
        let steplen = steplist.length;

        for (let i = 0; i < steplen; i++) {

          let tmplist = steplist[i].polyline.split(";");

          for (let j = 0; j < tmplist.length; j++) {

            let tmpval = tmplist[j].split(",")
            let val = this.GCJ02toWGS84(tmpval);

            pathlist.push({lng: val[0], lat: val[1]});
          }
          // }
          resultlist.push(pathlist);
        }
      }
      console.log(resultlist);
      return resultlist;
    }
  }
}
</script>

<style scoped>

</style>