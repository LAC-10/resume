import React from 'react'
import './App.css'
import profileImg from './assets/profile.jfif'

// Small reusable JobEntry component for experience list
function JobEntry({ start, end, title, company, bullets = [] }) {
  return (
    <div className="job-entry">
      <div className="job-date">
        <div className="job-range">{start}</div>
        <div className="job-range">{end}</div>
      </div>
      <div className="job-body">
        <h4 className="job-title">{title}</h4>
        <div className="job-company">{company}</div>
        <ul>
          {bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Header({ name, photoSrc }) {
  return (
    <div className="sidebar">
      <div className="photo-wrap">
        <img className="photo" src={photoSrc} alt="Profile" />
      </div>
      <h1 className="name">{name.split(' ')[0]}<br />{name.split(' ').slice(1).join(' ')}</h1>
      <div className="contact">
        <h3>Contact</h3>
        <p className="contact-item"><strong>Address</strong><br />San Juan, City of San Fernando<br />Pampanga</p>
        <p className="contact-item"><strong>Phone</strong><br />09673860071</p>
        <p className="contact-item"><strong>E-mail</strong><br />ljaycanlas2003@gmail.com</p>
      </div>
      <div className="skills">
        <h3>Skills</h3>
        <ul>
          <li>Basic programming and problem-solving abilities</li>
          <li>Understanding of software development concepts</li>
          <li>Familiarity with game development principles</li>
          <li>Strong interest in gaming and interactive media</li>
          <li>Good communication and teamwork skills</li>
          <li>Active learner with creative mindset</li>
        </ul>
      </div>
    </div>
  )
}

function Profile({ children }) {
  return (
    <section className="profile">
      <p>{children}</p>
    </section>
  )
}

function Education({ items = [] }) {
  return (
    <section className="education">
      <h2>Education</h2>
      {items.map((e, i) => (
        <div key={i} className="edu-item">
          <h4>{e.degree}</h4>
          <div className="edu-school">{e.school}</div>
          <div className="edu-desc">{e.description}</div>
        </div>
      ))}
    </section>
  )
}

function Experience({ jobs = [] }) {
  return (
    <section className="experience">
      <h2>Experience</h2>
      {jobs.map((j, i) => (
        <JobEntry key={i} {...j} />
      ))}
    </section>
  )
}

export default function App() {
  // Use profile image from src/assets (profile.jfif)
  const photoSrc = profileImg

  const education = [
    {
      degree: 'Bachelor of Science in Information Technology',
      school: 'University of the Assumption, San Fernando, Pampanga',
      description: 'Third year student focusing on software development and programming fundamentals.'
    },
    {
      degree: 'Senior High School',
      school: 'University of the Assumption, San Fernando, Pampanga',
      description: '2020 - 2022'
    },
    {
      degree: 'Junior High School',
      school: 'University of the Assumption, San Fernando, Pampanga',
      description: '2016 - 2020'
    }
  ]

  const jobs = [
    {
      start: '2022 -',
      end: 'Present',
      title: 'Bachelor of Science in Information Technology Student',
      company: 'University of the Assumption',
      bullets: [
        'Developing foundational programming skills through coursework and projects',
        'Learning software development principles and practices',
        'Participating in team projects and collaborative coding exercises'
      ]
    },
    {
      start: '2020 -',
      end: '2022',
      title: 'Senior High School Student',
      company: 'University of the Assumption',
      bullets: [
        'Completed academic preparation for college-level IT studies',
        'Developed interest in programming and technology',
        'Participated in basic computer science activities'
      ]
    }
  ]

  const profileText =
    'Third-year Bachelor of Science in Information Technology (BSIT) student at University of the Assumption with a passion for game development and software engineering. Enthusiastic about creating interactive experiences and developing gaming applications. Combines academic learning with personal interests in video games, movies, and fitness to build a well-rounded skill set for future game development career.'

  return (
    <div className="resume-root">
      <div className="resume">
        <Header name="Ljay Canlas" photoSrc={photoSrc} />

        <main className="main">
          <Profile>{profileText}</Profile>

          <Education items={education} />

          <Experience jobs={jobs} />
        </main>
      </div>
    </div>
  )
}
