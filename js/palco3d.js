/* Vitrine 3D do topo: os banners reais em um estúdio claro, com sombra e reflexo no chão, na luz da cor do banner do centro.
   WebGL2 puro, sem biblioteca.
   Palco.criar(canvas, opcoes) devolve null quando o aparelho não tem WebGL2 (a página usa a versão simples). */
(function () {
  const ALT = 2.7, LARG = (ALT * 9) / 16, CHAO = -ALT / 2 - 0.05;

  /* ---------- contas de 3D (matrizes 4x4 por coluna) ---------- */
  const mul = (a, b) => {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let l = 0; l < 4; l++) o[c * 4 + l] = a[l] * b[c * 4] + a[4 + l] * b[c * 4 + 1] + a[8 + l] * b[c * 4 + 2] + a[12 + l] * b[c * 4 + 3];
    return o;
  };
  const perspectiva = (fov, asp, n, f) => { const t = 1 / Math.tan(fov / 2); return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, (2 * f * n) / (n - f), 0]); };
  const camera = (olho, alvo) => {
    const z = norma([olho[0] - alvo[0], olho[1] - alvo[1], olho[2] - alvo[2]]), x = norma(cruz([0, 1, 0], z)), y = cruz(z, x);
    const d = (v) => -(v[0] * olho[0] + v[1] * olho[1] + v[2] * olho[2]);
    return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, d(x), d(y), d(z), 1]);
  };
  const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norma = (v) => { const k = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / k, v[1] / k, v[2] / k]; };
  /* posição, giro no eixo vertical e tamanho */
  const lugar = (x, y, z, giro, w, h) => { const c = Math.cos(giro), s = Math.sin(giro); return new Float32Array([c * w, 0, -s * w, 0, 0, h, 0, 0, s, 0, c, 0, x, y, z, 1]); };
  const limita = (v, a, b) => Math.max(a, Math.min(b, v));
  const suave = (t) => { t = limita(t, 0, 1); return t * t * (3 - 2 * t); };

  /* ---------- programas ---------- */
  const TOPO = '#version 300 es\nprecision highp float;\n';
  const FUNDO_V = TOPO + 'out vec2 vUv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);vUv=p;gl_Position=vec4(p*2.-1.,0.,1.);}';
  const FUNDO_F = TOPO + `in vec2 vUv;out vec4 o;
uniform vec2 uRes;uniform vec3 uTinta;uniform float uLiga;uniform float uChao;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
void main(){
  float asp=uRes.x/uRes.y;vec2 p=vec2((vUv.x-.5)*asp,vUv.y-.56);float r=length(p*vec2(.62,1.));
  vec3 c=mix(vec3(.952,.952,.946),vec3(.835,.835,.826),smoothstep(.05,1.05,r));
  /* a parede pega um pouco da cor do banner do centro */
  c=mix(c,mix(vec3(.93),uTinta,.62),uLiga*.20*exp(-r*r*2.4));
  /* chão: um tom abaixo da parede, com a dobra macia */
  float ch=smoothstep(uChao+.05,uChao-.10,vUv.y);
  c=mix(c,vec3(.885,.885,.877)*mix(1.,.94,clamp((uChao-vUv.y)*2.,0.,1.)),ch*.7);
  c+=(h1(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))-.5)/160.;
  o=vec4(c,1.);
}`;
  const PAINEL_V = TOPO + `layout(location=0) in vec2 aP;uniform mat4 uM;uniform float uDx;out vec2 vUv;
void main(){vUv=aP+.5;vec4 q=uM*vec4(aP,0.,1.);q.x+=uDx*q.w;gl_Position=q;}`;
  const PAINEL_F = TOPO + `in vec2 vUv;out vec4 o;
uniform sampler2D uTex;uniform float uTem,uLiga,uDim,uAlfa,uRef,uFaixa,uCaixa;uniform vec2 uTam;
float sd(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void main(){
  vec2 m=(vUv-.5)*uTam;float d=sd(m,uTam*.5,.075);float aa=max(fwidth(d),.0008);
  float a=1.-smoothstep(-aa,aa*.4,d);
  if(uCaixa>.5){o=vec4(vec3(.10,.10,.10)*a*uAlfa,a*uAlfa);return;}
  vec3 c=texture(uTex,vec2(vUv.x,1.-vUv.y),uRef*2.6).rgb;
  vec3 apagado=vec3(.80,.80,.79);
  c=mix(apagado,c,uTem*uLiga);
  if(uRef<.5){
    float f=1.-smoothstep(0.,.30,abs(m.x*.86+m.y*.34-uFaixa));
    c+=f*f*.07*uTem;
    c=mix(c,vec3(1.),smoothstep(-.016,-.004,d)*.16);
    c*=uDim;
    o=vec4(c*a*uAlfa,a*uAlfa);
  }else{
    float some=pow(1.-clamp(vUv.y/.42,0.,1.),1.8)*.26;
    o=vec4(c*uDim*a*some*uAlfa,a*some*uAlfa);
  }
}`;
  const BRILHO_F = TOPO + 'in vec2 vUv;out vec4 o;uniform float uForca;void main(){vec2 p=(vUv-.5)*2.;float k=exp(-dot(p,p)*3.4)*smoothstep(1.,.5,length(p))*uForca;o=vec4(0.,0.,0.,k);}';
  function programa(gl, v, f) {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([tipo, fonte]) => {
      const s = gl.createShader(tipo); gl.shaderSource(s, fonte); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); }
    return { p, u };
  }

  function criar(canvas, op) {
    op = op || {};
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'low-power' });
    if (!gl) return null;
    let P;
    try {
      P = { fundo: programa(gl, FUNDO_V, FUNDO_F), painel: programa(gl, PAINEL_V, PAINEL_F), brilho: programa(gl, PAINEL_V, BRILHO_F) };
    } catch (e) { console.error('Vitrine 3D:', e); return null; }

    const quad = gl.createVertexArray(), vazio = gl.createVertexArray();
    const buf = (vao, dados, tam, uso) => { gl.bindVertexArray(vao); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, dados, uso || gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, tam, gl.FLOAT, false, 0, 0); return b; };
    buf(quad, new Float32Array([-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5]), 2);
    const aniso = gl.getExtension('EXT_texture_filter_anisotropic');

    const branca = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, branca);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([204, 204, 201, 255]));

    const itens = Array.from({ length: op.n || 7 }, () => ({ tex: null, cor: [0.8, 0.8, 0.8], liga: 0, quando: 0 }));
    const N = itens.length;
    const est = { pos: 0, alvo: 0, vel: 0, mx: 0, my: 0, cx: 0, cy: 0, W: 0, H: 0, dpr: 1, t0: performance.now(), t: 0, liga: op.quieto ? 1 : 0, foco: op.foco == null ? 0.3 : op.foco, saindo: 0 };
    let vivo = true, visivel = true, pedido = 0, ultimo = 0, sujo = true, matriz = null, olhoAtual = [0, 0, 8];

    const volta = (d) => { d = ((d % N) + N) % N; return d > N / 2 ? d - N : d; };
    const atual = () => ((Math.round(est.alvo) % N) + N) % N;

    /* onde fica cada telão: os do lado recuam e viram para o centro, como em um palco */
    function pose(d) {
      const a = Math.abs(d), s = Math.sign(d);
      return { x: s * (1.72 * Math.min(a, 1) + 1.36 * Math.max(0, a - 1)), z: -0.62 * Math.min(a, 1) - 0.95 * Math.max(0, a - 1), giro: -s * 0.50 * suave(Math.min(a, 1)), dim: 1 - 0.1 * Math.min(a, 1) - 0.08 * limita(a - 1, 0, 1.4), alfa: 1 - suave((a - 2.35) / 0.65) };
    }

    /* aparelho lento: diminui a resolução da cena até ela ficar fluida */
    let quali = 1, somaQ = 0, nQ = 0, antQ = 0;
    function vigia(agora) {
      const d = agora - antQ; antQ = agora;
      if (op.quieto || quali < 0.55 || est.t < 1.5 || d > 250) return;
      somaQ += d;
      if (++nQ < 30) return;
      const media = somaQ / nQ; somaQ = nQ = 0;
      if (media > 40) { quali *= 0.75; redimensionar(); }
    }
    function redimensionar() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(op.dprMax || 2, window.devicePixelRatio || 1) * quali;
      est.W = w; est.H = h; est.dpr = dpr;
      const cw = Math.round(w * dpr), ch = Math.round(h * dpr);
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
      sujo = true; acorda();
    }

    function desenha(agora) {
      const dt = Math.min(0.05, (agora - ultimo) / 1000 || 0.016);
      ultimo = agora;
      est.t = (agora - est.t0) / 1000;
      if (est.liga < 1) est.liga = Math.min(1, est.liga + dt / 1.1);
      /* mola até o banner escolhido */
      if (!arrasto) {
        const f = (est.alvo - est.pos) * 46 - est.vel * 11.5;
        est.vel += f * dt; est.pos += est.vel * dt;
        if (Math.abs(est.alvo - est.pos) < 0.0006 && Math.abs(est.vel) < 0.002) { est.pos = est.alvo; est.vel = 0; }
      }
      est.cx += (est.mx - est.cx) * Math.min(1, dt * 4); est.cy += (est.my - est.cy) * Math.min(1, dt * 4);
      if (est.saindo) est.saindo = Math.min(1, est.saindo + dt / 0.34);

      const asp = est.W / est.H, dx = est.foco;
      const dist = (op.dist || 9.2) - suave(est.saindo) * 3.1;
      const olho = [est.cx * 0.55, 0.62 - est.cy * 0.22, dist];
      olhoAtual = olho;
      const PV = mul(perspectiva(0.46, asp, 0.1, 40), camera(olho, [0, op.mira == null ? 0.12 : op.mira, 0]));
      matriz = PV;
      const proj = (x, y, z) => { const w = PV[3] * x + PV[7] * y + PV[11] * z + PV[15]; return [(PV[0] * x + PV[4] * y + PV[8] * z + PV[12]) / w + dx, (PV[1] * x + PV[5] * y + PV[9] * z + PV[13]) / w]; };
      const chaoT = proj(0, CHAO, -4.2);

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
      gl.useProgram(P.fundo.p); gl.bindVertexArray(vazio);
      gl.uniform2f(P.fundo.u.uRes, canvas.width, canvas.height);
      const c0 = itens[atual()].cor; est.tinta = (est.tinta || c0.slice()).map((v, i) => v + (c0[i] - v) * Math.min(1, dt * 3)); if (est.tinta.some((v, i) => Math.abs(v - c0[i]) > 0.004)) sujo = true;
      gl.uniform3f(P.fundo.u.uTinta, est.tinta[0], est.tinta[1], est.tinta[2]); gl.uniform1f(P.fundo.u.uLiga, suave(est.liga));
      gl.uniform1f(P.fundo.u.uChao, chaoT[1] * 0.5 + 0.5);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      const ordem = itens.map((it, i) => ({ it, i, d: volta(i - est.pos) })).filter((o) => Math.abs(o.d) < 3).sort((a, b) => Math.abs(b.d) - Math.abs(a.d));
      ordem.forEach((o) => {
        o.p = pose(o.d);
        if (o.it.tex && !o.it.quando) o.it.quando = est.t + (op.quieto ? 0 : 0.10 * Math.abs(Math.round(o.d)));
        let l = 0;
        if (o.it.quando) { const k = (est.t - o.it.quando) / 0.55; l = op.quieto ? 1 : limita(k, 0, 1); if (l > 0.05 && l < 0.55) l *= 0.55 + 0.45 * Math.sin(k * 60); if (l < 1) sujo = true; }
        o.l = limita(l, 0, 1);
      });

      gl.bindVertexArray(quad);
      /* sombra de cada banner no chão */
      gl.useProgram(P.brilho.p); gl.uniform1f(P.brilho.u.uDx, dx);
      ordem.forEach((o) => {
        const c = Math.cos(o.p.giro), sn = Math.sin(o.p.giro);
        [[1.18, 0.5, 0.34, 0.02], [1.75, 1.7, 0.2, 0.28]].forEach(([w, h, f, z]) => {
          gl.uniform1f(P.brilho.u.uForca, f * o.p.alfa);
          gl.uniformMatrix4fv(P.brilho.u.uM, false, mul(PV, new Float32Array([c * LARG * w, 0, -sn * LARG * w, 0, sn * h, 0, c * h, 0, 0, 1, 0, 0, o.p.x + sn * z, CHAO, o.p.z + c * z, 1])));
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        });
      });

      const pinta = (o, ref) => {
        const u = P.painel.u, g = o.p.giro;
        gl.uniform1f(u.uRef, ref ? 1 : 0); gl.uniform1f(u.uAlfa, o.p.alfa); gl.uniform1f(u.uDim, o.p.dim);
        gl.uniform1f(u.uLiga, o.l); gl.uniform1f(u.uTem, o.it.tex ? 1 : 0);
        gl.bindTexture(gl.TEXTURE_2D, o.it.tex || branca);
        if (!ref) {
          gl.uniform1f(u.uCaixa, 1);
          gl.uniformMatrix4fv(u.uM, false, mul(PV, lugar(o.p.x - Math.sin(g) * 0.07, 0, o.p.z - Math.cos(g) * 0.07, g, LARG + 0.03, ALT + 0.03)));
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          gl.uniform1f(u.uCaixa, 0);
          gl.uniform1f(u.uFaixa, (est.cx * 0.9 + o.d * 0.8 + Math.sin(est.t * 0.35) * 0.5) * 1.1);
          gl.uniformMatrix4fv(u.uM, false, mul(PV, lugar(o.p.x, 0, o.p.z, g, LARG, ALT)));
        } else gl.uniformMatrix4fv(u.uM, false, mul(PV, lugar(o.p.x, 2 * CHAO, o.p.z, g, LARG, -ALT)));
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };
      gl.useProgram(P.painel.p); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(P.painel.u.uTex, 0); gl.uniform1f(P.painel.u.uDx, dx); gl.uniform2f(P.painel.u.uTam, LARG, ALT); gl.uniform1f(P.painel.u.uCaixa, 0);
      ordem.forEach((o) => pinta(o, true));
      ordem.forEach((o) => pinta(o, false));

      gl.bindVertexArray(null);
    }

    /* só gasta bateria quando a vitrine está na tela e precisa se mexer */
    function quadro(agora) {
      pedido = 0;
      if (!vivo || !visivel || document.hidden) return;
      const mexe = !op.quieto || sujo || est.pos !== est.alvo || arrasto || est.saindo;
      sujo = false;
      vigia(agora);
      desenha(agora);
      if (mexe) acorda();
    }
    function acorda() { if (!pedido && vivo) pedido = requestAnimationFrame(quadro); }

    /* ---------- toque e mouse ---------- */
    let arrasto = null;
    const naTela = (e) => { const r = canvas.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2]; };
    function acerta(e) {
      if (!matriz) return -1;
      const [X, Y] = naTela(e), PV = matriz;
      const lista = itens.map((it, i) => ({ i, d: volta(i - est.pos) })).filter((o) => Math.abs(o.d) < 2.5).sort((a, b) => Math.abs(a.d) - Math.abs(b.d));
      for (const o of lista) {
        const p = pose(o.d), c = Math.cos(p.giro), s = Math.sin(p.giro);
        const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => {
          const x = p.x + a * c * LARG / 2, y = b * ALT / 2, z = p.z - a * s * LARG / 2, w = PV[3] * x + PV[7] * y + PV[11] * z + PV[15];
          return [(PV[0] * x + PV[4] * y + PV[8] * z + PV[12]) / w + est.foco, (PV[1] * x + PV[5] * y + PV[9] * z + PV[13]) / w];
        });
        let dentro = true;
        for (let k = 0; k < 4; k++) { const a = q[k], b = q[(k + 1) % 4]; if ((b[0] - a[0]) * (Y - a[1]) - (b[1] - a[1]) * (X - a[0]) < 0) dentro = false; }
        if (dentro) return o.i;
      }
      return -1;
    }
    const abaixa = (e) => { if (e.button) return; arrasto = { x: e.clientX, y: e.clientY, pos: est.pos, id: e.pointerId, andou: 0, vx: 0, ux: e.clientX, ut: performance.now() }; };
    const move = (e) => {
      if (e.pointerType === 'mouse') { const [X, Y] = naTela(e); est.mx = limita(X - est.foco, -1, 1); est.my = limita(Y, -1, 1); if (!arrasto) canvas.style.cursor = acerta(e) >= 0 ? 'pointer' : 'grab'; }
      if (!arrasto || arrasto.id !== e.pointerId) return;
      const d = e.clientX - arrasto.x; arrasto.andou = Math.max(arrasto.andou, Math.abs(d));
      if (arrasto.andou > 6) {
        if (!arrasto.preso) { arrasto.preso = true; try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* ignora */ } op.aoMexer && op.aoMexer(); }
        const ag = performance.now(); arrasto.vx = (e.clientX - arrasto.ux) / Math.max(8, ag - arrasto.ut); arrasto.ux = e.clientX; arrasto.ut = ag;
        est.pos = arrasto.pos - d / Math.max(150, est.H * 0.42); canvas.style.cursor = 'grabbing'; acorda();
      }
    };
    const solta = (e) => {
      if (!arrasto) return;
      const a = arrasto; arrasto = null; canvas.style.cursor = 'grab';
      if (a.andou > 6) { est.vel = -a.vx * 3; ir(Math.round(est.pos - a.vx * 0.9), true); } else if (e.type === 'pointerup') {
        const i = acerta(e);
        if (i < 0) return;
        if (i === atual()) op.aoEscolher && op.aoEscolher(i); else { op.aoMexer && op.aoMexer(); ir(est.alvo + volta(i - est.alvo), true); }
      }
      acorda();
    };
    canvas.addEventListener('pointerdown', abaixa); canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', solta); canvas.addEventListener('pointercancel', solta);
    canvas.addEventListener('pointerleave', () => { est.mx = est.my = 0; });
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); vivo = false; op.aoPerder && op.aoPerder(); });

    function ir(i, exato) {
      est.alvo = exato ? i : est.alvo + volta(i - est.alvo);
      if (op.quieto) { est.pos = est.alvo; est.vel = 0; }
      sujo = true; acorda(); op.aoMudar && op.aoMudar(atual());
    }

    const io = 'IntersectionObserver' in window ? new IntersectionObserver((l) => { visivel = l[0].isIntersecting; if (visivel) { ultimo = performance.now(); acorda(); } }) : null;
    if (io) io.observe(canvas);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { ultimo = performance.now(); acorda(); } });
    redimensionar();

    return {
      textura(i, origem, cor) {
        const it = itens[i];
        const t = it.tex || gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, origem);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
        it.tex = t; if (cor) it.cor = cor;
        sujo = true; acorda();
      },
      ir, atual,
      passo(n) { ir(Math.round(est.alvo) + n, true); },
      /* a câmera entra no banner antes de abrir a edição */
      entrar() { if (op.quieto) return Promise.resolve(); est.saindo = 0.001; acorda(); return new Promise((r) => setTimeout(r, 300)); },
      voltar() { est.saindo = 0; ultimo = performance.now(); sujo = true; acorda(); },
      ajustar(o) { Object.assign(op, o); if (o.foco != null) est.foco = o.foco; redimensionar(); },
      redimensionar,
    };
  }

  window.Palco = { criar };
})();
