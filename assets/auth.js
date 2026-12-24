/* Monarck News — login (Supabase Auth, plano grátis)
   =====================================================
   COMO ATIVAR (quando o Rodrigo aprovar):
   1. Criar conta grátis em https://supabase.com e um projeto novo.
   2. No painel: Authentication -> Providers -> ativar Email e Google.
   3. Em Project Settings -> API, copiar a "Project URL" e a chave
      "anon public" e colar nas duas linhas abaixo.
   4. Em Authentication -> URL Configuration, colocar a URL do site
      (ex.: https://monarcknews.github.io) como Site URL.
   A chave "anon" é pública por natureza (pode ir no código do site);
   quem protege os dados são as regras do Supabase. NUNCA colar aqui
   a chave "service_role".
   O que o login libera no futuro: comentar nas postagens, salvar
   favoritos e receber aviso de lançamento. Por enquanto: tela e estrutura. */
const SUPABASE_URL = "https://zckmfyqrjtakooruohdg.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_N_uFgBzq7dOzq4YT0IsuSQ_eSDPijHf"; // chave pública (publishable)

const base = location.pathname.includes("/posts/") ? "../" : "";
let sb = null;

async function supabaseClient() {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return null;
  if (sb) return sb;
  await new Promise((ok, err) => {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
    s.onload = ok; s.onerror = err;
    document.head.appendChild(s);
  });
  sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  return sb;
}
/* Pra página entrar.html (login por QR) reaproveitar o mesmo cliente */
window.MonarckAuth = { client: supabaseClient, url: SUPABASE_URL };

function esc(t) { const d = document.createElement("div"); d.textContent = t || ""; return d.innerHTML; }

/* Cabeçalho: "Entrar" quando deslogado; nome/avatar + "Sair" quando logado */
async function renderAuthArea() {
  const area = document.getElementById("auth-area");
  if (!area) return;
  const client = await supabaseClient().catch(() => null);
  const user = client ? (await client.auth.getUser()).data.user : null;
  if (!user) {
    /* Login feito pelo QR da TV fica guardado neste aparelho */
    const tvEmail = localStorage.getItem("monarck-tv-email");
    if (tvEmail) {
      area.innerHTML = `<span class="user-chip"><span class="user-ini">${esc(tvEmail[0].toUpperCase())}</span><b>${esc(tvEmail)}</b></span>
        <a class="login-btn" href="#" id="sair-tv">Sair</a>`;
      document.getElementById("sair-tv").onclick = e => {
        e.preventDefault();
        localStorage.removeItem("monarck-tv-email");
        location.reload();
      };
      return;
    }
    area.innerHTML = `<a class="login-btn" href="${base}entrar.html">Entrar</a>`;
    return;
  }
  const nome = user.user_metadata?.full_name || user.user_metadata?.name || user.email;
  const avatar = user.user_metadata?.avatar_url;
  area.innerHTML = `<span class="user-chip">${avatar ? `<img src="${esc(avatar)}" alt="">` : `<span class="user-ini">${esc(nome[0].toUpperCase())}</span>`}<b>${esc(nome)}</b></span>
    <a class="login-btn" href="#" id="sair">Sair</a>`;
  document.getElementById("sair").onclick = async e => {
    e.preventDefault();
    await client.auth.signOut();
    location.reload();
  };
}
renderAuthArea();

/* Página de login (login.html) */
const msg = document.getElementById("auth-msg");
function aviso(texto, ok) {
  if (!msg) return;
  msg.textContent = texto;
  msg.className = "auth-msg " + (ok ? "ok" : "erro");
}
async function precisaAtivar() {
  const client = await supabaseClient().catch(() => null);
  if (!client) aviso("O login já está pronto, só falta ativar: criar a conta grátis no Supabase e colar a chave no site. Avisamos aqui quando abrir pra galera!");
  return client;
}

const formEntrar = document.getElementById("form-entrar");
if (formEntrar) formEntrar.onsubmit = async e => {
  e.preventDefault();
  const client = await precisaAtivar(); if (!client) return;
  const { error } = await client.auth.signInWithPassword({
    email: document.getElementById("entrar-email").value.trim(),
    password: document.getElementById("entrar-senha").value
  });
  if (error) return aviso("Não deu pra entrar: confira e-mail e senha.");
  passoInscricao();
};

const formCriar = document.getElementById("form-criar");
if (formCriar) formCriar.onsubmit = async e => {
  e.preventDefault();
  const client = await precisaAtivar(); if (!client) return;
  const { error } = await client.auth.signUp({
    email: document.getElementById("criar-email").value.trim(),
    password: document.getElementById("criar-senha").value,
    options: { data: { full_name: document.getElementById("criar-nome").value.trim() } }
  });
  if (error) return aviso("Não deu pra criar a conta: " + error.message);
  passoInscricao("Conta criada! Confirme pelo e-mail que a gente te mandou — e já aproveita o passo final:");
};

const btnGoogle = document.getElementById("btn-google");
if (btnGoogle) btnGoogle.onclick = async () => {
  const client = await precisaAtivar(); if (!client) return;
  await client.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + location.pathname.replace("login.html", "index.html") } });
};

const linkEsqueci = document.getElementById("esqueci");
if (linkEsqueci) linkEsqueci.onclick = async e => {
  e.preventDefault();
  const client = await precisaAtivar(); if (!client) return;
  const email = document.getElementById("entrar-email").value.trim();
  if (!email) return aviso("Escreve seu e-mail no campo acima e clica de novo em “Esqueci minha senha”.");
  const { error } = await client.auth.resetPasswordForEmail(email);
  aviso(error ? "Não deu pra enviar: confira o e-mail." : "Te mandamos um e-mail pra trocar a senha.", !error);
};

/* Abas Entrar / Criar conta */
document.querySelectorAll(".auth-tab").forEach(tab => tab.onclick = () => {
  document.querySelectorAll(".auth-tab").forEach(t => t.classList.toggle("on", t === tab));
  document.getElementById("form-entrar").classList.toggle("hidden", tab.dataset.aba !== "entrar");
  document.getElementById("form-criar").classList.toggle("hidden", tab.dataset.aba !== "criar");
  if (msg) msg.textContent = "";
});

/* Passo final do cadastro/login: chamar pra inscrever no @Monarck.
   Inscrição automática NÃO existe nas regras do YouTube — só com a
   pessoa clicando e confirmando na conta Google dela. O link com
   sub_confirmation=1 abre o YouTube já pedindo essa confirmação;
   quem entrou com Google confirma com um clique, sem trocar de conta. */
function passoInscricao(texto) {
  const forms = document.getElementById("auth-forms");
  const passo = document.getElementById("passo-inscricao");
  if (!forms || !passo) { location.href = "index.html"; return; }
  if (texto) passo.querySelector("p").textContent = texto;
  forms.classList.add("hidden");
  passo.classList.remove("hidden");
  renderAuthArea();
}

/* Banner pra quem está logado lembrando de inscrever no canal.
   (O site não sabe se a pessoa já é inscrita — por isso o "já sou".) */
async function bannerInscricao() {
  if (localStorage.getItem("monarck-ja-inscrito")) return;
  const client = await supabaseClient().catch(() => null);
  if (!client) return;
  const user = (await client.auth.getUser()).data.user;
  if (!user) return;
  const b = document.createElement("div");
  b.className = "sub-banner";
  b.innerHTML = `<div class="wrap"><b>Já é inscrito no @Monarck? Vídeo novo seg/qua/sex às 19h.</b>
    <span><a class="subscribe" href="https://www.youtube.com/@Monarck?sub_confirmation=1" target="_blank" rel="noopener">▶ Inscrever-se</a>
    <button id="ja-inscrito" title="Já sou inscrito">✕</button></span></div>`;
  document.querySelector("header").after(b);
  document.getElementById("ja-inscrito").onclick = () => {
    localStorage.setItem("monarck-ja-inscrito", "1");
    b.remove();
  };
}
bannerInscricao();
