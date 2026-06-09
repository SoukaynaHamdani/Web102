// A single food truck card. All data comes in through props.
function TruckCard({ name, cuisine, emoji, description, location, rating, menuUrl }) {
  return (
    <article className="card">
      <div className="card-image">
        <span className="card-emoji" role="img" aria-label={cuisine}>
          {emoji}
        </span>
        <span className="card-rating">⭐ {rating}</span>
      </div>

      <div className="card-body">
        <h2 className="card-name">{name}</h2>
        <p className="card-cuisine">{cuisine}</p>
        <p className="card-description">{description}</p>
        <p className="card-location">📍 {location}</p>

        <a
          className="card-button"
          href={menuUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Menu
        </a>
      </div>
    </article>
  )
}

export default TruckCard
