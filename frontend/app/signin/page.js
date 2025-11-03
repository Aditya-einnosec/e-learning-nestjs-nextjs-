"use client"
import React, { useState } from "react";
import { postRequest } from "@/utils/api";
import { useDispatch } from "react-redux";
import { useRouter } from 'next/navigation';
import { toggleModal, setLoggedIn } from "@/redux/slice";
import { motion } from 'framer-motion';

export default function SignIn() {
  const dispatch = useDispatch();
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);

    setError('');
    const response = await postRequest('auth/login', formData);

    if (response.statusCode == 200) {
      console.log('LOGGED IN');
      console.log(response);
      dispatch(setLoggedIn(true));
      alert('successfully signed in');
      router.push('/');
    } else {
      console.log('ERROR LOGGING IN');
      console.log(response);
      setError(response.message || 'Login failed. Please check your credentials.');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <div style={{ height: '90vh', width: '95vw' }} className="flex flex-wrap content-center justify-center">
        <form className="w-96" onSubmit={handleSubmit}>
          <h1 className="text-2xl font-bold text-center mb-4">SIGN IN</h1>

          <label htmlFor="email" className="block mt-4 text-sm font-medium text-gray-600">
            Email
          </label>
          <input
            type="text"
            id="email"
            name="email"
            className="mt-1 p-2 border border-gray-300 rounded-md w-full"
            value={formData.email} onChange={handleChange}
          />

          <label htmlFor="password" className="block mt-4 text-sm font-medium text-gray-600">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            className="mt-1 p-2 border border-gray-300 rounded-md w-full"
            value={formData.password} onChange={handleChange}
          />
          {error && (
            <div className="mt-4 p-2 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}
          <button
            type="submit"
            className="mt-4 w-full bg-blue-500 font-semibold text-white p-2 rounded-md hover:bg-blue-600"
          >
            LogIn
          </button>
        </form>
      </div>
    </motion.div>
  )
} 