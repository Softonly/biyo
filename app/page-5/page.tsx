"use client";

import Image from "next/image";
import Wrapper from "@/components/wrapper";
import { Button } from "@/components/ui/button";

import pag from "@/public/images/5.jpeg";

export default function Home() {
  return (
    <section className="flex flex-col lg:flex-row">
      <section className="flex h-screen w-full flex-col justify-between p-9 lg:h-auto">
        <Wrapper>
          <div className="mx-auto flex max-w-sm flex-col justify-between">
            <span
              className={`-mt-14 inline-block text-[40px] font-bold text-black dark:text-white`}
            >
              DNA’nın Özel Yapısı
            </span>
            <p className="pb-6 font-medium">
            &quot;Zıt Yönler: DNA’nın iki ipliği 5’den 3’e ve 3’den 5’e doğru ters yönde gider.&quot;
            </p>
            <p className="pb-6 font-medium">
            - &quot;Önemli Oranlar: A/T = 1, G/C = 1; Purinler (A, G) ile Pirimidinler (T, C) birbirine eşittir.&quot;
            </p>
            <p className="pb-6 font-medium">
            - &quot;Güçlü Nokta: Fosfat-şeker omurgası DNA’yı dayanıklı yapar.&quot;
            </p>
          </div>
        </Wrapper>
      </section>

      {/* second half */}

      <section className="hidden lg:flex h-screen w-full flex-col justify-center items-center bg-[#ffefd6] p-9">
        <Image src={pag} alt="Boy and girl playing with robot" />
      </section>
    </section>
  );
}
