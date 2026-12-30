const canvas = document.getElementById("roadcanvas");
const context = canvas.getContext("2d");

const centerX = canvas.width / 2;
const centerY = canvas.height / 2;
const roadradius = 180;

function drawroad() {
    context.clearRect(0, 0, canvas.width, canvas.height);

    // Main Road
    context.beginPath();
    context.arc(centerX, centerY, roadradius, 0, Math.PI * 2);
    context.strokeStyle = "#444"
    context.lineWidth = 44;
    context.stroke();

    // White Line In middle of Road
    context.beginPath();
    context.setLineDash([12, 12]);
    context.arc(centerX, centerY, roadradius, 0, Math.PI * 2);
    context.strokeStyle = "#fff"
    context.lineWidth = 2;
    context.stroke();
    context.setLineDash([]);
}

// Lets Add Some Cars!!

let cars = [];
let numcars = 20;
const maxspeed = 0.015;

function setupcars() {
    cars = [];
    for (let i = 0; i < numcars; i++) {
        let angle = (i / numcars) * Math.PI * 2;
        cars.push({
            angle: angle,
            speed: maxspeed
        });
    }
}

function drawcars() {
    for (let i = 0; i < cars.length; i++) {
        let car = cars[i];
        let x = centerX + Math.cos(car.angle) * roadradius; //Love Mathmatics (Yum emogi T-T)
        let y = centerY + Math.sin(car.angle) * roadradius;

        context.save();
        context.translate(x, y);
        context.rotate(car.angle);

        //Car Body!
        context.fillStyle = "#2ecc71"
        context.fillRect(-6, -11, 12, 22)


        //Car's WinShield At the front
        context.fillStyle = "#222";
        context.fillRect(-4, 2, 8, 5);

        context.restore();
    }
}


function update() {
    for (let i = 0; i < cars.length; i++) {
        cars[i].angle = (cars[i].angle + cars[i].speed) % (Math.PI * 2); // Math EveryWhere :)
    }
}
// Animation For The Carss !
function loop() {
    update();
    drawroad();
    drawcars();
    requestAnimationFrame(loop);
}

setupcars();
loop();