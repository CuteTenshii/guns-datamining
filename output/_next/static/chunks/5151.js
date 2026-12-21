"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [5151], {
    75151: (e, s, l) => {
      l.r(s), l.d(s, {
        default: () => m
      });
      var a = l(95155);
      l(12115);
      var i = l(54535),
        n = l.n(i),
        c = l(13782),
        r = l(81934),
        d = l(99353),
        t = l(32240);

      function m({
        opened: e,
        onClose: s,
        onSave: l,
        options: i,
        selected: h,
        onSelect: u,
        isPremium: o,
        labels: x,
        noneDescription: b,
        overlayClassName: p,
        hidePremium: j = !1,
        extra: v
      }) {
        let N = i.find(e => e.value === h),
          f = !!(N?.premium && !o);
        return (0, a.jsxs)(c.A, {
          opened: e,
          onClose: s,
          centered: !0,
          size: "auto",
          title: x.title,
          bodyClassName: n().body,
          overlayClassName: p,
          children: [(0, a.jsx)("div", {
            className: n().grid,
            children: i.map(e => (0, a.jsxs)("div", {
              "data-effect-tile": !0,
              className: `${n().tile} ${h===e.value?n().tileSelected:""}`,
              ...(0, t.A)(() => u(e.value)),
              children: [e.premium && !j && (0, a.jsx)("div", {
                className: n().lock,
                children: o ? d.A.premium : d.A.lock
              }), (0, a.jsx)("div", {
                className: n().thumb,
                children: e.thumb
              }), (0, a.jsx)("div", {
                className: n().tileFooter,
                children: (0, a.jsx)("span", {
                  className: n().tileLabel,
                  children: e.label
                })
              })]
            }, e.value))
          }), N && (0, a.jsxs)("div", {
            className: n().info,
            children: [(0, a.jsx)("h1", {
              children: N.label
            }), (!j || "none" === h && b) && (0, a.jsx)("span", {
              children: "none" === h && b ? b : x.describe(N.premium ? (0, a.jsx)("span", {
                className: n().premiumText,
                children: x.premiumLabel
              }) : x.freeLabel)
            })]
          }), v && (0, a.jsx)("div", {
            className: n().extra,
            children: v
          }), (0, a.jsxs)("div", {
            className: n().footer,
            children: [(0, a.jsx)("span", {
              className: `${n().button} ${n().buttonGhost}`,
              ...(0, t.A)(s),
              children: x.cancel
            }), f ? (0, a.jsx)(r.A, {
              href: "/pricing",
              target: "_blank",
              children: x.buy
            }) : (0, a.jsx)("span", {
              className: n().button,
              ...(0, t.A)(l),
              children: x.save
            })]
          })]
        })
      }
    }
  }
]);