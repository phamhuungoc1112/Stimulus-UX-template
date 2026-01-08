import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["messageArea"]

  showSuccess() {
    this.showMessage("success", "Operation Successful!", "Your request has been processed successfully.")
  }

  showError() {
    this.showMessage("error", "Error Occurred", "Unable to complete the operation. Please check your inputs and try again.")
  }

  showWarning() {
    this.showMessage("warning", "Caution Required", "This action may have unintended consequences. Are you sure you want to proceed?")
  }

  showInfo() {
    this.showMessage("info", "Did You Know?", "You can use keyboard shortcuts to speed up your workflow. Press '?' to see all available shortcuts.")
  }

  showMessage(type, title, message) {
    const colors = {
      success: { bg: "bg-green-50", border: "border-green-500", icon: "text-green-600", title: "text-green-900", text: "text-green-700" },
      error: { bg: "bg-red-50", border: "border-red-500", icon: "text-red-600", title: "text-red-900", text: "text-red-700" },
      warning: { bg: "bg-yellow-50", border: "border-yellow-500", icon: "text-yellow-600", title: "text-yellow-900", text: "text-yellow-700" },
      info: { bg: "bg-blue-50", border: "border-blue-500", icon: "text-blue-600", title: "text-blue-900", text: "text-blue-700" }
    }
    
    const icons = {
      success: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />`,
      error: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />`,
      warning: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />`,
      info: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />`
    }
    
    const color = colors[type]
    const messageEl = document.createElement("div")
    messageEl.className = `${color.bg} border-l-4 ${color.border} p-4 rounded-r-lg animate-fadeIn`
    messageEl.innerHTML = `
      <div class="flex items-start">
        <svg class="w-6 h-6 ${color.icon} mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          ${icons[type]}
        </svg>
        <div class="flex-1">
          <h4 class="font-semibold ${color.title}">${title}</h4>
          <p class="text-sm ${color.text} mt-1">${message}</p>
        </div>
        <button 
          class="${color.icon} hover:${color.text} ml-4"
          onclick="this.parentElement.parentElement.remove()">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    `
    
    this.messageAreaTarget.insertBefore(messageEl, this.messageAreaTarget.firstChild)
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
      messageEl.classList.add("animate-fadeOut")
      setTimeout(() => messageEl.remove(), 300)
    }, 5000)
  }
}

