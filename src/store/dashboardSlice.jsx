// store/dashboardSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  activeDashboard: "Default",
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    setActiveDashboard: (state, action) => {
      state.activeDashboard = action.payload;
    },
  },
});

export const { setActiveDashboard } = dashboardSlice.actions;
export default dashboardSlice.reducer;
