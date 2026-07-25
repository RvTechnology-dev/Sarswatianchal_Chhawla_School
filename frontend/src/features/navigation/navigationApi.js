// import { baseApi } from "@/services/baseApi";

// export const navigationApi = baseApi.injectEndpoints({
//   endpoints: (builder) => ({
//     getNavigation: builder.query({
//       query: () => ({
//         url: "/navigation",
//         method: "GET",
//       }),
//       providesTags: ["Navigation"],
//       transformResponse: (response) => {
//         return response.map((item) => ({
//           label: item.label,
//           path: item.url || null,
//           dropdown:
//             item.children && item.children.length > 0
//               ? item.children.map((child) => ({
//                   label: child.label,
//                   path: child.url,
//                 }))
//               : null,
//         }));
//       },
//     }),
//   }),
// });

// export const { useGetNavigationQuery } = navigationApi;

import { baseApi } from "@/services/baseApi";

export const navigationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /* ================= PUBLIC ================= */
    getNavigation: builder.query({
      query: () => ({
        url: "/navigation",
        method: "GET",
      }),
      providesTags: ["Navigation"],
      transformResponse: (response) =>
        response.map((item) => ({
          label: item.label,
          path: item.page
            ? item.page.slug === "home"
              ? "/"
              : `/${item.page.slug}`
            : item.externalUrl || null,

          dropdown:
            item.children?.length > 0
              ? item.children.map((child) => ({
                  label: child.label,
                  path: child.page
                    ? child.page.slug === "home"
                      ? "/"
                      : `/${child.page.slug}`
                    : child.externalUrl || null,
                }))
              : null,
        })),
    }),

    /* ================= ADMIN LIST ================= */
    getAllNavigation: builder.query({
      query: () => ({
        url: "/navigation/admin",
        method: "GET",
      }),
      providesTags: ["Navigation"],
    }),

    /* ================= CREATE ================= */
    createNavigation: builder.mutation({
      query: (data) => ({
        url: "/navigation",
        method: "POST",
        data,
      }),
      invalidatesTags: ["Navigation"],
    }),

    /* ================= UPDATE ================= */
    updateNavigation: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/navigation/${id}`,
        method: "PUT",
        data,
      }),
      invalidatesTags: ["Navigation"],
    }),

    /* ================= DELETE ================= */
    deleteNavigation: builder.mutation({
      query: (id) => ({
        url: `/navigation/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Navigation"],
    }),
    moveNavigation: builder.mutation({
      query: ({ id, direction }) => ({
        url: `/navigation/move/${id}`,
        method: "PATCH",
        data: { direction },
      }),
      invalidatesTags: ["Navigation"],
    }),
  }),
});

export const {
  useGetNavigationQuery,
  useGetAllNavigationQuery,
  useCreateNavigationMutation,
  useUpdateNavigationMutation,
  useDeleteNavigationMutation,
  useMoveNavigationMutation,
} = navigationApi;
