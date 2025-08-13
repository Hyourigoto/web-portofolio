import Image from "next/image";

interface Certificate {
  title: string;
  image: string;
  downloadUrl: string;
}

const certificates: Certificate[] = [
  {
    title: "Sertifikat Kunjungan industri",
    image: "/sertifikat/certificate.png",
    downloadUrl: "/sertifikat/certificate.png",
  },
  {
    title: "Sertifikat uji level website berita",
    image: "/sertifikat/certificate2.png",
    downloadUrl: "/sertifikat/certificate2.png",
  },
  {
    title: "Sertifikat uji level website berita",
    image: "/sertifikat/certificate3.png",
    downloadUrl: "/sertifikat/certificate3.png",
  },
];

export default function CertificatePage() {
  return (
    <section className="py-16">
      <h1 className="text-3xl font-bold mb-6 text-black">Sertifikat Saya</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certificates.map((cert, index) => (
          <div
            key={index}
            className="bg-white shadow rounded overflow-hidden border border-gray-200"
          >
            <Image
              src={cert.image}
              alt={cert.title}
              width={600}
              height={400}
              className="w-full h-60 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-black">{cert.title}</h3>
              <a
                href={cert.downloadUrl}
                download
                className="inline-block mt-2 px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
              >
                Download
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
