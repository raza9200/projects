"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Toast from "../../components/Toast";

export default function VerifyEmail() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  const handleCodeChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const verificationCode = code.join("");
    if (verificationCode.length !== 6) {
      setToastMessage("Please enter the complete 6-digit code");
      setShowToast(true);
      return;
    }

    setIsVerifying(true);
    
    try {
      const response = await fetch('/api/auth/verify-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          code: verificationCode,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Verification failed');
      }

      setToastMessage("Email verified successfully!");
      setShowToast(true);
      
      setTimeout(() => {
        router.push("/login");
      }, 1500);
    } catch (error: any) {
      setToastMessage(error.message || "Verification failed. Please try again.");
      setShowToast(true);
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = () => {
    setToastMessage("Verification code resent to your email!");
    setShowToast(true);
    setCode(["", "", "", "", "", ""]);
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

          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">Verify Your Email</h1>
            <p className="text-gray-600 text-base">
              We sent a verification code to <span className="font-medium text-gray-900">{email || "your email"}</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Enter 6-digit code
              </label>
              <div className="flex gap-3 justify-between">
                {code.map((digit, index) => (
                  <input
                    key={index}
                    id={`code-${index}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleCodeChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="w-14 h-14 text-center text-2xl font-semibold bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition text-gray-900"
                  />
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isVerifying}
              className="w-full bg-black text-white py-3.5 rounded-full font-medium hover:bg-gray-800 transition-all duration-200 shadow-md hover:shadow-lg cursor-pointer"
            >
              {isVerifying ? "Verifying..." : "Verify Email"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Didn't receive the code?{" "}
              <button 
                onClick={handleResend}
                className="text-cyan-500 hover:text-cyan-600 font-medium"
              >
                Resend
              </button>
            </p>
          </div>

          <div className="mt-8">
            <Link href="/login" className="flex items-center justify-center gap-2 text-sm text-gray-600 hover:text-gray-900">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to login
            </Link>
          </div>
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
            Almost There!
          </h2>
          <p className="text-lg text-white/90">
            Just one more step to unlock your personalized VOGUE experience.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
      </div>

      <Toast message={toastMessage} show={showToast} onClose={() => setShowToast(false)} />
    </div>
  );
}
