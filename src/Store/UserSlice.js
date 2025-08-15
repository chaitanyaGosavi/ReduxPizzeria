import { createSlice } from "@reduxjs/toolkit"

const initialUserState = {
    "userName" : null
}

const UserSlice = createSlice({
    name : "user",
    initialState : initialUserState,
    reducers :{
        updateUserName(state, action) {
            state.userName = action.payload ;
        }
    }
}) ;

export const {updateUserName} = UserSlice.actions;
export default UserSlice.reducer
