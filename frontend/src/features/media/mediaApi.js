import { baseApi } from "@/services/baseApi";

export const mediaApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMedia: builder.query({
      query: () => ({
        url: "/media",
        method: "GET",
      }),

      providesTags: ["Media"],
    }),

    getMediaById: builder.query({
      query: (id) => ({
        url: `/media/${id}`,
        method: "GET",
      }),
    }),

    uploadMedia: builder.mutation({
      query: (formData) => ({
        url: "/media/upload",
        method: "POST",
        data: formData,
      }),

      invalidatesTags: ["Media"],
    }),
    getMediaUsage: builder.query({
      query: (id) => ({
        url: `/media/usage/${id}`,
        method: "GET",
      }),
    }),
    deleteMedia: builder.mutation({
      query: (id) => ({
        url: `/media/${id}`,
        method: "DELETE",
      }),

      invalidatesTags: ["Media"],
    }),
  }),
});

export const {
  useGetMediaQuery,
  useGetMediaByIdQuery,
  useUploadMediaMutation,
  useGetMediaUsageQuery,
  useDeleteMediaMutation,
} = mediaApi;
