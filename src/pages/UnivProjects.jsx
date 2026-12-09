import ProjectCard from '../components/ProjectCard'
import projectsData from '../data/univ-projects.json'
import { useTranslation } from '../hooks/useTranslation'

function UnivProjects() {

    const { t } = useTranslation()
    return (
        <>
            <h2>{t('univ-projects.title')}</h2>
            <p>{t('univ-projects.text')}</p>
            <div className="projects-grid">
                {projectsData.map((project) => (
                    <ProjectCard
                        key={project.id}
                        title={project.title}
                        description={project.description}
                        image={project.image}
                        url={project.url}
                        year={project.year}
                        tags={project.tags}
                    />
                ))}
            </div>
        </>
    )
}

export default UnivProjects