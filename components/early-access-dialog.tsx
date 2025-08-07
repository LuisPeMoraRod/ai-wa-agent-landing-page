"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"

type EarlyAccessDialogProps = {
  triggerText?: string
  size?: "sm" | "md"
}

const EarlyAccessDialog: React.FC<EarlyAccessDialogProps> = ({ triggerText = "Obtén acceso anticipado", size = "md" }) => {
  const [open, setOpen] = React.useState(false)
  const [loading, setLoading] = React.useState(false)
  const { toast } = useToast()

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const nombre = String(data.get("nombre") || "").trim()
    const whatsapp = String(data.get("whatsapp") || "").trim()
    const email = String(data.get("email") || "").trim()
    const centro = String(data.get("centro") || "").trim()

    if (!nombre || !whatsapp || !email) {
      toast({ title: "Campos requeridos", description: "Por favor completa nombre, WhatsApp y correo.", variant: "destructive" })
      return
    }

    try {
      setLoading(true)
      // Simulación de registro local (sin envs ni backend).
      const payload = { nombre, whatsapp, email, centro, createdAt: new Date().toISOString() }
      const key = "early-access-submissions"
      const existingRaw = typeof window !== "undefined" ? window.localStorage.getItem(key) : null
      const existing = existingRaw ? JSON.parse(existingRaw) : []
      existing.push(payload)
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(existing))
      }
      toast({ title: "¡Registro enviado!", description: "Te contactaremos para activar tu prueba gratuita de 3 meses." })
      form.reset()
      setOpen(false)
    } catch (err) {
      console.error(err)
      toast({ title: "Error al enviar", description: "Intenta de nuevo en unos minutos.", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size={size === "sm" ? "sm" : "default"} className="bg-emerald-600 hover:bg-emerald-700">
          {triggerText}
        </Button>
      </DialogTrigger>
      <DialogContent aria-describedby="early-access-desc">
        <DialogHeader>
          <DialogTitle>Acceso anticipado</DialogTitle>
          <DialogDescription id="early-access-desc">
            3 meses gratis + 33% de descuento de por vida (₡30,000/mes). Déjanos tus datos y te contactamos.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="nombre">Nombre y apellidos</Label>
            <Input id="nombre" name="nombre" placeholder="Ej: María Rodríguez" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="centro">Nombre del centro deportivo</Label>
            <Input id="centro" name="centro" placeholder="Ej: Canchas La Sabana" />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="whatsapp">WhatsApp</Label>
              <Input id="whatsapp" name="whatsapp" placeholder="Ej: 506 8888-8888" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Correo</Label>
              <Input id="email" name="email" type="email" placeholder="nombre@correo.com" required />
            </div>
          </div>
          <DialogFooter className="mt-2">
            <Button type="submit" disabled={loading} className="bg-emerald-600 hover:bg-emerald-700">
              {loading ? "Enviando..." : "Solicitar acceso"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

// default props for Next.js inference
EarlyAccessDialog.defaultProps = {
  triggerText: "Obtén acceso anticipado",
  size: "md",
}

export default EarlyAccessDialog
