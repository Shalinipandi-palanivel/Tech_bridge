import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import "../Stylesheets/Exploremore.css";

const Exploremore = () => {
 

  const [openIndex, setOpenIndex] = useState(null);

  const items = [
    {
      title: "Self-Paced Hybrid Learning Model",
      content: [
        "No fixed class timings – you can learn whenever you want and wherever you want.",
        "It is mandatory to be present in the office for 2 days each week.",
        "Learners move through structured content (links, videos, readings, exercises, projects) at their own speed.",
        "Learn online at your own pace while still benefiting from in-person sessions.",
      ],
    },
    {
      title: "Mentorship Support",
      content: [
        "Each learner is assigned a mentor (experienced professional, or guide).",
        "Mentors help with doubts, give personalized feedback, track progress, and provide career/skill guidance.",
        "Models include regular group discussions, and progress check-ins.",
      ],
    },
    {
      title: "Activities and Evaluation",
      content: [
        "Regular Task Assignments - Trainees will receive daily and weekly tasks aimed at strengthening both technical expertise and soft skills such as communication, teamwork, and problem-solving.",
        "These tasks are designed to create consistency and steady progress, ensuring trainees build a strong foundation before moving to advanced work.",
        "Build scalable UIs with React.",
        "Mini Projects - After completing the basic concepts, trainees will engage in mini projects that simulate real-world industry scenarios.",
      ],
    },
    {
      title: "Evaluation System",
      content: [
        "Performance will be tracked using a transparent marking system that evaluates multiple areas of growth on weekly basis",
        "Task Completion Marks → Based on accuracy, timeliness, and effort in finishing assigned tasks.",
        "Mini Project Marks → Judged on creativity, functionality, teamwork, and clarity of presentation.",
        "Discipline Marks → Attendance, punctuality, behavior, dress code, communication, and workplace ethics will all be measured.",
        "Internal Interviews/Reviews → Conducted after each training phase to test depth of understanding and readiness for next-level tasks.",
      ],
    },
    {
      title: "Domain Selection and Change Policy",
      content: [
        "During the first 6 months of training, trainees will get the chance to explore multiple domains such as UI/UX, Cloud, Android, Data Science, etc. through trial sessions.",
        "Based on these sessions, mentors will evaluate the trainee’s strengths, aptitude, and interest before finalizing the domain.",
        "If a trainee feels the need to change domain, it must be done within the first 6 months.",
        "Best practice: Making the switch within the first 3 months is strongly recommended, as it minimizes disruption and ensures enough time to gain depth in the new domain.",
        "Any domain change will include a formal evaluation and review by mentors to confirm that the new choice aligns with the trainee’s skills and long-term career growth.",
      ],
    },
    {
      title: "Daily End of Day (EOD) Updates",
      content: [
        "Each trainee must submit a short report at the end of the day, covering: Tasks completed, Challenges faced, Learnings achieved.",
        "These reports help mentors monitor consistency, provide timely guidance, and address potential issues early.",
      ],
    },
    {
      title: "Facilities & Inclusions",
      content: [
        "Access to Learning Materials - Comprehensive study resources covering fundamentals to advanced concepts.",
        "Structured documentation, presentations, and curated reference content.",
        "Regularly updated to stay relevant with current industry standards.",
      ],
    },
    {
      title: "Trainer Guidance",
      content: [
        "Direct mentorship from experienced trainers.",
        "Daily sessions for clearing doubts, and assigning tasks.",
        "One-on-one feedback sessions to track progress.",
      ],
    },
    {
      title: "Practice Lab Environment",
      content: [
        "Dedicated workspace with required tools, servers, and software setup.",
        "Hands-on practice encouraged through coding, debugging, and problem-solving.",
        "Safe environment to experiment with real-world scenarios without risk to live projects.",
      ],
    },
    {
      title: "Batch and Mode of Training",
      content: [
        "Training in Batches → Training will be conducted in organized batches to ensure personalized attention, peer-to-peer learning, and smooth management.",
        "Each batch will have a maximum of 10 trainees, allowing mentors to effectively monitor individual progress and provide focused guidance.",
        "Hybrid Training Mode → The program will follow a hybrid system, blending both online sessions and in-office project guidance.",
        "Compulsory Office Attendance → Every trainee must attend the office at least 2 days per week, dedicated to group projects, peer interaction, and direct mentoring.",
      ],
    },
    {
      title: "Rules and Discipline",
      content: [
        "Weekly Evaluation → Trainee performance will be assessed weekly based on assignments, project contributions, and participation.",
        "Daily End-of-Day (EOD) Updates → Builds accountability and reporting habits.",
        "Strict Attendance & Discipline Monitoring → Repeated late arrivals or absences impact evaluations.",
        "Continuous Feedback Sessions → Trainers provide regular constructive criticism for growth.",
      ],
    },
    {
      title: "Communication Policy",
      content: [
        "Official Communication Platforms → All communications will be via Microsoft Teams, Zoho People, or Zoho Cliq.",
        "Response Time → Trainees must respond promptly during working hours; delays will be considered a breach of discipline.",
      ],
    },
    {
      title: "Work Hours",
      content: [
        "Standard Timings → Training and employment work hours will be 10:00 AM – 5:30 PM, with breaks as per company policy.",
        "Punctuality → Late arrivals and early departures without valid reasons will affect evaluations.",
      ],
    },
    {
      title: "Leave Policy",
      content: [
        "Standard Leave Allowance → 1 leave per month (excluding emergencies).",
        "Any leave must be pre-approved by mentor/trainer.",
        "Exceeding the limit results in deduction of marks and may affect final certification and employment confirmation.",
      ],
    },
    {
      title: "Bond / Agreement",
      content: [
        "Discipline Commitment → The trainee must maintain discipline, punctuality, and professional behavior.",
        "Minimum Commitment Period → Completion of 6-month training + 1-year employment is mandatory.",
        "Early Exit Consequences → No refunds, only partial certificates, and no full certification unless agreement is honored.",
      ],
    },
  ];

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="techstack-bg text-light pb-5 ">
      <div className="accordion-list container min-vh-100 mb-5 pb-5">
        <div className="pt-5">
          <h1 className="fw-bold mb-5" style={{ fontSize: "3rem" }}>
            Tech Bridge's{" "}
            <span className="text-accent">6 Month Training + 1 Year</span> Job
            Guaranteed Program
          </h1>
        </div>
        <div>
          <div>
            <h2 className="my-4 text-center">
              Learn whenever you want and wherever you want
            </h2>
          </div>
        </div>
        {items.map((item, index) => (
          <div key={index} className="accordion-item border-bottom py-4">
            {/* Header */}
            <div
              className="d-flex justify-content-between align-items-center"
              onClick={() => toggleItem(index)}
              style={{ cursor: "pointer" }}
            >
              <h5 className="mb-0 text-accent">{item.title}</h5>
              {openIndex === index ? <FaChevronUp /> : <FaChevronDown />}
            </div>

            {/* Content */}
            {openIndex === index && (
              <ul className="mt-2 text-light">
                {item.content.map((point, i) => (
                  <li className="py-2" key={i}>
                    {point}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Exploremore;
