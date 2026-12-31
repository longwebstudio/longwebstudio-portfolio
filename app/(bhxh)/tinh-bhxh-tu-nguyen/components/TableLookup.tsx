import React, { useState, useMemo } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { formatVND } from '../utils';

interface TableLookupProps {
  minIncome: number;
  maxIncome: number;
  step: number;
  stateSupport: number;
  localSupport: number;
  onSelectIncome: (income: number) => void;
}

export default function TableLookup({
  minIncome,
  maxIncome,
  step,
  stateSupport,
  localSupport,
  onSelectIncome,
}: TableLookupProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLevels = useMemo(() => {
    const results = [];
    let currentIdx = 0;
    const totalSupport = stateSupport + localSupport;

    for (let income = minIncome; income <= maxIncome; income += step) {
      const raw = income * 0.22;
      const act = raw - totalSupport;
      const matchText = `${income} ${act}`;

      if (
        !searchQuery ||
        matchText.includes(searchQuery.replace(/\D/g, ''))
      ) {
        results.push({ level: currentIdx, income, contribution: act });
      }

      currentIdx++;
      if (results.length >= 8) break;
    }

    return results;
  }, [searchQuery, minIncome, maxIncome, step, stateSupport, localSupport]);

  return (
    <section
      id="table-lookup"
      className="border-b border-t border-[#D7EAF3] bg-gradient-to-b from-white to-[#E6F7F9]/60 py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold text-slate-900">
            Bảng Tra Cứu Nhanh{' '}
            <span className="bg-gradient-to-r from-[#0B4EA2] to-[#00A6B2] bg-clip-text text-transparent">
              Mức Đóng
            </span>
          </h2>
          <p className="mt-2 text-base text-slate-700">
            Tìm kiếm nhanh theo số thu nhập hoặc số tiền mong muốn thực tế.
          </p>
        </div>

        <div className="relative mx-auto mb-6 max-w-md">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-5 w-5 text-[#007A87]" />
          </div>
          <input
            type="text"
            placeholder="Nhập mức thu nhập muốn tìm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border-2 border-[#B9D9F2] bg-white py-2.5 pl-10 pr-4 text-sm font-medium text-slate-900 placeholder-slate-500 focus:border-[#00A6B2] focus:outline-none focus:ring-2 focus:ring-[#00A6B2]/30"
          />
        </div>

        <div className="overflow-x-auto rounded-xl border-2 border-[#D7EAF3] bg-white shadow-sm">
          <table className="w-full text-left text-sm text-slate-700">
            <thead className="bg-gradient-to-r from-[#0B4EA2] via-[#1479C9] to-[#007A87] text-xs uppercase text-white">
              <tr>
                <th scope="col" className="px-6 py-3.5 font-extrabold">
                  Mức chuẩn
                </th>
                <th scope="col" className="px-6 py-3.5 font-extrabold">
                  Mức thu nhập tháng đăng ký
                </th>
                <th scope="col" className="px-6 py-3.5 font-extrabold">
                  Thực đóng hàng tháng (Đã giảm trừ)
                </th>
                <th scope="col" className="px-6 py-3.5 font-extrabold">
                  Thao tác
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E3EFF7] font-bold">
              {filteredLevels.map((row) => (
                <tr
                  key={row.level}
                  className="transition hover:bg-[#E6F7F9]"
                >
                  <td className="px-6 py-4 font-extrabold text-[#0B4EA2]">
                    Mức #{row.level}
                  </td>
                  <td className="px-6 py-4 text-slate-900">
                    {formatVND(row.income)}
                  </td>
                  <td className="px-6 py-4 font-black text-[#007A87]">
                    {formatVND(row.contribution)}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => onSelectIncome(row.income)}
                      className="inline-flex items-center gap-1.5 font-black text-[#007A87] transition hover:text-[#0B4EA2]"
                    >
                      Chọn mức <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredLevels.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-10 text-center font-medium text-slate-500"
                  >
                    Không tìm thấy dữ liệu phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}