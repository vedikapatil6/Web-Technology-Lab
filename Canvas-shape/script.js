const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");
const shapeSelect = document.getElementById("shapeSelect");
const colorInput = document.getElementById("colorInput");
const lineWidthInput = document.getElementById("lineWidthInput");
const lineWidthValue = document.getElementById("lineWidthValue");
const clearBtn = document.getElementById("clearBtn");
const statusText = document.getElementById("statusText");

const drawnShapes = [];
let startPoint = null;

function fitCanvasToContainer() {
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.floor(rect.width);
  canvas.height = Math.floor(rect.height);
  redrawAllShapes();
}

function getCanvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  };
}

function drawShape(shapeData) {
  const { type, start, end, color, lineWidth } = shapeData;
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();

  if (type === "line") {
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
    return;
  }

  const width = end.x - start.x;
  const height = end.y - start.y;
  ctx.strokeRect(start.x, start.y, width, height);
}

function redrawAllShapes() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawnShapes.forEach(drawShape);
}

canvas.addEventListener("click", (event) => {
  const clickedPoint = getCanvasPoint(event);

  if (!startPoint) {
    startPoint = clickedPoint;
    statusText.textContent = "First point selected. Click second point.";
    return;
  }

  const shapeData = {
    type: shapeSelect.value,
    start: startPoint,
    end: clickedPoint,
    color: colorInput.value,
    lineWidth: Number(lineWidthInput.value)
  };

  drawnShapes.push(shapeData);
  drawShape(shapeData);

  startPoint = null;
  statusText.textContent = "Shape drawn. Click first point to start next shape.";
});

lineWidthInput.addEventListener("input", () => {
  lineWidthValue.textContent = `${lineWidthInput.value}px`;
});

clearBtn.addEventListener("click", () => {
  drawnShapes.length = 0;
  startPoint = null;
  redrawAllShapes();
  statusText.textContent = "Canvas cleared. Click first point to start.";
});

window.addEventListener("resize", fitCanvasToContainer);

fitCanvasToContainer();
