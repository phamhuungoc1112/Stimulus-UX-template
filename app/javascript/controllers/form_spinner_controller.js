import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["form", "button", "buttonText", "spinner", "result"]

  submit(event) {
    event.preventDefault()
    
    // Disable button and show spinner
    this.buttonTarget.disabled = true
    this.spinnerTarget.classList.remove("hidden")
    this.buttonTextTarget.textContent = "Submitting..."
    
    // Get form data
    const formData = new FormData(this.formTarget)
    
    // Submit form
    fetch(this.formTarget.action, {
      method: "POST",
      body: formData,
      headers: {
        "X-CSRF-Token": document.querySelector("[name='csrf-token']").content
      }
    })
    .then(response => response.json())
    .then(data => {
      // Show success message
      this.resultTarget.innerHTML = `
        <div class="animate-fadeIn bg-green-50 border border-green-200 rounded-lg p-4">
          <div class="flex items-start">
            <svg class="w-6 h-6 text-green-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h4 class="font-semibold text-green-900">Success!</h4>
              <p class="text-sm text-green-700 mt-1">${data.message}</p>
            </div>
          </div>
        </div>
      `
      
      // Reset form
      this.formTarget.reset()
    })
    .catch(error => {
      this.resultTarget.innerHTML = `
        <div class="bg-red-50 border border-red-200 rounded-lg p-4">
          <div class="flex items-start">
            <svg class="w-6 h-6 text-red-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h4 class="font-semibold text-red-900">Error</h4>
              <p class="text-sm text-red-700 mt-1">Something went wrong. Please try again.</p>
            </div>
          </div>
        </div>
      `
    })
    .finally(() => {
      // Re-enable button and hide spinner
      this.buttonTarget.disabled = false
      this.spinnerTarget.classList.add("hidden")
      this.buttonTextTarget.textContent = "Submit Form"
    })
  }
}

