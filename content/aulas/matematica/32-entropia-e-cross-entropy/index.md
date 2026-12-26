+++
title = "Entropia e cross-entropy"
description = "Quantas perguntas de sim ou não faltam para acertar? Essa conta mede a incerteza e dá nome à loss dos classificadores."
date = "2026-12-24"
weight = 32
slug = "entropia-e-cross-entropy"

[taxonomies]
tags = ["matemática", "probabilidade"]

[extra]
d3 = true
chart_script = "lesson-entropy"
math = true
toc = true
+++

# Vinte perguntas

Sua sobrinha tira uma carta de um baralho de bichos, esconde atrás das costas e manda você adivinhar. Ela só responde sim ou não, como no jogo das vinte perguntas.

O baralho tem oito cartas, uma de cada bicho. Perguntar "é o gato?", "é o cachorro?", um por um, pode acabar na primeira pergunta ou se arrastar até a sétima. Funciona melhor cortar as opções ao meio. Ponha os oito bichos em fila e pergunte "está entre os quatro primeiros?". Qualquer que seja a resposta, sobram quatro. Mais uma pergunta e sobram dois. Na terceira, sobra um. São três perguntas, sempre.

| Cartas diferentes | 2 | 4 | 8 | 16 | 1.024 | 1.048.576 |
|---|---|---|---|---|---|---|
| Perguntas | 1 | 2 | 3 | 4 | 10 | 20 |

A segunda linha é o logaritmo na base 2 da primeira, o contador de multiplicações da aula 4: \\(\\log\_2(8) = 3\\) porque \\(2^3 = 8\\). Com vinte perguntas bem escolhidas dá para separar mais de um milhão de coisas, e é por isso que o jogo funciona.

## Um baralho com favorito

A sobrinha gosta de gato e monta outro baralho de oito cartas, com números que eu inventei: quatro gatos, dois cachorros, um pato e um coelho. Com quatro bichos, cortar ao meio daria duas perguntas por rodada. Agora as chances são diferentes, e compensa perguntar primeiro pelo mais provável: "é gato?". Se não for, "é cachorro?". Se não for, "é pato?", e o terceiro "não" entrega o coelho.

| Bicho | Cartas | Chance | Perguntas até saber |
|---|---|---|---|
| gato | 4 | 1/2 | 1 |
| cachorro | 2 | 1/4 | 2 |
| pato | 1 | 1/8 | 3 |
| coelho | 1 | 1/8 | 3 |

A média é ponderada pelas chances, como o valor esperado da aula 25:

\\[
\\tfrac{1}{2} \\cdot 1 + \\tfrac{1}{4} \\cdot 2 + \\tfrac{1}{8} \\cdot 3 + \\tfrac{1}{8} \\cdot 3 = 0{,}5 + 0{,}5 + 0{,}375 + 0{,}375 = 1{,}75
\\]

A média caiu de 2 para 1,75. Saber quem é o favorito vale um quarto de pergunta por rodada. Cada estratégia é uma árvore de perguntas:

{{ lesson_video(name="vinte-perguntas", title="Animação: a árvore de perguntas equilibrada vira uma árvore torta, com o gato a uma pergunta do começo", caption="Com chances iguais, todo bicho fica a 2 perguntas do começo. Com o gato em metade das cartas, ele sobe para 1, o pato e o coelho descem para 3, e a média cai para 1,75.") }}

# Surpresa

Olhe de novo a tabela. Chance 1/2, uma pergunta. Chance 1/4, duas. Chance 1/8, três. O número de perguntas é o logaritmo de 1 dividido pela chance:

\\[
\\log\_2\\left(\\frac{1}{1/8}\\right) = \\log\_2(8) = 3
\\]

Um resultado com chance 1/8 dá o mesmo trabalho que uma carta entre oito iguais. Esse número é a **surpresa** do resultado. Para um resultado de probabilidade \\(p\\):

\\[
\\text{surpresa} = \\log\_2\\left(\\frac{1}{p}\\right) = -\\log\_2(p)
\\]

As duas formas são iguais pela regra da divisão: \\(\\log\_2(1/p) = \\log\_2(1) - \\log\_2(p)\\), e o log de 1 é zero. A unidade é o **bit**, que é uma resposta de sim ou não.

| Chance do resultado | 1 | 0,9 | 1/2 | 1/8 | 0,01 |
|---|---|---|---|---|---|
| Surpresa (bits) | 0 | 0,152 | 1 | 3 | 6,64 |

O que é certo não surpreende. O que é raro surpreende muito, e a surpresa cresce sem limite quando a chance se aproxima de zero. O 0,152 de pergunta ganha sentido daqui a pouco.

## Surpresas se somam

A sobrinha tira uma carta, devolve ao baralho, embaralha e tira outra. Sai gato e depois pato. As duas tiradas são independentes, e a chance do par é o produto das chances (aula 23): \\(\\tfrac{1}{2} \\cdot \\tfrac{1}{8} = \\tfrac{1}{16}\\). A surpresa do par é \\(\\log\_2(16) = 4\\) bits, que é \\(1 + 3\\). O logaritmo troca o produto das chances pela soma das surpresas, e é por isso que ele está na fórmula. Mexa nas duas chances:

{{ result_chart(id="duas-surpresas", title="A surpresa de dois resultados independentes", description="Figura interativa: dois resultados independentes, A e B, com chances ajustáveis. Com chances 0,5 e 0,125, as surpresas são 1 bit e 3 bits. A chance do par é 0,0625, e a surpresa dele é 4 bits, a soma das duas.") }}

Com chance 1, a barra some: o que é certo não acrescenta nada. E cortar uma chance ao meio acrescenta sempre 1 bit, esteja ela em 0,5 ou em 0,02.

# Entropia

A média de 1,75 pergunta era a média das surpresas, cada uma pesada pela sua chance. Essa média se chama **entropia** da tabela de chances:

\\[
H(p) = \\sum\_{i=1}^{K} p\_i \\, \\log\_2\\left(\\frac{1}{p\_i}\\right) = -\\sum\_{i=1}^{K} p\_i \\, \\log\_2(p\_i)
\\]

Lê-se "agá de p". O \\(K\\) é o número de resultados possíveis, \\(p\_i\\) é a chance do resultado \\(i\\), e \\(\\log\_2(1/p\_i)\\) é a surpresa dele. O \\(p\\) dentro dos parênteses é a tabela inteira. Na notação da aula 25, a entropia é o valor esperado da surpresa: \\(H(p) = \\mathbb{E}[-\\log\_2 p(X)]\\).

A conta é de Claude Shannon (1948, "A Mathematical Theory of Communication", Bell System Technical Journal), que queria saber quantos zeros e uns são necessários, em média, para transmitir uma mensagem. Cada zero ou um responde a uma pergunta de sim ou não.

| Tabela de chances | Entropia (bits) |
|---|---|
| moeda honesta, \\((0{,}5; \\; 0{,}5)\\) | \\(0{,}5 \\cdot 1 + 0{,}5 \\cdot 1 = 1\\) |
| moeda viciada, \\((0{,}9; \\; 0{,}1)\\) | \\(0{,}9 \\cdot 0{,}152 + 0{,}1 \\cdot 3{,}322 \\approx 0{,}469\\) |
| resultado certo, \\((1; \\; 0)\\) | 0 |
| \\(K\\) resultados com chances iguais | \\(\\log\_2(K)\\) |

A entropia mede a dúvida de quem ainda não viu o resultado. Sem dúvida, ela é zero. Com \\(K\\) resultados, o máximo é \\(\\log\_2(K)\\), com chances iguais, e o argumento vem mais adiante. Na linha do resultado certo aparece \\(0 \\cdot \\log\_2(1/0)\\), que não existe. Combina-se que esse termo vale 0, porque é para lá que a conta vai: com \\(p = 0{,}001\\), o termo é \\(0{,}001 \\cdot 9{,}97 \\approx 0{,}01\\).

Monte o seu baralho:

{{ result_chart(id="baralho", title="A entropia de um baralho de bichos", description="Figura interativa: quatro controles escolhem quantas cartas de cada bicho há no baralho. Com 4, 2, 1 e 1 cartas, as parcelas da entropia são 0,5, 0,5, 0,375 e 0,375, e a soma é 1,75 bit. O máximo com quatro bichos é 2 bits.") }}

No baralho inicial, o coelho surpreende três vezes mais que o gato, mas aparece quatro vezes menos, e a parcela dele na entropia é menor. Com o mesmo número de cartas para todos, a entropia chega ao teto de 2 bits. Com um bicho só, ela é zero.

## O que quer dizer 0,469 pergunta

Com a moeda viciada, ninguém descobre uma jogada com menos de uma pergunta, e a entropia diz 0,469. O truque é perguntar por duas jogadas de uma vez. Os pares são cara-cara, com chance 0,81, cara-coroa e coroa-cara, com 0,09 cada, e coroa-coroa, com 0,01. Perguntando nessa ordem:

\\[
0{,}81 \\cdot 1 + 0{,}09 \\cdot 2 + 0{,}09 \\cdot 3 + 0{,}01 \\cdot 3 = 1{,}29
\\]

São 1,29 pergunta para duas jogadas, 0,645 por jogada. Com grupos de três, a média por jogada cai para 0,533, e com grupos de quatro, para 0,493. Com grupos grandes o bastante, ela chega tão perto de 0,469 quanto você quiser, sem nunca passar para baixo. É um dos resultados centrais do artigo de Shannon, que eu não vou demonstrar. A entropia é o piso: nenhuma estratégia pergunta menos que isso, em média.

## Bits e nats

Nas losses de ML o logaritmo é o natural, e a unidade passa a se chamar **nat**. Para converter, escreva \\(p\\) como potência de 2. Se \\(b = \\log\_2(p)\\), então \\(p = 2^b\\), e

\\[
\\ln(p) = \\ln(2^b) = b \\cdot \\ln(2) = \\log\_2(p) \\cdot \\ln(2)
\\]

O expoente desceu, como na aula 4. Um bit vale \\(\\ln(2) \\approx 0{,}693\\) nat, e a entropia do baralho é \\(1{,}75 \\cdot 0{,}693 \\approx 1{,}213\\) nat. Trocar a base multiplica todas as surpresas pelo mesmo número, e nenhuma comparação muda.

A loss \\(-\\ln(p)\\) da aula 4 era isso: a surpresa do modelo diante da resposta certa, em nats.

# A tabela errada

Suponha que você se engane sobre o baralho. Você acha que o favorito é o cachorro, e imagina quatro cachorros, dois patos, um gato e um coelho. Pergunta nessa ordem: "é cachorro?", "é pato?", "é gato?". O baralho de verdade continua o mesmo. Chame de \\(p\\) as chances de verdade e de \\(q\\) as que você imagina:

| Bicho | \\(p\\), de verdade | \\(q\\), imaginada | Perguntas, \\(\\log\_2(1/q)\\) | \\(p\\) vezes as perguntas |
|---|---|---|---|---|
| gato | 1/2 | 1/8 | 3 | 1,5 |
| cachorro | 1/4 | 1/2 | 1 | 0,25 |
| pato | 1/8 | 1/4 | 2 | 0,25 |
| coelho | 1/8 | 1/8 | 3 | 0,375 |
| | | | **Soma** | **2,375** |

O gato sai em metade das rodadas, e a sua estratégia gasta três perguntas com ele. A média sobe para 2,375, pior que as 2 perguntas de quem não supõe favorito nenhum. Errar com convicção custa mais que admitir que não sabe.

Essa média é a **cross-entropy** entre \\(p\\) e \\(q\\):

\\[
H(p, q) = -\\sum\_{i=1}^{K} p\_i \\, \\log\_2(q\_i)
\\]

Lê-se "agá de p e q". Os pesos são as chances de verdade, \\(p\_i\\), que decidem a carta que sai. As surpresas usam a tabela imaginada, \\(q\_i\\), que decide as suas perguntas. A fórmula cruza duas tabelas, e o nome vem daí. Com as duas iguais, \\(H(p, p)\\) é a entropia \\(H(p)\\).

## O preço do engano

O engano custou \\(2{,}375 - 1{,}75 = 0{,}625\\) bit por carta. Essa diferença se chama **divergência de Kullback-Leibler**, ou só KL:

\\[
\\begin{aligned}
D\_{\\text{KL}}(p \\parallel q) &= H(p, q) - H(p) \\\\
&= -\\sum\_i p\_i \\log\_2(q\_i) + \\sum\_i p\_i \\log\_2(p\_i) \\\\
&= \\sum\_i p\_i \\bigl( \\log\_2(p\_i) - \\log\_2(q\_i) \\bigr) && \\text{juntei as duas somas} \\\\
&= \\sum\_i p\_i \\log\_2\\left(\\frac{p\_i}{q\_i}\\right) && \\text{subtrair logs é dividir}
\\end{aligned}
\\]

Lê-se "KL de p em relação a q".

Troque os papéis: o baralho de verdade é o do cachorro, \\(q\\), e você joga com a tabela do gato, \\(p\\). A cross-entropy é \\(H(q, p) = \\tfrac{1}{8} \\cdot 1 + \\tfrac{1}{2} \\cdot 2 + \\tfrac{1}{4} \\cdot 3 + \\tfrac{1}{8} \\cdot 3 = 2{,}25\\). A entropia de \\(q\\) também é 1,75, e a KL dá 0,5. Antes era 0,625. A KL **não é simétrica**, e por isso o nome é divergência, e não distância.

{{ result_chart(id="kl", title="Cross-entropy, entropia e KL entre dois baralhos", description="Figura interativa: o baralho de verdade tem 4 gatos, 2 cachorros, 1 pato e 1 coelho, e quatro controles montam o imaginado. Com 1 gato, 4 cachorros, 2 patos e 1 coelho, a cross-entropy é 2,375 bits: 1,75 de entropia mais 0,625 de KL. Com os papéis trocados, a KL é 0,5.") }}

Deixe o baralho imaginado igual ao de verdade, e a KL zera. Depois tire dele o coelho. A KL vai a infinito: a sua tabela diz que coelho é impossível, e ele sai em uma de cada oito rodadas. Em código, é o `log(0)` da aula 4.

```python
import numpy as np

p = np.array([1/2, 1/4, 1/8, 1/8])  # the real deck
q = np.array([1/8, 1/2, 1/4, 1/8])  # the deck you imagine

entropy = -np.sum(p * np.log2(p))
cross_entropy = -np.sum(p * np.log2(q))
print(entropy, cross_entropy, cross_entropy - entropy)  # 1.75 2.375 0.625
```

## Por que o engano nunca ajuda

Na figura, a KL nunca fica negativa: nenhuma tabela errada faz você perguntar menos, em média, que a certa. O argumento usa uma reta tangente.

A curva de \\(\\ln(x)\\) passa pelo ponto \\((1, 0)\\), e a inclinação dela ali é \\(1/x = 1\\) (aula 8). A reta tangente nesse ponto é \\(y = x - 1\\). A derivada segunda de \\(\\ln(x)\\) é \\(-1/x^2\\), negativa em todo lugar. A curva é uma tigela virada (aula 10), e uma tigela virada fica embaixo das suas tangentes:

\\[
\\ln(x) \\le x - 1 \\qquad \\text{com igualdade só em } x = 1
\\]

Confira dos dois lados do 1: em \\(x = 0{,}5\\), a curva vale −0,693 e a reta, −0,5. Em \\(x = 2\\), a curva vale 0,693 e a reta, 1.

Aplique isso a \\(x = q\_i / p\_i\\). A conta fica em nats, e a base só muda a unidade:

\\[
\\begin{aligned}
-D\_{\\text{KL}}(p \\parallel q) &= \\sum\_i p\_i \\ln\\left(\\frac{q\_i}{p\_i}\\right) && \\text{inverti a fração, e o sinal trocou} \\\\
&\\le \\sum\_i p\_i \\left(\\frac{q\_i}{p\_i} - 1\\right) && \\text{usei } \\ln(x) \\le x - 1 \\\\
&= \\sum\_i q\_i - \\sum\_i p\_i && \\text{distribuí o } p\_i \\\\
&= 1 - 1 = 0 && \\text{cada tabela soma 1}
\\end{aligned}
\\]

Portanto \\(D\_{\\text{KL}}(p \\parallel q) \\ge 0\\), e ela só é zero quando todo \\(q\_i / p\_i\\) vale 1, ou seja, quando as tabelas são iguais. Um detalhe: se algum \\(p\_i\\) for zero, a parcela dele vale zero, e a conta corre só sobre os outros. Neles, os \\(q\_i\\) somam no máximo 1, e a conclusão é a mesma.

Sai daí o teto da entropia. Contra a tabela de chances iguais, toda surpresa é \\(\\log\_2(K)\\), e a cross-entropy é \\(\\log\_2(K)\\) para qualquer \\(p\\). Como a KL não é negativa, \\(H(p) \\le \\log\_2(K)\\).

# De volta à loss

Tudo isso já estava no treino de um classificador, com outros nomes.

## A resposta certa é um baralho de uma carta só

Um classificador vê uma foto de cachorro e responde \\(q = (0{,}2; \\; 0{,}7; \\; 0{,}1)\\) para gato, cachorro e pato, o exemplo da aula 5. O rótulo diz "cachorro" sem dúvida nenhuma. A tabela de verdade é \\(p = (0; \\; 1; \\; 0)\\), o vetor one-hot, e na cross-entropy sobra um termo só:

\\[
H(p, q) = -\\bigl( 0 \\cdot \\ln(0{,}2) + 1 \\cdot \\ln(0{,}7) + 0 \\cdot \\ln(0{,}1) \\bigr) = -\\ln(0{,}7) \\approx 0{,}357
\\]

É a loss \\(-\\ln(p)\\) da aula 4. A fórmula com dois somatórios da aula 5 é a média disso nos exemplos do batch, com \\(y\\) no lugar de \\(p\\) e \\(\\hat{y}\\) no lugar de \\(q\\).

É também a conta da aula 29. Lá, a soma dos logaritmos das probabilidades que o modelo deu ao que aconteceu era a log-verossimilhança. Troque o sinal, tire a média, e ela vira a cross-entropy. Por isso a mesma loss tem três nomes: cross-entropy, negative log-likelihood (NLL) e log loss.

## Onde a loss começa e onde ela para

Um modelo recém-criado não sabe nada, e deveria dar chance \\(1/K\\) a cada classe. A loss dele é \\(\\ln(K)\\): 2,303 com 10 classes, 10,82 com um vocabulário de 50.000 tokens. Se o seu treino começa muito acima disso, o modelo erra com convicção antes de aprender qualquer coisa, e vale procurar um bug.

Na outra ponta, a loss nem sempre chega a zero. Depois de "eu gosto de", muitas palavras servem, e a própria tabela de verdade tem dúvida. O melhor que o modelo consegue é \\(q = p\\), com loss \\(H(p)\\). A soma

\\[
H(p, q) = H(p) + D\_{\\text{KL}}(p \\parallel q)
\\]

separa as duas partes. A primeira parcela é dos dados, e o treino não mexe nela. A segunda é o que o modelo pode reduzir. Minimizar a cross-entropy e minimizar a KL dão no mesmo.

## Alvos que não são one-hot

O alvo não precisa ser uma certeza. No **label smoothing** (Szegedy et al., 2016, "Rethinking the Inception Architecture for Computer Vision", CVPR), tira-se um pouco de chance da classe certa para espalhar entre todas. O alvo \\((0; \\; 1; \\; 0)\\) vira, por exemplo, \\((0{,}05; \\; 0{,}9; \\; 0{,}05)\\), e a loss do exemplo do cachorro ganha dois termos:

\\[
-\\bigl( 0{,}05 \\cdot \\ln(0{,}2) + 0{,}9 \\cdot \\ln(0{,}7) + 0{,}05 \\cdot \\ln(0{,}1) \\bigr) \\approx 0{,}517
\\]

O piso dessa loss é a entropia do alvo, 0,394, atingida quando o modelo responde exatamente \\((0{,}05; \\; 0{,}9; \\; 0{,}05)\\). Ele deixa de ser empurrado para a certeza absoluta. No PyTorch, `torch.nn.functional.cross_entropy` recebe os logits, faz a softmax e essa conta em nats, e tem um argumento `label_smoothing`.

Na **distillation** (Hinton, Vinyals e Dean, 2015, "Distilling the Knowledge in a Neural Network", preprint no arXiv, não revisado por pares), um modelo pequeno imita um grande, e o alvo é a tabela que o grande devolve. Para as notas 2, 1 e −1 da aula 6, a softmax com temperatura 2 dá \\((0{,}547; \\; 0{,}331; \\; 0{,}122)\\): a foto de gato lembra um pouco um cachorro e, bem menos, um pato, coisa que o rótulo "gato" não diz. A loss é a cross-entropy entre as duas tabelas, com a do modelo pequeno calculada na mesma temperatura. O paper ainda soma a ela, com peso menor, a cross-entropy com o rótulo certo.

## Perplexidade

Papers de modelos de linguagem costumam mostrar, no lugar da loss, o número \\(e^{\\text{loss}}\\), a **perplexidade**. Ela desfaz o logaritmo e devolve uma contagem: quantas opções de chances iguais dariam a mesma loss. Com chance \\(1/K\\) para cada opção, a loss é \\(\\ln(K)\\) e a perplexidade é \\(e^{\\ln(K)} = K\\). Em bits, a base é 2: o baralho da sobrinha tem perplexidade \\(2^{1{,}75} \\approx 3{,}36\\).

Um modelo de linguagem com loss de 3,0 nats por token tem perplexidade \\(e^{3} \\approx 20\\): em média, o token certo o surpreende tanto quanto surpreenderia quem chuta entre 20 opções igualmente prováveis. Isso não quer dizer que cada token recebeu chance 1/20. Se metade dos tokens certos recebe 0,5 e a outra metade, 0,005, a loss média é \\((0{,}693 + 5{,}298)/2 \\approx 3{,}0\\), e a perplexidade é a mesma.

Dá para chegar a esse 20 sem passar pela loss. A soma dos logs é o log do produto, e a metade de um log é o log da raiz (aula 4). Então multiplique as duas chances e tire a raiz: \\(\\sqrt{0{,}5 \\cdot 0{,}005} = 0{,}05\\), que é 1/20. Com \\(n\\) tokens, multiplique as \\(n\\) chances e eleve o produto a \\(1/n\\). Essa é a **média geométrica**, e a perplexidade é 1 dividido por ela. A média comum de 0,5 e 0,005 é 0,2525, como se o modelo escolhesse entre umas 4 opções, e esconde o token em que ele foi mal. A geométrica cai junto com ele.

A perplexidade também não mede hesitação. Com duas classes, um modelo que dá sempre 0,99 à classe certa e outro que dá sempre 0,01 a ela têm a mesma convicção: um aposta na certa, e o outro, na errada. As perplexidades são 1,01 e 100. Só compare perplexidades de modelos que dividem o texto nos mesmos tokens.

# Onde as pessoas tropeçam

O erro mais comum é trocar a ordem das tabelas. Em \\(H(p, q)\\) e em \\(D\_{\\text{KL}}(p \\parallel q)\\), a primeira dá os pesos e a segunda vai dentro do logaritmo. Na loss de um classificador, o alvo vem primeiro e a resposta do modelo, depois. Com a ordem trocada, o 0,625 do baralho vira 0,5.

O segundo é esperar que a loss chegue a zero. O piso da cross-entropy é a entropia do alvo, que só é zero quando o alvo é one-hot e os dados não se contradizem. Em um modelo de linguagem, loss de treino perto de zero costuma ser sinal de texto decorado, ou de um texto muito previsível. A loss em texto novo tira a dúvida.

O terceiro é misturar unidades. 1,75 bit e 1,213 nat são a mesma dúvida. Antes de comparar a loss de um paper com a sua, confira a base do logaritmo.

O último é confundir surpresa com entropia. A surpresa é de um resultado, e a entropia, de uma tabela inteira. Na tabela \\((0{,}999; \\; 0{,}001)\\), o resultado raro tem surpresa de quase 10 bits, e a entropia é só 0,011 bit, porque quase sempre acontece o esperado.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| \\(-\\log\_2(p)\\) | surpresa de um resultado de chance \\(p\\), em bits |
| bit, nat | unidades da surpresa com \\(\\log\_2\\) e com \\(\\ln\\); 1 bit ≈ 0,693 nat, e toda fórmula desta tabela vale com \\(\\ln\\) |
| \\(H(p) = -\\sum\_i p\_i \\log\_2(p\_i)\\) | entropia: a surpresa média de uma tabela; vai de 0 a \\(\\log\_2(K)\\) |
| \\(H(p, q) = -\\sum\_i p\_i \\log\_2(q\_i)\\) | cross-entropy: surpresa média de quem usa a tabela \\(q\\) quando a verdadeira é \\(p\\) |
| \\(D\_{\\text{KL}}(p \\parallel q)\\) | o que se paga a mais por usar \\(q\\): \\(H(p, q) - H(p)\\), nunca negativa, e a parte da loss que o modelo pode reduzir |
| label smoothing, distillation | treinos em que o alvo é uma tabela, e não um vetor one-hot |
| perplexidade, \\(e^{\\text{loss}}\\) | número de opções de chances iguais que dariam a mesma loss; é 1 dividido pela média geométrica das chances dos tokens certos |

# Exercícios

**1.** Calcule a surpresa, em bits, de um resultado com chance: a) 1/4, b) 1/32, c) 0,8. Depois, a surpresa de a) e b) acontecerem juntos, se forem independentes.

{% solution() %}
a) \\(\\log\_2(4) = 2\\) bits

b) \\(\\log\_2(32) = 5\\) bits

c) \\(-\\log\_2(0{,}8) \\approx 0{,}322\\) bit

Juntos, a chance é \\(\\tfrac{1}{4} \\cdot \\tfrac{1}{32} = \\tfrac{1}{128}\\), e a surpresa é \\(\\log\_2(128) = 7\\) bits, que é \\(2 + 5\\).
{% end %}

**2.** Calcule a entropia, em bits, de cada tabela: a) \\((1/2; \\; 1/2)\\), b) \\((1/2; \\; 1/4; \\; 1/4)\\), c) \\((1; \\; 0; \\; 0)\\), d) 16 resultados com chances iguais.

{% solution() %}
a) 1 bit

b) \\(\\tfrac{1}{2} \\cdot 1 + \\tfrac{1}{4} \\cdot 2 + \\tfrac{1}{4} \\cdot 2 = 1{,}5\\) bit

c) 0. O resultado é certo, e os termos com chance zero valem zero.

d) \\(\\log\_2(16) = 4\\) bits
{% end %}

**3.** a) Quanto é 1,5 bit em nats? b) Uma loss de 2 nats são quantos bits?

{% solution() %}
a) \\(1{,}5 \\cdot 0{,}693 \\approx 1{,}04\\) nat

b) \\(2 / 0{,}693 \\approx 2{,}89\\) bits
{% end %}

**4.** Uma moeda honesta tem a tabela \\(p = (1/2; \\; 1/2)\\), e uma viciada tem \\(q = (1/4; \\; 3/4)\\). Calcule \\(D\_{\\text{KL}}(p \\parallel q)\\) e \\(D\_{\\text{KL}}(q \\parallel p)\\) em bits. Use \\(\\log\_2(3) \\approx 1{,}585\\).

{% solution() %}
As surpresas com a tabela \\(q\\) são \\(\\log\_2(4) = 2\\) e \\(\\log\_2(4/3) = 2 - 1{,}585 = 0{,}415\\). Então \\(H(p, q) = 0{,}5 \\cdot 2 + 0{,}5 \\cdot 0{,}415 \\approx 1{,}208\\). Como \\(H(p) = 1\\), a primeira KL é 0,208.

Na outra ordem, as surpresas com a tabela \\(p\\) valem 1 nos dois casos, e \\(H(q, p) = 1\\). A entropia de \\(q\\) é \\(0{,}25 \\cdot 2 + 0{,}75 \\cdot 0{,}415 \\approx 0{,}811\\), e a segunda KL é \\(1 - 0{,}811 = 0{,}189\\).
{% end %}

**5.** Um classificador de quatro classes responde \\((0{,}1; \\; 0{,}6; \\; 0{,}2; \\; 0{,}1)\\), e a classe certa é a segunda. Calcule a loss em nats: a) com o alvo one-hot, b) com o alvo suavizado \\((0{,}05; \\; 0{,}85; \\; 0{,}05; \\; 0{,}05)\\). Use \\(\\ln(0{,}1) \\approx -2{,}303\\), \\(\\ln(0{,}2) \\approx -1{,}609\\) e \\(\\ln(0{,}6) \\approx -0{,}511\\).

{% solution() %}
a) \\(-\\ln(0{,}6) \\approx 0{,}511\\)

b) Cada classe entra com o peso do alvo:

\\[
0{,}05 \\cdot 2{,}303 + 0{,}85 \\cdot 0{,}511 + 0{,}05 \\cdot 1{,}609 + 0{,}05 \\cdot 2{,}303 \\approx 0{,}745
\\]

O alvo suavizado também cobra as classes erradas, que receberam pouca chance.
{% end %}

**6.** Você cria um classificador de imagens com 1.000 classes e mede a loss antes de qualquer treino. a) Que valor é de esperar? b) E se der 12?

{% solution() %}
a) Com chance 1/1.000 para cada classe, a loss é \\(\\ln(1.000) \\approx 6{,}91\\).

b) É pior que não saber nada: o modelo dá quase nenhuma chance à classe certa. Confira a escala dos pesos iniciais e se os rótulos estão alinhados com as saídas.
{% end %}

**7.** Um modelo de linguagem tem loss de 2,3 nats por token. a) Qual é a perplexidade? b) Depois de mais treino, a loss cai 0,693. O que acontece com a perplexidade?

{% solution() %}
a) \\(e^{2{,}3} \\approx 10\\)

b) 0,693 é \\(\\ln(2)\\), ou 1 bit. A perplexidade cai pela metade, para perto de 5, porque \\(e^{2{,}3 - \\ln(2)} = e^{2{,}3} / 2\\).
{% end %}

**8.** Considere \\(p = (1/2; \\; 1/2; \\; 0)\\) e \\(q = (1/2; \\; 1/4; \\; 1/4)\\). a) Calcule \\(D\_{\\text{KL}}(p \\parallel q)\\) em bits. b) O que acontece com \\(D\_{\\text{KL}}(q \\parallel p)\\)? c) Na loss de um classificador, os dados ocupam o primeiro lugar e o modelo, o segundo. Qual dos dois nunca pode dar chance zero a algo que o outro permite?

{% solution() %}
a) O terceiro termo tem peso zero e some. Sobra \\(\\tfrac{1}{2} \\log\_2(1) + \\tfrac{1}{2} \\log\_2(2) = 0{,}5\\) bit.

b) É infinita. O terceiro termo é \\(\\tfrac{1}{4} \\log\_2\\left(\\frac{1/4}{0}\\right)\\): a tabela da frente dá chance a um resultado que a de trás considera impossível.

c) O modelo, que vai dentro do logaritmo. A softmax ajuda, porque na fórmula ela nunca devolve um zero exato. Na próxima aula a KL aparece com um palpite no primeiro lugar, e a pergunta sobre a ordem volta.
{% end %}
