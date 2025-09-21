import { Typography } from '@mui/material'
import React from 'react'
import DonatChart from '../../common-components/DonatChart';

export default function TotalSales() {

    const pieData = [
        { value: 5, label: "A", amount: 100 },
        { value: 10, label: "B", amount: 200 },
        { value: 15, label: "C" , amount: 300},
        { value: 20, label: "D", amount: 400 },
        { value: 25, label: "E", amount: 500 },
        { value: 30, label: "F", amount: 600 },
      ];

  return (
    <div>
        <Typography>TotalSales</Typography>
        <DonatChart data={pieData} width={250} height={250} innerRadius={80} />
    </div>
  )
}
