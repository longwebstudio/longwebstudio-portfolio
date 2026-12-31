import { ImageResponse } from 'next/server';

// import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Công cụ tính mức đóng BHXH tự nguyện từ 01/01/2027 - ANLO';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

// Màu nhận diện ANLO
const ANLO = {
  blue: '#0B4EA2',
  blueLight: '#1479C9',
  teal: '#007A87',
  cyan: '#00A6B2',
  cyanLight: '#A5F3FC',
  white: '#FFFFFF',
};

export default async function Image() {
  // Tải font hỗ trợ tiếng Việt (Be Vietnam Pro) để tránh lỗi dấu khi render Edge
  const [fontBold, fontBlack] = await Promise.all([
    fetch(
      'https://jsdelivr.net'
    ).then((res) => res.arrayBuffer()),
    fetch(
      'https://jsdelivr.net'
    ).then((res) => res.arrayBuffer()),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          backgroundImage: `linear-gradient(135deg, ${ANLO.blue} 0%, ${ANLO.blueLight} 38%, ${ANLO.teal} 72%, ${ANLO.cyan} 100%)`,
          padding: '72px 80px',
          boxSizing: 'border-box',
          fontFamily: '"Be Vietnam Pro", sans-serif',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          {/* Logo ANLO: chuông nhắc hạn + chữ A */}
          <div
            style={{
              width: '72px',
              height: '72px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: ANLO.white,
              borderRadius: '999px',
            }}
          >
            <svg
              width="46"
              height="46"
              viewBox="0 0 24 24"
              fill="none"
              stroke={ANLO.teal}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 16.5c-1.2-1.5-2-3.4-2-6a4 4 0 0 0-8 0c0 2.6-.8 4.5-2 6Z" />
              <path d="M5 16.5h14" />
              <path d="M10 20a2 2 0 0 0 4 0" />
              <path d="m9.5 14 2.5-5 2.5 5" />
              <path d="M10.4 12.2h3.2" />
            </svg>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            <span
              style={{
                fontSize: '34px',
                fontWeight: 900,
                color: ANLO.white,
                letterSpacing: '3px',
                lineHeight: 1,
              }}
            >
              ANLO
            </span>
            <span
              style={{
                fontSize: '19px',
                fontWeight: 700,
                color: ANLO.cyanLight,
                letterSpacing: '1px',
              }}
            >
              SỔ NHẮC TÁI TỤC BẢO HIỂM
            </span>
          </div>
        </div>

        {/* Nội dung chính */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          <h1
            style={{
              fontSize: '64px',
              fontWeight: 900,
              color: ANLO.white,
              margin: 0,
              lineHeight: 1.15,
            }}
          >
            Bảng Tính Mức Đóng BHXH
          </h1>
          <p
            style={{
              fontSize: '30px',
              fontWeight: 700,
              color: ANLO.cyanLight,
              margin: 0,
            }}
          >
            Cập nhật từ 01/01/2027 • Đóng thấp nhất 290.400đ/tháng
          </p>
          <p
            style={{
              fontSize: '23px',
              fontWeight: 700,
              color: '#E0F2FE',
              margin: 0,
              maxWidth: '960px',
              lineHeight: 1.5,
            }}
          >
            Thu nhập thấp nhất 2.200.000đ/tháng • Nhà nước và Hà Nội hỗ trợ 193.600đ/tháng • Tự động tính chiết khấu đóng trước 2 - 5 năm
          </p>
        </div>

        {/* Footer */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid rgba(255,255,255,0.35)',
            paddingTop: '28px',
          }}
        >
          <span
            style={{
              fontSize: '20px',
              color: ANLO.white,
              fontWeight: 700,
            }}
          >
            longwebstudio.io.vn/tinh-bhxh-tu-nguyen
          </span>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '20px',
              color: '#E0F2FE',
            }}
          >
            <span>by</span>
            <strong
              style={{
                color: ANLO.white,
                fontWeight: 700,
              }}
            >
              Long Web Studio
            </strong>
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: 'Be Vietnam Pro',
          data: fontBold,
          style: 'normal',
          weight: 700,
        },
        {
          name: 'Be Vietnam Pro',
          data: fontBlack,
          style: 'normal',
          weight: 900,
        },
      ],
    }
  );
}
