export type UserRole = "admin" | "medico" | "paciente";

export type AuthUser = {
  id: number;
  username: string;
  role: UserRole;
  expertId?: number;
  clientId?: number;
};
