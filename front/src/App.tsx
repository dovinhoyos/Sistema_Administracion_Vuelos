// import React from "react";
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
//   useNavigate,
// } from "react-router-dom";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
// import { Table, TableHeader, TableBody, TableRow, TableCell, TableHead } from "@/components/ui/table";
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
// import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

// // ------------------ Helpers de cookies simples ------------------
// const setCookie = (name: string, value: string, days = 1) => {
//   const expires = new Date(Date.now() + days * 864e5).toUTCString();
//   document.cookie = `${name}=${encodeURIComponent(value)}; path=/; expires=${expires};`;
// };

// const getCookie = (name: string) =>
//   document.cookie.split("; ").reduce((r, v) => {
//     const parts = v.split("=");
//     return parts[0] === name ? decodeURIComponent(parts[1]) : r;
//   }, "");

// const deleteCookie = (name: string) => {
//   document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
// };

// // ------------------ API client ------------------
// const API_BASE = "http://localhost:3333/dorado";

// async function apiLogin(username: string, password: string) {
//   const res = await fetch(`${API_BASE}/login`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ username, password }),
//   });
//   if (!res.ok) throw new Error("Login failed");
//   return res.json();
// }

// async function apiLogout() {
//   const res = await fetch(`${API_BASE}/logout`, {
//     method: "POST",
//     credentials: "include",
//     headers: { "Content-Type": "application/json" },
//   });
//   if (!res.ok) throw new Error("Logout failed");
//   return res.json();
// }

// async function apiGetVuelos() {
//   const res = await fetch(`${API_BASE}/vuelos/consultar`);
//   if (!res.ok) throw new Error("Error al obtener vuelos");
//   return res.json();
// }

// async function apiGetDestinos() {
//   const res = await fetch(`${API_BASE}/destinos/consultar`);
//   if (!res.ok) throw new Error("Error al obtener destinos");
//   return res.json();
// }

// async function apiGetAerolineas() {
//   const res = await fetch(`${API_BASE}/aerolineas/consultar`);
//   if (!res.ok) throw new Error("Error al obtener aerolíneas");
//   return res.json();
// }

// async function apiCrearVuelo(data: any) {
//   const res = await fetch(`${API_BASE}/vuelos/crear`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(data),
//   });
//   if (!res.ok) throw new Error("Error al crear vuelo");
//   return res.json();
// }

// // ------------------ Auth context ------------------
// const AuthContext = React.createContext<{
//   token: string | null;
//   setToken: (t: string | null) => void;
// }>({ token: null, setToken: () => {} });

// function AuthProvider({ children }: { children: React.ReactNode }) {
//   const [token, setTokenState] = React.useState<string | null>(() => {
//     const t = getCookie("token");
//     return t || null;
//   });

//   const setToken = (t: string | null) => {
//     if (t) setCookie("token", t, 1);
//     else deleteCookie("token");
//     setTokenState(t);
//   };

//   return (
//     <AuthContext.Provider value={{ token, setToken }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// // ------------------ Forms & Validation ------------------
// const loginSchema = z.object({
//   username: z.string().min(1, "Ingrese usuario"),
//   password: z.string().min(1, "Ingrese contraseña"),
// });

// type LoginForm = z.infer<typeof loginSchema>;

// function LoginPage() {
//   const { setToken } = React.useContext(AuthContext);
//   const navigate = useNavigate();

//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//   } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });

//   const onSubmit = async (data: LoginForm) => {
//     try {
//       const json = await apiLogin(data.username, data.password);
//       if (json.token) {
//         setToken(json.token);
//         navigate("/dashboard");
//       } else {
//         alert("No se recibió token");
//       }
//     } catch (e: any) {
//       alert(e.message || "Error al loguear");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
//       <Card className="w-full max-w-md">
//         <CardHeader>
//           <CardTitle>Panel de Administración — Login</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//             <div>
//               <Input {...register("username" as const)} placeholder="Usuario" />
//               {errors.username && (
//                 <p className="text-red-600 text-sm mt-1">{errors.username.message}</p>
//               )}
//             </div>

//             <div>
//               <Input {...register("password" as const)} type="password" placeholder="Contraseña" />
//               {errors.password && (
//                 <p className="text-red-600 text-sm mt-1">{errors.password.message}</p>
//               )}
//             </div>

//             <div className="flex justify-end">
//               <Button type="submit" disabled={isSubmitting}>
//                 Ingresar
//               </Button>
//             </div>
//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }

// // ------------------ Protected route ------------------
// function RequireAuth({ children }: { children: JSX.Element }) {
//   const { token } = React.useContext(AuthContext);
//   if (!token) return <Navigate to="/login" replace />;
//   return children;
// }

// // ------------------ Crear Vuelo Modal ------------------
// const vueloSchema = z
//   .object({
//     coddestino: z.string().min(1, "Seleccione destino"),
//     codaerolinea: z.string().min(1, "Seleccione aerolínea"),
//     salaabordaje: z.string().min(1, "Ingrese sala"),
//     horasalida: z.string().regex(/^\d{2}:\d{2}:\d{2}$/, "Formato HH:mm:ss"),
//     horallegada: z.string().regex(/^\d{2}:\d{2}:\d{2}$/, "Formato HH:mm:ss"),
//   })
//   .refine((data) => data.horasalida < data.horallegada, {
//     message: "La hora de salida debe ser menor a la de llegada",
//     path: ["horallegada"],
//   });

// type VueloForm = z.infer<typeof vueloSchema>;

// function CrearVueloModal({ onCreated }: { onCreated: () => void }) {
//   const [open, setOpen] = React.useState(false);
//   const [destinos, setDestinos] = React.useState<any[]>([]);
//   const [aerolineas, setAerolineas] = React.useState<any[]>([]);

//   const form = useForm<VueloForm>({ resolver: zodResolver(vueloSchema) });

//   React.useEffect(() => {
//     if (open) {
//       apiGetDestinos().then(setDestinos).catch(console.error);
//       apiGetAerolineas().then(setAerolineas).catch(console.error);
//     }
//   }, [open]);

//   const onSubmit = async (data: VueloForm) => {
//     try {
//       await apiCrearVuelo({
//         coddestino: Number(data.coddestino),
//         codaerolinea: Number(data.codaerolinea),
//         salaabordaje: data.salaabordaje,
//         horasalida: data.horasalida,
//         horallegada: data.horallegada,
//       });
//       setOpen(false);
//       form.reset();
//       onCreated();
//     } catch (e: any) {
//       alert(e.message || "Error al crear vuelo");
//     }
//   };

//   return (
//     <Dialog open={open} onOpenChange={setOpen}>
//       <DialogTrigger asChild>
//         <Button variant="outline">Crea Vuelo +</Button>
//       </DialogTrigger>
//       <DialogContent>
//         <DialogHeader>
//           <DialogTitle>Crear nuevo vuelo</DialogTitle>
//         </DialogHeader>
//         <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
//           <div>
//             <label className="text-sm font-medium">Destino</label>
//             <Select onValueChange={(val) => form.setValue("coddestino", val)}>
//               <SelectTrigger>
//                 <SelectValue placeholder="Seleccione destino" />
//               </SelectTrigger>
//               <SelectContent>
//                 {destinos.map((d) => (
//                   <SelectItem key={d.coddestino} value={String(d.coddestino)}>
//                     {d.descripcion}
//                   </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//             {form.formState.errors.coddestino && (
//               <p className="text-red-600 text-sm mt-1">
//                 {form.formState.errors.coddestino.message}
//               </p>
//             )}
//           </div>

//           <div>
//             <label className="text-sm font-medium">Aerolínea</label>
//             <Select onValueChange={(val) => form.setValue("codaerolinea", val)}>
//               <SelectTrigger>
//                 <SelectValue placeholder="Seleccione aerolínea" />
//               </SelectTrigger>
//               <SelectContent>
//                 {aerolineas.map((a) => (
//                   <SelectItem key={a.codaerolinea} value={String(a.codaerolinea)}>
//                     {a.descripcion}
//                   </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//             {form.formState.errors.codaerolinea && (
//               <p className="text-red-600 text-sm mt-1">
//                 {form.formState.errors.codaerolinea.message}
//               </p>
//             )}
//           </div>

//           <div>
//             <Input placeholder="Sala de abordaje" {...form.register("salaabordaje")} />
//             {form.formState.errors.salaabordaje && (
//               <p className="text-red-600 text-sm mt-1">
//                 {form.formState.errors.salaabordaje.message}
//               </p>
//             )}
//           </div>

//           <div>
//             <Input type="text" placeholder="Hora salida (HH:mm:ss)" {...form.register("horasalida")} />
//             {form.formState.errors.horasalida && (
//               <p className="text-red-600 text-sm mt-1">
//                 {form.formState.errors.horasalida.message}
//               </p>
//             )}
//           </div>

//           <div>
//             <Input type="text" placeholder="Hora llegada (HH:mm:ss)" {...form.register("horallegada")} />
//             {form.formState.errors.horallegada && (
//               <p className="text-red-600 text-sm mt-1">
//                 {form.formState.errors.horallegada.message}
//               </p>
//             )}
//           </div>

//           <div className="flex justify-end">
//             <Button type="submit">Crear Vuelo</Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// }

// // ------------------ Dashboard ------------------
// function DashboardPage() {
//   const { setToken } = React.useContext(AuthContext);
//   const navigate = useNavigate();

//   const [flights, setFlights] = React.useState<any[]>([]);

//   const loadFlights = React.useCallback(() => {
//     apiGetVuelos().then(setFlights).catch(console.error);
//   }, []);

//   React.useEffect(() => {
//     loadFlights();
//   }, [loadFlights]);

//   const onLogout = async () => {
//     try {
//       await apiLogout();
//     } catch (e) {
//       console.warn("Logout error", e);
//     }
//     setToken(null);
//     navigate("/login");
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <Card className="max-w-6xl mx-auto">
//         <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
//           <CardTitle>Panel de Administración</CardTitle>
//           <Button variant="outline" onClick={onLogout}>
//             Cerrar Sesión
//           </Button>
//         </CardHeader>
//         <CardContent className="space-y-6">
//           <a className="text-slate-600 underline">Gestión de Vuelos</a>
//           <div className="flex justify-end gap-3">
//             <Button variant="outline">Crear Pasajero +</Button>
//             <CrearVueloModal onCreated={loadFlights} />
//           </div>
//           <Table>
//             <TableHeader>
//               <TableRow>
//                 <TableHead>COD VUELO</TableHead>
//                 <TableHead>DESTINO</TableHead>
//                 <TableHead>AEROLINEA</TableHead>
//                 <TableHead>SALA</TableHead>
//                 <TableHead>HORA SALIDA</TableHead>
//                 <TableHead>HORA LLEGADA</TableHead>
//                 <TableHead>TIEMPO DE VUELO</TableHead>
//                 <TableHead>EDITAR</TableHead>
//                 <TableHead>VER PASAJEROS</TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {flights.map((f, idx) => (
//                 <TableRow key={idx}>
//                   <TableCell>{f.codvuelo}</TableCell>
//                   <TableCell>{f.destino}</TableCell>
//                   <TableCell>{f.aerolinea}</TableCell>
//                   <TableCell>{f.salaabordaje}</TableCell>
//                   <TableCell>{f.horasalida}</TableCell>
//                   <TableCell>{f.horallegada}</TableCell>
//                   <TableCell>{f.tiempovuelo}</TableCell>
//                   <TableCell>
//                     <Button variant="outline" size="sm">Editar</Button>
//                   </TableCell>
//                   <TableCell>
//                     <Button variant="outline" size="sm">Pasajeros</Button>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }

// // ------------------ App ------------------
// export default function App() {
//   return (
//     <AuthProvider>
//       <Router>
//         <Routes>
//           <Route path="/" element={<Navigate to="/dashboard" replace />} />
//           <Route path="/login" element={<LoginPage />} />
//           <Route
//             path="/dashboard"
//             element={
//               <RequireAuth>
//                 <DashboardPage />
//               </RequireAuth>
//             }
//           />
//           <Route path="*" element={<Navigate to="/login" replace />} />
//         </Routes>
//       </Router>
//     </AuthProvider>
//   );
// }
import { useAuth, AuthProvider } from "@/context/AuthContext";
import LoginForm from "@/components/LoginForm";
import Dashboard from "@/pages/Dashboard";

function Main() {
  const { user } = useAuth();
  return user ? <Dashboard /> : <LoginForm />;
}

export default function App() {
  return (
    <AuthProvider>
      <Main />
    </AuthProvider>
  );
}
