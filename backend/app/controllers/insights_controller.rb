class InsightsController < ApplicationController
	def country
    employees = Employee.where(country: params[:country])

    render json: {
      min_salary: employees.minimum(:salary),
      max_salary: employees.maximum(:salary),
      avg_salary: employees.average(:salary),
      total_employees: employees.count
    }
  end

  def job_title
    employees = Employee.where(
      country: params[:country],
      job_title: params[:job_title]
    )

    render json: {
      avg_salary: employees.average(:salary)
    }
  end
end
