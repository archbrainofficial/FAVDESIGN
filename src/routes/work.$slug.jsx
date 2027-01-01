import { createFileRoute, notFound } from "@tanstack/react-router";
import CaseStudy from "@/components/case/CaseStudy";
import { getProject } from "@/data/portfolio";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.project.title ?? "Project"} | Favour Edemidiong` },
      { name: "description", content: loaderData?.project.description ?? "" },
    ],
  }),
  component: Page,
});

function Page() {
  const { project } = Route.useLoaderData();
  return <CaseStudy key={project.slug} project={project} />;
}