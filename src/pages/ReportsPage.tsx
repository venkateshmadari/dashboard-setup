import React from "react";
import { useLocation } from "react-router-dom";

const ReportsPage = () => {
  const location = useLocation();
  return <div>page - {location?.pathname}</div>;
};

export default ReportsPage;
