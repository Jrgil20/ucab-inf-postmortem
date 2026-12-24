var e=`# Transformaciones lineales\r
\r
> Guía de estudio elaborada a partir del temario del cuaderno (periodo 202415, 2024). No sustituye los apuntes de clase ni las correcciones del docente.\r
\r
## 1. Definición y propiedades\r
\r
Sean $V$ y $W$ espacios vectoriales sobre el mismo campo $K$. Una función $T:V\\to W$ es una **transformación lineal** si para todo $u,v\\in V$ y todo $a\\in K$:\r
\r
$$\r
T(u+v)=T(u)+T(v),\\qquad T(au)=aT(u).\r
$$\r
\r
Equivalentemente, preserva combinaciones lineales: $T(au+bv)=aT(u)+bT(v)$. En particular, toda transformación lineal cumple $T(0)=0$ y $T(-v)=-T(v)$. La composición de transformaciones lineales es lineal, y la inversa de una transformación lineal biyectiva también es lineal.\r
\r
**Ejemplos:** la aplicación nula $T(v)=0$; la identidad; $T:\\mathbb{R}^3\\to\\mathbb{R}^2$, $T(x,y,z)=(x+y,\\ y-z)$; la derivada $D:P_n\\to P_n$, $D(p)=p'$; la multiplicación por una matriz $T_A:K^n\\to K^m$, $T_A(x)=Ax$. **No** son lineales las traslaciones, como $T(x,y)=(x+1,y)$, ni $T(x)=x^2$. Además, $T(0)=0$ no basta: $T(x,y)=(x^2,y)$ cumple $T(0,0)=(0,0)$ pero no es lineal.\r
\r
## 2. Representación matricial\r
\r
Fijadas bases $B=\\{v_1,\\dots,v_n\\}$ de $V$ y $C=\\{w_1,\\dots,w_m\\}$ de $W$, la matriz de $T$ respecto de esas bases, denotada $[T]_C^B$, es la matriz $m\\times n$ cuyas columnas son los vectores de coordenadas de $T(v_1),\\dots,T(v_n)$ en la base $C$:\r
\r
$$\r
[T]_C^B=\\bigl(\\,[T(v_1)]_C\\ \\cdots\\ [T(v_n)]_C\\,\\bigr).\r
$$\r
\r
Entonces, para todo $v\\in V$,\r
\r
$$\r
[T(v)]_C=[T]_C^B\\,[v]_B.\r
$$\r
\r
En particular, si $T=T_A:K^n\\to K^m$ con $T_A(x)=Ax$ y bases canónicas, la matriz es simplemente $A$: sus columnas son $T(e_1),\\dots,T(e_n)$. Todo mapa lineal entre espacios de dimensión finita puede representarse así. La composición se traduce en producto en el mismo orden de las funciones: si $S:U\\to V$ y $T:V\\to W$, entonces\r
\r
$$\r
[T\\circ S]=[T]\\,[S].\r
$$\r
\r
Por eso el orden de las matrices importa y, en general, $[T\\circ S]\\ne[S\\circ T]$ (si ambas composiciones tienen sentido).\r
\r
**Ejemplo breve.** Para $T:\\mathbb{R}^2\\to\\mathbb{R}^2$, $T(x,y)=(x+y,\\,2y)$, se tiene $T(1,0)=(1,0)$ y $T(0,1)=(1,2)$, luego\r
\r
$$\r
[T]=\\begin{pmatrix}1&1\\\\0&2\\end{pmatrix},\\qquad [T(x,y)]=[T]\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}x+y\\\\2y\\end{pmatrix}.\r
$$\r
\r
## 3. Núcleo, imagen, nulidad y rango\r
\r
El **núcleo** y la **imagen** de $T:V\\to W$ son\r
\r
$$\r
\\ker(T)=\\{v\\in V:T(v)=0\\}\\subseteq V,\\qquad\r
\\operatorname{Im}(T)=\\{T(v):v\\in V\\}\\subseteq W.\r
$$\r
\r
Ambos son subespacios (de $V$ y de $W$, respectivamente). La **nulidad** es $\\operatorname{nul}(T)=\\dim\\ker(T)$ y el **rango** es $\\operatorname{rg}(T)=\\dim\\operatorname{Im}(T)$. Propiedades clave:\r
\r
- $T$ es **inyectiva** si y solo si $\\ker(T)=\\{0\\}$ (nulidad $0$).\r
- $T$ es **sobreyectiva** si y solo si $\\operatorname{Im}(T)=W$.\r
- $T$ es **biyectiva** (isomorfismo) si es inyectiva y sobreyectiva.\r
- Si $T=T_A:K^n\\to K^m$, entonces $\\ker(T_A)=N(A)$, $\\operatorname{Im}(T_A)=C(A)$ y $\\operatorname{rg}(T_A)=\\operatorname{rg}(A)$, donde $N(A)$ es el espacio nulo y $C(A)$ el espacio de columnas de $A$.\r
\r
**Teorema de la dimensión (rango–nulidad).** Si $V$ es de dimensión finita y $T:V\\to W$ es lineal, entonces\r
\r
$$\r
\\dim V=\\dim\\ker(T)+\\dim\\operatorname{Im}(T)=\\operatorname{nul}(T)+\\operatorname{rg}(T).\r
$$\r
\r
La razón es que, al extender una base de $\\ker(T)$ a una base de $V$, las imágenes de los vectores añadidos forman una base de $\\operatorname{Im}(T)$. Consecuencias: $\\operatorname{rg}(T)\\le\\min(\\dim V,\\dim W)$; si $\\dim V=\\dim W$ finita, $T$ es inyectiva si y solo si es sobreyectiva (y entonces es biyectiva); si $\\dim V>\\dim W$, $T$ no puede ser inyectiva; si $\\dim V<\\dim W$, no puede ser sobreyectiva.\r
\r
Para $A\\in M_{m\\times n}(K)$ y $T_A(x)=Ax$, el teorema dice $\\operatorname{rg}(A)+\\dim N(A)=n$: el número de columnas, no el de filas. Si $A$ es cuadrada de orden $n$, $T_A$ es biyectiva si y solo si $\\ker(T_A)=\\{0\\}$ si y solo si $\\operatorname{rg}(A)=n$ si y solo si $\\det(A)\\ne 0$, es decir, si y solo si $A$ es invertible.\r
\r
## 4. Procedimiento para analizar una transformación lineal\r
\r
1. Verificar la linealidad: comprobar $T(u+v)=T(u)+T(v)$ y $T(au)=aT(u)$, o exhibir $T$ como multiplicación por una matriz.\r
2. Si se pide la matriz asociada, calcular las imágenes de los vectores de la base de partida y expresarlas en la base de llegada; colocarlas como columnas.\r
3. Calcular $\\ker(T)$ resolviendo $T(v)=0$ (o $Av=0$). Obtener una base del espacio nulo y su dimensión (nulidad).\r
4. Calcular $\\operatorname{Im}(T)$ como el espacio generado por las imágenes de una base de $V$ (o por las columnas de $A$). Obtener una base y el rango.\r
5. Aplicar el teorema de la dimensión como control: $\\operatorname{nul}(T)+\\operatorname{rg}(T)=\\dim V$. Deducir inyectividad y sobreyectividad.\r
\r
## 5. Ejemplo resuelto\r
\r
Sea $T:\\mathbb{R}^3\\to\\mathbb{R}^3$ definida por\r
\r
$$\r
T(x,y,z)=(x+2y-z,\\ y+z,\\ x+3y).\r
$$\r
\r
**Matriz asociada.** Evaluando en la base canónica:\r
\r
$$\r
T(1,0,0)=(1,0,1),\\quad T(0,1,0)=(2,1,3),\\quad T(0,0,1)=(-1,1,0),\r
$$\r
\r
por lo que\r
\r
$$\r
A=\\begin{pmatrix}1&2&-1\\\\0&1&1\\\\1&3&0\\end{pmatrix},\\qquad T(x,y,z)=A\\begin{pmatrix}x\\\\y\\\\z\\end{pmatrix}.\r
$$\r
\r
**Núcleo.** Resolvemos $A(x,y,z)^T=0$. La segunda ecuación da $y+z=0$, es decir, $y=-z$; sustituyendo en la primera, $x+2(-z)-z=0$, luego $x=3z$. La tercera ecuación queda $3z+3(-z)=0$, que se cumple automáticamente. Así,\r
\r
$$\r
\\ker(T)=\\{(3t,-t,t):t\\in\\mathbb{R}\\}=\\operatorname{gen}\\{(3,-1,1)\\},\r
$$\r
\r
de modo que $\\operatorname{nul}(T)=1$ y $T$ **no es inyectiva**.\r
\r
**Imagen.** Las columnas de $A$ generan la imagen:\r
\r
$$\r
T(1,0,0)=(1,0,1),\\quad T(0,1,0)=(2,1,3),\\quad T(0,0,1)=(-1,1,0).\r
$$\r
\r
Estas columnas satisfacen $3(1,0,1)-(2,1,3)+(-1,1,0)=(0,0,0)$, coherente con la relación del núcleo; las dos primeras no son múltiplos escalares, así que son independientes. Por tanto,\r
\r
$$\r
\\operatorname{Im}(T)=\\operatorname{gen}\\{(1,0,1),(2,1,3)\\}=\\{(x,y,z)\\in\\mathbb{R}^3:z=x+y\\},\r
$$\r
\r
y $\\operatorname{rg}(T)=2$. El teorema de la dimensión se verifica: $\\operatorname{nul}(T)+\\operatorname{rg}(T)=1+2=3=\\dim\\mathbb{R}^3$. Como $\\operatorname{Im}(T)$ es un plano propio de $\\mathbb{R}^3$, $T$ tampoco es sobreyectiva.\r
\r
## 6. Errores comunes\r
\r
- Comprobar solo $T(0)=0$ y concluir que $T$ es lineal; la condición $T(0)=0$ es necesaria pero no suficiente. Las traslaciones no son lineales.\r
- Confundir núcleo con imagen: el núcleo vive en el espacio de partida $V$ y la imagen en el de llegada $W$.\r
- Decir que el núcleo está vacío: siempre contiene al vector $0$, así que $\\ker(T)=\\{0\\}$ significa que solo contiene al cero.\r
- Aplicar el teorema de la dimensión con $\\dim W$ en lugar de $\\dim V$: es $\\dim V=\\operatorname{nul}(T)+\\operatorname{rg}(T)$.\r
- Para $T_A$, usar el número de filas $m$ en lugar del número de columnas $n$ al calcular $\\dim N(A)=n-\\operatorname{rg}(A)$.\r
- Tomar como base de la imagen las columnas de la forma escalonada reducida en lugar de las columnas pivote de la matriz original, o confundir rango de $T$ con dimensión del espacio de llegada.\r
- Suponer que una transformación lineal de dimensión finita es invertible solo por ser lineal, o que toda matriz cuadrada define una transformación biyectiva.\r
\r
## 7. Conexión con computación y checklist\r
\r
Las transformaciones lineales modelan rotaciones, escalamientos, proyecciones y filtros en gráficos y visión por computadora; también capas lineales de redes neuronales (una capa afín es $x\\mapsto Wx+b$), reducción de dimensionalidad (PCA proyecta sobre un subespacio) y procesamiento de señales. El núcleo mide la información que se pierde, el rango la información que se conserva y la dimensión de la imagen el tamaño del subespacio alcanzable; en la GPU, estas operaciones se ejecutan como productos de matrices.\r
\r
- [ ] Compruebo si una función entre espacios vectoriales es lineal y descarto traslaciones y potencias no lineales.\r
- [ ] Construyo la matriz asociada a una transformación lineal a partir de las imágenes de una base.\r
- [ ] Calculo una base del núcleo y de la imagen, y determino nulidad y rango.\r
- [ ] Aplico el teorema de la dimensión y deduzco inyectividad y sobreyectividad.\r
- [ ] Relaciono el núcleo y la imagen de $T_A$ con el espacio nulo y el espacio de columnas de $A$.\r
`;export{e as default};