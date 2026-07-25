import {
  useDeleteMediaMutation,
  useGetMediaByIdQuery,
  useGetMediaUsageQuery,
} from "@/features/media/mediaApi";

export default function MediaDetailsDrawer({ mediaId, open, onClose }) {
  const { data: media } = useGetMediaByIdQuery(mediaId, {
    skip: !mediaId || !open,
  });

  const { data: usage } = useGetMediaUsageQuery(mediaId, {
    skip: !mediaId || !open,
  });
  const [deleteMedia] = useDeleteMediaMutation();
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 z-[9999] flex justify-end">
      <div className="w-[500px] bg-white h-full overflow-y-auto shadow-xl">
        <div className="p-5 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold">Media Details</h2>

          <button onClick={onClose} className="text-red-500">
            Close
          </button>
        </div>

        {media && (
          <div className="p-5">
            {/* Preview */}
            {media.type === "IMAGE" ? (
              <img
                src={media.url}
                alt=""
                className="
                  w-full
                  h-64
                  object-cover
                  rounded-lg
                  mb-5
                "
              />
            ) : (
              <div
                className="
                  h-64
                  flex
                  items-center
                  justify-center
                  bg-gray-100
                  rounded-lg
                  mb-5
                "
              >
                {media.type}
              </div>
            )}

            {/* File Info */}

            <div className="space-y-4">
              <div>
                <label className="font-semibold block">Name</label>

                <p>{media.name}</p>
              </div>

              <div>
                <label className="font-semibold block">Type</label>

                <p>{media.type}</p>
              </div>

              <div>
                <label className="font-semibold block">Public ID</label>

                <div className="flex gap-2">
                  <input
                    value={media.publicId}
                    readOnly
                    className="
                      border
                      px-3
                      py-2
                      rounded
                      flex-1
                    "
                  />

                  <button
                    onClick={() =>
                      navigator.clipboard.writeText(media.publicId)
                    }
                    className="
                      bg-teal-600
                      text-white
                      px-3
                      rounded
                    "
                  >
                    Copy
                  </button>
                </div>
              </div>

              <div>
                <label className="font-semibold block">URL</label>

                <div className="flex gap-2">
                  <input
                    value={media.url}
                    readOnly
                    className="
                      border
                      px-3
                      py-2
                      rounded
                      flex-1
                    "
                  />

                  <button
                    onClick={() => navigator.clipboard.writeText(media.url)}
                    className="
                      bg-teal-600
                      text-white
                      px-3
                      rounded
                    "
                  >
                    Copy
                  </button>
                </div>
              </div>

              <div>
                <label className="font-semibold block">Uploaded</label>

                <p>{new Date(media.createdAt).toLocaleString()}</p>
              </div>

              {/* Usage */}

              {usage && (
                <div className="mt-6">
                  <h3 className="font-bold text-lg mb-3">Usage</h3>

                  <div
                    className="
                      bg-gray-50
                      border
                      rounded-lg
                      p-4
                    "
                  >
                    <p>
                      Used In:
                      <strong> {usage.count}</strong> section(s)
                    </p>
                    {usage?.count > 0 && (
                      <div
                        className="
      mt-4
      bg-yellow-50
      border
      border-yellow-300
      p-3
      rounded
    "
                      >
                        This media is currently in use and cannot be deleted.
                      </div>
                    )}

                    {usage.locations?.length > 0 ? (
                      <ul className="mt-3 space-y-2">
                        {usage.locations.map((item) => (
                          <li key={item.sectionId}>
                            • {item.sectionName} ({item.sectionType})
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2 text-green-600">Not used anywhere</p>
                    )}
                  </div>
                  {usage?.count === 0 && (
                    <button
                      onClick={async () => {
                        const confirmed = window.confirm("Delete permanently?");

                        if (!confirmed) return;

                        try {
                          await deleteMedia(media.id).unwrap();

                          alert("Deleted");

                          onClose();
                        } catch (err) {
                          alert(err?.data?.message || "Delete failed");
                        }
                      }}
                      className="
      mt-5
      bg-red-600
      text-white
      px-4
      py-2
      rounded
    "
                    >
                      Delete Permanently
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
