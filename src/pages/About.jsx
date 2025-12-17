import React from "react";

export default function About() {
  return (
    <section className="hero-card">
      <div>
        <h1 className="hero-title">درباره پیتزا خانواده محشر</h1>
        <p className="hero-subtitle">
          ما یک پیتزاخانه کوچک و خانوادگی هستیم که با الهام از پیتزاهای ناپلی و
          استفاده از مواد اولیه تازه، تلاش می‌کنیم تجربه‌ای گرم و صمیمی برای شما
          بسازیم.
        </p>
        <p style={{ fontSize: "0.9rem", lineHeight: 1.8 }}>
          خمیر ما هر روز به صورت تازه ورز داده می‌شود، سس گوجه‌فرنگی با دستور
          خانگی تهیه می‌شود و سبزیجات سبز رنگ، نماد هویت سبز رستوران ما هستند.
          تمرکز ما روی منوی کوچک اما باکیفیت است؛ پیتزا، سالاد و نوشیدنی‌هایی که
          به خوبی با حال‌وهوای ایتالیایی هماهنگ هستند.
        </p>
      </div>
      <div className="hero-image" />
    </section>
  );
}
