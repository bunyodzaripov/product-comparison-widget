import { Product } from "../types";

interface Props {
  product: Product;
  isSelected: boolean;
  isFull: boolean;
  onToggle: (product: Product) => void;
}

export function ProductCard({ product, isSelected, isFull, onToggle }: Props) {
  const disabled = !isSelected && isFull;

  return (
    <div
      onClick={() => !disabled && onToggle(product)}
      className={[
        "relative flex flex-col bg-white rounded-xl border p-4 cursor-pointer transition-all duration-150",
        isSelected
          ? "border-black shadow-sm"
          : disabled
            ? "border-border opacity-40 cursor-not-allowed"
            : "border-border hover:border-[#bbb] hover:shadow-sm",
      ].join(" ")}
    >
      {/* Selected indicator */}
      {isSelected && (
        <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-black flex items-center justify-center">
          <span className="text-white text-[10px] font-bold">✓</span>
        </div>
      )}

      {/* Top: brand + name */}
      <div className="mb-3">
        <p className="text-xs text-[#888] font-medium mb-0.5">
          {product.brand}
        </p>
        <h3 className="text-sm font-semibold text-[#111] leading-snug">
          {product.name}
        </h3>
      </div>

      {/* Specs */}
      <div className="flex flex-col gap-1.5 mb-4">
        <SpecLine label="Display" value={product.display} />
        <SpecLine label="CPU" value={product.processor} />
        <SpecLine label="RAM" value={product.ram} />
        <SpecLine label="Battery" value={product.battery} />
      </div>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between border-t border-[#f0f0f0] pt-3">
        <span className="text-base font-bold text-[#111]">
          ${product.price}
        </span>
        <span className="text-xs text-[#888]">★ {product.rating}</span>
      </div>

      {/* Button */}
      <button
        disabled={disabled}
        onClick={(e) => {
          e.stopPropagation();
          if (!disabled) onToggle(product);
        }}
        className={[
          "mt-3 w-full py-2 rounded-lg text-sm font-medium transition-all duration-150",
          isSelected
            ? "bg-[#f0f0f0] text-[#111] hover:bg-border"
            : disabled
              ? "bg-[#f5f5f5] text-[#bbb] cursor-not-allowed"
              : "bg-[#111] text-white hover:bg-[#333]",
        ].join(" ")}
      >
        {isSelected ? "Remove" : disabled ? "Limit reached" : "Add to compare"}
      </button>
    </div>
  );
}

function SpecLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-1.5">
      <span className="text-[11px] text-[#aaa] w-12 shrink-0">{label}</span>
      <span className="text-[11px] text-[#555] truncate">{value}</span>
    </div>
  );
}
