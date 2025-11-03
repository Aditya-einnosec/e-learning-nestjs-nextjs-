"use client"
import React from 'react';
import { postRequest } from '@/utils/api';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { setLoggedIn } from '@/redux/slice';

export default function Profile() {
  const router = useRouter();
  const dispatch = useDispatch();

  const handleLogOut = async () => {
    const response = await postRequest('auth/logout', {});

    if (response.statusCode == 200) {
      console.log('LOGGED OUT');
      console.log(response);
      dispatch(setLoggedIn(false));
      router.push('/');
    } else {
      console.log('ERROR LOGGING OUT');
      console.log(response);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Profile</h1>
      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">User Information</h2>
        <p className="text-gray-600 mb-6">Welcome to your profile page. Here you can manage your account settings.</p>
        <button
          onClick={handleLogOut}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
