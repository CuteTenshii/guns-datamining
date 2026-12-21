"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [8889], {
    48889: (s, a, i) => {
      i.r(a), i.d(a, {
        default: () => N
      });
      var e = i(95155),
        d = i(12115),
        o = i(56891),
        n = i.n(o),
        t = i(98241),
        l = i.n(t),
        m = i(86297),
        r = i(54834),
        c = i(66609),
        h = i(60141),
        p = i(37897),
        u = i(57157),
        g = i(86891),
        b = i(19376),
        v = i(13782),
        j = i(29483);
      let x = "https://guns.lol",
        y = (s, a, i) => {
          let e, d;
          return "ru" !== s || "number" != typeof i ? a : `${a}_${e=i%10,d=i%100,1===e&&11!==d?"single":e>=2&&e<=4&&(d<12||d>14)?"few":"many"}`
        };

      function N({
        data: s
      }) {
        let a, i, o, t = (0, g.kj)(),
          f = (0, g.useLang)(),
          [_, C] = (0, d.useState)(""),
          [S, A] = (0, d.useState)({
            page: 0,
            total: 0,
            totalPages: 0
          }),
          [k, D] = (0, d.useState)([]),
          [T, w] = (0, d.useState)([]),
          [R, B] = (0, d.useState)(!0),
          [L, V] = (0, d.useState)(!1),
          [$, O] = (0, d.useState)(!1),
          [M, P] = (0, d.useState)(!0),
          [E, F] = (0, d.useState)(""),
          [H, I] = (0, d.useState)(1),
          [J] = (0, j.A)(E, 600),
          [z, W] = (0, d.useState)(!1),
          [Z, q] = (0, d.useState)(""),
          [K, U] = (0, d.useState)("public"),
          [G, Q] = (0, d.useState)(!1),
          [X, Y] = (0, d.useState)(""),
          [ss, sa] = (0, d.useState)(""),
          [si, se] = (0, d.useState)({
            hostname: "",
            currentVisibility: ""
          }),
          sd = (0, d.useMemo)(() => ({
            dnsSetup: t("dashboard.imagehost.domains.modals.dns_setup_title"),
            deleteDomain: t("dashboard.imagehost.domains.modals.delete_domain_title"),
            domainVisibility: t("dashboard.imagehost.domains.modals.visibility_title"),
            unsupportedDns: t("dashboard.imagehost.domains.modals.unsupported_title")
          }), [t]),
          [so, sn] = (0, d.useState)(null),
          st = T.some(s => "active" !== s.status || "active" !== s.sslStatus),
          sl = async s => {
            await navigator.clipboard.writeText(s), c.oR.success(t("dashboard.imagehost.domains.notifications.copied"))
          }, sm = (0, d.useCallback)(async () => {
            B(!0);
            let s = await fetch(`${x}/api/dashboard/imagehost/domains/list`, {
                method: "POST",
                credentials: "include",
                headers: {
                  "Content-Type": "application/json"
                },
                body: JSON.stringify({
                  search: E || "",
                  page: H
                })
              }),
              a = await s.json();
            s.ok ? (A({
              page: a.page,
              total: a.total,
              totalPages: a.totalPages
            }), D(a.domains)) : c.oR.error(a.error), B(!1)
          }, [H, E]), sr = (0, d.useCallback)(async () => {
            P(!0);
            let s = await fetch(`${x}/api/dashboard/imagehost/domains/user`, {
                method: "POST",
                headers: {
                  "Content-Type": "application/json"
                }
              }),
              a = await s.json();
            s.ok ? w(a.domains) : c.oR.error(a.error), P(!1)
          }, []);
        (0, d.useEffect)(() => {
          sm()
        }, [J, H]), (0, d.useEffect)(() => {
          sr()
        }, []);
        let sc = async s => {
          let a = await fetch(`${x}/api/dashboard/imagehost/domains/apply`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                host: s
              })
            }),
            i = await a.json();
          a.ok ? (c.oR.success(t("dashboard.imagehost.domains.notifications.domain_applied", {
            hostname: s
          })), sr(), C(s), Q(!1)) : c.oR.error(i.error)
        };
        (0, d.useEffect)(() => {
          (async () => {
            let s = await fetch("/api/dashboard/imagehost/domains/current", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json"
                }
              }),
              a = await s.json();
            s.ok ? C(a.domain) : c.oR.error(a.error)
          })()
        }, []);
        let sh = s => {
            Y("deleteDomain"), sn({
              hostname: s,
              cfManaged: null,
              records: []
            }), Q(!0)
          },
          sp = ({
            r: s
          }) => (0, e.jsxs)("div", {
            className: `${n().dnsRecordRow} ${n().dnsRowCompact}`,
            children: [(0, e.jsx)("div", {
              className: n().dnsRowTop,
              children: (0, e.jsx)("span", {
                className: n().dnsType,
                children: s.type
              })
            }), (0, e.jsxs)("div", {
              className: n().dnsInline,
              children: [(0, e.jsxs)("div", {
                className: n().dnsField,
                children: [(0, e.jsx)("span", {
                  className: n().dnsLabel,
                  children: t("dashboard.imagehost.domains.dns.field_name")
                }), (0, e.jsxs)("div", {
                  className: n().dnsValueWrapper,
                  children: [(0, e.jsx)("div", {
                    className: n().dnsValue,
                    children: "@" !== s.nameCopy ? (0, e.jsxs)(e.Fragment, {
                      children: [s.nameCopy, (0, e.jsx)("span", {
                        children: s.name.replace(s.nameCopy, "")
                      })]
                    }) : s.name
                  }), (0, e.jsx)("span", {
                    className: n().domainsCopyBtn,
                    onClick: () => sl(s.nameCopy),
                    children: r.A.copy
                  })]
                })]
              }), (0, e.jsxs)("div", {
                className: n().dnsField,
                children: [(0, e.jsx)("span", {
                  className: n().dnsLabel,
                  children: t("dashboard.imagehost.domains.dns.field_value")
                }), (0, e.jsxs)("div", {
                  className: n().dnsValueWrapper,
                  children: [(0, e.jsx)("div", {
                    className: n().dnsValue,
                    children: s.value
                  }), (0, e.jsx)("span", {
                    className: n().domainsCopyBtn,
                    onClick: () => sl(s.value),
                    children: r.A.copy
                  })]
                })]
              })]
            })]
          });
        return (0, e.jsxs)(e.Fragment, {
          children: [(0, e.jsx)(c.l$, {
            richColors: !0,
            position: "top-center",
            theme: "dark",
            className: l().toasterStyles,
            icons: {
              success: r.A.successToast
            },
            visibleToasts: 2
          }), (0, e.jsx)(v.A, {
            opened: G,
            onClose: () => Q(!1),
            title: sd[X],
            centered: !0,
            size: "domainVisibility" === X ? "450px" : "auto",
            children: "dnsSetup" === X ? so && (a = so.hostname, i = so.cfManaged, o = so.records, (0, e.jsxs)("div", {
              className: n().dnsModalBody,
              children: [(0, e.jsx)("div", {
                className: n().dnsModalHeader,
                children: (0, e.jsx)("div", {
                  className: n().dnsDescription,
                  children: t("dashboard.imagehost.domains.dns.instructions")
                })
              }), (0, e.jsx)("div", {
                className: n().dnsRecordsList,
                style: {
                  marginTop: 4
                },
                children: o.map((s, a) => (0, e.jsx)(sp, {
                  r: s
                }, a))
              }), (0, e.jsxs)("div", {
                className: n().dnsActionRow,
                children: [i && (0, e.jsxs)("div", {
                  className: n().dnsOnlyCf,
                  children: [(0, e.jsxs)("span", {
                    children: [m.A.domainNotice, " ", t("dashboard.imagehost.domains.dns.cf_notice")]
                  }), (0, e.jsx)("img", {
                    src: "https://assets.guns.lol/help-center/cf-dns-only.png",
                    alt: "CF Proxy off"
                  })]
                }), !i && (0, e.jsxs)("div", {
                  className: n().dnsNotice,
                  children: [m.A.domainNotice, " ", t("dashboard.imagehost.domains.dns.reminder")]
                }), (0, e.jsxs)("span", {
                  className: n().checkDomainButton,
                  onClick: () => (async s => {
                    V(!0);
                    let a = await fetch(`${x}/api/dashboard/imagehost/domains/status`, {
                        method: "POST",
                        headers: {
                          "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                          host: s
                        })
                      }),
                      i = await a.json();
                    if (a.ok) {
                      let s = "active" === i.status && "active" === i.sslStatus,
                        a = i.badge || !1;
                      s ? (sr(), sm(), sn(null), Q(!1), c.oR.success(a ? t("dashboard.imagehost.domains.notifications.domain_active_badge") : t("dashboard.imagehost.domains.notifications.domain_active"))) : c.oR.info(t("dashboard.imagehost.domains.notifications.domain_pending"))
                    } else i?.info ? c.oR.info(i.message) : c.oR.error(i.error);
                    V(!1)
                  })(a),
                  children: [L ? m.A.loading : m.A.refresh, L ? "" : t("dashboard.imagehost.domains.dns.check_button")]
                })]
              })]
            })) : "deleteDomain" === X && so ? (0, e.jsx)("div", {
              className: n().deleteDomainModalBody,
              children: (0, e.jsxs)("div", {
                className: n().deleteDomainDescription,
                children: [t("dashboard.imagehost.domains.modals.delete_domain_message", {
                  hostname: so.hostname
                }), (0, e.jsxs)("div", {
                  className: n().deleteDomainButtons,
                  children: [(0, e.jsx)("span", {
                    className: n().confirmDeleteButton,
                    onClick: s => {
                      (async (s, a) => {
                        O(!0), s.target.style.pointerEvents = "none";
                        let i = await fetch(`${x}/api/dashboard/imagehost/domains/delete`, {
                            method: "POST",
                            headers: {
                              "Content-Type": "application/json"
                            },
                            body: JSON.stringify({
                              host: a
                            })
                          }),
                          e = await i.json();
                        i.ok ? (c.oR.success(t("dashboard.imagehost.domains.notifications.domain_deleted")), sr(), Q(!1)) : c.oR.error(e.error), O(!1), s.target.style.pointerEvents = "auto"
                      })(s, so.hostname)
                    },
                    children: $ ? m.A.loading : t("dashboard.imagehost.domains.modals.delete_button")
                  }), (0, e.jsx)("span", {
                    className: n().cancelDeleteButton,
                    onClick: () => Q(!1),
                    children: t("dashboard.imagehost.domains.modals.cancel_button")
                  })]
                })]
              })
            }) : "domainVisibility" === X ? (0, e.jsxs)(e.Fragment, {
              children: [(0, e.jsx)("div", {
                className: n().domainVisibilityHeader,
                children: (0, e.jsx)("h3", {
                  children: t("dashboard.imagehost.domains.visibility.current", {
                    hostname: si?.hostname,
                    visibility: si?.currentVisibility === "public" ? t("dashboard.imagehost.domains.visibility.public") : t("dashboard.imagehost.domains.visibility.private")
                  })
                })
              }), (0, e.jsx)("div", {
                className: n().domainVisibilityBanner,
                children: si?.currentVisibility === "public" ? (0, e.jsxs)(e.Fragment, {
                  children: [m.A.alert, " ", t("dashboard.imagehost.domains.visibility.private_notice")]
                }) : (0, e.jsxs)(e.Fragment, {
                  children: [m.A.info, " ", t("dashboard.imagehost.domains.visibility.public_notice")]
                })
              }), (0, e.jsxs)("div", {
                className: n().visibilityButtonContainer,
                children: [(0, e.jsx)("span", {
                  onClick: () => (async (s, a) => {
                    let i = await fetch(`${x}/api/dashboard/imagehost/domains/visibility`, {
                        method: "POST",
                        headers: {
                          "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                          host: s,
                          visibility: a
                        })
                      }),
                      e = await i.json();
                    if (i.ok) {
                      let s = "public" === a ? t("dashboard.imagehost.domains.visibility.public") : t("dashboard.imagehost.domains.visibility.private");
                      c.oR.success(t("dashboard.imagehost.domains.notifications.visibility_updated", {
                        visibility: s
                      })), sr(), Q(!1)
                    } else c.oR.error(e.error)
                  })(si?.hostname, si?.currentVisibility === "public" ? "private" : "public"),
                  children: si?.currentVisibility === "public" ? t("dashboard.imagehost.domains.visibility.change_to_private") : t("dashboard.imagehost.domains.visibility.change_to_public")
                }), (0, e.jsx)("span", {
                  onClick: () => Q(!1),
                  children: t("dashboard.imagehost.domains.modals.cancel_button")
                })]
              })]
            }) : "unsupportedDns" === X && (0, e.jsxs)("div", {
              className: n().dnsModalBody,
              children: [(0, e.jsxs)("div", {
                className: n().errorModalBanner,
                children: [m.A.alert, (0, e.jsxs)("div", {
                  className: n().errorModalBannerText,
                  children: [t("dashboard.imagehost.domains.unsupported.title"), (0, e.jsx)("span", {
                    children: t("dashboard.imagehost.domains.unsupported.description", {
                      hostname: ss
                    })
                  })]
                })]
              }), (0, e.jsxs)("div", {
                className: n().warningText,
                children: [(0, e.jsx)("span", {
                  children: t("dashboard.imagehost.domains.unsupported.next_steps_title")
                }), (0, e.jsx)("p", {
                  style: {
                    margin: "6px 0 0 0"
                  },
                  children: t("dashboard.imagehost.domains.unsupported.cloudflare_tip")
                }), (0, e.jsx)("p", {
                  style: {
                    margin: "6px 0 0 0"
                  },
                  children: t("dashboard.imagehost.domains.unsupported.subdomain_tip", {
                    hostname: ss
                  })
                })]
              }), (0, e.jsx)("span", {
                className: n().closeErrorModalButton,
                onClick: () => Q(!1),
                children: t("dashboard.imagehost.domains.unsupported.close_button")
              })]
            })
          }), (0, e.jsx)("div", {
            className: n().domainsHeader,
            children: (0, e.jsxs)("div", {
              className: n().domainsTitleContainer,
              children: [(0, e.jsxs)("h1", {
                children: [m.A.imagehostDomains, " ", t("dashboard.imagehost.domains.header.title")]
              }), (0, e.jsx)("h3", {
                children: t("dashboard.imagehost.domains.header.description")
              })]
            })
          }), (0, e.jsxs)("div", {
            className: n().domainsBody,
            children: [(0, e.jsxs)("div", {
              className: n().domainManagementContainer,
              children: [(0, e.jsxs)("div", {
                className: n().addDomainContainer,
                children: [(0, e.jsx)("h1", {
                  className: n().domainsLeftTitle,
                  children: t("dashboard.imagehost.domains.add_section.title")
                }), (0, e.jsx)("h3", {
                  className: n().domainsLeftSub,
                  children: t("dashboard.imagehost.domains.add_section.subtitle")
                }), (0, e.jsxs)("div", {
                  className: n().addDomainInfo,
                  children: [m.A.sparkles, " ", (0, e.jsx)("span", {
                    children: t("dashboard.imagehost.domains.add_section.badge_note")
                  })]
                }), (0, e.jsxs)("div", {
                  className: n().domainsFormBlock,
                  children: [(0, e.jsx)(p.A, {
                    id: "domainHost",
                    icon: m.A.link,
                    placeholder: t("dashboard.imagehost.domains.form.placeholder"),
                    value: Z,
                    maxLength: 253,
                    onChange: s => q(s.target.value),
                    featureName: t("dashboard.imagehost.domains.form.domain_label")
                  }), (0, e.jsx)(u.A, {
                    id: "domainVisibilityHelp",
                    featureName: t("dashboard.imagehost.domains.form.visibility_label"),
                    helpDescription: t("dashboard.imagehost.domains.form.visibility_help"),
                    element: (0, e.jsx)(h.A, {
                      id: "domainVisibility",
                      icon: m.A.visibility,
                      placeholder: t("dashboard.imagehost.domains.form.visibility_placeholder"),
                      value: K,
                      onChangeFunction: s => U(s),
                      data: [{
                        value: "private",
                        label: t("dashboard.imagehost.domains.visibility.private")
                      }, {
                        value: "public",
                        label: t("dashboard.imagehost.domains.visibility.public")
                      }]
                    })
                  }), (0, e.jsxs)("span", {
                    className: n().addDomainButton,
                    onClick: async () => {
                      if (!Z.trim()) return c.oR.error(t("dashboard.imagehost.domains.notifications.domain_required"));
                      if (!/^(?=.{1,253}$)(?!-)[A-Za-z0-9-]{1,63}(?<!-)(\.(?!-)[A-Za-z0-9-]{1,63}(?<!-))+\.?$/.test(Z)) return c.oR.error(t("dashboard.imagehost.domains.notifications.domain_invalid"));
                      W(!0);
                      let s = await fetch(`${x}/api/dashboard/imagehost/domains/add`, {
                          method: "POST",
                          headers: {
                            "Content-Type": "application/json"
                          },
                          body: JSON.stringify({
                            host: Z.trim(),
                            visibility: K
                          })
                        }),
                        a = await s.json();
                      if (a?.unsupportedDns) {
                        Y("unsupportedDns"), sa(Z.trim()), Q(!0), W(!1);
                        return
                      }
                      s.ok ? (c.oR.success(t("dashboard.imagehost.domains.notifications.domain_added")), sr(), q(""), U("public"), sn({
                        hostname: a.hostname,
                        cfManaged: a.cf,
                        records: a.dnsRecords
                      }), Y("dnsSetup"), Q(!0)) : c.oR.error(a.error), W(!1)
                    },
                    children: [z ? m.A.loading : m.A.addSign, " ", z ? t("dashboard.imagehost.domains.form.adding") : t("dashboard.imagehost.domains.form.add_button")]
                  }), st && !M && (0, e.jsxs)("div", {
                    className: n().pendingDomainsAlert,
                    children: [m.A.alert, " ", t("dashboard.imagehost.domains.add_section.pending_alert")]
                  })]
                })]
              }), (0, e.jsxs)("div", {
                className: n().myDomainsContainer,
                children: [(0, e.jsx)("h1", {
                  className: n().domainsLeftTitle,
                  children: t("dashboard.imagehost.domains.my_domains.title", {
                    count: T.length
                  })
                }), (0, e.jsx)("h3", {
                  className: n().domainsLeftSub,
                  children: t("dashboard.imagehost.domains.my_domains.subtitle")
                }), (0, e.jsxs)("div", {
                  className: n().domainsList,
                  children: [M && (0, e.jsx)("div", {
                    className: n().domainsLoading,
                    children: m.A.loading
                  }), !M && 0 === T.length && (0, e.jsx)("div", {
                    className: n().domainsEmpty,
                    children: t("dashboard.imagehost.domains.my_domains.empty")
                  }), !M && T.map(s => {
                    var a;
                    return (0, e.jsxs)("div", {
                      className: n().domainCard,
                      children: [(0, e.jsxs)("div", {
                        className: n().domainCardLeft,
                        children: [(0, e.jsxs)("div", {
                          className: n().domainCardHeader,
                          children: [(0, e.jsxs)("div", {
                            className: n().domainCardTop,
                            children: [(0, e.jsx)("span", {
                              className: n().domainNameList,
                              children: s.domain
                            }), (0, e.jsxs)("div", {
                              className: n().domainTagsWrapper,
                              children: [(0, e.jsx)("span", {
                                className: `${n().domainStatus} ${"active"===s.status&&"active"===s.sslStatus?n().active:n().pending}`,
                                children: "active" !== (a = s).status ? t({
                                  pending: "dashboard.imagehost.domains.status.hostname.pending",
                                  active: "dashboard.imagehost.domains.status.hostname.active",
                                  active_redeploying: "dashboard.imagehost.domains.status.hostname.redeploying",
                                  blocked: "dashboard.imagehost.domains.status.hostname.blocked",
                                  moved: "dashboard.imagehost.domains.status.hostname.moved",
                                  deleted: "dashboard.imagehost.domains.status.hostname.deleted"
                                } [a.status] || "dashboard.imagehost.domains.status.hostname.unknown") : "active" !== a.sslStatus ? t({
                                  initializing: "dashboard.imagehost.domains.status.ssl.initializing",
                                  pending_validation: "dashboard.imagehost.domains.status.ssl.pending_validation",
                                  pending_issuance: "dashboard.imagehost.domains.status.ssl.pending_issuance",
                                  pending_deployment: "dashboard.imagehost.domains.status.ssl.pending_deployment",
                                  active: "dashboard.imagehost.domains.status.ssl.active",
                                  pending_cleanup: "dashboard.imagehost.domains.status.ssl.pending_cleanup",
                                  holding_deployment: "dashboard.imagehost.domains.status.ssl.holding_deployment",
                                  deactivating: "dashboard.imagehost.domains.status.ssl.deactivating",
                                  inactive: "dashboard.imagehost.domains.status.ssl.inactive",
                                  expired: "dashboard.imagehost.domains.status.ssl.expired"
                                } [a.sslStatus] || "dashboard.imagehost.domains.status.ssl.unknown") : t("dashboard.imagehost.domains.status.active")
                              }), "active" === s.status && "active" === s.sslStatus && (0, e.jsx)("span", {
                                className: n().usageCountBadge,
                                children: t(y(f, "dashboard.imagehost.domains.my_domains.usage_badge", s.usageCount), {
                                  count: s.usageCount
                                })
                              }), (0, e.jsx)("span", {
                                className: n().visibilityBadge,
                                children: "public" === s.visibility ? t("dashboard.imagehost.domains.visibility.public") : t("dashboard.imagehost.domains.visibility.private")
                              })]
                            })]
                          }), "active" === s.status && "active" === s.sslStatus && (0, e.jsxs)("div", {
                            className: n().domainActions,
                            children: [(0, e.jsx)("span", {
                              onClick: () => sc(s.domain),
                              children: m.A.applyDomain
                            }), (0, e.jsx)("span", {
                              onClick: () => {
                                se({
                                  hostname: s.domain,
                                  currentVisibility: s.visibility
                                }), Y("domainVisibility"), Q(!0)
                              },
                              children: m.A.visibility
                            }), (0, e.jsx)("span", {
                              onClick: () => sh(s.domain),
                              children: m.A.deleteDomain
                            })]
                          })]
                        }), (0, e.jsx)("span", {
                          className: n().domainInfo,
                          children: t("dashboard.imagehost.domains.my_domains.added_on", {
                            date: new Date(1e3 * s.createdAt).toLocaleDateString()
                          })
                        })]
                      }), ("active" !== s.status || "active" !== s.sslStatus) && (0, e.jsxs)("div", {
                        className: n().domainCardActions,
                        children: [(0, e.jsxs)("span", {
                          className: n().domainDnsSetupButton,
                          onClick: () => {
                            sn({
                              hostname: s.domain,
                              cfManaged: s.cfManaged,
                              records: s.dnsRecords
                            }), Y("dnsSetup"), Q(!0)
                          },
                          children: [m.A.dnsSetup, " ", t("dashboard.imagehost.domains.my_domains.open_dns")]
                        }), (0, e.jsx)("span", {
                          className: n().domainDeleteButton,
                          onClick: () => sh(s.domain),
                          children: m.A.deleteDomain
                        })]
                      })]
                    }, s.id)
                  })]
                })]
              })]
            }), (0, e.jsxs)("div", {
              className: n().domainsListContainer,
              children: [(0, e.jsxs)("div", {
                className: n().domainsListHeader,
                children: [(0, e.jsx)("h1", {
                  children: t("dashboard.imagehost.domains.community.title")
                }), (0, e.jsx)("h3", {
                  children: t(y(f, "dashboard.imagehost.domains.community.subtitle", S.total + 1), {
                    count: S.total + 1
                  })
                })]
              }), (0, e.jsx)("div", {
                className: n().domainsControls,
                children: (0, e.jsxs)("div", {
                  className: n().searchInputWrapper,
                  children: [(0, e.jsxs)("div", {
                    className: n().searchInputContainer,
                    children: [(0, e.jsx)("input", {
                      type: "text",
                      className: n().searchInput,
                      style: {
                        paddingRight: "" !== E ? "40px" : "15px"
                      },
                      value: E,
                      onKeyDown: s => "Enter" === s.key && void(I(1), sm()),
                      onChange: s => F(s.target.value.trim()),
                      placeholder: t("dashboard.imagehost.domains.community.search_placeholder")
                    }), "" !== E && (0, e.jsx)("span", {
                      className: n().removeSearchButton,
                      onClick: () => F(""),
                      children: m.A.removeSearch
                    })]
                  }), (0, e.jsx)("span", {
                    className: n().searchButton,
                    children: m.A.search
                  })]
                })
              }), (0, e.jsxs)("div", {
                className: n().domainsList,
                children: [R && (0, e.jsx)("div", {
                  className: n().domainsLoading,
                  children: m.A.loading
                }), !R && 0 === k.length && (0, e.jsx)("div", {
                  className: n().domainsEmpty,
                  children: t("dashboard.imagehost.domains.community.empty")
                }), !R && k.map(s => (0, e.jsxs)("div", {
                  className: n().domainCardList,
                  children: [(0, e.jsxs)("div", {
                    className: n().domainCardListLeft,
                    children: [(0, e.jsx)("span", {
                      className: n().domainName,
                      children: s.domain
                    }), (0, e.jsx)("div", {
                      className: n().domainTags,
                      children: "DEFAULT" !== s.id ? (0, e.jsxs)(e.Fragment, {
                        children: [(0, e.jsx)("span", {
                          children: t("dashboard.imagehost.domains.visibility.public")
                        }), (0, e.jsx)("span", {
                          children: t(y(f, "dashboard.imagehost.domains.community.usage_badge", s.usageCount), {
                            count: s.usageCount
                          })
                        })]
                      }) : (0, e.jsx)("span", {
                        children: t("dashboard.imagehost.domains.community.default_badge")
                      })
                    })]
                  }), (0, e.jsx)("span", {
                    className: `${n().applyDomainButton} ${_===s.domain?n().applied:""}`,
                    onClick: () => sc(s.domain),
                    children: _ === s.domain ? t("dashboard.imagehost.domains.community.applied") : t("dashboard.imagehost.domains.community.apply_button")
                  })]
                }, s.id))]
              }), S.totalPages > 1 && (0, e.jsx)("div", {
                className: n().paginationWrapper,
                children: (0, e.jsx)(b.A, {
                  value: H,
                  onChange: I,
                  total: S.totalPages
                })
              })]
            })]
          })]
        })
      }
    },
    57157: (s, a, i) => {
      i.d(a, {
        A: () => l
      });
      var e = i(95155),
        d = i(98241),
        o = i.n(d),
        n = i(54834),
        t = i(81576);

      function l({
        featureName: s,
        helpDescription: a,
        element: i,
        id: d
      }) {
        return (0, e.jsxs)("div", {
          className: o().featureName,
          "data-dashboard-feature-label": "string" == typeof s ? s : void 0,
          children: [(0, e.jsxs)("h1", {
            className: o().featureNameText,
            style: {
              marginBottom: "6px"
            },
            children: [s, (0, e.jsxs)(t.Ay, {
              width: "370px",
              position: "top",
              id: d,
              children: [(0, e.jsx)(t.Ay.Target, {
                children: n.A.help
              }), (0, e.jsx)(t.Ay.Dropdown, {
                children: (0, e.jsx)("div", {
                  className: o().helpDescription,
                  children: a.split("\n").map((s, a) => (0, e.jsxs)("span", {
                    children: [s, (0, e.jsx)("br", {})]
                  }, a))
                })
              })]
            })]
          }), i]
        })
      }
    }
  }
]);