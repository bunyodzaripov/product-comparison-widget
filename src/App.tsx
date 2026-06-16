import { useState } from "react";
import { products } from "./data/products";
import { useComparison } from "./hooks/useComparison";
import { ProductCard } from "./components/ProductCard";
import { ComparisonTable } from "./components/ComparisonTable";

type View = "catalog" | "compare";

export default function App() {
  const [view, setView] = useState<View>(() => {
    return (localStorage.getItem("active_view") as View) ?? "catalog";
  });

  const changeView = (v: View) => {
    localStorage.setItem("active_view", v);
    setView(v);
  };
  const { selectedProducts, toggleProduct, removeProduct, isSelected, isFull } =
    useComparison(products);

  const count = selectedProducts.length;

  return (
    <div className="min-h-screen bg-bg text-[#111]">
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-50">
        <div
          className="max-w-6xl mx-auto px-5 h-13 flex items-center justify-between gap-4"
          style={{ height: 52 }}
        >
          <span className="font-bold text-sm tracking-tight">CompareKit</span>

          <nav className="flex items-center gap-1">
            <NavBtn
              active={view === "catalog"}
              onClick={() => changeView("catalog")}
            >
              Catalog
            </NavBtn>
            <NavBtn
              active={view === "compare"}
              onClick={() => changeView("compare")}
            >
              Compare{" "}
              {count > 0 && <span className="ml-1 text-[#888]">({count})</span>}
            </NavBtn>
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-5 py-8">
        {view === "catalog" ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-xl font-bold">Smartphones</h1>
                <p className="text-sm text-[#888] mt-0.5">
                  {count === 0
                    ? "Select up to 3 products to compare"
                    : `${count} of 3 selected`}
                </p>
              </div>
              {count > 0 && (
                <button
                  onClick={() => changeView("compare")}
                  className="px-4 py-2 bg-[#111] text-white text-sm font-medium rounded-lg hover:bg-[#333] transition-colors"
                >
                  View comparison →
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isSelected={isSelected(product.id)}
                  isFull={isFull}
                  onToggle={toggleProduct}
                />
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-xl font-bold">Comparison</h1>
                <p className="text-sm text-[#888] mt-0.5">
                  {count === 0
                    ? "No products selected"
                    : `${count} product${count > 1 ? "s" : ""} selected`}
                </p>
              </div>
              <button
                onClick={() => changeView("catalog")}
                className="px-4 py-2 bg-white border border-border text-sm text-[#555] rounded-lg hover:border-[#bbb] transition-colors"
              >
                ← Back
              </button>
            </div>

            <ComparisonTable
              products={selectedProducts}
              onRemove={removeProduct}
            />
          </>
        )}
      </main>
    </div>
  );
}

function NavBtn({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={[
        "px-4 py-1.5 rounded-lg text-sm font-medium transition-colors",
        active ? "bg-[#111] text-white" : "text-[#888] hover:text-[#111]",
      ].join(" ")}
    >
      {children}
    </button>
  );
}
