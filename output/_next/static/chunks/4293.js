"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [4293], {
    5677: (e, t, n) => {
      let r;
      n.d(t, {
        _s: () => nM
      });
      var o, a, i, u, l, c, s, d = n(12115),
        f = n.t(d, 2),
        p = Object.defineProperty,
        m = (e, t) => p(e, "name", {
          value: t,
          configurable: !0
        }),
        v = !!("u" > typeof window && window.document && window.document.createElement);

      function h(e, t, {
        checkForDefaultPrevented: n = !0
      } = {}) {
        return m(function(r) {
          if (e?.(r), !1 === n || !r || !r.defaultPrevented) return t?.(r)
        }, "handleEvent")
      }

      function g(e) {
        if (!v) throw Error("Cannot access document outside of the DOM");
        return e?.ownerDocument ?? document
      }

      function w(e) {
        return "IFRAME" === e.tagName
      }
      m(h, "composeEventHandlers"), m(function(e) {
        if (!v) throw Error("Cannot access window outside of the DOM");
        return e?.ownerDocument?.defaultView ?? window
      }, "getOwnerWindow"), m(g, "getOwnerDocument"), m(function e(t, n = !1) {
        let {
          activeElement: r
        } = g(t);
        if (!r?.nodeName) return null;
        if (w(r) && r.contentDocument) return e(r.contentDocument.body, n);
        if (n) {
          let e = r.getAttribute("aria-activedescendant");
          if (e) {
            let t = g(r).getElementById(e);
            if (t) return t
          }
        }
        return r
      }, "getActiveElement"), m(w, "isFrame");
      var y = Object.defineProperty,
        b = (e, t) => y(e, "name", {
          value: t,
          configurable: !0
        });

      function E(e, t) {
        if ("function" == typeof e) return e(t);
        null != e && (e.current = t)
      }

      function C(...e) {
        return t => {
          let n = !1,
            r = e.map(e => {
              let r = E(e, t);
              return n || "function" != typeof r || (n = !0), r
            });
          if (n) return () => {
            for (let t = 0; t < r.length; t++) {
              let n = r[t];
              "function" == typeof n ? n() : E(e[t], null)
            }
          }
        }
      }

      function R(...e) {
        return d.useCallback(C(...e), e)
      }
      b(E, "setRef"), b(C, "composeRefs"), b(R, "useComposedRefs");
      var x = n(95155),
        S = Object.defineProperty,
        P = (e, t) => S(e, "name", {
          value: t,
          configurable: !0
        });

      function D(e, t = []) {
        let n = [];

        function r(t, r) {
          let o = d.createContext(r);
          o.displayName = t + "Context";
          let a = n.length;
          n = [...n, r];
          let i = P(t => {
            let {
              scope: n,
              children: r,
              ...i
            } = t, u = n?.[e]?.[a] || o, l = d.useMemo(() => i, Object.values(i));
            return (0, x.jsx)(u.Provider, {
              value: l,
              children: r
            })
          }, "Provider");

          function u(n, i, l = {}) {
            let {
              optional: c = !1
            } = l, s = i?.[e]?.[a] || o, f = d.useContext(s);
            if (f) return f;
            if (void 0 !== r) return r;
            if (!c) throw Error(`\`${n}\` must be used within \`${t}\``)
          }
          return i.displayName = t + "Provider", P(u, "useContext"), [i, u]
        }
        P(r, "createContext");
        let o = P(() => {
          let t = n.map(e => d.createContext(e));
          return P(function(n) {
            let r = n?.[e] || t;
            return d.useMemo(() => ({
              [`__scope${e}`]: {
                ...n,
                [e]: r
              }
            }), [n, r])
          }, "useScope")
        }, "createScope");
        return o.scopeName = e, [r, O(o, ...t)]
      }

      function O(...e) {
        let t = e[0];
        if (1 === e.length) return t;
        let n = P(() => {
          let n = e.map(e => ({
            useScope: e(),
            scopeName: e.scopeName
          }));
          return P(function(e) {
            let r = n.reduce((t, {
              useScope: n,
              scopeName: r
            }) => {
              let o = n(e)[`__scope${r}`];
              return {
                ...t,
                ...o
              }
            }, {});
            return d.useMemo(() => ({
              [`__scope${t.scopeName}`]: r
            }), [r])
          }, "useComposedScopes")
        }, "createScope");
        return n.scopeName = t.scopeName, n
      }
      P(function(e, t) {
        let n = d.createContext(t);
        n.displayName = e + "Context";
        let r = P(e => {
          let {
            children: t,
            ...r
          } = e, o = d.useMemo(() => r, Object.values(r));
          return (0, x.jsx)(n.Provider, {
            value: o,
            children: t
          })
        }, "Provider");

        function o(r, a = {}) {
          let {
            optional: i = !1
          } = a, u = d.useContext(n);
          if (u) return u;
          if (void 0 !== t) return t;
          if (!i) throw Error(`\`${r}\` must be used within \`${e}\``)
        }
        return r.displayName = e + "Provider", P(o, "useContext"), [r, o]
      }, "createContext"), P(D, "createContextScope"), P(O, "composeContextScopes");
      var T = globalThis?.document ? d.useLayoutEffect : () => {},
        M = Object.defineProperty,
        N = f[" useId ".trim().toString()] || (() => void 0),
        k = 0;

      function L(e) {
        let [t, n] = d.useState(N());
        return T(() => {
          e || n(e => e ?? String(k++))
        }, [e]), e || (t ? `radix-${t}` : "")
      }
      M(L, "name", {
        value: "useId",
        configurable: !0
      });
      var A = Object.defineProperty,
        F = f[" useEffectEvent ".trim().toString()],
        j = f[" useInsertionEffect ".trim().toString()];

      function I(e) {
        if ("function" == typeof F) return F(e);
        let t = d.useRef(() => {
          throw Error("Cannot call an event handler while rendering.")
        });
        return "function" == typeof j ? j(() => {
          t.current = e
        }) : T(() => {
          t.current = e
        }), d.useMemo(() => (...e) => t.current?.(...e), [])
      }
      A(I, "name", {
        value: "useEffectEvent",
        configurable: !0
      });
      var $ = Object.defineProperty,
        W = (e, t) => $(e, "name", {
          value: t,
          configurable: !0
        }),
        _ = f[" useInsertionEffect ".trim().toString()] || T;

      function B({
        prop: e,
        defaultProp: t,
        onChange: n = W(() => {}, "onChange"),
        caller: r
      }) {
        let [o, a, i] = H({
          defaultProp: t,
          onChange: n
        }), u = void 0 !== e, l = u ? e : o;
        return [l, d.useCallback(t => {
          if (u) {
            let n = z(t) ? t(e) : t;
            n !== e && i.current?.(n)
          } else a(t)
        }, [u, e, a, i])]
      }

      function H({
        defaultProp: e,
        onChange: t
      }) {
        let [n, r] = d.useState(e), o = d.useRef(n), a = d.useRef(t);
        return _(() => {
          a.current = t
        }, [t]), d.useEffect(() => {
          o.current !== n && (a.current?.(n), o.current = n)
        }, [n, o]), [n, r, a]
      }

      function z(e) {
        return "function" == typeof e
      }
      W(B, "useControllableState"), W(H, "useUncontrolledState"), W(z, "isFunction");
      var U = Symbol("RADIX:SYNC_STATE");
      W(function(e, t, n, r) {
        let {
          prop: o,
          defaultProp: a,
          onChange: i,
          caller: u
        } = t, l = void 0 !== o, c = I(i), s = [{
          ...n,
          state: a
        }];
        r && s.push(r);
        let [f, p] = d.useReducer((t, n) => {
          if (n.type === U) return {
            ...t,
            state: n.state
          };
          let r = e(t, n);
          return l && !Object.is(r.state, t.state) && c(r.state), r
        }, ...s), m = f.state, v = d.useRef(m);
        d.useEffect(() => {
          v.current !== m && (v.current = m, l || c(m))
        }, [m, v, l]);
        let h = d.useMemo(() => void 0 !== o ? {
          ...f,
          state: o
        } : f, [f, o]);
        return d.useEffect(() => {
          l && !Object.is(o, f.state) && p({
            type: U,
            state: o
          })
        }, [o, f.state, l]), [h, p]
      }, "useControllableStateReducer");
      var Y = n(47650),
        V = Object.defineProperty,
        q = (e, t) => V(e, "name", {
          value: t,
          configurable: !0
        });

      function X(e) {
        let t = d.forwardRef((t, n) => {
          let {
            children: r,
            ...o
          } = t, a = null, i = !1, u = [];
          et(r) && "function" == typeof ea && (r = ea(r._payload)), d.Children.forEach(r, e => {
            if (Q(e)) {
              i = !0;
              let t = "child" in e.props ? e.props.child : e.props.children;
              et(t) && "function" == typeof ea && (t = ea(t._payload)), a = Z(e, t), u.push(a?.props?.children)
            } else u.push(e)
          }), a ? a = d.cloneElement(a, void 0, u) : !i && 1 === d.Children.count(r) && d.isValidElement(r) && (a = r);
          let l = a ? J(a) : void 0,
            c = R(n, l);
          if (!a) {
            if (r || 0 === r) throw Error(i ? eo(e) : er(e));
            return r
          }
          let s = G(o, a.props ?? {});
          return a.type !== d.Fragment && (s.ref = n ? c : l), d.cloneElement(a, s)
        });
        return t.displayName = `${e}.Slot`, t
      }
      q(X, "createSlot");
      var K = Symbol.for("radix.slottable");
      q(function(e) {
        let t = q(e => "child" in e ? e.children(e.child) : e.children, "Slottable");
        return t.displayName = `${e}.Slottable`, t.__radixId = K, t
      }, "createSlottable");
      var Z = q((e, t) => {
        if ("child" in e.props) {
          let t = e.props.child;
          return d.isValidElement(t) ? d.cloneElement(t, void 0, e.props.children(t.props.children)) : null
        }
        return d.isValidElement(t) ? t : null
      }, "getSlottableElementFromSlottable");

      function G(e, t) {
        let n = {
          ...t
        };
        for (let r in t) {
          let o = e[r],
            a = t[r];
          /^on[A-Z]/.test(r) ? o && a ? n[r] = (...e) => {
            let t = a(...e);
            return o(...e), t
          } : o && (n[r] = o) : "style" === r ? n[r] = {
            ...o,
            ...a
          } : "className" === r && (n[r] = [o, a].filter(Boolean).join(" "))
        }
        return {
          ...e,
          ...n
        }
      }

      function J(e) {
        let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get,
          n = t && "isReactWarning" in t && t.isReactWarning;
        return n ? e.ref : (n = (t = Object.getOwnPropertyDescriptor(e, "ref")?.get) && "isReactWarning" in t && t.isReactWarning) ? e.props.ref : e.props.ref || e.ref
      }

      function Q(e) {
        return d.isValidElement(e) && "function" == typeof e.type && "__radixId" in e.type && e.type.__radixId === K
      }
      q(G, "mergeProps"), q(J, "getElementRef"), q(Q, "isSlottable");
      var ee = Symbol.for("react.lazy");

      function et(e) {
        return null != e && "object" == typeof e && "$$typeof" in e && e.$$typeof === ee && "_payload" in e && en(e._payload)
      }

      function en(e) {
        return "object" == typeof e && null !== e && "then" in e
      }
      q(et, "isLazyComponent"), q(en, "isPromiseLike");
      var er = q(e => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"),
        eo = q(e => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"),
        ea = f[" use ".trim().toString()],
        ei = Object.defineProperty,
        eu = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"].reduce((e, t) => {
          let n = X(`Primitive.${t}`),
            r = d.forwardRef((e, r) => {
              let {
                asChild: o,
                ...a
              } = e;
              return "u" > typeof window && (window[Symbol.for("radix-ui")] = !0), (0, x.jsx)(o ? n : t, {
                ...a,
                ref: r
              })
            });
          return r.displayName = `Primitive.${t}`, {
            ...e,
            [t]: r
          }
        }, {});

      function el(e, t) {
        e && Y.flushSync(() => e.dispatchEvent(t))
      }

      function ec(e) {
        let t = d.useRef(e);
        return d.useEffect(() => {
          t.current = e
        }), d.useMemo(() => (...e) => t.current?.(...e), [])
      }
      ei(el, "name", {
        value: "dispatchDiscreteCustomEvent",
        configurable: !0
      }), (0, Object.defineProperty)(ec, "name", {
        value: "useCallbackRef",
        configurable: !0
      });
      var es = Object.defineProperty,
        ed = (e, t) => es(e, "name", {
          value: t,
          configurable: !0
        }),
        ef = "dismissableLayer.update",
        ep = d.createContext({
          layers: new Set,
          layersWithOutsidePointerEventsDisabled: new Set,
          branches: new Set,
          dismissableSurfaces: new Set
        }),
        em = d.forwardRef(ed(function(e, t) {
          let {
            disableOutsidePointerEvents: n = !1,
            deferPointerDownOutside: r = !1,
            onEscapeKeyDown: o,
            onPointerDownOutside: a,
            onFocusOutside: i,
            onInteractOutside: u,
            onDismiss: l,
            ...c
          } = e, f = d.useContext(ep), [p, m] = d.useState(null), v = p?.ownerDocument ?? globalThis?.document, [, g] = d.useState({}), w = R(t, m), y = Array.from(f.layers), [b] = [...f.layersWithOutsidePointerEventsDisabled].slice(-1), E = b ? y.indexOf(b) : -1, C = p ? y.indexOf(p) : -1, S = f.layersWithOutsidePointerEventsDisabled.size > 0, P = C >= E, D = d.useRef(!1), O = eg(e => {
            a?.(e), u?.(e), e.defaultPrevented || l?.()
          }, {
            ownerDocument: v,
            deferPointerDownOutside: r,
            isDeferredPointerDownOutsideRef: D,
            dismissableSurfaces: f.dismissableSurfaces,
            shouldHandlePointerDownOutside: d.useCallback(e => {
              if (!(e instanceof Node)) return !1;
              let t = [...f.branches].some(t => t.contains(e));
              return P && !t
            }, [f.branches, P])
          }), T = ew(e => {
            if (r && D.current) return;
            let t = e.target;
            ![...f.branches].some(e => e.contains(t)) && (i?.(e), u?.(e), e.defaultPrevented || l?.())
          }, v), M = !!p && C === y.length - 1, N = ec(e => {
            "Escape" === e.key && (o?.(e), !e.defaultPrevented && l && (e.preventDefault(), l()))
          });
          return d.useEffect(() => {
            if (M) return v.addEventListener("keydown", N, {
              capture: !0
            }), () => v.removeEventListener("keydown", N, {
              capture: !0
            })
          }, [v, M, N]), d.useEffect(() => {
            if (p) return n && (0 === f.layersWithOutsidePointerEventsDisabled.size && (s = v.body.style.pointerEvents, v.body.style.pointerEvents = "none"), f.layersWithOutsidePointerEventsDisabled.add(p)), f.layers.add(p), ey(), () => {
              n && (f.layersWithOutsidePointerEventsDisabled.delete(p), 0 === f.layersWithOutsidePointerEventsDisabled.size && (v.body.style.pointerEvents = s))
            }
          }, [p, v, n, f]), d.useEffect(() => () => {
            p && (f.layers.delete(p), f.layersWithOutsidePointerEventsDisabled.delete(p), ey())
          }, [p, f]), d.useEffect(() => {
            let e = ed(() => g({}), "handleUpdate");
            return document.addEventListener(ef, e), () => document.removeEventListener(ef, e)
          }, []), (0, x.jsx)(eu.div, {
            ...c,
            ref: w,
            style: {
              pointerEvents: S ? P ? "auto" : "none" : void 0,
              ...e.style
            },
            onFocusCapture: h(e.onFocusCapture, T.onFocusCapture),
            onBlurCapture: h(e.onBlurCapture, T.onBlurCapture),
            onPointerDownCapture: h(e.onPointerDownCapture, O.onPointerDownCapture)
          })
        }, "DismissableLayer"));

      function ev() {
        let e = d.useContext(ep),
          [t, n] = d.useState(null);
        return d.useEffect(() => {
          if (t) return e.dismissableSurfaces.add(t), () => {
            e.dismissableSurfaces.delete(t)
          }
        }, [t, e.dismissableSurfaces]), n
      }
      ed(ev, "useDismissableLayerSurface");
      var eh = ed(() => !0, "IS_TRUE");

      function eg(e, t) {
        let {
          ownerDocument: n = globalThis?.document,
          deferPointerDownOutside: r = !1,
          isDeferredPointerDownOutsideRef: o,
          dismissableSurfaces: a,
          shouldHandlePointerDownOutside: i = eh
        } = t, u = ec(e), l = d.useRef(!1), c = d.useRef(!1), s = d.useRef(new Map), f = d.useRef(() => {});
        return d.useEffect(() => {
          function e() {
            c.current = !1, o.current = !1, s.current.clear()
          }

          function t() {
            return Array.from(s.current.values()).some(Boolean)
          }

          function d(e) {
            if (!c.current) return;
            let t = e.target;
            t instanceof Node && [...a].some(e => e.contains(t)) || s.current.set(e.type, !0), "click" === e.type && window.setTimeout(() => {
              c.current && f.current()
            }, 0)
          }

          function p(e) {
            c.current && s.current.set(e.type, !1)
          }
          ed(e, "resetOutsideInteraction"), ed(t, "isOutsideInteractionIntercepted"), ed(d, "handleInteractionCapture"), ed(p, "handleInteractionBubble");
          let m = ed(a => {
              if (a.target && !l.current) {
                let d = function() {
                  n.removeEventListener("click", f.current);
                  let r = t();
                  e(), r || eb("dismissableLayer.pointerDownOutside", u, p, {
                    discrete: !0
                  })
                };
                if (ed(d, "handleAndDispatchPointerDownOutsideEvent"), !i(a.target)) {
                  n.removeEventListener("click", f.current), e(), l.current = !1;
                  return
                }
                let p = {
                  originalEvent: a
                };
                c.current = !0, o.current = r && 0 === a.button, s.current.clear(), r && 0 === a.button ? (n.removeEventListener("click", f.current), f.current = d, n.addEventListener("click", f.current, {
                  once: !0
                })) : d()
              } else n.removeEventListener("click", f.current), e();
              l.current = !1
            }, "handlePointerDown"),
            v = ["pointerup", "mousedown", "mouseup", "touchstart", "touchend", "click"];
          for (let e of v) n.addEventListener(e, d, !0), n.addEventListener(e, p);
          let h = window.setTimeout(() => {
            n.addEventListener("pointerdown", m)
          }, 0);
          return () => {
            for (let e of (window.clearTimeout(h), n.removeEventListener("pointerdown", m), n.removeEventListener("click", f.current), v)) n.removeEventListener(e, d, !0), n.removeEventListener(e, p)
          }
        }, [n, u, r, o, a, i]), {
          onPointerDownCapture: ed(() => l.current = !0, "onPointerDownCapture")
        }
      }

      function ew(e, t = globalThis?.document) {
        let n = ec(e),
          r = d.useRef(!1);
        return d.useEffect(() => {
          let e = ed(e => {
            e.target && !r.current && eb("dismissableLayer.focusOutside", n, {
              originalEvent: e
            }, {
              discrete: !1
            })
          }, "handleFocus");
          return t.addEventListener("focusin", e), () => t.removeEventListener("focusin", e)
        }, [t, n]), {
          onFocusCapture: ed(() => r.current = !0, "onFocusCapture"),
          onBlurCapture: ed(() => r.current = !1, "onBlurCapture")
        }
      }

      function ey() {
        let e = new CustomEvent(ef);
        document.dispatchEvent(e)
      }

      function eb(e, t, n, {
        discrete: r
      }) {
        let o = n.originalEvent.target,
          a = new CustomEvent(e, {
            bubbles: !1,
            cancelable: !0,
            detail: n
          });
        t && o.addEventListener(e, t, {
          once: !0
        }), r ? el(o, a) : o.dispatchEvent(a)
      }
      ed(eg, "usePointerDownOutside"), ed(ew, "useFocusOutside"), ed(ey, "dispatchUpdate"), ed(eb, "handleAndDispatchCustomEvent");
      var eE = Object.defineProperty,
        eC = (e, t) => eE(e, "name", {
          value: t,
          configurable: !0
        }),
        eR = "focusScope.autoFocusOnMount",
        ex = "focusScope.autoFocusOnUnmount",
        eS = {
          bubbles: !1,
          cancelable: !0
        },
        eP = d.forwardRef(eC(function(e, t) {
          let {
            loop: n = !1,
            trapped: r = !1,
            onMountAutoFocus: o,
            onUnmountAutoFocus: a,
            ...i
          } = e, [u, l] = d.useState(null), c = ec(o), s = ec(a), f = d.useRef(null), p = R(t, l), m = d.useRef({
            paused: !1,
            pause() {
              this.paused = !0
            },
            resume() {
              this.paused = !1
            }
          }).current;
          d.useEffect(() => {
            if (r) {
              let e = function(e) {
                  if (m.paused || !u) return;
                  let t = e.target;
                  u.contains(t) ? f.current = t : eL(f.current, {
                    select: !0
                  })
                },
                t = function(e) {
                  if (m.paused || !u) return;
                  let t = e.relatedTarget;
                  null !== t && (u.contains(t) || eL(f.current, {
                    select: !0
                  }))
                },
                n = function(e) {
                  if (document.activeElement === document.body)
                    for (let t of e) t.removedNodes.length > 0 && eL(u)
                };
              eC(e, "handleFocusIn"), eC(t, "handleFocusOut"), eC(n, "handleMutations"), document.addEventListener("focusin", e), document.addEventListener("focusout", t);
              let r = new MutationObserver(n);
              return u && r.observe(u, {
                childList: !0,
                subtree: !0
              }), () => {
                document.removeEventListener("focusin", e), document.removeEventListener("focusout", t), r.disconnect()
              }
            }
          }, [r, u, m.paused]), d.useEffect(() => {
            if (u) {
              eA.add(m);
              let e = document.activeElement;
              if (!u.contains(e)) {
                let t = new CustomEvent(eR, eS);
                u.addEventListener(eR, c), u.dispatchEvent(t), t.defaultPrevented || (eD(eI(eT(u)), {
                  select: !0
                }), document.activeElement === e && eL(u))
              }
              return () => {
                u.removeEventListener(eR, c), setTimeout(() => {
                  let t = new CustomEvent(ex, eS);
                  u.addEventListener(ex, s), u.dispatchEvent(t), t.defaultPrevented || eL(e ?? document.body, {
                    select: !0
                  }), u.removeEventListener(ex, s), eA.remove(m)
                }, 0)
              }
            }
          }, [u, c, s, m]);
          let v = d.useCallback(e => {
            if (!n && !r || m.paused) return;
            let t = "Tab" === e.key && !e.altKey && !e.ctrlKey && !e.metaKey,
              o = document.activeElement;
            if (t && o) {
              let t = e.currentTarget,
                [r, a] = eO(t);
              r && a ? e.shiftKey || o !== a ? e.shiftKey && o === r && (e.preventDefault(), n && eL(a, {
                select: !0
              })) : (e.preventDefault(), n && eL(r, {
                select: !0
              })) : o === t && e.preventDefault()
            }
          }, [n, r, m.paused]);
          return (0, x.jsx)(eu.div, {
            tabIndex: -1,
            ...i,
            ref: p,
            onKeyDown: v
          })
        }, "FocusScope"));

      function eD(e, {
        select: t = !1
      } = {}) {
        let n = document.activeElement;
        for (let r of e)
          if (eL(r, {
              select: t
            }), document.activeElement !== n) return
      }

      function eO(e) {
        let t = eT(e);
        return [eM(t, e), eM(t.reverse(), e)]
      }

      function eT(e) {
        let t = [],
          n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
            acceptNode: eC(e => {
              let t = "INPUT" === e.tagName && "hidden" === e.type;
              return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
            }, "acceptNode")
          });
        for (; n.nextNode();) t.push(n.currentNode);
        return t
      }

      function eM(e, t) {
        let n = "function" == typeof t.checkVisibility && t.checkVisibility({
          checkVisibilityCSS: !0
        });
        for (let r of e)
          if (!(n ? !r.checkVisibility({
              checkVisibilityCSS: !0
            }) : eN(r, {
              upTo: t
            }))) return r
      }

      function eN(e, {
        upTo: t
      }) {
        if ("hidden" === getComputedStyle(e).visibility) return !0;
        for (; e && (void 0 === t || e !== t);) {
          if ("none" === getComputedStyle(e).display) return !0;
          e = e.parentElement
        }
        return !1
      }

      function ek(e) {
        return e instanceof HTMLInputElement && "select" in e
      }

      function eL(e, {
        select: t = !1
      } = {}) {
        if (e && e.focus) {
          let n = document.activeElement;
          e.focus({
            preventScroll: !0
          }), e !== n && ek(e) && t && e.select()
        }
      }
      eC(eD, "focusFirst"), eC(eO, "getTabbableEdges"), eC(eT, "getTabbableCandidates"), eC(eM, "findVisible"), eC(eN, "isHidden"), eC(ek, "isSelectableInput"), eC(eL, "focus");
      var eA = eF();

      function eF() {
        let e = [];
        return {
          add(t) {
            let n = e[0];
            t !== n && n?.pause(), (e = ej(e, t)).unshift(t)
          },
          remove(t) {
            e = ej(e, t), e[0]?.resume()
          }
        }
      }

      function ej(e, t) {
        let n = [...e],
          r = n.indexOf(t);
        return -1 !== r && n.splice(r, 1), n
      }

      function eI(e) {
        return e.filter(e => "A" !== e.tagName)
      }
      eC(eF, "createFocusScopesStack"), eC(ej, "arrayRemove"), eC(eI, "removeLinks");
      var e$ = Object.defineProperty,
        eW = d.forwardRef(e$(function(e, t) {
          let {
            container: n,
            ...r
          } = e, [o, a] = d.useState(!1);
          T(() => a(!0), []);
          let i = n || o && globalThis?.document?.body;
          return i ? Y.createPortal((0, x.jsx)(eu.div, {
            ...r,
            ref: t
          }), i) : null
        }, "name", {
          value: "Portal",
          configurable: !0
        })),
        e_ = Object.defineProperty,
        eB = (e, t) => e_(e, "name", {
          value: t,
          configurable: !0
        });

      function eH(e, t) {
        return d.useReducer((e, n) => t[e][n] ?? e, e)
      }
      eB(eH, "useStateMachine");
      var ez = eB(e => {
        let {
          present: t,
          children: n
        } = e, r = eU(t), o = "function" == typeof n ? n({
          present: r.isPresent
        }) : d.Children.only(n), a = eV(r.ref, eX(o));
        return "function" == typeof n || r.isPresent ? d.cloneElement(o, {
          ref: a
        }) : null
      }, "Presence");

      function eU(e) {
        let [t, n] = d.useState(), r = d.useRef(null), o = d.useRef(e), a = d.useRef("none"), i = d.useRef(void 0), [u, l] = eH(e ? "mounted" : "unmounted", {
          mounted: {
            UNMOUNT: "unmounted",
            ANIMATION_OUT: "unmountSuspended"
          },
          unmountSuspended: {
            MOUNT: "mounted",
            ANIMATION_END: "unmounted"
          },
          unmounted: {
            MOUNT: "mounted"
          }
        });
        return d.useEffect(() => {
          "mounted" === u ? (a.current = i.current ?? eq(r.current), i.current = void 0) : a.current = "none"
        }, [u]), T(() => {
          let t = r.current,
            n = o.current;
          if (n !== e) {
            let r = a.current,
              u = eq(t);
            e ? (i.current = u, l("MOUNT")) : "none" === u || t?.display === "none" ? l("UNMOUNT") : n && r !== u ? l("ANIMATION_OUT") : l("UNMOUNT"), o.current = e
          }
        }, [e, l]), T(() => {
          if (t) {
            let e, n = t.ownerDocument.defaultView ?? window,
              i = eB(a => {
                let i = eq(r.current).includes(CSS.escape(a.animationName));
                if (a.target === t && i && (l("ANIMATION_END"), !o.current)) {
                  let r = t.style.animationFillMode;
                  t.style.animationFillMode = "forwards", e = n.setTimeout(() => {
                    "forwards" === t.style.animationFillMode && (t.style.animationFillMode = r)
                  })
                }
              }, "handleAnimationEnd"),
              u = eB(e => {
                e.target === t && (a.current = eq(r.current))
              }, "handleAnimationStart");
            return t.addEventListener("animationstart", u), t.addEventListener("animationcancel", i), t.addEventListener("animationend", i), () => {
              n.clearTimeout(e), t.removeEventListener("animationstart", u), t.removeEventListener("animationcancel", i), t.removeEventListener("animationend", i)
            }
          }
          l("ANIMATION_END")
        }, [t, l]), {
          isPresent: ["mounted", "unmountSuspended"].includes(u),
          ref: d.useCallback(e => {
            if (e) {
              let t = getComputedStyle(e);
              r.current = t, i.current = eq(t)
            } else r.current = null;
            n(e)
          }, [])
        }
      }

      function eY(e, t) {
        if ("function" == typeof e) return e(t);
        null != e && (e.current = t)
      }

      function eV(...e) {
        let t = d.useRef(e);
        return t.current = e, d.useCallback(e => {
          let n = t.current,
            r = !1,
            o = n.map(t => {
              let n = eY(t, e);
              return r || "function" != typeof n || (r = !0), n
            });
          if (r) return () => {
            for (let e = 0; e < o.length; e++) {
              let t = o[e];
              "function" == typeof t ? t() : eY(n[e], null)
            }
          }
        }, [])
      }

      function eq(e) {
        return e?.animationName || "none"
      }

      function eX(e) {
        let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get,
          n = t && "isReactWarning" in t && t.isReactWarning;
        return n ? e.ref : (n = (t = Object.getOwnPropertyDescriptor(e, "ref")?.get) && "isReactWarning" in t && t.isReactWarning) ? e.props.ref : e.props.ref || e.ref
      }
      eB(eU, "usePresence"), eB(eY, "setRef"), eB(eV, "useStableComposedRefs"), eB(eq, "getAnimationName"), eB(eX, "getElementRef");
      var eK = Object.defineProperty,
        eZ = (e, t) => eK(e, "name", {
          value: t,
          configurable: !0
        }),
        eG = 0,
        eJ = null;

      function eQ() {
        d.useEffect(() => {
          eJ || (eJ = {
            start: e0(),
            end: e0()
          });
          let {
            start: e,
            end: t
          } = eJ;
          return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== t && document.body.insertAdjacentElement("beforeend", t), eG++, () => {
            1 === eG && (eJ?.start.remove(), eJ?.end.remove(), eJ = null), eG = Math.max(0, eG - 1)
          }
        }, [])
      }

      function e0() {
        let e = document.createElement("span");
        return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e
      }
      eZ(function(e) {
        return eQ(), e.children
      }, "FocusGuards"), eZ(eQ, "useFocusGuards"), eZ(e0, "createFocusGuard");
      var e1 = function() {
        return (e1 = Object.assign || function(e) {
          for (var t, n = 1, r = arguments.length; n < r; n++)
            for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
          return e
        }).apply(this, arguments)
      };

      function e3(e, t) {
        var n = {};
        for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && 0 > t.indexOf(r) && (n[r] = e[r]);
        if (null != e && "function" == typeof Object.getOwnPropertySymbols)
          for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++) 0 > t.indexOf(r[o]) && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]]);
        return n
      }
      var e2 = ("function" == typeof SuppressedError && SuppressedError, "right-scroll-bar-position"),
        e5 = "width-before-scroll-bar";

      function e4(e, t) {
        return "function" == typeof e ? e(t) : e && (e.current = t), e
      }
      var e6 = "u" > typeof window ? d.useLayoutEffect : d.useEffect,
        e7 = new WeakMap,
        e8 = (void 0 === o && (o = {}), (void 0 === a && (a = function(e) {
          return e
        }), i = [], u = !1, l = {
          read: function() {
            if (u) throw Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
            return i.length ? i[i.length - 1] : null
          },
          useMedium: function(e) {
            var t = a(e, u);
            return i.push(t),
              function() {
                i = i.filter(function(e) {
                  return e !== t
                })
              }
          },
          assignSyncMedium: function(e) {
            for (u = !0; i.length;) {
              var t = i;
              i = [], t.forEach(e)
            }
            i = {
              push: function(t) {
                return e(t)
              },
              filter: function() {
                return i
              }
            }
          },
          assignMedium: function(e) {
            u = !0;
            var t = [];
            if (i.length) {
              var n = i;
              i = [], n.forEach(e), t = i
            }
            var r = function() {
                var n = t;
                t = [], n.forEach(e)
              },
              o = function() {
                return Promise.resolve().then(r)
              };
            o(), i = {
              push: function(e) {
                t.push(e), o()
              },
              filter: function(e) {
                return t = t.filter(e), i
              }
            }
          }
        }).options = e1({
          async: !0,
          ssr: !1
        }, o), l),
        e9 = function() {},
        te = d.forwardRef(function(e, t) {
          var n, r, o, a, i = d.useRef(null),
            u = d.useState({
              onScrollCapture: e9,
              onWheelCapture: e9,
              onTouchMoveCapture: e9
            }),
            l = u[0],
            c = u[1],
            s = e.forwardProps,
            f = e.children,
            p = e.className,
            m = e.removeScrollBar,
            v = e.enabled,
            h = e.shards,
            g = e.sideCar,
            w = e.noRelative,
            y = e.noIsolation,
            b = e.inert,
            E = e.allowPinchZoom,
            C = e.as,
            R = e.gapMode,
            x = e3(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]),
            S = (n = [i, t], r = function(e) {
              return n.forEach(function(t) {
                return e4(t, e)
              })
            }, (o = (0, d.useState)(function() {
              return {
                value: null,
                callback: r,
                facade: {
                  get current() {
                    return o.value
                  },
                  set current(e) {
                    var t = o.value;
                    t !== e && (o.value = e, o.callback(e, t))
                  }
                }
              }
            })[0]).callback = r, a = o.facade, e6(function() {
              var e = e7.get(a);
              if (e) {
                var t = new Set(e),
                  r = new Set(n),
                  o = a.current;
                t.forEach(function(e) {
                  r.has(e) || e4(e, null)
                }), r.forEach(function(e) {
                  t.has(e) || e4(e, o)
                })
              }
              e7.set(a, n)
            }, [n]), a),
            P = e1(e1({}, x), l);
          return d.createElement(d.Fragment, null, v && d.createElement(g, {
            sideCar: e8,
            removeScrollBar: m,
            shards: h,
            noRelative: w,
            noIsolation: y,
            inert: b,
            setCallbacks: c,
            allowPinchZoom: !!E,
            lockRef: i,
            gapMode: R
          }), s ? d.cloneElement(d.Children.only(f), e1(e1({}, P), {
            ref: S
          })) : d.createElement(void 0 === C ? "div" : C, e1({}, P, {
            className: p,
            ref: S
          }), f))
        });
      te.defaultProps = {
        enabled: !0,
        removeScrollBar: !0,
        inert: !1
      }, te.classNames = {
        fullWidth: e5,
        zeroRight: e2
      };
      var tt = function(e) {
        var t = e.sideCar,
          n = e3(e, ["sideCar"]);
        if (!t) throw Error("Sidecar: please provide `sideCar` property to import the right car");
        var r = t.read();
        if (!r) throw Error("Sidecar medium not found");
        return d.createElement(r, e1({}, n))
      };
      tt.isSideCarExport = !0;
      var tn = function() {
          var e = 0,
            t = null;
          return {
            add: function(r) {
              if (0 == e && (t = function() {
                  if (!document) return null;
                  var e = document.createElement("style");
                  e.type = "text/css";
                  var t = n.nc;
                  return t && e.setAttribute("nonce", t), e
                }())) {
                var o, a;
                (o = t).styleSheet ? o.styleSheet.cssText = r : o.appendChild(document.createTextNode(r)), a = t, (document.head || document.getElementsByTagName("head")[0]).appendChild(a)
              }
              e++
            },
            remove: function() {
              --e || !t || (t.parentNode && t.parentNode.removeChild(t), t = null)
            }
          }
        },
        tr = function() {
          var e = tn();
          return function(t, n) {
            d.useEffect(function() {
              return e.add(t),
                function() {
                  e.remove()
                }
            }, [t && n])
          }
        },
        to = function() {
          var e = tr();
          return function(t) {
            return e(t.styles, t.dynamic), null
          }
        },
        ta = {
          left: 0,
          top: 0,
          right: 0,
          gap: 0
        },
        ti = function(e) {
          return parseInt(e || "", 10) || 0
        },
        tu = function(e) {
          var t = window.getComputedStyle(document.body),
            n = t["padding" === e ? "paddingLeft" : "marginLeft"],
            r = t["padding" === e ? "paddingTop" : "marginTop"],
            o = t["padding" === e ? "paddingRight" : "marginRight"];
          return [ti(n), ti(r), ti(o)]
        },
        tl = function(e) {
          if (void 0 === e && (e = "margin"), "u" < typeof window) return ta;
          var t = tu(e),
            n = document.documentElement.clientWidth,
            r = window.innerWidth;
          return {
            left: t[0],
            top: t[1],
            right: t[2],
            gap: Math.max(0, r - n + t[2] - t[0])
          }
        },
        tc = to(),
        ts = "data-scroll-locked",
        td = function(e, t, n, r) {
          var o = e.left,
            a = e.top,
            i = e.right,
            u = e.gap;
          return void 0 === n && (n = "margin"), "\n  .".concat("with-scroll-bars-hidden", " {\n   overflow: hidden ").concat(r, ";\n   padding-right: ").concat(u, "px ").concat(r, ";\n  }\n  body[").concat(ts, "] {\n    overflow: hidden ").concat(r, ";\n    overscroll-behavior: contain;\n    ").concat([t && "position: relative ".concat(r, ";"), "margin" === n && "\n    padding-left: ".concat(o, "px;\n    padding-top: ").concat(a, "px;\n    padding-right: ").concat(i, "px;\n    margin-left:0;\n    margin-top:0;\n    margin-right: ").concat(u, "px ").concat(r, ";\n    "), "padding" === n && "padding-right: ".concat(u, "px ").concat(r, ";")].filter(Boolean).join(""), "\n  }\n  \n  .").concat(e2, " {\n    right: ").concat(u, "px ").concat(r, ";\n  }\n  \n  .").concat(e5, " {\n    margin-right: ").concat(u, "px ").concat(r, ";\n  }\n  \n  .").concat(e2, " .").concat(e2, " {\n    right: 0 ").concat(r, ";\n  }\n  \n  .").concat(e5, " .").concat(e5, " {\n    margin-right: 0 ").concat(r, ";\n  }\n  \n  body[").concat(ts, "] {\n    ").concat("--removed-body-scroll-bar-size", ": ").concat(u, "px;\n  }\n")
        },
        tf = function() {
          var e = parseInt(document.body.getAttribute(ts) || "0", 10);
          return isFinite(e) ? e : 0
        },
        tp = function() {
          d.useEffect(function() {
            return document.body.setAttribute(ts, (tf() + 1).toString()),
              function() {
                var e = tf() - 1;
                e <= 0 ? document.body.removeAttribute(ts) : document.body.setAttribute(ts, e.toString())
              }
          }, [])
        },
        tm = function(e) {
          var t = e.noRelative,
            n = e.noImportant,
            r = e.gapMode,
            o = void 0 === r ? "margin" : r;
          tp();
          var a = d.useMemo(function() {
            return tl(o)
          }, [o]);
          return d.createElement(tc, {
            styles: td(a, !t, o, n ? "" : "!important")
          })
        },
        tv = !1;
      if ("u" > typeof window) try {
        var th = Object.defineProperty({}, "passive", {
          get: function() {
            return tv = !0, !0
          }
        });
        window.addEventListener("test", th, th), window.removeEventListener("test", th, th)
      } catch (e) {
        tv = !1
      }
      var tg = !!tv && {
          passive: !1
        },
        tw = function(e, t) {
          if (!(e instanceof Element)) return !1;
          var n = window.getComputedStyle(e);
          return "hidden" !== n[t] && (n.overflowY !== n.overflowX || "TEXTAREA" === e.tagName || "visible" !== n[t])
        },
        ty = function(e, t) {
          var n = t.ownerDocument,
            r = t;
          do {
            if ("u" > typeof ShadowRoot && r instanceof ShadowRoot && (r = r.host), tb(e, r)) {
              var o = tE(e, r);
              if (o[1] > o[2]) return !0
            }
            r = r.parentNode
          } while (r && r !== n.body);
          return !1
        },
        tb = function(e, t) {
          return "v" === e ? tw(t, "overflowY") : tw(t, "overflowX")
        },
        tE = function(e, t) {
          return "v" === e ? [t.scrollTop, t.scrollHeight, t.clientHeight] : [t.scrollLeft, t.scrollWidth, t.clientWidth]
        },
        tC = function(e, t, n, r, o) {
          var a, i = (a = window.getComputedStyle(t).direction, "h" === e && "rtl" === a ? -1 : 1),
            u = i * r,
            l = n.target,
            c = t.contains(l),
            s = !1,
            d = u > 0,
            f = 0,
            p = 0;
          do {
            if (!l) break;
            var m = tE(e, l),
              v = m[0],
              h = m[1] - m[2] - i * v;
            (v || h) && tb(e, l) && (f += h, p += v);
            var g = l.parentNode;
            l = g && g.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? g.host : g
          } while (!c && l !== document.body || c && (t.contains(l) || t === l));
          return d && (o && 1 > Math.abs(f) || !o && u > f) ? s = !0 : !d && (o && 1 > Math.abs(p) || !o && -u > p) && (s = !0), s
        },
        tR = function(e) {
          return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0]
        },
        tx = function(e) {
          return [e.deltaX, e.deltaY]
        },
        tS = function(e) {
          return e && "current" in e ? e.current : e
        },
        tP = 0,
        tD = [];
      let tO = (c = function(e) {
        var t = d.useRef([]),
          n = d.useRef([0, 0]),
          r = d.useRef(),
          o = d.useState(tP++)[0],
          a = d.useState(to)[0],
          i = d.useRef(e);
        d.useEffect(function() {
          i.current = e
        }, [e]), d.useEffect(function() {
          if (e.inert) {
            document.body.classList.add("block-interactivity-".concat(o));
            var t = (function(e, t, n) {
              if (n || 2 == arguments.length)
                for (var r, o = 0, a = t.length; o < a; o++) !r && o in t || (r || (r = Array.prototype.slice.call(t, 0, o)), r[o] = t[o]);
              return e.concat(r || Array.prototype.slice.call(t))
            })([e.lockRef.current], (e.shards || []).map(tS), !0).filter(Boolean);
            return t.forEach(function(e) {
                return e.classList.add("allow-interactivity-".concat(o))
              }),
              function() {
                document.body.classList.remove("block-interactivity-".concat(o)), t.forEach(function(e) {
                  return e.classList.remove("allow-interactivity-".concat(o))
                })
              }
          }
        }, [e.inert, e.lockRef.current, e.shards]);
        var u = d.useCallback(function(e, t) {
            if ("touches" in e && 2 === e.touches.length || "wheel" === e.type && e.ctrlKey) return !i.current.allowPinchZoom;
            var o, a = tR(e),
              u = n.current,
              l = "deltaX" in e ? e.deltaX : u[0] - a[0],
              c = "deltaY" in e ? e.deltaY : u[1] - a[1],
              s = e.target,
              d = Math.abs(l) > Math.abs(c) ? "h" : "v";
            if ("touches" in e && "h" === d && "range" === s.type) return !1;
            var f = window.getSelection(),
              p = f && f.anchorNode;
            if (p && (p === s || p.contains(s))) return !1;
            var m = ty(d, s);
            if (!m) return !0;
            if (m ? o = d : (o = "v" === d ? "h" : "v", m = ty(d, s)), !m) return !1;
            if (!r.current && "changedTouches" in e && (l || c) && (r.current = o), !o) return !0;
            var v = r.current || o;
            return tC(v, t, e, "h" === v ? l : c, !0)
          }, []),
          l = d.useCallback(function(e) {
            if (tD.length && tD[tD.length - 1] === a) {
              var n = "deltaY" in e ? tx(e) : tR(e),
                r = t.current.filter(function(t) {
                  var r;
                  return t.name === e.type && (t.target === e.target || e.target === t.shadowParent) && (r = t.delta, r[0] === n[0] && r[1] === n[1])
                })[0];
              if (r && r.should) {
                e.cancelable && e.preventDefault();
                return
              }
              if (!r) {
                var o = (i.current.shards || []).map(tS).filter(Boolean).filter(function(t) {
                  return t.contains(e.target)
                });
                (o.length > 0 ? u(e, o[0]) : !i.current.noIsolation) && e.cancelable && e.preventDefault()
              }
            }
          }, []),
          c = d.useCallback(function(e, n, r, o) {
            var a = {
              name: e,
              delta: n,
              target: r,
              should: o,
              shadowParent: function(e) {
                for (var t = null; null !== e;) e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
                return t
              }(r)
            };
            t.current.push(a), setTimeout(function() {
              t.current = t.current.filter(function(e) {
                return e !== a
              })
            }, 1)
          }, []),
          s = d.useCallback(function(e) {
            n.current = tR(e), r.current = void 0
          }, []),
          f = d.useCallback(function(t) {
            c(t.type, tx(t), t.target, u(t, e.lockRef.current))
          }, []),
          p = d.useCallback(function(t) {
            c(t.type, tR(t), t.target, u(t, e.lockRef.current))
          }, []);
        d.useEffect(function() {
          return tD.push(a), e.setCallbacks({
              onScrollCapture: f,
              onWheelCapture: f,
              onTouchMoveCapture: p
            }), document.addEventListener("wheel", l, tg), document.addEventListener("touchmove", l, tg), document.addEventListener("touchstart", s, tg),
            function() {
              tD = tD.filter(function(e) {
                return e !== a
              }), document.removeEventListener("wheel", l, tg), document.removeEventListener("touchmove", l, tg), document.removeEventListener("touchstart", s, tg)
            }
        }, []);
        var m = e.removeScrollBar,
          v = e.inert;
        return d.createElement(d.Fragment, null, v ? d.createElement(a, {
          styles: "\n  .block-interactivity-".concat(o, " {pointer-events: none;}\n  .allow-interactivity-").concat(o, " {pointer-events: all;}\n")
        }) : null, m ? d.createElement(tm, {
          noRelative: e.noRelative,
          gapMode: e.gapMode
        }) : null)
      }, e8.useMedium(c), tt);
      var tT = d.forwardRef(function(e, t) {
        return d.createElement(te, e1({}, e, {
          ref: t,
          sideCar: tO
        }))
      });
      tT.classNames = te.classNames;
      var tM = new WeakMap,
        tN = new WeakMap,
        tk = {},
        tL = 0,
        tA = function(e) {
          return e && (e.host || tA(e.parentNode))
        },
        tF = function(e, t, n, r) {
          var o = (Array.isArray(e) ? e : [e]).map(function(e) {
            if (t.contains(e)) return e;
            var n = tA(e);
            return n && t.contains(n) ? n : (console.error("aria-hidden", e, "in not contained inside", t, ". Doing nothing"), null)
          }).filter(function(e) {
            return !!e
          });
          tk[n] || (tk[n] = new WeakMap);
          var a = tk[n],
            i = [],
            u = new Set,
            l = new Set(o),
            c = function(e) {
              !e || u.has(e) || (u.add(e), c(e.parentNode))
            };
          o.forEach(c);
          var s = function(e) {
            !e || l.has(e) || Array.prototype.forEach.call(e.children, function(e) {
              if (u.has(e)) s(e);
              else try {
                var t = e.getAttribute(r),
                  o = null !== t && "false" !== t,
                  l = (tM.get(e) || 0) + 1,
                  c = (a.get(e) || 0) + 1;
                tM.set(e, l), a.set(e, c), i.push(e), 1 === l && o && tN.set(e, !0), 1 === c && e.setAttribute(n, "true"), o || e.setAttribute(r, "true")
              } catch (t) {
                console.error("aria-hidden: cannot operate on ", e, t)
              }
            })
          };
          return s(t), u.clear(), tL++,
            function() {
              i.forEach(function(e) {
                var t = tM.get(e) - 1,
                  o = a.get(e) - 1;
                tM.set(e, t), a.set(e, o), t || (tN.has(e) || e.removeAttribute(r), tN.delete(e)), o || e.removeAttribute(n)
              }), --tL || (tM = new WeakMap, tM = new WeakMap, tN = new WeakMap, tk = {})
            }
        },
        tj = function(e, t, n) {
          void 0 === n && (n = "data-aria-hidden");
          var r = Array.from(Array.isArray(e) ? e : [e]),
            o = t || ("u" < typeof document ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body);
          return o ? (r.push.apply(r, Array.from(o.querySelectorAll("[aria-live], script"))), tF(r, o, n, "aria-hidden")) : function() {
            return null
          }
        },
        tI = Object.defineProperty,
        t$ = (e, t) => tI(e, "name", {
          value: t,
          configurable: !0
        }),
        tW = "Dialog",
        [t_, tB] = D(tW),
        [tH, tz] = t_(tW),
        tU = t$(e => {
          let {
            __scopeDialog: t,
            children: n,
            open: r,
            defaultOpen: o,
            onOpenChange: a,
            modal: i = !0
          } = e, u = d.useRef(null), l = d.useRef(null), [c, s] = B({
            prop: r,
            defaultProp: o ?? !1,
            onChange: a,
            caller: tW
          }), [f, p] = d.useState(0), [m, v] = d.useState(0);
          return (0, x.jsx)(tH, {
            scope: t,
            triggerRef: u,
            contentRef: l,
            contentId: L(),
            titleId: L(),
            descriptionId: L(),
            titlePresent: f > 0,
            descriptionPresent: m > 0,
            setTitleCount: p,
            setDescriptionCount: v,
            open: c,
            onOpenChange: s,
            onOpenToggle: d.useCallback(() => s(e => !e), [s]),
            modal: i,
            children: n
          })
        }, "Dialog"),
        tY = d.forwardRef(t$(function(e, t) {
          let {
            __scopeDialog: n,
            ...r
          } = e, o = tz("DialogTrigger", n), a = R(t, o.triggerRef);
          return (0, x.jsx)(eu.button, {
            type: "button",
            "aria-haspopup": "dialog",
            "aria-expanded": o.open,
            "aria-controls": o.open ? o.contentId : void 0,
            "data-state": t8(o.open),
            ...r,
            ref: a,
            onClick: h(e.onClick, o.onOpenToggle)
          })
        }, "DialogTrigger")),
        tV = "DialogPortal",
        [tq, tX] = t_(tV, {
          forceMount: void 0
        }),
        tK = t$(e => {
          let {
            __scopeDialog: t,
            forceMount: n,
            children: r,
            container: o
          } = e, a = tz(tV, t);
          return (0, x.jsx)(tq, {
            scope: t,
            forceMount: n,
            children: d.Children.map(r, e => (0, x.jsx)(ez, {
              present: n || a.open,
              children: (0, x.jsx)(eW, {
                asChild: !0,
                container: o,
                children: e
              })
            }))
          })
        }, "DialogPortal"),
        tZ = "DialogOverlay",
        tG = d.forwardRef(t$(function(e, t) {
          let n = tX(tZ, e.__scopeDialog),
            {
              forceMount: r = n.forceMount,
              ...o
            } = e,
            a = tz(tZ, e.__scopeDialog);
          return a.modal ? (0, x.jsx)(ez, {
            present: r || a.open,
            children: (0, x.jsx)(tQ, {
              ...o,
              ref: t
            })
          }) : null
        }, "DialogOverlay")),
        tJ = X("DialogOverlay.RemoveScroll"),
        tQ = d.forwardRef(t$(function(e, t) {
          let {
            __scopeDialog: n,
            ...r
          } = e, o = tz(tZ, n), a = R(t, ev());
          return (0, x.jsx)(tT, {
            as: tJ,
            allowPinchZoom: !0,
            shards: [o.contentRef],
            children: (0, x.jsx)(eu.div, {
              "data-state": t8(o.open),
              ...r,
              ref: a,
              style: {
                pointerEvents: "auto",
                ...r.style
              }
            })
          })
        }, "DialogOverlayImpl")),
        t0 = "DialogContent",
        t1 = d.forwardRef(t$(function(e, t) {
          let n = tX(t0, e.__scopeDialog),
            {
              forceMount: r = n.forceMount,
              ...o
            } = e,
            a = tz(t0, e.__scopeDialog);
          return (0, x.jsx)(ez, {
            present: r || a.open,
            children: a.modal ? (0, x.jsx)(t3, {
              ...o,
              ref: t
            }) : (0, x.jsx)(t2, {
              ...o,
              ref: t
            })
          })
        }, "DialogContent")),
        t3 = d.forwardRef(t$(function(e, t) {
          let n = tz(t0, e.__scopeDialog),
            r = d.useRef(null),
            o = R(t, n.contentRef, r);
          return d.useEffect(() => {
            let e = r.current;
            if (e) return tj(e)
          }, []), (0, x.jsx)(t5, {
            ...e,
            ref: o,
            trapFocus: n.open,
            disableOutsidePointerEvents: n.open,
            onCloseAutoFocus: h(e.onCloseAutoFocus, e => {
              e.preventDefault(), n.triggerRef.current?.focus()
            }),
            onPointerDownOutside: h(e.onPointerDownOutside, e => {
              let t = e.detail.originalEvent,
                n = 0 === t.button && !0 === t.ctrlKey;
              (2 === t.button || n) && e.preventDefault()
            }),
            onFocusOutside: h(e.onFocusOutside, e => e.preventDefault())
          })
        }, "DialogContentModal")),
        t2 = d.forwardRef(t$(function(e, t) {
          let n = tz(t0, e.__scopeDialog),
            r = d.useRef(!1),
            o = d.useRef(!1);
          return (0, x.jsx)(t5, {
            ...e,
            ref: t,
            trapFocus: !1,
            disableOutsidePointerEvents: !1,
            onCloseAutoFocus: t => {
              e.onCloseAutoFocus?.(t), t.defaultPrevented || (r.current || n.triggerRef.current?.focus(), t.preventDefault()), r.current = !1, o.current = !1
            },
            onInteractOutside: t => {
              e.onInteractOutside?.(t), t.defaultPrevented || (r.current = !0, "pointerdown" === t.detail.originalEvent.type && (o.current = !0));
              let a = t.target;
              n.triggerRef.current?.contains(a) && t.preventDefault(), "focusin" === t.detail.originalEvent.type && o.current && t.preventDefault()
            }
          })
        }, "DialogContentNonModal")),
        t5 = d.forwardRef(t$(function(e, t) {
          let {
            __scopeDialog: n,
            trapFocus: r,
            onOpenAutoFocus: o,
            onCloseAutoFocus: a,
            ...i
          } = e, u = tz(t0, n);
          return eQ(), (0, x.jsx)(x.Fragment, {
            children: (0, x.jsx)(eP, {
              asChild: !0,
              loop: !0,
              trapped: r,
              onMountAutoFocus: o,
              onUnmountAutoFocus: a,
              children: (0, x.jsx)(em, {
                role: "dialog",
                id: u.contentId,
                "aria-describedby": u.descriptionPresent ? u.descriptionId : void 0,
                "aria-labelledby": u.titlePresent ? u.titleId : void 0,
                "data-state": t8(u.open),
                ...i,
                ref: t,
                deferPointerDownOutside: !0,
                onDismiss: () => u.onOpenChange(!1)
              })
            })
          })
        }, "DialogContentImpl")),
        t4 = d.forwardRef(t$(function(e, t) {
          let {
            __scopeDialog: n,
            ...r
          } = e, o = tz("DialogTitle", n), {
            setTitleCount: a
          } = o;
          return T(() => (a(e => e + 1), () => a(e => e - 1)), [a]), (0, x.jsx)(eu.h2, {
            id: o.titleId,
            ...r,
            ref: t
          })
        }, "DialogTitle")),
        t6 = d.forwardRef(t$(function(e, t) {
          let {
            __scopeDialog: n,
            ...r
          } = e, o = tz("DialogDescription", n), {
            setDescriptionCount: a
          } = o;
          return T(() => (a(e => e + 1), () => a(e => e - 1)), [a]), (0, x.jsx)(eu.p, {
            id: o.descriptionId,
            ...r,
            ref: t
          })
        }, "DialogDescription")),
        t7 = d.forwardRef(t$(function(e, t) {
          let {
            __scopeDialog: n,
            ...r
          } = e, o = tz("DialogClose", n);
          return (0, x.jsx)(eu.button, {
            type: "button",
            ...r,
            ref: t,
            onClick: h(e.onClick, () => o.onOpenChange(!1))
          })
        }, "DialogClose"));

      function t8(e) {
        return e ? "open" : "closed"
      }
      t$(t8, "getState");
      let t9 = d.createContext({
          drawerRef: {
            current: null
          },
          overlayRef: {
            current: null
          },
          onPress: () => {},
          onRelease: () => {},
          onDrag: () => {},
          onNestedDrag: () => {},
          onNestedOpenChange: () => {},
          onNestedRelease: () => {},
          openProp: void 0,
          dismissible: !1,
          isOpen: !1,
          isDragging: !1,
          keyboardIsOpen: {
            current: !1
          },
          snapPointsOffset: null,
          snapPoints: null,
          handleOnly: !1,
          modal: !1,
          shouldFade: !1,
          activeSnapPoint: null,
          onOpenChange: () => {},
          setActiveSnapPoint: () => {},
          closeDrawer: () => {},
          direction: "bottom",
          shouldAnimate: {
            current: !0
          },
          shouldScaleBackground: !1,
          setBackgroundColorOnScale: !0,
          noBodyStyles: !1,
          container: null,
          autoFocus: !1
        }),
        ne = () => {
          let e = d.useContext(t9);
          if (!e) throw Error("useDrawerContext must be used within a Drawer.Root");
          return e
        };

      function nt() {
        return /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }

      function nn() {
        return nr(/^iPhone/) || nr(/^iPad/) || nr(/^Mac/) && navigator.maxTouchPoints > 1
      }

      function nr(e) {
        return "u" > typeof window && null != window.navigator ? e.test(window.navigator.platform) : void 0
      }! function(e) {
        if (!e || "u" < typeof document) return;
        let t = document.head || document.getElementsByTagName("head")[0],
          n = document.createElement("style");
        n.type = "text/css", t.appendChild(n), n.styleSheet ? n.styleSheet.cssText = e : n.appendChild(document.createTextNode(e))
      }("[data-vaul-drawer]{touch-action:none;will-change:transform;transition:transform .5s cubic-bezier(.32, .72, 0, 1);animation-duration:.5s;animation-timing-function:cubic-bezier(0.32,0.72,0,1)}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=bottom][data-state=open]{animation-name:slideFromBottom}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=bottom][data-state=closed]{animation-name:slideToBottom}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=top][data-state=open]{animation-name:slideFromTop}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=top][data-state=closed]{animation-name:slideToTop}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=left][data-state=open]{animation-name:slideFromLeft}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=left][data-state=closed]{animation-name:slideToLeft}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=right][data-state=open]{animation-name:slideFromRight}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=right][data-state=closed]{animation-name:slideToRight}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=bottom]{transform:translate3d(0,var(--initial-transform,100%),0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=top]{transform:translate3d(0,calc(var(--initial-transform,100%) * -1),0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=left]{transform:translate3d(calc(var(--initial-transform,100%) * -1),0,0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=right]{transform:translate3d(var(--initial-transform,100%),0,0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=top]{transform:translate3d(0,var(--snap-point-height,0),0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=bottom]{transform:translate3d(0,var(--snap-point-height,0),0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=left]{transform:translate3d(var(--snap-point-height,0),0,0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=right]{transform:translate3d(var(--snap-point-height,0),0,0)}[data-vaul-overlay][data-vaul-snap-points=false]{animation-duration:.5s;animation-timing-function:cubic-bezier(0.32,0.72,0,1)}[data-vaul-overlay][data-vaul-snap-points=false][data-state=open]{animation-name:fadeIn}[data-vaul-overlay][data-state=closed]{animation-name:fadeOut}[data-vaul-animate=false]{animation:none!important}[data-vaul-overlay][data-vaul-snap-points=true]{opacity:0;transition:opacity .5s cubic-bezier(.32, .72, 0, 1)}[data-vaul-overlay][data-vaul-snap-points=true]{opacity:1}[data-vaul-drawer]:not([data-vaul-custom-container=true])::after{content:'';position:absolute;background:inherit;background-color:inherit}[data-vaul-drawer][data-vaul-drawer-direction=top]::after{top:initial;bottom:100%;left:0;right:0;height:200%}[data-vaul-drawer][data-vaul-drawer-direction=bottom]::after{top:100%;bottom:initial;left:0;right:0;height:200%}[data-vaul-drawer][data-vaul-drawer-direction=left]::after{left:initial;right:100%;top:0;bottom:0;width:200%}[data-vaul-drawer][data-vaul-drawer-direction=right]::after{left:100%;right:initial;top:0;bottom:0;width:200%}[data-vaul-overlay][data-vaul-snap-points=true]:not([data-vaul-snap-points-overlay=true]):not(\n[data-state=closed]\n){opacity:0}[data-vaul-overlay][data-vaul-snap-points-overlay=true]{opacity:1}[data-vaul-handle]{display:block;position:relative;opacity:.7;background:#e2e2e4;margin-left:auto;margin-right:auto;height:5px;width:32px;border-radius:1rem;touch-action:pan-y}[data-vaul-handle]:active,[data-vaul-handle]:hover{opacity:1}[data-vaul-handle-hitarea]{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:max(100%,2.75rem);height:max(100%,2.75rem);touch-action:inherit}@media (hover:hover) and (pointer:fine){[data-vaul-drawer]{user-select:none}}@media (pointer:fine){[data-vaul-handle-hitarea]:{width:100%;height:100%}}@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes fadeOut{to{opacity:0}}@keyframes slideFromBottom{from{transform:translate3d(0,var(--initial-transform,100%),0)}to{transform:translate3d(0,0,0)}}@keyframes slideToBottom{to{transform:translate3d(0,var(--initial-transform,100%),0)}}@keyframes slideFromTop{from{transform:translate3d(0,calc(var(--initial-transform,100%) * -1),0)}to{transform:translate3d(0,0,0)}}@keyframes slideToTop{to{transform:translate3d(0,calc(var(--initial-transform,100%) * -1),0)}}@keyframes slideFromLeft{from{transform:translate3d(calc(var(--initial-transform,100%) * -1),0,0)}to{transform:translate3d(0,0,0)}}@keyframes slideToLeft{to{transform:translate3d(calc(var(--initial-transform,100%) * -1),0,0)}}@keyframes slideFromRight{from{transform:translate3d(var(--initial-transform,100%),0,0)}to{transform:translate3d(0,0,0)}}@keyframes slideToRight{to{transform:translate3d(var(--initial-transform,100%),0,0)}}");
      let no = "u" > typeof window ? d.useLayoutEffect : d.useEffect;

      function na(...e) {
        return (...t) => {
          for (let n of e) "function" == typeof n && n(...t)
        }
      }
      let ni = "u" > typeof document && window.visualViewport;

      function nu(e) {
        let t = window.getComputedStyle(e);
        return /(auto|scroll)/.test(t.overflow + t.overflowX + t.overflowY)
      }

      function nl(e) {
        for (nu(e) && (e = e.parentElement); e && !nu(e);) e = e.parentElement;
        return e || document.scrollingElement || document.documentElement
      }
      let nc = new Set(["checkbox", "radio", "range", "color", "file", "image", "button", "submit", "reset"]),
        ns = 0;

      function nd(e, t, n, r) {
        return e.addEventListener(t, n, r), () => {
          e.removeEventListener(t, n, r)
        }
      }

      function nf(e) {
        let t = document.scrollingElement || document.documentElement;
        for (; e && e !== t;) {
          let t = nl(e);
          if (t !== document.documentElement && t !== document.body && t !== e) {
            let n = t.getBoundingClientRect().top,
              r = e.getBoundingClientRect().top;
            e.getBoundingClientRect().bottom > t.getBoundingClientRect().bottom + 24 && (t.scrollTop += r - n)
          }
          e = t.parentElement
        }
      }

      function np(e) {
        return e instanceof HTMLInputElement && !nc.has(e.type) || e instanceof HTMLTextAreaElement || e instanceof HTMLElement && e.isContentEditable
      }

      function nm(...e) {
        return d.useCallback(function(...e) {
          return t => e.forEach(e => {
            "function" == typeof e ? e(t) : null != e && (e.current = t)
          })
        }(...e), e)
      }
      let nv = new WeakMap;

      function nh(e, t, n = !1) {
        if (!e || !(e instanceof HTMLElement)) return;
        let r = {};
        Object.entries(t).forEach(([t, n]) => {
          t.startsWith("--") ? e.style.setProperty(t, n) : (r[t] = e.style[t], e.style[t] = n)
        }), n || nv.set(e, r)
      }
      let ng = e => {
        switch (e) {
          case "top":
          case "bottom":
            return !0;
          case "left":
          case "right":
            return !1;
          default:
            return e
        }
      };

      function nw(e, t) {
        if (!e) return null;
        let n = window.getComputedStyle(e),
          r = n.transform || n.webkitTransform || n.mozTransform,
          o = r.match(/^matrix3d\((.+)\)$/);
        return o ? parseFloat(o[1].split(", ")[ng(t) ? 13 : 12]) : (o = r.match(/^matrix\((.+)\)$/)) ? parseFloat(o[1].split(", ")[ng(t) ? 5 : 4]) : null
      }

      function ny(e, t) {
        if (!e) return () => {};
        let n = e.style.cssText;
        return Object.assign(e.style, t), () => {
          e.style.cssText = n
        }
      }
      let nb = [.32, .72, 0, 1],
        nE = "vaul-dragging";

      function nC(e) {
        let t = d.useRef(e);
        return d.useEffect(() => {
          t.current = e
        }), d.useMemo(() => (...e) => null == t.current ? void 0 : t.current.call(t, ...e), [])
      }

      function nR({
        prop: e,
        defaultProp: t,
        onChange: n = () => {}
      }) {
        let [r, o] = function({
          defaultProp: e,
          onChange: t
        }) {
          let n = d.useState(e),
            [r] = n,
            o = d.useRef(r),
            a = nC(t);
          return d.useEffect(() => {
            o.current !== r && (a(r), o.current = r)
          }, [r, o, a]), n
        }({
          defaultProp: t,
          onChange: n
        }), a = void 0 !== e, i = a ? e : r, u = nC(n);
        return [i, d.useCallback(t => {
          if (a) {
            let n = "function" == typeof t ? t(e) : t;
            n !== e && u(n)
          } else o(t)
        }, [a, e, o, u])]
      }
      let nx = () => () => {},
        nS = null;

      function nP({
        open: e,
        onOpenChange: t,
        children: n,
        onDrag: o,
        onRelease: a,
        snapPoints: i,
        shouldScaleBackground: u = !1,
        setBackgroundColorOnScale: l = !0,
        closeThreshold: c = .25,
        scrollLockTimeout: s = 100,
        dismissible: f = !0,
        handleOnly: p = !1,
        fadeFromIndex: m = i && i.length - 1,
        activeSnapPoint: v,
        setActiveSnapPoint: h,
        fixed: g,
        modal: w = !0,
        onClose: y,
        nested: b,
        noBodyStyles: E = !1,
        direction: C = "bottom",
        defaultOpen: R = !1,
        disablePreventScroll: x = !0,
        snapToSequentialPoint: S = !1,
        preventScrollRestoration: P = !1,
        repositionInputs: D = !0,
        onAnimationEnd: O,
        container: T,
        autoFocus: M = !1
      }) {
        var N, k;
        let [L = !1, A] = nR({
          defaultProp: R,
          prop: e,
          onChange: e => {
            null == t || t(e), e || b || ed(), setTimeout(() => {
              null == O || O(e)
            }, 500), e && !w && "u" > typeof window && window.requestAnimationFrame(() => {
              document.body.style.pointerEvents = "auto"
            }), e || (document.body.style.pointerEvents = "auto")
          }
        }), [F, j] = d.useState(!1), [I, $] = d.useState(!1), [W, _] = d.useState(!1), B = d.useRef(null), H = d.useRef(null), z = d.useRef(null), U = d.useRef(null), Y = d.useRef(null), V = d.useRef(!1), q = d.useRef(null), X = d.useRef(0), K = d.useRef(!1), Z = d.useRef(!R), G = d.useRef(0), J = d.useRef(null), Q = d.useRef((null == (N = J.current) ? void 0 : N.getBoundingClientRect().height) || 0), ee = d.useRef((null == (k = J.current) ? void 0 : k.getBoundingClientRect().width) || 0), et = d.useRef(0), en = d.useCallback(e => {
          i && e === eu.length - 1 && (H.current = new Date)
        }, []), {
          activeSnapPoint: er,
          activeSnapPointIndex: eo,
          setActiveSnapPoint: ea,
          onRelease: ei,
          snapPointsOffset: eu,
          onDrag: el,
          shouldFade: ec,
          getPercentageDragged: es
        } = function({
          activeSnapPointProp: e,
          setActiveSnapPointProp: t,
          snapPoints: n,
          drawerRef: r,
          overlayRef: o,
          fadeFromIndex: a,
          onSnapPointChange: i,
          direction: u = "bottom",
          container: l,
          snapToSequentialPoint: c
        }) {
          let [s, f] = nR({
            prop: e,
            defaultProp: null == n ? void 0 : n[0],
            onChange: t
          }), [p, m] = d.useState("u" > typeof window ? {
            innerWidth: window.innerWidth,
            innerHeight: window.innerHeight
          } : void 0);
          d.useEffect(() => {
            function e() {
              m({
                innerWidth: window.innerWidth,
                innerHeight: window.innerHeight
              })
            }
            return window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
          }, []);
          let v = d.useMemo(() => s === (null == n ? void 0 : n[n.length - 1]) || null, [n, s]),
            h = d.useMemo(() => {
              var e;
              return null != (e = null == n ? void 0 : n.findIndex(e => e === s)) ? e : null
            }, [n, s]),
            g = n && n.length > 0 && (a || 0 === a) && !Number.isNaN(a) && n[a] === s || !n,
            w = d.useMemo(() => {
              var e;
              let t = l ? {
                width: l.getBoundingClientRect().width,
                height: l.getBoundingClientRect().height
              } : "u" > typeof window ? {
                width: window.innerWidth,
                height: window.innerHeight
              } : {
                width: 0,
                height: 0
              };
              return null != (e = null == n ? void 0 : n.map(e => {
                let n = "string" == typeof e,
                  r = 0;
                if (n && (r = parseInt(e, 10)), ng(u)) {
                  let o = n ? r : p ? e * t.height : 0;
                  return p ? "bottom" === u ? t.height - o : -t.height + o : o
                }
                let o = n ? r : p ? e * t.width : 0;
                return p ? "right" === u ? t.width - o : -t.width + o : o
              })) ? e : []
            }, [n, p, l]),
            y = d.useMemo(() => null !== h ? null == w ? void 0 : w[h] : null, [w, h]),
            b = d.useCallback(e => {
              var t;
              let l = null != (t = null == w ? void 0 : w.findIndex(t => t === e)) ? t : null;
              i(l), nh(r.current, {
                transition: `transform 0.5s cubic-bezier(${nb.join(",")})`,
                transform: ng(u) ? `translate3d(0, ${e}px, 0)` : `translate3d(${e}px, 0, 0)`
              }), w && l !== w.length - 1 && void 0 !== a && l !== a && l < a ? nh(o.current, {
                transition: `opacity 0.5s cubic-bezier(${nb.join(",")})`,
                opacity: "0"
              }) : nh(o.current, {
                transition: `opacity 0.5s cubic-bezier(${nb.join(",")})`,
                opacity: "1"
              }), f(null == n ? void 0 : n[Math.max(l, 0)])
            }, [r.current, n, w, a, o, f]);
          return d.useEffect(() => {
            if (s || e) {
              var t;
              let r = null != (t = null == n ? void 0 : n.findIndex(t => t === e || t === s)) ? t : -1;
              w && -1 !== r && "number" == typeof w[r] && b(w[r])
            }
          }, [s, e, n, w, b]), {
            isLastSnapPoint: v,
            activeSnapPoint: s,
            shouldFade: g,
            getPercentageDragged: function(e, t) {
              if (!n || "number" != typeof h || !w || void 0 === a) return null;
              let r = h === a - 1;
              if (h >= a && t) return 0;
              if (r && !t) return 1;
              if (!g && !r) return null;
              let o = r ? h + 1 : h - 1,
                i = e / Math.abs(r ? w[o] - w[o - 1] : w[o + 1] - w[o]);
              return r ? 1 - i : i
            },
            setActiveSnapPoint: f,
            activeSnapPointIndex: h,
            onRelease: function({
              draggedDistance: e,
              closeDrawer: t,
              velocity: r,
              dismissible: i
            }) {
              if (void 0 === a) return;
              let l = "bottom" === u || "right" === u ? (null != y ? y : 0) - e : (null != y ? y : 0) + e,
                s = h === a - 1,
                d = 0 === h,
                f = e > 0;
              if (s && nh(o.current, {
                  transition: `opacity 0.5s cubic-bezier(${nb.join(",")})`
                }), !c && r > 2 && !f) return void(i ? t() : b(w[0]));
              if (!c && r > 2 && f && w && n) return void b(w[n.length - 1]);
              let p = null == w ? void 0 : w.reduce((e, t) => "number" != typeof e || "number" != typeof t ? e : Math.abs(t - l) < Math.abs(e - l) ? t : e),
                m = ng(u) ? window.innerHeight : window.innerWidth;
              if (r > .4 && Math.abs(e) < .4 * m) {
                let e = f ? 1 : -1;
                return e > 0 && v && n ? void b(w[n.length - 1]) : void(d && e < 0 && i && t(), null === h || b(w[h + e]))
              }
              b(p)
            },
            onDrag: function({
              draggedDistance: e
            }) {
              if (null === y) return;
              let t = "bottom" === u || "right" === u ? y - e : y + e;
              ("bottom" === u || "right" === u) && t < w[w.length - 1] || ("top" === u || "left" === u) && t > w[w.length - 1] || nh(r.current, {
                transform: ng(u) ? `translate3d(0, ${t}px, 0)` : `translate3d(${t}px, 0, 0)`
              })
            },
            snapPointsOffset: w
          }
        }({
          snapPoints: i,
          activeSnapPointProp: v,
          setActiveSnapPointProp: h,
          drawerRef: J,
          fadeFromIndex: m,
          overlayRef: B,
          onSnapPointChange: en,
          direction: C,
          container: T,
          snapToSequentialPoint: S
        });
        ! function(e = {}) {
          let {
            isDisabled: t
          } = e;
          no(() => {
            if (!t) {
              var e, n, o;
              let t, a, i, u, l, c, s;
              return 1 == ++ns && nn() && (i = 0, u = window.pageXOffset, l = window.pageYOffset, c = na((e = document.documentElement, n = "paddingRight", o = `${window.innerWidth-document.documentElement.clientWidth}px`, t = e.style[n], e.style[n] = o, () => {
                e.style[n] = t
              })), window.scrollTo(0, 0), s = na(nd(document, "touchstart", e => {
                ((a = nl(e.target)) !== document.documentElement || a !== document.body) && (i = e.changedTouches[0].pageY)
              }, {
                passive: !1,
                capture: !0
              }), nd(document, "touchmove", e => {
                if (!a || a === document.documentElement || a === document.body) return void e.preventDefault();
                let t = e.changedTouches[0].pageY,
                  n = a.scrollTop,
                  r = a.scrollHeight - a.clientHeight;
                0 !== r && ((n <= 0 && t > i || n >= r && t < i) && e.preventDefault(), i = t)
              }, {
                passive: !1,
                capture: !0
              }), nd(document, "touchend", e => {
                let t = e.target;
                np(t) && t !== document.activeElement && (e.preventDefault(), t.style.transform = "translateY(-2000px)", t.focus(), requestAnimationFrame(() => {
                  t.style.transform = ""
                }))
              }, {
                passive: !1,
                capture: !0
              }), nd(document, "focus", e => {
                let t = e.target;
                np(t) && (t.style.transform = "translateY(-2000px)", requestAnimationFrame(() => {
                  t.style.transform = "", ni && (ni.height < window.innerHeight ? requestAnimationFrame(() => {
                    nf(t)
                  }) : ni.addEventListener("resize", () => nf(t), {
                    once: !0
                  }))
                }))
              }, !0), nd(window, "scroll", () => {
                window.scrollTo(0, 0)
              })), r = () => {
                c(), s(), window.scrollTo(u, l)
              }), () => {
                0 == --ns && (null == r || r())
              }
            }
          }, [t])
        }({
          isDisabled: !L || I || !w || W || !F || !D || !x
        });
        let {
          restorePositionSetting: ed
        } = function({
          isOpen: e,
          modal: t,
          nested: n,
          hasBeenOpened: r,
          preventScrollRestoration: o,
          noBodyStyles: a
        }) {
          let [i, u] = d.useState(() => "u" > typeof window ? window.location.href : ""), l = d.useRef(0), c = d.useCallback(() => {
            if (nt() && null === nS && e && !a) {
              nS = {
                position: document.body.style.position,
                top: document.body.style.top,
                left: document.body.style.left,
                height: document.body.style.height,
                right: "unset"
              };
              let {
                scrollX: e,
                innerHeight: t
              } = window;
              document.body.style.setProperty("position", "fixed", "important"), Object.assign(document.body.style, {
                top: `${-l.current}px`,
                left: `${-e}px`,
                right: "0px",
                height: "auto"
              }), window.setTimeout(() => window.requestAnimationFrame(() => {
                let e = t - window.innerHeight;
                e && l.current >= t && (document.body.style.top = `${-(l.current+e)}px`)
              }), 300)
            }
          }, [e]), s = d.useCallback(() => {
            if (nt() && null !== nS && !a) {
              let e = -parseInt(document.body.style.top, 10),
                t = -parseInt(document.body.style.left, 10);
              Object.assign(document.body.style, nS), window.requestAnimationFrame(() => {
                o && i !== window.location.href ? u(window.location.href) : window.scrollTo(t, e)
              }), nS = null
            }
          }, [i]);
          return d.useEffect(() => {
            function e() {
              l.current = window.scrollY
            }
            return e(), window.addEventListener("scroll", e), () => {
              window.removeEventListener("scroll", e)
            }
          }, []), d.useEffect(() => {
            if (t) return () => {
              "u" < typeof document || document.querySelector("[data-vaul-drawer]") || s()
            }
          }, [t, s]), d.useEffect(() => {
            !n && r && (e ? (window.matchMedia("(display-mode: standalone)").matches || c(), t || window.setTimeout(() => {
              s()
            }, 500)) : s())
          }, [e, r, i, t, n, c, s]), {
            restorePositionSetting: s
          }
        }({
          isOpen: L,
          modal: w,
          nested: null != b && b,
          hasBeenOpened: F,
          preventScrollRestoration: P,
          noBodyStyles: E
        });

        function ef() {
          return (window.innerWidth - 26) / window.innerWidth
        }

        function ep(e, t) {
          var n;
          let r = e,
            o = null == (n = window.getSelection()) ? void 0 : n.toString(),
            a = J.current ? nw(J.current, C) : null,
            i = new Date;
          if ("SELECT" === r.tagName || r.hasAttribute("data-vaul-no-drag") || r.closest("[data-vaul-no-drag]")) return !1;
          if ("right" === C || "left" === C) return !0;
          if (H.current && i.getTime() - H.current.getTime() < 500) return !1;
          if (null !== a && ("bottom" === C ? a > 0 : a < 0)) return !0;
          if (o && o.length > 0) return !1;
          if (Y.current && i.getTime() - Y.current.getTime() < s && 0 === a || t) return Y.current = i, !1;
          for (; r;) {
            if (r.scrollHeight > r.clientHeight) {
              if (0 !== r.scrollTop) return Y.current = new Date, !1;
              if ("dialog" === r.getAttribute("role")) break
            }
            r = r.parentNode
          }
          return !0
        }

        function em(e) {
          I && J.current && (J.current.classList.remove(nE), V.current = !1, $(!1), U.current = new Date), null == y || y(), e || A(!1), setTimeout(() => {
            i && ea(i[0])
          }, 500)
        }

        function ev() {
          if (!J.current) return;
          let e = document.querySelector("[data-vaul-drawer-wrapper]"),
            t = nw(J.current, C);
          nh(J.current, {
            transform: "translate3d(0, 0, 0)",
            transition: `transform 0.5s cubic-bezier(${nb.join(",")})`
          }), nh(B.current, {
            transition: `opacity 0.5s cubic-bezier(${nb.join(",")})`,
            opacity: "1"
          }), u && t && t > 0 && L && nh(e, {
            borderRadius: "8px",
            overflow: "hidden",
            ...ng(C) ? {
              transform: `scale(${ef()}) translate3d(0, calc(env(safe-area-inset-top) + 14px), 0)`,
              transformOrigin: "top"
            } : {
              transform: `scale(${ef()}) translate3d(calc(env(safe-area-inset-top) + 14px), 0, 0)`,
              transformOrigin: "left"
            },
            transitionProperty: "transform, border-radius",
            transitionDuration: "0.5s",
            transitionTimingFunction: `cubic-bezier(${nb.join(",")})`
          }, !0)
        }
        return d.useEffect(() => {
          window.requestAnimationFrame(() => {
            Z.current = !0
          })
        }, []), d.useEffect(() => {
          var e;

          function t() {
            if (J.current && D && (np(document.activeElement) || K.current)) {
              var e;
              let t = (null == (e = window.visualViewport) ? void 0 : e.height) || 0,
                n = window.innerHeight,
                r = n - t,
                o = J.current.getBoundingClientRect().height || 0;
              et.current || (et.current = o);
              let a = J.current.getBoundingClientRect().top;
              if (Math.abs(G.current - r) > 60 && (K.current = !K.current), i && i.length > 0 && eu && eo && (r += eu[eo] || 0), G.current = r, o > t || K.current) {
                let e = J.current.getBoundingClientRect().height,
                  i = e;
                e > t && (i = t - (o > .8 * n ? a : 26)), g ? J.current.style.height = `${e-Math.max(r,0)}px` : J.current.style.height = `${Math.max(i,t-a)}px`
              } else {
                let e;
                e = navigator.userAgent, "u" > typeof window && (/Firefox/.test(e) && /Mobile/.test(e) || /FxiOS/.test(e)) || (J.current.style.height = `${et.current}px`)
              }
              i && i.length > 0 && !K.current ? J.current.style.bottom = "0px" : J.current.style.bottom = `${Math.max(r,0)}px`
            }
          }
          return null == (e = window.visualViewport) || e.addEventListener("resize", t), () => {
            var e;
            return null == (e = window.visualViewport) ? void 0 : e.removeEventListener("resize", t)
          }
        }, [eo, i, eu]), d.useEffect(() => (L && (nh(document.documentElement, {
          scrollBehavior: "auto"
        }), H.current = new Date), () => {
          ! function(e, t) {
            if (!e || !(e instanceof HTMLElement)) return;
            let n = nv.get(e);
            n && (e.style[t] = n[t])
          }(document.documentElement, "scrollBehavior")
        }), [L]), d.useEffect(() => {
          w || window.requestAnimationFrame(() => {
            document.body.style.pointerEvents = "auto"
          })
        }, [w]), d.createElement(tU, {
          defaultOpen: R,
          onOpenChange: e => {
            (f || e) && (e ? j(!0) : em(!0), A(e))
          },
          open: L
        }, d.createElement(t9.Provider, {
          value: {
            activeSnapPoint: er,
            snapPoints: i,
            setActiveSnapPoint: ea,
            drawerRef: J,
            overlayRef: B,
            onOpenChange: t,
            onPress: function(e) {
              var t, n;
              !f && !i || (!J.current || J.current.contains(e.target)) && (Q.current = (null == (t = J.current) ? void 0 : t.getBoundingClientRect().height) || 0, ee.current = (null == (n = J.current) ? void 0 : n.getBoundingClientRect().width) || 0, $(!0), z.current = new Date, nn() && window.addEventListener("touchend", () => V.current = !1, {
                once: !0
              }), e.target.setPointerCapture(e.pointerId), X.current = ng(C) ? e.pageY : e.pageX)
            },
            onRelease: function(e) {
              var t, n;
              if (!I || !J.current) return;
              J.current.classList.remove(nE), V.current = !1, $(!1), U.current = new Date;
              let r = nw(J.current, C);
              if (!e || !ep(e.target, !1) || !r || Number.isNaN(r) || null === z.current) return;
              let o = U.current.getTime() - z.current.getTime(),
                u = X.current - (ng(C) ? e.pageY : e.pageX),
                l = Math.abs(u) / o;
              if (l > .05 && (_(!0), setTimeout(() => {
                  _(!1)
                }, 200)), i) {
                ei({
                  draggedDistance: u * ("bottom" === C || "right" === C ? 1 : -1),
                  closeDrawer: em,
                  velocity: l,
                  dismissible: f
                }), null == a || a(e, !0);
                return
              }
              if ("bottom" === C || "right" === C ? u > 0 : u < 0) {
                ev(), null == a || a(e, !0);
                return
              }
              if (l > .4) {
                em(), null == a || a(e, !1);
                return
              }
              let s = Math.min(null != (t = J.current.getBoundingClientRect().height) ? t : 0, window.innerHeight),
                d = Math.min(null != (n = J.current.getBoundingClientRect().width) ? n : 0, window.innerWidth);
              if (Math.abs(r) >= ("left" === C || "right" === C ? d : s) * c) {
                em(), null == a || a(e, !1);
                return
              }
              null == a || a(e, !0), ev()
            },
            onDrag: function(e) {
              if (J.current && I) {
                let t = "bottom" === C || "right" === C ? 1 : -1,
                  n = (X.current - (ng(C) ? e.pageY : e.pageX)) * t,
                  r = n > 0,
                  a = i && !f && !r;
                if (a && 0 === eo) return;
                let l = Math.abs(n),
                  c = document.querySelector("[data-vaul-drawer-wrapper]"),
                  s = l / ("bottom" === C || "top" === C ? Q.current : ee.current),
                  d = es(l, r);
                if (null !== d && (s = d), a && s >= 1 || !V.current && !ep(e.target, r)) return;
                if (J.current.classList.add(nE), V.current = !0, nh(J.current, {
                    transition: "none"
                  }), nh(B.current, {
                    transition: "none"
                  }), i && el({
                    draggedDistance: n
                  }), r && !i) {
                  let e = Math.min(-(8 * (Math.log(n + 1) - 2) * 1), 0) * t;
                  nh(J.current, {
                    transform: ng(C) ? `translate3d(0, ${e}px, 0)` : `translate3d(${e}px, 0, 0)`
                  });
                  return
                }
                let p = 1 - s;
                if ((ec || m && eo === m - 1) && (null == o || o(e, s), nh(B.current, {
                    opacity: `${p}`,
                    transition: "none"
                  }, !0)), c && B.current && u) {
                  let e = Math.min(ef() + s * (1 - ef()), 1),
                    t = 8 - 8 * s,
                    n = Math.max(0, 14 - 14 * s);
                  nh(c, {
                    borderRadius: `${t}px`,
                    transform: ng(C) ? `scale(${e}) translate3d(0, ${n}px, 0)` : `scale(${e}) translate3d(${n}px, 0, 0)`,
                    transition: "none"
                  }, !0)
                }
                if (!i) {
                  let e = l * t;
                  nh(J.current, {
                    transform: ng(C) ? `translate3d(0, ${e}px, 0)` : `translate3d(${e}px, 0, 0)`
                  })
                }
              }
            },
            dismissible: f,
            shouldAnimate: Z,
            handleOnly: p,
            isOpen: L,
            isDragging: I,
            shouldFade: ec,
            closeDrawer: em,
            onNestedDrag: function(e, t) {
              if (t < 0) return;
              let n = (window.innerWidth - 16) / window.innerWidth,
                r = n + t * (1 - n),
                o = -16 + 16 * t;
              nh(J.current, {
                transform: ng(C) ? `scale(${r}) translate3d(0, ${o}px, 0)` : `scale(${r}) translate3d(${o}px, 0, 0)`,
                transition: "none"
              })
            },
            onNestedOpenChange: function(e) {
              let t = e ? (window.innerWidth - 16) / window.innerWidth : 1,
                n = e ? -16 : 0;
              q.current && window.clearTimeout(q.current), nh(J.current, {
                transition: `transform 0.5s cubic-bezier(${nb.join(",")})`,
                transform: ng(C) ? `scale(${t}) translate3d(0, ${n}px, 0)` : `scale(${t}) translate3d(${n}px, 0, 0)`
              }), !e && J.current && (q.current = setTimeout(() => {
                let e = nw(J.current, C);
                nh(J.current, {
                  transition: "none",
                  transform: ng(C) ? `translate3d(0, ${e}px, 0)` : `translate3d(${e}px, 0, 0)`
                })
              }, 500))
            },
            onNestedRelease: function(e, t) {
              let n = ng(C) ? window.innerHeight : window.innerWidth,
                r = t ? (n - 16) / n : 1,
                o = t ? -16 : 0;
              t && nh(J.current, {
                transition: `transform 0.5s cubic-bezier(${nb.join(",")})`,
                transform: ng(C) ? `scale(${r}) translate3d(0, ${o}px, 0)` : `scale(${r}) translate3d(${o}px, 0, 0)`
              })
            },
            keyboardIsOpen: K,
            modal: w,
            snapPointsOffset: eu,
            activeSnapPointIndex: eo,
            direction: C,
            shouldScaleBackground: u,
            setBackgroundColorOnScale: l,
            noBodyStyles: E,
            container: T,
            autoFocus: M
          }
        }, n))
      }
      let nD = d.forwardRef(function({
        ...e
      }, t) {
        let {
          overlayRef: n,
          snapPoints: r,
          onRelease: o,
          shouldFade: a,
          isOpen: i,
          modal: u,
          shouldAnimate: l
        } = ne(), c = nm(t, n), s = r && r.length > 0;
        if (!u) return null;
        let f = d.useCallback(e => o(e), [o]);
        return d.createElement(tG, {
          onMouseUp: f,
          ref: c,
          "data-vaul-overlay": "",
          "data-vaul-snap-points": i && s ? "true" : "false",
          "data-vaul-snap-points-overlay": i && a ? "true" : "false",
          "data-vaul-animate": (null == l ? void 0 : l.current) ? "true" : "false",
          ...e
        })
      });
      nD.displayName = "Drawer.Overlay";
      let nO = d.forwardRef(function({
        onPointerDownOutside: e,
        style: t,
        onOpenAutoFocus: n,
        ...r
      }, o) {
        let {
          drawerRef: a,
          onPress: i,
          onRelease: u,
          onDrag: l,
          keyboardIsOpen: c,
          snapPointsOffset: s,
          activeSnapPointIndex: f,
          modal: p,
          isOpen: m,
          direction: v,
          snapPoints: h,
          container: g,
          handleOnly: w,
          shouldAnimate: y,
          autoFocus: b
        } = ne(), [E, C] = d.useState(!1), R = nm(o, a), x = d.useRef(null), S = d.useRef(null), P = d.useRef(!1), D = h && h.length > 0;

        function O(e) {
          x.current = null, P.current = !1, u(e)
        }
        return ! function() {
          let {
            direction: e,
            isOpen: t,
            shouldScaleBackground: n,
            setBackgroundColorOnScale: r,
            noBodyStyles: o
          } = ne(), a = d.useRef(null), i = (0, d.useMemo)(() => document.body.style.backgroundColor, []);

          function u() {
            return (window.innerWidth - 26) / window.innerWidth
          }
          d.useEffect(() => {
            if (t && n) {
              a.current && clearTimeout(a.current);
              let t = document.querySelector("[data-vaul-drawer-wrapper]") || document.querySelector("[vaul-drawer-wrapper]");
              if (!t) return;
              ! function(...e) {}(r && !o ? ny(document.body, {
                background: "black"
              }) : nx, ny(t, {
                transformOrigin: ng(e) ? "top" : "left",
                transitionProperty: "transform, border-radius",
                transitionDuration: "0.5s",
                transitionTimingFunction: `cubic-bezier(${nb.join(",")})`
              }));
              let n = ny(t, {
                borderRadius: "8px",
                overflow: "hidden",
                ...ng(e) ? {
                  transform: `scale(${u()}) translate3d(0, calc(env(safe-area-inset-top) + 14px), 0)`
                } : {
                  transform: `scale(${u()}) translate3d(calc(env(safe-area-inset-top) + 14px), 0, 0)`
                }
              });
              return () => {
                n(), a.current = window.setTimeout(() => {
                  i ? document.body.style.background = i : document.body.style.removeProperty("background")
                }, 500)
              }
            }
          }, [t, n, i])
        }(), d.useEffect(() => {
          D && window.requestAnimationFrame(() => {
            C(!0)
          })
        }, []), d.createElement(t1, {
          "data-vaul-drawer-direction": v,
          "data-vaul-drawer": "",
          "data-vaul-delayed-snap-points": E ? "true" : "false",
          "data-vaul-snap-points": m && D ? "true" : "false",
          "data-vaul-custom-container": g ? "true" : "false",
          "data-vaul-animate": (null == y ? void 0 : y.current) ? "true" : "false",
          ...r,
          ref: R,
          style: s && s.length > 0 ? {
            "--snap-point-height": `${s[null!=f?f:0]}px`,
            ...t
          } : t,
          onPointerDown: e => {
            w || (null == r.onPointerDown || r.onPointerDown.call(r, e), x.current = {
              x: e.pageX,
              y: e.pageY
            }, i(e))
          },
          onOpenAutoFocus: e => {
            null == n || n(e), b || e.preventDefault()
          },
          onPointerDownOutside: t => {
            (null == e || e(t), !p || t.defaultPrevented) ? t.preventDefault(): c.current && (c.current = !1)
          },
          onFocusOutside: e => {
            if (!p) return void e.preventDefault()
          },
          onPointerMove: e => {
            if (S.current = e, w || (null == r.onPointerMove || r.onPointerMove.call(r, e), !x.current)) return;
            let t = e.pageY - x.current.y,
              n = e.pageX - x.current.x,
              o = "touch" === e.pointerType ? 10 : 2;
            ((e, t, n = 0) => {
              if (P.current) return !0;
              let r = Math.abs(e.y),
                o = Math.abs(e.x),
                a = o > r,
                i = ["bottom", "right"].includes(t) ? 1 : -1;
              if ("left" === t || "right" === t) {
                if (!(e.x * i < 0) && o >= 0 && o <= n) return a
              } else if (!(e.y * i < 0) && r >= 0 && r <= n) return !a;
              return P.current = !0, !0
            })({
              x: n,
              y: t
            }, v, o) ? l(e): (Math.abs(n) > o || Math.abs(t) > o) && (x.current = null)
          },
          onPointerUp: e => {
            null == r.onPointerUp || r.onPointerUp.call(r, e), x.current = null, P.current = !1, u(e)
          },
          onPointerOut: e => {
            null == r.onPointerOut || r.onPointerOut.call(r, e), O(S.current)
          },
          onContextMenu: e => {
            null == r.onContextMenu || r.onContextMenu.call(r, e), S.current && O(S.current)
          }
        })
      });
      nO.displayName = "Drawer.Content";
      let nT = d.forwardRef(function({
        preventCycle: e = !1,
        children: t,
        ...n
      }, r) {
        let {
          closeDrawer: o,
          isDragging: a,
          snapPoints: i,
          activeSnapPoint: u,
          setActiveSnapPoint: l,
          dismissible: c,
          handleOnly: s,
          isOpen: f,
          onPress: p,
          onDrag: m
        } = ne(), v = d.useRef(null), h = d.useRef(!1);

        function g() {
          v.current && window.clearTimeout(v.current), h.current = !1
        }
        return d.createElement("div", {
          onClick: function() {
            h.current ? g() : window.setTimeout(() => {
              ! function() {
                if (a || e || h.current) return g();
                if (g(), !i || 0 === i.length) {
                  c || o();
                  return
                }
                if (u === i[i.length - 1] && c) return o();
                let t = i.findIndex(e => e === u); - 1 === t || l(i[t + 1])
              }()
            }, 120)
          },
          onPointerCancel: g,
          onPointerDown: e => {
            s && p(e), v.current = window.setTimeout(() => {
              h.current = !0
            }, 250)
          },
          onPointerMove: e => {
            s && m(e)
          },
          ref: r,
          "data-vaul-drawer-visible": f ? "true" : "false",
          "data-vaul-handle": "",
          "aria-hidden": "true",
          ...n
        }, d.createElement("span", {
          "data-vaul-handle-hitarea": "",
          "aria-hidden": "true"
        }, t))
      });
      nT.displayName = "Drawer.Handle";
      let nM = {
        Root: nP,
        NestedRoot: function({
          onDrag: e,
          onOpenChange: t,
          open: n,
          ...r
        }) {
          let {
            onNestedDrag: o,
            onNestedOpenChange: a,
            onNestedRelease: i
          } = ne();
          if (!o) throw Error("Drawer.NestedRoot must be placed in another drawer");
          return d.createElement(nP, {
            nested: !0,
            open: n,
            onClose: () => {
              a(!1)
            },
            onDrag: (t, n) => {
              o(t, n), null == e || e(t, n)
            },
            onOpenChange: e => {
              e && a(e), null == t || t(e)
            },
            onRelease: i,
            ...r
          })
        },
        Content: nO,
        Overlay: nD,
        Trigger: tY,
        Portal: function(e) {
          let t = ne(),
            {
              container: n = t.container,
              ...r
            } = e;
          return d.createElement(tK, {
            container: n,
            ...r
          })
        },
        Handle: nT,
        Close: t7,
        Title: t4,
        Description: t6
      }
    },
    73321: (e, t, n) => {
      var r = n(74645);
      n.o(r, "redirect") && n.d(t, {
        redirect: function() {
          return r.redirect
        }
      }), n.o(r, "useParams") && n.d(t, {
        useParams: function() {
          return r.useParams
        }
      }), n.o(r, "usePathname") && n.d(t, {
        usePathname: function() {
          return r.usePathname
        }
      }), n.o(r, "useRouter") && n.d(t, {
        useRouter: function() {
          return r.useRouter
        }
      }), n.o(r, "useSearchParams") && n.d(t, {
        useSearchParams: function() {
          return r.useSearchParams
        }
      })
    }
  }
]);