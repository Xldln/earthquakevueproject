import * as THREE from "three";

//光圈特效
export const CreateCircle = (url,config={}) =>{

    const {
        position = { x: -600, y: 10, z: -600},
        initialRadius = 4,    // 初始半径
        maxRadius = 50,       // 最大扩散范围
        spreadSpeed = 0.05,  // 扩散速度
        fadeSpeed = 0.0005,   // 淡出速度
        height = 4            // 圆柱高度
    } = config;

    // 创建圆柱几何体
    let geometry = new THREE.CylinderGeometry(initialRadius, initialRadius, height, 64);
    // 加载纹理
    let texture = new THREE.TextureLoader().load(url);
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping; // 每个都重复
    texture.repeat.set(1, 1);
    texture.needsUpdate = true;

    // 创建材质数组
    let materials = [
        // 圆柱侧面材质，使用纹理贴图
        new THREE.MeshBasicMaterial({
            map: texture,
            side: THREE.DoubleSide,
            transparent: true
        }),
        // 圆柱顶材质
        new THREE.MeshBasicMaterial({
            transparent: true,
            opacity: 0,
            side: THREE.DoubleSide
        }),
        // 圆柱底材质
        new THREE.MeshBasicMaterial({
            transparent: true,
            opacity: 0,
            side: THREE.DoubleSide
        })
    ];

    // 创建圆柱网格
    const cylinderMesh = new THREE.Mesh(geometry, materials);
    cylinderMesh.position.set(position.x,position.y,position.z)

    // 返回圆柱网格
    return {
        mesh: cylinderMesh,
        currentRadius: 0, //当前半径
        currentOpacity: 2, //当前透明度
        config:{position,initialRadius,maxRadius,spreadSpeed,fadeSpeed,height}
    };
}

export const cylinderAnimate = (circleInstance, Three3D) => {
    if (!circleInstance || !circleInstance.mesh || !circleInstance.config) return;

    // 直接修改实例的状态
    circleInstance.currentRadius += circleInstance.config.spreadSpeed;
    circleInstance.currentOpacity -= circleInstance.config.fadeSpeed;

    // 如果超出最大范围，重置
    if (circleInstance.currentRadius > circleInstance.config.maxRadius) {
        circleInstance.currentRadius = 0;
        circleInstance.currentOpacity = 2;
    }

    // 更新 Mesh 变换
    circleInstance.mesh.scale.set(
        1 + circleInstance.currentRadius,
        1,
        1 + circleInstance.currentRadius
    );

    // 确保材质透明度生效
    circleInstance.mesh.material[0].opacity = Math.max(circleInstance.currentOpacity, 0);
};
