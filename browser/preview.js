(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const sketch = $('sketch');
  const viewport = $('viewport');
  const sculptCanvas = $('sculpt-canvas');
  const sculptInk = sculptCanvas.getContext('2d');
  const sculptButton = $('sculpt');
  const doneSculpting = $('done-sculpting');
  const sculptTools = $('sculpt-tools');
  const brushSize = $('brush-size');
  const brushValue = $('brush-value');
  const sketchStatus = $('sketch-status');
  const modelStatus = $('model-status');
  const sample = $('sample');
  const clear = $('clear');
  const extrude = $('extrude');
  const depth = $('depth');
  const reset = $('reset');
  const save = $('export');
  const geometry = globalThis.pocketModeler;
  const ink = sketch.getContext('2d');

  function status(element, message = '', isError = false) {
    element.textContent = message;
    element.classList.toggle('error', isError);
  }

  if (!geometry || !ink) {
    status(sketchStatus, 'The sketch tools could not load. Open index.html with its companion files in a current browser.', true);
    return;
  }

  const sampleOutline = [
    [0.23, 0.22], [0.76, 0.22], [0.76, 0.43],
    [0.46, 0.43], [0.46, 0.78], [0.23, 0.78],
  ];
  let outline = [];
  let stroke = null;
  let draftMesh = null;
  let activeMesh = null;
  let outlineError = '';
  let renderer;
  let renderError = '';
  let sculpting = false;
  let sculptTool = 'push';
  let sculptStroke = null;
  let frame = 0;
  const home = { yaw: 0.52, pitch: 0.35, distance: 5.5 };
  const camera = { ...home };
  const pointers = new Map();
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const dist2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;

  function paintSketch() {
    const width = sketch.width;
    const height = sketch.height;
    ink.fillStyle = '#182330';
    ink.fillRect(0, 0, width, height);
    ink.beginPath();
    for (let i = 1; i < 16; i++) {
      const x = width * i / 16;
      const y = height * i / 16;
      ink.moveTo(x, 0);
      ink.lineTo(x, height);
      ink.moveTo(0, y);
      ink.lineTo(width, y);
    }
    ink.lineWidth = 1;
    ink.strokeStyle = '#2b3a4a';
    ink.stroke();

    const points = stroke?.points ?? outline;
    $('sketch-empty').hidden = points.length > 0;
    if (points.length === 0) return;
    const invalid = !stroke && outlineError;
    const color = invalid ? '#ffb4a9' : '#63e5b5';
    const [x, y] = points[0];
    ink.beginPath();
    ink.moveTo(x * width, y * height);
    for (const [px, py] of points.slice(1)) ink.lineTo(px * width, py * height);
    if ((!stroke || stroke.snapped) && points.length > 2) {
      ink.closePath();
      ink.fillStyle = `${color}26`;
      ink.fill();
    }
    ink.strokeStyle = color;
    ink.lineWidth = 4;
    ink.lineCap = 'round';
    ink.lineJoin = 'round';
    ink.stroke();
    ink.beginPath();
    ink.arc(x * width, y * height, 6, 0, 2 * Math.PI);
    ink.fillStyle = color;
    ink.fill();
  }

  function controls() {
    clear.disabled = outline.length === 0;
    extrude.disabled = !draftMesh || !!stroke;
    depth.disabled = save.disabled = !activeMesh;
    sculptButton.disabled = !activeMesh;
    reset.disabled = !activeMesh || !renderer;
    $('model-empty').hidden = !!activeMesh && !!renderer;
    $('model-empty').textContent = activeMesh && renderError
      ? '3D preview unavailable'
      : 'Your model will appear here';
  }

  function renderSoon() {
    if (!renderer || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      renderer.draw(activeMesh, Number(depth.value), camera);
    });
  }

  function commitSketch(points) {
    outline = points;
    const result = points.length ? geometry.createMesh(JSON.stringify(points.flat())) : null;
    outlineError = result?.error ?? '';
    draftMesh = result && !outlineError ? result : null;
    activeMesh = null;
    pointers.clear();
    status(sketchStatus, outlineError || (draftMesh ? 'Outline ready to extrude.' : ''), !!outlineError);
    status(modelStatus);
    controls();
    paintSketch();
    renderSoon();
    sculpting = false;
    updateSculptMode();
  }

  function updateSculptMode() {
    sculptCanvas.hidden = !sculpting;
    viewport.hidden = sculpting;
    sculptTools.hidden = !sculpting;
    doneSculpting.hidden = !sculpting;
    sculptButton.hidden = sculpting;
    if (sculpting) paintSculpt(outline, null);
  }

  function paintSculpt(points, brush) {
    const width = sculptCanvas.width, height = sculptCanvas.height;
    sculptInk.fillStyle = '#111923';
    sculptInk.fillRect(0, 0, width, height);
    sculptInk.strokeStyle = '#2b3a4a';
    sculptInk.lineWidth = 1;
    for (let i = 1; i < 16; i++) {
      const x = width * i / 16, y = height * i / 16;
      sculptInk.beginPath(); sculptInk.moveTo(x, 0); sculptInk.lineTo(x, height); sculptInk.stroke();
      sculptInk.beginPath(); sculptInk.moveTo(0, y); sculptInk.lineTo(width, y); sculptInk.stroke();
    }
    if (points.length) {
      sculptInk.beginPath();
      sculptInk.moveTo(points[0][0] * width, points[0][1] * height);
      for (const point of points.slice(1)) sculptInk.lineTo(point[0] * width, point[1] * height);
      sculptInk.closePath();
      sculptInk.fillStyle = '#63e5b526'; sculptInk.fill();
      sculptInk.strokeStyle = '#63e5b5'; sculptInk.lineWidth = 3; sculptInk.stroke();
    }
    if (brush) {
      const radius = Number(brushSize.value) / 100 * Math.min(width, height);
      sculptInk.beginPath(); sculptInk.arc(brush[0] * width, brush[1] * height, radius, 0, 2 * Math.PI);
      sculptInk.fillStyle = '#63e5b51a'; sculptInk.fill();
      sculptInk.strokeStyle = '#63e5b5'; sculptInk.lineWidth = 2; sculptInk.stroke();
    }
  }

  function sculptAt(points, brush) {
    const radius = Number(brushSize.value) / 100;
    const center = points.reduce((sum, p) => [sum[0] + p[0] / points.length, sum[1] + p[1] / points.length], [0, 0]);
    return points.map((point, i) => {
      const dx = point[0] - brush[0], dy = point[1] - brush[1];
      const distance = Math.hypot(dx, dy);
      if (distance >= radius) return point;
      const falloff = 1 - distance / radius, weight = falloff * falloff * 0.13;
      if (sculptTool === 'smooth') {
        const prev = points[(i - 1 + points.length) % points.length];
        const next = points[(i + 1) % points.length];
        return [point[0] + ((prev[0] + next[0]) / 2 - point[0]) * weight * 5,
          point[1] + ((prev[1] + next[1]) / 2 - point[1]) * weight * 5];
      }
      const length = Math.hypot(point[0] - center[0], point[1] - center[1]);
      if (length < 1e-6) return point;
      const direction = sculptTool === 'push' ? 1 : -1;
      return [point[0] + direction * (point[0] - center[0]) / length * weight,
        point[1] + direction * (point[1] - center[1]) / length * weight];
    });
  }

  function sculptPoint(event) {
    const bounds = sculptCanvas.getBoundingClientRect();
    return [clamp((event.clientX - bounds.left) / bounds.width, 0, 1),
      clamp((event.clientY - bounds.top) / bounds.height, 0, 1)];
  }

  sculptButton.addEventListener('click', () => {
    if (!activeMesh) return;
    sculpting = true;
    updateSculptMode();
  });
  doneSculpting.addEventListener('click', () => { sculpting = false; updateSculptMode(); });
  document.querySelectorAll('[data-tool]').forEach(button => button.addEventListener('click', () => {
    sculptTool = button.dataset.tool;
    document.querySelectorAll('[data-tool]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  }));
  brushSize.addEventListener('input', () => {
    brushValue.value = `${brushSize.value}%`;
    if (sculpting) paintSculpt(outline, null);
  });
  sculptCanvas.addEventListener('pointerdown', event => {
    if (!sculpting || sculptStroke || event.button !== 0) return;
    sculptStroke = { pointer: event.pointerId, points: outline.map(point => [...point]) };
    sculptCanvas.setPointerCapture(event.pointerId);
    const brush = sculptPoint(event);
    sculptStroke.points = sculptAt(sculptStroke.points, brush);
    paintSculpt(sculptStroke.points, brush);
  });
  sculptCanvas.addEventListener('pointermove', event => {
    if (event.pointerId !== sculptStroke?.pointer) return;
    const brush = sculptPoint(event);
    sculptStroke.points = sculptAt(sculptStroke.points, brush);
    paintSculpt(sculptStroke.points, brush);
  });
  function finishSculpt(event, cancelled) {
    if (event.pointerId !== sculptStroke?.pointer) return;
    const candidate = sculptStroke.points;
    sculptStroke = null;
    if (!cancelled) {
      const result = geometry.createMesh(JSON.stringify(candidate.flat()));
      if (result.error) status(modelStatus, 'That stroke crossed the outline. Try a smaller brush.', true);
      else {
        outline = candidate;
        activeMesh = result;
        status(modelStatus, 'Sculpt applied.');
        renderSoon();
      }
    }
    paintSculpt(outline, null);
  }
  sculptCanvas.addEventListener('pointerup', event => finishSculpt(event, false));
  sculptCanvas.addEventListener('pointercancel', event => finishSculpt(event, true));

  function locate(event, bounds) {
    return [clamp((event.clientX - bounds.left) / bounds.width, 0, 1),
      clamp((event.clientY - bounds.top) / bounds.height, 0, 1)];
  }

  function addSample(event, bounds) {
    if (stroke.snapped) return;
    const point = locate(event, bounds);
    const points = stroke.points;
    const fromStart = dist2(points[0], point);
    if (fromStart > 0.07 ** 2) stroke.leftStart = true;
    if (stroke.leftStart && points.length > 3 && fromStart < 0.023 ** 2) {
      stroke.snapped = true;
    } else if (points.length <= geometry.maxPoints && dist2(points.at(-1), point) >= 0.008 ** 2) {
      points.push(point);
    }
  }

  sketch.addEventListener('pointerdown', event => {
    if (stroke || event.button !== 0) return;
    const bounds = sketch.getBoundingClientRect();
    stroke = { pointer: event.pointerId, points: [locate(event, bounds)], leftStart: false, snapped: false };
    sketch.setPointerCapture(event.pointerId);
    controls();
    paintSketch();
  });
  sketch.addEventListener('pointermove', event => {
    if (event.pointerId !== stroke?.pointer) return;
    const bounds = sketch.getBoundingClientRect();
    const events = event.getCoalescedEvents?.();
    for (const sample of events?.length ? events : [event]) addSample(sample, bounds);
    paintSketch();
  });
  function finishSketch(event, cancelled) {
    if (event.pointerId !== stroke?.pointer) return;
    if (!cancelled) addSample(event, sketch.getBoundingClientRect());
    const points = stroke.points;
    stroke = null;
    if (!cancelled && points.length > 1) commitSketch(points);
    else {
      controls();
      paintSketch();
    }
  }
  sketch.addEventListener('pointerup', event => finishSketch(event, false));
  sketch.addEventListener('pointercancel', event => finishSketch(event, true));
  sketch.addEventListener('lostpointercapture', event => finishSketch(event, true));
  sample.addEventListener('click', () => commitSketch(sampleOutline));
  clear.addEventListener('click', () => commitSketch([]));

  extrude.addEventListener('click', () => {
    if (!draftMesh) return;
    activeMesh = draftMesh;
    Object.assign(camera, home);
    if (renderer === undefined) {
      try {
        renderer = makeRenderer(viewport, geometry);
      } catch (error) {
        console.warn(error);
        renderer = null;
        renderError = 'WebGL 2 is unavailable. You can still download the model.';
      }
    }
    controls();
    status(modelStatus, renderError || 'Model ready.', !!renderError);
    renderSoon();
    if (matchMedia('(max-width: 43rem)').matches) $('model').scrollIntoView({ block: 'start' });
  });

  depth.addEventListener('input', () => {
    $('depth-value').value = Number(depth.value).toFixed(2);
    renderSoon();
  });
  reset.addEventListener('click', () => {
    Object.assign(camera, home);
    renderSoon();
  });
  save.addEventListener('click', () => {
    if (!activeMesh) return;
    const file = new Blob([activeMesh.toObj(Number(depth.value))], { type: 'text/plain' });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pocket-model.obj';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  const canOrbit = () => !!activeMesh && !!renderer;
  const span = () => Math.sqrt(dist2(...pointers.values()));
  function zoom(multiplier) {
    camera.distance = clamp(camera.distance * multiplier, 2.7, 12);
  }
  viewport.addEventListener('pointerdown', event => {
    if (!canOrbit() || event.button !== 0 || pointers.size === 2) return;
    pointers.set(event.pointerId, [event.clientX, event.clientY]);
    viewport.setPointerCapture(event.pointerId);
  });
  viewport.addEventListener('pointermove', event => {
    const previous = pointers.get(event.pointerId);
    if (!previous) return;
    const pinching = pointers.size === 2;
    const oldSpan = pinching ? span() : 0;
    pointers.set(event.pointerId, [event.clientX, event.clientY]);
    if (pinching) {
      const newSpan = span();
      if (oldSpan > 0 && newSpan > 0) zoom(oldSpan / newSpan);
    } else {
      camera.yaw -= (event.clientX - previous[0]) * 0.012;
      camera.pitch = clamp(camera.pitch + (event.clientY - previous[1]) * 0.012, -1.4, 1.4);
    }
    renderSoon();
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    viewport.addEventListener(type, event => pointers.delete(event.pointerId));
  }
  viewport.addEventListener('wheel', event => {
    if (!canOrbit()) return;
    event.preventDefault();
    const scale = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 0.04 : 0.001;
    zoom(Math.exp(event.deltaY * scale));
    renderSoon();
  }, { passive: false });
  viewport.addEventListener('keydown', event => {
    if (!canOrbit()) return;
    switch (event.key) {
      case 'ArrowLeft': camera.yaw -= 0.12; break;
      case 'ArrowRight': camera.yaw += 0.12; break;
      case 'ArrowUp': camera.pitch = clamp(camera.pitch + 0.12, -1.4, 1.4); break;
      case 'ArrowDown': camera.pitch = clamp(camera.pitch - 0.12, -1.4, 1.4); break;
      case '+': case '=': zoom(0.9); break;
      case '-': zoom(1.1); break;
      default: return;
    }
    event.preventDefault();
    renderSoon();
  });

  sample.disabled = false;
  paintSketch();

  function makeRenderer(canvas, api) {
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: true });
    if (!gl) throw new Error('Could not create a WebGL 2 context');
    function compile(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const log = gl.getShaderInfoLog(shader);
        gl.deleteShader(shader);
        throw new Error(log);
      }
      return shader;
    }
    const program = gl.createProgram();
    const vertex = compile(gl.VERTEX_SHADER, api.vertexShader);
    const fragment = compile(gl.FRAGMENT_SHADER, api.fragmentShader);
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
    gl.enable(gl.DEPTH_TEST);
    gl.useProgram(program);
    gl.clearColor(0.067, 0.10, 0.14, 1);
    const mvp = gl.getUniformLocation(program, 'uMvp');
    const extrusion = gl.getUniformLocation(program, 'uDepth');
    const matrix = new Float32Array(16);
    let uploaded;

    return {
      draw(mesh, depth, { yaw, pitch, distance }) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        if (!mesh) return;
        if (uploaded !== mesh) {
          gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);
          uploaded = mesh;
        }

        // Orbit view followed by perspective projection, in column-major order.
        const sx = Math.sin(yaw), cx = Math.cos(yaw);
        const sy = Math.sin(pitch), cy = Math.cos(pitch);
        const focal = 1 / Math.tan(21 * Math.PI / 180);
        const near = 0.1, far = 50;
        const z = -(far + near) / (far - near);
        const tz = -2 * far * near / (far - near);
        matrix.set([
          focal * cx, -focal * sx * sy, z * sx * cy, -sx * cy,
          0, focal * cy, z * sy, -sy,
          -focal * sx, -focal * cx * sy, z * cx * cy, -cx * cy,
          0, 0, tz - z * distance, distance,
        ]);
        gl.uniformMatrix4fv(mvp, false, matrix);
        gl.uniform1f(extrusion, depth);
        gl.drawArrays(gl.TRIANGLES, 0, mesh.vertices.length / 6);
      },
    };
  }
})();
