class PagesController < ApplicationController
  def home
  end
  
  def signed_out
    # nothing required here—Rails will render app/views/pages/signed_out.html.erb
  end
end
