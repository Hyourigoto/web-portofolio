import ProjectCard from '@/components/ProjectCard';

export default function Portfolio() {
  return (
    <section className="py-16">
      <h1 className="text-3xl font-bold mb-6">Portfolio</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ProjectCard
          title="Slicing web delivery app"
          description="Saya meng slicing website delivery makanan menggunakan flutter."
          image="/project1.jpg"
          githubUrl="https://github.com/Hyourigoto/Slicing_delivery_app"
        />
        <ProjectCard
          title="UI/UX Dokusha"
          description="Saya membantu mendesain figma untuk aplikasi membaca buku buat kelompok saya."
          image="/project2.jpg"
          githubUrl="https://www.figma.com/design/i6S9IDZOvVySRHUjB5Ld0d/MOCKUP-MOBILE?node-id=0-1&t=AMOxVqEhqfdPdPWj-1"
        />
        <ProjectCard
          title="Sisfo sarpras"
          description="Saya membuat UI/UX untuk website sisfo sarpras sekolah saya."
          image="/project3.jpg"
          githubUrl="https://www.figma.com/design/YIE1DKIwT3TMNXl8wbQfmd/Untitled?node-id=2001-2&t=rxD7sCdLDz8CvY3X-1"
        />
      </div>
    </section>
  );
}
