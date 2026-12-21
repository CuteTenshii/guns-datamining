"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [6015, 8396], {
    68396: (e, t, n) => {
      n.r(t), n.d(t, {
        createClickFx: () => s
      });
      var i = n(98705),
        r = n(89440);
      class o {
        constructor(e, t, n, i) {
          this.inner = e, this.ox = t, this.oy = n, this.scale = i, this.layer = e.layer
        }
        update(e, t) {
          return this.inner.update(e, e => t(new o(e, this.ox, this.oy, this.scale)))
        }
        draw(e) {
          e.save(), e.translate(this.ox, this.oy), e.scale(this.scale, this.scale), e.translate(-this.ox, -this.oy), this.inner.draw(e), e.restore()
        }
      }

      function s({
        host: e,
        zIndex: t = 2147483e3,
        effect: n,
        color: a,
        natural: l = !1,
        size: h = 1
      }) {
        let d = document.createElement("canvas");
        d.style.cssText = `position:${e?"absolute":"fixed"};left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:${t}`, (e ?? document.body).appendChild(d);
        let c = d.getContext("2d"),
          u = n,
          w = a,
          f = l,
          m = h,
          p = {
            tone: (0, r.PK)(a),
            natural: l
          },
          g = [],
          x = 0,
          v = -1 / 0,
          y = 0,
          b = !1,
          E = 0,
          C = 0,
          k = 0,
          z = 1,
          M = () => {
            let e = f ? r.rY[u] ?? w : w;
            p = {
              tone: (0, r.PK)(e),
              natural: f
            }
          };
        M();
        let T = () => {
          b && (C = e ? e.clientWidth : window.innerWidth, k = e ? e.clientHeight : window.innerHeight, z = Math.min(window.devicePixelRatio || 1, 2), d.width = Math.max(1, Math.round(C * z)), d.height = Math.max(1, Math.round(k * z)))
        };
        d.width = 1, d.height = 1;
        let F = () => {
            b = !1, d.width = 1, d.height = 1
          },
          _ = e ? new ResizeObserver(T) : null;
        _?.observe(e), e || window.addEventListener("resize", T);
        let q = e => {
          if (!c) return;
          let t = (0, i.qE)(e - E, 0, 50);
          E = e, c.setTransform(z, 0, 0, z, 0, 0), c.clearRect(0, 0, C, k);
          let n = 0,
            r = [];
          for (let e of g) {
            let i = [],
              o = e => i.push(e),
              s = [];
            for (let n of e) n.update(t, o) && s.push(n);
            let a = i.length ? s.concat(i) : s;
            a.length && (r.push(a), n += a.length)
          }
          for (; n > 700 && r.length > 1;) n -= r.shift().length;
          for (let e of g = r)
            for (let t of e) "glow" === t.layer && t.draw(c);
          for (let e of g)
            for (let t of e) "glow" !== t.layer && t.draw(c);
          (x = g.length ? requestAnimationFrame(q) : 0) || (y = window.setTimeout(F, 2e3))
        };
        return {
          burst(e, t) {
            if (!c || "none" === u) return;
            let n = performance.now();
            if (n - v < 40) return;
            let i = r.a7[u];
            if (!i) return;
            v = n, clearTimeout(y), b || (b = !0, T());
            let s = i(e, t, p);
            g.push(1 === m ? s : s.map(n => new o(n, e, t, m))), x || (E = n, x = requestAnimationFrame(q))
          },
          setEffect(e) {
            u = e, M()
          },
          setColor(e) {
            w = e, M()
          },
          setNatural(e) {
            f = e, M()
          },
          setSize(e) {
            m = e
          },
          destroy() {
            x && cancelAnimationFrame(x), x = 0, clearTimeout(y), g = [], _?.disconnect(), e || window.removeEventListener("resize", T), d.remove()
          }
        }
      }
    }
  }
]);