var e=`# Campos vectoriales, integrales de línea y de superficie\r
\r
> Guía de estudio elaborada a partir del temario de Cálculo Vectorial (periodo 202420, Intensivo Feb 2024). No sustituye los apuntes de clase ni las correcciones del docente.\r
\r
## 1. Campos vectoriales\r
\r
Un **campo vectorial** en $\\mathbb{R}^3$ es una función $\\mathbf{F}:D\\subseteq\\mathbb{R}^3\\to\\mathbb{R}^3$,\r
\r
$$\r
\\mathbf{F}(x,y,z)=P(x,y,z)\\mathbf{i}+Q(x,y,z)\\mathbf{j}+R(x,y,z)\\mathbf{k}\r
=\\langle P(x,y,z),\\,Q(x,y,z),\\,R(x,y,z)\\rangle,\r
$$\r
\r
donde $P,Q,R$ son funciones escalares (las componentes). En $\\mathbb{R}^2$ se escribe $\\mathbf{F}(x,y)=\\langle P(x,y),Q(x,y)\\rangle$. El campo es continuo o diferenciable si lo son sus componentes. Ejemplos: el campo de velocidades de un fluido, el campo gravitatorio o eléctrico, el campo radial $\\mathbf{F}=\\langle x,y,z\\rangle$, el campo de rotación $\\mathbf{F}(x,y)=\\langle -y,x\\rangle$ y todo campo gradiente $\\mathbf{F}=\\nabla f$. Las **líneas de campo** son curvas cuya tangente en cada punto es paralela a $\\mathbf{F}$; si $\\mathbf{r}(t)$ las recorre, $\\mathbf{r}'(t)$ es paralelo a $\\mathbf{F}(\\mathbf{r}(t))$.\r
\r
## 2. Integrales de línea\r
\r
Sea $C$ una curva suave a trozos parametrizada por $\\mathbf{r}(t)$, $a\\le t\\le b$.\r
\r
**Integral de línea de un campo escalar** (respecto a la longitud de arco):\r
\r
$$\r
\\int_C f\\,ds=\\int_a^b f(\\mathbf{r}(t))\\,\\lVert\\mathbf{r}'(t)\\rVert\\,dt.\r
$$\r
\r
No depende de la orientación de $C$. Si $f=1$ da la longitud de la curva; si $f$ es una densidad lineal, da la masa del alambre. Por ejemplo, en el segmento de $(0,0)$ a $(1,2)$, $\\mathbf{r}(t)=\\langle t,2t\\rangle$, $0\\le t\\le1$, $ds=\\sqrt5\\,dt$, y $\\int_C(x+y)\\,ds=\\int_0^1 3t\\sqrt5\\,dt=\\frac{3\\sqrt5}{2}$.\r
\r
**Integral de línea de un campo vectorial** (trabajo o circulación):\r
\r
$$\r
\\int_C\\mathbf{F}\\cdot d\\mathbf{r}\r
=\\int_a^b\\mathbf{F}(\\mathbf{r}(t))\\cdot\\mathbf{r}'(t)\\,dt\r
=\\int_C P\\,dx+Q\\,dy+R\\,dz.\r
$$\r
\r
Aquí la **orientación sí importa**: si $C^-$ es $C$ recorrida en sentido contrario, $\\int_{C^-}\\mathbf{F}\\cdot d\\mathbf{r}=-\\int_C\\mathbf{F}\\cdot d\\mathbf{r}$. Si $C$ se compone de curvas concatenadas, la integral es la suma. Interpretación física: trabajo realizado por la fuerza $\\mathbf{F}$ a lo largo de $C$. Para una curva cerrada se usa $\\oint_C$.\r
\r
**Ejemplo (dependencia del camino).** Para $\\mathbf{F}(x,y)=\\langle x^2,xy\\rangle$ de $(0,0)$ a $(1,2)$:\r
\r
- Segmento recto $C_1$: $\\mathbf{r}(t)=\\langle t,2t\\rangle$, $0\\le t\\le1$, $\\mathbf{r}'=\\langle1,2\\rangle$, $\\mathbf{F}(\\mathbf{r}(t))=\\langle t^2,2t^2\\rangle$:\r
$$\r
\\int_{C_1}\\mathbf{F}\\cdot d\\mathbf{r}=\\int_0^1(t^2+4t^2)\\,dt=\\int_0^1 5t^2\\,dt=\\frac53.\r
$$\r
- Camino quebrado $C_2$: de $(0,0)$ a $(1,0)$ y luego a $(1,2)$. En el primer tramo $y=0$, $dy=0$: $\\int_0^1 x^2\\,dx=\\frac13$. En el segundo $x=1$, $dx=0$: $\\int_0^2 y\\,dy=2$. Total: $\\frac13+2=\\frac73$.\r
\r
Los resultados difieren aunque los extremos son los mismos: la integral depende del camino.\r
\r
**Circulación.** Para $\\mathbf{F}(x,y)=\\langle -y,x\\rangle$ sobre la circunferencia unitaria recorrida en sentido antihorario, $\\mathbf{r}(t)=\\langle\\cos t,\\sin t\\rangle$, $0\\le t\\le2\\pi$:\r
\r
$$\r
\\oint_C\\mathbf{F}\\cdot d\\mathbf{r}\r
=\\int_0^{2\\pi}\\left[(-\\sin t)(-\\sin t)+(\\cos t)(\\cos t)\\right]dt\r
=\\int_0^{2\\pi}dt=2\\pi.\r
$$\r
\r
## 3. Campos conservativos y función potencial\r
\r
Un campo $\\mathbf{F}$ es **conservativo** en una región $D$ si existe una función escalar diferenciable $f$ (el **potencial**) tal que\r
\r
$$\r
\\mathbf{F}=\\nabla f\\quad\\text{en }D.\r
$$\r
\r
Son equivalentes: (i) $\\mathbf{F}$ es conservativo; (ii) $\\int_C\\mathbf{F}\\cdot d\\mathbf{r}$ es independiente del camino en $D$; (iii) $\\oint_C\\mathbf{F}\\cdot d\\mathbf{r}=0$ para toda curva cerrada $C$ en $D$ (bajo hipótesis adecuadas sobre $D$). La razón es el **teorema fundamental para integrales de línea**: si $\\mathbf{F}=\\nabla f$ y $C$ va de $A$ a $B$, entonces\r
\r
$$\r
\\int_C\\mathbf{F}\\cdot d\\mathbf{r}=f(B)-f(A).\r
$$\r
\r
**Criterio de conservatividad.**\r
\r
- En $\\mathbb{R}^2$, con $D$ simplemente conexo (sin agujeros): $\\mathbf{F}=\\langle P,Q\\rangle$ es conservativo si y solo si $\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}$.\r
- En $\\mathbb{R}^3$, con $D$ simplemente conexo: $\\mathbf{F}$ es conservativo si y solo si $\\nabla\\times\\mathbf{F}=\\mathbf{0}$, es decir,\r
$$\r
\\frac{\\partial R}{\\partial y}=\\frac{\\partial Q}{\\partial z},\\qquad\r
\\frac{\\partial P}{\\partial z}=\\frac{\\partial R}{\\partial x},\\qquad\r
\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}.\r
$$\r
\r
La hipótesis de dominio simplemente conexo es esencial. El campo $\\mathbf{F}=\\left\\langle\\dfrac{-y}{x^2+y^2},\\dfrac{x}{x^2+y^2}\\right\\rangle$ cumple $\\partial Q/\\partial x=\\partial P/\\partial y$ en $\\mathbb{R}^2\\setminus\\{(0,0)\\}$, pero su circulación alrededor de la circunferencia unitaria es $2\\pi\\ne0$; su dominio tiene un agujero, por lo que no es conservativo. En el ejemplo de la sección 2, $\\mathbf{F}=\\langle x^2,xy\\rangle$ tiene $Q_x=y\\ne0=P_y$, coherente con los valores distintos $\\frac53$ y $\\frac73$.\r
\r
**Cómo hallar el potencial.**\r
\r
1. Verificar la condición de conservatividad en un dominio simplemente conexo.\r
2. Integrar $f_x=P$ respecto de $x$, añadiendo una «constante» $g(y,z)$: $f=\\int P\\,dx+g(y,z)$.\r
3. Derivar respecto de $y$ y de $z$, comparar con $Q$ y $R$ y determinar $g(y,z)$.\r
4. Comprobar que $\\nabla f=\\mathbf{F}$ y añadir una constante arbitraria.\r
\r
**Ejemplos.** (a) $\\mathbf{F}=\\langle 2xy+3,\\ x^2-4y\\rangle$: se cumple $Q_x=2x=P_y$. De $f_x=2xy+3$ se obtiene $f=x^2y+3x+g(y)$; entonces $f_y=x^2+g'(y)=x^2-4y$, luego $g'(y)=-4y$ y $f=x^2y+3x-2y^2+C$. (b) $\\mathbf{F}=\\langle yz+2x,\\ xz,\\ xy\\rangle$: $\\nabla\\times\\mathbf{F}=\\mathbf{0}$ y $f=xyz+x^2+C$, pues $\\nabla f=\\langle yz+2x,xz,xy\\rangle$. Con el potencial, cualquier integral de línea se reduce a evaluar $f(B)-f(A)$.\r
\r
## 4. Integral de superficie\r
\r
Sea $S$ una superficie suave a trozos en $\\mathbb{R}^3$.\r
\r
**Integral de superficie de un campo escalar** (área si $f=1$). Si $S$ está parametrizada por $\\mathbf{r}(u,v)$, $(u,v)\\in D$, con $\\mathbf{r}_u\\times\\mathbf{r}_v\\ne\\mathbf{0}$:\r
\r
$$\r
\\iint_S f\\,dS=\\iint_D f(\\mathbf{r}(u,v))\\,\\lVert\\mathbf{r}_u\\times\\mathbf{r}_v\\rVert\\,du\\,dv.\r
$$\r
\r
Si $S$ es la gráfica $z=g(x,y)$ sobre $D$, entonces $dS=\\sqrt{1+g_x^2+g_y^2}\\,dA$. Esta integral no requiere orientación.\r
\r
**Integral de superficie de un campo vectorial (flujo).** Requiere elegir una orientación de $S$. Con la orientación inducida por $\\mathbf{r}_u\\times\\mathbf{r}_v$:\r
\r
$$\r
\\iint_S\\mathbf{F}\\cdot d\\mathbf{S}\r
=\\iint_S\\mathbf{F}\\cdot\\mathbf{n}\\,dS\r
=\\iint_D\\mathbf{F}(\\mathbf{r}(u,v))\\cdot\\left(\\mathbf{r}_u\\times\\mathbf{r}_v\\right)du\\,dv.\r
$$\r
\r
Invertir la orientación cambia el signo. En una superficie cerrada se toma por convención la normal **exterior** como positiva. Si $S$ es la gráfica $z=f(x,y)$ con orientación **hacia arriba**, entonces\r
\r
$$\r
d\\mathbf{S}=\\langle -f_x,-f_y,1\\rangle\\,dx\\,dy;\r
$$\r
\r
con orientación hacia abajo se usa el vector opuesto. El flujo de un campo de velocidades representa el volumen de fluido que atraviesa $S$ por unidad de tiempo.\r
\r
**Ejemplo.** Flujo de $\\mathbf{F}(x,y,z)=\\langle0,0,z\\rangle$ a través del paraboloide $S:\\ z=1-x^2-y^2$, $x^2+y^2\\le1$, con orientación hacia arriba. Aquí $f_x=-2x$, $f_y=-2y$, luego $d\\mathbf{S}=\\langle2x,2y,1\\rangle\\,dA$ y $\\mathbf{F}\\cdot d\\mathbf{S}=z\\,dA=(1-x^2-y^2)\\,dA$:\r
\r
$$\r
\\iint_S\\mathbf{F}\\cdot d\\mathbf{S}\r
=\\iint_D(1-x^2-y^2)\\,dA\r
=\\int_0^{2\\pi}\\int_0^1(1-r^2)\\,r\\,dr\\,d\\theta\r
=2\\pi\\left(\\frac12-\\frac14\\right)=\\frac{\\pi}{2}.\r
$$\r
\r
Con orientación hacia abajo el flujo sería $-\\pi/2$.\r
\r
## 5. Relación con el Parcial 4\r
\r
Según la hoja de planificación, el **Parcial 4** corresponde a Campos Vectoriales y Teoremas. Esta guía (campos vectoriales, integrales de línea, campos conservativos e integrales de superficie) y la guía de los teoremas de Green, Stokes y Gauss cubren ese bloque. Allí se estudia cómo los teoremas relacionan estas integrales con integrales dobles y triples.\r
\r
## 6. Errores comunes\r
\r
- Olvidar el signo al invertir la orientación en una integral de línea o en un flujo.\r
- Confundir $\\int_C f\\,ds$ (escala de longitud, no cambia de signo al invertir el recorrido) con $\\int_C\\mathbf{F}\\cdot d\\mathbf{r}$ (cambia de signo).\r
- Aplicar $Q_x=P_y$ o $\\nabla\\times\\mathbf{F}=\\mathbf{0}$ en dominios con agujeros y concluir conservatividad sin comprobar la circulación.\r
- Invertir el orden en el teorema fundamental: el resultado es $f(B)-f(A)$, no $f(A)-f(B)$, y hay que verificar el potencial derivándolo.\r
- En flujo, usar un vector normal unitario sin multiplicar por el elemento de área, o confundir $dS$ (escalar) con $d\\mathbf{S}$ (vectorial).\r
- Elegir la orientación incorrecta en una gráfica («hacia arriba» frente a «hacia abajo») o no parametrizar correctamente superficies que no son gráficas.\r
\r
## 7. Conexión con computación y checklist\r
\r
Los campos vectoriales y el flujo aparecen en simulación de fluidos, electromagnetismo, motores físicos y gráficos por computadora (normales, iluminación y transporte). Los campos conservativos permiten sustituir costosas integrales de camino por diferencias de potencial.\r
\r
- [ ] Identifico componentes, dominio y líneas de campo de un campo vectorial.\r
- [ ] Calculo integrales de línea de campos escalares y vectoriales, respetando la orientación.\r
- [ ] Compruebo si un campo es conservativo, hallo el potencial y uso $f(B)-f(A)$.\r
- [ ] Distingo integral de superficie de campo escalar y flujo, y elijo la orientación correcta.\r
- [ ] Calculo flujos sobre gráficas usando $d\\mathbf{S}=\\langle-f_x,-f_y,1\\rangle\\,dx\\,dy$.\r
`;export{e as default};