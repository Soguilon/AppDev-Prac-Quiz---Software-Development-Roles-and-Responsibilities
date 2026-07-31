/* =========================================================================
   ADPPDEV REVIEWER — Software Development Roles & Responsibilities Quiz
   Vanilla JS. No frameworks, no external data files.
   ========================================================================= */

/* -------------------------------------------------------------------------
   1. QUESTION BANK (60 questions)
   Content is drawn strictly from the provided ADPPDEV reviewer.
   Each object: { question, choices[4], answer (exact string of correct
   choice), explanation, role, difficulty }
   ------------------------------------------------------------------------- */
const QUESTION_BANK = [

  // ---------------- BUSINESS ANALYST (4) ----------------
  {
    question: "What is the primary function of a Business Analyst in a software project?",
    choices: [
      "Writing the application's source code",
      "Translating business needs into clear, documented technical requirements",
      "Designing the visual layout of the interface",
      "Managing the project's budget and schedule"
    ],
    answer: "Translating business needs into clear, documented technical requirements",
    explanation: "The Business Analyst acts as a bridge between the client and the developers, converting business needs into requirements the development team can act on.",
    role: "Business Analyst", difficulty: "easy"
  },
  {
    question: "A banking client says, 'Users should be able to transfer money.' What should the Business Analyst do next?",
    choices: [
      "Immediately begin coding the transfer feature",
      "Ask clarifying questions and define details such as transfer limits, security rules, and user steps",
      "Decide which feature will be built first in the backlog",
      "Design the transfer screen's colors and buttons"
    ],
    answer: "Ask clarifying questions and define details such as transfer limits, security rules, and user steps",
    explanation: "As in the reviewer's mobile banking example, the BA asks questions and defines requirements such as limits, security rules, and steps before development begins.",
    role: "Business Analyst", difficulty: "medium"
  },
  {
    question: "During a project, the Business Analyst organizes a session to walk through requirements and check on progress with the team. This activity reflects which BA responsibility?",
    choices: [
      "Maintaining the product backlog",
      "Carrying out team meetings",
      "Developing the project budget",
      "Writing automated test scripts"
    ],
    answer: "Carrying out team meetings",
    explanation: "The reviewer lists 'carry out team meetings' as a BA responsibility used to organize discussions and monitor progress.",
    role: "Business Analyst", difficulty: "medium"
  },
  {
    question: "How does the role of a Business Analyst differ from a Product Owner?",
    choices: [
      "The BA decides which features are removed from scope, while the PO only documents requirements",
      "The BA translates business needs into technical requirements, while the PO decides what features to build and holds final authority over scope",
      "The BA writes code, while the PO tests the software",
      "There is no meaningful difference between the two roles"
    ],
    answer: "The BA translates business needs into technical requirements, while the PO decides what features to build and holds final authority over scope",
    explanation: "The reviewer describes the BA as converting needs into requirements, while the PO makes the final decision on scope and priorities.",
    role: "Business Analyst", difficulty: "hard"
  },

  // ---------------- PRODUCT OWNER (4) ----------------
  {
    question: "Who does the Product Owner primarily represent in a software project?",
    choices: [
      "The development team",
      "The client or end users of the software product",
      "The QA team",
      "Senior company executives only"
    ],
    answer: "The client or end users of the software product",
    explanation: "The reviewer states the Product Owner represents the client or end users and holds the vision for the final product.",
    role: "Product Owner", difficulty: "easy"
  },
  {
    question: "A food delivery app's Product Owner decides that payment processing should be built before user reviews. This decision demonstrates which PO responsibility?",
    choices: [
      "Designing the checkout screen",
      "Setting and communicating work priorities",
      "Writing automated regression tests",
      "Facilitating the daily scrum meeting"
    ],
    answer: "Setting and communicating work priorities",
    explanation: "This mirrors the reviewer's food delivery example, where the PO prioritizes payment before other features.",
    role: "Product Owner", difficulty: "medium"
  },
  {
    question: "Which document does the Product Owner maintain to keep a running list of tasks, features, and improvements for the product?",
    choices: [
      "The functional specification",
      "The product backlog",
      "The test case log",
      "The architecture diagram"
    ],
    answer: "The product backlog",
    explanation: "The reviewer lists 'maintain and update the product backlog' as a core PO responsibility.",
    role: "Product Owner", difficulty: "medium"
  },
  {
    question: "Which statement best distinguishes the Product Owner from the Business Analyst?",
    choices: [
      "The Product Owner has final authority over scope decisions and prioritizes the backlog, while the Business Analyst documents and clarifies detailed technical requirements",
      "The Business Analyst decides the product vision, while the Product Owner only writes user stories",
      "Both roles are identical in every project",
      "The Product Owner writes code while the Business Analyst designs interfaces"
    ],
    answer: "The Product Owner has final authority over scope decisions and prioritizes the backlog, while the Business Analyst documents and clarifies detailed technical requirements",
    explanation: "The reviewer gives the PO final scope authority and backlog ownership, while the BA's role is documenting and translating requirements.",
    role: "Product Owner", difficulty: "hard"
  },

  // ---------------- PROJECT MANAGER (4) ----------------
  {
    question: "Which of the following best describes the overall focus of a Project Manager?",
    choices: [
      "Designing the database schema",
      "Managing the project's schedule, resources, budget, and stakeholder communication",
      "Writing automated test scripts",
      "Facilitating Agile ceremonies only"
    ],
    answer: "Managing the project's schedule, resources, budget, and stakeholder communication",
    explanation: "The reviewer describes the PM as controlling the project by managing planning, resources, schedule, budget, and stakeholder communication.",
    role: "Project Manager", difficulty: "easy"
  },
  {
    question: "A Project Manager creates a development schedule, assigns tasks, and reports progress to executives for an employee management system. Which responsibilities does this demonstrate?",
    choices: [
      "Developing a project plan and tracking the project",
      "Developing the system's non-functional requirements",
      "Automating regression tests",
      "Defining the product backlog"
    ],
    answer: "Developing a project plan and tracking the project",
    explanation: "This matches the reviewer's example of a PM creating a schedule, assigning tasks, tracking deadlines, and reporting to executives.",
    role: "Project Manager", difficulty: "medium"
  },
  {
    question: "When unexpected problems arise mid-project, which Project Manager responsibility addresses updating the plan accordingly?",
    choices: [
      "Providing regular updates to senior management",
      "Identifying necessary adjustments to the plan",
      "Establishing relationships between QA team members",
      "Guiding the team through coaching"
    ],
    answer: "Identifying necessary adjustments to the plan",
    explanation: "The reviewer lists 'identify necessary adjustments to the plan' as the responsibility for making changes when problems occur.",
    role: "Project Manager", difficulty: "medium"
  },
  {
    question: "In a project using Scrum, how do the responsibilities of the Project Manager, Scrum Master, and Team Lead differ?",
    choices: [
      "All three roles are identical and interchangeable",
      "The PM manages overall schedule, budget, and stakeholders; the Scrum Master facilitates the Agile process and removes impediments; the Team Lead provides technical leadership and mentorship",
      "The Scrum Master manages the budget while the PM removes obstacles",
      "The Team Lead controls stakeholder communication while the PM writes code"
    ],
    answer: "The PM manages overall schedule, budget, and stakeholders; the Scrum Master facilitates the Agile process and removes impediments; the Team Lead provides technical leadership and mentorship",
    explanation: "Each role's reviewer description maps directly: PM controls the project overall, Scrum Master facilitates Scrum and clears impediments, Team Lead coaches and mentors the team technically.",
    role: "Project Manager", difficulty: "hard"
  },

  // ---------------- TEAM LEAD (4) ----------------
  {
    question: "A Team Lead is typically filled by someone with which background?",
    choices: [
      "A first-year intern",
      "An experienced senior developer, software architect, or lead tester",
      "A marketing specialist",
      "An external consultant unfamiliar with the project"
    ],
    answer: "An experienced senior developer, software architect, or lead tester",
    explanation: "The reviewer states the Team Lead is usually an experienced senior developer, software architect, or lead tester.",
    role: "Team Lead", difficulty: "easy"
  },
  {
    question: "Several developers struggle to implement a feature, so the Team Lead explains the technical approach and helps solve the coding problem. This illustrates which responsibility?",
    choices: [
      "Maintaining the product backlog",
      "Providing technical leadership through coaching and mentorship",
      "Estimating the project budget",
      "Designing the user interface"
    ],
    answer: "Providing technical leadership through coaching and mentorship",
    explanation: "This matches the reviewer's website example where the Team Lead guides the team until the feature is completed.",
    role: "Team Lead", difficulty: "medium"
  },
  {
    question: "Which responsibility involves the Team Lead resolving disagreements between team members to keep the team productive?",
    choices: [
      "Preventing and solving conflicts or issues",
      "Defining the system's architecture",
      "Creating automated test scripts",
      "Writing user stories"
    ],
    answer: "Preventing and solving conflicts or issues",
    explanation: "The reviewer lists 'prevent and solve conflicts or issues' as a core Team Lead responsibility.",
    role: "Team Lead", difficulty: "medium"
  },
  {
    question: "What is the key difference between a Team Lead and a Software Architect?",
    choices: [
      "The Team Lead focuses on guiding and mentoring people on the team, while the Software Architect focuses on designing the system's high-level technical structure",
      "The Software Architect manages team conflicts while the Team Lead designs databases",
      "Both roles focus exclusively on writing code",
      "The Team Lead has no technical responsibilities at all"
    ],
    answer: "The Team Lead focuses on guiding and mentoring people on the team, while the Software Architect focuses on designing the system's high-level technical structure",
    explanation: "The reviewer frames the Team Lead as a coach/mentor for the team, while the Software Architect makes high-level design and architecture decisions.",
    role: "Team Lead", difficulty: "hard"
  },

  // ---------------- SOFTWARE ARCHITECT (4) ----------------
  {
    question: "Which of the following is an example of a non-functional requirement that a Software Architect must consider?",
    choices: [
      "The exact wording of a button label",
      "Security, performance, or scalability of the system",
      "The color of the login page",
      "The date a feature was requested"
    ],
    answer: "Security, performance, or scalability of the system",
    explanation: "The reviewer defines non-functional requirements as describing how well the system performs, giving security, performance, reliability, scalability, and maintainability as examples.",
    role: "Software Architect", difficulty: "easy"
  },
  {
    question: "For an online banking system, the Software Architect decides how the database connects to the application and how security is implemented. This reflects which responsibility?",
    choices: [
      "Defining the technical and functional architecture of the overall system",
      "Executing test cases",
      "Writing user stories",
      "Managing the project budget"
    ],
    answer: "Defining the technical and functional architecture of the overall system",
    explanation: "This is the reviewer's own online banking example under the architect's responsibility of defining the overall system architecture.",
    role: "Software Architect", difficulty: "medium"
  },
  {
    question: "When choosing between two databases, the Software Architect weighs speed, cost, and future growth. Which responsibility does this represent?",
    choices: [
      "Making suggestions about the best alternatives considering engineering and business aspects",
      "Facilitating the sprint retrospective",
      "Creating automated regression scripts",
      "Documenting interface design decisions"
    ],
    answer: "Making suggestions about the best alternatives considering engineering and business aspects",
    explanation: "The reviewer gives this exact database-choice scenario as an example of weighing engineering and business considerations.",
    role: "Software Architect", difficulty: "medium"
  },
  {
    question: "How does a Software Architect's role differ from that of a Developer?",
    choices: [
      "The architect writes all the code while developers only review it",
      "The architect makes high-level design decisions based on non-functional requirements, while developers implement features within that architecture",
      "There is no functional difference between the two roles",
      "Developers define the system's overall structure while architects only test the code"
    ],
    answer: "The architect makes high-level design decisions based on non-functional requirements, while developers implement features within that architecture",
    explanation: "The reviewer positions the architect as setting the technical direction and standards, while developers build the features laid out for each sprint.",
    role: "Software Architect", difficulty: "hard"
  },

  // ---------------- SCRUM MASTER (4) ----------------
  {
    question: "What is the primary purpose of a Scrum Master?",
    choices: [
      "To control and command the development team",
      "To facilitate the Scrum process and remove obstacles that block progress",
      "To write the application's source code",
      "To decide which features are in scope"
    ],
    answer: "To facilitate the Scrum process and remove obstacles that block progress",
    explanation: "The reviewer states the Scrum Master does not control the team but supports them, ensuring the Agile process is followed and removing obstacles.",
    role: "Scrum Master", difficulty: "easy"
  },
  {
    question: "A team cannot proceed because they lack access to a required system. The Scrum Master identifies the issue and contacts the responsible person. This illustrates which responsibility?",
    choices: [
      "Following up on team impediments and clearing obstacles",
      "Documenting user stories",
      "Managing the project budget",
      "Designing the database"
    ],
    answer: "Following up on team impediments and clearing obstacles",
    explanation: "This is the reviewer's own example of the Scrum Master removing an impediment so the team can keep working.",
    role: "Scrum Master", difficulty: "medium"
  },
  {
    question: "During which Scrum ceremony is completed work presented to stakeholders?",
    choices: [
      "Daily Scrum",
      "Sprint Planning",
      "Sprint Review",
      "Sprint Retrospective"
    ],
    answer: "Sprint Review",
    explanation: "The reviewer lists the Sprint Review as the meeting where completed work is presented.",
    role: "Scrum Master", difficulty: "medium"
  },
  {
    question: "Which statement correctly distinguishes the Scrum Master from the Project Manager?",
    choices: [
      "The Scrum Master facilitates the Agile process and protects the team from distractions, while the Project Manager manages budget, resources, and stakeholder reporting",
      "The Scrum Master controls the project budget while the PM removes team impediments",
      "Both roles perform identical functions in every methodology",
      "The Project Manager only exists in Scrum teams"
    ],
    answer: "The Scrum Master facilitates the Agile process and protects the team from distractions, while the Project Manager manages budget, resources, and stakeholder reporting",
    explanation: "The reviewer describes the Scrum Master as a facilitator and buffer for the team, distinct from the PM's control over budget, resources, and reporting.",
    role: "Scrum Master", difficulty: "hard"
  },

  // ---------------- DEVELOPER (general, 4) ----------------
  {
    question: "What is the main purpose of Developers in a software project?",
    choices: [
      "To decide the product vision",
      "To build the software solution by writing code and implementing features",
      "To manage the project schedule",
      "To design the visual interface only"
    ],
    answer: "To build the software solution by writing code and implementing features",
    explanation: "The reviewer states developers transform requirements and designs into working applications by writing code.",
    role: "Developer", difficulty: "easy"
  },
  {
    question: "A developer tells the team, 'I finished the registration feature, but I need help with the database connection.' Which responsibility does this represent?",
    choices: [
      "Estimating task duration",
      "Updating the status of the project to the Project Manager or Tech Lead",
      "Maintaining the product backlog",
      "Facilitating the daily scrum"
    ],
    answer: "Updating the status of the project to the Project Manager or Tech Lead",
    explanation: "This is the exact example the reviewer gives for the developer responsibility of reporting project status.",
    role: "Developer", difficulty: "medium"
  },
  {
    question: "A developer analyzes a payment feature and predicts it will take three days to complete. Which responsibility is this?",
    choices: [
      "Estimating the amount of time needed to deliver a task",
      "Defining the product backlog",
      "Reviewing code for architectural compliance",
      "Creating automated test scripts"
    ],
    answer: "Estimating the amount of time needed to deliver a task",
    explanation: "The reviewer uses this exact scenario as an example of developers estimating task duration.",
    role: "Developer", difficulty: "medium"
  },
  {
    question: "Which of the following is NOT a responsibility of Developers according to the reviewer?",
    choices: [
      "Developing the features laid out in the sprint",
      "Estimating the time needed to complete a task",
      "Deciding which features are included in the product's final scope",
      "Reporting project status to the Project Manager or Tech Lead"
    ],
    answer: "Deciding which features are included in the product's final scope",
    explanation: "Deciding the final scope belongs to the Product Owner, who has final authority over scope-related decisions, not developers.",
    role: "Developer", difficulty: "hard"
  },

  // ---------------- FRONT-END DEVELOPER (3) ----------------
  {
    question: "What does a Front-end Developer primarily focus on?",
    choices: [
      "Server-side business logic",
      "The view layer that users directly interact with",
      "The project budget",
      "Database schema design"
    ],
    answer: "The view layer that users directly interact with",
    explanation: "The reviewer defines the Front-end Developer as focusing on the view layer, the part users directly interact with.",
    role: "Front-end Developer", difficulty: "easy"
  },
  {
    question: "Which of the following tasks would most likely be assigned to a Front-end Developer?",
    choices: [
      "Creating buttons, menus, and page layouts that users interact with",
      "Processing payment transactions on the server",
      "Managing the product backlog",
      "Writing the database queries that save order information"
    ],
    answer: "Creating buttons, menus, and page layouts that users interact with",
    explanation: "The reviewer's example lists buttons, menus, web pages, forms, and user layouts as Front-end Developer work.",
    role: "Front-end Developer", difficulty: "medium"
  },
  {
    question: "In an online shopping system where the front-end shows the shopping cart while the back-end processes the order and saves customer data, which developer type handles both layers if only one developer is assigned to the entire feature?",
    choices: [
      "A Front-end Developer only",
      "A Back-end Developer only",
      "A Full-Stack Developer",
      "A QA Engineer"
    ],
    answer: "A Full-Stack Developer",
    explanation: "The reviewer defines the Full-Stack Developer as someone with broad skills who can work across multiple layers, including both front-end and back-end.",
    role: "Front-end Developer", difficulty: "hard"
  },

  // ---------------- BACK-END DEVELOPER (3) ----------------
  {
    question: "A Back-end Developer's work primarily involves which of the following?",
    choices: [
      "Designing button colors and layouts",
      "Business logic, databases, and server-side programming",
      "Writing user stories",
      "Facilitating Agile ceremonies"
    ],
    answer: "Business logic, databases, and server-side programming",
    explanation: "The reviewer states the Back-end Developer writes code for business logic and data layers, working with databases and server-side programming.",
    role: "Back-end Developer", difficulty: "easy"
  },
  {
    question: "In an online shopping system, which task would be handled by the Back-end Developer?",
    choices: [
      "Designing the shopping cart's visual appearance",
      "Processing orders and saving customer information",
      "Choosing the color scheme of the checkout button",
      "Writing marketing copy for the product page"
    ],
    answer: "Processing orders and saving customer information",
    explanation: "The reviewer's own example states the back-end processes orders and saves customer information, while the front-end shows the cart.",
    role: "Back-end Developer", difficulty: "medium"
  },
  {
    question: "A system needs a feature that both displays a form to the user and validates and stores the submitted data securely on the server. Which pairing of roles most directly divides this work?",
    choices: [
      "Front-end Developer for the form display, Back-end Developer for validation and storage",
      "UX Designer for storage, Tester for the form display",
      "Scrum Master for both tasks",
      "Business Analyst for both tasks"
    ],
    answer: "Front-end Developer for the form display, Back-end Developer for validation and storage",
    explanation: "This follows directly from the reviewer's definitions: Front-end handles the view layer users see, Back-end handles server-side logic and data.",
    role: "Back-end Developer", difficulty: "hard"
  },

  // ---------------- FULL-STACK DEVELOPER (3) ----------------
  {
    question: "What best characterizes a Full-Stack Developer?",
    choices: [
      "Specializes only in database administration",
      "Has broad knowledge that allows work across multiple layers of a system",
      "Focuses exclusively on visual design",
      "Manages only the project schedule"
    ],
    answer: "Has broad knowledge that allows work across multiple layers of a system",
    explanation: "The reviewer describes the Full-Stack Developer as not specialized in only one area, with a broad range of skills across layers.",
    role: "Full-Stack Developer", difficulty: "easy"
  },
  {
    question: "A single developer creates a website's design, writes its server-side logic, and connects it to the database. Which developer type does this best describe?",
    choices: [
      "Front-end Developer",
      "Back-end Developer",
      "Full-Stack Developer",
      "QA Engineer"
    ],
    answer: "Full-Stack Developer",
    explanation: "This is the reviewer's exact example of what a Full-Stack Developer can create: design, server logic, and database connection.",
    role: "Full-Stack Developer", difficulty: "medium"
  },
  {
    question: "Compared to a Front-end Developer and a Back-end Developer working separately, what distinguishes a Full-Stack Developer's contribution to a project?",
    choices: [
      "A Full-Stack Developer can work across both the interface and the server/database layers instead of specializing in only one",
      "A Full-Stack Developer only manages non-functional requirements",
      "A Full-Stack Developer replaces the need for a Project Manager",
      "A Full-Stack Developer is responsible solely for testing"
    ],
    answer: "A Full-Stack Developer can work across both the interface and the server/database layers instead of specializing in only one",
    explanation: "The reviewer explains the Full-Stack Developer's purpose is creating solutions across multiple parts of the system, unlike specialized Front-end or Back-end roles.",
    role: "Full-Stack Developer", difficulty: "hard"
  },

  // ---------------- QA TEAM (4) ----------------
  {
    question: "What is the main focus of the QA Team's work?",
    choices: [
      "Only inspecting the finished product for bugs",
      "Ensuring proper practices and standards are followed throughout the development process",
      "Writing the application's source code",
      "Deciding the product's final features"
    ],
    answer: "Ensuring proper practices and standards are followed throughout the development process",
    explanation: "The reviewer states the QA Team does not only check the finished product; they evaluate the processes used while creating the software.",
    role: "QA Team", difficulty: "easy"
  },
  {
    question: "A developer does not follow the company's coding standards. The QA Team records this issue for correction. Which responsibility does this represent?",
    choices: [
      "Identifying and documenting deviations in the use of standards and procedures",
      "Creating automated regression tools",
      "Maintaining the product backlog",
      "Designing the user interface"
    ],
    answer: "Identifying and documenting deviations in the use of standards and procedures",
    explanation: "This is the reviewer's exact example of the QA Team identifying and documenting a deviation from coding standards.",
    role: "QA Team", difficulty: "medium"
  },
  {
    question: "The QA Team reports that testing found repeated errors, allowing developers to make improvements. Which responsibility does this reflect?",
    choices: [
      "Providing feedback about quality assurance results to enable corrective action",
      "Estimating project cost",
      "Facilitating the daily scrum",
      "Defining non-functional requirements"
    ],
    answer: "Providing feedback about quality assurance results to enable corrective action",
    explanation: "The reviewer lists 'provide feedback about results of QA tasks to take corrective actions' as a key QA Team responsibility.",
    role: "QA Team", difficulty: "medium"
  },
  {
    question: "How does the QA Team's role differ from that of Testers?",
    choices: [
      "The QA Team evaluates whether development processes and standards are properly followed, while Testers execute test cases to find bugs in the actual product",
      "Testers manage the project budget while the QA Team writes code",
      "The QA Team only tests the finished product, never the process",
      "There is no meaningful difference between the two roles"
    ],
    answer: "The QA Team evaluates whether development processes and standards are properly followed, while Testers execute test cases to find bugs in the actual product",
    explanation: "The reviewer frames the QA Team's focus as process-level quality, while Testers create and execute test cases to detect bugs in the product itself.",
    role: "QA Team", difficulty: "hard"
  },

  // ---------------- QA LEAD (3) ----------------
  {
    question: "What is the primary responsibility of a QA Lead?",
    choices: [
      "Managing the QA team and maintaining good teamwork among members",
      "Writing production code for new features",
      "Designing the application's color scheme",
      "Creating the project's overall schedule"
    ],
    answer: "Managing the QA team and maintaining good teamwork among members",
    explanation: "The reviewer defines the QA Lead as responsible for managing the QA team and maintaining good teamwork.",
    role: "QA Lead", difficulty: "easy"
  },
  {
    question: "QA team members disagree about which testing procedure to follow. The QA Lead steps in to resolve the disagreement and improve the process. Which responsibility is this?",
    choices: [
      "Establishing proper relationships between QA team members and reducing conflict",
      "Creating automated testing scripts",
      "Defining the system's architecture",
      "Writing the product backlog"
    ],
    answer: "Establishing proper relationships between QA team members and reducing conflict",
    explanation: "This is the reviewer's own example of the QA Lead resolving a disagreement about testing procedures.",
    role: "QA Lead", difficulty: "medium"
  },
  {
    question: "What is the key difference between a QA Lead and a QA Engineer?",
    choices: [
      "The QA Lead manages the QA team and resolves conflicts, while the QA Engineer builds tools and scripts to automate quality verification",
      "The QA Engineer manages people while the QA Lead writes automation scripts",
      "Both roles are identical in every organization",
      "The QA Lead only performs manual testing while the QA Engineer designs interfaces"
    ],
    answer: "The QA Lead manages the QA team and resolves conflicts, while the QA Engineer builds tools and scripts to automate quality verification",
    explanation: "The reviewer separates these roles clearly: the QA Lead manages team relationships, while the QA Engineer prepares automation tools for quality checks.",
    role: "QA Lead", difficulty: "hard"
  },

  // ---------------- QA ENGINEER (3) ----------------
  {
    question: "What is the main purpose of a QA Engineer?",
    choices: [
      "To improve testing efficiency through automation tools",
      "To manage the QA team's schedule",
      "To decide the product's feature priorities",
      "To design the visual layout of the application"
    ],
    answer: "To improve testing efficiency through automation tools",
    explanation: "The reviewer states the QA Engineer's purpose is improving testing efficiency by using automation tools to verify software quality.",
    role: "QA Engineer", difficulty: "easy"
  },
  {
    question: "A QA Engineer builds a script that automatically checks whether the login feature works every time a new update is released. Which responsibility does this demonstrate?",
    choices: [
      "Creating automated testing tools to support quality verification",
      "Documenting interface design decisions",
      "Managing the project's stakeholders",
      "Maintaining the product backlog"
    ],
    answer: "Creating automated testing tools to support quality verification",
    explanation: "This is the reviewer's exact example of a QA Engineer's automated login-check script.",
    role: "QA Engineer", difficulty: "medium"
  },
  {
    question: "Both Testers and QA Engineers use automation in their work. What distinguishes the QA Engineer's use of automation from a Tester's?",
    choices: [
      "The QA Engineer prepares and builds the automation tools, while Testers primarily use those tools to facilitate regression testing tasks",
      "Testers build the automation infrastructure while QA Engineers only read reports",
      "There is no distinction; both perform identical automation tasks",
      "QA Engineers only test manually and never use automation"
    ],
    answer: "The QA Engineer prepares and builds the automation tools, while Testers primarily use those tools to facilitate regression testing tasks",
    explanation: "The reviewer describes the QA Engineer as preparing tools/systems for automation, while Testers use automation tools to facilitate regression testing.",
    role: "QA Engineer", difficulty: "hard"
  },

  // ---------------- UI DESIGNER (3) ----------------
  {
    question: "Which of the following best describes the focus of a UI Designer?",
    choices: [
      "Studying user behavior across competitor products",
      "Designing visual elements such as layout, colors, buttons, and screens",
      "Writing the backend business logic",
      "Managing the development budget"
    ],
    answer: "Designing visual elements such as layout, colors, buttons, and screens",
    explanation: "The reviewer defines the UI Designer as responsible for visual elements including layout, colors, graphics, buttons, and screens.",
    role: "UI Designer", difficulty: "easy"
  },
  {
    question: "A designer decides where buttons should be placed on a screen and what colors the application should use. Which role is being described?",
    choices: [
      "UX Designer",
      "UI Designer",
      "Business Analyst",
      "QA Lead"
    ],
    answer: "UI Designer",
    explanation: "This is the reviewer's exact example of a UI Designer's decisions about button placement and colors.",
    role: "UI Designer", difficulty: "medium"
  },
  {
    question: "How does a UI Designer's focus differ from a UX Designer's focus?",
    choices: [
      "The UI Designer focuses on the visual presentation layer, while the UX Designer focuses on the overall usability and experience of the user's journey",
      "The UX Designer designs button colors while the UI Designer studies competitor products",
      "Both roles are responsible for writing backend code",
      "There is no difference between UI and UX Designers"
    ],
    answer: "The UI Designer focuses on the visual presentation layer, while the UX Designer focuses on the overall usability and experience of the user's journey",
    explanation: "The reviewer separates the UI Designer's focus on presentation from the UX Designer's focus on usability, user behavior, and satisfaction.",
    role: "UI Designer", difficulty: "hard"
  },

  // ---------------- UX DESIGNER (3) ----------------
  {
    question: "What is the main focus of a UX Designer?",
    choices: [
      "The specific pixel layout of buttons",
      "Improving the overall experience users have while using an application",
      "Writing the server-side code",
      "Managing the QA team"
    ],
    answer: "Improving the overall experience users have while using an application",
    explanation: "The reviewer defines the UX Designer as focused on improving the overall experience users have while using an application.",
    role: "UX Designer", difficulty: "easy"
  },
  {
    question: "A UX Designer notices that many users abandon their shopping cart and redesigns the checkout process to make it simpler. Which responsibility does this reflect?",
    choices: [
      "Studying user behavior to improve usability and the user's journey",
      "Documenting the visual color palette",
      "Managing the project's timeline",
      "Writing automated regression tests"
    ],
    answer: "Studying user behavior to improve usability and the user's journey",
    explanation: "This is the reviewer's exact example of a UX Designer analyzing cart abandonment and improving the checkout process.",
    role: "UX Designer", difficulty: "medium"
  },
  {
    question: "Which statement accurately reflects a key difference in how UI and UX Designers approach their work?",
    choices: [
      "The UX Designer studies user behavior and considers competitor products to improve usability, while the UI Designer focuses on the visual appearance of the interface itself",
      "The UI Designer studies competitors while the UX Designer only chooses fonts",
      "Both roles perform identical research tasks",
      "UX Designers do not consider usability at all"
    ],
    answer: "The UX Designer studies user behavior and considers competitor products to improve usability, while the UI Designer focuses on the visual appearance of the interface itself",
    explanation: "The reviewer states the UX Designer studies user behavior and competitor products, while the UI Designer designs the presentation layer's visual elements.",
    role: "UX Designer", difficulty: "hard"
  },

  // ---------------- TESTER (4) ----------------
  {
    question: "What is the primary purpose of Testers in a software project?",
    choices: [
      "To decide which features are included in the product",
      "To ensure the software is reliable and functional by finding bugs before release",
      "To manage the project's budget",
      "To design the system's architecture"
    ],
    answer: "To ensure the software is reliable and functional by finding bugs before release",
    explanation: "The reviewer states testers help discover problems before the product is released, ensuring software is reliable and functional.",
    role: "Tester", difficulty: "easy"
  },
  {
    question: "For a login system, a tester creates cases for a correct password, an incorrect password, and an empty field. Which responsibility does this demonstrate?",
    choices: [
      "Understanding system requirements to create and review adequate test cases",
      "Maintaining the product backlog",
      "Defining non-functional requirements",
      "Facilitating Agile ceremonies"
    ],
    answer: "Understanding system requirements to create and review adequate test cases",
    explanation: "This is the reviewer's exact login-system example under the tester responsibility of creating adequate test cases.",
    role: "Tester", difficulty: "medium"
  },
  {
    question: "A requirement states that users should be able to upload files, but the tester discovers the system does not allow uploads. What should the tester do?",
    choices: [
      "Fix the code directly without informing anyone",
      "Alert functional consultants about the inconsistency between the specification and system behavior",
      "Ignore the issue since it is a minor feature",
      "Reassign the requirement to a different sprint"
    ],
    answer: "Alert functional consultants about the inconsistency between the specification and system behavior",
    explanation: "This is the reviewer's exact file-upload example of a tester alerting functional consultants about a specification inconsistency.",
    role: "Tester", difficulty: "medium"
  },
  {
    question: "After a software update, automated tests confirm that login, registration, and payment features still work correctly. Which testing concept and responsibility does this scenario represent?",
    choices: [
      "Regression testing using automation tools to verify existing features still function after changes",
      "Requirement analysis performed by the Business Analyst",
      "Sprint planning performed by the Scrum Master",
      "Backlog prioritization performed by the Product Owner"
    ],
    answer: "Regression testing using automation tools to verify existing features still function after changes",
    explanation: "The reviewer defines regression testing as checking whether new changes accidentally break existing features, aided by automation tools.",
    role: "Tester", difficulty: "hard"
  },

  // ---------------- COMPARE / ROLE IDENTIFICATION (3) ----------------
  {
    question: "Which role holds the final decision-making authority over scope-related decisions in a project?",
    choices: [
      "Business Analyst",
      "Product Owner",
      "Scrum Master",
      "Team Lead"
    ],
    answer: "Product Owner",
    explanation: "The reviewer states the Product Owner makes the final decision on all scope-related decisions.",
    role: "Compare", difficulty: "hard"
  },
  {
    question: "During which Agile ceremony does the team discuss what could be improved after completing a sprint, and who typically organizes it?",
    choices: [
      "Sprint Retrospective, organized by the Scrum Master",
      "Sprint Planning, organized by the Product Owner",
      "Daily Scrum, organized by the Project Manager",
      "Sprint Review, organized by the Business Analyst"
    ],
    answer: "Sprint Retrospective, organized by the Scrum Master",
    explanation: "The reviewer lists the Sprint Retrospective as the meeting for discussing improvements, and the Scrum Master leads and plans all Agile meetings.",
    role: "Compare", difficulty: "hard"
  },
  {
    question: "A company building a large e-commerce website needs someone to decide the programming languages, database design, and security practices that all developers must follow. Which role is responsible for these decisions?",
    choices: [
      "Software Architect",
      "Product Owner",
      "UX Designer",
      "QA Lead"
    ],
    answer: "Software Architect",
    explanation: "This is the reviewer's exact e-commerce example of the Software Architect's decisions about languages, database design, and security practices.",
    role: "Compare", difficulty: "hard"
  }
];

/* -------------------------------------------------------------------------
   2. STATE
   ------------------------------------------------------------------------- */
const STORAGE_KEY = "adppdev_quiz_state_v1";
const TOTAL_QUESTIONS = 20;
const TIME_LIMIT_SECONDS = 20 * 60;

let state = {
  questions: [],        // 20 selected questions, each with shuffled choices
  currentIndex: 0,       // 0..19
  answers: [],           // parallel array, null or chosen choice string
  timeRemaining: TIME_LIMIT_SECONDS,
  finished: false,
  timerId: null
};

/* -------------------------------------------------------------------------
   3. UTILITIES
   ------------------------------------------------------------------------- */
function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickRandomQuestions() {
  const pool = shuffleArray(QUESTION_BANK);
  const chosen = pool.slice(0, TOTAL_QUESTIONS);
  // Prepare each with shuffled choices, tracking the correct answer string.
  return chosen.map(q => ({
    question: q.question,
    role: q.role,
    difficulty: q.difficulty,
    explanation: q.explanation,
    correctAnswer: q.answer,
    choices: shuffleArray(q.choices)
  }));
}

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const s = Math.floor(totalSeconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function saveState() {
  if (state.finished) {
    localStorage.removeItem(STORAGE_KEY);
    return;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Could not save quiz progress:", e);
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.questions) || parsed.questions.length !== TOTAL_QUESTIONS) {
      return null;
    }
    return parsed;
  } catch (e) {
    return null;
  }
}

function clearState() {
  localStorage.removeItem(STORAGE_KEY);
}

/* -------------------------------------------------------------------------
   4. DOM REFERENCES
   ------------------------------------------------------------------------- */
const el = {
  quizScreen: document.getElementById("quiz-screen"),
  resultScreen: document.getElementById("result-screen"),

  progressFill: document.getElementById("progress-fill"),
  progressLabel: document.getElementById("progress-label"),
  questionCounter: document.getElementById("question-counter"),
  timerDisplay: document.getElementById("timer-display"),
  timerWrap: document.getElementById("timer-wrap"),

  questionCard: document.getElementById("question-card"),
  questionRole: document.getElementById("question-role"),
  questionText: document.getElementById("question-text"),
  choicesList: document.getElementById("choices-list"),

  btnPrev: document.getElementById("btn-prev"),
  btnNext: document.getElementById("btn-next"),
  btnFinish: document.getElementById("btn-finish"),

  scoreValue: document.getElementById("score-value"),
  scorePercent: document.getElementById("score-percent"),
  scoreMessage: document.getElementById("score-message"),
  reviewList: document.getElementById("review-list"),
  btnRetake: document.getElementById("btn-retake"),
  confettiCanvas: document.getElementById("confetti-canvas")
};

/* -------------------------------------------------------------------------
   5. INITIALIZATION
   ------------------------------------------------------------------------- */
function init() {
  const resumed = loadState();
  if (resumed) {
    state = resumed;
    state.timerId = null;
  } else {
    startNewQuiz();
  }
  renderQuestion();
  startTimer();
  attachEvents();
}

function startNewQuiz() {
  state = {
    questions: pickRandomQuestions(),
    currentIndex: 0,
    answers: new Array(TOTAL_QUESTIONS).fill(null),
    timeRemaining: TIME_LIMIT_SECONDS,
    finished: false,
    timerId: null
  };
  saveState();
}

/* -------------------------------------------------------------------------
   6. TIMER
   ------------------------------------------------------------------------- */
function startTimer() {
  clearInterval(state.timerId);
  state.timerId = setInterval(() => {
    state.timeRemaining--;
    if (state.timeRemaining <= 0) {
      state.timeRemaining = 0;
      updateTimerDisplay();
      clearInterval(state.timerId);
      finishQuiz();
      return;
    }
    updateTimerDisplay();
    if (state.timeRemaining % 5 === 0) saveState();
  }, 1000);
  updateTimerDisplay();
}

function updateTimerDisplay() {
  el.timerDisplay.textContent = formatTime(state.timeRemaining);
  el.timerWrap.classList.toggle("timer-critical", state.timeRemaining <= 60);
}

/* -------------------------------------------------------------------------
   7. RENDERING — QUESTION VIEW
   ------------------------------------------------------------------------- */
function renderQuestion() {
  const q = state.questions[state.currentIndex];
  const answeredCount = state.answers.filter(a => a !== null).length;

  // Progress
  el.progressLabel.textContent = `${answeredCount} / ${TOTAL_QUESTIONS} Answered`;
  el.questionCounter.textContent = `Question ${state.currentIndex + 1} of ${TOTAL_QUESTIONS}`;
  const pct = (answeredCount / TOTAL_QUESTIONS) * 100;
  el.progressFill.style.width = `${pct}%`;
  el.progressFill.parentElement.setAttribute("aria-valuenow", answeredCount);

  // Card fade animation
  el.questionCard.classList.remove("fade-in");
  void el.questionCard.offsetWidth; // reflow to restart animation
  el.questionCard.classList.add("fade-in");

  el.questionRole.textContent = q.role;
  el.questionText.textContent = q.question;

  el.choicesList.innerHTML = "";
  const letters = ["A", "B", "C", "D"];
  const selected = state.answers[state.currentIndex];

  q.choices.forEach((choice, i) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn ripple";
    btn.setAttribute("data-choice", choice);
    btn.setAttribute("aria-pressed", choice === selected ? "true" : "false");
    if (choice === selected) btn.classList.add("selected");

    const letterSpan = document.createElement("span");
    letterSpan.className = "choice-letter";
    letterSpan.textContent = letters[i];

    const textSpan = document.createElement("span");
    textSpan.className = "choice-text";
    textSpan.textContent = choice;

    btn.appendChild(letterSpan);
    btn.appendChild(textSpan);
    btn.addEventListener("click", (e) => selectChoice(choice, btn, e));
    li.appendChild(btn);
    el.choicesList.appendChild(li);
  });

  // Nav button states
  el.btnPrev.disabled = state.currentIndex === 0;
  el.btnNext.disabled = selected === null;
  const isLast = state.currentIndex === TOTAL_QUESTIONS - 1;
  el.btnNext.classList.toggle("hidden", isLast);
  el.btnFinish.classList.toggle("hidden", !isLast);
  el.btnFinish.disabled = selected === null;
}

function selectChoice(choice, buttonEl, evt) {
  state.answers[state.currentIndex] = choice;
  saveState();

  // Update visual state of all choice buttons
  el.choicesList.querySelectorAll(".choice-btn").forEach(b => {
    b.classList.remove("selected");
    b.setAttribute("aria-pressed", "false");
  });
  buttonEl.classList.add("selected");
  buttonEl.setAttribute("aria-pressed", "true");

  spawnRipple(buttonEl, evt);

  const answeredCount = state.answers.filter(a => a !== null).length;
  el.progressLabel.textContent = `${answeredCount} / ${TOTAL_QUESTIONS} Answered`;
  el.progressFill.style.width = `${(answeredCount / TOTAL_QUESTIONS) * 100}%`;

  const isLast = state.currentIndex === TOTAL_QUESTIONS - 1;
  el.btnNext.disabled = false;
  el.btnFinish.disabled = false;
}

function spawnRipple(buttonEl, evt) {
  const circle = document.createElement("span");
  circle.className = "ripple-effect";
  const rect = buttonEl.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = (evt && evt.clientX ? evt.clientX - rect.left : rect.width / 2) - size / 2;
  const y = (evt && evt.clientY ? evt.clientY - rect.top : rect.height / 2) - size / 2;
  circle.style.width = circle.style.height = `${size}px`;
  circle.style.left = `${x}px`;
  circle.style.top = `${y}px`;
  buttonEl.appendChild(circle);
  circle.addEventListener("animationend", () => circle.remove());
}

/* -------------------------------------------------------------------------
   8. NAVIGATION
   ------------------------------------------------------------------------- */
function goNext() {
  if (state.answers[state.currentIndex] === null) return;
  if (state.currentIndex < TOTAL_QUESTIONS - 1) {
    state.currentIndex++;
    saveState();
    renderQuestion();
  }
}

function goPrev() {
  if (state.currentIndex > 0) {
    state.currentIndex--;
    saveState();
    renderQuestion();
  }
}

/* -------------------------------------------------------------------------
   9. FINISH + SCORING
   ------------------------------------------------------------------------- */
function finishQuiz() {
  clearInterval(state.timerId);
  state.finished = true;

  let correctCount = 0;
  state.questions.forEach((q, i) => {
    if (state.answers[i] === q.correctAnswer) correctCount++;
  });
  const percent = Math.round((correctCount / TOTAL_QUESTIONS) * 100);

  clearState();
  renderResults(correctCount, percent);

  el.quizScreen.classList.add("hidden");
  el.resultScreen.classList.remove("hidden");
  el.resultScreen.classList.add("fade-in");

  if (percent >= 90) launchConfetti();
}

function performanceMessage(percent) {
  if (percent >= 90) return "Excellent";
  if (percent >= 75) return "Very Good";
  if (percent >= 60) return "Good";
  return "Needs Improvement";
}

function renderResults(correctCount, percent) {
  el.scoreValue.textContent = `${correctCount} / ${TOTAL_QUESTIONS}`;
  el.scorePercent.textContent = `${percent}%`;
  el.scoreMessage.textContent = performanceMessage(percent);
  el.scoreMessage.className = "score-message " + performanceMessage(percent).toLowerCase().replace(/\s+/g, "-");

  el.reviewList.innerHTML = "";
  const summary = document.createElement("p");
  summary.className = "review-summary";
  summary.setAttribute("role", "status");
  summary.textContent = `You answered ${correctCount} correctly out of ${TOTAL_QUESTIONS}.`;
  el.reviewList.appendChild(summary);

  state.questions.forEach((q, i) => {
    const userAnswer = state.answers[i];
    const isCorrect = userAnswer === q.correctAnswer;

    const card = document.createElement("article");
    card.className = "review-card " + (isCorrect ? "review-correct" : "review-incorrect");

    const heading = document.createElement("h3");
    heading.className = "review-question";
    heading.textContent = `${i + 1}. ${q.question}`;
    card.appendChild(heading);

    const roleTag = document.createElement("span");
    roleTag.className = "review-role-tag";
    roleTag.textContent = q.role;
    card.appendChild(roleTag);

    const choicesWrap = document.createElement("ul");
    choicesWrap.className = "review-choices";
    q.choices.forEach(choice => {
      const item = document.createElement("li");
      let cls = "review-choice";
      if (choice === q.correctAnswer) cls += " is-correct";
      if (choice === userAnswer && !isCorrect) cls += " is-incorrect";
      if (choice === userAnswer && isCorrect) cls += " is-correct is-user";
      item.className = cls;
      item.textContent = choice;
      choicesWrap.appendChild(item);
    });
    card.appendChild(choicesWrap);

    const answerLine = document.createElement("p");
    answerLine.className = "review-answer-line";
    answerLine.innerHTML = `<strong>Your answer:</strong> ${userAnswer ? userAnswer : "(No answer selected)"}<br><strong>Correct answer:</strong> ${q.correctAnswer}`;
    card.appendChild(answerLine);

    const explanation = document.createElement("p");
    explanation.className = "review-explanation";
    explanation.textContent = q.explanation;
    card.appendChild(explanation);

    el.reviewList.appendChild(card);
  });
}

function retakeQuiz() {
  el.resultScreen.classList.add("hidden");
  el.quizScreen.classList.remove("hidden");
  startNewQuiz();
  renderQuestion();
  startTimer();
}

/* -------------------------------------------------------------------------
   10. CONFETTI (score >= 90%)
   ------------------------------------------------------------------------- */
function launchConfetti() {
  const canvas = el.confettiCanvas;
  canvas.classList.remove("hidden");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = [];
  const count = 140;
  for (let i = 0; i < count; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.5,
      w: 6 + Math.random() * 6,
      h: 8 + Math.random() * 10,
      speed: 2 + Math.random() * 3,
      drift: -1.5 + Math.random() * 3,
      rotation: Math.random() * 360,
      spin: -6 + Math.random() * 12,
      shade: Math.random() > 0.5 ? "#ffffff" : "#000000",
      opacity: 0.7 + Math.random() * 0.3
    });
  }

  let frame = 0;
  const maxFrames = 260;

  function draw() {
    frame++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.y += p.speed;
      p.x += p.drift;
      p.rotation += p.spin;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.shade;
      ctx.strokeStyle = p.shade === "#ffffff" ? "#000000" : "#ffffff";
      ctx.lineWidth = 1;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (frame < maxFrames) {
      requestAnimationFrame(draw);
    } else {
      canvas.classList.add("hidden");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(draw);
}

/* -------------------------------------------------------------------------
   11. EVENTS (buttons + keyboard)
   ------------------------------------------------------------------------- */
function attachEvents() {
  el.btnNext.addEventListener("click", goNext);
  el.btnPrev.addEventListener("click", goPrev);
  el.btnFinish.addEventListener("click", finishQuiz);
  el.btnRetake.addEventListener("click", retakeQuiz);

  document.addEventListener("keydown", (e) => {
    if (!el.quizScreen.classList.contains("hidden")) {
      if (e.key === "ArrowRight" || e.key === "Enter") {
        e.preventDefault();
        if (state.currentIndex === TOTAL_QUESTIONS - 1) {
          if (state.answers[state.currentIndex] !== null) finishQuiz();
        } else {
          goNext();
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (["1", "2", "3", "4"].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        const buttons = el.choicesList.querySelectorAll(".choice-btn");
        if (buttons[idx]) buttons[idx].click();
      }
    }
  });

  window.addEventListener("beforeunload", () => {
    if (!state.finished) saveState();
  });
}

/* -------------------------------------------------------------------------
   12. GO
   ------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", init);
