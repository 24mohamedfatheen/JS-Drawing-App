const canvas = document.getElementById("smileyCanvas");
const context = canvas.getContext("2d");

const centerX = canvas.width / 2;
const centerY = canvas.height / 2;
const faceRadius = 145;

context.lineWidth = 6;
context.lineCap = "round";
context.lineJoin = "round";

// Draw the face.
context.beginPath();
context.arc(centerX, centerY, faceRadius, 0, Math.PI * 2);
context.fillStyle = "#ffd43b";
context.fill();
context.strokeStyle = "#b7791f";
context.stroke();

// Draw the eyes.
context.fillStyle = "#3b2f2f";
for (const eyeX of [centerX - 48, centerX + 48]) {
    context.beginPath();
    context.arc(eyeX, centerY - 38, 11, 0, Math.PI * 2);
    context.fill();
}

// Draw a small nose.
context.beginPath();
context.arc(centerX, centerY + 8, 8, 0, Math.PI * 2);
context.fillStyle = "#e9a23b";
context.fill();

// Draw the smile.
context.beginPath();
context.arc(centerX, centerY + 10, 78, 0.18 * Math.PI, 0.82 * Math.PI);
context.strokeStyle = "#3b2f2f";
context.lineWidth = 7;
context.stroke();
