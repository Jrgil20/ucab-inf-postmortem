var e=`# Coordenadas polares, superficies cuádricas e integración múltiple

> Guía de estudio elaborada a partir del temario de Cálculo Vectorial (periodo 202420, Intensivo Feb 2024). No sustituye los apuntes de clase ni las correcciones del docente.

## 1. Coordenadas polares

Un punto $P(x,y)$ se representa en coordenadas polares como $(r,\\theta)$, con $r$ la distancia al origen y $\\theta$ el ángulo medido desde el semieje $x$ positivo:

$$
x=r\\cos\\theta,\\qquad y=r\\sin\\theta;\\qquad
r^2=x^2+y^2,\\qquad \\tan\\theta=\\frac{y}{x}\\ \\text{con el cuadrante según}\\ (x,y).
$$

Normalmente se toma $r\\ge0$ y $0\\le\\theta<2\\pi$ (o $-\\pi<\\theta\\le\\pi$); un mismo punto admite infinitas representaciones. Curvas útiles: $r=c$ es una circunferencia de centro en el origen; $\\theta=\\alpha$ es una recta por el origen; $r=2a\\sin\\theta$ es la circunferencia de centro $(0,a)$ y radio $\\lvert a\\rvert$; $r=1+\\cos\\theta$ es una cardioide. Conversiones: $x^2+y^2=4\\to r=2$; $x=1\\to r\\cos\\theta=1\\to r=\\sec\\theta$; $y=x\\to\\theta=\\pi/4$ (rayo).

El **elemento de área** en polares es

$$
dA=r\\,dr\\,d\\theta,
$$

porque un sector de radio $r$, amplitud $\\Delta\\theta$ y espesor $\\Delta r$ tiene área aproximadamente $r\\,\\Delta r\\,\\Delta\\theta$. Por tanto,

$$
\\iint_D f(x,y)\\,dA=\\int_{\\alpha}^{\\beta}\\int_{r_1(\\theta)}^{r_2(\\theta)}f(r\\cos\\theta,r\\sin\\theta)\\,r\\,dr\\,d\\theta.
$$

Si la región contiene al origen, $r_1(\\theta)=0$; los límites de $\\theta$ se obtienen de las tangentes desde el origen o de las intersecciones de las curvas.

**Ejemplo.** Área encerrada por la cardioide $r=1+\\cos\\theta$, con $0\\le\\theta\\le2\\pi$:

$$
A=\\int_0^{2\\pi}\\int_0^{1+\\cos\\theta}r\\,dr\\,d\\theta
=\\frac12\\int_0^{2\\pi}(1+\\cos\\theta)^2\\,d\\theta
=\\frac12\\left(2\\pi+0+\\pi\\right)=\\frac{3\\pi}{2}.
$$

**Ejemplo.** Área encerrada por $r=2\\sin\\theta$: como $r\\ge0$, debe cumplirse $\\sin\\theta\\ge0$, así que $0\\le\\theta\\le\\pi$ (no $0$ a $2\\pi$):

$$
A=\\int_0^{\\pi}\\int_0^{2\\sin\\theta}r\\,dr\\,d\\theta
=\\int_0^{\\pi}2\\sin^2\\theta\\,d\\theta=\\pi,
$$

resultado coherente con la circunferencia de radio $1$ y centro $(0,1)$.

## 2. Superficies cuádricas

Una **superficie cuádrica** es el lugar geométrico de una ecuación de segundo grado en $x,y,z$:

$$
Ax^2+By^2+Cz^2+Dxy+Exz+Fyz+Gx+Hy+Iz+J=0,
$$

con al menos uno de $A,\\dots,F$ no nulo. Completando cuadrados y, si hace falta, rotando los ejes, se identifican sus formas canónicas:

| Superficie | Ecuación canónica | Rasgo distintivo |
| --- | --- | --- |
| Elipsoide | $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1$ | Acotada; trazas elipses |
| Hiperboloide de una hoja | $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1$ | Una sola pieza; trazas $z=k$ elipses |
| Hiperboloide de dos hojas | $\\frac{z^2}{c^2}-\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$ | Dos piezas; trazas $z=k$ elipses para $\\lvert z\\rvert>c$ (un punto si $\\lvert z\\rvert=c$) |
| Paraboloide elíptico | $z=\\frac{x^2}{a^2}+\\frac{y^2}{b^2}$ | Abre hacia un eje; trazas $z=k\\ge0$ elipses |
| Paraboloide hiperbólico (silla) | $z=\\frac{x^2}{a^2}-\\frac{y^2}{b^2}$ | Trazas horizontales hipérbolas; punto de silla |
| Cono elíptico | $z^2=\\frac{x^2}{a^2}+\\frac{y^2}{b^2}$ | Dos mantos unidos en el vértice; trazas $z=k$ elipses |
| Cilindro elíptico (o parabólico, hiperbólico) | $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ | Falta una variable: generatrices paralelas al eje ausente |

El **método de las trazas** consiste en intersectar la superficie con los planos coordenados y con planos paralelos a ellos ($x=k$, $y=k$, $z=k$) y reconocer las curvas resultantes. Ejemplos: $z=x^2+y^2$ es un paraboloide elíptico de vértice en el origen que abre hacia $+z$; $x^2+y^2-z^2=1$ es un hiperboloide de una hoja alrededor del eje $z$; $4x^2+y^2+z^2=4$, es decir, $x^2+\\frac{y^2}{4}+\\frac{z^2}{4}=1$, es un elipsoide de semiejes $1,2,2$; y $z=y^2-x^2$ es un paraboloide hiperbólico. Las esferas son elipsoides con $a=b=c$.

## 3. Integración múltiple: noción, dominio y orden de integración

La **integral doble** de $f$ sobre una región $D$ se define como límite de sumas de Riemann:

$$
\\iint_D f(x,y)\\,dA=\\lim_{\\max\\Delta A_i\\to0}\\sum_{i=1}^{n}f(x_i^*,y_i^*)\\,\\Delta A_i.
$$

Si $f\\ge0$, representa el volumen bajo la superficie $z=f(x,y)$ sobre $D$; en general es un volumen con signo. Es lineal respecto de $f$ y aditiva respecto de $D$. El **teorema de Fubini** permite iterar las integrales: en un rectángulo $R=[a,b]\\times[c,d]$ con $f$ continua,

$$
\\iint_R f\\,dA=\\int_a^b\\int_c^d f(x,y)\\,dy\\,dx=\\int_c^d\\int_a^b f(x,y)\\,dx\\,dy.
$$

Para regiones generales se usan dos tipos básicos:

- **Tipo I** (franja vertical): $D=\\{(x,y):a\\le x\\le b,\\ g_1(x)\\le y\\le g_2(x)\\}$,
$$
\\iint_D f\\,dA=\\int_a^b\\int_{g_1(x)}^{g_2(x)}f(x,y)\\,dy\\,dx.
$$
- **Tipo II** (franja horizontal): $D=\\{(x,y):c\\le y\\le d,\\ h_1(y)\\le x\\le h_2(y)\\}$,
$$
\\iint_D f\\,dA=\\int_c^d\\int_{h_1(y)}^{h_2(y)}f(x,y)\\,dx\\,dy.
$$

**Procedimiento:** (1) dibujar $D$ y calcular los puntos de intersección de las curvas frontera; (2) elegir el orden de integración, dividiendo $D$ en partes si no es de un solo tipo; los límites exteriores deben ser constantes y los interiores dependen solo de la variable exterior; (3) integrar primero respecto de la variable interior tratando la exterior como constante; (4) evaluar y comprobar el signo y el orden de magnitud del resultado.

**Cambio de orden.** En

$$
\\int_0^1\\int_x^1 e^{y^2}\\,dy\\,dx
$$

la integral interior no tiene antiderivada elemental. La región es $0\\le x\\le1$, $x\\le y\\le1$, equivalente a $0\\le y\\le1$, $0\\le x\\le y$:

$$
\\int_0^1\\int_0^y e^{y^2}\\,dx\\,dy=\\int_0^1 y e^{y^2}\\,dy=\\left.\\frac12 e^{y^2}\\right|_0^1=\\frac{e-1}{2}.
$$

**Ejemplo.** $\\iint_D(x+y)\\,dA$, con $D$ limitada por $y=x^2$ y $y=x$. Las curvas se cortan en $x=0$ y $x=1$, y en $[0,1]$ se cumple $x^2\\le x$:

$$
\\int_0^1\\int_{x^2}^{x}(x+y)\\,dy\\,dx
=\\int_0^1\\left[xy+\\frac{y^2}{2}\\right]_{x^2}^{x}dx
=\\int_0^1\\left(\\frac32x^2-x^3-\\frac12x^4\\right)dx
=\\frac12-\\frac14-\\frac1{10}=\\frac3{20}.
$$

## 4. Integrales dobles: áreas de superficies planas y alabeadas

**Superficies planas.** El área de una región plana $D$ es

$$
A(D)=\\iint_D 1\\,dA=\\iint_D dA.
$$

Por ejemplo, el área entre $y=x^2$ y $y=x+2$: las curvas se cortan donde $x^2=x+2$, es decir, $x=-1$ y $x=2$, y en $[-1,2]$ se cumple $x^2\\le x+2$:

$$
A=\\int_{-1}^{2}\\int_{x^2}^{x+2}dy\\,dx=\\int_{-1}^{2}(x+2-x^2)\\,dx
=\\left[\\frac{x^2}{2}+2x-\\frac{x^3}{3}\\right]_{-1}^{2}=\\frac92.
$$

**Superficies alabeadas.** El temario usa literalmente la expresión «áreas de superficies alabeadas». En geometría, una superficie alabeada es una superficie reglada no desarrollable (como el hiperboloide de una hoja o el paraboloide hiperbólico); en el contexto de este temario, la contraposición con «superficies planas» remite al cálculo del área de superficies **no planas** (curvas) en $\\mathbb{R}^3$ mediante integrales dobles. Con esa interpretación:

- Si $S$ es la gráfica $z=f(x,y)$ sobre $D$, con parciales continuas:
$$
A(S)=\\iint_D\\sqrt{1+f_x(x,y)^2+f_y(x,y)^2}\\,dA.
$$
- Si $S$ está parametrizada por $\\mathbf{r}(u,v)$, $(u,v)\\in D$, con $\\mathbf{r}_u\\times\\mathbf{r}_v\\ne\\mathbf{0}$:
$$
A(S)=\\iint_D\\lVert\\mathbf{r}_u\\times\\mathbf{r}_v\\rVert\\,du\\,dv.
$$

La primera fórmula se obtiene de la segunda tomando $\\mathbf{r}(x,y)=\\langle x,y,f(x,y)\\rangle$, pues $\\lVert\\mathbf{r}_x\\times\\mathbf{r}_y\\rVert=\\sqrt{1+f_x^2+f_y^2}$. Si la superficie no es gráfica respecto de $xy$, se proyecta sobre otro plano coordenado o se parametriza.

**Ejemplo.** Área del paraboloide $z=x^2+y^2$ sobre el disco $x^2+y^2\\le1$. Aquí $f_x=2x$, $f_y=2y$:

$$
A=\\iint_D\\sqrt{1+4x^2+4y^2}\\,dA
=\\int_0^{2\\pi}\\int_0^1\\sqrt{1+4r^2}\\,r\\,dr\\,d\\theta
=2\\pi\\cdot\\frac{1}{12}\\left[(1+4r^2)^{3/2}\\right]_0^1
=\\frac{\\pi}{6}\\left(5\\sqrt5-1\\right)\\approx5{,}33.
$$

## 5. Integrales triples: volúmenes

La **integral triple** $\\iiint_E f(x,y,z)\\,dV$ se define análogamente mediante sumas de Riemann en tres dimensiones y se calcula por integrales iteradas (Fubini). El **volumen** de un sólido $E$ es

$$
V(E)=\\iiint_E dV.
$$

Si la proyección de $E$ sobre el plano $xy$ es $D$ y, para cada $(x,y)\\in D$, la coordenada $z$ varía entre $z_1(x,y)$ y $z_2(x,y)$, entonces

$$
V(E)=\\iint_D\\int_{z_1(x,y)}^{z_2(x,y)}dz\\,dA,
$$

y la integral doble resultante se resuelve en el orden más conveniente o en polares. Cuando el sólido tiene simetría respecto del eje $z$, se usan las **coordenadas cilíndricas** (polares más $z$):

$$
x=r\\cos\\theta,\\qquad y=r\\sin\\theta,\\qquad z=z,\\qquad dV=r\\,dz\\,dr\\,d\\theta.
$$

**Ejemplo.** Volumen del sólido limitado por el paraboloide $z=x^2+y^2$ y el plano $z=4$. La intersección es $x^2+y^2=4$, es decir, $0\\le r\\le2$, $0\\le\\theta\\le2\\pi$, y para cada $(r,\\theta)$ se tiene $r^2\\le z\\le4$:

$$
V=\\int_0^{2\\pi}\\int_0^2\\int_{r^2}^{4}r\\,dz\\,dr\\,d\\theta
=2\\pi\\int_0^2(4-r^2)r\\,dr
=2\\pi\\left[2r^2-\\frac{r^4}{4}\\right]_0^2=2\\pi(8-4)=8\\pi.
$$

**Ejemplo.** Volumen del tetraedro del primer octante limitado por $x+y+z=1$:

$$
V=\\int_0^1\\int_0^{1-x}\\int_0^{1-x-y}dz\\,dy\\,dx
=\\int_0^1\\int_0^{1-x}(1-x-y)\\,dy\\,dx
=\\int_0^1\\frac{(1-x)^2}{2}\\,dx=\\frac16.
$$

**Coordenadas esféricas.** Cuando el sólido tiene simetría esférica se usan las coordenadas esféricas $(\\rho,\\theta,\\varphi)$, con $\\rho\\ge0$ la distancia al origen ($\\rho^2=x^2+y^2+z^2$), $\\theta$ el ángulo azimutal (como en polares) y $\\varphi\\in[0,\\pi]$ el ángulo polar medido desde el semieje $z$ positivo:

$$
x=\\rho\\sin\\varphi\\cos\\theta,\\qquad
y=\\rho\\sin\\varphi\\sin\\theta,\\qquad
z=\\rho\\cos\\varphi,\\qquad
dV=\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta.
$$

**Ejemplo.** Volumen de la esfera de radio $R$:

$$
V=\\int_0^{2\\pi}\\int_0^{\\pi}\\int_0^R\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta
=(2\\pi)(2)\\left(\\frac{R^3}{3}\\right)=\\frac{4}{3}\\pi R^3.
$$

## 6. Errores comunes

- Olvidar el factor $r$ en $dA=r\\,dr\\,d\\theta$ o en $dV=r\\,dz\\,dr\\,d\\theta$.
- Elegir mal los límites de $\\theta$ (por ejemplo, $0$ a $2\\pi$ para $r=2\\sin\\theta$, que solo existe para $0\\le\\theta\\le\\pi$) o no calcular las intersecciones que determinan los límites interiores.
- Escribir límites exteriores que dependen de la variable de integración, o no dividir la región cuando no es de tipo I ni II.
- Confundir el área de una región plana ($\\iint_D dA$) con el área de una superficie curva ($\\iint_D\\sqrt{1+f_x^2+f_y^2}\\,dA$).
- En integrales triples, restar mal las superficies ($z_{\\text{superior}}-z_{\\text{inferior}}$), dejar límites de $z$ en función de variables ya integradas o no dibujar el sólido.
- Identificar mal una cuádrica por no llevar la ecuación a su forma canónica o por confundir el signo que separa los hiperboloides de una y dos hojas.

## 7. Alcance del Parcial 3, conexión y checklist

Según la hoja de planificación, el **Parcial 3** corresponde a Integrales Múltiples; esta guía cubre las coordenadas polares y los sistemas cilíndrico y esférico (este último incluido en la ficha oficial de la asignatura), las superficies cuádricas y las integrales dobles y triples necesarias para ese bloque.

Estas herramientas se usan en gráficos por computadora y CAD (áreas y volúmenes de sólidos), física (masa, centros de masa y momentos), probabilidad (densidades conjuntas) y métodos numéricos de integración.

- [ ] Convierto curvas y regiones entre coordenadas cartesianas y polares, y planteo integrales con $dA=r\\,dr\\,d\\theta$.
- [ ] Identifico cuádricas por su ecuación canónica y por sus trazas.
- [ ] Elijo el orden de integración adecuado, dibujo el dominio y cambio el orden cuando conviene.
- [ ] Calculo áreas planas, áreas de superficies curvas y volúmenes con integrales dobles y triples.
- [ ] Convierto integrales triples a coordenadas cilíndricas o esféricas usando $dV=r\\,dz\\,dr\\,d\\theta$ o $dV=\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta$.
- [ ] Verifico los límites de integración y las unidades del resultado.
`;export{e as default};