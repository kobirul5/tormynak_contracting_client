import FooterColumns from "./components/FooterColumns";

export default function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto w-[min(1240px,calc(100%-64px))] max-[850px]:w-[calc(100%-44px)] max-[620px]:w-[calc(100%-40px)]">
        <FooterColumns />

        <div className="flex items-center justify-between border-t border-[#e9edf1] py-4 pb-5 text-[10px] text-[#788594] max-[620px]:flex-col max-[620px]:items-start max-[620px]:gap-[13px]">
          <p>© 2026 Solenzé. All rights reserved.</p>
          <p>Made for everyday life <span className="text-[#087ef5]">♥</span></p>
        </div>
      </div>
    </footer>
  );
}
