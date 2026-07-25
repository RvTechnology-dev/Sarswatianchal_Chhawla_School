export default function AdmissionLayout({ content }) {
  const blocks = content.blocks || content.sections || [];

  return (
    <section
      className="py-20"
      style={{ backgroundColor: content.backgroundColor || "#f3e3a2" }}
    >
      <div className="max-w-6xl mx-auto px-6 space-y-14">
        {blocks.map((block, index) => (
          <div key={index}>
            {/* Heading */}
            {block.heading && (
              <h3 className="text-xl font-bold mb-4">{block.heading}</h3>
            )}

            {/* Paragraph (new structure) */}
            {block.paragraph && (
              <p className="mb-4 leading-relaxed whitespace-pre-line">
                {block.paragraph}
              </p>
            )}

            {/* List (new structure) */}
            {block.list?.length > 0 && (
              <ul className="list-decimal ml-6 space-y-2 mb-4">
                {block.list.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            )}

            {/* List (old structure support) */}
            {block.items?.length > 0 && (
              <ul className="list-decimal ml-6 space-y-2 mb-4">
                {block.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            )}

            {/* Table */}
            {block.table?.length > 0 && (
              <div className="overflow-x-auto mt-4">
                <table className="w-full border border-gray-400">
                  <thead>
                    <tr className="bg-gray-200">
                      <th className="border px-4 py-2 text-left">Class</th>
                      <th className="border px-4 py-2 text-left">Age</th>
                    </tr>
                  </thead>
                  <tbody>
                    {block.table.map((row, idx) => (
                      <tr key={idx}>
                        <td className="border px-4 py-2">{row.col1}</td>
                        <td className="border px-4 py-2">{row.col2}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
