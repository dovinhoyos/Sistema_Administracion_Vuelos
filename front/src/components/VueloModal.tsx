import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import api from "@/lib/axios";

type Destino = { coddestino: number; descripcion: string };
type Aerolinea = { codaerolinea: number; descripcion: string };

interface VueloModalProps {
  onSuccess: () => void; // 👈 para refrescar la tabla después de
}

export default function VueloModal({ onSuccess }: VueloModalProps) {
  const [open, setOpen] = useState(false);
  const [destinos, setDestinos] = useState<Destino[]>([]);
  const [aerolineas, setAerolineas] = useState<Aerolinea[]>([]);
  const [form, setForm] = useState({
    coddestino: "",
    codaerolinea: "",
    salaabordaje: "",
    horasalida: "",
    horallegada: "",
  });

  useEffect(() => {
    async function fetchCatalogos() {
      try {
        const [dRes, aRes] = await Promise.all([
          api.get("/destinos/consultar"),
          api.get("/aerolineas/consultar"),
        ]);
        // 👇 los endpoints devuelven array directo
        setDestinos(dRes.data);
        setAerolineas(aRes.data);
      } catch (err) {
        console.error("Error cargando catálogos", err);
      }
    }
    fetchCatalogos();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api.post("/vuelos/crear", form);
      setOpen(false);
      setForm({
        coddestino: "",
        codaerolinea: "",
        salaabordaje: "",
        horasalida: "",
        horallegada: "",
      });
      onSuccess(); // refresca la tabla
    } catch (err) {
      console.error("Error creando vuelo", err);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Crea Vuelo +</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Crear Vuelo</DialogTitle>
        </DialogHeader>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <Label>Destino</Label>
            <Select
              value={form.coddestino}
              onValueChange={(v) => setForm({ ...form, coddestino: v })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecciona destino" />
              </SelectTrigger>
              <SelectContent>
                {destinos.map((d) => (
                  <SelectItem key={d.coddestino} value={String(d.coddestino)}>
                    {d.descripcion}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Aerolínea</Label>
            <Select
              value={form.codaerolinea}
              onValueChange={(v) => setForm({ ...form, codaerolinea: v })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecciona aerolínea" />
              </SelectTrigger>
              <SelectContent>
                {aerolineas.map((a) => (
                  <SelectItem
                    key={a.codaerolinea}
                    value={String(a.codaerolinea)}
                  >
                    {a.descripcion}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Sala de abordaje</Label>
            <Input
              value={form.salaabordaje}
              onChange={(e) =>
                setForm({ ...form, salaabordaje: e.target.value })
              }
            />
          </div>

          <div>
            <Label>Hora de salida</Label>
            <Input
              type="time"
              value={form.horasalida}
              onChange={(e) => setForm({ ...form, horasalida: e.target.value })}
            />
          </div>

          <div>
            <Label>Hora de llegada</Label>
            <Input
              type="time"
              value={form.horallegada}
              onChange={(e) =>
                setForm({ ...form, horallegada: e.target.value })
              }
            />
          </div>

          <Button type="submit" className="w-full">
            Guardar Vuelo
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
