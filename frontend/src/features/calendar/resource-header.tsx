import { setExpertDrawerVisibility } from "features/experts/expert-slice";
import { Expert } from "features/experts/expert";
import { Tag } from "primereact/tag";
import { useDispatch } from "react-redux";
import type { ResourceHeaderProps as RBCResourceHeaderProps } from "react-big-calendar";

export const ResourceHeader = ({ resource }: RBCResourceHeaderProps<object>) => {
  const dispatch = useDispatch();
  const expert = resource as Expert | undefined;
  const editResource = () => {
    // TODO: should open right form too
    dispatch(setExpertDrawerVisibility(true));
  };
  return (
    <div className="my-1">
      <Tag onClick={editResource} style={{ background: `#${expert?.color}`, color: "white" }} value={expert?.nickname} />
    </div>
  );
};
