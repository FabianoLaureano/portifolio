import Image from "next/image";

const Projects = () => {
  return (
    <div className="pt-16 pb-16">
      <h1 className="text-center text-2xl md:text-4xl xl:text-5xl font-bold text-white">
        Alguns projetos <br /> <span className="text-cyan-300">recentes</span>
      </h1>

      <div className="w-[70%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 mt-16">
        {/* Project 1 */}
        <div>
          <Image
            src={"/images/p1.jpg"}
            alt="project1"
            width={800}
            height={650}
            quality={100}
            //sizes="100vw"
            //style={{ objectFit: "cover" }}
            className="rounded-lg h-[250] w-[400] lg:h-[500] lg:w-[800]"
          />

          <h1 className="mt-4 text-xl sm:text-2xl font-semibold text-white">
            Descrição do projeto
          </h1>
          <h1 className="pt-2 font-medium text-white/80">complemento</h1>
        </div>

        {/* Project 2 */}
        <div>
          <Image
            src={"/images/p2.jpg"}
            alt="project1"
            width={800}
            height={650}
            quality={100}
            //sizes="100vw"
            //style={{ objectFit: "cover" }}
            className="rounded-lg h-[250] w-[400] lg:h-[500] lg:w-[800]"
          />

          <h1 className="mt-4 text-xl sm:text-2xl font-semibold text-white">
            Descrição do projeto
          </h1>
          <h1 className="pt-2 font-medium text-white/80">complemento</h1>
        </div>

        {/* Project 3 */}
        <div>
          <Image
            src={"/images/p2.jpg"}
            alt="project1"
            width={800}
            height={650}
            quality={100}
            //sizes="100vw"
            //style={{ objectFit: "cover" }}
            className="rounded-lg h-[250] w-[400] lg:h-[500] lg:w-[800]"
          />

          <h1 className="mt-4 text-xl sm:text-2xl font-semibold text-white">
            Descrição do projeto
          </h1>
          <h1 className="pt-2 font-medium text-white/80">complemento</h1>
        </div>

        {/* Project 4 */}
        <div>
          <Image
            src={"/images/p2.jpg"}
            alt="project1"
            width={800}
            height={650}
            quality={100}
            //sizes="100vw"
            //style={{ objectFit: "cover" }}
            className="rounded-lg h-[250] w-[400] lg:h-[500] lg:w-[800]"
          />

          <h1 className="mt-4 text-xl sm:text-2xl font-semibold text-white">
            Descrição do projeto
          </h1>
          <h1 className="pt-2 font-medium text-white/80">complemento</h1>
        </div>
      </div>
    </div>
  );
};

export default Projects;
