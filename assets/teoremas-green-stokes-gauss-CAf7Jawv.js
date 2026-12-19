var e=`# Teoremas de Green, Stokes y Gauss

> Guía de estudio elaborada a partir del temario de Cálculo Vectorial (periodo 202420, Intensivo Feb 2024). No sustituye los apuntes de clase ni las correcciones del docente.

## 1. Alcance según la planificación

En la hoja de planificación, la semana 5 distribuye estos contenidos así: **Teorema de Green** (lunes), **Teorema de Stokes** (martes) y **Teorema de Gauss** (miércoles). Junto a este último aparece una **anotación manuscrita «No va»**, que lo excluye del curso o de la evaluación según la planificación (la hoja no aclara si el ajuste es solo de esa sección o de toda la cátedra); conviene confirmarlo con el docente o con las correcciones de clase. Se incluye aquí por completitud y porque cierra la relación entre los tres teoremas. El **Parcial 4** (viernes de esa semana) corresponde a Campos Vectoriales y Teoremas.

Los tres resultados tienen la misma estructura: relacionan una integral sobre el **borde** de un objeto con una integral de una **derivada** (rotor o divergencia) sobre el objeto completo.

## 2. Teorema de Green

**Enunciado.** Sea $C$ una curva cerrada simple, suave a trozos, orientada positivamente (sentido antihorario), y sea $D$ la región que encierra. Si $P$ y $Q$ tienen derivadas parciales continuas en una región abierta que contiene a $D$, entonces

$$
\\oint_C\\left(P\\,dx+Q\\,dy\\right)
=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dA.
$$

**Hipótesis y orientación.** $C$ debe ser cerrada, simple (sin autointersecciones) y suave a trozos; la orientación positiva deja a $D$ a la izquierda al recorrer $C$ (antihoraria). Si $D$ tiene agujeros, se aplica el teorema a cada componente de la frontera: la exterior en sentido antihorario y las interiores en sentido horario. Con orientación horaria, la integral de línea cambia de signo respecto de la fórmula anterior.

**Aplicaciones.** Convierte integrales de línea en dobles y viceversa. Para una curva positivamente orientada, el área de $D$ se obtiene como

$$
A(D)=\\oint_C x\\,dy=-\\oint_C y\\,dx=\\frac12\\oint_C\\left(x\\,dy-y\\,dx\\right).
$$

También da la interpretación planar del rotor: la circulación de $\\mathbf{F}=\\langle P,Q\\rangle$ alrededor de $C$ es la integral doble de $Q_x-P_y$ sobre $D$.

**Ejemplo (área de una elipse).** Para $x=a\\cos t$, $y=b\\sin t$, $0\\le t\\le2\\pi$ (antihorario):

$$
A=\\frac12\\int_0^{2\\pi}\\left[(a\\cos t)(b\\cos t)-(b\\sin t)(-a\\sin t)\\right]dt
=\\frac{ab}{2}\\int_0^{2\\pi}dt=\\pi ab.
$$

**Ejemplo (cálculo de una integral de línea).** Para $\\oint_C(3y\\,dx+2x\\,dy)$ con $C$ la circunferencia unitaria antihoraria: $P=3y$, $Q=2x$, $Q_x-P_y=2-3=-1$, luego

$$
\\oint_C(3y\\,dx+2x\\,dy)=\\iint_D(-1)\\,dA=-\\pi.
$$

## 3. Teorema de Stokes

**Enunciado.** Sea $S$ una superficie orientada, suave a trozos, con vector normal unitario $\\mathbf{n}$, y sea $C=\\partial S$ su frontera, orientada positivamente respecto de $\\mathbf{n}$ (regla de la mano derecha: si los dedos giran según $C$, el pulgar apunta hacia $\\mathbf{n}$). Si $\\mathbf{F}=\\langle P,Q,R\\rangle$ tiene derivadas parciales continuas en una región abierta que contiene a $S$, entonces

$$
\\oint_C\\mathbf{F}\\cdot d\\mathbf{r}
=\\iint_S\\left(\\nabla\\times\\mathbf{F}\\right)\\cdot\\mathbf{n}\\,dS
=\\iint_S\\left(\\nabla\\times\\mathbf{F}\\right)\\cdot d\\mathbf{S}.
$$

El **rotor** (curl) de $\\mathbf{F}$ es

$$
\\nabla\\times\\mathbf{F}
=\\begin{vmatrix}
\\mathbf{i} & \\mathbf{j} & \\mathbf{k}\\\\
\\dfrac{\\partial}{\\partial x} & \\dfrac{\\partial}{\\partial y} & \\dfrac{\\partial}{\\partial z}\\\\
P & Q & R
\\end{vmatrix}
=\\left\\langle
\\frac{\\partial R}{\\partial y}-\\frac{\\partial Q}{\\partial z},\\
\\frac{\\partial P}{\\partial z}-\\frac{\\partial R}{\\partial x},\\
\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}
\\right\\rangle,
$$

donde el determinante es una regla mnemotécnica que se desarrolla por la primera fila.

**Hipótesis y consecuencias.** $S$ debe ser orientable, suave a trozos y con frontera $C$; la orientación de $C$ y la de $\\mathbf{n}$ deben ser compatibles. El rotor mide la circulación local por unidad de área. Si $S$ es cerrada (sin frontera), el flujo del rotor es $0$. Si dos superficies tienen la misma frontera $C$ y orientaciones compatibles, los flujos de $\\nabla\\times\\mathbf{F}$ a través de ambas coinciden. El teorema de Green es el caso particular en que $S$ es una región plana $D$ en el plano $xy$ con $\\mathbf{n}=\\mathbf{k}$ y $C$ recorrida en sentido antihorario visto desde $+z$: entonces $(\\nabla\\times\\mathbf{F})\\cdot\\mathbf{k}=Q_x-P_y$.

**Ejemplo.** Verificar Stokes para $\\mathbf{F}(x,y,z)=\\langle z,x,y\\rangle$ y la superficie $S$ del paraboloide $z=1-x^2-y^2$, $z\\ge0$, orientada hacia arriba. Su frontera es la circunferencia unitaria en $z=0$, recorrida en sentido antihorario vista desde arriba.

- Rotor: $\\nabla\\times\\mathbf{F}=\\langle 1-0,\\,1-0,\\,1-0\\rangle=\\langle1,1,1\\rangle$.
- Flujo del rotor: con $d\\mathbf{S}=\\langle2x,2y,1\\rangle\\,dA$ y $D$ el disco unitario,
$$
\\iint_S(\\nabla\\times\\mathbf{F})\\cdot d\\mathbf{S}
=\\iint_D(2x+2y+1)\\,dA=0+0+\\pi=\\pi.
$$
- Integral de línea: $\\mathbf{r}(t)=\\langle\\cos t,\\sin t,0\\rangle$, $0\\le t\\le2\\pi$, $\\mathbf{F}(\\mathbf{r}(t))=\\langle0,\\cos t,\\sin t\\rangle$, $\\mathbf{r}'(t)=\\langle-\\sin t,\\cos t,0\\rangle$, luego $\\mathbf{F}\\cdot\\mathbf{r}'=\\cos^2t$ y
$$
\\oint_C\\mathbf{F}\\cdot d\\mathbf{r}=\\int_0^{2\\pi}\\cos^2t\\,dt=\\pi.
$$

Ambos miembros valen $\\pi$.

## 4. Teorema de Gauss (divergencia)

> **Nota:** en la hoja de planificación, el bloque del Teorema de Gauss aparece marcado a mano como **«No va»**, por lo que queda excluido del curso o de la evaluación según esa anotación. Se desarrolla a continuación por completitud y para entender la relación con Green y Stokes.

**Enunciado.** Sea $E$ un sólido acotado cuya frontera $S=\\partial E$ es una superficie cerrada, suave a trozos, orientada con normal exterior. Si $\\mathbf{F}=\\langle P,Q,R\\rangle$ tiene derivadas parciales continuas en una región abierta que contiene a $E$, entonces

$$
\\iint_S\\mathbf{F}\\cdot d\\mathbf{S}=\\iiint_E\\nabla\\cdot\\mathbf{F}\\,dV,
\\qquad
\\nabla\\cdot\\mathbf{F}=\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}+\\frac{\\partial R}{\\partial z}.
$$

**Hipótesis y observaciones.** La superficie debe ser cerrada y la normal exterior define la orientación positiva. La **divergencia** mide el flujo neto saliente por unidad de volumen (densidad de fuentes o sumideros). El teorema falla si $\\mathbf{F}$ tiene una singularidad dentro de $E$; en tal caso se rodea la singularidad con una superficie auxiliar y se aplica el teorema a la región comprendida entre ambas. Para calcular el flujo por una superficie abierta, se la cierra con tapas auxiliares y se resta el flujo de las tapas.

**Ejemplos.**

- $\\mathbf{F}=\\langle x,y,z\\rangle$ a través de la esfera de radio $R$ con normal exterior: $\\nabla\\cdot\\mathbf{F}=3$ y el volumen es $\\frac43\\pi R^3$, luego el flujo es $3\\cdot\\frac43\\pi R^3=4\\pi R^3$ (para $R=2$, $32\\pi$).
- $\\mathbf{F}=\\langle x^2,y^2,z^2\\rangle$ a través de la frontera del cubo $[0,1]^3$: $\\nabla\\cdot\\mathbf{F}=2(x+y+z)$ y
$$
\\iiint_E 2(x+y+z)\\,dV=2\\left(\\frac12+\\frac12+\\frac12\\right)=3.
$$
Comprobación directa por caras: solo las caras $x=1$, $y=1$ y $z=1$ aportan flujo ($1$ cada una), total $3$.

## 5. Comparación y errores comunes

| Teorema | Integral de frontera | Integral sobre la región o superficie | Orientación |
| --- | --- | --- | --- |
| Green | $\\oint_C(P\\,dx+Q\\,dy)$ | $\\iint_D(Q_x-P_y)\\,dA$ | $C$ antihoraria |
| Stokes | $\\oint_C\\mathbf{F}\\cdot d\\mathbf{r}$ | $\\iint_S(\\nabla\\times\\mathbf{F})\\cdot d\\mathbf{S}$ | Mano derecha entre $\\mathbf{n}$ y $C$ |
| Gauss | $\\iint_S\\mathbf{F}\\cdot d\\mathbf{S}$ | $\\iiint_E\\nabla\\cdot\\mathbf{F}\\,dV$ | Normal exterior en superficie cerrada |

- Invertir la orientación de la curva, de la normal o del recorrido de la frontera en Stokes.
- Aplicar Green a una curva abierta o autointersectante, u olvidar recorrer en sentido horario las fronteras interiores de una región con agujeros.
- Errores de signo al desarrollar el rotor, o confundir rotor ($\\nabla\\times\\mathbf{F}$, vector) con divergencia ($\\nabla\\cdot\\mathbf{F}$, escalar).
- Usar Stokes para calcular el flujo de $\\mathbf{F}$ (debe ser el flujo de $\\nabla\\times\\mathbf{F}$) o usar Gauss en una superficie abierta.
- Ignorar singularidades del campo dentro de la región o del sólido.
- Elegir una orientación incompatible: por ejemplo, normal hacia arriba en una gráfica exige frontera antihoraria vista desde arriba.

## 6. Conexión con computación y checklist

Estos teoremas son la base de métodos numéricos en electromagnetismo (ecuaciones de Maxwell), dinámica de fluidos (vorticidad y conservación), gráficos por computadora y métodos de volúmenes finitos. En geometría computacional, la versión discreta del teorema de Green para polígonos es la fórmula del área a partir de los vértices (conocida como fórmula *shoelace* o del cordón).

- [ ] Enuncio cada teorema con sus hipótesis y su orientación.
- [ ] Calculo áreas con la fórmula de Green y verifico integrales de línea pasando a integrales dobles.
- [ ] Calculo rotores y aplico Stokes eligiendo la orientación compatible entre superficie y frontera.
- [ ] Calculo divergencias y aplico Gauss en superficies cerradas con normal exterior.
- [ ] Reconozco cuándo el Teorema de Gauss no es aplicable (superficie abierta o singularidades) y cómo rodearlas.
- [ ] Recuerdo que la anotación manuscrita «No va» de la planificación deja fuera al Teorema de Gauss del curso o de la evaluación.
`;export{e as default};