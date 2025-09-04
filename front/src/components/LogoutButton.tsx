import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

export default function LogoutButton() {
  const { logout } = useAuth();

  return (
    <Button variant="destructive" onClick={logout} className="mt-4">
      Cerrar Sesión
    </Button>
  );
}
