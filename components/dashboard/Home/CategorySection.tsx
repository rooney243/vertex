import React from "react";

const categories = [
  {
    title: "Web Development",
    subCategories: ["React", "Next.js", "Node.js", "Laravel"],
  },
  {
    title: "Mobile Development",
    subCategories: ["Flutter", "React Native", "Android"],
  },
  {
    title: "UI/UX Design",
    subCategories: ["Figma", "Adobe XD", "Wireframing"],
  },
];

const CategorySection = () => {
  return (
    <section className="py-12">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold">Browse Categories</h2>
        <p className="mt-2 text-slate-500">
          Explore courses by category
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <div
            key={category.title}
            className="rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <h3 className="mb-4 text-xl font-semibold">
              {category.title}
            </h3>

            <div className="flex flex-wrap gap-2">
              {category.subCategories.map((sub) => (
                <span
                  key={sub}
                  className="rounded-full bg-slate-100 px-3 py-1 text-sm"
                >
                  {sub}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;