var e=`# Sistemas de ecuaciones lineales\r
\r
> Guía de estudio elaborada a partir del temario del cuaderno (periodo 202415, 2024). No sustituye los apuntes de clase ni las correcciones del docente.\r
\r
## 1. Representación matricial\r
\r
Un **sistema de ecuaciones lineales** con $m$ ecuaciones y $n$ incógnitas sobre $K=\\mathbb{R}$ o $K=\\mathbb{C}$ tiene la forma\r
\r
$$\r
\\begin{aligned}\r
a_{11}x_1+a_{12}x_2+\\cdots+a_{1n}x_n&=b_1,\\\\\r
a_{21}x_1+a_{22}x_2+\\cdots+a_{2n}x_n&=b_2,\\\\\r
&\\ \\vdots\\\\\r
a_{m1}x_1+a_{m2}x_2+\\cdots+a_{mn}x_n&=b_m.\r
\\end{aligned}\r
$$\r
\r
Matricialmente se escribe $Ax=b$, donde $A=(a_{ij})\\in M_{m\\times n}(K)$ es la **matriz de coeficientes**, $x=(x_1,\\dots,x_n)^T$ es el vector de incógnitas y $b=(b_1,\\dots,b_m)^T$ es el vector de términos independientes. La **matriz ampliada** es $(A\\mid b)\\in M_{m\\times(n+1)}(K)$, que reúne $A$ y $b$ en una sola matriz separando la última columna con una barra.\r
\r
El sistema es **homogéneo** si $b=0$, y **no homogéneo** en caso contrario. Un sistema es **compatible** si tiene al menos una solución e **incompatible** si no tiene ninguna. Si es compatible, es **determinado** cuando tiene una única solución e **indeterminado** cuando tiene infinitas.\r
\r
Aplicar operaciones elementales por filas a $(A\\mid b)$ no cambia el conjunto de soluciones: intercambiar ecuaciones, multiplicar una ecuación por un escalar no nulo o sumar a una ecuación un múltiplo de otra son transformaciones reversibles. Por eso se reduce $(A\\mid b)$ a forma escalonada o escalonada reducida y se lee la solución en la matriz resultante.\r
\r
## 2. Teorema de Rouché–Frobenius (Rouché–Capelli)\r
\r
Sea $r=\\operatorname{rg}(A)$ y $r'=\\operatorname{rg}(A\\mid b)$. El criterio de compatibilidad es:\r
\r
$$\r
\\text{El sistema }Ax=b\\text{ es compatible}\\iff \\operatorname{rg}(A)=\\operatorname{rg}(A\\mid b).\r
$$\r
\r
En el cuaderno, el nombre del teorema aparece cortado como «Rouché-»; en algunos textos se le llama **Rouché–Capelli** y en otros **Rouché–Frobenius**. El enunciado y el criterio son los mismos.\r
\r
Si el sistema es compatible y $r=r'$:\r
\r
- Si $r=n$, la solución es **única** (sistema compatible determinado).\r
- Si $r<n$, hay **infinitas soluciones** y el conjunto solución tiene $n-r$ parámetros libres (sistema compatible indeterminado).\r
\r
En términos de la forma escalonada reducida de $(A\\mid b)$: el sistema es incompatible exactamente cuando aparece un pivote en la última columna, es decir, una fila de la forma $(0\\ \\cdots\\ 0\\mid c)$ con $c\\ne 0$. Si no aparece, las columnas con pivote en $A$ corresponden a las **variables básicas** y las demás a las **variables libres**; el número de variables libres es $n-\\operatorname{rg}(A)$. El sistema homogéneo $Ax=0$ siempre es compatible (tiene la solución trivial $x=0$); tiene soluciones no triviales si y solo si $\\operatorname{rg}(A)<n$.\r
\r
## 3. Procedimiento de resolución\r
\r
1. Escribir el sistema en forma matricial y formar la matriz ampliada $(A\\mid b)$.\r
2. Aplicar operaciones elementales por filas hasta obtener la forma escalonada reducida. Si algún pivote queda en la última columna, declarar el sistema incompatible.\r
3. Determinar $\\operatorname{rg}(A)$ y $\\operatorname{rg}(A\\mid b)$ (o contar directamente los pivotes y las variables libres).\r
4. Si es compatible, expresar las variables básicas en función de las variables libres; si no hay variables libres, la solución es única.\r
5. Verificar sustituyendo la solución en al menos una ecuación original. En sistemas con parámetros, comprobar que las variables libres puedan tomar cualquier valor en $K$.\r
\r
## 4. Ejemplos resueltos\r
\r
### 4.1. Sistema compatible determinado\r
\r
Resolvemos\r
\r
$$\r
\\begin{aligned}\r
x+y+z&=6,\\\\\r
2x-y+z&=3,\\\\\r
x+2y-z&=2.\r
\\end{aligned}\r
$$\r
\r
La matriz ampliada es\r
\r
$$\r
\\left(\\begin{array}{ccc|c}\r
1&1&1&6\\\\\r
2&-1&1&3\\\\\r
1&2&-1&2\r
\\end{array}\\right).\r
$$\r
\r
Aplicamos $F_2\\leftarrow F_2-2F_1$ y $F_3\\leftarrow F_3-F_1$:\r
\r
$$\r
\\sim\\left(\\begin{array}{ccc|c}\r
1&1&1&6\\\\\r
0&-3&-1&-9\\\\\r
0&1&-2&-4\r
\\end{array}\\right).\r
$$\r
\r
Intercambiamos $F_2$ y $F_3$, hacemos $F_3\\leftarrow F_3+3F_2$ y dividimos $F_3$ entre $-7$:\r
\r
$$\r
\\sim\\left(\\begin{array}{ccc|c}\r
1&1&1&6\\\\\r
0&1&-2&-4\\\\\r
0&0&-7&-21\r
\\end{array}\\right)\r
\\sim\\left(\\begin{array}{ccc|c}\r
1&1&1&6\\\\\r
0&1&-2&-4\\\\\r
0&0&1&3\r
\\end{array}\\right).\r
$$\r
\r
Terminamos la reducción: $F_2\\leftarrow F_2+2F_3$, $F_1\\leftarrow F_1-F_3$ y $F_1\\leftarrow F_1-F_2$:\r
\r
$$\r
\\sim\\left(\\begin{array}{ccc|c}\r
1&0&0&1\\\\\r
0&1&0&2\\\\\r
0&0&1&3\r
\\end{array}\\right).\r
$$\r
\r
Como $\\operatorname{rg}(A)=\\operatorname{rg}(A\\mid b)=3=n$, el sistema es compatible determinado y su única solución es $(x,y,z)=(1,2,3)$. Verificación: $1+2+3=6$, $2(1)-2+3=3$ y $1+2(2)-3=2$.\r
\r
### 4.2. Sistema incompatible\r
\r
Sea\r
\r
$$\r
\\begin{aligned}\r
x+y&=2,\\\\\r
2x+2y&=5.\r
\\end{aligned}\r
$$\r
\r
Al reducir la matriz ampliada,\r
\r
$$\r
\\left(\\begin{array}{cc|c}\r
1&1&2\\\\\r
2&2&5\r
\\end{array}\\right)\r
\\xrightarrow{\\,F_2\\leftarrow F_2-2F_1\\,}\r
\\left(\\begin{array}{cc|c}\r
1&1&2\\\\\r
0&0&1\r
\\end{array}\\right).\r
$$\r
\r
Hay un pivote en la última columna: $\\operatorname{rg}(A)=1$ y $\\operatorname{rg}(A\\mid b)=2$. Por Rouché–Frobenius el sistema es incompatible; efectivamente, la segunda ecuación equivale a $2x+2y=4$, que contradice $2x+2y=5$.\r
\r
### 4.3. Sistema compatible indeterminado\r
\r
Consideramos\r
\r
$$\r
\\begin{aligned}\r
x+y+z&=1,\\\\\r
x+2y+3z&=2.\r
\\end{aligned}\r
$$\r
\r
La matriz ampliada se reduce como sigue:\r
\r
$$\r
\\left(\\begin{array}{ccc|c}\r
1&1&1&1\\\\\r
1&2&3&2\r
\\end{array}\\right)\r
\\xrightarrow{\\,F_2\\leftarrow F_2-F_1\\,}\r
\\left(\\begin{array}{ccc|c}\r
1&1&1&1\\\\\r
0&1&2&1\r
\\end{array}\\right).\r
$$\r
\r
Aquí $\\operatorname{rg}(A)=\\operatorname{rg}(A\\mid b)=2$ y $n=3$, así que hay $3-2=1$ variable libre. Tomando $z=t\\in\\mathbb{R}$, la segunda ecuación da $y=1-2t$, y la primera da $x=1-y-z=t$. Por tanto,\r
\r
$$\r
(x,y,z)=(t,\\ 1-2t,\\ t),\\qquad t\\in\\mathbb{R}.\r
$$\r
\r
El conjunto solución es una recta en $\\mathbb{R}^3$: $(0,1,0)+t(1,-2,1)$.\r
\r
## 5. Conexión con matrices y estructura de las soluciones\r
\r
Si $A$ es cuadrada de orden $n$ y $\\det(A)\\ne 0$, entonces $\\operatorname{rg}(A)=n$ y todo sistema $Ax=b$ tiene solución única $x=A^{-1}b$. Si $\\det(A)=0$, el sistema no puede ser determinado: o es incompatible o es compatible indeterminado. Para una matriz rectangular, la compatibilidad se decide comparando $\\operatorname{rg}(A)$ con $\\operatorname{rg}(A\\mid b)$, y el número de parámetros libres es $n-\\operatorname{rg}(A)$.\r
\r
Cuando $Ax=b$ es compatible y $x_p$ es una solución particular, el conjunto de soluciones es\r
\r
$$\r
\\{x\\in K^n:Ax=b\\}=x_p+\\ker(A),\\qquad \\ker(A)=\\{v\\in K^n:Av=0\\}.\r
$$\r
\r
Así, el sistema homogéneo describe las direcciones en las que se puede variar una solución sin salirse de él, y $\\dim\\ker(A)=n-\\operatorname{rg}(A)$ es el número de variables libres (teorema de la dimensión).\r
\r
## 6. Errores comunes\r
\r
- Aplicar operaciones elementales a $A$ pero no a $b$, o olvidar la columna ampliada.\r
- Afirmar que $\\operatorname{rg}(A)<n$ implica incompatibilidad: lo que implica es que, si el sistema es compatible, no puede ser determinado.\r
- Interpretar una fila de ceros $(0\\ \\cdots\\ 0\\mid 0)$ como incompatibilidad; solo una fila $(0\\ \\cdots\\ 0\\mid c)$ con $c\\ne 0$ lo es.\r
- Perder el signo o un factor al despejar; conviene sustituir la solución en las ecuaciones originales.\r
- Usar $A^{-1}$ cuando $\\det(A)=0$ o cuando $A$ no es cuadrada.\r
- Elegir mal las variables libres: deben ser las columnas sin pivote, y las básicas se expresan en función de ellas.\r
\r
## 7. Conexión con computación y checklist\r
\r
La eliminación gaussiana es la base de los solvers de álgebra lineal: para una matriz densa $n\\times n$ requiere del orden de $n^3$ operaciones. En problemas grandes y dispersos (redes, circuitos, ecuaciones diferenciales) se usan métodos iterativos y almacenamiento comprimido; en aritmética de punto flotante se aplica pivoteo para controlar errores de redondeo. Los sistemas sobredeterminados e incompatibles suelen resolverse en el sentido de mínimos cuadrados.\r
\r
- [ ] Escribo un sistema como $Ax=b$ y construyo la matriz ampliada $(A\\mid b)$.\r
- [ ] Reduzco la matriz ampliada y detecto si hay pivote en la última columna.\r
- [ ] Enuncio Rouché–Frobenius y distingo los tres casos según $\\operatorname{rg}(A)$, $\\operatorname{rg}(A\\mid b)$ y $n$.\r
- [ ] Expreso la solución general con variables libres y verifico el resultado.\r
- [ ] Relaciono el número de variables libres con $n-\\operatorname{rg}(A)$ y con $\\dim\\ker(A)$.\r
`;export{e as default};