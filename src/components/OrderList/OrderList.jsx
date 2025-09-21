import { Typography } from '@mui/material'
import React from 'react'
import OrderListNavbar from './OrderListNavbar'
import OrderListTable from './OrderListTable'

export default function OrderList() {
  return (
    <div>
        <Typography>Order List</Typography>
        <OrderListNavbar />
        <OrderListTable />
    </div>
  )
}
