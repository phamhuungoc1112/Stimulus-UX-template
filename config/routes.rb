Rails.application.routes.draw do
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Render dynamic PWA files from app/views/pwa/* (remember to link manifest in application.html.erb)
  # get "manifest" => "rails/pwa#manifest", as: :pwa_manifest
  # get "service-worker" => "rails/pwa#service_worker", as: :pwa_service_worker

  # Root path
  root "home#index"
  
  # Locale switcher
  post "switch_locale", to: "application#switch_locale"

  # Presentation routes
  get "presentation/interaction-layer", to: "presentation#interaction_layer", as: :interaction_layer_presentation
  get "presentation/reveal/:section", to: "presentation#reveal", as: :reveal_section

  # Demo routes
  namespace :demos do
    # Loading States demos
    get "form_submit"
    post "submit_form"

    get "data_fetch"
    get "fetch_data"

    get "page_transition"
    get "page_transition_slow"

    get "background_job"
    post "start_job"
    get "job_status/:id", to: "demos#job_status", as: "job_status"

    # Animation and feedback demos
    get "animations"
    get "visual_feedback"
  end
end
