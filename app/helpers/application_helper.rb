module ApplicationHelper
  def nav_link_class(path)
    base_classes = "px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
    if current_page?(path)
      "#{base_classes} bg-blue-600 text-white"
    else
      "#{base_classes} text-gray-700 hover:text-blue-600 hover:bg-blue-50"
    end
  end
end
