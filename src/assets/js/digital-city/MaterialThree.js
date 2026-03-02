import * as THREE from "three";

export const CreateAroundLine = (object) => {

    if (!object.geometry) {
        console.error("对象没有几何体，无法生成边框线");
        return null;
    }

    //获取物体边缘线框
    const geometry = new THREE.EdgesGeometry(object.geometry);

    //物体信息
    const worldPosition = new THREE.Vector3();
    object.getWorldPosition(worldPosition);

    const worldScale = new THREE.Vector3();
    object.getWorldScale(worldScale);

    const worldRotation = new THREE.Quaternion();
    object.getWorldQuaternion(worldRotation);

    //材质
    const material = new THREE.LineBasicMaterial({
        color: 0x4C8BF5,
        linewidth: 2,
        linecap: 'round', //ignored by WebGLRenderer
        linejoin:  'round' //ignored by WebGLRenderer
    });

    const line = new THREE.LineSegments(geometry, material);

    line.position.copy(worldPosition);
    line.setRotationFromQuaternion(worldRotation);
    line.scale.copy(worldScale);

    return line;
};