"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, FileText, Calendar, BookOpen, Users } from "lucide-react"
import { useApp } from "@/contexts/AppContext"

interface ReporteModalProps {
  isOpen: boolean
  onClose: () => void
  tipo: "resumen" | "planificaciones" | "evaluaciones" | "estadisticas"
}

export function ReporteModal({ isOpen, onClose, tipo }: ReporteModalProps) {
  const { state } = useApp()
  const [filtros, setFiltros] = useState({
    fechaInicio: "",
    fechaFin: "",
    materia: "",
    seccion: "",
    estado: "todos",
    formato: "txt",
  })

  const getTipoInfo = () => {
    switch (tipo) {
      case "resumen":
        return {
          titulo: "Reporte Resumen",
          descripcion: "Vista general del período académico con estadísticas principales",
          icono: FileText,
          color: "text-primary",
        }
      case "planificaciones":
        return {
          titulo: "Reporte de Planificaciones",
          descripcion: "Detalle completo de todas las planificaciones semanales",
          icono: Calendar,
          color: "text-secondary",
        }
      case "evaluaciones":
        return {
          titulo: "Reporte de Evaluaciones",
          descripcion: "Listado detallado de evaluaciones y su estado",
          icono: BookOpen,
          color: "text-accent",
        }
      case "estadisticas":
        return {
          titulo: "Reporte Estadístico",
          descripcion: "Métricas y análisis de rendimiento académico",
          icono: Users,
          color: "text-chart-4",
        }
      default:
        return {
          titulo: "Reporte",
          descripcion: "Reporte del sistema",
          icono: FileText,
          color: "text-primary",
        }
    }
  }

  const generarReporte = () => {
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

    // Aplicar filtros si están definidos
    if (filtros.materia) {
      contenido += `\n\nFILTRO APLICADO: Materia = ${filtros.materia}`
    }
    if (filtros.seccion) {
      contenido += `\nFILTRO APLICADO: Sección = ${filtros.seccion}`
    }
    if (filtros.fechaInicio && filtros.fechaFin) {
      contenido += `\nFILTRO APLICADO: Período = ${filtros.fechaInicio} a ${filtros.fechaFin}`
    }

    // Crear y descargar archivo
    const blob = new Blob([contenido], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `reporte_${tipo}_${fecha.replace(/\//g, "-")}.${filtros.formato}`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    onClose()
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
    let planificacionesFiltradas = state.planificaciones

    // Aplicar filtros
    if (filtros.materia) {
      planificacionesFiltradas = planificacionesFiltradas.filter((p) =>
        p.materia.toLowerCase().includes(filtros.materia.toLowerCase()),
      )
    }
    if (filtros.seccion) {
      planificacionesFiltradas = planificacionesFiltradas.filter((p) =>
        p.seccion.toLowerCase().includes(filtros.seccion.toLowerCase()),
      )
    }
    if (filtros.estado !== "todos") {
      planificacionesFiltradas = planificacionesFiltradas.filter((p) => p.estado === filtros.estado)
    }

    return `
REPORTE DETALLADO DE PLANIFICACIONES
Fecha de generación: ${fecha}
Unidad Educativa Colegio "Santa Luisa"

${planificacionesFiltradas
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
    let evaluacionesFiltradas = state.evaluaciones

    // Aplicar filtros
    if (filtros.estado !== "todos") {
      evaluacionesFiltradas = evaluacionesFiltradas.filter((e) => e.estado === filtros.estado)
    }

    return `
REPORTE DE EVALUACIONES
Fecha de generación: ${fecha}
Unidad Educativa Colegio "Santa Luisa"

${evaluacionesFiltradas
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

  const tipoInfo = getTipoInfo()
  const IconoTipo = tipoInfo.icono

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div
              className={`w-12 h-12 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center`}
            >
              <IconoTipo className={`w-6 h-6 ${tipoInfo.color}`} />
            </div>
            <div>
              <DialogTitle className="text-xl font-serif">{tipoInfo.titulo}</DialogTitle>
              <DialogDescription className="text-sm">{tipoInfo.descripcion}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Filtros */}
          <div className="p-4 bg-muted/30 rounded-lg space-y-4">
            <h3 className="font-medium text-primary">Filtros de Reporte</h3>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fechaInicio">Fecha Inicio</Label>
                <Input
                  id="fechaInicio"
                  type="date"
                  value={filtros.fechaInicio}
                  onChange={(e) => setFiltros({ ...filtros, fechaInicio: e.target.value })}
                  className="border-2 focus:border-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fechaFin">Fecha Fin</Label>
                <Input
                  id="fechaFin"
                  type="date"
                  value={filtros.fechaFin}
                  onChange={(e) => setFiltros({ ...filtros, fechaFin: e.target.value })}
                  className="border-2 focus:border-primary"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="materia">Materia</Label>
                <Input
                  id="materia"
                  placeholder="Ej: Computación"
                  value={filtros.materia}
                  onChange={(e) => setFiltros({ ...filtros, materia: e.target.value })}
                  className="border-2 focus:border-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="seccion">Sección</Label>
                <Input
                  id="seccion"
                  placeholder="Ej: U"
                  value={filtros.seccion}
                  onChange={(e) => setFiltros({ ...filtros, seccion: e.target.value })}
                  className="border-2 focus:border-primary"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Estado</Label>
                <Select value={filtros.estado} onValueChange={(value) => setFiltros({ ...filtros, estado: value })}>
                  <SelectTrigger className="border-2 focus:border-primary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos</SelectItem>
                    <SelectItem value="activa">Activas</SelectItem>
                    <SelectItem value="completada">Completadas</SelectItem>
                    <SelectItem value="borrador">Borradores</SelectItem>
                    <SelectItem value="pendiente">Pendientes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Formato</Label>
                <Select value={filtros.formato} onValueChange={(value) => setFiltros({ ...filtros, formato: value })}>
                  <SelectTrigger className="border-2 focus:border-primary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="txt">Texto (.txt)</SelectItem>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Vista previa de datos */}
          <div className="p-4 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg">
            <h3 className="font-medium text-primary mb-3">Vista Previa de Datos</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{state.planificaciones.length}</div>
                <div className="text-xs text-muted-foreground">Planificaciones</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary">{state.evaluaciones.length}</div>
                <div className="text-xs text-muted-foreground">Evaluaciones</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">{state.instrumentos.length}</div>
                <div className="text-xs text-muted-foreground">Instrumentos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-chart-4">
                  {state.planificaciones.reduce((sum, p) => sum + p.actividades.length, 0)}
                </div>
                <div className="text-xs text-muted-foreground">Actividades</div>
              </div>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button
              onClick={generarReporte}
              className={`bg-gradient-to-r shadow-lg ${
                tipo === "resumen"
                  ? "from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
                  : tipo === "planificaciones"
                    ? "from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70"
                    : tipo === "evaluaciones"
                      ? "from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70"
                      : "from-chart-4 to-chart-4/80 hover:from-chart-4/90 hover:to-chart-4/70"
              }`}
            >
              <Download className="w-4 h-4 mr-2" />
              Generar y Descargar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
