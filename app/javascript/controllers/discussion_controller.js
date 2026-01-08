import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["content", "button"]

  connect() {
    // Start with content hidden
    this.contentTarget.classList.add("hidden")
    this.updateButtonText()
  }

  toggle() {
    this.contentTarget.classList.toggle("hidden")
    this.updateButtonText()
  }

  updateButtonText() {
    const isHidden = this.contentTarget.classList.contains("hidden")
    if (this.hasButtonTarget) {
      if (isHidden) {
        this.buttonTarget.innerHTML = `
          <svg class="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
          Xem góc thảo luận
        `
      } else {
        this.buttonTarget.innerHTML = `
          <svg class="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
          </svg>
          Ẩn góc thảo luận
        `
      }
    }
  }
}

