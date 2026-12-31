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

let cargap = 0.30;
const mingap = 0.15;
const acceleration = 0.00025;   // Dont you wonder where is clutch?
const brake = 0.0018;    // Its a Automatic Car, so no cluch :)
let reactiondelay = 10;
let calmmode = false;

function setupcars() {
    cars = [];
    for (let i = 0; i < numcars; i++) {
        let angle = (i / numcars) * Math.PI * 2;
        cars.push({
            angle: angle,
            speed: maxspeed,
            braking: false,
            gaphistory: [],
            forcebrake: 0
        });
    }
}

function drawcars() {
    for (let i = 0; i < cars.length; i++) {
        let car = cars[i];
        let x = centerX + Math.cos(car.angle) * roadradius; //Love Mathematics (Yum emogi T-T)
        let y = centerY + Math.sin(car.angle) * roadradius;

        let ratio = car.speed / maxspeed;
        let color = "#e74c3c"; // red color for traffic jam
        if (ratio > 0.7) {
            color = "#2ecc71" // green color for smooth traffic
        }
        else if (ratio > 0.3) {
            color = "#f39c12" // orange color for slower traffic
        }
        if (calmmode && i === 0) {
            color = "#3498db"   // our new blue car!!
        }

        context.save();
        context.translate(x, y);
        context.rotate(car.angle);

        //Car Body!
        context.fillStyle = color;
        context.fillRect(-6, -11, 12, 22)


        //Car's WinShield At the front
        context.fillStyle = "#222";
        context.fillRect(-4, 2, 8, 5);


        // red brake lights at back
        if (car.braking) {
            context.fillStyle = "#ff2e2e";
            context.fillRect(-5, -12, 3, 3);
            context.fillRect(2, -12, 3, 3);
        }

        if (car.forcebrake > 0) {
            context.beginPath();
            context.arc(0, 0, 18, 0, Math.PI * 2);
            context.strokeStyle = "#f1c40f";
            context.lineWidth = 3;
            context.stroke();
        }

        context.restore();
    }
}


function update() {
    for (let i = 0; i < cars.length; i++) {
        let car = cars[i];
        let frontcar = cars[(i + 1) % cars.length];

        let gap = frontcar.angle - car.angle;
        if (gap < 0) gap += Math.PI * 2;

        // remember recent Gaps For reaction de....lay!! (Dont know Why i wrote delay like that {Cry Emogi T-T})
        car.gaphistory.push(gap);
        while (car.gaphistory.length > reactiondelay + 1) {
            car.gaphistory.shift();
        }
        
        let seengap = car.gaphistory[0];

        if (calmmode && i === 0) {
            let calmmax = maxspeed * 0.90;
            let calmgap = 0.65;
            let targetspeed = calmmax;

            if (gap < mingap) {
                targetspeed = 0;
            }
            else if (gap < calmgap) {
                targetspeed = calmmax * ((gap - mingap) / (calmgap - mingap));
            }

            if (car.speed > targetspeed) {
                car.speed -= 0.0005;
                if (car.speed < targetspeed) car.speed = targetspeed;
                car.braking = true;
            }
            else {
                car.speed += 0.0003;
                if (car.speed > targetspeed) car.speed = targetspeed;
                car.braking = false;
            }
        }
        else {
                  // Pick the speed user wants
        let targetspeed = maxspeed;
        if (seengap < mingap) {
            targetspeed = 0;
        }

        else if (seengap < cargap) {
            targetspeed = maxspeed * ((seengap - mingap) / (cargap - mingap));
        }

        // fast braking system and slow acceleration
        if (car.speed > targetspeed) {
            car.speed -= brake;
            if (car.speed < targetspeed) car.speed = targetspeed;
            car.braking = true;
        }
        else {
            car.speed += acceleration;
            if (car.speed > targetspeed) car.speed = targetspeed;
            car.braking = false;
        }
    }

        // emergency stop so no cars overlap
        if (gap <= mingap) {
            car.speed = 0;
            car.braking = true;
        }

        if (car.forcebrake > 0) {
            car.forcebrake--;
            car.speed  = 0;
            car.braking = true;
        }
        
    }

    // move all cars forward
    for (let i = 0; i < cars.length; i++) {
        cars[i].angle = (cars[i].angle + cars[i].speed) % (Math.PI * 2);
    }

}

function updatestats() {
    let total = 0;
    for (let i = 0; i < cars.length; i++) {
        total += cars[i].speed;
    }

    let avg = total / cars.length;
    let kmh = Math.round((avg / maxspeed) * 60);

    document.getElementById("avgspeed").textContent = kmh + "km/h";
    let statusEl = document.getElementById("status");
    if (kmh >= 50) {
        statusEl.textContent = "Smooth Flow"
        statusEl.style.color ="#2ecc71"

    } else if (kmh >= 35) {
        statusEl.textContent = "Slowing Down";
        statusEl.style.color = "#f39c12"

    } else {
        statusEl.textContent = "jam!";
        statusEl.style.color = "#e74c3c";

    
    }
}

function loop () {
    update();
    drawroad();
    drawcars();
    updatestats();
    requestAnimationFrame(loop);
}


// Click On any Cars To apply its Brake
canvas.addEventListener("click", function (event) {
    let rect = canvas.getBoundingClientRect();
    let clickX = event.clientX - rect.left;
    let clickY = event.clientY - rect.top;

    for (let i = 0; i < cars.length; i++) {
        let x = centerX + Math.cos(cars[i].angle) * roadradius;   // Maths EveryWhere!!!!!
        let y = centerY + Math.sin(cars[i].angle) * roadradius;
        let dist = Math.hypot(clickX - x, clickY - y);

        if (dist < 22) {
            cars[i].forcebrake = 25;
            break;
        }
    }
})

document.getElementById("brakebtn").addEventListener("click", function () {
    if (cars.length > 0) {
        cars[0].forcebrake = 25;
    }
});

document.getElementById("resetbtn"). addEventListener("click", function () {
    
    setupcars();
});

document.getElementById("carsslider").addEventListener("input", function (event) {
    numcars = Number(event.target.value);
    document.getElementById("carsval").textContent = numcars;
    setupcars();
});

document.getElementById("delayslider").addEventListener("input", function (event) {
    reactiondelay = Number(event.target.value);
    document.getElementById("delayval").textContent = reactiondelay;
});

document.getElementById("gapslider").addEventListener("input", function (event) {
    cargap = Number(event.target.value);
    document.getElementById("gapval").textContent = cargap.toFixed(2);
});


const steps = [
    {
        title: "1. The Circular Highway Experiment",
        text: "In 2008, Physicists put 22 real drivers on a single lane circular track without any traffic lights and no way to get out. Right Now everyone is driving at the speed of 60km/h. Click Any Car (or hit 'Tap One Car's Brakes') and watch what happens!!" 
    },
    {
        title: "2. Why Doesn't The Jam Go Away?",
        text: "Notice how the red jam travels BACKWARD around the road while cars drive forward! Because humans react late and brake harder than they accelerate, every driver over-brakes slightly more than the one ahead. Try dragging Reaction Delay down to 0 below. "
    },
    {
        title: "3. Can Just ONE Calm Driver Fix It?",
        text: "Start a jam, then click 'calm car: off' to turn ONE car blue. Instead of slamming its brake, the blue car leaves a wide cushion ahead and moves steadily - absorbing the brake wave for all 20 cars!"
    },
    {
        title: "4. Your Turn - Sandbox Mode",
        text: "Play with the sliders below! Try 10 cars vs 28 cars, or max Reaction Delay vs 0. Real Takeaway: you dont need every car on a highway to be self driving - just 1 out of 20 calm drivers can dissolve a traffic jam!"
    }
];

let currentstep = 0;

function showstep() {
    document.getElementById("steptitle").textContent = steps[currentstep].title;
    document.getElementById("steptext").textContent = steps[currentstep].text;
    document.getElementById("stepcount").textContent = (currentstep + 1) + " / " + steps.length;
    document.getElementById("prevstep").disabled = (currentstep === 0);
    document.getElementById("nextstep").disabled = (currentstep === steps.length - 1);

}

document.getElementById("prevstep").addEventListener("click", function () {
    if (currentstep > 0) {
        currentstep--;
        showstep();
    }
});

document.getElementById("nextstep").addEventListener("click", function () {
    if (currentstep < steps.length - 1) {
        currentstep++;
        showstep();
    }
});

document.getElementById("calmbtn").addEventListener("click", function () {
    calmmode = !calmmode;
    let btn = document.getElementById("calmbtn");
    if (calmmode) {
        btn.textContent = "Calm Car: ON";
        btn.classList.add("active");
    }
    else {
        btn.textContent = "Calm Car: OFF";
        btn.classList.remove("active");
    }
});

showstep();


setupcars();
loop();