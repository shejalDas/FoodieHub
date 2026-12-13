let cart = [];

const foodItems = [];

const categoryImages = {
    Pizza: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600",
    Burgers: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    Indian: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600",
    Desserts: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600",
    Drinks: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600"
};

const drinkImages = {
    "Cold Coffee": "https://images.unsplash.com/photo-1786910377190-240ba6831f9f?auto=format&fit=crop&w=600",
    "Classic Mojito": "https://images.unsplash.com/photo-1790349254562-3b0456211edb?auto=format&fit=crop&w=600",
    "Orange Juice": "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600",
    "Pineapple Juice": "https://images.unsplash.com/photo-1613509891877-d0b5adcde63b?auto=format&fit=crop&w=600",
    "Chocolate Milkshake": "https://images.unsplash.com/photo-1684151093347-2304cda70839?auto=format&fit=crop&w=600",
    "Lemon Iced Tea": "https://images.unsplash.com/photo-1758705206938-a196ac3ae3bb?auto=format&fit=crop&w=600",
    "Vanilla Milkshake": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600",
    "Strawberry Milkshake": "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600",
    "Oreo Shake": "https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&w=600",
    "Mango Shake": "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=600",
    "Banana Shake": "https://images.unsplash.com/photo-1570696516188-ade861b84a49?auto=format&fit=crop&w=600",
    "KitKat Shake": "https://ik.imagekit.io/qkh0iqliz/28.jpeg?updatedAt=1776407648069",
    "Butterscotch Shake": "https://image.cdn.shpy.in/330116/butterscotch-shake-1729252013662.webp?format=webp&width=600",
    "Brownie Shake": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Ce_grayscale%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/8/1/5922a80c-5272-46d3-b9fd-0cb20a4d3930_82dbabb2-360d-4998-9cc2-f99305af892e.jpg",
    "Fresh Lime Soda": "https://image.cdn.shpy.in/301880/__opt__aboutcom__coeus__resource-1739293406672.jpeg?format=webp",
    "Blue Lagoon": "https://savortheflavour.com/wp-content/uploads/2020/07/Blue-Lagoon-Mocktail-Tasty.jpg",
    "Watermelon Juice": "https://images.unsplash.com/photo-1683166263544-e754e85c3e7c?auto=format&fit=crop&w=600",
    "Green Tea": "https://images.unsplash.com/photo-1559175892-a918b243dac0?auto=format&fit=crop&w=600",
    "Hot Coffee": "https://images.unsplash.com/photo-1518057111178-44a106bad636?auto=format&fit=crop&w=600",
    "Apple Juice": "https://images.pexels.com/photos/9024809/pexels-photo-9024809.jpeg?auto=compress&dpr=1&h=750&w=1260",
    "Mixed Fruit Juice": "https://images.unsplash.com/photo-1483918793747-5adbf82956c4?auto=format&fit=crop&w=600",
    "Peach Iced Tea": "https://images.unsplash.com/photo-1676693420436-7fa448f054eb?auto=format&fit=crop&w=600",
    "Espresso": "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=600",
    "Masala Chai": "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=600",
    "Hot Chocolate": "https://images.unsplash.com/photo-1542990253-0b8be8c5b7e7?auto=format&fit=crop&w=600",
    "Strawberry Mojito": "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600",
    "Cafe Latte": "https://images.unsplash.com/photo-1577217964499-77789517a603?auto=format&fit=crop&w=600",
    "Hot Chocolate": "https://images.unsplash.com/photo-1646388022965-2bfa12635f01?auto=format&fit=crop&w=600",
    "Rose Milk": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg5H08ZfiRQxUnyLkM7i77u8oGXqhnvt3D-eF57yhMYw&s=10",
    "Cappuccino": "https://images.unsplash.com/photo-1791230024342-d61cde395f12?auto=format&fit=crop&w=600",
    "Virgin Pina Colada": "https://images.ctfassets.net/vvbow7h7clgh/6AJiafLhSCCyl2CGhV3QaZ/5b43427b0354d68fbf62049fc72e4e16/245432017-pina-colada-traditional-caribb.jpeg?fm=avif&q=60&w=1900"
};

const pizzaImages = {
     "Margherita Pizza": "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600",
    "Farmhouse Pizza": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
    "Paneer Tikka Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST6In06tXlXQn-ZLOOUCWlzi6dOS4LMuHLuP1AS_0XLw&s=10",
    "Cheese Burst Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw4YwzEm6vux9JX8foFIsiLmKBcadG29svAQ5cQQfikQ&s=10",
    "Double Cheese Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTl7rTT_NwmLHJnItApxmHgcRmAIqTWGkThU5HRLBmr2Q&s=10",
    "Veggie Delight Pizza": "https://images.unsplash.com/photo-1604917877934-07d8d248d396?w=600",
    "Mexican Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV0vBycKtoCl4OOGZotsSSryIRYQkFI-Afy5Xy-OBDUw&s=10",
    "Peri Peri Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8zZHOLllCoiFjtwBXTAjyahtJ5kxrW28Ik3NBVBsnpA&s=10",
    "Corn Cheese Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq33laKXeejXOKG98fNv9WALO8AAA0vgUtgOG5ySDkHA&s=10",
    "Mushroom Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiEYtmDnHdkxDu_70wL5ud6eJiz-Xvom-2KhvH-WNaCw&s=10",
    "Capsicum Onion Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtuvpdczSxoVxgG5NnjxkIyPgKW6O15MqY5NRr8799xw&s=10",
    "Olive Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBBzXiDndKKjb7fXd2yD7A_PIAlfb0m4ZO3SeRBEjB1w&s=10",
    "Jalapeno Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQg6PPDKu4OINeV5fbZDH3FOXzkWDdCFwExQuyQU03XA&s=10",
    "Tandoori Paneer Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg5ininBYPQuU5i0yexwHXGWnyaPxPCx8ZMI-Gif8p4A&s=10",
    "Achari Paneer Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTSN4K2hXrXKzZ8YN9V9x5ygFM065fWH0osFES_1e-Eg&s=10",
    "BBQ Chicken Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFDMOiUKgU2qe0nlqDTHwsvQK-5D0Cs_N1rnRwdvCbmg&s=10",
    "Chicken Tikka Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREWqQXOPjaDj6V-BE-B28VGwcT2mZfdnFewjqT7XEARw&s=10",
    "Pepperoni Pizza": "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600",
    "Chicken Supreme Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDwQUQ7o2WWSBwk7N5yJ919oshhcFhHnrDj4EiLqN0SQ&s=0",
    "Peri Peri Chicken Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1ndu63KtAmJHTv4qNSh4ugISw47awyqJB3ufZ5-8LSw&s=10",
    "Spicy Chicken Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRAgi8xnMFuSB_g6j91kb2m0WMHOyQ8d73MgFncbGHiA&s=10",
    "Cheese Lovers Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwQlh1GR0lj1-QhuyjR4dvAohEgHRYc_mwa3HjImdCZQ&s=10",
    "Italian Garden Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS--FvbVQJFb___gAnxzDKNGngxUcYqXrIRMDEXSi9xiw&s=10",
    "Pesto Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwIRGyFkcGKrAI0DA96bdFSUmNPulqU7o8J-xJqtuHzg&s=10",
    "Four Cheese Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoi5EDH8icj4AQA5g2sAR9YcBw-1bnasET00e8NgbZPQ&s=10",
    "Garlic Bread Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFJNUjB0K8sVi6YAgIXWYQ25YNT6Sk8CE9-DWxyWPJyg&s=10",
    "Pineapple Pizza": "https://images.unsplash.com/photo-1548369937-47519962c11a?w=600",
    "Schezwan Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTseaIraqvggQKKUzgyHfD4Qvm9vSwgZikwZJHEDn-Ag&s",
    "Loaded Veg Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROJlSORvoOF9yPhI5EXXn-dNoseBlEFgMxtV78VTwKmw&s=10",
    "Classic Chicken Pizza": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBv_YcpX1pL0fgp1FOXId0otUkJ44ykfbukb6JDfNosA&s=10"
};

const burgerImages = {
    "Classic Veg Burger": "https://cakesncakesshop.com/uploads/product/images/file-658abb00b6e01-1703590656.webp",
    "Cheese Burger": "https://media.zoopindia.com/items-images/veg-paneer-cheese-burger.webp",
    "Veggie Burger": "https://tastelikemagic.com/assets/images/1747090138020-qoredbsy.webp",
    "Aloo Tikki Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4hIzIRMIR-RXqsA6z1t7UGeZQVU-AbGEFDnsH3ZJzXA&s=10",
    "Paneer Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZfDhk_oFTkQYMLWXyw7yKj60zeGIr-WHvmkf51gTjvQ&s=10",
    "Crispy Veg Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRVoeS_yL8eRrB5M76WFWKb3Opyyo5cxvqjWr8oz2QUg&s=10",
    "Mexican Burger": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    "Mushroom Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRigfCqayC8g7crdaFK0QmuPxR3UvQ90QqkyM3yBH1vSA&s=10",
    "Double Cheese Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNtms3_YtB5bwY3Yjmvq-iTN2pJjqWbbT1R25fgjZiOg&s=10",
    "Peri Peri Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo8RgldcfVD3y3wDGqqnRVfDfMQk6YhrsQKCbc5itPEg&s=10",
    "Spicy Veg Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6GFHI_jFFULywr-qu4Wrj1SWFYIxuG0z0vzfFMI0TqA&s=10",
    "Tandoori Paneer Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuRJ7j7bc4Qw2xEVh20t8Fk7DLpcYtClK3TK9wg-94_Q&s=10",
    "Corn Cheese Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCZHyrorJ_YfamftATMKBdnD4Hz9g-441gS8q8e063eA&s=10",
    "BBQ Veg Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVdzxdKIeSTghCApRWJtW1eLxuE3S_V6Kh-TEoJiCAJA&s=10",
    "Maharaja Veg Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT36PZhJTxrkxHJ79h7T7FgUAAYcpJ9CMBr4PWxcnTyew&s=10",
    "Classic Chicken Burger": "https://fillicafepk.com/wp-content/uploads/2023/12/zinger-burgerpsd-450x450.jpg",
    "Crispy Chicken Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAU9SxzLf5KfeZP4VBSRuJlVcEqg5vtbYHwU1bmj1kfA&s=10",
    "Chicken Cheese Burger": "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600",
    "Peri Peri Chicken Burger": "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=600",
    "Tandoori Chicken Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS05PyJGfpBL4wObGeicLm73UCWY-l7ZDvWXfAf0W1bJQ&s=10",
    "Spicy Chicken Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfCKPco82UXjIeCcjkKsWodY4X1-1gmomua-vpM9bF4g&s=10",
    "BBQ Chicken Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi1W9xKt20vuDyUIQdKUIu4oZAvGsu9nmHNcBAdUGa6w&s=10",
    "Double Chicken Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyywLKi9IBoocmwEdZnxtk2liISNYrP2TzIcxzv-kwnQ&s=10",
    "Chicken Maharaja Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXsen-JTjoXttTFOXmMYitNMY7Hv22kdxvcN_uJmDWzQ&s=10",
    "Grilled Chicken Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSMS99zU9OTqpKnNPo4aOFXCJ9OuNKHIbWdKjzDwhk9A&s=10",
    "Zinger Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEnQquNoi54NoEp1A6YPlhpnUXo5Ks6lB68Y4cdaUIEw&s=10",
    "Smoky Chicken Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0N2B2mQimuNtXHOIluD_irmJC1ag0P5Ju50074FDWrg&s=10",
    "Chicken Tikka Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzKMpa8Pleeihz1eV2VCJB5RAisv9aSfGKzsQpJtNSsA&s=10",
    "Loaded Chicken Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0Q0vgyx2BnlvMrpeszikwyhTp4bRJN8vuE7jB5FUaHw&s=10",
    "American Chicken Burger": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSMS99zU9OTqpKnNPo4aOFXCJ9OuNKHIbWdKjzDwhk9A&s=10"
};

const indianImages = {
    "Paneer Butter Masala": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX8pB3klGyDa2MmPvdomOkQ1yFOl5LZY2lDedLffOcnw&s=10",
    "Shahi Paneer": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQw2jsXdg3qWAYTyl7z3-z3adtFGYcnoCRBjmJwal6Bvw&s=10",
    "Kadai Paneer": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600",
    "Palak Paneer": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa6U5npelQXaZaNi9GGGXWF6hRhb8CLiAAnx-qB-67KA&s=10",
    "Chole Bhature": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTARqIF_axjchTRrZ8eEbb12Iz66h8Mg-2pLB0SmkPcHw&s=10",
    "Dal Makhani": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTa9oTEBGrBXoV6JhXQH_aCNNrTfiTHTlid-wC_Inep1w&s=10",
    "Dal Tadka": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLkalBsl11ZCZ9PRbwPtzW9gpCinv3yBoaoJg5hCkisw&s=10",
    "Mix Veg": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-RDiRLgGAcOUeCtn07FlMMapJRxicFbL4LsTXJSwGmg&s=10",
    "Malai Kofta": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8Q2DM6X2xIu0WutyXco27AxDv90CojduV9-F1bHQNDQ&s=10",
    "Veg Biryani": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKs98mWzpqdzTefx6qdTN2X-Us2MFdhWA91Yi2guZaXw&s=10",
    "Paneer Biryani": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS-L6wwRAh22KoJ0kS0TAWdu1nbS1zrI_p_kYyK0zfIA&s=10",
    "Jeera Rice": "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=600",
    "Veg Pulao": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl8oihsUu9jBGaxJ4OcnZVOdyGn9dIajk4IUqBTKyVDw&s=10",
    "Masala Dosa": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEupILmEQb5gTV-3f3RtAU-meBMAJhfYGRLbYJJq9zLA&s=10",
    "Plain Dosa": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuNyneI7z8MC5L200TC7H2hbQ6XafoIPgSWnElq8AGqA&s=10",
    "Idli Sambhar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL8ihMfyoPRd7aHVmW6wyfq1dzCUIa6yFIXB4PCmCcyg&s=10",
    "Pav Bhaji": "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600",
    "Aloo Paratha": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTO1RLeojCf_Y1gb_BayxTzKOqPq8gsS-3MpIKcb5d0JQ&s=10",
    "Gobi Paratha": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDMl9vn4m7jZwZN7krNZEzPZD3Lx18rK0IpiyihavNhA&s=10",
    "Butter Naan": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_n7czLH2m_xP3dTzvJvx58481uMzEMc0FLRRcIasMfg&s=10",
    "Garlic Naan": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShH6snB_A-qV9NSsjAtgtywETplVxJKvKTgMiWVTtbNQ&s=10",
    "Chicken Biryani": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTtWQFgd3t1sPPSxlnk-0TT5KOM6GnliFxVKqudAMSTA&s=10",
    "Butter Chicken": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
    "Chicken Tikka Masala": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGsQTXFjPORP-cUZ6r-sQHRsV91NIqbcotqP4gSb42hA&s=10",
    "Kadai Chicken": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXdymmyD1ogm67a-MKMqjsv24a2ONacOahC767WnyIcA&s=10",
    "Chicken Curry": "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
    "Mutton Biryani": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUh09htZdZvo9DRD4yrdwZt6HdpQQE0e_d9jWN0unfOw&s=10",
    "Egg Curry": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4O6Z0PczK3N-UJyhrs6ih3ARBUt1c-O29kp8p0r-4iA&s=10",
    "Fish Curry": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbY1i5JZyULNOkNSc2dVcAzFgHj0M3EE3h3rxDCzyM9A&s=10",
    "Tandoori Chicken": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600"
};


const dessertImages = {
    "Chocolate Brownie": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
    "Chocolate Lava Cake": "https://images.unsplash.com/photo-1617305855058-336d24456869?w=600",
    "Chocolate Mousse": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0kbUFA3OU3__PIVieaMw7WXdz51xDd5pAHX45gz2mgw&s=10",
    "Red Velvet Cake": "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600",
    "Black Forest Cake": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhOjDos6_b98g1_7JT54p3f3zWiVx4M392Xe9LzL58qXY_m3Jmdo7NehI&s=10",
    "White Forest Cake": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShslx6M6Vaz7AoAjC_8WUqKnsR4TVm8vk1g0rf09c2gMQUngoo2RU4dvfZ&s=10",
    "Chocolate Truffle Cake": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLH8d4KrIn34_mr8iILAhGTmvtSpBluhCeJxk6b7rmoQ&s",
    "Strawberry Cake": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvsdAKnMT9rIP4cA-e4ElEGWlzbKdTAD3Osf1ElG13ag&s=10",
    "Vanilla Cake": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVgspqNyz2y6D9SB-Ib0R819o-URNL6_6ID2Xe9yqyqQ&s=10",
    "Butterscotch Cake": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmrEXFBXBkcjAJKqrHEaime3tq9PJCfPl-N91MnK54Tw&s=10",
    "Blueberry Cheesecake": "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600",
    "Oreo Cheesecake": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgdLLwDLF2CjNb2Yszg-VWEmAsfHZnYMQNzYIbeCSp2A&s=10",
    "New York Cheesecake": "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=600",
    "Chocolate Donut": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1aUTpz3Q0G1qMjRzR0K8tY8C5ya-UkXCqxFWF2cURTw&s=10",
    "Glazed Donut": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnNgglgvWIB47sIGAGn3XCM_L5UVa_ALoHihA6i8kVTQ&s=10",
    "Strawberry Donut": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0n69iFkEQFD-Z7i3dXUKDTlX3nuvXmtB1La9T4sAjbQ&s=10",
    "Chocolate Cupcake": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaqPIxHmOxXDQL0SAe_0QWa8-cRs5iOXl5tusU1kj1Vg&s=10",
    "Vanilla Cupcake": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQs5lFs1jBdLkeQ5g-P7dTV7kXvvd3b7x_1sAYh4BTLA&s=10",
    "Red Velvet Cupcake": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkZXOyN1FpIRmBslfx9ToUiMJwNY23AM3TCt9HZbkYGw&s=10",
    "Chocolate Ice Cream": "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600",
    "Vanilla Ice Cream": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxMe_zTTOxQ90wi1o6_uBEQGoG6K10G8SCOcqvZjGodg&s=10",
    "Strawberry Ice Cream": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpMBUpgzPpuJUtKMe0PIW65V80JzjryL2yNOJB7WuFTQ&s=10",
    "Butterscotch Ice Cream": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQsN5FFP3Ibr6JBzFrc6PWtlrB1rvdyVdKC_DuH4vRhA&s=10",
    "Mango Ice Cream": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSspQwTsIj6QLxmn0Uwky1nRC8gTgJCI5MazMWfUGDrDw&s=10",
    "Oreo Ice Cream": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkBUhNv70cVzsl5IHaasqlkSVd2Ta-KLxGCkxBXBeN9g&s=10",
    "Gulab Jamun": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUrJ5KI1M5mYtEof4PK8Zi5vLS-_vYtsBlWXChoO7Bdw&s=10",
    "Rasmalai": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKA64Fm7CEYhzagrA4zH_xKdOhKTQlP-wRuOXD5UPKBA&s=10",
    "Gajar Ka Halwa": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD2tMmf2vQt6bYm9Kd4oik9tL79DNgdDokeCjQ9OE2hg&s=10",
    "Waffles": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtWgDfhq9EDCRxGnewtrszbKsdwW3IDkvs1cPOvf3a1A&s=10",
    "Chocolate Pancakes": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqMxpwN1wpc5alDP4k6sBGLsMebTzefRKYfq3BE09_Rg&s=10",
    "Dora Cake": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVlcG6OLF0zWywxvAJ_MY0pVVEuk8AtrlA-1Ham6ciQQ&s=10",
    "Shinchan's Chocochips": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd95Tu6lVQKBJJ7atoC5Ic11vR-0sAuJrpkE3A5GAqrw&s=10"
};



function addCategory(category, names, basePrice, nonVegItems = []) {
    names.forEach((name, index) => {
        foodItems.push({
            id: foodItems.length + 1,
            name: name,
            price: basePrice + ((index * 17) % 100),
            category: category,
            type: nonVegItems.includes(name) ? "Non-Veg" : "Veg",
            image: pizzaImages[name] || burgerImages[name] || indianImages[name] || dessertImages[name] || drinkImages[name] || categoryImages[category]
        });
    });
}

addCategory("Pizza", [
    "Margherita Pizza",
    "Farmhouse Pizza",
    "Paneer Tikka Pizza",
    "Cheese Burst Pizza",
    "Double Cheese Pizza",
    "Veggie Delight Pizza",
    "Mexican Pizza",
    "Peri Peri Pizza",
    "Corn Cheese Pizza",
    "Mushroom Pizza",
    "Capsicum Onion Pizza",
    "Olive Pizza",
    "Jalapeno Pizza",
    "Tandoori Paneer Pizza",
    "Achari Paneer Pizza",
    "BBQ Chicken Pizza",
    "Chicken Tikka Pizza",
    "Pepperoni Pizza",
    "Chicken Supreme Pizza",
    "Peri Peri Chicken Pizza",
    "Spicy Chicken Pizza",
    "Cheese Lovers Pizza",
    "Italian Garden Pizza",
    "Pesto Pizza",
    "Four Cheese Pizza",
    "Garlic Bread Pizza",
    "Pineapple Pizza",
    "Schezwan Pizza",
    "Loaded Veg Pizza",
    "Classic Chicken Pizza"
], 199, [
    "BBQ Chicken Pizza",
    "Chicken Tikka Pizza",
    "Pepperoni Pizza",
    "Chicken Supreme Pizza",
    "Peri Peri Chicken Pizza",
    "Spicy Chicken Pizza",
    "Classic Chicken Pizza"
]);

addCategory("Burgers", [
    "Classic Veg Burger",
    "Cheese Burger",
    "Veggie Burger",
    "Aloo Tikki Burger",
    "Paneer Burger",
    "Crispy Veg Burger",
    "Mexican Burger",
    "Mushroom Burger",
    "Double Cheese Burger",
    "Peri Peri Burger",
    "Spicy Veg Burger",
    "Tandoori Paneer Burger",
    "Corn Cheese Burger",
    "BBQ Veg Burger",
    "Maharaja Veg Burger",
    "Classic Chicken Burger",
    "Crispy Chicken Burger",
    "Chicken Cheese Burger",
    "Peri Peri Chicken Burger",
    "Tandoori Chicken Burger",
    "Spicy Chicken Burger",
    "BBQ Chicken Burger",
    "Double Chicken Burger",
    "Chicken Maharaja Burger",
    "Grilled Chicken Burger",
    "Zinger Burger",
    "Smoky Chicken Burger",
    "Chicken Tikka Burger",
    "Loaded Chicken Burger",
    "American Chicken Burger"
], 99, [
    "Classic Chicken Burger",
    "Crispy Chicken Burger",
    "Chicken Cheese Burger",
    "Peri Peri Chicken Burger",
    "Tandoori Chicken Burger",
    "Spicy Chicken Burger",
    "BBQ Chicken Burger",
    "Double Chicken Burger",
    "Chicken Maharaja Burger",
    "Grilled Chicken Burger",
    "Zinger Burger",
    "Smoky Chicken Burger",
    "Chicken Tikka Burger",
    "Loaded Chicken Burger",
    "American Chicken Burger"
]);

addCategory("Indian", [
    "Paneer Butter Masala",
    "Shahi Paneer",
    "Kadai Paneer",
    "Palak Paneer",
    "Chole Bhature",
    "Dal Makhani",
    "Dal Tadka",
    "Mix Veg",
    "Malai Kofta",
    "Veg Biryani",
    "Paneer Biryani",
    "Jeera Rice",
    "Veg Pulao",
    "Masala Dosa",
    "Plain Dosa",
    "Idli Sambhar",
    "Pav Bhaji",
    "Aloo Paratha",
    "Gobi Paratha",
    "Butter Naan",
    "Garlic Naan",
    "Chicken Biryani",
    "Butter Chicken",
    "Chicken Tikka Masala",
    "Kadai Chicken",
    "Chicken Curry",
    "Mutton Biryani",
    "Egg Curry",
    "Fish Curry",
    "Tandoori Chicken"
], 149, [
    "Chicken Biryani",
    "Butter Chicken",
    "Chicken Tikka Masala",
    "Kadai Chicken",
    "Chicken Curry",
    "Mutton Biryani",
    "Egg Curry",
    "Fish Curry",
    "Tandoori Chicken"
]);
addCategory("Desserts", [
    "Chocolate Brownie",
    "Chocolate Lava Cake",
    "Chocolate Mousse",
    "Red Velvet Cake",
    "Black Forest Cake",
    "White Forest Cake",
    "Chocolate Truffle Cake",
    "Strawberry Cake",
    "Vanilla Cake",
    "Butterscotch Cake",
    "Blueberry Cheesecake",
    "Oreo Cheesecake",
    "New York Cheesecake",
    "Chocolate Donut",
    "Glazed Donut",
    "Strawberry Donut",
    "Chocolate Cupcake",
    "Vanilla Cupcake",
    "Red Velvet Cupcake",
    "Chocolate Ice Cream",
    "Vanilla Ice Cream",
    "Strawberry Ice Cream",
    "Butterscotch Ice Cream",
    "Mango Ice Cream",
    "Oreo Ice Cream",
    "Gulab Jamun",
    "Rasmalai",
    "Gajar Ka Halwa",
    "Waffles",
    "Chocolate Pancakes",
    "Dora Cake",
    "Shinchan's Chocochips"
], 79);

addCategory("Drinks", [
    "Cold Coffee",
    "Chocolate Milkshake",
    "Vanilla Milkshake",
    "Strawberry Milkshake",
    "Oreo Shake",
    "Mango Shake",
    "Banana Shake",
    "Butterscotch Shake",
    "KitKat Shake",
    "Brownie Shake",
    "Fresh Lime Soda",
    "Classic Mojito",
    "Blue Lagoon",
    "Watermelon Juice",
    "Orange Juice",
    "Pineapple Juice",
    "Apple Juice",
    "Mixed Fruit Juice",
    "Lemon Iced Tea",
    "Peach Iced Tea",
    "Green Tea",
    "Hot Coffee",
    "Cappuccino",
    "Cafe Latte",
    "Espresso",
    "Masala Chai",
    "Hot Chocolate",
    "Rose Milk",
    "Virgin Pina Colada",
    "Strawberry Mojito"
], 59);

const foodGrid = document.querySelector(".food-grid");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");

let selectedCategory = "All";
let selectedType = "All";
let searchText = "";

const searchInput = document.createElement("input");
searchInput.type = "text";
searchInput.placeholder = "Search your favourite food...";
searchInput.className = "food-search";

foodGrid.parentNode.insertBefore(searchInput, foodGrid);

const filterContainer = document.createElement("div");
filterContainer.className = "food-filters";

const typeFilter = document.createElement("select");
typeFilter.className = "type-filter";

["All", "Veg", "Non-Veg"].forEach(type => {
    const option = document.createElement("option");
    option.value = type;
    option.textContent = type === "All" ? "All Food Types" : type;
    typeFilter.appendChild(option);
});

filterContainer.appendChild(typeFilter);
foodGrid.parentNode.insertBefore(filterContainer, foodGrid);

function displayFood() {
    foodGrid.innerHTML = "";

    foodItems.forEach(food => {
        const card = document.createElement("div");
        card.className = "food-card";
        card.dataset.category = food.category;

        const image = document.createElement("img");
        image.src = food.image;
        image.alt = food.name;
        image.loading = "lazy";

        const info = document.createElement("div");
        info.className = "food-info";

        const type = document.createElement("span");
        type.className = "food-type";
        type.textContent = food.type;

        const heading = document.createElement("h3");
        heading.textContent = food.name;

        const description = document.createElement("p");
        description.textContent = "Freshly prepared and delicious.";

        const bottom = document.createElement("div");
        bottom.className = "food-bottom";

        const price = document.createElement("strong");
        price.textContent = "₹" + food.price;

        const addButton = document.createElement("button");
addButton.className = "add-btn";
addButton.dataset.foodId = food.id;

function updateAddButton() {
    const cartItem = cart.find(item => item.id === food.id);

    if (cartItem) {
        addButton.classList.add("added");
        addButton.innerHTML = `
            <span class="qty-minus">−</span>
            <span class="qty-number">${cartItem.quantity}</span>
            <span class="qty-plus">+</span>
        `;
    } else {
        addButton.classList.remove("added");
        addButton.textContent = "Add +";
    }
}

addButton.addEventListener("click", (event) => {
    const cartItem = cart.find(item => item.id === food.id);

    if (event.target.classList.contains("qty-minus")) {
        changeQuantity(food.id, -1);
    } else if (event.target.classList.contains("qty-plus")) {
        changeQuantity(food.id, 1);
    } else if (!cartItem) {
        addToCart(food.id);
    }
});

updateAddButton();

        bottom.append(price, addButton);
        info.append(type, heading, description, bottom);
        card.append(image, info);
        foodGrid.appendChild(card);
    });

    filterFood();
}

function filterFood() {
    document.querySelectorAll(".food-card").forEach(card => {
        const food = foodItems.find(
            item => item.name === card.querySelector("h3").textContent
        );

        if (!food) return;

        const matchesCategory =
            selectedCategory === "All" ||
            food.category === selectedCategory;

        const matchesType =
            selectedType === "All" ||
            food.type === selectedType;

        const matchesSearch =
            food.name.toLowerCase().includes(searchText);

        card.style.display =
            matchesCategory && matchesType && matchesSearch
                ? "block"
                : "none";
    });
}

document.querySelectorAll(".category-btn").forEach(button => {
    button.addEventListener("click", function () {
        selectedCategory = this.textContent.trim();

        document.querySelectorAll(".category-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");
        filterFood();
    });
});

searchInput.addEventListener("input", function () {
    searchText = this.value.toLowerCase();
    filterFood();
});

typeFilter.addEventListener("change", function () {
    selectedType = this.value;
    filterFood();
});

function addToCart(id) {
    const food = foodItems.find(item => item.id === id);

    if (!food) return;

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    renderCart();
}

function changeQuantity(id, amount) {
    const item = cart.find(food => food.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
        return;
    }

    renderCart();
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    renderCart();
}

function renderCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "Your cart is empty!";
        cartItems.appendChild(emptyMessage);
    }

    cart.forEach(item => {
        const div = document.createElement("div");
        div.className = "cart-item";

        const details = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = "₹" + item.price + " × " + item.quantity;

        details.append(heading, price);

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const minus = document.createElement("button");
        minus.textContent = "−";
        minus.addEventListener("click", () => {
            changeQuantity(item.id, -1);
        });

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.addEventListener("click", () => {
            changeQuantity(item.id, 1);
        });

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.addEventListener("click", () => {
            removeItem(item.id);
        });

        controls.append(minus, quantity, plus, remove);
        div.append(details, controls);
        cartItems.appendChild(div);
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const count = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    cartTotal.textContent = "₹" + total;
cartCount.textContent = count;

document.querySelectorAll(".add-btn").forEach(button => {
    const id = Number(button.dataset.foodId);
    const cartItem = cart.find(item => item.id === id);

    if (cartItem) {
        button.classList.add("added");
        button.innerHTML = `
            <span class="qty-minus">−</span>
            <span class="qty-number">${cartItem.quantity}</span>
            <span class="qty-plus">+</span>
        `;
    } else {
        button.classList.remove("added");
        button.textContent = "Add +";
    }
});
}


document.querySelector(".checkout-btn").addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Your cart is empty! Please add food first.");
        return;
    }

    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const deliveryFee = 30;
    const grandTotal = subtotal + deliveryFee;

    document.getElementById("checkout-items").innerHTML = cart.map(item => `
        <div class="checkout-total-row">
            <span>${item.name} × ${item.quantity}</span>
            <strong>₹${item.price * item.quantity}</strong>
        </div>
    `).join("");

    document.getElementById("checkout-subtotal").textContent = `₹${subtotal}`;
    document.getElementById("checkout-grand-total").textContent = `₹${grandTotal}`;

    document.body.classList.add("checkout-mode");
    document.getElementById("checkout-screen").hidden = false;
});

document.querySelector(".back-cart-btn").addEventListener("click", function () {
    document.body.classList.remove("checkout-mode");
    document.getElementById("checkout-screen").hidden = true;

    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
});

document.querySelector(".place-order-btn").addEventListener("click", function () {
     const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();

    if (name === "" || phone === "" || address === "") {
        alert("Please fill in all customer details!");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number!");
        return;
    }
    document.getElementById("checkout-screen").innerHTML = `
        <div class="thank-you-screen">
            <h2>Thank You!</h2>
            <p>Your demo order has been placed successfully.</p>
            <p>This is a college project demo. No real payment or delivery.</p>
            <button id="back-home-btn">Back to Home</button>
        </div>
    `;

    cart = [];
    renderCart();
    displayFood();

    document.getElementById("back-home-btn").addEventListener("click", function () {
        document.body.classList.remove("checkout-mode");
        document.getElementById("checkout-screen").hidden = true;

        location.reload();
    });
});

displayFood();
renderCart();

console.log("Foodie Hub menu loaded:", foodItems.length, "items");