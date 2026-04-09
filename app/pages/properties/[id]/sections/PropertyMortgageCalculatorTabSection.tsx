"use client";

import { useMemo, useState } from "react";

function parseNumber(value: string) {
  const normalized = value.replace(/[^0-9.]/g, "");
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(value)));
}

function calculateBaseMonthlyEmi(principal: number, yearlyRatePercent: number, tenureYears: number) {
  const months = Math.max(1, Math.round(tenureYears * 12));
  const monthlyRate = yearlyRatePercent / 100 / 12;

  if (monthlyRate === 0) {
    return principal / months;
  }

  const factor = (1 + monthlyRate) ** months;
  return (principal * monthlyRate * factor) / (factor - 1);
}

export function PropertyMortgageCalculatorTabSection() {
  const [loanAmount, setLoanAmount] = useState("400,0000");
  const [downPayment, setDownPayment] = useState("140,8900");
  const [loanTenure, setLoanTenure] = useState("30");
  const [interestRate, setInterestRate] = useState("10.20%");
  const [insuranceAmount, setInsuranceAmount] = useState("10,000");
  const [taxAmount, setTaxAmount] = useState("2500");

  const [monthlyEmi, setMonthlyEmi] = useState(10000);
  const [maxEmi, setMaxEmi] = useState(20000);

  const sliderPercent = useMemo(() => {
    if (maxEmi <= 0) {
      return 0;
    }

    return Math.min(100, Math.max(0, (monthlyEmi / maxEmi) * 100));
  }, [maxEmi, monthlyEmi]);

  const handleCalculate = () => {
    const loan = parseNumber(loanAmount);
    const down = parseNumber(downPayment);
    const tenure = parseNumber(loanTenure);
    const rate = parseNumber(interestRate);
    const insurance = parseNumber(insuranceAmount);
    const tax = parseNumber(taxAmount);

    const principal = Math.max(0, loan - down);
    const baseEmi = calculateBaseMonthlyEmi(principal, rate, Math.max(1, tenure));
    const nextMonthlyEmi = Math.round(baseEmi + insurance + tax);

    setMonthlyEmi(nextMonthlyEmi);
    setMaxEmi(Math.max(nextMonthlyEmi * 2, 1000));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[18px] font-medium leading-[1.55] tracking-[-0.02em] text-paradise-dark">Monthly EMI</p>
        <div className="border border-paradise-gray-200 bg-white px-4 py-2 text-[18px] font-medium leading-[1.55] tracking-[-0.02em] text-paradise-dark">
          ${formatCurrency(monthlyEmi)}
        </div>
      </div>

      <div className="relative h-8">
        <div className="absolute left-0 right-0 top-1/2 h-2 -translate-y-1/2 bg-paradise-gray-100" />
        <div className="absolute left-0 top-1/2 h-2 -translate-y-1/2 bg-paradise-dark" style={{ width: `${sliderPercent}%` }} />
        <input
          type="range"
          min={0}
          max={maxEmi}
          step={100}
          value={monthlyEmi}
          onChange={(event) => setMonthlyEmi(Number(event.target.value))}
          className="emi-range absolute inset-0 z-20 h-full w-full cursor-pointer appearance-none bg-transparent"
          aria-label="Monthly EMI"
        />
        <span
          className="pointer-events-none absolute top-1/2 z-10 inline-flex size-6 -translate-y-1/2 -translate-x-1/2 rounded-full border-4 border-paradise-dark bg-white"
          style={{ left: `${sliderPercent}%` }}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-1">
          <span className="text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-[#a1a1a1]">Loan Amount</span>
          <div className="flex h-12 items-center justify-between border border-paradise-gray-200 bg-white px-3 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">
            <input
              value={loanAmount}
              onChange={(event) => setLoanAmount(event.target.value)}
              className="w-full border-0 bg-transparent outline-none"
            />
            <span className="inline-flex size-5 items-center justify-center rounded-full border border-paradise-dark text-[12px]">$</span>
          </div>
        </label>

        <label className="space-y-1">
          <span className="text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-[#a1a1a1]">Down Payment</span>
          <div className="flex h-12 items-center justify-between border border-paradise-gray-200 bg-white px-3 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">
            <input
              value={downPayment}
              onChange={(event) => setDownPayment(event.target.value)}
              className="w-full border-0 bg-transparent outline-none"
            />
            <span className="inline-flex size-5 items-center justify-center rounded-full border border-paradise-dark text-[12px]">$</span>
          </div>
        </label>

        <label className="space-y-1">
          <span className="text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-[#a1a1a1]">Loan Tenure</span>
          <div className="flex h-12 items-center border border-paradise-gray-200 bg-white px-3 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">
            <input
              value={loanTenure}
              onChange={(event) => setLoanTenure(event.target.value)}
              className="w-full border-0 bg-transparent outline-none"
            />
          </div>
        </label>

        <label className="space-y-1">
          <span className="text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-[#a1a1a1]">Interest Rate</span>
          <div className="flex h-12 items-center border border-paradise-gray-200 bg-white px-3 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">
            <input
              value={interestRate}
              onChange={(event) => setInterestRate(event.target.value)}
              className="w-full border-0 bg-transparent outline-none"
            />
          </div>
        </label>

        <label className="space-y-1">
          <span className="text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-[#a1a1a1]">Insurance Amount</span>
          <div className="flex h-12 items-center justify-between border border-paradise-gray-200 bg-white px-3 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">
            <input
              value={insuranceAmount}
              onChange={(event) => setInsuranceAmount(event.target.value)}
              className="w-full border-0 bg-transparent outline-none"
            />
            <span className="inline-flex size-5 items-center justify-center rounded-full border border-paradise-dark text-[12px]">$</span>
          </div>
        </label>

        <label className="space-y-1">
          <span className="text-[14px] font-light leading-[1.4] tracking-[-0.02em] text-[#a1a1a1]">Tax</span>
          <div className="flex h-12 items-center justify-between border border-paradise-gray-200 bg-white px-3 text-[16px] font-light leading-[1.5] tracking-[-0.02em] text-paradise-dark">
            <input
              value={taxAmount}
              onChange={(event) => setTaxAmount(event.target.value)}
              className="w-full border-0 bg-transparent outline-none"
            />
            <span className="inline-flex size-5 items-center justify-center rounded-full border border-paradise-dark text-[12px]">$</span>
          </div>
        </label>
      </div>

      <button
        type="button"
        onClick={handleCalculate}
        className="inline-flex h-12 items-center justify-center bg-paradise-dark px-8 text-[16px] font-medium leading-[1.5] tracking-[-0.02em] text-white"
      >
        Calculate
      </button>
    </div>
  );
}
