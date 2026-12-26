+++
title = "Média e dispersão"
description = "Duas linhas de ônibus com o mesmo tempo médio podem ser muito diferentes. Como medir o espalhamento e o quanto duas coisas variam juntas."
date = "2026-12-24"
weight = 25
slug = "media-e-dispersao"

[taxonomies]
tags = ["matemática", "probabilidade"]

[extra]
d3 = true
chart_script = "lesson-spread"
math = true
toc = true
+++

# Duas linhas de ônibus

Duas linhas de ônibus levam você ao trabalho. Em uma semana você foi pela linha A, na outra pela linha B, e anotou o tempo de cada viagem, em minutos (números inventados):

| Viagem | 1 | 2 | 3 | 4 | 5 | Média |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Linha A | 30 | 27 | 33 | 29 | 31 | 30 |
| Linha B | 25 | 45 | 30 | 15 | 35 | 30 |

As duas somam 150 minutos em 5 viagens, média de 30. Pela média, tanto faz. Só que quem precisa chegar em 40 minutos nunca se atrasa na linha A e perde a hora em 1 de cada 5 viagens na B.

A média diz onde os valores ficam. Falta um número que diga o quanto eles se afastam dela, e depois um terceiro, que diga se duas coisas sobem e descem juntas. Antes disso, a média precisa aprender a lidar com chances.

# Valor esperado

Você anotou os atrasos de uma terceira linha por 10 dias: nenhum atraso em 6 dias, 5 minutos em 3 dias, 20 minutos em 1 dia. O atraso médio é

\\[
\\frac{0 \\cdot 6 + 5 \\cdot 3 + 20 \\cdot 1}{10} = \\frac{35}{10} = 3{,}5
\\]

Distribua a divisão por 10 em cada parcela:

\\[
0 \\cdot 0{,}6 + 5 \\cdot 0{,}3 + 20 \\cdot 0{,}1 = 3{,}5
\\]

Cada valor entrou multiplicado pela fração dos dias em que aconteceu. É a média ponderada da aula 5, com pesos que somam 1. Troque "fração dos dias" por "probabilidade" e a conta vale para qualquer variável aleatória \\(X\\) com distribuição \\(p\\):

\\[
\\mathbb{E}[X] = \\sum\_{x} x \\cdot p(x)
\\]

Lê-se "valor esperado de X", ou "esperança de X". A soma passa por todos os valores possíveis, cada um pesado pela sua chance. Também se escreve \\(\\mu\\), a letra grega mi.

Para um dado, cada face tem chance 1/6:

\\[
\\mathbb{E}[X] = \\frac{1 + 2 + 3 + 4 + 5 + 6}{6} = \\frac{21}{6} = 3{,}5
\\]

O nome engana. Ninguém espera ver 3,5 em um dado. O valor esperado é o número de que a média de muitos lançamentos se aproxima, como as frequências da aula 23 se aproximavam das probabilidades.

Um caso vai aparecer muito. Uma Bernoulli vale 1 com probabilidade \\(p\\) e 0 com probabilidade \\(1 - p\\), então \\(\\mathbb{E}[X] = 1 \\cdot p + 0 \\cdot (1 - p) = p\\). A média de uma coluna de zeros e uns é a fração de uns. A acurácia é isso.

## Linearidade

Suponha que você anda 5 minutos até o ponto. Cada viagem da linha A fica 5 minutos mais longa, e a média também: 35. Se medir em segundos, cada tempo é multiplicado por 60, e a média também: os 30 minutos viram 1.800 segundos. Para números fixos \\(a\\) e \\(b\\):

\\[
\\mathbb{E}[aX + b] = a \\, \\mathbb{E}[X] + b
\\]

Sai da definição: \\(\\sum (ax + b) \\, p(x) = a \\sum x \\, p(x) + b \\sum p(x)\\), e a última soma vale 1.

Com duas variáveis aleatórias, a média da soma é a soma das médias:

\\[
\\mathbb{E}[X + Y] = \\mathbb{E}[X] + \\mathbb{E}[Y]
\\]

Indo pela linha A e voltando pela B, o tempo total médio é \\(30 + 30 = 60\\). Para dois dados, \\(3{,}5 + 3{,}5 = 7\\), a soma mais comum da aula 23.

Essa regra não pede independência. A face de cima e a face de baixo de um dado somam sempre 7, então uma determina a outra. Mesmo assim cada uma tem média 3,5, e \\(3{,}5 + 3{,}5 = 7\\). O motivo está na tabela do começo: o total dos dez tempos é o mesmo somando linha por linha ou viagem por viagem.

As duas regras juntas são a **linearidade** do valor esperado, e ela paga uma dívida da aula 23. No dropout, a saída \\(h\\) de um neurônio é multiplicada por uma máscara \\(M\\), que vale 1 com probabilidade 0,8 e 0 no resto das vezes, e depois é dividida por 0,8:

\\[
\\mathbb{E}\\left[\\frac{M h}{0{,}8}\\right] = \\frac{h}{0{,}8} \\cdot \\mathbb{E}[M] = \\frac{h}{0{,}8} \\cdot 0{,}8 = h
\\]

Em média, a camada seguinte recebe o mesmo que receberia sem dropout. Sem a divisão, receberia \\(0{,}8h\\) no treino e \\(h\\) no uso.

## O valor esperado de uma função

Às vezes interessa a média de uma conta feita com \\(X\\). Faça a conta em cada valor e pese pela mesma chance: \\(\\mathbb{E}[g(X)] = \\sum\_{x} g(x) \\cdot p(x)\\). Para o quadrado da face do dado:

\\[
\\begin{aligned}
\\mathbb{E}[X^2] &= \\frac{1 + 4 + 9 + 16 + 25 + 36}{6} \\\\[4pt]
&= \\frac{91}{6} \\approx 15{,}17
\\end{aligned}
\\]

O quadrado da média é \\(3{,}5^2 = 12{,}25\\). A média dos quadrados não é o quadrado da média, e a diferença entre os dois números ganha nome daqui a pouco. A loss de um modelo é um valor esperado desse tipo: \\(g\\) é a loss de um exemplo, e a média é sobre os exemplos.

# Variância e desvio padrão

De volta aos ônibus. Para medir o espalhamento, o natural é olhar a distância de cada tempo até a média:

| Viagem | 1 | 2 | 3 | 4 | 5 |
|---|:-:|:-:|:-:|:-:|:-:|
| Linha A, distância até 30 | 0 | −3 | 3 | −1 | 1 |
| Linha B, distância até 30 | −5 | 15 | 0 | −15 | 5 |

A primeira ideia é tirar a média das distâncias. Não funciona: \\(0 - 3 + 3 - 1 + 1 = 0\\), e na linha B também dá zero. Sempre dá, porque \\(\\mathbb{E}[X - \\mu] = \\mathbb{E}[X] - \\mu = 0\\). As distâncias para cima cancelam as distâncias para baixo.

É preciso tirar o sinal. Uma saída é o valor absoluto: a distância média é \\((0 + 3 + 3 + 1 + 1)/5 = 1{,}6\\) minuto na linha A e \\(40/5 = 8\\) minutos na B. Funciona, e tem quem use. A outra saída é elevar ao quadrado:

\\[
\\begin{aligned}
\\text{A:}\\; & \\frac{0 + 9 + 9 + 1 + 1}{5} = \\frac{20}{5} = 4 \\\\[4pt]
\\text{B:}\\; & \\frac{25 + 225 + 0 + 225 + 25}{5} = \\frac{500}{5} = 100
\\end{aligned}
\\]

Essa é a **variância**: a média dos quadrados das distâncias até a média.

\\[
\\operatorname{Var}(X) = \\mathbb{E}\\left[(X - \\mu)^2\\right]
\\]

Lê-se "variância de X". A unidade dela é minuto ao quadrado, que ninguém sabe ler. A raiz quadrada devolve a unidade: \\(\\sqrt{4} = 2\\) minutos na linha A e \\(\\sqrt{100} = 10\\) minutos na B. É o **desvio padrão**, escrito \\(\\sigma\\), a letra grega sigma. A variância é \\(\\sigma^2\\). Leia o desvio padrão como a distância típica até a média: a linha A costuma ficar a uns 2 minutos dos 30, e a linha B, a uns 10.

{{ lesson_video(name="distancias-ao-quadrado", title="Animação: um quadrado sobre cada distância até a média", caption="Os cinco tempos da linha A. As distâncias até a média somam zero. Os quadrados das distâncias somam 20, a média deles é 4 e a raiz é 2.") }}

Por que o quadrado, se o valor absoluto é mais simples? O quadrado tem derivada em todo ponto, e o valor absoluto tem uma quina no zero (aula 7). O quadrado pesa mais as distâncias grandes: o desvio de 15 minutos conta 225, tanto quanto 225 desvios de 1 minuto. E as variâncias de coisas independentes se somam, como você vai ver nesta aula. Os desvios absolutos não têm regra parecida.

{{ result_chart(id="espalhamento", title="Um quadrado sobre cada distância até a média", description="Figura interativa: cinco tempos de viagem em uma reta, com um quadrado sobre a distância de cada um até a média. Com os tempos da linha A, os quadrados somam 9 + 1 + 0 + 1 + 9 = 20, a variância é 4 e o desvio padrão é 2. Esticando as distâncias 2 vezes, a variância vai a 16.") }}

## Mudar a escala

Na figura, leve "Esticar" para 2. Cada distância dobra, cada quadrado fica 4 vezes maior, e a variância vai de 4 para 16. A linha B é a linha A esticada 5 vezes: as distâncias −15, −5, 0, 5 e 15 são 5 vezes −3, −1, 0, 1 e 3. Os quadrados ficam 25 vezes maiores, e a variância vai de 4 para 100. Agora mexa em "Deslocar". Os pontos andam juntos, a média anda com eles, e as distâncias não mudam.

\\[
\\operatorname{Var}(aX + b) = a^2 \\operatorname{Var}(X)
\\]

O \\(b\\) some, e o \\(a\\) sai ao quadrado. No desvio padrão a raiz desfaz o quadrado: o de \\(aX + b\\) é \\(|a|\\) vezes o de \\(X\\).

## Um atalho

Abrir o quadrado da definição leva a uma fórmula mais curta. A segunda linha usa a linearidade, e a terceira, que \\(\\mathbb{E}[X] = \\mu\\):

\\[
\\begin{aligned}
\\mathbb{E}\\left[(X - \\mu)^2\\right] &= \\mathbb{E}\\left[X^2 - 2\\mu X + \\mu^2\\right] \\\\
&= \\mathbb{E}[X^2] - 2\\mu \\, \\mathbb{E}[X] + \\mu^2 \\\\
&= \\mathbb{E}[X^2] - 2\\mu^2 + \\mu^2 \\\\
&= \\mathbb{E}[X^2] - \\mu^2
\\end{aligned}
\\]

\\[
\\operatorname{Var}(X) = \\mathbb{E}[X^2] - \\mathbb{E}[X]^2
\\]

A variância é a média dos quadrados menos o quadrado da média, os dois números que eram diferentes no dado: \\(91/6 - 12{,}25 = 35/12 \\approx 2{,}92\\). Para uma Bernoulli, \\(X^2 = X\\), porque \\(0^2 = 0\\) e \\(1^2 = 1\\). Então \\(\\mathbb{E}[X^2] = p\\), e a variância é \\(p - p^2 = p(1 - p)\\).

Lido ao contrário, o atalho dá a média dos quadrados: \\(\\mathbb{E}[X^2] = \\sigma^2 + \\mu^2\\). Essa forma volta nas aulas 28 e 33.

## Padronizar

Um tempo de 33 minutos na linha A e um de 45 na linha B são atrasos do mesmo tamanho, cada um na sua escala:

\\[
\\frac{33 - 30}{2} = 1{,}5 \\qquad\\qquad \\frac{45 - 30}{10} = 1{,}5
\\]

Os dois estão 1,5 desvio padrão acima da média. A conta \\(z = \\frac{x - \\mu}{\\sigma}\\) se chama **padronizar**, e o resultado é o z-score. Pelas regras de escala, os valores padronizados têm média 0 e variância \\(\\sigma^2/\\sigma^2 = 1\\), seja qual for a unidade original. É assim que se põem na mesma escala as colunas de uma tabela, uma em metros quadrados e outra em reais.

```python
import numpy as np

a = np.array([30, 27, 33, 29, 31])     # line A, minutes
b = np.array([25, 45, 30, 15, 35])     # line B
print(a.mean(), a.var(), a.std())      # 30.0 4.0 2.0
print(b.mean(), b.var(), b.std())      # 30.0 100.0 10.0
print((a - a.mean()) / a.std())        # [ 0.  -1.5  1.5 -0.5  0.5]
```

É a normalização da aula 11, a que arredondou a ravina. A "medida do espalhamento" que ficou sem nome lá é o desvio padrão. As camadas de normalização fazem o mesmo dentro da rede: a batch norm mede a média e o desvio padrão de cada neurônio no batch, e a layer norm, os de uma camada para um exemplo só. Depois, as duas multiplicam por um ganho e somam um deslocamento, ambos aprendidos.

# A variância de uma soma

Um dado tem variância \\(35/12 \\approx 2{,}92\\). E a soma de dois dados? A distribuição da aula 23 responde. A média é 7. As somas 2 e 12 ficam a 5 de distância e têm 1 casa cada, as somas 3 e 11 ficam a 4 e têm 2 casas cada, e assim por diante. Os quadrados das distâncias, vezes o número de casas:

\\[
\\begin{aligned}
& 2 \\cdot (25 \\cdot 1 + 16 \\cdot 2 + 9 \\cdot 3 + 4 \\cdot 4 + 1 \\cdot 5) \\\\
& \\quad = 2 \\cdot 105 = 210
\\end{aligned}
\\]

São 36 casas, e a variância é \\(210/36 = 35/6 \\approx 5{,}83\\). É exatamente \\(35/12 + 35/12\\). As variâncias se somaram. Os desvios padrão não: cada dado tem \\(\\sqrt{2{,}92} \\approx 1{,}71\\), e a soma tem \\(\\sqrt{5{,}83} \\approx 2{,}42\\), menos que \\(1{,}71 + 1{,}71 = 3{,}42\\). Quando um dado sai alto, o outro às vezes sai baixo, e parte do espalhamento se cancela.

Isso depende de os dados serem independentes. Some um dado com ele mesmo: \\(2X\\) tem variância \\(4 \\cdot 35/12 \\approx 11{,}67\\), o dobro de 5,83. Some a face de cima com a de baixo: dá sempre 7, e a variância é zero. As parcelas têm a mesma variância nas três somas, e os resultados são três.

A conta geral mostra de onde vem a diferença. Chame as médias de \\(\\mu\_X\\) e \\(\\mu\_Y\\), e as distâncias até elas de \\(D\_X = X - \\mu\_X\\) e \\(D\_Y = Y - \\mu\_Y\\). A soma tem média \\(\\mu\_X + \\mu\_Y\\), então a distância dela até a própria média é \\(D\_X + D\_Y\\). O quadrado de uma soma tem três termos, e a linearidade separa a média em três:

\\[
\\begin{aligned}
& \\operatorname{Var}(X + Y) \\\\
& \\quad = \\mathbb{E}\\left[(D\_X + D\_Y)^2\\right] \\\\
& \\quad = \\mathbb{E}\\left[D\_X^2 + 2 D\_X D\_Y + D\_Y^2\\right] \\\\
& \\quad = \\mathbb{E}[D\_X^2] + 2 \\, \\mathbb{E}[D\_X D\_Y] + \\mathbb{E}[D\_Y^2] \\\\
& \\quad = \\operatorname{Var}(X) + 2 \\operatorname{Cov}(X, Y) + \\operatorname{Var}(Y)
\\end{aligned}
\\]

O termo do meio é novo. É a média do produto das duas distâncias, a **covariância**:

\\[
\\operatorname{Cov}(X, Y) = \\mathbb{E}\\left[(X - \\mu\_X)(Y - \\mu\_Y)\\right]
\\]

Para dois dados independentes ela é zero, e dá para ver na tabela das 36 casas. Em cada linha, a distância do primeiro dado é fixa, e a do segundo passa por −2,5; −1,5; −0,5; 0,5; 1,5 e 2,5, que somam zero. Cada linha de produtos soma zero, e a tabela inteira também. O mesmo argumento serve para quaisquer variáveis independentes: saber o valor da primeira não muda as chances da segunda, e as distâncias da segunda, pesadas pelas chances, sempre somam zero. Para elas, a soma fica sem o termo do meio:

\\[
\\operatorname{Var}(X + Y) = \\operatorname{Var}(X) + \\operatorname{Var}(Y)
\\]

Repare que a conta só precisa de covariância zero. A independência garante isso, mas não é o único jeito: mais adiante aparece um par de covariância zero que não é independente.

No dado somado com ele mesmo, a covariância é a própria variância, \\(35/12\\), e a soma dos três termos dá \\(4 \\cdot 35/12\\). Com a face de baixo, ela é \\(-35/12\\), e tudo se cancela.

Para \\(n\\) parcelas independentes de variância \\(\\sigma^2\\), a soma tem variância \\(n\\sigma^2\\) e desvio padrão \\(\\sigma\\sqrt{n}\\). O espalhamento de uma soma cresce com a raiz do número de parcelas. Guarde essa raiz.

# Covariância e correlação

A covariância mede se duas coisas variam juntas. Os seis apartamentos das aulas 2 e 11 servem de exemplo. A área média é 55, o aluguel médio é 2.000, e a aula 11 já montou a tabela das distâncias:

| Área − 55 | Aluguel − 2.000 | Produto |
|:-:|:-:|:-:|
| −25 | −700 | 17.500 |
| −15 | −500 | 7.500 |
| −5 | −50 | 250 |
| 5 | 100 | 500 |
| 15 | 550 | 8.250 |
| 25 | 600 | 15.000 |
| | **Soma** | **49.000** |

Todos os produtos são positivos. Apartamento menor que a média paga menos que a média, e menos vezes menos dá mais. A covariância é \\(49.000/6 \\approx 8.166{,}67\\). Se os grandes fossem os baratos, os produtos seriam negativos, e a covariância também. Sem relação nenhuma, positivos e negativos se cancelariam.

O sinal é fácil de ler, o tamanho não. A unidade de 8.166,67 é metro quadrado vezes real, e medir o aluguel em milhares de reais divide o número por mil sem mudar nada nos apartamentos. A saída é padronizar. Os desvios padrão são \\(\\sigma\_X = \\sqrt{1.750/6} \\approx 17{,}08\\) e \\(\\sigma\_Y = \\sqrt{1.415.000/6} \\approx 485{,}63\\), e

\\[
\\rho = \\frac{\\operatorname{Cov}(X, Y)}{\\sigma\_X \\, \\sigma\_Y} = \\frac{8.166{,}67}{17{,}08 \\cdot 485{,}63} \\approx 0{,}985
\\]

É a **correlação**, escrita \\(\\rho\\), a letra grega rô. Ela não tem unidade e fica sempre entre −1 e 1. O motivo está na aula 15. As divisões por 6 se cancelam, e sobra \\(49.000 / (\\sqrt{1.750} \\cdot \\sqrt{1.415.000})\\): o produto interno dos dois vetores de distâncias dividido pelos comprimentos deles. A correlação é o cosseno do ângulo entre esses vetores. Vale 1 quando os pontos caem em uma reta que sobe, −1 em uma reta que desce, e fica perto de 0 quando nenhuma reta serve. Se uma das variáveis nunca varia, a divisão é por zero, e a correlação não existe.

{{ result_chart(id="correlacao", title="Uma nuvem de pontos e a sua correlação", description="Figura interativa: 200 pontos sorteados com a correlação escolhida no controle, e as duas médias marcadas. Com 0,8, a maioria dos pontos fica do mesmo lado das duas médias e a nuvem sobe. Com 0 a nuvem é redonda, e com −1 é uma reta que desce.") }}

A figura começa com correlação 0,8. Dos 200 pontos, 161 estão do mesmo lado das duas médias, onde o produto das distâncias é positivo, e a nuvem sobe. Leve o controle a 0 e a nuvem fica redonda. Em −1 ela vira uma reta que desce.

A inclinação da reta de mínimos quadrados sai das mesmas peças. Com as duas somas divididas por 6, a fórmula da aula 11 é

\\[
w = \\frac{\\operatorname{Cov}(X, Y)}{\\operatorname{Var}(X)} = \\frac{49.000}{1.750} = 28
\\]

## A matriz de covariância

Com várias variáveis, as covariâncias de todos os pares vão para uma tabela, a **matriz de covariância**, escrita \\(\\Sigma\\), o sigma maiúsculo. Na aula 22, a mesma letra era a matriz dos valores singulares; aqui é outra coisa. Com duas variáveis:

\\[
\\Sigma = \\begin{bmatrix} \\operatorname{Var}(X) & \\operatorname{Cov}(X, Y) \\\\ \\operatorname{Cov}(X, Y) & \\operatorname{Var}(Y) \\end{bmatrix}
\\]

Para área e aluguel:

\\[
\\Sigma \\approx \\begin{bmatrix} 291{,}67 & 8.166{,}67 \\\\ 8.166{,}67 & 235.833{,}33 \\end{bmatrix}
\\]

Na diagonal ficam as variâncias, porque \\(\\operatorname{Cov}(X, X) = \\operatorname{Var}(X)\\). A matriz é simétrica, porque a ordem dos dois fatores no produto não importa.

A aula 22 já usou essa matriz sem dar o nome. Lá, \\(X\\) era a tabela com a média de cada coluna subtraída. Cada entrada de \\(X^{\\top}X\\) é o produto interno de duas colunas de \\(X\\), a soma dos produtos das distâncias. Dividida pelo número de linhas, \\(X^{\\top}X\\) é a matriz de covariância: para a tabela de lá, \\(X^{\\top}X/5\\) tem 4 na diagonal e 2,4 fora dela. As componentes principais do PCA são os autovetores dela. Ela volta na aula 28.

## O que a correlação não diz

Uma correlação alta não diz quem causa o quê. Nos meses em que se vende mais sorvete há mais afogamentos, e ninguém se afoga por causa do sorvete: o calor aumenta os dois. Um modelo aprende correlações sem fazer essa distinção. Se em todas as fotos de treino a vaca está no pasto, o pasto vira evidência de vaca.

E correlação zero não quer dizer independência. Sorteie \\(X\\) entre −2, −1, 0, 1 e 2, com chances iguais, e faça \\(Y = X^2\\). A média de \\(X\\) é 0, e a de \\(Y\\) é 2. Os produtos das distâncias são −4, 1, 0, −1 e 4, que somam zero. A correlação é 0, e no entanto \\(X\\) determina \\(Y\\) por completo. A correlação só enxerga relações em linha reta. A independência zera a covariância, e o caminho de volta não vale.

Mesmo assim, as variâncias deste par se somam. A de \\(X\\) é 2 e a de \\(Y\\) é 2,8. A soma \\(X + Y\\) sai 2, 0, 0, 2 ou 6, com média 2 e variância \\((0 + 4 + 4 + 0 + 16)/5 = 4{,}8\\), que é \\(2 + 2{,}8\\). Para somar variâncias basta a covariância zero.

# Onde isso aparece em machine learning

Dropout, normalização e mínimos quadrados já apareceram. Faltam duas contas que usam a raiz guardada há pouco.

## A raiz na fórmula da attention

A aula 19 dividiu os produtos internos por \\(\\sqrt{d\_k}\\) e deixou a explicação para esta aula. O produto interno de uma query com uma key é uma soma de \\(d\\) parcelas, \\(q\_1 k\_1 + \\dots + q\_d k\_d\\). Suponha, como faz o paper "Attention Is All You Need" (Vaswani e outros, 2017, NeurIPS) em uma nota de rodapé, que os componentes são independentes, com média 0 e variância 1. Cada parcela \\(q\_i k\_i\\) também tem média 0 e variância 1 (o exercício 7 faz essa conta). A soma de \\(d\\) parcelas independentes tem variância \\(d\\) e desvio padrão \\(\\sqrt{d}\\).

Com \\(d = 64\\), as notas ficam tipicamente a 8 do zero, o bastante para a softmax pôr quase todo o peso em um token só. Dividir por \\(\\sqrt{d}\\) divide a variância por \\(d\\), pela regra da escala, e ela volta a 1 para qualquer \\(d\\).

{{ result_chart(id="soma-dos-termos", title="O produto interno de dois vetores sorteados", description="Figura interativa: histograma de 4.000 produtos internos de vetores com d componentes sorteados com média 0 e variância 1. Com d = 16, o desvio padrão medido fica perto de 4, a raiz de 16. Dividindo por raiz de d, fica perto de 1 para qualquer d.") }}

A figura começa com \\(d = 16\\): os 4.000 produtos internos sorteados têm desvio padrão perto de 4. Leve \\(d\\) a 64 e ele chega perto de 8. No botão "Dividido por √d", fica perto de 1 para qualquer \\(d\\).

## Os pesos iniciais

A mesma conta decide como sortear os pesos iniciais de uma rede. Um neurônio com \\(n\\) entradas calcula \\(z = w\_1 x\_1 + \\dots + w\_n x\_n\\). Se as entradas têm média 0 e variância 1, e os pesos são sorteados com média 0 e variância \\(\\sigma\_w^2\\), independentes entre si e das entradas, cada parcela tem variância \\(\\sigma\_w^2\\) (a mesma conta do exercício 7), e \\(\\operatorname{Var}(z) = n\\sigma\_w^2\\). Com 512 entradas e \\(\\sigma\_w = 1\\), cada camada multiplica o desvio padrão por \\(\\sqrt{512} \\approx 22{,}6\\). Com \\(\\sigma\_w^2 = 1/n\\), a variância fica em 1 de camada em camada.

```python
import numpy as np

rng = np.random.default_rng(0)
n = 512
for scale in (1.0, 1 / np.sqrt(n)):
    h = rng.standard_normal(n)
    for layer in range(5):
        W = rng.standard_normal((n, n)) * scale
        h = W @ h
    print(round(float(h.std()), 2))    # 6099547.69, then 1.0
```

Em cinco camadas os valores passaram de 6 milhões, perto de \\(22{,}6^5 \\approx 5{,}9\\) milhões. Com valores assim, ou com valores que encolhem na mesma velocidade, o treino não sai do lugar.

As duas receitas mais usadas refinam o \\(1/n\\). A de Glorot e Bengio, 2010, "Understanding the difficulty of training deep feedforward neural networks", AISTATS, usa variância \\(2/(n\_{\\text{in}} + n\_{\\text{out}})\\), com o número de entradas e o de saídas da camada: um meio-termo que também segura o tamanho dos gradientes na volta. A de He, Zhang, Ren e Sun, 2015, "Delving Deep into Rectifiers: Surpassing Human-Level Performance on ImageNet Classification", ICCV, usa \\(2/n\_{\\text{in}}\\). Com valores simétricos em volta do zero, a ReLU apaga metade da média dos quadrados, e o 2 compensa.

# Onde as pessoas tropeçam

O erro mais comum é somar desvios padrão. Indo pela linha A e voltando pela B, com tempos independentes, o total não tem desvio padrão \\(2 + 10 = 12\\). Somam-se as variâncias, \\(4 + 100 = 104\\), e o desvio padrão é \\(\\sqrt{104} \\approx 10{,}2\\).

O segundo é passar uma conta para dentro do valor esperado. \\(\\mathbb{E}[X^2]\\) não é \\(\\mathbb{E}[X]^2\\), e em geral \\(\\mathbb{E}[g(X)]\\) não é \\(g(\\mathbb{E}[X])\\). Só as contas da forma \\(aX + b\\) atravessam.

O terceiro é ler correlação como causa, ou correlação zero como falta de relação.

O último é a divisão. Esta aula divide por \\(n\\), e o `np.var` também. O `np.cov`, o `torch.var` e o `var` do pandas dividem por \\(n - 1\\) se você não disser nada, e com poucos dados a diferença aparece. A aula 30 explica de onde vem o \\(n - 1\\).

# Resumo

| Símbolo ou termo | O que quer dizer |
|---|---|
| \\(\\mathbb{E}[X]\\) ou \\(\\mu\\) | valor esperado: cada valor vezes a chance dele, tudo somado |
| linearidade | \\(\\mathbb{E}[aX + b] = a\\mathbb{E}[X] + b\\) e \\(\\mathbb{E}[X + Y] = \\mathbb{E}[X] + \\mathbb{E}[Y]\\), sempre |
| \\(\\mathbb{E}[g(X)]\\) | \\(\\sum g(x) \\, p(x)\\); em geral diferente de \\(g(\\mathbb{E}[X])\\) |
| \\(\\operatorname{Var}(X)\\) ou \\(\\sigma^2\\) | variância: média dos quadrados das distâncias até a média |
| \\(\\sigma\\) | desvio padrão: raiz da variância, na unidade dos dados |
| \\(\\operatorname{Var}(aX + b)\\) | \\(a^2 \\operatorname{Var}(X)\\) |
| atalho | \\(\\operatorname{Var}(X) = \\mathbb{E}[X^2] - \\mathbb{E}[X]^2\\) |
| \\(z = (x - \\mu)/\\sigma\\) | padronizar: a distância até a média, em desvios padrão |
| \\(\\operatorname{Cov}(X, Y)\\) | covariância: média do produto das duas distâncias |
| \\(\\operatorname{Var}(X + Y)\\) | \\(\\operatorname{Var}(X) + \\operatorname{Var}(Y) + 2\\operatorname{Cov}(X, Y)\\); o último termo some quando a covariância é zero, como na independência |
| \\(\\rho\\) | correlação: covariância dividida pelos dois desvios padrão, entre −1 e 1 |
| \\(\\Sigma\\) | matriz de covariância: variâncias na diagonal, covariâncias fora dela |

# Exercícios

**1.** Um jogo custa R$ 2 por rodada. Ele paga R$ 10 com probabilidade 0,1, R$ 2 com probabilidade 0,3 e nada com probabilidade 0,6. Qual é o valor esperado do prêmio? Vale a pena jogar muitas vezes?

{% solution() %}
\\[
\\begin{aligned}
\\mathbb{E}[X] &= 10 \\cdot 0{,}1 + 2 \\cdot 0{,}3 + 0 \\cdot 0{,}6 \\\\
&= 1 + 0{,}6 + 0 = 1{,}6
\\end{aligned}
\\]

O prêmio médio é R$ 1,60, e cada rodada custa R$ 2. Em muitas rodadas, você perde 40 centavos por rodada, em média.
{% end %}

**2.** Uma linha C fez cinco viagens em 26, 28, 30, 32 e 34 minutos. Calcule a média, a variância e o desvio padrão. Ela é mais ou menos regular que a linha A?

{% solution() %}
A média é \\(150/5 = 30\\). As distâncias são −4, −2, 0, 2 e 4, e os quadrados, 16, 4, 0, 4 e 16.

\\[
\\begin{aligned}
\\operatorname{Var}(X) &= \\frac{16 + 4 + 0 + 4 + 16}{5} \\\\[4pt]
&= \\frac{40}{5} = 8 \\\\[4pt]
\\sigma &= \\sqrt{8} \\approx 2{,}83
\\end{aligned}
\\]

É um pouco menos regular que a linha A, que tem desvio padrão 2.
{% end %}

**3.** Em uma cidade, a temperatura ao meio-dia tem média 20 °C e desvio padrão 5 °C. A conversão para Fahrenheit é \\(F = 1{,}8C + 32\\). Quais são a média, o desvio padrão e a variância em Fahrenheit?

{% solution() %}
Média: \\(1{,}8 \\cdot 20 + 32 = 68\\) °F, pela linearidade.

Desvio padrão: o 32 não muda o espalhamento, e o 1,8 multiplica: \\(1{,}8 \\cdot 5 = 9\\) °F.

Variância: \\(9^2 = 81\\). É a variância em Celsius, 25, vezes \\(1{,}8^2 = 3{,}24\\).
{% end %}

**4.** Use o atalho para calcular a variância e o desvio padrão da máscara do dropout, uma Bernoulli com \\(p = 0{,}8\\). Depois, ache o \\(p\\) que dá a maior variância.

{% solution() %}
\\(\\mathbb{E}[M^2] = \\mathbb{E}[M] = 0{,}8\\), então \\(\\operatorname{Var}(M) = 0{,}8 - 0{,}8^2 = 0{,}8 - 0{,}64 = 0{,}16\\), e \\(\\sigma = 0{,}4\\).

Em geral a variância é \\(p - p^2\\). A derivada em relação a \\(p\\) é \\(1 - 2p\\): positiva antes de \\(p = 0{,}5\\), zero ali e negativa depois. A variância sobe até 0,25 e depois desce: a moeda honesta é a Bernoulli mais incerta.
{% end %}

**5.** Os tempos das viagens são independentes. a) Você vai pela linha A e volta pela B. Quais são a média e o desvio padrão do tempo total? b) Você faz quatro viagens pela linha B. Qual é o desvio padrão do total? E o da média das quatro?

{% solution() %}
a) A média é \\(30 + 30 = 60\\). As variâncias somam: \\(4 + 100 = 104\\), e \\(\\sigma = \\sqrt{104} \\approx 10{,}2\\) minutos.

b) O total tem variância \\(4 \\cdot 100 = 400\\) e desvio padrão 20. A média das quatro é o total dividido por 4, e dividir por 4 divide o desvio padrão por 4: \\(20/4 = 5\\) minutos.

Uma viagem tem desvio padrão 10, e a média de quatro tem 5. Com quatro vezes mais viagens, o desvio padrão da média cai pela metade. A aula 30 parte daqui.
{% end %}

**6.** Cinco alunos estudaram 1, 2, 3, 4 e 5 horas e tiraram as notas 2, 4, 5, 4 e 5. Calcule a covariância, a correlação e a inclinação da reta de mínimos quadrados.

{% solution() %}
As médias são 3 horas e nota 4. As distâncias das horas são −2, −1, 0, 1 e 2, e as das notas, −2, 0, 1, 0 e 1. Os produtos são 4, 0, 0, 0 e 2, que somam 6.

\\[
\\begin{aligned}
\\operatorname{Cov}(X, Y) &= \\frac{6}{5} = 1{,}2 \\\\[4pt]
\\operatorname{Var}(X) &= \\frac{4 + 1 + 0 + 1 + 4}{5} = 2 \\\\[4pt]
\\operatorname{Var}(Y) &= \\frac{4 + 0 + 1 + 0 + 1}{5} = 1{,}2
\\end{aligned}
\\]

\\[
\\begin{aligned}
\\rho &= \\frac{1{,}2}{\\sqrt{2} \\cdot \\sqrt{1{,}2}} \\approx \\frac{1{,}2}{1{,}414 \\cdot 1{,}095} \\\\[4pt]
&\\approx 0{,}775 \\\\[4pt]
w &= \\frac{1{,}2}{2} = 0{,}6
\\end{aligned}
\\]

Cada hora a mais de estudo acompanha, em média, 0,6 ponto a mais na nota. A conta não diz que foi o estudo que causou a nota.
{% end %}

**7.** Abrindo o produto na definição, a covariância também se escreve \\(\\mathbb{E}[XY] - \\mu\_X \\mu\_Y\\). Como ela é zero para variáveis independentes, nelas a média de um produto é o produto das médias: \\(\\mathbb{E}[XY] = \\mathbb{E}[X] \\cdot \\mathbb{E}[Y]\\). Sejam \\(q\\) e \\(k\\) independentes, cada um com média 0 e variância 1. a) Ache a média e a variância de \\(qk\\). b) Qual é o desvio padrão do produto interno de dois vetores assim com 256 componentes?

{% solution() %}
a) A média é \\(\\mathbb{E}[qk] = \\mathbb{E}[q] \\cdot \\mathbb{E}[k] = 0 \\cdot 0 = 0\\). Pelo atalho lido ao contrário, \\(\\mathbb{E}[q^2] = \\sigma^2 + \\mu^2 = 1 + 0 = 1\\), e o mesmo vale para \\(k\\). Como \\(q^2\\) e \\(k^2\\) também são independentes, \\(\\mathbb{E}[(qk)^2] = \\mathbb{E}[q^2] \\cdot \\mathbb{E}[k^2] = 1\\). Pelo atalho, \\(\\operatorname{Var}(qk) = 1 - 0^2 = 1\\).

b) São 256 parcelas independentes de variância 1. A soma tem variância 256 e desvio padrão \\(\\sqrt{256} = 16\\). Com \\(d\_k = 256\\), a attention divide por 16.
{% end %}

**8.** O ônibus passa de 10 em 10 minutos e você chega ao ponto em um momento qualquer. a) Se a espera for medida em minutos inteiros, de 0 a 9, todos com a mesma chance, qual é a chance de cada valor e qual é a espera média? b) Refaça medindo de meio em meio minuto: 0; 0,5; 1; e assim até 9,5. c) O que acontece com os dois números se a medida for em segundos?

{% solution() %}
a) São 10 valores, cada um com chance 1/10. A média é \\((0 + 1 + \\dots + 9)/10 = 45/10 = 4{,}5\\) minutos.

b) São 20 valores, cada um com chance 1/20. A soma deles é 95, e a média é \\(95/20 = 4{,}75\\) minutos.

c) São 600 valores, cada um com chance 1/600, e a média dá perto de 4,99 minutos.

A média se aproxima de 5. A chance de cada valor exato se aproxima de zero, e somar "valor vezes chance" fica cada vez mais estranho. A próxima aula resolve isso trocando a soma por uma área.
{% end %}
