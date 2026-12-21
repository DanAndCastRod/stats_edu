export interface ToolGuideStep {
    title: string
    parameter: string
    detail: string
}

export interface ToolGuide {
    id: string
    title: string
    courseCode: string
    summary: string
    formulaLatex: string
    formulaNote: string
    steps: ToolGuideStep[]
    interpretation: string[]
    pythonTitle: string
    pythonCode: string
}

export const TOOL_GUIDES: Record<string, ToolGuide> = {
    distributions: {
        id: "distributions",
        title: "Workbench de Distribuciones Estadísticas",
        courseCode: "II4D3 / II5A3",
        summary: "Calcula densidades, probabilidades acumuladas y cuantiles críticos para modelos continuos y discretos.",
        formulaLatex: "P(a \\le X \\le b) = \\int_{a}^{b} f(x)\\,dx = F(b) - F(a)",
        formulaNote: "Para distribuciones discretas la integral se reemplaza por la sumatoria de masas de probabilidad P(X = k).",
        steps: [
            {
                title: "1. Selecciona la familia",
                parameter: "Normal, t-Student, Chi², F, Exponencial, Binomial o Poisson",
                detail: "Elige el modelo acorde a la naturaleza de la variable (continua o conteo discreto)."
            },
            {
                title: "2. Define los parámetros poblacionales",
                parameter: "Media (mu), desviación (sigma), grados de libertad (df) o tasa (lambda)",
                detail: "Ajusta los controles para reflejar el proceso real o el estadístico de prueba."
            },
            {
                title: "3. Consulta probabilidad o cuantil",
                parameter: "Valor x de corte o probabilidad acumulada p",
                detail: "Evalúa el área acumulada P(X <= x), cola superior P(X >= x) o el valor crítico inverso."
            }
        ],
        interpretation: [
            "Un p-valor (área en la cola) menor al nivel de significancia alfa (ej. 0.05) evidencia rechazo de la hipótesis nula.",
            "En distribuciones asimétricas (Chi², F, Exponencial), la media excede a la mediana y la cola derecha concentra valores extremos.",
            "Compara el cuantil calculado contra el estadístico muestral para construir intervalos de confianza exactos."
        ],
        pythonTitle: "Cálculo de probabilidades y cuantiles (SciPy)",
        pythonCode: `import numpy as np
from scipy import stats

# Ejemplo: Tiempo de ciclo ~ Normal(mu=42.5 min, sigma=4.2 min)
mu, sigma = 42.5, 4.2
x_lim = 50.0

p_menor = stats.norm.cdf(x_lim, loc=mu, scale=sigma)
p_mayor = 1.0 - p_menor
q_95 = stats.norm.ppf(0.95, loc=mu, scale=sigma)

print("=== DISTRIBUCION NORMAL ===")
print(f"P(X <= {x_lim}) = {p_menor:.4f}")
print(f"P(X >  {x_lim}) = {p_mayor:.4f}")
print(f"Percentil 95 (x_0.95) = {q_95:.3f} min")

# Ejemplo discreto: Llegadas ~ Poisson(lambda=6 por hora)
lam = 6.0
p_exacto = stats.poisson.pmf(8, mu=lam)
p_al_menos_8 = 1.0 - stats.poisson.cdf(7, mu=lam)
print("\\n=== DISTRIBUCION POISSON (lambda=6) ===")
print(f"P(X = 8)  = {p_exacto:.4f}")
print(f"P(X >= 8) = {p_al_menos_8:.4f}")
`
    },
    queueing: {
        id: "queueing",
        title: "Calculadora de Teoría de Colas (M/M/s)",
        courseCode: "II8B3",
        summary: "Modela líneas de espera Markovianas con uno o múltiples servidores y evalúa el costo económico óptimo.",
        formulaLatex: "\\rho = \\frac{\\lambda}{s\\mu} < 1, \\quad L = \\lambda W, \\quad L_q = \\lambda W_q",
        formulaNote: "Ley de Little y condición de estabilidad del sistema en estado estacionario para s servidores paralelos.",
        steps: [
            {
                title: "1. Ingresa tasas de llegada y servicio",
                parameter: "Tasa de llegadas (lambda) y tasa de servicio por servidor (mu)",
                detail: "Asegúrate de usar la misma unidad temporal (clientes/hora o trabajos/minuto)."
            },
            {
                title: "2. Configura capacidad del sistema",
                parameter: "Número de servidores (s) y límite K (si aplica M/M/s/K)",
                detail: "Verifica que la utilización rho = lambda / (s * mu) sea estrictamente menor a 1 en colas infinitas."
            },
            {
                title: "3. Evalúa desempeño y costos",
                parameter: "Costo de espera (Cw) y costo por servidor (Cs)",
                detail: "Compara el número óptimo de servidores que minimiza el costo total esperado por unidad de tiempo."
            }
        ],
        interpretation: [
            "Cuando rho se aproxima a 1 (ej. > 0.85), el tiempo en cola Wq crece de forma no lineal y el sistema se congestiona.",
            "La probabilidad Erlang-C indica la fracción de clientes que encuentran todos los servidores ocupados y deben esperar.",
            "El s óptimo equilibra el costo operativo de añadir estaciones frente al costo de espera de clientes o máquinas."
        ],
        pythonTitle: "Métricas M/M/s y Erlang-C en Python",
        pythonCode: `import math

def mms_metrics(lam: float, mu: float, s: int):
    rho = lam / (s * mu)
    if rho >= 1:
        raise ValueError("Sistema inestable: rho >= 1")
    a = lam / mu
    sum_terms = sum((a ** n) / math.factorial(n) for n in range(s))
    last_term = ((a ** s) / math.factorial(s)) * (1.0 / (1.0 - rho))
    p0 = 1.0 / (sum_terms + last_term)
    erlang_c = last_term * p0
    lq = erlang_c * (rho / (1.0 - rho))
    wq = lq / lam
    w = wq + (1.0 / mu)
    l = lam * w
    return rho, p0, erlang_c, lq, l, wq, w

lam, mu, s = 18.0, 8.0, 3
rho, p0, ec, lq, l, wq, w = mms_metrics(lam, mu, s)
print(f"=== SISTEMA M/M/{s} (lambda={lam}/h, mu={mu}/h) ===")
print(f"Utilizacion (rho) = {rho:.4f}")
print(f"P0 (sistema vacio) = {p0:.4f}")
print(f"Prob. espera Erlang-C = {ec:.4f}")
print(f"Lq = {lq:.3f} clientes | L = {l:.3f} clientes")
print(f"Wq = {wq*60:.2f} min    | W = {w*60:.2f} min")
`
    },
    markov: {
        id: "markov",
        title: "Analizador de Cadenas de Markov (DTMC)",
        courseCode: "II6A2 / MIOE",
        summary: "Analiza matrices de transición en tiempo discreto, evolución a n pasos y vector de estado estacionario.",
        formulaLatex: "\\mathbf{P}^{(n)} = \\mathbf{P}^n, \\quad \\boldsymbol{\\pi}\\mathbf{P} = \\boldsymbol{\\pi}, \\quad \\sum_{j} \\pi_j = 1",
        formulaNote: "Ecuación de Chapman-Kolmogorov y sistema lineal para la distribución estacionaria de cadenas ergódicas.",
        steps: [
            {
                title: "1. Define la matriz de transición P",
                parameter: "Probabilidades p_ij entre estados (2x2 o 3x3)",
                detail: "Cada fila debe sumar exactamente 1.0 para que la matriz sea estocástica."
            },
            {
                title: "2. Fija el horizonte de pasos n",
                parameter: "Número de transiciones n y vector de estado inicial pi(0)",
                detail: "Observa cómo las filas de P^n convergen hacia un vector común en cadenas regulares."
            },
            {
                title: "3. Analiza el largo plazo",
                parameter: "Distribución estacionaria pi y trayectorias Monte Carlo",
                detail: "Contrasta el vector estacionario analítico con las frecuencias relativas simuladas."
            }
        ],
        interpretation: [
            "Cada entrada pi_j representa la proporción de tiempo en el largo plazo que el proceso permanece en el estado j.",
            "El tiempo medio de recurrencia al estado j es m_jj = 1 / pi_j pasos.",
            "Si existe una fila con 1 en la diagonal principal, ese estado es absorbente y la cadena no es irreducible."
        ],
        pythonTitle: "Potencias P^n y estado estacionario (NumPy)",
        pythonCode: `import numpy as np

# Matriz de transicion 3x3 (Operativo, Mantenimiento, Falla)
P = np.array([
    [0.80, 0.15, 0.05],
    [0.60, 0.30, 0.10],
    [0.40, 0.40, 0.20]
])

# Verificar filas suman 1
assert np.allclose(P.sum(axis=1), 1.0)

# Evolucion a n=10 pasos
P10 = np.linalg.matrix_power(P, 10)

# Resolver pi * P = pi  <=>  (P^T - I) * pi = 0 con sum(pi) = 1
A = P.T - np.eye(3)
A[-1, :] = 1.0
b = np.array([0.0, 0.0, 1.0])
pi = np.linalg.solve(A, b)

print("=== MATRIZ P^10 ===")
print(np.round(P10, 4))
print("\\n=== VECTOR ESTACIONARIO pi ===")
for idx, val in enumerate(pi):
    print(f"Estado {idx}: pi = {val:.4f} | Retorno medio = {1/val:.2f} pasos")
`
    },
    economics: {
        id: "economics",
        title: "Ingeniería Económica & Evaluación Financiera",
        courseCode: "II713",
        summary: "Evalúa proyectos de inversión mediante VPN, TIR, relación Beneficio/Costo y periodo de recuperación.",
        formulaLatex: "\\text{VPN} = -I_0 + \\sum_{t=1}^{n} \\frac{FC_t}{(1 + i)^t}",
        formulaNote: "Flujos netos descontados a la Tasa Mínima Atractiva de Retorno (TMAR / costo de oportunidad i).",
        steps: [
            {
                title: "1. Ingresa inversión y tasa de descuento",
                parameter: "Inversión inicial (I0) y tasa de oportunidad (TMAR %)",
                detail: "Registra el desembolso inicial en t = 0 y la tasa anual efectiva exigida por el proyecto."
            },
            {
                title: "2. Carga los flujos de caja netos",
                parameter: "Flujos periódicos FC_1, FC_2, ..., FC_n",
                detail: "Introduce los ingresos menos egresos operativos proyectados en cada periodo."
            },
            {
                title: "3. Revisa indicadores y sensibilidad",
                parameter: "VPN, TIR, B/C y curva VPN vs tasa",
                detail: "Evalúa cuánto margen existe entre la TIR del proyecto y la tasa de descuento."
            }
        ],
        interpretation: [
            "VPN > 0 indica que el proyecto crea valor por encima de la TMAR y es financieramente viable.",
            "Cuando la TIR supera la TMAR en proyectos convencionales (un solo cambio de signo), se acepta la inversión.",
            "Una relación B/C > 1.0 confirma que el valor presente de los beneficios supera el valor presente de los costos."
        ],
        pythonTitle: "Cálculo de VPN, TIR y B/C en Python",
        pythonCode: `import numpy as np

tmar = 0.14
flujos = np.array([-120000.0, 38000.0, 44000.0, 52000.0, 58000.0])
periodos = np.arange(len(flujos))

vpn = np.sum(flujos / ((1.0 + tmar) ** periodos))

# TIR mediante busqueda de raices del polinomio de flujos
raices = np.roots(flujos)
reales = raices[np.isreal(raices)].real
tir_candidatas = [1.0 / r - 1.0 for r in reales if r > 0]
tir = tir_candidatas[0] if tir_candidatas else float("nan")

vp_benef = np.sum(flujos[flujos > 0] / ((1.0 + tmar) ** periodos[flujos > 0]))
vp_costos = -np.sum(flujos[flujos < 0] / ((1.0 + tmar) ** periodos[flujos < 0]))
bc = vp_benef / vp_costos

print("=== EVALUACION FINANCIERA ===")
print(f"TMAR: {tmar*100:.1f}%")
print(f"VPN:  {vpn:,.2f}")
print(f"TIR:  {tir*100:.2f}%")
print(f"B/C:  {bc:.3f} ({'VIABLE' if vpn > 0 else 'NO VIABLE'})")
`
    },
    dea: {
        id: "dea",
        title: "Eficiencia Técnica DEA (CCR Insumo-Orientado)",
        courseCode: "MIOE S2",
        summary: "Mide la eficiencia técnica relativa de unidades de decisión (DMUs) construyendo la frontera envolvente.",
        formulaLatex: "\\min \\theta \\quad \\text{s.a.} \\quad \\sum_{j=1}^{n} \\lambda_j x_{ij} \\le \\theta x_{i0}, \\; \\sum_{j=1}^{n} \\lambda_j y_{rj} \\ge y_{r0}, \\; \\lambda_j \\ge 0",
        formulaNote: "Modelo envolvente CCR orientado a insumos bajo rendimientos constantes a escala (Charnes, Cooper y Rhodes).",
        steps: [
            {
                title: "1. Registra las unidades (DMUs)",
                parameter: "Insumos (X1, X2) y productos (Y) por cada planta o sucursal",
                detail: "Asegúrate de usar variables estrictamente positivas y comparables entre todas las unidades."
            },
            {
                title: "2. Ejecuta la evaluación envolvente",
                parameter: "Puntuación de eficiencia theta para cada DMU",
                detail: "El modelo resuelve un programa lineal por cada unidad evaluada."
            },
            {
                title: "3. Identifica referentes (peers)",
                parameter: "Multiplicadores lambda_j y metas de reducción de insumos",
                detail: "Las DMUs con lambda > 0 conforman el conjunto de referencia para mejorar las unidades ineficientes."
            }
        ],
        interpretation: [
            "theta = 1.00 (100%) indica que la DMU opera sobre la frontera eficiente (si además sus holguras son cero).",
            "Un valor theta = 0.82 implica que la unidad podría producir lo mismo reduciendo proporcionalmente sus insumos en 18%.",
            "Usa la combinación lineal de los peers para fijar metas alcanzables de benchmarking industrial."
        ],
        pythonTitle: "Modelo DEA CCR insumo-orientado (SciPy linprog)",
        pythonCode: `import numpy as np
from scipy.optimize import linprog

# 5 DMUs: 2 insumos (Horas, Costo) y 1 producto (Unidades)
dmus = ["DMU-A", "DMU-B", "DMU-C", "DMU-D", "DMU-E"]
X = np.array([[4, 3], [7, 3], [8, 1], [4, 2], [2, 4]], dtype=float)
Y = np.array([[10], [14], [12], [11], [9]], dtype=float)
n = len(dmus)

print("=== EFICIENCIA TECNICA DEA CCR ===")
for k in range(n):
    # Variables: [theta, lambda_0, ..., lambda_{n-1}]
    c = np.zeros(n + 1)
    c[0] = 1.0
    # Restricciones: sum(lambda_j * x_ij) - theta * x_ik <= 0
    A_in = np.hstack((-X[k].reshape(-1, 1), X.T))
    b_in = np.zeros(X.shape[1])
    # Restricciones: -sum(lambda_j * y_rj) <= -y_rk
    A_out = np.hstack((np.zeros((Y.shape[1], 1)), -Y.T))
    b_out = -Y[k]
    A_ub = np.vstack((A_in, A_out))
    b_ub = np.concatenate((b_in, b_out))
    bounds = [(0, None)] * (n + 1)
    res = linprog(c, A_ub=A_ub, b_ub=b_ub, bounds=bounds, method="highs")
    print(f"{dmus[k]}: theta = {res.x[0]:.4f} | {'Eficiente' if res.x[0] >= 0.9999 else 'Ineficiente'}")
`
    },
    simplex: {
        id: "simplex",
        title: "Resolutor del Método Simplex Primal",
        courseCode: "II7D3 / MIOE S1",
        summary: "Resuelve modelos de programación lineal paso a paso con tablas Simplex, pivoteo y análisis dual.",
        formulaLatex: "\\max Z = \\mathbf{c}^T\\mathbf{x} \\quad \\text{s.a.} \\quad \\mathbf{A}\\mathbf{x} \\le \\mathbf{b}, \\quad \\mathbf{x} \\ge \\mathbf{0}",
        formulaNote: "Forma estándar con variables de holgura para maximización primal y cálculo de precios sombra duales.",
        steps: [
            {
                title: "1. Plantea la función objetivo",
                parameter: "Coeficientes c1, c2, ... de contribución unitaria",
                detail: "Define el margen o utilidad por unidad de cada variable de decisión."
            },
            {
                title: "2. Carga las restricciones de capacidad",
                parameter: "Matriz tecnológica A y disponibilidades b",
                detail: "Ingresa los consumos de recurso por unidad y el límite disponible de cada restricción."
            },
            {
                title: "3. Inspecciona iteraciones y dualidad",
                parameter: "Variable entrante, prueba de la razón mínima y precios sombra",
                detail: "Avanza tabla por tabla hasta que todos los costos reducidos sean óptimos."
            }
        ],
        interpretation: [
            "Cuando la fila objetivo no presenta coeficientes negativos (en maximización), se alcanzó la solución óptima global.",
            "Una holgura igual a cero significa que el recurso es cuello de botella (restricción activa).",
            "El precio sombra indica cuánto aumenta Z* por cada unidad adicional disponible de ese recurso dentro del rango de validez."
        ],
        pythonTitle: "Programación Lineal y precios sombra (SciPy HiGHS)",
        pythonCode: `import numpy as np
from scipy.optimize import linprog

# Maximizar Z = 3*x1 + 5*x2  =>  Minimizar -3*x1 - 5*x2
c = [-3.0, -5.0]
A_ub = [
    [1.0, 0.0],
    [0.0, 2.0],
    [3.0, 2.0],
]
b_ub = [4.0, 12.0, 18.0]

res = linprog(c, A_ub=A_ub, b_ub=b_ub, bounds=[(0, None), (0, None)], method="highs")

print("=== SOLUCION OPTIMA SIMPLEX / HIGHS ===")
print(f"Estado: {res.message}")
print(f"x1* = {res.x[0]:.3f}, x2* = {res.x[1]:.3f}")
print(f"Z*  = {-res.fun:.3f}")
print("Holguras:", np.round(res.slack, 3))
print("Precios sombra:", np.round(-res.ineqlin.marginals, 3))
`
    },
    spc: {
        id: "spc",
        title: "Control Estadístico de Calidad & Capacidad (SPC)",
        courseCode: "II5A3 / II6A2",
        summary: "Construye cartas Shewhart X-barra y R, detecta causas asignables y calcula índices Cp, Cpk y nivel Sigma.",
        formulaLatex: "C_p = \\frac{\\text{USL} - \\text{LSL}}{6\\hat{\\sigma}}, \\quad C_{pk} = \\min\\left(\\frac{\\text{USL} - \\bar{\\bar{X}}}{3\\hat{\\sigma}},\\; \\frac{\\bar{\\bar{X}} - \\text{LSL}}{3\\hat{\\sigma}}\\right)",
        formulaNote: "Capacidad potencial (Cp) y capacidad real centrada (Cpk) con sigma estimado a partir del rango promedio R-barra / d2.",
        steps: [
            {
                title: "1. Configura especificaciones técnicas",
                parameter: "LSL (límite inferior), USL (límite superior) y tamaño de subgrupo n",
                detail: "Ingresa las tolerancias de ingeniería exigidas por el cliente o la norma."
            },
            {
                title: "2. Evalúa las cartas X-barra y R",
                parameter: "Límites de control LCS / LCI a +-3 sigma",
                detail: "Verifica primero estabilidad en la carta R (dispersión) y luego en la carta X-barra (centrado)."
            },
            {
                title: "3. Analiza capacidad del proceso",
                parameter: "Índices Cp, Cpk, Cpm y defectos estimados en PPM",
                detail: "Compara Cp contra Cpk para diagnosticar si el problema es variabilidad o descentrado."
            }
        ],
        interpretation: [
            "Solo es válido interpretar Cp y Cpk si el proceso está bajo control estadístico en las cartas X-barra y R.",
            "Cpk >= 1.33 es el estándar industrial mínimo para procesos capaces; Cpk < 1.00 indica producción fuera de tolerancia.",
            "Si Cp es alto pero Cpk es bajo, basta con recentrar la media del proceso hacia el valor objetivo."
        ],
        pythonTitle: "Cartas X-barra/R e índices Cp/Cpk en Python",
        pythonCode: `import numpy as np
from scipy import stats

# 6 subgrupos de tamano n=4 (d2 = 2.059, A2 = 0.729)
subgrupos = np.array([
    [10.02, 9.98, 10.05, 10.01],
    [10.04, 10.00, 9.97, 10.03],
    [9.99, 10.01, 10.02, 9.96],
    [10.06, 10.03, 10.01, 10.04],
    [9.98, 10.02, 10.00, 9.99],
    [10.03, 10.01, 10.05, 10.02],
])
lsl, usl = 9.90, 10.10
d2, a2 = 2.059, 0.729

medias = subgrupos.mean(axis=1)
rangos = subgrupos.max(axis=1) - subgrupos.min(axis=1)
x_doble = medias.mean()
r_bar = rangos.mean()
sigma_hat = r_bar / d2

cp = (usl - lsl) / (6.0 * sigma_hat)
cpk = min((usl - x_doble) / (3.0 * sigma_hat), (x_doble - lsl) / (3.0 * sigma_hat))
p_defecto = stats.norm.cdf(lsl, x_doble, sigma_hat) + (1 - stats.norm.cdf(usl, x_doble, sigma_hat))

print("=== CONTROL ESTADISTICO DE CALIDAD ===")
print(f"X-doble = {x_doble:.4f} | R-barra = {r_bar:.4f} | sigma_hat = {sigma_hat:.4f}")
print(f"LCS_X = {x_doble + a2*r_bar:.4f} | LCI_X = {x_doble - a2*r_bar:.4f}")
print(f"Cp = {cp:.3f} | Cpk = {cpk:.3f} | PPM estimados = {p_defecto*1e6:.1f}")
`
    },
    inventory: {
        id: "inventory",
        title: "Optimizador de Inventarios & Lote Económico (EOQ / ROP)",
        courseCode: "II723 / II8B3",
        summary: "Determina el tamaño óptimo de pedido Q*, punto de reorden ROP y stock de seguridad bajo demanda variable.",
        formulaLatex: "Q^* = \\sqrt{\\frac{2DS}{H}}, \\quad \\text{ROP} = \\bar{d}\\cdot L + z_{\\alpha}\\sigma_d\\sqrt{L}",
        formulaNote: "Balance entre costo anual de ordenar (S) y mantener (H), más cobertura probabilística durante el tiempo de entrega L.",
        steps: [
            {
                title: "1. Ingresa demanda y costos logísticos",
                parameter: "Demanda anual (D), costo por pedido (S) y costo de mantener (H)",
                detail: "Verifica que H esté expresado por unidad y por año en la misma moneda que S."
            },
            {
                title: "2. Define incertidumbre y tiempo de entrega",
                parameter: "Lead time (L), desviación diaria (sigma_d) y nivel de servicio (%)",
                detail: "Un mayor nivel de servicio exige un cuantil z más alto y mayor inventario de seguridad."
            },
            {
                title: "3. Analiza la curva de costo total",
                parameter: "Lote óptimo Q*, pedidos/año y costo total anual",
                detail: "Observa la zona plana alrededor de Q* donde el costo total es poco sensible a pequeños ajustes del lote."
            }
        ],
        interpretation: [
            "En Q*, el costo anual de ordenar iguala exactamente al costo anual de mantener inventario de ciclo.",
            "El stock de seguridad SS = z * sigma_d * sqrt(L) protege contra quiebres durante el tiempo de reposición.",
            "Cuando el inventario disponible cae a ROP, se debe emitir una nueva orden de tamaño Q*."
        ],
        pythonTitle: "Cálculo EOQ, Stock de Seguridad y ROP",
        pythonCode: `import math
from scipy import stats

D = 12000.0        # Demanda anual (unidades/anio)
S = 180.0          # Costo por orden
H = 4.5            # Costo de mantener por unidad-anio
dias_anio = 300.0
L = 6.0            # Lead time (dias)
sigma_d = 12.0     # Desviacion demanda diaria
nivel_servicio = 0.95

q_star = math.sqrt((2.0 * D * S) / H)
d_bar = D / dias_anio
z = stats.norm.ppf(nivel_servicio)
ss = z * sigma_d * math.sqrt(L)
rop = d_bar * L + ss
costo_total = (D / q_star) * S + (q_star / 2.0) * H

print("=== POLITICA DE INVENTARIO (Q*, ROP) ===")
print(f"Lote optimo Q*      = {q_star:.1f} unidades")
print(f"Ordenes por anio    = {D / q_star:.2f}")
print(f"Stock seguridad SS  = {ss:.1f} unidades (z={z:.3f})")
print(f"Punto reorden ROP   = {rop:.1f} unidades")
print(f"Costo anual ciclo   = {costo_total:,.2f}")
`
    },
    forecasting: {
        id: "forecasting",
        title: "Pronósticos de Demanda & Series de Tiempo",
        courseCode: "II723 / IO123",
        summary: "Compara Suavizamiento Exponencial Simple (SES), modelo lineal de Holt y Promedios Móviles con diagnóstico de error.",
        formulaLatex: "F_{t+1} = \\alpha D_t + (1 - \\alpha) F_t, \\quad \\text{MAPE} = \\frac{100\\%}{n}\\sum_{t=1}^{n}\\left|\\frac{D_t - F_t}{D_t}\\right|",
        formulaNote: "Actualización recursiva exponencial con factor de suavizamiento alfa en (0, 1) y error porcentual absoluto medio.",
        steps: [
            {
                title: "1. Selecciona el método de pronóstico",
                parameter: "SES, Holt (tendencia) o Promedio Móvil (k)",
                detail: "Usa SES para series estacionarias y Holt cuando exista tendencia creciente o decreciente."
            },
            {
                title: "2. Calibra los parámetros de suavizamiento",
                parameter: "Alfa (nivel), Beta (tendencia) o ventana k",
                detail: "Valores altos de alfa reaccionan rápido a cambios recientes pero amplifican el ruido."
            },
            {
                title: "3. Valida errores y sesgo",
                parameter: "MAD, MAPE y Señal de Rastreo (Tracking Signal)",
                detail: "Compara el desempeño entre modelos eligiendo el de menor MAPE y sesgo controlado."
            }
        ],
        interpretation: [
            "Un MAPE menor al 10% suele considerarse alta precisión en demanda industrial; entre 10% y 20% es bueno.",
            "Si la Señal de Rastreo sale del rango [-4, +4], el pronóstico presenta sesgo sistemático y debe recalibrarse.",
            "Valida siempre que los residuos no muestren estacionalidad no modelada."
        ],
        pythonTitle: "Suavizamiento Exponencial Simple y MAPE (NumPy)",
        pythonCode: `import numpy as np

demanda = np.array([120, 128, 125, 134, 140, 138, 146, 152, 149, 158], dtype=float)
alpha = 0.35

pronostico = np.zeros_like(demanda)
pronostico[0] = demanda[0]
for t in range(1, len(demanda)):
    pronostico[t] = alpha * demanda[t - 1] + (1.0 - alpha) * pronostico[t - 1]

errores = demanda[1:] - pronostico[1:]
mad = np.mean(np.abs(errores))
mape = np.mean(np.abs(errores / demanda[1:])) * 100.0
tracking_signal = np.sum(errores) / mad
prox = alpha * demanda[-1] + (1.0 - alpha) * pronostico[-1]

print("=== SUAVIZAMIENTO EXPONENCIAL SIMPLE ===")
print(f"Alpha = {alpha} | Pronostico t+1 = {prox:.2f}")
print(f"MAD   = {mad:.2f} | MAPE = {mape:.2f}%")
print(f"Tracking Signal = {tracking_signal:.2f}")
`
    },
    cpm: {
        id: "cpm",
        title: "Optimizador de Redes de Proyectos (CPM / PERT)",
        courseCode: "II7D3 / II8B3 / MIOE",
        summary: "Determina ruta crítica, holguras y probabilidad PERT de cumplir el plazo objetivo del proyecto.",
        formulaLatex: "t_e = \\frac{a + 4m + b}{6}, \\quad \\sigma^2 = \\left(\\frac{b - a}{6}\\right)^2, \\quad Z = \\frac{T_{\\text{obj}} - T_E}{\\sqrt{\\sum_{i \\in RC} \\sigma_i^2}}",
        formulaNote: "Duración esperada Beta, varianza de actividad y probabilidad normal acumulada a lo largo de la ruta crítica RC.",
        steps: [
            {
                title: "1. Define actividades y precedencias",
                parameter: "Lista de tareas, predecesoras y tiempos (a, m, b)",
                detail: "Asegúrate de que la red sea acíclica y cada actividad tenga sus tiempos optimista, probable y pesimista."
            },
            {
                title: "2. Ejecuta pases adelante y atrás",
                parameter: "Tiempos tempranos (ES, EF) y tardíos (LS, LF)",
                detail: "Las actividades con holgura total H = LS - ES = 0 conforman la ruta crítica."
            },
            {
                title: "3. Evalúa el riesgo de plazo",
                parameter: "Plazo objetivo T_obj y probabilidad P(T <= T_obj)",
                detail: "Suma únicamente las varianzas de las actividades críticas para estimar el riesgo del cronograma."
            }
        ],
        interpretation: [
            "Cualquier retraso en una actividad de la ruta crítica (holgura = 0) desplaza directamente la fecha fin del proyecto.",
            "Una probabilidad P(T <= T_obj) inferior al 80% advierte riesgo alto de incumplimiento y sugiere compresión (crashing).",
            "Actividades con holgura positiva permiten nivelar recursos sin afectar el plazo total."
        ],
        pythonTitle: "Cálculo PERT y probabilidad de plazo (SciPy)",
        pythonCode: `import math
from scipy import stats

# Actividades de la ruta critica: (nombre, optimista a, probable m, pesimista b)
ruta_critica = [
    ("A - Diseno", 3, 5, 7),
    ("C - Compras", 4, 6, 10),
    ("E - Montaje", 5, 8, 13),
    ("G - Pruebas", 2, 3, 6),
]

t_total = 0.0
var_total = 0.0
print("=== RUTA CRITICA PERT ===")
for nombre, a, m, b in ruta_critica:
    te = (a + 4 * m + b) / 6.0
    var = ((b - a) / 6.0) ** 2
    t_total += te
    var_total += var
    print(f"{nombre:14s}: te = {te:.2f} | var = {var:.3f}")

plazo_obj = 25.0
sigma_proy = math.sqrt(var_total)
z = (plazo_obj - t_total) / sigma_proy
prob = stats.norm.cdf(z)

print(f"\\nDuracion esperada TE = {t_total:.2f} semanas | sigma = {sigma_proy:.2f}")
print(f"Probabilidad de terminar en <= {plazo_obj} sem: {prob*100:.2f}% (Z={z:.2f})")
`
    }
}

export const TOOL_GUIDE_LIST: ToolGuide[] = Object.values(TOOL_GUIDES)
