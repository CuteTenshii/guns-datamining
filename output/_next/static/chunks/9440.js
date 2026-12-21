"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [9440], {
    89440: (e, t, i) => {
      i.d(t, {
        fq: () => b,
        a7: () => z,
        rY: () => v,
        PK: () => l.PK
      });
      var l = i(98705);
      let a = [
          [0, .5],
          [95, 1.2],
          [170, .96],
          [240, 1.12],
          [330, 1]
        ],
        s = [
          ["#ff9a2e", "#ffd27a", "#5a2a00"],
          ["#4d8dff", "#a9ccff", "#10266b"],
          ["#ffd84d", "#fff2a8", "#6b4f00"],
          ["#ff7eb8", "#ffc4de", "#6b1d44"]
        ];

      function h(e, t) {
        e.beginPath(), e.moveTo(0, 0), e.bezierCurveTo(.3 * t, -t, 1.2 * t, -(1.5 * t), 1.6 * t, -(1.05 * t)), e.bezierCurveTo(1.85 * t, -(.7 * t), 1.4 * t, -(.1 * t), 0, .12 * t), e.closePath()
      }

      function o(e, t) {
        e.beginPath(), e.moveTo(0, .1 * t), e.bezierCurveTo(+t, .05 * t, 1.35 * t, .55 * t, 1.05 * t, .95 * t), e.bezierCurveTo(.7 * t, 1.25 * t, .15 * t, .95 * t, 0, .5 * t), e.closePath()
      }
      let r = ["#ffffff", "#fc7460", "#fcbc3c", "#58d854", "#3cbcfc", "#f878f8"],
        n = [
          [
            [0, 0],
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1]
          ],
          [
            [2, 0],
            [-2, 0],
            [0, 2],
            [0, -2],
            [1, 1],
            [-1, 1],
            [1, -1],
            [-1, -1]
          ],
          [
            [3, 0],
            [-3, 0],
            [0, 3],
            [0, -3],
            [2, 2],
            [-2, 2],
            [2, -2],
            [-2, -2]
          ],
          [
            [4, 0],
            [-4, 0],
            [0, 4],
            [0, -4],
            [3, 3],
            [-3, 3],
            [3, -3],
            [-3, -3]
          ]
        ];
      class f {
        constructor(e, t, i) {
          this.x = e, this.y = t, this.colors = i, this.layer = "body", this.age = 0
        }
        update(e, t) {
          return this.age += e, this.age < 240
        }
        draw(e) {
          let t = Math.min(3, Math.floor(this.age / 60)),
            i = 4 * Math.round(this.x / 4),
            l = 4 * Math.round(this.y / 4);
          for (let [a, s] of(e.save(), e.globalAlpha = 3 === t ? .55 : 1, e.fillStyle = this.colors[t], n[t])) e.fillRect(i + 4 * a - 2, l + 4 * s - 2, 4, 4);
          e.restore()
        }
      }
      let d = [4, 6, 8, 10, 11, 12];
      class c {
        constructor(e, t, i) {
          this.x = e, this.y = t, this.color = i, this.layer = "body", this.age = 0
        }
        update(e, t) {
          return this.age += e, this.age < 55 * d.length
        }
        draw(e) {
          let t = Math.min(d.length - 1, Math.floor(this.age / 55)),
            i = d[t],
            l = 4 * Math.round(this.x / 4),
            a = 4 * Math.round(this.y / 4),
            s = Math.round(5 * i),
            h = t < 3 ? 1 : t < 5 ? 2 : 3;
          e.save(), e.globalAlpha = 1 - .12 * t, e.fillStyle = this.color;
          let o = "";
          for (let t = 0; t < s; t += h) {
            let h = t / s * Math.PI * 2,
              r = Math.round(Math.cos(h) * i),
              n = Math.round(Math.sin(h) * i),
              f = `${r},${n}`;
            f !== o && (o = f, e.fillRect(l + 4 * r - 2, a + 4 * n - 2, 4, 4))
          }
          e.restore()
        }
      }
      let g = [".###.", "#+##-", "#+#--", "#+#--", "#+##-", ".---."],
        p = ["...+...", "..+##..", "+######", ".#####.", "..###..", ".##.##.", ".-...-."],
        y = e => e.t > .68 && Math.floor(e.age / 70) % 2 ? .15 : 1;

      function u(e, t, i, a, s) {
        if (0 === a) return void s.push(t);
        let h = (e.x + t.x) / 2,
          o = (e.y + t.y) / 2,
          r = t.x - e.x,
          n = t.y - e.y,
          f = Math.hypot(r, n) || 1,
          d = (0, l._9)(-i, i),
          c = {
            x: h + -n / f * d,
            y: o + r / f * d
          };
        u(e, c, i / 2, a - 1, s), u(c, t, i / 2, a - 1, s)
      }

      function M(e, t, i, a) {
        let s = [{
          x: e,
          y: t
        }];
        u({
          x: e,
          y: t
        }, {
          x: e + Math.cos(i) * a,
          y: t + Math.sin(i) * a
        }, .22 * a, 4, s);
        let h = [s],
          o = (e, t, i) => {
            let a = e[Math.floor((0, l._9)(.3 * e.length, .75 * e.length))],
              s = t + (.5 > Math.random() ? -1 : 1) * (0, l._9)(.45, 1),
              o = {
                x: a.x + Math.cos(s) * i,
                y: a.y + Math.sin(s) * i
              },
              r = [a];
            return u(a, o, .24 * i, 3, r), h.push(r), {
              points: r,
              forkAngle: s
            }
          },
          r = 1 + Math.floor(2 * Math.random());
        for (let e = 0; e < r; e += 1) {
          let e = a * (0, l._9)(.32, .5),
            t = o(s, i, e);
          .45 > Math.random() && o(t.points, t.forkAngle, .55 * e)
        }
        return h
      }

      function _(e, t, i) {
        e.beginPath(), e.moveTo(t[0].x, t[0].y);
        for (let l = 1; l < i; l += 1) e.lineTo(t[l].x, t[l].y);
        e.stroke()
      }
      class x {
        constructor(e, t, i, l, a, s, h) {
          this.tone = a, this.life = s, this.delay = h, this.layer = "glow", this.age = 0, this.seed = 100 * Math.random(), this.variants = [M(e, t, i, l), M(e, t, i, l), M(e, t, i, l)]
        }
        update(e, t) {
          return this.delay > 0 ? (this.delay -= e, !0) : (this.age += e, this.age < this.life + 220)
        }
        draw(e) {
          if (this.delay > 0) return;
          e.save(), e.globalCompositeOperation = "lighter", e.lineCap = "round", e.lineJoin = "round";
          let t = this.age < this.life,
            i = t ? this.age : this.life - 1,
            a = this.variants[Math.floor(i / 45) % 3];
          if (!t) {
            let t = Math.pow(1 - (this.age - this.life) / 220, 2);
            e.strokeStyle = this.tone(0, 4, .34 * t), e.lineWidth = 1 + 2.5 * t, _(e, a[0], a[0].length), e.restore();
            return
          }
          let s = this.age / this.life,
            h = 1 - .8 * (0, l.Do)(s),
            o = (0, l.p_)(this.age / 80),
            r = Math.floor(this.age / 35);
          for (let t = 0; t < a.length; t += 1) {
            let i = a[t],
              l = Math.max(2, Math.ceil(i.length * o)),
              s = h * (0 === t || Math.sin(this.seed + 12.9 * t + 4.1 * r) > -.35 ? 1 : .15),
              n = (0 === t ? 1 : .6) * (.55 + .45 * h);
            for (let [t, a] of [
                [this.tone(0, 0, .16 * s), 8],
                [this.tone(0, 10, .8 * s), 3],
                [`rgba(255,255,255,${.95*s})`, 1.3]
              ]) e.strokeStyle = t, e.lineWidth = a * n, _(e, i, l)
          }
          e.restore()
        }
      }
      let b = ["none", "starburst", "hearts", "butterflies", "pixels", "firework", "petals", "confetti", "bubbles", "electric"],
        v = {
          starburst: "#ffd45e",
          hearts: "#ff4d8d",
          butterflies: "#ff9f1c",
          pixels: "#58d854",
          firework: "#ff6b35",
          petals: "#ffb7c5",
          confetti: "#ff5e7e",
          bubbles: "#7fd8ff",
          electric: "#7aa7ff"
        },
        z = {
          starburst: function(e, t, {
            tone: i,
            natural: a
          }) {
            let s = [];
            s.push(new l.N4(e, t, i(0, 8), 10, 44, 320, .9)), s.push(new l.Jn({
              x: e,
              y: t,
              maxR: 26,
              life: 440,
              width: 3.5,
              tone: i,
              peak: .8,
              line: !0
            })), s.push(new l.kx({
              x: e,
              y: t,
              life: 400,
              size: 9,
              spin: .0035,
              alpha: e => 1 - (0, l.Do)((e.t - .35) / .65),
              scale: e => e.age < 110 ? .55 + .6 * (0, l.iJ)(e.age / 110) : 1.15 * (1 - (0, l.Do)((e.age - 110) / (e.life - 110))),
              paint: (e, t) => {
                (0, l.mL)(e, i(0, 6), 0, 0, 3.2 * t.size, .9), e.fillStyle = i(0, 12, .9), e.save(), e.rotate(Math.PI / 4), (0, l.$S)(e, .75 * t.size), e.fill(), e.restore(), e.fillStyle = "#fff", (0, l.$S)(e, t.size), e.fill()
              }
            })), s.push(new l.kx({
              x: e,
              y: t,
              life: 320,
              size: 24,
              rot: (0, l._9)(0, .5),
              alpha: e => 1 - (0, l.Do)(e.t),
              scale: e => .4 + .6 * (0, l.p_)(e.age / 140),
              paint: (e, t) => {
                let a = t.size * (1 - (0, l.Do)(.8 * t.t));
                for (let t = 0; t < 2; t += 1) {
                  let t = e.createLinearGradient(-a, 0, a, 0);
                  t.addColorStop(0, i(0, 10, 0)), t.addColorStop(.5, "rgba(255,255,255,0.95)"), t.addColorStop(1, i(0, 10, 0)), e.fillStyle = t, e.fillRect(-a, -.9, 2 * a, 1.8), e.rotate(Math.PI / 2)
                }
              }
            }));
            let h = (0, l._9)(0, l.DD);
            for (let o = 0; o < 10; o += 1) {
              let r = h + o / 10 * l.DD + (0, l._9)(-.2, .2),
                n = o % 2 ? (0, l._9)(.11, .17) : (0, l._9)(.19, .28),
                f = o % 3 == 0,
                d = a ? i((0, l._9)(-28, 28), (0, l._9)(0, 16)) : i((0, l._9)(-8, 8), (0, l._9)(0, 22)),
                c = f ? (0, l._9)(5, 7) : (0, l._9)(3, 4.5),
                g = (0, l._9)(.03, .06);
              s.push(new l.kx({
                x: e,
                y: t,
                vx: Math.cos(r) * n,
                vy: Math.sin(r) * n,
                gy: 18e-5,
                drag: .9,
                life: (0, l._9)(560, 860),
                size: c,
                rot: (0, l._9)(0, l.DD),
                spin: (0, l._9)(-.012, .012),
                alpha: e => (1 - (0, l.Do)((e.t - .5) / .5)) * (.78 + .22 * Math.sin(e.age * g + e.seed)),
                scale: e => Math.min(1, e.age / 90 + .5) * (1 - .85 * (0, l.Do)(e.t)),
                paint: (e, t) => {
                  (0, l.mL)(e, d, 0, 0, 2.6 * t.size, .55), e.fillStyle = d, (0, l.$S)(e, t.size), e.fill(), e.fillStyle = "rgba(255,255,255,0.85)", (0, l.$S)(e, .42 * t.size), e.fill()
                }
              }))
            }
            for (let i = 0; i < 7; i += 1) {
              let i = (0, l._9)(0, l.DD),
                a = (0, l._9)(10, 28);
              s.push(new l.kx({
                x: e + Math.cos(i) * a,
                y: t + Math.sin(i) * a,
                vy: .012,
                delay: (0, l._9)(120, 300),
                life: (0, l._9)(300, 420),
                size: (0, l._9)(1.2, 2.2),
                alpha: e => Math.sin(Math.PI * e.t) * (.7 + .3 * Math.sin(.06 * e.age + e.seed)),
                scale: () => 1,
                paint: (e, t) => {
                  e.fillStyle = "#fff", (0, l.$S)(e, 2.2 * t.size), e.fill()
                }
              }))
            }
            return s
          },
          hearts: function(e, t, {
            tone: i,
            natural: s
          }) {
            let h = [new l.N4(e, t, i(-8, 4), 8, 42, 340, .8)];
            for (let o = 0; o < 5; o += 1) {
              let r = (0, l._9)(6.5, 11),
                n = (0, l._9)(.0035, .006),
                f = (0, l._9)(0, 2 * Math.PI),
                d = (0, l._9)(.014, .03),
                c = s ? (0, l._9)(-20, 8) : (0, l._9)(-14, 14),
                g = i(c, 20),
                p = i(c - 6, -4),
                y = i(c, 4),
                u = 0;
              h.push(new l.kx({
                x: e + (o - 2) * (0, l._9)(5, 9),
                y: t + (0, l._9)(-4, 4),
                vx: (0, l._9)(-.02, .02),
                vy: -(0, l._9)(.1, .16),
                gy: -2e-5,
                drag: .988,
                life: (0, l._9)(1100, 1500),
                size: r,
                delay: 75 * o,
                alpha: e => 1 - (0, l.AU)((e.t - .62) / .38),
                scale: e => (e.age < 330 ? (0, l.i7)(e.age, a) : 1 + .035 * Math.sin(.009 * e.age + e.seed)) * (1 - .35 * (0, l.AU)((e.t - .7) / .3)),
                step: (e, t, i) => {
                  let a = e.age * n + f;
                  e.x += Math.cos(a) * d * t, e.rot = (0, l.qE)(.32 * Math.cos(a), -.4, .4), (u += t) > 110 && e.age > 200 && (u = 0, i(new l.kx({
                    x: e.x + (0, l._9)(-3, 3),
                    y: e.y + .8 * e.size,
                    vx: (0, l._9)(-.01, .01),
                    vy: (0, l._9)(.01, .03),
                    life: 420,
                    size: (0, l._9)(1, 1.8),
                    alpha: e => .9 * Math.sin(Math.PI * e.t),
                    scale: () => 1,
                    paint: (e, t) => {
                      e.fillStyle = y, e.beginPath(), e.arc(0, 0, t.size, 0, 2 * Math.PI), e.fill()
                    }
                  })))
                },
                paint: (e, t) => {
                  let i = t.size;
                  (0, l.mL)(e, y, 0, 0, 2.7 * i, .55);
                  let a = e.createLinearGradient(0, -(1.2 * i), 0, i);
                  a.addColorStop(0, g), a.addColorStop(1, p), e.fillStyle = a, (0, l.Mr)(e, i), e.fill(), e.strokeStyle = "rgba(255,255,255,0.35)", e.lineWidth = .8, e.stroke(), e.fillStyle = "rgba(255,255,255,0.78)", e.beginPath(), e.ellipse(-(.55 * i), -(.48 * i), .3 * i, .17 * i, -.65, 0, 2 * Math.PI), e.fill(), e.beginPath(), e.arc(-(.16 * i), -(.82 * i), .07 * i, 0, 2 * Math.PI), e.fill()
                }
              }))
            }
            return h
          },
          butterflies: function(e, t, {
            tone: i,
            natural: a
          }) {
            let r = [];
            for (let n = 0; n < 3; n += 1) {
              let f = (0, l._9)(5.5, 7.5),
                d = a ? (0, l.Up)(s) : null,
                c = d ? d[0] : i((0, l._9)(-6, 6), 4),
                g = d ? d[1] : i((0, l._9)(-6, 6), 24, 1, -12),
                p = d ? d[2] : i(0, -40, 1, -10),
                y = (0, l._9)(.013, .017),
                u = (0, l._9)(.0028, .0042),
                M = (0, l._9)(.035, .055),
                _ = (0, l._9)(.062, .085);
              r.push(new l.kx({
                x: e + (n - 1) * 9,
                y: t,
                vx: (n - 1) * .02,
                vy: -_,
                drag: .9965,
                life: (0, l._9)(1500, 1900),
                size: f,
                delay: 100 * n,
                alpha: e => 1 - (0, l.AU)((e.t - .62) / .38),
                scale: e => (.6 + .4 * (0, l.iJ)(e.age / 260)) * (1 - .2 * (0, l.AU)((e.t - .7) / .3)),
                step: (e, t) => {
                  let i = Math.sin(e.age * u + e.seed) * M;
                  e.x += i * t, e.rot += ((0, l.qE)(5 * i, -.45, .45) - e.rot) * Math.min(1, .012 * t)
                },
                paint: (e, t) => {
                  let i = t.age * y + t.seed,
                    a = .22 + .78 * Math.abs(Math.cos(i)),
                    s = .22 + .78 * Math.abs(Math.cos(i - .55)),
                    r = t.size;
                  for (let [t, i] of(e.lineJoin = "round", [
                      [s, o],
                      [a, h]
                    ]))
                    for (let a of [1, -1]) e.save(), e.scale(a * t, 1), i(e, r), e.fillStyle = c, e.fill(), e.save(), e.clip(), e.fillStyle = g, e.globalAlpha *= .55, e.beginPath(), e.ellipse(.55 * r, i === h ? -(.35 * r) : .5 * r, .55 * r, .4 * r, .4, 0, l.DD), e.fill(), e.restore(), e.strokeStyle = p, e.lineWidth = .8, e.globalAlpha *= .85, i(e, r), e.stroke(), e.restore();
                  for (let t of (e.fillStyle = p, e.beginPath(), e.ellipse(0, .07 * r, .08 * r, .55 * r, 0, 0, l.DD), e.fill(), e.beginPath(), e.arc(0, -(.5 * r), .1 * r, 0, l.DD), e.fill(), e.strokeStyle = p, e.lineWidth = .6, e.lineCap = "round", [1, -1])) e.beginPath(), e.moveTo(0, -(.55 * r)), e.quadraticCurveTo(t * r * .12, -(.85 * r), t * r * .32, -(.98 * r)), e.stroke()
                }
              }))
            }
            return r
          },
          pixels: function(e, t, {
            tone: i,
            natural: a
          }) {
            let s = a ? r : [i(0, 30), i(0, 12), i(), i(0, -14), i(-12, 8), i(14, 8)],
              h = [new f(e, t, ["#ffffff", s[2], s[1], s[3]])];
            h.push(new c(e, t, s[1]));
            let o = a ? {
              coin: ["#fcbc3c", "#fff1b8", "#ac6c00"],
              star: ["#ffe14d", "#ffffff", "#d87800"]
            } : {
              coin: [i(0, 10), i(0, 32), i(0, -22)],
              star: [i(24, 14), "#ffffff", i(24, -16)]
            };
            for (let i = 0; i < 5; i += 1) {
              let a = i % 2 == 0,
                [s, r, n] = a ? o.coin : o.star;
              h.push(new l.kx({
                x: e,
                y: t,
                vx: (i - 2) * .055 + (0, l._9)(-.025, .025),
                vy: -(0, l._9)(.26, .38),
                gy: .0011,
                drag: .98,
                life: (0, l._9)(1e3, 1300),
                size: 2,
                floor: t + 60,
                bounce: .55,
                snap: 2,
                stepMs: 50,
                alpha: y,
                scale: () => 1,
                paint: (e, t) => {
                  a && e.scale([1, .75, .45, .75][Math.floor(t.age / 90) % 4], 1),
                    function(e, t, i, l, a, s) {
                      let h = -(t[0].length * i) / 2,
                        o = -(t.length * i) / 2;
                      for (let r = 0; r < t.length; r += 1)
                        for (let n = 0; n < t[r].length; n += 1) {
                          let f = t[r][n];
                          "." !== f && (e.fillStyle = "+" === f ? a : "-" === f ? s : l, e.fillRect(h + n * i, o + r * i, i, i))
                        }
                    }(e, a ? g : p, t.size, s, r, n)
                }
              }))
            }
            for (let i = 0; i < 22; i += 1) {
              let a = (0, l._9)(0, 2 * Math.PI),
                o = (0, l._9)(.08, .36),
                r = .6 > Math.random() ? 3 : 6,
                n = i % 7 == 0 ? "#ffffff" : s[Math.floor((0, l._9)(0, s.length))];
              h.push(new l.kx({
                x: e,
                y: t,
                vx: Math.cos(a) * o,
                vy: Math.sin(a) * o - .1,
                gy: .0011,
                drag: .975,
                life: (0, l._9)(700, 1e3),
                size: r,
                floor: t + 60,
                bounce: .5,
                snap: 3,
                stepMs: 83,
                alpha: y,
                scale: () => 1,
                paint: (e, t) => {
                  let i = t.size * (1 + .5 * t.squash),
                    l = t.size * (1 - .4 * t.squash);
                  e.fillStyle = n, e.fillRect(-i / 2, -l / 2, i, l), t.size > 3 && (e.fillStyle = "rgba(0,0,0,0.28)", e.fillRect(-i / 2, l / 2 - 2, i, 2), e.fillStyle = "rgba(255,255,255,0.4)", e.fillRect(-i / 2, -l / 2, i, 1))
                }
              }))
            }
            return h
          },
          firework: function(e, t, {
            tone: i,
            natural: a
          }) {
            let s = a ? (0, l._9)(0, 360) : 0,
              h = a ? [i(s), i(s + (0, l._9)(150, 210), 4), i(s + 25, 12)] : [i(), i(35, 10), i(-35, 10)],
              o = i(a ? s : 0, 14),
              r = [new l.N4(e, t, o, 14, 96, 320, 1), new l.Jn({
                x: e,
                y: t,
                maxR: 38,
                life: 360,
                width: 4,
                tone: i,
                peak: .55
              }), new l.kx({
                x: e,
                y: t,
                life: 240,
                size: 12,
                spin: .004,
                alpha: e => 1 - (0, l.Do)(e.t),
                scale: e => 1 - .6 * e.t,
                paint: (e, t) => {
                  e.fillStyle = "#fff", (0, l.$S)(e, t.size), e.fill()
                }
              })];
            for (let i = 0; i < 34; i += 1) {
              let a = i < 22,
                s = i / (a ? 22 : 12) * l.DD + (0, l._9)(-.1, .1) + .14 * !a,
                o = (a ? .3 : .17) * (0, l._9)(.9, 1.08),
                n = h[i % h.length],
                f = a && .34 > Math.random(),
                d = a ? (0, l._9)(2.2, 2.9) : (0, l._9)(1.8, 2.4);
              r.push(new l.kx({
                x: e,
                y: t,
                vx: Math.cos(s) * o,
                vy: Math.sin(s) * o,
                gy: 3e-4,
                drag: .94,
                life: (0, l._9)(900, 1300),
                size: d,
                trail: 10,
                trailColor: n,
                step: a && i % 3 == 0 ? function(e) {
                  let t = (0, l._9)(0, 70);
                  return (i, a, s) => {
                    (t += a) < 75 || i.t < .12 || i.t > .8 || (t = 0, s(new l.kx({
                      x: i.x + (0, l._9)(-2, 2),
                      y: i.y + (0, l._9)(-2, 2),
                      vx: .08 * i.vx,
                      vy: (0, l._9)(.008, .03),
                      gy: 6e-5,
                      life: (0, l._9)(260, 460),
                      size: (0, l._9)(1.4, 2.4),
                      alpha: e => (1 - e.t) * (.55 + .45 * Math.sin(.07 * e.age + e.seed)),
                      scale: () => 1,
                      paint: (t, i) => {
                        t.fillStyle = e, (0, l.$S)(t, 1.8 * i.size), t.fill(), t.fillStyle = "#fff", t.fillRect(-.6, -.6, 1.2, 1.2)
                      }
                    })))
                  }
                }(n) : void 0,
                alpha: e => e.t < .55 ? 1 : (1 - (0, l.Do)((e.t - .55) / .45)) * (.7 + .3 * Math.sin(.05 * e.age + e.seed)),
                scale: () => 1,
                end: f ? (e, t) => (function(e, t, i) {
                  for (let a = 0; a < 4; a += 1) {
                    let a = (0, l._9)(0, l.DD),
                      s = (0, l._9)(.04, .1);
                    t(new l.kx({
                      x: e.x,
                      y: e.y,
                      vx: Math.cos(a) * s,
                      vy: Math.sin(a) * s,
                      drag: .9,
                      life: (0, l._9)(140, 220),
                      size: 1.5,
                      delay: (0, l._9)(0, 40),
                      alpha: e => 1 - e.t,
                      scale: () => 1,
                      paint: (e, t) => {
                        (0, l.mL)(e, i, 0, 0, 7, .6), e.fillStyle = "#fff", e.beginPath(), e.arc(0, 0, t.size, 0, l.DD), e.fill()
                      }
                    }))
                  }
                })(e, t, n) : void 0,
                paint: (e, t) => {
                  (0, l.mL)(e, n, 0, 0, 4 * t.size, .55), e.fillStyle = t.t < .14 ? "#fff" : n, e.beginPath(), e.arc(0, 0, t.size * (1 - .4 * t.t), 0, l.DD), e.fill()
                }
              }))
            }
            for (let i = 0; i < 14; i += 1) {
              let a = (0, l._9)(0, l.DD),
                s = (0, l._9)(26, 74),
                o = h[i % h.length];
              r.push(new l.kx({
                x: e + Math.cos(a) * s,
                y: t + Math.sin(a) * s * .8,
                vy: (0, l._9)(.015, .04),
                gy: 12e-5,
                delay: (0, l._9)(320, 640),
                life: (0, l._9)(420, 700),
                size: (0, l._9)(1, 1.8),
                alpha: e => Math.sin(Math.PI * e.t) * (.6 + .4 * Math.sin(.06 * e.age + e.seed)),
                scale: () => 1,
                paint: (e, t) => {
                  (0, l.mL)(e, o, 0, 0, 3.5 * t.size, .5), e.fillStyle = "#fff", e.beginPath(), e.arc(0, 0, t.size, 0, l.DD), e.fill()
                }
              }))
            }
            return r
          },
          petals: function(e, t, {
            tone: i,
            natural: a
          }) {
            let s = [new l.N4(e, t, i(0, 10), 6, 40, 360, .7)],
              h = (0, l._9)(-.012, .012);
            s.push(new l.kx({
              x: e,
              y: t,
              life: 520,
              size: 3,
              alpha: e => 1 - (0, l.AU)((e.t - .4) / .6),
              scale: e => (0, l.iJ)(e.age / 200) * (1 - .3 * e.t),
              paint: (e, t) => {
                (0, l.mL)(e, i(40 * !!a, 14), 0, 0, 4 * t.size, .7), e.fillStyle = i(40 * !!a, 24), e.beginPath(), e.arc(0, 0, t.size, 0, l.DD), e.fill()
              }
            }));
            let o = s => {
                let o = (0, l._9)(-10, 10),
                  r = a ? i(o, 22, 1, -8) : i(o, 18, 1, -10),
                  n = i(o, 28, 1, -14),
                  f = i(o, 2),
                  d = (0, l._9)(.004, .0075),
                  c = (0, l._9)(.003, .006),
                  g = (0, l._9)(.002, .004),
                  p = Math.cos(s.angle),
                  y = Math.sin(s.angle),
                  u = s.loose;
                return new l.kx({
                  x: s.x,
                  y: s.y,
                  vx: s.loose ? p * (0, l._9)(.05, .1) + h : 0,
                  vy: s.loose ? y * (0, l._9)(.04, .09) - .03 : 0,
                  gy: 5e-5,
                  drag: .987,
                  life: (0, l._9)(1500, 1950),
                  size: s.r,
                  rot: s.angle + Math.PI / 2,
                  delay: s.delay,
                  alpha: e => 1 - (0, l.AU)((e.t - .68) / .32),
                  scale: e => (.35 + .65 * (s.loose ? (0, l.qE)(e.age / 180, 0, 1) : (0, l.iJ)(e.age / 220))) * (1 - .3 * (0, l.AU)((e.t - .75) / .25)),
                  step: (i, a) => {
                    if (!u) {
                      let a = (0, l.iJ)(i.age / 220);
                      i.x = e + p * s.r * .9 * a, i.y = t + y * s.r * .9 * a, i.vx = 0, i.vy = 0, i.age >= s.bloomMs && (u = !0, i.vx = .07 * p + h, i.vy = .05 * y - .035);
                      return
                    }
                    i.x += Math.sin(i.age * g + i.seed) * a * .022, i.vx += .012 * h;
                    let o = .045 + .025 * Math.abs(Math.cos(i.age * d + i.seed));
                    i.vy > o && (i.vy = o), i.rot += Math.sin(i.age * g * 1.3 + i.seed) * a * .0016
                  },
                  paint: (e, t) => {
                    let i = Math.cos(t.age * d + t.seed),
                      a = .55 + .45 * Math.cos(t.age * c + 1.7 * t.seed),
                      s = t.size;
                    if (e.scale(i, a), i >= 0) {
                      let t = e.createLinearGradient(0, s, 0, -s);
                      t.addColorStop(0, r), t.addColorStop(1, n), e.fillStyle = t
                    } else e.fillStyle = f;
                    (0, l.ig)(e, s), e.fill(), e.strokeStyle = "rgba(255,255,255,0.28)", e.lineWidth = .7, e.beginPath(), e.moveTo(0, .85 * s), e.lineTo(0, -(.35 * s)), e.stroke()
                  }
                })
              },
              r = (0, l._9)(0, l.DD);
            for (let i = 0; i < 5; i += 1) s.push(o({
              x: e,
              y: t,
              angle: r + i / 5 * l.DD,
              delay: 35 * i,
              bloomMs: 300 + 35 * i,
              r: (0, l._9)(6.5, 8),
              loose: !1
            }));
            for (let i = 0; i < 5; i += 1) {
              let a = (0, l._9)(-(.95 * Math.PI), -(.05 * Math.PI));
              s.push(o({
                x: e + (0, l._9)(-6, 6),
                y: t + (0, l._9)(-4, 4),
                angle: a,
                delay: 120 + 45 * i,
                bloomMs: 0,
                r: (0, l._9)(4.5, 6.5),
                loose: !0
              }))
            }
            return s
          },
          confetti: function(e, t, {
            tone: i,
            natural: a
          }) {
            let s = [new l.N4(e, t, i(0, 10), 10, 56, 300, .8), new l.Jn({
              x: e,
              y: t,
              maxR: 30,
              life: 360,
              width: 3.5,
              tone: i,
              peak: .55
            })];
            for (let i = 0; i < 8; i += 1) {
              let a = i / 8 * l.DD + (0, l._9)(-.2, .2),
                h = (0, l._9)(.12, .22);
              s.push(new l.kx({
                x: e,
                y: t,
                vx: Math.cos(a) * h,
                vy: Math.sin(a) * h,
                drag: .88,
                life: (0, l._9)(240, 340),
                size: (0, l._9)(3, 5),
                alpha: e => 1 - e.t,
                scale: e => 1 - .6 * e.t,
                paint: (e, t) => {
                  e.fillStyle = "#fff", (0, l.$S)(e, t.size), e.fill()
                }
              }))
            }
            for (let h = 0; h < 38; h += 1) {
              let o = (0, l._9)(-.95, .95),
                r = -Math.PI / 2 + o,
                n = (0, l._9)(.24, .64) * (1 - .18 * Math.abs(o)),
                f = h % 3,
                d = a ? h / 38 * 360 + (0, l._9)(-14, 14) : (0, l._9)(-45, 45),
                c = i(d, (0, l._9)(-6, 10)),
                g = i(d, -18),
                p = (0, l._9)(.008, .02),
                y = (0, l._9)(.006, .012),
                u = 2 === f ? (0, l._9)(5, 7) : (0, l._9)(3.4, 5.6);
              s.push(new l.kx({
                x: e + (0, l._9)(-3, 3),
                y: t,
                vx: Math.cos(r) * n,
                vy: Math.sin(r) * n,
                gy: 6e-4,
                drag: .94,
                life: (0, l._9)(1200, 1800),
                size: u,
                rot: (0, l._9)(0, l.DD),
                spin: (0, l._9)(-.006, .006),
                delay: (0, l._9)(0, 40),
                alpha: e => 1 - (0, l.AU)((e.t - .68) / .32),
                scale: e => .5 + .5 * (0, l.iJ)(e.age / 120),
                paint: (e, t) => {
                  let i = Math.cos(t.age * p + t.seed),
                    a = Math.max(.14, Math.abs(i));
                  if (e.rotate(.5 * Math.sin(t.age * y + t.seed)), e.fillStyle = i >= 0 ? c : g, e.strokeStyle = i >= 0 ? c : g, 0 === f) e.scale(1, a), e.fillRect(-(.5 * t.size), -(1.1 * t.size), t.size, 2.2 * t.size);
                  else if (1 === f) e.scale(a, 1), e.beginPath(), e.arc(0, 0, .62 * t.size, 0, l.DD), e.fill();
                  else {
                    e.scale(1, a), e.lineWidth = 1.8, e.lineCap = "round", e.beginPath();
                    for (let i = 0; i <= 12; i += 1) {
                      let l = (i / 12 - .5) * t.size * 3,
                        a = Math.sin(+i + .012 * t.age) * t.size * .45;
                      0 === i ? e.moveTo(l, a) : e.lineTo(l, a)
                    }
                    e.stroke()
                  }
                }
              }))
            }
            return s
          },
          bubbles: function(e, t, {
            tone: i,
            natural: a
          }) {
            let s = [new l.N4(e, t, i(0, 8), 6, 38, 300, .6)];
            for (let h = 0; h < 6; h += 1) {
              let o = (0, l._9)(6, 15),
                r = (0, l._9)(900, 1500),
                n = (0, l._9)(.003, .005),
                f = (0, l._9)(.01, .024),
                d = (0, l._9)(.18, .3),
                c = (0, l._9)(.014, .022),
                g = (0, l._9)(-.0015, .0015),
                p = i(a ? 0 : (0, l._9)(-10, 10), 10);
              s.push(new l.kx({
                x: e + (0, l._9)(-14, 14),
                y: t + (0, l._9)(-6, 6),
                vx: (0, l._9)(-.02, .02),
                vy: -(0, l._9)(.05, .11),
                drag: .996,
                life: r,
                size: o,
                delay: 60 * h,
                alpha: () => 1,
                scale: e => {
                  let t = e.age > e.life - 90 ? 1 + .14 * (0, l.Do)((e.age - (e.life - 90)) / 90) : 1;
                  return (.6 + .4 * (0, l.iJ)(e.age / 200)) * t
                },
                step: (e, t) => {
                  e.x += Math.cos(e.age * n + e.seed) * f * t, e.vy -= 25e-7 * t
                },
                end: (e, t) => {
                  t(new l.Jn({
                    x: e.x,
                    y: e.y,
                    maxR: 1.7 * e.size,
                    life: 260,
                    width: 2.2,
                    tone: i,
                    peak: .85,
                    line: !0
                  }));
                  for (let i = 0; i < 7; i += 1) {
                    let a = i / 7 * l.DD + (0, l._9)(-.3, .3),
                      s = (0, l._9)(.08, .17);
                    t(new l.kx({
                      x: e.x + Math.cos(a) * e.size * .8,
                      y: e.y + Math.sin(a) * e.size * .8,
                      vx: Math.cos(a) * s,
                      vy: Math.sin(a) * s,
                      gy: 5e-4,
                      drag: .95,
                      life: (0, l._9)(300, 440),
                      size: (0, l._9)(1, 1.9),
                      alpha: e => 1 - (0, l.Do)(e.t),
                      scale: () => 1,
                      paint: (e, t) => {
                        e.fillStyle = p, e.beginPath(), e.arc(0, 0, t.size, 0, l.DD), e.fill(), e.fillStyle = "rgba(255,255,255,0.8)", e.beginPath(), e.arc(-(.25 * t.size), -(.25 * t.size), .35 * t.size, 0, l.DD), e.fill()
                      }
                    }))
                  }
                },
                paint: (e, t) => {
                  let s = d * Math.exp(-t.age / 420) * Math.cos(t.age * c) + .025 * Math.sin(.007 * t.age + t.seed),
                    h = t.size * (1 + s),
                    o = t.size * (1 - s);
                  (0, l.mL)(e, p, 0, 0, 1.9 * t.size, .28), e.save(), e.scale(h / t.size, o / t.size);
                  let r = e.createRadialGradient(0, 0, .2 * t.size, 0, 0, t.size);
                  r.addColorStop(0, "rgba(255,255,255,0.02)"), r.addColorStop(.7, "rgba(255,255,255,0.07)"), r.addColorStop(1, "rgba(255,255,255,0.3)"), e.fillStyle = r, e.beginPath(), e.arc(0, 0, t.size, 0, l.DD), e.fill();
                  let n = a ? 360 : 90,
                    f = a ? 0 : -45,
                    y = "function" == typeof e.createConicGradient ? e.createConicGradient(t.age * g + t.seed, 0, 0) : e.createLinearGradient(-t.size, -t.size, t.size, t.size);
                  for (let e = 0; e <= 7; e += 1) {
                    let t = 7 === e ? 0 : e;
                    y.addColorStop(e / 7, i(f + t / 7 * n, 8, .8, 14 * !!a))
                  }
                  e.strokeStyle = y, e.lineWidth = (0, l.qE)(.12 * t.size, 1, 1.8), e.beginPath(), e.arc(0, 0, t.size - .5, 0, l.DD), e.stroke(), e.fillStyle = "rgba(255,255,255,0.82)", e.beginPath(), e.ellipse(-(.4 * t.size), -(.42 * t.size), .3 * t.size, .15 * t.size, -.75, 0, l.DD), e.fill(), e.fillStyle = "rgba(255,255,255,0.35)", e.beginPath(), e.ellipse(.38 * t.size, .42 * t.size, .12 * t.size, .06 * t.size, -.75, 0, l.DD), e.fill(), e.restore()
                }
              }))
            }
            return s
          },
          electric: function(e, t, {
            tone: i,
            natural: a
          }) {
            let s = i(0, a ? 14 : 10),
              h = [new l.N4(e, t, "#ffffff", 10, 30, 110, .9), new l.N4(e, t, s, 10, 56, 300, .9), new l.N4(e, t, i(0, 0), 16, 40, 560, .4), new l.Jn({
                x: e,
                y: t,
                maxR: 34,
                life: 300,
                width: 2.5,
                tone: i,
                peak: .5
              }), new l.kx({
                x: e,
                y: t,
                life: 280,
                size: 4,
                alpha: e => 1 - (0, l.Do)(e.t),
                scale: e => (1 - .55 * e.t) * (.85 + .15 * Math.sin(.12 * e.age)),
                paint: (e, t) => {
                  (0, l.mL)(e, s, 0, 0, 5 * t.size, .9), e.fillStyle = "#fff", e.beginPath(), e.arc(0, 0, t.size, 0, l.DD), e.fill()
                }
              })],
              o = (0, l._9)(0, l.DD);
            for (let a = 0; a < 5; a += 1) {
              let r = o + a / 5 * l.DD + (0, l._9)(-.3, .3),
                n = (0, l._9)(40, 68),
                f = 2 * a % 5 * 34 + (0, l._9)(0, 14);
              h.push(new x(e, t, r, n, i, (0, l._9)(190, 260), f));
              let d = e + Math.cos(r) * n,
                c = t + Math.sin(r) * n;
              h.push(new l.N4(d, c, s, 3, 14, 200, .8, f + 55));
              for (let e = 0; e < 3; e += 1) {
                let t = r + (0, l._9)(-1, 1),
                  i = (0, l._9)(.06, .18);
                h.push(new l.kx({
                  x: d,
                  y: c,
                  vx: Math.cos(t) * i,
                  vy: Math.sin(t) * i,
                  gy: 5e-4,
                  drag: .9,
                  life: (0, l._9)(300, 520),
                  size: (0, l._9)(.8, 1.5),
                  delay: f + 55 + 18 * e,
                  trail: 5,
                  trailColor: s,
                  alpha: e => (1 - (0, l.Do)((0, l.qE)(e.t, 0, 1))) * (.75 + .25 * Math.sin(.09 * e.age + e.seed)),
                  scale: () => 1,
                  step: (e, t) => {
                    e.vx += (0, l._9)(-6e-4, 6e-4) * t, e.vy += (0, l._9)(-6e-4, 6e-4) * t
                  },
                  paint: (e, t) => {
                    (0, l.mL)(e, s, 0, 0, 4 * t.size, .7), e.fillStyle = "#fff", e.beginPath(), e.arc(0, 0, t.size, 0, l.DD), e.fill()
                  }
                }))
              }
            }
            return h
          }
        }
    },
    98705: (e, t, i) => {
      i.d(t, {
        $S: () => u,
        AU: () => f,
        DD: () => l,
        Do: () => n,
        Jn: () => v,
        Mr: () => M,
        N4: () => b,
        PK: () => g,
        Up: () => o,
        _9: () => h,
        i7: () => c,
        iJ: () => d,
        ig: () => _,
        kx: () => x,
        mL: () => y,
        p_: () => r,
        qE: () => a
      });
      let l = 2 * Math.PI,
        a = (e, t, i) => Math.min(i, Math.max(t, e)),
        s = (e, t, i) => e + (t - e) * i,
        h = (e, t) => e + Math.random() * (t - e),
        o = e => e[Math.floor(Math.random() * e.length)],
        r = e => 1 - Math.pow(1 - a(e, 0, 1), 3),
        n = e => a(e, 0, 1) ** 2,
        f = e => a(e, 0, 1) ** 3,
        d = e => {
          let t = a(e, 0, 1);
          return 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2)
        };

      function c(e, t) {
        if (e <= t[0][0]) return t[0][1];
        for (let i = 1; i < t.length; i += 1)
          if (e < t[i][0]) {
            let [l, a] = t[i - 1], [h, o] = t[i];
            return s(a, o, r((e - l) / (h - l)))
          } return t[t.length - 1][1]
      }

      function g(e) {
        let t = parseInt(/^#[0-9a-f]{6}$/i.test(e) ? e.slice(1) : "7e2c8b", 16),
          i = (t >> 16 & 255) / 255,
          l = (t >> 8 & 255) / 255,
          s = (255 & t) / 255,
          h = Math.max(i, l, s),
          o = Math.min(i, l, s),
          r = h - o,
          n = 0;
        r && (n = h === i ? (l - s) / r % 6 : h === l ? (s - i) / r + 2 : (i - l) / r + 4), n = (60 * n + 360) % 360;
        let f = (h + o) / 2,
          d = r ? r / (1 - Math.abs(2 * f - 1)) : 0,
          c = d < .12 ? 100 * d : Math.max(100 * d, 62),
          g = Math.max(100 * f, 60),
          p = e => 4 * Math.round(e / 4);
        return (e = 0, t = 0, i = 1, l = 0) => `hsla(${p((n+e+720)%360)},${Math.round(a(c+l,0,100))}%,${p(a(g+t,0,100))}%,${i})`
      }
      let p = new Map;

      function y(e, t, i, l, s, h = 1) {
        h <= .01 || s <= .5 || (e.save(), e.globalCompositeOperation = "lighter", e.globalAlpha = a(h, 0, 1) * e.globalAlpha, e.drawImage(function(e) {
          let t = p.get(e);
          if (t) return t;
          let i = document.createElement("canvas");
          i.width = 64, i.height = 64;
          let l = i.getContext("2d");
          l.fillStyle = e, l.fillRect(0, 0, 64, 64), l.globalCompositeOperation = "destination-in";
          let a = l.createRadialGradient(32, 32, 0, 32, 32, 32);
          if (a.addColorStop(0, "rgba(255,255,255,1)"), a.addColorStop(.25, "rgba(255,255,255,0.55)"), a.addColorStop(.6, "rgba(255,255,255,0.14)"), a.addColorStop(1, "rgba(255,255,255,0)"), l.fillStyle = a, l.fillRect(0, 0, 64, 64), p.size >= 160) {
            let e = p.keys().next().value;
            void 0 !== e && p.delete(e)
          }
          return p.set(e, i), i
        }(t), i - s, l - s, 2 * s, 2 * s), e.restore())
      }

      function u(e, t) {
        e.beginPath(), e.moveTo(0, -t), e.quadraticCurveTo(0, 0, t, 0), e.quadraticCurveTo(0, 0, 0, t), e.quadraticCurveTo(0, 0, -t, 0), e.quadraticCurveTo(0, 0, 0, -t), e.closePath()
      }

      function M(e, t) {
        e.beginPath(), e.moveTo(0, .95 * t), e.bezierCurveTo(-(1.9 * t), -(.1 * t), -(1.05 * t), -(1.6 * t), 0, -(.55 * t)), e.bezierCurveTo(1.05 * t, -(1.6 * t), 1.9 * t, -(.1 * t), 0, .95 * t), e.closePath()
      }

      function _(e, t) {
        e.beginPath(), e.moveTo(0, t), e.bezierCurveTo(.95 * t, .4 * t, .85 * t, -(.8 * t), .28 * t, -t), e.lineTo(0, -(.76 * t)), e.lineTo(-(.28 * t), -t), e.bezierCurveTo(-(.85 * t), -(.8 * t), -(.95 * t), .4 * t, 0, t), e.closePath()
      }
      class x {
        constructor(e) {
          this.age = 0, this.seed = Math.random() * l, this.bounces = 0, this.squash = 0, this.sample = 0, this.frame = -1, this.history = [], this.layer = e.layer, this.x = e.x, this.y = e.y, this.hx = e.x, this.hy = e.y, this.vx = e.vx ?? 0, this.vy = e.vy ?? 0, this.gy = e.gy ?? 0, this.drag = e.drag ?? 1, this.life = e.life, this.size = e.size, this.rot = e.rot ?? 0, this.spin = e.spin ?? 0, this.delay = e.delay ?? 0, this.floor = e.floor, this.bounce = e.bounce ?? .45, this.trailN = e.trail ?? 0, this.trailColor = e.trailColor ?? "#fff", this.snap = e.snap ?? 0, this.stepMs = e.stepMs ?? 0, this.alphaFn = e.alpha, this.scaleFn = e.scale, this.stepFn = e.step, this.endFn = e.end, this.paintFn = e.paint
        }
        get t() {
          return this.age / this.life
        }
        update(e, t) {
          if (this.delay > 0) return this.delay -= e, !0;
          if (this.age += e, this.age >= this.life) return this.endFn?.(this, t), !1;
          let i = Math.pow(this.drag, e / 16.667);
          return this.vx *= i, this.vy = this.vy * i + this.gy * e, this.x += this.vx * e, this.y += this.vy * e, void 0 !== this.floor && this.y > this.floor && this.vy > 0 && (this.y = this.floor, this.bounces < 1 ? (this.vy *= -this.bounce, this.vx *= .7, this.bounces += 1, this.squash = 1) : (this.vy = 0, this.vx *= .6)), this.rot += this.spin * e, this.squash > 0 && (this.squash = Math.max(0, this.squash - e / 140)), (!this.stepFn || !1 !== this.stepFn(this, e, t)) && (this.trailN && (this.sample += e, this.sample >= 14 && (this.sample = 0, this.history.push({
            x: this.x,
            y: this.y
          }), this.history.length > this.trailN && this.history.shift())), !0)
        }
        drawTrail(e, t) {
          let i = this.history.concat({
              x: this.x,
              y: this.y
            }),
            l = i.length - 1,
            a = [],
            s = [];
          for (let e = 0; e <= l; e += 1) {
            let t = i[Math.max(0, e - 1)],
              h = i[Math.min(l, e + 1)],
              o = h.x - t.x,
              r = h.y - t.y,
              n = Math.hypot(o, r) || 1,
              f = Math.max(.1, this.size * (e / l) * .45),
              d = -r / n * f,
              c = o / n * f;
            a.push(i[e].x + d, i[e].y + c), s.push(i[e].x - d, i[e].y - c)
          }
          e.save(), e.globalAlpha = .5 * t, e.fillStyle = this.trailColor, e.beginPath(), e.moveTo(a[0], a[1]);
          for (let t = 2; t < a.length; t += 2) e.lineTo(a[t], a[t + 1]);
          for (let t = s.length - 2; t >= 0; t -= 2) e.lineTo(s[t], s[t + 1]);
          e.closePath(), e.fill(), e.restore()
        }
        draw(e) {
          let t;
          if (this.delay > 0) return;
          let i = a(this.alphaFn ? this.alphaFn(this) : (t = this.t) < .55 ? 1 : 1 - f((t - .55) / .45), 0, 1);
          if (i <= .01) return;
          let l = this.scaleFn ? this.scaleFn(this) : .7 + .3 * d(this.age / 160);
          if (l <= .01) return;
          let s = this.x,
            h = this.y;
          if (this.stepMs) {
            let e = Math.floor(this.age / this.stepMs);
            e !== this.frame && (this.frame = e, this.hx = this.x, this.hy = this.y), s = this.hx, h = this.hy
          }
          this.snap && (s = Math.round(s / this.snap) * this.snap, h = Math.round(h / this.snap) * this.snap), this.history.length > 0 && this.drawTrail(e, i), e.save(), e.globalAlpha = i, e.translate(s, h), e.rotate(this.rot), e.scale(l, l), this.paintFn(e, this), e.restore()
        }
      }
      class b {
        constructor(e, t, i, l, a, s, h = 1, o = 0) {
          this.x = e, this.y = t, this.color = i, this.r0 = l, this.r1 = a, this.life = s, this.peak = h, this.delay = o, this.layer = "glow", this.age = 0
        }
        update(e) {
          return this.delay > 0 ? (this.delay -= e, !0) : (this.age += e, this.age < this.life)
        }
        draw(e) {
          if (this.delay > 0) return;
          let t = this.age / this.life;
          y(e, this.color, this.x, this.y, s(this.r0, this.r1, r(t)), this.peak * Math.pow(1 - t, 2))
        }
      }
      class v {
        constructor(e) {
          this.o = e, this.layer = "glow", this.age = 0, this.delay = e.delay ?? 0
        }
        update(e) {
          return this.delay > 0 ? (this.delay -= e, !0) : (this.age += e, this.age < this.o.life)
        }
        draw(e) {
          if (this.delay > 0) return;
          let {
            x: t,
            y: i,
            maxR: s,
            life: h,
            width: o,
            tone: r,
            peak: n = 1,
            line: f
          } = this.o, d = this.age / h, c = Math.max(1, s * (1 - Math.pow(1 - a(d, 0, 1), 5))), g = n * Math.pow(1 - d, 1.5), p = o * (1 - .55 * d) + .6, y = e.createRadialGradient(t, i, Math.max(0, c - p), t, i, c + p);
          y.addColorStop(0, r(0, 0, 0)), y.addColorStop(.5, r(0, 8, .5 * g)), y.addColorStop(.72, r(0, 22, .9 * g)), y.addColorStop(1, r(0, 0, 0)), e.save(), e.globalCompositeOperation = "lighter", e.fillStyle = y, e.beginPath(), e.arc(t, i, c + p, 0, l), e.fill(), f && (e.globalCompositeOperation = "source-over", e.strokeStyle = r(0, 28, .9 * g), e.lineWidth = 1.2 * (1 - .5 * d), e.beginPath(), e.arc(t, i, c, 0, l), e.stroke()), e.restore()
        }
      }
    }
  }
]);