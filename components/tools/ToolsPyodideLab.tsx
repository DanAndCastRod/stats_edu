"use client"

import React, { useCallback, useEffect, useState } from "react"
import {
    BookOpen,
    Terminal,
    Play,
    RotateCcw,
    Copy,
    Check,
    Clock,
    Cpu,
    CheckCircle2,
    Loader2,
    AlertCircle,
    Download
} from "lucide-react"
import { MathFormula } from "@/components/tools/MathFormula"
import { PyodideProvider, usePyodideSafe } from "@/components/providers/PyodideProvider"
import { TOOL_GUIDES, TOOL_GUIDE_LIST, type ToolGuide } from "@/lib/tools-guides"
import { copyToClipboard } from "@/lib/export-utils"

interface ToolsPyodideLabProps {
    activeToolId: string
    onSelectTool?: (toolId: string) => void
}

type LabTab = "guide" | "sandbox"

function ToolsPyodideLabInner({ activeToolId, onSelectTool }: ToolsPyodideLabProps) {
    const activeGuide: ToolGuide = TOOL_GUIDES[activeToolId] || TOOL_GUIDE_LIST[0]

    const [activeTab, setActiveTab] = useState<LabTab>("guide")
    const [scriptToolId, setScriptToolId] = useState<string>(activeGuide.id)
    const [code, setCode] = useState<string>(activeGuide.pythonCode)
    const [output, setOutput] = useState<string[]>([])
    const [isRunning, setIsRunning] = useState<boolean>(false)
    const [runtimeStatus, setRuntimeStatus] = useState<string>("Listo (WebAssembly)")
    const [executionTimeMs, setExecutionTimeMs] = useState<number | null>(null)
    const [copied, setCopied] = useState<boolean>(false)

    const pyodide = usePyodideSafe()

    // Sincronizar script cuando cambia la calculadora activa en /tools
    useEffect(() => {
        const nextGuide = TOOL_GUIDES[activeToolId]
        if (nextGuide) {
            setScriptToolId(nextGuide.id)
            setCode(nextGuide.pythonCode)
            setOutput([])
            setExecutionTimeMs(null)
            setRuntimeStatus(pyodide?.isReady ? "Listo (WebAssembly)" : "Inicializando Pyodide...")
        }
    }, [activeToolId, pyodide?.isReady])

    const selectedScriptGuide = TOOL_GUIDES[scriptToolId] || activeGuide

    const handleSelectScript = (nextId: string) => {
        const target = TOOL_GUIDES[nextId]
        if (!target) return
        setScriptToolId(nextId)
        setCode(target.pythonCode)
        setOutput([])
        setExecutionTimeMs(null)
        if (onSelectTool && nextId !== activeToolId) {
            onSelectTool(nextId)
        }
    }

    const handleRun = useCallback(() => {
        if (!pyodide?.runCode) {
            setOutput(["Error: el entorno Pyodide WebAssembly no esta disponible en este navegador."])
            setRuntimeStatus("No disponible")
            return
        }

        setIsRunning(true)
        setOutput([])
        setRuntimeStatus("Cargando librerias cientificas y ejecutando...")
        const startedAt = performance.now()

        pyodide.runCode(code, {
            onStdout: (text: string) => {
                setOutput((prev) => [...prev, text])
            },
            onError: (err: string) => {
                setOutput((prev) => [...prev, `Error de ejecucion: ${err}`])
                setIsRunning(false)
                setRuntimeStatus("Error en ejecucion")
                setExecutionTimeMs(Math.round(performance.now() - startedAt))
            },
            onResult: (res: unknown) => {
                if (res !== undefined && res !== null && res !== "") {
                    setOutput((prev) => {
                        const strRes = String(res)
                        if (prev[prev.length - 1] !== strRes) return [...prev, strRes]
                        return prev
                    })
                }
                setIsRunning(false)
                setRuntimeStatus("Completado")
                setExecutionTimeMs(Math.round(performance.now() - startedAt))
            }
        })
    }, [code, pyodide])

    const handleReset = () => {
        setCode(selectedScriptGuide.pythonCode)
        setOutput([])
        setExecutionTimeMs(null)
        setRuntimeStatus("Listo (WebAssembly)")
    }

    const handleCopy = async () => {
        const ok = await copyToClipboard(code)
        if (ok) {
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
            e.preventDefault()
            if (!isRunning) handleRun()
            return
        }
        if (e.key === "Tab") {
            e.preventDefault()
            const el = e.currentTarget
            const start = el.selectionStart
            const end = el.selectionEnd
            const next = el.value.substring(0, start) + "    " + el.value.substring(end)
            setCode(next)
            setTimeout(() => {
                el.selectionStart = el.selectionEnd = start + 4
            }, 0)
        }
    }

    const lineCount = Math.max(10, code.split("\n").length)

    return (
        <section
            aria-label="Guia paso a paso y Sandbox Python Pyodide"
            className="min-w-0 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden"
        >
            {/* Cabecera destacada con pestanas */}
            <div className="px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/70 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300 border border-blue-200 dark:border-blue-900">
                            <Cpu className="h-3.5 w-3.5 shrink-0" />
                            <span>Laboratorio Guiado + Pyodide</span>
                        </span>
                        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                            {activeGuide.courseCode}
                        </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white tracking-tight truncate">
                        {activeGuide.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                        {activeGuide.summary}
                    </p>
                </div>

                {/* Pestanas limpias */}
                <div
                    role="tablist"
                    aria-label="Modos del laboratorio"
                    className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 shrink-0"
                >
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === "guide"}
                        onClick={() => setActiveTab("guide")}
                        className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                            activeTab === "guide"
                                ? "bg-white dark:bg-slate-900 text-blue-900 dark:text-blue-300 shadow-xs"
                                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                        }`}
                    >
                        <BookOpen className="h-3.5 w-3.5 shrink-0" />
                        <span>Guía paso a paso</span>
                    </button>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === "sandbox"}
                        onClick={() => setActiveTab("sandbox")}
                        className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                            activeTab === "sandbox"
                                ? "bg-emerald-700 text-white shadow-xs"
                                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                        }`}
                    >
                        <Terminal className="h-3.5 w-3.5 shrink-0" />
                        <span>Sandbox Python en vivo (Pyodide)</span>
                    </button>
                </div>
            </div>

            {activeTab === "guide" ? (
                <div role="tabpanel" className="p-4 sm:p-6 space-y-6 min-w-0">
                    {/* Formula canonica en KaTeX */}
                    <div className="rounded-xl border border-blue-200/80 dark:border-blue-900/60 bg-blue-50/50 dark:bg-blue-950/20 p-3 sm:p-4 min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-blue-900 dark:text-blue-300 mb-1.5 sm:mb-2">
                            Formulación matemática de referencia
                        </p>
                        <div className="py-0.5 sm:py-1 text-xs sm:text-sm text-slate-900 dark:text-slate-100 overflow-x-auto max-w-full [&_.katex-display]:my-1">
                            <MathFormula formula={activeGuide.formulaLatex} block />
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 sm:mt-2 leading-relaxed">
                            {activeGuide.formulaNote}
                        </p>
                    </div>

                    {/* Pasos de uso */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 min-w-0">
                        {activeGuide.steps.map((step) => (
                            <div
                                key={step.title}
                                className="min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/50 p-4 space-y-1.5"
                            >
                                <h4 className="text-xs font-black uppercase tracking-wide text-slate-900 dark:text-white">
                                    {step.title}
                                </h4>
                                <p className="text-xs font-semibold text-blue-800 dark:text-blue-400">
                                    Parámetro: {step.parameter}
                                </p>
                                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {step.detail}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Interpretacion + acceso directo al sandbox */}
                    <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 p-4 bg-white dark:bg-slate-900">
                        <div className="space-y-2 min-w-0">
                            <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                                Cómo interpretar los resultados
                            </h4>
                            <ul className="space-y-1.5">
                                {activeGuide.interpretation.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed"
                                    >
                                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <button
                            type="button"
                            onClick={() => setActiveTab("sandbox")}
                            className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold transition-colors"
                        >
                            <Terminal className="h-4 w-4 shrink-0" />
                            <span>Abrir script en Sandbox Pyodide</span>
                        </button>
                    </div>
                </div>
            ) : (
                <div role="tabpanel" className="min-w-0">
                    {/* Barra de control del Sandbox */}
                    <div className="px-4 sm:px-6 py-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-3 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 min-w-0 flex-1">
                            <label
                                htmlFor="pyodide-tool-script"
                                className="text-xs font-bold text-slate-600 dark:text-slate-300 shrink-0"
                            >
                                Plantilla Python:
                            </label>
                            <select
                                id="pyodide-tool-script"
                                value={scriptToolId}
                                onChange={(e) => handleSelectScript(e.target.value)}
                                className="w-full max-w-full min-w-0 flex-1 truncate px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 outline-none focus:border-emerald-600"
                            >
                                {TOOL_GUIDE_LIST.map((g) => (
                                    <option key={g.id} value={g.id}>
                                        {g.title} — {g.pythonTitle}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 inline-flex items-center gap-1.5 transition-colors"
                            >
                                {copied ? (
                                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                                ) : (
                                    <Copy className="h-3.5 w-3.5" />
                                )}
                                <span>{copied ? "Copiado" : "Copiar"}</span>
                            </button>

                            <button
                                type="button"
                                onClick={handleReset}
                                className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 inline-flex items-center gap-1.5 transition-colors"
                            >
                                <RotateCcw className="h-3.5 w-3.5" />
                                <span>Restablecer</span>
                            </button>

                            <button
                                type="button"
                                onClick={handleRun}
                                disabled={isRunning}
                                className="px-4 py-1.5 text-xs font-bold rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white inline-flex items-center gap-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {isRunning ? (
                                    <>
                                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                        <span>Ejecutando...</span>
                                    </>
                                ) : (
                                    <>
                                        <Play className="h-3.5 w-3.5 fill-current" />
                                        <span>Ejecutar Python</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Editor Python */}
                    <div className="bg-slate-950 text-slate-100 border-b border-slate-800">
                        <textarea
                            aria-label="Editor de codigo Python"
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            onKeyDown={handleKeyDown}
                            spellCheck={false}
                            autoCapitalize="off"
                            autoComplete="off"
                            rows={Math.min(20, lineCount)}
                            className="w-full min-h-[220px] bg-transparent text-slate-100 p-4 font-mono text-xs leading-5 outline-none resize-y selection:bg-emerald-800 selection:text-white"
                        />
                    </div>

                    {/* Barra de estado */}
                    <div className="px-4 py-1.5 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-400">
                        <span>
                            Atajo: <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono text-[10px]">Ctrl + Enter</kbd> para ejecutar con NumPy y SciPy en navegador.
                        </span>
                        <span className="font-mono text-[11px] inline-flex items-center gap-1.5">
                            <span
                                className={`h-2 w-2 rounded-full ${
                                    isRunning
                                        ? "bg-amber-500 animate-pulse"
                                        : pyodide?.isReady
                                          ? "bg-emerald-500"
                                          : "bg-slate-400"
                                }`}
                            />
                            <span>{runtimeStatus}</span>
                        </span>
                    </div>

                    {/* Consola de salida */}
                    <div className="bg-slate-900 dark:bg-black text-slate-100">
                        <div className="px-4 py-2 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                                    Salida (stdout)
                                </span>
                                {executionTimeMs !== null && (
                                    <span className="text-[10px] font-mono text-emerald-400 inline-flex items-center gap-1 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-900/60">
                                        <Clock className="h-2.5 w-2.5" />
                                        <span>{executionTimeMs} ms</span>
                                    </span>
                                )}
                            </div>
                            {output.length > 0 && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setOutput([])
                                        setExecutionTimeMs(null)
                                    }}
                                    className="text-[11px] font-medium text-slate-400 hover:text-white transition-colors"
                                >
                                    Limpiar salida
                                </button>
                            )}
                        </div>

                        <div className="p-4 font-mono text-xs overflow-x-auto overflow-y-auto max-h-72 leading-relaxed space-y-1">
                            {output.length === 0 && !isRunning && (
                                <p className="text-slate-400 italic">
                                    Pulsa &quot;Ejecutar Python&quot; para correr el script de {selectedScriptGuide.title} en Pyodide WebAssembly. La primera ejecución descarga el núcleo científico en el navegador.
                                </p>
                            )}

                            {isRunning && output.length === 0 && (
                                <div className="flex items-center gap-2 text-emerald-400">
                                    <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
                                    <span>Ejecutando script en Pyodide WebAssembly...</span>
                                </div>
                            )}

                            {output.map((line, idx) => {
                                if (line.startsWith("__IMAGE_DATA__:")) {
                                    const base64 = line.split("__IMAGE_DATA__:")[1]
                                    return (
                                        <div
                                            key={idx}
                                            className="my-2 p-3 bg-white rounded-xl border border-slate-700 max-w-full w-fit"
                                        >
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={`data:image/png;base64,${base64}`}
                                                alt="Grafico generado en Pyodide"
                                                className="max-w-full h-auto rounded"
                                            />
                                            <div className="mt-2 pt-2 border-t border-slate-200 flex items-center justify-between gap-3 text-[10px] text-slate-600 font-sans">
                                                <span>Renderizado en WebAssembly</span>
                                                <a
                                                    href={`data:image/png;base64,${base64}`}
                                                    download="statsedu_pyodide.png"
                                                    className="text-emerald-700 hover:underline inline-flex items-center gap-1 font-bold"
                                                >
                                                    <Download className="h-3 w-3" />
                                                    <span>Descargar PNG</span>
                                                </a>
                                            </div>
                                        </div>
                                    )
                                }

                                if (line.includes("Error") || line.includes("Traceback")) {
                                    return (
                                        <div
                                            key={idx}
                                            className="text-rose-400 whitespace-pre-wrap break-words flex items-start gap-1.5"
                                        >
                                            <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                                            <span>{line}</span>
                                        </div>
                                    )
                                }

                                return (
                                    <div key={idx} className="text-slate-200 whitespace-pre-wrap break-words">
                                        {line}
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}

export function ToolsPyodideLab(props: ToolsPyodideLabProps) {
    const existing = usePyodideSafe()
    if (existing) {
        return <ToolsPyodideLabInner {...props} />
    }
    return (
        <PyodideProvider>
            <ToolsPyodideLabInner {...props} />
        </PyodideProvider>
    )
}

export default ToolsPyodideLab
