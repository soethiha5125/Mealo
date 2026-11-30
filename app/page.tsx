"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChefHat,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  CookingPot,
  Leaf,
  ListChecks,
  Minus,
  Plus,
  Search,
  ShoppingBasket,
  Shuffle,
  Sparkles,
  Utensils,
  Wallet,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { mealLabels, recipeById, recipes, weekPlan, type Recipe } from "./data";

type Screen = "Today" | "Weekly plan" | "Recipes" | "Shopping list";
type ShoppingItem = { name: string; quantity: number; unit: string; id: string };
const navItems: { name: Screen; icon: typeof Utensils }[] = [
  { name: "Today", icon: Utensils },
  { name: "Weekly plan", icon: ListChecks },
  { name: "Recipes", icon: ChefHat },
  { name: "Shopping list", icon: ShoppingBasket },
];
const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const compactDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const filters = ["All recipes", "Myanmar", "Thai", "Japanese", "Korean", "Indian", "Western"];
const budget = 70000;
const unitAliases: Record<string, string> = { pcs: "pc", cloves: "clove", slices: "slice", stalks: "stalk" };

function formatMMK(value: number) {
  return `${Math.round(value).toLocaleString("en-US")} MMK`;
}

function getMondayIndex(date = new Date()) {
  return (date.getDay() + 6) % 7;
}

function getWeekDates() {
  const today = new Date();
  const monday = new Date(today);
  monday.setDate(today.getDate() - getMondayIndex(today));
  return weekdays.map((_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return date;
  });
}

function imageUrl(image: string) {
  return `https://images.unsplash.com/${image}?auto=format&fit=crop&w=720&q=82`;
}

function RecipeImage({ recipe, className = "" }: { recipe: Recipe; className?: string }) {
  return (
    <div
      className={`recipe-image ${className}`}
      role="img"
      aria-label={recipe.name}
      style={{ backgroundImage: `url("${imageUrl(recipe.image)}")` }}
    >
      <span className="image-cuisine">{recipe.cuisine}</span>
    </div>
  );
}

function buildShoppingList(plan: string[][]): ShoppingItem[] {
  const combined = new Map<string, ShoppingItem>();
  for (const day of plan) {
    for (const id of day) {
      for (const ingredient of recipeById[id].ingredients) {
        const unit = unitAliases[ingredient.unit.toLowerCase()] ?? ingredient.unit;
        const key = `${ingredient.name.toLowerCase()}|${unit.toLowerCase()}`;
        const existing = combined.get(key);
        if (existing) existing.quantity += ingredient.quantity;
        else combined.set(key, { ...ingredient, unit, id: key });
      }
    }
  }
  return [...combined.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("Today");
  const [plan, setPlan] = useState<string[][]>(() => weekPlan.map((day) => [...day]));
  const [dayIndex, setDayIndex] = useState(getMondayIndex);
  const [activeRecipe, setActiveRecipe] = useState<Recipe | null>(null);
  const [swapTarget, setSwapTarget] = useState<{ day: number; meal: number } | null>(null);
  const [repeatOpen, setRepeatOpen] = useState(false);
  const [repeatMeal, setRepeatMeal] = useState(0);
  const [repeatTargetDay, setRepeatTargetDay] = useState(0);
  const [cuisine, setCuisine] = useState("All recipes");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [ownedItems, setOwnedItems] = useState<Set<string>>(new Set());
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [servings, setServings] = useState(1);
  const [batchPrep, setBatchPrep] = useState(false);

  const mealPlan = plan;
  const weekDates = useMemo(() => getWeekDates(), []);
  const plannedCost = useMemo(
    () => mealPlan.reduce((total, day) => total + day.reduce((sum, id) => sum + recipeById[id].cost, 0), 0),
    [mealPlan],
  );
  const shoppingList = useMemo(() => buildShoppingList(mealPlan), [mealPlan]);
  const filteredRecipes = useMemo(() => recipes.filter((recipe) => {
    const matchesCuisine = cuisine === "All recipes" || recipe.cuisine === cuisine;
    const matchesCategory = category === "All" || recipe.category === category;
    const matchesSearch = `${recipe.name} ${recipe.description}`.toLowerCase().includes(search.toLowerCase());
    return matchesCuisine && matchesCategory && matchesSearch;
  }), [category, cuisine, search]);
  const todayIndex = getMondayIndex();
  const remainingBudget = budget - plannedCost;
  const selectedDay = mealPlan[dayIndex];
  const swapOptions = swapTarget
    ? recipes.filter((recipe) => {
        const alreadyPlanned = mealPlan.some((day, dayNumber) =>
          day.some((id, mealNumber) =>
            id === recipe.id && !(dayNumber === swapTarget.day && mealNumber === swapTarget.meal),
          ),
        );
        return recipe.category === mealLabels[swapTarget.meal]
          && recipe.id !== mealPlan[swapTarget.day][swapTarget.meal]
          && !alreadyPlanned;
      })
    : [];

  function setMeal(day: number, meal: number, recipeId: string) {
    setPlan((current) => {
      return current.map((plannedDay, dayNumber) =>
        dayNumber === day ? plannedDay.map((id, mealNumber) => mealNumber === meal ? recipeId : id) : plannedDay,
      );
    });
    setSwapTarget(null);
    setRepeatOpen(false);
  }

  function showRecipe(recipe: Recipe) {
    setServings(1);
    setBatchPrep(false);
    setActiveRecipe(recipe);
  }

  function shortDate(index: number) {
    return weekDates[index].toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  const sidebar = (
    <aside className="sidebar">
      <a className="brand" href="#" onClick={(event) => { event.preventDefault(); setScreen("Today"); }}>
        <span className="brand-mark"><Leaf size={21} strokeWidth={2.3} /></span>
        <span>thate<span className="brand-pan">pan</span><small>YOUR DAILY TABLE</small></span>
      </a>
      <div className="side-label">YOUR SPACE</div>
      <nav className="side-nav" aria-label="Main navigation">
        {navItems.map(({ name, icon: Icon }) => (
          <button key={name} className={`nav-link ${screen === name ? "active" : ""}`} onClick={() => setScreen(name)}>
            <Icon size={18} strokeWidth={1.9} /><span>{name}</span>
            {name === "Shopping list" && <span className="nav-count">{shoppingList.length}</span>}
          </button>
        ))}
      </nav>
      <div className="sidebar-spacer" />
      <div className="budget-card">
        <div className="budget-icon"><Wallet size={17} /></div>
        <div className="budget-heading"><span>WEEKLY BUDGET</span><span>{Math.round((plannedCost / budget) * 100)}%</span></div>
        <div className="budget-amount">{formatMMK(remainingBudget)}<small> left to spend</small></div>
        <div className="progress-track"><span style={{ width: `${Math.min(100, plannedCost / budget * 100)}%` }} /></div>
        <div className="budget-caption">{formatMMK(plannedCost)} planned of {formatMMK(budget)}</div>
      </div>
      <div className="sidebar-tip"><Sparkles size={16} /><span>Good food, no food rules.<br /><b>Just what works for you.</b></span></div>
      <div className="profile">
        <div className="avatar">M</div><div><b>My meal plan</b><span>Yangon, Myanmar</span></div><ChevronDown size={16} />
      </div>
    </aside>
  );

  function recipeCard(recipe: Recipe) {
    return (
      <article className="browse-card" key={recipe.id}>
        <button className="image-button" onClick={() => showRecipe(recipe)} aria-label={`View ${recipe.name} recipe`}>
          <RecipeImage recipe={recipe} className="browse-image" />
        </button>
        <div className="browse-card-body">
          <div className="browse-meta"><span>{recipe.cuisine}</span><span>{recipe.category}</span></div>
          <button className="browse-title" onClick={() => showRecipe(recipe)}>{recipe.name}</button>
          <p>{recipe.description}</p>
          <div className="browse-bottom"><span><Clock3 size={14} />{recipe.minutes} min</span><b>~{formatMMK(recipe.cost)}</b></div>
        </div>
      </article>
    );
  }

  function mealCard(day: number, mealNumber: number, compact = false) {
    const recipe = recipeById[mealPlan[day][mealNumber]];
    return (
      <article className={`meal-card ${compact ? "compact" : ""}`} key={`${day}-${mealNumber}`}>
        <button className="meal-photo-button" onClick={() => showRecipe(recipe)} aria-label={`View ${recipe.name}`}>
          <RecipeImage recipe={recipe} className="meal-photo" />
        </button>
        <div className="meal-info">
          <div className="meal-label">{mealLabels[mealNumber]} <span className="meal-dot" /></div>
          <button className="meal-title" onClick={() => showRecipe(recipe)}>{recipe.name}</button>
          <p className="meal-description">{recipe.description}</p>
          <div className="meal-meta"><span><Clock3 size={14} />{recipe.minutes} min</span><b>~{formatMMK(recipe.cost)}</b></div>
          {!compact && <div className="meal-actions">
            <button className="text-action" onClick={() => setSwapTarget({ day, meal: mealNumber })}><Shuffle size={14} /> Swap meal</button>
            <button className="cook-action" onClick={() => showRecipe(recipe)}><CookingPot size={14} /> View recipe</button>
          </div>}
        </div>
      </article>
    );
  }

  return (
    <main className="app-shell">
      {sidebar}
      <div className="mobile-header">
        <button className="mobile-logo" onClick={() => setScreen("Today")}><span className="brand-mark"><Leaf size={19} /></span>thate<span className="brand-pan">pan</span></button>
        <button className="mobile-budget" onClick={() => setScreen("Shopping list")}><Wallet size={16} /> {formatMMK(remainingBudget)} left</button>
      </div>
      <section className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><span>MY MEAL PLAN</span><ChevronRight size={14} /><b>{screen}</b></div>
          <div className="topbar-right"><span className="location"><span className="location-dot" /> Yangon, Myanmar</span><button className="help-button" aria-label="About this planner"><CircleHelp size={18} /></button><div className="avatar">M</div></div>
        </header>

        {screen === "Today" && <>
          <div className="page-intro">
            <div><div className="eyebrow">{weekdays[todayIndex].toUpperCase()} · {weekDates[todayIndex].toLocaleDateString("en-US", { month: "long", day: "numeric" })}</div>
              <h1>Good food, <em>good day.</em></h1>
              <p>Your meals today, planned around real life in Yangon.</p></div>
            <button className="outline-button" onClick={() => setScreen("Weekly plan")}><ListChecks size={16} /> See weekly plan <ArrowRight size={15} /></button>
          </div>
          <section className="today-layout">
            <div className="today-main">
              <div className="section-heading"><div><h2>Today&apos;s table</h2><p>Three meals, just for you.</p></div><span className="date-chip">{shortDate(todayIndex)}</span></div>
              <div className="meal-stack">{mealLabels.map((_, mealNumber) => mealCard(todayIndex, mealNumber))}</div>
            </div>
            <aside className="today-aside">
              <div className="spend-card">
                <div className="spend-card-top"><span className="eyebrow">YOUR WEEK, AT A GLANCE</span><span className="spend-symbol"><Wallet size={18} /></span></div>
                <h3>{formatMMK(remainingBudget)}</h3><p>left in your food budget</p>
                <div className="spend-track"><span style={{ width: `${Math.min(100, plannedCost / budget * 100)}%` }} /></div>
                <div className="spend-foot"><span>Planned</span><b>{formatMMK(plannedCost)}</b></div>
                <div className="spend-foot"><span>Weekly budget</span><b>{formatMMK(budget)}</b></div>
              </div>
              <div className="aside-card">
                <div className="aside-title"><span className="aside-icon"><Sparkles size={16} /></span><b>A little flexibility</b></div>
                <p>These are estimates, not market quotes. Swap in what looks good and affordable at your market.</p>
                <button onClick={() => setScreen("Shopping list")}>See shopping list <ArrowRight size={14} /></button>
              </div>
              <div className="weekly-preview">
                <div className="preview-heading"><div><h3>This week</h3><span>7 days · breakfast, lunch &amp; dinner</span></div><button onClick={() => setScreen("Weekly plan")} aria-label="Open weekly plan"><ArrowRight size={16} /></button></div>
                <div className="preview-days">{compactDays.map((day, index) => <button key={day} className={index === todayIndex ? "today-dot" : ""} onClick={() => { setDayIndex(index); setScreen("Weekly plan"); }}><span>{day.slice(0, 1)}</span><i>{shortDate(index).split(" ")[1]}</i></button>)}</div>
                <div className="preview-meal"><RecipeImage recipe={recipeById[mealPlan[todayIndex][1]]} className="preview-photo" /><div><span>UP NEXT · LUNCH</span><b>{recipeById[mealPlan[todayIndex][1]].name}</b></div><ArrowRight size={14} /></div>
              </div>
            </aside>
          </section>
          <div className="bottom-note"><Leaf size={15} /><span>Every meal is a fresh idea. Leftovers are always your choice.</span><span className="bottom-note-right">Made for one, in Yangon</span></div>
        </>}

        {screen === "Weekly plan" && <div className="page-view">
          <div className="page-intro">
            <div><div className="eyebrow">MONDAY – SUNDAY · {shortDate(0).split(" ")[0].toUpperCase()}</div><h1>Your week, <em>your way.</em></h1><p>Three separate meals each day. Swap any one without changing the others.</p></div>
            <button className="outline-button" onClick={() => { setRepeatMeal(0); setRepeatTargetDay(dayIndex); setRepeatOpen(true); }}><Plus size={16} /> Repeat a meal</button>
          </div>
          <div className="week-controls">
            <div className="day-tabs" role="tablist" aria-label="Choose a day">
              {weekdays.map((day, index) => <button key={day} role="tab" aria-selected={dayIndex === index} className={dayIndex === index ? "selected" : ""} onClick={() => setDayIndex(index)}><span>{compactDays[index]}</span><b>{weekDates[index].getDate()}</b></button>)}
            </div>
            <div className="week-nav"><button onClick={() => setDayIndex((dayIndex + 6) % 7)} aria-label="Previous day"><ChevronLeft size={17} /></button><b>{weekdays[dayIndex]}, {shortDate(dayIndex)}</b><button onClick={() => setDayIndex((dayIndex + 1) % 7)} aria-label="Next day"><ChevronRight size={17} /></button></div>
          </div>
          <div className="week-day-title"><div><span className="eyebrow">YOUR MEALS</span><h2>{weekdays[dayIndex]}{dayIndex === todayIndex ? <span className="today-tag">TODAY</span> : null}</h2></div><span className="day-total">Daily estimate <b>~{formatMMK(selectedDay.reduce((sum, id) => sum + recipeById[id].cost, 0))}</b></span></div>
          <div className="week-meals">{mealLabels.map((_, mealNumber) => mealCard(dayIndex, mealNumber))}</div>
          <div className="week-footer"><div><Sparkles size={17} /><span><b>Want to cook extra?</b> Batch prep is optional. Cook a little more only when it suits you.</span></div><button onClick={() => setScreen("Shopping list")}>Plan my shopping <ArrowRight size={15} /></button></div>
          <div className="week-budget-strip"><Wallet size={16} /><span>Weekly plan estimate</span><b>{formatMMK(plannedCost)}</b><span className="strip-divider" /><span>Budget left</span><b>{formatMMK(remainingBudget)}</b></div>
        </div>}

        {screen === "Recipes" && <div className="page-view">
          <div className="page-intro">
            <div><div className="eyebrow">GOOD THINGS TO COOK</div><h1>Find your <em>next favourite.</em></h1><p>Every recipe is for one, market-friendly, and made without cilantro leaves.</p></div>
          </div>
          <div className="recipe-toolbar">
            <label className="search-box"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search recipes..." aria-label="Search recipes" />{search && <button onClick={() => setSearch("")} aria-label="Clear search"><X size={15} /></button>}</label>
            <div className="category-tabs" aria-label="Recipe category">{["All", ...mealLabels].map((item) => <button key={item} className={category === item ? "selected" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div>
          </div>
          <div className="cuisine-tabs">{filters.map((item) => <button key={item} className={cuisine === item ? "selected" : ""} onClick={() => setCuisine(item)}>{item}</button>)}</div>
          <div className="recipe-result-line"><span><b>{filteredRecipes.length}</b> recipes to explore</span><span><Leaf size={14} /> No cilantro leaves</span></div>
          <div className="recipe-grid">{filteredRecipes.map(recipeCard)}</div>
          {!filteredRecipes.length && <div className="empty-state"><Search size={24} /><b>No recipes found</b><span>Try a different search or filter.</span></div>}
        </div>}

        {screen === "Shopping list" && <div className="page-view">
          <div className="page-intro">
            <div><div className="eyebrow">YOUR WEEKLY SHOP</div><h1>One list, <em>less fuss.</em></h1><p>Ingredients for all 21 meals, combined where possible.</p></div>
            <button className="outline-button" onClick={() => { setOwnedItems(new Set()); setCheckedItems(new Set()); }}><ArrowLeft size={15} /> Reset checklist</button>
          </div>
          <div className="shopping-summary"><div className="shopping-summary-icon"><ShoppingBasket size={19} /></div><div><span>ESTIMATED PLAN COST</span><b>~{formatMMK(plannedCost)}</b><small>Based on your selected meals · prices are estimates</small></div><div className="shopping-summary-side"><span>{checkedItems.size} of {shoppingList.length} picked up</span><div className="progress-track"><span style={{ width: `${shoppingList.length ? checkedItems.size / shoppingList.length * 100 : 0}%` }} /></div></div></div>
          <div className="shopping-columns">
            <section className="shopping-list-card"><div className="shopping-list-head"><div><h2>Market list</h2><p>{shoppingList.length} combined ingredients for one person</p></div><span className="list-tag"><CheckCircle2 size={14} /> Auto-generated</span></div>
              <div className="shopping-legend"><span>INGREDIENT</span><span>QUANTITY</span><span>STATUS</span></div>
              <div className="shopping-items">{shoppingList.map((item) => {
                const owned = ownedItems.has(item.id);
                const checked = checkedItems.has(item.id);
                return <div key={item.id} className={`shopping-row ${checked ? "is-checked" : ""}`}>
                  <div className="shopping-item-name"><button className={`check-box ${checked ? "checked" : ""}`} onClick={() => setCheckedItems((current) => { const next = new Set(current); checked ? next.delete(item.id) : next.add(item.id); return next; })} aria-label={`${checked ? "Uncheck" : "Check off"} ${item.name}`}>{checked && <Check size={14} />}</button><span>{item.name}</span></div>
                  <span className="ingredient-quantity">{Number.isInteger(item.quantity) ? item.quantity : item.quantity.toFixed(1)} {item.unit}</span>
                  <button className={`owned-toggle ${owned ? "owned" : ""}`} onClick={() => setOwnedItems((current) => { const next = new Set(current); owned ? next.delete(item.id) : next.add(item.id); return next; })}>{owned ? <><Check size={13} /> Have it</> : "Have it?"}</button>
                </div>;
              })}</div>
              <div className="shopping-foot"><Leaf size={15} /><span>Already have something? Mark it as <b>Have it</b> to keep track.</span></div>
            </section>
            <aside className="shopping-aside">
              <div className="shopping-budget"><span className="eyebrow">A COMFORTABLE WEEK</span><h3>{formatMMK(budget)}</h3><p>Your weekly food budget</p><div className="budget-breakdown"><span>Meal plan estimate</span><b>{formatMMK(plannedCost)}</b></div><div className="budget-breakdown left"><span>Estimated room left</span><b>{formatMMK(remainingBudget)}</b></div><div className="progress-track"><span style={{ width: `${Math.min(100, plannedCost / budget * 100)}%` }} /></div><small>Flexible estimates, not verified market prices.</small></div>
              <div className="market-tip"><Sparkles size={17} /><div><b>Market tip</b><p>Choose what looks fresh and good value. Local fish, seasonal greens, and Shan tofu are easy swaps in these recipes.</p></div></div>
              <button className="outline-button full-button" onClick={() => setScreen("Weekly plan")}><ListChecks size={16} /> Review weekly plan</button>
            </aside>
          </div>
        </div>}
        <footer className="app-footer"><span>THATEPAN · YOUR DAILY TABLE</span><span>Made with care in Yangon <span className="footer-heart">♥</span></span></footer>
      </section>

      <nav className="mobile-nav" aria-label="Mobile navigation">{navItems.map(({ name, icon: Icon }) => <button key={name} className={screen === name ? "active" : ""} onClick={() => setScreen(name)}><Icon size={19} /><span>{name === "Weekly plan" ? "Week" : name === "Shopping list" ? "Shop" : name}</span></button>)}</nav>

      {swapTarget && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSwapTarget(null); }}>
        <section className="picker-modal" role="dialog" aria-modal="true" aria-labelledby="swap-title">
          <div className="modal-header"><div><span className="eyebrow">A FRESH IDEA</span><h2 id="swap-title">Swap {mealLabels[swapTarget.meal].toLowerCase()}</h2><p>Only this meal will change.</p></div><button className="icon-button" onClick={() => setSwapTarget(null)} aria-label="Close"><X size={19} /></button></div>
          <div className="picker-list">{swapOptions.map((recipe) => <button className="picker-row" key={recipe.id} onClick={() => setMeal(swapTarget.day, swapTarget.meal, recipe.id)}><RecipeImage recipe={recipe} className="picker-image" /><span className="picker-info"><b>{recipe.name}</b><small>{recipe.description}</small><span><Clock3 size={13} />{recipe.minutes} min <i>·</i> ~{formatMMK(recipe.cost)}</span></span><ArrowRight size={16} /></button>)}
            {!swapOptions.length && <div className="empty-state"><Shuffle size={22} /><b>No unused meals left in this category</b><span>Choose a previously planned meal if you&apos;d like a repeat.</span></div>}
            <div className="picker-note"><Sparkles size={14} /> Showing meals not already planned this week to keep things varied.</div>
            <button className="repeat-link" onClick={() => { setRepeatMeal(swapTarget.meal); setRepeatTargetDay(swapTarget.day); setRepeatOpen(true); setSwapTarget(null); }}>Choose a previously planned meal instead <ArrowRight size={14} /></button>
          </div>
        </section>
      </div>}

      {repeatOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setRepeatOpen(false); }}>
        <section className="picker-modal" role="dialog" aria-modal="true" aria-labelledby="repeat-title">
          <div className="modal-header"><div><span className="eyebrow">YOUR CHOICE, ALWAYS</span><h2 id="repeat-title">Repeat a meal</h2><p>Choose the meal slot and dish you want to have again.</p></div><button className="icon-button" onClick={() => setRepeatOpen(false)} aria-label="Close"><X size={19} /></button></div>
          <div className="repeat-select">{mealLabels.map((label, index) => <button key={label} className={repeatMeal === index ? "selected" : ""} onClick={() => setRepeatMeal(index)}>{label}</button>)}</div>
          <div className="picker-list">{mealPlan.map((day, dayNumber) => ({ day, dayNumber })).flatMap(({ day, dayNumber }) => day[repeatMeal] ? [<button className="picker-row" key={`${dayNumber}-${day[repeatMeal]}`} onClick={() => setMeal(repeatTargetDay, repeatMeal, day[repeatMeal])}><RecipeImage recipe={recipeById[day[repeatMeal]]} className="picker-image" /><span className="picker-info"><b>{recipeById[day[repeatMeal]].name}</b><small>{weekdays[dayNumber]} · {recipeById[day[repeatMeal]].cuisine}</small><span>~{formatMMK(recipeById[day[repeatMeal]].cost)}</span></span><ArrowRight size={16} /></button>] : [])}</div>
          <div className="picker-note"><Shuffle size={14} /> Choosing this will update only {weekdays[repeatTargetDay]}&apos;s {mealLabels[repeatMeal].toLowerCase()}.</div>
        </section>
      </div>}

      {activeRecipe && <div className="modal-backdrop recipe-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveRecipe(null); }}>
        <section className="recipe-modal" role="dialog" aria-modal="true" aria-labelledby="recipe-title">
          <button className="recipe-close icon-button" onClick={() => setActiveRecipe(null)} aria-label="Close recipe"><X size={19} /></button>
          <RecipeImage recipe={activeRecipe} className="detail-hero" />
          <div className="recipe-detail-body">
            <div className="detail-meta"><span>{activeRecipe.cuisine}</span><span>{activeRecipe.category}</span><span><Clock3 size={14} />{activeRecipe.minutes} min</span></div>
            <h2 id="recipe-title">{activeRecipe.name}</h2><p className="detail-description">{activeRecipe.description}</p>
            <div className="detail-cost"><Wallet size={15} /><span>Estimated cost</span><b>~{formatMMK(activeRecipe.cost * servings)}</b><small>for {servings} {servings === 1 ? "person" : "people"}</small></div>
            <div className="serving-control"><div><b>Portions</b><span>Adjust ingredient amounts</span></div><div className="stepper"><button onClick={() => setServings(Math.max(1, servings - 1))} aria-label="Decrease servings"><Minus size={14} /></button><b>{servings}</b><button onClick={() => setServings(Math.min(6, servings + 1))} aria-label="Increase servings"><Plus size={14} /></button></div></div>
            <div className="detail-columns"><section><div className="detail-section-title"><h3>Ingredients</h3><span>{activeRecipe.ingredients.length} items</span></div><ul className="ingredient-list">{activeRecipe.ingredients.map((ingredient, index) => <li key={`${ingredient.name}-${index}`}><span>{ingredient.name}</span><b>{Number.isInteger(ingredient.quantity * servings) ? ingredient.quantity * servings : (ingredient.quantity * servings).toFixed(1)} {ingredient.unit}</b>{ingredient.alternative && <small>Easy swap: {ingredient.alternative}</small>}</li>)}</ul></section>
              <section><div className="detail-section-title"><h3>How to make it</h3><span>{activeRecipe.minutes} minutes</span></div><ol className="step-list">{activeRecipe.steps.map((step, index) => <li key={step}><span>{index + 1}</span><p>{step}</p></li>)}</ol><div className="no-cilantro"><Leaf size={14} /> Made without cilantro leaves (နံနံပင်).</div></section></div>
            <label className="batch-option"><input type="checkbox" checked={batchPrep} onChange={(event) => setBatchPrep(event.target.checked)} /><span><b>I&apos;m happy to cook extra portions</b><small>Optional convenience, not added to your plan automatically.</small></span></label>
            <button className="detail-done" onClick={() => setActiveRecipe(null)}><CookingPot size={16} /> Got it, let&apos;s cook</button>
          </div>
        </section>
      </div>}
    </main>
  );
}
