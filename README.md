# Tímpano

Treino de ouvido em português, gratuito e sem anúncios. Funciona no navegador, pode ser adicionado à tela de início do iPhone e do Android e toca sem internet depois de instalado.

- 31 exercícios, cada um dividido em etapas e níveis curtos (667 no total): intervalos, graus, notas sobre um drone, acordes, drops, tríades superiores, nota da ponta, escalas, a escala de cada acorde, harmonia, ritmo e ditados
- 62 tríades superiores sobre nove bases (7M, 7M(♯5), m7, m(7M), 7, 7(sus4), m7(♭5), °7 e um baixo só), também dentro das tétrades e dos acordes com 9ª, 11ª e 13ª
- Ditados em três tamanhos, de 1 a 16 compassos
- Respostas no teclado ou no braço do violão
- Treino de hoje, com revisão do que a pessoa confunde e dos exercícios esquecidos
- Modo fone, para treinar com a tela apagada
- Cópia do progresso em arquivo, para trocar de celular
- Treino por link: quem ensina escolhe um nível e manda; quem recebe treina sem cadastro e pode devolver o resultado por mensagem. O treino vai escrito no próprio endereço

## Arquivos

- `index.html`: o app inteiro (HTML, CSS e JavaScript, sem etapa de build)
- `som/`: amostras dos instrumentos, da percussão e da voz
- `sw.js` e `lista.json`: uso sem internet
- `manifest.webmanifest` e `icone-*.png`: instalação na tela de início

Ao mudar qualquer arquivo, troque também o código em `V`, no começo do `sw.js`. Sem isso, quem já instalou continua na versão antiga. Quem está com o app aberto recebe um aviso para atualizar com um toque.

Os sons e ícones só são baixados de novo quando mudam. Por isso, ao trocar um deles, atualize também a impressão digital em `PESADOS`, no `sw.js`: são os 16 primeiros caracteres de `sha256sum som/piano.bin`.

Os níveis são guardados pela posição na lista `niveis` de cada exercício. Para criar um nível, ponha-o no fim da lista e escolha o lugar dele em `BLOCOS`: assim ninguém perde o progresso.

As melodias e harmonias dos exercícios de corais são de J. S. Bach (domínio público), com trechos extraídos do acervo do projeto music21.

O progresso fica guardado só no aparelho de quem usa. Os créditos dos sons e das fontes estão em Ajustes.
