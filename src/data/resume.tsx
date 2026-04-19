import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon, File } from "lucide-react";

export const DATA = {
  name: "Maddiboina Lokesh",
  initials: "MLK",
  url: "https://example.vercel.app",
  location: "Amaravati, India",
  locationLink:
    "https://www.google.com/maps/place/Amaravati,+Andhra+Pradesh,+India/@16.493275,80.505209,11z/data=!4m6!3m5!1s0x3a35ed0b183aea1b:0x11d318810e9c92c2!8m2!3d16.5130887!4d80.5164523!16s%2Fm%2F012tql__?hl=en&entry=ttu&g_ep=EgoyMDI1MTAxNC4wIKXMDSoASAFQAw%3D%3D",
  description:
    "Third-year Computer Science Engineering student at VIT-AP University.",
  summary:
    "A third-year Computer Science Engineering student at VIT-AP University with a strong interest in backend development and data engineering. Currently learning Spring Boot and working with PySpark to build scalable data processing and analytics solutions. Experienced in developing applications using full-stack technologies such as React, with a focus on building efficient, data-driven systems.",
  avatarUrl: "/lokesh.png",
  skills: [
  // Programming Languages
  "Java",
  "Python",
  "JavaScript",
  
  //web - things
  "Spring Boot",

  // Databases & ORM
  "MongoDB",
  "MySQL",
  "Reddis",
  "Monet DB" , 

  // Frontend Frameworks & Styling
  "React",
  "Tailwind CSS",

  // Web Technologies
  "HTML",
  "CSS",

  // Authentication & Services
  "Power BI Desktop",

  "Hadoop" , 
  "Pyspark" , 
  "AWS" ,

  
],

  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    {
      href: "https://drive.google.com/file/d/1K5R_qrBldk7Rp_iUV4LuhaAGo12wPALg/view?usp=drive_link",
      icon: File,
      label: "Resume",
      target: "_blank",
      rel: "noopener noreferrer",
    },
  ],
  contact: {
    email: "lokesh.maddiboina297@gmail.com",
    tel: "+91 9618653229",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/297Lokesh",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/maddiboina-lokesh-299993297/",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "https://mail.google.com/mail/u/0/?view=cm&fs=1&to=lokesh.maddiboina297",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  education: [
    {
      school: "VIT-AP university",
      href: "https://vitap.ac.in/",
      degree: "B.Tech Computer Science",
      logoUrl: "/vit.png",
      start: "2023",
      end: "2027",
    },
    {
      school: "Sri Chaitanya Junior College",
      href: "#",
      degree: "Class XII - MPC ",
      logoUrl: "/ajc.jpg",
      start: "2021",
      end: "2023",
    },
    {
      school: "DR.KKR Gowtham School",
      href: "https://kkrgowtham.com/",
      degree: "Class X",
      logoUrl: "/kkr.jpg",
      start: "2019",
      end: "2021",
    },
  ],
  experience: [
      
    {
      company: "Locked In",
      href: "https://lockedin.wiki/",
      role: "Backend Intern",
      logoUrl: "/lockedin.png",
      start: "Sep 2025",
      end: "Dec 2025",
      description:
        "Working as a Backend Intern at Locked In, a logistics startup, focusing on building scalable APIs, designing efficient databases, and implementing backend services using Fastify and associated frameworks.",
      responsibilities: [
        "Develop and maintain RESTful APIs with Fastify",
        "Design and optimize database schemas for performance and scalability",
        "Collaborate with the team to implement new features and improvements",
        "Ensure code quality, testing, and documentation for backend services",
      ],
    },
  ],
  projects: [
  {
    title: "AWS Event Driven Data Pipeline",
    href: "#",
    dates: "Feb 2026",
    active: true,
    description:
      "Built a serverless event-driven ETL pipeline on AWS that automatically processes raw JSON data uploaded to Amazon S3, transforms it into Parquet format using AWS Lambda, and enables SQL-based analytics through AWS Glue and Amazon Athena.",
    technologies: [
      "Amazon S3",
      "AWS Lambda",
      "AWS Glue",
      "Amazon Athena",
      "AWS IAM",
      "Python",
      "Pandas",
      "AWS Wrangler"
    ],
    links: [
      {
        type: "Source",
        href: "https://github.com/297Lokesh/AWS-ETL-Event-Driven-Pipeline",
        icon: <Icons.github className="size-3" />,
      },
    ],
    image: "/aws-project2.png",
    video: "",
  },

  {
    title: "Database-Less Serverless Analytics Pipeline on AWS",
    href: "#",
    dates: "Jan 2026",
    active: true,
    description:
      "Implemented a serverless data analytics pipeline to perform SQL-based analysis directly on Amazon S3 without provisioning or managing a traditional database. Used AWS Glue for automated schema discovery and Amazon Athena to execute optimized queries on partitioned snapshot data.",
    technologies: [
      "Amazon S3",
      "AWS Glue",
      "Amazon Athena",
      "AWS IAM",
      "SQL",
      "Data Lake Architecture"
    ],
    links: [
      {
        type: "Source",
        href: "https://github.com/297Lokesh/AWS-Dats-Analytics-Project-",
        icon: <Icons.github className="size-3" />,
      },
    ],
    image: "/aws-project1.png",
    video: "",
  } ,
  {
    title: "SQL Data Warehouse using Medallion Architecture",
    href: "#",
    dates: "Mar 2026",
    active: true,
    description:
      "Built an end-to-end data warehouse in MySQL using Medallion Architecture (Bronze, Silver, Gold), transforming raw CSV data into analytics-ready datasets through data cleaning, validation, deduplication, and type conversion, and designing a Star Schema for efficient reporting.",
    technologies: [
      "MySQL",
      "SQL",
      "ETL Pipeline",
      "Medallion Architecture",
      "Data Warehousing",
      "Star Schema",
      "Data Modeling",
      "Window Functions"
    ],
    links: [
      {
        type: "Source",
        href: "https://github.com/297Lokesh/sql_Data_Warehouse_project",
        icon: <Icons.github className="size-3" />,
      },
    ],
    image: "/sql-dwh-project.png",
    video: "",
  }
],

  certificate: [
        {
      title: "MongoDB Associate Database Administrator",
      dates: "Jan 2026",
      description:
        "Validated skills in MongoDB database administration, including installation, configuration, monitoring, performance optimization, backup and recovery, and security fundamentals.",
      image: "/mongodb1.svg",
      links: [
        {
          title: "View Credential",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://www.credly.com/badges/c3b2d194-32ed-41d8-a579-2069925edc4f/public_url",
        },
      ],
      credentialId: "c3b2d194-32ed-41d8-a579-2069925edc4f",
      skills: [
        "MongoDB Administration",
        "Database Monitoring",
        "Backup & Recovery",
        "Performance Optimization",
        "Security & Access Control",
      ],
    },
    
    {
      title: "AWS Academy Graduate - Cloud Architecting",
      dates: "Oct 2025",
      description:
        "Completed a comprehensive Cloud Architecting program, gaining expertise in designing, deploying, and managing scalable and secure cloud solutions, including cloud architecture patterns, best practices, and cost optimization strategies.",
      image: "/aws.png",
      links: [
        {
          title: "Show Credential",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://www.credly.com/badges/f9192160-a15a-44a5-b3c7-ba5775592fa5",
        },
      ],
    },
    {
      title: "AWS Academy Graduate - Cloud Foundations",
      dates: "Sep 2025",
      description:
        "Completed AWS Academy Cloud Foundations program, gaining comprehensive knowledge of Amazon Web Services cloud computing fundamentals, including core AWS services, security, architecture, and pricing models.",
      image: "/aws.png",
      links: [
        {
          title: "Show Credential",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://www.credly.com/badges/cd70ba0f-a9bc-4766-a17e-5bfc91407a72",
        },
      ],
    },
    
  ],
} as const;
