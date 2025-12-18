"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import Toast from "../../components/Toast";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      setToastMessage("Please enter your email address");
      setShowToast(true);
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send reset email');
      }

      setToastMessage("Password reset link sent to your email!");
      setShowToast(true);
      setIsSubmitted(true);
    } catch (error: any) {
      setToastMessage(error.message || "Failed to send reset email. Please try again.");
      setShowToast(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex bg-gray-50">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-8 py-12 bg-white">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-8">
            <Link href="/">
              <span className="text-2xl font-bold text-gray-900 tracking-tight">VOGUE</span>
            </Link>
          </div>

          {!isSubmitted ? (
            <>
              <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-3">Forgot Password?</h1>
                <p className="text-gray-600 text-base">No worries, we'll send you reset instructions.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                      </svg>
                    </div>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition text-gray-900 placeholder-gray-400"
                      placeholder="hello@hanyao.studio |"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-cyan-500 text-white py-3.5 rounded-full font-medium hover:bg-cyan-600 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Sending..." : "Reset Password"}
                </button>
              </form>

              <div className="mt-6">
                <Link href="/login" className="flex items-center justify-center gap-2 text-sm text-gray-600 hover:text-gray-900">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to login
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center">
              <div className="mb-6 flex justify-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Check your email</h2>
              <p className="text-gray-600 mb-6">
                We sent a password reset link to <span className="font-medium text-gray-900">{email}</span>
              </p>
              <Link 
                href="/login"
                className="inline-block w-full bg-cyan-500 text-white py-3.5 rounded-full font-medium hover:bg-cyan-600 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Back to login
              </Link>
              <p className="mt-6 text-sm text-gray-600">
                Didn't receive the email? <button onClick={() => setIsSubmitted(false)} className="text-cyan-500 hover:text-cyan-600 font-medium">Click to resend</button>
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Right Side - Visual Content */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-end justify-start p-12 pb-20">
        <div className="absolute inset-0">
          <Image 
            src="/bg.jpeg" 
            alt="Fashion background" 
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 max-w-lg text-white">
          <h2 className="text-5xl font-bold mb-6 leading-tight">
            We've Got You Covered
          </h2>
          <p className="text-lg text-white/90">
            Reset your password securely and get back to exploring VOGUE's finest collection.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
      </div>

      <Toast message={toastMessage} show={showToast} onClose={() => setShowToast(false)} />
    </div>
  );
}
