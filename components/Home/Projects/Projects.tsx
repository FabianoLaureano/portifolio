import Image from "next/image";

const Projects = () => {
  return (
    <div id="projects" className="pt-16 pb-16">
      <h1 className="text-center text-xl md:text-4xl xl:text-5xl font-bold text-white">
        Uma pequena seleção de projetos <br />{" "}
        <span className="text-cyan-300">recentes</span>
      </h1>

      <div className="w-[70%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 mt-16">
        {/* Project 1 */}
        <div
          data-aos="fade-up"
          data-aos-anchor-placement="top-center"
          data-aos-delay="0"
        >
          <a
            href="https://github.com/FabianoLaureano/bewear-bootcamp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="aspect-[1464/918] rounded-lg overflow-hidden">
              <Image
                src={"/images/p1.png"}
                alt="project1"
                width={1464}
                height={918}
                quality={100}
                sizes="(max-width: 768px) 70vw, 35vw"
                className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-110"
              />
            </div>
          </a>

          <h1 className="mt-4 text-xl sm:text-2xl font-semibold text-white">
            Um e-commerce de roupas e calçados.
          </h1>
          <h1 className="pt-2 font-medium text-white/80">
            React, NextJs, Tailwind, Stripe
          </h1>
        </div>

        {/* Project 2 */}
        <div
          data-aos="fade-up"
          data-aos-anchor-placement="top-center"
          data-aos-delay="100"
        >
          <a
            href="https://github.com/FabianoLaureano/blog-api"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="aspect-[1464/918] rounded-lg overflow-hidden">
              <Image
                src={"/images/p2.png"}
                alt="project1"
                width={1464}
                height={918}
                quality={100}
                sizes="(max-width: 768px) 70vw, 35vw"
                className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-110"
              />
            </div>
          </a>

          <h1 className="mt-4 text-xl sm:text-2xl font-semibold text-white">
            Uma API RESTful para uma plataforma de blog
          </h1>
          <h1 className="pt-2 font-medium text-white/80">
            Node.js, Express, TypeScript, MongoDB
          </h1>
        </div>

        {/* Project 3 */}
        <div
          data-aos="fade-up"
          data-aos-anchor-placement="top-center"
          data-aos-delay="200"
        >
          <a
            href="https://github.com/FabianoLaureano/apoia-dev"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="aspect-[1464/918] rounded-lg overflow-hidden">
              <Image
                src={"/images/p3.png"}
                alt="project1"
                width={1464}
                height={918}
                quality={100}
                sizes="(max-width: 768px) 70vw, 35vw"
                className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-110"
              />
            </div>
          </a>

          <h1 className="mt-4 text-xl sm:text-2xl font-semibold text-white">
            Micro saas para apoio a criadores de conteúdo
          </h1>
          <h1 className="pt-2 font-medium text-white/80">
            React, NextJs, Tailwind, Stripe
          </h1>
        </div>

        {/* Project 4 */}
        <div
          data-aos="fade-up"
          data-aos-anchor-placement="top-center"
          data-aos-delay="300"
        >
          <a
            href="https://github.com/FabianoLaureano/desafio-api-nodejs"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="aspect-[1464/918] rounded-lg overflow-hidden">
              <Image
                src={"/images/p4.png"}
                alt="project1"
                width={1464}
                height={918}
                quality={100}
                sizes="(max-width: 768px) 70vw, 35vw"
                className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-110"
              />
            </div>
          </a>

          <h1 className="mt-4 text-xl sm:text-2xl font-semibold text-white">
            Api simples para gerenciamento de cursos e alunos
          </h1>
          <h1 className="pt-2 font-medium text-white/80">
            Fastify, Drizzle ORM, PostgreSQL, Zod
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Projects;