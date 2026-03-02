<template>
    <div>
        <div class="button_" @click="isshow = !isshow">
            <VoiceButton />
        </div>
        <div v-show="isshow">

            <div class="voice_button" @click="recStart">
                <StartButton />
            </div>
            <div class="voice_end" @click="recStop">
                <EndButton />
            </div>

        </div>
    </div>
</template>

<script>
import { recOpen, recStart, recStop, } from "@/assets/js/voice_utils";
import {myMessage} from "@/assets/js/utils";
import StartButton from "@/components/aiassistant/start-button.vue";
import EndButton from "@/components/aiassistant/end-button.vue";
import VoiceButton from"@/components/aiassistant/voice-button.vue";
import axios from "axios";

export default {
    name: "voice-detect",
    components:{
        StartButton,
        EndButton,
        VoiceButton

    },
    data(){
        return{
            isshow:false
        }
    },
    mounted() {
        //1. 打开录音权限
        recOpen();
    },
    methods: {

        recStart,
        recStop,
        
    },

};
</script>

<style scoped>
.voice_button{
    position: absolute;
    bottom: 8%;
    right: 21.3%;
    z-index: 100;
}


.voice_end{
    position: absolute;
    bottom: 3%;
    right: 22.8%;
}

.button_{
    position: absolute;
    bottom: 2%;
    right: 27%;
    z-index: 1000;
}
</style>