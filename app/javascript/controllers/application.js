// app/javascript/controllers/application.js
import { Application } from "@hotwired/stimulus"

const application = Application.start()

// Optional, turn on/off debug logging
application.debug = false
window.Stimulus = application

export { application }
