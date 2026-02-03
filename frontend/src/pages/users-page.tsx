import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Dropdown } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";
import { Button } from "primereact/button";
import { ColorPicker } from "primereact/colorpicker";
import { BASE_URL } from "api/api-const";
import { getToken } from "auth/auth-storage";
import { UserRole } from "auth/auth-types";
import { BaseTable, TableColumnProp } from "shared/ui/base-table";

type UserItem = {
  id: number;
  username: string;
  role: UserRole;
  expertId?: number;
  clientId?: number;
};

const ROLE_OPTIONS = [
  { label: "Admin", value: "admin" },
  { label: "Médico", value: "medico" },
  { label: "Paciente", value: "paciente" },
];

export const UsersPage = () => {
  const token = getToken();
  const [users, setUsers] = useState<UserItem[]>([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("medico");
  const [expertId, setExpertId] = useState<number | null>(null);
  const [clientId, setClientId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isCreatingPatient, setIsCreatingPatient] = useState(false);
  const [isCreatingMedic, setIsCreatingMedic] = useState(false);

  const [patientUsername, setPatientUsername] = useState("");
  const [patientPassword, setPatientPassword] = useState("");
  const [patientNickname, setPatientNickname] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [patientFirstName, setPatientFirstName] = useState("");
  const [patientLastName, setPatientLastName] = useState("");
  const [patientNote, setPatientNote] = useState("");

  const [medicUsername, setMedicUsername] = useState("");
  const [medicPassword, setMedicPassword] = useState("");
  const [medicNickname, setMedicNickname] = useState("");
  const [medicColor, setMedicColor] = useState("");
  const [medicSpecialty, setMedicSpecialty] = useState<string>("");

  const columns: TableColumnProp[] = [
    { field: "username", header: "Usuario" },
    { field: "role", header: "Rol" },
    { field: "expertId", header: "ExpertId" },
    { field: "clientId", header: "ClientId" },
  ];

  const fetchUsers = async () => {
    if (!token) return;
    try {
      const response = await fetch(`${BASE_URL}users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) {
        throw new Error("No autorizado");
      }
      const data = await response.json();
      setUsers(data);
    } catch {
      toast.error("No se pudo cargar usuarios.");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const authHeaders = () => ({
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  });

  const handleCreate = async () => {
    if (!username || !password) {
      toast.warn("Usuario y contraseña son obligatorios.");
      return;
    }
    setIsLoading(true);
    const payload: Record<string, unknown> = { username, password, role };
    if (role === "medico" && expertId) payload.expertId = expertId;
    if (role === "paciente" && clientId) payload.clientId = clientId;

    try {
      const response = await fetch(`${BASE_URL}users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error("Error al crear usuario");
      }
      toast.success("Usuario creado.");
      setUsername("");
      setPassword("");
      setExpertId(null);
      setClientId(null);
      await fetchUsers();
    } catch {
      toast.error("No se pudo crear usuario.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreatePatientUser = async () => {
    if (!token) return;
    if (!patientUsername || !patientPassword) {
      toast.warn("Usuario y contraseña son obligatorios.");
      return;
    }
    if (!patientNickname || !patientPhone || !patientFirstName || !patientLastName) {
      toast.warn("Completa los datos del paciente.");
      return;
    }
    setIsCreatingPatient(true);
    try {
      const clientResponse = await fetch(`${BASE_URL}clients`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          nickname: patientNickname,
          phoneNumber: patientPhone,
          firstName: patientFirstName,
          lastName: patientLastName,
          note: patientNote || "",
        }),
      });
      if (!clientResponse.ok) {
        throw new Error("No se pudo crear paciente");
      }
      const client = await clientResponse.json();

      const userResponse = await fetch(`${BASE_URL}users`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          username: patientUsername,
          password: patientPassword,
          role: "paciente",
          clientId: client.id,
        }),
      });
      if (!userResponse.ok) {
        throw new Error("No se pudo crear usuario paciente");
      }
      toast.success("Paciente y usuario creados.");
      setPatientUsername("");
      setPatientPassword("");
      setPatientNickname("");
      setPatientPhone("");
      setPatientFirstName("");
      setPatientLastName("");
      setPatientNote("");
      await fetchUsers();
    } catch {
      toast.error("Error al crear paciente.");
    } finally {
      setIsCreatingPatient(false);
    }
  };

  const handleCreateMedicUser = async () => {
    if (!token) return;
    if (!medicUsername || !medicPassword) {
      toast.warn("Usuario y contraseña son obligatorios.");
      return;
    }
    if (!medicNickname || !medicColor) {
      toast.warn("Completa los datos del médico.");
      return;
    }
    setIsCreatingMedic(true);
    try {
      const expertResponse = await fetch(`${BASE_URL}experts`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          nickname: medicNickname,
          color: medicColor,
          specialty: medicSpecialty || undefined,
        }),
      });
      if (!expertResponse.ok) {
        throw new Error("No se pudo crear médico");
      }
      const expert = await expertResponse.json();

      const userResponse = await fetch(`${BASE_URL}users`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({
          username: medicUsername,
          password: medicPassword,
          role: "medico",
          expertId: expert.id,
        }),
      });
      if (!userResponse.ok) {
        throw new Error("No se pudo crear usuario médico");
      }
      toast.success("Médico y usuario creados.");
      setMedicUsername("");
      setMedicPassword("");
      setMedicNickname("");
      setMedicColor("");
      setMedicSpecialty("");
      await fetchUsers();
    } catch {
      toast.error("Error al crear médico.");
    } finally {
      setIsCreatingMedic(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="card p-3">
        <h3 className="mb-3">Crear usuario</h3>
        <div className="flex flex-col gap-3">
          <InputText placeholder="Usuario" value={username} onChange={(e) => setUsername(e.target.value)} />
          <Password placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} feedback={false} />
          <Dropdown value={role} options={ROLE_OPTIONS} onChange={(e) => setRole(e.value)} placeholder="Rol" />
          {role === "medico" && <InputNumber placeholder="ExpertId" value={expertId} onValueChange={(e) => setExpertId(e.value ?? null)} />}
          {role === "paciente" && <InputNumber placeholder="ClientId" value={clientId} onValueChange={(e) => setClientId(e.value ?? null)} />}
          <Button label={isLoading ? "Creando..." : "Crear usuario"} onClick={handleCreate} disabled={isLoading} />
        </div>
      </div>

      <div className="card p-3">
        <h3 className="mb-3">Crear paciente + usuario</h3>
        <div className="flex flex-col gap-3">
          <InputText placeholder="Usuario" value={patientUsername} onChange={(e) => setPatientUsername(e.target.value)} />
          <Password placeholder="Contraseña" value={patientPassword} onChange={(e) => setPatientPassword(e.target.value)} feedback={false} />
          <InputText placeholder="Nickname" value={patientNickname} onChange={(e) => setPatientNickname(e.target.value)} />
          <InputText placeholder="Teléfono" value={patientPhone} onChange={(e) => setPatientPhone(e.target.value)} />
          <InputText placeholder="Nombres" value={patientFirstName} onChange={(e) => setPatientFirstName(e.target.value)} />
          <InputText placeholder="Apellidos" value={patientLastName} onChange={(e) => setPatientLastName(e.target.value)} />
          <InputText placeholder="Nota (opcional)" value={patientNote} onChange={(e) => setPatientNote(e.target.value)} />
          <Button label={isCreatingPatient ? "Creando..." : "Crear paciente"} onClick={handleCreatePatientUser} disabled={isCreatingPatient} />
        </div>
      </div>

      <div className="card p-3">
        <h3 className="mb-3">Crear médico + usuario</h3>
        <div className="flex flex-col gap-3">
          <InputText placeholder="Usuario" value={medicUsername} onChange={(e) => setMedicUsername(e.target.value)} />
          <Password placeholder="Contraseña" value={medicPassword} onChange={(e) => setMedicPassword(e.target.value)} feedback={false} />
          <InputText placeholder="Nickname" value={medicNickname} onChange={(e) => setMedicNickname(e.target.value)} />
          <Dropdown
            value={medicSpecialty}
            options={[
              { label: "Medicina General", value: "Medicina General" },
              { label: "Pediatría", value: "Pediatría" },
              { label: "Cardiología", value: "Cardiología" },
              { label: "Dermatología", value: "Dermatología" },
              { label: "Ginecología", value: "Ginecología" },
              { label: "Odontología", value: "Odontología" },
            ]}
            placeholder="Especialidad"
            onChange={(e) => setMedicSpecialty(e.value)}
          />
          <div className="flex items-center gap-3">
            <span>Color</span>
            <ColorPicker
              value={medicColor}
              onChange={(e) => setMedicColor(String(e.value ?? ""))}
            />
          </div>
          <Button label={isCreatingMedic ? "Creando..." : "Crear médico"} onClick={handleCreateMedicUser} disabled={isCreatingMedic} />
        </div>
      </div>

      <div className="card p-3">
        <h3 className="mb-3">Usuarios</h3>
        <BaseTable onEdit={() => {}} data={users} columns={columns} />
      </div>
    </div>
  );
};
