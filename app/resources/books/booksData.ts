export interface BookData {
  id: number;
  slug: string;
  title: string;
  author: string;
  description: string;
  image: string;
}

export const booksData: BookData[] = [
  {
    id: 1,
    slug: "spacesign-in-three-days",
    title: "SpaceSign in Three Days",
    author: "SpaceSign Team",
    description:
      "This is a practical textbook on SpaceSign e-signature software from its developers. The book is designed for use in self-education and university environments. It is ideal for studying document automation and e-signature with the free SpaceSign edition. The core of the book are four practical examples, covering all the main platform functionality and allowing users to get the basics of agreement automation with SpaceSign. It also gives some theory on different signing and review methods. You can consider this book as your first guide in studying SpaceSign and document automation.",
    image: "/images/esign1.png",
  },
  {
    id: 2,
    slug: "the-big-book-of-agreement-automation",
    title: "The Big Book of Agreement Automation. Multimethod Workflows with SpaceSign",
    author: "SpaceSign Team",
    description:
      "This book is a practical guide to building agreement automation workflows. It explains how to choose the right constructs of the SpaceSign platform to create a representation of a real-world document process that is suitable for risk-free dynamic experiments. With over 100 hands-on, step-by-step examples with different levels of complexity, it is the only book to comprehensively present the three major paradigms in agreement automation: template-based, rule-based, and AI-assisted review.",
    image: "/images/comparison1.png",
  },
  {
    id: 3,
    slug: "the-art-of-contract-centric-automation-with-spacesign",
    title: "The Art of Contract-Centric Automation with SpaceSign",
    author: "SpaceSign Research",
    description:
      "This is a free educational textbook on contract-centric automation. The book covers the theoretical concepts and implementation techniques behind good agreement automation, as well as their legal and operational backgrounds. The primary focus of the book is contract-centric models based on document flow systems, which many of you will know as approval and signing workflows.",
    image: "/images/legal.png",
  },
  {
    id: 4,
    slug: "modeling-and-automation-in-complex-contract-management",
    title: "Modeling and Automation in Complex Contract Management",
    author: "SpaceSign Legal Team",
    description:
      "This chapter from the book \"Evolving Toolbox for Complex Contract Management\" is devoted to contemporary modeling and automation techniques applied to complex contract management.",
    image: "/images/enterprise.png",
  },
  {
    id: 5,
    slug: "introduction-to-operations-and-supply-chain-agreement-automation",
    title: "Introduction to Operations and Supply Chain Agreement Automation with SpaceSign",
    author: "SpaceSign Industry Team",
    description:
      "The book is recommended for anyone interested in supply chain and operations management. It focuses on concepts rather than software instructions. The book combines modeling and management perspectives on decision-making and introduces the fundamental principles of using automation in this context. To reduce technical complexity, the emphasis is placed on management decision analysis and the use of KPIs to evaluate operational, customer, and financial performance.",
    image: "/images/supply-chains.png",
  },
  {
    id: 6,
    slug: "aprenda-spacesign-em-portugues",
    title: "Aprenda SpaceSign em Portugues",
    author: "SpaceSign Team",
    description:
      "Essa e a traducao do livro pratico sobre automacao de acordos usando o SpaceSign. O livro foi concebido para auto aprendizado e uso em ambiente universitario. O livro trata de quatro exemplos praticos cobrindo as principais funcionalidades da plataforma e permitindo aos usuarios obter o basico em automacao de acordos com o SpaceSign.",
    image: "/images/education.png",
  },
  {
    id: 7,
    slug: "turkish-lecture-notes-for-spacesign",
    title: "SpaceSign Turkce Ders Notlari (Turkish Lecture Notes for SpaceSign)",
    author: "SpaceSign Community",
    description:
      "Bu dokuman, SpaceSign yaziliminda kesikli olay ve onay akisi modellerinin olusturulmasini ogretmek ve kullanicilarin pratik yapmasini saglamak amaciyla olusturulmustur. Bu dokumanda rassal sayi olusturma, tek kuyruklu ve cok kuyruklu sistem ve kalite kontrol simülasyon modelini ele alan 7 adet Turkce egitim materyali bulunmaktadir.",
    image: "/images/government.png",
  },
  {
    id: 8,
    slug: "tutoriais-em-spacesign-em-portugues",
    title: "Tutoriais em SpaceSign (em portugues)",
    author: "Afonso C. Medina",
    description:
      "Com esses tutoriais no SpaceSign, voce aprendera como usar os metodos de automacao de acordos mais populares em apenas 2 horas. Os tutoriais sao dirigidos a quem ja possui conhecimentos basicos de modelacao e automacao.",
    image: "/images/healthcare.png",
  },
  {
    id: 9,
    slug: "modelado-de-procesos-en-spacesign-en-espanol",
    title: "Modelado de Procesos en SpaceSign (en espanol)",
    author: "Afonso C. Medina",
    description:
      "Este es un Tutorial para SpaceSign. Se centra en el contenido de automatizacion de acuerdos y eventos discretos de SpaceSign o, en la terminologia del software: Modelado de Procesos.",
    image: "/images/construction.png",
  },
];
