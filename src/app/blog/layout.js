import { fontVars } from "@/app/fonts";
import Navbar from "@/components/MAD COMPANY/Navbar";
import Footer from "@/components/home/Footer";
import "@/components/home/home.css";
import "@/components/Blog/blog.css";

export default function BlogLayout({ children }) {
  return (
    <div className={`bl ${fontVars}`}>
      <Navbar adaptive />
      <main>{children}</main>
      <div className="mx"><Footer films /></div>
    </div>
  );
}
