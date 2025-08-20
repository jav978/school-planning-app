"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Calendar,
  BookOpen,
  Users,
  FileText,
  GraduationCap,
  Edit,
  Trash2,
  Plus,
  Eye,
  Download,
  ClipboardCheck,
  BarChart3,
  Moon,
  Sun,
  User,
  Settings,
  LogOut,
} from "lucide-react"
import { useApp } from "@/contexts/AppContext"
import { PlanificacionModal } from "@/components/modals/PlanificacionModal"
import { EvaluacionModal } from "@/components/modals/EvaluacionModal"
import { InstrumentoModal } from "@/components/modals/InstrumentoModal"
import { ReporteModal } from "@/components/modals/ReporteModal"
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"
import { useTheme } from "next-themes"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import PerfilModal from "@/components/modals/PerfilModal"
import ConfiguracionModal from "@/components/modals/ConfiguracionModal"

export default function SchoolPlanningApp() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const [showPerfilModal, setShowPerfilModal] = useState(false)
  const [showConfiguracionModal, setShowConfiguracionModal] = useState(false)

  const [planificacionModal, setPlanificacionModal] = useState({
    isOpen: false,
    mode: "create" as "create" | "edit" | "view",
    planificacion: null as any,
  })

  const [evaluacionModal, setEvaluacionModal] = useState({
    isOpen: false,
    mode: "create" as "create" | "edit" | "view",
    evaluacion: null as any,
  })

  const [instrumentoModal, setInstrumentoModal] = useState({
    isOpen: false,
    mode: "create" as "create" | "edit" | "view",
    instrumento: null as any,
  })

  const [reporteModal, setReporteModal] = useState({
    isOpen: false,
    tipo: "resumen" as "resumen" | "planificaciones" | "evaluaciones" | "estadisticas",
  })

  const [filtrosReporte, setFiltrosReporte] = useState({
    fechaInicio: "",
    fechaFin: "",
    materia: "",
    seccion: "",
    tipo: "todos",
  })

  const { state, deletePlanificacion, deleteEvaluacion, deleteInstrumento } = useApp()

  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulación de login - en producción conectar con autenticación real
    if (email && password) {
      setIsLoggedIn(true)
    }
  }

  const openPlanificacionModal = (mode: "create" | "edit" | "view", planificacion?: any) => {
    setPlanificacionModal({
      isOpen: true,
      mode,
      planificacion: planificacion || null,
    })
  }

  const closePlanificacionModal = () => {
    setPlanificacionModal({
      isOpen: false,
      mode: "create",
      planificacion: null,
    })
  }

  const openEvaluacionModal = (mode: "create" | "edit" | "view", evaluacion?: any) => {
    setEvaluacionModal({
      isOpen: true,
      mode,
      evaluacion: evaluacion || null,
    })
  }

  const closeEvaluacionModal = () => {
    setEvaluacionModal({
      isOpen: false,
      mode: "create",
      evaluacion: null,
    })
  }

  const openInstrumentoModal = (mode: "create" | "edit" | "view", instrumento?: any) => {
    setInstrumentoModal({
      isOpen: true,
      mode,
      instrumento: instrumento || null,
    })
  }

  const closeInstrumentoModal = () => {
    setInstrumentoModal({
      isOpen: false,
      mode: "create",
      instrumento: null,
    })
  }

  const openReporteModal = (tipo: "resumen" | "planificaciones" | "evaluaciones" | "estadisticas") => {
    setReporteModal({
      isOpen: true,
      tipo,
    })
  }

  const closeReporteModal = () => {
    setReporteModal({
      isOpen: false,
      tipo: "resumen",
    })
  }

  const generarReporte = (tipo: string) => {
    const fecha = new Date().toLocaleDateString("es-VE")
    let contenido = ""

    switch (tipo) {
      case "resumen":
        contenido = generarReporteResumen()
        break
      case "planificaciones":
        contenido = generarReportePlanificaciones()
        break
      case "evaluaciones":
        contenido = generarReporteEvaluaciones()
        break
      case "estadisticas":
        contenido = generarReporteEstadisticas()
        break
    }

    // Crear y descargar archivo
    const blob = new Blob([contenido], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `reporte_${tipo}_${fecha.replace(/\//g, "-")}.txt`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const generarReporteResumen = () => {
    const fecha = new Date().toLocaleDateString("es-VE")
    return `
REPORTE RESUMEN DEL SISTEMA DE PLANIFICACIÓN ESCOLAR
Fecha de generación: ${fecha}
Unidad Educativa Colegio "Santa Luisa"

=== ESTADÍSTICAS GENERALES ===
Total de Planificaciones: ${state.planificaciones.length}
- Activas: ${state.planificaciones.filter((p) => p.estado === "activa").length}
- Completadas: ${state.planificaciones.filter((p) => p.estado === "completada").length}
- Borradores: ${state.planificaciones.filter((p) => p.estado === "borrador").length}

Total de Evaluaciones: ${state.evaluaciones.length}
- Pendientes: ${state.evaluaciones.filter((e) => e.estado === "pendiente").length}
- Completadas: ${state.evaluaciones.filter((e) => e.estado === "completada").length}

Total de Instrumentos: ${state.instrumentos.length}

=== PRÓXIMAS ACTIVIDADES ===
${state.planificaciones
  .flatMap((p) => p.actividades)
  .sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime())
  .slice(0, 5)
  .map((a) => `- ${a.titulo} (${a.fecha})`)
  .join("\n")}
`
  }

  const generarReportePlanificaciones = () => {
    const fecha = new Date().toLocaleDateString("es-VE")
    return `
REPORTE DETALLADO DE PLANIFICACIONES
Fecha de generación: ${fecha}
Unidad Educativa Colegio "Santa Luisa"

${state.planificaciones
  .map(
    (p) => `
=== PLANIFICACIÓN: ${p.materia} - ${p.año} SECCIÓN "${p.seccion}" ===
Docente: ${p.docente}
Período: ${p.periodo}
Estado: ${p.estado}
Tema del Proyecto: ${p.temaProyecto}
Progreso: ${p.progreso}%

Actividades:
${p.actividades.map((a) => `- ${a.titulo} (${a.fecha}) - ${a.tipo}`).join("\n")}

`,
  )
  .join("\n")}
`
  }

  const generarReporteEvaluaciones = () => {
    const fecha = new Date().toLocaleDateString("es-VE")
    return `
REPORTE DE EVALUACIONES
Fecha de generación: ${fecha}
Unidad Educativa Colegio "Santa Luisa"

${state.evaluaciones
  .map(
    (e) => `
=== EVALUACIÓN: ${e.tipo.toUpperCase()} ===
Contenido: ${e.contenido}
Fecha: ${e.fecha}
Ponderación: ${e.ponderacion}
Estado: ${e.estado}

`,
  )
  .join("\n")}
`
  }

  const generarReporteEstadisticas = () => {
    const fecha = new Date().toLocaleDateString("es-VE")
    const totalActividades = state.planificaciones.reduce((sum, p) => sum + p.actividades.length, 0)
    const promedioProgreso =
      state.planificaciones.reduce((sum, p) => sum + p.progreso, 0) / state.planificaciones.length || 0

    return `
REPORTE ESTADÍSTICO
Fecha de generación: ${fecha}
Unidad Educativa Colegio "Santa Luisa"

=== MÉTRICAS GENERALES ===
Total de Planificaciones: ${state.planificaciones.length}
Total de Evaluaciones: ${state.evaluaciones.length}
Total de Instrumentos: ${state.instrumentos.length}
Total de Actividades: ${totalActividades}
Promedio de Progreso: ${promedioProgreso.toFixed(1)}%

=== DISTRIBUCIÓN POR ESTADO ===
Planificaciones Activas: ${state.planificaciones.filter((p) => p.estado === "activa").length}
Planificaciones Completadas: ${state.planificaciones.filter((p) => p.estado === "completada").length}
Evaluaciones Pendientes: ${state.evaluaciones.filter((e) => e.estado === "pendiente").length}
Evaluaciones Completadas: ${state.evaluaciones.filter((e) => e.estado === "completada").length}

=== ANÁLISIS POR TIPO DE ACTIVIDAD ===
Talleres: ${state.planificaciones.flatMap((p) => p.actividades).filter((a) => a.tipo === "taller").length}
Evaluaciones: ${state.planificaciones.flatMap((p) => p.actividades).filter((a) => a.tipo === "evaluacion").length}
Contenidos: ${state.planificaciones.flatMap((p) => p.actividades).filter((a) => a.tipo === "contenido").length}
`
  }

  const handleDeletePlanificacion = (id: string) => {
    if (confirm("¿Estás seguro de que deseas eliminar esta planificación?")) {
      deletePlanificacion(id)
    }
  }

  const handleDeleteEvaluacion = (id: string) => {
    if (confirm("¿Estás seguro de que deseas eliminar esta evaluación?")) {
      deleteEvaluacion(id)
    }
  }

  const handleDeleteInstrumento = (id: string) => {
    if (confirm("¿Estás seguro de que deseas eliminar este instrumento?")) {
      deleteInstrumento(id)
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 dark:border-slate-700/50 p-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <GraduationCap className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-2xl font-serif font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Sistema de Planificación
              </h1>
              <p className="text-slate-600 dark:text-slate-300 mt-2">Unidad Educativa Colegio "Santa Luisa"</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Correo Electrónico</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white/50 dark:bg-slate-700/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                  placeholder="profesor@colegio.edu"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Contraseña</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white/50 dark:bg-slate-700/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                  placeholder="••••••••"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-medium py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-[1.02]"
              >
                Iniciar Sesión
              </Button>
            </form>
          </div>
        </div>
      </div>
    )
  }

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900">
        {/* Header */}
        <header className="border-b bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl sticky top-0 z-50 shadow-sm border-slate-200/50 dark:border-slate-700/50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-serif font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Sistema de Planificación Escolar
                  </h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Unidad Educativa Colegio "Santa Luisa"</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                {/* Theme Toggle */}
                {mounted && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                    className="rounded-full hover:bg-muted transition-colors"
                  >
                    {theme === "dark" ? (
                      <Sun className="h-5 w-5 text-foreground" />
                    ) : (
                      <Moon className="h-5 w-5 text-foreground" />
                    )}
                  </Button>
                )}

                {/* User Avatar with Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="relative h-10 w-10 rounded-full hover:bg-muted transition-colors"
                    >
                      <Avatar className="h-10 w-10 border-2 border-primary/20">
                        <AvatarImage src="/placeholder.svg" alt="Usuario" />
                        <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-primary-foreground font-semibold text-sm">
                          JV
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 bg-card border-border" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none text-card-foreground">José Antonio Vásquez</p>
                        <p className="text-xs leading-none text-muted-foreground">profesor@colegio.edu</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-border" />
                    <DropdownMenuItem
                      onClick={() => setShowPerfilModal(true)}
                      className="text-card-foreground hover:bg-muted cursor-pointer"
                    >
                      <User className="mr-2 h-4 w-4" />
                      <span>Perfil</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => setShowConfiguracionModal(true)}
                      className="text-card-foreground hover:bg-muted cursor-pointer"
                    >
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Configuración</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-border" />
                    <DropdownMenuItem
                      onClick={() => setIsLoggedIn(false)}
                      className="text-destructive hover:bg-destructive/10"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Cerrar Sesión</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <Card className="card-hover border-0 shadow-lg bg-gradient-to-br from-card to-muted/30">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Planificaciones Activas</CardTitle>
                <Calendar className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">
                  {state.planificaciones.filter((p) => p.estado === "activa").length}
                </div>
                <p className="text-xs text-muted-foreground">Total: {state.planificaciones.length}</p>
              </CardContent>
            </Card>

            <Card className="card-hover border-0 shadow-lg bg-gradient-to-br from-card to-muted/30">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Evaluaciones Pendientes</CardTitle>
                <FileText className="h-4 w-4 text-secondary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-secondary">
                  {state.evaluaciones.filter((e) => e.estado === "pendiente").length}
                </div>
                <p className="text-xs text-muted-foreground">Total: {state.evaluaciones.length}</p>
              </CardContent>
            </Card>

            <Card className="card-hover border-0 shadow-lg bg-gradient-to-br from-card to-muted/30">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Estudiantes</CardTitle>
                <Users className="h-4 w-4 text-accent" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-accent">156</div>
                <p className="text-xs text-muted-foreground">En 6 secciones</p>
              </CardContent>
            </Card>

            <Card className="card-hover border-0 shadow-lg bg-gradient-to-br from-card to-muted/30">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Instrumentos</CardTitle>
                <BookOpen className="h-4 w-4 text-chart-4" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-chart-4">{state.instrumentos.length}</div>
                <p className="text-xs text-muted-foreground">Creados</p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="planificaciones" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-muted/50 p-1 rounded-xl">
              <TabsTrigger
                value="planificaciones"
                className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground flex items-center gap-2"
              >
                <Calendar className="h-4 w-4" />
                Planificaciones
              </TabsTrigger>
              <TabsTrigger
                value="evaluaciones"
                className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground flex items-center gap-2"
              >
                <ClipboardCheck className="h-4 w-4" />
                Evaluaciones
              </TabsTrigger>
              <TabsTrigger
                value="instrumentos"
                className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground flex items-center gap-2"
              >
                <FileText className="h-4 w-4" />
                Instrumentos
              </TabsTrigger>
              <TabsTrigger
                value="reportes"
                className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground flex items-center gap-2"
              >
                <BarChart3 className="h-4 w-4" />
                Reportes
              </TabsTrigger>
            </TabsList>

            <TabsContent value="planificaciones" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-serif font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Planificaciones Semanales
                </h2>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      onClick={() => openPlanificacionModal("create")}
                      className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Nueva Planificación
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Crear una nueva planificación escolar</p>
                  </TooltipContent>
                </Tooltip>
              </div>

              <div className="grid gap-4">
                {state.planificaciones.map((planificacion) => (
                  <Card key={planificacion.id} className="card-hover border-0 shadow-lg">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="font-serif text-lg">
                            {planificacion.materia} - {planificacion.año} SECCIÓN "{planificacion.seccion}"
                          </CardTitle>
                          <CardDescription className="text-sm">
                            Docente: {planificacion.docente} | Período: {planificacion.periodo}
                          </CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={
                              planificacion.estado === "activa"
                                ? "default"
                                : planificacion.estado === "completada"
                                  ? "secondary"
                                  : "outline"
                            }
                            className={
                              planificacion.estado === "activa"
                                ? "bg-secondary/10 text-secondary border-secondary/20"
                                : planificacion.estado === "completada"
                                  ? "bg-primary/10 text-primary border-primary/20"
                                  : "bg-muted/10 text-muted-foreground border-muted/20"
                            }
                          >
                            {planificacion.estado === "activa"
                              ? "Activa"
                              : planificacion.estado === "completada"
                                ? "Completada"
                                : "Borrador"}
                          </Badge>
                          <div className="flex gap-1">
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-8 w-8 p-0 hover:bg-primary/10 hover:text-primary"
                                  onClick={() => openPlanificacionModal("view", planificacion)}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Ver detalles de la planificación</p>
                              </TooltipContent>
                            </Tooltip>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-8 w-8 p-0 hover:bg-accent/10 hover:text-accent"
                                  onClick={() => openPlanificacionModal("edit", planificacion)}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Editar planificación</p>
                              </TooltipContent>
                            </Tooltip>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
                                  onClick={() => handleDeletePlanificacion(planificacion.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Eliminar planificación</p>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="p-4 bg-muted/30 rounded-lg">
                          <h4 className="font-medium mb-2 text-primary">Tema del Proyecto:</h4>
                          <p className="text-sm font-medium">{planificacion.temaProyecto}</p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="p-4 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg">
                            <h4 className="font-medium mb-3 text-primary">Próximas Actividades:</h4>
                            <ul className="text-sm space-y-2">
                              {planificacion.actividades.slice(0, 2).map((actividad) => (
                                <li key={actividad.id} className="flex items-center gap-2">
                                  <div
                                    className={`w-2 h-2 rounded-full ${
                                      actividad.tipo === "taller"
                                        ? "bg-primary"
                                        : actividad.tipo === "evaluacion"
                                          ? "bg-secondary"
                                          : "bg-accent"
                                    }`}
                                  ></div>
                                  <span>
                                    {actividad.titulo} ({actividad.fecha})
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="p-4 bg-gradient-to-br from-accent/5 to-accent/10 rounded-lg">
                            <h4 className="font-medium mb-3 text-accent">Progreso:</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Planificación</span>
                                <span className="font-medium">{planificacion.progreso}%</span>
                              </div>
                              <div className="w-full bg-muted rounded-full h-3">
                                <div
                                  className="bg-gradient-to-r from-primary to-accent h-3 rounded-full transition-all duration-500"
                                  style={{ width: `${planificacion.progreso}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {state.planificaciones.length === 0 && (
                  <Card className="border-0 shadow-lg">
                    <CardContent className="flex flex-col items-center justify-center py-12">
                      <Calendar className="w-12 h-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium text-muted-foreground mb-2">No hay planificaciones</h3>
                      <p className="text-sm text-muted-foreground mb-4">Crea tu primera planificación para comenzar</p>
                      <Button
                        onClick={() => openPlanificacionModal("create")}
                        className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Nueva Planificación
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            <TabsContent value="evaluaciones" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-serif font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Plan de Evaluación
                </h2>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      onClick={() => openEvaluacionModal("create")}
                      className="bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 shadow-lg"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Nueva Evaluación
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Crear una nueva evaluación</p>
                  </TooltipContent>
                </Tooltip>
              </div>

              <div className="grid gap-4">
                {state.evaluaciones.map((evaluacion) => (
                  <Card key={evaluacion.id} className="border-0 shadow-lg">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="font-serif text-lg">
                            {evaluacion.tipo.toUpperCase()}: {evaluacion.contenido}
                          </CardTitle>
                          <CardDescription>
                            Fecha: {evaluacion.fecha} | Ponderación: {evaluacion.ponderacion}
                          </CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={evaluacion.estado === "completada" ? "default" : "secondary"}
                            className={
                              evaluacion.estado === "completada"
                                ? "bg-primary/10 text-primary border-primary/20"
                                : "bg-secondary/10 text-secondary border-secondary/20"
                            }
                          >
                            {evaluacion.estado === "completada" ? "Completada" : "Pendiente"}
                          </Badge>
                          <div className="flex gap-1">
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-8 w-8 p-0 hover:bg-primary/10 hover:text-primary"
                                  onClick={() => openEvaluacionModal("view", evaluacion)}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Ver detalles de la evaluación</p>
                              </TooltipContent>
                            </Tooltip>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-8 w-8 p-0 hover:bg-accent/10 hover:text-accent"
                                  onClick={() => openEvaluacionModal("edit", evaluacion)}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Editar evaluación</p>
                              </TooltipContent>
                            </Tooltip>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
                                  onClick={() => handleDeleteEvaluacion(evaluacion.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Eliminar evaluación</p>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="p-4 bg-gradient-to-r from-muted/30 to-muted/10 rounded-lg">
                        <p className="text-sm">{evaluacion.contenido}</p>
                        {evaluacion.ponderacion && (
                          <div className="mt-2">
                            <Badge variant="outline" className="border-secondary text-secondary">
                              {evaluacion.ponderacion}
                            </Badge>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {state.evaluaciones.length === 0 && (
                  <Card className="border-0 shadow-lg">
                    <CardContent className="flex flex-col items-center justify-center py-12">
                      <FileText className="w-12 h-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium text-muted-foreground mb-2">No hay evaluaciones</h3>
                      <p className="text-sm text-muted-foreground mb-4">Crea tu primera evaluación para comenzar</p>
                      <Button
                        onClick={() => openEvaluacionModal("create")}
                        className="bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Nueva Evaluación
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            <TabsContent value="instrumentos" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-serif font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Instrumentos de Evaluación
                </h2>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      onClick={() => openInstrumentoModal("create")}
                      className="bg-gradient-to-r from-accent to-secondary hover:from-accent/90 hover:to-secondary/90 shadow-lg"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Nuevo Instrumento
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Crear un nuevo instrumento de evaluación</p>
                  </TooltipContent>
                </Tooltip>
              </div>

              <div className="grid gap-4">
                {state.instrumentos.map((instrumento) => (
                  <Card key={instrumento.id} className="border-0 shadow-lg">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="font-serif text-lg">{instrumento.titulo}</CardTitle>
                          <CardDescription>{instrumento.descripcion}</CardDescription>
                        </div>
                        <div className="flex gap-1">
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-8 w-8 p-0 hover:bg-primary/10 hover:text-primary"
                                onClick={() => openInstrumentoModal("view", instrumento)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Ver detalles del instrumento</p>
                            </TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-8 w-8 p-0 hover:bg-accent/10 hover:text-accent"
                                onClick={() => openInstrumentoModal("edit", instrumento)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Editar instrumento</p>
                            </TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
                                onClick={() => handleDeleteInstrumento(instrumento.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Eliminar instrumento</p>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                          <thead>
                            <tr className="border-b-2 border-primary/20">
                              <th className="text-left p-3 font-medium bg-primary/5">Aspectos a evaluar</th>
                              <th className="text-left p-3 font-medium bg-primary/5">Ponderación</th>
                              <th className="text-left p-3 font-medium bg-primary/5">Puntuación</th>
                            </tr>
                          </thead>
                          <tbody>
                            {instrumento.aspectos.map((aspecto, index) => (
                              <tr
                                key={aspecto.id}
                                className={`border-b table-row-hover ${index % 2 === 0 ? "bg-gradient-to-r from-primary/5 to-primary/10" : ""}`}
                              >
                                <td className="p-3">
                                  <div>
                                    <strong>{aspecto.aspecto}</strong>
                                    {aspecto.descripcion && (
                                      <p className="text-sm text-muted-foreground mt-1">{aspecto.descripcion}</p>
                                    )}
                                  </div>
                                </td>
                                <td className="p-3">
                                  <Badge variant="outline" className="border-primary text-primary">
                                    {aspecto.ponderacion}%
                                  </Badge>
                                </td>
                                <td className="p-3">
                                  <Badge variant="secondary">{aspecto.puntuacion} pts.</Badge>
                                </td>
                              </tr>
                            ))}
                            <tr className="border-b bg-gradient-to-r from-secondary/10 to-secondary/20">
                              <td className="p-3 font-medium">Total</td>
                              <td className="p-3 font-medium">
                                <Badge className="bg-secondary">
                                  {instrumento.aspectos.reduce((sum, asp) => sum + asp.ponderacion, 0)}%
                                </Badge>
                              </td>
                              <td className="p-3 font-medium">
                                <Badge className="bg-secondary">
                                  {instrumento.aspectos.reduce((sum, asp) => sum + asp.puntuacion, 0)} pts.
                                </Badge>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {state.instrumentos.length === 0 && (
                  <Card className="border-0 shadow-lg">
                    <CardContent className="flex flex-col items-center justify-center py-12">
                      <BookOpen className="w-12 h-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium text-muted-foreground mb-2">No hay instrumentos</h3>
                      <p className="text-sm text-muted-foreground mb-4">Crea tu primer instrumento para comenzar</p>
                      <Button
                        onClick={() => openInstrumentoModal("create")}
                        className="bg-gradient-to-r from-accent to-secondary hover:from-accent/90 hover:to-secondary/90"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Nuevo Instrumento
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            <TabsContent value="reportes" className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-serif font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Reportes y Estadísticas
                </h2>
              </div>

              <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-muted/20">
                <CardHeader>
                  <CardTitle className="font-serif text-primary">Filtros de Reporte</CardTitle>
                  <CardDescription>Personaliza los parámetros para generar reportes específicos</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fechaInicio">Fecha Inicio</Label>
                      <Input
                        id="fechaInicio"
                        type="date"
                        value={filtrosReporte.fechaInicio}
                        onChange={(e) => setFiltrosReporte({ ...filtrosReporte, fechaInicio: e.target.value })}
                        className="border-2 focus:border-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="fechaFin">Fecha Fin</Label>
                      <Input
                        id="fechaFin"
                        type="date"
                        value={filtrosReporte.fechaFin}
                        onChange={(e) => setFiltrosReporte({ ...filtrosReporte, fechaFin: e.target.value })}
                        className="border-2 focus:border-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="materia">Materia</Label>
                      <Input
                        id="materia"
                        placeholder="Ej: Computación"
                        value={filtrosReporte.materia}
                        onChange={(e) => setFiltrosReporte({ ...filtrosReporte, materia: e.target.value })}
                        className="border-2 focus:border-primary"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="seccion">Sección</Label>
                      <Input
                        id="seccion"
                        placeholder="Ej: U"
                        value={filtrosReporte.seccion}
                        onChange={(e) => setFiltrosReporte({ ...filtrosReporte, seccion: e.target.value })}
                        className="border-2 focus:border-primary"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card
                  className="card-hover border-0 shadow-lg bg-gradient-to-br from-primary/5 to-primary/10 cursor-pointer"
                  onClick={() => generarReporte("resumen")}
                >
                  <CardContent className="p-6 text-center">
                    <FileText className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="font-serif font-semibold text-primary mb-2">Reporte Resumen</h3>
                    <p className="text-sm text-muted-foreground mb-4">Vista general del período académico</p>
                    <Button className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70">
                      <Download className="w-4 h-4 mr-2" />
                      Generar
                    </Button>
                  </CardContent>
                </Card>

                <Card
                  className="card-hover border-0 shadow-lg bg-gradient-to-br from-secondary/5 to-secondary/10 cursor-pointer"
                  onClick={() => generarReporte("planificaciones")}
                >
                  <CardContent className="p-6 text-center">
                    <Calendar className="w-12 h-12 text-secondary mx-auto mb-4" />
                    <h3 className="font-serif font-semibold text-secondary mb-2">Reporte de Planificaciones</h3>
                    <p className="text-sm text-muted-foreground mb-4">Detalle completo de todas las planificaciones</p>
                    <Button className="w-full bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70">
                      <Download className="w-4 h-4 mr-2" />
                      Generar
                    </Button>
                  </CardContent>
                </Card>

                <Card
                  className="card-hover border-0 shadow-lg bg-gradient-to-br from-accent/5 to-accent/10 cursor-pointer"
                  onClick={() => generarReporte("evaluaciones")}
                >
                  <CardContent className="p-6 text-center">
                    <BookOpen className="w-12 h-12 text-accent mx-auto mb-4" />
                    <h3 className="font-serif font-semibold text-accent mb-2">Reporte de Evaluaciones</h3>
                    <p className="text-sm text-muted-foreground mb-4">Listado detallado de evaluaciones</p>
                    <Button className="w-full bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70">
                      <Download className="w-4 h-4 mr-2" />
                      Generar
                    </Button>
                  </CardContent>
                </Card>

                <Card
                  className="card-hover border-0 shadow-lg bg-gradient-to-br from-chart-4/5 to-chart-4/10 cursor-pointer"
                  onClick={() => generarReporte("estadisticas")}
                >
                  <CardContent className="p-6 text-center">
                    <Users className="w-12 h-12 text-chart-4 mx-auto mb-4" />
                    <h3 className="font-serif font-semibold text-chart-4 mb-2">Reporte Estadístico</h3>
                    <p className="text-sm text-muted-foreground mb-4">Métricas y análisis de rendimiento</p>
                    <Button className="w-full bg-gradient-to-r from-chart-4 to-chart-4/80 hover:from-chart-4/90 hover:to-chart-4/70">
                      <Download className="w-4 h-4 mr-2" />
                      Generar
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="card-hover border-0 shadow-lg bg-gradient-to-br from-card to-primary/5">
                  <CardHeader>
                    <CardTitle className="font-serif text-primary">Resumen del Período</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                        <span>Planificaciones completadas:</span>
                        <Badge variant="secondary" className="bg-secondary/20 text-secondary">
                          {state.planificaciones.filter((p) => p.estado === "completada").length}/
                          {state.planificaciones.length}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                        <span>Evaluaciones realizadas:</span>
                        <Badge variant="secondary" className="bg-accent/20 text-accent">
                          {state.evaluaciones.filter((e) => e.estado === "completada").length}/
                          {state.evaluaciones.length}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gradient-to-r from-primary/10 to-primary/20 rounded-lg">
                        <span className="font-medium">Promedio de progreso:</span>
                        <Badge className="bg-primary shadow-sm">
                          {state.planificaciones.length > 0
                            ? (
                                state.planificaciones.reduce((sum, p) => sum + p.progreso, 0) /
                                state.planificaciones.length
                              ).toFixed(1)
                            : 0}
                          %
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="card-hover border-0 shadow-lg bg-gradient-to-br from-card to-accent/5">
                  <CardHeader>
                    <CardTitle className="font-serif text-accent">Próximas Fechas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {state.planificaciones
                        .flatMap((p) => p.actividades)
                        .sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime())
                        .slice(0, 3)
                        .map((actividad, index) => (
                          <div
                            key={actividad.id}
                            className={`flex items-center gap-3 p-3 rounded-lg ${
                              actividad.tipo === "taller"
                                ? "bg-primary/10"
                                : actividad.tipo === "evaluacion"
                                  ? "bg-secondary/10"
                                  : "bg-accent/10"
                            }`}
                          >
                            <div
                              className={`w-3 h-3 rounded-full shadow-sm ${
                                actividad.tipo === "taller"
                                  ? "bg-primary"
                                  : actividad.tipo === "evaluacion"
                                    ? "bg-secondary"
                                    : "bg-accent"
                              }`}
                            ></div>
                            <div>
                              <p className="font-medium">{actividad.titulo}</p>
                              <p className="text-sm text-muted-foreground">{actividad.fecha}</p>
                            </div>
                          </div>
                        ))}

                      {state.planificaciones.flatMap((p) => p.actividades).length === 0 && (
                        <div className="text-center py-4">
                          <p className="text-muted-foreground">No hay actividades programadas</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>

        <PlanificacionModal
          isOpen={planificacionModal.isOpen}
          onClose={closePlanificacionModal}
          planificacion={planificacionModal.planificacion}
          mode={planificacionModal.mode}
        />

        <EvaluacionModal
          isOpen={evaluacionModal.isOpen}
          onClose={closeEvaluacionModal}
          evaluacion={evaluacionModal.evaluacion}
          mode={evaluacionModal.mode}
        />

        <InstrumentoModal
          isOpen={instrumentoModal.isOpen}
          onClose={closeInstrumentoModal}
          instrumento={instrumentoModal.instrumento}
          mode={instrumentoModal.mode}
        />

        <ReporteModal isOpen={reporteModal.isOpen} onClose={closeReporteModal} tipo={reporteModal.tipo} />

        <PerfilModal isOpen={showPerfilModal} onClose={() => setShowPerfilModal(false)} />

        <ConfiguracionModal isOpen={showConfiguracionModal} onClose={() => setShowConfiguracionModal(false)} />
      </div>
    </TooltipProvider>
  )
}
