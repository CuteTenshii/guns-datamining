"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [9676], {
    69676: (e, t, i) => {
      i.r(t), i.d(t, {
        default: () => f
      });
      var o = i(95155),
        n = i(12115),
        a = i(97650),
        r = i(29625);
      let l = `
precision highp float;
precision highp int;
attribute vec3 position;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

attribute vec4 mouse;
attribute vec2 aFront;
attribute float random;

uniform vec2 resolution;
uniform float pixelRatio;
uniform float timestamp;

uniform float size;
uniform float minSize;
uniform float speed;
uniform float far;
uniform float spread;
uniform float maxSpread;
uniform float maxZ;
uniform float maxDiff;
uniform float diffPow;

varying float vProgress;
varying float vRandom;
varying float vDiff;
varying float vSpreadLength;
varying float vPositionZ;

float cubicOut(float t) {
  float f = t - 1.0;
  return f * f * f + 1.0;
}

const float PI = 3.1415926;
const float PI2 = PI * 2.;

void main () {
  float progress = clamp((timestamp - mouse.z) * speed, 0., 1.);
  progress *= step(0., mouse.x);

  float startX = mouse.x - resolution.x / 2.;
  float startY = mouse.y - resolution.y / 2.;
  vec3 startPosition = vec3(startX, startY, random);

  float diff = clamp(mouse.w / maxDiff, 0., 1.);
  diff = pow(diff, diffPow);

  vec3 cPosition = position * 2. - 1.;

  float radian = cPosition.x * PI2 - PI;
  vec2 xySpread = vec2(cos(radian), sin(radian)) * spread * mix(1., maxSpread, diff) * cPosition.y;

  vec3 endPosition = startPosition;
  endPosition.xy += xySpread;
  endPosition.xy -= aFront * far * random;
  endPosition.z += cPosition.z * maxZ * (pixelRatio > 1. ? 1.2 : 1.);

  float positionProgress = cubicOut(progress * random);
  vec3 currentPosition = mix(startPosition, endPosition, positionProgress);

  vProgress = progress;
  vRandom = random;
  vDiff = diff;
  vSpreadLength = cPosition.y;
  vPositionZ = position.z;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(currentPosition, 1.);
  gl_PointSize = max(currentPosition.z * size * diff * pixelRatio, minSize * (pixelRatio > 1. ? 1.3 : 1.));
}
`,
        s = `
precision highp float;
precision highp int;

uniform float fadeSpeed;
uniform float shortRangeFadeSpeed;
uniform float minFlashingSpeed;
uniform float blur;
uniform vec3 color;

varying float vProgress;
varying float vRandom;
varying float vDiff;
varying float vSpreadLength;
varying float vPositionZ;

highp float random(vec2 co)
{
    highp float a = 12.9898;
    highp float b = 78.233;
    highp float c = 43758.5453;
    highp float dt= dot(co.xy ,vec2(a,b));
    highp float sn= mod(dt,3.14);
    return fract(sin(sn) * c);
}

float quadraticIn(float t) {
  return t * t;
}

#ifndef HALF_PI
#define HALF_PI 1.5707963267948966
#endif

float sineOut(float t) {
  return sin(t * HALF_PI);
}

void main(){
  vec2 p = gl_PointCoord * 2. - 1.;
  float len = length(p);

  float cRandom = random(vec2(vProgress * mix(minFlashingSpeed, 1., vRandom)));
  cRandom = mix(0.3, 2., cRandom);

  float cBlur = blur * mix(1., 0.3, vPositionZ);
  float shape = smoothstep(1. - cBlur, 1. + cBlur, (1. - cBlur) / len);
  shape *= mix(0.5, 1., vRandom);

  if (shape == 0.) discard;

  float darkness = mix(0.1, 1., vPositionZ);

  float alphaProgress = vProgress * fadeSpeed * mix(2.5, 1., pow(vDiff, 0.6));
  alphaProgress *= mix(shortRangeFadeSpeed, 1., sineOut(vSpreadLength) * quadraticIn(vDiff));
  float alpha = 1. - min(alphaProgress, 1.);
  alpha *= cRandom * vDiff;

  gl_FragColor = vec4(color * darkness * cRandom, shape * alpha);
}
`;

      function f({
        className: e = "",
        starColor: t = "#aa8558",
        size: i = .05,
        minSize: d = 1,
        speed: u = .002,
        fadeSpeed: c = 1.1,
        shortRangeFadeSpeed: m = 1.3,
        minFlashingSpeed: p = .1,
        spread: v = 7,
        maxSpread: h = 5,
        maxZ: g = 100,
        blur: w = 1,
        far: x = 10,
        maxDiff: P = 100,
        diffPow: H = .24,
        scoped: S = !1
      }) {
        let R = (0, n.useRef)(null),
          y = (0, n.useRef)(null),
          b = (0, n.useRef)(null);
        return (0, n.useEffect)(() => {
          b.current?.value.set(t)
        }, [t]), (0, n.useEffect)(() => {
          if (!R.current || !y.current) return;
          let e = R.current.clientWidth || window.innerWidth,
            o = R.current.clientHeight || window.innerHeight;
          if (!e || !o) return;
          let n = 800 * (S ? 96 : 160),
            f = 0,
            F = !0,
            I = -1 / 0,
            z = Math.min(window.devicePixelRatio || 1, 2),
            L = {
              clientWidth: e,
              clientHeight: o,
              clientHalfWidth: e / 2,
              clientHalfHeight: o / 2,
              resolution: new a.I9Y(e, o),
              pixelRatio: z,
              mouseI: 0,
              timestamp: 0,
              rate: 1
            },
            M = 180 / Math.PI * Math.atan(o / 2 / 5e3) * 2,
            A = new r.WebGLRenderer({
              canvas: y.current,
              antialias: 1 === z,
              alpha: !0
            });
          A.setPixelRatio(L.pixelRatio), A.setClearColor(0, 0), A.setSize(e, o);
          let E = new a.ubm(M, e / o, .1, 1e4);
          E.position.set(0, 0, 5e3), E.updateProjectionMatrix();
          let W = new a.Z58,
            _ = {
              resolution: {
                value: L.resolution
              },
              pixelRatio: {
                value: L.pixelRatio
              },
              timestamp: {
                value: 0
              },
              color: {
                value: new a.Q1f(t)
              },
              size: {
                value: i
              },
              minSize: {
                value: d
              },
              speed: {
                value: u
              },
              fadeSpeed: {
                value: c
              },
              shortRangeFadeSpeed: {
                value: m
              },
              minFlashingSpeed: {
                value: p
              },
              spread: {
                value: v
              },
              maxSpread: {
                value: h
              },
              maxZ: {
                value: g
              },
              blur: {
                value: w
              },
              far: {
                value: x
              },
              maxDiff: {
                value: P
              },
              diffPow: {
                value: H
              }
            };
          b.current = _.color;
          let C = new a.LoY,
            D = new Float32Array(3 * n),
            Z = new Float32Array(4 * n),
            k = new Float32Array(2 * n),
            T = new Float32Array(n);
          for (let e = 0; e < n; e++) D[3 * e] = Math.random(), D[3 * e + 1] = Math.random(), D[3 * e + 2] = Math.random(), Z[4 * e] = -1, Z[4 * e + 1] = -1, T[e] = Math.random();
          C.setAttribute("position", new a.THS(D, 3)), C.setAttribute("mouse", new a.THS(Z, 4)), C.setAttribute("aFront", new a.THS(k, 2)), C.setAttribute("random", new a.THS(T, 1));
          let Y = new a.D$Q({
              uniforms: _,
              vertexShader: l,
              fragmentShader: s,
              transparent: !0,
              depthTest: !1,
              blending: a.EZo
            }),
            j = new a.ONl(C, Y);
          j.frustumCulled = !1, W.add(j);
          let O = C.attributes.mouse,
            q = C.attributes.aFront,
            B = O.array,
            X = q.array,
            N = !1,
            U = 0,
            Q = 0,
            V = (e, t) => {
              let i = e * L.rate + L.clientHalfWidth,
                o = L.clientHeight - (t * L.rate + L.clientHalfHeight),
                a = N ? i - U : 0,
                r = N ? o - Q : 0,
                l = Math.sqrt(a * a + r * r),
                s = l > 0 ? a / l : 0,
                f = l > 0 ? r / l : 0;
              for (let e = 0; e < 800; e++) {
                let t = (L.mouseI + e) % n,
                  d = 4 * t,
                  u = 2 * t,
                  c = e / 800;
                B[d] = N ? U + a * c : i, B[d + 1] = N ? Q + r * c : o, B[d + 2] = L.timestamp, B[d + 3] = l, X[u] = s, X[u + 1] = f
              }
              for (let e of (N = !0, U = i, Q = o, I = performance.now(), [O, q])) e.updateRanges.length > 32 ? e.clearUpdateRanges() : e.addUpdateRange(L.mouseI * e.itemSize, 800 * e.itemSize), e.needsUpdate = !0;
              L.mouseI = (L.mouseI + 800) % n
            },
            G = e => {
              if (S && R.current) {
                let t = R.current.getBoundingClientRect();
                V(e.clientX - t.left - L.clientHalfWidth, e.clientY - t.top - L.clientHalfHeight);
                return
              }
              "touch" !== e.pointerType && V(e.clientX - L.clientHalfWidth, e.clientY - L.clientHalfHeight)
            },
            $ = e => {
              e.touches[0] && V(e.touches[0].clientX - L.clientHalfWidth, e.touches[0].clientY - L.clientHalfHeight)
            },
            J = () => {
              if (!R.current) return;
              let t = R.current.clientWidth || window.innerWidth,
                i = R.current.clientHeight || window.innerHeight;
              t && i && (L.rate = 1 / (i / o) * Math.min(t / e, 1), L.clientWidth = t, L.clientHeight = i, L.clientHalfWidth = t / 2, L.clientHalfHeight = i / 2, L.resolution.set(t, i), E.aspect = t / i, E.updateProjectionMatrix(), A.setSize(t, i))
            },
            K = new IntersectionObserver(([e]) => {
              F = e.isIntersecting
            }, {
              threshold: 0
            });
          K.observe(R.current);
          let ee = performance.now(),
            et = e => {
              L.timestamp = e - ee, F && e - I < 650 && (_.timestamp.value = L.timestamp, A.render(W, E)), f = requestAnimationFrame(et)
            },
            ei = S && R.current ? R.current : window;
          return ei.addEventListener("pointermove", G), S || window.addEventListener("touchmove", $, {
            passive: !0
          }), window.addEventListener("resize", J), f = requestAnimationFrame(et), () => {
            K.disconnect(), cancelAnimationFrame(f), ei.removeEventListener("pointermove", G), window.removeEventListener("touchmove", $), window.removeEventListener("resize", J), b.current = null, W.remove(j), C.dispose(), Y.dispose(), A.dispose();
            let e = A.domElement;
            setTimeout(() => {
              e.isConnected || A.forceContextLoss()
            }, 0)
          }
        }, [i, d, u, c, m, p, v, h, g, w, x, P, H, S]), (0, o.jsx)("div", {
          ref: R,
          className: e,
          style: {
            position: S ? "absolute" : "fixed",
            inset: 0,
            pointerEvents: "none",
            overflow: "hidden",
            zIndex: 0x7fffffff
          },
          children: (0, o.jsx)("canvas", {
            ref: y,
            style: {
              display: "block",
              width: "100%",
              height: "100%"
            }
          })
        })
      }
    }
  }
]);