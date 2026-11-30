-- DEMO DATA ONLY. These products, companies, addresses and phone numbers are
-- made up. Replace them with data from NAFDAC's official register before launch.
insert into products (nafdac, name, category, source, manufacturer, address, phone, email, approved, expires, ingredients, allergens, barcode) values
('A1-8506','Paracetamol 500mg Tablets (24 tablets)','Drug, over the counter','Locally manufactured','Greenleaf Pharma Ltd','12 Industrial Avenue, Ikeja, Lagos','+234 801 000 0001','info@greenleafpharma.example','2022-03-14','2027-03-13','Paracetamol 500mg (active). Starch, magnesium stearate, talc.','None declared','6001234500011'),
('01-4325','Artemether/Lumefantrine Tablets, adult pack','Drug, prescription','Imported from India','Sunvale Healthcare Pvt Ltd','Plot 4, Pharma Park, Hyderabad, India','+91 40 0000 0002','care@sunvale.example','2023-08-02','2028-08-01','Artemether 80mg and lumefantrine 480mg (active). Microcrystalline cellulose, polysorbate 80.','None declared','6001234500028'),
('B2-7710','Shea Body Lotion 400ml','Cosmetic','Locally manufactured','Sunrise Cosmetics Ltd','7 Zone 5, Wuse, Abuja','+234 802 000 0003','hello@sunrisecosmetics.example','2021-01-20','2026-06-30','Water, shea butter, glycerin, cetyl alcohol, fragrance.','Fragrance. Shea butter (tree nut derivative).','6001234500035'),
('04-9921','Vitamin C Syrup 100ml','Food supplement','Locally manufactured','Kano Naturals Ltd','21 Sharada Road, Kano','+234 803 000 0004','info@kanonaturals.example','2024-02-10','2027-02-09','Vitamin C 100mg per 5ml (active). Sugar, citric acid, orange flavour.','None declared','6001234500042')
on conflict (nafdac) do nothing;

insert into sellers (name, area, category, verified) values
('Adaeze Pharmacy','Yaba, Lagos','Pharmacy',true),
('Computer Village Stall C14','Ikeja, Lagos','Phones and chargers',false),
('Sunrise Beauty Hub','Wuse, Abuja','Cosmetics',true),
('Ogbonna Auto Parts','Nnewi, Anambra','Spare parts',true),
('Cheap-Cheap Mart','Onitsha Main Market','General goods',false),
('Kano Health Store','Sabon Gari, Kano','Pharmacy',true)
on conflict (name) do nothing;
