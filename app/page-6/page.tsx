"use client";

import Image from "next/image";
import Wrapper from "@/components/wrapper";
import { Button } from "@/components/ui/button";

import pag from "@/public/images/6.jpg";

export default function Home() {
  return (
    <section className="flex flex-col lg:flex-row">
      <section className="flex h-screen w-full flex-col justify-between p-9 lg:h-auto">
        <Wrapper>
          <div className="mx-auto flex max-w-sm flex-col justify-between">
            <span
              className={`-mt-14 inline-block text-[40px] font-bold text-black dark:text-white`}
            >
              DNA’nın Önemi
            </span>
            <p className="pb-6 font-medium">
            &quot;Kalıtım: Hidrojen bağları sayesinde DNA kendini kopyalar ve genetik bilgiyi aktarır.&quot;
            &quot;Kaynak: Campbell, 2022, s. 86-87.&quot;
            &quot;https://www.pearson.com/us/higher-education/program/Pearson-Campbell-Biology-12th-Edition/PGM1979219.html&quot;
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
