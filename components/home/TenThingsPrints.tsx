// "10 things to know about Masters' Union" on /v1: each fact is a photo print
// with a white border, taped down at a slight angle, in a swiper
// (TenThingsRail.tsx). Picked from the /tentry trials on 2026-12-29; the
// homepage (/) still has the dark mosaic, TenThings.tsx. Same data as there.
import { TEN_THINGS } from "@/data/home/ten-things";
import TenThingsRail from "@/components/home/TenThingsRail";

export default function TenThingsPrints() {
  return (
    <TenThingsRail>
      {TEN_THINGS.map((item) => (
        <li key={item.n} className="ten-prints__card">
          <div className="ten-prints__print">
            <div className="ten-prints__photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={item.alt} loading="lazy" fetchPriority="low" decoding="async" draggable={false} />
            </div>
            <p className="ten-prints__figure">{item.figure}</p>
            <p className="ten-prints__label">{item.label}</p>
          </div>
        </li>
      ))}
    </TenThingsRail>
  );
}
