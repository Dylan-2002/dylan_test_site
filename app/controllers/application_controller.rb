class ApplicationController < ActionController::Base
  # Only allow modern browsers supporting webp images, web push, badges, import maps, CSS nesting, and CSS :has.
  allow_browser versions: :modern

  protected

  # After Devise sign-out, go to our signed_out page
  def after_sign_out_path_for(resource_or_scope)
    signed_out_path
  end
end