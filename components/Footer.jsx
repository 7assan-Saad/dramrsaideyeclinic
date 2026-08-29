import Image from "next/image";
import { MapPin, PhoneCall, CalendarClock, ExternalLink } from "lucide-react";
import Container from "./Container";

export default function Footer({ t }) {
  const googleMapsLink = "https://maps.app.goo.gl/nvRqVx5bsUspinSL7";
  return (
    <footer id="footer" className="pt-16 pb-8 lg:pt-24 bg-gradient text-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* القسم الأول: اللوجو والوصف */}
          <div className="space-y-4 mx-auto">
            <div>
              <Image
                src="/logo-whaite.png"
                width={200}
                height={100}
                quality={100}
                alt="Logo"
                className="object-contain block w-auto h-auto"
                priority
              />
            </div>
            <p className="max-w-md">{t.des}</p>

            <ul className="flex align-center justify-between w-36">

              <a href="https://www.facebook.com/ameryaeyecenter/" target="_blank"
                className="bg-white rounded-full w-11 h-11 flex align-center justify-center">
                <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="25">
                  <title>Facebook</title>
                  <path fill="#1877F2" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>
                </svg>
              </a>

              <a href="https://youtube.com/@amrsaid9611" target="_blank"
                className="bg-white rounded-full w-11 h-11 flex align-center justify-center">
                <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="25">
                  <title>YouTube</title>
                  <path fill="#FF0000" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>

              <a href="https://www.tiktok.com/@amrsaid7352" target="_blank"
                className="bg-white rounded-full w-11 h-11 flex align-center justify-center">
                <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="25">
                  <title>TikTok</title>
                  <path fill="#FD495C" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                </svg>
              </a>

            </ul>
            
          </div>

          {/* القسم الثاني: التواصل */}
          <div className="space-y-4 mx-auto">
            <h3 className="text-xl font-semibold">{t.contactTitle}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="flex-shrink-0 w-5 h-5 mt-0.5" />
                <span className="max-w-md">{t.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <PhoneCall className="flex-shrink-0 w-5 h-5" />
                <span className="">{t.phones.phone1}</span>
                <span>-</span>
                <span className="">{t.phones.phone2}</span>
              </li>
              <li className="flex items-start gap-3">
                <CalendarClock className="flex-shrink-0 w-5 h-5 mt-0.5" />
                <div className="">
                  <p>{t.appointmentDays}</p>
                  <p>{t.appointmentWednesday}</p>
                  <p className="">{t.appointmentNote}</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 28.3 28.3"
                  width="16"
                  height="16"
                  fill="#fff"
                >
                  <path d="M23.9,8.9c-1.2,0-2.5,0-3.8,0c0-0.3,0-0.6,0-0.9c-0.1-1.7-1.3-3.1-2.9-3.5c-0.6-0.2-1.2-0.2-1.9-0.2
                    c-2.4,0-4.1,1.7-4.1,4.1c0,2,0,3.9,0,5.9c0,0.2,0,0.4,0,0.6c2.7,0,5.3,0,7.9,0c0,1,0,1.8,0,2.8c-2.7,0-5.3,0-7.9,0
                    c0,0.8,0,1.6,0,2.4c0,1.5-0.1,3-1.5,4.1c4.8,0,9.4,0,14,0c0,1.2,0,2.4,0,3.6c-6.4-0.1-12.8-0.1-19.2-0.1c0-1.2,0-2.4,0-3.6
                    c1.6,0,2.6-0.6,2.8-2.1c0.2-1.4,0-2.9,0-4.4c-0.8,0-1.5,0-2.3,0c0-1,0-1.9,0-2.8c0.8,0,1.6,0,2.4,0c0-0.3,0-0.5,0-0.8
                    c0-2.2,0-4.3,0.1-6.5c0.1-3,2-5.4,4.9-6.3c1.6-0.5,3.3-0.5,5-0.3c2.9,0.3,5.1,2.2,6,4.9C23.9,7.3,23.9,8.9,23.9,8.9z"/>
                </svg>
                <span className="">{t.fee}</span>
              </li>
            </ul>
          </div>

          {/* القسم الثالث: رابط الموقع */}
          <div>
            <a href={googleMapsLink} target="_blank" className="block relative w-full h-[220px]">
              <Image
                src="/location.png"
                sizes="400px"
                fill
                quality={100}
                priority
                alt="location"
                className="object-contain block overflow-hidden"
              />
            </a>
            <a href={googleMapsLink} target="_blank">
              <span className="flex items-center justify-center w-full max-w-[525px] mt-4 lg:mt-4 mx-auto py-2
              rounded-2xl border border-white hover:bg-primary focus:bg-primary">
                {t.locationButton}
                <ExternalLink className="w-4 h-4 ms-1"/>
              </span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-10 border-t border-white/50 mt-12 pt-7 text-center">

          <div className="min-w-max flex items-center justify-center lg:justify-start text-xs sm:text-base">
            <p>&copy; {new Date().getFullYear()}</p>
            <p className="ms-1">{t.copyright}</p>
          </div>

          <p className="text-sm sm:text-base lg:ms-auto">
            <span>{t.dev.devBy}</span>
            <a href="https://wa.me/+201060344718" target="_blank" className="text-semibold underline decoration-solid">
              {t.dev.devName}
            </a>
          </p>

        </div>

      </Container>
    </footer>
  );
}
