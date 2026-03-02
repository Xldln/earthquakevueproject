<template>
    <div style="display: flex">
        <div v-if="false">
            <VoiceDetect/>
        </div>
        <div class="aiassistant">
            <AiAssistantEarthquake />
        </div>
    <cesium  ref="cesium" @earthquekeselectInfo="getselectearthqueakeInfo"
                          @openModule="this.showDementity = true"
    ></cesium>
        <div v-if="showDementity">

    <div class="header">

        <div style="position: absolute;width: 100px;left: 0;top: 0;z-index: 10;">
            <dv-button :bg="false" fontColor="#ffffff" @click="showleftBody=!showleftBody">左侧</dv-button>
        </div>
        <div style="position: absolute;width: 100px;right: 0;top: 0;z-index: 10;color: white">
            <dv-button :bg="false" fontColor="#ffffff" @click="showrightBody = !showrightBody">右侧</dv-button>
        </div>
        <div small-bg style="position: absolute;left: 15%">
            <dv-decoration3 style="width:250px;height:30px;"/>
        </div>
        <div small-bg style="position: absolute;left: 6%">
            <dv-decoration3 style="width:250px;height:30px;"/>
        </div>
        <div small-bg style="position: absolute;right: 6%">
            <dv-decoration3 style="width:250px;height:30px;"/>
        </div>
        <div small-bg style="position: absolute;right: 15%">
            <dv-decoration3 style="width:250px;height:30px;"/>
        </div>
    <div class="bg_header">
    <div class="header_nav fl t_title">
        <dv-decoration-11 style="width:400px;height:80px;" :color="['#1122ff', '#1122ff']">
            <div  font-600 bg="~ dark/0" >
                中国地震应急搜救中心
            </div>
        </dv-decoration-11>
        <el-button circle icon="el-icon-arrow-down" style="background-color: palegoldenrod; margin-left: 2%"
                   @click="backMain"
        ></el-button>

    </div>
    </div>
    </div>
    <div class="left-body" v-if="showleftBody">
        <button class="cta" @click="showNowmoduledata">
            <span class="span">NEXT</span>
            <span class="second">
      <svg
          width="50px"
          height="20px"
          viewBox="0 0 66 43"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
      >
        <g
            id="arrow"
            stroke="none"
            stroke-width="1"
            fill="none"
            fill-rule="evenodd"
        >
          <path
              class="one"
              d="M40.1543933,3.89485454 L43.9763149,0.139296592 C44.1708311,-0.0518420739 44.4826329,-0.0518571125 44.6771675,0.139262789 L65.6916134,20.7848311 C66.0855801,21.1718824 66.0911863,21.8050225 65.704135,22.1989893 C65.7000188,22.2031791 65.6958657,22.2073326 65.6916762,22.2114492 L44.677098,42.8607841 C44.4825957,43.0519059 44.1708242,43.0519358 43.9762853,42.8608513 L40.1545186,39.1069479 C39.9575152,38.9134427 39.9546793,38.5968729 40.1481845,38.3998695 C40.1502893,38.3977268 40.1524132,38.395603 40.1545562,38.3934985 L56.9937789,21.8567812 C57.1908028,21.6632968 57.193672,21.3467273 57.0001876,21.1497035 C56.9980647,21.1475418 56.9959223,21.1453995 56.9937605,21.1432767 L40.1545208,4.60825197 C39.9574869,4.41477773 39.9546013,4.09820839 40.1480756,3.90117456 C40.1501626,3.89904911 40.1522686,3.89694235 40.1543933,3.89485454 Z"
              fill="#FFFFFF"
          ></path>
          <path
              class="two"
              d="M20.1543933,3.89485454 L23.9763149,0.139296592 C24.1708311,-0.0518420739 24.4826329,-0.0518571125 24.6771675,0.139262789 L45.6916134,20.7848311 C46.0855801,21.1718824 46.0911863,21.8050225 45.704135,22.1989893 C45.7000188,22.2031791 45.6958657,22.2073326 45.6916762,22.2114492 L24.677098,42.8607841 C24.4825957,43.0519059 24.1708242,43.0519358 23.9762853,42.8608513 L20.1545186,39.1069479 C19.9575152,38.9134427 19.9546793,38.5968729 20.1481845,38.3998695 C20.1502893,38.3977268 20.1524132,38.395603 20.1545562,38.3934985 L36.9937789,21.8567812 C37.1908028,21.6632968 37.193672,21.3467273 37.0001876,21.1497035 C36.9980647,21.1475418 36.9959223,21.1453995 36.9937605,21.1432767 L20.1545208,4.60825197 C19.9574869,4.41477773 19.9546013,4.09820839 20.1480756,3.90117456 C20.1501626,3.89904911 20.1522686,3.89694235 20.1543933,3.89485454 Z"
              fill="#FFFFFF"
          ></path>
          <path
              class="three"
              d="M0.154393339,3.89485454 L3.97631488,0.139296592 C4.17083111,-0.0518420739 4.48263286,-0.0518571125 4.67716753,0.139262789 L25.6916134,20.7848311 C26.0855801,21.1718824 26.0911863,21.8050225 25.704135,22.1989893 C25.7000188,22.2031791 25.6958657,22.2073326 25.6916762,22.2114492 L4.67709797,42.8607841 C4.48259567,43.0519059 4.17082418,43.0519358 3.97628526,42.8608513 L0.154518591,39.1069479 C-0.0424848215,38.9134427 -0.0453206733,38.5968729 0.148184538,38.3998695 C0.150289256,38.3977268 0.152413239,38.395603 0.154556228,38.3934985 L16.9937789,21.8567812 C17.1908028,21.6632968 17.193672,21.3467273 17.0001876,21.1497035 C16.9980647,21.1475418 16.9959223,21.1453995 16.9937605,21.1432767 L0.15452076,4.60825197 C-0.0425130651,4.41477773 -0.0453986756,4.09820839 0.148075568,3.90117456 C0.150162624,3.89904911 0.152268631,3.89694235 0.154393339,3.89485454 Z"
              fill="#FFFFFF"
          ></path>
        </g>
      </svg>
    </span>
        </button>
        <dv-border-box1 class="left-top public-bg" >
                <div class="public-title">
                    <el-select v-model="selectyear" size="mini" style="width: 80px" >
                        <el-option
                            v-for="item in yearoption"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value">
                        </el-option>
                    </el-select>
                    年地震
                </div>
                <div class="top-body">
                    <div class="top-left">
                        <div class="top-left-title">
                            <h6>地震次数</h6>
                            <span><b>{{statisticForm.numearthquake}}</b>次</span>
                        </div>
                    </div>
                    <div class="top-right">
                        <div class="top-left-titleright">
                            <h6>最高震级</h6>
                            <span>{{statisticForm.maxmani}}</span>
                            <h6>最低震级</h6>
                            <span>{{statisticForm.minmani}}</span>
                            <h6>全年平均震级</h6>
                            <span>{{statisticForm.avgmani}}</span>
                        </div>
                    </div>
                </div>
        </dv-border-box1>
        <dv-border-box8 :reverse="true" class="left-con public-bg">
                <div class="public-title"><span>震区情况:</span><el-button round size="small"
                                                                           style="margin-left: 60%;background-color: papayawhip;color: black"
                                                                           @click="showmodule = !showmodule"
                >切换</el-button>
                    <div>
                        <div v-if="showmodule">
                            <innerPersontwo :affectpersonnum="affectpersonnum"></innerPersontwo>
                        </div>
<!--                        <innerPerson v-if="showmodule" :affectpersonnum="affectpersonnum"></innerPerson>-->
                        <div v-else style="width: 260px;height: 260px">
                            <el-image :src="intentityimgurl" fit="contain"></el-image>
                            <el-button circle icon="el-icon-zoom-in"
                                       style="position: absolute;background-color: papayawhip;right: 0;bottom: -250px"
                                       @click="previewimgfun"
                            ></el-button>
                        </div>
                    </div>
                </div>
                <div class="title-nav" id="leida"></div>
        </dv-border-box8>
        <dv-border-box8 :dur="5" class="left-bottom public-bg">
                <div class="public-title"><span>震发经济损失:</span>
                    <div style="width: 300px;height: 200px;position: absolute;bottom: -180px">
                        <economicLossnew :economiclossnum="economicLossnum" ref="economicloss" ></economicLossnew>
                    </div>
                </div>
                <div class="title-nav" id="wuran"></div>
        </dv-border-box8>

    </div>
    <div class="right-body" v-if="showrightBody">
        <dv-border-box3 class="right-top public-bg">
                <div class="public-title">
                    <span>近期地震情况</span>
                    <el-select v-model="selectprovince" style="width:120px;margin-left: 10%" size="small">
                        <el-option
                            v-for="item in provinceoption"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value">
                        </el-option>
                    </el-select>
                </div>
                <div class="title-nav">
                    <rankEarthquake :province="selectprovince"></rankEarthquake>
                </div>
        </dv-border-box3>
        <dv-border-box4 :reverse="true" class="right-con public-bg">
                <div class="public-title">
                    <span>当前所选地震详细信息</span>
                    <el-button style="margin-left: 5%" size="small" circle type="primary" @click="this.$refs.cesium.cameraTo(selectearthquakeInfo.longitude,selectearthquakeInfo.latitude,100000);" >前往</el-button>
                    <div>
                        <span>地震编号：</span><span>{{selectearthquakeInfo.earthquakeId }}</span>
                        <br><span>地震名称：</span><span>{{selectearthquakeInfo.earthquakeName}}</span>
                        <span style="margin-left: 2%">时间：</span> <span>{{selectearthquakeInfo.earthquakeTime}}</span>
                        <br><span>震级：</span><span style="color: #EB6841">{{selectearthquakeInfo.magnitude}}</span>
                        <span style="margin-left: 10%">烈度：</span><span style="color: red">{{selectearthquakeInfo.highIntensity}}</span>
                        <br><span>震中经度：</span><span style="color: gold">{{selectearthquakeInfo.longitude}}</span><span  style="margin-left: 10%">震中纬度：</span><span  style="color: gold">{{selectearthquakeInfo.latitude}}</span>
                        <br><span>震发深度：</span><span>{{selectearthquakeInfo.depth}}m</span>
                    </div>
                </div>
                <div class="title-nav" id="huaxing"></div>
        </dv-border-box4>
        <dv-border-box8 :reverse="true" :dur="2" class="right-bottom public-bg">
            <div class="public-title">
                <span>震区物资需求量：</span>
                <div>
                    <needGoodstwo :datasource="datasource"></needGoodstwo>
                </div>
<!--                <div style="position: absolute;right: 15%;bottom: -150px;width: 300px;height: 200px">-->
<!--                    <neededGoods :datasource="datasource"></neededGoods>-->
<!--                </div>-->
            </div>
            <div class="title-nav" id="zhexian"></div>

        </dv-border-box8>
        <div small-bg style="position: absolute;bottom: -8%;right: 94%">
            <dv-decoration5 :dur="2" style="width:900px;height:40px;" />
        </div>
    </div>

        </div>

    </div>
    <footer style="position: absolute; bottom: 0%;width: 100%;left: 30%;z-index: 100">
        <div style="color: white;
            font-weight: bolder; font-size: 0.5em"
        >
            <p>版权所有：中国地震应急搜救中心</p>
            <p>项目支持：国家自然科学基金项目“基于无人机遥感和移动定位数据潮汐特征的地震人员精细化评估伤亡方法研究”</p>
            <p>项目编号：42061073</p>
        </div>
    </footer>
</template>

<script>

import { pcaTextArr, } from 'element-china-area-data'
import {
    getEarthquakeInfoByyear,
    getEarthquakeInfoByCondition,
    computedR,
    getPoputationScope
} from "@/axios/api/others-api";
import cesium from "@/views/cesium.vue";
import {dateFtt} from "@/assets/js/utils";
import neededGoods from "@/components/echartsgraph/needed-goods.vue";
import economicLossnew from "@/components/echartsgraph/economic-lossnew.vue";
import innerPerson from "@/components/echartsgraph/inner-person.vue";
import needGoodstwo from "@/components/echartsgraph/need-goodstwo.vue";
import innerPersontwo from "@/components/echartsgraph/inner-persontwo.vue";
import rankEarthquake from "@/components/echartsgraph/rank-earthquake.vue"
import {baseURLs} from "@/axios/http-config";
import AiAssistantEarthquake from "@/components/aiassistant/ai-assistant-earthquake.vue";
import VoiceDetect from "@/components/aiassistant/voice-detect.vue";
export default {
    name: "mainView",
    components:{
        VoiceDetect,
        AiAssistantEarthquake,
        cesium,
        // neededGoods,
        needGoodstwo,
        economicLossnew,
        // innerPerson,
        innerPersontwo,
        rankEarthquake
    },
    data(){
        return{
            intentityimgurl:baseURLs.fileApi+"/eclipse_imagetemp.png",
            showNowmoduledata:false,
            showmodule:true,
            showDementity:false,
            options:pcaTextArr,
            timer:null,
            showleftBody:true,
            showrightBody:true,
            selectedOptions: [],
            earthquakeList:[],
            selectearthquakeInfo:{},
            yearoption: [{value: 2024, label: '2024'}, {value: 2023, label: '2023'}, {value: 2022, label: '2022'}, {
                value: 2021, label: '2021'}, {value: 2020, label: '2020'}, {value: 2019, label: '2019'}, {value: 2018, label: '2018'},
                {value: 2017, label: '2017'}, {value: 2016, label: '2016'},{value: 2015, label: '2015'},{value: 2014, label: '2014'},
                {value: 2013, label: '2013'},{value: 2012, label: '2012'},{value: 2011, label: '2011'},{value: 2010, label: '2010'},
            ],
            selectyear:2023,
            statisticForm:{
                numearthquake:null,
                maxmani:null,
                minmani:null,
                avgmani:null
            },
            selectprovince:"全国",
            provinceoption: [{value: '全国', label: '全国'}, { value: '北京', label: '北京' }, { value: '天津', label: '天津' }, { value: '河北', label: '河北' }, { value: '山西', label: '山西' }, { value: '内蒙古', label: '内蒙古' }, { value: '辽宁', label: '辽宁' }, { value: '吉林', label: '吉林' }, { value: '黑龙江', label: '黑龙江' },
                { value: '上海', label: '上海' }, { value: '江苏', label: '江苏' }, { value: '浙江', label: '浙江' }, { value: '安徽', label: '安徽' }, { value: '福建', label: '福建' }, { value: '江西', label: '江西' }, { value: '山东', label: '山东' },
                { value: '河南', label: '河南' }, { value: '湖北', label: '湖北' }, { value: '湖南', label: '湖南' }, { value: '广东', label: '广东' }, { value: '广西', label: '广西' },
                { value: '海南', label: '海南' }, { value: '重庆', label: '重庆' }, { value: '四川', label: '四川' }, { value: '贵州', label: '贵州' }, { value: '云南', label: '云南' }, { value: '西藏', label: '西藏' },
                { value: '陕西', label: '陕西' }, { value: '甘肃', label: '甘肃' }, { value: '青海', label: '青海' }, { value: '宁夏', label: '宁夏' }, { value: '新疆', label: '新疆' }, { value: '台湾', label: '台湾' },
                { value: '香港', label: '香港' }, { value: '澳门', label: '澳门' }],
            affectpersonnum:0,
            ParaFormL:[7.1410, 1.6580, -2.3350, 57.48],
            ParaFormR:[4.0270, 1.2180, -1.3180, 8.88],
            tempintensityList:[],
            scopelongRadius:0,
            scopeshortRadius:0,
            datasource:[]
        }
    },
    computed:{
        economicLossnum(){
          return Math.pow(10,0.84444*this.selectearthquakeInfo.highIntensity-1.831)
        }
    },
    mounted() {
        this.getEarthquakeInfo()
        this.getearthquakeListbyprovince()
        this.refreshListInfo()
    },
    watch:{
        affectpersonnum(newVal){
            console.log(newVal)
        },
        selectyear(newVal){
            this.getEarthquakeInfo()
        },
        selectprovince(newVal){
            this.getearthquakeListbyprovince()
        },
        scopelongRadius(newVal){
            // console.log(this.scopelongRadius)
            // console.log(this.scopeshortRadius)
            let that = this
            let params = {
                lontitude:this.selectearthquakeInfo.longitude,
                latitude:this.selectearthquakeInfo.latitude,
                longRadius:this.scopelongRadius,
                shortRadius:this.scopeshortRadius
            }
            // let params =  {
            //     "lontitude":116.23,
            //     "latitude":39.54,
            //     "longRadius":67.17692145364093,
            //     "shortRadius":40.692466450766986
            // }
            getPoputationScope(params).then(res=>{
                that.affectpersonnum = res
                console.log("people",res)
                let ps = res
                that.datasource = [ps*2,ps,ps*0.2,ps*2,ps*0.5,ps*1.3,ps*1.2,ps*1.1,ps*0.25,ps*0.02]
                console.log(that.datasource)
            })
        }

    },
    methods:{
        backMain(){
            this.$refs.cesium.showside=true
            this.showDementity = false;
        },
        previewimgfun(){
            window.open(this.intentityimgurl, '_blank');
        },
            handleChange (value) {
                let tempstring = ""
                for (let i = 0;i<value.length;i++){
                    tempstring +=value[i]
                }
            },
            getEarthquakeInfo(){
                let that = this
                getEarthquakeInfoByyear(that.selectyear).then(res=>{
                    let i = 0;
                    Object.keys(that.statisticForm).forEach(key=>{
                        that.statisticForm[key] = res[i++]
                    })
                    })
            },
            getearthquakeListbyprovince(){
                let that = this
                let params = {}
                if (this.selectprovince === "全国"){
                    params['name'] = ''
                }else {
                    params['name'] = this.selectprovince
                }
                params['min'] = 0;params['max']=10;params['limit']=50; params['page'] = 1;
                params['start'] = dateFtt("yyyy-MM-dd hh:mm:ss",new Date(2000, 10, 10, 10, 10))
                params['end'] =  dateFtt("yyyy-MM-dd hh:mm:ss",new Date());

                getEarthquakeInfoByCondition(params).then(res=>{
                    that.earthquakeList = res
                    clearInterval(this.timer)
                    this.refreshListInfo()
                })
            },
        refreshListInfo(){
            this.timer = setInterval(() => {
                if (this.earthquakeList.length > 2) {
                    // 将数组前两条数据移动到数组尾部
                    let firstTwo = this.earthquakeList.splice(0, 2);
                    this.earthquakeList.push(...firstTwo);
                }
            }, 4000);
        },
        getselectearthqueakeInfo(newVal){
            this.selectearthquakeInfo = newVal
            console.log(newVal)
            this.getIntentityList(newVal.magnitude);

        },
        getIntentityList(Mpara){
            const that = this
            let Ia = this.ParaFormL[0] + this.ParaFormL[1]*parseFloat(Mpara)+this.ParaFormL[2]*Math.log(0+this.ParaFormL[3]);
            let Ib = this.ParaFormR[0] + this.ParaFormR[1]*parseFloat(Mpara)+this.ParaFormR[2]*Math.log(0+this.ParaFormR[3]);
            let paraList = {
                ia:Ia,
                ib:Ib,
                mpara:Mpara,
                paraForml:this.ParaFormL,
                paraFormr:this.ParaFormR,
            }
            computedR(paraList).then(res=>{
                that.rlist = res
                if (res[4] !==0&& res[5]!==0){
                    that.scopelongRadius = res[4]
                    that.scopeshortRadius = res[5]
                }else {
                    if (res[2] !==0&& res[3]!==0){
                        that.scopelongRadius = res[2]
                        that.scopeshortRadius = res[3]
                    }else {
                        that.scopelongRadius = res[0]
                        that.scopeshortRadius = res[1]
                    }
                }
            })
        },


    }
}
</script>

<style scoped>

/*header开始*/
*{
    margin: 0;
    padding: 0;
}
body{
    width: 100%;
    height: 100%;
    overflow: auto;
}

.header {
    position: absolute;
    width: 100%;
    height: 80px;
    z-index: 10;
    padding: 0 20px;

}

.bg_header {
    width: 100%;
    height: 80px;
    align-content: center;
    justify-content: center;
    background: url('../assets/img/title.png') no-repeat;
    background-size: 100% 100%;
}

.header .header_nav {
    color:#F5F5F5;
    display: flex;              /* 使用 flexbox 布局 */
    align-items: center;        /* 垂直居中 */
    justify-content: center;
    font-size: 2em;
    font-weight: bolder;

}
.public-bg{
    background: rgba(50, 50, 50, 0.7);
}


.public-title{
    width: calc(100% - 20px);
    height: 30px;
    position: relative;
    top: 0;
    left: 5px;
    color: white;
    padding-left: 16px;
    line-height: 30px;
    font-size: 13px;
    font-weight: bolder;
}
.public-title:before{
    width: 4px;
    height: 20px;
    top: 5px;
    position: absolute;
    content: "";
    background: #2997e4;
    border-radius: 2px;
    left: 5px;
}
.left-body{
    position: absolute;
    width: 400px;
    top: 4%;
    height: 94%;
    z-index: 10;
}

.left-body .left-top{
    width: 100%;
    height: 27%;
}
.left-body .left-top .top-body{
    width: 100%;
    height: calc(100% - 30px);
}
.left-body .left-top .top-body .top-left{
    float: left;
    width: 50%;
    height: 100%;
}
.top-left-title{
    width: 100%;
    height: 100%;
    padding: 30px;
    box-sizing: border-box;
}

.top-left-titleright{
    width: 100%;
    height: 100%;
    padding: 10px;
    box-sizing: border-box;
}

.top-left-titleright h6{
    color: #bad0e2;
}
.top-left-title h6{
    color: #bad0e2;
    font-weight: bolder;
    font-size: 1.3em;
}
.top-left-title span{
    margin-top: 10px;
    display: inline-block;
    color: #2aa4f1;
}
.top-left-titleright span{
    margin-top: 10px;
    display: inline-block;
    color: #2aa4f1;
}
.top-left-title span b{
    font-size: 30px;
    letter-spacing:5px;
}
.top-left-title img{
    width: 80%;
}
.left-body .left-top .top-body .top-right{
    float: left;
    width: 50%;
    height: 100%;
}
.left-body .left-con{
    width: 100%;
    height: 42%;
    margin-top: 1.6%;
}
.title-nav{
    width: 100%;
    height: calc(100% - 30px);
    margin-left: 6%;
}
.left-body .left-bottom{
    width: 100%;
    height: 38%;
    margin-top: 1.6%;
}

.right-body{
    position: absolute;
    width: 450px;
    top: 4%;
    height: 90%;
    margin:0 0.3%;
    right: 0;
    z-index: 10;
}

.right-body .right-top{
    width: 100%;
    height: 32%;
}
.title-nav .top5-ul{
    width: calc(100% - 20px);
    height: calc(100% - 30px);
    padding: 10px;
}
.title-nav .top5-ul ul{
    width: 100%;
    height: 100%;
}
.title-nav .top5-ul ul,li{
    list-style: none;
}
.title-nav .top5-ul ul>li{
    width: 100%;
    height: 20%;
    color: #ffffff;
    line-height: 68px;
    justify-content: center;
}
.title-nav .top5-ul ul li span{
    margin-left: 3%;
    font-size: 14px;
}
.title-nav .top5-ul ul li span:nth-child(1){
    color:  #EB6841;
    font-style: oblique;
    /*width: 10%;*/
    /*#20a8fe
            #EB6841
            #3FB8AF
            #FE4365
            #FC9D9A*/
    display: inline-block;
    text-align: center;
    font-size: 20px;
}

.title-nav .top5-ul ul li span:nth-child(2){
    width: 10%;
    display: inline-block;
    text-align: center;

    height: 30px;
    line-height: 30px;
    /*    height: 100%;*/
    /*line-height: 100%;*/
    vertical-align: center;
    border-radius: 5px;
    color: #ffffff;
}
.title-nav .top5-ul ul li:nth-child(1) span:nth-child(2),.title-nav .top5-ul ul li:nth-child(2) span:nth-child(2)
,.title-nav .top5-ul ul li:nth-child(3) span:nth-child(2){
    background: #d89346;
}
.title-nav .top5-ul ul li:nth-child(4) span:nth-child(2)
,.title-nav .top5-ul ul li:nth-child(5) span:nth-child(2){
    background: #1db5ea;
}
.title-nav .top5-ul ul li span:nth-child(3){
    /*width: 15%;*/
    display: inline-block;
    text-align: center;
}
.title-nav .top5-ul ul li span:nth-child(4){
    /*width: 15%;*/
    display: inline-block;
    text-align: center;
}
.title-nav .top5-ul ul li span:nth-child(5){
    /*width: 20%;*/
    display: inline-block;
    text-align: center;
}
.title-nav .top5-ul ul li span:nth-child(6){
    display: inline-block;
    text-align: center;
}
.right-body .right-con{
    width: 100%;
    height: 25%;
    margin-top: 2%;
}
.right-body .right-bottom{
    width: 100%;
    height: 55%;
    margin-top: 2%;
}

.cta {
    position: absolute;
    bottom: 1%;
    left: 250%;
    display: flex;
    padding: 11px 33px;
    text-decoration: none;
    font-size: 25px;
    color: white;
    background: #6225e6;
    transition: 1s;
    box-shadow: 6px 6px 0 black;
    transform: skewX(-15deg);
    border: none;
    cursor: pointer;
}

.cta:focus {
    outline: none;
}

.cta:hover {
    transition: 0.5s;
    box-shadow: 10px 10px 0 #fbc638;
}

.cta .second {
    transition: 0.5s;
    margin-right: 0px;
}

.cta:hover .second {
    transition: 0.5s;
    margin-right: 45px;
}

.span {
    transform: skewX(15deg);
}

.second {
    width: 20px;
    margin-left: 30px;
    position: relative;
    top: 12%;
}

.one {
    transition: 0.4s;
    transform: translateX(-60%);
}

.two {
    transition: 0.5s;
    transform: translateX(-30%);
}

.cta:hover .three {
    animation: color_anim 1s infinite 0.2s;
}

.cta:hover .one {
    transform: translateX(0%);
    animation: color_anim 1s infinite 0.6s;
}

.cta:hover .two {
    transform: translateX(0%);
    animation: color_anim 1s infinite 0.4s;
}

@keyframes color_anim {
    0% {
        fill: white;
    }

    50% {
        fill: #fbc638;
    }

    100% {
        fill: white;
    }
}
</style>