import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = [
    "startButton", "buttonText", "toastContainer", 
    "statusContainer", "completedContainer",
    "jobId", "progressBar", "progressPercent", "statusMessage"
  ]

  startJob() {
    // Disable button
    this.startButtonTarget.disabled = true
    this.buttonTextTarget.textContent = "Starting..."
    
    // Start the job
    fetch("/demos/start_job", {
      method: "POST",
      headers: {
        "X-CSRF-Token": document.querySelector("[name='csrf-token']").content,
        "Content-Type": "application/json"
      }
    })
    .then(response => response.json())
    .then(data => {
      this.jobId = data.job_id
      this.jobIdTarget.textContent = this.jobId
      
      // Show toast notification
      this.showToast("success", "Job Started!", data.message)
      
      // Show status container
      this.statusContainerTarget.classList.remove("hidden")
      this.completedContainerTarget.classList.add("hidden")
      
      // Start polling
      this.startPolling()
    })
    .catch(error => {
      this.showToast("error", "Error", "Failed to start job. Please try again.")
      this.startButtonTarget.disabled = false
      this.buttonTextTarget.textContent = "Start Background Job"
    })
  }

  startPolling() {
    this.pollingInterval = setInterval(() => {
      fetch(`/demos/job_status/${this.jobId}`)
        .then(response => response.json())
        .then(data => {
          // Update progress
          this.progressBarTarget.style.width = `${data.progress}%`
          this.progressPercentTarget.textContent = `${data.progress}%`
          
          // Update status message
          if (data.progress < 30) {
            this.statusMessageTarget.textContent = "Initializing..."
          } else if (data.progress < 60) {
            this.statusMessageTarget.textContent = "Processing data..."
          } else if (data.progress < 90) {
            this.statusMessageTarget.textContent = "Finalizing..."
          } else if (data.progress < 100) {
            this.statusMessageTarget.textContent = "Almost done..."
          }
          
          // Check if completed
          if (data.status === "completed") {
            this.completeJob()
          }
        })
        .catch(error => {
          console.error("Polling error:", error)
        })
    }, 2000) // Poll every 2 seconds
  }

  completeJob() {
    // Stop polling
    clearInterval(this.pollingInterval)
    
    // Hide status, show completed
    this.statusContainerTarget.classList.add("hidden")
    this.completedContainerTarget.classList.remove("hidden")
    this.completedContainerTarget.classList.add("animate-fadeIn")
    
    // Show success toast
    this.showToast("success", "Complete!", "Background job finished successfully!")
    
    // Re-enable button
    this.startButtonTarget.disabled = false
    this.buttonTextTarget.textContent = "Start Background Job"
  }

  reset() {
    this.completedContainerTarget.classList.add("hidden")
    this.progressBarTarget.style.width = "0%"
    this.progressPercentTarget.textContent = "0%"
  }

  showToast(type, title, message) {
    const colors = {
      success: "bg-green-600",
      error: "bg-red-600",
      info: "bg-blue-600"
    }
    
    const icons = {
      success: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />`,
      error: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />`,
      info: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />`
    }
    
    const toast = document.createElement("div")
    toast.className = `${colors[type]} text-white px-6 py-4 rounded-lg shadow-lg animate-fadeIn max-w-sm`
    toast.innerHTML = `
      <div class="flex items-start">
        <svg class="w-6 h-6 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          ${icons[type]}
        </svg>
        <div>
          <h4 class="font-semibold">${title}</h4>
          <p class="text-sm mt-1">${message}</p>
        </div>
      </div>
    `
    
    this.toastContainerTarget.appendChild(toast)
    
    // Remove after 3 seconds
    setTimeout(() => {
      toast.classList.add("animate-fadeOut")
      setTimeout(() => toast.remove(), 300)
    }, 3000)
  }

  disconnect() {
    if (this.pollingInterval) {
      clearInterval(this.pollingInterval)
    }
  }
}

