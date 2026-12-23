# Painel de Banners para igrejas

Site estático, sem servidor e sem cadastro. A pessoa escolhe um dos 30 modelos, coloca as fotos,
preenche as informações e baixa o banner em alta resolução. As fotos ficam no aparelho.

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
| `js/templates1.js`, `templates2.js`, `templates3.js` | Os 30 modelos |
| `js/cutout.js` | Retirada do fundo da foto no próprio aparelho (@imgly/background-removal) |
| `js/rascunhos.js` | Guarda os banners em andamento no navegador |
| `js/exemplos.js` | Cópia das fotos de exemplo, usada só quando o site é aberto com dois cliques |
| `js/util.js` | Cores, contraste e datas |

## O que fica guardado no navegador

Nome, endereço e logo da igreja, favoritos, últimos modelos abertos e rascunhos com fotos. Tudo fica só naquele
navegador. Limpar os dados do site apaga essas informações.

## Criar ou ajustar um modelo

1. Copie um bloco `T({...})` em `js/templates*.js` e troque o `id` e o `name`.
2. Em `cat`, coloque as categorias. Os filtros da tela inicial são montados a partir delas.
3. Em `quando`, diga o dia do culto: `dom`, `seg`, `ter`, `qua`, `qui`, `sex`, `sab`, `natal` ou `virada`.
   A data sugerida e os atalhos de data saem daí. Sem `quando`, vale domingo.
4. Em `draw(r)`, desenhe na ordem das camadas, em uma folha de 1080 por 1920. O formulário mostra só os
   campos que o desenho usa.

Regras que o motor já aplica:

- `U.ajusta(cor, fundo, 4.5)` clareia ou escurece uma cor até o texto ficar legível. Use sempre que a cor
  principal puder ser trocada.
- Nome ou endereço comprido passa para duas ou três linhas antes de ficar pequeno. `cresce: 'cima'` ou
  `cresce: 'baixo'` diz para que lado há espaço.
- Se mesmo assim o texto ficar difícil de ler, a tela avisa embaixo do campo e antes de baixar.

## Internet

Na primeira vez o navegador baixa as letras (Google Fonts) e o programa que tira o fundo das fotos
(cerca de 55 MB, jsDelivr e IMG.LY). Depois fica guardado. Sem internet, o banner usa a foto inteira, com a borda suave.

## Licença do recorte de fundo

O programa que tira o fundo (`@imgly/background-removal`) usa a licença AGPL 3.0. Para uso próprio não muda nada.
Se o site for vendido ou virar produto fechado, confira a licença antes ou contrate a versão comercial da IMG.LY.

## Fotos de exemplo

As pessoas que aparecem antes do envio das fotos estão em `assets/exemplos/` (licença CC0, ver `CREDITOS.md`).
Elas aparecem só na prévia, nunca no arquivo baixado.
