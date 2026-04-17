first_names = File.readlines(Rails.root.join('db', 'first_names.txt')).map(&:strip)
last_names = File.readlines(Rails.root.join('db', 'last_names.txt')).map(&:strip)

employees = []

10000.times do
  employees << {
    full_name: "#{first_names.sample} #{last_names.sample}",
    job_title: ["Engineer", "Manager", "HR"].sample,
    country: ["India", "USA", "UK"].sample,
    salary: rand(30000..150000),
    created_at: Time.now,
    updated_at: Time.now
  }
end

Employee.insert_all(employees)