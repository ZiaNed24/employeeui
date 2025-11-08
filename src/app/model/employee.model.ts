export interface Employee {
  employeeId: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  hireDate: string;
  jobTitle?: string;
  departmentName?: string;
  managerName?: string;
  salary?: number;
}
