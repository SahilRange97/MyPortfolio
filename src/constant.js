// Skills Section Logo's
import htmlLogo from './assets/Tech-Skill-logo/html.png';
import cssLogo from './assets/Tech-Skill-logo/css.png';
import sassLogo from './assets/Tech-Skill-logo/sass.png';
import javascriptLogo from './assets/Tech-Skill-logo/javascript.png';
import reactjsLogo from './assets/Tech-Skill-logo/reactjs.png';
import reduxLogo from './assets/Tech-Skill-logo/redux.png';
import nextjsLogo from './assets/Tech-Skill-logo/nextjs.png';
import tailwindcssLogo from './assets/Tech-Skill-logo/tailwindcss.png';
import materialuiLogo from './assets/Tech-Skill-logo/materialui.png';
import bootstrapLogo from './assets/Tech-Skill-logo/bootstrap.png';
import springbootLogo from './assets/Tech-Skill-logo/springboot.png';
import nodejsLogo from './assets/Tech-Skill-logo/nodejs.png';
import expressjsLogo from './assets/Tech-Skill-logo/express.png';
import mysqlLogo from './assets/Tech-Skill-logo/mysql.png';
import mongodbLogo from './assets/Tech-Skill-logo/mongodb.png';
import javaLogo from './assets/Tech-Skill-logo/java.png';
import compassLogo from './assets/Tech-Skill-logo/mc.png';
import typescriptLogo from './assets/Tech-Skill-logo/typescript.png';
import gitLogo from './assets/Tech-Skill-logo/git.png';
import githubLogo from './assets/Tech-Skill-logo/github.png';
import vscodeLogo from './assets/Tech-Skill-logo/vscode.png';
import postmanLogo from './assets/Tech-Skill-logo/postman.png';
import intillijLogo from './assets/Tech-Skill-logo/intillij.jpeg';
import dockerLogo from './assets/Tech-Skill-logo/docker.png';
import awsLogo from './assets/Tech-Skill-logo/aws.png';
import vercelLogo from './assets/Tech-Skill-logo/vercel.png';
import postgreLogo from './assets/Tech-Skill-logo/postgre.png';
// import csharpLogo from './assets/Tech-Skill-logo/csharp.png';

// Experience Section Logo's
import techtrailLogo from './assets/Work-logo/tech-trail.png';
import freelancerLogo from "./assets/Work-logo/freelancer.jpeg"


// Education Section Logo's
import BeLogo from './assets/Education-logo/prmit&r.jpeg';
import schoolLogo from './assets/Education-logo/samrath.jpeg';
import vmvLogo from './assets/Education-logo/vmv.jpeg';

// Project Section Logo's
import portFolioLogo from './assets/Work-logo/portfolio.png';
import quickShow from './assets/Work-logo/QuickShow.png'

import xuritiLogo from './assets/Work-logo/xuriti.jpeg';



export const SkillsInfo = [
    {
        title: 'Frontend',
        skills: [
            { name: 'HTML', logo: htmlLogo },
            { name: 'CSS', logo: cssLogo },
            { name: 'Bootstrap', logo: bootstrapLogo },
            { name: 'React JS', logo: reactjsLogo },
            { name: 'JavaScript', logo: javascriptLogo },

            { name: 'Redux', logo: reduxLogo },
            { name: 'Next JS', logo: nextjsLogo },
            { name: 'TailwindCSS', logo: tailwindcssLogo },
            { name: 'MUI', logo: materialuiLogo },
            { name: 'SASS', logo: sassLogo },

        ],
    },
    {
        title: 'Backend',
        skills: [
            { name: 'Node JS', logo: nodejsLogo },
            { name: 'Express JS', logo: expressjsLogo },
            { name: 'MongoDB', logo: mongodbLogo },
            { name: 'MySQL', logo: mysqlLogo },
            { name: 'PostgreSQL', logo: postgreLogo },
            { name: 'Springboot', logo: springbootLogo },

        ],
    },
    {
        title: 'Languages',
        skills: [
            { name: 'JavaScript', logo: javascriptLogo },
            { name: 'Java', logo: javaLogo },
            { name: 'TypeScript', logo: typescriptLogo },
        ],
    },
    {
        title: 'Tools',
        skills: [
            { name: 'Git', logo: gitLogo },
            { name: 'GitHub', logo: githubLogo },
            { name: 'VS Code', logo: vscodeLogo },
            { name: 'Postman', logo: postmanLogo },
            { name: 'Compass', logo: compassLogo },
            { name: 'Vercel', logo: vercelLogo },
            { name: 'Aws', logo: awsLogo },
            { name: 'Docker', logo: dockerLogo },
            { name: 'Intellij', logo: intillijLogo },
        ],
    },
];

export const experiences = [
    {
        id: 0,
        img: techtrailLogo,
        role: "Fullstack Developer",
        company: "Tech-Trail Technologies",
        date: "Oct 2022 - Nov 2023",
        desc: "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
        skills: [
            "HTML",
            "CSS",
            "JavaScript",
            "React JS",
            "TypeScript",
            "Node JS",
            "Tailwind CSS",
            "MongoDb",
            "Redux",
            // " Next Js",
        ],
    },
    {
        id: 0,
        img: freelancerLogo,
        role: "Fullstack Developer",
        company: "Tech-Trail Technologies",
        date: "Oct 2022 - Present",
        desc: "Delivered a complete web application for a client as a freelance developer, handling everything from UI development to API integration and deployment. Focused on clean code, performance, and timely delivery.",
        skills: [
            "HTML",
            "CSS",
            "JavaScript",
            "React JS",
            "TypeScript",
            "Node JS",
            "Tailwind CSS",
            "MongoDb",
            "Redux",
            " Next Js",
        ],
    },


];

export const education = [
    {
        id: 0,
        img: BeLogo,
        school: "Prof.Ram Meghe Institute Of Technology & Research ,Badnera",
        date: "Aug 2014 - July 2019",
        grade: "7.09 CGPA",
        desc: "I completed my Bachelor of Engineering in Mechanical Engineering from PRMIT&R, SGBAU. During my studies, I also developed a strong interest in software development and learned the fundamentals of SQL, Java, HTML, and CSS, which helped me build a solid foundation in programming and web development.",
        degree: "Bachelor of Engineering - B.E",
    },
    {
        id: 1,
        img: vmvLogo,
        school: "VMV College, Amravati",
        date: " 2012 -  2014",
        grade: "63.08%",
        desc: " I completed my 12th from VMV College, Amravati in Vocational Science, where I studied computer-related subjects including Operating Systems, Linux, and C programming. This helped me build early technical skills and a strong foundation in computing.",
        degree: "HSC(XII)",
    },
    {
        id: 2,
        img: schoolLogo,
        school: "Samarth High School, Amravati",
        date: "2012",
        grade: "77.27%",
        desc: "I completed my SSC from Samrath High School, Amravati, where I studied core subjects such as Mathematics, Science, Geography, History, and English.These subjects helped me build strong analytical thinking, problem- solving ability, and a solid academic base.My interest in logic and reasoning developed through Mathematics and Science", degree: "HSC(XII)",
        degree: "SSC(X)",
    },
    // {
    //     id: 3,
    //     img: vpsLogo,
    //     school: "Vatsalya Public School Govardhan, Mathura",
    //     date: "Apr 2015 - March 2016",
    //     grade: "87.5%",
    //     desc: "I completed my class 10 education from Vatsalya Public School, Govardhan, under the CBSE board, where I studied Science with Computer.",
    //     degree: "CBSE(X), Science with Computer Application",
    // },
];

export const projects = [

    {
        id: 0,
        title: "Xuriti Web-App",
        description:
            "A powerful and user-friendly React.js application designed to uncover and showcase detailed GitHub profile information. Simply enter a GitHub username, and the app fetches comprehensive data, including profile stats, repositories, followers, and contributions. The intuitive interface ensures a seamless experience, making it a must-visit tool for developers and recruiters.",
        image: xuritiLogo,
        tags: ["HTML", "CSS", "JavaScript", "React JS", "Rest-API", "Docker", "AWS"],
    },
    {
        id: 1,
        title: "Portfolio Web-App",
        description: "I built a modern personal portfolio using React.js and TailwindCSS, featuring a clean UI, responsive layout, and smooth animations. The portfolio showcases my skills, projects, and experience, while focusing on performance, component reusability, and a visually appealing design.",
        image: portFolioLogo,
        tags: ["HTML", "CSS", "JavaScript", "React JS", "Rest-API", "TailwindCss", "Vercel"],
    },

    {
        id: 2,
        title: "Movie-Booking Web-App",
        description: "I built a modern movie booking app using React.js and TailwindCSS, featuring a clean UI, responsive layout, and smooth animations. The portfolio showcases my skills, projects, and experience, while focusing on performance, component reusability, and a visually appealing design.",
        image: quickShow,
        tags: ["HTML", "CSS", "JavaScript", "React JS", "Rest-API", "TailwindCss", "Vercel"],
    },


];  