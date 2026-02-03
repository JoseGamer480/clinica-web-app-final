import { Appointment } from "features/appointments/appointment";
import { Badge } from "primereact/badge";
import { Tag } from "primereact/tag";
import type { EventProps } from "react-big-calendar";

export const MonthEvent = ({ event }: EventProps<object>) => {
  const { client } = event as Appointment;
  return (
    <div className="flex flex-row place-content-between">
      <Tag value={client?.phoneNumber} />
      <Tag severity="info" value={client?.nickname} rounded className="p-overlay-badge">
        {client?.note && <Badge severity="danger"></Badge>}
      </Tag>
    </div>
  );
};
