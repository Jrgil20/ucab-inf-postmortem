var e=`# Vectores y geometría del espacio\r
\r
> Guía de estudio elaborada a partir del temario del cuaderno (periodo 202415, 2024). No sustituye los apuntes de clase ni las correcciones del docente.\r
\r
## 1. Vectores en $\\mathbb{R}^2$ y $\\mathbb{R}^3$\r
\r
Un vector de $\\mathbb{R}^3$ es una terna $u=(u_1,u_2,u_3)$; también se escribe $u=u_1\\mathbf{i}+u_2\\mathbf{j}+u_3\\mathbf{k}$, donde $\\mathbf{i}=(1,0,0)$, $\\mathbf{j}=(0,1,0)$ y $\\mathbf{k}=(0,0,1)$ son los vectores de la base canónica. Geométricamente, un vector puede representarse como una flecha con longitud, dirección y sentido; dos flechas representan el mismo vector si tienen igual longitud, dirección y sentido (vectores libres). Un **sistema de coordenadas cartesianas** en el espacio fija un origen $O$ y tres ejes mutuamente perpendiculares; un **punto** $P=(x,y,z)$ indica una posición y su **vector de posición** es $\\overrightarrow{OP}=(x,y,z)$. El vector que va de $P$ a $Q$ es $\\overrightarrow{PQ}=Q-P$.\r
\r
La **norma** o módulo de $u=(u_1,u_2,u_3)$ es\r
\r
$$\r
\\|u\\|=\\sqrt{u_1^2+u_2^2+u_3^2},\r
$$\r
\r
y la **distancia** entre $P$ y $Q$ es $\\|Q-P\\|$. Si $u\\ne 0$, el vector unitario en su dirección es $u/\\|u\\|$. La suma $u+v$ y el producto por escalar $cu$ se calculan coordenada a coordenada y tienen la interpretación usual de la regla del paralelogramo y del cambio de longitud/orientación (si $c<0$, invierte el sentido).\r
\r
## 2. Producto escalar (producto punto)\r
\r
El **producto escalar** (o producto punto) de $u=(u_1,u_2,u_3)$ y $v=(v_1,v_2,v_3)$ es el escalar\r
\r
$$\r
u\\cdot v=u_1v_1+u_2v_2+u_3v_3=u^Tv,\r
$$\r
\r
donde en la última expresión $u$ se ve como columna y $u^T$ como fila. Propiedades: $u\\cdot v=v\\cdot u$; $(au+bw)\\cdot v=a(u\\cdot v)+b(w\\cdot v)$; $u\\cdot u=\\|u\\|^2\\ge 0$, con igualdad solo si $u=0$; y $|u\\cdot v|\\le\\|u\\|\\|v\\|$ (Cauchy–Schwarz).\r
\r
Si $u,v\\ne 0$ y $\\theta\\in[0,\\pi]$ es el ángulo entre ellos,\r
\r
$$\r
u\\cdot v=\\|u\\|\\|v\\|\\cos\\theta,\\qquad\r
\\cos\\theta=\\frac{u\\cdot v}{\\|u\\|\\|v\\|}.\r
$$\r
\r
Por tanto, $u\\perp v$ (son ortogonales) si y solo si $u\\cdot v=0$ (el vector nulo es ortogonal a todos). La **proyección ortogonal** de $u$ sobre un vector no nulo $v$ es el vector\r
\r
$$\r
\\operatorname{proy}_v(u)=\\frac{u\\cdot v}{v\\cdot v}\\,v,\r
$$\r
\r
y el vector $u-\\operatorname{proy}_v(u)$ es ortogonal a $v$. El número $\\frac{u\\cdot v}{\\|v\\|}$ es la componente escalar de $u$ en la dirección de $v$ (con signo).\r
\r
## 3. Producto vectorial (producto cruz) y triple producto\r
\r
Para $u=(u_1,u_2,u_3)$ y $v=(v_1,v_2,v_3)$ en $\\mathbb{R}^3$, el **producto vectorial** es\r
\r
$$\r
u\\times v=\r
\\det\\begin{pmatrix}\r
\\mathbf{i}&\\mathbf{j}&\\mathbf{k}\\\\\r
u_1&u_2&u_3\\\\\r
v_1&v_2&v_3\r
\\end{pmatrix}\r
=\r
\\bigl(u_2v_3-u_3v_2,\\ u_3v_1-u_1v_3,\\ u_1v_2-u_2v_1\\bigr).\r
$$\r
\r
El resultado es un vector perpendicular a $u$ y a $v$; su sentido sigue la regla de la mano derecha. Propiedades:\r
\r
- $u\\times v=-(v\\times u)$ (antisimetría) y $u\\times u=0$.\r
- $(au+bw)\\times v=a(u\\times v)+b(w\\times v)$ en cada argumento.\r
- $\\|u\\times v\\|=\\|u\\|\\|v\\|\\sin\\theta$ es el área del paralelogramo determinado por $u$ y $v$; el área del triángulo es la mitad.\r
- $u\\times v=0$ si y solo si $u$ y $v$ son paralelos o alguno es nulo.\r
- $u\\times v$ es perpendicular a $u$ y a $v$: $(u\\times v)\\cdot u=(u\\times v)\\cdot v=0$.\r
\r
El **triple producto escalar** de $u,v,w\\in\\mathbb{R}^3$ es $u\\cdot(v\\times w)$. Su valor absoluto es el volumen del paralelepípedo determinado por los tres vectores, y\r
\r
$$\r
u\\cdot(v\\times w)=\\det\\begin{pmatrix}u_1&u_2&u_3\\\\v_1&v_2&v_3\\\\w_1&w_2&w_3\\end{pmatrix}.\r
$$\r
\r
Se anula si y solo si $u,v,w$ son linealmente dependientes, es decir, pertenecen a un mismo plano vectorial (son coplanarios). El signo indica la orientación de la terna.\r
\r
## 4. Ejemplo resuelto\r
\r
Sean $u=(2,-1,3)$ y $v=(1,4,-2)$.\r
\r
**Producto escalar, normas y ángulo.**\r
\r
$$\r
u\\cdot v=2(1)+(-1)(4)+3(-2)=2-4-6=-8,\r
$$\r
\r
$$\r
\\|u\\|=\\sqrt{4+1+9}=\\sqrt{14},\\qquad\r
\\|v\\|=\\sqrt{1+16+4}=\\sqrt{21},\r
$$\r
\r
$$\r
\\cos\\theta=\\frac{-8}{\\sqrt{14}\\sqrt{21}}\r
=\\frac{-8}{\\sqrt{294}}=-\\frac{8}{7\\sqrt6}\\approx -0.4666,\r
$$\r
\r
de donde $\\theta\\approx 117.8^\\circ$. El producto escalar es negativo, así que el ángulo es obtuso; $u$ y $v$ no son ortogonales ni paralelos.\r
\r
**Producto vectorial y área.**\r
\r
$$\r
u\\times v=\r
\\bigl((-1)(-2)-3(4),\\ 3(1)-2(-2),\\ 2(4)-(-1)(1)\\bigr)\r
=(-10,7,9).\r
$$\r
\r
Comprobación de ortogonalidad: $(u\\times v)\\cdot u=-20-7+27=0$ y $(u\\times v)\\cdot v=-10+28-18=0$. El área del paralelogramo es\r
\r
$$\r
\\|u\\times v\\|=\\sqrt{100+49+81}=\\sqrt{230},\r
$$\r
\r
y el área del triángulo con lados $u$ y $v$ es $\\sqrt{230}/2$.\r
\r
**Proyección de $u$ sobre $v$.**\r
\r
$$\r
\\operatorname{proy}_v(u)=\\frac{-8}{21}(1,4,-2)\r
=\\left(-\\frac{8}{21},-\\frac{32}{21},\\frac{16}{21}\\right).\r
$$\r
\r
El vector $u-\\operatorname{proy}_v(u)$ es ortogonal a $v$; su norma es la distancia de $u$ a la recta generada por $v$.\r
\r
## 5. Lectura geométrica y conexión con matrices\r
\r
En $\\mathbb{R}^3$, el producto escalar permite medir ángulos y proyectar; el producto vectorial proporciona un vector normal a un plano generado por dos vectores y mide áreas. Dos vectores no nulos son paralelos si su producto vectorial es nulo y ortogonales si su producto escalar es nulo. Estas herramientas son la base para describir rectas y planos (guía de ecuaciones de rectas, planos y esferas): la ecuación de un plano se escribe con un vector normal $n$ como $n\\cdot(r-r_0)=0$. Si se colocan $u$ y $v$ como columnas de una matriz $3\\times 2$, el área del paralelogramo también se relaciona con el determinante de Gram $\\det\\begin{pmatrix}u\\cdot u&u\\cdot v\\\\u\\cdot v&v\\cdot v\\end{pmatrix}=\\|u\\times v\\|^2$.\r
\r
En computación, los motores 3D usan el producto escalar para iluminación (el término difuso depende de $N\\cdot L$), para detectar caras frontales y para calcular ángulos y proyecciones; el producto vectorial se usa para obtener normales de triángulos y planos, calcular áreas, resolver colisiones y aplicar leyes físicas como el torque $\\tau=r\\times F$. En robótica y simulación, estos cálculos aparecen constantemente en cinemática y dinámica.\r
\r
## 6. Errores comunes\r
\r
- Tratar el producto escalar como un vector: $u\\cdot v$ es un escalar; $u\\times v$ es un vector.\r
- Usar el producto vectorial en dimensiones distintas de $3$ o escribirlo como si fuera conmutativo: $u\\times v=-v\\times u$.\r
- Olvidar que $\\|u\\times v\\|=\\|u\\|\\|v\\|\\sin\\theta$ usa el seno del ángulo entre $0$ y $\\pi$, y confundirlo con el producto escalar.\r
- Afirmar que $u\\times v=0$ solo ocurre si uno de los vectores es nulo; también ocurre cuando son paralelos no nulos.\r
- En la proyección, dividir entre $\\|v\\|$ en lugar de $v\\cdot v$ al calcular el vector proyección, o dividir entre $v\\cdot v$ cuando se pide la componente escalar.\r
- Suponer que $u\\cdot v=0$ implica que uno de los vectores es nulo; el vector nulo es ortogonal a todos, pero dos vectores no nulos pueden ser ortogonales.\r
- Cambiar el orden de los vectores en el triple producto sin ajustar el signo, o tomar el triple producto (con signo) como volumen en lugar de su valor absoluto.\r
\r
## 7. Mini checklist de dominio\r
\r
- [ ] Calculo norma, vector unitario, distancia entre puntos y vector entre dos puntos.\r
- [ ] Calculo productos escalares, ángulos y proyecciones, y decido ortogonalidad.\r
- [ ] Calculo productos vectoriales, verifico ortogonalidad y obtengo áreas.\r
- [ ] Uso el triple producto para calcular volúmenes y decidir coplanariedad.\r
- [ ] Interpreto geométricamente los resultados y los relaciono con normales, rectas y planos.\r
`;export{e as default};