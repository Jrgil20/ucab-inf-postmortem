var e=`# Curvas en R³: Frenet-Serret, curvatura y torsión

> Guía de estudio elaborada a partir del temario de Cálculo Vectorial (periodo 202420, Intensivo Feb 2024). No sustituye los apuntes de clase ni las correcciones del docente.

## 1. Curvas regulares, longitud de arco y tangente unitaria

Sea $\\mathbf{r}(t)$ una curva regular ($\\mathbf{r}'(t)\\ne\\mathbf{0}$) con derivadas continuas. La **longitud de arco** desde $t=a$ hasta $t$ es

$$
s(t)=\\int_a^t\\lVert\\mathbf{r}'(u)\\rVert\\,du,\\qquad \\frac{ds}{dt}=\\lVert\\mathbf{r}'(t)\\rVert>0.
$$

Como $s(t)$ es estrictamente creciente, puede usarse $s$ como parámetro (**parametrización por longitud de arco**). El **vector tangente unitario** es

$$
\\mathbf{T}(t)=\\frac{\\mathbf{r}'(t)}{\\lVert\\mathbf{r}'(t)\\rVert},\\qquad \\text{y si se parametriza por }s,\\quad \\mathbf{T}(s)=\\mathbf{r}'(s),\\quad \\lVert\\mathbf{T}\\rVert=1.
$$

De $\\mathbf{T}\\cdot\\mathbf{T}=1$ se deduce $\\mathbf{T}\\cdot\\mathbf{T}'=0$: la derivada del tangente unitario es perpendicular a él.

## 2. Triedro de Frenet-Serret

En los puntos donde $\\mathbf{T}'\\ne\\mathbf{0}$ se definen:

- **Normal principal:** $\\mathbf{N}(s)=\\dfrac{\\mathbf{T}'(s)}{\\lVert\\mathbf{T}'(s)\\rVert}$, que apunta hacia donde se curva la trayectoria.
- **Binormal:** $\\mathbf{B}=\\mathbf{T}\\times\\mathbf{N}$.

El **triedro de Frenet-Serret** $\\{\\mathbf{T},\\mathbf{N},\\mathbf{B}\\}$ es una base ortonormal dextrógira en cada punto: $\\lVert\\mathbf{T}\\rVert=\\lVert\\mathbf{N}\\rVert=\\lVert\\mathbf{B}\\rVert=1$, los tres vectores son mutuamente ortogonales y

$$
\\mathbf{T}\\times\\mathbf{N}=\\mathbf{B},\\qquad \\mathbf{N}\\times\\mathbf{B}=\\mathbf{T},\\qquad \\mathbf{B}\\times\\mathbf{T}=\\mathbf{N}.
$$

Para **calcular el triedro con un parámetro arbitrario $t$** (sin reparametrizar por arco) se usan

$$
\\mathbf{T}=\\frac{\\mathbf{r}'}{\\lVert\\mathbf{r}'\\rVert},\\qquad
\\mathbf{B}=\\frac{\\mathbf{r}'\\times\\mathbf{r}''}{\\lVert\\mathbf{r}'\\times\\mathbf{r}''\\rVert},\\qquad
\\mathbf{N}=\\mathbf{B}\\times\\mathbf{T}.
$$

Estas fórmulas requieren $\\mathbf{r}'\\times\\mathbf{r}''\\ne\\mathbf{0}$. Si $\\mathbf{r}'\\times\\mathbf{r}''=\\mathbf{0}$, la curvatura es nula en ese punto y el triedro no queda definido por ellas.

## 3. Curvatura y torsión

La **curvatura** mide la rapidez con que cambia la dirección del tangente por unidad de longitud de arco:

$$
\\kappa(s)=\\left\\lVert\\frac{d\\mathbf{T}}{ds}\\right\\rVert\\ge0,\\qquad
\\mathbf{T}'(s)=\\mathbf{r}''(s)=\\kappa\\,\\mathbf{N}\\quad\\text{(vector curvatura)}.
$$

Con parámetro arbitrario $t$:

$$
\\kappa(t)=\\frac{\\lVert\\mathbf{T}'(t)\\rVert}{\\lVert\\mathbf{r}'(t)\\rVert}
=\\frac{\\lVert\\mathbf{r}'(t)\\times\\mathbf{r}''(t)\\rVert}{\\lVert\\mathbf{r}'(t)\\rVert^3}.
$$

Para una curva plana $y=f(x)$: $\\kappa(x)=\\dfrac{\\lvert f''(x)\\rvert}{\\left(1+[f'(x)]^2\\right)^{3/2}}$. El **radio de curvatura** es $\\rho=1/\\kappa$ (cuando $\\kappa>0$); en una curva plana, el centro de curvatura es $\\mathbf{r}+\\rho\\mathbf{N}$.

La **torsión** mide cuánto se separa la curva de su plano osculador:

$$
\\tau(s)=-\\frac{d\\mathbf{B}}{ds}\\cdot\\mathbf{N}
=-\\frac{\\mathbf{B}'(t)\\cdot\\mathbf{N}(t)}{\\lVert\\mathbf{r}'(t)\\rVert},
\\qquad
\\tau(t)=\\frac{(\\mathbf{r}'(t)\\times\\mathbf{r}''(t))\\cdot\\mathbf{r}'''(t)}{\\lVert\\mathbf{r}'(t)\\times\\mathbf{r}''(t)\\rVert^2}.
$$

Se usa la convención de signo de la última fórmula. Interpretación: una recta tiene $\\kappa=0$ en todos sus puntos; que $\\kappa=0$ en un punto aislado (por ejemplo, en una inflexión) no implica que la curva sea una recta. Una curva plana (contenida en un plano, no necesariamente una recta) tiene $\\tau=0$ en todos sus puntos y, recíprocamente, si $\\tau=0$ en un intervalo con $\\kappa>0$, la curva yace en un plano; $\\tau>0$ indica que la curva gira hacia $\\mathbf{B}$ (hélice dextrógira) y $\\tau<0$ hacia el lado opuesto. Algunos textos invierten el signo de $\\tau$; hay que declarar la convención empleada.

## 4. Fórmulas de Frenet-Serret

En parámetro de longitud de arco $s$:

$$
\\mathbf{T}'=\\kappa\\mathbf{N},\\qquad
\\mathbf{N}'=-\\kappa\\mathbf{T}+\\tau\\mathbf{B},\\qquad
\\mathbf{B}'=-\\tau\\mathbf{N}.
$$

En forma matricial:

$$
\\frac{d}{ds}
\\begin{pmatrix}\\mathbf{T}\\\\\\mathbf{N}\\\\\\mathbf{B}\\end{pmatrix}
=
\\begin{pmatrix}
0 & \\kappa & 0\\\\
-\\kappa & 0 & \\tau\\\\
0 & -\\tau & 0
\\end{pmatrix}
\\begin{pmatrix}\\mathbf{T}\\\\\\mathbf{N}\\\\\\mathbf{B}\\end{pmatrix}.
$$

La matriz es antisimétrica, lo que refleja que el triedro conserva su ortonormalidad al avanzar. Si se usa un parámetro arbitrario $t$ y $v=\\lVert\\mathbf{r}'(t)\\rVert$, la regla de la cadena da

$$
\\frac{d\\mathbf{T}}{dt}=\\kappa v\\,\\mathbf{N},\\qquad
\\frac{d\\mathbf{N}}{dt}=v\\,(-\\kappa\\mathbf{T}+\\tau\\mathbf{B}),\\qquad
\\frac{d\\mathbf{B}}{dt}=-\\tau v\\,\\mathbf{N}.
$$

## 5. Planos del triedro

Sea $P_0=\\mathbf{r}(t_0)$ y $(\\mathbf{T}_0,\\mathbf{N}_0,\\mathbf{B}_0)$ el triedro en $P_0$. Si $X=(x,y,z)$ es un punto genérico, cada plano pasa por $P_0$ y tiene como vector normal al vector del triedro que no contiene:

| Plano | Vectores que contiene | Vector normal | Ecuación |
| --- | --- | --- | --- |
| Osculador | $\\mathbf{T}$, $\\mathbf{N}$ | $\\mathbf{B}$ | $(X-P_0)\\cdot\\mathbf{B}_0=0$ |
| Normal | $\\mathbf{N}$, $\\mathbf{B}$ | $\\mathbf{T}$ | $(X-P_0)\\cdot\\mathbf{T}_0=0$ |
| Rectificante | $\\mathbf{T}$, $\\mathbf{B}$ | $\\mathbf{N}$ | $(X-P_0)\\cdot\\mathbf{N}_0=0$ |

El plano osculador es el que mejor aproxima localmente a la curva; el plano normal es perpendicular a la recta tangente; el rectificante contiene a la tangente y a la binormal. Las rectas tangente, normal principal y binormal tienen direcciones $\\mathbf{T}$, $\\mathbf{N}$ y $\\mathbf{B}$, respectivamente: sus ecuaciones son $P_0+s\\mathbf{T}_0$, $P_0+s\\mathbf{N}_0$ y $P_0+s\\mathbf{B}_0$.

**Procedimiento con parámetro $t$.** (1) Calcular $\\mathbf{r}'$, $\\mathbf{r}''$ y $\\mathbf{r}'''$; (2) hallar $\\mathbf{r}'\\times\\mathbf{r}''$, su norma y $\\lVert\\mathbf{r}'\\rVert$; (3) calcular $\\mathbf{T}=\\mathbf{r}'/\\lVert\\mathbf{r}'\\rVert$ y $\\mathbf{B}=(\\mathbf{r}'\\times\\mathbf{r}'')/\\lVert\\mathbf{r}'\\times\\mathbf{r}''\\rVert$; (4) obtener $\\mathbf{N}=\\mathbf{B}\\times\\mathbf{T}$; (5) evaluar $\\kappa$ y $\\tau$ con las fórmulas correspondientes y sustituir en las ecuaciones de los planos pedidos.

## 6. Ejemplo resuelto: hélice circular

Sea $\\mathbf{r}(t)=\\langle 2\\cos t,\\ 2\\sin t,\\ t\\rangle$ en $t=0$.

**Datos.**

$$
\\mathbf{r}(0)=\\langle 2,0,0\\rangle,\\quad
\\mathbf{r}'(t)=\\langle -2\\sin t,2\\cos t,1\\rangle,\\quad
\\mathbf{r}'(0)=\\langle 0,2,1\\rangle,\\quad
\\lVert\\mathbf{r}'(0)\\rVert=\\sqrt5,
$$

$$
\\mathbf{r}''(t)=\\langle -2\\cos t,-2\\sin t,0\\rangle,\\quad
\\mathbf{r}''(0)=\\langle -2,0,0\\rangle,\\quad
\\mathbf{r}'''(0)=\\langle 0,-2,0\\rangle,
$$

$$
\\mathbf{r}'(0)\\times\\mathbf{r}''(0)=\\langle 0,-2,4\\rangle,\\qquad
\\lVert\\mathbf{r}'(0)\\times\\mathbf{r}''(0)\\rVert=\\sqrt{20}=2\\sqrt5.
$$

**Triedro.**

$$
\\mathbf{T}_0=\\left\\langle 0,\\frac{2}{\\sqrt5},\\frac{1}{\\sqrt5}\\right\\rangle,\\qquad
\\mathbf{B}_0=\\frac{\\langle 0,-2,4\\rangle}{2\\sqrt5}=\\left\\langle 0,-\\frac{1}{\\sqrt5},\\frac{2}{\\sqrt5}\\right\\rangle,
$$

$$
\\mathbf{N}_0=\\mathbf{B}_0\\times\\mathbf{T}_0=\\langle -1,0,0\\rangle.
$$

**Curvatura y torsión.**

$$
\\kappa=\\frac{2\\sqrt5}{(\\sqrt5)^3}=\\frac{2}{5},\\qquad
\\tau=\\frac{\\langle 0,-2,4\\rangle\\cdot\\langle 0,-2,0\\rangle}{20}=\\frac{4}{20}=\\frac15.
$$

Como comprobación, para la hélice general $\\langle a\\cos t,a\\sin t,bt\\rangle$ con $a>0$ se obtiene $\\kappa=a/(a^2+b^2)$ y $\\tau=b/(a^2+b^2)$; aquí $a=2$, $b=1$.

**Planos en $P_0=(2,0,0)$.** Sustituyendo en la tabla:

- Osculador: $-\\dfrac{y}{\\sqrt5}+\\dfrac{2z}{\\sqrt5}=0$, es decir, $y=2z$.
- Normal: $\\dfrac{2y}{\\sqrt5}+\\dfrac{z}{\\sqrt5}=0$, es decir, $2y+z=0$.
- Rectificante: $-(x-2)=0$, es decir, $x=2$.

**Segundo ejemplo (curvatura y torsión variables).** Para $\\mathbf{r}(t)=\\langle t,\\ t^2,\\ \\tfrac23 t^3\\rangle$ se tiene $\\mathbf{r}'=\\langle1,2t,2t^2\\rangle$, $\\lVert\\mathbf{r}'\\rVert=1+2t^2$, $\\mathbf{r}''=\\langle0,2,4t\\rangle$, $\\mathbf{r}'''=\\langle0,0,4\\rangle$ y $\\mathbf{r}'\\times\\mathbf{r}''=\\langle4t^2,-4t,2\\rangle$, con $\\lVert\\mathbf{r}'\\times\\mathbf{r}''\\rVert=2(1+2t^2)$. Por tanto,

$$
\\kappa(t)=\\tau(t)=\\frac{2}{(1+2t^2)^2}.
$$

En $t=0$: $\\kappa=\\tau=2$, $\\mathbf{T}=\\langle1,0,0\\rangle$, $\\mathbf{N}=\\langle0,1,0\\rangle$ y $\\mathbf{B}=\\langle0,0,1\\rangle$.

Otros controles rápidos: una circunferencia de radio $R$ tiene $\\kappa=1/R$ y $\\tau=0$; una recta tiene $\\kappa=0$; para $y=x^2$ en el origen, $\\kappa=2$ y el centro de curvatura es $(0,1/2)$.

## 7. Errores comunes

- Usar $\\mathbf{r}'$ o $\\mathbf{r}'\\times\\mathbf{r}''$ sin normalizar al calcular $\\mathbf{T}$ o $\\mathbf{B}$.
- Invertir el producto cruzado en $\\mathbf{B}$ (por ejemplo, $\\mathbf{N}\\times\\mathbf{T}$), lo que cambia la orientación del triedro.
- Aplicar las fórmulas de Frenet-Serret con $s$ cuando se deriva respecto de $t$, olvidando los factores $v=\\lVert\\mathbf{r}'\\rVert$.
- Calcular $\\mathbf{N}$ o $\\mathbf{B}$ en puntos con $\\mathbf{r}'\\times\\mathbf{r}''=\\mathbf{0}$ ($\\kappa=0$).
- Confundir $\\tau=0$ (curva plana) con $\\kappa=0$ (recta), o confundir los planos osculador, normal y rectificante.
- Mezclar convenciones de signo de la torsión dentro de un mismo ejercicio.

## 8. Conexión con computación y checklist

La curvatura y la torsión se usan en diseño de trayectorias, animación y gráficos por computadora, robótica, trazado de carreteras y vías, mecanizado CNC y modelado geométrico: controlan cuánto gira y cuánto se retuerce una curva en el espacio.

- [ ] Calculo $\\mathbf{T}$ y $\\mathbf{B}$ con parámetro arbitrario y $\\mathbf{N}=\\mathbf{B}\\times\\mathbf{T}$.
- [ ] Verifico que el triedro sea ortonormal y dextrógiro.
- [ ] Calculo $\\kappa$ y $\\tau$ con las fórmulas correspondientes y distingo sus unidades (longitud de arco frente a parámetro $t$).
- [ ] Escribo los tres planos del triedro a partir de sus vectores normales.
- [ ] Interpreto $\\kappa=0$ y $\\tau=0$ sin confundirlos.
`;export{e as default};