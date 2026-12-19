var e=`# Valores y vectores propios

> Guía de estudio elaborada a partir del temario del cuaderno (periodo 202415, 2024). No sustituye los apuntes de clase ni las correcciones del docente.

## 1. Definición

Sea $A\\in M_n(K)$, con $K=\\mathbb{R}$ o $K=\\mathbb{C}$. Un escalar $\\lambda\\in K$ es un **valor propio** (autovalor) de $A$ si existe un vector $v\\in K^n$, $v\\ne 0$, tal que

$$
Av=\\lambda v.
$$

El vector $v$ es un **vector propio** (autovector) de $A$ asociado a $\\lambda$. El vector nulo nunca es vector propio. Para cada valor propio $\\lambda$, el **espacio propio** es

$$
E_\\lambda=\\ker(A-\\lambda I)=\\{v\\in K^n:(A-\\lambda I)v=0\\},
$$

que es un subespacio vectorial; sus vectores no nulos son exactamente los vectores propios asociados a $\\lambda$. La **multiplicidad geométrica** de $\\lambda$ es $\\dim E_\\lambda$.

Si $K=\\mathbb{R}$ y el polinomio característico tiene raíces complejas no reales, $A$ puede no tener valores propios reales; por ejemplo, la rotación de $90^\\circ$ en $\\mathbb{R}^2$, $A=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}$, tiene valores propios $\\pm i$, que no pertenecen a $\\mathbb{R}$. Sobre $\\mathbb{C}$ toda matriz cuadrada tiene $n$ valores propios contados con multiplicidad.

## 2. Polinomio característico

El **polinomio característico** de $A\\in M_n(K)$ es

$$
p_A(\\lambda)=\\det(\\lambda I-A)
$$

(o, equivalentemente en cuanto a raíces, $\\det(A-\\lambda I)$). Es un polinomio mónico de grado $n$ y sus raíces en $K$ son los valores propios de $A$. La ecuación $p_A(\\lambda)=0$ es la **ecuación característica**. Para $A\\in M_2(K)$,

$$
p_A(\\lambda)=\\lambda^2-\\operatorname{tr}(A)\\lambda+\\det(A),
$$

donde $\\operatorname{tr}(A)=a_{11}+a_{22}$ es la traza. Sobre $\\mathbb{C}$, $\\operatorname{tr}(A)$ es la suma de los valores propios y $\\det(A)$ su producto, contando multiplicidad algebraica. Además, $\\lambda$ es valor propio si y solo si $A-\\lambda I$ no es invertible, es decir, si y solo si $\\det(A-\\lambda I)=0$.

La **multiplicidad algebraica** de $\\lambda$ es su multiplicidad como raíz de $p_A$; siempre se cumple

$$
1\\le \\dim E_\\lambda\\le \\text{multiplicidad algebraica de }\\lambda.
$$

## 3. Diagonalización y potencias de matrices

Una matriz $A\\in M_n(K)$ es **diagonalizable** en $K$ si existe una matriz invertible $P\\in M_n(K)$ y una matriz diagonal $D\\in M_n(K)$ tales que

$$
A=PDP^{-1}.
$$

Esto ocurre si y solo si $A$ tiene $n$ vectores propios linealmente independientes en $K^n$. En ese caso, si $v_1,\\dots,v_n$ son vectores propios con valores propios $\\lambda_1,\\dots,\\lambda_n$ y se forman

$$
P=\\begin{pmatrix}v_1&v_2&\\cdots&v_n\\end{pmatrix},\\qquad
D=\\operatorname{diag}(\\lambda_1,\\dots,\\lambda_n),
$$

entonces $AP=PD$, y como $P$ es invertible, $A=PDP^{-1}$. Las columnas de $P$ deben colocarse en el **mismo orden** que los valores propios en $D$. Una condición suficiente (no necesaria) para ser diagonalizable es tener $n$ valores propios distintos. Un criterio general es que la suma de las multiplicidades geométricas de todos los valores propios sea $n$.

La diagonalización permite calcular potencias enteras no negativas:

$$
A^k=PD^kP^{-1}=P\\,\\operatorname{diag}(\\lambda_1^k,\\dots,\\lambda_n^k)\\,P^{-1},\\qquad k\\ge 0.
$$

**Procedimiento:** (1) calcular $p_A(\\lambda)=\\det(\\lambda I-A)$ y sus raíces; (2) para cada $\\lambda$, resolver $(A-\\lambda I)v=0$ y hallar una base de $E_\\lambda$; (3) contar la suma de las dimensiones de los espacios propios: si es $n$, $A$ es diagonalizable; (4) construir $P$ y $D$; (5) para potencias, usar $A^k=PD^kP^{-1}$, o bien comprobar $AP=PD$.

## 4. Ejemplo resuelto: diagonalización y potencia

Sea

$$
A=\\begin{pmatrix}4&1\\\\2&3\\end{pmatrix}.
$$

**Valores propios.** El polinomio característico es

$$
p_A(\\lambda)=\\det\\begin{pmatrix}\\lambda-4&-1\\\\-2&\\lambda-3\\end{pmatrix}
=(\\lambda-4)(\\lambda-3)-2=\\lambda^2-7\\lambda+10=(\\lambda-5)(\\lambda-2).
$$

Los valores propios son $\\lambda_1=5$ y $\\lambda_2=2$.

**Vectores propios.** Para $\\lambda_1=5$:

$$
A-5I=\\begin{pmatrix}-1&1\\\\2&-2\\end{pmatrix},
$$

y $-x+y=0$ da $y=x$; una base de $E_5$ es $\\{(1,1)\\}$. Para $\\lambda_2=2$:

$$
A-2I=\\begin{pmatrix}2&1\\\\2&1\\end{pmatrix},
$$

y $2x+y=0$ da $y=-2x$; una base de $E_2$ es $\\{(1,-2)\\}$.

**Diagonalización.** Con $P=\\begin{pmatrix}1&1\\\\1&-2\\end{pmatrix}$ y $D=\\begin{pmatrix}5&0\\\\0&2\\end{pmatrix}$, se comprueba

$$
AP=\\begin{pmatrix}4&1\\\\2&3\\end{pmatrix}\\begin{pmatrix}1&1\\\\1&-2\\end{pmatrix}
=\\begin{pmatrix}5&2\\\\5&-4\\end{pmatrix}=PD.
$$

Como $\\det(P)=1(-2)-1(1)=-3\\ne 0$,

$$
P^{-1}=\\frac{1}{-3}\\begin{pmatrix}-2&-1\\\\-1&1\\end{pmatrix}
=\\begin{pmatrix}2/3&1/3\\\\1/3&-1/3\\end{pmatrix},
\\qquad A=PDP^{-1}.
$$

**Potencia.** Para $k=3$,

$$
A^3=P\\begin{pmatrix}125&0\\\\0&8\\end{pmatrix}P^{-1}
=\\frac13\\begin{pmatrix}125&8\\\\125&-16\\end{pmatrix}
\\begin{pmatrix}2&1\\\\1&-1\\end{pmatrix}
=\\begin{pmatrix}86&39\\\\78&47\\end{pmatrix}.
$$

Se puede verificar multiplicando directamente $A^3=A\\cdot A^2$.

## 5. Un caso no diagonalizable

No toda matriz con valores propios en $K$ es diagonalizable. Para

$$
B=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix},
$$

se tiene $p_B(\\lambda)=(\\lambda-1)^2$: el valor propio $\\lambda=1$ tiene multiplicidad algebraica $2$. Pero

$$
B-I=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix},
$$

cuyo núcleo está generado por $(1,0)$, tiene dimensión $1$. La multiplicidad geométrica es menor que la algebraica, así que no hay dos vectores propios independientes y $B$ no es diagonalizable. Por tanto, la fórmula $B^k=PD^kP^{-1}$ no está disponible para esta matriz.

## 6. Conexión con matrices y computación

Los valores propios y vectores propios son propiedades de la matriz $A$; los espacios propios son espacios nulos de $A-\\lambda I$, y diagonalizar es un cambio de base en el que $A$ actúa como un escalamiento en cada dirección propia. En sistemas dinámicos discretos $x_{k+1}=Ax_k$, la solución es $x_k=A^kx_0$: si $A$ es diagonalizable con $|\\lambda_i|<1$ para todo $i$, entonces $A^k\\to O$; los valores propios con $|\\lambda_i|>1$ producen crecimiento en la dirección correspondiente. En estadística y aprendizaje automático, PCA diagonaliza la matriz de covarianza; en grafos, los valores propios de la matriz de adyacencia o laplaciana describen conectividad y agrupamiento; en simulación y control, los polos de un sistema son valores propios de su matriz de estado.

## 7. Errores comunes

- Aceptar $v=0$ como vector propio; la definición exige $v\\ne 0$.
- Sustituir $A-\\lambda I$ por $A-\\lambda$ o resolver $Av=0$ en lugar de $(A-\\lambda I)v=0$.
- Pensar que el polinomio característico es $\\det(A)$ o que sus raíces son las entradas de la diagonal.
- Creer que tener valores propios repetidos impide siempre diagonalizar: $I_2$ tiene $\\lambda=1$ doble y sí es diagonalizable; el criterio es contar las dimensiones de los espacios propios.
- Suponer que valores propios distintos son necesarios para diagonalizar; son suficientes, no necesarios.
- Colocar las columnas de $P$ en un orden distinto al de los valores propios de $D$, o usar un $P$ no invertible.
- Aplicar $A^k=PD^kP^{-1}$ a una matriz no diagonalizable o con $k$ negativo sin comprobar que $A$ es invertible.
- Olvidar que sobre $\\mathbb{R}$ una matriz puede no tener valores propios reales aunque sobre $\\mathbb{C}$ sí los tenga.

## 8. Mini checklist de dominio

- [ ] Defino valor propio, vector propio y espacio propio, y verifico $Av=\\lambda v$.
- [ ] Calculo el polinomio característico y sus raíces, incluyendo el caso $2\\times 2$ con traza y determinante.
- [ ] Obtengo una base de cada espacio propio resolviendo $(A-\\lambda I)v=0$.
- [ ] Decido si una matriz es diagonalizable comparando la suma de dimensiones de los espacios propios con $n$.
- [ ] Construyo $P$ y $D$ correctamente y calculo $A^k=PD^kP^{-1}$.
- [ ] Reconozco un caso no diagonalizable y explico por qué falla la fórmula de potencias.
`;export{e as default};