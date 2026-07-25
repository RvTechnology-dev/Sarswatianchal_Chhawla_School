import { baseApi } from "@/services/baseApi";

export const pageApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /* ================= PUBLIC ================= */

    getPageBySlug: builder.query({
      query: (slug) => ({
        url: `/pages/${slug}`,
        method: "GET",
      }),
      providesTags: ["Page"],
    }),

    /* ================= ADMIN ================= */

    getAllPages: builder.query({
      query: () => ({
        url: "/pages/admin",
        method: "GET",
      }),
      providesTags: ["Page"],
    }),

    createPage: builder.mutation({
      query: (data) => ({
        url: "/pages",
        method: "POST",
        data,
      }),
      invalidatesTags: ["Page"],
    }),
    updatePage: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/pages/${id}`,
        method: "PUT",
        data,
      }),
      invalidatesTags: ["Page"],
    }),
    deletePage: builder.mutation({
      query: (id) => ({
        url: `/pages/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Page"],
    }),

    createSection: builder.mutation({
      query: (data) => ({
        url: "/pages/section",
        method: "POST",
        data,
      }),
      invalidatesTags: ["Page"],
    }),
    updateSection: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/pages/section/${id}`,
        method: "PUT",
        data,
      }),
      invalidatesTags: ["Page"],
    }),
    deleteSection: builder.mutation({
      query: (id) => ({
        url: `/pages/section/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Page"],
    }),
    moveSection: builder.mutation({
      query: ({ id, direction }) => ({
        url: `/pages/section/${id}/move`,
        method: "PUT",
        data: { direction },
      }),
      invalidatesTags: ["Page"],
    }),

    toggleSection: builder.mutation({
      query: (id) => ({
        url: `/pages/section/${id}/toggle`,
        method: "PATCH",
      }),
      invalidatesTags: ["Page"],
    }),
  }),
});

export const {
  useGetPageBySlugQuery,
  useGetAllPagesQuery,
  useCreatePageMutation,
  useUpdatePageMutation,
  useDeletePageMutation,
  useCreateSectionMutation,
  useUpdateSectionMutation,
  useDeleteSectionMutation,
  useMoveSectionMutation,
  useToggleSectionMutation,
} = pageApi;
