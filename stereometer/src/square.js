import { AbstractGeometry, Geometry } from './classes'

const abstractSquare = new AbstractGeometry(
    "square",
    [
        -0.5, -0.5, 0.0,
        0.5, -0.5, 0.0,
        0.5, 0.5, 0.0,
        -0.5, 0.5, 0.0
    ],
    "scalars"
)

function square(color, ...verticesNames){
    let square = new Geometry("square", verticesNames, abstractSquare.vectorCoords, {color: color})
    return{
        geometry: "shape",
        sides: square.sides,
        edges: square.edges
    }
}

export { square }