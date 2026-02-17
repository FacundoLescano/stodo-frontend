import TopicCard from './TopicCard'
import './TopicList.css'

export default function TopicList({ topic }) {
  if (!topic || !topic.parts || topic.parts.length === 0) return null

  return (
    <div className="topic-list">
      <h2 className="topic-list-title">{topic.prompt}</h2>
      <div className="topic-list-grid">
        {topic.parts.map((part, index) => (
          <TopicCard key={index} title={part.title} content={part.content} />
        ))}
      </div>
    </div>
  )
}
