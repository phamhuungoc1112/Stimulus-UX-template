import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["skeleton", "data", "refreshButton"]
  static values = { autoLoad: Boolean }

  connect() {
    if (this.autoLoadValue) {
      this.fetchData()
    }
  }

  fetchData() {
    // Show skeleton, hide data
    this.skeletonTarget.classList.remove("hidden")
    this.dataTarget.classList.add("hidden")
    this.dataTarget.innerHTML = ""
    
    // Disable refresh button
    if (this.hasRefreshButtonTarget) {
      this.refreshButtonTarget.disabled = true
    }

    fetch("/demos/fetch_data")
      .then(response => response.json())
      .then(data => {
        // Hide skeleton
        this.skeletonTarget.classList.add("hidden")
        
        // Show data with animation
        this.dataTarget.innerHTML = this.renderUsers(data.users)
        this.dataTarget.classList.remove("hidden")
        this.dataTarget.classList.add("animate-fadeIn")
      })
      .catch(error => {
        this.skeletonTarget.classList.add("hidden")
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
      <div class="border border-gray-200 rounded-lg p-4 hover:border-purple-300 transition-colors">
        <div class="flex items-center space-x-3">
          <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
            <span class="text-purple-600 font-bold text-lg">${user.name.charAt(0)}</span>
          </div>
          <div class="flex-1">
            <h3 class="font-semibold text-gray-900">${user.name}</h3>
            <p class="text-sm text-gray-600">${user.email}</p>
            <span class="inline-block mt-1 px-2 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-800">
              ${user.role}
            </span>
          </div>
        </div>
      </div>
    `).join("")
  }
}

