import { useState } from "react";
import { useGetMediaQuery } from "@/features/media/mediaApi";
import MediaDetailsDrawer from "@/components/admin/MediaDetailsDrawer";
export default function MediaLibraryPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [selectedMediaId, setSelectedMediaId] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { data: media = [], isLoading } = useGetMediaQuery();

  const filteredMedia = media.filter((item) => {
    const matchesSearch =
      item.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.publicId?.toLowerCase().includes(search.toLowerCase());

    const matchesType = typeFilter === "ALL" ? true : item.type === typeFilter;

    return matchesSearch && matchesType;
  });

  return (
    <>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">Media Library</h1>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search media..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
          w-full
          border
          rounded-lg
          px-4
          py-2
          mb-4
        "
        />

        {/* FILTERS */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {["ALL", "IMAGE", "PDF", "DOC", "EXCEL"].map((type) => (
            <button
              key={type}
              onClick={() => setTypeFilter(type)}
              className={`
              px-4 py-2 rounded
              ${typeFilter === type ? "bg-teal-600 text-white" : "bg-gray-100"}
            `}
            >
              {type}
            </button>
          ))}
        </div>

        {/* GRID */}
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid grid-cols-5 gap-4">
            {filteredMedia.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  setSelectedMediaId(item.id);
                  setDrawerOpen(true);
                }}
                className="
                border
                rounded-lg
                overflow-hidden
                bg-white
              "
              >
                {item.type === "IMAGE" ? (
                  <img
                    src={item.url}
                    alt=""
                    className="
                    w-full
                    h-40
                    object-cover
                  "
                  />
                ) : (
                  <div
                    className="
                    h-40
                    flex
                    items-center
                    justify-center
                    bg-gray-100
                  "
                  >
                    {item.type}
                  </div>
                )}

                <div className="p-3">
                  <p className="text-sm font-medium truncate">{item.name}</p>

                  <p className="text-xs text-gray-500">{item.type}</p>

                  <p className="text-xs text-gray-400">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <MediaDetailsDrawer
        mediaId={selectedMediaId}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  );
}
