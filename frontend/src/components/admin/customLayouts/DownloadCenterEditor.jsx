import React from "react";

export default function DownloadCenterEditor({
  formData,
  setFormData,
  addGroup,
  removeGroup,
  addItem,
  removeItem,
  handleFileUpload,
}) {
  return (
    <>
      <div>
        {formData.groups.map((group, gIndex) => (
          <div key={gIndex} className="border p-4 rounded mb-6">
            <input
              placeholder="Group Heading"
              value={group.heading}
              // onChange={(e) => {
              //   const updated = [...formData.groups];
              //   updated[gIndex].heading = e.target.value;
              //   setFormData({ ...formData, groups: updated });
              // }}
              onChange={(e) => {
                setFormData((prev) => {
                  const groups = structuredClone(prev.groups);

                  groups[gIndex].heading = e.target.value;

                  return {
                    ...prev,
                    groups,
                  };
                });
              }}
              className="border w-full px-3 py-2 mb-4 rounded"
            />

            {group.items.map((item, iIndex) => (
              <div key={iIndex} className="border p-3 rounded mb-4">
                <input
                  placeholder="Label"
                  value={item.label}
                  // onChange={(e) => {
                  //   const updated = [...formData.groups];
                  //   updated[gIndex].items[iIndex].label = e.target.value;
                  //   setFormData({ ...formData, groups: updated });
                  // }}
                  onChange={(e) => {
                    setFormData((prev) => {
                      const groups = structuredClone(prev.groups);

                      groups[gIndex].items[iIndex].label = e.target.value;

                      return {
                        ...prev,
                        groups,
                      };
                    });
                  }}
                  className="border w-full px-3 py-2 mb-3 rounded"
                />

                {/* <input
                      type="file"
                      accept="application/pdf"
                      onChange={(e) =>
                        handleFileUpload(e.target.files[0], gIndex, iIndex)
                      }
                      className="mb-3"
                    /> */}
                <input
                  type="file"
                  accept="*/*"
                  onChange={(e) =>
                    handleFileUpload(e.target.files[0], gIndex, iIndex)
                  }
                  className="mb-3"
                />

                <input
                  placeholder="Or paste external URL"
                  value={item.url}
                  // onChange={(e) => {
                  //   const updated = [...formData.groups];
                  //   updated[gIndex].items[iIndex].url = e.target.value;
                  //   setFormData({ ...formData, groups: updated });
                  // }}
                  onChange={(e) => {
                    setFormData((prev) => {
                      const groups = structuredClone(prev.groups);

                      groups[gIndex].items[iIndex].url = e.target.value;

                      return {
                        ...prev,
                        groups,
                      };
                    });
                  }}
                  className="border w-full px-3 py-2 mb-3 rounded"
                />

                <select
                  value={item.displayType}
                  // onChange={(e) => {
                  //   const updated = [...formData.groups];
                  //   updated[gIndex].items[iIndex].displayType =
                  //     e.target.value;
                  //   setFormData({ ...formData, groups: updated });
                  // }}
                  onChange={(e) => {
                    setFormData((prev) => {
                      const groups = structuredClone(prev.groups);

                      groups[gIndex].items[iIndex].displayType = e.target.value;

                      return {
                        ...prev,
                        groups,
                      };
                    });
                  }}
                  className="border w-full px-3 py-2 mb-3 rounded"
                >
                  <option value="LINK">Show as Link</option>
                  <option value="BUTTON">Show as Button</option>
                </select>

                <button
                  onClick={() => removeItem(gIndex, iIndex)}
                  className="text-red-500 text-sm"
                >
                  Remove Item
                </button>
              </div>
            ))}

            <button
              onClick={() => addItem(gIndex)}
              className="text-blue-600 text-sm"
            >
              + Add Item
            </button>

            <div className="mt-4">
              <button
                onClick={() => removeGroup(gIndex)}
                className="text-red-600 text-sm"
              >
                Remove Group
              </button>
            </div>
          </div>
        ))}

        <button onClick={addGroup} className="text-blue-700">
          + Add Group
        </button>
      </div>
    </>
  );
}
