var e=`# Sistemas de ecuaciones lineales

> Guía de estudio elaborada a partir del temario del cuaderno (periodo 202415, 2024). No sustituye los apuntes de clase ni las correcciones del docente.

## 1. Representación matricial

Un **sistema de ecuaciones lineales** con $m$ ecuaciones y $n$ incógnitas sobre $K=\\mathbb{R}$ o $K=\\mathbb{C}$ tiene la forma

$$
\\begin{aligned}
a_{11}x_1+a_{12}x_2+\\cdots+a_{1n}x_n&=b_1,\\\\
a_{21}x_1+a_{22}x_2+\\cdots+a_{2n}x_n&=b_2,\\\\
&\\ \\vdots\\\\
a_{m1}x_1+a_{m2}x_2+\\cdots+a_{mn}x_n&=b_m.
\\end{aligned}
$$

Matricialmente se escribe $Ax=b$, donde $A=(a_{ij})\\in M_{m\\times n}(K)$ es la **matriz de coeficientes**, $x=(x_1,\\dots,x_n)^T$ es el vector de incógnitas y $b=(b_1,\\dots,b_m)^T$ es el vector de términos independientes. La **matriz ampliada** es $(A\\mid b)\\in M_{m\\times(n+1)}(K)$, que reúne $A$ y $b$ en una sola matriz separando la última columna con una barra.

El sistema es **homogéneo** si $b=0$, y **no homogéneo** en caso contrario. Un sistema es **compatible** si tiene al menos una solución e **incompatible** si no tiene ninguna. Si es compatible, es **determinado** cuando tiene una única solución e **indeterminado** cuando tiene infinitas.

Aplicar operaciones elementales por filas a $(A\\mid b)$ no cambia el conjunto de soluciones: intercambiar ecuaciones, multiplicar una ecuación por un escalar no nulo o sumar a una ecuación un múltiplo de otra son transformaciones reversibles. Por eso se reduce $(A\\mid b)$ a forma escalonada o escalonada reducida y se lee la solución en la matriz resultante.

## 2. Teorema de Rouché–Frobenius (Rouché–Capelli)

Sea $r=\\operatorname{rg}(A)$ y $r'=\\operatorname{rg}(A\\mid b)$. El criterio de compatibilidad es:

$$
\\text{El sistema }Ax=b\\text{ es compatible}\\iff \\operatorname{rg}(A)=\\operatorname{rg}(A\\mid b).
$$

En el cuaderno, el nombre del teorema aparece cortado como «Rouché-»; en algunos textos se le llama **Rouché–Capelli** y en otros **Rouché–Frobenius**. El enunciado y el criterio son los mismos.

Si el sistema es compatible y $r=r'$:

- Si $r=n$, la solución es **única** (sistema compatible determinado).
- Si $r<n$, hay **infinitas soluciones** y el conjunto solución tiene $n-r$ parámetros libres (sistema compatible indeterminado).

En términos de la forma escalonada reducida de $(A\\mid b)$: el sistema es incompatible exactamente cuando aparece un pivote en la última columna, es decir, una fila de la forma $(0\\ \\cdots\\ 0\\mid c)$ con $c\\ne 0$. Si no aparece, las columnas con pivote en $A$ corresponden a las **variables básicas** y las demás a las **variables libres**; el número de variables libres es $n-\\operatorname{rg}(A)$. El sistema homogéneo $Ax=0$ siempre es compatible (tiene la solución trivial $x=0$); tiene soluciones no triviales si y solo si $\\operatorname{rg}(A)<n$.

## 3. Procedimiento de resolución

1. Escribir el sistema en forma matricial y formar la matriz ampliada $(A\\mid b)$.
2. Aplicar operaciones elementales por filas hasta obtener la forma escalonada reducida. Si algún pivote queda en la última columna, declarar el sistema incompatible.
3. Determinar $\\operatorname{rg}(A)$ y $\\operatorname{rg}(A\\mid b)$ (o contar directamente los pivotes y las variables libres).
4. Si es compatible, expresar las variables básicas en función de las variables libres; si no hay variables libres, la solución es única.
5. Verificar sustituyendo la solución en al menos una ecuación original. En sistemas con parámetros, comprobar que las variables libres puedan tomar cualquier valor en $K$.

## 4. Ejemplos resueltos

### 4.1. Sistema compatible determinado

Resolvemos

$$
\\begin{aligned}
x+y+z&=6,\\\\
2x-y+z&=3,\\\\
x+2y-z&=2.
\\end{aligned}
$$

La matriz ampliada es

$$
\\left(\\begin{array}{ccc|c}
1&1&1&6\\\\
2&-1&1&3\\\\
1&2&-1&2
\\end{array}\\right).
$$

Aplicamos $F_2\\leftarrow F_2-2F_1$ y $F_3\\leftarrow F_3-F_1$:

$$
\\sim\\left(\\begin{array}{ccc|c}
1&1&1&6\\\\
0&-3&-1&-9\\\\
0&1&-2&-4
\\end{array}\\right).
$$

Intercambiamos $F_2$ y $F_3$, hacemos $F_3\\leftarrow F_3+3F_2$ y dividimos $F_3$ entre $-7$:

$$
\\sim\\left(\\begin{array}{ccc|c}
1&1&1&6\\\\
0&1&-2&-4\\\\
0&0&-7&-21
\\end{array}\\right)
\\sim\\left(\\begin{array}{ccc|c}
1&1&1&6\\\\
0&1&-2&-4\\\\
0&0&1&3
\\end{array}\\right).
$$

Terminamos la reducción: $F_2\\leftarrow F_2+2F_3$, $F_1\\leftarrow F_1-F_3$ y $F_1\\leftarrow F_1-F_2$:

$$
\\sim\\left(\\begin{array}{ccc|c}
1&0&0&1\\\\
0&1&0&2\\\\
0&0&1&3
\\end{array}\\right).
$$

Como $\\operatorname{rg}(A)=\\operatorname{rg}(A\\mid b)=3=n$, el sistema es compatible determinado y su única solución es $(x,y,z)=(1,2,3)$. Verificación: $1+2+3=6$, $2(1)-2+3=3$ y $1+2(2)-3=2$.

### 4.2. Sistema incompatible

Sea

$$
\\begin{aligned}
x+y&=2,\\\\
2x+2y&=5.
\\end{aligned}
$$

Al reducir la matriz ampliada,

$$
\\left(\\begin{array}{cc|c}
1&1&2\\\\
2&2&5
\\end{array}\\right)
\\xrightarrow{\\,F_2\\leftarrow F_2-2F_1\\,}
\\left(\\begin{array}{cc|c}
1&1&2\\\\
0&0&1
\\end{array}\\right).
$$

Hay un pivote en la última columna: $\\operatorname{rg}(A)=1$ y $\\operatorname{rg}(A\\mid b)=2$. Por Rouché–Frobenius el sistema es incompatible; efectivamente, la segunda ecuación equivale a $2x+2y=4$, que contradice $2x+2y=5$.

### 4.3. Sistema compatible indeterminado

Consideramos

$$
\\begin{aligned}
x+y+z&=1,\\\\
x+2y+3z&=2.
\\end{aligned}
$$

La matriz ampliada se reduce como sigue:

$$
\\left(\\begin{array}{ccc|c}
1&1&1&1\\\\
1&2&3&2
\\end{array}\\right)
\\xrightarrow{\\,F_2\\leftarrow F_2-F_1\\,}
\\left(\\begin{array}{ccc|c}
1&1&1&1\\\\
0&1&2&1
\\end{array}\\right).
$$

Aquí $\\operatorname{rg}(A)=\\operatorname{rg}(A\\mid b)=2$ y $n=3$, así que hay $3-2=1$ variable libre. Tomando $z=t\\in\\mathbb{R}$, la segunda ecuación da $y=1-2t$, y la primera da $x=1-y-z=t$. Por tanto,

$$
(x,y,z)=(t,\\ 1-2t,\\ t),\\qquad t\\in\\mathbb{R}.
$$

El conjunto solución es una recta en $\\mathbb{R}^3$: $(0,1,0)+t(1,-2,1)$.

## 5. Conexión con matrices y estructura de las soluciones

Si $A$ es cuadrada de orden $n$ y $\\det(A)\\ne 0$, entonces $\\operatorname{rg}(A)=n$ y todo sistema $Ax=b$ tiene solución única $x=A^{-1}b$. Si $\\det(A)=0$, el sistema no puede ser determinado: o es incompatible o es compatible indeterminado. Para una matriz rectangular, la compatibilidad se decide comparando $\\operatorname{rg}(A)$ con $\\operatorname{rg}(A\\mid b)$, y el número de parámetros libres es $n-\\operatorname{rg}(A)$.

Cuando $Ax=b$ es compatible y $x_p$ es una solución particular, el conjunto de soluciones es

$$
\\{x\\in K^n:Ax=b\\}=x_p+\\ker(A),\\qquad \\ker(A)=\\{v\\in K^n:Av=0\\}.
$$

Así, el sistema homogéneo describe las direcciones en las que se puede variar una solución sin salirse de él, y $\\dim\\ker(A)=n-\\operatorname{rg}(A)$ es el número de variables libres (teorema de la dimensión).

## 6. Errores comunes

- Aplicar operaciones elementales a $A$ pero no a $b$, o olvidar la columna ampliada.
- Afirmar que $\\operatorname{rg}(A)<n$ implica incompatibilidad: lo que implica es que, si el sistema es compatible, no puede ser determinado.
- Interpretar una fila de ceros $(0\\ \\cdots\\ 0\\mid 0)$ como incompatibilidad; solo una fila $(0\\ \\cdots\\ 0\\mid c)$ con $c\\ne 0$ lo es.
- Perder el signo o un factor al despejar; conviene sustituir la solución en las ecuaciones originales.
- Usar $A^{-1}$ cuando $\\det(A)=0$ o cuando $A$ no es cuadrada.
- Elegir mal las variables libres: deben ser las columnas sin pivote, y las básicas se expresan en función de ellas.

## 7. Conexión con computación y checklist

La eliminación gaussiana es la base de los solvers de álgebra lineal: para una matriz densa $n\\times n$ requiere del orden de $n^3$ operaciones. En problemas grandes y dispersos (redes, circuitos, ecuaciones diferenciales) se usan métodos iterativos y almacenamiento comprimido; en aritmética de punto flotante se aplica pivoteo para controlar errores de redondeo. Los sistemas sobredeterminados e incompatibles suelen resolverse en el sentido de mínimos cuadrados.

- [ ] Escribo un sistema como $Ax=b$ y construyo la matriz ampliada $(A\\mid b)$.
- [ ] Reduzco la matriz ampliada y detecto si hay pivote en la última columna.
- [ ] Enuncio Rouché–Frobenius y distingo los tres casos según $\\operatorname{rg}(A)$, $\\operatorname{rg}(A\\mid b)$ y $n$.
- [ ] Expreso la solución general con variables libres y verifico el resultado.
- [ ] Relaciono el número de variables libres con $n-\\operatorname{rg}(A)$ y con $\\dim\\ker(A)$.
`;export{e as default};