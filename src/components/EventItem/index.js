import './index.css'

const EventItem = props => {
  const {eventDetails, updateActiveEvent} = props
  const {imageUrl, name, location, registrationStatus} = eventDetails

  const onClickEvent = () => {
    updateActiveEvent(registrationStatus)
  }

  return (
    <li className="event-item">
      <button type="button" className="event-button" onClick={onClickEvent}>
        <img src={imageUrl} alt={name} className="event-image" />
      </button>

      <h1 className="event-name">{name}</h1>
      <p className="event-location">{location}</p>
    </li>
  )
}

export default EventItem
