<template>
<div style="width: 350px;height: 300px" id="main1"></div>
</template>

<script>
import * as echarts from "echarts";

export default {
    name: "needed-goods",
    props:{
      datasource:{
          type:Array,
          required:true
      }
    },
    data(){
        return{
            myChart:null,
            option:{
                tooltip: {
                    trigger: 'item', // 设置为 'item'，在鼠标悬停时触发
                    formatter: '{b}: {c}', // {b} 是类别，{c} 是具体值
                    axisPointer: {
                        type: 'shadow'
                    }
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    containLabel: true
                },
                xAxis: [
                    {
                        type: 'category',
                        data: ['清洁饮水', '大米/面', '食用油', '蔬菜', '肉蛋类', '衣服', '鞋子','被子','帐篷','移动厕所'],
                        axisTick: {
                            alignWithLabel: true
                        },
                        axisLabel: {
                            interval: 0,  // 设置为 0 表示显示所有标签
                            rotate: 30, // 如果标签之间重叠，设置旋转角度
                        }
                    }
                ],
                yAxis: [
                    {
                        type: 'value'
                    }
                ],
                series: [
                    {
                        name: 'Direct',
                        type: 'bar',
                        barWidth: '60%',
                        data: [10, 52, 200, 334, 390, 330, 220,200,402,500],

                    }
                ]
            }
        }
    },
    mounted() {
      this.createEcharts()
    },
    watch:{
        datasource(newVal){
            this.destoryEcharts()
            this.createEcharts()
        }
    },
    methods:{
        createEcharts() {
            let chartDom = document.getElementById('main1');
            this.myChart = echarts.init(chartDom);
            this.option.series[0].data = this.datasource
            this.myChart.setOption(this.option);
        },
        destoryEcharts() {
            if (this.myChart) {
                this.myChart.dispose();
                this.myChart = null;
            }
        },
    }
}
</script>

<style scoped>

</style>