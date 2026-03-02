import * as THREE from "three";

export const LightList = []

//环境光
const ambientLight = new THREE.AmbientLight('rgb(255,255,255)',1.2)

//点光源
const pointLight = new THREE.PointLight(
    "rgb(255,255,255)",
    0.7,
    200,
    0.1
)

pointLight.position.set(14,5,21)

LightList.push(ambientLight)
LightList.push(pointLight)
