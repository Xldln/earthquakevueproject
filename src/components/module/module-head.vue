<template>
<div class="headerbox">
    <div class="items">
        <button class="cssbuttons-io-button" @click="$router.push('/')">
            Main
            <div class="icon">
                <svg
                        height="18"
                        width="18"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                >
                    <path d="M0 0h24v24H0z" fill="none"></path>
                    <path
                            d="M16.172 11l-5.364-5.364 1.414-1.414L20 12l-7.778 7.778-1.414-1.414L16.172 13H4v-2z"
                            fill="currentColor"
                    ></path>
                </svg>
            </div>
        </button>
    </div>
    <div class="items">
        <button class="item-button">
            历史地震
        </button>
    </div>
    <div class="items">
        <button class="item-button">
            震区数据
        </button>
    </div>
    <div class="items">
        <button class="item-button">
            精细评估
        </button>
    </div>
    <div class="items">
        <button class="item-button">
            烈度图
        </button>
    </div>
    <div class="items">
        <button class="item-button">
            受损识别
        </button>
    </div>
    <div class="items">
        <button class="item-button">
            救援
        </button>
    </div>
    <div class="items">
        <button class="item-button">
            三维重建
        </button>
    </div>

</div>
</template>

<script>
export default {
    name: "module-head"
}
</script>

<style scoped>
.headerbox{
    width: 100%;
    height: 100%;
    background-color: rgba(255,255,255,0.3);
    box-shadow: 0 6px 10px rgba(255, 255, 255, 1);
    display: flex;              /* 使用 Flexbox 排列子元素 */
    justify-content: space-between;  /* 在主轴上分布子元素，均匀间隔 */
    align-items: center;

}

.items{
    margin: 40px;
    width: 14%;
    height: 70%;

}

.cssbuttons-io-button {
    background: #a370f0;
    color: white;
    font-family: inherit;
    padding: 0.35em;
    padding-left: 1.2em;
    font-size: 17px;
    font-weight: 500;
    border-radius: 0.9em;
    border: none;
    letter-spacing: 0.05em;
    display: flex;
    align-items: center;
    box-shadow: inset 0 0 1.6em -0.6em #714da6;
    overflow: hidden;
    position: relative;
    height: 2.8em;
    padding-right: 3.3em;
    cursor: pointer;
}

.cssbuttons-io-button .icon {
    background: white;
    margin-left: 1em;
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 2.2em;
    width: 2.2em;
    border-radius: 0.7em;
    box-shadow: 0.1em 0.1em 0.6em 0.2em #7b52b9;
    right: 0.3em;
    transition: all 0.3s;
}

.cssbuttons-io-button:hover .icon {
    width: calc(100% - 0.6em);
}

.cssbuttons-io-button .icon svg {
    width: 1.1em;
    transition: transform 0.3s;
    color: #7b52b9;
}

.cssbuttons-io-button:hover .icon svg {
    transform: translateX(0.1em);
}

.cssbuttons-io-button:active .icon {
    transform: scale(0.95);
}


.item-button {
    align-items: center;
    background-color: transparent;
    color: #fff;
    cursor: pointer;
    display: flex;
    font-family: ui-sans-serif,system-ui,-apple-system,system-ui,"Segoe UI",Roboto,"Helvetica Neue",Arial,"Noto Sans",sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";
    font-size: 0.8rem;
    font-weight: 900;
    line-height: 1.7;
    text-decoration: none;
    text-transform: uppercase;
    outline: 0;
    border: 0;
    padding: 0.8rem;
}

.item-button:before {
    background-color: #fff;
    content: "";
    display: inline-block;
    height: 1px;
    margin-right: 10px;
    transition: all .42s cubic-bezier(.25,.8,.25,1);
    width: 0;
}

.item-button:hover:before {
    background-color: #b06ab3;
    width: 3rem;

}
</style>