"use client";
import Image from "next/image";
import { Github, Mail, MapPin } from "lucide-react";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Portfolio() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-gray-100">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-gray-800 via-gray-900 to-indigo-900 text-white shadow-lg">
        <div
          className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 p-10"
          data-aos="fade-down"
        >
          {/* Profile Image */}
          <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-indigo-500 shadow-lg transform hover:scale-105 transition duration-500">
            <Image
              src="/profile.jpg"
              alt="Profile Picture"
              width={160}
              height={160}
              className="object-cover w-full h-full"
            />
          </div>

          <div className="text-center md:text-left">
            <h1 className="text-4xl font-extrabold tracking-tight text-indigo-400">
              Khushbu Alam Rahi
            </h1>
            <p className="mt-3 text-lg text-gray-300">
              Computer Science & Engineering Graduate | Full-Stack Developer
            </p>
            <div className="mt-5 flex flex-wrap justify-center md:justify-start gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-2 hover:text-indigo-300 transition">
                <Mail size={18} />
                <a href="mailto:khushbualamrahi75@gmail.com">
                  khushbualamrahi75@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={18} /> Dhaka, Bangladesh
              </div>
              <div className="flex items-center gap-2 hover:text-indigo-300 transition">
                <Github size={18} />
                <a href="https://github.com/Khushbu1131" target="_blank">
                  github.com/Khushbu1131
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-6xl mx-auto p-10" data-aos="fade-up">
        <h2 className="text-3xl font-bold text-indigo-400 mb-6 border-b-4 border-indigo-500 inline-block">
          About Me
        </h2>
        <p className="text-gray-300 leading-relaxed text-lg">
          I am a highly motivated and detail-oriented Computer Science and
          Engineering graduate with hands-on experience in full-stack
          development, database management, and backend systems. I enjoy
          building scalable applications using modern frameworks like NestJS,
          NextJS, and ASP.NET, and I’m passionate about writing clean,
          efficient, and maintainable code.
        </p>
      </section>

      {/* Experience Section */}
      <section
        className="bg-gray-800 py-12"
        data-aos="fade-up"
      >
        <div className="max-w-6xl mx-auto p-10">
          <h2 className="text-3xl font-bold text-indigo-400 mb-6 border-b-4 border-indigo-500 inline-block">
            Experience
          </h2>
          <div className="bg-gray-900 p-8 rounded-2xl shadow-xl border-l-8 border-indigo-500 hover:shadow-2xl hover:translate-y-1 transform transition duration-500">
            <h3 className="text-2xl font-semibold text-gray-100">
              Software Developer Intern – Contessa Solutions and Consultants Ltd.
            </h3>
            <p className="text-gray-400 text-sm mt-1">2025</p>
            <ul className="list-disc list-inside mt-4 text-gray-300 space-y-2">
              <li>Worked on Software Selling Digital Marketplace.</li>
              <li>Implemented role-based authentication (Admin/User) with JWT.</li>
              <li>Integrated Azure Blob Storage for file management.</li>
              <li>Designed subscription and payment system using SSLCommerz.</li>
              <li>Developed REST APIs for purchase flow and user dashboards.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="max-w-6xl mx-auto p-10" data-aos="fade-up">
        <h2 className="text-3xl font-bold text-indigo-400 mb-8 border-b-4 border-indigo-500 inline-block">
          Projects
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          <ProjectCard
            title="Software Selling Digital Marketplace"
            tech="Azure | NestJS | TypeScript | PostgreSQL | Blob Storage"
            description="Admin dashboard with subscription system, payment handling, and REST APIs."
          />
          <ProjectCard
            title="Task Management System"
            link="https://github.com/Khushbu1131/ATP_Project"
            tech="NestJS | NextJS | PostgreSQL | TypeScript | Figma"
            description="Task CRUD operations, filtering, email reminders, and file uploads."
          />
          <ProjectCard
            title="Event Buddy – Event Booking System"
            link="https://github.com/Khushbu1131/DCL"
            tech="NestJS | PostgreSQL | TypeScript | Swagger | Figma"
            description="Event management, secure booking, and Swagger API docs."
          />
          <ProjectCard
            title="Recipe Sharing Platform"
            link="https://github.com/Khushbu1131/Adv.Net/tree/master"
            tech="ASP.NET | SQL Server | Entity Framework"
            description="Full-stack recipe-sharing platform with CRUD, search, and social features."
          />
        </div>
      </section>

      {/* Skills Section */}
      <section className="bg-gray-800 py-12" data-aos="fade-up">
        <div className="max-w-6xl mx-auto p-10">
          <h2 className="text-3xl font-bold text-indigo-400 mb-6 border-b-4 border-indigo-500 inline-block">
            Skills
          </h2>
          <div className="grid md:grid-cols-2 gap-8 text-lg text-gray-300">
            <div className="bg-gray-900 p-6 rounded-xl shadow hover:shadow-md hover:-translate-y-1 transform transition duration-500 border-t-4 border-indigo-500">
              <h3 className="font-semibold mb-2 text-indigo-400">Programming Languages</h3>
              <p>Java, Python, C++, C#, TypeScript, JavaScript, PHP</p>
            </div>
            <div className="bg-gray-900 p-6 rounded-xl shadow hover:shadow-md hover:-translate-y-1 transform transition duration-500 border-t-4 border-indigo-500">
              <h3 className="font-semibold mb-2 text-indigo-400">Web Development</h3>
              <p>NestJS, NextJS, ASP.NET, HTML, CSS</p>
            </div>
            <div className="bg-gray-900 p-6 rounded-xl shadow hover:shadow-md hover:-translate-y-1 transform transition duration-500 border-t-4 border-indigo-500">
              <h3 className="font-semibold mb-2 text-indigo-400">Databases</h3>
              <p>PostgreSQL, MS SQL Server, MongoDB, Oracle</p>
            </div>
            <div className="bg-gray-900 p-6 rounded-xl shadow hover:shadow-md hover:-translate-y-1 transform transition duration-500 border-t-4 border-indigo-500">
              <h3 className="font-semibold mb-2 text-indigo-400">UI/UX & Tools</h3>
              <p>Figma, Bootstrap, Azure Blob Storage, Git/GitHub</p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="max-w-6xl mx-auto p-10" data-aos="fade-up">
        <h2 className="text-3xl font-bold text-indigo-400 mb-6 border-b-4 border-indigo-500 inline-block">
          Achievements
        </h2>
        <ul className="list-disc list-inside text-gray-300 space-y-2 text-lg">
          <li>Dean’s Award List – AIUB</li>
          <li>Certifications: Cisco, OBAC NDC</li>
        </ul>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-200 py-8 mt-12">
        <div className="max-w-6xl mx-auto text-center text-sm">
          © {new Date().getFullYear()} Khushbu Alam Rahi. All rights reserved.
        </div>
      </footer>
    </main>
  );
}

interface ProjectCardProps {
  title: string;
  link?: string;
  tech: string;
  description: string;
}

function ProjectCard({ title, link, tech, description }: ProjectCardProps) {
  return (
    <div
      className="bg-gray-900 p-6 rounded-2xl border border-gray-700 shadow-md hover:shadow-xl hover:-translate-y-1 transform transition duration-500 ease-in-out"
      data-aos="fade-up"
    >
      <h3 className="text-xl font-bold mb-2 text-indigo-400">
        {link ? (
          <a href={link} target="_blank" className="hover:text-indigo-300">
            {title}
          </a>
        ) : (
          title
        )}
      </h3>
      <p className="text-sm text-gray-400 mb-3 italic">{tech}</p>
      <p className="text-gray-300 leading-relaxed">{description}</p>
    </div>
  );
}
