import { useState } from "react";
import {
  useGetAllNavigationQuery,
  useCreateNavigationMutation,
  useUpdateNavigationMutation,
  useDeleteNavigationMutation,
  useMoveNavigationMutation,
} from "@/features/navigation/navigationApi";
import { useGetAllPagesQuery } from "@/features/page/pageApi";

export default function AdminNavigation() {
  const { data: menus = [], isLoading } = useGetAllNavigationQuery();
  const { data: pages = [] } = useGetAllPagesQuery();

  const [createNav] = useCreateNavigationMutation();
  const [updateNav] = useUpdateNavigationMutation();
  const [deleteNav] = useDeleteNavigationMutation();
  const [moveNav] = useMoveNavigationMutation();

  const [newLabel, setNewLabel] = useState("");
  const [selectedPageId, setSelectedPageId] = useState("");
  const [externalUrl, setExternalUrl] = useState("");
  const [parentId, setParentId] = useState("");
  const [order, setOrder] = useState(0);
  const [editingId, setEditingId] = useState(null);
  const [editingLabel, setEditingLabel] = useState("");

  const handleCreate = async () => {
    if (!newLabel) return;

    await createNav({
      label: newLabel,
      pageId: selectedPageId || null,
      externalUrl: externalUrl || null,
      parentId: parentId || null,
      order: Number(order) || 0,
    });

    setNewLabel("");
    setSelectedPageId("");
    setExternalUrl("");
    setParentId("");
    setOrder(0);
  };

  if (isLoading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Navigation Manager</h1>

      {/* CREATE MENU */}
      <div className="bg-white p-6 rounded shadow mb-8">
        <h2 className="text-lg font-semibold mb-4">Create Menu Item</h2>

        <div className="grid grid-cols-2 gap-4">
          <input
            placeholder="Label"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            className="border px-3 py-2 rounded"
          />

          <select
            value={selectedPageId}
            onChange={(e) => setSelectedPageId(e.target.value)}
            className="border px-3 py-2 rounded"
          >
            <option value="">Select Page (Optional)</option>
            {pages.map((page) => (
              <option key={page.id} value={page.id}>
                {page.title}
              </option>
            ))}
          </select>

          <input
            placeholder="External URL (optional)"
            value={externalUrl}
            onChange={(e) => setExternalUrl(e.target.value)}
            className="border px-3 py-2 rounded"
          />

          <select
            value={parentId}
            onChange={(e) => setParentId(e.target.value)}
            className="border px-3 py-2 rounded"
          >
            <option value="">No Parent (Top Level)</option>
            {menus
              .filter((m) => !m.parentId)
              .map((menu) => (
                <option key={menu.id} value={menu.id}>
                  {menu.label}
                </option>
              ))}
          </select>

          <input
            type="number"
            placeholder="Order"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            className="border px-3 py-2 rounded"
          />
        </div>

        <button
          onClick={handleCreate}
          className="mt-4 bg-teal-600 text-white px-6 py-2 rounded hover:bg-teal-700"
        >
          Create Menu
        </button>
      </div>

      {/* MENU TREE */}
      <div className="space-y-6">
        {menus
          .filter((m) => !m.parentId)
          .map((menu, index, arr) => (
            <div key={menu.id} className="bg-white p-5 rounded shadow">
              <MenuItem
                // item={menu}
                // updateNav={updateNav}
                // deleteNav={deleteNav}
                // moveNav={moveNav}
                // index={index}
                // total={arr.length}
                item={menu}
                updateNav={updateNav}
                deleteNav={deleteNav}
                moveNav={moveNav}
                index={index}
                total={arr.length}
                editingId={editingId}
                setEditingId={setEditingId}
                editingLabel={editingLabel}
                setEditingLabel={setEditingLabel}
              />

              {menu.children?.length > 0 && (
                <div className="pl-8 mt-4 space-y-3 border-l">
                  {menu.children.map((child, childIndex, childArr) => (
                    <MenuItem
                      // key={child.id}
                      // item={child}
                      // updateNav={updateNav}
                      // deleteNav={deleteNav}
                      // moveNav={moveNav}
                      // index={childIndex}
                      // total={childArr.length}
                      // isChild
                      key={child.id}
                      item={child}
                      updateNav={updateNav}
                      deleteNav={deleteNav}
                      moveNav={moveNav}
                      index={childIndex}
                      total={childArr.length}
                      isChild
                      editingId={editingId}
                      setEditingId={setEditingId}
                      editingLabel={editingLabel}
                      setEditingLabel={setEditingLabel}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
      </div>
    </div>
  );
}

/* MENU ITEM */

function MenuItem({
  // item,
  // updateNav,
  // deleteNav,
  // moveNav,
  // index,
  // total,
  // isChild = false,
  item,
  updateNav,
  deleteNav,
  moveNav,
  index,
  total,
  isChild = false,
  editingId,
  setEditingId,
  editingLabel,
  setEditingLabel,
}) {
  return (
    <div className="flex justify-between items-center">
      <div>
        {/* <p className={`font-semibold ${isChild ? "text-sm" : "text-base"}`}>
          {item.label}
        </p> */}
        {editingId === item.id ? (
          <input
            value={editingLabel}
            onChange={(e) => setEditingLabel(e.target.value)}
            className="border rounded px-2 py-1 w-56"
            autoFocus
          />
        ) : (
          <p className={`font-semibold ${isChild ? "text-sm" : "text-base"}`}>
            {item.label}
          </p>
        )}

        <p className="text-xs text-gray-500">
          {item.page?.slug
            ? `/${item.page.slug}`
            : item.externalUrl || "Dropdown"}
        </p>

        <p className="text-xs text-gray-400">Order: {item.order}</p>

        {!item.isActive && (
          <span className="text-xs text-red-500">Disabled</span>
        )}
      </div>

      <div className="flex flex-col gap-2 items-end">
        <div className="flex gap-2">
          <button
            onClick={() => moveNav({ id: item.id, direction: "up" })}
            disabled={index === 0}
            className="px-3 py-1 border rounded text-sm disabled:opacity-40"
          >
            ↑
          </button>

          <button
            onClick={() => moveNav({ id: item.id, direction: "down" })}
            disabled={index === total - 1}
            className="px-3 py-1 border rounded text-sm disabled:opacity-40"
          >
            ↓
          </button>
        </div>

        {/* <div className="flex gap-2 mt-2"> */}
        <div className="flex flex-wrap gap-2 mt-2">
          {editingId === item.id ? (
            <>
              <button
                onClick={async () => {
                  if (!editingLabel.trim()) return;

                  await updateNav({
                    id: item.id,
                    label: editingLabel.trim(),
                  });

                  setEditingId(null);
                  setEditingLabel("");
                }}
                className="px-3 py-1 bg-green-600 text-white rounded text-sm"
              >
                Save
              </button>

              <button
                onClick={() => {
                  setEditingId(null);
                  setEditingLabel("");
                }}
                className="px-3 py-1 border rounded text-sm"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                setEditingId(item.id);
                setEditingLabel(item.label);
              }}
              className="px-3 py-1 bg-blue-600 text-white rounded text-sm"
            >
              Edit
            </button>
          )}
          <button
            onClick={() =>
              updateNav({
                id: item.id,
                isActive: !item.isActive,
              })
            }
            className="px-3 py-1 bg-yellow-500 text-white rounded text-sm"
          >
            {item.isActive ? "Disable" : "Enable"}
          </button>

          <button
            onClick={() => deleteNav(item.id)}
            className="px-3 py-1 bg-red-600 text-white rounded text-sm"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
