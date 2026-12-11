const modelVertexShader = '''#version 300 es
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
uniform mat4 uMvp;
uniform float uDepth;
out vec3 vNormal;

void main() {
  vNormal = aNormal;
  gl_Position = uMvp * vec4(aPosition.xy, aPosition.z * uDepth, 1.0);
}
''';

const modelFragmentShader = '''#version 300 es
precision highp float;
in vec3 vNormal;
out vec4 color;

void main() {
  vec3 normal = normalize(vNormal);
  float key = max(dot(normal, normalize(vec3(0.55, 0.85, 1.0))), 0.0);
  float fill = max(dot(normal, normalize(vec3(-0.8, -0.3, -0.5))), 0.0);
  color = vec4(vec3(0.27, 0.93, 0.68) * (0.32 + key * 0.66 + fill * 0.22), 1.0);
}
''';
