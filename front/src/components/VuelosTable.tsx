import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import VueloModal from "./VueloModal";

type Vuelo = {
  codvuelo: string
  coddestino: number
  codaerolinea: number
  salaabordaje: string
  horasalida: string
  horallegada: string
  destino: { coddestino: number; descripcion: string }
  aerolinea: { codaerolinea: number; descripcion: string }
}


export default function VuelosTable() {
  const [vuelos, setVuelos] = useState<Vuelo[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchVuelos() {
  try {
    const res = await api.get('/vuelos/consultar')
    console.log('Vuelos desde API:', res.data)
    setVuelos(res.data.data) // 👈 ahora sí es un array
  } catch (err) {
    console.error('Error al cargar vuelos', err)
  } finally {
    setLoading(false)
  }
}

  useEffect(() => {
    fetchVuelos();
  }, []);

  if (loading) return <p className="text-center mt-10">Cargando vuelos...</p>;

  return (
    <Card className="mt-10">
      <CardHeader>
        <CardTitle>Gestión de Vuelos</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex justify-end gap-2 mb-4">
          <Button variant="destructive">Crear Pasajero +</Button>
          <VueloModal onSuccess={fetchVuelos} />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="border p-2">COD VUELO</th>
                <th className="border p-2">DESTINO</th>
                <th className="border p-2">AEROLÍNEA</th>
                <th className="border p-2">SALA</th>
                <th className="border p-2">HORA SALIDA</th>
                <th className="border p-2">HORA LLEGADA</th>
                <th className="border p-2">TIEMPO DE VUELO</th>
                <th className="border p-2">EDITAR</th>
                <th className="border p-2">VER PASAJEROS</th>
              </tr>
            </thead>
            <tbody>
              {vuelos.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center p-4">
                    No hay vuelos registrados
                  </td>
                </tr>
              ) : (
                vuelos.map((vuelo) => {
                  const salida = new Date(`1970-01-01T${vuelo.horasalida}`);
                  const llegada = new Date(`1970-01-01T${vuelo.horallegada}`);
                  const diffMs = llegada.getTime() - salida.getTime();
                  const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
                  const diffMin = Math.floor(
                    (diffMs % (1000 * 60 * 60)) / (1000 * 60)
                  );
                  const tiempoVuelo = `${diffHrs
                    .toString()
                    .padStart(2, "0")}:${diffMin.toString().padStart(2, "0")}`;

                  return (
                    <tr key={vuelo.codvuelo}>
                      <td className="border p-2">{vuelo.codvuelo}</td>
                      <td className="border p-2">
                        {vuelo.destino.descripcion}
                      </td>
                      <td className="border p-2">
                        {vuelo.aerolinea.descripcion}
                      </td>
                      <td className="border p-2">{vuelo.salaabordaje}</td>
                      <td className="border p-2">{vuelo.horasalida}</td>
                      <td className="border p-2">{vuelo.horallegada}</td>
                      <td className="border p-2">{tiempoVuelo}</td>
                      <td className="border p-2 text-center">
                        <Button size="sm" variant="outline">
                          Editar
                        </Button>
                      </td>
                      <td className="border p-2 text-center">
                        <Button size="sm" variant="secondary">
                          Pasajeros
                        </Button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
