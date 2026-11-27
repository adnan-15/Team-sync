import { ChartArea } from "lucide-react";
import React from "react";
import { NavLink } from "react-router";

const NavigationTab = ({ path, title, Icon }) => {
  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        `flex gap-3 pl-4 py-2 ${isActive ? "border-[var(--primary)]" : "bg-[var(--secondary)]"}`
      }
      end="/"
    >
      <ChartArea size={23} />
      {title}
    </NavLink>
  );
};

export default NavigationTab;
