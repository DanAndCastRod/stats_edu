"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
    GraduationCap,
    BookOpen,
    LayoutDashboard,
    Compass,
    Sparkles,
    FlaskConical,
    HelpCircle,
    Menu,
    X,
    Building2,
    ArrowRight,
    Calculator,
    Search
} from "lucide-react"
import { ThemeToggle } from "./ThemeToggle"
import { openCommandPalette } from "./CommandPalette"

export function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [isMac, setIsMac] = useState(false)

    useEffect(() => {
        if (typeof window !== "undefined") {
            setIsMac(/(Mac|iPhone|iPod|iPad)/i.test(navigator.platform || navigator.userAgent))
        }
    }, [])

    return (
        <header className="sticky top-0 w-full z-50 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/90 backdrop-blur-md transition-colors overflow-x-clip">
            {/* Top Institutional Header Strip */}
            <div className="bg-slate-900 text-slate-200 text-[11px] font-medium py-1.5 px-4 border-b border-slate-800 hidden md:block">
                <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0 truncate">
                        <span className="flex items-center gap-1.5 font-semibold text-blue-300 shrink-0">
                            <Building2 className="h-3 w-3 text-blue-400" />
                            Universidad Tecnológica de Pereira
                        </span>
                        <span className="text-slate-500">•</span>
                        <span className="text-slate-300 shrink-0">Facultad de Ingeniería Industrial</span>
                        <span className="text-slate-500 hidden lg:inline">•</span>
                        <span className="text-slate-400 hidden lg:inline truncate">Área de Investigación de Operaciones y Estadística</span>
                    </div>
                    <div className="flex items-center gap-4 text-slate-300 shrink-0">
                        <span className="inline-flex items-center gap-1 text-emerald-400 text-[10px] font-bold uppercase tracking-wider bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800/80 whitespace-nowrap">
                            Laboratorio GEIO
                        </span>
                        <span className="text-slate-400 whitespace-nowrap">Pereira, Colombia</span>
                    </div>
                </div>
            </div>

            {/* Main Navbar Bar */}
            <div className="max-w-[1400px] mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2 xl:gap-4 min-w-0">
                {/* Brand / Institutional Identity */}
                <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group shrink-0 whitespace-nowrap">
                    <div className="bg-blue-900 text-white p-1.5 sm:p-2 rounded-xl shadow-sm border border-blue-800 group-hover:bg-blue-800 transition-colors flex items-center justify-center shrink-0">
                        <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5 text-blue-200" />
                    </div>
                    <div className="flex flex-col">
                        <div className="flex items-center gap-1.5">
                            <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 dark:text-white leading-none">
                                Stats<span className="text-blue-700 dark:text-blue-400">Edu</span>
                            </span>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-900 dark:text-blue-300 bg-blue-100/80 dark:bg-blue-950 px-1.5 py-0.5 rounded border border-blue-300 dark:border-blue-800">
                                UTP
                            </span>
                        </div>
                        <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 tracking-tight hidden 2xl:block">
                            Ingeniería Industrial • Cátedra Digital
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation Links */}
                <nav className="hidden lg:flex items-center gap-2.5 xl:gap-3.5 text-xs font-semibold text-slate-700 dark:text-slate-200 min-w-0">
                    <Link
                        href="/#asignaturas"
                        className="hover:text-blue-900 dark:hover:text-blue-400 transition-colors flex items-center gap-1.5 py-1 whitespace-nowrap shrink-0"
                    >
                        <BookOpen className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400 hidden xl:inline-block shrink-0" />
                        <span>Asignaturas</span>
                    </Link>
                    <Link
                        href="/#curriculo"
                        className="hover:text-blue-900 dark:hover:text-blue-400 transition-colors flex items-center gap-1.5 py-1 whitespace-nowrap shrink-0"
                    >
                        <Compass className="h-3.5 w-3.5 text-indigo-700 dark:text-indigo-400 hidden xl:inline-block shrink-0" />
                        <span>Malla<span className="hidden xl:inline"> Curricular</span></span>
                    </Link>
                    <Link
                        href="/tools"
                        className="hover:text-blue-900 dark:hover:text-blue-400 transition-colors flex items-center gap-1.5 py-1 font-bold text-blue-900 dark:text-blue-300 whitespace-nowrap shrink-0"
                    >
                        <Calculator className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 hidden xl:inline-block shrink-0" />
                        <span>Herramientas</span>
                    </Link>
                    <Link
                        href="/#metodologia"
                        className="hover:text-blue-900 dark:hover:text-blue-400 transition-colors flex items-center gap-1.5 py-1 whitespace-nowrap shrink-0"
                    >
                        <Sparkles className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 hidden xl:inline-block shrink-0" />
                        <span>Metodología</span>
                    </Link>
                    <Link
                        href="/#laboratorio-geio"
                        className="hover:text-blue-900 dark:hover:text-blue-400 transition-colors flex items-center gap-1.5 py-1 whitespace-nowrap shrink-0"
                    >
                        <FlaskConical className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 hidden xl:inline-block shrink-0" />
                        <span><span className="xl:hidden">Lab. </span><span className="hidden xl:inline">Laboratorio </span>GEIO</span>
                    </Link>
                    <Link
                        href="/#guia-estudiante"
                        className="hover:text-blue-900 dark:hover:text-blue-400 transition-colors flex items-center gap-1.5 py-1 whitespace-nowrap shrink-0"
                    >
                        <HelpCircle className="h-3.5 w-3.5 text-sky-700 dark:text-sky-400 hidden xl:inline-block shrink-0" />
                        <span>Guía<span className="hidden xl:inline"> del Estudiante</span></span>
                    </Link>
                </nav>

                {/* Right Actions */}
                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    {/* Desktop Quick Search Button */}
                    <button
                        type="button"
                        onClick={() => openCommandPalette()}
                        className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 bg-slate-100/90 dark:bg-slate-900/90 hover:bg-slate-200/80 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800 transition-all cursor-pointer group shadow-2xs shrink-0 whitespace-nowrap"
                        title="Buscar asignaturas, temas o herramientas (Ctrl+K)"
                        aria-label="Buscar tema o herramienta"
                    >
                        <Search className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors shrink-0" />
                        <span className="hidden 2xl:inline text-slate-600 dark:text-slate-400 font-medium">Buscar tema o herramienta...</span>
                        <kbd className="inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono font-bold bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded shadow-2xs">
                            {isMac ? "⌘K" : "Ctrl K"}
                        </kbd>
                    </button>

                    {/* Mobile Quick Search Button */}
                    <button
                        type="button"
                        onClick={() => openCommandPalette()}
                        className="md:hidden p-1.5 sm:p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer shrink-0"
                        aria-label="Buscar tema o herramienta"
                        title="Buscar tema o herramienta"
                    >
                        <Search className="h-4 w-4" />
                    </button>

                    <div className="shrink-0">
                        <ThemeToggle />
                    </div>

                    <Link
                        href="/dashboard"
                        className="hidden sm:inline-flex h-9 items-center justify-center gap-1.5 rounded-xl px-2.5 xl:px-3 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-blue-900 dark:hover:text-white bg-slate-100/90 dark:bg-slate-900 hover:bg-slate-200/90 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition-colors whitespace-nowrap shrink-0"
                        title="Ver mi progreso académico y evaluaciones"
                    >
                        <LayoutDashboard className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400 shrink-0" />
                        <span>Mi Progreso</span>
                    </Link>

                    <Link
                        href="/courses"
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white px-2.5 sm:px-3.5 text-[11px] sm:text-xs font-bold shadow-sm shadow-blue-900/20 transition-all active:scale-95 border border-blue-800 whitespace-nowrap shrink-0"
                    >
                        <span>Aulas Virtuales</span>
                        <ArrowRight className="h-3.5 w-3.5 hidden xl:inline shrink-0" />
                    </Link>

                    {/* Mobile Hamburger Button */}
                    <button
                        type="button"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="lg:hidden p-1.5 sm:p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0"
                        aria-label="Abrir menú de navegación"
                        aria-expanded={mobileOpen}
                    >
                        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Drawer */}
            {mobileOpen && (
                <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
                    <button
                        type="button"
                        onClick={() => {
                            setMobileOpen(false)
                            openCommandPalette()
                        }}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-xs font-semibold border border-slate-200 dark:border-slate-800 mb-2"
                    >
                        <div className="flex items-center gap-2">
                            <Search className="h-4 w-4 text-blue-900 dark:text-blue-400" />
                            <span>Buscar tema o herramienta...</span>
                        </div>
                        <kbd className="px-1.5 py-0.5 text-[10px] font-mono font-bold bg-white dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700 rounded">
                            {isMac ? "⌘K" : "Ctrl K"}
                        </kbd>
                    </button>

                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2">
                        Portal Académico UTP
                    </div>
                    <Link
                        href="/#asignaturas"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
                    >
                        <BookOpen className="h-4 w-4 text-blue-700" />
                        <span>Asignaturas de Pregrado</span>
                    </Link>
                    <Link
                        href="/#curriculo"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
                    >
                        <Compass className="h-4 w-4 text-indigo-700" />
                        <span>Estructura Curricular</span>
                    </Link>
                    <Link
                        href="/tools"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-bold text-blue-900 dark:text-blue-300 hover:bg-slate-100 dark:hover:bg-slate-900"
                    >
                        <Calculator className="h-4 w-4 text-emerald-600" />
                        <span>Suite de Herramientas Interactivas</span>
                    </Link>
                    <Link
                        href="/#metodologia"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
                    >
                        <Sparkles className="h-4 w-4 text-amber-600" />
                        <span>Metodología Pedagógica</span>
                    </Link>
                    <Link
                        href="/#laboratorio-geio"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
                    >
                        <FlaskConical className="h-4 w-4 text-emerald-700" />
                        <span>Laboratorio GEIO</span>
                    </Link>
                    <Link
                        href="/#guia-estudiante"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
                    >
                        <HelpCircle className="h-4 w-4 text-sky-700" />
                        <span>Guía del Estudiante</span>
                    </Link>
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
                        <Link
                            href="/dashboard"
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-sm font-bold bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800"
                        >
                            <LayoutDashboard className="h-4 w-4 text-blue-700" />
                            <span>Mi Progreso Académico</span>
                        </Link>
                    </div>
                </div>
            )}
        </header>
    )
}
