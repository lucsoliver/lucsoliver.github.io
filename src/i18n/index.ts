import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      nav: {
        home: "Home",
        about: "About",
        projects: "Projects",
        skills: "Skills",
        contact: "Contact",
        work: "work",
        cv: "resume.pdf",
      },
      home: {
        title: "Lucas Oliveira",
        subtitle: "Software Developer",
        role: "Front-end & Mobile Development",
        links: "Links",
        contact: "Contact",
      },
      about: {
        about: "About",
        title: "Lucas Oliveira",
        subtitle: "Software Developer",
        present: "Currently",
        past: "Previously",
        pos: "🎓 Post-graduation in Software Engineering",
        job: "🏢 Worked at ALFA Software AutoPeças",
        // description:
        //   "Focused on Front-end development, with experience in web, mobile, and desktop applications.",
        descriptionTwo:
          "My main technology stack includes TypeScript, React, Vue.js, and React Native, as well as experience with Laravel, PHP, and WordPress.\nHowever, I believe that programming languages are not a limitation, as I can quickly adapt to new technologies and frameworks as needed.",
        descriptionThree:
          "I am always seeking professional growth, improving my skills and keeping up with new technologies and trends in software development.",
        interests: "Interests",
        interestsDescription: {
          tech: "Technology",
          ia: "Artificial Intelligence",
          leitura: "Reading",
          games: "Games",
          film: "Sci-fi Films",
          anime: "Anime",
          music: "Music",
          dorama: "K-drama",
        },
        curriculum: "Download CV",
        cvTitle: "Curriculum",
        cvPTBR: "CV PT-BR",
        cvEN: "CV ENG",
        close: "X",
        socials: {
          email: "Email",
          twitter: "Twitter",
          github: "Github",
          linkedin: "LinkedIn",
        },
        links: "/links",
      },
      projects: {
        projects: "Projects",
        searchPlaceholder: "Search projects by name or language...",
        noResults: "No projects found",
        noProjects: "No projects available",
        tryAgain: "Try again",
        loading: "Loading projects...",
        clearSearch: "Clear search",
      },
      skills: {
        title: "Skills",
        description:
          "Here are some of the technologies and tools I have experience with:",
        paginationLabel: "Skill pages",
        pageLabel: "Page {{page}} of {{total}}",
        groups: [
          {
            title: "Front-end",
            skills: [
              "TypeScript",
              "React",
              "Vue.js",
              "HTML5",
              "CSS3",
              "JavaScript",
              "Tailwind CSS",
              "Material UI",
              "styled-components",
              "Webpack",
            ],
          },
          {
            title: "Back-end & Database",
            skills: ["PHP", "Laravel", "REST APIs", "MySQL"],
          },
          {
            title: "Mobile",
            skills: ["React Native", "Expo"],
          },
          {
            title: "Dev Tools & Engineering",
            skills: ["Git", "GitHub", "Figma"],
          },
        ],
      },
      contact: {
        title: "Contact me",
        subtitle: "Get in touch",
        email: "Email",
        linkedin: "LinkedIn",
        copyEmail: "Copy Email",
        emailCopied: "Email copied to clipboard!",
        copyFailed: "Failed to copy",
      },
      links: {
        dev: "Front-end Developer",
        stack: "Vue.js, TypeScript, React Native, PHP and more!",
        socials: "Social Media",
        website: "Personal Website",
        cvpt: "CV (PT) br",
        cven: "CV (ENG) us",
        email: "E-mail",
      },
      work: {
        title: "Professional experience",
        ariaLabel: "Professional experience",
        experiences: [
          {
            period: "Dec. 2025 - Sep. 2026",
            company: "Dadus — Fábrica de Software",
            role: "Front-end Developer · Remote",
            items: [
              "Developed and modernized an internal management platform for the auto parts sector, focusing on user experience, front-end architecture, performance, and scalability.",
              "Rebuilt the platform using Vue 3 and TypeScript, migrating from Vue 2 while modernizing the architecture and codebase.",
              "Contributed to defining a modular front-end architecture and creating a library of reusable components, standardizing interfaces and reducing development time for new screens.",
              "Documented components, visual patterns, and usage guidelines using Storybook, facilitating maintenance and collaboration among developers.",
              "Integrated the application with REST APIs for managing inventory workflows and generating reports.",
              "Participated in code reviews and the evolution of features, prioritizing code quality, organization, and maintainability.",
            ],
          },
          {
            period: "Feb. 2022 - Mar. 2025",
            company: "Culte - Crédito Privado para Agricultura Familiar",
            role: "Front-end Developer · Remote",
            items: [
              "Development and maintenance of digital solutions for the credit and agriculture sectors, with a focus on user experience, responsiveness, accessibility, and performance.",
              "Contributed to the platform's redesign—built using PHP and Laravel—by modernizing interfaces and enhancing both usability and accessibility.",
              "Developed responsive landing pages for lead-generation campaigns, as well as email marketing templates.",
              "Performed maintenance and optimization for WordPress environments, prioritizing performance and stability.",
              "Developed game interfaces using Unity, with support for WebGL and mobile devices, and optimized 3D models using Level of Detail (LOD) techniques.",
              "Participated in internal testing and the application publishing process for the Apple App Store and Google Play.",
              "Contributed to technical documentation and the ongoing development of projects using the Kanban agile methodology.",
            ],
          },
          {
            period: "Mar. 2020 - May 2021",
            company: "VIRTUS",
            role: "Junior Front-end Developer · Remote",
            items: [
              "Developed Android, iOS, and web back-office applications for a loyalty platform, focusing on service integration, component reusability, and interface consistency.",
              "Developed web and mobile interfaces using React, React Native, and TypeScript.",
              "Created and maintained reusable components, promoting standardization and visual consistency across applications.",
              "Integrated applications with REST APIs and external services.",
              "Worked within agile methodologies, utilizing Scrum and Microsoft Azure.",
            ],
          },
          {
            period: "Oct. 2019 – Mar. 2020",
            company: "VIRTUS",
            role: "Mobile Development Intern · On-site",
            items: [
              "Development of white-label mobile applications for various clients, with a focus on code reusability, interface customization, and integration with payment services.",
              "Developed applications using React Native and Expo, adaptable to the needs of different clients.",
              "Implemented payment flows using Stripe, integrating APIs and payment processing services.",
            ],
          },
          {
            period: "Dec. 2018 - Jun. 2019",
            company: "My Ava Tecnologia e Educação Ltda",
            role: "IT Support Intern · On-site",
            items: [
              "Provided technical and operational support, contributing to the functioning of the IT infrastructure and user assistance.",
              "Offered technical support to users, assisting in the identification and resolution of issues.",
              "Supported maintenance and organizational activities for the IT infrastructure.",
            ],
          },
        ],
      },
      footer: {
        rights: "All rights reserved.",
      },
    },
  },
  pt: {
    translation: {
      nav: {
        home: "Início",
        about: "Sobre",
        projects: "Projetos",
        skills: "Habilidades",
        contact: "Contato",
        work: "trabalho",
        cv: "curriculo.pdf",
      },
      home: {
        title: "Lucas Oliveira",
        subtitle: "Software Developer",
        role: "Desenvolvimento Front-end e Mobile",
        contact: "Contate-me",
        links: "Links",
      },
      about: {
        about: "Sobre",
        title: "Lucas Oliveira",
        subtitle: "Software Developer",
        present: "Atualmente",
        past: "Anteriormente",
        pos: "🎓 Pós-graduação em Engenharia de Software",
        job: "🏢 Trabalhei na ALFA Software AutoPeças",
        // description:
        //   "Focado em desenvolvimento Front-end, com experiência em aplicações web, mobile e desktop.",
        descriptionTwo:
          "Meu stack tecnológico principal inclui TypeScript, React, Vue.js e React Native, além de experiência com Laravel, PHP e WordPress.\nNo entanto, acredito que linguagens de programação não são uma limitação, pois consigo me adaptar rapidamente a novas tecnologias e frameworks, conforme a necessidade.",
        descriptionThree:
          "Estou sempre em busca de evolução profissional, aprimorando minhas habilidades e acompanhando novas tecnologias e tendências do desenvolvimento de software.",
        interests: "Interesses",
        interestsDescription: {
          tech: "Tecnologia",
          ia: "Inteligência Artificial",
          leitura: "Leitura",
          games: "Games",
          film: "Filmes Sci-fi",
          anime: "Anime",
          music: "Música",
          dorama: "Dorama",
        },
        curriculum: "Download CV",
        cvTitle: "Currículo",
        cvPTBR: "CV PT-BR",
        cvEN: "CV ENG",
        close: "X",
        socials: {
          email: "E-mail",
          twitter: "Twitter",
          github: "Github",
          linkedin: "LinkedIn",
        },
        links: "/links",
      },
      projects: {
        projects: "Projetos",
        searchPlaceholder: "Buscar projetos por nome ou linguagem...",
        noResults: "Nenhum projeto encontrado",
        noProjects: "Nenhum projeto disponível",
        tryAgain: "Tentar novamente",
        loading: "Carregando projetos...",
        clearSearch: "Limpar busca",
      },
      skills: {
        title: "Habilidades",
        description:
          "Aqui estão algumas das tecnologias e ferramentas com as quais tenho experiência:",
        paginationLabel: "Páginas de habilidades",
        pageLabel: "Página {{page}} de {{total}}",
        groups: [
          {
            title: "Front-end",
            skills: [
              "TypeScript",
              "React",
              "Vue.js",
              "HTML5",
              "CSS3",
              "JavaScript",
              "Tailwind CSS",
              "Material UI",
              "styled-components",
              "Webpack",
            ],
          },
          {
            title: "Back-end & Banco de Dados",
            skills: ["PHP", "Laravel", "REST APIs", "MySQL"],
          },
          {
            title: "Mobile",
            skills: ["React Native", "Expo"],
          },
          {
            title: "Ferramentas e Engenharia",
            skills: ["Git", "GitHub", "Figma"],
          },
        ],
      },
      contact: {
        title: "Contate-me",
        subtitle: "Entre em contato",
        email: "E-mail",
        linkedin: "LinkedIn",
        copyEmail: "Copiar E-mail",
        emailCopied: "E-mail copiado para a área de transferência!",
        copyFailed: "Não foi possível copiar",
      },
      links: {
        dev: "Desenvolvedor Front-end ",
        stack: "Vue.js, TypeScript, React Native, PHP e mais!",
        website: "Site Pessoal",
        cvpt: "CV (PT) br",
        cven: "CV (ENG) us",
        email: "E-mail",
      },
      work: {
        title: "Experiência profissional",
        ariaLabel: "Experiência profissional",
        experiences: [
          {
            period: "dez. 2025 - set. 2026",
            company: "Dadus — Fábrica de Software",
            role: "Desenvolvedor Front-end · Remoto",
            items: [
              "Desenvolvimento e modernização de uma plataforma interna de gestão para o setor de autopeças, com foco em experiência do usuário, arquitetura front-end, performance e escalabilidade.",
              "Reconstruí a plataforma utilizando Vue 3 e TypeScript, migrando de Vue 2 e modernizando a arquitetura e a base de código.",
              "Contribuí para a definição de uma arquitetura front-end modular e para a criação de uma biblioteca de componentes reutilizáveis, padronizando interfaces e reduzindo o tempo de desenvolvimento de novas telas.",
              "Documentei componentes, padrões visuais e diretrizes de utilização com Storybook, facilitando a manutenção e a colaboração entre desenvolvedores.",
              "Integrei a aplicação com APIs REST para gerenciamento de fluxos de estoque e geração de relatórios.",
              "Participei de code reviews e da evolução de funcionalidades, priorizando qualidade, organização e manutenibilidade do código.",
            ],
          },
          {
            period: "fev. 2022 - mar. 2025",
            company: "Culte - Crédito Privado para Agricultura Familiar",
            role: "Desenvolvedor Front-end · Remoto",
            items: [
              "Desenvolvimento e manutenção de soluções digitais para o setor de crédito e agricultura, com foco em experiência do usuário, responsividade, acessibilidade e desempenho.",
              "Contribuí para o redesign da plataforma, desenvolvida em PHP e Laravel, modernizando interfaces e aprimorando a usabilidade e a acessibilidade.",
              "Desenvolvi landing pages responsivas para campanhas de captação de leads e templates de e-mail marketing.",
              "Realizei manutenção e otimização de ambientes WordPress, priorizando desempenho e estabilidade.",
              "Desenvolvi interfaces para jogos utilizando Unity, com suporte a WebGL e dispositivos móveis, além de otimizar modelos 3D com técnicas de Level of Detail (LOD).",
              "Participei de testes internos e do processo de publicação de aplicativos na Apple App Store e Google Play.",
              "Contribuí para a documentação técnica e evolução dos projetos utilizando metodologia ágil Kanban.",
            ],
          },
          {
            period: "mar. 2020 - mai. 2021",
            company: "VIRTUS",
            role: "Desenvolvedor Front-end Júnior · Remoto",
            items: [
              "Desenvolvimento de aplicações Android, iOS e Web Backoffice para uma plataforma de fidelidade, com foco em integração de serviços, reutilização de componentes e consistência entre interfaces.",
              "Desenvolvi interfaces web e mobile utilizando React, React Native e TypeScript.",
              "Criei e mantive componentes reutilizáveis, promovendo padronização e consistência visual entre as aplicações.",
              "Integrei as aplicações com APIs REST e serviços externos.",
              "Trabalhei com metodologias ágeis, utilizando Scrum e Microsoft Azure.",
            ],
          },
          {
            period: "out. 2019 - mar. 2020",
            company: "VIRTUS",
            role: "Estagiário em Desenvolvimento Mobile · Presencial",
            items: [
              "Desenvolvimento de aplicações mobile white-label para diferentes clientes, com foco em reutilização de código, personalização de interfaces e integração com serviços de pagamento.",
              "Desenvolvi aplicações utilizando React Native e Expo, adaptáveis às necessidades de diferentes clientes.",
              "Implementei fluxos de pagamento com Stripe, integrando APIs e serviços de processamento de pagamentos.",
            ],
          },
          {
            period: "dez. 2018 - jun. 2019",
            company: "My Ava Tecnologia e Educação Ltda",
            role: "Estagiário em Suporte de TI · Presencial",
            items: [
              "Atuação no suporte técnico e operacional, contribuindo para o funcionamento da infraestrutura de TI e o atendimento aos usuários.",
              "Prestei suporte técnico aos usuários, auxiliando na identificação e resolução de problemas.",
              "Apoiei atividades de manutenção e organização da infraestrutura de TI.",
            ],
          },
        ],
      },
      footer: {
        rights: "Todos os direitos reservados.",
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "pt",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
