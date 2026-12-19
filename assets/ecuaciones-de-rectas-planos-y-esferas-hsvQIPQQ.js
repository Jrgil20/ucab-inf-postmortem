var e=`# Ecuaciones de rectas, planos y esferas

> Guía de estudio elaborada a partir del temario del cuaderno (periodo 202415, 2024). No sustituye los apuntes de clase ni las correcciones del docente.

## 1. Rectas en $\\mathbb{R}^3$

Una recta queda determinada por un punto $P_0=(x_0,y_0,z_0)$ y un vector director $d=(d_1,d_2,d_3)\\ne 0$ (también por dos puntos $P$ y $Q$, tomando $d=Q-P$). Si $r=(x,y,z)$ es el vector de posición de un punto genérico, la **ecuación vectorial** es

$$
r(t)=P_0+td,\\qquad t\\in\\mathbb{R},
$$

es decir, $(x,y,z)=(x_0,y_0,z_0)+t(d_1,d_2,d_3)$. Al separar componentes se obtienen las **ecuaciones paramétricas**:

$$
x=x_0+td_1,\\qquad y=y_0+td_2,\\qquad z=z_0+td_3.
$$

Si todas las componentes de $d$ son no nulas, eliminando $t$ se obtiene la **ecuación cartesiana** (o forma simétrica):

$$
\\frac{x-x_0}{d_1}=\\frac{y-y_0}{d_2}=\\frac{z-z_0}{d_3}.
$$

Si alguna componente $d_i$ es cero, no se divide entre ella: se escribe $x_i=x_{0i}$ y se mantienen las proporciones de las componentes no nulas. El segmento entre $P_0$ y $P_0+d$ corresponde a $t\\in[0,1]$.

**Posiciones relativas de dos rectas.** Sean $r_1(t)=P_1+td_1$ y $r_2(s)=P_2+sd_2$. Si $d_1\\times d_2=0$, las rectas son paralelas o coincidentes; son coincidentes si $P_2$ pertenece a $r_1$. Si $d_1\\times d_2\\ne 0$, se plantea $P_1+td_1=P_2+sd_2$: si el sistema en $t,s$ tiene solución, las rectas se cortan en un punto; si no tiene solución, son **alabeadas** (no paralelas y sin intersección), situación exclusiva de $\\mathbb{R}^3$. El ángulo agudo entre dos rectas se obtiene de

$$
\\cos\\theta=\\frac{|d_1\\cdot d_2|}{\\|d_1\\|\\,\\|d_2\\|},\\qquad 0\\le\\theta\\le\\frac{\\pi}{2}.
$$

## 2. Planos en $\\mathbb{R}^3$

Un plano queda determinado por un punto $P_0=(x_0,y_0,z_0)$ y un vector normal $n=(a,b,c)\\ne 0$. La **ecuación vectorial** es

$$
n\\cdot(r-P_0)=0,
$$

pues los vectores del plano son ortogonales a $n$. Desarrollando,

$$
a(x-x_0)+b(y-y_0)+c(z-z_0)=0
\\quad\\Longleftrightarrow\\quad
ax+by+cz=d,\\qquad d=ax_0+by_0+cz_0.
$$

La ecuación $ax+by+cz=d$ es la **ecuación general o cartesiana** del plano; $(a,b,c)$ es un vector normal. Si se conocen tres puntos no colineales $P,Q,R$, se toma

$$
n=(Q-P)\\times(R-P)
$$

y se escribe $n\\cdot(r-P)=0$. También existe una **ecuación paramétrica** $r(s,t)=P_0+s\\,u_1+t\\,u_2$ con $u_1,u_2$ linealmente independientes; en ese caso $n=u_1\\times u_2$.

**Posiciones relativas y ángulos.**

- Recta $P_0+td$ y plano $n\\cdot(r-P)=0$: si $n\\cdot d=0$, la recta es paralela al plano (o está contenida en él si $P_0$ satisface la ecuación); si $n\\cdot d\\ne 0$, se cortan en un único punto, con $t=\\dfrac{n\\cdot(P-P_0)}{n\\cdot d}$.
- Dos planos $n_1\\cdot(r-P_1)=0$ y $n_2\\cdot(r-P_2)=0$: si $n_1\\times n_2=0$ son paralelos (o coincidentes si comparten un punto); si $n_1\\times n_2\\ne 0$, se cortan en una recta con vector director $d=n_1\\times n_2$.
- Ángulo entre planos (agudo): $\\cos\\theta=\\dfrac{|n_1\\cdot n_2|}{\\|n_1\\|\\,\\|n_2\\|}$. Ángulo entre recta y plano: $\\sin\\varphi=\\dfrac{|n\\cdot d|}{\\|n\\|\\,\\|d\\|}$, con $0\\le\\varphi\\le\\pi/2$.
- Distancia entre dos puntos $P$ y $Q$: $D=\\|Q-P\\|$.
- Distancia de un punto $Q$ al plano $n\\cdot(r-P_0)=0$: $D=\\dfrac{|n\\cdot(Q-P_0)|}{\\|n\\|}$.
- Distancia de un punto $Q$ a la recta $P_0+td$: $D=\\dfrac{\\|(Q-P_0)\\times d\\|}{\\|d\\|}$.
- Distancia entre dos rectas alabeadas $P_1+td_1$ y $P_2+sd_2$: $D=\\dfrac{|(P_2-P_1)\\cdot(d_1\\times d_2)|}{\\|d_1\\times d_2\\|}$.

## 3. Esferas

La **superficie esférica** de centro $C=(h,k,\\ell)$ y radio $R>0$ es el conjunto de puntos $P=(x,y,z)$ que cumplen $\\|P-C\\|=R$:

$$
(x-h)^2+(y-k)^2+(z-\\ell)^2=R^2
\\quad\\Longleftrightarrow\\quad
\\|r-c\\|^2=R^2.
$$

La desigualdad $\\le R^2$ describe la bola sólida (esfera cerrada) en sentido geométrico. Desarrollando la ecuación y agrupando términos se obtiene la **forma general**

$$
x^2+y^2+z^2+Dx+Ey+Fz+G=0.
$$

Completando cuadrados:

$$
\\left(x+\\frac D2\\right)^2+\\left(y+\\frac E2\\right)^2+\\left(z+\\frac F2\\right)^2
=\\frac{D^2+E^2+F^2}{4}-G.
$$

El centro es $C=\\left(-\\frac D2,-\\frac E2,-\\frac F2\\right)$ y el radio al cuadrado es $R^2=\\frac{D^2+E^2+F^2}{4}-G$. Si $R^2>0$ hay una esfera real; si $R^2=0$, un solo punto; si $R^2<0$, no hay puntos reales. Si el coeficiente común de $x^2,y^2,z^2$ no es $1$, primero se divide toda la ecuación entre él.

**Intersecciones.** Un plano que dista $\\delta$ del centro corta a la esfera en una circunferencia de radio $\\sqrt{R^2-\\delta^2}$ si $\\delta<R$, es tangente (un punto) si $\\delta=R$ y no la corta si $\\delta>R$. El plano tangente a la esfera en un punto $P$ tiene normal $P-C$:

$$
(P-C)\\cdot(r-P)=0.
$$

Para intersectar una recta $r(t)=P_0+td$ con la esfera se sustituye en $\\|r-C\\|^2=R^2$; se obtiene una ecuación cuadrática en $t$: discriminante positivo da dos puntos de corte, cero da tangencia y negativo, ningún punto real.

## 4. Ejemplos resueltos

**Ejemplo 1 (recta por dos puntos).** Para $P=(1,2,-1)$ y $Q=(3,0,2)$, el vector director es $d=Q-P=(2,-2,3)$. La recta es

$$
(x,y,z)=(1,2,-1)+t(2,-2,3),\\qquad
\\begin{cases}
x=1+2t,\\\\
y=2-2t,\\\\
z=-1+3t,
\\end{cases}
$$

y su forma simétrica es $\\dfrac{x-1}{2}=\\dfrac{y-2}{-2}=\\dfrac{z+1}{3}$. Con $t=1$ se obtiene $Q=(3,0,2)$.

**Ejemplo 2 (plano por tres puntos).** Sean $P=(1,0,2)$, $Q=(2,1,1)$ y $R=(0,2,1)$. Entonces

$$
Q-P=(1,1,-1),\\qquad R-P=(-1,2,-1),
$$

$$
n=(Q-P)\\times(R-P)
=\\bigl(1\\cdot(-1)-(-1)\\cdot2,\\ (-1)(-1)-1(-1),\\ 1\\cdot2-1(-1)\\bigr)
=(1,2,3).
$$

El plano es $1(x-1)+2(y-0)+3(z-2)=0$, es decir,

$$
x+2y+3z=7.
$$

Se verifica que $P$, $Q$ y $R$ satisfacen la ecuación: $1+0+6=7$, $2+2+3=7$ y $0+4+3=7$.

**Ejemplo 3 (intersección de recta y plano).** Con la recta del ejemplo 1 y el plano del ejemplo 2, sustituimos en $x+2y+3z=7$:

$$
(1+2t)+2(2-2t)+3(-1+3t)=7
\\Longrightarrow 2+7t=7
\\Longrightarrow t=\\frac57.
$$

El punto de intersección es $(17/7,\\ 4/7,\\ 8/7)$; en efecto, $\\frac{17}{7}+2\\cdot\\frac47+3\\cdot\\frac87=\\frac{49}{7}=7$.

**Ejemplo 4 (esfera).** Para

$$
x^2+y^2+z^2-2x+4y-6z+5=0
$$

completamos cuadrados:

$$
(x-1)^2-1+(y+2)^2-4+(z-3)^2-9+5=0
\\Longrightarrow
(x-1)^2+(y+2)^2+(z-3)^2=9.
$$

El centro es $C=(1,-2,3)$ y el radio $R=3$. El punto $P=(1,-2,6)$ pertenece a la esfera, pues $(P-C)=(0,0,3)$ tiene norma $3$; el plano tangente en $P$ es $0(x-1)+0(y+2)+3(z-6)=0$, es decir, $z=6$. El plano $z=3$ pasa por el centro y corta la esfera en la circunferencia $(x-1)^2+(y+2)^2=9$, $z=3$, de radio $3$.

## 5. Errores comunes

- Confundir el punto $P_0$ con el vector director $d$ o usar $d=0$; una recta requiere una dirección no nula.
- Escribir la forma simétrica dividiendo entre una componente nula de $d$; en ese caso se escribe la coordenada constante por separado.
- Usar como normal de un plano un vector paralelo al plano en lugar de perpendicular, u olvidar que $n$ se obtiene con el producto cruz de dos vectores no paralelos del plano.
- Intentar determinar un plano con tres puntos colineales: el producto cruz da $0$ y el plano no es único.
- En la intersección recta–plano, sustituir mal el parámetro o no comprobar el punto obtenido en ambas ecuaciones.
- Completar cuadrados con errores de signo, no dividir entre el coeficiente común de $x^2,y^2,z^2$ o confundir $R$ con $R^2$; si $R^2<0$ no hay esfera real y si $R^2=0$ se reduce a un punto.
- En ángulos, omitir el valor absoluto y reportar un ángulo obtuso, o usar $\\cos$ en lugar de $\\sin$ para el ángulo entre recta y plano.
- Olvidar que en $\\mathbb{R}^3$ dos rectas no paralelas pueden ser alabeadas y no cortarse.

## 6. Conexión con computación y checklist

La intersección recta–plano y recta–esfera es el núcleo del **ray tracing**: cada rayo es $r(t)=o+td$, se intersecta con planos mediante una ecuación lineal en $t$ y con esferas mediante una cuadrática. Los motores gráficos usan además normales para iluminación y colisiones, y las distancias para selección de objetos y robótica.

- [ ] Escribo una recta en forma vectorial, paramétrica y cartesiana, manejando componentes nulas de $d$.
- [ ] Obtengo la ecuación de un plano a partir de un punto y una normal o de tres puntos no colineales.
- [ ] Clasifico posiciones relativas de rectas, rectas y planos, y pares de planos.
- [ ] Calculo ángulos y distancias entre puntos, rectas y planos.
- [ ] Obtengo centro y radio de una esfera completando cuadrados y resuelvo intersecciones con rectas y planos.
`;export{e as default};