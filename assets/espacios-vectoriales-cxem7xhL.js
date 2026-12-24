var e=`# Espacios vectoriales\r
\r
> Guía de estudio elaborada a partir del temario del cuaderno (periodo 202415, 2024). No sustituye los apuntes de clase ni las correcciones del docente.\r
\r
## 1. Definición y ejemplos\r
\r
Un **espacio vectorial** sobre un campo $K$ (en este curso, $K=\\mathbb{R}$ o $K=\\mathbb{C}$) es un conjunto no vacío $V$ con dos operaciones, suma $V\\times V\\to V$ y multiplicación por escalar $K\\times V\\to V$, que cumplen:\r
\r
- $(V,+)$ es un grupo abeliano: suma asociativa y conmutativa, vector nulo $0$ y opuesto $-u$ para cada $u\\in V$.\r
- Para $a,b\\in K$ y $u,v\\in V$: $a(u+v)=au+av$, $(a+b)u=au+bu$, $a(bu)=(ab)u$ y $1u=u$.\r
\r
Los elementos de $V$ se llaman **vectores**, aunque no sean necesariamente flechas. De los axiomas se deducen $0u=0$, $a0=0$, $(-1)u=-u$ y que $au=0$ implica $a=0$ o $u=0$.\r
\r
**Ejemplos:**\r
\r
- $K^n=\\{(x_1,\\dots,x_n):x_i\\in K\\}$ con operaciones coordenada a coordenada.\r
- Las matrices $M_{m\\times n}(K)$ con la suma y el producto por escalar usuales.\r
- Los polinomios de grado $\\le n$ (incluido el nulo) con las operaciones usuales.\r
- Las funciones reales continuas en $[a,b]$, con $(f+g)(x)=f(x)+g(x)$ y $(cf)(x)=cf(x)$.\r
\r
## 2. Subespacios vectoriales\r
\r
Un subconjunto $W\\subseteq V$ es un **subespacio vectorial** si $W$ es él mismo un espacio vectorial con las operaciones heredadas de $V$. Equivalentemente, $W$ es subespacio si y solo si $W\\ne\\varnothing$ y es cerrado bajo combinaciones lineales: si $u,v\\in W$ y $a,b\\in K$, entonces $au+bv\\in W$. En particular, si $W$ es no vacío y cerrado bajo suma y multiplicación por escalar, entonces $0\\in W$ (pues $0=0u$ para cualquier $u\\in W$). Ejemplos: el conjunto $\\{0\\}$; cualquier recta o plano de $\\mathbb{R}^3$ que pase por el origen; el conjunto de matrices con traza cero; el conjunto solución de un sistema homogéneo $Ax=0$. **No** son subespacios una recta que no pasa por el origen, el conjunto $\\{(x,y):x+y=1\\}$ ni el primer cuadrante de $\\mathbb{R}^2$, pues este último no es cerrado bajo multiplicación por escalares negativos.\r
\r
## 3. Combinaciones lineales, dependencia e independencia\r
\r
Una **combinación lineal** de los vectores $v_1,\\dots,v_k\\in V$ es una expresión $a_1v_1+\\cdots+a_kv_k$ con $a_i\\in K$. El **subespacio generado** por $S=\\{v_1,\\dots,v_k\\}$ es\r
\r
$$\r
\\operatorname{gen}(S)=\\{a_1v_1+\\cdots+a_kv_k:\\ a_i\\in K\\}.\r
$$\r
\r
Es el subespacio más pequeño de $V$ que contiene a $S$.\r
\r
El conjunto $\\{v_1,\\dots,v_k\\}$ es **linealmente dependiente** si existen escalares $c_1,\\dots,c_k$, no todos nulos, tales que\r
\r
$$\r
c_1v_1+\\cdots+c_kv_k=0.\r
$$\r
\r
Si la única solución de esta ecuación es $c_1=\\cdots=c_k=0$, el conjunto es **linealmente independiente**. Observaciones útiles:\r
\r
- Todo conjunto que contiene al vector $0$ es dependiente.\r
- Un conjunto con un solo vector $\\{v\\}$ es independiente si y solo si $v\\ne 0$.\r
- Dos vectores no nulos son dependientes si y solo si uno es múltiplo escalar del otro.\r
- Todo subconjunto de un conjunto independiente es independiente; todo conjunto que contiene a uno dependiente es dependiente.\r
- En un conjunto linealmente independiente, cada vector del subespacio generado tiene una representación única como combinación lineal.\r
\r
## 4. Base, dimensión y coordenadas\r
\r
Una **base** de $V$ es un conjunto $B=\\{v_1,\\dots,v_n\\}$ que es linealmente independiente y genera $V$. Si $B$ es base, todo $v\\in V$ se escribe de manera única como\r
\r
$$\r
v=c_1v_1+\\cdots+c_nv_n,\r
$$\r
\r
y los escalares $c_i$ son las **coordenadas** de $v$ respecto de $B$. La **dimensión** de $V$, $\\dim V$, es el número de vectores de una base; está bien definida porque todas las bases de un espacio vectorial de dimensión finita tienen el mismo cardinal.\r
\r
Ejemplos: $\\dim K^n=n$, con base canónica $\\{e_1,\\dots,e_n\\}$; $\\dim M_{m\\times n}(K)=mn$; el espacio de polinomios de grado $\\le n$ tiene dimensión $n+1$, con base $\\{1,x,\\dots,x^n\\}$; el subespacio $\\{0\\}$ tiene dimensión $0$. Las bases no son únicas, pero la dimensión sí lo es.\r
\r
En un espacio de dimensión finita $n$:\r
\r
- Todo conjunto linealmente independiente tiene a lo sumo $n$ vectores y puede extenderse a una base.\r
- Todo conjunto que genera $V$ tiene al menos $n$ vectores y contiene una base.\r
- Cualquier conjunto de $n$ vectores independientes es base; cualquier conjunto de $n$ vectores que genere $V$ es base.\r
- Si $W$ es subespacio de $V$, $\\dim W\\le\\dim V$; si $V$ es de dimensión finita y $\\dim W=\\dim V$, entonces $W=V$.\r
\r
## 5. Conexión con matrices\r
\r
Para $A\\in M_{m\\times n}(K)$ se definen:\r
\r
- El **espacio de filas** $R(A)\\subseteq K^n$, generado por las filas de $A$.\r
- El **espacio de columnas** $C(A)\\subseteq K^m$, generado por las columnas de $A$.\r
- El **espacio nulo** $N(A)=\\{x\\in K^n:Ax=0\\}\\subseteq K^n$.\r
\r
Todos son subespacios. Se cumple $\\dim R(A)=\\dim C(A)=\\operatorname{rg}(A)$. La reducción por filas conserva $R(A)$ y $N(A)$, y $\\dim N(A)=n-\\operatorname{rg}(A)$ es el número de variables libres. Las columnas pivote de la **matriz original** $A$ forman una base de $C(A)$; no deben usarse las de la forma reducida, pues las operaciones por filas alteran el espacio de columnas.\r
\r
Si $Ax=b$ es compatible y $x_p$ es una solución particular, su conjunto solución es $x_p+N(A)$. El sistema homogéneo describe un subespacio (las direcciones de variación); si $b\\ne 0$, el conjunto solución no es subespacio porque no contiene a $0$.\r
\r
## 6. Ejemplo resuelto\r
\r
En $\\mathbb{R}^3$, consideremos\r
\r
$$\r
v_1=(1,2,1),\\qquad v_2=(2,1,0),\\qquad v_3=(1,-1,-1).\r
$$\r
\r
Formamos la matriz con estos vectores como filas y reducimos:\r
\r
$$\r
\\begin{pmatrix}1&2&1\\\\2&1&0\\\\1&-1&-1\\end{pmatrix}\r
\\xrightarrow[\\ F_3\\leftarrow F_3-F_1\\ ]{\\,F_2\\leftarrow F_2-2F_1\\,}\r
\\begin{pmatrix}1&2&1\\\\0&-3&-2\\\\0&-3&-2\\end{pmatrix}\r
\\xrightarrow{\\,F_3\\leftarrow F_3-F_2\\,}\r
\\begin{pmatrix}1&2&1\\\\0&-3&-2\\\\0&0&0\\end{pmatrix}.\r
$$\r
\r
Hay dos pivotes, luego $\\operatorname{rg}=2$ y los tres vectores son linealmente dependientes. La relación es $v_3=-v_1+v_2$, es decir, $v_1-v_2+v_3=0$. Como $v_1$ y $v_2$ no son múltiplos escalares, son independientes; por tanto, $\\{v_1,v_2\\}$ es una base de $W=\\operatorname{gen}\\{v_1,v_2,v_3\\}$ y $\\dim W=2$.\r
\r
Si $w=(3,3,1)$, planteamos $w=av_1+bv_2$; igualando coordenadas:\r
\r
$$\r
a+2b=3,\\qquad 2a+b=3,\\qquad a=1.\r
$$\r
\r
De las dos primeras ecuaciones se obtiene $a=1$, $b=1$, lo que satisface la tercera. Así, $w=v_1+v_2$ y sus coordenadas en la base $\\{v_1,v_2\\}$ son $(1,1)$.\r
\r
## 7. Errores comunes\r
\r
- Creer que un subespacio puede no contener al vector nulo, o comprobar solo la clausura bajo suma y olvidar la clausura bajo escalares (incluidos los negativos).\r
- Decir que un conjunto con $0$ es independiente, o que todo conjunto de dos vectores es dependiente.\r
- Confundir "genera" con "es base": una base debe ser independiente y generadora.\r
- Pensar que la dimensión del espacio de polinomios de grado $\\le n$ es $n$ en lugar de $n+1$.\r
- Al buscar una base de $C(A)$, usar las columnas de la forma reducida en lugar de las columnas pivote de $A$.\r
\r
## 8. Conexión con computación y checklist\r
\r
Los espacios vectoriales aparecen en códigos detectores y correctores de errores y en criptografía sobre campos finitos como $\\mathbb{F}_2$; también en el procesamiento de señales, en la representación de características y embeddings, y en la compresión de matrices mediante subespacios de baja dimensión (aproximaciones de rango bajo).\r
\r
- [ ] Reconozco ejemplos de espacios vectoriales y compruebo si un subconjunto es subespacio.\r
- [ ] Decido si un conjunto de vectores es dependiente o independiente y exhibo una relación no trivial cuando lo es.\r
- [ ] Obtengo una base, la dimensión y las coordenadas de un vector en un subespacio generado.\r
- [ ] Relaciono el rango, el espacio de columnas y el espacio nulo de una matriz con el número de variables libres.\r
`;export{e as default};