+++
title = "A fórmula da atenção"
description = "A fórmula mais famosa do deep learning, montada peça por peça com três palavras e números que cabem no papel."
date = "2026-12-24"
weight = 19
slug = "a-formula-da-atencao"

[taxonomies]
tags = ["matemática", "álgebra linear"]

[extra]
d3 = true
chart_script = "lesson-attention"
math = true
toc = true
+++

# O banco quebrou

"O banco quebrou." Sozinha, a frase não diz se você ficou sem lugar para sentar ou sem as economias. Com vizinhos, a dúvida acaba. Em "sentei no banco da praça e ele quebrou", o banco é de madeira. Em "o banco quebrou e fechou as agências", é o outro.

Um modelo de linguagem começa em desvantagem. Ele troca cada palavra por um vetor, o embedding da aula 13, e a tabela de embeddings guarda um vetor só para "banco". O vetor que entra na rede é o mesmo nas duas frases, e precisa receber informação dos vizinhos.

A conta que leva essa informação se chama **attention**, atenção, e é a peça central do Transformer, a arquitetura dos modelos de linguagem atuais. Toda a matemática dela já apareceu no curso. É uma média ponderada (aula 5) cujos pesos saem de uma softmax (aula 6) aplicada a produtos internos (aula 15), com tudo arrumado em matrizes (aula 17). Hoje você faz a conta inteira à mão, com três palavras.

# Uma média em que alguns contam mais

A frase de trabalho é "o banco faliu". Os modelos cortam o texto em pedaços chamados **tokens**, que podem ser palavras inteiras ou partes delas. Aqui cada palavra é um token, e são três. Cada token traz um vetor de dois números para a mistura. Os números são inventados e pequenos, para a conta caber no papel:

| Token | Vetor |
|---|---|
| o | \\((1; \\; 0)\\) |
| banco | \\((0; \\; 1)\\) |
| faliu | \\((2; \\; 2)\\) |

Quero um vetor novo para "banco", que leve a frase em conta. A ideia mais simples é a média dos três:

\\[
\\frac{(1; \\; 0) + (0; \\; 1) + (2; \\; 2)}{3} = \\frac{(3; \\; 3)}{3} = (1; \\; 1)
\\]

Ela mistura os vizinhos, mas trata "o" e "faliu" do mesmo jeito, e é "faliu" que desfaz a dúvida. Na média ponderada da aula 5, cada vetor entra com um peso, e os pesos somam 1. Com 0,14 para "o", 0,28 para "banco" e 0,58 para "faliu", o resultado fica mais perto de \\((2; \\; 2)\\).

Falta dizer quem escolhe os pesos. Na attention, são os próprios tokens.

# Quem procura e quem é achado

Cada token ganha mais dois vetores. A **query** (consulta) diz o que ele procura nos outros. A **key** (chave) diz o que ele tem a oferecer para quem procura. O vetor da tabela acima, o que entra na média, é o **value** (valor). Os papers usam os três nomes em inglês.

| Token | query | key | value |
|---|---|---|---|
| o | \\((1; \\; -1)\\) | \\((-1; \\; 0)\\) | \\((1; \\; 0)\\) |
| banco | \\((0; \\; 1)\\) | \\((1; \\; 1)\\) | \\((0; \\; 1)\\) |
| faliu | \\((2; \\; 0)\\) | \\((0; \\; 2)\\) | \\((2; \\; 2)\\) |

Para saber quanto "banco" se interessa por cada token, faço o produto interno da query de "banco" com a key de cada um. O índice diz a posição: \\(\\mathbf{q}\_2\\) é a query do segundo token, e \\(\\mathbf{k}\_3\\) é a key do terceiro.

\\[
\\begin{aligned}
\\text{o:} \\quad & \\mathbf{q}\_2 \\cdot \\mathbf{k}\_1 = 0 \\cdot (-1) + 1 \\cdot 0 = 0 \\\\
\\text{banco:} \\quad & \\mathbf{q}\_2 \\cdot \\mathbf{k}\_2 = 0 \\cdot 1 + 1 \\cdot 1 = 1 \\\\
\\text{faliu:} \\quad & \\mathbf{q}\_2 \\cdot \\mathbf{k}\_3 = 0 \\cdot 0 + 1 \\cdot 2 = 2
\\end{aligned}
\\]

Cada resultado é uma **nota** (_score_, nos papers). O produto interno é grande quando dois vetores apontam para o mesmo lado (aula 15). A query de "banco" e a key de "faliu" apontam as duas para cima, e a nota entre elas é a maior. Repare que "banco" também consulta a si mesmo.

## Das notas aos pesos

As notas 0, 1 e 2 somam 3, e em outras linhas há notas negativas. Transformar notas quaisquer em pesos positivos que somam 1 é o trabalho da softmax da aula 6. Antes dela vem um passo novo: dividir cada nota por \\(\\sqrt{d\_k}\\), em que \\(d\_k\\) é o número de componentes de cada query e de cada key. Aqui \\(d\_k = 2\\) e \\(\\sqrt{2} \\approx 1{,}414\\). O motivo da divisão fica para mais adiante.

\\[
\\frac{0}{1{,}414} = 0 \\quad \\frac{1}{1{,}414} \\approx 0{,}707 \\quad \\frac{2}{1{,}414} \\approx 1{,}414
\\]

A softmax eleva \\(e\\) a cada número e divide pela soma. As exponenciais de que esta aula precisa estão na tabela, calculadas com todas as casas de \\(\\sqrt{2}\\):

| \\(x\\) | −1,414 | −0,707 | 0 | 0,707 | 1,414 |
|---|---|---|---|---|---|
| \\(e^x\\) | 0,243 | 0,493 | 1 | 2,028 | 4,113 |

A soma das três exponenciais de "banco" é \\(1 + 2{,}028 + 4{,}113 = 7{,}141\\), e cada uma dividida por ela dá um peso:

\\[
\\begin{aligned}
\\text{o:} \\quad & \\frac{1}{7{,}141} \\approx 0{,}140 \\\\
\\text{banco:} \\quad & \\frac{2{,}028}{7{,}141} \\approx 0{,}284 \\\\
\\text{faliu:} \\quad & \\frac{4{,}113}{7{,}141} \\approx 0{,}576
\\end{aligned}
\\]

Esses são os **pesos de atenção** de "banco": 14% para "o", 28,4% para si mesmo e 57,6% para "faliu".

## A média

Agora a média ponderada dos values, com esses pesos:

\\[
\\begin{aligned}
& 0{,}140 \\cdot (1; 0) + 0{,}284 \\cdot (0; 1) + 0{,}576 \\cdot (2; 2) \\\\
&= (0{,}140 + 0 + 1{,}152; \\; 0 + 0{,}284 + 1{,}152) \\\\
&\\approx (1{,}29; \\; 1{,}44)
\\end{aligned}
\\]

Esse é o novo vetor de "banco". Com outros vizinhos, sairia outro: no exercício 2 você troca "faliu" por "rangeu" e chega a \\((0{,}74; \\; 0{,}50)\\). A mesma palavra passa a ter um vetor para cada frase, que era o que faltava ao embedding.

{{ result_chart(id="pesos", title="Quem pergunta e quanto peso dá a cada token", description="Figura interativa: as três keys desenhadas como setas, uma query que pode ser arrastada e três barras com os pesos de atenção. Com a query de banco, (0; 1), os pesos são 14%, 28,4% e 57,6%.") }}

Escolha quem pergunta, ou arraste a ponta da query. A barra maior é a da key com o maior produto interno com a query. Apontar para o lado da query ajuda, e ser comprida também: com a query em \\((1; \\; 1{,}2)\\), quase em cima da key de "banco", a barra maior ainda é a de "faliu", a key mais comprida. Leve a query para perto de \\((0; \\; 0)\\): as três notas ficam quase iguais, e os pesos se aproximam de um terço cada.

# A conta inteira de uma vez

Fiz a linha de "banco". Os outros dois tokens fazem a mesma conta com as próprias queries, e as matrizes da aula 17 cuidam das três linhas juntas. Empilho as queries em uma matriz \\(Q\\), um token por linha, e faço o mesmo com as keys e os values:

\\[
\\begin{aligned}
Q &= \\begin{bmatrix} 1 & -1 \\\\ 0 & 1 \\\\ 2 & 0 \\end{bmatrix} \\qquad K = \\begin{bmatrix} -1 & 0 \\\\ 1 & 1 \\\\ 0 & 2 \\end{bmatrix} \\\\
V &= \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 2 & 2 \\end{bmatrix}
\\end{aligned}
\\]

O produto de matrizes cruza linhas da primeira com colunas da segunda. A transposta \\(K^{\\top}\\) deita as keys em colunas, e \\(QK^{\\top}\\) faz os nove produtos internos de uma vez:

\\[
\\begin{aligned}
QK^{\\top} &= \\begin{bmatrix} 1 & -1 \\\\ 0 & 1 \\\\ 2 & 0 \\end{bmatrix} \\begin{bmatrix} -1 & 1 & 0 \\\\ 0 & 1 & 2 \\end{bmatrix} \\\\
&= \\begin{bmatrix} -1 & 0 & -2 \\\\ 0 & 1 & 2 \\\\ -2 & 2 & 0 \\end{bmatrix}
\\end{aligned}
\\]

A linha 2 é a de "banco": 0, 1 e 2, as notas de antes. Divido tudo por \\(\\sqrt{2}\\) e passo a softmax em cada linha separadamente. O resultado é a matriz de pesos, e multiplicá-la por \\(V\\) faz as três médias ponderadas, uma por linha:

\\[
\\begin{aligned}
& \\begin{bmatrix} 0{,}284 & 0{,}576 & 0{,}140 \\\\ 0{,}140 & 0{,}284 & 0{,}576 \\\\ 0{,}045 & 0{,}768 & 0{,}187 \\end{bmatrix} \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 2 & 2 \\end{bmatrix} \\\\
&\\approx \\begin{bmatrix} 0{,}56 & 0{,}86 \\\\ 1{,}29 & 1{,}44 \\\\ 0{,}42 & 1{,}14 \\end{bmatrix}
\\end{aligned}
\\]

Na matriz de pesos, cada linha soma 1, porque cada linha é um token repartindo a própria atenção. A linha de "o" nem pediu conta nova. As notas dela, −1, 0 e −2, são as de "banco" em outra ordem, todas diminuídas de 2, e a softmax só enxerga diferenças (aula 6). Os pesos são os mesmos, em outra ordem.

Junte os quatro passos e aparece a fórmula do paper "Attention Is All You Need" (Vaswani et al., 2017, NeurIPS):

\\[
\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^{\\top}}{\\sqrt{d\_k}}\\right) V
\\]

Lê-se "attention de Q, K e V é igual à softmax de Q K transposta sobre raiz de d k, vezes V". Leia de dentro para fora. \\(QK^{\\top}\\) é a tabela de notas, com uma linha para quem pergunta e uma coluna para quem é consultado. \\(\\sqrt{d\_k}\\) é a raiz do tamanho das queries e keys. A softmax age em cada linha e devolve pesos. O \\(V\\) no fim faz as médias.

Com \\(n\\) tokens, \\(Q\\) e \\(K\\) têm formato \\(n \\times d\_k\\), a tabela de notas tem \\(n \\times n\\), e a saída tem uma linha por token, como a entrada.

{{ lesson_video(name="atencao-passo-a-passo", title="Animação: as matrizes Q e K viram a tabela de notas, que é dividida por raiz de 2, passa pela softmax e multiplica V", caption="Os quatro passos da fórmula com os números da frase de três tokens. A linha de banco termina em (1,29; 1,44).") }}

# De onde vêm Q, K e V

Até aqui as três matrizes chegaram prontas. Num Transformer, elas saem todas de \\(X\\), a matriz com o embedding de cada token em uma linha, multiplicada por três matrizes de pesos:

\\[
Q = XW\_Q \\qquad K = XW\_K \\qquad V = XW\_V
\\]

É a camada em batch da aula 17, \\(H = XW^{\\top} + \\mathbf{b}\\), sem o viés e com a transposta embutida no nome da matriz. No nosso exemplo:

\\[
\\begin{aligned}
X &= \\begin{bmatrix} 1 & 0 \\\\ -1 & 1 \\\\ 0 & 2 \\end{bmatrix} & W\_Q &= \\begin{bmatrix} 1 & -1 \\\\ 1 & 0 \\end{bmatrix} \\\\
W\_K &= \\begin{bmatrix} -1 & 0 \\\\ 0 & 1 \\end{bmatrix} & W\_V &= \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\end{bmatrix}
\\end{aligned}
\\]

Confira a query de "banco", que é a segunda linha de \\(X\\) vezes \\(W\_Q\\):

\\[
\\begin{aligned}
& \\begin{bmatrix} -1 & 1 \\end{bmatrix} \\begin{bmatrix} 1 & -1 \\\\ 1 & 0 \\end{bmatrix} \\\\
&= \\begin{bmatrix} (-1) \\cdot 1 + 1 \\cdot 1 & (-1) \\cdot (-1) + 1 \\cdot 0 \\end{bmatrix} \\\\
&= \\begin{bmatrix} 0 & 1 \\end{bmatrix}
\\end{aligned}
\\]

\\(W\_Q\\), \\(W\_K\\) e \\(W\_V\\) são parâmetros. Começam aleatórios, e o gradient descent os ajusta como qualquer peso. Ninguém programa que "banco" deve procurar o verbo. Se procurar o verbo faz a loss cair, \\(W\_Q\\) e \\(W\_K\\) acabam produzindo queries e keys que fazem isso.

Como queries, keys e values saem da mesma frase, o nome completo é **self-attention**. Na **cross-attention**, as queries vêm de uma sequência, e as keys e os values, de outra: num tradutor, a frase que está sendo escrita consulta a frase original. A fórmula é a mesma, e com \\(n\\) queries e \\(m\\) keys a tabela de notas tem formato \\(n \\times m\\).

# Por que dividir pela raiz

Com \\(d\_k = 2\\), a divisão muda pouco (o exercício 3 mede quanto). O Transformer do paper usa \\(d\_k = 64\\), e aí ela faz falta.

Um produto interno soma \\(d\_k\\) parcelas, e com mais parcelas o resultado costuma ficar maior, para cima ou para baixo. Uma simulação mede quanto. Sorteio cada componente da query e da key na moeda, +1 ou −1, faço o produto interno e repito 10.000 vezes. O tamanho típico é a raiz da média dos quadrados, a conta do RMSE da aula 3:

```python
import numpy as np

rng = np.random.default_rng(0)
for d in [4, 16, 64, 256]:
    q = rng.choice([-1, 1], size=(10_000, d))  # 10,000 queries of coin flips
    k = rng.choice([-1, 1], size=(10_000, d))  # 10,000 keys
    dots = (q * k).sum(axis=1)                 # one dot product per pair
    print(d, np.sqrt((dots**2).mean()).round(2))
```

O programa imprime 2,0 para \\(d = 4\\), depois 4,02, 7,99 e 16,03. Quando \\(d\\) quadruplica, o tamanho dobra: o produto interno cresce como \\(\\sqrt{d}\\). A explicação exata usa a variância e fica para a aula 25. Quando os componentes são como os da simulação, sorteados sem ligação entre si, com média zero e tamanho típico 1, dividir por \\(\\sqrt{d\_k}\\) devolve as notas ao tamanho típico 1, seja qual for \\(d\_k\\). Em uma rede treinada ninguém garante isso. Se a query e a key tiverem 1 em todas as posições, a nota é \\(d\_k\\), e depois da divisão ainda é \\(\\sqrt{d\_k}\\). A divisão é uma escolha de escala.

Nota grande atrapalha por causa da softmax, que transforma diferenças grandes em pesos colados em 0 e em 1.

{{ result_chart(id="escala", title="A softmax com e sem a divisão por raiz de d", description="Figura interativa: uma query e cinco keys sorteadas na moeda. Um controle muda a dimensão d de 2 a 512, e dois grupos de barras mostram os pesos sem dividir as notas e dividindo por raiz de d. Com d igual a 64, a maior barra é 98,2% sem a divisão e 43,4% com ela.") }}

Na figura, uma query e cinco keys foram sorteadas na moeda. Com \\(d = 64\\), as notas são 6, −12, 2, −6 e −2. Sem a divisão, a primeira key fica com 98,2% do peso. Dividindo por 8, ela fica com 43,4%, e as outras continuam na conta. Leve \\(d\\) até 512 e o grupo sem divisão vira uma barra só.

Um peso colado em 1 custa duas vezes. O token passa a copiar um único vizinho, e a média deixa de misturar. E o treino emperra: a derivada da softmax em relação à própria nota é \\(p(1 - p)\\) (aula 12), que vale 0,25 com \\(p = 0{,}43\\) e 0,02 com \\(p = 0{,}98\\). Com a derivada perto de zero, o gradiente que volta pela softmax quase some, o vanishing gradient da aula 9. É a justificativa que os autores dão no paper, e eles mesmos a apresentam como suspeita.

# Não olhar para a frente

Um modelo que escreve texto prevê cada token a partir dos anteriores. No treino, ele recebe a frase inteira de uma vez e tenta prever, em cada posição, o token seguinte. Na posição de "banco", a resposta certa é "faliu". Se "banco" puder consultar "faliu", o modelo copia a resposta e não aprende nada.

A saída é a **máscara causal**: antes da softmax, a nota de um token para qualquer token que venha depois dele é trocada por \\(-\\infty\\). A tabela de notas, já dividida por \\(\\sqrt{2}\\), fica assim:

\\[
\\begin{bmatrix} -0{,}707 & -\\infty & -\\infty \\\\ 0 & 0{,}707 & -\\infty \\\\ -1{,}414 & 1{,}414 & 0 \\end{bmatrix}
\\]

A exponencial da aula 4 chega cada vez mais perto de zero quando o expoente desce. Com \\(-\\infty\\), o computador entrega 0 de uma vez. O token escondido fica com peso 0, e a linha é repartida entre os que sobraram. Para "banco":

\\[
\\begin{aligned}
\\text{o:} \\quad & \\frac{1}{1 + 2{,}028} \\approx 0{,}330 \\\\
\\text{banco:} \\quad & \\frac{2{,}028}{1 + 2{,}028} \\approx 0{,}670 \\\\
\\text{faliu:} \\quad & \\frac{0}{1 + 2{,}028} = 0
\\end{aligned}
\\]

{{ result_chart(id="mascara", title="As notas e os pesos com e sem a máscara causal", description="Figura interativa: duas grades de três por três, uma com as notas e outra com os pesos de atenção da frase de três tokens. Três botões escolhem entre sem máscara, máscara com menos infinito e máscara com zero. Com menos infinito, os pesos acima da diagonal são zero.") }}

Com a máscara, o primeiro token só enxerga a si mesmo, e o último enxerga todos. O triângulo de zeros acima da diagonal é a assinatura dela. O terceiro botão mostra um erro clássico, pôr 0 no lugar de \\(-\\infty\\). Como \\(e^0 = 1\\), o futuro continua visível.

Modelos que geram texto usam a máscara. Modelos que só leem um texto pronto, para classificá-lo por exemplo, dispensam.

# No código

A fórmula cabe em poucas linhas de NumPy:

```python
import numpy as np

def softmax(z):
    e = np.exp(z - z.max(axis=-1, keepdims=True))
    return e / e.sum(axis=-1, keepdims=True)

def attention(Q, K, V, causal=False):
    scores = Q @ K.T / np.sqrt(K.shape[-1])
    if causal:
        future = np.triu(np.ones_like(scores, dtype=bool), k=1)
        scores = np.where(future, -np.inf, scores)
    weights = softmax(scores)
    return weights @ V, weights

X = np.array([[1, 0], [-1, 1], [0, 2]])  # o, banco, faliu
W_Q = np.array([[1, -1], [1, 0]])
W_K = np.array([[-1, 0], [0, 1]])
W_V = np.array([[1, 0], [1, 1]])

out, weights = attention(X @ W_Q, X @ W_K, X @ W_V)
print(weights[1].round(3))  # [0.14  0.284 0.576]
print(out[1].round(2))      # [1.29 1.44]

out, weights = attention(X @ W_Q, X @ W_K, X @ W_V, causal=True)
print(weights[1].round(3))  # [0.33 0.67 0.  ]
```

O índice 1 do NumPy é a segunda linha, a de "banco", e os números são os das contas à mão. O `axis=-1` manda a softmax trabalhar linha por linha, e subtrair a maior nota antes da exponencial é o truque da aula 6 para a conta não estourar. O `np.triu(..., k=1)` marca o triângulo acima da diagonal, que é o futuro.

No PyTorch, a função pronta é `torch.nn.functional.scaled_dot_product_attention`. O nome é o que o paper dá à fórmula, _scaled dot-product attention_: atenção por produto interno, com escala.

# O que o Transformer põe em volta

Uma linha de pesos é uma distribuição só, e "banco" pode ter mais de um motivo para olhar em volta: o verbo por uma razão, o artigo por outra. O Transformer roda várias atenções em paralelo, cada uma com as suas \\(W\_Q\\), \\(W\_K\\) e \\(W\_V\\). Cada uma é uma **cabeça** (_head_), e o conjunto é a **multi-head attention**. O modelo do paper usa vetores de 512 números e 8 cabeças, cada uma com \\(d\_k = 512 \\div 8 = 64\\). Cada cabeça devolve 64 números por token. Os oito blocos são emendados lado a lado, voltam a somar 512 e passam por mais uma matriz.

A saída da attention é somada à entrada, a conexão residual da aula 9. O vetor de "banco" continua lá, e a mistura entra como acréscimo. No artigo, depois de cada soma vem uma layer norm, uma das camadas de normalização citadas na aula 11, e depois da attention cada token ainda passa sozinho por uma rede pequena de duas camadas com ReLU.

Sem a máscara, a attention não enxerga ordem. Em "faliu banco o", cada token tem a mesma query, encontra as mesmas keys e chega aos mesmos pesos, só que em outra posição da linha (exercício 7). Como "o cachorro mordeu o homem" e "o homem mordeu o cachorro" contam histórias diferentes, o positional encoding da aula 14 é somado a \\(X\\) antes de tudo.

E ela custa caro. Com \\(n\\) tokens, a tabela de notas tem \\(n^2\\) casas: 1 milhão de notas para 1.000 tokens, em cada cabeça de cada camada. Dobrar o texto quadruplica a conta, e essa é uma das razões de os modelos terem limite de contexto.

# Onde as pessoas tropeçam

O erro mais comum é aplicar a softmax no eixo errado, ou esperar que as colunas somem 1. Quem soma 1 é a linha. As colunas da nossa matriz de pesos somam 0,47, 1,63 e 0,90, e está certo: "banco" é muito consultado, e "o", pouco.

O segundo é mascarar com 0 no lugar de \\(-\\infty\\), ou mascarar depois da softmax. Uma nota 0 vira \\(e^0 = 1\\), e o token escondido ganha peso. No nosso exemplo, "o" ainda daria 80,2% da atenção a tokens que vêm depois dele. Zerar pesos depois da softmax deixa linhas que não somam 1.

O terceiro é trocar os tamanhos. O \\(d\_k\\) da fórmula é o tamanho das queries e keys de uma cabeça, 64 no paper. O vetor do token tem 512. E a divisão é pela raiz: dividir por \\(d\_k\\) inteiro deixa os pesos quase iguais.

O último é ler os pesos como explicação do modelo. Um peso de 57,6% diz que o value de "faliu" entrou com essa fatia nessa média, nessa cabeça, nessa camada. Depois vêm outras cabeças, a soma residual e muitas camadas, e um peso alto em um ponto não garante que aquele token decidiu a resposta. Mapas de atenção servem para levantar hipóteses, que convém testar de outro jeito.

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| token | pedaço do texto que o modelo trata como unidade |
| query, key, value | o que o token procura, o que ele oferece a quem procura, o que ele entrega na média |
| \\(QK^{\\top}\\) | tabela de notas: produto interno de cada query com cada key |
| \\(d\_k\\) | número de componentes de cada query e de cada key |
| \\(\\sqrt{d\_k}\\) | tamanho típico de um produto interno de \\(d\_k\\) parcelas; dividir por ele mantém a softmax longe dos extremos |
| pesos de atenção | softmax de cada linha das notas; cada linha soma 1 |
| \\(\\text{softmax}\\left(\\frac{QK^{\\top}}{\\sqrt{d\_k}}\\right) V\\) | attention: uma média ponderada das linhas de \\(V\\) para cada token |
| self-attention, cross-attention | queries e keys da mesma sequência, ou de sequências diferentes |
| máscara causal | \\(-\\infty\\) nas notas dos tokens futuros, antes da softmax |
| multi-head attention | várias atenções em paralelo, com as saídas emendadas |

# Exercícios

**1.** Faça a linha de "faliu" à mão: notas, divisão por \\(\\sqrt{2}\\), softmax e média. Use a tabela de exponenciais.

{% solution() %}
A query de "faliu" é \\((2; \\; 0)\\). As notas são os produtos internos com as três keys:

\\[
\\begin{aligned}
(2; \\; 0) \\cdot (-1; \\; 0) &= -2 \\\\
(2; \\; 0) \\cdot (1; \\; 1) &= 2 \\\\
(2; \\; 0) \\cdot (0; \\; 2) &= 0
\\end{aligned}
\\]

Divididas por 1,414, ficam −1,414, 1,414 e 0. As exponenciais são 0,243, 4,113 e 1, com soma 5,356. Os pesos:

\\[
\\begin{aligned}
\\text{o:} \\quad & \\frac{0{,}243}{5{,}356} \\approx 0{,}045 \\\\
\\text{banco:} \\quad & \\frac{4{,}113}{5{,}356} \\approx 0{,}768 \\\\
\\text{faliu:} \\quad & \\frac{1}{5{,}356} \\approx 0{,}187
\\end{aligned}
\\]

A média:

\\[
\\begin{aligned}
& 0{,}045 \\cdot (1; \\; 0) + 0{,}768 \\cdot (0; \\; 1) \\\\
& \\quad + 0{,}187 \\cdot (2; \\; 2) \\\\
&= (0{,}045 + 0{,}374; \\; 0{,}768 + 0{,}374) \\\\
&\\approx (0{,}42; \\; 1{,}14)
\\end{aligned}
\\]

O verbo dá 76,8% da atenção ao sujeito.
{% end %}

**2.** Na frase "o banco rangeu", o terceiro token tem embedding \\((2; \\; 0)\\). Os outros dois não mudam.

a) Calcule a key e o value de "rangeu" com \\(W\_K\\) e \\(W\_V\\).  
b) Calcule os novos pesos e a nova saída de "banco".  
c) Compare com a saída da frase original.

{% solution() %}
a) A linha do token vezes cada matriz:

\\[
\\begin{aligned}
\\begin{bmatrix} 2 & 0 \\end{bmatrix} \\begin{bmatrix} -1 & 0 \\\\ 0 & 1 \\end{bmatrix} &= \\begin{bmatrix} -2 & 0 \\end{bmatrix} \\\\
\\begin{bmatrix} 2 & 0 \\end{bmatrix} \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\end{bmatrix} &= \\begin{bmatrix} 2 & 0 \\end{bmatrix}
\\end{aligned}
\\]

b) As duas primeiras notas de "banco" continuam 0 e 1. A terceira é \\((0; \\; 1) \\cdot (-2; \\; 0) = 0\\). Divididas por 1,414, ficam 0, 0,707 e 0. As exponenciais são 1, 2,028 e 1, com soma 4,028, e os pesos são 0,248, 0,503 e 0,248. A saída:

\\[
\\begin{aligned}
& 0{,}248 \\cdot (1; \\; 0) + 0{,}503 \\cdot (0; \\; 1) \\\\
& \\quad + 0{,}248 \\cdot (2; \\; 0) \\\\
&= (0{,}744; \\; 0{,}503) \\approx (0{,}74; \\; 0{,}50)
\\end{aligned}
\\]

c) O embedding de "banco" é o mesmo nas duas frases, e a saída mudou de \\((1{,}29; \\; 1{,}44)\\) para \\((0{,}74; \\; 0{,}50)\\). O vizinho mudou o vetor.
{% end %}

**3.** Refaça os pesos de "banco" sem dividir por \\(\\sqrt{2}\\). Use \\(e \\approx 2{,}718\\) e \\(e^2 \\approx 7{,}389\\). O maior peso subiu ou desceu?

{% solution() %}
As notas são 0, 1 e 2. As exponenciais são 1, 2,718 e 7,389, com soma 11,107:

\\[
\\begin{aligned}
\\text{o:} \\quad & \\frac{1}{11{,}107} \\approx 0{,}090 \\\\
\\text{banco:} \\quad & \\frac{2{,}718}{11{,}107} \\approx 0{,}245 \\\\
\\text{faliu:} \\quad & \\frac{7{,}389}{11{,}107} \\approx 0{,}665
\\end{aligned}
\\]

O maior peso subiu de 0,576 para 0,665. Sem a divisão, a softmax concentra mais. Com \\(d\_k = 2\\) a diferença é pequena. Com \\(d\_k = 64\\), é a da figura.
{% end %}

**4.** a) Se todas as notas de uma linha forem iguais, qual é a saída? E se todas valerem 1.000?  
b) E se uma nota for muito maior que as outras?

{% solution() %}
a) A softmax de notas iguais dá um terço para cada token, e a saída é a média simples dos values, \\((1; \\; 1)\\). Com 1.000 em todas, nada muda: subtraindo 1.000 de cada uma, sobram zeros (aula 6). O que concentra a atenção é a diferença entre as notas, e não o tamanho delas.

b) O peso da nota maior chega perto de 1, e a saída chega perto do value daquele token. Em qualquer caso, a saída é uma média ponderada dos values, e fica dentro do triângulo de cantos \\((1; \\; 0)\\), \\((0; \\; 1)\\) e \\((2; \\; 2)\\).
{% end %}

**5.** Com a máscara causal, calcule a saída de "banco" e a de "o".

{% solution() %}
Os pesos de "banco" são 0,330, 0,670 e 0:

\\[
\\begin{aligned}
& 0{,}330 \\cdot (1; 0) + 0{,}670 \\cdot (0; 1) + 0 \\cdot (2; 2) \\\\
&= (0{,}33; \\; 0{,}67)
\\end{aligned}
\\]

O token "o" só enxerga a si mesmo. O peso é 1, qualquer que seja a nota, e a saída é o próprio value, \\((1; \\; 0)\\).
{% end %}

**6.** Uma frase de 10 tokens, com vetores de 512 números, passa por uma camada de 8 cabeças.

a) Qual é o formato de \\(Q\\) em uma cabeça?  
b) Quantas notas a camada calcula?  
c) Por quanto cada nota é dividida?  
d) Se a frase passar a ter 20 tokens, por quanto se multiplica o número de notas?

{% solution() %}
a) Cada cabeça usa \\(d\_k = 512 \\div 8 = 64\\), então \\(Q\\) tem formato \\(10 \\times 64\\).

b) Cada cabeça tem uma tabela de \\(10 \\times 10 = 100\\) notas. As 8 somam 800.

c) Por \\(\\sqrt{64} = 8\\).

d) Cada cabeça passa a ter \\(20 \\times 20 = 400\\) notas. O número é multiplicado por 4.
{% end %}

**7.** Embaralhe a frase para "faliu banco o", sem positional encoding. O que acontece com os pesos e com a saída de "banco"?

{% solution() %}
A query de "banco" continua \\((0; \\; 1)\\), e as keys são as mesmas, em outra ordem. As notas passam a ser 2, 1 e 0, e os pesos, 0,576, 0,284 e 0,140: os mesmos números, reordenados. A média soma as mesmas três parcelas, e a saída continua \\((1{,}29; \\; 1{,}44)\\). A attention não sabe quem veio antes de quem.
{% end %}

**8.** Uma softmax recebe as notas \\((8; \\; 0; \\; -8)\\). Use \\(e^8 \\approx 2.981\\) e \\(e^{-8} \\approx 0{,}0003\\).

a) Calcule o maior peso \\(p\\) e a derivada \\(p(1 - p)\\).  
b) Divida as notas por 8 e refaça a conta, com \\(e^{-1} \\approx 0{,}368\\).

{% solution() %}
a) A soma das exponenciais é \\(2.981 + 1 + 0{,}0003 \\approx 2.982\\):

\\[
\\begin{aligned}
p &= \\frac{2.981}{2.982} \\approx 0{,}9997 \\\\
p(1 - p) &\\approx 0{,}9997 \\cdot 0{,}0003 \\approx 0{,}0003
\\end{aligned}
\\]

b) As notas viram 1, 0 e −1. As exponenciais são 2,718, 1 e 0,368, com soma 4,086:

\\[
\\begin{aligned}
p &= \\frac{2{,}718}{4{,}086} \\approx 0{,}665 \\\\
p(1 - p) &= 0{,}665 \\cdot 0{,}335 \\approx 0{,}223
\\end{aligned}
\\]

A derivada ficou centenas de vezes maior.
{% end %}
