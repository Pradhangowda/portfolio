import { useEffect, useRef } from 'react'
import './AboutMe.css'

function AboutMe() {
  const educationRef = useRef(null)
  const experienceRef = useRef(null)
  const contentRef = useRef(null)
  const timelineSectionRef = useRef(null)

  useEffect(() => {
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate')
        } else {
          entry.target.classList.remove('animate')
        }
      })
    }, observerOptions)

    if (contentRef.current) observer.observe(contentRef.current)
    if (timelineSectionRef.current) observer.observe(timelineSectionRef.current)
    if (educationRef.current) observer.observe(educationRef.current)
    if (experienceRef.current) observer.observe(experienceRef.current)

    // Keep the timeline line and moving dot aligned with the last item's ring,
    // regardless of text wrapping or viewport size.
    const updateTimelineAlignment = () => {
      [educationRef.current, experienceRef.current].forEach((timeline) => {
        if (!timeline) return
        const items = timeline.querySelectorAll('.simple-timeline-item')
        const lastItem = items[items.length - 1]
        if (!lastItem) return
        timeline.style.setProperty('--line-height', `${lastItem.offsetTop}px`)
        timeline.style.setProperty('--dot-end', `${lastItem.offsetTop + 4}px`)
      })
    }

    updateTimelineAlignment()
    window.addEventListener('resize', updateTimelineAlignment)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateTimelineAlignment)
    }
  }, [])
  const education = [
    {
      id: 1,
      institution: 'Sri Vani Education Centre School',
      degree: 'Class X (CBSE-Board)',
      year: '2019-2020'
    },
    {
      id: 2,
      institution: 'ASC PU College',
      degree: 'Class XII (State-Board)',
      year: '2021-2022'
    },
    {
      id: 3,
      institution: 'PES University',
      degree: 'B TECH - Electronics and Communication Engineering',
      year: '2022-2026'
    },
    {
      id: 4,
      institution: 'RV University',
      degree: 'MBA - Master of Business Administration',
      year: '2026 - Present'
    }
  ]

  const experience = [
    {
      id: 1,
      role: 'Hackathon Participant',
      company: 'HealthHack, HackEZEE, RoboFest 2.0',
      year: '2022-2024'
    },
    {
      id: 2,
      role: 'Intern',
      company: 'Bharat Electronics Limited (BEL) - Export Manufacturing SBU',
      year: 'June - July 2025'
    },
    {
      id: 3,
      role: 'Intern',
      company: 'Inventech Info Solutions - Frontend Developer',
      year: 'Jan - April 2026'
    }
  ]

  return (
    <section id="about" className="about">
      <div className="about-container">
        <h2 className="about-title">About Me</h2>
        <div ref={contentRef} className="about-content">
          <p className="about-text">
            I am an MBA student at RV University with a background in Electronics and 
            Communication Engineering from PES University. I have a strong interest in 
            technology, business, and practical problem-solving.
          </p>
          <p className="about-text">
            I have hands-on experience in website development using React, HTML, CSS, and 
            JavaScript through my internship at Inventech. I have also completed an internship 
            at Bharat Electronics Limited (BEL), gaining exposure to manufacturing processes 
            and quality testing. Along with this, I have worked on projects involving 
            FPGA-based security systems, robotic mechanisms, drones, and automation.
          </p>
          <p className="about-text">
            My journey has been driven by curiosity and continuous learning. I enjoy exploring 
            new technologies, participating in hackathons, working with teams, and developing 
            practical solutions to real-world challenges.
          </p>
        </div>

        {/* Education and Experience Section */}
        <div ref={timelineSectionRef} className="timeline-section">
          {/* Education */}
          <div className="timeline-column">
            <h3 className="timeline-title">Education</h3>
            <div ref={educationRef} className="simple-timeline">
              {education.map((edu) => (
                <div key={edu.id} className="simple-timeline-item">
                  <span className="simple-year">{edu.year}</span>
                  <h4 className="simple-institution">{edu.institution}</h4>
                  <p className="simple-degree">{edu.degree}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="timeline-column">
            <h3 className="timeline-title">Experience</h3>
            <div ref={experienceRef} className="simple-timeline">
              {experience.map((exp) => (
                <div key={exp.id} className="simple-timeline-item">
                  <span className="simple-year">{exp.year}</span>
                  <h4 className="simple-institution">{exp.role}</h4>
                  <p className="simple-degree">{exp.company}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutMe
