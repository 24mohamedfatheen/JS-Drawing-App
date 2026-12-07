# Ex07 Smiley Drawing using HTML5 Canvas
## Date:7/12/2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
### `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Smiley Face Drawing</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <main class="drawing-card">
        <h1>Smiley Face</h1>
        <p>Drawn with HTML5 Canvas and JavaScript</p>
        <canvas id="smileyCanvas" width="360" height="360" aria-label="A smiling yellow face"></canvas>
    </main>
    <script src="script.js"></script>
</body>
</html>
```

### `style.css`

```css
* {
    box-sizing: border-box;
}

body {
    min-height: 100vh;
    margin: 0;
    display: grid;
    place-items: center;
    padding: 24px;
    background: linear-gradient(135deg, #fff7cc, #ffd8a8);
    color: #3b2f2f;
    font-family: Arial, Helvetica, sans-serif;
}

.drawing-card {
    width: min(100%, 480px);
    padding: 28px;
    border-radius: 20px;
    background: #ffffff;
    text-align: center;
    box-shadow: 0 16px 40px rgba(80, 55, 20, 0.16);
}

h1 {
    margin: 0 0 8px;
    color: #b45309;
}

p {
    margin: 0 0 20px;
    color: #6b6258;
}

canvas {
    display: block;
    width: min(100%, 360px);
    height: auto;
    margin: 0 auto;
}
```

### `script.js`

```javascript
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

// Draw the nose.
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
```


## OUTPUT
![alt text](image.png)


## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
