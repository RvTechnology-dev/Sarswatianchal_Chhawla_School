import { useState } from "react";
import {
  useGetAllPagesQuery,
  useCreatePageMutation,
  useDeletePageMutation,
  useCreateSectionMutation,
  useDeleteSectionMutation,
  useUpdateSectionMutation,
  useMoveSectionMutation,
  useToggleSectionMutation,
  useUpdatePageMutation,
} from "@/features/page/pageApi";
import SectionEditor from "@/components/admin/SectionEditor";
import { SECTION_TYPES } from "@/constants/sectionTypes";

// import SectionEditor from "./components/SectionEditor";

export default function AdminPages() {
  const { data: pages = [] } = useGetAllPagesQuery();

  const [createPage] = useCreatePageMutation();
  const [updatePage] = useUpdatePageMutation();
  const [deletePage] = useDeletePageMutation();
  const [createSection] = useCreateSectionMutation();
  const [deleteSection] = useDeleteSectionMutation();
  const [updateSection] = useUpdateSectionMutation();
  const [moveSection] = useMoveSectionMutation();
  const [toggleSection] = useToggleSectionMutation();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [selectedPage, setSelectedPage] = useState(null);
  const [sectionType, setSectionType] = useState("HERO");
  const [editingSection, setEditingSection] = useState(null);
  const [editingPageId, setEditingPageId] = useState(null);
  const [editingPageTitle, setEditingPageTitle] = useState("");

  const selectedPageData = pages.find((p) => p.id === selectedPage);

  const handleCreatePage = async () => {
    if (!title || !slug) return;
    await createPage({ title, slug });
    setTitle("");
    setSlug("");
  };

  const handleAddSection = async () => {
    if (!selectedPage) return;
    await createSection({
      pageId: selectedPage,
      type: sectionType,
      content: {},
    });
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Page Builder</h1>

      {/* Create Page */}
      <div className="bg-white p-6 rounded shadow mb-8">
        <h2 className="font-semibold mb-4">Create Page</h2>
        <div className="flex gap-4">
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border px-3 py-2 flex-1"
          />
          <input
            placeholder="Slug"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="border px-3 py-2 flex-1"
          />
          <button
            onClick={handleCreatePage}
            className="bg-teal-600 text-white px-6 py-2 rounded"
          >
            Create
          </button>
        </div>
      </div>

      {/* Page List */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        {pages.map((page) => (
          // <div
          //   key={page.id}
          //   onClick={() => setSelectedPage(page.id)}
          //   className={`p-5 rounded shadow cursor-pointer ${
          //     selectedPage === page.id
          //       ? "bg-teal-100 border-2 border-teal-500"
          //       : "bg-white"
          //   }`}
          // >
          //   <h3 className="font-semibold">{page.title}</h3>
          //   <p className="text-sm text-gray-500">{page.slug}</p>
          // </div>
          <div
            key={page.id}
            className={`p-5 rounded shadow ${
              selectedPage === page.id
                ? "bg-teal-100 border-2 border-teal-500"
                : "bg-white"
            }`}
          >
            {/* <div
              onClick={() => setSelectedPage(page.id)}
              className="cursor-pointer"
            >
              <h3 className="font-semibold">{page.title}</h3>
              <p className="text-sm text-gray-500">{page.slug}</p>
            </div> */}

            <div
              onClick={() => {
                if (editingPageId !== page.id) {
                  setSelectedPage(page.id);
                }
              }}
              className="cursor-pointer"
            >
              {editingPageId === page.id ? (
                <input
                  value={editingPageTitle}
                  onChange={(e) => setEditingPageTitle(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                  className="border rounded px-2 py-1 w-full font-semibold"
                  autoFocus
                />
              ) : (
                <h3 className="font-semibold">{page.title}</h3>
              )}

              <p className="text-sm text-gray-500">{page.slug}</p>
            </div>

            {/* <button
              onClick={async () => {
                if (!confirm("Delete this page?")) return;
                await deletePage(page.id);
                if (selectedPage === page.id) {
                  setSelectedPage(null);
                }
              }}
              className="mt-3 text-red-600 text-sm"
            >
              Delete Page
            </button> */}
            <div className="flex gap-2 mt-3 flex-wrap">
              {editingPageId === page.id ? (
                <>
                  <button
                    onClick={async () => {
                      if (!editingPageTitle.trim()) return;

                      await updatePage({
                        id: page.id,
                        title: editingPageTitle.trim(),
                      }).unwrap();

                      setEditingPageId(null);
                      setEditingPageTitle("");
                    }}
                    className="px-3 py-1 bg-green-600 text-white rounded text-sm"
                  >
                    Save
                  </button>

                  <button
                    onClick={() => {
                      setEditingPageId(null);
                      setEditingPageTitle("");
                    }}
                    className="px-3 py-1 border rounded text-sm"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    setEditingPageId(page.id);
                    setEditingPageTitle(page.title);
                  }}
                  className="px-3 py-1 bg-blue-600 text-white rounded text-sm"
                >
                  Edit
                </button>
              )}

              <button
                onClick={async () => {
                  if (!confirm("Delete this page?")) return;

                  await deletePage(page.id);

                  if (selectedPage === page.id) {
                    setSelectedPage(null);
                  }
                }}
                className="px-3 py-1 bg-red-600 text-white rounded text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Section Builder */}
      {selectedPage && (
        <>
          <div className="flex gap-4 mb-6">
            <select
              value={sectionType}
              onChange={(e) => setSectionType(e.target.value)}
              className="border px-3 py-2"
            >
              {SECTION_TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>

            <button
              onClick={handleAddSection}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Add Section
            </button>
          </div>

          {/* {selectedPageData?.sections?.map((section) => (
            <div key={section.id} className="p-4 bg-white rounded shadow mb-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold">
                    {section.name || section.type}
                  </p>
                  <p className="text-sm">Order: {section.order}</p>

                  {!section.isActive && (
                    <p className="text-xs text-red-500">Disabled</p>
                  )}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setEditingSection(section)}
                    className="text-blue-600 text-sm"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => toggleSection(section.id)}
                    className="text-yellow-600 text-sm"
                  >
                    {section.isActive ? "Disable" : "Enable"}
                  </button>

                  <button
                    onClick={async () => {
                      if (!confirm("Delete this section?")) return;
                      await deleteSection(section.id);
                    }}
                    className="text-red-600 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))} */}
          {selectedPageData?.sections?.map((section, index) => (
            <div key={section.id} className="p-4 bg-white rounded shadow mb-4">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold">
                    {section.name || section.type}
                  </p>
                  <p className="text-sm text-gray-500">Type: {section.type}</p>
                  <p className="text-sm">Order: {section.order}</p>

                  {!section.isActive && (
                    <p className="text-xs text-red-500">Disabled</p>
                  )}
                </div>

                <div className="flex flex-col gap-2 items-end">
                  {/* ===== MOVE BUTTONS ===== */}
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        moveSection({ id: section.id, direction: "up" })
                      }
                      disabled={index === 0}
                      className="px-3 py-1 border rounded text-sm disabled:opacity-40"
                    >
                      ↑
                    </button>

                    <button
                      onClick={() =>
                        moveSection({ id: section.id, direction: "down" })
                      }
                      disabled={index === selectedPageData.sections.length - 1}
                      className="px-3 py-1 border rounded text-sm disabled:opacity-40"
                    >
                      ↓
                    </button>
                  </div>

                  {/* ===== ACTION BUTTONS ===== */}
                  <div className="flex gap-3 mt-2">
                    <button
                      onClick={() => setEditingSection(section)}
                      className="text-blue-600 text-sm"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => toggleSection(section.id)}
                      className="text-yellow-600 text-sm"
                    >
                      {section.isActive ? "Disable" : "Enable"}
                    </button>

                    <button
                      onClick={async () => {
                        if (!confirm("Delete this section?")) return;
                        await deleteSection(section.id);
                      }}
                      className="text-red-600 text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </>
      )}

      {editingSection && (
        <SectionEditor
          section={editingSection}
          onClose={() => setEditingSection(null)}
          onSave={updateSection}
        />
      )}
    </div>
  );
}
