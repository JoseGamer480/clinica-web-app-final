export interface Expert {
  id: number;
  nickname: string;
  color: string;
  specialty?: string;
}

export const DEFAULT_EXPERT: Expert = {
  id: 0,
  nickname: "",
  color: "",
  specialty: "",
};
