import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static values = {
    section: String
  }

  connect() {
    console.log("Reveal controller connected for section:", this.sectionValue)
  }

  show(event) {
    event.preventDefault()
    
    const button = event.currentTarget
    const frameId = `conclusion-section-${this.sectionValue}`
    const frame = document.getElementById(frameId)
    
    if (!frame) {
      console.error(`Frame ${frameId} not found`)
      return
    }
    
    // Disable button to prevent double clicks
    button.disabled = true
    button.textContent = "⏳ Đang tải..."
    
    // Create URL for reveal endpoint
    const url = `/presentation/reveal/${this.sectionValue}`
    
    // Set frame src to trigger Turbo Frame fetch
    frame.src = url
    
    // Listen for frame load complete
    frame.addEventListener("turbo:frame-load", () => {
      console.log(`Section ${this.sectionValue} revealed`)
      
      // Scroll to reveal smoothly
      setTimeout(() => {
        frame.scrollIntoView({ behavior: "smooth", block: "nearest" })
      }, 100)
    }, { once: true })
    
    // Handle errors
    frame.addEventListener("turbo:frame-missing", () => {
      console.error("Frame content missing")
      button.disabled = false
      button.textContent = "🎯 Reveal Kết Luận"
      alert("Không thể tải nội dung. Vui lòng thử lại.")
    }, { once: true })
  }
}

