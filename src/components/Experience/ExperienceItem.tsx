
type Props = {
  experience: {
    id: number,
    company: string,
    location: string,
    jobTitle: string,
    duration: string,
    bulletPoints: Array<any>
  }
}

const ExperienceItem = ({ experience }: Props) => {
  return (
    <div className='experience-item'>
      <div className='experience-header'>
        <h3>{experience.company}</h3>
        <p className="experience-overview">{ experience.jobTitle } | { experience.location } | { experience.duration }</p>
      </div>
      <ul>
        {
          experience.bulletPoints.map((bulletPoint) => (
          <li
            key={`bp-${(bulletPoint.id)}`}
          >
            {bulletPoint.description}
          </li>)
          )
        }
      </ul>
    </div>
  )
}

export default ExperienceItem