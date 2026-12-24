var e=`# Números complejos\r
\r
> Guía de estudio elaborada a partir del temario del cuaderno (periodo 202415, 2024). No sustituye los apuntes de clase ni las correcciones del docente.\r
\r
## 1. Definición, operaciones y propiedades\r
\r
El conjunto de los números complejos se define como\r
\r
$$\r
\\mathbb{C}=\\{z=a+bi:\\ a,b\\in\\mathbb{R}\\},\r
$$\r
\r
donde $i$ es la unidad imaginaria, con $i^2=-1$. La expresión $a+bi$ es la **forma binomial** de $z$; $a=\\operatorname{Re}(z)$ es su parte real y $b=\\operatorname{Im}(z)$ su parte imaginaria. Dos complejos $a+bi$ y $c+di$ son iguales si y solo si $a=c$ y $b=d$; en particular, $z=0$ equivale a $a=b=0$. En $\\mathbb{C}$ no se define un orden compatible con la suma y el producto.\r
\r
La suma y el producto se definen por\r
\r
$$\r
(a+bi)+(c+di)=(a+c)+(b+d)i,\r
$$\r
\r
$$\r
(a+bi)(c+di)=(ac-bd)+(ad+bc)i,\r
$$\r
\r
usando $i^2=-1$. Con estas operaciones, $\\mathbb{C}$ es un cuerpo conmutativo: se cumplen las propiedades asociativa, conmutativa y distributiva, existen neutros $0$ y $1$, y todo $z\\ne 0$ tiene inverso multiplicativo. Si $z=a+bi\\ne 0$,\r
\r
$$\r
z^{-1}=\\frac{1}{z}=\\frac{a-bi}{a^2+b^2},\\qquad\r
\\frac{w}{z}=wz^{-1}.\r
$$\r
\r
El cociente también se calcula multiplicando numerador y denominador por el conjugado del denominador, como se hace usualmente al racionalizar.\r
\r
## 2. Conjugado, módulo y propiedades\r
\r
El **conjugado** de $z=a+bi$ es $\\overline{z}=a-bi$, y el **módulo** es $r=|z|=\\sqrt{a^2+b^2}\\ge 0$. Propiedades fundamentales:\r
\r
- $\\overline{\\overline{z}}=z$; $z+\\overline{z}=2\\operatorname{Re}(z)$; $z-\\overline{z}=2i\\operatorname{Im}(z)$.\r
- $\\overline{z+w}=\\overline{z}+\\overline{w}$; $\\overline{zw}=\\overline{z}\\,\\overline{w}$; $\\overline{z/w}=\\overline{z}/\\overline{w}$ si $w\\ne 0$.\r
- $z\\overline{z}=|z|^2=a^2+b^2$, de donde $z^{-1}=\\overline{z}/|z|^2$ para $z\\ne 0$.\r
- $|z|=|\\overline{z}|$; $|zw|=|z|\\,|w|$; $|z/w|=|z|/|w|$ si $w\\ne 0$; $|z^n|=|z|^n$.\r
- $|\\operatorname{Re}(z)|\\le |z|$ y $|\\operatorname{Im}(z)|\\le |z|$.\r
- Desigualdad triangular: $|z+w|\\le |z|+|w|$, y su versión inversa $\\bigl||z|-|w|\\bigr|\\le |z-w|$.\r
\r
**Ejemplo 1.** Sean $z=1+i$ y $w=2-3i$. Entonces\r
\r
$$\r
z+w=3-2i,\r
$$\r
\r
$$\r
zw=(1+i)(2-3i)=2-3i+2i-3i^2=5-i,\r
$$\r
\r
$$\r
\\frac{z}{w}=\\frac{1+i}{2-3i}=\\frac{(1+i)(2+3i)}{2^2+3^2}\r
=\\frac{2+3i+2i+3i^2}{13}\r
=-\\frac{1}{13}+\\frac{5}{13}i.\r
$$\r
\r
Además, $|z|=\\sqrt{2}$, $|w|=\\sqrt{13}$ y $|zw|=|5-i|=\\sqrt{26}=\\sqrt{2}\\sqrt{13}$, lo que confirma $|zw|=|z||w|$. También $|z/w|=\\sqrt{26}/13=\\sqrt{2/13}=|z|/|w|$.\r
\r
## 3. Formas polar y exponencial. Potencias y raíces\r
\r
Si $z=a+bi\\ne 0$, su representación en el plano complejo permite escribir, usando la **fórmula de Euler** $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$,\r
\r
$$\r
z=r(\\cos\\theta+i\\sin\\theta)=r e^{i\\theta},\r
$$\r
\r
llamadas **forma polar** (o trigonométrica) y **forma exponencial**, respectivamente, donde $r=|z|$ y $\\theta$ es un argumento de $z$: el ángulo, medido en radianes, que forma el vector $(a,b)$ con el semieje real positivo. Se cumple $a=r\\cos\\theta$ y $b=r\\sin\\theta$. El argumento es único salvo múltiplos enteros de $2\\pi$; el **argumento principal** $\\operatorname{Arg}(z)$ se elige usualmente en $(-\\pi,\\pi]$. Para convertir de binomial a polar conviene ubicar el cuadrante y usar $\\tan\\theta=b/a$ solo como referencia.\r
\r
La forma polar simplifica productos, cocientes y potencias:\r
\r
$$\r
(r_1e^{i\\theta_1})(r_2e^{i\\theta_2})=r_1r_2\\,e^{i(\\theta_1+\\theta_2)},\r
\\qquad\r
\\frac{r_1e^{i\\theta_1}}{r_2e^{i\\theta_2}}=\\frac{r_1}{r_2}\\,e^{i(\\theta_1-\\theta_2)}.\r
$$\r
\r
La **fórmula de De Moivre** para $z=r(\\cos\\theta+i\\sin\\theta)$ y $n\\in\\mathbb{Z}$ (con $r>0$ si $n<0$) es\r
\r
$$\r
z^n=r^n\\bigl(\\cos(n\\theta)+i\\sin(n\\theta)\\bigr).\r
$$\r
\r
Las **raíces $n$-ésimas** de $z=re^{i\\theta}\\ne 0$ son los $n$ números distintos\r
\r
$$\r
w_k=r^{1/n}\\exp\\left(i\\,\\frac{\\theta+2\\pi k}{n}\\right)\r
=r^{1/n}\\left[\\cos\\left(\\frac{\\theta+2\\pi k}{n}\\right)+i\\sin\\left(\\frac{\\theta+2\\pi k}{n}\\right)\\right],\r
\\qquad k=0,1,\\dots,n-1.\r
$$\r
\r
En el plano complejo son los vértices de un polígono regular de $n$ lados centrado en el origen, sobre la circunferencia de radio $r^{1/n}$.\r
\r
**Ejemplo 2.** Para $z=1+i$ se tiene $|z|=\\sqrt{2}$ y $\\operatorname{Arg}(z)=\\pi/4$, luego $1+i=\\sqrt{2}\\,e^{i\\pi/4}$. Por De Moivre,\r
\r
$$\r
(1+i)^8=(\\sqrt{2})^8 e^{i(8\\pi/4)}=16e^{i2\\pi}=16.\r
$$\r
\r
**Ejemplo 3.** Las raíces cúbicas de $-8$ se obtienen de $-8=8e^{i\\pi}$:\r
\r
$$\r
w_k=2\\exp\\left(i\\,\\frac{\\pi+2\\pi k}{3}\\right),\\qquad k=0,1,2.\r
$$\r
\r
Por tanto, $w_0=1+i\\sqrt{3}$, $w_1=-2$ y $w_2=1-i\\sqrt{3}$. Al elevar cualquiera de ellas al cubo se obtiene $-8$.\r
\r
## 4. Lugares geométricos y regiones en el plano complejo\r
\r
Cada $z=x+iy$ corresponde al punto $(x,y)\\in\\mathbb{R}^2$. Las ecuaciones y desigualdades en $z$ describen conjuntos del plano:\r
\r
- $|z-z_0|=R$ es la circunferencia de centro $z_0$ y radio $R>0$; $|z-z_0|<R$ es su disco abierto (sin borde) y $|z-z_0|\\le R$ es el disco cerrado.\r
- $|z-z_1|=|z-z_2|$ es la mediatriz del segmento que une $z_1$ y $z_2$, cuando $z_1\\ne z_2$.\r
- $\\operatorname{Re}(z)\\ge a$ es el semiplano cerrado a la derecha de la recta vertical $x=a$; $\\operatorname{Im}(z)\\le b$ es el semiplano cerrado por debajo de $y=b$.\r
- $\\operatorname{Arg}(z)=\\alpha$ describe un rayo desde el origen (sin incluir el origen) en dirección $\\alpha$; para obtener la recta completa por el origen en esa dirección se añade el rayo opuesto.\r
- $1\\le |z-1|<2$ es la región anular entre las circunferencias de centro $1$ y radios $1$ y $2$: incluye la circunferencia interior y excluye la exterior.\r
- La intersección de condiciones se representa superponiendo las regiones; por ejemplo, $|z|\\le 2$ y $\\operatorname{Im}(z)\\ge 0$ es el semidisco superior cerrado de radio $2$.\r
\r
**Ejemplo 4.** El conjunto $\\{z\\in\\mathbb{C}: |z-(1+i)|=2\\}$ es la circunferencia de centro $1+i$ y radio $2$; en coordenadas cartesianas, $(x-1)^2+(y-1)^2=4$. La región $\\{z: |z-(1+i)|\\le 2,\\ \\operatorname{Re}(z)\\ge 1\\}$ es la mitad derecha del disco cerrado, incluyendo el diámetro vertical.\r
\r
## 5. Errores comunes\r
\r
- Operar con $i$ como si fuera una variable real y olvidar que $i^2=-1$.\r
- Escribir $\\sqrt{-1}$ sin aclarar que se trabaja en $\\mathbb{C}$; en $\\mathbb{R}$ esa raíz no existe.\r
- Al dividir, multiplicar solo el numerador por el conjugado o usar $a^2-b^2$ en lugar de $a^2+b^2$ en el denominador.\r
- Confundir $z\\overline{z}$ con $|z|$: se cumple $z\\overline{z}=|z|^2$.\r
- Al resolver $z^n=w$, dar una sola solución en lugar de las $n$ raíces distintas.\r
- Mezclar grados y radianes al calcular argumentos o usar $\\arctan(b/a)$ sin ajustar el cuadrante.\r
- Olvidar que el argumento es multivaluado y que el argumento principal depende de la convención elegida.\r
\r
## 6. Conexión con computación y checklist\r
\r
En computación, los complejos aparecen en el procesamiento digital de señales y en la transformada discreta de Fourier, donde las raíces de la unidad permiten descomponer señales; también en gráficos y simulación (números complejos para rotaciones en 2D), en teoría de control y en cálculo numérico de raíces de polinomios.\r
\r
- [ ] Identifico partes real e imaginaria y opero en forma binomial, incluido el cociente.\r
- [ ] Aplico las propiedades del conjugado y del módulo, en particular $z\\overline{z}=|z|^2$ y la desigualdad triangular.\r
- [ ] Convierto entre forma binomial, polar y exponencial eligiendo el cuadrante correcto.\r
- [ ] Uso De Moivre para potencias y calculo todas las raíces $n$-ésimas.\r
- [ ] Describo circunferencias, discos, semiplanos, rayos y regiones en el plano complejo.\r
`;export{e as default};