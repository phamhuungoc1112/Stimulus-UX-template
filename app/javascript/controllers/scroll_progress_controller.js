import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["bar", "section"]

  connect() {
    console.log("Scroll progress controller connected")
    this.updateProgress()
    
    // Listen to scroll events
    window.addEventListener("scroll", this.handleScroll.bind(this))
    
    // Setup intersection observer for sections
    this.setupIntersectionObserver()
  }

  disconnect() {
    window.removeEventListener("scroll", this.handleScroll.bind(this))
    if (this.observer) {
      this.observer.disconnect()
    }
  }

  handleScroll() {
    this.updateProgress()
  }

  updateProgress() {
    // Calculate scroll progress
    const windowHeight = window.innerHeight
    const documentHeight = document.documentElement.scrollHeight
    const scrollTop = window.scrollY
    
    // Calculate percentage
    const scrollPercentage = (scrollTop / (documentHeight - windowHeight)) * 100
    
    // Update progress bar
    if (this.hasBarTarget) {
      this.barTarget.style.width = `${Math.min(scrollPercentage, 100)}%`
    }
  }

  setupIntersectionObserver() {
    // Create intersection observer to detect which section is in view
    const options = {
      root: null,
      rootMargin: "-50% 0px -50% 0px", // Trigger when section is in middle of viewport
      threshold: 0
    }

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Remove active class from all sections
          this.sectionTargets.forEach(section => {
            section.classList.remove("section-active")
          })
          
          // Add active class to current section
          entry.target.classList.add("section-active")
          
          // Optional: Update URL hash without jumping
          const sectionId = entry.target.id
          if (sectionId && history.replaceState) {
            history.replaceState(null, null, `#${sectionId}`)
          }
        }
      })
    }, options)

    // Observe all sections
    this.sectionTargets.forEach(section => {
      this.observer.observe(section)
    })
  }

  // Method to smooth scroll to a section (can be called from links)
  scrollToSection(event) {
    const targetId = event.currentTarget.getAttribute("href")
    if (targetId && targetId.startsWith("#")) {
      event.preventDefault()
      const target = document.querySelector(targetId)
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }
  }
}

