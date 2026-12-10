import { Preloader } from "@/app/components/home/Preloader";
import { HomeHeroStatement } from "@/app/components/home/HomeHeroStatement";
import { HomeClients } from "@/app/components/home/HomeClients";
import { HomeTestimonials } from "@/app/components/home/HomeTestimonials";
import { HomeProjects } from "@/app/components/home/HomeProjects";
import { getProjects } from "@/app/lib/getProjects";

// Refresh project data at most once a minute.
export const revalidate = 60;

export default async function Home() {
  const projects = await getProjects();

  return (
    <>
      <Preloader />
      <HomeHeroStatement />
      <HomeClients />
      <HomeTestimonials />
      <HomeProjects projects={projects} />
    </>
  );
}
