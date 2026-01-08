class DemosController < ApplicationController
  # Form Submit Demo
  def form_submit
  end

  def submit_form
    # Simulate processing delay
    sleep(2)

    respond_to do |format|
      format.turbo_stream do
        render turbo_stream: turbo_stream.replace(
          "result",
          partial: "demos/form_result",
          locals: { success: true, name: params[:name], email: params[:email] }
        )
      end
      format.json { render json: { success: true, message: "Form submitted successfully!" } }
    end
  end

  # Data Fetch Demo
  def data_fetch
  end

  def fetch_data
    # Simulate API call delay
    sleep(3)

    users = [
      { id: 1, name: "John Doe", email: "john@example.com", role: "Developer" },
      { id: 2, name: "Jane Smith", email: "jane@example.com", role: "Designer" },
      { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Manager" },
      { id: 4, name: "Alice Williams", email: "alice@example.com", role: "Developer" },
      { id: 5, name: "Charlie Brown", email: "charlie@example.com", role: "QA Engineer" }
    ]

    respond_to do |format|
      format.json { render json: { users: users } }
    end
  end

  # Page Transition Demo
  def page_transition
  end

  def page_transition_slow
    # Simulate slow page load
    sleep(2)
    render :page_transition
  end

  # Background Job Demo
  def background_job
  end

  def start_job
    job_id = SecureRandom.uuid
    session["job_#{job_id}"] = { status: "processing", progress: 0, started_at: Time.current }

    render json: { job_id: job_id, message: "Job started successfully!" }
  end

  def job_status
    job_id = params[:id]
    job_data = session["job_#{job_id}"] || {}

    if job_data.empty?
      render json: { error: "Job not found" }, status: :not_found
      return
    end

    # Simulate progress
    elapsed = Time.current - Time.parse(job_data["started_at"].to_s)
    progress = [ [ (elapsed / 10.0 * 100).to_i, 100 ].min, 0 ].max
    status = progress >= 100 ? "completed" : "processing"
    session["job_#{job_id}"] = job_data.merge("progress" => progress, "status" => status)

    render json: { status: status, progress: progress }
  end

  # Animations Demo
  def animations
  end

  # Visual Feedback Demo
  def visual_feedback
  end
end
