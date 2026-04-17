require 'rails_helper'

RSpec.describe "Insights", type: :request do
  it "returns salary stats by country" do
    get "/insights/country?country=India"

    expect(response).to have_http_status(:ok)
  end
end
