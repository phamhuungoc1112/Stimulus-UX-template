import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["spinner", "data", "refreshButton"]
  static values = { autoLoad: Boolean }

  connect() {
    if (this.autoLoadValue) {
      this.fetchData()
    }
  }

  fetchData() {
    // Show spinner, hide data
    this.spinnerTarget.classList.remove("hidden")
    this.dataTarget.classList.add("hidden")
    this.dataTarget.innerHTML = ""
    
    // Disable refresh button
    if (this.hasRefreshButtonTarget) {
      this.refreshButtonTarget.disabled = true
    }

    fetch("/demos/fetch_data")
      .then(response => response.json())
      .then(data => {
        // Hide spinner
        this.spinnerTarget.classList.add("hidden")
        
        // Show data with animation
        this.dataTarget.innerHTML = this.renderUsers(data.users)
        this.dataTarget.classList.remove("hidden")
        this.dataTarget.classList.add("animate-fadeIn")
      })
      .catch(error => {
        this.spinnerTarget.classList.add("hidden")
        this.dataTarget.innerHTML = `
          <div class="text-center text-red-600 py-8">
            <p>Error loading data. Please try again.</p>
          </div>
        `
        this.dataTarget.classList.remove("hidden")
      })
      .finally(() => {
        if (this.hasRefreshButtonTarget) {
          this.refreshButtonTarget.disabled = false
        }
      })
  }

  renderUsers(users) {
    return users.map(user => `
      <div class="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
        <div class="flex items-center space-x-3">
          <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <span class="text-blue-600 font-bold text-lg">${user.name.charAt(0)}</span>
          </div>
          <div class="flex-1">
            <h3 class="font-semibold text-gray-900">${user.name}</h3>
            <p class="text-sm text-gray-600">${user.email}</p>
            <span class="inline-block mt-1 px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">
              ${user.role}
            </span>
          </div>
        </div>
      </div>
    `).join("")
  }
}

