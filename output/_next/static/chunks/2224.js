(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [2224], {
    32240: (e, a, t) => {
      "use strict";

      function s(e) {
        return {
          tabIndex: 0,
          onClick: e,
          onKeyDown: a => {
            ("Enter" === a.key || " " === a.key) && (a.preventDefault(), e())
          }
        }
      }
      t.d(a, {
        A: () => s
      })
    },
    40428: (e, a, t) => {
      "use strict";
      t.d(a, {
        A: () => o
      });
      var s = t(95155),
        r = t(12115),
        n = t(59931),
        i = t.n(n);

      function o({
        checked: e,
        onChange: a,
        label: t,
        description: n,
        disabled: l = !1,
        name: c,
        id: d,
        className: u
      }) {
        let m = (0, r.useId)(),
          h = d ?? m,
          p = (0, s.jsx)("svg", {
            viewBox: "0 0 10 7",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            children: (0, s.jsx)("path", {
              d: "M4 4.586L1.707 2.293A1 1 0 1 0 .293 3.707l3 3a.997.997 0 0 0 1.414 0l5-5A1 1 0 1 0 8.293.293L4 4.586z",
              fill: "currentColor",
              fillRule: "evenodd",
              clipRule: "evenodd"
            })
          });
        return (0, s.jsxs)("label", {
          className: `${i().checkboxWrapper} ${u??""}`,
          "data-disabled": l,
          "data-checked": e,
          htmlFor: h,
          children: [(0, s.jsx)("input", {
            type: "checkbox",
            id: h,
            name: c,
            checked: e,
            onChange: a,
            disabled: l
          }), (0, s.jsx)("span", {
            className: i().checkboxBox,
            children: (0, s.jsx)("span", {
              className: i().checkmark,
              children: p
            })
          }), (t || n) && (0, s.jsxs)("span", {
            className: i().checkboxContent,
            children: [t && (0, s.jsx)("span", {
              className: i().label,
              children: t
            }), n && (0, s.jsx)("span", {
              className: i().description,
              children: n
            })]
          })]
        })
      }
    },
    54535: e => {
      e.exports = {
        body: "GUNS__d1-89505723-25c9ea4c-1c47e1cb",
        grid: "GUNS__13-86136dfe-1e02a075-81d10d79",
        tile: "GUNS__be-79c79ce3-aaff83b4-e906303b",
        tileSelected: "GUNS__c2-f7bbb9f0-c8248d32-88d160c3",
        thumb: "GUNS__2d-3f7362c7-ee1a191a-35977f4b",
        thumbLayer: "GUNS__cf-a527680e-473dc3f0-3c9daca0",
        tileFooter: "GUNS__91-3bb26ff4-6257ae61-ae7d8144",
        tileLabel: "GUNS__fb-a72a570b-83a046ad-37ca6648",
        lock: "GUNS__1d-5ad9ce5f-50c84f82-3af88bed",
        info: "GUNS__fc-e8ec6213-b0771e04-8cd436db",
        extra: "GUNS__92-4d191739-24cc117e-85a1b1cf",
        extraText: "GUNS__be-d0372784-d9521611-27607ce0",
        extraTitle: "GUNS__e2-930058b2-1e1b6db8-efc52321",
        extraDescription: "GUNS__09-a1ea3d6a-03176f63-c667039d",
        premiumText: "GUNS__b5-33bac6eb-4862ad2d-4767259c",
        footer: "GUNS__16-6621d239-a7f31d6d-f54382ec",
        button: "GUNS__b7-58206202-852a0e2d-51c5f4f6",
        buttonGhost: "GUNS__43-5286cb4c-f2c069dc-ebf2c4cf",
        overlayLight: "GUNS__6d-73bf9761-990a2d98-abddb41a",
        stageLayerIn: "GUNS__95-b8fdb5f8-aa1f21c4-b8faee8a",
        stageLayerOut: "GUNS__39-f2163293-e59cf83b-25da1f84",
        skeleton: "GUNS__eb-bd992ca4-b16d75fc-5e52567b",
        skeletonShimmer: "GUNS__89-af77c648-99c9b72c-9933800b"
      }
    },
    54658: (e, a, t) => {
      "use strict";
      t.d(a, {
        A: () => i,
        d: () => o
      });
      var s = t(95155);
      t(12115);
      var r = t(54535),
        n = t.n(r);

      function i() {
        return (0, s.jsx)("div", {
          className: n().skeleton,
          "aria-hidden": "true"
        })
      }

      function o(e) {
        let a = window;
        if ("function" == typeof a.requestIdleCallback) {
          let t = a.requestIdleCallback(e, {
            timeout: 4e3
          });
          return () => a.cancelIdleCallback?.(t)
        }
        let t = setTimeout(e, 2e3);
        return () => clearTimeout(t)
      }
    },
    59931: e => {
      e.exports = {
        checkboxWrapper: "GUNS__53-fb7620db-5edbb5d3-d5838081",
        checkboxBox: "GUNS__e5-546bd132-f2783efa-b167c221",
        checkmark: "GUNS__37-9c3ca347-1dfc372f-b86cd6fc",
        checkboxContent: "GUNS__ab-99239a2d-372d534a-01c82082",
        label: "GUNS__41-9e476fd0-97f08255-c536c341",
        description: "GUNS__09-9ac6549b-7658a140-3ba7fea8"
      }
    },
    92224: (e, a, t) => {
      "use strict";
      t.r(a), t.d(a, {
        default: () => ey
      });
      var s = t(95155),
        r = t(12115),
        n = t(31887),
        i = t.n(n),
        o = t(98241),
        l = t.n(o),
        c = t(66609),
        d = t(99353),
        u = t(39818);
      let m = ({
        assetURL: e,
        fileType: a,
        setAsset: t
      }) => (0, s.jsxs)(s.Fragment, {
        children: [(0, s.jsxs)("div", {
          className: i().fileBadge,
          children: [(0, s.jsx)("span", {
            children: ("." + e.substring(e.lastIndexOf(".") + 1)).toUpperCase()
          }), (0, s.jsx)("span", {
            onClick: function() {
              null !== (0, u._Y)(a) && t("")
            },
            children: d.A.deleteFile
          })]
        }), [".mp4", ".mov", ".avi", ".m4v", ".webm", ".mkv"].find(a => e.endsWith(a)) ? (0, s.jsx)("video", {
          src: e,
          className: i().uploadCardImage
        }) : (0, s.jsx)("img", {
          src: e,
          alt: "File",
          className: i().uploadCardImage
        })]
      });
      var h = t(86891);
      let p = ({
        label: e,
        value: a,
        accept: t,
        isLoading: r,
        onFileChange: n,
        fileType: o,
        setAsset: l
      }) => {
        let c = (0, h.kj)();
        return (0, s.jsxs)("div", {
          className: i().uploadCardWrapper,
          children: [(0, s.jsx)("span", {
            children: e
          }), (0, s.jsx)("div", {
            className: i().uploadCard,
            children: "" === a ? (0, s.jsxs)(s.Fragment, {
              children: [r ? (0, s.jsxs)("div", {
                className: i().uploaderMessage,
                children: [(0, s.jsx)("span", {
                  children: d.A.loading
                }), (0, s.jsx)("h1", {
                  children: c("dashboard.customize.assets.uploading")
                })]
              }) : (0, s.jsxs)("div", {
                className: i().uploadCardText,
                children: [d.A.image, (0, s.jsx)("h1", {
                  children: c("dashboard.customize.assets.upload_prompt")
                })]
              }), (0, s.jsx)("input", {
                type: "file",
                accept: t,
                onChange: n
              })]
            }) : (0, s.jsx)(m, {
              assetURL: a,
              fileType: o,
              setAsset: l
            })
          })]
        })
      };
      var f = t(37897),
        g = t(45941);
      let b = function({
        url: e
      }) {
        let [a, t] = (0, r.useState)("--:--");
        return (0, r.useEffect)(() => {
          let a = document.createElement("audio");
          a.src = e, a.addEventListener("loadedmetadata", () => {
            let e = Math.floor(a.duration),
              s = Math.floor(e / 60),
              r = e % 60;
            t(`${s}:${r<10?"0":""}${r}`)
          })
        }, [e]), (0, s.jsx)("h3", {
          children: a
        })
      };
      var x = t(61778),
        v = t(81934),
        _ = t(13782),
        j = t(40428),
        y = t(12521),
        N = t(21924);
      let k = ({
        data: e
      }) => {
        let a = (0, h.kj)(),
          t = e.config,
          [n, o] = (0, r.useState)({
            isLoading: !1,
            assetType: ""
          }),
          l = {
            isLoading: !1,
            assetType: ""
          },
          [m, k] = (0, r.useState)("" !== t.url ? t.url : ""),
          [w, z] = (0, r.useState)("" !== t.avatar ? t.avatar : ""),
          [C, A] = (0, r.useState)("" !== t.custom_cursor ? t.custom_cursor : ""),
          [S, M] = (0, r.useState)(!1),
          [E, T] = (0, r.useState)(e.config.shuffle_audios ?? !1),
          [F, I] = (0, r.useState)(e.config.audio_player ?? !1),
          [R, P] = (0, r.useState)(""),
          [U, L] = (0, r.useState)(t.audio),
          [$, G] = (0, r.useState)(""),
          [B, D] = (0, r.useState)({
            id: "",
            currentTitle: ""
          }),
          [W, O] = (0, r.useState)(),
          q = (0, r.useRef)(null),
          H = e.premium ? 4 : 2,
          Y = "string" == typeof U && "" !== U,
          J = (0, r.useMemo)(() => Y ? 1 : Array.isArray(U) ? U.length : 0, [U, Y]),
          X = "audioManager" === R ? a("dashboard.customize.audio.modal.manager") : "addAudio" === R ? a("dashboard.customize.audio.modal.add") : "editAudioDetails" === R ? a("dashboard.customize.audio.modal.edit") : "",
          [Z, K] = (0, r.useState)(""),
          [V, Q] = (0, r.useState)(null),
          [ee, ea] = (0, r.useState)(""),
          [et, es] = (0, r.useState)(null),
          [er, en] = (0, r.useState)(!1),
          [ei, eo] = (0, r.useState)(!1),
          [el, ec] = (0, r.useState)(null),
          [ed, eu] = (0, r.useState)(!1),
          [em, eh] = (0, r.useState)(1),
          [ep, ef] = (0, r.useState)(0),
          [eg, eb] = (0, r.useState)({
            x: 0,
            y: 0
          }),
          [ex, ev] = (0, r.useState)(!1),
          e_ = (0, r.useRef)(null),
          ej = (0, r.useRef)({}),
          ey = (0, r.useRef)({
            mode: "none",
            panPointerId: -1,
            startX: 0,
            startY: 0,
            startOffset: {
              x: 0,
              y: 0
            },
            pinchDistance: 0,
            pinchAngle: 0,
            pinchCenter: {
              x: 0,
              y: 0
            },
            pinchStartZoom: 1,
            pinchStartRotation: 0,
            pinchStartOffset: {
              x: 0,
              y: 0
            }
          });

        function eN(e) {
          return "." + e.substring(e.lastIndexOf(".") + 1)
        }
        let ek = (e, a, t) => Math.min(t, Math.max(a, e)),
          ew = e => {
            let a = e;
            for (; a > 180;) a -= 360;
            for (; a < -180;) a += 360;
            return a
          },
          ez = (e, a) => Math.hypot(e.x - a.x, e.y - a.y),
          eC = (e, a) => 180 * Math.atan2(a.y - e.y, a.x - e.x) / Math.PI,
          eA = (e, a) => ({
            x: (e.x + a.x) / 2,
            y: (e.y + a.y) / 2
          }),
          eS = (0, r.useCallback)((e, a, t, s) => {
            if (!t) return {
              x: 0,
              y: 0
            };
            let r = Math.max(340 / t.naturalWidth, 340 / t.naturalHeight) * a,
              n = t.naturalWidth * r,
              i = t.naturalHeight * r,
              o = Math.abs(s) * Math.PI / 180,
              l = Math.abs(Math.cos(o)),
              c = Math.abs(Math.sin(o)),
              d = Math.max(0, (n * l + i * c - 340) / 2),
              u = Math.max(0, (n * c + i * l - 340) / 2);
            return {
              x: Math.min(d, Math.max(-d, e.x)),
              y: Math.min(u, Math.max(-u, e.y))
            }
          }, []),
          eM = (0, r.useCallback)(() => {
            eh(1), ef(0), eb({
              x: 0,
              y: 0
            }), ev(!1), ej.current = {}, ey.current.mode = "none"
          }, []),
          eE = (0, r.useCallback)(() => {
            eu(!1), ec(e => (e && URL.revokeObjectURL(e.objectUrl), null)), eM()
          }, [eM]),
          eT = () => {
            let e = Object.values(ej.current);
            e.length < 2 || (ey.current = {
              mode: "pinch",
              panPointerId: -1,
              startX: 0,
              startY: 0,
              startOffset: eg,
              pinchDistance: ez(e[0], e[1]),
              pinchAngle: eC(e[0], e[1]),
              pinchCenter: eA(e[0], e[1]),
              pinchStartZoom: em,
              pinchStartRotation: ep,
              pinchStartOffset: eg
            })
          },
          eF = e => {
            e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId), delete ej.current[e.pointerId];
            let a = Object.values(ej.current);
            if (a.length >= 2) return void eT();
            if (1 === a.length) {
              ey.current = {
                mode: "pan",
                panPointerId: Number(Object.keys(ej.current)[0]),
                startX: a[0].x,
                startY: a[0].y,
                startOffset: eg,
                pinchDistance: 0,
                pinchAngle: 0,
                pinchCenter: {
                  x: 0,
                  y: 0
                },
                pinchStartZoom: em,
                pinchStartRotation: ep,
                pinchStartOffset: eg
              };
              return
            }
            ey.current.mode = "none", ey.current.panPointerId = -1
          };
        (0, r.useEffect)(() => {
          el && eb(e => eS(e, em, el, ep))
        }, [el, em, ep, eS]), (0, r.useEffect)(() => () => {
          el && URL.revokeObjectURL(el.objectUrl)
        }, [el]);
        let eI = (0, r.useMemo)(() => {
            if (!el) return null;
            let e = Math.max(340 / el.naturalWidth, 340 / el.naturalHeight) * em;
            return {
              widthRatio: el.naturalWidth * e / 340,
              heightRatio: el.naturalHeight * e / 340
            }
          }, [el, em]),
          eR = (0, r.useMemo)(() => .001 > Math.abs(em - 1), [em]),
          eP = (0, r.useMemo)(() => .1 > Math.abs(ep), [ep]),
          eU = async (e, a) => {
            await (0, u.qc)(e, a, T)
          }, eL = async (e, t) => {
            let s = e.target.files?.[0];
            if (!s) {
              e.target.value = "";
              return
            }
            o({
              isLoading: !0,
              assetType: t
            }), e.target.disabled = !0;
            try {
              let r = await (0, u.iN)(t, s, a);
              r ? ("background" === t && k(r), "avatar" === t && z(r), "cursor" === t && A(r)) : e.target.value = ""
            } finally {
              e.target.disabled = !1, o(l)
            }
          }, e$ = (0, r.useMemo)(() => ({
            url: m,
            avatar: w,
            custom_cursor: C
          }), [m, w, C]);
        return (0, s.jsxs)(s.Fragment, {
          children: [(0, s.jsx)(_.A, {
            opened: S,
            onClose: () => M(!1),
            title: X,
            size: "550px",
            centered: !0,
            children: "audioManager" === R ? (0, s.jsxs)("div", {
              className: i().audioManager,
              children: [(Y || Array.isArray(U) && 0 !== U.length) && (0, s.jsx)("h3", {
                className: i().audioManagerDescription,
                children: a("dashboard.customize.audio.manager.description")
              }), ("string" == typeof U && "" !== U || Array.isArray(U) && 0 !== U.length) && !e.premium && (0, s.jsx)("div", {
                className: i().premiumAd,
                style: {
                  width: "100%",
                  padding: "10px",
                  boxSizing: "border-box"
                },
                children: (0, s.jsx)("span", {
                  style: {
                    fontSize: "17px"
                  },
                  children: a("dashboard.customize.audio.manager.premium_cta", {
                    premium: (0, s.jsx)("span", {
                      style: {
                        fontSize: "17px"
                      },
                      children: (0, s.jsxs)(v.A, {
                        href: "/pricing",
                        target: "_blank",
                        children: [d.A.premium, " ", a("dashboard.customize.premium_label")]
                      })
                    })
                  })
                })
              }), (0, s.jsxs)("div", {
                className: i().audiosWrapper,
                children: [!Y && Array.isArray(U) && 0 === U.length || !Y && !Array.isArray(U) || "string" == typeof U && "" === U ? (0, s.jsx)("h1", {
                  className: i().noAudios,
                  children: a("dashboard.customize.audio.manager.empty")
                }) : (0, s.jsx)("h1", {
                  className: i().audioAmount,
                  children: a("dashboard.customize.audio.manager.count", {
                    current: J,
                    total: H
                  })
                }), (0, s.jsx)("div", {
                  className: i().audios,
                  children: !Y && Array.isArray(U) && 0 === U.length || "string" == typeof U && "" === U ? null : Y ? (0, s.jsxs)("div", {
                    className: i().audioContainer,
                    children: [(0, s.jsxs)("div", {
                      className: i().audioContainerWrapper,
                      children: [d.A.audio, (0, s.jsxs)("div", {
                        className: i().audioDescription,
                        children: [(0, s.jsx)("h1", {
                          children: a("dashboard.customize.audio.single_title")
                        }), (0, s.jsx)(b, {
                          url: U
                        })]
                      })]
                    }), (0, s.jsxs)("div", {
                      className: i().buttonDiv,
                      children: [(0, s.jsx)("span", {
                        className: i().activeAudio,
                        children: a("dashboard.customize.audio.badges.active")
                      }), (0, s.jsx)("span", {
                        className: i().deleteButton,
                        onClick: () => eU("", L),
                        children: d.A.deleteButton
                      })]
                    })]
                  }) : Array.isArray(U) && U.map((e, t) => (0, s.jsx)(r.Fragment, {
                    children: (0, s.jsx)(x.A, {
                      content: a("dashboard.customize.audio.tooltip"),
                      hideTooltip: !!e.selected,
                      children: (0, s.jsxs)("div", {
                        className: i().audioContainer,
                        onClick: a => (async (e, a, t, s) => {
                          let r = e.target;
                          E || s || ["svg", "path", "span"].includes(r.nodeName.toLowerCase()) && "" === r.id || await (0, u.h3)(a, t)
                        })(a, e.id, L, !!e.selected),
                        children: [(0, s.jsxs)("div", {
                          className: i().audioContainerWrapper,
                          children: [e.cover && "" !== e.cover ? (0, s.jsx)("img", {
                            className: i().audioCover,
                            src: e.cover,
                            alt: "Cover"
                          }) : d.A.audio, (0, s.jsxs)("div", {
                            className: i().audioDescription,
                            children: [(0, s.jsx)("h1", {
                              children: e.title
                            }), (0, s.jsx)(b, {
                              url: e.url
                            })]
                          })]
                        }), (0, s.jsxs)("div", {
                          className: i().buttonDiv,
                          children: [e.selected && !E && (0, s.jsx)("span", {
                            className: i().activeAudio,
                            children: a("dashboard.customize.audio.badges.active")
                          }), (0, s.jsx)("span", {
                            className: i().editButton,
                            onClick: () => {
                              P("editAudioDetails"), D({
                                id: e.id,
                                currentTitle: e.title
                              }), K(e.cover ?? "")
                            },
                            children: d.A.editButton
                          }), (0, s.jsx)("span", {
                            className: i().deleteButton,
                            onClick: () => eU(e.id, L),
                            children: d.A.deleteButton
                          })]
                        })]
                      })
                    })
                  }, t))
                })]
              }), (0, s.jsxs)("div", {
                className: i().audioManagerBottomWrapper,
                children: [("string" == typeof U && "" !== U || Array.isArray(U) && 0 !== U.length) && (0, s.jsxs)("div", {
                  className: i().audioManagerSettings,
                  children: [(0, s.jsxs)("div", {
                    className: i().shuffleSongs,
                    children: [(0, s.jsxs)("div", {
                      className: i().shuffleSongsDescription,
                      children: [(0, s.jsx)("h1", {
                        children: a("dashboard.customize.audio.manager.shuffle.title")
                      }), (0, s.jsx)("h3", {
                        children: a("dashboard.customize.audio.manager.shuffle.description")
                      })]
                    }), (0, s.jsx)(j.A, {
                      checked: E,
                      onChange: async e => {
                        let a = e.currentTarget.checked;
                        await (0, u.F_)(a, T)
                      }
                    })]
                  }), (0, s.jsxs)("div", {
                    className: i().audioPlayer,
                    children: [(0, s.jsxs)("div", {
                      className: i().audioPlayerDescription,
                      children: [(0, s.jsx)("h1", {
                        children: a("dashboard.customize.audio.manager.player.title")
                      }), (0, s.jsx)("h3", {
                        children: a("dashboard.customize.audio.manager.player.description")
                      })]
                    }), (0, s.jsx)(j.A, {
                      checked: F,
                      onChange: async e => {
                        let a = e.currentTarget.checked;
                        await (0, u.I9)(a, I)
                      }
                    })]
                  })]
                }), (0, s.jsxs)("span", {
                  onClick: () => {
                    P("addAudio")
                  },
                  className: i().addAudioButton,
                  children: [d.A.audio, " ", a("dashboard.customize.audio.manager.add_button")]
                })]
              })]
            }) : "addAudio" === R ? (0, s.jsxs)("div", {
              className: i().addAudioWrapper,
              children: [(0, s.jsxs)("div", {
                className: i().addAudio,
                children: [(0, s.jsxs)("div", {
                  className: i().audioUploadCardWrapper,
                  children: [(0, s.jsxs)("div", {
                    className: i().uploadCard,
                    style: {
                      height: "110px"
                    },
                    children: [(0, s.jsx)("div", {
                      className: i().uploadCardText,
                      children: W ? (0, s.jsxs)(s.Fragment, {
                        children: [d.A.audio, (0, s.jsxs)("div", {
                          className: i().fileBadge,
                          children: [(0, s.jsx)("span", {
                            children: eN(W.name).toUpperCase()
                          }), (0, s.jsx)("span", {
                            onClick: function() {
                              O(void 0), q.current && (q.current.value = "")
                            },
                            children: d.A.deleteFile
                          })]
                        })]
                      }) : (0, s.jsxs)(s.Fragment, {
                        children: [d.A.audio, (0, s.jsx)("h1", {
                          children: a("dashboard.customize.audio.add.upload_audio")
                        })]
                      })
                    }), (0, s.jsx)("input", {
                      disabled: !!W,
                      className: i().audioInput,
                      type: "file",
                      accept: y.vJ.audio.map(e => e).join(", "),
                      onChange: async e => {
                        let t = e.target.files?.[0];
                        if (!t) return;
                        let s = g.nB.audio,
                          r = eN(t.name).toLowerCase();
                        if (!s.includes(r)) {
                          c.oR.error(a("dashboard.customize.audio.errors.invalid_file")), e.target.value = "";
                          return
                        }
                        O(t)
                      },
                      ref: q
                    })]
                  }), (0, s.jsx)("div", {
                    className: i().uploadCard,
                    style: {
                      height: "110px"
                    },
                    children: (0, s.jsx)("div", {
                      className: i().uploadCardText,
                      children: "" === ee ? (0, s.jsxs)(s.Fragment, {
                        children: [(0, s.jsxs)("div", {
                          className: i().uploadCardText,
                          children: [d.A.image, (0, s.jsx)("h1", {
                            children: a("dashboard.customize.audio.add.upload_cover")
                          })]
                        }), (0, s.jsx)("input", {
                          className: i().audioInput,
                          style: {
                            top: 0,
                            left: 0
                          },
                          type: "file",
                          accept: y.vJ.cover.map(e => e).join(", "),
                          onChange: e => {
                            (async e => {
                              let t, s = e.target.files?.[0];
                              if (!s) return;
                              let r = g.nB.cover,
                                n = eN(s.name).toLowerCase();
                              if (!r.includes(n)) {
                                c.oR.error(a("dashboard.customize.audio.errors.invalid_file")), e.target.value = "";
                                return
                              }
                              es(s), (t = new FileReader).onload = function(e) {
                                ea(e.target.result)
                              }, t.readAsDataURL(s)
                            })(e)
                          }
                        })]
                      }) : (0, s.jsxs)(s.Fragment, {
                        children: [(0, s.jsxs)("div", {
                          className: i().fileBadge,
                          children: [(0, s.jsx)("span", {
                            children: eN(et ? et.name : ee).toUpperCase()
                          }), (0, s.jsx)("span", {
                            onClick: function() {
                              es(null), ea("")
                            },
                            children: d.A.deleteFile
                          })]
                        }), (0, s.jsx)("img", {
                          src: ee,
                          alt: "Cover",
                          className: i().uploadCardImage,
                          style: {
                            top: 0,
                            left: 0
                          }
                        })]
                      })
                    })
                  })]
                }), (0, s.jsx)(f.A, {
                  featureName: a("dashboard.customize.audio.add.title_label"),
                  onChangeFunction: e => {
                    G(e.target.value)
                  },
                  value: $,
                  placeholder: a("dashboard.customize.audio.add.title_placeholder"),
                  icon: d.A.audio,
                  maxLength: 30
                })]
              }), (0, s.jsxs)("span", {
                className: i().addAudioButton,
                style: {
                  width: "fit-content",
                  padding: "7px 15px",
                  backgroundColor: "#151515",
                  height: "42px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8
                },
                onClick: async () => {
                  if (!er) {
                    if (!W) return void c.oR.error(a("dashboard.customize.audio.errors.select_file"));
                    en(!0);
                    try {
                      await (0, u.C9)($, W, et, L) && (P("audioManager"), O(void 0), G(""), ea(""), es(null))
                    } finally {
                      en(!1)
                    }
                  }
                },
                children: [er ? d.A.loading : null, er ? a("dashboard.customize.audio.add.loading") : a("dashboard.customize.audio.add.button")]
              })]
            }) : "editAudioDetails" === R && (0, s.jsxs)("div", {
              className: i().addAudioWrapper,
              children: [(0, s.jsxs)("div", {
                className: i().addAudio,
                children: [(0, s.jsx)("div", {
                  className: i().uploadCard,
                  style: {
                    height: "110px"
                  },
                  children: (0, s.jsx)("div", {
                    className: i().uploadCardText,
                    children: "" === Z ? (0, s.jsxs)(s.Fragment, {
                      children: [(0, s.jsxs)("div", {
                        className: i().uploadCardText,
                        children: [d.A.image, (0, s.jsx)("h1", {
                          children: a("dashboard.customize.audio.add.upload_cover")
                        })]
                      }), (0, s.jsx)("input", {
                        className: i().audioInput,
                        style: {
                          top: 0,
                          left: 0
                        },
                        type: "file",
                        accept: y.vJ.cover.map(e => e).join(", "),
                        onChange: e => {
                          (async e => {
                            let t, s = e.target.files?.[0];
                            if (!s) return;
                            let r = g.nB.cover,
                              n = eN(s.name).toLowerCase();
                            if (!r.includes(n)) {
                              c.oR.error(a("dashboard.customize.audio.errors.invalid_file")), e.target.value = "";
                              return
                            }
                            Q(s), (t = new FileReader).onload = function(e) {
                              K(e.target.result)
                            }, t.readAsDataURL(s)
                          })(e)
                        }
                      })]
                    }) : (0, s.jsxs)(s.Fragment, {
                      children: [(0, s.jsxs)("div", {
                        className: i().fileBadge,
                        children: [(0, s.jsx)("span", {
                          children: eN(V ? V.name : Z).toUpperCase()
                        }), (0, s.jsx)("span", {
                          onClick: function() {
                            K(""), Q(null)
                          },
                          children: d.A.deleteFile
                        })]
                      }), (0, s.jsx)("img", {
                        src: Z,
                        alt: "Cover",
                        className: i().uploadCardImage,
                        style: {
                          top: 0,
                          left: 0
                        }
                      })]
                    })
                  })
                }), (0, s.jsx)(f.A, {
                  featureName: a("dashboard.customize.audio.edit.title_label"),
                  onChangeFunction: e => {
                    D({
                      id: B.id,
                      currentTitle: e.target.value
                    })
                  },
                  value: B.currentTitle,
                  placeholder: a("dashboard.customize.audio.add.title_placeholder"),
                  icon: d.A.audio,
                  maxLength: 30
                })]
              }), (0, s.jsxs)("span", {
                className: i().addAudioButton,
                style: {
                  width: "fit-content",
                  padding: "7px 15px",
                  backgroundColor: "#151515",
                  height: "42px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8
                },
                onClick: async () => {
                  if (!ei) {
                    eo(!0);
                    try {
                      await (0, u.l4)(B.id, B.currentTitle, V ?? Z, L) && (P("audioManager"), D({
                        id: "",
                        currentTitle: ""
                      }), K(""), Q(null))
                    } finally {
                      eo(!1)
                    }
                  }
                },
                children: [ei ? d.A.loading : null, ei ? a("dashboard.customize.audio.edit.loading") : a("dashboard.customize.audio.edit.button")]
              })]
            })
          }), (0, s.jsx)(_.A, {
            opened: ed,
            onClose: eE,
            title: a("dashboard.customize.assets.avatar_editor.title"),
            size: "min(680px, 96vw)",
            centered: !0,
            bodyClassName: i().avatarCropperModalBody,
            children: (0, s.jsxs)("div", {
              className: i().avatarCropperModal,
              children: [(0, s.jsxs)("div", {
                ref: e_,
                className: i().avatarCropperStage,
                "data-vaul-no-drag": !0,
                onPointerDown: e => {
                  el && ((e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId), ej.current[e.pointerId] = {
                    x: e.clientX,
                    y: e.clientY
                  }, Object.values(ej.current).length >= 2) ? eT() : ey.current = {
                    mode: "pan",
                    panPointerId: e.pointerId,
                    startX: e.clientX,
                    startY: e.clientY,
                    startOffset: eg,
                    pinchDistance: 0,
                    pinchAngle: 0,
                    pinchCenter: {
                      x: 0,
                      y: 0
                    },
                    pinchStartZoom: em,
                    pinchStartRotation: ep,
                    pinchStartOffset: eg
                  })
                },
                onPointerMove: e => {
                  if (!el || !(e.pointerId in ej.current)) return;
                  ej.current[e.pointerId] = {
                    x: e.clientX,
                    y: e.clientY
                  };
                  let a = Object.values(ej.current),
                    t = ey.current;
                  if (a.length >= 2) {
                    "pinch" !== t.mode && eT();
                    let s = ey.current,
                      r = ez(a[0], a[1]),
                      n = eC(a[0], a[1]),
                      i = eA(a[0], a[1]),
                      o = s.pinchDistance > 0 ? r / s.pinchDistance : 1,
                      l = ek(s.pinchStartZoom * o, 1, 4),
                      c = ew(s.pinchStartRotation + ew(n - s.pinchAngle)),
                      d = 340 / (e.currentTarget.clientWidth > 0 ? e.currentTarget.clientWidth : 340),
                      u = eS({
                        x: s.pinchStartOffset.x + (i.x - s.pinchCenter.x) * d,
                        y: s.pinchStartOffset.y + (i.y - s.pinchCenter.y) * d
                      }, l, el, c);
                    eh(l), ef(c), eb(u);
                    return
                  }
                  "pan" !== t.mode || t.panPointerId !== e.pointerId || eb(eS({
                    x: t.startOffset.x + (e.clientX - t.startX) * (340 / (e.currentTarget.clientWidth > 0 ? e.currentTarget.clientWidth : 340)),
                    y: t.startOffset.y + (e.clientY - t.startY) * (340 / (e.currentTarget.clientWidth > 0 ? e.currentTarget.clientWidth : 340))
                  }, em, el, ep))
                },
                onPointerUp: eF,
                onPointerCancel: eF,
                onLostPointerCapture: eF,
                onWheel: e => {
                  if (!el) return;
                  if (e.preventDefault(), e.shiftKey) {
                    let a = ew(ep + (e.deltaY < 0 ? 2 : -2));
                    ef(a), eb(e => eS(e, em, el, a));
                    return
                  }
                  let a = ek(em + (e.deltaY < 0 ? .09 : -.09), 1, 4);
                  eh(a), eb(e => eS(e, a, el, ep))
                },
                children: [el && eI && (0, s.jsx)("img", {
                  src: el.objectUrl,
                  alt: a("dashboard.customize.assets.avatar_editor.alt_preview"),
                  className: i().avatarCropperImage,
                  style: {
                    width: `${100*eI.widthRatio}%`,
                    height: `${100*eI.heightRatio}%`,
                    left: `calc(50% + ${eg.x/340*100}%)`,
                    top: `calc(50% + ${eg.y/340*100}%)`,
                    transform: `translate(-50%, -50%) rotate(${ep}deg)`
                  },
                  draggable: !1
                }), (0, s.jsx)("div", {
                  className: i().avatarCropperGrid
                }), (0, s.jsx)("div", {
                  className: i().avatarCropperMask
                })]
              }), (0, s.jsxs)("p", {
                className: i().avatarCropperHint,
                children: [(0, s.jsx)("span", {
                  className: i().avatarCropperHintDesktop,
                  children: a("dashboard.customize.assets.avatar_editor.hints.desktop")
                }), (0, s.jsx)("span", {
                  className: i().avatarCropperHintMobile,
                  children: a("dashboard.customize.assets.avatar_editor.hints.mobile")
                })]
              }), (0, s.jsxs)("div", {
                className: i().avatarCropperBottom,
                children: [(0, s.jsxs)("div", {
                  className: i().avatarCropperSliderGroup,
                  children: [(0, s.jsxs)("div", {
                    className: i().avatarCropperSliderLabel,
                    children: [(0, s.jsx)("span", {
                      children: a("dashboard.customize.assets.avatar_editor.controls.zoom")
                    }), (0, s.jsxs)("div", {
                      className: i().avatarCropperSliderMeta,
                      children: [(0, s.jsx)("button", {
                        type: "button",
                        className: i().avatarCropperInlineReset,
                        onClick: () => {
                          eh(1), eb(e => eS(e, 1, el, ep))
                        },
                        disabled: eR,
                        children: a("dashboard.customize.assets.avatar_editor.controls.reset")
                      }), (0, s.jsxs)("strong", {
                        children: [em.toFixed(2), "x"]
                      })]
                    })]
                  }), (0, s.jsx)("div", {
                    className: i().avatarCropperZoomSlider,
                    children: (0, s.jsx)(N.A, {
                      min: 1,
                      max: 4,
                      step: .01,
                      value: em,
                      onChange: e => {
                        let a = Number(e.currentTarget.value);
                        eh(a), eb(e => eS(e, a, el, ep))
                      }
                    })
                  })]
                }), (0, s.jsxs)("div", {
                  className: i().avatarCropperSliderGroup,
                  children: [(0, s.jsxs)("div", {
                    className: i().avatarCropperSliderLabel,
                    children: [(0, s.jsx)("span", {
                      children: a("dashboard.customize.assets.avatar_editor.controls.rotation")
                    }), (0, s.jsxs)("div", {
                      className: i().avatarCropperSliderMeta,
                      children: [(0, s.jsx)("button", {
                        type: "button",
                        className: i().avatarCropperInlineReset,
                        onClick: () => {
                          ef(0), eb(e => eS(e, em, el, 0))
                        },
                        disabled: eP,
                        children: a("dashboard.customize.assets.avatar_editor.controls.reset")
                      }), (0, s.jsxs)("strong", {
                        children: [Math.round(ep), " ", a("dashboard.customize.assets.avatar_editor.controls.rotation_unit")]
                      })]
                    })]
                  }), (0, s.jsx)("div", {
                    className: i().avatarCropperRotationSlider,
                    children: (0, s.jsx)(N.A, {
                      min: -180,
                      max: 180,
                      step: 1,
                      value: ep,
                      onChange: e => {
                        let a = ew(Number(e.currentTarget.value));
                        ef(a), eb(e => eS(e, em, el, a))
                      }
                    })
                  })]
                }), (0, s.jsxs)("div", {
                  className: i().avatarCropperActions,
                  children: [(0, s.jsx)("button", {
                    type: "button",
                    className: i().avatarCropperSecondaryButton,
                    onClick: eE,
                    children: a("dashboard.customize.assets.avatar_editor.actions.cancel")
                  }), (0, s.jsxs)("button", {
                    type: "button",
                    className: i().avatarCropperPrimaryButton,
                    onClick: async () => {
                      if (el && !ex) {
                        ev(!0), o({
                          isLoading: !0,
                          assetType: "avatar"
                        });
                        try {
                          let e, t = await (e = el.objectUrl, new Promise((a, t) => {
                              let s = new Image;
                              s.onload = () => a(s), s.onerror = () => t(Error()), s.src = e
                            })),
                            s = document.createElement("canvas"),
                            r = s.getContext("2d");
                          if (!r) return void c.oR.error(a("dashboard.customize.assets.avatar_editor.errors.edit"));
                          let n = Math.max(340 / el.naturalWidth, 340 / el.naturalHeight),
                            i = Math.floor(340 / (n * em)),
                            o = Math.min(512, Math.max(128, i)),
                            l = n * em,
                            d = o / 340,
                            m = el.naturalWidth * l * d,
                            h = el.naturalHeight * l * d,
                            p = ep * Math.PI / 180;
                          s.width = o, s.height = o, r.imageSmoothingEnabled = !0, r.imageSmoothingQuality = "high", r.clearRect(0, 0, o, o), r.save(), r.translate(o / 2 + eg.x * d, o / 2 + eg.y * d), r.rotate(p), r.drawImage(t, -m / 2, -h / 2, m, h), r.restore();
                          let f = await new Promise(e => {
                            s.toBlob(e, "image/png", .95)
                          });
                          if (!f) return void c.oR.error(a("dashboard.customize.assets.avatar_editor.errors.process"));
                          let g = el.fileName.replace(/\.[^/.]+$/, ""),
                            b = new File([f], `${g}-avatar.png`, {
                              type: "image/png"
                            }),
                            x = await (0, u.iN)("avatar", b, a);
                          x && (z(x), eE())
                        } catch {
                          c.oR.error(a("dashboard.customize.assets.avatar_editor.errors.process"))
                        } finally {
                          o(l), ev(!1)
                        }
                      }
                    },
                    children: [ex ? d.A.loading : null, ex ? a("dashboard.customize.assets.avatar_editor.actions.saving") : a("dashboard.customize.assets.avatar_editor.actions.apply")]
                  })]
                })]
              })]
            })
          }), (0, s.jsx)(p, {
            label: a("dashboard.customize.assets.background"),
            value: e$.url,
            accept: y.vJ.background.map(e => e).join(", "),
            isLoading: n.isLoading && "background" === n.assetType,
            onFileChange: e => eL(e, "background"),
            fileType: "background",
            setAsset: k
          }), (0, s.jsxs)("div", {
            className: i().uploadCardWrapper,
            children: [(0, s.jsx)("span", {
              children: a("dashboard.customize.assets.audio")
            }), (0, s.jsx)("div", {
              className: i().uploadCard,
              onClick: () => {
                P("audioManager"), M(!0)
              },
              children: (0, s.jsxs)("div", {
                className: i().uploadCardText,
                children: [d.A.audioManager, (0, s.jsx)("h1", {
                  children: a("dashboard.customize.assets.audio_open_manager")
                })]
              })
            })]
          }), (0, s.jsx)(p, {
            label: a("dashboard.customize.assets.avatar"),
            value: e$.avatar,
            accept: y.vJ.avatar.map(e => e).join(", "),
            isLoading: n.isLoading && "avatar" === n.assetType,
            onFileChange: async e => {
              let t = e.target.files?.[0];
              e.target.value = "", !t || (".gif" === eN(t.name).toLowerCase() ? await (async e => {
                o({
                  isLoading: !0,
                  assetType: "avatar"
                });
                try {
                  let t = await (0, u.iN)("avatar", e, a);
                  t && z(t)
                } finally {
                  o(l)
                }
              })(t) : (0, u.vH)(t, "avatar") && await (async e => {
                let t = URL.createObjectURL(e);
                try {
                  let a = await new Promise((e, a) => {
                    let s = new Image;
                    s.onload = () => e({
                      width: s.naturalWidth,
                      height: s.naturalHeight
                    }), s.onerror = () => a(Error()), s.src = t
                  });
                  if (!a.width || !a.height) throw Error("Invalid image.");
                  ec({
                    objectUrl: t,
                    fileName: e.name,
                    naturalWidth: a.width,
                    naturalHeight: a.height
                  }), eM(), eu(!0)
                } catch {
                  URL.revokeObjectURL(t), c.oR.error(a("dashboard.customize.assets.avatar_editor.errors.open"))
                }
              })(t))
            },
            fileType: "avatar",
            setAsset: z
          }), (0, s.jsx)(p, {
            label: a("dashboard.customize.assets.cursor"),
            value: e$.custom_cursor,
            accept: y.vJ.cursor.map(e => e).join(", "),
            isLoading: n.isLoading && "cursor" === n.assetType,
            onFileChange: e => eL(e, "cursor"),
            fileType: "cursor",
            setAsset: A
          })]
        })
      };
      var w = t(32240),
        z = t(37206),
        C = t(54658),
        A = t(47650),
        S = t(79153),
        M = t.n(S),
        E = t(54535),
        T = t.n(E);
      let F = (0, z.default)(() => Promise.resolve().then(t.bind(t, 29703)), {
          loadableGenerated: {
            webpack: () => [29703]
          },
          ssr: !1
        }),
        I = (0, z.default)(() => Promise.resolve().then(t.bind(t, 73751)), {
          loadableGenerated: {
            webpack: () => [73751]
          },
          ssr: !1
        }),
        R = (0, z.default)(() => Promise.resolve().then(t.bind(t, 7179)), {
          loadableGenerated: {
            webpack: () => [7179]
          },
          ssr: !1
        }),
        P = (0, z.default)(() => Promise.resolve().then(t.bind(t, 74019)), {
          loadableGenerated: {
            webpack: () => [74019]
          },
          ssr: !1
        }),
        U = null;

      function L() {
        if (U) return U;
        let e = e => {
            try {
              let a = document.createElement("canvas").getContext(e, {
                failIfMajorPerformanceCaveat: !0
              });
              return a?.getExtension("WEBGL_lose_context")?.loseContext(), !!a
            } catch {
              return !1
            }
          },
          a = e("webgl2"),
          t = a || e("webgl");
        return U = {
          aurora: a,
          plasma: a,
          dither: t,
          side_rays: a
        }
      }

      function $({
        color: e,
        count: a = 26,
        maxRadius: t = 1.4
      }) {
        let n = (0, r.useRef)(null);
        return (0, r.useEffect)(() => {
          let s = n.current,
            r = s?.getContext("2d");
          if (!s || !r) return;
          let i = 0,
            o = 0,
            l = 0,
            c = Array.from({
              length: a
            }, () => ({
              x: Math.random(),
              y: Math.random(),
              r: .8 + Math.random() * t,
              v: .004 + .006 * Math.random(),
              p: Math.random() * Math.PI * 2
            })),
            d = () => {
              let e = Math.min(window.devicePixelRatio || 1, 2);
              o = s.clientWidth, l = s.clientHeight, s.width = o * e, s.height = l * e, r.setTransform(e, 0, 0, e, 0, 0)
            };
          d();
          let u = new ResizeObserver(d);
          u.observe(s);
          let m = a => {
            for (let t of (r.clearRect(0, 0, o, l), r.fillStyle = e, c)) t.y += t.v, t.y > 1.05 && (t.y = -.05, t.x = Math.random()), r.globalAlpha = .45 + .45 * Math.sin(a / 400 + t.p), r.beginPath(), r.arc(t.x * o + 4 * Math.sin(a / 1500 + t.p), t.y * l, t.r, 0, 2 * Math.PI), r.fill();
            i = requestAnimationFrame(m)
          };
          return i = requestAnimationFrame(m), () => {
            cancelAnimationFrame(i), u.disconnect()
          }
        }, [e, a, t]), (0, s.jsx)("canvas", {
          ref: n,
          style: {
            width: "100%",
            height: "100%",
            display: "block"
          }
        })
      }
      let G = new Map,
        B = {
          get(e) {
            let a = G.get(e);
            return void 0 !== a && (G.delete(e), G.set(e, a)), a
          },
          has: e => G.has(e),
          set(e, a) {
            for (G.delete(e), G.set(e, a); G.size > 12;) G.delete(G.keys().next().value)
          }
        },
        D = /\.(mp4|mov|avi|m4v|webm|mkv)(\?.*)?$/i;

      function W({
        cacheKey: e,
        skeleton: a,
        children: t,
        onSettled: n
      }) {
        let [i, o] = (0, r.useState)(() => B.get(e) ?? null), [l, c] = (0, r.useState)(!1), d = (0, r.useRef)(null), u = (0, r.useRef)(n);
        return (u.current = n, (0, r.useEffect)(() => {
          var a;
          let t, s, r, n, l, m, h;
          if (i) return;
          let p = setTimeout(() => {
              c(!0), u.current?.(!1)
            }, 4e3),
            f = (a = e => {
              clearTimeout(p), o(e), u.current?.(!0)
            }, s = !1, r = 0, n = 0, l = 0, m = r => {
              if (!s) {
                try {
                  let t = function(e) {
                    let a = Math.max(e.width, e.height);
                    if (a <= 1920) return e.toDataURL("image/webp", .88);
                    let t = 1920 / a,
                      s = document.createElement("canvas");
                    s.width = Math.max(1, Math.round(e.width * t)), s.height = Math.max(1, Math.round(e.height * t)), s.getContext("2d")?.drawImage(e, 0, 0, s.width, s.height);
                    let r = s.toDataURL("image/webp", .88);
                    return s.width = s.height = 0, r
                  }(r);
                  if (t.length > 2e3) return void(B.set(e, t), !s && a(t))
                } catch {
                  return
                }++n < 25 && (t = setTimeout(() => m(r), 40))
              }
            }, (h = () => {
              if (s) return;
              let n = B.get(e);
              if (n) return a(n);
              let i = d.current?.querySelector("canvas");
              if (!i) {
                ++l < 300 && (t = setTimeout(h, 16));
                return
              }
              r = requestAnimationFrame(() => {
                r = requestAnimationFrame(() => {
                  t = setTimeout(() => m(i), e.includes(":dither:") ? 300 : 10)
                })
              })
            })(), () => {
              s = !0, clearTimeout(t), cancelAnimationFrame(r)
            });
          return () => {
            clearTimeout(p), f()
          }
        }, [i, e]), i) ? (0, s.jsx)("img", {
          src: i,
          alt: "",
          draggable: !1,
          style: {
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            pointerEvents: "none"
          }
        }) : (0, s.jsxs)(s.Fragment, {
          children: [a && !l && (0, s.jsx)(C.A, {}), (0, s.jsx)("div", {
            ref: d,
            style: {
              position: "absolute",
              inset: 0,
              opacity: +!!l
            },
            children: t
          })]
        })
      }
      let O = ["dither", "aurora", "plasma"],
        q = new Map;

      function H(e) {
        let a = q.get(e);
        return a || (a = new Promise(a => {
          let t = document.createElement("video"),
            s = !1,
            r = r => {
              s || (s = !0, clearTimeout(n), t.onloadeddata = t.onseeked = t.onerror = null, t.removeAttribute("src"), t.load(), null === r && q.delete(e), a(r))
            },
            n = setTimeout(() => r(null), 5e3);
          t.crossOrigin = "anonymous", t.muted = !0, t.preload = "auto", t.onloadeddata = () => {
            t.currentTime = Math.min(.1, (t.duration || 1) / 2)
          }, t.onseeked = () => {
            try {
              let e = document.createElement("canvas"),
                a = Math.min(1, 480 / t.videoWidth);
              e.width = Math.round(t.videoWidth * a), e.height = Math.round(t.videoHeight * a), e.getContext("2d")?.drawImage(t, 0, 0, e.width, e.height), r(e.toDataURL("image/jpeg", .8))
            } catch {
              r(null)
            }
          }, t.onerror = () => r(null), t.src = e
        }), q.set(e, a)), a
      }

      function Y({
        url: e,
        play: a,
        active: t = !0
      }) {
        let n = {
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover"
          },
          i = D.test(e),
          o = (0, r.useRef)(null),
          [l, c] = (0, r.useState)(void 0);
        return ((0, r.useEffect)(() => {
          if (!i || a) return;
          let t = !1;
          return H(e).then(e => !t && c(e)), () => {
            t = !0
          }
        }, [i, a, e]), (0, r.useEffect)(() => {
          let e = o.current;
          e && a && (t ? e.play().catch(() => {}) : e.pause())
        }, [t, a]), i) ? a ? (0, s.jsx)("video", {
          ref: o,
          src: e,
          autoPlay: !0,
          loop: !0,
          muted: !0,
          playsInline: !0,
          disablePictureInPicture: !0,
          style: n
        }) : l ? (0, s.jsx)("div", {
          style: {
            ...n,
            backgroundImage: `url("${l}")`,
            backgroundSize: "cover",
            backgroundPosition: "50%"
          }
        }) : void 0 === l ? null : (0, s.jsx)("video", {
          src: `${e}#t=0.1`,
          preload: "metadata",
          muted: !0,
          playsInline: !0,
          disablePictureInPicture: !0,
          style: n
        }) : (0, s.jsx)("div", {
          style: {
            ...n,
            backgroundImage: `url("${e}")`,
            backgroundSize: "cover",
            backgroundPosition: "50%"
          }
        })
      }
      let J = ["dither", "plasma", "aurora"],
        X = ["snowflakes", "rain", "side_rays"];

      function Z(e, a, t, r = !1) {
        switch (e) {
          case "dither":
            let n;
            return t.dither ? (0, s.jsx)(F, {
              waveColor: [((n = parseInt(a.replace("#", ""), 16)) >> 16 & 255) / 255, (n >> 8 & 255) / 255, (255 & n) / 255],
              disableAnimation: !1,
              enableMouseInteraction: !1,
              mouseRadius: .22,
              colorNum: 5,
              waveAmplitude: .3,
              waveFrequency: 2,
              waveSpeed: .06,
              freezeAfterMs: r ? void 0 : 1200
            }) : null;
          case "aurora":
            return t.aurora ? (0, s.jsx)(I, {
              colorStops: [a, a, a],
              blend: .5,
              amplitude: .5,
              speed: .6,
              freezeAfterMs: r ? void 0 : 1200
            }) : null;
          case "plasma":
            return t.plasma ? (0, s.jsx)(R, {
              color: a,
              speed: .5,
              direction: "forward",
              scale: 1.1,
              opacity: .9,
              mouseInteractive: !1,
              freezeAfterMs: r ? void 0 : 1200
            }) : null
        }
        return null
      }

      function K(e, a, t, r) {
        if (O.includes(e)) {
          let n = Z(e, a, t, r);
          if (r) return n;
          let i = `tile:${e}:${a}`;
          return n ? (0, s.jsx)(W, {
            cacheKey: i,
            skeleton: !0,
            children: n
          }, i) : null
        }
        switch (e) {
          case "snowflakes":
            return (0, s.jsx)("div", {
              className: M().snowflakes,
              style: {
                color: a
              },
              children: Array.from({
                length: 12
              }, (e, a) => (0, s.jsx)("div", {
                className: M().snowflake,
                children: (0, s.jsx)("div", {
                  className: M().inner,
                  style: {
                    animationDelay: `-${7*a%12*.8}s`
                  },
                  children: "❅"
                })
              }, a))
            });
          case "rain":
            return (0, s.jsx)($, {
              color: a,
              count: r ? 90 : 26,
              maxRadius: r ? 2.2 : 1.4
            });
          case "blurred":
            return (0, s.jsx)("div", {
              className: M().blurredBackground
            });
          case "night":
            return (0, s.jsx)("div", {
              className: M().nightTime
            });
          case "tv":
            return (0, s.jsx)("div", {
              className: M().oldTV
            });
          case "side_rays": {
            if (!t.side_rays) return null;
            let e = (0, s.jsx)(P, {
              rayColor1: "#ffffff" !== a.toLowerCase() ? a : "#FFC46B",
              rayColor2: "#96c8ff",
              origin: "top-right",
              speed: 2.5,
              intensity: 1.5,
              spread: 2,
              density: 5,
              followMouse: !1,
              blend: .51,
              sharpness: .5,
              tilt: 0,
              falloff: 1.6,
              glow: 1,
              saturation: 1,
              dust: .05,
              mouseInfluence: 0,
              intro: r,
              lightMode: !1,
              opacity: 1,
              freezeAfterMs: r ? void 0 : 1200
            });
            return r ? e : (0, s.jsx)(W, {
              cacheKey: `tile:side_rays:${a}`,
              skeleton: !0,
              children: e
            }, `tile:side_rays:${a}`)
          }
        }
        return null
      }

      function V({
        effect: e,
        color: a,
        support: t,
        bgUrl: r
      }) {
        let n = /^#[0-9a-f]{6}$/i.test(a) ? a : "#ffffff";
        if ("none" === e) return (0, s.jsx)(s.Fragment, {
          children: d.A.none
        });
        let i = (0, s.jsx)("div", {
            className: T().thumbLayer,
            style: {
              backgroundColor: "#000"
            },
            children: r && !J.includes(e) && (0, s.jsx)(Y, {
              url: r,
              play: !1
            })
          }),
          o = K(e, n, t, !1);
        return (0, s.jsxs)(s.Fragment, {
          children: [i, (0, s.jsx)("div", {
            className: T().thumbLayer,
            style: {
              zIndex: 1,
              isolation: "isolate"
            },
            children: o
          })]
        })
      }

      function Q({
        open: e,
        bgUrl: a,
        effect: t,
        color: n,
        bgColor: i,
        support: o
      }) {
        let [l, c] = (0, r.useState)(e);
        if ((0, r.useEffect)(() => {
            if (e) return void c(!0);
            let a = setTimeout(() => c(!1), 200);
            return () => clearTimeout(a)
          }, [e]), !l || "u" < typeof document) return null;
        let d = "none" !== t && !J.includes(t),
          u = /^#[0-9a-f]{6}$/i.test(n) ? n : "#ffffff",
          m = e ? T().stageLayerIn : T().stageLayerOut;
        return (0, A.createPortal)((0, s.jsxs)(s.Fragment, {
          children: [(0, s.jsx)("div", {
            className: m,
            style: {
              position: "fixed",
              inset: 0,
              pointerEvents: "none",
              zIndex: 9999997,
              backgroundColor: "none" === t ? "transparent" : "#000",
              transition: "background-color 200ms ease-out"
            },
            children: (0, s.jsx)("div", {
              style: {
                position: "absolute",
                inset: 0,
                opacity: +!!d,
                transition: "opacity 200ms ease-out"
              },
              children: a && (0, s.jsx)(Y, {
                url: a,
                play: !0,
                active: d && e
              })
            })
          }), (0, s.jsx)("div", {
            className: m,
            style: {
              position: "fixed",
              inset: 0,
              pointerEvents: "none",
              zIndex: X.includes(t) ? 0x989681 : 9999998,
              isolation: "isolate"
            },
            children: K(t, u, o, !0)
          }, t)]
        }), document.body)
      }

      function ee({
        color: e,
        support: a
      }) {
        let t = /^#[0-9a-f]{6}$/i.test(e) ? e : "#ffffff",
          [n, i] = (0, r.useState)(t),
          [, o] = (0, r.useState)(0),
          l = (0, r.useRef)(new Set);
        (0, r.useEffect)(() => {
          if (t === n) return;
          let e = setTimeout(() => i(t), 600);
          return () => clearTimeout(e)
        }, [t, n]);
        let c = O.filter(e => "dither" === e ? a.dither : "aurora" === e ? a.aurora : a.plasma).map(e => ({
          effect: e,
          key: `tile:${e}:${n}`
        })).find(e => !B.has(e.key) && !l.current.has(e.key));
        if (!c || "u" < typeof document) return null;
        let d = Z(c.effect, n, a);
        return d ? (0, A.createPortal)((0, s.jsx)("div", {
          "aria-hidden": "true",
          style: {
            position: "fixed",
            top: 0,
            left: 0,
            width: 0,
            height: 0,
            overflow: "visible",
            opacity: 0,
            pointerEvents: "none",
            zIndex: -1
          },
          children: (0, s.jsx)("div", {
            style: {
              position: "fixed",
              top: 0,
              left: 0,
              width: 180,
              height: 96,
              transform: "translateZ(0)"
            },
            children: (0, s.jsx)(W, {
              cacheKey: c.key,
              skeleton: !1,
              onSettled: e => {
                e || l.current.add(c.key), o(e => e + 1)
              },
              children: d
            })
          }, c.key)
        }), document.body) : null
      }
      let ea = (0, z.default)(() => t.e(5151).then(t.bind(t, 75151)), {
          loadableGenerated: {
            webpack: () => [75151]
          },
          ssr: !1
        }),
        et = ["none", "dither", "plasma", "aurora", "side_rays", "snowflakes", "rain", "blurred", "night", "tv"],
        es = ["dither", "plasma"];

      function er({
        value: e,
        onChange: a,
        effectColor: n,
        userData: o
      }) {
        let l = (0, h.kj)(),
          [c, u] = (0, r.useState)(!1),
          [m, p] = (0, r.useState)(e || "none"),
          f = o.config?.url || "",
          [g, b] = (0, r.useState)({
            aurora: !1,
            plasma: !1,
            dither: !1,
            side_rays: !1
          }),
          [x, v] = (0, r.useState)(!1);
        (0, r.useEffect)(() => (0, C.d)(() => {
          t.e(5151).then(t.bind(t, 75151)), Promise.resolve().then(t.bind(t, 29703)), Promise.resolve().then(t.bind(t, 73751)), Promise.resolve().then(t.bind(t, 7179)), Promise.resolve().then(t.bind(t, 74019)), f && (D.test(f) ? H(f) : new Image().src = f), b(L())
        }), [f]), (0, r.useEffect)(() => {
          c && b(L())
        }, [c]);
        let _ = (0, r.useMemo)(() => et.map(e => ({
            value: e,
            label: l(`dashboard.customize.general.background_effects.${e}`, {
              premium: ""
            }).trim(),
            premium: es.includes(e),
            thumb: (0, s.jsx)(V, {
              effect: e,
              color: n,
              support: g,
              bgUrl: f
            })
          })), [l, n, g, f]),
          j = _.find(a => a.value === (e || "none"))?.label ?? "";
        return (0, s.jsxs)(s.Fragment, {
          children: [x && !c && (0, s.jsx)(ee, {
            color: n,
            support: g
          }), (0, s.jsx)(Q, {
            open: c,
            bgUrl: f,
            effect: m,
            color: n,
            bgColor: o.config.bg_color,
            support: g
          }), (0, s.jsx)(ea, {
            opened: c,
            onClose: () => u(!1),
            onSave: () => {
              a(m), u(!1)
            },
            options: _,
            selected: m,
            onSelect: p,
            isPremium: !!o.premium,
            overlayClassName: "none" !== m ? T().overlayLight : void 0,
            noneDescription: l("dashboard.customize.general.background_effects_modal.none_description"),
            labels: {
              title: l("dashboard.customize.general.background_effects_modal.title"),
              cancel: l("dashboard.customize.general.username_effects.preview.buttons.cancel"),
              save: l("dashboard.customize.general.username_effects.preview.buttons.save"),
              buy: l("dashboard.customize.general.username_effects.preview.buttons.buy"),
              premiumLabel: l("dashboard.customize.general.username_effects.preview.premium_label"),
              freeLabel: l("dashboard.customize.general.username_effects.preview.free_label"),
              describe: e => l("dashboard.customize.general.username_effects.preview.description", {
                type: e
              })
            }
          }), (0, s.jsxs)("div", {
            className: i().usernameEffectsWrapper,
            "data-dashboard-feature-label": l("dashboard.customize.general.background_effects_field"),
            children: [(0, s.jsx)("h1", {
              className: i().usernameEffectsText,
              children: l("dashboard.customize.general.background_effects_field")
            }), (0, s.jsxs)("span", {
              className: i().usernameEffectsButton,
              ...(0, w.A)(() => {
                p(e || "none"), u(!0)
              }),
              onPointerEnter: () => v(!0),
              onPointerLeave: () => v(!1),
              children: [d.A.backgroundEffects, " ", j]
            })]
          })]
        })
      }
      var en = t(41609),
        ei = t.n(en),
        eo = t(61864),
        el = t(57157),
        ec = t(758),
        ed = t(42005),
        eu = t(85737);
      let em = ({
        description: e,
        setDescription: a,
        discordPresence: t,
        setDiscordPresence: n,
        profileWidget: o,
        setProfileWidget: l,
        discordPresenceSettings: u,
        setDiscordPresenceSettings: m,
        backgroundEffects: p,
        backgroundEffectsColor: g,
        setBackgroundEffects: b,
        opacity: x,
        setOpacity: j,
        usernameEffects: y,
        blur: k,
        setBlur: z,
        usernameGlow: C,
        setUsernameGlow: A,
        badgeGlow: S,
        setBadgeGlow: M,
        socialGlow: E,
        setSocialGlow: T,
        userData: F,
        locationMarker: I,
        setLocation: R,
        occupation: P,
        setOccupation: U,
        pronouns: L,
        setPronouns: $
      }) => {
        let G = (0, h.kj)(),
          [B, D] = (0, r.useState)(""),
          W = {
            usernameEffects: G("dashboard.customize.general.username_effects.modal_title")
          },
          [O, q] = (0, r.useState)(!1),
          [H, Y] = (0, r.useState)(""),
          J = "" !== F.config.display_name ? F.config.display_name : F.username;
        F.premium;
        let X = F.config.opacity ?? 1,
          Z = F.config.profile_gradient ? {
            backgroundColor: (0, eo.E2)(F.config.color, X),
            backgroundImage: `linear-gradient(25deg, ${(0,eo.E2)(F.config.gradient_1,X)}, ${(0,eo.E2)(F.config.gradient_2,X)})`,
            color: F.config.text_color
          } : {
            backgroundColor: (0, eo.E2)(F.config.color, X),
            color: F.config.text_color
          },
          K = (0, r.useMemo)(() => [{
            value: .2,
            label: G("dashboard.customize.general.sliders.opacity.marks.twenty")
          }, {
            value: .5,
            label: G("dashboard.customize.general.sliders.opacity.marks.fifty")
          }, {
            value: .8,
            label: G("dashboard.customize.general.sliders.opacity.marks.eighty")
          }], [G]),
          V = (0, r.useMemo)(() => [{
            value: 20,
            label: G("dashboard.customize.general.sliders.blur.marks.twenty")
          }, {
            value: 50,
            label: G("dashboard.customize.general.sliders.blur.marks.fifty")
          }, {
            value: 80,
            label: G("dashboard.customize.general.sliders.blur.marks.eighty")
          }], [G]),
          Q = {
            none: "none",
            rgb: "rainbow",
            rainbow: "rainbow",
            black: "sparkle_black",
            blue: "sparkle_blue",
            green: "sparkle_green",
            pink: "sparkle_pink",
            red: "sparkle_red",
            white: "sparkle_white",
            yellow: "sparkle_yellow",
            sparkle_black: "sparkle_black",
            sparkle_blue: "sparkle_blue",
            sparkle_green: "sparkle_green",
            sparkle_pink: "sparkle_pink",
            prism: "sparkle_prism",
            sparkle_prism: "sparkle_prism",
            sparkle_red: "sparkle_red",
            sparkle_white: "sparkle_white",
            sparkle_yellow: "sparkle_yellow",
            typewriter: "typewriter",
            fuzzy: "fuzzy",
            shuffle: "shuffle",
            decrypted: "decrypted",
            squiggly: "squiggly",
            flicker: "flicker"
          },
          ee = (0, r.useMemo)(() => [{
            urlName: "typewriter",
            image: !1,
            name: G("dashboard.customize.general.username_effects.list.typewriter"),
            premium: !0
          }, {
            urlName: "rainbow",
            image: !1,
            name: G("dashboard.customize.general.username_effects.list.rainbow"),
            premium: !1
          }, {
            urlName: "fuzzy",
            image: !1,
            name: G("dashboard.customize.general.username_effects.list.fuzzy"),
            premium: !1
          }, {
            urlName: "shuffle",
            image: !1,
            name: G("dashboard.customize.general.username_effects.list.shuffle"),
            premium: !1
          }, {
            urlName: "decrypted",
            image: !1,
            name: G("dashboard.customize.general.username_effects.list.decrypted"),
            premium: !0
          }, {
            urlName: "flicker",
            image: !1,
            name: G("dashboard.customize.general.username_effects.list.flicker"),
            premium: !1
          }, {
            urlName: "squiggly",
            image: !1,
            name: G("dashboard.customize.general.username_effects.list.squiggly"),
            premium: !1
          }, {
            urlName: "sparkle_prism",
            image: !0,
            name: G("dashboard.customize.general.username_effects.list.sparkle_prism"),
            premium: !0
          }, {
            urlName: "sparkle_black",
            image: !0,
            name: G("dashboard.customize.general.username_effects.list.sparkle_black"),
            premium: !1
          }, {
            urlName: "sparkle_blue",
            image: !0,
            name: G("dashboard.customize.general.username_effects.list.sparkle_blue"),
            premium: !1
          }, {
            urlName: "sparkle_green",
            image: !0,
            name: G("dashboard.customize.general.username_effects.list.sparkle_green"),
            premium: !1
          }, {
            urlName: "sparkle_pink",
            image: !0,
            name: G("dashboard.customize.general.username_effects.list.sparkle_pink"),
            premium: !1
          }, {
            urlName: "sparkle_red",
            image: !0,
            name: G("dashboard.customize.general.username_effects.list.sparkle_red"),
            premium: !1
          }, {
            urlName: "sparkle_white",
            image: !0,
            name: G("dashboard.customize.general.username_effects.list.sparkle_white"),
            premium: !1
          }, {
            urlName: "sparkle_yellow",
            image: !0,
            name: G("dashboard.customize.general.username_effects.list.sparkle_yellow"),
            premium: !1
          }], [G]),
          ea = (0, r.useMemo)(() => ({
            rainbow: G("dashboard.customize.general.username_effects.samples.rainbow"),
            typewriter: G("dashboard.customize.general.username_effects.samples.typewriter"),
            fuzzy: G("dashboard.customize.general.username_effects.samples.fuzzy"),
            shuffle: G("dashboard.customize.general.username_effects.samples.shuffle"),
            decrypted: G("dashboard.customize.general.username_effects.samples.decrypted"),
            squiggly: G("dashboard.customize.general.username_effects.samples.squiggly"),
            flicker: G("dashboard.customize.general.username_effects.samples.flicker")
          }), [G]);
        (0, r.useEffect)(() => {
          if ("" !== y) {
            let e = Q[y],
              a = ee.find(a => a.urlName === e),
              t = !!a && a.premium;
            Y({
              urlName: e,
              name: a?.name,
              premium: t,
              image: a?.image
            })
          }
        }, [y, ee]);
        let et = (e, a, t, s) => {
            Y({
              urlName: e,
              name: a,
              premium: t,
              image: s
            })
          },
          es = () => {
            !async function(e, a) {
              try {
                let t = await fetch("https://guns.lol/api/dashboard/customize/usernameEffects", {
                    method: "POST",
                    body: JSON.stringify({
                      username_effects: e
                    })
                  }),
                  s = await t.json();
                t.ok ? (c.oR.success("Successfully saved username effects."), a()) : c.oR.error(s.error)
              } catch (e) {
                console.error(e.message)
              }
            }(H.urlName, () => q(!1))
          },
          en = e => {
            "username" === e ? A(!C) : "socials" === e ? T(!E) : "badges" === e && M(!S)
          };
        return (0, s.jsxs)(s.Fragment, {
          children: [(0, s.jsx)(_.A, {
            opened: O,
            onClose: () => q(!1),
            centered: !0,
            size: "auto",
            title: W[B],
            bodyClassName: "usernameEffects" === B ? i().usernameEffectsModalBody : void 0,
            children: "usernameEffects" === B && (0, s.jsxs)(s.Fragment, {
              children: [(0, s.jsxs)("div", {
                className: i().usernameEffectsModalContent,
                children: [(0, s.jsxs)("div", {
                  className: i().usernameEffects,
                  children: [(0, s.jsxs)("div", {
                    className: i().usernameEffectsSelection,
                    children: [(0, s.jsx)("div", {
                      className: `${i().usernameEffect} ${"none"===H.urlName&&i().selectedEffect}`,
                      onClick: () => et("none", G("dashboard.customize.general.username_effects.none"), !1, !1),
                      children: (0, s.jsxs)("div", {
                        className: i().noUsernameEffect,
                        children: [d.A.none, (0, s.jsx)("span", {
                          children: G("dashboard.customize.general.username_effects.none")
                        })]
                      })
                    }), ee.map((e, a) => (0, s.jsxs)("div", {
                      className: `${i().usernameEffect} ${H.urlName===e.urlName&&i().selectedEffect}`,
                      onClick: () => et(e.urlName, e.name, e.premium, e.image),
                      children: [e.premium && (0, s.jsx)("div", {
                        className: i().premiumOnly,
                        children: F.premium ? d.A.premium : d.A.lock
                      }), e.image ? "sparkle_prism" === e.urlName ? (0, s.jsx)("div", {
                        className: i().prismTile
                      }) : (0, s.jsx)("img", {
                        src: `https://assets.guns.lol/${e.urlName}.gif`,
                        alt: "Username effect preview"
                      }) : "rainbow" === e.urlName ? (0, s.jsx)("h1", {
                        className: i().rainbowName,
                        children: ea.rainbow
                      }) : "typewriter" === e.urlName ? (0, s.jsx)(ei(), {
                        options: {
                          strings: ea.typewriter,
                          autoStart: !0,
                          loop: !0,
                          pauseFor: 1e3,
                          stringSplitter: eo.dz
                        }
                      }) : "fuzzy" === e.urlName ? (0, s.jsx)(ec.A, {
                        username: ea.fuzzy,
                        usernameEffect: "fuzzy",
                        textColor: "#fafafa",
                        fontSize: "22px"
                      }) : "shuffle" === e.urlName ? (0, s.jsx)(ec.A, {
                        username: ea.shuffle,
                        usernameEffect: "shuffle",
                        textColor: "#fafafa",
                        fontSize: "22px"
                      }) : "flicker" === e.urlName ? (0, s.jsx)(ec.A, {
                        username: ea.flicker,
                        usernameEffect: "flicker",
                        textColor: "#fafafa",
                        fontSize: "20px"
                      }) : "squiggly" === e.urlName ? (0, s.jsx)(ec.A, {
                        username: ea.squiggly,
                        usernameEffect: "squiggly",
                        textColor: "#fafafa",
                        fontSize: "18px"
                      }) : "decrypted" === e.urlName && (0, s.jsx)(ec.A, {
                        username: ea.decrypted,
                        usernameEffect: "decrypted",
                        textColor: "#fafafa",
                        fontSize: "20px"
                      })]
                    }, a))]
                  }), (0, s.jsx)("div", {
                    className: i().usernameEffectsPreview,
                    children: (0, s.jsxs)("div", {
                      className: i().usernameEffectsPreviewInnerWrapper,
                      children: [(0, s.jsx)("div", {
                        className: i().userBackground,
                        style: Z,
                        children: H.image ? (0, s.jsxs)("h1", {
                          className: i().usernameEffectPreviewTitle,
                          style: {
                            backgroundImage: "" !== H ? `url(https://assets.guns.lol/${"sparkle_prism"===H.urlName?"sparkle_white":H.urlName}.gif)` : ""
                          },
                          children: [J, "sparkle_prism" === H.urlName && (0, s.jsx)("span", {
                            className: i().prismOverlay
                          })]
                        }) : "rainbow" === H.urlName ? (0, s.jsx)("h1", {
                          className: i().rainbowName,
                          children: J
                        }) : "typewriter" === H.urlName ? (0, s.jsxs)(s.Fragment, {
                          children: [(0, s.jsx)("style", {
                            children: `.${i().userBackground} .Typewriter {
                                                        font-size: 22px;
                                                        margin: 21px 0;
                                                    }
                                                    `
                          }), (0, s.jsx)(ei(), {
                            options: {
                              strings: J,
                              autoStart: !0,
                              loop: !0,
                              stringSplitter: eo.dz
                            }
                          })]
                        }) : "fuzzy" === H.urlName ? (0, s.jsx)(ec.A, {
                          username: J,
                          usernameEffect: "fuzzy",
                          textColor: F.config.text_color,
                          fontSize: "23px"
                        }) : "shuffle" === H.urlName ? (0, s.jsx)(ec.A, {
                          username: J,
                          usernameEffect: "shuffle",
                          textColor: F.config.text_color,
                          fontSize: "24px"
                        }) : "flicker" === H.urlName ? (0, s.jsx)(ec.A, {
                          username: J,
                          usernameEffect: "flicker",
                          textColor: F.config.text_color,
                          fontSize: "24px"
                        }) : "squiggly" === H.urlName ? (0, s.jsx)(ec.A, {
                          username: J,
                          usernameEffect: "squiggly",
                          textColor: F.config.text_color,
                          fontSize: "24px"
                        }) : "decrypted" === H.urlName ? (0, s.jsx)(ec.A, {
                          username: J,
                          usernameEffect: "decrypted",
                          textColor: F.config.text_color,
                          fontSize: "24px"
                        }) : (0, s.jsx)("h1", {
                          children: J
                        })
                      }), "none" === H.urlName ? (0, s.jsxs)("div", {
                        className: i().usernameEffectSelected,
                        children: [(0, s.jsx)("h1", {
                          children: G("dashboard.customize.general.username_effects.preview.no_effect_title")
                        }), (0, s.jsx)("span", {
                          children: G("dashboard.customize.general.username_effects.preview.no_effect_description")
                        })]
                      }) : "" !== H && (0, s.jsxs)("div", {
                        className: i().usernameEffectSelected,
                        children: [(0, s.jsx)("h1", {
                          children: H.name
                        }), (0, s.jsx)("span", {
                          children: G("dashboard.customize.general.username_effects.preview.description", {
                            type: H.premium ? (0, s.jsx)("span", {
                              className: i().premiumTextGradient,
                              children: G("dashboard.customize.general.username_effects.preview.premium_label")
                            }) : G("dashboard.customize.general.username_effects.preview.free_label")
                          })
                        })]
                      })]
                    })
                  })]
                }), (0, s.jsxs)("div", {
                  className: i().usernameEffectsButtonsMobile,
                  children: [(0, s.jsx)("span", {
                    className: i().saveButtonUsernameEffects,
                    onClick: () => q(!1),
                    children: G("dashboard.customize.general.username_effects.preview.buttons.cancel")
                  }), H.premium && !F.premium ? (0, s.jsx)(v.A, {
                    href: "/pricing",
                    target: "_blank",
                    children: G("dashboard.customize.general.username_effects.preview.buttons.buy")
                  }) : (0, s.jsx)("span", {
                    className: i().saveButtonUsernameEffects,
                    onClick: es,
                    children: G("dashboard.customize.general.username_effects.preview.buttons.save")
                  })]
                })]
              }), (0, s.jsx)("div", {
                className: i().usernameEffectsModalFooter,
                children: (0, s.jsxs)("div", {
                  className: i().usernameEffectsButtons,
                  children: [(0, s.jsx)("span", {
                    className: i().saveButtonUsernameEffects,
                    onClick: () => q(!1),
                    children: G("dashboard.customize.general.username_effects.preview.buttons.cancel")
                  }), H.premium && !F.premium ? (0, s.jsx)(v.A, {
                    href: "/pricing",
                    target: "_blank",
                    children: G("dashboard.customize.general.username_effects.preview.buttons.buy")
                  }) : (0, s.jsx)("span", {
                    className: i().saveButtonUsernameEffects,
                    onClick: es,
                    children: G("dashboard.customize.general.username_effects.preview.buttons.save")
                  })]
                })
              })]
            })
          }), (0, s.jsxs)("div", {
            className: i().generalComponentContainer,
            children: [(0, s.jsxs)("div", {
              className: i().generalComponentLeft,
              children: [(0, s.jsxs)("div", {
                className: i().featureRow,
                children: [F.config.premium.typewriter_enabled && 0 === F.config.premium.typewriter.length || !F.config.premium.typewriter_enabled ? (0, s.jsx)(f.A, {
                  featureName: G("dashboard.customize.general.description.label"),
                  value: e,
                  onChangeFunction: e => {
                    a(e.target.value)
                  },
                  placeholder: G("dashboard.customize.general.description.placeholder"),
                  icon: d.A.description
                }) : (0, s.jsxs)("div", {
                  className: i().descriptionWrapper,
                  children: [(0, s.jsx)("h1", {
                    className: i().description,
                    children: G("dashboard.customize.general.description.label")
                  }), (0, s.jsx)("div", {
                    className: i().descriptionText,
                    children: (0, s.jsx)("h1", {
                      children: G("dashboard.customize.general.description.typewriter_enabled", {
                        link: (0, s.jsx)("a", {
                          href: "/premium",
                          target: "_blank",
                          children: G("dashboard.customize.premium_label")
                        })
                      })
                    })
                  })]
                }), (0, s.jsx)(ed.A, {
                  enabled: "enabled" === t,
                  widget: o || eu.jW,
                  discordPresenceSettings: {
                    ...eu.iz,
                    ...u
                  },
                  isPremium: !!F.premium,
                  discordConnected: !!F.discord,
                  onApply: e => {
                    n(e.enabled ? "enabled" : "disabled"), l(e.widget), m(e.discordPresenceSettings)
                  }
                })]
              }), (0, s.jsxs)("div", {
                className: i().featureRow,
                children: [(0, s.jsx)(er, {
                  value: p,
                  onChange: b,
                  effectColor: g || F.config.text_color,
                  userData: F
                }), (0, s.jsxs)("div", {
                  className: i().usernameEffectsWrapper,
                  "data-dashboard-feature-label": G("dashboard.customize.general.username_effects.modal_title"),
                  children: [(0, s.jsx)("h1", {
                    className: i().usernameEffectsText,
                    children: G("dashboard.customize.general.username_effects.section_title")
                  }), (0, s.jsxs)("span", {
                    className: i().usernameEffectsButton,
                    ...(0, w.A)(() => {
                      D("usernameEffects"), q(!0)
                    }),
                    children: [d.A.backgroundEffects, " ", G("dashboard.customize.general.username_effects.button_label")]
                  })]
                })]
              }), (0, s.jsx)("div", {
                className: i().featureRow,
                children: (0, s.jsx)(el.A, {
                  featureName: G("dashboard.customize.general.glow.title"),
                  helpDescription: G("dashboard.customize.general.glow.description"),
                  element: (0, s.jsx)("div", {
                    className: i().glowSettings,
                    children: (0, s.jsxs)("div", {
                      className: i().glowSettingsInner,
                      children: [(0, s.jsxs)("div", {
                        className: `${i().glowSetting} ${C&&i().glowSettingEnabled}`,
                        onClick: () => en("username"),
                        children: [d.A.glow, " ", G("dashboard.customize.general.glow.username")]
                      }), (0, s.jsxs)("div", {
                        className: `${i().glowSetting} ${E&&i().glowSettingEnabled}`,
                        onClick: () => en("socials"),
                        children: [d.A.glow, " ", G("dashboard.customize.general.glow.socials")]
                      }), (0, s.jsxs)("div", {
                        className: `${i().glowSetting} ${S&&i().glowSettingEnabled}`,
                        onClick: () => en("badges"),
                        children: [d.A.glow, " ", G("dashboard.customize.general.glow.badges")]
                      })]
                    })
                  })
                })
              })]
            }), (0, s.jsxs)("div", {
              className: i().generalComponentRight,
              children: [(0, s.jsxs)("div", {
                className: `${i().featureRow} ${i().sliderDiv}`,
                children: [(0, s.jsx)(el.A, {
                  featureName: G("dashboard.customize.general.sliders.opacity.title"),
                  helpDescription: G("dashboard.customize.general.sliders.opacity.description"),
                  element: (0, s.jsx)(N.A, {
                    value: x,
                    onChangeFunction: j,
                    step: .01,
                    max: 1,
                    min: 0,
                    label: e => `${Math.floor(100*e)}%`,
                    marks: K
                  })
                }), (0, s.jsx)(el.A, {
                  featureName: G("dashboard.customize.general.sliders.blur.title"),
                  helpDescription: G("dashboard.customize.general.sliders.blur.description"),
                  element: (0, s.jsx)(N.A, {
                    value: k,
                    onChangeFunction: z,
                    step: 1,
                    max: 100,
                    min: 0,
                    label: e => `${e}px`,
                    marks: V
                  })
                })]
              }), (0, s.jsxs)("div", {
                className: i().featureRow,
                children: [(0, s.jsx)(f.A, {
                  featureName: G("dashboard.customize.general.location.label"),
                  value: I,
                  onChangeFunction: e => {
                    R(e.target.value)
                  },
                  placeholder: G("dashboard.customize.general.location.placeholder"),
                  icon: d.A.locationMarker
                }), (0, s.jsx)(f.A, {
                  featureName: G("dashboard.customize.general.pronouns.label"),
                  value: L,
                  onChangeFunction: e => {
                    $(e.target.value)
                  },
                  placeholder: G("dashboard.customize.general.pronouns.placeholder"),
                  icon: d.A.pronouns,
                  maxLength: 20
                })]
              }), (0, s.jsx)("div", {
                className: i().featureRow,
                children: (0, s.jsx)(f.A, {
                  featureName: G("dashboard.customize.general.occupation.label"),
                  value: P,
                  onChangeFunction: e => {
                    U(e.target.value)
                  },
                  placeholder: G("dashboard.customize.general.occupation.placeholder"),
                  icon: d.A.occupation,
                  maxLength: 30
                })
              })]
            })]
          })]
        })
      };
      var eh = t(9992),
        ep = t(30184);
      let ef = new Set(["dither", "plasma", "aurora", "side_rays", "snowflakes", "rain", "blurred", "night", "tv"]),
        eg = ({
          accentColor: e,
          setAccentColor: a,
          textColor: t,
          setTextColor: r,
          backgroundColor: n,
          setBackgroundColor: o,
          gradientPrimary: l,
          setGradientPrimary: c,
          gradientSecondary: d,
          setGradientSecondary: u,
          isGradientEnabled: m,
          setGradientEnabled: p,
          setIconColor: f,
          iconColor: g,
          backgroundEffects: b,
          backgroundEffectsColor: x,
          setBackgroundEffectsColor: v
        }) => {
          let _ = (0, h.kj)(),
            j = ef.has(b);
          return (0, s.jsx)(s.Fragment, {
            children: (0, s.jsxs)("div", {
              className: i().generalComponentContainer,
              children: [(0, s.jsxs)("div", {
                className: i().generalComponentLeft,
                children: [(0, s.jsxs)("div", {
                  className: i().featureRow,
                  children: [(0, s.jsx)(ep.A, {
                    featureName: _("dashboard.customize.color.fields.accent"),
                    onChangeFunction: a,
                    value: e,
                    placeholder: _("dashboard.customize.color.placeholder")
                  }), (0, s.jsx)(ep.A, {
                    featureName: _("dashboard.customize.color.fields.text"),
                    onChangeFunction: r,
                    value: t,
                    placeholder: _("dashboard.customize.color.placeholder")
                  })]
                }), (0, s.jsxs)("div", {
                  className: i().featureRow,
                  children: [(0, s.jsx)(ep.A, {
                    featureName: _("dashboard.customize.color.fields.background"),
                    onChangeFunction: o,
                    value: n,
                    placeholder: _("dashboard.customize.color.placeholder")
                  }), (0, s.jsx)(ep.A, {
                    featureName: _("dashboard.customize.color.fields.icon"),
                    onChangeFunction: f,
                    value: g,
                    placeholder: _("dashboard.customize.color.placeholder")
                  })]
                }), j && (0, s.jsx)("div", {
                  className: i().featureRow,
                  children: (0, s.jsx)(ep.A, {
                    featureName: _("dashboard.customize.color.fields.background_effect"),
                    onChangeFunction: v,
                    value: x,
                    placeholder: _("dashboard.customize.color.placeholder")
                  })
                })]
              }), (0, s.jsxs)("div", {
                className: i().generalComponentRight,
                children: [(0, s.jsx)("span", {
                  className: m ? i().gradientButtonEnabled : i().gradientButtonDisabled,
                  onClick: function() {
                    m ? p(!1) : p(!0)
                  },
                  children: _(m ? "dashboard.customize.color.gradient.disable_button" : "dashboard.customize.color.gradient.enable_button")
                }), m && (0, s.jsxs)("div", {
                  className: i().featureRow,
                  children: [(0, s.jsx)(ep.A, {
                    featureName: _("dashboard.customize.color.gradient.primary"),
                    onChangeFunction: c,
                    value: l,
                    placeholder: _("dashboard.customize.color.placeholder")
                  }), (0, s.jsx)(ep.A, {
                    featureName: _("dashboard.customize.color.gradient.secondary"),
                    onChangeFunction: u,
                    value: d,
                    placeholder: _("dashboard.customize.color.placeholder")
                  })]
                })]
              })]
            })
          })
        };
      var eb = t(81469);
      let ex = ({
        discordAvatar: e,
        setDiscordAvatar: a,
        monochromeIcons: t,
        setMonochromeIcons: r,
        animatedTitle: n,
        setAnimatedTitle: o,
        volumeControl: l,
        setVolumeControl: c,
        swapColors: d,
        setSwapColors: u,
        discordAvatarDecoration: m,
        setDiscordAvatarDecoration: p
      }) => {
        let f = (0, h.kj)();
        return (0, s.jsx)(s.Fragment, {
          children: (0, s.jsx)("div", {
            className: i().generalComponentContainer,
            children: (0, s.jsxs)("div", {
              className: `${i().generalComponentLeft} ${i().otherComponent} ${i().otherComponentWrapper}`,
              children: [(0, s.jsxs)("div", {
                className: `${i().featureRow} ${i().otherComponent}`,
                children: [(0, s.jsx)(el.A, {
                  featureName: f("dashboard.customize.other.monochrome_icons.label"),
                  helpDescription: f("dashboard.customize.other.monochrome_icons.description"),
                  element: (0, s.jsx)(eb.A, {
                    checked: t,
                    onChangeFunction: e => r(e.currentTarget.checked)
                  })
                }), (0, s.jsx)(eb.A, {
                  featureName: f("dashboard.customize.other.animated_title"),
                  checked: n,
                  onChangeFunction: e => o(e.currentTarget.checked)
                }), (0, s.jsx)(el.A, {
                  featureName: f("dashboard.customize.other.swap_box_colors.label"),
                  helpDescription: f("dashboard.customize.other.swap_box_colors.description"),
                  element: (0, s.jsx)(eb.A, {
                    checked: d,
                    onChangeFunction: e => u(e.currentTarget.checked)
                  })
                })]
              }), (0, s.jsxs)("div", {
                className: `${i().featureRow} ${i().otherComponent}`,
                children: [(0, s.jsx)(eb.A, {
                  featureName: f("dashboard.customize.other.volume_control"),
                  checked: l,
                  onChangeFunction: e => c(e.currentTarget.checked)
                }), (0, s.jsx)(eb.A, {
                  featureName: f("dashboard.customize.other.use_discord_avatar"),
                  checked: e,
                  onChangeFunction: e => a(e.currentTarget.checked)
                }), (0, s.jsx)(eb.A, {
                  featureName: f("dashboard.customize.other.discord_avatar_decoration"),
                  checked: m,
                  onChangeFunction: e => p(e.currentTarget.checked)
                })]
              })]
            })
          })
        })
      };
      var ev = t(54834),
        e_ = t(39449),
        ej = t(60884);
      let ey = ({
        data: e
      }) => {
        let a = (0, h.kj)(),
          t = a("common.unsaved_changes.save_button"),
          [n, o] = (0, r.useState)({
            ...e.config
          }),
          [u, m] = (0, r.useState)(n),
          [p, f] = (0, r.useState)(!1),
          [g, b] = (0, r.useState)(t);
        (0, r.useEffect)(() => {
          f(JSON.stringify(u) !== JSON.stringify(n))
        }, [u, n]);
        let x = e => a => {
          m(t => ({
            ...t,
            [e]: a
          }))
        };
        return (0, s.jsxs)(s.Fragment, {
          children: [(0, s.jsx)(c.l$, {
            richColors: !0,
            position: "top-center",
            theme: "dark",
            className: l().toasterStyles,
            icons: {
              success: ev.A.successToast
            },
            visibleToasts: 2
          }), (0, s.jsx)(e_.N, {
            children: p && (0, s.jsx)("div", {
              className: l().unsavedChangesWrapper,
              children: (0, s.jsxs)(ej.P.div, {
                className: l().unsavedChangesBar,
                initial: {
                  opacity: 0,
                  y: 40,
                  scale: .9
                },
                animate: {
                  opacity: 1,
                  y: 0,
                  scale: 1
                },
                exit: {
                  opacity: 0,
                  y: 40,
                  scale: .9
                },
                transition: {
                  type: "spring",
                  stiffness: 300,
                  damping: 20
                },
                children: [(0, s.jsx)("h1", {
                  children: a("common.unsaved_changes.title")
                }), (0, s.jsx)("h1", {
                  className: l().compactText,
                  children: a("common.unsaved_changes.compact")
                }), (0, s.jsxs)("div", {
                  className: l().unsavedChangesButtons,
                  children: [(0, s.jsx)("span", {
                    className: l().resetButton,
                    onClick: () => {
                      m({
                        ...n
                      }), f(!1)
                    },
                    children: a("common.unsaved_changes.reset")
                  }), (0, s.jsx)("span", {
                    className: l().saveButton,
                    onClick: () => (async function(e, a, t, s, r) {
                      try {
                        a(ev.A.loading);
                        let n = /^#[0-9a-fA-F]{6}$/.test(e.background_effects_color ?? ""),
                          i = await fetch("https://guns.lol/api/dashboard/customize", {
                            method: "POST",
                            body: JSON.stringify({
                              color: e.color,
                              text_color: e.text_color,
                              bg_color: e.bg_color,
                              icon_color: e.icon_color,
                              gradient_1: e.gradient_1,
                              gradient_2: e.gradient_2,
                              profile_gradient: e.profile_gradient,
                              description: e.description,
                              presence: e.presence,
                              profile_widget: e.profile_widget ?? {
                                type: "discord_presence",
                                value: "",
                                clock_face_style: "dark",
                                clock_hidden: !1,
                                clock_time_format: "24h"
                              },
                              discord_presence_settings: {
                                show_badges: e.discord_presence_settings?.show_badges ?? !0,
                                show_guild_tag: e.discord_presence_settings?.show_guild_tag ?? !0,
                                show_nameplate: e.discord_presence_settings?.show_nameplate ?? !0,
                                idle_text: e.discord_presence_settings?.idle_text ?? ""
                              },
                              background_effects: e.background_effects,
                              background_effects_color: n ? e.background_effects_color : e.text_color,
                              opacity: e.opacity,
                              blur: e.blur,
                              username_glow: e.username_glow,
                              social_glow: e.social_glow ?? !0,
                              badge_glow: e.badge_glow,
                              use_discord_avatar: e.use_discord_avatar,
                              monochrome: e.monochrome,
                              animated_title: e.animated_title,
                              volume_control: e.volume_control,
                              swap_colors: e.swap_colors,
                              location: e.location ?? "",
                              pronouns: e.pronouns ?? "",
                              occupation: e.occupation ?? "",
                              discord_avatar_decoration: e.discord_avatar_decoration ?? !0
                            })
                          }),
                          o = await i.json();
                        i.ok ? (c.oR.success(r("common.unsaved_changes.settings_saved")), setTimeout(() => {
                          s(e), t(!1)
                        }, 500)) : c.oR.error(o.error)
                      } catch (e) {
                        console.error(e.message)
                      } finally {
                        setTimeout(() => {
                          a(r("common.unsaved_changes.save_button"))
                        }, 500)
                      }
                    })(u, b, f, o, a),
                    children: g
                  })]
                })]
              })
            })
          }), (0, s.jsxs)("div", {
            className: i().featureGap,
            children: [(0, s.jsx)(eh.A, {
              featureName: a("dashboard.customize.sections.assets"),
              children: (0, s.jsx)(k, {
                data: e
              })
            }), !e.premium && (0, s.jsx)(v.A, {
              href: "/pricing",
              style: {
                textDecoration: "none"
              },
              target: "_blank",
              children: (0, s.jsx)("div", {
                className: i().premiumAd,
                children: (0, s.jsx)("span", {
                  children: a("dashboard.customize.premium_cta", {
                    premium: (0, s.jsxs)("span", {
                      children: [d.A.premium, " ", a("dashboard.customize.premium_label")]
                    })
                  })
                })
              })
            }), (0, s.jsx)(eh.A, {
              featureName: a("dashboard.customize.sections.general"),
              children: (0, s.jsx)(em, {
                description: u.description,
                setDescription: x("description"),
                discordPresence: u.presence,
                setDiscordPresence: x("presence"),
                profileWidget: u.profile_widget,
                setProfileWidget: x("profile_widget"),
                discordPresenceSettings: u.discord_presence_settings,
                setDiscordPresenceSettings: x("discord_presence_settings"),
                backgroundEffects: u.background_effects,
                backgroundEffectsColor: u.background_effects_color,
                setBackgroundEffects: x("background_effects"),
                opacity: u.opacity,
                setOpacity: x("opacity"),
                usernameEffects: u.username_effects,
                blur: u.blur,
                setBlur: x("blur"),
                usernameGlow: u.username_glow,
                setUsernameGlow: x("username_glow"),
                socialGlow: u.social_glow,
                setSocialGlow: x("social_glow"),
                badgeGlow: u.badge_glow,
                setBadgeGlow: x("badge_glow"),
                userData: e,
                locationMarker: u.location,
                setLocation: x("location"),
                pronouns: u.pronouns ?? "",
                setPronouns: x("pronouns"),
                occupation: u.occupation ?? "",
                setOccupation: x("occupation")
              })
            }), (0, s.jsx)(eh.A, {
              featureName: a("dashboard.customize.sections.color"),
              children: (0, s.jsx)(eg, {
                accentColor: u.color,
                setAccentColor: x("color"),
                textColor: u.text_color,
                setTextColor: x("text_color"),
                backgroundColor: u.bg_color,
                setBackgroundColor: x("bg_color"),
                gradientPrimary: u.gradient_1,
                setGradientPrimary: x("gradient_1"),
                gradientSecondary: u.gradient_2,
                setGradientSecondary: x("gradient_2"),
                isGradientEnabled: u.profile_gradient,
                setGradientEnabled: x("profile_gradient"),
                setIconColor: x("icon_color"),
                iconColor: u.icon_color,
                backgroundEffects: u.background_effects,
                backgroundEffectsColor: u.background_effects_color || u.text_color,
                setBackgroundEffectsColor: x("background_effects_color")
              })
            }), (0, s.jsx)(eh.A, {
              featureName: a("dashboard.customize.sections.other"),
              children: (0, s.jsx)(ex, {
                discordAvatar: u.use_discord_avatar,
                setDiscordAvatar: x("use_discord_avatar"),
                monochromeIcons: u.monochrome,
                setMonochromeIcons: x("monochrome"),
                animatedTitle: u.animated_title,
                setAnimatedTitle: x("animated_title"),
                volumeControl: u.volume_control,
                setVolumeControl: x("volume_control"),
                swapColors: u.swap_colors,
                setSwapColors: x("swap_colors"),
                discordAvatarDecoration: u.discord_avatar_decoration,
                setDiscordAvatarDecoration: x("discord_avatar_decoration")
              })
            })]
          })]
        })
      }
    }
  }
]);