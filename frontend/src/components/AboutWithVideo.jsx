export default function AboutWithVideo() {
  return (
    <section className="w-full bg-[#cfe0ff] py-14">
      <div className="w-full px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* ================= LEFT CONTENT ================= */}
          <div>
            <h2 className="text-3xl font-bold text-red-600 mb-5">About Us</h2>

            <p className="text-[#0b3b6f] leading-relaxed text-lg mb-4">
              <strong>SARASWATI AANCHAL SCHOOL</strong> is a premium co-ed
              English medium school established by Bhanwar Singh Rajput
              Educational & Cultural Society. The school aims to provide a
              nurturing learning environment to enable students to become
              responsible citizens, life-long learners & good communicators
              through a challenging curriculum.
            </p>

            <p className="text-[#0b3b6f] leading-relaxed text-lg">
              The school believes classroom learning alone is not sufficient to
              make a child excel in life. Therefore, it focuses on learning
              beyond academics by developing talents through extra-curricular
              activities and essential life skills.
            </p>
          </div>

          {/* ================= RIGHT VIDEO ================= */}
          <div className="w-full">
            <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl bg-black">
              {/* YouTube iframe */}
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/gVWTEAKVayc?list=TLGGKlJ5M8MqZUsyODAxMjAyNg"
                title="Saraswati Aanchal School | Classroom Activity"
                frameBorder="0"
                allow="
                  accelerometer;
                  autoplay;
                  clipboard-write;
                  encrypted-media;
                  gyroscope;
                  picture-in-picture;
                  web-share
                "
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
