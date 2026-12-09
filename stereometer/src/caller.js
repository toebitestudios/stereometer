import { cube } from "./cube"
import { point } from "./line"
import { square } from "./square"
import { splitVertices } from "./parser"

var callbacks = {
    cube: cube,
    square: square
}

function renderScene(commands){
    let objects = []
    for (let command of commands){
        if (command.geometry)
            objects.push(callbacks[command.geometry](command.params.color, ...command.vertices))
        else if (command.point){
            let [p, q] = splitVertices(command.line);
            objects.push(point(
                command.point, command.factor, p, q
            ))
        }
    }
    return objects
}

export { renderScene }