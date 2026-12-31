import React from 'react';

const BENEFITS = [
  {
    number: '01',
    title: 'Nhận Lương Hưu Trực Tiếp',
    description: (
      <>
        Nhận tiền hưu trí định kỳ hằng tháng khi đóng đủ từ 15 năm trở lên.
        Số tiền lương hưu được điều chỉnh tăng định kỳ theo chỉ số giá tiêu
        dùng CPI nhằm chống trượt giá đồng tiền.
      </>
    ),
  },
  {
    number: '02',
    title: 'Cấp Thẻ BHYT Trọn Đời',
    description: (
      <>
        Ngay khi hưởng lương hưu, bạn được cấp thẻ Bảo hiểm y tế miễn phí
        trọn đời (quỹ BHXH tự nguyện đóng). Thẻ có mức hưởng lên tới{' '}
        <strong className="text-[#0B4EA2]">
          95% chi phí khám chữa bệnh đúng tuyến
        </strong>
        .
      </>
    ),
  },
  {
    number: '03',
    title: 'Linh Hoạt Lựa Chọn Đóng',
    description: (
      <>
        Được tự quyết định mức thu nhập làm căn cứ đóng phù hợp với tài chính
        cá nhân (từ 2.200.000 VNĐ đến tối đa 50.600.000 VNĐ/tháng) quy định
        tại{' '}
        <strong className="text-[#0B4EA2]">
          Điều 87 Luật BHXH số 58/2014/QH13
        </strong>
        . Linh hoạt chọn phương thức đóng hàng tháng, đóng trước 3, 6, 12
        tháng hoặc đóng gộp từ 2 đến 5 năm để nhận chiết khấu tốt nhất.
      </>
    ),
  },
];

export default function Benefits() {
  return (
    <section
      id="benefits"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <h2 className="text-3xl font-extrabold text-slate-900">
          Những Quyền Lợi Hàng Đầu{' '}
          <span className="bg-gradient-to-r from-[#0B4EA2] to-[#00A6B2] bg-clip-text text-transparent">
            Khi Tham Gia
          </span>
        </h2>
        <p className="mt-2 text-base text-slate-700">
          Bảo hiểm xã hội tự nguyện là điểm tựa an sinh nhân văn, mang lại sự
          bảo vệ trọn đời cho bản thân và gia đình.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {BENEFITS.map((benefit) => (
          <div
            key={benefit.number}
            className="space-y-4 rounded-xl border border-[#D7EAF3] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#00A6B2] hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#0B4EA2] via-[#1479C9] to-[#00A6B2] text-xl font-black text-white shadow-sm">
              {benefit.number}
            </div>

            <h3 className="text-lg font-extrabold text-slate-900">
              {benefit.title}
            </h3>

            <p className="text-sm leading-relaxed text-slate-700">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}