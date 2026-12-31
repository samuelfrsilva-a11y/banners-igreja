# Painel de Banners para a Assembleia de Deus

Site estático, sem servidor e sem cadastro. A pessoa escolhe um dos 82 modelos, troca os textos e
baixa o banner em alta resolução. São 55 modelos com fotos (30 refeitos a partir das artes da pasta `referencias/` e 25 novos) e 27
com cenas realistas, sem pessoas. Toda categoria tem pelo menos sete modelos. Todos saem no tamanho do status, do feed e quadrado.
As fotos ficam no aparelho.

## Como abrir

- **No computador:** dois cliques em `index.html`. Tudo funciona. A única diferença é que a tela para por
  alguns segundos enquanto o fundo de cada foto é retirado.
- **Sem essa pausa:** use `iniciar.bat` (precisa do Python). Ele abre o mesmo site em http://localhost:8080.
- **No celular ou para outras pessoas:** publique a pasta em uma hospedagem de site estático
  (Netlify, Vercel, Cloudflare Pages, GitHub Pages). Não há nada para configurar.

As pastas `design/` e `referencias/` são material de criação. O site não usa nenhuma das duas, então
não precisam ser publicadas.

## O que cada arquivo faz

| Arquivo | Função |
|---|---|
| `index.html`, `css/app.css` | Estrutura e visual das telas |
| `js/app.js` | Telas: vitrine, modelos, dados da igreja, edição, conferência e download |
| `js/palco3d.js` | Vitrine 3D do topo (WebGL, sem biblioteca). Sem 3D no aparelho, entra uma versão mais simples |
| `js/engine.js` | Motor que desenha o banner em camadas: fundo, textos, pessoas e efeitos |
| `js/core.js` | Campos do formulário e peças de desenho usadas por vários modelos |
| `js/fotos1.js` a `fotos4.js` | Os 55 modelos com fotos. Os 25 da versão 7 estão no `fotos4.js` |
| `js/moldes.js` | Lugar e tamanho exatos de cada pessoa em cada modelo, medidos nas imagens do modelo |
| `js/gente.js` | Encaixa a foto enviada no molde, desenha os títulos e ajusta o banner ao feed e ao quadrado |
| `js/rosto.js` | Acha o rosto na foto, no próprio aparelho e sem internet (pico.js, licença MIT) |
| `js/enfeites.js` | Nome da igreja e peças de letra usadas por vários modelos |
| `js/selo.js` | A logo no canto de cima e a regra que não deixa nada ficar embaixo dela |
| `js/selo-dados.js`, `assets/logo/` | A logo recortada rente às letras: tamanho grande, pequenos (letras claras e escuras) e ícone da aba. O arquivo original está em `design/logo/` |
| `js/templates4.js` a `templates6.js` | Os 27 modelos com cenas realistas, sem pessoas. O `templates6.js` usa fotografias de paisagem e de ambiente |
| `js/cenas.js` | Carrega as imagens, aplica a cor escolhida, as letras do título e o encaixe dos textos |
| `js/desenhos.js` | Linha de data e hora, símbolos e itens que a pessoa adiciona |
| `assets/fontes/` | As letras, guardadas junto do site (licença OFL, ver `CREDITOS.md` da pasta) |
| `assets/cenas/` | As imagens: `nome.webp` (editor e arquivo final), `nome-p.webp` (galeria) e as cópias `.js`, usadas só com dois cliques |
| `js/cutout.js` | Retirada do fundo da foto no próprio aparelho (@imgly/background-removal) |
| `js/rascunhos.js` | Guarda os banners em andamento no navegador |
| `js/util.js` | Cores, contraste e datas |

## O que fica guardado no navegador

Nome, endereço e logo da igreja, favoritos, últimos modelos abertos e rascunhos com fotos, itens adicionados e textos escondidos. Tudo fica só naquele
navegador. Limpar os dados do site apaga essas informações.

## Tirar e pôr itens no banner

- **Tirar:** o botão de olho ao lado de cada campo esconde aquele texto só naquele banner. O que foi escrito não se perde.
- **Pôr:** em Textos, "Adicionar ao banner" traz frase, selo e símbolo. A pessoa arrasta no banner, muda cor, tamanho e giro.
- **Trocar de versão:** 19 modelos com fotos têm uma versão sem pessoas, e o botão leva os textos junto.

## Foto no lugar certo

Ao receber uma foto, o painel tira o fundo, acha o rosto e coloca esse rosto no mesmo ponto e no mesmo tamanho da pessoa do modelo.
Foto de casal ou de equipe ocupa o espaço do grupo inteiro. Se quiser outro enquadramento, arraste a pessoa no banner ou use os botões de tamanho.
Foto da cintura para cima encaixa melhor: retrato só do rosto deixa a parte de baixo do banner sem corpo.

## Logo e nome da igreja

A logo da Igreja Evangélica Assembleia de Deus Maravilha SC já vem no sistema. Ela aparece em círculo no canto de cima, à esquerda, nos 82 modelos e
nos três formatos, e também no topo do site, na tela de carregamento e no ícone da aba.

É a logo original, solta sobre o banner, sem círculo nem borda atrás. As letras em volta dela são brancas no arquivo e sumiriam em fundo claro; por isso o
motor olha a cor do fundo naquele canto e usa letras brancas no escuro e azul-escuras no claro. O desenho e as cores do símbolo não mudam. O tamanho e a
distância da borda em cada formato ficam na linha `LADO` de `js/selo.js`.

- **Tirar de um banner só:** em Textos, no grupo Igreja, desligue "Mostrar a logo neste banner".
- **Trocar ou remover de todos:** botão "Minha igreja". A logo nova também entra em círculo. "Voltar à logo da igreja" traz a original de volta.
- **Nada embaixo da logo:** depois de desenhar, o motor confere se algum texto ou rosto ficou embaixo do selo. Se ficou, passa o título para o lado, desce
  o bloco ou diminui o grupo de pessoas, e desenha de novo. Vale também para os textos que a pessoa escrever (`js/selo.js`).

O nome escrito no banner é "Igreja Evangélica Assembleia de Deus Maravilha SC" e pode ser mudado em "Minha igreja". Sem logo, os 52 primeiros modelos
mostram a Bíblia com a chama ao lado do nome, e dá para desligar esse símbolo.

## Cores da igreja no site

As cores da logo aparecem só em detalhe: azul no que está escolhido ou em foco, amarelo no aviso, vermelho no favorito e um traço fino com as três na
faixa da igreja. Os botões de ação continuam pretos. Os tons ficam no começo de `css/app.css` (`--folha`, `--azul`, `--ceu`, `--chama`, `--brasa`).
O azul, o amarelo e o vermelho da logo também estão entre as opções de "Cor principal" do banner.

## Letra do título

Nos modelos sem pessoas, a última etapa traz "Letra do título": Forte, Clássica, Elegante e Moderna. As quatro ficam em `VOZES`, em `js/cenas.js`.

## Letras dos modelos

São sete famílias principais, na proporção original: Anton nos títulos fortes, DM Serif Display e Gloock nos elegantes, Montserrat e
Barlow Condensed nos textos, Allura e Playball nas linhas em letra de mão. A palavra do título usa uma letra só, sempre inteira dentro do banner.

Em computadores com a suavização de letras do Windows desligada, o navegador desenha texto com degraus. O painel percebe isso e desenha as
letras dos banners maiores, reduzindo depois, então a prévia e o arquivo baixado saem lisos (`escreve`, em `js/engine.js`).

## Criar ou ajustar um modelo

1. Copie um bloco `T({...})` em `js/fotos*.js` ou `js/templates*.js` e troque o `id` e o `name`.
2. Em `cat`, coloque as categorias. Os filtros da tela inicial são montados a partir delas.
3. Em `quando`, diga o dia do culto: `dom`, `seg`, `ter`, `qua`, `qui`, `sex`, `sab`, `natal` ou `virada`.
   A data sugerida e os atalhos de data saem daí. Sem `quando`, vale domingo.
4. Em `draw(r)`, desenhe na ordem das camadas, em uma folha de 1080 por 1920. O formulário mostra só os
   campos que o desenho usa.

Só nos modelos com fotos:

- `z` diz a altura de cada parte no 9:16 (`topo`, `titulo`, `pe`). No feed e no quadrado, o painel encolhe e reposiciona cada parte sem cobrir os rostos.
- `r.zona('titulo', () => {...})` desenha uma parte. `r.gente(['p2', 'p1'])` desenha as pessoas, de trás para a frente.
- `z.esq: 80` mantém a margem esquerda do texto nos outros formatos, e `z.folga` diz quanto do corpo aparece abaixo do queixo no feed e no quadrado.
- `some: [y0, y1]` em cada foto é a faixa em que o corpo desaparece atrás do título.
- `grupo: true` é para foto de casal ou de equipe.
- `r.bloco(texto, [x0, y0, x1, y1], {...})` põe o título no maior tamanho que cabe naquela caixa, sem esticar a letra (o ajuste de largura é de no máximo 5%).

Só nos modelos sem pessoas:

- `cena: 'nome'` diz qual imagem de `assets/cenas/` o modelo usa. Nos modelos de `templates4.js` e `templates5.js` ela é quadrada e entra com `r.cena`. Nos de
  `templates6.js` ela é vertical, com 2160 por 3840, e entra com `r.fundo({ ay })`, em que `ay` diz a parte visível no feed e no quadrado (0 é o topo, 1 é a base).
- `r.cena('nome', { dx, dy, zoom, tom, guarda })` desenha o fundo. `dx` e `dy` deslocam a imagem, `tom` é a força da cor que a
  pessoa escolhe e `guarda` marca o objeto que mantém a cor real.
- `r.sombra(de, até, força)` escurece uma faixa para o texto ficar legível. Os valores são frações da altura.
- `r.kit({...}).pilha([...])` empilha título, frase e data com o respiro certo e encolhe tudo junto se não couber.
- `base: 'id'` liga o modelo à versão com fotos. `antes` guarda as cores da versão anterior, para os rascunhos antigos.
- `oculto: ['campo']` deixa um texto opcional fora do banner até a pessoa colocar. Vale para qualquer modelo.

`livre: true`, presente em todos, faz o modelo se redesenhar em cada formato. A altura vem em `r.H`: 1920 no status, 1350 no feed e 1080 no quadrado.

Regras que o motor já aplica:

- `U.ajusta(cor, fundo, 4.5)` clareia ou escurece uma cor até o texto ficar legível. Use sempre que a cor
  principal puder ser trocada.
- Nome ou endereço comprido passa para duas ou três linhas antes de ficar pequeno. `cresce: 'cima'` ou
  `cresce: 'baixo'` diz para que lado há espaço.
- Se mesmo assim o texto ficar difícil de ler, a tela avisa embaixo do campo e antes de baixar.

## Internet

As letras já vêm com o site. Na primeira foto, o navegador baixa o programa que tira o fundo
(cerca de 55 MB, jsDelivr e IMG.LY). Depois ele fica guardado. Sem internet, o banner usa a foto inteira, com a borda suave.

## Licença do recorte de fundo

O programa que tira o fundo (`@imgly/background-removal`) usa a licença AGPL 3.0. Para uso próprio não muda nada.
Se o site for vendido ou virar produto fechado, confira a licença antes ou contrate a versão comercial da IMG.LY.

## Cenas realistas

Os 22 primeiros modelos sem pessoas usam cenas modeladas e renderizadas em 3D (Blender) para este projeto. Os 30 da versão 7 usam
imagens geradas por IA para este projeto. Nenhuma é foto de banco nem cópia de trabalho de outra pessoa. A origem de cada uma está em `assets/cenas/CREDITOS.md`.

Para trocar uma cena por uma foto da igreja: salve a foto quadrada, com 1440 por 1440, em `.webp` e com o mesmo nome. Faça outra com
800 por 800 e o nome terminando em `-p`. Para abrir com dois cliques, o arquivo `.js` de mesmo nome também precisa ser refeito.

## Pessoas de exemplo

Nos 30 primeiros modelos com foto, as pessoas que aparecem antes do envio saíram das artes da pasta `referencias/`, marcadas como feitas com IA.
Nos 25 da versão 7, elas foram geradas por IA só com texto, sem partir da foto de ninguém: são pessoas que não existem.
Todas aparecem só na prévia, nunca no arquivo baixado. A origem de cada imagem está em `assets/cenas/CREDITOS.md`.
