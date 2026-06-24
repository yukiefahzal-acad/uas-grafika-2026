// Setup Canvas Context
const canvas = document.getElementById('curveCanvas');
const ctx = canvas.getContext('2d');

// Setup Event Listeners
document.getElementById('btnParametric').addEventListener('click', drawParametricCurve);
document.getElementById('btnSpline').addEventListener('click', drawQuadraticSpline);
document.getElementById('btnClear').addEventListener('click', clearCanvas);

/**
 * Vertices Function
 */
function drawPoint(x, y, label, color = 'black') {
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2); 
    ctx.fillStyle = color;
    ctx.fill();
    ctx.closePath();

    // Label
    ctx.font = '14px Arial';
    ctx.fillStyle = 'black';
    ctx.fillText(label, x + 8, y - 8);
}

/**
 * Parametric Curve Function
 */
function drawParametricCurve() {
    ctx.beginPath();
    ctx.strokeStyle = 'blue'; 
    ctx.lineWidth = 2;

    let startX, startY, endX, endY;

    for (let t = 0; t <= 1; t += 0.01) {
        
        /* * MATEMATIKA KURVA PARAMETRIK
         * x(t) = 100 + 400t
         * y(t) = 300 - 250t + 180t^2
         */
        let x = 100 + 400 * t;
        let y = 300 - 250 * t + 180 * Math.pow(t, 2);

        if (t === 0) {
            ctx.moveTo(x, y);
            startX = x;
            startY = y;
        } else {
            ctx.lineTo(x, y);
        }

        if (t >= 0.99) {
            endX = x;
            endY = y;
        }
    }
    
    ctx.stroke();

    // Tampilkan titik awal dan akhir
    drawPoint(startX, startY, 'Start (t=0)', 'blue');
    drawPoint(endX, endY, 'End (t=1)', 'blue');
}

/**
 * Fungsi untuk menggambar Spline Non-Parametrik Kuadratik
 */
function drawQuadraticSpline() {
    // Define points P0, P1, P2
    const p0 = { x: 100, y: 300, label: 'P0' };
    const p1 = { x: 300, y: 120, label: 'P1' };
    const p2 = { x: 500, y: 300, label: 'P2' };

    // Gambar Garis Bantu P0-P1-P2
    ctx.beginPath();
    ctx.strokeStyle = 'lightgray';
    ctx.setLineDash([5, 5]); 
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
    ctx.setLineDash([]); 

    // Hitung dan Gambar Kurva Spline
    ctx.beginPath();
    ctx.strokeStyle = 'red'; 
    ctx.lineWidth = 2;

    // Hitung nilai y untuk setiap nilai x
    for (let x = p0.x; x <= p2.x; x++) {
        
        /* * MATEMATIKA INTERPOLASI LAGRANGE
         * P(x) = y0 * [(x-x1)(x-x2)] / [(x0-x1)(x0-x2)] 
         * + y1 * [(x-x0)(x-x2)] / [(x1-x0)(x1-x2)] 
         * + y2 * [(x-x0)(x-x1)] / [(x2-x0)(x2-x1)]
         */
        let L0 = ((x - p1.x) * (x - p2.x)) / ((p0.x - p1.x) * (p0.x - p2.x));
        let L1 = ((x - p0.x) * (x - p2.x)) / ((p1.x - p0.x) * (p1.x - p2.x));
        let L2 = ((x - p0.x) * (x - p1.x)) / ((p2.x - p0.x) * (p2.x - p1.x));
        
        let y = (p0.y * L0) + (p1.y * L1) + (p2.y * L2);

        if (x === p0.x) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.stroke();

    // Show 3 vertices P0, P1, P2
    drawPoint(p0.x, p0.y, p0.label, 'red');
    drawPoint(p1.x, p1.y, p1.label, 'red');
    drawPoint(p2.x, p2.y, p2.label, 'red');
}

/**
 * Clear Canvas Function
 */
function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}