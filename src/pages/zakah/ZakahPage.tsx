import React, { useState } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

export const ZakahPage: React.FC = () => {
  const [values, setValues] = useState({
    cash: 2500,
    savings: 12000,
    gold: 3000,
    silver: 0,
    inventory: 0,
    investments: 5000,
    receivables: 0,
    liabilities: 1500,
  });
  const [nisab, setNisab] = useState(5500);

  const totalAssets =
    values.cash +
    values.savings +
    values.gold +
    values.silver +
    values.inventory +
    values.investments +
    values.receivables;
  const netWealth = Math.max(0, totalAssets - values.liabilities);
  const eligible = netWealth >= nisab;
  const zakahDue = eligible ? netWealth * 0.025 : 0;

  const chartData = [
    { name: 'Cash & Savings', value: values.cash + values.savings },
    { name: 'Gold & Silver', value: values.gold + values.silver },
    { name: 'Investments & Business', value: values.investments + values.inventory + values.receivables },
  ].filter((d) => d.value > 0);

  const COLORS = ['#354438', '#A88B65', '#9AA58F'];

  const handleChange = (key: keyof typeof values, val: string) => {
    const num = Math.max(0, Number(val) || 0);
    setValues((prev) => ({ ...prev, [key]: num }));
  };

  return (
    <div className="space-y-8">
      <div>
        <span className="text-xs uppercase tracking-[0.22em] text-[#A88B65]">
          Financial Purification
        </span>
        <h1 className="font-serif-display text-3xl sm:text-4xl mt-1">Zakah Calculator</h1>
        <p className="text-sm text-[#85877F] mt-1">
          Interactive demonstration calculator using the standard 2.5% rate on eligible net wealth.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Inputs */}
        <div className="lg:col-span-7 bg-white dark:bg-[#1E2924] rounded-3xl p-6 sm:p-8 border border-[#E5E1D8] dark:border-[#2E3D36] space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              ['cash', 'Cash on Hand'],
              ['savings', 'Bank Savings'],
              ['gold', 'Gold Value'],
              ['silver', 'Silver Value'],
              ['inventory', 'Business Inventory'],
              ['investments', 'Zakatable Investments'],
              ['receivables', 'Money Owed to You'],
              ['liabilities', 'Eligible Debts & Liabilities'],
            ].map(([key, label]) => (
              <div key={key} className="space-y-1.5">
                <label className="text-xs text-[#85877F] block">{label} (USD)</label>
                <input
                  type="number"
                  min={0}
                  value={values[key as keyof typeof values]}
                  onChange={(e) => handleChange(key as keyof typeof values, e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5EF] dark:bg-[#222F29] border border-[#E5E1D8] dark:border-[#2E3D36] text-sm tabular-nums focus:outline-none focus:border-[#354438]"
                />
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#E5E1D8] dark:border-[#2E3D36]">
            <label className="text-xs text-[#85877F] block mb-1.5">
              Configurable Demo Nisab Threshold (USD)
            </label>
            <input
              type="number"
              min={0}
              value={nisab}
              onChange={(e) => setNisab(Math.max(0, Number(e.target.value) || 0))}
              className="w-full sm:w-56 px-3.5 py-2 rounded-xl bg-[#F7F5EF] dark:bg-[#222F29] border border-[#E5E1D8] dark:border-[#2E3D36] text-sm tabular-nums"
            />
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#202E28] text-[#F7F5EF] rounded-3xl p-6 sm:p-8 space-y-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C8B99F]">
                Estimated Annual Zakah (2.5%)
              </p>
              <p className="font-serif-display text-4xl sm:text-5xl tabular-nums mt-2">
                ${zakahDue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <p className="text-xs text-[#C8B99F] mt-2">
                {eligible
                  ? 'Net eligible wealth meets or exceeds the demo Nisab threshold.'
                  : 'Net eligible wealth is below the demo Nisab threshold.'}
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t border-white/15 text-sm tabular-nums">
              <div className="flex justify-between">
                <span className="text-white/70">Total Assets</span>
                <span>${totalAssets.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">Eligible Liabilities</span>
                <span>−${values.liabilities.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-medium pt-2 border-t border-white/15">
                <span>Net Eligible Wealth</span>
                <span>${netWealth.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {chartData.length > 0 && (
            <div className="bg-white dark:bg-[#1E2924] rounded-3xl p-6 border border-[#E5E1D8] dark:border-[#2E3D36]">
              <p className="text-xs uppercase tracking-widest text-[#A88B65] mb-3">
                Asset Composition
              </p>
              <div className="h-44">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={45}
                      outerRadius={70}
                      paddingAngle={3}
                    >
                      {chartData.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          <p className="text-xs text-[#85877F] leading-relaxed">
            Disclaimer: Actual Zakah obligations depend on asset type, lunar year (Hawl), and
            scholarly interpretation. This tool is for educational estimation and is not a formal
            religious ruling (fatwa).
          </p>
        </div>
      </div>
    </div>
  );
};
