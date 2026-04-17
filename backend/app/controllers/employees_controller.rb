class EmployeesController < ApplicationController
  def index
    page = params[:page].to_i > 0 ? params[:page].to_i : 1
    per_page = params[:per_page].to_i

    per_page = 10 if per_page <= 0
    per_page = 100 if per_page > 100

    employees = Employee.offset((page - 1) * per_page).limit(per_page)

    render json: {
      data: employees,
      page: page,
      per_page: per_page,
      total: Employee.count
    }
  end

  def show
    render json: Employee.find(params[:id])
  end

  def create
    employee = Employee.new(employee_params)

    if employee.save
      render json: employee, status: :created
    else
      render json: employee.errors, status: :unprocessable_entity
    end
  end

  def update
    employee = Employee.find(params[:id])
    employee.update(employee_params)
    render json: employee
  end

  def destroy
    Employee.find(params[:id]).destroy
    head :no_content
  end

  private

  def employee_params
    params.require(:employee).permit(:full_name, :job_title, :country, :salary)
  end
end