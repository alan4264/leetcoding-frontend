import { createSlice } from "@reduxjs/toolkit";

const questionSlice = createSlice({
    name: "question",
    initialState: { 
        question: null
    },
});

export default questionSlice.reducer;
