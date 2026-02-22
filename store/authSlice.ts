import { EdbAdminUser, EdbAdminUserState } from "@/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: EdbAdminUserState = {
    timestamp: Date.now(),
    userData: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setUser: (state, action: PayloadAction<EdbAdminUser>) => {
            state.userData = action.payload;
        },

        logoutUser: (state) => {
            state.userData = null;
            state.timestamp = Date.now();
        }
    }
})

export const { setUser, logoutUser } = authSlice.actions;
export default authSlice.reducer;