import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = [
    "emailGroup", "emailInput", "emailError",
    "passwordGroup", "passwordInput", "passwordError"
  ]

  handleSubmit(event) {
    event.preventDefault()
    
    let hasError = false
    
    // Clear previous errors
    this.clearErrors()
    
    // Validate email
    const email = this.emailInputTarget.value.trim()
    if (!email || !this.isValidEmail(email)) {
      this.showError("email")
      hasError = true
    }
    
    // Validate password
    const password = this.passwordInputTarget.value
    if (!password || password.length < 8) {
      this.showError("password")
      hasError = true
    }
    
    if (!hasError) {
      // Success - show a success message
      alert("Form is valid! ✓")
      event.target.reset()
    }
  }

  showError(field) {
    if (field === "email") {
      this.emailGroupTarget.classList.add("animate-shake")
      this.emailInputTarget.classList.add("border-red-500")
      this.emailErrorTarget.classList.remove("hidden")
      
      setTimeout(() => {
        this.emailGroupTarget.classList.remove("animate-shake")
      }, 500)
    } else if (field === "password") {
      this.passwordGroupTarget.classList.add("animate-shake")
      this.passwordInputTarget.classList.add("border-red-500")
      this.passwordErrorTarget.classList.remove("hidden")
      
      setTimeout(() => {
        this.passwordGroupTarget.classList.remove("animate-shake")
      }, 500)
    }
  }

  clearErrors() {
    this.emailInputTarget.classList.remove("border-red-500")
    this.emailErrorTarget.classList.add("hidden")
    this.passwordInputTarget.classList.remove("border-red-500")
    this.passwordErrorTarget.classList.add("hidden")
  }

  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }
}

