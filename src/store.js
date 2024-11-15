import { configureStore } from "@reduxjs/toolkit";
import questionReducer from "./features/question/questionSlice.js";
import questionApi from "./features/question/questionApi.js";

const store = configureStore({
    reducer: {
        question: questionReducer,
        [questionApi.reducerPath]: questionApi.reducer,
    },
    middleware: (getDefaltMiddleware) => 
        getDefaltMiddleware().concat(questionApi.middleware),
});

export default store;
