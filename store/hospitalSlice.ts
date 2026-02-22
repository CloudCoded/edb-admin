// store/hospitalSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { HospitalItem } from "@/components/table/hospitals";
interface HospitalState {
  selected: HospitalItem | null;
}

const initialState: HospitalState = {
  selected: null,
};

const hospitalSlice = createSlice({
  name: "hospital",
  initialState,
  reducers: {
    setHospital: (state, action: PayloadAction<HospitalItem>) => {
      state.selected = action.payload;
    },
  },
});

export const { setHospital } = hospitalSlice.actions;
export default hospitalSlice.reducer;