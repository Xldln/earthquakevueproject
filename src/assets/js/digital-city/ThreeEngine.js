import * as THREE from "three";
import { OrbitControls} from "three/examples/jsm/controls/OrbitControls";
import { EffectComposer} from "three/examples/jsm/postprocessing/EffectComposer";
import { RenderPass} from "three/examples/jsm/postprocessing/RenderPass";
import { FXAAShader} from "three/examples/jsm/shaders/FXAAShader";
import { ShaderPass} from "three/examples/jsm/postprocessing/ShaderPass";

export class ThreeEngine {
    constructor(dom) {
        this.dom = dom;
        this.scene = new THREE.Scene();
        this.AnimateFunctions = []; // Initialize here instead of class field

        // Camera setup
        this.camera = new THREE.PerspectiveCamera(
            45,
            dom.offsetWidth / dom.offsetHeight,
            1,
            2500
        );
        this.camera.position.set(-200, 800, -400);
        this.camera.lookAt(0, 0, 0);

        // Renderer setup
        this.renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            precision: "highp",
            powerPreference: "high-performance",
        });

        this.renderer.physicallyCorrectLights = true;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        dom.appendChild(this.renderer.domElement);

        // Post-processing
        this.composer = new EffectComposer(this.renderer);
        this.composer.addPass(new RenderPass(this.scene, this.camera));
        const fxaaPass = new ShaderPass(FXAAShader);
        fxaaPass.uniforms['resolution'].value.set(
            1 / (window.innerWidth * window.devicePixelRatio),
            1 / (window.innerHeight * window.devicePixelRatio)
        );
        this.composer.addPass(fxaaPass);

        this.controls = new OrbitControls(this.camera, this.renderer.domElement);

        this.animate();
    }

    // Class methods
    AddScene(...ModelList) {
        ModelList.forEach((elem) => {
            this.scene.add(elem);
        });
    }

    animate() {
        this.AnimateFunctions.forEach((func) => {
            func();
        });
        this.composer.render();
        requestAnimationFrame(this.animate.bind(this));
    }

    resize() {
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
    }

    background() {
        this.scene.background = new THREE.CubeTextureLoader()
            .setPath("/texture/sky/")
            .load([
                "sky.left.jpg",
                "sky.right.jpg",
                "sky.top.jpg",
                "sky.bottom.jpg",
                "sky.back.jpg",
                "sky.front.jpg",
            ]);
    }

    AddAnimation(func) {
        this.AnimateFunctions.push(func);
    }
}