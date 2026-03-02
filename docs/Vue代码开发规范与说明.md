# Vue代码开发规范与说明

## 命名规范

对于项目名和目录名 ,以**连字符**为主,相对美观,超过一个单词一般采用kebab-case命名形式

对于变量名,以**驼峰**命名法，且命名规范为KebabCase格式

### 文件夹命名

全部采用小写方式， 以短横线分隔。例：`my-project-name`

* 参照项目命名规则，有复数结构时，要采用复数命名法。例：`docs`、`assets`、`components`、`directives`、`mixins`、`utils`、`views`

```javascript
my-project-name/
|- dist    		  // 流水线部署文件目录
|- docs           // 项目的细化文档目录（可选）
|- nginx          // 部署在容器上前端项目 nginx 代理文件目录
|- node_modules   // 下载的依赖包
|- public         // 静态页面目录
    |- index.html // 项目入口
|- src            // 源码目录
    |- axios      // http 请求目录
        |- http-config.js    // http配置文件
        |- api    // 存放具体接口实现
        	|- ***.js       // 文件名与views下文件名一致，实现http请求
    |- assets     // 静态资源目录，这里的资源会被wabpack构建
        |- icon   // icon 存放目录
        |- img    // 图片存放目录
        |- js     // 公共 js 文件目录,子文件名与views下文件名一致
        |- scss   // 公共样式 scss 存放目录
            |- frame.scss   // 入口文件
            |- global.scss  // 公共样式
            |- reset.scss   // 重置样式
    |- components     // 组件
    |- plugins        // 插件
    |- router         // 路由
        |- index.js   //注册
        |- routes.js  //详细路由信息
    |- store          // 全局状态管理
    |- utils          // 工具存放目录
    |- views          // 页面存放目录
    |- App.vue        // 根组件
    |- main.js        // 入口文件
    |- tests          // 测试用例
    |- .browserslistrc// 浏览器兼容配置文件
    |- .editorconfig  // 编辑器配置文件
    |- .eslintignore  // eslint 忽略规则
    |- .eslintrc.js   // eslint 规则
    |- .gitignore     // git 忽略规则
    |- babel.config.js // babel 规则
    |- Dockerfile // Docker 部署文件
    |- jest.config.js
    |- package-lock.json
    |- package.json // 依赖
    |- README.md // 项目 README
    |- vue.config.js // webpack 配置
```

### 组件命名规范

1. 组件中name用英文单词，多个单词用驼峰命名法，且命名规范为KebabCase格式，尽量具有唯一性

   正例

   ```javascript
   export default {
     name: "RoadCrackPredictResult",
   }
   ```

   反例

   ```javascript
   export default {
     name: "road-crack-predict-result",
   }
   ```

2. 组件文件名为`pascal-case`格式；文件名应该倾向于完整单词，而不是缩写；根组件 App 除外。例如abs-check，不要absche。建议：文件名尽量语义化：让阅读者易于理解，避免歧义

   ```javascript
   //正例
   import ThousandInput from '@/components/page/common/thousand-input.vue';
   
   //反例
   import  AssignDetails from  '@/components/page/center/component/assignDetails.vue';
   
   ```

3. 紧密耦合的父子组件命名：一般以父组件名称开头+描述性单词

   ```javascript
   abs-list.vue
   abs-list-add.vue
   abs-list-edit.vue
   ```

4. 在template模版中使用组件，应使用`pascal-case`模式，并且使用自闭合组件

   ```vue
     <DetailBox
       title="详情"
       :info="detailInfo"
       :show-box="detailBox.showDetail"
       :show-button="detailBox.showButton"
       :img-button-visible="imgButtonVisible"
       :judge-selected="judgeSelected"
       :history-button-visible="historyButtonVisible"
       @on-click-button="updateSelectedEarthquake(detailBox.quickEarthquakeId)"
       @on-close="detailBox.showDetail=false"
     />
   ```

5. 事件名

   事件名不存在任何自动化的大小写转换，以**驼峰**命名法，且命名规范为KebabCase格式

   ```javascript
   1、动宾短语（优：jumpPage、openCarInfoDialog）（差：go、nextPage、show、open、login）
   2、ajax 方法以     get、post 开头，以 data 结尾（优：getListData、postFormData）（差：takeData、confirmData、getList、postForm）
   3、事件方法以 on 开头（onTypeChange、onUsernameInput）
   4、init、refresh 单词除外
   5、尽量使用常用单词开头（set、get、open、close、jump）
   6、驼峰命名（优：getListData）（差： get_list_data、getlistData）
   ```

## 组件开发规范

1. vue 方法放置顺序

   ```javascript
   //正例
   components > props > data > computed > watch > filter > 钩子函数（钩子函数按其执行顺序） > methods
   ```

2. props 必须定义值类型,并添加默认值（可选）

   ```vue
   props:{
   	fieldString:{
   		type:String,
   		default: ''
   	}
   }
   ```

3. 为v-for设置Key值。目的：遍历的每一个元素具有唯一性，这便于diff算法进行优化。

4. 使用computed规避v-if和v-for用在一起。v-for优先级比v-if高，带来性能方面的浪费（每次渲染都会先循环再进行条件判断）

5. 组件script标签内部结构顺序

6. 无特殊情况不允许使用原生API操作dom，谨慎使用this.$refs直接操作dom
   操作DOM是及其损耗性能得，代码的质量会降低，出现一些多余得代码;经常直接操作DOM 会导致一些不可预测得问题，当你在一个组件当中直接操作全局得DOM时，有可能会影响到其他页面，一旦报错，定位问题会比较困难

7. 使用ES6风格编码源码,
   定义变量使用let，定义常量使用const（只能被赋值一次）
   使用export,import模块化，优先使用箭头函数
   目的：避免1个变量可以使用两次var（重声明）；

8. 函数中统一使用self=this来解决全局指向问题

9. 尽量使用===

10. 声明变量必须赋值

11. 指定都用指令缩写（用 : 表示 v-bind: 和用 @ 表示 v-on:）

12. 弹框、select等需要大量代码去实现，要以组件的方式引入

13. 【推荐】应该把复杂计算属性分割为尽可能多的更简单的属性

14. 组件内css样式彻底模块化（即我的规则影响不了别人，别人的规则也影响不了我）

15. 调试信息console.log() debugger 使用完及时删除

## 参考文献

1. https://huaweicloud.csdn.net/639feb5edacf622b8df900ed.html
2. [Vue 开发规范_vue开发规范-CSDN博客](https://blog.csdn.net/YZRHANYU/article/details/127656271)
3. [简介 | Vue.js (vuejs.org)](https://cn.vuejs.org/guide/introduction.html)
4. https://blog.csdn.net/weixin_51662487/article/details/129372515

