import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const questionApi = createApi({
    reducerPath: "questionApi",
    baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:8080/api/v1/questions" }),
    endpoints: (builder) => ({
        getOldestDueQuestion: builder.query({
            query: () => "/oldestDue",
        }),
    }),
});

export default questionApi;
export const { useGetOldestDueQuestionQuery } = questionApi;
