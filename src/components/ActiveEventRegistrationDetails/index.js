import './index.css'

const ActiveEventRegistrationDetails = props => {
  const {activeRegistrationStatus} = props

  const renderNoActiveView = () => (
    <div className="details-container">
      <p className="no-active-event-description">
        Click on an event, to view its registration details
      </p>
    </div>
  )

  const renderYetToRegisterView = () => (
    <div className="details-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-register-img.png"
        alt="yet to register"
        className="details-image"
      />

      <p className="description">
        A live performance brings so much to your relationship with dance
      </p>

      <button type="button" className="register-button">
        Register Here
      </button>
    </div>
  )

  const renderRegisteredView = () => (
    <div className="details-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-regestered-img.png"
        alt="registered"
        className="details-image"
      />

      <h1 className="registered-heading">
        You have already registered for the event
      </h1>
    </div>
  )

  const renderRegistrationsClosedView = () => (
    <div className="details-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-registrations-closed-img.png"
        alt="registrations closed"
        className="details-image"
      />

      <h1 className="closed-heading">Registrations Are Closed Now!</h1>

      <p className="description">
        Stay tuned. We will reopen the registrations soon!
      </p>
    </div>
  )

  const renderActiveView = () => {
    switch (activeRegistrationStatus) {
      case 'YET_TO_REGISTER':
        return renderYetToRegisterView()

      case 'REGISTERED':
        return renderRegisteredView()

      case 'REGISTRATIONS_CLOSED':
        return renderRegistrationsClosedView()

      default:
        return renderNoActiveView()
    }
  }

  return <div className="active-event-container">{renderActiveView()}</div>
}

export default ActiveEventRegistrationDetails
