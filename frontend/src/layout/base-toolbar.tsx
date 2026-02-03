import { Menubar } from "primereact/menubar";
import { MenuItem } from "primereact/menuitem";
import { useNavigate } from "react-router-dom";
import { clearAuth, getUser } from "auth/auth-storage";

export const BaseToolbar = () => {
  const navigate = useNavigate();
  const user = getUser();

  const handleNavigation = (to: string) => {
    navigate(to);
  };
  const items: MenuItem[] = [];

  items.push({
    label: "Citas",
    icon: "pi pi-calendar",
    command: () => handleNavigation("/appointments"),
  });

  if (user?.role !== "paciente") {
    items.push({
      label: "Pacientes",
      icon: "pi pi-envelope",
      command: () => handleNavigation("/clients"),
    });
  }

  if (user?.role === "admin" || user?.role === "medico" || user?.role === "paciente") {
    items.push({
      label: "Medicos",
      icon: "pi pi-star",
      command: () => handleNavigation("/experts"),
    });
    items.push({
      label: "Especialidades",
      icon: "pi pi-search",
      command: () => handleNavigation("/services"),
    });
  }

  if (user?.role === "admin") {
    items.push({
      label: "Usuarios",
      icon: "pi pi-users",
      command: () => handleNavigation("/users"),
    });
  }

  items.push({
    label: "Salir",
    icon: "pi pi-sign-out",
    command: () => {
      clearAuth();
      navigate("/login");
    },
  });

  const end = user ? (
    <div className="flex items-center gap-2 text-sm px-2">
      <span>
        {user.username} ({user.role})
      </span>
    </div>
  ) : null;

  return (
    <div className="card">
      <Menubar model={items} end={end} />
    </div>
  );
};
