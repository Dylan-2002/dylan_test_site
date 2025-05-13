Rails.application.routes.draw do
  # Home page
  root "pages#home"

  # Logged-out confirmation page
  get "/signed_out", to: "pages#signed_out", as: :signed_out

  # Devise user auth
  devise_for :users

  # Blog posts CRUD
  resources :posts

  # Games
  get "/games",                 to: "games#index",      as: :games
  get "/games/tic_tac_toe",     to: "games#tic_tac_toe", as: :tic_tac_toe
  # (we’ll add connect_four & checkers soon…)

  # Health check (optional)
  get "up" => "rails/health#show", as: :rails_health_check
end
