import Chip from '../../components/ui/Chip'
import SafeImage from '../../components/ui/SafeImage'

const isValidUrl = (url) => typeof url === 'string' && url.trim() !== '' && url.trim() !== '#'

export default function ProjectCard({ project, index, style }) {
  const initialRotate = index % 2 === 0 ? -3 : 3
  const liveUrl = project.link
  const githubUrl = project.githubUrl || project.github_url
  const hasLive = isValidUrl(liveUrl)
  const hasGithub = isValidUrl(githubUrl)

  return (
    <article
      data-hover
      style={{ transform: `rotate(${initialRotate}deg)` }}
      className={`p-card flex h-[calc(100svh-15rem)] max-h-[640px] min-h-[300px] w-[85vw] max-w-[640px] shrink-0 flex-col overflow-hidden rounded-3xl sm:w-[60vw] md:h-[calc(100svh-17rem)] lg:w-[38vw] ${style}`}
    >
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <SafeImage
          src={project.image || project.image_url || `/images/project-${(index % 5) + 1}.png`}
          alt={project.title}
          className="h-full w-full transition-transform duration-700 hover:scale-105"
        />
        <span className="absolute left-4 top-3 font-mono text-4xl font-bold text-white sm:text-5xl mix-blend-difference">
          0{index + 1}
        </span>
      </div>
      <div className="p-5 sm:p-6 lg:p-8">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-bold sm:text-2xl lg:text-3xl">{project.title}</h3>
          {project.year && <span className="font-mono text-sm">{project.year}</span>}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {(project.tags || []).map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
          {(hasGithub || hasLive) && (
            <div className="ml-auto flex items-center gap-3">
              {hasGithub && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-sm font-bold underline underline-offset-4 hover:opacity-75 transition-opacity"
                >
                  GitHub ↗
                </a>
              )}
              {hasLive && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-sm font-bold underline underline-offset-4 hover:opacity-75 transition-opacity"
                >
                  Live ↗
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
