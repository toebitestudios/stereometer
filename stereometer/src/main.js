import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
// import { parse } from './parser'
import { world } from './world'
import { rednerPoints } from './points'
import { renderScene } from './caller'

// import { basicSetup } from "codemirror"
// import { EditorView } from "@codemirror/view"

import { parse } from './regex'

class UnexpectedError extends Error{
    constructor(name, message){
        super();
    }
}

let rect = document.getElementById("draw-area").getBoundingClientRect();

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xcccccc, 0.05);

const camera = new THREE.PerspectiveCamera(
    75, rect.width / rect.height, 0.1, 1000);
camera.position.z = 2;
camera.position.y = 2;
camera.position.x = 2;
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer( {alpha: true} );
renderer.overdraw = 0;
renderer.setSize(rect.width, rect.height);
//renderer.setClearColor(0x000000, 0);
document.getElementById("draw-area").appendChild(renderer.domElement);

let commands = await parse(
    `cube ABCD_A1B1C1D1(color: #ff0000);
    E = 0.25 * DB1;    
    cube E0FG_E1HF1G1(color: #00d0ee);
    cube DEIJ_D2H1I1J1(color: #0000ff);
    square A0KL(color: #00ff00);`
);
console.log(commands)

let objects = renderScene(commands)
for (let object of objects){
    if (object.geometry == "body" || object.geometry == "shape"){
        scene.add(object.edges)
        scene.add(object.sides)
    }else if (object.geometry == "point"){
        scene.add(object.point)
        scene.add(object.line)
    }else{
        throw new UnexpectedError("name?", "Non existant geometry parsed.")
    }
}
console.log(world.toString())

let names = rednerPoints()
for (let name of names){
    scene.add(name)
    //name.sync();
}

const controls = new OrbitControls(camera, renderer.domElement);
controls.zoomToCursor = true;
controls.cursorStyle = "grab";
controls.update();

function animate(time){
    controls.update();
    names.forEach(p => p.quaternion.copy(camera.quaternion))
    renderer.render(scene, camera);
}
renderer.setAnimationLoop(animate);

/* -    -   -   -   -   -   - */
/*
const updateListener = EditorView.updateListener.of(update => {
    if (!update.docChanged) return

    const source = update.state.doc.toString();
    if (source[source.length - 1] == "\n"){
        parse(source).then(
            (resolve) => {
                scene.clear();
                let objects = renderScene(resolve);
                for (let object of objects){
                    console.log(object)
                    if (object.geometry == "body"){
                        scene.add(object.edges)
                        scene.add(object.sides)
                    }else if (object.geometry == "point"){
                        scene.add(object.point)
                        scene.add(object.line)
                    }else{
                        throw new UnexpectedError("name?", "Non existant geometry parsed.")
                    }
                }
                names = rednerPoints();
                for (let name of names)
                    scene.add(name)
            },
            (reject) => {
                console.log(reject)
            }
        )
    }

    
})
*/

/*
const view = new EditorView({
    doc: "nothing currently.",
    parent: document.getElementById("code-area"),
    extensions: [basicSetup]//, updateListener]
})
    */