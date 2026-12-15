"use client";

import { useId, useState, type CSSProperties } from "react";
import { calculate } from "@/lib/calculator";

const money = (value: number) => `US$${value.toLocaleString("es-MX")}`;

type SliderProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  format: (value: number) => string;
  onChange: (value: number) => void;
};

function TapeSlider({ label, value, min, max, format, onChange }: SliderProps) {
  const id = useId();
  const fill = `${((value - min) / (max - min)) * 100}%`;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold">
          {label}
        </label>
        <output htmlFor={id} className="display text-2xl tabular-nums">
          {format(value)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        className="tape-slider mt-1"
        style={{ "--fill": fill } as CSSProperties}
        min={min}
        max={max}
        value={value}
        aria-valuetext={format(value)}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

const PRICE = { min: 5, max: 100 };
const NEW_PRICE = { min: 5, max: 200 };

export default function Calculator() {
  const [price, setPrice] = useState(25);
  const [clients, setClients] = useState(8);
  const [newPrice, setNewPrice] = useState(40);
  const [investment, setInvestment] = useState(97);

  const result = calculate({ price, clientsPerWeek: clients, newPrice, investment });
  const scale = Math.max(result.monthlyNew, 1);
  const raised = result.monthlyDifference > 0;

  return (
    <section aria-labelledby="cuenta" className="bg-tape py-20 md:py-32">
      <div className="wrap">
        <h2 id="cuenta" className="display max-w-[14ch] text-[clamp(2.5rem,10vw,5.5rem)]">
          Haz la cuenta con tus números
        </h2>

        <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-7">
            <TapeSlider
              label="Cobras por sesión"
              value={price}
              {...PRICE}
              format={money}
              onChange={(value) => {
                setPrice(value);
                setNewPrice((current) => Math.max(current, value));
              }}
            />
            <TapeSlider
              label="Clientas por semana"
              value={clients}
              min={1}
              max={40}
              format={String}
              onChange={setClients}
            />
            <TapeSlider
              label="Lo que te gustaría cobrar"
              value={newPrice}
              {...NEW_PRICE}
              format={money}
              onChange={(value) => setNewPrice(Math.max(value, price))}
            />
            <TapeSlider
              label="Precio del curso que elijas"
              value={investment}
              min={67}
              max={150}
              format={money}
              onChange={setInvestment}
            />
          </div>

          <div>
            <dl className="space-y-5">
              <div>
                <dt className="font-semibold">Hoy, al mes</dt>
                <dd>
                  <span className="display text-3xl tabular-nums">{money(result.monthlyNow)}</span>
                  <span
                    aria-hidden
                    className="mt-2 block h-8 bg-ink transition-[width] duration-300 ease-out"
                    style={{ width: `${(result.monthlyNow / scale) * 100}%` }}
                  />
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Con tu nuevo precio, al mes</dt>
                <dd>
                  <span className="display text-3xl tabular-nums">{money(result.monthlyNew)}</span>
                  <span aria-hidden className="mt-2 block h-8 w-full bg-violet-bright" />
                </dd>
              </div>
            </dl>

            <div aria-live="polite" className="mt-10 space-y-4 text-xl leading-snug md:text-2xl">
              {raised ? (
                <p>
                  Son <strong>{money(result.monthlyDifference)} más al mes</strong> con las mismas{" "}
                  {clients === 1 ? "visitas" : `${clients} clientas por semana`}.
                </p>
              ) : (
                <p>Sube el precio que te gustaría cobrar para ver la diferencia.</p>
              )}
              {result.clientsForSameIncome < clients && (
                <p>
                  O ganas lo de hoy <strong>atendiendo a {result.clientsForSameIncome}</strong> en vez de a{" "}
                  {clients}.
                </p>
              )}
              <p>
                El curso se paga con{" "}
                <strong>
                  {result.sessionsToRecoup} {result.sessionsToRecoup === 1 ? "sesión" : "sesiones"}
                </strong>{" "}
                a tu precio actual.
              </p>
            </div>

            <p className="mt-8 max-w-[34rem] text-base leading-relaxed">
              Es una cuenta con tus números, no una promesa de ingresos. No descuenta insumos, renta ni
              impuestos. Los cursos de la academia van de US$67 a US$150.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
