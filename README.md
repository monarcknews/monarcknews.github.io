# Monarck News

Site estático (HTML/CSS/JS puro) de notícias de jogos e consoles, foco em lançamentos.
Pronto para GitHub Pages — ainda NÃO publicado (aguardando o ok do Rodrigo).

## Prévia local
Abrir `index.html` no navegador, ou rodar na pasta:
`python3 -m http.server 8000` e acessar http://localhost:8000

## Publicar no GitHub Pages (quando ele aprovar)
1. Criar conta/organização no GitHub com o nome `monarcknews`
   (o subdomínio grátis sai do nome da conta: monarcknews.github.io).
2. Criar o repositório público `monarcknews.github.io`.
3. Subir todos os arquivos desta pasta pra raiz do repositório.
4. Em Settings → Pages, confirmar a publicação a partir da branch main.
5. Domínio próprio (ex.: monarcknews.com.br) só quando o site render —
   aí é só apontar o DNS, sem perder nada.

## Estrutura
- `index.html` — página inicial (postagens, vídeos do @Monarck, lançamentos, ofertas)
- `posts/` — uma página por postagem
- `assets/style.css`, `assets/app.js`
- `404.html`

## Nova postagem
Copiar um arquivo de `posts/`, trocar título/texto/fonte e adicionar o card
correspondente em `index.html` (com `data-cat`: lancamentos, battlefield,
cod, consoles ou ofertas). Marcar sempre oficial x rumor e citar a fonte.

## Login / conta (tela pronta, aguardando ativação)
- `login.html` — entrar com e-mail/senha ou Google, criar conta
  (nome, e-mail, senha) e "esqueci minha senha".
- Serviço recomendado: **Supabase Auth** (grátis, o mais simples pra
  site estático no GitHub Pages; Firebase também serve, Netlify Identity
  só se hospedar no Netlify). Nenhuma conta foi criada ainda.
- Pra ativar: criar conta grátis no Supabase, ativar Email + Google em
  Authentication → Providers, colar Project URL e chave `anon public`
  no topo de `assets/auth.js` e pôr a URL do site em
  Authentication → URL Configuration. Passo a passo no próprio arquivo.
- Botão "Entrar" no cabeçalho de todas as páginas; logado, mostra
  nome/avatar e "Sair". O login libera no futuro: comentar nas
  postagens, salvar favoritos e receber aviso de lançamento.

## Cadastro → inscrito no canal @Monarck
- Inscrição **automática não existe** nas regras do YouTube: ninguém
  inscreve outra pessoa por cadastro em site. Inscrição só com a
  pessoa clicando e confirmando na conta Google dela — qualquer
  "atalho" seria engajamento falso e põe o canal em risco.
- O caminho certo, já montado: no fim do cadastro/login, passo final
  com botão grande "Inscrever-se no @Monarck"
  (`youtube.com/@Monarck?sub_confirmation=1`, abre o YouTube já
  pedindo a confirmação). Quem entra com Google já está na conta
  certa: um clique confirma.
- Logado no site, um banner lembra de inscrever (com "já sou inscrito"
  pra dispensar). O site não tem como saber quem já é inscrito.
