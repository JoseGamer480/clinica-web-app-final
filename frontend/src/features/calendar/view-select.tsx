import { Dropdown, DropdownChangeEvent } from "primereact/dropdown";
import { useSearchParams } from "react-router-dom";
import { getFormattedDate } from "shared/utils/time-utils";
import type { View } from "react-big-calendar";

type ViewSelectProps = {
  onView: (view: View) => void;
};

export const ViewSelect = ({ onView }: ViewSelectProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const view = searchParams.get("view") || "day";
  const calendarDate = searchParams.get("date") || getFormattedDate(new Date());

  const handleChange = (event: DropdownChangeEvent) => {
    setSearchParams({ date: calendarDate, view: event.target.value });
    onView(event.target.value as View);
  };

  const views = [
    { name: "Mes", code: "month" },
    { name: "Semana", code: "week" },
    { name: "Día", code: "day" },
    { name: "Agenda", code: "agenda" },
  ];
  return <Dropdown value={view} optionValue="code" onChange={handleChange} options={views} optionLabel="name" placeholder="Select a View" />;
};
