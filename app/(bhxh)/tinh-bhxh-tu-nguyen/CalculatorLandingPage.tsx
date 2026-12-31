'use client';

import React, { useState, useMemo } from 'react';

import {
  ShieldCheck,
  Calculator,
  CheckCircle,
  Info,
  MessageSquareShare,
  HeartHandshake
} from 'lucide-react';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import TableLookup from './components/TableLookup';
import FaqSection from './components/FaqSection';
import { formatVND } from './utils';

const MIN_INCOME = 2200000;
const MAX_INCOME = 50600000;
const STEP = 50000;
const STATE_SUPPORT = 96800;
const LOCAL_SUPPORT = 96800;
const INFLATION_COEFFICIENT = 1.452;
const MONTHLY_INTEREST_RATE = 0.0031;

const PAYMENT_CYCLES = [
  { label: 'Hàng tháng', months: 1 },
  { label: '3 tháng', months: 3 },
  { label: '6 tháng', months: 6 },
  { label: '12 tháng (1 năm)', months: 12 },
  { label: '24 tháng (2 năm)', months: 24 },
  { label: '3 năm (36 tháng)', months: 36 },
  { label: '4 năm (48 tháng)', months: 48 },
  { label: '5 năm (60 tháng)', months: 60 },
];

export default function CalculatorLandingPage() {
  const [selectedIncome, setSelectedIncome] = useState<number>(2200000);
  const [selectedCycle, setSelectedCycle] = useState<number>(1);
  const [gender, setGender] = useState<'Nam' | 'Nữ'>('Nam');
  const [yearsOfContribution, setYearsOfContribution] = useState<number>(15);
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copyStatus, setCopyStatus] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const calculations = useMemo(() => {
    const rawContribution = selectedIncome * 0.22;
    const totalSupport = STATE_SUPPORT + LOCAL_SUPPORT;
    const monthlyContribution = Math.max(0, rawContribution - totalSupport);
    const isDiscounted = selectedCycle >= 24;
    const totalSupportSaved = totalSupport * selectedCycle;
    const undiscountedTotalPayment = monthlyContribution * selectedCycle;

    let totalPayment = undiscountedTotalPayment;
    let interestSaved = 0;

    if (isDiscounted) {
      let discountedRawTotal = 0;

      for (let i = 0; i < selectedCycle; i++) {
        discountedRawTotal +=
          rawContribution / Math.pow(1 + MONTHLY_INTEREST_RATE, i);
      }

      discountedRawTotal = Math.round(discountedRawTotal);
      totalPayment = Math.max(0, discountedRawTotal - totalSupportSaved);
      interestSaved = Math.max(
        0,
        rawContribution * selectedCycle - discountedRawTotal
      );
    }

    return {
      rawContribution,
      totalSupport,
      monthlyContribution,
      totalPayment,
      totalSupportSaved,
      undiscountedTotalPayment,
      isDiscounted,
      interestSaved,
    };
  }, [selectedIncome, selectedCycle]);

  const pensionCalculations = useMemo(() => {
    let rate = 0;

    if (gender === 'Nam') {
      if (yearsOfContribution >= 15 && yearsOfContribution < 20) {
        rate = 40 + (yearsOfContribution - 15) * 1;
      } else if (yearsOfContribution >= 20) {
        rate = 45 + (yearsOfContribution - 20) * 2;
      }
    } else if (yearsOfContribution >= 15) {
      rate = 45 + (yearsOfContribution - 15) * 2;
    }

    const finalRate = Math.min(75, rate);
    const adjustedIncomeBase = selectedIncome * INFLATION_COEFFICIENT;
    const estimatedPensionMonthly = Math.round(
      adjustedIncomeBase * (finalRate / 100)
    );

    return {
      rate: finalRate,
      adjustedIncomeBase,
      pensionAmount: estimatedPensionMonthly,
    };
  }, [selectedIncome, yearsOfContribution, gender]);

  const handleGenderChange = (newGender: 'Nam' | 'Nữ') => {
    setGender(newGender);
    if (newGender === 'Nữ' && yearsOfContribution > 30) {
      setYearsOfContribution(30);
    }
  };

  const handleSelectIncomeFromTable = (income: number) => {
    setSelectedIncome(income);
    document
      .getElementById('calculator')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName || !leadPhone) return;

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const cycleText =
        selectedCycle === 1 ? 'Hàng tháng' : `${selectedCycle} tháng`;

      const payload = {
        name: leadName,
        phone: leadPhone,
        email: 'no-reply@longwebstudio.io.vn',
        message: `Đăng ký tư vấn BHXH tự nguyện.
- Giới tính: ${gender}
- Căn cứ thu nhập lựa chọn: ${formatVND(selectedIncome)}/tháng
- Chu kỳ đóng đã chọn: ${cycleText}
- Tổng số tiền cần đóng thực tế: ${formatVND(calculations.totalPayment)}
- Dự tính tích lũy đóng: ${yearsOfContribution} năm
- Tỷ lệ lương hưu hưởng: ${pensionCalculations.rate}%
- Mức lương hưu dự tính nhận hằng tháng: ${formatVND(pensionCalculations.pensionAmount)}`,
      };

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result.success !== false) {
        setSubmitted(true);
        setLeadName('');
        setLeadPhone('');
      } else {
        setErrorMessage(
          result.message ||
            'Gửi thông tin đăng ký thất bại. Vui lòng thử lại!'
        );
      }
    } catch (error) {
      console.error('Lỗi khi gửi Form:', error);
      setErrorMessage('Không thể kết nối đến máy chủ API!');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyAndSendZalo = () => {
    const cycleText =
      selectedCycle === 1 ? 'Hàng tháng' : `${selectedCycle} tháng`;

    const discountNote = calculations.isDiscounted
      ? `\n- Ưu đãi: Áp dụng chiết khấu đóng trước (lãi suất đầu tư quỹ BHXH ~3.72%/năm)\n- Tiết kiệm thêm từ chiết khấu: ${formatVND(calculations.interestSaved)}`
      : '';

    const message = `Kính gửi anh/chị, em xin gửi bảng tính toán chi tiết mức đóng BHXH Tự Nguyện dự kiến (áp dụng từ 01/01/2027):

1⃣ THÔNG TIN ĐÓNG PHÍ CHI TIẾT (Quy định tại Điều 87 - Luật BHXH số 58/2014/QH13):
- Mức thu nhập lựa chọn: ${formatVND(selectedIncome)} / tháng
- Mức đóng cơ sở (22%): ${formatVND(calculations.rawContribution)} / tháng
- Ngân sách hỗ trợ (Nhà nước + Địa phương): -${formatVND(calculations.totalSupport)}đ / tháng
- Mức đóng thực tế: ${formatVND(calculations.monthlyContribution)} / tháng
- Phương thức đóng: ${cycleText}${discountNote}
👉 TỔNG SỐ TIỀN THỰC ĐÓNG CẢ CHU KỲ: ${formatVND(calculations.totalPayment)}
(Đã giảm hỗ trợ: ${formatVND(calculations.totalSupportSaved)}${calculations.isDiscounted ? `, tiết kiệm thêm nhờ đóng trước: ${formatVND(calculations.interestSaved)}` : ''})

2⃣ DỰ TÍNH QUYỀN LỢI LƯƠNG HƯU TƯƠNG LAI (*Dự tính tại năm tra cứu):
- Đối tượng: Lao động ${gender}
- Dự kiến thời gian tích lũy: ${yearsOfContribution} năm đóng BHXH
- Hệ số trượt giá bảo toàn tiền tệ: ${INFLATION_COEFFICIENT}
- Mức thu nhập tính lương hưu sau điều chỉnh: ${formatVND(pensionCalculations.adjustedIncomeBase)}
- Tỷ lệ hưởng lương hưu: ${pensionCalculations.rate}%
👉 MỨC LƯƠNG HƯU NHẬN HẰNG THÁNG: ${formatVND(pensionCalculations.pensionAmount)} / tháng (trọn đời)
- Thẻ BHYT hưu trí: Được cấp MIỄN PHÍ TRỌN ĐỜI (hưởng 95% đúng tuyến) từ thời điểm nhận lương hưu.

* Chú ý: Mức lương hưu sau này được tính dựa vào Hệ số trượt giá hàng năm theo quy định của Nhà nước, vì vậy mức lương hưu được tính trên đây chỉ là dự kiến tại năm tra cứu.

Anh/chị cần hỗ trợ thêm thông tin hoặc làm hồ sơ đăng ký cứ nhắn em nhé!`;

    navigator.clipboard
      .writeText(message)
      .then(() => {
        setCopyStatus(true);
        setTimeout(() => setCopyStatus(false), 3050);

        const cleanPhone = leadPhone.replace(/\D/g, '');
        if (cleanPhone) {
          window.open(`https://zalo.me/${cleanPhone}`, '_blank');
        }
      })
      .catch((err) => {
        console.error('Không thể sao chép văn bản: ', err);
      });
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#D7EAF3] bg-white shadow-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#0B4EA2] via-[#1479C9] to-[#00A6B2]">
              <ShieldCheck className="h-6 w-6 text-white" />
            </span>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              BHXH Tự Nguyện
            </span>
          </div>

          <nav className="hidden space-x-8 text-sm font-bold text-slate-700 md:flex">
            <a href="#calculator" className="transition hover:text-[#007A87]">
              Công cụ tính
            </a>
            <a href="#table-lookup" className="transition hover:text-[#007A87]">
              Tra cứu bảng giá
            </a>
            <a href="#benefits" className="transition hover:text-[#007A87]">
              Quyền lợi
            </a>
            <a
              href="https://www.longwebstudio.io.vn/lo-trinh-luong-huu"
              className="transition hover:text-[#007A87]"
            >
              Lộ trình lương hưu
            </a>
          </nav>

          <a
            href="#calculator"
            className="rounded-lg bg-gradient-to-r from-[#0B4EA2] to-[#007A87] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:from-[#1479C9] hover:to-[#00A6B2]"
          >
            Tính toán ngay
          </a>
        </div>
      </header>

      <Hero stateSupport={STATE_SUPPORT} localSupport={LOCAL_SUPPORT} />

      <section
        id="calculator"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold text-slate-900">
            Tính Toán Mức Đóng &amp; Dự Tính Lương Hưu
          </h2>
          <p className="mt-2 text-base text-slate-700">
            Kéo chọn mức thu nhập làm căn cứ đóng và chọn số năm dự kiến tham
            gia để hoạch định kế hoạch hưu trí tương lai của bạn.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 border-b border-slate-100 pb-3 text-base font-extrabold text-slate-900">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E6F7F9] text-xs text-[#007A87]">
                  1
                </span>
                Cấu hình phương thức đóng phí bảo hiểm
              </h3>

              <div>
                <label className="mb-2 flex justify-between text-sm font-extrabold text-slate-900">
                  <span>Thu nhập tháng chọn làm căn cứ đóng:</span>
                  <span className="text-lg font-black text-[#0B4EA2]">
                    {formatVND(selectedIncome)}
                  </span>
                </label>

                <input
                  type="range"
                  min={MIN_INCOME}
                  max={MAX_INCOME}
                  step={STEP}
                  value={selectedIncome}
                  onChange={(e) => setSelectedIncome(Number(e.target.value))}
                  className="h-2.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#007A87]"
                />

                <div className="mt-2 flex justify-between text-xs font-medium text-slate-600">
                  <span>Tối thiểu: {formatVND(MIN_INCOME)}</span>
                  <span>Tối đa: {formatVND(MAX_INCOME)}</span>
                </div>

                <div className="mt-4">
                  <span className="mb-2 block text-xs font-bold text-slate-600">
                    Mốc thu nhập tham khảo nhanh:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      2200000, 5000000, 10000000, 20000000, 30000000,
                      40000000, 50600000,
                    ].map((val) => (
                      <button
                        key={val}
                        onClick={() => setSelectedIncome(val)}
                        className={`rounded-lg border-2 px-3 py-1.5 text-xs font-bold transition ${
                          selectedIncome === val
                            ? 'border-[#007A87] bg-gradient-to-r from-[#0B4EA2] to-[#007A87] text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-[#00A6B2] hover:bg-[#E6F7F9]'
                        }`}
                      >
                        {formatVND(val)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-3 block text-sm font-extrabold text-slate-900">
                  Chọn phương thức đóng (Chu kỳ thanh toán):
                </label>

                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {PAYMENT_CYCLES.map((cycle) => (
                    <button
                      key={cycle.months}
                      onClick={() => setSelectedCycle(cycle.months)}
                      className={`flex flex-col justify-between rounded-xl border-2 p-2.5 text-left transition ${
                        selectedCycle === cycle.months
                          ? 'border-[#007A87] bg-[#E6F7F9] text-slate-900 ring-2 ring-[#00A6B2]/25'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-[#00A6B2]'
                      }`}
                    >
                      <span className="text- font-bold uppercase text-slate-400">
                        Chu kỳ
                      </span>
                      <span className="mt-1 text-xs font-extrabold">
                        {cycle.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 border-b border-slate-100 pb-3 text-base font-extrabold text-slate-900">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E6F7F9] text-xs text-[#007A87]">
                  2
                </span>
                Thời gian tích lũy đóng BHXH dự kiến
              </h3>

              <div>
                <label className="mb-2 block text-sm font-extrabold text-slate-900">
                  Giới tính người tham gia bảo hiểm:
                </label>

                <div className="flex gap-4">
                  {(['Nam', 'Nữ'] as const).map((item) => (
                    <label
                      key={item}
                      className="flex cursor-pointer items-center gap-2.5 text-sm font-bold text-slate-800"
                    >
                      <input
                        type="radio"
                        name="gender"
                        checked={gender === item}
                        onChange={() => handleGenderChange(item)}
                        className="h-4 w-4 border-slate-300 text-[#007A87] focus:ring-[#00A6B2]"
                      />
                      {item}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 flex justify-between text-sm font-extrabold text-slate-900">
                  <span>Tổng thời gian đóng BHXH:</span>
                  <span className="text-lg font-black text-[#0B4EA2]">
                    {yearsOfContribution} năm
                  </span>
                </label>

                <input
                  type="range"
                  min={15}
                  max={gender === 'Nam' ? 35 : 30}
                  step={1}
                  value={yearsOfContribution}
                  onChange={(e) =>
                    setYearsOfContribution(Number(e.target.value))
                  }
                  className="h-2.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#0B4EA2]"
                />

                <div className="mt-2 flex justify-between text-xs font-medium text-slate-600">
                  <span>Tối thiểu: 15 năm</span>
                  <span>
                    Đạt tỷ lệ tối đa (75%):{' '}
                    {gender === 'Nam' ? '35 năm' : '30 năm'}
                  </span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#B9D9F2] bg-[#EAF3FC] p-4 font-medium">
                  <span className="mb-1 block text-xs font-bold text-[#0B4EA2]">
                    Tỷ lệ hưởng lương hưu hằng tháng
                  </span>
                  <span className="block text-2xl font-black text-[#0B4EA2]">
                    {pensionCalculations.rate}%
                  </span>
                  <p className="mt-2 text- leading-relaxed text-slate-600">
                    {gender === 'Nam' ? (
                      <>
                        Lao động <strong>Nam</strong> đóng 15 năm hưởng{' '}
                        <strong>40%</strong>. Từ năm 16 đến 20, mỗi năm cộng{' '}
                        <strong>1%</strong>. Từ năm thứ 21 trở đi, mỗi năm cộng{' '}
                        <strong>2%</strong>, đạt tối đa <strong>75%</strong>{' '}
                        khi đóng đủ{' '}
                        <strong className="text-[#007A87]">35 năm</strong>.
                      </>
                    ) : (
                      <>
                        Lao động <strong>Nữ</strong> đóng 15 năm hưởng ngay{' '}
                        <strong>45%</strong>. Từ năm thứ 16 trở đi, mỗi năm
                        cộng <strong>2%</strong>, đạt tối đa{' '}
                        <strong>75%</strong> khi đóng đủ{' '}
                        <strong className="text-[#007A87]">30 năm</strong>.
                      </>
                    )}
                  </p>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-[#A7E3E8] bg-[#E6F7F9] p-4">
                  <div>
                    <span className="mb-1 block text-xs font-bold text-[#007A87]">
                      Mức lương hưu nhận hàng tháng
                    </span>
                    <span className="block text-2xl font-black text-[#007A87]">
                      {formatVND(pensionCalculations.pensionAmount)}
                    </span>
                  </div>
                  <p className="mt-2 text- font-semibold leading-relaxed text-slate-600">
                    Đã áp dụng{' '}
                    <strong>
                      hệ số trượt giá trị tiền tệ là {INFLATION_COEFFICIENT}
                    </strong>{' '}
                    để bảo toàn giá trị đồng tiền trước khi nhân tỷ lệ hưu trí.
                  </p>
                </div>
              </div>

              <p className="border-t border-slate-100 pt-3 text- font-bold leading-relaxed text-rose-700">
                ⚠ Chú ý: Mức lương hưu sau này được tính dựa vào Hệ số trượt
                giá hàng năm theo quy định của Nhà nước, vì vậy mức lương hưu
                được tính trên đây chỉ là dự kiến tại năm tra cứu.
              </p>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-[#A7E3E8] bg-gradient-to-r from-[#EAF3FC] to-[#E6F7F9] p-4">
              <HeartHandshake className="mt-0.5 h-6 w-6 shrink-0 text-[#007A87]" />
              <div>
                <h4 className="text-sm font-extrabold text-[#0B4EA2]">
                  Quyền lợi y tế đi kèm khi nhận lương hưu
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  Ngay khi bắt đầu hưởng lương hưu, bạn được{' '}
                  <strong>cấp thẻ BHYT miễn phí trọn đời</strong> với mức hưởng{' '}
                  <strong>
                    95% chi phí khám chữa bệnh đúng tuyến
                  </strong>
                  , vượt trội hơn thẻ BHYT tự nguyện hộ gia đình thông thường
                  (80%).
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 rounded-2xl border-2 border-[#007A87] bg-white p-6 shadow-md lg:col-span-5">
            <div>
              <h3 className="mb-6 flex items-center gap-2 text-lg font-extrabold text-[#0B4EA2]">
                <Calculator className="h-5 w-5 text-[#007A87]" />
                Kết quả dự tính đóng phí
              </h3>

              <div className="space-y-4 text-sm text-slate-800">
                <div className="flex justify-between border-b border-slate-200 pb-3">
                  <span className="font-bold text-slate-600">
                    Mức thu nhập đăng ký
                  </span>
                  <span className="font-extrabold text-slate-900">
                    {formatVND(selectedIncome)}
                  </span>
                </div>

                <div className="flex justify-between border-b border-slate-200 pb-3">
                  <span className="font-bold text-slate-600">
                    Mức đóng cơ sở (22%)
                  </span>
                  <span className="font-extrabold text-slate-900">
                    {formatVND(calculations.rawContribution)}/tháng
                  </span>
                </div>

                <div className="flex justify-between border-b border-slate-200 pb-3 text-[#007A87]">
                  <span className="font-bold">Ngân sách hỗ trợ giảm trừ</span>
                  <span className="font-extrabold">
                    -{formatVND(calculations.totalSupport)}/tháng
                  </span>
                </div>

                <div className="flex justify-between border-b border-slate-200 pb-3 font-bold">
                  <span>Mức đóng thực tế (1 tháng)</span>
                  <span className="text-base font-black text-[#007A87]">
                    {formatVND(calculations.monthlyContribution)}/tháng
                  </span>
                </div>

                <div className="flex justify-between py-2 font-bold text-slate-600">
                  <span>Phương thức đóng đã chọn</span>
                  <span className="font-extrabold text-slate-900">
                    {selectedCycle === 1
                      ? 'Hàng tháng'
                      : `${selectedCycle} tháng`}
                  </span>
                </div>
              </div>
            </div>

            {calculations.isDiscounted && (
              <div className="flex items-start gap-2 rounded-xl border border-[#B9D9F2] bg-[#EAF3FC] p-3.5 text-xs text-[#0B4EA2]">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1479C9]" />
                <div>
                  <p className="font-bold">
                    Áp dụng ưu đãi chiết khấu trả trước:
                  </p>
                  <p className="mt-1 leading-relaxed">
                    Đã áp dụng giảm chiết khấu theo lãi suất đầu tư quỹ BHXH
                    bình quân năm trước (
                    {(MONTHLY_INTEREST_RATE * 12 * 100).toFixed(1)}% / năm, tức
                    0.31% / tháng).
                  </p>
                  <p className="mt-1 font-bold text-[#007A87]">
                    Tiết kiệm thêm từ chiết khấu:{' '}
                    {formatVND(calculations.interestSaved)}
                  </p>
                </div>
              </div>
            )}

<div className="rounded-xl border border-[#A7E3E8] bg-gradient-to-br from-[#EAF3FC] to-[#E6F7F9] p-4 text-center">
  <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#007A87]">
    Tổng số tiền thực đóng
  </span>

  <span className="block bg-gradient-to-r from-[#0B4EA2] to-[#007A87] bg-clip-text text-3xl font-black text-transparent">
    {formatVND(calculations.totalPayment)}
  </span>

  <div className="mt-3 space-y-1 text-xs font-bold text-[#0B4EA2]">
    <p>
      Đã giảm hỗ trợ ngân sách:{' '}
      {formatVND(calculations.totalSupportSaved)}
    </p>

    {calculations.isDiscounted && (
      <p className="text-[#007A87]">
        Tiết kiệm thêm nhờ đóng trước:{' '}
        {formatVND(calculations.interestSaved)}
      </p>
    )}
  </div>
</div>

            <div className="space-y-2">
              <button
                onClick={handleCopyAndSendZalo}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0B4EA2] via-[#1479C9] to-[#007A87] px-4 py-3 font-extrabold text-white shadow-sm transition hover:brightness-110"
              >
                <MessageSquareShare className="h-5 w-5" />
                {copyStatus
                  ? 'Đã sao chép báo giá!'
                  : 'Sao chép & Gửi Zalo báo giá'}
              </button>
              <p className="text-center text- font-medium leading-relaxed text-slate-500">
                * Báo giá tự động cập nhật mức đóng phí, chiết khấu, hệ số
                trượt giá {INFLATION_COEFFICIENT} và lương hưu dự kiến.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <h4 className="mb-3 text-sm font-extrabold text-slate-900">
                Nhập thông tin khách hàng để gửi yêu cầu tư vấn:
              </h4>

              {submitted ? (
                <div className="flex items-center gap-2 rounded-lg border border-[#A7E3E8] bg-[#E6F7F9] p-3.5 text-xs font-bold text-[#007A87]">
                  <CheckCircle className="h-4 w-4 shrink-0" />
                  Gửi yêu cầu đăng ký tư vấn thành công! Nhân viên tư vấn sẽ
                  liên hệ lại sớm nhất.
                </div>
              ) : (
                <form onSubmit={handleSubmitLead} className="space-y-3">
                  <input
                    type="text"
                    placeholder="Họ và tên của bạn"
                    required
                    disabled={isSubmitting}
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    className="w-full rounded-lg border-2 border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-500 focus:border-[#007A87] focus:outline-none disabled:opacity-50"
                  />

                  <input
                    type="tel"
                    placeholder="Số điện thoại liên hệ"
                    required
                    disabled={isSubmitting}
                    value={leadPhone}
                    onChange={(e) => setLeadPhone(e.target.value)}
                    className="w-full rounded-lg border-2 border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-500 focus:border-[#007A87] focus:outline-none disabled:opacity-50"
                  />

                  {errorMessage && (
                    <p className="rounded border border-red-200 bg-red-50 p-2 text-xs font-bold text-red-600">
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-lg bg-gradient-to-r from-[#0B4EA2] to-[#007A87] py-3 text-sm font-extrabold text-white shadow-sm transition hover:brightness-110 disabled:opacity-60"
                  >
                    {isSubmitting
                      ? 'Đang gửi thông tin...'
                      : 'Gửi yêu cầu hỗ trợ ngay'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <TableLookup
        minIncome={MIN_INCOME}
        maxIncome={MAX_INCOME}
        step={STEP}
        stateSupport={STATE_SUPPORT}
        localSupport={LOCAL_SUPPORT}
        onSelectIncome={handleSelectIncomeFromTable}
      />
      <Benefits />
      <FaqSection />

      <footer className="border-t border-[#0B4EA2] bg-gradient-to-r from-[#062F5E] via-[#0B4EA2] to-[#005F6B] py-12 text-slate-100">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 lg:px-8 md:flex-row">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="h-6 w-6 text-[#A5F3FC]" />
            <span className="text-lg font-bold tracking-tight text-white">
              BHXH Tự Nguyện
            </span>
          </div>

          <div className="space-y-2 text-center text-xs text-slate-200 md:text-right">
            <p className="font-bold text-white">
              © 2026 Hệ thống tính toán BHXH trực tuyến.
            </p>
            <p className="max-w-xl leading-relaxed text-slate-300 md:ml-auto">
              Công cụ được Freelancer{' '}
              <a
                href="https://www.longwebstudio.io.vn/"
                className="font-bold text-[#A5F3FC] hover:text-white"
              >
                Long Web Studio
              </a>{' '}
              duy trì và hỗ trợ nhân viên thu BHXH, BHYT tư vấn khách hàng lựa
              chọn mức thu nhập và phương thức đóng phù hợp khi tham gia BHXH
              tự nguyện.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}