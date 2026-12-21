"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [5802, 9676], {
    5802: (e, t, i) => {
      i.r(t), i.d(t, {
        default: () => q
      });
      var r = i(95155),
        n = i(12115),
        o = i(99353),
        l = i(54658),
        a = i(69676);
      let s = null;

      function c(e, t, i) {
        let r = e / 650;
        return {
          x: t / 2 + Math.cos(r) * t * .36,
          y: i / 2 + Math.sin(1.6 * r) * i * .28
        }
      }

      function d(e, t) {
        let i = new IntersectionObserver(e => t(e[e.length - 1].isIntersecting));
        return i.observe(e), () => i.disconnect()
      }
      let h = new Set,
        f = 0;

      function u(e) {
        f = 0, h.forEach(t => {
          if (!t.visible) return;
          let i = t.el.getBoundingClientRect(),
            r = c(e - t.t0, i.width, i.height);
          t.x = i.left + r.x, t.y = i.top + r.y, t.t = e - t.t0
        }), h.forEach(e => {
          e.visible && e.onPoint(e.x, e.y, e.t)
        }), h.size && (f = requestAnimationFrame(u))
      }

      function m(e, t) {
        let i = {
            el: e,
            onPoint: t,
            t0: performance.now(),
            x: 0,
            y: 0,
            t: 0,
            visible: !0
          },
          r = d(e, e => {
            i.visible = e
          });
        return h.add(i), f || (f = requestAnimationFrame(u)), () => {
          r(), h.delete(i), !h.size && f && (cancelAnimationFrame(f), f = 0)
        }
      }
      let v = {
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        backgroundImage: "radial-gradient(#ffffff0d 1px, transparent 1px)",
        backgroundSize: "14px 14px"
      };

      function g({
        effect: e,
        color: t
      }) {
        let i = (0, n.useRef)(null),
          [o, a] = (0, n.useState)(!1);
        return (0, n.useEffect)(() => {
          let r = i.current;
          if (!r) return;
          let n = !1,
            o = null,
            l = null;
          return (window.cursoreffects ? Promise.resolve(window.cursoreffects) : s || (s = new Promise(e => {
            let t = document.querySelector('script[data-cursor-lib="true"]');
            t || ((t = document.createElement("script")).src = "https://assets.guns.lol/cursor-effects.js", t.dataset.cursorLib = "true", t.async = !0, document.head.appendChild(t));
            let i = t;
            i.addEventListener("load", () => e(window.cursoreffects ?? null), {
              once: !0
            }), i.addEventListener("error", () => {
              i.remove(), s = null, e(null)
            }, {
              once: !0
            })
          }))).then(i => {
            if (!n && (a(!0), i)) {
              try {
                "bubbles" === e ? o = new i.bubbleCursor({
                  element: r,
                  color: [t]
                }) : "dot" === e ? o = new i.followingDotCursor({
                  element: r,
                  color: [t]
                }) : "snowflakes" === e ? o = new i.snowflakeCursor({
                  element: r,
                  color: [t]
                }) : "particles" === e ? o = new i.fairyDustCursor({
                  element: r,
                  colors: [t]
                }) : "ghost" === e && (o = new i.trailingCursor({
                  element: r,
                  particles: 15,
                  rate: .6
                }))
              } catch {
                o = null
              }
              l = m(r, (e, t) => {
                r.dispatchEvent(new MouseEvent("mousemove", {
                  clientX: e,
                  clientY: t,
                  bubbles: !1
                }))
              })
            }
          }), () => {
            n = !0, l?.();
            try {
              o?.destroy?.()
            } catch {}
            r.replaceChildren()
          }
        }, [e, t]), (0, r.jsxs)(r.Fragment, {
          children: [!o && (0, r.jsx)(l.A, {}), (0, r.jsx)("div", {
            ref: i,
            style: {
              ...v,
              position: "absolute"
            }
          })]
        })
      }
      let w = {
          idle: [
            [-3, -3]
          ],
          alert: [
            [-7, -3]
          ],
          N: [
            [-1, -2],
            [-1, -3]
          ],
          NE: [
            [0, -2],
            [0, -3]
          ],
          E: [
            [-3, 0],
            [-3, -1]
          ],
          SE: [
            [-5, -1],
            [-5, -2]
          ],
          S: [
            [-6, -3],
            [-7, -2]
          ],
          SW: [
            [-5, -3],
            [-6, -1]
          ],
          W: [
            [-4, -2],
            [-4, -3]
          ],
          NW: [
            [-1, 0],
            [-1, -1]
          ]
        },
        p = new Map;

      function x({
        color: e
      }) {
        let t = (0, n.useRef)(null),
          i = (0, n.useRef)(null);
        return (0, n.useEffect)(() => {
          var r;
          let n, o = t.current,
            l = i.current;
          if (!o || !l) return;
          let a = !1;
          (!(n = p.get(e)) && (p.size >= 8 && p.delete(p.keys().next().value), r = e, n = new Promise(e => {
            let t = "/oneko.gif";
            if (!/^#[0-9a-f]{6}$/i.test(r)) return e(t);
            let i = parseInt(r.slice(1), 16),
              n = {
                r: i >> 16 & 255,
                g: i >> 8 & 255,
                b: 255 & i
              },
              o = new Image;
            o.crossOrigin = "anonymous", o.onload = () => {
              try {
                let i = document.createElement("canvas");
                i.width = o.width, i.height = o.height;
                let r = i.getContext("2d");
                if (!r) return e(t);
                r.drawImage(o, 0, 0);
                let l = r.getImageData(0, 0, i.width, i.height),
                  a = l.data,
                  s = (e, t) => Math.round(e * (.72 + .28 * t));
                for (let e = 0; e < a.length; e += 4) {
                  if (0 === a[e + 3] || !(a[e] > 235 && a[e + 1] > 235 && a[e + 2] > 235)) continue;
                  let t = (a[e] + a[e + 1] + a[e + 2]) / 765;
                  a[e] = s(n.r, t), a[e + 1] = s(n.g, t), a[e + 2] = s(n.b, t)
                }
                r.putImageData(l, 0, 0), e(i.toDataURL("image/png"))
              } catch {
                e(t)
              }
            }, o.onerror = () => e(t), o.src = t
          }), p.set(e, n)), n).then(e => {
            a || (l.style.backgroundImage = `url(${e})`)
          });
          let s = 40,
            h = 40,
            f = 0,
            u = 0,
            m = 0,
            v = 0,
            g = "",
            x = (e, t) => {
              let i = w[e][t % w[e].length],
                r = `${32*i[0]}px ${32*i[1]}px`;
              r !== g && (g = r, l.style.backgroundPosition = r)
            },
            j = performance.now(),
            q = o.clientWidth,
            T = o.clientHeight,
            b = new ResizeObserver(() => {
              q = o.clientWidth, T = o.clientHeight
            });
          b.observe(o);
          let M = !0,
            y = d(o, e => {
              M = e
            }),
            P = window.setInterval(() => {
              if (!M || document.hidden) return;
              let e = c(performance.now() - j, q, T);
              f = e.x, u = e.y, m += 1;
              let t = s - f,
                i = h - u,
                r = Math.sqrt(t * t + i * i);
              if (r < 5 || r < 24) {
                v += 1, x("idle", 0);
                return
              }
              if (v > 1) {
                x("alert", 0), v = Math.min(v, 7) - 1;
                return
              }
              let n = i / r > .5 ? "N" : "";
              x((n += (i / r < -.5 ? "S" : "") + (t / r > .5 ? "W" : "") + (t / r < -.5 ? "E" : "")) || "idle", m), s -= t / r * 5, h -= i / r * 5, s = Math.min(Math.max(16, s), q - 16), h = Math.min(Math.max(16, h), T - 16), l.style.left = `${s-16}px`, l.style.top = `${h-16}px`
            }, 100);
          return () => {
            a = !0, clearInterval(P), y(), b.disconnect()
          }
        }, [e]), (0, r.jsx)("div", {
          ref: t,
          style: v,
          children: (0, r.jsx)("div", {
            ref: i,
            style: {
              position: "absolute",
              left: 24,
              top: 24,
              width: 32,
              height: 32,
              imageRendering: "pixelated",
              backgroundImage: "url(/oneko.gif)",
              backgroundPosition: "-96px -96px"
            }
          })
        })
      }

      function j({
        color: e
      }) {
        let t = (0, n.useRef)(null);
        return (0, n.useEffect)(() => {
          let e = t.current,
            i = e?.firstElementChild;
          if (e && i) return m(e, (e, t) => {
            i.dispatchEvent(new PointerEvent("pointermove", {
              clientX: e,
              clientY: t
            }))
          })
        }, [e]), (0, r.jsx)("div", {
          ref: t,
          style: v,
          children: (0, r.jsx)(a.default, {
            scoped: !0,
            starColor: e
          })
        })
      }

      function q({
        effect: e,
        color: t
      }) {
        return "none" === e ? (0, r.jsx)(r.Fragment, {
          children: o.A.none
        }) : "cat" === e ? (0, r.jsx)(x, {
          color: t
        }) : "shooting_star" === e ? (0, r.jsx)(j, {
          color: t
        }) : (0, r.jsx)(g, {
          effect: e,
          color: t
        })
      }
    },
    69676: (e, t, i) => {
      i.r(t), i.d(t, {
        default: () => c
      });
      var r = i(95155),
        n = i(12115),
        o = i(97650),
        l = i(29625);
      let a = `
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

      function c({
        className: e = "",
        starColor: t = "#aa8558",
        size: i = .05,
        minSize: d = 1,
        speed: h = .002,
        fadeSpeed: f = 1.1,
        shortRangeFadeSpeed: u = 1.3,
        minFlashingSpeed: m = .1,
        spread: v = 7,
        maxSpread: g = 5,
        maxZ: w = 100,
        blur: p = 1,
        far: x = 10,
        maxDiff: j = 100,
        diffPow: q = .24,
        scoped: T = !1
      }) {
        let b = (0, n.useRef)(null),
          M = (0, n.useRef)(null),
          y = (0, n.useRef)(null);
        return (0, n.useEffect)(() => {
          y.current?.value.set(t)
        }, [t]), (0, n.useEffect)(() => {
          if (!b.current || !M.current) return;
          let e = b.current.clientWidth || window.innerWidth,
            r = b.current.clientHeight || window.innerHeight;
          if (!e || !r) return;
          let n = 800 * (T ? 96 : 160),
            c = 0,
            P = !0,
            L = -1 / 0,
            z = Math.min(window.devicePixelRatio || 1, 2),
            C = {
              clientWidth: e,
              clientHeight: r,
              clientHalfWidth: e / 2,
              clientHalfHeight: r / 2,
              resolution: new o.I9Y(e, r),
              pixelRatio: z,
              mouseI: 0,
              timestamp: 0,
              rate: 1
            },
            k = 180 / Math.PI * Math.atan(r / 2 / 5e3) * 2,
            S = new l.WebGLRenderer({
              canvas: M.current,
              antialias: 1 === z,
              alpha: !0
            });
          S.setPixelRatio(C.pixelRatio), S.setClearColor(0, 0), S.setSize(e, r);
          let R = new o.ubm(k, e / r, .1, 1e4);
          R.position.set(0, 0, 5e3), R.updateProjectionMatrix();
          let H = new o.Z58,
            E = {
              resolution: {
                value: C.resolution
              },
              pixelRatio: {
                value: C.pixelRatio
              },
              timestamp: {
                value: 0
              },
              color: {
                value: new o.Q1f(t)
              },
              size: {
                value: i
              },
              minSize: {
                value: d
              },
              speed: {
                value: h
              },
              fadeSpeed: {
                value: f
              },
              shortRangeFadeSpeed: {
                value: u
              },
              minFlashingSpeed: {
                value: m
              },
              spread: {
                value: v
              },
              maxSpread: {
                value: g
              },
              maxZ: {
                value: w
              },
              blur: {
                value: p
              },
              far: {
                value: x
              },
              maxDiff: {
                value: j
              },
              diffPow: {
                value: q
              }
            };
          y.current = E.color;
          let I = new o.LoY,
            B = new Float32Array(3 * n),
            F = new Float32Array(4 * n),
            A = new Float32Array(2 * n),
            W = new Float32Array(n);
          for (let e = 0; e < n; e++) B[3 * e] = Math.random(), B[3 * e + 1] = Math.random(), B[3 * e + 2] = Math.random(), F[4 * e] = -1, F[4 * e + 1] = -1, W[e] = Math.random();
          I.setAttribute("position", new o.THS(B, 3)), I.setAttribute("mouse", new o.THS(F, 4)), I.setAttribute("aFront", new o.THS(A, 2)), I.setAttribute("random", new o.THS(W, 1));
          let D = new o.D$Q({
              uniforms: E,
              vertexShader: a,
              fragmentShader: s,
              transparent: !0,
              depthTest: !1,
              blending: o.EZo
            }),
            V = new o.ONl(I, D);
          V.frustumCulled = !1, H.add(V);
          let Z = I.attributes.mouse,
            _ = I.attributes.aFront,
            N = Z.array,
            O = _.array,
            Y = !1,
            X = 0,
            $ = 0,
            U = (e, t) => {
              let i = e * C.rate + C.clientHalfWidth,
                r = C.clientHeight - (t * C.rate + C.clientHalfHeight),
                o = Y ? i - X : 0,
                l = Y ? r - $ : 0,
                a = Math.sqrt(o * o + l * l),
                s = a > 0 ? o / a : 0,
                c = a > 0 ? l / a : 0;
              for (let e = 0; e < 800; e++) {
                let t = (C.mouseI + e) % n,
                  d = 4 * t,
                  h = 2 * t,
                  f = e / 800;
                N[d] = Y ? X + o * f : i, N[d + 1] = Y ? $ + l * f : r, N[d + 2] = C.timestamp, N[d + 3] = a, O[h] = s, O[h + 1] = c
              }
              for (let e of (Y = !0, X = i, $ = r, L = performance.now(), [Z, _])) e.updateRanges.length > 32 ? e.clearUpdateRanges() : e.addUpdateRange(C.mouseI * e.itemSize, 800 * e.itemSize), e.needsUpdate = !0;
              C.mouseI = (C.mouseI + 800) % n
            },
            Q = e => {
              if (T && b.current) {
                let t = b.current.getBoundingClientRect();
                U(e.clientX - t.left - C.clientHalfWidth, e.clientY - t.top - C.clientHalfHeight);
                return
              }
              "touch" !== e.pointerType && U(e.clientX - C.clientHalfWidth, e.clientY - C.clientHalfHeight)
            },
            G = e => {
              e.touches[0] && U(e.touches[0].clientX - C.clientHalfWidth, e.touches[0].clientY - C.clientHalfHeight)
            },
            J = () => {
              if (!b.current) return;
              let t = b.current.clientWidth || window.innerWidth,
                i = b.current.clientHeight || window.innerHeight;
              t && i && (C.rate = 1 / (i / r) * Math.min(t / e, 1), C.clientWidth = t, C.clientHeight = i, C.clientHalfWidth = t / 2, C.clientHalfHeight = i / 2, C.resolution.set(t, i), R.aspect = t / i, R.updateProjectionMatrix(), S.setSize(t, i))
            },
            K = new IntersectionObserver(([e]) => {
              P = e.isIntersecting
            }, {
              threshold: 0
            });
          K.observe(b.current);
          let ee = performance.now(),
            et = e => {
              C.timestamp = e - ee, P && e - L < 650 && (E.timestamp.value = C.timestamp, S.render(H, R)), c = requestAnimationFrame(et)
            },
            ei = T && b.current ? b.current : window;
          return ei.addEventListener("pointermove", Q), T || window.addEventListener("touchmove", G, {
            passive: !0
          }), window.addEventListener("resize", J), c = requestAnimationFrame(et), () => {
            K.disconnect(), cancelAnimationFrame(c), ei.removeEventListener("pointermove", Q), window.removeEventListener("touchmove", G), window.removeEventListener("resize", J), y.current = null, H.remove(V), I.dispose(), D.dispose(), S.dispose();
            let e = S.domElement;
            setTimeout(() => {
              e.isConnected || S.forceContextLoss()
            }, 0)
          }
        }, [i, d, h, f, u, m, v, g, w, p, x, j, q, T]), (0, r.jsx)("div", {
          ref: b,
          className: e,
          style: {
            position: T ? "absolute" : "fixed",
            inset: 0,
            pointerEvents: "none",
            overflow: "hidden",
            zIndex: 0x7fffffff
          },
          children: (0, r.jsx)("canvas", {
            ref: M,
            style: {
              display: "block",
              width: "100%",
              height: "100%"
            }
          })
        })
      }
    },
    99353: (e, t, i) => {
      i.d(t, {
        A: () => n
      });
      var r = i(95155);
      i(12115);
      let n = {
        image: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "0 0 24 24",
          children: (0, r.jsx)("path", {
            fill: "currentColor",
            d: "M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21zm2-4h10q.3 0 .45-.275t-.05-.525l-2.75-3.675q-.15-.2-.4-.2t-.4.2L11.25 16L9.4 13.525q-.15-.2-.4-.2t-.4.2l-2 2.675q-.2.25-.05.525T7 17"
          })
        }),
        deleteFile: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "0 0 24 24",
          children: (0, r.jsx)("path", {
            fill: "none",
            stroke: "currentColor",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "2",
            d: "m7 7l10 10M7 17L17 7"
          })
        }),
        audio: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "0 0 512 512",
          id: "ignore",
          children: (0, r.jsx)("path", {
            id: "ignore",
            d: "M406.3 48.2c-4.7.9-202 39.2-206.2 40-4.2.8-8.1 3.6-8.1 8v240.1c0 1.6-.1 7.2-2.4 11.7-3.1 5.9-8.5 10.2-16.1 12.7-3.3 1.1-7.8 2.1-13.1 3.3-24.1 5.4-64.4 14.6-64.4 51.8 0 31.1 22.4 45.1 41.7 47.5 2.1.3 4.5.7 7.1.7 6.7 0 36-3.3 51.2-13.2 11-7.2 24.1-21.4 24.1-47.8V190.5c0-3.8 2.7-7.1 6.4-7.8l152-30.7c5-1 9.6 2.8 9.6 7.8v130.9c0 4.1-.2 8.9-2.5 13.4-3.1 5.9-8.5 10.2-16.2 12.7-3.3 1.1-8.8 2.1-14.1 3.3-24.1 5.4-64.4 14.5-64.4 51.7 0 33.7 25.4 47.2 41.8 48.3 6.5.4 11.2.3 19.4-.9s23.5-5.5 36.5-13c17.9-10.3 27.5-26.8 27.5-48.2V55.9c-.1-4.4-3.8-8.9-9.8-7.7z",
            fill: "currentColor"
          })
        }),
        loading: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          style: {
            fontSize: "30px"
          },
          width: "1em",
          height: "1em",
          viewBox: "0 0 24 24",
          children: (0, r.jsxs)("g", {
            fill: "none",
            stroke: "currentColor",
            strokeLinecap: "round",
            strokeWidth: "2",
            children: [(0, r.jsx)("path", {
              strokeDasharray: "60",
              strokeDashoffset: "60",
              strokeOpacity: ".3",
              d: "M12 3C16.9706 3 21 7.02944 21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3Z",
              children: (0, r.jsx)("animate", {
                fill: "freeze",
                attributeName: "stroke-dashoffset",
                dur: "1.3s",
                values: "60;0"
              })
            }), (0, r.jsxs)("path", {
              strokeDasharray: "15",
              strokeDashoffset: "15",
              d: "M12 3C16.9706 3 21 7.02944 21 12",
              children: [(0, r.jsx)("animate", {
                fill: "freeze",
                attributeName: "stroke-dashoffset",
                dur: "0.3s",
                values: "15;0"
              }), (0, r.jsx)("animateTransform", {
                attributeName: "transform",
                dur: "1.5s",
                repeatCount: "indefinite",
                type: "rotate",
                values: "0 12 12;360 12 12"
              })]
            })]
          })
        }),
        description: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "0 0 24 24",
          children: (0, r.jsx)("path", {
            fill: "currentColor",
            d: "M5 17v2h14v-2zm4.5-4.2h5l.9 2.2h2.1L12.75 4h-1.5L6.5 15h2.1zM12 5.98L13.87 11h-3.74z"
          })
        }),
        discordPresence: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "0 0 24 24",
          children: (0, r.jsx)("path", {
            fill: "currentColor",
            d: "M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09c-.01-.02-.04-.03-.07-.03c-1.5.26-2.93.71-4.27 1.33c-.01 0-.02.01-.03.02c-2.72 4.07-3.47 8.03-3.1 11.95c0 .02.01.04.03.05c1.8 1.32 3.53 2.12 5.24 2.65c.03.01.06 0 .07-.02c.4-.55.76-1.13 1.07-1.74c.02-.04 0-.08-.04-.09c-.57-.22-1.11-.48-1.64-.78c-.04-.02-.04-.08-.01-.11c.11-.08.22-.17.33-.25c.02-.02.05-.02.07-.01c3.44 1.57 7.15 1.57 10.55 0c.02-.01.05-.01.07.01c.11.09.22.17.33.26c.04.03.04.09-.01.11c-.52.31-1.07.56-1.64.78c-.04.01-.05.06-.04.09c.32.61.68 1.19 1.07 1.74c.03.01.06.02.09.01c1.72-.53 3.45-1.33 5.25-2.65c.02-.01.03-.03.03-.05c.44-4.53-.73-8.46-3.1-11.95c-.01-.01-.02-.02-.04-.02M8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12c0 1.17-.84 2.12-1.89 2.12m6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12c0 1.17-.83 2.12-1.89 2.12"
          })
        }),
        backgroundEffects: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "0 0 48 48",
          children: (0, r.jsxs)("g", {
            fill: "none",
            stroke: "currentColor",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "4",
            children: [(0, r.jsx)("path", {
              fill: "currentColor",
              d: "m24.95 42.36l5.466-11.99l12.689-3.72l-9.767-8.88l.368-13.163l-11.502 6.503l-12.46-4.416l2.657 12.9l-8.069 10.433l13.145 1.47z"
            }), (0, r.jsx)("path", {
              d: "m36.178 36.054l8 7.964"
            })]
          })
        }),
        usernameEffects: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "0 0 48 48",
          children: (0, r.jsxs)("g", {
            fill: "none",
            stroke: "currentColor",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: "4",
            children: [(0, r.jsx)("circle", {
              cx: "24",
              cy: "11",
              r: "7",
              fill: "currentColor"
            }), (0, r.jsx)("path", {
              d: "M4 41c0-8.837 8.059-16 18-16"
            }), (0, r.jsx)("path", {
              fill: "currentColor",
              d: "m31 42l10-10l-4-4l-10 10v4z"
            })]
          })
        }),
        premium: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "0 0 512 512",
          children: (0, r.jsx)("path", {
            fill: "currentColor",
            d: "M121.72 32a4 4 0 0 0-3.72 5.56l2.3 5.43l40.7 94.9a4 4 0 0 0 6.88.82L243 38.4a4 4 0 0 0-3.2-6.4Zm298.21 26.06l-41.28 96.37a4 4 0 0 0 3.68 5.57h101a4 4 0 0 0 3.4-6.11L427 57.53a4 4 0 0 0-7.07.53M85 57.57l-59.71 96.32a4 4 0 0 0 3.4 6.11h101a4 4 0 0 0 3.67-5.58L92 58.1a4 4 0 0 0-7-.53M393.27 32H267.82a1.94 1.94 0 0 0-1.56 3.11l79.92 106.46a1.94 1.94 0 0 0 3.34-.4L391.6 43l3.4-8.34a1.92 1.92 0 0 0-1.7-2.66ZM239 448l-89.43-253.49A3.78 3.78 0 0 0 146 192H25.7a3.72 3.72 0 0 0-2.95 6l216 279.81a5.06 5.06 0 0 0 6.39 1.37a5 5 0 0 0 2.39-6.08Zm247.3-256H366a3.75 3.75 0 0 0-3.54 2.51l-98.2 278.16a5.21 5.21 0 0 0 2.42 6.31a5.22 5.22 0 0 0 6.61-1.39L489.25 198a3.72 3.72 0 0 0-2.95-6M259.2 78.93l56 74.67a4 4 0 0 1-3.2 6.4H200a4 4 0 0 1-3.2-6.4l56-74.67a4 4 0 0 1 6.4 0m-7 310.31l-67.7-191.91a4 4 0 0 1 3.77-5.33h135.46a4 4 0 0 1 3.77 5.33l-67.73 191.91a4 4 0 0 1-7.54 0Z"
          })
        }),
        lock: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "0 0 24 24",
          children: (0, r.jsx)("path", {
            fill: "currentColor",
            d: "M6 22q-.825 0-1.412-.587T4 20V10q0-.825.588-1.412T6 8h1V6q0-2.075 1.463-3.537T12 1q2.075 0 3.538 1.463T17 6v2h1q.825 0 1.413.588T20 10v10q0 .825-.587 1.413T18 22zm6-5q.825 0 1.413-.587T14 15q0-.825-.587-1.412T12 13q-.825 0-1.412.588T10 15q0 .825.588 1.413T12 17M9 8h6V6q0-1.25-.875-2.125T12 3q-1.25 0-2.125.875T9 6z"
          })
        }),
        none: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "0 0 24 24",
          children: (0, r.jsxs)("g", {
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.5",
            children: [(0, r.jsx)("path", {
              strokeLinecap: "round",
              d: "m18.5 5.5l-13 13"
            }), (0, r.jsx)("circle", {
              cx: "12",
              cy: "12",
              r: "10"
            })]
          })
        }),
        audioManager: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "0 0 24 24",
          children: (0, r.jsx)("path", {
            fill: "#ffffff",
            d: "M14 22v-3.075l5.525-5.5q.225-.225.5-.325t.55-.1q.3 0 .575.113t.5.337l.925.925q.2.225.313.5t.112.55t-.1.563t-.325.512l-5.5 5.5zm6.575-5.6l.925-.975l-.925-.925l-.95.95zM4 20q-.825 0-1.412-.587T2 18V6q0-.825.588-1.412T4 4h6l2 2h8q.825 0 1.413.588T22 8v3.3q-.35-.15-.725-.225t-.75-.075q-.7 0-1.312.25T18.1 12L12 18.1V20z"
          })
        }),
        deleteButton: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "0 0 24 24",
          children: (0, r.jsx)("path", {
            fill: "currentColor",
            d: "M7 21q-.825 0-1.412-.587T5 19V6q-.425 0-.712-.288T4 5q0-.425.288-.712T5 4h4q0-.425.288-.712T10 3h4q.425 0 .713.288T15 4h4q.425 0 .713.288T20 5q0 .425-.288.713T19 6v13q0 .825-.587 1.413T17 21zm3-4q.425 0 .713-.288T11 16V9q0-.425-.288-.712T10 8q-.425 0-.712.288T9 9v7q0 .425.288.713T10 17m4 0q.425 0 .713-.288T15 16V9q0-.425-.288-.712T14 8q-.425 0-.712.288T13 9v7q0 .425.288.713T14 17"
          })
        }),
        editButton: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "0 0 24 24",
          children: (0, r.jsx)("path", {
            fill: "currentColor",
            d: "M5 19h1.425L16.2 9.225L14.775 7.8L5 17.575zm-2 2v-4.25L16.2 3.575q.3-.275.663-.425t.762-.15q.4 0 .775.15t.65.45L20.425 5q.3.275.438.65T21 6.4q0 .4-.137.763t-.438.662L7.25 21zM19 6.4L17.6 5zm-3.525 2.125l-.7-.725L16.2 9.225z"
          })
        }),
        glow: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "0 0 32 32",
          children: (0, r.jsxs)("g", {
            fill: "currentColor",
            children: [(0, r.jsx)("path", {
              d: "m28.979 17.003l-3.108.214c-.834.06-1.178 1.079-.542 1.608l2.388 1.955c.521.428 1.314.204 1.523-.428l.709-2.127c.219-.632-.292-1.273-.97-1.222M21.75 2.691l-.72 2.9c-.2.78.66 1.41 1.34.98l2.54-1.58c.55-.34.58-1.14.05-1.52l-1.78-1.29a.912.912 0 0 0-1.43.51M6.43 4.995l2.53 1.58c.68.43 1.54-.19 1.35-.98l-.72-2.9a.92.92 0 0 0-1.43-.52l-1.78 1.29c-.53.4-.5 1.19.05 1.53M4.185 20.713l2.29-1.92c.62-.52.29-1.53-.51-1.58l-2.98-.21a.92.92 0 0 0-.94 1.2l.68 2.09c.2.62.97.84 1.46.42m13.61 7.292l-1.12-2.77c-.3-.75-1.36-.75-1.66 0l-1.12 2.77c-.24.6.2 1.26.85 1.26h2.2a.92.92 0 0 0 .85-1.26"
            }), (0, r.jsx)("path", {
              d: "m17.565 3.324l1.726 3.72c.326.694.967 1.18 1.717 1.29l4.056.624c1.835.278 2.575 2.53 1.293 3.859L23.268 16a2.28 2.28 0 0 0-.612 1.964l.71 4.374c.307 1.885-1.687 3.293-3.354 2.37l-3.405-1.894a2.25 2.25 0 0 0-2.21 0l-3.404 1.895c-1.668.922-3.661-.486-3.355-2.37l.71-4.375A2.28 2.28 0 0 0 7.736 16l-3.088-3.184c-1.293-1.34-.543-3.581 1.293-3.859l4.055-.625a2.3 2.3 0 0 0 1.717-1.29l1.727-3.719c.819-1.765 3.306-1.765 4.124 0"
            })]
          })
        }),
        locationMarker: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "4 2 16 20",
          children: (0, r.jsx)("path", {
            fill: "currentColor",
            d: "M12 12q.825 0 1.413-.587T14 10t-.587-1.412T12 8t-1.412.588T10 10t.588 1.413T12 12m0 10q-4.025-3.425-6.012-6.362T4 10.2q0-3.75 2.413-5.975T12 2t5.588 2.225T20 10.2q0 2.5-1.987 5.438T12 22"
          })
        }),
        pronouns: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "0 0 24 24",
          children: (0, r.jsx)("path", {
            fill: "currentColor",
            d: "M12 12q-1.65 0-2.825-1.175T8 8t1.175-2.825T12 4t2.825 1.175T16 8t-1.175 2.825T12 12m-8 8v-2.8q0-.85.438-1.562T5.6 14.55q1.55-.775 3.15-1.162T12 13t3.25.388t3.15 1.162q.725.375 1.163 1.088T20 17.2V20z"
          })
        }),
        occupation: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "0 0 24 24",
          children: (0, r.jsx)("path", {
            fill: "currentColor",
            d: "M4 21q-.825 0-1.412-.587T2 19V8q0-.825.588-1.412T4 6h4V4q0-.825.588-1.412T10 2h4q.825 0 1.413.588T16 4v2h4q.825 0 1.413.588T22 8v11q0 .825-.587 1.413T20 21zm6-15h4V4h-4z"
          })
        }),
        settings: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "0 0 24 24",
          children: (0, r.jsx)("path", {
            fill: "currentColor",
            fillRule: "evenodd",
            d: "M9 3.223a1 1 0 0 1 .777-.975a9.99 9.99 0 0 1 4.445.002a1 1 0 0 1 .778.975v1.847a1 1 0 0 0 1.5.866l1.601-.925a1 1 0 0 1 1.234.187a10.064 10.064 0 0 1 2.221 3.848a1 1 0 0 1-.455 1.162l-1.601.924a1 1 0 0 0 0 1.732l1.6.923a1 1 0 0 1 .455 1.161a9.99 9.99 0 0 1-2.22 3.851a1 1 0 0 1-1.234.186l-1.601-.925a1 1 0 0 0-1.5.866v1.85a1 1 0 0 1-.778.974a9.991 9.991 0 0 1-4.445-.002A1 1 0 0 1 9 20.775v-1.847a1 1 0 0 0-1.5-.866l-1.601.925a1 1 0 0 1-1.234-.187A10.029 10.029 0 0 1 3.34 17a10.028 10.028 0 0 1-.896-2.048a1 1 0 0 1 .455-1.162l1.6-.924a1 1 0 0 0 0-1.732l-1.598-.923a1 1 0 0 1-.456-1.161a9.99 9.99 0 0 1 2.22-3.85a1 1 0 0 1 1.233-.187l1.602.925A1 1 0 0 0 9 5.072zM12 15a3 3 0 1 0 0-6a3 3 0 0 0 0 6",
            clipRule: "evenodd"
          })
        }),
        idleText: (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "1em",
          height: "1em",
          viewBox: "0 0 24 24",
          children: (0, r.jsx)("path", {
            fill: "currentColor",
            d: "M3 21v-4.25L16.2 3.575q.3-.275.663-.425t.762-.15t.775.15t.65.45L20.425 5q.3.275.438.65T21 6.4q0 .4-.137.763t-.438.662L7.25 21zM17.6 7.8L19 6.4L17.6 5l-1.4 1.4z"
          })
        })
      }
    }
  }
]);