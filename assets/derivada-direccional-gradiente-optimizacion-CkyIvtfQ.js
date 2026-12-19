var e=`# Derivada direccional, gradiente y optimización

> Guía de estudio elaborada a partir del temario de Cálculo Vectorial (periodo 202420, Intensivo Feb 2024). No sustituye los apuntes de clase ni las correcciones del docente.

## 1. Derivada direccional

Sea $f$ una función escalar de dos o tres variables y $P$ un punto interior de su dominio. La **derivada direccional** de $f$ en $P$ en la dirección del vector **unitario** $\\mathbf{u}$ es

$$
D_{\\mathbf{u}}f(P)=\\lim_{h\\to0}\\frac{f(P+h\\mathbf{u})-f(P)}{h}.
$$

Si $f$ es diferenciable en $P$, entonces

$$
D_{\\mathbf{u}}f(P)=\\nabla f(P)\\cdot\\mathbf{u}
=f_x(P)u_1+f_y(P)u_2+f_z(P)u_3
$$

(en $\\mathbb{R}^2$ se omite el término con $u_3$ y $f_z$). Las derivadas parciales son casos particulares: $D_{\\mathbf{i}}f=f_x$, $D_{\\mathbf{j}}f=f_y$ y, en $\\mathbb{R}^3$, $D_{\\mathbf{k}}f=f_z$. **Convención:** aquí $\\mathbf{u}$ debe ser unitario; si la dirección viene dada por un vector $\\mathbf{v}\\ne\\mathbf{0}$, se normaliza primero:

$$
D_{\\mathbf{v}/\\lVert\\mathbf{v}\\rVert}f(P)=\\nabla f(P)\\cdot\\frac{\\mathbf{v}}{\\lVert\\mathbf{v}\\rVert}.
$$

**Ejemplo.** Para $f(x,y)=x^2y-xy^2$ y $P=(1,2)$:

$$
\\nabla f=\\langle 2xy-y^2,\\ x^2-2xy\\rangle,\\qquad \\nabla f(1,2)=\\langle 0,-3\\rangle.
$$

- En la dirección de $\\mathbf{v}=\\langle 3,4\\rangle$: $\\mathbf{u}=\\langle 3/5,4/5\\rangle$ y $D_{\\mathbf{u}}f=0\\cdot\\frac35+(-3)\\cdot\\frac45=-\\frac{12}{5}$.
- En la dirección $\\langle 0,-1\\rangle$: $D_{\\mathbf{u}}f=3$; en $\\langle 0,1\\rangle$: $D_{\\mathbf{u}}f=-3$.
- Donde $D_{\\mathbf{u}}f=0$: $-3u_2=0$ con $u_1^2+u_2^2=1$, es decir, $\\mathbf{u}=\\langle\\pm1,0\\rangle$.

## 2. Gradiente e interpretación geométrica

El **gradiente** de $f$ es el campo vectorial

$$
\\nabla f(x,y)=\\langle f_x(x,y),f_y(x,y)\\rangle,\\qquad
\\nabla f(x,y,z)=\\langle f_x,f_y,f_z\\rangle.
$$

Si $f$ es diferenciable en $P$ y $\\theta$ es el ángulo entre $\\nabla f(P)$ y $\\mathbf{u}$, entonces

$$
D_{\\mathbf{u}}f(P)=\\nabla f(P)\\cdot\\mathbf{u}=\\lVert\\nabla f(P)\\rVert\\cos\\theta,
\\qquad -\\lVert\\nabla f(P)\\rVert\\le D_{\\mathbf{u}}f(P)\\le\\lVert\\nabla f(P)\\rVert.
$$

De aquí se obtiene la interpretación geométrica, válida cuando $\\nabla f(P)\\ne\\mathbf{0}$:

- La derivada direccional **máxima** vale $\\lVert\\nabla f(P)\\rVert$ y se alcanza en la dirección de $\\nabla f(P)$: el gradiente apunta hacia el **máximo crecimiento** de $f$.
- La derivada direccional **mínima** vale $-\\lVert\\nabla f(P)\\rVert$ y se alcanza en la dirección de $-\\nabla f(P)$.
- La derivada direccional es **nula** en las direcciones ortogonales a $\\nabla f(P)$, que son las direcciones tangentes a la curva o superficie de nivel que pasa por $P$.
- $\\nabla f(P)$ es **ortogonal** a la curva de nivel $f(x,y)=k$ (o a la superficie de nivel $f(x,y,z)=k$) que pasa por $P$: si $\\mathbf{r}(t)$ recorre esa curva, $f(\\mathbf{r}(t))=k$ y al derivar se obtiene $\\nabla f\\cdot\\mathbf{r}'=0$.

En el ejemplo anterior, $\\nabla f(1,2)=\\langle 0,-3\\rangle$: la tasa máxima de crecimiento es $3$ en la dirección $\\langle 0,-1\\rangle$, la mínima es $-3$ en $\\langle 0,1\\rangle$, y las direcciones $\\langle\\pm1,0\\rangle$ son tangentes a la curva de nivel en $(1,2)$ (por eso $f_x(1,2)=0$).

## 3. Aplicaciones: plano tangente, recta normal y recta tangente

**Superficie de nivel $F(x,y,z)=c$.** Si $\\nabla F(P_0)\\ne\\mathbf{0}$, con $P_0=(x_0,y_0,z_0)$ y $X=(x,y,z)$:

- Plano tangente: $\\nabla F(P_0)\\cdot(X-P_0)=0$, es decir,
$$
F_x(P_0)(x-x_0)+F_y(P_0)(y-y_0)+F_z(P_0)(z-z_0)=0.
$$
- Recta normal: pasa por $P_0$ con dirección $\\nabla F(P_0)$,
$$
(x,y,z)=P_0+t\\,\\nabla F(P_0),\\qquad t\\in\\mathbb{R}.
$$

**Gráfica $z=f(x,y)$.** En $P_0=(a,b,z_0)$ con $z_0=f(a,b)$, se toma $F(x,y,z)=f(x,y)-z$, de modo que $\\nabla F(P_0)=\\langle f_x(a,b),f_y(a,b),-1\\rangle$:

- Plano tangente:
$$
z=z_0+f_x(a,b)(x-a)+f_y(a,b)(y-b).
$$
- Recta normal: $(x,y,z)=(a,b,z_0)+t\\langle f_x(a,b),f_y(a,b),-1\\rangle$. También sirve como director el vector opuesto $\\langle -f_x,-f_y,1\\rangle$.

**Curva de nivel $f(x,y)=k$.** En $P_0=(a,b)$ con $\\nabla f(P_0)\\ne\\mathbf{0}$:

- Recta normal: dirección $\\nabla f(P_0)=\\langle f_x(P_0),f_y(P_0)\\rangle$.
- Recta tangente: dirección perpendicular $\\langle -f_y(P_0),f_x(P_0)\\rangle$, o bien
$$
f_x(P_0)(x-a)+f_y(P_0)(y-b)=0.
$$

**Curva paramétrica $\\mathbf{r}(t)$ en $\\mathbb{R}^3$.** Si $\\mathbf{r}'(t_0)\\ne\\mathbf{0}$, la recta tangente tiene dirección $\\mathbf{r}'(t_0)$ y el plano normal tiene ecuación $\\mathbf{r}'(t_0)\\cdot(X-\\mathbf{r}(t_0))=0$ (ver la guía de coordenadas y funciones vectoriales).

**Ejemplos.**

- Esfera $x^2+y^2+z^2=9$ en $P_0(1,2,2)$: $\\nabla F(P_0)=\\langle 2,4,4\\rangle\\parallel\\langle 1,2,2\\rangle$. Plano tangente: $2(x-1)+4(y-2)+4(z-2)=0$, es decir, $x+2y+2z=9$. Recta normal: $(x,y,z)=(1,2,2)+t\\langle 1,2,2\\rangle$.
- Paraboloide $z=x^2+y^2$ en $(1,1,2)$: $f_x=2$, $f_y=2$. Plano tangente: $z=2+2(x-1)+2(y-1)=2x+2y-2$, o $2x+2y-z-2=0$. Recta normal: $(x,y,z)=(1,1,2)+t\\langle 2,2,-1\\rangle$.
- Curva de nivel $x^2+y^2=5$ en $(1,2)$: $\\nabla f=\\langle 2,4\\rangle$. Recta normal: $(x,y)=(1,2)+t\\langle 1,2\\rangle$. Recta tangente: $2(x-1)+4(y-2)=0$, es decir, $x+2y=5$.

## 4. Puntos críticos y criterio del Hessiano

Un **punto crítico** de $f$ es un punto interior del dominio donde $\\nabla f=\\mathbf{0}$ o donde $\\nabla f$ no existe. Si $f$ es diferenciable y tiene un extremo local en un punto interior, entonces $\\nabla f=\\mathbf{0}$: es una condición **necesaria**, no suficiente. Un punto crítico puede ser máximo local, mínimo local o **punto de silla** (ni máximo ni mínimo). Por ejemplo, $x^2+y^2$ tiene un mínimo en $(0,0)$, mientras que $y^2-x^2$ tiene una silla en $(0,0)$ (decrece sobre el eje $x$ y crece sobre el eje $y$).

**Criterio del Hessiano** para $f(x,y)$ con segundas parciales continuas en una vecindad de un punto crítico $(a,b)$. La matriz hessiana es

$$
H(a,b)=
\\begin{pmatrix}
f_{xx}(a,b) & f_{xy}(a,b)\\\\
f_{yx}(a,b) & f_{yy}(a,b)
\\end{pmatrix}
=
\\begin{pmatrix}
f_{xx}(a,b) & f_{xy}(a,b)\\\\
f_{xy}(a,b) & f_{yy}(a,b)
\\end{pmatrix},
\\qquad
D=\\det H=f_{xx}f_{yy}-f_{xy}^2,
$$

donde se usó $f_{xy}=f_{yx}$ (teorema de Clairaut). Entonces:

| Condición | Conclusión |
| --- | --- |
| $D>0$ y $f_{xx}>0$ | mínimo local |
| $D>0$ y $f_{xx}<0$ | máximo local |
| $D<0$ | punto de silla |
| $D=0$ | el criterio no decide |

Cuando $D>0$, $f_{xx}$ y $f_{yy}$ tienen el mismo signo, así que puede usarse cualquiera de las dos para decidir. Si $D=0$ hay que analizar el punto por otros medios (por ejemplo, acotando $f(x,y)-f(a,b)$ o examinando trayectorias).

**Ejemplo.** $f(x,y)=x^3-3x+y^2$.

- Puntos críticos: $\\nabla f=\\langle 3x^2-3,2y\\rangle=\\langle 0,0\\rangle$, luego $x=\\pm1$, $y=0$: los puntos $(1,0)$ y $(-1,0)$.
- Hessiano: $H=\\begin{pmatrix}6x & 0\\\\ 0 & 2\\end{pmatrix}$, $D=12x$.
- En $(1,0)$: $D=12>0$ y $f_{xx}=6>0$, mínimo local, $f(1,0)=-2$.
- En $(-1,0)$: $D=-12<0$, punto de silla, $f(-1,0)=2$.

En una región cerrada y acotada, los extremos absolutos se buscan entre los puntos críticos interiores y los puntos de la frontera (que se estudia por separado, restringiendo $f$ o usando Lagrange).

## 5. Multiplicadores de Lagrange

Para optimizar $f(x,y,z)$ sujeta a la restricción $g(x,y,z)=c$ (con $g$ diferenciable y $\\nabla g\\ne\\mathbf{0}$ sobre la restricción), el método de **multiplicadores de Lagrange** busca puntos $P_0$ y escalares $\\lambda$ tales que

$$
\\nabla f(P_0)=\\lambda\\,\\nabla g(P_0),\\qquad g(P_0)=c.
$$

La condición es **necesaria**: si hay un extremo en $P_0$, surge un $\\lambda$ que cumple el sistema. Geométricamente, en el extremo las superficies de nivel de $f$ y $g$ son tangentes, por lo que sus vectores normales son paralelos. Con dos restricciones $g=c$ y $h=d$ se usa $\\nabla f=\\lambda\\nabla g+\\mu\\nabla h$ junto con $g=c$, $h=d$.

**Procedimiento.**

1. Escribir la restricción como $g(x,y,z)=c$, comprobar que $\\nabla g\\ne\\mathbf{0}$ sobre ella y revisar aparte los puntos donde $\\nabla g=\\mathbf{0}$ o donde la restricción no es suave.
2. Plantear el sistema $f_x=\\lambda g_x$, $f_y=\\lambda g_y$, $f_z=\\lambda g_z$, $g=c$. No dividir entre variables sin analizar antes el caso en que sean cero.
3. Resolver y listar todos los candidatos.
4. Evaluar $f$ en cada candidato y comparar. Si la restricción es una curva o superficie cerrada y acotada (sin frontera) y $f$ es continua, el máximo y el mínimo absolutos existen y están entre los candidatos; si la restricción tiene frontera, hay que revisar también esa frontera.

**Ejemplo.** Extremos de $f(x,y)=xy$ sujetos a $x^2+2y^2=8$.

- $\\nabla f=\\langle y,x\\rangle$, $\\nabla g=\\langle 2x,4y\\rangle$ con $g(x,y)=x^2+2y^2$:
$$
y=2\\lambda x,\\qquad x=4\\lambda y,\\qquad x^2+2y^2=8.
$$
- Si $x=0$ o $y=0$ en la restricción: $(\\pm2\\sqrt2,0)$ o $(0,\\pm2)$, con $f=0$.
- Si $x\\ne0$ y $y\\ne0$: $\\lambda=\\frac{y}{2x}=\\frac{x}{4y}$, luego $4y^2=2x^2$, es decir, $x^2=2y^2$. Sustituyendo: $2y^2+2y^2=8$, $y^2=2$, $y=\\pm\\sqrt2$ y $x=\\pm2$.
- Candidatos y valores: $(2,\\sqrt2)$ y $(-2,-\\sqrt2)$ dan $f=2\\sqrt2$ (máximo); $(2,-\\sqrt2)$ y $(-2,\\sqrt2)$ dan $f=-2\\sqrt2$ (mínimo).

Comprobación paramétrica: $x=2\\sqrt2\\cos\\theta$, $y=2\\sin\\theta$ recorre la elipse y $f=4\\sqrt2\\sin\\theta\\cos\\theta=2\\sqrt2\\sin(2\\theta)\\in[-2\\sqrt2,2\\sqrt2]$.

## 6. Alcance de los parciales según el temario

Según la hoja de planificación, el **Parcial 1** cubre Funciones Vectoriales y Funciones de Varias Variables, mientras que el **Parcial 2** cubre Derivada Direccional, Gradiente y Optimización. Esta guía corresponde al bloque del Parcial 2; las guías de coordenadas en $\\mathbb{R}^3$, Frenet-Serret y funciones de varias variables cubren el bloque del Parcial 1.

## 7. Errores comunes

- Usar un vector no unitario como $\\mathbf{u}$ en $D_{\\mathbf{u}}f=\\nabla f\\cdot\\mathbf{u}$, u olvidar normalizar cuando el enunciado da una dirección.
- Creer que $\\nabla f$ es la derivada direccional; el gradiente es un vector y la derivada direccional es su proyección sobre $\\mathbf{u}$.
- Clasificar un punto crítico solo con $\\nabla f=0$, o aplicar el criterio del Hessiano sin comprobar $D\\ne0$ y el signo de $f_{xx}$.
- Confundir el vector normal del plano tangente a $z=f(x,y)$: es $\\langle f_x,f_y,-1\\rangle$ (o su opuesto), no $\\langle f_x,f_y,1\\rangle$.
- En Lagrange, olvidar la ecuación de restricción, dividir entre variables que podrían ser cero (perdiendo candidatos) o no evaluar y comparar todos los candidatos.
- Tratar la condición de Lagrange como suficiente, o ignorar puntos singulares de la restricción donde $\\nabla g=\\mathbf{0}$.

## 8. Conexión con computación y checklist

El gradiente y los multiplicadores de Lagrange son herramientas centrales en optimización: descenso por gradiente y entrenamiento de modelos, optimización con restricciones en ingeniería, procesamiento de señales, visión por computadora y planificación de trayectorias.

- [ ] Calculo derivadas direccionales normalizando la dirección y verifico la fórmula con el gradiente.
- [ ] Interpreto módulo y dirección del gradiente, y su ortogonalidad con las curvas de nivel.
- [ ] Obtengo plano tangente y recta normal de superficies dadas en forma implícita o como gráfica.
- [ ] Hallo recta tangente y recta normal de una curva de nivel.
- [ ] Clasifico puntos críticos con el Hessiano, incluyendo el caso $D=0$.
- [ ] Resuelvo problemas de extremos con multiplicadores de Lagrange y compruebo todos los candidatos.
`;export{e as default};