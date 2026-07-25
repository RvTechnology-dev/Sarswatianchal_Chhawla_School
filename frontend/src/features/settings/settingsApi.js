import { baseApi } from "@/services/baseApi";

export const settingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSetting: builder.query({
      query: (key) => ({
        url: `/settings/${key}`,

        method: "GET",
      }),

      providesTags: ["Theme"],
    }),

    saveSetting: builder.mutation({
      query: ({ key, value }) => ({
        url: `/settings/${key}`,

        method: "PUT",

        data: {
          value,
        },
      }),

      invalidatesTags: ["Theme"],
    }),
  }),
});

export const {
  useGetSettingQuery,

  useSaveSettingMutation,
} = settingsApi;
