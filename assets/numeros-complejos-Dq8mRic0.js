var e=`# Números complejos

> Guía de estudio elaborada a partir del temario del cuaderno (periodo 202415, 2024). No sustituye los apuntes de clase ni las correcciones del docente.

## 1. Definición, operaciones y propiedades

El conjunto de los números complejos se define como

$$
\\mathbb{C}=\\{z=a+bi:\\ a,b\\in\\mathbb{R}\\},
$$

donde $i$ es la unidad imaginaria, con $i^2=-1$. La expresión $a+bi$ es la **forma binomial** de $z$; $a=\\operatorname{Re}(z)$ es su parte real y $b=\\operatorname{Im}(z)$ su parte imaginaria. Dos complejos $a+bi$ y $c+di$ son iguales si y solo si $a=c$ y $b=d$; en particular, $z=0$ equivale a $a=b=0$. En $\\mathbb{C}$ no se define un orden compatible con la suma y el producto.

La suma y el producto se definen por

$$
(a+bi)+(c+di)=(a+c)+(b+d)i,
$$

$$
(a+bi)(c+di)=(ac-bd)+(ad+bc)i,
$$

usando $i^2=-1$. Con estas operaciones, $\\mathbb{C}$ es un cuerpo conmutativo: se cumplen las propiedades asociativa, conmutativa y distributiva, existen neutros $0$ y $1$, y todo $z\\ne 0$ tiene inverso multiplicativo. Si $z=a+bi\\ne 0$,

$$
z^{-1}=\\frac{1}{z}=\\frac{a-bi}{a^2+b^2},\\qquad
\\frac{w}{z}=wz^{-1}.
$$

El cociente también se calcula multiplicando numerador y denominador por el conjugado del denominador, como se hace usualmente al racionalizar.

## 2. Conjugado, módulo y propiedades

El **conjugado** de $z=a+bi$ es $\\overline{z}=a-bi$, y el **módulo** es $r=|z|=\\sqrt{a^2+b^2}\\ge 0$. Propiedades fundamentales:

- $\\overline{\\overline{z}}=z$; $z+\\overline{z}=2\\operatorname{Re}(z)$; $z-\\overline{z}=2i\\operatorname{Im}(z)$.
- $\\overline{z+w}=\\overline{z}+\\overline{w}$; $\\overline{zw}=\\overline{z}\\,\\overline{w}$; $\\overline{z/w}=\\overline{z}/\\overline{w}$ si $w\\ne 0$.
- $z\\overline{z}=|z|^2=a^2+b^2$, de donde $z^{-1}=\\overline{z}/|z|^2$ para $z\\ne 0$.
- $|z|=|\\overline{z}|$; $|zw|=|z|\\,|w|$; $|z/w|=|z|/|w|$ si $w\\ne 0$; $|z^n|=|z|^n$.
- $|\\operatorname{Re}(z)|\\le |z|$ y $|\\operatorname{Im}(z)|\\le |z|$.
- Desigualdad triangular: $|z+w|\\le |z|+|w|$, y su versión inversa $\\bigl||z|-|w|\\bigr|\\le |z-w|$.

**Ejemplo 1.** Sean $z=1+i$ y $w=2-3i$. Entonces

$$
z+w=3-2i,
$$

$$
zw=(1+i)(2-3i)=2-3i+2i-3i^2=5-i,
$$

$$
\\frac{z}{w}=\\frac{1+i}{2-3i}=\\frac{(1+i)(2+3i)}{2^2+3^2}
=\\frac{2+3i+2i+3i^2}{13}
=-\\frac{1}{13}+\\frac{5}{13}i.
$$

Además, $|z|=\\sqrt{2}$, $|w|=\\sqrt{13}$ y $|zw|=|5-i|=\\sqrt{26}=\\sqrt{2}\\sqrt{13}$, lo que confirma $|zw|=|z||w|$. También $|z/w|=\\sqrt{26}/13=\\sqrt{2/13}=|z|/|w|$.

## 3. Formas polar y exponencial. Potencias y raíces

Si $z=a+bi\\ne 0$, su representación en el plano complejo permite escribir, usando la **fórmula de Euler** $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$,

$$
z=r(\\cos\\theta+i\\sin\\theta)=r e^{i\\theta},
$$

llamadas **forma polar** (o trigonométrica) y **forma exponencial**, respectivamente, donde $r=|z|$ y $\\theta$ es un argumento de $z$: el ángulo, medido en radianes, que forma el vector $(a,b)$ con el semieje real positivo. Se cumple $a=r\\cos\\theta$ y $b=r\\sin\\theta$. El argumento es único salvo múltiplos enteros de $2\\pi$; el **argumento principal** $\\operatorname{Arg}(z)$ se elige usualmente en $(-\\pi,\\pi]$. Para convertir de binomial a polar conviene ubicar el cuadrante y usar $\\tan\\theta=b/a$ solo como referencia.

La forma polar simplifica productos, cocientes y potencias:

$$
(r_1e^{i\\theta_1})(r_2e^{i\\theta_2})=r_1r_2\\,e^{i(\\theta_1+\\theta_2)},
\\qquad
\\frac{r_1e^{i\\theta_1}}{r_2e^{i\\theta_2}}=\\frac{r_1}{r_2}\\,e^{i(\\theta_1-\\theta_2)}.
$$

La **fórmula de De Moivre** para $z=r(\\cos\\theta+i\\sin\\theta)$ y $n\\in\\mathbb{Z}$ (con $r>0$ si $n<0$) es

$$
z^n=r^n\\bigl(\\cos(n\\theta)+i\\sin(n\\theta)\\bigr).
$$

Las **raíces $n$-ésimas** de $z=re^{i\\theta}\\ne 0$ son los $n$ números distintos

$$
w_k=r^{1/n}\\exp\\left(i\\,\\frac{\\theta+2\\pi k}{n}\\right)
=r^{1/n}\\left[\\cos\\left(\\frac{\\theta+2\\pi k}{n}\\right)+i\\sin\\left(\\frac{\\theta+2\\pi k}{n}\\right)\\right],
\\qquad k=0,1,\\dots,n-1.
$$

En el plano complejo son los vértices de un polígono regular de $n$ lados centrado en el origen, sobre la circunferencia de radio $r^{1/n}$.

**Ejemplo 2.** Para $z=1+i$ se tiene $|z|=\\sqrt{2}$ y $\\operatorname{Arg}(z)=\\pi/4$, luego $1+i=\\sqrt{2}\\,e^{i\\pi/4}$. Por De Moivre,

$$
(1+i)^8=(\\sqrt{2})^8 e^{i(8\\pi/4)}=16e^{i2\\pi}=16.
$$

**Ejemplo 3.** Las raíces cúbicas de $-8$ se obtienen de $-8=8e^{i\\pi}$:

$$
w_k=2\\exp\\left(i\\,\\frac{\\pi+2\\pi k}{3}\\right),\\qquad k=0,1,2.
$$

Por tanto, $w_0=1+i\\sqrt{3}$, $w_1=-2$ y $w_2=1-i\\sqrt{3}$. Al elevar cualquiera de ellas al cubo se obtiene $-8$.

## 4. Lugares geométricos y regiones en el plano complejo

Cada $z=x+iy$ corresponde al punto $(x,y)\\in\\mathbb{R}^2$. Las ecuaciones y desigualdades en $z$ describen conjuntos del plano:

- $|z-z_0|=R$ es la circunferencia de centro $z_0$ y radio $R>0$; $|z-z_0|<R$ es su disco abierto (sin borde) y $|z-z_0|\\le R$ es el disco cerrado.
- $|z-z_1|=|z-z_2|$ es la mediatriz del segmento que une $z_1$ y $z_2$, cuando $z_1\\ne z_2$.
- $\\operatorname{Re}(z)\\ge a$ es el semiplano cerrado a la derecha de la recta vertical $x=a$; $\\operatorname{Im}(z)\\le b$ es el semiplano cerrado por debajo de $y=b$.
- $\\operatorname{Arg}(z)=\\alpha$ describe un rayo desde el origen (sin incluir el origen) en dirección $\\alpha$; para obtener la recta completa por el origen en esa dirección se añade el rayo opuesto.
- $1\\le |z-1|<2$ es la región anular entre las circunferencias de centro $1$ y radios $1$ y $2$: incluye la circunferencia interior y excluye la exterior.
- La intersección de condiciones se representa superponiendo las regiones; por ejemplo, $|z|\\le 2$ y $\\operatorname{Im}(z)\\ge 0$ es el semidisco superior cerrado de radio $2$.

**Ejemplo 4.** El conjunto $\\{z\\in\\mathbb{C}: |z-(1+i)|=2\\}$ es la circunferencia de centro $1+i$ y radio $2$; en coordenadas cartesianas, $(x-1)^2+(y-1)^2=4$. La región $\\{z: |z-(1+i)|\\le 2,\\ \\operatorname{Re}(z)\\ge 1\\}$ es la mitad derecha del disco cerrado, incluyendo el diámetro vertical.

## 5. Errores comunes

- Operar con $i$ como si fuera una variable real y olvidar que $i^2=-1$.
- Escribir $\\sqrt{-1}$ sin aclarar que se trabaja en $\\mathbb{C}$; en $\\mathbb{R}$ esa raíz no existe.
- Al dividir, multiplicar solo el numerador por el conjugado o usar $a^2-b^2$ en lugar de $a^2+b^2$ en el denominador.
- Confundir $z\\overline{z}$ con $|z|$: se cumple $z\\overline{z}=|z|^2$.
- Al resolver $z^n=w$, dar una sola solución en lugar de las $n$ raíces distintas.
- Mezclar grados y radianes al calcular argumentos o usar $\\arctan(b/a)$ sin ajustar el cuadrante.
- Olvidar que el argumento es multivaluado y que el argumento principal depende de la convención elegida.

## 6. Conexión con computación y checklist

En computación, los complejos aparecen en el procesamiento digital de señales y en la transformada discreta de Fourier, donde las raíces de la unidad permiten descomponer señales; también en gráficos y simulación (números complejos para rotaciones en 2D), en teoría de control y en cálculo numérico de raíces de polinomios.

- [ ] Identifico partes real e imaginaria y opero en forma binomial, incluido el cociente.
- [ ] Aplico las propiedades del conjugado y del módulo, en particular $z\\overline{z}=|z|^2$ y la desigualdad triangular.
- [ ] Convierto entre forma binomial, polar y exponencial eligiendo el cuadrante correcto.
- [ ] Uso De Moivre para potencias y calculo todas las raíces $n$-ésimas.
- [ ] Describo circunferencias, discos, semiplanos, rayos y regiones en el plano complejo.
`;export{e as default};