"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Settings, Palette, Type, ImageIcon, Save, Upload } from "lucide-react"

interface ConfiguracionModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function ConfiguracionModal({ isOpen, onClose }: ConfiguracionModalProps) {
  const [config, setConfig] = useState({
    colorPrimario: "#6366f1",
    colorSecundario: "#8b5cf6",
    colorAccento: "#06b6d4",
    fuente: "Inter",
    tamanoFuente: "medium",
    logoUrl: "/placeholder.svg",
    nombreInstitucion: 'Unidad Educativa Colegio "Santa Luisa"',
    ubicacion: "Prado de María - Caracas",
  })

  const coloresPredefinidos = [
    { nombre: "Índigo", valor: "#6366f1" },
    { nombre: "Púrpura", valor: "#8b5cf6" },
    { nombre: "Azul", valor: "#3b82f6" },
    { nombre: "Verde", valor: "#10b981" },
    { nombre: "Naranja", valor: "#f59e0b" },
    { nombre: "Rosa", valor: "#ec4899" },
    { nombre: "Rojo", valor: "#ef4444" },
    { nombre: "Teal", valor: "#14b8a6" },
  ]

  const fuentes = [
    { nombre: "Inter", valor: "Inter" },
    { nombre: "Roboto", valor: "Roboto" },
    { nombre: "Open Sans", valor: "Open Sans" },
    { nombre: "Poppins", valor: "Poppins" },
    { nombre: "Montserrat", valor: "Montserrat" },
    { nombre: "Lato", valor: "Lato" },
  ]

  const handleSave = () => {
    // Aquí se aplicarían los cambios de configuración
    console.log("Configuración actualizada:", config)
    // Aplicar cambios al CSS root variables
    document.documentElement.style.setProperty("--primary", config.colorPrimario)
    document.documentElement.style.setProperty("--secondary", config.colorSecundario)
    document.documentElement.style.setProperty("--accent", config.colorAccento)
    onClose()
  }

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setConfig({ ...config, logoUrl: e.target?.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  const triggerFileUpload = () => {
    const fileInput = document.getElementById("logo") as HTMLInputElement
    fileInput?.click()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-card-foreground flex items-center gap-2">
            <Settings className="h-5 w-5 text-primary" />
            Configuración del Sistema
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Información Institucional */}
          <Card className="bg-background border-border">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 text-card-foreground">
                <ImageIcon className="h-5 w-5 text-primary" />
                Información Institucional
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Configura la información básica de tu institución educativa
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  <img
                    src={config.logoUrl || "/placeholder.svg"}
                    alt="Logo"
                    className="h-16 w-16 object-contain border-2 border-border rounded-lg"
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <Label htmlFor="logo" className="text-sm font-medium text-card-foreground">
                    Logo Institucional
                  </Label>
                  <div className="flex items-center space-x-2">
                    <Input id="logo" type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={triggerFileUpload}
                      className="flex items-center gap-2 bg-transparent"
                    >
                      <Upload className="h-4 w-4" />
                      Subir Logo
                    </Button>
                    {config.logoUrl !== "/placeholder.svg" && (
                      <span className="text-sm text-muted-foreground">Logo cargado</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="institucion" className="text-sm font-medium text-card-foreground">
                    Nombre de la Institución
                  </Label>
                  <Input
                    id="institucion"
                    value={config.nombreInstitucion}
                    onChange={(e) => setConfig({ ...config, nombreInstitucion: e.target.value })}
                    className="bg-background border-border text-foreground"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ubicacion" className="text-sm font-medium text-card-foreground">
                    Ubicación
                  </Label>
                  <Input
                    id="ubicacion"
                    value={config.ubicacion}
                    onChange={(e) => setConfig({ ...config, ubicacion: e.target.value })}
                    className="bg-background border-border text-foreground"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Personalización de Colores */}
          <Card className="bg-background border-border">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 text-card-foreground">
                <Palette className="h-5 w-5 text-primary" />
                Personalización de Colores
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Personaliza la paleta de colores de la aplicación
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-card-foreground">Color Primario</Label>
                  <div className="flex items-center space-x-2">
                    <Input
                      type="color"
                      value={config.colorPrimario}
                      onChange={(e) => setConfig({ ...config, colorPrimario: e.target.value })}
                      className="w-12 h-10 p-1 border-border"
                    />
                    <Input
                      value={config.colorPrimario}
                      onChange={(e) => setConfig({ ...config, colorPrimario: e.target.value })}
                      className="bg-background border-border text-foreground"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-card-foreground">Color Secundario</Label>
                  <div className="flex items-center space-x-2">
                    <Input
                      type="color"
                      value={config.colorSecundario}
                      onChange={(e) => setConfig({ ...config, colorSecundario: e.target.value })}
                      className="w-12 h-10 p-1 border-border"
                    />
                    <Input
                      value={config.colorSecundario}
                      onChange={(e) => setConfig({ ...config, colorSecundario: e.target.value })}
                      className="bg-background border-border text-foreground"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-card-foreground">Color de Acento</Label>
                  <div className="flex items-center space-x-2">
                    <Input
                      type="color"
                      value={config.colorAccento}
                      onChange={(e) => setConfig({ ...config, colorAccento: e.target.value })}
                      className="w-12 h-10 p-1 border-border"
                    />
                    <Input
                      value={config.colorAccento}
                      onChange={(e) => setConfig({ ...config, colorAccento: e.target.value })}
                      className="bg-background border-border text-foreground"
                    />
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-card-foreground mb-2 block">Colores Predefinidos</Label>
                <div className="flex flex-wrap gap-2">
                  {coloresPredefinidos.map((color) => (
                    <Button
                      key={color.nombre}
                      variant="outline"
                      size="sm"
                      onClick={() => setConfig({ ...config, colorPrimario: color.valor })}
                      className="flex items-center space-x-2"
                    >
                      <div
                        className="w-4 h-4 rounded-full border border-border"
                        style={{ backgroundColor: color.valor }}
                      />
                      <span>{color.nombre}</span>
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Configuración de Tipografía */}
          <Card className="bg-background border-border">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 text-card-foreground">
                <Type className="h-5 w-5 text-primary" />
                Configuración de Tipografía
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Personaliza las fuentes y tamaños de texto
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-card-foreground">Fuente Principal</Label>
                  <Select value={config.fuente} onValueChange={(value) => setConfig({ ...config, fuente: value })}>
                    <SelectTrigger className="bg-background border-border text-foreground">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {fuentes.map((fuente) => (
                        <SelectItem key={fuente.valor} value={fuente.valor} className="text-card-foreground">
                          {fuente.nombre}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-card-foreground">Tamaño de Fuente</Label>
                  <Select
                    value={config.tamanoFuente}
                    onValueChange={(value) => setConfig({ ...config, tamanoFuente: value })}
                  >
                    <SelectTrigger className="bg-background border-border text-foreground">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      <SelectItem value="small" className="text-card-foreground">
                        Pequeño
                      </SelectItem>
                      <SelectItem value="medium" className="text-card-foreground">
                        Mediano
                      </SelectItem>
                      <SelectItem value="large" className="text-card-foreground">
                        Grande
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="p-4 bg-muted rounded-lg border border-border">
                <p className="text-card-foreground" style={{ fontFamily: config.fuente }}>
                  Vista previa del texto con la fuente seleccionada: {config.fuente}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-border">
            <Button variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button onClick={handleSave} className="bg-primary hover:bg-primary/90">
              <Save className="h-4 w-4 mr-2" />
              Guardar Configuración
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
