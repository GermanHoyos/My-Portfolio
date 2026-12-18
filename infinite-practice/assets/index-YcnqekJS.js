import { createNumberSenseModules } from "./number-sense-dojos.js";
import { createProgressionUI, loadProgress, recordAttempt, playTone, triggerStarburst } from "./progression.js";
function ix(n,i) {
  for(var l=0; l<i.length; l++) {
    const r=i[l];
    if(typeof r!="string"&&!Array.isArray(r)) {
      for(const u in r)if(u!=="default"&&!(u in n)) {
        const f=Object.getOwnPropertyDescriptor(r,u);
        f&&Object.defineProperty(n,u,f.get?f: {
          enumerable:!0,get:()=>r[u]
        })
      }
    }
  }
  return Object.freeze(Object.defineProperty(n,Symbol.toStringTag, {
    value:"Module"
  }))
}
(function() {
  const i=document.createElement("link").relList;
  if(i&&i.supports&&i.supports("modulepreload"))return;
  for(const u of document.querySelectorAll('link[rel="modulepreload"]'))r(u);
  new MutationObserver(u=> {
    for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)
  }).observe(document, {
    childList:!0,subtree:!0
  });
  function l(u) {
    const f={};
    return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f
  }
  function r(u) {
    if(u.ep)return;
    u.ep=!0;
    const f=l(u);
    fetch(u.href,f)
  }
})();
function ax(n) {
  return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n
}
var uc= {
  exports:{}
},Es={};
var Xp;
function sx() {
  if(Xp)return Es;
  Xp=1;
  var n=Symbol.for("react.transitional.element"),i=Symbol.for("react.fragment");
  function l(r,u,f) {
    var d=null;
    if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u) {
      f={};
      for(var h in u)h!=="key"&&(f[h]=u[h])
    } else f=u;
    return u=f.ref, {
      $$typeof:n,type:r,key:d,ref:u!==void 0?u:null,props:f
    }
  }
  return Es.Fragment=i,Es.jsx=l,Es.jsxs=l,Es
}
var Qp;
function lx() {
  return Qp||(Qp=1,uc.exports=sx()),uc.exports
}
var L=lx(),cc= {
  exports:{}
},Ms={},fc= {
  exports:{}
},dc={};
var Kp;
function rx() {
  return Kp||(Kp=1,(function(n) {
    function i(N,Q) {
      var J=N.length;
      N.push(Q);
      t:for(; 0<J; ) {
        var rt=J-1>>>1,x=N[rt];
        if(0<u(x,Q))N[rt]=Q,N[J]=x,J=rt;
        else break t
      }
    }
    function l(N) {
      return N.length===0?null:N[0]
    }
    function r(N) {
      if(N.length===0)return null;
      var Q=N[0],J=N.pop();
      if(J!==Q) {
        N[0]=J;
        t:for(var rt=0,x=N.length,G=x>>>1; rt<G; ) {
          var F=2*(rt+1)-1,Z=N[F],st=F+1,ft=N[st];
          if(0>u(Z,J))st<x&&0>u(ft,Z)?(N[rt]=ft,N[st]=J,rt=st):(N[rt]=Z,N[F]=J,rt=F);
          else if(st<x&&0>u(ft,J))N[rt]=ft,N[st]=J,rt=st;
          else break t
        }
      }
      return Q
    }
    function u(N,Q) {
      var J=N.sortIndex-Q.sortIndex;
      return J!==0?J:N.id-Q.id
    }
    if(n.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function") {
      var f=performance;
      n.unstable_now=function() {
        return f.now()
      }
    } else {
      var d=Date,h=d.now();
      n.unstable_now=function() {
        return d.now()-h
      }
    }
    var p=[],m=[],g=1,b=null,S=3,T=!1,w=!1,M=!1,C=!1,_=typeof setTimeout=="function"?setTimeout:null,B=typeof clearTimeout=="function"?clearTimeout:null,H=typeof setImmediate<"u"?setImmediate:null;
    function $(N) {
      for(var Q=l(m); Q!==null; ) {
        if(Q.callback===null)r(m);
        else if(Q.startTime<=N)r(m),Q.sortIndex=Q.expirationTime,i(p,Q);
        else break;
        Q=l(m)
      }
    }
    function Y(N) {
      if(M=!1,$(N),!w)if(l(p)!==null)w=!0,X||(X=!0,ht());
      else {
        var Q=l(m);
        Q!==null&&xt(Y,Q.startTime-N)
      }
    }
    var X=!1,I=-1,z=5,K=-1;
    function W() {
      return C?!0:!(n.unstable_now()-K<z)
    }
    function mt() {
      if(C=!1,X) {
        var N=n.unstable_now();
        K=N;
        var Q=!0;
        try {
          t: {
            w=!1,M&&(M=!1,B(I),I=-1),T=!0;
            var J=S;
            try {
              e: {
                for($(N),b=l(p); b!==null&&!(b.expirationTime>N&&W()); ) {
                  var rt=b.callback;
                  if(typeof rt=="function") {
                    b.callback=null,S=b.priorityLevel;
                    var x=rt(b.expirationTime<=N);
                    if(N=n.unstable_now(),typeof x=="function") {
                      b.callback=x,$(N),Q=!0;
                      break e
                    }
                    b===l(p)&&r(p),$(N)
                  } else r(p);
                  b=l(p)
                }
                if(b!==null)Q=!0;
                else {
                  var G=l(m);
                  G!==null&&xt(Y,G.startTime-N),Q=!1
                }
              }
              break t
            } finally {
              b=null,S=J,T=!1
            }
            Q=void 0
          }
        } finally {
          Q?ht():X=!1
        }
      }
    }
    var ht;
    if(typeof H=="function")ht=function() {
      H(mt)
    };
    else if(typeof MessageChannel<"u") {
      var Lt=new MessageChannel,jt=Lt.port2;
      Lt.port1.onmessage=mt,ht=function() {
        jt.postMessage(null)
      }
    } else ht=function() {
      _(mt,0)
    };
    function xt(N,Q) {
      I=_(function() {
        N(n.unstable_now())
      },Q)
    }
    n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(N) {
      N.callback=null
    },n.unstable_forceFrameRate=function(N) {
      0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):z=0<N?Math.floor(1e3/N):5
    },n.unstable_getCurrentPriorityLevel=function() {
      return S
    },n.unstable_next=function(N) {
      switch(S) {
        case 1:case 2:case 3:var Q=3;
        break;
        default:Q=S
      }
      var J=S;
      S=Q;
      try {
        return N()
      } finally {
        S=J
      }
    },n.unstable_requestPaint=function() {
      C=!0
    },n.unstable_runWithPriority=function(N,Q) {
      switch(N) {
        case 1:case 2:case 3:case 4:case 5:break;
        default:N=3
      }
      var J=S;
      S=N;
      try {
        return Q()
      } finally {
        S=J
      }
    },n.unstable_scheduleCallback=function(N,Q,J) {
      var rt=n.unstable_now();
      switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?rt+J:rt):J=rt,N) {
        case 1:var x=-1;
        break;
        case 2:x=250;
        break;
        case 5:x=1073741823;
        break;
        case 4:x=1e4;
        break;
        default:x=5e3
      }
      return x=J+x,N= {
        id:g++,callback:Q,priorityLevel:N,startTime:J,expirationTime:x,sortIndex:-1
      },J>rt?(N.sortIndex=J,i(m,N),l(p)===null&&N===l(m)&&(M?(B(I),I=-1):M=!0,xt(Y,J-rt))):(N.sortIndex=x,i(p,N),w||T||(w=!0,X||(X=!0,ht()))),N
    },n.unstable_shouldYield=W,n.unstable_wrapCallback=function(N) {
      var Q=S;
      return function() {
        var J=S;
        S=Q;
        try {
          return N.apply(this,arguments)
        } finally {
          S=J
        }
      }
    }
  })(dc)),dc
}
var Zp;
function ox() {
  return Zp||(Zp=1,fc.exports=rx()),fc.exports
}
var hc= {
  exports:{}
},pt={};
var Fp;
function ux() {
  if(Fp)return pt;
  Fp=1;
  var n=Symbol.for("react.transitional.element"),i=Symbol.for("react.portal"),l=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),b=Symbol.iterator;
  function S(x) {
    return x===null||typeof x!="object"?null:(x=b&&x[b]||x["@@iterator"],typeof x=="function"?x:null)
  }
  var T= {
    isMounted:function() {
      return!1
    },enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}
  },w=Object.assign,M={};
  function C(x,G,F) {
    this.props=x,this.context=G,this.refs=M,this.updater=F||T
  }
  C.prototype.isReactComponent={},C.prototype.setState=function(x,G) {
    if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this,x,G,"setState")
  },C.prototype.forceUpdate=function(x) {
    this.updater.enqueueForceUpdate(this,x,"forceUpdate")
  };
  function _(){}_.prototype=C.prototype;
  function B(x,G,F) {
    this.props=x,this.context=G,this.refs=M,this.updater=F||T
  }
  var H=B.prototype=new _;
  H.constructor=B,w(H,C.prototype),H.isPureReactComponent=!0;
  var $=Array.isArray,Y= {
    H:null,A:null,T:null,S:null,V:null
  },X=Object.prototype.hasOwnProperty;
  function I(x,G,F,Z,st,ft) {
    return F=ft.ref, {
      $$typeof:n,type:x,key:G,ref:F!==void 0?F:null,props:ft
    }
  }
  function z(x,G) {
    return I(x.type,G,void 0,void 0,void 0,x.props)
  }
  function K(x) {
    return typeof x=="object"&&x!==null&&x.$$typeof===n
  }
  function W(x) {
    var G= {
      "=":"=0",":":"=2"
    };
    return"$"+x.replace(/[=:]/g,function(F) {
      return G[F]
    })
  }
  var mt=/\/+/g;
  function ht(x,G) {
    return typeof x=="object"&&x!==null&&x.key!=null?W(""+x.key):G.toString(36)
  }
  function Lt(){}function jt(x) {
    switch(x.status) {
      case"fulfilled":return x.value;
      case"rejected":throw x.reason;
      default:switch(typeof x.status=="string"?x.then(Lt,Lt):(x.status="pending",x.then(function(G) {
        x.status==="pending"&&(x.status="fulfilled",x.value=G)
      },function(G) {
        x.status==="pending"&&(x.status="rejected",x.reason=G)
      })),x.status) {
        case"fulfilled":return x.value;
        case"rejected":throw x.reason
      }
    }
    throw x
  }
  function xt(x,G,F,Z,st) {
    var ft=typeof x;
    (ft==="undefined"||ft==="boolean")&&(x=null);
    var at=!1;
    if(x===null)at=!0;
    else switch(ft) {
      case"bigint":case"string":case"number":at=!0;
      break;
      case"object":switch(x.$$typeof) {
        case n:case i:at=!0;
        break;
        case g:return at=x._init,xt(at(x._payload),G,F,Z,st)
      }
    }
    if(at)return st=st(x),at=Z===""?"."+ht(x,0):Z,$(st)?(F="",at!=null&&(F=at.replace(mt,"$&/")+"/"),xt(st,G,F,"",function(zt) {
      return zt
    })):st!=null&&(K(st)&&(st=z(st,F+(st.key==null||x&&x.key===st.key?"":(""+st.key).replace(mt,"$&/")+"/")+at)),G.push(st)),1;
    at=0;
    var Wt=Z===""?".":Z+":";
    if($(x))for(var Ot=0; Ot<x.length; Ot++)Z=x[Ot],ft=Wt+ht(Z,Ot),at+=xt(Z,G,F,ft,st);
    else if(Ot=S(x),typeof Ot=="function")for(x=Ot.call(x),Ot=0; !(Z=x.next()).done; )Z=Z.value,ft=Wt+ht(Z,Ot++),at+=xt(Z,G,F,ft,st);
    else if(ft==="object") {
      if(typeof x.then=="function")return xt(jt(x),G,F,Z,st);
      throw G=String(x),Error("Objects are not valid as a React child (found: "+(G==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":G)+"). If you meant to render a collection of children, use an array instead.")
    }
    return at
  }
  function N(x,G,F) {
    if(x==null)return x;
    var Z=[],st=0;
    return xt(x,Z,"","",function(ft) {
      return G.call(F,ft,st++)
    }),Z
  }
  function Q(x) {
    if(x._status===-1) {
      var G=x._result;
      G=G(),G.then(function(F) {
        (x._status===0||x._status===-1)&&(x._status=1,x._result=F)
      },function(F) {
        (x._status===0||x._status===-1)&&(x._status=2,x._result=F)
      }),x._status===-1&&(x._status=0,x._result=G)
    }
    if(x._status===1)return x._result.default;
    throw x._result
  }
  var J=typeof reportError=="function"?reportError:function(x) {
    if(typeof window=="object"&&typeof window.ErrorEvent=="function") {
      var G=new window.ErrorEvent("error", {
        bubbles:!0,cancelable:!0,message:typeof x=="object"&&x!==null&&typeof x.message=="string"?String(x.message):String(x),error:x
      });
      if(!window.dispatchEvent(G))return
    } else if(typeof process=="object"&&typeof process.emit=="function") {
      process.emit("uncaughtException",x);
      return
    }
    console.error(x)
  };
  function rt(){}return pt.Children= {
    map:N,forEach:function(x,G,F) {
      N(x,function() {
        G.apply(this,arguments)
      },F)
    },count:function(x) {
      var G=0;
      return N(x,function() {
        G++
      }),G
    },toArray:function(x) {
      return N(x,function(G) {
        return G
      })||[]
    },only:function(x) {
      if(!K(x))throw Error("React.Children.only expected to receive a single React element child.");
      return x
    }
  },pt.Component=C,pt.Fragment=l,pt.Profiler=u,pt.PureComponent=B,pt.StrictMode=r,pt.Suspense=p,pt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Y,pt.__COMPILER_RUNTIME= {
    __proto__:null,c:function(x) {
      return Y.H.useMemoCache(x)
    }
  },pt.cache=function(x) {
    return function() {
      return x.apply(null,arguments)
    }
  },pt.cloneElement=function(x,G,F) {
    if(x==null)throw Error("The argument must be a React element, but you passed "+x+".");
    var Z=w({},x.props),st=x.key,ft=void 0;
    if(G!=null)for(at in G.ref!==void 0&&(ft=void 0),G.key!==void 0&&(st=""+G.key),G)!X.call(G,at)||at==="key"||at==="__self"||at==="__source"||at==="ref"&&G.ref===void 0||(Z[at]=G[at]);
    var at=arguments.length-2;
    if(at===1)Z.children=F;
    else if(1<at) {
      for(var Wt=Array(at),Ot=0; Ot<at; Ot++)Wt[Ot]=arguments[Ot+2];
      Z.children=Wt
    }
    return I(x.type,st,void 0,void 0,ft,Z)
  },pt.createContext=function(x) {
    return x= {
      $$typeof:d,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null
    },x.Provider=x,x.Consumer= {
      $$typeof:f,_context:x
    },x
  },pt.createElement=function(x,G,F) {
    var Z,st={},ft=null;
    if(G!=null)for(Z in G.key!==void 0&&(ft=""+G.key),G)X.call(G,Z)&&Z!=="key"&&Z!=="__self"&&Z!=="__source"&&(st[Z]=G[Z]);
    var at=arguments.length-2;
    if(at===1)st.children=F;
    else if(1<at) {
      for(var Wt=Array(at),Ot=0; Ot<at; Ot++)Wt[Ot]=arguments[Ot+2];
      st.children=Wt
    }
    if(x&&x.defaultProps)for(Z in at=x.defaultProps,at)st[Z]===void 0&&(st[Z]=at[Z]);
    return I(x,ft,void 0,void 0,null,st)
  },pt.createRef=function() {
    return {
      current:null
    }
  },pt.forwardRef=function(x) {
    return {
      $$typeof:h,render:x
    }
  },pt.isValidElement=K,pt.lazy=function(x) {
    return {
      $$typeof:g,_payload: {
        _status:-1,_result:x
      },_init:Q
    }
  },pt.memo=function(x,G) {
    return {
      $$typeof:m,type:x,compare:G===void 0?null:G
    }
  },pt.startTransition=function(x) {
    var G=Y.T,F={};
    Y.T=F;
    try {
      var Z=x(),st=Y.S;
      st!==null&&st(F,Z),typeof Z=="object"&&Z!==null&&typeof Z.then=="function"&&Z.then(rt,J)
    } catch(ft) {
      J(ft)
    } finally {
      Y.T=G
    }
  },pt.unstable_useCacheRefresh=function() {
    return Y.H.useCacheRefresh()
  },pt.use=function(x) {
    return Y.H.use(x)
  },pt.useActionState=function(x,G,F) {
    return Y.H.useActionState(x,G,F)
  },pt.useCallback=function(x,G) {
    return Y.H.useCallback(x,G)
  },pt.useContext=function(x) {
    return Y.H.useContext(x)
  },pt.useDebugValue=function(){},pt.useDeferredValue=function(x,G) {
    return Y.H.useDeferredValue(x,G)
  },pt.useEffect=function(x,G,F) {
    var Z=Y.H;
    if(typeof F=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");
    return Z.useEffect(x,G)
  },pt.useId=function() {
    return Y.H.useId()
  },pt.useImperativeHandle=function(x,G,F) {
    return Y.H.useImperativeHandle(x,G,F)
  },pt.useInsertionEffect=function(x,G) {
    return Y.H.useInsertionEffect(x,G)
  },pt.useLayoutEffect=function(x,G) {
    return Y.H.useLayoutEffect(x,G)
  },pt.useMemo=function(x,G) {
    return Y.H.useMemo(x,G)
  },pt.useOptimistic=function(x,G) {
    return Y.H.useOptimistic(x,G)
  },pt.useReducer=function(x,G,F) {
    return Y.H.useReducer(x,G,F)
  },pt.useRef=function(x) {
    return Y.H.useRef(x)
  },pt.useState=function(x) {
    return Y.H.useState(x)
  },pt.useSyncExternalStore=function(x,G,F) {
    return Y.H.useSyncExternalStore(x,G,F)
  },pt.useTransition=function() {
    return Y.H.useTransition()
  },pt.version="19.1.0",pt
}
var Jp;
function Gr() {
  return Jp||(Jp=1,hc.exports=ux()),hc.exports
}
var mc= {
  exports:{}
},ce={};
var Wp;
function cx() {
  if(Wp)return ce;
  Wp=1;
  var n=Gr();
  function i(p) {
    var m="https://react.dev/errors/"+p;
    if(1<arguments.length) {
      m+="?args[]="+encodeURIComponent(arguments[1]);
      for(var g=2; g<arguments.length; g++)m+="&args[]="+encodeURIComponent(arguments[g])
    }
    return"Minified React error #"+p+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  }
  function l(){}var r= {
    d: {
      f:l,r:function() {
        throw Error(i(522))
      },D:l,C:l,L:l,m:l,X:l,S:l,M:l
    },p:0,findDOMNode:null
  },u=Symbol.for("react.portal");
  function f(p,m,g) {
    var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;
    return {
      $$typeof:u,key:b==null?null:""+b,children:p,containerInfo:m,implementation:g
    }
  }
  var d=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function h(p,m) {
    if(p==="font")return"";
    if(typeof m=="string")return m==="use-credentials"?m:""
  }
  return ce.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,ce.createPortal=function(p,m) {
    var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;
    if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(i(299));
    return f(p,m,null,g)
  },ce.flushSync=function(p) {
    var m=d.T,g=r.p;
    try {
      if(d.T=null,r.p=2,p)return p()
    } finally {
      d.T=m,r.p=g,r.d.f()
    }
  },ce.preconnect=function(p,m) {
    typeof p=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(p,m))
  },ce.prefetchDNS=function(p) {
    typeof p=="string"&&r.d.D(p)
  },ce.preinit=function(p,m) {
    if(typeof p=="string"&&m&&typeof m.as=="string") {
      var g=m.as,b=h(g,m.crossOrigin),S=typeof m.integrity=="string"?m.integrity:void 0,T=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;
      g==="style"?r.d.S(p,typeof m.precedence=="string"?m.precedence:void 0, {
        crossOrigin:b,integrity:S,fetchPriority:T
      }):g==="script"&&r.d.X(p, {
        crossOrigin:b,integrity:S,fetchPriority:T,nonce:typeof m.nonce=="string"?m.nonce:void 0
      })
    }
  },ce.preinitModule=function(p,m) {
    if(typeof p=="string")if(typeof m=="object"&&m!==null) {
      if(m.as==null||m.as==="script") {
        var g=h(m.as,m.crossOrigin);
        r.d.M(p, {
          crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0
        })
      }
    } else m==null&&r.d.M(p)
  },ce.preload=function(p,m) {
    if(typeof p=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string") {
      var g=m.as,b=h(g,m.crossOrigin);
      r.d.L(p,g, {
        crossOrigin:b,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0
      })
    }
  },ce.preloadModule=function(p,m) {
    if(typeof p=="string")if(m) {
      var g=h(m.as,m.crossOrigin);
      r.d.m(p, {
        as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0
      })
    } else r.d.m(p)
  },ce.requestFormReset=function(p) {
    r.d.r(p)
  },ce.unstable_batchedUpdates=function(p,m) {
    return p(m)
  },ce.useFormState=function(p,m,g) {
    return d.H.useFormState(p,m,g)
  },ce.useFormStatus=function() {
    return d.H.useHostTransitionStatus()
  },ce.version="19.1.0",ce
}
var Ip;
function fx() {
  if(Ip)return mc.exports;
  Ip=1;
  function n() {
    if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)
    } catch(i) {
      console.error(i)
    }
  }
  return n(),mc.exports=cx(),mc.exports
}
var ty;
function dx() {
  if(ty)return Ms;
  ty=1;
  var n=ox(),i=Gr(),l=fx();
  function r(t) {
    var e="https://react.dev/errors/"+t;
    if(1<arguments.length) {
      e+="?args[]="+encodeURIComponent(arguments[1]);
      for(var a=2; a<arguments.length; a++)e+="&args[]="+encodeURIComponent(arguments[a])
    }
    return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  }
  function u(t) {
    return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)
  }
  function f(t) {
    var e=t,a=t;
    if(t.alternate)for(; e.return; )e=e.return;
    else {
      t=e;
      do e=t,(e.flags&4098)!==0&&(a=e.return),t=e.return;
      while(t)
    }
    return e.tag===3?a:null
  }
  function d(t) {
    if(t.tag===13) {
      var e=t.memoizedState;
      if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated
    }
    return null
  }
  function h(t) {
    if(f(t)!==t)throw Error(r(188))
  }
  function p(t) {
    var e=t.alternate;
    if(!e) {
      if(e=f(t),e===null)throw Error(r(188));
      return e!==t?null:t
    }
    for(var a=t,s=e; ; ) {
      var o=a.return;
      if(o===null)break;
      var c=o.alternate;
      if(c===null) {
        if(s=o.return,s!==null) {
          a=s;
          continue
        }
        break
      }
      if(o.child===c.child) {
        for(c=o.child; c; ) {
          if(c===a)return h(o),t;
          if(c===s)return h(o),e;
          c=c.sibling
        }
        throw Error(r(188))
      }
      if(a.return!==s.return)a=o,s=c;
      else {
        for(var y=!1,v=o.child; v; ) {
          if(v===a) {
            y=!0,a=o,s=c;
            break
          }
          if(v===s) {
            y=!0,s=o,a=c;
            break
          }
          v=v.sibling
        }
        if(!y) {
          for(v=c.child; v; ) {
            if(v===a) {
              y=!0,a=c,s=o;
              break
            }
            if(v===s) {
              y=!0,s=c,a=o;
              break
            }
            v=v.sibling
          }
          if(!y)throw Error(r(189))
        }
      }
      if(a.alternate!==s)throw Error(r(190))
    }
    if(a.tag!==3)throw Error(r(188));
    return a.stateNode.current===a?t:e
  }
  function m(t) {
    var e=t.tag;
    if(e===5||e===26||e===27||e===6)return t;
    for(t=t.child; t!==null; ) {
      if(e=m(t),e!==null)return e;
      t=t.sibling
    }
    return null
  }
  var g=Object.assign,b=Symbol.for("react.element"),S=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),w=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),C=Symbol.for("react.profiler"),_=Symbol.for("react.provider"),B=Symbol.for("react.consumer"),H=Symbol.for("react.context"),$=Symbol.for("react.forward_ref"),Y=Symbol.for("react.suspense"),X=Symbol.for("react.suspense_list"),I=Symbol.for("react.memo"),z=Symbol.for("react.lazy"),K=Symbol.for("react.activity"),W=Symbol.for("react.memo_cache_sentinel"),mt=Symbol.iterator;
  function ht(t) {
    return t===null||typeof t!="object"?null:(t=mt&&t[mt]||t["@@iterator"],typeof t=="function"?t:null)
  }
  var Lt=Symbol.for("react.client.reference");
  function jt(t) {
    if(t==null)return null;
    if(typeof t=="function")return t.$$typeof===Lt?null:t.displayName||t.name||null;
    if(typeof t=="string")return t;
    switch(t) {
      case w:return"Fragment";
      case C:return"Profiler";
      case M:return"StrictMode";
      case Y:return"Suspense";
      case X:return"SuspenseList";
      case K:return"Activity"
    }
    if(typeof t=="object")switch(t.$$typeof) {
      case T:return"Portal";
      case H:return(t.displayName||"Context")+".Provider";
      case B:return(t._context.displayName||"Context")+".Consumer";
      case $:var e=t.render;
      return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;
      case I:return e=t.displayName||null,e!==null?e:jt(t.type)||"Memo";
      case z:e=t._payload,t=t._init;
      try {
        return jt(t(e))
      } catch{}
    }
    return null
  }
  var xt=Array.isArray,N=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,J= {
    pending:!1,data:null,method:null,action:null
  },rt=[],x=-1;
  function G(t) {
    return {
      current:t
    }
  }
  function F(t) {
    0>x||(t.current=rt[x],rt[x]=null,x--)
  }
  function Z(t,e) {
    x++,rt[x]=t.current,t.current=e
  }
  var st=G(null),ft=G(null),at=G(null),Wt=G(null);
  function Ot(t,e) {
    switch(Z(at,e),Z(ft,t),Z(st,null),e.nodeType) {
      case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Sp(t):0;
      break;
      default:if(t=e.tagName,e=e.namespaceURI)e=Sp(e),t=xp(e,t);
      else switch(t) {
        case"svg":t=1;
        break;
        case"math":t=2;
        break;
        default:t=0
      }
    }
    F(st),Z(st,t)
  }
  function zt() {
    F(st),F(ft),F(at)
  }
  function Vi(t) {
    t.memoizedState!==null&&Z(Wt,t);
    var e=st.current,a=xp(e,t.type);
    e!==a&&(Z(ft,t),Z(st,a))
  }
  function ln(t) {
    ft.current===t&&(F(st),F(ft)),Wt.current===t&&(F(Wt),Ss._currentValue=J)
  }
  var En=Object.prototype.hasOwnProperty,ii=n.unstable_scheduleCallback,Mn=n.unstable_cancelCallback,jb=n.unstable_shouldYield,Ub=n.unstable_requestPaint,Ke=n.unstable_now,Lb=n.unstable_getCurrentPriorityLevel,td=n.unstable_ImmediatePriority,ed=n.unstable_UserBlockingPriority,Ks=n.unstable_NormalPriority,Bb=n.unstable_LowPriority,nd=n.unstable_IdlePriority,kb=n.log,Hb=n.unstable_setDisableYieldValue,Ca=null,Se=null;
  function Rn(t) {
    if(typeof kb=="function"&&Hb(t),Se&&typeof Se.setStrictMode=="function")try {
      Se.setStrictMode(Ca,t)
    } catch{}
  }
  var xe=Math.clz32?Math.clz32:Pb,qb=Math.log,Gb=Math.LN2;
  function Pb(t) {
    return t>>>=0,t===0?32:31-(qb(t)/Gb|0)|0
  }
  var Zs=256,Fs=4194304;
  function ai(t) {
    var e=t&42;
    if(e!==0)return e;
    switch(t&-t) {
      case 1:return 1;
      case 2:return 2;
      case 4:return 4;
      case 8:return 8;
      case 16:return 16;
      case 32:return 32;
      case 64:return 64;
      case 128:return 128;
      case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194048;
      case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;
      case 67108864:return 67108864;
      case 134217728:return 134217728;
      case 268435456:return 268435456;
      case 536870912:return 536870912;
      case 1073741824:return 0;
      default:return t
    }
  }
  function Js(t,e,a) {
    var s=t.pendingLanes;
    if(s===0)return 0;
    var o=0,c=t.suspendedLanes,y=t.pingedLanes;
    t=t.warmLanes;
    var v=s&134217727;
    return v!==0?(s=v&~c,s!==0?o=ai(s):(y&=v,y!==0?o=ai(y):a||(a=v&~t,a!==0&&(o=ai(a))))):(v=s&~c,v!==0?o=ai(v):y!==0?o=ai(y):a||(a=s&~t,a!==0&&(o=ai(a)))),o===0?0:e!==0&&e!==o&&(e&c)===0&&(c=o&-o,a=e&-e,c>=a||c===32&&(a&4194048)!==0)?e:o
  }
  function Da(t,e) {
    return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0
  }
  function Yb(t,e) {
    switch(t) {
      case 1:case 2:case 4:case 8:case 64:return e+250;
      case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;
      case 4194304:case 8388608:case 16777216:case 33554432:return-1;
      case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;
      default:return-1
    }
  }
  function id() {
    var t=Zs;
    return Zs<<=1,(Zs&4194048)===0&&(Zs=256),t
  }
  function ad() {
    var t=Fs;
    return Fs<<=1,(Fs&62914560)===0&&(Fs=4194304),t
  }
  function Jr(t) {
    for(var e=[],a=0; 31>a; a++)e.push(t);
    return e
  }
  function Oa(t,e) {
    t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)
  }
  function $b(t,e,a,s,o,c) {
    var y=t.pendingLanes;
    t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;
    var v=t.entanglements,A=t.expirationTimes,O=t.hiddenUpdates;
    for(a=y&~a; 0<a; ) {
      var k=31-xe(a),P=1<<k;
      v[k]=0,A[k]=-1;
      var V=O[k];
      if(V!==null)for(O[k]=null,k=0; k<V.length; k++) {
        var j=V[k];
        j!==null&&(j.lane&=-536870913)
      }
      a&=~P
    }
    s!==0&&sd(t,s,0),c!==0&&o===0&&t.tag!==0&&(t.suspendedLanes|=c&~(y&~e))
  }
  function sd(t,e,a) {
    t.pendingLanes|=e,t.suspendedLanes&=~e;
    var s=31-xe(e);
    t.entangledLanes|=e,t.entanglements[s]=t.entanglements[s]|1073741824|a&4194090
  }
  function ld(t,e) {
    var a=t.entangledLanes|=e;
    for(t=t.entanglements; a; ) {
      var s=31-xe(a),o=1<<s;
      o&e|t[s]&e&&(t[s]|=e),a&=~o
    }
  }
  function Wr(t) {
    switch(t) {
      case 2:t=1;
      break;
      case 8:t=4;
      break;
      case 32:t=16;
      break;
      case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;
      break;
      case 268435456:t=134217728;
      break;
      default:t=0
    }
    return t
  }
  function Ir(t) {
    return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2
  }
  function rd() {
    var t=Q.p;
    return t!==0?t:(t=window.event,t===void 0?32:Hp(t.type))
  }
  function Xb(t,e) {
    var a=Q.p;
    try {
      return Q.p=t,e()
    } finally {
      Q.p=a
    }
  }
  var Cn=Math.random().toString(36).slice(2),oe="__reactFiber$"+Cn,pe="__reactProps$"+Cn,_i="__reactContainer$"+Cn,to="__reactEvents$"+Cn,Qb="__reactListeners$"+Cn,Kb="__reactHandles$"+Cn,od="__reactResources$"+Cn,za="__reactMarker$"+Cn;
  function eo(t) {
    delete t[oe],delete t[pe],delete t[to],delete t[Qb],delete t[Kb]
  }
  function Ni(t) {
    var e=t[oe];
    if(e)return e;
    for(var a=t.parentNode; a; ) {
      if(e=a[_i]||a[oe]) {
        if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=Ep(t); t!==null; ) {
          if(a=t[oe])return a;
          t=Ep(t)
        }
        return e
      }
      t=a,a=t.parentNode
    }
    return null
  }
  function ji(t) {
    if(t=t[oe]||t[_i]) {
      var e=t.tag;
      if(e===5||e===6||e===13||e===26||e===27||e===3)return t
    }
    return null
  }
  function Va(t) {
    var e=t.tag;
    if(e===5||e===26||e===27||e===6)return t.stateNode;
    throw Error(r(33))
  }
  function Ui(t) {
    var e=t[od];
    return e||(e=t[od]= {
      hoistableStyles:new Map,hoistableScripts:new Map
    }),e
  }
  function It(t) {
    t[za]=!0
  }
  var ud=new Set,cd={};
  function si(t,e) {
    Li(t,e),Li(t+"Capture",e)
  }
  function Li(t,e) {
    for(cd[t]=e,t=0; t<e.length; t++)ud.add(e[t])
  }
  var Zb=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),fd={},dd={};
  function Fb(t) {
    return En.call(dd,t)?!0:En.call(fd,t)?!1:Zb.test(t)?dd[t]=!0:(fd[t]=!0,!1)
  }
  function Ws(t,e,a) {
    if(Fb(e))if(a===null)t.removeAttribute(e);
    else {
      switch(typeof a) {
        case"undefined":case"function":case"symbol":t.removeAttribute(e);
        return;
        case"boolean":var s=e.toLowerCase().slice(0,5);
        if(s!=="data-"&&s!=="aria-") {
          t.removeAttribute(e);
          return
        }
      }
      t.setAttribute(e,""+a)
    }
  }
  function Is(t,e,a) {
    if(a===null)t.removeAttribute(e);
    else {
      switch(typeof a) {
        case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);
        return
      }
      t.setAttribute(e,""+a)
    }
  }
  function rn(t,e,a,s) {
    if(s===null)t.removeAttribute(a);
    else {
      switch(typeof s) {
        case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);
        return
      }
      t.setAttributeNS(e,a,""+s)
    }
  }
  var no,hd;
  function Bi(t) {
    if(no===void 0)try {
      throw Error()
    } catch(a) {
      var e=a.stack.trim().match(/\n( *(at )?)/);
      no=e&&e[1]||"",hd=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""
    }
    return`
`+no+t+hd
  }
  var io=!1;
  function ao(t,e) {
    if(!t||io)return"";
    io=!0;
    var a=Error.prepareStackTrace;
    Error.prepareStackTrace=void 0;
    try {
      var s= {
        DetermineComponentFrameRoot:function() {
          try {
            if(e) {
              var P=function() {
                throw Error()
              };
              if(Object.defineProperty(P.prototype,"props", {
                set:function() {
                  throw Error()
                }
              }),typeof Reflect=="object"&&Reflect.construct) {
                try {
                  Reflect.construct(P,[])
                } catch(j) {
                  var V=j
                }
                Reflect.construct(t,[],P)
              } else {
                try {
                  P.call()
                } catch(j) {
                  V=j
                }
                t.call(P.prototype)
              }
            } else {
              try {
                throw Error()
              } catch(j) {
                V=j
              }
              (P=t())&&typeof P.catch=="function"&&P.catch(function(){})
            }
          } catch(j) {
            if(j&&V&&typeof j.stack=="string")return[j.stack,V.stack]
          }
          return[null,null]
        }
      };
      s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";
      var o=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");
      o&&o.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name", {
        value:"DetermineComponentFrameRoot"
      });
      var c=s.DetermineComponentFrameRoot(),y=c[0],v=c[1];
      if(y&&v) {
        var A=y.split(`
`),O=v.split(`
`);
        for(o=s=0; s<A.length&&!A[s].includes("DetermineComponentFrameRoot"); )s++;
        for(; o<O.length&&!O[o].includes("DetermineComponentFrameRoot"); )o++;
        if(s===A.length||o===O.length)for(s=A.length-1,o=O.length-1; 1<=s&&0<=o&&A[s]!==O[o]; )o--;
        for(; 1<=s&&0<=o; s--,o--)if(A[s]!==O[o]) {
          if(s!==1||o!==1)do if(s--,o--,0>o||A[s]!==O[o]) {
            var k=`
`+A[s].replace(" at new "," at ");
            return t.displayName&&k.includes("<anonymous>")&&(k=k.replace("<anonymous>",t.displayName)),k
          } while(1<=s&&0<=o);
          break
        }
      }
    } finally {
      io=!1,Error.prepareStackTrace=a
    }
    return(a=t?t.displayName||t.name:"")?Bi(a):""
  }
  function Jb(t) {
    switch(t.tag) {
      case 26:case 27:case 5:return Bi(t.type);
      case 16:return Bi("Lazy");
      case 13:return Bi("Suspense");
      case 19:return Bi("SuspenseList");
      case 0:case 15:return ao(t.type,!1);
      case 11:return ao(t.type.render,!1);
      case 1:return ao(t.type,!0);
      case 31:return Bi("Activity");
      default:return""
    }
  }
  function md(t) {
    try {
      var e="";
      do e+=Jb(t),t=t.return;
      while(t);
      return e
    } catch(a) {
      return`
Error generating stack: `+a.message+`
`+a.stack
    }
  }
  function Oe(t) {
    switch(typeof t) {
      case"bigint":case"boolean":case"number":case"string":case"undefined":return t;
      case"object":return t;
      default:return""
    }
  }
  function pd(t) {
    var e=t.type;
    return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")
  }
  function Wb(t) {
    var e=pd(t)?"checked":"value",a=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),s=""+t[e];
    if(!t.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function") {
      var o=a.get,c=a.set;
      return Object.defineProperty(t,e, {
        configurable:!0,get:function() {
          return o.call(this)
        },set:function(y) {
          s=""+y,c.call(this,y)
        }
      }),Object.defineProperty(t,e, {
        enumerable:a.enumerable
      }), {
        getValue:function() {
          return s
        },setValue:function(y) {
          s=""+y
        },stopTracking:function() {
          t._valueTracker=null,delete t[e]
        }
      }
    }
  }
  function tl(t) {
    t._valueTracker||(t._valueTracker=Wb(t))
  }
  function yd(t) {
    if(!t)return!1;
    var e=t._valueTracker;
    if(!e)return!0;
    var a=e.getValue(),s="";
    return t&&(s=pd(t)?t.checked?"true":"false":t.value),t=s,t!==a?(e.setValue(t),!0):!1
  }
  function el(t) {
    if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;
    try {
      return t.activeElement||t.body
    } catch {
      return t.body
    }
  }
  var Ib=/[\n"\\]/g;
  function ze(t) {
    return t.replace(Ib,function(e) {
      return"\\"+e.charCodeAt(0).toString(16)+" "
    })
  }
  function so(t,e,a,s,o,c,y,v) {
    t.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?t.type=y:t.removeAttribute("type"),e!=null?y==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Oe(e)):t.value!==""+Oe(e)&&(t.value=""+Oe(e)):y!=="submit"&&y!=="reset"||t.removeAttribute("value"),e!=null?lo(t,y,Oe(e)):a!=null?lo(t,y,Oe(a)):s!=null&&t.removeAttribute("value"),o==null&&c!=null&&(t.defaultChecked=!!c),o!=null&&(t.checked=o&&typeof o!="function"&&typeof o!="symbol"),v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.name=""+Oe(v):t.removeAttribute("name")
  }
  function gd(t,e,a,s,o,c,y,v) {
    if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||a!=null) {
      if(!(c!=="submit"&&c!=="reset"||e!=null))return;
      a=a!=null?""+Oe(a):"",e=e!=null?""+Oe(e):a,v||e===t.value||(t.value=e),t.defaultValue=e
    }
    s=s??o,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=v?t.checked:!!s,t.defaultChecked=!!s,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(t.name=y)
  }
  function lo(t,e,a) {
    e==="number"&&el(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)
  }
  function ki(t,e,a,s) {
    if(t=t.options,e) {
      e={};
      for(var o=0; o<a.length; o++)e["$"+a[o]]=!0;
      for(a=0; a<t.length; a++)o=e.hasOwnProperty("$"+t[a].value),t[a].selected!==o&&(t[a].selected=o),o&&s&&(t[a].defaultSelected=!0)
    } else {
      for(a=""+Oe(a),e=null,o=0; o<t.length; o++) {
        if(t[o].value===a) {
          t[o].selected=!0,s&&(t[o].defaultSelected=!0);
          return
        }
        e!==null||t[o].disabled||(e=t[o])
      }
      e!==null&&(e.selected=!0)
    }
  }
  function vd(t,e,a) {
    if(e!=null&&(e=""+Oe(e),e!==t.value&&(t.value=e),a==null)) {
      t.defaultValue!==e&&(t.defaultValue=e);
      return
    }
    t.defaultValue=a!=null?""+Oe(a):""
  }
  function bd(t,e,a,s) {
    if(e==null) {
      if(s!=null) {
        if(a!=null)throw Error(r(92));
        if(xt(s)) {
          if(1<s.length)throw Error(r(93));
          s=s[0]
        }
        a=s
      }
      a==null&&(a=""),e=a
    }
    a=Oe(e),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s)
  }
  function Hi(t,e) {
    if(e) {
      var a=t.firstChild;
      if(a&&a===t.lastChild&&a.nodeType===3) {
        a.nodeValue=e;
        return
      }
    }
    t.textContent=e
  }
  var t1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
  function Sd(t,e,a) {
    var s=e.indexOf("--")===0;
    a==null||typeof a=="boolean"||a===""?s?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":s?t.setProperty(e,a):typeof a!="number"||a===0||t1.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"
  }
  function xd(t,e,a) {
    if(e!=null&&typeof e!="object")throw Error(r(62));
    if(t=t.style,a!=null) {
      for(var s in a)!a.hasOwnProperty(s)||e!=null&&e.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="");
      for(var o in e)s=e[o],e.hasOwnProperty(o)&&a[o]!==s&&Sd(t,o,s)
    } else for(var c in e)e.hasOwnProperty(c)&&Sd(t,c,e[c])
  }
  function ro(t) {
    if(t.indexOf("-")===-1)return!1;
    switch(t) {
      case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;
      default:return!0
    }
  }
  var e1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),n1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function nl(t) {
    return n1.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t
  }
  var oo=null;
  function uo(t) {
    return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t
  }
  var qi=null,Gi=null;
  function Td(t) {
    var e=ji(t);
    if(e&&(t=e.stateNode)) {
      var a=t[pe]||null;
      t:switch(t=e.stateNode,e.type) {
        case"input":if(so(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null) {
          for(a=t; a.parentNode; )a=a.parentNode;
          for(a=a.querySelectorAll('input[name="'+ze(""+e)+'"][type="radio"]'),e=0; e<a.length; e++) {
            var s=a[e];
            if(s!==t&&s.form===t.form) {
              var o=s[pe]||null;
              if(!o)throw Error(r(90));
              so(s,o.value,o.defaultValue,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name)
            }
          }
          for(e=0; e<a.length; e++)s=a[e],s.form===t.form&&yd(s)
        }
        break t;
        case"textarea":vd(t,a.value,a.defaultValue);
        break t;
        case"select":e=a.value,e!=null&&ki(t,!!a.multiple,e,!1)
      }
    }
  }
  var co=!1;
  function Ad(t,e,a) {
    if(co)return t(e,a);
    co=!0;
    try {
      var s=t(e);
      return s
    } finally {
      if(co=!1,(qi!==null||Gi!==null)&&(ql(),qi&&(e=qi,t=Gi,Gi=qi=null,Td(e),t)))for(e=0; e<t.length; e++)Td(t[e])
    }
  }
  function _a(t,e) {
    var a=t.stateNode;
    if(a===null)return null;
    var s=a[pe]||null;
    if(s===null)return null;
    a=s[e];
    t:switch(e) {
      case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;
      break t;
      default:t=!1
    }
    if(t)return null;
    if(a&&typeof a!="function")throw Error(r(231,e,typeof a));
    return a
  }
  var on=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),fo=!1;
  if(on)try {
    var Na={};
    Object.defineProperty(Na,"passive", {
      get:function() {
        fo=!0
      }
    }),window.addEventListener("test",Na,Na),window.removeEventListener("test",Na,Na)
  } catch {
    fo=!1
  }
  var Dn=null,ho=null,il=null;
  function wd() {
    if(il)return il;
    var t,e=ho,a=e.length,s,o="value"in Dn?Dn.value:Dn.textContent,c=o.length;
    for(t=0; t<a&&e[t]===o[t]; t++);
    var y=a-t;
    for(s=1; s<=y&&e[a-s]===o[c-s]; s++);
    return il=o.slice(t,1<s?1-s:void 0)
  }
  function al(t) {
    var e=t.keyCode;
    return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0
  }
  function sl() {
    return!0
  }
  function Ed() {
    return!1
  }
  function ye(t) {
    function e(a,s,o,c,y) {
      this._reactName=a,this._targetInst=o,this.type=s,this.nativeEvent=c,this.target=y,this.currentTarget=null;
      for(var v in t)t.hasOwnProperty(v)&&(a=t[v],this[v]=a?a(c):c[v]);
      return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?sl:Ed,this.isPropagationStopped=Ed,this
    }
    return g(e.prototype, {
      preventDefault:function() {
        this.defaultPrevented=!0;
        var a=this.nativeEvent;
        a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=sl)
      },stopPropagation:function() {
        var a=this.nativeEvent;
        a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=sl)
      },persist:function(){},isPersistent:sl
    }),e
  }
  var li= {
    eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t) {
      return t.timeStamp||Date.now()
    },defaultPrevented:0,isTrusted:0
  },ll=ye(li),ja=g({},li, {
    view:0,detail:0
  }),i1=ye(ja),mo,po,Ua,rl=g({},ja, {
    screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:go,button:0,buttons:0,relatedTarget:function(t) {
      return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget
    },movementX:function(t) {
      return"movementX"in t?t.movementX:(t!==Ua&&(Ua&&t.type==="mousemove"?(mo=t.screenX-Ua.screenX,po=t.screenY-Ua.screenY):po=mo=0,Ua=t),mo)
    },movementY:function(t) {
      return"movementY"in t?t.movementY:po
    }
  }),Md=ye(rl),a1=g({},rl, {
    dataTransfer:0
  }),s1=ye(a1),l1=g({},ja, {
    relatedTarget:0
  }),yo=ye(l1),r1=g({},li, {
    animationName:0,elapsedTime:0,pseudoElement:0
  }),o1=ye(r1),u1=g({},li, {
    clipboardData:function(t) {
      return"clipboardData"in t?t.clipboardData:window.clipboardData
    }
  }),c1=ye(u1),f1=g({},li, {
    data:0
  }),Rd=ye(f1),d1= {
    Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"
  },h1= {
    8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"
  },m1= {
    Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"
  };
  function p1(t) {
    var e=this.nativeEvent;
    return e.getModifierState?e.getModifierState(t):(t=m1[t])?!!e[t]:!1
  }
  function go() {
    return p1
  }
  var y1=g({},ja, {
    key:function(t) {
      if(t.key) {
        var e=d1[t.key]||t.key;
        if(e!=="Unidentified")return e
      }
      return t.type==="keypress"?(t=al(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?h1[t.keyCode]||"Unidentified":""
    },code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:go,charCode:function(t) {
      return t.type==="keypress"?al(t):0
    },keyCode:function(t) {
      return t.type==="keydown"||t.type==="keyup"?t.keyCode:0
    },which:function(t) {
      return t.type==="keypress"?al(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0
    }
  }),g1=ye(y1),v1=g({},rl, {
    pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0
  }),Cd=ye(v1),b1=g({},ja, {
    touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:go
  }),S1=ye(b1),x1=g({},li, {
    propertyName:0,elapsedTime:0,pseudoElement:0
  }),T1=ye(x1),A1=g({},rl, {
    deltaX:function(t) {
      return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0
    },deltaY:function(t) {
      return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0
    },deltaZ:0,deltaMode:0
  }),w1=ye(A1),E1=g({},li, {
    newState:0,oldState:0
  }),M1=ye(E1),R1=[9,13,27,32],vo=on&&"CompositionEvent"in window,La=null;
  on&&"documentMode"in document&&(La=document.documentMode);
  var C1=on&&"TextEvent"in window&&!La,Dd=on&&(!vo||La&&8<La&&11>=La),Od=" ",zd=!1;
  function Vd(t,e) {
    switch(t) {
      case"keyup":return R1.indexOf(e.keyCode)!==-1;
      case"keydown":return e.keyCode!==229;
      case"keypress":case"mousedown":case"focusout":return!0;
      default:return!1
    }
  }
  function _d(t) {
    return t=t.detail,typeof t=="object"&&"data"in t?t.data:null
  }
  var Pi=!1;
  function D1(t,e) {
    switch(t) {
      case"compositionend":return _d(e);
      case"keypress":return e.which!==32?null:(zd=!0,Od);
      case"textInput":return t=e.data,t===Od&&zd?null:t;
      default:return null
    }
  }
  function O1(t,e) {
    if(Pi)return t==="compositionend"||!vo&&Vd(t,e)?(t=wd(),il=ho=Dn=null,Pi=!1,t):null;
    switch(t) {
      case"paste":return null;
      case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey) {
        if(e.char&&1<e.char.length)return e.char;
        if(e.which)return String.fromCharCode(e.which)
      }
      return null;
      case"compositionend":return Dd&&e.locale!=="ko"?null:e.data;
      default:return null
    }
  }
  var z1= {
    color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0
  };
  function Nd(t) {
    var e=t&&t.nodeName&&t.nodeName.toLowerCase();
    return e==="input"?!!z1[t.type]:e==="textarea"
  }
  function jd(t,e,a,s) {
    qi?Gi?Gi.push(s):Gi=[s]:qi=s,e=Ql(e,"onChange"),0<e.length&&(a=new ll("onChange","change",null,a,s),t.push( {
      event:a,listeners:e
    }))
  }
  var Ba=null,ka=null;
  function V1(t) {
    pp(t,0)
  }
  function ol(t) {
    var e=Va(t);
    if(yd(e))return t
  }
  function Ud(t,e) {
    if(t==="change")return e
  }
  var Ld=!1;
  if(on) {
    var bo;
    if(on) {
      var So="oninput"in document;
      if(!So) {
        var Bd=document.createElement("div");
        Bd.setAttribute("oninput","return;"),So=typeof Bd.oninput=="function"
      }
      bo=So
    } else bo=!1;
    Ld=bo&&(!document.documentMode||9<document.documentMode)
  }
  function kd() {
    Ba&&(Ba.detachEvent("onpropertychange",Hd),ka=Ba=null)
  }
  function Hd(t) {
    if(t.propertyName==="value"&&ol(ka)) {
      var e=[];
      jd(e,ka,t,uo(t)),Ad(V1,e)
    }
  }
  function _1(t,e,a) {
    t==="focusin"?(kd(),Ba=e,ka=a,Ba.attachEvent("onpropertychange",Hd)):t==="focusout"&&kd()
  }
  function N1(t) {
    if(t==="selectionchange"||t==="keyup"||t==="keydown")return ol(ka)
  }
  function j1(t,e) {
    if(t==="click")return ol(e)
  }
  function U1(t,e) {
    if(t==="input"||t==="change")return ol(e)
  }
  function L1(t,e) {
    return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e
  }
  var Te=typeof Object.is=="function"?Object.is:L1;
  function Ha(t,e) {
    if(Te(t,e))return!0;
    if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;
    var a=Object.keys(t),s=Object.keys(e);
    if(a.length!==s.length)return!1;
    for(s=0; s<a.length; s++) {
      var o=a[s];
      if(!En.call(e,o)||!Te(t[o],e[o]))return!1
    }
    return!0
  }
  function qd(t) {
    for(; t&&t.firstChild; )t=t.firstChild;
    return t
  }
  function Gd(t,e) {
    var a=qd(t);
    t=0;
    for(var s; a; ) {
      if(a.nodeType===3) {
        if(s=t+a.textContent.length,t<=e&&s>=e)return {
          node:a,offset:e-t
        };
        t=s
      }
      t: {
        for(; a; ) {
          if(a.nextSibling) {
            a=a.nextSibling;
            break t
          }
          a=a.parentNode
        }
        a=void 0
      }
      a=qd(a)
    }
  }
  function Pd(t,e) {
    return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Pd(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1
  }
  function Yd(t) {
    t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;
    for(var e=el(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var a=typeof e.contentWindow.location.href=="string"
      } catch {
        a=!1
      }
      if(a)t=e.contentWindow;
      else break;
      e=el(t.document)
    }
    return e
  }
  function xo(t) {
    var e=t&&t.nodeName&&t.nodeName.toLowerCase();
    return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")
  }
  var B1=on&&"documentMode"in document&&11>=document.documentMode,Yi=null,To=null,qa=null,Ao=!1;
  function $d(t,e,a) {
    var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;
    Ao||Yi==null||Yi!==el(s)||(s=Yi,"selectionStart"in s&&xo(s)?s= {
      start:s.selectionStart,end:s.selectionEnd
    }
    :(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s= {
      anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset
    }),qa&&Ha(qa,s)||(qa=s,s=Ql(To,"onSelect"),0<s.length&&(e=new ll("onSelect","select",null,e,a),t.push( {
      event:e,listeners:s
    }),e.target=Yi)))
  }
  function ri(t,e) {
    var a={};
    return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a
  }
  var $i= {
    animationend:ri("Animation","AnimationEnd"),animationiteration:ri("Animation","AnimationIteration"),animationstart:ri("Animation","AnimationStart"),transitionrun:ri("Transition","TransitionRun"),transitionstart:ri("Transition","TransitionStart"),transitioncancel:ri("Transition","TransitionCancel"),transitionend:ri("Transition","TransitionEnd")
  },wo={},Xd={};
  on&&(Xd=document.createElement("div").style,"AnimationEvent"in window||(delete $i.animationend.animation,delete $i.animationiteration.animation,delete $i.animationstart.animation),"TransitionEvent"in window||delete $i.transitionend.transition);
  function oi(t) {
    if(wo[t])return wo[t];
    if(!$i[t])return t;
    var e=$i[t],a;
    for(a in e)if(e.hasOwnProperty(a)&&a in Xd)return wo[t]=e[a];
    return t
  }
  var Qd=oi("animationend"),Kd=oi("animationiteration"),Zd=oi("animationstart"),k1=oi("transitionrun"),H1=oi("transitionstart"),q1=oi("transitioncancel"),Fd=oi("transitionend"),Jd=new Map,Eo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  Eo.push("scrollEnd");
  function qe(t,e) {
    Jd.set(t,e),si(e,[t])
  }
  var Wd=new WeakMap;
  function Ve(t,e) {
    if(typeof t=="object"&&t!==null) {
      var a=Wd.get(t);
      return a!==void 0?a:(e= {
        value:t,source:e,stack:md(e)
      },Wd.set(t,e),e)
    }
    return {
      value:t,source:e,stack:md(e)
    }
  }
  var _e=[],Xi=0,Mo=0;
  function ul() {
    for(var t=Xi,e=Mo=Xi=0; e<t; ) {
      var a=_e[e];
      _e[e++]=null;
      var s=_e[e];
      _e[e++]=null;
      var o=_e[e];
      _e[e++]=null;
      var c=_e[e];
      if(_e[e++]=null,s!==null&&o!==null) {
        var y=s.pending;
        y===null?o.next=o:(o.next=y.next,y.next=o),s.pending=o
      }
      c!==0&&Id(a,o,c)
    }
  }
  function cl(t,e,a,s) {
    _e[Xi++]=t,_e[Xi++]=e,_e[Xi++]=a,_e[Xi++]=s,Mo|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)
  }
  function Ro(t,e,a,s) {
    return cl(t,e,a,s),fl(t)
  }
  function Qi(t,e) {
    return cl(t,null,null,e),fl(t)
  }
  function Id(t,e,a) {
    t.lanes|=a;
    var s=t.alternate;
    s!==null&&(s.lanes|=a);
    for(var o=!1,c=t.return; c!==null; )c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(o=!0)),t=c,c=c.return;
    return t.tag===3?(c=t.stateNode,o&&e!==null&&(o=31-xe(a),t=c.hiddenUpdates,s=t[o],s===null?t[o]=[e]:s.push(e),e.lane=a|536870912),c):null
  }
  function fl(t) {
    if(50<ds)throw ds=0,_u=null,Error(r(185));
    for(var e=t.return; e!==null; )t=e,e=t.return;
    return t.tag===3?t.stateNode:null
  }
  var Ki={};
  function G1(t,e,a,s) {
    this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null
  }
  function Ae(t,e,a,s) {
    return new G1(t,e,a,s)
  }
  function Co(t) {
    return t=t.prototype,!(!t||!t.isReactComponent)
  }
  function un(t,e) {
    var a=t.alternate;
    return a===null?(a=Ae(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null: {
      lanes:e.lanes,firstContext:e.firstContext
    },a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a
  }
  function th(t,e) {
    t.flags&=65011714;
    var a=t.alternate;
    return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null: {
      lanes:e.lanes,firstContext:e.firstContext
    }),t
  }
  function dl(t,e,a,s,o,c) {
    var y=0;
    if(s=t,typeof t=="function")Co(t)&&(y=1);
    else if(typeof t=="string")y=YS(t,a,st.current)?26:t==="html"||t==="head"||t==="body"?27:5;
    else t:switch(t) {
      case K:return t=Ae(31,a,e,o),t.elementType=K,t.lanes=c,t;
      case w:return ui(a.children,o,c,e);
      case M:y=8,o|=24;
      break;
      case C:return t=Ae(12,a,e,o|2),t.elementType=C,t.lanes=c,t;
      case Y:return t=Ae(13,a,e,o),t.elementType=Y,t.lanes=c,t;
      case X:return t=Ae(19,a,e,o),t.elementType=X,t.lanes=c,t;
      default:if(typeof t=="object"&&t!==null)switch(t.$$typeof) {
        case _:case H:y=10;
        break t;
        case B:y=9;
        break t;
        case $:y=11;
        break t;
        case I:y=14;
        break t;
        case z:y=16,s=null;
        break t
      }
      y=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null
    }
    return e=Ae(y,a,e,o),e.elementType=t,e.type=s,e.lanes=c,e
  }
  function ui(t,e,a,s) {
    return t=Ae(7,t,s,e),t.lanes=a,t
  }
  function Do(t,e,a) {
    return t=Ae(6,t,null,e),t.lanes=a,t
  }
  function Oo(t,e,a) {
    return e=Ae(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode= {
      containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation
    },e
  }
  var Zi=[],Fi=0,hl=null,ml=0,Ne=[],je=0,ci=null,cn=1,fn="";
  function fi(t,e) {
    Zi[Fi++]=ml,Zi[Fi++]=hl,hl=t,ml=e
  }
  function eh(t,e,a) {
    Ne[je++]=cn,Ne[je++]=fn,Ne[je++]=ci,ci=t;
    var s=cn;
    t=fn;
    var o=32-xe(s)-1;
    s&=~(1<<o),a+=1;
    var c=32-xe(e)+o;
    if(30<c) {
      var y=o-o%5;
      c=(s&(1<<y)-1).toString(32),s>>=y,o-=y,cn=1<<32-xe(e)+o|a<<o|s,fn=c+t
    } else cn=1<<c|a<<o|s,fn=t
  }
  function zo(t) {
    t.return!==null&&(fi(t,1),eh(t,1,0))
  }
  function Vo(t) {
    for(; t===hl; )hl=Zi[--Fi],Zi[Fi]=null,ml=Zi[--Fi],Zi[Fi]=null;
    for(; t===ci; )ci=Ne[--je],Ne[je]=null,fn=Ne[--je],Ne[je]=null,cn=Ne[--je],Ne[je]=null
  }
  var fe=null,Ht=null,wt=!1,di=null,Ze=!1,_o=Error(r(519));
  function hi(t) {
    var e=Error(r(418,""));
    throw Ya(Ve(e,t)),_o
  }
  function nh(t) {
    var e=t.stateNode,a=t.type,s=t.memoizedProps;
    switch(e[oe]=t,e[pe]=s,a) {
      case"dialog":St("cancel",e),St("close",e);
      break;
      case"iframe":case"object":case"embed":St("load",e);
      break;
      case"video":case"audio":for(a=0; a<ms.length; a++)St(ms[a],e);
      break;
      case"source":St("error",e);
      break;
      case"img":case"image":case"link":St("error",e),St("load",e);
      break;
      case"details":St("toggle",e);
      break;
      case"input":St("invalid",e),gd(e,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0),tl(e);
      break;
      case"select":St("invalid",e);
      break;
      case"textarea":St("invalid",e),bd(e,s.value,s.defaultValue,s.children),tl(e)
    }
    a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||s.suppressHydrationWarning===!0||bp(e.textContent,a)?(s.popover!=null&&(St("beforetoggle",e),St("toggle",e)),s.onScroll!=null&&St("scroll",e),s.onScrollEnd!=null&&St("scrollend",e),s.onClick!=null&&(e.onclick=Kl),e=!0):e=!1,e||hi(t)
  }
  function ih(t) {
    for(fe=t.return; fe; )switch(fe.tag) {
      case 5:case 13:Ze=!1;
      return;
      case 27:case 3:Ze=!0;
      return;
      default:fe=fe.return
    }
  }
  function Ga(t) {
    if(t!==fe)return!1;
    if(!wt)return ih(t),wt=!0,!1;
    var e=t.tag,a;
    if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Zu(t.type,t.memoizedProps)),a=!a),a&&Ht&&hi(t),ih(t),e===13) {
      if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));
      t: {
        for(t=t.nextSibling,e=0; t; ) {
          if(t.nodeType===8)if(a=t.data,a==="/$") {
            if(e===0) {
              Ht=Pe(t.nextSibling);
              break t
            }
            e--
          } else a!=="$"&&a!=="$!"&&a!=="$?"||e++;
          t=t.nextSibling
        }
        Ht=null
      }
    } else e===27?(e=Ht,$n(t.type)?(t=Iu,Iu=null,Ht=t):Ht=e):Ht=fe?Pe(t.stateNode.nextSibling):null;
    return!0
  }
  function Pa() {
    Ht=fe=null,wt=!1
  }
  function ah() {
    var t=di;
    return t!==null&&(be===null?be=t:be.push.apply(be,t),di=null),t
  }
  function Ya(t) {
    di===null?di=[t]:di.push(t)
  }
  var No=G(null),mi=null,dn=null;
  function On(t,e,a) {
    Z(No,e._currentValue),e._currentValue=a
  }
  function hn(t) {
    t._currentValue=No.current,F(No)
  }
  function jo(t,e,a) {
    for(; t!==null; ) {
      var s=t.alternate;
      if((t.childLanes&e)!==e?(t.childLanes|=e,s!==null&&(s.childLanes|=e)):s!==null&&(s.childLanes&e)!==e&&(s.childLanes|=e),t===a)break;
      t=t.return
    }
  }
  function Uo(t,e,a,s) {
    var o=t.child;
    for(o!==null&&(o.return=t); o!==null; ) {
      var c=o.dependencies;
      if(c!==null) {
        var y=o.child;
        c=c.firstContext;
        t:for(; c!==null; ) {
          var v=c;
          c=o;
          for(var A=0; A<e.length; A++)if(v.context===e[A]) {
            c.lanes|=a,v=c.alternate,v!==null&&(v.lanes|=a),jo(c.return,a,t),s||(y=null);
            break t
          }
          c=v.next
        }
      } else if(o.tag===18) {
        if(y=o.return,y===null)throw Error(r(341));
        y.lanes|=a,c=y.alternate,c!==null&&(c.lanes|=a),jo(y,a,t),y=null
      } else y=o.child;
      if(y!==null)y.return=o;
      else for(y=o; y!==null; ) {
        if(y===t) {
          y=null;
          break
        }
        if(o=y.sibling,o!==null) {
          o.return=y.return,y=o;
          break
        }
        y=y.return
      }
      o=y
    }
  }
  function $a(t,e,a,s) {
    t=null;
    for(var o=e,c=!1; o!==null; ) {
      if(!c) {
        if((o.flags&524288)!==0)c=!0;
        else if((o.flags&262144)!==0)break
      }
      if(o.tag===10) {
        var y=o.alternate;
        if(y===null)throw Error(r(387));
        if(y=y.memoizedProps,y!==null) {
          var v=o.type;
          Te(o.pendingProps.value,y.value)||(t!==null?t.push(v):t=[v])
        }
      } else if(o===Wt.current) {
        if(y=o.alternate,y===null)throw Error(r(387));
        y.memoizedState.memoizedState!==o.memoizedState.memoizedState&&(t!==null?t.push(Ss):t=[Ss])
      }
      o=o.return
    }
    t!==null&&Uo(e,t,a,s),e.flags|=262144
  }
  function pl(t) {
    for(t=t.firstContext; t!==null; ) {
      if(!Te(t.context._currentValue,t.memoizedValue))return!0;
      t=t.next
    }
    return!1
  }
  function pi(t) {
    mi=t,dn=null,t=t.dependencies,t!==null&&(t.firstContext=null)
  }
  function ue(t) {
    return sh(mi,t)
  }
  function yl(t,e) {
    return mi===null&&pi(t),sh(t,e)
  }
  function sh(t,e) {
    var a=e._currentValue;
    if(e= {
      context:e,memoizedValue:a,next:null
    },dn===null) {
      if(t===null)throw Error(r(308));
      dn=e,t.dependencies= {
        lanes:0,firstContext:e
      },t.flags|=524288
    } else dn=dn.next=e;
    return a
  }
  var P1=typeof AbortController<"u"?AbortController:function() {
    var t=[],e=this.signal= {
      aborted:!1,addEventListener:function(a,s) {
        t.push(s)
      }
    };
    this.abort=function() {
      e.aborted=!0,t.forEach(function(a) {
        return a()
      })
    }
  },Y1=n.unstable_scheduleCallback,$1=n.unstable_NormalPriority,Kt= {
    $$typeof:H,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0
  };
  function Lo() {
    return {
      controller:new P1,data:new Map,refCount:0
    }
  }
  function Xa(t) {
    t.refCount--,t.refCount===0&&Y1($1,function() {
      t.controller.abort()
    })
  }
  var Qa=null,Bo=0,Ji=0,Wi=null;
  function X1(t,e) {
    if(Qa===null) {
      var a=Qa=[];
      Bo=0,Ji=Hu(),Wi= {
        status:"pending",value:void 0,then:function(s) {
          a.push(s)
        }
      }
    }
    return Bo++,e.then(lh,lh),e
  }
  function lh() {
    if(--Bo===0&&Qa!==null) {
      Wi!==null&&(Wi.status="fulfilled");
      var t=Qa;
      Qa=null,Ji=0,Wi=null;
      for(var e=0; e<t.length; e++)(0,t[e])()
    }
  }
  function Q1(t,e) {
    var a=[],s= {
      status:"pending",value:null,reason:null,then:function(o) {
        a.push(o)
      }
    };
    return t.then(function() {
      s.status="fulfilled",s.value=e;
      for(var o=0; o<a.length; o++)(0,a[o])(e)
    },function(o) {
      for(s.status="rejected",s.reason=o,o=0; o<a.length; o++)(0,a[o])(void 0)
    }),s
  }
  var rh=N.S;
  N.S=function(t,e) {
    typeof e=="object"&&e!==null&&typeof e.then=="function"&&X1(t,e),rh!==null&&rh(t,e)
  };
  var yi=G(null);
  function ko() {
    var t=yi.current;
    return t!==null?t:Ut.pooledCache
  }
  function gl(t,e) {
    e===null?Z(yi,yi.current):Z(yi,e.pool)
  }
  function oh() {
    var t=ko();
    return t===null?null: {
      parent:Kt._currentValue,pool:t
    }
  }
  var Ka=Error(r(460)),uh=Error(r(474)),vl=Error(r(542)),Ho= {
    then:function(){}
  };
  function ch(t) {
    return t=t.status,t==="fulfilled"||t==="rejected"
  }
  function bl(){}function fh(t,e,a) {
    switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(bl,bl),e=a),e.status) {
      case"fulfilled":return e.value;
      case"rejected":throw t=e.reason,hh(t),t;
      default:if(typeof e.status=="string")e.then(bl,bl);
      else {
        if(t=Ut,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));
        t=e,t.status="pending",t.then(function(s) {
          if(e.status==="pending") {
            var o=e;
            o.status="fulfilled",o.value=s
          }
        },function(s) {
          if(e.status==="pending") {
            var o=e;
            o.status="rejected",o.reason=s
          }
        })
      }
      switch(e.status) {
        case"fulfilled":return e.value;
        case"rejected":throw t=e.reason,hh(t),t
      }
      throw Za=e,Ka
    }
  }
  var Za=null;
  function dh() {
    if(Za===null)throw Error(r(459));
    var t=Za;
    return Za=null,t
  }
  function hh(t) {
    if(t===Ka||t===vl)throw Error(r(483))
  }
  var zn=!1;
  function qo(t) {
    t.updateQueue= {
      baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared: {
        pending:null,lanes:0,hiddenCallbacks:null
      },callbacks:null
    }
  }
  function Go(t,e) {
    t=t.updateQueue,e.updateQueue===t&&(e.updateQueue= {
      baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null
    })
  }
  function Vn(t) {
    return {
      lane:t,tag:0,payload:null,callback:null,next:null
    }
  }
  function _n(t,e,a) {
    var s=t.updateQueue;
    if(s===null)return null;
    if(s=s.shared,(Et&2)!==0) {
      var o=s.pending;
      return o===null?e.next=e:(e.next=o.next,o.next=e),s.pending=e,e=fl(t),Id(t,null,a),e
    }
    return cl(t,s,e,a),fl(t)
  }
  function Fa(t,e,a) {
    if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)) {
      var s=e.lanes;
      s&=t.pendingLanes,a|=s,e.lanes=a,ld(t,a)
    }
  }
  function Po(t,e) {
    var a=t.updateQueue,s=t.alternate;
    if(s!==null&&(s=s.updateQueue,a===s)) {
      var o=null,c=null;
      if(a=a.firstBaseUpdate,a!==null) {
        do {
          var y= {
            lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null
          };
          c===null?o=c=y:c=c.next=y,a=a.next
        } while(a!==null);
        c===null?o=c=e:c=c.next=e
      } else o=c=e;
      a= {
        baseState:s.baseState,firstBaseUpdate:o,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks
      },t.updateQueue=a;
      return
    }
    t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e
  }
  var Yo=!1;
  function Ja() {
    if(Yo) {
      var t=Wi;
      if(t!==null)throw t
    }
  }
  function Wa(t,e,a,s) {
    Yo=!1;
    var o=t.updateQueue;
    zn=!1;
    var c=o.firstBaseUpdate,y=o.lastBaseUpdate,v=o.shared.pending;
    if(v!==null) {
      o.shared.pending=null;
      var A=v,O=A.next;
      A.next=null,y===null?c=O:y.next=O,y=A;
      var k=t.alternate;
      k!==null&&(k=k.updateQueue,v=k.lastBaseUpdate,v!==y&&(v===null?k.firstBaseUpdate=O:v.next=O,k.lastBaseUpdate=A))
    }
    if(c!==null) {
      var P=o.baseState;
      y=0,k=O=A=null,v=c;
      do {
        var V=v.lane&-536870913,j=V!==v.lane;
        if(j?(Tt&V)===V:(s&V)===V) {
          V!==0&&V===Ji&&(Yo=!0),k!==null&&(k=k.next= {
            lane:0,tag:v.tag,payload:v.payload,callback:null,next:null
          });
          t: {
            var dt=t,ut=v;
            V=e;
            var Dt=a;
            switch(ut.tag) {
              case 1:if(dt=ut.payload,typeof dt=="function") {
                P=dt.call(Dt,P,V);
                break t
              }
              P=dt;
              break t;
              case 3:dt.flags=dt.flags&-65537|128;
              case 0:if(dt=ut.payload,V=typeof dt=="function"?dt.call(Dt,P,V):dt,V==null)break t;
              P=g({},P,V);
              break t;
              case 2:zn=!0
            }
          }
          V=v.callback,V!==null&&(t.flags|=64,j&&(t.flags|=8192),j=o.callbacks,j===null?o.callbacks=[V]:j.push(V))
        } else j= {
          lane:V,tag:v.tag,payload:v.payload,callback:v.callback,next:null
        },k===null?(O=k=j,A=P):k=k.next=j,y|=V;
        if(v=v.next,v===null) {
          if(v=o.shared.pending,v===null)break;
          j=v,v=j.next,j.next=null,o.lastBaseUpdate=j,o.shared.pending=null
        }
      } while(!0);
      k===null&&(A=P),o.baseState=A,o.firstBaseUpdate=O,o.lastBaseUpdate=k,c===null&&(o.shared.lanes=0),qn|=y,t.lanes=y,t.memoizedState=P
    }
  }
  function mh(t,e) {
    if(typeof t!="function")throw Error(r(191,t));
    t.call(e)
  }
  function ph(t,e) {
    var a=t.callbacks;
    if(a!==null)for(t.callbacks=null,t=0; t<a.length; t++)mh(a[t],e)
  }
  var Ii=G(null),Sl=G(0);
  function yh(t,e) {
    t=Sn,Z(Sl,t),Z(Ii,e),Sn=t|e.baseLanes
  }
  function $o() {
    Z(Sl,Sn),Z(Ii,Ii.current)
  }
  function Xo() {
    Sn=Sl.current,F(Ii),F(Sl)
  }
  var Nn=0,yt=null,Rt=null,$t=null,xl=!1,ta=!1,gi=!1,Tl=0,Ia=0,ea=null,K1=0;
  function Pt() {
    throw Error(r(321))
  }
  function Qo(t,e) {
    if(e===null)return!1;
    for(var a=0; a<e.length&&a<t.length; a++)if(!Te(t[a],e[a]))return!1;
    return!0
  }
  function Ko(t,e,a,s,o,c) {
    return Nn=c,yt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,N.H=t===null||t.memoizedState===null?Ih:tm,gi=!1,c=a(s,o),gi=!1,ta&&(c=vh(e,a,s,o)),gh(t),c
  }
  function gh(t) {
    N.H=Cl;
    var e=Rt!==null&&Rt.next!==null;
    if(Nn=0,$t=Rt=yt=null,xl=!1,Ia=0,ea=null,e)throw Error(r(300));
    t===null||te||(t=t.dependencies,t!==null&&pl(t)&&(te=!0))
  }
  function vh(t,e,a,s) {
    yt=t;
    var o=0;
    do {
      if(ta&&(ea=null),Ia=0,ta=!1,25<=o)throw Error(r(301));
      if(o+=1,$t=Rt=null,t.updateQueue!=null) {
        var c=t.updateQueue;
        c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)
      }
      N.H=eS,c=e(a,s)
    } while(ta);
    return c
  }
  function Z1() {
    var t=N.H,e=t.useState()[0];
    return e=typeof e.then=="function"?ts(e):e,t=t.useState()[0],(Rt!==null?Rt.memoizedState:null)!==t&&(yt.flags|=1024),e
  }
  function Zo() {
    var t=Tl!==0;
    return Tl=0,t
  }
  function Fo(t,e,a) {
    e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a
  }
  function Jo(t) {
    if(xl) {
      for(t=t.memoizedState; t!==null; ) {
        var e=t.queue;
        e!==null&&(e.pending=null),t=t.next
      }
      xl=!1
    }
    Nn=0,$t=Rt=yt=null,ta=!1,Ia=Tl=0,ea=null
  }
  function ge() {
    var t= {
      memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null
    };
    return $t===null?yt.memoizedState=$t=t:$t=$t.next=t,$t
  }
  function Xt() {
    if(Rt===null) {
      var t=yt.alternate;
      t=t!==null?t.memoizedState:null
    } else t=Rt.next;
    var e=$t===null?yt.memoizedState:$t.next;
    if(e!==null)$t=e,Rt=t;
    else {
      if(t===null)throw yt.alternate===null?Error(r(467)):Error(r(310));
      Rt=t,t= {
        memoizedState:Rt.memoizedState,baseState:Rt.baseState,baseQueue:Rt.baseQueue,queue:Rt.queue,next:null
      },$t===null?yt.memoizedState=$t=t:$t=$t.next=t
    }
    return $t
  }
  function Wo() {
    return {
      lastEffect:null,events:null,stores:null,memoCache:null
    }
  }
  function ts(t) {
    var e=Ia;
    return Ia+=1,ea===null&&(ea=[]),t=fh(ea,t,e),e=yt,($t===null?e.memoizedState:$t.next)===null&&(e=e.alternate,N.H=e===null||e.memoizedState===null?Ih:tm),t
  }
  function Al(t) {
    if(t!==null&&typeof t=="object") {
      if(typeof t.then=="function")return ts(t);
      if(t.$$typeof===H)return ue(t)
    }
    throw Error(r(438,String(t)))
  }
  function Io(t) {
    var e=null,a=yt.updateQueue;
    if(a!==null&&(e=a.memoCache),e==null) {
      var s=yt.alternate;
      s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(e= {
        data:s.data.map(function(o) {
          return o.slice()
        }),index:0
      })))
    }
    if(e==null&&(e= {
      data:[],index:0
    }),a===null&&(a=Wo(),yt.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),s=0; s<t; s++)a[s]=W;
    return e.index++,a
  }
  function mn(t,e) {
    return typeof e=="function"?e(t):e
  }
  function wl(t) {
    var e=Xt();
    return tu(e,Rt,t)
  }
  function tu(t,e,a) {
    var s=t.queue;
    if(s===null)throw Error(r(311));
    s.lastRenderedReducer=a;
    var o=t.baseQueue,c=s.pending;
    if(c!==null) {
      if(o!==null) {
        var y=o.next;
        o.next=c.next,c.next=y
      }
      e.baseQueue=o=c,s.pending=null
    }
    if(c=t.baseState,o===null)t.memoizedState=c;
    else {
      e=o.next;
      var v=y=null,A=null,O=e,k=!1;
      do {
        var P=O.lane&-536870913;
        if(P!==O.lane?(Tt&P)===P:(Nn&P)===P) {
          var V=O.revertLane;
          if(V===0)A!==null&&(A=A.next= {
            lane:0,revertLane:0,action:O.action,hasEagerState:O.hasEagerState,eagerState:O.eagerState,next:null
          }),P===Ji&&(k=!0);
          else if((Nn&V)===V) {
            O=O.next,V===Ji&&(k=!0);
            continue
          } else P= {
            lane:0,revertLane:O.revertLane,action:O.action,hasEagerState:O.hasEagerState,eagerState:O.eagerState,next:null
          },A===null?(v=A=P,y=c):A=A.next=P,yt.lanes|=V,qn|=V;
          P=O.action,gi&&a(c,P),c=O.hasEagerState?O.eagerState:a(c,P)
        } else V= {
          lane:P,revertLane:O.revertLane,action:O.action,hasEagerState:O.hasEagerState,eagerState:O.eagerState,next:null
        },A===null?(v=A=V,y=c):A=A.next=V,yt.lanes|=P,qn|=P;
        O=O.next
      } while(O!==null&&O!==e);
      if(A===null?y=c:A.next=v,!Te(c,t.memoizedState)&&(te=!0,k&&(a=Wi,a!==null)))throw a;
      t.memoizedState=c,t.baseState=y,t.baseQueue=A,s.lastRenderedState=c
    }
    return o===null&&(s.lanes=0),[t.memoizedState,s.dispatch]
  }
  function eu(t) {
    var e=Xt(),a=e.queue;
    if(a===null)throw Error(r(311));
    a.lastRenderedReducer=t;
    var s=a.dispatch,o=a.pending,c=e.memoizedState;
    if(o!==null) {
      a.pending=null;
      var y=o=o.next;
      do c=t(c,y.action),y=y.next;
      while(y!==o);
      Te(c,e.memoizedState)||(te=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),a.lastRenderedState=c
    }
    return[c,s]
  }
  function bh(t,e,a) {
    var s=yt,o=Xt(),c=wt;
    if(c) {
      if(a===void 0)throw Error(r(407));
      a=a()
    } else a=e();
    var y=!Te((Rt||o).memoizedState,a);
    y&&(o.memoizedState=a,te=!0),o=o.queue;
    var v=Th.bind(null,s,o,t);
    if(es(2048,8,v,[t]),o.getSnapshot!==e||y||$t!==null&&$t.memoizedState.tag&1) {
      if(s.flags|=2048,na(9,El(),xh.bind(null,s,o,a,e),null),Ut===null)throw Error(r(349));
      c||(Nn&124)!==0||Sh(s,e,a)
    }
    return a
  }
  function Sh(t,e,a) {
    t.flags|=16384,t= {
      getSnapshot:e,value:a
    },e=yt.updateQueue,e===null?(e=Wo(),yt.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))
  }
  function xh(t,e,a,s) {
    e.value=a,e.getSnapshot=s,Ah(e)&&wh(t)
  }
  function Th(t,e,a) {
    return a(function() {
      Ah(e)&&wh(t)
    })
  }
  function Ah(t) {
    var e=t.getSnapshot;
    t=t.value;
    try {
      var a=e();
      return!Te(t,a)
    } catch {
      return!0
    }
  }
  function wh(t) {
    var e=Qi(t,2);
    e!==null&&Ce(e,t,2)
  }
  function nu(t) {
    var e=ge();
    if(typeof t=="function") {
      var a=t;
      if(t=a(),gi) {
        Rn(!0);
        try {
          a()
        } finally {
          Rn(!1)
        }
      }
    }
    return e.memoizedState=e.baseState=t,e.queue= {
      pending:null,lanes:0,dispatch:null,lastRenderedReducer:mn,lastRenderedState:t
    },e
  }
  function Eh(t,e,a,s) {
    return t.baseState=a,tu(t,Rt,typeof s=="function"?s:mn)
  }
  function F1(t,e,a,s,o) {
    if(Rl(t))throw Error(r(485));
    if(t=e.action,t!==null) {
      var c= {
        payload:o,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y) {
          c.listeners.push(y)
        }
      };
      N.T!==null?a(!0):c.isTransition=!1,s(c),a=e.pending,a===null?(c.next=e.pending=c,Mh(e,c)):(c.next=a.next,e.pending=a.next=c)
    }
  }
  function Mh(t,e) {
    var a=e.action,s=e.payload,o=t.state;
    if(e.isTransition) {
      var c=N.T,y={};
      N.T=y;
      try {
        var v=a(o,s),A=N.S;
        A!==null&&A(y,v),Rh(t,e,v)
      } catch(O) {
        iu(t,e,O)
      } finally {
        N.T=c
      }
    } else try {
      c=a(o,s),Rh(t,e,c)
    } catch(O) {
      iu(t,e,O)
    }
  }
  function Rh(t,e,a) {
    a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s) {
      Ch(t,e,s)
    },function(s) {
      return iu(t,e,s)
    }):Ch(t,e,a)
  }
  function Ch(t,e,a) {
    e.status="fulfilled",e.value=a,Dh(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,Mh(t,a)))
  }
  function iu(t,e,a) {
    var s=t.pending;
    if(t.pending=null,s!==null) {
      s=s.next;
      do e.status="rejected",e.reason=a,Dh(e),e=e.next;
      while(e!==s)
    }
    t.action=null
  }
  function Dh(t) {
    t=t.listeners;
    for(var e=0; e<t.length; e++)(0,t[e])()
  }
  function Oh(t,e) {
    return e
  }
  function zh(t,e) {
    if(wt) {
      var a=Ut.formState;
      if(a!==null) {
        t: {
          var s=yt;
          if(wt) {
            if(Ht) {
              e: {
                for(var o=Ht,c=Ze; o.nodeType!==8; ) {
                  if(!c) {
                    o=null;
                    break e
                  }
                  if(o=Pe(o.nextSibling),o===null) {
                    o=null;
                    break e
                  }
                }
                c=o.data,o=c==="F!"||c==="F"?o:null
              }
              if(o) {
                Ht=Pe(o.nextSibling),s=o.data==="F!";
                break t
              }
            }
            hi(s)
          }
          s=!1
        }
        s&&(e=a[0])
      }
    }
    return a=ge(),a.memoizedState=a.baseState=e,s= {
      pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oh,lastRenderedState:e
    },a.queue=s,a=Fh.bind(null,yt,s),s.dispatch=a,s=nu(!1),c=ou.bind(null,yt,!1,s.queue),s=ge(),o= {
      state:e,dispatch:null,action:t,pending:null
    },s.queue=o,a=F1.bind(null,yt,o,c,a),o.dispatch=a,s.memoizedState=t,[e,a,!1]
  }
  function Vh(t) {
    var e=Xt();
    return _h(e,Rt,t)
  }
  function _h(t,e,a) {
    if(e=tu(t,e,Oh)[0],t=wl(mn)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try {
      var s=ts(e)
    } catch(y) {
      throw y===Ka?vl:y
    } else s=e;
    e=Xt();
    var o=e.queue,c=o.dispatch;
    return a!==e.memoizedState&&(yt.flags|=2048,na(9,El(),J1.bind(null,o,a),null)),[s,c,t]
  }
  function J1(t,e) {
    t.action=e
  }
  function Nh(t) {
    var e=Xt(),a=Rt;
    if(a!==null)return _h(e,a,t);
    Xt(),e=e.memoizedState,a=Xt();
    var s=a.queue.dispatch;
    return a.memoizedState=t,[e,s,!1]
  }
  function na(t,e,a,s) {
    return t= {
      tag:t,create:a,deps:s,inst:e,next:null
    },e=yt.updateQueue,e===null&&(e=Wo(),yt.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,e.lastEffect=t),t
  }
  function El() {
    return {
      destroy:void 0,resource:void 0
    }
  }
  function jh() {
    return Xt().memoizedState
  }
  function Ml(t,e,a,s) {
    var o=ge();
    s=s===void 0?null:s,yt.flags|=t,o.memoizedState=na(1|e,El(),a,s)
  }
  function es(t,e,a,s) {
    var o=Xt();
    s=s===void 0?null:s;
    var c=o.memoizedState.inst;
    Rt!==null&&s!==null&&Qo(s,Rt.memoizedState.deps)?o.memoizedState=na(e,c,a,s):(yt.flags|=t,o.memoizedState=na(1|e,c,a,s))
  }
  function Uh(t,e) {
    Ml(8390656,8,t,e)
  }
  function Lh(t,e) {
    es(2048,8,t,e)
  }
  function Bh(t,e) {
    return es(4,2,t,e)
  }
  function kh(t,e) {
    return es(4,4,t,e)
  }
  function Hh(t,e) {
    if(typeof e=="function") {
      t=t();
      var a=e(t);
      return function() {
        typeof a=="function"?a():e(null)
      }
    }
    if(e!=null)return t=t(),e.current=t,function() {
      e.current=null
    }
  }
  function qh(t,e,a) {
    a=a!=null?a.concat([t]):null,es(4,4,Hh.bind(null,e,t),a)
  }
  function au(){}function Gh(t,e) {
    var a=Xt();
    e=e===void 0?null:e;
    var s=a.memoizedState;
    return e!==null&&Qo(e,s[1])?s[0]:(a.memoizedState=[t,e],t)
  }
  function Ph(t,e) {
    var a=Xt();
    e=e===void 0?null:e;
    var s=a.memoizedState;
    if(e!==null&&Qo(e,s[1]))return s[0];
    if(s=t(),gi) {
      Rn(!0);
      try {
        t()
      } finally {
        Rn(!1)
      }
    }
    return a.memoizedState=[s,e],s
  }
  function su(t,e,a) {
    return a===void 0||(Nn&1073741824)!==0?t.memoizedState=e:(t.memoizedState=a,t=Xm(),yt.lanes|=t,qn|=t,a)
  }
  function Yh(t,e,a,s) {
    return Te(a,e)?a:Ii.current!==null?(t=su(t,a,s),Te(t,e)||(te=!0),t):(Nn&42)===0?(te=!0,t.memoizedState=a):(t=Xm(),yt.lanes|=t,qn|=t,e)
  }
  function $h(t,e,a,s,o) {
    var c=Q.p;
    Q.p=c!==0&&8>c?c:8;
    var y=N.T,v={};
    N.T=v,ou(t,!1,e,a);
    try {
      var A=o(),O=N.S;
      if(O!==null&&O(v,A),A!==null&&typeof A=="object"&&typeof A.then=="function") {
        var k=Q1(A,s);
        ns(t,e,k,Re(t))
      } else ns(t,e,s,Re(t))
    } catch(P) {
      ns(t,e, {
        then:function(){},status:"rejected",reason:P
      },Re())
    } finally {
      Q.p=c,N.T=y
    }
  }
  function W1(){}function lu(t,e,a,s) {
    if(t.tag!==5)throw Error(r(476));
    var o=Xh(t).queue;
    $h(t,o,e,J,a===null?W1:function() {
      return Qh(t),a(s)
    })
  }
  function Xh(t) {
    var e=t.memoizedState;
    if(e!==null)return e;
    e= {
      memoizedState:J,baseState:J,baseQueue:null,queue: {
        pending:null,lanes:0,dispatch:null,lastRenderedReducer:mn,lastRenderedState:J
      },next:null
    };
    var a={};
    return e.next= {
      memoizedState:a,baseState:a,baseQueue:null,queue: {
        pending:null,lanes:0,dispatch:null,lastRenderedReducer:mn,lastRenderedState:a
      },next:null
    },t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e
  }
  function Qh(t) {
    var e=Xh(t).next.queue;
    ns(t,e,{},Re())
  }
  function ru() {
    return ue(Ss)
  }
  function Kh() {
    return Xt().memoizedState
  }
  function Zh() {
    return Xt().memoizedState
  }
  function I1(t) {
    for(var e=t.return; e!==null; ) {
      switch(e.tag) {
        case 24:case 3:var a=Re();
        t=Vn(a);
        var s=_n(e,t,a);
        s!==null&&(Ce(s,e,a),Fa(s,e,a)),e= {
          cache:Lo()
        },t.payload=e;
        return
      }
      e=e.return
    }
  }
  function tS(t,e,a) {
    var s=Re();
    a= {
      lane:s,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null
    },Rl(t)?Jh(e,a):(a=Ro(t,e,a,s),a!==null&&(Ce(a,t,s),Wh(a,e,s)))
  }
  function Fh(t,e,a) {
    var s=Re();
    ns(t,e,a,s)
  }
  function ns(t,e,a,s) {
    var o= {
      lane:s,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null
    };
    if(Rl(t))Jh(e,o);
    else {
      var c=t.alternate;
      if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try {
        var y=e.lastRenderedState,v=c(y,a);
        if(o.hasEagerState=!0,o.eagerState=v,Te(v,y))return cl(t,e,o,0),Ut===null&&ul(),!1
      } catch{}if(a=Ro(t,e,o,s),a!==null)return Ce(a,t,s),Wh(a,e,s),!0
    }
    return!1
  }
  function ou(t,e,a,s) {
    if(s= {
      lane:2,revertLane:Hu(),action:s,hasEagerState:!1,eagerState:null,next:null
    },Rl(t)) {
      if(e)throw Error(r(479))
    } else e=Ro(t,a,s,2),e!==null&&Ce(e,t,2)
  }
  function Rl(t) {
    var e=t.alternate;
    return t===yt||e!==null&&e===yt
  }
  function Jh(t,e) {
    ta=xl=!0;
    var a=t.pending;
    a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e
  }
  function Wh(t,e,a) {
    if((a&4194048)!==0) {
      var s=e.lanes;
      s&=t.pendingLanes,a|=s,e.lanes=a,ld(t,a)
    }
  }
  var Cl= {
    readContext:ue,use:Al,useCallback:Pt,useContext:Pt,useEffect:Pt,useImperativeHandle:Pt,useLayoutEffect:Pt,useInsertionEffect:Pt,useMemo:Pt,useReducer:Pt,useRef:Pt,useState:Pt,useDebugValue:Pt,useDeferredValue:Pt,useTransition:Pt,useSyncExternalStore:Pt,useId:Pt,useHostTransitionStatus:Pt,useFormState:Pt,useActionState:Pt,useOptimistic:Pt,useMemoCache:Pt,useCacheRefresh:Pt
  },Ih= {
    readContext:ue,use:Al,useCallback:function(t,e) {
      return ge().memoizedState=[t,e===void 0?null:e],t
    },useContext:ue,useEffect:Uh,useImperativeHandle:function(t,e,a) {
      a=a!=null?a.concat([t]):null,Ml(4194308,4,Hh.bind(null,e,t),a)
    },useLayoutEffect:function(t,e) {
      return Ml(4194308,4,t,e)
    },useInsertionEffect:function(t,e) {
      Ml(4,2,t,e)
    },useMemo:function(t,e) {
      var a=ge();
      e=e===void 0?null:e;
      var s=t();
      if(gi) {
        Rn(!0);
        try {
          t()
        } finally {
          Rn(!1)
        }
      }
      return a.memoizedState=[s,e],s
    },useReducer:function(t,e,a) {
      var s=ge();
      if(a!==void 0) {
        var o=a(e);
        if(gi) {
          Rn(!0);
          try {
            a(e)
          } finally {
            Rn(!1)
          }
        }
      } else o=e;
      return s.memoizedState=s.baseState=o,t= {
        pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:o
      },s.queue=t,t=t.dispatch=tS.bind(null,yt,t),[s.memoizedState,t]
    },useRef:function(t) {
      var e=ge();
      return t= {
        current:t
      },e.memoizedState=t
    },useState:function(t) {
      t=nu(t);
      var e=t.queue,a=Fh.bind(null,yt,e);
      return e.dispatch=a,[t.memoizedState,a]
    },useDebugValue:au,useDeferredValue:function(t,e) {
      var a=ge();
      return su(a,t,e)
    },useTransition:function() {
      var t=nu(!1);
      return t=$h.bind(null,yt,t.queue,!0,!1),ge().memoizedState=t,[!1,t]
    },useSyncExternalStore:function(t,e,a) {
      var s=yt,o=ge();
      if(wt) {
        if(a===void 0)throw Error(r(407));
        a=a()
      } else {
        if(a=e(),Ut===null)throw Error(r(349));
        (Tt&124)!==0||Sh(s,e,a)
      }
      o.memoizedState=a;
      var c= {
        value:a,getSnapshot:e
      };
      return o.queue=c,Uh(Th.bind(null,s,c,t),[t]),s.flags|=2048,na(9,El(),xh.bind(null,s,c,a,e),null),a
    },useId:function() {
      var t=ge(),e=Ut.identifierPrefix;
      if(wt) {
        var a=fn,s=cn;
        a=(s&~(1<<32-xe(s)-1)).toString(32)+a,e="«"+e+"R"+a,a=Tl++,0<a&&(e+="H"+a.toString(32)),e+="»"
      } else a=K1++,e="«"+e+"r"+a.toString(32)+"»";
      return t.memoizedState=e
    },useHostTransitionStatus:ru,useFormState:zh,useActionState:zh,useOptimistic:function(t) {
      var e=ge();
      e.memoizedState=e.baseState=t;
      var a= {
        pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null
      };
      return e.queue=a,e=ou.bind(null,yt,!0,a),a.dispatch=e,[t,e]
    },useMemoCache:Io,useCacheRefresh:function() {
      return ge().memoizedState=I1.bind(null,yt)
    }
  },tm= {
    readContext:ue,use:Al,useCallback:Gh,useContext:ue,useEffect:Lh,useImperativeHandle:qh,useInsertionEffect:Bh,useLayoutEffect:kh,useMemo:Ph,useReducer:wl,useRef:jh,useState:function() {
      return wl(mn)
    },useDebugValue:au,useDeferredValue:function(t,e) {
      var a=Xt();
      return Yh(a,Rt.memoizedState,t,e)
    },useTransition:function() {
      var t=wl(mn)[0],e=Xt().memoizedState;
      return[typeof t=="boolean"?t:ts(t),e]
    },useSyncExternalStore:bh,useId:Kh,useHostTransitionStatus:ru,useFormState:Vh,useActionState:Vh,useOptimistic:function(t,e) {
      var a=Xt();
      return Eh(a,Rt,t,e)
    },useMemoCache:Io,useCacheRefresh:Zh
  },eS= {
    readContext:ue,use:Al,useCallback:Gh,useContext:ue,useEffect:Lh,useImperativeHandle:qh,useInsertionEffect:Bh,useLayoutEffect:kh,useMemo:Ph,useReducer:eu,useRef:jh,useState:function() {
      return eu(mn)
    },useDebugValue:au,useDeferredValue:function(t,e) {
      var a=Xt();
      return Rt===null?su(a,t,e):Yh(a,Rt.memoizedState,t,e)
    },useTransition:function() {
      var t=eu(mn)[0],e=Xt().memoizedState;
      return[typeof t=="boolean"?t:ts(t),e]
    },useSyncExternalStore:bh,useId:Kh,useHostTransitionStatus:ru,useFormState:Nh,useActionState:Nh,useOptimistic:function(t,e) {
      var a=Xt();
      return Rt!==null?Eh(a,Rt,t,e):(a.baseState=t,[t,a.queue.dispatch])
    },useMemoCache:Io,useCacheRefresh:Zh
  },ia=null,is=0;
  function Dl(t) {
    var e=is;
    return is+=1,ia===null&&(ia=[]),fh(ia,t,e)
  }
  function as(t,e) {
    e=e.props.ref,t.ref=e!==void 0?e:null
  }
  function Ol(t,e) {
    throw e.$$typeof===b?Error(r(525)):(t=Object.prototype.toString.call(e),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))
  }
  function em(t) {
    var e=t._init;
    return e(t._payload)
  }
  function nm(t) {
    function e(R,E) {
      if(t) {
        var D=R.deletions;
        D===null?(R.deletions=[E],R.flags|=16):D.push(E)
      }
    }
    function a(R,E) {
      if(!t)return null;
      for(; E!==null; )e(R,E),E=E.sibling;
      return null
    }
    function s(R) {
      for(var E=new Map; R!==null; )R.key!==null?E.set(R.key,R):E.set(R.index,R),R=R.sibling;
      return E
    }
    function o(R,E) {
      return R=un(R,E),R.index=0,R.sibling=null,R
    }
    function c(R,E,D) {
      return R.index=D,t?(D=R.alternate,D!==null?(D=D.index,D<E?(R.flags|=67108866,E):D):(R.flags|=67108866,E)):(R.flags|=1048576,E)
    }
    function y(R) {
      return t&&R.alternate===null&&(R.flags|=67108866),R
    }
    function v(R,E,D,q) {
      return E===null||E.tag!==6?(E=Do(D,R.mode,q),E.return=R,E):(E=o(E,D),E.return=R,E)
    }
    function A(R,E,D,q) {
      var nt=D.type;
      return nt===w?k(R,E,D.props.children,q,D.key):E!==null&&(E.elementType===nt||typeof nt=="object"&&nt!==null&&nt.$$typeof===z&&em(nt)===E.type)?(E=o(E,D.props),as(E,D),E.return=R,E):(E=dl(D.type,D.key,D.props,null,R.mode,q),as(E,D),E.return=R,E)
    }
    function O(R,E,D,q) {
      return E===null||E.tag!==4||E.stateNode.containerInfo!==D.containerInfo||E.stateNode.implementation!==D.implementation?(E=Oo(D,R.mode,q),E.return=R,E):(E=o(E,D.children||[]),E.return=R,E)
    }
    function k(R,E,D,q,nt) {
      return E===null||E.tag!==7?(E=ui(D,R.mode,q,nt),E.return=R,E):(E=o(E,D),E.return=R,E)
    }
    function P(R,E,D) {
      if(typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint")return E=Do(""+E,R.mode,D),E.return=R,E;
      if(typeof E=="object"&&E!==null) {
        switch(E.$$typeof) {
          case S:return D=dl(E.type,E.key,E.props,null,R.mode,D),as(D,E),D.return=R,D;
          case T:return E=Oo(E,R.mode,D),E.return=R,E;
          case z:var q=E._init;
          return E=q(E._payload),P(R,E,D)
        }
        if(xt(E)||ht(E))return E=ui(E,R.mode,D,null),E.return=R,E;
        if(typeof E.then=="function")return P(R,Dl(E),D);
        if(E.$$typeof===H)return P(R,yl(R,E),D);
        Ol(R,E)
      }
      return null
    }
    function V(R,E,D,q) {
      var nt=E!==null?E.key:null;
      if(typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint")return nt!==null?null:v(R,E,""+D,q);
      if(typeof D=="object"&&D!==null) {
        switch(D.$$typeof) {
          case S:return D.key===nt?A(R,E,D,q):null;
          case T:return D.key===nt?O(R,E,D,q):null;
          case z:return nt=D._init,D=nt(D._payload),V(R,E,D,q)
        }
        if(xt(D)||ht(D))return nt!==null?null:k(R,E,D,q,null);
        if(typeof D.then=="function")return V(R,E,Dl(D),q);
        if(D.$$typeof===H)return V(R,E,yl(R,D),q);
        Ol(R,D)
      }
      return null
    }
    function j(R,E,D,q,nt) {
      if(typeof q=="string"&&q!==""||typeof q=="number"||typeof q=="bigint")return R=R.get(D)||null,v(E,R,""+q,nt);
      if(typeof q=="object"&&q!==null) {
        switch(q.$$typeof) {
          case S:return R=R.get(q.key===null?D:q.key)||null,A(E,R,q,nt);
          case T:return R=R.get(q.key===null?D:q.key)||null,O(E,R,q,nt);
          case z:var vt=q._init;
          return q=vt(q._payload),j(R,E,D,q,nt)
        }
        if(xt(q)||ht(q))return R=R.get(D)||null,k(E,R,q,nt,null);
        if(typeof q.then=="function")return j(R,E,D,Dl(q),nt);
        if(q.$$typeof===H)return j(R,E,D,yl(E,q),nt);
        Ol(E,q)
      }
      return null
    }
    function dt(R,E,D,q) {
      for(var nt=null,vt=null,lt=E,ct=E=0,ne=null; lt!==null&&ct<D.length; ct++) {
        lt.index>ct?(ne=lt,lt=null):ne=lt.sibling;
        var At=V(R,lt,D[ct],q);
        if(At===null) {
          lt===null&&(lt=ne);
          break
        }
        t&&lt&&At.alternate===null&&e(R,lt),E=c(At,E,ct),vt===null?nt=At:vt.sibling=At,vt=At,lt=ne
      }
      if(ct===D.length)return a(R,lt),wt&&fi(R,ct),nt;
      if(lt===null) {
        for(; ct<D.length; ct++)lt=P(R,D[ct],q),lt!==null&&(E=c(lt,E,ct),vt===null?nt=lt:vt.sibling=lt,vt=lt);
        return wt&&fi(R,ct),nt
      }
      for(lt=s(lt); ct<D.length; ct++)ne=j(lt,R,ct,D[ct],q),ne!==null&&(t&&ne.alternate!==null&&lt.delete(ne.key===null?ct:ne.key),E=c(ne,E,ct),vt===null?nt=ne:vt.sibling=ne,vt=ne);
      return t&&lt.forEach(function(Fn) {
        return e(R,Fn)
      }),wt&&fi(R,ct),nt
    }
    function ut(R,E,D,q) {
      if(D==null)throw Error(r(151));
      for(var nt=null,vt=null,lt=E,ct=E=0,ne=null,At=D.next(); lt!==null&&!At.done; ct++,At=D.next()) {
        lt.index>ct?(ne=lt,lt=null):ne=lt.sibling;
        var Fn=V(R,lt,At.value,q);
        if(Fn===null) {
          lt===null&&(lt=ne);
          break
        }
        t&&lt&&Fn.alternate===null&&e(R,lt),E=c(Fn,E,ct),vt===null?nt=Fn:vt.sibling=Fn,vt=Fn,lt=ne
      }
      if(At.done)return a(R,lt),wt&&fi(R,ct),nt;
      if(lt===null) {
        for(; !At.done; ct++,At=D.next())At=P(R,At.value,q),At!==null&&(E=c(At,E,ct),vt===null?nt=At:vt.sibling=At,vt=At);
        return wt&&fi(R,ct),nt
      }
      for(lt=s(lt); !At.done; ct++,At=D.next())At=j(lt,R,ct,At.value,q),At!==null&&(t&&At.alternate!==null&&lt.delete(At.key===null?ct:At.key),E=c(At,E,ct),vt===null?nt=At:vt.sibling=At,vt=At);
      return t&&lt.forEach(function(nx) {
        return e(R,nx)
      }),wt&&fi(R,ct),nt
    }
    function Dt(R,E,D,q) {
      if(typeof D=="object"&&D!==null&&D.type===w&&D.key===null&&(D=D.props.children),typeof D=="object"&&D!==null) {
        switch(D.$$typeof) {
          case S:t: {
            for(var nt=D.key; E!==null; ) {
              if(E.key===nt) {
                if(nt=D.type,nt===w) {
                  if(E.tag===7) {
                    a(R,E.sibling),q=o(E,D.props.children),q.return=R,R=q;
                    break t
                  }
                } else if(E.elementType===nt||typeof nt=="object"&&nt!==null&&nt.$$typeof===z&&em(nt)===E.type) {
                  a(R,E.sibling),q=o(E,D.props),as(q,D),q.return=R,R=q;
                  break t
                }
                a(R,E);
                break
              } else e(R,E);
              E=E.sibling
            }
            D.type===w?(q=ui(D.props.children,R.mode,q,D.key),q.return=R,R=q):(q=dl(D.type,D.key,D.props,null,R.mode,q),as(q,D),q.return=R,R=q)
          }
          return y(R);
          case T:t: {
            for(nt=D.key; E!==null; ) {
              if(E.key===nt)if(E.tag===4&&E.stateNode.containerInfo===D.containerInfo&&E.stateNode.implementation===D.implementation) {
                a(R,E.sibling),q=o(E,D.children||[]),q.return=R,R=q;
                break t
              } else {
                a(R,E);
                break
              } else e(R,E);
              E=E.sibling
            }
            q=Oo(D,R.mode,q),q.return=R,R=q
          }
          return y(R);
          case z:return nt=D._init,D=nt(D._payload),Dt(R,E,D,q)
        }
        if(xt(D))return dt(R,E,D,q);
        if(ht(D)) {
          if(nt=ht(D),typeof nt!="function")throw Error(r(150));
          return D=nt.call(D),ut(R,E,D,q)
        }
        if(typeof D.then=="function")return Dt(R,E,Dl(D),q);
        if(D.$$typeof===H)return Dt(R,E,yl(R,D),q);
        Ol(R,D)
      }
      return typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint"?(D=""+D,E!==null&&E.tag===6?(a(R,E.sibling),q=o(E,D),q.return=R,R=q):(a(R,E),q=Do(D,R.mode,q),q.return=R,R=q),y(R)):a(R,E)
    }
    return function(R,E,D,q) {
      try {
        is=0;
        var nt=Dt(R,E,D,q);
        return ia=null,nt
      } catch(lt) {
        if(lt===Ka||lt===vl)throw lt;
        var vt=Ae(29,lt,null,R.mode);
        return vt.lanes=q,vt.return=R,vt
      }
    }
  }
  var aa=nm(!0),im=nm(!1),Ue=G(null),Fe=null;
  function jn(t) {
    var e=t.alternate;
    Z(Zt,Zt.current&1),Z(Ue,t),Fe===null&&(e===null||Ii.current!==null||e.memoizedState!==null)&&(Fe=t)
  }
  function am(t) {
    if(t.tag===22) {
      if(Z(Zt,Zt.current),Z(Ue,t),Fe===null) {
        var e=t.alternate;
        e!==null&&e.memoizedState!==null&&(Fe=t)
      }
    } else Un()
  }
  function Un() {
    Z(Zt,Zt.current),Z(Ue,Ue.current)
  }
  function pn(t) {
    F(Ue),Fe===t&&(Fe=null),F(Zt)
  }
  var Zt=G(0);
  function zl(t) {
    for(var e=t; e!==null; ) {
      if(e.tag===13) {
        var a=e.memoizedState;
        if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||Wu(a)))return e
      } else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0) {
        if((e.flags&128)!==0)return e
      } else if(e.child!==null) {
        e.child.return=e,e=e.child;
        continue
      }
      if(e===t)break;
      for(; e.sibling===null; ) {
        if(e.return===null||e.return===t)return null;
        e=e.return
      }
      e.sibling.return=e.return,e=e.sibling
    }
    return null
  }
  function uu(t,e,a,s) {
    e=t.memoizedState,a=a(s,e),a=a==null?e:g({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)
  }
  var cu= {
    enqueueSetState:function(t,e,a) {
      t=t._reactInternals;
      var s=Re(),o=Vn(s);
      o.payload=e,a!=null&&(o.callback=a),e=_n(t,o,s),e!==null&&(Ce(e,t,s),Fa(e,t,s))
    },enqueueReplaceState:function(t,e,a) {
      t=t._reactInternals;
      var s=Re(),o=Vn(s);
      o.tag=1,o.payload=e,a!=null&&(o.callback=a),e=_n(t,o,s),e!==null&&(Ce(e,t,s),Fa(e,t,s))
    },enqueueForceUpdate:function(t,e) {
      t=t._reactInternals;
      var a=Re(),s=Vn(a);
      s.tag=2,e!=null&&(s.callback=e),e=_n(t,s,a),e!==null&&(Ce(e,t,a),Fa(e,t,a))
    }
  };
  function sm(t,e,a,s,o,c,y) {
    return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,y):e.prototype&&e.prototype.isPureReactComponent?!Ha(a,s)||!Ha(o,c):!0
  }
  function lm(t,e,a,s) {
    t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,s),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,s),e.state!==t&&cu.enqueueReplaceState(e,e.state,null)
  }
  function vi(t,e) {
    var a=e;
    if("ref"in e) {
      a={};
      for(var s in e)s!=="ref"&&(a[s]=e[s])
    }
    if(t=t.defaultProps) {
      a===e&&(a=g({},a));
      for(var o in t)a[o]===void 0&&(a[o]=t[o])
    }
    return a
  }
  var Vl=typeof reportError=="function"?reportError:function(t) {
    if(typeof window=="object"&&typeof window.ErrorEvent=="function") {
      var e=new window.ErrorEvent("error", {
        bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t
      });
      if(!window.dispatchEvent(e))return
    } else if(typeof process=="object"&&typeof process.emit=="function") {
      process.emit("uncaughtException",t);
      return
    }
    console.error(t)
  };
  function rm(t) {
    Vl(t)
  }
  function om(t) {
    console.error(t)
  }
  function um(t) {
    Vl(t)
  }
  function _l(t,e) {
    try {
      var a=t.onUncaughtError;
      a(e.value, {
        componentStack:e.stack
      })
    } catch(s) {
      setTimeout(function() {
        throw s
      })
    }
  }
  function cm(t,e,a) {
    try {
      var s=t.onCaughtError;
      s(a.value, {
        componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null
      })
    } catch(o) {
      setTimeout(function() {
        throw o
      })
    }
  }
  function fu(t,e,a) {
    return a=Vn(a),a.tag=3,a.payload= {
      element:null
    },a.callback=function() {
      _l(t,e)
    },a
  }
  function fm(t) {
    return t=Vn(t),t.tag=3,t
  }
  function dm(t,e,a,s) {
    var o=a.type.getDerivedStateFromError;
    if(typeof o=="function") {
      var c=s.value;
      t.payload=function() {
        return o(c)
      },t.callback=function() {
        cm(e,a,s)
      }
    }
    var y=a.stateNode;
    y!==null&&typeof y.componentDidCatch=="function"&&(t.callback=function() {
      cm(e,a,s),typeof o!="function"&&(Gn===null?Gn=new Set([this]):Gn.add(this));
      var v=s.stack;
      this.componentDidCatch(s.value, {
        componentStack:v!==null?v:""
      })
    })
  }
  function nS(t,e,a,s,o) {
    if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function") {
      if(e=a.alternate,e!==null&&$a(e,a,o,!0),a=Ue.current,a!==null) {
        switch(a.tag) {
          case 13:return Fe===null?ju():a.alternate===null&&qt===0&&(qt=3),a.flags&=-257,a.flags|=65536,a.lanes=o,s===Ho?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([s]):e.add(s),Lu(t,s,o)),!1;
          case 22:return a.flags|=65536,s===Ho?a.flags|=16384:(e=a.updateQueue,e===null?(e= {
            transitions:null,markerInstances:null,retryQueue:new Set([s])
          },a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([s]):a.add(s)),Lu(t,s,o)),!1
        }
        throw Error(r(435,a.tag))
      }
      return Lu(t,s,o),ju(),!1
    }
    if(wt)return e=Ue.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=o,s!==_o&&(t=Error(r(422), {
      cause:s
    }),Ya(Ve(t,a)))):(s!==_o&&(e=Error(r(423), {
      cause:s
    }),Ya(Ve(e,a))),t=t.current.alternate,t.flags|=65536,o&=-o,t.lanes|=o,s=Ve(s,a),o=fu(t.stateNode,s,o),Po(t,o),qt!==4&&(qt=2)),!1;
    var c=Error(r(520), {
      cause:s
    });
    if(c=Ve(c,a),fs===null?fs=[c]:fs.push(c),qt!==4&&(qt=2),e===null)return!0;
    s=Ve(s,a),a=e;
    do {
      switch(a.tag) {
        case 3:return a.flags|=65536,t=o&-o,a.lanes|=t,t=fu(a.stateNode,s,t),Po(a,t),!1;
        case 1:if(e=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Gn===null||!Gn.has(c))))return a.flags|=65536,o&=-o,a.lanes|=o,o=fm(o),dm(o,t,a,s),Po(a,o),!1
      }
      a=a.return
    } while(a!==null);
    return!1
  }
  var hm=Error(r(461)),te=!1;
  function ie(t,e,a,s) {
    e.child=t===null?im(e,null,a,s):aa(e,t.child,a,s)
  }
  function mm(t,e,a,s,o) {
    a=a.render;
    var c=e.ref;
    if("ref"in s) {
      var y={};
      for(var v in s)v!=="ref"&&(y[v]=s[v])
    } else y=s;
    return pi(e),s=Ko(t,e,a,y,c,o),v=Zo(),t!==null&&!te?(Fo(t,e,o),yn(t,e,o)):(wt&&v&&zo(e),e.flags|=1,ie(t,e,s,o),e.child)
  }
  function pm(t,e,a,s,o) {
    if(t===null) {
      var c=a.type;
      return typeof c=="function"&&!Co(c)&&c.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=c,ym(t,e,c,s,o)):(t=dl(a.type,null,s,e,e.mode,o),t.ref=e.ref,t.return=e,e.child=t)
    }
    if(c=t.child,!bu(t,o)) {
      var y=c.memoizedProps;
      if(a=a.compare,a=a!==null?a:Ha,a(y,s)&&t.ref===e.ref)return yn(t,e,o)
    }
    return e.flags|=1,t=un(c,s),t.ref=e.ref,t.return=e,e.child=t
  }
  function ym(t,e,a,s,o) {
    if(t!==null) {
      var c=t.memoizedProps;
      if(Ha(c,s)&&t.ref===e.ref)if(te=!1,e.pendingProps=s=c,bu(t,o))(t.flags&131072)!==0&&(te=!0);
      else return e.lanes=t.lanes,yn(t,e,o)
    }
    return du(t,e,a,s,o)
  }
  function gm(t,e,a) {
    var s=e.pendingProps,o=s.children,c=t!==null?t.memoizedState:null;
    if(s.mode==="hidden") {
      if((e.flags&128)!==0) {
        if(s=c!==null?c.baseLanes|a:a,t!==null) {
          for(o=e.child=t.child,c=0; o!==null; )c=c|o.lanes|o.childLanes,o=o.sibling;
          e.childLanes=c&~s
        } else e.childLanes=0,e.child=null;
        return vm(t,e,s,a)
      }
      if((a&536870912)!==0)e.memoizedState= {
        baseLanes:0,cachePool:null
      },t!==null&&gl(e,c!==null?c.cachePool:null),c!==null?yh(e,c):$o(),am(e);
      else return e.lanes=e.childLanes=536870912,vm(t,e,c!==null?c.baseLanes|a:a,a)
    } else c!==null?(gl(e,c.cachePool),yh(e,c),Un(),e.memoizedState=null):(t!==null&&gl(e,null),$o(),Un());
    return ie(t,e,o,a),e.child
  }
  function vm(t,e,a,s) {
    var o=ko();
    return o=o===null?null: {
      parent:Kt._currentValue,pool:o
    },e.memoizedState= {
      baseLanes:a,cachePool:o
    },t!==null&&gl(e,null),$o(),am(e),t!==null&&$a(t,e,s,!0),null
  }
  function Nl(t,e) {
    var a=e.ref;
    if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);
    else {
      if(typeof a!="function"&&typeof a!="object")throw Error(r(284));
      (t===null||t.ref!==a)&&(e.flags|=4194816)
    }
  }
  function du(t,e,a,s,o) {
    return pi(e),a=Ko(t,e,a,s,void 0,o),s=Zo(),t!==null&&!te?(Fo(t,e,o),yn(t,e,o)):(wt&&s&&zo(e),e.flags|=1,ie(t,e,a,o),e.child)
  }
  function bm(t,e,a,s,o,c) {
    return pi(e),e.updateQueue=null,a=vh(e,s,a,o),gh(t),s=Zo(),t!==null&&!te?(Fo(t,e,c),yn(t,e,c)):(wt&&s&&zo(e),e.flags|=1,ie(t,e,a,c),e.child)
  }
  function Sm(t,e,a,s,o) {
    if(pi(e),e.stateNode===null) {
      var c=Ki,y=a.contextType;
      typeof y=="object"&&y!==null&&(c=ue(y)),c=new a(s,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=cu,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=s,c.state=e.memoizedState,c.refs={},qo(e),y=a.contextType,c.context=typeof y=="object"&&y!==null?ue(y):Ki,c.state=e.memoizedState,y=a.getDerivedStateFromProps,typeof y=="function"&&(uu(e,a,y,s),c.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(y=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),y!==c.state&&cu.enqueueReplaceState(c,c.state,null),Wa(e,s,c,o),Ja(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),s=!0
    } else if(t===null) {
      c=e.stateNode;
      var v=e.memoizedProps,A=vi(a,v);
      c.props=A;
      var O=c.context,k=a.contextType;
      y=Ki,typeof k=="object"&&k!==null&&(y=ue(k));
      var P=a.getDerivedStateFromProps;
      k=typeof P=="function"||typeof c.getSnapshotBeforeUpdate=="function",v=e.pendingProps!==v,k||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(v||O!==y)&&lm(e,c,s,y),zn=!1;
      var V=e.memoizedState;
      c.state=V,Wa(e,s,c,o),Ja(),O=e.memoizedState,v||V!==O||zn?(typeof P=="function"&&(uu(e,a,P,s),O=e.memoizedState),(A=zn||sm(e,a,A,s,V,O,y))?(k||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=s,e.memoizedState=O),c.props=s,c.state=O,c.context=y,s=A):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),s=!1)
    } else {
      c=e.stateNode,Go(t,e),y=e.memoizedProps,k=vi(a,y),c.props=k,P=e.pendingProps,V=c.context,O=a.contextType,A=Ki,typeof O=="object"&&O!==null&&(A=ue(O)),v=a.getDerivedStateFromProps,(O=typeof v=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(y!==P||V!==A)&&lm(e,c,s,A),zn=!1,V=e.memoizedState,c.state=V,Wa(e,s,c,o),Ja();
      var j=e.memoizedState;
      y!==P||V!==j||zn||t!==null&&t.dependencies!==null&&pl(t.dependencies)?(typeof v=="function"&&(uu(e,a,v,s),j=e.memoizedState),(k=zn||sm(e,a,k,s,V,j,A)||t!==null&&t.dependencies!==null&&pl(t.dependencies))?(O||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,j,A),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,j,A)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||y===t.memoizedProps&&V===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&V===t.memoizedState||(e.flags|=1024),e.memoizedProps=s,e.memoizedState=j),c.props=s,c.state=j,c.context=A,s=k):(typeof c.componentDidUpdate!="function"||y===t.memoizedProps&&V===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&V===t.memoizedState||(e.flags|=1024),s=!1)
    }
    return c=s,Nl(t,e),s=(e.flags&128)!==0,c||s?(c=e.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&s?(e.child=aa(e,t.child,null,o),e.child=aa(e,null,a,o)):ie(t,e,a,o),e.memoizedState=c.state,t=e.child):t=yn(t,e,o),t
  }
  function xm(t,e,a,s) {
    return Pa(),e.flags|=256,ie(t,e,a,s),e.child
  }
  var hu= {
    dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null
  };
  function mu(t) {
    return {
      baseLanes:t,cachePool:oh()
    }
  }
  function pu(t,e,a) {
    return t=t!==null?t.childLanes&~a:0,e&&(t|=Le),t
  }
  function Tm(t,e,a) {
    var s=e.pendingProps,o=!1,c=(e.flags&128)!==0,y;
    if((y=c)||(y=t!==null&&t.memoizedState===null?!1:(Zt.current&2)!==0),y&&(o=!0,e.flags&=-129),y=(e.flags&32)!==0,e.flags&=-33,t===null) {
      if(wt) {
        if(o?jn(e):Un(),wt) {
          var v=Ht,A;
          if(A=v) {
            t: {
              for(A=v,v=Ze; A.nodeType!==8; ) {
                if(!v) {
                  v=null;
                  break t
                }
                if(A=Pe(A.nextSibling),A===null) {
                  v=null;
                  break t
                }
              }
              v=A
            }
            v!==null?(e.memoizedState= {
              dehydrated:v,treeContext:ci!==null? {
                id:cn,overflow:fn
              }
              :null,retryLane:536870912,hydrationErrors:null
            },A=Ae(18,null,null,0),A.stateNode=v,A.return=e,e.child=A,fe=e,Ht=null,A=!0):A=!1
          }
          A||hi(e)
        }
        if(v=e.memoizedState,v!==null&&(v=v.dehydrated,v!==null))return Wu(v)?e.lanes=32:e.lanes=536870912,null;
        pn(e)
      }
      return v=s.children,s=s.fallback,o?(Un(),o=e.mode,v=jl( {
        mode:"hidden",children:v
      },o),s=ui(s,o,a,null),v.return=e,s.return=e,v.sibling=s,e.child=v,o=e.child,o.memoizedState=mu(a),o.childLanes=pu(t,y,a),e.memoizedState=hu,s):(jn(e),yu(e,v))
    }
    if(A=t.memoizedState,A!==null&&(v=A.dehydrated,v!==null)) {
      if(c)e.flags&256?(jn(e),e.flags&=-257,e=gu(t,e,a)):e.memoizedState!==null?(Un(),e.child=t.child,e.flags|=128,e=null):(Un(),o=s.fallback,v=e.mode,s=jl( {
        mode:"visible",children:s.children
      },v),o=ui(o,v,a,null),o.flags|=2,s.return=e,o.return=e,s.sibling=o,e.child=s,aa(e,t.child,null,a),s=e.child,s.memoizedState=mu(a),s.childLanes=pu(t,y,a),e.memoizedState=hu,e=o);
      else if(jn(e),Wu(v)) {
        if(y=v.nextSibling&&v.nextSibling.dataset,y)var O=y.dgst;
        y=O,s=Error(r(419)),s.stack="",s.digest=y,Ya( {
          value:s,source:null,stack:null
        }),e=gu(t,e,a)
      } else if(te||$a(t,e,a,!1),y=(a&t.childLanes)!==0,te||y) {
        if(y=Ut,y!==null&&(s=a&-a,s=(s&42)!==0?1:Wr(s),s=(s&(y.suspendedLanes|a))!==0?0:s,s!==0&&s!==A.retryLane))throw A.retryLane=s,Qi(t,s),Ce(y,t,s),hm;
        v.data==="$?"||ju(),e=gu(t,e,a)
      } else v.data==="$?"?(e.flags|=192,e.child=t.child,e=null):(t=A.treeContext,Ht=Pe(v.nextSibling),fe=e,wt=!0,di=null,Ze=!1,t!==null&&(Ne[je++]=cn,Ne[je++]=fn,Ne[je++]=ci,cn=t.id,fn=t.overflow,ci=e),e=yu(e,s.children),e.flags|=4096);
      return e
    }
    return o?(Un(),o=s.fallback,v=e.mode,A=t.child,O=A.sibling,s=un(A, {
      mode:"hidden",children:s.children
    }),s.subtreeFlags=A.subtreeFlags&65011712,O!==null?o=un(O,o):(o=ui(o,v,a,null),o.flags|=2),o.return=e,s.return=e,s.sibling=o,e.child=s,s=o,o=e.child,v=t.child.memoizedState,v===null?v=mu(a):(A=v.cachePool,A!==null?(O=Kt._currentValue,A=A.parent!==O? {
      parent:O,pool:O
    }
    :A):A=oh(),v= {
      baseLanes:v.baseLanes|a,cachePool:A
    }),o.memoizedState=v,o.childLanes=pu(t,y,a),e.memoizedState=hu,s):(jn(e),a=t.child,t=a.sibling,a=un(a, {
      mode:"visible",children:s.children
    }),a.return=e,a.sibling=null,t!==null&&(y=e.deletions,y===null?(e.deletions=[t],e.flags|=16):y.push(t)),e.child=a,e.memoizedState=null,a)
  }
  function yu(t,e) {
    return e=jl( {
      mode:"visible",children:e
    },t.mode),e.return=t,t.child=e
  }
  function jl(t,e) {
    return t=Ae(22,t,null,e),t.lanes=0,t.stateNode= {
      _visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null
    },t
  }
  function gu(t,e,a) {
    return aa(e,t.child,null,a),t=yu(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t
  }
  function Am(t,e,a) {
    t.lanes|=e;
    var s=t.alternate;
    s!==null&&(s.lanes|=e),jo(t.return,e,a)
  }
  function vu(t,e,a,s,o) {
    var c=t.memoizedState;
    c===null?t.memoizedState= {
      isBackwards:e,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:o
    }
    :(c.isBackwards=e,c.rendering=null,c.renderingStartTime=0,c.last=s,c.tail=a,c.tailMode=o)
  }
  function wm(t,e,a) {
    var s=e.pendingProps,o=s.revealOrder,c=s.tail;
    if(ie(t,e,s.children,a),s=Zt.current,(s&2)!==0)s=s&1|2,e.flags|=128;
    else {
      if(t!==null&&(t.flags&128)!==0)t:for(t=e.child; t!==null; ) {
        if(t.tag===13)t.memoizedState!==null&&Am(t,a,e);
        else if(t.tag===19)Am(t,a,e);
        else if(t.child!==null) {
          t.child.return=t,t=t.child;
          continue
        }
        if(t===e)break t;
        for(; t.sibling===null; ) {
          if(t.return===null||t.return===e)break t;
          t=t.return
        }
        t.sibling.return=t.return,t=t.sibling
      }
      s&=1
    }
    switch(Z(Zt,s),o) {
      case"forwards":for(a=e.child,o=null; a!==null; )t=a.alternate,t!==null&&zl(t)===null&&(o=a),a=a.sibling;
      a=o,a===null?(o=e.child,e.child=null):(o=a.sibling,a.sibling=null),vu(e,!1,o,a,c);
      break;
      case"backwards":for(a=null,o=e.child,e.child=null; o!==null; ) {
        if(t=o.alternate,t!==null&&zl(t)===null) {
          e.child=o;
          break
        }
        t=o.sibling,o.sibling=a,a=o,o=t
      }
      vu(e,!0,a,null,c);
      break;
      case"together":vu(e,!1,null,null,void 0);
      break;
      default:e.memoizedState=null
    }
    return e.child
  }
  function yn(t,e,a) {
    if(t!==null&&(e.dependencies=t.dependencies),qn|=e.lanes,(a&e.childLanes)===0)if(t!==null) {
      if($a(t,e,a,!1),(a&e.childLanes)===0)return null
    } else return null;
    if(t!==null&&e.child!==t.child)throw Error(r(153));
    if(e.child!==null) {
      for(t=e.child,a=un(t,t.pendingProps),e.child=a,a.return=e; t.sibling!==null; )t=t.sibling,a=a.sibling=un(t,t.pendingProps),a.return=e;
      a.sibling=null
    }
    return e.child
  }
  function bu(t,e) {
    return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&pl(t)))
  }
  function iS(t,e,a) {
    switch(e.tag) {
      case 3:Ot(e,e.stateNode.containerInfo),On(e,Kt,t.memoizedState.cache),Pa();
      break;
      case 27:case 5:Vi(e);
      break;
      case 4:Ot(e,e.stateNode.containerInfo);
      break;
      case 10:On(e,e.type,e.memoizedProps.value);
      break;
      case 13:var s=e.memoizedState;
      if(s!==null)return s.dehydrated!==null?(jn(e),e.flags|=128,null):(a&e.child.childLanes)!==0?Tm(t,e,a):(jn(e),t=yn(t,e,a),t!==null?t.sibling:null);
      jn(e);
      break;
      case 19:var o=(t.flags&128)!==0;
      if(s=(a&e.childLanes)!==0,s||($a(t,e,a,!1),s=(a&e.childLanes)!==0),o) {
        if(s)return wm(t,e,a);
        e.flags|=128
      }
      if(o=e.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),Z(Zt,Zt.current),s)break;
      return null;
      case 22:case 23:return e.lanes=0,gm(t,e,a);
      case 24:On(e,Kt,t.memoizedState.cache)
    }
    return yn(t,e,a)
  }
  function Em(t,e,a) {
    if(t!==null)if(t.memoizedProps!==e.pendingProps)te=!0;
    else {
      if(!bu(t,a)&&(e.flags&128)===0)return te=!1,iS(t,e,a);
      te=(t.flags&131072)!==0
    } else te=!1,wt&&(e.flags&1048576)!==0&&eh(e,ml,e.index);
    switch(e.lanes=0,e.tag) {
      case 16:t: {
        t=e.pendingProps;
        var s=e.elementType,o=s._init;
        if(s=o(s._payload),e.type=s,typeof s=="function")Co(s)?(t=vi(s,t),e.tag=1,e=Sm(null,e,s,t,a)):(e.tag=0,e=du(null,e,s,t,a));
        else {
          if(s!=null) {
            if(o=s.$$typeof,o===$) {
              e.tag=11,e=mm(null,e,s,t,a);
              break t
            } else if(o===I) {
              e.tag=14,e=pm(null,e,s,t,a);
              break t
            }
          }
          throw e=jt(s)||s,Error(r(306,e,""))
        }
      }
      return e;
      case 0:return du(t,e,e.type,e.pendingProps,a);
      case 1:return s=e.type,o=vi(s,e.pendingProps),Sm(t,e,s,o,a);
      case 3:t: {
        if(Ot(e,e.stateNode.containerInfo),t===null)throw Error(r(387));
        s=e.pendingProps;
        var c=e.memoizedState;
        o=c.element,Go(t,e),Wa(e,s,null,a);
        var y=e.memoizedState;
        if(s=y.cache,On(e,Kt,s),s!==c.cache&&Uo(e,[Kt],a,!0),Ja(),s=y.element,c.isDehydrated)if(c= {
          element:s,isDehydrated:!1,cache:y.cache
        },e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256) {
          e=xm(t,e,s,a);
          break t
        } else if(s!==o) {
          o=Ve(Error(r(424)),e),Ya(o),e=xm(t,e,s,a);
          break t
        } else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ht=Pe(t.firstChild),fe=e,wt=!0,di=null,Ze=!0,a=im(e,null,s,a),e.child=a; a; )a.flags=a.flags&-3|4096,a=a.sibling;
        else {
          if(Pa(),s===o) {
            e=yn(t,e,a);
            break t
          }
          ie(t,e,s,a)
        }
        e=e.child
      }
      return e;
      case 26:return Nl(t,e),t===null?(a=Dp(e.type,null,e.pendingProps,null))?e.memoizedState=a:wt||(a=e.type,t=e.pendingProps,s=Zl(at.current).createElement(a),s[oe]=e,s[pe]=t,se(s,a,t),It(s),e.stateNode=s):e.memoizedState=Dp(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;
      case 27:return Vi(e),t===null&&wt&&(s=e.stateNode=Mp(e.type,e.pendingProps,at.current),fe=e,Ze=!0,o=Ht,$n(e.type)?(Iu=o,Ht=Pe(s.firstChild)):Ht=o),ie(t,e,e.pendingProps.children,a),Nl(t,e),t===null&&(e.flags|=4194304),e.child;
      case 5:return t===null&&wt&&((o=s=Ht)&&(s=zS(s,e.type,e.pendingProps,Ze),s!==null?(e.stateNode=s,fe=e,Ht=Pe(s.firstChild),Ze=!1,o=!0):o=!1),o||hi(e)),Vi(e),o=e.type,c=e.pendingProps,y=t!==null?t.memoizedProps:null,s=c.children,Zu(o,c)?s=null:y!==null&&Zu(o,y)&&(e.flags|=32),e.memoizedState!==null&&(o=Ko(t,e,Z1,null,null,a),Ss._currentValue=o),Nl(t,e),ie(t,e,s,a),e.child;
      case 6:return t===null&&wt&&((t=a=Ht)&&(a=VS(a,e.pendingProps,Ze),a!==null?(e.stateNode=a,fe=e,Ht=null,t=!0):t=!1),t||hi(e)),null;
      case 13:return Tm(t,e,a);
      case 4:return Ot(e,e.stateNode.containerInfo),s=e.pendingProps,t===null?e.child=aa(e,null,s,a):ie(t,e,s,a),e.child;
      case 11:return mm(t,e,e.type,e.pendingProps,a);
      case 7:return ie(t,e,e.pendingProps,a),e.child;
      case 8:return ie(t,e,e.pendingProps.children,a),e.child;
      case 12:return ie(t,e,e.pendingProps.children,a),e.child;
      case 10:return s=e.pendingProps,On(e,e.type,s.value),ie(t,e,s.children,a),e.child;
      case 9:return o=e.type._context,s=e.pendingProps.children,pi(e),o=ue(o),s=s(o),e.flags|=1,ie(t,e,s,a),e.child;
      case 14:return pm(t,e,e.type,e.pendingProps,a);
      case 15:return ym(t,e,e.type,e.pendingProps,a);
      case 19:return wm(t,e,a);
      case 31:return s=e.pendingProps,a=e.mode,s= {
        mode:s.mode,children:s.children
      },t===null?(a=jl(s,a),a.ref=e.ref,e.child=a,a.return=e,e=a):(a=un(t.child,s),a.ref=e.ref,e.child=a,a.return=e,e=a),e;
      case 22:return gm(t,e,a);
      case 24:return pi(e),s=ue(Kt),t===null?(o=ko(),o===null&&(o=Ut,c=Lo(),o.pooledCache=c,c.refCount++,c!==null&&(o.pooledCacheLanes|=a),o=c),e.memoizedState= {
        parent:s,cache:o
      },qo(e),On(e,Kt,o)):((t.lanes&a)!==0&&(Go(t,e),Wa(e,null,null,a),Ja()),o=t.memoizedState,c=e.memoizedState,o.parent!==s?(o= {
        parent:s,cache:s
      },e.memoizedState=o,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=o),On(e,Kt,s)):(s=c.cache,On(e,Kt,s),s!==o.cache&&Uo(e,[Kt],a,!0))),ie(t,e,e.pendingProps.children,a),e.child;
      case 29:throw e.pendingProps
    }
    throw Error(r(156,e.tag))
  }
  function gn(t) {
    t.flags|=4
  }
  function Mm(t,e) {
    if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;
    else if(t.flags|=16777216,!Np(e)) {
      if(e=Ue.current,e!==null&&((Tt&4194048)===Tt?Fe!==null:(Tt&62914560)!==Tt&&(Tt&536870912)===0||e!==Fe))throw Za=Ho,uh;
      t.flags|=8192
    }
  }
  function Ul(t,e) {
    e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?ad():536870912,t.lanes|=e,oa|=e)
  }
  function ss(t,e) {
    if(!wt)switch(t.tailMode) {
      case"hidden":e=t.tail;
      for(var a=null; e!==null; )e.alternate!==null&&(a=e),e=e.sibling;
      a===null?t.tail=null:a.sibling=null;
      break;
      case"collapsed":a=t.tail;
      for(var s=null; a!==null; )a.alternate!==null&&(s=a),a=a.sibling;
      s===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null
    }
  }
  function kt(t) {
    var e=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;
    if(e)for(var o=t.child; o!==null; )a|=o.lanes|o.childLanes,s|=o.subtreeFlags&65011712,s|=o.flags&65011712,o.return=t,o=o.sibling;
    else for(o=t.child; o!==null; )a|=o.lanes|o.childLanes,s|=o.subtreeFlags,s|=o.flags,o.return=t,o=o.sibling;
    return t.subtreeFlags|=s,t.childLanes=a,e
  }
  function aS(t,e,a) {
    var s=e.pendingProps;
    switch(Vo(e),e.tag) {
      case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return kt(e),null;
      case 1:return kt(e),null;
      case 3:return a=e.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),e.memoizedState.cache!==s&&(e.flags|=2048),hn(Kt),zt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Ga(e)?gn(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,ah())),kt(e),null;
      case 26:return a=e.memoizedState,t===null?(gn(e),a!==null?(kt(e),Mm(e,a)):(kt(e),e.flags&=-16777217)):a?a!==t.memoizedState?(gn(e),kt(e),Mm(e,a)):(kt(e),e.flags&=-16777217):(t.memoizedProps!==s&&gn(e),kt(e),e.flags&=-16777217),null;
      case 27:ln(e),a=at.current;
      var o=e.type;
      if(t!==null&&e.stateNode!=null)t.memoizedProps!==s&&gn(e);
      else {
        if(!s) {
          if(e.stateNode===null)throw Error(r(166));
          return kt(e),null
        }
        t=st.current,Ga(e)?nh(e):(t=Mp(o,s,a),e.stateNode=t,gn(e))
      }
      return kt(e),null;
      case 5:if(ln(e),a=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==s&&gn(e);
      else {
        if(!s) {
          if(e.stateNode===null)throw Error(r(166));
          return kt(e),null
        }
        if(t=st.current,Ga(e))nh(e);
        else {
          switch(o=Zl(at.current),t) {
            case 1:t=o.createElementNS("http://www.w3.org/2000/svg",a);
            break;
            case 2:t=o.createElementNS("http://www.w3.org/1998/Math/MathML",a);
            break;
            default:switch(a) {
              case"svg":t=o.createElementNS("http://www.w3.org/2000/svg",a);
              break;
              case"math":t=o.createElementNS("http://www.w3.org/1998/Math/MathML",a);
              break;
              case"script":t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild);
              break;
              case"select":t=typeof s.is=="string"?o.createElement("select", {
                is:s.is
              }):o.createElement("select"),s.multiple?t.multiple=!0:s.size&&(t.size=s.size);
              break;
              default:t=typeof s.is=="string"?o.createElement(a, {
                is:s.is
              }):o.createElement(a)
            }
          }
          t[oe]=e,t[pe]=s;
          t:for(o=e.child; o!==null; ) {
            if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);
            else if(o.tag!==4&&o.tag!==27&&o.child!==null) {
              o.child.return=o,o=o.child;
              continue
            }
            if(o===e)break t;
            for(; o.sibling===null; ) {
              if(o.return===null||o.return===e)break t;
              o=o.return
            }
            o.sibling.return=o.return,o=o.sibling
          }
          e.stateNode=t;
          t:switch(se(t,a,s),a) {
            case"button":case"input":case"select":case"textarea":t=!!s.autoFocus;
            break t;
            case"img":t=!0;
            break t;
            default:t=!1
          }
          t&&gn(e)
        }
      }
      return kt(e),e.flags&=-16777217,null;
      case 6:if(t&&e.stateNode!=null)t.memoizedProps!==s&&gn(e);
      else {
        if(typeof s!="string"&&e.stateNode===null)throw Error(r(166));
        if(t=at.current,Ga(e)) {
          if(t=e.stateNode,a=e.memoizedProps,s=null,o=fe,o!==null)switch(o.tag) {
            case 27:case 5:s=o.memoizedProps
          }
          t[oe]=e,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||bp(t.nodeValue,a)),t||hi(e)
        } else t=Zl(t).createTextNode(s),t[oe]=e,e.stateNode=t
      }
      return kt(e),null;
      case 13:if(s=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null) {
        if(o=Ga(e),s!==null&&s.dehydrated!==null) {
          if(t===null) {
            if(!o)throw Error(r(318));
            if(o=e.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(r(317));
            o[oe]=e
          } else Pa(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;
          kt(e),o=!1
        } else o=ah(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=o),o=!0;
        if(!o)return e.flags&256?(pn(e),e):(pn(e),null)
      }
      if(pn(e),(e.flags&128)!==0)return e.lanes=a,e;
      if(a=s!==null,t=t!==null&&t.memoizedState!==null,a) {
        s=e.child,o=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(o=s.alternate.memoizedState.cachePool.pool);
        var c=null;
        s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==o&&(s.flags|=2048)
      }
      return a!==t&&a&&(e.child.flags|=8192),Ul(e,e.updateQueue),kt(e),null;
      case 4:return zt(),t===null&&Yu(e.stateNode.containerInfo),kt(e),null;
      case 10:return hn(e.type),kt(e),null;
      case 19:if(F(Zt),o=e.memoizedState,o===null)return kt(e),null;
      if(s=(e.flags&128)!==0,c=o.rendering,c===null)if(s)ss(o,!1);
      else {
        if(qt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child; t!==null; ) {
          if(c=zl(t),c!==null) {
            for(e.flags|=128,ss(o,!1),t=c.updateQueue,e.updateQueue=t,Ul(e,t),e.subtreeFlags=0,t=a,a=e.child; a!==null; )th(a,t),a=a.sibling;
            return Z(Zt,Zt.current&1|2),e.child
          }
          t=t.sibling
        }
        o.tail!==null&&Ke()>kl&&(e.flags|=128,s=!0,ss(o,!1),e.lanes=4194304)
      } else {
        if(!s)if(t=zl(c),t!==null) {
          if(e.flags|=128,s=!0,t=t.updateQueue,e.updateQueue=t,Ul(e,t),ss(o,!0),o.tail===null&&o.tailMode==="hidden"&&!c.alternate&&!wt)return kt(e),null
        } else 2*Ke()-o.renderingStartTime>kl&&a!==536870912&&(e.flags|=128,s=!0,ss(o,!1),e.lanes=4194304);
        o.isBackwards?(c.sibling=e.child,e.child=c):(t=o.last,t!==null?t.sibling=c:e.child=c,o.last=c)
      }
      return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=Ke(),e.sibling=null,t=Zt.current,Z(Zt,s?t&1|2:t&1),e):(kt(e),null);
      case 22:case 23:return pn(e),Xo(),s=e.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(e.flags|=8192):s&&(e.flags|=8192),s?(a&536870912)!==0&&(e.flags&128)===0&&(kt(e),e.subtreeFlags&6&&(e.flags|=8192)):kt(e),a=e.updateQueue,a!==null&&Ul(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(s=e.memoizedState.cachePool.pool),s!==a&&(e.flags|=2048),t!==null&&F(yi),null;
      case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),hn(Kt),kt(e),null;
      case 25:return null;
      case 30:return null
    }
    throw Error(r(156,e.tag))
  }
  function sS(t,e) {
    switch(Vo(e),e.tag) {
      case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;
      case 3:return hn(Kt),zt(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;
      case 26:case 27:case 5:return ln(e),null;
      case 13:if(pn(e),t=e.memoizedState,t!==null&&t.dehydrated!==null) {
        if(e.alternate===null)throw Error(r(340));
        Pa()
      }
      return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;
      case 19:return F(Zt),null;
      case 4:return zt(),null;
      case 10:return hn(e.type),null;
      case 22:case 23:return pn(e),Xo(),t!==null&&F(yi),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;
      case 24:return hn(Kt),null;
      case 25:return null;
      default:return null
    }
  }
  function Rm(t,e) {
    switch(Vo(e),e.tag) {
      case 3:hn(Kt),zt();
      break;
      case 26:case 27:case 5:ln(e);
      break;
      case 4:zt();
      break;
      case 13:pn(e);
      break;
      case 19:F(Zt);
      break;
      case 10:hn(e.type);
      break;
      case 22:case 23:pn(e),Xo(),t!==null&&F(yi);
      break;
      case 24:hn(Kt)
    }
  }
  function ls(t,e) {
    try {
      var a=e.updateQueue,s=a!==null?a.lastEffect:null;
      if(s!==null) {
        var o=s.next;
        a=o;
        do {
          if((a.tag&t)===t) {
            s=void 0;
            var c=a.create,y=a.inst;
            s=c(),y.destroy=s
          }
          a=a.next
        } while(a!==o)
      }
    } catch(v) {
      Vt(e,e.return,v)
    }
  }
  function Ln(t,e,a) {
    try {
      var s=e.updateQueue,o=s!==null?s.lastEffect:null;
      if(o!==null) {
        var c=o.next;
        s=c;
        do {
          if((s.tag&t)===t) {
            var y=s.inst,v=y.destroy;
            if(v!==void 0) {
              y.destroy=void 0,o=e;
              var A=a,O=v;
              try {
                O()
              } catch(k) {
                Vt(o,A,k)
              }
            }
          }
          s=s.next
        } while(s!==c)
      }
    } catch(k) {
      Vt(e,e.return,k)
    }
  }
  function Cm(t) {
    var e=t.updateQueue;
    if(e!==null) {
      var a=t.stateNode;
      try {
        ph(e,a)
      } catch(s) {
        Vt(t,t.return,s)
      }
    }
  }
  function Dm(t,e,a) {
    a.props=vi(t.type,t.memoizedProps),a.state=t.memoizedState;
    try {
      a.componentWillUnmount()
    } catch(s) {
      Vt(t,e,s)
    }
  }
  function rs(t,e) {
    try {
      var a=t.ref;
      if(a!==null) {
        switch(t.tag) {
          case 26:case 27:case 5:var s=t.stateNode;
          break;
          case 30:s=t.stateNode;
          break;
          default:s=t.stateNode
        }
        typeof a=="function"?t.refCleanup=a(s):a.current=s
      }
    } catch(o) {
      Vt(t,e,o)
    }
  }
  function Je(t,e) {
    var a=t.ref,s=t.refCleanup;
    if(a!==null)if(typeof s=="function")try {
      s()
    } catch(o) {
      Vt(t,e,o)
    } finally {
      t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)
    } else if(typeof a=="function")try {
      a(null)
    } catch(o) {
      Vt(t,e,o)
    } else a.current=null
  }
  function Om(t) {
    var e=t.type,a=t.memoizedProps,s=t.stateNode;
    try {
      t:switch(e) {
        case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();
        break t;
        case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)
      }
    } catch(o) {
      Vt(t,t.return,o)
    }
  }
  function Su(t,e,a) {
    try {
      var s=t.stateNode;
      MS(s,t.type,a,e),s[pe]=e
    } catch(o) {
      Vt(t,t.return,o)
    }
  }
  function zm(t) {
    return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&$n(t.type)||t.tag===4
  }
  function xu(t) {
    t:for(; ; ) {
      for(; t.sibling===null; ) {
        if(t.return===null||zm(t.return))return null;
        t=t.return
      }
      for(t.sibling.return=t.return,t=t.sibling; t.tag!==5&&t.tag!==6&&t.tag!==18; ) {
        if(t.tag===27&&$n(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;
        t.child.return=t,t=t.child
      }
      if(!(t.flags&2))return t.stateNode
    }
  }
  function Tu(t,e,a) {
    var s=t.tag;
    if(s===5||s===6)t=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(t),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=Kl));
    else if(s!==4&&(s===27&&$n(t.type)&&(a=t.stateNode,e=null),t=t.child,t!==null))for(Tu(t,e,a),t=t.sibling; t!==null; )Tu(t,e,a),t=t.sibling
  }
  function Ll(t,e,a) {
    var s=t.tag;
    if(s===5||s===6)t=t.stateNode,e?a.insertBefore(t,e):a.appendChild(t);
    else if(s!==4&&(s===27&&$n(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Ll(t,e,a),t=t.sibling; t!==null; )Ll(t,e,a),t=t.sibling
  }
  function Vm(t) {
    var e=t.stateNode,a=t.memoizedProps;
    try {
      for(var s=t.type,o=e.attributes; o.length; )e.removeAttributeNode(o[0]);
      se(e,s,a),e[oe]=t,e[pe]=a
    } catch(c) {
      Vt(t,t.return,c)
    }
  }
  var vn=!1,Yt=!1,Au=!1,_m=typeof WeakSet=="function"?WeakSet:Set,ee=null;
  function lS(t,e) {
    if(t=t.containerInfo,Qu=er,t=Yd(t),xo(t)) {
      if("selectionStart"in t)var a= {
        start:t.selectionStart,end:t.selectionEnd
      };
      else t: {
        a=(a=t.ownerDocument)&&a.defaultView||window;
        var s=a.getSelection&&a.getSelection();
        if(s&&s.rangeCount!==0) {
          a=s.anchorNode;
          var o=s.anchorOffset,c=s.focusNode;
          s=s.focusOffset;
          try {
            a.nodeType,c.nodeType
          } catch {
            a=null;
            break t
          }
          var y=0,v=-1,A=-1,O=0,k=0,P=t,V=null;
          e:for(; ; ) {
            for(var j; P!==a||o!==0&&P.nodeType!==3||(v=y+o),P!==c||s!==0&&P.nodeType!==3||(A=y+s),P.nodeType===3&&(y+=P.nodeValue.length),(j=P.firstChild)!==null; )V=P,P=j;
            for(; ; ) {
              if(P===t)break e;
              if(V===a&&++O===o&&(v=y),V===c&&++k===s&&(A=y),(j=P.nextSibling)!==null)break;
              P=V,V=P.parentNode
            }
            P=j
          }
          a=v===-1||A===-1?null: {
            start:v,end:A
          }
        } else a=null
      }
      a=a|| {
        start:0,end:0
      }
    } else a=null;
    for(Ku= {
      focusedElem:t,selectionRange:a
    },er=!1,ee=e; ee!==null; )if(e=ee,t=e.child,(e.subtreeFlags&1024)!==0&&t!==null)t.return=e,ee=t;
    else for(; ee!==null; ) {
      switch(e=ee,c=e.alternate,t=e.flags,e.tag) {
        case 0:break;
        case 11:case 15:break;
        case 1:if((t&1024)!==0&&c!==null) {
          t=void 0,a=e,o=c.memoizedProps,c=c.memoizedState,s=a.stateNode;
          try {
            var dt=vi(a.type,o,a.elementType===a.type);
            t=s.getSnapshotBeforeUpdate(dt,c),s.__reactInternalSnapshotBeforeUpdate=t
          } catch(ut) {
            Vt(a,a.return,ut)
          }
        }
        break;
        case 3:if((t&1024)!==0) {
          if(t=e.stateNode.containerInfo,a=t.nodeType,a===9)Ju(t);
          else if(a===1)switch(t.nodeName) {
            case"HEAD":case"HTML":case"BODY":Ju(t);
            break;
            default:t.textContent=""
          }
        }
        break;
        case 5:case 26:case 27:case 6:case 4:case 17:break;
        default:if((t&1024)!==0)throw Error(r(163))
      }
      if(t=e.sibling,t!==null) {
        t.return=e.return,ee=t;
        break
      }
      ee=e.return
    }
  }
  function Nm(t,e,a) {
    var s=a.flags;
    switch(a.tag) {
      case 0:case 11:case 15:Bn(t,a),s&4&&ls(5,a);
      break;
      case 1:if(Bn(t,a),s&4)if(t=a.stateNode,e===null)try {
        t.componentDidMount()
      } catch(y) {
        Vt(a,a.return,y)
      } else {
        var o=vi(a.type,e.memoizedProps);
        e=e.memoizedState;
        try {
          t.componentDidUpdate(o,e,t.__reactInternalSnapshotBeforeUpdate)
        } catch(y) {
          Vt(a,a.return,y)
        }
      }
      s&64&&Cm(a),s&512&&rs(a,a.return);
      break;
      case 3:if(Bn(t,a),s&64&&(t=a.updateQueue,t!==null)) {
        if(e=null,a.child!==null)switch(a.child.tag) {
          case 27:case 5:e=a.child.stateNode;
          break;
          case 1:e=a.child.stateNode
        }
        try {
          ph(t,e)
        } catch(y) {
          Vt(a,a.return,y)
        }
      }
      break;
      case 27:e===null&&s&4&&Vm(a);
      case 26:case 5:Bn(t,a),e===null&&s&4&&Om(a),s&512&&rs(a,a.return);
      break;
      case 12:Bn(t,a);
      break;
      case 13:Bn(t,a),s&4&&Lm(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=pS.bind(null,a),_S(t,a))));
      break;
      case 22:if(s=a.memoizedState!==null||vn,!s) {
        e=e!==null&&e.memoizedState!==null||Yt,o=vn;
        var c=Yt;
        vn=s,(Yt=e)&&!c?kn(t,a,(a.subtreeFlags&8772)!==0):Bn(t,a),vn=o,Yt=c
      }
      break;
      case 30:break;
      default:Bn(t,a)
    }
  }
  function jm(t) {
    var e=t.alternate;
    e!==null&&(t.alternate=null,jm(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&eo(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null
  }
  var Bt=null,ve=!1;
  function bn(t,e,a) {
    for(a=a.child; a!==null; )Um(t,e,a),a=a.sibling
  }
  function Um(t,e,a) {
    if(Se&&typeof Se.onCommitFiberUnmount=="function")try {
      Se.onCommitFiberUnmount(Ca,a)
    } catch{}switch(a.tag) {
      case 26:Yt||Je(a,e),bn(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));
      break;
      case 27:Yt||Je(a,e);
      var s=Bt,o=ve;
      $n(a.type)&&(Bt=a.stateNode,ve=!1),bn(t,e,a),ys(a.stateNode),Bt=s,ve=o;
      break;
      case 5:Yt||Je(a,e);
      case 6:if(s=Bt,o=ve,Bt=null,bn(t,e,a),Bt=s,ve=o,Bt!==null)if(ve)try {
        (Bt.nodeType===9?Bt.body:Bt.nodeName==="HTML"?Bt.ownerDocument.body:Bt).removeChild(a.stateNode)
      } catch(c) {
        Vt(a,e,c)
      } else try {
        Bt.removeChild(a.stateNode)
      } catch(c) {
        Vt(a,e,c)
      }
      break;
      case 18:Bt!==null&&(ve?(t=Bt,wp(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),ws(t)):wp(Bt,a.stateNode));
      break;
      case 4:s=Bt,o=ve,Bt=a.stateNode.containerInfo,ve=!0,bn(t,e,a),Bt=s,ve=o;
      break;
      case 0:case 11:case 14:case 15:Yt||Ln(2,a,e),Yt||Ln(4,a,e),bn(t,e,a);
      break;
      case 1:Yt||(Je(a,e),s=a.stateNode,typeof s.componentWillUnmount=="function"&&Dm(a,e,s)),bn(t,e,a);
      break;
      case 21:bn(t,e,a);
      break;
      case 22:Yt=(s=Yt)||a.memoizedState!==null,bn(t,e,a),Yt=s;
      break;
      default:bn(t,e,a)
    }
  }
  function Lm(t,e) {
    if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try {
      ws(t)
    } catch(a) {
      Vt(e,e.return,a)
    }
  }
  function rS(t) {
    switch(t.tag) {
      case 13:case 19:var e=t.stateNode;
      return e===null&&(e=t.stateNode=new _m),e;
      case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new _m),e;
      default:throw Error(r(435,t.tag))
    }
  }
  function wu(t,e) {
    var a=rS(t);
    e.forEach(function(s) {
      var o=yS.bind(null,t,s);
      a.has(s)||(a.add(s),s.then(o,o))
    })
  }
  function we(t,e) {
    var a=e.deletions;
    if(a!==null)for(var s=0; s<a.length; s++) {
      var o=a[s],c=t,y=e,v=y;
      t:for(; v!==null; ) {
        switch(v.tag) {
          case 27:if($n(v.type)) {
            Bt=v.stateNode,ve=!1;
            break t
          }
          break;
          case 5:Bt=v.stateNode,ve=!1;
          break t;
          case 3:case 4:Bt=v.stateNode.containerInfo,ve=!0;
          break t
        }
        v=v.return
      }
      if(Bt===null)throw Error(r(160));
      Um(c,y,o),Bt=null,ve=!1,c=o.alternate,c!==null&&(c.return=null),o.return=null
    }
    if(e.subtreeFlags&13878)for(e=e.child; e!==null; )Bm(e,t),e=e.sibling
  }
  var Ge=null;
  function Bm(t,e) {
    var a=t.alternate,s=t.flags;
    switch(t.tag) {
      case 0:case 11:case 14:case 15:we(e,t),Ee(t),s&4&&(Ln(3,t,t.return),ls(3,t),Ln(5,t,t.return));
      break;
      case 1:we(e,t),Ee(t),s&512&&(Yt||a===null||Je(a,a.return)),s&64&&vn&&(t=t.updateQueue,t!==null&&(s=t.callbacks,s!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?s:a.concat(s))));
      break;
      case 26:var o=Ge;
      if(we(e,t),Ee(t),s&512&&(Yt||a===null||Je(a,a.return)),s&4) {
        var c=a!==null?a.memoizedState:null;
        if(s=t.memoizedState,a===null)if(s===null)if(t.stateNode===null) {
          t: {
            s=t.type,a=t.memoizedProps,o=o.ownerDocument||o;
            e:switch(s) {
              case"title":c=o.getElementsByTagName("title")[0],(!c||c[za]||c[oe]||c.namespaceURI==="http://www.w3.org/2000/svg"||c.hasAttribute("itemprop"))&&(c=o.createElement(s),o.head.insertBefore(c,o.querySelector("head > title"))),se(c,s,a),c[oe]=t,It(c),s=c;
              break t;
              case"link":var y=Vp("link","href",o).get(s+(a.href||""));
              if(y) {
                for(var v=0; v<y.length; v++)if(c=y[v],c.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&c.getAttribute("rel")===(a.rel==null?null:a.rel)&&c.getAttribute("title")===(a.title==null?null:a.title)&&c.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)) {
                  y.splice(v,1);
                  break e
                }
              }
              c=o.createElement(s),se(c,s,a),o.head.appendChild(c);
              break;
              case"meta":if(y=Vp("meta","content",o).get(s+(a.content||""))) {
                for(v=0; v<y.length; v++)if(c=y[v],c.getAttribute("content")===(a.content==null?null:""+a.content)&&c.getAttribute("name")===(a.name==null?null:a.name)&&c.getAttribute("property")===(a.property==null?null:a.property)&&c.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&c.getAttribute("charset")===(a.charSet==null?null:a.charSet)) {
                  y.splice(v,1);
                  break e
                }
              }
              c=o.createElement(s),se(c,s,a),o.head.appendChild(c);
              break;
              default:throw Error(r(468,s))
            }
            c[oe]=t,It(c),s=c
          }
          t.stateNode=s
        } else _p(o,t.type,t.stateNode);
        else t.stateNode=zp(o,s,t.memoizedProps);
        else c!==s?(c===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):c.count--,s===null?_p(o,t.type,t.stateNode):zp(o,s,t.memoizedProps)):s===null&&t.stateNode!==null&&Su(t,t.memoizedProps,a.memoizedProps)
      }
      break;
      case 27:we(e,t),Ee(t),s&512&&(Yt||a===null||Je(a,a.return)),a!==null&&s&4&&Su(t,t.memoizedProps,a.memoizedProps);
      break;
      case 5:if(we(e,t),Ee(t),s&512&&(Yt||a===null||Je(a,a.return)),t.flags&32) {
        o=t.stateNode;
        try {
          Hi(o,"")
        } catch(j) {
          Vt(t,t.return,j)
        }
      }
      s&4&&t.stateNode!=null&&(o=t.memoizedProps,Su(t,o,a!==null?a.memoizedProps:o)),s&1024&&(Au=!0);
      break;
      case 6:if(we(e,t),Ee(t),s&4) {
        if(t.stateNode===null)throw Error(r(162));
        s=t.memoizedProps,a=t.stateNode;
        try {
          a.nodeValue=s
        } catch(j) {
          Vt(t,t.return,j)
        }
      }
      break;
      case 3:if(Wl=null,o=Ge,Ge=Fl(e.containerInfo),we(e,t),Ge=o,Ee(t),s&4&&a!==null&&a.memoizedState.isDehydrated)try {
        ws(e.containerInfo)
      } catch(j) {
        Vt(t,t.return,j)
      }
      Au&&(Au=!1,km(t));
      break;
      case 4:s=Ge,Ge=Fl(t.stateNode.containerInfo),we(e,t),Ee(t),Ge=s;
      break;
      case 12:we(e,t),Ee(t);
      break;
      case 13:we(e,t),Ee(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Ou=Ke()),s&4&&(s=t.updateQueue,s!==null&&(t.updateQueue=null,wu(t,s)));
      break;
      case 22:o=t.memoizedState!==null;
      var A=a!==null&&a.memoizedState!==null,O=vn,k=Yt;
      if(vn=O||o,Yt=k||A,we(e,t),Yt=k,vn=O,Ee(t),s&8192)t:for(e=t.stateNode,e._visibility=o?e._visibility&-2:e._visibility|1,o&&(a===null||A||vn||Yt||bi(t)),a=null,e=t; ; ) {
        if(e.tag===5||e.tag===26) {
          if(a===null) {
            A=a=e;
            try {
              if(c=A.stateNode,o)y=c.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none";
              else {
                v=A.stateNode;
                var P=A.memoizedProps.style,V=P!=null&&P.hasOwnProperty("display")?P.display:null;
                v.style.display=V==null||typeof V=="boolean"?"":(""+V).trim()
              }
            } catch(j) {
              Vt(A,A.return,j)
            }
          }
        } else if(e.tag===6) {
          if(a===null) {
            A=e;
            try {
              A.stateNode.nodeValue=o?"":A.memoizedProps
            } catch(j) {
              Vt(A,A.return,j)
            }
          }
        } else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null) {
          e.child.return=e,e=e.child;
          continue
        }
        if(e===t)break t;
        for(; e.sibling===null; ) {
          if(e.return===null||e.return===t)break t;
          a===e&&(a=null),e=e.return
        }
        a===e&&(a=null),e.sibling.return=e.return,e=e.sibling
      }
      s&4&&(s=t.updateQueue,s!==null&&(a=s.retryQueue,a!==null&&(s.retryQueue=null,wu(t,a))));
      break;
      case 19:we(e,t),Ee(t),s&4&&(s=t.updateQueue,s!==null&&(t.updateQueue=null,wu(t,s)));
      break;
      case 30:break;
      case 21:break;
      default:we(e,t),Ee(t)
    }
  }
  function Ee(t) {
    var e=t.flags;
    if(e&2) {
      try {
        for(var a,s=t.return; s!==null; ) {
          if(zm(s)) {
            a=s;
            break
          }
          s=s.return
        }
        if(a==null)throw Error(r(160));
        switch(a.tag) {
          case 27:var o=a.stateNode,c=xu(t);
          Ll(t,c,o);
          break;
          case 5:var y=a.stateNode;
          a.flags&32&&(Hi(y,""),a.flags&=-33);
          var v=xu(t);
          Ll(t,v,y);
          break;
          case 3:case 4:var A=a.stateNode.containerInfo,O=xu(t);
          Tu(t,O,A);
          break;
          default:throw Error(r(161))
        }
      } catch(k) {
        Vt(t,t.return,k)
      }
      t.flags&=-3
    }
    e&4096&&(t.flags&=-4097)
  }
  function km(t) {
    if(t.subtreeFlags&1024)for(t=t.child; t!==null; ) {
      var e=t;
      km(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling
    }
  }
  function Bn(t,e) {
    if(e.subtreeFlags&8772)for(e=e.child; e!==null; )Nm(t,e.alternate,e),e=e.sibling
  }
  function bi(t) {
    for(t=t.child; t!==null; ) {
      var e=t;
      switch(e.tag) {
        case 0:case 11:case 14:case 15:Ln(4,e,e.return),bi(e);
        break;
        case 1:Je(e,e.return);
        var a=e.stateNode;
        typeof a.componentWillUnmount=="function"&&Dm(e,e.return,a),bi(e);
        break;
        case 27:ys(e.stateNode);
        case 26:case 5:Je(e,e.return),bi(e);
        break;
        case 22:e.memoizedState===null&&bi(e);
        break;
        case 30:bi(e);
        break;
        default:bi(e)
      }
      t=t.sibling
    }
  }
  function kn(t,e,a) {
    for(a=a&&(e.subtreeFlags&8772)!==0,e=e.child; e!==null; ) {
      var s=e.alternate,o=t,c=e,y=c.flags;
      switch(c.tag) {
        case 0:case 11:case 15:kn(o,c,a),ls(4,c);
        break;
        case 1:if(kn(o,c,a),s=c,o=s.stateNode,typeof o.componentDidMount=="function")try {
          o.componentDidMount()
        } catch(O) {
          Vt(s,s.return,O)
        }
        if(s=c,o=s.updateQueue,o!==null) {
          var v=s.stateNode;
          try {
            var A=o.shared.hiddenCallbacks;
            if(A!==null)for(o.shared.hiddenCallbacks=null,o=0; o<A.length; o++)mh(A[o],v)
          } catch(O) {
            Vt(s,s.return,O)
          }
        }
        a&&y&64&&Cm(c),rs(c,c.return);
        break;
        case 27:Vm(c);
        case 26:case 5:kn(o,c,a),a&&s===null&&y&4&&Om(c),rs(c,c.return);
        break;
        case 12:kn(o,c,a);
        break;
        case 13:kn(o,c,a),a&&y&4&&Lm(o,c);
        break;
        case 22:c.memoizedState===null&&kn(o,c,a),rs(c,c.return);
        break;
        case 30:break;
        default:kn(o,c,a)
      }
      e=e.sibling
    }
  }
  function Eu(t,e) {
    var a=null;
    t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Xa(a))
  }
  function Mu(t,e) {
    t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Xa(t))
  }
  function We(t,e,a,s) {
    if(e.subtreeFlags&10256)for(e=e.child; e!==null; )Hm(t,e,a,s),e=e.sibling
  }
  function Hm(t,e,a,s) {
    var o=e.flags;
    switch(e.tag) {
      case 0:case 11:case 15:We(t,e,a,s),o&2048&&ls(9,e);
      break;
      case 1:We(t,e,a,s);
      break;
      case 3:We(t,e,a,s),o&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Xa(t)));
      break;
      case 12:if(o&2048) {
        We(t,e,a,s),t=e.stateNode;
        try {
          var c=e.memoizedProps,y=c.id,v=c.onPostCommit;
          typeof v=="function"&&v(y,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)
        } catch(A) {
          Vt(e,e.return,A)
        }
      } else We(t,e,a,s);
      break;
      case 13:We(t,e,a,s);
      break;
      case 23:break;
      case 22:c=e.stateNode,y=e.alternate,e.memoizedState!==null?c._visibility&2?We(t,e,a,s):os(t,e):c._visibility&2?We(t,e,a,s):(c._visibility|=2,sa(t,e,a,s,(e.subtreeFlags&10256)!==0)),o&2048&&Eu(y,e);
      break;
      case 24:We(t,e,a,s),o&2048&&Mu(e.alternate,e);
      break;
      default:We(t,e,a,s)
    }
  }
  function sa(t,e,a,s,o) {
    for(o=o&&(e.subtreeFlags&10256)!==0,e=e.child; e!==null; ) {
      var c=t,y=e,v=a,A=s,O=y.flags;
      switch(y.tag) {
        case 0:case 11:case 15:sa(c,y,v,A,o),ls(8,y);
        break;
        case 23:break;
        case 22:var k=y.stateNode;
        y.memoizedState!==null?k._visibility&2?sa(c,y,v,A,o):os(c,y):(k._visibility|=2,sa(c,y,v,A,o)),o&&O&2048&&Eu(y.alternate,y);
        break;
        case 24:sa(c,y,v,A,o),o&&O&2048&&Mu(y.alternate,y);
        break;
        default:sa(c,y,v,A,o)
      }
      e=e.sibling
    }
  }
  function os(t,e) {
    if(e.subtreeFlags&10256)for(e=e.child; e!==null; ) {
      var a=t,s=e,o=s.flags;
      switch(s.tag) {
        case 22:os(a,s),o&2048&&Eu(s.alternate,s);
        break;
        case 24:os(a,s),o&2048&&Mu(s.alternate,s);
        break;
        default:os(a,s)
      }
      e=e.sibling
    }
  }
  var us=8192;
  function la(t) {
    if(t.subtreeFlags&us)for(t=t.child; t!==null; )qm(t),t=t.sibling
  }
  function qm(t) {
    switch(t.tag) {
      case 26:la(t),t.flags&us&&t.memoizedState!==null&&XS(Ge,t.memoizedState,t.memoizedProps);
      break;
      case 5:la(t);
      break;
      case 3:case 4:var e=Ge;
      Ge=Fl(t.stateNode.containerInfo),la(t),Ge=e;
      break;
      case 22:t.memoizedState===null&&(e=t.alternate,e!==null&&e.memoizedState!==null?(e=us,us=16777216,la(t),us=e):la(t));
      break;
      default:la(t)
    }
  }
  function Gm(t) {
    var e=t.alternate;
    if(e!==null&&(t=e.child,t!==null)) {
      e.child=null;
      do e=t.sibling,t.sibling=null,t=e;
      while(t!==null)
    }
  }
  function cs(t) {
    var e=t.deletions;
    if((t.flags&16)!==0) {
      if(e!==null)for(var a=0; a<e.length; a++) {
        var s=e[a];
        ee=s,Ym(s,t)
      }
      Gm(t)
    }
    if(t.subtreeFlags&10256)for(t=t.child; t!==null; )Pm(t),t=t.sibling
  }
  function Pm(t) {
    switch(t.tag) {
      case 0:case 11:case 15:cs(t),t.flags&2048&&Ln(9,t,t.return);
      break;
      case 3:cs(t);
      break;
      case 12:cs(t);
      break;
      case 22:var e=t.stateNode;
      t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Bl(t)):cs(t);
      break;
      default:cs(t)
    }
  }
  function Bl(t) {
    var e=t.deletions;
    if((t.flags&16)!==0) {
      if(e!==null)for(var a=0; a<e.length; a++) {
        var s=e[a];
        ee=s,Ym(s,t)
      }
      Gm(t)
    }
    for(t=t.child; t!==null; ) {
      switch(e=t,e.tag) {
        case 0:case 11:case 15:Ln(8,e,e.return),Bl(e);
        break;
        case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,Bl(e));
        break;
        default:Bl(e)
      }
      t=t.sibling
    }
  }
  function Ym(t,e) {
    for(; ee!==null; ) {
      var a=ee;
      switch(a.tag) {
        case 0:case 11:case 15:Ln(8,a,e);
        break;
        case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null) {
          var s=a.memoizedState.cachePool.pool;
          s!=null&&s.refCount++
        }
        break;
        case 24:Xa(a.memoizedState.cache)
      }
      if(s=a.child,s!==null)s.return=a,ee=s;
      else t:for(a=t; ee!==null; ) {
        s=ee;
        var o=s.sibling,c=s.return;
        if(jm(s),s===a) {
          ee=null;
          break t
        }
        if(o!==null) {
          o.return=c,ee=o;
          break t
        }
        ee=c
      }
    }
  }
  var oS= {
    getCacheForType:function(t) {
      var e=ue(Kt),a=e.data.get(t);
      return a===void 0&&(a=t(),e.data.set(t,a)),a
    }
  },uS=typeof WeakMap=="function"?WeakMap:Map,Et=0,Ut=null,bt=null,Tt=0,Mt=0,Me=null,Hn=!1,ra=!1,Ru=!1,Sn=0,qt=0,qn=0,Si=0,Cu=0,Le=0,oa=0,fs=null,be=null,Du=!1,Ou=0,kl=1/0,Hl=null,Gn=null,ae=0,Pn=null,ua=null,ca=0,zu=0,Vu=null,$m=null,ds=0,_u=null;
  function Re() {
    if((Et&2)!==0&&Tt!==0)return Tt&-Tt;
    if(N.T!==null) {
      var t=Ji;
      return t!==0?t:Hu()
    }
    return rd()
  }
  function Xm() {
    Le===0&&(Le=(Tt&536870912)===0||wt?id():536870912);
    var t=Ue.current;
    return t!==null&&(t.flags|=32),Le
  }
  function Ce(t,e,a) {
    (t===Ut&&(Mt===2||Mt===9)||t.cancelPendingCommit!==null)&&(fa(t,0),Yn(t,Tt,Le,!1)),Oa(t,a),((Et&2)===0||t!==Ut)&&(t===Ut&&((Et&2)===0&&(Si|=a),qt===4&&Yn(t,Tt,Le,!1)),Ie(t))
  }
  function Qm(t,e,a) {
    if((Et&6)!==0)throw Error(r(327));
    var s=!a&&(e&124)===0&&(e&t.expiredLanes)===0||Da(t,e),o=s?dS(t,e):Uu(t,e,!0),c=s;
    do {
      if(o===0) {
        ra&&!s&&Yn(t,e,0,!1);
        break
      } else {
        if(a=t.current.alternate,c&&!cS(a)) {
          o=Uu(t,e,!1),c=!1;
          continue
        }
        if(o===2) {
          if(c=e,t.errorRecoveryDisabledLanes&c)var y=0;
          else y=t.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;
          if(y!==0) {
            e=y;
            t: {
              var v=t;
              o=fs;
              var A=v.current.memoizedState.isDehydrated;
              if(A&&(fa(v,y).flags|=256),y=Uu(v,y,!1),y!==2) {
                if(Ru&&!A) {
                  v.errorRecoveryDisabledLanes|=c,Si|=c,o=4;
                  break t
                }
                c=be,be=o,c!==null&&(be===null?be=c:be.push.apply(be,c))
              }
              o=y
            }
            if(c=!1,o!==2)continue
          }
        }
        if(o===1) {
          fa(t,0),Yn(t,e,0,!0);
          break
        }
        t: {
          switch(s=t,c=o,c) {
            case 0:case 1:throw Error(r(345));
            case 4:if((e&4194048)!==e)break;
            case 6:Yn(s,e,Le,!Hn);
            break t;
            case 2:be=null;
            break;
            case 3:case 5:break;
            default:throw Error(r(329))
          }
          if((e&62914560)===e&&(o=Ou+300-Ke(),10<o)) {
            if(Yn(s,e,Le,!Hn),Js(s,0,!0)!==0)break t;
            s.timeoutHandle=Tp(Km.bind(null,s,a,be,Hl,Du,e,Le,Si,oa,Hn,c,2,-0,0),o);
            break t
          }
          Km(s,a,be,Hl,Du,e,Le,Si,oa,Hn,c,0,-0,0)
        }
      }
      break
    } while(!0);
    Ie(t)
  }
  function Km(t,e,a,s,o,c,y,v,A,O,k,P,V,j) {
    if(t.timeoutHandle=-1,P=e.subtreeFlags,(P&8192||(P&16785408)===16785408)&&(bs= {
      stylesheets:null,count:0,unsuspend:$S
    },qm(e),P=QS(),P!==null)) {
      t.cancelPendingCommit=P(ep.bind(null,t,e,c,a,s,o,y,v,A,k,1,V,j)),Yn(t,c,y,!O);
      return
    }
    ep(t,e,c,a,s,o,y,v,A)
  }
  function cS(t) {
    for(var e=t; ; ) {
      var a=e.tag;
      if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0; s<a.length; s++) {
        var o=a[s],c=o.getSnapshot;
        o=o.value;
        try {
          if(!Te(c(),o))return!1
        } catch {
          return!1
        }
      }
      if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;
      else {
        if(e===t)break;
        for(; e.sibling===null; ) {
          if(e.return===null||e.return===t)return!0;
          e=e.return
        }
        e.sibling.return=e.return,e=e.sibling
      }
    }
    return!0
  }
  function Yn(t,e,a,s) {
    e&=~Cu,e&=~Si,t.suspendedLanes|=e,t.pingedLanes&=~e,s&&(t.warmLanes|=e),s=t.expirationTimes;
    for(var o=e; 0<o; ) {
      var c=31-xe(o),y=1<<c;
      s[c]=-1,o&=~y
    }
    a!==0&&sd(t,a,e)
  }
  function ql() {
    return(Et&6)===0?(hs(0),!1):!0
  }
  function Nu() {
    if(bt!==null) {
      if(Mt===0)var t=bt.return;
      else t=bt,dn=mi=null,Jo(t),ia=null,is=0,t=bt;
      for(; t!==null; )Rm(t.alternate,t),t=t.return;
      bt=null
    }
  }
  function fa(t,e) {
    var a=t.timeoutHandle;
    a!==-1&&(t.timeoutHandle=-1,CS(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Nu(),Ut=t,bt=a=un(t.current,null),Tt=e,Mt=0,Me=null,Hn=!1,ra=Da(t,e),Ru=!1,oa=Le=Cu=Si=qn=qt=0,be=fs=null,Du=!1,(e&8)!==0&&(e|=e&32);
    var s=t.entangledLanes;
    if(s!==0)for(t=t.entanglements,s&=e; 0<s; ) {
      var o=31-xe(s),c=1<<o;
      e|=t[o],s&=~c
    }
    return Sn=e,ul(),a
  }
  function Zm(t,e) {
    yt=null,N.H=Cl,e===Ka||e===vl?(e=dh(),Mt=3):e===uh?(e=dh(),Mt=4):Mt=e===hm?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Me=e,bt===null&&(qt=1,_l(t,Ve(e,t.current)))
  }
  function Fm() {
    var t=N.H;
    return N.H=Cl,t===null?Cl:t
  }
  function Jm() {
    var t=N.A;
    return N.A=oS,t
  }
  function ju() {
    qt=4,Hn||(Tt&4194048)!==Tt&&Ue.current!==null||(ra=!0),(qn&134217727)===0&&(Si&134217727)===0||Ut===null||Yn(Ut,Tt,Le,!1)
  }
  function Uu(t,e,a) {
    var s=Et;
    Et|=2;
    var o=Fm(),c=Jm();
    (Ut!==t||Tt!==e)&&(Hl=null,fa(t,e)),e=!1;
    var y=qt;
    t:do try {
      if(Mt!==0&&bt!==null) {
        var v=bt,A=Me;
        switch(Mt) {
          case 8:Nu(),y=6;
          break t;
          case 3:case 2:case 9:case 6:Ue.current===null&&(e=!0);
          var O=Mt;
          if(Mt=0,Me=null,da(t,v,A,O),a&&ra) {
            y=0;
            break t
          }
          break;
          default:O=Mt,Mt=0,Me=null,da(t,v,A,O)
        }
      }
      fS(),y=qt;
      break
    } catch(k) {
      Zm(t,k)
    } while(!0);
    return e&&t.shellSuspendCounter++,dn=mi=null,Et=s,N.H=o,N.A=c,bt===null&&(Ut=null,Tt=0,ul()),y
  }
  function fS() {
    for(; bt!==null; )Wm(bt)
  }
  function dS(t,e) {
    var a=Et;
    Et|=2;
    var s=Fm(),o=Jm();
    Ut!==t||Tt!==e?(Hl=null,kl=Ke()+500,fa(t,e)):ra=Da(t,e);
    t:do try {
      if(Mt!==0&&bt!==null) {
        e=bt;
        var c=Me;
        e:switch(Mt) {
          case 1:Mt=0,Me=null,da(t,e,c,1);
          break;
          case 2:case 9:if(ch(c)) {
            Mt=0,Me=null,Im(e);
            break
          }
          e=function() {
            Mt!==2&&Mt!==9||Ut!==t||(Mt=7),Ie(t)
          },c.then(e,e);
          break t;
          case 3:Mt=7;
          break t;
          case 4:Mt=5;
          break t;
          case 7:ch(c)?(Mt=0,Me=null,Im(e)):(Mt=0,Me=null,da(t,e,c,7));
          break;
          case 5:var y=null;
          switch(bt.tag) {
            case 26:y=bt.memoizedState;
            case 5:case 27:var v=bt;
            if(!y||Np(y)) {
              Mt=0,Me=null;
              var A=v.sibling;
              if(A!==null)bt=A;
              else {
                var O=v.return;
                O!==null?(bt=O,Gl(O)):bt=null
              }
              break e
            }
          }
          Mt=0,Me=null,da(t,e,c,5);
          break;
          case 6:Mt=0,Me=null,da(t,e,c,6);
          break;
          case 8:Nu(),qt=6;
          break t;
          default:throw Error(r(462))
        }
      }
      hS();
      break
    } catch(k) {
      Zm(t,k)
    } while(!0);
    return dn=mi=null,N.H=s,N.A=o,Et=a,bt!==null?0:(Ut=null,Tt=0,ul(),qt)
  }
  function hS() {
    for(; bt!==null&&!jb(); )Wm(bt)
  }
  function Wm(t) {
    var e=Em(t.alternate,t,Sn);
    t.memoizedProps=t.pendingProps,e===null?Gl(t):bt=e
  }
  function Im(t) {
    var e=t,a=e.alternate;
    switch(e.tag) {
      case 15:case 0:e=bm(a,e,e.pendingProps,e.type,void 0,Tt);
      break;
      case 11:e=bm(a,e,e.pendingProps,e.type.render,e.ref,Tt);
      break;
      case 5:Jo(e);
      default:Rm(a,e),e=bt=th(e,Sn),e=Em(a,e,Sn)
    }
    t.memoizedProps=t.pendingProps,e===null?Gl(t):bt=e
  }
  function da(t,e,a,s) {
    dn=mi=null,Jo(e),ia=null,is=0;
    var o=e.return;
    try {
      if(nS(t,o,e,a,Tt)) {
        qt=1,_l(t,Ve(a,t.current)),bt=null;
        return
      }
    } catch(c) {
      if(o!==null)throw bt=o,c;
      qt=1,_l(t,Ve(a,t.current)),bt=null;
      return
    }
    e.flags&32768?(wt||s===1?t=!0:ra||(Tt&536870912)!==0?t=!1:(Hn=t=!0,(s===2||s===9||s===3||s===6)&&(s=Ue.current,s!==null&&s.tag===13&&(s.flags|=16384))),tp(e,t)):Gl(e)
  }
  function Gl(t) {
    var e=t;
    do {
      if((e.flags&32768)!==0) {
        tp(e,Hn);
        return
      }
      t=e.return;
      var a=aS(e.alternate,e,Sn);
      if(a!==null) {
        bt=a;
        return
      }
      if(e=e.sibling,e!==null) {
        bt=e;
        return
      }
      bt=e=t
    } while(e!==null);
    qt===0&&(qt=5)
  }
  function tp(t,e) {
    do {
      var a=sS(t.alternate,t);
      if(a!==null) {
        a.flags&=32767,bt=a;
        return
      }
      if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)) {
        bt=t;
        return
      }
      bt=t=a
    } while(t!==null);
    qt=6,bt=null
  }
  function ep(t,e,a,s,o,c,y,v,A) {
    t.cancelPendingCommit=null;
    do Pl();
    while(ae!==0);
    if((Et&6)!==0)throw Error(r(327));
    if(e!==null) {
      if(e===t.current)throw Error(r(177));
      if(c=e.lanes|e.childLanes,c|=Mo,$b(t,a,c,y,v,A),t===Ut&&(bt=Ut=null,Tt=0),ua=e,Pn=t,ca=a,zu=c,Vu=o,$m=s,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,gS(Ks,function() {
        return lp(),null
      })):(t.callbackNode=null,t.callbackPriority=0),s=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||s) {
        s=N.T,N.T=null,o=Q.p,Q.p=2,y=Et,Et|=4;
        try {
          lS(t,e,a)
        } finally {
          Et=y,Q.p=o,N.T=s
        }
      }
      ae=1,np(),ip(),ap()
    }
  }
  function np() {
    if(ae===1) {
      ae=0;
      var t=Pn,e=ua,a=(e.flags&13878)!==0;
      if((e.subtreeFlags&13878)!==0||a) {
        a=N.T,N.T=null;
        var s=Q.p;
        Q.p=2;
        var o=Et;
        Et|=4;
        try {
          Bm(e,t);
          var c=Ku,y=Yd(t.containerInfo),v=c.focusedElem,A=c.selectionRange;
          if(y!==v&&v&&v.ownerDocument&&Pd(v.ownerDocument.documentElement,v)) {
            if(A!==null&&xo(v)) {
              var O=A.start,k=A.end;
              if(k===void 0&&(k=O),"selectionStart"in v)v.selectionStart=O,v.selectionEnd=Math.min(k,v.value.length);
              else {
                var P=v.ownerDocument||document,V=P&&P.defaultView||window;
                if(V.getSelection) {
                  var j=V.getSelection(),dt=v.textContent.length,ut=Math.min(A.start,dt),Dt=A.end===void 0?ut:Math.min(A.end,dt);
                  !j.extend&&ut>Dt&&(y=Dt,Dt=ut,ut=y);
                  var R=Gd(v,ut),E=Gd(v,Dt);
                  if(R&&E&&(j.rangeCount!==1||j.anchorNode!==R.node||j.anchorOffset!==R.offset||j.focusNode!==E.node||j.focusOffset!==E.offset)) {
                    var D=P.createRange();
                    D.setStart(R.node,R.offset),j.removeAllRanges(),ut>Dt?(j.addRange(D),j.extend(E.node,E.offset)):(D.setEnd(E.node,E.offset),j.addRange(D))
                  }
                }
              }
            }
            for(P=[],j=v; j=j.parentNode; )j.nodeType===1&&P.push( {
              element:j,left:j.scrollLeft,top:j.scrollTop
            });
            for(typeof v.focus=="function"&&v.focus(),v=0; v<P.length; v++) {
              var q=P[v];
              q.element.scrollLeft=q.left,q.element.scrollTop=q.top
            }
          }
          er=!!Qu,Ku=Qu=null
        } finally {
          Et=o,Q.p=s,N.T=a
        }
      }
      t.current=e,ae=2
    }
  }
  function ip() {
    if(ae===2) {
      ae=0;
      var t=Pn,e=ua,a=(e.flags&8772)!==0;
      if((e.subtreeFlags&8772)!==0||a) {
        a=N.T,N.T=null;
        var s=Q.p;
        Q.p=2;
        var o=Et;
        Et|=4;
        try {
          Nm(t,e.alternate,e)
        } finally {
          Et=o,Q.p=s,N.T=a
        }
      }
      ae=3
    }
  }
  function ap() {
    if(ae===4||ae===3) {
      ae=0,Ub();
      var t=Pn,e=ua,a=ca,s=$m;
      (e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?ae=5:(ae=0,ua=Pn=null,sp(t,t.pendingLanes));
      var o=t.pendingLanes;
      if(o===0&&(Gn=null),Ir(a),e=e.stateNode,Se&&typeof Se.onCommitFiberRoot=="function")try {
        Se.onCommitFiberRoot(Ca,e,void 0,(e.current.flags&128)===128)
      } catch{}if(s!==null) {
        e=N.T,o=Q.p,Q.p=2,N.T=null;
        try {
          for(var c=t.onRecoverableError,y=0; y<s.length; y++) {
            var v=s[y];
            c(v.value, {
              componentStack:v.stack
            })
          }
        } finally {
          N.T=e,Q.p=o
        }
      }
      (ca&3)!==0&&Pl(),Ie(t),o=t.pendingLanes,(a&4194090)!==0&&(o&42)!==0?t===_u?ds++:(ds=0,_u=t):ds=0,hs(0)
    }
  }
  function sp(t,e) {
    (t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Xa(e)))
  }
  function Pl(t) {
    return np(),ip(),ap(),lp()
  }
  function lp() {
    if(ae!==5)return!1;
    var t=Pn,e=zu;
    zu=0;
    var a=Ir(ca),s=N.T,o=Q.p;
    try {
      Q.p=32>a?32:a,N.T=null,a=Vu,Vu=null;
      var c=Pn,y=ca;
      if(ae=0,ua=Pn=null,ca=0,(Et&6)!==0)throw Error(r(331));
      var v=Et;
      if(Et|=4,Pm(c.current),Hm(c,c.current,y,a),Et=v,hs(0,!1),Se&&typeof Se.onPostCommitFiberRoot=="function")try {
        Se.onPostCommitFiberRoot(Ca,c)
      } catch{}return!0
    } finally {
      Q.p=o,N.T=s,sp(t,e)
    }
  }
  function rp(t,e,a) {
    e=Ve(a,e),e=fu(t.stateNode,e,2),t=_n(t,e,2),t!==null&&(Oa(t,2),Ie(t))
  }
  function Vt(t,e,a) {
    if(t.tag===3)rp(t,t,a);
    else for(; e!==null; ) {
      if(e.tag===3) {
        rp(e,t,a);
        break
      } else if(e.tag===1) {
        var s=e.stateNode;
        if(typeof e.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Gn===null||!Gn.has(s))) {
          t=Ve(a,t),a=fm(2),s=_n(e,a,2),s!==null&&(dm(a,s,e,t),Oa(s,2),Ie(s));
          break
        }
      }
      e=e.return
    }
  }
  function Lu(t,e,a) {
    var s=t.pingCache;
    if(s===null) {
      s=t.pingCache=new uS;
      var o=new Set;
      s.set(e,o)
    } else o=s.get(e),o===void 0&&(o=new Set,s.set(e,o));
    o.has(a)||(Ru=!0,o.add(a),t=mS.bind(null,t,e,a),e.then(t,t))
  }
  function mS(t,e,a) {
    var s=t.pingCache;
    s!==null&&s.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ut===t&&(Tt&a)===a&&(qt===4||qt===3&&(Tt&62914560)===Tt&&300>Ke()-Ou?(Et&2)===0&&fa(t,0):Cu|=a,oa===Tt&&(oa=0)),Ie(t)
  }
  function op(t,e) {
    e===0&&(e=ad()),t=Qi(t,e),t!==null&&(Oa(t,e),Ie(t))
  }
  function pS(t) {
    var e=t.memoizedState,a=0;
    e!==null&&(a=e.retryLane),op(t,a)
  }
  function yS(t,e) {
    var a=0;
    switch(t.tag) {
      case 13:var s=t.stateNode,o=t.memoizedState;
      o!==null&&(a=o.retryLane);
      break;
      case 19:s=t.stateNode;
      break;
      case 22:s=t.stateNode._retryCache;
      break;
      default:throw Error(r(314))
    }
    s!==null&&s.delete(e),op(t,a)
  }
  function gS(t,e) {
    return ii(t,e)
  }
  var Yl=null,ha=null,Bu=!1,$l=!1,ku=!1,xi=0;
  function Ie(t) {
    t!==ha&&t.next===null&&(ha===null?Yl=ha=t:ha=ha.next=t),$l=!0,Bu||(Bu=!0,bS())
  }
  function hs(t,e) {
    if(!ku&&$l) {
      ku=!0;
      do for(var a=!1,s=Yl; s!==null; ) {
        if(t!==0) {
          var o=s.pendingLanes;
          if(o===0)var c=0;
          else {
            var y=s.suspendedLanes,v=s.pingedLanes;
            c=(1<<31-xe(42|t)+1)-1,c&=o&~(y&~v),c=c&201326741?c&201326741|1:c?c|2:0
          }
          c!==0&&(a=!0,dp(s,c))
        } else c=Tt,c=Js(s,s===Ut?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||Da(s,c)||(a=!0,dp(s,c));
        s=s.next
      } while(a);
      ku=!1
    }
  }
  function vS() {
    up()
  }
  function up() {
    $l=Bu=!1;
    var t=0;
    xi!==0&&(RS()&&(t=xi),xi=0);
    for(var e=Ke(),a=null,s=Yl; s!==null; ) {
      var o=s.next,c=cp(s,e);
      c===0?(s.next=null,a===null?Yl=o:a.next=o,o===null&&(ha=a)):(a=s,(t!==0||(c&3)!==0)&&($l=!0)),s=o
    }
    hs(t)
  }
  function cp(t,e) {
    for(var a=t.suspendedLanes,s=t.pingedLanes,o=t.expirationTimes,c=t.pendingLanes&-62914561; 0<c; ) {
      var y=31-xe(c),v=1<<y,A=o[y];
      A===-1?((v&a)===0||(v&s)!==0)&&(o[y]=Yb(v,e)):A<=e&&(t.expiredLanes|=v),c&=~v
    }
    if(e=Ut,a=Tt,a=Js(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===e&&(Mt===2||Mt===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&Mn(s),t.callbackNode=null,t.callbackPriority=0;
    if((a&3)===0||Da(t,a)) {
      if(e=a&-a,e===t.callbackPriority)return e;
      switch(s!==null&&Mn(s),Ir(a)) {
        case 2:case 8:a=ed;
        break;
        case 32:a=Ks;
        break;
        case 268435456:a=nd;
        break;
        default:a=Ks
      }
      return s=fp.bind(null,t),a=ii(a,s),t.callbackPriority=e,t.callbackNode=a,e
    }
    return s!==null&&s!==null&&Mn(s),t.callbackPriority=2,t.callbackNode=null,2
  }
  function fp(t,e) {
    if(ae!==0&&ae!==5)return t.callbackNode=null,t.callbackPriority=0,null;
    var a=t.callbackNode;
    if(Pl()&&t.callbackNode!==a)return null;
    var s=Tt;
    return s=Js(t,t===Ut?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(Qm(t,s,e),cp(t,Ke()),t.callbackNode!=null&&t.callbackNode===a?fp.bind(null,t):null)
  }
  function dp(t,e) {
    if(Pl())return null;
    Qm(t,e,!0)
  }
  function bS() {
    DS(function() {
      (Et&6)!==0?ii(td,vS):up()
    })
  }
  function Hu() {
    return xi===0&&(xi=id()),xi
  }
  function hp(t) {
    return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:nl(""+t)
  }
  function mp(t,e) {
    var a=e.ownerDocument.createElement("input");
    return a.name=e.name,a.value=e.value,t.id&&a.setAttribute("form",t.id),e.parentNode.insertBefore(a,e),t=new FormData(t),a.parentNode.removeChild(a),t
  }
  function SS(t,e,a,s,o) {
    if(e==="submit"&&a&&a.stateNode===o) {
      var c=hp((o[pe]||null).action),y=s.submitter;
      y&&(e=(e=y[pe]||null)?hp(e.formAction):y.getAttribute("formAction"),e!==null&&(c=e,y=null));
      var v=new ll("action","action",null,s,o);
      t.push( {
        event:v,listeners:[ {
          instance:null,listener:function() {
            if(s.defaultPrevented) {
              if(xi!==0) {
                var A=y?mp(o,y):new FormData(o);
                lu(a, {
                  pending:!0,data:A,method:o.method,action:c
                },null,A)
              }
            } else typeof c=="function"&&(v.preventDefault(),A=y?mp(o,y):new FormData(o),lu(a, {
              pending:!0,data:A,method:o.method,action:c
            },c,A))
          },currentTarget:o
        }]
      })
    }
  }
  for(var qu=0; qu<Eo.length; qu++) {
    var Gu=Eo[qu],xS=Gu.toLowerCase(),TS=Gu[0].toUpperCase()+Gu.slice(1);
    qe(xS,"on"+TS)
  }
  qe(Qd,"onAnimationEnd"),qe(Kd,"onAnimationIteration"),qe(Zd,"onAnimationStart"),qe("dblclick","onDoubleClick"),qe("focusin","onFocus"),qe("focusout","onBlur"),qe(k1,"onTransitionRun"),qe(H1,"onTransitionStart"),qe(q1,"onTransitionCancel"),qe(Fd,"onTransitionEnd"),Li("onMouseEnter",["mouseout","mouseover"]),Li("onMouseLeave",["mouseout","mouseover"]),Li("onPointerEnter",["pointerout","pointerover"]),Li("onPointerLeave",["pointerout","pointerover"]),si("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),si("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),si("onBeforeInput",["compositionend","keypress","textInput","paste"]),si("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),si("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),si("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var ms="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),AS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ms));
  function pp(t,e) {
    e=(e&4)!==0;
    for(var a=0; a<t.length; a++) {
      var s=t[a],o=s.event;
      s=s.listeners;
      t: {
        var c=void 0;
        if(e)for(var y=s.length-1; 0<=y; y--) {
          var v=s[y],A=v.instance,O=v.currentTarget;
          if(v=v.listener,A!==c&&o.isPropagationStopped())break t;
          c=v,o.currentTarget=O;
          try {
            c(o)
          } catch(k) {
            Vl(k)
          }
          o.currentTarget=null,c=A
        } else for(y=0; y<s.length; y++) {
          if(v=s[y],A=v.instance,O=v.currentTarget,v=v.listener,A!==c&&o.isPropagationStopped())break t;
          c=v,o.currentTarget=O;
          try {
            c(o)
          } catch(k) {
            Vl(k)
          }
          o.currentTarget=null,c=A
        }
      }
    }
  }
  function St(t,e) {
    var a=e[to];
    a===void 0&&(a=e[to]=new Set);
    var s=t+"__bubble";
    a.has(s)||(yp(e,t,2,!1),a.add(s))
  }
  function Pu(t,e,a) {
    var s=0;
    e&&(s|=4),yp(a,t,s,e)
  }
  var Xl="_reactListening"+Math.random().toString(36).slice(2);
  function Yu(t) {
    if(!t[Xl]) {
      t[Xl]=!0,ud.forEach(function(a) {
        a!=="selectionchange"&&(AS.has(a)||Pu(a,!1,t),Pu(a,!0,t))
      });
      var e=t.nodeType===9?t:t.ownerDocument;
      e===null||e[Xl]||(e[Xl]=!0,Pu("selectionchange",!1,e))
    }
  }
  function yp(t,e,a,s) {
    switch(Hp(e)) {
      case 2:var o=FS;
      break;
      case 8:o=JS;
      break;
      default:o=ac
    }
    a=o.bind(null,e,a,t),o=void 0,!fo||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(o=!0),s?o!==void 0?t.addEventListener(e,a, {
      capture:!0,passive:o
    }):t.addEventListener(e,a,!0):o!==void 0?t.addEventListener(e,a, {
      passive:o
    }):t.addEventListener(e,a,!1)
  }
  function $u(t,e,a,s,o) {
    var c=s;
    if((e&1)===0&&(e&2)===0&&s!==null)t:for(; ; ) {
      if(s===null)return;
      var y=s.tag;
      if(y===3||y===4) {
        var v=s.stateNode.containerInfo;
        if(v===o)break;
        if(y===4)for(y=s.return; y!==null; ) {
          var A=y.tag;
          if((A===3||A===4)&&y.stateNode.containerInfo===o)return;
          y=y.return
        }
        for(; v!==null; ) {
          if(y=Ni(v),y===null)return;
          if(A=y.tag,A===5||A===6||A===26||A===27) {
            s=c=y;
            continue t
          }
          v=v.parentNode
        }
      }
      s=s.return
    }
    Ad(function() {
      var O=c,k=uo(a),P=[];
      t: {
        var V=Jd.get(t);
        if(V!==void 0) {
          var j=ll,dt=t;
          switch(t) {
            case"keypress":if(al(a)===0)break t;
            case"keydown":case"keyup":j=g1;
            break;
            case"focusin":dt="focus",j=yo;
            break;
            case"focusout":dt="blur",j=yo;
            break;
            case"beforeblur":case"afterblur":j=yo;
            break;
            case"click":if(a.button===2)break t;
            case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":j=Md;
            break;
            case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":j=s1;
            break;
            case"touchcancel":case"touchend":case"touchmove":case"touchstart":j=S1;
            break;
            case Qd:case Kd:case Zd:j=o1;
            break;
            case Fd:j=T1;
            break;
            case"scroll":case"scrollend":j=i1;
            break;
            case"wheel":j=w1;
            break;
            case"copy":case"cut":case"paste":j=c1;
            break;
            case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":j=Cd;
            break;
            case"toggle":case"beforetoggle":j=M1
          }
          var ut=(e&4)!==0,Dt=!ut&&(t==="scroll"||t==="scrollend"),R=ut?V!==null?V+"Capture":null:V;
          ut=[];
          for(var E=O,D; E!==null; ) {
            var q=E;
            if(D=q.stateNode,q=q.tag,q!==5&&q!==26&&q!==27||D===null||R===null||(q=_a(E,R),q!=null&&ut.push(ps(E,q,D))),Dt)break;
            E=E.return
          }
          0<ut.length&&(V=new j(V,dt,null,a,k),P.push( {
            event:V,listeners:ut
          }))
        }
      }
      if((e&7)===0) {
        t: {
          if(V=t==="mouseover"||t==="pointerover",j=t==="mouseout"||t==="pointerout",V&&a!==oo&&(dt=a.relatedTarget||a.fromElement)&&(Ni(dt)||dt[_i]))break t;
          if((j||V)&&(V=k.window===k?k:(V=k.ownerDocument)?V.defaultView||V.parentWindow:window,j?(dt=a.relatedTarget||a.toElement,j=O,dt=dt?Ni(dt):null,dt!==null&&(Dt=f(dt),ut=dt.tag,dt!==Dt||ut!==5&&ut!==27&&ut!==6)&&(dt=null)):(j=null,dt=O),j!==dt)) {
            if(ut=Md,q="onMouseLeave",R="onMouseEnter",E="mouse",(t==="pointerout"||t==="pointerover")&&(ut=Cd,q="onPointerLeave",R="onPointerEnter",E="pointer"),Dt=j==null?V:Va(j),D=dt==null?V:Va(dt),V=new ut(q,E+"leave",j,a,k),V.target=Dt,V.relatedTarget=D,q=null,Ni(k)===O&&(ut=new ut(R,E+"enter",dt,a,k),ut.target=D,ut.relatedTarget=Dt,q=ut),Dt=q,j&&dt)e: {
              for(ut=j,R=dt,E=0,D=ut; D; D=ma(D))E++;
              for(D=0,q=R; q; q=ma(q))D++;
              for(; 0<E-D; )ut=ma(ut),E--;
              for(; 0<D-E; )R=ma(R),D--;
              for(; E--; ) {
                if(ut===R||R!==null&&ut===R.alternate)break e;
                ut=ma(ut),R=ma(R)
              }
              ut=null
            } else ut=null;
            j!==null&&gp(P,V,j,ut,!1),dt!==null&&Dt!==null&&gp(P,Dt,dt,ut,!0)
          }
        }
        t: {
          if(V=O?Va(O):window,j=V.nodeName&&V.nodeName.toLowerCase(),j==="select"||j==="input"&&V.type==="file")var nt=Ud;
          else if(Nd(V))if(Ld)nt=U1;
          else {
            nt=N1;
            var vt=_1
          } else j=V.nodeName,!j||j.toLowerCase()!=="input"||V.type!=="checkbox"&&V.type!=="radio"?O&&ro(O.elementType)&&(nt=Ud):nt=j1;
          if(nt&&(nt=nt(t,O))) {
            jd(P,nt,a,k);
            break t
          }
          vt&&vt(t,V,O),t==="focusout"&&O&&V.type==="number"&&O.memoizedProps.value!=null&&lo(V,"number",V.value)
        }
        switch(vt=O?Va(O):window,t) {
          case"focusin":(Nd(vt)||vt.contentEditable==="true")&&(Yi=vt,To=O,qa=null);
          break;
          case"focusout":qa=To=Yi=null;
          break;
          case"mousedown":Ao=!0;
          break;
          case"contextmenu":case"mouseup":case"dragend":Ao=!1,$d(P,a,k);
          break;
          case"selectionchange":if(B1)break;
          case"keydown":case"keyup":$d(P,a,k)
        }
        var lt;
        if(vo)t: {
          switch(t) {
            case"compositionstart":var ct="onCompositionStart";
            break t;
            case"compositionend":ct="onCompositionEnd";
            break t;
            case"compositionupdate":ct="onCompositionUpdate";
            break t
          }
          ct=void 0
        } else Pi?Vd(t,a)&&(ct="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ct="onCompositionStart");
        ct&&(Dd&&a.locale!=="ko"&&(Pi||ct!=="onCompositionStart"?ct==="onCompositionEnd"&&Pi&&(lt=wd()):(Dn=k,ho="value"in Dn?Dn.value:Dn.textContent,Pi=!0)),vt=Ql(O,ct),0<vt.length&&(ct=new Rd(ct,t,null,a,k),P.push( {
          event:ct,listeners:vt
        }),lt?ct.data=lt:(lt=_d(a),lt!==null&&(ct.data=lt)))),(lt=C1?D1(t,a):O1(t,a))&&(ct=Ql(O,"onBeforeInput"),0<ct.length&&(vt=new Rd("onBeforeInput","beforeinput",null,a,k),P.push( {
          event:vt,listeners:ct
        }),vt.data=lt)),SS(P,t,O,a,k)
      }
      pp(P,e)
    })
  }
  function ps(t,e,a) {
    return {
      instance:t,listener:e,currentTarget:a
    }
  }
  function Ql(t,e) {
    for(var a=e+"Capture",s=[]; t!==null; ) {
      var o=t,c=o.stateNode;
      if(o=o.tag,o!==5&&o!==26&&o!==27||c===null||(o=_a(t,a),o!=null&&s.unshift(ps(t,o,c)),o=_a(t,e),o!=null&&s.push(ps(t,o,c))),t.tag===3)return s;
      t=t.return
    }
    return[]
  }
  function ma(t) {
    if(t===null)return null;
    do t=t.return;
    while(t&&t.tag!==5&&t.tag!==27);
    return t||null
  }
  function gp(t,e,a,s,o) {
    for(var c=e._reactName,y=[]; a!==null&&a!==s; ) {
      var v=a,A=v.alternate,O=v.stateNode;
      if(v=v.tag,A!==null&&A===s)break;
      v!==5&&v!==26&&v!==27||O===null||(A=O,o?(O=_a(a,c),O!=null&&y.unshift(ps(a,O,A))):o||(O=_a(a,c),O!=null&&y.push(ps(a,O,A)))),a=a.return
    }
    y.length!==0&&t.push( {
      event:e,listeners:y
    })
  }
  var wS=/\r\n?/g,ES=/\u0000|\uFFFD/g;
  function vp(t) {
    return(typeof t=="string"?t:""+t).replace(wS,`
`).replace(ES,"")
  }
  function bp(t,e) {
    return e=vp(e),vp(t)===e
  }
  function Kl(){}function Ct(t,e,a,s,o,c) {
    switch(a) {
      case"children":typeof s=="string"?e==="body"||e==="textarea"&&s===""||Hi(t,s):(typeof s=="number"||typeof s=="bigint")&&e!=="body"&&Hi(t,""+s);
      break;
      case"className":Is(t,"class",s);
      break;
      case"tabIndex":Is(t,"tabindex",s);
      break;
      case"dir":case"role":case"viewBox":case"width":case"height":Is(t,a,s);
      break;
      case"style":xd(t,s,c);
      break;
      case"data":if(e!=="object") {
        Is(t,"data",s);
        break
      }
      case"src":case"href":if(s===""&&(e!=="a"||a!=="href")) {
        t.removeAttribute(a);
        break
      }
      if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean") {
        t.removeAttribute(a);
        break
      }
      s=nl(""+s),t.setAttribute(a,s);
      break;
      case"action":case"formAction":if(typeof s=="function") {
        t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
        break
      } else typeof c=="function"&&(a==="formAction"?(e!=="input"&&Ct(t,e,"name",o.name,o,null),Ct(t,e,"formEncType",o.formEncType,o,null),Ct(t,e,"formMethod",o.formMethod,o,null),Ct(t,e,"formTarget",o.formTarget,o,null)):(Ct(t,e,"encType",o.encType,o,null),Ct(t,e,"method",o.method,o,null),Ct(t,e,"target",o.target,o,null)));
      if(s==null||typeof s=="symbol"||typeof s=="boolean") {
        t.removeAttribute(a);
        break
      }
      s=nl(""+s),t.setAttribute(a,s);
      break;
      case"onClick":s!=null&&(t.onclick=Kl);
      break;
      case"onScroll":s!=null&&St("scroll",t);
      break;
      case"onScrollEnd":s!=null&&St("scrollend",t);
      break;
      case"dangerouslySetInnerHTML":if(s!=null) {
        if(typeof s!="object"||!("__html"in s))throw Error(r(61));
        if(a=s.__html,a!=null) {
          if(o.children!=null)throw Error(r(60));
          t.innerHTML=a
        }
      }
      break;
      case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";
      break;
      case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";
      break;
      case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;
      case"autoFocus":break;
      case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol") {
        t.removeAttribute("xlink:href");
        break
      }
      a=nl(""+s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);
      break;
      case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""+s):t.removeAttribute(a);
      break;
      case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);
      break;
      case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);
      break;
      case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);
      break;
      case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);
      break;
      case"popover":St("beforetoggle",t),St("toggle",t),Ws(t,"popover",s);
      break;
      case"xlinkActuate":rn(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);
      break;
      case"xlinkArcrole":rn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);
      break;
      case"xlinkRole":rn(t,"http://www.w3.org/1999/xlink","xlink:role",s);
      break;
      case"xlinkShow":rn(t,"http://www.w3.org/1999/xlink","xlink:show",s);
      break;
      case"xlinkTitle":rn(t,"http://www.w3.org/1999/xlink","xlink:title",s);
      break;
      case"xlinkType":rn(t,"http://www.w3.org/1999/xlink","xlink:type",s);
      break;
      case"xmlBase":rn(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);
      break;
      case"xmlLang":rn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);
      break;
      case"xmlSpace":rn(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);
      break;
      case"is":Ws(t,"is",s);
      break;
      case"innerText":case"textContent":break;
      default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=e1.get(a)||a,Ws(t,a,s))
    }
  }
  function Xu(t,e,a,s,o,c) {
    switch(a) {
      case"style":xd(t,s,c);
      break;
      case"dangerouslySetInnerHTML":if(s!=null) {
        if(typeof s!="object"||!("__html"in s))throw Error(r(61));
        if(a=s.__html,a!=null) {
          if(o.children!=null)throw Error(r(60));
          t.innerHTML=a
        }
      }
      break;
      case"children":typeof s=="string"?Hi(t,s):(typeof s=="number"||typeof s=="bigint")&&Hi(t,""+s);
      break;
      case"onScroll":s!=null&&St("scroll",t);
      break;
      case"onScrollEnd":s!=null&&St("scrollend",t);
      break;
      case"onClick":s!=null&&(t.onclick=Kl);
      break;
      case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;
      case"innerText":case"textContent":break;
      default:if(!cd.hasOwnProperty(a))t: {
        if(a[0]==="o"&&a[1]==="n"&&(o=a.endsWith("Capture"),e=a.slice(2,o?a.length-7:void 0),c=t[pe]||null,c=c!=null?c[a]:null,typeof c=="function"&&t.removeEventListener(e,c,o),typeof s=="function")) {
          typeof c!="function"&&c!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(e,s,o);
          break t
        }
        a in t?t[a]=s:s===!0?t.setAttribute(a,""):Ws(t,a,s)
      }
    }
  }
  function se(t,e,a) {
    switch(e) {
      case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;
      case"img":St("error",t),St("load",t);
      var s=!1,o=!1,c;
      for(c in a)if(a.hasOwnProperty(c)) {
        var y=a[c];
        if(y!=null)switch(c) {
          case"src":s=!0;
          break;
          case"srcSet":o=!0;
          break;
          case"children":case"dangerouslySetInnerHTML":throw Error(r(137,e));
          default:Ct(t,e,c,y,a,null)
        }
      }
      o&&Ct(t,e,"srcSet",a.srcSet,a,null),s&&Ct(t,e,"src",a.src,a,null);
      return;
      case"input":St("invalid",t);
      var v=c=y=o=null,A=null,O=null;
      for(s in a)if(a.hasOwnProperty(s)) {
        var k=a[s];
        if(k!=null)switch(s) {
          case"name":o=k;
          break;
          case"type":y=k;
          break;
          case"checked":A=k;
          break;
          case"defaultChecked":O=k;
          break;
          case"value":c=k;
          break;
          case"defaultValue":v=k;
          break;
          case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(r(137,e));
          break;
          default:Ct(t,e,s,k,a,null)
        }
      }
      gd(t,c,v,A,O,y,o,!1),tl(t);
      return;
      case"select":St("invalid",t),s=y=c=null;
      for(o in a)if(a.hasOwnProperty(o)&&(v=a[o],v!=null))switch(o) {
        case"value":c=v;
        break;
        case"defaultValue":y=v;
        break;
        case"multiple":s=v;
        default:Ct(t,e,o,v,a,null)
      }
      e=c,a=y,t.multiple=!!s,e!=null?ki(t,!!s,e,!1):a!=null&&ki(t,!!s,a,!0);
      return;
      case"textarea":St("invalid",t),c=o=s=null;
      for(y in a)if(a.hasOwnProperty(y)&&(v=a[y],v!=null))switch(y) {
        case"value":s=v;
        break;
        case"defaultValue":o=v;
        break;
        case"children":c=v;
        break;
        case"dangerouslySetInnerHTML":if(v!=null)throw Error(r(91));
        break;
        default:Ct(t,e,y,v,a,null)
      }
      bd(t,s,o,c),tl(t);
      return;
      case"option":for(A in a)a.hasOwnProperty(A)&&(s=a[A],s!=null)&&(A==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":Ct(t,e,A,s,a,null));
      return;
      case"dialog":St("beforetoggle",t),St("toggle",t),St("cancel",t),St("close",t);
      break;
      case"iframe":case"object":St("load",t);
      break;
      case"video":case"audio":for(s=0; s<ms.length; s++)St(ms[s],t);
      break;
      case"image":St("error",t),St("load",t);
      break;
      case"details":St("toggle",t);
      break;
      case"embed":case"source":case"link":St("error",t),St("load",t);
      case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(O in a)if(a.hasOwnProperty(O)&&(s=a[O],s!=null))switch(O) {
        case"children":case"dangerouslySetInnerHTML":throw Error(r(137,e));
        default:Ct(t,e,O,s,a,null)
      }
      return;
      default:if(ro(e)) {
        for(k in a)a.hasOwnProperty(k)&&(s=a[k],s!==void 0&&Xu(t,e,k,s,a,void 0));
        return
      }
    }
    for(v in a)a.hasOwnProperty(v)&&(s=a[v],s!=null&&Ct(t,e,v,s,a,null))
  }
  function MS(t,e,a,s) {
    switch(e) {
      case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;
      case"input":var o=null,c=null,y=null,v=null,A=null,O=null,k=null;
      for(j in a) {
        var P=a[j];
        if(a.hasOwnProperty(j)&&P!=null)switch(j) {
          case"checked":break;
          case"value":break;
          case"defaultValue":A=P;
          default:s.hasOwnProperty(j)||Ct(t,e,j,null,s,P)
        }
      }
      for(var V in s) {
        var j=s[V];
        if(P=a[V],s.hasOwnProperty(V)&&(j!=null||P!=null))switch(V) {
          case"type":c=j;
          break;
          case"name":o=j;
          break;
          case"checked":O=j;
          break;
          case"defaultChecked":k=j;
          break;
          case"value":y=j;
          break;
          case"defaultValue":v=j;
          break;
          case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(r(137,e));
          break;
          default:j!==P&&Ct(t,e,V,j,s,P)
        }
      }
      so(t,y,v,A,O,k,c,o);
      return;
      case"select":j=y=v=V=null;
      for(c in a)if(A=a[c],a.hasOwnProperty(c)&&A!=null)switch(c) {
        case"value":break;
        case"multiple":j=A;
        default:s.hasOwnProperty(c)||Ct(t,e,c,null,s,A)
      }
      for(o in s)if(c=s[o],A=a[o],s.hasOwnProperty(o)&&(c!=null||A!=null))switch(o) {
        case"value":V=c;
        break;
        case"defaultValue":v=c;
        break;
        case"multiple":y=c;
        default:c!==A&&Ct(t,e,o,c,s,A)
      }
      e=v,a=y,s=j,V!=null?ki(t,!!a,V,!1):!!s!=!!a&&(e!=null?ki(t,!!a,e,!0):ki(t,!!a,a?[]:"",!1));
      return;
      case"textarea":j=V=null;
      for(v in a)if(o=a[v],a.hasOwnProperty(v)&&o!=null&&!s.hasOwnProperty(v))switch(v) {
        case"value":break;
        case"children":break;
        default:Ct(t,e,v,null,s,o)
      }
      for(y in s)if(o=s[y],c=a[y],s.hasOwnProperty(y)&&(o!=null||c!=null))switch(y) {
        case"value":V=o;
        break;
        case"defaultValue":j=o;
        break;
        case"children":break;
        case"dangerouslySetInnerHTML":if(o!=null)throw Error(r(91));
        break;
        default:o!==c&&Ct(t,e,y,o,s,c)
      }
      vd(t,V,j);
      return;
      case"option":for(var dt in a)V=a[dt],a.hasOwnProperty(dt)&&V!=null&&!s.hasOwnProperty(dt)&&(dt==="selected"?t.selected=!1:Ct(t,e,dt,null,s,V));
      for(A in s)V=s[A],j=a[A],s.hasOwnProperty(A)&&V!==j&&(V!=null||j!=null)&&(A==="selected"?t.selected=V&&typeof V!="function"&&typeof V!="symbol":Ct(t,e,A,V,s,j));
      return;
      case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ut in a)V=a[ut],a.hasOwnProperty(ut)&&V!=null&&!s.hasOwnProperty(ut)&&Ct(t,e,ut,null,s,V);
      for(O in s)if(V=s[O],j=a[O],s.hasOwnProperty(O)&&V!==j&&(V!=null||j!=null))switch(O) {
        case"children":case"dangerouslySetInnerHTML":if(V!=null)throw Error(r(137,e));
        break;
        default:Ct(t,e,O,V,s,j)
      }
      return;
      default:if(ro(e)) {
        for(var Dt in a)V=a[Dt],a.hasOwnProperty(Dt)&&V!==void 0&&!s.hasOwnProperty(Dt)&&Xu(t,e,Dt,void 0,s,V);
        for(k in s)V=s[k],j=a[k],!s.hasOwnProperty(k)||V===j||V===void 0&&j===void 0||Xu(t,e,k,V,s,j);
        return
      }
    }
    for(var R in a)V=a[R],a.hasOwnProperty(R)&&V!=null&&!s.hasOwnProperty(R)&&Ct(t,e,R,null,s,V);
    for(P in s)V=s[P],j=a[P],!s.hasOwnProperty(P)||V===j||V==null&&j==null||Ct(t,e,P,V,s,j)
  }
  var Qu=null,Ku=null;
  function Zl(t) {
    return t.nodeType===9?t:t.ownerDocument
  }
  function Sp(t) {
    switch(t) {
      case"http://www.w3.org/2000/svg":return 1;
      case"http://www.w3.org/1998/Math/MathML":return 2;
      default:return 0
    }
  }
  function xp(t,e) {
    if(t===0)switch(e) {
      case"svg":return 1;
      case"math":return 2;
      default:return 0
    }
    return t===1&&e==="foreignObject"?0:t
  }
  function Zu(t,e) {
    return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null
  }
  var Fu=null;
  function RS() {
    var t=window.event;
    return t&&t.type==="popstate"?t===Fu?!1:(Fu=t,!0):(Fu=null,!1)
  }
  var Tp=typeof setTimeout=="function"?setTimeout:void 0,CS=typeof clearTimeout=="function"?clearTimeout:void 0,Ap=typeof Promise=="function"?Promise:void 0,DS=typeof queueMicrotask=="function"?queueMicrotask:typeof Ap<"u"?function(t) {
    return Ap.resolve(null).then(t).catch(OS)
  }
  :Tp;
  function OS(t) {
    setTimeout(function() {
      throw t
    })
  }
  function $n(t) {
    return t==="head"
  }
  function wp(t,e) {
    var a=e,s=0,o=0;
    do {
      var c=a.nextSibling;
      if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$") {
        if(0<s&&8>s) {
          a=s;
          var y=t.ownerDocument;
          if(a&1&&ys(y.documentElement),a&2&&ys(y.body),a&4)for(a=y.head,ys(a),y=a.firstChild; y; ) {
            var v=y.nextSibling,A=y.nodeName;
            y[za]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&y.rel.toLowerCase()==="stylesheet"||a.removeChild(y),y=v
          }
        }
        if(o===0) {
          t.removeChild(c),ws(e);
          return
        }
        o--
      } else a==="$"||a==="$?"||a==="$!"?o++:s=a.charCodeAt(0)-48;
      else s=0;
      a=c
    } while(a);
    ws(e)
  }
  function Ju(t) {
    var e=t.firstChild;
    for(e&&e.nodeType===10&&(e=e.nextSibling); e; ) {
      var a=e;
      switch(e=e.nextSibling,a.nodeName) {
        case"HTML":case"HEAD":case"BODY":Ju(a),eo(a);
        continue;
        case"SCRIPT":case"STYLE":continue;
        case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue
      }
      t.removeChild(a)
    }
  }
  function zS(t,e,a,s) {
    for(; t.nodeType===1; ) {
      var o=a;
      if(t.nodeName.toLowerCase()!==e.toLowerCase()) {
        if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break
      } else if(s) {
        if(!t[za])switch(e) {
          case"meta":if(!t.hasAttribute("itemprop"))break;
          return t;
          case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;
          if(c!==o.rel||t.getAttribute("href")!==(o.href==null||o.href===""?null:o.href)||t.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin)||t.getAttribute("title")!==(o.title==null?null:o.title))break;
          return t;
          case"style":if(t.hasAttribute("data-precedence"))break;
          return t;
          case"script":if(c=t.getAttribute("src"),(c!==(o.src==null?null:o.src)||t.getAttribute("type")!==(o.type==null?null:o.type)||t.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;
          return t;
          default:return t
        }
      } else if(e==="input"&&t.type==="hidden") {
        var c=o.name==null?null:""+o.name;
        if(o.type==="hidden"&&t.getAttribute("name")===c)return t
      } else return t;
      if(t=Pe(t.nextSibling),t===null)break
    }
    return null
  }
  function VS(t,e,a) {
    if(e==="")return null;
    for(; t.nodeType!==3; )if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Pe(t.nextSibling),t===null))return null;
    return t
  }
  function Wu(t) {
    return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState==="complete"
  }
  function _S(t,e) {
    var a=t.ownerDocument;
    if(t.data!=="$?"||a.readyState==="complete")e();
    else {
      var s=function() {
        e(),a.removeEventListener("DOMContentLoaded",s)
      };
      a.addEventListener("DOMContentLoaded",s),t._reactRetry=s
    }
  }
  function Pe(t) {
    for(; t!=null; t=t.nextSibling) {
      var e=t.nodeType;
      if(e===1||e===3)break;
      if(e===8) {
        if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="F!"||e==="F")break;
        if(e==="/$")return null
      }
    }
    return t
  }
  var Iu=null;
  function Ep(t) {
    t=t.previousSibling;
    for(var e=0; t; ) {
      if(t.nodeType===8) {
        var a=t.data;
        if(a==="$"||a==="$!"||a==="$?") {
          if(e===0)return t;
          e--
        } else a==="/$"&&e++
      }
      t=t.previousSibling
    }
    return null
  }
  function Mp(t,e,a) {
    switch(e=Zl(a),t) {
      case"html":if(t=e.documentElement,!t)throw Error(r(452));
      return t;
      case"head":if(t=e.head,!t)throw Error(r(453));
      return t;
      case"body":if(t=e.body,!t)throw Error(r(454));
      return t;
      default:throw Error(r(451))
    }
  }
  function ys(t) {
    for(var e=t.attributes; e.length; )t.removeAttributeNode(e[0]);
    eo(t)
  }
  var Be=new Map,Rp=new Set;
  function Fl(t) {
    return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument
  }
  var xn=Q.d;
  Q.d= {
    f:NS,r:jS,D:US,C:LS,L:BS,m:kS,X:qS,S:HS,M:GS
  };
  function NS() {
    var t=xn.f(),e=ql();
    return t||e
  }
  function jS(t) {
    var e=ji(t);
    e!==null&&e.tag===5&&e.type==="form"?Qh(e):xn.r(t)
  }
  var pa=typeof document>"u"?null:document;
  function Cp(t,e,a) {
    var s=pa;
    if(s&&typeof e=="string"&&e) {
      var o=ze(e);
      o='link[rel="'+t+'"][href="'+o+'"]',typeof a=="string"&&(o+='[crossorigin="'+a+'"]'),Rp.has(o)||(Rp.add(o),t= {
        rel:t,crossOrigin:a,href:e
      },s.querySelector(o)===null&&(e=s.createElement("link"),se(e,"link",t),It(e),s.head.appendChild(e)))
    }
  }
  function US(t) {
    xn.D(t),Cp("dns-prefetch",t,null)
  }
  function LS(t,e) {
    xn.C(t,e),Cp("preconnect",t,e)
  }
  function BS(t,e,a) {
    xn.L(t,e,a);
    var s=pa;
    if(s&&t&&e) {
      var o='link[rel="preload"][as="'+ze(e)+'"]';
      e==="image"&&a&&a.imageSrcSet?(o+='[imagesrcset="'+ze(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(o+='[imagesizes="'+ze(a.imageSizes)+'"]')):o+='[href="'+ze(t)+'"]';
      var c=o;
      switch(e) {
        case"style":c=ya(t);
        break;
        case"script":c=ga(t)
      }
      Be.has(c)||(t=g( {
        rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e
      },a),Be.set(c,t),s.querySelector(o)!==null||e==="style"&&s.querySelector(gs(c))||e==="script"&&s.querySelector(vs(c))||(e=s.createElement("link"),se(e,"link",t),It(e),s.head.appendChild(e)))
    }
  }
  function kS(t,e) {
    xn.m(t,e);
    var a=pa;
    if(a&&t) {
      var s=e&&typeof e.as=="string"?e.as:"script",o='link[rel="modulepreload"][as="'+ze(s)+'"][href="'+ze(t)+'"]',c=o;
      switch(s) {
        case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=ga(t)
      }
      if(!Be.has(c)&&(t=g( {
        rel:"modulepreload",href:t
      },e),Be.set(c,t),a.querySelector(o)===null)) {
        switch(s) {
          case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(vs(c)))return
        }
        s=a.createElement("link"),se(s,"link",t),It(s),a.head.appendChild(s)
      }
    }
  }
  function HS(t,e,a) {
    xn.S(t,e,a);
    var s=pa;
    if(s&&t) {
      var o=Ui(s).hoistableStyles,c=ya(t);
      e=e||"default";
      var y=o.get(c);
      if(!y) {
        var v= {
          loading:0,preload:null
        };
        if(y=s.querySelector(gs(c)))v.loading=5;
        else {
          t=g( {
            rel:"stylesheet",href:t,"data-precedence":e
          },a),(a=Be.get(c))&&tc(t,a);
          var A=y=s.createElement("link");
          It(A),se(A,"link",t),A._p=new Promise(function(O,k) {
            A.onload=O,A.onerror=k
          }),A.addEventListener("load",function() {
            v.loading|=1
          }),A.addEventListener("error",function() {
            v.loading|=2
          }),v.loading|=4,Jl(y,e,s)
        }
        y= {
          type:"stylesheet",instance:y,count:1,state:v
        },o.set(c,y)
      }
    }
  }
  function qS(t,e) {
    xn.X(t,e);
    var a=pa;
    if(a&&t) {
      var s=Ui(a).hoistableScripts,o=ga(t),c=s.get(o);
      c||(c=a.querySelector(vs(o)),c||(t=g( {
        src:t,async:!0
      },e),(e=Be.get(o))&&ec(t,e),c=a.createElement("script"),It(c),se(c,"link",t),a.head.appendChild(c)),c= {
        type:"script",instance:c,count:1,state:null
      },s.set(o,c))
    }
  }
  function GS(t,e) {
    xn.M(t,e);
    var a=pa;
    if(a&&t) {
      var s=Ui(a).hoistableScripts,o=ga(t),c=s.get(o);
      c||(c=a.querySelector(vs(o)),c||(t=g( {
        src:t,async:!0,type:"module"
      },e),(e=Be.get(o))&&ec(t,e),c=a.createElement("script"),It(c),se(c,"link",t),a.head.appendChild(c)),c= {
        type:"script",instance:c,count:1,state:null
      },s.set(o,c))
    }
  }
  function Dp(t,e,a,s) {
    var o=(o=at.current)?Fl(o):null;
    if(!o)throw Error(r(446));
    switch(t) {
      case"meta":case"title":return null;
      case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(e=ya(a.href),a=Ui(o).hoistableStyles,s=a.get(e),s||(s= {
        type:"style",instance:null,count:0,state:null
      },a.set(e,s)),s): {
        type:"void",instance:null,count:0,state:null
      };
      case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string") {
        t=ya(a.href);
        var c=Ui(o).hoistableStyles,y=c.get(t);
        if(y||(o=o.ownerDocument||o,y= {
          type:"stylesheet",instance:null,count:0,state: {
            loading:0,preload:null
          }
        },c.set(t,y),(c=o.querySelector(gs(t)))&&!c._p&&(y.instance=c,y.state.loading=5),Be.has(t)||(a= {
          rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy
        },Be.set(t,a),c||PS(o,t,a,y.state))),e&&s===null)throw Error(r(528,""));
        return y
      }
      if(e&&s!==null)throw Error(r(529,""));
      return null;
      case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=ga(a),a=Ui(o).hoistableScripts,s=a.get(e),s||(s= {
        type:"script",instance:null,count:0,state:null
      },a.set(e,s)),s): {
        type:"void",instance:null,count:0,state:null
      };
      default:throw Error(r(444,t))
    }
  }
  function ya(t) {
    return'href="'+ze(t)+'"'
  }
  function gs(t) {
    return'link[rel="stylesheet"]['+t+"]"
  }
  function Op(t) {
    return g({},t, {
      "data-precedence":t.precedence,precedence:null
    })
  }
  function PS(t,e,a,s) {
    t.querySelector('link[rel="preload"][as="style"]['+e+"]")?s.loading=1:(e=t.createElement("link"),s.preload=e,e.addEventListener("load",function() {
      return s.loading|=1
    }),e.addEventListener("error",function() {
      return s.loading|=2
    }),se(e,"link",a),It(e),t.head.appendChild(e))
  }
  function ga(t) {
    return'[src="'+ze(t)+'"]'
  }
  function vs(t) {
    return"script[async]"+t
  }
  function zp(t,e,a) {
    if(e.count++,e.instance===null)switch(e.type) {
      case"style":var s=t.querySelector('style[data-href~="'+ze(a.href)+'"]');
      if(s)return e.instance=s,It(s),s;
      var o=g({},a, {
        "data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null
      });
      return s=(t.ownerDocument||t).createElement("style"),It(s),se(s,"style",o),Jl(s,a.precedence,t),e.instance=s;
      case"stylesheet":o=ya(a.href);
      var c=t.querySelector(gs(o));
      if(c)return e.state.loading|=4,e.instance=c,It(c),c;
      s=Op(a),(o=Be.get(o))&&tc(s,o),c=(t.ownerDocument||t).createElement("link"),It(c);
      var y=c;
      return y._p=new Promise(function(v,A) {
        y.onload=v,y.onerror=A
      }),se(c,"link",s),e.state.loading|=4,Jl(c,a.precedence,t),e.instance=c;
      case"script":return c=ga(a.src),(o=t.querySelector(vs(c)))?(e.instance=o,It(o),o):(s=a,(o=Be.get(c))&&(s=g({},a),ec(s,o)),t=t.ownerDocument||t,o=t.createElement("script"),It(o),se(o,"link",s),t.head.appendChild(o),e.instance=o);
      case"void":return null;
      default:throw Error(r(443,e.type))
    } else e.type==="stylesheet"&&(e.state.loading&4)===0&&(s=e.instance,e.state.loading|=4,Jl(s,a.precedence,t));
    return e.instance
  }
  function Jl(t,e,a) {
    for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),o=s.length?s[s.length-1]:null,c=o,y=0; y<s.length; y++) {
      var v=s[y];
      if(v.dataset.precedence===e)c=v;
      else if(c!==o)break
    }
    c?c.parentNode.insertBefore(t,c.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))
  }
  function tc(t,e) {
    t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)
  }
  function ec(t,e) {
    t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)
  }
  var Wl=null;
  function Vp(t,e,a) {
    if(Wl===null) {
      var s=new Map,o=Wl=new Map;
      o.set(a,s)
    } else o=Wl,s=o.get(a),s||(s=new Map,o.set(a,s));
    if(s.has(t))return s;
    for(s.set(t,null),a=a.getElementsByTagName(t),o=0; o<a.length; o++) {
      var c=a[o];
      if(!(c[za]||c[oe]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg") {
        var y=c.getAttribute(e)||"";
        y=t+y;
        var v=s.get(y);
        v?v.push(c):s.set(y,[c])
      }
    }
    return s
  }
  function _p(t,e,a) {
    t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)
  }
  function YS(t,e,a) {
    if(a===1||e.itemProp!=null)return!1;
    switch(t) {
      case"meta":case"title":return!0;
      case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;
      return!0;
      case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;
      return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;
      case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0
    }
    return!1
  }
  function Np(t) {
    return!(t.type==="stylesheet"&&(t.state.loading&3)===0)
  }
  var bs=null;
  function $S(){}function XS(t,e,a) {
    if(bs===null)throw Error(r(475));
    var s=bs;
    if(e.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(e.state.loading&4)===0) {
      if(e.instance===null) {
        var o=ya(a.href),c=t.querySelector(gs(o));
        if(c) {
          t=c._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(s.count++,s=Il.bind(s),t.then(s,s)),e.state.loading|=4,e.instance=c,It(c);
          return
        }
        c=t.ownerDocument||t,a=Op(a),(o=Be.get(o))&&tc(a,o),c=c.createElement("link"),It(c);
        var y=c;
        y._p=new Promise(function(v,A) {
          y.onload=v,y.onerror=A
        }),se(c,"link",a),e.instance=c
      }
      s.stylesheets===null&&(s.stylesheets=new Map),s.stylesheets.set(e,t),(t=e.state.preload)&&(e.state.loading&3)===0&&(s.count++,e=Il.bind(s),t.addEventListener("load",e),t.addEventListener("error",e))
    }
  }
  function QS() {
    if(bs===null)throw Error(r(475));
    var t=bs;
    return t.stylesheets&&t.count===0&&nc(t,t.stylesheets),0<t.count?function(e) {
      var a=setTimeout(function() {
        if(t.stylesheets&&nc(t,t.stylesheets),t.unsuspend) {
          var s=t.unsuspend;
          t.unsuspend=null,s()
        }
      },6e4);
      return t.unsuspend=e,function() {
        t.unsuspend=null,clearTimeout(a)
      }
    }
    :null
  }
  function Il() {
    if(this.count--,this.count===0) {
      if(this.stylesheets)nc(this,this.stylesheets);
      else if(this.unsuspend) {
        var t=this.unsuspend;
        this.unsuspend=null,t()
      }
    }
  }
  var tr=null;
  function nc(t,e) {
    t.stylesheets=null,t.unsuspend!==null&&(t.count++,tr=new Map,e.forEach(KS,t),tr=null,Il.call(t))
  }
  function KS(t,e) {
    if(!(e.state.loading&4)) {
      var a=tr.get(t);
      if(a)var s=a.get(null);
      else {
        a=new Map,tr.set(t,a);
        for(var o=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0; c<o.length; c++) {
          var y=o[c];
          (y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(a.set(y.dataset.precedence,y),s=y)
        }
        s&&a.set(null,s)
      }
      o=e.instance,y=o.getAttribute("data-precedence"),c=a.get(y)||s,c===s&&a.set(null,o),a.set(y,o),this.count++,s=Il.bind(this),o.addEventListener("load",s),o.addEventListener("error",s),c?c.parentNode.insertBefore(o,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(o,t.firstChild)),e.state.loading|=4
    }
  }
  var Ss= {
    $$typeof:H,Provider:null,Consumer:null,_currentValue:J,_currentValue2:J,_threadCount:0
  };
  function ZS(t,e,a,s,o,c,y,v) {
    this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Jr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Jr(0),this.hiddenUpdates=Jr(null),this.identifierPrefix=s,this.onUncaughtError=o,this.onCaughtError=c,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=v,this.incompleteTransitions=new Map
  }
  function jp(t,e,a,s,o,c,y,v,A,O,k,P) {
    return t=new ZS(t,e,a,y,v,A,O,P),e=1,c===!0&&(e|=24),c=Ae(3,null,null,e),t.current=c,c.stateNode=t,e=Lo(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState= {
      element:s,isDehydrated:a,cache:e
    },qo(c),t
  }
  function Up(t) {
    return t?(t=Ki,t):Ki
  }
  function Lp(t,e,a,s,o,c) {
    o=Up(o),s.context===null?s.context=o:s.pendingContext=o,s=Vn(e),s.payload= {
      element:a
    },c=c===void 0?null:c,c!==null&&(s.callback=c),a=_n(t,s,e),a!==null&&(Ce(a,t,e),Fa(a,t,e))
  }
  function Bp(t,e) {
    if(t=t.memoizedState,t!==null&&t.dehydrated!==null) {
      var a=t.retryLane;
      t.retryLane=a!==0&&a<e?a:e
    }
  }
  function ic(t,e) {
    Bp(t,e),(t=t.alternate)&&Bp(t,e)
  }
  function kp(t) {
    if(t.tag===13) {
      var e=Qi(t,67108864);
      e!==null&&Ce(e,t,67108864),ic(t,67108864)
    }
  }
  var er=!0;
  function FS(t,e,a,s) {
    var o=N.T;
    N.T=null;
    var c=Q.p;
    try {
      Q.p=2,ac(t,e,a,s)
    } finally {
      Q.p=c,N.T=o
    }
  }
  function JS(t,e,a,s) {
    var o=N.T;
    N.T=null;
    var c=Q.p;
    try {
      Q.p=8,ac(t,e,a,s)
    } finally {
      Q.p=c,N.T=o
    }
  }
  function ac(t,e,a,s) {
    if(er) {
      var o=sc(s);
      if(o===null)$u(t,e,s,nr,a),qp(t,s);
      else if(IS(o,t,e,a,s))s.stopPropagation();
      else if(qp(t,s),e&4&&-1<WS.indexOf(t)) {
        for(; o!==null; ) {
          var c=ji(o);
          if(c!==null)switch(c.tag) {
            case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated) {
              var y=ai(c.pendingLanes);
              if(y!==0) {
                var v=c;
                for(v.pendingLanes|=2,v.entangledLanes|=2; y; ) {
                  var A=1<<31-xe(y);
                  v.entanglements[1]|=A,y&=~A
                }
                Ie(c),(Et&6)===0&&(kl=Ke()+500,hs(0))
              }
            }
            break;
            case 13:v=Qi(c,2),v!==null&&Ce(v,c,2),ql(),ic(c,2)
          }
          if(c=sc(s),c===null&&$u(t,e,s,nr,a),c===o)break;
          o=c
        }
        o!==null&&s.stopPropagation()
      } else $u(t,e,s,null,a)
    }
  }
  function sc(t) {
    return t=uo(t),lc(t)
  }
  var nr=null;
  function lc(t) {
    if(nr=null,t=Ni(t),t!==null) {
      var e=f(t);
      if(e===null)t=null;
      else {
        var a=e.tag;
        if(a===13) {
          if(t=d(e),t!==null)return t;
          t=null
        } else if(a===3) {
          if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;
          t=null
        } else e!==t&&(t=null)
      }
    }
    return nr=t,null
  }
  function Hp(t) {
    switch(t) {
      case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;
      case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;
      case"message":switch(Lb()) {
        case td:return 2;
        case ed:return 8;
        case Ks:case Bb:return 32;
        case nd:return 268435456;
        default:return 32
      }
      default:return 32
    }
  }
  var rc=!1,Xn=null,Qn=null,Kn=null,xs=new Map,Ts=new Map,Zn=[],WS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
  function qp(t,e) {
    switch(t) {
      case"focusin":case"focusout":Xn=null;
      break;
      case"dragenter":case"dragleave":Qn=null;
      break;
      case"mouseover":case"mouseout":Kn=null;
      break;
      case"pointerover":case"pointerout":xs.delete(e.pointerId);
      break;
      case"gotpointercapture":case"lostpointercapture":Ts.delete(e.pointerId)
    }
  }
  function As(t,e,a,s,o,c) {
    return t===null||t.nativeEvent!==c?(t= {
      blockedOn:e,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[o]
    },e!==null&&(e=ji(e),e!==null&&kp(e)),t):(t.eventSystemFlags|=s,e=t.targetContainers,o!==null&&e.indexOf(o)===-1&&e.push(o),t)
  }
  function IS(t,e,a,s,o) {
    switch(e) {
      case"focusin":return Xn=As(Xn,t,e,a,s,o),!0;
      case"dragenter":return Qn=As(Qn,t,e,a,s,o),!0;
      case"mouseover":return Kn=As(Kn,t,e,a,s,o),!0;
      case"pointerover":var c=o.pointerId;
      return xs.set(c,As(xs.get(c)||null,t,e,a,s,o)),!0;
      case"gotpointercapture":return c=o.pointerId,Ts.set(c,As(Ts.get(c)||null,t,e,a,s,o)),!0
    }
    return!1
  }
  function Gp(t) {
    var e=Ni(t.target);
    if(e!==null) {
      var a=f(e);
      if(a!==null) {
        if(e=a.tag,e===13) {
          if(e=d(a),e!==null) {
            t.blockedOn=e,Xb(t.priority,function() {
              if(a.tag===13) {
                var s=Re();
                s=Wr(s);
                var o=Qi(a,s);
                o!==null&&Ce(o,a,s),ic(a,s)
              }
            });
            return
          }
        } else if(e===3&&a.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;
          return
        }
      }
    }
    t.blockedOn=null
  }
  function ir(t) {
    if(t.blockedOn!==null)return!1;
    for(var e=t.targetContainers; 0<e.length; ) {
      var a=sc(t.nativeEvent);
      if(a===null) {
        a=t.nativeEvent;
        var s=new a.constructor(a.type,a);
        oo=s,a.target.dispatchEvent(s),oo=null
      } else return e=ji(a),e!==null&&kp(e),t.blockedOn=a,!1;
      e.shift()
    }
    return!0
  }
  function Pp(t,e,a) {
    ir(t)&&a.delete(e)
  }
  function tx() {
    rc=!1,Xn!==null&&ir(Xn)&&(Xn=null),Qn!==null&&ir(Qn)&&(Qn=null),Kn!==null&&ir(Kn)&&(Kn=null),xs.forEach(Pp),Ts.forEach(Pp)
  }
  function ar(t,e) {
    t.blockedOn===e&&(t.blockedOn=null,rc||(rc=!0,n.unstable_scheduleCallback(n.unstable_NormalPriority,tx)))
  }
  var sr=null;
  function Yp(t) {
    sr!==t&&(sr=t,n.unstable_scheduleCallback(n.unstable_NormalPriority,function() {
      sr===t&&(sr=null);
      for(var e=0; e<t.length; e+=3) {
        var a=t[e],s=t[e+1],o=t[e+2];
        if(typeof s!="function") {
          if(lc(s||a)===null)continue;
          break
        }
        var c=ji(a);
        c!==null&&(t.splice(e,3),e-=3,lu(c, {
          pending:!0,data:o,method:a.method,action:s
        },s,o))
      }
    }))
  }
  function ws(t) {
    function e(A) {
      return ar(A,t)
    }
    Xn!==null&&ar(Xn,t),Qn!==null&&ar(Qn,t),Kn!==null&&ar(Kn,t),xs.forEach(e),Ts.forEach(e);
    for(var a=0; a<Zn.length; a++) {
      var s=Zn[a];
      s.blockedOn===t&&(s.blockedOn=null)
    }
    for(; 0<Zn.length&&(a=Zn[0],a.blockedOn===null); )Gp(a),a.blockedOn===null&&Zn.shift();
    if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0; s<a.length; s+=3) {
      var o=a[s],c=a[s+1],y=o[pe]||null;
      if(typeof c=="function")y||Yp(a);
      else if(y) {
        var v=null;
        if(c&&c.hasAttribute("formAction")) {
          if(o=c,y=c[pe]||null)v=y.formAction;
          else if(lc(o)!==null)continue
        } else v=y.action;
        typeof v=="function"?a[s+1]=v:(a.splice(s,3),s-=3),Yp(a)
      }
    }
  }
  function oc(t) {
    this._internalRoot=t
  }
  lr.prototype.render=oc.prototype.render=function(t) {
    var e=this._internalRoot;
    if(e===null)throw Error(r(409));
    var a=e.current,s=Re();
    Lp(a,s,t,e,null,null)
  },lr.prototype.unmount=oc.prototype.unmount=function() {
    var t=this._internalRoot;
    if(t!==null) {
      this._internalRoot=null;
      var e=t.containerInfo;
      Lp(t.current,2,null,t,null,null),ql(),e[_i]=null
    }
  };
  function lr(t) {
    this._internalRoot=t
  }
  lr.prototype.unstable_scheduleHydration=function(t) {
    if(t) {
      var e=rd();
      t= {
        blockedOn:null,target:t,priority:e
      };
      for(var a=0; a<Zn.length&&e!==0&&e<Zn[a].priority; a++);
      Zn.splice(a,0,t),a===0&&Gp(t)
    }
  };
  var $p=i.version;
  if($p!=="19.1.0")throw Error(r(527,$p,"19.1.0"));
  Q.findDOMNode=function(t) {
    var e=t._reactInternals;
    if(e===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));
    return t=p(e),t=t!==null?m(t):null,t=t===null?null:t.stateNode,t
  };
  var ex= {
    bundleType:0,version:"19.1.0",rendererPackageName:"react-dom",currentDispatcherRef:N,reconcilerVersion:"19.1.0"
  };
  if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u") {
    var rr=__REACT_DEVTOOLS_GLOBAL_HOOK__;
    if(!rr.isDisabled&&rr.supportsFiber)try {
      Ca=rr.inject(ex),Se=rr
    } catch{}
  }
  return Ms.createRoot=function(t,e) {
    if(!u(t))throw Error(r(299));
    var a=!1,s="",o=rm,c=om,y=um,v=null;
    return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(s=e.identifierPrefix),e.onUncaughtError!==void 0&&(o=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(y=e.onRecoverableError),e.unstable_transitionCallbacks!==void 0&&(v=e.unstable_transitionCallbacks)),e=jp(t,1,!1,null,null,a,s,o,c,y,v,null),t[_i]=e.current,Yu(t),new oc(e)
  },Ms.hydrateRoot=function(t,e,a) {
    if(!u(t))throw Error(r(299));
    var s=!1,o="",c=rm,y=om,v=um,A=null,O=null;
    return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(o=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(y=a.onCaughtError),a.onRecoverableError!==void 0&&(v=a.onRecoverableError),a.unstable_transitionCallbacks!==void 0&&(A=a.unstable_transitionCallbacks),a.formState!==void 0&&(O=a.formState)),e=jp(t,1,!0,e,a??null,s,o,c,y,v,A,O),e.context=Up(null),a=e.current,s=Re(),s=Wr(s),o=Vn(s),o.callback=null,_n(a,o,s),a=s,e.current.lanes=a,Oa(e,a),Ie(e),t[_i]=e.current,Yu(t),new lr(e)
  },Ms.version="19.1.0",Ms
}
var ey;
function hx() {
  if(ey)return cc.exports;
  ey=1;
  function n() {
    if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)
    } catch(i) {
      console.error(i)
    }
  }
  return n(),cc.exports=dx(),cc.exports
}
var mx=hx(),Pr=class {
  constructor() {
    this.listeners=new Set,this.subscribe=this.subscribe.bind(this)
  }
  subscribe(n) {
    return this.listeners.add(n),this.onSubscribe(),()=> {
      this.listeners.delete(n),this.onUnsubscribe()
    }
  }
  hasListeners() {
    return this.listeners.size>0
  }
  onSubscribe(){}onUnsubscribe(){}
},px=class extends Pr {
  #t;
  #e;
  #n;
  constructor() {
    super(),this.#n=n=> {
      if(typeof window<"u"&&window.addEventListener) {
        const i=()=>n();
        return window.addEventListener("visibilitychange",i,!1),()=> {
          window.removeEventListener("visibilitychange",i)
        }
      }
    }
  }
  onSubscribe() {
    this.#e||this.setEventListener(this.#n)
  }
  onUnsubscribe() {
    this.hasListeners()||(this.#e?.(),this.#e=void 0)
  }
  setEventListener(n) {
    this.#n=n,this.#e?.(),this.#e=n(i=> {
      typeof i=="boolean"?this.setFocused(i):this.onFocus()
    })
  }
  setFocused(n) {
    this.#t!==n&&(this.#t=n,this.onFocus())
  }
  onFocus() {
    const n=this.isFocused();
    this.listeners.forEach(i=> {
      i(n)
    })
  }
  isFocused() {
    return typeof this.#t=="boolean"?this.#t:globalThis.document?.visibilityState!=="hidden"
  }
},s0=new px,yx= {
  setTimeout:(n,i)=>setTimeout(n,i),clearTimeout:n=>clearTimeout(n),setInterval:(n,i)=>setInterval(n,i),clearInterval:n=>clearInterval(n)
},gx=class {
  #t=yx;
  #e=!1;
  setTimeoutProvider(n) {
    this.#t=n
  }
  setTimeout(n,i) {
    return this.#t.setTimeout(n,i)
  }
  clearTimeout(n) {
    this.#t.clearTimeout(n)
  }
  setInterval(n,i) {
    return this.#t.setInterval(n,i)
  }
  clearInterval(n) {
    this.#t.clearInterval(n)
  }
},jc=new gx;
function vx(n) {
  setTimeout(n,0)
}
var bx=typeof window>"u"||"Deno"in globalThis;
function Xe(){}function Sx(n,i) {
  return typeof n=="function"?n(i):n
}
function xx(n) {
  return typeof n=="number"&&n>=0&&n!==1/0
}
function Tx(n,i) {
  return Math.max(n+(i||0)-Date.now(),0)
}
function Uc(n,i) {
  return typeof n=="function"?n(i):n
}
function Ax(n,i) {
  return typeof n=="function"?n(i):n
}
function ny(n,i) {
  const {
    type:l="all",exact:r,fetchStatus:u,predicate:f,queryKey:d,stale:h
  }
  =n;
  if(d) {
    if(r) {
      if(i.queryHash!==gf(d,i.options))return!1
    } else if(!Ls(i.queryKey,d))return!1
  }
  if(l!=="all") {
    const p=i.isActive();
    if(l==="active"&&!p||l==="inactive"&&p)return!1
  }
  return!(typeof h=="boolean"&&i.isStale()!==h||u&&u!==i.state.fetchStatus||f&&!f(i))
}
function iy(n,i) {
  const {
    exact:l,status:r,predicate:u,mutationKey:f
  }
  =n;
  if(f) {
    if(!i.options.mutationKey)return!1;
    if(l) {
      if(Us(i.options.mutationKey)!==Us(f))return!1
    } else if(!Ls(i.options.mutationKey,f))return!1
  }
  return!(r&&i.state.status!==r||u&&!u(i))
}
function gf(n,i) {
  return(i?.queryKeyHashFn||Us)(n)
}
function Us(n) {
  return JSON.stringify(n,(i,l)=>Lc(l)?Object.keys(l).sort().reduce((r,u)=>(r[u]=l[u],r),{}):l)
}
function Ls(n,i) {
  return n===i?!0:typeof n!=typeof i?!1:n&&i&&typeof n=="object"&&typeof i=="object"?Object.keys(i).every(l=>Ls(n[l],i[l])):!1
}
var wx=Object.prototype.hasOwnProperty;
function l0(n,i,l=0) {
  if(n===i)return n;
  if(l>500)return i;
  const r=ay(n)&&ay(i);
  if(!r&&!(Lc(n)&&Lc(i)))return i;
  const f=(r?n:Object.keys(n)).length,d=r?i:Object.keys(i),h=d.length,p=r?new Array(h):{};
  let m=0;
  for(let g=0; g<h; g++) {
    const b=r?g:d[g],S=n[b],T=i[b];
    if(S===T) {
      p[b]=S,(r?g<f:wx.call(n,b))&&m++;
      continue
    }
    if(S===null||T===null||typeof S!="object"||typeof T!="object") {
      p[b]=T;
      continue
    }
    const w=l0(S,T,l+1);
    p[b]=w,w===S&&m++
  }
  return f===h&&m===f?n:p
}
function ay(n) {
  return Array.isArray(n)&&n.length===Object.keys(n).length
}
function Lc(n) {
  if(!sy(n))return!1;
  const i=n.constructor;
  if(i===void 0)return!0;
  const l=i.prototype;
  return!(!sy(l)||!l.hasOwnProperty("isPrototypeOf")||Object.getPrototypeOf(n)!==Object.prototype)
}
function sy(n) {
  return Object.prototype.toString.call(n)==="[object Object]"
}
function Ex(n) {
  return new Promise(i=> {
    jc.setTimeout(i,n)
  })
}
function Mx(n,i,l) {
  return typeof l.structuralSharing=="function"?l.structuralSharing(n,i):l.structuralSharing!==!1?l0(n,i):i
}
function Rx(n,i,l=0) {
  const r=[...n,i];
  return l&&r.length>l?r.slice(1):r
}
function Cx(n,i,l=0) {
  const r=[i,...n];
  return l&&r.length>l?r.slice(0,-1):r
}
var vf=Symbol();
function r0(n,i) {
  return!n.queryFn&&i?.initialPromise?()=>i.initialPromise:!n.queryFn||n.queryFn===vf?()=>Promise.reject(new Error(`Missing queryFn: '${n.queryHash}'`)):n.queryFn
}
function Dx(n,i,l) {
  let r=!1,u;
  return Object.defineProperty(n,"signal", {
    enumerable:!0,get:()=>(u??=i(),r||(r=!0,u.aborted?l():u.addEventListener("abort",l, {
      once:!0
    })),u)
  }),n
}
var o0=(()=> {
  let n=()=>bx;
  return {
    isServer() {
      return n()
    },setIsServer(i) {
      n=i
    }
  }
})();
function Ox() {
  let n,i;
  const l=new Promise((u,f)=> {
    n=u,i=f
  });
  l.status="pending",l.catch(()=>{});
  function r(u) {
    Object.assign(l,u),delete l.resolve,delete l.reject
  }
  return l.resolve=u=> {
    r( {
      status:"fulfilled",value:u
    }),n(u)
  },l.reject=u=> {
    r( {
      status:"rejected",reason:u
    }),i(u)
  },l
}
var zx=vx;
function Vx() {
  let n=[],i=0,l=h=> {
    h()
  },r=h=> {
    h()
  },u=zx;
  const f=h=> {
    i?n.push(h):u(()=> {
      l(h)
    })
  },d=()=> {
    const h=n;
    n=[],h.length&&u(()=> {
      r(()=> {
        h.forEach(p=> {
          l(p)
        })
      })
    })
  };
  return {
    batch:h=> {
      let p;
      i++;
      try {
        p=h()
      } finally {
        i--,i||d()
      }
      return p
    },batchCalls:h=>(...p)=> {
      f(()=> {
        h(...p)
      })
    },schedule:f,setNotifyFunction:h=> {
      l=h
    },setBatchNotifyFunction:h=> {
      r=h
    },setScheduler:h=> {
      u=h
    }
  }
}
var de=Vx(),_x=class extends Pr {
  #t=!0;
  #e;
  #n;
  constructor() {
    super(),this.#n=n=> {
      if(typeof window<"u"&&window.addEventListener) {
        const i=()=>n(!0),l=()=>n(!1);
        return window.addEventListener("online",i,!1),window.addEventListener("offline",l,!1),()=> {
          window.removeEventListener("online",i),window.removeEventListener("offline",l)
        }
      }
    }
  }
  onSubscribe() {
    this.#e||this.setEventListener(this.#n)
  }
  onUnsubscribe() {
    this.hasListeners()||(this.#e?.(),this.#e=void 0)
  }
  setEventListener(n) {
    this.#n=n,this.#e?.(),this.#e=n(this.setOnline.bind(this))
  }
  setOnline(n) {
    this.#t!==n&&(this.#t=n,this.listeners.forEach(l=> {
      l(n)
    }))
  }
  isOnline() {
    return this.#t
  }
},Dr=new _x;
function Nx(n) {
  return Math.min(1e3*2**n,3e4)
}
function u0(n) {
  return(n??"online")==="online"?Dr.isOnline():!0
}
var Bc=class extends Error {
  constructor(n) {
    super("CancelledError"),this.revert=n?.revert,this.silent=n?.silent
  }
};
function c0(n) {
  let i=!1,l=0,r;
  const u=Ox(),f=()=>u.status!=="pending",d=M=> {
    if(!f()) {
      const C=new Bc(M);
      S(C),n.onCancel?.(C)
    }
  },h=()=> {
    i=!0
  },p=()=> {
    i=!1
  },m=()=>s0.isFocused()&&(n.networkMode==="always"||Dr.isOnline())&&n.canRun(),g=()=>u0(n.networkMode)&&n.canRun(),b=M=> {
    f()||(r?.(),u.resolve(M))
  },S=M=> {
    f()||(r?.(),u.reject(M))
  },T=()=>new Promise(M=> {
    r=C=> {
      (f()||m())&&M(C)
    },n.onPause?.()
  }).then(()=> {
    r=void 0,f()||n.onContinue?.()
  }),w=()=> {
    if(f())return;
    let M;
    const C=l===0?n.initialPromise:void 0;
    try {
      M=C??n.fn()
    } catch(_) {
      M=Promise.reject(_)
    }
    Promise.resolve(M).then(b).catch(_=> {
      if(f())return;
      const B=n.retry??(o0.isServer()?0:3),H=n.retryDelay??Nx,$=typeof H=="function"?H(l,_):H,Y=B===!0||typeof B=="number"&&l<B||typeof B=="function"&&B(l,_);
      if(i||!Y) {
        S(_);
        return
      }
      l++,n.onFail?.(l,_),Ex($).then(()=>m()?void 0:T()).then(()=> {
        i?S(_):w()
      })
    })
  };
  return {
    promise:u,status:()=>u.status,cancel:d,continue:()=>(r?.(),u),cancelRetry:h,continueRetry:p,canStart:g,start:()=>(g()?w():T().then(w),u)
  }
}
var f0=class {
  #t;
  destroy() {
    this.clearGcTimeout()
  }
  scheduleGc() {
    this.clearGcTimeout(),xx(this.gcTime)&&(this.#t=jc.setTimeout(()=> {
      this.optionalRemove()
    },this.gcTime))
  }
  updateGcTime(n) {
    this.gcTime=Math.max(this.gcTime||0,n??(o0.isServer()?1/0:300*1e3))
  }
  clearGcTimeout() {
    this.#t!==void 0&&(jc.clearTimeout(this.#t),this.#t=void 0)
  }
};
function jx(n) {
  return {
    onFetch:(i,l)=> {
      const r=i.options,u=i.fetchOptions?.meta?.fetchMore?.direction,f=i.state.data?.pages||[],d=i.state.data?.pageParams||[];
      let h= {
        pages:[],pageParams:[]
      },p=0;
      const m=async()=> {
        let g=!1;
        const b=w=> {
          Dx(w,()=>i.signal,()=>g=!0)
        },S=r0(i.options,i.fetchOptions),T=async(w,M,C)=> {
          if(g)return Promise.reject(i.signal.reason);
          if(M==null&&w.pages.length)return Promise.resolve(w);
          const B=(()=> {
            const X= {
              client:i.client,queryKey:i.queryKey,pageParam:M,direction:C?"backward":"forward",meta:i.options.meta
            };
            return b(X),X
          })(),H=await S(B), {
            maxPages:$
          }
          =i.options,Y=C?Cx:Rx;
          return {
            pages:Y(w.pages,H,$),pageParams:Y(w.pageParams,M,$)
          }
        };
        if(u&&f.length) {
          const w=u==="backward",M=w?Ux:ly,C= {
            pages:f,pageParams:d
          },_=M(r,C);
          h=await T(C,_,w)
        } else {
          const w=n??f.length;
          do {
            const M=p===0?d[0]??r.initialPageParam:ly(r,h);
            if(p>0&&M==null)break;
            h=await T(h,M),p++
          } while(p<w)
        }
        return h
      };
      i.options.persister?i.fetchFn=()=>i.options.persister?.(m, {
        client:i.client,queryKey:i.queryKey,meta:i.options.meta,signal:i.signal
      },l):i.fetchFn=m
    }
  }
}
function ly(n, {
  pages:i,pageParams:l
}) {
  const r=i.length-1;
  return i.length>0?n.getNextPageParam(i[r],i,l[r],l):void 0
}
function Ux(n, {
  pages:i,pageParams:l
}) {
  return i.length>0?n.getPreviousPageParam?.(i[0],i,l[0],l):void 0
}
var Lx=class extends f0 {
  #t;
  #e;
  #n;
  #a;
  #s;
  #i;
  #o;
  #l;
  constructor(n) {
    super(),this.#l=!1,this.#o=n.defaultOptions,this.setOptions(n.options),this.observers=[],this.#s=n.client,this.#a=this.#s.getQueryCache(),this.queryKey=n.queryKey,this.queryHash=n.queryHash,this.#e=oy(this.options),this.state=n.state??this.#e,this.scheduleGc()
  }
  get meta() {
    return this.options.meta
  }
  get queryType() {
    return this.#t
  }
  get promise() {
    return this.#i?.promise
  }
  setOptions(n) {
    if(this.options= {
      ...this.#o,...n
    },n?._type&&(this.#t=n._type),this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0) {
      const i=oy(this.options);
      i.data!==void 0&&(this.setState(ry(i.data,i.dataUpdatedAt)),this.#e=i)
    }
  }
  optionalRemove() {
    !this.observers.length&&this.state.fetchStatus==="idle"&&this.#a.remove(this)
  }
  setData(n,i) {
    const l=Mx(this.state.data,n,this.options);
    return this.#r( {
      data:l,type:"success",dataUpdatedAt:i?.updatedAt,manual:i?.manual
    }),l
  }
  setState(n) {
    this.#r( {
      type:"setState",state:n
    })
  }
  cancel(n) {
    const i=this.#i?.promise;
    return this.#i?.cancel(n),i?i.then(Xe).catch(Xe):Promise.resolve()
  }
  destroy() {
    super.destroy(),this.cancel( {
      silent:!0
    })
  }
  get resetState() {
    return this.#e
  }
  reset() {
    this.destroy(),this.setState(this.resetState)
  }
  isActive() {
    return this.observers.some(n=>Ax(n.options.enabled,this)!==!1)
  }
  isDisabled() {
    return this.getObserversCount()>0?!this.isActive():this.options.queryFn===vf||!this.isFetched()
  }
  isFetched() {
    return this.state.dataUpdateCount+this.state.errorUpdateCount>0
  }
  isStatic() {
    return this.getObserversCount()>0?this.observers.some(n=>Uc(n.options.staleTime,this)==="static"):!1
  }
  isStale() {
    return this.getObserversCount()>0?this.observers.some(n=>n.getCurrentResult().isStale):this.state.data===void 0||this.state.isInvalidated
  }
  isStaleByTime(n=0) {
    return this.state.data===void 0?!0:n==="static"?!1:this.state.isInvalidated?!0:!Tx(this.state.dataUpdatedAt,n)
  }
  onFocus() {
    this.observers.find(i=>i.shouldFetchOnWindowFocus())?.refetch( {
      cancelRefetch:!1
    }),this.#i?.continue()
  }
  onOnline() {
    this.observers.find(i=>i.shouldFetchOnReconnect())?.refetch( {
      cancelRefetch:!1
    }),this.#i?.continue()
  }
  addObserver(n) {
    this.observers.includes(n)||(this.observers.push(n),this.clearGcTimeout(),this.#a.notify( {
      type:"observerAdded",query:this,observer:n
    }))
  }
  removeObserver(n) {
    this.observers.includes(n)&&(this.observers=this.observers.filter(i=>i!==n),this.observers.length||(this.#i&&(this.#l||this.#u()?this.#i.cancel( {
      revert:!0
    }):this.#i.cancelRetry()),this.scheduleGc()),this.#a.notify( {
      type:"observerRemoved",query:this,observer:n
    }))
  }
  getObserversCount() {
    return this.observers.length
  }
  #u() {
    return this.state.fetchStatus==="paused"&&this.state.status==="pending"
  }
  invalidate() {
    this.state.isInvalidated||this.#r( {
      type:"invalidate"
    })
  }
  async fetch(n,i) {
    if(this.state.fetchStatus!=="idle"&&this.#i?.status()!=="rejected") {
      if(this.state.data!==void 0&&i?.cancelRefetch)this.cancel( {
        silent:!0
      });
      else if(this.#i)return this.#i.continueRetry(),this.#i.promise
    }
    if(n&&this.setOptions(n),!this.options.queryFn) {
      const p=this.observers.find(m=>m.options.queryFn);
      p&&this.setOptions(p.options)
    }
    const l=new AbortController,r=p=> {
      Object.defineProperty(p,"signal", {
        enumerable:!0,get:()=>(this.#l=!0,l.signal)
      })
    },u=()=> {
      const p=r0(this.options,i),g=(()=> {
        const b= {
          client:this.#s,queryKey:this.queryKey,meta:this.meta
        };
        return r(b),b
      })();
      return this.#l=!1,this.options.persister?this.options.persister(p,g,this):p(g)
    },d=(()=> {
      const p= {
        fetchOptions:i,options:this.options,queryKey:this.queryKey,client:this.#s,state:this.state,fetchFn:u
      };
      return r(p),p
    })();
    (this.#t==="infinite"?jx(this.options.pages):this.options.behavior)?.onFetch(d,this),this.#n=this.state,(this.state.fetchStatus==="idle"||this.state.fetchMeta!==d.fetchOptions?.meta)&&this.#r( {
      type:"fetch",meta:d.fetchOptions?.meta
    }),this.#i=c0( {
      initialPromise:i?.initialPromise,fn:d.fetchFn,onCancel:p=> {
        p instanceof Bc&&p.revert&&this.setState( {
          ...this.#n,fetchStatus:"idle"
        }),l.abort()
      },onFail:(p,m)=> {
        this.#r( {
          type:"failed",failureCount:p,error:m
        })
      },onPause:()=> {
        this.#r( {
          type:"pause"
        })
      },onContinue:()=> {
        this.#r( {
          type:"continue"
        })
      },retry:d.options.retry,retryDelay:d.options.retryDelay,networkMode:d.options.networkMode,canRun:()=>!0
    });
    try {
      const p=await this.#i.start();
      if(p===void 0)throw new Error(`${this.queryHash} data is undefined`);
      return this.setData(p),this.#a.config.onSuccess?.(p,this),this.#a.config.onSettled?.(p,this.state.error,this),p
    } catch(p) {
      if(p instanceof Bc) {
        if(p.silent)return this.#i.promise;
        if(p.revert) {
          if(this.state.data===void 0)throw p;
          return this.state.data
        }
      }
      throw this.#r( {
        type:"error",error:p
      }),this.#a.config.onError?.(p,this),this.#a.config.onSettled?.(this.state.data,p,this),p
    } finally {
      this.scheduleGc()
    }
  }
  #r(n) {
    const i=l=> {
      switch(n.type) {
        case"failed":return {
          ...l,fetchFailureCount:n.failureCount,fetchFailureReason:n.error
        };
        case"pause":return {
          ...l,fetchStatus:"paused"
        };
        case"continue":return {
          ...l,fetchStatus:"fetching"
        };
        case"fetch":return {
          ...l,...Bx(l.data,this.options),fetchMeta:n.meta??null
        };
        case"success":const r= {
          ...l,...ry(n.data,n.dataUpdatedAt),dataUpdateCount:l.dataUpdateCount+1,...!n.manual&& {
            fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null
          }
        };
        return this.#n=n.manual?r:void 0,r;
        case"error":const u=n.error;
        return {
          ...l,error:u,errorUpdateCount:l.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:l.fetchFailureCount+1,fetchFailureReason:u,fetchStatus:"idle",status:"error",isInvalidated:!0
        };
        case"invalidate":return {
          ...l,isInvalidated:!0
        };
        case"setState":return {
          ...l,...n.state
        }
      }
    };
    this.state=i(this.state),de.batch(()=> {
      this.observers.forEach(l=> {
        l.onQueryUpdate()
      }),this.#a.notify( {
        query:this,type:"updated",action:n
      })
    })
  }
};
function Bx(n,i) {
  return {
    fetchFailureCount:0,fetchFailureReason:null,fetchStatus:u0(i.networkMode)?"fetching":"paused",...n===void 0&& {
      error:null,status:"pending"
    }
  }
}
function ry(n,i) {
  return {
    data:n,dataUpdatedAt:i??Date.now(),error:null,isInvalidated:!1,status:"success"
  }
}
function oy(n) {
  const i=typeof n.initialData=="function"?n.initialData():n.initialData,l=i!==void 0,r=l?typeof n.initialDataUpdatedAt=="function"?n.initialDataUpdatedAt():n.initialDataUpdatedAt:0;
  return {
    data:i,dataUpdateCount:0,dataUpdatedAt:l?r??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:l?"success":"pending",fetchStatus:"idle"
  }
}
var kx=class extends f0 {
  #t;
  #e;
  #n;
  #a;
  constructor(n) {
    super(),this.#t=n.client,this.mutationId=n.mutationId,this.#n=n.mutationCache,this.#e=[],this.state=n.state||Hx(),this.setOptions(n.options),this.scheduleGc()
  }
  setOptions(n) {
    this.options=n,this.updateGcTime(this.options.gcTime)
  }
  get meta() {
    return this.options.meta
  }
  addObserver(n) {
    this.#e.includes(n)||(this.#e.push(n),this.clearGcTimeout(),this.#n.notify( {
      type:"observerAdded",mutation:this,observer:n
    }))
  }
  removeObserver(n) {
    this.#e=this.#e.filter(i=>i!==n),this.scheduleGc(),this.#n.notify( {
      type:"observerRemoved",mutation:this,observer:n
    })
  }
  optionalRemove() {
    this.#e.length||(this.state.status==="pending"?this.scheduleGc():this.#n.remove(this))
  }
  continue() {
    return this.#a?.continue()??this.execute(this.state.variables)
  }
  async execute(n) {
    const i=()=> {
      this.#s( {
        type:"continue"
      })
    },l= {
      client:this.#t,meta:this.options.meta,mutationKey:this.options.mutationKey
    };
    this.#a=c0( {
      fn:()=>this.options.mutationFn?this.options.mutationFn(n,l):Promise.reject(new Error("No mutationFn found")),onFail:(f,d)=> {
        this.#s( {
          type:"failed",failureCount:f,error:d
        })
      },onPause:()=> {
        this.#s( {
          type:"pause"
        })
      },onContinue:i,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>this.#n.canRun(this)
    });
    const r=this.state.status==="pending",u=!this.#a.canStart();
    try {
      if(r)i();
      else {
        this.#s( {
          type:"pending",variables:n,isPaused:u
        }),this.#n.config.onMutate&&await this.#n.config.onMutate(n,this,l);
        const d=await this.options.onMutate?.(n,l);
        d!==this.state.context&&this.#s( {
          type:"pending",context:d,variables:n,isPaused:u
        })
      }
      const f=await this.#a.start();
      return await this.#n.config.onSuccess?.(f,n,this.state.context,this,l),await this.options.onSuccess?.(f,n,this.state.context,l),await this.#n.config.onSettled?.(f,null,this.state.variables,this.state.context,this,l),await this.options.onSettled?.(f,null,n,this.state.context,l),this.#s( {
        type:"success",data:f
      }),f
    } catch(f) {
      try {
        await this.#n.config.onError?.(f,n,this.state.context,this,l)
      } catch(d) {
        Promise.reject(d)
      }
      try {
        await this.options.onError?.(f,n,this.state.context,l)
      } catch(d) {
        Promise.reject(d)
      }
      try {
        await this.#n.config.onSettled?.(void 0,f,this.state.variables,this.state.context,this,l)
      } catch(d) {
        Promise.reject(d)
      }
      try {
        await this.options.onSettled?.(void 0,f,n,this.state.context,l)
      } catch(d) {
        Promise.reject(d)
      }
      throw this.#s( {
        type:"error",error:f
      }),f
    } finally {
      this.#n.runNext(this)
    }
  }
  #s(n) {
    const i=l=> {
      switch(n.type) {
        case"failed":return {
          ...l,failureCount:n.failureCount,failureReason:n.error
        };
        case"pause":return {
          ...l,isPaused:!0
        };
        case"continue":return {
          ...l,isPaused:!1
        };
        case"pending":return {
          ...l,context:n.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:n.isPaused,status:"pending",variables:n.variables,submittedAt:Date.now()
        };
        case"success":return {
          ...l,data:n.data,failureCount:0,failureReason:null,error:null,status:"success",isPaused:!1
        };
        case"error":return {
          ...l,data:void 0,error:n.error,failureCount:l.failureCount+1,failureReason:n.error,isPaused:!1,status:"error"
        }
      }
    };
    this.state=i(this.state),de.batch(()=> {
      this.#e.forEach(l=> {
        l.onMutationUpdate(n)
      }),this.#n.notify( {
        mutation:this,type:"updated",action:n
      })
    })
  }
};
function Hx() {
  return {
    context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0
  }
}
var qx=class extends Pr {
  constructor(n={}) {
    super(),this.config=n,this.#t=new Set,this.#e=new Map,this.#n=0
  }
  #t;
  #e;
  #n;
  build(n,i,l) {
    const r=new kx( {
      client:n,mutationCache:this,mutationId:++this.#n,options:n.defaultMutationOptions(i),state:l
    });
    return this.add(r),r
  }
  add(n) {
    this.#t.add(n);
    const i=or(n);
    if(typeof i=="string") {
      const l=this.#e.get(i);
      l?l.push(n):this.#e.set(i,[n])
    }
    this.notify( {
      type:"added",mutation:n
    })
  }
  remove(n) {
    if(this.#t.delete(n)) {
      const i=or(n);
      if(typeof i=="string") {
        const l=this.#e.get(i);
        if(l)if(l.length>1) {
          const r=l.indexOf(n);
          r!==-1&&l.splice(r,1)
        } else l[0]===n&&this.#e.delete(i)
      }
    }
    this.notify( {
      type:"removed",mutation:n
    })
  }
  canRun(n) {
    const i=or(n);
    if(typeof i=="string") {
      const r=this.#e.get(i)?.find(u=>u.state.status==="pending");
      return!r||r===n
    } else return!0
  }
  runNext(n) {
    const i=or(n);
    return typeof i=="string"?this.#e.get(i)?.find(r=>r!==n&&r.state.isPaused)?.continue()??Promise.resolve():Promise.resolve()
  }
  clear() {
    de.batch(()=> {
      this.#t.forEach(n=> {
        this.notify( {
          type:"removed",mutation:n
        })
      }),this.#t.clear(),this.#e.clear()
    })
  }
  getAll() {
    return Array.from(this.#t)
  }
  find(n) {
    const i= {
      exact:!0,...n
    };
    return this.getAll().find(l=>iy(i,l))
  }
  findAll(n={}) {
    return this.getAll().filter(i=>iy(n,i))
  }
  notify(n) {
    de.batch(()=> {
      this.listeners.forEach(i=> {
        i(n)
      })
    })
  }
  resumePausedMutations() {
    const n=this.getAll().filter(i=>i.state.isPaused);
    return de.batch(()=>Promise.all(n.map(i=>i.continue().catch(Xe))))
  }
};
function or(n) {
  return n.options.scope?.id
}
var Gx=class extends Pr {
  constructor(n={}) {
    super(),this.config=n,this.#t=new Map
  }
  #t;
  build(n,i,l) {
    const r=i.queryKey,u=i.queryHash??gf(r,i);
    let f=this.get(u);
    return f||(f=new Lx( {
      client:n,queryKey:r,queryHash:u,options:n.defaultQueryOptions(i),state:l,defaultOptions:n.getQueryDefaults(r)
    }),this.add(f)),f
  }
  add(n) {
    this.#t.has(n.queryHash)||(this.#t.set(n.queryHash,n),this.notify( {
      type:"added",query:n
    }))
  }
  remove(n) {
    const i=this.#t.get(n.queryHash);
    i&&(n.destroy(),i===n&&this.#t.delete(n.queryHash),this.notify( {
      type:"removed",query:n
    }))
  }
  clear() {
    de.batch(()=> {
      this.getAll().forEach(n=> {
        this.remove(n)
      })
    })
  }
  get(n) {
    return this.#t.get(n)
  }
  getAll() {
    return[...this.#t.values()]
  }
  find(n) {
    const i= {
      exact:!0,...n
    };
    return this.getAll().find(l=>ny(i,l))
  }
  findAll(n={}) {
    const i=this.getAll();
    return Object.keys(n).length>0?i.filter(l=>ny(n,l)):i
  }
  notify(n) {
    de.batch(()=> {
      this.listeners.forEach(i=> {
        i(n)
      })
    })
  }
  onFocus() {
    de.batch(()=> {
      this.getAll().forEach(n=> {
        n.onFocus()
      })
    })
  }
  onOnline() {
    de.batch(()=> {
      this.getAll().forEach(n=> {
        n.onOnline()
      })
    })
  }
},Px=class {
  #t;
  #e;
  #n;
  #a;
  #s;
  #i;
  #o;
  #l;
  constructor(n={}) {
    this.#t=n.queryCache||new Gx,this.#e=n.mutationCache||new qx,this.#n=n.defaultOptions||{},this.#a=new Map,this.#s=new Map,this.#i=0
  }
  mount() {
    this.#i++,this.#i===1&&(this.#o=s0.subscribe(async n=> {
      n&&(await this.resumePausedMutations(),this.#t.onFocus())
    }),this.#l=Dr.subscribe(async n=> {
      n&&(await this.resumePausedMutations(),this.#t.onOnline())
    }))
  }
  unmount() {
    this.#i--,this.#i===0&&(this.#o?.(),this.#o=void 0,this.#l?.(),this.#l=void 0)
  }
  isFetching(n) {
    return this.#t.findAll( {
      ...n,fetchStatus:"fetching"
    }).length
  }
  isMutating(n) {
    return this.#e.findAll( {
      ...n,status:"pending"
    }).length
  }
  getQueryData(n) {
    const i=this.defaultQueryOptions( {
      queryKey:n
    });
    return this.#t.get(i.queryHash)?.state.data
  }
  ensureQueryData(n) {
    const i=this.defaultQueryOptions(n),l=this.#t.build(this,i),r=l.state.data;
    return r===void 0?this.fetchQuery(n):(n.revalidateIfStale&&l.isStaleByTime(Uc(i.staleTime,l))&&this.prefetchQuery(i),Promise.resolve(r))
  }
  getQueriesData(n) {
    return this.#t.findAll(n).map(( {
      queryKey:i,state:l
    })=> {
      const r=l.data;
      return[i,r]
    })
  }
  setQueryData(n,i,l) {
    const r=this.defaultQueryOptions( {
      queryKey:n
    }),f=this.#t.get(r.queryHash)?.state.data,d=Sx(i,f);
    if(d!==void 0)return this.#t.build(this,r).setData(d, {
      ...l,manual:!0
    })
  }
  setQueriesData(n,i,l) {
    return de.batch(()=>this.#t.findAll(n).map(( {
      queryKey:r
    })=>[r,this.setQueryData(r,i,l)]))
  }
  getQueryState(n) {
    const i=this.defaultQueryOptions( {
      queryKey:n
    });
    return this.#t.get(i.queryHash)?.state
  }
  removeQueries(n) {
    const i=this.#t;
    de.batch(()=> {
      i.findAll(n).forEach(l=> {
        i.remove(l)
      })
    })
  }
  resetQueries(n,i) {
    const l=this.#t;
    return de.batch(()=>(l.findAll(n).forEach(r=> {
      r.reset()
    }),this.refetchQueries( {
      type:"active",...n
    },i)))
  }
  cancelQueries(n,i={}) {
    const l= {
      revert:!0,...i
    },r=de.batch(()=>this.#t.findAll(n).map(u=>u.cancel(l)));
    return Promise.all(r).then(Xe).catch(Xe)
  }
  invalidateQueries(n,i={}) {
    return de.batch(()=>(this.#t.findAll(n).forEach(l=> {
      l.invalidate()
    }),n?.refetchType==="none"?Promise.resolve():this.refetchQueries( {
      ...n,type:n?.refetchType??n?.type??"active"
    },i)))
  }
  refetchQueries(n,i={}) {
    const l= {
      ...i,cancelRefetch:i.cancelRefetch??!0
    },r=de.batch(()=>this.#t.findAll(n).filter(u=>!u.isDisabled()&&!u.isStatic()).map(u=> {
      let f=u.fetch(void 0,l);
      return l.throwOnError||(f=f.catch(Xe)),u.state.fetchStatus==="paused"?Promise.resolve():f
    }));
    return Promise.all(r).then(Xe)
  }
  fetchQuery(n) {
    const i=this.defaultQueryOptions(n);
    i.retry===void 0&&(i.retry=!1);
    const l=this.#t.build(this,i);
    return l.isStaleByTime(Uc(i.staleTime,l))?l.fetch(i):Promise.resolve(l.state.data)
  }
  prefetchQuery(n) {
    return this.fetchQuery(n).then(Xe).catch(Xe)
  }
  fetchInfiniteQuery(n) {
    return n._type="infinite",this.fetchQuery(n)
  }
  prefetchInfiniteQuery(n) {
    return this.fetchInfiniteQuery(n).then(Xe).catch(Xe)
  }
  ensureInfiniteQueryData(n) {
    return n._type="infinite",this.ensureQueryData(n)
  }
  resumePausedMutations() {
    return Dr.isOnline()?this.#e.resumePausedMutations():Promise.resolve()
  }
  getQueryCache() {
    return this.#t
  }
  getMutationCache() {
    return this.#e
  }
  getDefaultOptions() {
    return this.#n
  }
  setDefaultOptions(n) {
    this.#n=n
  }
  setQueryDefaults(n,i) {
    this.#a.set(Us(n), {
      queryKey:n,defaultOptions:i
    })
  }
  getQueryDefaults(n) {
    const i=[...this.#a.values()],l={};
    return i.forEach(r=> {
      Ls(n,r.queryKey)&&Object.assign(l,r.defaultOptions)
    }),l
  }
  setMutationDefaults(n,i) {
    this.#s.set(Us(n), {
      mutationKey:n,defaultOptions:i
    })
  }
  getMutationDefaults(n) {
    const i=[...this.#s.values()],l={};
    return i.forEach(r=> {
      Ls(n,r.mutationKey)&&Object.assign(l,r.defaultOptions)
    }),l
  }
  defaultQueryOptions(n) {
    if(n._defaulted)return n;
    const i= {
      ...this.#n.queries,...this.getQueryDefaults(n.queryKey),...n,_defaulted:!0
    };
    return i.queryHash||(i.queryHash=gf(i.queryKey,i)),i.refetchOnReconnect===void 0&&(i.refetchOnReconnect=i.networkMode!=="always"),i.throwOnError===void 0&&(i.throwOnError=!!i.suspense),!i.networkMode&&i.persister&&(i.networkMode="offlineFirst"),i.queryFn===vf&&(i.enabled=!1),i
  }
  defaultMutationOptions(n) {
    return n?._defaulted?n: {
      ...this.#n.mutations,...n?.mutationKey&&this.getMutationDefaults(n.mutationKey),...n,_defaulted:!0
    }
  }
  clear() {
    this.#t.clear(),this.#e.clear()
  }
},U=Gr();
const Or=ax(U),d0=ix( {
  __proto__:null,default:Or
},[U]);
var Yx=U.createContext(void 0),$x=( {
  client:n,children:i
})=>(U.useEffect(()=>(n.mount(),()=> {
  n.unmount()
}),[n]),L.jsx(Yx.Provider, {
  value:n,children:i
}));
function Xx(n,i) {
  if(n instanceof RegExp)return {
    keys:!1,pattern:n
  };
  var l,r,u,f,d=[],h="",p=n.split("/");
  for(p[0]||p.shift(); u=p.shift(); )l=u[0],l==="*"?(d.push(l),h+=u[1]==="?"?"(?:/(.*))?":"/(.*)"):l===":"?(r=u.indexOf("?",1),f=u.indexOf(".",1),d.push(u.substring(1,~r?r:~f?f:u.length)),h+=~r&&!~f?"(?:/([^/]+?))?":"/([^/]+?)",~f&&(h+=(~r?"?":"")+"\\"+u.substring(f))):h+="/"+u;
  return {
    keys:d,pattern:new RegExp("^"+h+(i?"(?=$|/)":"/?$"),"i")
  }
}
var pc= {
  exports:{}
},yc={};
var uy;
function Qx() {
  if(uy)return yc;
  uy=1;
  var n=Gr();
  function i(b,S) {
    return b===S&&(b!==0||1/b===1/S)||b!==b&&S!==S
  }
  var l=typeof Object.is=="function"?Object.is:i,r=n.useState,u=n.useEffect,f=n.useLayoutEffect,d=n.useDebugValue;
  function h(b,S) {
    var T=S(),w=r( {
      inst: {
        value:T,getSnapshot:S
      }
    }),M=w[0].inst,C=w[1];
    return f(function() {
      M.value=T,M.getSnapshot=S,p(M)&&C( {
        inst:M
      })
    },[b,T,S]),u(function() {
      return p(M)&&C( {
        inst:M
      }),b(function() {
        p(M)&&C( {
          inst:M
        })
      })
    },[b]),d(T),T
  }
  function p(b) {
    var S=b.getSnapshot;
    b=b.value;
    try {
      var T=S();
      return!l(b,T)
    } catch {
      return!0
    }
  }
  function m(b,S) {
    return S()
  }
  var g=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?m:h;
  return yc.useSyncExternalStore=n.useSyncExternalStore!==void 0?n.useSyncExternalStore:g,yc
}
var cy;
function Kx() {
  return cy||(cy=1,pc.exports=Qx()),pc.exports
}
var h0=Kx();
const Zx=d0.useInsertionEffect,Fx=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Jx=Fx?U.useLayoutEffect:U.useEffect,Wx=Zx||Jx,m0=n=> {
  const i=U.useRef([n,(...l)=>i[0](...l)]).current;
  return Wx(()=> {
    i[0]=n
  }),i[1]
},Ix="popstate",bf="pushState",Sf="replaceState",tT="hashchange",fy=[Ix,bf,Sf,tT],eT=n=> {
  for(const i of fy)addEventListener(i,n);
  return()=> {
    for(const i of fy)removeEventListener(i,n)
  }
},p0=(n,i)=>h0.useSyncExternalStore(eT,n,i),dy=()=>location.search,nT=( {
  ssrSearch:n
}
={})=>p0(dy,n!=null?()=>n:dy),hy=()=>location.pathname,iT=( {
  ssrPath:n
}
={})=>p0(hy,n!=null?()=>n:hy),aT=(n, {
  replace:i=!1,state:l=null
}
={})=>history[i?Sf:bf](l,"",n),sT=(n={})=>[iT(n),aT],my=Symbol.for("wouter_v3");
if(typeof history<"u"&&typeof window[my]>"u") {
  for(const n of[bf,Sf]) {
    const i=history[n];
    history[n]=function() {
      const l=i.apply(this,arguments),r=new Event(n);
      return r.arguments=arguments,dispatchEvent(r),l
    }
  }
  Object.defineProperty(window,my, {
    value:!0
  })
}
const lT=(n,i)=>i.toLowerCase().indexOf(n.toLowerCase())?"~"+i:i.slice(n.length)||"/",y0=(n="")=>n==="/"?"":n,rT=(n,i)=>n[0]==="~"?n.slice(1):y0(i)+n,oT=(n="",i)=>lT(py(y0(n)),py(i)),py=n=> {
  try {
    return decodeURI(n)
  } catch {
    return n
  }
},g0= {
  hook:sT,searchHook:nT,parser:Xx,base:"",ssrPath:void 0,ssrSearch:void 0,ssrContext:void 0,hrefs:n=>n,aroundNav:(n,i,l)=>n(i,l)
},v0=U.createContext(g0),wa=()=>U.useContext(v0),b0={},S0=U.createContext(b0),uT=()=>U.useContext(S0),Yr=n=> {
  const[i,l]=n.hook(n);
  return[oT(n.base,i),m0((r,u)=>n.aroundNav(l,rT(r,n.base),u))]
},cT=()=>Yr(wa()),xf=(n,i,l,r)=> {
  const {
    pattern:u,keys:f
  }
  =i instanceof RegExp? {
    keys:!1,pattern:i
  }
  :n(i||"*",r),d=u.exec(l)||[],[h,...p]=d;
  return h!==void 0?[!0,(()=> {
    const m=f!==!1?Object.fromEntries(f.map((b,S)=>[b,p[S]])):d.groups;
    let g= {
      ...p
    };
    return m&&Object.assign(g,m),g
  })(),...r?[h]:[]]:[!1,null]
},fT=n=>xf(wa().parser,n,cT()[0]),x0=( {
  children:n,...i
})=> {
  const l=wa(),r=i.hook?g0:l;
  let u=r;
  const[f,d=i.ssrSearch??""]=i.ssrPath?.split("?")??[];
  f&&(i.ssrSearch=d,i.ssrPath=f),i.hrefs=i.hrefs??i.hook?.hrefs,i.searchHook=i.searchHook??i.hook?.searchHook;
  let h=U.useRef({}),p=h.current,m=p;
  for(let g in r) {
    const b=g==="base"?r[g]+(i[g]??""):i[g]??r[g];
    p===m&&b!==m[g]&&(h.current=m= {
      ...m
    }),m[g]=b,(b!==r[g]||b!==u[g])&&(u=m)
  }
  return U.createElement(v0.Provider, {
    value:u,children:n
  })
},yy=( {
  children:n,component:i
},l)=>i?U.createElement(i, {
  params:l
}):typeof n=="function"?n(l):n,dT=n=> {
  let i=U.useRef(b0);
  const l=i.current;
  return i.current=Object.keys(n).length!==Object.keys(l).length||Object.entries(n).some(([r,u])=>u!==l[r])?n:l
},gc=( {
  path:n,nest:i,match:l,...r
})=> {
  const u=wa(),[f]=Yr(u),[d,h,p]=l??xf(u.parser,n,f,i),m=dT( {
    ...uT(),...h
  });
  if(!d)return null;
  const g=p?U.createElement(x0, {
    base:p
  },yy(r,m)):yy(r,m);
  return U.createElement(S0.Provider, {
    value:m,children:g
  })
},kc=U.forwardRef((n,i)=> {
  const l=wa(),[r,u]=Yr(l), {
    to:f="",href:d=f,onClick:h,asChild:p,children:m,className:g,replace:b,state:S,transition:T,...w
  }
  =n,M=m0(_=> {
    _.ctrlKey||_.metaKey||_.altKey||_.shiftKey||_.button!==0||(h?.(_),_.defaultPrevented||(_.preventDefault(),u(d,n)))
  }),C=l.hrefs(d[0]==="~"?d.slice(1):l.base+d,l);
  return p&&U.isValidElement(m)?U.cloneElement(m, {
    onClick:M,href:C
  }):U.createElement("a", {
    ...w,onClick:M,href:C,className:g?.call?g(r===d):g,children:m,ref:i
  })
}),T0=n=>Array.isArray(n)?n.flatMap(i=>T0(i&&i.type===U.Fragment?i.props.children:i)):[n],hT=( {
  children:n,location:i
})=> {
  const l=wa(),[r]=Yr(l);
  for(const u of T0(n)) {
    let f=0;
    if(U.isValidElement(u)&&(f=xf(l.parser,u.props.path,i||r,u.props.nest))[0])return U.cloneElement(u, {
      match:f
    })
  }
  return null
},Os= {
  v:[]
},gy=()=>Os.v.forEach(n=>n()),mT=n=>(Os.v.push(n)===1&&addEventListener("hashchange",gy),()=> {
  Os.v=Os.v.filter(i=>i!==n),Os.v.length||removeEventListener("hashchange",gy)
}),pT=()=>"/"+location.hash.replace(/^#?\/?/,""),yT=(n, {
  state:i=null,replace:l=!1
}
={})=> {
  const r=location.href,[u,f]=n.replace(/^#?\/?/,"").split("?"),d=new URL(location.href);
  d.hash=`/${u}`,f&&(d.search=f);
  const h=d.href;
  l?history.replaceState(i,"",h):history.pushState(i,"",h);
  const p=typeof HashChangeEvent<"u"?new HashChangeEvent("hashchange", {
    oldURL:r,newURL:h
  }):new Event("hashchange", {
    detail: {
      oldURL:r,newURL:h
    }
  });
  dispatchEvent(p)
},A0=( {
  ssrPath:n="/"
}
={})=>[h0.useSyncExternalStore(mT,pT,()=>n),yT];
A0.hrefs=n=>"#"+n;
function ot(n,i) {
  return Math.floor(Math.random()*(i-n))+n
}
function $r(n,i) {
  for(n=Math.abs(n),i=Math.abs(i); i!==0; )[n,i]=[i,n%i];
  return n
}
function gT(n,i) {
  return n*i/$r(n,i)
}
function vT(n,i) {
  if(i===0)return[n,i];
  const l=$r(Math.abs(n),Math.abs(i)),r=i<0?-1:1;
  return[n/l*r,Math.abs(i/l)]
}
function bT(n,i,l,r) {
  return vT(n*r+l*i,i*r)
}
function ST(n) {
  let i=1,l=n;
  for(let r=2; r*r<=l; r++)for(; l%(r*r)===0; )i*=r,l/=r*r;
  return[i,l]
}
function xT() {
  const n=ot(1,200),i=ot(1,200);
  return {
    prompt:`${n} − ${i} = ?`,answer:`${n-i}`
  }
}
function TT() {
  const n=ot(1,51),i=ot(1,51);
  return {
    prompt:`${n} − ${i} = ?`,answer:`${n-i}`
  }
}
function AT() {
  const n=ot(1,200),i=ot(1,200);
  return {
    prompt:`${n} + ${i} = ?`,answer:`${n+i}`
  }
}
function wT() {
  const n=ot(1,10),i=ot(1,10);
  return Math.random()<.5? {
    prompt:`${Math.max(n,i)} − ${Math.min(n,i)} = ?`,answer:`${Math.abs(n-i)}`
  }
  : {
    prompt:`${n} + ${i} = ?`,answer:`${n+i}`
  }
}
function ET() {
  const n=ot(1,100);
  return {
    prompt:`${n} + ? = 100`,answer:`${100-n}`
  }
}
function MT() {
  const n=ot(1,10);
  return {
    prompt:`${n} + ? = 10`,answer:`${10-n}`
  }
}
function RT() {
  const n=ot(1,100),i=ot(1,100),l=(n/i).toFixed(6).replace(/\.?0+$/,"");
  return {
    prompt:`${n} ÷ ${i} = ?`,answer:l
  }
}
function CT() {
  const n=Math.random()<.5,i=ot(0,3);
  let l=0;
  for(; l===0; )l=parseFloat((Math.random()*10).toFixed(i));
  let r=0;
  for(; r===0; )r=parseFloat((Math.random()*10).toFixed(1));
  return n? {
    prompt:`${l} × ${r} = ?`,answer:(l*r).toFixed(6).replace(/\.?0+$/,"")
  }
  : {
    prompt:`${l} ÷ ${r} = ?`,answer:(l/r).toFixed(6).replace(/\.?0+$/,"")
  }
}
function DT() {
  let n,i;
  do n=ot(2,12);
  while(n===10||n===11);
  do i=ot(2,12);
  while(i===10||i===11);
  return {
    prompt:`${n} × ${i} = ?`,answer:`${n*i}`
  }
}
function OT() {
  const n=ot(1,10),i=ot(1,10),l=ot(1,10),r=ot(1,10),[u,f]=bT(n,i,l,r);
  return {
    prompt:`${n}/${i} + ${l}/${r} = ?`,answer:f===1?`${u}`:`${u}/${f}`
  }
}
const vy=[ {
  prompt:"√(−1) = ?",answer:"i"
}, {
  prompt:"i² = ?",answer:"−1"
}, {
  prompt:"i³ = ?",answer:"−i"
}, {
  prompt:"i⁴ = ?",answer:"1"
}, {
  prompt:"Complex conjugate of (a + bi) = ?",answer:"a − bi"
}, {
  prompt:"|a + bi| = ?",answer:"√(a² + b²)"
}, {
  prompt:"(a + bi)(c + di) = ?",answer:"(ac − bd) + (ad + bc)i"
}];
let by=0;
function zT() {
  const n=vy[by%vy.length];
  return by++,n
}
function VT() {
  const n=ot(2,101),[i,l]=ST(n);
  let r;
  return i===1?r=`√${n}`:l===1?r=`${i}`:r=`${i}√${l}`, {
    prompt:`Simplify: √${n}`,answer:r
  }
}
const Sy=[ {
  prompt:"a + (b + c) = ?",answer:"(a + b) + c"
}, {
  prompt:"a + b = ?",answer:"b + a"
}, {
  prompt:"a(b · c) = ?",answer:"(a · b)c"
}, {
  prompt:"a(b + c) = ?",answer:"ab + ac"
}, {
  prompt:"a · (1/a) = ?  (a ≠ 0)",answer:"1"
}, {
  prompt:"aᵐ · aⁿ = ?",answer:"aᵐ⁺ⁿ"
}, {
  prompt:"(aᵐ)ⁿ = ?",answer:"aᵐⁿ"
}, {
  prompt:"(ab)ⁿ = ?",answer:"aⁿbⁿ"
}, {
  prompt:"(a/b)ⁿ = ?  (b ≠ 0)",answer:"aⁿ/bⁿ"
}, {
  prompt:"aᵐ/aⁿ = ?  (a ≠ 0)",answer:"aᵐ⁻ⁿ"
}, {
  prompt:"a⁻ⁿ = ?  (a ≠ 0)",answer:"1/aⁿ"
}, {
  prompt:"(a + b) + c = ?",answer:"a + (b + c)"
}, {
  prompt:"b + a = ?",answer:"a + b"
}, {
  prompt:"(a · b)c = ?",answer:"a(b · c)"
}, {
  prompt:"ab + ac = ?",answer:"a(b + c)"
}, {
  prompt:"1 = ?  (a ≠ 0)",answer:"a · (1/a)"
}, {
  prompt:"aᵐ⁺ⁿ = ?",answer:"aᵐ · aⁿ"
}, {
  prompt:"aᵐⁿ = ?",answer:"(aᵐ)ⁿ"
}, {
  prompt:"aⁿbⁿ = ?",answer:"(ab)ⁿ"
}, {
  prompt:"aⁿ/bⁿ = ?  (b ≠ 0)",answer:"(a/b)ⁿ"
}, {
  prompt:"aᵐ⁻ⁿ = ?  (a ≠ 0)",answer:"aᵐ/aⁿ"
}, {
  prompt:"1/aⁿ = ?  (a ≠ 0)",answer:"a⁻ⁿ"
}];
let xy=0;
function _T() {
  const n=Sy[xy%Sy.length];
  return xy++,n
}
const Ty=[ {
  prompt:"Product Rule: aᵐ · aⁿ = ?",answer:"aᵐ⁺ⁿ"
}, {
  prompt:"Quotient Rule: aᵐ/aⁿ = ?  (a ≠ 0)",answer:"aᵐ⁻ⁿ"
}, {
  prompt:"Power Rule: (aᵐ)ⁿ = ?",answer:"aᵐⁿ"
}, {
  prompt:"Product to Power: (ab)ⁿ = ?",answer:"aⁿbⁿ"
}, {
  prompt:"Quotient to Power: (a/b)ⁿ = ?  (b ≠ 0)",answer:"aⁿ/bⁿ"
}, {
  prompt:"Zero Exponent: a⁰ = ?  (a ≠ 0)",answer:"1"
}, {
  prompt:"Negative Exponent: a⁻ⁿ = ?  (a ≠ 0)",answer:"1/aⁿ"
}, {
  prompt:"Radical: a^(1/n) = ?",answer:"ⁿ√a"
}, {
  prompt:"Radical: a^(m/n) = ?",answer:"ⁿ√(aᵐ)"
}, {
  prompt:"√a · √b = ?",answer:"√(ab)"
}, {
  prompt:"√a / √b = ?  (b > 0)",answer:"√(a/b)"
}];
let Ay=0;
function NT() {
  const n=Ty[Ay%Ty.length];
  return Ay++,n
}
function jT() {
  const n=ot(1,13),i=ot(1,13),l=n+i,r=n*i;
  return {
    prompt:`Factor:
x² + ${l}x + ${r}`,answer:`(x + ${n})(x + ${i})`
  }
}
function UT() {
  let n=0,i=0;
  for(; n===0; )n=ot(-12,13);
  for(; i===0; )i=ot(-12,13);
  const l=n+i,r=n*i,u=l===0?"":l>0?` + ${l}x`:` − ${Math.abs(l)}x`,f=r===0?"":r>0?` + ${r}`:` − ${Math.abs(r)}`,d=n>=0?"+":"−",h=i>=0?"+":"−";
  return {
    prompt:`Factor:
x²${u}${f}`,answer:`(x ${d} ${Math.abs(n)})(x ${h} ${Math.abs(i)})`
  }
}
function LT() {
  const n=ot(2,6),i=ot(1,5),l=Math.random()<.5?1:-1,r=Math.random()<.5?1:-1,u=l*ot(1,9),f=r*ot(1,9),d=n*i,h=n*f+i*u,p=u*f,m=h===0?"":h>0?` + ${h}x`:` − ${Math.abs(h)}x`,g=p===0?"":p>0?` + ${p}`:` − ${Math.abs(p)}`,b=u>=0?"+":"−",S=f>=0?"+":"−";
  return {
    prompt:`Factor:
${d}x²${m}${g}`,answer:`(${n}x ${b} ${Math.abs(u)})(${i}x ${S} ${Math.abs(f)})`
  }
}
function BT() {
  const n=ot(1,11),i=ot(1,13);
  return {
    prompt:`Factor:
${n*n}x² − ${i*i}`,answer:`(${n}x − ${i})(${n}x + ${i})`
  }
}
function kT() {
  const n=ot(-15,16);
  let i=ot(-5,10),l=0;
  for(; l===0; )l=ot(-5,10);
  const r=i+l,u=l>=0?"+":"−",f=Math.abs(l),d=ot(0,3);
  let h=0,p="";
  if(d===0) {
    const X=ot(2,4);
    h=Math.round(Math.pow(r,X)),p=`(${i} ${u} ${f})^${X}`
  } else if(d===1) {
    const X=ot(2,6);
    h=X*r,p=`${X}(${i} ${u} ${f})`
  } else h=r,p=`(${i} ${u} ${f})`;
  const m=ot(2,7);
  let g=0;
  for(; g===0; )g=ot(-4,5);
  const b=g*m,S=ot(0,3);
  let T=0,w="";
  if(S===0) {
    const X=ot(2,4);
    T=Math.round(Math.pow(g,X)),w=`(${b} / ${m})^${X}`
  } else if(S===1) {
    const X=ot(2,6);
    T=X*g,w=`${X}(${b} / ${m})`
  } else T=g,w=`(${b} / ${m})`;
  const M=Math.random()<.5?"+":"−",C=Math.random()<.5?"+":"−",_=M==="+"?1:-1,B=C==="+"?1:-1,H=Math.random()<.5;
  let $,Y;
  return H?($=`Evaluate:
${n} ${M} ${p} ${C} ${w}`,Y=n+_*h+B*T):($=`Evaluate:
${n} ${M} ${w} ${C} ${p}`,Y=n+_*T+B*h), {
    prompt:$,answer:Y.toString()
  }
}
function HT() {
  const n=ot(2,7),i=ot(2,6),l=ot(1,10),r=ot(2,4);
  return {
    prompt:`Factor the GCF:
[${n}x · (${i}x + ${l})^${r}] − [5 · (${i}x + ${l})^${r-1}]`,answer:`(${i}x + ${l})^${r-1} · [${n*i}x² + ${n*l}x − 5]`,steps:[`Both terms share (${i}x + ${l})^${r-1} as a common factor`,`Pull it out: (${i}x + ${l})^${r-1} · [${n}x(${i}x + ${l}) − 5]`,`Distribute inside: (${i}x + ${l})^${r-1} · [${n*i}x² + ${n*l}x − 5]`]
  }
}
function qT() {
  const n=ot(2,6),i=ot(2,8),l=ot(2,5),r=ot(1,7),u=ot(2,4),f=2*n,d=f*l-n*u*l,h=f*r,p=i*u*l;
  function m(S,T) {
    return S===0?"":`${S>0?"+ ":"− "}${Math.abs(S)}${T}`
  }
  const g=[];
  d!==0&&g.push(`${d}x²`),h!==0&&g.push(m(h,"x")),g.push(m(-p,""));
  const b=g.join(" ").replace(/^\+\s*/,"");
  return {
    prompt:`Simplify the quotient rule expression:
(${l}x + ${r})^${u} · ${f}x − (${n}x² + ${i}) · ${u} · (${l}x + ${r})^${u-1} · ${l}
---
[(${l}x + ${r})^${u}]²`,answer:`(${b}) / (${l}x + ${r})^${u+1}`,steps:[`Denominator simplifies to (${l}x + ${r})^${2*u}`,`Factor (${l}x + ${r})^${u-1} from numerator`,`Cancel: denominator becomes (${l}x + ${r})^${u+1}`,`Expand numerator: ${f}c·x² + ${f}d·x − a·n·c·x² − b·n·c`,`Combine like terms to get (${b})`]
  }
}
const GT=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199],wy=new Set(GT);
function PT() {
  const n=ot(2,201);
  return {
    prompt:`Is ${n} prime or composite?`,answer:wy.has(n)?"Prime ✓":"Composite ✗",steps:wy.has(n)?[`${n} has no factors other than 1 and itself`]:[`${n} can be divided evenly by at least one number other than 1 and itself`]
  }
}
const Ey=[ {
  prompt:"sin²(θ) + cos²(θ) = ?",answer:"1"
}, {
  prompt:"tan(θ) = ?",answer:"sin(θ) / cos(θ)"
}, {
  prompt:"cot(θ) = ?",answer:"cos(θ) / sin(θ)"
}, {
  prompt:"sec(θ) = ?",answer:"1 / cos(θ)"
}, {
  prompt:"csc(θ) = ?",answer:"1 / sin(θ)"
}, {
  prompt:"sin(2θ) = ?",answer:"2 · sin(θ) · cos(θ)"
}, {
  prompt:"cos(2θ) = ?",answer:"cos²(θ) − sin²(θ)"
}, {
  prompt:"1 + tan²(θ) = ?",answer:"sec²(θ)"
}, {
  prompt:"1 + cot²(θ) = ?",answer:"csc²(θ)"
}];
let My=0;
function YT() {
  const n=Ey[My%Ey.length];
  return My++,n
}
const $T=["⁰","¹","²","³","⁴","⁵","⁶","⁷","⁸","⁹"];
function XT(n) {
  return n===2?"√":`${$T[n]}√`
}
function QT() {
  const n=[];
  function i(l,r) {
    for(let u=2; u<=6; u++)for(let f=2; f<=15; f++) {
      const d=Math.pow(f,u);
      if(d>l)continue;
      const h=Array.from( {
        length:u-1
      },(p,m)=>m+1).filter(p=>$r(p,u)===1);
      for(const p of h) {
        const m=XT(u),g=Math.pow(f,p),b=`1/${g}`;
        r===1?n.push( {
          prompt:`Simplify:
(1/${d})^(${p}/${u})`,answer:b,steps:[`Apply the rule: x^(m/n) = (${m}x)^m`,`= (${m}(1/${d}))^${p}`,`Find the root: ${m}(1/${d}) = 1/${f}   [since ${f}^${u} = ${d}]`,`= (1/${f})^${p}`,`= 1/${g}`]
        }):n.push( {
          prompt:`Simplify:
${d}^(-${p}/${u})`,answer:b,steps:["Negative exponent flips to denominator: x^(-m/n) = 1 / x^(m/n)",`= 1 / ${d}^(${p}/${u})`,`Apply the rule: x^(m/n) = (${m}x)^m`,`= 1 / (${m}${d})^${p}`,`Find the root: ${m}${d} = ${f}   [since ${f}^${u} = ${d}]`,`= 1 / ${f}^${p}`,`= 1/${g}`]
        })
      }
    }
  }
  return i(150,1),i(150,2),n
}
const Bs=QT(),w0="fractExp_order",E0="fractExp_idx",M0="fractExp_deckSize";
function R0(n,i) {
  try {
    localStorage.setItem(w0,JSON.stringify(n)),localStorage.setItem(E0,String(i)),localStorage.setItem(M0,String(Bs.length))
  } catch{}
}
function KT(n) {
  for(let i=n.length-1; i>0; i--) {
    const l=Math.floor(Math.random()*(i+1));
    [n[i],n[l]]=[n[l],n[i]]
  }
}
function C0() {
  const n=Bs.map((i,l)=>l);
  return KT(n),R0(n,0), {
    order:n,idx:0
  }
}
function ZT() {
  try {
    const n=Number(localStorage.getItem(M0)),i=localStorage.getItem(w0),l=Number(localStorage.getItem(E0));
    if(n===Bs.length&&i&&!isNaN(l)&&l>=0) {
      const r=JSON.parse(i);
      if(r.length===Bs.length)return {
        order:r,idx:l
      }
    }
  } catch{}return C0()
}
let {
  order:ur,idx:Rs
}
=ZT();
function FT() {
  Rs>=ur.length&&( {
    order:ur,idx:Rs
  }
  =C0());
  const n=Bs[ur[Rs]];
  return Rs+=1,R0(ur,Rs),n
}
function D0() {
  const n=["v","x","n","k"],i=n[Math.floor(Math.random()*n.length)],l=[2,3,4,5,6],r=l[Math.floor(Math.random()*l.length)];
  let u;
  do u=l[Math.floor(Math.random()*l.length)];
  while(u===r);
  const f=ot(1,4),d=(Math.random()<.5?1:-1)*ot(1,10),h=ot(1,11),p=gT(r,u),m=p/r,g=p/u,b=Math.random()<.5?0:1,S=b===0?h*g-d*m:h*m-d*g,T=b===0?f*m:f*g;
  if(S===0)return D0();
  const w=$r(Math.abs(S),T),M=S/w,C=T/w,_=f===1?"":String(f),B=d>0?`${_}${i}+${d}`:`${_}${i}-${Math.abs(d)}`,H=C===1?String(M):`${M}/${C}`,$=b===0?`EQ:${B}|${r}|${h}|${u}`:`EQ:${h}|${r}|${B}|${u}`;
  let Y;
  if(b===0) {
    const X=h*g,I=f*m,z=d*m,K=z>0?"+":"-";
    Y=[`LCM(${r}, ${u}) = ${p} — multiply both sides by ${p}`,m===1?`(${B}) = ${X}`:`${m}(${B}) = ${X}`,`${I}${i} ${K} ${Math.abs(z)} = ${X}`,`${I}${i} = ${X-z}`,`${i} = ${H}`]
  } else {
    const X=h*m,I=f*g,z=d*g,K=z>0?"+":"-";
    Y=[`LCM(${r}, ${u}) = ${p} — multiply both sides by ${p}`,g===1?`${X} = (${B})`:`${X} = ${g}(${B})`,`${X} = ${I}${i} ${K} ${Math.abs(z)}`,`${I}${i} = ${X-z}`,`${i} = ${H}`]
  }
  return {
    prompt:$,answer:`${i} = ${H}`,steps:Y
  }
}
const Hc=[ {
  id:"subtraction",label:"Subtraction",category:"beginner",generate:xT
}, {
  id:"make100",label:"Make 100",category:"beginner",generate:ET
}, {
  id:"division",label:"Division",category:"beginner",generate:RT
}, {
  id:"fractions",label:"Adding Fractions",category:"beginner",generate:OT
}, {
  id:"make10",label:"Make 10",category:"beginner",generate:MT
}, {
  id:"multiplication",label:"Multiplication",category:"beginner",generate:DT
}, {
  id:"imaginaryNumbers",label:"Imaginary Numbers",category:"beginner",generate:zT
}, {
  id:"addition",label:"Addition",category:"beginner",generate:AT
}, {
  id:"decimalDivision",label:"Decimal Division",category:"beginner",generate:CT
}, {
  id:"singleDigAddSub",label:"Single-Digit Add/Sub",category:"beginner",generate:wT
}, {
  id:"subtraction50",label:"Subtraction (to 50)",category:"beginner",generate:TT
}, {
  id:"eliminatingDenominators",label:"Eliminating Denominators",category:"beginner",generate:D0
}, {
  id:"squareRoots",label:"Square Roots",category:"advanced",generate:VT
}, {
  id:"algebraicAxioms",label:"Algebraic Axioms + Exponent Rules",category:"advanced",generate:_T
}, {
  id:"exponents",label:"Exponents + Radicals",category:"advanced",generate:NT
}, {
  id:"easyPolynomial",label:"Polynomials Lvl 1",category:"advanced",generate:jT
}, {
  id:"mediumPolynomial",label:"Polynomials Lvl 2",category:"advanced",generate:UT
}, {
  id:"hardPolynomial",label:"Polynomials Lvl 3",category:"advanced",generate:LT
}, {
  id:"differenceOfSquares",label:"Difference of Squares",category:"advanced",generate:BT
}, {
  id:"pemdas",label:"PEMDAS",category:"advanced",generate:kT
}, {
  id:"algebraDrills",label:"Algebra Drills",category:"advanced",generate:HT
}, {
  id:"quotientSimplification",label:"Pre-Calculus Drills",category:"advanced",generate:qT
}, {
  id:"fractionalExponents",label:"Fractional Exponents",category:"advanced",generate:FT
}, {
  id:"primeNumbers",label:"Prime Numbers",category:"advanced",generate:PT
}, {
  id:"trigIdentities",label:"Trig Identities",category:"advanced",generate:YT
}];
const JT=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),WT=n=>n.replace(/^([A-Z])|[\s-_]+(\w)/g,(i,l,r)=>r?r.toUpperCase():l.toLowerCase()),Ry=n=> {
  const i=WT(n);
  return i.charAt(0).toUpperCase()+i.slice(1)
},O0=(...n)=>n.filter((i,l,r)=>!!i&&i.trim()!==""&&r.indexOf(i)===l).join(" ").trim(),IT=n=> {
  for(const i in n)if(i.startsWith("aria-")||i==="role"||i==="title")return!0
};
var tA= {
  xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"
};
const eA=U.forwardRef(( {
  color:n="currentColor",size:i=24,strokeWidth:l=2,absoluteStrokeWidth:r,className:u="",children:f,iconNode:d,...h
},p)=>U.createElement("svg", {
  ref:p,...tA,width:i,height:i,stroke:n,strokeWidth:r?Number(l)*24/Number(i):l,className:O0("lucide",u),...!f&&!IT(h)&& {
    "aria-hidden":"true"
  },...h
},[...d.map(([m,g])=>U.createElement(m,g)),...Array.isArray(f)?f:[f]]));
const wn=(n,i)=> {
  const l=U.forwardRef(( {
    className:r,...u
  },f)=>U.createElement(eA, {
    ref:f,iconNode:i,className:O0(`lucide-${JT(Ry(n))}`,`lucide-${n}`,r),...u
  }));
  return l.displayName=Ry(n),l
};
const nA=[["path", {
  d:"m12 19-7-7 7-7",key:"1l729n"
}],["path", {
  d:"M19 12H5",key:"x3x0zl"
}]],iA=wn("arrow-left",nA);
const aA=[["rect", {
  x:"14",y:"14",width:"4",height:"6",rx:"2",key:"p02svl"
}],["rect", {
  x:"6",y:"4",width:"4",height:"6",rx:"2",key:"xm4xkj"
}],["path", {
  d:"M6 20h4",key:"1i6q5t"
}],["path", {
  d:"M14 10h4",key:"ru81e7"
}],["path", {
  d:"M6 14h2v6",key:"16z9wg"
}],["path", {
  d:"M14 4h2v6",key:"1idq9u"
}]],sA=wn("binary",aA);
const lA=[["path", {
  d:"M20 6 9 17l-5-5",key:"1gmf2c"
}]],rA=wn("check",lA);
const oA=[["circle", {
  cx:"12",cy:"12",r:"10",key:"1mglay"
}],["line", {
  x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"
}],["line", {
  x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"
}]],uA=wn("circle-alert",oA);
const cA=[["path", {
  d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"
}],["circle", {
  cx:"12",cy:"12",r:"3",key:"1v7zrd"
}]],fA=wn("eye",cA);
const dA=[["path", {
  d:"M18 8L22 12L18 16",key:"1r0oui"
}],["path", {
  d:"M2 12H22",key:"1m8cig"
}]],hA=wn("move-right",dA);
const mA=[["path", {
  d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"
}],["path", {
  d:"M3 3v5h5",key:"1xhq8a"
}]],pA=wn("rotate-ccw",mA);
const yA=[["path", {
  d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"
}],["path", {
  d:"M20 2v4",key:"1rf3ol"
}],["path", {
  d:"M22 4h-4",key:"gwowj6"
}],["circle", {
  cx:"4",cy:"20",r:"2",key:"6kqj1y"
}]],gA=wn("sparkles",yA);
const vA=[["path", {
  d:"M18 6 6 18",key:"1bl5f8"
}],["path", {
  d:"m6 6 12 12",key:"d8bk6v"
}]],bA=wn("x",vA),Tf=U.createContext({});
function Af(n) {
  const i=U.useRef(null);
  return i.current===null&&(i.current=n()),i.current
}
const SA=typeof window<"u",wf=SA?U.useLayoutEffect:U.useEffect,Xr=U.createContext(null);
function Ef(n,i) {
  n.indexOf(i)===-1&&n.push(i)
}
function zr(n,i) {
  const l=n.indexOf(i);
  l>-1&&n.splice(l,1)
}
const sn=(n,i,l)=>l>i?i:l<n?n:l;
let Mf=()=>{};
const In={},z0=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n),V0=n=>typeof n=="object"&&n!==null,_0=n=>/^0[^.\s]+$/u.test(n);
function N0(n) {
  let i;
  return()=>(i===void 0&&(i=n()),i)
}
const He=n=>n,Ys=(...n)=>n.reduce((i,l)=>r=>l(i(r))),ks=(n,i,l)=> {
  const r=i-n;
  return r?(l-n)/r:1
};
class Rf {
  constructor() {
    this.subscriptions=[]
  }
  add(i) {
    return Ef(this.subscriptions,i),()=>zr(this.subscriptions,i)
  }
  notify(i,l,r) {
    const u=this.subscriptions.length;
    if(u)if(u===1)this.subscriptions[0](i,l,r);
    else for(let f=0; f<u; f++) {
      const d=this.subscriptions[f];
      d&&d(i,l,r)
    }
  }
  getSize() {
    return this.subscriptions.length
  }
  clear() {
    this.subscriptions.length=0
  }
}
const De=n=>n*1e3,ke=n=>n/1e3,j0=(n,i)=>i?n*(1e3/i):0,U0=(n,i,l)=>(((1-3*l+3*i)*n+(3*l-6*i))*n+3*i)*n,xA=1e-7,TA=12;
function AA(n,i,l,r,u) {
  let f,d,h=0;
  do d=i+(l-i)/2,f=U0(d,r,u)-n,f>0?l=d:i=d;
  while(Math.abs(f)>xA&&++h<TA);
  return d
}
function $s(n,i,l,r) {
  if(n===i&&l===r)return He;
  const u=f=>AA(f,0,1,n,l);
  return f=>f===0||f===1?f:U0(u(f),i,r)
}
const L0=n=>i=>i<=.5?n(2*i)/2:(2-n(2*(1-i)))/2,B0=n=>i=>1-n(1-i),k0=$s(.33,1.53,.69,.99),Cf=B0(k0),H0=L0(Cf),q0=n=>n>=1?1:(n*=2)<1?.5*Cf(n):.5*(2-Math.pow(2,-10*(n-1))),Df=n=>1-Math.sin(Math.acos(n)),G0=B0(Df),P0=L0(Df),wA=$s(.42,0,1,1),EA=$s(0,0,.58,1),Y0=$s(.42,0,.58,1),MA=n=>Array.isArray(n)&&typeof n[0]!="number",$0=n=>Array.isArray(n)&&typeof n[0]=="number",RA= {
  linear:He,easeIn:wA,easeInOut:Y0,easeOut:EA,circIn:Df,circInOut:P0,circOut:G0,backIn:Cf,backInOut:H0,backOut:k0,anticipate:q0
},CA=n=>typeof n=="string",Cy=n=> {
  if($0(n)) {
    Mf(n.length===4);
    const[i,l,r,u]=n;
    return $s(i,l,r,u)
  } else if(CA(n))return RA[n];
  return n
},cr=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];
function DA(n) {
  let i=new Set,l=new Set,r=!1,u=!1;
  const f=new WeakSet;
  let d= {
    delta:0,timestamp:0,isProcessing:!1
  };
  function h(m) {
    f.has(m)&&(p.schedule(m),n()),m(d)
  }
  const p= {
    schedule:(m,g=!1,b=!1)=> {
      const T=b&&r?i:l;
      return g&&f.add(m),T.add(m),m
    },cancel:m=> {
      l.delete(m),f.delete(m)
    },process:m=> {
      if(d=m,r) {
        u=!0;
        return
      }
      r=!0;
      const g=i;
      i=l,l=g,i.forEach(h),i.clear(),r=!1,u&&(u=!1,p.process(m))
    }
  };
  return p
}
const OA=40;
function X0(n,i) {
  let l=!1,r=!0;
  const u= {
    delta:0,timestamp:0,isProcessing:!1
  },f=()=>l=!0,d=cr.reduce((H,$)=>(H[$]=DA(f),H),{}), {
    setup:h,read:p,resolveKeyframes:m,preUpdate:g,update:b,preRender:S,render:T,postRender:w
  }
  =d,M=()=> {
    const H=In.useManualTiming,$=H?u.timestamp:performance.now();
    l=!1,H||(u.delta=r?1e3/60:Math.max(Math.min($-u.timestamp,OA),1)),u.timestamp=$,u.isProcessing=!0,h.process(u),p.process(u),m.process(u),g.process(u),b.process(u),S.process(u),T.process(u),w.process(u),u.isProcessing=!1,l&&i&&(r=!1,n(M))
  },C=()=> {
    l=!0,r=!0,u.isProcessing||n(M)
  };
  return {
    schedule:cr.reduce((H,$)=> {
      const Y=d[$];
      return H[$]=(X,I=!1,z=!1)=>(l||C(),Y.schedule(X,I,z)),H
    },{}),cancel:H=> {
      for(let $=0; $<cr.length; $++)d[cr[$]].cancel(H)
    },state:u,steps:d
  }
}
const {
  schedule:Nt,cancel:ti,state:le,steps:vc
}
=X0(typeof requestAnimationFrame<"u"?requestAnimationFrame:He,!0);
let br;
function zA() {
  br=void 0
}
const he= {
  now:()=>(br===void 0&&he.set(le.isProcessing||In.useManualTiming?le.timestamp:performance.now()),br),set:n=> {
    br=n,queueMicrotask(zA)
  }
},Q0=n=>i=>typeof i=="string"&&i.startsWith(n),K0=Q0("--"),VA=Q0("var(--"),Of=n=>VA(n)?_A.test(n.split("/*")[0].trim()):!1,_A=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Dy(n) {
  return typeof n!="string"?!1:n.split("/*")[0].includes("var(--")
}
const Ea= {
  test:n=>typeof n=="number",parse:parseFloat,transform:n=>n
},Hs= {
  ...Ea,transform:n=>sn(0,1,n)
},fr= {
  ...Ea,default:1
},Vs=n=>Math.round(n*1e5)/1e5,zf=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function NA(n) {
  return n==null
}
const jA=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Vf=(n,i)=>l=>!!(typeof l=="string"&&jA.test(l)&&l.startsWith(n)||i&&!NA(l)&&Object.prototype.hasOwnProperty.call(l,i)),Z0=(n,i,l)=>r=> {
  if(typeof r!="string")return r;
  const[u,f,d,h]=r.match(zf);
  return {
    [n]:parseFloat(u),[i]:parseFloat(f),[l]:parseFloat(d),alpha:h!==void 0?parseFloat(h):1
  }
},UA=n=>sn(0,255,n),bc= {
  ...Ea,transform:n=>Math.round(UA(n))
},Ei= {
  test:Vf("rgb","red"),parse:Z0("red","green","blue"),transform:( {
    red:n,green:i,blue:l,alpha:r=1
  })=>"rgba("+bc.transform(n)+", "+bc.transform(i)+", "+bc.transform(l)+", "+Vs(Hs.transform(r))+")"
};
function LA(n) {
  let i="",l="",r="",u="";
  return n.length>5?(i=n.substring(1,3),l=n.substring(3,5),r=n.substring(5,7),u=n.substring(7,9)):(i=n.substring(1,2),l=n.substring(2,3),r=n.substring(3,4),u=n.substring(4,5),i+=i,l+=l,r+=r,u+=u), {
    red:parseInt(i,16),green:parseInt(l,16),blue:parseInt(r,16),alpha:u?parseInt(u,16)/255:1
  }
}
const qc= {
  test:Vf("#"),parse:LA,transform:Ei.transform
},Xs=n=>( {
  test:i=>typeof i=="string"&&i.endsWith(n)&&i.split(" ").length===1,parse:parseFloat,transform:i=>`${i}${n}`
}),An=Xs("deg"),an=Xs("%"),it=Xs("px"),BA=Xs("vh"),kA=Xs("vw"),Oy= {
  ...an,parse:n=>an.parse(n)/100,transform:n=>an.transform(n*100)
},ba= {
  test:Vf("hsl","hue"),parse:Z0("hue","saturation","lightness"),transform:( {
    hue:n,saturation:i,lightness:l,alpha:r=1
  })=>"hsla("+Math.round(n)+", "+an.transform(Vs(i))+", "+an.transform(Vs(l))+", "+Vs(Hs.transform(r))+")"
},Qt= {
  test:n=>Ei.test(n)||qc.test(n)||ba.test(n),parse:n=>Ei.test(n)?Ei.parse(n):ba.test(n)?ba.parse(n):qc.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?Ei.transform(n):ba.transform(n),getAnimatableNone:n=> {
    const i=Qt.parse(n);
    return i.alpha=0,Qt.transform(i)
  }
},HA=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function qA(n) {
  return isNaN(n)&&typeof n=="string"&&(n.match(zf)?.length||0)+(n.match(HA)?.length||0)>0
}
const F0="number",J0="color",GA="var",PA="var(",zy="${}",YA=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Ta(n) {
  const i=n.toString(),l=[],r= {
    color:[],number:[],var:[]
  },u=[];
  let f=0;
  const h=i.replace(YA,p=>(Qt.test(p)?(r.color.push(f),u.push(J0),l.push(Qt.parse(p))):p.startsWith(PA)?(r.var.push(f),u.push(GA),l.push(p)):(r.number.push(f),u.push(F0),l.push(parseFloat(p))),++f,zy)).split(zy);
  return {
    values:l,split:h,indexes:r,types:u
  }
}
function $A(n) {
  return Ta(n).values
}
function W0( {
  split:n,types:i
}) {
  const l=n.length;
  return r=> {
    let u="";
    for(let f=0; f<l; f++)if(u+=n[f],r[f]!==void 0) {
      const d=i[f];
      d===F0?u+=Vs(r[f]):d===J0?u+=Qt.transform(r[f]):u+=r[f]
    }
    return u
  }
}
function XA(n) {
  return W0(Ta(n))
}
const QA=n=>typeof n=="number"?0:Qt.test(n)?Qt.getAnimatableNone(n):n,KA=(n,i)=>typeof n=="number"?i?.trim().endsWith("/")?n:0:QA(n);
function ZA(n) {
  const i=Ta(n);
  return W0(i)(i.values.map((r,u)=>KA(r,i.split[u])))
}
const Qe= {
  test:qA,parse:$A,createTransformer:XA,getAnimatableNone:ZA
};
function Sc(n,i,l) {
  return l<0&&(l+=1),l>1&&(l-=1),l<1/6?n+(i-n)*6*l:l<1/2?i:l<2/3?n+(i-n)*(2/3-l)*6:n
}
function FA( {
  hue:n,saturation:i,lightness:l,alpha:r
}) {
  n/=360,i/=100,l/=100;
  let u=0,f=0,d=0;
  if(!i)u=f=d=l;
  else {
    const h=l<.5?l*(1+i):l+i-l*i,p=2*l-h;
    u=Sc(p,h,n+1/3),f=Sc(p,h,n),d=Sc(p,h,n-1/3)
  }
  return {
    red:Math.round(u*255),green:Math.round(f*255),blue:Math.round(d*255),alpha:r
  }
}
function Vr(n,i) {
  return l=>l>0?i:n
}
const _t=(n,i,l)=>n+(i-n)*l,xc=(n,i,l)=> {
  const r=n*n,u=l*(i*i-r)+r;
  return u<0?0:Math.sqrt(u)
},JA=[qc,Ei,ba],WA=n=>JA.find(i=>i.test(n));
function Vy(n) {
  const i=WA(n);
  if(!i)return!1;
  let l=i.parse(n);
  return i===ba&&(l=FA(l)),l
}
const _y=(n,i)=> {
  const l=Vy(n),r=Vy(i);
  if(!l||!r)return Vr(n,i);
  const u= {
    ...l
  };
  return f=>(u.red=xc(l.red,r.red,f),u.green=xc(l.green,r.green,f),u.blue=xc(l.blue,r.blue,f),u.alpha=_t(l.alpha,r.alpha,f),Ei.transform(u))
},Gc=new Set(["none","hidden"]);
function IA(n,i) {
  return Gc.has(n)?l=>l<=0?n:i:l=>l>=1?i:n
}
function tw(n,i) {
  return l=>_t(n,i,l)
}
function _f(n) {
  return typeof n=="number"?tw:typeof n=="string"?Of(n)?Vr:Qt.test(n)?_y:iw:Array.isArray(n)?I0:typeof n=="object"?Qt.test(n)?_y:ew:Vr
}
function I0(n,i) {
  const l=[...n],r=l.length,u=n.map((f,d)=>_f(f)(f,i[d]));
  return f=> {
    for(let d=0; d<r; d++)l[d]=u[d](f);
    return l
  }
}
function ew(n,i) {
  const l= {
    ...n,...i
  },r={};
  for(const u in l)n[u]!==void 0&&i[u]!==void 0&&(r[u]=_f(n[u])(n[u],i[u]));
  return u=> {
    for(const f in r)l[f]=r[f](u);
    return l
  }
}
function nw(n,i) {
  const l=[],r= {
    color:0,var:0,number:0
  };
  for(let u=0; u<i.values.length; u++) {
    const f=i.types[u],d=n.indexes[f][r[f]],h=n.values[d]??0;
    l[u]=h,r[f]++
  }
  return l
}
const iw=(n,i)=> {
  const l=Qe.createTransformer(i),r=Ta(n),u=Ta(i);
  return r.indexes.var.length===u.indexes.var.length&&r.indexes.color.length===u.indexes.color.length&&r.indexes.number.length>=u.indexes.number.length?Gc.has(n)&&!u.values.length||Gc.has(i)&&!r.values.length?IA(n,i):Ys(I0(nw(r,u),u.values),l):Vr(n,i)
};
function tv(n,i,l) {
  return typeof n=="number"&&typeof i=="number"&&typeof l=="number"?_t(n,i,l):_f(n)(n,i)
}
const aw=n=> {
  const i=( {
    timestamp:l
  })=>n(l);
  return {
    start:(l=!0)=>Nt.update(i,l),stop:()=>ti(i),now:()=>le.isProcessing?le.timestamp:he.now()
  }
},ev=(n,i,l=10)=> {
  let r="";
  const u=Math.max(Math.round(i/l),2);
  for(let f=0; f<u; f++)r+=Math.round(n(f/(u-1))*1e4)/1e4+", ";
  return`linear(${r.substring(0,r.length-2)})`
},_r=2e4;
function Nf(n) {
  let i=0;
  const l=50;
  let r=n.next(i);
  for(; !r.done&&i<_r; )i+=l,r=n.next(i);
  return i>=_r?1/0:i
}
function sw(n,i=100,l) {
  const r=l( {
    ...n,keyframes:[0,i]
  }),u=Math.min(Nf(r),_r);
  return {
    type:"keyframes",ease:f=>r.next(u*f).value/i,duration:ke(u)
  }
}
const Gt= {
  stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed: {
    granular:.01,default:2
  },restDelta: {
    granular:.005,default:.5
  },minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1
};
function Pc(n,i) {
  return n*Math.sqrt(1-i*i)
}
const lw=12;
function rw(n,i,l) {
  let r=l;
  for(let u=1; u<lw; u++)r=r-n(r)/i(r);
  return r
}
const Tc=.001;
function ow( {
  duration:n=Gt.duration,bounce:i=Gt.bounce,velocity:l=Gt.velocity,mass:r=Gt.mass
}) {
  let u,f,d=1-i;
  d=sn(Gt.minDamping,Gt.maxDamping,d),n=sn(Gt.minDuration,Gt.maxDuration,ke(n)),d<1?(u=m=> {
    const g=m*d,b=g*n,S=g-l,T=Pc(m,d),w=Math.exp(-b);
    return Tc-S/T*w
  },f=m=> {
    const b=m*d*n,S=b*l+l,T=Math.pow(d,2)*Math.pow(m,2)*n,w=Math.exp(-b),M=Pc(Math.pow(m,2),d);
    return(-u(m)+Tc>0?-1:1)*((S-T)*w)/M
  }):(u=m=> {
    const g=Math.exp(-m*n),b=(m-l)*n+1;
    return-Tc+g*b
  },f=m=> {
    const g=Math.exp(-m*n),b=(l-m)*(n*n);
    return g*b
  });
  const h=5/n,p=rw(u,f,h);
  if(n=De(n),isNaN(p))return {
    stiffness:Gt.stiffness,damping:Gt.damping,duration:n
  };
 {
    const m=Math.pow(p,2)*r;
    return {
      stiffness:m,damping:d*2*Math.sqrt(r*m),duration:n
    }
  }
}
const uw=["duration","bounce"],cw=["stiffness","damping","mass"];
function Ny(n,i) {
  return i.some(l=>n[l]!==void 0)
}
function fw(n) {
  let i= {
    velocity:Gt.velocity,stiffness:Gt.stiffness,damping:Gt.damping,mass:Gt.mass,isResolvedFromDuration:!1,...n
  };
  if(!Ny(n,cw)&&Ny(n,uw))if(i.velocity=0,n.visualDuration) {
    const l=n.visualDuration,r=2*Math.PI/(l*1.2),u=r*r,f=2*sn(.05,1,1-(n.bounce||0))*Math.sqrt(u);
    i= {
      ...i,mass:Gt.mass,stiffness:u,damping:f
    }
  } else {
    const l=ow( {
      ...n,velocity:0
    });
    i= {
      ...i,...l,mass:Gt.mass
    },i.isResolvedFromDuration=!0
  }
  return i
}
function Nr(n=Gt.visualDuration,i=Gt.bounce) {
  const l=typeof n!="object"? {
    visualDuration:n,keyframes:[0,1],bounce:i
  }
  :n;
  let {
    restSpeed:r,restDelta:u
  }
  =l;
  const f=l.keyframes[0],d=l.keyframes[l.keyframes.length-1],h= {
    done:!1,value:f
  }, {
    stiffness:p,damping:m,mass:g,duration:b,velocity:S,isResolvedFromDuration:T
  }
  =fw( {
    ...l,velocity:-ke(l.velocity||0)
  }),w=S||0,M=m/(2*Math.sqrt(p*g)),C=d-f,_=ke(Math.sqrt(p/g)),B=Math.abs(C)<5;
  r||(r=B?Gt.restSpeed.granular:Gt.restSpeed.default),u||(u=B?Gt.restDelta.granular:Gt.restDelta.default);
  let H,$,Y,X,I,z;
  if(M<1)Y=Pc(_,M),X=(w+M*_*C)/Y,H=W=> {
    const mt=Math.exp(-M*_*W);
    return d-mt*(X*Math.sin(Y*W)+C*Math.cos(Y*W))
  },I=M*_*X+C*Y,z=M*_*C-X*Y,$=W=>Math.exp(-M*_*W)*(I*Math.sin(Y*W)+z*Math.cos(Y*W));
  else if(M===1) {
    H=mt=>d-Math.exp(-_*mt)*(C+(w+_*C)*mt);
    const W=w+_*C;
    $=mt=>Math.exp(-_*mt)*(_*W*mt-w)
  } else {
    const W=_*Math.sqrt(M*M-1);
    H=jt=> {
      const xt=Math.exp(-M*_*jt),N=Math.min(W*jt,300);
      return d-xt*((w+M*_*C)*Math.sinh(N)+W*C*Math.cosh(N))/W
    };
    const mt=(w+M*_*C)/W,ht=M*_*mt-C*W,Lt=M*_*C-mt*W;
    $=jt=> {
      const xt=Math.exp(-M*_*jt),N=Math.min(W*jt,300);
      return xt*(ht*Math.sinh(N)+Lt*Math.cosh(N))
    }
  }
  const K= {
    calculatedDuration:T&&b||null,velocity:W=>De($(W)),next:W=> {
      if(!T&&M<1) {
        const ht=Math.exp(-M*_*W),Lt=Math.sin(Y*W),jt=Math.cos(Y*W),xt=d-ht*(X*Lt+C*jt),N=De(ht*(I*Lt+z*jt));
        return h.done=Math.abs(N)<=r&&Math.abs(d-xt)<=u,h.value=h.done?d:xt,h
      }
      const mt=H(W);
      if(T)h.done=W>=b;
      else {
        const ht=De($(W));
        h.done=Math.abs(ht)<=r&&Math.abs(d-mt)<=u
      }
      return h.value=h.done?d:mt,h
    },toString:()=> {
      const W=Math.min(Nf(K),_r),mt=ev(ht=>K.next(W*ht).value,W,30);
      return W+"ms "+mt
    },toTransition:()=>{}
  };
  return K
}
Nr.applyToOptions=n=> {
  const i=sw(n,100,Nr);
  return n.ease=i.ease,n.duration=De(i.duration),n.type="keyframes",n
};
const dw=5;
function nv(n,i,l) {
  const r=Math.max(i-dw,0);
  return j0(l-n(r),i-r)
}
function Yc( {
  keyframes:n,velocity:i=0,power:l=.8,timeConstant:r=325,bounceDamping:u=10,bounceStiffness:f=500,modifyTarget:d,min:h,max:p,restDelta:m=.5,restSpeed:g
}) {
  const b=n[0],S= {
    done:!1,value:b
  },T=z=>h!==void 0&&z<h||p!==void 0&&z>p,w=z=>h===void 0?p:p===void 0||Math.abs(h-z)<Math.abs(p-z)?h:p;
  let M=l*i;
  const C=b+M,_=d===void 0?C:d(C);
  _!==C&&(M=_-b);
  const B=z=>-M*Math.exp(-z/r),H=z=>_+B(z),$=z=> {
    const K=B(z),W=H(z);
    S.done=Math.abs(K)<=m,S.value=S.done?_:W
  };
  let Y,X;
  const I=z=> {
    T(S.value)&&(Y=z,X=Nr( {
      keyframes:[S.value,w(S.value)],velocity:nv(H,z,S.value),damping:u,stiffness:f,restDelta:m,restSpeed:g
    }))
  };
  return I(0), {
    calculatedDuration:null,next:z=> {
      let K=!1;
      return!X&&Y===void 0&&(K=!0,$(z),I(z)),Y!==void 0&&z>=Y?X.next(z-Y):(!K&&$(z),S)
    }
  }
}
function hw(n,i,l) {
  const r=[],u=l||In.mix||tv,f=n.length-1;
  for(let d=0; d<f; d++) {
    let h=u(n[d],n[d+1]);
    if(i) {
      const p=Array.isArray(i)?i[d]||He:i;
      h=Ys(p,h)
    }
    r.push(h)
  }
  return r
}
function mw(n,i, {
  clamp:l=!0,ease:r,mixer:u
}
={}) {
  const f=n.length;
  if(Mf(f===i.length),f===1)return()=>i[0];
  if(f===2&&i[0]===i[1])return()=>i[1];
  const d=n[0]===n[1];
  n[0]>n[f-1]&&(n=[...n].reverse(),i=[...i].reverse());
  const h=hw(i,r,u),p=h.length,m=g=> {
    if(d&&g<n[0])return i[0];
    let b=0;
    if(p>1)for(; b<n.length-2&&!(g<n[b+1]); b++);
    const S=ks(n[b],n[b+1],g);
    return h[b](S)
  };
  return l?g=>m(sn(n[0],n[f-1],g)):m
}
function pw(n,i) {
  const l=n[n.length-1];
  for(let r=1; r<=i; r++) {
    const u=ks(0,i,r);
    n.push(_t(l,1,u))
  }
}
function yw(n) {
  const i=[0];
  return pw(i,n.length-1),i
}
function gw(n,i) {
  return n.map(l=>l*i)
}
function vw(n,i) {
  return n.map(()=>i||Y0).splice(0,n.length-1)
}
function _s( {
  duration:n=300,keyframes:i,times:l,ease:r="easeInOut"
}) {
  const u=MA(r)?r.map(Cy):Cy(r),f= {
    done:!1,value:i[0]
  },d=gw(l&&l.length===i.length?l:yw(i),n),h=mw(d,i, {
    ease:Array.isArray(u)?u:vw(i,u)
  });
  return {
    calculatedDuration:n,next:p=>(f.value=h(p),f.done=p>=n,f)
  }
}
const bw=n=>n!==null;
function Qr(n, {
  repeat:i,repeatType:l="loop"
},r,u=1) {
  const f=n.filter(bw),h=u<0||i&&l!=="loop"&&i%2===1?0:f.length-1;
  return!h||r===void 0?f[h]:r
}
const Sw= {
  decay:Yc,inertia:Yc,tween:_s,keyframes:_s,spring:Nr
};
function iv(n) {
  typeof n.type=="string"&&(n.type=Sw[n.type])
}
class jf {
  constructor() {
    this.updateFinished()
  }
  get finished() {
    return this._finished
  }
  updateFinished() {
    this._finished=new Promise(i=> {
      this.resolve=i
    })
  }
  notifyFinished() {
    this.resolve()
  }
  then(i,l) {
    return this.finished.then(i,l)
  }
}
const xw=n=>n/100;
class jr extends jf {
  constructor(i) {
    super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState= {
      done:!1,value:void 0
    },this.stop=()=> {
      const {
        motionValue:l
      }
      =this.options;
      l&&l.updatedAt!==he.now()&&this.tick(he.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),this.options.onStop?.())
    },this.options=i,this.initAnimation(),this.play(),i.autoplay===!1&&this.pause()
  }
  initAnimation() {
    const {
      options:i
    }
    =this;
    iv(i);
    const {
      type:l=_s,repeat:r=0,repeatDelay:u=0,repeatType:f,velocity:d=0
    }
    =i;
    let {
      keyframes:h
    }
    =i;
    const p=l||_s;
    p!==_s&&typeof h[0]!="number"&&(this.mixKeyframes=Ys(xw,tv(h[0],h[1])),h=[0,100]);
    const m=p( {
      ...i,keyframes:h
    });
    f==="mirror"&&(this.mirroredGenerator=p( {
      ...i,keyframes:[...h].reverse(),velocity:-d
    })),m.calculatedDuration===null&&(m.calculatedDuration=Nf(m));
    const {
      calculatedDuration:g
    }
    =m;
    this.calculatedDuration=g,this.resolvedDuration=g+u,this.totalDuration=this.resolvedDuration*(r+1)-u,this.generator=m
  }
  updateTime(i) {
    const l=Math.round(i-this.startTime)*this.playbackSpeed;
    this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=l
  }
  tick(i,l=!1) {
    const {
      generator:r,totalDuration:u,mixKeyframes:f,mirroredGenerator:d,resolvedDuration:h,calculatedDuration:p
    }
    =this;
    if(this.startTime===null)return r.next(0);
    const {
      delay:m=0,keyframes:g,repeat:b,repeatType:S,repeatDelay:T,type:w,onUpdate:M,finalKeyframe:C
    }
    =this.options;
    this.speed>0?this.startTime=Math.min(this.startTime,i):this.speed<0&&(this.startTime=Math.min(i-u/this.speed,this.startTime)),l?this.currentTime=i:this.updateTime(i);
    const _=this.currentTime-m*(this.playbackSpeed>=0?1:-1),B=this.playbackSpeed>=0?_<0:_>u;
    this.currentTime=Math.max(_,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=u);
    let H=this.currentTime,$=r;
    if(b) {
      const z=Math.min(this.currentTime,u)/h;
      let K=Math.floor(z),W=z%1;
      !W&&z>=1&&(W=1),W===1&&K--,K=Math.min(K,b+1),K%2&&(S==="reverse"?(W=1-W,T&&(W-=T/h)):S==="mirror"&&($=d)),H=sn(0,1,W)*h
    }
    let Y;
    B?(this.delayState.value=g[0],Y=this.delayState):Y=$.next(H),f&&!B&&(Y.value=f(Y.value));
    let {
      done:X
    }
    =Y;
    !B&&p!==null&&(X=this.playbackSpeed>=0?this.currentTime>=u:this.currentTime<=0);
    const I=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&X);
    return I&&w!==Yc&&(Y.value=Qr(g,this.options,C,this.speed)),M&&M(Y.value),I&&this.finish(),Y
  }
  then(i,l) {
    return this.finished.then(i,l)
  }
  get duration() {
    return ke(this.calculatedDuration)
  }
  get iterationDuration() {
    const {
      delay:i=0
    }
    =this.options||{};
    return this.duration+ke(i)
  }
  get time() {
    return ke(this.currentTime)
  }
  set time(i) {
    i=De(i),this.currentTime=i,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=i:this.driver&&(this.startTime=this.driver.now()-i/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=i,this.tick(i))
  }
  getGeneratorVelocity() {
    const i=this.currentTime;
    if(i<=0)return this.options.velocity||0;
    if(this.generator.velocity)return this.generator.velocity(i);
    const l=this.generator.next(i).value;
    return nv(r=>this.generator.next(r).value,i,l)
  }
  get speed() {
    return this.playbackSpeed
  }
  set speed(i) {
    const l=this.playbackSpeed!==i;
    l&&this.driver&&this.updateTime(he.now()),this.playbackSpeed=i,l&&this.driver&&(this.time=ke(this.currentTime))
  }
  play() {
    if(this.isStopped)return;
    const {
      driver:i=aw,startTime:l
    }
    =this.options;
    this.driver||(this.driver=i(u=>this.tick(u))),this.options.onPlay?.();
    const r=this.driver.now();
    this.state==="finished"?(this.updateFinished(),this.startTime=r):this.holdTime!==null?this.startTime=r-this.holdTime:this.startTime||(this.startTime=l??r),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()
  }
  pause() {
    this.state="paused",this.updateTime(he.now()),this.holdTime=this.currentTime
  }
  complete() {
    this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null
  }
  finish() {
    this.notifyFinished(),this.teardown(),this.state="finished",this.options.onComplete?.()
  }
  cancel() {
    this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()
  }
  teardown() {
    this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null
  }
  stopDriver() {
    this.driver&&(this.driver.stop(),this.driver=void 0)
  }
  sample(i) {
    return this.startTime=0,this.tick(i,!0)
  }
  attachTimeline(i) {
    return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),this.driver?.stop(),i.observe(this)
  }
}
function Tw(n) {
  for(let i=1; i<n.length; i++)n[i]??(n[i]=n[i-1])
}
const Mi=n=>n*180/Math.PI,$c=n=> {
  const i=Mi(Math.atan2(n[1],n[0]));
  return Xc(i)
},Aw= {
  x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:n=>(Math.abs(n[0])+Math.abs(n[3]))/2,rotate:$c,rotateZ:$c,skewX:n=>Mi(Math.atan(n[1])),skewY:n=>Mi(Math.atan(n[2])),skew:n=>(Math.abs(n[1])+Math.abs(n[2]))/2
},Xc=n=>(n=n%360,n<0&&(n+=360),n),jy=$c,Uy=n=>Math.sqrt(n[0]*n[0]+n[1]*n[1]),Ly=n=>Math.sqrt(n[4]*n[4]+n[5]*n[5]),ww= {
  x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Uy,scaleY:Ly,scale:n=>(Uy(n)+Ly(n))/2,rotateX:n=>Xc(Mi(Math.atan2(n[6],n[5]))),rotateY:n=>Xc(Mi(Math.atan2(-n[2],n[0]))),rotateZ:jy,rotate:jy,skewX:n=>Mi(Math.atan(n[4])),skewY:n=>Mi(Math.atan(n[1])),skew:n=>(Math.abs(n[1])+Math.abs(n[4]))/2
};
function Qc(n) {
  return n.includes("scale")?1:0
}
function Kc(n,i) {
  if(!n||n==="none")return Qc(i);
  const l=n.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let r,u;
  if(l)r=ww,u=l;
  else {
    const h=n.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    r=Aw,u=h
  }
  if(!u)return Qc(i);
  const f=r[i],d=u[1].split(",").map(Mw);
  return typeof f=="function"?f(d):d[f]
}
const Ew=(n,i)=> {
  const {
    transform:l="none"
  }
  =getComputedStyle(n);
  return Kc(l,i)
};
function Mw(n) {
  return parseFloat(n.trim())
}
const Ma=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Ra=new Set([...Ma,"pathRotation"]),By=n=>n===Ea||n===it,Rw=new Set(["x","y","z"]),Cw=Ma.filter(n=>!Rw.has(n));
function Dw(n) {
  const i=[];
  return Cw.forEach(l=> {
    const r=n.getValue(l);
    r!==void 0&&(i.push([l,r.get()]),r.set(l.startsWith("scale")?1:0))
  }),i
}
const Wn= {
  width:( {
    x:n
  }, {
    paddingLeft:i="0",paddingRight:l="0",boxSizing:r
  })=> {
    const u=n.max-n.min;
    return r==="border-box"?u:u-parseFloat(i)-parseFloat(l)
  },height:( {
    y:n
  }, {
    paddingTop:i="0",paddingBottom:l="0",boxSizing:r
  })=> {
    const u=n.max-n.min;
    return r==="border-box"?u:u-parseFloat(i)-parseFloat(l)
  },top:(n, {
    top:i
  })=>parseFloat(i),left:(n, {
    left:i
  })=>parseFloat(i),bottom:( {
    y:n
  }, {
    top:i
  })=>parseFloat(i)+(n.max-n.min),right:( {
    x:n
  }, {
    left:i
  })=>parseFloat(i)+(n.max-n.min),x:(n, {
    transform:i
  })=>Kc(i,"x"),y:(n, {
    transform:i
  })=>Kc(i,"y")
};
Wn.translateX=Wn.x;
Wn.translateY=Wn.y;
const Ri=new Set;
let Zc=!1,Fc=!1,Jc=!1;
function av() {
  if(Fc) {
    const n=Array.from(Ri).filter(r=>r.needsMeasurement),i=new Set(n.map(r=>r.element)),l=new Map;
    i.forEach(r=> {
      const u=Dw(r);
      u.length&&(l.set(r,u),r.render())
    }),n.forEach(r=>r.measureInitialState()),i.forEach(r=> {
      r.render();
      const u=l.get(r);
      u&&u.forEach(([f,d])=> {
        r.getValue(f)?.set(d)
      })
    }),n.forEach(r=>r.measureEndState()),n.forEach(r=> {
      r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)
    })
  }
  Fc=!1,Zc=!1,Ri.forEach(n=>n.complete(Jc)),Ri.clear()
}
function sv() {
  Ri.forEach(n=> {
    n.readKeyframes(),n.needsMeasurement&&(Fc=!0)
  })
}
function Ow() {
  Jc=!0,sv(),av(),Jc=!1
}
class Uf {
  constructor(i,l,r,u,f,d=!1) {
    this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...i],this.onComplete=l,this.name=r,this.motionValue=u,this.element=f,this.isAsync=d
  }
  scheduleResolve() {
    this.state="scheduled",this.isAsync?(Ri.add(this),Zc||(Zc=!0,Nt.read(sv),Nt.resolveKeyframes(av))):(this.readKeyframes(),this.complete())
  }
  readKeyframes() {
    const {
      unresolvedKeyframes:i,name:l,element:r,motionValue:u
    }
    =this;
    if(i[0]===null) {
      const f=u?.get(),d=i[i.length-1];
      if(f!==void 0)i[0]=f;
      else if(r&&l) {
        const h=r.readValue(l,d);
        h!=null&&(i[0]=h)
      }
      i[0]===void 0&&(i[0]=d),u&&f===void 0&&u.set(i[0])
    }
    Tw(i)
  }
  setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(i=!1) {
    this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,i),Ri.delete(this)
  }
  cancel() {
    this.state==="scheduled"&&(Ri.delete(this),this.state="pending")
  }
  resume() {
    this.state==="pending"&&this.scheduleResolve()
  }
}
const zw=n=>n.startsWith("--");
function lv(n,i,l) {
  zw(i)?n.style.setProperty(i,l):n.style[i]=l
}
const Vw={};
function rv(n,i) {
  const l=N0(n);
  return()=>Vw[i]??l()
}
const _w=rv(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),ov=rv(()=> {
  try {
    document.createElement("div").animate( {
      opacity:0
    }, {
      easing:"linear(0, 1)"
    })
  } catch {
    return!1
  }
  return!0
},"linearEasing"),zs=([n,i,l,r])=>`cubic-bezier(${n}, ${i}, ${l}, ${r})`,ky= {
  linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:zs([0,.65,.55,1]),circOut:zs([.55,0,1,.45]),backIn:zs([.31,.01,.66,-.59]),backOut:zs([.33,1.53,.69,.99])
};
function uv(n,i) {
  if(n)return typeof n=="function"?ov()?ev(n,i):"ease-out":$0(n)?zs(n):Array.isArray(n)?n.map(l=>uv(l,i)||ky.easeOut):ky[n]
}
function Nw(n,i,l, {
  delay:r=0,duration:u=300,repeat:f=0,repeatType:d="loop",ease:h="easeOut",times:p
}
={},m=void 0) {
  const g= {
    [i]:l
  };
  p&&(g.offset=p);
  const b=uv(h,u);
  Array.isArray(b)&&(g.easing=b);
  const S= {
    delay:r,duration:u,easing:Array.isArray(b)?"linear":b,fill:"both",iterations:f+1,direction:d==="reverse"?"alternate":"normal"
  };
  return m&&(S.pseudoElement=m),n.animate(g,S)
}
function cv(n) {
  return typeof n=="function"&&"applyToOptions"in n
}
function jw( {
  type:n,...i
}) {
  return cv(n)&&ov()?n.applyToOptions(i):(i.duration??(i.duration=300),i.ease??(i.ease="easeOut"),i)
}
class fv extends jf {
  constructor(i) {
    if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!i)return;
    const {
      element:l,name:r,keyframes:u,pseudoElement:f,allowFlatten:d=!1,finalKeyframe:h,onComplete:p
    }
    =i;
    this.isPseudoElement=!!f,this.allowFlatten=d,this.options=i,Mf(typeof i.type!="string");
    const m=jw(i);
    this.animation=Nw(l,r,u,m,f),m.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=> {
      if(this.finishedTime=this.time,!f) {
        const g=Qr(u,this.options,h,this.speed);
        this.updateMotionValue&&this.updateMotionValue(g),lv(l,r,g),this.animation.cancel()
      }
      p?.(),this.notifyFinished()
    }
  }
  play() {
    this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())
  }
  pause() {
    this.animation.pause()
  }
  complete() {
    this.animation.finish?.()
  }
  cancel() {
    try {
      this.animation.cancel()
    } catch{}
  }
  stop() {
    if(this.isStopped)return;
    this.isStopped=!0;
    const {
      state:i
    }
    =this;
    i==="idle"||i==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())
  }
  commitStyles() {
    const i=this.options?.element;
    !this.isPseudoElement&&i?.isConnected&&this.animation.commitStyles?.()
  }
  get duration() {
    const i=this.animation.effect?.getComputedTiming?.().duration||0;
    return ke(Number(i))
  }
  get iterationDuration() {
    const {
      delay:i=0
    }
    =this.options||{};
    return this.duration+ke(i)
  }
  get time() {
    return ke(Number(this.animation.currentTime)||0)
  }
  set time(i) {
    const l=this.finishedTime!==null;
    this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=De(i),l&&this.animation.pause()
  }
  get speed() {
    return this.animation.playbackRate
  }
  set speed(i) {
    i<0&&(this.finishedTime=null),this.animation.playbackRate=i
  }
  get state() {
    return this.finishedTime!==null?"finished":this.animation.playState
  }
  get startTime() {
    return this.manualStartTime??Number(this.animation.startTime)
  }
  set startTime(i) {
    this.manualStartTime=this.animation.startTime=i
  }
  attachTimeline( {
    timeline:i,rangeStart:l,rangeEnd:r,observe:u
  }) {
    return this.allowFlatten&&this.animation.effect?.updateTiming( {
      easing:"linear"
    }),this.animation.onfinish=null,i&&_w()?(this.animation.timeline=i,l&&(this.animation.rangeStart=l),r&&(this.animation.rangeEnd=r),He):u(this)
  }
}
const dv= {
  anticipate:q0,backInOut:H0,circInOut:P0
};
function Uw(n) {
  return n in dv
}
function Lw(n) {
  typeof n.ease=="string"&&Uw(n.ease)&&(n.ease=dv[n.ease])
}
const Ac=10;
class Bw extends fv {
  constructor(i) {
    Lw(i),iv(i),super(i),i.startTime!==void 0&&i.autoplay!==!1&&(this.startTime=i.startTime),this.options=i
  }
  updateMotionValue(i) {
    const {
      motionValue:l,onUpdate:r,onComplete:u,element:f,...d
    }
    =this.options;
    if(!l)return;
    if(i!==void 0) {
      l.set(i);
      return
    }
    const h=new jr( {
      ...d,autoplay:!1
    }),p=Math.max(Ac,he.now()-this.startTime),m=sn(0,Ac,p-Ac),g=h.sample(p).value, {
      name:b
    }
    =this.options;
    f&&b&&lv(f,b,g),l.setWithVelocity(h.sample(Math.max(0,p-m)).value,g,m),h.stop()
  }
}
const Hy=(n,i)=>i==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(Qe.test(n)||n==="0")&&!n.startsWith("url("));
function kw(n) {
  const i=n[0];
  if(n.length===1)return!0;
  for(let l=0; l<n.length; l++)if(n[l]!==i)return!0
}
function Hw(n,i,l,r) {
  const u=n[0];
  if(u===null)return!1;
  if(i==="display"||i==="visibility")return!0;
  const f=n[n.length-1],d=Hy(u,i),h=Hy(f,i);
  return!d||!h?!1:kw(n)||(l==="spring"||cv(l))&&r
}
function Wc(n) {
  n.duration=0,n.type="keyframes"
}
const hv=new Set(["opacity","clipPath","filter","transform"]),qw=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function Gw(n) {
  for(let i=0; i<n.length; i++)if(typeof n[i]=="string"&&qw.test(n[i]))return!0;
  return!1
}
const Pw=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),Yw=N0(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));
function $w(n) {
  const {
    motionValue:i,name:l,repeatDelay:r,repeatType:u,damping:f,type:d,keyframes:h
  }
  =n;
  if(!(i?.owner?.current instanceof HTMLElement))return!1;
  const {
    onUpdate:m,transformTemplate:g
  }
  =i.owner.getProps();
  return Yw()&&l&&(hv.has(l)||Pw.has(l)&&Gw(h))&&(l!=="transform"||!g)&&!m&&!r&&u!=="mirror"&&f!==0&&d!=="inertia"
}
const Xw=40;
class Qw extends jf {
  constructor( {
    autoplay:i=!0,delay:l=0,type:r="keyframes",repeat:u=0,repeatDelay:f=0,repeatType:d="loop",keyframes:h,name:p,motionValue:m,element:g,...b
  }) {
    super(),this.stop=()=> {
      this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()
    },this.createdAt=he.now();
    const S= {
      autoplay:i,delay:l,type:r,repeat:u,repeatDelay:f,repeatType:d,name:p,motionValue:m,element:g,...b
    },T=g?.KeyframeResolver||Uf;
    this.keyframeResolver=new T(h,(w,M,C)=>this.onKeyframesResolved(w,M,S,!C),p,m,g),this.keyframeResolver?.scheduleResolve()
  }
  onKeyframesResolved(i,l,r,u) {
    this.keyframeResolver=void 0;
    const {
      name:f,type:d,velocity:h,delay:p,isHandoff:m,onUpdate:g
    }
    =r;
    this.resolvedAt=he.now();
    let b=!0;
    Hw(i,f,d,h)||(b=!1,(In.instantAnimations||!p)&&g?.(Qr(i,r,l)),i[0]=i[i.length-1],Wc(r),r.repeat=0);
    const T= {
      startTime:u?this.resolvedAt?this.resolvedAt-this.createdAt>Xw?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:l,...r,keyframes:i
    },w=b&&!m&&$w(T),M=T.motionValue?.owner?.current;
    let C;
    if(w)try {
      C=new Bw( {
        ...T,element:M
      })
    } catch {
      C=new jr(T)
    } else C=new jr(T);
    C.finished.then(()=> {
      this.notifyFinished()
    }).catch(He),this.pendingTimeline&&(this.stopTimeline=C.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=C
  }
  get finished() {
    return this._animation?this.animation.finished:this._finished
  }
  then(i,l) {
    return this.finished.finally(i).then(()=>{})
  }
  get animation() {
    return this._animation||(this.keyframeResolver?.resume(),Ow()),this._animation
  }
  get duration() {
    return this.animation.duration
  }
  get iterationDuration() {
    return this.animation.iterationDuration
  }
  get time() {
    return this.animation.time
  }
  set time(i) {
    this.animation.time=i
  }
  get speed() {
    return this.animation.speed
  }
  get state() {
    return this.animation.state
  }
  set speed(i) {
    this.animation.speed=i
  }
  get startTime() {
    return this.animation.startTime
  }
  attachTimeline(i) {
    return this._animation?this.stopTimeline=this.animation.attachTimeline(i):this.pendingTimeline=i,()=>this.stop()
  }
  play() {
    this.animation.play()
  }
  pause() {
    this.animation.pause()
  }
  complete() {
    this.animation.complete()
  }
  cancel() {
    this._animation&&this.animation.cancel(),this.keyframeResolver?.cancel()
  }
}
function mv(n,i,l,r=0,u=1) {
  const f=Array.from(n).sort((m,g)=>m.sortNodePosition(g)).indexOf(i),d=n.size,h=(d-1)*r;
  return typeof l=="function"?l(f,d):u===1?f*r:h-f*r
}
const qy=30,Kw=n=>!isNaN(parseFloat(n));
class Zw {
  constructor(i,l={}) {
    this.canTrackVelocity=null,this.events={},this.updateAndNotify=r=> {
      const u=he.now();
      if(this.updatedAt!==u&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(r),this.current!==this.prev&&(this.events.change?.notify(this.current),this.dependents))for(const f of this.dependents)f.dirty()
    },this.hasAnimated=!1,this.setCurrent(i),this.owner=l.owner
  }
  setCurrent(i) {
    this.current=i,this.updatedAt=he.now(),this.canTrackVelocity===null&&i!==void 0&&(this.canTrackVelocity=Kw(this.current))
  }
  setPrevFrameValue(i=this.current) {
    this.prevFrameValue=i,this.prevUpdatedAt=this.updatedAt
  }
  onChange(i) {
    return this.on("change",i)
  }
  on(i,l) {
    this.events[i]||(this.events[i]=new Rf);
    const r=this.events[i].add(l);
    return i==="change"?()=> {
      r(),Nt.read(()=> {
        this.events.change.getSize()||this.stop()
      })
    }
    :r
  }
  clearListeners() {
    for(const i in this.events)this.events[i].clear()
  }
  attach(i,l) {
    this.passiveEffect=i,this.stopPassiveEffect=l
  }
  set(i) {
    this.passiveEffect?this.passiveEffect(i,this.updateAndNotify):this.updateAndNotify(i)
  }
  setWithVelocity(i,l,r) {
    this.set(l),this.prev=void 0,this.prevFrameValue=i,this.prevUpdatedAt=this.updatedAt-r
  }
  jump(i,l=!0) {
    this.updateAndNotify(i),this.prev=i,this.prevUpdatedAt=this.prevFrameValue=void 0,l&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()
  }
  dirty() {
    this.events.change?.notify(this.current)
  }
  addDependent(i) {
    this.dependents||(this.dependents=new Set),this.dependents.add(i)
  }
  removeDependent(i) {
    this.dependents&&this.dependents.delete(i)
  }
  get() {
    return this.current
  }
  getPrevious() {
    return this.prev
  }
  getVelocity() {
    const i=he.now();
    if(!this.canTrackVelocity||this.prevFrameValue===void 0||i-this.updatedAt>qy)return 0;
    const l=Math.min(this.updatedAt-this.prevUpdatedAt,qy);
    return j0(parseFloat(this.current)-parseFloat(this.prevFrameValue),l)
  }
  start(i) {
    return this.stop(),new Promise(l=> {
      this.hasAnimated=!0,this.animation=i(l),this.events.animationStart&&this.events.animationStart.notify()
    }).then(()=> {
      this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()
    })
  }
  stop() {
    this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()
  }
  isAnimating() {
    return!!this.animation
  }
  clearAnimation() {
    delete this.animation
  }
  destroy() {
    this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()
  }
}
function Aa(n,i) {
  return new Zw(n,i)
}
function pv(n,i) {
  if(n?.inherit&&i) {
    const {
      inherit:l,...r
    }
    =n;
    return {
      ...i,...r
    }
  }
  return n
}
function Lf(n,i) {
  const l=n?.[i]??n?.default??n;
  return l!==n?pv(l,n):l
}
const Fw= {
  type:"spring",stiffness:500,damping:25,restSpeed:10
},Jw=n=>( {
  type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10
}),Ww= {
  type:"keyframes",duration:.8
},Iw= {
  type:"keyframes",ease:[.25,.1,.35,1],duration:.3
},tE=(n, {
  keyframes:i
})=>i.length>2?Ww:Ra.has(n)?n.startsWith("scale")?Jw(i[1]):Fw:Iw,eE=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);
function nE(n) {
  for(const i in n)if(!eE.has(i))return!0;
  return!1
}
const Bf=(n,i,l,r={},u,f)=>d=> {
  const h=Lf(r,n)||{},p=h.delay||r.delay||0;
  let {
    elapsed:m=0
  }
  =r;
  m=m-De(p);
  const g= {
    keyframes:Array.isArray(l)?l:[null,l],ease:"easeOut",velocity:i.getVelocity(),...h,delay:-m,onUpdate:S=> {
      i.set(S),h.onUpdate&&h.onUpdate(S)
    },onComplete:()=> {
      d(),h.onComplete&&h.onComplete()
    },name:n,motionValue:i,element:f?void 0:u
  };
  nE(h)||Object.assign(g,tE(n,g)),g.duration&&(g.duration=De(g.duration)),g.repeatDelay&&(g.repeatDelay=De(g.repeatDelay)),g.from!==void 0&&(g.keyframes[0]=g.from);
  let b=!1;
  if((g.type===!1||g.duration===0&&!g.repeatDelay)&&(Wc(g),g.delay===0&&(b=!0)),(In.instantAnimations||In.skipAnimations||u?.shouldSkipAnimations||h.skipAnimations)&&(b=!0,Wc(g),g.delay=0),g.allowFlatten=!h.type&&!h.ease,b&&!f&&i.get()!==void 0) {
    const S=Qr(g.keyframes,h);
    if(S!==void 0) {
      Nt.update(()=> {
        g.onUpdate(S),g.onComplete()
      });
      return
    }
  }
  return h.isSync?new jr(g):new Qw(g)
},iE=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function aE(n) {
  const i=iE.exec(n);
  if(!i)return[,];
  const[,l,r,u]=i;
  return[`--${l??r}`,u]
}
function yv(n,i,l=1) {
  const[r,u]=aE(n);
  if(!r)return;
  const f=window.getComputedStyle(i).getPropertyValue(r);
  if(f) {
    const d=f.trim();
    return z0(d)?parseFloat(d):d
  }
  return Of(u)?yv(u,i,l+1):u
}
function Gy(n) {
  const i=[{},{}];
  return n?.values.forEach((l,r)=> {
    i[0][r]=l.get(),i[1][r]=l.getVelocity()
  }),i
}
function kf(n,i,l,r) {
  if(typeof i=="function") {
    const[u,f]=Gy(r);
    i=i(l!==void 0?l:n.custom,u,f)
  }
  if(typeof i=="string"&&(i=n.variants&&n.variants[i]),typeof i=="function") {
    const[u,f]=Gy(r);
    i=i(l!==void 0?l:n.custom,u,f)
  }
  return i
}
function Ci(n,i,l) {
  const r=n.getProps();
  return kf(r,i,l!==void 0?l:r.custom,n)
}
const gv=new Set(["width","height","top","left","right","bottom",...Ma]),Ic=n=>Array.isArray(n);
function sE(n,i,l) {
  n.hasValue(i)?n.getValue(i).set(l):n.addValue(i,Aa(l))
}
function lE(n) {
  return Ic(n)?n[n.length-1]||0:n
}
function rE(n,i) {
  const l=Ci(n,i);
  let {
    transitionEnd:r={},transition:u={},...f
  }
  =l||{};
  f= {
    ...f,...r
  };
  for(const d in f) {
    const h=lE(f[d]);
    sE(n,d,h)
  }
}
const re=n=>!!(n&&n.getVelocity);
function oE(n) {
  return!!(re(n)&&n.add)
}
function tf(n,i) {
  const l=n.getValue("willChange");
  if(oE(l))return l.add(i);
  if(!l&&In.WillChange) {
    const r=new In.WillChange("auto");
    n.addValue("willChange",r),r.add(i)
  }
}
function Hf(n) {
  return n.replace(/([A-Z])/g,i=>`-${i.toLowerCase()}`)
}
const uE="framerAppearId",vv="data-"+Hf(uE);
function bv(n) {
  return n.props[vv]
}
function cE( {
  protectedKeys:n,needsAnimating:i
},l) {
  const r=n.hasOwnProperty(l)&&i[l]!==!0;
  return i[l]=!1,r
}
function Sv(n,i, {
  delay:l=0,transitionOverride:r,type:u
}
={}) {
  let {
    transition:f,transitionEnd:d,...h
  }
  =i;
  const p=n.getDefaultTransition();
  f=f?pv(f,p):p;
  const m=f?.reduceMotion,g=f?.skipAnimations;
  r&&(f=r);
  const b=[],S=u&&n.animationState&&n.animationState.getState()[u],T=f?.path;
  T&&T.animateVisualElement(n,h,f,l,b);
  for(const w in h) {
    const M=n.getValue(w,n.latestValues[w]??null),C=h[w];
    if(C===void 0||S&&cE(S,w))continue;
    const _= {
      delay:l,...Lf(f||{},w)
    };
    g&&(_.skipAnimations=!0);
    const B=M.get();
    if(B!==void 0&&!M.isAnimating()&&!Array.isArray(C)&&C===B&&!_.velocity) {
      Nt.update(()=>M.set(C));
      continue
    }
    let H=!1;
    if(window.MotionHandoffAnimation) {
      const X=bv(n);
      if(X) {
        const I=window.MotionHandoffAnimation(X,w,Nt);
        I!==null&&(_.startTime=I,H=!0)
      }
    }
    tf(n,w);
    const $=m??n.shouldReduceMotion;
    M.start(Bf(w,M,C,$&&gv.has(w)? {
      type:!1
    }
    :_,n,H));
    const Y=M.animation;
    Y&&b.push(Y)
  }
  if(d) {
    const w=()=>Nt.update(()=> {
      d&&rE(n,d)
    });
    b.length?Promise.all(b).then(w):w()
  }
  return b
}
function ef(n,i,l={}) {
  const r=Ci(n,i,l.type==="exit"?n.presenceContext?.custom:void 0);
  let {
    transition:u=n.getDefaultTransition()||{}
  }
  =r||{};
  l.transitionOverride&&(u=l.transitionOverride);
  const f=r?()=>Promise.all(Sv(n,r,l)):()=>Promise.resolve(),d=n.variantChildren&&n.variantChildren.size?(p=0)=> {
    const {
      delayChildren:m=0,staggerChildren:g,staggerDirection:b
    }
    =u;
    return fE(n,i,p,m,g,b,l)
  }
  :()=>Promise.resolve(), {
    when:h
  }
  =u;
  if(h) {
    const[p,m]=h==="beforeChildren"?[f,d]:[d,f];
    return p().then(()=>m())
  } else return Promise.all([f(),d(l.delay)])
}
function fE(n,i,l=0,r=0,u=0,f=1,d) {
  const h=[];
  for(const p of n.variantChildren)p.notify("AnimationStart",i),h.push(ef(p,i, {
    ...d,delay:l+(typeof r=="function"?0:r)+mv(n.variantChildren,p,r,u,f)
  }).then(()=>p.notify("AnimationComplete",i)));
  return Promise.all(h)
}
function dE(n,i,l={}) {
  n.notify("AnimationStart",i);
  let r;
  if(Array.isArray(i)) {
    const u=i.map(f=>ef(n,f,l));
    r=Promise.all(u)
  } else if(typeof i=="string")r=ef(n,i,l);
  else {
    const u=typeof i=="function"?Ci(n,i,l.custom):i;
    r=Promise.all(Sv(n,u,l))
  }
  return r.then(()=> {
    n.notify("AnimationComplete",i)
  })
}
const hE= {
  test:n=>n==="auto",parse:n=>n
},xv=n=>i=>i.test(n),Tv=[Ea,it,an,An,kA,BA,hE],Py=n=>Tv.find(xv(n));
function mE(n) {
  return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||_0(n):!0
}
const pE=new Set(["brightness","contrast","saturate","opacity"]);
function yE(n) {
  const[i,l]=n.slice(0,-1).split("(");
  if(i==="drop-shadow")return n;
  const[r]=l.match(zf)||[];
  if(!r)return n;
  const u=l.replace(r,"");
  let f=pE.has(i)?1:0;
  return r!==l&&(f*=100),i+"("+f+u+")"
}
const gE=/\b([a-z-]*)\(.*?\)/gu,nf= {
  ...Qe,getAnimatableNone:n=> {
    const i=n.match(gE);
    return i?i.map(yE).join(" "):n
  }
},af= {
  ...Qe,getAnimatableNone:n=> {
    const i=Qe.parse(n);
    return Qe.createTransformer(n)(i.map(r=>typeof r=="number"?0:typeof r=="object"? {
      ...r,alpha:1
    }
    :r))
  }
},Yy= {
  ...Ea,transform:Math.round
},vE= {
  rotate:An,pathRotation:An,rotateX:An,rotateY:An,rotateZ:An,scale:fr,scaleX:fr,scaleY:fr,scaleZ:fr,skew:An,skewX:An,skewY:An,distance:it,translateX:it,translateY:it,translateZ:it,x:it,y:it,z:it,perspective:it,transformPerspective:it,opacity:Hs,originX:Oy,originY:Oy,originZ:it
},Ur= {
  borderWidth:it,borderTopWidth:it,borderRightWidth:it,borderBottomWidth:it,borderLeftWidth:it,borderRadius:it,borderTopLeftRadius:it,borderTopRightRadius:it,borderBottomRightRadius:it,borderBottomLeftRadius:it,width:it,maxWidth:it,height:it,maxHeight:it,top:it,right:it,bottom:it,left:it,inset:it,insetBlock:it,insetBlockStart:it,insetBlockEnd:it,insetInline:it,insetInlineStart:it,insetInlineEnd:it,padding:it,paddingTop:it,paddingRight:it,paddingBottom:it,paddingLeft:it,paddingBlock:it,paddingBlockStart:it,paddingBlockEnd:it,paddingInline:it,paddingInlineStart:it,paddingInlineEnd:it,margin:it,marginTop:it,marginRight:it,marginBottom:it,marginLeft:it,marginBlock:it,marginBlockStart:it,marginBlockEnd:it,marginInline:it,marginInlineStart:it,marginInlineEnd:it,fontSize:it,backgroundPositionX:it,backgroundPositionY:it,...vE,zIndex:Yy,fillOpacity:Hs,strokeOpacity:Hs,numOctaves:Yy
},bE= {
  ...Ur,color:Qt,backgroundColor:Qt,outlineColor:Qt,fill:Qt,stroke:Qt,borderColor:Qt,borderTopColor:Qt,borderRightColor:Qt,borderBottomColor:Qt,borderLeftColor:Qt,filter:nf,WebkitFilter:nf,mask:af,WebkitMask:af
},Av=n=>bE[n],SE=new Set([nf,af]);
function wv(n,i) {
  let l=Av(n);
  return SE.has(l)||(l=Qe),l.getAnimatableNone?l.getAnimatableNone(i):void 0
}
const xE=new Set(["auto","none","0"]);
function TE(n,i,l) {
  let r=0,u;
  for(; r<n.length&&!u; ) {
    const f=n[r];
    typeof f=="string"&&!xE.has(f)&&Ta(f).values.length&&(u=n[r]),r++
  }
  if(u&&l)for(const f of i)n[f]=wv(l,u)
}
class AE extends Uf {
  constructor(i,l,r,u,f) {
    super(i,l,r,u,f,!0)
  }
  readKeyframes() {
    const {
      unresolvedKeyframes:i,element:l,name:r
    }
    =this;
    if(!l||!l.current)return;
    super.readKeyframes();
    for(let g=0; g<i.length; g++) {
      let b=i[g];
      if(typeof b=="string"&&(b=b.trim(),Of(b))) {
        const S=yv(b,l.current);
        S!==void 0&&(i[g]=S),g===i.length-1&&(this.finalKeyframe=b)
      }
    }
    if(this.resolveNoneKeyframes(),!gv.has(r)||i.length!==2)return;
    const[u,f]=i,d=Py(u),h=Py(f),p=Dy(u),m=Dy(f);
    if(p!==m&&Wn[r]) {
      this.needsMeasurement=!0;
      return
    }
    if(d!==h)if(By(d)&&By(h))for(let g=0; g<i.length; g++) {
      const b=i[g];
      typeof b=="string"&&(i[g]=parseFloat(b))
    } else Wn[r]&&(this.needsMeasurement=!0)
  }
  resolveNoneKeyframes() {
    const {
      unresolvedKeyframes:i,name:l
    }
    =this,r=[];
    for(let u=0; u<i.length; u++)(i[u]===null||mE(i[u]))&&r.push(u);
    r.length&&TE(i,r,l)
  }
  measureInitialState() {
    const {
      element:i,unresolvedKeyframes:l,name:r
    }
    =this;
    if(!i||!i.current)return;
    r==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Wn[r](i.measureViewportBox(),window.getComputedStyle(i.current)),l[0]=this.measuredOrigin;
    const u=l[l.length-1];
    u!==void 0&&i.getValue(r,u).jump(u,!1)
  }
  measureEndState() {
    const {
      element:i,name:l,unresolvedKeyframes:r
    }
    =this;
    if(!i||!i.current)return;
    const u=i.getValue(l);
    u&&u.jump(this.measuredOrigin,!1);
    const f=r.length-1,d=r[f];
    r[f]=Wn[l](i.measureViewportBox(),window.getComputedStyle(i.current)),d!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=d),this.removedTransforms?.length&&this.removedTransforms.forEach(([h,p])=> {
      i.getValue(h).set(p)
    }),this.resolveNoneKeyframes()
  }
}
const qf=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];
function Ev(n,i,l) {
  if(n==null)return[];
  if(n instanceof EventTarget)return[n];
  if(typeof n=="string") {
    let r=document;
    const u=l?.[n]??r.querySelectorAll(n);
    return u?Array.from(u):[]
  }
  return Array.from(n).filter(r=>r!=null)
}
const sf=(n,i)=>i&&typeof n=="number"?i.transform(n):n;
function Sr(n) {
  return V0(n)&&"offsetHeight"in n&&!("ownerSVGElement"in n)
}
const {
  schedule:Gf
}
=X0(queueMicrotask,!1),$e= {
  x:!1,y:!1
};
function Mv() {
  return $e.x||$e.y
}
function wE(n) {
  return n==="x"||n==="y"?$e[n]?null:($e[n]=!0,()=> {
    $e[n]=!1
  }):$e.x||$e.y?null:($e.x=$e.y=!0,()=> {
    $e.x=$e.y=!1
  })
}
function Rv(n,i) {
  const l=Ev(n),r=new AbortController,u= {
    passive:!0,...i,signal:r.signal
  };
  return[l,u,()=>r.abort()]
}
function EE(n) {
  return!(n.pointerType==="touch"||Mv())
}
function ME(n,i,l={}) {
  const[r,u,f]=Rv(n,l);
  return r.forEach(d=> {
    let h=!1,p=!1,m;
    const g=()=> {
      d.removeEventListener("pointerleave",w)
    },b=C=> {
      m&&(m(C),m=void 0),g()
    },S=C=> {
      h=!1,window.removeEventListener("pointerup",S),window.removeEventListener("pointercancel",S),p&&(p=!1,b(C))
    },T=()=> {
      h=!0,window.addEventListener("pointerup",S,u),window.addEventListener("pointercancel",S,u)
    },w=C=> {
      if(C.pointerType!=="touch") {
        if(h) {
          p=!0;
          return
        }
        b(C)
      }
    },M=C=> {
      if(!EE(C))return;
      p=!1;
      const _=i(d,C);
      typeof _=="function"&&(m=_,d.addEventListener("pointerleave",w,u))
    };
    d.addEventListener("pointerenter",M,u),d.addEventListener("pointerdown",T,u)
  }),f
}
const Cv=(n,i)=>i?n===i?!0:Cv(n,i.parentElement):!1,Pf=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1,RE=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);
function CE(n) {
  return RE.has(n.tagName)||n.isContentEditable===!0
}
const DE=new Set(["INPUT","SELECT","TEXTAREA"]);
function OE(n) {
  return DE.has(n.tagName)||n.isContentEditable===!0
}
const xr=new WeakSet;
function $y(n) {
  return i=> {
    i.key==="Enter"&&n(i)
  }
}
function wc(n,i) {
  n.dispatchEvent(new PointerEvent("pointer"+i, {
    isPrimary:!0,bubbles:!0
  }))
}
const zE=(n,i)=> {
  const l=n.currentTarget;
  if(!l)return;
  const r=$y(()=> {
    if(xr.has(l))return;
    wc(l,"down");
    const u=$y(()=> {
      wc(l,"up")
    }),f=()=>wc(l,"cancel");
    l.addEventListener("keyup",u,i),l.addEventListener("blur",f,i)
  });
  l.addEventListener("keydown",r,i),l.addEventListener("blur",()=>l.removeEventListener("keydown",r),i)
};
function Xy(n) {
  return Pf(n)&&!Mv()
}
const Qy=new WeakSet;
function VE(n,i,l={}) {
  const[r,u,f]=Rv(n,l),d=h=> {
    const p=h.currentTarget;
    if(!Xy(h)||Qy.has(h))return;
    xr.add(p),l.stopPropagation&&Qy.add(h);
    const m=i(p,h),g= {
      ...u,capture:!0
    },b=(w,M)=> {
      window.removeEventListener("pointerup",S,g),window.removeEventListener("pointercancel",T,g),xr.has(p)&&xr.delete(p),Xy(w)&&typeof m=="function"&&m(w, {
        success:M
      })
    },S=w=> {
      b(w,p===window||p===document||l.useGlobalTarget||Cv(p,w.target))
    },T=w=> {
      b(w,!1)
    };
    window.addEventListener("pointerup",S,g),window.addEventListener("pointercancel",T,g)
  };
  return r.forEach(h=> {
    (l.useGlobalTarget?window:h).addEventListener("pointerdown",d,u),Sr(h)&&(h.addEventListener("focus",m=>zE(m,u)),!CE(h)&&!h.hasAttribute("tabindex")&&(h.tabIndex=0))
  }),f
}
function Yf(n) {
  return V0(n)&&"ownerSVGElement"in n
}
const Tr=new WeakMap;
let Ar;
const Dv=(n,i,l)=>(r,u)=>u&&u[0]?u[0][n+"Size"]:Yf(r)&&"getBBox"in r?r.getBBox()[i]:r[l],_E=Dv("inline","width","offsetWidth"),NE=Dv("block","height","offsetHeight");
function jE( {
  target:n,borderBoxSize:i
}) {
  Tr.get(n)?.forEach(l=> {
    l(n, {
      get width() {
        return _E(n,i)
      },get height() {
        return NE(n,i)
      }
    })
  })
}
function UE(n) {
  n.forEach(jE)
}
function LE() {
  typeof ResizeObserver>"u"||(Ar=new ResizeObserver(UE))
}
function BE(n,i) {
  Ar||LE();
  const l=Ev(n);
  return l.forEach(r=> {
    let u=Tr.get(r);
    u||(u=new Set,Tr.set(r,u)),u.add(i),Ar?.observe(r)
  }),()=> {
    l.forEach(r=> {
      const u=Tr.get(r);
      u?.delete(i),u?.size||Ar?.unobserve(r)
    })
  }
}
const wr=new Set;
let Sa;
function kE() {
  Sa=()=> {
    const n= {
      get width() {
        return window.innerWidth
      },get height() {
        return window.innerHeight
      }
    };
    wr.forEach(i=>i(n))
  },window.addEventListener("resize",Sa)
}
function HE(n) {
  return wr.add(n),Sa||kE(),()=> {
    wr.delete(n),!wr.size&&typeof Sa=="function"&&(window.removeEventListener("resize",Sa),Sa=void 0)
  }
}
function Ky(n,i) {
  return typeof n=="function"?HE(n):BE(n,i)
}
function qE(n) {
  return Yf(n)&&n.tagName==="svg"
}
const GE=[...Tv,Qt,Qe],PE=n=>GE.find(xv(n)),Zy=()=>( {
  translate:0,scale:1,origin:0,originPoint:0
}),xa=()=>( {
  x:Zy(),y:Zy()
}),Fy=()=>( {
  min:0,max:0
}),Jt=()=>( {
  x:Fy(),y:Fy()
}),YE=new WeakMap;
function Kr(n) {
  return n!==null&&typeof n=="object"&&typeof n.start=="function"
}
function qs(n) {
  return typeof n=="string"||Array.isArray(n)
}
const $f=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],Xf=["initial",...$f];
function Zr(n) {
  return Kr(n.animate)||Xf.some(i=>qs(n[i]))
}
function Ov(n) {
  return!!(Zr(n)||n.variants)
}
function $E(n,i,l) {
  for(const r in i) {
    const u=i[r],f=l[r];
    if(re(u))n.addValue(r,u);
    else if(re(f))n.addValue(r,Aa(u, {
      owner:n
    }));
    else if(f!==u)if(n.hasValue(r)) {
      const d=n.getValue(r);
      d.liveStyle===!0?d.jump(u):d.hasAnimated||d.set(u)
    } else {
      const d=n.getStaticValue(r);
      n.addValue(r,Aa(d!==void 0?d:u, {
        owner:n
      }))
    }
  }
  for(const r in l)i[r]===void 0&&n.removeValue(r);
  return i
}
const lf= {
  current:null
},zv= {
  current:!1
},XE=typeof window<"u";
function QE() {
  if(zv.current=!0,!!XE)if(window.matchMedia) {
    const n=window.matchMedia("(prefers-reduced-motion)"),i=()=>lf.current=n.matches;
    n.addEventListener("change",i),i()
  } else lf.current=!1
}
const Jy=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];
let Lr={};
function Vv(n) {
  Lr=n
}
function KE() {
  return Lr
}
class ZE {
  scrapeMotionValuesFromProps(i,l,r) {
    return{}
  }
  constructor( {
    parent:i,props:l,presenceContext:r,reducedMotionConfig:u,skipAnimations:f,blockInitialAnimation:d,visualState:h
  },p={}) {
    this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=Uf,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=> {
      this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))
    },this.renderScheduledAt=0,this.scheduleRender=()=> {
      const T=he.now();
      this.renderScheduledAt<T&&(this.renderScheduledAt=T,Nt.render(this.render,!1,!0))
    };
    const {
      latestValues:m,renderState:g
    }
    =h;
    this.latestValues=m,this.baseTarget= {
      ...m
    },this.initialValues=l.initial? {
      ...m
    }
    :{},this.renderState=g,this.parent=i,this.props=l,this.presenceContext=r,this.depth=i?i.depth+1:0,this.reducedMotionConfig=u,this.skipAnimationsConfig=f,this.options=p,this.blockInitialAnimation=!!d,this.isControllingVariants=Zr(l),this.isVariantNode=Ov(l),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(i&&i.current);
    const {
      willChange:b,...S
    }
    =this.scrapeMotionValuesFromProps(l,{},this);
    for(const T in S) {
      const w=S[T];
      m[T]!==void 0&&re(w)&&w.set(m[T])
    }
  }
  mount(i) {
    if(this.hasBeenMounted)for(const l in this.initialValues)this.values.get(l)?.jump(this.initialValues[l]),this.latestValues[l]=this.initialValues[l];
    this.current=i,YE.set(i,this),this.projection&&!this.projection.instance&&this.projection.mount(i),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((l,r)=>this.bindToMotionValue(r,l)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(zv.current||QE(),this.shouldReduceMotion=lf.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0
  }
  unmount() {
    this.projection&&this.projection.unmount(),ti(this.notifyUpdate),ti(this.render),this.valueSubscriptions.forEach(i=>i()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent?.removeChild(this);
    for(const i in this.events)this.events[i].clear();
    for(const i in this.features) {
      const l=this.features[i];
      l&&(l.unmount(),l.isMounted=!1)
    }
    this.current=null
  }
  addChild(i) {
    this.children.add(i),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(i)
  }
  removeChild(i) {
    this.children.delete(i),this.enteringChildren&&this.enteringChildren.delete(i)
  }
  bindToMotionValue(i,l) {
    if(this.valueSubscriptions.has(i)&&this.valueSubscriptions.get(i)(),l.accelerate&&hv.has(i)&&this.current instanceof HTMLElement) {
      const {
        factory:d,keyframes:h,times:p,ease:m,duration:g
      }
      =l.accelerate,b=new fv( {
        element:this.current,name:i,keyframes:h,times:p,ease:m,duration:De(g)
      }),S=d(b);
      this.valueSubscriptions.set(i,()=> {
        S(),b.cancel()
      });
      return
    }
    const r=Ra.has(i);
    r&&this.onBindTransform&&this.onBindTransform();
    const u=l.on("change",d=> {
      this.latestValues[i]=d,this.props.onUpdate&&Nt.preRender(this.notifyUpdate),r&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()
    });
    let f;
    typeof window<"u"&&window.MotionCheckAppearSync&&(f=window.MotionCheckAppearSync(this,i,l)),this.valueSubscriptions.set(i,()=> {
      u(),f&&f()
    })
  }
  sortNodePosition(i) {
    return!this.current||!this.sortInstanceNodePosition||this.type!==i.type?0:this.sortInstanceNodePosition(this.current,i.current)
  }
  updateFeatures() {
    let i="animation";
    for(i in Lr) {
      const l=Lr[i];
      if(!l)continue;
      const {
        isEnabled:r,Feature:u
      }
      =l;
      if(!this.features[i]&&u&&r(this.props)&&(this.features[i]=new u(this)),this.features[i]) {
        const f=this.features[i];
        f.isMounted?f.update():(f.mount(),f.isMounted=!0)
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState,this.latestValues,this.props)
  }
  measureViewportBox() {
    return this.current?this.measureInstanceViewportBox(this.current,this.props):Jt()
  }
  getStaticValue(i) {
    return this.latestValues[i]
  }
  setStaticValue(i,l) {
    this.latestValues[i]=l
  }
  update(i,l) {
    (i.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=i,this.prevPresenceContext=this.presenceContext,this.presenceContext=l;
    for(let r=0; r<Jy.length; r++) {
      const u=Jy[r];
      this.propEventSubscriptions[u]&&(this.propEventSubscriptions[u](),delete this.propEventSubscriptions[u]);
      const f="on"+u,d=i[f];
      d&&(this.propEventSubscriptions[u]=this.on(u,d))
    }
    this.prevMotionValues=$E(this,this.scrapeMotionValuesFromProps(i,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()
  }
  getProps() {
    return this.props
  }
  getVariant(i) {
    return this.props.variants?this.props.variants[i]:void 0
  }
  getDefaultTransition() {
    return this.props.transition
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint
  }
  getClosestVariantNode() {
    return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0
  }
  addVariantChild(i) {
    const l=this.getClosestVariantNode();
    if(l)return l.variantChildren&&l.variantChildren.add(i),()=>l.variantChildren.delete(i)
  }
  addValue(i,l) {
    const r=this.values.get(i);
    l!==r&&(r&&this.removeValue(i),this.bindToMotionValue(i,l),this.values.set(i,l),this.latestValues[i]=l.get())
  }
  removeValue(i) {
    this.values.delete(i);
    const l=this.valueSubscriptions.get(i);
    l&&(l(),this.valueSubscriptions.delete(i)),delete this.latestValues[i],this.removeValueFromRenderState(i,this.renderState)
  }
  hasValue(i) {
    return this.values.has(i)
  }
  getValue(i,l) {
    if(this.props.values&&this.props.values[i])return this.props.values[i];
    let r=this.values.get(i);
    return r===void 0&&l!==void 0&&(r=Aa(l===null?void 0:l, {
      owner:this
    }),this.addValue(i,r)),r
  }
  readValue(i,l) {
    let r=this.latestValues[i]!==void 0||!this.current?this.latestValues[i]:this.getBaseTargetFromProps(this.props,i)??this.readValueFromInstance(this.current,i,this.options);
    return r!=null&&(typeof r=="string"&&(z0(r)||_0(r))?r=parseFloat(r):!PE(r)&&Qe.test(l)&&(r=wv(i,l)),this.setBaseTarget(i,re(r)?r.get():r)),re(r)?r.get():r
  }
  setBaseTarget(i,l) {
    this.baseTarget[i]=l
  }
  getBaseTarget(i) {
    const {
      initial:l
    }
    =this.props;
    let r;
    if(typeof l=="string"||typeof l=="object") {
      const f=kf(this.props,l,this.presenceContext?.custom);
      f&&(r=f[i])
    }
    if(l&&r!==void 0)return r;
    const u=this.getBaseTargetFromProps(this.props,i);
    return u!==void 0&&!re(u)?u:this.initialValues[i]!==void 0&&r===void 0?void 0:this.baseTarget[i]
  }
  on(i,l) {
    return this.events[i]||(this.events[i]=new Rf),this.events[i].add(l)
  }
  notify(i,...l) {
    this.events[i]&&this.events[i].notify(...l)
  }
  scheduleRenderMicrotask() {
    Gf.render(this.render)
  }
}
class _v extends ZE {
  constructor() {
    super(...arguments),this.KeyframeResolver=AE
  }
  sortInstanceNodePosition(i,l) {
    return i.compareDocumentPosition(l)&2?1:-1
  }
  getBaseTargetFromProps(i,l) {
    const r=i.style;
    return r?r[l]:void 0
  }
  removeValueFromRenderState(i, {
    vars:l,style:r
  }) {
    delete l[i],delete r[i]
  }
  handleChildMotionValue() {
    this.childSubscription&&(this.childSubscription(),delete this.childSubscription);
    const {
      children:i
    }
    =this.props;
    re(i)&&(this.childSubscription=i.on("change",l=> {
      this.current&&(this.current.textContent=`${l}`)
    }))
  }
}
class ei {
  constructor(i) {
    this.isMounted=!1,this.node=i
  }
  update(){}
}
function Nv( {
  top:n,left:i,right:l,bottom:r
}) {
  return {
    x: {
      min:i,max:l
    },y: {
      min:n,max:r
    }
  }
}
function FE( {
  x:n,y:i
}) {
  return {
    top:i.min,right:n.max,bottom:i.max,left:n.min
  }
}
function JE(n,i) {
  if(!i)return n;
  const l=i( {
    x:n.left,y:n.top
  }),r=i( {
    x:n.right,y:n.bottom
  });
  return {
    top:l.y,left:l.x,bottom:r.y,right:r.x
  }
}
function Ec(n) {
  return n===void 0||n===1
}
function rf( {
  scale:n,scaleX:i,scaleY:l
}) {
  return!Ec(n)||!Ec(i)||!Ec(l)
}
function wi(n) {
  return rf(n)||jv(n)||n.z||n.rotate||n.rotateX||n.rotateY||n.skewX||n.skewY
}
function jv(n) {
  return Wy(n.x)||Wy(n.y)
}
function Wy(n) {
  return n&&n!=="0%"
}
function Br(n,i,l) {
  const r=n-l,u=i*r;
  return l+u
}
function Iy(n,i,l,r,u) {
  return u!==void 0&&(n=Br(n,u,r)),Br(n,l,r)+i
}
function of(n,i=0,l=1,r,u) {
  n.min=Iy(n.min,i,l,r,u),n.max=Iy(n.max,i,l,r,u)
}
function Uv(n, {
  x:i,y:l
}) {
  of(n.x,i.translate,i.scale,i.originPoint),of(n.y,l.translate,l.scale,l.originPoint)
}
const tg=.999999999999,eg=1.0000000000001;
function WE(n,i,l,r=!1) {
  const u=l.length;
  if(!u)return;
  i.x=i.y=1;
  let f,d;
  for(let h=0; h<u; h++) {
    f=l[h],d=f.projectionDelta;
    const {
      visualElement:p
    }
    =f.options;
    p&&p.props.style&&p.props.style.display==="contents"||(r&&f.options.layoutScroll&&f.scroll&&f!==f.root&&(nn(n.x,-f.scroll.offset.x),nn(n.y,-f.scroll.offset.y)),d&&(i.x*=d.x.scale,i.y*=d.y.scale,Uv(n,d)),r&&wi(f.latestValues)&&Er(n,f.latestValues,f.layout?.layoutBox))
  }
  i.x<eg&&i.x>tg&&(i.x=1),i.y<eg&&i.y>tg&&(i.y=1)
}
function nn(n,i) {
  n.min+=i,n.max+=i
}
function ng(n,i,l,r,u=.5) {
  const f=_t(n.min,n.max,u);
  of(n,i,l,f,r)
}
function ig(n,i) {
  return typeof n=="string"?parseFloat(n)/100*(i.max-i.min):n
}
function Er(n,i,l) {
  const r=l??n;
  ng(n.x,ig(i.x,r.x),i.scaleX,i.scale,i.originX),ng(n.y,ig(i.y,r.y),i.scaleY,i.scale,i.originY)
}
function Lv(n,i) {
  return Nv(JE(n.getBoundingClientRect(),i))
}
function IE(n,i,l) {
  const r=Lv(n,l), {
    scroll:u
  }
  =i;
  return u&&(nn(r.x,u.offset.x),nn(r.y,u.offset.y)),r
}
const t2= {
  x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"
},e2=Ma.length;
function n2(n,i,l) {
  let r="",u=!0;
  for(let d=0; d<e2; d++) {
    const h=Ma[d],p=n[h];
    if(p===void 0)continue;
    let m=!0;
    if(typeof p=="number")m=p===(h.startsWith("scale")?1:0);
    else {
      const g=parseFloat(p);
      m=h.startsWith("scale")?g===1:g===0
    }
    if(!m||l) {
      const g=sf(p,Ur[h]);
      if(!m) {
        u=!1;
        const b=t2[h]||h;
        r+=`${b}(${g}) `
      }
      l&&(i[h]=g)
    }
  }
  const f=n.pathRotation;
  return f&&(u=!1,r+=`rotate(${sf(f,Ur.pathRotation)}) `),r=r.trim(),l?r=l(i,u?"":r):u&&(r="none"),r
}
function Qf(n,i,l) {
  const {
    style:r,vars:u,transformOrigin:f
  }
  =n;
  let d=!1,h=!1;
  for(const p in i) {
    const m=i[p];
    if(Ra.has(p)) {
      d=!0;
      continue
    } else if(K0(p)) {
      u[p]=m;
      continue
    } else {
      const g=sf(m,Ur[p]);
      p.startsWith("origin")?(h=!0,f[p]=g):r[p]=g
    }
  }
  if(i.transform||(d||l?r.transform=n2(i,n.transform,l):r.transform&&(r.transform="none")),h) {
    const {
      originX:p="50%",originY:m="50%",originZ:g=0
    }
    =f;
    r.transformOrigin=`${p} ${m} ${g}`
  }
}
function Bv(n, {
  style:i,vars:l
},r,u) {
  const f=n.style;
  let d;
  for(d in i)f[d]=i[d];
  u?.applyProjectionStyles(f,r);
  for(d in l)f.setProperty(d,l[d])
}
function ag(n,i) {
  return i.max===i.min?0:n/(i.max-i.min)*100
}
const Cs= {
  correct:(n,i)=> {
    if(!i.target)return n;
    if(typeof n=="string")if(it.test(n))n=parseFloat(n);
    else return n;
    const l=ag(n,i.target.x),r=ag(n,i.target.y);
    return`${l}% ${r}%`
  }
},i2= {
  correct:(n, {
    treeScale:i,projectionDelta:l
  })=> {
    const r=n,u=Qe.parse(n);
    if(u.length>5)return r;
    const f=Qe.createTransformer(n),d=typeof u[0]!="number"?1:0,h=l.x.scale*i.x,p=l.y.scale*i.y;
    u[0+d]/=h,u[1+d]/=p;
    const m=_t(h,p,.5);
    return typeof u[2+d]=="number"&&(u[2+d]/=m),typeof u[3+d]=="number"&&(u[3+d]/=m),f(u)
  }
},uf= {
  borderRadius: {
    ...Cs,applyTo:[...qf]
  },borderTopLeftRadius:Cs,borderTopRightRadius:Cs,borderBottomLeftRadius:Cs,borderBottomRightRadius:Cs,boxShadow:i2
};
function kv(n, {
  layout:i,layoutId:l
}) {
  return Ra.has(n)||n.startsWith("origin")||(i||l!==void 0)&&(!!uf[n]||n==="opacity")
}
function Kf(n,i,l) {
  const r=n.style,u=i?.style,f={};
  if(!r)return f;
  for(const d in r)(re(r[d])||u&&re(u[d])||kv(d,n)||l?.getValue(d)?.liveStyle!==void 0)&&(f[d]=r[d]);
  return f
}
function a2(n) {
  return window.getComputedStyle(n)
}
class s2 extends _v {
  constructor() {
    super(...arguments),this.type="html",this.renderInstance=Bv
  }
  readValueFromInstance(i,l) {
    if(Ra.has(l))return this.projection?.isProjecting?Qc(l):Ew(i,l);
 {
      const r=a2(i),u=(K0(l)?r.getPropertyValue(l):r[l])||0;
      return typeof u=="string"?u.trim():u
    }
  }
  measureInstanceViewportBox(i, {
    transformPagePoint:l
  }) {
    return Lv(i,l)
  }
  build(i,l,r) {
    Qf(i,l,r.transformTemplate)
  }
  scrapeMotionValuesFromProps(i,l,r) {
    return Kf(i,l,r)
  }
}
const l2= {
  offset:"stroke-dashoffset",array:"stroke-dasharray"
},r2= {
  offset:"strokeDashoffset",array:"strokeDasharray"
};
function o2(n,i,l=1,r=0,u=!0) {
  n.pathLength=1;
  const f=u?l2:r2;
  n[f.offset]=`${-r}`,n[f.array]=`${i} ${l}`
}
const u2=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];
function Hv(n, {
  attrX:i,attrY:l,attrScale:r,pathLength:u,pathSpacing:f=1,pathOffset:d=0,...h
},p,m,g) {
  if(Qf(n,h,m),p) {
    n.style.viewBox&&(n.attrs.viewBox=n.style.viewBox);
    return
  }
  n.attrs=n.style,n.style={};
  const {
    attrs:b,style:S
  }
  =n;
  b.transform&&(S.transform=b.transform,delete b.transform),(S.transform||b.transformOrigin)&&(S.transformOrigin=b.transformOrigin??"50% 50%",delete b.transformOrigin),S.transform&&(S.transformBox=g?.transformBox??"fill-box",delete b.transformBox);
  for(const T of u2)b[T]!==void 0&&(S[T]=b[T],delete b[T]);
  i!==void 0&&(b.x=i),l!==void 0&&(b.y=l),r!==void 0&&(b.scale=r),u!==void 0&&o2(b,u,f,d,!1)
}
const qv=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),Gv=n=>typeof n=="string"&&n.toLowerCase()==="svg";
function c2(n,i,l,r) {
  Bv(n,i,void 0,r);
  for(const u in i.attrs)n.setAttribute(qv.has(u)?u:Hf(u),i.attrs[u])
}
function Pv(n,i,l) {
  const r=Kf(n,i,l);
  for(const u in n)if(re(n[u])||re(i[u])) {
    const f=Ma.indexOf(u)!==-1?"attr"+u.charAt(0).toUpperCase()+u.substring(1):u;
    r[f]=n[u]
  }
  return r
}
class f2 extends _v {
  constructor() {
    super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=Jt
  }
  getBaseTargetFromProps(i,l) {
    return i[l]
  }
  readValueFromInstance(i,l) {
    if(Ra.has(l)) {
      const r=Av(l);
      return r&&r.default||0
    }
    return l=qv.has(l)?l:Hf(l),i.getAttribute(l)
  }
  scrapeMotionValuesFromProps(i,l,r) {
    return Pv(i,l,r)
  }
  build(i,l,r) {
    Hv(i,l,this.isSVGTag,r.transformTemplate,r.style)
  }
  renderInstance(i,l,r,u) {
    c2(i,l,r,u)
  }
  mount(i) {
    this.isSVGTag=Gv(i.tagName),super.mount(i)
  }
}
const d2=Xf.length;
function Yv(n) {
  if(!n)return;
  if(!n.isControllingVariants) {
    const l=n.parent?Yv(n.parent)||{}:{};
    return n.props.initial!==void 0&&(l.initial=n.props.initial),l
  }
  const i={};
  for(let l=0; l<d2; l++) {
    const r=Xf[l],u=n.props[r];
    (qs(u)||u===!1)&&(i[r]=u)
  }
  return i
}
function $v(n,i) {
  if(!Array.isArray(i))return!1;
  const l=i.length;
  if(l!==n.length)return!1;
  for(let r=0; r<l; r++)if(i[r]!==n[r])return!1;
  return!0
}
const h2=[...$f].reverse(),m2=$f.length;
function p2(n) {
  return i=>Promise.all(i.map(( {
    animation:l,options:r
  })=>dE(n,l,r)))
}
function y2(n) {
  let i=p2(n),l=sg(),r=!0,u=!1;
  const f=m=>(g,b)=> {
    const S=Ci(n,b,m==="exit"?n.presenceContext?.custom:void 0);
    if(S) {
      const {
        transition:T,transitionEnd:w,...M
      }
      =S;
      g= {
        ...g,...M,...w
      }
    }
    return g
  };
  function d(m) {
    i=m(n)
  }
  function h(m) {
    const {
      props:g
    }
    =n,b=Yv(n.parent)||{},S=[],T=new Set;
    let w={},M=1/0;
    for(let _=0; _<m2; _++) {
      const B=h2[_],H=l[B],$=g[B]!==void 0?g[B]:b[B],Y=qs($),X=B===m?H.isActive:null;
      X===!1&&(M=_);
      let I=$===b[B]&&$!==g[B]&&Y;
      if(I&&(r||u)&&n.manuallyAnimateOnMount&&(I=!1),H.protectedKeys= {
        ...w
      },!H.isActive&&X===null||!$&&!H.prevProp||Kr($)||typeof $=="boolean")continue;
      if(B==="exit"&&H.isActive&&X!==!0) {
        H.prevResolvedValues&&(w= {
          ...w,...H.prevResolvedValues
        });
        continue
      }
      const z=g2(H.prevProp,$);
      let K=z||B===m&&H.isActive&&!I&&Y||_>M&&Y,W=!1;
      const mt=Array.isArray($)?$:[$];
      let ht=mt.reduce(f(B),{});
      X===!1&&(ht={});
      const {
        prevResolvedValues:Lt={}
      }
      =H,jt= {
        ...Lt,...ht
      },xt=J=> {
        K=!0,T.has(J)&&(W=!0,T.delete(J)),H.needsAnimating[J]=!0;
        const rt=n.getValue(J);
        rt&&(rt.liveStyle=!1)
      };
      for(const J in jt) {
        const rt=ht[J],x=Lt[J];
        if(w.hasOwnProperty(J))continue;
        let G=!1;
        Ic(rt)&&Ic(x)?G=!$v(rt,x)||z:G=rt!==x,G?rt!=null?xt(J):T.add(J):rt!==void 0&&T.has(J)?xt(J):H.protectedKeys[J]=!0
      }
      H.prevProp=$,H.prevResolvedValues=ht,H.isActive&&(w= {
        ...w,...ht
      }),(r||u)&&n.blockInitialAnimation&&(K=!1);
      const N=I&&z;
      K&&(!N||W)&&S.push(...mt.map(J=> {
        const rt= {
          type:B
        };
        if(typeof J=="string"&&(r||u)&&!N&&n.manuallyAnimateOnMount&&n.parent) {
          const {
            parent:x
          }
          =n,G=Ci(x,J);
          if(x.enteringChildren&&G) {
            const {
              delayChildren:F
            }
            =G.transition||{};
            rt.delay=mv(x.enteringChildren,n,F)
          }
        }
        return {
          animation:J,options:rt
        }
      }))
    }
    if(T.size) {
      const _={};
      if(typeof g.initial!="boolean") {
        const B=Ci(n,Array.isArray(g.initial)?g.initial[0]:g.initial);
        B&&B.transition&&(_.transition=B.transition)
      }
      T.forEach(B=> {
        const H=n.getBaseTarget(B),$=n.getValue(B);
        $&&($.liveStyle=!0),_[B]=H??null
      }),S.push( {
        animation:_
      })
    }
    let C=!!S.length;
    return r&&(g.initial===!1||g.initial===g.animate)&&!n.manuallyAnimateOnMount&&(C=!1),r=!1,u=!1,C?i(S):Promise.resolve()
  }
  function p(m,g) {
    if(l[m].isActive===g)return Promise.resolve();
    n.variantChildren?.forEach(S=>S.animationState?.setActive(m,g)),l[m].isActive=g;
    const b=h(m);
    for(const S in l)l[S].protectedKeys={};
    return b
  }
  return {
    animateChanges:h,setActive:p,setAnimateFunction:d,getState:()=>l,reset:()=> {
      l=sg(),u=!0
    }
  }
}
function g2(n,i) {
  return typeof i=="string"?i!==n:Array.isArray(i)?!$v(i,n):!1
}
function Ti(n=!1) {
  return {
    isActive:n,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}
  }
}
function sg() {
  return {
    animate:Ti(!0),whileInView:Ti(),whileHover:Ti(),whileTap:Ti(),whileDrag:Ti(),whileFocus:Ti(),exit:Ti()
  }
}
function cf(n,i) {
  n.min=i.min,n.max=i.max
}
function Ye(n,i) {
  cf(n.x,i.x),cf(n.y,i.y)
}
function lg(n,i) {
  n.translate=i.translate,n.scale=i.scale,n.originPoint=i.originPoint,n.origin=i.origin
}
const Xv=1e-4,v2=1-Xv,b2=1+Xv,Qv=.01,S2=0-Qv,x2=0+Qv;
function me(n) {
  return n.max-n.min
}
function T2(n,i,l) {
  return Math.abs(n-i)<=l
}
function rg(n,i,l,r=.5) {
  n.origin=r,n.originPoint=_t(i.min,i.max,n.origin),n.scale=me(l)/me(i),n.translate=_t(l.min,l.max,n.origin)-n.originPoint,(n.scale>=v2&&n.scale<=b2||isNaN(n.scale))&&(n.scale=1),(n.translate>=S2&&n.translate<=x2||isNaN(n.translate))&&(n.translate=0)
}
function Ns(n,i,l,r) {
  rg(n.x,i.x,l.x,r?r.originX:void 0),rg(n.y,i.y,l.y,r?r.originY:void 0)
}
function og(n,i,l,r=0) {
  const u=r?_t(l.min,l.max,r):l.min;
  n.min=u+i.min,n.max=n.min+me(i)
}
function A2(n,i,l,r) {
  og(n.x,i.x,l.x,r?.x),og(n.y,i.y,l.y,r?.y)
}
function ug(n,i,l,r=0) {
  const u=r?_t(l.min,l.max,r):l.min;
  n.min=i.min-u,n.max=n.min+me(i)
}
function kr(n,i,l,r) {
  ug(n.x,i.x,l.x,r?.x),ug(n.y,i.y,l.y,r?.y)
}
function cg(n,i,l,r,u) {
  return n-=i,n=Br(n,1/l,r),u!==void 0&&(n=Br(n,1/u,r)),n
}
function w2(n,i=0,l=1,r=.5,u,f=n,d=n) {
  if(an.test(i)&&(i=parseFloat(i),i=_t(d.min,d.max,i/100)-d.min),typeof i!="number")return;
  let h=_t(f.min,f.max,r);
  n===f&&(h-=i),n.min=cg(n.min,i,l,h,u),n.max=cg(n.max,i,l,h,u)
}
function fg(n,i,[l,r,u],f,d) {
  w2(n,i[l],i[r],i[u],i.scale,f,d)
}
const E2=["x","scaleX","originX"],M2=["y","scaleY","originY"];
function dg(n,i,l,r) {
  fg(n.x,i,E2,l?l.x:void 0,r?r.x:void 0),fg(n.y,i,M2,l?l.y:void 0,r?r.y:void 0)
}
function hg(n) {
  return n.translate===0&&n.scale===1
}
function Kv(n) {
  return hg(n.x)&&hg(n.y)
}
function mg(n,i) {
  return n.min===i.min&&n.max===i.max
}
function R2(n,i) {
  return mg(n.x,i.x)&&mg(n.y,i.y)
}
function pg(n,i) {
  return Math.round(n.min)===Math.round(i.min)&&Math.round(n.max)===Math.round(i.max)
}
function Zv(n,i) {
  return pg(n.x,i.x)&&pg(n.y,i.y)
}
function yg(n) {
  return me(n.x)/me(n.y)
}
function gg(n,i) {
  return n.translate===i.translate&&n.scale===i.scale&&n.originPoint===i.originPoint
}
function en(n) {
  return[n("x"),n("y")]
}
function C2(n,i,l) {
  let r="";
  const u=n.x.translate/i.x,f=n.y.translate/i.y,d=l?.z||0;
  if((u||f||d)&&(r=`translate3d(${u}px, ${f}px, ${d}px) `),(i.x!==1||i.y!==1)&&(r+=`scale(${1/i.x}, ${1/i.y}) `),l) {
    const {
      transformPerspective:m,rotate:g,pathRotation:b,rotateX:S,rotateY:T,skewX:w,skewY:M
    }
    =l;
    m&&(r=`perspective(${m}px) ${r}`),g&&(r+=`rotate(${g}deg) `),b&&(r+=`rotate(${b}deg) `),S&&(r+=`rotateX(${S}deg) `),T&&(r+=`rotateY(${T}deg) `),w&&(r+=`skewX(${w}deg) `),M&&(r+=`skewY(${M}deg) `)
  }
  const h=n.x.scale*i.x,p=n.y.scale*i.y;
  return(h!==1||p!==1)&&(r+=`scale(${h}, ${p})`),r||"none"
}
const D2=qf.length,vg=n=>typeof n=="string"?parseFloat(n):n,bg=n=>typeof n=="number"||it.test(n);
function O2(n,i,l,r,u,f) {
  u?(n.opacity=_t(0,l.opacity??1,z2(r)),n.opacityExit=_t(i.opacity??1,0,V2(r))):f&&(n.opacity=_t(i.opacity??1,l.opacity??1,r));
  for(let d=0; d<D2; d++) {
    const h=qf[d];
    let p=Sg(i,h),m=Sg(l,h);
    if(p===void 0&&m===void 0)continue;
    p||(p=0),m||(m=0),p===0||m===0||bg(p)===bg(m)?(n[h]=Math.max(_t(vg(p),vg(m),r),0),(an.test(m)||an.test(p))&&(n[h]+="%")):n[h]=m
  }
  (i.rotate||l.rotate)&&(n.rotate=_t(i.rotate||0,l.rotate||0,r))
}
function Sg(n,i) {
  return n[i]!==void 0?n[i]:n.borderRadius
}
const z2=Fv(0,.5,G0),V2=Fv(.5,.95,He);
function Fv(n,i,l) {
  return r=>r<n?0:r>i?1:l(ks(n,i,r))
}
function _2(n,i,l) {
  const r=re(n)?n:Aa(n);
  return r.start(Bf("",r,i,l)),r.animation
}
function Gs(n,i,l,r= {
  passive:!0
}) {
  return n.addEventListener(i,l,r),()=>n.removeEventListener(i,l,r)
}
const N2=(n,i)=>n.depth-i.depth;
class j2 {
  constructor() {
    this.children=[],this.isDirty=!1
  }
  add(i) {
    Ef(this.children,i),this.isDirty=!0
  }
  remove(i) {
    zr(this.children,i),this.isDirty=!0
  }
  forEach(i) {
    this.isDirty&&this.children.sort(N2),this.isDirty=!1,this.children.forEach(i)
  }
}
function U2(n,i) {
  const l=he.now(),r=( {
    timestamp:u
  })=> {
    const f=u-l;
    f>=i&&(ti(r),n(f-i))
  };
  return Nt.setup(r,!0),()=>ti(r)
}
function Mr(n) {
  return re(n)?n.get():n
}
class L2 {
  constructor() {
    this.members=[]
  }
  add(i) {
    Ef(this.members,i);
    for(let l=this.members.length-1; l>=0; l--) {
      const r=this.members[l];
      if(r===i||r===this.lead||r===this.prevLead)continue;
      const u=r.instance;
      (!u||u.isConnected===!1)&&!r.snapshot&&(zr(this.members,r),r.unmount())
    }
    i.scheduleRender()
  }
  remove(i) {
    if(zr(this.members,i),i===this.prevLead&&(this.prevLead=void 0),i===this.lead) {
      const l=this.members[this.members.length-1];
      l&&this.promote(l)
    }
  }
  relegate(i) {
    for(let l=this.members.indexOf(i)-1; l>=0; l--) {
      const r=this.members[l];
      if(r.isPresent!==!1&&r.instance?.isConnected!==!1)return this.promote(r),!0
    }
    return!1
  }
  promote(i,l) {
    const r=this.lead;
    if(i!==r&&(this.prevLead=r,this.lead=i,i.show(),r)) {
      r.updateSnapshot(),i.scheduleRender();
      const {
        layoutDependency:u
      }
      =r.options, {
        layoutDependency:f
      }
      =i.options;
      (u===void 0||u!==f)&&(i.resumeFrom=r,l&&(r.preserveOpacity=!0),r.snapshot&&(i.snapshot=r.snapshot,i.snapshot.latestValues=r.animationValues||r.latestValues),i.root?.isUpdating&&(i.isLayoutDirty=!0)),i.options.crossfade===!1&&r.hide()
    }
  }
  exitAnimationComplete() {
    this.members.forEach(i=> {
      i.options.onExitComplete?.(),i.resumingFrom?.options.onExitComplete?.()
    })
  }
  scheduleRender() {
    this.members.forEach(i=>i.instance&&i.scheduleRender(!1))
  }
  removeLeadSnapshot() {
    this.lead?.snapshot&&(this.lead.snapshot=void 0)
  }
}
const Rr= {
  hasAnimatedSinceResize:!0,hasEverUpdated:!1
},Mc=["","X","Y","Z"],B2=1e3;
let k2=0;
function Rc(n,i,l,r) {
  const {
    latestValues:u
  }
  =i;
  u[n]&&(l[n]=u[n],i.setStaticValue(n,0),r&&(r[n]=0))
}
function Jv(n) {
  if(n.hasCheckedOptimisedAppear=!0,n.root===n)return;
  const {
    visualElement:i
  }
  =n.options;
  if(!i)return;
  const l=bv(i);
  if(window.MotionHasOptimisedAnimation(l,"transform")) {
    const {
      layout:u,layoutId:f
    }
    =n.options;
    window.MotionCancelOptimisedAnimation(l,"transform",Nt,!(u||f))
  }
  const {
    parent:r
  }
  =n;
  r&&!r.hasCheckedOptimisedAppear&&Jv(r)
}
function Wv( {
  attachResizeListener:n,defaultParent:i,measureScroll:l,checkIsScrollRoot:r,resetTransform:u
}) {
  return class {
    constructor(d={},h=i?.()) {
      this.id=k2++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale= {
        x:1,y:1
      },this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=> {
        this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())
      },this.updateProjection=()=> {
        this.projectionUpdateScheduled=!1,this.nodes.forEach(G2),this.nodes.forEach(K2),this.nodes.forEach(Z2),this.nodes.forEach(P2)
      },this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=d,this.root=h?h.root||h:this,this.path=h?[...h.path,h]:[],this.parent=h,this.depth=h?h.depth+1:0;
      for(let p=0; p<this.path.length; p++)this.path[p].shouldResetTransform=!0;
      this.root===this&&(this.nodes=new j2)
    }
    addEventListener(d,h) {
      return this.eventHandlers.has(d)||this.eventHandlers.set(d,new Rf),this.eventHandlers.get(d).add(h)
    }
    notifyListeners(d,...h) {
      const p=this.eventHandlers.get(d);
      p&&p.notify(...h)
    }
    hasListeners(d) {
      return this.eventHandlers.has(d)
    }
    mount(d) {
      if(this.instance)return;
      this.isSVG=Yf(d)&&!qE(d),this.instance=d;
      const {
        layoutId:h,layout:p,visualElement:m
      }
      =this.options;
      if(m&&!m.current&&m.mount(d),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(p||h)&&(this.isLayoutDirty=!0),n) {
        let g,b=0;
        const S=()=>this.root.updateBlockedByResize=!1;
        Nt.read(()=> {
          b=window.innerWidth
        }),n(d,()=> {
          const T=window.innerWidth;
          T!==b&&(b=T,this.root.updateBlockedByResize=!0,g&&g(),g=U2(S,250),Rr.hasAnimatedSinceResize&&(Rr.hasAnimatedSinceResize=!1,this.nodes.forEach(Ag)))
        })
      }
      h&&this.root.registerSharedNode(h,this),this.options.animate!==!1&&m&&(h||p)&&this.addEventListener("didUpdate",( {
        delta:g,hasLayoutChanged:b,hasRelativeLayoutChanged:S,layout:T
      })=> {
        if(this.isTreeAnimationBlocked()) {
          this.target=void 0,this.relativeTarget=void 0;
          return
        }
        const w=this.options.transition||m.getDefaultTransition()||tM, {
          onLayoutAnimationStart:M,onLayoutAnimationComplete:C
        }
        =m.getProps(),_=!this.targetLayout||!Zv(this.targetLayout,T),B=!b&&S;
        if(this.options.layoutRoot||this.resumeFrom||B||b&&(_||!this.currentAnimation)) {
          this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);
          const H= {
            ...Lf(w,"layout"),onPlay:M,onComplete:C
          };
          (m.shouldReduceMotion||this.options.layoutRoot)&&(H.delay=0,H.type=!1),this.startAnimation(H),this.setAnimationOrigin(g,B,H.path)
        } else b||Ag(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();
        this.targetLayout=T
      })
    }
    unmount() {
      this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);
      const d=this.getStack();
      d&&d.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),ti(this.updateProjection)
    }
    blockUpdate() {
      this.updateManuallyBlocked=!0
    }
    unblockUpdate() {
      this.updateManuallyBlocked=!1
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked||this.updateBlockedByResize
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1
    }
    startUpdate() {
      this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(F2),this.animationId++)
    }
    getTransformTemplate() {
      const {
        visualElement:d
      }
      =this.options;
      return d&&d.getProps().transformTemplate
    }
    willUpdate(d=!0) {
      if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()) {
        this.options.onExitComplete&&this.options.onExitComplete();
        return
      }
      if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&Jv(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;
      this.isLayoutDirty=!0;
      for(let g=0; g<this.path.length; g++) {
        const b=this.path[g];
        b.shouldResetTransform=!0,(typeof b.latestValues.x=="string"||typeof b.latestValues.y=="string")&&(b.isLayoutDirty=!0),b.updateScroll("snapshot"),b.options.layoutRoot&&b.willUpdate(!1)
      }
      const {
        layoutId:h,layout:p
      }
      =this.options;
      if(h===void 0&&!p)return;
      const m=this.getTransformTemplate();
      this.prevTransformTemplateValue=m?m(this.latestValues,""):void 0,this.updateSnapshot(),d&&this.notifyListeners("willUpdate")
    }
    update() {
      if(this.updateScheduled=!1,this.isUpdateBlocked()) {
        const p=this.updateBlockedByResize;
        this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),p&&this.nodes.forEach($2),this.nodes.forEach(xg);
        return
      }
      if(this.animationId<=this.animationCommitId) {
        this.nodes.forEach(Tg);
        return
      }
      this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(X2),this.nodes.forEach(Q2),this.nodes.forEach(H2),this.nodes.forEach(q2)):this.nodes.forEach(Tg),this.clearAllSnapshots();
      const h=he.now();
      le.delta=sn(0,1e3/60,h-le.timestamp),le.timestamp=h,le.isProcessing=!0,vc.update.process(le),vc.preRender.process(le),vc.render.process(le),le.isProcessing=!1
    }
    didUpdate() {
      this.updateScheduled||(this.updateScheduled=!0,Gf.read(this.scheduleUpdate))
    }
    clearAllSnapshots() {
      this.nodes.forEach(Y2),this.sharedNodes.forEach(J2)
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,Nt.preRender(this.updateProjection,!1,!0))
    }
    scheduleCheckAfterUnmount() {
      Nt.postRender(()=> {
        this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()
      })
    }
    updateSnapshot() {
      this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!me(this.snapshot.measuredBox.x)&&!me(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))
    }
    updateLayout() {
      if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;
      if(this.resumeFrom&&!this.resumeFrom.instance)for(let p=0; p<this.path.length; p++)this.path[p].updateScroll();
      const d=this.layout;
      this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||(this.layoutCorrected=Jt()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);
      const {
        visualElement:h
      }
      =this.options;
      h&&h.notify("LayoutMeasure",this.layout.layoutBox,d?d.layoutBox:void 0)
    }
    updateScroll(d="measure") {
      let h=!!(this.options.layoutScroll&&this.instance);
      if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===d&&(h=!1),h&&this.instance) {
        const p=r(this.instance);
        this.scroll= {
          animationId:this.root.animationId,phase:d,isRoot:p,offset:l(this.instance),wasRoot:this.scroll?this.scroll.isRoot:p
        }
      }
    }
    resetTransform() {
      if(!u)return;
      const d=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,h=this.projectionDelta&&!Kv(this.projectionDelta),p=this.getTransformTemplate(),m=p?p(this.latestValues,""):void 0,g=m!==this.prevTransformTemplateValue;
      d&&this.instance&&(h||wi(this.latestValues)||g)&&(u(this.instance,m),this.shouldResetTransform=!1,this.scheduleRender())
    }
    measure(d=!0) {
      const h=this.measurePageBox();
      let p=this.removeElementScroll(h);
      return d&&(p=this.removeTransform(p)),eM(p), {
        animationId:this.root.animationId,measuredBox:h,layoutBox:p,latestValues:{},source:this.id
      }
    }
    measurePageBox() {
      const {
        visualElement:d
      }
      =this.options;
      if(!d)return Jt();
      const h=d.measureViewportBox();
      if(!(this.scroll?.wasRoot||this.path.some(nM))) {
        const {
          scroll:m
        }
        =this.root;
        m&&(nn(h.x,m.offset.x),nn(h.y,m.offset.y))
      }
      return h
    }
    removeElementScroll(d) {
      const h=Jt();
      if(Ye(h,d),this.scroll?.wasRoot)return h;
      for(let p=0; p<this.path.length; p++) {
        const m=this.path[p], {
          scroll:g,options:b
        }
        =m;
        m!==this.root&&g&&b.layoutScroll&&(g.wasRoot&&Ye(h,d),nn(h.x,g.offset.x),nn(h.y,g.offset.y))
      }
      return h
    }
    applyTransform(d,h=!1,p) {
      const m=p||Jt();
      Ye(m,d);
      for(let g=0; g<this.path.length; g++) {
        const b=this.path[g];
        !h&&b.options.layoutScroll&&b.scroll&&b!==b.root&&(nn(m.x,-b.scroll.offset.x),nn(m.y,-b.scroll.offset.y)),wi(b.latestValues)&&Er(m,b.latestValues,b.layout?.layoutBox)
      }
      return wi(this.latestValues)&&Er(m,this.latestValues,this.layout?.layoutBox),m
    }
    removeTransform(d) {
      const h=Jt();
      Ye(h,d);
      for(let p=0; p<this.path.length; p++) {
        const m=this.path[p];
        if(!wi(m.latestValues))continue;
        let g;
        m.instance&&(rf(m.latestValues)&&m.updateSnapshot(),g=Jt(),Ye(g,m.measurePageBox())),dg(h,m.latestValues,m.snapshot?.layoutBox,g)
      }
      return wi(this.latestValues)&&dg(h,this.latestValues),h
    }
    setTargetDelta(d) {
      this.targetDelta=d,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0
    }
    setOptions(d) {
      this.options= {
        ...this.options,...d,crossfade:d.crossfade!==void 0?d.crossfade:!0
      }
    }
    clearMeasurements() {
      this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==le.timestamp&&this.relativeParent.resolveTargetDelta(!0)
    }
    resolveTargetDelta(d=!1) {
      const h=this.getLead();
      this.isProjectionDirty||(this.isProjectionDirty=h.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=h.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=h.isSharedProjectionDirty);
      const p=!!this.resumingFrom||this!==h;
      if(!(d||p&&this.isSharedProjectionDirty||this.isProjectionDirty||this.parent?.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;
      const {
        layout:g,layoutId:b
      }
      =this.options;
      if(!this.layout||!(g||b))return;
      this.resolvedRelativeTargetAt=le.timestamp;
      const S=this.getClosestProjectingParent();
      S&&this.linkedParentVersion!==S.layoutVersion&&!S.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&S&&S.layout?this.createRelativeTarget(S,this.layout.layoutBox,S.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=Jt(),this.targetWithTransforms=Jt()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),A2(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):Ye(this.target,this.layout.layoutBox),Uv(this.target,this.targetDelta)):Ye(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&S&&!!S.resumingFrom==!!this.resumingFrom&&!S.options.layoutScroll&&S.target&&this.animationProgress!==1?this.createRelativeTarget(S,this.target,S.target):this.relativeParent=this.relativeTarget=void 0))
    }
    getClosestProjectingParent() {
      if(!(!this.parent||rf(this.parent.latestValues)||jv(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()
    }
    isProjecting() {
      return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)
    }
    createRelativeTarget(d,h,p) {
      this.relativeParent=d,this.linkedParentVersion=d.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=Jt(),this.relativeTargetOrigin=Jt(),kr(this.relativeTargetOrigin,h,p,this.options.layoutAnchor||void 0),Ye(this.relativeTarget,this.relativeTargetOrigin)
    }
    removeRelativeTarget() {
      this.relativeParent=this.relativeTarget=void 0
    }
    calcProjection() {
      const d=this.getLead(),h=!!this.resumingFrom||this!==d;
      let p=!0;
      if((this.isProjectionDirty||this.parent?.isProjectionDirty)&&(p=!1),h&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(p=!1),this.resolvedRelativeTargetAt===le.timestamp&&(p=!1),p)return;
      const {
        layout:m,layoutId:g
      }
      =this.options;
      if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(m||g))return;
      Ye(this.layoutCorrected,this.layout.layoutBox);
      const b=this.treeScale.x,S=this.treeScale.y;
      WE(this.layoutCorrected,this.treeScale,this.path,h),d.layout&&!d.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(d.target=d.layout.layoutBox,d.targetWithTransforms=Jt());
      const {
        target:T
      }
      =d;
      if(!T) {
        this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());
        return
      }
      !this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(lg(this.prevProjectionDelta.x,this.projectionDelta.x),lg(this.prevProjectionDelta.y,this.projectionDelta.y)),Ns(this.projectionDelta,this.layoutCorrected,T,this.latestValues),(this.treeScale.x!==b||this.treeScale.y!==S||!gg(this.projectionDelta.x,this.prevProjectionDelta.x)||!gg(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",T))
    }
    hide() {
      this.isVisible=!1
    }
    show() {
      this.isVisible=!0
    }
    scheduleRender(d=!0) {
      if(this.options.visualElement?.scheduleRender(),d) {
        const h=this.getStack();
        h&&h.scheduleRender()
      }
      this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)
    }
    createProjectionDeltas() {
      this.prevProjectionDelta=xa(),this.projectionDelta=xa(),this.projectionDeltaWithTransform=xa()
    }
    setAnimationOrigin(d,h=!1,p) {
      const m=this.snapshot,g=m?m.latestValues:{},b= {
        ...this.latestValues
      },S=xa();
      (!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!h;
      const T=Jt(),w=m?m.source:void 0,M=this.layout?this.layout.source:void 0,C=w!==M,_=this.getStack(),B=!_||_.members.length<=1,H=!!(C&&!B&&this.options.crossfade===!0&&!this.path.some(I2));
      this.animationProgress=0;
      let $;
      const Y=p?.interpolateProjection(d);
      this.mixTargetDelta=X=> {
        const I=X/1e3,z=Y?.(I);
        z?(S.x.translate=z.x,S.x.scale=_t(d.x.scale,1,I),S.x.origin=d.x.origin,S.x.originPoint=d.x.originPoint,S.y.translate=z.y,S.y.scale=_t(d.y.scale,1,I),S.y.origin=d.y.origin,S.y.originPoint=d.y.originPoint):(wg(S.x,d.x,I),wg(S.y,d.y,I)),this.setTargetDelta(S),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(kr(T,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),W2(this.relativeTarget,this.relativeTargetOrigin,T,I),$&&R2(this.relativeTarget,$)&&(this.isProjectionDirty=!1),$||($=Jt()),Ye($,this.relativeTarget)),C&&(this.animationValues=b,O2(b,g,this.latestValues,I,H,B)),z&&z.rotate!==void 0&&(this.animationValues||(this.animationValues=b),this.animationValues.pathRotation=z.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=I
      },this.mixTargetDelta(this.options.layoutRoot?1e3:0)
    }
    startAnimation(d) {
      this.notifyListeners("animationStart"),this.currentAnimation?.stop(),this.resumingFrom?.currentAnimation?.stop(),this.pendingAnimation&&(ti(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=Nt.update(()=> {
        Rr.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=Aa(0)),this.motionValue.jump(0,!1),this.currentAnimation=_2(this.motionValue,[0,1e3], {
          ...d,velocity:0,isSync:!0,onUpdate:h=> {
            this.mixTargetDelta(h),d.onUpdate&&d.onUpdate(h)
          },onComplete:()=> {
            d.onComplete&&d.onComplete(),this.completeAnimation()
          }
        }),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0
      })
    }
    completeAnimation() {
      this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);
      const d=this.getStack();
      d&&d.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")
    }
    finishAnimation() {
      this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(B2),this.currentAnimation.stop()),this.completeAnimation()
    }
    applyTransformsToTarget() {
      const d=this.getLead();
      let {
        targetWithTransforms:h,target:p,layout:m,latestValues:g
      }
      =d;
      if(!(!h||!p||!m)) {
        if(this!==d&&this.layout&&m&&Iv(this.options.animationType,this.layout.layoutBox,m.layoutBox)) {
          p=this.target||Jt();
          const b=me(this.layout.layoutBox.x);
          p.x.min=d.target.x.min,p.x.max=p.x.min+b;
          const S=me(this.layout.layoutBox.y);
          p.y.min=d.target.y.min,p.y.max=p.y.min+S
        }
        Ye(h,p),Er(h,g),Ns(this.projectionDeltaWithTransform,this.layoutCorrected,h,g)
      }
    }
    registerSharedNode(d,h) {
      this.sharedNodes.has(d)||this.sharedNodes.set(d,new L2),this.sharedNodes.get(d).add(h);
      const m=h.options.initialPromotionConfig;
      h.promote( {
        transition:m?m.transition:void 0,preserveFollowOpacity:m&&m.shouldPreserveFollowOpacity?m.shouldPreserveFollowOpacity(h):void 0
      })
    }
    isLead() {
      const d=this.getStack();
      return d?d.lead===this:!0
    }
    getLead() {
      const {
        layoutId:d
      }
      =this.options;
      return d?this.getStack()?.lead||this:this
    }
    getPrevLead() {
      const {
        layoutId:d
      }
      =this.options;
      return d?this.getStack()?.prevLead:void 0
    }
    getStack() {
      const {
        layoutId:d
      }
      =this.options;
      if(d)return this.root.sharedNodes.get(d)
    }
    promote( {
      needsReset:d,transition:h,preserveFollowOpacity:p
    }
    ={}) {
      const m=this.getStack();
      m&&m.promote(this,p),d&&(this.projectionDelta=void 0,this.needsReset=!0),h&&this.setOptions( {
        transition:h
      })
    }
    relegate() {
      const d=this.getStack();
      return d?d.relegate(this):!1
    }
    resetSkewAndRotation() {
      const {
        visualElement:d
      }
      =this.options;
      if(!d)return;
      let h=!1;
      const {
        latestValues:p
      }
      =d;
      if((p.z||p.rotate||p.rotateX||p.rotateY||p.rotateZ||p.skewX||p.skewY)&&(h=!0),!h)return;
      const m={};
      p.z&&Rc("z",d,m,this.animationValues);
      for(let g=0; g<Mc.length; g++)Rc(`rotate${Mc[g]}`,d,m,this.animationValues),Rc(`skew${Mc[g]}`,d,m,this.animationValues);
      d.render();
      for(const g in m)d.setStaticValue(g,m[g]),this.animationValues&&(this.animationValues[g]=m[g]);
      d.scheduleRender()
    }
    applyProjectionStyles(d,h) {
      if(!this.instance||this.isSVG)return;
      if(!this.isVisible) {
        d.visibility="hidden";
        return
      }
      const p=this.getTransformTemplate();
      if(this.needsReset) {
        this.needsReset=!1,d.visibility="",d.opacity="",d.pointerEvents=Mr(h?.pointerEvents)||"",d.transform=p?p(this.latestValues,""):"none";
        return
      }
      const m=this.getLead();
      if(!this.projectionDelta||!this.layout||!m.target) {
        this.options.layoutId&&(d.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,d.pointerEvents=Mr(h?.pointerEvents)||""),this.hasProjected&&!wi(this.latestValues)&&(d.transform=p?p({},""):"none",this.hasProjected=!1);
        return
      }
      d.visibility="";
      const g=m.animationValues||m.latestValues;
      this.applyTransformsToTarget();
      let b=C2(this.projectionDeltaWithTransform,this.treeScale,g);
      p&&(b=p(g,b)),d.transform=b;
      const {
        x:S,y:T
      }
      =this.projectionDelta;
      d.transformOrigin=`${S.origin*100}% ${T.origin*100}% 0`,m.animationValues?d.opacity=m===this?g.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:g.opacityExit:d.opacity=m===this?g.opacity!==void 0?g.opacity:"":g.opacityExit!==void 0?g.opacityExit:0;
      for(const w in uf) {
        if(g[w]===void 0)continue;
        const {
          correct:M,applyTo:C,isCSSVariable:_
        }
        =uf[w],B=b==="none"?g[w]:M(g[w],m);
        if(C) {
          const H=C.length;
          for(let $=0; $<H; $++)d[C[$]]=B
        } else _?this.options.visualElement.renderState.vars[w]=B:d[w]=B
      }
      this.options.layoutId&&(d.pointerEvents=m===this?Mr(h?.pointerEvents)||"":"none")
    }
    clearSnapshot() {
      this.resumeFrom=this.snapshot=void 0
    }
    resetTree() {
      this.root.nodes.forEach(d=>d.currentAnimation?.stop()),this.root.nodes.forEach(xg),this.root.sharedNodes.clear()
    }
  }
}
function H2(n) {
  n.updateLayout()
}
function q2(n) {
  const i=n.resumeFrom?.snapshot||n.snapshot;
  if(n.isLead()&&n.layout&&i&&n.hasListeners("didUpdate")) {
    const {
      layoutBox:l,measuredBox:r
    }
    =n.layout, {
      animationType:u
    }
    =n.options,f=i.source!==n.layout.source;
    if(u==="size")en(g=> {
      const b=f?i.measuredBox[g]:i.layoutBox[g],S=me(b);
      b.min=l[g].min,b.max=b.min+S
    });
    else if(u==="x"||u==="y") {
      const g=u==="x"?"y":"x";
      cf(f?i.measuredBox[g]:i.layoutBox[g],l[g])
    } else Iv(u,i.layoutBox,l)&&en(g=> {
      const b=f?i.measuredBox[g]:i.layoutBox[g],S=me(l[g]);
      b.max=b.min+S,n.relativeTarget&&!n.currentAnimation&&(n.isProjectionDirty=!0,n.relativeTarget[g].max=n.relativeTarget[g].min+S)
    });
    const d=xa();
    Ns(d,l,i.layoutBox);
    const h=xa();
    f?Ns(h,n.applyTransform(r,!0),i.measuredBox):Ns(h,l,i.layoutBox);
    const p=!Kv(d);
    let m=!1;
    if(!n.resumeFrom) {
      const g=n.getClosestProjectingParent();
      if(g&&!g.resumeFrom) {
        const {
          snapshot:b,layout:S
        }
        =g;
        if(b&&S) {
          const T=n.options.layoutAnchor||void 0,w=Jt();
          kr(w,i.layoutBox,b.layoutBox,T);
          const M=Jt();
          kr(M,l,S.layoutBox,T),Zv(w,M)||(m=!0),g.options.layoutRoot&&(n.relativeTarget=M,n.relativeTargetOrigin=w,n.relativeParent=g)
        }
      }
    }
    n.notifyListeners("didUpdate", {
      layout:l,snapshot:i,delta:h,layoutDelta:d,hasLayoutChanged:p,hasRelativeLayoutChanged:m
    })
  } else if(n.isLead()) {
    const {
      onExitComplete:l
    }
    =n.options;
    l&&l()
  }
  n.options.transition=void 0
}
function G2(n) {
  n.parent&&(n.isProjecting()||(n.isProjectionDirty=n.parent.isProjectionDirty),n.isSharedProjectionDirty||(n.isSharedProjectionDirty=!!(n.isProjectionDirty||n.parent.isProjectionDirty||n.parent.isSharedProjectionDirty)),n.isTransformDirty||(n.isTransformDirty=n.parent.isTransformDirty))
}
function P2(n) {
  n.isProjectionDirty=n.isSharedProjectionDirty=n.isTransformDirty=!1
}
function Y2(n) {
  n.clearSnapshot()
}
function xg(n) {
  n.clearMeasurements()
}
function $2(n) {
  n.isLayoutDirty=!0,n.updateLayout()
}
function Tg(n) {
  n.isLayoutDirty=!1
}
function X2(n) {
  n.isAnimationBlocked&&n.layout&&!n.isLayoutDirty&&(n.snapshot=n.layout,n.isLayoutDirty=!0)
}
function Q2(n) {
  const {
    visualElement:i
  }
  =n.options;
  i&&i.getProps().onBeforeLayoutMeasure&&i.notify("BeforeLayoutMeasure"),n.resetTransform()
}
function Ag(n) {
  n.finishAnimation(),n.targetDelta=n.relativeTarget=n.target=void 0,n.isProjectionDirty=!0
}
function K2(n) {
  n.resolveTargetDelta()
}
function Z2(n) {
  n.calcProjection()
}
function F2(n) {
  n.resetSkewAndRotation()
}
function J2(n) {
  n.removeLeadSnapshot()
}
function wg(n,i,l) {
  n.translate=_t(i.translate,0,l),n.scale=_t(i.scale,1,l),n.origin=i.origin,n.originPoint=i.originPoint
}
function Eg(n,i,l,r) {
  n.min=_t(i.min,l.min,r),n.max=_t(i.max,l.max,r)
}
function W2(n,i,l,r) {
  Eg(n.x,i.x,l.x,r),Eg(n.y,i.y,l.y,r)
}
function I2(n) {
  return n.animationValues&&n.animationValues.opacityExit!==void 0
}
const tM= {
  duration:.45,ease:[.4,0,.1,1]
},Mg=n=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(n),Rg=Mg("applewebkit/")&&!Mg("chrome/")?Math.round:He;
function Cg(n) {
  n.min=Rg(n.min),n.max=Rg(n.max)
}
function eM(n) {
  Cg(n.x),Cg(n.y)
}
function Iv(n,i,l) {
  return n==="position"||n==="preserve-aspect"&&!T2(yg(i),yg(l),.2)
}
function nM(n) {
  return n!==n.root&&n.scroll?.wasRoot
}
const iM=Wv( {
  attachResizeListener:(n,i)=>Gs(n,"resize",i),measureScroll:()=>( {
    x:document.documentElement.scrollLeft||document.body?.scrollLeft||0,y:document.documentElement.scrollTop||document.body?.scrollTop||0
  }),checkIsScrollRoot:()=>!0
}),Cc= {
  current:void 0
},tb=Wv( {
  measureScroll:n=>( {
    x:n.scrollLeft,y:n.scrollTop
  }),defaultParent:()=> {
    if(!Cc.current) {
      const n=new iM({});
      n.mount(window),n.setOptions( {
        layoutScroll:!0
      }),Cc.current=n
    }
    return Cc.current
  },resetTransform:(n,i)=> {
    n.style.transform=i!==void 0?i:"none"
  },checkIsScrollRoot:n=>window.getComputedStyle(n).position==="fixed"
}),Zf=U.createContext( {
  transformPagePoint:n=>n,isStatic:!1,reducedMotion:"never"
});
function Dg(n,i) {
  if(typeof n=="function")return n(i);
  n!=null&&(n.current=i)
}
function aM(...n) {
  return i=> {
    let l=!1;
    const r=n.map(u=> {
      const f=Dg(u,i);
      return!l&&typeof f=="function"&&(l=!0),f
    });
    if(l)return()=> {
      for(let u=0; u<r.length; u++) {
        const f=r[u];
        typeof f=="function"?f():Dg(n[u],null)
      }
    }
  }
}
function sM(...n) {
  return U.useCallback(aM(...n),n)
}
class lM extends U.Component {
  getSnapshotBeforeUpdate(i) {
    const l=this.props.childRef.current;
    if(Sr(l)&&i.isPresent&&!this.props.isPresent&&this.props.pop!==!1) {
      const r=l.offsetParent,u=Sr(r)&&r.offsetWidth||0,f=Sr(r)&&r.offsetHeight||0,d=getComputedStyle(l),h=this.props.sizeRef.current;
      h.height=parseFloat(d.height),h.width=parseFloat(d.width),h.top=l.offsetTop,h.left=l.offsetLeft,h.right=u-h.width-h.left,h.bottom=f-h.height-h.top,h.direction=d.direction
    }
    return null
  }
  componentDidUpdate(){}render() {
    return this.props.children
  }
}
function rM( {
  children:n,isPresent:i,anchorX:l,anchorY:r,root:u,pop:f
}) {
  const d=U.useId(),h=U.useRef(null),p=U.useRef( {
    width:0,height:0,top:0,left:0,right:0,bottom:0,direction:"ltr"
  }), {
    nonce:m
  }
  =U.useContext(Zf),g=n.props?.ref??n?.ref,b=sM(h,g);
  return U.useInsertionEffect(()=> {
    const {
      width:S,height:T,top:w,left:M,right:C,bottom:_,direction:B
    }
    =p.current;
    if(i||f===!1||!h.current||!S||!T)return;
    const H=B==="rtl",$=l==="left"?H?`right: ${C}`:`left: ${M}`:H?`left: ${M}`:`right: ${C}`,Y=r==="bottom"?`bottom: ${_}`:`top: ${w}`;
    h.current.dataset.motionPopId=d;
    const X=document.createElement("style");
    m&&(X.nonce=m);
    const I=u??document.head;
    return I.appendChild(X),X.sheet&&X.sheet.insertRule(`
          [data-motion-pop-id="${d}"] {
            position: absolute !important;
            width: ${S}px !important;
            height: ${T}px !important;
            ${$}px !important;
            ${Y}px !important;
          }
        `),()=> {
      h.current?.removeAttribute("data-motion-pop-id"),I.contains(X)&&I.removeChild(X)
    }
  },[i]),L.jsx(lM, {
    isPresent:i,childRef:h,sizeRef:p,pop:f,children:f===!1?n:U.cloneElement(n, {
      ref:b
    })
  })
}
const oM=( {
  children:n,initial:i,isPresent:l,onExitComplete:r,custom:u,presenceAffectsLayout:f,mode:d,anchorX:h,anchorY:p,root:m
})=> {
  const g=Af(uM),b=U.useId(),S=U.useRef(l),T=U.useRef(r);
  wf(()=> {
    S.current=l,T.current=r
  });
  let w=!0,M=U.useMemo(()=>(w=!1, {
    id:b,initial:i,isPresent:l,custom:u,onExitComplete:C=> {
      g.set(C,!0);
      for(const _ of g.values())if(!_)return;
      r&&r()
    },register:C=>(g.set(C,!1),()=> {
      g.delete(C),!S.current&&!g.size&&T.current?.()
    })
  }),[l,g,r]);
  return f&&w&&(M= {
    ...M
  }),U.useMemo(()=> {
    g.forEach((C,_)=>g.set(_,!1))
  },[l]),U.useEffect(()=> {
    !l&&!g.size&&r&&r()
  },[l]),n=L.jsx(rM, {
    pop:d==="popLayout",isPresent:l,anchorX:h,anchorY:p,root:m,children:n
  }),L.jsx(Xr.Provider, {
    value:M,children:n
  })
};
function uM() {
  return new Map
}
function eb(n=!0) {
  const i=U.useContext(Xr);
  if(i===null)return[!0,null];
  const {
    isPresent:l,onExitComplete:r,register:u
  }
  =i,f=U.useId();
  U.useEffect(()=> {
    if(n)return u(f)
  },[n]);
  const d=U.useCallback(()=>n&&r&&r(f),[f,r,n]);
  return!l&&r?[!1,d]:[!0]
}
const dr=n=>n.key||"";
function Og(n) {
  const i=[];
  return U.Children.forEach(n,l=> {
    U.isValidElement(l)&&i.push(l)
  }),i
}
const cM=( {
  children:n,custom:i,initial:l=!0,onExitComplete:r,presenceAffectsLayout:u=!0,mode:f="sync",propagate:d=!1,anchorX:h="left",anchorY:p="top",root:m
})=> {
  const[g,b]=eb(d),S=U.useMemo(()=>Og(n),[n]),T=d&&!g?[]:S.map(dr),w=U.useRef(!0),M=U.useRef(S),C=Af(()=>new Map),_=U.useRef(new Set),[B,H]=U.useState(S),[$,Y]=U.useState(S);
  wf(()=> {
    w.current=!1,M.current=S;
    for(let z=0; z<$.length; z++) {
      const K=dr($[z]);
      T.includes(K)?(C.delete(K),_.current.delete(K)):C.get(K)!==!0&&C.set(K,!1)
    }
  },[$,T.length,T.join("-")]);
  const X=[];
  if(S!==B) {
    let z=[...S];
    for(let K=0; K<$.length; K++) {
      const W=$[K],mt=dr(W);
      T.includes(mt)||(z.splice(K,0,W),X.push(W))
    }
    return f==="wait"&&X.length&&(z=X),Y(Og(z)),H(S),null
  }
  const {
    forceRender:I
  }
  =U.useContext(Tf);
  return L.jsx(L.Fragment, {
    children:$.map(z=> {
      const K=dr(z),W=d&&!g?!1:S===$||T.includes(K),mt=()=> {
        if(_.current.has(K))return;
        if(C.has(K))_.current.add(K),C.set(K,!0);
        else return;
        let ht=!0;
        C.forEach(Lt=> {
          Lt||(ht=!1)
        }),ht&&(I?.(),Y(M.current),d&&b?.(),r&&r())
      };
      return L.jsx(oM, {
        isPresent:W,initial:!w.current||l?void 0:!1,custom:i,presenceAffectsLayout:u,mode:f,root:m,onExitComplete:W?void 0:mt,anchorX:h,anchorY:p,children:z
      },K)
    })
  })
},nb=U.createContext( {
  strict:!1
}),zg= {
  animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]
};
let Vg=!1;
function fM() {
  if(Vg)return;
  const n={};
  for(const i in zg)n[i]= {
    isEnabled:l=>zg[i].some(r=>!!l[r])
  };
  Vv(n),Vg=!0
}
function ib() {
  return fM(),KE()
}
function dM(n) {
  const i=ib();
  for(const l in n)i[l]= {
    ...i[l],...n[l]
  };
  Vv(i)
}
const hM=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);
function Hr(n) {
  return n.startsWith("while")||n.startsWith("drag")&&n!=="draggable"||n.startsWith("layout")||n.startsWith("onTap")||n.startsWith("onPan")||n.startsWith("onLayout")||hM.has(n)
}
let ab=n=>!Hr(n);
function mM(n) {
  typeof n=="function"&&(ab=i=>i.startsWith("on")?!Hr(i):n(i))
}
try {
  mM(require("@emotion/is-prop-valid").default)
} catch{}function pM(n,i,l) {
  const r={};
  for(const u in n)u==="values"&&typeof n.values=="object"||re(n[u])||(ab(u)||l===!0&&Hr(u)||!i&&!Hr(u)||n.draggable&&u.startsWith("onDrag"))&&(r[u]=n[u]);
  return r
}
const Fr=U.createContext({});
function yM(n,i) {
  if(Zr(n)) {
    const {
      initial:l,animate:r
    }
    =n;
    return {
      initial:l===!1||qs(l)?l:void 0,animate:qs(r)?r:void 0
    }
  }
  return n.inherit!==!1?i:{}
}
function gM(n) {
  const {
    initial:i,animate:l
  }
  =yM(n,U.useContext(Fr));
  return U.useMemo(()=>( {
    initial:i,animate:l
  }),[_g(i),_g(l)])
}
function _g(n) {
  return Array.isArray(n)?n.join(" "):n
}
const Ff=()=>( {
  style:{},transform:{},transformOrigin:{},vars:{}
});
function sb(n,i,l) {
  for(const r in i)!re(i[r])&&!kv(r,l)&&(n[r]=i[r])
}
function vM( {
  transformTemplate:n
},i) {
  return U.useMemo(()=> {
    const l=Ff();
    return Qf(l,i,n),Object.assign({},l.vars,l.style)
  },[i])
}
function bM(n,i) {
  const l=n.style||{},r={};
  return sb(r,l,n),Object.assign(r,vM(n,i)),r
}
function SM(n,i) {
  const l={},r=bM(n,i);
  return n.drag&&n.dragListener!==!1&&(l.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout="none",r.touchAction=n.drag===!0?"none":`pan-${n.drag==="x"?"y":"x"}`),n.tabIndex===void 0&&(n.onTap||n.onTapStart||n.whileTap)&&(l.tabIndex=0),l.style=r,l
}
const lb=()=>( {
  ...Ff(),attrs:{}
});
function xM(n,i,l,r) {
  const u=U.useMemo(()=> {
    const f=lb();
    return Hv(f,i,Gv(r),n.transformTemplate,n.style), {
      ...f.attrs,style: {
        ...f.style
      }
    }
  },[i]);
  if(n.style) {
    const f={};
    sb(f,n.style,n),u.style= {
      ...f,...u.style
    }
  }
  return u
}
const TM=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];
function Jf(n) {
  return typeof n!="string"||n.includes("-")?!1:!!(TM.indexOf(n)>-1||/[A-Z]/u.test(n))
}
function AM(n,i,l, {
  latestValues:r
},u,f=!1,d) {
  const p=(d??Jf(n)?xM:SM)(i,r,u,n),m=pM(i,typeof n=="string",f),g=n!==U.Fragment? {
    ...m,...p,ref:l
  }
  :{}, {
    children:b
  }
  =i,S=U.useMemo(()=>re(b)?b.get():b,[b]);
  return U.createElement(n, {
    ...g,children:S
  })
}
function wM( {
  scrapeMotionValuesFromProps:n,createRenderState:i
},l,r,u) {
  return {
    latestValues:EM(l,r,u,n),renderState:i()
  }
}
function EM(n,i,l,r) {
  const u={},f=r(n,{});
  for(const S in f)u[S]=Mr(f[S]);
  let {
    initial:d,animate:h
  }
  =n;
  const p=Zr(n),m=Ov(n);
  i&&m&&!p&&n.inherit!==!1&&(d===void 0&&(d=i.initial),h===void 0&&(h=i.animate));
  let g=l?l.initial===!1:!1;
  g=g||d===!1;
  const b=g?h:d;
  if(b&&typeof b!="boolean"&&!Kr(b)) {
    const S=Array.isArray(b)?b:[b];
    for(let T=0; T<S.length; T++) {
      const w=kf(n,S[T]);
      if(w) {
        const {
          transitionEnd:M,transition:C,..._
        }
        =w;
        for(const B in _) {
          let H=_[B];
          if(Array.isArray(H)) {
            const $=g?H.length-1:0;
            H=H[$]
          }
          H!==null&&(u[B]=H)
        }
        for(const B in M)u[B]=M[B]
      }
    }
  }
  return u
}
const rb=n=>(i,l)=> {
  const r=U.useContext(Fr),u=U.useContext(Xr),f=()=>wM(n,i,r,u);
  return l?f():Af(f)
},MM=rb( {
  scrapeMotionValuesFromProps:Kf,createRenderState:Ff
}),RM=rb( {
  scrapeMotionValuesFromProps:Pv,createRenderState:lb
}),CM=Symbol.for("motionComponentSymbol");
function DM(n,i,l) {
  const r=U.useRef(l);
  U.useInsertionEffect(()=> {
    r.current=l
  });
  const u=U.useRef(null);
  return U.useCallback(f=> {
    f&&n.onMount?.(f),i&&(f?i.mount(f):i.unmount());
    const d=r.current;
    if(typeof d=="function")if(f) {
      const h=d(f);
      typeof h=="function"&&(u.current=h)
    } else u.current?(u.current(),u.current=null):d(f);
    else d&&(d.current=f)
  },[i])
}
const ob=U.createContext({});
function va(n) {
  return n&&typeof n=="object"&&Object.prototype.hasOwnProperty.call(n,"current")
}
function OM(n,i,l,r,u,f) {
  const {
    visualElement:d
  }
  =U.useContext(Fr),h=U.useContext(nb),p=U.useContext(Xr),m=U.useContext(Zf),g=m.reducedMotion,b=m.skipAnimations,S=U.useRef(null),T=U.useRef(!1);
  r=r||h.renderer,!S.current&&r&&(S.current=r(n, {
    visualState:i,parent:d,props:l,presenceContext:p,blockInitialAnimation:p?p.initial===!1:!1,reducedMotionConfig:g,skipAnimations:b,isSVG:f
  }),T.current&&S.current&&(S.current.manuallyAnimateOnMount=!0));
  const w=S.current,M=U.useContext(ob);
  w&&!w.projection&&u&&(w.type==="html"||w.type==="svg")&&zM(S.current,l,u,M);
  const C=U.useRef(!1);
  U.useInsertionEffect(()=> {
    w&&C.current&&w.update(l,p)
  });
  const _=l[vv],B=U.useRef(!!_&&typeof window<"u"&&!window.MotionHandoffIsComplete?.(_)&&window.MotionHasOptimisedAnimation?.(_));
  return wf(()=> {
    T.current=!0,w&&(C.current=!0,window.MotionIsMounted=!0,w.updateFeatures(),w.scheduleRenderMicrotask(),B.current&&w.animationState&&w.animationState.animateChanges())
  }),U.useEffect(()=> {
    w&&(!B.current&&w.animationState&&w.animationState.animateChanges(),B.current&&(queueMicrotask(()=> {
      window.MotionHandoffMarkAsComplete?.(_)
    }),B.current=!1),w.enteringChildren=void 0)
  }),w
}
function zM(n,i,l,r) {
  const {
    layoutId:u,layout:f,drag:d,dragConstraints:h,layoutScroll:p,layoutRoot:m,layoutAnchor:g,layoutCrossfade:b
  }
  =i;
  n.projection=new l(n.latestValues,i["data-framer-portal-id"]?void 0:ub(n.parent)),n.projection.setOptions( {
    layoutId:u,layout:f,alwaysMeasureLayout:!!d||h&&va(h),visualElement:n,animationType:typeof f=="string"?f:"both",initialPromotionConfig:r,crossfade:b,layoutScroll:p,layoutRoot:m,layoutAnchor:g
  })
}
function ub(n) {
  if(n)return n.options.allowProjection!==!1?n.projection:ub(n.parent)
}
function Dc(n, {
  forwardMotionProps:i=!1,type:l
}
={},r,u) {
  r&&dM(r);
  const f=l?l==="svg":Jf(n),d=f?RM:MM;
  function h(m,g) {
    let b;
    const S= {
      ...U.useContext(Zf),...m,layoutId:VM(m)
    }, {
      isStatic:T
    }
    =S,w=gM(m),M=d(m,T);
    if(!T&&typeof window<"u") {
      _M();
      const C=NM(S);
      b=C.MeasureLayout,w.visualElement=OM(n,M,S,u,C.ProjectionNode,f)
    }
    return L.jsxs(Fr.Provider, {
      value:w,children:[b&&w.visualElement?L.jsx(b, {
        visualElement:w.visualElement,...S
      }):null,AM(n,m,DM(M,w.visualElement,g),M,T,i,f)]
    })
  }
  h.displayName=`motion.${typeof n=="string"?n:`create(${n.displayName??n.name??""})`}`;
  const p=U.forwardRef(h);
  return p[CM]=n,p
}
function VM( {
  layoutId:n
}) {
  const i=U.useContext(Tf).id;
  return i&&n!==void 0?i+"-"+n:n
}
function _M(n,i) {
  U.useContext(nb).strict
}
function NM(n) {
  const i=ib(), {
    drag:l,layout:r
  }
  =i;
  if(!l&&!r)return{};
  const u= {
    ...l,...r
  };
  return {
    MeasureLayout:l?.isEnabled(n)||r?.isEnabled(n)?u.MeasureLayout:void 0,ProjectionNode:u.ProjectionNode
  }
}
function jM(n,i) {
  if(typeof Proxy>"u")return Dc;
  const l=new Map,r=(f,d)=>Dc(f,d,n,i),u=(f,d)=>r(f,d);
  return new Proxy(u, {
    get:(f,d)=>d==="create"?r:(l.has(d)||l.set(d,Dc(d,void 0,n,i)),l.get(d))
  })
}
const UM=(n,i)=>i.isSVG??Jf(n)?new f2(i):new s2(i, {
  allowProjection:n!==U.Fragment
});
class LM extends ei {
  constructor(i) {
    super(i),i.animationState||(i.animationState=y2(i))
  }
  updateAnimationControlsSubscription() {
    const {
      animate:i
    }
    =this.node.getProps();
    Kr(i)&&(this.unmountControls=i.subscribe(this.node))
  }
  mount() {
    this.updateAnimationControlsSubscription()
  }
  update() {
    const {
      animate:i
    }
    =this.node.getProps(), {
      animate:l
    }
    =this.node.prevProps||{};
    i!==l&&this.updateAnimationControlsSubscription()
  }
  unmount() {
    this.node.animationState.reset(),this.unmountControls?.()
  }
}
let BM=0;
class kM extends ei {
  constructor() {
    super(...arguments),this.id=BM++,this.isExitComplete=!1
  }
  update() {
    if(!this.node.presenceContext)return;
    const {
      isPresent:i,onExitComplete:l
    }
    =this.node.presenceContext, {
      isPresent:r
    }
    =this.node.prevPresenceContext||{};
    if(!this.node.animationState||i===r)return;
    if(i&&r===!1) {
      if(this.isExitComplete) {
        const {
          initial:f,custom:d
        }
        =this.node.getProps();
        if(typeof f=="string"||typeof f=="object"&&f!==null&&!Array.isArray(f)) {
          const h=Ci(this.node,f,d);
          if(h) {
            const {
              transition:p,transitionEnd:m,...g
            }
            =h;
            for(const b in g)this.node.getValue(b)?.jump(g[b])
          }
        }
        this.node.animationState.reset(),this.node.animationState.animateChanges()
      } else this.node.animationState.setActive("exit",!1);
      this.isExitComplete=!1;
      return
    }
    const u=this.node.animationState.setActive("exit",!i);
    l&&!i&&u.then(()=> {
      this.isExitComplete=!0,l(this.id)
    })
  }
  mount() {
    const {
      register:i,onExitComplete:l
    }
    =this.node.presenceContext||{};
    l&&l(this.id),i&&(this.unmount=i(this.id))
  }
  unmount(){}
}
const HM= {
  animation: {
    Feature:LM
  },exit: {
    Feature:kM
  }
};
function Qs(n) {
  return {
    point: {
      x:n.pageX,y:n.pageY
    }
  }
}
const qM=n=>i=>Pf(i)&&n(i,Qs(i));
function js(n,i,l,r) {
  return Gs(n,i,qM(l),r)
}
const cb=( {
  current:n
})=>n?n.ownerDocument.defaultView:null,Ng=(n,i)=>Math.abs(n-i);
function GM(n,i) {
  const l=Ng(n.x,i.x),r=Ng(n.y,i.y);
  return Math.sqrt(l**2+r**2)
}
const jg=new Set(["auto","scroll"]);
class fb {
  constructor(i,l, {
    transformPagePoint:r,contextWindow:u=window,dragSnapToOrigin:f=!1,distanceThreshold:d=3,element:h
  }
  ={}) {
    if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=w=> {
      this.handleScroll(w.target)
    },this.onWindowScroll=()=> {
      this.handleScroll(window)
    },this.updatePoint=()=> {
      if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;
      this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=hr(this.lastRawMoveEventInfo,this.transformPagePoint));
      const w=Oc(this.lastMoveEventInfo,this.history),M=this.startEvent!==null,C=GM(w.offset, {
        x:0,y:0
      })>=this.distanceThreshold;
      if(!M&&!C)return;
      const {
        point:_
      }
      =w, {
        timestamp:B
      }
      =le;
      this.history.push( {
        ..._,timestamp:B
      });
      const {
        onStart:H,onMove:$
      }
      =this.handlers;
      M||(H&&H(this.lastMoveEvent,w),this.startEvent=this.lastMoveEvent),$&&$(this.lastMoveEvent,w)
    },this.handlePointerMove=(w,M)=> {
      this.lastMoveEvent=w,this.lastRawMoveEventInfo=M,this.lastMoveEventInfo=hr(M,this.transformPagePoint),Nt.update(this.updatePoint,!0)
    },this.handlePointerUp=(w,M)=> {
      this.end();
      const {
        onEnd:C,onSessionEnd:_,resumeAnimation:B
      }
      =this.handlers;
      if((this.dragSnapToOrigin||!this.startEvent)&&B&&B(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;
      const H=Oc(w.type==="pointercancel"?this.lastMoveEventInfo:hr(M,this.transformPagePoint),this.history);
      this.startEvent&&C&&C(w,H),_&&_(w,H)
    },!Pf(i))return;
    this.dragSnapToOrigin=f,this.handlers=l,this.transformPagePoint=r,this.distanceThreshold=d,this.contextWindow=u||window;
    const p=Qs(i),m=hr(p,this.transformPagePoint), {
      point:g
    }
    =m, {
      timestamp:b
    }
    =le;
    this.history=[ {
      ...g,timestamp:b
    }];
    const {
      onSessionStart:S
    }
    =l;
    S&&S(i,Oc(m,this.history));
    const T= {
      passive:!0,capture:!0
    };
    this.removeListeners=Ys(js(this.contextWindow,"pointermove",this.handlePointerMove,T),js(this.contextWindow,"pointerup",this.handlePointerUp,T),js(this.contextWindow,"pointercancel",this.handlePointerUp,T)),h&&this.startScrollTracking(h)
  }
  startScrollTracking(i) {
    let l=i.parentElement;
    for(; l; ) {
      const r=getComputedStyle(l);
      (jg.has(r.overflowX)||jg.has(r.overflowY))&&this.scrollPositions.set(l, {
        x:l.scrollLeft,y:l.scrollTop
      }),l=l.parentElement
    }
    this.scrollPositions.set(window, {
      x:window.scrollX,y:window.scrollY
    }),window.addEventListener("scroll",this.onElementScroll, {
      capture:!0
    }),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=> {
      window.removeEventListener("scroll",this.onElementScroll, {
        capture:!0
      }),window.removeEventListener("scroll",this.onWindowScroll)
    }
  }
  handleScroll(i) {
    const l=this.scrollPositions.get(i);
    if(!l)return;
    const r=i===window,u=r? {
      x:window.scrollX,y:window.scrollY
    }
    : {
      x:i.scrollLeft,y:i.scrollTop
    },f= {
      x:u.x-l.x,y:u.y-l.y
    };
    f.x===0&&f.y===0||(r?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=f.x,this.lastMoveEventInfo.point.y+=f.y):this.history.length>0&&(this.history[0].x-=f.x,this.history[0].y-=f.y),this.scrollPositions.set(i,u),Nt.update(this.updatePoint,!0))
  }
  updateHandlers(i) {
    this.handlers=i
  }
  end() {
    this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),ti(this.updatePoint)
  }
}
function hr(n,i) {
  return i? {
    point:i(n.point)
  }
  :n
}
function Ug(n,i) {
  return {
    x:n.x-i.x,y:n.y-i.y
  }
}
function Oc( {
  point:n
},i) {
  return {
    point:n,delta:Ug(n,db(i)),offset:Ug(n,PM(i)),velocity:YM(i,.1)
  }
}
function PM(n) {
  return n[0]
}
function db(n) {
  return n[n.length-1]
}
function YM(n,i) {
  if(n.length<2)return {
    x:0,y:0
  };
  let l=n.length-1,r=null;
  const u=db(n);
  for(; l>=0&&(r=n[l],!(u.timestamp-r.timestamp>De(i))); )l--;
  if(!r)return {
    x:0,y:0
  };
  r===n[0]&&n.length>2&&u.timestamp-r.timestamp>De(i)*2&&(r=n[1]);
  const f=ke(u.timestamp-r.timestamp);
  if(f===0)return {
    x:0,y:0
  };
  const d= {
    x:(u.x-r.x)/f,y:(u.y-r.y)/f
  };
  return d.x===1/0&&(d.x=0),d.y===1/0&&(d.y=0),d
}
function $M(n, {
  min:i,max:l
},r) {
  return i!==void 0&&n<i?n=r?_t(i,n,r.min):Math.max(n,i):l!==void 0&&n>l&&(n=r?_t(l,n,r.max):Math.min(n,l)),n
}
function Lg(n,i,l) {
  return {
    min:i!==void 0?n.min+i:void 0,max:l!==void 0?n.max+l-(n.max-n.min):void 0
  }
}
function XM(n, {
  top:i,left:l,bottom:r,right:u
}) {
  return {
    x:Lg(n.x,l,u),y:Lg(n.y,i,r)
  }
}
function Bg(n,i) {
  let l=i.min-n.min,r=i.max-n.max;
  return i.max-i.min<n.max-n.min&&([l,r]=[r,l]), {
    min:l,max:r
  }
}
function QM(n,i) {
  return {
    x:Bg(n.x,i.x),y:Bg(n.y,i.y)
  }
}
function KM(n,i) {
  let l=.5;
  const r=me(n),u=me(i);
  return u>r?l=ks(i.min,i.max-r,n.min):r>u&&(l=ks(n.min,n.max-u,i.min)),sn(0,1,l)
}
function ZM(n,i) {
  const l={};
  return i.min!==void 0&&(l.min=i.min-n.min),i.max!==void 0&&(l.max=i.max-n.min),l
}
const ff=.35;
function FM(n=ff) {
  return n===!1?n=0:n===!0&&(n=ff), {
    x:kg(n,"left","right"),y:kg(n,"top","bottom")
  }
}
function kg(n,i,l) {
  return {
    min:Hg(n,i),max:Hg(n,l)
  }
}
function Hg(n,i) {
  return typeof n=="number"?n:n[i]||0
}
const JM=new WeakMap;
class WM {
  constructor(i) {
    this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint= {
      x:0,y:0
    },this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=Jt(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=i
  }
  start(i, {
    snapToCursor:l=!1,distanceThreshold:r
  }
  ={}) {
    const {
      presenceContext:u
    }
    =this.visualElement;
    if(u&&u.isPresent===!1)return;
    const f=b=> {
      l&&this.snapToCursor(Qs(b).point),this.stopAnimation()
    },d=(b,S)=> {
      const {
        drag:T,dragPropagation:w,onDragStart:M
      }
      =this.getProps();
      if(T&&!w&&(this.openDragLock&&this.openDragLock(),this.openDragLock=wE(T),!this.openDragLock))return;
      this.latestPointerEvent=b,this.latestPanInfo=S,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),en(_=> {
        let B=this.getAxisMotionValue(_).get()||0;
        if(an.test(B)) {
          const {
            projection:H
          }
          =this.visualElement;
          if(H&&H.layout) {
            const $=H.layout.layoutBox[_];
            $&&(B=me($)*(parseFloat(B)/100))
          }
        }
        this.originPoint[_]=B
      }),M&&Nt.update(()=>M(b,S),!1,!0),tf(this.visualElement,"transform");
      const {
        animationState:C
      }
      =this.visualElement;
      C&&C.setActive("whileDrag",!0)
    },h=(b,S)=> {
      this.latestPointerEvent=b,this.latestPanInfo=S;
      const {
        dragPropagation:T,dragDirectionLock:w,onDirectionLock:M,onDrag:C
      }
      =this.getProps();
      if(!T&&!this.openDragLock)return;
      const {
        offset:_
      }
      =S;
      if(w&&this.currentDirection===null) {
        this.currentDirection=tR(_),this.currentDirection!==null&&M&&M(this.currentDirection);
        return
      }
      this.updateAxis("x",S.point,_),this.updateAxis("y",S.point,_),this.visualElement.render(),C&&Nt.update(()=>C(b,S),!1,!0)
    },p=(b,S)=> {
      this.latestPointerEvent=b,this.latestPanInfo=S,this.stop(b,S),this.latestPointerEvent=null,this.latestPanInfo=null
    },m=()=> {
      const {
        dragSnapToOrigin:b
      }
      =this.getProps();
      (b||this.constraints)&&this.startAnimation( {
        x:0,y:0
      })
    }, {
      dragSnapToOrigin:g
    }
    =this.getProps();
    this.panSession=new fb(i, {
      onSessionStart:f,onStart:d,onMove:h,onSessionEnd:p,resumeAnimation:m
    }, {
      transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:g,distanceThreshold:r,contextWindow:cb(this.visualElement),element:this.visualElement.current
    })
  }
  stop(i,l) {
    const r=i||this.latestPointerEvent,u=l||this.latestPanInfo,f=this.isDragging;
    if(this.cancel(),!f||!u||!r)return;
    const {
      velocity:d
    }
    =u;
    this.startAnimation(d);
    const {
      onDragEnd:h
    }
    =this.getProps();
    h&&Nt.postRender(()=>h(r,u))
  }
  cancel() {
    this.isDragging=!1;
    const {
      projection:i,animationState:l
    }
    =this.visualElement;
    i&&(i.isAnimationBlocked=!1),this.endPanSession();
    const {
      dragPropagation:r
    }
    =this.getProps();
    !r&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),l&&l.setActive("whileDrag",!1)
  }
  endPanSession() {
    this.panSession&&this.panSession.end(),this.panSession=void 0
  }
  updateAxis(i,l,r) {
    const {
      drag:u
    }
    =this.getProps();
    if(!r||!mr(i,u,this.currentDirection))return;
    const f=this.getAxisMotionValue(i);
    let d=this.originPoint[i]+r[i];
    this.constraints&&this.constraints[i]&&(d=$M(d,this.constraints[i],this.elastic[i])),f.set(d)
  }
  resolveConstraints() {
    const {
      dragConstraints:i,dragElastic:l
    }
    =this.getProps(),r=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):this.visualElement.projection?.layout,u=this.constraints;
    i&&va(i)?this.constraints||(this.constraints=this.resolveRefConstraints()):i&&r?this.constraints=XM(r.layoutBox,i):this.constraints=!1,this.elastic=FM(l),u!==this.constraints&&!va(i)&&r&&this.constraints&&!this.hasMutatedConstraints&&en(f=> {
      this.constraints!==!1&&this.getAxisMotionValue(f)&&(this.constraints[f]=ZM(r.layoutBox[f],this.constraints[f]))
    })
  }
  resolveRefConstraints() {
    const {
      dragConstraints:i,onMeasureDragConstraints:l
    }
    =this.getProps();
    if(!i||!va(i))return!1;
    const r=i.current, {
      projection:u
    }
    =this.visualElement;
    if(!u||!u.layout)return!1;
    u.root&&(u.root.scroll=void 0,u.root.updateScroll());
    const f=IE(r,u.root,this.visualElement.getTransformPagePoint());
    let d=QM(u.layout.layoutBox,f);
    if(l) {
      const h=l(FE(d));
      this.hasMutatedConstraints=!!h,h&&(d=Nv(h))
    }
    return d
  }
  startAnimation(i) {
    const {
      drag:l,dragMomentum:r,dragElastic:u,dragTransition:f,dragSnapToOrigin:d,onDragTransitionEnd:h
    }
    =this.getProps(),p=this.constraints||{},m=en(g=> {
      if(!mr(g,l,this.currentDirection))return;
      let b=p&&p[g]||{};
      (d===!0||d===g)&&(b= {
        min:0,max:0
      });
      const S=u?200:1e6,T=u?40:1e7,w= {
        type:"inertia",velocity:r?i[g]:0,bounceStiffness:S,bounceDamping:T,timeConstant:750,restDelta:1,restSpeed:10,...f,...b
      };
      return this.startAxisValueAnimation(g,w)
    });
    return Promise.all(m).then(h)
  }
  startAxisValueAnimation(i,l) {
    const r=this.getAxisMotionValue(i);
    return tf(this.visualElement,i),r.start(Bf(i,r,0,l,this.visualElement,!1))
  }
  stopAnimation() {
    en(i=>this.getAxisMotionValue(i).stop())
  }
  getAxisMotionValue(i) {
    const l=`_drag${i.toUpperCase()}`,u=this.visualElement.getProps()[l];
    return u||this.visualElement.getValue(i,this.visualElement.latestValues[i]??0)
  }
  snapToCursor(i) {
    en(l=> {
      const {
        drag:r
      }
      =this.getProps();
      if(!mr(l,r,this.currentDirection))return;
      const {
        projection:u
      }
      =this.visualElement,f=this.getAxisMotionValue(l);
      if(u&&u.layout) {
        const {
          min:d,max:h
        }
        =u.layout.layoutBox[l],p=f.get()||0;
        f.set(i[l]-_t(d,h,.5)+p)
      }
    })
  }
  scalePositionWithinConstraints() {
    if(!this.visualElement.current)return;
    const {
      drag:i,dragConstraints:l
    }
    =this.getProps(), {
      projection:r
    }
    =this.visualElement;
    if(!va(l)||!r||!this.constraints)return;
    this.stopAnimation();
    const u= {
      x:0,y:0
    };
    en(d=> {
      const h=this.getAxisMotionValue(d);
      if(h&&this.constraints!==!1) {
        const p=h.get();
        u[d]=KM( {
          min:p,max:p
        },this.constraints[d])
      }
    });
    const {
      transformTemplate:f
    }
    =this.visualElement.getProps();
    this.visualElement.current.style.transform=f?f({},""):"none",r.root&&r.root.updateScroll(),r.updateLayout(),this.constraints=!1,this.resolveConstraints(),en(d=> {
      if(!mr(d,i,null))return;
      const h=this.getAxisMotionValue(d), {
        min:p,max:m
      }
      =this.constraints[d];
      h.set(_t(p,m,u[d]))
    }),this.visualElement.render()
  }
  addListeners() {
    if(!this.visualElement.current)return;
    JM.set(this.visualElement,this);
    const i=this.visualElement.current,l=js(i,"pointerdown",m=> {
      const {
        drag:g,dragListener:b=!0
      }
      =this.getProps(),S=m.target,T=S!==i&&OE(S);
      g&&b&&!T&&this.start(m)
    });
    let r;
    const u=()=> {
      const {
        dragConstraints:m
      }
      =this.getProps();
      va(m)&&m.current&&(this.constraints=this.resolveRefConstraints(),r||(r=IM(i,m.current,()=>this.scalePositionWithinConstraints())))
    }, {
      projection:f
    }
    =this.visualElement,d=f.addEventListener("measure",u);
    f&&!f.layout&&(f.root&&f.root.updateScroll(),f.updateLayout()),Nt.read(u);
    const h=Gs(window,"resize",()=>this.scalePositionWithinConstraints()),p=f.addEventListener("didUpdate",(( {
      delta:m,hasLayoutChanged:g
    })=> {
      this.isDragging&&g&&(en(b=> {
        const S=this.getAxisMotionValue(b);
        S&&(this.originPoint[b]+=m[b].translate,S.set(S.get()+m[b].translate))
      }),this.visualElement.render())
    }));
    return()=> {
      h(),l(),d(),p&&p(),r&&r()
    }
  }
  getProps() {
    const i=this.visualElement.getProps(), {
      drag:l=!1,dragDirectionLock:r=!1,dragPropagation:u=!1,dragConstraints:f=!1,dragElastic:d=ff,dragMomentum:h=!0
    }
    =i;
    return {
      ...i,drag:l,dragDirectionLock:r,dragPropagation:u,dragConstraints:f,dragElastic:d,dragMomentum:h
    }
  }
}
function qg(n) {
  let i=!0;
  return()=> {
    if(i) {
      i=!1;
      return
    }
    n()
  }
}
function IM(n,i,l) {
  const r=Ky(n,qg(l)),u=Ky(i,qg(l));
  return()=> {
    r(),u()
  }
}
function mr(n,i,l) {
  return(i===!0||i===n)&&(l===null||l===n)
}
function tR(n,i=10) {
  let l=null;
  return Math.abs(n.y)>i?l="y":Math.abs(n.x)>i&&(l="x"),l
}
class eR extends ei {
  constructor(i) {
    super(i),this.removeGroupControls=He,this.removeListeners=He,this.controls=new WM(i)
  }
  mount() {
    const {
      dragControls:i
    }
    =this.node.getProps();
    i&&(this.removeGroupControls=i.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||He
  }
  update() {
    const {
      dragControls:i
    }
    =this.node.getProps(), {
      dragControls:l
    }
    =this.node.prevProps||{};
    i!==l&&(this.removeGroupControls(),i&&(this.removeGroupControls=i.subscribe(this.controls)))
  }
  unmount() {
    this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()
  }
}
const zc=n=>(i,l)=> {
  n&&Nt.update(()=>n(i,l),!1,!0)
};
class nR extends ei {
  constructor() {
    super(...arguments),this.removePointerDownListener=He
  }
  onPointerDown(i) {
    this.session=new fb(i,this.createPanHandlers(), {
      transformPagePoint:this.node.getTransformPagePoint(),contextWindow:cb(this.node)
    })
  }
  createPanHandlers() {
    const {
      onPanSessionStart:i,onPanStart:l,onPan:r,onPanEnd:u
    }
    =this.node.getProps();
    return {
      onSessionStart:zc(i),onStart:zc(l),onMove:zc(r),onEnd:(f,d)=> {
        delete this.session,u&&Nt.postRender(()=>u(f,d))
      }
    }
  }
  mount() {
    this.removePointerDownListener=js(this.node.current,"pointerdown",i=>this.onPointerDown(i))
  }
  update() {
    this.session&&this.session.updateHandlers(this.createPanHandlers())
  }
  unmount() {
    this.removePointerDownListener(),this.session&&this.session.end()
  }
}
let Vc=!1;
class iR extends U.Component {
  componentDidMount() {
    const {
      visualElement:i,layoutGroup:l,switchLayoutGroup:r,layoutId:u
    }
    =this.props, {
      projection:f
    }
    =i;
    f&&(l.group&&l.group.add(f),r&&r.register&&u&&r.register(f),Vc&&f.root.didUpdate(),f.addEventListener("animationComplete",()=> {
      this.safeToRemove()
    }),f.setOptions( {
      ...f.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()
    })),Rr.hasEverUpdated=!0
  }
  getSnapshotBeforeUpdate(i) {
    const {
      layoutDependency:l,visualElement:r,drag:u,isPresent:f
    }
    =this.props, {
      projection:d
    }
    =r;
    return d&&(d.isPresent=f,i.layoutDependency!==l&&d.setOptions( {
      ...d.options,layoutDependency:l
    }),Vc=!0,u||i.layoutDependency!==l||l===void 0||i.isPresent!==f?d.willUpdate():this.safeToRemove(),i.isPresent!==f&&(f?d.promote():d.relegate()||Nt.postRender(()=> {
      const h=d.getStack();
      (!h||!h.members.length)&&this.safeToRemove()
    }))),null
  }
  componentDidUpdate() {
    const {
      visualElement:i,layoutAnchor:l
    }
    =this.props, {
      projection:r
    }
    =i;
    r&&(r.options.layoutAnchor=l,r.root.didUpdate(),Gf.postRender(()=> {
      !r.currentAnimation&&r.isLead()&&this.safeToRemove()
    }))
  }
  componentWillUnmount() {
    const {
      visualElement:i,layoutGroup:l,switchLayoutGroup:r
    }
    =this.props, {
      projection:u
    }
    =i;
    Vc=!0,u&&(u.scheduleCheckAfterUnmount(),l&&l.group&&l.group.remove(u),r&&r.deregister&&r.deregister(u))
  }
  safeToRemove() {
    const {
      safeToRemove:i
    }
    =this.props;
    i&&i()
  }
  render() {
    return null
  }
}
function hb(n) {
  const[i,l]=eb(),r=U.useContext(Tf);
  return L.jsx(iR, {
    ...n,layoutGroup:r,switchLayoutGroup:U.useContext(ob),isPresent:i,safeToRemove:l
  })
}
const aR= {
  pan: {
    Feature:nR
  },drag: {
    Feature:eR,ProjectionNode:tb,MeasureLayout:hb
  }
};
function Gg(n,i,l) {
  const {
    props:r
  }
  =n;
  n.animationState&&r.whileHover&&n.animationState.setActive("whileHover",l==="Start");
  const u="onHover"+l,f=r[u];
  f&&Nt.postRender(()=>f(i,Qs(i)))
}
class sR extends ei {
  mount() {
    const {
      current:i
    }
    =this.node;
    i&&(this.unmount=ME(i,(l,r)=>(Gg(this.node,r,"Start"),u=>Gg(this.node,u,"End"))))
  }
  unmount(){}
}
class lR extends ei {
  constructor() {
    super(...arguments),this.isActive=!1
  }
  onFocus() {
    let i=!1;
    try {
      i=this.node.current.matches(":focus-visible")
    } catch {
      i=!0
    }
    !i||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)
  }
  onBlur() {
    !this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)
  }
  mount() {
    this.unmount=Ys(Gs(this.node.current,"focus",()=>this.onFocus()),Gs(this.node.current,"blur",()=>this.onBlur()))
  }
  unmount(){}
}
function Pg(n,i,l) {
  const {
    props:r
  }
  =n;
  if(n.current instanceof HTMLButtonElement&&n.current.disabled)return;
  n.animationState&&r.whileTap&&n.animationState.setActive("whileTap",l==="Start");
  const u="onTap"+(l==="End"?"":l),f=r[u];
  f&&Nt.postRender(()=>f(i,Qs(i)))
}
class rR extends ei {
  mount() {
    const {
      current:i
    }
    =this.node;
    if(!i)return;
    const {
      globalTapTarget:l,propagate:r
    }
    =this.node.props;
    this.unmount=VE(i,(u,f)=>(Pg(this.node,f,"Start"),(d, {
      success:h
    })=>Pg(this.node,d,h?"End":"Cancel")), {
      useGlobalTarget:l,stopPropagation:r?.tap===!1
    })
  }
  unmount(){}
}
const df=new WeakMap,_c=new WeakMap,oR=n=> {
  const i=df.get(n.target);
  i&&i(n)
},uR=n=> {
  n.forEach(oR)
};
function cR( {
  root:n,...i
}) {
  const l=n||document;
  _c.has(l)||_c.set(l,{});
  const r=_c.get(l),u=JSON.stringify(i);
  return r[u]||(r[u]=new IntersectionObserver(uR, {
    root:n,...i
  })),r[u]
}
function fR(n,i,l) {
  const r=cR(i);
  return df.set(n,l),r.observe(n),()=> {
    df.delete(n),r.unobserve(n)
  }
}
const dR= {
  some:0,all:1
};
class hR extends ei {
  constructor() {
    super(...arguments),this.hasEnteredView=!1,this.isInView=!1
  }
  startObserver() {
    this.stopObserver?.();
    const {
      viewport:i={}
    }
    =this.node.getProps(), {
      root:l,margin:r,amount:u="some",once:f
    }
    =i,d= {
      root:l?l.current:void 0,rootMargin:r,threshold:typeof u=="number"?u:dR[u]
    },h=p=> {
      const {
        isIntersecting:m
      }
      =p;
      if(this.isInView===m||(this.isInView=m,f&&!m&&this.hasEnteredView))return;
      m&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",m);
      const {
        onViewportEnter:g,onViewportLeave:b
      }
      =this.node.getProps(),S=m?g:b;
      S&&S(p)
    };
    this.stopObserver=fR(this.node.current,d,h)
  }
  mount() {
    this.startObserver()
  }
  update() {
    if(typeof IntersectionObserver>"u")return;
    const {
      props:i,prevProps:l
    }
    =this.node;
    ["amount","margin","root"].some(mR(i,l))&&this.startObserver()
  }
  unmount() {
    this.stopObserver?.(),this.hasEnteredView=!1,this.isInView=!1
  }
}
function mR( {
  viewport:n={}
}, {
  viewport:i={}
}
={}) {
  return l=>n[l]!==i[l]
}
const pR= {
  inView: {
    Feature:hR
  },tap: {
    Feature:rR
  },focus: {
    Feature:lR
  },hover: {
    Feature:sR
  }
},yR= {
  layout: {
    ProjectionNode:tb,MeasureLayout:hb
  }
},gR= {
  ...HM,...pR,...aR,...yR
},Di=jM(gR,UM),vR=`
attribute vec2 position;
varying vec2 uv;
void main() {
  uv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`,bR=`
precision mediump float;
varying vec2 uv;
uniform float time;
uniform float intensity;
uniform vec2 resolution;
uniform vec3 baseColor;
uniform vec3 accentColor;

void main() {
  vec2 p = (uv - 0.5) * vec2(resolution.x / resolution.y, 1.0);
  float t = time * 0.055;
  vec2 center = p - vec2(-0.18, 0.05);
  float radiusSquared = dot(center, center);
  float radius = sqrt(radiusSquared);
  float tripleAngleDenominator = radiusSquared * radius + 0.000001;
  float cosThreeAngle = center.x * (center.x * center.x - 3.0 * center.y * center.y) / tripleAngleDenominator;
  float sinThreeAngle = center.y * (3.0 * center.x * center.x - center.y * center.y) / tripleAngleDenominator;
  float radialPhase = radius * 7.4 - sin(radius * 4.2 - t * 0.55) * 0.48 - t;
  float spiralWave = sinThreeAngle * cos(radialPhase) - cosThreeAngle * sin(radialPhase);
  float spiralRibbon = exp(-abs(spiralWave) * 5.8) * smoothstep(0.015, 0.08, radius);
  float drift = sin((p.x + sin(p.y * 3.4 + t) * 0.18) * 2.6 + p.y * 1.45 - t * 0.68);
  float flowingRibbon = exp(-abs(drift) * 9.0);
  float haze = exp(-radius * 1.35) * 0.3;
  float vignette = 1.0 - smoothstep(0.12, 1.05, length(p * vec2(0.75, 1.0)));
  float light = (spiralRibbon * 0.48 + flowingRibbon * 0.18 + haze * 0.16) * vignette * intensity;
  vec3 color = baseColor + accentColor * light;
  gl_FragColor = vec4(color, 1.0);
}
`;
function Yg(n) {
  const i=document.createElement("canvas").getContext("2d");
  if(!i)return[0,0,0];
  i.fillStyle=n;
  const l=i.fillStyle;
  i.fillStyle="#000",i.fillRect(0,0,1,1),i.fillStyle=l,i.fillRect(0,0,1,1);
  const r=i.getImageData(0,0,1,1).data;
  return[r[0]/255,r[1]/255,r[2]/255]
}
function $g(n,i,l) {
  const r=n.createShader(i);
  return r?(n.shaderSource(r,l),n.compileShader(r),n.getShaderParameter(r,n.COMPILE_STATUS)?r:(n.deleteShader(r),null)):null
}
function mb( {
  intensity:n=.2
}) {
  const i=U.useRef(null);
  return U.useEffect(()=> {
    const l=i.current;
    if(!l)return;
    const r=window.matchMedia("(prefers-reduced-motion: reduce)");
    let u=null,f=0,d=0,h=null;
    try {
      u=l.getContext("webgl", {
        alpha:!1,antialias:!1,powerPreference:"low-power"
      })
    } catch {
      u=null
    }
    if(!u) {
      l.classList.add("ambient-shader-fallback");
      return
    }
    const p=$g(u,u.VERTEX_SHADER,vR),m=$g(u,u.FRAGMENT_SHADER,bR);
    if(!p||!m) {
      l.classList.add("ambient-shader-fallback");
      return
    }
    const g=u.createProgram();
    if(!g) {
      l.classList.add("ambient-shader-fallback");
      return
    }
    if(u.attachShader(g,p),u.attachShader(g,m),u.linkProgram(g),!u.getProgramParameter(g,u.LINK_STATUS)) {
      l.classList.add("ambient-shader-fallback");
      return
    }
    const b=u.createBuffer();
    u.bindBuffer(u.ARRAY_BUFFER,b),u.bufferData(u.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),u.STATIC_DRAW),u.useProgram(g);
    const S=u.getAttribLocation(g,"position");
    u.enableVertexAttribArray(S),u.vertexAttribPointer(S,2,u.FLOAT,!1,0,0);
    const T=Yg(`hsl(${getComputedStyle(document.documentElement).getPropertyValue("--background")})`),w=Yg(`hsl(${getComputedStyle(document.documentElement).getPropertyValue("--primary")})`),M= {
      time:u.getUniformLocation(g,"time"),intensity:u.getUniformLocation(g,"intensity"),resolution:u.getUniformLocation(g,"resolution"),baseColor:u.getUniformLocation(g,"baseColor"),accentColor:u.getUniformLocation(g,"accentColor")
    };
    u.uniform1f(M.intensity,n),u.uniform3fv(M.baseColor,T),u.uniform3fv(M.accentColor,w);
    const C=()=> {
      const {
        width:Y,height:X
      }
      =l.getBoundingClientRect();
      if(Y<=0||X<=0)return;
      const I=Math.min(window.devicePixelRatio||1,1.5),z=Math.min(I,1440/Y,1100/X),K=Math.max(1,Math.floor(Y*z)),W=Math.max(1,Math.floor(X*z));
      (l.width!==K||l.height!==W)&&(l.width=K,l.height=W,u?.viewport(0,0,K,W),u?.uniform2f(M.resolution,K,W))
    },_=Y=> {
      d||(d=Y),u?.uniform1f(M.time,r.matches?0:(Y-d)/1e3),u?.drawArrays(u.TRIANGLES,0,6)
    },B=Y=> {
      if(document.hidden) {
        f=0;
        return
      }
      _(Y),r.matches||(f=window.requestAnimationFrame(B))
    },H=()=> {
      f&&window.cancelAnimationFrame(f),f=0,r.matches?_(0):document.hidden||(f=window.requestAnimationFrame(B))
    },$=()=> {
      document.hidden?(f&&window.cancelAnimationFrame(f),f=0):H()
    };
    return C(),H(),h=new ResizeObserver(C),h.observe(l),window.addEventListener("resize",C, {
      passive:!0
    }),document.addEventListener("visibilitychange",$),r.addEventListener("change",H),()=> {
      f&&window.cancelAnimationFrame(f),h?.disconnect(),window.removeEventListener("resize",C),document.removeEventListener("visibilitychange",$),r.removeEventListener("change",H),u?.deleteBuffer(b),u?.deleteProgram(g),u?.deleteShader(p),u?.deleteShader(m)
    }
  },[n]),L.jsx("canvas", {
    ref:i,className:"ambient-shader",style: {
      "--ambient-intensity":n
    },"aria-hidden":"true"
  })
}
function SR() {
  const [prog,setProg]=U.useState(()=>loadProgress()),n=Hc.filter(l=>l.category==="beginner"),ns=Hc.filter(l=>l.category==="numberSense"),i=Hc.filter(l=>l.category==="advanced");
  return L.jsxs("div", {
    className:"ambient-scene min-h-[100dvh] text-foreground pb-24",children:[L.jsx(mb, {
      intensity:.4
    }),L.jsxs("div", {
      className:"ambient-content",children:[L.jsxs("header", {
        className:"max-w-5xl mx-auto px-6 py-16 md:py-24",children:[L.jsxs(Di.div, {
          initial: {
            opacity:0,y:15
          },animate: {
            opacity:1,y:0
          },transition: {
            duration:.5,ease:"easeOut"
          },className:"flex items-center gap-4 mb-6",children:[L.jsx("div", {
            className:"h-14 w-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0",children:L.jsx(sA, {
              size:28
            })
          }),L.jsx("h1", {
            className:"text-4xl md:text-5xl font-bold tracking-tight text-foreground",children:"Infinite Practice"
          })]
        }),L.jsx(Di.p, {
          initial: {
            opacity:0,y:15
          },animate: {
            opacity:1,y:0
          },transition: {
            delay:.1,duration:.5,ease:"easeOut"
          },className:"text-muted-foreground text-lg md:text-xl max-w-2xl leading-relaxed",children:"A focused environment for mastering mathematics. Select a module to begin your training session."
        })]
      }),L.jsx(progUI.HomeProgressHUD, {
        progress:prog,setProgress:setProg,allModules:Hc
      }),L.jsxs("main", {
        className:"max-w-5xl mx-auto px-6 space-y-20",children:[L.jsx(Xg, {
          title:"Beginner",modules:n,delay:.2,progress:prog,icon:L.jsx(gA, {
            className:"w-6 h-6 text-amber-500"
          })
        }),L.jsx(Xg, {
          title:"Number Sense",modules:ns,delay:.25,progress:prog,icon:L.jsx(sA, {
            className:"w-6 h-6 text-emerald-400"
          })
        }),L.jsx(Xg, {
          title:"Advanced",modules:i,delay:.3,progress:prog,icon:L.jsx(hA, {
            className:"w-6 h-6 text-primary"
          })
        })]
      })]
    })]
  })
}
function Xg( {
  title:n,modules:i,delay:l,icon:r,progress:p
}) {
  return L.jsxs(Di.section, {
    initial: {
      opacity:0,y:20
    },animate: {
      opacity:1,y:0
    },transition: {
      delay:l,duration:.5,ease:"easeOut"
    },children:[L.jsxs("div", {
      className:"flex items-center gap-3 mb-8",children:[r,L.jsx("h2", {
        className:"text-2xl font-semibold tracking-tight",children:n
      })]
    }),L.jsx("div", {
      className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6",children:i.map(u=>L.jsx(Di.div, {
        whileHover: {
          scale:1.02
        },whileTap: {
          scale:.98
        },className:"h-full",children:L.jsxs(kc, {
          href:`/practice/${u.id}`,className:"group flex flex-col justify-between h-full bg-card border border-border p-6 rounded-2xl hover:border-primary/50 hover:shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background",children:[L.jsx("h3", {
            className:"font-medium text-lg text-card-foreground group-hover:text-primary transition-colors",children:u.label
          }),L.jsx(progUI.ModuleProgressFooter, {
            moduleId:u.id,progress:p
          })]
        })
      },u.id))
    })]
  })
}
function Qg(n,i) {
  if(typeof n=="function")return n(i);
  n!=null&&(n.current=i)
}
function xR(...n) {
  return i=> {
    let l=!1;
    const r=n.map(u=> {
      const f=Qg(u,i);
      return!l&&typeof f=="function"&&(l=!0),f
    });
    if(l)return()=> {
      for(let u=0; u<r.length; u++) {
        const f=r[u];
        typeof f=="function"?f():Qg(n[u],null)
      }
    }
  }
}
function TR(...n) {
  return U.useCallback(xR(...n),n)
}
function AR(n) {
  const i=U.forwardRef((l,r)=> {
    let {
      children:u,...f
    }
    =l,d=null,h=!1;
    const p=[];
    Kg(u)&&typeof pr=="function"&&(u=pr(u._payload)),U.Children.forEach(u,S=> {
      if(DR(S)) {
        h=!0;
        const T=S;
        let w="child"in T.props?T.props.child:T.props.children;
        Kg(w)&&typeof pr=="function"&&(w=pr(w._payload)),d=MR(T,w),p.push(d?.props?.children)
      } else p.push(S)
    }),d?d=U.cloneElement(d,void 0,p):!h&&U.Children.count(u)===1&&U.isValidElement(u)&&(d=u);
    const m=d?CR(d):void 0,g=TR(r,m);
    if(!d) {
      if(u||u===0)throw new Error(h?_R(n):VR(n));
      return u
    }
    const b=RR(f,d.props??{});
    return d.type!==U.Fragment&&(b.ref=r?g:m),U.cloneElement(d,b)
  });
  return i.displayName=`${n}.Slot`,i
}
var wR=AR("Slot"),ER=Symbol.for("radix.slottable"),MR=(n,i)=> {
  if("child"in n.props) {
    const l=n.props.child;
    return U.isValidElement(l)?U.cloneElement(l,void 0,n.props.children(l.props.children)):null
  }
  return U.isValidElement(i)?i:null
};
function RR(n,i) {
  const l= {
    ...i
  };
  for(const r in i) {
    const u=n[r],f=i[r];
    /^on[A-Z]/.test(r)?u&&f?l[r]=(...h)=> {
      const p=f(...h);
      return u(...h),p
    }
    :u&&(l[r]=u):r==="style"?l[r]= {
      ...u,...f
    }
    :r==="className"&&(l[r]=[u,f].filter(Boolean).join(" "))
  }
  return {
    ...n,...l
  }
}
function CR(n) {
  let i=Object.getOwnPropertyDescriptor(n.props,"ref")?.get,l=i&&"isReactWarning"in i&&i.isReactWarning;
  return l?n.ref:(i=Object.getOwnPropertyDescriptor(n,"ref")?.get,l=i&&"isReactWarning"in i&&i.isReactWarning,l?n.props.ref:n.props.ref||n.ref)
}
function DR(n) {
  return U.isValidElement(n)&&typeof n.type=="function"&&"__radixId"in n.type&&n.type.__radixId===ER
}
var OR=Symbol.for("react.lazy");
function Kg(n) {
  return n!=null&&typeof n=="object"&&"$$typeof"in n&&n.$$typeof===OR&&"_payload"in n&&zR(n._payload)
}
function zR(n) {
  return typeof n=="object"&&n!==null&&"then"in n
}
var VR=n=>`${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,_R=n=>`${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,pr=d0[" use ".trim().toString()];
function pb(n) {
  var i,l,r="";
  if(typeof n=="string"||typeof n=="number")r+=n;
  else if(typeof n=="object")if(Array.isArray(n)) {
    var u=n.length;
    for(i=0; i<u; i++)n[i]&&(l=pb(n[i]))&&(r&&(r+=" "),r+=l)
  } else for(l in n)n[l]&&(r&&(r+=" "),r+=l);
  return r
}
function yb() {
  for(var n,i,l=0,r="",u=arguments.length; l<u; l++)(n=arguments[l])&&(i=pb(n))&&(r&&(r+=" "),r+=i);
  return r
}
const Zg=n=>typeof n=="boolean"?`${n}`:n===0?"0":n,Fg=yb,NR=(n,i)=>l=> {
  var r;
  if(i?.variants==null)return Fg(n,l?.class,l?.className);
  const {
    variants:u,defaultVariants:f
  }
  =i,d=Object.keys(u).map(m=> {
    const g=l?.[m],b=f?.[m];
    if(g===null)return null;
    const S=Zg(g)||Zg(b);
    return u[m][S]
  }),h=l&&Object.entries(l).reduce((m,g)=> {
    let[b,S]=g;
    return S===void 0||(m[b]=S),m
  },{}),p=i==null||(r=i.compoundVariants)===null||r===void 0?void 0:r.reduce((m,g)=> {
    let {
      class:b,className:S,...T
    }
    =g;
    return Object.entries(T).every(w=> {
      let[M,C]=w;
      return Array.isArray(C)?C.includes( {
        ...f,...h
      }
      [M]): {
        ...f,...h
      }
      [M]===C
    })?[...m,b,S]:m
  },[]);
  return Fg(n,d,p,l?.class,l?.className)
},jR=(n,i)=> {
  const l=new Array(n.length+i.length);
  for(let r=0; r<n.length; r++)l[r]=n[r];
  for(let r=0; r<i.length; r++)l[n.length+r]=i[r];
  return l
},UR=(n,i)=>( {
  classGroupId:n,validator:i
}),gb=(n=new Map,i=null,l)=>( {
  nextPart:n,validators:i,classGroupId:l
}),qr="-",Jg=[],LR="arbitrary..",BR=n=> {
  const i=HR(n), {
    conflictingClassGroups:l,conflictingClassGroupModifiers:r
  }
  =n;
  return {
    getClassGroupId:d=> {
      if(d.startsWith("[")&&d.endsWith("]"))return kR(d);
      const h=d.split(qr),p=h[0]===""&&h.length>1?1:0;
      return vb(h,p,i)
    },getConflictingClassGroupIds:(d,h)=> {
      if(h) {
        const p=r[d],m=l[d];
        return p?m?jR(m,p):p:m||Jg
      }
      return l[d]||Jg
    }
  }
},vb=(n,i,l)=> {
  if(n.length-i===0)return l.classGroupId;
  const u=n[i],f=l.nextPart.get(u);
  if(f) {
    const m=vb(n,i+1,f);
    if(m)return m
  }
  const d=l.validators;
  if(d===null)return;
  const h=i===0?n.join(qr):n.slice(i).join(qr),p=d.length;
  for(let m=0; m<p; m++) {
    const g=d[m];
    if(g.validator(h))return g.classGroupId
  }
},kR=n=>n.slice(1,-1).indexOf(":")===-1?void 0:(()=> {
  const i=n.slice(1,-1),l=i.indexOf(":"),r=i.slice(0,l);
  return r?LR+r:void 0
})(),HR=n=> {
  const {
    theme:i,classGroups:l
  }
  =n;
  return qR(l,i)
},qR=(n,i)=> {
  const l=gb();
  for(const r in n) {
    const u=n[r];
    Wf(u,l,r,i)
  }
  return l
},Wf=(n,i,l,r)=> {
  const u=n.length;
  for(let f=0; f<u; f++) {
    const d=n[f];
    GR(d,i,l,r)
  }
},GR=(n,i,l,r)=> {
  if(typeof n=="string") {
    PR(n,i,l);
    return
  }
  if(typeof n=="function") {
    YR(n,i,l,r);
    return
  }
  $R(n,i,l,r)
},PR=(n,i,l)=> {
  const r=n===""?i:bb(i,n);
  r.classGroupId=l
},YR=(n,i,l,r)=> {
  if(XR(n)) {
    Wf(n(r),i,l,r);
    return
  }
  i.validators===null&&(i.validators=[]),i.validators.push(UR(l,n))
},$R=(n,i,l,r)=> {
  const u=Object.entries(n),f=u.length;
  for(let d=0; d<f; d++) {
    const[h,p]=u[d];
    Wf(p,bb(i,h),l,r)
  }
},bb=(n,i)=> {
  let l=n;
  const r=i.split(qr),u=r.length;
  for(let f=0; f<u; f++) {
    const d=r[f];
    let h=l.nextPart.get(d);
    h||(h=gb(),l.nextPart.set(d,h)),l=h
  }
  return l
},XR=n=>"isThemeGetter"in n&&n.isThemeGetter===!0,QR=n=> {
  if(n<1)return {
    get:()=>{},set:()=>{}
  };
  let i=0,l=Object.create(null),r=Object.create(null);
  const u=(f,d)=> {
    l[f]=d,i++,i>n&&(i=0,r=l,l=Object.create(null))
  };
  return {
    get(f) {
      let d=l[f];
      if(d!==void 0)return d;
      if((d=r[f])!==void 0)return u(f,d),d
    },set(f,d) {
      f in l?l[f]=d:u(f,d)
    }
  }
},hf="!",Wg=":",KR=[],Ig=(n,i,l,r,u)=>( {
  modifiers:n,hasImportantModifier:i,baseClassName:l,maybePostfixModifierPosition:r,isExternal:u
}),ZR=n=> {
  const {
    prefix:i,experimentalParseClassName:l
  }
  =n;
  let r=u=> {
    const f=[];
    let d=0,h=0,p=0,m;
    const g=u.length;
    for(let M=0; M<g; M++) {
      const C=u[M];
      if(d===0&&h===0) {
        if(C===Wg) {
          f.push(u.slice(p,M)),p=M+1;
          continue
        }
        if(C==="/") {
          m=M;
          continue
        }
      }
      C==="["?d++:C==="]"?d--:C==="("?h++:C===")"&&h--
    }
    const b=f.length===0?u:u.slice(p);
    let S=b,T=!1;
    b.endsWith(hf)?(S=b.slice(0,-1),T=!0):b.startsWith(hf)&&(S=b.slice(1),T=!0);
    const w=m&&m>p?m-p:void 0;
    return Ig(f,T,S,w)
  };
  if(i) {
    const u=i+Wg,f=r;
    r=d=>d.startsWith(u)?f(d.slice(u.length)):Ig(KR,!1,d,void 0,!0)
  }
  if(l) {
    const u=r;
    r=f=>l( {
      className:f,parseClassName:u
    })
  }
  return r
},FR=n=> {
  const i=new Map;
  return n.orderSensitiveModifiers.forEach((l,r)=> {
    i.set(l,1e6+r)
  }),l=> {
    const r=[];
    let u=[];
    for(let f=0; f<l.length; f++) {
      const d=l[f],h=d[0]==="[",p=i.has(d);
      h||p?(u.length>0&&(u.sort(),r.push(...u),u=[]),r.push(d)):u.push(d)
    }
    return u.length>0&&(u.sort(),r.push(...u)),r
  }
},JR=n=>( {
  cache:QR(n.cacheSize),parseClassName:ZR(n),sortModifiers:FR(n),postfixLookupClassGroupIds:WR(n),...BR(n)
}),WR=n=> {
  const i=Object.create(null),l=n.postfixLookupClassGroups;
  if(l)for(let r=0; r<l.length; r++)i[l[r]]=!0;
  return i
},IR=/\s+/,tC=(n,i)=> {
  const {
    parseClassName:l,getClassGroupId:r,getConflictingClassGroupIds:u,sortModifiers:f,postfixLookupClassGroupIds:d
  }
  =i,h=[],p=n.trim().split(IR);
  let m="";
  for(let g=p.length-1; g>=0; g-=1) {
    const b=p[g], {
      isExternal:S,modifiers:T,hasImportantModifier:w,baseClassName:M,maybePostfixModifierPosition:C
    }
    =l(b);
    if(S) {
      m=b+(m.length>0?" "+m:m);
      continue
    }
    let _=!!C,B;
    if(_) {
      const I=M.substring(0,C);
      B=r(I);
      const z=B&&d[B]?r(M):void 0;
      z&&z!==B&&(B=z,_=!1)
    } else B=r(M);
    if(!B) {
      if(!_) {
        m=b+(m.length>0?" "+m:m);
        continue
      }
      if(B=r(M),!B) {
        m=b+(m.length>0?" "+m:m);
        continue
      }
      _=!1
    }
    const H=T.length===0?"":T.length===1?T[0]:f(T).join(":"),$=w?H+hf:H,Y=$+B;
    if(h.indexOf(Y)>-1)continue;
    h.push(Y);
    const X=u(B,_);
    for(let I=0; I<X.length; ++I) {
      const z=X[I];
      h.push($+z)
    }
    m=b+(m.length>0?" "+m:m)
  }
  return m
},eC=(...n)=> {
  let i=0,l,r,u="";
  for(; i<n.length; )(l=n[i++])&&(r=Sb(l))&&(u&&(u+=" "),u+=r);
  return u
},Sb=n=> {
  if(typeof n=="string")return n;
  let i,l="";
  for(let r=0; r<n.length; r++)n[r]&&(i=Sb(n[r]))&&(l&&(l+=" "),l+=i);
  return l
},nC=(n,...i)=> {
  let l,r,u,f;
  const d=p=> {
    const m=i.reduce((g,b)=>b(g),n());
    return l=JR(m),r=l.cache.get,u=l.cache.set,f=h,h(p)
  },h=p=> {
    const m=r(p);
    if(m)return m;
    const g=tC(p,l);
    return u(p,g),g
  };
  return f=d,(...p)=>f(eC(...p))
},iC=[],Ft=n=> {
  const i=l=>l[n]||iC;
  return i.isThemeGetter=!0,i
},xb=/^\[(?:(\w[\w-]*):)?(.+)\]$/i,Tb=/^\((?:(\w[\w-]*):)?(.+)\)$/i,aC=/^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,sC=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,lC=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,rC=/^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,oC=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,uC=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,Jn=n=>aC.test(n),gt=n=>!!n&&!Number.isNaN(Number(n)),tn=n=>!!n&&Number.isInteger(Number(n)),Nc=n=>n.endsWith("%")&&gt(n.slice(0,-1)),Tn=n=>sC.test(n),Ab=()=>!0,cC=n=>lC.test(n)&&!rC.test(n),If=()=>!1,fC=n=>oC.test(n),dC=n=>uC.test(n),hC=n=>!tt(n)&&!et(n),mC=n=>n.startsWith("@container")&&(n[10]==="/"&&n[11]!==void 0||n[11]==="s"&&n[16]!==void 0&&n.startsWith("-size/",10)||n[11]==="n"&&n[18]!==void 0&&n.startsWith("-normal/",10)),pC=n=>ni(n,Mb,If),tt=n=>xb.test(n),Ai=n=>ni(n,Rb,cC),t0=n=>ni(n,AC,gt),yC=n=>ni(n,Db,Ab),gC=n=>ni(n,Cb,If),e0=n=>ni(n,wb,If),vC=n=>ni(n,Eb,dC),yr=n=>ni(n,Ob,fC),et=n=>Tb.test(n),Ds=n=>Oi(n,Rb),bC=n=>Oi(n,Cb),n0=n=>Oi(n,wb),SC=n=>Oi(n,Mb),xC=n=>Oi(n,Eb),gr=n=>Oi(n,Ob,!0),TC=n=>Oi(n,Db,!0),ni=(n,i,l)=> {
  const r=xb.exec(n);
  return r?r[1]?i(r[1]):l(r[2]):!1
},Oi=(n,i,l=!1)=> {
  const r=Tb.exec(n);
  return r?r[1]?i(r[1]):l:!1
},wb=n=>n==="position"||n==="percentage",Eb=n=>n==="image"||n==="url",Mb=n=>n==="length"||n==="size"||n==="bg-size",Rb=n=>n==="length",AC=n=>n==="number",Cb=n=>n==="family-name",Db=n=>n==="number"||n==="weight",Ob=n=>n==="shadow",wC=()=> {
  const n=Ft("color"),i=Ft("font"),l=Ft("text"),r=Ft("font-weight"),u=Ft("tracking"),f=Ft("leading"),d=Ft("breakpoint"),h=Ft("container"),p=Ft("spacing"),m=Ft("radius"),g=Ft("shadow"),b=Ft("inset-shadow"),S=Ft("text-shadow"),T=Ft("drop-shadow"),w=Ft("blur"),M=Ft("perspective"),C=Ft("aspect"),_=Ft("ease"),B=Ft("animate"),H=()=>["auto","avoid","all","avoid-page","page","left","right","column"],$=()=>["center","top","bottom","left","right","top-left","left-top","top-right","right-top","bottom-right","right-bottom","bottom-left","left-bottom"],Y=()=>[...$(),et,tt],X=()=>["auto","hidden","clip","visible","scroll"],I=()=>["auto","contain","none"],z=()=>[et,tt,p],K=()=>[Jn,"full","auto",...z()],W=()=>[tn,"none","subgrid",et,tt],mt=()=>["auto", {
    span:["full",tn,et,tt]
  },tn,et,tt],ht=()=>[tn,"auto",et,tt],Lt=()=>["auto","min","max","fr",et,tt],jt=()=>["start","end","center","between","around","evenly","stretch","baseline","center-safe","end-safe"],xt=()=>["start","end","center","stretch","center-safe","end-safe"],N=()=>["auto",...z()],Q=()=>[Jn,"auto","full","dvw","dvh","lvw","lvh","svw","svh","min","max","fit",...z()],J=()=>[Jn,"screen","full","dvw","lvw","svw","min","max","fit",...z()],rt=()=>[Jn,"screen","full","lh","dvh","lvh","svh","min","max","fit",...z()],x=()=>[n,et,tt],G=()=>[...$(),n0,e0, {
    position:[et,tt]
  }],F=()=>["no-repeat", {
    repeat:["","x","y","space","round"]
  }],Z=()=>["auto","cover","contain",SC,pC, {
    size:[et,tt]
  }],st=()=>[Nc,Ds,Ai],ft=()=>["","none","full",m,et,tt],at=()=>["",gt,Ds,Ai],Wt=()=>["solid","dashed","dotted","double"],Ot=()=>["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"],zt=()=>[gt,Nc,n0,e0],Vi=()=>["","none",w,et,tt],ln=()=>["none",gt,et,tt],En=()=>["none",gt,et,tt],ii=()=>[gt,et,tt],Mn=()=>[Jn,"full",...z()];
  return {
    cacheSize:500,theme: {
      animate:["spin","ping","pulse","bounce"],aspect:["video"],blur:[Tn],breakpoint:[Tn],color:[Ab],container:[Tn],"drop-shadow":[Tn],ease:["in","out","in-out"],font:[hC],"font-weight":["thin","extralight","light","normal","medium","semibold","bold","extrabold","black"],"inset-shadow":[Tn],leading:["none","tight","snug","normal","relaxed","loose"],perspective:["dramatic","near","normal","midrange","distant","none"],radius:[Tn],shadow:[Tn],spacing:["px",gt],text:[Tn],"text-shadow":[Tn],tracking:["tighter","tight","normal","wide","wider","widest"]
    },classGroups: {
      aspect:[ {
        aspect:["auto","square",Jn,tt,et,C]
      }],container:["container"],"container-type":[ {
        "@container":["","normal","size",et,tt]
      }],"container-named":[mC],columns:[ {
        columns:[gt,tt,et,h]
      }],"break-after":[ {
        "break-after":H()
      }],"break-before":[ {
        "break-before":H()
      }],"break-inside":[ {
        "break-inside":["auto","avoid","avoid-page","avoid-column"]
      }],"box-decoration":[ {
        "box-decoration":["slice","clone"]
      }],box:[ {
        box:["border","content"]
      }],display:["block","inline-block","inline","flex","inline-flex","table","inline-table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row-group","table-row","flow-root","grid","inline-grid","contents","list-item","hidden"],sr:["sr-only","not-sr-only"],float:[ {
        float:["right","left","none","start","end"]
      }],clear:[ {
        clear:["left","right","both","none","start","end"]
      }],isolation:["isolate","isolation-auto"],"object-fit":[ {
        object:["contain","cover","fill","none","scale-down"]
      }],"object-position":[ {
        object:Y()
      }],overflow:[ {
        overflow:X()
      }],"overflow-x":[ {
        "overflow-x":X()
      }],"overflow-y":[ {
        "overflow-y":X()
      }],overscroll:[ {
        overscroll:I()
      }],"overscroll-x":[ {
        "overscroll-x":I()
      }],"overscroll-y":[ {
        "overscroll-y":I()
      }],position:["static","fixed","absolute","relative","sticky"],inset:[ {
        inset:K()
      }],"inset-x":[ {
        "inset-x":K()
      }],"inset-y":[ {
        "inset-y":K()
      }],start:[ {
        "inset-s":K(),start:K()
      }],end:[ {
        "inset-e":K(),end:K()
      }],"inset-bs":[ {
        "inset-bs":K()
      }],"inset-be":[ {
        "inset-be":K()
      }],top:[ {
        top:K()
      }],right:[ {
        right:K()
      }],bottom:[ {
        bottom:K()
      }],left:[ {
        left:K()
      }],visibility:["visible","invisible","collapse"],z:[ {
        z:[tn,"auto",et,tt]
      }],basis:[ {
        basis:[Jn,"full","auto",h,...z()]
      }],"flex-direction":[ {
        flex:["row","row-reverse","col","col-reverse"]
      }],"flex-wrap":[ {
        flex:["nowrap","wrap","wrap-reverse"]
      }],flex:[ {
        flex:[gt,Jn,"auto","initial","none",tt]
      }],grow:[ {
        grow:["",gt,et,tt]
      }],shrink:[ {
        shrink:["",gt,et,tt]
      }],order:[ {
        order:[tn,"first","last","none",et,tt]
      }],"grid-cols":[ {
        "grid-cols":W()
      }],"col-start-end":[ {
        col:mt()
      }],"col-start":[ {
        "col-start":ht()
      }],"col-end":[ {
        "col-end":ht()
      }],"grid-rows":[ {
        "grid-rows":W()
      }],"row-start-end":[ {
        row:mt()
      }],"row-start":[ {
        "row-start":ht()
      }],"row-end":[ {
        "row-end":ht()
      }],"grid-flow":[ {
        "grid-flow":["row","col","dense","row-dense","col-dense"]
      }],"auto-cols":[ {
        "auto-cols":Lt()
      }],"auto-rows":[ {
        "auto-rows":Lt()
      }],gap:[ {
        gap:z()
      }],"gap-x":[ {
        "gap-x":z()
      }],"gap-y":[ {
        "gap-y":z()
      }],"justify-content":[ {
        justify:[...jt(),"normal"]
      }],"justify-items":[ {
        "justify-items":[...xt(),"normal"]
      }],"justify-self":[ {
        "justify-self":["auto",...xt()]
      }],"align-content":[ {
        content:["normal",...jt()]
      }],"align-items":[ {
        items:[...xt(), {
          baseline:["","last"]
        }]
      }],"align-self":[ {
        self:["auto",...xt(), {
          baseline:["","last"]
        }]
      }],"place-content":[ {
        "place-content":jt()
      }],"place-items":[ {
        "place-items":[...xt(),"baseline"]
      }],"place-self":[ {
        "place-self":["auto",...xt()]
      }],p:[ {
        p:z()
      }],px:[ {
        px:z()
      }],py:[ {
        py:z()
      }],ps:[ {
        ps:z()
      }],pe:[ {
        pe:z()
      }],pbs:[ {
        pbs:z()
      }],pbe:[ {
        pbe:z()
      }],pt:[ {
        pt:z()
      }],pr:[ {
        pr:z()
      }],pb:[ {
        pb:z()
      }],pl:[ {
        pl:z()
      }],m:[ {
        m:N()
      }],mx:[ {
        mx:N()
      }],my:[ {
        my:N()
      }],ms:[ {
        ms:N()
      }],me:[ {
        me:N()
      }],mbs:[ {
        mbs:N()
      }],mbe:[ {
        mbe:N()
      }],mt:[ {
        mt:N()
      }],mr:[ {
        mr:N()
      }],mb:[ {
        mb:N()
      }],ml:[ {
        ml:N()
      }],"space-x":[ {
        "space-x":z()
      }],"space-x-reverse":["space-x-reverse"],"space-y":[ {
        "space-y":z()
      }],"space-y-reverse":["space-y-reverse"],size:[ {
        size:Q()
      }],"inline-size":[ {
        inline:["auto",...J()]
      }],"min-inline-size":[ {
        "min-inline":["auto",...J()]
      }],"max-inline-size":[ {
        "max-inline":["none",...J()]
      }],"block-size":[ {
        block:["auto",...rt()]
      }],"min-block-size":[ {
        "min-block":["auto",...rt()]
      }],"max-block-size":[ {
        "max-block":["none",...rt()]
      }],w:[ {
        w:[h,"screen",...Q()]
      }],"min-w":[ {
        "min-w":[h,"screen","none",...Q()]
      }],"max-w":[ {
        "max-w":[h,"screen","none","prose", {
          screen:[d]
        },...Q()]
      }],h:[ {
        h:["screen","lh",...Q()]
      }],"min-h":[ {
        "min-h":["screen","lh","none",...Q()]
      }],"max-h":[ {
        "max-h":["screen","lh",...Q()]
      }],"font-size":[ {
        text:["base",l,Ds,Ai]
      }],"font-smoothing":["antialiased","subpixel-antialiased"],"font-style":["italic","not-italic"],"font-weight":[ {
        font:[r,TC,yC]
      }],"font-stretch":[ {
        "font-stretch":["ultra-condensed","extra-condensed","condensed","semi-condensed","normal","semi-expanded","expanded","extra-expanded","ultra-expanded",Nc,tt]
      }],"font-family":[ {
        font:[bC,gC,i]
      }],"font-features":[ {
        "font-features":[tt]
      }],"fvn-normal":["normal-nums"],"fvn-ordinal":["ordinal"],"fvn-slashed-zero":["slashed-zero"],"fvn-figure":["lining-nums","oldstyle-nums"],"fvn-spacing":["proportional-nums","tabular-nums"],"fvn-fraction":["diagonal-fractions","stacked-fractions"],tracking:[ {
        tracking:[u,et,tt]
      }],"line-clamp":[ {
        "line-clamp":[gt,"none",et,t0]
      }],leading:[ {
        leading:[f,...z()]
      }],"list-image":[ {
        "list-image":["none",et,tt]
      }],"list-style-position":[ {
        list:["inside","outside"]
      }],"list-style-type":[ {
        list:["disc","decimal","none",et,tt]
      }],"text-alignment":[ {
        text:["left","center","right","justify","start","end"]
      }],"placeholder-color":[ {
        placeholder:x()
      }],"text-color":[ {
        text:x()
      }],"text-decoration":["underline","overline","line-through","no-underline"],"text-decoration-style":[ {
        decoration:[...Wt(),"wavy"]
      }],"text-decoration-thickness":[ {
        decoration:[gt,"from-font","auto",et,Ai]
      }],"text-decoration-color":[ {
        decoration:x()
      }],"underline-offset":[ {
        "underline-offset":[gt,"auto",et,tt]
      }],"text-transform":["uppercase","lowercase","capitalize","normal-case"],"text-overflow":["truncate","text-ellipsis","text-clip"],"text-wrap":[ {
        text:["wrap","nowrap","balance","pretty"]
      }],indent:[ {
        indent:z()
      }],"tab-size":[ {
        tab:[tn,et,tt]
      }],"vertical-align":[ {
        align:["baseline","top","middle","bottom","text-top","text-bottom","sub","super",et,tt]
      }],whitespace:[ {
        whitespace:["normal","nowrap","pre","pre-line","pre-wrap","break-spaces"]
      }],break:[ {
        break:["normal","words","all","keep"]
      }],wrap:[ {
        wrap:["break-word","anywhere","normal"]
      }],hyphens:[ {
        hyphens:["none","manual","auto"]
      }],content:[ {
        content:["none",et,tt]
      }],"bg-attachment":[ {
        bg:["fixed","local","scroll"]
      }],"bg-clip":[ {
        "bg-clip":["border","padding","content","text"]
      }],"bg-origin":[ {
        "bg-origin":["border","padding","content"]
      }],"bg-position":[ {
        bg:G()
      }],"bg-repeat":[ {
        bg:F()
      }],"bg-size":[ {
        bg:Z()
      }],"bg-image":[ {
        bg:["none", {
          linear:[ {
            to:["t","tr","r","br","b","bl","l","tl"]
          },tn,et,tt],radial:["",et,tt],conic:[tn,et,tt]
        },xC,vC]
      }],"bg-color":[ {
        bg:x()
      }],"gradient-from-pos":[ {
        from:st()
      }],"gradient-via-pos":[ {
        via:st()
      }],"gradient-to-pos":[ {
        to:st()
      }],"gradient-from":[ {
        from:x()
      }],"gradient-via":[ {
        via:x()
      }],"gradient-to":[ {
        to:x()
      }],rounded:[ {
        rounded:ft()
      }],"rounded-s":[ {
        "rounded-s":ft()
      }],"rounded-e":[ {
        "rounded-e":ft()
      }],"rounded-t":[ {
        "rounded-t":ft()
      }],"rounded-r":[ {
        "rounded-r":ft()
      }],"rounded-b":[ {
        "rounded-b":ft()
      }],"rounded-l":[ {
        "rounded-l":ft()
      }],"rounded-ss":[ {
        "rounded-ss":ft()
      }],"rounded-se":[ {
        "rounded-se":ft()
      }],"rounded-ee":[ {
        "rounded-ee":ft()
      }],"rounded-es":[ {
        "rounded-es":ft()
      }],"rounded-tl":[ {
        "rounded-tl":ft()
      }],"rounded-tr":[ {
        "rounded-tr":ft()
      }],"rounded-br":[ {
        "rounded-br":ft()
      }],"rounded-bl":[ {
        "rounded-bl":ft()
      }],"border-w":[ {
        border:at()
      }],"border-w-x":[ {
        "border-x":at()
      }],"border-w-y":[ {
        "border-y":at()
      }],"border-w-s":[ {
        "border-s":at()
      }],"border-w-e":[ {
        "border-e":at()
      }],"border-w-bs":[ {
        "border-bs":at()
      }],"border-w-be":[ {
        "border-be":at()
      }],"border-w-t":[ {
        "border-t":at()
      }],"border-w-r":[ {
        "border-r":at()
      }],"border-w-b":[ {
        "border-b":at()
      }],"border-w-l":[ {
        "border-l":at()
      }],"divide-x":[ {
        "divide-x":at()
      }],"divide-x-reverse":["divide-x-reverse"],"divide-y":[ {
        "divide-y":at()
      }],"divide-y-reverse":["divide-y-reverse"],"border-style":[ {
        border:[...Wt(),"hidden","none"]
      }],"divide-style":[ {
        divide:[...Wt(),"hidden","none"]
      }],"border-color":[ {
        border:x()
      }],"border-color-x":[ {
        "border-x":x()
      }],"border-color-y":[ {
        "border-y":x()
      }],"border-color-s":[ {
        "border-s":x()
      }],"border-color-e":[ {
        "border-e":x()
      }],"border-color-bs":[ {
        "border-bs":x()
      }],"border-color-be":[ {
        "border-be":x()
      }],"border-color-t":[ {
        "border-t":x()
      }],"border-color-r":[ {
        "border-r":x()
      }],"border-color-b":[ {
        "border-b":x()
      }],"border-color-l":[ {
        "border-l":x()
      }],"divide-color":[ {
        divide:x()
      }],"outline-style":[ {
        outline:[...Wt(),"none","hidden"]
      }],"outline-offset":[ {
        "outline-offset":[gt,et,tt]
      }],"outline-w":[ {
        outline:["",gt,Ds,Ai]
      }],"outline-color":[ {
        outline:x()
      }],shadow:[ {
        shadow:["","none",g,gr,yr]
      }],"shadow-color":[ {
        shadow:x()
      }],"inset-shadow":[ {
        "inset-shadow":["none",b,gr,yr]
      }],"inset-shadow-color":[ {
        "inset-shadow":x()
      }],"ring-w":[ {
        ring:at()
      }],"ring-w-inset":["ring-inset"],"ring-color":[ {
        ring:x()
      }],"ring-offset-w":[ {
        "ring-offset":[gt,Ai]
      }],"ring-offset-color":[ {
        "ring-offset":x()
      }],"inset-ring-w":[ {
        "inset-ring":at()
      }],"inset-ring-color":[ {
        "inset-ring":x()
      }],"text-shadow":[ {
        "text-shadow":["none",S,gr,yr]
      }],"text-shadow-color":[ {
        "text-shadow":x()
      }],opacity:[ {
        opacity:[gt,et,tt]
      }],"mix-blend":[ {
        "mix-blend":[...Ot(),"plus-darker","plus-lighter"]
      }],"bg-blend":[ {
        "bg-blend":Ot()
      }],"mask-clip":[ {
        "mask-clip":["border","padding","content","fill","stroke","view"]
      },"mask-no-clip"],"mask-composite":[ {
        mask:["add","subtract","intersect","exclude"]
      }],"mask-image-linear-pos":[ {
        "mask-linear":[gt]
      }],"mask-image-linear-from-pos":[ {
        "mask-linear-from":zt()
      }],"mask-image-linear-to-pos":[ {
        "mask-linear-to":zt()
      }],"mask-image-linear-from-color":[ {
        "mask-linear-from":x()
      }],"mask-image-linear-to-color":[ {
        "mask-linear-to":x()
      }],"mask-image-t-from-pos":[ {
        "mask-t-from":zt()
      }],"mask-image-t-to-pos":[ {
        "mask-t-to":zt()
      }],"mask-image-t-from-color":[ {
        "mask-t-from":x()
      }],"mask-image-t-to-color":[ {
        "mask-t-to":x()
      }],"mask-image-r-from-pos":[ {
        "mask-r-from":zt()
      }],"mask-image-r-to-pos":[ {
        "mask-r-to":zt()
      }],"mask-image-r-from-color":[ {
        "mask-r-from":x()
      }],"mask-image-r-to-color":[ {
        "mask-r-to":x()
      }],"mask-image-b-from-pos":[ {
        "mask-b-from":zt()
      }],"mask-image-b-to-pos":[ {
        "mask-b-to":zt()
      }],"mask-image-b-from-color":[ {
        "mask-b-from":x()
      }],"mask-image-b-to-color":[ {
        "mask-b-to":x()
      }],"mask-image-l-from-pos":[ {
        "mask-l-from":zt()
      }],"mask-image-l-to-pos":[ {
        "mask-l-to":zt()
      }],"mask-image-l-from-color":[ {
        "mask-l-from":x()
      }],"mask-image-l-to-color":[ {
        "mask-l-to":x()
      }],"mask-image-x-from-pos":[ {
        "mask-x-from":zt()
      }],"mask-image-x-to-pos":[ {
        "mask-x-to":zt()
      }],"mask-image-x-from-color":[ {
        "mask-x-from":x()
      }],"mask-image-x-to-color":[ {
        "mask-x-to":x()
      }],"mask-image-y-from-pos":[ {
        "mask-y-from":zt()
      }],"mask-image-y-to-pos":[ {
        "mask-y-to":zt()
      }],"mask-image-y-from-color":[ {
        "mask-y-from":x()
      }],"mask-image-y-to-color":[ {
        "mask-y-to":x()
      }],"mask-image-radial":[ {
        "mask-radial":[et,tt]
      }],"mask-image-radial-from-pos":[ {
        "mask-radial-from":zt()
      }],"mask-image-radial-to-pos":[ {
        "mask-radial-to":zt()
      }],"mask-image-radial-from-color":[ {
        "mask-radial-from":x()
      }],"mask-image-radial-to-color":[ {
        "mask-radial-to":x()
      }],"mask-image-radial-shape":[ {
        "mask-radial":["circle","ellipse"]
      }],"mask-image-radial-size":[ {
        "mask-radial":[ {
          closest:["side","corner"],farthest:["side","corner"]
        }]
      }],"mask-image-radial-pos":[ {
        "mask-radial-at":$()
      }],"mask-image-conic-pos":[ {
        "mask-conic":[gt]
      }],"mask-image-conic-from-pos":[ {
        "mask-conic-from":zt()
      }],"mask-image-conic-to-pos":[ {
        "mask-conic-to":zt()
      }],"mask-image-conic-from-color":[ {
        "mask-conic-from":x()
      }],"mask-image-conic-to-color":[ {
        "mask-conic-to":x()
      }],"mask-mode":[ {
        mask:["alpha","luminance","match"]
      }],"mask-origin":[ {
        "mask-origin":["border","padding","content","fill","stroke","view"]
      }],"mask-position":[ {
        mask:G()
      }],"mask-repeat":[ {
        mask:F()
      }],"mask-size":[ {
        mask:Z()
      }],"mask-type":[ {
        "mask-type":["alpha","luminance"]
      }],"mask-image":[ {
        mask:["none",et,tt]
      }],filter:[ {
        filter:["","none",et,tt]
      }],blur:[ {
        blur:Vi()
      }],brightness:[ {
        brightness:[gt,et,tt]
      }],contrast:[ {
        contrast:[gt,et,tt]
      }],"drop-shadow":[ {
        "drop-shadow":["","none",T,gr,yr]
      }],"drop-shadow-color":[ {
        "drop-shadow":x()
      }],grayscale:[ {
        grayscale:["",gt,et,tt]
      }],"hue-rotate":[ {
        "hue-rotate":[gt,et,tt]
      }],invert:[ {
        invert:["",gt,et,tt]
      }],saturate:[ {
        saturate:[gt,et,tt]
      }],sepia:[ {
        sepia:["",gt,et,tt]
      }],"backdrop-filter":[ {
        "backdrop-filter":["","none",et,tt]
      }],"backdrop-blur":[ {
        "backdrop-blur":Vi()
      }],"backdrop-brightness":[ {
        "backdrop-brightness":[gt,et,tt]
      }],"backdrop-contrast":[ {
        "backdrop-contrast":[gt,et,tt]
      }],"backdrop-grayscale":[ {
        "backdrop-grayscale":["",gt,et,tt]
      }],"backdrop-hue-rotate":[ {
        "backdrop-hue-rotate":[gt,et,tt]
      }],"backdrop-invert":[ {
        "backdrop-invert":["",gt,et,tt]
      }],"backdrop-opacity":[ {
        "backdrop-opacity":[gt,et,tt]
      }],"backdrop-saturate":[ {
        "backdrop-saturate":[gt,et,tt]
      }],"backdrop-sepia":[ {
        "backdrop-sepia":["",gt,et,tt]
      }],"border-collapse":[ {
        border:["collapse","separate"]
      }],"border-spacing":[ {
        "border-spacing":z()
      }],"border-spacing-x":[ {
        "border-spacing-x":z()
      }],"border-spacing-y":[ {
        "border-spacing-y":z()
      }],"table-layout":[ {
        table:["auto","fixed"]
      }],caption:[ {
        caption:["top","bottom"]
      }],transition:[ {
        transition:["","all","colors","opacity","shadow","transform","none",et,tt]
      }],"transition-behavior":[ {
        transition:["normal","discrete"]
      }],duration:[ {
        duration:[gt,"initial",et,tt]
      }],ease:[ {
        ease:["linear","initial",_,et,tt]
      }],delay:[ {
        delay:[gt,et,tt]
      }],animate:[ {
        animate:["none",B,et,tt]
      }],backface:[ {
        backface:["hidden","visible"]
      }],perspective:[ {
        perspective:[M,et,tt]
      }],"perspective-origin":[ {
        "perspective-origin":Y()
      }],rotate:[ {
        rotate:ln()
      }],"rotate-x":[ {
        "rotate-x":ln()
      }],"rotate-y":[ {
        "rotate-y":ln()
      }],"rotate-z":[ {
        "rotate-z":ln()
      }],scale:[ {
        scale:En()
      }],"scale-x":[ {
        "scale-x":En()
      }],"scale-y":[ {
        "scale-y":En()
      }],"scale-z":[ {
        "scale-z":En()
      }],"scale-3d":["scale-3d"],skew:[ {
        skew:ii()
      }],"skew-x":[ {
        "skew-x":ii()
      }],"skew-y":[ {
        "skew-y":ii()
      }],transform:[ {
        transform:[et,tt,"","none","gpu","cpu"]
      }],"transform-origin":[ {
        origin:Y()
      }],"transform-style":[ {
        transform:["3d","flat"]
      }],translate:[ {
        translate:Mn()
      }],"translate-x":[ {
        "translate-x":Mn()
      }],"translate-y":[ {
        "translate-y":Mn()
      }],"translate-z":[ {
        "translate-z":Mn()
      }],"translate-none":["translate-none"],zoom:[ {
        zoom:[tn,et,tt]
      }],accent:[ {
        accent:x()
      }],appearance:[ {
        appearance:["none","auto"]
      }],"caret-color":[ {
        caret:x()
      }],"color-scheme":[ {
        scheme:["normal","dark","light","light-dark","only-dark","only-light"]
      }],cursor:[ {
        cursor:["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out",et,tt]
      }],"field-sizing":[ {
        "field-sizing":["fixed","content"]
      }],"pointer-events":[ {
        "pointer-events":["auto","none"]
      }],resize:[ {
        resize:["none","","y","x"]
      }],"scroll-behavior":[ {
        scroll:["auto","smooth"]
      }],"scrollbar-thumb-color":[ {
        "scrollbar-thumb":x()
      }],"scrollbar-track-color":[ {
        "scrollbar-track":x()
      }],"scrollbar-gutter":[ {
        "scrollbar-gutter":["auto","stable","both"]
      }],"scrollbar-w":[ {
        scrollbar:["auto","thin","none"]
      }],"scroll-m":[ {
        "scroll-m":z()
      }],"scroll-mx":[ {
        "scroll-mx":z()
      }],"scroll-my":[ {
        "scroll-my":z()
      }],"scroll-ms":[ {
        "scroll-ms":z()
      }],"scroll-me":[ {
        "scroll-me":z()
      }],"scroll-mbs":[ {
        "scroll-mbs":z()
      }],"scroll-mbe":[ {
        "scroll-mbe":z()
      }],"scroll-mt":[ {
        "scroll-mt":z()
      }],"scroll-mr":[ {
        "scroll-mr":z()
      }],"scroll-mb":[ {
        "scroll-mb":z()
      }],"scroll-ml":[ {
        "scroll-ml":z()
      }],"scroll-p":[ {
        "scroll-p":z()
      }],"scroll-px":[ {
        "scroll-px":z()
      }],"scroll-py":[ {
        "scroll-py":z()
      }],"scroll-ps":[ {
        "scroll-ps":z()
      }],"scroll-pe":[ {
        "scroll-pe":z()
      }],"scroll-pbs":[ {
        "scroll-pbs":z()
      }],"scroll-pbe":[ {
        "scroll-pbe":z()
      }],"scroll-pt":[ {
        "scroll-pt":z()
      }],"scroll-pr":[ {
        "scroll-pr":z()
      }],"scroll-pb":[ {
        "scroll-pb":z()
      }],"scroll-pl":[ {
        "scroll-pl":z()
      }],"snap-align":[ {
        snap:["start","end","center","align-none"]
      }],"snap-stop":[ {
        snap:["normal","always"]
      }],"snap-type":[ {
        snap:["none","x","y","both"]
      }],"snap-strictness":[ {
        snap:["mandatory","proximity"]
      }],touch:[ {
        touch:["auto","none","manipulation"]
      }],"touch-x":[ {
        "touch-pan":["x","left","right"]
      }],"touch-y":[ {
        "touch-pan":["y","up","down"]
      }],"touch-pz":["touch-pinch-zoom"],select:[ {
        select:["none","text","all","auto"]
      }],"will-change":[ {
        "will-change":["auto","scroll","contents","transform",et,tt]
      }],fill:[ {
        fill:["none",...x()]
      }],"stroke-w":[ {
        stroke:[gt,Ds,Ai,t0]
      }],stroke:[ {
        stroke:["none",...x()]
      }],"forced-color-adjust":[ {
        "forced-color-adjust":["auto","none"]
      }]
    },conflictingClassGroups: {
      "container-named":["container-type"],overflow:["overflow-x","overflow-y"],overscroll:["overscroll-x","overscroll-y"],inset:["inset-x","inset-y","inset-bs","inset-be","start","end","top","right","bottom","left"],"inset-x":["right","left"],"inset-y":["top","bottom"],flex:["basis","grow","shrink"],gap:["gap-x","gap-y"],p:["px","py","ps","pe","pbs","pbe","pt","pr","pb","pl"],px:["pr","pl"],py:["pt","pb"],m:["mx","my","ms","me","mbs","mbe","mt","mr","mb","ml"],mx:["mr","ml"],my:["mt","mb"],size:["w","h"],"font-size":["leading"],"fvn-normal":["fvn-ordinal","fvn-slashed-zero","fvn-figure","fvn-spacing","fvn-fraction"],"fvn-ordinal":["fvn-normal"],"fvn-slashed-zero":["fvn-normal"],"fvn-figure":["fvn-normal"],"fvn-spacing":["fvn-normal"],"fvn-fraction":["fvn-normal"],"line-clamp":["display","overflow"],rounded:["rounded-s","rounded-e","rounded-t","rounded-r","rounded-b","rounded-l","rounded-ss","rounded-se","rounded-ee","rounded-es","rounded-tl","rounded-tr","rounded-br","rounded-bl"],"rounded-s":["rounded-ss","rounded-es"],"rounded-e":["rounded-se","rounded-ee"],"rounded-t":["rounded-tl","rounded-tr"],"rounded-r":["rounded-tr","rounded-br"],"rounded-b":["rounded-br","rounded-bl"],"rounded-l":["rounded-tl","rounded-bl"],"border-spacing":["border-spacing-x","border-spacing-y"],"border-w":["border-w-x","border-w-y","border-w-s","border-w-e","border-w-bs","border-w-be","border-w-t","border-w-r","border-w-b","border-w-l"],"border-w-x":["border-w-r","border-w-l"],"border-w-y":["border-w-t","border-w-b"],"border-color":["border-color-x","border-color-y","border-color-s","border-color-e","border-color-bs","border-color-be","border-color-t","border-color-r","border-color-b","border-color-l"],"border-color-x":["border-color-r","border-color-l"],"border-color-y":["border-color-t","border-color-b"],translate:["translate-x","translate-y","translate-none"],"translate-none":["translate","translate-x","translate-y","translate-z"],"scroll-m":["scroll-mx","scroll-my","scroll-ms","scroll-me","scroll-mbs","scroll-mbe","scroll-mt","scroll-mr","scroll-mb","scroll-ml"],"scroll-mx":["scroll-mr","scroll-ml"],"scroll-my":["scroll-mt","scroll-mb"],"scroll-p":["scroll-px","scroll-py","scroll-ps","scroll-pe","scroll-pbs","scroll-pbe","scroll-pt","scroll-pr","scroll-pb","scroll-pl"],"scroll-px":["scroll-pr","scroll-pl"],"scroll-py":["scroll-pt","scroll-pb"],touch:["touch-x","touch-y","touch-pz"],"touch-x":["touch"],"touch-y":["touch"],"touch-pz":["touch"]
    },conflictingClassGroupModifiers: {
      "font-size":["leading"]
    },postfixLookupClassGroups:["container-type"],orderSensitiveModifiers:["*","**","after","backdrop","before","details-content","file","first-letter","first-line","marker","placeholder","selection"]
  }
},EC=nC(wC);
function zi(...n) {
  return EC(yb(n))
}
const MC=NR("inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]", {
  variants: {
    variant: {
      default:"bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm",destructive:"bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-sm",outline:"border border-input bg-background hover:bg-accent hover:text-accent-foreground",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground",link:"text-primary underline-offset-4 hover:underline"
    },size: {
      default:"h-11 px-6 py-2",sm:"h-9 rounded-md px-3",lg:"h-14 rounded-xl px-8 text-base",icon:"h-11 w-11"
    }
  },defaultVariants: {
    variant:"default",size:"default"
  }
}),Cr=U.forwardRef(( {
  className:n,variant:i,size:l,asChild:r=!1,...u
},f)=> {
  const d=r?wR:"button";
  return L.jsx(d, {
    className:zi(MC( {
      variant:i,size:l,className:n
    })),ref:f,...u
  })
});
Cr.displayName="Button";
function OC() {
  const n=()=>typeof window<"u"&&window.innerWidth<768&&window.innerWidth<window.innerHeight,[i,l]=U.useState(n);
  return U.useEffect(()=> {
    const r=()=>l(n());
    return window.addEventListener("resize",r),window.addEventListener("orientationchange",r),()=> {
      window.removeEventListener("resize",r),window.removeEventListener("orientationchange",r)
    }
  },[]),i
}
function mf( {
  num:n,den:i,exponent:l=!1
}) {
  return L.jsxs("span", {
    className:`inline-flex flex-col items-center align-middle leading-none mx-[2px] ${l?"math-exponent-fraction":""}`,children:[L.jsx("span", {
      className:`${l?"border-b-2":"border-b"} border-current px-[3px] text-[0.82em]`,children:n
    }),L.jsx("span", {
      className:"px-[3px] text-[0.82em]",children:i
    })]
  })
}
const zC="⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖʳˢᵗᵘᵛʷˣʸᶻ";
function pf(n) {
  return/[\p{L}\p{N}]/u.test(n)||zC.includes(n)||n==="√"
}
function VC(n,i) {
  let l=0;
  for(let r=i; r>=0; r--)if(n[r]===")")l++;
  else if(n[r]==="("&&--l===0)return r;
  return-1
}
function vr(n,i) {
  let l=0;
  for(let r=i; r<n.length; r++)if(n[r]==="(")l++;
  else if(n[r]===")"&&--l===0)return r;
  return-1
}
function zb(n,i) {
  let l=i;
  for(; l>0&&/\s/.test(n[l-1]); )l--;
  if(l===0)return null;
  const r=n.slice(0,l),u=/\^(?:\([^()]*\)|[\p{L}\p{N}]+)$/u.exec(r);
  if(u&&u.index>0) {
    const d=zb(n,u.index);
    if(d)return[d[0],l]
  }
  let f;
  if(n[l-1]===")") {
    const d=VC(n,l-1);
    if(d<0)return null;
    for(f=d; f>0&&/[\p{L}\p{N}]/u.test(n[f-1]); )f--;
    f>0&&n[f-1]==="√"&&f--
  } else {
    for(f=l; f>0&&pf(n[f-1]); )f--;
    f>0&&n[f-1]==="√"&&f--
  }
  return f>0&&/[-−]/.test(n[f-1])&&(f===1||/[\s(=,+·]/.test(n[f-2]))&&f--,f<l?[f,l]:null
}
function _C(n,i) {
  let l=i+1;
  for(; l<n.length&&/\s/.test(n[l]); )l++;
  if(l>=n.length)return null;
  let r=l;
  if(n[l]==="(") {
    const u=vr(n,l);
    if(u<0)return null;
    for(r=u+1; l>0&&/[\p{L}\p{N}]/u.test(n[l-1]); )l--;
    l>0&&n[l-1]==="√"&&l--
  } else if((n[r]==="+"||n[r]==="-"||n[r]==="−")&&r++,n[r]==="√") {
    for(r++; r<n.length&&pf(n[r]); )r++;
    if(n[r]==="(") {
      const u=vr(n,r);
      u>=0&&(r=u+1)
    }
  } else {
    for(; r<n.length&&pf(n[r]); )r++;
    if(n[r]==="(") {
      const u=vr(n,r);
      u>=0&&(r=u+1)
    }
  }
  if(n[r]==="^")if(r++,n[r]==="(") {
    const u=vr(n,r);
    u>=0&&(r=u+1)
  } else for(; r<n.length&&/[\p{L}\p{N}]/u.test(n[r]); )r++;
  return r>l?[l,r]:null
}
function NC(n,i) {
  const l=[];
  for(let r=0; r<i; r++)if(n[r]==="(") {
    let u=r-1;
    for(; u>=0&&/\s/.test(n[u]); )u--;
    l.push(u>=0&&n[u]==="^")
  } else n[r]===")"&&l.pop();
  return l.some(Boolean)
}
function Vb(n,i=!1) {
  const l=[];
  let r=0,u=0;
  for(; u<n.length; ) {
    const f=n.indexOf("/",u);
    if(f<0)break;
    if(u=f+1,NC(n,f))continue;
    const d=zb(n,f),h=_C(n,f);
    !d||!h||d[0]<r||(d[0]>r&&l.push(L.jsx(Or.Fragment, {
      children:a0(n.slice(r,d[0]))
    },`text-${r}`)),l.push(L.jsx(mf, {
      num:Ps(n.slice(d[0],d[1])),den:Ps(n.slice(h[0],h[1])),exponent:i
    },`fraction-${f}`)),r=h[1])
  }
  return r<n.length&&l.push(L.jsx(Or.Fragment, {
    children:a0(n.slice(r))
  },`text-${r}`)),l.length===0?"":l.length===1?l[0]:L.jsx(L.Fragment, {
    children:l
  })
}
function a0(n) {
  const i=n.split(/(\^\([^()]*\)|\^[-−]?[\p{L}\p{N}]+)/gu);
  return L.jsx(L.Fragment, {
    children:i.map((l,r)=>/^\^\([^()]*\)$/.test(l)?L.jsx("sup", {
      children:Vb(l.slice(2,-1),!0)
    },r):/^\^[-−]?[\p{L}\p{N}]+$/u.test(l)?L.jsx("sup", {
      children:l.slice(1)
    },r):L.jsx(Or.Fragment, {
      children:l
    },r))
  })
}
function Ps(n) {
  return Vb(n)
}
function yf( {
  text:n
}) {
  const i=U.useRef(null),l=U.useRef(null),r=28,u=10,f=U.useCallback(()=> {
    const d=i.current,h=l.current;
    if(!d||!h)return;
    let p=r;
    for(h.style.fontSize=p+"px"; h.scrollWidth>d.clientWidth&&p>u; )p-=.5,h.style.fontSize=p+"px"
  },[]);
  return U.useEffect(()=> {
    f()
  },[n,f]),U.useEffect(()=> {
    const d=i.current;
    if(!d)return;
    const h=new ResizeObserver(f);
    return h.observe(d),()=>h.disconnect()
  },[f]),L.jsx("div", {
    ref:i,className:"w-full overflow-hidden flex justify-center",children:L.jsx("div", {
      ref:l,className:"font-mono font-bold whitespace-pre text-center leading-snug text-foreground",style: {
        fontSize:r+"px"
      },children:Ps(n)
    })
  })
}
function jC( {
  text:n
}) {
  const[i,l,r,u]=n.slice(3).split("|");
  return L.jsxs("div", {
    className:"flex items-center justify-center gap-6 py-4 text-5xl font-mono font-bold",children:[L.jsx(mf, {
      num:i,den:l
    }),L.jsx("span", {
      className:"text-foreground/70",children:"="
    }),L.jsx(mf, {
      num:r,den:u
    })]
  })
}
function UC( {
  text:n
}) {
  const i=n.indexOf(`
---
`),l=n.slice(0,i),r=n.slice(i+5);
  return L.jsxs("div", {
    className:"w-full flex flex-col items-center gap-3",children:[L.jsx(yf, {
      text:l
    }),L.jsx("div", {
      className:"w-full border-t-2 border-foreground/40"
    }),L.jsx(yf, {
      text:r
    })]
  })
}
function LC() {
  const[n,i]=fT("/practice/:moduleId"),l=i?.moduleId,[r,u]=U.useState(null),[f,d]=U.useState(null),[h,p]=U.useState(!1),[m,g]=U.useState(1),[b,S]=U.useState(0),[k,E]=U.useState(0),T=U.useRef(null),[w,M]=U.useState(!1),[C,_]=U.useState(!1),B=OC(),H=l==="quotientSimplification",[prog,setProg]=U.useState(()=>loadProgress()),[sessionStreak,setSessionStreak]=U.useState(0),[lastReward,setLastReward]=U.useState(null),[toast,setToast]=U.useState(null),[pulseKey,setPulseKey]=U.useState(0);
  if(U.useEffect(()=>H?(screen.orientation?.lock?.("landscape").catch(()=>{}),()=> {
    screen.orientation?.unlock?.()
  }):void 0,[H]),U.useEffect(()=> {
    if(l) {
      const z=Hc.find(K=>K.id===l);
      z?(u(z),d(z.generate?z.generate():{prompt:"",answer:"",steps:[]}),p(!1),g(1),S(0),E(0),setSessionStreak(0),setLastReward(null),setToast(null),T.current=null,M(!1)):(u(null),d(null),p(!1),M(!0))
    }
  },[l]),!n||!l||w)return L.jsxs("div", {
    className:"min-h-[100dvh] bg-background flex flex-col items-center justify-center gap-4 text-foreground",children:[L.jsx("div", {
      className:"text-2xl font-bold",children:"Module not found"
    }),L.jsx("p", {
      className:"text-muted-foreground",children:"That practice module doesn't exist."
    }),L.jsx(kc, {
      href:"/",className:"text-primary hover:underline font-medium",children:"Return to Module List"
    })]
  });
  if(!r||!f)return L.jsx("div", {
    className:"min-h-[100dvh] bg-background flex items-center justify-center font-mono text-muted-foreground",children:"Loading..."
  });
  const handleRecordProgress=isCorrect=> {
    const res=recordAttempt(prog,r.id,r.label,isCorrect,sessionStreak);
    setProg(res.nextProgress),setSessionStreak(res.nextStreak),isCorrect&&(setPulseKey(pk=>pk+1),setLastReward({id:Date.now()+Math.random(),amount:res.gainedXp,mult:res.mult})),res.milestoneText?(setToast({id:Date.now()+Math.random(),text:res.milestoneText}),playTone(res.nextProgress.soundEnabled,"milestone"),triggerStarburst()):playTone(res.nextProgress.soundEnabled,isCorrect?"correct":"incorrect",res.nextStreak)
  },$=()=>p(!0),Y=()=> {
    p(!1),d(r.generate()),g(z=>z+1)
  },X=z=> {
    T.current!==m&&(T.current=m,z?(S(K=>K+1),E(K=>Math.min(5,K+1))):(S(K=>Math.max(0,K-1)),E(K=>Math.max(0,K-1))),handleRecordProgress(z),Y())
  },I=H&&B&&!C;
  return L.jsxs("div", {
    className:"ambient-scene min-h-[100dvh] text-foreground flex flex-col",children:[L.jsx(mb, {
      intensity:.055
    }),L.jsxs("div", {
      className:"ambient-content flex min-h-[100dvh] flex-col",children:[I&&L.jsxs("div", {
        className:"fixed inset-0 z-50 bg-background flex flex-col items-center justify-center gap-6 px-8",children:[L.jsx(pA, {
          size:52,className:"text-primary animate-spin",style: {
            animationDuration:"2.5s"
          }
        }),L.jsx("p", {
          className:"text-foreground text-xl font-bold text-center",children:"Rotate your device"
        }),L.jsx("p", {
          className:"text-muted-foreground text-sm text-center",children:"Landscape mode fits the full expression on one line."
        }),L.jsx("button", {
          onClick:()=>_(!0),className:"mt-2 text-muted-foreground text-sm underline underline-offset-4",children:"Continue in portrait anyway"
        })]
      }),L.jsxs("header", {
        className:"w-full max-w-4xl mx-auto px-6 py-8 flex items-center justify-between",children:[L.jsxs(kc, {
          href:"/",className:"inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors font-medium",children:[L.jsx(iA, {
            size:18
          }),L.jsx("span", {
            children:"Modules"
          })]
        }),L.jsx("div", {
          className:"px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold tracking-wide",children:r.label
        })]
      }),L.jsxs("main", {
        className:"flex-1 w-full px-6 flex flex-col items-center justify-center pb-24",children:[L.jsx(progUI.PracticeProgressHUD, {
          progress:prog,setProgress:setProg,moduleId:r.id,sessionStreak:sessionStreak,lastReward:lastReward,toast:toast
        }),L.jsxs("div", {
          className:"mb-6 flex w-full max-w-md flex-col items-center text-center gap-1.5",children:[L.jsx("div", {
            className:"text-xs font-bold uppercase tracking-[0.24em] text-muted-foreground",children:"Score"
          }),L.jsx(Di.div, {
            initial: {
              opacity:.65,y:4,scale:.9
            },animate: {
              opacity:1,y:0,scale:1
            },transition: {
              duration:.2,ease:"easeOut"
            },className:"font-mono text-3xl font-bold leading-none text-foreground","aria-live":"polite",children:b
          },b)]
        }),L.jsxs("div", {
          className:"w-full text-center mb-6 text-muted-foreground font-medium tracking-widest text-sm uppercase",children:["Question ",m]
        }),L.jsxs("div", {
          className:"w-full bg-card border border-border shadow-sm rounded-3xl p-8 md:p-14 flex flex-col relative",children:[pulseKey>0&&L.jsx("div", {
            className:"pointer-events-none absolute inset-0 rounded-3xl card-correct-pulse"
          },pulseKey),r.component?L.jsx(r.component, {
            onGrade:isCorrect=> {
              S(K=>isCorrect?K+1:Math.max(0,K-1)),g(K=>K+1),handleRecordProgress(isCorrect)
            }
          }):L.jsx(cM, {
            mode:"wait",children:L.jsxs(Di.div, {
              initial: {
                opacity:0,scale:.98
              },animate: {
                opacity:1,scale:1
              },exit: {
                opacity:0,scale:1.02
              },transition: {
                duration:.25,ease:"easeOut"
              },className:"flex-1 flex flex-col w-full",children:[L.jsx("div", {
                className:"flex items-center justify-center py-6",children:f.prompt.startsWith("EQ:")?L.jsx(jC, {
                  text:f.prompt
                }):f.prompt.includes(`
---
`)?L.jsx(UC, {
                  text:f.prompt
                }):L.jsx(yf, {
                  text:f.prompt
                })
              }),L.jsx("div", {
                className:"mt-4 flex flex-col items-center",children:h?L.jsxs(Di.div, {
                  initial: {
                    opacity:0,y:15,filter:"blur(4px)"
                  },animate: {
                    opacity:1,y:0,filter:"blur(0px)"
                  },transition: {
                    duration:.4,ease:"easeOut"
                  },className:"flex flex-col items-center justify-center w-full h-full",children:[L.jsx("div", {
                    className:"text-5xl md:text-6xl font-mono font-bold text-primary mb-8 text-center whitespace-pre-wrap",children:Ps(f.answer)
                  }),f.steps&&f.steps.length>0&&L.jsxs("div", {
                    className:"w-full max-w-xl mb-10 space-y-4 bg-muted/50 rounded-2xl p-6 border border-border/50",children:[L.jsx("div", {
                      className:"text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4 text-center",children:"Breakdown"
                    }),f.steps.map((z,K)=>L.jsxs("div", {
                      className:"flex gap-4 text-left items-start",children:[L.jsxs("span", {
                        className:"text-primary/60 font-mono text-sm mt-0.5 shrink-0 w-4",children:[K+1,"."]
                      }),L.jsx("span", {
                        className:"text-muted-foreground font-mono text-sm md:text-base leading-relaxed",children:Ps(z)
                      })]
                    },K))]
                  }),L.jsxs("div", {
                    className:"grid w-full max-w-xl grid-cols-2 gap-3",children:[L.jsxs(Cr, {
                      type:"button",size:"lg",onClick:()=>X(!1),className:"h-14 rounded-full border border-rose-400/50 bg-rose-500/10 px-4 text-base text-rose-200 hover:bg-rose-500/20 sm:text-lg",children:[L.jsx(bA, {
                        size:20
                      }),"Incorrect"]
                    }),L.jsxs(Cr, {
                      type:"button",size:"lg",onClick:()=>X(!0),className:"h-14 rounded-full bg-emerald-400 px-4 text-base text-emerald-950 hover:bg-emerald-300 sm:text-lg",children:[L.jsx(rA, {
                        size:20
                      }),"Correct"]
                    })]
                  })]
                }):L.jsx("div", {
                  className:"flex items-center justify-center py-6 w-full",children:L.jsxs(Cr, {
                    size:"lg",onClick:$,className:"rounded-full px-8 gap-2 text-lg h-14",children:[L.jsx(fA, {
                      size:22
                    }),"Reveal Answer"]
                  })
                })
              })]
            },m)
          })
        ]})]
      })]
    })]
  })
}
const _b=U.forwardRef(( {
  className:n,...i
},l)=>L.jsx("div", {
  ref:l,className:zi("rounded-xl border bg-card text-card-foreground shadow",n),...i
}));
_b.displayName="Card";
const BC=U.forwardRef(( {
  className:n,...i
},l)=>L.jsx("div", {
  ref:l,className:zi("flex flex-col space-y-1.5 p-6",n),...i
}));
BC.displayName="CardHeader";
const kC=U.forwardRef(( {
  className:n,...i
},l)=>L.jsx("div", {
  ref:l,className:zi("font-semibold leading-none tracking-tight",n),...i
}));
kC.displayName="CardTitle";
const HC=U.forwardRef(( {
  className:n,...i
},l)=>L.jsx("div", {
  ref:l,className:zi("text-sm text-muted-foreground",n),...i
}));
HC.displayName="CardDescription";
const Nb=U.forwardRef(( {
  className:n,...i
},l)=>L.jsx("div", {
  ref:l,className:zi("p-6 pt-0",n),...i
}));
Nb.displayName="CardContent";
const qC=U.forwardRef(( {
  className:n,...i
},l)=>L.jsx("div", {
  ref:l,className:zi("flex items-center p-6 pt-0",n),...i
}));
qC.displayName="CardFooter";
function GC() {
  return L.jsx("div", {
    className:"min-h-screen w-full flex items-center justify-center bg-gray-50",children:L.jsx(_b, {
      className:"w-full max-w-md mx-4",children:L.jsxs(Nb, {
        className:"pt-6",children:[L.jsxs("div", {
          className:"flex mb-4 gap-2",children:[L.jsx(uA, {
            className:"h-8 w-8 text-red-500"
          }),L.jsx("h1", {
            className:"text-2xl font-bold text-gray-900",children:"404 Page Not Found"
          })]
        }),L.jsx("p", {
          className:"mt-4 text-sm text-gray-600",children:"Did you forget to add the page to the router?"
        })]
      })
    })
  })
}
const PC=new Px;
Hc.push(...createNumberSenseModules({
  React:U,jsx:L.jsx,jsxs:L.jsxs,Button:Cr,EyeIcon:fA,CheckIcon:rA,XIcon:bA
}));
const progUI=createProgressionUI({
  React:U,jsx:L.jsx,jsxs:L.jsxs,LinkComponent:kc
});
function YC() {
  return L.jsx($x, {
    client:PC,children:L.jsx(x0, {
      hook:A0,children:L.jsxs(hT, {
        children:[L.jsx(gc, {
          path:"/",component:SR
        }),L.jsx(gc, {
          path:"/practice/:moduleId",component:LC
        }),L.jsx(gc, {
          component:GC
        })]
      })
    })
  })
}
mx.createRoot(document.getElementById("root")).render(L.jsx(YC,{}));
