var e=`# Coordenadas en R³ y funciones vectoriales

> Guía de estudio elaborada a partir del temario de Cálculo Vectorial (periodo 202420, Intensivo Feb 2024). No sustituye los apuntes de clase ni las correcciones del docente.

## 1. Sistema de coordenadas rectangulares en $\\mathbb{R}^3$

Un punto del espacio se representa mediante una terna ordenada $P(x,y,z)$ respecto de tres ejes perpendiculares con origen común $O$: el eje $x$, el eje $y$ y el eje $z$. Se adopta la **orientación dextrógira** (regla de la mano derecha): si los dedos giran de $x$ hacia $y$, el pulgar apunta en el sentido positivo de $z$. Los **planos coordenados** son $xy$ ($z=0$), $xz$ ($y=0$) e $yz$ ($x=0$), y dividen el espacio en ocho octantes.

La distancia entre $P_1(x_1,y_1,z_1)$ y $P_2(x_2,y_2,z_2)$ es

$$
d(P_1,P_2)=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}.
$$

La ecuación $(x-h)^2+(y-k)^2+(z-l)^2=\\rho^2$ describe la esfera de centro $(h,k,l)$ y radio $\\rho$. Por ejemplo, entre $P(1,2,3)$ y $Q(4,0,2)$ se tiene $d(P,Q)=\\sqrt{3^2+(-2)^2+(-1)^2}=\\sqrt{14}$.

## 2. Punto frente a vector geométrico

- Un **punto** $P(x,y,z)$ indica una posición en el espacio. No tiene sentido sumar dos puntos para obtener otro punto.
- Un **vector geométrico** es un segmento orientado, caracterizado por su módulo (longitud) y su dirección y sentido. Como **vector libre**, dos segmentos con igual módulo, dirección y sentido representan el mismo vector, independientemente de su posición.
- El **vector de posición** de $P(x,y,z)$ es el vector con origen en $O$ y extremo en $P$:
$$
\\overrightarrow{OP}=\\begin{pmatrix}x\\\\y\\\\z\\end{pmatrix}=x\\mathbf{i}+y\\mathbf{j}+z\\mathbf{k}=\\langle x,y,z\\rangle .
$$
- Dados $P$ y $Q$, el vector que va de $P$ a $Q$ es $\\overrightarrow{PQ}=Q-P$; su módulo $\\lVert\\overrightarrow{PQ}\\rVert$ es la distancia entre ambos puntos. Para $P(1,2,3)$ y $Q(4,0,2)$, $\\overrightarrow{PQ}=\\langle 3,-2,-1\\rangle$.
- El **vector unitario** en la dirección de $\\mathbf{v}\\ne\\mathbf{0}$ es $\\mathbf{v}/\\lVert\\mathbf{v}\\rVert$, con $\\lVert\\mathbf{v}\\rVert=\\sqrt{v_1^2+v_2^2+v_3^2}$.

La misma terna $(x,y,z)$ puede leerse como coordenadas de un punto o como componentes de un vector: el contexto y la notación ($P(x,y,z)$ frente a $\\mathbf{v}=\\langle x,y,z\\rangle$) deben dejar clara la interpretación. Trasladar un punto cambia el punto; trasladar un vector libre no lo cambia. La ecuación vectorial de una recta, $\\mathbf{r}(t)=\\mathbf{r}_0+t\\mathbf{v}$, combina ambos conceptos: $\\mathbf{r}_0$ fija un punto de paso y $\\mathbf{v}$ da la dirección.

## 3. Funciones vectoriales de una variable

Una **función vectorial** de una variable real es una función $\\mathbf{r}:D\\subseteq\\mathbb{R}\\to\\mathbb{R}^3$,

$$
\\mathbf{r}(t)=\\langle f(t),g(t),h(t)\\rangle
=\\begin{pmatrix}f(t)\\\\g(t)\\\\h(t)\\end{pmatrix}
=f(t)\\mathbf{i}+g(t)\\mathbf{j}+h(t)\\mathbf{k},
$$

donde $f,g,h:D\\to\\mathbb{R}$ son sus funciones componentes.

- **Dominio:** $\\operatorname{Dom}\\mathbf{r}=\\operatorname{Dom}f\\cap\\operatorname{Dom}g\\cap\\operatorname{Dom}h$ (intersección, no unión). Para $\\mathbf{r}(t)=\\langle\\sqrt{4-t^2},\\ \\ln(t+1),\\ 1/(t-2)\\rangle$ se requiere $t\\in[-2,2]$, $t>-1$ y $t\\ne2$; por tanto, $\\operatorname{Dom}\\mathbf{r}=(-1,2)$.
- **Límite:** existe si y solo si existen los límites de las tres componentes, y se calcula componente a componente:
$$
\\lim_{t\\to a}\\mathbf{r}(t)=\\left\\langle\\lim_{t\\to a}f(t),\\ \\lim_{t\\to a}g(t),\\ \\lim_{t\\to a}h(t)\\right\\rangle .
$$
Así, $\\lim_{t\\to0}\\left\\langle \\frac{\\sin t}{t},\\ \\frac{t^2-1}{t-1},\\ e^{2t}\\right\\rangle=\\langle 1,1,1\\rangle$.
- **Continuidad:** $\\mathbf{r}$ es continua en $a\\in D$ si y solo si $f,g,h$ son continuas en $a$; equivalentemente, $\\lim_{t\\to a}\\mathbf{r}(t)=\\mathbf{r}(a)$.
- **Derivada:** para $t$ interior a $D$,
$$
\\mathbf{r}'(t)=\\lim_{\\Delta t\\to0}\\frac{\\mathbf{r}(t+\\Delta t)-\\mathbf{r}(t)}{\\Delta t}
=\\langle f'(t),g'(t),h'(t)\\rangle .
$$
La derivabilidad componente a componente equivale a la derivabilidad de $\\mathbf{r}$, y toda función derivable es continua. $\\mathbf{r}'(t)$ es un vector **tangente** a la trayectoria (si es no nulo), apunta en el sentido de crecimiento de $t$ y su módulo $\\lVert\\mathbf{r}'(t)\\rVert$ es la rapidez. Por ejemplo, para $\\mathbf{r}(t)=\\langle e^t,\\ t\\sin t,\\ \\ln(t^2+1)\\rangle$,
$$
\\mathbf{r}'(t)=\\left\\langle e^t,\\ \\sin t+t\\cos t,\\ \\frac{2t}{t^2+1}\\right\\rangle .
$$
Se cumplen la linealidad y las reglas del producto:
$$
(\\mathbf{u}\\cdot\\mathbf{v})'=\\mathbf{u}'\\cdot\\mathbf{v}+\\mathbf{u}\\cdot\\mathbf{v}',\\qquad
(\\mathbf{u}\\times\\mathbf{v})'=\\mathbf{u}'\\times\\mathbf{v}+\\mathbf{u}\\times\\mathbf{v}',
$$
donde en el producto cruzado el orden de los factores debe respetarse.

## 4. Noción de curva y recta tangente en $\\mathbb{R}^3$

La **imagen** o **traza** de $\\mathbf{r}$ es el conjunto $C=\\{\\mathbf{r}(t):t\\in I\\}$. Una misma curva puede admitir muchas parametrizaciones (por ejemplo, recorrerla con distinta rapidez o en sentido contrario). Se dice que la parametrización es **regular** (curva suave) si $\\mathbf{r}'(t)\\ne\\mathbf{0}$. Ejemplos: la hélice $\\mathbf{r}(t)=\\langle\\cos t,\\sin t,t\\rangle$, $t\\in\\mathbb{R}$; la cúbica alabeada $\\mathbf{r}(t)=\\langle t,t^2,t^3\\rangle$; y el segmento de $P$ a $Q$, $\\mathbf{r}(t)=(1-t)P+tQ$, $t\\in[0,1]$.

Si $\\mathbf{r}'(t_0)\\ne\\mathbf{0}$, la **recta tangente** a la curva en $P_0=\\mathbf{r}(t_0)$ tiene vector director $\\mathbf{r}'(t_0)$:

$$
\\mathbf{r}_{\\text{tan}}(s)=\\mathbf{r}(t_0)+s\\,\\mathbf{r}'(t_0),\\qquad s\\in\\mathbb{R}.
$$

Si $P_0=(x_0,y_0,z_0)$ y $\\mathbf{r}'(t_0)=\\langle a,b,c\\rangle$, sus ecuaciones paramétricas son $x=x_0+sa$, $y=y_0+sb$, $z=z_0+sc$. Cuando $a\\ne0$, $b\\ne0$ y $c\\ne0$ se obtienen las ecuaciones simétricas

$$
\\frac{x-x_0}{a}=\\frac{y-y_0}{b}=\\frac{z-z_0}{c}.
$$

Si alguna componente de $\\mathbf{r}'(t_0)$ es cero, se escribe la ecuación de esa coordenada por separado (por ejemplo, $y=y_0$) y no se divide por cero.

**Ejemplo resuelto.** Para la hélice $\\mathbf{r}(t)=\\langle 2\\cos t,2\\sin t,3t\\rangle$ en $t_0=\\pi/2$:

1. Punto de tangencia: $\\mathbf{r}(\\pi/2)=\\langle 0,2,3\\pi/2\\rangle$.
2. Derivada: $\\mathbf{r}'(t)=\\langle -2\\sin t,2\\cos t,3\\rangle$, luego $\\mathbf{r}'(\\pi/2)=\\langle -2,0,3\\rangle$.
3. Recta tangente: $\\mathbf{r}_{\\text{tan}}(s)=\\langle 0,2,3\\pi/2\\rangle+s\\langle -2,0,3\\rangle$, es decir,
$$
\\frac{x}{-2}=\\frac{z-3\\pi/2}{3},\\qquad y=2.
$$

## 5. Errores comunes

- Sumar puntos como si fueran vectores o afirmar que un vector depende de dónde se dibuje.
- Calcular el dominio de $\\mathbf{r}$ como unión de los dominios de las componentes en lugar de su intersección, o descuidar si los extremos son abiertos o cerrados.
- Derivar sin aplicar la regla de la cadena en componentes compuestas, como $\\ln(t^2+1)$ o $\\sin(t^2)$.
- Confundir el vector velocidad $\\mathbf{r}'(t)$ con el vector tangente unitario $\\mathbf{T}(t)=\\mathbf{r}'(t)/\\lVert\\mathbf{r}'(t)\\rVert$.
- Escribir ecuaciones simétricas dividiendo por una componente nula de $\\mathbf{r}'(t_0)$.
- Suponer que $\\mathbf{r}'(t_0)=\\mathbf{0}$ implica que la curva no tiene tangente geométrica: solo indica que ese vector no sirve como director.

## 6. Conexión con computación y checklist

Las funciones vectoriales modelan trayectorias de robots, animaciones, cámaras virtuales, splines y simulaciones físicas. En gráficos por computadora se distingue continuamente entre **posiciones** (puntos) y **direcciones o desplazamientos** (vectores), porque las primeras se trasladan y las segundas no.

- [ ] Calculo distancias y vectores desplazamiento en $\\mathbb{R}^3$.
- [ ] Distingo punto, vector libre y vector de posición.
- [ ] Determino el dominio de una función vectorial y calculo límites y derivadas componente a componente.
- [ ] Escribo la ecuación vectorial, paramétrica y simétrica de la recta tangente en un punto regular.
- [ ] Reviso que los denominadores de las ecuaciones simétricas no se anulen.
`;export{e as default};