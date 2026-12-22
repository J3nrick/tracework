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
barber: { label: "Barbershop or salon", look: "van", d: { name: "Kanto Cuts", sections: [
  S("nav", "bar", "base", { brand: "Kanto Cuts", a: "Get in line" }, L(["Prices", "prices"], ["Our cuts", "gallery"], ["Find us", "contact"]), { a: form("Name, Mobile number, Time") }),
  S("hero", "split", "base", { title: "Sit down shaggy, stand up sharp", body: "Two chairs, no appointments needed. Open until ten so you can come after work.", a: "Get in line", b: "See prices" }, 0, { a: form("Name, Mobile number, Time"), b: go("prices") }),
  S("prices", "lines", "base", { title: "Prices" }, I(["Regular cut", "Clippers and scissors, neck shave", "₱150"], ["Skin fade", "Forty minutes, done properly", "₱220"], ["Cut and beard", "Hot towel included", "₱300"], ["Kids under ten", "Patience included", "₱120"])),
  S("gallery", "lead", "base", { title: "Fresh from the chair" }, I(["Low fade"], ["Textured crop"], ["Classic side part"], ["Buzz and beard"])),
  S("contact", "big", "base", { title: "Around the corner", body: "Look for the striped awning beside the bakery.", a: "Get in line" }, I(["Address", "Sample Street corner Example Avenue"], ["Open", "Every day, 10 am to 10 pm"], ["Phone", "555 0163"]), { a: form("Name, Mobile number, Time") }),
  S("footer", "big", "dark", { brand: "Kanto Cuts", small: "Kanto Cuts, sample shop" }, L(["Prices", "prices"], ["Find us", "contact"])) ] } },
wedding: { label: "Wedding invitation", look: "vows", d: { name: "Tala and Miguel", sections: [
  S("nav", "centre", "base", { brand: "T & M", a: "Reply" }, L(["The day", "steps"], ["Getting there", "contact"]), { a: form("Your names, Email, How many guests, Food allergies, Message") }),
  S("hero", "duo", "base", { title: "Tala and Miguel are getting married", body: "Saturday the fourteenth of June, four in the afternoon, under the acacia trees.", a: "Reply", b: "See the day" }, 0, { a: form("Your names, Email, How many guests, Food allergies, Message"), b: go("steps") }),
  S("steps", "line", "base", { title: "The day" }, I(["Ceremony at four", "Please be seated by a quarter to."], ["Merienda in the garden", "Lemonade, empanadas and photographs."], ["Dinner at sunset", "Long tables, family style."], ["Dancing until eleven", "Bring flat shoes for the grass."])),
  S("quote", "large", "base", { text: "We met waiting for the same late bus, and decided not to hurry since.", by: "Tala and Miguel" }),
  S("gallery", "stagger", "base", { title: "Us, so far" }, I(["The first trip"], ["Rainy season"], ["Moving day"], ["She said yes"])),
  S("faq", "open", "base", { title: "Good to know" }, I(["What should we wear?", "Garden formal. Soft greens and pinks, no white please."], ["Can we bring the children?", "Yes. There is a play corner and an early dinner for them."], ["Where do we park?", "At the chapel gate. Someone will walk you in."], ["Is there a gift list?", "Your company is plenty."])),
  S("contact", "card", "base", { title: "Getting there", body: "Two hours from the city. Leave by one to miss the traffic.", a: "Reply" }, I(["Venue", "Sample Garden Chapel"], ["Reply by", "The first of May"]), { a: form("Your names, Email, How many guests, Food allergies, Message") }),
  S("footer", "centre", "dark", { brand: "Tala and Miguel", small: "Sample invitation" }, L(["The day", "steps"], ["Getting there", "contact"])) ] } },
gig: { label: "Event or gig", look: "gig", d: { name: "Rooftop Sessions", sections: [
  S("nav", "left", "base", { brand: "Rooftop Sessions", a: "Get tickets" }, L(["Line-up", "offer"], ["Tickets", "prices"], ["Getting in", "contact"]), { a: go("prices") }),
  S("hero", "poster", "base", { title: "Five bands, one roof, no chairs", body: "Friday the twenty-eighth. Doors at six, first band at seven, home by midnight.", a: "Get tickets", b: "See the line-up" }, 0, { a: go("prices"), b: go("offer") }),
  S("offer", "index", "base", { title: "Line-up" }, I(["Sampaguita Static", "Loud, short songs about commuting. 7:00"], ["Tatlong Aso", "Three brothers, two guitars. 7:50"], ["Mga Ilaw", "Slow synths for the sunset crowd. 8:40"], ["Buhos", "You will get wet. 9:40"])),
  S("prices", "board", "base", { title: "Tickets" }, I(["Early", "First hundred only", "₱450"], ["Regular", "Until the day before", "₱600"], ["At the door", "If there is room", "₱750"], ["Four friends", "Come in together", "₱2,000"])),
  S("cta", "ticket", "base", { title: "Two hundred people fit. That's it.", a: "Hold my spot" }, 0, { a: form("Name, Email, How many tickets") }),
  S("contact", "big", "base", { title: "Getting in", body: "Take the service lift to the ninth floor. Bring an ID and a jacket.", a: "Ask a question" }, I(["Where", "Sample Building roof deck"], ["Doors", "6 pm"], ["Age", "18 and over"]), { a: form("Name, Email, Message") }),
  S("footer", "big", "dark", { brand: "Rooftop Sessions", small: "Sample event" }, L(["Line-up", "offer"], ["Tickets", "prices"])) ] } },
stay: { label: "Beach stay or resort", look: "beach", d: { name: "Bahay Alon", sections: [
  S("nav", "capsule", "base", { brand: "Bahay Alon", a: "Check dates" }, L(["Rooms", "offer"], ["The beach", "gallery"], ["Getting here", "contact"]), { a: form("Name, Email, Arrival date, Leaving date, Guests") }),
  S("hero", "arch", "base", { title: "Four rooms, forty steps from the water", body: "A family house on a quiet cove. Breakfast is whatever came in on the boat.", a: "Check dates", b: "See the rooms" }, 0, { a: form("Name, Email, Arrival date, Leaving date, Guests"), b: go("offer") }),
  S("offer", "pictured", "base", { title: "Rooms" }, I(["Bangka", "Sleeps two, opens to the sand"], ["Parola", "Sleeps two, upstairs with the breeze"], ["Kubo", "Sleeps four, its own porch"])),
  S("gallery", "strip", "base", { title: "A day here" }, I(["Six in the morning"], ["Low tide"], ["Lunch on the porch"], ["Hammock hour"], ["Last light"])),
  S("feature", "overlap", "base", { title: "There's no television", body: "There are board games, a shelf of swollen paperbacks and a very old dog called Kap.", a: "Check dates" }, 0, { a: form("Name, Email, Arrival date, Leaving date, Guests") }),
  S("contact", "photo", "base", { title: "Getting here", body: "Three hours by road, then ten minutes by boat. We'll meet you at the pier.", a: "Check dates" }, I(["Pier", "Sample Cove landing"], ["Boat", "Last trip at 5 pm"], ["Phone", "555 0128"]), { a: form("Name, Email, Arrival date, Leaving date, Guests") }),
  S("footer", "line", "dark", { brand: "Bahay Alon", small: "Bahay Alon, sample stay" }, L(["Rooms", "offer"], ["Getting here", "contact"])) ] } },
tutor: { label: "Tutor or class", look: "friendly", d: { name: "Tama Na Math", sections: [
  S("nav", "capsule", "base", { brand: "Tama Na Math", a: "Book a trial" }, L(["How it works", "steps"], ["Fees", "prices"], ["Questions", "faq"]), { a: form("Parent's name, Mobile number, Year level, Message") }),
  S("hero", "split", "base", { title: "Math homework without the crying", body: "One hour a week, online, with a teacher who explains it a third time without sighing.", a: "Book a trial", b: "See fees" }, 0, { a: form("Parent's name, Mobile number, Year level, Message"), b: go("prices") }),
  S("steps", "stairs", "base", { title: "How it works" }, I(["Try one lesson", "We find out where it stopped making sense."], ["Go back to there", "No shame, no rushing ahead."], ["Catch up", "Most of the work is ten minutes a day."])),
  S("offer", "bento", "base", { title: "What we cover" }, I(["Fractions, finally", "The place most people get lost, so we spend the most time here."], ["Algebra", "Letters are just numbers being shy."], ["Geometry", "With paper and scissors."], ["Exam practice", "Old papers, real timing."])),
  S("prices", "columns", "base", { title: "Fees" }, I(["One to one", "An hour a week", "₱500"], ["Pairs", "Bring a friend, each pays", "₱350"], ["Exam month", "Two hours a week", "₱900"])),
  S("faq", "stack", "base", { title: "Questions" }, I(["What do we need?", "A tablet or laptop, and a pen that works."], ["Can we pause?", "Yes, any month. Just tell us a week before."])),
  S("footer", "big", "dark", { brand: "Tama Na Math", small: "Sample class" }, L(["Fees", "prices"], ["Questions", "faq"])) ] } },
blank: { label: "Blank page", d: { name: "New page", palette: "tisa", type: "familjen", sections: [
  S("nav", "bar", "base", { brand: "Your name", a: "Main action" }, L(["First link", "hero"])),
  S("hero", "poster", "base", { title: "Say the one thing people came for", body: "Then the detail that makes them believe it.", a: "Main action" }),
  S("footer", "line", "base", { brand: "Your name", small: "Your name" }, []) ] } }
};
})();
