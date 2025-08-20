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
import { useApp, type Evaluacion } from "@/contexts/AppContext"

interface EvaluacionModalProps {
  isOpen: boolean
  onClose: () => void
  evaluacion?: Evaluacion | null
  mode: "create" | "edit" | "view"
}

export function EvaluacionModal({ isOpen, onClose, evaluacion, mode }: EvaluacionModalProps) {
  const { addEvaluacion, updateEvaluacion, state } = useApp()
  const [formData, setFormData] = useState({
    planificacionId: "",
    fecha: "",
    contenido: "",
    ponderacion: "",
    tipo: "taller" as const,
    estado: "pendiente" as const,
  })

  useEffect(() => {
    if (evaluacion && (mode === "edit" || mode === "view")) {
      setFormData({
        planificacionId: evaluacion.planificacionId,
        fecha: evaluacion.fecha,
        contenido: evaluacion.contenido,
        ponderacion: evaluacion.ponderacion,
        tipo: evaluacion.tipo,
        estado: evaluacion.estado,
      })
    } else {
      setFormData({
        planificacionId: "",
        fecha: "",
        contenido: "",
        ponderacion: "",
        tipo: "taller",
        estado: "pendiente",
      })
    }
  }, [evaluacion, mode, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (mode === "edit" && evaluacion) {
      updateEvaluacion({
        ...formData,
        id: evaluacion.id,
      })
    } else {
      addEvaluacion(formData)
    }

    onClose()
  }

  const isReadOnly = mode === "view"

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-serif bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {mode === "create" && "Nueva Evaluación"}
            {mode === "edit" && "Editar Evaluación"}
            {mode === "view" && "Ver Evaluación"}
          </DialogTitle>
          <DialogDescription>
            {mode === "create" && "Crea una nueva evaluación"}
            {mode === "edit" && "Modifica los datos de la evaluación"}
            {mode === "view" && "Detalles de la evaluación"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="planificacionId">Planificación</Label>
              <Select
                value={formData.planificacionId}
                onValueChange={(value) => setFormData({ ...formData, planificacionId: value })}
                disabled={isReadOnly}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar planificación" />
                </SelectTrigger>
                <SelectContent>
                  {state.planificaciones.map((plan) => (
                    <SelectItem key={plan.id} value={plan.id}>
                      {plan.materia} - {plan.año} "{plan.seccion}"
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="fecha">Fecha</Label>
              <Input
                id="fecha"
                type="date"
                value={formData.fecha}
                onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                disabled={isReadOnly}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tipo">Tipo</Label>
              <Select
                value={formData.tipo}
                onValueChange={(value: "taller" | "examen" | "proyecto" | "actividad") =>
                  setFormData({ ...formData, tipo: value })
                }
                disabled={isReadOnly}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="taller">Taller</SelectItem>
                  <SelectItem value="examen">Examen</SelectItem>
                  <SelectItem value="proyecto">Proyecto</SelectItem>
                  <SelectItem value="actividad">Actividad</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="ponderacion">Ponderación</Label>
              <Input
                id="ponderacion"
                value={formData.ponderacion}
                onChange={(e) => setFormData({ ...formData, ponderacion: e.target.value })}
                placeholder="Ej: 25% 4.5 pts"
                disabled={isReadOnly}
              />
            </div>
            {mode !== "create" && (
              <div className="space-y-2">
                <Label htmlFor="estado">Estado</Label>
                <Select
                  value={formData.estado}
                  onValueChange={(value: "pendiente" | "completada") => setFormData({ ...formData, estado: value })}
                  disabled={isReadOnly}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pendiente">Pendiente</SelectItem>
                    <SelectItem value="completada">Completada</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="contenido">Contenido</Label>
            <Textarea
              id="contenido"
              value={formData.contenido}
              onChange={(e) => setFormData({ ...formData, contenido: e.target.value })}
              placeholder="Descripción del contenido de la evaluación"
              disabled={isReadOnly}
              rows={4}
              required
            />
          </div>

          {!isReadOnly && (
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                Cancelar
              </Button>
              <Button
                type="submit"
                className="bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90"
              >
                {mode === "create" ? "Crear Evaluación" : "Guardar Cambios"}
              </Button>
            </DialogFooter>
          )}
        </form>
      </DialogContent>
    </Dialog>
  )
}
