import { project, image, technology } from "../types"

//Technologies
export const photoshop:technology = {
  name:"Photoshop",
  icon: {
    url:"/src/assets/images/icons/photoshop-icon.svg",
    altText:"Adobe Photoshop Icon"
  }
}
export const illustrator:technology = {
  name:"Illustrator",
  icon: {
    url:"/src/assets/images/icons/illustrator-icon.svg",
    altText:"Adobe Illustrator Icon"
  }
}
export const inDesign:technology = {
  name:"InDesign",
  icon: {
    url:"/src/assets/images/icons/indesign-icon.svg",
    altText:"Adobe InDesign Icon"
  }
}
export const xd:technology = {
  name:"XD",
  icon: {
    url:"/src/assets/images/icons/xd-icon.svg",
    altText:"Adobe XD Icon"
  }
}
export const html:technology = {
  name:"HTML",
  icon: {
    url:"/src/assets/images/icons/html-5-icon.svg",
    altText:"HTML Icon"
  }
}
export const css:technology = {
  name:"CSS",
  icon: {
    url:"/src/assets/images/icons/css-3-icon.svg",
    altText:"CSS Icon"
  }
}
export const scss:technology = {
  name:"SASS/SCSS",
  icon: {
    url:"/src/assets/images/icons/sass-icon.svg",
    altText:"SASS/SCSS Icon"
  }
}
export const javascript:technology = {
  name:"Javascript",
  icon: {
    url:"/src/assets/images/icons/javascript-icon.svg",
    altText:"Javascript Icon"
  }
}
export const react:technology = {
  name:"React",
  icon: {
    url:"/src/assets/images/icons/react-icon.svg",
    altText:"React Icon"
  }
}
export const nodeJS:technology = {
  name:"NodeJS",
  icon: {
    url:"/src/assets/images/icons/node-js-icon.svg",
    altText:"Node JS Icon"
  }
}
export const csharp:technology = {
  name:"C#",
  icon: {
    url:"/src/assets/images/icons/csharp-icon.svg",
    altText:"C# Icon"
  }
}
export const dotnet:technology = {
  name:".NET",
  icon: {
    url:"/src/assets/images/icons/dot-net-logo.png",
    altText:".NET Icon"
  }
}
export const bootstrap:technology = {
  name:"Bootstrap",
  icon: {
    url:"/src/assets/images/icons/bootstrap-icon.svg",
    altText:"Bootstrap Icon"
  }
}

//Header Icons
export const webSiteIcon:image = {
  url:"/src/assets/images/icons/portfolio/website.svg",
  altText:"Website Icon"
}

//Filter Tags
const TAG_GRAPHIC_DESIGN = "Graphic Design";
const TAG_UI_DESIGN = "UI Design";
const TAG_WEB_DEVELOPMENT = "Web Development";
const TAG_SOFTWARE_ENGINEERING = "Software Engineering";

//Projects
export const projects:Array<project> = [
  {
    id:1,
    title:"Southwest Tech Website",
    icon: webSiteIcon,
    thumbnail: {
      url:"/src/assets/images/artwork/thumbnails/swtc-thumbnail.jpg",
      altText:"SWTC Website Mockup Thumbnail",
    },
    tags:[TAG_UI_DESIGN, TAG_WEB_DEVELOPMENT],
    modalContent: {
      title:"Southwest Tech Website",
      icon: webSiteIcon,
      description:"My magnum opus, I was given the opportunity to work on this project while employed as a student worker in Southwest Tech\'s Marketing Department. The college wanted a refined, modern look for their website that maintained the consistency and integrity of their brand. To achieve this, I gleaned inspiration from educational sites across the web to create an experience that was simple and intuitive, yet visually appealing and engaging.\n\nI developed a conceptual look for the entire site as well as full-page layouts for the program, college services, and home pages. This site is responsive across mobile, tablet and desktop platforms. \n\nAfter presenting my initial comps to the Marketing Department, I presented the design to the college\'s executive team for final approval. I created the compositions in Illustrator and also assisted in building the website in Visual Studio.",
      links: [
        {
          text:"Visit the Site",
          title:"Visit Southwest Wisconsin Technical College's website",
          url:"https://www.swtc.edu/",
        }
      ],
      technologies: [photoshop, illustrator, html, css]
    },
    slides: [
      {
        image: {
          url:"/src/assets/images/artwork/gallery/swtc-mockup-01.jpg",
          altText:"Southwest Tech Website Homepage Mockup 1",
        }
      },
      {
        image: {
          url:"/src/assets/images/artwork/gallery/swtc-mockup-02.jpg",
          altText:"Southwest Tech Website Homepage Mockup 2",
        }
      },
      {
        image: {
          url:"/src/assets/images/artwork/gallery/swtc-mockup-03.jpg",
          altText:"Southwest Tech Website Homepage Mockup 3",
        },
      }
    ],
  },
  {
    id:2,
    title:"Product Guide",
    icon: {
      url:"/src/assets/images/icons/portfolio/brochure.svg",
      altText:"Brochure Icon"
    },
    thumbnail: {
      url:"/src/assets/images/artwork/thumbnails/sherwin-williams-thumbnail.jpg",
      altText:"Sherwin Williams Mockup Thumbnail",
    },
    tags:[TAG_GRAPHIC_DESIGN],
    modalContent: {
      title:"Product Guide",
      icon: {
        url:"/src/assets/images/icons/portfolio/brochure.svg",
        altText:"Brochure Icon"
      },
      description:"This is a custom product catalog that I created in InDesign. It promotes paint and building materials firm Sherwin-Williams’ paint collection- The 2018 Color Forecast. I first developed a functional prototype, then laid out the material in InDesign. This was an intensive project that necessitated a good amount of critical thinking in addition to solid design fundamentals.",
      links: [
        {
          text:"View PDF",
          title:"View PDF",
          url:"/src/assets/pdf/peter-humphreys-sherwin-williams-product-guide.pdf",
        }
      ],
      technologies: [photoshop, inDesign],
    },
    slides: [
      {
        image: {
          url:"/src/assets/images/artwork/gallery/sherwin-williams-mockup.jpg",
          altText:"Sherwin Williams Product Guide Mockup",
        }
      },
    ],
  },
  {
    id:3,
    title:"Organic Farms Website",
    icon: webSiteIcon,
    thumbnail: {
      url:"/src/assets/images/artwork/thumbnails/organic-farms-thumbnail.jpg",
      altText:"Organic Farms Website Mockup Thumbnail",
    },
    tags:[TAG_WEB_DEVELOPMENT, TAG_UI_DESIGN],
    modalContent: {
      title:"Organic Farms Website",
      icon: webSiteIcon,
      description:"My client for this project was Organic Farms, a family owned and operated organic agriculture start-up.  They wanted a website that was clean, refreshing and expressed a healthy, organic tone.  I completed this project in three phases- first, I researched the websites of Organic Farms’ competitors and related companies and made a branding board of elements that could be used in the site.  I then created a wireframe, roadmap and designed the final comp in Illustrator.  Finally, I implemented the website with HTML, CSS and Javascript.  I utilized the Bootstrap CSS framework to style the website.",
      links: [
        {
          text:"Visit the Site",
          title:"Visit Organic Farms Website",
          url:"https://organicfarms.phumphreys.com",
        },
        {
          text:"View Source Code",
          title:"View source code on GitHub",
          url:"https://github.com/PeterHumphreys/organic-farms",
        }
      ],
      technologies: [photoshop, illustrator, html, css, bootstrap, javascript],
    },
    slides: [
      {
        image: {
          url:"/src/assets/images/artwork/gallery/organic-farms-mockup.jpg",
          altText:"Organic Farms Website Responsive Mockups",
        }
      },
    ],
  },
  {
    id:4,
    title:"Magazine Advertisement",
    icon: {
      url:"/src/assets/images/icons/portfolio/magazine.svg",
      altText:"Magazine Icon"
    },
    thumbnail: {
      url:"/src/assets/images/artwork/thumbnails/ray-ban-thumbnail.jpg",
      altText:"Ray Ban Magazine Advertisement Mockup Thumbnail",
    },
    tags:[TAG_GRAPHIC_DESIGN],
    modalContent: {
      title:"Magazine Advertisement",
      icon: {
        url:"/src/assets/images/icons/portfolio/magazine.svg",
        altText:"Magazine Icon"
      },
      description:"This is a magazine advertisement that I developed to promote sunglass brand Ray-Ban’s “Never Hide” marketing campaign.  The client requested an advertisement that appealed to younger, more affluent consumers across gender lines.  The tagline “Never Hide” conveys the message that the sunglasses represent who the consumer is and that they should never be afraid to be themselves.  I brainstormed several different design concepts which I then turned into sketches.  After the client approved one of them, I used Photoshop to create the final advertisement.",
      technologies: [photoshop],
    },
    slides: [
      {
        image: {
          url:"/src/assets/images/artwork/gallery/ray-ban-mockup.jpg",
          altText:"Ray Ban Magazine Advertisement Mockup",
        }
      },
    ],
  },
  {
    id:5,
    title:"Logo Creation",
    icon: {
      url:"/src/assets/images/icons/portfolio/lightbulb.svg",
      altText:"Light Bulb Icon"
    },
    thumbnail: {
      url:"/src/assets/images/artwork/thumbnails/forever-bank-and-trust-thumbnail.jpg",
      altText:"Forever Bank and Trust Logo Mockup Thumbnail",
    },
    tags:[TAG_GRAPHIC_DESIGN],
    modalContent: {
      title:"Logo Creation",
      icon: {
        url:"/src/assets/images/icons/portfolio/lightbulb.svg",
        altText:"Light Bulb Icon"
      },
      description:"Forever Bank and Trust is a modern, serious bank that desires to market itself to the younger generation.  The client requested a serious logo and color scheme that conveyed dependability, seriousness and trustworthiness.  After a creative brainstorm process that involved selecting appropriate typography and color schemes , I sketched several designs and took the best candidate into Illustrator to finalize the logo concept.  The design can  be utilized in many areas of the bank’s branding, including, but not limited to- business cards, banking statements as well as web and mobile applications.",
      technologies: [illustrator],
    },
    slides: [
      {
        image: {
          url:"/src/assets/images/artwork/gallery/forever-bank-and-trust-mockup.jpg",
          altText:"Forever Bank and Trust Logo, Credit Card, Business Card and App Screen Mockup",
        }
      },
    ],
  },
  {
    id:6,
    title:"Study Buddy",
    icon: {
      url:"/src/assets/images/icons/portfolio/desktop-app.svg",
      altText:"Desktop Icon"
    },
    thumbnail: {
      url:"/src/assets/images/artwork/thumbnails/study-buddy-thumbnail.jpg",
      altText:"Study Buddy App Mockup Thumbnail",
    },
    tags:[TAG_SOFTWARE_ENGINEERING],
    modalContent: {
      title:"Study Buddy",
      icon: {
        url:"/src/assets/images/icons/portfolio/desktop-app.svg",
        altText:"Desktop Icon"
      },
      description:"Study Buddy is an application intended to help students manage their course work as well as algorithmically generate an optimized study schedule for them.  It is built using C# and Windows Forms.  The program was engineered using the 3-tiered architecture design pattern (Data Access, Presentation, Business Logic).\n\nAs a member of a small software engineering team, I participated in all Agile activities including Scrum, Daily Standup, Sprint Planning and Sprint Retrospective.  I contributed to the overall application design and was specifically responsible for designing the User Interface as well as implementing the bulk of the front-end.  While the UI is not necessarily optimally 'pretty' by conventional standards- it is simple, straightforward and intuitive in order to meet the needs of the primary user persona- namely college students.\n\nIn order to adhere to Object-Oriented Design Principles and ensure that my code was reusable, extendable and efficient, I implemented the Model-View-Controller pattern within the Presentation layer.",
      links: [
        {
          text: "View Source Code",
          title: "Visit the Site",
          url: "https://github.com/PeterHumphreys/study-buddy"
        }
      ],
      technologies: [csharp, dotnet, xd],
    },
    slides: [
      {
        image: {
          url:"/src/assets/images/artwork/gallery/study-buddy-mockup.jpg",
          altText:"Study Buddy Desktop Mockup",
        }
      },
    ],
  },
  {
    id:7,
    title:"Low Poly Illustration",
    icon: {
      url:"/src/assets/images/icons/portfolio/low-poly.svg",
      altText:"Low Poly Icon"
    },
    thumbnail: {
      url:"/src/assets/images/artwork/thumbnails/low-poly-thumbnail.jpg",
      altText:"Low Poly Poster Mockup Thumbnail",
    },
    tags:[TAG_GRAPHIC_DESIGN],
    modalContent: {
      title:"Low Poly Illustration",
      icon: {
        url:"/src/assets/images/icons/portfolio/low-poly.svg",
        altText:"Low Poly Icon"
      },
      description:"This is a personal project that I am quite proud of.  I created a low poly illustration of myself in Illustrator using only triangles.  I took a photograph of myself into the software and traced an outline.  This was quite a time-consuming project that taught me a great deal not only on technical Illustrator skills, but also on the importance of patience.",
      technologies: [illustrator],
    },
    slides: [
      {
        image: {
          url:"/src/assets/images/artwork/gallery/low-poly-mockup.jpg",
          altText:"Low Poly Illustration Mockup",
        }
      },
    ],
  },
  {
    id:8,
    title:"Color Poster",
    icon: {
      url:"/src/assets/images/icons/portfolio/poster.svg",
      altText:"Poster Icon"
    },
    thumbnail: {
      url:"/src/assets/images/artwork/thumbnails/color-poster-mockup.jpg",
      altText:"Color Poster Mockup Thumbnail",
    },
    tags:[TAG_GRAPHIC_DESIGN],
    modalContent: {
      title:"Color Poster",
      icon: {
        url:"/src/assets/images/icons/portfolio/poster.svg",
        altText:"Poster Icon"
      },
      description:"The color purple is associated with luxury, prestige and majesty.  I was tasked with creating a poster that combined imagery with this hue to exude such a mood.  After sketching out several designs and considering many different photos, I created this piece in Photoshop.  One of my more truly artistic pieces, it captures the essence of the purple overlay and combines it with the sheer beauty of the architecture to create a tone that is truly majestic.",
      technologies: [photoshop],
    },
    slides: [
      {
        image: {
          url:"/src/assets/images/artwork/gallery/color-poster-mockup.jpg",
          altText:"Color Poster Mockup",
        }
      },
    ],
  },
  {
    id:9,
    title:"Lyric Poster",
    icon: {
      url:"/src/assets/images/icons/portfolio/lyrics.svg",
      altText:"Music Note Icon"
    },
    thumbnail: {
      url:"/src/assets/images/artwork/thumbnails/lyric-poster-mockup.jpg",
      altText:"Lyric Poster Mockup Thumbnail",
    },
    tags:[TAG_GRAPHIC_DESIGN],
    modalContent:{
      title:"Lyric Poster",
      icon: {
        url:"/src/assets/images/icons/portfolio/lyrics.svg",
        altText:"Music Note Icon"
      },
      description:"My client requested a typography-heavy, vector poster using lyrics from a song.  I was given a good deal of free reign over the mood conveyed and lyrics chosen.  I chose this snippet from the song “In the End” by Linkin Park to express a subdued, heavy feeling.  I supported the tone and theme of the lyrics by transposing the typography on an hourglass and slightly warping it so that the words appeared to be gradually slipping away- acting as a visual metaphor for the way time seems to slip away from people.",
      technologies: [illustrator],
    },
    slides: [
      {
        image: {
          url:"/src/assets/images/artwork/gallery/lyric-poster-mockup.jpg",
          altText:"Lyric Poster Mockup",
        }
      },
    ],
  },
  {
    id:10,
    title:"Infinitum Fitness",
    icon: {
      url:"/src/assets/images/icons/portfolio/web-app.svg",
      altText:"Web App Icon"
    },
    thumbnail: {
      url:"/src/assets/images/artwork/thumbnails/infinitum-thumbnail.jpg",
      altText:"Infinitum Fitness Mockup Thumbnail",
    },
    tags:[TAG_SOFTWARE_ENGINEERING, TAG_WEB_DEVELOPMENT],
    modalContent: {
      title:"Infinitum Fitness",
      icon: {
        url:"/src/assets/images/icons/portfolio/web-app.svg",
        altText:"Web App Icon"
      },
      description:"Infinitum is an in-progress personal project that has allowed me to meld my passions for UI design, software engineering and fitness.  It is a fitness web application intended to allow users to input and visualize their data as well as create custom workouts and routines.\n\nThe UI is designed to be modern and sleek, with a heavy use of gradients and transparency.  I was heavily inspired by the user interfaces of Spotify and the Canvas Learning Management System.\n\nThis project has evolved through 2 major iterations.  I initially set it up using server-side rendering via Node.js, the Express framework and Embedded Javascript Templating (EJS).  The front-end did not employ any frameworks, though the Charts.js library was employed to graph data.\n\nAfter recognizing the difficulty of implementing such a large front-end from scratch, I opted to restructure the project using React on the front-end as well as headless architecture.  I decoupled the server and client code by creating 2 separate Node projects.  The backend now simply communicates with the frontend via API calls and is not responsible for any rendering.  The front-end employs React Router for client-side rendering. ",
      links: [
        {
          text:"View Source Code",
          title:"View source code on GitHub",
          url:"https://github.com/PeterHumphreys/infinitum-fitness",
        },
        {
          text:"View ER Diagram",
          title:"View an Entity Relationship Diagram PDF",
          url:"/src/assets/pdf/InfinitumFitnessERDDiagram.pdf",
        }
      ],
      technologies: [html, css, scss, javascript, react, nodeJS, xd],
    },
    slides: [
      {
        image: {
          url:"/src/assets/images/artwork/gallery/infinitum-mockup-01.jpg",
          altText:"Infinitum Fitness App Desktop Mockup",
        }
      },
      {
        image: {
          url:"/src/assets/images/artwork/gallery/infinitum-mockup-02.jpg",
          altText:"Infinitum Fitness App Mobile Mockup",
        }
      },
    ]
  },
  {
    id:11,
    title:"Skipper Productions Logo",
    icon: {
      url:"/src/assets/images/icons/portfolio/lightbulb.svg",
      altText:"Light Bulb Icon"
    },
    thumbnail: {
      url:"/src/assets/images/artwork/gallery/skipper-productions-mockup.jpg",
      altText:"Skipper Productions Logo Mockup Thumbnail",
    },
    tags:[TAG_GRAPHIC_DESIGN],
    modalContent: {
      title:"Skipper Productions Logo",
      icon: {
        url:"/src/assets/images/icons/portfolio/lightbulb.svg",
        altText:"Light Bulb Icon"
      },
      description:"My client for this project was seeking a logo for their proposed start-up television network- Skipper Productions.  I was provided with a general plan as well as a rough sketch of the design concept.  After improving upon the pre-existing sketch, I went to work in Illustrator.  I used Adobe Capture to bring my drawing of the girl into the software and then vectorized it.  I created the rest of the scene primarily through use of the pen tool, gradient meshes and freeform gradients.  The client would eventually like this piece animated for use as an introductory animation on their network.",
      technologies: [illustrator],
    },
    slides: [
      {
        image: {
          url:"/src/assets/images/artwork/gallery/skipper-productions-mockup.jpg",
          altText:"Skipper Productions Girl and Tire Swing Logo",
        }
      },
    ],
  },
  {
    id:12,
    title:"Sprinkles Website",
    icon: webSiteIcon,
    thumbnail: {
      url:"/src/assets/images/artwork/thumbnails/sprinkles-comp-thumbnail.jpg",
      altText:"Sprinkles Ice Cream Website Mockup Thumbnail",
    },
    tags:[TAG_UI_DESIGN, TAG_WEB_DEVELOPMENT],
    modalContent: {
      title:"Sprinkles Website",
      icon: webSiteIcon,
      description:"This is a website I created for Sprinkles Ice Cream, a family-friendly national ice cream chain.  It is a fully responsive site built strictly using HTML, CSS and Javascript without the use of any frameworks or libraries.  This project was accomplished in three phases.  During the initial phase, I researched relevant competitor websites and created a moodboard with possible color schemes, fonts, textures and imagery to provide the client with some guidance.  Once they decided on a proper direction,  I devised a wireframe and roadmap of the site and built a static comp in Illustrator.  Finally, I developed the site using Visual Studio Code.",
      links: [
        {
          text:"Visit the Site",
          title:"Visit the Sprinkles Ice Cream website",
          url:"https://sprinkles.phumphreys.com",
        },
        {
          text:"View Source Code",
          title:"View source code on GitHub",
          url:"https://github.com/PeterHumphreys/sprinkles",
        }
      ], 
      technologies: [photoshop, illustrator, html, css, javascript],
    },
    slides: [
      {
        image: {
          url:"/src/assets/images/artwork/gallery/sprinkles-mockup.jpg",
          altText:"Sprinkles Website Responsive Mockups",
        }
      },
    ],
  }
]

export const filters = [TAG_GRAPHIC_DESIGN, TAG_UI_DESIGN, TAG_WEB_DEVELOPMENT, TAG_SOFTWARE_ENGINEERING];

//Job Experience
export const experienceList = [
  {
    id:1,
    company: "Hardin Design & Development",
    jobTitle: "Full Stack Web Developer",
    location: "Madison, WI",
    duration: "2022- Present",
    bulletPoints: [
      {
        id:1,
        description:"Designed and developed all aspects of major re-launch of rental insurance compliance application using PHP, Laravel, React and MYSQL.",
      },
      {
        id:2,
        description:"Re-engineered data structures to a more modular, loosely-coupled design and migrated existing data.",
      },
      {
        id:3,
        description:"Converted front-end of admin dashboard from multi-page template-based architecture to SPA using React, HTML and CSS",
      },
      {
        id:4,
        description:"Managed and maintained API integration with multinational insurance carrier (QBE)",
      },
      {
        id:5,
        description:"Worked directly with clients to elicit requirements and manage project specifications.",
      },
      {
        id:6,
        description:"Contributed to decisions regarding UX-flow and UI design.",
      },
      {
        id:7,
        description:"Wrote documentation for many aspects of application.",
      },
      {
        id:8,
        description:"Participated in Agile activities including sprint planning and code review.",
      },
    ]
  },
  {
    id:2,
    company: "Southwest Wisconsin Technical College",
    jobTitle: "Student Web Developer",
    location: "Fennimore, WI",
    duration: "2018-2019, 2020",
    bulletPoints: [
      {
        id:1,
        description:"Designed, developed and maintained web pages that were consistent with the college's layout.",
      },
      {
        id:2,
        description:"Designed major overhaul of website that launched in August 2019 and implemented many of the front-end changes.",
      },
      {
        id:3,
        description:"Presented project proposals to the marketing department and college executive team for approval.",
      }
    ]
  },
]