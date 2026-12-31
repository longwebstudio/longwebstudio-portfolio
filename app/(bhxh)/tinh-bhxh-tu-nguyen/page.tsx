import type { Metadata } from 'next';
import CalculatorLandingPage from './CalculatorLandingPage';

const pageUrl =
  'https://www.longwebstudio.io.vn/tinh-bhxh-tu-nguyen';

const title =
  'Công cụ tính mức đóng BHXH tự nguyện từ 01/01/2027 | ANLO';

const description =
  'Tính nhanh mức đóng BHXH tự nguyện từ 01/01/2027. Mức thấp nhất tại Hà Nội 290.400đ/tháng sau hỗ trợ 193.600đ. Tự động tính đóng hàng tháng, 3 tháng, 6 tháng, 12 tháng và chiết khấu đóng trước 2 - 5 năm.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.longwebstudio.io.vn'),

  title,
  description,

  keywords: [
    'bhxh tự nguyện',
    'tính mức đóng bhxh tự nguyện',
    'mức đóng bhxh tự nguyện 2027',
    'bhxh tự nguyện từ 01/01/2027',
    'đóng bhxh tự nguyện 290400',
    'đóng bhxh tự nguyện 5 năm',
    'chiết khấu đóng trước bhxh',
    'bảo hiểm xã hội tự nguyện',
    'công cụ tính bhxh',
    'tra cứu mức đóng bhxh',
    'ANLO',
  ],

  alternates: {
    canonical: pageUrl,
  },

  openGraph: {
    title,
    description:
      'Cập nhật mức đóng BHXH tự nguyện từ 01/01/2027: thấp nhất 290.400đ/tháng tại Hà Nội. Tự động tính chiết khấu đóng trước 2 - 5 năm và dự tính lương hưu.',
    url: pageUrl,
    siteName: 'ANLO - Long Web Studio',
    locale: 'vi_VN',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title,
    description:
      'Mức đóng BHXH tự nguyện thấp nhất từ 01/01/2027 tại Hà Nội là 290.400đ/tháng. Tính nhanh mức đóng và chiết khấu đóng trước 2 - 5 năm.',
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return <CalculatorLandingPage />;
}