import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

const AddNewEmployee = () => {
  const [serverError, setServerError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    setServerError('');
    setSuccessMsg('');

    try {
      const res = await fetch('http://localhost:5203/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        setServerError(result.error);
      } else {
        setSuccessMsg('Employee added successfully!');
        reset();
      }
    } catch (err) {
      console.error(err);
      setServerError('Server error. Try again later.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 bg-white border border-gray-200 rounded-xl shadow-sm">
      
      {/* Top Left Heading */}
      <div className="px-6 py-4 border-b bg-gray-50 rounded-t-xl">
        <h1 className="text-lg font-semibold text-gray-800">
          Add New Employee
        </h1>
        <p className="text-sm text-gray-500">
          Fill in employee details below
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">

        {/* Employee ID */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-700">
            Employee ID
          </label>
          <input
            type="text"
            placeholder="e.g. EMP-101"
            {...register('employeeId', { required: 'Employee ID is required' })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.employeeId && (
            <p className="mt-1 text-xs text-red-500">{errors.employeeId.message}</p>
          )}
        </div>

        {/* Employee Name */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-700">
            Employee Name
          </label>
          <input
            type="text"
            placeholder="Enter full name"
            {...register('employeeName', { required: 'Employee Name is required' })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.employeeName && (
            <p className="mt-1 text-xs text-red-500">{errors.employeeName.message}</p>
          )}
        </div>

        {/* Employee Department */}
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-700">
            Employee Department
          </label>
          <select
            {...register('employeeDepartment', { required: 'Select a department' })}
            defaultValue=""
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="" disabled className="text-gray-400">
              Select department
            </option>
            <option value="Finance">Finance</option>
            <option value="Sales Team">Sales Team</option>
            <option value="Web Team">Web Team</option>
            <option value="Database Team">Database Team</option>
            <option value="Admin">Admin</option>
            <option value="HR">HR</option>
          </select>
          {errors.employeeDepartment && (
            <p className="mt-1 text-xs text-red-500">{errors.employeeDepartment.message}</p>
          )}
        </div>

        {/* Server messages */}
        {serverError && (
          <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-md">
            {serverError}
          </p>
        )}
        {successMsg && (
          <p className="text-sm text-green-600 bg-green-50 px-3 py-2 rounded-md">
            {successMsg}
          </p>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2.5 rounded-md text-sm font-medium
            hover:bg-blue-700 transition"
        >
          Add Employee
        </button>
      </form>
    </div>
  );
};

export default AddNewEmployee;
