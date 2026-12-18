import React, { useState } from 'react';

interface ShareRow {
  heir: string;
  fraction: string;
  percentage: number;
  amount: number;
}

export const InheritancePage: React.FC = () => {
  const [deceasedGender, setDeceasedGender] = useState<'male' | 'female'>('male');
  const [hasSpouse, setHasSpouse] = useState(true);
  const [sons, setSons] = useState(1);
  const [daughters, setDaughters] = useState(1);
  const [hasFather, setHasFather] = useState(false);
  const [hasMother, setHasMother] = useState(false);
  const [estateValue, setEstateValue] = useState(120000);

  // Explicitly defined verified classical Sunni Fara'id demonstration scenarios
  const calculateVerifiedScenario = (): { supported: boolean; rows: ShareRow[] } => {
    const hasChildren = sons > 0 || daughters > 0;
    const rows: ShareRow[] = [];

    // Scenario A: Spouse + Children (no parents) — Quran 4:11-12
    if (!hasFather && !hasMother && hasChildren) {
      let remaining = 1;
      if (hasSpouse) {
        const spouseShare = deceasedGender === 'male' ? 1 / 8 : 1 / 4;
        rows.push({
          heir: deceasedGender === 'male' ? 'Wife' : 'Husband',
          fraction: deceasedGender === 'male' ? '1/8' : '1/4',
          percentage: spouseShare * 100,
          amount: estateValue * spouseShare,
        });
        remaining -= spouseShare;
      }

      if (sons > 0) {
        // Residuary 2:1 ratio (male : female) per Quran 4:11
        const totalUnits = sons * 2 + daughters;
        const unitShare = remaining / totalUnits;
        rows.push({
          heir: sons === 1 ? 'Son' : `Sons (${sons})`,
          fraction: 'Residuary (2:1)',
          percentage: unitShare * 2 * sons * 100,
          amount: estateValue * unitShare * 2 * sons,
        });
        if (daughters > 0) {
          rows.push({
            heir: daughters === 1 ? 'Daughter' : `Daughters (${daughters})`,
            fraction: 'Residuary (2:1)',
            percentage: unitShare * daughters * 100,
            amount: estateValue * unitShare * daughters,
          });
        }
        return { supported: true, rows };
      }

      // Only daughters (no sons, no parents) — requires Radd / residuary assessment if spouse present
      if (!hasSpouse && daughters === 1) {
        return {
          supported: true,
          rows: [
            {
              heir: 'Daughter (1/2 fixed + Radd in absence of residuaries)',
              fraction: '1/1',
              percentage: 100,
              amount: estateValue,
            },
          ],
        };
      }
      return { supported: false, rows: [] };
    }

    // Scenario B: Parents + Sons/Daughters (with optional spouse) — Quran 4:11-12
    if (hasFather && hasMother && sons > 0) {
      let remaining = 1;
      if (hasSpouse) {
        const spouseShare = deceasedGender === 'male' ? 1 / 8 : 1 / 4;
        rows.push({
          heir: deceasedGender === 'male' ? 'Wife' : 'Husband',
          fraction: deceasedGender === 'male' ? '1/8' : '1/4',
          percentage: spouseShare * 100,
          amount: estateValue * spouseShare,
        });
        remaining -= spouseShare;
      }
      rows.push({
        heir: 'Father',
        fraction: '1/6',
        percentage: (1 / 6) * 100,
        amount: estateValue / 6,
      });
      rows.push({
        heir: 'Mother',
        fraction: '1/6',
        percentage: (1 / 6) * 100,
        amount: estateValue / 6,
      });
      remaining -= 2 / 6;

      const totalUnits = sons * 2 + daughters;
      const unitShare = remaining / totalUnits;
      rows.push({
        heir: sons === 1 ? 'Son' : `Sons (${sons})`,
        fraction: 'Residuary (2:1)',
        percentage: unitShare * 2 * sons * 100,
        amount: estateValue * unitShare * 2 * sons,
      });
      if (daughters > 0) {
        rows.push({
          heir: daughters === 1 ? 'Daughter' : `Daughters (${daughters})`,
          fraction: 'Residuary (2:1)',
          percentage: unitShare * daughters * 100,
          amount: estateValue * unitShare * daughters,
        });
      }
      return { supported: true, rows };
    }

    return { supported: false, rows: [] };
  };

  const result = calculateVerifiedScenario();

  return (
    <div className="space-y-8">
      <div>
        <span className="text-xs uppercase tracking-[0.22em] text-[#A88B65]">
          Fara&apos;id Demonstration
        </span>
        <h1 className="font-serif-display text-3xl sm:text-4xl mt-1">
          Islamic Inheritance Calculator
        </h1>
        <p className="text-sm text-[#85877F] mt-1">
          Demonstrates explicitly verified classical inheritance scenarios (Quran 4:11–12).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white dark:bg-[#1E2924] rounded-3xl p-6 border border-[#E5E1D8] dark:border-[#2E3D36] space-y-5 text-sm">
          <div>
            <label className="text-xs text-[#85877F] block mb-1.5">Total Net Estate (USD)</label>
            <input
              type="number"
              min={0}
              value={estateValue}
              onChange={(e) => setEstateValue(Math.max(0, Number(e.target.value) || 0))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F5EF] dark:bg-[#222F29] border border-[#E5E1D8] dark:border-[#2E3D36] tabular-nums"
            />
          </div>

          <div>
            <label className="text-xs text-[#85877F] block mb-1.5">Deceased</label>
            <div className="grid grid-cols-2 gap-2">
              {(['male', 'female'] as const).map((g) => (
                <button
                  key={g}
                  onClick={() => setDeceasedGender(g)}
                  className={`py-2 rounded-xl text-xs font-medium capitalize border ${
                    deceasedGender === g
                      ? 'bg-[#354438] text-[#F7F5EF] border-[#354438]'
                      : 'border-[#E5E1D8] dark:border-[#2E3D36]'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="flex items-center justify-between cursor-pointer">
              <span>Surviving {deceasedGender === 'male' ? 'Wife' : 'Husband'}</span>
              <input
                type="checkbox"
                checked={hasSpouse}
                onChange={(e) => setHasSpouse(e.target.checked)}
                className="accent-[#354438]"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span>Surviving Father</span>
              <input
                type="checkbox"
                checked={hasFather}
                onChange={(e) => setHasFather(e.target.checked)}
                className="accent-[#354438]"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span>Surviving Mother</span>
              <input
                type="checkbox"
                checked={hasMother}
                onChange={(e) => setHasMother(e.target.checked)}
                className="accent-[#354438]"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-[#85877F] block mb-1">Sons</label>
              <input
                type="number"
                min={0}
                max={10}
                value={sons}
                onChange={(e) => setSons(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 rounded-xl bg-[#F7F5EF] dark:bg-[#222F29] border border-[#E5E1D8] dark:border-[#2E3D36] tabular-nums"
              />
            </div>
            <div>
              <label className="text-xs text-[#85877F] block mb-1">Daughters</label>
              <input
                type="number"
                min={0}
                max={10}
                value={daughters}
                onChange={(e) => setDaughters(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 rounded-xl bg-[#F7F5EF] dark:bg-[#222F29] border border-[#E5E1D8] dark:border-[#2E3D36] tabular-nums"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          {result.supported ? (
            <div className="bg-white dark:bg-[#1E2924] rounded-3xl border border-[#E5E1D8] dark:border-[#2E3D36] overflow-hidden">
              <div className="p-6 bg-[#202E28] text-[#F7F5EF] flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#C8B99F]">
                    Estimated Distribution
                  </p>
                  <p className="font-serif-display text-3xl tabular-nums mt-1">
                    ${estateValue.toLocaleString()}
                  </p>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-[#C8B99F]">
                  Verified Scenario
                </span>
              </div>
              <div className="divide-y divide-[#E5E1D8] dark:divide-[#2E3D36]">
                {result.rows.map((row) => (
                  <div key={row.heir} className="px-6 py-4 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">{row.heir}</p>
                      <p className="text-xs text-[#85877F]">
                        Share: {row.fraction} ({row.percentage.toFixed(1)}%)
                      </p>
                    </div>
                    <p className="font-medium tabular-nums text-base">
                      ${row.amount.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-[#1E2924] rounded-3xl p-8 border border-[#E5E1D8] dark:border-[#2E3D36] text-center space-y-3">
              <h3 className="font-serif-display text-2xl">
                This family structure requires a detailed inheritance assessment.
              </h3>
              <p className="text-sm text-[#85877F] max-w-md mx-auto leading-relaxed">
                To preserve jurisprudential accuracy, this demonstration only calculates explicitly
                verified core scenarios (such as Spouse + Children, or Parents + Sons/Daughters).
              </p>
            </div>
          )}

          <p className="text-xs text-[#85877F] leading-relaxed">
            Important Notice: Islamic inheritance law (Ilm al-Fara&apos;id) involves detailed rules
            regarding debts, bequests, blocking (Hajb), and Awl/Radd. This demonstration does not
            replace qualified legal or scholarly advice.
          </p>
        </div>
      </div>
    </div>
  );
};
