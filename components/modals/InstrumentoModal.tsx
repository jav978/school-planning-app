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
import { useApp, type Instrumento } from "@/contexts/AppContext"
import { Plus, Trash2 } from "lucide-react"

interface InstrumentoModalProps {
  isOpen: boolean
  onClose: () => void
  instrumento?: Instrumento | null
  mode: "create" | "edit" | "view"
}

export function InstrumentoModal({ isOpen, onClose, instrumento, mode }: InstrumentoModalProps) {
  const { addInstrumento, updateInstrumento } = useApp()
  const [formData, setFormData] = useState({
    titulo: "",
    descripcion: "",
  })

  const [aspectos, setAspectos] = useState([
    {
      aspecto: "",
      ponderacion: 0,
      puntuacion: 0,
      descripcion: "",
    },
  ])

  useEffect(() => {
    if (instrumento && (mode === "edit" || mode === "view")) {
      setFormData({
        titulo: instrumento.titulo,
        descripcion: instrumento.descripcion,
      })
      setAspectos(
        instrumento.aspectos.map((asp) => ({
          aspecto: asp.aspecto,
          ponderacion: asp.ponderacion,
          puntuacion: asp.puntuacion,
          descripcion: asp.descripcion || "",
        })),
      )
    } else {
      setFormData({
        titulo: "",
        descripcion: "",
      })
      setAspectos([
        {
          aspecto: "",
          ponderacion: 0,
          puntuacion: 0,
          descripcion: "",
        },
      ])
    }
  }, [instrumento, mode, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const instrumentoData = {
      ...formData,
      fechaCreacion: instrumento?.fechaCreacion || new Date().toISOString().split("T")[0],
      aspectos: aspectos.map((asp, index) => ({
        id: instrumento?.aspectos[index]?.id || Date.now().toString() + index,
        ...asp,
      })),
    }

    if (mode === "edit" && instrumento) {
      updateInstrumento({
        ...instrumentoData,
        id: instrumento.id,
      })
    } else {
      addInstrumento(instrumentoData)
    }

    onClose()
  }

  const addAspecto = () => {
    setAspectos([
      ...aspectos,
      {
        aspecto: "",
        ponderacion: 0,
        puntuacion: 0,
        descripcion: "",
      },
    ])
  }

  const removeAspecto = (index: number) => {
    setAspectos(aspectos.filter((_, i) => i !== index))
  }

  const updateAspecto = (index: number, field: string, value: string | number) => {
    const updated = [...aspectos]
    updated[index] = { ...updated[index], [field]: value }
    setAspectos(updated)
  }

  const isReadOnly = mode === "view"

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-serif bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {mode === "create" && "Nuevo Instrumento"}
            {mode === "edit" && "Editar Instrumento"}
            {mode === "view" && "Ver Instrumento"}
          </DialogTitle>
          <DialogDescription>
            {mode === "create" && "Crea un nuevo instrumento de evaluación"}
            {mode === "edit" && "Modifica los datos del instrumento"}
            {mode === "view" && "Detalles del instrumento"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-2">
              <Label htmlFor="titulo">Título</Label>
              <Input
                id="titulo"
                value={formData.titulo}
                onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                placeholder="Ej: Instrumento de Evaluación - Folleto Digital"
                disabled={isReadOnly}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="descripcion">Descripción</Label>
              <Textarea
                id="descripcion"
                value={formData.descripcion}
                onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                placeholder="Descripción del instrumento de evaluación"
                disabled={isReadOnly}
                rows={3}
                required
              />
            </div>
          </div>

          {/* Aspectos de evaluación */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label className="text-lg font-medium">Aspectos de Evaluación</Label>
              {!isReadOnly && (
                <Button type="button" onClick={addAspecto} size="sm" variant="outline">
                  <Plus className="w-4 h-4 mr-2" />
                  Agregar Aspecto
                </Button>
              )}
            </div>

            <div className="space-y-4">
              {aspectos.map((aspecto, index) => (
                <div key={index} className="p-4 border rounded-lg space-y-3">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium">Aspecto {index + 1}</h4>
                    {!isReadOnly && aspectos.length > 1 && (
                      <Button
                        type="button"
                        onClick={() => removeAspecto(index)}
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
                      <Label>Aspecto</Label>
                      <Input
                        value={aspecto.aspecto}
                        onChange={(e) => updateAspecto(index, "aspecto", e.target.value)}
                        placeholder="Ej: Contenido"
                        disabled={isReadOnly}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Ponderación (%)</Label>
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        value={aspecto.ponderacion}
                        onChange={(e) => updateAspecto(index, "ponderacion", Number.parseInt(e.target.value) || 0)}
                        disabled={isReadOnly}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Puntuación</Label>
                      <Input
                        type="number"
                        min="0"
                        value={aspecto.puntuacion}
                        onChange={(e) => updateAspecto(index, "puntuacion", Number.parseInt(e.target.value) || 0)}
                        disabled={isReadOnly}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Descripción (opcional)</Label>
                    <Textarea
                      value={aspecto.descripcion}
                      onChange={(e) => updateAspecto(index, "descripcion", e.target.value)}
                      placeholder="Descripción detallada del aspecto a evaluar"
                      disabled={isReadOnly}
                      rows={2}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Resumen de ponderaciones */}
            <div className="p-4 bg-muted/30 rounded-lg">
              <h4 className="font-medium mb-2">Resumen de Ponderaciones</h4>
              <div className="flex justify-between items-center">
                <span>Total:</span>
                <span
                  className={`font-medium ${
                    aspectos.reduce((sum, asp) => sum + asp.ponderacion, 0) === 100
                      ? "text-primary"
                      : "text-destructive"
                  }`}
                >
                  {aspectos.reduce((sum, asp) => sum + asp.ponderacion, 0)}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>Puntuación Total:</span>
                <span className="font-medium">{aspectos.reduce((sum, asp) => sum + asp.puntuacion, 0)} pts</span>
              </div>
            </div>
          </div>

          {!isReadOnly && (
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                Cancelar
              </Button>
              <Button
                type="submit"
                className="bg-gradient-to-r from-accent to-secondary hover:from-accent/90 hover:to-secondary/90"
              >
                {mode === "create" ? "Crear Instrumento" : "Guardar Cambios"}
              </Button>
            </DialogFooter>
          )}
        </form>
      </DialogContent>
    </Dialog>
  )
}
