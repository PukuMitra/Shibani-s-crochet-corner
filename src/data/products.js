// EASY UPDATES: copy one entry, change the fields, add your photo to /public/images/... and you're done.
// price: null shows "Contact for Price". availability: "ask" | "made-to-order". productionType: "ready-made" | "made-to-order" | "both".
// gallery: Flowers | Soft Toys | Accessories | Bags | Decorations | Behind the Scenes
const item = (id, name, category, description, images, colors, gallery, extra = {}) => ({
  id, name, category, description, price: null, images, colors, size: "To be confirmed",
  productionType: "both", availability: "ask", customizable: true, featured: false, gallery, ...extra,
});

export const products = [
  item("orange-white-gopal-set", "Orange & White Gopal Set", "Gopal's Dresses",
    "A handmade crochet set in orange and white with a flower-trimmed cap, a blanket and small matching pieces.",
    ["/images/gopal-dresses/orange-white-gopal-set.jpg"], ["Orange", "White"], "Decorations", { featured: true }),
  item("red-white-gopal-dress-ribbon", "Red & White Gopal Dress with Ribbon", "Gopal's Dresses",
    "A crochet Gopal dress in red and white with a pearl-beaded border and a ribbon detail.",
    ["/images/gopal-dresses/red-white-gopal-dress-ribbon.jpg"], ["Red", "White"], "Decorations"),
  item("red-white-gopal-dress-flowers", "Red & White Gopal Dress with Flowers", "Gopal's Dresses",
    "A round crochet dress in white with a red border, crochet flowers and pearl details.",
    ["/images/gopal-dresses/red-white-gopal-dress-flowers.jpg"], ["Red", "White"], "Decorations", { featured: true }),
  item("red-rose-crochet-bag", "Red Rose Crochet Bag", "Bags & Pouches",
    "A rose-shaped crochet bag in red yarn with a pearl handle.",
    ["/images/bags/red-rose-crochet-bag.jpg"], ["Red"], "Bags", { featured: true }),
  item("red-white-crochet-gajra", "Red & White Crochet Gajra", "Hair Accessories",
    "A crochet gajra with red and white bobble stitches and green tie strings finished with pearl beads.",
    ["/images/gajra/red-white-crochet-gajra.jpg"], ["Red", "White", "Green"], "Accessories", { featured: true }),
  item("crochet-bottle-covers", "Crochet Bottle Covers", "Bottle Covers",
    "Net-style crochet covers for steel bottles, decorated with flowers and little bees. Colours can be discussed.",
    ["/images/bottle-covers/crochet-bottle-covers.jpg"], ["White", "Purple", "Yellow", "Red"], "Accessories", { featured: true }),
  item("crochet-mala", "Crochet Mala / Garland", "Mala & Garlands",
    "A handmade crochet garland in red, white and yellow with textured bobble sections.",
    ["/images/mala/crochet-mala.jpg"], ["Red", "White", "Yellow"], "Decorations"),
  item("charger-cable-flower-vine", "Flower Vine Charger Cable Cover", "Decorative Items",
    "A mobile charger cable wrapped in green yarn with small crochet flowers and leaves.",
    ["/images/accessories/charger-cable-flower-vine.jpg"], ["Green", "Pink", "Yellow"], "Decorations"),
  item("ball-keychains", "Patchwork Ball Keychains", "Keychains & Accessories",
    "Round crochet ball keychains in colourful patchwork patterns.",
    ["/images/keychains/ball-keychains.jpg"], ["Pink", "Maroon", "Green", "Yellow"], "Accessories"),
  item("heart-bow-keychain", "Heart Keychain with Bow", "Keychains & Accessories",
    "A pink crochet heart keychain with a berry-red border and a small bow.",
    ["/images/keychains/heart-bow-keychain.jpg"], ["Pink", "Red"], "Accessories", { featured: true }),
  item("sunflower-keychain", "Crochet Sunflower Keychain", "Keychains & Accessories",
    "A charming handmade sunflower keychain with a brown centre and a green leaf.",
    ["/images/keychains/sunflower-keychain.jpg"], ["Yellow", "Brown", "Green"], "Accessories", { featured: true }),
  item("mini-bag-keychain-yellow", "Mini Bag Keychain (Yellow)", "Keychains & Accessories",
    "A tiny crochet handbag keychain in yellow with a red bow.",
    ["/images/keychains/mini-bag-keychain-yellow.jpg"], ["Yellow", "Red"], "Accessories"),
  item("mini-bag-keychain-pink", "Mini Bag Keychain (Pink)", "Keychains & Accessories",
    "A tiny crochet handbag keychain in pink with a red bow.",
    ["/images/keychains/mini-bag-keychain-pink.jpg"], ["Pink", "Red"], "Accessories"),
  item("pink-heart-keychain", "Pink Heart Keychain", "Keychains & Accessories",
    "A soft, plump pink crochet heart with a loop for a keyring.",
    ["/images/keychains/pink-heart-keychain.jpg"], ["Pink"], "Accessories"),
];
export const productTypeLabel = (t) => ({ "ready-made": "Ready-made", "made-to-order": "Made to Order", both: "Ready-made / Made to Order" }[t]);
export const availabilityLabel = (a) => (a === "made-to-order" ? "Made to Order" : "Ask for availability");
