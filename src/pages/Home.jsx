import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import ItemCard from "../components/ItemCard.jsx";
import CategoryFilter from "../components/CategoryFilter.jsx";

export default function Home() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [settings, setSettings] = useState(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);

      const { data: cats } = await supabase
        .from("categories")
        .select("*")
        .order("id", { ascending: true });

      const { data: itms } = await supabase
        .from("items")
        .select("*")
        .order("id", { ascending: true });

      const { data: sets } = await supabase
        .from("settings")
        .select("*")
        .limit(1)
        .single();

      setCategories(cats || []);
      setItems(itms || []);
      setSettings(sets || null);
      setLoading(false);
    };

    fetchAll();
  }, []);

  const getCategoryName = (id) => {
    const c = categories.find((cat) => cat.id === id);
    return c ? c.name : "";
  };

  const filteredItems = selectedCategoryId
    ? items.filter((i) => i.category_id === selectedCategoryId)
    : items;

  // --------------------------
  // Opening hours logic
  // --------------------------
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  let isOpenByTime = true;

  if (settings && settings.opening_time && settings.closing_time) {
    const [oh, om] = settings.opening_time.split(":").map(Number);
    const [ch, cm] = settings.closing_time.split(":").map(Number);

    const openMinutes = oh * 60 + (om || 0);
    const closeMinutes = ch * 60 + (cm || 0);

    isOpenByTime =
      currentMinutes >= openMinutes && currentMinutes < closeMinutes;
  }

  const isForceClosed = settings?.is_force_closed ?? false;
  const finalIsOpen = isOpenByTime && !isForceClosed;

  // Status Text
  let statusText = "";

  if (isForceClosed) {
    statusText = "رستوران به صورت موقت تعطیل است.";
  } else if (!isOpenByTime && settings) {
    statusText = `در حال حاضر خارج از ساعت کاری هستیم (${settings.opening_time} تا ${settings.closing_time})`;
  } else {
    statusText = "پیتزاهای تازه در حال آماده شدن هستند 🍕";
  }

  // --------------------------
  // Render
  // --------------------------

  return (
    <>
      <section className="hero-card">
        <div>
          <div className="hero-title">خوش آمدید به پیتزا خانواده محشر</div>
          <div className="hero-subtitle">
            منوی ایتالیایی با مواد تازه و تم سبز، الهام‌گرفته از باغ‌های
            توسکانی.
          </div>

          <div
            className={
              "status-pill " + (finalIsOpen ? "status-open" : "status-closed")
            }
          >
            {finalIsOpen ? "باز هستیم" : "بسته هستیم"}
          </div>

          <p style={{ marginTop: "0.8rem", fontSize: "0.9rem" }}>
            {statusText}
          </p>

          {/* ⬇️ نمایش ساعت کاری — این بخش جدید است */}
          {settings && (
            <p
              style={{
                marginTop: "0.5rem",
                fontSize: "0.85rem",
                color: "#145c32",
                fontWeight: "600",
              }}
            >
              ساعت کاری: {settings.opening_time} تا {settings.closing_time}
            </p>
          )}
        </div>

        <div className="hero-image" />
      </section>

      <section>
        <h2 style={{ marginBottom: "0.7rem", color: "#145c32" }}>
          منوی رستوران
        </h2>

        <CategoryFilter
          categories={categories}
          activeCategoryId={selectedCategoryId}
          onChange={setSelectedCategoryId}
        />

        {loading ? (
          <p>در حال دریافت اطلاعات...</p>
        ) : filteredItems.length === 0 ? (
          <p>هیچ آیتمی برای نمایش وجود ندارد.</p>
        ) : (
          <div className="menu-grid">
            {filteredItems.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                categoryName={getCategoryName(item.category_id)}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
