import Link from "next/link";

export default function Footer() {
  return (
    <footer className="px-5 sm:px-8 lg:px-10 pt-24 pb-10 max-w-[1400px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
        <div className="max-w-md">
          <div className="font-display text-xl sm:text-2xl lowercase mb-5">
            wavr
          </div>
          <p className="text-neutral-600 text-[14px] leading-relaxed">
            A music platform built on Shelby decentralized storage. Artists
            upload once, set a subscription price for their catalog, and keep
            95% of every payment.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10 text-[13px]">
          <div>
            <div className="font-medium mb-4">Platform</div>
            <ul className="space-y-2.5 text-neutral-600">
              <li>
                <Link href="/" className="hover:text-black">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/artists" className="hover:text-black">
                  Artists
                </Link>
              </li>
              <li>
                <Link href="/#core" className="hover:text-black">
                  How it works
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-black">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-medium mb-4">Artists</div>
            <ul className="space-y-2.5 text-neutral-600">
              <li>
                <Link href="/upload" className="hover:text-black">
                  Upload music
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-black">
                  Earnings
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-black">
                  Analytics
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-black">
                  Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-medium mb-4">Legal</div>
            <ul className="space-y-2.5 text-neutral-600">
              <li>
                <Link href="#" className="hover:text-black">
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-black">
                  Terms of service
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-black">
                  Cookie policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-black">
                  Licenses
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mt-16 sm:mt-20 text-[12px] text-neutral-500">
        <span>© {new Date().getFullYear()} wavr. All rights reserved.</span>
        <span
          className="font-bold tracking-[0.2em] uppercase text-[12px]"
          style={{ color: "#00e5ff" }}
        >
          Powered by Shelby
        </span>
      </div>
    </footer>
  );
}
