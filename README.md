# Tímpano

Treino de ouvido em português, gratuito e sem anúncios. Funciona no navegador, pode ser adicionado à tela de início do iPhone e do Android e toca sem internet depois de instalado.

- 29 exercícios: intervalos, graus, notas sobre um drone, acordes, drops, tríades superiores, escalas, harmonia, ritmo e ditados
- Ditados em três tamanhos, de 1 a 16 compassos
- Respostas no teclado ou no braço do violão
- Modo fone, para treinar com a tela apagada

## Arquivos

- `index.html`: o app inteiro (HTML, CSS e JavaScript, sem etapa de build)
- `som/`: amostras dos instrumentos, da percussão e da voz
- `sw.js` e `lista.json`: uso sem internet
- `manifest.webmanifest` e `icone-*.png`: instalação na tela de início

Ao mudar qualquer arquivo, troque também o código em `V`, no começo do `sw.js`. Sem isso, quem já instalou continua na versão antiga.

As melodias e harmonias dos exercícios de corais são de J. S. Bach (domínio público), com trechos extraídos do acervo do projeto music21.

O progresso fica guardado só no aparelho de quem usa. Os créditos dos sons e das fontes estão em Ajustes.
