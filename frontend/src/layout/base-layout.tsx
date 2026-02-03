import type { ReactNode } from "react";
import { BaseToolbar } from "./base-toolbar";

type BaseLayoutProps = {
  children: ReactNode;
};

export const BaseLayout = ({ children }: BaseLayoutProps) => {
  return (
    <>
      <BaseToolbar />
      {children}
    </>
  )
}
