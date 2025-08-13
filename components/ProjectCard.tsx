import Image from "next/image";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  githubUrl: string;
}

export default function ProjectCard({
  title,
  description,
  image,
  githubUrl,
}: ProjectCardProps) {
  return (
    <div className="bg-white shadow rounded overflow-hidden">
      <Image
        src={image}
        alt={title}
        width={500}
        height={300}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-xl font-bold mb-2 text-black">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          Lihat
        </a>
      </div>
    </div>
  );
}
