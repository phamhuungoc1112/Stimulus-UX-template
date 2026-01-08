import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["overlay", "progressBar", "progressText"]

  showProgress() {
    // Show overlay
    this.overlayTarget.classList.remove("hidden")
    
    // Simulate progress
    let progress = 0
    const interval = setInterval(() => {
      progress += 2
      this.progressBarTarget.style.width = `${progress}%`
      this.progressTextTarget.textContent = `${progress}%`
      
      if (progress >= 100) {
        clearInterval(interval)
        // Hide overlay after completion
        setTimeout(() => {
          this.overlayTarget.classList.add("hidden")
          this.progressBarTarget.style.width = "0%"
          this.progressTextTarget.textContent = "0%"
        }, 500)
      }
    }, 100) // Update every 100ms for 5 seconds total
  }
}

