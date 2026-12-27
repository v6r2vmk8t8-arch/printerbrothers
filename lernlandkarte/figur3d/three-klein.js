// Auszug aus three.js: nur die Teile, die public/figur3d.js braucht.
// Neu bauen (nur bei einem Wechsel der three.js-Version oder wenn figur3d.js weitere Klassen braucht):
//   npm i --no-save three@0.188.0 esbuild
//   npx esbuild figur3d/three-klein.js --bundle --minify --format=iife --global-name=LK3 --legal-comments=inline --outfile=public/kit/three-klein.min.js
export {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, InstancedMesh,
  BufferGeometry, BufferAttribute, LatheGeometry, SphereGeometry, CylinderGeometry, TorusGeometry, ExtrudeGeometry, Shape,
  MeshStandardMaterial, MeshBasicMaterial, HemisphereLight, DirectionalLight,
  Vector2, Vector3, Quaternion, Matrix4, Euler, Color, PCFShadowMap, DoubleSide, DynamicDrawUsage
} from 'three';
