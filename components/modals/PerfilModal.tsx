"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { User, Mail, Phone, MapPin, Calendar, Save } from "lucide-react"

interface PerfilModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function PerfilModal({ isOpen, onClose }: PerfilModalProps) {
  const [perfil, setPerfil] = useState({
    nombre: "José Antonio Vásquez",
    email: "profesor@colegio.edu",
    telefono: "+58 412-1234567",
    direccion: "Caracas, Venezuela",
    fechaNacimiento: "1985-03-15",
    biografia: "Profesor de Computación con más de 10 años de experiencia en educación secundaria.",
    especialidad: "Tecnología Educativa",
    cedula: "V-12.345.678",
  })

  const handleSave = () => {
    // Aquí se guardaría la información del perfil
    console.log("Perfil actualizado:", perfil)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-card-foreground flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            Mi Perfil
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Avatar Section */}
          <div className="flex flex-col items-center space-y-4">
            <Avatar className="h-24 w-24 border-4 border-primary/20">
              <AvatarImage src="/placeholder.svg" alt="Usuario" />
              <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-primary-foreground font-bold text-xl">
                JV
              </AvatarFallback>
            </Avatar>
            <Button variant="outline" size="sm" className="text-xs bg-transparent">
              Cambiar Foto
            </Button>
          </div>

          {/* Personal Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nombre" className="text-sm font-medium text-card-foreground">
                Nombre Completo
              </Label>
              <Input
                id="nombre"
                value={perfil.nombre}
                onChange={(e) => setPerfil({ ...perfil, nombre: e.target.value })}
                className="bg-background border-border text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cedula" className="text-sm font-medium text-card-foreground">
                Cédula de Identidad
              </Label>
              <Input
                id="cedula"
                value={perfil.cedula}
                onChange={(e) => setPerfil({ ...perfil, cedula: e.target.value })}
                className="bg-background border-border text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-card-foreground">
                <Mail className="inline h-4 w-4 mr-1" />
                Correo Electrónico
              </Label>
              <Input
                id="email"
                type="email"
                value={perfil.email}
                onChange={(e) => setPerfil({ ...perfil, email: e.target.value })}
                className="bg-background border-border text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="telefono" className="text-sm font-medium text-card-foreground">
                <Phone className="inline h-4 w-4 mr-1" />
                Teléfono
              </Label>
              <Input
                id="telefono"
                value={perfil.telefono}
                onChange={(e) => setPerfil({ ...perfil, telefono: e.target.value })}
                className="bg-background border-border text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fechaNacimiento" className="text-sm font-medium text-card-foreground">
                <Calendar className="inline h-4 w-4 mr-1" />
                Fecha de Nacimiento
              </Label>
              <Input
                id="fechaNacimiento"
                type="date"
                value={perfil.fechaNacimiento}
                onChange={(e) => setPerfil({ ...perfil, fechaNacimiento: e.target.value })}
                className="bg-background border-border text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="especialidad" className="text-sm font-medium text-card-foreground">
                Especialidad
              </Label>
              <Input
                id="especialidad"
                value={perfil.especialidad}
                onChange={(e) => setPerfil({ ...perfil, especialidad: e.target.value })}
                className="bg-background border-border text-foreground"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="direccion" className="text-sm font-medium text-card-foreground">
              <MapPin className="inline h-4 w-4 mr-1" />
              Dirección
            </Label>
            <Input
              id="direccion"
              value={perfil.direccion}
              onChange={(e) => setPerfil({ ...perfil, direccion: e.target.value })}
              className="bg-background border-border text-foreground"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="biografia" className="text-sm font-medium text-card-foreground">
              Biografía
            </Label>
            <Textarea
              id="biografia"
              value={perfil.biografia}
              onChange={(e) => setPerfil({ ...perfil, biografia: e.target.value })}
              className="bg-background border-border text-foreground min-h-[100px]"
              placeholder="Cuéntanos sobre tu experiencia profesional..."
            />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-border">
            <Button variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button onClick={handleSave} className="bg-primary hover:bg-primary/90">
              <Save className="h-4 w-4 mr-2" />
              Guardar Cambios
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
