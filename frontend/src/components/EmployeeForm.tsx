import { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

import {
  getEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
} from "../api/employeeAPI";

type Employee = {
  _id: string;
  name: string;
  email: string;
  position: string;
  salary: string;
};

const EmployeeForm = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Fetch employee list
  const fetchEmployees = async () => {
    try {
      const res = await getEmployees();
      setEmployees(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // ---------------- Validation Schema ----------------
  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    position: Yup.string().required("Position is required"),
    salary: Yup.number()
      .typeError("Salary must be a number")
      .positive("Salary should be positive")
      .required("Salary is required"),
  });

  // ---------------- Formik ----------------
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: "",
      email: "",
      position: "",
      salary: "",
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        if (editingId) {
          await updateEmployee(editingId, values);
          setEditingId(null);
        } else {
          await addEmployee(values);
        }

        resetForm();
        fetchEmployees();
      } catch (err:any) {
        alert(err?.response?.data?.message || "Something went wrong");
        console.error(err?.response?.data?.message);
      }
    },
  });

  // Prefill form on edit
  const handleEdit = (employee: Employee) => {
    setEditingId(employee._id);
    formik.setValues({
      name: employee.name,
      email: employee.email,  
      position: employee.position,
      salary: employee.salary,
    });
  };

  // Delete employee
  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        await deleteEmployee(id);
        fetchEmployees();
      } catch (err:any) {
        alert(err?.response?.data?.message || "Something went wrong");
        console.error(err);
      }
    }
  };

  return (
    <div className="col-md-8 offset-md-2">
      <h2>{editingId ? "Edit Employee" : "Add Employee"}</h2>

      <form onSubmit={formik.handleSubmit}>
        {/* Name */}
        <div className="mb-3">
          <label>Name</label>
          <input
            type="text"
            name="name"
            className={`form-control ${
              formik.touched.name && formik.errors.name ? "is-invalid" : ""
            }`}
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.name && formik.errors.name && (
            <div className="invalid-feedback">{formik.errors.name}</div>
          )}
        </div>

        {/* Email */}
        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            name="email"
            className={`form-control ${
              formik.touched.email && formik.errors.email ? "is-invalid" : ""
            }`}
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.email && formik.errors.email && (
            <div className="invalid-feedback">{formik.errors.email}</div>
          )}
        </div>

        {/* Position */}
        <div className="mb-3">
          <label>Position</label>
          <input
            type="text"
            name="position"
            className={`form-control ${
              formik.touched.position && formik.errors.position
                ? "is-invalid"
                : ""
            }`}
            value={formik.values.position}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.position && formik.errors.position && (
            <div className="invalid-feedback">{formik.errors.position}</div>
          )}
        </div>

        {/* Salary */}
        <div className="mb-3">
          <label>Salary</label>
          <input
            type="text"
            name="salary"
            className={`form-control ${
              formik.touched.salary && formik.errors.salary
                ? "is-invalid"
                : ""
            }`}
            value={formik.values.salary}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.salary && formik.errors.salary && (
            <div className="invalid-feedback">{formik.errors.salary}</div>
          )}
        </div>

        <button className="btn btn-primary" type="submit">
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      <hr />

      {/* Employee List */}
      <h3>Employee List</h3>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Position</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees?.map((emp) => (
            <tr key={emp._id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.position}</td>
              <td>{emp.salary}</td>
              <td>
                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => handleEdit(emp)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(emp._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeForm;
