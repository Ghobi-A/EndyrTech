import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as T from "three";

// Project a twisted bundle of illuminated fibres. Each continuous strand
// winds around the same axis, with varying depth, radius and phase.
const vertexShader = `
uniform float time;
uniform float dpr;
varying vec3 tint;
void main(){
 float s=position.x, a=position.y, m=position.z;
 float pulse=time*.23;
 float v=a+2.*s+pulse;
 float w=.36+.075*sin(3.*s+pulse)+.028*sin(7.*a+3.*s);
 float r=.99+w*cos(v)*m+.108*sin(3.*s+.6+pulse);
 float h=.52*sin(2.*s+.65)+w*sin(v)*m+.09*cos(3.*s-pulse);
 vec3 p=vec3(r*cos(s),r*sin(s),h);
 float ray=.5+.5*cos(s*3.+a*2.+pulse);
 float bright=pow(ray,6.);
 vec4 mv=modelViewMatrix*vec4(p,1.);
 float depth=clamp((mv.z+5.8)*.62,.09,1.);
 float energy=(.19+.78*bright+.38*pow(.5+.5*sin(a*18.),6.))*(.53+1.43*depth);
 vec3 base=mix(vec3(.055,.20,.96),vec3(.43,.82,1.),bright*depth);
 tint=base*energy;
 #ifdef DUST
 tint=mix(vec3(.08,.23,.68),vec3(.6,.88,1.),ray)*(.22+.78*depth);
 gl_PointSize=(1.+2.5*pow(ray,4.))*dpr;
 #endif
 gl_Position=projectionMatrix*mv;
}`;
const fragmentShader = `
varying vec3 tint;
void main(){
 #ifdef DUST
 float alpha=1.-smoothstep(.08,.5,length(gl_PointCoord-.5));
 #else
 float alpha=.65;
 #endif
 gl_FragColor=vec4(tint,alpha);
}`;
function Fibres() {
  const group = useRef<T.Group>(null!);
  const objects = useMemo(() => {
    let seed = 81;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    return [false, true].map((dust) => {
      const coords: number[] = [];
      const tau = Math.PI * 2;
      if (dust) {
        for (let i = 0; i < 6900; i++)
          coords.push(tau * rand(), tau * rand(), 0.78 + rand() ** 3 * 1.55);
      } else {
        for (let i = 0; i < 215; i++) {
          const a = (tau * i) / 215;
          const m = 0.92 + 0.105 * Math.cos(6 * a) + rand() * 0.04;
          for (let j = 0; j < 480; j++)
            coords.push((j * tau) / 480, a, m, ((j + 1) * tau) / 480, a, m);
        }
      }
      const geom = new T.BufferGeometry();
      geom.setAttribute("position", new T.Float32BufferAttribute(coords, 3));
      const mat = new T.ShaderMaterial({
        vertexShader,
        fragmentShader,
        defines: dust ? { DUST: 1 } : {},
        uniforms: { time: { value: 0 }, dpr: { value: 1 } },
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
        depthTest: false,
      });
      return dust ? new T.Points(geom, mat) : new T.LineSegments(geom, mat);
    });
  }, []);
  useFrame(({ pointer, gl }, dt) => {
    const t = objects[0].material.uniforms.time.value + Math.min(dt, 0.045);
    for (const o of objects) {
      o.material.uniforms.time.value = t;
      o.material.uniforms.dpr.value = gl.getPixelRatio();
    }
    const g = group.current;
    g.rotation.x = T.MathUtils.lerp(
      g.rotation.x,
      0.51 + 0.11 * pointer.y,
      0.04,
    );
    g.rotation.y = T.MathUtils.lerp(
      g.rotation.y,
      -0.43 + 0.15 * pointer.x,
      0.04,
    );
    g.rotation.z = -0.2 + 0.14 * Math.sin(t * 0.19);
  });
  return (
    <group ref={group} rotation={[0.51, -0.43, -0.2]}>
      {objects.map((o) => (
        <primitive key={o.uuid} object={o} />
      ))}
    </group>
  );
}
export default function Sculpture({ active }: { active: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 37 }}
      dpr={[1, 1.65]}
      gl={{ alpha: true, premultipliedAlpha: false, antialias: true }}
      frameloop={active ? "always" : "demand"}
    >
      <Fibres />
    </Canvas>
  );
}
