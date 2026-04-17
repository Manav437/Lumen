"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";

type FormDataType = {
    name: string;
    email: string;
    password: string;
};

export default function MultiStepForm() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState<FormDataType>({
        name: "",
        email: "",
        password: "",
    });

    const totalSteps = 3;

    const nextStep = () => {
        if (step < totalSteps) setStep((s) => s + 1);
    };
    const prevStep = () => setStep((s) => s - 1);

    const updateFields = (fields: Partial<FormDataType>) => {
        setFormData((prev) => ({ ...prev, ...fields }));
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div className="w-full space-y-2">
                        <label className="text-xs font-bold text-zinc-500 uppercase ml-1">
                            Full Name
                        </label>
                        <input
                            type="text"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) =>
                                updateFields({ name: e.target.value })
                            }
                            className="w-full bg-zinc-900 border border-white/10 p-3 rounded-xl focus:border-sky-500 outline-none transition-all"
                        />
                    </div>
                );
            case 2:
                return (
                    <div className="w-full space-y-2">
                        <label className="text-xs font-bold text-zinc-500 uppercase ml-1">
                            Email Address
                        </label>
                        <input
                            type="email"
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={(e) =>
                                updateFields({ email: e.target.value })
                            }
                            className="w-full bg-zinc-900 border border-white/10 p-3 rounded-xl focus:border-blue-500 outline-none transition-all"
                        />
                    </div>
                );
            case 3:
                return (
                    <div className="w-full space-y-2">
                        <label className="text-xs font-bold text-zinc-500 uppercase ml-1">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) =>
                                updateFields({ password: e.target.value })
                            }
                            className="w-full bg-zinc-900 border border-white/10 p-3 rounded-xl focus:border-blue-500 outline-none transition-all"
                        />
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="flex flex-col items-center justify-center p-10 bg-black min-h-screen text-white">
            <Link
                href="/"
                className="cursor-pointer fixed top-4 left-4 flex items-center gap-1 bg-white/20 hover:bg-white/10 p-1.5 px-3 rounded-md text-sm transition-all"
            >
                <ChevronLeft size={18} /> Back
            </Link>

            <div className="w-full max-w-md bg-zinc-900/30 border border-white/10 p-8 rounded-3xl shadow-2xl">
                <div className="flex items-center justify-between mb-10 relative">
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-zinc-800 -translate-y-1/2 z-0" />
                    <div
                        className="absolute top-1/2 left-0 h-0.5 bg-sky-600 -translate-y-1/2 z-0 transition-all duration-500"
                        style={{
                            width: `${((step - 1) / (totalSteps - 1)) * 100}%`,
                        }}
                    />

                    {[1, 2, 3].map((s) => (
                        <div
                            key={s}
                            className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                                step >= s
                                    ? "bg-sky-600 shadow-[0_0_15px_rgba(37,99,235,0.4)]"
                                    : "bg-zinc-800 text-zinc-500"
                            }`}
                        >
                            {step > s ? <Check size={14} /> : s}
                        </div>
                    ))}
                </div>

                <div className="min-h-[120px] flex flex-col justify-center">
                    <h2 className="text-xl font-semibold mb-4">
                        {step === 1 && "Start with your name"}
                        {step === 2 && "Where can we reach you?"}
                        {step === 3 && "Secure your account"}
                    </h2>
                    {renderStep()}
                </div>

                <div className="flex justify-between mt-12">
                    <button
                        onClick={prevStep}
                        disabled={step === 1}
                        className="cursor-pointer font-mono font-semibold  flex items-center gap-1 text-zinc-500 hover:text-white disabled:opacity-0 transition-all text-sm"
                    >
                        <ChevronLeft size={18} /> Previous
                    </button>
                    <button
                        onClick={nextStep}
                        className="cursor-pointer font-semibold bg-white text-sm text-black font-mono px-3 py-1.5 rounded-[50px] [corner-shape:squircle] flex items-center gap-1 hover:bg-zinc-200 transition-all active:scale-95"
                    >
                        {step === 3 ? "Complete" : "Continue"}
                        {step !== 3 && (
                            <ChevronRight size={18} className="p-0" />
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
