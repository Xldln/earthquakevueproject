<template>
    <div style="position: relative;top: -30px;height: 35vh;width: 225%">
        <div style="width: 100%">
            <span class="newspan">内层:</span>
            <div class="input-container">
                <span>Ra：</span>
                <el-input-number v-model="paraList1.longRadius" controls-position="right" size="small" :step="valueStep">
                    <template #decrease-icon>
                        <el-icon>
                            <Minus />
                        </el-icon>
                    </template>
                    <template #increase-icon>
                        <el-icon>
                            <Plus />
                        </el-icon>
                    </template>
                </el-input-number>
                <span>Rb：</span>
                <el-input-number v-model="paraList1.shortRadius" controls-position="right" size="small" :step="valueStep">
                    <template #decrease-icon>
                        <el-icon>
                            <Minus />
                        </el-icon>
                    </template>
                    <template #increase-icon>
                        <el-icon>
                            <Plus />
                        </el-icon>
                    </template>
                </el-input-number>
                <span>Angle：</span>
                <el-input-number v-model="paraList1.angle" controls-position="right" size="small" :step="valueStep"
                                 @mouseover="handleMouseOver"
                >
                    <template #decrease-icon>
                        <el-icon>
                            <Minus />
                        </el-icon>
                    </template>
                    <template #increase-icon>
                        <el-icon>
                            <Plus />
                        </el-icon>
                    </template>
                </el-input-number>
            </div>
        </div>
        <div style="width: 100%">
            <span class="newspan">中层:</span>
            <div class="input-container">
                <span>Ra：</span>
                <el-input-number v-model="paraList2.longRadius" controls-position="right" size="small" :step="valueStep"
                >
                    <template #decrease-icon>
                        <el-icon>
                            <Minus />
                        </el-icon>
                    </template>
                    <template #increase-icon>
                        <el-icon>
                            <Plus />
                        </el-icon>
                    </template>
                </el-input-number>
                <span>Rb：</span>
                <el-input-number v-model="paraList2.shortRadius" controls-position="right" size="small" :step="valueStep">
                    <template #decrease-icon>
                        <el-icon>
                            <Minus />
                        </el-icon>
                    </template>
                    <template #increase-icon>
                        <el-icon>
                            <Plus />
                        </el-icon>
                    </template>
                </el-input-number>
                <span>角度：</span>
                <el-input-number v-model="paraList2.angle" controls-position="right" size="small" :step="valueStep"
                                 @mouseover="handleMouseOver"
                >
                    <template #decrease-icon>
                        <el-icon>
                            <Minus />
                        </el-icon>
                    </template>
                    <template #increase-icon>
                        <el-icon>
                            <Plus />
                        </el-icon>
                    </template>
                </el-input-number>
            </div>
        </div>
        <div style="width: 100%">
            <span class="newspan">最外层:</span>
            <div class="input-container1">
                <span>Ra：</span>
                <el-input-number v-model="this.paraList3.longRadius" controls-position="right" size="small" :step="valueStep">
                    <template #decrease-icon>
                        <el-icon>
                            <Minus />
                        </el-icon>
                    </template>
                    <template #increase-icon>
                        <el-icon>
                            <Plus />
                        </el-icon>
                    </template>
                </el-input-number>
                <span>Rb：</span>
                <el-input-number v-model="paraList3.shortRadius" controls-position="right" size="small" :step="valueStep">
                    <template #decrease-icon>
                        <el-icon>
                            <Minus />
                        </el-icon>
                    </template>
                    <template #increase-icon>
                        <el-icon>
                            <Plus />
                        </el-icon>
                    </template>
                </el-input-number>
                <span>角度：</span>
                <el-input-number v-model="paraList3.angle" controls-position="right" size="small" :step="valueStep"
                                 @mouseover="handleMouseOver"
                >
                    <template #decrease-icon>
                        <el-icon>
                            <Minus />
                        </el-icon>
                    </template>
                    <template #increase-icon>
                        <el-icon>
                            <Plus />
                        </el-icon>
                    </template>
                </el-input-number>
            </div>
        </div>
        <div style="display: flex; align-items: center;">
            <span class="newspan">调整步长：</span>
            <el-select
                    v-model="valueStep"
                    clearable
                    placeholder="Select"
                    style="width: 100px; margin-left: 10px;"
            >
                <el-option
                        v-for="item in options3"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                />
            </el-select>
        </div>
    </div>
    <span class="spanlabel2">长轴倍数:</span>
    <el-input  class="input-margin" label="长轴倍数" v-model="tempForm.longMagn" placeholder="请输入长轴倍数" size="mini" style="width: max-content" >
    </el-input>
    <br>
    <br>
    <span class="spanlabel2">短轴倍数:</span>
    <el-input class="input-margin" label="短轴倍数" v-model="tempForm.shortMagn" placeholder="请输入短轴倍数" size="mini" style="width: max-content" >
    </el-input>
    <br>
    <br>
    <span class="spanlabel2">倾斜角度:</span>
    <el-input class="input-margin" label="倾斜角度" v-model="tempForm.angleMagn" placeholder="请输入倾斜角度" size="mini" style="width: max-content" >
    </el-input>
    <br>
    <br>
    <div style="position: absolute ; right: 0 ;display: flex" >
        <span class="contralspan">:推荐配比</span>
        <el-select v-model="valueselect" clearable placeholder="请选择" style="margin-left: 100px;" >
            <el-option
                    v-for="item in options"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
            >
            </el-option>
        </el-select>
    </div>
</template>

<script>
export default {
    name: "setradius-eclipse",
    props:{
        paraList1props:{
            type:Object,
            required:true
        },
        paraList2props:{
            type:Object,
            required:true
        },
        paraList3props:{
            type:Object,
            required:true
        },
    },
    data(){
        return{
            remindcount:3,
            valueselect: 0,
            options: [{value: 1, label: '一级城市'}, {value: 2, label: '二级城市'}, {value: 3, label: '三级城市'
            }, {value: 4, label: '边远山区'}, {value: 5, label: '聚集农村'}],
            tempForm:{
                longMagn:1000,
                shortMagn:1000,
                angleMagn:0
            },
            options3: [{value: 1, label: '1'}, {value: 0.1, label: '0.1'}, {value: 0.01, label: '0.01'}, {value: 0.001, label: '0.001'}, {value: 0.0001, label: '0,0001'}, {value: 0.00001, label: '0.00001'},],
            paraList1:{
                "longRadius": 0.0,
                "shortRadius": 0.0,
                "angle": 0.6,
                "intensity": 0,
                "earthquakeId": "1474"
            },
            paraList2:{
                "longRadius": 0.0,
                "shortRadius": 0.0,
                "angle": 0.6,
                "intensity": 0,
                "earthquakeId": "1474"
            },
            paraList3:{
                "longRadius": 0.0,
                "shortRadius": 0.0,
                "angle": 0.6,
                "intensity": 0,
                "earthquakeId": "1474"
            },
            valueStep:0.001,
            timer:null,
        }
    },
    watch:{
        paraList1props(newVal){
            this.paraList1 = this.paraList1props
            this.paraList2 = this.paraList2props
            this.paraList3 = this.paraList3props
        },
        remindcount(newVal){
            if(newVal == 0){
                this.startTimer()
            }
        },
    },
    methods:{
        handleMouseOver(){
            if(this.remindcount!=0){
                this.$notify({
                    title: '提醒',
                    message: '这里的角度是弧度制，1弧度与等于57.29',
                    type: 'warning'
                });
                this.remindcount = this.remindcount -1
            }
        },
        startTimer(){
            //清除上一个定时器
            if(this.timer !== null){
                clearTimeout(this.timer)
            }

            this.timer = setTimeout(()=>{
                this.remindcount+=1;
                this.timer = null
            },6000) //6s执行一次
        },
    },

}
</script>

<style scoped>
.newspan{
    font-weight: 800;
    font-size: large;
    margin-bottom: 10px;
}
.input-container {
    display: flex;
    align-items: center;
    margin-bottom: 27px; /* 控制每组之间的间距 */
}
.input-container1{
    display: flex;
    align-items: center;
    margin-bottom: 10px;
}

.input-margin{
    margin-left: 200px;
}

.spanlabel2{
    /*width: 40px;*/
    position: absolute;
    margin-left: 100px;
    margin-top: 10px;
}
.contralspan{
    position: absolute;
    right: -70px;
    margin-top: 10px;
}
</style>