export default function PrincipalMessage({ content }) {
  if (!content) return null;

  const { image, title, message, principalName, designation } = content;

  // Handle Cloudinary image object safely
  const imageUrl = image?.url || null;

  return (
    <section className="w-full bg-[#f3e3a2] py-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* LEFT IMAGE */}
        <div className="flex justify-center md:justify-start">
          {imageUrl && (
            <img
              src={imageUrl}
              alt={image?.alt || principalName || "Principal"}
              className="w-full max-w-lg md:max-w-xl lg:max-w-2xl rounded-xl shadow-2xl object-cover"
            />
          )}
        </div>

        {/* RIGHT CONTENT */}
        <div>
          {title && (
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              {title}
            </h2>
          )}

          {message && (
            <div
              className="prose max-w-none text-gray-800 leading-relaxed whitespace-pre-line"
              dangerouslySetInnerHTML={{
                __html: message.replace(/\n/g, "<br />"),
              }}
            />
          )}

          {(principalName || designation) && (
            <div className="mt-10">
              {principalName && (
                <p className="font-semibold text-xl text-gray-900">
                  {principalName}
                </p>
              )}
              {designation && (
                <p className="text-sm text-gray-600 tracking-wide">
                  {designation}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
