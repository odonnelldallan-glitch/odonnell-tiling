export default function RecentProjects() {
  const projects = [
    {
      title: "Luxury Bathroom",
      location: "Sligo",
    },
    {
      title: "Modern Wet Room",
      location: "Leitrim",
    },
    {
      title: "Kitchen Splashback",
      location: "Mayo",
    },
  ];

  return (
    <section className="bg-[#F8F8F8] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#B08D57]">
            Recent Work
          </p>

          <h2 className="mb-6 font-serif text-4xl text-[#1F1F1F] md:text-5xl">
            Quality You Can See
          </h2>

          <p className="mx-auto max-w-3xl text-lg text-gray-600">
            Every project is finished to the highest standard, with a focus on
            precision, durability and attention to detail.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex aspect-[4/3] items-center justify-center bg-gray-200 text-gray-500">
                Project Photo
              </div>

              <div className="p-6">
                <h3 className="mb-2 font-serif text-2xl text-[#1F1F1F]">
                  {project.title}
                </h3>

                <p className="text-gray-600">{project.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}