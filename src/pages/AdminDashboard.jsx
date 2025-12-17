import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [settings, setSettings] = useState({
    opening_time: "11:00",
    closing_time: "23:00",
    is_force_closed: false,
  });

  const [catName, setCatName] = useState("");
  const [itemForm, setItemForm] = useState({
    name: "",
    description: "",
    price: "",
    image_url: "",
    category_id: "",
  });

  useEffect(() => {
    if (!isAdmin) return;
    const fetchAll = async () => {
      const { data: cats } = await supabase
        .from("categories")
        .select("*")
        .order("id", { ascending: true });

      const { data: itms } = await supabase
        .from("items")
        .select("*")
        .order("id", { ascending: true });

      let { data: sets } = await supabase
        .from("settings")
        .select("*")
        .limit(1)
        .single();

      if (!sets) {
        // create default settings row
        const { data: newSet } = await supabase
          .from("settings")
          .insert([
            {
              opening_time: "11:00",
              closing_time: "23:00",
              is_force_closed: false,
            },
          ])
          .select()
          .single();
        sets = newSet;
      }

      setCategories(cats || []);
      setItems(itms || []);
      setSettings(sets);
    };

    fetchAll();
  }, [isAdmin]);

  if (!isAdmin) {
    return (
      <section
        className="hero-card"
        style={{ maxWidth: 500, margin: "0 auto" }}
      >
        <div>
          <h1 className="hero-title">دسترسی غیرمجاز</h1>
          <p className="hero-subtitle">
            برای ورود به بخش مدیریت باید به عنوان مدیر وارد شوید.
          </p>
          <button onClick={() => navigate("/")} className="admin-button-main">
            بازگشت به صفحه اصلی
          </button>
        </div>
      </section>
    );
  }

  const reloadItems = async () => {
    const { data: itms } = await supabase
      .from("items")
      .select("*")
      .order("id", { ascending: true });
    setItems(itms || []);
  };

  const reloadCategories = async () => {
    const { data: cats } = await supabase
      .from("categories")
      .select("*")
      .order("id", { ascending: true });
    setCategories(cats || []);
  };

  // Category handlers
  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!catName.trim()) return;
    await supabase.from("categories").insert([{ name: catName.trim() }]);
    setCatName("");
    reloadCategories();
  };

  const handleDeleteCategory = async (id) => {
    await supabase.from("categories").delete().eq("id", id);
    reloadCategories();
    reloadItems();
  };

  // Item handlers
  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!itemForm.name || !itemForm.price || !itemForm.category_id) return;
    const priceInt = parseInt(itemForm.price, 10) || 0;
    await supabase.from("items").insert([
      {
        name: itemForm.name,
        description: itemForm.description || null,
        price: priceInt,
        image_url:
          itemForm.image_url ||
          "https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=800",
        category_id: Number(itemForm.category_id),
        is_available: true,
      },
    ]);
    setItemForm({
      name: "",
      description: "",
      price: "",
      image_url: "",
      category_id: "",
    });
    reloadItems();
  };

  const toggleAvailability = async (item) => {
    await supabase
      .from("items")
      .update({ is_available: !item.is_available })
      .eq("id", item.id);
    reloadItems();
  };

  const deleteItem = async (id) => {
    await supabase.from("items").delete().eq("id", id);
    reloadItems();
  };

  const changePrice = async (item, newPriceStr) => {
    const newPrice = parseInt(newPriceStr, 10) || item.price;
    await supabase.from("items").update({ price: newPrice }).eq("id", item.id);
    reloadItems();
  };

  // Settings handlers
  const saveSettings = async (e) => {
    e.preventDefault();
    await supabase
      .from("settings")
      .update({
        opening_time: settings.opening_time,
        closing_time: settings.closing_time,
        is_force_closed: settings.is_force_closed,
      })
      .eq("id", settings.id);
    alert("تنظیمات ذخیره شد.");
  };

  return (
    <>
      <section className="admin-card">
        <h1 className="hero-title">پنل مدیریت رستوران</h1>
        <p className="hero-subtitle">
          افزودن و ویرایش آیتم‌های منو، دسته‌بندی‌ها و وضعیت باز بودن رستوران.
        </p>
      </section>

      <section className="admin-card">
        <div className="admin-section-title">تنظیم ساعت کاری و وضعیت</div>
        <form onSubmit={saveSettings} className="admin-form">
          <label>
            ساعت شروع کار (HH:MM):
            <input
              className="admin-input"
              value={settings.opening_time || ""}
              onChange={(e) =>
                setSettings((s) => ({
                  ...s,
                  opening_time: e.target.value,
                }))
              }
            />
          </label>
          <label>
            ساعت پایان کار (HH:MM):
            <input
              className="admin-input"
              value={settings.closing_time || ""}
              onChange={(e) =>
                setSettings((s) => ({
                  ...s,
                  closing_time: e.target.value,
                }))
              }
            />
          </label>
          <label
            style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
          >
            <input
              type="checkbox"
              checked={settings.is_force_closed || false}
              onChange={(e) =>
                setSettings((s) => ({
                  ...s,
                  is_force_closed: e.target.checked,
                }))
              }
            />
            بستن موقت رستوران (حتی در ساعات کاری)
          </label>
          <button type="submit" className="admin-button-main">
            ذخیره تنظیمات
          </button>
        </form>
      </section>

      <section className="admin-card">
        <div className="admin-section-title">
          دسته‌بندی‌ها (پیتزا، نوشیدنی، سالاد و ...)
        </div>
        <form onSubmit={handleAddCategory} className="admin-form">
          <label>
            نام دسته‌بندی:
            <input
              className="admin-input"
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              placeholder="مثلاً پیتزا"
            />
          </label>
          <button type="submit" className="admin-button-main">
            افزودن دسته‌بندی
          </button>
        </form>

        <div className="admin-list">
          {categories.map((cat) => (
            <div key={cat.id} className="admin-list-row">
              <span>{cat.name}</span>
              <button
                className="admin-button-danger"
                onClick={() => handleDeleteCategory(cat.id)}
              >
                حذف
              </button>
            </div>
          ))}
          {categories.length === 0 && <div>هیچ دسته‌بندی‌ای ثبت نشده است.</div>}
        </div>
      </section>

      <section className="admin-card">
        <div className="admin-section-title">مدیریت آیتم‌های منو</div>
        <form onSubmit={handleAddItem} className="admin-form">
          <label>
            نام آیتم:
            <input
              className="admin-input"
              value={itemForm.name}
              onChange={(e) =>
                setItemForm((f) => ({ ...f, name: e.target.value }))
              }
              placeholder="پیتزا مارگاریتا"
            />
          </label>
          <label>
            توضیحات:
            <textarea
              className="admin-textarea"
              value={itemForm.description}
              onChange={(e) =>
                setItemForm((f) => ({
                  ...f,
                  description: e.target.value,
                }))
              }
            />
          </label>
          <label>
            قیمت (تومان):
            <input
              type="number"
              className="admin-input"
              value={itemForm.price}
              onChange={(e) =>
                setItemForm((f) => ({ ...f, price: e.target.value }))
              }
            />
          </label>
          <label>
            آدرس تصویر (URL):
            <input
              className="admin-input"
              value={itemForm.image_url}
              onChange={(e) =>
                setItemForm((f) => ({ ...f, image_url: e.target.value }))
              }
              placeholder="لینک تصویر غذا"
            />
          </label>
          <label>
            دسته‌بندی:
            <select
              className="admin-select"
              value={itemForm.category_id}
              onChange={(e) =>
                setItemForm((f) => ({ ...f, category_id: e.target.value }))
              }
            >
              <option value="">انتخاب دسته‌بندی</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className="admin-button-main">
            افزودن آیتم
          </button>
        </form>

        <div className="admin-list">
          {items.map((item) => (
            <div key={item.id} className="admin-list-row">
              <span>
                {item.name} -{" "}
                <input
                  type="number"
                  defaultValue={item.price}
                  className="admin-input"
                  style={{ width: "90px", fontSize: "0.8rem" }}
                  onBlur={(e) => changePrice(item, e.target.value)}
                />{" "}
                تومان
              </span>

              <span>
                <button
                  className="admin-button-main"
                  style={{ marginLeft: "0.5rem" }}
                  onClick={() => toggleAvailability(item)}
                >
                  {item.is_available ? "ناموجود کردن" : "موجود کردن"}
                </button>
                <button
                  className="admin-button-danger"
                  onClick={() => deleteItem(item.id)}
                >
                  حذف
                </button>
              </span>
            </div>
          ))}

          {items.length === 0 && <div>هیچ آیتمی در منو ثبت نشده است.</div>}
        </div>
      </section>
    </>
  );
}
