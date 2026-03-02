<template>
<div style="width: 300px;height: 300px" id="main3"></div>
</template>

<script>
import * as echarts from "echarts";

export default {
    name: "inner-person",
    props:{
      affectpersonnum:{
          type:Number,
          default:0
      }
    },
    data(){
        return{
            myChart:null,
            option :{
                tooltip: {
                    trigger: 'item' // 在悬停到数据点时显示 tooltip
                },
                title: {
                    text: '室内人口',
                    textStyle: {
                        color: '#eeaa00' // 修改标题字体颜色
                    }
                },
                legend: {
                    data: ['08.00', '16.00','24.00'],
                    textStyle: {
                        color: '#00ffff' // 修改图例字体颜色
                    },
                    right:0,  // 将图例居中
                    top: 0,
                },
                radar: {
                    // shape: 'circle',
                    indicator: [
                        { name: '商场', max: 6500 },
                        { name: '影院', max: 16000 },
                        { name: '医院', max: 30000 },
                        { name: '学校', max: 38000 },
                        { name: '住宅', max: 52000 },

                    ]
                },
                series: [
                    {
                        name: 'Budget vs spending',
                        type: 'radar',
                        data: [
                            {
                                value: [4200, 3000, 20000, 35000, 50000],
                                name: '08.00'
                            },
                            {
                                value: [5000, 14000, 28000, 26000, 42000],
                                name: '16.00'
                            },
                            {
                                value: [6000, 10000, 20000, 20000, 38000],
                                name: '24.00'
                            }
                        ]
                    }
                ]
            }
        }
    },
    computed:{

    },
    watch:{
        affectpersonnum(newVal){
            this.destoryEcharts()
            this.createEcharts()
        }
    },
    mounted() {
        this.createEcharts()
    },
    methods:{
        createEcharts() {
            let chartDom = document.getElementById('main3');
            this.myChart = echarts.init(chartDom);
            this.refreshEchart()
            this.myChart.setOption(this.option);
        },
        destoryEcharts() {
            if (this.myChart) {
                this.myChart.dispose();
                this.myChart = null;
            }
        },
        refreshEchart(){
            let newVal = this.affectpersonnum
            this.option.radar.indicator[0].max =newVal*0.05
            this.option.radar.indicator[1].max =newVal*0.12
            this.option.radar.indicator[2].max =newVal*0.18
            this.option.radar.indicator[3].max =newVal*0.3
            this.option.radar.indicator[4].max =newVal*0.8

            let tempdata = [newVal*0.02,newVal*0.08,newVal*0.1,newVal*0.15,newVal*0.6]
            //三个时间段人口比
            let timefix = [0.3,0.7,1]

            for (let i = 0;i<3;i++){
                this.option.series[0].data[i].value = tempdata.map(value => value * timefix[i]);
            }
        }
    }
}
</script>

<style scoped>

</style>