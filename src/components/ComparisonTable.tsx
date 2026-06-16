import { Product } from "../types";
import { fieldLabels } from "../data/products";

interface Props {
  products: Product[];
  onRemove: (id: string) => void;
}

function isDifferent(products: Product[], key: string): boolean {
  const vals = products.map((p) => String(p[key as keyof Product]));
  return new Set(vals).size > 1;
}

export function ComparisonTable({ products, onRemove }: Props) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 rounded-xl border border-border bg-white text-center">
        <p className="text-3xl mb-3">⚖️</p>
        <h3 className="text-sm font-semibold text-[#111] mb-1">
          No products selected
        </h3>
        <p className="text-xs text-[#888]">
          Go to catalog and select up to 3 products
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-white overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-120 border-collapse">
          <thead>
            <tr className="border-b border-border bg-bg">
              <th className="text-left px-5 py-3 text-xs font-semibold text-[#888] w-36">
                Feature
              </th>
              {products.map((p) => (
                <th key={p.id} className="px-4 py-3 min-w-40">
                  <div className="flex flex-col items-center gap-1 relative pr-5">
                    <button
                      onClick={() => onRemove(p.id)}
                      className="absolute top-0 right-0 w-5 h-5 rounded-full bg-[#f0f0f0] hover:bg-border text-[#888] text-[10px] transition-colors flex items-center justify-center"
                    >
                      ✕
                    </button>
                    <span className="text-[11px] text-[#888] font-medium">
                      {p.brand}
                    </span>
                    <span className="text-sm font-semibold text-[#111] text-center leading-tight">
                      {p.name}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {fieldLabels.map(({ key, label }) => {
              const diff = products.length > 1 && isDifferent(products, key);
              return (
                <tr
                  key={key}
                  className={[
                    "border-b border-[#f0f0f0]",
                    diff ? "bg-diff" : "",
                  ].join(" ")}
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      {diff && (
                        <span className="w-1 h-1 rounded-full bg-amber-400 shrink-0" />
                      )}
                      <span className="text-xs text-[#888] font-medium">
                        {label}
                      </span>
                    </div>
                  </td>
                  {products.map((p) => {
                    const raw = p[key as keyof Product];
                    const display =
                      key === "price"
                        ? `$${raw}`
                        : key === "rating"
                          ? `${raw} / 5`
                          : String(raw);
                    return (
                      <td key={p.id} className="px-4 py-3 text-center">
                        <span className="text-sm font-medium text-[#111]">
                          {display}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="px-5 py-2.5 border-t border-[#f0f0f0] flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
        <span className="text-xs text-[#888]">
          Yellow rows indicate different values
        </span>
      </div>
    </div>
  );
}
