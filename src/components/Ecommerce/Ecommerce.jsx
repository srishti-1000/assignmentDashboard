import { Typography } from "@mui/material";
import React from "react";
import StatCard from "../../common-components/StatCard";
import ProjectionChart from "./ProjectionChart";
import RevenueChart from "./RevenueChart";
import RevenueByLocation from "./RevenueByLocation";
import TopSellingProducts from "./TopSellingProducts";
import TotalSales from "./TotalSales";

export default function Ecommerce() {
  return (
    <div style={{ width: "100%" }}>
      <Typography variant="h6" gutterBottom>
        eCommerce
      </Typography>

      <div style={{ display: "flex" }}>

        <div
          className="cards"
          style={{
            width: "50%",
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "16px",
          }}
        >
          <StatCard title="Customers" value="3,761" percentage="+32%" trend="up" />
          <StatCard title="Orders" value="1,245" percentage="-12%" trend="down" />
          <StatCard title="Revenue" value="982" percentage="+18%" trend="up" />
          <StatCard title="Growth" value="623" percentage="-5%" trend="down" />
        </div>


        <div className="projections" style={{ width: "50%", padding: "16px" }}>
          <ProjectionChart />
        </div>
      </div>
      <div style={{display: "flex"}}>
      <div className="revenue" style={{ width: "50%", padding: "16px" }}>
        <RevenueChart
          xData={[1, 2, 3, 4, 5, 6]}
          series={[
            { id: 'Revenue', type: 'line', data: [500, 700, 800, 600, 900, 1200] },
            { id: 'Profit', type: 'line', data: [200, 400, 500, 300, 600, 800] },
          ]}
          yMin={0}
          yMax={1500}
        />
      </div>
        <div className="revenueByLocation">
          <RevenueByLocation />
        </div>
      </div>
      
      <div style={{display: "flex"}}>
        <div><TopSellingProducts /></div>
        <div><TotalSales /></div>
      </div>
    </div>
  );
}
