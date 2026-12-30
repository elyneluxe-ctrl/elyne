"use client";

import React, { useState, useEffect } from "react";
import { X, Ruler } from "lucide-react";

const MENS_ROWS = [
  { size: "54", height: "160 – 165", shoulder: "18", chest: "23", sleeve: "23.5", neck: "16", length: "54", bottom: "34" },
  { size: "56", height: "165 – 170", shoulder: "18", chest: "23.5", sleeve: "23.5", neck: "16.5", length: "56", bottom: "34" },
  { size: "58", height: "170 – 175", shoulder: "19.5", chest: "24", sleeve: "24.5", neck: "17", length: "58", bottom: "36" },
  { size: "60", height: "175 – 180", shoulder: "20", chest: "25", sleeve: "25", neck: "17.5", length: "60", bottom: "35" },
  { size: "62", height: "180 – 185", shoulder: "20.5", chest: "26", sleeve: "25.5", neck: "17.5", length: "62", bottom: "36" },
];

const KIDS_ROWS = [
  { size: "34", age: "7 years", height: "116–122", shoulder: "12.5", chest: "15.5", sleeve: "15", length: "34", bottom: "21" },
  { size: "36", age: "8 years", height: "122–128", shoulder: "13", chest: "16", sleeve: "16", length: "36", bottom: "22" },
  { size: "38", age: "9 years", height: "128–134", shoulder: "13.5", chest: "16.5", sleeve: "17", length: "38", bottom: "23" },
  { size: "40", age: "10 years", height: "134–140", shoulder: "13.5", chest: "17", sleeve: "18", length: "40", bottom: "24" },
  { size: "42", age: "11 years", height: "140–146", shoulder: "14", chest: "17.5", sleeve: "18.5", length: "42", bottom: "25" },
  { size: "44", age: "12 years", height: "146–152", shoulder: "14.5", chest: "18", sleeve: "19.5", length: "44", bottom: "26" },
  { size: "46", age: "13 years", height: "152–158", shoulder: "15", chest: "19", sleeve: "20.5", length: "46", bottom: "26.5" },
  { size: "48", age: "14 years", height: "158–164", shoulder: "16", chest: "20", sleeve: "21.5", length: "48", bottom: "27" },
  { size: "50", age: "15 years", height: "164–170", shoulder: "16.5", chest: "21", sleeve: "22", length: "50", bottom: "—" },
];

export default function SizeChartModal({
  isOpen,
  onClose,
  defaultTab = "men",
  allowSwitch = false,
}: {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: "men" | "kids";
  allowSwitch?: boolean;
}) {
  const [activeTab, setActiveTab] = useState<"men" | "kids">(defaultTab);

  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab, isOpen]);

  if (!isOpen) return null;

  const tab = allowSwitch ? activeTab : defaultTab;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#F9F5EF] border border-[#D6CEBE] w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 text-[#1F2A24]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E5DFD4]">
          <div>
            <div className="flex items-center space-x-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B99A65] mb-1">
              <Ruler className="w-3.5 h-3.5" />
              <span>ELYNE LUXE ATELIER</span>
            </div>
            <h2 className="text-lg sm:text-xl font-semibold tracking-[0.12em] uppercase text-[#1F2A24]">
              {tab === "men" ? "MEN'S KANDURA SIZE CHART" : "KIDS' KANDURA SIZE CHART"}
            </h2>
            <p className="text-[11px] text-[#5A605C] mt-1">
              Body height is in centimeters (cm). All garment measurements are in inches.
            </p>
            {allowSwitch && (
              <div className="flex items-center gap-2 mt-3">
                <button
                  type="button"
                  onClick={() => setActiveTab("men")}
                  className={`px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] border transition-colors ${
                    tab === "men"
                      ? "bg-[#1F2A24] text-[#F9F5EF] border-[#1F2A24]"
                      : "bg-white text-[#1F2A24] border-[#DCD5C7] hover:border-[#1F2A24]"
                  }`}
                >
                  Men&apos;s Size Chart
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("kids")}
                  className={`px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] border transition-colors ${
                    tab === "kids"
                      ? "bg-[#1F2A24] text-[#F9F5EF] border-[#1F2A24]"
                      : "bg-white text-[#1F2A24] border-[#DCD5C7] hover:border-[#1F2A24]"
                  }`}
                >
                  Boys&apos; Size Chart
                </button>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#1F2A24]/70 hover:text-[#1F2A24] transition-colors"
            aria-label="Close size chart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-[#D6CEBE] bg-white mt-5">
          {tab === "men" ? (
            <table className="w-full text-center text-xs border-collapse">
              <thead>
                <tr className="bg-[#1F2A24] text-[#F9F5EF] text-[11px] uppercase tracking-wider">
                  <th className="py-3 px-3 border-r border-[#2C3B33]">Size</th>
                  <th className="py-3 px-3 border-r border-[#2C3B33]">Height (cm)</th>
                  <th className="py-3 px-3 border-r border-[#2C3B33]">Shoulder</th>
                  <th className="py-3 px-3 border-r border-[#2C3B33]">Chest</th>
                  <th className="py-3 px-3 border-r border-[#2C3B33]">Sleeve</th>
                  <th className="py-3 px-3 border-r border-[#2C3B33]">Neck</th>
                  <th className="py-3 px-3 border-r border-[#2C3B33]">Length</th>
                  <th className="py-3 px-3">Bottom</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DFD4]">
                {MENS_ROWS.map((row) => (
                  <tr key={row.size} className="hover:bg-[#F9F5EF]/60">
                    <td className="py-2.5 px-3 font-semibold bg-[#1F2A24] text-[#F9F5EF] border-r border-[#2C3B33]">
                      {row.size}
                    </td>
                    <td className="py-2.5 px-3 border-r border-[#E5DFD4]">{row.height}</td>
                    <td className="py-2.5 px-3 border-r border-[#E5DFD4]">{row.shoulder}</td>
                    <td className="py-2.5 px-3 font-semibold bg-[#F9F5EF] border-r border-[#E5DFD4]">
                      {row.chest}
                    </td>
                    <td className="py-2.5 px-3 border-r border-[#E5DFD4]">{row.sleeve}</td>
                    <td className="py-2.5 px-3 border-r border-[#E5DFD4]">{row.neck}</td>
                    <td className="py-2.5 px-3 border-r border-[#E5DFD4]">{row.length}</td>
                    <td className="py-2.5 px-3">{row.bottom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-center text-xs border-collapse">
              <thead>
                <tr className="bg-[#1F2A24] text-[#F9F5EF] text-[11px] uppercase tracking-wider">
                  <th className="py-3 px-3 border-r border-[#2C3B33]">Size</th>
                  <th className="py-3 px-3 border-r border-[#2C3B33]">Age</th>
                  <th className="py-3 px-3 border-r border-[#2C3B33]">Height (cm)</th>
                  <th className="py-3 px-3 border-r border-[#2C3B33]">Shoulder</th>
                  <th className="py-3 px-3 border-r border-[#2C3B33]">Chest</th>
                  <th className="py-3 px-3 border-r border-[#2C3B33]">Sleeve</th>
                  <th className="py-3 px-3 border-r border-[#2C3B33]">Length</th>
                  <th className="py-3 px-3">Bottom</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DFD4]">
                {KIDS_ROWS.map((row) => (
                  <tr key={row.size} className="hover:bg-[#F9F5EF]/60">
                    <td className="py-2.5 px-3 font-semibold bg-[#1F2A24] text-[#F9F5EF] border-r border-[#2C3B33]">
                      {row.size}
                    </td>
                    <td className="py-2.5 px-3 border-r border-[#E5DFD4]">{row.age}</td>
                    <td className="py-2.5 px-3 border-r border-[#E5DFD4]">{row.height}</td>
                    <td className="py-2.5 px-3 border-r border-[#E5DFD4]">{row.shoulder}</td>
                    <td className="py-2.5 px-3 border-r border-[#E5DFD4]">{row.chest}</td>
                    <td className="py-2.5 px-3 border-r border-[#E5DFD4]">{row.sleeve}</td>
                    <td className="py-2.5 px-3 border-r border-[#E5DFD4]">{row.length}</td>
                    <td className="py-2.5 px-3">{row.bottom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
