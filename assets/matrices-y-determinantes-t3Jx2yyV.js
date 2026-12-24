var e=`# Matrices y determinantes\r
\r
> Guía de estudio elaborada a partir del temario del cuaderno (periodo 202415, 2024). No sustituye los apuntes de clase ni las correcciones del docente.\r
\r
## 1. Definición, notación y tipos de matrices\r
\r
Una **matriz** $A$ de orden $m\\times n$ con entradas en un campo $K$ (aquí $K=\\mathbb{R}$ o $K=\\mathbb{C}$) es un arreglo rectangular de $m$ filas y $n$ columnas:\r
\r
$$\r
A=\\begin{pmatrix}\r
a_{11} & a_{12} & \\cdots & a_{1n}\\\\\r
a_{21} & a_{22} & \\cdots & a_{2n}\\\\\r
\\vdots & \\vdots & \\ddots & \\vdots\\\\\r
a_{m1} & a_{m2} & \\cdots & a_{mn}\r
\\end{pmatrix}, \\qquad a_{ij}\\in K.\r
$$\r
\r
Se denota $M_{m\\times n}(K)$; si $m=n$, $M_n(K)$. La entrada $a_{ij}$ está en la fila $i$, columna $j$. Dos matrices son iguales si tienen igual orden y entradas.\r
\r
**Tipos usuales:**\r
\r
- **Matriz fila** ($1\\times n$) y **columna** ($m\\times 1$).\r
- **Matriz nula** $O$: todas sus entradas son $0$ (neutro aditivo).\r
- **Cuadrada**: $m=n$; su **diagonal principal** son las entradas $a_{ii}$.\r
- **Identidad** $I_n$: $1$ en la diagonal y $0$ fuera; $AI_n=I_mA=A$ si $A$ es $m\\times n$.\r
- **Diagonal**: cuadrada con $a_{ij}=0$ para $i\\ne j$; si todas las entradas diagonales son $c$, es **escalar** $cI_n$.\r
- **Triangular superior** (inferior): $a_{ij}=0$ si $i>j$ (si $i<j$).\r
- **Simétrica**: $A^T=A$; **antisimétrica**: $A^T=-A$ (diagonal nula sobre $\\mathbb{R}$ o $\\mathbb{C}$).\r
\r
## 2. Operaciones y propiedades\r
\r
### 2.1. Suma y multiplicación por escalar\r
\r
La suma $A+B$ requiere igual orden y es entrada a entrada: $(A+B)_{ij}=a_{ij}+b_{ij}$. El producto por escalar $cA$ multiplica cada entrada por $c$. La suma es conmutativa, asociativa, con neutro $O$ y opuesto $-A$; el producto por escalar cumple $c(A+B)=cA+cB$, $(c+d)A=cA+dA$, $c(dA)=(cd)A$ y $1A=A$.\r
\r
### 2.2. Producto de matrices: condición de dimensiones\r
\r
El producto $AB$ está definido **si y solo si** el número de columnas de $A$ coincide con el número de filas de $B$. Si $A$ es $m\\times p$ y $B$ es $p\\times n$, entonces $AB$ es $m\\times n$ y\r
\r
$$\r
(AB)_{ij}=\\sum_{k=1}^{p} a_{ik}b_{kj}, \\qquad 1\\le i\\le m,\\quad 1\\le j\\le n.\r
$$\r
\r
La entrada $(i,j)$ se obtiene multiplicando la fila $i$ de $A$ por la columna $j$ de $B$. Si las dimensiones no encajan, el producto no existe; además, $AB$ y $BA$ pueden tener distinto orden y, cuando ambos existen, normalmente difieren.\r
\r
**Ejemplo (dimensiones y cálculo).** Sean\r
\r
$$\r
A=\\begin{pmatrix}1&2&0\\\\-1&3&1\\end{pmatrix}\\quad(2\\times 3),\r
\\qquad\r
B=\\begin{pmatrix}2&1\\\\1&0\\\\-1&2\\end{pmatrix}\\quad(3\\times 2).\r
$$\r
\r
Como $3=3$, existe $AB$ y es $2\\times 2$:\r
\r
$$\r
AB=\r
\\begin{pmatrix}\r
1(2)+2(1)+0(-1) & 1(1)+2(0)+0(2)\\\\\r
(-1)(2)+3(1)+1(-1) & (-1)(1)+3(0)+1(2)\r
\\end{pmatrix}\r
=\r
\\begin{pmatrix}4&1\\\\0&1\\end{pmatrix}.\r
$$\r
\r
El producto $BA$ también existe, pero es $3\\times 3$; por tener distinto orden no puede ser igual a $AB$.\r
\r
### 2.3. El producto no es conmutativo\r
\r
Para matrices cuadradas del mismo orden pueden existir $AB$ y $BA$ y aun así ser diferentes. Con\r
\r
$$\r
A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix},\r
\\qquad\r
B=\\begin{pmatrix}1&0\\\\3&1\\end{pmatrix},\r
$$\r
\r
se obtiene\r
\r
$$\r
AB=\\begin{pmatrix}7&2\\\\3&1\\end{pmatrix},\r
\\qquad\r
BA=\\begin{pmatrix}1&2\\\\3&7\\end{pmatrix},\r
$$\r
\r
de modo que $AB\\ne BA$. Al componer transformaciones, el orden de los factores cambia el resultado, y no se puede "cancelar" una matriz sin justificar que es invertible. También hay divisores de cero: si\r
\r
$$\r
N_1=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix},\r
\\qquad\r
N_2=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix},\r
$$\r
\r
entonces $N_1N_2=O$ aunque $N_1\\ne O$ y $N_2\\ne O$. Por eso $AB=O$ no implica $A=O$ ni $B=O$, y $AB=AC$ no implica $B=C$.\r
\r
**Propiedades del producto** (cuando las dimensiones permiten efectuarlo):\r
\r
- Asociatividad: $(AB)C=A(BC)$.\r
- Distributividad: $A(B+C)=AB+AC$ y $(A+B)C=AC+BC$.\r
- Identidad: $I_m A=A$ y $A I_n=A$ si $A$ es $m\\times n$.\r
- Potencias: para $A$ cuadrada, $A^0=I$ y $A^{k+1}=A^kA$; con $k,\\ell\\ge 0$, $A^kA^\\ell=A^{k+\\ell}$ y $(A^k)^\\ell=A^{k\\ell}$. En general $(AB)^k\\ne A^kB^k$ si $A$ y $B$ no conmutan.\r
\r
### 2.4. Trasposición\r
\r
La **traspuesta** $A^T$ de una matriz $m\\times n$ es la matriz $n\\times m$ definida por $(A^T)_{ij}=a_{ji}$: se intercambian filas y columnas. Sus propiedades son\r
\r
$$\r
(A^T)^T=A,\\qquad (A+B)^T=A^T+B^T,\\qquad (cA)^T=cA^T,\\qquad (AB)^T=B^TA^T.\r
$$\r
\r
El último orden es importante: al trasponer un producto se invierte el orden de los factores. Una matriz cuadrada es simétrica si $A^T=A$ y antisimétrica si $A^T=-A$.\r
\r
## 3. Operaciones elementales por filas, forma escalonada y rango\r
\r
Las **operaciones elementales por filas** sobre una matriz son:\r
\r
1. Intercambiar dos filas: $F_i\\leftrightarrow F_j$.\r
2. Multiplicar una fila por un escalar no nulo: $F_i\\leftarrow cF_i$, con $c\\ne 0$.\r
3. Sumar a una fila un múltiplo de otra: $F_i\\leftarrow F_i+kF_j$, con $i\\ne j$.\r
\r
Dos matrices son **equivalentes por filas** si una se obtiene de la otra mediante una sucesión finita de estas operaciones. La equivalencia por filas conserva las soluciones de los sistemas asociados; en matrices cuadradas conserva la invertibilidad, aunque no necesariamente el determinante (sección 4.3).\r
\r
Análogamente se definen las **operaciones elementales por columnas** (intercambiar columnas, multiplicar una columna por un escalar no nulo y sumar a una columna un múltiplo de otra). Conservan el rango y el espacio de columnas, pero en general alteran el espacio de filas y el conjunto solución de $Ax=b$; por eso la reducción para resolver sistemas se realiza por filas. Su efecto sobre el determinante es el mismo que el de las operaciones por filas (sección 4.3).\r
\r
Una matriz está en **forma escalonada** si: (a) las filas nulas están al final; (b) el primer elemento no nulo de cada fila no nula —el **pivote**— está en una columna situada a la derecha del pivote de la fila anterior; (c) todos los elementos debajo de cada pivote son cero. Está en **forma escalonada reducida** (FER) si además cada pivote es $1$ y es el único elemento no nulo de su columna. La forma escalonada no es única, pero la forma escalonada reducida sí lo es.\r
\r
El **rango** de $A$, denotado $\\operatorname{rg}(A)$, es el número de pivotes (o de filas no nulas) de cualquier forma escalonada equivalente. Geométricamente, es la dimensión del espacio generado por las filas de $A$, que coincide con la dimensión del espacio generado por sus columnas. Se cumple $0\\le \\operatorname{rg}(A)\\le \\min(m,n)$. El rango es $0$ solo para la matriz nula, y $\\operatorname{rg}(I_n)=n$.\r
\r
**Ejemplo (reducción y rango).** Para\r
\r
$$\r
A=\\begin{pmatrix}1&2&1\\\\2&5&3\\\\1&3&2\\end{pmatrix},\r
$$\r
\r
aplicamos $F_2\\leftarrow F_2-2F_1$ y $F_3\\leftarrow F_3-F_1$:\r
\r
$$\r
\\begin{pmatrix}1&2&1\\\\0&1&1\\\\0&1&1\\end{pmatrix}\r
\\xrightarrow{\\,F_3\\leftarrow F_3-F_2\\,}\r
\\begin{pmatrix}1&2&1\\\\0&1&1\\\\0&0&0\\end{pmatrix}.\r
$$\r
\r
Luego $F_1\\leftarrow F_1-2F_2$ da la forma escalonada reducida\r
\r
$$\r
\\begin{pmatrix}1&0&-1\\\\0&1&1\\\\0&0&0\\end{pmatrix}.\r
$$\r
\r
Hay dos pivotes, por lo que $\\operatorname{rg}(A)=2$ y $\\det(A)=0$: $A$ no es invertible. Un sistema $Ax=b$ con esta matriz nunca tiene solución única: o es incompatible o, si es compatible, tiene infinitas soluciones (una variable libre), porque $\\operatorname{rg}(A)=2<3$.\r
\r
## 4. Determinantes\r
\r
El determinante es una función $\\det:M_n(K)\\to K$ que asigna a cada matriz cuadrada un escalar. Para $n=1$, $\\det(a)=a$. Para $n=2$:\r
\r
$$\r
\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc.\r
$$\r
\r
Para $n=3$, si $A=(a_{ij})$,\r
\r
$$\r
\\det(A)=a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}\r
-a_{13}a_{22}a_{31}-a_{12}a_{21}a_{33}-a_{11}a_{23}a_{32}.\r
$$\r
\r
### 4.1. Cálculo por cofactores\r
\r
Dada $A\\in M_n(K)$, sea $M_{ij}$ la submatriz $(n-1)\\times(n-1)$ que resulta al suprimir la fila $i$ y la columna $j$. El **cofactor** $(i,j)$ es\r
\r
$$\r
C_{ij}=(-1)^{i+j}\\det(M_{ij}).\r
$$\r
\r
Entonces, para cualquier fila $i$ o cualquier columna $j$,\r
\r
$$\r
\\det(A)=\\sum_{j=1}^{n}a_{ij}C_{ij}\r
\\qquad\\text{o}\\qquad\r
\\det(A)=\\sum_{i=1}^{n}a_{ij}C_{ij}.\r
$$\r
\r
Conviene desarrollar por la fila o columna con más ceros. Para $n=2$, $C_{11}=d$, $C_{12}=-c$, y se recupera $ad-bc$.\r
\r
**Ejemplo (cofactores y verificación por filas).** Sea\r
\r
$$\r
D=\\begin{pmatrix}2&0&1\\\\-1&3&2\\\\1&1&1\\end{pmatrix}.\r
$$\r
\r
Desarrollando por la primera fila:\r
\r
$$\r
\\begin{aligned}\r
\\det(D)&=2\\det\\begin{pmatrix}3&2\\\\1&1\\end{pmatrix}-0\\det\\begin{pmatrix}-1&2\\\\1&1\\end{pmatrix}+1\\det\\begin{pmatrix}-1&3\\\\1&1\\end{pmatrix}\\\\\r
&=2(3-2)+1(-1-3)=2-4=-2.\r
\\end{aligned}\r
$$\r
\r
Verificación con operaciones elementales: al intercambiar $F_1$ y $F_3$,\r
\r
$$\r
D\\sim\\begin{pmatrix}1&1&1\\\\-1&3&2\\\\2&0&1\\end{pmatrix}\r
\\xrightarrow{\\,F_2\\leftarrow F_2+F_1,\\; F_3\\leftarrow F_3-2F_1\\,}\r
\\begin{pmatrix}1&1&1\\\\0&4&3\\\\0&-2&-1\\end{pmatrix}.\r
$$\r
\r
El determinante de esta última es $1\\cdot(4(-1)-3(-2))=2$. Como hubo un intercambio de filas, $\\det(D)=-2$, lo que coincide.\r
\r
### 4.2. Propiedades fundamentales\r
\r
Para $A,B\\in M_n(K)$ y $c\\in K$:\r
\r
- $\\det(I_n)=1$; $\\det(O)=0$ para $n\\ge 1$.\r
- $\\det(A^T)=\\det(A)$.\r
- $\\det(AB)=\\det(A)\\det(B)$. En particular, las potencias cumplen $\\det(A^k)=\\det(A)^k$.\r
- Si $A$ es invertible, $\\det(A^{-1})=1/\\det(A)$.\r
- $\\det(cA)=c^n\\det(A)$ (el exponente es el orden $n$, no $1$).\r
- Si $A$ es triangular (superior o inferior) o diagonal, $\\det(A)$ es el producto de las entradas de su diagonal principal.\r
- Si $A$ tiene una fila o columna nula, o dos filas (columnas) iguales o proporcionales, entonces $\\det(A)=0$.\r
- $\\det(A)=0$ si y solo si las filas (y las columnas) de $A$ son linealmente dependientes; equivalentemente, si y solo si $A$ no es invertible.\r
\r
### 4.3. Efecto de las operaciones elementales sobre el determinante\r
\r
Si $A\\in M_n(K)$ y $c\\ne 0$:\r
\r
- $F_i\\leftrightarrow F_j$: el determinante cambia de signo, $\\det\\mapsto-\\det(A)$.\r
- $F_i\\leftarrow cF_i$: el determinante se multiplica por $c$, $\\det\\mapsto c\\det(A)$.\r
- $F_i\\leftarrow F_i+kF_j$ con $i\\ne j$: el determinante **no cambia**.\r
\r
Las operaciones por columnas tienen el mismo efecto. Esto justifica calcular determinantes reduciendo a forma triangular y multiplicando los pivotes, llevando la cuenta de los intercambios y de los factores usados. También implica que una matriz es invertible si y solo si su forma escalonada reducida es $I_n$.\r
\r
## 5. Matriz inversa\r
\r
Sea $A\\in M_n(K)$. Se dice que $A$ es **invertible** (o no singular) si existe $B\\in M_n(K)$ tal que\r
\r
$$\r
AB=BA=I_n.\r
$$\r
\r
Si tal $B$ existe, es única y se denota $A^{-1}$; si no existe, $A$ es **singular**. Para matrices cuadradas basta verificar un lado: $AB=I_n$ ya implica $BA=I_n$. Propiedades: $(A^{-1})^{-1}=A$, $(AB)^{-1}=B^{-1}A^{-1}$, $(A^T)^{-1}=(A^{-1})^T$, $(cA)^{-1}=c^{-1}A^{-1}$ ($c\\ne 0$) y $\\det(A^{-1})=1/\\det(A)$; en general $(A+B)^{-1}\\ne A^{-1}+B^{-1}$.\r
\r
### 5.1. Fórmula para matrices $2\\times 2$\r
\r
Si $A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$ y $\\det(A)=ad-bc\\ne 0$, entonces\r
\r
$$\r
A^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}.\r
$$\r
\r
Se intercambian $a$ y $d$, se cambian los signos de $b$ y $c$ y se divide todo entre el determinante. Si $ad-bc=0$, $A$ no es invertible.\r
\r
**Ejemplo.** Para $A=\\begin{pmatrix}2&1\\\\5&3\\end{pmatrix}$, se tiene $\\det(A)=6-5=1$, luego\r
\r
$$\r
A^{-1}=\\begin{pmatrix}3&-1\\\\-5&2\\end{pmatrix},\r
\\qquad\r
AA^{-1}=\\begin{pmatrix}6-5&-2+2\\\\15-15&-5+6\\end{pmatrix}=I_2.\r
$$\r
\r
### 5.2. Método de Gauss–Jordan\r
\r
Para invertir $A\\in M_n(K)$, se forma la matriz ampliada $(A\\mid I_n)$ y se aplican operaciones elementales por filas hasta llevar la parte izquierda a la forma escalonada reducida. Si $A$ es invertible, la parte izquierda se convierte en $I_n$ y la parte derecha es $A^{-1}$:\r
\r
$$\r
(A\\mid I_n)\\ \\sim\\ (I_n\\mid A^{-1}).\r
$$\r
\r
Si la reducción produce una fila nula en la parte izquierda, entonces $A$ no es invertible. Conviene elegir pivotes sencillos y no multiplicar filas por escalares innecesariamente para reducir errores.\r
\r
**Ejemplo (Gauss–Jordan $3\\times 3$).** Sea\r
\r
$$\r
A=\\begin{pmatrix}1&2&3\\\\0&1&4\\\\5&6&0\\end{pmatrix}.\r
$$\r
\r
Partimos de $(A\\mid I_3)$ y aplicamos $F_3\\leftarrow F_3-5F_1$:\r
\r
$$\r
\\left(\\begin{array}{ccc|ccc}\r
1&2&3&1&0&0\\\\\r
0&1&4&0&1&0\\\\\r
5&6&0&0&0&1\r
\\end{array}\\right)\r
\\sim\r
\\left(\\begin{array}{ccc|ccc}\r
1&2&3&1&0&0\\\\\r
0&1&4&0&1&0\\\\\r
0&-4&-15&-5&0&1\r
\\end{array}\\right).\r
$$\r
\r
Ahora $F_3\\leftarrow F_3+4F_2$:\r
\r
$$\r
\\sim\r
\\left(\\begin{array}{ccc|ccc}\r
1&2&3&1&0&0\\\\\r
0&1&4&0&1&0\\\\\r
0&0&1&-5&4&1\r
\\end{array}\\right).\r
$$\r
\r
Eliminamos hacia arriba: $F_2\\leftarrow F_2-4F_3$ y $F_1\\leftarrow F_1-3F_3$:\r
\r
$$\r
\\sim\r
\\left(\\begin{array}{ccc|ccc}\r
1&2&0&16&-12&-3\\\\\r
0&1&0&20&-15&-4\\\\\r
0&0&1&-5&4&1\r
\\end{array}\\right).\r
$$\r
\r
Finalmente $F_1\\leftarrow F_1-2F_2$:\r
\r
$$\r
\\sim\r
\\left(\\begin{array}{ccc|ccc}\r
1&0&0&-24&18&5\\\\\r
0&1&0&20&-15&-4\\\\\r
0&0&1&-5&4&1\r
\\end{array}\\right).\r
$$\r
\r
Por tanto\r
\r
$$\r
A^{-1}=\\begin{pmatrix}-24&18&5\\\\20&-15&-4\\\\-5&4&1\\end{pmatrix}.\r
$$\r
\r
Se comprueba que la primera fila de $A$ por las dos primeras columnas de $A^{-1}$ da $1(-24)+2(20)+3(-5)=1$ y $1(18)+2(-15)+3(4)=0$. Como no hubo intercambios ni escalamientos, $\\det(A)=\\det(I_3)=1$. Para $n\\ge 3$ existe también $A^{-1}=\\frac{1}{\\det(A)}\\operatorname{adj}(A)$, con $\\operatorname{adj}(A)$ la traspuesta de la matriz de cofactores, pero Gauss–Jordan es preferible en la práctica.\r
\r
## 6. Equivalencias fundamentales de la invertibilidad\r
\r
Para una matriz cuadrada $A\\in M_n(K)$, las siguientes afirmaciones son equivalentes:\r
\r
1. $A$ es invertible.\r
2. $\\det(A)\\ne 0$.\r
3. $\\operatorname{rg}(A)=n$ (rango completo o máximo).\r
4. La forma escalonada reducida de $A$ es $I_n$.\r
5. Las $n$ columnas de $A$ son linealmente independientes; lo mismo vale para las filas.\r
6. El sistema homogéneo $Ax=0$ tiene únicamente la solución trivial $x=0$.\r
7. Para todo $b\\in K^n$, el sistema $Ax=b$ tiene solución única.\r
8. Para $A$ cuadrada y un $b\\in K^n$ fijo, el sistema $Ax=b$ es compatible determinado (tiene exactamente una solución).\r
\r
La cadena se apoya en el rango y el teorema de la dimensión (guía de transformaciones lineales): $\\operatorname{rg}(A)=n$ equivale a que no haya variables libres; si $\\operatorname{rg}(A)<n$, hay soluciones no nulas de $Ax=0$ y todo sistema compatible tiene infinitas soluciones. Son equivalencias para matrices **cuadradas**: una rectangular puede tener rango completo $\\min(m,n)$ sin ser invertible.\r
\r
## 7. Usos de las matrices en Ingeniería Informática\r
\r
Las matrices son la forma estándar de representar y operar datos estructurados en computación.\r
\r
### 7.1. Resolución de sistemas lineales\r
\r
Muchos problemas se modelan como $Ax=b$: circuitos eléctricos, equilibrio de estructuras, flujos en redes, interpolación, ajuste de curvas y optimización. Si $A$ es invertible, la solución teórica es $x=A^{-1}b$; si el sistema es compatible indeterminado, se parametriza con variables libres; si es incompatible y sobredeterminado, se busca una solución de mínimos cuadrados mediante $A^TAx=A^Tb$. En la práctica **no** se calcula la inversa para sistemas grandes: se usa eliminación gaussiana con pivoteo, factorización LU o métodos iterativos, más económicos y estables.\r
\r
### 7.2. Transformaciones lineales y gráficos por computadora\r
\r
Una transformación lineal de $\\mathbb{R}^2$ o $\\mathbb{R}^3$ se representa por una matriz: rotaciones, escalamientos, reflexiones y proyecciones. Para incluir traslaciones se usan **coordenadas homogéneas**: un punto $(x,y)$ se escribe como $(x,y,1)^T$, con matrices $3\\times 3$ en el plano y $4\\times 4$ en 3D. La composición corresponde al producto de matrices y, como este no es conmutativo, **el orden importa**: rotar y luego trasladar no es lo mismo que trasladar y luego rotar. Los motores gráficos multiplican estas matrices en la GPU para vértices, cámara, proyección e iluminación. El determinante mide el factor de escala de áreas y volúmenes, y las matrices invertibles permiten deshacer una transformación.\r
\r
### 7.3. Representación de datos y redes\r
\r
Una imagen en escala de grises es una matriz de intensidades; una imagen RGB, tres matrices. Los filtros de convolución (desenfoque, bordes) se aplican con pequeños núcleos. Una tabla de $m$ observaciones y $n$ variables es una matriz $m\\times n$; el análisis de componentes principales (PCA) usa los vectores y valores propios de la matriz de covarianza para hallar direcciones de mayor variación.\r
\r
En un grafo, la **matriz de adyacencia** $A$ tiene $a_{ij}=1$ si hay arista entre $i$ y $j$. En grafos no dirigidos sin pesos, $(A^k)_{ij}$ cuenta los caminos de longitud $k$ (con repeticiones) de $i$ a $j$. La matriz laplaciana $L=D-A$, con $D$ la matriz diagonal de grados, codifica la conectividad: sus autovalores nulos corresponden a las componentes conexas y sus vectores propios se usan en agrupamiento espectral. En grafos grandes estas matrices son dispersas y se almacenan sin guardar los ceros.\r
\r
### 7.4. Transiciones y estados\r
\r
En una **cadena de Markov** de $n$ estados, la matriz de transición $P$ contiene las probabilidades de un paso. Con la convención de filas, $p_{ij}$ es la probabilidad de ir de $i$ a $j$, cada fila suma $1$ y la distribución fila evoluciona como $\\pi_{k+1}=\\pi_kP$. La entrada $(P^k)_{ij}$ da la probabilidad de pasar de $i$ a $j$ en $k$ pasos. Una distribución estacionaria cumple $\\pi P=\\pi$; bajo conectividad y aperiodicidad, las potencias de $P$ convergen a ella. El algoritmo PageRank se basa en este principio sobre la matriz de enlaces web, con un término de reinicio. También se usa en recomendación y simulación de procesos.\r
\r
### 7.5. Buena práctica numérica\r
\r
Los ejemplos de esta guía usan aritmética exacta, pero en una computadora se trabaja en punto flotante. Los errores de redondeo se amplifican si la matriz está mal condicionada; para medirlo se usa el número de condición. En eliminación gaussiana conviene aplicar pivoteo parcial y evitar comparaciones exactas con cero. El rango numérico se estima con la descomposición en valores singulares (SVD), no contando ceros en una matriz reducida con errores de redondeo.\r
\r
## 8. Errores comunes\r
\r
- Multiplicar matrices sin comprobar que el número de columnas de la primera coincide con el número de filas de la segunda.\r
- Suponer que $AB=BA$, que $(AB)^T=A^TB^T$ o que $(AB)^{-1}=A^{-1}B^{-1}$; olvidar que $AB=O$ no implica $A=O$ ni $B=O$.\r
- Aplicar operaciones elementales solo a la matriz de coeficientes y olvidarlas en el vector $b$.\r
- Confundir forma escalonada con forma escalonada reducida (solo la segunda es única) o leer el rango contando columnas en lugar de pivotes.\r
- Calcular $\\det(cA)=c\\det(A)$ en lugar de $c^n\\det(A)$, olvidar el signo de un intercambio de filas o equivocar un signo en la inversa $2\\times 2$.\r
- Intentar invertir una matriz con determinante nulo o dividir entre un pivote cero sin intercambiar filas.\r
\r
## 9. Mini checklist de dominio\r
\r
- [ ] Identifico el orden de una matriz y compruebo si una suma o un producto están definidos.\r
- [ ] Multiplico matrices $2\\times 3$ por $3\\times 2$ y doy un contraejemplo de $AB\\ne BA$.\r
- [ ] Traspongo una matriz y aplico $(AB)^T=B^TA^T$.\r
- [ ] Reduzco una matriz a forma escalonada y a FER, e identifico pivotes y rango.\r
- [ ] Calculo determinantes $2\\times 2$ y $3\\times 3$ por cofactores y sé cómo cambia el determinante con cada operación elemental.\r
- [ ] Decido si una matriz es invertible por determinante o rango, y la invierto por fórmula $2\\times 2$ o Gauss–Jordan.\r
- [ ] Explico las equivalencias entre invertibilidad, determinante no nulo, rango completo y sistema compatible determinado.\r
- [ ] Describo cuatro usos de las matrices en Ingeniería Informática y una precaución numérica.\r
`;export{e as default};