// ==UserScript==
// @name         ChessX By Lyrix
// @namespace    http://tampermonkey.net/
// @version      3.1
// @match        https://www.chess.com/*
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      unpkg.com
// @connect      cdn.jsdelivr.net
// ==/UserScript==

// Your settings and the script's own code are at the BOTTOM of this file.
// Above them are bundled libraries: maia3-js (MIT), onnxruntime-web (MIT),
// chess.js (BSD-2-Clause). The Maia 3 model is by CSSLab (AGPL-3.0).
(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // node_modules/onnxruntime-web/dist/ort.wasm.bundle.min.mjs
  var ort_wasm_bundle_min_exports = {};
  __export(ort_wasm_bundle_min_exports, {
    InferenceSession: () => gs,
    LoraAdapter: () => Es,
    TRACE: () => Bn,
    TRACE_EVENT_BEGIN: () => De,
    TRACE_EVENT_END: () => Pe,
    TRACE_FUNC_BEGIN: () => de,
    TRACE_FUNC_END: () => le,
    Tensor: () => pe,
    default: () => Hu,
    env: () => Y,
    registerBackend: () => et
  });
  async function no(r = {}) {
    var t = r, a = !!globalThis.window, u = !!globalThis.WorkerGlobalScope, o = u && self.name?.startsWith("em-pthread");
    t.mountExternalData = (e, n) => {
      e.startsWith("./") && (e = e.substring(2)), (t.$b || (t.$b = /* @__PURE__ */ new Map())).set(e, n);
    }, t.unmountExternalData = () => {
      delete t.$b, delete t.uc, delete t.tc, delete t.vc;
    }, globalThis.SharedArrayBuffer ?? new WebAssembly.Memory({ initial: 0, maximum: 0, shared: true }).buffer.constructor;
    var d, w, c = (e, n) => {
      throw n;
    }, l = "https://www.chess.com/", m = "";
    if (a || u) {
      try {
        m = new URL(".", l).href;
      } catch {
      }
      u && (w = (e) => {
        var n = new XMLHttpRequest();
        return n.open("GET", e, false), n.responseType = "arraybuffer", n.send(null), new Uint8Array(n.response);
      }), d = async (e) => {
        if (G(e)) return new Promise((i, s) => {
          var f = new XMLHttpRequest();
          f.open("GET", e, true), f.responseType = "arraybuffer", f.onload = () => {
            f.status == 200 || f.status == 0 && f.response ? i(f.response) : s(f.status);
          }, f.onerror = s, f.send(null);
        });
        var n = await fetch(e, { credentials: "same-origin" });
        if (n.ok) return n.arrayBuffer();
        throw Error(n.status + " : " + n.url);
      };
    }
    var h, g, y, T, S, U, $ = console.log.bind(console), v = console.error.bind(console), O = $, R = v, C = false, G = (e) => e.startsWith("file://");
    function b() {
      Oe.buffer != H.buffer && ne();
    }
    if (o) {
      let e = function(n) {
        try {
          var i = n.data, s = i.Yb;
          if (s === "load") {
            let f = [];
            self.onmessage = (p) => f.push(p), U = () => {
              postMessage({ Yb: "loaded" });
              for (let p of f) e(p);
              self.onmessage = e;
            };
            for (let p of i.ic) t[p] && !t[p].proxy || (t[p] = (...E) => {
              postMessage({ Yb: "callHandler", hc: p, args: E });
            }, p == "print" && (O = t[p]), p == "printErr" && (R = t[p]));
            Oe = i.nc, ne(), g = i.oc, q(), lt();
          } else if (s === "run") {
            (function(f) {
              var p = (b(), J)[f + 52 >>> 2 >>> 0];
              f = (b(), J)[f + 56 >>> 2 >>> 0], pn(p, p - f), _(p);
            })(i.Xb), Kt(i.Xb, 0, 0, 1, 0, 0), Tr(), Vt(i.Xb), Q ||= true;
            try {
              $o(i.lc, i.bc);
            } catch (f) {
              if (f != "unwind") throw f;
            }
          } else i.target !== "setimmediate" && (s === "checkMailbox" ? Q && ut() : s && (R(`worker: received unknown command ${s}`), R(i)));
        } catch (f) {
          throw un(), f;
        }
      };
      var $s = e, Q = false;
      self.onunhandledrejection = (n) => {
        throw n.reason || n;
      }, self.onmessage = e;
    }
    var H, ue, he, I, J, Re, z, j, Ne, L = false;
    function ne() {
      var e = Oe.buffer;
      t.HEAP8 = H = new Int8Array(e), he = new Int16Array(e), t.HEAPU8 = ue = new Uint8Array(e), new Uint16Array(e), t.HEAP32 = I = new Int32Array(e), t.HEAPU32 = J = new Uint32Array(e), Re = new Float32Array(e), z = new Float64Array(e), j = new BigInt64Array(e), new BigUint64Array(e);
    }
    function Je() {
      L = true, o ? U() : Ie.Wa();
    }
    function oe(e) {
      throw R(e = "Aborted(" + e + ")"), C = true, e = new WebAssembly.RuntimeError(e + ". Build with -sASSERTIONS for more info."), S?.(e), e;
    }
    function we() {
      return { a: { V: Ia, f: Ho, v: zo, e: jo, k: Vo, g: Yo, L: qo, b: Jo, G: Zo, ua: Br, j: Xo, N: Pr, La: xr, qa: Ur, sa: Cr, Ma: Mr, Ja: Rr, Ca: Nr, Ia: Fr, $: kr, ra: Wr, oa: Gr, Ka: $r, pa: Hr, Ra: Ko, Fa: Qo, ma: ta, va: ra, ja: na, X: oa, Ea: Vt, Oa: aa, za: sa, Aa: ia, Ba: ua, xa: Yr, ya: qr, ka: Jr, Ta: ca, Qa: pa, M: ma, Y: ha, Pa: da, F: wa, Na: ba, na: ya, u: fa, H: ga, T: ct, la: Ta, da: Ea, Va: Sa, Ga: Kr, Ha: Qr, ta: V, I: en, wa: tn, _: rn, Da: nn, Z: on, aa: cs, O: as, ba: fs, P: os, w: Ya, d: Da, m: Ba, n: La, q: Ga, ca: ts, E: es, o: Ca, Q: rs, C: ss, J: Qa, ea: Ka, W: xa, z: $a, ga: Ja, R: Xa, ha: qa, y: ja, D: ns, c: _a, r: Ua, i: Pa, Ua: ds, l: Ra, p: Na, s: Ma, t: Fa, x: Ha, S: Va, A: is, K: za, B: us, ia: Wa, U: ka, fa: Za, h: Aa, a: Oe, Sa: ye } };
    }
    async function q() {
      function e(s, f) {
        return Ie = s.exports, Ie = (function() {
          var p = Ie, E = (B) => () => B() >>> 0, A = (B) => (N) => B(N) >>> 0;
          return (p = Object.assign({}, p)).Bb = E(p.Bb), p.Db = A(p.Db), p.Rb = A(p.Rb), p.Sb = E(p.Sb), p.Wb = A(p.Wb), p;
        })(), Ze.push(Ie.Eb), s = Ie, t._OrtInit = s.Xa, t._OrtGetLastError = s.Ya, t._OrtCreateSessionOptions = s.Za, t._OrtAppendExecutionProvider = s._a, t._OrtGetEpDevices = s.$a, t._OrtEpDevice_EpName = s.ab, t._OrtAppendExecutionProviderV2 = s.bb, t._OrtAddFreeDimensionOverride = s.cb, t._OrtAddSessionConfigEntry = s.db, t._OrtReleaseSessionOptions = s.eb, t._OrtCreateSession = s.fb, t._OrtReleaseSession = s.gb, t._OrtGetInputOutputCount = s.hb, t._OrtGetInputOutputMetadata = s.ib, t._OrtFree = s.jb, t._OrtCreateTensor = s.kb, t._OrtGetTensorData = s.lb, t._OrtReleaseTensor = s.mb, t._OrtCreateLoraAdapter = s.nb, t._OrtReleaseLoraAdapter = s.ob, t._OrtCreateRunOptions = s.pb, t._OrtAddRunConfigEntry = s.qb, t._OrtRunOptionsAddActiveLoraAdapter = s.rb, t._OrtReleaseRunOptions = s.sb, t._OrtCreateBinding = s.tb, t._OrtBindInput = s.ub, t._OrtBindOutput = s.vb, t._OrtClearBoundOutputs = s.wb, t._OrtReleaseBinding = s.xb, t._OrtRunWithBinding = s.yb, t._OrtRun = s.zb, t._OrtEndProfiling = s.Ab, dt = s.Bb, an = t._free = s.Cb, sn = t._malloc = s.Db, Kt = s.Gb, un = s.Hb, fn = s.Ib, cn = s.Jb, Qt = s.Kb, dn = s.Lb, ln = s.Mb, P = s.Nb, Ke = s.Ob, pn = s.Pb, _ = s.Qb, er = s.Rb, D = s.Sb, mn = s.Tb, tr = s.Ub, hn = s.Vb, wn = s.Wb, bn = s.Fb, g = f, Ie;
      }
      var n, i = we();
      return t.instantiateWasm ? new Promise((s) => {
        t.instantiateWasm(i, (f, p) => {
          s(e(f, p));
        });
      }) : o ? e(new WebAssembly.Instance(g, we()), g) : (Ne ??= t.locateFile ? t.locateFile ? t.locateFile("ort-wasm-simd-threaded.wasm", m) : m + "ort-wasm-simd-threaded.wasm" : new URL("ort-wasm-simd-threaded.wasm", "https://www.chess.com/").href, n = await (async function(s) {
        var f = Ne;
        if (!h && !G(f)) try {
          var p = fetch(f, { credentials: "same-origin" });
          return await WebAssembly.instantiateStreaming(p, s);
        } catch (E) {
          R(`wasm streaming compile failed: ${E}`), R("falling back to ArrayBuffer instantiation");
        }
        return (async function(E, A) {
          try {
            var B = await (async function(N) {
              if (!h) try {
                var te = await d(N);
                return new Uint8Array(te);
              } catch {
              }
              if (N == Ne && h) N = new Uint8Array(h);
              else {
                if (!w) throw "both async and sync fetching of the wasm failed";
                N = w(N);
              }
              return N;
            })(E);
            return await WebAssembly.instantiate(B, A);
          } catch (N) {
            R(`failed to asynchronously prepare wasm: ${N}`), oe(N);
          }
        })(f, s);
      })(i), e(n.instance, n.module));
    }
    class X {
      name = "ExitStatus";
      constructor(n) {
        this.message = `Program terminated with exit(${n})`, this.status = n;
      }
    }
    var Gt = (e) => {
      e.terminate(), e.onmessage = () => {
      };
    }, Fe = [], be = 0, ve = null, at = (e) => {
      ee.length == 0 && (vr(), Sr(ee[0]));
      var n = ee.pop();
      if (!n) return 6;
      me.push(n), Ae[e.Xb] = n, n.Xb = e.Xb;
      var i = { Yb: "run", lc: e.kc, bc: e.bc, Xb: e.Xb };
      return n.postMessage(i, e.fc), 0;
    }, ae = 0, F = (e, n, ...i) => {
      var s, f = 16 * i.length, p = D(), E = er(f), A = E >>> 3;
      for (s of i) typeof s == "bigint" ? ((b(), j)[A++ >>> 0] = 1n, (b(), j)[A++ >>> 0] = s) : ((b(), j)[A++ >>> 0] = 0n, (b(), z)[A++ >>> 0] = s);
      return e = fn(e, 0, f, E, n), _(p), e;
    };
    function ye(e) {
      if (o) return F(0, 1, e);
      if (y = e, !(0 < ae)) {
        for (var n of me) Gt(n);
        for (n of ee) Gt(n);
        ee = [], me = [], Ae = {}, C = true;
      }
      c(0, new X(e));
    }
    function Z(e) {
      if (o) return F(1, 0, e);
      V(e);
    }
    var V = (e) => {
      if (y = e, o) throw Z(e), "unwind";
      ye(e);
    }, ee = [], me = [], Ze = [], Ae = {}, Er = (e) => {
      var n = e.Xb;
      delete Ae[n], ee.push(e), me.splice(me.indexOf(e), 1), e.Xb = 0, cn(n);
    };
    function Tr() {
      Ze.forEach((e) => e());
    }
    var Sr = (e) => new Promise((n) => {
      e.onmessage = (f) => {
        var p = f.data;
        if (f = p.Yb, p.ac && p.ac != dt()) {
          var E = Ae[p.ac];
          E ? E.postMessage(p, p.fc) : R(`Internal error! Worker sent a message "${f}" to target pthread ${p.ac}, but that thread no longer exists!`);
        } else f === "checkMailbox" ? ut() : f === "spawnThread" ? at(p) : f === "cleanupThread" ? jt(() => {
          Er(Ae[p.mc]);
        }) : f === "loaded" ? (e.loaded = true, n(e)) : p.target === "setimmediate" ? e.postMessage(p) : f === "uncaughtException" ? e.onerror(p.error) : f === "callHandler" ? t[p.hc](...p.args) : f && R(`worker sent an unknown command ${f}`);
      }, e.onerror = (f) => {
        throw R(`worker sent an error! ${f.filename}:${f.lineno}: ${f.message}`), f;
      };
      var i, s = [];
      for (i of []) t.propertyIsEnumerable(i) && s.push(i);
      e.postMessage({ Yb: "load", ic: s, nc: Oe, oc: g });
    });
    function vr() {
      var e = new Worker((() => {
        let n = URL;
        return "https://www.chess.com/" > "file:" && "https://www.chess.com/" < "file;" ? new n("ort.wasm.bundle.min.mjs", "https://www.chess.com/") : new URL("https://www.chess.com/");
      })(), { type: "module", workerData: "em-pthread", name: "em-pthread" });
      ee.push(e);
    }
    var Oe, Ar = [], x = (e) => {
      var n = Ar[e];
      return n || (Ar[e] = n = bn.get(e)), n;
    }, $o = (e, n) => {
      ae = 0, e = x(e)(n), 0 < ae ? y = e : Qt(e);
    }, st = [], it = 0;
    function Ho(e) {
      var n = new $t(e >>>= 0);
      return (b(), H)[n.Zb + 12 >>> 0] == 0 && (Or(n, true), it--), Ir(n, false), st.push(n), wn(e);
    }
    var ke = 0, zo = () => {
      P(0, 0);
      var e = st.pop();
      mn(e.cc), ke = 0;
    };
    function Or(e, n) {
      n = n ? 1 : 0, (b(), H)[e.Zb + 12 >>> 0] = n;
    }
    function Ir(e, n) {
      n = n ? 1 : 0, (b(), H)[e.Zb + 13 >>> 0] = n;
    }
    class $t {
      constructor(n) {
        this.cc = n, this.Zb = n - 24;
      }
    }
    var Ht = (e) => {
      var n = ke;
      if (!n) return Ke(0), 0;
      var i = new $t(n);
      (b(), J)[i.Zb + 16 >>> 2 >>> 0] = n;
      var s = (b(), J)[i.Zb + 4 >>> 2 >>> 0];
      if (!s) return Ke(0), n;
      for (var f of e) {
        if (f === 0 || f === s) break;
        if (hn(f, s, i.Zb + 16)) return Ke(f), n;
      }
      return Ke(s), n;
    };
    function jo() {
      return Ht([]);
    }
    function Vo(e) {
      return Ht([e >>> 0]);
    }
    function Yo(e, n, i, s) {
      return Ht([e >>> 0, n >>> 0, i >>> 0, s >>> 0]);
    }
    var qo = () => {
      var e = st.pop();
      e || oe("no exception to throw");
      var n = e.cc;
      throw (b(), H)[e.Zb + 13 >>> 0] == 0 && (st.push(e), Ir(e, true), Or(e, false), it++), tr(n), ke = n;
    };
    function Jo(e, n, i) {
      var s = new $t(e >>>= 0);
      throw n >>>= 0, i >>>= 0, (b(), J)[s.Zb + 16 >>> 2 >>> 0] = 0, (b(), J)[s.Zb + 4 >>> 2 >>> 0] = n, (b(), J)[s.Zb + 8 >>> 2 >>> 0] = i, tr(e), it++, ke = e;
    }
    var Zo = () => it;
    function Lr(e, n, i, s) {
      return o ? F(2, 1, e, n, i, s) : Br(e, n, i, s);
    }
    function Br(e, n, i, s) {
      if (e >>>= 0, n >>>= 0, i >>>= 0, s >>>= 0, !globalThis.SharedArrayBuffer) return 6;
      var f = [];
      return o && f.length === 0 ? Lr(e, n, i, s) : (e = { kc: i, Xb: e, bc: s, fc: f }, o ? (e.Yb = "spawnThread", postMessage(e, f), 0) : at(e));
    }
    function Xo(e) {
      throw ke ||= e >>> 0, ke;
    }
    var _r = globalThis.TextDecoder && new TextDecoder(), Dr = (e, n = 0, i, s) => {
      var f = n >>>= 0;
      if (i = f + i, s) s = i;
      else {
        for (; e[f] && !(f >= i); ) ++f;
        s = f;
      }
      if (16 < s - n && e.buffer && _r) return _r.decode(e.buffer instanceof ArrayBuffer ? e.subarray(n, s) : e.slice(n, s));
      for (f = ""; n < s; ) if (128 & (i = e[n++])) {
        var p = 63 & e[n++];
        if ((224 & i) == 192) f += String.fromCharCode((31 & i) << 6 | p);
        else {
          var E = 63 & e[n++];
          65536 > (i = (240 & i) == 224 ? (15 & i) << 12 | p << 6 | E : (7 & i) << 18 | p << 12 | E << 6 | 63 & e[n++]) ? f += String.fromCharCode(i) : (i -= 65536, f += String.fromCharCode(55296 | i >> 10, 56320 | 1023 & i));
        }
      } else f += String.fromCharCode(i);
      return f;
    }, zt = (e, n, i) => (e >>>= 0) ? Dr((b(), ue), e, n, i) : "";
    function Pr(e, n, i) {
      return o ? F(3, 1, e, n, i) : 0;
    }
    function xr(e, n) {
      if (o) return F(4, 1, e, n);
    }
    function Ur(e, n) {
      if (o) return F(5, 1, e, n);
    }
    function Cr(e, n, i) {
      if (o) return F(6, 1, e, n, i);
    }
    function Mr(e, n, i) {
      return o ? F(7, 1, e, n, i) : 0;
    }
    function Rr(e, n) {
      if (o) return F(8, 1, e, n);
    }
    function Nr(e, n, i) {
      if (o) return F(9, 1, e, n, i);
    }
    function Fr(e, n, i, s) {
      if (o) return F(10, 1, e, n, i, s);
    }
    function kr(e, n, i, s) {
      if (o) return F(11, 1, e, n, i, s);
    }
    function Wr(e, n, i, s) {
      if (o) return F(12, 1, e, n, i, s);
    }
    function Gr(e) {
      if (o) return F(13, 1, e);
    }
    function $r(e, n) {
      if (o) return F(14, 1, e, n);
    }
    function Hr(e, n, i) {
      if (o) return F(15, 1, e, n, i);
    }
    var Ko = () => oe("");
    function Qo(e) {
      Kt(e >>> 0, !u, 1, !a, 131072, false), Tr();
    }
    var jt = (e) => {
      if (!C) try {
        if (e(), !(0 < ae)) try {
          o ? dt() && Qt(y) : V(y);
        } catch (n) {
          n instanceof X || n == "unwind" || c(0, n);
        }
      } catch (n) {
        n instanceof X || n == "unwind" || c(0, n);
      }
    }, ea = !Atomics.waitAsync || globalThis.navigator?.userAgent && 91 > Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./) || [])[2]);
    function Vt(e) {
      e >>>= 0, ea || (Atomics.waitAsync((b(), I), e >>> 2, e).value.then(ut), e += 128, Atomics.store((b(), I), e >>> 2, 1));
    }
    var ut = () => jt(() => {
      var e = dt();
      e && (Vt(e), ln());
    });
    function ta(e, n) {
      (e >>>= 0) == n >>> 0 ? setTimeout(ut) : o ? postMessage({ ac: e, Yb: "checkMailbox" }) : (e = Ae[e]) && e.postMessage({ Yb: "checkMailbox" });
    }
    var Yt = [];
    function ra(e, n, i, s, f) {
      for (n >>>= 0, f >>>= 0, Yt.length = 0, i = f >>> 3, s = f + s >>> 3; i < s; ) {
        var p;
        p = (b(), j)[i++ >>> 0] ? (b(), j)[i++ >>> 0] : (b(), z)[i++ >>> 0], Yt.push(p);
      }
      return (n ? yn[n] : Oa[e])(...Yt);
    }
    var na = () => {
      ae = 0;
    };
    function oa(e) {
      e >>>= 0, o ? postMessage({ Yb: "cleanupThread", mc: e }) : Er(Ae[e]);
    }
    function aa(e) {
    }
    function sa(e, n) {
      e = -9007199254740992 > e || 9007199254740992 < e ? NaN : Number(e), n >>>= 0, e = new Date(1e3 * e), (b(), I)[n >>> 2 >>> 0] = e.getUTCSeconds(), (b(), I)[n + 4 >>> 2 >>> 0] = e.getUTCMinutes(), (b(), I)[n + 8 >>> 2 >>> 0] = e.getUTCHours(), (b(), I)[n + 12 >>> 2 >>> 0] = e.getUTCDate(), (b(), I)[n + 16 >>> 2 >>> 0] = e.getUTCMonth(), (b(), I)[n + 20 >>> 2 >>> 0] = e.getUTCFullYear() - 1900, (b(), I)[n + 24 >>> 2 >>> 0] = e.getUTCDay(), e = (e.getTime() - Date.UTC(e.getUTCFullYear(), 0, 1, 0, 0, 0, 0)) / 864e5 | 0, (b(), I)[n + 28 >>> 2 >>> 0] = e;
    }
    var zr = (e) => e % 4 == 0 && (e % 100 != 0 || e % 400 == 0), jr = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335], Vr = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
    function ia(e, n) {
      e = -9007199254740992 > e || 9007199254740992 < e ? NaN : Number(e), n >>>= 0, e = new Date(1e3 * e), (b(), I)[n >>> 2 >>> 0] = e.getSeconds(), (b(), I)[n + 4 >>> 2 >>> 0] = e.getMinutes(), (b(), I)[n + 8 >>> 2 >>> 0] = e.getHours(), (b(), I)[n + 12 >>> 2 >>> 0] = e.getDate(), (b(), I)[n + 16 >>> 2 >>> 0] = e.getMonth(), (b(), I)[n + 20 >>> 2 >>> 0] = e.getFullYear() - 1900, (b(), I)[n + 24 >>> 2 >>> 0] = e.getDay();
      var i = (zr(e.getFullYear()) ? jr : Vr)[e.getMonth()] + e.getDate() - 1 | 0;
      (b(), I)[n + 28 >>> 2 >>> 0] = i, (b(), I)[n + 36 >>> 2 >>> 0] = -60 * e.getTimezoneOffset(), i = new Date(e.getFullYear(), 6, 1).getTimezoneOffset();
      var s = new Date(e.getFullYear(), 0, 1).getTimezoneOffset();
      e = 0 | (i != s && e.getTimezoneOffset() == Math.min(s, i)), (b(), I)[n + 32 >>> 2 >>> 0] = e;
    }
    function ua(e) {
      e >>>= 0;
      var n = new Date((b(), I)[e + 20 >>> 2 >>> 0] + 1900, (b(), I)[e + 16 >>> 2 >>> 0], (b(), I)[e + 12 >>> 2 >>> 0], (b(), I)[e + 8 >>> 2 >>> 0], (b(), I)[e + 4 >>> 2 >>> 0], (b(), I)[e >>> 2 >>> 0], 0), i = (b(), I)[e + 32 >>> 2 >>> 0], s = n.getTimezoneOffset(), f = new Date(n.getFullYear(), 6, 1).getTimezoneOffset(), p = new Date(n.getFullYear(), 0, 1).getTimezoneOffset(), E = Math.min(p, f);
      return 0 > i ? (b(), I)[e + 32 >>> 2 >>> 0] = +(f != p && E == s) : 0 < i != (E == s) && (f = Math.max(p, f), n.setTime(n.getTime() + 6e4 * ((0 < i ? E : f) - s))), (b(), I)[e + 24 >>> 2 >>> 0] = n.getDay(), i = (zr(n.getFullYear()) ? jr : Vr)[n.getMonth()] + n.getDate() - 1 | 0, (b(), I)[e + 28 >>> 2 >>> 0] = i, (b(), I)[e >>> 2 >>> 0] = n.getSeconds(), (b(), I)[e + 4 >>> 2 >>> 0] = n.getMinutes(), (b(), I)[e + 8 >>> 2 >>> 0] = n.getHours(), (b(), I)[e + 12 >>> 2 >>> 0] = n.getDate(), (b(), I)[e + 16 >>> 2 >>> 0] = n.getMonth(), (b(), I)[e + 20 >>> 2 >>> 0] = n.getYear(), e = n.getTime(), BigInt(isNaN(e) ? -1 : e / 1e3);
    }
    function Yr(e, n, i, s, f, p, E) {
      return o ? F(16, 1, e, n, i, s, f, p, E) : -52;
    }
    function qr(e, n, i, s, f, p) {
      if (o) return F(17, 1, e, n, i, s, f, p);
    }
    var Xe = {}, fa = () => performance.timeOrigin + performance.now();
    function Jr(e, n) {
      if (o) return F(18, 1, e, n);
      if (Xe[e] && (clearTimeout(Xe[e].id), delete Xe[e]), !n) return 0;
      var i = setTimeout(() => {
        delete Xe[e], jt(() => dn(e, performance.timeOrigin + performance.now()));
      }, n);
      return Xe[e] = { id: i, wc: n }, 0;
    }
    var Be = (e, n, i) => {
      var s = (b(), ue);
      if (n >>>= 0, 0 < i) {
        var f = n;
        i = n + i - 1;
        for (var p = 0; p < e.length; ++p) {
          var E = e.codePointAt(p);
          if (127 >= E) {
            if (n >= i) break;
            s[n++ >>> 0] = E;
          } else if (2047 >= E) {
            if (n + 1 >= i) break;
            s[n++ >>> 0] = 192 | E >> 6, s[n++ >>> 0] = 128 | 63 & E;
          } else if (65535 >= E) {
            if (n + 2 >= i) break;
            s[n++ >>> 0] = 224 | E >> 12, s[n++ >>> 0] = 128 | E >> 6 & 63, s[n++ >>> 0] = 128 | 63 & E;
          } else {
            if (n + 3 >= i) break;
            s[n++ >>> 0] = 240 | E >> 18, s[n++ >>> 0] = 128 | E >> 12 & 63, s[n++ >>> 0] = 128 | E >> 6 & 63, s[n++ >>> 0] = 128 | 63 & E, p++;
          }
        }
        s[n >>> 0] = 0, e = n - f;
      } else e = 0;
      return e;
    };
    function ca(e, n, i, s) {
      e >>>= 0, n >>>= 0, i >>>= 0, s >>>= 0;
      var f = (/* @__PURE__ */ new Date()).getFullYear(), p = new Date(f, 0, 1).getTimezoneOffset();
      f = new Date(f, 6, 1).getTimezoneOffset();
      var E = Math.max(p, f);
      (b(), J)[e >>> 2 >>> 0] = 60 * E, (b(), I)[n >>> 2 >>> 0] = +(p != f), e = (n = (A) => {
        var B = Math.abs(A);
        return `UTC${0 <= A ? "-" : "+"}${String(Math.floor(B / 60)).padStart(2, "0")}${String(B % 60).padStart(2, "0")}`;
      })(p), n = n(f), f < p ? (Be(e, i, 17), Be(n, s, 17)) : (Be(e, s, 17), Be(n, i, 17));
    }
    var da = () => Date.now(), la = 1;
    function pa(e, n, i) {
      if (i >>>= 0, !(0 <= e && 3 >= e)) return 28;
      if (e === 0) e = Date.now();
      else {
        if (!la) return 52;
        e = performance.timeOrigin + performance.now();
      }
      return e = Math.round(1e6 * e), (b(), j)[i >>> 3 >>> 0] = BigInt(e), 0;
    }
    var qt = [];
    function ma(e, n, i) {
      e >>>= 0, n >>>= 0, i >>>= 0, qt.length = 0;
      for (var s; s = (b(), ue)[n++ >>> 0]; ) {
        var f = s != 105;
        i += (f &= s != 112) && i % 8 ? 4 : 0, qt.push(s == 112 ? (b(), J)[i >>> 2 >>> 0] : s == 106 ? (b(), j)[i >>> 3 >>> 0] : s == 105 ? (b(), I)[i >>> 2 >>> 0] : (b(), z)[i >>> 3 >>> 0]), i += f ? 8 : 4;
      }
      return yn[e](...qt);
    }
    var ha = () => {
    };
    function wa(e, n) {
      return R(zt(e >>> 0, n >>> 0));
    }
    var ba = () => {
      throw ae += 1, "unwind";
    };
    function ya() {
      return 4294901760;
    }
    var ga = () => navigator.hardwareConcurrency, _e = {}, Jt = (e) => {
      for (var n = 0, i = 0; i < e.length; ++i) {
        var s = e.charCodeAt(i);
        127 >= s ? n++ : 2047 >= s ? n += 2 : 55296 <= s && 57343 >= s ? (n += 4, ++i) : n += 3;
      }
      return n;
    }, ft = (e) => {
      var n;
      return (n = /\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(e)) ? +n[1] : (n = /:(\d+):\d+(?:\)|$)/.exec(e)) ? 2147483648 | +n[1] : 0;
    }, Zr = (e) => {
      for (var n of e) (e = ft(n)) && (_e[e] = n);
    };
    function Ea() {
      var e = Error().stack.toString().split(`
`);
      return e[0] == "Error" && e.shift(), Zr(e), _e.dc = ft(e[3]), _e.jc = e, _e.dc;
    }
    function ct(e) {
      if (!(e = _e[e >>> 0])) return 0;
      var n;
      if (n = /^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(e)) e = n[1];
      else if (n = /^\s+at (.*) \(.*\)$/.exec(e)) e = n[1];
      else {
        if (!(n = /^(.+?)@/.exec(e))) return 0;
        e = n[1];
      }
      an(ct.ec ?? 0), n = Jt(e) + 1;
      var i = sn(n);
      return i && Be(e, i, n), ct.ec = i, ct.ec;
    }
    function Ta(e) {
      e >>>= 0;
      var n = (b(), ue).length;
      if (e <= n || 4294901760 < e) return false;
      for (var i = 1; 4 >= i; i *= 2) {
        var s = n * (1 + 0.2 / i);
        s = Math.min(s, e + 100663296);
        e: {
          s = (Math.min(4294901760, 65536 * Math.ceil(Math.max(e, s) / 65536)) - Oe.buffer.byteLength + 65535) / 65536 | 0;
          try {
            Oe.grow(s), ne();
            var f = 1;
            break e;
          } catch {
          }
          f = void 0;
        }
        if (f) return true;
      }
      return false;
    }
    function Sa(e, n, i) {
      if (e >>>= 0, n >>>= 0, _e.dc == e) var s = _e.jc;
      else (s = Error().stack.toString().split(`
`))[0] == "Error" && s.shift(), Zr(s);
      for (var f = 3; s[f] && ft(s[f]) != e; ) ++f;
      for (e = 0; e < i && s[e + f]; ++e) (b(), I)[n + 4 * e >>> 2 >>> 0] = ft(s[e + f]);
      return e;
    }
    var Zt, Xt = {}, Xr = () => {
      if (!Zt) {
        var e, n = { USER: "web_user", LOGNAME: "web_user", PATH: "/", PWD: "/", HOME: "/home/web_user", LANG: (globalThis.navigator?.language ?? "C").replace("-", "_") + ".UTF-8", _: "./this.program" };
        for (e in Xt) Xt[e] === void 0 ? delete n[e] : n[e] = Xt[e];
        var i = [];
        for (e in n) i.push(`${e}=${n[e]}`);
        Zt = i;
      }
      return Zt;
    };
    function Kr(e, n) {
      if (o) return F(19, 1, e, n);
      e >>>= 0, n >>>= 0;
      var i, s = 0, f = 0;
      for (i of Xr()) {
        var p = n + s;
        (b(), J)[e + f >>> 2 >>> 0] = p, s += Be(i, p, 1 / 0) + 1, f += 4;
      }
      return 0;
    }
    function Qr(e, n) {
      if (o) return F(20, 1, e, n);
      e >>>= 0, n >>>= 0;
      var i = Xr();
      for (var s of ((b(), J)[e >>> 2 >>> 0] = i.length, e = 0, i)) e += Jt(s) + 1;
      return (b(), J)[n >>> 2 >>> 0] = e, 0;
    }
    function en(e) {
      return o ? F(21, 1, e) : 52;
    }
    function tn(e, n, i, s, f) {
      return o ? F(22, 1, e, n, i, s, f) : 52;
    }
    function rn(e, n, i, s) {
      return o ? F(23, 1, e, n, i, s) : 52;
    }
    function nn(e, n, i, s) {
      return o ? F(24, 1, e, n, i, s) : 70;
    }
    var va = [null, [], []];
    function on(e, n, i, s) {
      if (o) return F(25, 1, e, n, i, s);
      n >>>= 0, i >>>= 0, s >>>= 0;
      for (var f = 0, p = 0; p < i; p++) {
        var E = (b(), J)[n >>> 2 >>> 0], A = (b(), J)[n + 4 >>> 2 >>> 0];
        n += 8;
        for (var B = 0; B < A; B++) {
          var N = e, te = (b(), ue)[E + B >>> 0], ce = va[N];
          te === 0 || te === 10 ? ((N === 1 ? O : R)(Dr(ce)), ce.length = 0) : ce.push(te);
        }
        f += A;
      }
      return (b(), J)[s >>> 2 >>> 0] = f, 0;
    }
    function Aa(e) {
      return e >>> 0;
    }
    o || (function() {
      for (var e = t.numThreads - 1; e--; ) vr();
      Fe.push(async () => {
        var n = (async function() {
          if (!o) return Promise.all(ee.map(Sr));
        })();
        be++, await n, --be == 0 && ve && (n = ve, ve = null, n());
      });
    })(), o || (Oe = new WebAssembly.Memory({ initial: 256, maximum: 65536, shared: true }), ne()), t.wasmBinary && (h = t.wasmBinary), t.stackSave = () => D(), t.stackRestore = (e) => _(e), t.stackAlloc = (e) => er(e), t.setValue = function(e, n, i = "i8") {
      switch (i.endsWith("*") && (i = "*"), i) {
        case "i1":
        case "i8":
          (b(), H)[e >>> 0] = n;
          break;
        case "i16":
          (b(), he)[e >>> 1 >>> 0] = n;
          break;
        case "i32":
          (b(), I)[e >>> 2 >>> 0] = n;
          break;
        case "i64":
          (b(), j)[e >>> 3 >>> 0] = BigInt(n);
          break;
        case "float":
          (b(), Re)[e >>> 2 >>> 0] = n;
          break;
        case "double":
          (b(), z)[e >>> 3 >>> 0] = n;
          break;
        case "*":
          (b(), J)[e >>> 2 >>> 0] = n;
          break;
        default:
          oe(`invalid type for setValue: ${i}`);
      }
    }, t.getValue = function(e, n = "i8") {
      switch (n.endsWith("*") && (n = "*"), n) {
        case "i1":
        case "i8":
          return (b(), H)[e >>> 0];
        case "i16":
          return (b(), he)[e >>> 1 >>> 0];
        case "i32":
          return (b(), I)[e >>> 2 >>> 0];
        case "i64":
          return (b(), j)[e >>> 3 >>> 0];
        case "float":
          return (b(), Re)[e >>> 2 >>> 0];
        case "double":
          return (b(), z)[e >>> 3 >>> 0];
        case "*":
          return (b(), J)[e >>> 2 >>> 0];
        default:
          oe(`invalid type for getValue: ${n}`);
      }
    }, t.UTF8ToString = zt, t.stringToUTF8 = Be, t.lengthBytesUTF8 = Jt;
    var dt, an, sn, Kt, un, fn, cn, Qt, dn, ln, P, Ke, pn, _, er, D, mn, tr, hn, wn, bn, Ie, Oa = [ye, Z, Lr, Pr, xr, Ur, Cr, Mr, Rr, Nr, Fr, kr, Wr, Gr, $r, Hr, Yr, qr, Jr, Kr, Qr, en, tn, rn, nn, on], yn = { 1078380: (e, n, i, s, f) => {
      if (t === void 0 || !t.$b) return 1;
      if ((e = zt(Number(e >>> 0))).startsWith("./") && (e = e.substring(2)), !(e = t.$b.get(e))) return 2;
      if (n = Number(n >>> 0), i = Number(i >>> 0), s = Number(s >>> 0), n + i > e.byteLength) return 3;
      try {
        let p = e.subarray(n, n + i);
        switch (f) {
          case 0:
            (b(), ue).set(p, s >>> 0);
            break;
          case 1:
            t.pc ? t.pc(s, p) : t.sc(s, p);
            break;
          default:
            return 4;
        }
        return 0;
      } catch {
        return 4;
      }
    }, 1079204: () => typeof navigator < "u" && navigator.qc ? 1 : 0, 1079276: () => typeof wasmOffsetConverter < "u" };
    function Ia() {
      return typeof wasmOffsetConverter < "u";
    }
    function La(e, n, i, s) {
      var f = D();
      try {
        return x(e)(n, i, s);
      } catch (p) {
        if (_(f), p !== p + 0) throw p;
        P(1, 0);
      }
    }
    function Ba(e, n, i) {
      var s = D();
      try {
        return x(e)(n, i);
      } catch (f) {
        if (_(s), f !== f + 0) throw f;
        P(1, 0);
      }
    }
    function _a(e) {
      var n = D();
      try {
        x(e)();
      } catch (i) {
        if (_(n), i !== i + 0) throw i;
        P(1, 0);
      }
    }
    function Da(e, n) {
      var i = D();
      try {
        return x(e)(n);
      } catch (s) {
        if (_(i), s !== s + 0) throw s;
        P(1, 0);
      }
    }
    function Pa(e, n, i) {
      var s = D();
      try {
        x(e)(n, i);
      } catch (f) {
        if (_(s), f !== f + 0) throw f;
        P(1, 0);
      }
    }
    function xa(e, n, i, s) {
      var f = D();
      try {
        return x(e)(n, i, s);
      } catch (p) {
        if (_(f), p !== p + 0) throw p;
        P(1, 0);
      }
    }
    function Ua(e, n) {
      var i = D();
      try {
        x(e)(n);
      } catch (s) {
        if (_(i), s !== s + 0) throw s;
        P(1, 0);
      }
    }
    function Ca(e, n, i, s, f, p, E) {
      var A = D();
      try {
        return x(e)(n, i, s, f, p, E);
      } catch (B) {
        if (_(A), B !== B + 0) throw B;
        P(1, 0);
      }
    }
    function Ma(e, n, i, s, f, p) {
      var E = D();
      try {
        x(e)(n, i, s, f, p);
      } catch (A) {
        if (_(E), A !== A + 0) throw A;
        P(1, 0);
      }
    }
    function Ra(e, n, i, s) {
      var f = D();
      try {
        x(e)(n, i, s);
      } catch (p) {
        if (_(f), p !== p + 0) throw p;
        P(1, 0);
      }
    }
    function Na(e, n, i, s, f) {
      var p = D();
      try {
        x(e)(n, i, s, f);
      } catch (E) {
        if (_(p), E !== E + 0) throw E;
        P(1, 0);
      }
    }
    function Fa(e, n, i, s, f, p, E) {
      var A = D();
      try {
        x(e)(n, i, s, f, p, E);
      } catch (B) {
        if (_(A), B !== B + 0) throw B;
        P(1, 0);
      }
    }
    function ka(e, n, i, s, f, p, E) {
      var A = D();
      try {
        x(e)(n, i, s, f, p, E);
      } catch (B) {
        if (_(A), B !== B + 0) throw B;
        P(1, 0);
      }
    }
    function Wa(e, n, i, s, f, p, E, A) {
      var B = D();
      try {
        x(e)(n, i, s, f, p, E, A);
      } catch (N) {
        if (_(B), N !== N + 0) throw N;
        P(1, 0);
      }
    }
    function Ga(e, n, i, s, f) {
      var p = D();
      try {
        return x(e)(n, i, s, f);
      } catch (E) {
        if (_(p), E !== E + 0) throw E;
        P(1, 0);
      }
    }
    function $a(e, n, i) {
      var s = D();
      try {
        return x(e)(n, i);
      } catch (f) {
        if (_(s), f !== f + 0) throw f;
        P(1, 0);
      }
    }
    function Ha(e, n, i, s, f, p, E, A) {
      var B = D();
      try {
        x(e)(n, i, s, f, p, E, A);
      } catch (N) {
        if (_(B), N !== N + 0) throw N;
        P(1, 0);
      }
    }
    function za(e, n, i, s, f, p, E, A, B, N, te, ce) {
      var ge = D();
      try {
        x(e)(n, i, s, f, p, E, A, B, N, te, ce);
      } catch (Ee) {
        if (_(ge), Ee !== Ee + 0) throw Ee;
        P(1, 0);
      }
    }
    function ja(e, n, i) {
      var s = D();
      try {
        return x(e)(n, i);
      } catch (f) {
        if (_(s), f !== f + 0) throw f;
        return P(1, 0), 0n;
      }
    }
    function Va(e, n, i, s, f, p, E, A, B) {
      var N = D();
      try {
        x(e)(n, i, s, f, p, E, A, B);
      } catch (te) {
        if (_(N), te !== te + 0) throw te;
        P(1, 0);
      }
    }
    function Ya(e) {
      var n = D();
      try {
        return x(e)();
      } catch (i) {
        if (_(n), i !== i + 0) throw i;
        P(1, 0);
      }
    }
    function qa(e, n) {
      var i = D();
      try {
        return x(e)(n);
      } catch (s) {
        if (_(i), s !== s + 0) throw s;
        return P(1, 0), 0n;
      }
    }
    function Ja(e, n, i, s) {
      var f = D();
      try {
        return x(e)(n, i, s);
      } catch (p) {
        if (_(f), p !== p + 0) throw p;
        P(1, 0);
      }
    }
    function Za(e, n, i, s, f, p, E) {
      var A = D();
      try {
        x(e)(n, i, s, f, p, E);
      } catch (B) {
        if (_(A), B !== B + 0) throw B;
        P(1, 0);
      }
    }
    function Xa(e) {
      var n = D();
      try {
        return x(e)();
      } catch (i) {
        if (_(n), i !== i + 0) throw i;
        return P(1, 0), 0n;
      }
    }
    function Ka(e, n, i, s, f) {
      var p = D();
      try {
        return x(e)(n, i, s, f);
      } catch (E) {
        if (_(p), E !== E + 0) throw E;
        P(1, 0);
      }
    }
    function Qa(e, n, i, s, f, p) {
      var E = D();
      try {
        return x(e)(n, i, s, f, p);
      } catch (A) {
        if (_(E), A !== A + 0) throw A;
        P(1, 0);
      }
    }
    function es(e, n, i, s, f, p) {
      var E = D();
      try {
        return x(e)(n, i, s, f, p);
      } catch (A) {
        if (_(E), A !== A + 0) throw A;
        P(1, 0);
      }
    }
    function ts(e, n, i, s, f, p) {
      var E = D();
      try {
        return x(e)(n, i, s, f, p);
      } catch (A) {
        if (_(E), A !== A + 0) throw A;
        P(1, 0);
      }
    }
    function rs(e, n, i, s, f, p, E, A) {
      var B = D();
      try {
        return x(e)(n, i, s, f, p, E, A);
      } catch (N) {
        if (_(B), N !== N + 0) throw N;
        P(1, 0);
      }
    }
    function ns(e, n, i, s, f) {
      var p = D();
      try {
        return x(e)(n, i, s, f);
      } catch (E) {
        if (_(p), E !== E + 0) throw E;
        return P(1, 0), 0n;
      }
    }
    function os(e, n, i, s) {
      var f = D();
      try {
        return x(e)(n, i, s);
      } catch (p) {
        if (_(f), p !== p + 0) throw p;
        P(1, 0);
      }
    }
    function as(e, n, i, s) {
      var f = D();
      try {
        return x(e)(n, i, s);
      } catch (p) {
        if (_(f), p !== p + 0) throw p;
        P(1, 0);
      }
    }
    function ss(e, n, i, s, f, p, E, A, B, N, te, ce) {
      var ge = D();
      try {
        return x(e)(n, i, s, f, p, E, A, B, N, te, ce);
      } catch (Ee) {
        if (_(ge), Ee !== Ee + 0) throw Ee;
        P(1, 0);
      }
    }
    function is(e, n, i, s, f, p, E, A, B, N, te) {
      var ce = D();
      try {
        x(e)(n, i, s, f, p, E, A, B, N, te);
      } catch (ge) {
        if (_(ce), ge !== ge + 0) throw ge;
        P(1, 0);
      }
    }
    function us(e, n, i, s, f, p, E, A, B, N, te, ce, ge, Ee, ls, ps) {
      var ms = D();
      try {
        x(e)(n, i, s, f, p, E, A, B, N, te, ce, ge, Ee, ls, ps);
      } catch (rr) {
        if (_(ms), rr !== rr + 0) throw rr;
        P(1, 0);
      }
    }
    function fs(e, n, i) {
      var s = D();
      try {
        return x(e)(n, i);
      } catch (f) {
        if (_(s), f !== f + 0) throw f;
        P(1, 0);
      }
    }
    function cs(e, n, i) {
      var s = D();
      try {
        return x(e)(n, i);
      } catch (f) {
        if (_(s), f !== f + 0) throw f;
        P(1, 0);
      }
    }
    function ds(e, n, i, s) {
      var f = D();
      try {
        x(e)(n, i, s);
      } catch (p) {
        if (_(f), p !== p + 0) throw p;
        P(1, 0);
      }
    }
    function lt() {
      if (0 < be) ve = lt;
      else if (o) T?.(t), Je();
      else {
        for (var e = Fe; 0 < e.length; ) e.shift()(t);
        0 < be ? ve = lt : (t.calledRun = true, C || (Je(), T?.(t)));
      }
    }
    return o || (Ie = await q(), lt()), t.PTR_SIZE = 4, L ? t : new Promise((e, n) => {
      T = e, S = n;
    });
  }
  var nr, hs, ws, bs, or, M, pt, ys, ar, Qe, Le, gn, et, En, Tn, Sn, mt, vn, An, On, In, K, sr, Y, Ln, Bn, _n, de, le, De, Pe, ht, We, ir, Dn, Pn, xn, ur, Un, Cn, Mn, Rn, Nn, Fn, xe, tt, kn, Wn, Gn, $n, Hn, zn, re, wt, pe, fr, bt, jn, gs, Vn, Es, Yn, qn, Jn, Zn, Xn, cr, Te, yt, to, Qn, eo, Ts, ro, oo, Ss, vs, ao, uo, pr, As, se, fo, lr, Os, Is, co, Ls, so, lo, io, po, gt, mr, hr, Bt, mo, Bs, _s, Ds, Et, k, Ue, ie, nt, W, _t, ho, wo, Ps, xs, Us, Ge, Cs, bo, yo, $e, Dt, He, go, Eo, Pt, xt, To, wr, Me, Ut, Ms, Tt, St, je, Rs, So, rt, vt, At, Ct, Ns, ze, Ao, Oo, vo, Ot, It, Lt, dr, Se, fe, ot, Rt, Nt, Mt, br, yr, Ve, Ye, ks, Io, Lo, Bo, _o, Do, Po, xo, Uo, Co, Ft, qe, gr, Mo, Ws, kt, Ro, No, Fo, Wo, ko, Wt, Gs, Go, Kn, Hu;
  var init_ort_wasm_bundle_min = __esm({
    "node_modules/onnxruntime-web/dist/ort.wasm.bundle.min.mjs"() {
      nr = Object.defineProperty;
      hs = Object.getOwnPropertyDescriptor;
      ws = Object.getOwnPropertyNames;
      bs = Object.prototype.hasOwnProperty;
      or = ((r) => typeof __require < "u" ? __require : typeof Proxy < "u" ? new Proxy(r, { get: (t, a) => (typeof __require < "u" ? __require : t)[a] }) : r)(function(r) {
        if (typeof __require < "u") return __require.apply(this, arguments);
        throw Error('Dynamic require of "' + r + '" is not supported');
      });
      M = (r, t, a) => () => {
        if (a) throw a[0];
        try {
          return r && (t = r(r = 0)), t;
        } catch (u) {
          throw a = [u], u;
        }
      };
      pt = (r, t) => {
        for (var a in t) nr(r, a, { get: t[a], enumerable: true });
      };
      ys = (r, t, a, u) => {
        if (t && typeof t == "object" || typeof t == "function") for (let o of ws(t)) !bs.call(r, o) && o !== a && nr(r, o, { get: () => t[o], enumerable: !(u = hs(t, o)) || u.enumerable });
        return r;
      };
      ar = (r) => ys(nr({}, "__esModule", { value: true }), r);
      mt = M(() => {
        "use strict";
        Qe = /* @__PURE__ */ new Map(), Le = [], gn = /* @__PURE__ */ new WeakMap(), et = (r, t, a) => {
          if (t && typeof t.init == "function" && typeof t.createInferenceSessionHandler == "function") {
            let u = Qe.get(r);
            if (u === void 0) Qe.set(r, { backend: t, priority: a });
            else {
              if (u.priority > a) return;
              if (u.priority === a && u.backend !== t) throw new Error(`cannot register backend "${r}" using priority ${a}`);
            }
            if (a >= 0) {
              let o = Le.indexOf(r);
              o !== -1 && Le.splice(o, 1);
              for (let d = 0; d < Le.length; d++) if (Qe.get(Le[d]).priority <= a) {
                Le.splice(d, 0, r);
                return;
              }
              Le.push(r);
            }
            return;
          }
          throw new TypeError("not a valid backend");
        }, En = async (r) => {
          let t = Qe.get(r);
          if (!t) return "backend not found.";
          if (t.initialized) return t.backend;
          if (t.aborted) return t.error;
          {
            let a = !!t.initPromise;
            try {
              if (!a) {
                let u = t.backend, o = gn.get(u);
                t.initPromise = o ? o.then(async () => u.init(r), async () => u.init(r)) : u.init(r), gn.set(u, t.initPromise);
              }
              return await t.initPromise, t.initialized = true, t.backend;
            } catch (u) {
              return a || (t.error = `${u}`, t.aborted = true), t.error;
            } finally {
              delete t.initPromise;
            }
          }
        }, Tn = async (r) => {
          let t = r.executionProviders || [], a = t.map((l) => typeof l == "string" ? l : l.name), u = a.length === 0 ? Le : a, o, d = [], w = /* @__PURE__ */ new Set();
          for (let l of u) {
            let m = await En(l);
            typeof m == "string" ? d.push({ name: l, err: m }) : (o || (o = m), o === m && w.add(l));
          }
          if (!o) throw new Error(`no available backend found. ERR: ${d.map((l) => `[${l.name}] ${l.err}`).join(", ")}`);
          for (let { name: l, err: m } of d) a.includes(l) && console.warn(`removing requested execution provider "${l}" from session options because it is not available: ${m}`);
          let c = t.filter((l) => w.has(typeof l == "string" ? l : l.name));
          return [o, new Proxy(r, { get: (l, m) => m === "executionProviders" ? c : Reflect.get(l, m) })];
        }, Sn = async () => {
          let r = [];
          for (let a of Le) {
            if (typeof Qe.get(a).backend.createLoraAdapterHandler != "function") continue;
            let u = await En(a);
            if (typeof u != "string") return u;
            r.push({ name: a, err: u });
          }
          let t = r.length === 0 ? "" : ` ERR: ${r.map((a) => `[${a.name}] ${a.err}`).join(", ")}`;
          throw new Error(`no available backend supports LoRA adapters.${t}`);
        };
      });
      vn = M(() => {
        "use strict";
        mt();
      });
      On = M(() => {
        "use strict";
        An = "1.31.1";
      });
      sr = M(() => {
        "use strict";
        On();
        In = "warning", K = { wasm: {}, webgl: {}, webgpu: {}, versions: { common: An }, set logLevel(r) {
          if (r !== void 0) {
            if (typeof r != "string" || ["verbose", "info", "warning", "error", "fatal"].indexOf(r) === -1) throw new Error(`Unsupported logging level: ${r}`);
            In = r;
          }
        }, get logLevel() {
          return In;
        } };
        Object.defineProperty(K, "logLevel", { enumerable: true });
      });
      Ln = M(() => {
        "use strict";
        sr();
        Y = K;
      });
      ht = M(() => {
        "use strict";
        sr();
        Bn = (r, t) => {
          (typeof K.trace > "u" ? !K.wasm.trace : !K.trace) || console.timeStamp(`${r}::ORT::${t}`);
        }, _n = (r, t) => {
          let a = new Error().stack?.split(/\r\n|\r|\n/g) || [], u = false;
          for (let o = 0; o < a.length; o++) {
            if (u && !a[o].includes("TRACE_FUNC")) {
              let d = `FUNC_${r}::${a[o].trim().split(" ")[1]}`;
              t && (d += `::${t}`), Bn("CPU", d);
              return;
            }
            a[o].includes("TRACE_FUNC") && (u = true);
          }
        }, de = (r) => {
          (typeof K.trace > "u" ? !K.wasm.trace : !K.trace) || _n("BEGIN", r);
        }, le = (r) => {
          (typeof K.trace > "u" ? !K.wasm.trace : !K.trace) || _n("END", r);
        }, De = (r) => {
          (typeof K.trace > "u" ? !K.wasm.trace : !K.trace) || console.time(`ORT::${r}`);
        }, Pe = (r) => {
          (typeof K.trace > "u" ? !K.wasm.trace : !K.trace) || console.timeEnd(`ORT::${r}`);
        };
      });
      ir = M(() => {
        "use strict";
        mt();
        ht();
        We = class r {
          constructor(t, a) {
            this.backend = t, this.handler = a;
          }
          static async create(t) {
            if (de(), typeof t != "string" && !(t instanceof Uint8Array)) throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");
            let a = await Sn(), u = await a.createLoraAdapterHandler(t);
            return le(), new r(a, u);
          }
          async release() {
            return this.handler.dispose();
          }
        };
      });
      xn = M(() => {
        "use strict";
        Dn = (r, t) => {
          let a = typeof document < "u" ? document.createElement("canvas") : new OffscreenCanvas(1, 1);
          a.width = r.dims[3], a.height = r.dims[2];
          let u = a.getContext("2d");
          if (u != null) {
            let o, d;
            t?.tensorLayout !== void 0 && t.tensorLayout === "NHWC" ? (o = r.dims[2], d = r.dims[3]) : (o = r.dims[3], d = r.dims[2]);
            let w = t?.format !== void 0 ? t.format : "RGB", c = t?.norm, l, m;
            c === void 0 || c.mean === void 0 ? l = [255, 255, 255, 255] : typeof c.mean == "number" ? l = [c.mean, c.mean, c.mean, c.mean] : (l = [c.mean[0], c.mean[1], c.mean[2], 0], c.mean[3] !== void 0 && (l[3] = c.mean[3])), c === void 0 || c.bias === void 0 ? m = [0, 0, 0, 0] : typeof c.bias == "number" ? m = [c.bias, c.bias, c.bias, c.bias] : (m = [c.bias[0], c.bias[1], c.bias[2], 0], c.bias[3] !== void 0 && (m[3] = c.bias[3]));
            let h = d * o, g = 0, y = h, T = h * 2, S = -1;
            w === "RGBA" ? (g = 0, y = h, T = h * 2, S = h * 3) : w === "RGB" ? (g = 0, y = h, T = h * 2) : w === "RBG" && (g = 0, T = h, y = h * 2);
            for (let U = 0; U < d; U++) for (let $ = 0; $ < o; $++) {
              let v = (r.data[g++] - m[0]) * l[0], O = (r.data[y++] - m[1]) * l[1], R = (r.data[T++] - m[2]) * l[2], C = S === -1 ? 255 : (r.data[S++] - m[3]) * l[3];
              u.fillStyle = "rgba(" + v + "," + O + "," + R + "," + C + ")", u.fillRect($, U, 1, 1);
            }
            if ("toDataURL" in a) return a.toDataURL();
            throw new Error("toDataURL is not supported");
          } else throw new Error("Can not access image data");
        }, Pn = (r, t) => {
          let a = typeof document < "u" ? document.createElement("canvas").getContext("2d") : new OffscreenCanvas(1, 1).getContext("2d"), u;
          if (a != null) {
            let o, d, w;
            t?.tensorLayout !== void 0 && t.tensorLayout === "NHWC" ? (o = r.dims[2], d = r.dims[1], w = r.dims[3]) : (o = r.dims[3], d = r.dims[2], w = r.dims[1]);
            let c = t !== void 0 && t.format !== void 0 ? t.format : "RGB", l = t?.norm, m, h;
            l === void 0 || l.mean === void 0 ? m = [255, 255, 255, 255] : typeof l.mean == "number" ? m = [l.mean, l.mean, l.mean, l.mean] : (m = [l.mean[0], l.mean[1], l.mean[2], 255], l.mean[3] !== void 0 && (m[3] = l.mean[3])), l === void 0 || l.bias === void 0 ? h = [0, 0, 0, 0] : typeof l.bias == "number" ? h = [l.bias, l.bias, l.bias, l.bias] : (h = [l.bias[0], l.bias[1], l.bias[2], 0], l.bias[3] !== void 0 && (h[3] = l.bias[3]));
            let g = d * o;
            if (t !== void 0 && (t.format !== void 0 && w === 4 && t.format !== "RGBA" || w === 3 && t.format !== "RGB" && t.format !== "BGR")) throw new Error("Tensor format doesn't match input tensor dims");
            let y = 4, T = 0, S = 1, U = 2, $ = 3, v = 0, O = g, R = g * 2, C = -1;
            c === "RGBA" ? (v = 0, O = g, R = g * 2, C = g * 3) : c === "RGB" ? (v = 0, O = g, R = g * 2) : c === "RBG" && (v = 0, R = g, O = g * 2), u = a.createImageData(o, d);
            for (let G = 0; G < d * o; T += y, S += y, U += y, $ += y, G++) u.data[T] = (r.data[v++] - h[0]) * m[0], u.data[S] = (r.data[O++] - h[1]) * m[1], u.data[U] = (r.data[R++] - h[2]) * m[2], u.data[$] = C === -1 ? 255 : (r.data[C++] - h[3]) * m[3];
          } else throw new Error("Can not access image data");
          return u;
        };
      });
      Fn = M(() => {
        "use strict";
        wt();
        ur = (r, t) => {
          if (r === void 0) throw new Error("Image buffer must be defined");
          if (t.height === void 0 || t.width === void 0) throw new Error("Image height and width must be defined");
          if (t.tensorLayout === "NHWC") throw new Error("NHWC Tensor layout is not supported yet");
          let { height: a, width: u } = t, o = t.norm ?? { mean: 255, bias: 0 }, d, w;
          typeof o.mean == "number" ? d = [o.mean, o.mean, o.mean, o.mean] : d = [o.mean[0], o.mean[1], o.mean[2], o.mean[3] ?? 255], typeof o.bias == "number" ? w = [o.bias, o.bias, o.bias, o.bias] : w = [o.bias[0], o.bias[1], o.bias[2], o.bias[3] ?? 0];
          let c = t.format !== void 0 ? t.format : "RGBA", l = t.tensorFormat !== void 0 && t.tensorFormat !== void 0 ? t.tensorFormat : "RGB", m = a * u, h = l === "RGBA" ? new Float32Array(m * 4) : new Float32Array(m * 3), g = 4, y = 0, T = 1, S = 2, U = 3, $ = 0, v = m, O = m * 2, R = -1;
          c === "RGB" && (g = 3, y = 0, T = 1, S = 2, U = -1), l === "RGBA" ? R = m * 3 : l === "RBG" ? ($ = 0, O = m, v = m * 2) : l === "BGR" && (O = 0, v = m, $ = m * 2);
          for (let G = 0; G < m; G++, y += g, S += g, T += g, U += g) h[$++] = (r[y] + w[0]) / d[0], h[v++] = (r[T] + w[1]) / d[1], h[O++] = (r[S] + w[2]) / d[2], R !== -1 && U !== -1 && (h[R++] = (r[U] + w[3]) / d[3]);
          return l === "RGBA" ? new re("float32", h, [1, 4, a, u]) : new re("float32", h, [1, 3, a, u]);
        }, Un = async (r, t) => {
          let a = typeof HTMLImageElement < "u" && r instanceof HTMLImageElement, u = typeof ImageData < "u" && r instanceof ImageData, o = typeof ImageBitmap < "u" && r instanceof ImageBitmap, d = typeof r == "string", w, c = t ?? {}, l = () => {
            if (typeof document < "u") return document.createElement("canvas");
            if (typeof OffscreenCanvas < "u") return new OffscreenCanvas(1, 1);
            throw new Error("Canvas is not supported");
          }, m = (h) => typeof HTMLCanvasElement < "u" && h instanceof HTMLCanvasElement || h instanceof OffscreenCanvas ? h.getContext("2d") : null;
          if (a) {
            let h = l();
            h.width = r.width, h.height = r.height;
            let g = m(h);
            if (g != null) {
              let y = r.height, T = r.width;
              if (t !== void 0 && t.resizedHeight !== void 0 && t.resizedWidth !== void 0 && (y = t.resizedHeight, T = t.resizedWidth), t !== void 0) {
                if (c = t, t.tensorFormat !== void 0) throw new Error("Image input config format must be RGBA for HTMLImageElement");
                c.tensorFormat = "RGBA", c.height = y, c.width = T;
              } else c.tensorFormat = "RGBA", c.height = y, c.width = T;
              g.drawImage(r, 0, 0), w = g.getImageData(0, 0, T, y).data;
            } else throw new Error("Can not access image data");
          } else if (u) {
            let h, g;
            if (t !== void 0 && t.resizedWidth !== void 0 && t.resizedHeight !== void 0 ? (h = t.resizedHeight, g = t.resizedWidth) : (h = r.height, g = r.width), t !== void 0 && (c = t), c.format = "RGBA", c.height = h, c.width = g, t !== void 0) {
              let y = l();
              y.width = g, y.height = h;
              let T = m(y);
              if (T != null) T.putImageData(r, 0, 0), w = T.getImageData(0, 0, g, h).data;
              else throw new Error("Can not access image data");
            } else w = r.data;
          } else if (o) {
            if (t === void 0) throw new Error("Please provide image config with format for Imagebitmap");
            let h = l();
            h.width = r.width, h.height = r.height;
            let g = m(h);
            if (g != null) {
              let y = r.height, T = r.width;
              return g.drawImage(r, 0, 0, T, y), w = g.getImageData(0, 0, T, y).data, c.height = y, c.width = T, ur(w, c);
            } else throw new Error("Can not access image data");
          } else {
            if (d) return new Promise((h, g) => {
              let y = l(), T = m(y);
              if (!r || !T) return g();
              let S = new Image();
              S.crossOrigin = "Anonymous", S.src = r, S.onload = () => {
                y.width = S.width, y.height = S.height, T.drawImage(S, 0, 0, y.width, y.height);
                let U = T.getImageData(0, 0, y.width, y.height);
                c.height = y.height, c.width = y.width, h(ur(U.data, c));
              };
            });
            throw new Error("Input data provided is not supported - aborted tensor creation");
          }
          if (w !== void 0) return ur(w, c);
          throw new Error("Input data provided is not supported - aborted tensor creation");
        }, Cn = (r, t) => {
          let { width: a, height: u, download: o, dispose: d } = t, w = [1, u, a, 4];
          return new re({ location: "texture", type: "float32", texture: r, dims: w, download: o, dispose: d });
        }, Mn = (r, t) => {
          let { dataType: a, dims: u, download: o, dispose: d } = t;
          return new re({ location: "gpu-buffer", type: a ?? "float32", gpuBuffer: r, dims: u, download: o, dispose: d });
        }, Rn = (r, t) => {
          let { dataType: a, dims: u, download: o, dispose: d } = t;
          return new re({ location: "ml-tensor", type: a ?? "float32", mlTensor: r, dims: u, download: o, dispose: d });
        }, Nn = (r, t, a) => new re({ location: "cpu-pinned", type: r, data: t, dims: a ?? [t.length] });
      });
      Gn = M(() => {
        "use strict";
        xe = /* @__PURE__ */ new Map([["float32", Float32Array], ["uint8", Uint8Array], ["int8", Int8Array], ["uint16", Uint16Array], ["int16", Int16Array], ["int32", Int32Array], ["bool", Uint8Array], ["float64", Float64Array], ["uint32", Uint32Array], ["int4", Uint8Array], ["uint4", Uint8Array]]), tt = /* @__PURE__ */ new Map([[Float32Array, "float32"], [Uint8Array, "uint8"], [Int8Array, "int8"], [Uint16Array, "uint16"], [Int16Array, "int16"], [Int32Array, "int32"], [Float64Array, "float64"], [Uint32Array, "uint32"]]), kn = false, Wn = () => {
          if (!kn) {
            kn = true;
            let r = typeof BigInt64Array < "u" && BigInt64Array.from, t = typeof BigUint64Array < "u" && BigUint64Array.from, a = globalThis.Float16Array, u = typeof a < "u" && a.from;
            r && (xe.set("int64", BigInt64Array), tt.set(BigInt64Array, "int64")), t && (xe.set("uint64", BigUint64Array), tt.set(BigUint64Array, "uint64")), u ? (xe.set("float16", a), tt.set(a, "float16")) : xe.set("float16", Uint16Array);
          }
        };
      });
      zn = M(() => {
        "use strict";
        wt();
        $n = (r) => {
          let t = 1;
          for (let a = 0; a < r.length; a++) {
            let u = r[a];
            if (typeof u != "number" || !Number.isSafeInteger(u)) throw new TypeError(`dims[${a}] must be an integer, got: ${u}`);
            if (u < 0) throw new RangeError(`dims[${a}] must be a non-negative integer, got: ${u}`);
            t *= u;
          }
          return t;
        }, Hn = (r, t) => {
          switch (r.location) {
            case "cpu":
              return new re(r.type, r.data, t);
            case "cpu-pinned":
              return new re({ location: "cpu-pinned", data: r.data, type: r.type, dims: t });
            case "texture":
              return new re({ location: "texture", texture: r.texture, type: r.type, dims: t });
            case "gpu-buffer":
              return new re({ location: "gpu-buffer", gpuBuffer: r.gpuBuffer, type: r.type, dims: t });
            case "ml-tensor":
              return new re({ location: "ml-tensor", mlTensor: r.mlTensor, type: r.type, dims: t });
            default:
              throw new Error(`tensorReshape: tensor location ${r.location} is not supported`);
          }
        };
      });
      wt = M(() => {
        "use strict";
        xn();
        Fn();
        Gn();
        zn();
        re = class {
          constructor(t, a, u) {
            Wn();
            let o, d;
            if (typeof t == "object" && "location" in t) switch (this.dataLocation = t.location, o = t.type, d = t.dims, t.location) {
              case "cpu-pinned": {
                let c = xe.get(o);
                if (!c) throw new TypeError(`unsupported type "${o}" to create tensor from pinned buffer`);
                if (!(t.data instanceof c)) throw new TypeError(`buffer should be of type ${c.name}`);
                this.cpuData = t.data;
                break;
              }
              case "texture": {
                if (o !== "float32") throw new TypeError(`unsupported type "${o}" to create tensor from texture`);
                this.gpuTextureData = t.texture, this.downloader = t.download, this.disposer = t.dispose;
                break;
              }
              case "gpu-buffer": {
                if (o !== "float32" && o !== "float16" && o !== "int32" && o !== "int64" && o !== "uint32" && o !== "uint8" && o !== "bool" && o !== "uint4" && o !== "int4") throw new TypeError(`unsupported type "${o}" to create tensor from gpu buffer`);
                this.gpuBufferData = t.gpuBuffer, this.downloader = t.download, this.disposer = t.dispose;
                break;
              }
              case "ml-tensor": {
                if (o !== "float32" && o !== "float16" && o !== "int32" && o !== "int64" && o !== "uint32" && o !== "uint64" && o !== "int8" && o !== "uint8" && o !== "bool" && o !== "uint4" && o !== "int4") throw new TypeError(`unsupported type "${o}" to create tensor from MLTensor`);
                this.mlTensorData = t.mlTensor, this.downloader = t.download, this.disposer = t.dispose;
                break;
              }
              default:
                throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`);
            }
            else {
              let c, l;
              if (typeof t == "string") if (o = t, l = u, t === "string") {
                if (!Array.isArray(a)) throw new TypeError("A string tensor's data must be a string array.");
                c = a;
              } else {
                let m = xe.get(t);
                if (m === void 0) throw new TypeError(`Unsupported tensor type: ${t}.`);
                if (Array.isArray(a)) {
                  if (t === "float16" && m === Uint16Array || t === "uint4" || t === "int4") throw new TypeError(`Creating a ${t} tensor from number array is not supported. Please use ${m.name} as data.`);
                  t === "uint64" || t === "int64" ? c = m.from(a, BigInt) : c = m.from(a);
                } else if (a instanceof m) c = a;
                else if (a instanceof Uint8ClampedArray) if (t === "uint8") c = Uint8Array.from(a);
                else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");
                else if (t === "float16" && a instanceof Uint16Array && m !== Uint16Array) c = new globalThis.Float16Array(a.buffer, a.byteOffset, a.length);
                else throw new TypeError(`A ${o} tensor's data must be type of ${m}`);
              }
              else if (l = a, Array.isArray(t)) {
                if (t.length === 0) throw new TypeError("Tensor type cannot be inferred from an empty array.");
                let m = typeof t[0];
                if (m === "string") o = "string", c = t;
                else if (m === "boolean") o = "bool", c = Uint8Array.from(t);
                else throw new TypeError(`Invalid element type of data array: ${m}.`);
              } else if (t instanceof Uint8ClampedArray) o = "uint8", c = Uint8Array.from(t);
              else {
                let m = tt.get(t.constructor);
                if (m === void 0) throw new TypeError(`Unsupported type for tensor data: ${t.constructor}.`);
                o = m, c = t;
              }
              if (l === void 0) l = [c.length];
              else if (!Array.isArray(l)) throw new TypeError("A tensor's dims must be a number array");
              d = l, this.cpuData = c, this.dataLocation = "cpu";
            }
            let w = $n(d);
            if (this.cpuData && w !== this.cpuData.length && !((o === "uint4" || o === "int4") && Math.ceil(w / 2) === this.cpuData.length)) throw new Error(`Tensor's size(${w}) does not match data length(${this.cpuData.length}).`);
            this.type = o, this.dims = d, this.size = w;
          }
          static async fromImage(t, a) {
            return Un(t, a);
          }
          static fromTexture(t, a) {
            return Cn(t, a);
          }
          static fromGpuBuffer(t, a) {
            return Mn(t, a);
          }
          static fromMLTensor(t, a) {
            return Rn(t, a);
          }
          static fromPinnedBuffer(t, a, u) {
            return Nn(t, a, u);
          }
          toDataURL(t) {
            return Dn(this, t);
          }
          toImageData(t) {
            return Pn(this, t);
          }
          get data() {
            if (this.ensureValid(), !this.cpuData) throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");
            return this.cpuData;
          }
          get location() {
            return this.dataLocation;
          }
          get texture() {
            if (this.ensureValid(), !this.gpuTextureData) throw new Error("The data is not stored as a WebGL texture.");
            return this.gpuTextureData;
          }
          get gpuBuffer() {
            if (this.ensureValid(), !this.gpuBufferData) throw new Error("The data is not stored as a WebGPU buffer.");
            return this.gpuBufferData;
          }
          get mlTensor() {
            if (this.ensureValid(), !this.mlTensorData) throw new Error("The data is not stored as a WebNN MLTensor.");
            return this.mlTensorData;
          }
          async getData(t) {
            switch (this.ensureValid(), this.dataLocation) {
              case "cpu":
              case "cpu-pinned":
                return this.data;
              case "texture":
              case "gpu-buffer":
              case "ml-tensor": {
                if (!this.downloader) throw new Error("The current tensor is not created with a specified data downloader.");
                if (this.isDownloading) throw new Error("The current tensor is being downloaded.");
                try {
                  this.isDownloading = true;
                  let a = await this.downloader();
                  return this.downloader = void 0, this.dataLocation = "cpu", this.cpuData = a, t && this.disposer && (this.disposer(), this.disposer = void 0), a;
                } finally {
                  this.isDownloading = false;
                }
              }
              default:
                throw new Error(`cannot get data from location: ${this.dataLocation}`);
            }
          }
          dispose() {
            if (this.isDownloading) throw new Error("The current tensor is being downloaded.");
            this.disposer && (this.disposer(), this.disposer = void 0), this.cpuData = void 0, this.gpuTextureData = void 0, this.gpuBufferData = void 0, this.mlTensorData = void 0, this.downloader = void 0, this.isDownloading = void 0, this.dataLocation = "none";
          }
          ensureValid() {
            if (this.dataLocation === "none") throw new Error("The tensor is disposed.");
          }
          reshape(t) {
            if (this.ensureValid(), this.downloader || this.disposer) throw new Error("Cannot reshape a tensor that owns GPU resource.");
            return Hn(this, t);
          }
        };
      });
      fr = M(() => {
        "use strict";
        wt();
        pe = re;
      });
      jn = M(() => {
        "use strict";
        mt();
        ir();
        fr();
        ht();
        bt = class r {
          constructor(t, a) {
            this.handler = t, this.backend = a;
          }
          async run(t, a, u) {
            de(), De("InferenceSession.run");
            let o = {}, d = {};
            if (typeof t != "object" || t === null || t instanceof pe || Array.isArray(t)) throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");
            let w = true;
            if (typeof a == "object") {
              if (a === null) throw new TypeError("Unexpected argument[1]: cannot be null.");
              if (a instanceof pe) throw new TypeError("'fetches' cannot be a Tensor");
              if (Array.isArray(a)) {
                if (a.length === 0) throw new TypeError("'fetches' cannot be an empty array.");
                w = false;
                for (let h of a) {
                  if (typeof h != "string") throw new TypeError("'fetches' must be a string array or an object.");
                  if (this.outputNames.indexOf(h) === -1) throw new RangeError(`'fetches' contains invalid output name: ${h}.`);
                  o[h] = null;
                }
                if (typeof u == "object" && u !== null) d = u;
                else if (typeof u < "u") throw new TypeError("'options' must be an object.");
              } else {
                let h = false, g = Object.getOwnPropertyNames(a);
                for (let y of this.outputNames) if (g.indexOf(y) !== -1) {
                  let T = a[y];
                  (T === null || T instanceof pe) && (h = true, w = false, o[y] = T);
                }
                if (h) {
                  if (typeof u == "object" && u !== null) d = u;
                  else if (typeof u < "u") throw new TypeError("'options' must be an object.");
                } else d = a;
              }
            } else if (typeof a < "u") throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");
            for (let h of this.inputNames) if (typeof t[h] > "u") throw new Error(`input '${h}' is missing in 'feeds'.`);
            if (w) for (let h of this.outputNames) o[h] = null;
            let c;
            if (d.activeLoraAdapters !== void 0) {
              if (!Array.isArray(d.activeLoraAdapters)) throw new TypeError("'activeLoraAdapters' must be an array.");
              c = d.activeLoraAdapters.map((h) => {
                if (!(h instanceof We)) throw new TypeError("'activeLoraAdapters' must be an array of LoraAdapter objects.");
                if (h.backend !== this.backend) throw new Error("LoRA adapter was created by a different backend than the session.");
                return h.handler;
              });
            }
            let l = await this.handler.run(t, o, d, c), m = {};
            for (let h in l) if (Object.hasOwnProperty.call(l, h)) {
              let g = l[h];
              g instanceof pe ? m[h] = g : m[h] = new pe(g.type, g.data, g.dims);
            }
            return Pe("InferenceSession.run"), le(), m;
          }
          async release() {
            return this.handler.dispose();
          }
          static async create(t, a, u, o) {
            de(), De("InferenceSession.create");
            let d, w = {};
            if (typeof t == "string") {
              if (d = t, typeof a == "object" && a !== null) w = a;
              else if (typeof a < "u") throw new TypeError("'options' must be an object.");
            } else if (t instanceof Uint8Array) {
              if (d = t, typeof a == "object" && a !== null) w = a;
              else if (typeof a < "u") throw new TypeError("'options' must be an object.");
            } else if (t instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && t instanceof SharedArrayBuffer) {
              let h = t, g = 0, y = t.byteLength;
              if (typeof a == "object" && a !== null) w = a;
              else if (typeof a == "number") {
                if (g = a, !Number.isSafeInteger(g)) throw new RangeError("'byteOffset' must be an integer.");
                if (g < 0 || g >= h.byteLength) throw new RangeError(`'byteOffset' is out of range [0, ${h.byteLength}).`);
                if (y = t.byteLength - g, typeof u == "number") {
                  if (y = u, !Number.isSafeInteger(y)) throw new RangeError("'byteLength' must be an integer.");
                  if (y <= 0 || g + y > h.byteLength) throw new RangeError(`'byteLength' is out of range (0, ${h.byteLength - g}].`);
                  if (typeof o == "object" && o !== null) w = o;
                  else if (typeof o < "u") throw new TypeError("'options' must be an object.");
                } else if (typeof u < "u") throw new TypeError("'byteLength' must be a number.");
              } else if (typeof a < "u") throw new TypeError("'options' must be an object.");
              d = new Uint8Array(h, g, y);
            } else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");
            let [c, l] = await Tn(w), m = await c.createInferenceSessionHandler(d, l);
            return Pe("InferenceSession.create"), le(), new r(m, c);
          }
          startProfiling() {
            this.handler.startProfiling();
          }
          endProfiling() {
            this.handler.endProfiling();
          }
          get inputNames() {
            return this.handler.inputNames;
          }
          get outputNames() {
            return this.handler.outputNames;
          }
          get inputMetadata() {
            return this.handler.inputMetadata;
          }
          get outputMetadata() {
            return this.handler.outputMetadata;
          }
        };
      });
      Vn = M(() => {
        "use strict";
        jn();
        gs = bt;
      });
      Yn = M(() => {
        "use strict";
        ir();
        Es = We;
      });
      qn = M(() => {
        "use strict";
      });
      Jn = M(() => {
        "use strict";
      });
      Zn = M(() => {
        "use strict";
      });
      Xn = M(() => {
        "use strict";
      });
      cr = {};
      pt(cr, { InferenceSession: () => gs, LoraAdapter: () => Es, TRACE: () => Bn, TRACE_EVENT_BEGIN: () => De, TRACE_EVENT_END: () => Pe, TRACE_FUNC_BEGIN: () => de, TRACE_FUNC_END: () => le, Tensor: () => pe, env: () => Y, registerBackend: () => et });
      Te = M(() => {
        "use strict";
        vn();
        Ln();
        Vn();
        Yn();
        fr();
        qn();
        Jn();
        ht();
        Zn();
        Xn();
      });
      yt = M(() => {
        "use strict";
      });
      to = {};
      pt(to, { default: () => Ts });
      ro = M(() => {
        "use strict";
        dr();
        Ue();
        gt();
        Qn = "ort-wasm-proxy-worker", eo = globalThis.self?.name === Qn;
        eo && (self.onmessage = (r) => {
          let { type: t, in: a } = r.data;
          try {
            switch (t) {
              case "init-wasm":
                Et(a.wasm).then(() => {
                  Tt(a).then(() => {
                    postMessage({ type: t });
                  }, (u) => {
                    postMessage({ type: t, err: u });
                  });
                }, (u) => {
                  postMessage({ type: t, err: u });
                });
                break;
              case "init-ep": {
                let { epName: u, env: o } = a;
                St(o, u).then(() => {
                  postMessage({ type: t });
                }, (d) => {
                  postMessage({ type: t, err: d });
                });
                break;
              }
              case "copy-from": {
                let { buffer: u } = a, o = rt(u);
                postMessage({ type: t, out: o });
                break;
              }
              case "create": {
                let { model: u, options: o } = a;
                vt(u, o).then((d) => {
                  postMessage({ type: t, out: d });
                }, (d) => {
                  postMessage({ type: t, err: d });
                });
                break;
              }
              case "release":
                At(a), postMessage({ type: t });
                break;
              case "run": {
                let { sessionId: u, inputIndices: o, inputs: d, outputIndices: w, options: c } = a;
                Ot(u, o, d, w, new Array(w.length).fill(null), c).then((l) => {
                  l.some((m) => m[3] !== "cpu") ? postMessage({ type: t, err: "Proxy does not support non-cpu tensor location." }) : postMessage({ type: t, out: l }, Lt([...d, ...l]));
                }, (l) => {
                  postMessage({ type: t, err: l });
                });
                break;
              }
              case "end-profiling":
                It(a), postMessage({ type: t });
                break;
              default:
            }
          } catch (u) {
            postMessage({ type: t, err: u });
          }
        });
        Ts = eo ? null : (r) => new Worker(r ?? se, { type: "module", name: Qn });
      });
      oo = {};
      pt(oo, { default: () => Ss });
      ao = M(() => {
        "use strict";
        Ss = no, vs = globalThis.self?.name?.startsWith("em-pthread");
        vs && no();
      });
      gt = M(() => {
        "use strict";
        yt();
        uo = typeof location > "u" ? void 0 : location.origin, pr = "https://www.chess.com/" > "file:" && "https://www.chess.com/" < "file;", As = () => {
          if (true) {
            if (pr) {
              let r = URL;
              return new URL(new r("ort.wasm.bundle.min.mjs", "https://www.chess.com/").href, uo).href;
            }
            return "https://www.chess.com/";
          }
        }, se = As(), fo = () => {
          if (se && !se.startsWith("blob:")) return se.substring(0, se.lastIndexOf("/") + 1);
        }, lr = (r, t) => {
          try {
            let a = t ?? se;
            return (a ? new URL(r, a) : new URL(r)).origin === uo;
          } catch {
            return false;
          }
        }, Os = (r, t) => {
          let a = t ?? se;
          try {
            return (a ? new URL(r, a) : new URL(r)).href;
          } catch {
            return;
          }
        }, Is = (r, t) => `${t ?? "./"}${r}`, co = async (r) => {
          let a = await (await fetch(r, { credentials: "same-origin" })).blob();
          return URL.createObjectURL(a);
        }, Ls = async (r) => (await import(
          /*webpackIgnore:true*/
          /*@vite-ignore*/
          r
        )).default, so = (ro(), ar(to)).default, lo = async () => {
          if (!se) throw new Error("Failed to load proxy worker: cannot determine the script source URL.");
          if (lr(se)) return [void 0, so()];
          let r = await co(se);
          return [r, so(r)];
        }, io = (ao(), ar(oo)).default, po = async (r, t, a, u) => {
          let o = io && !(r || t);
          if (o) if (se) o = lr(se) || u && !a;
          else if (u && !a) o = true;
          else throw new Error("cannot determine the script source URL.");
          if (o) return [void 0, io];
          {
            let d = "ort-wasm-simd-threaded.mjs", w = r ?? Os(d, t), c = a && w && !lr(w, t), l = c ? await co(w) : w ?? Is(d, t);
            return [c ? l : void 0, await Ls(l)];
          }
        };
      });
      Ue = M(() => {
        "use strict";
        gt();
        hr = false, Bt = false, mo = false, Bs = () => {
          if (typeof SharedArrayBuffer > "u") return false;
          try {
            return typeof MessageChannel < "u" && new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)), WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 5, 4, 1, 3, 1, 1, 10, 11, 1, 9, 0, 65, 0, 254, 16, 2, 0, 26, 11]));
          } catch {
            return false;
          }
        }, _s = () => {
          try {
            return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 30, 1, 28, 0, 65, 0, 253, 15, 253, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 253, 186, 1, 26, 11]));
          } catch {
            return false;
          }
        }, Ds = () => {
          try {
            return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 19, 1, 17, 0, 65, 1, 253, 15, 65, 2, 253, 15, 65, 3, 253, 15, 253, 147, 2, 11]));
          } catch {
            return false;
          }
        }, Et = async (r) => {
          if (hr) return Promise.resolve();
          if (Bt) throw new Error("multiple calls to 'initializeWebAssembly()' detected.");
          if (mo) throw new Error("previous call to 'initializeWebAssembly()' failed.");
          Bt = true;
          let t = r.initTimeout, a = r.numThreads;
          if (r.simd !== false) {
            if (r.simd === "relaxed") {
              if (!Ds()) throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.");
            } else if (!_s()) throw new Error("WebAssembly SIMD is not supported in the current environment.");
          }
          let u = Bs();
          a > 1 && !u && (typeof self < "u" && !self.crossOriginIsolated && console.warn("env.wasm.numThreads is set to " + a + ", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."), console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."), r.numThreads = a = 1);
          let o = r.wasmPaths, d = typeof o == "string" ? o : void 0, w = o?.mjs, c = w?.href ?? w, l = o?.wasm, m = l?.href ?? l, h = r.wasmBinary, [g, y] = await po(c, d, a > 1, !!h || !!m), T = false, S = [];
          if (t > 0 && S.push(new Promise((U) => {
            setTimeout(() => {
              T = true, U();
            }, t);
          })), S.push(new Promise((U, $) => {
            let v = { numThreads: a };
            if (h) v.wasmBinary = h, v.locateFile = (O) => O;
            else if (m || d) v.locateFile = (O) => m ?? d + O;
            else if (c && c.indexOf("blob:") !== 0) v.locateFile = (O) => new URL(O, c).href;
            else if (g) {
              let O = fo();
              O && (v.locateFile = (R) => O + R);
            }
            y(v).then((O) => {
              Bt = false, hr = true, mr = O, U(), g && URL.revokeObjectURL(g);
            }, (O) => {
              Bt = false, mo = true, $(O);
            });
          })), await Promise.race(S), T) throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`);
        }, k = () => {
          if (hr && mr) return mr;
          throw new Error("WebAssembly is not initialized yet.");
        };
      });
      _t = M(() => {
        "use strict";
        Ue();
        ie = (r, t) => {
          let a = k(), u = a.lengthBytesUTF8(r) + 1, o = a._malloc(u);
          return a.stringToUTF8(r, o, u), t.push(o), o;
        }, nt = (r, t, a, u) => {
          if (typeof r == "object" && r !== null) {
            if (a.has(r)) throw new Error("Circular reference in options");
            a.add(r);
          }
          Object.entries(r).forEach(([o, d]) => {
            let w = t ? t + o : o;
            if (typeof d == "object") nt(d, w + ".", a, u);
            else if (typeof d == "string" || typeof d == "number") u(w, d.toString());
            else if (typeof d == "boolean") u(w, d ? "1" : "0");
            else throw new Error(`Can't handle extra config type: ${typeof d}`);
          });
        }, W = (r) => {
          let t = k(), a = t.stackSave();
          try {
            let u = t.PTR_SIZE, o = t.stackAlloc(2 * u);
            t._OrtGetLastError(o, o + u);
            let d = Number(t.getValue(o, u === 4 ? "i32" : "i64")), w = t.getValue(o + u, "*"), c = w ? t.UTF8ToString(w) : "";
            throw new Error(`${r} ERROR_CODE: ${d}, ERROR_MESSAGE: ${c}`);
          } finally {
            t.stackRestore(a);
          }
        };
      });
      wo = M(() => {
        "use strict";
        Ue();
        _t();
        ho = (r, t) => {
          let a = k(), u = 0, o = [], d = r || {};
          try {
            if (r?.logSeverityLevel === void 0) d.logSeverityLevel = 2;
            else if (typeof r.logSeverityLevel != "number" || !Number.isInteger(r.logSeverityLevel) || r.logSeverityLevel < 0 || r.logSeverityLevel > 4) throw new Error(`log severity level is not valid: ${r.logSeverityLevel}`);
            if (r?.logVerbosityLevel === void 0) d.logVerbosityLevel = 0;
            else if (typeof r.logVerbosityLevel != "number" || !Number.isInteger(r.logVerbosityLevel)) throw new Error(`log verbosity level is not valid: ${r.logVerbosityLevel}`);
            r?.terminate === void 0 && (d.terminate = false);
            let w = 0;
            r?.tag !== void 0 && (w = ie(r.tag, o)), u = a._OrtCreateRunOptions(d.logSeverityLevel, d.logVerbosityLevel, !!d.terminate, w), u === 0 && W("Can't create run options."), r?.extra !== void 0 && nt(r.extra, "", /* @__PURE__ */ new WeakSet(), (c, l) => {
              let m = ie(c, o), h = ie(l, o);
              a._OrtAddRunConfigEntry(u, m, h) !== 0 && W(`Can't set a run config entry: ${c} - ${l}.`);
            });
            for (let c of t) a._OrtRunOptionsAddActiveLoraAdapter(u, c) !== 0 && W("Can't add an active LoRA adapter.");
            return [u, o];
          } catch (w) {
            throw u !== 0 && a._OrtReleaseRunOptions(u), o.forEach((c) => a._free(c)), w;
          }
        };
      });
      yo = M(() => {
        "use strict";
        Ue();
        _t();
        Ps = (r) => {
          switch (r) {
            case "disabled":
              return 0;
            case "basic":
              return 1;
            case "extended":
              return 2;
            case "layout":
              return 3;
            case "all":
              return 99;
            default:
              throw new Error(`unsupported graph optimization level: ${r}`);
          }
        }, xs = (r) => {
          switch (r) {
            case "sequential":
              return 0;
            case "parallel":
              return 1;
            default:
              throw new Error(`unsupported execution mode: ${r}`);
          }
        }, Us = (r) => {
          r.extra || (r.extra = {}), r.extra.session || (r.extra.session = {});
          let t = r.extra.session;
          t.use_ort_model_bytes_directly || (t.use_ort_model_bytes_directly = "1"), r.executionProviders && r.executionProviders.some((a) => (typeof a == "string" ? a : a.name) === "webgpu") && (r.enableMemPattern = false);
        }, Ge = (r, t, a, u) => {
          let o = ie(t, u), d = ie(a, u);
          k()._OrtAddSessionConfigEntry(r, o, d) !== 0 && W(`Can't set a session config entry: ${t} - ${a}.`);
        }, Cs = async (r, t, a) => {
          let u = t.executionProviders;
          for (let o of u) {
            let d = typeof o == "string" ? o : o.name, w = [], c;
            switch (d) {
              case "webnn":
                if (d = "WEBNN", Ge(r, "session.disable_quant_qdq", "1", a), Ge(r, "session.disable_qdq_constant_folding", "1", a), typeof o != "string") {
                  let T = o?.deviceType;
                  T && Ge(r, "deviceType", T, a);
                }
                break;
              case "webgpu":
                if (d = "JS", typeof o != "string") {
                  let y = o;
                  if (y?.preferredLayout) {
                    if (y.preferredLayout !== "NCHW" && y.preferredLayout !== "NHWC") throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${y.preferredLayout}`);
                    Ge(r, "preferredLayout", y.preferredLayout, a);
                  }
                }
                break;
              case "wasm":
              case "cpu":
                continue;
              default:
                throw new Error(`not supported execution provider: ${d}`);
            }
            let l = w.length, m = 0, h = 0;
            if (l > 0) {
              m = k()._malloc(l * k().PTR_SIZE), a.push(m), h = k()._malloc(l * k().PTR_SIZE), a.push(h);
              for (let y = 0; y < l; y++) k().setValue(m + y * k().PTR_SIZE, w[y][0], "*"), k().setValue(h + y * k().PTR_SIZE, w[y][1], "*");
            }
            let g;
            if (c !== void 0) {
              let y = k()._malloc(k().PTR_SIZE);
              a.push(y), k().setValue(y, c[0], "*"), g = await k()._OrtAppendExecutionProviderV2(r, y, 1, m, h, l);
            } else {
              let y = ie(d, a);
              g = await k()._OrtAppendExecutionProvider(r, y, m, h, l);
            }
            g !== 0 && W(`Can't append execution provider: ${d}.`);
          }
        }, bo = async (r) => {
          let t = k(), a = 0, u = [], o = r || {};
          Us(o);
          try {
            let d = Ps(o.graphOptimizationLevel ?? "all"), w = xs(o.executionMode ?? "sequential"), c = typeof o.logId == "string" ? ie(o.logId, u) : 0, l = o.logSeverityLevel ?? 2;
            if (!Number.isInteger(l) || l < 0 || l > 4) throw new Error(`log severity level is not valid: ${l}`);
            let m = o.logVerbosityLevel ?? 0;
            if (!Number.isInteger(m) || m < 0 || m > 4) throw new Error(`log verbosity level is not valid: ${m}`);
            let h = typeof o.optimizedModelFilePath == "string" ? ie(o.optimizedModelFilePath, u) : 0;
            if (a = t._OrtCreateSessionOptions(d, !!o.enableCpuMemArena, !!o.enableMemPattern, w, !!o.enableProfiling, 0, c, l, m, h), a === 0 && W("Can't create session options."), o.executionProviders && await Cs(a, o, u), o.enableGraphCapture !== void 0) {
              if (typeof o.enableGraphCapture != "boolean") throw new Error(`enableGraphCapture must be a boolean value: ${o.enableGraphCapture}`);
              Ge(a, "enableGraphCapture", o.enableGraphCapture.toString(), u);
            }
            if (o.freeDimensionOverrides) for (let [g, y] of Object.entries(o.freeDimensionOverrides)) {
              if (typeof g != "string") throw new Error(`free dimension override name must be a string: ${g}`);
              if (typeof y != "number" || !Number.isInteger(y) || y < 0) throw new Error(`free dimension override value must be a non-negative integer: ${y}`);
              let T = ie(g, u);
              t._OrtAddFreeDimensionOverride(a, T, y) !== 0 && W(`Can't set a free dimension override: ${g} - ${y}.`);
            }
            return o.extra !== void 0 && nt(o.extra, "", /* @__PURE__ */ new WeakSet(), (g, y) => {
              Ge(a, g, y, u);
            }), [a, u];
          } catch (d) {
            throw a !== 0 && t._OrtReleaseSessionOptions(a) !== 0 && W("Can't release session options."), u.forEach((w) => t._free(w)), d;
          }
        };
      });
      wr = M(() => {
        "use strict";
        $e = (r) => {
          switch (r) {
            case "int8":
              return 3;
            case "uint8":
              return 2;
            case "bool":
              return 9;
            case "int16":
              return 5;
            case "uint16":
              return 4;
            case "int32":
              return 6;
            case "uint32":
              return 12;
            case "float16":
              return 10;
            case "float32":
              return 1;
            case "float64":
              return 11;
            case "string":
              return 8;
            case "int64":
              return 7;
            case "uint64":
              return 13;
            case "int4":
              return 22;
            case "uint4":
              return 21;
            default:
              throw new Error(`unsupported data type: ${r}`);
          }
        }, Dt = (r) => {
          switch (r) {
            case 3:
              return "int8";
            case 2:
              return "uint8";
            case 9:
              return "bool";
            case 5:
              return "int16";
            case 4:
              return "uint16";
            case 6:
              return "int32";
            case 12:
              return "uint32";
            case 10:
              return "float16";
            case 1:
              return "float32";
            case 11:
              return "float64";
            case 8:
              return "string";
            case 7:
              return "int64";
            case 13:
              return "uint64";
            case 22:
              return "int4";
            case 21:
              return "uint4";
            default:
              throw new Error(`unsupported data type: ${r}`);
          }
        }, He = (r, t) => {
          let a = [-1, 4, 1, 1, 2, 2, 4, 8, -1, 1, 2, 8, 4, 8, -1, -1, -1, -1, -1, -1, -1, 0.5, 0.5][r], u = typeof t == "number" ? t : t.reduce((o, d) => o * d, 1);
          return a > 0 ? Math.ceil(u * a) : void 0;
        }, go = (r) => {
          switch (r) {
            case "float16":
              return typeof Float16Array < "u" ? Float16Array : Uint16Array;
            case "float32":
              return Float32Array;
            case "uint8":
              return Uint8Array;
            case "int8":
              return Int8Array;
            case "uint16":
              return Uint16Array;
            case "int16":
              return Int16Array;
            case "int32":
              return Int32Array;
            case "bool":
              return Uint8Array;
            case "float64":
              return Float64Array;
            case "uint32":
              return Uint32Array;
            case "int64":
              return BigInt64Array;
            case "uint64":
              return BigUint64Array;
            default:
              throw new Error(`unsupported type: ${r}`);
          }
        }, Eo = (r) => {
          switch (r) {
            case "verbose":
              return 0;
            case "info":
              return 1;
            case "warning":
              return 2;
            case "error":
              return 3;
            case "fatal":
              return 4;
            default:
              throw new Error(`unsupported logging level: ${r}`);
          }
        }, Pt = (r) => r === "float32" || r === "float16" || r === "int32" || r === "int64" || r === "uint32" || r === "uint8" || r === "bool" || r === "uint4" || r === "int4", xt = (r) => r === "float32" || r === "float16" || r === "int32" || r === "int64" || r === "uint32" || r === "uint64" || r === "int8" || r === "uint8" || r === "bool" || r === "uint4" || r === "int4", To = (r) => {
          switch (r) {
            case "none":
              return 0;
            case "cpu":
              return 1;
            case "cpu-pinned":
              return 2;
            case "texture":
              return 3;
            case "gpu-buffer":
              return 4;
            case "ml-tensor":
              return 5;
            default:
              throw new Error(`unsupported data location: ${r}`);
          }
        };
      });
      Ut = M(() => {
        "use strict";
        yt();
        Me = async (r) => {
          if (typeof r == "string") if (false) try {
            let { readFile: t } = or("node:fs/promises");
            return new Uint8Array(await t(r));
          } catch (t) {
            if (t.code === "ERR_FS_FILE_TOO_LARGE") {
              let { createReadStream: a } = or("node:fs"), u = a(r), o = [];
              for await (let d of u) o.push(d);
              return new Uint8Array(Buffer.concat(o));
            }
            throw t;
          }
          else {
            let t = await fetch(r);
            if (!t.ok) throw new Error(`failed to load external data file: ${r}`);
            let a = t.headers.get("Content-Length"), u = a ? parseInt(a, 10) : 0;
            if (u < 1073741824) return new Uint8Array(await t.arrayBuffer());
            {
              if (!t.body) throw new Error(`failed to load external data file: ${r}, no response body.`);
              let o = t.body.getReader(), d;
              try {
                d = new ArrayBuffer(u);
              } catch (c) {
                if (c instanceof RangeError) {
                  let l = Math.ceil(u / 65536);
                  d = new WebAssembly.Memory({ initial: l, maximum: l }).buffer;
                } else throw c;
              }
              let w = 0;
              for (; ; ) {
                let { done: c, value: l } = await o.read();
                if (c) break;
                let m = l.byteLength;
                new Uint8Array(d, w, m).set(l), w += m;
              }
              return new Uint8Array(d, 0, u);
            }
          }
          else return r instanceof Blob ? new Uint8Array(await r.arrayBuffer()) : r instanceof Uint8Array ? r : new Uint8Array(r);
        };
      });
      dr = M(() => {
        "use strict";
        Te();
        wo();
        yo();
        wr();
        Ue();
        _t();
        Ut();
        Ms = (r, t) => {
          k()._OrtInit(r, t) !== 0 && W("Can't initialize onnxruntime.");
        }, Tt = async (r) => {
          Ms(r.wasm.numThreads, Eo(r.logLevel));
        }, St = async (r, t) => {
          k().asyncInit?.();
          let a = r.webgpu.adapter;
          if (t === "webgpu") {
            if (typeof navigator > "u" || !navigator.gpu) throw new Error("WebGPU is not supported in current environment");
            if (a) {
              if (typeof a.limits != "object" || typeof a.features != "object" || typeof a.requestDevice != "function") throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.");
            } else {
              let u = r.webgpu.powerPreference;
              if (u !== void 0 && u !== "low-power" && u !== "high-performance") throw new Error(`Invalid powerPreference setting: "${u}"`);
              let o = r.webgpu.forceFallbackAdapter;
              if (o !== void 0 && typeof o != "boolean") throw new Error(`Invalid forceFallbackAdapter setting: "${o}"`);
              if (a = await navigator.gpu.requestAdapter({ powerPreference: u, forceFallbackAdapter: o }), !a) throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.');
            }
          }
          if (t === "webnn" && (typeof navigator > "u" || !navigator.ml)) throw new Error("WebNN is not supported in current environment");
        }, je = /* @__PURE__ */ new Map(), Rs = (r) => {
          let t = k(), a = t.stackSave();
          try {
            let u = t.PTR_SIZE, o = t.stackAlloc(2 * u);
            t._OrtGetInputOutputCount(r, o, o + u) !== 0 && W("Can't get session input/output count.");
            let w = u === 4 ? "i32" : "i64";
            return [Number(t.getValue(o, w)), Number(t.getValue(o + u, w))];
          } finally {
            t.stackRestore(a);
          }
        }, So = (r, t) => {
          let a = k(), u = a.stackSave(), o = 0;
          try {
            let d = a.PTR_SIZE, w = a.stackAlloc(2 * d);
            a._OrtGetInputOutputMetadata(r, t, w, w + d) !== 0 && W("Can't get session input/output metadata.");
            let l = Number(a.getValue(w, "*"));
            o = Number(a.getValue(w + d, "*"));
            let m = a.HEAP32[o / 4];
            if (m === 0) return [l, 0];
            let h = a.HEAPU32[o / 4 + 1], g = [];
            for (let y = 0; y < h; y++) {
              let T = Number(a.getValue(o + 8 + y * d, "*"));
              g.push(T !== 0 ? a.UTF8ToString(T) : Number(a.getValue(o + 8 + (y + h) * d, "*")));
            }
            return [l, m, g];
          } finally {
            a.stackRestore(u), o !== 0 && a._OrtFree(o);
          }
        }, rt = (r) => {
          let t = k(), a = t._malloc(r.byteLength);
          if (a === 0) throw new Error(`Can't create a session. failed to allocate a buffer of size ${r.byteLength}.`);
          return t.HEAPU8.set(r, a), [a, r.byteLength];
        }, vt = async (r, t) => {
          let a, u, o = k();
          Array.isArray(r) ? [a, u] = r : r.buffer === o.HEAPU8.buffer ? [a, u] = [r.byteOffset, r.byteLength] : [a, u] = rt(r);
          let d = 0, w = 0, c = 0, l = [], m = [], h = [];
          try {
            if ([w, l] = await bo(t), t?.externalData && o.mountExternalData) {
              let C = [];
              for (let G of t.externalData) {
                let b = typeof G == "string" ? G : G.path, Q = typeof G == "string" ? G : G.data;
                C.push(Me(Q).then((H) => {
                  o.mountExternalData(b, H);
                }));
              }
              await Promise.all(C);
            }
            for (let C of t?.executionProviders ?? []) if ((typeof C == "string" ? C : C.name) === "webnn") {
              if (o.shouldTransferToMLTensor = false, typeof C != "string") {
                let b = C, Q = b?.context, H = b?.gpuDevice, ue = b?.deviceType, he = b?.powerPreference;
                Q ? o.currentContext = Q : H ? o.currentContext = await o.webnnCreateMLContext(H) : o.currentContext = await o.webnnCreateMLContext({ deviceType: ue, powerPreference: he });
              } else o.currentContext = await o.webnnCreateMLContext();
              break;
            }
            d = await o._OrtCreateSession(a, u, w), o.webgpuOnCreateSession?.(d), d === 0 && W("Can't create a session."), o.jsepOnCreateSession?.(), o.currentContext && (o.webnnRegisterMLContext(d, o.currentContext), o.currentContext = void 0, o.shouldTransferToMLTensor = true);
            let [g, y] = Rs(d), T = !!t?.enableGraphCapture, S = [], U = [], $ = [], v = [], O = [];
            for (let C = 0; C < g; C++) {
              let [G, b, Q] = So(d, C);
              G === 0 && W("Can't get an input name."), m.push(G);
              let H = o.UTF8ToString(G);
              S.push(H), $.push(b === 0 ? { name: H, isTensor: false } : { name: H, isTensor: true, type: Dt(b), shape: Q });
            }
            for (let C = 0; C < y; C++) {
              let [G, b, Q] = So(d, C + g);
              G === 0 && W("Can't get an output name."), h.push(G);
              let H = o.UTF8ToString(G);
              U.push(H), v.push(b === 0 ? { name: H, isTensor: false } : { name: H, isTensor: true, type: Dt(b), shape: Q });
            }
            return je.set(d, [d, m, h, null, T, false]), [d, S, U, $, v];
          } catch (g) {
            throw m.forEach((y) => o._OrtFree(y)), h.forEach((y) => o._OrtFree(y)), c !== 0 && o._OrtReleaseBinding(c) !== 0 && W("Can't release IO binding."), d !== 0 && o._OrtReleaseSession(d) !== 0 && W("Can't release session."), g;
          } finally {
            o._free(a), w !== 0 && o._OrtReleaseSessionOptions(w) !== 0 && W("Can't release session options."), l.forEach((g) => o._free(g)), o.unmountExternalData?.();
          }
        }, At = (r) => {
          let t = k(), a = je.get(r);
          if (!a) throw new Error(`cannot release session. invalid session id: ${r}`);
          let [u, o, d, w, c] = a;
          w && (c && t._OrtClearBoundOutputs(w.handle) !== 0 && W("Can't clear bound outputs."), t._OrtReleaseBinding(w.handle) !== 0 && W("Can't release IO binding.")), t.jsepOnReleaseSession?.(r), t.webnnOnReleaseSession?.(r), t.webgpuOnReleaseSession?.(r), o.forEach((l) => t._OrtFree(l)), d.forEach((l) => t._OrtFree(l)), t._OrtReleaseSession(u) !== 0 && W("Can't release session."), je.delete(r);
        }, Ct = /* @__PURE__ */ new Map(), Ns = 1, ze = /* @__PURE__ */ new Map(), Ao = (r) => {
          let t = k(), a = t._malloc(r.byteLength);
          if (a === 0) throw new Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${r.byteLength}.`);
          try {
            t.HEAPU8.set(r, a);
            let u = t._OrtCreateLoraAdapter(a, r.byteLength);
            u === 0 && W("Can't create a LoRA adapter.");
            let o = Ns++;
            return Ct.set(o, u), o;
          } finally {
            t._free(a);
          }
        }, Oo = (r) => {
          let t = k(), a = Ct.get(r);
          if (a === void 0) throw new Error(`cannot release LoRA adapter. invalid adapter id: ${r}`);
          if (ze.has(r)) throw new Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${r}`);
          t._OrtReleaseLoraAdapter(a) !== 0 && W("Can't release LoRA adapter."), Ct.delete(r);
        }, vo = async (r, t, a, u, o, d, w = false) => {
          if (!r) {
            t.push(0);
            return;
          }
          let c = k(), l = c.PTR_SIZE, m = r[0], h = r[1], g = r[3], y = g, T, S;
          if (m === "string" && (g === "gpu-buffer" || g === "ml-tensor")) throw new Error("String tensor is not supported on GPU.");
          if (w && g !== "gpu-buffer") throw new Error(`External buffer must be provided for input/output index ${d} when enableGraphCapture is true.`);
          if (g === "gpu-buffer") {
            let v = r[2].gpuBuffer;
            S = He($e(m), h);
            {
              let O = c.jsepRegisterBuffer;
              if (!O) throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');
              T = O(u, d, v, S);
            }
          } else if (g === "ml-tensor") {
            let v = r[2].mlTensor;
            S = He($e(m), h);
            let O = c.webnnRegisterMLTensor;
            if (!O) throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');
            T = O(u, v, $e(m), h);
          } else {
            let v = r[2];
            if (Array.isArray(v)) {
              S = l * v.length, T = c._malloc(S), a.push(T);
              for (let O = 0; O < v.length; O++) {
                if (typeof v[O] != "string") throw new TypeError(`tensor data at index ${O} is not a string`);
                c.setValue(T + O * l, ie(v[O], a), "*");
              }
            } else {
              let O = c.webnnIsGraphInput, R = c.webnnIsGraphOutput;
              if (m !== "string" && O && R) {
                let C = c.UTF8ToString(o);
                if (O(u, C) || R(u, C)) {
                  let G = $e(m);
                  S = He(G, h), y = "ml-tensor";
                  let b = c.webnnCreateTemporaryTensor, Q = c.webnnUploadTensor;
                  if (!b || !Q) throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');
                  let H = await b(u, G, h);
                  Q(H, new Uint8Array(v.buffer, v.byteOffset, v.byteLength)), T = H;
                } else S = v.byteLength, T = c._malloc(S), a.push(T), c.HEAPU8.set(new Uint8Array(v.buffer, v.byteOffset, S), T);
              } else S = v.byteLength, T = c._malloc(S), a.push(T), c.HEAPU8.set(new Uint8Array(v.buffer, v.byteOffset, S), T);
            }
          }
          let U = c.stackSave(), $ = c.stackAlloc(4 * h.length);
          try {
            h.forEach((O, R) => c.setValue($ + R * l, O, l === 4 ? "i32" : "i64"));
            let v = c._OrtCreateTensor($e(m), T, S, $, h.length, To(y));
            v === 0 && W(`Can't create tensor for input/output. session=${u}, index=${d}.`), t.push(v);
          } finally {
            c.stackRestore(U);
          }
        }, Ot = async (r, t, a, u, o, d, w = []) => {
          let c = k(), l = c.PTR_SIZE, m = je.get(r);
          if (!m) throw new Error(`cannot run inference. invalid session id: ${r}`);
          let h = m[0], g = m[1], y = m[2], T = m[3], S = m[4], U = m[5], $ = [];
          if (w.length > 0) {
            if (T) throw new Error("LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.");
            for (let z of w) {
              let j = Ct.get(z);
              if (j === void 0) throw new Error(`cannot run inference. invalid LoRA adapter id: ${z}`);
              $.push(j);
            }
          }
          let v = t.length, O = u.length, R = 0, C = [], G = [], b = [], Q = [], H = [], ue = c.stackSave(), he = c.stackAlloc(v * l), I = c.stackAlloc(v * l), J = c.stackAlloc(O * l), Re = c.stackAlloc(O * l);
          try {
            for (let L of w) ze.set(L, (ze.get(L) ?? 0) + 1);
            [R, C] = ho(d, $), De("wasm prepareInputOutputTensor");
            for (let L = 0; L < v; L++) await vo(a[L], G, Q, r, g[t[L]], t[L], S);
            for (let L = 0; L < O; L++) await vo(o[L], b, Q, r, y[u[L]], v + u[L], S);
            Pe("wasm prepareInputOutputTensor");
            for (let L = 0; L < v; L++) c.setValue(he + L * l, G[L], "*"), c.setValue(I + L * l, g[t[L]], "*");
            for (let L = 0; L < O; L++) c.setValue(J + L * l, b[L], "*"), c.setValue(Re + L * l, y[u[L]], "*");
            c.jsepOnRunStart?.(h), c.webnnOnRunStart?.(h);
            let z;
            z = await c._OrtRun(h, I, he, v, Re, O, J, R), z !== 0 && W("failed to call OrtRun().");
            let j = [], Ne = [];
            De("wasm ProcessOutputTensor");
            for (let L = 0; L < O; L++) {
              let ne = Number(c.getValue(J + L * l, "*"));
              if (ne === b[L] || H.includes(b[L])) {
                j.push(o[L]), ne !== b[L] && c._OrtReleaseTensor(ne) !== 0 && W("Can't release tensor.");
                continue;
              }
              let Je = c.stackSave(), oe = c.stackAlloc(4 * l), we = false, q, X = 0;
              try {
                c._OrtGetTensorData(ne, oe, oe + l, oe + 2 * l, oe + 3 * l) !== 0 && W(`Can't access output tensor data on index ${L}.`);
                let Fe = l === 4 ? "i32" : "i64", be = Number(c.getValue(oe, Fe));
                X = c.getValue(oe + l, "*");
                let ve = c.getValue(oe + l * 2, "*"), at = Number(c.getValue(oe + l * 3, Fe)), ae = [];
                for (let Z = 0; Z < at; Z++) ae.push(Number(c.getValue(ve + Z * l, Fe)));
                c._OrtFree(ve) !== 0 && W("Can't free memory for tensor dims.");
                let F = ae.reduce((Z, V) => Z * V, 1);
                q = Dt(be);
                let ye = T?.outputPreferredLocations[u[L]];
                if (q === "string") {
                  if (ye === "gpu-buffer" || ye === "ml-tensor") throw new Error("String tensor is not supported on GPU.");
                  let Z = [];
                  for (let V = 0; V < F; V++) {
                    let ee = c.getValue(X + V * l, "*"), me = c.getValue(X + (V + 1) * l, "*"), Ze = V === F - 1 ? void 0 : me - ee;
                    Z.push(c.UTF8ToString(ee, Ze));
                  }
                  j.push([q, ae, Z, "cpu"]);
                } else if (ye === "gpu-buffer" && F > 0) {
                  let Z = c.jsepGetBuffer;
                  if (!Z) throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');
                  let V = Z(X), ee = He(be, F);
                  if (ee === void 0 || !Pt(q)) throw new Error(`Unsupported data type: ${q}`);
                  we = true, j.push([q, ae, { gpuBuffer: V, download: c.jsepCreateDownloader(V, ee, q), dispose: () => {
                    c._OrtReleaseTensor(ne) !== 0 && W("Can't release tensor.");
                  } }, "gpu-buffer"]);
                } else if (ye === "ml-tensor" && F > 0) {
                  let Z = c.webnnEnsureTensor, V = c.webnnIsGraphInputOutputTypeSupported;
                  if (!Z || !V) throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');
                  if (He(be, F) === void 0 || !xt(q)) throw new Error(`Unsupported data type: ${q}`);
                  if (!V(r, q, false)) throw new Error(`preferredLocation "ml-tensor" for ${q} output is not supported by current WebNN Context.`);
                  let me = await Z(r, X, be, ae, false);
                  we = true, j.push([q, ae, { mlTensor: me, download: c.webnnCreateMLTensorDownloader(X, q), dispose: () => {
                    c.webnnReleaseTensorId(X), c._OrtReleaseTensor(ne);
                  } }, "ml-tensor"]);
                } else if (ye === "ml-tensor-cpu-output" && F > 0) {
                  let Z = c.webnnCreateMLTensorDownloader(X, q)(), V = j.length;
                  we = true, Ne.push((async () => {
                    let ee = [V, await Z];
                    return c.webnnReleaseTensorId(X), c._OrtReleaseTensor(ne), ee;
                  })()), j.push([q, ae, [], "cpu"]);
                } else {
                  let Z = go(q), V = new Z(F);
                  new Uint8Array(V.buffer, V.byteOffset, V.byteLength).set(c.HEAPU8.subarray(X, X + V.byteLength)), j.push([q, ae, V, "cpu"]);
                }
              } finally {
                c.stackRestore(Je), q === "string" && X && c._free(X), we || c._OrtReleaseTensor(ne);
              }
            }
            T && !S && (c._OrtClearBoundOutputs(T.handle) !== 0 && W("Can't clear bound outputs."), je.set(r, [h, g, y, T, S, false]));
            for (let [L, ne] of await Promise.all(Ne)) j[L][2] = ne;
            return Pe("wasm ProcessOutputTensor"), j;
          } finally {
            c.webnnOnRunEnd?.(h), c.stackRestore(ue), G.forEach((z) => c._OrtReleaseTensor(z)), b.forEach((z) => c._OrtReleaseTensor(z)), Q.forEach((z) => c._free(z)), R !== 0 && c._OrtReleaseRunOptions(R), C.forEach((z) => c._free(z));
            for (let z of w) {
              let j = ze.get(z) - 1;
              j === 0 ? ze.delete(z) : ze.set(z, j);
            }
          }
        }, It = (r) => {
          let t = k(), a = je.get(r);
          if (!a) throw new Error("invalid session id");
          let u = a[0], o = t._OrtEndProfiling(u);
          o === 0 && W("Can't get an profile file name."), t._OrtFree(o);
        }, Lt = (r) => {
          let t = [];
          for (let a of r) {
            let u = a[2];
            !Array.isArray(u) && "buffer" in u && t.push(u.buffer);
          }
          return t;
        };
      });
      Ft = M(() => {
        "use strict";
        Te();
        dr();
        Ue();
        gt();
        Ut();
        Se = () => !!Y.wasm.proxy && typeof document < "u", ot = false, Rt = false, Nt = false, yr = /* @__PURE__ */ new Map(), Ve = (r, t) => {
          let a = yr.get(r);
          a ? a.push(t) : yr.set(r, [t]);
        }, Ye = () => {
          if (ot || !Rt || Nt || !fe) throw new Error("worker not ready");
        }, ks = (r) => {
          switch (r.data.type) {
            case "init-wasm":
              ot = false, r.data.err ? (Nt = true, br[1](r.data.err)) : (Rt = true, br[0]()), Mt && (URL.revokeObjectURL(Mt), Mt = void 0);
              break;
            case "init-ep":
            case "copy-from":
            case "create":
            case "release":
            case "run":
            case "end-profiling": {
              let t = yr.get(r.data.type);
              r.data.err ? t.shift()[1](r.data.err) : t.shift()[0](r.data.out);
              break;
            }
            default:
          }
        }, Io = async () => {
          if (!Rt) {
            if (ot) throw new Error("multiple calls to 'initWasm()' detected.");
            if (Nt) throw new Error("previous call to 'initWasm()' failed.");
            if (ot = true, Se()) return new Promise((r, t) => {
              fe?.terminate(), lo().then(([a, u]) => {
                try {
                  fe = u, fe.onerror = (d) => t(d), fe.onmessage = ks, br = [r, t];
                  let o = { type: "init-wasm", in: Y };
                  !o.in.wasm.wasmPaths && (a || pr) && (o.in.wasm.wasmPaths = { wasm: new URL("ort-wasm-simd-threaded.wasm", "https://www.chess.com/").href }), fe.postMessage(o), Mt = a;
                } catch (o) {
                  t(o);
                }
              }, t);
            });
            try {
              await Et(Y.wasm), await Tt(Y), Rt = true;
            } catch (r) {
              throw Nt = true, r;
            } finally {
              ot = false;
            }
          }
        }, Lo = async (r) => {
          if (Se()) return Ye(), new Promise((t, a) => {
            Ve("init-ep", [t, a]);
            let u = { type: "init-ep", in: { epName: r, env: Y } };
            fe.postMessage(u);
          });
          await St(Y, r);
        }, Bo = async (r) => Se() ? (Ye(), new Promise((t, a) => {
          Ve("copy-from", [t, a]);
          let u = { type: "copy-from", in: { buffer: r } };
          fe.postMessage(u, [r.buffer]);
        })) : rt(r), _o = async (r, t) => {
          if (Se()) {
            if (t?.preferredOutputLocation) throw new Error('session option "preferredOutputLocation" is not supported for proxy.');
            return Ye(), new Promise((a, u) => {
              Ve("create", [a, u]);
              let o = { type: "create", in: { model: r, options: { ...t } } }, d = [];
              r instanceof Uint8Array && d.push(r.buffer), fe.postMessage(o, d);
            });
          } else return vt(r, t);
        }, Do = async (r) => {
          if (Se()) return Ye(), new Promise((t, a) => {
            Ve("release", [t, a]);
            let u = { type: "release", in: r };
            fe.postMessage(u);
          });
          At(r);
        }, Po = async (r) => {
          if (Se()) throw new Error("LoRA adapter is not supported for proxy.");
          let t = typeof r == "string" ? await Me(r) : r;
          return Ao(t);
        }, xo = async (r) => {
          if (Se()) throw new Error("LoRA adapter is not supported for proxy.");
          Oo(r);
        }, Uo = async (r, t, a, u, o, d, w) => {
          if (Se()) {
            if (w.length > 0) throw new Error("LoRA adapter is not supported for proxy.");
            if (a.some((c) => c[3] !== "cpu")) throw new Error("input tensor on GPU is not supported for proxy.");
            if (o.some((c) => c)) throw new Error("pre-allocated output tensor is not supported for proxy.");
            return Ye(), new Promise((c, l) => {
              Ve("run", [c, l]);
              let m = a, h = { type: "run", in: { sessionId: r, inputIndices: t, inputs: m, outputIndices: u, options: d } };
              fe.postMessage(h, Lt(m));
            });
          } else return Ot(r, t, a, u, o, d, w);
        }, Co = async (r) => {
          if (Se()) return Ye(), new Promise((t, a) => {
            Ve("end-profiling", [t, a]);
            let u = { type: "end-profiling", in: r };
            fe.postMessage(u);
          });
          It(r);
        };
      });
      gr = M(() => {
        "use strict";
        Te();
        Ft();
        qe = class {
          async loadAdapter(t) {
            de(), this.adapterId = await Po(t), le();
          }
          async dispose() {
            return xo(this.adapterId);
          }
        };
      });
      Ro = M(() => {
        "use strict";
        Te();
        gr();
        Ft();
        wr();
        yt();
        Ut();
        Mo = (r, t) => {
          switch (r.location) {
            case "cpu":
              return [r.type, r.dims, r.data, "cpu"];
            case "gpu-buffer":
              return [r.type, r.dims, { gpuBuffer: r.gpuBuffer }, "gpu-buffer"];
            case "ml-tensor":
              return [r.type, r.dims, { mlTensor: r.mlTensor }, "ml-tensor"];
            default:
              throw new Error(`invalid data location: ${r.location} for ${t()}`);
          }
        }, Ws = (r) => {
          switch (r[3]) {
            case "cpu":
              return new pe(r[0], r[2], r[1]);
            case "gpu-buffer": {
              let t = r[0];
              if (!Pt(t)) throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);
              let { gpuBuffer: a, download: u, dispose: o } = r[2];
              return pe.fromGpuBuffer(a, { dataType: t, dims: r[1], download: u, dispose: o });
            }
            case "ml-tensor": {
              let t = r[0];
              if (!xt(t)) throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);
              let { mlTensor: a, download: u, dispose: o } = r[2];
              return pe.fromMLTensor(a, { dataType: t, dims: r[1], download: u, dispose: o });
            }
            default:
              throw new Error(`invalid data location: ${r[3]}`);
          }
        }, kt = class {
          async fetchModelAndCopyToWasmMemory(t) {
            return Bo(await Me(t));
          }
          async loadModel(t, a) {
            de();
            let u;
            typeof t == "string" ? u = await this.fetchModelAndCopyToWasmMemory(t) : u = t, [this.sessionId, this.inputNames, this.outputNames, this.inputMetadata, this.outputMetadata] = await _o(u, a), le();
          }
          async dispose() {
            return Do(this.sessionId);
          }
          async run(t, a, u, o = []) {
            de();
            let d = o.map((S) => {
              if (!(S instanceof qe)) throw new Error("LoRA adapter was not created by the WebAssembly backend.");
              return S.adapterId;
            }), w = [], c = [];
            Object.entries(t).forEach((S) => {
              let U = S[0], $ = S[1], v = this.inputNames.indexOf(U);
              if (v === -1) throw new Error(`invalid input '${U}'`);
              w.push($), c.push(v);
            });
            let l = [], m = [];
            Object.entries(a).forEach((S) => {
              let U = S[0], $ = S[1], v = this.outputNames.indexOf(U);
              if (v === -1) throw new Error(`invalid output '${U}'`);
              l.push($), m.push(v);
            });
            let h = w.map((S, U) => Mo(S, () => `input "${this.inputNames[c[U]]}"`)), g = l.map((S, U) => S ? Mo(S, () => `output "${this.outputNames[m[U]]}"`) : null), y = await Uo(this.sessionId, c, h, m, g, u, d), T = {};
            for (let S = 0; S < y.length; S++) T[this.outputNames[m[S]]] = l[S] ?? Ws(y[S]);
            return le(), T;
          }
          startProfiling() {
          }
          endProfiling() {
            Co(this.sessionId);
          }
        };
      });
      Fo = M(() => {
        "use strict";
        No = (r) => {
          if (r?.epContextDataRead) throw new Error('session option "epContextDataRead" is not supported by ONNX Runtime Web');
        };
      });
      Wo = {};
      pt(Wo, { OnnxruntimeWebAssemblyBackend: () => Wt, initializeFlags: () => ko, wasmBackend: () => Gs });
      Go = M(() => {
        "use strict";
        Te();
        gr();
        Ft();
        Ro();
        Fo();
        ko = () => {
          (typeof Y.wasm.initTimeout != "number" || Y.wasm.initTimeout < 0) && (Y.wasm.initTimeout = 0);
          let r = Y.wasm.simd;
          if (typeof r != "boolean" && r !== void 0 && r !== "fixed" && r !== "relaxed" && (console.warn(`Property "env.wasm.simd" is set to unknown value "${r}". Reset it to \`false\` and ignore SIMD feature checking.`), Y.wasm.simd = false), typeof Y.wasm.proxy != "boolean" && (Y.wasm.proxy = false), typeof Y.wasm.trace != "boolean" && (Y.wasm.trace = false), typeof Y.wasm.numThreads != "number" || !Number.isInteger(Y.wasm.numThreads) || Y.wasm.numThreads <= 0) if (typeof self < "u" && !self.crossOriginIsolated) Y.wasm.numThreads = 1;
          else {
            let t = typeof navigator > "u" ? or("node:os").cpus().length : navigator.hardwareConcurrency;
            Y.wasm.numThreads = Math.min(4, Math.ceil((t || 1) / 2));
          }
        }, Wt = class {
          async init(t) {
            ko(), await Io(), await Lo(t);
          }
          async createInferenceSessionHandler(t, a) {
            No(a);
            let u = new kt();
            return await u.loadModel(t, a), u;
          }
          async createLoraAdapterHandler(t) {
            let a = new qe();
            return await a.loadAdapter(t), a;
          }
        }, Gs = new Wt();
      });
      Te();
      Te();
      Te();
      Kn = "1.31.1";
      Hu = cr;
      {
        let r = (Go(), ar(Wo)).wasmBackend;
        et("cpu", r, 10), et("wasm", r, 10);
      }
      Object.defineProperty(Y.versions, "web", { value: Kn, enumerable: true });
    }
  });

  // src/main.js
  init_ort_wasm_bundle_min();

  // node_modules/chess.js/dist/esm/chess.js
  function rootNode(comment) {
    return comment !== null ? { comment, variations: [] } : { variations: [] };
  }
  function node(move, suffix, nag, comment, variations) {
    const node2 = { move, variations };
    if (suffix) {
      node2.suffix = suffix;
    }
    if (nag) {
      node2.nag = nag;
    }
    if (comment !== null) {
      node2.comment = comment;
    }
    return node2;
  }
  function lineToTree(...nodes) {
    const [root, ...rest] = nodes;
    let parent = root;
    for (const child of rest) {
      if (child !== null) {
        parent.variations = [child, ...child.variations];
        child.variations = [];
        parent = child;
      }
    }
    return root;
  }
  function pgn(headers, game) {
    if (game.marker && game.marker.comment) {
      let node2 = game.root;
      while (true) {
        const next = node2.variations[0];
        if (!next) {
          node2.comment = game.marker.comment;
          break;
        }
        node2 = next;
      }
    }
    return {
      headers,
      root: game.root,
      result: (game.marker && game.marker.result) ?? void 0
    };
  }
  function peg$subclass(child, parent) {
    function C() {
      this.constructor = child;
    }
    C.prototype = parent.prototype;
    child.prototype = new C();
  }
  function peg$SyntaxError(message, expected, found, location2) {
    var self2 = Error.call(this, message);
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(self2, peg$SyntaxError.prototype);
    }
    self2.expected = expected;
    self2.found = found;
    self2.location = location2;
    self2.name = "SyntaxError";
    return self2;
  }
  peg$subclass(peg$SyntaxError, Error);
  function peg$padEnd(str, targetLength, padString) {
    padString = padString || " ";
    if (str.length > targetLength) {
      return str;
    }
    targetLength -= str.length;
    padString += padString.repeat(targetLength);
    return str + padString.slice(0, targetLength);
  }
  peg$SyntaxError.prototype.format = function(sources) {
    var str = "Error: " + this.message;
    if (this.location) {
      var src = null;
      var k2;
      for (k2 = 0; k2 < sources.length; k2++) {
        if (sources[k2].source === this.location.source) {
          src = sources[k2].text.split(/\r\n|\n|\r/g);
          break;
        }
      }
      var s = this.location.start;
      var offset_s = this.location.source && typeof this.location.source.offset === "function" ? this.location.source.offset(s) : s;
      var loc = this.location.source + ":" + offset_s.line + ":" + offset_s.column;
      if (src) {
        var e = this.location.end;
        var filler = peg$padEnd("", offset_s.line.toString().length, " ");
        var line = src[s.line - 1];
        var last = s.line === e.line ? e.column : line.length + 1;
        var hatLen = last - s.column || 1;
        str += "\n --> " + loc + "\n" + filler + " |\n" + offset_s.line + " | " + line + "\n" + filler + " | " + peg$padEnd("", s.column - 1, " ") + peg$padEnd("", hatLen, "^");
      } else {
        str += "\n at " + loc;
      }
    }
    return str;
  };
  peg$SyntaxError.buildMessage = function(expected, found) {
    var DESCRIBE_EXPECTATION_FNS = {
      literal: function(expectation) {
        return '"' + literalEscape(expectation.text) + '"';
      },
      class: function(expectation) {
        var escapedParts = expectation.parts.map(function(part) {
          return Array.isArray(part) ? classEscape(part[0]) + "-" + classEscape(part[1]) : classEscape(part);
        });
        return "[" + (expectation.inverted ? "^" : "") + escapedParts.join("") + "]";
      },
      any: function() {
        return "any character";
      },
      end: function() {
        return "end of input";
      },
      other: function(expectation) {
        return expectation.description;
      }
    };
    function hex(ch) {
      return ch.charCodeAt(0).toString(16).toUpperCase();
    }
    function literalEscape(s) {
      return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
        return "\\x0" + hex(ch);
      }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
        return "\\x" + hex(ch);
      });
    }
    function classEscape(s) {
      return s.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
        return "\\x0" + hex(ch);
      }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
        return "\\x" + hex(ch);
      });
    }
    function describeExpectation(expectation) {
      return DESCRIBE_EXPECTATION_FNS[expectation.type](expectation);
    }
    function describeExpected(expected2) {
      var descriptions = expected2.map(describeExpectation);
      var i, j;
      descriptions.sort();
      if (descriptions.length > 0) {
        for (i = 1, j = 1; i < descriptions.length; i++) {
          if (descriptions[i - 1] !== descriptions[i]) {
            descriptions[j] = descriptions[i];
            j++;
          }
        }
        descriptions.length = j;
      }
      switch (descriptions.length) {
        case 1:
          return descriptions[0];
        case 2:
          return descriptions[0] + " or " + descriptions[1];
        default:
          return descriptions.slice(0, -1).join(", ") + ", or " + descriptions[descriptions.length - 1];
      }
    }
    function describeFound(found2) {
      return found2 ? '"' + literalEscape(found2) + '"' : "end of input";
    }
    return "Expected " + describeExpected(expected) + " but " + describeFound(found) + " found.";
  };
  function peg$parse(input, options) {
    options = options !== void 0 ? options : {};
    var peg$FAILED = {};
    var peg$source = options.grammarSource;
    var peg$startRuleFunctions = { pgn: peg$parsepgn };
    var peg$startRuleFunction = peg$parsepgn;
    var peg$c0 = "[";
    var peg$c1 = '"';
    var peg$c2 = "]";
    var peg$c3 = ".";
    var peg$c4 = "O-O-O";
    var peg$c5 = "O-O";
    var peg$c6 = "0-0-0";
    var peg$c7 = "0-0";
    var peg$c8 = "$";
    var peg$c9 = "{";
    var peg$c10 = "}";
    var peg$c11 = ";";
    var peg$c12 = "(";
    var peg$c13 = ")";
    var peg$c14 = "1-0";
    var peg$c15 = "0-1";
    var peg$c16 = "1/2-1/2";
    var peg$c17 = "*";
    var peg$r0 = /^[a-zA-Z]/;
    var peg$r1 = /^[^"]/;
    var peg$r2 = /^[0-9]/;
    var peg$r3 = /^[.]/;
    var peg$r4 = /^[a-zA-Z1-8\-=]/;
    var peg$r5 = /^[+#]/;
    var peg$r6 = /^[!?]/;
    var peg$r7 = /^[^}]/;
    var peg$r8 = /^[^\r\n]/;
    var peg$r9 = /^[ \t\r\n]/;
    var peg$e0 = peg$otherExpectation("tag pair");
    var peg$e1 = peg$literalExpectation("[", false);
    var peg$e2 = peg$literalExpectation('"', false);
    var peg$e3 = peg$literalExpectation("]", false);
    var peg$e4 = peg$otherExpectation("tag name");
    var peg$e5 = peg$classExpectation([["a", "z"], ["A", "Z"]], false, false);
    var peg$e6 = peg$otherExpectation("tag value");
    var peg$e7 = peg$classExpectation(['"'], true, false);
    var peg$e8 = peg$otherExpectation("move number");
    var peg$e9 = peg$classExpectation([["0", "9"]], false, false);
    var peg$e10 = peg$literalExpectation(".", false);
    var peg$e11 = peg$classExpectation(["."], false, false);
    var peg$e12 = peg$otherExpectation("standard algebraic notation");
    var peg$e13 = peg$literalExpectation("O-O-O", false);
    var peg$e14 = peg$literalExpectation("O-O", false);
    var peg$e15 = peg$literalExpectation("0-0-0", false);
    var peg$e16 = peg$literalExpectation("0-0", false);
    var peg$e17 = peg$classExpectation([["a", "z"], ["A", "Z"], ["1", "8"], "-", "="], false, false);
    var peg$e18 = peg$classExpectation(["+", "#"], false, false);
    var peg$e19 = peg$otherExpectation("suffix annotation");
    var peg$e20 = peg$classExpectation(["!", "?"], false, false);
    var peg$e21 = peg$otherExpectation("NAG");
    var peg$e22 = peg$literalExpectation("$", false);
    var peg$e23 = peg$otherExpectation("brace comment");
    var peg$e24 = peg$literalExpectation("{", false);
    var peg$e25 = peg$classExpectation(["}"], true, false);
    var peg$e26 = peg$literalExpectation("}", false);
    var peg$e27 = peg$otherExpectation("rest of line comment");
    var peg$e28 = peg$literalExpectation(";", false);
    var peg$e29 = peg$classExpectation(["\r", "\n"], true, false);
    var peg$e30 = peg$otherExpectation("variation");
    var peg$e31 = peg$literalExpectation("(", false);
    var peg$e32 = peg$literalExpectation(")", false);
    var peg$e33 = peg$otherExpectation("game termination marker");
    var peg$e34 = peg$literalExpectation("1-0", false);
    var peg$e35 = peg$literalExpectation("0-1", false);
    var peg$e36 = peg$literalExpectation("1/2-1/2", false);
    var peg$e37 = peg$literalExpectation("*", false);
    var peg$e38 = peg$otherExpectation("whitespace");
    var peg$e39 = peg$classExpectation([" ", "	", "\r", "\n"], false, false);
    var peg$f0 = function(headers, game) {
      return pgn(headers, game);
    };
    var peg$f1 = function(tagPairs) {
      return Object.fromEntries(tagPairs);
    };
    var peg$f2 = function(tagName, tagValue) {
      return [tagName, tagValue];
    };
    var peg$f3 = function(root, marker) {
      return { root, marker };
    };
    var peg$f4 = function(comment, moves) {
      return lineToTree(rootNode(comment), ...moves.flat());
    };
    var peg$f5 = function(san, suffix, nag, comment, variations) {
      return node(san, suffix, nag, comment, variations);
    };
    var peg$f6 = function(nag) {
      return nag;
    };
    var peg$f7 = function(comment) {
      return comment.replace(/[\r\n]+/g, " ");
    };
    var peg$f8 = function(comment) {
      return comment.trim();
    };
    var peg$f9 = function(line) {
      return line;
    };
    var peg$f10 = function(result, comment) {
      return { result, comment };
    };
    var peg$currPos = options.peg$currPos | 0;
    var peg$posDetailsCache = [{ line: 1, column: 1 }];
    var peg$maxFailPos = peg$currPos;
    var peg$maxFailExpected = options.peg$maxFailExpected || [];
    var peg$silentFails = options.peg$silentFails | 0;
    var peg$result;
    if (options.startRule) {
      if (!(options.startRule in peg$startRuleFunctions)) {
        throw new Error(`Can't start parsing from rule "` + options.startRule + '".');
      }
      peg$startRuleFunction = peg$startRuleFunctions[options.startRule];
    }
    function peg$literalExpectation(text, ignoreCase) {
      return { type: "literal", text, ignoreCase };
    }
    function peg$classExpectation(parts, inverted, ignoreCase) {
      return { type: "class", parts, inverted, ignoreCase };
    }
    function peg$endExpectation() {
      return { type: "end" };
    }
    function peg$otherExpectation(description) {
      return { type: "other", description };
    }
    function peg$computePosDetails(pos) {
      var details = peg$posDetailsCache[pos];
      var p;
      if (details) {
        return details;
      } else {
        if (pos >= peg$posDetailsCache.length) {
          p = peg$posDetailsCache.length - 1;
        } else {
          p = pos;
          while (!peg$posDetailsCache[--p]) {
          }
        }
        details = peg$posDetailsCache[p];
        details = {
          line: details.line,
          column: details.column
        };
        while (p < pos) {
          if (input.charCodeAt(p) === 10) {
            details.line++;
            details.column = 1;
          } else {
            details.column++;
          }
          p++;
        }
        peg$posDetailsCache[pos] = details;
        return details;
      }
    }
    function peg$computeLocation(startPos, endPos, offset) {
      var startPosDetails = peg$computePosDetails(startPos);
      var endPosDetails = peg$computePosDetails(endPos);
      var res = {
        source: peg$source,
        start: {
          offset: startPos,
          line: startPosDetails.line,
          column: startPosDetails.column
        },
        end: {
          offset: endPos,
          line: endPosDetails.line,
          column: endPosDetails.column
        }
      };
      return res;
    }
    function peg$fail(expected) {
      if (peg$currPos < peg$maxFailPos) {
        return;
      }
      if (peg$currPos > peg$maxFailPos) {
        peg$maxFailPos = peg$currPos;
        peg$maxFailExpected = [];
      }
      peg$maxFailExpected.push(expected);
    }
    function peg$buildStructuredError(expected, found, location2) {
      return new peg$SyntaxError(
        peg$SyntaxError.buildMessage(expected, found),
        expected,
        found,
        location2
      );
    }
    function peg$parsepgn() {
      var s0, s1, s2;
      s0 = peg$currPos;
      s1 = peg$parsetagPairSection();
      s2 = peg$parsemoveTextSection();
      s0 = peg$f0(s1, s2);
      return s0;
    }
    function peg$parsetagPairSection() {
      var s0, s1, s2;
      s0 = peg$currPos;
      s1 = [];
      s2 = peg$parsetagPair();
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        s2 = peg$parsetagPair();
      }
      s2 = peg$parse_();
      s0 = peg$f1(s1);
      return s0;
    }
    function peg$parsetagPair() {
      var s0, s2, s4, s6, s7, s8, s10;
      peg$silentFails++;
      s0 = peg$currPos;
      peg$parse_();
      if (input.charCodeAt(peg$currPos) === 91) {
        s2 = peg$c0;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e1);
        }
      }
      if (s2 !== peg$FAILED) {
        peg$parse_();
        s4 = peg$parsetagName();
        if (s4 !== peg$FAILED) {
          peg$parse_();
          if (input.charCodeAt(peg$currPos) === 34) {
            s6 = peg$c1;
            peg$currPos++;
          } else {
            s6 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e2);
            }
          }
          if (s6 !== peg$FAILED) {
            s7 = peg$parsetagValue();
            if (input.charCodeAt(peg$currPos) === 34) {
              s8 = peg$c1;
              peg$currPos++;
            } else {
              s8 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e2);
              }
            }
            if (s8 !== peg$FAILED) {
              peg$parse_();
              if (input.charCodeAt(peg$currPos) === 93) {
                s10 = peg$c2;
                peg$currPos++;
              } else {
                s10 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e3);
                }
              }
              if (s10 !== peg$FAILED) {
                s0 = peg$f2(s4, s7);
              } else {
                peg$currPos = s0;
                s0 = peg$FAILED;
              }
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        if (peg$silentFails === 0) {
          peg$fail(peg$e0);
        }
      }
      return s0;
    }
    function peg$parsetagName() {
      var s0, s1, s2;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r0.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e5);
        }
      }
      if (s2 !== peg$FAILED) {
        while (s2 !== peg$FAILED) {
          s1.push(s2);
          s2 = input.charAt(peg$currPos);
          if (peg$r0.test(s2)) {
            peg$currPos++;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e5);
            }
          }
        }
      } else {
        s1 = peg$FAILED;
      }
      if (s1 !== peg$FAILED) {
        s0 = input.substring(s0, peg$currPos);
      } else {
        s0 = s1;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e4);
        }
      }
      return s0;
    }
    function peg$parsetagValue() {
      var s0, s1, s2;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r1.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e7);
        }
      }
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        s2 = input.charAt(peg$currPos);
        if (peg$r1.test(s2)) {
          peg$currPos++;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e7);
          }
        }
      }
      s0 = input.substring(s0, peg$currPos);
      peg$silentFails--;
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e6);
      }
      return s0;
    }
    function peg$parsemoveTextSection() {
      var s0, s1, s3;
      s0 = peg$currPos;
      s1 = peg$parseline();
      peg$parse_();
      s3 = peg$parsegameTerminationMarker();
      if (s3 === peg$FAILED) {
        s3 = null;
      }
      peg$parse_();
      s0 = peg$f3(s1, s3);
      return s0;
    }
    function peg$parseline() {
      var s0, s1, s2, s3;
      s0 = peg$currPos;
      s1 = peg$parsecomment();
      if (s1 === peg$FAILED) {
        s1 = null;
      }
      s2 = [];
      s3 = peg$parsemove();
      while (s3 !== peg$FAILED) {
        s2.push(s3);
        s3 = peg$parsemove();
      }
      s0 = peg$f4(s1, s2);
      return s0;
    }
    function peg$parsemove() {
      var s0, s4, s5, s6, s7, s8, s9, s10;
      s0 = peg$currPos;
      peg$parse_();
      peg$parsemoveNumber();
      peg$parse_();
      s4 = peg$parsesan();
      if (s4 !== peg$FAILED) {
        s5 = peg$parsesuffixAnnotation();
        if (s5 === peg$FAILED) {
          s5 = null;
        }
        s6 = [];
        s7 = peg$parsenag();
        while (s7 !== peg$FAILED) {
          s6.push(s7);
          s7 = peg$parsenag();
        }
        s7 = peg$parse_();
        s8 = peg$parsecomment();
        if (s8 === peg$FAILED) {
          s8 = null;
        }
        s9 = [];
        s10 = peg$parsevariation();
        while (s10 !== peg$FAILED) {
          s9.push(s10);
          s10 = peg$parsevariation();
        }
        s0 = peg$f5(s4, s5, s6, s8, s9);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      return s0;
    }
    function peg$parsemoveNumber() {
      var s0, s1, s2, s3, s4, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r2.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e9);
        }
      }
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        s2 = input.charAt(peg$currPos);
        if (peg$r2.test(s2)) {
          peg$currPos++;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e9);
          }
        }
      }
      if (input.charCodeAt(peg$currPos) === 46) {
        s2 = peg$c3;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e10);
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = peg$parse_();
        s4 = [];
        s5 = input.charAt(peg$currPos);
        if (peg$r3.test(s5)) {
          peg$currPos++;
        } else {
          s5 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e11);
          }
        }
        while (s5 !== peg$FAILED) {
          s4.push(s5);
          s5 = input.charAt(peg$currPos);
          if (peg$r3.test(s5)) {
            peg$currPos++;
          } else {
            s5 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e11);
            }
          }
        }
        s1 = [s1, s2, s3, s4];
        s0 = s1;
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e8);
        }
      }
      return s0;
    }
    function peg$parsesan() {
      var s0, s1, s2, s3, s4, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = peg$currPos;
      if (input.substr(peg$currPos, 5) === peg$c4) {
        s2 = peg$c4;
        peg$currPos += 5;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e13);
        }
      }
      if (s2 === peg$FAILED) {
        if (input.substr(peg$currPos, 3) === peg$c5) {
          s2 = peg$c5;
          peg$currPos += 3;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e14);
          }
        }
        if (s2 === peg$FAILED) {
          if (input.substr(peg$currPos, 5) === peg$c6) {
            s2 = peg$c6;
            peg$currPos += 5;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e15);
            }
          }
          if (s2 === peg$FAILED) {
            if (input.substr(peg$currPos, 3) === peg$c7) {
              s2 = peg$c7;
              peg$currPos += 3;
            } else {
              s2 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e16);
              }
            }
            if (s2 === peg$FAILED) {
              s2 = peg$currPos;
              s3 = input.charAt(peg$currPos);
              if (peg$r0.test(s3)) {
                peg$currPos++;
              } else {
                s3 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e5);
                }
              }
              if (s3 !== peg$FAILED) {
                s4 = [];
                s5 = input.charAt(peg$currPos);
                if (peg$r4.test(s5)) {
                  peg$currPos++;
                } else {
                  s5 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e17);
                  }
                }
                if (s5 !== peg$FAILED) {
                  while (s5 !== peg$FAILED) {
                    s4.push(s5);
                    s5 = input.charAt(peg$currPos);
                    if (peg$r4.test(s5)) {
                      peg$currPos++;
                    } else {
                      s5 = peg$FAILED;
                      if (peg$silentFails === 0) {
                        peg$fail(peg$e17);
                      }
                    }
                  }
                } else {
                  s4 = peg$FAILED;
                }
                if (s4 !== peg$FAILED) {
                  s3 = [s3, s4];
                  s2 = s3;
                } else {
                  peg$currPos = s2;
                  s2 = peg$FAILED;
                }
              } else {
                peg$currPos = s2;
                s2 = peg$FAILED;
              }
            }
          }
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = input.charAt(peg$currPos);
        if (peg$r5.test(s3)) {
          peg$currPos++;
        } else {
          s3 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e18);
          }
        }
        if (s3 === peg$FAILED) {
          s3 = null;
        }
        s2 = [s2, s3];
        s1 = s2;
      } else {
        peg$currPos = s1;
        s1 = peg$FAILED;
      }
      if (s1 !== peg$FAILED) {
        s0 = input.substring(s0, peg$currPos);
      } else {
        s0 = s1;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e12);
        }
      }
      return s0;
    }
    function peg$parsesuffixAnnotation() {
      var s0, s1, s2;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r6.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e20);
        }
      }
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        if (s1.length >= 2) {
          s2 = peg$FAILED;
        } else {
          s2 = input.charAt(peg$currPos);
          if (peg$r6.test(s2)) {
            peg$currPos++;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e20);
            }
          }
        }
      }
      if (s1.length < 1) {
        peg$currPos = s0;
        s0 = peg$FAILED;
      } else {
        s0 = s1;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e19);
        }
      }
      return s0;
    }
    function peg$parsenag() {
      var s0, s2, s3, s4, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      peg$parse_();
      if (input.charCodeAt(peg$currPos) === 36) {
        s2 = peg$c8;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e22);
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = peg$currPos;
        s4 = [];
        s5 = input.charAt(peg$currPos);
        if (peg$r2.test(s5)) {
          peg$currPos++;
        } else {
          s5 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e9);
          }
        }
        if (s5 !== peg$FAILED) {
          while (s5 !== peg$FAILED) {
            s4.push(s5);
            s5 = input.charAt(peg$currPos);
            if (peg$r2.test(s5)) {
              peg$currPos++;
            } else {
              s5 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e9);
              }
            }
          }
        } else {
          s4 = peg$FAILED;
        }
        if (s4 !== peg$FAILED) {
          s3 = input.substring(s3, peg$currPos);
        } else {
          s3 = s4;
        }
        if (s3 !== peg$FAILED) {
          s0 = peg$f6(s3);
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        if (peg$silentFails === 0) {
          peg$fail(peg$e21);
        }
      }
      return s0;
    }
    function peg$parsecomment() {
      var s0;
      s0 = peg$parsebraceComment();
      if (s0 === peg$FAILED) {
        s0 = peg$parserestOfLineComment();
      }
      return s0;
    }
    function peg$parsebraceComment() {
      var s0, s1, s2, s3, s4;
      peg$silentFails++;
      s0 = peg$currPos;
      if (input.charCodeAt(peg$currPos) === 123) {
        s1 = peg$c9;
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e24);
        }
      }
      if (s1 !== peg$FAILED) {
        s2 = peg$currPos;
        s3 = [];
        s4 = input.charAt(peg$currPos);
        if (peg$r7.test(s4)) {
          peg$currPos++;
        } else {
          s4 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e25);
          }
        }
        while (s4 !== peg$FAILED) {
          s3.push(s4);
          s4 = input.charAt(peg$currPos);
          if (peg$r7.test(s4)) {
            peg$currPos++;
          } else {
            s4 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e25);
            }
          }
        }
        s2 = input.substring(s2, peg$currPos);
        if (input.charCodeAt(peg$currPos) === 125) {
          s3 = peg$c10;
          peg$currPos++;
        } else {
          s3 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e26);
          }
        }
        if (s3 !== peg$FAILED) {
          s0 = peg$f7(s2);
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e23);
        }
      }
      return s0;
    }
    function peg$parserestOfLineComment() {
      var s0, s1, s2, s3, s4;
      peg$silentFails++;
      s0 = peg$currPos;
      if (input.charCodeAt(peg$currPos) === 59) {
        s1 = peg$c11;
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e28);
        }
      }
      if (s1 !== peg$FAILED) {
        s2 = peg$currPos;
        s3 = [];
        s4 = input.charAt(peg$currPos);
        if (peg$r8.test(s4)) {
          peg$currPos++;
        } else {
          s4 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e29);
          }
        }
        while (s4 !== peg$FAILED) {
          s3.push(s4);
          s4 = input.charAt(peg$currPos);
          if (peg$r8.test(s4)) {
            peg$currPos++;
          } else {
            s4 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e29);
            }
          }
        }
        s2 = input.substring(s2, peg$currPos);
        s0 = peg$f8(s2);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e27);
        }
      }
      return s0;
    }
    function peg$parsevariation() {
      var s0, s2, s3, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      peg$parse_();
      if (input.charCodeAt(peg$currPos) === 40) {
        s2 = peg$c12;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e31);
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = peg$parseline();
        if (s3 !== peg$FAILED) {
          peg$parse_();
          if (input.charCodeAt(peg$currPos) === 41) {
            s5 = peg$c13;
            peg$currPos++;
          } else {
            s5 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e32);
            }
          }
          if (s5 !== peg$FAILED) {
            s0 = peg$f9(s3);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        if (peg$silentFails === 0) {
          peg$fail(peg$e30);
        }
      }
      return s0;
    }
    function peg$parsegameTerminationMarker() {
      var s0, s1, s3;
      peg$silentFails++;
      s0 = peg$currPos;
      if (input.substr(peg$currPos, 3) === peg$c14) {
        s1 = peg$c14;
        peg$currPos += 3;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e34);
        }
      }
      if (s1 === peg$FAILED) {
        if (input.substr(peg$currPos, 3) === peg$c15) {
          s1 = peg$c15;
          peg$currPos += 3;
        } else {
          s1 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e35);
          }
        }
        if (s1 === peg$FAILED) {
          if (input.substr(peg$currPos, 7) === peg$c16) {
            s1 = peg$c16;
            peg$currPos += 7;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e36);
            }
          }
          if (s1 === peg$FAILED) {
            if (input.charCodeAt(peg$currPos) === 42) {
              s1 = peg$c17;
              peg$currPos++;
            } else {
              s1 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e37);
              }
            }
          }
        }
      }
      if (s1 !== peg$FAILED) {
        peg$parse_();
        s3 = peg$parsecomment();
        if (s3 === peg$FAILED) {
          s3 = null;
        }
        s0 = peg$f10(s1, s3);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e33);
        }
      }
      return s0;
    }
    function peg$parse_() {
      var s0, s1;
      peg$silentFails++;
      s0 = [];
      s1 = input.charAt(peg$currPos);
      if (peg$r9.test(s1)) {
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e39);
        }
      }
      while (s1 !== peg$FAILED) {
        s0.push(s1);
        s1 = input.charAt(peg$currPos);
        if (peg$r9.test(s1)) {
          peg$currPos++;
        } else {
          s1 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e39);
          }
        }
      }
      peg$silentFails--;
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e38);
      }
      return s0;
    }
    peg$result = peg$startRuleFunction();
    if (options.peg$library) {
      return (
        /** @type {any} */
        {
          peg$result,
          peg$currPos,
          peg$FAILED,
          peg$maxFailExpected,
          peg$maxFailPos
        }
      );
    }
    if (peg$result !== peg$FAILED && peg$currPos === input.length) {
      return peg$result;
    } else {
      if (peg$result !== peg$FAILED && peg$currPos < input.length) {
        peg$fail(peg$endExpectation());
      }
      throw peg$buildStructuredError(
        peg$maxFailExpected,
        peg$maxFailPos < input.length ? input.charAt(peg$maxFailPos) : null,
        peg$maxFailPos < input.length ? peg$computeLocation(peg$maxFailPos, peg$maxFailPos + 1) : peg$computeLocation(peg$maxFailPos, peg$maxFailPos)
      );
    }
  }
  var MASK64 = 0xffffffffffffffffn;
  function rotl(x, k2) {
    return (x << k2 | x >> 64n - k2) & 0xffffffffffffffffn;
  }
  function wrappingMul(x, y) {
    return x * y & MASK64;
  }
  function xoroshiro128(state) {
    return function() {
      let s0 = BigInt(state & MASK64);
      let s1 = BigInt(state >> 64n & MASK64);
      const result = wrappingMul(rotl(wrappingMul(s0, 5n), 7n), 9n);
      s1 ^= s0;
      s0 = (rotl(s0, 24n) ^ s1 ^ s1 << 16n) & MASK64;
      s1 = rotl(s1, 37n);
      state = s1 << 64n | s0;
      return result;
    };
  }
  var rand = xoroshiro128(0xa187eb39cdcaed8f31c4b365b102e01en);
  var PIECE_KEYS = Array.from({ length: 2 }, () => Array.from({ length: 6 }, () => Array.from({ length: 128 }, () => rand())));
  var EP_KEYS = Array.from({ length: 8 }, () => rand());
  var CASTLING_KEYS = Array.from({ length: 16 }, () => rand());
  var SIDE_KEY = rand();
  var WHITE = "w";
  var BLACK = "b";
  var PAWN = "p";
  var KNIGHT = "n";
  var BISHOP = "b";
  var ROOK = "r";
  var QUEEN = "q";
  var KING = "k";
  var DEFAULT_POSITION = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
  var Move = class {
    color;
    from;
    to;
    piece;
    captured;
    promotion;
    /**
     * @deprecated This field is deprecated and will be removed in version 2.0.0.
     * Please use move descriptor functions instead: `isCapture`, `isPromotion`,
     * `isEnPassant`, `isKingsideCastle`, `isQueensideCastle`, `isCastle`, and
     * `isBigPawn`
     */
    flags;
    san;
    lan;
    before;
    after;
    constructor(chess, internal) {
      const { color, piece, from, to: to2, flags, captured, promotion } = internal;
      const fromAlgebraic = algebraic(from);
      const toAlgebraic = algebraic(to2);
      this.color = color;
      this.piece = piece;
      this.from = fromAlgebraic;
      this.to = toAlgebraic;
      this.san = chess["_moveToSan"](internal, chess["_moves"]({ legal: true }));
      this.lan = fromAlgebraic + toAlgebraic;
      this.before = chess.fen();
      chess["_makeMove"](internal);
      this.after = chess.fen();
      chess["_undoMove"]();
      this.flags = "";
      for (const flag in BITS) {
        if (BITS[flag] & flags) {
          this.flags += FLAGS[flag];
        }
      }
      if (captured) {
        this.captured = captured;
      }
      if (promotion) {
        this.promotion = promotion;
        this.lan += promotion;
      }
    }
    isCapture() {
      return this.flags.indexOf(FLAGS["CAPTURE"]) > -1;
    }
    isPromotion() {
      return this.flags.indexOf(FLAGS["PROMOTION"]) > -1;
    }
    isEnPassant() {
      return this.flags.indexOf(FLAGS["EP_CAPTURE"]) > -1;
    }
    isKingsideCastle() {
      return this.flags.indexOf(FLAGS["KSIDE_CASTLE"]) > -1;
    }
    isQueensideCastle() {
      return this.flags.indexOf(FLAGS["QSIDE_CASTLE"]) > -1;
    }
    isBigPawn() {
      return this.flags.indexOf(FLAGS["BIG_PAWN"]) > -1;
    }
  };
  var EMPTY = -1;
  var FLAGS = {
    NORMAL: "n",
    CAPTURE: "c",
    BIG_PAWN: "b",
    EP_CAPTURE: "e",
    PROMOTION: "p",
    KSIDE_CASTLE: "k",
    QSIDE_CASTLE: "q",
    NULL_MOVE: "-"
  };
  var BITS = {
    NORMAL: 1,
    CAPTURE: 2,
    BIG_PAWN: 4,
    EP_CAPTURE: 8,
    PROMOTION: 16,
    KSIDE_CASTLE: 32,
    QSIDE_CASTLE: 64,
    NULL_MOVE: 128
  };
  var SEVEN_TAG_ROSTER = {
    Event: "?",
    Site: "?",
    Date: "????.??.??",
    Round: "?",
    White: "?",
    Black: "?",
    Result: "*"
  };
  var SUPLEMENTAL_TAGS = {
    WhiteTitle: null,
    BlackTitle: null,
    WhiteElo: null,
    BlackElo: null,
    WhiteUSCF: null,
    BlackUSCF: null,
    WhiteNA: null,
    BlackNA: null,
    WhiteType: null,
    BlackType: null,
    EventDate: null,
    EventSponsor: null,
    Section: null,
    Stage: null,
    Board: null,
    Opening: null,
    Variation: null,
    SubVariation: null,
    ECO: null,
    NIC: null,
    Time: null,
    UTCTime: null,
    UTCDate: null,
    TimeControl: null,
    SetUp: null,
    FEN: null,
    Termination: null,
    Annotator: null,
    Mode: null,
    PlyCount: null
  };
  var HEADER_TEMPLATE = {
    ...SEVEN_TAG_ROSTER,
    ...SUPLEMENTAL_TAGS
  };
  var Ox88 = {
    a8: 0,
    b8: 1,
    c8: 2,
    d8: 3,
    e8: 4,
    f8: 5,
    g8: 6,
    h8: 7,
    a7: 16,
    b7: 17,
    c7: 18,
    d7: 19,
    e7: 20,
    f7: 21,
    g7: 22,
    h7: 23,
    a6: 32,
    b6: 33,
    c6: 34,
    d6: 35,
    e6: 36,
    f6: 37,
    g6: 38,
    h6: 39,
    a5: 48,
    b5: 49,
    c5: 50,
    d5: 51,
    e5: 52,
    f5: 53,
    g5: 54,
    h5: 55,
    a4: 64,
    b4: 65,
    c4: 66,
    d4: 67,
    e4: 68,
    f4: 69,
    g4: 70,
    h4: 71,
    a3: 80,
    b3: 81,
    c3: 82,
    d3: 83,
    e3: 84,
    f3: 85,
    g3: 86,
    h3: 87,
    a2: 96,
    b2: 97,
    c2: 98,
    d2: 99,
    e2: 100,
    f2: 101,
    g2: 102,
    h2: 103,
    a1: 112,
    b1: 113,
    c1: 114,
    d1: 115,
    e1: 116,
    f1: 117,
    g1: 118,
    h1: 119
  };
  var PAWN_OFFSETS = {
    b: [16, 32, 17, 15],
    w: [-16, -32, -17, -15]
  };
  var PIECE_OFFSETS = {
    n: [-18, -33, -31, -14, 18, 33, 31, 14],
    b: [-17, -15, 17, 15],
    r: [-16, 1, 16, -1],
    q: [-17, -16, -15, 1, 17, 16, 15, -1],
    k: [-17, -16, -15, 1, 17, 16, 15, -1]
  };
  var ATTACKS = [
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    24,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    2,
    24,
    2,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    2,
    53,
    56,
    53,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    24,
    24,
    24,
    24,
    24,
    24,
    56,
    0,
    56,
    24,
    24,
    24,
    24,
    24,
    24,
    0,
    0,
    0,
    0,
    0,
    0,
    2,
    53,
    56,
    53,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    2,
    24,
    2,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    24,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    0,
    20
  ];
  var RAYS = [
    17,
    0,
    0,
    0,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    0,
    0,
    0,
    15,
    0,
    0,
    17,
    0,
    0,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    17,
    0,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    0,
    0,
    16,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    0,
    16,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    16,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    0,
    -1,
    -1,
    -1,
    -1,
    -1,
    -1,
    -1,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    -16,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    -16,
    0,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    -16,
    0,
    0,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    0,
    -17,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    0,
    0,
    -17,
    0,
    0,
    -15,
    0,
    0,
    0,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    0,
    0,
    0,
    -17
  ];
  var PIECE_MASKS = { p: 1, n: 2, b: 4, r: 8, q: 16, k: 32 };
  var SYMBOLS = "pnbrqkPNBRQK";
  var PROMOTIONS = [KNIGHT, BISHOP, ROOK, QUEEN];
  var RANK_1 = 7;
  var RANK_2 = 6;
  var RANK_7 = 1;
  var RANK_8 = 0;
  var SIDES = {
    [KING]: BITS.KSIDE_CASTLE,
    [QUEEN]: BITS.QSIDE_CASTLE
  };
  var ROOKS = {
    w: [
      { square: Ox88.a1, flag: BITS.QSIDE_CASTLE },
      { square: Ox88.h1, flag: BITS.KSIDE_CASTLE }
    ],
    b: [
      { square: Ox88.a8, flag: BITS.QSIDE_CASTLE },
      { square: Ox88.h8, flag: BITS.KSIDE_CASTLE }
    ]
  };
  var SECOND_RANK = { b: RANK_7, w: RANK_2 };
  var SAN_NULLMOVE = "--";
  function rank(square) {
    return square >> 4;
  }
  function file(square) {
    return square & 15;
  }
  function isDigit(c) {
    return "0123456789".indexOf(c) !== -1;
  }
  function algebraic(square) {
    const f = file(square);
    const r = rank(square);
    return "abcdefgh".substring(f, f + 1) + "87654321".substring(r, r + 1);
  }
  function swapColor(color) {
    return color === WHITE ? BLACK : WHITE;
  }
  function validateFen(fen) {
    const tokens = fen.split(/\s+/);
    if (tokens.length !== 6) {
      return {
        ok: false,
        error: "Invalid FEN: must contain six space-delimited fields"
      };
    }
    const moveNumber = parseInt(tokens[5], 10);
    if (isNaN(moveNumber) || moveNumber <= 0) {
      return {
        ok: false,
        error: "Invalid FEN: move number must be a positive integer"
      };
    }
    const halfMoves = parseInt(tokens[4], 10);
    if (isNaN(halfMoves) || halfMoves < 0) {
      return {
        ok: false,
        error: "Invalid FEN: half move counter number must be a non-negative integer"
      };
    }
    if (!/^(-|[abcdefgh][36])$/.test(tokens[3])) {
      return { ok: false, error: "Invalid FEN: en-passant square is invalid" };
    }
    if (/[^kKqQ-]/.test(tokens[2])) {
      return { ok: false, error: "Invalid FEN: castling availability is invalid" };
    }
    if (!/^(w|b)$/.test(tokens[1])) {
      return { ok: false, error: "Invalid FEN: side-to-move is invalid" };
    }
    const rows = tokens[0].split("/");
    if (rows.length !== 8) {
      return {
        ok: false,
        error: "Invalid FEN: piece data does not contain 8 '/'-delimited rows"
      };
    }
    for (let i = 0; i < rows.length; i++) {
      let sumFields = 0;
      let previousWasNumber = false;
      for (let k2 = 0; k2 < rows[i].length; k2++) {
        if (isDigit(rows[i][k2])) {
          if (previousWasNumber) {
            return {
              ok: false,
              error: "Invalid FEN: piece data is invalid (consecutive number)"
            };
          }
          sumFields += parseInt(rows[i][k2], 10);
          previousWasNumber = true;
        } else {
          if (!/^[prnbqkPRNBQK]$/.test(rows[i][k2])) {
            return {
              ok: false,
              error: "Invalid FEN: piece data is invalid (invalid piece)"
            };
          }
          sumFields += 1;
          previousWasNumber = false;
        }
      }
      if (sumFields !== 8) {
        return {
          ok: false,
          error: "Invalid FEN: piece data is invalid (too many squares in rank)"
        };
      }
    }
    if (tokens[3][1] == "3" && tokens[1] == "w" || tokens[3][1] == "6" && tokens[1] == "b") {
      return { ok: false, error: "Invalid FEN: illegal en-passant square" };
    }
    const kings = [
      { color: "white", regex: /K/g },
      { color: "black", regex: /k/g }
    ];
    for (const { color, regex } of kings) {
      if (!regex.test(tokens[0])) {
        return { ok: false, error: `Invalid FEN: missing ${color} king` };
      }
      if ((tokens[0].match(regex) || []).length > 1) {
        return { ok: false, error: `Invalid FEN: too many ${color} kings` };
      }
    }
    if (Array.from(rows[0] + rows[7]).some((char) => char.toUpperCase() === "P")) {
      return {
        ok: false,
        error: "Invalid FEN: some pawns are on the edge rows"
      };
    }
    return { ok: true };
  }
  function getDisambiguator(move, moves) {
    const from = move.from;
    const to2 = move.to;
    const piece = move.piece;
    let ambiguities = 0;
    let sameRank = 0;
    let sameFile = 0;
    for (let i = 0, len = moves.length; i < len; i++) {
      const ambigFrom = moves[i].from;
      const ambigTo = moves[i].to;
      const ambigPiece = moves[i].piece;
      if (piece === ambigPiece && from !== ambigFrom && to2 === ambigTo) {
        ambiguities++;
        if (rank(from) === rank(ambigFrom)) {
          sameRank++;
        }
        if (file(from) === file(ambigFrom)) {
          sameFile++;
        }
      }
    }
    if (ambiguities > 0) {
      if (sameRank > 0 && sameFile > 0) {
        return algebraic(from);
      } else if (sameFile > 0) {
        return algebraic(from).charAt(1);
      } else {
        return algebraic(from).charAt(0);
      }
    }
    return "";
  }
  function addMove(moves, color, from, to2, piece, captured = void 0, flags = BITS.NORMAL) {
    const r = rank(to2);
    if (piece === PAWN && (r === RANK_1 || r === RANK_8)) {
      for (let i = 0; i < PROMOTIONS.length; i++) {
        const promotion = PROMOTIONS[i];
        moves.push({
          color,
          from,
          to: to2,
          piece,
          captured,
          promotion,
          flags: flags | BITS.PROMOTION
        });
      }
    } else {
      moves.push({
        color,
        from,
        to: to2,
        piece,
        captured,
        flags
      });
    }
  }
  function inferPieceType(san) {
    let pieceType = san.charAt(0);
    if (pieceType >= "a" && pieceType <= "h") {
      const matches = san.match(/[a-h]\d.*[a-h]\d/);
      if (matches) {
        return void 0;
      }
      return PAWN;
    }
    pieceType = pieceType.toLowerCase();
    if (pieceType === "o") {
      return KING;
    }
    return pieceType;
  }
  function strippedSan(move) {
    return move.replace(/=/, "").replace(/[+#]?[?!]*$/, "");
  }
  var Chess = class {
    _board = new Array(128);
    _turn = WHITE;
    _header = {};
    _kings = { w: EMPTY, b: EMPTY };
    _epSquare = -1;
    _halfMoves = 0;
    _moveNumber = 0;
    _history = [];
    _comments = {};
    _castling = { w: 0, b: 0 };
    _hash = 0n;
    // tracks number of times a position has been seen for repetition checking
    _positionCount = /* @__PURE__ */ new Map();
    constructor(fen = DEFAULT_POSITION, { skipValidation = false } = {}) {
      this.load(fen, { skipValidation });
    }
    clear({ preserveHeaders = false } = {}) {
      this._board = new Array(128);
      this._kings = { w: EMPTY, b: EMPTY };
      this._turn = WHITE;
      this._castling = { w: 0, b: 0 };
      this._epSquare = EMPTY;
      this._halfMoves = 0;
      this._moveNumber = 1;
      this._history = [];
      this._comments = {};
      this._header = preserveHeaders ? this._header : { ...HEADER_TEMPLATE };
      this._hash = this._computeHash();
      this._positionCount = /* @__PURE__ */ new Map();
      this._header["SetUp"] = null;
      this._header["FEN"] = null;
    }
    load(fen, { skipValidation = false, preserveHeaders = false } = {}) {
      let tokens = fen.split(/\s+/);
      if (tokens.length >= 2 && tokens.length < 6) {
        const adjustments = ["-", "-", "0", "1"];
        fen = tokens.concat(adjustments.slice(-(6 - tokens.length))).join(" ");
      }
      tokens = fen.split(/\s+/);
      if (!skipValidation) {
        const { ok, error } = validateFen(fen);
        if (!ok) {
          throw new Error(error);
        }
      }
      const position = tokens[0];
      let square = 0;
      this.clear({ preserveHeaders });
      for (let i = 0; i < position.length; i++) {
        const piece = position.charAt(i);
        if (piece === "/") {
          square += 8;
        } else if (isDigit(piece)) {
          square += parseInt(piece, 10);
        } else {
          const color = piece < "a" ? WHITE : BLACK;
          this._put({ type: piece.toLowerCase(), color }, algebraic(square));
          square++;
        }
      }
      this._turn = tokens[1];
      if (tokens[2].indexOf("K") > -1) {
        this._castling.w |= BITS.KSIDE_CASTLE;
      }
      if (tokens[2].indexOf("Q") > -1) {
        this._castling.w |= BITS.QSIDE_CASTLE;
      }
      if (tokens[2].indexOf("k") > -1) {
        this._castling.b |= BITS.KSIDE_CASTLE;
      }
      if (tokens[2].indexOf("q") > -1) {
        this._castling.b |= BITS.QSIDE_CASTLE;
      }
      this._epSquare = tokens[3] === "-" ? EMPTY : Ox88[tokens[3]];
      this._halfMoves = parseInt(tokens[4], 10);
      this._moveNumber = parseInt(tokens[5], 10);
      this._hash = this._computeHash();
      this._updateSetup(fen);
      this._incPositionCount();
    }
    fen({ forceEnpassantSquare = false } = {}) {
      let empty = 0;
      let fen = "";
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (this._board[i]) {
          if (empty > 0) {
            fen += empty;
            empty = 0;
          }
          const { color, type: piece } = this._board[i];
          fen += color === WHITE ? piece.toUpperCase() : piece.toLowerCase();
        } else {
          empty++;
        }
        if (i + 1 & 136) {
          if (empty > 0) {
            fen += empty;
          }
          if (i !== Ox88.h1) {
            fen += "/";
          }
          empty = 0;
          i += 8;
        }
      }
      let castling = "";
      if (this._castling[WHITE] & BITS.KSIDE_CASTLE) {
        castling += "K";
      }
      if (this._castling[WHITE] & BITS.QSIDE_CASTLE) {
        castling += "Q";
      }
      if (this._castling[BLACK] & BITS.KSIDE_CASTLE) {
        castling += "k";
      }
      if (this._castling[BLACK] & BITS.QSIDE_CASTLE) {
        castling += "q";
      }
      castling = castling || "-";
      let epSquare = "-";
      if (this._epSquare !== EMPTY) {
        if (forceEnpassantSquare) {
          epSquare = algebraic(this._epSquare);
        } else {
          const bigPawnSquare = this._epSquare + (this._turn === WHITE ? 16 : -16);
          const squares = [bigPawnSquare + 1, bigPawnSquare - 1];
          for (const square of squares) {
            if (square & 136) {
              continue;
            }
            const color = this._turn;
            if (this._board[square]?.color === color && this._board[square]?.type === PAWN) {
              this._makeMove({
                color,
                from: square,
                to: this._epSquare,
                piece: PAWN,
                captured: PAWN,
                flags: BITS.EP_CAPTURE
              });
              const isLegal = !this._isKingAttacked(color);
              this._undoMove();
              if (isLegal) {
                epSquare = algebraic(this._epSquare);
                break;
              }
            }
          }
        }
      }
      return [
        fen,
        this._turn,
        castling,
        epSquare,
        this._halfMoves,
        this._moveNumber
      ].join(" ");
    }
    _pieceKey(i) {
      if (!this._board[i]) {
        return 0n;
      }
      const { color, type } = this._board[i];
      const colorIndex = {
        w: 0,
        b: 1
      }[color];
      const typeIndex = {
        p: 0,
        n: 1,
        b: 2,
        r: 3,
        q: 4,
        k: 5
      }[type];
      return PIECE_KEYS[colorIndex][typeIndex][i];
    }
    _epKey() {
      return this._epSquare === EMPTY ? 0n : EP_KEYS[this._epSquare & 7];
    }
    _castlingKey() {
      const index = this._castling.w >> 5 | this._castling.b >> 3;
      return CASTLING_KEYS[index];
    }
    _computeHash() {
      let hash = 0n;
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (i & 136) {
          i += 7;
          continue;
        }
        if (this._board[i]) {
          hash ^= this._pieceKey(i);
        }
      }
      hash ^= this._epKey();
      hash ^= this._castlingKey();
      if (this._turn === "b") {
        hash ^= SIDE_KEY;
      }
      return hash;
    }
    /*
     * Called when the initial board setup is changed with put() or remove().
     * modifies the SetUp and FEN properties of the header object. If the FEN
     * is equal to the default position, the SetUp and FEN are deleted the setup
     * is only updated if history.length is zero, ie moves haven't been made.
     */
    _updateSetup(fen) {
      if (this._history.length > 0)
        return;
      if (fen !== DEFAULT_POSITION) {
        this._header["SetUp"] = "1";
        this._header["FEN"] = fen;
      } else {
        this._header["SetUp"] = null;
        this._header["FEN"] = null;
      }
    }
    reset() {
      this.load(DEFAULT_POSITION);
    }
    get(square) {
      return this._board[Ox88[square]];
    }
    findPiece(piece) {
      const squares = [];
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (i & 136) {
          i += 7;
          continue;
        }
        if (!this._board[i] || this._board[i]?.color !== piece.color) {
          continue;
        }
        if (this._board[i].color === piece.color && this._board[i].type === piece.type) {
          squares.push(algebraic(i));
        }
      }
      return squares;
    }
    put({ type, color }, square) {
      if (this._put({ type, color }, square)) {
        this._updateCastlingRights();
        this._updateEnPassantSquare();
        this._updateSetup(this.fen());
        return true;
      }
      return false;
    }
    _set(sq, piece) {
      this._hash ^= this._pieceKey(sq);
      this._board[sq] = piece;
      this._hash ^= this._pieceKey(sq);
    }
    _put({ type, color }, square) {
      if (SYMBOLS.indexOf(type.toLowerCase()) === -1) {
        return false;
      }
      if (!(square in Ox88)) {
        return false;
      }
      const sq = Ox88[square];
      if (type == KING && !(this._kings[color] == EMPTY || this._kings[color] == sq)) {
        return false;
      }
      const currentPieceOnSquare = this._board[sq];
      if (currentPieceOnSquare && currentPieceOnSquare.type === KING) {
        this._kings[currentPieceOnSquare.color] = EMPTY;
      }
      this._set(sq, { type, color });
      if (type === KING) {
        this._kings[color] = sq;
      }
      return true;
    }
    _clear(sq) {
      this._hash ^= this._pieceKey(sq);
      delete this._board[sq];
    }
    remove(square) {
      const piece = this.get(square);
      this._clear(Ox88[square]);
      if (piece && piece.type === KING) {
        this._kings[piece.color] = EMPTY;
      }
      this._updateCastlingRights();
      this._updateEnPassantSquare();
      this._updateSetup(this.fen());
      return piece;
    }
    _updateCastlingRights() {
      this._hash ^= this._castlingKey();
      const whiteKingInPlace = this._board[Ox88.e1]?.type === KING && this._board[Ox88.e1]?.color === WHITE;
      const blackKingInPlace = this._board[Ox88.e8]?.type === KING && this._board[Ox88.e8]?.color === BLACK;
      if (!whiteKingInPlace || this._board[Ox88.a1]?.type !== ROOK || this._board[Ox88.a1]?.color !== WHITE) {
        this._castling.w &= -65;
      }
      if (!whiteKingInPlace || this._board[Ox88.h1]?.type !== ROOK || this._board[Ox88.h1]?.color !== WHITE) {
        this._castling.w &= -33;
      }
      if (!blackKingInPlace || this._board[Ox88.a8]?.type !== ROOK || this._board[Ox88.a8]?.color !== BLACK) {
        this._castling.b &= -65;
      }
      if (!blackKingInPlace || this._board[Ox88.h8]?.type !== ROOK || this._board[Ox88.h8]?.color !== BLACK) {
        this._castling.b &= -33;
      }
      this._hash ^= this._castlingKey();
    }
    _updateEnPassantSquare() {
      if (this._epSquare === EMPTY) {
        return;
      }
      const startSquare = this._epSquare + (this._turn === WHITE ? -16 : 16);
      const currentSquare = this._epSquare + (this._turn === WHITE ? 16 : -16);
      const attackers = [currentSquare + 1, currentSquare - 1];
      if (this._board[startSquare] !== null || this._board[this._epSquare] !== null || this._board[currentSquare]?.color !== swapColor(this._turn) || this._board[currentSquare]?.type !== PAWN) {
        this._hash ^= this._epKey();
        this._epSquare = EMPTY;
        return;
      }
      const canCapture = (square) => !(square & 136) && this._board[square]?.color === this._turn && this._board[square]?.type === PAWN;
      if (!attackers.some(canCapture)) {
        this._hash ^= this._epKey();
        this._epSquare = EMPTY;
      }
    }
    _attacked(color, square, verbose) {
      const attackers = [];
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (i & 136) {
          i += 7;
          continue;
        }
        if (this._board[i] === void 0 || this._board[i].color !== color) {
          continue;
        }
        const piece = this._board[i];
        const difference = i - square;
        if (difference === 0) {
          continue;
        }
        const index = difference + 119;
        if (ATTACKS[index] & PIECE_MASKS[piece.type]) {
          if (piece.type === PAWN) {
            if (difference > 0 && piece.color === WHITE || difference <= 0 && piece.color === BLACK) {
              if (!verbose) {
                return true;
              } else {
                attackers.push(algebraic(i));
              }
            }
            continue;
          }
          if (piece.type === "n" || piece.type === "k") {
            if (!verbose) {
              return true;
            } else {
              attackers.push(algebraic(i));
              continue;
            }
          }
          const offset = RAYS[index];
          let j = i + offset;
          let blocked = false;
          while (j !== square) {
            if (this._board[j] != null) {
              blocked = true;
              break;
            }
            j += offset;
          }
          if (!blocked) {
            if (!verbose) {
              return true;
            } else {
              attackers.push(algebraic(i));
              continue;
            }
          }
        }
      }
      if (verbose) {
        return attackers;
      } else {
        return false;
      }
    }
    attackers(square, attackedBy) {
      if (!attackedBy) {
        return this._attacked(this._turn, Ox88[square], true);
      } else {
        return this._attacked(attackedBy, Ox88[square], true);
      }
    }
    _isKingAttacked(color) {
      const square = this._kings[color];
      return square === -1 ? false : this._attacked(swapColor(color), square);
    }
    hash() {
      return this._hash.toString(16);
    }
    isAttacked(square, attackedBy) {
      return this._attacked(attackedBy, Ox88[square]);
    }
    isCheck() {
      return this._isKingAttacked(this._turn);
    }
    inCheck() {
      return this.isCheck();
    }
    isCheckmate() {
      return this.isCheck() && this._moves().length === 0;
    }
    isStalemate() {
      return !this.isCheck() && this._moves().length === 0;
    }
    isInsufficientMaterial() {
      const pieces = {
        b: 0,
        n: 0,
        r: 0,
        q: 0,
        k: 0,
        p: 0
      };
      const bishops = [];
      let numPieces = 0;
      let squareColor = 0;
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        squareColor = (squareColor + 1) % 2;
        if (i & 136) {
          i += 7;
          continue;
        }
        const piece = this._board[i];
        if (piece) {
          pieces[piece.type] = piece.type in pieces ? pieces[piece.type] + 1 : 1;
          if (piece.type === BISHOP) {
            bishops.push(squareColor);
          }
          numPieces++;
        }
      }
      if (numPieces === 2) {
        return true;
      } else if (
        // k vs. kn .... or .... k vs. kb
        numPieces === 3 && (pieces[BISHOP] === 1 || pieces[KNIGHT] === 1)
      ) {
        return true;
      } else if (numPieces === pieces[BISHOP] + 2) {
        let sum = 0;
        const len = bishops.length;
        for (let i = 0; i < len; i++) {
          sum += bishops[i];
        }
        if (sum === 0 || sum === len) {
          return true;
        }
      }
      return false;
    }
    isThreefoldRepetition() {
      return this._getPositionCount(this._hash) >= 3;
    }
    isDrawByFiftyMoves() {
      return this._halfMoves >= 100;
    }
    isDraw() {
      return this.isDrawByFiftyMoves() || this.isStalemate() || this.isInsufficientMaterial() || this.isThreefoldRepetition();
    }
    isGameOver() {
      return this.isCheckmate() || this.isDraw();
    }
    moves({ verbose = false, square = void 0, piece = void 0 } = {}) {
      const moves = this._moves({ square, piece });
      if (verbose) {
        return moves.map((move) => new Move(this, move));
      } else {
        return moves.map((move) => this._moveToSan(move, moves));
      }
    }
    _moves({ legal = true, piece = void 0, square = void 0 } = {}) {
      const forSquare = square ? square.toLowerCase() : void 0;
      const forPiece = piece?.toLowerCase();
      const moves = [];
      const us = this._turn;
      const them = swapColor(us);
      let firstSquare = Ox88.a8;
      let lastSquare = Ox88.h1;
      let singleSquare = false;
      if (forSquare) {
        if (!(forSquare in Ox88)) {
          return [];
        } else {
          firstSquare = lastSquare = Ox88[forSquare];
          singleSquare = true;
        }
      }
      for (let from = firstSquare; from <= lastSquare; from++) {
        if (from & 136) {
          from += 7;
          continue;
        }
        if (!this._board[from] || this._board[from].color === them) {
          continue;
        }
        const { type } = this._board[from];
        let to2;
        if (type === PAWN) {
          if (forPiece && forPiece !== type)
            continue;
          to2 = from + PAWN_OFFSETS[us][0];
          if (!this._board[to2]) {
            addMove(moves, us, from, to2, PAWN);
            to2 = from + PAWN_OFFSETS[us][1];
            if (SECOND_RANK[us] === rank(from) && !this._board[to2]) {
              addMove(moves, us, from, to2, PAWN, void 0, BITS.BIG_PAWN);
            }
          }
          for (let j = 2; j < 4; j++) {
            to2 = from + PAWN_OFFSETS[us][j];
            if (to2 & 136)
              continue;
            if (this._board[to2]?.color === them) {
              addMove(moves, us, from, to2, PAWN, this._board[to2].type, BITS.CAPTURE);
            } else if (to2 === this._epSquare) {
              addMove(moves, us, from, to2, PAWN, PAWN, BITS.EP_CAPTURE);
            }
          }
        } else {
          if (forPiece && forPiece !== type)
            continue;
          for (let j = 0, len = PIECE_OFFSETS[type].length; j < len; j++) {
            const offset = PIECE_OFFSETS[type][j];
            to2 = from;
            while (true) {
              to2 += offset;
              if (to2 & 136)
                break;
              if (!this._board[to2]) {
                addMove(moves, us, from, to2, type);
              } else {
                if (this._board[to2].color === us)
                  break;
                addMove(moves, us, from, to2, type, this._board[to2].type, BITS.CAPTURE);
                break;
              }
              if (type === KNIGHT || type === KING)
                break;
            }
          }
        }
      }
      if (forPiece === void 0 || forPiece === KING) {
        if (!singleSquare || lastSquare === this._kings[us]) {
          if (this._castling[us] & BITS.KSIDE_CASTLE) {
            const castlingFrom = this._kings[us];
            const castlingTo = castlingFrom + 2;
            if (!this._board[castlingFrom + 1] && !this._board[castlingTo] && !this._attacked(them, this._kings[us]) && !this._attacked(them, castlingFrom + 1) && !this._attacked(them, castlingTo)) {
              addMove(moves, us, this._kings[us], castlingTo, KING, void 0, BITS.KSIDE_CASTLE);
            }
          }
          if (this._castling[us] & BITS.QSIDE_CASTLE) {
            const castlingFrom = this._kings[us];
            const castlingTo = castlingFrom - 2;
            if (!this._board[castlingFrom - 1] && !this._board[castlingFrom - 2] && !this._board[castlingFrom - 3] && !this._attacked(them, this._kings[us]) && !this._attacked(them, castlingFrom - 1) && !this._attacked(them, castlingTo)) {
              addMove(moves, us, this._kings[us], castlingTo, KING, void 0, BITS.QSIDE_CASTLE);
            }
          }
        }
      }
      if (!legal || this._kings[us] === -1) {
        return moves;
      }
      const legalMoves = [];
      for (let i = 0, len = moves.length; i < len; i++) {
        this._makeMove(moves[i]);
        if (!this._isKingAttacked(us)) {
          legalMoves.push(moves[i]);
        }
        this._undoMove();
      }
      return legalMoves;
    }
    move(move, { strict = false } = {}) {
      let moveObj = null;
      if (typeof move === "string") {
        moveObj = this._moveFromSan(move, strict);
      } else if (move === null) {
        moveObj = this._moveFromSan(SAN_NULLMOVE, strict);
      } else if (typeof move === "object") {
        const moves = this._moves();
        for (let i = 0, len = moves.length; i < len; i++) {
          if (move.from === algebraic(moves[i].from) && move.to === algebraic(moves[i].to) && (!("promotion" in moves[i]) || move.promotion === moves[i].promotion)) {
            moveObj = moves[i];
            break;
          }
        }
      }
      if (!moveObj) {
        if (typeof move === "string") {
          throw new Error(`Invalid move: ${move}`);
        } else {
          throw new Error(`Invalid move: ${JSON.stringify(move)}`);
        }
      }
      if (this.isCheck() && moveObj.flags & BITS.NULL_MOVE) {
        throw new Error("Null move not allowed when in check");
      }
      const prettyMove = new Move(this, moveObj);
      this._makeMove(moveObj);
      this._incPositionCount();
      return prettyMove;
    }
    _push(move) {
      this._history.push({
        move,
        kings: { b: this._kings.b, w: this._kings.w },
        turn: this._turn,
        castling: { b: this._castling.b, w: this._castling.w },
        epSquare: this._epSquare,
        halfMoves: this._halfMoves,
        moveNumber: this._moveNumber
      });
    }
    _movePiece(from, to2) {
      this._hash ^= this._pieceKey(from);
      this._board[to2] = this._board[from];
      delete this._board[from];
      this._hash ^= this._pieceKey(to2);
    }
    _makeMove(move) {
      const us = this._turn;
      const them = swapColor(us);
      this._push(move);
      if (move.flags & BITS.NULL_MOVE) {
        if (us === BLACK) {
          this._moveNumber++;
        }
        this._halfMoves++;
        this._turn = them;
        this._epSquare = EMPTY;
        return;
      }
      this._hash ^= this._epKey();
      this._hash ^= this._castlingKey();
      if (move.captured) {
        this._hash ^= this._pieceKey(move.to);
      }
      this._movePiece(move.from, move.to);
      if (move.flags & BITS.EP_CAPTURE) {
        if (this._turn === BLACK) {
          this._clear(move.to - 16);
        } else {
          this._clear(move.to + 16);
        }
      }
      if (move.promotion) {
        this._clear(move.to);
        this._set(move.to, { type: move.promotion, color: us });
      }
      if (this._board[move.to].type === KING) {
        this._kings[us] = move.to;
        if (move.flags & BITS.KSIDE_CASTLE) {
          const castlingTo = move.to - 1;
          const castlingFrom = move.to + 1;
          this._movePiece(castlingFrom, castlingTo);
        } else if (move.flags & BITS.QSIDE_CASTLE) {
          const castlingTo = move.to + 1;
          const castlingFrom = move.to - 2;
          this._movePiece(castlingFrom, castlingTo);
        }
        this._castling[us] = 0;
      }
      if (this._castling[us]) {
        for (let i = 0, len = ROOKS[us].length; i < len; i++) {
          if (move.from === ROOKS[us][i].square && this._castling[us] & ROOKS[us][i].flag) {
            this._castling[us] ^= ROOKS[us][i].flag;
            break;
          }
        }
      }
      if (this._castling[them]) {
        for (let i = 0, len = ROOKS[them].length; i < len; i++) {
          if (move.to === ROOKS[them][i].square && this._castling[them] & ROOKS[them][i].flag) {
            this._castling[them] ^= ROOKS[them][i].flag;
            break;
          }
        }
      }
      this._hash ^= this._castlingKey();
      if (move.flags & BITS.BIG_PAWN) {
        let epSquare;
        if (us === BLACK) {
          epSquare = move.to - 16;
        } else {
          epSquare = move.to + 16;
        }
        if (!(move.to - 1 & 136) && this._board[move.to - 1]?.type === PAWN && this._board[move.to - 1]?.color === them || !(move.to + 1 & 136) && this._board[move.to + 1]?.type === PAWN && this._board[move.to + 1]?.color === them) {
          this._epSquare = epSquare;
          this._hash ^= this._epKey();
        } else {
          this._epSquare = EMPTY;
        }
      } else {
        this._epSquare = EMPTY;
      }
      if (move.piece === PAWN) {
        this._halfMoves = 0;
      } else if (move.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) {
        this._halfMoves = 0;
      } else {
        this._halfMoves++;
      }
      if (us === BLACK) {
        this._moveNumber++;
      }
      this._turn = them;
      this._hash ^= SIDE_KEY;
    }
    undo() {
      const hash = this._hash;
      const move = this._undoMove();
      if (move) {
        const prettyMove = new Move(this, move);
        this._decPositionCount(hash);
        return prettyMove;
      }
      return null;
    }
    _undoMove() {
      const old = this._history.pop();
      if (old === void 0) {
        return null;
      }
      this._hash ^= this._epKey();
      this._hash ^= this._castlingKey();
      const move = old.move;
      this._kings = old.kings;
      this._turn = old.turn;
      this._castling = old.castling;
      this._epSquare = old.epSquare;
      this._halfMoves = old.halfMoves;
      this._moveNumber = old.moveNumber;
      this._hash ^= this._epKey();
      this._hash ^= this._castlingKey();
      this._hash ^= SIDE_KEY;
      const us = this._turn;
      const them = swapColor(us);
      if (move.flags & BITS.NULL_MOVE) {
        return move;
      }
      this._movePiece(move.to, move.from);
      if (move.piece) {
        this._clear(move.from);
        this._set(move.from, { type: move.piece, color: us });
      }
      if (move.captured) {
        if (move.flags & BITS.EP_CAPTURE) {
          let index;
          if (us === BLACK) {
            index = move.to - 16;
          } else {
            index = move.to + 16;
          }
          this._set(index, { type: PAWN, color: them });
        } else {
          this._set(move.to, { type: move.captured, color: them });
        }
      }
      if (move.flags & (BITS.KSIDE_CASTLE | BITS.QSIDE_CASTLE)) {
        let castlingTo, castlingFrom;
        if (move.flags & BITS.KSIDE_CASTLE) {
          castlingTo = move.to + 1;
          castlingFrom = move.to - 1;
        } else {
          castlingTo = move.to - 2;
          castlingFrom = move.to + 1;
        }
        this._movePiece(castlingFrom, castlingTo);
      }
      return move;
    }
    pgn({ newline = "\n", maxWidth = 0 } = {}) {
      const result = [];
      let headerExists = false;
      for (const i in this._header) {
        const headerTag = this._header[i];
        if (headerTag)
          result.push(`[${i} "${this._header[i]}"]` + newline);
        headerExists = true;
      }
      if (headerExists && this._history.length) {
        result.push(newline);
      }
      const appendComment = (moveString2) => {
        const comment = this._comments[this.fen()];
        if (typeof comment !== "undefined") {
          const delimiter = moveString2.length > 0 ? " " : "";
          moveString2 = `${moveString2}${delimiter}{${comment}}`;
        }
        return moveString2;
      };
      const reversedHistory = [];
      while (this._history.length > 0) {
        reversedHistory.push(this._undoMove());
      }
      const moves = [];
      let moveString = "";
      if (reversedHistory.length === 0) {
        moves.push(appendComment(""));
      }
      while (reversedHistory.length > 0) {
        moveString = appendComment(moveString);
        const move = reversedHistory.pop();
        if (!move) {
          break;
        }
        if (!this._history.length && move.color === "b") {
          const prefix = `${this._moveNumber}. ...`;
          moveString = moveString ? `${moveString} ${prefix}` : prefix;
        } else if (move.color === "w") {
          if (moveString.length) {
            moves.push(moveString);
          }
          moveString = this._moveNumber + ".";
        }
        moveString = moveString + " " + this._moveToSan(move, this._moves({ legal: true }));
        this._makeMove(move);
      }
      if (moveString.length) {
        moves.push(appendComment(moveString));
      }
      moves.push(this._header.Result || "*");
      if (maxWidth === 0) {
        return result.join("") + moves.join(" ");
      }
      const strip = function() {
        if (result.length > 0 && result[result.length - 1] === " ") {
          result.pop();
          return true;
        }
        return false;
      };
      const wrapComment = function(width, move) {
        for (const token of move.split(" ")) {
          if (!token) {
            continue;
          }
          if (width + token.length > maxWidth) {
            while (strip()) {
              width--;
            }
            result.push(newline);
            width = 0;
          }
          result.push(token);
          width += token.length;
          result.push(" ");
          width++;
        }
        if (strip()) {
          width--;
        }
        return width;
      };
      let currentWidth = 0;
      for (let i = 0; i < moves.length; i++) {
        if (currentWidth + moves[i].length > maxWidth) {
          if (moves[i].includes("{")) {
            currentWidth = wrapComment(currentWidth, moves[i]);
            continue;
          }
        }
        if (currentWidth + moves[i].length > maxWidth && i !== 0) {
          if (result[result.length - 1] === " ") {
            result.pop();
          }
          result.push(newline);
          currentWidth = 0;
        } else if (i !== 0) {
          result.push(" ");
          currentWidth++;
        }
        result.push(moves[i]);
        currentWidth += moves[i].length;
      }
      return result.join("");
    }
    /**
     * @deprecated Use `setHeader` and `getHeaders` instead. This method will return null header tags (which is not what you want)
     */
    header(...args) {
      for (let i = 0; i < args.length; i += 2) {
        if (typeof args[i] === "string" && typeof args[i + 1] === "string") {
          this._header[args[i]] = args[i + 1];
        }
      }
      return this._header;
    }
    // TODO: value validation per spec
    setHeader(key, value) {
      this._header[key] = value ?? SEVEN_TAG_ROSTER[key] ?? null;
      return this.getHeaders();
    }
    removeHeader(key) {
      if (key in this._header) {
        this._header[key] = SEVEN_TAG_ROSTER[key] || null;
        return true;
      }
      return false;
    }
    // return only non-null headers (omit placemarker nulls)
    getHeaders() {
      const nonNullHeaders = {};
      for (const [key, value] of Object.entries(this._header)) {
        if (value !== null) {
          nonNullHeaders[key] = value;
        }
      }
      return nonNullHeaders;
    }
    loadPgn(pgn2, { strict = false, newlineChar = "\r?\n" } = {}) {
      if (newlineChar !== "\r?\n") {
        pgn2 = pgn2.replace(new RegExp(newlineChar, "g"), "\n");
      }
      const parsedPgn = peg$parse(pgn2);
      this.reset();
      const headers = parsedPgn.headers;
      let fen = "";
      for (const key in headers) {
        if (key.toLowerCase() === "fen") {
          fen = headers[key];
        }
        this.header(key, headers[key]);
      }
      if (!strict) {
        if (fen) {
          this.load(fen, { preserveHeaders: true });
        }
      } else {
        if (headers["SetUp"] === "1") {
          if (!("FEN" in headers)) {
            throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");
          }
          this.load(headers["FEN"], { preserveHeaders: true });
        }
      }
      let node2 = parsedPgn.root;
      while (node2) {
        if (node2.move) {
          const move = this._moveFromSan(node2.move, strict);
          if (move == null) {
            throw new Error(`Invalid move in PGN: ${node2.move}`);
          } else {
            this._makeMove(move);
            this._incPositionCount();
          }
        }
        if (node2.comment !== void 0) {
          this._comments[this.fen()] = node2.comment;
        }
        node2 = node2.variations[0];
      }
      const result = parsedPgn.result;
      if (result && Object.keys(this._header).length && this._header["Result"] !== result) {
        this.setHeader("Result", result);
      }
    }
    /*
     * Convert a move from 0x88 coordinates to Standard Algebraic Notation
     * (SAN)
     *
     * @param {boolean} strict Use the strict SAN parser. It will throw errors
     * on overly disambiguated moves (see below):
     *
     * r1bqkbnr/ppp2ppp/2n5/1B1pP3/4P3/8/PPPP2PP/RNBQK1NR b KQkq - 2 4
     * 4. ... Nge7 is overly disambiguated because the knight on c6 is pinned
     * 4. ... Ne7 is technically the valid SAN
     */
    _moveToSan(move, moves) {
      let output = "";
      if (move.flags & BITS.KSIDE_CASTLE) {
        output = "O-O";
      } else if (move.flags & BITS.QSIDE_CASTLE) {
        output = "O-O-O";
      } else if (move.flags & BITS.NULL_MOVE) {
        return SAN_NULLMOVE;
      } else {
        if (move.piece !== PAWN) {
          const disambiguator = getDisambiguator(move, moves);
          output += move.piece.toUpperCase() + disambiguator;
        }
        if (move.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) {
          if (move.piece === PAWN) {
            output += algebraic(move.from)[0];
          }
          output += "x";
        }
        output += algebraic(move.to);
        if (move.promotion) {
          output += "=" + move.promotion.toUpperCase();
        }
      }
      this._makeMove(move);
      if (this.isCheck()) {
        if (this.isCheckmate()) {
          output += "#";
        } else {
          output += "+";
        }
      }
      this._undoMove();
      return output;
    }
    // convert a move from Standard Algebraic Notation (SAN) to 0x88 coordinates
    _moveFromSan(move, strict = false) {
      let cleanMove = strippedSan(move);
      if (!strict) {
        if (cleanMove === "0-0") {
          cleanMove = "O-O";
        } else if (cleanMove === "0-0-0") {
          cleanMove = "O-O-O";
        }
      }
      if (cleanMove == SAN_NULLMOVE) {
        const res = {
          color: this._turn,
          from: 0,
          to: 0,
          piece: "k",
          flags: BITS.NULL_MOVE
        };
        return res;
      }
      let pieceType = inferPieceType(cleanMove);
      let moves = this._moves({ legal: true, piece: pieceType });
      for (let i = 0, len = moves.length; i < len; i++) {
        if (cleanMove === strippedSan(this._moveToSan(moves[i], moves))) {
          return moves[i];
        }
      }
      if (strict) {
        return null;
      }
      let piece = void 0;
      let matches = void 0;
      let from = void 0;
      let to2 = void 0;
      let promotion = void 0;
      let overlyDisambiguated = false;
      matches = cleanMove.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/);
      if (matches) {
        piece = matches[1];
        from = matches[2];
        to2 = matches[3];
        promotion = matches[4];
        if (from.length == 1) {
          overlyDisambiguated = true;
        }
      } else {
        matches = cleanMove.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/);
        if (matches) {
          piece = matches[1];
          from = matches[2];
          to2 = matches[3];
          promotion = matches[4];
          if (from.length == 1) {
            overlyDisambiguated = true;
          }
        }
      }
      pieceType = inferPieceType(cleanMove);
      moves = this._moves({
        legal: true,
        piece: piece ? piece : pieceType
      });
      if (!to2) {
        return null;
      }
      for (let i = 0, len = moves.length; i < len; i++) {
        if (!from) {
          if (cleanMove === strippedSan(this._moveToSan(moves[i], moves)).replace("x", "")) {
            return moves[i];
          }
        } else if ((!piece || piece.toLowerCase() == moves[i].piece) && Ox88[from] == moves[i].from && Ox88[to2] == moves[i].to && (!promotion || promotion.toLowerCase() == moves[i].promotion)) {
          return moves[i];
        } else if (overlyDisambiguated) {
          const square = algebraic(moves[i].from);
          if ((!piece || piece.toLowerCase() == moves[i].piece) && Ox88[to2] == moves[i].to && (from == square[0] || from == square[1]) && (!promotion || promotion.toLowerCase() == moves[i].promotion)) {
            return moves[i];
          }
        }
      }
      return null;
    }
    ascii() {
      let s = "   +------------------------+\n";
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (file(i) === 0) {
          s += " " + "87654321"[rank(i)] + " |";
        }
        if (this._board[i]) {
          const piece = this._board[i].type;
          const color = this._board[i].color;
          const symbol = color === WHITE ? piece.toUpperCase() : piece.toLowerCase();
          s += " " + symbol + " ";
        } else {
          s += " . ";
        }
        if (i + 1 & 136) {
          s += "|\n";
          i += 8;
        }
      }
      s += "   +------------------------+\n";
      s += "     a  b  c  d  e  f  g  h";
      return s;
    }
    perft(depth) {
      const moves = this._moves({ legal: false });
      let nodes = 0;
      const color = this._turn;
      for (let i = 0, len = moves.length; i < len; i++) {
        this._makeMove(moves[i]);
        if (!this._isKingAttacked(color)) {
          if (depth - 1 > 0) {
            nodes += this.perft(depth - 1);
          } else {
            nodes++;
          }
        }
        this._undoMove();
      }
      return nodes;
    }
    setTurn(color) {
      if (this._turn == color) {
        return false;
      }
      this.move("--");
      return true;
    }
    turn() {
      return this._turn;
    }
    board() {
      const output = [];
      let row = [];
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (this._board[i] == null) {
          row.push(null);
        } else {
          row.push({
            square: algebraic(i),
            type: this._board[i].type,
            color: this._board[i].color
          });
        }
        if (i + 1 & 136) {
          output.push(row);
          row = [];
          i += 8;
        }
      }
      return output;
    }
    squareColor(square) {
      if (square in Ox88) {
        const sq = Ox88[square];
        return (rank(sq) + file(sq)) % 2 === 0 ? "light" : "dark";
      }
      return null;
    }
    history({ verbose = false } = {}) {
      const reversedHistory = [];
      const moveHistory = [];
      while (this._history.length > 0) {
        reversedHistory.push(this._undoMove());
      }
      while (true) {
        const move = reversedHistory.pop();
        if (!move) {
          break;
        }
        if (verbose) {
          moveHistory.push(new Move(this, move));
        } else {
          moveHistory.push(this._moveToSan(move, this._moves()));
        }
        this._makeMove(move);
      }
      return moveHistory;
    }
    /*
     * Keeps track of position occurrence counts for the purpose of repetition
     * checking. Old positions are removed from the map if their counts are reduced to 0.
     */
    _getPositionCount(hash) {
      return this._positionCount.get(hash) ?? 0;
    }
    _incPositionCount() {
      this._positionCount.set(this._hash, (this._positionCount.get(this._hash) ?? 0) + 1);
    }
    _decPositionCount(hash) {
      const currentCount = this._positionCount.get(hash) ?? 0;
      if (currentCount === 1) {
        this._positionCount.delete(hash);
      } else {
        this._positionCount.set(hash, currentCount - 1);
      }
    }
    _pruneComments() {
      const reversedHistory = [];
      const currentComments = {};
      const copyComment = (fen) => {
        if (fen in this._comments) {
          currentComments[fen] = this._comments[fen];
        }
      };
      while (this._history.length > 0) {
        reversedHistory.push(this._undoMove());
      }
      copyComment(this.fen());
      while (true) {
        const move = reversedHistory.pop();
        if (!move) {
          break;
        }
        this._makeMove(move);
        copyComment(this.fen());
      }
      this._comments = currentComments;
    }
    getComment() {
      return this._comments[this.fen()];
    }
    setComment(comment) {
      this._comments[this.fen()] = comment.replace("{", "[").replace("}", "]");
    }
    /**
     * @deprecated Renamed to `removeComment` for consistency
     */
    deleteComment() {
      return this.removeComment();
    }
    removeComment() {
      const comment = this._comments[this.fen()];
      delete this._comments[this.fen()];
      return comment;
    }
    getComments() {
      this._pruneComments();
      return Object.keys(this._comments).map((fen) => {
        return { fen, comment: this._comments[fen] };
      });
    }
    /**
     * @deprecated Renamed to `removeComments` for consistency
     */
    deleteComments() {
      return this.removeComments();
    }
    removeComments() {
      this._pruneComments();
      return Object.keys(this._comments).map((fen) => {
        const comment = this._comments[fen];
        delete this._comments[fen];
        return { fen, comment };
      });
    }
    setCastlingRights(color, rights) {
      for (const side of [KING, QUEEN]) {
        if (rights[side] !== void 0) {
          if (rights[side]) {
            this._castling[color] |= SIDES[side];
          } else {
            this._castling[color] &= ~SIDES[side];
          }
        }
      }
      this._updateCastlingRights();
      const result = this.getCastlingRights(color);
      return (rights[KING] === void 0 || rights[KING] === result[KING]) && (rights[QUEEN] === void 0 || rights[QUEEN] === result[QUEEN]);
    }
    getCastlingRights(color) {
      return {
        [KING]: (this._castling[color] & SIDES[KING]) !== 0,
        [QUEEN]: (this._castling[color] & SIDES[QUEEN]) !== 0
      };
    }
    moveNumber() {
      return this._moveNumber;
    }
  };

  // node_modules/maia3-js/dist/web/encoding.js
  var SEQ_LEN = 64;
  var PIECE_DIMS = 12;
  var HISTORY = 8;
  var FEATURE_DIM = HISTORY * PIECE_DIMS;
  var TOKENS_PER_BOARD = SEQ_LEN * PIECE_DIMS;
  var TOKENS_PER_POSITION = SEQ_LEN * FEATURE_DIM;
  var PIECE_CHANNEL = {
    p: 0,
    n: 1,
    b: 2,
    r: 3,
    q: 4,
    k: 5
  };
  function mirrorBoard(chess) {
    const board = chess.board();
    const fen = chess.fen();
    const parts = fen.split(" ");
    let mirroredFen = "";
    for (let rank2 = 7; rank2 >= 0; rank2--) {
      let empty = 0;
      for (let file2 = 0; file2 < 8; file2++) {
        const piece = board[rank2][file2];
        if (piece) {
          if (empty > 0) {
            mirroredFen += empty;
            empty = 0;
          }
          mirroredFen += piece.color === "w" ? piece.type.toLowerCase() : piece.type.toUpperCase();
        } else {
          empty++;
        }
      }
      if (empty > 0)
        mirroredFen += empty;
      if (rank2 > 0)
        mirroredFen += "/";
    }
    const turn = parts[1] === "w" ? "b" : "w";
    let castling = parts[2];
    if (castling !== "-") {
      let nc = "";
      if (castling.includes("k"))
        nc += "K";
      if (castling.includes("q"))
        nc += "Q";
      if (castling.includes("K"))
        nc += "k";
      if (castling.includes("Q"))
        nc += "q";
      castling = nc || "-";
    }
    let ep = parts[3];
    if (ep !== "-") {
      const file2 = ep[0];
      const rank2 = 9 - parseInt(ep[1], 10);
      ep = `${file2}${rank2}`;
    }
    return new Chess(`${mirroredFen} ${turn} ${castling} ${ep} ${parts[4]} ${parts[5]}`);
  }
  function tokenizeBoard(chess) {
    const board = chess.turn() === "b" ? mirrorBoard(chess) : chess;
    const tokens = new Float32Array(TOKENS_PER_BOARD);
    const raw = board.board();
    for (let square = 0; square < SEQ_LEN; square++) {
      const rank2 = square >> 3;
      const file2 = square & 7;
      const piece = raw[7 - rank2][file2];
      if (!piece)
        continue;
      const colorOffset = piece.color === "w" ? 0 : 6;
      const channel = PIECE_CHANNEL[piece.type] + colorOffset;
      tokens[square * PIECE_DIMS + channel] = 1;
    }
    return tokens;
  }
  function buildHistoryTokens(boards) {
    if (boards.length === 0) {
      throw new Error("buildHistoryTokens requires at least one board");
    }
    if (boards.length > HISTORY) {
      boards = boards.slice(boards.length - HISTORY);
    }
    const perBoard = boards.map(tokenizeBoard);
    const padCount = HISTORY - perBoard.length;
    const earliest = perBoard[0];
    const slots = [];
    for (let i = 0; i < padCount; i++)
      slots.push(earliest);
    for (const t of perBoard)
      slots.push(t);
    const out = new Float32Array(TOKENS_PER_POSITION);
    for (let square = 0; square < SEQ_LEN; square++) {
      for (let slot = 0; slot < HISTORY; slot++) {
        const src = slots[slot];
        const srcOffset = square * PIECE_DIMS;
        const dstOffset = square * FEATURE_DIM + slot * PIECE_DIMS;
        for (let c = 0; c < PIECE_DIMS; c++) {
          out[dstOffset + c] = src[srcOffset + c];
        }
      }
    }
    return out;
  }

  // node_modules/maia3-js/dist/web/history.js
  var STARTPOS_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
  function resolveHistory(input) {
    if (input.priorFens && input.priorMoves) {
      throw new Error("resolveHistory: pass priorFens OR priorMoves, not both.");
    }
    const current = new Chess(input.fen);
    if (input.priorMoves && input.priorMoves.length > 0) {
      const base = input.baseFen ?? STARTPOS_FEN;
      const game = new Chess(base);
      const snapshots = [new Chess(game.fen())];
      for (const uci of input.priorMoves) {
        const result = game.move(uci, { strict: false });
        if (result === null) {
          throw new Error(`resolveHistory: priorMoves entry "${uci}" is not legal in position ${game.fen()}`);
        }
        snapshots.push(new Chess(game.fen()));
      }
      const finalFen = snapshots[snapshots.length - 1].fen();
      if (finalFen !== current.fen()) {
        snapshots.push(current);
      }
      return snapshots.length > 8 ? snapshots.slice(snapshots.length - 8) : snapshots;
    }
    if (input.priorFens && input.priorFens.length > 0) {
      const boards = input.priorFens.map((f) => new Chess(f));
      boards.push(current);
      return boards.length > 8 ? boards.slice(boards.length - 8) : boards;
    }
    return [current];
  }

  // node_modules/maia3-js/dist/web/moves.js
  var FILES = "abcdefgh";
  var PROMO_PIECES = ["q", "r", "b", "n"];
  var NUM_FROM_TO_MOVES = 4096;
  var NUM_PROMO_MOVES = 256;
  var NUM_MOVES = NUM_FROM_TO_MOVES + NUM_PROMO_MOVES;
  var _allMoves = null;
  var _moveToIndex = null;
  function generateAllMoves() {
    const moves = new Array(NUM_MOVES);
    let idx = 0;
    for (let rank2 = 0; rank2 < 8; rank2++) {
      for (let file2 = 0; file2 < 8; file2++) {
        const from = FILES[file2] + (rank2 + 1);
        for (let tRank = 0; tRank < 8; tRank++) {
          for (let tFile = 0; tFile < 8; tFile++) {
            const to2 = FILES[tFile] + (tRank + 1);
            moves[idx++] = from + to2;
          }
        }
      }
    }
    for (let f = 0; f < 8; f++) {
      for (let t = 0; t < 8; t++) {
        for (const piece of PROMO_PIECES) {
          moves[idx++] = `${FILES[f]}7${FILES[t]}8${piece}`;
        }
      }
    }
    return moves;
  }
  function getAllMoves() {
    if (_allMoves === null) {
      _allMoves = generateAllMoves();
    }
    return _allMoves;
  }
  function getMoveToIndex() {
    if (_moveToIndex === null) {
      const all = getAllMoves();
      const m = /* @__PURE__ */ new Map();
      for (let i = 0; i < all.length; i++)
        m.set(all[i], i);
      _moveToIndex = m;
    }
    return _moveToIndex;
  }

  // node_modules/maia3-js/dist/web/model.js
  var LOGITS_MOVE_DIM = 4352;
  var LOGITS_VALUE_DIM = 3;

  // node_modules/maia3-js/dist/web/infer-core.js
  var DEFAULT_MAX_BATCH_SIZE = 64;
  function validateBatch(tokens, selfElos, oppoElos) {
    if (selfElos.length !== tokens.length || oppoElos.length !== tokens.length) {
      throw new Error("inferBatch: tokens / selfElos / oppoElos length mismatch");
    }
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i].length !== TOKENS_PER_POSITION) {
        throw new Error(`inferBatch: tokens[${i}] length ${tokens[i].length} ≠ ${TOKENS_PER_POSITION}`);
      }
    }
  }
  function buildBatchFeeds(ort, tokens, selfElos, oppoElos) {
    const batchSize = tokens.length;
    let packed;
    if (batchSize === 1) {
      packed = tokens[0];
    } else {
      packed = new Float32Array(batchSize * TOKENS_PER_POSITION);
      for (let i = 0; i < batchSize; i++) {
        packed.set(tokens[i], i * TOKENS_PER_POSITION);
      }
    }
    const self2 = new BigInt64Array(batchSize);
    const oppo = new BigInt64Array(batchSize);
    for (let i = 0; i < batchSize; i++) {
      self2[i] = BigInt(Math.round(selfElos[i]));
      oppo[i] = BigInt(Math.round(oppoElos[i]));
    }
    return {
      tokens: new ort.Tensor("float32", packed, [batchSize, 64, 96]),
      self_elo: new ort.Tensor("int64", self2, [batchSize]),
      oppo_elo: new ort.Tensor("int64", oppo, [batchSize])
    };
  }
  function splitBatchOutputs(logitsMove, logitsValue, batchSize) {
    const expectedMove = batchSize * LOGITS_MOVE_DIM;
    const expectedValue = batchSize * LOGITS_VALUE_DIM;
    if (logitsMove.length < expectedMove || logitsValue.length < expectedValue) {
      throw new Error(`inferBatch: model returned ${logitsMove.length}/${logitsValue.length} logits for batch ${batchSize}, expected ${expectedMove}/${expectedValue}. The ONNX artifact may not support batching.`);
    }
    const out = new Array(batchSize);
    for (let i = 0; i < batchSize; i++) {
      out[i] = {
        logitsMove: logitsMove.slice(i * LOGITS_MOVE_DIM, (i + 1) * LOGITS_MOVE_DIM),
        logitsValue: logitsValue.slice(i * LOGITS_VALUE_DIM, (i + 1) * LOGITS_VALUE_DIM)
      };
    }
    return out;
  }
  function supportsDynamicBatch(session) {
    const metadata = session.outputMetadata;
    if (!metadata || metadata.length === 0)
      return true;
    for (const value of metadata) {
      const shape = value.shape;
      if (!shape || shape.length === 0)
        continue;
      if (typeof shape[0] === "number")
        return false;
    }
    return true;
  }
  var LEGACY_MODEL_WARNING = "maia3-js: this ONNX artifact was exported with a fixed batch size of 1, so batched inference is falling back to sequential runs. Delete your cached model directory to pick up the batch-enabled artifact.";
  function* chunkRanges(total, size) {
    for (let start = 0; start < total; start += size) {
      yield [start, Math.min(start + size, total)];
    }
  }

  // node_modules/maia3-js/dist/web/scheduler.js
  var DEFAULT_SCHEDULER_BATCH_SIZE = 32;
  var BatchScheduler = class {
    inner;
    maxBatchSize;
    maxWaitMs;
    pending = [];
    timer = null;
    /** In-flight batched run, if any. Awaited by close(). */
    running = null;
    closed = false;
    constructor(inner, opts = {}) {
      this.inner = inner;
      this.maxBatchSize = Math.max(1, opts.maxBatchSize ?? DEFAULT_SCHEDULER_BATCH_SIZE);
      this.maxWaitMs = Math.max(0, opts.maxWaitMs ?? 0);
    }
    /** The model this scheduler wraps. */
    unwrap() {
      return this.inner;
    }
    async load() {
      return this.inner.load();
    }
    isLoaded() {
      return this.inner.isLoaded();
    }
    /** Queue a position; it resolves when its batch runs. */
    infer(tokens, selfElo, oppoElo) {
      if (this.closed) {
        return Promise.reject(new Error("BatchScheduler: closed."));
      }
      return new Promise((resolve, reject) => {
        this.pending.push({ tokens, selfElo, oppoElo, resolve, reject });
        this.schedule();
      });
    }
    /**
     * Pass straight through — the caller already has a full batch, so queuing
     * it would only add a tick of latency.
     */
    inferBatch(tokens, selfElos, oppoElos) {
      if (this.closed) {
        return Promise.reject(new Error("BatchScheduler: closed."));
      }
      return this.inner.inferBatch(tokens, selfElos, oppoElos);
    }
    schedule() {
      if (this.running)
        return;
      if (this.pending.length >= this.maxBatchSize) {
        this.clearTimer();
        void this.flush();
        return;
      }
      if (this.timer === null) {
        this.timer = setTimeout(() => {
          this.timer = null;
          void this.flush();
        }, this.maxWaitMs);
        this.timer.unref?.();
      }
    }
    flush() {
      if (this.running)
        return this.running;
      this.clearTimer();
      const batch = this.pending.splice(0, this.maxBatchSize);
      if (batch.length === 0)
        return Promise.resolve();
      const run = (async () => {
        try {
          const outputs = await this.inner.inferBatch(batch.map((c) => c.tokens), batch.map((c) => c.selfElo), batch.map((c) => c.oppoElo));
          for (let i = 0; i < batch.length; i++)
            batch[i].resolve(outputs[i]);
        } catch (err) {
          const error = err instanceof Error ? err : new Error(String(err));
          for (const call of batch)
            call.reject(error);
        }
      })().finally(() => {
        this.running = null;
        if (this.pending.length > 0 && !this.closed)
          this.schedule();
      });
      this.running = run;
      return run;
    }
    clearTimer() {
      if (this.timer !== null) {
        clearTimeout(this.timer);
        this.timer = null;
      }
    }
    async close() {
      this.closed = true;
      this.clearTimer();
      if (this.running) {
        try {
          await this.running;
        } catch {
        }
      }
      const orphaned = this.pending;
      this.pending = [];
      for (const call of orphaned) {
        call.reject(new Error("BatchScheduler: closed before this call ran."));
      }
      await this.inner.close();
    }
  };

  // node_modules/maia3-js/dist/web/utils.js
  function mirrorSquare(square) {
    const file2 = square[0];
    const rank2 = 9 - parseInt(square[1], 10);
    return `${file2}${rank2}`;
  }
  function mirrorMove(uci) {
    const from = mirrorSquare(uci.slice(0, 2));
    const to2 = mirrorSquare(uci.slice(2, 4));
    return from + to2 + uci.slice(4);
  }
  function softmax(logits, mask) {
    const n = logits.length;
    const out = new Array(n).fill(0);
    let max = -Infinity;
    for (let i = 0; i < n; i++) {
      if (mask && !mask[i])
        continue;
      const v = logits[i];
      if (v > max)
        max = v;
    }
    if (!Number.isFinite(max))
      return out;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      if (mask && !mask[i])
        continue;
      const e = Math.exp(logits[i] - max);
      out[i] = e;
      sum += e;
    }
    if (sum > 0) {
      for (let i = 0; i < n; i++)
        out[i] /= sum;
    }
    return out;
  }
  function softmax3(logits) {
    if (logits.length !== 3) {
      throw new Error(`softmax3 requires 3 logits, got ${logits.length}`);
    }
    const m = Math.max(logits[0], logits[1], logits[2]);
    const a = Math.exp(logits[0] - m);
    const b = Math.exp(logits[1] - m);
    const c = Math.exp(logits[2] - m);
    const s = a + b + c;
    return [a / s, b / s, c / s];
  }
  function wdlFromValueLogits(logits) {
    const [loss, draw, win] = softmax3(logits);
    return { win, draw, loss };
  }
  function winProbabilityFromWdl(wdl) {
    return wdl.win + 0.5 * wdl.draw;
  }
  function sampleIndex(probs, topP, rand2 = Math.random) {
    const n = probs.length;
    if (n === 0)
      throw new Error("sampleIndex called with empty distribution");
    const order = new Array(n);
    for (let i = 0; i < n; i++)
      order[i] = i;
    order.sort((a, b) => probs[b] - probs[a]);
    let kept = 1;
    let cum = probs[order[0]];
    while (kept < n && cum < topP) {
      cum += probs[order[kept]];
      kept++;
    }
    const r = rand2() * cum;
    let acc = 0;
    for (let k2 = 0; k2 < kept; k2++) {
      acc += probs[order[k2]];
      if (r <= acc)
        return order[k2];
    }
    return order[kept - 1];
  }
  function argmax(arr) {
    let best = 0;
    let bestVal = -Infinity;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] > bestVal) {
        bestVal = arr[i];
        best = i;
      }
    }
    return best;
  }
  function clamp(x, lo2, hi) {
    return x < lo2 ? lo2 : x > hi ? hi : x;
  }

  // node_modules/maia3-js/dist/web/variants.js
  var HF_REPO_BASE = "https://huggingface.co/cemoss17/maia3-onnx/resolve/main";
  var VARIANTS = {
    "5m": {
      alias: "5m",
      name: "maia3-5m",
      onnxFile: "maia3_5m.onnx",
      url: `${HF_REPO_BASE}/maia3_5m.onnx`,
      approxBytes: 25 * 1024 * 1024,
      bundled: true
    },
    "23m": {
      alias: "23m",
      name: "maia3-23m",
      onnxFile: "maia3_23m.onnx",
      url: `${HF_REPO_BASE}/maia3_23m.onnx`,
      approxBytes: 90 * 1024 * 1024,
      bundled: false
    },
    "79m": {
      alias: "79m",
      name: "maia3-79m",
      onnxFile: "maia3_79m.onnx",
      url: `${HF_REPO_BASE}/maia3_79m.onnx`,
      approxBytes: 310 * 1024 * 1024,
      bundled: false
    }
  };
  var DEFAULT_VARIANT = "5m";
  function getVariant(alias) {
    const v = VARIANTS[alias];
    if (!v)
      throw new Error(`Unknown Maia3 variant: ${alias}`);
    return v;
  }

  // node_modules/maia3-js/dist/web/index.js
  var DEFAULT_TEMPERATURE = 0;
  var DEFAULT_TOP_P = 1;
  var DEFAULT_TOP_K = 5;
  var ELO_MIN = 0;
  var ELO_MAX = 5e3;
  var Maia3 = class {
    factory;
    /** What predict() talks to — the scheduler when autoBatch is on. */
    model = null;
    /** The underlying model, bypassing any scheduler. Used by predictBatch. */
    directModel = null;
    variant;
    defaults;
    autoBatch;
    constructor(factory, options = {}) {
      this.factory = factory;
      this.variant = options.variant ?? DEFAULT_VARIANT;
      this.defaults = {
        temperature: options.temperature ?? DEFAULT_TEMPERATURE,
        topP: options.topP ?? DEFAULT_TOP_P,
        topK: options.topK ?? DEFAULT_TOP_K
      };
      this.autoBatch = options.autoBatch === true ? {} : options.autoBatch === false || options.autoBatch === void 0 ? null : options.autoBatch;
    }
    async load() {
      if (this.model && this.model.isLoaded())
        return;
      if (!this.model) {
        this.directModel = await this.factory();
        this.model = this.autoBatch ? new BatchScheduler(this.directModel, this.autoBatch) : this.directModel;
      }
      await this.model.load();
    }
    isLoaded() {
      return this.model?.isLoaded() ?? false;
    }
    getVariant() {
      return this.variant;
    }
    async close() {
      if (this.model) {
        await this.model.close();
        this.model = null;
        this.directModel = null;
      }
    }
    async predict(input) {
      const model = this.requireModel("predict");
      const prepared = this.prepare(input, this.defaults.topK);
      const out = await model.infer(prepared.tokens, prepared.selfElo, prepared.oppoElo);
      const decoded = this.decode(prepared, out);
      const candidates = this.buildCandidates(prepared, decoded.ranked);
      const candidateOutputs = await model.inferBatch(candidates.tokens, candidates.selfElos, candidates.oppoElos);
      return this.assemble(decoded, candidates, candidateOutputs, 0);
    }
    async predictBatch(inputs, opts = {}) {
      const model = this.requireModel("predictBatch", true);
      if (inputs.length === 0)
        return [];
      const maxBatchSize = Math.max(1, opts.maxBatchSize ?? DEFAULT_MAX_BATCH_SIZE);
      const fallbackTopK = opts.topK ?? 0;
      const collectErrors = opts.onError === "collect";
      const results = new Array(inputs.length);
      for (let start = 0; start < inputs.length; start += maxBatchSize) {
        const end = Math.min(start + maxBatchSize, inputs.length);
        const prepared = new Array(end - start);
        for (let i = start; i < end; i++) {
          try {
            prepared[i - start] = this.prepare(inputs[i], fallbackTopK);
          } catch (err) {
            if (!collectErrors)
              throw err;
            prepared[i - start] = null;
            results[i] = err instanceof Error ? err : new Error(String(err));
          }
        }
        const live = [];
        for (let i = 0; i < prepared.length; i++) {
          const p = prepared[i];
          if (p)
            live.push({ index: start + i, prepared: p });
        }
        if (live.length === 0)
          continue;
        const outs = await model.inferBatch(live.map((l) => l.prepared.tokens), live.map((l) => l.prepared.selfElo), live.map((l) => l.prepared.oppoElo));
        const decoded = live.map((l, i) => this.decode(l.prepared, outs[i]));
        const flatTokens = [];
        const flatSelfElos = [];
        const flatOppoElos = [];
        const perPosition = live.map((l, i) => {
          const c = this.buildCandidates(l.prepared, decoded[i].ranked);
          const offset = flatTokens.length;
          flatTokens.push(...c.tokens);
          flatSelfElos.push(...c.selfElos);
          flatOppoElos.push(...c.oppoElos);
          return { candidates: c, offset };
        });
        const flatOutputs = flatTokens.length > 0 ? await model.inferBatch(flatTokens, flatSelfElos, flatOppoElos) : [];
        for (let i = 0; i < live.length; i++) {
          results[live[i].index] = this.assemble(decoded[i], perPosition[i].candidates, flatOutputs, perPosition[i].offset);
        }
      }
      return results;
    }
    /**
     * @param direct when true, return the underlying model rather than the
     *   auto-batch scheduler — for callers that already have a full batch.
     */
    requireModel(caller, direct = false) {
      if (!this.model || !this.model.isLoaded()) {
        throw new Error(`Maia3: call load() before ${caller}().`);
      }
      return direct ? this.directModel ?? this.model : this.model;
    }
    /**
     * Resolve inputs, tokenize, and compute the legal-move mask. Everything
     * that happens before the model sees the position.
     */
    prepare(input, fallbackTopK) {
      const temperature = input.temperature ?? this.defaults.temperature;
      const topP = input.topP ?? this.defaults.topP;
      const topK = input.topK ?? fallbackTopK;
      const selfElo = clamp(input.selfElo, ELO_MIN, ELO_MAX);
      const oppoElo = clamp(input.oppoElo ?? input.selfElo, ELO_MIN, ELO_MAX);
      const boards = resolveHistory(input);
      const current = boards[boards.length - 1];
      const mirrored = current.turn() === "b";
      const hasExplicitHistory = Array.isArray(input.priorFens) && input.priorFens.length > 0 || Array.isArray(input.priorMoves) && input.priorMoves.length > 0;
      const tokens = buildHistoryTokens(boards);
      if (tokens.length !== TOKENS_PER_POSITION) {
        throw new Error(`internal: token tensor wrong length (${tokens.length})`);
      }
      const moveToIndex = getMoveToIndex();
      const legal = current.moves({ verbose: true });
      const mask = new Uint8Array(NUM_MOVES);
      const legalEntries = [];
      for (const m of legal) {
        const promo = m.promotion ?? "";
        const uci = `${m.from}${m.to}${promo}`;
        const lookup = mirrored ? mirrorMove(uci) : uci;
        const idx = moveToIndex.get(lookup);
        if (idx === void 0)
          continue;
        mask[idx] = 1;
        legalEntries.push({ uci, lookup, index: idx });
      }
      if (legalEntries.length === 0) {
        throw new Error(`Maia3.predict: no legal moves at FEN ${current.fen()}; cannot recommend a move`);
      }
      return {
        tokens,
        boards,
        current,
        hasExplicitHistory,
        legalEntries,
        mask,
        selfElo,
        oppoElo,
        temperature,
        topP,
        topK
      };
    }
    /**
     * Turn one position's raw logits into policy probabilities, a best move,
     * and the position WDL.
     */
    decode(prepared, out) {
      const { mask, legalEntries, temperature, topP } = prepared;
      const t = Math.max(temperature, 1e-9);
      const scale = temperature > 0 ? 1 / t : 1;
      const scaledLogits = new Float64Array(NUM_MOVES);
      for (let i = 0; i < NUM_MOVES; i++) {
        scaledLogits[i] = mask[i] ? out.logitsMove[i] * scale : -Infinity;
      }
      const probs = softmax(scaledLogits, mask);
      const movesMap = /* @__PURE__ */ new Map();
      for (const e of legalEntries) {
        movesMap.set(e.uci, probs[e.index]);
      }
      const sortedMoves = new Map([...movesMap.entries()].sort((a, b) => b[1] - a[1]));
      let bestMove;
      if (temperature === 0) {
        const bestIdx = argmax(out.logitsMove.map((v, i) => mask[i] ? v : -Infinity));
        const bestEntry = legalEntries.find((e) => e.index === bestIdx);
        bestMove = bestEntry.uci;
      } else {
        const legalProbs = legalEntries.map((e) => probs[e.index]);
        const choice = sampleIndex(legalProbs, topP);
        bestMove = legalEntries[choice].uci;
      }
      const ranked = legalEntries.map((e) => ({ entry: e, p: probs[e.index] })).sort((a, b) => b.p - a.p);
      const wdl = wdlFromValueLogits(out.logitsValue);
      return {
        prepared,
        bestMove,
        sortedMoves,
        ranked,
        wdl,
        winProbability: winProbabilityFromWdl(wdl)
      };
    }
    /**
     * Apply the top-K moves and tokenize the resulting positions, with Elos
     * swapped because the side to move flips after our move.
     */
    buildCandidates(prepared, ranked) {
      const { current, boards, hasExplicitHistory, selfElo, oppoElo, topK } = prepared;
      const k2 = Math.min(topK, ranked.length);
      const topEntries = ranked.slice(0, k2);
      const tokens = [];
      const selfElos = [];
      const oppoElos = [];
      for (const { entry } of topEntries) {
        const next = new Chess(current.fen());
        const moveResult = next.move(entry.uci, { strict: false });
        if (moveResult === null) {
          throw new Error(`Maia3.predict: top candidate ${entry.uci} did not apply on ${current.fen()}`);
        }
        let candidateHistory;
        if (hasExplicitHistory) {
          candidateHistory = [...boards, next];
          if (candidateHistory.length > 8) {
            candidateHistory = candidateHistory.slice(candidateHistory.length - 8);
          }
        } else {
          candidateHistory = [next];
        }
        tokens.push(buildHistoryTokens(candidateHistory));
        selfElos.push(oppoElo);
        oppoElos.push(selfElo);
      }
      return { tokens, selfElos, oppoElos, topEntries };
    }
    /**
     * Combine a decoded position with its candidate outputs. `outputs` may be a
     * flattened array covering several positions; `offset` is where this
     * position's candidates start.
     */
    assemble(decoded, candidates, outputs, offset) {
      const moveCandidates = candidates.topEntries.map((te, i) => {
        const wdlAfter = wdlFromValueLogits(outputs[offset + i].logitsValue);
        const wdl = {
          win: wdlAfter.loss,
          draw: wdlAfter.draw,
          loss: wdlAfter.win
        };
        return {
          uci: te.entry.uci,
          probability: te.p,
          wdl,
          winProbability: winProbabilityFromWdl(wdl)
        };
      });
      return {
        bestMove: decoded.bestMove,
        moves: decoded.sortedMoves,
        candidates: moveCandidates,
        wdl: decoded.wdl,
        winProbability: decoded.winProbability
      };
    }
  };

  // node_modules/maia3-js/dist/web/model.web.js
  function defaultNumThreads() {
    const isolated = typeof globalThis !== "undefined" && globalThis.crossOriginIsolated === true;
    if (!isolated)
      return 1;
    const cores = typeof navigator !== "undefined" ? navigator.hardwareConcurrency ?? 1 : 1;
    return Math.max(1, Math.min(4, Math.floor(cores / 2)));
  }
  var Maia3WebModel = class {
    session = null;
    ort = null;
    modelBytes;
    executionProviders;
    opts;
    maxBatchSize;
    /** False when the loaded artifact baked batch=1 into its graph. */
    batchCapable = true;
    warnedLegacy = false;
    constructor(opts) {
      this.modelBytes = opts.modelBytes;
      this.executionProviders = opts.executionProviders ?? ["wasm"];
      this.opts = opts;
      this.maxBatchSize = Math.max(1, opts.maxBatchSize ?? DEFAULT_MAX_BATCH_SIZE);
    }
    isLoaded() {
      return this.session !== null;
    }
    /** Whether the loaded graph supports batch > 1 in a single run. */
    supportsBatching() {
      return this.batchCapable;
    }
    async load() {
      if (this.session)
        return;
      this.ort = await Promise.resolve().then(() => (init_ort_wasm_bundle_min(), ort_wasm_bundle_min_exports));
      const wasm = this.ort.env.wasm;
      wasm.simd = this.opts.simd ?? true;
      wasm.numThreads = this.opts.numThreads ?? defaultNumThreads();
      if (this.opts.proxy !== void 0)
        wasm.proxy = this.opts.proxy;
      if (this.opts.wasmPaths !== void 0)
        wasm.wasmPaths = this.opts.wasmPaths;
      const bytes = this.modelBytes instanceof Uint8Array ? this.modelBytes : new Uint8Array(this.modelBytes);
      this.session = await this.ort.InferenceSession.create(bytes, {
        executionProviders: this.executionProviders,
        graphOptimizationLevel: "all"
      });
      this.batchCapable = supportsDynamicBatch(this.session);
    }
    async infer(tokens, selfElo, oppoElo) {
      return this.runSingle(tokens, selfElo, oppoElo);
    }
    async inferBatch(tokens, selfElos, oppoElos) {
      if (!this.session || !this.ort) {
        throw new Error("Maia3WebModel: call load() first.");
      }
      validateBatch(tokens, selfElos, oppoElos);
      const batchSize = tokens.length;
      if (batchSize === 0)
        return [];
      if (!this.batchCapable) {
        if (!this.warnedLegacy) {
          this.warnedLegacy = true;
          console.warn(LEGACY_MODEL_WARNING);
        }
        const outputs2 = new Array(batchSize);
        for (let i = 0; i < batchSize; i++) {
          outputs2[i] = await this.runSingle(tokens[i], selfElos[i], oppoElos[i]);
        }
        return outputs2;
      }
      const outputs = new Array(batchSize);
      for (const [start, end] of chunkRanges(batchSize, this.maxBatchSize)) {
        const chunk = await this.runBatch(tokens.slice(start, end), selfElos.slice(start, end), oppoElos.slice(start, end));
        for (let i = 0; i < chunk.length; i++)
          outputs[start + i] = chunk[i];
      }
      return outputs;
    }
    async runBatch(tokens, selfElos, oppoElos) {
      const feeds = buildBatchFeeds(this.ort, tokens, selfElos, oppoElos);
      const results = await this.session.run(feeds);
      return splitBatchOutputs(results.logits_move.data, results.logits_value.data, tokens.length);
    }
    async runSingle(tokens, selfElo, oppoElo) {
      if (!this.session || !this.ort) {
        throw new Error("Maia3WebModel: call load() first.");
      }
      if (tokens.length !== TOKENS_PER_POSITION) {
        throw new Error(`tokens length ${tokens.length} ≠ ${TOKENS_PER_POSITION}`);
      }
      const feeds = {
        tokens: new this.ort.Tensor("float32", tokens, [1, 64, 96]),
        self_elo: new this.ort.Tensor("int64", BigInt64Array.from([BigInt(Math.round(selfElo))]), [1]),
        oppo_elo: new this.ort.Tensor("int64", BigInt64Array.from([BigInt(Math.round(oppoElo))]), [1])
      };
      const results = await this.session.run(feeds);
      return {
        logitsMove: results.logits_move.data.slice(0, LOGITS_MOVE_DIM),
        logitsValue: results.logits_value.data.slice(0, LOGITS_VALUE_DIM)
      };
    }
    async close() {
      if (this.session) {
        await this.session.release?.();
        this.session = null;
      }
    }
  };

  // node_modules/maia3-js/dist/web/download.web.js
  var CACHE_NAME = "maia3-js";
  async function readWithProgress(response, onProgress) {
    const total = Number(response.headers.get("content-length") ?? 0);
    if (!response.body)
      return response.arrayBuffer();
    const reader = response.body.getReader();
    const chunks = [];
    let loaded = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done)
        break;
      if (value) {
        chunks.push(value);
        loaded += value.byteLength;
        onProgress?.(loaded, total);
      }
    }
    const out = new Uint8Array(loaded);
    let offset = 0;
    for (const chunk of chunks) {
      out.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return out.buffer;
  }
  async function ensureModelWeb(opts) {
    const info = getVariant(opts.variant);
    const url = opts.url ?? info.url;
    if (typeof caches !== "undefined") {
      try {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match(url);
        if (cached) {
          return await cached.arrayBuffer();
        }
        const response2 = await fetch(url);
        if (!response2.ok) {
          throw new Error(`[maia3-js] failed to download ${info.name}: HTTP ${response2.status}`);
        }
        const cacheClone = response2.clone();
        const bytes = await readWithProgress(response2, opts.onProgress);
        cache.put(url, cacheClone).catch(() => {
        });
        return bytes;
      } catch (err) {
        if (typeof console !== "undefined") {
          console.warn("[maia3-js] cache storage unavailable, falling back to direct fetch", err);
        }
      }
    }
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`[maia3-js] failed to download ${info.name}: HTTP ${response.status}`);
    }
    return readWithProgress(response, opts.onProgress);
  }

  // node_modules/maia3-js/dist/web/index.web.js
  var Maia32 = class extends Maia3 {
    constructor(opts = {}) {
      const variant = opts.variant ?? DEFAULT_VARIANT;
      const factory = async () => {
        const bytes = opts.modelBytes ?? await ensureModelWeb({
          variant,
          url: opts.url,
          onProgress: opts.onProgress
        });
        return new Maia3WebModel({
          modelBytes: bytes,
          executionProviders: opts.executionProviders,
          numThreads: opts.numThreads,
          simd: opts.simd,
          proxy: opts.proxy,
          wasmPaths: opts.wasmPaths,
          maxBatchSize: opts.maxBatchSize
        });
      };
      super(factory, { ...opts, variant });
    }
  };

  // src/main.js
  (function() {
    "use strict";
    const FILES2 = {
      model: {
        url: "https://unpkg.com/maia3-js@0.2.0/models/maia3_5m.onnx",
        hash: "f7bd01b3e41dceb5e93eb9f4c61e9c4db8b35411effd1d8c984b006cd74bb804"
      },
      runtime: {
        url: "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/ort-wasm-simd-threaded.wasm",
        hash: "4b884c203b0fa48d057be3332c65513ff85aa3c5bddd6946acc0fab7ecda001d"
      }
    };
    let busy = false;
    console.log("[Maia] script loaded");
    let lastStatus = "";
    function log(message) {
      if (message !== lastStatus) console.log("[Maia]", message);
      lastStatus = message;
      status.textContent = message;
    }
    let paused = false;
    const panel = document.createElement("div");
    panel.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:99999;width:200px;padding:10px;border-radius:8px;background:#262421;color:#fff;font:13px sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.5);text-align:center";
    const title = document.createElement("div");
    title.textContent = "Made By LyrixFr";
    const status = document.createElement("div");
    status.style.cssText = "margin:6px 0;color:#bbb";
    status.textContent = "ready";
    const button = document.createElement("button");
    button.style.cssText = "width:100%;padding:6px;border:0;border-radius:5px;cursor:pointer;color:#fff";
    const timing = document.createElement("div");
    timing.style.cssText = "margin-bottom:6px;color:#bbb";
    timing.textContent = "Maia chose in: -";
    let elo = 2400;
    try {
      const saved = Number(localStorage.getItem("maia-elo"));
      if (saved >= 600 && saved <= 2600) elo = saved;
    } catch (e) {
    }
    const eloLabel = document.createElement("div");
    const slider = document.createElement("input");
    slider.type = "range";
    slider.min = 600;
    slider.max = 2600;
    slider.step = 50;
    slider.value = elo;
    slider.style.cssText = "width:100%;margin:0 0 8px;cursor:pointer";
    eloLabel.textContent = `Elo: ${elo}`;
    slider.addEventListener("input", () => {
      elo = Number(slider.value);
      eloLabel.textContent = `Elo: ${elo}`;
      try {
        localStorage.setItem("maia-elo", elo);
      } catch (e) {
      }
    });
    panel.append(title, status, timing, eloLabel, slider, button);
    if (document.body) {
      document.body.append(panel);
    } else {
      document.addEventListener("DOMContentLoaded", () => document.body?.append(panel), { once: true });
    }
    function setPaused(value) {
      paused = value;
      button.textContent = paused ? "Resume (Alt+P)" : "Pause (Alt+P)";
      button.style.background = paused ? "#b33430" : "#5d9948";
    }
    setPaused(false);
    button.addEventListener("click", () => setPaused(!paused));
    document.addEventListener("keydown", (e) => {
      if (e.altKey && e.code === "KeyP") setPaused(!paused);
    });
    function getGame() {
      return unsafeWindow.document.querySelector("wc-chess-board")?.game;
    }
    function getFEN(game = getGame()) {
      if (!game) {
        log("board not found");
        return null;
      }
      if (game.getTurn() !== game.getPlayingAs()) {
        log("waiting for the bot");
        return null;
      }
      return game.getFEN();
    }
    function doMove(uci, expectedGame, expectedFen) {
      const game = getGame();
      if (!game || game !== expectedGame || game.getFEN() !== expectedFen || game.getTurn() !== game.getPlayingAs()) {
        log("position changed; move cancelled");
        return;
      }
      const move = game?.getLegalMoves().find(
        (m) => m.from === uci.slice(0, 2) && m.to === uci.slice(2, 4)
      );
      if (!move) {
        log("could not play " + uci);
        return;
      }
      const promotion = uci.length > 4 ? uci[4] : undefined;
      game.move({ ...move, ...(promotion ? { promotion } : {}), animate: true, userGenerated: true });
      log("played " + uci);
    }
    function random(min, max) {
      return min + Math.random() * (max - min);
    }
    function secondsLeft() {
      const text = document.querySelector(".clock-bottom")?.textContent?.trim();
      const match = text?.match(/\d+(?::\d{1,2})*(?:\.\d+)?/);
      if (!match) return null;
      return match[0].split(":").reduce((total, part) => total * 60 + Number(part), 0);
    }
    function thinkTime(fen) {
      const moveNumber = Number(fen.split(" ")[5]);
      return moveNumber <= 10 ? random(1e3, 3e3) : random(1e3, 5e3);
    }
    function waitForThinkDelay(fen) {
      let deadline = performance.now() + thinkTime(fen);
      let shortened = false;
      return new Promise((resolve) => {
        const check = () => {
          const remaining = secondsLeft();
          if (remaining !== null && remaining < 10) {
            resolve();
            return;
          }
          if (remaining !== null && remaining <= 60 && !shortened) {
            deadline = Math.min(deadline, performance.now() + random(100, 400));
            shortened = true;
          }
          const delay = Math.min(100, Math.max(0, deadline - performance.now()));
          if (delay === 0) {
            resolve();
            return;
          }
          setTimeout(check, delay);
        };
        check();
      });
    }
    function download(url, onProgress) {
      return new Promise((resolve, reject) => {
        GM_xmlhttpRequest({
          method: "GET",
          url,
          responseType: "arraybuffer",
          timeout: 30000,
          onprogress: (e) => onProgress(e.loaded),
          onload: (res) => res.status === 200 && res.response ? resolve(res.response) : reject(new Error("HTTP " + res.status)),
          onerror: () => reject(new Error("network error")),
          ontimeout: () => reject(new Error("timed out")),
          onabort: () => reject(new Error("request aborted"))
        });
      });
    }
    function store(mode, action) {
      return new Promise((resolve, reject) => {
        const open = indexedDB.open("maia3-userscript", 1);
        open.onupgradeneeded = () => {
          if (!open.result.objectStoreNames.contains("files")) open.result.createObjectStore("files");
        };
        open.onerror = () => reject(open.error);
        open.onblocked = () => reject(new Error("database upgrade blocked by another open connection"));
        open.onsuccess = () => {
          const db = open.result;
          let tx;
          let request;
          let settled = false;
          const finish = (callback, value) => {
            if (settled) return;
            settled = true;
            db.close();
            callback(value);
          };
          try {
            tx = db.transaction("files", mode);
            request = action(tx.objectStore("files"));
          } catch (error) {
            finish(reject, error);
            return;
          }
          tx.oncomplete = () => {
            finish(resolve, request.result);
          };
          tx.onerror = tx.onabort = () => finish(reject, tx.error ?? new Error("database transaction failed"));
        };
      });
    }
    async function sha256(buffer) {
      const hash = await crypto.subtle.digest("SHA-256", buffer);
      return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    async function getFile(name, file2) {
      try {
        const saved = await store("readonly", (s) => s.get(file2.hash));
        if (saved && await sha256(saved) === file2.hash) return saved;
        if (saved) await store("readwrite", (s) => s.delete(file2.hash));
      } catch (e) {
      }
      const data = await download(file2.url, (loaded) => {
        log(`downloading ${name}: ${(loaded / 1e6).toFixed(0)} MB`);
      });
      if (await sha256(data) !== file2.hash) throw new Error(name + " download is damaged");
      try {
        await store("readwrite", (s) => s.put(data, file2.hash));
      } catch (e) {
      }
      return data;
    }
    let maia = null;
    let loadFailures = 0;
    let nextLoadAttempt = 0;
    async function loadMaia() {
      const runtime = await getFile("runtime", FILES2.runtime);
      const model = await getFile("model", FILES2.model);
      log("starting Maia");
      Y.wasm.wasmBinary = runtime;
      const engine = new Maia32({ variant: "5m", modelBytes: model, numThreads: 1, proxy: false });
      await engine.load();
      maia = engine;
      loadFailures = 0;
      nextLoadAttempt = 0;
      log("ready");
    }
    async function takeTurn(game, fen) {
      const asked = performance.now();
      const result = await maia.predict({ fen, selfElo: elo, topK: 0 });
      const seconds = (performance.now() - asked) / 1e3;
      timing.textContent = `Maia chose in: ${seconds.toFixed(2)}s`;
      await waitForThinkDelay(fen);
      if (!paused) doMove(result.bestMove, game, fen);
    }
    setInterval(async () => {
      if (!/^\/(play|game)(\/|$)/.test(location.pathname)) {
        log("not on a game page");
        return;
      }
      if (paused) {
        log("paused");
        return;
      }
      if (busy || (!maia && Date.now() < nextLoadAttempt)) return;
      busy = true;
      try {
        if (!maia) await loadMaia();
        const game = getGame();
        const fen = getFEN(game);
        if (fen && game) await takeTurn(game, fen);
      } catch (error) {
        console.error("[Maia]", error);
        if (maia) {
          log("could not choose a move");
        } else {
          loadFailures++;
          const retryDelay = Math.min(60000, 1000 * 2 ** Math.min(loadFailures - 1, 6));
          nextLoadAttempt = Date.now() + retryDelay;
          log(`load failed; retrying in ${Math.ceil(retryDelay / 1000)}s: ${error.message}`);
        }
      } finally {
        busy = false;
      }
    }, 1500);
  })();
})();
/*! Bundled license information:

onnxruntime-web/dist/ort.wasm.bundle.min.mjs:
  (*!
   * ONNX Runtime Web v1.31.1
   * Copyright (c) Microsoft Corporation. All rights reserved.
   * Licensed under the MIT License.
   *)

chess.js/dist/esm/chess.js:
  (**
   * @license
   * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
   * All rights reserved.
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *
   * 1. Redistributions of source code must retain the above copyright notice,
   *    this list of conditions and the following disclaimer.
   * 2. Redistributions in binary form must reproduce the above copyright notice,
   *    this list of conditions and the following disclaimer in the documentation
   *    and/or other materials provided with the distribution.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
   * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
   * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
   * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
   * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
   * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
   * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
   * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
   * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
   * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
   * POSSIBILITY OF SUCH DAMAGE.
   *)
*/
