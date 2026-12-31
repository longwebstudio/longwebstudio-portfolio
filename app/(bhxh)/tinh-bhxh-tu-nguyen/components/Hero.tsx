import React from 'react';
import { Award, ArrowRight } from 'lucide-react';
import { formatVND } from '../utils';

interface HeroProps {
  stateSupport: number;
  localSupport: number;
}

export default function Hero({ stateSupport, localSupport }: HeroProps) {
  const totalSupport = stateSupport + localSupport;

  return (
    <section className="border-b border-[#D7EAF3] bg-gradient-to-br from-white via-[#EAF3FC] to-[#E6F7F9] py-16 text-slate-900 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-6 lg:col-span-7">
          <div className="inline-flex items-center space-x-2 rounded-full border border-[#A7E3E8] bg-white/80 px-3.5 py-1.5 text-sm font-bold text-[#007A87]">
            <span>Bảng đóng cập nhật mới nhất từ 01/01/2027</span>
          </div>

          <h1 className="text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl">
            Tự Chủ Tài Chính Hưu Trí <br />
            <span className="bg-gradient-to-r from-[#0B4EA2] via-[#1479C9] to-[#00A6B2] bg-clip-text text-transparent">
              An Nhàn Tuổi Già
            </span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
            Lựa chọn mức đóng phù hợp để tích lũy lương hưu hàng tháng và nhận
            thẻ BHYT miễn phí trọn đời khi về già. Ngân sách nhà nước và địa
            phương hỗ trợ lên tới {formatVND(totalSupport)}/tháng.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#calculator"
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#0B4EA2] to-[#007A87] px-6 py-3.5 font-bold text-white shadow-sm transition hover:brightness-110"
            >
              Tính phí đóng <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#table-lookup"
              className="rounded-lg border-2 border-[#00A6B2] bg-white px-6 py-3 font-bold text-[#0B4EA2] shadow-sm transition hover:bg-[#E6F7F9]"
            >
              Bảng giá chi tiết
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-[#D7EAF3] bg-white p-6 text-slate-900 shadow-md lg:col-span-5">
          <div className="mb-4 flex items-center space-x-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#0B4EA2] to-[#00A6B2]">
              <Award className="h-6 w-6 text-white" />
            </span>
            <h3 className="text-lg font-extrabold text-slate-900">
              Chính Sách Hỗ Trợ
            </h3>
          </div>

          <p className="mb-6 text-sm leading-relaxed text-slate-700">
            Mức đóng thực tế được giảm trừ trực tiếp nhờ các nguồn kinh phí hỗ
            trợ an sinh xã hội:
          </p>

          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-[#A7E3E8] bg-[#E6F7F9] p-3">
              <span className="text-sm font-bold text-[#007A87]">
                Nhà nước hỗ trợ
              </span>
              <span className="font-extrabold text-[#007A87]">
                -{formatVND(stateSupport)}/tháng
              </span>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-[#B9D9F2] bg-[#EAF3FC] p-3">
              <span className="text-sm font-bold text-[#0B4EA2]">
                Ngân sách địa phương
              </span>
              <span className="font-extrabold text-[#0B4EA2]">
                -{formatVND(localSupport)}/tháng
              </span>
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-sm font-bold text-slate-900">
              <span>Tổng giảm trừ thực tế:</span>
              <span className="bg-gradient-to-r from-[#0B4EA2] to-[#007A87] bg-clip-text font-extrabold text-transparent">
                -{formatVND(totalSupport)}/tháng
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}