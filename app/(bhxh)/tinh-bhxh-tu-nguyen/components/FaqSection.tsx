import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

const FAQS = [
  {
    question:
      '1. Chế độ tử tuất và trợ cấp mai táng phí của BHXH tự nguyện như thế nào?',
    answer: (
      <>
        <p>
          ✔ <strong>Trợ cấp mai táng (Mai táng phí):</strong> Người lo mai
          táng nhận hỗ trợ một lần bằng 10 lần lương cơ sở khi người tham gia
          đóng đủ từ{' '}
          <strong className="text-[#0B4EA2]">
            5 năm (60 tháng) BHXH tự nguyện
          </strong>{' '}
          HOẶC đóng đủ từ{' '}
          <strong className="text-[#0B4EA2]">
            12 tháng BHXH bắt buộc trở lên
          </strong>{' '}
          (hoặc đang hưởng lương hưu) qua đời. Kể từ 07/2026, mức lương cơ sở
          là 2.530.000đ, tương đương khoản trợ cấp là{' '}
          <strong className="text-[#007A87]">25.300.000đ</strong>.
        </p>
        <p>
          ✔ <strong>Trợ cấp tuất một lần:</strong> Thân nhân được nhận trợ cấp
          một lần dựa trên số năm đóng góp (mỗi năm đóng từ 2014 tính bằng{' '}
          <strong className="text-[#0B4EA2]">2 tháng</strong> thu nhập đóng
          BHXH) hoặc dựa theo thời gian đã hưởng lương hưu còn lại (lên tới 48
          tháng lương hưu nếu qua đời trong 2 tháng đầu nhận lương hưu).
        </p>
      </>
    ),
  },
  {
    question:
      '2. Người tham gia có thể thay đổi mức đóng và phương thức đóng khi nào?',
    answer: (
      <>
        <p>
          Người tham gia Bảo hiểm xã hội tự nguyện hoàn toàn{' '}
          <strong className="text-[#0B4EA2]">có thể chủ động thay đổi</strong>{' '}
          mức thu nhập làm căn cứ đóng (từ 2,2 triệu đến 50,6 triệu) hoặc
          phương thức đóng (hàng tháng, 3 tháng, 6 tháng, đóng một lần cho
          nhiều năm...) sau khi{' '}
          <strong className="text-[#0B4EA2]">
            kết thúc chu kỳ đóng cũ đã đăng ký trước đó
          </strong>
          .
        </p>
        <p>
          Để thực hiện điều chỉnh, bạn chỉ cần thông báo cho Nhân viên thu
          (Đại lý thu) tại thời điểm chuẩn bị đóng tiền cho chu kỳ tiếp theo mà
          không ảnh hưởng tới quá trình tích lũy số năm tham gia bảo hiểm trước
          đó.
        </p>
      </>
    ),
  },
];

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="border-t border-[#D7EAF3] bg-gradient-to-b from-[#EAF3FC]/70 to-[#E6F7F9]/70 py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="flex items-center justify-center gap-2 text-3xl font-extrabold text-slate-900">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#0B4EA2] via-[#1479C9] to-[#00A6B2]">
              <HelpCircle className="h-6 w-6 text-white" />
            </span>
            Câu Hỏi Thường Gặp{' '}
            <span className="bg-gradient-to-r from-[#0B4EA2] to-[#00A6B2] bg-clip-text text-transparent">
              (FAQ)
            </span>
          </h2>
          <p className="mt-2 text-slate-700">
            Giải đáp nhanh các thắc mắc phổ biến của người tham gia Bảo hiểm xã
            hội tự nguyện.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openFaq === index;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-xl border bg-white shadow-sm transition ${
                  isOpen
                    ? 'border-[#00A6B2] ring-2 ring-[#00A6B2]/20'
                    : 'border-[#D7EAF3]'
                }`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className={`flex w-full items-center justify-between p-5 text-left font-extrabold transition ${
                    isOpen
                      ? 'bg-[#E6F7F9] text-[#0B4EA2]'
                      : 'text-slate-900 hover:bg-[#EAF3FC]'
                  }`}
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 shrink-0 text-[#007A87]" />
                  ) : (
                    <ChevronDown className="h-5 w-5 shrink-0 text-[#007A87]" />
                  )}
                </button>

                {isOpen && (
                  <div className="space-y-3 border-t border-[#E3EFF7] p-5 text-sm leading-relaxed text-slate-700">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}