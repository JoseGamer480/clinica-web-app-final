import { Appointment } from "features/appointments/appointment";
import { Badge } from "primereact/badge";
import { Tag } from "primereact/tag";
import type { EventProps } from "react-big-calendar";

export const AgendaEvent = ({ event }: EventProps<object>) => {
  const { client, expert, service } = event as Appointment;
  return (
    <div className="flex flex-col gap-1">
      <div className="flex flex-row flex-wrap space-x-2">
        <Tag value={client?.phoneNumber} />
        <Tag severity="info" value={client?.nickname} rounded className="p-overlay-badge">
          {client?.note && <Badge severity="danger"></Badge>}
        </Tag>
        <Tag style={{ background: `#${service?.color}`, color: "black" }} value={service?.name} />
        <Tag style={{ background: `#${expert?.color}` }} value={expert?.nickname} rounded />
      </div>
    </div>
  );
};
