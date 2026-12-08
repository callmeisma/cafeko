import { Link } from "react-router-dom";
import { useCopy } from "../content/home";

export default function Cta() {
  const t = useCopy().cta;

  return (
    <section className="px-6 pb-16 pt-16 lg:px-12">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-6 rounded-[24px] bg-c-blue px-8 py-12 text-c-beige md:flex-row lg:px-14">
        <h2 className="font-chunko tracking-[0.04em] text-4xl uppercase leading-[0.9] md:text-6xl">{t.title}</h2>
        <Link to="/menu" className="whitespace-nowrap rounded-full bg-c-beige px-8 py-4 font-boyrun text-lg uppercase md:text-xl text-c-blue">
          {t.button}
        </Link>
      </div>
    </section>
  );
}
