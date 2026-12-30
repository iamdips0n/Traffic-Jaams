const canvas = document.getElementById("roadcanvas");
const context = canvas.getcontext("2d");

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

drawroad();