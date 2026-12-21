(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [4524], {
    9992: (e, t, a) => {
      "use strict";
      a.d(t, {
        A: () => n
      });
      var r = a(95155),
        o = a(98241),
        s = a.n(o);

      function n({
        children: e,
        featureName: t,
        transparent: a,
        isPremiumLayoutSettings: o
      }) {
        return (0, r.jsxs)("div", {
          className: s().featureContainerWrapper,
          "data-dashboard-feature-label": "string" == typeof t ? t : void 0,
          children: [(0, r.jsx)("span", {
            className: `${s().featureContainerSpan}`,
            children: t
          }), (0, r.jsx)("div", {
            className: `${s().featureContainer} ${o?s().premiumLayout:""}`,
            style: {
              backgroundColor: a && "transparent",
              padding: a && 0
            },
            children: e
          })]
        })
      }
    },
    30184: (e, t, a) => {
      "use strict";
      a.d(t, {
        A: () => b
      });
      var r = a(95155),
        o = a(12115),
        s = a(47650),
        n = a(29722),
        d = a(98241),
        i = a.n(d),
        l = a(65095),
        c = a.n(l);
      let u = "#1c1c1c",
        p = (e, t, a) => Math.min(Math.max(e, t), a),
        f = e => {
          if (!e) return "";
          let t = e.trim(),
            a = t.replace(/^#/, "").replace(/[^0-9a-f]/gi, "").slice(0, 6).toLowerCase();
          return a ? `#${a}` : t.startsWith("#") ? "#" : ""
        },
        h = e => {
          let t, a, r, o, s, n, d, {
            r: i,
            g: l,
            b: c
          } = {
            r: (t = parseInt(e.replace("#", ""), 16)) >> 16 & 255,
            g: t >> 8 & 255,
            b: 255 & t
          };
          return n = (s = Math.max(a = i / 255, r = l / 255, o = c / 255)) - Math.min(a, r, o), d = 0, 0 !== n && (d = (s === a ? (r - o) / n % 6 : s === r ? (o - a) / n + 2 : (a - r) / n + 4) * 60) < 0 && (d += 360), {
            h: d,
            s: 0 === s ? 0 : n / s,
            v: s
          }
        },
        m = (0, r.jsx)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "19",
          height: "19",
          viewBox: "0 0 24 24",
          children: (0, r.jsx)("path", {
            fill: "currentColor",
            d: "M19.5 3.56a2.26 2.26 0 0 0-3.18 0l-2.05 2.05l-.48-.48a.75.75 0 0 0-1.06 0l-1 1a.75.75 0 0 0 0 1.06l.48.48l-6.8 6.8a2.5 2.5 0 0 0-.66 1.15l-.54 2.06a1 1 0 0 0 1.21 1.21l2.06-.54a2.5 2.5 0 0 0 1.15-.66l6.8-6.8l.48.48a.75.75 0 0 0 1.06 0l1-1a.75.75 0 0 0 0-1.06l-.48-.48l2.05-2.05a2.26 2.26 0 0 0 0-3.18Z"
          })
        });

      function b({
        featureName: e,
        onChangeFunction: t,
        value: a,
        placeholder: d = "#000000",
        icon: l,
        className: _,
        disabled: g,
        style: w,
        ...v
      }) {
        let x = (0, o.useRef)(null),
          N = (0, o.useRef)(null),
          S = (0, o.useRef)(null),
          [y, U] = (0, o.useState)(!1),
          [G, C] = (0, o.useState)(() => h(u)),
          [j, k] = (0, o.useState)(u),
          [z, T] = (0, o.useState)({
            left: 0,
            top: 0,
            width: 220
          }),
          [M, L] = (0, o.useState)(!1),
          A = f("string" == typeof a ? a : ""),
          E = (0, o.useMemo)(() => A ? (e => {
            if (/^#[0-9a-f]{6}$/i.test(e)) return e.toLowerCase();
            if (/^#[0-9a-f]{3}$/i.test(e)) return `#${e.slice(1).split("").map(e=>`${e}${e}`).join("")}`.toLowerCase();
            return null
          })(A) : null, [A]),
          q = E ?? j;
        (0, o.useEffect)(() => {
          E && k(E)
        }, [E]), (0, o.useEffect)(() => {
          C(h(q))
        }, [q]), (0, o.useEffect)(() => {
          L(!0)
        }, []);
        let B = (0, o.useCallback)(() => {
          if (!x.current) return;
          let e = x.current.getBoundingClientRect(),
            t = Math.min(270, e.width),
            a = S.current?.offsetHeight ?? 260,
            r = e.bottom + 10;
          if (r + a > window.innerHeight - 12) {
            let t = e.top - 10 - a;
            t >= 12 && (r = t)
          }
          let o = window.innerWidth - t - 12;
          T({
            left: p(e.left, 12, Math.max(12, o)),
            top: r,
            width: t
          })
        }, []);
        (0, o.useLayoutEffect)(() => {
          if (!y) return;
          let e = () => {
            B()
          };
          return e(), window.addEventListener("resize", e), window.addEventListener("scroll", e, !0), () => {
            window.removeEventListener("resize", e), window.removeEventListener("scroll", e, !0)
          }
        }, [y, B]), (0, o.useEffect)(() => {
          if (!y) return;
          let e = e => {
              let t = e.target,
                a = x.current,
                r = S.current;
              a && a.contains(t) || r && r.contains(t) || U(!1)
            },
            t = e => {
              "Escape" === e.key && U(!1)
            };
          return document.addEventListener("mousedown", e), document.addEventListener("keydown", t), () => {
            document.removeEventListener("mousedown", e), document.removeEventListener("keydown", t)
          }
        }, [y]);
        let R = (0, o.useCallback)(e => {
            C(e);
            let a = (e => {
              let t, {
                r: a,
                g: r,
                b: o
              } = (({
                h: e,
                s: t,
                v: a
              }) => {
                let r = a * t,
                  o = r * (1 - Math.abs(e / 60 % 2 - 1)),
                  s = a - r,
                  n = 0,
                  d = 0,
                  i = 0;
                e < 60 ? (n = r, d = o) : e < 120 ? (n = o, d = r) : e < 180 ? (d = r, i = o) : e < 240 ? (d = o, i = r) : e < 300 ? (n = o, i = r) : (n = r, i = o);
                let l = Math.round((n + s) * 255);
                return {
                  r: l,
                  g: Math.round((d + s) * 255),
                  b: Math.round((i + s) * 255)
                }
              })({
                ...e,
                h: (e.h % 360 + 360) % 360,
                s: p(e.s, 0, 1),
                v: p(e.v, 0, 1)
              });
              return t = e => e.toString(16).padStart(2, "0"), `#${t(a)}${t(r)}${t(o)}`
            })(e);
            k(a), t?.(a)
          }, [t]),
          P = (0, o.useCallback)(e => {
            let a = f(e.target.value);
            t?.(a)
          }, [t]),
          I = (0, o.useCallback)((e, t) => {
            if (!N.current) return;
            let a = N.current.getBoundingClientRect(),
              r = p((e - a.left) / a.width, 0, 1),
              o = p((t - a.top) / a.height, 0, 1);
            R({
              h: G.h,
              s: r,
              v: 1 - o
            })
          }, [G.h, R]),
          $ = (0, o.useCallback)(e => {
            if (g) return;
            e.preventDefault();
            let t = e.pointerId;
            I(e.clientX, e.clientY);
            let a = e => {
                e.pointerId === t && I(e.clientX, e.clientY)
              },
              r = e => {
                e.pointerId === t && (document.removeEventListener("pointermove", a), document.removeEventListener("pointerup", r))
              };
            document.addEventListener("pointermove", a), document.addEventListener("pointerup", r)
          }, [g, I]),
          D = (0, o.useCallback)(e => {
            R({
              ...G,
              h: Number(e.target.value)
            })
          }, [G, R]),
          W = (0, o.useCallback)(() => {
            g || U(e => (e || B(), !0))
          }, [g, B]),
          O = (0, o.useCallback)(() => {
            g || U(e => {
              let t = !e;
              return t && B(), t
            })
          }, [g, B]),
          F = (0, n.A)(i().inputWrapperInput, c().textInput, l && c().textInputWithIcon, _),
          V = "u" > typeof document ? document.body : null,
          H = !!(y && M && V),
          Z = H ? {
            position: "fixed",
            left: `${z.left}px`,
            top: `${z.top}px`,
            width: `${z.width}px`
          } : void 0,
          J = "string" == typeof e ? e : void 0,
          Y = (0, r.jsxs)("div", {
            ref: S,
            className: c().panel,
            style: Z,
            "data-vaul-no-drag": !0,
            children: [(0, r.jsxs)("div", {
              ref: N,
              className: c().svArea,
              style: {
                backgroundColor: `hsl(${G.h}, 100%, 50%)`
              },
              onPointerDown: $,
              children: [(0, r.jsx)("div", {
                className: c().svWhiteOverlay
              }), (0, r.jsx)("div", {
                className: c().svBlackOverlay
              }), (0, r.jsx)("div", {
                className: c().svCursor,
                style: {
                  left: `${100*G.s}%`,
                  top: `${(1-G.v)*100}%`
                }
              })]
            }), (0, r.jsx)("div", {
              className: c().hueSliderWrapper,
              children: (0, r.jsx)("input", {
                type: "range",
                min: 0,
                max: 360,
                step: 1,
                value: G.h,
                onChange: D,
                className: c().hueSlider,
                disabled: g
              })
            })]
          });
        return (0, r.jsxs)("div", {
          className: i().inputContainerWrapper,
          "data-dashboard-feature-label": J,
          children: [(0, r.jsx)("h1", {
            className: i().featureName,
            children: e
          }), (0, r.jsxs)("div", {
            className: (0, n.A)(i().inputWrapperDiv, c().wrapper),
            ref: x,
            children: [(0, r.jsx)("button", {
              type: "button",
              className: c().leftSwatchButton,
              onClick: O,
              style: {
                cursor: g ? "not-allowed" : "pointer"
              },
              disabled: g,
              children: (0, r.jsx)("span", {
                className: c().colorSwatch,
                style: {
                  backgroundColor: q
                }
              })
            }), l && (0, r.jsx)("span", {
              className: c().leftIcon,
              children: l
            }), (0, r.jsx)("input", {
              type: "text",
              autoComplete: "off",
              spellCheck: !1,
              inputMode: "text",
              maxLength: 7,
              className: F,
              placeholder: d,
              value: A,
              onChange: P,
              onFocus: W,
              onClick: W,
              disabled: g,
              style: w,
              ...v
            }), (0, r.jsx)("button", {
              type: "button",
              className: c().pickerButton,
              onClick: O,
              disabled: g,
              children: m
            }), y && (H && V ? (0, s.createPortal)(Y, V) : Y)]
          })]
        })
      }
    },
    31887: e => {
      e.exports = {
        uploadCardWrapper: "GUNS__78-b9db2395-e999a0a0-201d4aa3",
        uploadCard: "GUNS__ff-9901d788-c95dcffe-fe863c5c",
        uploadCardText: "GUNS__94-2218c5f6-b05d1ac2-16f9d47f",
        featureContainerSpan: "GUNS__56-02ad2192-57b9a714-e8269bf5",
        uploadCardImage: "GUNS__ab-10afa642-b9972fef-28a18010",
        fileBadge: "GUNS__b9-5c7ea78c-91625765-16a0f9e6",
        audioPlaying: "GUNS__a7-dc193273-1388d40c-7993c1bb",
        uploaderMessage: "GUNS__13-54dd360c-58493b80-7dcfd4c2",
        featureGap: "GUNS__5c-70334c7d-c4d6d87e-fea893f3",
        generalComponentRight: "GUNS__6b-850887ac-56317e05-1ce5efed",
        generalComponentLeft: "GUNS__cb-d2a408af-2c7de1ee-ace681e2",
        otherComponent: "GUNS__54-d0c36670-3fce8ea5-b9e39f6b",
        generalComponentContainer: "GUNS__b2-05d0e083-46fa21ae-13553283",
        sliderDiv: "GUNS__77-e3a9df1f-cc21fb9f-98ccb3af",
        featureRow: "GUNS__e7-30583c2a-35ba5761-8c9a2b59",
        gradientButtonDisabled: "GUNS__95-d1787b8e-e0736f98-60aeaa8e",
        gradientButtonEnabled: "GUNS__91-3fd49e2b-cffcf2cf-b15e9bb1",
        otherComponentWrapper: "GUNS__2c-ac92991e-8dc5807d-6080a581",
        premiumAd: "GUNS__e2-998b3ddd-1c3b8384-21d9fe8c",
        description: "GUNS__1d-04a18444-ded8b911-719ca707",
        descriptionWrapper: "GUNS__de-4dd9b461-5233d28b-6671745a",
        descriptionText: "GUNS__30-e319d536-b6df15e4-2a1d7e3b",
        usernameEffectsButton: "GUNS__f2-7221abdd-bc6adfef-13518631",
        usernameEffectsText: "GUNS__ff-e8072cb0-ab18ba1a-e16abd39",
        usernameEffectsWrapper: "GUNS__c9-bfd13da0-5d7075d4-d7783a8d",
        usernameEffectsModalBody: "GUNS__95-0e7b3761-d35b8724-88023ca9",
        usernameEffectsModalContent: "GUNS__5a-ec34bbf8-12942231-96adc5fb",
        usernameEffectsModalFooter: "GUNS__36-3a0b80e6-b1cc8686-0d7972c8",
        usernameEffects: "GUNS__e1-3c6e9427-fdcdfa23-315581e4",
        usernameEffectsSelection: "GUNS__83-34e383c4-9ec61eda-c2166b4a",
        usernameEffect: "GUNS__6f-e338cd68-b8a831a2-707f1185",
        userBackground: "GUNS__1b-a406d6d9-09098974-fa701f72",
        usernameEffectsPreview: "GUNS__0d-8e65c78d-38c264d9-1c9094cb",
        usernameEffectSelected: "GUNS__5d-7d172db9-b5f3d0fa-ea56fc8b",
        usernameEffectPreviewTitle: "GUNS__70-514f1f26-31de8fd9-7fe32d54",
        selectedEffect: "GUNS__be-47dc343d-71803c93-10fe152e",
        usernameEffectsPreviewInnerWrapper: "GUNS__c6-a334ff05-74b39924-f7d662c0",
        saveButtonUsernameEffects: "GUNS__8a-5dce6898-30600ca8-5fc8bfc5",
        usernameEffectsButtons: "GUNS__e4-d5600f65-1c2daa31-532e7a92",
        premiumOnly: "GUNS__2c-d216b41f-f6ae9671-d65f25fa",
        premiumTextGradient: "GUNS__45-20371e10-c33df5fd-8382801e",
        usernameEffectsButtonsMobile: "GUNS__eb-2974526d-bcd697df-3637e16e",
        rainbowName: "GUNS__40-ef129a61-3f6dd938-a53a57fc",
        rainbowAnimation: "GUNS__f9-2567f84c-2a4ec79f-1dd67555",
        noUsernameEffect: "GUNS__61-5d9e53dd-df17dccc-a2ae0e82",
        audioManager: "GUNS__82-2060732d-3d5eba93-808c0c15",
        audioManagerBottomWrapper: "GUNS__c8-f348dbe0-a9fbaa30-05997679",
        addAudioButton: "GUNS__13-f50d2abf-247a256d-e92b4702",
        noAudios: "GUNS__87-0b436e52-21a20a44-ee9a8e2e",
        audioInput: "GUNS__75-0f828c81-f95f6d9c-e047dd55",
        addAudio: "GUNS__d6-75e259d9-625adb4b-4043156d",
        addAudioWrapper: "GUNS__ad-48fc1f8f-f811be47-e8658309",
        audioContainer: "GUNS__ac-c23fa93b-263de919-49f1cd68",
        audioDescription: "GUNS__95-914ff56d-46575c58-bc767286",
        buttonDiv: "GUNS__23-673ca874-e6737c50-94f4b051",
        audios: "GUNS__ef-cc9b0310-b7334299-4a87ea94",
        editButton: "GUNS__96-7eaefbdc-5d1cfa2f-6ccbb392",
        deleteButton: "GUNS__2e-559d778e-462b5f2a-f361cb26",
        audiosWrapper: "GUNS__63-00ac4d64-af8286ba-02d5aeda",
        audioAmount: "GUNS__ae-d3e72c10-0711931c-7a045502",
        activeAudio: "GUNS__f7-958deb9e-00cd1a23-f89bf2c7",
        audioManagerDescription: "GUNS__99-17603627-b78f78f8-b58b1b4d",
        shuffleSongs: "GUNS__79-523a508d-15a8b3dc-978d6a62",
        shuffleSongsDescription: "GUNS__4d-e5101e9b-3af9bc94-b5525692",
        audioContainerWrapper: "GUNS__0d-80943a29-f12eea2e-bc71828e",
        audioPlayer: "GUNS__1f-5420ad77-2f552473-d84ba07f",
        audioPlayerDescription: "GUNS__9e-dd2826da-0c1d0558-636784e8",
        audioManagerSettings: "GUNS__69-42fd3e9c-db3280c7-c932e68e",
        audioUploadCardWrapper: "GUNS__80-a08259eb-84c72b21-27e9492f",
        audioCover: "GUNS__4d-26ec9e41-095f5932-45b7a255",
        glowSettings: "GUNS__d4-94ed6e31-f0762014-575da6dc",
        glowSettingsInner: "GUNS__5b-bc0e78a7-34d1a115-4e74d662",
        glowSetting: "GUNS__df-598036df-66e81bb2-50ac36ba",
        glowSettingEnabled: "GUNS__d3-36b7b7ea-e509628d-53e7c140",
        unsavedChangesWrapper: "GUNS__ff-42097a0b-a7866a1f-f69fee32",
        unsavedChangesBar: "GUNS__9b-37b85aeb-2826d13a-3aec7653",
        unsavedChangesButtons: "GUNS__19-8fed3817-56cd3ee3-4021370c",
        avatarCropperModal: "GUNS__f2-a74f4ff7-df77df3e-a3660b12",
        avatarCropperStage: "GUNS__4f-744742ac-d3af0698-69324ee6",
        avatarCropperImage: "GUNS__a1-1f5ad2ee-fc579d78-6799222b",
        avatarCropperGrid: "GUNS__8d-92ba729d-ccdd8272-55b95f5a",
        avatarCropperMask: "GUNS__fb-4bd3a547-085dc552-07c96151",
        avatarCropperBottom: "GUNS__ed-003d3da7-f54e36be-331eb751",
        avatarCropperModalBody: "GUNS__fc-f3c9e8e4-4c92e337-aa4a808e",
        avatarCropperHint: "GUNS__53-8e667406-c8ac4ae7-93ea8dd3",
        avatarCropperHintDesktop: "GUNS__0c-1b2eac35-81221dda-5c38ec9f",
        avatarCropperHintMobile: "GUNS__39-3253d6ab-5ec8b33e-282d4d05",
        avatarCropperSliderGroup: "GUNS__b7-1b323e38-2baae0d0-6bba990f",
        avatarCropperSliderLabel: "GUNS__99-daad1c6f-66420603-3d216fca",
        avatarCropperSliderMeta: "GUNS__c3-b5d6f531-dd9bbcde-5b980600",
        avatarCropperInlineReset: "GUNS__54-a94fbe86-3264a227-fab873bb",
        avatarCropperActions: "GUNS__b1-7b1ad7bf-2d2ce580-2c01cf52",
        avatarCropperSecondaryButton: "GUNS__ae-5649c567-28b4fce4-bed14fe8",
        avatarCropperPrimaryButton: "GUNS__70-7eddbe33-4eb66fea-6217cd6d",
        avatarCropperRotationSlider: "GUNS__28-f18162cc-aba4f872-00ae8eb7",
        avatarCropperZoomSlider: "GUNS__77-b500e5ba-1ca6a830-9dea4897",
        prismShift: "GUNS__de-15f90b60-c418e8c7-45ce6459",
        prismTile: "GUNS__a1-e9278cbf-4ab6f341-2148ee7d",
        prismOverlay: "GUNS__21-acd2ccbc-e70b0a1f-7d2dc944"
      }
    },
    39449: (e, t, a) => {
      "use strict";
      a.d(t, {
        N: () => _
      });
      var r = a(95155),
        o = a(12115),
        s = a(39551),
        n = a(28819),
        d = a(15131),
        i = a(24866);
      class l extends o.Component {
        getSnapshotBeforeUpdate(e) {
          let t = this.props.childRef.current;
          if (t && e.isPresent && !this.props.isPresent) {
            let e = this.props.sizeRef.current;
            e.height = t.offsetHeight || 0, e.width = t.offsetWidth || 0, e.top = t.offsetTop, e.left = t.offsetLeft
          }
          return null
        }
        componentDidUpdate() {}
        render() {
          return this.props.children
        }
      }

      function c({
        children: e,
        isPresent: t
      }) {
        let a = (0, o.useId)(),
          s = (0, o.useRef)(null),
          n = (0, o.useRef)({
            width: 0,
            height: 0,
            top: 0,
            left: 0
          }),
          {
            nonce: d
          } = (0, o.useContext)(i.Q);
        return (0, o.useInsertionEffect)(() => {
          let {
            width: e,
            height: r,
            top: o,
            left: i
          } = n.current;
          if (t || !s.current || !e || !r) return;
          s.current.dataset.motionPopId = a;
          let l = document.createElement("style");
          return d && (l.nonce = d), document.head.appendChild(l), l.sheet && l.sheet.insertRule(`
          [data-motion-pop-id="${a}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${r}px !important;
            top: ${o}px !important;
            left: ${i}px !important;
          }
        `), () => {
            document.head.removeChild(l)
          }
        }, [t]), (0, r.jsx)(l, {
          isPresent: t,
          childRef: s,
          sizeRef: n,
          children: o.cloneElement(e, {
            ref: s
          })
        })
      }
      let u = ({
        children: e,
        initial: t,
        isPresent: a,
        onExitComplete: s,
        custom: i,
        presenceAffectsLayout: l,
        mode: u
      }) => {
        let f = (0, n.M)(p),
          h = (0, o.useId)(),
          m = (0, o.useCallback)(e => {
            for (let t of (f.set(e, !0), f.values()))
              if (!t) return;
            s && s()
          }, [f, s]),
          b = (0, o.useMemo)(() => ({
            id: h,
            initial: t,
            isPresent: a,
            custom: i,
            onExitComplete: m,
            register: e => (f.set(e, !1), () => f.delete(e))
          }), l ? [Math.random(), m] : [a, m]);
        return (0, o.useMemo)(() => {
          f.forEach((e, t) => f.set(t, !1))
        }, [a]), o.useEffect(() => {
          a || f.size || !s || s()
        }, [a]), "popLayout" === u && (e = (0, r.jsx)(c, {
          isPresent: a,
          children: e
        })), (0, r.jsx)(d.t.Provider, {
          value: b,
          children: e
        })
      };

      function p() {
        return new Map
      }
      var f = a(79196);
      let h = e => e.key || "";

      function m(e) {
        let t = [];
        return o.Children.forEach(e, e => {
          (0, o.isValidElement)(e) && t.push(e)
        }), t
      }
      var b = a(4524);
      let _ = ({
        children: e,
        custom: t,
        initial: a = !0,
        onExitComplete: d,
        presenceAffectsLayout: i = !0,
        mode: l = "sync",
        propagate: c = !1
      }) => {
        let [p, _] = (0, f.xQ)(c), g = (0, o.useMemo)(() => m(e), [e]), w = c && !p ? [] : g.map(h), v = (0, o.useRef)(!0), x = (0, o.useRef)(g), N = (0, n.M)(() => new Map), [S, y] = (0, o.useState)(g), [U, G] = (0, o.useState)(g);
        (0, b.E)(() => {
          v.current = !1, x.current = g;
          for (let e = 0; e < U.length; e++) {
            let t = h(U[e]);
            w.includes(t) ? N.delete(t) : !0 !== N.get(t) && N.set(t, !1)
          }
        }, [U, w.length, w.join("-")]);
        let C = [];
        if (g !== S) {
          let e = [...g];
          for (let t = 0; t < U.length; t++) {
            let a = U[t],
              r = h(a);
            w.includes(r) || (e.splice(t, 0, a), C.push(a))
          }
          "wait" === l && C.length && (e = C), G(m(e)), y(g);
          return
        }
        let {
          forceRender: j
        } = (0, o.useContext)(s.L);
        return (0, r.jsx)(r.Fragment, {
          children: U.map(e => {
            let o = h(e),
              s = (!c || !!p) && (g === U || w.includes(o));
            return (0, r.jsx)(u, {
              isPresent: s,
              initial: (!v.current || !!a) && void 0,
              custom: s ? void 0 : t,
              presenceAffectsLayout: i,
              mode: l,
              onExitComplete: s ? void 0 : () => {
                if (!N.has(o)) return;
                N.set(o, !0);
                let e = !0;
                N.forEach(t => {
                  t || (e = !1)
                }), e && (null == j || j(), G(x.current), c && (null == _ || _()), d && d())
              },
              children: e
            }, o)
          })
        })
      }
    },
    39818: (e, t, a) => {
      "use strict";
      a.d(t, {
        C9: () => p,
        F_: () => b,
        I9: () => _,
        _Y: () => u,
        h3: () => h,
        iN: () => c,
        l4: () => m,
        qc: () => f,
        vH: () => l
      });
      var r = a(66609),
        o = a(45941);
      class s extends Error {
        constructor() {
          super("Upload timed out."), this.name = "UploadTimeoutError"
        }
      }
      let n = e => Math.min(18e5, Math.max(12e4, 12e4 + Math.max(0, e) / 65536 * 1e3));
      async function d(e, t, a) {
        let r = new AbortController,
          o = window.setTimeout(() => r.abort(), a);
        try {
          let a = await fetch(e, {
              method: "POST",
              body: t,
              signal: r.signal
            }),
            o = await a.json();
          return {
            response: a,
            data: o
          }
        } catch (e) {
          if (r.signal.aborted) throw new s;
          throw e
        } finally {
          window.clearTimeout(o)
        }
      }

      function i(e) {
        e instanceof s ? r.oR.error("Upload timed out. Please check your connection and try again.") : r.oR.error("Could not upload file. Please try again.")
      }
      let l = (e, t) => {
        let a = o.o2[t],
          s = e.name.split(".").pop().toLowerCase() || "";
        return (o.nB[t] || []).includes("." + s.toLowerCase()) ? !a || !(e.size / 1e6 > a) || (r.oR.error(`Could not upload file. Max file size is ${a}MB`), null) : (r.oR.error("Invalid file type."), null)
      };
      async function c(e, t, a) {
        try {
          if (!l(t, e)) return null;
          "cursor" === e && (t = await async function(e) {
            return new Promise((t, a) => {
              let r = new Image,
                o = new FileReader;
              o.onload = e => {
                r.src = e.target.result
              }, r.onload = () => {
                let a = r.width,
                  o = r.height;
                if (a > 50 || o > 50) {
                  let a = document.createElement("canvas"),
                    o = a.getContext("2d");
                  a.width = 32, a.height = 32, o.drawImage(r, 0, 0, 32, 32), a.toBlob(a => {
                    t(new File([a], e.name, {
                      type: e.type
                    }))
                  }, e.type)
                } else t(e)
              }, r.onerror = e => a(e), o.onerror = e => a(e), o.readAsDataURL(e)
            })
          }(t));
          let o = new FormData;
          o.append(e, t);
          let {
            response: s,
            data: i
          } = await d(`https://guns.lol/api/dashboard/customize/upload/${e}`, o, n(t.size));
          if (s.ok) return r.oR.success(a("dashboard.customize.assets.upload_success", {
            type: e
          })), i.url;
          return r.oR.error(i.error), console.error("Failed to upload file:", s.statusText), null
        } catch (e) {
          return i(e), console.error("Error uploading file:", e), null
        }
      }
      async function u(e) {
        try {
          let t = await fetch(`https://guns.lol/api/dashboard/customize/remove/${e}`, {
            method: "POST"
          });
          if (t.ok) return r.oR.success(`Successfully removed ${e}.`), "success";
          return r.oR.error(`Failed to remove ${e}`), console.error("Failed to remove file:", t.statusText), null
        } catch (t) {
          return r.oR.error(`Failed to remove ${e}`), console.error("Error removing file:", t), null
        }
      }
      async function p(e, t, a, s) {
        if (!e) return r.oR.error("Please enter an audio title."), null;
        if (e.length > 30) return r.oR.error("Audio title must be less than 30 characters."), null;
        if (!t) return r.oR.error("Please select an audio file."), null;
        let c = o.o2.cover;
        if (a && a.size / 1e6 > c) return r.oR.error(`Could not upload file. Max audio cover size is ${c}MB`), null;
        if (!l(t, "audio")) return null;
        try {
          let o = new FormData;
          o.append("audio", t), o.append("cover", a), o.append("title", e);
          let {
            response: i,
            data: l
          } = await d("https://guns.lol/api/dashboard/customize/upload/audio", o, n(t.size + (a instanceof File ? a.size : 0)));
          if (i.ok) return r.oR.success("Successfully uploaded audio."), s(l.audios), !0;
          return r.oR.error(l.error), console.error("Failed to upload file:", l.error), null
        } catch (e) {
          return i(e), console.error("Error uploading audio:", e), null
        }
      }
      async function f(e, t, a) {
        let o = await fetch("https://guns.lol/api/dashboard/customize/remove/audio", {
            method: "POST",
            body: JSON.stringify({
              id: e
            })
          }),
          s = await o.json();
        return o.ok ? (t(s.audios), "boolean" == typeof s.shuffle_audios && a(s.shuffle_audios), !0) : (r.oR.error(s.error), console.error(s.error), null)
      }
      async function h(e, t) {
        let a = await fetch("https://guns.lol/api/dashboard/customize/audio/active", {
            method: "POST",
            body: JSON.stringify({
              id: e
            })
          }),
          o = await a.json();
        return a.ok ? (r.oR.success("Successfully set audio as active."), t(o.audios), !0) : (r.oR.error(o.error), console.error(o.error), null)
      }
      async function m(e, t, a, s) {
        let l = o.o2.cover;
        if (a && a.size / 1e6 > l) return r.oR.error(`Could not upload file. Max file size is ${l}MB`), null;
        try {
          let o = new FormData;
          o.append("cover", a), o.append("id", e), o.append("title", t);
          let {
            response: i,
            data: l
          } = await d("https://guns.lol/api/dashboard/customize/audio/details", o, n(a instanceof File ? a.size : 0));
          if (!i.ok) return r.oR.error(l.error), console.error(l.error), null;
          return r.oR.success("Successfully changed audio details."), s(l.audios), !0
        } catch (e) {
          return i(e), console.error("Error updating audio details:", e), null
        }
      }
      async function b(e, t) {
        let a = await fetch("https://guns.lol/api/dashboard/customize/audio/settings", {
            method: "POST",
            body: JSON.stringify({
              shuffle_audios: e
            })
          }),
          o = await a.json();
        return a.ok ? (r.oR.success(`Successfully ${e?"enabled":"disabled"} shuffle songs.`), t(e), !0) : (r.oR.error(o.error), console.error(o.error), null)
      }
      async function _(e, t) {
        let a = await fetch("https://guns.lol/api/dashboard/customize/audio/settings", {
            method: "POST",
            body: JSON.stringify({
              audio_player: e
            })
          }),
          o = await a.json();
        return a.ok ? (r.oR.success(`Successfully ${e?"enabled":"disabled"} audio player.`), t(e), !0) : (r.oR.error(o.error), console.error(o.error), null)
      }
    },
    42005: (e, t, a) => {
      "use strict";
      a.d(t, {
        A: () => _
      });
      var r = a(95155),
        o = a(12115),
        s = a(37897),
        n = a(13782),
        d = a(81469),
        i = a(99353),
        l = a(12555),
        c = a(52131),
        u = a(86891),
        p = a(53059),
        f = a.n(p),
        h = a(85737);

      function m({
        opened: e,
        onClose: t,
        title: a,
        enabled: o,
        onEnabledChange: s,
        options: d,
        selectedType: i,
        isPremium: l,
        onSelect: c,
        children: u,
        error: p,
        showPremiumIndicators: h = !1,
        showStatus: b = !0,
        disabledTypes: _ = [],
        enabledLabel: w,
        disabledLabel: v,
        cancelLabel: x,
        applyLabel: N,
        onApply: S,
        primaryAction: y
      }) {
        return (0, r.jsx)(n.A, {
          opened: e,
          onClose: t,
          title: a,
          centered: !0,
          size: "550px",
          children: (0, r.jsxs)("div", {
            className: f().modalBody,
            children: [b && (0, r.jsxs)("div", {
              className: f().statusControl,
              "data-enabled": o,
              children: [(0, r.jsx)("button", {
                type: "button",
                className: o ? f().active : "",
                onClick: () => s(!0),
                children: w
              }), (0, r.jsx)("button", {
                type: "button",
                className: o ? "" : f().active,
                onClick: () => s(!1),
                children: v
              })]
            }), (0, r.jsx)("div", {
              className: `${f().settingsTransition} ${o?f().settingsVisible:""}`,
              children: (0, r.jsxs)("div", {
                className: f().settingsTransitionInner,
                children: [(0, r.jsx)(g, {
                  options: d,
                  selectedType: i,
                  isPremium: l,
                  showPremiumIndicators: h,
                  disabledTypes: _,
                  onSelect: c
                }), u]
              })
            }), p && (0, r.jsx)("p", {
              className: f().error,
              children: p
            }), (0, r.jsxs)("div", {
              className: f().footer,
              children: [(0, r.jsx)("button", {
                type: "button",
                onClick: t,
                children: x
              }), y ?? (S && (0, r.jsx)("button", {
                type: "button",
                className: f().save,
                onClick: S,
                children: N
              }))]
            })]
          })
        })
      }
      let b = ["America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles", "America/Sao_Paulo", "Europe/London", "Europe/Paris", "Europe/Berlin", "Europe/Moscow", "Asia/Dubai", "Asia/Kolkata", "Asia/Tokyo", "Asia/Shanghai", "Australia/Sydney", "Pacific/Auckland", "Africa/Cairo", "Africa/Lagos"];

      function _(e) {
        let t = (0, u.kj)(),
          [a, n] = (0, o.useState)(!1),
          [p, _] = (0, o.useState)(e.enabled),
          [g, v] = (0, o.useState)(() => (0, h.Pp)(e.widget)),
          [x, N] = (0, o.useState)({
            ...h.iz,
            ...e.discordPresenceSettings
          }),
          [S, y] = (0, o.useState)(""),
          [U, G] = (0, o.useState)(!1),
          C = e.opened ?? a,
          j = e.showTrigger ?? !0,
          k = e.showDiscordSettings ?? !0,
          z = e.closeOnApply ?? !0,
          T = (function(e = !0) {
            let t = (0, u.kj)();
            return (0, o.useMemo)(() => [...e ? [{
              type: "discord_presence",
              label: t("dashboard.customize.general.profile_widget.options.discord_presence"),
              icon: i.A.discordPresence
            }] : [], {
              type: "youtube",
              label: "YouTube",
              icon: l.A.youtube,
              placeholder: t("dashboard.premium.layout.modern_settings.second_tab.placeholders.youtube")
            }, {
              type: "spotify",
              label: "Spotify",
              icon: l.A.spotify,
              placeholder: t("dashboard.premium.layout.modern_settings.second_tab.placeholders.spotify")
            }, {
              type: "apple_music",
              label: "Apple Music",
              icon: c.A.applemusic,
              placeholder: t("dashboard.premium.layout.modern_settings.second_tab.placeholders.apple_music")
            }, {
              type: "discord",
              label: t("dashboard.customize.general.profile_widget.options.discord_server"),
              icon: l.A.discord,
              placeholder: t("dashboard.premium.layout.modern_settings.second_tab.placeholders.discord")
            }, {
              type: "telegram",
              label: "Telegram",
              icon: l.A.telegram,
              placeholder: t("dashboard.premium.layout.modern_settings.second_tab.placeholders.telegram")
            }, {
              type: "roblox",
              label: "Roblox",
              icon: l.A.roblox,
              placeholder: t("dashboard.premium.layout.modern_settings.second_tab.placeholders.roblox")
            }, {
              type: "github",
              label: "GitHub",
              icon: l.A.github,
              placeholder: t("dashboard.premium.layout.modern_settings.second_tab.placeholders.github")
            }, {
              type: "lastfm",
              label: "Last.fm",
              icon: l.A.lastfm,
              placeholder: t("dashboard.premium.layout.modern_settings.second_tab.placeholders.lastfm")
            }, {
              type: "weather",
              label: t("dashboard.customize.general.profile_widget.options.weather"),
              icon: l.A.weather,
              placeholder: t("dashboard.premium.layout.modern_settings.second_tab.placeholders.weather")
            }, {
              type: "timezone",
              label: t("dashboard.customize.general.profile_widget.options.timezone"),
              icon: l.A.timezone
            }], [e, t])
          })().filter(t => !e.hiddenTypes?.includes(t.type)),
          M = t => {
            void 0 === e.opened && n(t), e.onOpenedChange?.(t)
          },
          L = (0, o.useMemo)(() => "u" > typeof Intl && "supportedValuesOf" in Intl ? Intl.supportedValuesOf("timeZone") : b, []),
          A = "timezone" === g.type ? g.value.replace(/_/g, " ") : "",
          E = (0, o.useMemo)(() => {
            let e = A.toLowerCase();
            return L.filter(t => t.replace(/_/g, " ").toLowerCase().includes(e)).slice(0, 80)
          }, [L, A]),
          q = T.find(e => e.type === g.type) ?? T[0],
          B = T.find(t => t.type === e.widget.type) ?? T[0],
          R = (0, h.BT)(g.type) && !e.isPremium;
        return (0, o.useEffect)(() => {
          C && !1 !== e.resetOnOpen && (_(e.enabled), v((0, h.Pp)(e.widget)), N({
            ...h.iz,
            ...e.discordPresenceSettings
          }), G(!1), y(""))
        }, [C, e.enabled, e.widget, e.discordPresenceSettings, e.resetOnOpen]), (0, r.jsxs)(r.Fragment, {
          children: [j && (0, r.jsxs)("div", {
            className: f().field,
            "data-dashboard-feature-label": t("dashboard.customize.general.profile_widget.title"),
            children: [(0, r.jsxs)("h1", {
              className: f().fieldLabel,
              children: [t("dashboard.customize.general.profile_widget.title"), (0, r.jsx)("span", {
                className: f().newBadge,
                children: t("dashboard.customize.general.profile_widget.new_badge")
              })]
            }), (0, r.jsxs)("button", {
              type: "button",
              className: f().trigger,
              onClick: () => M(!0),
              children: [(0, r.jsx)("span", {
                className: f().triggerIcon,
                children: B.icon
              }), (0, r.jsx)("span", {
                className: f().triggerCopy,
                children: (0, r.jsx)("strong", {
                  children: e.enabled ? B.label : `${B.label} ${t("dashboard.customize.general.profile_widget.disabled")}`
                })
              }), (0, r.jsx)("span", {
                className: f().triggerAction,
                title: t("dashboard.customize.general.profile_widget.manage"),
                children: i.A.settings
              })]
            })]
          }), (0, r.jsx)(m, {
            opened: C,
            onClose: () => M(!1),
            title: e.title ?? t("dashboard.customize.general.profile_widget.modal_title"),
            enabled: p,
            onEnabledChange: t => void(async t => {
              t === p || (_(t), !1 === await e.onEnabledChange?.(t) && _(p))
            })(t),
            enabledLabel: t("dashboard.customize.general.profile_widget.enabled"),
            disabledLabel: t("dashboard.customize.general.profile_widget.disabled"),
            options: T,
            selectedType: g.type,
            isPremium: e.isPremium,
            showPremiumIndicators: e.showPremiumIndicators ?? !0,
            showStatus: e.showStatus ?? !0,
            disabledTypes: e.disabledTypes,
            onSelect: e => {
              G(!1), v(t => ({
                ...t,
                type: e,
                value: t.type === e ? t.value : ""
              })), y("")
            },
            error: S,
            cancelLabel: t("dashboard.customize.general.profile_widget.cancel"),
            applyLabel: e.applyLabel ?? t("dashboard.customize.general.profile_widget.apply"),
            onApply: R || e.hideApplyWhenDisabled && !p ? void 0 : async () => {
              let a = {
                ...g,
                value: g.value.trim()
              };
              (0, h.BT)(a.type) && !e.isPremium ? y(t("dashboard.customize.general.profile_widget.premium_locked")) : p && (0, h.BT)(a.type) && !(0, h.PJ)(a.type, a.value) ? y(t("weather" === g.type ? "dashboard.customize.general.profile_widget.invalid_weather" : "dashboard.customize.general.profile_widget.invalid_value", {
                widget: q.label
              })) : p && k && "discord_presence" === a.type && !e.discordConnected ? y(t("dashboard.customize.general.profile_widget.discord_not_connected")) : !1 !== await e.onApply({
                enabled: p,
                widget: a,
                discordPresenceSettings: {
                  show_badges: x.show_badges,
                  show_guild_tag: x.show_guild_tag,
                  show_nameplate: x.show_nameplate,
                  idle_text: x.idle_text.trim()
                }
              }) && z && M(!1)
            },
            primaryAction: R ? (0, r.jsx)("a", {
              className: f().upgradeLink,
              href: "/pricing",
              target: "_blank",
              rel: "noreferrer",
              children: t("dashboard.customize.general.profile_widget.upgrade")
            }) : void 0,
            children: R ? (0, r.jsx)("div", {
              className: f().configuration,
              children: (0, r.jsx)("p", {
                className: `${f().premiumNotice}`,
                children: t("dashboard.customize.general.profile_widget.upgrade_notice", {
                  premium: (0, r.jsxs)("a", {
                    href: "/pricing",
                    target: "_blank",
                    rel: "noreferrer",
                    children: [i.A.premium, " ", t("dashboard.customize.general.profile_widget.premium_badge")]
                  })
                })
              })
            }) : (0, r.jsx)("div", {
              className: f().configuration,
              children: "discord_presence" === g.type ? k ? (0, r.jsx)(r.Fragment, {
                children: e.discordConnected ? (0, r.jsxs)(r.Fragment, {
                  children: [(0, r.jsxs)("div", {
                    className: f().switches,
                    children: [(0, r.jsx)(d.A, {
                      featureName: t("dashboard.customize.general.discord_presence.show_badges"),
                      checked: x.show_badges,
                      onChange: e => {
                        let t = e.currentTarget.checked;
                        N(e => ({
                          ...e,
                          show_badges: t
                        }))
                      }
                    }), (0, r.jsx)(d.A, {
                      featureName: t("dashboard.customize.general.discord_presence.show_guild_tag"),
                      checked: x.show_guild_tag,
                      onChange: e => {
                        let t = e.currentTarget.checked;
                        N(e => ({
                          ...e,
                          show_guild_tag: t
                        }))
                      }
                    }), (0, r.jsx)(d.A, {
                      featureName: t("dashboard.customize.general.discord_presence.show_nameplate"),
                      checked: x.show_nameplate,
                      onChange: e => {
                        let t = e.currentTarget.checked;
                        N(e => ({
                          ...e,
                          show_nameplate: t
                        }))
                      }
                    })]
                  }), (0, r.jsx)(s.A, {
                    icon: i.A.idleText,
                    featureName: t("dashboard.customize.general.discord_presence.idle_text_label"),
                    value: x.idle_text,
                    maxLength: 35,
                    onChangeFunction: e => {
                      let t = e.currentTarget.value;
                      N(e => ({
                        ...e,
                        idle_text: t
                      }))
                    },
                    placeholder: t("dashboard.customize.general.discord_presence.idle_text_placeholder")
                  })]
                }) : (0, r.jsx)("p", {
                  className: f().connectNotice,
                  children: t("dashboard.customize.general.discord_presence.connect_description", {
                    link: (0, r.jsx)("a", {
                      href: "/account",
                      children: t("dashboard.customize.general.discord_presence.connect_link")
                    })
                  })
                })
              }) : null : "timezone" === g.type ? (0, r.jsxs)(r.Fragment, {
                children: [(0, r.jsxs)("div", {
                  className: f().timezoneRow,
                  children: [(0, r.jsxs)("div", {
                    className: f().timezoneComboboxWrapper,
                    children: [(0, r.jsx)("input", {
                      type: "text",
                      className: f().timezoneComboboxInput,
                      value: A,
                      placeholder: t("dashboard.premium.layout.modern_settings.second_tab.timezone.search_placeholder"),
                      onChange: e => {
                        let t = e.currentTarget.value.replace(/ /g, "_");
                        v(e => ({
                          ...e,
                          value: t
                        })), G(!0), y("")
                      },
                      onFocus: () => G(!0),
                      onBlur: () => setTimeout(() => G(!1), 150)
                    }), U && E.length > 0 && (0, r.jsx)("div", {
                      className: f().timezoneDropdown,
                      children: (0, r.jsx)("ul", {
                        className: f().timezoneDropdownList,
                        children: E.map(e => (0, r.jsx)("li", {
                          className: `${f().timezoneDropdownItem} ${e===g.value?f().timezoneDropdownSelected:""}`,
                          onMouseDown: e => e.preventDefault(),
                          onClick: () => {
                            v(t => ({
                              ...t,
                              value: e
                            })), G(!1), y("")
                          },
                          children: e.replace(/_/g, " ")
                        }, e))
                      })
                    })]
                  }), (0, r.jsxs)("button", {
                    type: "button",
                    onClick: () => {
                      try {
                        v(e => ({
                          ...e,
                          value: Intl.DateTimeFormat().resolvedOptions().timeZone
                        })), G(!1), y("")
                      } catch {}
                    },
                    children: [l.A.timezone, t("dashboard.premium.layout.modern_settings.second_tab.timezone.use_my_timezone")]
                  })]
                }), (0, r.jsxs)("div", {
                  className: f().clockSettings,
                  children: [(0, r.jsx)(w, {
                    label: t("dashboard.premium.layout.modern_settings.second_tab.timezone.clock_face"),
                    value: g.clock_face_style,
                    options: [
                      ["dark", t("dashboard.premium.layout.modern_settings.second_tab.timezone.clock_dark")],
                      ["light", t("dashboard.premium.layout.modern_settings.second_tab.timezone.clock_light")]
                    ],
                    onChange: e => v(t => ({
                      ...t,
                      clock_face_style: e
                    }))
                  }), (0, r.jsx)(w, {
                    label: t("dashboard.premium.layout.modern_settings.second_tab.timezone.clock_visibility"),
                    value: g.clock_hidden ? "hide" : "show",
                    options: [
                      ["show", t("dashboard.premium.layout.modern_settings.second_tab.timezone.clock_show")],
                      ["hide", t("dashboard.premium.layout.modern_settings.second_tab.timezone.clock_hide")]
                    ],
                    onChange: e => v(t => ({
                      ...t,
                      clock_hidden: "hide" === e
                    }))
                  }), (0, r.jsx)(w, {
                    label: t("dashboard.premium.layout.modern_settings.second_tab.timezone.time_format"),
                    value: g.clock_time_format,
                    options: [
                      ["24h", t("dashboard.premium.layout.modern_settings.second_tab.timezone.time_format_24h")],
                      ["12h", t("dashboard.premium.layout.modern_settings.second_tab.timezone.time_format_12h")]
                    ],
                    onChange: e => v(t => ({
                      ...t,
                      clock_time_format: e
                    }))
                  })]
                })]
              }) : (0, r.jsx)(s.A, {
                icon: q.icon,
                featureName: "weather" === g.type ? t("dashboard.customize.general.profile_widget.weather_value") : t("dashboard.customize.general.profile_widget.widget_value", {
                  widget: q.label
                }),
                value: g.value,
                maxLength: "apple_music" === g.type ? 512 : 150,
                onChangeFunction: e => {
                  let t = e.currentTarget.value;
                  v(e => ({
                    ...e,
                    value: t
                  })), y("")
                },
                placeholder: q.placeholder
              })
            })
          })]
        })
      }

      function g({
        options: e,
        selectedType: t,
        isPremium: a,
        showPremiumIndicators: o = !1,
        disabledTypes: s = [],
        onSelect: n
      }) {
        let d = (0, u.kj)();
        return (0, r.jsx)("div", {
          className: f().options,
          children: e.map(e => {
            let l = (0, h.BT)(e.type) && !a,
              c = s.includes(e.type);
            return (0, r.jsxs)("button", {
              type: "button",
              className: `${f().option} ${l?f().locked:""} ${e.type===t?f().selected:""}`,
              disabled: c,
              onClick: () => n(e.type),
              children: [(0, r.jsx)("span", {
                className: f().optionIcon,
                children: e.icon
              }), (0, r.jsx)("span", {
                className: f().optionName,
                children: e.label
              }), l && o && (0, r.jsx)("span", {
                className: f().premiumIndicator,
                title: d("dashboard.customize.general.profile_widget.premium_badge"),
                children: i.A.premium
              })]
            }, e.type)
          })
        })
      }

      function w({
        label: e,
        value: t,
        options: a,
        onChange: o
      }) {
        return (0, r.jsxs)("div", {
          className: f().clockRow,
          children: [(0, r.jsx)("span", {
            children: e
          }), (0, r.jsx)("div", {
            className: f().segment,
            children: a.map(([e, a]) => (0, r.jsx)("button", {
              type: "button",
              className: t === e ? f().active : "",
              onClick: () => o(e),
              children: a
            }, e))
          })]
        })
      }
    },
    53059: e => {
      e.exports = {
        field: "GUNS__cd-929a152b-c50d9365-4a7da5cf",
        fieldLabel: "GUNS__c5-7ed9d4cf-b774a72c-194c3f21",
        newBadge: "GUNS__d4-55888091-e080e681-3a4d852c",
        trigger: "GUNS__76-91c63219-517443b9-e94bdd8f",
        triggerIcon: "GUNS__a2-3080d8c7-92cc73a8-ce2268cd",
        triggerCopy: "GUNS__06-a5618bcf-619c08e4-4ed034ff",
        triggerAction: "GUNS__f7-fe687709-45712137-8326f78c",
        modalBody: "GUNS__ff-aeec899b-b8811719-c735ccb6",
        statusControl: "GUNS__cd-e1a7a8b5-ff6516b9-fd7921dc",
        segment: "GUNS__1d-f3360f92-ae8ca6e8-98de5978",
        active: "GUNS__14-cb93d3b9-3ff443b4-a361ac1b",
        settingsTransition: "GUNS__1a-9caef6df-499f33a8-67be2f92",
        settingsVisible: "GUNS__16-5bf32294-f1e05c24-e170a1ba",
        settingsTransitionInner: "GUNS__22-d863cd4e-6f3c3e51-3325ed0c",
        options: "GUNS__40-027f0e74-16d63f7a-ec72eb8c",
        option: "GUNS__9d-03aeeca0-d342987b-99f3759c",
        selected: "GUNS__12-f998beea-96261478-d5e13ea0",
        locked: "GUNS__f6-b5075a60-556153e2-2bbf0d23",
        optionIcon: "GUNS__cd-c108284d-2fcea19c-baab0542",
        optionName: "GUNS__91-33bb8aa8-d848788e-1a4bc933",
        premiumIndicator: "GUNS__a7-87fdd039-1aeab742-183d4e59",
        configuration: "GUNS__c0-9adb8983-5fac120c-40f50fb6",
        connectNotice: "GUNS__98-11aa9199-f75fae30-40cec17a",
        premiumNotice: "GUNS__80-0eb27be5-81fbc574-e06f5c3d",
        switches: "GUNS__3a-f1d747ea-b8e6a3a5-175453f1",
        timezoneRow: "GUNS__d4-5fe9f684-db144422-72bece45",
        timezoneComboboxWrapper: "GUNS__f9-e089cd1b-f9110e34-cebe92a2",
        timezoneComboboxInput: "GUNS__13-03dff38f-bfecde54-6c25ee83",
        timezoneDropdown: "GUNS__22-9ea6b2bc-feaa8fca-b93955e0",
        timezoneDropdownList: "GUNS__61-43644251-dccddb8b-d366ea17",
        timezoneDropdownItem: "GUNS__90-8d061f14-86acf4bc-34b9d59d",
        timezoneDropdownSelected: "GUNS__0a-454cc548-b3bbe7d4-486bc144",
        clockSettings: "GUNS__4b-19cdeec0-ff9c8cf5-b4c9227c",
        clockRow: "GUNS__7b-e5274807-b3ed295a-6e0a6050",
        error: "GUNS__6b-004cf9af-5bf0522b-c6768788",
        footer: "GUNS__3d-aed1b32c-9b33ddff-42019d15",
        upgradeLink: "GUNS__a6-a2fcacf0-68aad90c-a317225b",
        save: "GUNS__1d-a478dba7-d13cf49c-34ee7024"
      }
    },
    65095: e => {
      e.exports = {
        wrapper: "GUNS__e1-f8f642a4-f6d47d23-fb654296",
        textInput: "GUNS__ab-a5d3bdab-cc778255-657e2cc4",
        textInputWithIcon: "GUNS__fc-40c58644-d0c31024-70c7140e",
        leftSwatchButton: "GUNS__3a-b829acea-47c748b8-50a13f3f",
        colorSwatch: "GUNS__2e-1339255d-a7d84b7f-0ea67142",
        leftIcon: "GUNS__aa-902256d4-5487d5f8-b9613ef0",
        pickerButton: "GUNS__92-4f4687b2-1e664613-974c4960",
        panel: "GUNS__38-a51c3e41-62cbb5a1-ccccab8b",
        svArea: "GUNS__2c-a7bb8984-7029b34c-14a9174a",
        svWhiteOverlay: "GUNS__b2-febba06e-61337463-5b9fb42c",
        svBlackOverlay: "GUNS__6b-ae93a09c-8aab347b-8e4436a2",
        svCursor: "GUNS__d1-b875ba75-f1517f91-aeffde62",
        hueSliderWrapper: "GUNS__f2-1b8470e4-71cc8038-7031f1f6",
        hueSlider: "GUNS__6c-f4fedfd4-da5b3cbc-6c77e2c2"
      }
    },
    99353: (e, t, a) => {
      "use strict";
      a.d(t, {
        A: () => o
      });
      var r = a(95155);
      a(12115);
      let o = {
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