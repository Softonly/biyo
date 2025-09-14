"use client";

import Image from "next/image";
import Link from "next/link";
import Wrapper from "@/components/wrapper";
import { Button } from "@/components/ui/button";

import pageA4 from "@/public/images/3.jpg";

export default function Home() {
  return (
    <section className="flex flex-col lg:flex-row">
      <section className="flex h-screen w-full flex-col justify-between p-9 lg:h-auto">
        <Wrapper>
          <div className="mx-auto flex max-w-sm flex-col justify-between">
            <span
              className={`-mt-14 inline-block text-[40px] font-bold text-black dark:text-white`}
            >
              DNA’nın Yapı Taşları
            </span>
            <p className="pb-6 font-medium">
            - &quot;Nükleotidler: DNA, şeker (deoksiriboz), fosfat ve dört bazdan (Adenin-A, Timin-T, Sitozin-C, Guanin-G) oluşan küçük birimlerden yapılır.&quot;
            </p>
            <p className="pb-6 font-medium">
            - &quot;Baz Çiftleri: A her zaman T ile, C her zaman G ile eşleşir ve bu eşleşme hidrojen bağlarıyla olur.&quot;
            </p>
            <p className="pb-6 font-medium">
            - &quot;Omurga: Şeker ve fosfatlar birleşerek DNA’nın sağlam iskeletini oluşturur.&quot;
            </p>
          </div>
        </Wrapper>
      </section>

      {/* second half */}

      <section className="hidden lg:flex h-screen w-full flex-col justify-center items-center bg-[#ffefd6] p-9">
        <Image src={pageA4} alt="Boy and girl playing with robot" />
      </section>
    </section>
  );
}
