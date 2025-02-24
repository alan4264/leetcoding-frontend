import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const questionApi = createApi({
    reducerPath: "questionApi",
    baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:8080/api/v1/questions" }),
    endpoints: (builder) => ({
        duesCount: builder.query({
            query: () => "/duesCount",
        }),
        dueQuestionToReviewFirst: builder.query({
            query: () => "/dueQuestionToReviewFirst",
        }),
        reviewToday: builder.mutation({
            query: (question) => ({
                url: `/${question.id}/reviewToday`,
                method: "PATCH",
                body: question
            })
        })
    })
});

export default questionApi;
export const { useDuesCountQuery, useDueQuestionToReviewFirstQuery, useReviewTodayMutation } 
    = questionApi;
