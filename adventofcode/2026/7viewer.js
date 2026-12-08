import {locateNext, instructions, locate} from "./7.js";
const canvas = document.getElementById("c");
const context = canvas.getContext("2d"); 
const {width, height} = document.body.getBoundingClientRect();
const WIDTH = width;
const HEIGHT = height;
canvas.width = WIDTH;
canvas.height = HEIGHT;
context.lineCap = "round";
;
console.log(canvas.width, canvas.height);
const drawLineAngle = (x1, y1, distance, angle, r=40) => {
    context.lineWidth = 3;
    context.strokeStyle = `#${String((r)%100).padEnd(2,0)}${String((2*r)%100).padEnd(2,0)}${String((3*r)%100).padEnd(2,0)}`;
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo(x1 + (distance *  Math.cos(angle)), y1 + (distance *  Math.sin(-angle)));
    context.stroke();
};

const drawLine = (context, x1, y1, x2, y2, strokeStyle="#ff00fe") => {
    context.lineWidth = 3;
    context.strokeStyle = strokeStyle;
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo(x2, y2);
    context.stroke();
};

const clear = function() {
    context.fillStyle = "#000000";
    context.strokeStyle = "#000000";
    context.fillRect(0, 0, canvas.width, canvas.height);
};

clear();

let dataDraw = [];
const scaleDraw = () => {
    dataDraw = [];
    let maxX = Number.MIN_SAFE_INTEGER;
    let maxY = Number.MIN_SAFE_INTEGER;
    let minX = Number.MAX_SAFE_INTEGER;
    let minY = Number.MAX_SAFE_INTEGER;
    Object.values(instructions).forEach(({x, y, mainId}) => {
        if (x === undefined) {
            return;
        }
        maxX = Math.max(x, maxX);
        maxY = Math.max(y, maxY);
        minX = Math.min(x, minX);
        minY = Math.min(y, minY);
    });
    let scaleX = 0.8*canvas.width / (maxX - minX);
    if (maxX - minX === 0) {
        scaleX = 0.4*canvas.width;
    }
    let scaleY = 0.8*canvas.height / (maxY - minY);
    if (maxY - minY === 0) {
        scaleY = 0.4*canvas.height;
    }
    Object.values(instructions).forEach((instruction) => {
        const {x, y, mainId, between, betweenA} = instruction;
        if (startDrawMore && x === undefined && between) {
            const locationA = locate(betweenA);
            if (locationA[0]) {

                writeText(context, `f${mainId}`, 20, 20);
                drawLine(context, 20, 20,
                     0.1*canvas.width + scaleX * (locationA[0] - minX),
                    0.1*canvas.height + scaleY * (locationA[1] - minY)
                )
            }
            console.log(instruction);
            return;
        }

        dataDraw.push({
            x: 0.1*canvas.width + scaleX * (x - minX),
            y: 0.1*canvas.height + scaleY * (y - minY),
            id: mainId,
        });
    });
};

let startDrawMore = false;
const writeText = (context, text, x, y, c="#ffffff", font="20px sans") => {
    context.font = font;
    context.fillStyle = c;
    context.fillText(text, x, y);
};

const drawState = () => {
    clear();
    scaleDraw();
    dataDraw.forEach(({x, y, id}) => {
        drawLineAngle(x, y, 2, 8, 99);
        writeText(context, id, x, y);
        
    });
};

const loop2 = function() {
    startDrawMore = true;
    // const timeElapsed = Date.now() - startTime;
    try {
        const X = "X"
        locateNext("SHOVEL", [], ((id, data)=> {
            return undefined;
        }));
    } catch (e){
        // console.error(e);
    }
    drawState();
    // console.log(id, data.x, data.y);
    // requestAnimationFrame(loop2);
};
window.l = loop2;
let to = setTimeout(loop2, 5000);
const loop = function() {
    drawState();
    // const timeElapsed = Date.now() - startTime;
    try {
        const X = "X"
        locateNext("SHOVEL", [], ((id, data)=> {
            if (startDrawMore) {
                return;
            }
            drawState();
            // console.log(id, data.x, data.y);
            requestAnimationFrame(loop);
            return undefined;
        }));
    } catch (e){
        // console.error(e);
    }
};


requestAnimationFrame(loop);
