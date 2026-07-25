import { useState } from "react";
import MediaUpload from "./MediaUpload";

export default function ContactEditor({ section, onClose, onSave }) {
  const [formData, setFormData] = useState({
    heading: section.content?.heading || "Contact Us",
    headingColor: section.content?.headingColor || "#ffffff",

    headingSize: section.content?.headingSize || "5xl",

    headingAlign: section.content?.headingAlign || "center",

    formCardStyle: section.content?.formCardStyle || "glass",

    description: section.content?.description || "",

    emails: section.content?.emails || [],

    phone: section.content?.phone || "",

    address: section.content?.address || "",

    hours: section.content?.hours || "",

    mapUrl: section.content?.mapUrl || "",
    cardsSectionBg: section.content?.cardsSectionBg || "#f8fafc",
    cardsBackgroundImage: section.content?.cardsBackgroundImage || null,
    formSectionBg: section.content?.formSectionBg || "#ffffff",
    formBackgroundImage: section.content?.formBackgroundImage || null,

    sectionBg: section.content?.sectionBg || "#f8fafc",

    cardBg: section.content?.cardBg || "#F7E7A8",

    buttonColor: section.content?.buttonColor || "#0F766E",

    showMap: section.content?.showMap ?? true,

    showForm: section.content?.showForm ?? true,

    showContactCards: section.content?.showContactCards ?? true,

    formFields: section.content?.formFields || [
      {
        name: "Name",
        type: "text",
        placeholder: "Name",
      },

      {
        name: "Email",
        type: "email",
        placeholder: "Email",
      },

      {
        name: "Phone",
        type: "text",
        placeholder: "Phone",
      },

      {
        name: "Message",
        type: "textarea",
        placeholder: "Message",
      },
    ],
  });

  const handleChange = (field, value) => {
    setFormData({
      ...formData,

      [field]: value,
    });
  };

  const addField = () => {
    handleChange(
      "formFields",

      [
        ...formData.formFields,

        {
          name: "",
          type: "text",
          placeholder: "",
        },
      ],
    );
  };

  const removeField = (index) => {
    handleChange(
      "formFields",

      formData.formFields.filter((_, i) => i !== index),
    );
  };

  const handleSave = async () => {
    await onSave({
      id: section.id,

      content: formData,
    });

    onClose();
  };

  return (
    <div
      className="
fixed
inset-0
bg-black/40
flex
justify-end
z-50
"
    >
      <div
        className="
w-[600px]
bg-white
h-full
overflow-y-auto
p-6
"
      >
        <h2
          className="
text-2xl
font-bold
mb-6
"
        >
          Edit Contact Section
        </h2>

        <input
          placeholder="Heading"
          value={formData.heading}
          onChange={(e) =>
            handleChange(
              "heading",

              e.target.value,
            )
          }
          className="
border
w-full
p-3
mb-4
rounded
"
        />

        <textarea
          placeholder="Description"
          value={formData.description}
          onChange={(e) =>
            handleChange(
              "description",

              e.target.value,
            )
          }
          className="
border
w-full
p-3
mb-4
rounded
"
        />

        <input
          placeholder="Phone"
          value={formData.phone}
          onChange={(e) =>
            handleChange(
              "phone",

              e.target.value,
            )
          }
          className="
border
w-full
p-3
mb-4
rounded
"
        />

        <input
          placeholder="Emails"
          value={formData.emails.join(",")}
          onChange={(e) =>
            handleChange(
              "emails",

              e.target.value.split(","),
            )
          }
          className="
border
w-full
p-3
mb-4
rounded
"
        />

        <textarea
          placeholder="Address"
          value={formData.address}
          onChange={(e) =>
            handleChange(
              "address",

              e.target.value,
            )
          }
          className="
border
w-full
p-3
mb-4
rounded
"
        />

        <input
          placeholder="Hours"
          value={formData.hours}
          onChange={(e) =>
            handleChange(
              "hours",

              e.target.value,
            )
          }
          className="
border
w-full
p-3
mb-4
rounded
"
        />

        <input
          placeholder="Map URL"
          value={formData.mapUrl}
          onChange={(e) =>
            handleChange(
              "mapUrl",

              e.target.value,
            )
          }
          className="
border
w-full
p-3
mb-4
rounded
"
        />

        {/* <h3
          className="
font-bold
mb-3
"
        >
          Colors
        </h3>

        <div
          className="
space-y-3
mb-6
"
        >
          <label>
            Section BG
            <input
              type="color"
              value={formData.sectionBg}
              onChange={(e) =>
                handleChange(
                  "sectionBg",

                  e.target.value,
                )
              }
            />
          </label>

          <label>
            Card BG
            <input
              type="color"
              value={formData.cardBg}
              onChange={(e) =>
                handleChange(
                  "cardBg",

                  e.target.value,
                )
              }
            />
          </label>

          <label>
            Button
            <input
              type="color"
              value={formData.buttonColor}
              onChange={(e) =>
                handleChange(
                  "buttonColor",

                  e.target.value,
                )
              }
            />
          </label>
        </div> */}

        <h3 className="font-bold mb-4">Contact Cards Area</h3>

        <div className="space-y-4 mb-8">
          <label className="block">Cards Section Background</label>

          <input
            type="color"
            value={formData.cardsSectionBg}
            onChange={(e) => handleChange("cardsSectionBg", e.target.value)}
          />

          <MediaUpload
            label="Cards Background Image"
            value={formData.cardsBackgroundImage}
            onChange={(media) => handleChange("cardsBackgroundImage", media)}
          />
        </div>

        <h3 className="font-bold mb-4">Form & Map Area</h3>

        <div className="space-y-4 mb-8">
          <label className="block">Form Section Background</label>

          <input
            type="color"
            value={formData.formSectionBg}
            onChange={(e) => handleChange("formSectionBg", e.target.value)}
          />

          <MediaUpload
            label="Form Background Image"
            value={formData.formBackgroundImage}
            onChange={(media) => handleChange("formBackgroundImage", media)}
          />
        </div>

        <h3 className="font-bold mb-3">Existing Colors</h3>

        <div className="space-y-3 mb-6">
          <label>
            Card BG
            <input
              type="color"
              value={formData.cardBg}
              onChange={(e) => handleChange("cardBg", e.target.value)}
            />
          </label>

          <label>
            Button Color
            <input
              type="color"
              value={formData.buttonColor}
              onChange={(e) => handleChange("buttonColor", e.target.value)}
            />
          </label>
        </div>
        <h3 className="font-bold mb-4">Heading Settings</h3>

        <div className="space-y-4 mb-8">
          <div>
            <label className="block mb-2">Heading Color</label>

            <input
              type="color"
              value={formData.headingColor}
              onChange={(e) => handleChange("headingColor", e.target.value)}
            />
          </div>

          <div>
            <label className="block mb-2">Heading Size</label>

            <select
              value={formData.headingSize}
              onChange={(e) => handleChange("headingSize", e.target.value)}
              className="border p-2 rounded w-full"
            >
              <option value="3xl">3XL</option>
              <option value="4xl">4XL</option>
              <option value="5xl">5XL</option>
              <option value="6xl">6XL</option>
              <option value="7xl">7XL</option>
            </select>
          </div>

          <div>
            <label className="block mb-2">Heading Alignment</label>

            <select
              value={formData.headingAlign}
              onChange={(e) => handleChange("headingAlign", e.target.value)}
              className="border p-2 rounded w-full"
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
          </div>
        </div>
        <h3 className="font-bold mb-4">Form Card Style</h3>

        <select
          value={formData.formCardStyle}
          onChange={(e) => handleChange("formCardStyle", e.target.value)}
          className="
border
p-3
rounded
w-full
mb-8
"
        >
          <option value="glass">Glass (Recommended)</option>

          <option value="solid">Solid White</option>

          <option value="transparent">Transparent</option>
        </select>
        <h3
          className="
font-bold
mb-4
"
        >
          Options
        </h3>

        <label>
          <input
            type="checkbox"
            checked={formData.showMap}
            onChange={(e) =>
              handleChange(
                "showMap",

                e.target.checked,
              )
            }
          />
          Show Map
        </label>

        <label>
          <input
            type="checkbox"
            checked={formData.showForm}
            onChange={(e) =>
              handleChange(
                "showForm",

                e.target.checked,
              )
            }
          />
          Show Form
        </label>

        <label>
          <input
            type="checkbox"
            checked={formData.showContactCards}
            onChange={(e) =>
              handleChange(
                "showContactCards",

                e.target.checked,
              )
            }
          />
          Show Cards
        </label>

        <h3
          className="
font-bold
my-5
"
        >
          Dynamic Fields
        </h3>

        {formData.formFields.map((field, index) => (
          <div
            key={index}
            className="
border
p-3
mb-3
rounded
"
          >
            <input
              placeholder="Field"
              value={field.name}
              onChange={(e) => {
                const arr = [...formData.formFields];

                arr[index].name = e.target.value;

                handleChange(
                  "formFields",

                  arr,
                );
              }}
              className="
border
w-full
p-2
mb-2
"
            />

            <select
              value={field.type}
              onChange={(e) => {
                const arr = [...formData.formFields];

                arr[index].type = e.target.value;

                handleChange(
                  "formFields",

                  arr,
                );
              }}
            >
              <option>text</option>

              <option>email</option>

              <option>textarea</option>
            </select>

            <button
              onClick={() => removeField(index)}
              className="
text-red-600
"
            >
              Remove
            </button>
          </div>
        ))}

        <button
          onClick={addField}
          className="
bg-blue-600
text-white
px-4
py-2
rounded
mb-6
"
        >
          + Add Field
        </button>

        <div
          className="
flex
justify-between
"
        >
          <button
            onClick={onClose}
            className="
border
px-4
py-2
rounded
"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="
bg-teal-600
text-white
px-4
py-2
rounded
"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
