import { ThreeEngine} from "@/assets/js/digital-city/ThreeEngine";
import { loadGltf} from "@/assets/js/digital-city/ModelThree.js";
import { LightList} from "@/assets/js/digital-city/LightThree.js";
import { CreateAroundLine } from "@/assets/js/digital-city/MaterialThree.js";
import {CreateCircle, cylinderAnimate} from "@/assets/js/digital-city/SpecialEffectThree.js";
import * as THREE from "three";
import {GUI} from "dat.gui";

let Three3D;

const initThree = (dom) => {

    Three3D = new ThreeEngine(dom);

    window.addEventListener("resize", () => {
        Three3D.resize();
    });
    // 添加灯光
    Three3D.AddScene(...LightList);
    // 设置背景
    Three3D.background();
    // 加载模型
    AddModel(GltfModelList);
    //加载特效
    let LightCircle_1 = CreateCircle("/texture/img_1.png",
        {position : { x: -900, y: 10, z: -800},
            initialRadius : 4,
            maxRadius : 20,
            spreadSpeed : 0.15,
            fadeSpeed : 0.0005,
            height : 4
        })
    let LightCircle_2 = CreateCircle("/texture/img_2.png",
        {position : { x: -900, y: 10, z: -800},
            initialRadius : 4,
            maxRadius : 50,
            spreadSpeed : 0.1,
            fadeSpeed : 0.0005,
            height : 4
        })
    let LightCircle_3 = CreateCircle("/texture/img_3.png",
        {position : { x: -900, y: 10, z: -800},
            initialRadius : 4,
            maxRadius : 100,
            spreadSpeed : 0.2,
            fadeSpeed : 0.0005,
            height : 4
        })



    Three3D.AddScene(LightCircle_1.mesh)
    Three3D.AddScene(LightCircle_2.mesh)
    Three3D.AddScene(LightCircle_3.mesh)

    Three3D.AddAnimation(()=>cylinderAnimate(LightCircle_1,Three3D))
    Three3D.AddAnimation(()=>cylinderAnimate(LightCircle_2,Three3D))
    Three3D.AddAnimation(()=>cylinderAnimate(LightCircle_3,Three3D))
    //
    // initLightCircleGUI(LightCircle_1);
    // initLightCircleGUI(LightCircle_2);
    // initLightCircleGUI(LightCircle_3);

    return Three3D;
};

const AddModel= (modelList) =>{
    modelList.forEach((val) => {
        if (val.type === "gltf") {
            loadGltf(val.url, val.name).then((gltf) => {
                SetModel(gltf.scene,val)
                if(val.name=== "上海"){
                    ChangeSHModelMaterial(gltf)
                }
                console.log(gltf.scene)
                Three3D.AddScene(gltf.scene)
            });
        }
    });
}

//放置模型
const SetModel = (model,params) => {
    model.position.set(params.position.x, params.position.y, params.position.z);
    model.rotation.set(params.rotation.x, params.rotation.y, params.rotation.z);
    if (params.scale) {
        model.scale.set(params.scale, params.scale, params.scale);
    }
};

//设置模型材质
const ChangeSHModelMaterial = (gltf) => {
    gltf.scene.traverse(function (obj) {
        if(obj.isMesh){
            console.log(obj)
            if(obj.name === "Shanghai-09-Floor_Floor_0"){
                obj.material = new THREE.MeshLambertMaterial({
                    color: "#040912",
                });
                obj.material.color.convertSRGBToLinear();
            }

            else if (obj.name === "Shanghai-08-River_River_0") {
                obj.material = new THREE.MeshLambertMaterial({
                    color: "rgb(66,169,241)",
                });
                obj.material.color.convertSRGBToLinear();
            }

            else if (obj.name === "Shanghai-01_city_0"
                || obj.name === "Shanghai-01_city_0001"
                || obj.name === "Shanghai-01_city_0002"
                || obj.name === "Shanghai-01_city_0003"
                || obj.name === "Shanghai-01_city_0004"
                || obj.name === "Object001_city_0"
                || obj.name === "Object002_city_0"
                || obj.name === "Object002_city_0001"
                || obj.name === "Object002_city_0002"
                || obj.name === "平面") {
                let LineModel = CreateAroundLine(obj)
                Three3D.AddScene(LineModel)

                obj.material = new THREE.MeshLambertMaterial({
                    color: "red",
                });
                obj.material.color.convertSRGBToLinear();
            }
            else {

                let LineModel = CreateAroundLine(obj)
                Three3D.AddScene(LineModel)

                obj.material = new THREE.MeshLambertMaterial({
                    color: "#1B3045",
                });
                obj.material.color.convertSRGBToLinear();
            }
        }

    });
};

const initLightCircleGUI = (LightCircle) =>{
    const gui = new GUI();
    const circleFolder = gui.addFolder('光圈特效');
    circleFolder.add(LightCircle.config, 'spreadSpeed', 0.001, 0.5).name('扩散速度');
    circleFolder.add(LightCircle.config, 'maxRadius', 10, 100).name('最大范围');

    const positionFolder = circleFolder.addFolder('位置');
    positionFolder.add(LightCircle.config.position, 'x', -1000, 1000).name('X轴')
        .onChange(value => {
            LightCircle.mesh.position.x = value; // 更新模型位置
        });
    positionFolder.add(LightCircle.config.position, 'y', -10, 10   ).name('Y轴')
        .onChange(value => {
            LightCircle.mesh.position.y = value;
        });
    positionFolder.add(LightCircle.config.position, 'z', -1000, 1000).name('Z轴')
        .onChange(value => {
            LightCircle.mesh.position.z = value;
        });
}

const GltfModelList = [
    {
        url: "/gltf/SH.glb",
        type: "gltf",
        name: "上海",
        playAction: "",
        position: { x: 200, y: 0, z: 200},
        rotation: { x: 0, y: 0, z: 0 },
        scale: 1000
    },
]

export default initThree;