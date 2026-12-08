export type ProjectCategory = "UX/UI Design" | "Data & Testing";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  image?: string;
  tools?: string[];
  sourceUrl?: string;
  placeholder?: boolean;
}

const sourceRoot = "https://sites.google.com/view/napat-boonsej-port-folio";

export const assetPath = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const projects: Project[] = [
  {
    id: "whatever-food",
    title: "Whatever Food",
    category: "UX/UI Design",
    description:
      "An application concept created for a Computer Science project proposal and presentation course. The assignment focused on developing an idea; the UI work was additional design practice, not a full prototype.",
    image: assetPath("images/projects/uxui-design-ui-design-whatever-food-02.png"),
    sourceUrl: `${sourceRoot}/uxui-design/ui-design-whatever-food`,
  },
  {
    id: "letswash",
    title: "Let'sWash",
    category: "UX/UI Design",
    description:
      "A collaborative UX/UI design project. Two designers combined their contributions to create the final application prototype.",
    image: assetPath("images/projects/uxui-design-ui-design-letswash-02.png"),
    sourceUrl: `${sourceRoot}/uxui-design/ui-design-letswash`,
  },
  {
    id: "course-registration",
    title: "Web TU RAWC",
    category: "UX/UI Design",
    description:
      "A redesign of a group project website for adding and withdrawing courses. The original files were unavailable, so the design was recreated from scratch.",
    image: assetPath(
      "images/projects/uxui-design-uxui-design-application-web-registration-for-adding-and-withdrawing-course-01.png",
    ),
    sourceUrl: `${sourceRoot}/uxui-design/uxui-design-application-web-registration-for-adding-and-withdrawing-course`,
  },
  {
    id: "sizeit",
    title: "Sizeit",
    category: "UX/UI Design",
    description:
      "A group business-course project for an apparel platform. The concept combines a 3D mannequin sizing tool with recommendations for clothing and accessories.",
    image: assetPath("images/projects/uxui-design-uxui-design-web-sizeit-01.png"),
    sourceUrl: `${sourceRoot}/uxui-design/uxui-design-web-sizeit`,
  },
  {
    id: "design-practice",
    title: "Design Practice",
    category: "UX/UI Design",
    description:
      "A collection of design practice and a Sizeit web project. For the course project, Napat worked with classmates on page layouts and prototypes for two pages.",
    image: assetPath(
      "images/projects/uxui-design-uxui-design-my-practice-in-figma-adobe-xd-01.png",
    ),
    tools: ["Figma", "Adobe XD"],
    sourceUrl: `${sourceRoot}/uxui-design/uxui-design-my-practice-in-figma-adobe-xd`,
  },
  {
    id: "streaming-data",
    title: "Streaming During COVID-19",
    category: "Data & Testing",
    description:
      "A Data Visualization course project exploring changes in entertainment streaming during the COVID-19 pandemic. The group researched the topic and surveyed its target audience using Google Forms.",
    image: assetPath(
      "images/projects/experience-dv-entertainment-media-consumption-behaviors-during-the-covid-19-pande-01.jpg",
    ),
    sourceUrl: `${sourceRoot}/experience/dv-entertainment-media-consumption-behaviors-during-the-covid-19-pande`,
  },
  {
    id: "top-movies",
    title: "Top 500 Movies",
    category: "Data & Testing",
    description:
      "A Practice of Data Science class project involving data cleaning—such as removing duplicates and irrelevant rows or columns—and visualizing selected topics with charts.",
    image: assetPath("images/projects/experience-dc-dv-top-500-movies-01.png"),
    sourceUrl: `${sourceRoot}/experience/dc-dv-top-500-movies`,
  },
  {
    id: "twms-testing",
    title: "TWMS Database Testing",
    category: "Data & Testing",
    description:
      "Automated testing with Protractor against instructor-provided use cases for a product-repository website. One documented case creates and verifies an Arrival Advice record.",
    image: assetPath("images/projects/experience-testing-on-an-twms-database-01.png"),
    tools: ["Protractor"],
    sourceUrl: `${sourceRoot}/experience/testing-on-an-twms-database`,
  },
  {
    id: "sql-query",
    title: "SQL Query",
    category: "Data & Testing",
    description:
      "A course project practicing SQL queries using BigQuery and Tableau.",
    image: assetPath("images/projects/experience-sql-query-01.png"),
    tools: ["BigQuery", "Tableau"],
    sourceUrl: `${sourceRoot}/experience/sql-query`,
  },
];

export const skills = [
  {
    group: "Development",
    items: ["C++", "Java", "Python", "SQL", "HTML", "JavaScript", "CSS", "Node.js"],
  },
  {
    group: "Data & Analytics",
    items: ["Power BI", "Tableau"],
  },
  {
    group: "Design",
    items: [
      "Figma",
      "Sketch",
      "Adobe XD",
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Adobe Premiere Pro",
      "Adobe After Effects",
    ],
  },
  {
    group: "Testing",
    items: ["JUnit", "Protractor", "Apache JMeter"],
  },
  {
    group: "Tools & Collaboration",
    items: ["Microsoft Office", "Trello", "Jira", "GitLab"],
  },
  {
    group: "Working style",
    items: [
      "Critical thinking",
      "Adaptability",
      "Teamwork",
      "Management skills",
      "Creativity",
      "Negotiation",
      "Problem-solving",
      "Curiosity and lifelong learning",
    ],
  },
];

export const activities = [
  {
    title: "CUTU First Meet",
    date: "2022",
    description:
      "Staffed a booth to share information and introduce projects created by Napat and others in the faculty.",
    image: assetPath("images/activities/activities-01.jpg"),
  },
  {
    title: "Agile Practice Workshop",
    date: "Date not listed",
    description:
      "Workshop held at Thammasat University by Betagro PCL, focused on Agile working processes.",
    image: assetPath("images/activities/activities-02.jpg"),
  },
  {
    title: "Debugging Workshop",
    date: "Date and organizer not listed",
    description: "Listed as attended on the source portfolio.",
    image: assetPath("images/activities/activities-03.jpg"),
  },
];

export const education = [
  {
    institution: "Thammasat University",
    detail:
      "Bachelor of Science in Computer Science · Applied Computer Science · Minor in Software Engineering and Management",
    dates: "Graduated November 23, 2025",
    note: "GPA 3.15 · Rangsit Campus, Pathum Thani",
  },
  {
    institution: "Kaengkhol School",
    detail: "Mathematics–Science",
    dates: "2015–2020",
    note: "GPA 3.65",
  },
];

export const interests = [
  "Design thinking",
  "Business",
  "Music",
  "Cooking",
  "Drawing",
];

export const sourceInventory = {
  sourceUrl: `${sourceRoot}/home`,
  pagesReviewed: [
    "Home",
    "About me",
    "Activities",
    "Experience",
    "Work experience",
    "Data visualization: entertainment media consumption during COVID-19",
    "Data cleansing and visualization: top 500 movies",
    "TWMS database testing",
    "SQL Query",
    "UX/UI design",
    "Figma and Adobe XD practice",
    "Whatever Food",
    "Let'sWash",
    "Course registration website",
    "Sizeit",
  ],
  missing: [
    "Certificate documents",
    "Public GitHub, LinkedIn, or other professional profile links",
  ],
};
