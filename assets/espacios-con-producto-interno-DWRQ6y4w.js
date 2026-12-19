var e=`# Espacios con producto interno

> Guía de estudio elaborada a partir del temario del cuaderno (periodo 202415, 2024). No sustituye los apuntes de clase ni las correcciones del docente.

## 1. Producto interno, norma y distancia

Un **producto interno** sobre un espacio vectorial $V$ sobre $\\mathbb{R}$ es una función $\\langle\\cdot,\\cdot\\rangle:V\\times V\\to\\mathbb{R}$ que cumple:

- Simetría: $\\langle u,v\\rangle=\\langle v,u\\rangle$.
- Bilinealidad: es lineal en cada argumento.
- Definida positiva: $\\langle v,v\\rangle\\ge 0$ para todo $v$, y $\\langle v,v\\rangle=0$ si y solo si $v=0$.

Sobre $V$ complejo se pide **simetría hermítica** $\\langle u,v\\rangle=\\overline{\\langle v,u\\rangle}$, linealidad en el primer argumento y conjugada-linealidad en el segundo (en algunos textos se invierte la convención; hay que mantenerla en todos los cálculos), y $\\langle v,v\\rangle\\ge 0$ con igualdad solo para $v=0$. En particular $\\langle v,v\\rangle\\in\\mathbb{R}$.

**Ejemplos:** en $\\mathbb{R}^n$, el producto punto $\\langle u,v\\rangle=u\\cdot v=\\sum_{i=1}^n u_iv_i$; en $\\mathbb{C}^n$, $\\langle u,v\\rangle=\\sum_{i=1}^n u_i\\overline{v_i}$; en polinomios o funciones continuas sobre $\\mathbb{R}$, $\\langle f,g\\rangle=\\int_a^b f(x)g(x)\\,dx$; sobre $\\mathbb{C}$, $\\langle f,g\\rangle=\\int_a^b f(x)\\overline{g(x)}\\,dx$.

La **norma** (o longitud) inducida es $\\|v\\|=\\sqrt{\\langle v,v\\rangle}$, y la **distancia** entre $u$ y $v$ es $d(u,v)=\\|u-v\\|$. Propiedades: $\\|v\\|\\ge 0$ con igualdad solo para $v=0$; $\\|cv\\|=|c|\\,\\|v\\|$; **desigualdad de Cauchy–Schwarz**

$$
|\\langle u,v\\rangle|\\le \\|u\\|\\,\\|v\\|,
$$

con igualdad si y solo si $u$ y $v$ son linealmente dependientes; y **desigualdad triangular** $\\|u+v\\|\\le\\|u\\|+\\|v\\|$. Si $v\\ne 0$, el vector $v/\\|v\\|$ es unitario y se obtiene al **normalizar** $v$.

## 2. Ortogonalidad, bases ortogonales y proyecciones

Dos vectores $u,v$ son **ortogonales** ($u\\perp v$) si $\\langle u,v\\rangle=0$. El vector nulo es ortogonal a todos. Un conjunto es **ortogonal** si sus elementos son no nulos y ortogonales dos a dos; es **ortonormal** si además todos tienen norma $1$.

Todo conjunto ortogonal de vectores no nulos es linealmente independiente. En efecto, si $\\sum_i c_iv_i=0$, al tomar producto interno con $v_j$ se obtiene $c_j\\|v_j\\|^2=0$, y como $\\|v_j\\|\\ne 0$, $c_j=0$. En consecuencia, un conjunto ortogonal de $n$ vectores no nulos en un espacio de dimensión $n$ es una base; si es ortonormal, se simplifican las coordenadas:

- Si $B=\\{u_1,\\dots,u_n\\}$ es base ortogonal, $v=\\sum_{i=1}^n \\dfrac{\\langle v,u_i\\rangle}{\\|u_i\\|^2}u_i$.
- Si $B=\\{q_1,\\dots,q_n\\}$ es base ortonormal, $v=\\sum_{i=1}^n \\langle v,q_i\\rangle q_i$.

Para un subespacio $W$ con base ortogonal $\\{u_1,\\dots,u_k\\}$, la **proyección ortogonal** de $v$ sobre $W$ es $\\operatorname{proy}_W(v)=\\sum_{i=1}^k \\frac{\\langle v,u_i\\rangle}{\\|u_i\\|^2}u_i$; el vector $v-\\operatorname{proy}_W(v)$ es ortogonal a $W$ y $\\operatorname{proy}_W(v)$ es el vector de $W$ más cercano a $v$.

## 3. Ortogonalización de Gram–Schmidt

Toda base $\\{v_1,\\dots,v_n\\}$ de un espacio con producto interno se transforma en una base ortogonal $\\{u_1,\\dots,u_n\\}$ del mismo espacio, con el mismo orden de generación, mediante:

$$
u_1=v_1,\\qquad
u_k=v_k-\\sum_{i=1}^{k-1}\\frac{\\langle v_k,u_i\\rangle}{\\langle u_i,u_i\\rangle}\\,u_i,
\\quad k=2,\\dots,n.
$$

Si se desea una base ortonormal, se normaliza al final: $q_k=u_k/\\|u_k\\|$. En cada paso se resta a $v_k$ su proyección sobre el subespacio generado por los vectores ya ortogonalizados; por eso no se usan los $v_i$ originales en las proyecciones. Como la base original es independiente, $u_k\\ne 0$ en cada paso. Además, $\\operatorname{gen}\\{u_1,\\dots,u_k\\}=\\operatorname{gen}\\{v_1,\\dots,v_k\\}$ para todo $k$.

**Ejemplo resuelto.** Ortogonalizamos en $\\mathbb{R}^3$ (producto punto usual) los vectores

$$
v_1=(1,1,0),\\qquad v_2=(1,0,1),\\qquad v_3=(0,1,1).
$$

Su determinante como filas es $-2\\ne 0$, así que forman una base. Aplicamos Gram–Schmidt:

$$
u_1=v_1=(1,1,0),\\qquad \\|u_1\\|^2=2.
$$

$$
u_2=v_2-\\frac{v_2\\cdot u_1}{u_1\\cdot u_1}u_1
=(1,0,1)-\\frac{1}{2}(1,1,0)=\\left(\\frac12,-\\frac12,1\\right).
$$

Para evitar fracciones, tomamos $u_2'=(1,-1,2)=2u_2$, que sigue siendo ortogonal a $u_1$ y genera el mismo subespacio. Ahora $\\|u_2'\\|^2=1+1+4=6$ y $v_3\\cdot u_1=1$, $v_3\\cdot u_2'=0-1+2=1$, luego

$$
u_3'=v_3-\\frac{v_3\\cdot u_1}{\\|u_1\\|^2}u_1-\\frac{v_3\\cdot u_2'}{\\|u_2'\\|^2}u_2'
=(0,1,1)-\\frac12(1,1,0)-\\frac16(1,-1,2)=\\left(-\\frac23,\\frac23,\\frac23\\right).
$$

Multiplicando por $\\frac32$ (escalar no nulo), obtenemos $(-1,1,1)$. La base ortogonal es

$$
\\{(1,1,0),\\ (1,-1,2),\\ (-1,1,1)\\},
$$

y se comprueba que los tres productos internos cruzados son $0$. Sus normas son $\\sqrt2$, $\\sqrt6$ y $\\sqrt3$; normalizando resulta la base ortonormal

$$
\\left\\{
\\left(\\frac1{\\sqrt2},\\frac1{\\sqrt2},0\\right),\\
\\left(\\frac1{\\sqrt6},-\\frac1{\\sqrt6},\\frac2{\\sqrt6}\\right),\\
\\left(-\\frac1{\\sqrt3},\\frac1{\\sqrt3},\\frac1{\\sqrt3}\\right)
\\right\\}.
$$

## 4. Matriz ortogonal

Una matriz $Q\\in M_n(\\mathbb{R})$ es **ortogonal** si

$$
Q^TQ=QQ^T=I_n,
$$

es decir, $Q^{-1}=Q^T$. Esto equivale a que sus columnas forman una base ortonormal de $\\mathbb{R}^n$ con el producto punto; también equivale a que sus filas son ortonormales. Una matriz ortogonal conserva el producto interno y la norma:

$$
(Qx)\\cdot(Qy)=x^TQ^TQy=x\\cdot y,\\qquad \\|Qx\\|=\\|x\\|.
$$

Además, $(\\det Q)^2=\\det(Q^TQ)=1$, así que $\\det Q=\\pm 1$: las rotaciones tienen determinante $1$ y las reflexiones $-1$. El recíproco no es cierto: $\\det Q=\\pm1$ no garantiza que $Q$ sea ortogonal (por ejemplo, $\\operatorname{diag}(2,1/2)$ tiene determinante $1$ pero no conserva la norma). En el plano, la rotación de ángulo $\\theta$,

$$
R_\\theta=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\ \\sin\\theta&\\cos\\theta\\end{pmatrix},
$$

es ortogonal, pues sus columnas son ortonormales y $R_\\theta^TR_\\theta=I_2$. El análogo complejo de una matriz ortogonal es una **matriz unitaria**, que cumple $Q^*Q=I$, donde $Q^*=\\overline{Q}^T$ es la traspuesta conjugada.

## 5. Conexión con matrices, computación y errores comunes

En álgebra lineal numérica, Gram–Schmidt conduce a la factorización **QR** ($A=QR$, con $Q$ ortogonal y $R$ triangular superior), usada para resolver mínimos cuadrados y problemas de valores propios. Las matrices ortogonales son muy estables numéricamente porque conservan la norma y tienen número de condición $1$; en gráficos por computadora representan rotaciones y reflexiones, y en aprendizaje automático la similitud coseno compara vectores normalizados. La ortogonalización también aparece en procesamiento de señales (bases ortonormales, Fourier) y en el cálculo de componentes principales.

**Errores comunes:**

- En $\\mathbb{C}^n$, olvidar el conjugado en el segundo argumento o tratar $\\langle u,v\\rangle$ como lineal en ambos.
- Confundir ortogonal con ortonormal: ortogonal solo exige productos cruzados nulos; ortonormal exige además norma $1$.
- Incluir el vector $0$ en una base ortogonal o suponer que un conjunto ortogonal que contiene a $0$ es linealmente independiente.
- En Gram–Schmidt, restar proyecciones sobre los $v_i$ originales en lugar de sobre los $u_i$ ya ortogonalizados, u olvidar que $u_2$ debe corregirse antes de calcular $u_3$.
- Confundir $Q^{-1}=Q^T$ con $Q^T=Q$ o creer que $\\det Q=\\pm1$ basta para ser ortogonal.
- Calcular $\\|v\\|=\\langle v,v\\rangle$ en lugar de $\\sqrt{\\langle v,v\\rangle}$.

## 6. Mini checklist de dominio

- [ ] Verifico los axiomas de producto interno en $\\mathbb{R}^n$ y $\\mathbb{C}^n$ y calculo normas y distancias.
- [ ] Uso Cauchy–Schwarz y la desigualdad triangular, y normalizo vectores no nulos.
- [ ] Explico por qué todo conjunto ortogonal de vectores no nulos es linealmente independiente.
- [ ] Calculo coordenadas en una base ortogonal u ortonormal y proyecciones ortogonales.
- [ ] Aplico Gram–Schmidt paso a paso y obtengo una base ortonormal.
- [ ] Reconozco y verifico matrices ortogonales, su inversa y su efecto sobre normas y productos internos.
`;export{e as default};