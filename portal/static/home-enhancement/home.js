var ro = { exports: {} }, yi = {};
var zm;
function Kg() {
  if (zm) return yi;
  zm = 1;
  var m = /* @__PURE__ */ Symbol.for("react.transitional.element"), a = /* @__PURE__ */ Symbol.for("react.fragment");
  function f(r, c, o) {
    var h = null;
    if (o !== void 0 && (h = "" + o), c.key !== void 0 && (h = "" + c.key), "key" in c) {
      o = {};
      for (var d in c)
        d !== "key" && (o[d] = c[d]);
    } else o = c;
    return c = o.ref, {
      $$typeof: m,
      type: r,
      key: h,
      ref: c !== void 0 ? c : null,
      props: o
    };
  }
  return yi.Fragment = a, yi.jsx = f, yi.jsxs = f, yi;
}
var Am;
function Jg() {
  return Am || (Am = 1, ro.exports = Kg()), ro.exports;
}
var ha = Jg(), so = { exports: {} }, at = {}, Dm;
function Fg() {
  if (Dm) return at;
  Dm = 1;
  var m = { env: { NODE_ENV: "production" } };
  var a = /* @__PURE__ */ Symbol.for("react.transitional.element"), f = /* @__PURE__ */ Symbol.for("react.portal"), r = /* @__PURE__ */ Symbol.for("react.fragment"), c = /* @__PURE__ */ Symbol.for("react.strict_mode"), o = /* @__PURE__ */ Symbol.for("react.profiler"), h = /* @__PURE__ */ Symbol.for("react.consumer"), d = /* @__PURE__ */ Symbol.for("react.context"), v = /* @__PURE__ */ Symbol.for("react.forward_ref"), g = /* @__PURE__ */ Symbol.for("react.suspense"), y = /* @__PURE__ */ Symbol.for("react.memo"), S = /* @__PURE__ */ Symbol.for("react.lazy"), b = /* @__PURE__ */ Symbol.for("react.activity"), M = /* @__PURE__ */ Symbol.for("react.view_transition"), x = Symbol.iterator;
  function p(O) {
    return O === null || typeof O != "object" ? null : (O = x && O[x] || O["@@iterator"], typeof O == "function" ? O : null);
  }
  var U = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, B = Object.assign, q = {};
  function j(O, L, tt) {
    this.props = O, this.context = L, this.refs = q, this.updater = tt || U;
  }
  j.prototype.isReactComponent = {}, j.prototype.setState = function(O, L) {
    if (typeof O != "object" && typeof O != "function" && O != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, O, L, "setState");
  }, j.prototype.forceUpdate = function(O) {
    this.updater.enqueueForceUpdate(this, O, "forceUpdate");
  };
  function Z() {
  }
  Z.prototype = j.prototype;
  function X(O, L, tt) {
    this.props = O, this.context = L, this.refs = q, this.updater = tt || U;
  }
  var J = X.prototype = new Z();
  J.constructor = X, B(J, j.prototype), J.isPureReactComponent = !0;
  var w = Array.isArray;
  function V() {
  }
  var G = { H: null, A: null, T: null, S: null }, lt = Object.prototype.hasOwnProperty;
  function mt(O, L, tt) {
    var et = tt.ref;
    return {
      $$typeof: a,
      type: O,
      key: L,
      ref: et !== void 0 ? et : null,
      props: tt
    };
  }
  function rt(O, L) {
    return mt(O.type, L, O.props);
  }
  function yt(O) {
    return typeof O == "object" && O !== null && O.$$typeof === a;
  }
  function Ot(O) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + O.replace(/[=:]/g, function(tt) {
      return L[tt];
    });
  }
  var Ct = /\/+/g;
  function Q(O, L) {
    return typeof O == "object" && O !== null && O.key != null ? Ot("" + O.key) : L.toString(36);
  }
  function W(O) {
    switch (O.status) {
      case "fulfilled":
        return O.value;
      case "rejected":
        throw O.reason;
      default:
        switch (typeof O.status == "string" ? O.then(V, V) : (O.status = "pending", O.then(
          function(L) {
            O.status === "pending" && (O.status = "fulfilled", O.value = L);
          },
          function(L) {
            O.status === "pending" && (O.status = "rejected", O.reason = L);
          }
        )), O.status) {
          case "fulfilled":
            return O.value;
          case "rejected":
            throw O.reason;
        }
    }
    throw O;
  }
  function $(O, L, tt, et, St) {
    var Tt = typeof O;
    (Tt === "undefined" || Tt === "boolean") && (O = null);
    var bt = !1;
    if (O === null) bt = !0;
    else
      switch (Tt) {
        case "bigint":
        case "string":
        case "number":
          bt = !0;
          break;
        case "object":
          switch (O.$$typeof) {
            case a:
            case f:
              bt = !0;
              break;
            case S:
              return bt = O._init, $(
                bt(O._payload),
                L,
                tt,
                et,
                St
              );
          }
      }
    if (bt)
      return St = St(O), bt = et === "" ? "." + Q(O, 0) : et, w(St) ? (tt = "", bt != null && (tt = bt.replace(Ct, "$&/") + "/"), $(St, L, tt, "", function(ql) {
        return ql;
      })) : St != null && (yt(St) && (St = rt(
        St,
        tt + (St.key == null || O && O.key === St.key ? "" : ("" + St.key).replace(
          Ct,
          "$&/"
        ) + "/") + bt
      )), L.push(St)), 1;
    bt = 0;
    var I = et === "" ? "." : et + ":";
    if (w(O))
      for (var nt = 0; nt < O.length; nt++)
        et = O[nt], Tt = I + Q(et, nt), bt += $(
          et,
          L,
          tt,
          Tt,
          St
        );
    else if (nt = p(O), typeof nt == "function")
      for (O = nt.call(O), nt = 0; !(et = O.next()).done; )
        et = et.value, Tt = I + Q(et, nt++), bt += $(
          et,
          L,
          tt,
          Tt,
          St
        );
    else if (Tt === "object") {
      if (typeof O.then == "function")
        return $(
          W(O),
          L,
          tt,
          et,
          St
        );
      throw L = String(O), Error(
        "Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(O).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return bt;
  }
  function st(O, L, tt) {
    if (O == null) return O;
    var et = [], St = 0;
    return $(O, et, "", "", function(Tt) {
      return L.call(tt, Tt, St++);
    }), et;
  }
  function zt(O) {
    if (O._status === -1) {
      var L = O._result, tt = L();
      tt.then(
        function(et) {
          (O._status === 0 || O._status === -1) && (O._status = 1, O._result = et, tt.status === void 0 && (tt.status = "fulfilled", tt.value = et));
        },
        function(et) {
          (O._status === 0 || O._status === -1) && (O._status = 2, O._result = et, tt.status === void 0 && (tt.status = "rejected", tt.reason = et));
        }
      ), O._status === -1 && (O._status = 0, O._result = tt);
    }
    if (O._status === 1) return O._result.default;
    throw O._result;
  }
  var Zt = typeof reportError == "function" ? reportError : function(O) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var L = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof O == "object" && O !== null && typeof O.message == "string" ? String(O.message) : String(O),
        error: O
      });
      if (!window.dispatchEvent(L)) return;
    } else if (typeof m == "object" && typeof m.emit == "function") {
      m.emit("uncaughtException", O);
      return;
    }
    console.error(O);
  };
  function le(O) {
    var L = G.T, tt = {};
    tt.types = L !== null ? L.types : null, G.T = tt;
    try {
      var et = O(), St = G.S;
      St !== null && St(tt, et), typeof et == "object" && et !== null && typeof et.then == "function" && et.then(V, Zt);
    } catch (Tt) {
      Zt(Tt);
    } finally {
      L !== null && tt.types !== null && (L.types = tt.types), G.T = L;
    }
  }
  function dl(O) {
    var L = G.T;
    if (L !== null) {
      var tt = L.types;
      tt === null ? L.types = [O] : tt.indexOf(O) === -1 && tt.push(O);
    } else le(dl.bind(null, O));
  }
  var Ft = {
    map: st,
    forEach: function(O, L, tt) {
      st(
        O,
        function() {
          L.apply(this, arguments);
        },
        tt
      );
    },
    count: function(O) {
      var L = 0;
      return st(O, function() {
        L++;
      }), L;
    },
    toArray: function(O) {
      return st(O, function(L) {
        return L;
      }) || [];
    },
    only: function(O) {
      if (!yt(O))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return O;
    }
  };
  return at.Activity = b, at.Children = Ft, at.Component = j, at.Fragment = r, at.Profiler = o, at.PureComponent = X, at.StrictMode = c, at.Suspense = g, at.ViewTransition = M, at.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = G, at.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(O) {
      return G.H.useMemoCache(O);
    }
  }, at.addTransitionType = dl, at.cache = function(O) {
    return function() {
      return O.apply(null, arguments);
    };
  }, at.cacheSignal = function() {
    return null;
  }, at.cloneElement = function(O, L, tt) {
    if (O == null)
      throw Error(
        "The argument must be a React element, but you passed " + O + "."
      );
    var et = B({}, O.props), St = O.key;
    if (L != null)
      for (Tt in L.key !== void 0 && (St = "" + L.key), L)
        !lt.call(L, Tt) || Tt === "key" || Tt === "__self" || Tt === "__source" || Tt === "ref" && L.ref === void 0 || (et[Tt] = L[Tt]);
    var Tt = arguments.length - 2;
    if (Tt === 1) et.children = tt;
    else if (1 < Tt) {
      for (var bt = Array(Tt), I = 0; I < Tt; I++)
        bt[I] = arguments[I + 2];
      et.children = bt;
    }
    return mt(O.type, St, et);
  }, at.createContext = function(O) {
    return O = {
      $$typeof: d,
      _currentValue: O,
      _currentValue2: O,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, O.Provider = O, O.Consumer = {
      $$typeof: h,
      _context: O
    }, O;
  }, at.createElement = function(O, L, tt) {
    var et, St = {}, Tt = null;
    if (L != null)
      for (et in L.key !== void 0 && (Tt = "" + L.key), L)
        lt.call(L, et) && et !== "key" && et !== "__self" && et !== "__source" && (St[et] = L[et]);
    var bt = arguments.length - 2;
    if (bt === 1) St.children = tt;
    else if (1 < bt) {
      for (var I = Array(bt), nt = 0; nt < bt; nt++)
        I[nt] = arguments[nt + 2];
      St.children = I;
    }
    if (O && O.defaultProps)
      for (et in bt = O.defaultProps, bt)
        St[et] === void 0 && (St[et] = bt[et]);
    return mt(O, Tt, St);
  }, at.createRef = function() {
    return { current: null };
  }, at.forwardRef = function(O) {
    return { $$typeof: v, render: O };
  }, at.isValidElement = yt, at.lazy = function(O) {
    return {
      $$typeof: S,
      _payload: { _status: -1, _result: O },
      _init: zt
    };
  }, at.memo = function(O, L) {
    return {
      $$typeof: y,
      type: O,
      compare: L === void 0 ? null : L
    };
  }, at.startTransition = le, at.unstable_useCacheRefresh = function() {
    return G.H.useCacheRefresh();
  }, at.use = function(O) {
    return G.H.use(O);
  }, at.useActionState = function(O, L, tt) {
    return G.H.useActionState(O, L, tt);
  }, at.useCallback = function(O, L) {
    return G.H.useCallback(O, L);
  }, at.useContext = function(O) {
    return G.H.useContext(O);
  }, at.useDebugValue = function() {
  }, at.useDeferredValue = function(O, L) {
    return G.H.useDeferredValue(O, L);
  }, at.useEffect = function(O, L) {
    return G.H.useEffect(O, L);
  }, at.useEffectEvent = function(O) {
    return G.H.useEffectEvent(O);
  }, at.useId = function() {
    return G.H.useId();
  }, at.useImperativeHandle = function(O, L, tt) {
    return G.H.useImperativeHandle(O, L, tt);
  }, at.useInsertionEffect = function(O, L) {
    return G.H.useInsertionEffect(O, L);
  }, at.useLayoutEffect = function(O, L) {
    return G.H.useLayoutEffect(O, L);
  }, at.useMemo = function(O, L) {
    return G.H.useMemo(O, L);
  }, at.useOptimistic = function(O, L) {
    return G.H.useOptimistic(O, L);
  }, at.useReducer = function(O, L, tt) {
    return G.H.useReducer(O, L, tt);
  }, at.useRef = function(O) {
    return G.H.useRef(O);
  }, at.useState = function(O) {
    return G.H.useState(O);
  }, at.useSyncExternalStore = function(O, L, tt) {
    return G.H.useSyncExternalStore(
      O,
      L,
      tt
    );
  }, at.useTransition = function() {
    return G.H.useTransition();
  }, at.version = "19.3.1", at;
}
var Mm;
function Bo() {
  return Mm || (Mm = 1, so.exports = Fg()), so.exports;
}
var Wg = Bo(), oo = { exports: {} }, gi = {}, ho = { exports: {} }, _o = {};
var Nm;
function kg() {
  return Nm || (Nm = 1, (function(m) {
    function a(Q, W) {
      var $ = Q.length;
      Q.push(W);
      t: for (; 0 < $; ) {
        var st = $ - 1 >>> 1, zt = Q[st];
        if (0 < c(zt, W))
          Q[st] = W, Q[$] = zt, $ = st;
        else break t;
      }
    }
    function f(Q) {
      return Q.length === 0 ? null : Q[0];
    }
    function r(Q) {
      if (Q.length === 0) return null;
      var W = Q[0], $ = Q.pop();
      if ($ !== W) {
        Q[0] = $;
        t: for (var st = 0, zt = Q.length, Zt = zt >>> 1; st < Zt; ) {
          var le = 2 * (st + 1) - 1, dl = Q[le], Ft = le + 1, O = Q[Ft];
          if (0 > c(dl, $))
            Ft < zt && 0 > c(O, dl) ? (Q[st] = O, Q[Ft] = $, st = Ft) : (Q[st] = dl, Q[le] = $, st = le);
          else if (Ft < zt && 0 > c(O, $))
            Q[st] = O, Q[Ft] = $, st = Ft;
          else break t;
        }
      }
      return W;
    }
    function c(Q, W) {
      var $ = Q.sortIndex - W.sortIndex;
      return $ !== 0 ? $ : Q.id - W.id;
    }
    if (m.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var o = performance;
      m.unstable_now = function() {
        return o.now();
      };
    } else {
      var h = Date, d = h.now();
      m.unstable_now = function() {
        return h.now() - d;
      };
    }
    var v = [], g = [], y = 1, S = null, b = 3, M = !1, x = !1, p = !1, U = !1, B = typeof setTimeout == "function" ? setTimeout : null, q = typeof clearTimeout == "function" ? clearTimeout : null, j = typeof setImmediate < "u" ? setImmediate : null;
    function Z(Q) {
      for (var W = f(g); W !== null; ) {
        if (W.callback === null) r(g);
        else if (W.startTime <= Q)
          r(g), W.sortIndex = W.expirationTime, a(v, W);
        else break;
        W = f(g);
      }
    }
    function X(Q) {
      if (p = !1, Z(Q), !x)
        if (f(v) !== null)
          x = !0, J || (J = !0, rt());
        else {
          var W = f(g);
          W !== null && Ct(X, W.startTime - Q);
        }
    }
    var J = !1, w = -1, V = 5, G = -1;
    function lt() {
      return U ? !0 : !(m.unstable_now() - G < V);
    }
    function mt() {
      if (U = !1, J) {
        var Q = m.unstable_now();
        G = Q;
        var W = !0;
        try {
          t: {
            x = !1, p && (p = !1, q(w), w = -1), M = !0;
            var $ = b;
            try {
              e: {
                for (Z(Q), S = f(v); S !== null && !(S.expirationTime > Q && lt()); ) {
                  var st = S.callback;
                  if (typeof st == "function") {
                    S.callback = null, b = S.priorityLevel;
                    var zt = st(
                      S.expirationTime <= Q
                    );
                    if (Q = m.unstable_now(), typeof zt == "function") {
                      S.callback = zt, Z(Q), W = !0;
                      break e;
                    }
                    S === f(v) && r(v), Z(Q);
                  } else r(v);
                  S = f(v);
                }
                if (S !== null) W = !0;
                else {
                  var Zt = f(g);
                  Zt !== null && Ct(
                    X,
                    Zt.startTime - Q
                  ), W = !1;
                }
              }
              break t;
            } finally {
              S = null, b = $, M = !1;
            }
            W = void 0;
          }
        } finally {
          W ? rt() : J = !1;
        }
      }
    }
    var rt;
    if (typeof j == "function")
      rt = function() {
        j(mt);
      };
    else if (typeof MessageChannel < "u") {
      var yt = new MessageChannel(), Ot = yt.port2;
      yt.port1.onmessage = mt, rt = function() {
        Ot.postMessage(null);
      };
    } else
      rt = function() {
        B(mt, 0);
      };
    function Ct(Q, W) {
      w = B(function() {
        Q(m.unstable_now());
      }, W);
    }
    m.unstable_IdlePriority = 5, m.unstable_ImmediatePriority = 1, m.unstable_LowPriority = 4, m.unstable_NormalPriority = 3, m.unstable_Profiling = null, m.unstable_UserBlockingPriority = 2, m.unstable_cancelCallback = function(Q) {
      Q.callback = null;
    }, m.unstable_forceFrameRate = function(Q) {
      0 > Q || 125 < Q ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : V = 0 < Q ? Math.floor(1e3 / Q) : 5;
    }, m.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, m.unstable_next = function(Q) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var W = 3;
          break;
        default:
          W = b;
      }
      var $ = b;
      b = W;
      try {
        return Q();
      } finally {
        b = $;
      }
    }, m.unstable_requestPaint = function() {
      U = !0;
    }, m.unstable_runWithPriority = function(Q, W) {
      switch (Q) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Q = 3;
      }
      var $ = b;
      b = Q;
      try {
        return W();
      } finally {
        b = $;
      }
    }, m.unstable_scheduleCallback = function(Q, W, $) {
      var st = m.unstable_now();
      switch (typeof $ == "object" && $ !== null ? ($ = $.delay, $ = typeof $ == "number" && 0 < $ ? st + $ : st) : $ = st, Q) {
        case 1:
          var zt = -1;
          break;
        case 2:
          zt = 250;
          break;
        case 5:
          zt = 1073741823;
          break;
        case 4:
          zt = 1e4;
          break;
        default:
          zt = 5e3;
      }
      return zt = $ + zt, Q = {
        id: y++,
        callback: W,
        priorityLevel: Q,
        startTime: $,
        expirationTime: zt,
        sortIndex: -1
      }, $ > st ? (Q.sortIndex = $, a(g, Q), f(v) === null && Q === f(g) && (p ? (q(w), w = -1) : p = !0, Ct(X, $ - st))) : (Q.sortIndex = zt, a(v, Q), x || M || (x = !0, J || (J = !0, rt()))), Q;
    }, m.unstable_shouldYield = lt, m.unstable_wrapCallback = function(Q) {
      var W = b;
      return function() {
        var $ = b;
        b = W;
        try {
          return Q.apply(this, arguments);
        } finally {
          b = $;
        }
      };
    };
  })(_o)), _o;
}
var Cm;
function $g() {
  return Cm || (Cm = 1, ho.exports = kg()), ho.exports;
}
var mo = { exports: {} }, ve = {};
var Rm;
function Ig() {
  if (Rm) return ve;
  Rm = 1;
  var m = Bo();
  function a(y) {
    var S = "https://react.dev/errors/" + y;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        S += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + y + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function f() {
  }
  var r = {
    d: {
      f,
      r: function() {
        throw Error(a(522));
      },
      D: f,
      C: f,
      L: f,
      m: f,
      X: f,
      S: f,
      M: f
    },
    p: 0,
    findDOMNode: null
  }, c = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.recoverable"), h = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function d(y, S, b) {
    var M = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: M == null ? null : M === h ? h : "" + M,
      children: y,
      containerInfo: S,
      implementation: b
    };
  }
  var v = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function g(y, S) {
    if (y === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return ve.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, ve.browser = function(y) {
    return { $$typeof: o, _reason: y };
  }, ve.createPortal = function(y, S) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(a(299));
    return d(y, S, null, b);
  }, ve.flushSync = function(y) {
    var S = v.T, b = r.p;
    try {
      if (v.T = null, r.p = 2, y) return y();
    } finally {
      v.T = S, r.p = b, r.d.f();
    }
  }, ve.preconnect = function(y, S) {
    typeof y == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, r.d.C(y, S));
  }, ve.prefetchDNS = function(y) {
    typeof y == "string" && r.d.D(y);
  }, ve.preinit = function(y, S) {
    if (typeof y == "string" && S && typeof S.as == "string") {
      var b = S.as, M = g(b, S.crossOrigin), x = typeof S.integrity == "string" ? S.integrity : void 0, p = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      b === "style" ? r.d.S(
        y,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: M,
          integrity: x,
          fetchPriority: p
        }
      ) : b === "script" && r.d.X(y, {
        crossOrigin: M,
        integrity: x,
        fetchPriority: p,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, ve.preinitModule = function(y, S) {
    if (typeof y == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var b = g(
            S.as,
            S.crossOrigin
          );
          r.d.M(y, {
            crossOrigin: b,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && r.d.M(y);
  }, ve.preload = function(y, S) {
    if (typeof y == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var b = S.as, M = g(b, S.crossOrigin);
      r.d.L(y, b, {
        crossOrigin: M,
        integrity: typeof S.integrity == "string" ? S.integrity : void 0,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0,
        type: typeof S.type == "string" ? S.type : void 0,
        fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0,
        referrerPolicy: typeof S.referrerPolicy == "string" ? S.referrerPolicy : void 0,
        imageSrcSet: typeof S.imageSrcSet == "string" ? S.imageSrcSet : void 0,
        imageSizes: typeof S.imageSizes == "string" ? S.imageSizes : void 0,
        media: typeof S.media == "string" ? S.media : void 0
      });
    }
  }, ve.preloadModule = function(y, S) {
    if (typeof y == "string")
      if (S) {
        var b = g(S.as, S.crossOrigin);
        r.d.m(y, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: b,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else r.d.m(y);
  }, ve.requestFormReset = function(y) {
    r.d.r(y);
  }, ve.unstable_batchedUpdates = function(y, S) {
    return y(S);
  }, ve.useFormState = function(y, S, b) {
    return v.H.useFormState(y, S, b);
  }, ve.useFormStatus = function() {
    return v.H.useHostTransitionStatus();
  }, ve.version = "19.3.1", ve;
}
var xm;
function Pg() {
  if (xm) return mo.exports;
  xm = 1;
  function m() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(m);
      } catch (a) {
        console.error(a);
      }
  }
  return m(), mo.exports = Ig(), mo.exports;
}
var Um;
function tS() {
  if (Um) return gi;
  Um = 1;
  var m = { env: { NODE_ENV: "production" } };
  var a = $g(), f = Bo(), r = Pg();
  function c(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function o(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function h(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function d(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function v(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function g(t) {
    if (h(t) !== t)
      throw Error(c(188));
  }
  function y(t) {
    var e = t.alternate;
    if (!e) {
      if (e = h(t), e === null) throw Error(c(188));
      return e !== t ? null : t;
    }
    for (var l = t, u = e; ; ) {
      var n = l.return;
      if (n === null) break;
      var i = n.alternate;
      if (i === null) {
        if (u = n.return, u !== null) {
          l = u;
          continue;
        }
        break;
      }
      if (n.child === i.child) {
        for (i = n.child; i; ) {
          if (i === l) return g(n), t;
          if (i === u) return g(n), e;
          i = i.sibling;
        }
        throw Error(c(188));
      }
      if (l.return !== u.return) l = n, u = i;
      else {
        for (var s = !1, _ = n.child; _; ) {
          if (_ === l) {
            s = !0, l = n, u = i;
            break;
          }
          if (_ === u) {
            s = !0, u = n, l = i;
            break;
          }
          _ = _.sibling;
        }
        if (!s) {
          for (_ = i.child; _; ) {
            if (_ === l) {
              s = !0, l = i, u = n;
              break;
            }
            if (_ === u) {
              s = !0, u = i, l = n;
              break;
            }
            _ = _.sibling;
          }
          if (!s) throw Error(c(189));
        }
      }
      if (l.alternate !== u) throw Error(c(190));
    }
    if (l.tag !== 3) throw Error(c(188));
    return l.stateNode.current === l ? t : e;
  }
  function S(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = S(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function b(t, e, l, u, n, i) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, u, n, i) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && b(
        t.child,
        e,
        l,
        u,
        n,
        i
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function M(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function x(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function p(t) {
    var e = [null, null], l = M(t);
    return l === null || U(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function U(t, e, l, u) {
    for (; l !== null; ) {
      if (l === e) u.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (u.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && U(
        t,
        e,
        l.child,
        u
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function B(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(c(559));
    }
  }
  var q = null, j = null;
  function Z(t, e, l) {
    return t === l ? !0 : t === e ? (q = t, !0) : !1;
  }
  function X(t, e, l) {
    return t === l ? (j = t, !1) : t === e ? (j !== null && (q = t), !0) : !1;
  }
  function J(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function w(t, e, l) {
    for (var u = 0, n = t; n; n = l(n)) u++;
    n = 0;
    for (var i = e; i; i = l(i)) n++;
    for (; 0 < u - n; ) t = l(t), u--;
    for (; 0 < n - u; ) e = l(e), n--;
    for (; u--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var V = Object.assign, G = /* @__PURE__ */ Symbol.for("react.element"), lt = /* @__PURE__ */ Symbol.for("react.transitional.element"), mt = /* @__PURE__ */ Symbol.for("react.portal"), rt = /* @__PURE__ */ Symbol.for("react.fragment"), yt = /* @__PURE__ */ Symbol.for("react.strict_mode"), Ot = /* @__PURE__ */ Symbol.for("react.profiler"), Ct = /* @__PURE__ */ Symbol.for("react.consumer"), Q = /* @__PURE__ */ Symbol.for("react.context"), W = /* @__PURE__ */ Symbol.for("react.forward_ref"), $ = /* @__PURE__ */ Symbol.for("react.suspense"), st = /* @__PURE__ */ Symbol.for("react.suspense_list"), zt = /* @__PURE__ */ Symbol.for("react.memo"), Zt = /* @__PURE__ */ Symbol.for("react.lazy"), le = /* @__PURE__ */ Symbol.for("react.activity"), dl = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), Ft = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), O = /* @__PURE__ */ Symbol.for("react.view_transition"), L = /* @__PURE__ */ Symbol.for("react.recoverable"), tt = Symbol.iterator;
  function et(t) {
    return t === null || typeof t != "object" ? null : (t = tt && t[tt] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var St = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Tt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === St ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case rt:
        return "Fragment";
      case Ot:
        return "Profiler";
      case yt:
        return "StrictMode";
      case $:
        return "Suspense";
      case st:
        return "SuspenseList";
      case le:
        return "Activity";
      case O:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case mt:
          return "Portal";
        case Q:
          return t.displayName || "Context";
        case Ct:
          return (t._context.displayName || "Context") + ".Consumer";
        case W:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case zt:
          return e = t.displayName || null, e !== null ? e : Tt(t.type) || "Memo";
        case Zt:
          e = t._payload, t = t._init;
          try {
            return Tt(t(e));
          } catch {
          }
      }
    return null;
  }
  var bt = Array.isArray, I = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, nt = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ql = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Mc = [], Tn = -1;
  function Tl(t) {
    return { current: t };
  }
  function re(t) {
    0 > Tn || (t.current = Mc[Tn], Mc[Tn] = null, Tn--);
  }
  function Yt(t, e) {
    Tn++, Mc[Tn] = t.current, t.current = e;
  }
  var pl = Tl(null), Ea = Tl(null), uu = Tl(null), Yi = Tl(null);
  function Bi(t, e) {
    switch (Yt(uu, e), Yt(Ea, t), Yt(pl, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? H_(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = H_(e), t = Y_(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    re(pl), Yt(pl, t);
  }
  function pn() {
    re(pl), re(Ea), re(uu);
  }
  function Nc(t) {
    var e = t.memoizedState;
    e !== null && (ca._currentValue = e.memoizedState, Yt(Yi, t)), e = pl.current;
    var l = Y_(e, t.type);
    e !== l && (Yt(Ea, t), Yt(pl, l));
  }
  function qi(t) {
    Ea.current === t && (re(pl), re(Ea)), Yi.current === t && (re(Yi), ca._currentValue = ql);
  }
  var Cc, eh;
  function nu(t) {
    if (Cc === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        Cc = e && e[1] || "", eh = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Cc + t + eh;
  }
  var Rc = !1;
  function xc(t, e) {
    if (!t || Rc) return "";
    Rc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var u = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var Y = function() {
                throw Error();
              };
              if (Object.defineProperty(Y.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(Y, []);
                } catch (K) {
                  var z = K;
                }
                Reflect.construct(t, [], Y);
              } else {
                try {
                  Y.call();
                } catch (K) {
                  z = K;
                }
                Y = !1;
                try {
                  var C = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), Y = !0, new t();
                } finally {
                  Y && (C !== void 0 ? Object.defineProperty(t.prototype, "props", C) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (K) {
                z = K;
              }
              (Y = t()) && typeof Y.catch == "function" && Y.catch(function() {
              });
            }
          } catch (K) {
            if (K && z && typeof K.stack == "string")
              return [K.stack, z.stack];
          }
          return [null, null];
        }
      };
      u.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        u.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        u.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var i = u.DetermineComponentFrameRoot(), s = i[0], _ = i[1];
      if (s && _) {
        var T = s.split(`
`), D = _.split(`
`);
        for (n = u = 0; u < T.length && !T[u].includes("DetermineComponentFrameRoot"); )
          u++;
        for (; n < D.length && !D[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (u === T.length || n === D.length)
          for (u = T.length - 1, n = D.length - 1; 1 <= u && 0 <= n && T[u] !== D[n]; )
            n--;
        for (; 1 <= u && 0 <= n; u--, n--)
          if (T[u] !== D[n]) {
            if (u !== 1 || n !== 1)
              do
                if (u--, n--, 0 > n || T[u] !== D[n]) {
                  var R = `
` + T[u].replace(" at new ", " at ");
                  return t.displayName && R.includes("<anonymous>") && (R = R.replace("<anonymous>", t.displayName)), R;
                }
              while (1 <= u && 0 <= n);
            break;
          }
      }
    } finally {
      Rc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? nu(l) : "";
  }
  function kv(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return nu(t.type);
      case 16:
        return nu("Lazy");
      case 13:
        return t.child !== e && e !== null ? nu("Suspense Fallback") : nu("Suspense");
      case 19:
        return nu("SuspenseList");
      case 0:
      case 15:
        return xc(t.type, !1);
      case 11:
        return xc(t.type.render, !1);
      case 1:
        return xc(t.type, !0);
      case 31:
        return nu("Activity");
      case 30:
        return nu("ViewTransition");
      default:
        return "";
    }
  }
  function lh(t) {
    try {
      var e = "", l = null;
      do
        e += kv(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (u) {
      return `
Error generating stack: ` + u.message + `
` + u.stack;
    }
  }
  var Uc = Object.prototype.hasOwnProperty, Hc = a.unstable_scheduleCallback, Yc = a.unstable_cancelCallback, $v = a.unstable_shouldYield, Iv = a.unstable_requestPaint, qe = a.unstable_now, Pv = a.unstable_getCurrentPriorityLevel, uh = a.unstable_ImmediatePriority, nh = a.unstable_UserBlockingPriority, Gi = a.unstable_NormalPriority, t1 = a.unstable_LowPriority, ah = a.unstable_IdlePriority, e1 = a.log, l1 = a.unstable_setDisableYieldValue, Oa = null, Ge = null;
  function au(t) {
    if (typeof e1 == "function" && l1(t), Ge && typeof Ge.setStrictMode == "function")
      try {
        Ge.setStrictMode(Oa, t);
      } catch {
      }
  }
  var Xe = Math.clz32 ? Math.clz32 : a1, u1 = Math.log, n1 = Math.LN2;
  function a1(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (u1(t) / n1 | 0) | 0;
  }
  var Xi = 256, Vi = 262144, Qi = 4194304;
  function Qu(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function ji(t, e, l) {
    var u = t.pendingLanes;
    if (u === 0) return 0;
    var n = 0, i = t.suspendedLanes, s = t.pingedLanes;
    t = t.warmLanes;
    var _ = u & 134217727;
    return _ !== 0 ? (u = _ & ~i, u !== 0 ? n = Qu(u) : (s &= _, s !== 0 ? n = Qu(s) : l || (l = _ & ~t, l !== 0 && (n = Qu(l))))) : (_ = u & ~i, _ !== 0 ? n = Qu(_) : s !== 0 ? n = Qu(s) : l || (l = u & ~t, l !== 0 && (n = Qu(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & i) === 0 && (i = n & -n, l = e & -e, i >= l || i === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function za(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function ih(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var u = 31 - Xe(l), n = 1 << u;
        e |= t[u], l &= ~n;
      }
    return e;
  }
  function i1(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function fh() {
    var t = Qi;
    return Qi <<= 1, (Qi & 62914560) === 0 && (Qi = 4194304), t;
  }
  function Bc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Aa(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function f1(t, e, l, u, n, i) {
    var s = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var _ = t.entanglements, T = t.expirationTimes, D = t.hiddenUpdates;
    for (l = s & ~l; 0 < l; ) {
      var R = 31 - Xe(l), Y = 1 << R;
      _[R] = 0, T[R] = -1;
      var z = D[R];
      if (z !== null)
        for (D[R] = null, R = 0; R < z.length; R++) {
          var C = z[R];
          C !== null && (C.lane &= -536870913);
        }
      l &= ~Y;
    }
    u !== 0 && ch(t, u, 0), i !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(s & ~e));
  }
  function ch(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var u = 31 - Xe(e);
    t.entangledLanes |= e, t.entanglements[u] = t.entanglements[u] | 1073741824 | l & 261930;
  }
  function rh(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var u = 31 - Xe(l), n = 1 << u;
      n & e | t[u] & e && (t[u] |= e), l &= ~n;
    }
  }
  function sh(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : qc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function qc(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Gc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function oh() {
    var t = nt.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : gm(t.type));
  }
  function hh(t, e) {
    var l = nt.p;
    try {
      return nt.p = t, e();
    } finally {
      nt.p = l;
    }
  }
  var Gl = Math.random().toString(36).slice(2), se = "__reactFiber$" + Gl, ze = "__reactProps$" + Gl, bn = "__reactContainer$" + Gl, dh = "__reactEvents$" + Gl, c1 = "__reactListeners$" + Gl, r1 = "__reactHandles$" + Gl, _h = "__reactResources$" + Gl, Da = "__reactMarker$" + Gl, Li = "__reactLoad$" + Gl;
  function Zi(t) {
    delete t[se], delete t[ze], delete t[c1], delete t[r1];
  }
  function ju(t) {
    var e;
    if (e = t[se]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[bn] || l[se]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = I_(t); t !== null; ) {
            if (l = t[se]) return l;
            t = I_(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function En(t) {
    if (t = t[se] || t[bn]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Ma(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(c(33));
  }
  function On(t) {
    var e = t[_h];
    return e || (e = t[_h] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function ne(t) {
    t[Da] = !0;
  }
  function mh(t) {
    t[Li] = void 0;
  }
  var vh = /* @__PURE__ */ new Set(), yh = {};
  function Lu(t, e) {
    zn(t, e), zn(t + "Capture", e);
  }
  function zn(t, e) {
    for (yh[t] = e, t = 0; t < e.length; t++)
      vh.add(e[t]);
  }
  var s1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), gh = {}, Sh = {};
  function o1(t) {
    return Uc.call(Sh, t) ? !0 : Uc.call(gh, t) ? !1 : s1.test(t) ? Sh[t] = !0 : (gh[t] = !0, !1);
  }
  var pt = !1;
  function Th() {
    var t = pt;
    return pt = !1, t;
  }
  function wi(t, e, l) {
    if (o1(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var u = e.toLowerCase().slice(0, 5);
            if (u !== "data-" && u !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, l);
      }
  }
  function Ki(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, l);
    }
  }
  function Xl(t, e, l, u) {
    if (u === null) t.removeAttribute(l);
    else {
      switch (typeof u) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, u);
    }
  }
  function Ve(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function ph(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function h1(t, e, l) {
    var u = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof u < "u" && typeof u.get == "function" && typeof u.set == "function") {
      var n = u.get, i = u.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(s) {
          l = "" + s, i.call(this, s);
        }
      }), Object.defineProperty(t, e, {
        enumerable: u.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(s) {
          l = "" + s;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function Xc(t) {
    if (!t._valueTracker) {
      var e = ph(t) ? "checked" : "value";
      t._valueTracker = h1(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function bh(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), u = "";
    return t && (u = ph(t) ? t.checked ? "true" : "false" : t.value), t = u, t !== l ? (e.setValue(t), !0) : !1;
  }
  var d1 = /[\n"\\]/g;
  function el(t) {
    return t.replace(
      d1,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Vc(t, e, l, u, n, i, s, _) {
    t.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? t.type = s : t.removeAttribute("type"), e != null ? s === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ve(e)) : t.value !== "" + Ve(e) && (t.value = "" + Ve(e)) : s !== "submit" && s !== "reset" || t.removeAttribute("value"), e != null ? s === "number" && t.value == e ? Qc(t, Ve(t.value)) : Qc(t, Ve(e)) : l != null ? Qc(t, Ve(l)) : u != null && t.removeAttribute("value"), n == null && i != null && (t.defaultChecked = !!i), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), _ != null && typeof _ != "function" && typeof _ != "symbol" && typeof _ != "boolean" ? t.name = "" + Ve(_) : t.removeAttribute("name");
  }
  function Eh(t, e, l, u, n, i, s, _) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        Xc(t);
        return;
      }
      l = l != null ? "" + Ve(l) : "", e = e != null ? "" + Ve(e) : l, _ || e === t.value || (t.value = e), t.defaultValue = e;
    }
    u = u ?? n, u = typeof u != "function" && typeof u != "symbol" && !!u, t.checked = _ ? t.checked : !!u, t.defaultChecked = !!u, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (t.name = s), Xc(t);
  }
  function Qc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function An(t, e, l, u) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < l.length; n++)
        e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        n = e.hasOwnProperty("$" + t[l].value), t[l].selected !== n && (t[l].selected = n), n && u && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + Ve(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, u && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Oh(t, e, l) {
    if (e != null && (e = "" + Ve(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Ve(l) : "";
  }
  function zh(t, e, l, u) {
    if (e == null) {
      if (u != null) {
        if (l != null) throw Error(c(92));
        if (bt(u)) {
          if (1 < u.length) throw Error(c(93));
          u = u[0];
        }
        l = u;
      }
      l == null && (l = ""), e = l;
    }
    l = Ve(e), t.defaultValue = l, u = t.textContent, u === l && u !== "" && u !== null && (t.value = u), Xc(t);
  }
  function Dn(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var _1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Ah(t, e, l) {
    var u = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? u ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : u ? t.setProperty(e, l) : typeof l != "number" || l === 0 || _1.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Dh(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(c(62));
    if (t = t.style, l != null) {
      for (var u in l)
        !l.hasOwnProperty(u) || e != null && e.hasOwnProperty(u) || (u.indexOf("--") === 0 ? t.setProperty(u, "") : u === "float" ? t.cssFloat = "" : t[u] = "", pt = !0);
      for (var n in e)
        u = e[n], e.hasOwnProperty(n) && l[n] !== u && (Ah(t, n, u), pt = !0);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && Ah(t, i, e[i]);
  }
  function jc(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var m1 = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), v1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ji(t) {
    return v1.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function bl() {
  }
  var Lc = null;
  function Zc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Mn = null, Nn = null;
  function Mh(t) {
    var e = En(t);
    if (e && (t = e.stateNode)) {
      var l = t[ze] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (Vc(
            t,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), e = l.name, l.type === "radio" && e != null) {
            for (l = t; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + el(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var u = l[e];
              if (u !== t && u.form === t.form) {
                var n = u[ze] || null;
                if (!n) throw Error(c(90));
                Vc(
                  u,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (e = 0; e < l.length; e++)
              u = l[e], u.form === t.form && bh(u);
          }
          break t;
        case "textarea":
          Oh(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && An(t, !!l.multiple, e, !1);
      }
    }
  }
  var wc = !1;
  function Nh(t, e, l) {
    if (wc) return t(e, l);
    wc = !0;
    try {
      var u = t(e);
      return u;
    } finally {
      if (wc = !1, (Mn !== null || Nn !== null) && (Ff(), Mn && (e = Mn, t = Nn, Nn = Mn = null, Mh(e), t)))
        for (e = 0; e < t.length; e++) Mh(t[e]);
    }
  }
  function Na(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var u = l[ze] || null;
    if (u === null) return null;
    l = u[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (u = !u.disabled) || (t = t.type, u = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !u;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function")
      throw Error(
        c(231, e, typeof l)
      );
    return l;
  }
  var Vl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Kc = !1;
  if (Vl)
    try {
      var Ca = {};
      Object.defineProperty(Ca, "passive", {
        get: function() {
          Kc = !0;
        }
      }), window.addEventListener("test", Ca, Ca), window.removeEventListener("test", Ca, Ca);
    } catch {
      Kc = !1;
    }
  var iu = null, Jc = null, Fi = null;
  function Ch() {
    if (Fi) return Fi;
    var t, e = Jc, l = e.length, u, n = "value" in iu ? iu.value : iu.textContent, i = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var s = l - t;
    for (u = 1; u <= s && e[l - u] === n[i - u]; u++) ;
    return Fi = n.slice(t, 1 < u ? 1 - u : void 0);
  }
  function Wi(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function ki() {
    return !0;
  }
  function Rh() {
    return !1;
  }
  function pe(t) {
    function e(l, u, n, i, s) {
      this._reactName = l, this._targetInst = n, this.type = u, this.nativeEvent = i, this.target = s, this.currentTarget = null;
      for (var _ in t)
        t.hasOwnProperty(_) && (l = t[_], this[_] = l ? l(i) : i[_]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? ki : Rh, this.isPropagationStopped = Rh, this;
    }
    return V(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = ki);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = ki);
      },
      persist: function() {
      },
      isPersistent: ki
    }), e;
  }
  var fu = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, $i = pe(fu), Ra = V({}, fu, { view: 0, detail: 0 }), y1 = pe(Ra), Fc, Wc, xa, Ii = V({}, Ra, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: $c,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== xa && (xa && t.type === "mousemove" ? (Fc = t.screenX - xa.screenX, Wc = t.screenY - xa.screenY) : Wc = Fc = 0, xa = t), Fc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Wc;
    }
  }), xh = pe(Ii), g1 = V({}, Ii, { dataTransfer: 0 }), S1 = pe(g1), T1 = V({}, Ra, { relatedTarget: 0 }), kc = pe(T1), p1 = V({}, fu, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), b1 = pe(p1), E1 = V({}, fu, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), O1 = pe(E1), z1 = V({}, fu, { data: 0 }), Uh = pe(z1), A1 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, D1 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, M1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function N1(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = M1[t]) ? !!e[t] : !1;
  }
  function $c() {
    return N1;
  }
  var C1 = V({}, Ra, {
    key: function(t) {
      if (t.key) {
        var e = A1[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Wi(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? D1[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: $c,
    charCode: function(t) {
      return t.type === "keypress" ? Wi(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Wi(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), R1 = pe(C1), x1 = V({}, Ii, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Hh = pe(x1), U1 = V({}, fu, { submitter: 0 }), H1 = pe(U1), Y1 = V({}, Ra, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: $c
  }), B1 = pe(Y1), q1 = V({}, fu, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), G1 = pe(q1), X1 = V({}, Ii, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), V1 = pe(X1), Q1 = V({}, fu, {
    newState: 0,
    oldState: 0,
    source: 0
  }), j1 = pe(Q1), L1 = [9, 13, 27, 32], Ic = Vl && "CompositionEvent" in window, Ua = null;
  Vl && "documentMode" in document && (Ua = document.documentMode);
  var Z1 = Vl && "TextEvent" in window && !Ua, Yh = Vl && (!Ic || Ua && 8 < Ua && 11 >= Ua), Bh = " ", qh = !1;
  function Gh(t, e) {
    switch (t) {
      case "keyup":
        return L1.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Xh(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Cn = !1;
  function w1(t, e) {
    switch (t) {
      case "compositionend":
        return Xh(e);
      case "keypress":
        return e.which !== 32 ? null : (qh = !0, Bh);
      case "textInput":
        return t = e.data, t === Bh && qh ? null : t;
      default:
        return null;
    }
  }
  function K1(t, e) {
    if (Cn)
      return t === "compositionend" || !Ic && Gh(t, e) ? (t = Ch(), Fi = Jc = iu = null, Cn = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Yh && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var J1 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function Vh(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!J1[t.type] : e === "textarea";
  }
  function Qh(t, e, l, u) {
    Mn ? Nn ? Nn.push(u) : Nn = [u] : Mn = u, e = tc(e, "onChange"), 0 < e.length && (l = new $i(
      "onChange",
      "change",
      null,
      l,
      u
    ), t.push({ event: l, listeners: e }));
  }
  var Ha = null, Ya = null;
  function F1(t) {
    M_(t, 0);
  }
  function Pi(t) {
    var e = Ma(t);
    if (bh(e)) return t;
  }
  function jh(t, e) {
    if (t === "change") return e;
  }
  var Lh = !1;
  if (Vl) {
    var Pc;
    if (Vl) {
      var tr = "oninput" in document;
      if (!tr) {
        var Zh = document.createElement("div");
        Zh.setAttribute("oninput", "return;"), tr = typeof Zh.oninput == "function";
      }
      Pc = tr;
    } else Pc = !1;
    Lh = Pc && (!document.documentMode || 9 < document.documentMode);
  }
  function wh() {
    Ha && (Ha.detachEvent("onpropertychange", Kh), Ya = Ha = null);
  }
  function Kh(t) {
    if (t.propertyName === "value" && Pi(Ya)) {
      var e = [];
      Qh(
        e,
        Ya,
        t,
        Zc(t)
      ), Nh(F1, e);
    }
  }
  function W1(t, e, l) {
    t === "focusin" ? (wh(), Ha = e, Ya = l, Ha.attachEvent("onpropertychange", Kh)) : t === "focusout" && wh();
  }
  function k1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Pi(Ya);
  }
  function $1(t, e) {
    if (t === "click") return Pi(e);
  }
  function I1(t, e) {
    if (t === "input" || t === "change")
      return Pi(e);
  }
  function P1(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Qe = typeof Object.is == "function" ? Object.is : P1;
  function Ba(t, e) {
    if (Qe(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), u = Object.keys(e);
    if (l.length !== u.length) return !1;
    for (u = 0; u < l.length; u++) {
      var n = l[u];
      if (!Uc.call(e, n) || !Qe(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function er(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Jh(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Fh(t, e) {
    var l = Jh(t);
    t = 0;
    for (var u; l; ) {
      if (l.nodeType === 3) {
        if (u = t + l.textContent.length, t <= e && u >= e)
          return { node: l, offset: e - t };
        t = u;
      }
      t: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Jh(l);
    }
  }
  function Wh(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Wh(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function kh(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = er(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = er(t.document);
    }
    return e;
  }
  function lr(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var ty = Vl && "documentMode" in document && 11 >= document.documentMode, Rn = null, ur = null, qa = null, nr = !1;
  function $h(t, e, l) {
    var u = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    nr || Rn == null || Rn !== er(u) || (u = Rn, "selectionStart" in u && lr(u) ? u = { start: u.selectionStart, end: u.selectionEnd } : (u = (u.ownerDocument && u.ownerDocument.defaultView || window).getSelection(), u = {
      anchorNode: u.anchorNode,
      anchorOffset: u.anchorOffset,
      focusNode: u.focusNode,
      focusOffset: u.focusOffset
    }), qa && Ba(qa, u) || (qa = u, u = tc(ur, "onSelect"), 0 < u.length && (e = new $i(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: u }), e.target = Rn)));
  }
  function Zu(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var xn = {
    animationend: Zu("Animation", "AnimationEnd"),
    animationiteration: Zu("Animation", "AnimationIteration"),
    animationstart: Zu("Animation", "AnimationStart"),
    transitionrun: Zu("Transition", "TransitionRun"),
    transitionstart: Zu("Transition", "TransitionStart"),
    transitioncancel: Zu("Transition", "TransitionCancel"),
    transitionend: Zu("Transition", "TransitionEnd")
  }, ar = {}, Ih = {};
  Vl && (Ih = document.createElement("div").style, "AnimationEvent" in window || (delete xn.animationend.animation, delete xn.animationiteration.animation, delete xn.animationstart.animation), "TransitionEvent" in window || delete xn.transitionend.transition);
  function wu(t) {
    if (ar[t]) return ar[t];
    if (!xn[t]) return t;
    var e = xn[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Ih)
        return ar[t] = e[l];
    return t;
  }
  var Ph = wu("animationend"), t0 = wu("animationiteration"), e0 = wu("animationstart"), ey = wu("transitionrun"), ly = wu("transitionstart"), uy = wu("transitioncancel"), l0 = wu("transitionend"), u0 = /* @__PURE__ */ new Map(), ir = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  ir.push("scrollEnd");
  function _l(t, e) {
    u0.set(t, e), Lu(e, [t]);
  }
  var ny = 0;
  function Ql(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = gl.identifierPrefix;
    var l = ny++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function n0(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = In;
    if (l !== null)
      for (var u = 0; u < l.length; u++) {
        var n = t[l[u]];
        if (n != null) {
          if (n === "none") return "none";
          e = e == null ? n : e + (" " + n);
        }
      }
    return e ?? t.default;
  }
  function jl(t, e) {
    return t = n0(t), e = n0(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var tf = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof m == "object" && typeof m.emit == "function") {
      m.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, ll = [], Un = 0, fr = 0;
  function ef() {
    for (var t = Un, e = fr = Un = 0; e < t; ) {
      var l = ll[e];
      ll[e++] = null;
      var u = ll[e];
      ll[e++] = null;
      var n = ll[e];
      ll[e++] = null;
      var i = ll[e];
      if (ll[e++] = null, u !== null && n !== null) {
        var s = u.pending;
        s === null ? n.next = n : (n.next = s.next, s.next = n), u.pending = n;
      }
      i !== 0 && a0(l, n, i);
    }
  }
  function lf(t, e, l, u) {
    ll[Un++] = t, ll[Un++] = e, ll[Un++] = l, ll[Un++] = u, fr |= u, t.lanes |= u, t = t.alternate, t !== null && (t.lanes |= u);
  }
  function cr(t, e, l, u) {
    return lf(t, e, l, u), uf(t);
  }
  function Ku(t, e) {
    return lf(t, null, null, e), uf(t);
  }
  function a0(t, e, l) {
    t.lanes |= l;
    var u = t.alternate;
    u !== null && (u.lanes |= l);
    for (var n = !1, i = t.return; i !== null; )
      i.childLanes |= l, u = i.alternate, u !== null && (u.childLanes |= l), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (n = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, n && e !== null && (n = 31 - Xe(l), t = i.hiddenUpdates, u = t[n], u === null ? t[n] = [e] : u.push(e), e.lane = l | 536870912), i) : null;
  }
  function uf(t) {
    if (50 < ai)
      throw ai = 0, Jf = null, Error(c(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Hn = {};
  function ay(t, e, l, u) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = u, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ae(t, e, l, u) {
    return new ay(t, e, l, u);
  }
  function rr(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Ll(t, e) {
    var l = t.alternate;
    return l === null ? (l = Ae(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function i0(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function nf(t, e, l, u, n, i) {
    var s = 0;
    if (u = t, typeof u == "function") rr(u) && (s = 1);
    else if (typeof u == "string")
      s = Ug(
        t,
        l,
        pl.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (u) {
        case le:
          return t = Ae(31, l, e, n), t.elementType = le, t.lanes = i, t;
        case rt:
          return Ju(l.children, n, i, e);
        case yt:
          s = 8, n |= 24;
          break;
        case Ot:
          return t = Ae(12, l, e, n | 2), t.elementType = Ot, t.lanes = i, t;
        case $:
          return t = Ae(13, l, e, n), t.elementType = $, t.lanes = i, t;
        case st:
          return t = Ae(19, l, e, n), t.elementType = st, t.lanes = i, t;
        case dl:
        case O:
          return t = n | 32, t = Ae(30, l, e, t), t.elementType = O, t.lanes = i, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof u == "object" && u !== null)
            switch (u.$$typeof) {
              case Q:
                s = 10;
                break t;
              case Ct:
                s = 9;
                break t;
              case W:
                s = 11;
                break t;
              case zt:
                s = 14;
                break t;
              case Zt:
                s = 16, u = null;
                break t;
            }
          s = 29, l = Error(
            c(130, t === null ? "null" : typeof t, "")
          ), u = null;
      }
    return e = Ae(s, l, e, n), e.elementType = t, e.type = u, e.lanes = i, e;
  }
  function Ju(t, e, l, u) {
    return t = Ae(7, t, u, e), t.lanes = l, t;
  }
  function sr(t, e, l) {
    return t = Ae(6, t, null, e), t.lanes = l, t;
  }
  function f0(t) {
    var e = Ae(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function or(t, e, l) {
    return e = Ae(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = l, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var c0 = /* @__PURE__ */ new WeakMap();
  function ul(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = c0.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: lh(e)
      }, c0.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: lh(e)
    };
  }
  var Yn = [], Bn = 0, af = null, Ga = 0, nl = [], al = 0, cu = null, El = 1, Ol = "";
  function Zl(t, e) {
    Yn[Bn++] = Ga, Yn[Bn++] = af, af = t, Ga = e;
  }
  function r0(t, e, l) {
    nl[al++] = El, nl[al++] = Ol, nl[al++] = cu, cu = t;
    var u = El;
    t = Ol;
    var n = 32 - Xe(u) - 1;
    u &= ~(1 << n), l += 1;
    var i = 32 - Xe(e) + n;
    if (30 < i) {
      var s = n - n % 5;
      i = (u & (1 << s) - 1).toString(32), u >>= s, n -= s, El = 1 << 32 - Xe(e) + n | l << n | u, Ol = i + t;
    } else
      El = 1 << i | l << n | u, Ol = t;
  }
  function ff(t) {
    t.return !== null && (Zl(t, 1), r0(t, 1, 0));
  }
  function hr(t) {
    for (; t === af; )
      af = Yn[--Bn], Yn[Bn] = null, Ga = Yn[--Bn], Yn[Bn] = null;
    for (; t === cu; )
      cu = nl[--al], nl[al] = null, Ol = nl[--al], nl[al] = null, El = nl[--al], nl[al] = null;
  }
  function s0(t, e) {
    nl[al++] = El, nl[al++] = Ol, nl[al++] = cu, El = e.id, Ol = e.overflow, cu = t;
  }
  var ae = null, Bt = null, ct = !1, ru = null, il = !1, dr = Error(c(519));
  function su(t) {
    var e = Error(
      c(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Xa(ul(e, t)), dr;
  }
  function o0(t) {
    var e = t.stateNode, l = t.type, u = t.memoizedProps;
    switch (e[se] = t, e[ze] = u, l) {
      case "dialog":
        ht("cancel", e), ht("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        ht("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < fi.length; l++)
          ht(fi[l], e);
        break;
      case "source":
        ht("error", e);
        break;
      case "img":
      case "image":
      case "link":
        ht("error", e), ht("load", e);
        break;
      case "details":
        ht("toggle", e);
        break;
      case "input":
        ht("invalid", e), Eh(
          e,
          u.value,
          u.defaultValue,
          u.checked,
          u.defaultChecked,
          u.type,
          u.name,
          !0
        );
        break;
      case "select":
        ht("invalid", e);
        break;
      case "textarea":
        ht("invalid", e), zh(e, u.value, u.defaultValue, u.children);
    }
    l = u.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || u.suppressHydrationWarning === !0 || x_(e.textContent, l) ? (u.popover != null && (ht("beforetoggle", e), ht("toggle", e)), u.onScroll != null && ht("scroll", e), u.onScrollEnd != null && ht("scrollend", e), u.onClick != null && (e.onclick = bl), e = !0) : e = !1, e || su(t, !0);
  }
  function cf(t) {
    for (ae = t.return; ae; )
      switch (ae.tag) {
        case 5:
        case 31:
        case 13:
          il = !1;
          return;
        case 27:
        case 3:
          il = !0;
          return;
        default:
          ae = ae.return;
      }
  }
  function qn(t) {
    if (t !== ae) return !1;
    if (!ct) return cf(t), ct = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || Ls(t.type, t.memoizedProps)), l = !l), l && Bt && su(t), cf(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(c(317));
      Bt = $_(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(c(317));
      Bt = $_(t);
    } else
      e === 27 ? (e = Bt, Au(t.type) ? (t = Is, Is = null, Bt = t) : Bt = e) : Bt = ae ? cl(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Fu() {
    Bt = ae = null, ct = !1;
  }
  function _r() {
    var t = ru;
    return t !== null && (Ne === null ? Ne = t : Ne.push.apply(
      Ne,
      t
    ), ru = null), t;
  }
  function Xa(t) {
    ru === null ? ru = [t] : ru.push(t);
  }
  var mr = Tl(null), Wu = null, wl = null;
  function ou(t, e, l) {
    Yt(mr, e._currentValue), e._currentValue = l;
  }
  function Kl(t) {
    t._currentValue = mr.current, re(mr);
  }
  function rf(t, e, l) {
    for (; t !== null; ) {
      var u = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, u !== null && (u.childLanes |= e)) : u !== null && (u.childLanes & e) !== e && (u.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function vr(t, e, l, u) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var s = n.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var _ = i;
          i = n;
          for (var T = 0; T < e.length; T++)
            if (_.context === e[T]) {
              i.lanes |= l, _ = i.alternate, _ !== null && (_.lanes |= l), rf(
                i.return,
                l,
                t
              ), u || (s = null);
              break t;
            }
          i = _.next;
        }
      } else if (n.tag === 18) {
        if (s = n.return, s === null) throw Error(c(341));
        s.lanes |= l, i = s.alternate, i !== null && (i.lanes |= l), rf(s, l, t), s = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, s = n.alternate, s !== null && (s.lanes |= l), rf(
          n.return,
          l,
          t
        ), s = n.child, s = s !== null ? s.sibling : null) : s = n.child;
      if (s !== null) s.return = n;
      else
        for (s = n; s !== null; ) {
          if (s === t) {
            s = null;
            break;
          }
          if (n = s.sibling, n !== null) {
            n.return = s.return, s = n;
            break;
          }
          s = s.return;
        }
      n = s;
    }
  }
  function ku(t, e, l, u) {
    t = null;
    for (var n = e, i = !1; n !== null; ) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var s = n.alternate;
        if (s === null) throw Error(c(387));
        if (s = s.memoizedProps, s !== null) {
          var _ = n.type;
          Qe(n.pendingProps.value, s.value) || (t !== null ? t.push(_) : t = [_]);
        }
      } else if (n === Yi.current) {
        if (s = n.alternate, s === null) throw Error(c(387));
        s.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(ca) : t = [ca]);
      }
      n = n.return;
    }
    return t !== null && vr(
      e,
      t,
      l,
      u
    ), e.flags |= 262144, t !== null;
  }
  function sf(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Qe(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function $u(t) {
    Wu = t, wl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function oe(t) {
    return h0(Wu, t);
  }
  function of(t, e) {
    return Wu === null && $u(t), h0(t, e);
  }
  function h0(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, wl === null) {
      if (t === null) throw Error(c(308));
      wl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else wl = wl.next = e;
    return l;
  }
  var iy = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(l, u) {
        t.push(u);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(l) {
        return l();
      });
    };
  }, fy = a.unstable_scheduleCallback, cy = a.unstable_NormalPriority, $t = {
    $$typeof: Q,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function yr() {
    return {
      controller: new iy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Va(t) {
    t.refCount--, t.refCount === 0 && fy(cy, function() {
      t.controller.abort();
    });
  }
  function d0(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var u = e[t];
        l.indexOf(u) === -1 && l.push(u);
      }
    }
  }
  var Qa = null;
  function ry(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var ja = null, gr = 0, Iu = 0, Gn = null;
  function sy(t, e) {
    if (ja === null) {
      var l = ja = [];
      gr = 0, Iu = Hs(), Gn = {
        status: "pending",
        value: void 0,
        then: function(u) {
          l.push(u);
        }
      };
    }
    return gr++, e.then(_0, _0), e;
  }
  function _0() {
    if (--gr === 0 && (Qa = null, ja !== null)) {
      Gn !== null && (Gn.status = "fulfilled");
      var t = ja;
      ja = null, Iu = 0, Gn = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function oy(t, e) {
    var l = [], u = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return t.then(
      function() {
        u.status = "fulfilled", u.value = e;
        for (var n = 0; n < l.length; n++) (0, l[n])(e);
      },
      function(n) {
        for (u.status = "rejected", u.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), u;
  }
  var m0 = I.S;
  I.S = function(t, e) {
    if (f_ = qe(), typeof e == "object" && e !== null && typeof e.then == "function" && sy(t, e), Qa !== null)
      for (var l = la; l !== null; )
        d0(l, Qa), l = l.next;
    if (l = t.types, l !== null) {
      for (var u = la; u !== null; )
        d0(u, l), u = u.next;
      if (Iu !== 0) {
        u = Qa, u === null && (u = Qa = []);
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          u.indexOf(i) === -1 && u.push(i);
        }
      }
    }
    m0 !== null && m0(t, e);
  };
  var Pu = Tl(null);
  function Sr() {
    var t = Pu.current;
    return t !== null ? t : Ut.pooledCache;
  }
  function hf(t, e) {
    e === null ? Yt(Pu, Pu.current) : Yt(Pu, e.pool);
  }
  function v0() {
    var t = Sr();
    return t === null ? null : { parent: $t._currentValue, pool: t };
  }
  var Xn = Error(c(460)), Tr = Error(c(474)), df = Error(c(542)), _f = { then: function() {
  } };
  function y0(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function g0(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(bl, bl), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, T0(t), t === void 0 && !("reason" in e) ? Error(c(600)) : t;
      default:
        if (typeof e.status == "string") e.then(bl, bl);
        else {
          if (t = Ut, t !== null && 100 < t.shellSuspendCounter)
            throw Error(c(482));
          t = e, t.status = "pending", t.then(
            function(u) {
              if (e.status === "pending") {
                var n = e;
                n.status = "fulfilled", n.value = u;
              }
            },
            function(u) {
              if (e.status === "pending") {
                var n = e;
                n.status = "rejected", n.reason = u;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, T0(t), t;
        }
        throw en = e, Xn;
    }
  }
  function tn(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (en = l, Xn) : l;
    }
  }
  var en = null;
  function S0() {
    if (en === null) throw Error(c(459));
    var t = en;
    return en = null, t;
  }
  function T0(t) {
    if (t === Xn || t === df)
      throw Error(c(483));
  }
  var Vn = null, La = 0;
  function mf(t) {
    var e = La;
    return La += 1, Vn === null && (Vn = []), g0(Vn, t, e);
  }
  function hu(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function vf(t, e) {
    throw e.$$typeof === G ? Error(c(525)) : (t = Object.prototype.toString.call(e), Error(
      c(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function p0(t) {
    function e(A, E) {
      if (t) {
        var N = A.deletions;
        N === null ? (A.deletions = [E], A.flags |= 16) : N.push(E);
      }
    }
    function l(A, E) {
      if (!t) return null;
      for (; E !== null; )
        e(A, E), E = E.sibling;
      return null;
    }
    function u(A) {
      for (var E = /* @__PURE__ */ new Map(); A !== null; )
        A.key === null ? E.set(A.index, A) : E.set(A.key, A), A = A.sibling;
      return E;
    }
    function n(A, E) {
      return A = Ll(A, E), A.index = 0, A.sibling = null, A;
    }
    function i(A, E, N) {
      return A.index = N, t ? (N = A.alternate, N !== null ? (N = N.index, N < E ? (A.flags |= 2, E) : N) : (A.flags |= 134217730, E)) : (A.flags |= 1048576, E);
    }
    function s(A) {
      return t && A.alternate === null && (A.flags |= 134217730), A;
    }
    function _(A, E, N, H) {
      return E === null || E.tag !== 6 ? (E = sr(N, A.mode, H), E.return = A, E) : (E = n(E, N), E.return = A, E);
    }
    function T(A, E, N, H) {
      var F = N.type;
      return F === rt ? (A = R(
        A,
        E,
        N.props.children,
        H,
        N.key
      ), hu(A, N), A) : E !== null && (E.elementType === F || typeof F == "object" && F !== null && F.$$typeof === Zt && tn(F) === E.type) ? (E = n(E, N.props), hu(E, N), E.return = A, E) : (E = nf(
        N.type,
        N.key,
        N.props,
        null,
        A.mode,
        H
      ), hu(E, N), E.return = A, E);
    }
    function D(A, E, N, H) {
      return E === null || E.tag !== 4 || E.stateNode.containerInfo !== N.containerInfo || E.stateNode.implementation !== N.implementation ? (E = or(N, A.mode, H), E.return = A, E) : (E = n(E, N.children || []), E.return = A, E);
    }
    function R(A, E, N, H, F) {
      return E === null || E.tag !== 7 ? (E = Ju(
        N,
        A.mode,
        H,
        F
      ), E.return = A, E) : (E = n(E, N), E.return = A, E);
    }
    function Y(A, E, N) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return E = sr(
          "" + E,
          A.mode,
          N
        ), E.return = A, E;
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case lt:
            return N = nf(
              E.type,
              E.key,
              E.props,
              null,
              A.mode,
              N
            ), hu(N, E), N.return = A, N;
          case mt:
            return E = or(
              E,
              A.mode,
              N
            ), E.return = A, E;
          case Zt:
            return E = tn(E), Y(A, E, N);
        }
        if (bt(E) || et(E))
          return E = Ju(
            E,
            A.mode,
            N,
            null
          ), E.return = A, E;
        if (typeof E.then == "function")
          return Y(A, mf(E), N);
        if (E.$$typeof === Q)
          return Y(
            A,
            of(A, E),
            N
          );
        vf(A, E);
      }
      return null;
    }
    function z(A, E, N, H) {
      var F = E !== null ? E.key : null;
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return F !== null ? null : _(A, E, "" + N, H);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case lt:
            return N.key === F ? T(A, E, N, H) : null;
          case mt:
            return N.key === F ? D(A, E, N, H) : null;
          case Zt:
            return N = tn(N), z(A, E, N, H);
        }
        if (bt(N) || et(N))
          return F !== null ? null : R(A, E, N, H, null);
        if (typeof N.then == "function")
          return z(
            A,
            E,
            mf(N),
            H
          );
        if (N.$$typeof === Q)
          return z(
            A,
            E,
            of(A, N),
            H
          );
        vf(A, N);
      }
      return null;
    }
    function C(A, E, N, H, F) {
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint")
        return A = A.get(N) || null, _(E, A, "" + H, F);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case lt:
            return A = A.get(
              H.key === null ? N : H.key
            ) || null, T(E, A, H, F);
          case mt:
            return A = A.get(
              H.key === null ? N : H.key
            ) || null, D(E, A, H, F);
          case Zt:
            return H = tn(H), C(
              A,
              E,
              N,
              H,
              F
            );
        }
        if (bt(H) || et(H))
          return A = A.get(N) || null, R(E, A, H, F, null);
        if (typeof H.then == "function")
          return C(
            A,
            E,
            N,
            mf(H),
            F
          );
        if (H.$$typeof === Q)
          return C(
            A,
            E,
            N,
            of(E, H),
            F
          );
        vf(E, H);
      }
      return null;
    }
    function K(A, E, N, H) {
      for (var F = null, _t = null, P = E, ut = E = 0, te = null; P !== null && ut < N.length; ut++) {
        P.index > ut ? (te = P, P = null) : te = P.sibling;
        var gt = z(
          A,
          P,
          N[ut],
          H
        );
        if (gt === null) {
          P === null && (P = te);
          break;
        }
        t && P && gt.alternate === null && e(A, P), E = i(gt, E, ut), _t === null ? F = gt : _t.sibling = gt, _t = gt, P = te;
      }
      if (ut === N.length)
        return l(A, P), ct && Zl(A, ut), F;
      if (P === null) {
        for (; ut < N.length; ut++)
          P = Y(A, N[ut], H), P !== null && (E = i(
            P,
            E,
            ut
          ), _t === null ? F = P : _t.sibling = P, _t = P);
        return ct && Zl(A, ut), F;
      }
      for (P = u(P); ut < N.length; ut++)
        te = C(
          P,
          A,
          ut,
          N[ut],
          H
        ), te !== null && (t && (gt = te.alternate, gt !== null && P.delete(gt.key === null ? ut : gt.key)), E = i(
          te,
          E,
          ut
        ), _t === null ? F = te : _t.sibling = te, _t = te);
      return t && P.forEach(function(Ru) {
        return e(A, Ru);
      }), ct && Zl(A, ut), F;
    }
    function k(A, E, N, H) {
      if (N == null) throw Error(c(151));
      for (var F = null, _t = null, P = E, ut = E = 0, te = null, gt = N.next(); P !== null && !gt.done; ut++, gt = N.next()) {
        P.index > ut ? (te = P, P = null) : te = P.sibling;
        var Ru = z(A, P, gt.value, H);
        if (Ru === null) {
          P === null && (P = te);
          break;
        }
        t && P && Ru.alternate === null && e(A, P), E = i(Ru, E, ut), _t === null ? F = Ru : _t.sibling = Ru, _t = Ru, P = te;
      }
      if (gt.done)
        return l(A, P), ct && Zl(A, ut), F;
      if (P === null) {
        for (; !gt.done; ut++, gt = N.next())
          gt = Y(A, gt.value, H), gt !== null && (E = i(gt, E, ut), _t === null ? F = gt : _t.sibling = gt, _t = gt);
        return ct && Zl(A, ut), F;
      }
      for (P = u(P); !gt.done; ut++, gt = N.next())
        gt = C(P, A, ut, gt.value, H), gt !== null && (t && (te = gt.alternate, te !== null && P.delete(
          te.key === null ? ut : te.key
        )), E = i(gt, E, ut), _t === null ? F = gt : _t.sibling = gt, _t = gt);
      return t && P.forEach(function(wg) {
        return e(A, wg);
      }), ct && Zl(A, ut), F;
    }
    function ft(A, E, N, H) {
      if (typeof N == "object" && N !== null && N.type === rt && N.key === null && N.props.ref === void 0 && (N = N.props.children), typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case lt:
            t: {
              for (var F = N.key; E !== null; ) {
                if (E.key === F) {
                  if (F = N.type, F === rt) {
                    if (E.tag === 7) {
                      l(
                        A,
                        E.sibling
                      ), H = n(
                        E,
                        N.props.children
                      ), hu(H, N), H.return = A, A = H;
                      break t;
                    }
                  } else if (E.elementType === F || typeof F == "object" && F !== null && F.$$typeof === Zt && tn(F) === E.type) {
                    l(
                      A,
                      E.sibling
                    ), H = n(E, N.props), hu(H, N), H.return = A, A = H;
                    break t;
                  }
                  l(A, E);
                  break;
                } else e(A, E);
                E = E.sibling;
              }
              N.type === rt ? (H = Ju(
                N.props.children,
                A.mode,
                H,
                N.key
              ), hu(H, N), H.return = A, A = H) : (H = nf(
                N.type,
                N.key,
                N.props,
                null,
                A.mode,
                H
              ), hu(H, N), H.return = A, A = H);
            }
            return s(A);
          case mt:
            t: {
              for (F = N.key; E !== null; ) {
                if (E.key === F)
                  if (E.tag === 4 && E.stateNode.containerInfo === N.containerInfo && E.stateNode.implementation === N.implementation) {
                    l(
                      A,
                      E.sibling
                    ), H = n(E, N.children || []), H.return = A, A = H;
                    break t;
                  } else {
                    l(A, E);
                    break;
                  }
                else e(A, E);
                E = E.sibling;
              }
              H = or(N, A.mode, H), H.return = A, A = H;
            }
            return s(A);
          case Zt:
            return N = tn(N), ft(
              A,
              E,
              N,
              H
            );
        }
        if (bt(N))
          return K(
            A,
            E,
            N,
            H
          );
        if (et(N)) {
          if (F = et(N), typeof F != "function") throw Error(c(150));
          return N = F.call(N), k(
            A,
            E,
            N,
            H
          );
        }
        if (typeof N.then == "function")
          return ft(
            A,
            E,
            mf(N),
            H
          );
        if (N.$$typeof === Q)
          return ft(
            A,
            E,
            of(A, N),
            H
          );
        vf(A, N);
      }
      return typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint" ? (N = "" + N, E !== null && E.tag === 6 ? (l(A, E.sibling), H = n(E, N), H.return = A, A = H) : (l(A, E), H = sr(N, A.mode, H), H.return = A, A = H), s(A)) : l(A, E);
    }
    return function(A, E, N, H) {
      try {
        La = 0;
        var F = ft(
          A,
          E,
          N,
          H
        );
        return Vn = null, F;
      } catch (P) {
        if (P === Xn || P === df) throw P;
        var _t = Ae(29, P, null, A.mode);
        return _t.lanes = H, _t.return = A, _t;
      }
    };
  }
  var ln = p0(!0), b0 = p0(!1), du = !1;
  function pr(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function br(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function _u(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function mu(t, e, l) {
    var u = t.updateQueue;
    if (u === null) return null;
    if (u = u.shared, (Et & 2) !== 0) {
      var n = u.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), u.pending = e, e = uf(t), a0(t, null, l), e;
    }
    return lf(t, u, e, l), uf(t);
  }
  function Za(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var u = e.lanes;
      u &= t.pendingLanes, l |= u, e.lanes = l, rh(t, l);
    }
  }
  function Er(t, e) {
    var l = t.updateQueue, u = t.alternate;
    if (u !== null && (u = u.updateQueue, l === u)) {
      var n = null, i = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var s = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          i === null ? n = i = s : i = i.next = s, l = l.next;
        } while (l !== null);
        i === null ? n = i = e : i = i.next = e;
      } else n = i = e;
      l = {
        baseState: u.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: u.shared,
        callbacks: u.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var Or = !1;
  function wa() {
    if (Or) {
      var t = Gn;
      if (t !== null) throw t;
    }
  }
  function Ka(t, e, l, u) {
    Or = !1;
    var n = t.updateQueue;
    du = !1;
    var i = n.firstBaseUpdate, s = n.lastBaseUpdate, _ = n.shared.pending;
    if (_ !== null) {
      n.shared.pending = null;
      var T = _, D = T.next;
      T.next = null, s === null ? i = D : s.next = D, s = T;
      var R = t.alternate;
      R !== null && (R = R.updateQueue, _ = R.lastBaseUpdate, _ !== s && (_ === null ? R.firstBaseUpdate = D : _.next = D, R.lastBaseUpdate = T));
    }
    if (i !== null) {
      var Y = n.baseState;
      s = 0, R = D = T = null, _ = i;
      do {
        var z = _.lane & -536870913, C = z !== _.lane;
        if (C ? (dt & z) === z : (u & z) === z) {
          z !== 0 && z === Iu && (Or = !0), R !== null && (R = R.next = {
            lane: 0,
            tag: _.tag,
            payload: _.payload,
            callback: null,
            next: null
          });
          t: {
            var K = t, k = _;
            z = e;
            var ft = l;
            switch (k.tag) {
              case 1:
                if (K = k.payload, typeof K == "function") {
                  Y = K.call(ft, Y, z);
                  break t;
                }
                Y = K;
                break t;
              case 3:
                K.flags = K.flags & -65537 | 128;
              case 0:
                if (K = k.payload, z = typeof K == "function" ? K.call(ft, Y, z) : K, z == null) break t;
                Y = V({}, Y, z);
                break t;
              case 2:
                du = !0;
            }
          }
          z = _.callback, z !== null && (t.flags |= 64, C && (t.flags |= 8192), C = n.callbacks, C === null ? n.callbacks = [z] : C.push(z));
        } else
          C = {
            lane: z,
            tag: _.tag,
            payload: _.payload,
            callback: _.callback,
            next: null
          }, R === null ? (D = R = C, T = Y) : R = R.next = C, s |= z;
        if (_ = _.next, _ === null) {
          if (_ = n.shared.pending, _ === null)
            break;
          C = _, _ = C.next, C.next = null, n.lastBaseUpdate = C, n.shared.pending = null;
        }
      } while (!0);
      R === null && (T = Y), n.baseState = T, n.firstBaseUpdate = D, n.lastBaseUpdate = R, i === null && (n.shared.lanes = 0), bu |= s, t.lanes = s, t.memoizedState = Y;
    }
  }
  function E0(t, e) {
    if (typeof t != "function")
      throw Error(c(191, t));
    t.call(e);
  }
  function O0(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        E0(l[t], e);
  }
  var vu = Tl(null), yf = Tl(0);
  function z0(t, e) {
    t = $l, Yt(yf, t), Yt(vu, e), $l = t | e.baseLanes;
  }
  function zr() {
    Yt(yf, $l), Yt(vu, vu.current);
  }
  function Ar() {
    $l = yf.current, re(vu), re(yf);
  }
  var he = Tl(null), ge = null;
  function yu(t) {
    var e = t.alternate;
    Yt(de, de.current & 1), Yt(he, t), ge === null && (e === null || vu.current !== null || e.memoizedState !== null) && (ge = t);
  }
  function Dr(t) {
    Yt(de, de.current), Yt(he, t), ge === null && (ge = t);
  }
  function A0(t) {
    t.tag === 22 ? (Yt(de, de.current), Yt(he, t), ge === null && (ge = t)) : gu();
  }
  function gu() {
    Yt(de, de.current), Yt(he, he.current);
  }
  function je(t) {
    re(he), ge === t && (ge = null), re(de);
  }
  var de = Tl(0);
  function Ja(t, e) {
    Yt(he, he.current), Yt(de, e);
  }
  function Mr(t) {
    re(de), re(he), ge === t && (ge = null);
  }
  function gf(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || ks(l) || $s(l)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var Jl = 0, it = null, Rt = null, It = null, Sf = !1, Qn = !1, un = !1, Tf = 0, Fa = 0, jn = null, hy = 0;
  function wt() {
    throw Error(c(321));
  }
  function Nr(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Qe(t[l], e[l])) return !1;
    return !0;
  }
  function Cr(t, e, l, u, n, i) {
    return Jl = i, it = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, I.H = t === null || t.memoizedState === null ? rd : sd, un = !1, i = l(u, n), un = !1, Qn && (i = M0(
      e,
      l,
      u,
      n
    )), D0(t), i;
  }
  function D0(t) {
    I.H = Df;
    var e = Rt !== null && Rt.next !== null;
    if (Jl = 0, It = Rt = it = null, Sf = !1, Fa = 0, jn = null, e) throw Error(c(300));
    t === null || Pt || (t = t.dependencies, t !== null && sf(t) && (Pt = !0));
  }
  function M0(t, e, l, u) {
    it = t;
    var n = 0;
    do {
      if (Qn && (jn = null), Fa = 0, Qn = !1, 25 <= n) throw Error(c(301));
      if (n += 1, It = Rt = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      I.H = Ty, i = e(l, u);
    } while (Qn);
    return i;
  }
  function dy() {
    var t = I.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Wa(e) : e, t = t.useState()[0], (Rt !== null ? Rt.memoizedState : null) !== t && (it.flags |= 1024), e;
  }
  function Rr() {
    var t = Tf !== 0;
    return Tf = 0, t;
  }
  function xr(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function Ur(t) {
    if (Sf) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Sf = !1;
    }
    Jl = 0, It = Rt = it = null, Qn = !1, Fa = Tf = 0, jn = null;
  }
  function be() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return It === null ? it.memoizedState = It = t : It = It.next = t, It;
  }
  function Wt() {
    if (Rt === null) {
      var t = it.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Rt.next;
    var e = It === null ? it.memoizedState : It.next;
    if (e !== null)
      It = e, Rt = t;
    else {
      if (t === null)
        throw it.alternate === null ? Error(c(467)) : Error(c(310));
      Rt = t, t = {
        memoizedState: Rt.memoizedState,
        baseState: Rt.baseState,
        baseQueue: Rt.baseQueue,
        queue: Rt.queue,
        next: null
      }, It === null ? it.memoizedState = It = t : It = It.next = t;
    }
    return It;
  }
  function pf() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Wa(t) {
    var e = Fa;
    return Fa += 1, jn === null && (jn = []), t = g0(jn, t, e), e = it, (It === null ? e.memoizedState : It.next) === null && (e = e.alternate, I.H = e === null || e.memoizedState === null ? rd : sd), t;
  }
  function bf(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Wa(t);
      if (t.$$typeof === L) return;
      if (t.$$typeof === Q) return oe(t);
    }
    throw Error(c(438, String(t)));
  }
  function Hr(t) {
    var e = null, l = it.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var u = it.alternate;
      u !== null && (u = u.updateQueue, u !== null && (u = u.memoCache, u != null && (e = {
        data: u.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = pf(), it.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), u = 0; u < t; u++)
        l[u] = Ft;
    return e.index++, l;
  }
  function Fl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Ef(t) {
    var e = Wt();
    return Yr(e, Rt, t);
  }
  function Yr(t, e, l) {
    var u = t.queue;
    if (u === null) throw Error(c(311));
    u.lastRenderedReducer = l;
    var n = t.baseQueue, i = u.pending;
    if (i !== null) {
      if (n !== null) {
        var s = n.next;
        n.next = i.next, i.next = s;
      }
      e.baseQueue = n = i, u.pending = null;
    }
    if (i = t.baseState, n === null) t.memoizedState = i;
    else {
      e = n.next;
      var _ = s = null, T = null, D = e, R = !1;
      do {
        var Y = D.lane & -536870913;
        if (Y !== D.lane ? (dt & Y) === Y : (Jl & Y) === Y) {
          var z = D.revertLane;
          if (z === 0)
            T !== null && (T = T.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null
            }), Y === Iu && (R = !0);
          else if ((Jl & z) === z) {
            D = D.next, z === Iu && (R = !0);
            continue;
          } else
            Y = {
              lane: 0,
              revertLane: D.revertLane,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null
            }, T === null ? (_ = T = Y, s = i) : T = T.next = Y, it.lanes |= z, bu |= z;
          Y = D.action, un && l(i, Y), i = D.hasEagerState ? D.eagerState : l(i, Y);
        } else
          z = {
            lane: Y,
            revertLane: D.revertLane,
            gesture: D.gesture,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null
          }, T === null ? (_ = T = z, s = i) : T = T.next = z, it.lanes |= Y, bu |= Y;
        D = D.next;
      } while (D !== null && D !== e);
      if (T === null ? s = i : T.next = _, !Qe(i, t.memoizedState) && (Pt = !0, R && (l = Gn, l !== null)))
        throw l;
      t.memoizedState = i, t.baseState = s, t.baseQueue = T, u.lastRenderedState = i;
    }
    return n === null && (u.lanes = 0), [t.memoizedState, u.dispatch];
  }
  function Br(t) {
    var e = Wt(), l = e.queue;
    if (l === null) throw Error(c(311));
    l.lastRenderedReducer = t;
    var u = l.dispatch, n = l.pending, i = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var s = n = n.next;
      do
        i = t(i, s.action), s = s.next;
      while (s !== n);
      Qe(i, e.memoizedState) || (Pt = !0), e.memoizedState = i, e.baseQueue === null && (e.baseState = i), l.lastRenderedState = i;
    }
    return [i, u];
  }
  function N0(t, e, l) {
    var u = it, n = Wt(), i = ct;
    if (i) {
      if (l === void 0) throw Error(c(407));
      l = l();
    } else l = e();
    var s = !Qe(
      (Rt || n).memoizedState,
      l
    );
    if (s && (n.memoizedState = l, Pt = !0), n = n.queue, Xr(x0.bind(null, u, n, t), [
      t
    ]), t = n.getSnapshot !== e || s || It !== null && (It.memoizedState.tag & 1) !== 0, Ln(
      t ? 9 : 8,
      { destroy: void 0 },
      R0.bind(null, u, n, l, e),
      null
    ), t) {
      if (u.flags |= 2048, Ut === null) throw Error(c(349));
      i || (Jl & 127) !== 0 || C0(u, e, l);
    }
    return l;
  }
  function C0(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = it.updateQueue, e === null ? (e = pf(), it.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function R0(t, e, l, u) {
    e.value = l, e.getSnapshot = u, U0(e) && H0(t);
  }
  function x0(t, e, l) {
    return l(function() {
      U0(e) && H0(t);
    });
  }
  function U0(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Qe(t, l);
    } catch {
      return !0;
    }
  }
  function H0(t) {
    var e = Ku(t, 2);
    e !== null && Ce(e, t, 2);
  }
  function qr(t) {
    var e = be();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), un) {
        au(!0);
        try {
          l();
        } finally {
          au(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Fl,
      lastRenderedState: t
    }, e;
  }
  function Y0(t, e, l, u) {
    return t.baseState = l, Yr(
      t,
      Rt,
      typeof u == "function" ? u : Fl
    );
  }
  function _y(t, e, l, u, n) {
    if (Af(t)) throw Error(c(485));
    if (t = e.action, t !== null) {
      var i = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(s) {
          i.listeners.push(s);
        }
      };
      I.T !== null ? l(!0) : i.isTransition = !1, u(i), l = e.pending, l === null ? (i.next = e.pending = i, B0(e, i)) : (i.next = l.next, e.pending = l.next = i);
    }
  }
  function B0(t, e) {
    var l = e.action, u = e.payload, n = t.state;
    if (e.isTransition) {
      var i = I.T, s = {};
      s.types = i !== null ? i.types : null, I.T = s;
      try {
        var _ = l(n, u), T = I.S;
        T !== null && T(s, _), q0(t, e, _);
      } catch (D) {
        Gr(t, e, D);
      } finally {
        i !== null && s.types !== null && (i.types = s.types), I.T = i;
      }
    } else
      try {
        i = l(n, u), q0(t, e, i);
      } catch (D) {
        Gr(t, e, D);
      }
  }
  function q0(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(u) {
        G0(t, e, u);
      },
      function(u) {
        return Gr(t, e, u);
      }
    ) : G0(t, e, l);
  }
  function G0(t, e, l) {
    e.status = "fulfilled", e.value = l, X0(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, B0(t, l)));
  }
  function Gr(t, e, l) {
    var u = t.pending;
    if (t.pending = null, u !== null) {
      u = u.next;
      do
        e.status = "rejected", e.reason = l, X0(e), e = e.next;
      while (e !== u);
    }
    t.action = null;
  }
  function X0(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function V0(t, e) {
    return e;
  }
  function Q0(t, e) {
    if (ct) {
      var l = Ut.formState;
      if (l !== null) {
        t: {
          var u = it;
          if (ct) {
            if (Bt) {
              e: {
                for (var n = Bt, i = il; n.nodeType !== 8; ) {
                  if (!i) {
                    n = null;
                    break e;
                  }
                  if (n = cl(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break e;
                  }
                }
                i = n.data, n = i === "F!" || i === "F" ? n : null;
              }
              if (n) {
                Bt = cl(
                  n.nextSibling
                ), u = n.data === "F!";
                break t;
              }
            }
            su(u);
          }
          u = !1;
        }
        u && (e = l[0]);
      }
    }
    return l = be(), l.memoizedState = l.baseState = e, u = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: V0,
      lastRenderedState: e
    }, l.queue = u, l = id.bind(
      null,
      it,
      u
    ), u.dispatch = l, u = qr(!1), i = Zr.bind(
      null,
      it,
      !1,
      u.queue
    ), u = be(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, u.queue = n, l = _y.bind(
      null,
      it,
      n,
      i,
      l
    ), n.dispatch = l, u.memoizedState = t, [e, l, !1];
  }
  function j0(t) {
    var e = Wt();
    return L0(e, Rt, t);
  }
  function L0(t, e, l) {
    if (e = Yr(
      t,
      e,
      V0
    )[0], t = Ef(Fl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var u = Wa(e);
      } catch (s) {
        throw s === Xn ? df : s;
      }
    else u = e;
    e = Wt();
    var n = e.queue, i = n.dispatch;
    return l !== e.memoizedState && (it.flags |= 2048, Ln(
      9,
      { destroy: void 0 },
      my.bind(null, n, l),
      null
    )), [u, i, t];
  }
  function my(t, e) {
    t.action = e;
  }
  function Z0(t) {
    var e = Wt(), l = Rt;
    if (l !== null)
      return L0(e, l, t);
    Wt(), e = e.memoizedState, l = Wt();
    var u = l.queue.dispatch;
    return l.memoizedState = t, [e, u, !1];
  }
  function Ln(t, e, l, u) {
    return t = { tag: t, create: l, deps: u, inst: e, next: null }, e = it.updateQueue, e === null && (e = pf(), it.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (u = l.next, l.next = t, t.next = u, e.lastEffect = t), t;
  }
  function w0() {
    return Wt().memoizedState;
  }
  function Of(t, e, l, u) {
    var n = be();
    it.flags |= t, n.memoizedState = Ln(
      1 | e,
      { destroy: void 0 },
      l,
      u === void 0 ? null : u
    );
  }
  function zf(t, e, l, u) {
    var n = Wt();
    u = u === void 0 ? null : u;
    var i = n.memoizedState.inst;
    Rt !== null && u !== null && Nr(u, Rt.memoizedState.deps) ? n.memoizedState = Ln(e, i, l, u) : (it.flags |= t, n.memoizedState = Ln(
      1 | e,
      i,
      l,
      u
    ));
  }
  function K0(t, e) {
    Of(8390656, 8, t, e);
  }
  function Xr(t, e) {
    zf(2048, 8, t, e);
  }
  function vy(t) {
    it.flags |= 4;
    var e = it.updateQueue;
    if (e === null)
      e = pf(), it.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function J0(t) {
    var e = Wt().memoizedState;
    return vy({ ref: e, nextImpl: t }), function() {
      if ((Et & 2) !== 0) throw Error(c(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function F0(t, e) {
    return zf(4, 2, t, e);
  }
  function W0(t, e) {
    return zf(4, 4, t, e);
  }
  function k0(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function() {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function $0(t, e, l) {
    l = l != null ? l.concat([t]) : null, zf(4, 4, k0.bind(null, e, t), l);
  }
  function Vr() {
  }
  function I0(t, e) {
    var l = Wt();
    e = e === void 0 ? null : e;
    var u = l.memoizedState;
    return e !== null && Nr(e, u[1]) ? u[0] : (l.memoizedState = [t, e], t);
  }
  function P0(t, e) {
    var l = Wt();
    e = e === void 0 ? null : e;
    var u = l.memoizedState;
    if (e !== null && Nr(e, u[1]))
      return u[0];
    if (u = t(), un) {
      au(!0);
      try {
        t();
      } finally {
        au(!1);
      }
    }
    return l.memoizedState = [u, e], u;
  }
  function Qr(t, e, l) {
    return l === void 0 || (Jl & 1073741824) !== 0 && (dt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = r_(), it.lanes |= t, bu |= t, l);
  }
  function td(t, e, l, u) {
    return Qe(l, e) ? l : vu.current !== null ? (t = Qr(t, l, u), Qe(t, e) || (Pt = !0), t) : (Jl & 106) === 0 || (Jl & 1073741824) !== 0 && (dt & 261930) === 0 ? (Pt = !0, t.memoizedState = l) : (t = r_(), it.lanes |= t, bu |= t, e);
  }
  function ed(t, e, l, u, n) {
    var i = nt.p;
    nt.p = i !== 0 && 8 > i ? i : 8;
    var s = I.T, _ = {};
    _.types = s !== null ? s.types : null, I.T = _, Zr(t, !1, e, l);
    try {
      var T = n(), D = I.S;
      if (D !== null && D(_, T), T !== null && typeof T == "object" && typeof T.then == "function") {
        var R = oy(
          T,
          u
        );
        ka(
          t,
          e,
          R,
          Ke(t)
        );
      } else
        ka(
          t,
          e,
          u,
          Ke(t)
        );
    } catch (Y) {
      ka(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: Y },
        Ke()
      );
    } finally {
      nt.p = i, s !== null && _.types !== null && (s.types = _.types), I.T = s;
    }
  }
  function yy() {
  }
  function jr(t, e, l, u) {
    if (t.tag !== 5) throw Error(c(476));
    var n = ld(t).queue;
    ed(
      t,
      n,
      e,
      ql,
      l === null ? yy : function() {
        return ud(t), l(u);
      }
    );
  }
  function ld(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: ql,
      baseState: ql,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Fl,
        lastRenderedState: ql
      },
      next: null
    };
    var l = {};
    return e.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Fl,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function ud(t) {
    var e = ld(t);
    e.next === null && (e = t.alternate.memoizedState), ka(
      t,
      e.next.queue,
      {},
      Ke()
    );
  }
  function Lr() {
    return oe(ca);
  }
  function nd() {
    return Wt().memoizedState;
  }
  function ad() {
    return Wt().memoizedState;
  }
  function gy(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Ke();
          t = _u(l);
          var u = mu(e, t, l);
          u !== null && (Ce(u, e, l), Za(u, e, l)), e = { cache: yr() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Sy(t, e, l) {
    var u = Ke();
    l = {
      lane: u,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Af(t) ? fd(e, l) : (l = cr(t, e, l, u), l !== null && (Ce(l, t, u), cd(l, e, u)));
  }
  function id(t, e, l) {
    var u = Ke();
    ka(t, e, l, u);
  }
  function ka(t, e, l, u) {
    var n = {
      lane: u,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Af(t)) fd(e, n);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var s = e.lastRenderedState, _ = i(s, l);
          if (n.hasEagerState = !0, n.eagerState = _, Qe(_, s))
            return lf(t, e, n, 0), Ut === null && ef(), !1;
        } catch {
        }
      if (l = cr(t, e, n, u), l !== null)
        return Ce(l, t, u), cd(l, e, u), !0;
    }
    return !1;
  }
  function Zr(t, e, l, u) {
    if (u = {
      lane: 2,
      revertLane: Hs(),
      gesture: null,
      action: u,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Af(t)) {
      if (e) throw Error(c(479));
    } else
      e = cr(
        t,
        l,
        u,
        2
      ), e !== null && Ce(e, t, 2);
  }
  function Af(t) {
    var e = t.alternate;
    return t === it || e !== null && e === it;
  }
  function fd(t, e) {
    Qn = Sf = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function cd(t, e, l) {
    if ((l & 4194048) !== 0) {
      var u = e.lanes;
      u &= t.pendingLanes, l |= u, e.lanes = l, rh(t, l);
    }
  }
  var Df = {
    readContext: oe,
    use: bf,
    useCallback: wt,
    useContext: wt,
    useEffect: wt,
    useImperativeHandle: wt,
    useLayoutEffect: wt,
    useInsertionEffect: wt,
    useMemo: wt,
    useReducer: wt,
    useRef: wt,
    useState: wt,
    useDebugValue: wt,
    useDeferredValue: wt,
    useTransition: wt,
    useSyncExternalStore: wt,
    useId: wt,
    useHostTransitionStatus: wt,
    useFormState: wt,
    useActionState: wt,
    useOptimistic: wt,
    useMemoCache: wt,
    useCacheRefresh: wt,
    useEffectEvent: wt
  }, rd = {
    readContext: oe,
    use: bf,
    useCallback: function(t, e) {
      return be().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: oe,
    useEffect: K0,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, Of(
        4194308,
        4,
        k0.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return Of(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      Of(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = be();
      e = e === void 0 ? null : e;
      var u = t();
      if (un) {
        au(!0);
        try {
          t();
        } finally {
          au(!1);
        }
      }
      return l.memoizedState = [u, e], u;
    },
    useReducer: function(t, e, l) {
      var u = be();
      if (l !== void 0) {
        var n = l(e);
        if (un) {
          au(!0);
          try {
            l(e);
          } finally {
            au(!1);
          }
        }
      } else n = e;
      return u.memoizedState = u.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, u.queue = t, t = t.dispatch = Sy.bind(
        null,
        it,
        t
      ), [u.memoizedState, t];
    },
    useRef: function(t) {
      var e = be();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = qr(t);
      var e = t.queue, l = id.bind(null, it, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: Vr,
    useDeferredValue: function(t, e) {
      var l = be();
      return Qr(l, t, e);
    },
    useTransition: function() {
      var t = qr(!1);
      return t = ed.bind(
        null,
        it,
        t.queue,
        !0,
        !1
      ), be().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var u = it, n = be();
      if (ct) {
        if (l === void 0)
          throw Error(c(407));
        l = l();
      } else {
        if (l = e(), Ut === null)
          throw Error(c(349));
        (dt & 127) !== 0 || C0(u, e, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: e };
      return n.queue = i, K0(x0.bind(null, u, i, t), [
        t
      ]), u.flags |= 2048, Ln(
        9,
        { destroy: void 0 },
        R0.bind(
          null,
          u,
          i,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = be(), e = Ut.identifierPrefix;
      if (ct) {
        var l = Ol, u = El;
        l = (u & ~(1 << 32 - Xe(u) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = Tf++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = hy++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Lr,
    useFormState: Q0,
    useActionState: Q0,
    useOptimistic: function(t) {
      var e = be();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = Zr.bind(
        null,
        it,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: Hr,
    useCacheRefresh: function() {
      return be().memoizedState = gy.bind(
        null,
        it
      );
    },
    useEffectEvent: function(t) {
      var e = be(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((Et & 2) !== 0)
          throw Error(c(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, sd = {
    readContext: oe,
    use: bf,
    useCallback: I0,
    useContext: oe,
    useEffect: Xr,
    useImperativeHandle: $0,
    useInsertionEffect: F0,
    useLayoutEffect: W0,
    useMemo: P0,
    useReducer: Ef,
    useRef: w0,
    useState: function() {
      return Ef(Fl);
    },
    useDebugValue: Vr,
    useDeferredValue: function(t, e) {
      var l = Wt();
      return td(
        l,
        Rt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Ef(Fl)[0], e = Wt().memoizedState;
      return [
        typeof t == "boolean" ? t : Wa(t),
        e
      ];
    },
    useSyncExternalStore: N0,
    useId: nd,
    useHostTransitionStatus: Lr,
    useFormState: j0,
    useActionState: j0,
    useOptimistic: function(t, e) {
      var l = Wt();
      return Y0(l, Rt, t, e);
    },
    useMemoCache: Hr,
    useCacheRefresh: ad,
    useEffectEvent: J0
  }, Ty = {
    readContext: oe,
    use: bf,
    useCallback: I0,
    useContext: oe,
    useEffect: Xr,
    useImperativeHandle: $0,
    useInsertionEffect: F0,
    useLayoutEffect: W0,
    useMemo: P0,
    useReducer: Br,
    useRef: w0,
    useState: function() {
      return Br(Fl);
    },
    useDebugValue: Vr,
    useDeferredValue: function(t, e) {
      var l = Wt();
      return Rt === null ? Qr(l, t, e) : td(
        l,
        Rt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Br(Fl)[0], e = Wt().memoizedState;
      return [
        typeof t == "boolean" ? t : Wa(t),
        e
      ];
    },
    useSyncExternalStore: N0,
    useId: nd,
    useHostTransitionStatus: Lr,
    useFormState: Z0,
    useActionState: Z0,
    useOptimistic: function(t, e) {
      var l = Wt();
      return Rt !== null ? Y0(l, Rt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: Hr,
    useCacheRefresh: ad,
    useEffectEvent: J0
  };
  function wr(t, e, l, u) {
    e = t.memoizedState, l = l(u, e), l = l == null ? e : V({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var Kr = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var u = Ke(), n = _u(u);
      n.payload = e, l != null && (n.callback = l), e = mu(t, n, u), e !== null && (Ce(e, t, u), Za(e, t, u));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var u = Ke(), n = _u(u);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = mu(t, n, u), e !== null && (Ce(e, t, u), Za(e, t, u));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Ke(), u = _u(l);
      u.tag = 2, e != null && (u.callback = e), e = mu(t, u, l), e !== null && (Ce(e, t, l), Za(e, t, l));
    }
  };
  function od(t, e, l, u, n, i, s) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(u, i, s) : e.prototype && e.prototype.isPureReactComponent ? !Ba(l, u) || !Ba(n, i) : !0;
  }
  function hd(t, e, l, u) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, u), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, u), e.state !== t && Kr.enqueueReplaceState(e, e.state, null);
  }
  function nn(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var u in e)
        u !== "ref" && (l[u] = e[u]);
    }
    if (t = t.defaultProps) {
      l === e && (l = V({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function dd(t) {
    tf(t);
  }
  function _d(t) {
    console.error(t);
  }
  function md(t) {
    tf(t);
  }
  function Mf(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function vd(t, e, l) {
    try {
      var u = t.onCaughtError;
      u(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Jr(t, e, l) {
    return l = _u(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Mf(t, e);
    }, l;
  }
  function yd(t) {
    return t = _u(t), t.tag = 3, t;
  }
  function gd(t, e, l, u) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = u.value;
      t.payload = function() {
        return n(i);
      }, t.callback = function() {
        vd(e, l, u);
      };
    }
    var s = l.stateNode;
    s !== null && typeof s.componentDidCatch == "function" && (t.callback = function() {
      vd(e, l, u), typeof n != "function" && (Eu === null ? Eu = /* @__PURE__ */ new Set([this]) : Eu.add(this));
      var _ = u.stack;
      this.componentDidCatch(u.value, {
        componentStack: _ !== null ? _ : ""
      });
    });
  }
  function py(t, e, l, u, n) {
    if (l.flags |= 32768, u !== null && typeof u == "object" && typeof u.then == "function") {
      if (e = l.alternate, e !== null && ku(
        e,
        l,
        n,
        !0
      ), l = he.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return ge === null ? Wf() : l.alternate === null && Kt === 0 && (Kt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, u === _f ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([u]) : e.add(u), Rs(t, u, n)), !1;
          case 22:
            return l.flags |= 65536, u === _f ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([u])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([u]) : l.add(u)), Rs(t, u, n)), !1;
        }
        throw Error(c(435, l.tag));
      }
      return Rs(t, u, n), Wf(), !1;
    }
    if (ct)
      return e = he.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, u !== dr && (t = Error(c(422), { cause: u }), Xa(ul(t, l)))) : (u !== dr && (e = Error(c(423), {
        cause: u
      }), Xa(
        ul(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, u = ul(u, l), n = Jr(
        t.stateNode,
        u,
        n
      ), Er(t, n), Kt !== 4 && (Kt = 2)), !1;
    var i = Error(c(520), { cause: u });
    if (i = ul(i, l), ni === null ? ni = [i] : ni.push(i), Kt !== 4 && (Kt = 2), e === null) return !0;
    u = ul(u, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = Jr(l.stateNode, u, t), Er(l, t), !1;
        case 1:
          if (e = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Eu === null || !Eu.has(i))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = yd(n), gd(
              n,
              t,
              l,
              u
            ), Er(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Fr = Error(c(461)), Pt = !1;
  function ue(t, e, l, u) {
    e.child = t === null ? b0(e, null, l, u) : ln(
      e,
      t.child,
      l,
      u
    );
  }
  function Sd(t, e, l, u, n) {
    l = l.render;
    var i = e.ref;
    if ("ref" in u) {
      var s = {};
      for (var _ in u)
        _ !== "ref" && (s[_] = u[_]);
    } else s = u;
    return $u(e), u = Cr(
      t,
      e,
      l,
      s,
      i,
      n
    ), _ = Rr(), t !== null && !Pt ? (xr(t, e, n), Wl(t, e, n)) : (ct && _ && ff(e), e.flags |= 1, ue(t, e, u, n), e.child);
  }
  function Td(t, e, l, u, n) {
    if (t === null) {
      var i = l.type;
      return typeof i == "function" && !rr(i) && i.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = i, pd(
        t,
        e,
        i,
        u,
        n
      )) : (t = nf(
        l.type,
        null,
        u,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (i = t.child, !ls(t, n)) {
      var s = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Ba, l(s, u) && t.ref === e.ref)
        return Wl(t, e, n);
    }
    return e.flags |= 1, t = Ll(i, u), t.ref = e.ref, t.return = e, e.child = t;
  }
  function pd(t, e, l, u, n) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (Ba(i, u) && t.ref === e.ref)
        if (Pt = !1, e.pendingProps = u = i, ls(t, n))
          (t.flags & 131072) !== 0 && (Pt = !0);
        else
          return e.lanes = t.lanes, Wl(t, e, n);
    }
    return Wr(
      t,
      e,
      l,
      u,
      n
    );
  }
  function bd(t, e, l, u) {
    var n = u.children, i = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), u.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | l : l, t !== null) {
          for (u = e.child = t.child, n = 0; u !== null; )
            n = n | u.lanes | u.childLanes, u = u.sibling;
          u = n & ~i;
        } else u = 0, e.child = null;
        return Ed(
          t,
          e,
          i,
          l,
          u
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && hf(
          e,
          i !== null ? i.cachePool : null
        ), i !== null ? z0(e, i) : zr(), A0(e);
      else
        return u = e.lanes = 536870912, Ed(
          t,
          e,
          i !== null ? i.baseLanes | l : l,
          l,
          u
        );
    } else
      i !== null ? (hf(e, i.cachePool), z0(e, i), gu(), e.memoizedState = null) : (t !== null && hf(e, null), zr(), gu());
    return ue(t, e, n, l), e.child;
  }
  function $a(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Ed(t, e, l, u, n) {
    var i = Sr();
    return i = i === null ? null : { parent: $t._currentValue, pool: i }, e.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, t !== null && hf(e, null), zr(), A0(e), t !== null && ku(t, e, u, !0), e.childLanes = n, null;
  }
  function Nf(t, e) {
    return e = Cf(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Od(t, e, l) {
    return ln(e, t.child, null, l), t = Nf(e, e.pendingProps), t.flags |= 2, je(e), e.memoizedState = null, t;
  }
  function by(t, e, l) {
    var u = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (ct) {
        if (u.mode === "hidden")
          return t = Nf(e, u), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, $a(null, t);
        if (Dr(e), (t = Bt) ? (t = k_(
          t,
          il
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: cu !== null ? { id: El, overflow: Ol } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = f0(t), l.return = e, e.child = l, ae = e, Bt = null)) : t = null, t === null) throw su(e);
        return e.lanes = 536870912, null;
      }
      return Nf(e, u);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var s = i.dehydrated;
      if (Dr(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = Od(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(c(558));
      else if (Pt || ku(t, e, l, !1), n = (l & t.childLanes) !== 0, Pt || n) {
        if (vu.current === null) {
          if (u = Ut, u !== null && (s = sh(u, l), s !== 0 && s !== i.retryLane))
            throw i.retryLane = s, Ku(t, s), Ce(u, t, s), Fr;
          Wf();
        }
        e = Od(
          t,
          e,
          l
        );
      } else
        t = i.treeContext, Bt = cl(s.nextSibling), ae = e, ct = !0, ru = null, il = !1, t !== null && s0(e, t), e = Nf(e, u), e.flags |= 134221824;
      return e;
    }
    return t = Ll(t.child, {
      mode: u.mode,
      children: u.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Zn(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(c(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Wr(t, e, l, u, n) {
    return $u(e), l = Cr(
      t,
      e,
      l,
      u,
      void 0,
      n
    ), u = Rr(), t !== null && !Pt ? (xr(t, e, n), Wl(t, e, n)) : (ct && u && ff(e), e.flags |= 1, ue(t, e, l, n), e.child);
  }
  function zd(t, e, l, u, n, i) {
    return $u(e), e.updateQueue = null, l = M0(
      e,
      u,
      l,
      n
    ), D0(t), u = Rr(), t !== null && !Pt ? (xr(t, e, i), Wl(t, e, i)) : (ct && u && ff(e), e.flags |= 1, ue(t, e, l, i), e.child);
  }
  function Ad(t, e, l, u, n) {
    if ($u(e), e.stateNode === null) {
      var i = Hn, s = l.contextType;
      typeof s == "object" && s !== null && (i = oe(s)), i = new l(u, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Kr, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = u, i.state = e.memoizedState, i.refs = {}, pr(e), s = l.contextType, i.context = typeof s == "object" && s !== null ? oe(s) : Hn, i.state = e.memoizedState, s = l.getDerivedStateFromProps, typeof s == "function" && (wr(
        e,
        l,
        s,
        u
      ), i.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (s = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), s !== i.state && Kr.enqueueReplaceState(i, i.state, null), Ka(e, u, i, n), wa(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), u = !0;
    } else if (t === null) {
      i = e.stateNode;
      var _ = e.memoizedProps, T = nn(l, _);
      i.props = T;
      var D = i.context, R = l.contextType;
      s = Hn, typeof R == "object" && R !== null && (s = oe(R));
      var Y = l.getDerivedStateFromProps;
      R = typeof Y == "function" || typeof i.getSnapshotBeforeUpdate == "function", _ = e.pendingProps !== _, R || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (_ || D !== s) && hd(
        e,
        i,
        u,
        s
      ), du = !1;
      var z = e.memoizedState;
      i.state = z, Ka(e, u, i, n), wa(), D = e.memoizedState, _ || z !== D || du ? (typeof Y == "function" && (wr(
        e,
        l,
        Y,
        u
      ), D = e.memoizedState), (T = du || od(
        e,
        l,
        T,
        u,
        z,
        D,
        s
      )) ? (R || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = u, e.memoizedState = D), i.props = u, i.state = D, i.context = s, u = T) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), u = !1);
    } else {
      i = e.stateNode, br(t, e), s = e.memoizedProps, R = nn(l, s), i.props = R, Y = e.pendingProps, z = i.context, D = l.contextType, T = Hn, typeof D == "object" && D !== null && (T = oe(D)), _ = l.getDerivedStateFromProps, (D = typeof _ == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== Y || z !== T) && hd(
        e,
        i,
        u,
        T
      ), du = !1, z = e.memoizedState, i.state = z, Ka(e, u, i, n), wa();
      var C = e.memoizedState;
      s !== Y || z !== C || du || t !== null && t.dependencies !== null && sf(t.dependencies) ? (typeof _ == "function" && (wr(
        e,
        l,
        _,
        u
      ), C = e.memoizedState), (R = du || od(
        e,
        l,
        R,
        u,
        z,
        C,
        T
      ) || t !== null && t.dependencies !== null && sf(t.dependencies)) ? (D || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(u, C, T), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        u,
        C,
        T
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), e.memoizedProps = u, e.memoizedState = C), i.props = u, i.state = C, i.context = T, u = R) : (typeof i.componentDidUpdate != "function" || s === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), u = !1);
    }
    return i = u, Zn(t, e), u = (e.flags & 128) !== 0, i || u ? (i = e.stateNode, l = u && typeof l.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && u ? (e.child = ln(
      e,
      t.child,
      null,
      n
    ), e.child = ln(
      e,
      null,
      l,
      n
    )) : ue(t, e, l, n), e.memoizedState = i.state, t = e.child) : t = Wl(
      t,
      e,
      n
    ), t;
  }
  function Dd(t, e, l, u) {
    return Fu(), e.flags |= 256, ue(t, e, l, u), e.child;
  }
  var kr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function $r(t) {
    return { baseLanes: t, cachePool: v0() };
  }
  function Ir(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= we), t;
  }
  function Md(t, e, l) {
    var u = e.pendingProps, n = !1, i = (e.flags & 128) !== 0, s;
    if ((s = i) || (s = t !== null && t.memoizedState === null ? !1 : (de.current & 2) !== 0), s && (n = !0, e.flags &= -129), s = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (ct) {
        if (n ? yu(e) : gu(), (t = Bt) ? (t = k_(
          t,
          il
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: cu !== null ? { id: El, overflow: Ol } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = f0(t), l.return = e, e.child = l, ae = e, Bt = null)) : t = null, t === null) throw su(e);
        return $s(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = u.children, u = u.fallback, n ? (gu(), n = e.mode, i = Cf(
        { mode: "hidden", children: i },
        n
      ), u = Ju(
        u,
        n,
        l,
        null
      ), i.return = e, u.return = e, i.sibling = u, e.child = i, u = e.child, u.memoizedState = $r(l), u.childLanes = Ir(
        t,
        s,
        l
      ), e.memoizedState = kr, $a(null, u)) : (yu(e), Pr(e, i));
    }
    var _ = t.memoizedState;
    if (_ !== null) {
      var T = _.dehydrated;
      if (T !== null)
        return Ey(
          t,
          e,
          i,
          s,
          u,
          T,
          _,
          l
        );
    }
    return n ? (gu(), n = u.fallback, i = e.mode, _ = t.child, T = _.sibling, u = Ll(_, {
      mode: "hidden",
      children: u.children
    }), u.subtreeFlags = _.subtreeFlags & 1206910976, T !== null ? n = Ll(T, n) : (n = Ju(
      n,
      i,
      l,
      null
    ), n.flags |= 2), n.return = e, u.return = e, u.sibling = n, e.child = u, $a(null, u), u = e.child, n = t.child.memoizedState, n === null ? n = $r(l) : (i = n.cachePool, i !== null ? (_ = $t._currentValue, i = i.parent !== _ ? { parent: _, pool: _ } : i) : i = v0(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: i
    }), u.memoizedState = n, u.childLanes = Ir(
      t,
      s,
      l
    ), e.memoizedState = kr, $a(t.child, u)) : (yu(e), l = t.child, t = l.sibling, l = Ll(l, {
      mode: "visible",
      children: u.children
    }), l.return = e, l.sibling = null, t !== null && (s = e.deletions, s === null ? (e.deletions = [t], e.flags |= 16) : s.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Pr(t, e) {
    return e = Cf(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Cf(t, e) {
    return t = Ae(22, t, null, e), t.lanes = 0, t;
  }
  function Rf(t, e, l) {
    return ln(e, t.child, null, l), t = Pr(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Ey(t, e, l, u, n, i, s, _) {
    if (l)
      return e.flags & 256 ? (yu(e), e.flags &= -257, Rf(
        t,
        e,
        _
      )) : e.memoizedState !== null ? (gu(), e.child = t.child, e.flags |= 128, null) : (gu(), i = n.fallback, s = e.mode, n = Cf(
        { mode: "visible", children: n.children },
        s
      ), i = Ju(
        i,
        s,
        _,
        null
      ), i.flags |= 2, n.return = e, i.return = e, n.sibling = i, e.child = n, ln(e, t.child, null, _), n = e.child, n.memoizedState = $r(_), n.childLanes = Ir(
        t,
        u,
        _
      ), e.memoizedState = kr, $a(null, n));
    if (yu(e), $s(i)) {
      if (u = i.nextSibling && i.nextSibling.dataset, u) var T = u.dgst;
      return u = T, u !== "" && (n = Error(c(419)), n.stack = "", n.digest = u, Xa({ value: n, source: null, stack: null })), Rf(
        t,
        e,
        _
      );
    }
    if (Pt || ku(t, e, _, !1), u = (_ & t.childLanes) !== 0, Pt || u) {
      if (vu.current !== null)
        return Rf(
          t,
          e,
          _
        );
      if (u = Ut, u !== null && (n = sh(
        u,
        _
      ), n !== 0 && n !== s.retryLane))
        throw s.retryLane = n, Ku(t, n), Ce(u, t, n), Fr;
      return ks(i) || Wf(), Rf(
        t,
        e,
        _
      );
    }
    return ks(i) ? (e.flags |= 192, e.child = t.child, null) : (t = s.treeContext, Bt = cl(i.nextSibling), ae = e, ct = !0, ru = null, il = !1, t !== null && s0(e, t), e = Pr(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function Nd(t, e, l) {
    t.lanes |= e;
    var u = t.alternate;
    u !== null && (u.lanes |= e), rf(t.return, e, l);
  }
  function Cd(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && gf(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function xf(t, e, l, u, n, i) {
    var s = t.memoizedState;
    s === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: u,
      tail: l,
      tailMode: n,
      treeForkCount: i
    } : (s.isBackwards = e, s.rendering = null, s.renderingStartTime = 0, s.last = u, s.tail = l, s.tailMode = n, s.treeForkCount = i);
  }
  function ts(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function es(t, e, l) {
    var u = e.pendingProps, n = u.revealOrder, i = u.tail;
    u = u.children;
    var s = de.current;
    if (e.flags & 128)
      return Ja(e, s), null;
    var _ = (s & 2) !== 0;
    if (_ ? (s = s & 1 | 2, e.flags |= 128) : s &= 1, Ja(e, s), n === "backwards" && t !== null ? (ts(t), ue(t, e, u, l), ts(t)) : ue(t, e, u, l), u = ct ? Ga : 0, !_ && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Nd(t, l, e);
        else if (t.tag === 19)
          Nd(t, l, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (n) {
      case "backwards":
        l = Cd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, ts(e)), xf(
          e,
          !0,
          n,
          null,
          i,
          u
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = e.child, e.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && gf(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        xf(
          e,
          !0,
          l,
          null,
          i,
          u
        );
        break;
      case "together":
        xf(
          e,
          !1,
          null,
          null,
          void 0,
          u
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        l = Cd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), xf(
          e,
          !1,
          n,
          l,
          i,
          u
        );
    }
    return e.child;
  }
  function Rd(t, e, l) {
    var u = e.pendingProps;
    return ou(e, e.type, u.value), ue(t, e, u.children, l), e.child;
  }
  function Wl(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), bu |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (ku(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(c(153));
    if (e.child !== null) {
      for (t = e.child, l = Ll(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = Ll(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function ls(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && sf(t)));
  }
  function Oy(t, e, l) {
    switch (e.tag) {
      case 3:
        Bi(e, e.stateNode.containerInfo), ou(e, $t, t.memoizedState.cache), Fu();
        break;
      case 27:
      case 5:
        Nc(e);
        break;
      case 4:
        Bi(e, e.stateNode.containerInfo);
        break;
      case 10:
        ou(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, Dr(e), null;
        break;
      case 13:
        var u = e.memoizedState;
        if (u !== null) {
          if (u.dehydrated !== null)
            return yu(e), e.flags |= 128, null;
          u = ku(
            t,
            e,
            l,
            !1
          );
          var n = e.child.childLanes;
          return u || (l & n) !== 0 ? Md(t, e, l) : (yu(e), t = Wl(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        yu(e);
        break;
      case 19:
        if (e.flags & 128)
          return es(
            t,
            e,
            l
          );
        if (n = (t.flags & 128) !== 0, u = (l & e.childLanes) !== 0, u || (ku(
          t,
          e,
          l,
          !1
        ), u = (l & e.childLanes) !== 0), n) {
          if (u)
            return es(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Ja(e, de.current), u) break;
        return null;
      case 22:
        return e.lanes = 0, bd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        ou(e, $t, t.memoizedState.cache);
    }
    return Wl(t, e, l);
  }
  function xd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Pt = !0;
      else {
        if (!ls(t, l) && (e.flags & 128) === 0)
          return Pt = !1, Oy(
            t,
            e,
            l
          );
        Pt = (t.flags & 131072) !== 0;
      }
    else
      Pt = !1, ct && (e.flags & 1048576) !== 0 && r0(e, Ga, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var u = e.pendingProps;
          if (t = tn(e.elementType), e.type = t, typeof t == "function")
            rr(t) ? (u = nn(t, u), e.tag = 1, e = Ad(
              null,
              e,
              t,
              u,
              l
            )) : (e.tag = 0, e = Wr(
              null,
              e,
              t,
              u,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === W) {
                e.tag = 11, e = Sd(
                  null,
                  e,
                  t,
                  u,
                  l
                );
                break t;
              } else if (n === zt) {
                e.tag = 14, e = Td(
                  null,
                  e,
                  t,
                  u,
                  l
                );
                break t;
              } else if (n === Q) {
                e.tag = 10, e.type = t, e = Rd(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = Tt(t) || t, Error(c(306, e, ""));
          }
        }
        return e;
      case 0:
        return Wr(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return u = e.type, n = nn(
          u,
          e.pendingProps
        ), Ad(
          t,
          e,
          u,
          n,
          l
        );
      case 3:
        t: {
          if (Bi(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(c(387));
          u = e.pendingProps;
          var i = e.memoizedState;
          n = i.element, br(t, e), Ka(e, u, null, l);
          var s = e.memoizedState;
          if (u = s.cache, ou(e, $t, u), u !== i.cache && vr(
            e,
            [$t],
            l,
            !0
          ), wa(), u = s.element, i.isDehydrated)
            if (i = {
              element: u,
              isDehydrated: !1,
              cache: s.cache
            }, e.updateQueue.baseState = i, e.memoizedState = i, e.flags & 256) {
              e = Dd(
                t,
                e,
                u,
                l
              );
              break t;
            } else if (u !== n) {
              n = ul(
                Error(c(424)),
                e
              ), Xa(n), e = Dd(
                t,
                e,
                u,
                l
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Bt = cl(t.firstChild), ae = e, ct = !0, ru = null, il = !0, l = b0(
                e,
                null,
                u,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
          else {
            if (Fu(), u === n) {
              e = Wl(
                t,
                e,
                l
              );
              break t;
            }
            ue(t, e, u, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Zn(t, e), t === null ? (l = um(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : ct || (e.stateNode = B_(
          e.type,
          e.pendingProps,
          uu.current,
          e
        )) : e.memoizedState = um(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Nc(e), t === null && ct && (u = e.stateNode = P_(
          e.type,
          e.pendingProps,
          uu.current
        ), ae = e, il = !0, n = Bt, Au(e.type) ? (Is = n, Bt = cl(u.firstChild)) : Bt = n), ue(
          t,
          e,
          e.pendingProps.children,
          l
        ), Zn(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && ct && ((n = u = Bt) && (u = gg(
          u,
          e.type,
          e.pendingProps,
          il
        ), u !== null ? (e.stateNode = u, ae = e, Bt = cl(u.firstChild), il = !1, n = !0) : n = !1), n || su(e)), Nc(e), n = e.type, i = e.pendingProps, s = t !== null ? t.memoizedProps : null, u = i.children, Ls(n, i) ? u = null : s !== null && Ls(n, s) && (e.flags |= 32), e.memoizedState !== null && (n = Cr(
          t,
          e,
          dy,
          null,
          null,
          l
        ), ca._currentValue = n), Zn(t, e), ue(t, e, u, l), e.child;
      case 6:
        return t === null && ct && ((t = l = Bt) && (l = Sg(
          l,
          e.pendingProps,
          il
        ), l !== null ? (e.stateNode = l, ae = e, Bt = null, t = !0) : t = !1), t || su(e)), null;
      case 13:
        return Md(t, e, l);
      case 4:
        return Bi(
          e,
          e.stateNode.containerInfo
        ), u = e.pendingProps, t === null ? e.child = ln(
          e,
          null,
          u,
          l
        ) : ue(t, e, u, l), e.child;
      case 11:
        return Sd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return u = e.pendingProps, Zn(t, e), ue(t, e, u, l), e.child;
      case 8:
        return ue(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return ue(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return Rd(t, e, l);
      case 9:
        return n = e.type._context, u = e.pendingProps.children, $u(e), n = oe(n), u = u(n), e.flags |= 1, ue(t, e, u, l), e.child;
      case 14:
        return Td(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return pd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return es(t, e, l);
      case 31:
        return by(t, e, l);
      case 22:
        return bd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return $u(e), u = oe($t), t === null ? (n = Sr(), n === null && (n = Ut, i = yr(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), e.memoizedState = { parent: u, cache: n }, pr(e), ou(e, $t, n)) : ((t.lanes & l) !== 0 && (br(t, e), Ka(e, null, null, l), wa()), n = t.memoizedState, i = e.memoizedState, n.parent !== u ? (n = { parent: u, cache: u }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), ou(e, $t, u)) : (u = i.cache, ou(e, $t, u), u !== n.cache && vr(
          e,
          [$t],
          l,
          !0
        ))), ue(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), u = e.pendingProps, u.name != null && u.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : ct && ff(e), t !== null && t.memoizedProps.name !== u.name ? e.flags |= 4194816 : Zn(t, e), ue(t, e, u.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(c(156, e.tag));
  }
  function kl(t) {
    t.flags |= 4;
  }
  function us(t, e, l, u, n) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = l === null ? fm(e, u) : fm(e, u) && (u.src !== l.src || u.srcSet !== l.srcSet)), i) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (d_()) t.flags |= 8192;
        else
          throw en = _f, Tr;
    } else t.flags &= -16777217;
  }
  function Ud(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !cm(e))
      if (d_()) t.flags |= 8192;
      else
        throw en = _f, Tr;
  }
  function Uf(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? fh() : 536870912, t.lanes |= e, Wn |= e);
  }
  function Ia(t, e) {
    if (!ct)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = t.tail, u = null; l !== null; )
            l.alternate !== null && (u = l), l = l.sibling;
          u === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : u.sibling = null;
          break;
        default:
          for (e = t.tail, l = null; e !== null; )
            e.alternate !== null && (l = e), e = e.sibling;
          l === null ? t.tail = null : l.sibling = null;
      }
  }
  function qt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, u = 0;
    if (e)
      for (var n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, u |= n.subtreeFlags & 1206910976, u |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, u |= n.subtreeFlags, u |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= u, t.childLanes = l, e;
  }
  function zy(t, e, l) {
    var u = e.pendingProps;
    switch (hr(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return qt(e), null;
      case 1:
        return qt(e), null;
      case 3:
        return l = e.stateNode, u = null, t !== null && (u = t.memoizedState.cache), e.memoizedState.cache !== u && (e.flags |= 2048), Kl($t), pn(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (qn(e) ? kl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, _r())), qt(e), null;
      case 26:
        var n = e.type, i = e.memoizedState;
        return t === null ? (kl(e), i !== null ? (qt(e), Ud(e, i)) : (qt(e), us(
          e,
          n,
          null,
          u,
          l
        ))) : i ? i !== t.memoizedState ? (kl(e), qt(e), Ud(e, i)) : (qt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== u && kl(e), qt(e), us(
          e,
          n,
          t,
          u,
          l
        )), null;
      case 27:
        if (qi(e), l = uu.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== u && kl(e);
        else {
          if (!u) {
            if (e.stateNode === null)
              throw Error(c(166));
            return qt(e), e.subtreeFlags &= -33554433, null;
          }
          t = pl.current, qn(e) ? o0(e) : (t = P_(n, u, l), e.stateNode = t, kl(e));
        }
        return qt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (qi(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== u && kl(e);
        else {
          if (!u) {
            if (e.stateNode === null)
              throw Error(c(166));
            return qt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = pl.current, qn(e))
            o0(e);
          else {
            var s = ri(
              uu.current
            );
            switch (i) {
              case 1:
                i = s.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                i = s.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    i = s.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    i = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    i = s.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof u.is == "string" ? s.createElement("select", {
                      is: u.is
                    }) : s.createElement("select"), u.multiple ? i.multiple = !0 : u.size && (i.size = u.size);
                    break;
                  default:
                    i = typeof u.is == "string" ? s.createElement(n, { is: u.is }) : s.createElement(n);
                }
            }
            i[se] = e, i[ze] = u;
            t: for (s = e.child; s !== null; ) {
              if (s.tag === 5 || s.tag === 6)
                i.appendChild(s.stateNode);
              else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                s.child.return = s, s = s.child;
                continue;
              }
              if (s === e) break t;
              for (; s.sibling === null; ) {
                if (s.return === null || s.return === e)
                  break t;
                s = s.return;
              }
              s.sibling.return = s.return, s = s.sibling;
            }
            e.stateNode = i;
            t: switch (me(i, n, u), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                u = !!u.autoFocus;
                break t;
              case "img":
                u = !0;
                break t;
              default:
                u = !1;
            }
            u && kl(e);
          }
        }
        return qt(e), e.subtreeFlags &= -33554433, us(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== u && kl(e);
        else {
          if (typeof u != "string" && e.stateNode === null)
            throw Error(c(166));
          if (t = uu.current, qn(e)) {
            if (t = e.stateNode, l = e.memoizedProps, u = null, n = ae, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  u = n.memoizedProps;
              }
            t[se] = e, t = !!(t.nodeValue === l || u !== null && u.suppressHydrationWarning === !0 || x_(t.nodeValue, l)), t || su(e, !0);
          } else
            t = ri(t).createTextNode(
              u
            ), t[se] = e, e.stateNode = t;
        }
        return qt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (u = qn(e), l !== null) {
            if (t === null) {
              if (!u) throw Error(c(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(c(557));
              t[se] = e;
            } else
              Fu(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            qt(e), t = !1;
          } else
            l = _r(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (je(e), e) : (je(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(c(558));
        }
        return qt(e), null;
      case 13:
        if (u = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = qn(e), u !== null && u.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(c(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(c(317));
              n[se] = e;
            } else
              Fu(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            qt(e), n = !1;
          } else
            n = _r(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (je(e), e) : (je(e), null);
        }
        return je(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = u !== null, t = t !== null && t.memoizedState !== null, l && (u = e.child, n = null, u.alternate !== null && u.alternate.memoizedState !== null && u.alternate.memoizedState.cachePool !== null && (n = u.alternate.memoizedState.cachePool.pool), i = null, u.memoizedState !== null && u.memoizedState.cachePool !== null && (i = u.memoizedState.cachePool.pool), i !== n && (u.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), Uf(e, e.updateQueue), qt(e), null);
      case 4:
        return pn(), t === null && Gs(e.stateNode.containerInfo), e.flags |= 67108864, qt(e), null;
      case 10:
        return Kl(e.type), qt(e), null;
      case 19:
        if (Mr(e), u = e.memoizedState, u === null) return qt(e), null;
        if (n = (e.flags & 128) !== 0, i = u.rendering, i === null)
          if (n) Ia(u, !1);
          else {
            if (Kt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = gf(t), i !== null) {
                  for (e.flags |= 128, Ia(u, !1), t = i.updateQueue, e.updateQueue = t, Uf(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    i0(l, t), l = l.sibling;
                  return Ja(
                    e,
                    de.current & 1 | 2
                  ), ct && Zl(e, u.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            u.tail !== null && qe() > wf && (e.flags |= 128, n = !0, Ia(u, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = gf(i), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, Uf(e, t), Ia(u, !0), u.tail === null && u.tailMode !== "collapsed" && u.tailMode !== "visible" && !i.alternate && !ct)
                return qt(e), null;
            } else
              2 * qe() - u.renderingStartTime > wf && l !== 536870912 && (e.flags |= 128, n = !0, Ia(u, !1), e.lanes = 4194304);
          u.isBackwards ? (i.sibling = e.child, e.child = i) : (t = u.last, t !== null ? t.sibling = i : e.child = i, u.last = i);
        }
        if (u.tail !== null) {
          t = u.tail;
          t: {
            for (l = t; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break t;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return u.rendering = t, u.tail = t.sibling, u.renderingStartTime = qe(), t.sibling = null, i = de.current, i = n ? i & 1 | 2 : i & 1, u.tailMode === "visible" || u.tailMode === "collapsed" || !l || ct ? Ja(e, i) : (l = i, Yt(he, e), Yt(de, l), ge === null && (ge = e)), ct && Zl(e, u.treeForkCount), t;
        }
        return qt(e), null;
      case 22:
      case 23:
        return je(e), Ar(), u = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== u && (e.flags |= 8192) : u && (e.flags |= 8192), u ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (qt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : qt(e), l = e.updateQueue, l !== null && Uf(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), u = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (u = e.memoizedState.cachePool.pool), u !== l && (e.flags |= 2048), t !== null && re(Pu), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Kl($t), qt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, qt(e), null;
    }
    throw Error(c(156, e.tag));
  }
  function Ay(t, e) {
    switch (hr(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Kl($t), pn(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return qi(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (je(e), e.alternate === null)
            throw Error(c(340));
          Fu();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (je(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(c(340));
          Fu();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return Mr(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return pn(), null;
      case 10:
        return Kl(e.type), null;
      case 22:
      case 23:
        return je(e), Ar(), t !== null && re(Pu), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Kl($t), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Hd(t, e) {
    switch (hr(e), e.tag) {
      case 3:
        Kl($t), pn();
        break;
      case 26:
      case 27:
      case 5:
        qi(e);
        break;
      case 4:
        pn();
        break;
      case 31:
        e.memoizedState !== null && je(e);
        break;
      case 13:
        je(e);
        break;
      case 19:
        Mr(e);
        break;
      case 10:
        Kl(e.type);
        break;
      case 22:
      case 23:
        je(e), Ar(), t !== null && re(Pu);
        break;
      case 24:
        Kl($t);
    }
  }
  function Pa(t, e) {
    try {
      var l = e.updateQueue, u = l !== null ? l.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            u = void 0;
            var i = l.create, s = l.inst;
            u = i(), s.destroy = u;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (_) {
      Mt(e, e.return, _);
    }
  }
  function Su(t, e, l) {
    try {
      var u = e.updateQueue, n = u !== null ? u.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        u = i;
        do {
          if ((u.tag & t) === t) {
            var s = u.inst, _ = s.destroy;
            if (_ !== void 0) {
              s.destroy = void 0, n = e;
              var T = l, D = _;
              try {
                D();
              } catch (R) {
                Mt(
                  n,
                  T,
                  R
                );
              }
            }
          }
          u = u.next;
        } while (u !== i);
      }
    } catch (R) {
      Mt(e, e.return, R);
    }
  }
  function Yd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        O0(e, l);
      } catch (u) {
        Mt(t, t.return, u);
      }
    }
  }
  function Bd(t, e, l) {
    l.props = nn(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (u) {
      Mt(t, e, u);
    }
  }
  function zl(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var u = t.stateNode;
            break;
          case 30:
            var n = t.stateNode, i = Ql(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== i) && (n.ref = L_(i)), u = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var s = new Je(t);
              b(
                t.child,
                !1,
                vg,
                s,
                void 0,
                void 0
              ), t.stateNode = s;
            }
            u = t.stateNode;
            break;
          default:
            u = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(u) : l.current = u;
      }
    } catch (_) {
      Mt(t, e, _);
    }
  }
  function _e(t, e) {
    var l = t.ref, u = t.refCleanup;
    if (l !== null)
      if (typeof u == "function")
        try {
          u();
        } catch (n) {
          Mt(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Mt(t, e, n);
        }
      else l.current = null;
  }
  function Hf(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        W_(
          t.stateNode,
          e[l]
        );
  }
  function qd(t) {
    for (var e = t.return; e !== null && (as(e) && W_(t.stateNode, e.stateNode), !ns(e)); )
      e = e.return;
  }
  function ti(t) {
    for (var e = t.return; e !== null && (as(e) && yg(t.stateNode, e.stateNode), !ns(e)); )
      e = e.return;
  }
  function ns(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function as(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function is(t) {
    var e = t.type, l = t.memoizedProps, u = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && u.focus();
          break t;
        case "img":
          l.src ? u.src = l.src : l.srcSet && (u.srcset = l.srcSet);
      }
    } catch (n) {
      Mt(t, t.return, n);
    }
  }
  function fs(t, e, l) {
    try {
      var u = t.stateNode;
      Iy(u, t.type, l, e), u[ze] = e;
    } catch (n) {
      Mt(t, t.return, n);
    }
  }
  function Gd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Au(t.type) || t.tag === 4;
  }
  function cs(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Gd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Au(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function rs(t, e, l, u) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = bl)), Hf(t, u), pt = !0;
    else if (n !== 4 && (n === 27 && (Hf(t, u), u = null, Au(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (rs(
        t,
        e,
        l,
        u
      ), t = t.sibling; t !== null; )
        rs(
          t,
          e,
          l,
          u
        ), t = t.sibling;
  }
  function Yf(t, e, l, u) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), Hf(t, u), pt = !0;
    else if (n !== 4 && (n === 27 && (Hf(t, u), u = null, Au(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (Yf(
        t,
        e,
        l,
        u
      ), t = t.sibling; t !== null; )
        Yf(
          t,
          e,
          l,
          u
        ), t = t.sibling;
  }
  function Xd(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var u = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      me(e, u, l), e[se] = t, e[ze] = l;
    } catch (i) {
      Mt(t, t.return, i);
    }
  }
  var Bf = !1, Le = null;
  function Vd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Bf = !0);
  }
  var Al = null;
  function Qd() {
    var t = Al;
    return Al = null, t;
  }
  var De = 0;
  function wn(t, e, l, u, n) {
    return De = 0, jd(
      t.child,
      e,
      l,
      u,
      n
    );
  }
  function jd(t, e, l, u, n) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var s = t.stateNode;
        if (u !== null) {
          var _ = Ks(s);
          u.push(_), _.view && (i = !0);
        } else
          i || Ks(s).view && (i = !0);
        Bf = !0, Q_(
          s,
          De === 0 ? e : e + "_" + De,
          l
        ), De++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || jd(
        t.child,
        e,
        l,
        u,
        n
      ) && (i = !0));
      t = t.sibling;
    }
    return i;
  }
  function Dl(t, e) {
    for (; t !== null; )
      t.tag === 5 ? j_(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || Dl(
        t.child,
        e
      )), t = t.sibling;
  }
  function qf(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (qf(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(c(544));
          var l = e.name;
          e = jl(e.default, e.share), e !== "none" && (wn(
            t,
            l,
            e,
            null,
            !1
          ) || Dl(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function ss(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, u = t.memoizedProps, n = Ql(u, l), i = jl(
        u.default,
        l.paired ? u.share : u.enter
      );
      i !== "none" ? wn(t, n, i, null, !1) ? (qf(t), l.paired || e || Pn(t, u.onEnter)) : Dl(t.child, !1) : qf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ss(t, e), t = t.sibling;
    else qf(t);
  }
  function os(t) {
    if (Le !== null && Le.size !== 0) {
      var e = Le;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, u = l.name;
              if (u != null && u !== "auto") {
                var n = e.get(u);
                if (n !== void 0) {
                  var i = jl(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (wn(
                    t,
                    u,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, n.paired = i, i.paired = n, Pn(t, l.onShare)) : Dl(t.child, !1)), e.delete(u), e.size === 0) break;
                }
              }
            }
            os(t);
          }
          t = t.sibling;
        }
    }
  }
  function hs(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = Ql(e, t.stateNode), u = Le !== null ? Le.get(l) : void 0, n = jl(
        e.default,
        u !== void 0 ? e.share : e.exit
      );
      n !== "none" && (wn(t, l, n, null, !1) ? u !== void 0 ? (n = t.stateNode, u.paired = n, n.paired = u, Le.delete(l), Pn(t, e.onShare)) : Pn(t, e.onExit) : Dl(t.child, !1)), Le !== null && os(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        hs(t), t = t.sibling;
    else
      Le !== null && os(t);
  }
  function Ld(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = Ql(e, t.stateNode);
        e = jl(e.default, e.update), t.flags &= -5, e !== "none" && wn(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Ld(t);
      t = t.sibling;
    }
  }
  function ds(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, Dl(t.child, !1));
          }
          ds(t);
        }
        t = t.sibling;
      }
  }
  function Gf(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, Dl(t.child, !1), ds(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Gf(t), t = t.sibling;
    else ds(t);
  }
  function Zd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? Dl(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Zd(t), t = t.sibling;
  }
  function _s(t, e, l, u, n, i, s) {
    for (var _ = !1; e !== null; ) {
      if (e.tag === 5) {
        var T = e.stateNode;
        if (i !== null && De < i.length) {
          var D = i[De], R = Ks(T);
          (D.view || R.view) && (_ = !0);
          var Y;
          if (Y = (t.flags & 4) === 0)
            if (R.clip) Y = !0;
            else {
              Y = D.rect;
              var z = R.rect;
              Y = Y.y !== z.y || Y.x !== z.x || Y.height !== z.height || Y.width !== z.width;
            }
          Y && (t.flags |= 4), R.abs ? R = !D.abs : (D = D.rect, R = R.rect, R = D.height !== R.height || D.width !== R.width), R && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Q_(
          T,
          De === 0 ? l : l + "_" + De,
          n
        ), _ && (t.flags & 4) !== 0 || (Al === null && (Al = []), Al.push(
          T,
          De === 0 ? u : u + "_" + De,
          e.memoizedProps
        )), De++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && s ? t.flags |= e.flags & 32 : _s(
        t,
        e.child,
        l,
        u,
        n,
        i,
        s
      ) && (_ = !0));
      e = e.sibling;
    }
    return _;
  }
  function wd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, u = t.stateNode, n = Ql(l, u), i = jl(l.default, l.update), s;
        s = t.memoizedState, t.memoizedState = null, u = t;
        var _ = t.child;
        De = 0, n = _s(
          u,
          _,
          n,
          n,
          i,
          s,
          !1
        ), (t.flags & 4) !== 0 && n && Pn(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && wd(t);
      t = t.sibling;
    }
  }
  var ie = !1, At = !1, Ml = !1, ms = !1, Kd = typeof WeakSet == "function" ? WeakSet : Set, fe = null, Nl = !1, ei = !1, Xf = !1, vs = !1;
  function Dy(t, e, l) {
    if (t = t.containerInfo, Qs = ra, t = kh(t), lr(t)) {
      if ("selectionStart" in t)
        var u = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          u = (u = t.ownerDocument) && u.defaultView || window;
          var n = u.getSelection && u.getSelection();
          if (n && n.rangeCount !== 0) {
            u = n.anchorNode;
            var i = n.anchorOffset, s = n.focusNode;
            n = n.focusOffset;
            try {
              u.nodeType, s.nodeType;
            } catch {
              u = null;
              break t;
            }
            var _ = 0, T = -1, D = -1, R = 0, Y = 0, z = t, C = null;
            e: for (; ; ) {
              for (var K; z !== u || i !== 0 && z.nodeType !== 3 || (T = _ + i), z !== s || n !== 0 && z.nodeType !== 3 || (D = _ + n), z.nodeType === 3 && (_ += z.nodeValue.length), (K = z.firstChild) !== null; )
                C = z, z = K;
              for (; ; ) {
                if (z === t) break e;
                if (C === u && ++R === i && (T = _), C === s && ++Y === n && (D = _), (K = z.nextSibling) !== null) break;
                z = C, C = z.parentNode;
              }
              z = K;
            }
            u = T === -1 || D === -1 ? null : { start: T, end: D };
          } else u = null;
        }
      u = u || { start: 0, end: 0 };
    } else u = null;
    for (js = { focusedElem: t, selectionRange: u }, ra = !1, l = (l & 335544064) === l, fe = e, e = l ? 9270 : 1024; fe !== null; ) {
      if (t = fe, l && (u = t.deletions, u !== null))
        for (i = 0; i < u.length; i++)
          l && hs(u[i]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Vd(t), Vf(l);
      else {
        if (t.tag === 22) {
          if (u = t.alternate, t.memoizedState !== null) {
            u !== null && u.memoizedState === null && l && hs(u), Vf(l);
            continue;
          } else if (u !== null && u.memoizedState !== null) {
            l && Vd(t), Vf(l);
            continue;
          }
        }
        u = t.child, (t.subtreeFlags & e) !== 0 && u !== null ? (u.return = t, fe = u) : (l && Ld(t), Vf(l));
      }
    }
    Le = null;
  }
  function Vf(t) {
    for (; fe !== null; ) {
      var e = fe, l = t, u = e.alternate, n = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && u !== null) {
            l = void 0, n = u.memoizedProps, u = u.memoizedState;
            var i = e.stateNode;
            try {
              var s = nn(
                e.type,
                n
              );
              l = i.getSnapshotBeforeUpdate(
                s,
                u
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (_) {
              Mt(e, e.return, _);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (u = e.stateNode.containerInfo, l = u.nodeType, l === 9)
              Ws(u);
            else if (l === 1)
              switch (u.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Ws(u);
                  break;
                default:
                  u.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          l && u !== null && (l = Ql(
            u.memoizedProps,
            u.stateNode
          ), n = e.memoizedProps, n = jl(n.default, n.update), n !== "none" && wn(
            u,
            l,
            n,
            u.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(c(163));
      }
      if (u = e.sibling, u !== null) {
        u.return = e.return, fe = u;
        break;
      }
      fe = e.return;
    }
  }
  function Jd(t, e, l) {
    var u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Cl(t, l), u & 4 && Pa(5, l);
        break;
      case 1:
        if (Cl(t, l), u & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (s) {
              Mt(l, l.return, s);
            }
          else {
            var n = nn(
              l.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                n,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (s) {
              Mt(
                l,
                l.return,
                s
              );
            }
          }
        u & 64 && Yd(l), u & 512 && zl(l, l.return);
        break;
      case 3:
        if (Cl(t, l), u & 64 && (t = l.updateQueue, t !== null)) {
          if (e = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            O0(t, e);
          } catch (s) {
            Mt(l, l.return, s);
          }
        }
        break;
      case 27:
        e === null && u & 4 && Xd(l);
      case 26:
      case 5:
        Cl(t, l), e === null && u & 4 && is(l), u & 512 && zl(l, l.return);
        break;
      case 12:
        Cl(t, l);
        break;
      case 31:
        Cl(t, l), u & 4 && $d(t, l);
        break;
      case 13:
        Cl(t, l), u & 4 && Id(t, l), u & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Xy.bind(
          null,
          l
        ), Tg(t, l))));
        break;
      case 22:
        if (u = l.memoizedState !== null || ie, !u) {
          var i = e !== null && e.memoizedState !== null || At;
          e = ie, n = At, ie = u, (At = i) && !n ? (u = 2, (l.subtreeFlags & 8772) !== 0 && (u |= 1), yl(
            t,
            l,
            u
          )) : Cl(t, l), ie = e, At = n;
        }
        break;
      case 30:
        Cl(t, l), u & 512 && zl(l, l.return);
        break;
      case 7:
        u & 512 && zl(l, l.return);
      default:
        Cl(t, l);
    }
  }
  function ys(t, e) {
    for (t = t.child; t !== null; )
      Fd(t, e), t = t.sibling;
  }
  function Fd(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var u = l.style;
            typeof u.setProperty == "function" ? u.setProperty("display", "none", "important") : u.display = "none";
          } else {
            var n = t.stateNode, i = t.memoizedProps.style, s = i != null && i.hasOwnProperty("display") ? i.display : null;
            n.style.display = s == null || typeof s == "boolean" ? "" : ("" + s).trim();
          }
        } catch (T) {
          Mt(t, t.return, T);
        }
        gs(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, pt = !0;
        } catch (T) {
          Mt(t, t.return, T);
        }
        break;
      case 18:
        try {
          var _ = t.stateNode;
          e ? V_(_, !0) : V_(t.stateNode, !1);
        } catch (T) {
          Mt(t, t.return, T);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && ys(t, e);
        break;
      default:
        ys(t, e);
    }
  }
  function gs(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, u = e;
          switch (l.tag) {
            case 4:
              Fd(l, u);
              break t;
            case 22:
              l.memoizedState === null && gs(l, u);
              break t;
            default:
              gs(l, u);
          }
        }
        t = t.sibling;
      }
  }
  function Wd(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Wd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Zi(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Gt = null, Me = !1;
  function ml(t, e, l) {
    for (l = l.child; l !== null; )
      kd(t, e, l), l = l.sibling;
  }
  function kd(t, e, l) {
    if (Ge && typeof Ge.onCommitFiberUnmount == "function")
      try {
        Ge.onCommitFiberUnmount(Oa, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        At || _e(l, e), ml(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !At && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        At || _e(l, e), ti(l);
        var u = Gt, n = Me;
        Au(l.type) && (Gt = l.stateNode, Me = !1), ml(
          t,
          e,
          l
        ), tm(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Gt = u, Me = n;
        break;
      case 5:
        At || _e(l, e), ti(l);
      case 6:
        if (l.tag === 6 && ti(l), u = Gt, n = Me, Gt = null, ml(
          t,
          e,
          l
        ), Gt = u, Me = n, Gt !== null)
          if (Me)
            try {
              (Gt.nodeType === 9 ? Gt.body : Gt.nodeName === "HTML" ? Gt.ownerDocument.body : Gt).removeChild(l.stateNode), pt = !0;
            } catch (i) {
              Mt(
                l,
                e,
                i
              );
            }
          else
            try {
              Gt.removeChild(l.stateNode), pt = !0;
            } catch (i) {
              Mt(
                l,
                e,
                i
              );
            }
        break;
      case 18:
        Gt !== null && (Me ? (t = Gt, X_(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), sa(t)) : X_(Gt, l.stateNode));
        break;
      case 4:
        u = Gt, n = Me, Gt = l.stateNode.containerInfo, Me = !0, ml(
          t,
          e,
          l
        ), Gt = u, Me = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Su(2, l, e), At || Su(4, l, e), ml(
          t,
          e,
          l
        );
        break;
      case 1:
        At || (_e(l, e), u = l.stateNode, typeof u.componentWillUnmount == "function" && Bd(
          l,
          e,
          u
        )), ml(
          t,
          e,
          l
        );
        break;
      case 21:
        ml(
          t,
          e,
          l
        );
        break;
      case 22:
        At = (u = At) || l.memoizedState !== null, ml(
          t,
          e,
          l
        ), At = u;
        break;
      case 30:
        _e(l, e), ml(
          t,
          e,
          l
        );
        break;
      case 7:
        At || _e(l, e), ml(
          t,
          e,
          l
        );
        break;
      default:
        ml(
          t,
          e,
          l
        );
    }
  }
  function $d(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        sa(t);
      } catch (l) {
        Mt(e, e.return, l);
      }
    }
  }
  function Id(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        sa(t);
      } catch (l) {
        Mt(e, e.return, l);
      }
  }
  function My(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Kd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Kd()), e;
      default:
        throw Error(c(435, t.tag));
    }
  }
  function Qf(t, e) {
    var l = My(t);
    e.forEach(function(u) {
      if (!l.has(u)) {
        l.add(u);
        var n = Vy.bind(null, t, u);
        u.then(n, n);
      }
    });
  }
  function Ee(t, e, l) {
    var u = e.deletions;
    if (u !== null)
      for (var n = 0; n < u.length; n++) {
        var i = u[n], s = t, _ = e, T = _;
        t: for (; T !== null; ) {
          switch (T.tag) {
            case 27:
              if (Au(T.type)) {
                Gt = T.stateNode, Me = !1;
                break t;
              }
              break;
            case 5:
              Gt = T.stateNode, Me = !1;
              break t;
            case 3:
            case 4:
              Gt = T.stateNode.containerInfo, Me = !0;
              break t;
          }
          T = T.return;
        }
        if (Gt === null) throw Error(c(160));
        kd(s, _, i), Gt = null, Me = !1, s = i.alternate, s !== null && (s.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        Pd(e, t, l), e = e.sibling;
  }
  var vl = null;
  function Pd(t, e, l) {
    var u = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (u = t.updateQueue, u = u !== null ? u.events : null, u !== null))
          for (var i = 0; i < u.length; i++) {
            var s = u[i];
            s.ref.impl = s.nextImpl;
          }
        Ee(e, t, l), Oe(t), n & 4 && (Su(3, t, t.return), Pa(3, t), Su(5, t, t.return));
        break;
      case 1:
        Ee(e, t, l), Oe(t), n & 512 && (At || u === null || _e(u, u.return)), n & 64 && ie && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (i = vl, Ee(e, t, l), Oe(t), n & 512 && (At || u === null || _e(u, u.return)), n & 4)
          if (n = u !== null ? u.memoizedState : null, l = t.memoizedState, u === null)
            if (l === null)
              if (t.stateNode === null)
                if (ie)
                  t.stateNode = B_(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, l = t.memoizedProps, n = i.ownerDocument || i;
                    e: switch (e) {
                      case "title":
                        u = n.getElementsByTagName("title")[0], (!u || u[Da] || u[se] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = n.createElement(e), n.head.insertBefore(
                          u,
                          n.querySelector("head > title")
                        )), me(u, e, l), u[se] = t, ne(u), e = u;
                        break t;
                      case "link":
                        if (i = im(
                          "link",
                          "href",
                          n
                        ).get(e + (l.href || ""))) {
                          for (s = 0; s < i.length; s++)
                            if (u = i[s], u.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && u.getAttribute("rel") === (l.rel == null ? null : l.rel) && u.getAttribute("title") === (l.title == null ? null : l.title) && u.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              i.splice(s, 1);
                              break e;
                            }
                        }
                        u = n.createElement(e), me(u, e, l), n.head.appendChild(u);
                        break;
                      case "meta":
                        if (i = im(
                          "meta",
                          "content",
                          n
                        ).get(e + (l.content || ""))) {
                          for (s = 0; s < i.length; s++)
                            if (u = i[s], u.getAttribute("content") === (l.content == null ? null : "" + l.content) && u.getAttribute("name") === (l.name == null ? null : l.name) && u.getAttribute("property") === (l.property == null ? null : l.property) && u.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && u.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              i.splice(s, 1);
                              break e;
                            }
                        }
                        u = n.createElement(e), me(u, e, l), n.head.appendChild(u);
                        break;
                      default:
                        throw Error(c(468, e));
                    }
                    u[se] = t, ne(u), e = u;
                  }
                  t.stateNode = e;
                }
              else
                ie || lo(i, t.type, t.stateNode);
            else
              t.stateNode = am(
                i,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = u.stateNode, e === null || At || e.parentNode.removeChild(e)) : n.count--, l === null ? ie || lo(i, t.type, t.stateNode) : am(i, l, t.memoizedProps)) : l === null && t.stateNode !== null && fs(
              t,
              t.memoizedProps,
              u.memoizedProps
            );
        break;
      case 27:
        Ee(e, t, l), Oe(t), n & 512 && (At || u === null || _e(u, u.return)), u !== null && n & 4 && fs(
          t,
          t.memoizedProps,
          u.memoizedProps
        );
        break;
      case 5:
        if (i = Ml, Ml = !1, Ee(e, t, l), Ml = i, Oe(t), n & 512 && (At || u === null || _e(u, u.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Dn(e, ""), pt = !0;
          } catch (R) {
            Mt(t, t.return, R);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, fs(
          t,
          e,
          u !== null ? u.memoizedProps : e
        )), n & 1024 && (ms = !0);
        break;
      case 6:
        if (Ee(e, t, l), Oe(t), n & 4) {
          if (t.stateNode === null)
            throw Error(c(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, pt = !0;
          } catch (R) {
            Mt(t, t.return, R);
          }
        }
        break;
      case 3:
        if (pt = !1, lc = null, i = vl, vl = si(e.containerInfo), Ee(e, t, l), vl = i, Oe(t), n & 4 && u !== null && u.memoizedState.isDehydrated)
          try {
            sa(e.containerInfo);
          } catch (R) {
            Mt(t, t.return, R);
          }
        ms && (ms = !1, t_(t)), pt = !1;
        break;
      case 4:
        n = Ml, Ml = ie, u = Th(), i = vl, vl = si(
          t.stateNode.containerInfo
        ), Ee(e, t, l), Oe(t), vl = i, pt && ei && (Xf = !0), pt = u, Ml = n;
        break;
      case 12:
        Ee(e, t, l), Oe(t);
        break;
      case 31:
        Ee(e, t, l), Oe(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Qf(t, e)));
        break;
      case 13:
        Ee(e, t, l), Oe(t), t.child.flags & 8192 && t.memoizedState !== null != (u !== null && u.memoizedState !== null) && (Zf = qe()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Qf(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, s = u !== null && u.memoizedState !== null;
        var _ = ie, T = At, D = Ml;
        ie = _ || i, Ml = D || i, At = T || s, Ee(e, t, l), At = T, Ml = D, ie = _, Oe(t), n & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || u === null || s || ie || At || (e = s || At, l = ie, u = At, ie = i || ie, At = e, Tu(t, 2), ie = l, At = u), !i && Ml || ys(t, i)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Qf(t, l))));
        break;
      case 19:
        Ee(e, t, l), Oe(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Qf(t, e)));
        break;
      case 30:
        n & 512 && (At || u === null || _e(u, u.return)), n = Th(), i = ei, s = (l & 335544064) === l, _ = t.memoizedProps, ei = s && jl(
          _.default,
          _.update
        ) !== "none", Ee(e, t, l), Oe(t), s && u !== null && pt && (t.flags |= 4), ei = i, pt = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (At || u === null || _e(u, u.return)), u && u.stateNode !== null && (u.stateNode._fragmentFiber = t);
      default:
        Ee(e, t, l), Oe(t);
    }
  }
  function Oe(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, u = t.return; u !== null; ) {
          if (Gd(u)) {
            l = u;
            break;
          }
          u = u.return;
        }
        u = null;
        for (var n = t.return; n !== null; ) {
          if (as(n)) {
            var i = n.stateNode;
            u === null ? u = [i] : u.push(i);
          }
          if (ns(n)) break;
          n = n.return;
        }
        var s = u;
        if (l == null) throw Error(c(160));
        switch (l.tag) {
          case 27:
            var _ = l.stateNode, T = cs(t);
            Yf(
              t,
              T,
              _,
              s
            );
            break;
          case 5:
            var D = l.stateNode;
            l.flags & 32 && (Dn(D, ""), l.flags &= -33);
            var R = cs(t);
            Yf(
              t,
              R,
              D,
              s
            );
            break;
          case 3:
          case 4:
            var Y = l.stateNode.containerInfo, z = cs(t);
            rs(
              t,
              z,
              Y,
              s
            );
            break;
          default:
            throw Error(c(161));
        }
      } catch (C) {
        Mt(t, t.return, C);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function t_(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        t_(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, ra = !0, e.reset(), ra = !1), t = t.sibling;
      }
  }
  function Kn(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        e_(e, t), e = e.sibling;
    else wd(e);
  }
  function e_(t, e) {
    var l = t.alternate;
    if (l === null) ss(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (vs = Nl = !1, Qd(), Kn(e, t), !Nl && !Xf) {
            if (t = Al, t !== null)
              for (var u = 0; u < t.length; u += 3) {
                l = t[u];
                var n = t[u + 1];
                j_(l, t[u + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), vs = !0;
          }
          Al = null;
          break;
        case 5:
          Kn(e, t);
          break;
        case 4:
          u = Nl, Nl = !1, Kn(e, t), Nl && (Xf = !0), Nl = u;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? ss(t, !1) : Kn(e, t));
          break;
        case 30:
          u = Nl, n = Qd(), Nl = !1, Kn(e, t), Nl && (t.flags |= 4);
          var i = t.memoizedProps, s = t.stateNode;
          e = Ql(i, s), s = Ql(l.memoizedProps, s);
          var _ = jl(i.default, i.update);
          _ === "none" ? e = !1 : (i = l.memoizedState, l.memoizedState = null, l = t.child, De = 0, e = _s(
            t,
            l,
            e,
            s,
            _,
            i,
            !0
          ), De !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (Pn(
            t,
            t.memoizedProps.onUpdate
          ), Al = n) : n !== null && (n.push.apply(n, Al), Al = n), Nl = (t.flags & 32) !== 0 ? !0 : u;
          break;
        default:
          Kn(e, t);
      }
  }
  function Cl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        Jd(t, e.alternate, e), e = e.sibling;
  }
  function Tu(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, u = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Su(4, l, l.return), Tu(
            l,
            u
          );
          break;
        case 1:
          _e(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Bd(
            l,
            l.return,
            n
          ), Tu(
            l,
            u
          );
          break;
        case 27:
          (u & 2) !== 0 && tm(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          _e(l, l.return), l.tag !== 5 && l.tag !== 27 || ti(l), Tu(
            l,
            u
          );
          break;
        case 6:
          ti(l);
          break;
        case 26:
          _e(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || At || n.parentNode.removeChild(n), Tu(
            l,
            u
          );
          break;
        case 22:
          l.memoizedState === null && Tu(
            l,
            u
          );
          break;
        case 30:
          _e(l, l.return), Tu(
            l,
            u
          );
          break;
        case 7:
          _e(l, l.return);
        default:
          Tu(
            l,
            u
          );
      }
      t = t.sibling;
    }
  }
  function yl(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var u = e.alternate, n = t, i = e, s = i.flags, _ = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          yl(
            n,
            i,
            l
          ), Pa(4, i);
          break;
        case 1:
          if (yl(
            n,
            i,
            l
          ), u = i, n = u.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (R) {
              Mt(u, u.return, R);
            }
          if (u = i, n = u.updateQueue, n !== null) {
            var T = u.stateNode;
            try {
              var D = n.shared.hiddenCallbacks;
              if (D !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < D.length; n++)
                  E0(D[n], T);
            } catch (R) {
              Mt(u, u.return, R);
            }
          }
          _ && s & 64 && Yd(i), zl(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Xd(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || qd(i), yl(
            n,
            i,
            l
          ), _ && u === null && s & 4 && is(i), zl(i, i.return);
          break;
        case 6:
          qd(i);
          break;
        case 26:
          T = i.stateNode, i.memoizedState !== null || T === null || ie || lo(
            si(T.ownerDocument),
            i.type,
            T
          ), yl(
            n,
            i,
            l
          ), _ && u === null && s & 4 && is(i), zl(i, i.return);
          break;
        case 12:
          yl(
            n,
            i,
            l
          );
          break;
        case 31:
          yl(
            n,
            i,
            l
          ), _ && s & 4 && $d(n, i);
          break;
        case 13:
          yl(
            n,
            i,
            l
          ), _ && s & 4 && Id(n, i);
          break;
        case 22:
          i.memoizedState === null && yl(
            n,
            i,
            l
          ), zl(i, i.return);
          break;
        case 30:
          yl(
            n,
            i,
            l
          ), zl(i, i.return);
          break;
        case 7:
          zl(i, i.return);
        default:
          yl(
            n,
            i,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Ss(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Va(l));
  }
  function Ts(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Va(t));
  }
  function fl(t, e, l, u) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        l_(
          t,
          e,
          l,
          u
        ), e = e.sibling;
    else n && Zd(e);
  }
  function l_(t, e, l, u) {
    var n = (l & 335544064) === l;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && Gf(e);
    var i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        fl(
          t,
          e,
          l,
          u
        ), i & 2048 && Pa(9, e);
        break;
      case 1:
        fl(
          t,
          e,
          l,
          u
        );
        break;
      case 3:
        fl(
          t,
          e,
          l,
          u
        ), n && vs && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && Va(i)));
        break;
      case 12:
        if (i & 2048) {
          fl(
            t,
            e,
            l,
            u
          ), i = e.stateNode;
          try {
            var s = e.memoizedProps, _ = s.id, T = s.onPostCommit;
            typeof T == "function" && T(
              _,
              e.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (D) {
            Mt(e, e.return, D);
          }
        } else
          fl(
            t,
            e,
            l,
            u
          );
        break;
      case 31:
        fl(
          t,
          e,
          l,
          u
        );
        break;
      case 13:
        fl(
          t,
          e,
          l,
          u
        );
        break;
      case 23:
        break;
      case 22:
        s = e.stateNode, _ = e.alternate, e.memoizedState !== null ? (n && _ !== null && _.memoizedState === null && Gf(_), s._visibility & 2 ? fl(
          t,
          e,
          l,
          u
        ) : li(
          t,
          e
        )) : (n && _ !== null && _.memoizedState !== null && Gf(e), s._visibility & 2 ? fl(
          t,
          e,
          l,
          u
        ) : (s._visibility |= 2, Jn(
          t,
          e,
          l,
          u,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && Ss(_, e);
        break;
      case 24:
        fl(
          t,
          e,
          l,
          u
        ), i & 2048 && Ts(e.alternate, e);
        break;
      case 30:
        n && (i = e.alternate, i !== null && (Dl(i.child, !0), Dl(e.child, !0))), fl(
          t,
          e,
          l,
          u
        );
        break;
      default:
        fl(
          t,
          e,
          l,
          u
        );
    }
  }
  function Jn(t, e, l, u, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, s = e, _ = l, T = u, D = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          Jn(
            i,
            s,
            _,
            T,
            n
          ), Pa(8, s);
          break;
        case 23:
          break;
        case 22:
          var R = s.stateNode;
          s.memoizedState !== null ? R._visibility & 2 ? Jn(
            i,
            s,
            _,
            T,
            n
          ) : li(
            i,
            s
          ) : (R._visibility |= 2, Jn(
            i,
            s,
            _,
            T,
            n
          )), n && D & 2048 && Ss(
            s.alternate,
            s
          );
          break;
        case 24:
          Jn(
            i,
            s,
            _,
            T,
            n
          ), n && D & 2048 && Ts(s.alternate, s);
          break;
        default:
          Jn(
            i,
            s,
            _,
            T,
            n
          );
      }
      e = e.sibling;
    }
  }
  function li(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, u = e, n = u.flags;
        switch (u.tag) {
          case 22:
            li(l, u), n & 2048 && Ss(
              u.alternate,
              u
            );
            break;
          case 24:
            li(l, u), n & 2048 && Ts(u.alternate, u);
            break;
          default:
            li(l, u);
        }
        e = e.sibling;
      }
  }
  var an = 8192;
  function fn(t, e, l) {
    if (t.subtreeFlags & an)
      for (t = t.child; t !== null; )
        u_(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function u_(t, e, l) {
    switch (t.tag) {
      case 26:
        fn(
          t,
          e,
          l
        ), t.flags & an && (t.memoizedState !== null ? Hg(
          l,
          vl,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && sm(l, t)));
        break;
      case 5:
        fn(
          t,
          e,
          l
        ), t.flags & an && (t = t.stateNode, (e & 335544128) === e && sm(l, t));
        break;
      case 3:
      case 4:
        var u = vl;
        vl = si(t.stateNode.containerInfo), fn(
          t,
          e,
          l
        ), vl = u;
        break;
      case 22:
        t.memoizedState === null && (u = t.alternate, u !== null && u.memoizedState !== null ? (u = an, an = 16777216, fn(
          t,
          e,
          l
        ), an = u) : fn(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & an) !== 0 && (u = t.memoizedProps.name, u != null && u !== "auto")) {
          var n = t.stateNode;
          n.paired = null, Le === null && (Le = /* @__PURE__ */ new Map()), Le.set(u, n);
        }
        fn(
          t,
          e,
          l
        );
        break;
      default:
        fn(
          t,
          e,
          l
        );
    }
  }
  function n_(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function ui(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var u = e[l];
          fe = u, i_(
            u,
            t
          );
        }
      n_(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        a_(t), t = t.sibling;
  }
  function a_(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ui(t), t.flags & 2048 && Su(9, t, t.return);
        break;
      case 3:
        ui(t);
        break;
      case 12:
        ui(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, jf(t)) : ui(t);
        break;
      default:
        ui(t);
    }
  }
  function jf(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var u = e[l];
          fe = u, i_(
            u,
            t
          );
        }
      n_(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Su(8, e, e.return), jf(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, jf(e));
          break;
        default:
          jf(e);
      }
      t = t.sibling;
    }
  }
  function i_(t, e) {
    for (; fe !== null; ) {
      var l = fe;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Su(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var u = l.memoizedState.cachePool.pool;
            u != null && u.refCount++;
          }
          break;
        case 24:
          Va(l.memoizedState.cache);
      }
      if (u = l.child, u !== null) u.return = l, fe = u;
      else
        t: for (l = t; fe !== null; ) {
          u = fe;
          var n = u.sibling, i = u.return;
          if (Wd(u), u === l) {
            fe = null;
            break t;
          }
          if (n !== null) {
            n.return = i, fe = n;
            break t;
          }
          fe = i;
        }
    }
  }
  var Ny = {
    getCacheForType: function(t) {
      var e = oe($t), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return oe($t).controller.signal;
    }
  }, Cy = typeof WeakMap == "function" ? WeakMap : Map, Et = 0, Ut = null, ot = null, dt = 0, Dt = 0, Ze = null, pu = !1, Fn = !1, ps = !1, $l = 0, Kt = 0, bu = 0, cn = 0, Lf = 0, we = 0, Wn = 0, ni = null, Ne = null, bs = !1, Zf = 0, f_ = 0, wf = 1 / 0, Kf = null, Eu = null, Vt = 0, gl = null, rn = null, Rl = 0, Es = 0, Os = null, c_ = null, kn = null, $n = null, In = null, ai = 0, Jf = null;
  function Ke() {
    return (Et & 2) !== 0 && dt !== 0 ? dt & -dt : I.T !== null ? Hs() : oh();
  }
  function r_() {
    if (we === 0)
      if ((dt & 536870912) === 0 || ct) {
        var t = Vi;
        Vi <<= 1, (Vi & 3932160) === 0 && (Vi = 262144), we = t;
      } else we = 536870912;
    return t = he.current, t !== null && (t.flags |= 32), we;
  }
  function Pn(t, e) {
    if (e != null) {
      var l = t.stateNode, u = l.ref;
      u === null && (u = l.ref = L_(
        Ql(t.memoizedProps, l)
      )), $n === null && ($n = []), $n.push(e.bind(null, u));
    }
  }
  function Ce(t, e, l) {
    (t === Ut && (Dt === 2 || Dt === 9) || t.cancelPendingCommit !== null) && (ta(t, 0), Ou(
      t,
      dt,
      we,
      !1
    )), Aa(t, l), ((Et & 2) === 0 || t !== Ut) && (t === Ut && ((Et & 2) === 0 && (cn |= l), Kt === 4 && Ou(
      t,
      dt,
      we,
      !1
    )), xl(t));
  }
  function s_(t, e, l) {
    if ((Et & 6) !== 0) throw Error(c(327));
    var u = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || za(t, e), n = u ? Uy(t, e) : As(t, e, !0), i = u;
    do {
      if (n === 0) {
        Fn && !u && Ou(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, i && !Ry(l)) {
          n = As(t, e, !1), i = !1;
          continue;
        }
        if (n === 2) {
          if (i = e, t.errorRecoveryDisabledLanes & i)
            var s = 0;
          else
            s = t.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
          if (s !== 0) {
            e = s;
            t: {
              var _ = t;
              n = ni;
              var T = _.current.memoizedState.isDehydrated;
              if (T && (ta(_, s).flags |= 256), s = As(
                _,
                s,
                !1
              ), s !== 2 && s !== 6) {
                if (ps && !T) {
                  _.errorRecoveryDisabledLanes |= i, cn |= i, n = 4;
                  break t;
                }
                i = Ne, Ne = n, i !== null && (Ne === null ? Ne = i : Ne.push.apply(
                  Ne,
                  i
                ));
              }
              n = s;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          ta(t, 0), Ou(t, e, 0, !0);
          break;
        }
        t: {
          switch (u = t, i = n, i) {
            case 0:
            case 1:
              throw Error(c(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Ou(
                u,
                e,
                we,
                !pu
              );
              break t;
            case 2:
              Ne = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(c(329));
          }
          if ((e & 62914560) === e && (n = Zf + 300 - qe(), 10 < n)) {
            if (Ou(
              u,
              e,
              we,
              !pu
            ), ji(u, 0, !0) !== 0) break t;
            Rl = e, u.timeoutHandle = ws(
              o_.bind(
                null,
                u,
                l,
                Ne,
                Kf,
                bs,
                e,
                we,
                cn,
                Wn,
                pu,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          o_(
            u,
            l,
            Ne,
            Kf,
            bs,
            e,
            we,
            cn,
            Wn,
            pu,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    xl(t);
  }
  function o_(t, e, l, u, n, i, s, _, T, D, R, Y, z, C) {
    t.timeoutHandle = -1;
    var K = e.subtreeFlags, k = (i & 335544064) === i;
    if (Y = null, (k || K & 8192 || (K & 16785408) === 16785408) && (Y = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: bl
    }, Le = null, u_(
      e,
      i,
      Y
    ), k && (K = Y, k = t.containerInfo, k = (k.nodeType === 9 ? k : k.ownerDocument).__reactViewTransition, k != null && (K.count++, K.waitingForViewTransition = !0, K = di.bind(K), k.finished.then(K, K))), K = (i & 62914560) === i ? Zf - qe() : (i & 4194048) === i ? f_ - qe() : 0, K = Yg(
      Y,
      K
    ), K !== null)) {
      Rl = i, t.cancelPendingCommit = K(
        S_.bind(
          null,
          t,
          e,
          i,
          l,
          u,
          n,
          s,
          _,
          T,
          D,
          R,
          Y,
          null,
          z,
          C
        )
      ), Ou(t, i, s, !D);
      return;
    }
    S_(
      t,
      e,
      i,
      l,
      u,
      n,
      s,
      _,
      T,
      D,
      R,
      Y
    );
  }
  function Ry(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var u = 0; u < l.length; u++) {
          var n = l[u], i = n.getSnapshot;
          n = n.value;
          try {
            if (!Qe(i(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = e.child, e.subtreeFlags & 16384 && l !== null)
        l.return = e, e = l;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function Ou(t, e, l, u) {
    e = ih(t, e), e &= ~Lf, e &= ~cn, t.suspendedLanes |= e, t.pingedLanes &= ~e, u && (t.warmLanes |= e), u = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var i = 31 - Xe(n), s = 1 << i;
      u[i] = -1, n &= ~s;
    }
    l !== 0 && ch(t, l, e);
  }
  function Ff() {
    return (Et & 6) === 0 ? (ii(0), !1) : !0;
  }
  function zs() {
    if (ot !== null) {
      if (Dt === 0)
        var t = ot.return;
      else
        t = ot, wl = Wu = null, Ur(t), Vn = null, La = 0, t = ot;
      for (; t !== null; )
        Hd(t.alternate, t), t = t.return;
      ot = null;
    }
  }
  function ta(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, eg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), Rl = 0, zs(), Ut = t, ot = l = Ll(t.current, null), dt = e, Dt = 0, Ze = null, pu = !1, Fn = za(t, e), ps = !1, Wn = we = Lf = cn = bu = Kt = 0, Ne = ni = null, bs = !1, $l = ih(t, e), ef(), l;
  }
  function h_(t, e) {
    it = null, I.H = Df, e === Xn || e === df ? (e = S0(), Dt = 3) : e === Tr ? (e = S0(), Dt = 4) : Dt = e === Fr ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ze = e, ot === null && (Kt = 1, Mf(
      t,
      ul(e, t.current)
    ));
  }
  function d_() {
    var t = he.current;
    return t === null ? !0 : (dt & 4194048) === dt ? ge === null : (dt & 62914560) === dt || (dt & 536870912) !== 0 ? t === ge : !1;
  }
  function __() {
    var t = I.H;
    return I.H = Df, t === null ? Df : t;
  }
  function m_() {
    var t = I.A;
    return I.A = Ny, t;
  }
  function Wf() {
    Kt = 4, pu || (dt & 4194048) !== dt && he.current !== null || (Fn = !0), (bu & 134217727) === 0 && (cn & 134217727) === 0 || Ut === null || Ou(
      Ut,
      dt,
      we,
      !1
    );
  }
  function As(t, e, l) {
    var u = Et;
    Et |= 2;
    var n = __(), i = m_();
    (Ut !== t || dt !== e) && (Kf = null, ta(t, e)), e = !1;
    var s = Kt;
    t: do
      try {
        if (Dt !== 0 && ot !== null) {
          var _ = ot, T = Ze;
          switch (Dt) {
            case 8:
              zs(), s = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              he.current === null && (e = !0);
              var D = Dt;
              if (Dt = 0, Ze = null, ea(t, _, T, D), l && Fn) {
                s = 0;
                break t;
              }
              break;
            default:
              D = Dt, Dt = 0, Ze = null, ea(t, _, T, D);
          }
        }
        xy(), s = Kt;
        break;
      } catch (R) {
        h_(t, R);
      }
    while (!0);
    return e && t.shellSuspendCounter++, wl = Wu = null, Et = u, I.H = n, I.A = i, ot === null && (Ut = null, dt = 0, ef()), s;
  }
  function xy() {
    for (; ot !== null; ) v_(ot);
  }
  function Uy(t, e) {
    var l = Et;
    Et |= 2;
    var u = __(), n = m_();
    Ut !== t || dt !== e ? (Kf = null, wf = qe() + 500, ta(t, e)) : Fn = za(
      t,
      e
    );
    t: do
      try {
        if (Dt !== 0 && ot !== null) {
          e = ot;
          var i = Ze;
          e: switch (Dt) {
            case 1:
              Dt = 0, Ze = null, ea(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (y0(i)) {
                Dt = 0, Ze = null, y_(e);
                break;
              }
              e = function() {
                Dt !== 2 && Dt !== 9 || Ut !== t || (Dt = 7), xl(t);
              }, i.then(e, e);
              break t;
            case 3:
              Dt = 7;
              break t;
            case 4:
              Dt = 5;
              break t;
            case 7:
              y0(i) ? (Dt = 0, Ze = null, y_(e)) : (Dt = 0, Ze = null, ea(t, e, i, 7));
              break;
            case 5:
              var s = null;
              switch (ot.tag) {
                case 26:
                  s = ot.memoizedState;
                case 5:
                case 27:
                  var _ = ot;
                  if (s ? cm(s) : _.stateNode.complete) {
                    Dt = 0, Ze = null;
                    var T = _.sibling;
                    if (T !== null) ot = T;
                    else {
                      var D = _.return;
                      D !== null ? (ot = D, kf(D)) : ot = null;
                    }
                    break e;
                  }
              }
              Dt = 0, Ze = null, ea(t, e, i, 5);
              break;
            case 6:
              Dt = 0, Ze = null, ea(t, e, i, 6);
              break;
            case 8:
              zs(), Kt = 6;
              break t;
            default:
              throw Error(c(462));
          }
        }
        Hy();
        break;
      } catch (R) {
        h_(t, R);
      }
    while (!0);
    return wl = Wu = null, I.H = u, I.A = n, Et = l, ot !== null ? 0 : (Ut = null, dt = 0, ef(), Kt);
  }
  function Hy() {
    for (; ot !== null && !$v(); )
      v_(ot);
  }
  function v_(t) {
    var e = xd(t.alternate, t, $l);
    t.memoizedProps = t.pendingProps, e === null ? kf(t) : ot = e;
  }
  function y_(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = zd(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          dt
        );
        break;
      case 11:
        e = zd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          dt
        );
        break;
      case 5:
        Ur(e);
        var u = e;
        u === ae && (ct ? (cf(u), u.tag === 5 && u.stateNode != null && (Bt = u.stateNode)) : (cf(u), ct = !0));
      default:
        Hd(l, e), e = ot = i0(e, $l), e = xd(l, e, $l);
    }
    t.memoizedProps = t.pendingProps, e === null ? kf(t) : ot = e;
  }
  function ea(t, e, l, u) {
    wl = Wu = null, Ur(e), Vn = null, La = 0;
    var n = e.return;
    try {
      if (py(
        t,
        n,
        e,
        l,
        dt
      )) {
        Kt = 1, Mf(
          t,
          ul(l, t.current)
        ), ot = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw ot = n, i;
      Kt = 1, Mf(
        t,
        ul(l, t.current)
      ), ot = null;
      return;
    }
    e.flags & 32768 ? (ct || u === 1 ? t = !0 : Fn || (dt & 536870912) !== 0 ? t = !1 : (pu = t = !0, (u === 2 || u === 9 || u === 3 || u === 6) && (u = he.current, u !== null && u.tag === 13 && (u.flags |= 16384))), g_(e, t)) : kf(e);
  }
  function kf(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        g_(
          e,
          pu
        );
        return;
      }
      t = e.return;
      var l = zy(
        e.alternate,
        e,
        $l
      );
      if (l !== null) {
        ot = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        ot = e;
        return;
      }
      ot = e = t;
    } while (e !== null);
    Kt === 0 && (Kt = 5);
  }
  function g_(t, e) {
    do {
      var l = Ay(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, ot = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        ot = t;
        return;
      }
      ot = t = l;
    } while (t !== null);
    Kt = 6, ot = null;
  }
  function S_(t, e, l, u, n, i, s, _, T, D, R, Y) {
    t.cancelPendingCommit = null;
    do
      $f();
    while (Vt !== 0);
    if ((Et & 6) !== 0) throw Error(c(327));
    if (e !== null) {
      if (e === t.current) throw Error(c(177));
      t === Ut && (ot = Ut = null, dt = 0), rn = e, gl = t, Rl = l, Os = n, c_ = u, Yy(
        t,
        e,
        l,
        s,
        _,
        T,
        Y
      );
    }
  }
  function Yy(t, e, l, u, n, i, s) {
    var _ = e.lanes | e.childLanes;
    if (Es = _, _ |= fr, f1(
      t,
      l,
      _,
      u,
      n,
      i
    ), $n = null, (l & 335544064) === l ? (In = ry(t), u = 10262) : (In = null, u = 10256), (e.subtreeFlags & u) !== 0 || (e.flags & u) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Qy(Gi, function() {
      return Cs(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Bf = !1, u = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || u) {
      u = I.T, I.T = null, n = nt.p, nt.p = 2, i = Et, Et |= 4;
      try {
        Dy(t, e, l);
      } finally {
        Et = i, nt.p = n, I.T = u;
      }
    }
    Vt = 1, Bf ? kn = fg(
      s,
      t.containerInfo,
      In,
      Ds,
      Ms,
      qy,
      Ns,
      Cs,
      By
    ) : (Ds(), Ms(), Ns());
  }
  function By(t) {
    if (Vt !== 0) {
      var e = gl.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function qy() {
    Vt === 3 && (Vt = 0, e_(rn, gl), Vt = 4);
  }
  function Ds() {
    if (Vt === 1) {
      Vt = 0;
      var t = gl, e = rn, l = Rl, u = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || u) {
        u = I.T, I.T = null;
        var n = nt.p;
        nt.p = 2;
        var i = Et;
        Et |= 4;
        try {
          ei = Xf = !1, Pd(e, t, l), l = js;
          var s = kh(t.containerInfo), _ = l.focusedElem, T = l.selectionRange;
          if (s !== _ && _ && _.ownerDocument && Wh(
            _.ownerDocument.documentElement,
            _
          )) {
            if (T !== null && lr(_)) {
              var D = T.start, R = T.end;
              if (R === void 0 && (R = D), "selectionStart" in _)
                _.selectionStart = D, _.selectionEnd = Math.min(
                  R,
                  _.value.length
                );
              else {
                var Y = _.ownerDocument || document, z = Y && Y.defaultView || window;
                if (z.getSelection) {
                  var C = z.getSelection(), K = _.textContent.length, k = Math.min(T.start, K), ft = T.end === void 0 ? k : Math.min(T.end, K);
                  !C.extend && k > ft && (s = ft, ft = k, k = s);
                  var A = Fh(
                    _,
                    k
                  ), E = Fh(
                    _,
                    ft
                  );
                  if (A && E && (C.rangeCount !== 1 || C.anchorNode !== A.node || C.anchorOffset !== A.offset || C.focusNode !== E.node || C.focusOffset !== E.offset)) {
                    var N = Y.createRange();
                    N.setStart(A.node, A.offset), C.removeAllRanges(), k > ft ? (C.addRange(N), C.extend(E.node, E.offset)) : (N.setEnd(E.node, E.offset), C.addRange(N));
                  }
                }
              }
            }
            for (Y = [], C = _; C = C.parentNode; )
              C.nodeType === 1 && Y.push({
                element: C,
                left: C.scrollLeft,
                top: C.scrollTop
              });
            for (typeof _.focus == "function" && _.focus(), _ = 0; _ < Y.length; _++) {
              var H = Y[_];
              H.element.scrollLeft = H.left, H.element.scrollTop = H.top;
            }
          }
          ra = !!Qs, js = Qs = null;
        } finally {
          Et = i, nt.p = n, I.T = u;
        }
      }
      t.current = e, Vt = 2;
    }
  }
  function Ms() {
    if (Vt === 2) {
      Vt = 0;
      var t = gl, e = rn, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = I.T, I.T = null;
        var u = nt.p;
        nt.p = 2;
        var n = Et;
        Et |= 4;
        try {
          Jd(t, e.alternate, e);
        } finally {
          Et = n, nt.p = u, I.T = l;
        }
      }
      Vt = 3;
    }
  }
  function Ns() {
    if (Vt === 4 || Vt === 3) {
      Vt = 0;
      var t = kn;
      kn = null, Iv();
      var e = gl, l = rn, u = Rl, n = c_, i = (u & 335544064) === u ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Vt = 5 : (Vt = 0, rn = gl = null, T_(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (Eu = null), Gc(u), l = l.stateNode, Ge && typeof Ge.onCommitFiberRoot == "function")
        try {
          Ge.onCommitFiberRoot(
            Oa,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = I.T, i = nt.p, nt.p = 2, I.T = null;
        try {
          for (var s = e.onRecoverableError, _ = 0; _ < n.length; _++) {
            var T = n[_];
            s(T.value, {
              componentStack: T.stack
            });
          }
        } finally {
          I.T = l, nt.p = i;
        }
      }
      if (n = $n, s = In, In = null, n !== null && ($n = null, s === null && (s = []), t !== null))
        for (T = 0; T < n.length; T++)
          l = (0, n[T])(
            s
          ), l !== void 0 && t.finished.finally(l);
      (Rl & 3) !== 0 && $f(), xl(e), i = e.pendingLanes, (u & 261930) !== 0 && (i & 42) !== 0 ? e === Jf ? ai++ : (ai = 0, Jf = e) : (ai = 0, Jf = null), ii(0);
    }
  }
  function T_(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Va(e)));
  }
  function $f() {
    return kn !== null && (kn.skipTransition(), kn = null), Ds(), Ms(), Ns(), Cs();
  }
  function Cs() {
    if (Vt !== 5) return !1;
    var t = gl, e = Es;
    Es = 0;
    var l = Gc(Rl), u = I.T, n = nt.p;
    try {
      nt.p = 32 > l ? 32 : l, I.T = null, l = Os, Os = null;
      var i = gl, s = Rl;
      if (Vt = 0, rn = gl = null, Rl = 0, (Et & 6) !== 0) throw Error(c(331));
      var _ = Et;
      if (Et |= 4, a_(i.current), l_(
        i,
        i.current,
        s,
        l
      ), Et = _, ii(0, !1), Ge && typeof Ge.onPostCommitFiberRoot == "function")
        try {
          Ge.onPostCommitFiberRoot(Oa, i);
        } catch {
        }
      return !0;
    } finally {
      nt.p = n, I.T = u, T_(t, e);
    }
  }
  function p_(t, e, l) {
    e = ul(l, e), e = Jr(t.stateNode, e, 2), t = mu(t, e, 2), t !== null && (Aa(t, 2), xl(t));
  }
  function Mt(t, e, l) {
    if (t.tag === 3)
      p_(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          p_(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var u = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof u.componentDidCatch == "function" && (Eu === null || !Eu.has(u))) {
            t = ul(l, t), l = yd(2), u = mu(e, l, 2), u !== null && (gd(
              l,
              u,
              e,
              t
            ), Aa(u, 2), xl(u));
            break;
          }
        }
        e = e.return;
      }
  }
  function Rs(t, e, l) {
    var u = t.pingCache;
    if (u === null) {
      u = t.pingCache = new Cy();
      var n = /* @__PURE__ */ new Set();
      u.set(e, n);
    } else
      n = u.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), u.set(e, n));
    n.has(l) || (ps = !0, n.add(l), t = Gy.bind(null, t, e, l), e.then(t, t));
  }
  function Gy(t, e, l) {
    var u = t.pingCache;
    u !== null && u.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Ut === t && (dt & l) === l && ((Kt === 4 || Kt === 3 && (dt & 62914560) === dt && 300 > qe() - Zf) && (Et & 2) === 0 ? ta(t, 0) : Lf |= l, Wn === dt && (Wn = 0)), xl(t);
  }
  function b_(t, e) {
    e === 0 && (e = fh()), t = Ku(t, e), t !== null && (Aa(t, e), xl(t));
  }
  function Xy(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), b_(t, l);
  }
  function Vy(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var u = t.stateNode, n = t.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        u = t.stateNode;
        break;
      case 22:
        u = t.stateNode._retryCache;
        break;
      default:
        throw Error(c(314));
    }
    u !== null && u.delete(e), b_(t, l);
  }
  function Qy(t, e) {
    return Hc(t, e);
  }
  var la = null, ua = null, xs = !1, If = !1, Us = !1, zu = 0;
  function xl(t) {
    t !== ua && t.next === null && (ua === null ? la = ua = t : ua = ua.next = t), If = !0, xs || (xs = !0, Ly());
  }
  function ii(t, e) {
    if (!Us && If) {
      Us = !0;
      do
        for (var l = !1, u = la; u !== null; ) {
          if (t !== 0) {
            var n = u.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var s = u.suspendedLanes, _ = u.pingedLanes;
              i = (1 << 31 - Xe(42 | t) + 1) - 1, i &= n & ~(s & ~_), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, A_(u, i));
          } else
            i = dt, i = ji(
              u,
              u === Ut ? i : 0,
              u.cancelPendingCommit !== null || u.timeoutHandle !== -1
            ), (i & 3) === 0 || za(u, i) || (l = !0, A_(u, i));
          u = u.next;
        }
      while (l);
      Us = !1;
    }
  }
  function jy() {
    E_();
  }
  function E_() {
    If = xs = !1;
    var t = 0;
    zu !== 0 && tg() && (t = zu);
    for (var e = qe(), l = null, u = la; u !== null; ) {
      var n = u.next, i = O_(u, e);
      i === 0 ? (u.next = null, l === null ? la = n : l.next = n, n === null && (ua = l)) : (l = u, (t !== 0 || (i & 3) !== 0) && (If = !0)), u = n;
    }
    Vt !== 0 && Vt !== 5 || ii(t), zu !== 0 && (zu = 0);
  }
  function O_(t, e) {
    for (var l = t.suspendedLanes, u = t.pingedLanes, n = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var s = 31 - Xe(i), _ = 1 << s, T = n[s];
      T === -1 ? ((_ & l) === 0 || (_ & u) !== 0) && (n[s] = i1(_, e)) : T <= e && (t.expiredLanes |= _), i &= ~_;
    }
    if (e = Ut, l = dt, l = ji(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), u = t.callbackNode, l === 0 || t === e && (Dt === 2 || Dt === 9) || t.cancelPendingCommit !== null)
      return u !== null && u !== null && Yc(u), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || za(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (u !== null && Yc(u), Gc(l)) {
        case 2:
        case 8:
          l = nh;
          break;
        case 32:
          l = Gi;
          break;
        case 268435456:
          l = ah;
          break;
        default:
          l = Gi;
      }
      return u = z_.bind(null, t), l = Hc(l, u), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return u !== null && u !== null && Yc(u), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function z_(t, e) {
    if (Vt !== 0 && Vt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if ($f() && t.callbackNode !== l)
      return null;
    var u = dt;
    return u = ji(
      t,
      t === Ut ? u : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), u === 0 ? null : (s_(t, u, e), O_(t, qe()), t.callbackNode != null && t.callbackNode === l ? z_.bind(null, t) : null);
  }
  function A_(t, e) {
    if ($f()) return null;
    s_(t, e, !0);
  }
  function Ly() {
    lg(function() {
      (Et & 6) !== 0 ? Hc(
        uh,
        jy
      ) : E_();
    });
  }
  function Hs() {
    if (zu === 0) {
      var t = Iu;
      t === 0 && (t = Xi, Xi <<= 1, (Xi & 261888) === 0 && (Xi = 256)), zu = t;
    }
    return zu;
  }
  function D_(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Ji(t);
  }
  function Zy(t, e, l, u, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var i = D_(
        (n[ze] || null).action
      ), s = u.submitter;
      s && (e = (e = s[ze] || null) ? D_(e.formAction) : s.getAttribute("formAction"), e !== null && (i = e, s = null));
      var _ = new $i(
        "action",
        "action",
        null,
        u,
        n
      );
      t.push({
        event: _,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (u.defaultPrevented) {
                if (zu !== 0) {
                  var T = new FormData(n, s);
                  jr(
                    l,
                    {
                      pending: !0,
                      data: T,
                      method: n.method,
                      action: i
                    },
                    null,
                    T
                  );
                }
              } else
                typeof i == "function" && (_.preventDefault(), T = new FormData(n, s), jr(
                  l,
                  {
                    pending: !0,
                    data: T,
                    method: n.method,
                    action: i
                  },
                  i,
                  T
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var Ys = 0; Ys < ir.length; Ys++) {
    var Bs = ir[Ys], wy = Bs.toLowerCase(), Ky = Bs[0].toUpperCase() + Bs.slice(1);
    _l(
      wy,
      "on" + Ky
    );
  }
  _l(Ph, "onAnimationEnd"), _l(t0, "onAnimationIteration"), _l(e0, "onAnimationStart"), _l("dblclick", "onDoubleClick"), _l("focusin", "onFocus"), _l("focusout", "onBlur"), _l(ey, "onTransitionRun"), _l(ly, "onTransitionStart"), _l(uy, "onTransitionCancel"), _l(l0, "onTransitionEnd"), zn("onMouseEnter", ["mouseout", "mouseover"]), zn("onMouseLeave", ["mouseout", "mouseover"]), zn("onPointerEnter", ["pointerout", "pointerover"]), zn("onPointerLeave", ["pointerout", "pointerover"]), Lu(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Lu(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Lu("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Lu(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Lu(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Lu(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var fi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Jy = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fi)
  );
  function M_(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var u = t[l], n = u.event;
      u = u.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var s = u.length - 1; 0 <= s; s--) {
            var _ = u[s], T = _.instance, D = _.currentTarget;
            if (_ = _.listener, T !== i && n.isPropagationStopped())
              break t;
            i = _, n.currentTarget = D;
            try {
              i(n);
            } catch (R) {
              tf(R);
            }
            n.currentTarget = null, i = T;
          }
        else
          for (s = 0; s < u.length; s++) {
            if (_ = u[s], T = _.instance, D = _.currentTarget, _ = _.listener, T !== i && n.isPropagationStopped())
              break t;
            i = _, n.currentTarget = D;
            try {
              i(n);
            } catch (R) {
              tf(R);
            }
            n.currentTarget = null, i = T;
          }
      }
    }
  }
  function ht(t, e) {
    var l = e[dh];
    l === void 0 && (l = e[dh] = /* @__PURE__ */ new Set());
    var u = t + "__bubble";
    l.has(u) || (N_(e, t, 2, !1), l.add(u));
  }
  function qs(t, e, l) {
    var u = 0;
    e && (u |= 4), N_(
      l,
      t,
      u,
      e
    );
  }
  var Pf = "_reactListening" + Math.random().toString(36).slice(2);
  function Gs(t) {
    if (!t[Pf]) {
      t[Pf] = !0, vh.forEach(function(l) {
        l !== "selectionchange" && (Jy.has(l) || qs(l, !1, t), qs(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Pf] || (e[Pf] = !0, qs("selectionchange", !1, e));
    }
  }
  function N_(t, e, l, u) {
    switch (gm(e)) {
      case 2:
        var n = Xg;
        break;
      case 8:
        n = Vg;
        break;
      default:
        n = no;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !Kc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), u ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function Xs(t, e, l, u, n) {
    var i = u;
    if ((e & 1) === 0 && (e & 2) === 0 && u !== null)
      t: for (; ; ) {
        if (u === null) return;
        var s = u.tag;
        if (s === 3 || s === 4) {
          var _ = u.stateNode.containerInfo;
          if (_ === n) break;
          if (s === 4)
            for (s = u.return; s !== null; ) {
              var T = s.tag;
              if ((T === 3 || T === 4) && s.stateNode.containerInfo === n)
                return;
              s = s.return;
            }
          for (; _ !== null; ) {
            if (s = ju(_), s === null) return;
            if (T = s.tag, T === 5 || T === 6 || T === 26 || T === 27) {
              u = i = s;
              continue t;
            }
            _ = _.parentNode;
          }
        }
        u = u.return;
      }
    Nh(function() {
      var D = i, R = Zc(l), Y = [];
      t: {
        var z = u0.get(t);
        if (z !== void 0) {
          var C = $i, K = t;
          switch (t) {
            case "keypress":
              if (Wi(l) === 0) break t;
            case "keydown":
            case "keyup":
              C = R1;
              break;
            case "focusin":
              K = "focus", C = kc;
              break;
            case "focusout":
              K = "blur", C = kc;
              break;
            case "beforeblur":
            case "afterblur":
              C = kc;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              C = xh;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              C = S1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              C = B1;
              break;
            case Ph:
            case t0:
            case e0:
              C = b1;
              break;
            case l0:
              C = G1;
              break;
            case "scroll":
            case "scrollend":
              C = y1;
              break;
            case "wheel":
              C = V1;
              break;
            case "copy":
            case "cut":
            case "paste":
              C = O1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              C = Hh;
              break;
            case "submit":
              C = H1;
              break;
            case "toggle":
            case "beforetoggle":
              C = j1;
          }
          var k = (e & 4) !== 0, ft = !k && (t === "scroll" || t === "scrollend"), A = k ? z !== null ? z + "Capture" : null : z;
          k = [];
          for (var E = D, N; E !== null; ) {
            var H = E;
            if (N = H.stateNode, H = H.tag, H !== 5 && H !== 26 && H !== 27 || N === null || A === null || (H = Na(E, A), H != null && k.push(
              ci(E, H, N)
            )), ft) break;
            E = E.return;
          }
          0 < k.length && (z = new C(
            z,
            K,
            null,
            l,
            R
          ), Y.push({ event: z, listeners: k }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (C = t === "mouseover" || t === "pointerover", z = t === "mouseout" || t === "pointerout", C && l !== Lc && (K = l.relatedTarget || l.fromElement) && (ju(K) || K[bn]))
            break t;
          (z || C) && (K = R.window === R ? R : (C = R.ownerDocument) ? C.defaultView || C.parentWindow : window, z ? (C = l.relatedTarget || l.toElement, z = D, C = C ? ju(C) : null, C !== null && (ft = h(C), k = C.tag, C !== ft || k !== 5 && k !== 27 && k !== 6) && (C = null)) : (z = null, C = D), z !== C && (k = xh, H = "onMouseLeave", A = "onMouseEnter", E = "mouse", (t === "pointerout" || t === "pointerover") && (k = Hh, H = "onPointerLeave", A = "onPointerEnter", E = "pointer"), ft = z == null ? K : Ma(z), N = C == null ? K : Ma(C), K = new k(
            H,
            E + "leave",
            z,
            l,
            R
          ), K.target = ft, K.relatedTarget = N, H = null, ju(R) === D && (k = new k(
            A,
            E + "enter",
            C,
            l,
            R
          ), k.target = N, k.relatedTarget = ft, H = k), ft = H, k = z && C ? w(
            z,
            C,
            Fy
          ) : null, z !== null && C_(
            Y,
            K,
            z,
            k,
            !1
          ), C !== null && ft !== null && C_(
            Y,
            ft,
            C,
            k,
            !0
          )));
        }
        t: {
          if (z = D ? Ma(D) : window, C = z.nodeName && z.nodeName.toLowerCase(), C === "select" || C === "input" && z.type === "file")
            var F = jh;
          else if (Vh(z))
            if (Lh)
              F = I1;
            else {
              F = k1;
              var _t = W1;
            }
          else
            C = z.nodeName, !C || C.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? D && jc(D.elementType) && (F = jh) : F = $1;
          if (F && (F = F(t, D))) {
            Qh(
              Y,
              F,
              l,
              R
            );
            break t;
          }
          _t && _t(t, z, D);
        }
        switch (_t = D ? Ma(D) : window, t) {
          case "focusin":
            (Vh(_t) || _t.contentEditable === "true") && (Rn = _t, ur = D, qa = null);
            break;
          case "focusout":
            qa = ur = Rn = null;
            break;
          case "mousedown":
            nr = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            nr = !1, $h(Y, l, R);
            break;
          case "selectionchange":
            if (ty) break;
          case "keydown":
          case "keyup":
            $h(Y, l, R);
        }
        var P;
        if (Ic)
          t: {
            switch (t) {
              case "compositionstart":
                var ut = "onCompositionStart";
                break t;
              case "compositionend":
                ut = "onCompositionEnd";
                break t;
              case "compositionupdate":
                ut = "onCompositionUpdate";
                break t;
            }
            ut = void 0;
          }
        else
          Cn ? Gh(t, l) && (ut = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (ut = "onCompositionStart");
        ut && (Yh && l.locale !== "ko" && (Cn || ut !== "onCompositionStart" ? ut === "onCompositionEnd" && Cn && (P = Ch()) : (iu = R, Jc = "value" in iu ? iu.value : iu.textContent, Cn = !0)), _t = tc(D, ut), 0 < _t.length && (ut = new Uh(
          ut,
          t,
          null,
          l,
          R
        ), Y.push({ event: ut, listeners: _t }), P ? ut.data = P : (P = Xh(l), P !== null && (ut.data = P)))), (P = Z1 ? w1(t, l) : K1(t, l)) && (ut = tc(D, "onBeforeInput"), 0 < ut.length && (_t = new Uh(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          R
        ), Y.push({
          event: _t,
          listeners: ut
        }), _t.data = P)), Zy(
          Y,
          t,
          D,
          l,
          R
        );
      }
      M_(Y, e);
    });
  }
  function ci(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function tc(t, e) {
    for (var l = e + "Capture", u = []; t !== null; ) {
      var n = t, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = Na(t, l), n != null && u.unshift(
        ci(t, n, i)
      ), n = Na(t, e), n != null && u.push(
        ci(t, n, i)
      )), t.tag === 3) return u;
      t = t.return;
    }
    return [];
  }
  function Fy(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function C_(t, e, l, u, n) {
    for (var i = e._reactName, s = []; l !== null && l !== u; ) {
      var _ = l, T = _.alternate, D = _.stateNode;
      if (_ = _.tag, T !== null && T === u) break;
      _ !== 5 && _ !== 26 && _ !== 27 || D === null || (T = D, n ? (D = Na(l, i), D != null && s.unshift(
        ci(l, D, T)
      )) : n || (D = Na(l, i), D != null && s.push(
        ci(l, D, T)
      ))), l = l.return;
    }
    s.length !== 0 && t.push({ event: e, listeners: s });
  }
  var Wy = /\r\n?/g, ky = /\u0000|\uFFFD/g;
  function R_(t) {
    return (typeof t == "string" ? t : "" + t).replace(Wy, `
`).replace(ky, "");
  }
  function x_(t, e) {
    return e = R_(e), R_(t) === e;
  }
  function Nt(t, e, l, u, n, i) {
    switch (l) {
      case "children":
        if (typeof u == "string")
          e === "body" || e === "textarea" && u === "" || Dn(t, u);
        else if (typeof u == "number" || typeof u == "bigint")
          e !== "body" && Dn(t, "" + u);
        else return;
        break;
      case "className":
        Ki(t, "class", u);
        break;
      case "tabIndex":
        Ki(t, "tabindex", u);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ki(t, l, u);
        break;
      case "style":
        Dh(t, u, i);
        return;
      case "data":
        if (e !== "object") {
          Ki(t, "data", u);
          break;
        }
      case "src":
      case "href":
        if (u === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (u == null || typeof u == "function" || typeof u == "symbol" || typeof u == "boolean") {
          t.removeAttribute(l);
          break;
        }
        u = Ji(u), t.setAttribute(l, u);
        break;
      case "action":
      case "formAction":
        if (typeof u == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof i == "function" && (l === "formAction" ? (e !== "input" && Nt(t, e, "name", n.name, n, null), Nt(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Nt(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Nt(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Nt(t, e, "encType", n.encType, n, null), Nt(t, e, "method", n.method, n, null), Nt(t, e, "target", n.target, n, null)));
        if (u == null || typeof u == "symbol" || typeof u == "boolean") {
          t.removeAttribute(l);
          break;
        }
        u = Ji(u), t.setAttribute(l, u);
        break;
      case "onClick":
        u != null && (t.onclick = bl);
        return;
      case "onScroll":
        u != null && ht("scroll", t);
        return;
      case "onScrollEnd":
        u != null && ht("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (u != null) {
          if (typeof u != "object" || !("__html" in u))
            throw Error(c(61));
          if (l = u.__html, l != null) {
            if (n.children != null) throw Error(c(60));
            i?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "multiple":
        t.multiple = u && typeof u != "function" && typeof u != "symbol";
        break;
      case "muted":
        t.muted = u && typeof u != "function" && typeof u != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (u == null || typeof u == "function" || typeof u == "boolean" || typeof u == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        l = Ji(u), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        u != null && typeof u != "function" && typeof u != "symbol" ? t.setAttribute(l, u) : t.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        u && typeof u != "function" && typeof u != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        u === !0 ? t.setAttribute(l, "") : u !== !1 && u != null && typeof u != "function" && typeof u != "symbol" ? t.setAttribute(l, u) : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        u != null && typeof u != "function" && typeof u != "symbol" && !isNaN(u) && 1 <= u ? t.setAttribute(l, u) : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        u == null || typeof u == "function" || typeof u == "symbol" || isNaN(u) ? t.removeAttribute(l) : t.setAttribute(l, u);
        break;
      case "popover":
        ht("beforetoggle", t), ht("toggle", t), wi(t, "popover", u);
        break;
      case "xlinkActuate":
        Xl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          u
        );
        break;
      case "xlinkArcrole":
        Xl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          u
        );
        break;
      case "xlinkRole":
        Xl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          u
        );
        break;
      case "xlinkShow":
        Xl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          u
        );
        break;
      case "xlinkTitle":
        Xl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          u
        );
        break;
      case "xlinkType":
        Xl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          u
        );
        break;
      case "xmlBase":
        Xl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          u
        );
        break;
      case "xmlLang":
        Xl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          u
        );
        break;
      case "xmlSpace":
        Xl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          u
        );
        break;
      case "is":
        wi(t, "is", u);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = m1.get(l) || l, wi(t, l, u);
        else return;
    }
    pt = !0;
  }
  function Vs(t, e, l, u, n, i) {
    switch (l) {
      case "style":
        Dh(t, u, i);
        return;
      case "dangerouslySetInnerHTML":
        if (u != null) {
          if (typeof u != "object" || !("__html" in u))
            throw Error(c(61));
          if (l = u.__html, l != null) {
            if (n.children != null) throw Error(c(60));
            i?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof u == "string") Dn(t, u);
        else if (typeof u == "number" || typeof u == "bigint")
          Dn(t, "" + u);
        else return;
        break;
      case "onScroll":
        u != null && ht("scroll", t);
        return;
      case "onScrollEnd":
        u != null && ht("scrollend", t);
        return;
      case "onClick":
        u != null && (t.onclick = bl);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!yh.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), i = l.slice(2, n ? l.length - 7 : void 0), e = t[ze] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(i, e, n), typeof u == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(i, u, n);
              break t;
            }
            pt = !0, l in t ? t[l] = u : u === !0 ? t.setAttribute(l, "") : wi(t, l, u);
          }
        return;
    }
    pt = !0;
  }
  function me(t, e, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        ht("error", t), ht("load", t);
        var u = !1, n = !1, i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var s = l[i];
            if (s != null)
              switch (i) {
                case "src":
                  u = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(c(137, e));
                default:
                  Nt(t, e, i, s, l, null);
              }
          }
        n && Nt(t, e, "srcSet", l.srcSet, l, null), u && Nt(t, e, "src", l.src, l, null);
        return;
      case "input":
        ht("invalid", t);
        var _ = i = s = n = null, T = null, D = null;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var R = l[u];
            if (R != null)
              switch (u) {
                case "name":
                  n = R;
                  break;
                case "type":
                  s = R;
                  break;
                case "checked":
                  T = R;
                  break;
                case "defaultChecked":
                  D = R;
                  break;
                case "value":
                  i = R;
                  break;
                case "defaultValue":
                  _ = R;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (R != null)
                    throw Error(c(137, e));
                  break;
                default:
                  Nt(t, e, u, R, l, null);
              }
          }
        Eh(
          t,
          i,
          _,
          T,
          D,
          s,
          n,
          !1
        );
        return;
      case "select":
        ht("invalid", t), u = s = i = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (_ = l[n], _ != null))
            switch (n) {
              case "value":
                i = _;
                break;
              case "defaultValue":
                s = _;
                break;
              case "multiple":
                u = _;
              default:
                Nt(t, e, n, _, l, null);
            }
        e = i, l = s, t.multiple = !!u, e != null ? An(t, !!u, e, !1) : l != null && An(t, !!u, l, !0);
        return;
      case "textarea":
        ht("invalid", t), i = n = u = null;
        for (s in l)
          if (l.hasOwnProperty(s) && (_ = l[s], _ != null))
            switch (s) {
              case "value":
                u = _;
                break;
              case "defaultValue":
                n = _;
                break;
              case "children":
                i = _;
                break;
              case "dangerouslySetInnerHTML":
                if (_ != null) throw Error(c(91));
                break;
              default:
                Nt(t, e, s, _, l, null);
            }
        zh(t, u, n, i);
        return;
      case "option":
        for (T in l)
          l.hasOwnProperty(T) && (u = l[T], u != null) && (T === "selected" ? t.selected = u && typeof u != "function" && typeof u != "symbol" : Nt(t, e, T, u, l, null));
        return;
      case "dialog":
        ht("beforetoggle", t), ht("toggle", t), ht("cancel", t), ht("close", t);
        break;
      case "iframe":
      case "object":
        ht("load", t);
        break;
      case "video":
      case "audio":
        for (u = 0; u < fi.length; u++)
          ht(fi[u], t);
        break;
      case "image":
        ht("error", t), ht("load", t);
        break;
      case "details":
        ht("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        ht("error", t), ht("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (D in l)
          if (l.hasOwnProperty(D) && (u = l[D], u != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(c(137, e));
              default:
                Nt(t, e, D, u, l, null);
            }
        return;
      default:
        if (jc(e)) {
          for (R in l)
            l.hasOwnProperty(R) && (u = l[R], u !== void 0 && Vs(
              t,
              e,
              R,
              u,
              l,
              void 0
            ));
          return;
        }
    }
    for (_ in l)
      l.hasOwnProperty(_) && (u = l[_], u != null && Nt(t, e, _, u, l, null));
  }
  var $y = {};
  function Iy(t, e, l, u) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null, i = null, s = null, _ = null, T = null, D = null, R = null;
        for (C in l) {
          var Y = l[C];
          if (l.hasOwnProperty(C) && Y != null)
            switch (C) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                T = Y;
              default:
                u.hasOwnProperty(C) || Nt(t, e, C, null, u, Y);
            }
        }
        for (var z in u) {
          var C = u[z];
          if (Y = l[z], u.hasOwnProperty(z) && (C != null || Y != null))
            switch (z) {
              case "type":
                C !== Y && (pt = !0), i = C;
                break;
              case "name":
                C !== Y && (pt = !0), n = C;
                break;
              case "checked":
                C !== Y && (pt = !0), D = C;
                break;
              case "defaultChecked":
                C !== Y && (pt = !0), R = C;
                break;
              case "value":
                C !== Y && (pt = !0), s = C;
                break;
              case "defaultValue":
                C !== Y && (pt = !0), _ = C;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (C != null)
                  throw Error(c(137, e));
                break;
              default:
                C !== Y && Nt(
                  t,
                  e,
                  z,
                  C,
                  u,
                  Y
                );
            }
        }
        Vc(
          t,
          s,
          _,
          T,
          D,
          R,
          i,
          n
        );
        return;
      case "select":
        C = s = _ = z = null;
        for (i in l)
          if (T = l[i], l.hasOwnProperty(i) && T != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                C = T;
              default:
                u.hasOwnProperty(i) || Nt(
                  t,
                  e,
                  i,
                  null,
                  u,
                  T
                );
            }
        for (n in u)
          if (i = u[n], T = l[n], u.hasOwnProperty(n) && (i != null || T != null))
            switch (n) {
              case "value":
                i !== T && (pt = !0), z = i;
                break;
              case "defaultValue":
                i !== T && (pt = !0), _ = i;
                break;
              case "multiple":
                i !== T && (pt = !0), s = i;
              default:
                i !== T && Nt(
                  t,
                  e,
                  n,
                  i,
                  u,
                  T
                );
            }
        e = _, l = s, u = C, z != null ? An(t, !!l, z, !1) : !!u != !!l && (e != null ? An(t, !!l, e, !0) : An(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        C = z = null;
        for (_ in l)
          if (n = l[_], l.hasOwnProperty(_) && n != null && !u.hasOwnProperty(_))
            switch (_) {
              case "value":
                break;
              case "children":
                break;
              default:
                Nt(t, e, _, null, u, n);
            }
        for (s in u)
          if (n = u[s], i = l[s], u.hasOwnProperty(s) && (n != null || i != null))
            switch (s) {
              case "value":
                n !== i && (pt = !0), z = n;
                break;
              case "defaultValue":
                n !== i && (pt = !0), C = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(c(91));
                break;
              default:
                n !== i && Nt(t, e, s, n, u, i);
            }
        Oh(t, z, C);
        return;
      case "option":
        for (var K in l)
          z = l[K], l.hasOwnProperty(K) && z != null && !u.hasOwnProperty(K) && (K === "selected" ? t.selected = !1 : Nt(
            t,
            e,
            K,
            null,
            u,
            z
          ));
        for (T in u)
          z = u[T], C = l[T], u.hasOwnProperty(T) && z !== C && (z != null || C != null) && (T === "selected" ? (z !== C && (pt = !0), t.selected = z && typeof z != "function" && typeof z != "symbol") : Nt(
            t,
            e,
            T,
            z,
            u,
            C
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var k in l)
          z = l[k], l.hasOwnProperty(k) && z != null && !u.hasOwnProperty(k) && Nt(t, e, k, null, u, z);
        for (D in u)
          if (z = u[D], C = l[D], u.hasOwnProperty(D) && z !== C && (z != null || C != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(c(137, e));
                break;
              default:
                Nt(
                  t,
                  e,
                  D,
                  z,
                  u,
                  C
                );
            }
        return;
      default:
        if (jc(e)) {
          for (var ft in l)
            z = l[ft], l.hasOwnProperty(ft) && z !== void 0 && !u.hasOwnProperty(ft) && Vs(
              t,
              e,
              ft,
              void 0,
              u,
              z
            );
          for (R in u)
            z = u[R], C = l[R], !u.hasOwnProperty(R) || z === C || z === void 0 && C === void 0 || Vs(
              t,
              e,
              R,
              z,
              u,
              C
            );
          return;
        }
    }
    for (var A in l)
      z = l[A], l.hasOwnProperty(A) && z != null && !u.hasOwnProperty(A) && Nt(t, e, A, null, u, z);
    for (Y in u)
      z = u[Y], C = l[Y], !u.hasOwnProperty(Y) || z === C || z == null && C == null || Nt(t, e, Y, z, u, C);
  }
  function U_(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function Py() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), u = 0; u < l.length; u++) {
        var n = l[u], i = n.transferSize, s = n.initiatorType, _ = n.duration;
        if (i && _ && U_(s)) {
          for (s = 0, _ = n.responseEnd, u += 1; u < l.length; u++) {
            var T = l[u], D = T.startTime;
            if (D > _) break;
            var R = T.transferSize, Y = T.initiatorType;
            R && U_(Y) && (T = T.responseEnd, s += R * (T < _ ? 1 : (_ - D) / (T - D)));
          }
          if (--u, e += 8 * (i + s) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Qs = null, js = null;
  function ri(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function H_(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Y_(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function B_(t, e, l, u) {
    return l = ri(
      l
    ).createElement(t), l[se] = u, l[ze] = e, me(l, t, e), ne(l), l;
  }
  function Ls(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Zs = null;
  function tg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Zs ? !1 : (Zs = t, !0) : (Zs = null, !1);
  }
  var ws = typeof setTimeout == "function" ? setTimeout : void 0, eg = typeof clearTimeout == "function" ? clearTimeout : void 0, q_ = typeof Promise == "function" ? Promise : void 0, G_ = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ws, lg = typeof queueMicrotask == "function" ? queueMicrotask : typeof q_ < "u" ? function(t) {
    return q_.resolve(null).then(t).catch(ug);
  } : ws;
  function ug(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Au(t) {
    return t === "head";
  }
  function X_(t, e) {
    var l = e, u = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (u === 0) {
            t.removeChild(n), sa(e);
            return;
          }
          u--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          u++;
        else if (l === "html")
          Ps(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, Ps(l);
          for (var i = l.firstChild; i; ) {
            var s = i.nextSibling, _ = i.nodeName;
            i[Da] || _ === "SCRIPT" || _ === "STYLE" || _ === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = s;
          }
        } else
          l === "body" && Ps(t.ownerDocument.body);
      l = n;
    } while (l);
    sa(e);
  }
  function V_(t, e) {
    var l = t;
    t = 0;
    do {
      var u = l.nextSibling;
      if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), u && u.nodeType === 8)
        if (l = u.data, l === "/$") {
          if (t === 0) break;
          t--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
      l = u;
    } while (l);
  }
  function Q_(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var u = 1;
      else
        for (var n = u = 0; n < e.length; n++) {
          var i = e[n];
          0 < i.width && 0 < i.height && u++;
        }
      u === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function j_(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function ng(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function Ks(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return ng(e, l, t);
  }
  function ag(t) {
    return t.documentElement.clientHeight;
  }
  function ig(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function fg(t, e, l, u, n, i, s, _, T) {
    var D = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var R = D.startViewTransition({
        update: function() {
          var z = D.defaultView, C = z.navigation && z.navigation.transition, K = D.fonts.status;
          u();
          var k = [];
          if (K === "loaded" && (ag(D), D.fonts.status === "loading" && k.push(D.fonts.ready)), K = k.length, t !== null)
            for (var ft = t.suspenseyImages, A = 0, E = 0; E < ft.length; E++) {
              var N = ft[E];
              if (!N.complete) {
                var H = N.getBoundingClientRect();
                if (0 < H.bottom && 0 < H.right && H.top < z.innerHeight && H.left < z.innerWidth) {
                  if (A += rm(N), A > uc) {
                    k.length = K;
                    break;
                  }
                  N = new Promise(
                    ig.bind(N)
                  ), k.push(N);
                }
              }
            }
          if (0 < k.length)
            return z = Promise.race([
              Promise.all(k),
              new Promise(function(F) {
                return setTimeout(F, 500);
              })
            ]).then(n, n), (C ? Promise.allSettled([C.finished, z]) : z).then(i, i);
          if (n(), C)
            return C.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      D.__reactViewTransition = R;
      var Y = [];
      return R.ready.then(
        function() {
          for (var z = D.documentElement.getAnimations({
            subtree: !0
          }), C = 0; C < z.length; C++) {
            var K = z[C], k = K.effect, ft = k.pseudoElement;
            if (ft != null && ft.startsWith("::view-transition")) {
              Y.push(K), K = k.getKeyframes();
              for (var A = ft = void 0, E = !0, N = 0; N < K.length; N++) {
                var H = K[N], F = H.width;
                if (ft === void 0) ft = F;
                else if (ft !== F) {
                  E = !1;
                  break;
                }
                if (F = H.height, A === void 0) A = F;
                else if (A !== F) {
                  E = !1;
                  break;
                }
                delete H.width, delete H.height, H.transform === "none" && delete H.transform;
              }
              E && ft !== void 0 && A !== void 0 && (k.setKeyframes(K), E = getComputedStyle(
                k.target,
                k.pseudoElement
              ), E.width !== ft || E.height !== A) && (E = K[0], E.width = ft, E.height = A, E = K[K.length - 1], E.width = ft, E.height = A, k.setKeyframes(K));
            }
          }
          s();
        },
        function(z) {
          D.__reactViewTransition === R && (D.__reactViewTransition = null);
          try {
            typeof z == "object" && z !== null && z.name === "InvalidStateError" && (z.message === "View transition was skipped because document visibility state is hidden." || z.message === "Skipping view transition because document visibility state has become hidden." || z.message === "Skipping view transition because viewport size changed." || z.message === "Transition was aborted because of invalid state") && (z = null), z !== null && T(z);
          } finally {
            u(), n(), s();
          }
        }
      ), R.finished.finally(function() {
        for (var z = 0; z < Y.length; z++)
          Y[z].cancel();
        D.__reactViewTransition === R && (D.__reactViewTransition = null), _();
      }), R;
    } catch {
      return u(), n(), s(), null;
    }
  }
  function sn(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  sn.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : V({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, sn.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), u = [], n = 0; n < l.length; n++) {
      var i = l[n].effect;
      i !== null && i.target === t && i.pseudoElement === e && u.push(l[n]);
    }
    return u;
  }, sn.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function L_(t) {
    return {
      name: t,
      group: new sn("group", t),
      imagePair: new sn("image-pair", t),
      old: new sn("old", t),
      new: new sn("new", t)
    };
  }
  function Je(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Je.prototype.addEventListener = function(t, e, l) {
    var u = null, n = null;
    if (!(l != null && typeof l != "boolean" && (u = l.signal || null, u !== null && u.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (w_(i, t, e, l) === -1) {
        var s = this, _ = e;
        l != null && typeof l != "boolean" && l.once === !0 && (_ = function(T) {
          s.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, T) : e.handleEvent(T);
        }), u !== null && (n = s.removeEventListener.bind(
          s,
          t,
          e,
          l
        ), u.addEventListener("abort", n, { once: !0 }), n = u.removeEventListener.bind(u, "abort", n)), u = na(l), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: _,
          cleanup: n
        }), b(
          this._fragmentFiber.child,
          !1,
          cg,
          t,
          _,
          u
        );
      }
      this._eventListeners = i;
    }
  };
  function cg(t, e, l, u) {
    return B(t).addEventListener(
      e,
      l,
      u
    ), !1;
  }
  Je.prototype.removeEventListener = function(t, e, l) {
    var u = this._eventListeners;
    if (u !== null && (e = w_(
      u,
      t,
      e,
      l
    ), e !== -1)) {
      var n = u[e];
      l = n.attachedListener;
      var i = n.cleanup;
      n = na(n.optionsOrUseCapture), b(
        this._fragmentFiber.child,
        !1,
        rg,
        t,
        l,
        n
      ), u.splice(e, 1), i !== null && i();
    }
  };
  function rg(t, e, l, u) {
    return B(t).removeEventListener(
      e,
      l,
      u
    ), !1;
  }
  function na(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function Z_(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function w_(t, e, l, u) {
    if (t.length === 0) return -1;
    u = Z_(u);
    for (var n = 0; n < t.length; n++) {
      var i = t[n];
      if (i.type === e && i.listener === l && Z_(i.optionsOrUseCapture) === u)
        return n;
    }
    return -1;
  }
  Je.prototype.dispatchEvent = function(t) {
    var e = M(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = B(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var u = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          u.addEventListener(
            i.type,
            i.attachedListener,
            na(i.optionsOrUseCapture)
          );
        }
      if (e.appendChild(u), t = u.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          i = l[n], u.removeEventListener(
            i.type,
            i.attachedListener,
            na(i.optionsOrUseCapture)
          );
      return e.removeChild(u), t;
    }
    return e.dispatchEvent(t);
  }, Je.prototype.focus = function(t) {
    b(
      this._fragmentFiber.child,
      !0,
      K_,
      t,
      void 0,
      void 0
    );
  };
  function K_(t, e) {
    return t.tag === 6 ? !1 : (t = B(t), pg(t, e));
  }
  Je.prototype.focusLast = function(t) {
    var e = [];
    b(
      this._fragmentFiber.child,
      !0,
      Js,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !K_(e[l], t); l--) ;
  };
  function Js(t, e) {
    return e.push(t), !1;
  }
  Je.prototype.blur = function() {
    var t = M(
      this._fragmentFiber
    );
    t !== null && (t = B(t), t = ri(t).activeElement, t !== null && b(
      this._fragmentFiber.child,
      !1,
      sg,
      t,
      void 0,
      void 0
    ));
  };
  function sg(t, e) {
    return t.tag === 6 ? !1 : (t = B(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Je.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), b(
      this._fragmentFiber.child,
      !1,
      og,
      t,
      void 0,
      void 0
    );
  };
  function og(t, e) {
    return t.tag === 6 || (t = B(t), e.observe(t)), !1;
  }
  Je.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), b(
        this._fragmentFiber.child,
        !1,
        hg,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < Sl.length; l++) {
        var u = Sl[l];
        u.fragmentInstance === this && u.observer === t ? t.unobserve(u.instance) : Sl[e++] = u;
      }
      Sl.length = e;
    }
  };
  function hg(t, e) {
    return t.tag === 6 || (t = B(t), e.unobserve(t)), !1;
  }
  var Sl = [], Fs = !1;
  function dg(t, e, l) {
    Sl.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), Fs || (Fs = !0, bg(function() {
      Fs = !1;
      var u = Sl;
      Sl = [];
      for (var n = 0; n < u.length; n++) {
        var i = u[n];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  Je.prototype.getClientRects = function() {
    var t = [];
    return b(
      this._fragmentFiber.child,
      !1,
      _g,
      t,
      void 0,
      void 0
    ), t;
  };
  function _g(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = B(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Je.prototype.getRootNode = function(t) {
    var e = M(
      this._fragmentFiber
    );
    return e === null ? this : B(e).getRootNode(t);
  }, Je.prototype.compareDocumentPosition = function(t) {
    var e = M(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    b(
      this._fragmentFiber.child,
      !1,
      Js,
      l,
      void 0,
      void 0
    );
    var u = B(e);
    if (l.length === 0) {
      if (l = u, x(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (l = e);
      }
      e = this._fragmentFiber;
      var n = u = l.compareDocumentPosition(t);
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : u & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = p(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = B(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = B(l[0]), n = B(l[l.length - 1]);
    var i = x(this._fragmentFiber) ? e.parentElement : u;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    u = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var s = e.compareDocumentPosition(t), _ = n.compareDocumentPosition(t), T = s & Node.DOCUMENT_POSITION_CONTAINED_BY || _ & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return _ = u && i && s & Node.DOCUMENT_POSITION_FOLLOWING && _ & Node.DOCUMENT_POSITION_PRECEDING, e = u && e === t || i && n === t || T || _ ? Node.DOCUMENT_POSITION_CONTAINED_BY : !u && e === t || !i && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : s, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || mg(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function mg(t, e, l, u, n) {
    var i = ju(n);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!i)
        t: {
          for (; i !== null; ) {
            if (i.tag === 7 && (i === e || i.alternate === e)) {
              l = !0;
              break t;
            }
            i = i.return;
          }
          l = !1;
        }
      return l;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (i === null)
        return i = n.ownerDocument, n === i || n === i.documentElement || n === i.body;
      t: {
        for (i = e, e = M(e); i !== null; ) {
          if (!(i.tag !== 5 && i.tag !== 3 && i.tag !== 27 || i !== e && i.alternate !== e)) {
            i = !0;
            break t;
          }
          i = i.return;
        }
        i = !1;
      }
      return i;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!i) && !(e = i === l) && (e = w(
      l,
      i,
      J
    ), e === null ? e = !1 : (b(
      e,
      !0,
      Z,
      i,
      l
    ), i = q, q = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === u) && (e = w(
      u,
      i,
      J
    ), e === null ? e = !1 : (b(
      e,
      !0,
      X,
      i,
      u
    ), i = q, j = q = null, e = i !== null)), e) : !1;
  }
  function J_(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Je.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(c(566));
    var e = [];
    b(
      this._fragmentFiber.child,
      !1,
      Js,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var u = p(
        this._fragmentFiber
      );
      if (u = l ? u[1] || u[0] || M(this._fragmentFiber) : u[0] || u[1], u === null) return;
      if (u.tag === 6) {
        t = B(u), J_(t, l);
        return;
      }
      if (u = B(u), u.nodeType !== 9) {
        if (u.nodeType === 11) {
          l = "host" in u ? u.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        u.scrollIntoView(t);
      }
    }
    for (u = l ? e.length - 1 : 0; u !== (l ? -1 : e.length); ) {
      var n = e[u];
      n.tag === 6 ? (n = B(n), J_(n, l)) : B(n).scrollIntoView(t), u += l ? -1 : 1;
    }
  };
  function vg(t, e) {
    return t = B(t), F_(t, e), !1;
  }
  function F_(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function W_(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var u = 0; u < l.length; u++) {
        var n = l[u];
        t.addEventListener(
          n.type,
          n.attachedListener,
          na(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      for (var s = 0, _ = 0; _ < Sl.length; _++) {
        var T = Sl[_];
        (T.fragmentInstance !== e || T.observer !== i || T.instance !== t) && (Sl[s++] = T);
      }
      Sl.length = s, i.observe(t);
    }), F_(t, e));
  }
  function yg(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var u = 0; u < l.length; u++) {
        var n = l[u];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          na(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? dg(
        e,
        i,
        t
      ) : i.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Ws(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Ws(l), Zi(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function gg(t, e, l, u) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!u && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (u) {
        if (!t[Da])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (i = t.getAttribute("rel"), i === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (i !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (i = t.getAttribute("src"), (i !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && i && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var i = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === i)
          return t;
      } else return t;
      if (t = cl(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Sg(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = cl(t.nextSibling), t === null)) return null;
    return t;
  }
  function k_(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = cl(t.nextSibling), t === null)) return null;
    return t;
  }
  function ks(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function $s(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Tg(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading")
      e();
    else {
      var u = function() {
        e(), l.removeEventListener("DOMContentLoaded", u);
      };
      l.addEventListener("DOMContentLoaded", u), t._reactRetry = u;
    }
  }
  function cl(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Is = null;
  function $_(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return cl(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function I_(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else l !== "/$" && l !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function pg(t, e) {
    function l() {
      u = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var u = !1;
    try {
      t.ownerDocument.addEventListener("focus", l, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", l, !0);
    }
    return u;
  }
  function bg(t) {
    G_(function() {
      G_(function(e) {
        return t(e);
      });
    });
  }
  function P_(t, e, l) {
    switch (e = ri(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(c(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(c(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(c(454));
        return t;
      default:
        throw Error(c(451));
    }
  }
  function tm(t, e, l) {
    for (var u in l) {
      var n = l[u];
      l.hasOwnProperty(u) && n != null && Nt(t, e, u, null, $y, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === bl && (t.onclick = null), Zi(t);
  }
  function Ps(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Zi(t);
  }
  var rl = /* @__PURE__ */ new Map(), em = /* @__PURE__ */ new Set();
  function si(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Il = nt.d;
  nt.d = {
    f: Eg,
    r: Og,
    D: zg,
    C: Ag,
    L: Dg,
    m: Mg,
    X: Cg,
    S: Ng,
    M: Rg
  };
  function Eg() {
    var t = Il.f(), e = Ff();
    return t || e;
  }
  function Og(t) {
    var e = En(t);
    e !== null && e.tag === 5 && e.type === "form" ? ud(e) : Il.r(t);
  }
  var aa = typeof document > "u" ? null : document;
  function lm(t, e, l) {
    var u = aa;
    if (u && typeof e == "string" && e) {
      var n = el(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), em.has(n) || (em.add(n), t = { rel: t, crossOrigin: l, href: e }, u.querySelector(n) === null && (e = u.createElement("link"), me(e, "link", t), ne(e), u.head.appendChild(e)));
    }
  }
  function zg(t) {
    Il.D(t), lm("dns-prefetch", t, null);
  }
  function Ag(t, e) {
    Il.C(t, e), lm("preconnect", t, e);
  }
  function Dg(t, e, l) {
    Il.L(t, e, l);
    var u = aa;
    if (u && t && e) {
      var n = 'link[rel="preload"][as="' + el(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + el(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + el(
        l.imageSizes
      ) + '"]')) : n += '[href="' + el(t) + '"]';
      var i = n;
      switch (e) {
        case "style":
          i = ia(t);
          break;
        case "script":
          i = fa(t);
      }
      if (!(rl.has(i) || (t = V(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), rl.set(i, t), u.querySelector(n) !== null || e === "style" && u.querySelector(oi(i)) || e === "script" && u.querySelector(hi(i))))) {
        var s = u.createElement("link");
        me(s, "link", t), e === "style" && (s[Li] = !0, s.onload = s.onerror = function() {
          mh(s);
        }), ne(s), u.head.appendChild(s);
      }
    }
  }
  function Mg(t, e) {
    Il.m(t, e);
    var l = aa;
    if (l && t) {
      var u = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + el(u) + '"][href="' + el(t) + '"]', i = n;
      switch (u) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = fa(t);
      }
      if (!rl.has(i) && (t = V({ rel: "modulepreload", href: t }, e), rl.set(i, t), l.querySelector(n) === null)) {
        switch (u) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(hi(i)))
              return;
        }
        u = l.createElement("link"), me(u, "link", t), ne(u), l.head.appendChild(u);
      }
    }
  }
  function Ng(t, e, l) {
    Il.S(t, e, l);
    var u = aa;
    if (u && t) {
      var n = On(u).hoistableStyles, i = ia(t);
      e = e || "default";
      var s = n.get(i);
      if (!s) {
        var _ = { loading: 0, preload: null };
        if (s = u.querySelector(
          oi(i)
        ))
          _.loading = 5;
        else {
          t = V(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = rl.get(i)) && to(t, l);
          var T = s = u.createElement("link");
          ne(T), me(T, "link", t), T._p = new Promise(function(D, R) {
            T.onload = D, T.onerror = R;
          }), T.addEventListener("load", function() {
            _.loading |= 1;
          }), T.addEventListener("error", function() {
            _.loading |= 2;
          }), _.loading |= 4, ec(s, e, u);
        }
        s = {
          type: "stylesheet",
          instance: s,
          count: 1,
          state: _
        }, n.set(i, s);
      }
    }
  }
  function Cg(t, e) {
    Il.X(t, e);
    var l = aa;
    if (l && t) {
      var u = On(l).hoistableScripts, n = fa(t), i = u.get(n);
      i || (i = l.querySelector(hi(n)), i || (t = V({ src: t, async: !0 }, e), (e = rl.get(n)) && eo(t, e), i = l.createElement("script"), ne(i), me(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, u.set(n, i));
    }
  }
  function Rg(t, e) {
    Il.M(t, e);
    var l = aa;
    if (l && t) {
      var u = On(l).hoistableScripts, n = fa(t), i = u.get(n);
      i || (i = l.querySelector(hi(n)), i || (t = V({ src: t, async: !0, type: "module" }, e), (e = rl.get(n)) && eo(t, e), i = l.createElement("script"), ne(i), me(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, u.set(n, i));
    }
  }
  function um(t, e, l, u) {
    var n = (n = uu.current) ? si(n) : null;
    if (!n) throw Error(c(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = ia(l.href), e = On(
          n
        ).hoistableStyles, u = e.get(l), u || (u = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, u)), u) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = ia(l.href);
          var i = On(
            n
          ).hoistableStyles, s = i.get(t);
          if (s || (n = n.ownerDocument || n, s = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(t, s), (i = n.querySelector(
            oi(t)
          )) ? i._p || (s.instance = i, s.state.loading = 5) : (i = rl.get(t), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, rl.set(t, i)), xg(
            n,
            t,
            i,
            s.state
          ))), e && u === null)
            throw Error(c(528, ""));
          return s;
        }
        if (e && u !== null)
          throw Error(c(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = fa(l), e = On(
          n
        ).hoistableScripts, u = e.get(l), u || (u = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, u)), u) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(c(444, t));
    }
  }
  function ia(t) {
    return 'href="' + el(t) + '"';
  }
  function oi(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function nm(t) {
    return V({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function xg(t, e, l, u) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Li] !== !0) {
        u.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Li] = !0, e.onload = e.onerror = mh.bind(null, e), me(e, "link", l), ne(e), t.head.appendChild(e);
    u.preload = e, e.addEventListener("load", function() {
      return u.loading |= 1;
    }), e.addEventListener("error", function() {
      return u.loading |= 2;
    });
  }
  function fa(t) {
    return '[src="' + el(t) + '"]';
  }
  function hi(t) {
    return "script[async]" + t;
  }
  function am(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var u = t.querySelector(
            'style[data-href~="' + el(l.href) + '"]'
          );
          if (u)
            return e.instance = u, ne(u), u;
          var n = V({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return u = (t.ownerDocument || t).createElement(
            "style"
          ), ne(u), me(u, "style", n), ec(u, l.precedence, t), e.instance = u;
        case "stylesheet":
          n = ia(l.href);
          var i = t.querySelector(
            oi(n)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, ne(i), i;
          u = nm(l), (n = rl.get(n)) && to(u, n), i = (t.ownerDocument || t).createElement("link"), ne(i);
          var s = i;
          return s._p = new Promise(function(_, T) {
            s.onload = _, s.onerror = T;
          }), me(i, "link", u), e.state.loading |= 4, ec(i, l.precedence, t), e.instance = i;
        case "script":
          return i = fa(l.src), (n = t.querySelector(
            hi(i)
          )) ? (e.instance = n, ne(n), n) : (u = l, (n = rl.get(i)) && (u = V({}, l), eo(u, n)), t = t.ownerDocument || t, n = t.createElement("script"), ne(n), me(n, "link", u), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(c(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (u = e.instance, e.state.loading |= 4, ec(u, l.precedence, t));
    return e.instance;
  }
  function ec(t, e, l) {
    for (var u = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = u.length ? u[u.length - 1] : null, i = n, s = 0; s < u.length; s++) {
      var _ = u[s];
      if (_.dataset.precedence === e) i = _;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function to(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function eo(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var lc = null;
  function im(t, e, l) {
    if (lc === null) {
      var u = /* @__PURE__ */ new Map(), n = lc = /* @__PURE__ */ new Map();
      n.set(l, u);
    } else
      n = lc, u = n.get(l), u || (u = /* @__PURE__ */ new Map(), n.set(l, u));
    if (u.has(t)) return u;
    for (u.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var i = l[n];
      if (!(i[Da] || i[se] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var s = i.getAttribute(e) || "";
        s = t + s;
        var _ = u.get(s);
        _ ? _.push(i) : u.set(s, [i]);
      }
    }
    return u;
  }
  function lo(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Ug(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        return e.rel === "stylesheet" ? (t = e.disabled, typeof e.precedence == "string" && t == null) : !0;
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function fm(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function cm(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function rm(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function sm(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += rm(e), t.suspenseyImages.push(e)), t = Bg.bind(t), e.decode().then(t, t));
  }
  function Hg(t, e, l, u) {
    if (l.type === "stylesheet" && (typeof u.media != "string" || matchMedia(u.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = ia(u.href), i = e.querySelector(
          oi(n)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = di.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = i, ne(i);
          return;
        }
        i = e.ownerDocument || e, u = nm(u), (n = rl.get(n)) && to(u, n), i = i.createElement("link"), ne(i);
        var s = i;
        s._p = new Promise(function(_, T) {
          s.onload = _, s.onerror = T;
        }), me(i, "link", u), l.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = di.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var uc = 0;
  function Yg(t, e) {
    return t.stylesheets && t.count === 0 && ac(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var u = setTimeout(function() {
        if (t.stylesheets && ac(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && uc === 0 && (uc = 62500 * Py());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && ac(t, t.stylesheets), t.unsuspend)) {
            var i = t.unsuspend;
            t.unsuspend = null, i();
          }
        },
        (t.imgBytes > uc ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(u), clearTimeout(n);
      };
    } : null;
  }
  function om(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) ac(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function di() {
    this.count--, om(this);
  }
  function Bg() {
    this.imgCount--, om(this);
  }
  var nc = null;
  function ac(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, nc = /* @__PURE__ */ new Map(), e.forEach(qg, t), nc = null, di.call(t));
  }
  function qg(t, e) {
    if (!(e.state.loading & 4)) {
      var l = nc.get(t);
      if (l) var u = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), nc.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var s = n[i];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (l.set(s.dataset.precedence, s), u = s);
        }
        u && l.set(null, u);
      }
      n = e.instance, s = n.getAttribute("data-precedence"), i = l.get(s) || u, i === u && l.set(null, n), l.set(s, n), this.count++, u = di.bind(this), n.addEventListener("load", u), n.addEventListener("error", u), i ? i.parentNode.insertBefore(n, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var ca = {
    $$typeof: Q,
    Provider: null,
    Consumer: null,
    _currentValue: ql,
    _currentValue2: ql,
    _threadCount: 0
  };
  function Gg(t, e, l, u, n, i, s, _, T) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Bc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Bc(0), this.hiddenUpdates = Bc(null), this.identifierPrefix = u, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = T, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function hm(t, e, l, u, n, i, s, _, T, D, R, Y) {
    return t = new Gg(
      t,
      e,
      l,
      s,
      T,
      D,
      R,
      Y,
      _
    ), e = 1, i === !0 && (e |= 24), i = Ae(3, null, null, e), t.current = i, i.stateNode = t, e = yr(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: u,
      isDehydrated: l,
      cache: e
    }, pr(i), t;
  }
  function dm(t) {
    return t ? (t = Hn, t) : Hn;
  }
  function _m(t, e, l, u, n, i) {
    n = dm(n), u.context === null ? u.context = n : u.pendingContext = n, u = _u(e), u.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (u.callback = i), l = mu(t, u, e), l !== null && (Ce(l, t, e), Za(l, t, e));
  }
  function mm(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function uo(t, e) {
    mm(t, e), (t = t.alternate) && mm(t, e);
  }
  function vm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ku(t, 67108864);
      e !== null && Ce(e, t, 67108864), uo(t, 67108864);
    }
  }
  function ym(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ke();
      e = qc(e);
      var l = Ku(t, e);
      l !== null && Ce(l, t, e), uo(t, e);
    }
  }
  var ra = !0;
  function Xg(t, e, l, u) {
    var n = I.T;
    I.T = null;
    var i = nt.p;
    try {
      nt.p = 2, no(t, e, l, u);
    } finally {
      nt.p = i, I.T = n;
    }
  }
  function Vg(t, e, l, u) {
    var n = I.T;
    I.T = null;
    var i = nt.p;
    try {
      nt.p = 8, no(t, e, l, u);
    } finally {
      nt.p = i, I.T = n;
    }
  }
  function no(t, e, l, u) {
    if (ra) {
      var n = ao(u);
      if (n === null)
        Xs(
          t,
          e,
          u,
          ic,
          l
        ), Sm(t, u);
      else if (jg(
        n,
        t,
        e,
        l,
        u
      ))
        u.stopPropagation();
      else if (Sm(t, u), e & 4 && -1 < Qg.indexOf(t)) {
        for (; n !== null; ) {
          var i = En(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var s = Qu(i.pendingLanes);
                  if (s !== 0) {
                    var _ = i;
                    for (_.pendingLanes |= 2, _.entangledLanes |= 2; s; ) {
                      var T = 1 << 31 - Xe(s);
                      _.entanglements[1] |= T, s &= ~T;
                    }
                    xl(i), (Et & 6) === 0 && (wf = qe() + 500, ii(0));
                  }
                }
                break;
              case 31:
              case 13:
                _ = Ku(i, 2), _ !== null && Ce(_, i, 2), Ff(), uo(i, 2);
            }
          if (i = ao(u), i === null && Xs(
            t,
            e,
            u,
            ic,
            l
          ), i === n) break;
          n = i;
        }
        n !== null && u.stopPropagation();
      } else
        Xs(
          t,
          e,
          u,
          null,
          l
        );
    }
  }
  function ao(t) {
    return t = Zc(t), io(t);
  }
  var ic = null;
  function io(t) {
    if (ic = null, t = ju(t), t !== null) {
      var e = h(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = d(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = v(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return ic = t, null;
  }
  function gm(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Pv()) {
          case uh:
            return 2;
          case nh:
            return 8;
          case Gi:
          case t1:
            return 32;
          case ah:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var fo = !1, Du = null, Mu = null, Nu = null, _i = /* @__PURE__ */ new Map(), mi = /* @__PURE__ */ new Map(), Cu = [], Qg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Sm(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Du = null;
        break;
      case "dragenter":
      case "dragleave":
        Mu = null;
        break;
      case "mouseover":
      case "mouseout":
        Nu = null;
        break;
      case "pointerover":
      case "pointerout":
        _i.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        mi.delete(e.pointerId);
    }
  }
  function vi(t, e, l, u, n, i) {
    return t === null || t.nativeEvent !== i ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: u,
      nativeEvent: i,
      targetContainers: [n]
    }, e !== null && (e = En(e), e !== null && vm(e)), t) : (t.eventSystemFlags |= u, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function jg(t, e, l, u, n) {
    switch (e) {
      case "focusin":
        return Du = vi(
          Du,
          t,
          e,
          l,
          u,
          n
        ), !0;
      case "dragenter":
        return Mu = vi(
          Mu,
          t,
          e,
          l,
          u,
          n
        ), !0;
      case "mouseover":
        return Nu = vi(
          Nu,
          t,
          e,
          l,
          u,
          n
        ), !0;
      case "pointerover":
        var i = n.pointerId;
        return _i.set(
          i,
          vi(
            _i.get(i) || null,
            t,
            e,
            l,
            u,
            n
          )
        ), !0;
      case "gotpointercapture":
        return i = n.pointerId, mi.set(
          i,
          vi(
            mi.get(i) || null,
            t,
            e,
            l,
            u,
            n
          )
        ), !0;
    }
    return !1;
  }
  function Tm(t) {
    var e = ju(t.target);
    if (e !== null) {
      var l = h(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = d(l), e !== null) {
            t.blockedOn = e, hh(t.priority, function() {
              ym(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = v(l), e !== null) {
            t.blockedOn = e, hh(t.priority, function() {
              ym(l);
            });
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function fc(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = ao(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var u = new l.constructor(
          l.type,
          l
        );
        Lc = u, l.target.dispatchEvent(u), Lc = null;
      } else
        return e = En(l), e !== null && vm(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function pm(t, e, l) {
    fc(t) && l.delete(e);
  }
  function Lg() {
    fo = !1, Du !== null && fc(Du) && (Du = null), Mu !== null && fc(Mu) && (Mu = null), Nu !== null && fc(Nu) && (Nu = null), _i.forEach(pm), mi.forEach(pm);
  }
  function cc(t, e) {
    t.blockedOn === e && (t.blockedOn = null, fo || (fo = !0, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      Lg
    )));
  }
  var rc = null;
  function bm(t) {
    rc !== t && (rc = t, a.unstable_scheduleCallback(
      a.unstable_NormalPriority,
      function() {
        rc === t && (rc = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], u = t[e + 1], n = t[e + 2];
          if (typeof u != "function") {
            if (io(u || l) === null)
              continue;
            break;
          }
          var i = En(l);
          i !== null && (t.splice(e, 3), e -= 3, jr(
            i,
            {
              pending: !0,
              data: n,
              method: l.method,
              action: u
            },
            u,
            n
          ));
        }
      }
    ));
  }
  function sa(t) {
    function e(T) {
      return cc(T, t);
    }
    Du !== null && cc(Du, t), Mu !== null && cc(Mu, t), Nu !== null && cc(Nu, t), _i.forEach(e), mi.forEach(e);
    for (var l = 0; l < Cu.length; l++) {
      var u = Cu[l];
      u.blockedOn === t && (u.blockedOn = null);
    }
    for (; 0 < Cu.length && (l = Cu[0], l.blockedOn === null); )
      Tm(l), l.blockedOn === null && Cu.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (u = 0; u < l.length; u += 3) {
        var n = l[u], i = l[u + 1], s = n[ze] || null;
        if (typeof i == "function")
          s || bm(l);
        else if (s) {
          var _ = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, s = i[ze] || null)
              _ = s.formAction;
            else if (io(n) !== null) continue;
          } else _ = s.action;
          typeof _ == "function" ? l[u + 1] = _ : (l.splice(u, 3), u -= 3), bm(l);
        }
      }
  }
  function Em() {
    function t(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(s) {
            return n = s;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      n !== null && (n(), n = null), u || setTimeout(l, 20);
    }
    function l() {
      if (!u && !navigation.transition) {
        var i = navigation.currentEntry;
        i && i.url != null && navigation.navigate(i.url, {
          state: i.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var u = !1, n = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100), function() {
        u = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), n !== null && (n(), n = null);
      };
    }
  }
  function co(t) {
    this._internalRoot = t;
  }
  sc.prototype.render = co.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(c(409));
    var l = e.current, u = Ke();
    _m(l, u, t, e, null, null);
  }, sc.prototype.unmount = co.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      _m(t.current, 2, null, t, null, null), Ff(), e[bn] = null;
    }
  };
  function sc(t) {
    this._internalRoot = t;
  }
  sc.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = oh();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Cu.length && e !== 0 && e < Cu[l].priority; l++) ;
      Cu.splice(l, 0, t), l === 0 && Tm(t);
    }
  };
  var Om = f.version;
  if (Om !== "19.3.1")
    throw Error(
      c(
        527,
        Om,
        "19.3.1"
      )
    );
  nt.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(c(188)) : (t = Object.keys(t).join(","), Error(c(268, t)));
    return t = y(e), t = t !== null ? S(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Zg = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: I,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var oc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!oc.isDisabled && oc.supportsFiber)
      try {
        Oa = oc.inject(
          Zg
        ), Ge = oc;
      } catch {
      }
  }
  return gi.createRoot = function(t, e) {
    if (!o(t)) throw Error(c(299));
    var l = !1, u = "", n = dd, i = _d, s = md;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (s = e.onRecoverableError)), e = hm(
      t,
      1,
      !1,
      null,
      null,
      l,
      u,
      null,
      n,
      i,
      s,
      Em
    ), t[bn] = e.current, Gs(t), new co(e);
  }, gi.hydrateRoot = function(t, e, l) {
    if (!o(t)) throw Error(c(299));
    var u = !1, n = "", i = dd, s = _d, _ = md, T = null;
    return l != null && (l.unstable_strictMode === !0 && (u = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (s = l.onCaughtError), l.onRecoverableError !== void 0 && (_ = l.onRecoverableError), l.formState !== void 0 && (T = l.formState)), e = hm(
      t,
      1,
      !0,
      e,
      l ?? null,
      u,
      n,
      T,
      i,
      s,
      _,
      Em
    ), e.context = dm(null), l = e.current, u = Ke(), u = qc(u), n = _u(u), n.callback = null, mu(l, n, u), l = u, e.current.lanes = l, Aa(e, l), xl(e), t[bn] = e.current, Gs(t), new sc(e);
  }, gi.version = "19.3.1", gi;
}
var Hm;
function eS() {
  if (Hm) return oo.exports;
  Hm = 1;
  function m() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(m);
      } catch (a) {
        console.error(a);
      }
  }
  return m(), oo.exports = tS(), oo.exports;
}
var lS = eS();
function Pl(m) {
  if (m === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return m;
}
function tv(m, a) {
  m.prototype = Object.create(a.prototype), m.prototype.constructor = m, m.__proto__ = a;
}
var Ie = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
}, zi = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, qo, ye, Xt, ol = 1e8, xt = 1 / ol, Oo = Math.PI * 2, uS = Oo / 4, nS = 0, ev = Math.sqrt, aS = Math.cos, iS = Math.sin, ce = function(a) {
  return typeof a == "string";
}, Jt = function(a) {
  return typeof a == "function";
}, eu = function(a) {
  return typeof a == "number";
}, Go = function(a) {
  return typeof a > "u";
}, Bl = function(a) {
  return typeof a == "object";
}, xe = function(a) {
  return a !== !1;
}, Xo = function() {
  return typeof window < "u";
}, hc = function(a) {
  return Jt(a) || ce(a);
}, lv = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, Te = Array.isArray, fS = /random\([^)]+\)/g, cS = /,\s*/g, Ym = /(?:-?\.?\d|\.)+/gi, uv = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, da = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, vo = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, nv = /[+-]=-?[.\d]+/, rS = /[^,'"\[\]\s]+/gi, sS = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, jt, Ul, zo, Vo, Pe = {}, vc = {}, av, iv = function(a) {
  return (vc = ga(a, Pe)) && Be;
}, Qo = function(a, f) {
  return console.warn("Invalid property", a, "set to", f, "Missing plugin? gsap.registerPlugin()");
}, Ai = function(a, f) {
  return !f && console.warn(a);
}, fv = function(a, f) {
  return a && (Pe[a] = f) && vc && (vc[a] = f) || Pe;
}, Di = function() {
  return 0;
}, oS = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, dc = {
  suppressEvents: !0,
  kill: !1
}, hS = {
  suppressEvents: !0
}, jo = {}, Yu = [], Ao = {}, cv, Fe = {}, yo = {}, Bm = 30, _c = [], Lo = "", Zo = function(a) {
  var f = a[0], r, c;
  if (Bl(f) || Jt(f) || (a = [a]), !(r = (f._gsap || {}).harness)) {
    for (c = _c.length; c-- && !_c[c].targetTest(f); )
      ;
    r = _c[c];
  }
  for (c = a.length; c--; )
    a[c] && (a[c]._gsap || (a[c]._gsap = new Cv(a[c], r))) || a.splice(c, 1);
  return a;
}, mn = function(a) {
  return a._gsap || Zo(hl(a))[0]._gsap;
}, rv = function(a, f, r) {
  return (r = a[f]) && Jt(r) ? a[f]() : Go(r) && a.getAttribute && a.getAttribute(f) || r;
}, Ue = function(a, f) {
  return (a = a.split(",")).forEach(f) || a;
}, kt = function(a) {
  return Math.round(a * 1e5) / 1e5 || 0;
}, Qt = function(a) {
  return Math.round(a * 1e7) / 1e7 || 0;
}, ma = function(a, f) {
  var r = f.charAt(0), c = parseFloat(f.substr(2));
  return a = parseFloat(a), r === "+" ? a + c : r === "-" ? a - c : r === "*" ? a * c : a / c;
}, dS = function(a, f) {
  for (var r = f.length, c = 0; a.indexOf(f[c]) < 0 && ++c < r; )
    ;
  return c < r;
}, yc = function() {
  var a = Yu.length, f = Yu.slice(0), r, c;
  for (Ao = {}, Yu.length = 0, r = 0; r < a; r++)
    c = f[r], c && c._lazy && (c.render(c._lazy[0], c._lazy[1], !0)._lazy = 0);
}, wo = function(a) {
  return !!(a._initted || a._startAt || a.add);
}, sv = function(a, f, r, c) {
  Yu.length && !ye && yc(), a.render(f, r, !!(ye && f < 0 && wo(a))), Yu.length && !ye && yc();
}, ov = function(a) {
  var f = parseFloat(a);
  return (f || f === 0) && (a + "").match(rS).length < 2 ? f : ce(a) ? a.trim() : a;
}, hv = function(a) {
  return a;
}, tl = function(a, f) {
  for (var r in f)
    r in a || (a[r] = f[r]);
  return a;
}, _S = function(a) {
  return function(f, r) {
    for (var c in r)
      c in f || c === "duration" && a || c === "ease" || (f[c] = r[c]);
  };
}, ga = function(a, f) {
  for (var r in f)
    a[r] = f[r];
  return a;
}, qm = function m(a, f) {
  for (var r in f)
    r !== "__proto__" && r !== "constructor" && r !== "prototype" && (a[r] = Bl(f[r]) ? m(a[r] || (a[r] = {}), f[r]) : f[r]);
  return a;
}, gc = function(a, f) {
  var r = {}, c;
  for (c in a)
    c in f || (r[c] = a[c]);
  return r;
}, bi = function(a) {
  var f = a.parent || jt, r = a.keyframes ? _S(Te(a.keyframes)) : tl;
  if (xe(a.inherit))
    for (; f; )
      r(a, f.vars.defaults), f = f.parent || f._dp;
  return a;
}, mS = function(a, f) {
  for (var r = a.length, c = r === f.length; c && r-- && a[r] === f[r]; )
    ;
  return r < 0;
}, dv = function(a, f, r, c, o) {
  var h = a[c], d;
  if (o)
    for (d = f[o]; h && h[o] > d; )
      h = h._prev;
  return h ? (f._next = h._next, h._next = f) : (f._next = a[r], a[r] = f), f._next ? f._next._prev = f : a[c] = f, f._prev = h, f.parent = f._dp = a, f;
}, zc = function(a, f, r, c) {
  r === void 0 && (r = "_first"), c === void 0 && (c = "_last");
  var o = f._prev, h = f._next;
  o ? o._next = h : a[r] === f && (a[r] = h), h ? h._prev = o : a[c] === f && (a[c] = o), f._next = f._prev = f.parent = null;
}, qu = function(a, f) {
  a.parent && (!f || a.parent.autoRemoveChildren) && a.parent.remove && a.parent.remove(a), a._act = 0;
}, vn = function(a, f) {
  if (a && (!f || f._end > a._dur || f._start < 0))
    for (var r = a; r; )
      r._dirty = 1, r = r.parent;
  return a;
}, vS = function(a) {
  for (var f = a.parent; f && f.parent; )
    f._dirty = 1, f.totalDuration(), f = f.parent;
  return a;
}, Do = function(a, f, r, c) {
  return a._startAt && (ye ? a._startAt.revert(dc) : a.vars.immediateRender && !a.vars.autoRevert || a._startAt.render(f, !0, c));
}, yS = function m(a) {
  return !a || a._ts && m(a.parent);
}, Gm = function(a) {
  return a._repeat ? Sa(a._tTime, a = a.duration() + a._rDelay) * a : 0;
}, Sa = function(a, f) {
  var r = Math.floor(a = Qt(a / f));
  return a && r === a ? r - 1 : r;
}, Sc = function(a, f) {
  return (a - f._start) * f._ts + (f._ts >= 0 ? 0 : f._dirty ? f.totalDuration() : f._tDur);
}, Ac = function(a) {
  return a._end = Qt(a._start + (a._tDur / Math.abs(a._ts || a._rts || xt) || 0));
}, Dc = function(a, f) {
  var r = a._dp;
  return r && r.smoothChildTiming && a._ts && (a._start = Qt(r._time - (a._ts > 0 ? f / a._ts : ((a._dirty ? a.totalDuration() : a._tDur) - f) / -a._ts)), Ac(a), r._dirty || vn(r, a)), a;
}, _v = function(a, f) {
  var r;
  if ((f._time || !f._dur && f._initted || f._start < a._time && (f._dur || !f.add)) && (r = Sc(a.rawTime(), f), (!f._dur || Hi(0, f.totalDuration(), r) - f._tTime > xt) && f.render(r, !0)), vn(a, f)._dp && a._initted && a._time >= a._dur && a._ts) {
    if (a._dur < a.duration())
      for (r = a; r._dp; )
        r.rawTime() >= 0 && r.totalTime(r._tTime), r = r._dp;
    a._zTime = -xt;
  }
}, Hl = function(a, f, r, c) {
  return f.parent && qu(f), f._start = Qt((eu(r) ? r : !r && Tc(f) && (!a._last || a._last._start >= a._time) ? a._last ? a._last._start : a._time : r || a !== jt ? sl(a, r, f) : a._time) + f._delay), f._end = Qt(f._start + (f.totalDuration() / Math.abs(f.timeScale()) || 0)), dv(a, f, "_first", "_last", a._sort ? "_start" : 0), Tc(f) || (a._recent = f), c || _v(a, f), a._ts < 0 && Dc(a, a._tTime), a;
}, mv = function(a, f) {
  return (Pe.ScrollTrigger || Qo("scrollTrigger", f)) && Pe.ScrollTrigger.create(f, a);
}, vv = function(a, f, r, c, o) {
  if (Jo(a, f, o), !a._initted)
    return 1;
  if (!r && a._pt && !ye && (a._dur && a.vars.lazy !== !1 || !a._dur && a.vars.lazy) && cv !== We.frame)
    return Yu.push(a), a._lazy = [o, c], 1;
}, gS = function m(a) {
  var f = a.parent;
  return f && f._ts && f._initted && !f._lock && (f.rawTime() < 0 || m(f));
}, Tc = function(a) {
  var f = a.data;
  return f === "isFromStart" || f === "isStart";
}, SS = function(a, f, r, c) {
  var o = a.ratio, h = f < 0 || !f && (!a._start && gS(a) && !(!a._initted && Tc(a)) || (a._ts < 0 || a._dp._ts < 0) && !Tc(a)) ? 0 : 1, d = a._rDelay, v = 0, g, y, S;
  if (d && a._repeat && (v = Hi(0, a._tDur, f), y = Sa(v, d), a._yoyo && y & 1 && (h = 1 - h), y !== Sa(a._tTime, d) && (o = 1 - h, a.vars.repeatRefresh && a._initted && a.invalidate())), h !== o || ye || c || a._zTime === xt || !f && a._zTime) {
    if (!a._initted && vv(a, f, c, r, v))
      return;
    for (S = a._zTime, a._zTime = f || (r ? xt : 0), r || (r = f && !S), a.ratio = h, a._from && (h = 1 - h), a._time = 0, a._tTime = v, g = a._pt; g; )
      g.r(h, g.d), g = g._next;
    f < 0 && Do(a, f, r, !0), a._onUpdate && !r && ke(a, "onUpdate"), v && a._repeat && !r && a.parent && ke(a, "onRepeat"), (f >= a._tDur || f < 0) && a.ratio === h && (h && qu(a, 1), !r && !ye && (ke(a, h ? "onComplete" : "onReverseComplete", !0), a._prom && a._prom()));
  } else a._zTime || (a._zTime = f);
}, TS = function(a, f, r) {
  var c;
  if (r > f)
    for (c = a._first; c && c._start <= r; ) {
      if (c.data === "isPause" && c._start > f)
        return c;
      c = c._next;
    }
  else
    for (c = a._last; c && c._start >= r; ) {
      if (c.data === "isPause" && c._start < f)
        return c;
      c = c._prev;
    }
}, Ta = function(a, f, r, c) {
  var o = a._repeat, h = Qt(f) || 0, d = a._tTime / a._tDur;
  return d && !c && (a._time *= h / a._dur), a._dur = h, a._tDur = o ? o < 0 ? 1e10 : Qt(h * (o + 1) + a._rDelay * o) : h, d > 0 && !c && Dc(a, a._tTime = a._tDur * d), a.parent && Ac(a), r || vn(a.parent, a), a;
}, Xm = function(a) {
  return a instanceof Re ? vn(a) : Ta(a, a._dur);
}, pS = {
  _start: 0,
  endTime: Di,
  totalDuration: Di
}, sl = function m(a, f, r) {
  var c = a.labels, o = a._recent || pS, h = a.duration() >= ol ? o.endTime(!1) : a._dur, d, v, g;
  return ce(f) && (isNaN(f) || f in c) ? (v = f.charAt(0), g = f.substr(-1) === "%", d = f.indexOf("="), v === "<" || v === ">" ? (d >= 0 && (f = f.replace(/=/, "")), (v === "<" ? o._start : o.endTime(o._repeat >= 0)) + (parseFloat(f.substr(1)) || 0) * (g ? (d < 0 ? o : r).totalDuration() / 100 : 1)) : d < 0 ? (f in c || (c[f] = h), c[f]) : (v = parseFloat(f.charAt(d - 1) + f.substr(d + 1)), g && r && (v = v / 100 * (Te(r) ? r[0] : r).totalDuration()), d > 1 ? m(a, f.substr(0, d - 1), r) + v : h + v)) : f == null ? h : +f;
}, Ei = function(a, f, r) {
  var c = eu(f[1]), o = (c ? 2 : 1) + (a < 2 ? 0 : 1), h = f[o], d, v;
  if (c && (h.duration = f[1]), h.parent = r, a) {
    for (d = h, v = r; v && !("immediateRender" in d); )
      d = v.vars.defaults || {}, v = xe(v.vars.inherit) && v.parent;
    h.immediateRender = xe(d.immediateRender), a < 2 ? h.runBackwards = 1 : h.startAt = f[o - 1];
  }
  return new ee(f[0], h, f[o + 1]);
}, Vu = function(a, f) {
  return a || a === 0 ? f(a) : f;
}, Hi = function(a, f, r) {
  return r < a ? a : r > f ? f : r;
}, Se = function(a, f) {
  return !ce(a) || !(f = sS.exec(a)) ? "" : f[1];
}, bS = function(a, f, r) {
  return Vu(r, function(c) {
    return Hi(a, f, c);
  });
}, Mo = [].slice, yv = function(a, f) {
  return a && Bl(a) && "length" in a && (!f && !a.length || a.length - 1 in a && Bl(a[0])) && !a.nodeType && a !== Ul;
}, ES = function(a, f, r) {
  return r === void 0 && (r = []), a.forEach(function(c) {
    var o;
    return ce(c) && !f || yv(c, 1) ? (o = r).push.apply(o, hl(c)) : r.push(c);
  }) || r;
}, hl = function(a, f, r) {
  return Xt && !f && Xt.selector ? Xt.selector(a) : ce(a) && !r && (zo || !pa()) ? Mo.call((f || Vo).querySelectorAll(a), 0) : Te(a) ? ES(a, r) : yv(a) ? Mo.call(a, 0) : a ? [a] : [];
}, No = function(a) {
  return a = hl(a)[0] || Ai("Invalid scope") || {}, function(f) {
    var r = a.current || a.nativeElement || a;
    return hl(f, r.querySelectorAll ? r : r === a ? Ai("Invalid scope") || Vo.createElement("div") : a);
  };
}, gv = function(a) {
  return a.sort(function() {
    return 0.5 - Math.random();
  });
}, Sv = function(a) {
  if (Jt(a))
    return a;
  var f = Bl(a) ? a : {
    each: a
  }, r = yn(f.ease), c = f.from || 0, o = parseFloat(f.base) || 0, h = {}, d = c > 0 && c < 1, v = isNaN(c) || d, g = f.axis, y = c, S = c;
  return ce(c) ? y = S = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[c] || 0 : !d && v && (y = c[0], S = c[1]), function(b, M, x) {
    var p = (x || f).length, U = h[p], B, q, j, Z, X, J, w, V, G;
    if (!U) {
      if (G = f.grid === "auto" ? 0 : (f.grid || [1, ol])[1], !G) {
        for (w = -ol; w < (w = x[G++].getBoundingClientRect().left) && G < p; )
          ;
        G < p && G--;
      }
      for (U = h[p] = [], B = v ? Math.min(G, p) * y - 0.5 : c % G, q = G === ol ? 0 : v ? p * S / G - 0.5 : c / G | 0, w = 0, V = ol, J = 0; J < p; J++)
        j = J % G - B, Z = q - (J / G | 0), U[J] = X = g ? Math.abs(g === "y" ? Z : j) : ev(j * j + Z * Z), X > w && (w = X), X < V && (V = X);
      c === "random" && gv(U), U.max = w - V, U.min = V, U.v = p = (parseFloat(f.amount) || parseFloat(f.each) * (G > p ? p - 1 : g ? g === "y" ? p / G : G : Math.max(G, p / G)) || 0) * (c === "edges" ? -1 : 1), U.b = p < 0 ? o - p : o, U.u = Se(f.amount || f.each) || 0, r = r && p < 0 ? BS(r) : r;
    }
    return p = (U[b] - U.min) / U.max || 0, Qt(U.b + (r ? r(p) : p) * U.v) + U.u;
  };
}, Co = function(a) {
  var f = Math.pow(10, ((a + "").split(".")[1] || "").length);
  return function(r) {
    var c = Qt(Math.round(parseFloat(r) / a) * a * f);
    return (c - c % 1) / f + (eu(r) ? 0 : Se(r));
  };
}, Tv = function(a, f) {
  var r = Te(a), c, o;
  return !r && Bl(a) && (c = r = a.radius || ol, a.values ? (a = hl(a.values), (o = !eu(a[0])) && (c *= c)) : a = Co(a.increment)), Vu(f, r ? Jt(a) ? function(h) {
    return o = a(h), Math.abs(o - h) <= c ? o : h;
  } : function(h) {
    for (var d = parseFloat(o ? h.x : h), v = parseFloat(o ? h.y : 0), g = ol, y = 0, S = a.length, b, M; S--; )
      o ? (b = a[S].x - d, M = a[S].y - v, b = b * b + M * M) : b = Math.abs(a[S] - d), b < g && (g = b, y = S);
    return y = !c || g <= c ? a[y] : h, o || y === h || eu(h) ? y : y + Se(h);
  } : Co(a));
}, pv = function(a, f, r, c) {
  return Vu(Te(a) ? !f : r === !0 ? !!(r = 0) : !c, function() {
    return Te(a) ? a[~~(Math.random() * a.length)] : (r = r || 1e-5) && (c = r < 1 ? Math.pow(10, (r + "").length - 2) : 1) && Math.floor(Math.round((a - r / 2 + Math.random() * (f - a + r * 0.99)) / r) * r * c) / c;
  });
}, OS = function() {
  for (var a = arguments.length, f = new Array(a), r = 0; r < a; r++)
    f[r] = arguments[r];
  return function(c) {
    return f.reduce(function(o, h) {
      return h(o);
    }, c);
  };
}, zS = function(a, f) {
  return function(r) {
    return a(parseFloat(r)) + (f || Se(r));
  };
}, AS = function(a, f, r) {
  return Ev(a, f, 0, 1, r);
}, bv = function(a, f, r) {
  return Vu(r, function(c) {
    return a[~~f(c)];
  });
}, DS = function m(a, f, r) {
  var c = f - a;
  return Te(a) ? bv(a, m(0, a.length), f) : Vu(r, function(o) {
    return (c + (o - a) % c) % c + a;
  });
}, MS = function m(a, f, r) {
  var c = f - a, o = c * 2;
  return Te(a) ? bv(a, m(0, a.length - 1), f) : Vu(r, function(h) {
    return h = (o + (h - a) % o) % o || 0, a + (h > c ? o - h : h);
  });
}, Mi = function(a) {
  return a.replace(fS, function(f) {
    var r = f.indexOf("[") + 1, c = f.substring(r || 7, r ? f.indexOf("]") : f.length - 1).split(cS);
    return pv(r ? c : +c[0], r ? 0 : +c[1], +c[2] || 1e-5);
  });
}, Ev = function(a, f, r, c, o) {
  var h = f - a, d = c - r;
  return Vu(o, function(v) {
    return r + ((v - a) / h * d || 0);
  });
}, NS = function m(a, f, r, c) {
  var o = isNaN(a + f) ? 0 : function(M) {
    return (1 - M) * a + M * f;
  };
  if (!o) {
    var h = ce(a), d = {}, v, g, y, S, b;
    if (r === !0 && (c = 1) && (r = null), h)
      a = {
        p: a
      }, f = {
        p: f
      };
    else if (Te(a) && !Te(f)) {
      for (y = [], S = a.length, b = S - 2, g = 1; g < S; g++)
        y.push(m(a[g - 1], a[g]));
      S--, o = function(x) {
        x *= S;
        var p = Math.min(b, ~~x);
        return y[p](x - p);
      }, r = f;
    } else c || (a = ga(Te(a) ? [] : {}, a));
    if (!y) {
      for (v in f)
        Ko.call(d, a, v, "get", f[v]);
      o = function(x) {
        return ko(x, d) || (h ? a.p : a);
      };
    }
  }
  return Vu(r, o);
}, Vm = function(a, f, r) {
  var c = a.labels, o = ol, h, d, v;
  for (h in c)
    d = c[h] - f, d < 0 == !!r && d && o > (d = Math.abs(d)) && (v = h, o = d);
  return v;
}, ke = function(a, f, r) {
  var c = a.vars, o = c[f], h = Xt, d = a._ctx, v, g, y;
  if (o)
    return v = c[f + "Params"], g = c.callbackScope || a, r && Yu.length && yc(), d && (Xt = d), y = v ? o.apply(g, v) : o.call(g), Xt = h, y;
}, Ti = function(a) {
  return qu(a), a.scrollTrigger && a.scrollTrigger.kill(!!ye), a.progress() < 1 && ke(a, "onInterrupt"), a;
}, _a, Ov = [], zv = function(a) {
  if (a)
    if (a = !a.name && a.default || a, Xo() || a.headless) {
      var f = a.name, r = Jt(a), c = f && !r && a.init ? function() {
        this._props = [];
      } : a, o = {
        init: Di,
        render: ko,
        add: Ko,
        kill: KS,
        modifier: wS,
        rawVars: 0
      }, h = {
        targetTest: 0,
        get: 0,
        getSetter: Wo,
        aliases: {},
        register: 0
      };
      if (pa(), a !== c) {
        if (Fe[f])
          return;
        tl(c, tl(gc(a, o), h)), ga(c.prototype, ga(o, gc(a, h))), Fe[c.prop = f] = c, a.targetTest && (_c.push(c), jo[f] = 1), f = (f === "css" ? "CSS" : f.charAt(0).toUpperCase() + f.substr(1)) + "Plugin";
      }
      fv(f, c), a.register && a.register(Be, c, He);
    } else
      Ov.push(a);
}, Ht = 255, pi = {
  aqua: [0, Ht, Ht],
  lime: [0, Ht, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, Ht],
  navy: [0, 0, 128],
  white: [Ht, Ht, Ht],
  olive: [128, 128, 0],
  yellow: [Ht, Ht, 0],
  orange: [Ht, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [Ht, 0, 0],
  pink: [Ht, 192, 203],
  cyan: [0, Ht, Ht],
  transparent: [Ht, Ht, Ht, 0]
}, go = function(a, f, r) {
  return a += a < 0 ? 1 : a > 1 ? -1 : 0, (a * 6 < 1 ? f + (r - f) * a * 6 : a < 0.5 ? r : a * 3 < 2 ? f + (r - f) * (2 / 3 - a) * 6 : f) * Ht + 0.5 | 0;
}, Av = function(a, f, r) {
  var c = a ? eu(a) ? [a >> 16, a >> 8 & Ht, a & Ht] : 0 : pi.black, o, h, d, v, g, y, S, b, M, x;
  if (!c) {
    if (a.substr(-1) === "," && (a = a.substr(0, a.length - 1)), pi[a])
      c = pi[a];
    else if (a.charAt(0) === "#") {
      if (a.length < 6 && (o = a.charAt(1), h = a.charAt(2), d = a.charAt(3), a = "#" + o + o + h + h + d + d + (a.length === 5 ? a.charAt(4) + a.charAt(4) : "")), a.length === 9)
        return c = parseInt(a.substr(1, 6), 16), [c >> 16, c >> 8 & Ht, c & Ht, parseInt(a.substr(7), 16) / 255];
      a = parseInt(a.substr(1), 16), c = [a >> 16, a >> 8 & Ht, a & Ht];
    } else if (a.substr(0, 3) === "hsl") {
      if (c = x = a.match(Ym), !f)
        v = +c[0] % 360 / 360, g = +c[1] / 100, y = +c[2] / 100, h = y <= 0.5 ? y * (g + 1) : y + g - y * g, o = y * 2 - h, c.length > 3 && (c[3] *= 1), c[0] = go(v + 1 / 3, o, h), c[1] = go(v, o, h), c[2] = go(v - 1 / 3, o, h);
      else if (~a.indexOf("="))
        return c = a.match(uv), r && c.length < 4 && (c[3] = 1), c;
    } else
      c = a.match(Ym) || pi.transparent;
    c = c.map(Number);
  }
  return f && !x && (o = c[0] / Ht, h = c[1] / Ht, d = c[2] / Ht, S = Math.max(o, h, d), b = Math.min(o, h, d), y = (S + b) / 2, S === b ? v = g = 0 : (M = S - b, g = y > 0.5 ? M / (2 - S - b) : M / (S + b), v = S === o ? (h - d) / M + (h < d ? 6 : 0) : S === h ? (d - o) / M + 2 : (o - h) / M + 4, v *= 60), c[0] = ~~(v + 0.5), c[1] = ~~(g * 100 + 0.5), c[2] = ~~(y * 100 + 0.5)), r && c.length < 4 && (c[3] = 1), c;
}, Dv = function(a) {
  var f = [], r = [], c = -1;
  return a.split(Bu).forEach(function(o) {
    var h = o.match(da) || [];
    f.push.apply(f, h), r.push(c += h.length + 1);
  }), f.c = r, f;
}, Qm = function(a, f, r) {
  var c = "", o = (a + c).match(Bu), h = f ? "hsla(" : "rgba(", d = 0, v, g, y, S;
  if (!o)
    return a;
  if (o = o.map(function(b) {
    return (b = Av(b, f, 1)) && h + (f ? b[0] + "," + b[1] + "%," + b[2] + "%," + b[3] : b.join(",")) + ")";
  }), r && (y = Dv(a), v = r.c, v.join(c) !== y.c.join(c)))
    for (g = a.replace(Bu, "1").split(da), S = g.length - 1; d < S; d++)
      c += g[d] + (~v.indexOf(d) ? o.shift() || h + "0,0,0,0)" : (y.length ? y : o.length ? o : r).shift());
  if (!g)
    for (g = a.split(Bu), S = g.length - 1; d < S; d++)
      c += g[d] + o[d];
  return c + g[S];
}, Bu = (function() {
  var m = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", a;
  for (a in pi)
    m += "|" + a + "\\b";
  return new RegExp(m + ")", "gi");
})(), CS = /hsl[a]?\(/, Mv = function(a) {
  var f = a.join(" "), r;
  if (Bu.lastIndex = 0, Bu.test(f))
    return r = CS.test(f), a[1] = Qm(a[1], r), a[0] = Qm(a[0], r, Dv(a[1])), !0;
}, Ni, We = (function() {
  var m = Date.now, a = 500, f = 33, r = m(), c = r, o = 1e3 / 240, h = o, d = [], v, g, y, S, b, M, x = function p(U) {
    var B = m() - c, q = U === !0, j, Z, X, J;
    if ((B > a || B < 0) && (r += B - f), c += B, X = c - r, j = X - h, (j > 0 || q) && (J = ++S.frame, b = X - S.time * 1e3, S.time = X = X / 1e3, h += j + (j >= o ? 0 : o - j), Z = 1), q || (v = g(p)), Z)
      for (M = 0; M < d.length; M++)
        d[M](X, b, J, U);
  };
  return S = {
    time: 0,
    frame: 0,
    tick: function() {
      x(!0);
    },
    deltaRatio: function(U) {
      return b / (1e3 / (U || 60));
    },
    wake: function() {
      av && (!zo && Xo() && (Ul = zo = window, Vo = Ul.document || {}, Pe.gsap = Be, (Ul.gsapVersions || (Ul.gsapVersions = [])).push(Be.version), iv(vc || Ul.GreenSockGlobals || !Ul.gsap && Ul || {}), Ov.forEach(zv)), y = typeof requestAnimationFrame < "u" && requestAnimationFrame, v && S.sleep(), g = y || function(U) {
        return setTimeout(U, h - S.time * 1e3 + 1 | 0);
      }, Ni = 1, x(2));
    },
    sleep: function() {
      (y ? cancelAnimationFrame : clearTimeout)(v), Ni = 0, g = Di;
    },
    lagSmoothing: function(U, B) {
      a = U || 1 / 0, f = Math.min(B || 33, a);
    },
    fps: function(U) {
      o = 1e3 / (U || 240), h = S.time * 1e3 + o;
    },
    add: function(U, B, q) {
      var j = B ? function(Z, X, J, w) {
        U(Z, X, J, w), S.remove(j);
      } : U;
      return S.remove(U), d[q ? "unshift" : "push"](j), pa(), j;
    },
    remove: function(U, B) {
      ~(B = d.indexOf(U)) && d.splice(B, 1) && M >= B && M--;
    },
    _listeners: d
  }, S;
})(), pa = function() {
  return !Ni && We.wake();
}, vt = {}, RS = /^[\d.\-M][\d.\-,\s]/, xS = /["']/g, US = function(a) {
  for (var f = {}, r = a.substr(1, a.length - 3).split(":"), c = r[0], o = 1, h = r.length, d, v, g; o < h; o++)
    v = r[o], d = o !== h - 1 ? v.lastIndexOf(",") : v.length, g = v.substr(0, d), f[c] = isNaN(g) ? g.replace(xS, "").trim() : +g, c = v.substr(d + 1).trim();
  return f;
}, HS = function(a) {
  var f = a.indexOf("(") + 1, r = a.indexOf(")"), c = a.indexOf("(", f);
  return a.substring(f, ~c && c < r ? a.indexOf(")", r + 1) : r);
}, YS = function(a) {
  var f = (a + "").split("("), r = vt[f[0]];
  return r && f.length > 1 && r.config ? r.config.apply(null, ~a.indexOf("{") ? [US(f[1])] : HS(a).split(",").map(ov)) : vt._CE && RS.test(a) ? vt._CE("", a) : r;
}, BS = function(a) {
  return function(f) {
    return 1 - a(1 - f);
  };
}, yn = function(a, f) {
  return a && (Jt(a) ? a : vt[a] || YS(a)) || f;
}, Sn = function(a, f, r, c) {
  r === void 0 && (r = function(v) {
    return 1 - f(1 - v);
  }), c === void 0 && (c = function(v) {
    return v < 0.5 ? f(v * 2) / 2 : 1 - f((1 - v) * 2) / 2;
  });
  var o = {
    easeIn: f,
    easeOut: r,
    easeInOut: c
  }, h;
  return Ue(a, function(d) {
    vt[d] = Pe[d] = o, vt[h = d.toLowerCase()] = r;
    for (var v in o)
      vt[h + (v === "easeIn" ? ".in" : v === "easeOut" ? ".out" : ".inOut")] = vt[d + "." + v] = o[v];
  }), o;
}, Nv = function(a) {
  return function(f) {
    return f < 0.5 ? (1 - a(1 - f * 2)) / 2 : 0.5 + a((f - 0.5) * 2) / 2;
  };
}, So = function m(a, f, r) {
  var c = f >= 1 ? f : 1, o = (r || (a ? 0.3 : 0.45)) / (f < 1 ? f : 1), h = o / Oo * (Math.asin(1 / c) || 0), d = function(y) {
    return y === 1 ? 1 : c * Math.pow(2, -10 * y) * iS((y - h) * o) + 1;
  }, v = a === "out" ? d : a === "in" ? function(g) {
    return 1 - d(1 - g);
  } : Nv(d);
  return o = Oo / o, v.config = function(g, y) {
    return m(a, g, y);
  }, v;
}, To = function m(a, f) {
  f === void 0 && (f = 1.70158);
  var r = function(h) {
    return h ? --h * h * ((f + 1) * h + f) + 1 : 0;
  }, c = a === "out" ? r : a === "in" ? function(o) {
    return 1 - r(1 - o);
  } : Nv(r);
  return c.config = function(o) {
    return m(a, o);
  }, c;
};
Ue("Linear,Quad,Cubic,Quart,Quint,Strong", function(m, a) {
  var f = a < 5 ? a + 1 : a;
  Sn(m + ",Power" + (f - 1), a ? function(r) {
    return Math.pow(r, f);
  } : function(r) {
    return r;
  }, function(r) {
    return 1 - Math.pow(1 - r, f);
  }, function(r) {
    return r < 0.5 ? Math.pow(r * 2, f) / 2 : 1 - Math.pow((1 - r) * 2, f) / 2;
  });
});
vt.Linear.easeNone = vt.none = vt.Linear.easeIn;
Sn("Elastic", So("in"), So("out"), So());
(function(m, a) {
  var f = 1 / a, r = 2 * f, c = 2.5 * f, o = function(d) {
    return d < f ? m * d * d : d < r ? m * Math.pow(d - 1.5 / a, 2) + 0.75 : d < c ? m * (d -= 2.25 / a) * d + 0.9375 : m * Math.pow(d - 2.625 / a, 2) + 0.984375;
  };
  Sn("Bounce", function(h) {
    return 1 - o(1 - h);
  }, o);
})(7.5625, 2.75);
Sn("Expo", function(m) {
  return Math.pow(2, 10 * (m - 1)) * m + m * m * m * m * m * m * (1 - m);
});
Sn("Circ", function(m) {
  return -(ev(1 - m * m) - 1);
});
Sn("Sine", function(m) {
  return m === 1 ? 1 : -aS(m * uS) + 1;
});
Sn("Back", To("in"), To("out"), To());
vt.SteppedEase = vt.steps = Pe.SteppedEase = {
  config: function(a, f) {
    a === void 0 && (a = 1);
    var r = 1 / a, c = a + (f ? 0 : 1), o = f ? 1 : 0, h = 1 - xt;
    return function(d) {
      return ((c * Hi(0, h, d) | 0) + o) * r;
    };
  }
};
zi.ease = vt["quad.out"];
Ue("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(m) {
  return Lo += m + "," + m + "Params,";
});
var Cv = function(a, f) {
  this.id = nS++, a._gsap = this, this.target = a, this.harness = f, this.get = f ? f.get : rv, this.set = f ? f.getSetter : Wo;
}, Ci = /* @__PURE__ */ (function() {
  function m(f) {
    this.vars = f, this._delay = +f.delay || 0, (this._repeat = f.repeat === 1 / 0 ? -2 : f.repeat || 0) && (this._rDelay = f.repeatDelay || 0, this._yoyo = !!f.yoyo || !!f.yoyoEase), this._ts = 1, Ta(this, +f.duration, 1, 1), this.data = f.data, Xt && (this._ctx = Xt, Xt.data.push(this)), Ni || We.wake();
  }
  var a = m.prototype;
  return a.delay = function(r) {
    return r || r === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + r - this._delay), this._delay = r, this) : this._delay;
  }, a.duration = function(r) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? r + (r + this._rDelay) * this._repeat : r) : this.totalDuration() && this._dur;
  }, a.totalDuration = function(r) {
    return arguments.length ? (this._dirty = 0, Ta(this, this._repeat < 0 ? r : (r - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, a.totalTime = function(r, c) {
    if (pa(), !arguments.length)
      return this._tTime;
    var o = this._dp;
    if (o && o.smoothChildTiming && this._ts) {
      for (Dc(this, r), !o._dp || o.parent || _v(o, this); o && o.parent; )
        o.parent._time !== o._start + (o._ts >= 0 ? o._tTime / o._ts : (o.totalDuration() - o._tTime) / -o._ts) && o.totalTime(o._tTime, !0), o = o.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && r < this._tDur || this._ts < 0 && r > 0 || !this._tDur && !r) && Hl(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== r || !this._dur && !c || this._initted && Math.abs(this._zTime) === xt || !this._initted && this._dur && r || !r && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = r), sv(this, r, c)), this;
  }, a.time = function(r, c) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), r + Gm(this)) % (this._dur + this._rDelay) || (r ? this._dur : 0), c) : this._time;
  }, a.totalProgress = function(r, c) {
    return arguments.length ? this.totalTime(this.totalDuration() * r, c) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, a.progress = function(r, c) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - r : r) + Gm(this), c) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, a.iteration = function(r, c) {
    var o = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (r - 1) * o, c) : this._repeat ? Sa(this._tTime, o) + 1 : 1;
  }, a.timeScale = function(r, c) {
    if (!arguments.length)
      return this._rts === -xt ? 0 : this._rts;
    if (this._rts === r)
      return this;
    var o = this.parent && this._ts ? Sc(this.parent._time, this) : this._tTime, h = this._rts < 0;
    this._rts = +r || 0, this._ts = this._ps || r === -xt ? 0 : this._rts;
    var d = this.totalDuration();
    return (h !== this._rts < 0 || o > 0 && o < d) && this.totalTime(Hi(-Math.abs(this._delay), d, o), c !== !1), Ac(this), vS(this);
  }, a.paused = function(r) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== r)
      if (this._ps = r, r)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        pa(), this._ts = this._rts;
        var c = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, o = this.progress() === 1 && Math.abs(this._zTime) !== xt, h;
        if (o)
          for (this._tTime -= xt, h = this._first; h; ) {
            if (!h._dur && h._zTime < 0 && h._ts && h._start <= c + xt) {
              o = !1;
              break;
            }
            h = h._next;
          }
        this.totalTime(c, o);
      }
    return this;
  }, a.startTime = function(r) {
    if (arguments.length) {
      this._start = Qt(r);
      var c = this.parent || this._dp;
      return c && (c._sort || !this.parent) && Hl(c, this, this._start - this._delay), this;
    }
    return this._start;
  }, a.endTime = function(r) {
    return this._start + (xe(r) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, a.rawTime = function(r) {
    var c = this.parent || this._dp;
    return c ? r && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Sc(c.rawTime(r), this) : this._tTime : this._tTime;
  }, a.revert = function(r) {
    r === void 0 && (r = hS);
    var c = ye;
    return ye = r, wo(this) && (this.timeline && this.timeline.revert(r), this.totalTime(-0.01, r.suppressEvents)), this.data !== "nested" && r.kill !== !1 && this.kill(), ye = c, this;
  }, a.globalTime = function(r) {
    for (var c = this, o = arguments.length ? r : c.rawTime(); c; )
      o = c._start + o / (Math.abs(c._ts) || 1), c = c._dp;
    return !this.parent && this._sat ? this._sat.globalTime(r) : o;
  }, a.repeat = function(r) {
    return arguments.length ? (this._repeat = r === 1 / 0 ? -2 : r, Xm(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, a.repeatDelay = function(r) {
    if (arguments.length) {
      var c = this._time;
      return this._rDelay = r, Xm(this), c ? this.time(c) : this;
    }
    return this._rDelay;
  }, a.yoyo = function(r) {
    return arguments.length ? (this._yoyo = r, this) : this._yoyo;
  }, a.seek = function(r, c) {
    return this.totalTime(sl(this, r), xe(c));
  }, a.restart = function(r, c) {
    return this.play().totalTime(r ? -this._delay : 0, xe(c)), this._dur || (this._zTime = -xt), this;
  }, a.play = function(r, c) {
    return r != null && this.seek(r, c), this.reversed(!1).paused(!1);
  }, a.reverse = function(r, c) {
    return r != null && this.seek(r || this.totalDuration(), c), this.reversed(!0).paused(!1);
  }, a.pause = function(r, c) {
    return r != null && this.seek(r, c), this.paused(!0);
  }, a.resume = function() {
    return this.paused(!1);
  }, a.reversed = function(r) {
    return arguments.length ? (!!r !== this.reversed() && this.timeScale(-this._rts || (r ? -xt : 0)), this) : this._rts < 0;
  }, a.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -xt, this;
  }, a.isActive = function() {
    var r = this.parent || this._dp, c = this._start, o;
    return !!(!r || this._ts && this._initted && r.isActive() && (o = r.rawTime(!0)) >= c && o < this.endTime(!0) - xt);
  }, a.eventCallback = function(r, c, o) {
    var h = this.vars;
    return arguments.length > 1 ? (c ? (h[r] = c, o && (h[r + "Params"] = o), r === "onUpdate" && (this._onUpdate = c)) : delete h[r], this) : h[r];
  }, a.then = function(r) {
    var c = this, o = c._prom;
    return new Promise(function(h) {
      var d = Jt(r) ? r : hv, v = function() {
        var y = c.then;
        c.then = null, o && o(), Jt(d) && (d = d(c)) && (d.then || d === c) && (c.then = y), h(d), c.then = y;
      };
      c._initted && c.totalProgress() === 1 && c._ts >= 0 || !c._tTime && c._ts < 0 ? v() : c._prom = v;
    });
  }, a.kill = function() {
    Ti(this);
  }, m;
})();
tl(Ci.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: !1,
  parent: null,
  _initted: !1,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -xt,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var Re = /* @__PURE__ */ (function(m) {
  tv(a, m);
  function a(r, c) {
    var o;
    return r === void 0 && (r = {}), o = m.call(this, r) || this, o.labels = {}, o.smoothChildTiming = !!r.smoothChildTiming, o.autoRemoveChildren = !!r.autoRemoveChildren, o._sort = xe(r.sortChildren), jt && Hl(r.parent || jt, Pl(o), c), r.reversed && o.reverse(), r.paused && o.paused(!0), r.scrollTrigger && mv(Pl(o), r.scrollTrigger), o;
  }
  var f = a.prototype;
  return f.to = function(c, o, h) {
    return Ei(0, arguments, this), this;
  }, f.from = function(c, o, h) {
    return Ei(1, arguments, this), this;
  }, f.fromTo = function(c, o, h, d) {
    return Ei(2, arguments, this), this;
  }, f.set = function(c, o, h) {
    return o.duration = 0, o.parent = this, bi(o).repeatDelay || (o.repeat = 0), o.immediateRender = !!o.immediateRender, new ee(c, o, sl(this, h), 1), this;
  }, f.call = function(c, o, h) {
    return Hl(this, ee.delayedCall(0, c, o), h);
  }, f.staggerTo = function(c, o, h, d, v, g, y) {
    return h.duration = o, h.stagger = h.stagger || d, h.onComplete = g, h.onCompleteParams = y, h.parent = this, new ee(c, h, sl(this, v)), this;
  }, f.staggerFrom = function(c, o, h, d, v, g, y) {
    return h.runBackwards = 1, bi(h).immediateRender = xe(h.immediateRender), this.staggerTo(c, o, h, d, v, g, y);
  }, f.staggerFromTo = function(c, o, h, d, v, g, y, S) {
    return d.startAt = h, bi(d).immediateRender = xe(d.immediateRender), this.staggerTo(c, o, d, v, g, y, S);
  }, f.render = function(c, o, h) {
    var d = this._time, v = this._dirty ? this.totalDuration() : this._tDur, g = this._dur, y = c <= 0 ? 0 : Qt(c), S = this._zTime < 0 != c < 0 && (this._initted || !g), b, M, x, p, U, B, q, j, Z, X, J, w;
    if (this !== jt && y > v && c >= 0 && (y = v), y !== this._tTime || h || S) {
      if (d !== this._time && g && (y += this._time - d, c += this._time - d), b = y, Z = this._start, j = this._ts, B = !j, S && (g || (d = this._zTime), (c || !o) && (this._zTime = c)), this._repeat) {
        if (J = this._yoyo, U = g + this._rDelay, this._repeat < -1 && c < 0)
          return this.totalTime(U * 100 + c, o, h);
        if (b = Qt(y % U), y === v ? (p = this._repeat, b = g) : (X = Qt(y / U), p = ~~X, p && p === X && (b = g, p--), b > g && (b = g)), X = Sa(this._tTime, U), !d && this._tTime && X !== p && this._tTime - X * U - this._dur <= 0 && (X = p), J && p & 1 && (b = g - b, w = 1), p !== X && !this._lock) {
          var V = J && X & 1, G = V === (J && p & 1);
          if (p < X && (V = !V), d = V ? 0 : y % g ? g : y, this._lock = 1, this.render(d || (w ? 0 : Qt(p * U)), o, !g)._lock = 0, this._tTime = y, !o && this.parent && ke(this, "onRepeat"), this.vars.repeatRefresh && !w && (this.invalidate()._lock = 1, X = p), d && d !== this._time || B !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (g = this._dur, v = this._tDur, G && (this._lock = 2, d = V ? g : -1e-4, this.render(d, !0), this.vars.repeatRefresh && !w && this.invalidate()), this._lock = 0, !this._ts && !B)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (q = TS(this, Qt(d), Qt(b)), q && (y -= b - (b = q._start))), this._tTime = y, this._time = b, this._act = !!j, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = c, d = 0), !d && y && g && !o && !X && (ke(this, "onStart"), this._tTime !== y))
        return this;
      if (b >= d && c >= 0)
        for (M = this._first; M; ) {
          if (x = M._next, (M._act || b >= M._start) && M._ts && q !== M) {
            if (M.parent !== this)
              return this.render(c, o, h);
            if (M.render(M._ts > 0 ? (b - M._start) * M._ts : (M._dirty ? M.totalDuration() : M._tDur) + (b - M._start) * M._ts, o, h), b !== this._time || !this._ts && !B) {
              q = 0, x && (y += this._zTime = -xt);
              break;
            }
          }
          M = x;
        }
      else {
        M = this._last;
        for (var lt = c < 0 ? c : b; M; ) {
          if (x = M._prev, (M._act || lt <= M._end) && M._ts && q !== M) {
            if (M.parent !== this)
              return this.render(c, o, h);
            if (M.render(M._ts > 0 ? (lt - M._start) * M._ts : (M._dirty ? M.totalDuration() : M._tDur) + (lt - M._start) * M._ts, o, h || ye && wo(M)), b !== this._time || !this._ts && !B) {
              q = 0, x && (y += this._zTime = lt ? -xt : xt);
              break;
            }
          }
          M = x;
        }
      }
      if (q && !o && (this.pause(), q.render(b >= d ? 0 : -xt)._zTime = b >= d ? 1 : -1, this._ts))
        return this._start = Z, Ac(this), this.render(c, o, h);
      this._onUpdate && !o && ke(this, "onUpdate", !0), (y === v && this._tTime >= this.totalDuration() || !y && d) && (Z === this._start || Math.abs(j) !== Math.abs(this._ts)) && (this._lock || ((c || !g) && (y === v && this._ts > 0 || !y && this._ts < 0) && qu(this, 1), !o && !(c < 0 && !d) && (y || d || !v) && (ke(this, y === v && c >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(y < v && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, f.add = function(c, o) {
    var h = this;
    if (eu(o) || (o = sl(this, o, c)), !(c instanceof Ci)) {
      if (Te(c))
        return c.forEach(function(d) {
          return h.add(d, o);
        }), this;
      if (ce(c))
        return this.addLabel(c, o);
      if (Jt(c))
        c = ee.delayedCall(0, c);
      else
        return this;
    }
    return this !== c ? Hl(this, c, o) : this;
  }, f.getChildren = function(c, o, h, d) {
    c === void 0 && (c = !0), o === void 0 && (o = !0), h === void 0 && (h = !0), d === void 0 && (d = -ol);
    for (var v = [], g = this._first; g; )
      g._start >= d && (g instanceof ee ? o && v.push(g) : (h && v.push(g), c && v.push.apply(v, g.getChildren(!0, o, h)))), g = g._next;
    return v;
  }, f.getById = function(c) {
    for (var o = this.getChildren(1, 1, 1), h = o.length; h--; )
      if (o[h].vars.id === c)
        return o[h];
  }, f.remove = function(c) {
    return ce(c) ? this.removeLabel(c) : Jt(c) ? this.killTweensOf(c) : (c.parent === this && zc(this, c), c === this._recent && (this._recent = this._last), vn(this));
  }, f.totalTime = function(c, o) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = Qt(We.time - (this._ts > 0 ? c / this._ts : (this.totalDuration() - c) / -this._ts))), m.prototype.totalTime.call(this, c, o), this._forcing = 0, this) : this._tTime;
  }, f.addLabel = function(c, o) {
    return this.labels[c] = sl(this, o), this;
  }, f.removeLabel = function(c) {
    return delete this.labels[c], this;
  }, f.addPause = function(c, o, h) {
    var d = ee.delayedCall(0, o || Di, h);
    return d.data = "isPause", this._hasPause = 1, Hl(this, d, sl(this, c));
  }, f.removePause = function(c) {
    var o = this._first;
    for (c = sl(this, c); o; )
      o._start === c && o.data === "isPause" && qu(o), o = o._next;
  }, f.killTweensOf = function(c, o, h) {
    for (var d = this.getTweensOf(c, h), v = d.length; v--; )
      xu !== d[v] && d[v].kill(c, o);
    return this;
  }, f.getTweensOf = function(c, o) {
    for (var h = [], d = hl(c), v = this._first, g = eu(o), y; v; )
      v instanceof ee ? dS(v._targets, d) && (g ? (!xu || v._initted && v._ts) && v.globalTime(0) <= o && v.globalTime(v.totalDuration()) > o : !o || v.isActive()) && h.push(v) : (y = v.getTweensOf(d, o)).length && h.push.apply(h, y), v = v._next;
    return h;
  }, f.tweenTo = function(c, o) {
    o = o || {};
    var h = this, d = sl(h, c), v = o, g = v.startAt, y = v.onStart, S = v.onStartParams, b = v.immediateRender, M, x = ee.to(h, tl({
      ease: o.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: d,
      overwrite: "auto",
      duration: o.duration || Math.abs((d - (g && "time" in g ? g.time : h._time)) / h.timeScale()) || xt,
      onStart: function() {
        if (h.pause(), !M) {
          var U = o.duration || Math.abs((d - (g && "time" in g ? g.time : h._time)) / h.timeScale());
          x._dur !== U && Ta(x, U, 0, 1).render(x._time, !0, !0), M = 1;
        }
        y && y.apply(x, S || []);
      }
    }, o));
    return b ? x.render(0) : x;
  }, f.tweenFromTo = function(c, o, h) {
    return this.tweenTo(o, tl({
      startAt: {
        time: sl(this, c)
      }
    }, h));
  }, f.recent = function() {
    return this._recent;
  }, f.nextLabel = function(c) {
    return c === void 0 && (c = this._time), Vm(this, sl(this, c));
  }, f.previousLabel = function(c) {
    return c === void 0 && (c = this._time), Vm(this, sl(this, c), 1);
  }, f.currentLabel = function(c) {
    return arguments.length ? this.seek(c, !0) : this.previousLabel(this._time + xt);
  }, f.shiftChildren = function(c, o, h) {
    h === void 0 && (h = 0);
    var d = this._first, v = this.labels, g;
    for (c = Qt(c); d; )
      d._start >= h && (d._start += c, d._end += c), d = d._next;
    if (o)
      for (g in v)
        v[g] >= h && (v[g] += c);
    return vn(this);
  }, f.invalidate = function(c) {
    var o = this._first;
    for (this._lock = 0; o; )
      o.invalidate(c), o = o._next;
    return m.prototype.invalidate.call(this, c);
  }, f.clear = function(c) {
    c === void 0 && (c = !0);
    for (var o = this._first, h; o; )
      h = o._next, this.remove(o), o = h;
    return this._dp && (this._time = this._tTime = this._pTime = 0), c && (this.labels = {}), vn(this);
  }, f.totalDuration = function(c) {
    var o = 0, h = this, d = h._last, v = ol, g, y, S;
    if (arguments.length)
      return h.timeScale((h._repeat < 0 ? h.duration() : h.totalDuration()) / (h.reversed() ? -c : c));
    if (h._dirty) {
      for (S = h.parent; d; )
        g = d._prev, d._dirty && d.totalDuration(), y = d._start, y > v && h._sort && d._ts && !h._lock ? (h._lock = 1, Hl(h, d, y - d._delay, 1)._lock = 0) : v = y, y < 0 && d._ts && (o -= y, (!S && !h._dp || S && S.smoothChildTiming) && (h._start += Qt(y / h._ts), h._time -= y, h._tTime -= y), h.shiftChildren(-y, !1, -1 / 0), v = 0), d._end > o && d._ts && (o = d._end), d = g;
      Ta(h, h === jt && h._time > o ? h._time : o, 1, 1), h._dirty = 0;
    }
    return h._tDur;
  }, a.updateRoot = function(c) {
    if (jt._ts && (sv(jt, Sc(c, jt)), cv = We.frame), We.frame >= Bm) {
      Bm += Ie.autoSleep || 120;
      var o = jt._first;
      if ((!o || !o._ts) && Ie.autoSleep && We._listeners.length < 2) {
        for (; o && !o._ts; )
          o = o._next;
        o || We.sleep();
      }
    }
  }, a;
})(Ci);
tl(Re.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var qS = function(a, f, r, c, o, h, d) {
  var v = new He(this._pt, a, f, 0, 1, Yv, null, o), g = 0, y = 0, S, b, M, x, p, U, B, q;
  for (v.b = r, v.e = c, r += "", c += "", (B = ~c.indexOf("random(")) && (c = Mi(c)), h && (q = [r, c], h(q, a, f), r = q[0], c = q[1]), b = r.match(vo) || []; S = vo.exec(c); )
    x = S[0], p = c.substring(g, S.index), M ? M = (M + 1) % 5 : p.substr(-5) === "rgba(" && (M = 1), x !== b[y++] && (U = parseFloat(b[y - 1]) || 0, v._pt = {
      _next: v._pt,
      p: p || y === 1 ? p : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: U,
      c: x.charAt(1) === "=" ? ma(U, x) - U : parseFloat(x) - U,
      m: M && M < 4 ? Math.round : 0
    }, g = vo.lastIndex);
  return v.c = g < c.length ? c.substring(g, c.length) : "", v.fp = d, (nv.test(c) || B) && (v.e = 0), this._pt = v, v;
}, Ko = function(a, f, r, c, o, h, d, v, g, y) {
  Jt(c) && (c = c(o || 0, a, h));
  var S = a[f], b = r !== "get" ? r : Jt(S) ? g ? a[f.indexOf("set") || !Jt(a["get" + f.substr(3)]) ? f : "get" + f.substr(3)](g) : a[f]() : S, M = Jt(S) ? g ? jS : Uv : Fo, x;
  if (ce(c) && (~c.indexOf("random(") && (c = Mi(c)), c.charAt(1) === "=" && (x = ma(b, c) + (Se(b) || 0), (x || x === 0) && (c = x))), !y || b !== c || Ro)
    return !isNaN(b * c) && c !== "" ? (x = new He(this._pt, a, f, +b || 0, c - (b || 0), typeof S == "boolean" ? ZS : Hv, 0, M), g && (x.fp = g), d && x.modifier(d, this, a), this._pt = x) : (!S && !(f in a) && Qo(f, c), qS.call(this, a, f, b, c, M, v || Ie.stringFilter, g));
}, GS = function(a, f, r, c, o) {
  if (Jt(a) && (a = Oi(a, o, f, r, c)), !Bl(a) || a.style && a.nodeType || Te(a) || lv(a))
    return ce(a) ? Oi(a, o, f, r, c) : a;
  var h = {}, d;
  for (d in a)
    h[d] = Oi(a[d], o, f, r, c);
  return h;
}, Rv = function(a, f, r, c, o, h) {
  var d, v, g, y;
  if (Fe[a] && (d = new Fe[a]()).init(o, d.rawVars ? f[a] : GS(f[a], c, o, h, r), r, c, h) !== !1 && (r._pt = v = new He(r._pt, o, a, 0, 1, d.render, d, 0, d.priority), r !== _a))
    for (g = r._ptLookup[r._targets.indexOf(o)], y = d._props.length; y--; )
      g[d._props[y]] = v;
  return d;
}, xu, Ro, Jo = function m(a, f, r) {
  var c = a.vars, o = c.ease, h = c.startAt, d = c.immediateRender, v = c.lazy, g = c.onUpdate, y = c.runBackwards, S = c.yoyoEase, b = c.keyframes, M = c.autoRevert, x = a._dur, p = a._startAt, U = a._targets, B = a.parent, q = B && B.data === "nested" ? B.vars.targets : U, j = a._overwrite === "auto" && !qo, Z = a.timeline, X = c.easeReverse || S, J, w, V, G, lt, mt, rt, yt, Ot, Ct, Q, W, $;
  if (Z && (!b || !o) && (o = "none"), a._ease = yn(o, zi.ease), a._rEase = X && (yn(X) || a._ease), a._from = !Z && !!c.runBackwards, a._from && (a.ratio = 1), !Z || b && !c.stagger) {
    if (yt = U[0] ? mn(U[0]).harness : 0, W = yt && c[yt.prop], J = gc(c, jo), p && (p._zTime < 0 && p.progress(1), f < 0 && y && d && !M ? p.render(-1, !0) : p.revert(y && x ? dc : oS), p._lazy = 0), h) {
      if (qu(a._startAt = ee.set(U, tl({
        data: "isStart",
        overwrite: !1,
        parent: B,
        immediateRender: !0,
        lazy: !p && xe(v),
        startAt: null,
        delay: 0,
        onUpdate: g && function() {
          return ke(a, "onUpdate");
        },
        stagger: 0
      }, h))), a._startAt._dp = 0, a._startAt._sat = a, f < 0 && (ye || !d && !M) && a._startAt.revert(dc), d && x && f <= 0 && r <= 0) {
        f && (a._zTime = f);
        return;
      }
    } else if (y && x && !p) {
      if (f && (d = !1), V = tl({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: d && !p && xe(v),
        immediateRender: d,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: B
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, J), W && (V[yt.prop] = W), qu(a._startAt = ee.set(U, V)), a._startAt._dp = 0, a._startAt._sat = a, f < 0 && (ye ? a._startAt.revert(dc) : a._startAt.render(-1, !0)), a._zTime = f, !d)
        m(a._startAt, xt, xt);
      else if (!f)
        return;
    }
    for (a._pt = a._ptCache = 0, v = x && xe(v) || v && !x, w = 0; w < U.length; w++) {
      if (lt = U[w], rt = lt._gsap || Zo(U)[w]._gsap, a._ptLookup[w] = Ct = {}, Ao[rt.id] && Yu.length && yc(), Q = q === U ? w : q.indexOf(lt), yt && (Ot = new yt()).init(lt, W || J, a, Q, q) !== !1 && (a._pt = G = new He(a._pt, lt, Ot.name, 0, 1, Ot.render, Ot, 0, Ot.priority), Ot._props.forEach(function(st) {
        Ct[st] = G;
      }), Ot.priority && (mt = 1)), !yt || W)
        for (V in J)
          Fe[V] && (Ot = Rv(V, J, a, Q, lt, q)) ? Ot.priority && (mt = 1) : Ct[V] = G = Ko.call(a, lt, V, "get", J[V], Q, q, 0, c.stringFilter);
      a._op && a._op[w] && a.kill(lt, a._op[w]), j && a._pt && (xu = a, jt.killTweensOf(lt, Ct, a.globalTime(f)), $ = !a.parent, xu = 0), a._pt && v && (Ao[rt.id] = 1);
    }
    mt && Bv(a), a._onInit && a._onInit(a);
  }
  a._onUpdate = g, a._initted = (!a._op || a._pt) && !$, b && f <= 0 && Z.render(ol, !0, !0);
}, XS = function(a, f, r, c, o, h, d, v) {
  var g = (a._pt && a._ptCache || (a._ptCache = {}))[f], y, S, b, M;
  if (!g)
    for (g = a._ptCache[f] = [], b = a._ptLookup, M = a._targets.length; M--; ) {
      if (y = b[M][f], y && y.d && y.d._pt)
        for (y = y.d._pt; y && y.p !== f && y.fp !== f; )
          y = y._next;
      if (!y)
        return Ro = 1, a.vars[f] = "+=0", Jo(a, d), Ro = 0, v ? Ai(f + " not eligible for reset. Try splitting into individual properties") : 1;
      g.push(y);
    }
  for (M = g.length; M--; )
    S = g[M], y = S._pt || S, y.s = (c || c === 0) && !o ? c : y.s + (c || 0) + h * y.c, y.c = r - y.s, S.e && (S.e = kt(r) + Se(S.e)), S.b && (S.b = y.s + Se(S.b));
}, VS = function(a, f) {
  var r = a[0] ? mn(a[0]).harness : 0, c = r && r.aliases, o, h, d, v;
  if (!c)
    return f;
  o = ga({}, f);
  for (h in c)
    if (h in o)
      for (v = c[h].split(","), d = v.length; d--; )
        o[v[d]] = o[h];
  return o;
}, QS = function(a, f, r, c) {
  var o = f.ease || c || "power1.inOut", h, d;
  if (Te(f))
    d = r[a] || (r[a] = []), f.forEach(function(v, g) {
      return d.push({
        t: g / (f.length - 1) * 100,
        v,
        e: o
      });
    });
  else
    for (h in f)
      d = r[h] || (r[h] = []), h === "ease" || d.push({
        t: parseFloat(a),
        v: f[h],
        e: o
      });
}, Oi = function(a, f, r, c, o) {
  return Jt(a) ? a.call(f, r, c, o) : ce(a) && ~a.indexOf("random(") ? Mi(a) : a;
}, pc = Lo + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", xv = {};
Ue(pc + ",id,stagger,delay,duration,paused,scrollTrigger", function(m) {
  return xv[m] = 1;
});
pc = pc.split(",");
var ee = /* @__PURE__ */ (function(m) {
  tv(a, m);
  function a(r, c, o, h) {
    var d;
    typeof c == "number" && (o.duration = c, c = o, o = null), d = m.call(this, h ? c : bi(c)) || this;
    var v = d.vars, g = v.duration, y = v.delay, S = v.immediateRender, b = v.stagger, M = v.overwrite, x = v.keyframes, p = v.defaults, U = v.scrollTrigger, B = c.parent || jt, q = (Te(r) || lv(r) ? eu(r[0]) : "length" in c) ? [r] : hl(r), j, Z, X, J, w, V, G, lt;
    if (d._targets = q.length ? Zo(q) : Ai("GSAP target " + r + " not found. https://gsap.com", !Ie.nullTargetWarn) || [], d._ptLookup = [], d._overwrite = M, x || b || hc(g) || hc(y)) {
      c = d.vars;
      var mt = c.easeReverse || c.yoyoEase;
      if (j = d.timeline = new Re({
        data: "nested",
        defaults: p || {},
        targets: B && B.data === "nested" ? B.vars.targets : q
      }), j.kill(), j.parent = j._dp = Pl(d), j._start = 0, b || hc(g) || hc(y)) {
        if (J = q.length, G = b && Sv(b), Bl(b))
          for (w in b)
            ~pc.indexOf(w) && (lt || (lt = {}), lt[w] = b[w]);
        for (Z = 0; Z < J; Z++)
          X = gc(c, xv), X.stagger = 0, mt && (X.easeReverse = mt), lt && ga(X, lt), V = q[Z], X.duration = +Oi(g, Pl(d), Z, V, q), X.delay = (+Oi(y, Pl(d), Z, V, q) || 0) - d._delay, !b && J === 1 && X.delay && (d._delay = y = X.delay, d._start += y, X.delay = 0), j.to(V, X, G ? G(Z, V, q) : 0), j._ease = vt.none;
        j.duration() ? g = y = 0 : d.timeline = 0;
      } else if (x) {
        bi(tl(j.vars.defaults, {
          ease: "none"
        })), j._ease = yn(x.ease || c.ease || "none");
        var rt = 0, yt, Ot, Ct;
        if (Te(x))
          x.forEach(function(Q) {
            return j.to(q, Q, ">");
          }), j.duration();
        else {
          X = {};
          for (w in x)
            w === "ease" || w === "easeEach" || QS(w, x[w], X, x.easeEach);
          for (w in X)
            for (yt = X[w].sort(function(Q, W) {
              return Q.t - W.t;
            }), rt = 0, Z = 0; Z < yt.length; Z++)
              Ot = yt[Z], Ct = {
                ease: Ot.e,
                duration: (Ot.t - (Z ? yt[Z - 1].t : 0)) / 100 * g
              }, Ct[w] = Ot.v, j.to(q, Ct, rt), rt += Ct.duration;
          j.duration() < g && j.to({}, {
            duration: g - j.duration()
          });
        }
      }
      g || d.duration(g = j.duration());
    } else
      d.timeline = 0;
    return M === !0 && !qo && (xu = Pl(d), jt.killTweensOf(q), xu = 0), Hl(B, Pl(d), o), c.reversed && d.reverse(), c.paused && d.paused(!0), (S || !g && !x && d._start === Qt(B._time) && xe(S) && yS(Pl(d)) && B.data !== "nested") && (d._tTime = -xt, d.render(Math.max(0, -y) || 0)), U && mv(Pl(d), U), d;
  }
  var f = a.prototype;
  return f.render = function(c, o, h) {
    var d = this._time, v = this._tDur, g = this._dur, y = c < 0, S = c > v - xt && !y ? v : c < xt ? 0 : c, b, M, x, p, U, B, q, j;
    if (!g)
      SS(this, c, o, h);
    else if (S !== this._tTime || !c || h || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== y || this._lazy) {
      if (b = S, j = this.timeline, this._repeat) {
        if (p = g + this._rDelay, this._repeat < -1 && y)
          return this.totalTime(p * 100 + c, o, h);
        if (b = Qt(S % p), S === v ? (x = this._repeat, b = g) : (U = Qt(S / p), x = ~~U, x && x === U ? (b = g, x--) : b > g && (b = g)), B = this._yoyo && x & 1, B && (b = g - b), U = Sa(this._tTime, p), b === d && !h && this._initted && x === U)
          return this._tTime = S, this;
        x !== U && this.vars.repeatRefresh && !B && !this._lock && b !== p && this._initted && (this._lock = h = 1, this.render(Qt(p * x), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (vv(this, y ? c : b, h, o, S))
          return this._tTime = 0, this;
        if (d !== this._time && !(h && this.vars.repeatRefresh && x !== U))
          return this;
        if (g !== this._dur)
          return this.render(c, o, h);
      }
      if (this._rEase) {
        var Z = b < d;
        if (Z !== this._inv) {
          var X = Z ? d : g - d;
          this._inv = Z, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = d, this._invRecip = X ? (Z ? -1 : 1) / X : 0, this._invScale = Z ? -this.ratio : 1 - this.ratio, this._invEase = Z ? this._rEase : this._ease;
        }
        this.ratio = q = this._invRatio + this._invScale * this._invEase((b - this._invTime) * this._invRecip);
      } else
        this.ratio = q = this._ease(b / g);
      if (this._from && (this.ratio = q = 1 - q), this._tTime = S, this._time = b, !this._act && this._ts && (this._act = 1, this._lazy = 0), !d && S && !o && !U && (ke(this, "onStart"), this._tTime !== S))
        return this;
      for (M = this._pt; M; )
        M.r(q, M.d), M = M._next;
      j && j.render(c < 0 ? c : j._dur * j._ease(b / this._dur), o, h) || this._startAt && (this._zTime = c), this._onUpdate && !o && (y && Do(this, c, o, h), ke(this, "onUpdate")), this._repeat && x !== U && this.vars.onRepeat && !o && this.parent && ke(this, "onRepeat"), (S === this._tDur || !S) && this._tTime === S && (y && !this._onUpdate && Do(this, c, !0, !0), (c || !g) && (S === this._tDur && this._ts > 0 || !S && this._ts < 0) && qu(this, 1), !o && !(y && !d) && (S || d || B) && (ke(this, S === v ? "onComplete" : "onReverseComplete", !0), this._prom && !(S < v && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, f.targets = function() {
    return this._targets;
  }, f.invalidate = function(c) {
    return (!c || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(c), m.prototype.invalidate.call(this, c);
  }, f.resetTo = function(c, o, h, d, v) {
    Ni || We.wake(), this._ts || this.play();
    var g = Math.min(this._dur, (this._dp._time - this._start) * this._ts), y;
    return this._initted || Jo(this, g), y = this._ease(g / this._dur), XS(this, c, o, h, d, y, g, v) ? this.resetTo(c, o, h, d, 1) : (Dc(this, 0), this.parent || dv(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, f.kill = function(c, o) {
    if (o === void 0 && (o = "all"), !c && (!o || o === "all"))
      return this._lazy = this._pt = 0, this.parent ? Ti(this) : this.scrollTrigger && this.scrollTrigger.kill(!!ye), this;
    if (this.timeline) {
      var h = this.timeline.totalDuration();
      return this.timeline.killTweensOf(c, o, xu && xu.vars.overwrite !== !0)._first || Ti(this), this.parent && h !== this.timeline.totalDuration() && Ta(this, this._dur * this.timeline._tDur / h, 0, 1), this;
    }
    var d = this._targets, v = c ? hl(c) : d, g = this._ptLookup, y = this._pt, S, b, M, x, p, U, B;
    if ((!o || o === "all") && mS(d, v))
      return o === "all" && (this._pt = 0), Ti(this);
    for (S = this._op = this._op || [], o !== "all" && (ce(o) && (p = {}, Ue(o, function(q) {
      return p[q] = 1;
    }), o = p), o = VS(d, o)), B = d.length; B--; )
      if (~v.indexOf(d[B])) {
        b = g[B], o === "all" ? (S[B] = o, x = b, M = {}) : (M = S[B] = S[B] || {}, x = o);
        for (p in x)
          U = b && b[p], U && ((!("kill" in U.d) || U.d.kill(p) === !0) && zc(this, U, "_pt"), delete b[p]), M !== "all" && (M[p] = 1);
      }
    return this._initted && !this._pt && y && Ti(this), this;
  }, a.to = function(c, o) {
    return new a(c, o, arguments[2]);
  }, a.from = function(c, o) {
    return Ei(1, arguments);
  }, a.delayedCall = function(c, o, h, d) {
    return new a(o, 0, {
      immediateRender: !1,
      lazy: !1,
      overwrite: !1,
      delay: c,
      onComplete: o,
      onReverseComplete: o,
      onCompleteParams: h,
      onReverseCompleteParams: h,
      callbackScope: d
    });
  }, a.fromTo = function(c, o, h) {
    return Ei(2, arguments);
  }, a.set = function(c, o) {
    return o.duration = 0, o.repeatDelay || (o.repeat = 0), new a(c, o);
  }, a.killTweensOf = function(c, o, h) {
    return jt.killTweensOf(c, o, h);
  }, a;
})(Ci);
tl(ee.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
Ue("staggerTo,staggerFrom,staggerFromTo", function(m) {
  ee[m] = function() {
    var a = new Re(), f = Mo.call(arguments, 0);
    return f.splice(m === "staggerFromTo" ? 5 : 4, 0, 0), a[m].apply(a, f);
  };
});
var Fo = function(a, f, r) {
  return a[f] = r;
}, Uv = function(a, f, r) {
  return a[f](r);
}, jS = function(a, f, r, c) {
  return a[f](c.fp, r);
}, LS = function(a, f, r) {
  return a.setAttribute(f, r);
}, Wo = function(a, f) {
  return Jt(a[f]) ? Uv : Go(a[f]) && a.setAttribute ? LS : Fo;
}, Hv = function(a, f) {
  return f.set(f.t, f.p, Math.round((f.s + f.c * a) * 1e6) / 1e6, f);
}, ZS = function(a, f) {
  return f.set(f.t, f.p, !!(f.s + f.c * a), f);
}, Yv = function(a, f) {
  var r = f._pt, c = "";
  if (!a && f.b)
    c = f.b;
  else if (a === 1 && f.e)
    c = f.e;
  else {
    for (; r; )
      c = r.p + (r.m ? r.m(r.s + r.c * a) : Math.round((r.s + r.c * a) * 1e4) / 1e4) + c, r = r._next;
    c += f.c;
  }
  f.set(f.t, f.p, c, f);
}, ko = function(a, f) {
  for (var r = f._pt; r; )
    r.r(a, r.d), r = r._next;
}, wS = function(a, f, r, c) {
  for (var o = this._pt, h; o; )
    h = o._next, o.p === c && o.modifier(a, f, r), o = h;
}, KS = function(a) {
  for (var f = this._pt, r, c; f; )
    c = f._next, f.p === a && !f.op || f.op === a ? zc(this, f, "_pt") : f.dep || (r = 1), f = c;
  return !r;
}, JS = function(a, f, r, c) {
  c.mSet(a, f, c.m.call(c.tween, r, c.mt), c);
}, Bv = function(a) {
  for (var f = a._pt, r, c, o, h; f; ) {
    for (r = f._next, c = o; c && c.pr > f.pr; )
      c = c._next;
    (f._prev = c ? c._prev : h) ? f._prev._next = f : o = f, (f._next = c) ? c._prev = f : h = f, f = r;
  }
  a._pt = o;
}, He = /* @__PURE__ */ (function() {
  function m(f, r, c, o, h, d, v, g, y) {
    this.t = r, this.s = o, this.c = h, this.p = c, this.r = d || Hv, this.d = v || this, this.set = g || Fo, this.pr = y || 0, this._next = f, f && (f._prev = this);
  }
  var a = m.prototype;
  return a.modifier = function(r, c, o) {
    this.mSet = this.mSet || this.set, this.set = JS, this.m = r, this.mt = o, this.tween = c;
  }, m;
})();
Ue(Lo + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(m) {
  return jo[m] = 1;
});
Pe.TweenMax = Pe.TweenLite = ee;
Pe.TimelineLite = Pe.TimelineMax = Re;
jt = new Re({
  sortChildren: !1,
  defaults: zi,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
Ie.stringFilter = Mv;
var gn = [], mc = {}, FS = [], jm = 0, WS = 0, po = function(a) {
  return (mc[a] || FS).map(function(f) {
    return f();
  });
}, Ri = function() {
  var a = Date.now(), f = [];
  a - jm > 2 && (po("matchMediaInit"), gn.forEach(function(r) {
    var c = r.queries, o = r.conditions, h, d, v, g;
    for (d in c)
      h = Ul.matchMedia(c[d]).matches, h && (v = 1), h !== o[d] && (o[d] = h, g = 1);
    g && (r.revert(), v && f.push(r));
  }), po("matchMediaRevert"), f.forEach(function(r) {
    return r.onMatch(r, function(c) {
      return r.add(null, c);
    });
  }), jm = a, po("matchMedia"));
}, qv = /* @__PURE__ */ (function() {
  function m(f, r) {
    this.selector = r && No(r), this.data = [], this._r = [], this.isReverted = !1, this.id = WS++, f && this.add(f);
  }
  var a = m.prototype;
  return a.add = function(r, c, o) {
    Jt(r) && (o = c, c = r, r = Jt);
    var h = this, d = function() {
      var g = Xt, y = h.selector, S;
      return g && g !== h && g.data.push(h), o && (h.selector = No(o)), Xt = h, S = c.apply(h, arguments), Jt(S) && h._r.push(S), Xt = g, h.selector = y, h.isReverted = !1, S;
    };
    return h.last = d, r === Jt ? d(h, function(v) {
      return h.add(null, v);
    }) : r ? h[r] = d : d;
  }, a.ignore = function(r) {
    var c = Xt;
    Xt = null, r(this), Xt = c;
  }, a.getTweens = function() {
    var r = [];
    return this.data.forEach(function(c) {
      return c instanceof m ? r.push.apply(r, c.getTweens()) : c instanceof ee && !(c.parent && c.parent.data === "nested") && r.push(c);
    }), r;
  }, a.clear = function() {
    this._r.length = this.data.length = 0;
  }, a.kill = function(r, c) {
    var o = this;
    if (r ? (function() {
      for (var d = o.getTweens(), v = o.data.length, g; v--; )
        g = o.data[v], g.data === "isFlip" && (g.revert(), g.getChildren(!0, !0, !1).forEach(function(y) {
          return d.splice(d.indexOf(y), 1);
        }));
      for (d.map(function(y) {
        return {
          g: y._dur || y._delay || y._sat && !y._sat.vars.immediateRender ? y.globalTime(0) : -1 / 0,
          t: y
        };
      }).sort(function(y, S) {
        return S.g - y.g || -1 / 0;
      }).forEach(function(y) {
        return y.t.revert(r);
      }), v = o.data.length; v--; )
        g = o.data[v], g instanceof Re ? g.data !== "nested" && (g.scrollTrigger && g.scrollTrigger.revert(), g.kill()) : !(g instanceof ee) && g.revert && g.revert(r);
      o._r.forEach(function(y) {
        return y(r, o);
      }), o.isReverted = !0;
    })() : this.data.forEach(function(d) {
      return d.kill && d.kill();
    }), this.clear(), c) {
      for (var h = gn.length; h--; )
        gn[h].id === this.id && gn.splice(h, 1);
      this._mqs && this._mqs.forEach(function(d) {
        return d.removeListener ? d.removeListener(Ri) : d.removeEventListener("change", Ri);
      }), this._mqs = null;
    }
  }, a.revert = function(r) {
    this.kill(r || {});
  }, m;
})(), kS = /* @__PURE__ */ (function() {
  function m(f) {
    this.contexts = [], this.scope = f, Xt && Xt.data.push(this);
  }
  var a = m.prototype;
  return a.add = function(r, c, o) {
    Bl(r) || (r = {
      matches: r
    });
    var h = new qv(0, o || this.scope), d = h.conditions = {}, v, g, y;
    Xt && !h.selector && (h.selector = Xt.selector), this.contexts.push(h), c = h.add("onMatch", c), h.queries = r;
    for (g in r)
      g === "all" ? y = 1 : (v = Ul.matchMedia(r[g]), v && (gn.indexOf(h) < 0 && gn.push(h), (d[g] = v.matches) && (y = 1), v.addListener ? v.addListener(Ri) : v.addEventListener("change", Ri), (h._mqs || (h._mqs = [])).push(v)));
    return y && c(h, function(S) {
      return h.add(null, S);
    }), this;
  }, a.revert = function(r) {
    this.kill(r || {});
  }, a.kill = function(r) {
    this.contexts.forEach(function(c) {
      return c.kill(r, !0);
    });
  }, m;
})(), bc = {
  registerPlugin: function() {
    for (var a = arguments.length, f = new Array(a), r = 0; r < a; r++)
      f[r] = arguments[r];
    f.forEach(function(c) {
      return zv(c);
    });
  },
  timeline: function(a) {
    return new Re(a);
  },
  getTweensOf: function(a, f) {
    return jt.getTweensOf(a, f);
  },
  getProperty: function(a, f, r, c) {
    ce(a) && (a = hl(a)[0]);
    var o = mn(a || {}).get, h = r ? hv : ov;
    return r === "native" && (r = ""), a && (f ? h((Fe[f] && Fe[f].get || o)(a, f, r, c)) : function(d, v, g) {
      return h((Fe[d] && Fe[d].get || o)(a, d, v, g));
    });
  },
  quickSetter: function(a, f, r) {
    if (a = hl(a), a.length > 1) {
      var c = a.map(function(y) {
        return Be.quickSetter(y, f, r);
      }), o = c.length;
      return function(y) {
        for (var S = o; S--; )
          c[S](y);
      };
    }
    a = a[0] || {};
    var h = Fe[f], d = mn(a), v = d.harness && (d.harness.aliases || {})[f] || f, g = h ? function(y) {
      var S = new h();
      _a._pt = 0, S.init(a, r ? y + r : y, _a, 0, [a]), S.render(1, S), _a._pt && ko(1, _a);
    } : d.set(a, v);
    return h ? g : function(y) {
      return g(a, v, r ? y + r : y, d, 1);
    };
  },
  quickTo: function(a, f, r) {
    var c, o = Be.to(a, tl((c = {}, c[f] = "+=0.1", c.paused = !0, c.stagger = 0, c), r || {})), h = function(v, g, y) {
      return o.resetTo(f, v, g, y);
    };
    return h.tween = o, h;
  },
  isTweening: function(a) {
    return jt.getTweensOf(a, !0).length > 0;
  },
  defaults: function(a) {
    return a && a.ease && (a.ease = yn(a.ease, zi.ease)), qm(zi, a || {});
  },
  config: function(a) {
    return qm(Ie, a || {});
  },
  registerEffect: function(a) {
    var f = a.name, r = a.effect, c = a.plugins, o = a.defaults, h = a.extendTimeline;
    (c || "").split(",").forEach(function(d) {
      return d && !Fe[d] && !Pe[d] && Ai(f + " effect requires " + d + " plugin.");
    }), yo[f] = function(d, v, g) {
      return r(hl(d), tl(v || {}, o), g);
    }, h && (Re.prototype[f] = function(d, v, g) {
      return this.add(yo[f](d, Bl(v) ? v : (g = v) && {}, this), g);
    });
  },
  registerEase: function(a, f) {
    vt[a] = yn(f);
  },
  parseEase: function(a, f) {
    return arguments.length ? yn(a, f) : vt;
  },
  getById: function(a) {
    return jt.getById(a);
  },
  exportRoot: function(a, f) {
    a === void 0 && (a = {});
    var r = new Re(a), c, o;
    for (r.smoothChildTiming = xe(a.smoothChildTiming), jt.remove(r), r._dp = 0, r._time = r._tTime = jt._time, c = jt._first; c; )
      o = c._next, (f || !(!c._dur && c instanceof ee && c.vars.onComplete === c._targets[0])) && Hl(r, c, c._start - c._delay), c = o;
    return Hl(jt, r, 0), r;
  },
  context: function(a, f) {
    return a ? new qv(a, f) : Xt;
  },
  matchMedia: function(a) {
    return new kS(a);
  },
  matchMediaRefresh: function() {
    return gn.forEach(function(a) {
      var f = a.conditions, r, c;
      for (c in f)
        f[c] && (f[c] = !1, r = 1);
      r && a.revert();
    }) || Ri();
  },
  addEventListener: function(a, f) {
    var r = mc[a] || (mc[a] = []);
    ~r.indexOf(f) || r.push(f);
  },
  removeEventListener: function(a, f) {
    var r = mc[a], c = r && r.indexOf(f);
    c >= 0 && r.splice(c, 1);
  },
  utils: {
    wrap: DS,
    wrapYoyo: MS,
    distribute: Sv,
    random: pv,
    snap: Tv,
    normalize: AS,
    getUnit: Se,
    clamp: bS,
    splitColor: Av,
    toArray: hl,
    selector: No,
    mapRange: Ev,
    pipe: OS,
    unitize: zS,
    interpolate: NS,
    shuffle: gv
  },
  install: iv,
  effects: yo,
  ticker: We,
  updateRoot: Re.updateRoot,
  plugins: Fe,
  globalTimeline: jt,
  core: {
    PropTween: He,
    globals: fv,
    Tween: ee,
    Timeline: Re,
    Animation: Ci,
    getCache: mn,
    _removeLinkedListItem: zc,
    reverting: function() {
      return ye;
    },
    context: function(a) {
      return a && Xt && (Xt.data.push(a), a._ctx = Xt), Xt;
    },
    suppressOverwrites: function(a) {
      return qo = a;
    }
  }
};
Ue("to,from,fromTo,delayedCall,set,killTweensOf", function(m) {
  return bc[m] = ee[m];
});
We.add(Re.updateRoot);
_a = bc.to({}, {
  duration: 0
});
var $S = function(a, f) {
  for (var r = a._pt; r && r.p !== f && r.op !== f && r.fp !== f; )
    r = r._next;
  return r;
}, IS = function(a, f) {
  var r = a._targets, c, o, h;
  for (c in f)
    for (o = r.length; o--; )
      h = a._ptLookup[o][c], h && (h = h.d) && (h._pt && (h = $S(h, c)), h && h.modifier && h.modifier(f[c], a, r[o], c));
}, bo = function(a, f) {
  return {
    name: a,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(c, o, h) {
      h._onInit = function(d) {
        var v, g;
        if (ce(o) && (v = {}, Ue(o, function(y) {
          return v[y] = 1;
        }), o = v), f) {
          v = {};
          for (g in o)
            v[g] = f(o[g]);
          o = v;
        }
        IS(d, o);
      };
    }
  };
}, Be = bc.registerPlugin({
  name: "attr",
  init: function(a, f, r, c, o) {
    var h, d, v;
    this.tween = r;
    for (h in f)
      v = a.getAttribute(h) || "", d = this.add(a, "setAttribute", (v || 0) + "", f[h], c, o, 0, 0, h), d.op = h, d.b = v, this._props.push(h);
  },
  render: function(a, f) {
    for (var r = f._pt; r; )
      ye ? r.set(r.t, r.p, r.b, r) : r.r(a, r.d), r = r._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(a, f) {
    for (var r = f.length; r--; )
      this.add(a, r, a[r] || 0, f[r], 0, 0, 0, 0, 0, 1);
  }
}, bo("roundProps", Co), bo("modifiers"), bo("snap", Tv)) || bc;
ee.version = Re.version = Be.version = "3.15.1";
av = 1;
Xo() && pa();
vt.Power0;
vt.Power1;
vt.Power2;
vt.Power3;
vt.Power4;
vt.Linear;
vt.Quad;
vt.Cubic;
vt.Quart;
vt.Quint;
vt.Strong;
vt.Elastic;
vt.Back;
vt.SteppedEase;
vt.Bounce;
vt.Sine;
vt.Expo;
vt.Circ;
var Lm, Uu, va, $o, _n, Zm, Io, PS = function() {
  return typeof window < "u";
}, lu = {}, dn = 180 / Math.PI, ya = Math.PI / 180, oa = Math.atan2, wm = 1e8, Po = /([A-Z])/g, tT = /(left|right|width|margin|padding|x)/i, eT = /[\s,\(]\S/, Yl = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, xo = function(a, f) {
  return f.set(f.t, f.p, Math.round((f.s + f.c * a) * 1e4) / 1e4 + f.u, f);
}, lT = function(a, f) {
  return f.set(f.t, f.p, a === 1 ? f.e : Math.round((f.s + f.c * a) * 1e4) / 1e4 + f.u, f);
}, uT = function(a, f) {
  return f.set(f.t, f.p, a ? Math.round((f.s + f.c * a) * 1e4) / 1e4 + f.u : f.b, f);
}, nT = function(a, f) {
  return f.set(f.t, f.p, a === 1 ? f.e : a ? Math.round((f.s + f.c * a) * 1e4) / 1e4 + f.u : f.b, f);
}, aT = function(a, f) {
  var r = f.s + f.c * a;
  f.set(f.t, f.p, ~~(r + (r < 0 ? -0.5 : 0.5)) + f.u, f);
}, Gv = function(a, f) {
  return f.set(f.t, f.p, a ? f.e : f.b, f);
}, Xv = function(a, f) {
  return f.set(f.t, f.p, a !== 1 ? f.b : f.e, f);
}, iT = function(a, f, r) {
  return a.style[f] = r;
}, fT = function(a, f, r) {
  return a.style.setProperty(f, r);
}, cT = function(a, f, r) {
  return a._gsap[f] = r;
}, rT = function(a, f, r) {
  return a._gsap.scaleX = a._gsap.scaleY = r;
}, sT = function(a, f, r, c, o) {
  var h = a._gsap;
  h.scaleX = h.scaleY = r, h.renderTransform(o, h);
}, oT = function(a, f, r, c, o) {
  var h = a._gsap;
  h[f] = r, h.renderTransform(o, h);
}, Lt = "transform", Ye = Lt + "Origin", hT = function m(a, f) {
  var r = this, c = this.target, o = c.style, h = c._gsap;
  if (a in lu && o) {
    if (this.tfm = this.tfm || {}, a !== "transform")
      a = Yl[a] || a, ~a.indexOf(",") ? a.split(",").forEach(function(d) {
        return r.tfm[d] = tu(c, d);
      }) : this.tfm[a] = h.x ? h[a] : tu(c, a), a === Ye && (this.tfm.zOrigin = h.zOrigin);
    else
      return Yl.transform.split(",").forEach(function(d) {
        return m.call(r, d, f);
      });
    if (this.props.indexOf(Lt) >= 0)
      return;
    h.svg && (this.svgo = c.getAttribute("data-svg-origin"), this.props.push(Ye, f, "")), a = Lt;
  }
  (o || f) && this.props.push(a, f, o[a]);
}, Vv = function(a) {
  a.translate && (a.removeProperty("translate"), a.removeProperty("scale"), a.removeProperty("rotate"));
}, dT = function() {
  var a = this.props, f = this.target, r = f.style, c = f._gsap, o, h;
  for (o = 0; o < a.length; o += 3)
    a[o + 1] ? a[o + 1] === 2 ? f[a[o]](a[o + 2]) : f[a[o]] = a[o + 2] : a[o + 2] ? r[a[o]] = a[o + 2] : r.removeProperty(a[o].substr(0, 2) === "--" ? a[o] : a[o].replace(Po, "-$1").toLowerCase());
  if (this.tfm) {
    for (h in this.tfm)
      c[h] = this.tfm[h];
    c.svg && (c.renderTransform(), f.setAttribute("data-svg-origin", this.svgo || "")), o = Io(), (!o || !o.isStart) && !r[Lt] && (Vv(r), c.zOrigin && r[Ye] && (r[Ye] += " " + c.zOrigin + "px", c.zOrigin = 0, c.renderTransform()), c.uncache = 1);
  }
}, Qv = function(a, f) {
  var r = {
    target: a,
    props: [],
    revert: dT,
    save: hT
  };
  return a._gsap || Be.core.getCache(a), f && a.style && a.nodeType && f.split(",").forEach(function(c) {
    return r.save(c);
  }), r;
}, jv, Uo = function(a, f) {
  var r = Uu.createElementNS ? Uu.createElementNS((f || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), a) : Uu.createElement(a);
  return r && r.style ? r : Uu.createElement(a);
}, $e = function m(a, f, r) {
  var c = getComputedStyle(a);
  return c[f] || c.getPropertyValue(f.replace(Po, "-$1").toLowerCase()) || c.getPropertyValue(f) || !r && m(a, ba(f) || f, 1) || "";
}, Km = "O,Moz,ms,Ms,Webkit".split(","), ba = function(a, f, r) {
  var c = f || _n, o = c.style, h = 5;
  if (a in o && !r)
    return a;
  for (a = a.charAt(0).toUpperCase() + a.substr(1); h-- && !(Km[h] + a in o); )
    ;
  return h < 0 ? null : (h === 3 ? "ms" : h >= 0 ? Km[h] : "") + a;
}, Ho = function() {
  PS() && window.document && (Lm = window, Uu = Lm.document, va = Uu.documentElement, _n = Uo("div") || {
    style: {}
  }, Uo("div"), Lt = ba(Lt), Ye = Lt + "Origin", _n.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", jv = !!ba("perspective"), Io = Be.core.reverting, $o = 1);
}, Jm = function(a) {
  var f = a.ownerSVGElement, r = Uo("svg", f && f.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), c = a.cloneNode(!0), o;
  c.style.display = "block", r.appendChild(c), va.appendChild(r);
  try {
    o = c.getBBox();
  } catch {
  }
  return r.removeChild(c), va.removeChild(r), o;
}, Fm = function(a, f) {
  for (var r = f.length; r--; )
    if (a.hasAttribute(f[r]))
      return a.getAttribute(f[r]);
}, Lv = function(a) {
  var f, r;
  try {
    f = a.getBBox();
  } catch {
    f = Jm(a), r = 1;
  }
  return f && (f.width || f.height) || r || (f = Jm(a)), f && !f.width && !f.x && !f.y ? {
    x: +Fm(a, ["x", "cx", "x1"]) || 0,
    y: +Fm(a, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : f;
}, Zv = function(a) {
  return !!(a.getCTM && (!a.parentNode || a.ownerSVGElement) && Lv(a));
}, Gu = function(a, f) {
  if (f) {
    var r = a.style, c;
    f in lu && f !== Ye && (f = Lt), r.removeProperty ? (c = f.substr(0, 2), (c === "ms" || f.substr(0, 6) === "webkit") && (f = "-" + f), r.removeProperty(c === "--" ? f : f.replace(Po, "-$1").toLowerCase())) : r.removeAttribute(f);
  }
}, Hu = function(a, f, r, c, o, h) {
  var d = new He(a._pt, f, r, 0, 1, h ? Xv : Gv);
  return a._pt = d, d.b = c, d.e = o, a._props.push(r), d;
}, Wm = {
  deg: 1,
  rad: 1,
  turn: 1
}, _T = {
  grid: 1,
  flex: 1
}, Xu = function m(a, f, r, c) {
  var o = parseFloat(r) || 0, h = (r + "").trim().substr((o + "").length) || "px", d = _n.style, v = tT.test(f), g = a.tagName.toLowerCase() === "svg", y = (g ? "client" : "offset") + (v ? "Width" : "Height"), S = 100, b = c === "px", M = c === "%", x, p, U, B;
  if (c === h || !o || Wm[c] || Wm[h])
    return o;
  if (h !== "px" && !b && (o = m(a, f, r, "px")), B = a.getCTM && Zv(a), (M || h === "%") && (lu[f] || ~f.indexOf("adius")))
    return x = B ? a.getBBox()[v ? "width" : "height"] : a[y], kt(M ? o / x * S : o / 100 * x);
  if (d[v ? "width" : "height"] = S + (b ? h : c), p = c !== "rem" && ~f.indexOf("adius") || c === "em" && a.appendChild && !g ? a : a.parentNode, B && (p = (a.ownerSVGElement || {}).parentNode), (!p || p === Uu || !p.appendChild) && (p = Uu.body), U = p._gsap, U && M && U.width && v && U.time === We.time && !U.uncache)
    return kt(o / U.width * S);
  if (M && (f === "height" || f === "width")) {
    var q = a.style[f];
    a.style[f] = S + c, x = a[y], q ? a.style[f] = q : Gu(a, f);
  } else
    (M || h === "%") && !_T[$e(p, "display")] && (d.position = $e(a, "position")), p === a && (d.position = "static"), p.appendChild(_n), x = _n[y], p.removeChild(_n), d.position = "absolute";
  return v && M && (U = mn(p), U.time = We.time, U.width = p[y]), kt(b ? x * o / S : x && o ? S / x * o : 0);
}, tu = function(a, f, r, c) {
  var o;
  return $o || Ho(), f in Yl && f !== "transform" && (f = Yl[f], ~f.indexOf(",") && (f = f.split(",")[0])), lu[f] && f !== "transform" ? (o = Ui(a, c), o = f !== "transformOrigin" ? o[f] : o.svg ? o.origin : Oc($e(a, Ye)) + " " + o.zOrigin + "px") : (o = a.style[f], (!o || o === "auto" || c || ~(o + "").indexOf("calc(")) && (o = Ec[f] && Ec[f](a, f, r) || $e(a, f) || rv(a, f) || (f === "opacity" ? 1 : 0))), r && !~(o + "").trim().indexOf(" ") ? Xu(a, f, o, r) + r : o;
}, mT = function(a, f, r, c) {
  if (!r || r === "none") {
    var o = ba(f, a, 1), h = o && $e(a, o, 1);
    h && h !== r ? (f = o, r = h) : f === "borderColor" && (r = $e(a, "borderTopColor"));
  }
  var d = new He(this._pt, a.style, f, 0, 1, Yv), v = 0, g = 0, y, S, b, M, x, p, U, B, q, j, Z, X;
  if (d.b = r, d.e = c, r += "", c += "", c.substring(0, 6) === "var(--" && (c = $e(a, c.substring(4, c.indexOf(")")))), c === "auto" && (p = a.style[f], a.style[f] = c, c = $e(a, f) || c, p ? a.style[f] = p : Gu(a, f)), y = [r, c], Mv(y), r = y[0], c = y[1], b = r.match(da) || [], X = c.match(da) || [], X.length) {
    for (; S = da.exec(c); )
      U = S[0], q = c.substring(v, S.index), x ? x = (x + 1) % 5 : (q.substr(-5) === "rgba(" || q.substr(-5) === "hsla(") && (x = 1), U !== (p = b[g++] || "") && (M = parseFloat(p) || 0, Z = p.substr((M + "").length), U.charAt(1) === "=" && (U = ma(M, U) + Z), B = parseFloat(U), j = U.substr((B + "").length), v = da.lastIndex - j.length, j || (j = j || Ie.units[f] || Z, v === c.length && (c += j, d.e += j)), Z !== j && (M = Xu(a, f, p, j) || 0), d._pt = {
        _next: d._pt,
        p: q || g === 1 ? q : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: M,
        c: B - M,
        m: x && x < 4 || f === "zIndex" ? Math.round : 0
      });
    d.c = v < c.length ? c.substring(v, c.length) : "";
  } else
    d.r = f === "display" && c === "none" ? Xv : Gv;
  return nv.test(c) && (d.e = 0), this._pt = d, d;
}, km = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, vT = function(a) {
  var f = a.split(" "), r = f[0], c = f[1] || "50%";
  return (r === "top" || r === "bottom" || c === "left" || c === "right") && (a = r, r = c, c = a), f[0] = km[r] || r, f[1] = km[c] || c, f.join(" ");
}, yT = function(a, f) {
  if (f.tween && f.tween._time === f.tween._dur) {
    var r = f.t, c = r.style, o = f.u, h = r._gsap, d, v, g;
    if (o === "all" || o === !0)
      c.cssText = "", v = 1;
    else
      for (o = o.split(","), g = o.length; --g > -1; )
        d = o[g], lu[d] && (v = 1, d = d === "transformOrigin" ? Ye : Lt), Gu(r, d);
    v && (Gu(r, Lt), h && (h.svg && r.removeAttribute("transform"), c.scale = c.rotate = c.translate = "none", Ui(r, 1), h.uncache = 1, Vv(c)));
  }
}, Ec = {
  clearProps: function(a, f, r, c, o) {
    if (o.data !== "isFromStart") {
      var h = a._pt = new He(a._pt, f, r, 0, 0, yT);
      return h.u = c, h.pr = -10, h.tween = o, a._props.push(r), 1;
    }
  }
  /* className feature (about 0.4kb gzipped).
  , className(plugin, target, property, endValue, tween) {
  	let _renderClassName = (ratio, data) => {
  			data.css.render(ratio, data.css);
  			if (!ratio || ratio === 1) {
  				let inline = data.rmv,
  					target = data.t,
  					p;
  				target.setAttribute("class", ratio ? data.e : data.b);
  				for (p in inline) {
  					_removeProperty(target, p);
  				}
  			}
  		},
  		_getAllStyles = (target) => {
  			let styles = {},
  				computed = getComputedStyle(target),
  				p;
  			for (p in computed) {
  				if (isNaN(p) && p !== "cssText" && p !== "length") {
  					styles[p] = computed[p];
  				}
  			}
  			_setDefaults(styles, _parseTransform(target, 1));
  			return styles;
  		},
  		startClassList = target.getAttribute("class"),
  		style = target.style,
  		cssText = style.cssText,
  		cache = target._gsap,
  		classPT = cache.classPT,
  		inlineToRemoveAtEnd = {},
  		data = {t:target, plugin:plugin, rmv:inlineToRemoveAtEnd, b:startClassList, e:(endValue.charAt(1) !== "=") ? endValue : startClassList.replace(new RegExp("(?:\\s|^)" + endValue.substr(2) + "(?![\\w-])"), "") + ((endValue.charAt(0) === "+") ? " " + endValue.substr(2) : "")},
  		changingVars = {},
  		startVars = _getAllStyles(target),
  		transformRelated = /(transform|perspective)/i,
  		endVars, p;
  	if (classPT) {
  		classPT.r(1, classPT.d);
  		_removeLinkedListItem(classPT.d.plugin, classPT, "_pt");
  	}
  	target.setAttribute("class", data.e);
  	endVars = _getAllStyles(target, true);
  	target.setAttribute("class", startClassList);
  	for (p in endVars) {
  		if (endVars[p] !== startVars[p] && !transformRelated.test(p)) {
  			changingVars[p] = endVars[p];
  			if (!style[p] && style[p] !== "0") {
  				inlineToRemoveAtEnd[p] = 1;
  			}
  		}
  	}
  	cache.classPT = plugin._pt = new PropTween(plugin._pt, target, "className", 0, 0, _renderClassName, data, 0, -11);
  	if (style.cssText !== cssText) { //only apply if things change. Otherwise, in cases like a background-image that's pulled dynamically, it could cause a refresh. See https://gsap.com/forums/topic/20368-possible-gsap-bug-switching-classnames-in-chrome/.
  		style.cssText = cssText; //we recorded cssText before we swapped classes and ran _getAllStyles() because in cases when a className tween is overwritten, we remove all the related tweening properties from that class change (otherwise class-specific stuff can't override properties we've directly set on the target's style object due to specificity).
  	}
  	_parseTransform(target, true); //to clear the caching of transforms
  	data.css = new gsap.plugins.css();
  	data.css.init(target, changingVars, tween);
  	plugin._props.push(...data.css._props);
  	return 1;
  }
  */
}, xi = [1, 0, 0, 1, 0, 0], wv = {}, Kv = function(a) {
  return a === "matrix(1, 0, 0, 1, 0, 0)" || a === "none" || !a;
}, $m = function(a) {
  var f = $e(a, Lt);
  return Kv(f) ? xi : f.substr(7).match(uv).map(kt);
}, th = function(a, f) {
  var r = a._gsap || mn(a), c = a.style, o = $m(a), h, d, v, g;
  return r.svg && a.getAttribute("transform") ? (v = a.transform.baseVal.consolidate().matrix, o = [v.a, v.b, v.c, v.d, v.e, v.f], o.join(",") === "1,0,0,1,0,0" ? xi : o) : (o === xi && !a.offsetParent && a !== va && !r.svg && (v = c.display, c.display = "block", h = a.parentNode, (!h || !a.offsetParent && !a.getBoundingClientRect().width) && (g = 1, d = a.nextElementSibling, va.appendChild(a)), o = $m(a), v ? c.display = v : Gu(a, "display"), g && (d ? h.insertBefore(a, d) : h ? h.appendChild(a) : va.removeChild(a))), f && o.length > 6 ? [o[0], o[1], o[4], o[5], o[12], o[13]] : o);
}, Yo = function(a, f, r, c, o, h) {
  var d = a._gsap, v = o || th(a, !0), g = d.xOrigin || 0, y = d.yOrigin || 0, S = d.xOffset || 0, b = d.yOffset || 0, M = v[0], x = v[1], p = v[2], U = v[3], B = v[4], q = v[5], j = f.split(" "), Z = parseFloat(j[0]) || 0, X = parseFloat(j[1]) || 0, J, w, V, G;
  r ? v !== xi && (w = M * U - x * p) && (V = Z * (U / w) + X * (-p / w) + (p * q - U * B) / w, G = Z * (-x / w) + X * (M / w) - (M * q - x * B) / w, Z = V, X = G) : (J = Lv(a), Z = J.x + (~j[0].indexOf("%") ? Z / 100 * J.width : Z), X = J.y + (~(j[1] || j[0]).indexOf("%") ? X / 100 * J.height : X)), c || c !== !1 && d.smooth ? (B = Z - g, q = X - y, d.xOffset = S + (B * M + q * p) - B, d.yOffset = b + (B * x + q * U) - q) : d.xOffset = d.yOffset = 0, d.xOrigin = Z, d.yOrigin = X, d.smooth = !!c, d.origin = f, d.originIsAbsolute = !!r, a.style[Ye] = "0px 0px", h && (Hu(h, d, "xOrigin", g, Z), Hu(h, d, "yOrigin", y, X), Hu(h, d, "xOffset", S, d.xOffset), Hu(h, d, "yOffset", b, d.yOffset)), a.setAttribute("data-svg-origin", Z + " " + X);
}, Ui = function(a, f) {
  var r = a._gsap || new Cv(a);
  if ("x" in r && !f && !r.uncache)
    return r;
  var c = a.style, o = r.scaleX < 0, h = "px", d = "deg", v = getComputedStyle(a), g = $e(a, Ye) || "0", y, S, b, M, x, p, U, B, q, j, Z, X, J, w, V, G, lt, mt, rt, yt, Ot, Ct, Q, W, $, st, zt, Zt, le, dl, Ft, O;
  return y = S = b = p = U = B = q = j = Z = 0, M = x = 1, r.svg = !!(a.getCTM && Zv(a)), v.translate && ((v.translate !== "none" || v.scale !== "none" || v.rotate !== "none") && (c[Lt] = (v.translate !== "none" ? "translate3d(" + (v.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (v.rotate !== "none" ? "rotate(" + v.rotate + ") " : "") + (v.scale !== "none" ? "scale(" + v.scale.split(" ").join(",") + ") " : "") + (v[Lt] !== "none" ? v[Lt] : "")), c.scale = c.rotate = c.translate = "none"), w = th(a, r.svg), r.svg && (r.uncache ? ($ = a.getBBox(), g = r.xOrigin - $.x + "px " + (r.yOrigin - $.y) + "px", W = "") : W = !f && a.getAttribute("data-svg-origin"), Yo(a, W || g, !!W || r.originIsAbsolute, r.smooth !== !1, w)), X = r.xOrigin || 0, J = r.yOrigin || 0, w !== xi && (mt = w[0], rt = w[1], yt = w[2], Ot = w[3], y = Ct = w[4], S = Q = w[5], w.length === 6 ? (M = Math.sqrt(mt * mt + rt * rt), x = Math.sqrt(Ot * Ot + yt * yt), p = mt || rt ? oa(rt, mt) * dn : 0, q = yt || Ot ? oa(yt, Ot) * dn + p : 0, q && (x *= Math.abs(Math.cos(q * ya))), r.svg && (y -= X - (X * mt + J * yt), S -= J - (X * rt + J * Ot))) : (O = w[6], dl = w[7], zt = w[8], Zt = w[9], le = w[10], Ft = w[11], y = w[12], S = w[13], b = w[14], V = oa(O, le), U = V * dn, V && (G = Math.cos(-V), lt = Math.sin(-V), W = Ct * G + zt * lt, $ = Q * G + Zt * lt, st = O * G + le * lt, zt = Ct * -lt + zt * G, Zt = Q * -lt + Zt * G, le = O * -lt + le * G, Ft = dl * -lt + Ft * G, Ct = W, Q = $, O = st), V = oa(-yt, le), B = V * dn, V && (G = Math.cos(-V), lt = Math.sin(-V), W = mt * G - zt * lt, $ = rt * G - Zt * lt, st = yt * G - le * lt, Ft = Ot * lt + Ft * G, mt = W, rt = $, yt = st), V = oa(rt, mt), p = V * dn, V && (G = Math.cos(V), lt = Math.sin(V), W = mt * G + rt * lt, $ = Ct * G + Q * lt, rt = rt * G - mt * lt, Q = Q * G - Ct * lt, mt = W, Ct = $), U && Math.abs(U) + Math.abs(p) > 359.9 && (U = p = 0, B = 180 - B), M = kt(Math.sqrt(mt * mt + rt * rt + yt * yt)), x = kt(Math.sqrt(Q * Q + O * O)), V = oa(Ct, Q), q = Math.abs(V) > 2e-4 ? V * dn : 0, Z = Ft ? 1 / (Ft < 0 ? -Ft : Ft) : 0), r.svg && (W = a.getAttribute("transform"), r.forceCSS = a.setAttribute("transform", "") || !Kv($e(a, Lt)), W && a.setAttribute("transform", W))), Math.abs(q) > 90 && Math.abs(q) < 270 && (o ? (M *= -1, q += p <= 0 ? 180 : -180, p += p <= 0 ? 180 : -180) : (x *= -1, q += q <= 0 ? 180 : -180)), f = f || r.uncache, r.x = y - ((r.xPercent = y && (!f && r.xPercent || (Math.round(a.offsetWidth / 2) === Math.round(-y) ? -50 : 0))) ? a.offsetWidth * r.xPercent / 100 : 0) + h, r.y = S - ((r.yPercent = S && (!f && r.yPercent || (Math.round(a.offsetHeight / 2) === Math.round(-S) ? -50 : 0))) ? a.offsetHeight * r.yPercent / 100 : 0) + h, r.z = b + h, r.scaleX = kt(M), r.scaleY = kt(x), r.rotation = kt(p) + d, r.rotationX = kt(U) + d, r.rotationY = kt(B) + d, r.skewX = q + d, r.skewY = j + d, r.transformPerspective = Z + h, (r.zOrigin = parseFloat(g.split(" ")[2]) || !f && r.zOrigin || 0) && (c[Ye] = Oc(g)), r.xOffset = r.yOffset = 0, r.force3D = Ie.force3D, r.renderTransform = r.svg ? ST : jv ? Jv : gT, r.uncache = 0, r;
}, Oc = function(a) {
  return (a = a.split(" "))[0] + " " + a[1];
}, Eo = function(a, f, r) {
  var c = Se(f);
  return kt(parseFloat(f) + parseFloat(Xu(a, "x", r + "px", c))) + c;
}, gT = function(a, f) {
  f.z = "0px", f.rotationY = f.rotationX = "0deg", f.force3D = 0, Jv(a, f);
}, on = "0deg", Si = "0px", hn = ") ", Jv = function(a, f) {
  var r = f || this, c = r.xPercent, o = r.yPercent, h = r.x, d = r.y, v = r.z, g = r.rotation, y = r.rotationY, S = r.rotationX, b = r.skewX, M = r.skewY, x = r.scaleX, p = r.scaleY, U = r.transformPerspective, B = r.force3D, q = r.target, j = r.zOrigin, Z = "", X = B === "auto" && a && a !== 1 || B === !0;
  if (j && (S !== on || y !== on)) {
    var J = parseFloat(y) * ya, w = Math.sin(J), V = Math.cos(J), G;
    J = parseFloat(S) * ya, G = Math.cos(J), h = Eo(q, h, w * G * -j), d = Eo(q, d, -Math.sin(J) * -j), v = Eo(q, v, V * G * -j + j);
  }
  U !== Si && (Z += "perspective(" + U + hn), (c || o) && (Z += "translate(" + c + "%, " + o + "%) "), (X || h !== Si || d !== Si || v !== Si) && (Z += v !== Si || X ? "translate3d(" + h + ", " + d + ", " + v + ") " : "translate(" + h + ", " + d + hn), g !== on && (Z += "rotate(" + g + hn), y !== on && (Z += "rotateY(" + y + hn), S !== on && (Z += "rotateX(" + S + hn), (b !== on || M !== on) && (Z += "skew(" + b + ", " + M + hn), (x !== 1 || p !== 1) && (Z += "scale(" + x + ", " + p + hn), q.style[Lt] = Z || "translate(0, 0)";
}, ST = function(a, f) {
  var r = f || this, c = r.xPercent, o = r.yPercent, h = r.x, d = r.y, v = r.rotation, g = r.skewX, y = r.skewY, S = r.scaleX, b = r.scaleY, M = r.target, x = r.xOrigin, p = r.yOrigin, U = r.xOffset, B = r.yOffset, q = r.forceCSS, j = parseFloat(h), Z = parseFloat(d), X, J, w, V, G;
  v = parseFloat(v), g = parseFloat(g), y = parseFloat(y), y && (y = parseFloat(y), g += y, v += y), v || g ? (v *= ya, g *= ya, X = Math.cos(v) * S, J = Math.sin(v) * S, w = Math.sin(v - g) * -b, V = Math.cos(v - g) * b, g && (y *= ya, G = Math.tan(g - y), G = Math.sqrt(1 + G * G), w *= G, V *= G, y && (G = Math.tan(y), G = Math.sqrt(1 + G * G), X *= G, J *= G)), X = kt(X), J = kt(J), w = kt(w), V = kt(V)) : (X = S, V = b, J = w = 0), (j && !~(h + "").indexOf("px") || Z && !~(d + "").indexOf("px")) && (j = Xu(M, "x", h, "px"), Z = Xu(M, "y", d, "px")), (x || p || U || B) && (j = kt(j + x - (x * X + p * w) + U), Z = kt(Z + p - (x * J + p * V) + B)), (c || o) && (G = M.getBBox(), j = kt(j + c / 100 * G.width), Z = kt(Z + o / 100 * G.height)), G = "matrix(" + X + "," + J + "," + w + "," + V + "," + j + "," + Z + ")", M.setAttribute("transform", G), q && (M.style[Lt] = G);
}, TT = function(a, f, r, c, o) {
  var h = 360, d = ce(o), v = parseFloat(o) * (d && ~o.indexOf("rad") ? dn : 1), g = v - c, y = c + g + "deg", S, b;
  return d && (S = o.split("_")[1], S === "short" && (g %= h, g !== g % (h / 2) && (g += g < 0 ? h : -h)), S === "cw" && g < 0 ? g = (g + h * wm) % h - ~~(g / h) * h : S === "ccw" && g > 0 && (g = (g - h * wm) % h - ~~(g / h) * h)), a._pt = b = new He(a._pt, f, r, c, g, lT), b.e = y, b.u = "deg", a._props.push(r), b;
}, Im = function(a, f) {
  for (var r in f)
    a[r] = f[r];
  return a;
}, pT = function(a, f, r) {
  var c = Im({}, r._gsap), o = "perspective,force3D,transformOrigin,svgOrigin", h = r.style, d, v, g, y, S, b, M, x;
  c.svg ? (g = r.getAttribute("transform"), r.setAttribute("transform", ""), h[Lt] = f, d = Ui(r, 1), Gu(r, Lt), r.setAttribute("transform", g)) : (g = getComputedStyle(r)[Lt], h[Lt] = f, d = Ui(r, 1), h[Lt] = g);
  for (v in lu)
    g = c[v], y = d[v], g !== y && o.indexOf(v) < 0 && (M = Se(g), x = Se(y), S = M !== x ? Xu(r, v, g, x) : parseFloat(g), b = parseFloat(y), a._pt = new He(a._pt, d, v, S, b - S, xo), a._pt.u = x || 0, a._props.push(v));
  Im(d, c);
};
Ue("padding,margin,Width,Radius", function(m, a) {
  var f = "Top", r = "Right", c = "Bottom", o = "Left", h = (a < 3 ? [f, r, c, o] : [f + o, f + r, c + r, c + o]).map(function(d) {
    return a < 2 ? m + d : "border" + d + m;
  });
  Ec[a > 1 ? "border" + m : m] = function(d, v, g, y, S) {
    var b, M;
    if (arguments.length < 4)
      return b = h.map(function(x) {
        return tu(d, x, g);
      }), M = b.join(" "), M.split(b[0]).length === 5 ? b[0] : M;
    b = (y + "").split(" "), M = {}, h.forEach(function(x, p) {
      return M[x] = b[p] = b[p] || b[(p - 1) / 2 | 0];
    }), d.init(v, M, S);
  };
});
var Fv = {
  name: "css",
  register: Ho,
  targetTest: function(a) {
    return a.style && a.nodeType;
  },
  init: function(a, f, r, c, o) {
    var h = this._props, d = a.style, v = r.vars.startAt, g, y, S, b, M, x, p, U, B, q, j, Z, X, J, w, V, G;
    $o || Ho(), this.styles = this.styles || Qv(a), V = this.styles.props, this.tween = r;
    for (p in f)
      if (p !== "autoRound" && (y = f[p], !(Fe[p] && Rv(p, f, r, c, a, o)))) {
        if (M = typeof y, x = Ec[p], M === "function" && (y = y.call(r, c, a, o), M = typeof y), M === "string" && ~y.indexOf("random(") && (y = Mi(y)), x)
          x(this, a, p, y, r) && (w = 1);
        else if (p.substr(0, 2) === "--")
          g = (getComputedStyle(a).getPropertyValue(p) + "").trim(), y += "", Bu.lastIndex = 0, Bu.test(g) || (U = Se(g), B = Se(y), B ? U !== B && (g = Xu(a, p, g, B) + B) : U && (y += U)), this.add(d, "setProperty", g, y, c, o, 0, 0, p), h.push(p), V.push(p, 0, d[p]);
        else if (M !== "undefined") {
          if (v && p in v ? (g = typeof v[p] == "function" ? v[p].call(r, c, a, o) : v[p], ce(g) && ~g.indexOf("random(") && (g = Mi(g)), Se(g + "") || g === "auto" || (g += Ie.units[p] || Se(tu(a, p)) || ""), (g + "").charAt(1) === "=" && (g = tu(a, p))) : g = tu(a, p), b = parseFloat(g), q = M === "string" && y.charAt(1) === "=" && y.substr(0, 2), q && (y = y.substr(2)), S = parseFloat(y), p in Yl && (p === "autoAlpha" && (b === 1 && tu(a, "visibility") === "hidden" && S && (b = 0), V.push("visibility", 0, d.visibility), Hu(this, d, "visibility", b ? "inherit" : "hidden", S ? "inherit" : "hidden", !S)), p !== "scale" && p !== "transform" && (p = Yl[p], ~p.indexOf(",") && (p = p.split(",")[0]))), j = p in lu, j) {
            if (this.styles.save(p), G = y, M === "string" && y.substring(0, 6) === "var(--") {
              if (y = $e(a, y.substring(4, y.indexOf(")"))), y.substring(0, 5) === "calc(") {
                var lt = a.style.perspective;
                a.style.perspective = y, y = $e(a, "perspective"), lt ? a.style.perspective = lt : Gu(a, "perspective");
              }
              S = parseFloat(y);
            }
            if (Z || (X = a._gsap, X.renderTransform && !f.parseTransform || Ui(a, f.parseTransform), J = f.smoothOrigin !== !1 && X.smooth, Z = this._pt = new He(this._pt, d, Lt, 0, 1, X.renderTransform, X, 0, -1), Z.dep = 1), p === "scale")
              this._pt = new He(this._pt, X, "scaleY", X.scaleY, (q ? ma(X.scaleY, q + S) : S) - X.scaleY || 0, xo), this._pt.u = 0, h.push("scaleY", p), p += "X";
            else if (p === "transformOrigin") {
              V.push(Ye, 0, d[Ye]), y = vT(y), X.svg ? Yo(a, y, 0, J, 0, this) : (B = parseFloat(y.split(" ")[2]) || 0, B !== X.zOrigin && Hu(this, X, "zOrigin", X.zOrigin, B), Hu(this, d, p, Oc(g), Oc(y)));
              continue;
            } else if (p === "svgOrigin") {
              Yo(a, y, 1, J, 0, this);
              continue;
            } else if (p in wv) {
              TT(this, X, p, b, q ? ma(b, q + y) : y);
              continue;
            } else if (p === "smoothOrigin") {
              Hu(this, X, "smooth", X.smooth, y);
              continue;
            } else if (p === "force3D") {
              X[p] = y;
              continue;
            } else if (p === "transform") {
              pT(this, y, a);
              continue;
            }
          } else p in d || (p = ba(p) || p);
          if (j || (S || S === 0) && (b || b === 0) && !eT.test(y) && p in d)
            U = (g + "").substr((b + "").length), S || (S = 0), B = Se(y) || (p in Ie.units ? Ie.units[p] : U), U !== B && (b = Xu(a, p, g, B)), this._pt = new He(this._pt, j ? X : d, p, b, (q ? ma(b, q + S) : S) - b, !j && (B === "px" || p === "zIndex") && f.autoRound !== !1 ? aT : xo), this._pt.u = B || 0, j && G !== y ? (this._pt.b = g, this._pt.e = G, this._pt.r = nT) : U !== B && B !== "%" && (this._pt.b = g, this._pt.r = uT);
          else if (p in d)
            mT.call(this, a, p, g, q ? q + y : y);
          else if (p in a)
            this.add(a, p, g || a[p], q ? q + y : y, c, o);
          else if (p !== "parseTransform") {
            Qo(p, y);
            continue;
          }
          j || (p in d ? V.push(p, 0, d[p]) : typeof a[p] == "function" ? V.push(p, 2, a[p]()) : V.push(p, 1, g || a[p])), h.push(p);
        }
      }
    w && Bv(this);
  },
  render: function(a, f) {
    if (f.tween._time || !Io())
      for (var r = f._pt; r; )
        r.r(a, r.d), r = r._next;
    else
      f.styles.revert();
  },
  get: tu,
  aliases: Yl,
  getSetter: function(a, f, r) {
    var c = Yl[f];
    return c && c.indexOf(",") < 0 && (f = c), f in lu && f !== Ye && (a._gsap.x || tu(a, "x")) ? r && Zm === r ? f === "scale" ? rT : cT : (Zm = r || {}) && (f === "scale" ? sT : oT) : a.style && !Go(a.style[f]) ? iT : ~f.indexOf("-") ? fT : Wo(a, f);
  },
  core: {
    _removeProperty: Gu,
    _getMatrix: th
  }
};
Be.utils.checkPrefix = ba;
Be.core.getStyleSaver = Qv;
(function(m, a, f, r) {
  var c = Ue(m + "," + a + "," + f, function(o) {
    lu[o] = 1;
  });
  Ue(a, function(o) {
    Ie.units[o] = "deg", wv[o] = 1;
  }), Yl[c[13]] = m + "," + a, Ue(r, function(o) {
    var h = o.split(":");
    Yl[h[1]] = c[h[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
Ue("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(m) {
  Ie.units[m] = "px";
});
Be.registerPlugin(Fv);
var Wv = Be.registerPlugin(Fv) || Be;
Wv.core.Tween;
const Pm = {
  Staff: "Take attendance, check cover duties and review your teaching day.",
  Principal: "Track unfinished registers, pending leave and timetable gaps.",
  Parent: "Follow attendance, review homework and download fee receipts.",
  Student: "Check homework, view attendance and open your report card."
};
function bT() {
  const [m, a] = Wg.useState("Staff");
  return /* @__PURE__ */ ha.jsxs("section", { className: "panel guide", children: [
    /* @__PURE__ */ ha.jsx("div", { className: "role-options", role: "group", "aria-label": "Explore the portal", children: Object.keys(Pm).map((f) => /* @__PURE__ */ ha.jsx("button", { type: "button", "aria-pressed": m === f, onClick: () => a(f), children: f }, f)) }),
    /* @__PURE__ */ ha.jsx("span", { "aria-live": "polite", children: Pm[m] }),
    /* @__PURE__ */ ha.jsx("a", { href: document.querySelector(".hero a").href, children: "Open portal →" })
  ] });
}
lS.createRoot(document.getElementById("home-guide")).render(/* @__PURE__ */ ha.jsx(bT, {}));
matchMedia("(prefers-reduced-motion: reduce)").matches || Wv.from(".hero > div", { y: 12, opacity: 0, duration: 0.45, clearProps: "all" });
