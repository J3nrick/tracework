/* Starting points. All names and words are samples to be replaced. */
globalThis.TraceworkStarters = (() => {
const go = to => ({ k: "go", to }), form = f => ({ k: "form", f });
const S = (type, v, tone, t, items, act, seed) => ({ type, v, tone, t, items, act, seed });
const L = (...a) => a.map(([h, to]) => ({ h, to })), I = (...a) => a.map(([h, p, x]) => ({ h, p, x }));
return {
restaurant: { label: "Restaurant or café", d: { name: "Kusina Ligaya", palette: "dagat", type: "young", shape: "soft", space: "roomy", loud: "clear", sections: [
  S("nav", "bar", "base", { brand: "Kusina Ligaya", a: "Book a table" }, L(["Menu", "prices"], ["The room", "gallery"], ["Visit", "contact"]), { a: form("Name, Mobile number, Date, Time, Guests") }),
  S("hero", "split", "base", { title: "Sunday lunch, cooked over coconut husk", body: "Dinner Wednesday to Sunday, lunch on weekends. The menu changes every Thursday.", a: "Book a table", b: "See this week's menu" }, 0, { a: form("Name, Mobile number, Date, Time, Guests"), b: go("prices") }, 3),
  S("prices", "lines", "soft", { title: "This week's menu" }, I(["Grilled bangus belly", "Burnt calamansi, green mango, warm rice", "₱420"], ["Pork adobo sa gata", "Twelve hours in coconut milk and tuba vinegar", "₱390"], ["Ensaladang pako", "Fiddlehead ferns, salted egg, tomato", "₱260"], ["Bibingka for two", "Baked to order, takes twenty minutes", "₱220"])),
  S("gallery", "mosaic", "base", { title: "The room seats thirty-two" }, I(["The long table"], ["Open kitchen"], ["Morning bake"], ["Garden side"], ["Counter seats"]), 0, 8),
  S("quote", "large", "pop", { text: "We write the menu after the market, not before it.", by: "Ligaya, cook and owner" }, 0, 0, 5),
  S("contact", "details", "base", { title: "Come by", body: "Walk-ins get the counter. For a table, book a day ahead.", a: "Book a table" }, I(["Address", "12 Sampaloc Street, sample address"], ["Dinner", "Wednesday to Sunday, 5:30 to 10 pm"], ["Lunch", "Saturday and Sunday, 11 am to 2 pm"], ["Phone", "555 0142"]), { a: form("Name, Mobile number, Date, Time, Guests") }, 9),
  S("footer", "big", "dark", { brand: "Kusina Ligaya", small: "Closed Monday and Tuesday" }, L(["Menu", "prices"], ["Visit", "contact"])) ] } },
studio: { label: "Photo and video studio", d: { name: "Tanglaw Films", palette: "blackout", type: "gloock", shape: "square", space: "airy", loud: "loud", sections: [
  S("nav", "left", "base", { brand: "Tanglaw", a: "Check a date" }, L(["Work", "gallery"], ["Packages", "prices"], ["Questions", "faq"]), { a: form("Name, Email, Event date, Venue, Message") }),
  S("hero", "stack", "base", { title: "Weddings filmed like the day felt", body: "Two cameras, no staged moments, and a film you'll still watch in ten years.", a: "Check a date", b: "Watch the work" }, 0, { a: form("Name, Email, Event date, Venue, Message"), b: go("gallery") }, 6),
  S("gallery", "strip", "base", { title: "Recent work" }, I(["Mara and Jun, Tagaytay"], ["A christening in Imus"], ["Same-day edit, Batangas"], ["Prenup, 6 am light"], ["Product film for a bar"]), 0, 12),
  S("offer", "index", "soft", { title: "What we shoot" }, I(["Weddings", "Full-day coverage, a highlight film and the whole ceremony."], ["Brands", "Product stills and short vertical films, planned from one shot list."], ["Families", "One hour at home or outdoors, forty edited photos."])),
  S("prices", "columns", "base", { title: "Packages" }, I(["Half day", "Five hours, one shooter, 200 edited photos.", "₱28,000"], ["Full day", "Ten hours, two shooters, a five-minute film.", "₱55,000"], ["Weekend", "Prenup and wedding day, film and album.", "₱82,000"])),
  S("faq", "side", "base", { title: "Before you book" }, I(["When do we get the photos?", "A preview in three days, the full gallery in four weeks."], ["Do you travel?", "Yes. Cavite and Metro Manila are included; elsewhere we add fuel and lodging at cost."], ["What if it rains?", "We scout a covered spot at every venue before the day."])),
  S("cta", "centre", "pop", { title: "Is your date still open?", a: "Check a date" }, 0, { a: form("Name, Email, Event date, Venue, Message") }),
  S("footer", "line", "base", { brand: "Tanglaw", small: "Tanglaw Films, sample studio" }, L(["Work", "gallery"], ["Packages", "prices"])) ] } },
software: { label: "Software product", d: { name: "Resibo", palette: "jeepney", type: "schibsted", shape: "round", space: "roomy", loud: "clear", sections: [
  S("nav", "bar", "soft", { brand: "Resibo", a: "Start free" }, L(["How it works", "steps"], ["Pricing", "prices"], ["Questions", "faq"]), { a: form("Business name, Email") }),
  S("hero", "split", "soft", { title: "Snap the receipt. The books are done.", body: "Resibo reads the photo, files the expense and has your quarterly report ready before you ask.", a: "Start free", b: "See how it works" }, 0, { a: form("Business name, Email"), b: go("steps") }, 2),
  S("steps", "across", "base", { title: "From pocket to ledger" }, I(["Take a photo", "Crumpled, faded or handwritten is fine."], ["Check the line", "Store, date, amount and VAT, filled in for you."], ["Close the month", "Export to a spreadsheet or send it to your bookkeeper."])),
  S("feature", "left", "base", { title: "It asks when it isn't sure", body: "A blurry total gets a question, never a guess. You answer once and it remembers the store." }, 0, 0, 14),
  S("prices", "columns", "soft", { title: "Pricing" }, I(["Solo", "One user, 50 receipts a month.", "₱0"], ["Shop", "Five users, unlimited receipts, branch reports.", "₱490"], ["Bookkeeper", "Every client in one place, with audit history.", "₱1,900"])),
  S("faq", "stack", "base", { title: "Questions" }, I(["Does it work offline?", "Yes. Photos wait on your phone and upload when you have signal."], ["Can I leave?", "Any time. Export every receipt and entry as files."])),
  S("cta", "band", "dark", { title: "Start with the receipt in your wallet", a: "Start free" }, 0, { a: form("Business name, Email") }),
  S("footer", "line", "base", { brand: "Resibo", small: "Resibo, sample product" }, L(["Pricing", "prices"], ["Questions", "faq"])) ] } },
shop: { label: "Online shop", d: { name: "Habi Goods", palette: "halohalo", type: "bagel", shape: "pill", space: "roomy", loud: "loud", sections: [
  S("nav", "bar", "base", { brand: "Habi", a: "Shop bags" }, L(["Bags", "gallery"], ["How they're made", "feature"], ["Shipping", "faq"]), { a: go("gallery") }),
  S("hero", "cover", "soft", { title: "Bags woven to be carried daily", body: "Pandan and buri, cotton lined, made in small runs of sixty.", a: "Shop bags" }, 0, { a: go("gallery") }, 2),
  S("gallery", "mosaic", "base", { title: "This run" }, I(["Market tote, ₱1,250"], ["Lunch pail, ₱780"], ["Sling, ₱960"], ["Laptop sleeve, ₱1,100"], ["Coin purse, ₱340"]), 0, 14),
  S("feature", "bleed", "pop", { title: "Two days, one weaver", body: "Each bag is started and finished by the same person, and signed inside the lining.", a: "See this run" }, 0, { a: go("gallery") }, 10),
  S("offer", "rows", "base", { title: "Good to know" }, I(["Repairs are free", "Send back a broken strap in the first two years."], ["It softens", "Buri loosens in a month and holds its shape after."], ["Wipe, don't wash", "A damp cloth and shade. No machine."])),
  S("faq", "side", "soft", { title: "Shipping" }, I(["How long does it take?", "Two to four days in Luzon, up to seven elsewhere."], ["Can I return it?", "Within fourteen days, unused, for a full refund."])),
  S("footer", "big", "dark", { brand: "Habi", small: "Habi Goods, sample shop" }, L(["Bags", "gallery"], ["Shipping", "faq"])) ] } },
clinic: { label: "Clinic or service", d: { name: "Malaya Dental", palette: "sampaguita", type: "familjen", shape: "soft", space: "roomy", loud: "clear", sections: [
  S("nav", "bar", "base", { brand: "Malaya Dental", a: "Book a visit" }, L(["Services", "prices"], ["First visit", "steps"], ["Find us", "contact"]), { a: form("Name, Mobile number, Date, Notes") }),
  S("hero", "split", "dark", { title: "You'll know the price before you sit down", body: "General and family dentistry. Weekday evenings and Saturdays.", a: "Book a visit", b: "See prices" }, 0, { a: form("Name, Mobile number, Date, Notes"), b: go("prices") }, 11),
  S("prices", "lines", "base", { title: "Prices" }, I(["Cleaning", "Forty minutes, with polish", "₱1,200"], ["Filling", "Per surface, tooth-coloured", "₱1,500"], ["Extraction", "Simple, with anaesthetic", "₱1,800"], ["Child's check-up", "Under twelve", "₱600"])),
  S("steps", "down", "soft", { title: "Your first visit" }, I(["Fill one form", "Health history and allergies, two minutes."], ["Look and photograph", "You see what the dentist sees, on a screen."], ["Decide later if you like", "Leave with a written plan and prices."])),
  S("contact", "photo", "base", { title: "Find us", body: "Second floor, with a lift. Parking behind the building.", a: "Book a visit" }, I(["Address", "8 Malaya Avenue, sample address"], ["Open", "Monday to Friday, 10 am to 8 pm"], ["Saturday", "9 am to 3 pm"], ["Phone", "555 0117"]), { a: form("Name, Mobile number, Date, Notes") }, 4),
  S("footer", "line", "dark", { brand: "Malaya Dental", small: "Malaya Dental, sample clinic" }, L(["Prices", "prices"], ["Find us", "contact"])) ] } },
portfolio: { label: "Personal portfolio", d: { name: "Ana Reyes", palette: "concrete", type: "shoulders", shape: "square", space: "tight", loud: "loud", sections: [
  S("nav", "left", "base", { brand: "Ana Reyes", a: "Email me" }, L(["Projects", "offer"], ["About", "feature"]), { a: { k: "url", u: "mailto:ana@example.com" } }),
  S("hero", "poster", "base", { title: "I build tools for people who hate software", body: "Front-end developer. Currently making forms shorter.", a: "See projects", b: "Email me" }, 0, { a: go("offer"), b: { k: "url", u: "mailto:ana@example.com" } }),
  S("offer", "tiles", "base", { title: "Projects" }, I(["Tide board", "Shows fishers one number: hours until the turn."], ["Queue", "Clinic check-in by text message, no app."], ["Baon", "Splits a grocery bill between housemates."])),
  S("feature", "right", "soft", { title: "Trained as a nurse, then learned to code", body: "Which is why I test with tired people, on old phones, in bad light." }, 0, 0, 8),
  S("facts", "row", "base", {}, I(["years writing code", "", "6"], ["projects in use today", "", "3"], ["seconds to load this page", "", "0.4"])),
  S("cta", "band", "pop", { title: "Have something people avoid using?", a: "Email me" }, 0, { a: { k: "url", u: "mailto:ana@example.com" } }),
  S("footer", "line", "base", { brand: "Ana Reyes", small: "Sample portfolio" }, L(["Projects", "offer"])) ] } },
blank: { label: "Blank page", d: { name: "New page", palette: "tisa", type: "familjen", sections: [
  S("nav", "bar", "base", { brand: "Your name", a: "Main action" }, L(["First link", "hero"])),
  S("hero", "poster", "base", { title: "Say the one thing people came for", body: "Then the detail that makes them believe it.", a: "Main action" }),
  S("footer", "line", "base", { brand: "Your name", small: "Your name" }, []) ] } }
};
})();
