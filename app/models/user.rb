# app/models/user.rb
class User < ApplicationRecord
  # Devise modules…
  devise :database_authenticatable, :registerable,
         :recoverable, :rememberable, :validatable

  has_many :posts, dependent: :destroy
end

