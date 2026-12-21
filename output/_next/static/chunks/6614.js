(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [6614], {
    17440: (e, t, a) => {
      "use strict";
      a.d(t, {
        h: () => l
      });
      var i = a(71558),
        o = a(77599);
      let r = e => ({
          hex: e.hex,
          path: e.path
        }),
        s = {
          python: r(i.FRF),
          javascript: r(i.wAf),
          typescript: r(i.k8A),
          rust: r(i.XSi),
          go: r(i.LGf),
          java: r(i.cbE),
          kotlin: r(i.OOE),
          swift: r(i.CiU),
          csharp: r(i.$ae),
          cpp: r(i.ocb),
          c: r(i.yx7),
          ruby: r(i.hsX),
          php: r(i.zyD),
          elixir: r(i.kK$),
          haskell: r(i.hR5),
          scala: r(i.NMs),
          dart: r(i.SaL),
          lua: r(i.Bge),
          r: r(i.Fcj),
          julia: r(i.oYk),
          clojure: r(i.N9z),
          zig: r(i.PLb),
          react: r(i.usQ),
          nextjs: r(i.iaw),
          vue: r(i.psU),
          nuxt: r(i.yA),
          svelte: r(i.eLf),
          angular: r(i.HXh),
          solid: r(i.S29),
          remix: r(i.YkN),
          astro: r(i.uIm),
          qwik: r(i.H5N),
          htmx: r(i.kf7),
          nodejs: r(i.jCk),
          express: r(i.but),
          fastapi: r(i.HVU),
          django: r(i.EO7),
          flask: r(i.ovN),
          rails: r(i.Xrq),
          laravel: r(i.cqm),
          nestjs: r(i.Alo),
          hono: r(i.F7v),
          bun: r(i.qVm),
          deno: r(i.xiE),
          spring: r(i.ATT),
          actix: r(i.IOj),
          gin: r(i.HPo),
          postgresql: r(i.$Gx),
          mysql: r(i.FUg),
          mongodb: r(i.jHD),
          redis: r(i.Oic),
          sqlite: r(i.dm5),
          supabase: r(i.lvA),
          firebase: r(i.Ep6),
          planetscale: r(i.vKd),
          turso: r(i.IKK),
          cassandra: r(i.VLf),
          clickhouse: r(i.FO9),
          docker: r(i.bJP),
          kubernetes: r(i.Ze),
          gcp: r(i.vGL),
          vercel: r(i.gc9),
          cloudflare: r(i.abC),
          terraform: r(i.Bn8),
          "github-actions": r(i.DVO),
          linux: r(i.Z0w),
          tailwind: r(i.AN7),
          css: r(i.QBF),
          sass: r(i.$EC),
          shadcn: r(i.__M),
          "framer-motion": r(i.W4B),
          three: r(i.HVl),
          pytorch: r(i.glI),
          tensorflow: r(i.Md3),
          langchain: r(i.G9w),
          pandas: r(i.OUC),
          numpy: r(i.GUw),
          graphql: r(i.WhL),
          trpc: r(i._RX),
          prisma: r(i.fJ3),
          drizzle: r(i.nLA),
          git: r(i.HkF),
          figma: r(i.ZBL),
          blender: r(i.JL2),
          unity: r(i.CX9),
          unreal: r(i.ABy),
          flutter: r(i.PL5),
          "react-native": r(i.usQ),
          tauri: r(i.KGs),
          electron: r(i.zwX),
          wasm: r(i.bnX),
          kafka: r(i.l11),
          rabbitmq: r(i.Ztf),
          nginx: r(i.h$_),
          neovim: r(i.T84)
        };

      function l(e) {
        let t = "string" == typeof e ? (0, o.RU)(e) : e;
        return t ? s[t.id] : void 0
      }
    },
    21924: (e, t, a) => {
      "use strict";
      a.d(t, {
        A: () => d
      });
      var i = a(95155),
        o = a(29722),
        r = a(12115),
        s = a(98241),
        l = a.n(s),
        n = a(51047),
        c = a.n(n);
      let m = (e, t) => {
        if ("number" == typeof e && Number.isFinite(e)) return e;
        if ("string" == typeof e) {
          let t = Number(e);
          if (!Number.isNaN(t)) return t
        }
        return t
      };

      function d({
        featureName: e,
        marks: t,
        value: a,
        defaultValue: s,
        onChangeFunction: n,
        label: u,
        className: h,
        min: p,
        max: f,
        step: b,
        disabled: g,
        onChange: F,
        onFocus: w,
        onBlur: y,
        onPointerDown: _,
        onPointerUp: v,
        onPointerCancel: k,
        ...x
      }) {
        let C = m(p, 0),
          N = m(f, 100),
          $ = m(b, 1) || 1,
          j = a ?? s ?? C,
          A = void 0 !== a,
          [S, D] = (0, r.useState)(j),
          [L, E] = (0, r.useState)(!1),
          [M, z] = (0, r.useState)(!1);
        (0, r.useEffect)(() => {
          A || D(s ?? C)
        }, [s, A, C]);
        let B = A ? a ?? C : S,
          G = Math.min(N, Math.max(C, B)),
          P = Math.max(N - C, Number.EPSILON),
          U = (G - C) / P * 100;
        (0, r.useEffect)(() => {
          A || D(e => Math.min(N, Math.max(C, e)))
        }, [A, C, N]);
        let H = (0, r.useMemo)(() => t?.length ? t.map(e => ({
            ...e,
            normalizedValue: Math.min(N, Math.max(C, e.value)),
            position: Math.min(100, Math.max(0, (Math.min(N, Math.max(C, e.value)) - C) / P * 100))
          })) : [], [t, C, N, P]),
          R = (0, r.useMemo)(() => {
            if (!u) return `${G}`;
            let e = "function" == typeof u ? u(G) : u;
            return null == e || !1 === e ? `${G}` : e
          }, [u, G]),
          T = !g && (L || M),
          q = "string" == typeof e ? e : void 0;
        return (0, i.jsxs)("div", {
          className: l().inputContainerWrapper,
          "data-dashboard-feature-label": q,
          children: [e && (0, i.jsx)("h1", {
            className: l().featureName,
            style: {
              marginLeft: 0
            },
            children: e
          }), (0, i.jsx)("div", {
            className: (0, o.A)(l().inputWrapperDiv, c().wrapper, h),
            "data-vaul-no-drag": !0,
            children: (0, i.jsx)("div", {
              className: c().sliderContent,
              children: (0, i.jsxs)("div", {
                className: c().sliderShell,
                onMouseEnter: () => E(!0),
                onMouseLeave: () => {
                  M || E(!1)
                },
                children: [(0, i.jsxs)("div", {
                  className: c().track,
                  children: [(0, i.jsx)("div", {
                    className: c().progress,
                    style: {
                      width: `${U}%`
                    }
                  }), (0, i.jsx)("div", {
                    className: c().thumb,
                    style: {
                      left: `calc(${U}% - (var(--thumb-size) / 2))`
                    },
                    "data-visible": T,
                    children: (0, i.jsx)("span", {
                      className: c().tooltip,
                      "data-visible": T,
                      children: R
                    })
                  })]
                }), (0, i.jsx)("input", {
                  ...x,
                  type: "range",
                  min: C,
                  max: N,
                  step: $,
                  value: G,
                  disabled: g,
                  className: c().range,
                  onChange: e => {
                    let t = Number(e.target.value);
                    Number.isNaN(t) || (A || D(t), n?.(t), F?.(e))
                  },
                  onFocus: e => {
                    E(!0), w?.(e)
                  },
                  onBlur: e => {
                    E(!1), y?.(e)
                  },
                  onPointerDown: e => {
                    z(!0), _?.(e)
                  },
                  onPointerUp: e => {
                    z(!1), v?.(e)
                  },
                  onPointerCancel: e => {
                    z(!1), k?.(e)
                  },
                  "aria-valuemin": C,
                  "aria-valuemax": N,
                  "aria-valuenow": G
                }), H.length > 0 && (0, i.jsx)("div", {
                  className: c().marks,
                  children: H.map((e, t) => (0, i.jsxs)("div", {
                    className: c().mark,
                    style: {
                      left: `${e.position}%`
                    },
                    children: [(0, i.jsx)("span", {
                      className: c().markDot,
                      "data-active": e.normalizedValue <= G
                    }), e.label && (0, i.jsx)("span", {
                      className: c().markLabel,
                      children: e.label
                    })]
                  }, `${e.value}-${t}`))
                })]
              })
            })
          })]
        })
      }
    },
    47869: (e, t, a) => {
      "use strict";
      a.d(t, {
        $1: () => o
      });
      let i = {
        discord_presence: {
          name: "Discord presence",
          width: 360,
          height: 176,
          minimumHeight: 148
        },
        discord: {
          name: "Discord server",
          width: 360,
          height: 168,
          minimumHeight: 148
        },
        timezone: {
          name: "Local time",
          width: 320,
          height: 160,
          minimumHeight: 140
        },
        weather: {
          name: "Weather",
          width: 340,
          height: 180,
          minimumHeight: 156
        },
        github: {
          name: "GitHub",
          width: 340,
          height: 160,
          minimumHeight: 140
        },
        telegram: {
          name: "Telegram",
          width: 340,
          height: 160,
          minimumHeight: 140
        },
        roblox: {
          name: "Roblox",
          width: 340,
          height: 160,
          minimumHeight: 140
        },
        lastfm: {
          name: "Last.fm",
          width: 340,
          height: 160,
          minimumHeight: 140
        },
        spotify: {
          name: "Spotify",
          width: 360,
          height: 156,
          minimumHeight: 152
        },
        apple_music: {
          name: "Apple Music",
          width: 360,
          height: 90,
          minimumHeight: 90
        },
        youtube: {
          name: "YouTube",
          width: 384,
          height: 220,
          minimumHeight: 216
        }
      };

      function o(e, t) {
        let a = t.trim();
        if ("discord_presence" === e) return {
          type: e,
          value: "",
          kind: "presence"
        };
        if (!a || !i[e]) return null;
        if ("timezone" === e) try {
          return new Intl.DateTimeFormat("en", {
            timeZone: a
          }).format(), {
            type: e,
            value: a,
            kind: "clock"
          }
        } catch {
          return null
        }
        if ("weather" === e) return a.length >= 2 && a.length <= 100 ? {
          type: e,
          value: a,
          kind: "weather"
        } : null;
        try {
          let t = new URL(/^https?:\/\//i.test(a) ? a : `https://${a}`);
          if (!["http:", "https:"].includes(t.protocol) || t.username || t.password || t.port) return null;
          let i = t.hostname.toLowerCase().replace(/^www\./, ""),
            o = t.pathname.split("/").filter(Boolean),
            r = "",
            s = "",
            l = "";
          if ("youtube" === e && ["youtube.com", "m.youtube.com", "youtu.be"].includes(i)) {
            let l = "youtu.be" === i ? o[0] : "watch" === o[0] ? t.searchParams.get("v") : ["shorts", "embed", "live"].includes(o[0]) ? o[1] : null;
            if (l && /^[\w-]{11}$/.test(l)) return {
              type: e,
              value: a,
              kind: "embed",
              id: l,
              href: `https://www.youtube.com/watch?v=${l}`,
              embed: `https://www.youtube-nocookie.com/embed/${l}`
            };
            "youtu.be" !== i && (r = o[0]?.startsWith("@") ? o[0].slice(1) : ["channel", "user", "c"].includes(o[0]) ? o[1] : ""), r && /^[\w.-]{1,100}$/.test(r) && (s = `https://www.youtube.com/${o[0].startsWith("@")?"@"+r:o[0]+"/"+r}`)
          } else if ("apple_music" === e && ["music.apple.com", "embed.music.apple.com"].includes(i)) {
            let [e, a, ...i] = o, r = i[i.length - 1] || "", n = t.searchParams.get("i");
            if (/^[a-z]{2}$/i.test(e || "") && ["album", "playlist", "song", "music-video"].includes(a) && i.length >= 1 && i.length <= 2 && ("playlist" === a ? /^pl\.[a-zA-Z0-9-]+$/.test(r) : /^\d+$/.test(r)) && (!n || "album" === a && /^\d+$/.test(n)) && i.every(e => /^[a-zA-Z0-9._%-]+$/.test(e))) {
              let e = `/${o.join("/")}`,
                t = n ? `?i=${n}` : "";
              s = `https://music.apple.com${e}${t}`, l = `https://embed.music.apple.com${e}${t}`
            }
          } else "spotify" === e && "open.spotify.com" === i ? (/^intl-/i.test(o[0]) && o.shift(), ["track", "album", "playlist", "show", "episode", "artist"].includes(o[0]) && /^[a-zA-Z0-9]{1,64}$/.test(o[1] || "") && (s = `https://open.spotify.com/${o[0]}/${o[1]}`, l = `https://open.spotify.com/embed/${o[0]}/${o[1]}?theme=0`)) : "discord" === e && ["discord.gg", "discord.com", "discordapp.com"].includes(i) ? (r = "discord.gg" === i ? o[0] : "invite" === o[0] ? o[1] : "", /^[\w-]{1,100}$/.test(r || "") && (s = `https://discord.gg/${r}`)) : "github" === e && "github.com" === i && /^[a-zA-Z0-9][a-zA-Z0-9-]{0,38}$/.test(o[0] || "") ? (r = o[0], s = `https://github.com/${r}`) : "telegram" === e && "t.me" === i && /^[\w]{1,100}$/.test(o[0] || "") ? (r = o[0], s = `https://t.me/${r}`) : "roblox" === e && "roblox.com" === i && "users" === o[0] && /^\d+$/.test(o[1] || "") && "profile" === o[2] ? (r = o[1], s = `https://www.roblox.com/users/${r}/profile`) : "lastfm" === e && "last.fm" === i && "user" === o[0] && /^[\w-]{1,100}$/.test(o[1] || "") && (r = o[1], s = `https://www.last.fm/user/${r}`);
          return s ? {
            type: e,
            value: a,
            id: r,
            href: s,
            embed: l || void 0,
            kind: l ? "embed" : "profile"
          } : null
        } catch {
          return null
        }
      }
    },
    51047: e => {
      e.exports = {
        wrapper: "GUNS__ec-a9da6dd8-132e02a7-cd16b658",
        sliderContent: "GUNS__96-8304f174-bd54cefb-75d6707a",
        sliderShell: "GUNS__44-193d757e-48269873-02bed72a",
        track: "GUNS__72-5ce6f53d-1413285c-aa6090ba",
        progress: "GUNS__57-039aee70-e5a62261-c63c93e9",
        thumb: "GUNS__20-345a5613-0b52cc9b-60d52f5a",
        range: "GUNS__f2-0dba9ea2-5811641b-e8f7ca3d",
        marks: "GUNS__bb-eca8726a-511bfcaa-1f3a0f0b",
        mark: "GUNS__7d-7a14a53e-dda05dd7-53bba004",
        markDot: "GUNS__d3-1976450f-9b2b2cdf-a9709b05",
        markLabel: "GUNS__b7-e71a8b02-36dda168-51e16392",
        valueLabel: "GUNS__cd-2203985c-bbac1cbe-0445495c",
        tooltip: "GUNS__0d-d338da93-6652d4fb-5730347d"
      }
    },
    55442: (e, t, a) => {
      "use strict";
      a.d(t, {
        L$: () => n,
        O5: () => l,
        h6: () => m,
        r$: () => c
      });
      let i = /\[(\d{1,3}):(\d{2})(?:\.(\d{1,3}))?\]/g,
        o = /<(\d{1,3}):(\d{2})(?:\.(\d{1,3}))?>/g;

      function r(e, t, a = "0") {
        let i = Number(e || 0),
          o = Number(t || 0),
          s = Number((a + "00").slice(0, 3));
        return Number.isFinite(i) && Number.isFinite(o) && Number.isFinite(s) ? Math.max(0, (60 * i + o) * 1e3 + s) : null
      }

      function s(e) {
        return String(e || "").replace(i, "").replace(o, "").replace(/\s+/g, " ").trim()
      }

      function l(e) {
        if (!e) return [];
        let t = [];
        for (let a of String(e).split(/\r?\n/)) {
          let e = a.trim();
          if (!e) continue;
          let l = Array.from(e.matchAll(i));
          if (0 === l.length) continue;
          let n = e.replace(i, "").trim(),
            c = s(n) || "...",
            m = function(e) {
              let t = Array.from(e.matchAll(o));
              if (0 === t.length) return [];
              let a = [];
              for (let i = 0; i < t.length; i++) {
                let o = t[i],
                  s = t[i + 1],
                  l = r(o[1], o[2], o[3] || "0");
                if (null === l || "number" != typeof o.index) continue;
                let n = o.index + o[0].length,
                  c = "number" == typeof s?.index ? s.index : e.length,
                  m = e.slice(n, c).replace(/\s+/g, " ").trim();
                m && a.push({
                  timeMs: l,
                  text: m
                })
              }
              return a
            }(n);
          for (let e of l) {
            let a = r(e[1], e[2], e[3] || "0");
            null !== a && t.push({
              timeMs: a,
              text: c,
              ...m.length > 0 ? {
                words: m
              } : {}
            })
          }
        }
        return t.sort((e, t) => e.timeMs - t.timeMs)
      }

      function n(e, t) {
        if (0 === e.length || !Number.isFinite(t) || t < 0) return -1;
        let a = 1e3 * t,
          i = -1;
        for (let t = 0; t < e.length && e[t].timeMs <= a; t++) i = t;
        return i
      }

      function c(e, t) {
        if (!e || 0 === e.length || !Number.isFinite(t) || t < 0) return -1;
        let a = 1e3 * t,
          i = -1;
        for (let t = 0; t < e.length && e[t].timeMs <= a; t++) i = t;
        return i
      }

      function m(e) {
        let t = [];
        for (let a of String(e || "").split(/\r?\n/)) {
          let e = a.trim();
          if (!e) continue;
          let o = Array.from(e.matchAll(i));
          if (0 === o.length) continue;
          let l = e.replace(i, "").trim() || "...",
            n = s(l) || "...";
          for (let e of o) {
            let a = r(e[1], e[2], e[3] || "0");
            null !== a && t.push({
              timeMs: a,
              syncedText: l,
              plainText: n
            })
          }
        }
        let a = t.sort((e, t) => e.timeMs - t.timeMs);
        return 0 === a.length ? null : {
          syncedLyrics: a.map(e => {
            let t, a, i;
            return `${a=Math.floor((t=Math.max(0,Math.floor(e.timeMs)))/6e4),i=Math.floor(t%6e4/1e3),`[${String(a).padStart(2,"0")}:${String(i).padStart(2,"0")}.${String(t%1e3).padStart(3,"0")}]`} ${e.syncedText}`
          }).join("\n"),
          plainLyrics: a.map(e => e.plainText).join("\n"),
          lineCount: a.length
        }
      }
    },
    77599: (e, t, a) => {
      "use strict";
      a.d(t, {
        Nl: () => r,
        RU: () => o
      });
      let i = [{
        id: "python",
        name: "Python",
        color: "#3776AB",
        aliases: ["py", "python3"]
      }, {
        id: "javascript",
        name: "JavaScript",
        color: "#F7DF1E",
        aliases: ["js", "es6", "es2015"]
      }, {
        id: "typescript",
        name: "TypeScript",
        color: "#3178C6",
        aliases: ["ts"]
      }, {
        id: "rust",
        name: "Rust",
        color: "#CE422B",
        aliases: ["rs"]
      }, {
        id: "go",
        name: "Go",
        color: "#00ADD8",
        aliases: ["golang"]
      }, {
        id: "java",
        name: "Java",
        color: "#ED8B00"
      }, {
        id: "kotlin",
        name: "Kotlin",
        color: "#7F52FF",
        aliases: ["kt"]
      }, {
        id: "swift",
        name: "Swift",
        color: "#FA7343"
      }, {
        id: "csharp",
        name: "C#",
        color: "#239120",
        aliases: ["cs", "dotnet", "c#"]
      }, {
        id: "cpp",
        name: "C++",
        color: "#00599C",
        aliases: ["c++", "cplusplus"]
      }, {
        id: "c",
        name: "C",
        color: "#A8B9CC"
      }, {
        id: "ruby",
        name: "Ruby",
        color: "#CC342D",
        aliases: ["rb"]
      }, {
        id: "php",
        name: "PHP",
        color: "#777BB4"
      }, {
        id: "elixir",
        name: "Elixir",
        color: "#6E4A7E",
        aliases: ["ex"]
      }, {
        id: "haskell",
        name: "Haskell",
        color: "#5D4F85",
        aliases: ["hs"]
      }, {
        id: "scala",
        name: "Scala",
        color: "#DC322F"
      }, {
        id: "dart",
        name: "Dart",
        color: "#0175C2"
      }, {
        id: "lua",
        name: "Lua",
        color: "#2C2D72"
      }, {
        id: "r",
        name: "R",
        color: "#276DC3"
      }, {
        id: "julia",
        name: "Julia",
        color: "#9558B2"
      }, {
        id: "clojure",
        name: "Clojure",
        color: "#5881D8"
      }, {
        id: "zig",
        name: "Zig",
        color: "#F7A41D"
      }, {
        id: "react",
        name: "React",
        color: "#61DAFB",
        aliases: ["reactjs", "react.js"]
      }, {
        id: "nextjs",
        name: "Next.js",
        color: "#FFFFFF",
        aliases: ["next", "nextjs"]
      }, {
        id: "vue",
        name: "Vue.js",
        color: "#4FC08D",
        aliases: ["vuejs", "vue3"]
      }, {
        id: "nuxt",
        name: "Nuxt.js",
        color: "#00C58E",
        aliases: ["nuxtjs"]
      }, {
        id: "svelte",
        name: "Svelte",
        color: "#FF3E00"
      }, {
        id: "angular",
        name: "Angular",
        color: "#DD0031"
      }, {
        id: "solid",
        name: "SolidJS",
        color: "#2C4F7C",
        aliases: ["solid.js", "solidjs"]
      }, {
        id: "remix",
        name: "Remix",
        color: "#FFFFFF"
      }, {
        id: "astro",
        name: "Astro",
        color: "#FF5D01"
      }, {
        id: "qwik",
        name: "Qwik",
        color: "#18B6F6"
      }, {
        id: "htmx",
        name: "htmx",
        color: "#3465A4"
      }, {
        id: "nodejs",
        name: "Node.js",
        color: "#5FA04E",
        aliases: ["node", "nodejs"]
      }, {
        id: "express",
        name: "Express",
        color: "#FFFFFF",
        aliases: ["expressjs"]
      }, {
        id: "fastapi",
        name: "FastAPI",
        color: "#009688"
      }, {
        id: "django",
        name: "Django",
        color: "#092E20"
      }, {
        id: "flask",
        name: "Flask",
        color: "#FFFFFF"
      }, {
        id: "rails",
        name: "Rails",
        color: "#CC0000",
        aliases: ["ruby on rails", "ror"]
      }, {
        id: "laravel",
        name: "Laravel",
        color: "#FF2D20"
      }, {
        id: "nestjs",
        name: "NestJS",
        color: "#E0234E",
        aliases: ["nest"]
      }, {
        id: "hono",
        name: "Hono",
        color: "#E36002"
      }, {
        id: "bun",
        name: "Bun",
        color: "#FBF0DF"
      }, {
        id: "deno",
        name: "Deno",
        color: "#FFFFFF"
      }, {
        id: "spring",
        name: "Spring",
        color: "#6DB33F",
        aliases: ["spring boot"]
      }, {
        id: "actix",
        name: "Actix",
        color: "#CE422B"
      }, {
        id: "gin",
        name: "Gin",
        color: "#00ADD8"
      }, {
        id: "postgresql",
        name: "PostgreSQL",
        color: "#4169E1",
        aliases: ["postgres", "pg"]
      }, {
        id: "mysql",
        name: "MySQL",
        color: "#4479A1"
      }, {
        id: "mongodb",
        name: "MongoDB",
        color: "#47A248",
        aliases: ["mongo"]
      }, {
        id: "redis",
        name: "Redis",
        color: "#FF4438"
      }, {
        id: "sqlite",
        name: "SQLite",
        color: "#003B57"
      }, {
        id: "supabase",
        name: "Supabase",
        color: "#3ECF8E"
      }, {
        id: "firebase",
        name: "Firebase",
        color: "#FFCA28"
      }, {
        id: "planetscale",
        name: "PlanetScale",
        color: "#FFFFFF"
      }, {
        id: "turso",
        name: "Turso",
        color: "#4FF8D2"
      }, {
        id: "cassandra",
        name: "Cassandra",
        color: "#1287B1"
      }, {
        id: "clickhouse",
        name: "ClickHouse",
        color: "#FFCC02"
      }, {
        id: "docker",
        name: "Docker",
        color: "#2496ED"
      }, {
        id: "kubernetes",
        name: "Kubernetes",
        color: "#326CE5",
        aliases: ["k8s"]
      }, {
        id: "aws",
        name: "AWS",
        color: "#FF9900",
        aliases: ["amazon web services"]
      }, {
        id: "gcp",
        name: "GCP",
        color: "#4285F4",
        aliases: ["google cloud"]
      }, {
        id: "azure",
        name: "Azure",
        color: "#0078D4"
      }, {
        id: "vercel",
        name: "Vercel",
        color: "#FFFFFF"
      }, {
        id: "cloudflare",
        name: "Cloudflare",
        color: "#F38020"
      }, {
        id: "terraform",
        name: "Terraform",
        color: "#844FBA"
      }, {
        id: "github-actions",
        name: "GitHub Actions",
        color: "#2088FF",
        aliases: ["gha", "github actions"]
      }, {
        id: "linux",
        name: "Linux",
        color: "#FCC624"
      }, {
        id: "tailwind",
        name: "Tailwind CSS",
        color: "#38BDF8",
        aliases: ["tailwindcss", "tailwind css"]
      }, {
        id: "css",
        name: "CSS",
        color: "#1572B6"
      }, {
        id: "sass",
        name: "Sass",
        color: "#CC6699",
        aliases: ["scss"]
      }, {
        id: "shadcn",
        name: "shadcn/ui",
        color: "#FFFFFF",
        aliases: ["shadcn", "shadcn ui"]
      }, {
        id: "framer-motion",
        name: "Framer Motion",
        color: "#0055FF",
        aliases: ["framer"]
      }, {
        id: "three",
        name: "Three.js",
        color: "#FFFFFF",
        aliases: ["threejs", "three.js", "webgl"]
      }, {
        id: "pytorch",
        name: "PyTorch",
        color: "#EE4C2C"
      }, {
        id: "tensorflow",
        name: "TensorFlow",
        color: "#FF6F00",
        aliases: ["tf"]
      }, {
        id: "langchain",
        name: "LangChain",
        color: "#1C3C3C"
      }, {
        id: "openai",
        name: "OpenAI",
        color: "#FFFFFF"
      }, {
        id: "pandas",
        name: "Pandas",
        color: "#150458"
      }, {
        id: "numpy",
        name: "NumPy",
        color: "#4DABCF"
      }, {
        id: "graphql",
        name: "GraphQL",
        color: "#E10098"
      }, {
        id: "grpc",
        name: "gRPC",
        color: "#244C5A"
      }, {
        id: "trpc",
        name: "tRPC",
        color: "#2596BE"
      }, {
        id: "prisma",
        name: "Prisma",
        color: "#5A67D8"
      }, {
        id: "drizzle",
        name: "Drizzle ORM",
        color: "#C5F74F",
        aliases: ["drizzle"]
      }, {
        id: "git",
        name: "Git",
        color: "#F05032"
      }, {
        id: "figma",
        name: "Figma",
        color: "#F24E1E"
      }, {
        id: "blender",
        name: "Blender",
        color: "#F5792A"
      }, {
        id: "unity",
        name: "Unity",
        color: "#FFFFFF"
      }, {
        id: "unreal",
        name: "Unreal Engine",
        color: "#313131",
        aliases: ["ue5", "unreal engine"]
      }, {
        id: "flutter",
        name: "Flutter",
        color: "#02569B"
      }, {
        id: "react-native",
        name: "React Native",
        color: "#61DAFB",
        aliases: ["rn", "react native"]
      }, {
        id: "tauri",
        name: "Tauri",
        color: "#24C8DB"
      }, {
        id: "electron",
        name: "Electron",
        color: "#47848F"
      }, {
        id: "wasm",
        name: "WebAssembly",
        color: "#654FF0",
        aliases: ["webassembly"]
      }, {
        id: "kafka",
        name: "Kafka",
        color: "#231F20"
      }, {
        id: "rabbitmq",
        name: "RabbitMQ",
        color: "#FF6600"
      }, {
        id: "nginx",
        name: "Nginx",
        color: "#009639"
      }, {
        id: "neovim",
        name: "Neovim",
        color: "#57A143",
        aliases: ["nvim", "vim"]
      }];

      function o(e) {
        let t = e.trim().toLowerCase();
        return i.find(e => e.name.toLowerCase() === t || e.id === t || e.aliases?.some(e => e.toLowerCase() === t))
      }

      function r(e, t = 8) {
        if (!e.trim()) return [];
        let a = e.trim().toLowerCase(),
          o = i.map(e => e.name.toLowerCase() === a || e.id === a ? {
            s: e,
            score: 3
          } : e.name.toLowerCase().startsWith(a) || e.id.startsWith(a) ? {
            s: e,
            score: 2
          } : e.aliases?.some(e => e.toLowerCase().startsWith(a)) ? {
            s: e,
            score: 1.5
          } : e.name.toLowerCase().includes(a) || e.aliases?.some(e => e.toLowerCase().includes(a)) ? {
            s: e,
            score: 1
          } : {
            s: e,
            score: 0
          }).filter(e => e.score > 0);
        return o.sort((e, t) => t.score - e.score), o.slice(0, t).map(e => e.s)
      }
    },
    85737: (e, t, a) => {
      "use strict";
      a.d(t, {
        BT: () => l,
        PJ: () => d,
        Pp: () => n,
        cG: () => c,
        iz: () => s,
        jW: () => r,
        oO: () => m
      });
      var i = a(47869);
      let o = ["youtube", "spotify", "apple_music", "discord", "telegram", "roblox", "github", "lastfm", "timezone", "weather"],
        r = {
          type: "discord_presence",
          value: "",
          clock_face_style: "dark",
          clock_hidden: !1,
          clock_time_format: "24h"
        },
        s = {
          show_badges: !0,
          show_guild_tag: !0,
          show_nameplate: !0,
          idle_text: ""
        },
        l = e => "discord_presence" !== e;

      function n(e) {
        return e && "object" == typeof e ? {
          type: new Set(["discord_presence", ...o]).has(e.type) ? e.type : "discord_presence",
          value: "string" == typeof e.value ? e.value : "",
          clock_face_style: "light" === e.clock_face_style ? "light" : "dark",
          clock_hidden: !0 === e.clock_hidden,
          clock_time_format: "12h" === e.clock_time_format ? "12h" : "24h"
        } : {
          ...r
        }
      }

      function c(e) {
        return l(e.type) && e.value ? {
          second_tab_enabled: !0,
          second_tab: {
            [e.type]: e.value
          },
          clock_face_style: e.clock_face_style,
          clock_hidden: e.clock_hidden,
          clock_time_format: e.clock_time_format
        } : null
      }

      function m(e) {
        if (!e || "object" != typeof e) return null;
        let t = e.second_tab;
        if (!0 !== e.second_tab_enabled || !t) return null;
        let a = Object.keys(t)[0];
        return a && o.includes(a) && "string" == typeof t[a] ? n({
          type: a,
          value: t[a],
          clock_face_style: e.clock_face_style,
          clock_hidden: e.clock_hidden,
          clock_time_format: e.clock_time_format
        }) : null
      }

      function d(e, t) {
        if ("discord_presence" === e) return !0;
        let a = t.trim();
        if (!a) return !1;
        if ("apple_music" === e) return !!(0, i.$1)(e, a);
        if ("timezone" === e) try {
          return Intl.DateTimeFormat(void 0, {
            timeZone: a
          }), !0
        } catch {
          return !1
        }
        return "weather" === e ? a.length >= 2 && a.length <= 100 : ({
          youtube: /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.?be)\/.+$/,
          spotify: /^(?:https?:\/\/)?(?:open\.spotify\.com\/)(?:intl-[a-zA-Z]+\/)?(album|track|playlist|show|episode|artist)[\/:].+/,
          apple_music: /^$/,
          discord: /^(?:https?:\/\/)?(?:www\.)?(?:discord\.gg|discord\.com\/invite)\/[a-zA-Z0-9-]+$/,
          telegram: /^(https?:\/\/)?(www\.)?t\.me\/.+$/,
          roblox: /^(https?:\/\/)?(www\.)?roblox\.com\/users\/\d+\/profile$/,
          github: /^(https?:\/\/)?(www\.)?github\.com\/.+$/,
          lastfm: /^(https?:\/\/)?(www\.)?last\.fm\/user\/[a-zA-Z0-9_-]+$/,
          timezone: /^$/,
          weather: /^$/
        })[e].test(a)
      }
    }
  }
]);