class PresentationController < ApplicationController
  def interaction_layer
    # Main presentation page
  end

  def reveal
    @section = params[:section]
    
    # Render the appropriate conclusion partial based on section number
    render partial: "section#{@section}_conclusion", layout: false
  end
end

