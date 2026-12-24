var e=`# Funciones de varias variables y derivadas parciales\r
\r
> Guía de estudio elaborada a partir del temario de Cálculo Vectorial (periodo 202420, Intensivo Feb 2024). No sustituye los apuntes de clase ni las correcciones del docente.\r
\r
## 1. Definición, dominio y representación\r
\r
Una **función real de varias variables** es una función $f:D\\subseteq\\mathbb{R}^n\\to\\mathbb{R}$, donde $D$ es su dominio. En el caso de dos variables se escribe $z=f(x,y)$; en tres, $w=f(x,y,z)$. La **gráfica** de $z=f(x,y)$ es el conjunto $\\{(x,y,f(x,y)):(x,y)\\in D\\}\\subseteq\\mathbb{R}^3$, y las **curvas de nivel** son los conjuntos $f(x,y)=k$ en el plano $xy$. Para $w=f(x,y,z)$ se habla de superficies de nivel.\r
\r
El dominio se obtiene imponiendo las restricciones de cada expresión (denominadores no nulos, radicandos de índice par no negativos, argumentos de logaritmos positivos) y **intersectando** las condiciones:\r
\r
- $f(x,y)=\\sqrt{9-x^2-y^2}$: dominio $x^2+y^2\\le9$ (disco cerrado de radio $3$), recorrido $[0,3]$; su gráfica es el hemisferio superior de la esfera de radio $3$.\r
- $g(x,y)=\\ln(x+y-1)$: dominio $x+y>1$ (semiplano abierto).\r
- $h(x,y,z)=\\dfrac{1}{\\sqrt{x^2+y^2+z^2-1}}$: dominio $x^2+y^2+z^2>1$ (exterior de la esfera unitaria).\r
\r
## 2. Límite y continuidad\r
\r
Se escribe $\\lim_{(x,y)\\to(a,b)}f(x,y)=L$ si para cada $\\varepsilon>0$ existe $\\delta>0$ tal que\r
\r
$$\r
0<\\sqrt{(x-a)^2+(y-b)^2}<\\delta\\quad\\Longrightarrow\\quad \\lvert f(x,y)-L\\rvert<\\varepsilon.\r
$$\r
\r
El punto $(a,b)$ no necesita pertenecer al dominio para que el límite exista. Si $(a,b)\\in D$, $f$ es **continua** en $(a,b)$ cuando $\\lim_{(x,y)\\to(a,b)}f(x,y)=f(a,b)$. Las sumas, productos, cocientes (con denominador no nulo) y composiciones de funciones continuas son continuas donde están definidas.\r
\r
**Para demostrar que un límite no existe** se usa el criterio de trayectorias: si dos trayectorias que tienden a $(a,b)$ producen límites distintos, el límite no existe.\r
\r
- $\\displaystyle\\lim_{(x,y)\\to(0,0)}\\frac{xy}{x^2+y^2}$ no existe: por $y=mx$ el cociente vale $\\frac{m}{1+m^2}$, que depende de $m$ (por $y=0$ da $0$; por $y=x$ da $1/2$).\r
- $\\displaystyle\\lim_{(x,y)\\to(0,0)}\\frac{x^2y}{x^4+y^2}$ tampoco existe: por cualquier recta $y=mx$ el límite es $0$, pero por $y=x^2$ vale $1/2$. Por tanto, **probar solo rectas no basta** para concluir que un límite existe.\r
\r
**Para demostrar que un límite existe** se acota con desigualdades y se aplica el teorema del encaje. Por ejemplo,\r
\r
$$\r
\\left\\lvert\\frac{x^2y}{x^2+y^2}\\right\\rvert=\\frac{x^2}{x^2+y^2}\\lvert y\\rvert\\le\\lvert y\\rvert\\longrightarrow0,\r
$$\r
\r
de modo que $\\lim_{(x,y)\\to(0,0)}\\frac{x^2y}{x^2+y^2}=0$. Si se define $f(0,0)=0$, la función queda continua en el origen.\r
\r
## 3. Incremento, derivadas parciales y diferencial total\r
\r
Estos tres conceptos no son intercambiables.\r
\r
**Incremento.** Para $z=f(x,y)$, el incremento al pasar de $(x,y)$ a $(x+\\Delta x,y+\\Delta y)$ es la variación exacta\r
\r
$$\r
\\Delta z=f(x+\\Delta x,y+\\Delta y)-f(x,y).\r
$$\r
\r
**Incremento parcial.** Si solo cambia $x$ (con $y$ fija), el incremento parcial es $\\Delta_x z=f(x+\\Delta x,y)-f(x,y)$; si solo cambia $y$, $\\Delta_y z=f(x,y+\\Delta y)-f(x,y)$. El incremento total $\\Delta z$ recoge ambos cambios a la vez y, en general, no coincide con la suma $\\Delta_x z+\\Delta_y z$: por ejemplo, para $z=xy$ se tiene $\\Delta z=y\\,\\Delta x+x\\,\\Delta y+\\Delta x\\,\\Delta y$, mientras que $\\Delta_x z+\\Delta_y z=y\\,\\Delta x+x\\,\\Delta y$.\r
\r
**Derivadas parciales.** La derivada parcial respecto de $x$ en $(a,b)$ es\r
\r
$$\r
f_x(a,b)=\\lim_{h\\to0}\\frac{f(a+h,b)-f(a,b)}{h},\r
$$\r
\r
y de forma análoga $f_y(a,b)=\\lim_{k\\to0}\\frac{f(a,b+k)-f(a,b)}{k}$. Miden la razón de cambio respecto de una variable **manteniendo las demás fijas**; geométricamente, $f_x(a,b)$ es la pendiente de la recta tangente a la traza $y=b$ de la superficie en el punto $(a,b,f(a,b))$, y $f_y$ la pendiente de la traza $x=a$. Para calcularlas se derivan las expresiones tratando las otras variables como constantes: si $z=x^2y^3$, entonces $z_x=2xy^3$ y $z_y=3x^2y^2$; en $(2,1)$, $z_x=4$ y $z_y=12$.\r
\r
Las derivadas de segundo orden se escriben $f_{xx}$, $f_{xy}$, $f_{yx}$, $f_{yy}$. El **teorema de Clairaut (Schwarz)** afirma que si $f_{xy}$ y $f_{yx}$ son continuas en una vecindad, entonces $f_{xy}=f_{yx}$.\r
\r
**Diferencial total.** $z=f(x,y)$ es **diferenciable** en $(a,b)$ si el incremento puede escribirse como\r
\r
$$\r
\\Delta z=f_x(a,b)\\,\\Delta x+f_y(a,b)\\,\\Delta y+\\varepsilon_1\\Delta x+\\varepsilon_2\\Delta y,\r
\\qquad \\varepsilon_1,\\varepsilon_2\\to0\\ \\text{cuando}\\ (\\Delta x,\\Delta y)\\to(0,0).\r
$$\r
\r
En ese caso, el **diferencial total** es\r
\r
$$\r
dz=f_x(a,b)\\,dx+f_y(a,b)\\,dy,\r
$$\r
\r
y para incrementos pequeños $\\Delta z\\approx dz$. Una condición **suficiente** (no necesaria) de diferenciabilidad es que las derivadas parciales sean continuas en una vecindad de $(a,b)$. Ser diferenciable implica continuidad y existencia de las parciales, pero el recíproco es falso: $f(x,y)=x^2y/(x^2+y^2)$ para $(x,y)\\ne(0,0)$, con $f(0,0)=0$, es continua, tiene $f_x(0,0)=f_y(0,0)=0$, pero no es diferenciable en el origen (por $y=x$, $\\left\\lvert f(h,h)\\right\\rvert/\\sqrt{2h^2}=1/(2\\sqrt2)\\not\\to0$).\r
\r
**Ejemplo comparativo.** Para $z=x^2y^3$ en $(2,1)$ con $\\Delta x=0{,}01$ y $\\Delta y=-0{,}02$:\r
\r
- Valor exacto: $z(2{,}01;0{,}98)=(2{,}01)^2(0{,}98)^3=3{,}8025097992$, luego $\\Delta z=-0{,}1974902008$.\r
- Diferencial: $dz=4(0{,}01)+12(-0{,}02)=0{,}04-0{,}24=-0{,}20$.\r
- Error: $\\lvert\\Delta z-dz\\rvert=0{,}0025098\\approx1{,}27\\%$ del $\\lvert\\Delta z\\rvert$; si los incrementos se hacen más pequeños, la aproximación mejora.\r
\r
En resumen: el **incremento** es el cambio exacto; las **derivadas parciales** son razones de cambio univariantes con las otras variables congeladas; el **diferencial total** combina todas las parciales para aproximar linealmente el incremento cuando las variaciones son pequeñas.\r
\r
## 4. Regla de la cadena y diagrama de árbol\r
\r
Si $z=f(x_1,\\dots,x_n)$ y cada $x_i=x_i(t_1,\\dots,t_m)$, entonces\r
\r
$$\r
\\frac{\\partial z}{\\partial t_j}=\\sum_{i=1}^{n}\\frac{\\partial f}{\\partial x_i}\\frac{\\partial x_i}{\\partial t_j},\r
\\qquad j=1,\\dots,m.\r
$$\r
\r
Casos frecuentes:\r
\r
- $z=f(x,y)$ con $x=x(t)$, $y=y(t)$:\r
$$\r
\\frac{dz}{dt}=\\frac{\\partial f}{\\partial x}\\frac{dx}{dt}+\\frac{\\partial f}{\\partial y}\\frac{dy}{dt}.\r
$$\r
- $z=f(x,y)$ con $x=x(s,t)$, $y=y(s,t)$:\r
$$\r
\\frac{\\partial z}{\\partial s}=f_x\\,x_s+f_y\\,y_s,\\qquad\r
\\frac{\\partial z}{\\partial t}=f_x\\,x_t+f_y\\,y_t.\r
$$\r
\r
El **diagrama de árbol** organiza estas dependencias: la variable dependiente en la raíz, las variables intermedias en el nivel siguiente y las independientes en las hojas. La derivada respecto de una hoja es la **suma de los productos** de las derivadas parciales a lo largo de cada camino desde la raíz hasta esa hoja:\r
\r
\`\`\`text\r
            z\r
          /   \\\r
         x     y\r
        / \\   / \\\r
       s   t s   t\r
\`\`\`\r
\r
**Ejemplo.** Sea $z=x^2y+y^2$, con $x=st$ y $y=s+t$. Entonces $z_x=2xy$, $z_y=x^2+2y$, $x_s=t$, $x_t=s$, $y_s=1$, $y_t=1$. En $s=1$, $t=2$ se tiene $x=2$, $y=3$, $z_x=12$, $z_y=10$, y\r
\r
$$\r
z_s=z_x x_s+z_y y_s=12(2)+10(1)=34,\\qquad\r
z_t=z_x x_t+z_y y_t=12(1)+10(1)=22.\r
$$\r
\r
Comprobación por sustitución directa: $z(s,t)=s^2t^2(s+t)+(s+t)^2$; derivando respecto de $s$ y evaluando en $(1,2)$ resulta $2(1)(4)(3)+4+6=34$, y respecto de $t$, $2(1)(2)(3)+4+6=22$.\r
\r
**Derivación implícita.** Si $F(x,y,z)=0$ define a $z=z(x,y)$ cerca de un punto con $F_z\\ne0$, el diagrama de árbol para $F(x,y,z(x,y))=0$ da $F_x+F_z z_x=0$, de donde $z_x=-F_x/F_z$ y, análogamente, $z_y=-F_y/F_z$. Para $x^2+y^2+z^2=9$ en $(1,2,2)$: $z_x=-2x/(2z)=-1/2$ y $z_y=-y/z=-1$.\r
\r
## 5. Errores comunes\r
\r
- Confundir $\\Delta z$ con $dz$: la igualdad $\\Delta z=f_x\\Delta x+f_y\\Delta y$ solo es exacta para funciones lineales; en general es una aproximación.\r
- Creer que la existencia de derivadas parciales implica continuidad o diferenciabilidad.\r
- Concluir que un límite existe porque todas las rectas $y=mx$ dan lo mismo; para probar existencia hacen falta cotas o coordenadas adecuadas.\r
- Afirmar $f_{xy}=f_{yx}$ sin comprobar continuidad de las parciales mixtas.\r
- En el diagrama de árbol, olvidar ramas, sumar productos que no corresponden a un camino raíz-hoja o no multiplicar todas las derivadas intermedias del camino.\r
- Al derivar implícitamente, tratar $z$ como constante o perder el signo negativo en $z_x=-F_x/F_z$.\r
\r
## 6. Conexión con computación y checklist\r
\r
Las derivadas parciales y la regla de la cadena son la base del descenso por gradiente y de la retropropagación en redes neuronales; el diferencial total se usa en propagación de errores y análisis de sensibilidad, y las derivadas parciales aparecen en termodinámica y optimización de procesos.\r
\r
- [ ] Determino dominios y reconozco curvas y superficies de nivel.\r
- [ ] Distingo límite, continuidad y trayectorias; uso cotas o trayectorias según corresponda.\r
- [ ] Calculo derivadas parciales de primer y segundo orden y compruebo el teorema de Clairaut.\r
- [ ] Explico con un ejemplo la diferencia entre incremento, derivada parcial y diferencial total.\r
- [ ] Aplico la regla de la cadena con diagrama de árbol y la derivación implícita.\r
`;export{e as default};