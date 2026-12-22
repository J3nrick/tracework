/* Starting points. All names and words are samples to be replaced. */
globalThis.TraceworkStarters = (() => {
const go = to => ({ k: "go", to }), form = f => ({ k: "form", f });
/* ph: photo names, first the section's own (hero may have two, joined by +), then one per item */
const S = (type, v, tone, t, items, act) => ({ type, v, tone, t, items, act });
const withPhotos = (d, map) => { for (const [type, list] of Object.entries(map)) { const s = d.sections.find(x => x.type === type); if (type === "gallery" || type === "offer") s.items.forEach((it, i) => { it.ph = list[i]; }); else [s.ph, s.ph2] = list; } return d; };
const L = (...a) => a.map(([h, to]) => ({ h, to })), I = (...a) => a.map(([h, p, x]) => ({ h, p, x }));
const all = {
restaurant: { label: "Restaurant or café", d: { topic: "food", name: "Kusina Ligaya", palette: "dagat", type: "young", shape: "soft", space: "roomy", loud: "clear", sections: [
  S("nav", "bar", "base", { brand: "Kusina Ligaya", a: "Book a table" }, L(["Menu", "prices"], ["Dishes", "gallery"], ["Visit", "contact"]), { a: form("Name, Mobile number, Date, Time, Guests") }),
  S("hero", "split", "base", { title: "Sunday lunch, cooked over coconut husk", body: "Dinner Wednesday to Sunday, lunch on weekends. The menu changes every Thursday.", a: "Book a table", b: "See this week's menu" }, 0, { a: form("Name, Mobile number, Date, Time, Guests"), b: go("prices") }),
  S("prices", "lines", "soft", { title: "This week's menu" }, I(["Grilled bangus belly", "Burnt calamansi, green mango, warm rice", "₱420"], ["Pork adobo sa gata", "Twelve hours in coconut milk and tuba vinegar", "₱390"], ["Ensaladang pako", "Fiddlehead ferns, salted egg, tomato", "₱260"], ["Bibingka for two", "Baked to order, takes twenty minutes", "₱220"])),
  S("gallery", "mosaic", "base", { title: "From the kitchen" }, I(["Chickpea curry"], ["Salmon in the skillet"], ["Steak, off the grill"], ["Sardines"], ["Saturday crab"]), 0),
  S("quote", "large", "pop", { text: "We write the menu after the market, not before it.", by: "Ligaya, cook and owner" }, 0, 0),
  S("contact", "details", "base", { title: "Come by", body: "Walk-ins get the counter. For a table, book a day ahead.", a: "Book a table" }, I(["Address", "12 Sampaloc Street, sample address"], ["Dinner", "Wednesday to Sunday, 5:30 to 10 pm"], ["Lunch", "Saturday and Sunday, 11 am to 2 pm"], ["Phone", "555 0142"]), { a: form("Name, Mobile number, Date, Time, Guests") }),
  S("footer", "big", "dark", { brand: "Kusina Ligaya", small: "Closed Monday and Tuesday" }, L(["Menu", "prices"], ["Visit", "contact"])) ] } },
studio: { label: "Photo and video studio", d: { topic: "travel", name: "Tanglaw Films", palette: "blackout", type: "gloock", shape: "square", space: "airy", loud: "loud", sections: [
  S("nav", "left", "base", { brand: "Tanglaw", a: "Check a date" }, L(["Work", "gallery"], ["Packages", "prices"], ["Questions", "faq"]), { a: form("Name, Email, Event date, Venue, Message") }),
  S("hero", "stack", "base", { title: "Weddings filmed like the day felt", body: "Two cameras, no staged moments, and a film you'll still watch in ten years.", a: "Check a date", b: "Watch the work" }, 0, { a: form("Name, Email, Event date, Venue, Message"), b: go("gallery") }),
  S("gallery", "strip", "base", { title: "Recent work" }, I(["Mara and Jun, the long table"], ["Peonies, window light"], ["Prenup, autumn path"], ["Travel film, first light"], ["Drinks menu for a bar"]), 0),
  S("offer", "index", "soft", { title: "What we shoot" }, I(["Weddings", "Full-day coverage, a highlight film and the whole ceremony."], ["Brands", "Product stills and short vertical films, planned from one shot list."], ["Families", "One hour at home or outdoors, forty edited photos."])),
  S("prices", "columns", "base", { title: "Packages" }, I(["Half day", "Five hours, one shooter, 200 edited photos.", "₱28,000"], ["Full day", "Ten hours, two shooters, a five-minute film.", "₱55,000"], ["Weekend", "Prenup and wedding day, film and album.", "₱82,000"])),
  S("faq", "side", "base", { title: "Before you book" }, I(["When do we get the photos?", "A preview in three days, the full gallery in four weeks."], ["Do you travel?", "Yes. Cavite and Metro Manila are included; elsewhere we add fuel and lodging at cost."], ["What if it rains?", "We scout a covered spot at every venue before the day."])),
  S("cta", "centre", "pop", { title: "Is your date still open?", a: "Check a date" }, 0, { a: form("Name, Email, Event date, Venue, Message") }),
  S("footer", "line", "base", { brand: "Tanglaw", small: "Tanglaw Films, sample studio" }, L(["Work", "gallery"], ["Packages", "prices"])) ] } },
software: { label: "Software product", d: { topic: "work", name: "Resibo", palette: "jeepney", type: "schibsted", shape: "round", space: "roomy", loud: "clear", sections: [
  S("nav", "bar", "soft", { brand: "Resibo", a: "Start free" }, L(["How it works", "steps"], ["Pricing", "prices"], ["Questions", "faq"]), { a: form("Business name, Email") }),
  S("hero", "split", "soft", { title: "Snap the receipt. The books are done.", body: "Resibo reads the photo, files the expense and has your quarterly report ready before you ask.", a: "Start free", b: "See how it works" }, 0, { a: form("Business name, Email"), b: go("steps") }),
  S("steps", "across", "base", { title: "From pocket to ledger" }, I(["Take a photo", "Crumpled, faded or handwritten is fine."], ["Check the line", "Store, date, amount and VAT, filled in for you."], ["Close the month", "Export to a spreadsheet or send it to your bookkeeper."])),
  S("feature", "left", "base", { title: "It asks when it isn't sure", body: "A blurry total gets a question, never a guess. You answer once and it remembers the store." }, 0, 0),
  S("prices", "columns", "soft", { title: "Pricing" }, I(["Solo", "One user, 50 receipts a month.", "₱0"], ["Shop", "Five users, unlimited receipts, branch reports.", "₱490"], ["Bookkeeper", "Every client in one place, with audit history.", "₱1,900"])),
  S("faq", "stack", "base", { title: "Questions" }, I(["Does it work offline?", "Yes. Photos wait on your phone and upload when you have signal."], ["Can I leave?", "Any time. Export every receipt and entry as files."])),
  S("cta", "band", "dark", { title: "Start with the receipt in your wallet", a: "Start free" }, 0, { a: form("Business name, Email") }),
  S("footer", "line", "base", { brand: "Resibo", small: "Resibo, sample product" }, L(["Pricing", "prices"], ["Questions", "faq"])) ] } },
shop: { label: "Shop or farm box", d: { topic: "farm", name: "Ani Farm Box", palette: "calamansi", type: "bagel", shape: "round", space: "roomy", loud: "loud", sections: [
  S("nav", "bar", "base", { brand: "Ani", a: "Get a box" }, L(["This week", "gallery"], ["Boxes", "prices"], ["Delivery", "faq"]), { a: go("prices") }),
  S("hero", "cover", "soft", { title: "Picked Tuesday, on your table Wednesday", body: "A box of whatever is best this week, straight from four small farms.", a: "Get a box" }, 0, { a: go("prices") }),
  S("gallery", "mosaic", "base", { title: "In this week's box" }, I(["Carrots, tops on"], ["Purple carrots"], ["Leeks and greens"], ["Blueberries"], ["Cabbage and cucumbers"])),
  S("feature", "bleed", "pop", { title: "You'll know who grew it", body: "Each box has a card with the farm's name and what they'd cook with it tonight.", a: "See the boxes" }, 0, { a: go("prices") }),
  S("prices", "columns", "base", { title: "Boxes" }, I(["Small", "Feeds two for a week", "₱650"], ["Family", "Feeds four or five", "₱1,150"], ["Just fruit", "Whatever is sweetest", "₱700"])),
  S("faq", "side", "soft", { title: "Delivery" }, I(["When does it arrive?", "Wednesdays between eight and noon, inside the city."], ["Can I skip a week?", "Yes. Tell us by Sunday night."])),
  S("footer", "big", "dark", { brand: "Ani", small: "Ani Farm Box, sample shop" }, L(["Boxes", "prices"], ["Delivery", "faq"])) ] } },
clinic: { label: "Yoga or wellness studio", d: { topic: "yoga", name: "Hinga Yoga", palette: "garden", type: "yeseva", shape: "round", space: "airy", loud: "clear", pic: "arch", sections: [
  S("nav", "centre", "base", { brand: "Hinga", a: "Book a mat" }, L(["Classes", "prices"], ["First time", "steps"], ["Find us", "contact"]), { a: form("Name, Mobile number, Date, Notes") }),
  S("hero", "split", "soft", { title: "An hour where nobody needs you", body: "Slow yoga by the water. Early mornings, small classes, no mirrors.", a: "Book a mat", b: "See classes" }, 0, { a: form("Name, Mobile number, Date, Notes"), b: go("prices") }),
  S("prices", "lines", "base", { title: "Classes" }, I(["Sunrise flow", "Every day, 6 am", "₱350"], ["Slow stretch", "Monday to Friday, noon", "₱300"], ["Sound bath", "Friday, 7 pm", "₱600"], ["Ten classes", "Good for three months", "₱3,000"])),
  S("offer", "pictured", "soft", { title: "What it's like" }, I(["Outside when we can", "In the garden or by the sea."], ["Quiet to finish", "Ten minutes of nothing but sound."], ["Room to breathe", "Twelve mats, plenty of space."])),
  S("steps", "line", "base", { title: "Your first class" }, I(["Come as you are", "Any clothes you can stretch in."], ["Borrow a mat", "We have blocks and blankets too."], ["Stay for tea", "Nobody rushes off."])),
  S("contact", "photo", "base", { title: "Find us", body: "At the end of the palm road, before the rocks.", a: "Book a mat" }, I(["Address", "Sample Shore Road"], ["Open", "Every day, 5:30 am to 8 pm"], ["Phone", "555 0117"]), { a: form("Name, Mobile number, Date, Notes") }),
  S("footer", "centre", "dark", { brand: "Hinga Yoga", small: "Hinga Yoga, sample studio" }, L(["Classes", "prices"], ["Find us", "contact"])) ] } },
portfolio: { label: "Personal portfolio", d: { topic: "work", name: "Ana Reyes", palette: "concrete", type: "shoulders", shape: "square", space: "tight", loud: "loud", sections: [
  S("nav", "left", "base", { brand: "Ana Reyes", a: "Email me" }, L(["Projects", "offer"], ["About", "feature"]), { a: { k: "url", u: "mailto:ana@example.com" } }),
  S("hero", "poster", "base", { title: "I build tools for people who hate software", body: "Front-end developer. Currently making forms shorter.", a: "See projects", b: "Email me" }, 0, { a: go("offer"), b: { k: "url", u: "mailto:ana@example.com" } }),
  S("offer", "tiles", "base", { title: "Projects" }, I(["Tide board", "Shows fishers one number: hours until the turn."], ["Queue", "Clinic check-in by text message, no app."], ["Baon", "Splits a grocery bill between housemates."])),
  S("feature", "right", "soft", { title: "Trained as a nurse, then learned to code", body: "Which is why I test with tired people, on old phones, in bad light." }, 0, 0),
  S("facts", "row", "base", {}, I(["years writing code", "", "6"], ["projects in use today", "", "3"], ["seconds to load this page", "", "0.4"])),
  S("cta", "band", "pop", { title: "Have something people avoid using?", a: "Email me" }, 0, { a: { k: "url", u: "mailto:ana@example.com" } }),
  S("footer", "line", "base", { brand: "Ana Reyes", small: "Sample portfolio" }, L(["Projects", "offer"])) ] } },
club: { label: "Sports club or gym", look: "race", d: { topic: "sport", name: "Clay Court Club", sections: [
  S("nav", "bar", "base", { brand: "Clay Court Club", a: "Book a court" }, L(["Prices", "prices"], ["The club", "gallery"], ["Find us", "contact"]), { a: form("Name, Mobile number, Date, Time") }),
  S("hero", "split", "base", { title: "Four clay courts and no dress code", body: "Play by the hour, or join the Saturday group and we'll find you a partner.", a: "Book a court", b: "See prices" }, 0, { a: form("Name, Mobile number, Date, Time"), b: go("prices") }),
  S("prices", "lines", "base", { title: "Prices" }, I(["Court, one hour", "Up to four players", "₱400"], ["Evening hour", "With lights, after six", "₱550"], ["Saturday group", "Two hours, coach included", "₱350"], ["Racket to borrow", "Balls are free", "₱80"])),
  S("gallery", "lead", "base", { title: "Around the club" }, I(["Court two, early"], ["Fresh net"], ["Swept every hour"], ["Grass court, summer only"])),
  S("contact", "big", "base", { title: "Find us", body: "Behind the old gym. Follow the sound.", a: "Book a court" }, I(["Address", "Sample Park, Gate 3"], ["Open", "Every day, 6 am to 10 pm"], ["Phone", "555 0163"]), { a: form("Name, Mobile number, Date, Time") }),
  S("footer", "big", "dark", { brand: "Clay Court Club", small: "Clay Court Club, sample club" }, L(["Prices", "prices"], ["Find us", "contact"])) ] } },
wedding: { label: "Wedding invitation", look: "vows", d: { topic: "wedding", name: "Tala and Miguel", sections: [
  S("nav", "centre", "base", { brand: "T & M", a: "Reply" }, L(["The day", "steps"], ["Getting there", "contact"]), { a: form("Your names, Email, How many guests, Food allergies, Message") }),
  S("hero", "duo", "base", { title: "Tala and Miguel are getting married", body: "Saturday the fourteenth of June, four in the afternoon, under the acacia trees.", a: "Reply", b: "See the day" }, 0, { a: form("Your names, Email, How many guests, Food allergies, Message"), b: go("steps") }),
  S("steps", "line", "base", { title: "The day" }, I(["Ceremony at four", "Please be seated by a quarter to."], ["Merienda in the garden", "Lemonade, empanadas and photographs."], ["Dinner at sunset", "Long tables, family style."], ["Dancing until eleven", "Bring flat shoes for the grass."])),
  S("quote", "large", "base", { text: "We met waiting for the same late bus, and decided not to hurry since.", by: "Tala and Miguel" }),
  S("gallery", "stagger", "base", { title: "Us, so far" }, I(["The first bouquet"], ["Sunday tea"], ["Our favourite walk"], ["Tulip season"])),
  S("faq", "open", "base", { title: "Good to know" }, I(["What should we wear?", "Garden formal. Soft greens and pinks, no white please."], ["Can we bring the children?", "Yes. There is a play corner and an early dinner for them."], ["Where do we park?", "At the chapel gate. Someone will walk you in."], ["Is there a gift list?", "Your company is plenty."])),
  S("contact", "card", "base", { title: "Getting there", body: "Two hours from the city. Leave by one to miss the traffic.", a: "Reply" }, I(["Venue", "Sample Garden Chapel"], ["Reply by", "The first of May"]), { a: form("Your names, Email, How many guests, Food allergies, Message") }),
  S("footer", "centre", "dark", { brand: "Tala and Miguel", small: "Sample invitation" }, L(["The day", "steps"], ["Getting there", "contact"])) ] } },
gig: { label: "Event or gig", look: "gig", d: { topic: "music", name: "Rooftop Sessions", sections: [
  S("nav", "left", "base", { brand: "Rooftop Sessions", a: "Get tickets" }, L(["Line-up", "offer"], ["Tickets", "prices"], ["Getting in", "contact"]), { a: go("prices") }),
  S("hero", "poster", "base", { title: "Five bands, one roof, no chairs", body: "Friday the twenty-eighth. Doors at six, first band at seven, home by midnight.", a: "Get tickets", b: "See the line-up" }, 0, { a: go("prices"), b: go("offer") }),
  S("offer", "index", "base", { title: "Line-up" }, I(["Sampaguita Static", "Loud, short songs about commuting. 7:00"], ["Tatlong Aso", "Three brothers, two guitars. 7:50"], ["Mga Ilaw", "Slow synths for the sunset crowd. 8:40"], ["Buhos", "You will get wet. 9:40"])),
  S("prices", "board", "base", { title: "Tickets" }, I(["Early", "First hundred only", "₱450"], ["Regular", "Until the day before", "₱600"], ["At the door", "If there is room", "₱750"], ["Four friends", "Come in together", "₱2,000"])),
  S("cta", "ticket", "base", { title: "Two hundred people fit. That's it.", a: "Hold my spot" }, 0, { a: form("Name, Email, How many tickets") }),
  S("contact", "big", "base", { title: "Getting in", body: "Take the service lift to the ninth floor. Bring an ID and a jacket.", a: "Ask a question" }, I(["Where", "Sample Building roof deck"], ["Doors", "6 pm"], ["Age", "18 and over"]), { a: form("Name, Email, Message") }),
  S("footer", "big", "dark", { brand: "Rooftop Sessions", small: "Sample event" }, L(["Line-up", "offer"], ["Tickets", "prices"])) ] } },
stay: { label: "Beach stay or resort", look: "beach", d: { topic: "beach", name: "Bahay Alon", sections: [
  S("nav", "capsule", "base", { brand: "Bahay Alon", a: "Check dates" }, L(["Rooms", "offer"], ["The beach", "gallery"], ["Getting here", "contact"]), { a: form("Name, Email, Arrival date, Leaving date, Guests") }),
  S("hero", "arch", "base", { title: "Four rooms, forty steps from the water", body: "A family house on a quiet cove. Breakfast is whatever came in on the boat.", a: "Check dates", b: "See the rooms" }, 0, { a: form("Name, Email, Arrival date, Leaving date, Guests"), b: go("offer") }),
  S("offer", "pictured", "base", { title: "Rooms" }, I(["Bangka", "Sleeps two, steps from the pool"], ["Parola", "Sleeps two, with a view of the point"], ["Kubo", "Sleeps four, its own deck"])),
  S("gallery", "strip", "base", { title: "A day here" }, I(["The cove at six"], ["Who you might meet"], ["Out with the wind"], ["The long beach"], ["Lights on"])),
  S("feature", "overlap", "base", { title: "There's no television", body: "There are board games, a shelf of swollen paperbacks and a very old dog called Kap.", a: "Check dates" }, 0, { a: form("Name, Email, Arrival date, Leaving date, Guests") }),
  S("contact", "photo", "base", { title: "Getting here", body: "Three hours by road, then ten minutes by boat. We'll meet you at the pier.", a: "Check dates" }, I(["Pier", "Sample Cove landing"], ["Boat", "Last trip at 5 pm"], ["Phone", "555 0128"]), { a: form("Name, Email, Arrival date, Leaving date, Guests") }),
  S("footer", "line", "dark", { brand: "Bahay Alon", small: "Bahay Alon, sample stay" }, L(["Rooms", "offer"], ["Getting here", "contact"])) ] } },
tutor: { label: "Tutor or class", look: "friendly", d: { topic: "study", name: "Tama Na Math", sections: [
  S("nav", "capsule", "base", { brand: "Tama Na Math", a: "Book a trial" }, L(["How it works", "steps"], ["Fees", "prices"], ["Questions", "faq"]), { a: form("Parent's name, Mobile number, Year level, Message") }),
  S("hero", "split", "base", { title: "Math homework without the crying", body: "One hour a week, online, with a teacher who explains it a third time without sighing.", a: "Book a trial", b: "See fees" }, 0, { a: form("Parent's name, Mobile number, Year level, Message"), b: go("prices") }),
  S("steps", "stairs", "base", { title: "How it works" }, I(["Try one lesson", "We find out where it stopped making sense."], ["Go back to there", "No shame, no rushing ahead."], ["Catch up", "Most of the work is ten minutes a day."])),
  S("offer", "bento", "base", { title: "What we cover" }, I(["Fractions, finally", "The place most people get lost, so we spend the most time here."], ["Algebra", "Letters are just numbers being shy."], ["Geometry", "With paper and scissors."], ["Exam practice", "Old papers, real timing."])),
  S("prices", "columns", "base", { title: "Fees" }, I(["One to one", "An hour a week", "₱500"], ["Pairs", "Bring a friend, each pays", "₱350"], ["Exam month", "Two hours a week", "₱900"])),
  S("faq", "stack", "base", { title: "Questions" }, I(["What do we need?", "A tablet or laptop, and a pen that works."], ["Can we pause?", "Yes, any month. Just tell us a week before."])),
  S("footer", "big", "dark", { brand: "Tama Na Math", small: "Sample class" }, L(["Fees", "prices"], ["Questions", "faq"])) ] } },
blank: { label: "Blank page", d: { topic: "work", name: "New page", palette: "tisa", type: "familjen", sections: [
  S("nav", "bar", "base", { brand: "Your name", a: "Main action" }, L(["First link", "hero"])),
  S("hero", "poster", "base", { title: "Say the one thing people came for", body: "Then the detail that makes them believe it.", a: "Main action" }),
  S("footer", "line", "base", { brand: "Your name", small: "Your name" }, []) ] } }
};
const photos = {
  restaurant: { hero: ["table", "curry"], gallery: ["curry", "skillet", "steak", "sardines", "crab"], contact: ["glasses"], quote: ["platter"] },
  studio: { hero: ["camera", "road"], gallery: ["table", "peonies", "path", "peak", "glasses"], offer: ["fence", "burger", "house"], cta: ["lake"] },
  software: { hero: ["phone", "laptop"], feature: ["wireframe"], cta: ["desk"], quote: ["team"] },
  shop: { hero: ["harvest", "carrots"], gallery: ["carrots", "purple", "leeks", "blueberries", "greens"], feature: ["roots"] },
  clinic: { hero: ["sunrise", "pose"], offer: ["class", "bowl", "sunroom"], contact: ["palms"] },
  portfolio: { hero: ["laptop", "desk"], offer: ["sail", "phone", "harvest"], feature: ["wireframe"], cta: ["desk"] },
  club: { hero: ["racket", "net"], gallery: ["court", "net", "sweep", "racket"], contact: ["court"] },
  wedding: { hero: ["peonies", "rose"], gallery: ["calla", "teacup", "path", "tulips"], quote: ["wildflowers"], contact: ["table"] },
  gig: { hero: ["trumpet", "decks"], offer: ["wires", "pianist", "keys", "horn"], cta: ["taxis"], contact: ["bridge"] },
  stay: { hero: ["pool", "umbrella"], offer: ["pool", "island", "deck"], gallery: ["cove", "turtle", "sail", "bay", "resort"], feature: ["rocks"], contact: ["palms"] },
  tutor: { hero: ["planner", "notepad"], offer: ["notepad", "library", "desk", "seats"] }
};
for (const [k, m] of Object.entries(photos)) { const d = all[k].d; for (const t of Object.keys(m)) if (!d.sections.some(s => s.type === t)) delete m[t]; withPhotos(d, m); }
return all;
})();
