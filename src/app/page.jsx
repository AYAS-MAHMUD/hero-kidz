import Banner from "@/components/Banner";
import Products from "@/components/Products";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <section className="space-y-15">
        <Banner/>
        <Products/>
      </section>
    </div>
  );
}
