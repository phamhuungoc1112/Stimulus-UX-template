import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["triggerButton", "timeline", "step2", "step3", "step4"]

  simulateProgress() {
    // Disable button
    this.triggerButtonTarget.disabled = true
    this.triggerButtonTarget.textContent = "Processing..."
    
    // Step 2 - Processing (after 2 seconds)
    setTimeout(() => {
      this.activateStep(this.step2Target, "Processing", "Preparing your order", "Just now")
    }, 2000)
    
    // Step 3 - Shipped (after 5 seconds)
    setTimeout(() => {
      this.activateStep(this.step3Target, "Shipped", "Your order is on the way", "Just now")
    }, 5000)
    
    // Step 4 - Delivered (after 8 seconds)
    setTimeout(() => {
      this.activateStep(this.step4Target, "Delivered", "Order delivered successfully", "Just now")
      
      // Re-enable button
      this.triggerButtonTarget.disabled = false
      this.triggerButtonTarget.textContent = "Simulate Order Processing"
    }, 8000)
  }

  activateStep(stepElement, title, description, time) {
    stepElement.classList.remove("opacity-50")
    stepElement.classList.add("animate-fadeIn")
    
    const icon = stepElement.querySelector("div:first-child")
    icon.classList.remove("bg-gray-300", "text-gray-600")
    icon.classList.add("bg-green-600", "text-white")
    icon.textContent = "✓"
    
    const titleEl = stepElement.querySelector("h4")
    const descEl = stepElement.querySelector("p:first-of-type")
    
    // Add timestamp if not exists
    let timeEl = stepElement.querySelector("p.text-xs")
    if (!timeEl) {
      timeEl = document.createElement("p")
      timeEl.className = "text-xs text-gray-500 mt-1"
      descEl.parentNode.appendChild(timeEl)
    }
    timeEl.textContent = time
  }
}

