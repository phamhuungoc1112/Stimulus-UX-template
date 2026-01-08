import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["list"]
  
  connect() {
    this.itemCount = 0
  }

  addItem() {
    this.itemCount++
    const itemId = `item-${Date.now()}`
    
    const item = document.createElement("div")
    item.id = itemId
    item.className = "border border-gray-200 rounded-lg p-4 bg-white hover:border-blue-300 transition-colors animate-slideIn"
    item.innerHTML = `
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <span class="text-blue-600 font-bold">${this.itemCount}</span>
          </div>
          <div>
            <h3 class="font-semibold text-gray-900">List Item #${this.itemCount}</h3>
            <p class="text-sm text-gray-600">Added at ${new Date().toLocaleTimeString()}</p>
          </div>
        </div>
        <button 
          class="text-red-600 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 transition-colors"
          data-action="click->list-animation#removeItem"
          data-item-id="${itemId}">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    `
    
    this.listTarget.appendChild(item)
  }

  removeItem(event) {
    const itemId = event.currentTarget.dataset.itemId
    const item = document.getElementById(itemId)
    
    if (item) {
      item.classList.remove("animate-slideIn")
      item.classList.add("animate-slideOut")
      setTimeout(() => item.remove(), 300)
    }
  }

  clearAll() {
    const items = this.listTarget.querySelectorAll("div")
    items.forEach((item, index) => {
      setTimeout(() => {
        item.classList.add("animate-slideOut")
        setTimeout(() => item.remove(), 300)
      }, index * 100)
    })
    
    // Reset counter
    setTimeout(() => {
      this.itemCount = 0
    }, items.length * 100 + 300)
  }
}

