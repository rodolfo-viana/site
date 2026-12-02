+++
title = "42 voxels por um bit"
description = "Uma tomografia de arenito, duas máscaras de retina anotadas por imagem e uma prova em ponto flutuante mostram quando o último bit de uma distância muda uma decisão de borda."
date = "2026-12-01"
weight = 1

[taxonomies]
tags = ["segmentação de imagens", "métricas de avaliação", "análise numérica", "ponto flutuante"]

[extra]
math = true
toc = true
+++

<link rel="stylesheet" href="equations.css">

# A mesma rocha, vista pelo outro lado

Na microtomografia de um arenito, escolhi um raio que, arredondado a quatro casas, aparece como 27,2543 micrômetros. Contei quantos centros de voxels de poro ficavam a até essa distância da rocha. O SciPy contou 1.521.460. Ao calcular a distância de cada voxel a todos os candidatos, com uma ordem fixa para os produtos e as somas, cheguei a 1.521.502. A diferença cabe na última casa binária de algumas distâncias. Depois de aplicar o limiar, ela passa a ter uma unidade bem concreta. São 42 voxels de poro.

A pergunta veio de outra imagem. No texto sobre o Dice, comparei máscaras com a mesma sobreposição cujos contornos erravam de maneiras diferentes. Uma ilha longe do objeto pesa pouco na área e muito na distância até a borda. Na hora de medir essa distância, costumo entregar duas coisas ao computador, a máscara e o espaçamento dos pixels em milímetros. Desta vez quis saber o que acontece entre essa chamada e o instante em que decido se uma borda está perto o suficiente da outra.[^1]

Fiz primeiro um teste que dispensa uma resposta de referência. Inverti os índices dos três eixos do arenito, calculei a transformada de distância euclidiana (EDT) e desfiz o espelhamento. Dos oito milhões de valores que o SciPy 1.18.1 devolveu, 84 mudaram. Todos eram voxels de poro e, em cada um, os dois valores eram vizinhos imediatos em ponto flutuante. Aqui estou comparando o SciPy consigo mesmo. Para chegar aos 42 do título, mantive a imagem na orientação original e comparei dois modos de calcular a distância. A distinção vai aparecer de novo quando voltarmos à rocha.[^2]

# Dois pontos que trocam de lugar

Considere uma grade de 12 linhas por 11 colunas. A distância entre linhas é 0,8 e entre colunas é 1,1, na mesma unidade. Estou na origem. Os dois pontos marcados são \\(P=(0,10)\\) e \\(R=(11,6)\\). Com esses decimais escritos no papel, os dois ficam a 11 unidades de mim. Para chegar a \\(P\\), ando dez colunas. Para \\(R\\), os catetos medem 8,8 e 6,6.

No computador, chamo de \\(a\\) e \\(b\\) os números binários efetivamente armazenados para 0,8 e 1,1. Posso tratá-los como frações exatas e repetir a geometria com essas duas frações. A diferença entre os custos quadráticos de \\(R\\) e \\(P\\) admite uma fatoração simples. Se \\(\\Delta=(11a)^2+(6b)^2-(10b)^2\\), então

\\[
\\Delta=(11a-8b)(11a+8b).
\\]

O segundo fator é positivo. O primeiro vale \\(-1/2^{52}\\). Portanto \\(R\\) está estritamente mais perto na geometria definida pelos espaçamentos armazenados. Agora faço as multiplicações e a soma nas operações usuais de um `float` de 64 bits.

```python
from fractions import Fraction
from math import ulp

a, b = 0.8, 1.1
print(11 * Fraction(a) - 8 * Fraction(b))

def squared_distance(row, col):
    x, y = row * a, col * b
    return x * x + y * y

p = squared_distance(0, 10)
r = squared_distance(11, 6)
print(p, r)
print((r - p) / ulp(p))
```

Os custos saem como `121.0` para \\(P\\) e `121.00000000000003` para \\(R\\). Perto de 121, uma *ulp* (*unit in the last place*) mede o passo até o próximo número representável, cerca de \\(1{,}42\\times10^{-14}\\). Há dois passos entre os resultados. Se eu escolher o vizinho de menor distância geométrica e só depois calcular seu custo em ponto flutuante, terei descartado o que daria o menor resultado ao executar a expressão.

Dá para provocar a mesma inversão com números de representação binária exata. Numa máscara de \\(2\\times3\\times2\\), use espaçamentos \\((2^{27},3/4,11/8)\\) e ponha os pontos em \\(P=(1,1,1)\\) e \\(R=(1,2,0)\\). Na origem, escreva \\(A=2^{54}\\). Os custos exatos são \\(A+157/64\\) para \\(P\\) e \\(A+144/64\\) para \\(R\\). Logo \\(R\\) ganha outra vez. Mas o número representável logo acima de \\(A\\) é \\(A+4\\). Ao avaliar \\(P\\), somo primeiro \\(9/16\\) a \\(A\\) e arredondo de volta a \\(A\\). Depois somo \\(121/64\\) e volto a \\(A\\) pela segunda vez. Ao avaliar \\(R\\), somo \\(9/4\\) de uma vez e arredondo para \\(A+4\\). Nesse exemplo, até os quadrados individuais são representáveis. Posso localizar a inversão nas adições. Uma rotina que me entregasse **todos** os pontos geometricamente empatados ainda entregaria só \\(R\\), pois a distância geométrica tem um mínimo estrito.

## A distância que dá para reproduzir

Para tornar verificável o que quero calcular, vou escrever \\(\\rho\\) para arredondamento em *binary64* ao mais próximo, com empates para o significando par, e \\(u=2^{-53}\\) para a unidade de arredondamento. Dado um deslocamento inteiro \\(k\\) e o espaçamento armazenado \\(h>0\\), defino sua contribuição quadrática por

\\[
T\_h(k)=\\rho\\!\\left(\\rho(hk)^2\\right).
\\]

Subtraio os índices enquanto ainda são inteiros. Multiplico pelo espaçamento, arredondo, elevo ao quadrado e arredondo de novo. Para calcular o custo de um ponto marcado \\(p\\) na consulta \\(q\\), parto de \\(A\_0=0\\) e acrescento os eixos na ordem em que aparecem no array. No eixo \\(\\ell\\), com deslocamento \\(k\_\\ell=q\_\\ell-p\_\\ell\\), faço

\\[
A\_\\ell=\\rho\\!\\left(A\_{\\ell-1}+T\_{h\_\\ell}(k\_\\ell)\\right).
\\]

Para \\(m\\) eixos, o valor quadrático da EDT que vou estudar é \\(d(q)=\\min\_p A\_m(p,q)\\). Se a aplicação pede uma distância em metros, a resposta é \\(\\rho(\\sqrt{d(q)})\\). Uma imagem sem ponto marcado recebe \\(+\\infty\\). A ordem da soma faz parte da definição tanto quanto a escolha do centro do voxel como posição da amostra.[^3]

Já dá para prever o espelhamento. Em um eixo de comprimento \\(n\\), os índices \\(q,p\\) passam a \\(n-1-q,n-1-p\\). A diferença muda de sinal e \\(T\_h(-k)=T\_h(k)\\). Cada candidato oferece o mesmo custo e os termos entram na soma nas mesmas posições. O argumento vale para qualquer subconjunto dos eixos, inclusive quando vários pontos empatam. Transladar todos os pontos e a consulta por índices inteiros também preserva o valor se a nova grade conserva todos os pontos. Acrescentar um ponto marcado só pode manter ou reduzir o mínimo. Permutar os eixos muda a ordem das adições. No próprio arenito, uma permutação cíclica alterou 44.072 raízes quadradas dessa enumeração, mesmo depois de recompor a orientação original.

Quanto essa definição pode se afastar da geometria? Seja \\(R(p,q)\\) a soma real dos quadrados feita com os espaçamentos armazenados, \\(R\_1\\) o menor desses custos e \\(R\_2\\) o segundo menor. Defina \\(L\_m=(1-u)^{m+2}\\) e \\(U\_m=(1+u)^{m+2}\\). Nos limites de escala que especifico adiante, cada termo positivo é normal. O produto pelo espaçamento entra duas vezes ao elevar o resultado ao quadrado, o próprio quadrado sofre um arredondamento e há no máximo \\(m-1\\) adições não triviais. Como os termos são não negativos, posso aplicar os fatores às parcelas e somar. Segue que

\\[
L\_m R\_1\\le d(q)\\le U\_m R\_1.
\\]

O mesmo par de limites vale candidato a candidato. Se \\(U\_mR\_1<L\_mR\_2\\), o vencedor geométrico continua sendo o único vencedor do cálculo arredondado. É um critério suficiente verificável em aritmética real. Há ainda um controle especialmente bom para depurar o código. Com espaçamento unitário e \\(\\sum\_\\ell(n\_\\ell-1)^2\\le 2^{53}\\), todos os deslocamentos, quadrados e somas parciais são inteiros exatamente representáveis. Nesse domínio, os dois objetivos coincidem inclusive nos empates.

# As parábolas que podemos descartar

Enumerar todos os pontos sólidos para cada voxel de poro seria um jeito caro de obter o mapa. A EDT separável trabalha uma linha de cada vez. Terminadas as direções anteriores, \\(f\_p\\) guarda o menor custo acumulado na posição \\(p\\). Para um espaçamento \\(h\\), a parábola em aritmética real e o valor que quero de fato comparar numa consulta inteira \\(q\\) são, respectivamente,

\\[
g\_p(q)=f\_p+h^2(q-p)^2,\\qquad F\_p(q)=\\rho(f\_p+T\_h(q-p)).
\\]

A abordagem clássica de Felzenszwalb e Huttenlocher usa o fato de que todas as parábolas têm a mesma curvatura. A diferença entre duas delas é uma reta. Basta guardar, em ordem, os pontos que formam a envoltória inferior e a posição a partir da qual cada um ganha do anterior. Cada ponto entra uma vez na pilha e pode sair uma vez. Uma varredura crescente lê a resposta em tempo linear. A construção aceita custos iniciais gerais.[^4] Para máscaras binárias também existem algoritmos lineares em dimensão arbitrária, inclusive com espaçamentos diferentes em cada eixo.[^5]

Para acompanhar o que ocorre em ponto flutuante, vamos construir a pilha. A coordenada armazenada é \\(X\_i=\\rho(hi)\\) e o intercepto é \\(C\_i=\\rho(f\_i+\\rho(X\_i^2))\\). Dados dois candidatos \\(i<j\\), calculo \\(N=\\rho(C\_j-C\_i)\\) e \\(D=2\\rho(X\_j-X\_i)\\). O cruzamento armazenado é \\(b\_{ij}=\\rho(N/D)\\). A reta usa duas coordenadas físicas já arredondadas. O cálculo de \\(F\_i(q)\\), por outro lado, começa com a diferença inteira \\(q-i\\). É nessa passagem entre expressões que podemos perder o candidato que interessa.

A margem que vou usar abaixo depende do comprimento e da escala da **linha**. Suponha \\(1\\le n\\le2^{40}\\), custos finitos entre zero e um limite \\(B\\) representável, admitindo também \\(+\\infty\\), e espaçamento entre os valores *binary64* de \\(10^{-100}\\) e \\(10^{100}\\), inclusive. Calculo \\(G=\\rho(B+T\_h(n))\\) e só aceito a linha se \\(\\rho(G/h)\\le\\rho(10^{300})\\). A margem é \\(\\tau=\\rho(\\rho(2^{-46}G)/h)\\), uma quantidade em unidades de posição. Quero operações arredondadas separadamente, subnormais preservados, exceções IEEE sem interrupção, índices válidos e entrada preservada enquanto calculo. Um produto e uma soma fundidos correspondem a uma expressão diferente. No primeiro eixo de uma máscara \\(B=0\\). Ao terminar um eixo de comprimento \\(n^{\\prime}\\) e espaçamento \\(h^{\\prime}\\), atualizo o limite superior para \\(\\rho(B+T\_{h^{\\prime}}(n^{\\prime}-1))\\).

Na pilha, \\(v\_i\\) guarda o índice do candidato e \\(b\_i\\), seu cruzamento com o anterior. O primeiro entra com \\(b\_0=-\\infty\\). Ao inserir um novo ponto, comparo seus \\(N,D\\) com o topo. Mantenho o topo se \\(N>\\rho(\\rho(b\_i-\\tau)D)\\), caso contrário retiro o topo e repito. Ao permitir que um candidato sobreviva perto de um cruzamento, permito também que os \\(b\_i\\) deixem de crescer. Para consultar a pilha preciso de dois pequenos arrays. \\(z\_i\\) é o **maior** cruzamento até a posição \\(i\\) e \\(m\_i\\) é o **menor** cruzamento da posição \\(i\\) até o fim.

Para a consulta \\(x=X\_q\\), avanço o cursor enquanto \\(z\_{j+1}<x\\) e avalio \\(F\_{v\_j}(q)\\). Olho para a esquerda enquanto \\(z\_{i+1}\\ge\\rho(x-\\tau)\\) e para a direita enquanto \\(m\_i\\le\\rho(x+\\tau)\\). Entre os candidatos visitados devolvo o menor custo. São duas decisões distintas. Um ponto pode desaparecer na construção, antes de vermos a consulta. Também pode sobreviver e ficar além do lugar em que a varredura parou. A prova tem de excluir as duas possibilidades.

# A máscara das 32 tolerâncias

Antes de provar qualquer coisa sobre a pilha, vale testar uma explicação muito tentadora para \\(\\tau\\). Se ela cobrisse o erro de arredondamento de todo cruzamento, bastaria olhar os candidatos que ficam a até uma tolerância de distância. Com duas linhas e dois pontos marcados dá para verificar essa ideia no papel.

Use uma máscara de \\(2\\times8194\\), espaçamento \\(2^{50}\\) entre linhas e \\(h=1+2^{-40}\\) entre colunas. Marque \\((0,8192)\\) e \\((1,8193)\\). Depois do primeiro passe, os únicos custos finitos na linha zero são \\(0\\) e \\(B=2^{100}\\). Escrevendo \\(p=8192\\), as parábolas reais se cruzam na posição física

\\[
s=\\frac{B}{2h}+h(p+\\tfrac12).
\\]

Perto de \\(hp\\), o espaçamento entre números de máquina é \\(2^{-39}\\). O produto real \\(h(p+1)\\) cai na metade do caminho entre \\(X\_p+1\\) e seu sucessor. O primeiro tem significando par. Por isso \\(X\_{p+1}=X\_p+1\\) e o denominador armazenado é exatamente \\(D=2\\). Os quadrados das duas coordenadas têm menos de \\(2^{28}\\). A menor meia distância entre \\(B\\) e seus vizinhos representáveis vale \\(2^{46}\\). Somar o quadrado da coordenada direita a \\(B\\) arredonda para \\(B\\), e subtrair o quadrado da esquerda também. Obtenho \\(N=G=B\\). Assim, \\(b=2^{99}\\) e \\(\\tau=\\rho(2^{54}/h)\\).

O erro é \\(b-s=2^{59}/h-h(p+\\tfrac12)\\). Posso comparar esse número com a tolerância sem nenhuma subtração entre dois `float` enormes. Este trecho usa frações para o cruzamento real e para a diferença final. As operações que formam o cruzamento da pilha continuam em `float`.

```python
from fractions import Fraction

p = 8192
h = 1.0 + 2.0**-40
B = 2.0**100
left, right = h * p, h * (p + 1)
N = (B + right * right) - left * left
D = 2 * (right - left)
b = N / D
extent = h * (p + 2)
tau = (2.0**-46 * (B + extent * extent)) / h

H = Fraction(h)
s = Fraction(B) / (2 * H) + H * Fraction(2 * p + 1, 2)
ratio = abs(Fraction(b) - s) / Fraction(tau)
print(Fraction("31.99") < ratio < 32)
```

A resposta é `True`. Os dois cruzamentos ficam muito depois da coluna 8193. Nos passes de CPU e GPU, todas as 16.388 saídas coincidiram bit a bit com a enumeração. Isso explica como um erro de quase \\(32\\tau\\) na posição do cruzamento pode coexistir com uma imagem inteira correta. Posso ainda variar o índice \\(p=2^k\\) e usar \\(h=1+2^{k-53}\\). A figura mostra a razão calculada com frações para cada máscara, sem precisar alocar as maiores.

{{ figure(src="cruzamentos.png", alt="Em escala logarítmica, a razão entre o erro do cruzamento extrapolado e a tolerância sobe de cerca de meio a pouco menos de 4.096. O ponto em k igual a 13 fica logo abaixo de 32.", caption="Cada ponto usa dois candidatos. O eixo vertical mede o deslocamento do cruzamento real em unidades da margem interna da pilha. A linha tracejada corresponde a uma tolerância. O losango marca a máscara de 8.194 colunas.") }}

## O que consigo limitar dentro da grade

Fixo uma consulta \\(q\\). O número que determina a resposta é o sinal de \\(F\_j(q)-F\_i(q)\\) para os candidatos que disputam aquele ponto. Se \\(x=X\_q\\), consigo comparar essa diferença com \\(N-Dx\\), tomando a expressão afim em aritmética real sobre os operandos armazenados. Para ver de onde vem a escala do erro, escrevo \\(H=hn\\) e \\(S=uG/h\\). No cálculo de \\(G\\) o arredondamento de \\(hn\\) entra duas vezes no quadrado, e há ainda o arredondamento do quadrado e o da soma com \\(B\\). Logo \\(G\\ge(1-u)^4(B+H^2)\\). A multiplicação por \\(2^{-46}=128u\\) é exata nessa faixa. A divisão por \\(h\\) dá \\(127S\\le\\tau\\le129S\\).

Para um candidato \\(p\\), comparo \\(F\_p(q)\\) com \\(f\_p+h^2(q-p)^2\\) e \\(C\_p\\) com \\(f\_p+(hp)^2\\). Cada erro custa menos de \\(5uG\\). Aproximar \\((hq)^2-2(hp)(hq)\\) por \\(x^2-2X\_px\\) custa menos de \\(7uG\\). Para deslocamento zero a soma preserva o valor de \\(f\_p\\), mesmo que seja subnormal. Qualquer deslocamento não nulo tem quadrado normal no intervalo de espaçamentos acima. Reunindo os termos, obtenho

\\[
\\left|F\_p(q)-(x^2+C\_p-2X\_px)\\right|<20uG.
\\]

Ao subtrair a estimativa de \\(i\\) da de \\(j\\), o termo comum \\(x^2\\) desaparece. As duas estimativas custam juntas menos de \\(40uG\\). O arredondamento de \\(C\_j-C\_i\\) custa até \\(uG\\), e arredondar a diferença das coordenadas no denominador acrescenta menos de \\(2{,}01uG\\) depois de multiplicar por \\(x\\). Além disso \\(X\_j-X\_i\\ge h(1-2un)\\), de modo que \\(D>1{,}99h\\) para o limite de comprimento adotado. Chego à desigualdade que vou usar na pilha,

\\[
\\bigl|(N-Dx)-(F\_j(q)-F\_i(q))\\bigr|\\le44uG.
\\]

Ainda posso perguntar quando é que o próprio cruzamento físico tem erro pequeno. Para o numerador e o denominador reais \\(N^{\\ast},D^{\\ast}\\), vale \\(N^{\\ast}=D^{\\ast}s\\). No erro do quociente aparece o termo \\(|D-D^{\\ast}|\\,|s|/D\\). Se \\(|s|\\le H\\), a perturbação multiplicada por \\(|s|\\) fica abaixo de \\(6{,}01uG\\), e a do numerador fica abaixo de \\(11uG\\). Ao somar o arredondamento da divisão, resulta \\(|b-s|<10S<0{,}079\\tau\\). Portanto, no segmento amostrado posso de fato limitar o erro do cruzamento a uma pequena fração da margem. Na máscara das 32 tolerâncias, é o fator \\(|s|\\) de uma **extrapolação** que cresce. A estimativa do erro em \\(q\\) continua valendo nos dois casos.

## Por que o minimizador sobrevive e recebe uma visita

Chame de \\(E\\) o limite do erro da comparação, de \\(d\_0\\) um limite inferior positivo para \\(D\\) e ponha \\(r=E/d\_0\\). Assim \\(r\\) mede posição. Sejam \\(e\_b\\) o erro de armazenar \\(N/D\\), \\(e\_c\\) o erro de arredondar o corte \\(b-\\tau\\), \\(De\_p\\) o limite de erro no produto desse corte por \\(D\\), quando finito, e \\(e\_x\\) o erro de formar as extremidades \\(x\\pm\\tau\\). O argumento da pilha só precisa destas duas margens,

\\[
\\tau>2r+e\_b+e\_c+e\_p,\\qquad
\\tau\\ge r+e\_b+e\_x .
\\]

Para entender a primeira, escolha **qualquer** minimizador \\(w\\) em \\(q\\), inclusive se houver empate. Para um candidato \\(a<w\\), temos \\(F\_w(q)-F\_a(q)\\le0\\). Para \\(t>w\\), temos \\(F\_t(q)-F\_w(q)\\ge0\\). Aplicar o limite de erro aos dois sinais, dividir por \\(D>0\\) e arredondar o cruzamento dá dois limites de um lado só,

\\[
b\_{aw}\\le x+r+e\_b,\\qquad b\_{wt}\\ge x-r-e\_b.
\\]

Depois que \\(w\\) entrou na pilha, seu vizinho imediatamente abaixo permanece o mesmo até uma eventual retirada de \\(w\\). Suponha que um novo \\(t\\) tente retirá-lo. O corte calculado satisfaz \\(c\\le x+r+e\_b-\\tau+e\_c\\). Para o par \\((w,t)\\), vale \\(N-Dx\\ge-E\\). Portanto \\(N-cD\\ge-E+D(\\tau-r-e\_b-e\_c)>De\_p\\). Mesmo arredondando o produto, o teste mantém \\(w\\). Se o produto transbordar para \\(-\\infty\\), também o mantém. Transbordar para \\(+\\infty\\) seria incompatível com \\(cD<N\\) finito. O candidato no fundo já está protegido pelo sentinela \\(-\\infty\\).

Agora a pilha está pronta, mas o cursor pode ter parado do outro lado do minimizador. Se \\(w\\) está à esquerda, cada máximo de prefixo usado no caminho inclui o cruzamento de \\(w\\) com seu vizinho à direita, que é pelo menos \\(x-r-e\_b\\). A varredura à esquerda segue adiante. Se \\(w\\) está à direita, cada mínimo de sufixo no caminho inclui seu cruzamento de entrada, no máximo \\(x+r+e\_b\\). A varredura à direita também chega lá. A segunda margem cobre o arredondamento dos dois extremos. O candidato inicial sempre é avaliado.

Na escala deste passe, \\(r=44uG/(1{,}99h)<23S\\). A divisão armazenada custa menos de \\(S\\), o corte e o produto admitem \\(e\_c=e\_p=2S\\) e basta \\(e\_x=3S\\) para os limites da varredura. As duas despesas são menores que \\(51S\\) e \\(27S\\), respectivamente. A linha dispõe de pelo menos \\(127S\\). É aqui que a tolerância numérica adquire uma função demonstrável. Um minimizador sobrevive e chega à comparação final na consulta que ele minimiza.

Falta passar da linha à imagem. No primeiro eixo de uma máscara os custos são zero ou infinito. Duas varreduras inteiras encontram o menor deslocamento, e \\(T\_h\\) é não decrescente em \\(|k|\\). Nos eixos seguintes, para qualquer termo fixo \\(t\\ge0\\), a aplicação \\(a\\mapsto\\rho(a+t)\\) também é não decrescente. Posso minimizar nos eixos anteriores antes de acrescentar a contribuição atual e obter o mesmo **valor** da enumeração de todos os pontos. Uma adição posterior pode empatar custos parciais antes diferentes, por isso recuperar todos os índices que empatam no fim exigiria outro argumento. Linhas sem candidatos ficam inteiras em \\(+\\infty\\), e imagens de um lote são avaliadas de forma independente.

Dá para exercitar a hipótese sobre exceções com uma linha de cinco posições. Tome \\(f=(0,2^{1023},+\\infty,+\\infty,2^{1023})\\), \\(h=2^{50}\\) e \\(B=2^{1023}\\). A linha passa pela verificação de escala. Durante a construção, um produto na comparação pode transbordar e levantar a flag de *overflow*. Com o comportamento IEEE sem interrupção, as cinco saídas são \\((0,1,4,9,16)\\,2^{100}\\), exatamente o que se obtém ao enumerar os candidatos. Esse exemplo separa duas verificações que, olhando só o mapa de saída, eu poderia tomar pela mesma coisa. Todos os valores devolvidos são finitos, e ainda assim uma operação intermediária pode transbordar.

## Um mínimo pode até andar para trás

Há uma razão adicional para a prova fixar uma consulta. Na aritmética real, ao mover a consulta para a direita, o índice do vencedor na envoltória também avança ou fica parado. Veja o que acontece com dois pontos, \\((0,0,0)\\) e \\((1,1,1)\\), e espaçamentos \\((2^{14}+2,2^{14}-2,1)\\). Escreva \\(J=2^{28}\\). Para a consulta \\((0,0,x)\\), o primeiro custo é \\(\\rho(x^2)\\) e o segundo é \\(\\rho(2J+8+\\rho((x-1)^2))\\). A soma dos quadrados dos dois primeiros espaçamentos já explica a constante \\(2J+8\\).

Perto de \\(J^2\\) uma ulp vale 16. Se \\(x=J+3\\), o segundo ponto ganha por uma ulp. Se avanço para \\(x=J+4\\), o **primeiro** ganha por uma ulp. Na geometria real o primeiro está mais perto nas duas consultas. Para verificar os quatro valores bastam estas linhas, sem materializar uma imagem com mais de 268 milhões de colunas.

```python
from math import ulp

J = 2**28
for x in (J + 3, J + 4):
    first = float(x * x)
    previous_square = float((x - 1) ** 2)
    second = float(2 * J + 8) + previous_square
    print(x - J, (second - first) / ulp(first))
```

A saída é `3 -1.0`, seguida de `4 1.0`. Na matriz de custos dessas duas linhas e duas colunas, o mínimo estrito passa da coluna 2 à coluna 1. Essa submatriz viola a monotonicidade total explorada por algoritmos de busca de mínimos por linha. Assim, aquele caminho clássico para obter tempo linear precisa de uma hipótese adicional para esta aritmética. A inversão em duas consultas, sozinha, também não estabelece um limite inferior quadrático para o problema.[^6]

# O preço de olhar para o vizinho

A pilha, os máximos de prefixo e os mínimos de sufixo ocupam \\(O(n)\\) de memória. A construção e o avanço do cursor custam \\(O(n)\\) operações. O que falta contar são as visitas aos vizinhos. Chamo de \\(K\\) o número dessas avaliações adicionais, somadas sobre todas as consultas da linha. O custo total é \\(O(n+K)\\). A largura da margem e os cruzamentos que ficaram fora de ordem determinam se \\(K\\) é pequeno.

Há um jeito de estimar \\(K\\) olhando só para a pilha pronta. Ponha \\(\\delta=h(1-2un)>0\\) e \\(a=\\tau+3S\\). Se há \\(k+1\\) candidatos, há \\(k\\) arestas entre candidatos consecutivos. Uma visita adicional atravessa precisamente uma dessas arestas. Para atravessar a aresta \\(t\\) para a esquerda é preciso que \\(z\_t<x\\le z\_t+a\\). Para atravessá-la para a direita é preciso que \\(m\_t-a\\le x\\le z\_t\\). A união ocupa um intervalo de comprimento \\(z\_t-m\_t+2a\\). Como duas consultas consecutivas estão separadas por pelo menos \\(\\delta\\), posso contar quantas cabem ali e somar,

\\[
K\\le k+\\frac{2ka+\\sum\_{t=1}^k(z\_t-m\_t)}{\\delta}.
\\]

Se os cruzamentos estão em ordem, \\(z\_t=m\_t=b\_t\\). Uma razão \\(a/h\\) uniformemente limitada basta então para ter trabalho linear. Quando os cruzamentos ficam fora de ordem, a soma mede quanto a região que precisa ser percorrida alargou em cada aresta.

Duas linhas densas ajudam a interpretar esse limite. Na primeira, tome uma máscara inteira marcada de \\(1\\times n\\) com espaçamento unitário. No último eixo, todos os custos iniciais são zero, nos comprimentos considerados aqui os cruzamentos são os meios-inteiros \\(t-1/2\\) e, até \\(n=2^{22}\\), a margem \\(2^{-46}n^2\\) chega no máximo a \\(1/4\\). Nenhuma consulta alcança o vizinho. Para \\(n=2^r\\) até \\(r=26\\), os extremos da janela ainda são representáveis. Se \\(g=\\min(n-1,\\lfloor\\tau+1/2\\rfloor)\\), a contagem exata, já descontadas as pontas, é \\(K=2ng-g(g+1)\\). Em \\(n=2^{26}\\) cada consulta interior visita 128 vizinhos além do ponto inicial. Ainda é a mesma grade unitária.

Na segunda, marque todos os pontos de uma máscara de \\(2\\times n\\) e use espaçamentos \\((2^{100},1)\\). No último eixo todo \\(f\_p\\) vale zero, mas o limite que veio do primeiro eixo é \\(B=2^{200}\\). O cálculo dá \\(G=B\\) e \\(\\tau=2^{154}\\). Todos os cruzamentos finitos estão entre zero e \\(2^{80}\\). Toda a pilha sobrevive. As duas extremidades arredondadas da janela em qualquer consulta são \\(-\\tau\\) e \\(+\\tau\\). Cada uma das \\(n\\) consultas visita exatamente \\(n\\) candidatos. O mínimo em cada posição é zero e seu vencedor é único. O custo quadrático desse passe vem do limite de escala que ele recebeu.

{{ figure(src="trabalho.png", alt="Na esquerda, as médias medidas ficam perto de um para máscaras de Bernoulli e acompanham o comprimento da linha para a máscara densa anisotrópica. Na direita, a fórmula para a grade unitária cresce depois da potência 22.", caption="Número médio de custos avaliados por consulta, incluindo o primeiro. À esquerda estão medições para linhas de 64, 128 e 256 amostras. À direita está o valor deduzido da fórmula da grade unitária. As duas escalas verticais são logarítmicas.") }}

Também medi tempo, pois visitar o mesmo número de candidatos pode ter custos diferentes de memória. Compilei para a mesma CPU três rotinas de linha, a pilha com margem, a enumeração contígua com os quadrados pré-calculados e a envoltória que avalia um único ponto. Foram 64 linhas por lote em um núcleo lógico fixo do Ryzen 9 5900XT, GCC 15.2, otimização `-O3` e contração de ponto flutuante desativada. O relógio começa depois de alocar o espaço de trabalho e inclui a preparação da tabela ou da tolerância e a escrita da saída. Alternei as seis ordens possíveis das rotinas em doze repetições após três aquecimentos. A tabela traz medianas em milissegundos para comprimentos que permitem ver a inversão.

| Linhas e comprimento | Pilha com margem | Enumeração | Um candidato |
| --- | ---: | ---: | ---: |
| Bernoulli, 64 | 0,0221 | 0,0679 | 0,0149 |
| Bernoulli, 256 | 0,135 | 1,04 | 0,113 |
| Bernoulli, 1.024 | 0,639 | 15,9 | 0,582 |
| Densas anisotrópicas, 64 | 0,220 | 0,0867 | 0,0129 |
| Densas anisotrópicas, 256 | 2,89 | 1,40 | 0,0487 |
| Densas anisotrópicas, 1.024 | 44,2 | 21,9 | 0,195 |

Nas máscaras de Bernoulli, a probabilidade de marcar um ponto era 0,02 e os espaçamentos eram \\((0{,}7,1{,}1)\\). Nas três larguras instrumentadas na figura, o passe avaliou em média de 1,012 a 1,017 candidatos por consulta. Na família anisotrópica, percorrer a pilha inteira saiu mais caro do que enumerar contiguamente. No arenito, contei 378.178 avaliações extras no segundo eixo e 574.905 no terceiro, cada qual com oito milhões de consultas. Para o lote completo do último eixo, obtive medianas de 55,3 ms com a pilha e 540,5 ms com a enumeração. Esses tempos medem o último passe na máquina usada. A rotina de um só candidato acertou as entradas cronometradas, embora falhe em outras entradas que admitem a mesma definição de custo.

Também cronometrei mapas completos com três máscaras 2D (128, 256 e 512 amostras por lado) e três 3D (32, 64 e 96 por lado). Usei probabilidade de 0,02 para marcar cada ponto, dois cantos opostos marcados e os dados já na memória. Essa medição incluiu a alocação da saída e a raiz quadrada para que ambas as chamadas devolvessem distâncias. No quadrado de lado 512, as medianas foram 4,40 ms para a pilha compilada e 11,08 ms para o SciPy. No cubo de lado 96, foram 28,11 e 72,46 ms. A razão entre medianas variou de 2,23 a 2,94 nas seis entradas. Aqui já entram o layout dos arrays e a produção do mapa inteiro. Para atribuir um custo à margem, volto à experiência anterior, que compara rotinas no mesmo compilador e isola o último passe.

# O que os testes conseguem distinguir

Para conferir as comparações, usei uma enumeração por frações que arredonda de volta a *binary64* **depois de cada operação**. Arredondar uma única vez no fim verificaria outra especificação. Testei todas as máscaras de \\(2\\times3\\) em quatro espaçamentos e todas as de \\(2\\times2\\times2\\) em três. São 1.024 combinações de máscara e espaçamento, incluindo máscaras vazias, decimais e anisotropia extrema que passa pelas verificações. Os passes em CPU e GPU e uma enumeração independente concordaram com os 7.680 valores de referência. Conferi também as instruções do kernel usado na GPU, uma RTX 5070, para verificar que as operações relevantes arredondavam separadamente. Isso documenta o ambiente em que medi os resultados.

Dois exemplos de seis pixels isolam o empate no cruzamento. Marque \\((1,0)\\) e \\((0,2)\\) numa máscara de \\(2\\times3\\) com espaçamentos \\((2^{-26},1)\\). Depois do primeiro eixo, a linha zero contém \\((2^{-52},+\\infty,0)\\). Na coluna 1, o candidato da esquerda custa \\(1+2^{-52}\\) e o da direita custa \\(1\\). O cruzamento armazenado é exatamente 1 porque \\(\\rho(4-2^{-52})=4\\). Espelhe as colunas e quem ganha é o candidato da esquerda. O cruzamento continua em 1 porque \\(\\rho(4+2^{-52})=4\\) também. Uma regra fixa para decidir a igualdade sempre perde um dos dois exemplos. Em outra linha de 749 posições, com quatro custos finitos e \\(h=\\rho(0{,}3)\\), a envoltória sem margem elimina o ponto 728 e devolve o 729 em \\(q=119\\). O custo fica uma ulp acima. Aqui a decisão que perde o candidato acontece na construção.

Para medir separadamente essas duas decisões, removi a margem ao retirar candidatos ou ao visitar vizinhos. Reusei as mesmas 512 máscaras de \\(24^2\\) em cinco espaçamentos e 256 máscaras de \\(10^3\\) em três. As probabilidades de um ponto marcado eram 0,08 e 0,05, respectivamente, com o primeiro voxel sempre marcado. Cada eixo recebeu o resultado **enumerado** do anterior. Assim uma falha de um passe não se propaga para o passe cujo erro estou contando. A tabela conta consultas após o primeiro eixo.

| Variante do passe | Custos diferentes da enumeração em 3.010.560 consultas |
| --- | ---: |
| Envoltória convencional, um candidato | 3.895 |
| Sem margem na retirada da pilha | 107 |
| Sem margem na busca dos vizinhos | 2.554 |
| Com as duas margens | 0 |

As 2.554 divergências não estão distribuídas uniformemente. Em \\((0{,}1,0{,}3)\\), retirar a margem da busca deu 1.688 resultados diferentes e retirar apenas a margem da pilha deu zero. Em \\((0{,}3,0{,}3,0{,}3)\\) os números foram 825 e 104, todos no último eixo entre 256 mil consultas. Na grade unitária ambas as ablações acertaram todas as consultas testadas. A busca sem margem ainda avaliava o vizinho em caso de igualdade. Os exemplos de empate explicam uma falha possível, e os números mostram que corrigir só a igualdade não cobre as demais.

# De volta aos 42 voxels

A segmentação de Berea, distribuída com o exemplo de extração de redes do OpenPNM, tem \\(200^3\\) voxels com espaçamento isotrópico armazenado a partir de \\(5{,}345\\times10^{-6}\\) metros. Dos oito milhões de voxels, 1.589.722 são poros.[^7] Medi distâncias de centro a centro, usando cada voxel sólido como candidato. Essa mesma convenção já foi usada para estudar a distribuição dos poros em arenitos digitalizados.[^8] A contagem que faço é o número de centros de poro em uma camada junto à rocha. Multiplicá-la pelo volume de um voxel dá o volume dessa camada no modelo discretizado.

No SciPy pedi também os índices dos vizinhos com `return_indices=True`. Isso permite refazer o custo do **ponto que foi escolhido** antes de tirar a raiz. Na imagem original, 415 desses custos quadráticos excederam o mínimo enumerado, por até duas ulps. Depois da raiz quadrada, sobraram 53 distâncias diferentes. Refazer a raiz do custo do ponto escolhido reproduziu todas as distâncias devolvidas pelo SciPy. Conferi também 32 consultas de poro sorteadas em cada espaçamento e oito consultas diagnósticas no espaçamento de aquisição com o cálculo por frações. No espelhamento, o próprio SciPy mudou 84 raízes e a enumeração preservou todas, como prevê o argumento do sinal do deslocamento. Com espaçamento unitário, as comparações coincidiram. Acrescentar os mesmos 1.024 pontos sólidos sorteados entre os poros também nunca aumentou uma distância.

Como o volume é isotrópico, existe uma terceira convenção prática. Posso calcular a EDT na grade unitária e multiplicar a distância resultante por \\(h\\) ao final. Nesse volume o resultado preservou tanto o espelhamento quanto a permutação cíclica. Ainda assim, ele diferiu da raiz do custo acumulado na ordem dos eixos em 129.095 voxels. Nenhuma geometria mudou entre os testes. Mudou o ponto em que introduzi o espaçamento físico na conta.

## Uma casca inteira no mesmo raio

Para um raio \\(t\\), defino \\(C(t)\\) como o número de centros de poro a distância **menor ou igual** a \\(t\\) do sólido mais próximo. Nos primeiros quatro raios que testei, um, dois, cinco e dez espaçamentos, as contagens coincidiram. Depois de observar as diferenças nos mapas, fixei uma segunda análise antes de calcular outras contagens. Em uma grade isotrópica, deslocamentos inteiros cuja soma dos quadrados vale \\(j\\) pertencem à mesma casca. Tomei todos os \\(j\\) atingíveis até o poro mais profundo e usei \\(t\_j=\\rho(h\\sqrt j)\\) com **um único arredondamento**. Confirmei cada limiar comparando \\(h^2j\\), com frações, aos quadrados dos pontos médios entre números de máquina adjacentes. Assim evitei introduzir mais um arredondamento ao construir a régua da comparação.

{{ figure(src="contagens.png", alt="A diferença de contagens fica em zero para 157 dos 163 raios. O desvio mais alto, de 42 voxels, ocorre a 27,2543 micrômetros. Os outros cinco são de um ou dois voxels.", caption="Em cada raio subtraí a contagem do SciPy da contagem por enumeração na imagem original. Os círculos azuis marcam acordo e os losangos roxos marcam os seis raios com diferença. O espaçamento entrou nas contas em metros.") }}

No maior desvio, \\(j=26\\), os 8.310 voxels da casca ficam à mesma distância geométrica da rocha. O valor armazenado de \\(t\_{26}\\) está logo **abaixo** do valor real de \\(h\\sqrt{26}\\). De fato \\(\\lfloor t\_{26}^2/h^2\\rfloor=25\\) usando os valores armazenados e fazendo a comparação em aritmética real. Uma regra inteira que inclui a casca \\(j\\le26\\) conta todos os 8.310. Uma comparação geométrica com o raio físico armazenado exclui os 8.310. Eis o que aconteceu entre esses dois extremos.

| Regra aplicada ao volume | Incluídos na casca 26 | Total acumulado |
| --- | ---: | ---: |
| Grade inteira, incluindo a casca | 8.310 | 1.526.066 |
| Geometria real com o raio armazenado | 0 | 1.517.756 |
| Enumeração em ordem de eixos | 3.746 | 1.521.502 |
| SciPy na imagem original | 3.704 | 1.521.460 |
| SciPy após espelhar os três eixos | 3.721 | 1.521.477 |

Entre a enumeração e o SciPy na imagem original, a diferença corresponde a 0,00264 ponto percentual do espaço poroso. No espelhamento, o próprio SciPy acrescentou 17 voxels à contagem líquida nesse raio. Em 41 dos 163 raios, tanto a enumeração quanto o SciPy ficaram abaixo da regra inteira inclusiva. A maior diferença para essa regra foi de 14.109 voxels na casca \\(j=6\\), em que os dois cálculos em ponto flutuante concordaram. É um caso em que olhar apenas a diferença entre implementações esconderia a escolha de limiar que mais pesou no resultado.

{{ figure(src="berea.png", alt="Corte binário do arenito à esquerda e ampliação da área demarcada à direita. Um círculo destaca o único voxel deste plano cuja inclusão muda no raio da casca 26.", caption="Corte 109 de Berea e recorte de 25 × 25 voxels. A fase escura é rocha. No recorte, o azul marca poros incluídos pelos dois cálculos e o branco, poros excluídos por ambos. O voxel roxo circulado entra pela enumeração. As distâncias foram calculadas no volume tridimensional. Dados do OpenPNM.") }}

Os 42 voxels ficam em 36 dos 200 planos perpendiculares ao primeiro eixo. Marquei o mais próximo do centro do volume, \\((109,116,97)\\) em índices a partir de zero. Ele é o único desse plano. Seus três vizinhos sólidos geometricamente mais próximos estão em \\((108,111,97)\\), \\((108,112,100)\\) e \\((109,111,98)\\). O SciPy devolveu o primeiro. Os deslocamentos têm o mesmo comprimento quadrático **inteiro**, 26. Vale calcular o que cada um oferece no teste de inclusão.

```python
from math import sqrt, ulp

h = 5.345e-6
radius = float.fromhex("0x1.c9402701c6e0cp-16")

for offset in ((1, 5, 0), (1, 4, -3), (0, 5, -1)):
    cost = 0.0
    for step in offset:
        x = step * h
        cost += x * x
    distance = sqrt(cost)
    print(offset, (distance - radius) / ulp(radius), distance <= radius)
```

As três linhas devolvem `1.0 False`, `0.0 True` e `1.0 False` para a distância em ulps acima do raio e a decisão correspondente. O hexadecimal guarda exatamente os bits do limiar usado na imagem. Nos 42 voxels, a enumeração caiu em `0x1.c9402701c6e0cp-16` e o SciPy em `0x1.c9402701c6e0dp-16`. O último dígito muda de `c` para `d`, ou de `1100` para `1101`. Aqui "um bit" é literal. Mover o limiar para o número representável imediatamente abaixo faz os dois cálculos contarem 1.517.756 voxels. Um passo acima do limiar original, ambos contam 1.526.066. A medição diz quanto mudou a camada definida por essa régua. Medir permeabilidade exigiria calcular também o transporte pelo volume. 


# O que isso muda numa borda de segmentação

Para chegar mais perto da pergunta que motivou o teste, usei cinco volumes clínicos públicos com máscaras de referência e espaçamentos de aquisição diferentes entre eixos. Recortei a caixa de cada região anotada, acrescentei uma camada de fundo e medi, de cada voxel interno, a distância ao centro de fundo mais próximo. Mantive os espaçamentos ortogonais originais. A tabela conta voxels de primeiro plano cuja **distância devolvida** mudou. "Original" compara a raiz do mínimo em ordem de eixos com o SciPy. As duas últimas colunas comparam cada cálculo consigo mesmo após desfazer uma permutação cíclica.[^9]

| Máscara | Voxels internos | Original | Permutação, ordem de eixos | Permutação, SciPy |
| --- | ---: | ---: | ---: | ---: |
| `brain1` | 4.137 | 0 | 0 | 0 |
| `brain2` | 453 | 0 | 0 | 0 |
| `breast1` | 143 | 0 | 0 | 0 |
| `lung1` | 837 | 0 | 0 | 0 |
| `lung2` | 24.644 | 1 | 440 | 442 |

Só `lung2` teve uma diferença na orientação original, de uma ulp num único voxel. Nessa mesma máscara o SciPy mudou uma raiz por espelhamento. A avaliação em ordem fixa preservou todas as raízes sob espelhamento nas cinco imagens. As centenas de mudanças por permutação em `lung2` respondem a outra pergunta, pois a permutação muda qual eixo entra primeiro na soma.

## Um pixel capaz de mudar o escore de 0,25 para 0,50

Considere duas bordas não vazias \\(U,V\\). Conto as consultas de \\(U\\) até \\(V\\) que ficam a distância no máximo \\(t\\), faço o mesmo de \\(V\\) até \\(U\\) e divido a soma por \\(|U|+|V|\\). Cada pixel vale um voto. O *surface Dice* usado por Nikolov e colegas pondera elementos de superfície por sua área. Aqui escolhi centros e pesos unitários para poder seguir cada voto individualmente.[^10]

Em uma máscara de \\(5\\times9\\), tome \\(U=\\{(4,3)\\}\\) e \\(V=\\{(0,0),(0,6),(4,8)\\}\\). Use espaçamento isotrópico armazenado a partir de 1,1 e limiar \\(t=5{,}5\\), sem folga relativa. Em unidades de grade, os três destinos estão exatamente a cinco passos euclidianos. O deslocamento horizontal até \\((4,8)\\) produz custo quadrático 30,25. Os deslocamentos com catetos 4 e 3 produzem o número dois passos acima de 30,25. As raízes arredondadas são 5,5 e seu sucessor. Eis a decisão do SciPy em cada uma das quatro consultas.

```python
from scipy.ndimage import distance_transform_edt

u = [(4, 3)]
v = [(0, 0), (0, 6), (4, 8)]

def scipy_hits(queries, sites):
    mask = [[1] * 9 for _ in range(5)]
    for row, col in sites:
        mask[row][col] = 0
    distance = distance_transform_edt(mask, sampling=(1.1, 1.1))
    return [bool(distance[row, col] <= 5.5) for row, col in queries]

print(scipy_hits(u, v), scipy_hits(v, u))
```

A saída é `[False] [False, False, True]`. De \\(U\\) para \\(V\\), o SciPy escolheu um dos pontos diagonais. A enumeração alcança o horizontal e dá `True` nessa consulta. De \\(V\\) para \\(U\\) só existe um destino. Os dois cálculos aceitam só o pixel horizontal. Resultado final, \\(1/4\\) pelo SciPy e \\(2/4\\) pela enumeração. Em aritmética real sobre o espaçamento armazenado, as quatro distâncias são exatamente \\(5\\rho(1{,}1)=5{,}5+2^{-51}\\), todas acima do limiar. Se a entrada do problema for o decimal exato \\(11/10\\), as quatro distâncias são exatamente 5,5. Admitir uma folga relativa de \\(10^{-6}\\) na comparação também inclui as quatro, por uma regra de avaliação documentável à parte.

Quis saber se encontraria algo parecido nas bordas desenhadas por pessoas. Usei as duas anotações dos vasos da retina em todos os 20 pares de imagens do STARE, de \\(605\\times700\\) pixels. Um pixel anotado pertence à borda quando pelo menos um dos quatro vizinhos por face está fora da máscara, tratando o exterior da imagem como fundo. Testei \\((1,1)\\), \\((0{,}7,0{,}7)\\) e \\((0{,}7,1{,}3)\\) como espaçamentos. Os decimais aqui são testes numéricos que impus às máscaras. Para cada espaçamento usei limiares de um, dois e cinco espaçamentos de linha.[^11]

Foram 667.986 consultas direcionais **por espaçamento**. A raiz do custo mínimo, a distância do SciPy e a reavaliação do vizinho escolhido deram os mesmos valores correspondentes. Em nenhum dos limiares uma decisão mudou. Em 80 consultas predefinidas por espaçamento conferi ainda a enumeração completa dos pontos. O exemplo com quatro votos mostra como construir uma mudança de escore. As retinas dizem o que observei em pares de bordas anotadas, com as convenções e os limiares que de fato testei.

## Como refazer a contagem no arenito

Deixei um script que recebe a segmentação original, verifica seu SHA-256, enumera os custos ao longo dos três eixos, repete o espelhamento no SciPy e constrói os 163 limiares por comparação racional. É possível refazer os números da figura e da tabela de contagens sem implementar a pilha da prova. Com o SciPy 1.18.1 e os dois arquivos no mesmo diretório, o comando é `python reproduce_edt.py berea_100_to_300.npz`. As seis linhas que diferem imprimem o raio em hexadecimal e as duas contagens. [Script de reprodução](reproduce_edt.py) · [Volume de Berea na revisão utilizada](https://raw.githubusercontent.com/PMEAL/OpenPNM/86d9855f7799a5523dd9e579ba94693d3caa27ec/tests/fixtures/berea_100_to_300.npz).

Quando voltar a calcular uma métrica de borda, o que quero guardar junto com o escore é algo que eu possa interrogar. No caso do arenito, bastam um índice, os três vizinhos e os bits do raio para refazer a decisão do voxel circulado. Se eu guardasse só "27,2543 µm", perderia justamente a informação que decide se ele entra. Nas retinas eu poderia repetir o cálculo inteiro e obter a mesma decisão em cada consulta. São dois resultados que eu gostaria de saber distinguir ao ler o mesmo número numa tabela de segmentação.

# Referências

[^1]: VIANA, Rodolfo. [O que o Dice não vê](@/publicacoes/dice/index.md). 2026.

[^2]: SciPy Developers. [Documentação de `scipy.ndimage.distance_transform_edt`](https://docs.scipy.org/doc/scipy/reference/generated/scipy.ndimage.distance_transform_edt.html). A opção `sampling` define o espaçamento e `return_indices` permite inspecionar o ponto de fundo escolhido.

[^3]: IEEE. *IEEE Standard for Floating-Point Arithmetic*. IEEE Std 754-2019. [DOI](https://doi.org/10.1109/IEEESTD.2019.8766229).

[^4]: FELZENSZWALB, Pedro F. e HUTTENLOCHER, Daniel P. *Distance Transforms of Sampled Functions*. Theory of Computing, v. 8, p. 415–428, 2012. [Artigo](https://theoryofcomputing.org/articles/v008a019/).

[^5]: MAURER, Calvin R. Jr., QI, Rensheng e RAGHAVAN, Vijay. *A Linear Time Algorithm for Computing Exact Euclidean Distance Transforms of Binary Images in Arbitrary Dimensions*. IEEE Transactions on Pattern Analysis and Machine Intelligence, v. 25, p. 265–270, 2003. [DOI](https://doi.org/10.1109/TPAMI.2003.1177156).

[^6]: AGGARWAL, Alok, KLAWE, Maria M., MORAN, Shlomo, SHOR, Peter e WILBER, Robert. *Geometric Applications of a Matrix-Searching Algorithm*. Algorithmica, v. 2, p. 195–208, 1987. [DOI](https://doi.org/10.1007/BF01840359).

[^7]: OpenPNM. [Exemplo de extração de redes que fornece a segmentação e o espaçamento](https://openpnm.org/examples/applications/network_extraction.html).

[^8]: MANWART, C., TORQUATO, S. e HILFER, R. *Stochastic Reconstruction of Sandstones*. Physical Review E, v. 62, p. 893–899, 2000. [DOI](https://doi.org/10.1103/PhysRevE.62.893).

[^9]: VAN GRIETHUYSEN, Joost J. M. et al. *Computational Radiomics System to Decode the Radiographic Phenotype*. Cancer Research, v. 77, p. e104–e107, 2017. [Artigo](https://doi.org/10.1158/0008-5472.CAN-17-0339) · [Cinco máscaras, na revisão utilizada](https://github.com/AIM-Harvard/pyradiomics/tree/6a761c4eb01905cfcb1139b0b158547c55edd4df/data).

[^10]: NIKOLOV, Stanislav et al. *Clinically Applicable Segmentation of Head and Neck Anatomy for Radiotherapy: Deep Learning Algorithm Development and Validation Study*. Journal of Medical Internet Research, v. 23, e26151, 2021. [Definição e uso do *surface Dice*](https://www.jmir.org/2021/7/e26151/).

[^11]: HOOVER, Adam, KOUZNETSOVA, Valentina e GOLDBAUM, Michael. *Locating Blood Vessels in Retinal Images by Piecewise Threshold Probing of a Matched Filter Response*. IEEE Transactions on Medical Imaging, v. 19, p. 203–210, 2000. [Artigo](https://doi.org/10.1109/42.845178) · [Imagens e anotações do STARE](http://cecas.clemson.edu/~ahoover/stare/probing/).
