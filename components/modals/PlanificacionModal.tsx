"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useApp, type Planificacion } from "@/contexts/AppContext"
import { Plus, Trash2 } from "lucide-react"

interface PlanificacionModalProps {
  isOpen: boolean
  onClose: () => void
  planificacion?: Planificacion | null
  mode: "create" | "edit" | "view"
}

export function PlanificacionModal({ isOpen, onClose, planificacion, mode }: PlanificacionModalProps) {
  const { addPlanificacion, updatePlanificacion } = useApp()
  const [formData, setFormData] = useState({
    docente: "",
    materia: "",
    año: "",
    seccion: "",
    periodo: "",
    temaProyecto: "",
    estado: "borrador" as const,
    progreso: 0,
  })

  const [actividades, setActividades] = useState([
    {
      fecha: "",
      tipo: "contenido" as const,
      titulo: "",
      descripcion: "",
      ponderacion: "",
    },
  ])

  useEffect(() => {
    if (planificacion && (mode === "edit" || mode === "view")) {
      setFormData({
        docente: planificacion.docente,
        materia: planificacion.materia,
        año: planificacion.año,
        seccion: planificacion.seccion,
        periodo: planificacion.periodo,
        temaProyecto: planificacion.temaProyecto,
        estado: planificacion.estado,
        progreso: planificacion.progreso,
      })
      setActividades(
        planificacion.actividades.map((act) => ({
          fecha: act.fecha,
          tipo: act.tipo,
          titulo: act.titulo,
          descripcion: act.descripcion,
          ponderacion: act.ponderacion || "",
        })),
      )
    } else {
      // Reset form for create mode
      setFormData({
        docente: "",
        materia: "",
        año: "",
        seccion: "",
        periodo: "",
        temaProyecto: "",
        estado: "borrador",
        progreso: 0,
      })
      setActividades([
        {
          fecha: "",
          tipo: "contenido",
          titulo: "",
          descripcion: "",
          ponderacion: "",
        },
      ])
    }
  }, [planificacion, mode, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const planificacionData = {
      ...formData,
      fechaCreacion: planificacion?.fechaCreacion || new Date().toISOString().split("T")[0],
      actividades: actividades.map((act, index) => ({
        id: planificacion?.actividades[index]?.id || Date.now().toString() + index,
        ...act,
        completada: planificacion?.actividades[index]?.completada || false,
      })),
    }

    if (mode === "edit" && planificacion) {
      updatePlanificacion({
        ...planificacionData,
        id: planificacion.id,
      })
    } else {
      addPlanificacion(planificacionData)
    }

    onClose()
  }

  const addActividad = () => {
    setActividades([
      ...actividades,
      {
        fecha: "",
        tipo: "contenido",
        titulo: "",
        descripcion: "",
        ponderacion: "",
      },
    ])
  }

  const removeActividad = (index: number) => {
    setActividades(actividades.filter((_, i) => i !== index))
  }

  const updateActividad = (index: number, field: string, value: string) => {
    const updated = [...actividades]
    updated[index] = { ...updated[index], [field]: value }
    setActividades(updated)
  }

  const isReadOnly = mode === "view"

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-serif bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {mode === "create" && "Nueva Planificación"}
            {mode === "edit" && "Editar Planificación"}
            {mode === "view" && "Ver Planificación"}
          </DialogTitle>
          <DialogDescription>
            {mode === "create" && "Crea una nueva planificación académica"}
            {mode === "edit" && "Modifica los datos de la planificación"}
            {mode === "view" && "Detalles de la planificación"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Información básica */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="docente">Docente</Label>
              <Input
                id="docente"
                value={formData.docente}
                onChange={(e) => setFormData({ ...formData, docente: e.target.value })}
                placeholder="Nombre del docente"
                disabled={isReadOnly}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="materia">Materia</Label>
              <Input
                id="materia"
                value={formData.materia}
                onChange={(e) => setFormData({ ...formData, materia: e.target.value })}
                placeholder="Ej: COMPUTACIÓN"
                disabled={isReadOnly}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="año">Año</Label>
              <Select
                value={formData.año}
                onValueChange={(value) => setFormData({ ...formData, año: value })}
                disabled={isReadOnly}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar año" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1ER AÑO">1ER AÑO</SelectItem>
                  <SelectItem value="2DO AÑO">2DO AÑO</SelectItem>
                  <SelectItem value="3ER AÑO">3ER AÑO</SelectItem>
                  <SelectItem value="4TO AÑO">4TO AÑO</SelectItem>
                  <SelectItem value="5TO AÑO">5TO AÑO</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="seccion">Sección</Label>
              <Input
                id="seccion"
                value={formData.seccion}
                onChange={(e) => setFormData({ ...formData, seccion: e.target.value })}
                placeholder="Ej: U"
                disabled={isReadOnly}
                required
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="periodo">Período</Label>
              <Input
                id="periodo"
                value={formData.periodo}
                onChange={(e) => setFormData({ ...formData, periodo: e.target.value })}
                placeholder="Ej: 2DO LAPSO ENERO-MARZO"
                disabled={isReadOnly}
                required
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="temaProyecto">Tema del Proyecto</Label>
              <Input
                id="temaProyecto"
                value={formData.temaProyecto}
                onChange={(e) => setFormData({ ...formData, temaProyecto: e.target.value })}
                placeholder="Ej: DEFENSORES DE VIDA"
                disabled={isReadOnly}
                required
              />
            </div>
            {mode !== "create" && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="estado">Estado</Label>
                  <Select
                    value={formData.estado}
                    onValueChange={(value: "activa" | "completada" | "borrador") =>
                      setFormData({ ...formData, estado: value })
                    }
                    disabled={isReadOnly}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="borrador">Borrador</SelectItem>
                      <SelectItem value="activa">Activa</SelectItem>
                      <SelectItem value="completada">Completada</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="progreso">Progreso (%)</Label>
                  <Input
                    id="progreso"
                    type="number"
                    min="0"
                    max="100"
                    value={formData.progreso}
                    onChange={(e) => setFormData({ ...formData, progreso: Number.parseInt(e.target.value) || 0 })}
                    disabled={isReadOnly}
                  />
                </div>
              </>
            )}
          </div>

          {/* Actividades */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label className="text-lg font-medium">Actividades</Label>
              {!isReadOnly && (
                <Button type="button" onClick={addActividad} size="sm" variant="outline">
                  <Plus className="w-4 h-4 mr-2" />
                  Agregar Actividad
                </Button>
              )}
            </div>

            <div className="space-y-4">
              {actividades.map((actividad, index) => (
                <div key={index} className="p-4 border rounded-lg space-y-3">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium">Actividad {index + 1}</h4>
                    {!isReadOnly && actividades.length > 1 && (
                      <Button
                        type="button"
                        onClick={() => removeActividad(index)}
                        size="sm"
                        variant="ghost"
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="space-y-2">
                      <Label>Fecha</Label>
                      <Input
                        type="date"
                        value={actividad.fecha}
                        onChange={(e) => updateActividad(index, "fecha", e.target.value)}
                        disabled={isReadOnly}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Tipo</Label>
                      <Select
                        value={actividad.tipo}
                        onValueChange={(value) => updateActividad(index, "tipo", value)}
                        disabled={isReadOnly}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="contenido">Contenido</SelectItem>
                          <SelectItem value="taller">Taller</SelectItem>
                          <SelectItem value="evaluacion">Evaluación</SelectItem>
                          <SelectItem value="evento">Evento</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Ponderación</Label>
                      <Input
                        value={actividad.ponderacion}
                        onChange={(e) => updateActividad(index, "ponderacion", e.target.value)}
                        placeholder="Ej: 25% = 4.5 pts"
                        disabled={isReadOnly}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Título</Label>
                    <Input
                      value={actividad.titulo}
                      onChange={(e) => updateActividad(index, "titulo", e.target.value)}
                      placeholder="Título de la actividad"
                      disabled={isReadOnly}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Descripción</Label>
                    <Textarea
                      value={actividad.descripcion}
                      onChange={(e) => updateActividad(index, "descripcion", e.target.value)}
                      placeholder="Descripción detallada de la actividad"
                      disabled={isReadOnly}
                      rows={3}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {!isReadOnly && (
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                Cancelar
              </Button>
              <Button
                type="submit"
                className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
              >
                {mode === "create" ? "Crear Planificación" : "Guardar Cambios"}
              </Button>
            </DialogFooter>
          )}
        </form>
      </DialogContent>
    </Dialog>
  )
}
