import { GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader";
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader';

//加载gltf模型
export const loadGltf = (url, name) => {
    return new Promise( (res, rej) => {
        const loaderGltf = new GLTFLoader();

        const dracoLoader = new DRACOLoader();
        dracoLoader.setDecoderPath('draco/');
        dracoLoader.setDecoderConfig({type: 'js'}); // （可选）覆盖 WASM 支持的检测。
        loaderGltf.setDRACOLoader(dracoLoader)

        loaderGltf.load(
            url,
            (gltf) => {
                //提取secne属性设置名称
                const { scene } = gltf;
                scene.name = name;
                res(gltf);
            },
            (xhr) => {
                console.log("加载进度：", Math.floor((xhr.loaded / xhr.total) * 100));
            },
            (err) => {
                rej(err);
            }
        );
    });
};

